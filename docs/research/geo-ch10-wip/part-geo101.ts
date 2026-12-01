import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the slicing-and-revolution chapter)                  */
/* ------------------------------------------------------------------ */
const c101 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#7c3aed', // mid violet — axes, shapes, structure
  teal: '#0f766e', // slices, water levels, secondary structure
  amber: '#b45309', // sums, swept paths, key values
  orange: '#c2410c', // ticks, highlights, off-axis cuts
  red: '#b91c1c', // centres, right angles, warnings
  green: '#15803d', // verdicts, equal-volume stamps
  panel: '#ede9fe', // violet tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#ddd6fe', // light separators (bar fills)
  faint: '#a78bfa', // faint arcs, dashed sweeps
  white: '#ffffff',
  paper: '#f5f3ff',
}
const f101 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo101 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo101Txt = (
  x: number, y: number, s: string,
  size = 13, color = c101.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo101Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c101.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Dot = (x: number, y: number, color = c101.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo101Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c101.mid, sw = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Circ = (cx: number, cy: number, r: number, color = c101.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c101.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo101Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the cylinder slice census (three mini panels)      */
/* true to scale: u = 8 px per unit, r = 5 → 40 px, h = 12 → 96 px     */
/* ------------------------------------------------------------------ */
const geo101FigB1 = (): string => {
  const parts: string[] = []
  const u = 8
  const r = 5 * u, h = 12 * u, ry = 10
  const top = 62, bot = top + h
  parts.push(geo101Txt(380, 16, 'ONE CYLINDER, THREE KNIFE PLANES — r = 5, h = 12', 13, c101.ink, 'middle', '700'))
  // panel A: horizontal cut
  const ax = 110
  parts.push(geo101Txt(ax, 40, 'A. horizontal cuts', 12, c101.mid, 'middle', '700'))
  parts.push(geo101Ell(ax, top, r, ry, '', 0, c101.mid, 2.2))
  parts.push(geo101Ell(ax, bot, r, ry, '', 0, c101.mid, 2.2))
  parts.push(geo101Line(ax - r, top, ax - r, bot, c101.mid, 2.2))
  parts.push(geo101Line(ax + r, top, ax + r, bot, c101.mid, 2.2))
  const sA = (top + bot) / 2
  parts.push(geo101Ell(ax, sA, r, ry, c101.panel, 0.9, c101.teal, 2.4, '5 4'))
  parts.push(geo101Line(ax - r, sA, ax + r, sA, c101.teal, 1.6, '2 3'))
  parts.push(geo101Txt(ax, 182, 'every horizontal slice is the', 11, c101.teal))
  parts.push(geo101Txt(ax, 198, 'base again: a disc of radius 5', 11, c101.teal))
  parts.push(geo101Txt(ax, 216, 'area π·5² = 25π ≈ 78.5398163', 11, c101.ink))
  // panel B: vertical cut through the axis
  const bx = 350
  parts.push(geo101Txt(bx, 40, 'B. cut through the axis', 12, c101.mid, 'middle', '700'))
  parts.push(geo101Rect(bx - r, top, 2 * r, h, c101.panel, 0.75, c101.mid, 2.4))
  parts.push(geo101Line(bx, top - 4, bx, bot + 4, c101.faint, 1.6, '3 4'))
  parts.push(geo101Txt(bx, 182, 'the axial plane meets a rectangle', 11, c101.teal))
  parts.push(geo101Txt(bx, 198, '2r × h = 10 × 12, full height', 11, c101.teal))
  parts.push(geo101Txt(bx, 216, 'area 2rh = 120', 11, c101.ink))
  // panel C: vertical cut off the axis (d = 3)
  const cx = 600
  parts.push(geo101Txt(cx, 40, 'C. cut off the axis', 12, c101.mid, 'middle', '700'))
  parts.push(geo101Line(cx - r, top, cx - r, bot, c101.faint, 1.6, '4 4'))
  parts.push(geo101Line(cx + r, top, cx + r, bot, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(cx, top, r, ry, '', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(cx, bot, r, ry, '', 0, c101.faint, 1.6, '4 4'))
  const half = 4 * u // chord half-width 2√(5² − 3²)/2 = 4 units
  parts.push(geo101Rect(cx - half, top, 2 * half, h, c101.panel2, 0.85, c101.orange, 2.4))
  parts.push(geo101Line(cx, top - 4, cx, bot + 4, c101.faint, 1.6, '3 4'))
  parts.push(geo101Line(cx + 3 * u, top + 2, cx + 3 * u, bot - 2, c101.red, 1.6, '2 3'))
  parts.push(geo101Txt(cx, 182, 'at distance d = 3 the chord is', 11, c101.orange))
  parts.push(geo101Txt(cx, 198, '2√(5² − 3²) = 8, not the diameter', 11, c101.orange))
  parts.push(geo101Txt(cx, 216, 'area 8 × 12 = 96 < 120', 11, c101.ink))
  return geo101Svg(
    760, 236,
    'One cylinder sliced three ways: horizontal, axial and off-axis cuts',
    'Three panels of the same cylinder with radius 5 and height 12. Panel A: a horizontal slice through the middle drawn as a dashed teal disc, the base again, area 25 pi, about 78.5398163. Panel B: a vertical plane through the axis cuts the full rectangle 10 by 12, area 2rh = 120. Panel C: a vertical plane at distance 3 from the axis cuts a narrower amber rectangle of chord width 2 root(25 minus 9) = 8, area 8 by 12 = 96, smaller than 120.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the cone slice machine (r = 6, h = 12, to scale)   */
/* u = 14 px per unit; y measured up from the base; r(y) = 6(12−y)/12  */
/* ------------------------------------------------------------------ */
const geo101FigB2 = (): string => {
  const parts: string[] = []
  const u = 14
  const ax = 240, apexY = 64, baseY = apexY + 12 * u, R = 6 * u
  parts.push(geo101Txt(380, 20, 'THE CONE SLICE MACHINE — r = 6, h = 12, TRUE TO SCALE', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Poly([[ax, apexY], [ax - R, baseY], [ax + R, baseY]], c101.panel, 0.4, c101.mid, 2.6))
  parts.push(geo101Ell(ax, baseY, R, 14, c101.panel, 0.85, c101.mid, 2.4))
  parts.push(geo101Line(ax, apexY - 8, ax, baseY, c101.faint, 1.6, '3 4'))
  // the slices at y = 3, 6, 9 (screen y = baseY − y·u), radii 4.5, 3, 1.5
  const slice = (y: number): number => baseY - y * u
  const rad = (y: number): number => (6 * (12 - y) * u) / 12
  for (const y of [3, 6, 9]) {
    parts.push(geo101Line(ax - rad(y), slice(y), ax + rad(y), slice(y), c101.teal, 2.8))
    parts.push(geo101Dot(ax - rad(y), slice(y), c101.teal, 3), geo101Dot(ax + rad(y), slice(y), c101.teal, 3))
    parts.push(geo101RA(ax, slice(y), 0, 1, 1, 0, 9, c101.red))
  }
  // the similar-triangle legs at y = 6: vertical h − y = 6 along the axis
  parts.push(geo101Line(ax, apexY, ax, slice(6), c101.amber, 2.4, '5 4'))
  parts.push(geo101Txt(150, 110, 'h − y = 6', 11, c101.amber))
  parts.push(geo101Line(162, 114, ax - 4, slice(6) - 16, c101.amber, 1.4, '2 3'))
  // labels with leaders, right side
  parts.push(geo101Line(ax + rad(9), slice(9), 348, slice(9), c101.faint, 1.4))
  parts.push(geo101Line(ax + rad(6), slice(6), 348, slice(6), c101.faint, 1.4))
  parts.push(geo101Line(ax + rad(3), slice(3), 348, slice(3), c101.faint, 1.4))
  parts.push(geo101Line(ax + R, baseY, 348, baseY + 4, c101.faint, 1.4))
  parts.push(geo101Line(ax, apexY, 348, apexY + 6, c101.faint, 1.4))
  parts.push(geo101Txt(356, apexY + 10, 'y = 12 → r = 0 (the apex)', 11.5, c101.ink, 'start'))
  parts.push(geo101Txt(356, slice(9) + 4, 'y = 9 → r(9) = 1.5', 11.5, c101.teal, 'start'))
  parts.push(geo101Txt(356, slice(6) + 4, 'y = 6 → r(6) = 3', 11.5, c101.teal, 'start'))
  parts.push(geo101Txt(356, slice(3) + 4, 'y = 3 → r(3) = 4.5', 11.5, c101.teal, 'start'))
  parts.push(geo101Txt(356, baseY + 8, 'y = 0 → r = 6 (the base)', 11.5, c101.ink, 'start'))
  // the machine, boxed bottom-right
  parts.push(geo101Rect(356, 268, 372, 58, c101.paper, 1, c101.faint, 1.4))
  parts.push(geo101Txt(372, 290, 'the slice machine:  r(y) = r·(h − y)/h', 12.5, c101.ink, 'start', '700'))
  parts.push(geo101Txt(372, 312, 'similar triangles: r(y)/ (h − y) = 6/12 — proved below', 11, c101.teal, 'start'))
  parts.push(geo101Txt(ax - 96, baseY + 30, 'base: a disc of area 36π ≈ 113.0973355', 11, c101.ink))
  return geo101Svg(
    760, 348,
    'The cone slice machine on a cone with radius 6 and height 12',
    'A true-to-scale cone with apex at top, base radius 6 and height 12. Horizontal slice segments are drawn at heights y = 3, 6 and 9 above the base with radii 4.5, 3 and 1.5, each carrying a right-angle mark against the dashed vertical axis. The amber dashed leg from apex to the y = 6 slice marks h − y = 6, and labels list the machine outputs from y = 0 (radius 6) to y = 12 (radius 0). A box states the slice machine r(y) = r(h − y)/h from similar triangles.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the slice-area ratio bars (16 : 9 : 4 : 1)         */
/* heights 10 px per ratio unit: 160, 90, 40, 10                       */
/* ------------------------------------------------------------------ */
const geo101FigB3 = (): string => {
  const parts: string[] = []
  parts.push(geo101Txt(380, 20, 'SLICE AREAS SCALE AS r² — THE RATIO LAW 16 : 9 : 4 : 1', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(380, 40, 'the squared radii 36 : 20.25 : 9 : 2.25 divide by 2.25 to give exactly 16 : 9 : 4 : 1', 11.5, c101.teal))
  const base = 252
  const bars: Array<[number, number, string, string]> = [
    [90, 160, '36π ≈ 113.0973355', 'y = 0, r = 6'],
    [240, 90, '20.25π ≈ 63.6172512', 'y = 3, r = 4.5'],
    [390, 40, '9π ≈ 28.2743339', 'y = 6, r = 3'],
    [540, 10, '2.25π ≈ 7.0685835', 'y = 9, r = 1.5'],
  ]
  for (const [x, hgt, val, lab] of bars) {
    parts.push(geo101Rect(x, base - hgt, 120, hgt, c101.sep, 0.9, c101.mid, 2.2))
    parts.push(geo101Txt(x + 60, base - hgt - 8, val, 11.5, c101.ink, 'middle', '700'))
    parts.push(geo101Txt(x + 60, base + 18, lab.split(',')[0], 11.5, c101.teal))
    parts.push(geo101Txt(x + 60, base + 34, lab.split(',')[1], 11.5, c101.amber))
  }
  parts.push(geo101Line(70, base, 700, base, c101.ink, 2.2))
  return geo101Svg(
    760, 306,
    'Bar chart of cone slice areas at heights 0, 3, 6 and 9',
    'Four violet-tinted bars on a common baseline with heights proportional to 16, 9, 4 and 1, labelled 36π about 113.0973355, 20.25π about 63.6172512, 9π about 28.2743339 and 2.25π about 7.0685835; below each bar the height and radius of the slice that produced it, and a note that areas scale as the square of the radius.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the sphere slice right triangle (the 3-4-5 slice)  */
/* u = 26 px per unit: R = 130, d = 78, ρ = 104                        */
/* ------------------------------------------------------------------ */
const geo101FigB4 = (): string => {
  const parts: string[] = []
  const u = 26
  const cx = 250, cy = 190, R = 5 * u
  const d = 3 * u, rho = 4 * u
  const fy = cy - d, px = cx + rho
  parts.push(geo101Txt(380, 20, 'THE SPHERE SLICE LAW — R = 5, d = 3, ρ = 4, TRUE TO SCALE', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Circ(cx, cy, R, c101.mid, 2.6))
  parts.push(geo101Line(cx - R, cy, cx + R, cy, c101.faint, 1.4, '3 4'))
  parts.push(geo101Line(cx, cy - R, cx, cy + R, c101.faint, 1.4, '3 4'))
  // the slice: a circle of radius ρ = 4 seen edge-on (flattened ellipse) at height d = 3
  parts.push(geo101Ell(cx, fy, rho, 16, c101.panel, 0.55, c101.teal, 2.2, '4 4'))
  parts.push(geo101Line(cx - rho, fy, cx + rho, fy, c101.teal, 2.8))
  // the centre–foot–point right triangle
  parts.push(geo101Line(cx, cy, cx, fy, c101.amber, 2.8))
  parts.push(geo101Line(cx, fy, px, fy, c101.orange, 2.8))
  parts.push(geo101Line(cx, cy, px, fy, c101.red, 2.8))
  parts.push(geo101RA(cx, fy, 0, 1, 1, 0, 12, c101.red))
  parts.push(geo101Dot(cx, cy, c101.red, 4.5), geo101Dot(cx, fy, c101.amber, 3.5), geo101Dot(px, fy, c101.orange, 4))
  parts.push(geo101Txt(cx - 12, cy + 16, 'C', 12.5, c101.red, 'middle', '700'))
  parts.push(geo101Txt(cx - 12, fy + 4, 'F', 12.5, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(px + 12, fy + 4, 'P', 12.5, c101.orange, 'middle', '700'))
  parts.push(geo101Txt(cx - 10, (cy + fy) / 2 + 4, 'd = 3', 11.5, c101.amber, 'end'))
  parts.push(geo101Txt((cx + px) / 2, fy - 10, 'ρ = 4', 11.5, c101.orange, 'middle', '700'))
  parts.push(geo101Txt((cx + px) / 2 + 14, (cy + fy) / 2 + 12, 'R = 5', 11.5, c101.red, 'start', '700'))
  parts.push(geo101Txt(cx + rho + 28, fy + 22, 'slice circle: radius ρ = 4', 11, c101.teal, 'start'))
  parts.push(geo101Txt(380, 344, 'ρ² = R² − d² = 25 − 9 = 16 → ρ = 4 — the 3-4-5 slice, proved by Pythagoras', 12, c101.ink, 'middle', '700'))
  return geo101Svg(
    760, 360,
    'The sphere slice law on a sphere of radius 5 cut 3 units above the centre',
    'A violet circle of radius 5 centred at C with dashed diameters. A horizontal slice plane 3 units above the centre meets the sphere in a circle of radius 4, drawn as a flattened teal ellipse with a solid front chord. The right triangle C to F to P has legs d = 3 (amber, centre to foot) and rho = 4 (orange, foot to slice point) and hypotenuse R = 5 (red, centre to slice point on the rim), with the right angle marked at F; the caption line states rho squared = R squared minus d squared = 25 minus 9 = 16.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — great vs small circles on the sphere               */
/* u = 26 px per unit; circle rx values are exact chords                */
/* ------------------------------------------------------------------ */
const geo101FigB5 = (): string => {
  const parts: string[] = []
  const u = 26
  const cx = 280, cy = 180, R = 5 * u
  parts.push(geo101Txt(380, 20, 'GREAT AND SMALL CIRCLES ON THE SPHERE R = 5', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Circ(cx, cy, R, c101.mid, 2.6))
  parts.push(geo101Line(cx, cy - R, cx, cy + R, c101.faint, 1.4, '3 4'))
  // great circle: through the centre, radius R
  parts.push(geo101Ell(cx, cy, R, 30, c101.panel, 0.45, c101.mid, 2.8))
  parts.push(geo101Dot(cx, cy, c101.red, 4.5))
  // small circles at d = 3 (ρ = 4) and d = 4 (ρ = 3)
  const y3 = cy - 3 * u, y4 = cy - 4 * u
  parts.push(geo101Ell(cx, y3, 4 * u, 24, 'none', 0, c101.teal, 2.4, '5 4'))
  parts.push(geo101Ell(cx, y4, 3 * u, 18, 'none', 0, c101.orange, 2.2, '5 4'))
  parts.push(geo101Dot(cx, y3, c101.teal, 3), geo101Dot(cx, y4, c101.orange, 3))
  parts.push(geo101Txt(440, 184, 'great circle: d = 0, ρ = R = 5', 12, c101.mid, 'start', '700'))
  parts.push(geo101Txt(440, 210, 'the plane through the centre — the full diameter', 10.5, c101.mid, 'start'))
  parts.push(geo101Txt(440, 106, 'small circle: d = 3, ρ = 4 = √(25 − 9)', 12, c101.teal, 'start', '700'))
  parts.push(geo101Txt(440, 132, 'off-centre plane — smaller than the great circle', 10.5, c101.teal, 'start'))
  parts.push(geo101Txt(440, 80, 'small circle: d = 4, ρ = 3 = √(25 − 16)', 12, c101.orange, 'start', '700'))
  parts.push(geo101Txt(440, 322, 'every plane through C gives a great circle — the sphere is the most symmetric solid', 11.5, c101.ink))
  return geo101Svg(
    760, 340,
    'Great and small circles on a sphere of radius 5',
    'A violet sphere outline with a dashed vertical axis and red centre. A solid wide ellipse through the centre is the great circle of radius 5. Two dashed horizontal ellipses above the centre are the small circles at distances 3 and 4 from the centre, with slice radii 4 and 3 respectively; labels on the right state each radius from the law rho = root(25 minus d squared), and a closing note says every plane through the centre gives a great circle.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the four conic sections on one cone outline        */
/* cone h = 240 px, r = 130 px; cut-line angles computed exactly       */
/* ------------------------------------------------------------------ */
const geo101FigB6 = (): string => {
  const parts: string[] = []
  const ax = 200, apexY = 60, baseY = 300, R = 130
  parts.push(geo101Txt(380, 20, 'ONE CONE, FOUR PLANES, FOUR CURVES — THE CONIC SECTIONS', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Poly([[ax, apexY], [ax - R, baseY], [ax + R, baseY]], c101.panel, 0.35, c101.mid, 2.6))
  parts.push(geo101Ell(ax, baseY, R, 20, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Line(ax, apexY - 20, ax, baseY + 30, c101.faint, 1.4, '3 4'))
  parts.push(geo101Txt(ax + 8, apexY - 24, 'axis', 10.5, c101.faint, 'start'))
  // circle: horizontal cut at y = 200 (half-width (200−60)/240·130 = 75.8)
  const hw = (y: number): number => ((y - apexY) / (baseY - apexY)) * R
  parts.push(geo101Line(ax - hw(200), 200, ax + hw(200), 200, c101.teal, 2.8))
  parts.push(geo101Line(ax + hw(200), 200, 340, 188, c101.faint, 1.4))
  parts.push(geo101Txt(348, 192, 'circle — plane perpendicular to the axis', 11.5, c101.teal, 'start', '700'))
  // ellipse: gentle incline, left side at y = 180 to right side at y = 240 (slope ≈ 20°)
  parts.push(geo101Line(ax - hw(180), 180, ax + hw(240), 240, c101.amber, 2.8))
  parts.push(geo101Line(ax + hw(240), 240, 340, 246, c101.faint, 1.4))
  parts.push(geo101Txt(348, 250, 'ellipse — a gentle incline', 11.5, c101.amber, 'start', '700'))
  // parabola: parallel to the right generator (slope 240/130), from left side at y = 140
  const xL = ax - hw(140)
  parts.push(geo101Line(xL, 140, xL + 160 * (R / (baseY - apexY)), 300, c101.orange, 2.8))
  parts.push(geo101Line(xL + 160 * (R / (baseY - apexY)), 300, 340, 304, c101.faint, 1.4))
  parts.push(geo101Txt(348, 308, 'parabola — parallel to a generator', 11.5, c101.orange, 'start', '700'))
  // hyperbola branch: steeper than every generator — a vertical plane left of the axis
  parts.push(geo101Line(120, 140, 120, 345, c101.red, 2.8))
  parts.push(geo101Line(120, 345, 138, 364, c101.faint, 1.4))
  parts.push(geo101Txt(146, 368, 'hyperbola branch — steeper than every generator', 11.5, c101.red, 'start', '700'))
  parts.push(geo101Txt(380, 384, 'named honestly here; their equations belong to Coordinate Geometry', 11, c101.ink))
  return geo101Svg(
    760, 396,
    'Four cutting planes on one cone outline produce the four conic sections',
    'A violet cone outline with apex at top and dashed axis. Four straight segments show the cutting planes edge-on: a horizontal teal line (circle), an amber line inclined about 20 degrees (ellipse), an orange line parallel to the slanted generator (parabola) and a vertical red line steeper than every generator (hyperbola branch), each with a leader to its name. A closing note says the curves are only named here, with their equations reserved for Coordinate Geometry.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the Cavalieri stacking-slices pair                 */
/* u = 13 px: base 6 → 78, height 8 → 104, shear 4 → 52                */
/* ------------------------------------------------------------------ */
const geo101FigB7 = (): string => {
  const parts: string[] = []
  const u = 13
  const base = 6 * u, hgt = 8 * u, shear = 4 * u
  const top = 70, bot = top + hgt
  parts.push(geo101Txt(380, 20, 'CAVALIERI’S EXPERIMENT — SAME BASE, SAME HEIGHT, SAME SLICES', 13, c101.ink, 'middle', '700'))
  // right prism: the rectangle
  parts.push(geo101Rect(90, top, base, hgt, c101.panel, 0.55, c101.mid, 2.6))
  parts.push(geo101Line(90, bot, 90 + base, bot, c101.ink, 3))
  // oblique prism: the parallelogram sheared 4 units to the right
  parts.push(geo101Poly([[330, bot], [330 + base, bot], [330 + base + shear, top], [330 + shear, top]], c101.panel2, 0.55, c101.amber, 2.6))
  parts.push(geo101Line(330, bot, 330 + base, bot, c101.ink, 3))
  // equal-height slice lines at 2, 4, 6 units above the base
  for (const k of [2, 4, 6]) {
    const y = bot - k * u
    const x0 = 330 + ((bot - y) / hgt) * shear
    parts.push(geo101Line(90, y, 90 + base, y, c101.teal, 2.2, '5 4'))
    parts.push(geo101Line(x0, y, x0 + base, y, c101.teal, 2.2, '5 4'))
  }
  parts.push(geo101Txt(80, (top + bot) / 2, 'h = 8', 11.5, c101.teal, 'end'))
  parts.push(geo101Txt(129, 196, 'right prism', 12, c101.mid, 'middle', '700'))
  parts.push(geo101Txt(129, 214, 'base 6 × 4, height 8', 11, c101.ink))
  parts.push(geo101Txt(129, 232, 'V = 24 × 8 = 192', 12, c101.green, 'middle', '700'))
  parts.push(geo101Txt(395, 196, 'oblique prism', 12, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(395, 214, 'same base 6 × 4, same height 8', 11, c101.ink))
  parts.push(geo101Txt(395, 232, 'V = 24 × 8 = 192', 12, c101.green, 'middle', '700'))
  parts.push(geo101Txt(580, 100, 'every horizontal slice is', 11.5, c101.teal, 'start'))
  parts.push(geo101Txt(580, 118, 'the 6 × 4 rectangle again —', 11.5, c101.teal, 'start'))
  parts.push(geo101Txt(580, 136, 'sheared, never shrunk:', 11.5, c101.teal, 'start'))
  parts.push(geo101Txt(580, 154, 'area 24 at every level', 11.5, c101.teal, 'start', '700'))
  parts.push(geo101Txt(380, 290, 'equal height + equal cross-section at every level → equal volume: 192 = 192', 12.5, c101.green, 'middle', '700'))
  parts.push(geo101Txt(380, 310, 'the proof of the principle belongs to Integral Calculus; geometry verifies it by experiment', 11, c101.ink))
  return geo101Svg(
    760, 330,
    'Cavalieri’s experiment: a right prism and an oblique prism with equal slices at equal heights',
    'Left: a right rectangular prism drawn as a violet rectangle, base 78 pixels wide and 104 tall. Right: an oblique prism drawn as an amber parallelogram sheared 52 pixels but with the same base width and height. Dashed teal horizontal slice lines cross both solids at heights 2, 4 and 6 units, each exactly 78 pixels long, showing equal cross-sections of area 24 at every level; both volumes are labelled 192, with the honesty note that the proof belongs to Integral Calculus.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the slice-machine witness table as a picture   */
/* u = 12 px: cone r = 72 px, h = 144 px                               */
/* ------------------------------------------------------------------ */
const geo101FigS1 = (): string => {
  const parts: string[] = []
  const u = 12
  const ax = 150, apexY = 64, baseY = apexY + 12 * u, R = 6 * u
  parts.push(geo101Txt(380, 20, 'THE WITNESS TABLE AS A PICTURE — CONE r = 6, h = 12', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Poly([[ax, apexY], [ax - R, baseY], [ax + R, baseY]], c101.panel, 0.4, c101.mid, 2.4))
  parts.push(geo101Ell(ax, baseY, R, 11, c101.panel, 0.85, c101.mid, 2.2))
  parts.push(geo101Line(ax, apexY, ax, baseY, c101.faint, 1.4, '3 4'))
  const slice = (y: number): number => baseY - y * u
  const rad = (y: number): number => (6 * (12 - y) * u) / 12
  for (const y of [3, 6, 9]) {
    parts.push(geo101Line(ax - rad(y), slice(y), ax + rad(y), slice(y), c101.teal, 2.6))
    parts.push(geo101Txt(ax, slice(y) - 6, `y = ${y}`, 10, c101.teal))
  }
  parts.push(geo101Txt(ax, baseY + 26, 'witness cone: r = 6, h = 12', 11, c101.ink))
  // the table, right
  parts.push(geo101Txt(330, 64, 'height y', 12, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(445, 64, 'radius r(y)', 12, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(508, 64, 'slice area π r(y)²', 12, c101.ink, 'start', '700'))
  parts.push(geo101Line(300, 74, 740, 74, c101.ink, 1.6))
  const rows: Array<[string, string, string]> = [
    ['0', '6', '36π ≈ 113.0973355'],
    ['3', '4.5', '20.25π ≈ 63.6172512'],
    ['6', '3', '9π ≈ 28.2743339'],
    ['9', '1.5', '2.25π ≈ 7.0685835'],
    ['12', '0', '0'],
  ]
  let ry = 96
  for (const [yv, rv, av] of rows) {
    parts.push(geo101Txt(330, ry, yv, 12, c101.teal, 'middle', '700'))
    parts.push(geo101Txt(445, ry, rv, 12, c101.amber, 'middle', '700'))
    parts.push(geo101Txt(508, ry, av, 12, c101.ink, 'start'))
    parts.push(geo101Line(300, ry + 10, 740, ry + 10, c101.sep, 1.2))
    ry += 26
  }
  parts.push(geo101Txt(520, 262, 'the areas fall as the squares of the radii: 16 : 9 : 4 : 1', 11.5, c101.teal, 'middle', '700'))
  return geo101Svg(
    760, 292,
    'The cone witness table next to the cone it came from',
    'Left: the witness cone with radius 6 and height 12 at scale 12 pixels per unit, with slice segments at heights 3, 6 and 9. Right: the five-row table with heights 0, 3, 6, 9, 12, machine radii 6, 4.5, 3, 1.5, 0 and slice areas 36π about 113.0973355, 20.25π about 63.6172512, 9π about 28.2743339, 2.25π about 7.0685835 and 0, closing with the ratio note 16 : 9 : 4 : 1.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 3-4-5 slice with the foot construction     */
/* u = 26 px: R = 130, chords at d = 3 (ρ = 4) and d = 4 (ρ = 3)       */
/* ------------------------------------------------------------------ */
const geo101FigS2 = (): string => {
  const parts: string[] = []
  const u = 26
  const cx = 230, cy = 200, R = 5 * u
  const fy = cy - 3 * u, fy4 = cy - 4 * u
  parts.push(geo101Txt(380, 20, 'THE 3-4-5 SLICE WITH THE FOOT CONSTRUCTION — R = 5', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Circ(cx, cy, R, c101.mid, 2.6))
  parts.push(geo101Line(cx - R, cy, cx + R, cy, c101.faint, 1.4, '3 4'))
  parts.push(geo101Line(cx, cy - R, cx, cy + R, c101.faint, 1.4, '3 4'))
  // slice at d = 3: solid, ρ = 4
  parts.push(geo101Ell(cx, fy, 4 * u, 16, c101.panel, 0.5, c101.teal, 2.2, '4 4'))
  parts.push(geo101Line(cx - 4 * u, fy, cx + 4 * u, fy, c101.teal, 2.8))
  // slice at d = 4: dashed, ρ = 3 (the swap)
  parts.push(geo101Ell(cx, fy4, 3 * u, 12, 'none', 0, c101.orange, 2.2, '4 4'))
  parts.push(geo101Line(cx - 3 * u, fy4, cx + 3 * u, fy4, c101.orange, 2.4, '6 4'))
  // both centre–foot–point triangles
  parts.push(geo101Line(cx, cy, cx, fy4, c101.amber, 2.6))
  parts.push(geo101Line(cx, fy, cx + 4 * u, fy, c101.orange, 2.6))
  parts.push(geo101Line(cx, cy, cx + 4 * u, fy, c101.red, 2.6))
  parts.push(geo101Line(cx, fy4, cx + 3 * u, fy4, c101.orange, 1.8, '4 4'))
  parts.push(geo101Line(cx, cy, cx + 3 * u, fy4, c101.red, 1.8, '4 4'))
  parts.push(geo101RA(cx, fy, 0, 1, 1, 0, 12, c101.red))
  parts.push(geo101RA(cx, fy4, 0, 1, 1, 0, 11, c101.red))
  parts.push(geo101Dot(cx, cy, c101.red, 4.5), geo101Dot(cx, fy, c101.amber, 3.5), geo101Dot(cx, fy4, c101.amber, 3.5))
  parts.push(geo101Txt(cx - 12, cy + 16, 'C', 12.5, c101.red, 'middle', '700'))
  parts.push(geo101Txt(cx - 12, fy + 4, 'F', 12, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(cx - 12, fy4 + 4, 'F′', 12, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(cx + 4 * u + 12, fy + 4, 'P', 12, c101.orange, 'middle', '700'))
  parts.push(geo101Txt(cx + 3 * u + 10, fy4 - 8, 'Q', 12, c101.orange, 'middle', '700'))
  parts.push(geo101Txt(cx - 16, cy - 39, 'd = 3', 10.5, c101.amber, 'end'))
  parts.push(geo101Txt(cx - 16, cy - 65, 'd = 4', 10.5, c101.amber, 'end'))
  parts.push(geo101Txt((cx + cx + 4 * u) / 2, fy - 10, 'ρ = 4', 11.5, c101.teal, 'middle', '700'))
  parts.push(geo101Txt((cx + cx + 3 * u) / 2, fy4 - 10, 'ρ = 3', 11.5, c101.orange, 'middle', '700'))
  parts.push(geo101Txt((cx + cx + 4 * u) / 2 + 16, (cy + fy) / 2 + 12, 'R = 5', 11.5, c101.red, 'start', '700'))
  parts.push(geo101Txt(380, 342, 'the 3-4-5 slice, twice over: (d, ρ) = (3, 4) and (4, 3) — the legs swap, the hypotenuse stays 5', 12, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(380, 362, 'foot construction: drop the perpendicular from C to each chord (the amber legs); Pythagoras: ρ² = R² − d² = 25 − d²', 11, c101.teal))
  return geo101Svg(
    760, 380,
    'The 3-4-5 sphere slice with the foot construction, drawn twice over',
    'A violet circle of radius 5 centred at C. A solid teal chord 4 units half-length sits 3 units above the centre, with the amber perpendicular from C to its foot F and the red radius to P forming the 3-4-5 right triangle with the right angle marked. A dashed orange chord 3 units half-length sits 4 units above the centre with foot F′ and point Q, the swapped triangle. Labels give d = 3 with rho = 4 and d = 4 with rho = 3, and the notes state the swap and Pythagoras rho squared = 25 minus d squared.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — the revolution sweep: one rectangle, two axes      */
/* u = 9 px: about side 4 → r = 54 px, h = 36 px; about side 6 →       */
/* r = 36 px, h = 54 px                                                */
/* ------------------------------------------------------------------ */
const geo101FigB8 = (): string => {
  const parts: string[] = []
  const u = 9
  parts.push(geo101Txt(380, 20, 'SAME RECTANGLE, TWO AXES — TWO DIFFERENT SOLIDS', 13, c101.ink, 'middle', '700'))
  // panel A: about side 4 → cylinder r = 6, h = 4
  parts.push(geo101Line(200, 74, 200, 130, c101.faint, 1.6, '3 4'))
  parts.push(geo101Rect(200 - 6 * u, 84, 2 * 6 * u, 4 * u, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(200, 84, 6 * u, 10, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(200, 84 + 4 * u, 6 * u, 10, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Rect(200, 84, 6 * u, 4 * u, c101.panel2, 0.75, c101.amber, 2.6))
  parts.push(geo101Txt(200 + 6 * u / 2, 84 + 4 * u / 2 + 4, '6 × 4', 10, c101.ink))
  parts.push(geo101Txt(258, 74, 'axis = side 4', 10, c101.faint, 'start'))
  parts.push(geo101Txt(200, 156, 'about side 4 → cylinder r = 6, h = 4', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(200, 174, 'V = π·6²·4 = 144π ≈ 452.3893421', 11.5, c101.amber, 'middle', '700'))
  // panel B: about side 6 → cylinder r = 4, h = 6
  parts.push(geo101Line(520, 62, 520, 132, c101.faint, 1.6, '3 4'))
  parts.push(geo101Rect(520 - 4 * u, 70, 2 * 4 * u, 6 * u, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70 + 6 * u, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Rect(520, 70, 4 * u, 6 * u, c101.panel2, 0.75, c101.amber, 2.6))
  parts.push(geo101Txt(520 + 4 * u / 2, 70 + 6 * u / 2 + 4, '6 × 4', 10, c101.ink))
  parts.push(geo101Txt(558, 62, 'axis = side 6', 10, c101.faint, 'start'))
  parts.push(geo101Txt(520, 156, 'about side 6 → cylinder r = 4, h = 6', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(520, 174, 'V = π·4²·6 = 96π ≈ 301.5928947', 11.5, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(380, 220, 'the axis choice changes the solid: 144π vs 96π — worth 48π ≈ 150.7964474', 12.5, c101.green, 'middle', '700'))
  parts.push(geo101Txt(380, 242, 'every revolved solid has circular cross-sections perpendicular to its axis', 11.5, c101.teal))
  return geo101Svg(
    760, 262,
    'One 6 by 4 rectangle revolved about each of two sides gives two different cylinders',
    'Two panels at 9 pixels per unit. Left: the amber rectangle standing 6 units to the right of the dashed axis along its side of length 4, with the swept cylinder silhouette dashed around it, radius 6 and height 4, volume 144π about 452.3893421. Right: the same rectangle along its side of length 6, swept into a stubbier cylinder of radius 4 and height 6, volume 96π about 301.5928947. The closing note prices the difference as 48π.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B9 — the triangle→cone and semicircle→sphere sweeps     */
/* u = 10 px: triangle legs 6, 8; semicircle r = 5                     */
/* ------------------------------------------------------------------ */
const geo101FigB9 = (): string => {
  const parts: string[] = []
  const u = 10
  parts.push(geo101Txt(380, 20, 'THE REVOLUTION SWEEP — PLANE REGIONS SPUN INTO SOLIDS', 13, c101.ink, 'middle', '700'))
  // panel A: right triangle legs 6 (radius) × 8 (height) about leg 8
  parts.push(geo101Line(180, 64, 180, 156, c101.faint, 1.6, '3 4'))
  parts.push(geo101Line(180, 70, 120, 150, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(180, 150, 6 * u, 12, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Poly([[180, 70], [180, 150], [180 + 6 * u, 150]], c101.panel2, 0.75, c101.amber, 2.6))
  parts.push(geo101Txt(198, 124, '6 × 8', 10, c101.ink))
  parts.push(geo101Txt(180, 58, 'axis = leg 8', 10, c101.faint))
  parts.push(geo101Txt(180, 184, 'right triangle 6 × 8 about leg 8 → cone r = 6, h = 8', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(180, 202, 'V = (1/3)π·36·8 = 96π ≈ 301.5928947', 11.5, c101.amber, 'middle', '700'))
  // panel B: semicircle r = 5 about its diameter
  parts.push(geo101Line(520, 60, 520, 180, c101.faint, 1.6, '3 4'))
  parts.push(geo101Circ(520, 120, 5 * u, c101.faint, 1.6, '4 4'))
  parts.push(`<path d="M 520 70 A ${5 * u} ${5 * u} 0 0 1 520 170 Z" fill="${c101.panel2}" fill-opacity="0.75" stroke="${c101.amber}" stroke-width="2.6"/>`)
  parts.push(geo101Txt(575, 126, 'r = 5', 10, c101.ink, 'start'))
  parts.push(geo101Txt(520, 58, 'axis = diameter', 10, c101.faint))
  parts.push(geo101Txt(520, 208, 'semicircle r = 5 about its diameter → sphere', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(520, 226, 'V = (4/3)π·5³ = 500π/3 ≈ 523.5987756', 11.5, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(380, 262, 'the swept plane region is the generating curve of the solid of revolution', 11.5, c101.teal))
  parts.push(geo101Txt(380, 282, 'slices perpendicular to the axis are circular in every case: discs for the cylinder and cone, discs for the sphere', 11, c101.ink))
  return geo101Svg(
    760, 302,
    'A triangle sweeps a cone and a semicircle sweeps a sphere',
    'Two panels at 10 pixels per unit. Left: the amber right triangle with legs 6 and 8 standing on the dashed vertical axis along leg 8; the swept cone silhouette is dashed behind it with base ellipse, volume 96π about 301.5928947. Right: the amber semicircle of radius 5 on its vertical diameter axis, inside the dashed sphere it sweeps, volume (4/3)π times 5 cubed = 500π/3 about 523.5987756. Notes name the generating curve and the circular cross-sections.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the Cavalieri volume comparison                */
/* u = 13 px: base 6 → 78, height 8 → 104, shear 4 → 52                */
/* ------------------------------------------------------------------ */
const geo101FigS3 = (): string => {
  const parts: string[] = []
  const u = 13
  const base = 6 * u, hgt = 8 * u, shear = 4 * u
  const top = 70, bot = top + hgt
  parts.push(geo101Txt(380, 20, 'EQUAL HEIGHT + EQUAL SLICES AT EVERY LEVEL: 192 = 192', 13, c101.ink, 'middle', '700'))
  parts.push(geo101Rect(90, top, base, hgt, c101.panel, 0.45, c101.mid, 2.6))
  parts.push(geo101Line(90, bot, 90 + base, bot, c101.ink, 3))
  parts.push(geo101Poly([[330, bot], [330 + base, bot], [330 + base + shear, top], [330 + shear, top]], c101.panel2, 0.45, c101.amber, 2.6))
  parts.push(geo101Line(330, bot, 330 + base, bot, c101.ink, 3))
  // faint slice lines at 2 and 6 units
  for (const k of [2, 6]) {
    const y = bot - k * u
    const x0 = 330 + ((bot - y) / hgt) * shear
    parts.push(geo101Line(90, y, 90 + base, y, c101.teal, 1.6, '5 4'))
    parts.push(geo101Line(x0, y, x0 + base, y, c101.teal, 1.6, '5 4'))
  }
  // the highlighted slab at 4 units: the same 6 × 4 slice in both solids
  parts.push(geo101Rect(90, 116, base, 12, c101.panel, 0.95, c101.teal, 2.4))
  parts.push(geo101Txt(129, 109, 'the 6 × 4 slab: area 24', 10.5, c101.teal, 'middle', '700'))
  parts.push(geo101Poly([[359, 116], [437, 116], [431, 128], [353, 128]], c101.panel, 0.95, c101.teal, 2.4))
  parts.push(geo101Txt(395, 109, 'sheared: still area 24', 10.5, c101.teal, 'middle', '700'))
  parts.push(geo101Txt(129, 196, 'right prism', 12, c101.mid, 'middle', '700'))
  parts.push(geo101Txt(129, 214, '24 × 8 = 192', 12, c101.green, 'middle', '700'))
  parts.push(geo101Txt(395, 196, 'oblique prism', 12, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(395, 214, '24 × 8 = 192', 12, c101.green, 'middle', '700'))
  parts.push(geo101Txt(380, 262, 'Cavalieri: equal heights and equal cross-sections at every level force equal volumes', 11.5, c101.ink))
  parts.push(geo101Txt(380, 282, 'the slab travels the shear unchanged — 24 everywhere, so 24 × 8 = 192 twice over', 11, c101.teal))
  return geo101Svg(
    760, 302,
    'The Cavalieri comparison: one highlighted slice slab in a right and an oblique prism',
    'Left: the right prism rectangle with base 78 and height 104 pixels; right: the oblique prism parallelogram sheared 52 pixels. Faint dashed teal slice lines cross both at heights 2 and 6 units; the highlighted slab at height 4 is drawn solid teal in both solids, area 24 in each, with labels noting the shear changes nothing. Both volumes read 24 × 8 = 192, and the closing note states the principle.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the rectangle→cylinder volumes, computed       */
/* u = 9 px, with the Pappus cross-check line under each panel         */
/* ------------------------------------------------------------------ */
const geo101FigS4 = (): string => {
  const parts: string[] = []
  const u = 9
  parts.push(geo101Txt(380, 20, 'ONE RECTANGLE 6 × 4, TWO AXES, TWO VOLUMES — COMPUTED', 13, c101.ink, 'middle', '700'))
  // panel A: about side 4
  parts.push(geo101Line(200, 74, 200, 130, c101.faint, 1.6, '3 4'))
  parts.push(geo101Rect(200 - 6 * u, 84, 2 * 6 * u, 4 * u, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(200, 84, 6 * u, 10, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(200, 84 + 4 * u, 6 * u, 10, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Rect(200, 84, 6 * u, 4 * u, c101.panel2, 0.75, c101.amber, 2.6))
  parts.push(geo101Txt(200, 156, 'about side 4: r = 6, h = 4', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(200, 174, 'V = π r²h = π·36·4 = 144π ≈ 452.3893421', 11.5, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(200, 192, 'centroid path 2π·3 = 6π; 24 × 6π = 144π — Pappus agrees', 10.5, c101.teal))
  // panel B: about side 6
  parts.push(geo101Line(520, 62, 520, 132, c101.faint, 1.6, '3 4'))
  parts.push(geo101Rect(520 - 4 * u, 70, 2 * 4 * u, 6 * u, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70 + 6 * u, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Rect(520, 70, 4 * u, 6 * u, c101.panel2, 0.75, c101.amber, 2.6))
  parts.push(geo101Txt(520, 156, 'about side 6: r = 4, h = 6', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(520, 174, 'V = π r²h = π·16·6 = 96π ≈ 301.5928947', 11.5, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(520, 192, 'centroid path 2π·2 = 4π; 24 × 4π = 96π — Pappus agrees', 10.5, c101.teal))
  parts.push(geo101Txt(380, 240, 'the axis choice is worth 144π − 96π = 48π ≈ 150.7964474', 12.5, c101.green, 'middle', '700'))
  parts.push(geo101Txt(380, 262, 'the rectangle is the generating region; the axis decides what it becomes', 11, c101.ink))
  return geo101Svg(
    760, 282,
    'The two cylinder volumes from one rectangle, each verified two ways',
    'Two panels at 9 pixels per unit: the amber 6 by 4 rectangle on its side-4 axis sweeping the tall-waisted cylinder of volume 144π about 452.3893421, and on its side-6 axis sweeping the wider-waisted cylinder of volume 96π about 301.5928947. Under each volume a teal line repeats the Pappus cross-check (area 24 times the centroid path 6π or 4π), and the closing note prices the axis choice at 48π.',
    parts,
  )
}

/* -- FIGURE APPEND MARKER (figures land above this line) -- */

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo101: Lesson = {
  id: 'geo-cross-sections-and-solids-of-revolution',
  number: '10.1',
  title: 'Cross-Sections and Solids of Revolution',
  concepts: [
    'cross-section',
    'plane of section',
    'great circle',
    'small circle',
    'slice machine',
    'Cavalieri’s principle',
    'solid of revolution',
    'generating curve',
  ],
  objectives: [
    'Name the plane of section and the cross-section it cuts out, and explain why the census of cross-sections acts as the solid’s fingerprint',
    'Run the cylinder census: a horizontal slice is the base again ($\\pi r^2$), an axial vertical slice is the rectangle $2r \\times h$ (witness $r=5$, $h=12$: area 120), and an off-axis slice is shrunk by the chord $2\\sqrt{r^2 - d^2}$',
    'Derive the cone slice machine $r(y) = r(h-y)/h$ from similar triangles and price the witness table ($r=6$, $h=12$; $y = 0, 3, 6, 9, 12$) together with the area ratio law $16:9:4:1$',
    'Derive $\\rho = \\sqrt{R^2 - d^2}$ for sphere slices from the centre–foot–point right triangle, distinguish great circles from small circles, and verify the 3-4-5 slice at $R = 5$',
    'State Cavalieri’s principle exactly, run the oblique-versus-right prism experiment (base $6 \\times 4$, height 8: both volumes 192), and say honestly that Integral Calculus owns the proof',
    'Name the generating curve behind the cylinder, cone and sphere, price every pinned revolution volume ($144\\pi$, $96\\pi$, $128\\pi$, $500\\pi/3$), and name the conic sections without claiming their equations',
  ],
  prerequisites: ['geo-sectors-segments-and-combinations-of-figures', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-tangents-and-similar-figures-by-construction', 'geo-pythagoras-proved-the-theorem-earned'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the knife and the solid                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A new question: what the knife does to a solid' },
    {
      kind: 'para',
      text: 'Everything this book has measured so far lived on the flat: segments with lengths, regions with areas, angles with their opening. A solid is a different animal. It has an inside — a set of points you cannot see all at once from any single direction — and the first tool ever invented for looking inside one is beautifully blunt: an ideal flat sheet, pushed straight through. Geometry calls the sheet a plane of section, and it asks the only question a sheet can ask: where do you and the solid meet? The meeting is a flat picture — a disc, a rectangle, a circle, a curve — and that picture is called the cross-section. Slice an orange horizontally and you see a disc; slice it through the stem line and you see a different, lens-shaped picture. The solid did not change; only the place of the cut did. From this moment on, that is the game: fix the solid, move the knife, and record exactly what comes out at every position.',
    },
    {
      kind: 'para',
      text: 'Let us be precise about the instruments, because the whole chapter stands on them. A plane of section is infinite in every direction and has zero thickness — it is the same idealised flat that carried your planar geometry, now used as a blade. The cross-section is the set of points the plane and the solid share: for a solid block it is a plane region (bounded by a closed curve the lesson will compute), and for a hollow surface like a sphere’s shell it is a curve. One knife, one solid, many positions — and the census of all those positions is a fingerprint. Two different solids can cast the same shadow from one direction, but no two solids in this lesson share their complete slice record: the cylinder, the cone and the sphere are told apart instantly by asking what the horizontal planes meet. That is the practical meaning of the phrase you will meet in every section that follows: the cross-section is the solid’s fingerprint.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The plane of section and the cross-section',
      text: 'A plane of section is an ideal flat sheet — infinite, infinitely thin — passed through a solid at some fixed position. The cross-section is the set of points the plane and the solid have in common: a plane region for a solid block (its boundary is the section curve), a curve for a hollow shell. Slicing is always relative to a stated position and direction; the same solid with the same knife at a different position generally gives a different cross-section, and the full table of cross-sections by position is the solid’s fingerprint.',
    },
    {
      kind: 'para',
      text: 'Why should a census of flat pictures be worth a chapter? Because two of the most powerful ideas in geometry run on it. The first is stacking: if you know the area of every horizontal slice and you know how tall the solid is, you have almost priced its volume — Cavalieri’s principle in Section 6 makes that exact. The second is spinning: if you know a plane region and an axis, sweeping the region around the axis manufactures a solid of revolution whose slices are forced by the region — Section 7 builds the cylinder, the cone and the sphere that way. Both ideas convert a three-dimensional question into a two-dimensional bookkeeping problem, and both are the honest ancestors of the integral calculus you will meet later: the slice areas of this lesson are precisely the values an integral will one day add up.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) What does a knife meet inside the cylinder and the prism — at every height, and at every sideways offset?',
        '(ii) What law governs the shrinking slices of the cone, and can it be proved from similar triangles rather than guessed from pictures?',
        '(iii) What law governs the slices of the sphere, and what makes one of them a great circle?',
        '(iv) When do two different solids have equal volumes by slicing alone — Cavalieri’s principle, stated exactly and used honestly?',
        '(v) What does spinning a plane region about an axis produce, and how do the axis choices change the answer?',
      ],
    },
    {
      kind: 'para',
      text: 'One habit before the knives come out, because this book keeps its promises about what is proved and what is only verified. Everything in Sections 2, 3 and 4 is proved from planar geometry you already own — similar triangles, Pythagoras, the area formulas of earlier chapters. Section 6 contains one statement — Cavalieri’s principle — that geometry can state exactly and verify by experiment, but whose full proof belongs to Integral Calculus; we will say so plainly where it happens. The route: Section 2 slices the cylinder and the prism, Section 3 builds the cone’s slice machine and its witness table, Section 4 slices the sphere and meets the great circle, Section 5 names the conic sections honestly, Section 6 states Cavalieri, Section 7 spins regions into solids of revolution, and Section 8 collects the exam shape of it all.',
    },

    /* -------------------------------------------------------------- */
    /* 2. slicing the cylinder and the prism                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Slicing the cylinder and the prism: the honest slices' },
    {
      kind: 'para',
      text: 'Start with the friendliest solid in the zoo, because it is the one whose slices never surprise. A right circular cylinder of radius $r$ and height $h$ is the set of points at distance $r$ from a vertical axis, between two horizontal planes. Now ask the census question. A horizontal plane — perpendicular to the axis, parallel to the base — meets the cylinder in a disc, and because every horizontal plane sits the same distance $r$ from the axis, the disc is the base itself, reproduced at every height: area $\\pi r^2$, always. On the witness cylinder $r = 5$ that is $25\\pi \\approx 78.5398163$ at the bottom, at the middle, at the top — the slice record never changes. This is what the lesson will call a uniform cross-section, and the cylinder and the prism are its two crowned members. A solid with this property is essentially a two-dimensional area stacked straight up, which is exactly why its volume will be base times height.',
    },
    {
      kind: 'figure',
      caption: 'The cylinder census in three panels, true to scale at $r = 5$, $h = 12$: the horizontal cut returns the base disc ($25\\pi \\approx 78.5398163$ at every height), the axial vertical cut returns the full rectangle $2r \\times h = 10 \\times 12$ with area $2rh = 120$, and the off-axis vertical cut at distance $d = 3$ returns the narrower amber rectangle of width $2\\sqrt{25 - 9} = 8$, area $96$.',
      svg: geo101FigB1(),
    },
    {
      kind: 'para',
      text: 'Turn the knife upright and the answer changes, which is the first real lesson of slicing: position matters. A vertical plane through the axis meets the cylinder in a rectangle of width $2r$ and height $h$ — the plane crosses the base disc along a full diameter, and runs the full height — so on the witness cylinder it cuts $10 \\times 12 = 120$. The same vertical knife, slid sideways so it misses the axis by a distance $d$, meets the base disc in a chord instead of a diameter. In the base circle, the segment from the centre to the chord’s endpoint and the perpendicular from the centre to the chord make a right triangle with hypotenuse $r$ and one leg $d$, so the half-chord is $\\sqrt{r^2 - d^2}$ and the chord is $2\\sqrt{r^2 - d^2}$. The slice is the rectangle of that width and the full height $h$: at $d = 3$ on the witness cylinder, width $2\\sqrt{25 - 9} = 8$, area $8 \\times 12 = 96$ — smaller than the axial 120, exactly by the amount the chord fell short of the diameter. As the plane slides out toward the rim, $d \\to r$, the chord shrinks to nothing: the cylinder tapers to a tangent line in the section, though the solid itself never tapers.',
    },
    {
      kind: 'para',
      text: 'The prism behaves the same way, with one shape changed. A prism is the solid you get by translating a base region along a straight line; its horizontal slices are copies of the base at every height, whether the prism stands upright (right prism) or leans (oblique prism) — the horizontal knife always finds the base area. The vertical slices differ: in a right prism a vertical plane parallel to a side meets rectangles (a right rectangular prism sliced through its body gives rectangles, as any loaf of bread testifies); in an oblique prism the same vertical knife meets parallelograms, tilted by the lean. So the census of a prism splits by direction exactly as the cylinder’s did: horizontal slices constant at the base area, vertical slices carrying the lean or the width. Hold on to that pairing — constant horizontal slices against direction-dependent vertical slices — because Cavalieri’s principle in Section 6 will show that the horizontal record alone already forces the volume.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A vertical slice of a cylinder is NOT always 2r wide',
      text: 'The rectangle $2r \\times h$ appears only when the plane passes through the axis. Off the axis by $d$, the width is the chord $2\\sqrt{r^2 - d^2}$, and the slice area is $2h\\sqrt{r^2 - d^2}$: at $r = 5$, $h = 12$, $d = 3$ it is $96$, not $120$. The error is guessing the section from the silhouette instead of asking where the plane meets the base circle — the chord law, straight from Pythagoras in the base, is the honest answer.',
    },
    {
      kind: 'formula',
      name: 'The cylinder slice census',
      latex: 'horizontal: \\; \\pi r^2 \\quad axial: \\; 2rh \\quad off-axis at d: \\; 2h\\sqrt{r^2 - d^2}',
      note: 'witness $r=5$, $h=12$: horizontal $25\\pi \\approx 78.5398163$ at every height; axial $120$; off-axis at $d=3$: chord $8$, area $96$',
    },

    /* -------------------------------------------------------------- */
    /* 3. slicing the cone: the slice machine                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Slicing the cone: the slice machine' },
    {
      kind: 'para',
      text: 'The cone is where slicing starts to earn its keep, because its slices shrink in a law-governed way. Set the cone on its base: radius $r$, height $h$, apex directly above the centre of the base. Measure the position of a horizontal knife by $y$, the height of the plane above the base plane, running from $y = 0$ at the base to $y = h$ at the apex. The slice is again a disc — every horizontal plane meets a cone in a circle — but this time the radius changes with $y$, from the full $r$ at the base down to $0$ at the apex. The question that makes this section a proof rather than a picture: what is the radius $r(y)$ at height $y$, exactly? The answer is a two-line argument from similar triangles, and once it is proved, every slice radius, slice area and ratio in this chapter falls out of it like change from a purse.',
    },
    {
      kind: 'derivation',
      title: 'The slice machine, proved from similar triangles',
      statement: 'Claim: for a cone of base radius $r$ and height $h$, the horizontal slice at height $y$ above the base is a disc of radius $r(y) = \\tfrac{r\\,(h-y)}{h}$ — shrinking linearly from $r$ at $y=0$ to $0$ at $y=h$. The proof lives entirely in the axial cross-section.',
      steps: [
        {
          label: 'Reduce to the axial triangle',
          formula: 'axial section: \\; \\triangle with base \\; 2r, \\; height \\; h',
          explanation: 'Cut the cone with a vertical plane through the axis: the section is an isosceles triangle of base $2r$ and height $h$, and every horizontal slice appears in it as a segment parallel to the base. The slice disc’s radius is exactly half that segment — so finding $r(y)$ is a planar problem about parallel lines in a triangle, the geometry of Chapter 9’s similar figures.',
        },
        {
          label: 'The mini triangle is similar to the whole',
          formula: '\\frac{r(y)}{h - y} \\; = \\; \\frac{r}{h}',
          explanation: 'The small triangle from the apex down to the slice has height $h - y$ and base $2\\,r(y)$; it shares the apex angle and has its base parallel to the big triangle’s base, so it is similar to the axial triangle by AA. Similar triangles have proportional sides — the ratio of base to height is the same in both: $r(y)/(h-y) = r/h$.',
        },
        {
          label: 'Solve for the slice radius',
          formula: 'r(y) \\; = \\; \\frac{r\\,(h - y)}{h}',
          explanation: 'One multiply clears the denominator. The machine says the radius falls linearly: each unit of height surrendered costs exactly $r/h$ units of radius. At the apex ($y = h$) it gives $0$; at the base ($y = 0$) it gives $r$ — the endpoints are right, and a linear law pinned at both endpoints is fixed everywhere.',
        },
        {
          label: 'The witness check (r = 6, h = 12)',
          formula: 'r(3) = 4.5, \\quad r(6) = 3, \\quad r(9) = 1.5',
          explanation: 'The machine evaluates instantly: at one quarter of the way up, $r(3) = 6 \\cdot 9/12 = 4.5$; at midheight, $r(6) = 6 \\cdot 6/12 = 3$; at three quarters, $r(9) = 6 \\cdot 3/12 = 1.5$. The figure draws all three slices to scale, and the harness recomputes every one of these numbers before this lesson ships.',
        },
      ],
      result: 'The cone’s horizontal slice at height $y$ is a disc of radius $r(y) = r(h-y)/h$ — a linear law proved by AA similarity in the axial cross-section, with the witness cone $r = 6$, $h = 12$ giving $4.5$, $3$, $1.5$ at $y = 3, 6, 9$.',
    },
    {
      kind: 'figure',
      caption: 'The slice machine drawn true to scale on the witness cone $r = 6$, $h = 12$: the slices at $y = 3, 6, 9$ carry radii $4.5$, $3$, $1.5$, each with its right-angle mark against the axis; the amber dashed leg marks $h - y = 6$ for the midheight slice, whose mini triangle is similar to the axial triangle by AA.',
      svg: geo101FigB2(),
    },
    {
      kind: 'equation',
      latex: 'r(y) \\; = \\; \\frac{r\\,(h - y)}{h} \\tag{10.1}',
      note: 'the slice machine (equation 10.1) — proved above from similar triangles; witness $r = 6$, $h = 12$: $r(3) = 4.5$, $r(6) = 3$, $r(9) = 1.5$',
    },
    {
      kind: 'para',
      text: 'Now price the areas. Each slice is a disc, so its area is $\\pi\\,r(y)^2$ — the machine’s output squared, times π. On the witness cone the table runs: at $y = 0$ the base disc, radius 6, area $36\\pi \\approx 113.0973355$; at $y = 3$, radius 4.5, area $20.25\\pi \\approx 63.6172512$; at $y = 6$, radius 3, area $9\\pi \\approx 28.2743339$; at $y = 9$, radius 1.5, area $2.25\\pi \\approx 7.0685835$; at $y = 12$, radius 0, area 0. Look at how the areas fall: they are not dropping linearly the way the radii do — the area at $y = 3$ is well under half the base area, and the top quarter of the cone holds almost nothing. The radii obey one law (linear) and the areas obey a different law (quadratic), and keeping the two straight is the difference between understanding this chapter and flailing at it.',
    },
    {
      kind: 'table',
      caption: 'The witness table for the slice machine at $r = 6$, $h = 12$: heights $y$ above the base, the machine’s slice radius $r(y)$, and the slice area $\\pi r(y)^2$. The area column carries the ratio law that the bars make visible.',
      head: ['height y', 'slice radius r(y) = 6(12 − y)/12', 'slice area π r(y)²', 'area ÷ base area'],
      rows: [
        ['0', '6', '36π ≈ 113.0973355', '1 = 16/16'],
        ['3', '4.5', '20.25π ≈ 63.6172512', '9/16'],
        ['6', '3', '9π ≈ 28.2743339', '1/4 = 4/16'],
        ['9', '1.5', '2.25π ≈ 7.0685835', '1/16'],
        ['12', '0', '0', '0'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The slice areas as bars, with heights proportional to the true values: the ratio $16 : 9 : 4 : 1$ is exact, because each area is $\\pi$ times a squared radius and the squared radii $36, 20.25, 9, 2.25$ divide by $2.25$ to give $16, 9, 4, 1$.',
      svg: geo101FigB3(),
    },
    {
      kind: 'para',
      text: 'The ratio hiding in the table deserves its own name, because it generalises far beyond this cone. Areas of similar plane figures scale as the square of the scale factor — the similar-figures law you proved in Chapter 9 — and every slice of a cone is similar to the base with scale $(h-y)/h$. So the slice at $y = 3$ carries $\\left(\\tfrac{4.5}{6}\\right)^2 = \\tfrac{9}{16}$ of the base area; at $y = 6$, one quarter; at $y = 9$, one sixteenth. The full ladder $36 : 20.25 : 9 : 2.25$ divides by $2.25$ to the pristine $16 : 9 : 4 : 1$, and the same law would hold on any cone: square the machine’s radii and the same ratios appear. This is the slice-area ratio law, and it is the kind of statement an examiner loves precisely because it cannot be memorised without being understood — the numbers come from the machine, and the machine comes from similar triangles.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the machine does not say — the honest flag',
      text: 'The slice machine prices every slice, but a volume is not one slice: it is all of them, added, and there are infinitely many heights to add. Making sense of that infinite sum — and getting the cone’s volume $\\tfrac{1}{3}\\pi r^2 h$ out of it — is the founding problem of Integral Calculus, and this book will not pretend otherwise. What geometry can do here is threefold: prove the radius law exactly (done, above), price any finite list of slices exactly (the witness table), and verify the volume story by experiment when Cavalieri’s principle arrives in Section 6. The flag stands: the addition itself belongs to calculus.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — run the slice machine end to end',
      steps: [
        'Set-up: the witness cone, base radius $r = 6$, height $h = 12$, with $y$ measured up from the base. The machine (proved above) reads $r(y) = 6(12 - y)/12$.',
        'Price the slice at $y = 4$: the machine gives $r(4) = 6 \\cdot (12 - 4)/12 = 6 \\cdot 8/12 = 4$ — a disc of radius 4.',
        'Its area: $\\pi \\cdot 4^2 = 16\\pi \\approx 50.2654825$ — and by the ratio law it must be $\\left(\\tfrac{4}{6}\\right)^2 = \\tfrac{4}{9}$ of the base area $36\\pi$, and $36\\pi \\cdot \\tfrac{4}{9} = 16\\pi$: the two routes agree, as they must.',
        'Now run the machine backwards: where does the slice radius equal 2? Solve $6(12 - y)/12 = 2$, so $12 - y = 4$ and $y = 8$ — the radius-2 disc sits two thirds of the way up.',
        'Check the inverted answer at the endpoints of sense: $y = 8$ is above the midheight slice ($r = 3$ at $y = 6$) and below the $r = 1.5$ slice at $y = 9$, and 2 is between 3 and 1.5 — the machine’s monotone fall makes every inversion self-checking.',
      ],
      answer: 'At $y = 4$ the slice is a disc of radius 4 and area $16\\pi \\approx 50.2654825$; the radius-2 slice sits at $y = 8$.',
    },
    {
      kind: 'formula',
      name: 'The cone slice machine',
      latex: 'r(y) \\; = \\; \\frac{r\\,(h - y)}{h}',
      note: 'radius of the horizontal slice $y$ above the base; witness $r=6$, $h=12$: $r(3) = 4.5$, $r(6) = 3$, $r(9) = 1.5$, and backwards: radius 3 sits at $y = 6$',
    },
    {
      kind: 'formula',
      name: 'The slice-area ratio law',
      latex: '\\frac{A(y)}{A(0)} \\; = \\; \\left(\\frac{h - y}{h}\\right)^{\\!2}',
      note: 'areas scale as the square of the machine’s scale — witness cone: $36\\pi : 20.25\\pi : 9\\pi : 2.25\\pi = 16 : 9 : 4 : 1$; the $y=3$ slice holds $9/16$ of the base area',
    },

    /* -------------------------------------------------------------- */
    /* 4. slicing the sphere                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Slicing the sphere: the great circle and the 3-4-5 slice' },
    {
      kind: 'para',
      text: 'The sphere is slicing’s proudest customer, because its answer never depends on the direction of the knife — only on the distance from the centre. Take a sphere of radius $R$ with centre $C$, and pass any plane at distance $d$ from $C$ (if the plane misses the sphere entirely, there is no slice; if it just grazes the rim, the slice is a single point; otherwise it cuts a genuine circle). The slice circle’s radius deserves its own letter, $\\rho$, and the whole law of the sphere is a formula for $\\rho$ in terms of $R$ and $d$. The proof instrument is a right triangle you can build every time: drop the perpendicular from the centre $C$ to the plane, meeting it at the foot $F$; take any point $P$ where the slice circle meets the sphere’s surface. Then $CF = d$, $FP = \\rho$, and $CP$ joins the centre to a point of the surface, so $CP = R$ — and there is the triangle, with the right angle waiting at $F$.',
    },
    {
      kind: 'derivation',
      title: 'The sphere slice law, from the centre–foot–point triangle',
      statement: 'Claim: a plane at distance $d$ from the centre of a sphere of radius $R$ meets the sphere in a circle of radius $\\rho = \\sqrt{R^2 - d^2}$, centred at the foot of the perpendicular from the centre. The witness $R = 5$ gives the 3-4-5 slice.',
      steps: [
        {
          label: 'The foot is the centre of the slice circle',
          formula: 'CF \\perp \\text{plane}, \\; CF = d',
          explanation: 'The foot $F$ is the plane’s nearest point to $C$. Spin the whole picture about the line $CF$: the sphere maps to itself, the plane maps to itself, so the section maps to itself — the slice is a circle whose centre is the fixed point $F$. (Symmetry, not measurement: the rotation is an isometry fixing both the sphere and the plane.)',
        },
        {
          label: 'Every slice point finishes the right triangle',
          formula: 'CF = d, \\quad FP = \\rho, \\quad CP = R, \\quad \\angle F = 90^{\\circ}',
          explanation: 'Take $P$ on the slice circle. $FP$ lies in the plane, $CF$ is perpendicular to the plane, so the angle at $F$ is a right angle. $CP$ runs from the centre to a point of the surface, so it is a radius: $CP = R$. Three sides, one right angle — Pythagoras applies exactly.',
        },
        {
          label: 'Pythagoras gives the law',
          formula: '\\rho^2 \\; = \\; R^2 - d^2 \\quad\\Rightarrow\\quad \\rho \\; = \\; \\sqrt{R^2 - d^2}',
          explanation: 'The hypotenuse is the longest side, so the slice radius $\\rho$ is largest at $d = 0$ and dies away to $0$ as $d \\to R$: the sphere is fattest through its centre and tapers to a point at the tangent plane. Every number in the witness table below is this one formula evaluated.',
        },
        {
          label: 'The 3-4-5 witness (R = 5)',
          formula: 'd = 0 \\to \\rho = 5, \\quad d = 3 \\to \\rho = 4, \\quad d = 4 \\to \\rho = 3',
          explanation: 'At $d = 0$ the slice is the great circle, radius $5$. At $d = 3$: $\\rho = \\sqrt{25 - 9} = 4$. At $d = 4$: $\\rho = \\sqrt{25 - 16} = 3$ — the legs swap, because Pythagoras treats $d$ and $\\rho$ symmetrically. The slice areas follow: $25\\pi \\approx 78.5398163$, then $16\\pi \\approx 50.2654825$, then $9\\pi \\approx 28.2743339$.',
        },
      ],
      result: 'The sphere’s slice at distance $d$ from the centre is a circle of radius $\\rho = \\sqrt{R^2 - d^2}$ — proved by symmetry for the centre and Pythagoras for the size; at $R = 5$ the distances $0, 3, 4$ give the radii $5, 4, 3$ and the areas $25\\pi, 16\\pi, 9\\pi$.',
    },
    {
      kind: 'figure',
      caption: 'The sphere slice law drawn true to scale at $R = 5$, $d = 3$: the slice circle of radius $\\rho = 4$ appears as a flattened teal ellipse with its front chord solid; the centre–foot–point triangle $C, F, P$ carries the right-angle mark at $F$, legs $d = 3$ and $\\rho = 4$, hypotenuse $R = 5$ — the 3-4-5 slice, straight from Pythagoras.',
      svg: geo101FigB4(),
    },
    {
      kind: 'para',
      text: 'The case $d = 0$ is famous enough to carry its own name. A great circle is the slice through the centre of the sphere: radius exactly $R$, the largest circle the sphere can produce, the sphere’s private equator. Any slice with $d > 0$ is a small circle — smaller, and shrinking as the plane slides toward the tangent plane. What makes the sphere the most symmetric solid in the book is the every-direction clause: every plane through $C$ gives a great circle, whatever direction the plane faces, and all great circles have the same radius $R$. The cylinder and the cone cannot say this — tilt their axial planes and the slices degrade to chords and off-centre curves; only the sphere answers every direction identically. The census in the next figure shows the great circle flanked by its small cousins at $d = 3$ and $d = 4$, each priced by the law.',
    },
    {
      kind: 'figure',
      caption: 'Great versus small circles on the sphere $R = 5$: the solid violet ellipse through the centre is the great circle ($d = 0$, $\\rho = R = 5$); the dashed teal and orange ellipses are the small circles at $d = 3$ ($\\rho = 4$) and $d = 4$ ($\\rho = 3$) — every horizontal width is the true chord $2\\sqrt{25 - d^2}$.',
      svg: geo101FigB5(),
    },
    {
      kind: 'table',
      caption: 'The sphere’s slice table at $R = 5$: the distance $d$ from the centre, the slice radius $\\rho = \\sqrt{25 - d^2}$, and the slice area. The middle and last rows are the 3-4-5 slice and its swap.',
      head: ['distance d from centre', 'slice radius ρ = √(25 − d²)', 'slice area π ρ²', 'what the slice is'],
      rows: [
        ['0', '5', '25π ≈ 78.5398163', 'the great circle'],
        ['3', '4', '16π ≈ 50.2654825', 'a small circle — the 3-4-5 slice'],
        ['4', '3', '9π ≈ 28.2743339', 'a small circle — the 3-4-5 slice, legs swapped'],
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Great circle, small circle, and the symmetry clause',
      text: 'A great circle of a sphere of radius $R$ is the cross-section by a plane through the centre: it has radius exactly $R$, the largest slice the sphere offers. A small circle is any other cross-section: radius $\\rho = \\sqrt{R^2 - d^2} < R$ for the plane’s distance $d > 0$ from the centre. The symmetry clause: every plane through the centre yields a great circle, in every orientation, and all of them are congruent — the sphere is the only solid for which the slice answer is independent of the direction of the knife as well as of the sideways position.',
    },
    {
      kind: 'formula',
      name: 'The sphere slice law',
      latex: '\\rho \\; = \\; \\sqrt{R^2 - d^2}',
      note: 'slice radius at distance $d$ from the centre; witness $R = 5$: $d = 0 \\to 5$ (great circle), $d = 3 \\to 4$, $d = 4 \\to 3$ — areas $25\\pi \\approx 78.5398163$, $16\\pi \\approx 50.2654825$, $9\\pi \\approx 28.2743339$',
    },

    /* -------------------------------------------------------------- */
    /* 5. the conic sections, named honestly                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The conic sections, named honestly' },
    {
      kind: 'para',
      text: 'Every horizontal knife in Section 3 cut a circle off the cone. Now tilt the blade and watch the family open. The classification reads the angle of the cutting plane against the axis and the generators (the straight sides of the axial triangle, at $\\arctan(h/r)$ from the horizontal). A plane perpendicular to the axis cuts the circle we have priced to the last decimal. A plane tilted a little — steeper than horizontal but shallower than every generator — cuts a closed oval that is not round: the ellipse, the circle’s stretched sibling. Tilt further until the plane is exactly parallel to one generator and the section stops closing: the parabola, the boundary case, running off to infinity in one direction. Tilt past that — parallel to the axis, or steeper than every generator — and the plane escapes through the cone’s side: the section is the hyperbola branch, and on a full double cone the same plane slices the second nappe too, giving the mirrored second branch. One cone, one family of planes, four curves: circle, ellipse, parabola, hyperbola — the conic sections.',
    },
    {
      kind: 'figure',
      caption: 'The four conic sections as knife positions on one cone outline: the horizontal cut (teal) gives the circle, the gentle incline (amber) the ellipse, the cut parallel to a generator (orange) the parabola, and the vertical cut steeper than every generator (red) a hyperbola branch. The half-widths of the horizontal cut are computed from the cone’s true proportions; the labels name the planes by their angle clause.',
      svg: geo101FigB6(),
    },
    {
      kind: 'para',
      text: 'Here is the honesty clause, stated as promised: in this lesson the conic sections are NAMED and ORDERED by the angle of the knife, and nothing more is claimed. We do not write their equations, because an equation needs coordinates, and coordinates live in Coordinate Geometry — that chapter will derive the ellipse, parabola and hyperbola from their focus–directrix definitions and read the same four knife-positions back out of the algebra. What this lesson legitimately owns is the circle case in full (the slice machine of Section 3 prices it) and the vocabulary of the ordering, which examinations assume: perpendicular to the axis gives the circle; a gentle incline gives the ellipse; parallel to a generator is the parabola’s exact boundary; steeper than every generator gives the hyperbola branch. When a later chapter proves the same statements from the quadratic equations, you will recognise the geometry already standing underneath.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Apollonius named the family',
      text: 'The four curves and their names come from Apollonius of Perga’s Conics (about 200 BCE), the eight-book treatise that organised the knife-angle classification and much of the curves’ behavior geometrically — centuries before coordinates existed. The English names trace to the Greek: ellipse (“falls short”), parabola (“applied alongside”), hyperbola (“exceeds”) — words Apollonius also used for the three solution cases of area-application problems, a reminder that the vocabulary of conics grew out of the same cutting-and-comparing habit this chapter runs on.',
    },

    /* -------------------------------------------------------------- */
    /* 6. Cavalieri’s principle                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Cavalieri’s principle: when slices force a volume' },
    {
      kind: 'para',
      text: 'Stack a pile of coins, then push the stack sideways so it leans like a tipsy tower. Ask the bookkeeping question: did the pile gain or lose material? Every coin is exactly the coin it was — same disc, same thickness — and the pile has the same height and the same number of coins; only their positions slid sideways. So the leaning pile holds exactly as much metal as the upright one. Now replace coins by thin horizontal slabs and you hold the germ of the most useful volume theorem before calculus: a solid IS (nearly) a stack of thin slices, and if two solids can be sliced into slabs that match level by level, their slab-stacks pair up exactly — and the volumes must be equal. Bonaventura Cavalieri raised this observation into a method in 1635, and every oblique-solid computation in school geometry still runs on it.',
    },
    {
      kind: 'para',
      text: 'Run the experiment on the pair that will follow us into Lesson 10.2. First the right prism: base a $6 \\times 4$ rectangle, height 8. Every horizontal plane meets the base rectangle again — area 24 at the floor, at the ceiling, and at every level between — so the volume is $24 \\times 8 = 192$ by the uniform-cross-section rule. Now shear the prism: slide every level sideways by an amount that grows steadily with height, keeping the base and the height fixed. The oblique prism leans, its vertical edges are longer than 8, its vertical slices are parallelograms — and yet a horizontal plane at any level meets it in a $6 \\times 4$ rectangle again, because sliding a region sideways translates it without stretching it. Slice area 24 at every level, height 8: the leaning tower of slabs holds $24 \\times 8 = 192$, exactly as much as its upright twin. The figure draws the pair with matched slice lines; the harness recomputes both volumes before this lesson ships.',
    },
    {
      kind: 'figure',
      caption: 'The Cavalieri pair, true to scale: the right prism ($6 \\times 4$ base, height 8) and its sheared oblique twin, with dashed slice lines at heights 2, 4 and 6 crossing both solids in segments of the same length — every horizontal slice is the $6 \\times 4$ rectangle of area 24, so both volumes price at $24 \\times 8 = 192$.',
      svg: geo101FigB7(),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Cavalieri’s principle, stated exactly',
      text: 'Suppose two solids have equal heights, and every plane parallel to their base planes — taken at the same height in both — cuts cross-sections of equal area. Then the solids have equal volumes. In symbols for the witness pair: equal height 8 and slice area $A(y) = 24$ at every level force $V = 24 \\times 8 = 192$ for the right prism and the oblique prism alike. The statement is exact; the proof — that equal slice areas integrate to equal volumes — belongs to Integral Calculus, and this book flags it honestly: geometry verifies the principle by experiment (coins, shear, matched slabs) and uses it; calculus owns why it must be true.',
    },
    {
      kind: 'para',
      text: 'A word on what “verify by experiment” honestly means, because the distinction matters to this book. If a solid really were a stack of identical slabs, the coins argument would be a proof. Real solids vary their slices continuously, and the leap from “matched at finitely many levels” to “matched everywhere, so equal volumes” is exactly the leap calculus formalises. What geometry can do — and does here — is state the principle precisely, exhibit it on solids whose slice records are completely known (the prisms above; in a later chapter, the sphere against a punctured cylinder), and lean on it for everything Lesson 10.2 will need. There the oblique prism gets its volume from base times VERTICAL height — not base times slanted edge — and the whole reason is Cavalieri: the shear leaves every horizontal slice alone, so the lean is volume-invisible.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Where this is going: 10.2’s oblique family',
      text: 'Lesson 10.2 prices the uniform-cross-section family — prisms and cylinders, right and oblique — by base × height, and every oblique entry in that table is Cavalieri’s principle doing the work: the oblique prism equals the right prism on the same base and height because they match slice for slice. The slice machine of Section 3 is the language that argument is written in; when a later chapter prices the sphere at $\\tfrac{4}{3}\\pi R^3$, the same language reappears with the slice law $\\rho = \\sqrt{R^2 - d^2}$ running it.',
    },

    /* -------------------------------------------------------------- */
    /* 7. solids of revolution                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Solids of revolution: the generating curve' },
    {
      kind: 'para',
      text: 'Slicing reads a solid; revolution writes one. Take a plane region and a line in its plane — the axis — and spin the region a full turn about the axis: the solid it sweeps out is a solid of revolution, and the region is called its generating region (or generating curve, when only the boundary is named). The vocabulary is a two-part address: the region says what shape sweeps, the axis says where the pivot sits. A rectangle revolved about one of its sides sweeps a cylinder; a right triangle about a leg sweeps a cone; a semicircle about its diameter sweeps a sphere. One idea, three crowned solids — and the slices of Sections 2–4 are exactly what the sweep leaves behind, which is why this section can price every volume it draws without calculus.',
    },
    {
      kind: 'para',
      text: 'The axis choice is the first surprise, and it is worth slow reading. Take one rectangle, $6 \\times 4$. Revolve it about its side of length 4: the rectangle stands 6 units out from the axis and runs 4 units high, so the sweep is a cylinder of radius 6 and height 4 — volume $\\pi \\cdot 6^2 \\cdot 4 = 144\\pi \\approx 452.3893421$. Revolve the SAME rectangle about its side of length 6: now the radius is 4 and the height is 6, a stubbier, wider-waisted cylinder with volume $\\pi \\cdot 4^2 \\cdot 6 = 96\\pi \\approx 301.5928947$. One region, two axes, two different solids, and the difference is real: $144\\pi - 96\\pi = 48\\pi \\approx 150.7964474$. The slice census explains the gap mechanically — slices perpendicular to the axis are discs, and the disc radius is how far the region reaches from the axis, which is 6 in the first choice and 4 in the second. The axis does not just hold the solid up; it chooses which dimension becomes the radius.',
    },
    {
      kind: 'figure',
      caption: 'The rectangle sweep twice over, true to scale: about the side of length 4 the $6 \\times 4$ rectangle becomes a cylinder with $r = 6$, $h = 4$ and volume $144\\pi \\approx 452.3893421$; about the side of length 6 it becomes a cylinder with $r = 4$, $h = 6$ and volume $96\\pi \\approx 301.5928947$ — the dashed silhouettes are the swept cylinders, the amber rectangles the generating regions.',
      svg: geo101FigB8(),
    },
    {
      kind: 'para',
      text: 'The triangle sweep brings the slice machine back on stage. A right triangle with legs 6 (the radius direction) and 8 (the height direction), revolved about the leg of length 8, sweeps a cone with $r = 6$, $h = 8$: volume $\\tfrac{1}{3}\\pi \\cdot 36 \\cdot 8 = 96\\pi \\approx 301.5928947$. Revolve the same triangle about the leg of length 6 and the roles swap: radius 8, height 6, volume $\\tfrac{1}{3}\\pi \\cdot 64 \\cdot 6 = 128\\pi \\approx 402.1238597$ — more volume from the same triangle, because the fat 8-leg became the radius. And notice the machine inside the picture: the triangle’s horizontal extent at height $y$ above the base is exactly $r(h-y)/h$, the cone’s slice radius — the cone is nothing but its generating triangle’s width, spun. Finally the semicircle of radius 5, revolved about its diameter, sweeps a sphere: volume $\\tfrac{4}{3}\\pi \\cdot 5^3 = \\tfrac{500\\pi}{3} \\approx 523.5987756$, and the sphere’s slice law $\\rho = \\sqrt{R^2 - d^2}$ is literally the semicircle’s own Pythagorean width at distance $d$ from the centre. Every revolved solid carries circular cross-sections perpendicular to its axis — discs for cylinder and sphere, and for the cone the machine’s shrinking discs — so the slice laws of this chapter are the sweep’s fingerprints, not accidents.',
    },
    {
      kind: 'figure',
      caption: 'The two remaining crowned sweeps: the right triangle $6 \\times 8$ about leg 8 becomes the cone with $r = 6$, $h = 8$ and volume $96\\pi \\approx 301.5928947$; the semicircle of radius 5 about its diameter becomes the sphere with volume $\\tfrac{4}{3}\\pi \\cdot 5^3 = \\tfrac{500\\pi}{3} \\approx 523.5987756$ — the dashed outlines are the swept solids, the amber regions the generators.',
      svg: geo101FigB9(),
    },
    {
      kind: 'table',
      caption: 'The revolution census of this lesson: each generating region, the axis chosen, the solid swept, and the pinned volume. Every number is recomputed by the harness engine before shipping.',
      head: ['generating region', 'axis', 'solid swept', 'volume'],
      rows: [
        ['rectangle 6 × 4', 'side 4', 'cylinder r = 6, h = 4', '144π ≈ 452.3893421'],
        ['rectangle 6 × 4', 'side 6', 'cylinder r = 4, h = 6', '96π ≈ 301.5928947'],
        ['right triangle legs 6, 8', 'leg 8', 'cone r = 6, h = 8', '96π ≈ 301.5928947'],
        ['right triangle legs 6, 8', 'leg 6', 'cone r = 8, h = 6', '128π ≈ 402.1238597'],
        ['semicircle r = 5', 'its diameter', 'sphere R = 5', '500π/3 ≈ 523.5987756'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the Pappus audit: three volumes priced a second way',
      steps: [
        'The tool, named and flagged: Pappus’s theorem (about 340 CE) says a region revolved about an external axis in its plane sweeps volume = (area of the region) × (distance travelled by its centroid). The proof belongs to Integral Calculus; the centroid facts used here are plane geometry — a rectangle’s centre is its diagonal meeting point, and a right triangle’s centroid sits one third of the way along each leg from the right-angle vertex.',
        'Rectangle $6 \\times 4$ about side 4: area 24; the centre sits 3 from the axis; the path is $2\\pi \\cdot 3 = 6\\pi$; volume $24 \\times 6\\pi = 144\\pi \\approx 452.3893421$ — matching $\\pi \\cdot 6^2 \\cdot 4$ exactly.',
        'Triangle legs 6, 8 about leg 8: area $\\tfrac{1}{2} \\cdot 6 \\cdot 8 = 24$; the centroid sits 2 from the axis (a third of the 6-leg); path $4\\pi$; volume $24 \\times 4\\pi = 96\\pi \\approx 301.5928947$ — matching $\\tfrac{1}{3}\\pi \\cdot 36 \\cdot 8$.',
        'The same triangle about leg 6: the centroid now sits $8/3$ from the axis (a third of the 8-leg); path $2\\pi \\cdot 8/3 = 16\\pi/3$; volume $24 \\times 16\\pi/3 = 128\\pi \\approx 402.1238597$ — matching $\\tfrac{1}{3}\\pi \\cdot 64 \\cdot 6$.',
        'The audit closes: three sweeps, three independent agreements, every decimal the harness recomputes. What was flagged (why the centroid, why the path) stays flagged; what was verified (the volumes) is verified by exact arithmetic on both routes.',
      ],
      answer: 'Pappus prices $144\\pi$, $96\\pi$ and $128\\pi$ — the direct-computation values to the last decimal; the theorem is named here and proved in Integral Calculus.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Two names, one method',
      text: 'Cavalieri (1635) made slices into a method; Pappus of Alexandria (about 340 CE, fourteen centuries earlier) made revolutions into a formula — volume equals generating area times the centroid’s path, the same statement the Illustration just audited. Both results, in full generality, wait for Integral Calculus to be proved; both were extracted from geometry by daring arguments about indivisibles and infinitesimals. The lesson’s debt is on the record: the slice machines are proved here, the sums over slices are flagged to calculus, and Pappus is used only where plane-geometry centroid facts make the check honest.',
    },

    /* -------------------------------------------------------------- */
    /* 8. the exam shape of this lesson                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'Board and aptitude examinations rarely ask for a theory of slicing; they ask three costumed questions, all of which are this lesson’s machines wearing hats. The first costume is the water tank: a conical tank stands apex-down, and the exam gives the water depth and asks for the radius or area of the water surface — which is the slice machine read upside down. The second is the cone-slice radius at a height: machine forward for the radius, machine inverted for the height where a given radius sits. The third is the sphere slice: $\\rho = \\sqrt{R^2 - d^2}$, almost always staged so the arithmetic lands on a Pythagorean triple. Alongside these, the revolution questions name a region and an axis and ask for the volume — the census table above, memorised by rebuilding it, not by chanting it.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, with the witness numbers',
      text: '(1) The water tank: apex-down cone, rim radius 6, depth 12; water at depth $w$ from the apex has surface radius $6w/12 = w/2$ — at $w = 6$ the surface is a disc of radius 3 and area $9\\pi \\approx 28.2743339$; at $w = 9$, radius 4.5 and area $20.25\\pi \\approx 63.6172512$. (2) The cone-slice radius: on the $r = 6$, $h = 12$ cone, the machine gives $r(3) = 4.5$, $r(6) = 3$, $r(9) = 1.5$, and inverted, radius 3 sits at $y = 6$. (3) The sphere slice: $R = 5$ at $d = 3$ gives $\\rho = 4$ (area $16\\pi \\approx 50.2654825$), and the swap $d = 4$, $\\rho = 3$ (area $9\\pi \\approx 28.2743339$) is the examiner’s favourite symmetry check. The recurring trap: returning a DIAMETER where a radius is asked, or an area where a radius is asked — read the question’s last noun before answering.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3,1,4,0,2] — PINNED, exact 31402)                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the witness cone ($r = 6$, $h = 12$), the slice machine prices the horizontal slice at height $y$ above the base. What radius does it give at $y = 9$?',
          options: [
            '4.5 — three quarters of the base radius',
            '3 — the machine halves the radius at every third unit of height',
            '6 — the base radius reaches every height of the cone',
            '1.5 — r(9) = 6·(12 − 9)/12 = 6·3/12 = 1.5',
            '2.25 — the machine squares whatever it meets',
          ],
          answer: 3,
          explain: 'The machine (proved by similar triangles in the axial section) reads $r(y) = r(h-y)/h$, so at $y = 9$ it gives $6 \\cdot (12 - 9)/12 = 6 \\cdot 3/12 = 1.5$: three quarters of the way up, three quarters of the radius is gone. Option (a) belongs to $y = 3$, not $y = 9$ — it reads the distance fallen below the slice instead of the height reached. Option (b) invents a step-halving law; the true law is linear, and the radius halves exactly once, at midheight ($r = 3$ at $y = 6$). Option (c) confuses the slice with the base — the machine’s entire content is that the radius falls. Option (d) anticipates the area step: 2.25 is $r(9)^2$, the squared radius that prices the slice area $2.25\\pi \\approx 7.0685835$ — the machine prices radii, and the squaring that prices areas is a separate, deliberate act.',
        },
        {
          q: 'A plane cuts a sphere of radius 5 at distance 3 from the centre. What is the radius of the slice circle?',
          options: [
            '5 — every slice of a sphere is a great circle',
            '4 — ρ = √(R² − d²) = √(25 − 9) = 4, the 3-4-5 slice',
            '3 — the slice circle copies the distance from the centre',
            '2 — the slice radius is what remains of 5 after removing 3',
            '√34 ≈ 5.8309519 — Pythagoras with the squares added',
          ],
          answer: 1,
          explain: 'The centre–foot–point triangle has legs $d = 3$ and $\\rho$ and hypotenuse $R = 5$, so $\\rho^2 = 25 - 9 = 16$ and $\\rho = 4$ — slice area $16\\pi \\approx 50.2654825$. Option (a) forgets that a great circle demands $d = 0$; at $d = 3$ this is a small circle. Option (c) swaps the roles: $d$ is the depth of the cut, not the slice radius — the radius-3 slice belongs to the swapped position $d = 4$, the 3-4-5 symmetry the lesson highlights. Option (d) subtracts linearly, but radii do not subtract; squares do — and $5^2 - 3^2 = 16$ gives 4, not 2. Option (e) ADDS the squares ($9 + 25 = 34$): that would be the hypotenuse of a stretched triangle outside the sphere, and Pythagoras here runs the other way, from the true hypotenuse 5 down to the leg.',
        },
        {
          q: 'The rectangle 6 × 4 is revolved about its side of length 6. Which solid appears, and what is its volume?',
          options: [
            'a cylinder with r = 6, h = 4: V = 144π ≈ 452.3893421',
            'a cone with r = 6, h = 4: V = 48π ≈ 150.7964474',
            'a cylinder with r = 6, h = 6: V = 216π ≈ 678.5840132',
            'a cylinder with r = 4, h = 4: V = 64π ≈ 201.0619298',
            'a cylinder with r = 4, h = 6: V = 96π ≈ 301.5928947',
          ],
          answer: 4,
          explain: 'The side that stays put is the axis; the other side is the radius. Revolving about the side of length 6 fixes the height at 6 and swings the 4-side as the radius: $V = \\pi \\cdot 4^2 \\cdot 6 = 96\\pi \\approx 301.5928947$. Option (a) is the OTHER axis choice — about the side of length 4 the same rectangle gives $144\\pi$; a genuine solid, but not the one the question asks for, and this lesson’s central warning. Option (b) doubles the error: a rectangle sweeps a cylinder, not a cone (cones need triangle generators), and $48\\pi$ is a fabricated volume. Option (c) reads both dimensions wrong, taking the radius from the axis side. Option (d) sets height to 4 for no reason in the sweep. The pair of true cylinders — $144\\pi$ and $96\\pi$, differing by $48\\pi \\approx 150.7964474$ — is the exam’s favourite axis-choice comparison.',
        },
        {
          q: 'A right prism and an oblique prism share base area 24 and height 8. What does Cavalieri’s principle price them at?',
          options: [
            'both 192 — equal height and equal cross-section at every level force equal volume',
            'right 192, oblique less — leaning loses volume through the tilt',
            'right 192, oblique more — the slanted edges are longer, so there is more room',
            'the question cannot be decided until the lean angle is measured',
            'right 192, oblique 192 divided by the lean’s cosine — a slant-height correction',
          ],
          answer: 0,
          explain: 'Every horizontal plane meets either prism in a $6 \\times 4$ rectangle: in the right prism it is the base itself; in the oblique prism the level slides sideways but the shear translates the region without stretching it. Equal heights, equal slice areas at every level — Cavalieri forces $V = 24 \\times 8 = 192$ for both. Option (b) is the tilt instinct, and it is wrong precisely because horizontal slices cannot see the tilt: the lean lives in the horizontal direction. Option (c) half-notices the longer slanted edges but forgets they lean — extra slant length does not add vertical room. Option (d) treats the principle as angle-dependent; the whole point is that it is not. Option (e) imports the slant correction from surface-area questions, where it is legal, into volume, where Cavalieri forbids it: oblique prisms are priced by vertical height, $24 \\times 8 = 192$.',
        },
        {
          q: 'A vertical plane parallel to the axis slices a cylinder ($r = 5$, $h = 12$) at distance 3 from the axis. What rectangle does the plane cut out?',
          options: [
            '10 × 12, area 120 — every vertical slice passes through the axis',
            '5 × 12, area 60 — the plane stops at the axis',
            '8 × 12, area 96 — the chord is 2√(25 − 9) = 8',
            '6 × 12, area 72 — the chord shrinks by the full offset',
            '4 × 12, area 48 — the chord shrinks by twice the offset',
          ],
          answer: 2,
          explain: 'The plane misses the axis by $d = 3$, so it meets the base circle in the chord $2\\sqrt{r^2 - d^2} = 2\\sqrt{25 - 9} = 8$ and runs the full height: the slice is $8 \\times 12 = 96$, smaller than the axial 120. Option (a) is the axial slice — true only when the plane passes through the axis, which this one deliberately does not; it is the reflex the lesson’s warn callout exists for. Option (b) halves the solid for no geometric reason — the plane cuts the whole cylinder from front to back. Options (d) and (e) subtract the offset linearly, once or twice, but the chord law is not linear subtraction: it is Pythagoras in the base circle, giving half-chord $\\sqrt{25 - 9} = 4$ and full chord 8. Checking against the axial slice: 96 < 120, the deficit exactly the chord’s shortfall from the diameter 10.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Machines, Witnesses and Sweeps',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A right circular cylinder has $r = 5$, $h = 12$. Price the horizontal slice and the axial vertical slice, and say what shape each one is.',
            solution: [
              'Split the census by knife direction: horizontal planes meet discs; the axial vertical plane meets a rectangle.',
              'Horizontal: every horizontal plane sits the full radius from the axis, so the slice is the base again — a disc of radius 5.',
              'Check: area $\\pi \\cdot 5^2 = 25\\pi \\approx 78.5398163$, the same at every height — the uniform cross-section.',
              'Axial vertical: the plane crosses the base along a full diameter and runs the full height — the rectangle $2r \\times h = 10 \\times 12$.',
              'So: area $2rh = 2 \\cdot 5 \\cdot 12 = 120$.',
              'Hence horizontal slice: a disc of area $25\\pi \\approx 78.5398163$ at every height; axial slice: the rectangle $10 \\times 12$ of area 120.',
            ],
            answer: 'horizontal: disc, 25π ≈ 78.5398163 at every height; axial: rectangle 10 × 12 = 120.',
          },
          {
            q: 'On the cone $r = 6$, $h = 12$, use the slice machine to give the slice radius and slice area at $y = 3$ and at $y = 9$ ($y$ measured above the base).',
            solution: [
              'Take the machine: $r(y) = r(h - y)/h = 6(12 - y)/12$, proved by similar triangles in the axial section.',
              'At $y = 3$: $r(3) = 6 \\cdot 9/12 = 4.5$.',
              'So the area is $\\pi \\cdot 4.5^2 = 20.25\\pi \\approx 63.6172512$.',
              'At $y = 9$: $r(9) = 6 \\cdot 3/12 = 1.5$.',
              'So the area is $\\pi \\cdot 1.5^2 = 2.25\\pi \\approx 7.0685835$.',
              'Ratio check: $(4.5/1.5)^2 = 9$, and $63.6172512/7.0685835 = 9$ — the squared-radius ratio law holds.',
              'Hence $y = 3$: radius 4.5, area $20.25\\pi \\approx 63.6172512$; $y = 9$: radius 1.5, area $2.25\\pi \\approx 7.0685835$.',
            ],
            answer: 'y = 3: r = 4.5, area 20.25π ≈ 63.6172512; y = 9: r = 1.5, area 2.25π ≈ 7.0685835.',
          },
          {
            q: 'A sphere of radius 5 is cut by a plane at distance 4 from the centre. Give the slice radius and area, and name the right triangle that proves it.',
            solution: [
              'Draw the centre–foot–point triangle: foot $F$ of the perpendicular from the centre $C$ to the plane, and a slice point $P$.',
              'Legs: $CF = d = 4$ and $FP = \\rho$ (the slice radius); hypotenuse $CP = R = 5$ (centre to surface); right angle at $F$.',
              'Pythagoras: $\\rho^2 = 25 - 16 = 9$, so $\\rho = 3$.',
              'The triangle is 3-4-5 with the legs swapped relative to the $d = 3$ slice — Pythagoras is symmetric in $d$ and $\\rho$.',
              'Area: $\\pi \\cdot 3^2 = 9\\pi \\approx 28.2743339$.',
              'Hence radius 3, area $9\\pi \\approx 28.2743339$ — the 3-4-5 slice with $(d, \\rho) = (4, 3)$.',
            ],
            answer: 'ρ = 3, area 9π ≈ 28.2743339; the 3-4-5 slice with legs swapped.',
            figures: [
              {
                caption: 'Solved on the figure: both 3-4-5 slices of the sphere $R = 5$ — the solid teal slice has $(d, \\rho) = (3, 4)$ with foot $F$, the dashed orange slice has $(d, \\rho) = (4, 3)$ with foot $F\\prime$; each centre–foot–point triangle carries its right-angle mark, and Pythagoras $\\rho^2 = 25 - d^2$ prices both.',
                svg: geo101FigS2(),
              },
            ],
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Build the full witness table for the cone $r = 6$, $h = 12$: slice radii and areas at $y = 0, 3, 6, 9, 12$, and verify the area ratio law $16 : 9 : 4 : 1$.',
            solution: [
              'Machine: $r(y) = 6(12 - y)/12$ — linear from 6 at the base down to 0 at the apex.',
              'Radii: $r(0) = 6$, $r(3) = 4.5$, $r(6) = 3$, $r(9) = 1.5$, $r(12) = 0$.',
              'Areas ($\\pi r^2$): $36\\pi \\approx 113.0973355$, $20.25\\pi \\approx 63.6172512$, $9\\pi \\approx 28.2743339$, $2.25\\pi \\approx 7.0685835$, $0$.',
              'Check the ratio law: divide the squared radii $36, 20.25, 9, 2.25$ by 2.25 — they give $16, 9, 4, 1$ exactly.',
              'Equivalently, each area against the base: $9/16$, $1/4$, $1/16$, $0$ — the similar-figure scaling $\\left((h-y)/h\\right)^2$ at work.',
              'Hence the five-row table, and the ratio $16 : 9 : 4 : 1$ verified by honest division.',
            ],
            answer: 'radii 6, 4.5, 3, 1.5, 0; areas 36π ≈ 113.0973355, 20.25π ≈ 63.6172512, 9π ≈ 28.2743339, 2.25π ≈ 7.0685835, 0; ratio 16 : 9 : 4 : 1.',
            figures: [
              {
                caption: 'Solved on the figure: the witness cone ($r = 6$, $h = 12$) beside its five-row table — each row is the machine radius at that height and the disc area $\\pi\\,r(y)^2$; the areas fall as the squares of the radii, the exact ratio $16 : 9 : 4 : 1$.',
                svg: geo101FigS1(),
              },
            ],
          },
          {
            q: 'The cylinder $r = 5$, $h = 12$ is cut by a vertical plane parallel to the axis at distance $d = 3$. Price the slice, and compare it with the axial slice.',
            solution: [
              'The plane misses the axis, so it meets the base circle in a chord, not a diameter.',
              'Half-chord: $\\sqrt{r^2 - d^2} = \\sqrt{25 - 9} = 4$ — Pythagoras in the base circle.',
              'So the chord (the slice width) is $2 \\cdot 4 = 8$.',
              'The plane runs the full height: the slice is the rectangle $8 \\times 12$.',
              'Area: $8 \\cdot 12 = 96$.',
              'Compare: the axial slice is $2rh = 120$; the deficit $120 - 96 = 24$ is exactly the chord’s shortfall from the diameter (10 − 8) times the height 12.',
              'Hence the off-axis slice is $8 \\times 12 = 96$, less than the axial 120.',
            ],
            answer: 'chord 2√(25 − 9) = 8; slice 8 × 12 = 96 < axial 120.',
          },
          {
            q: 'The rectangle $6 \\times 4$ is revolved about each of its sides in turn. Price both volumes, and explain the difference.',
            solution: [
              'About side 4: the axis holds the height 4; the 6-side swings as the radius — a cylinder with $r = 6$, $h = 4$.',
              'Volume: $\\pi \\cdot 6^2 \\cdot 4 = 144\\pi \\approx 452.3893421$.',
              'About side 6: now the height is 6 and the radius is 4 — a cylinder with $r = 4$, $h = 6$.',
              'Volume: $\\pi \\cdot 4^2 \\cdot 6 = 96\\pi \\approx 301.5928947$.',
              'The difference: $144\\pi - 96\\pi = 48\\pi \\approx 150.7964474$ — the axis promotes one dimension to radius (squared in the formula) and demotes the other to height (linear).',
              'Slice view: perpendicular to the axis the slices are discs of radius 6 (first choice) or 4 (second) — the reach from the axis IS the radius.',
              'Hence $144\\pi \\approx 452.3893421$ about side 4 and $96\\pi \\approx 301.5928947$ about side 6.',
            ],
            answer: '144π ≈ 452.3893421 about side 4; 96π ≈ 301.5928947 about side 6; difference 48π ≈ 150.7964474.',
            figures: [
              {
                caption: 'Solved on the figure: both sweeps computed — the tall-waisted cylinder ($r = 6$, $h = 4$, $144\\pi \\approx 452.3893421$) and the stubby one ($r = 4$, $h = 6$, $96\\pi \\approx 301.5928947$), each carrying its Pappus cross-check line ($24 \\times 6\\pi$ and $24 \\times 4\\pi$), with the $48\\pi$ price of the axis choice.',
                svg: geo101FigS4(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'On the cone $r = 6$, $h = 12$, find the height at which the slice radius equals 3, and verify by running the machine forward.',
            solution: [
              'Invert the machine: $r(y) = 6(12 - y)/12 = 3$.',
              'Divide by 6: $(12 - y)/12 = 1/2$.',
              'So $12 - y = 6$ and $y = 6$ — the midheight.',
              'Verify forward: $r(6) = 6 \\cdot 6/12 = 3$ — the machine agrees with its own inverse.',
              'Sense check: 3 is half of 6 and 6 is half of 12 — the linear law puts every half-radius at the matching half-height.',
              'Hence the radius-3 slice sits at $y = 6$, the midheight.',
            ],
            answer: 'y = 6 (the midheight), verified by r(6) = 3.',
          },
          {
            q: 'A sphere has $R = 5$. At what distance from the centre does the slice radius equal 4? Price that slice, and name its symmetric twin.',
            solution: [
              'Law: $\\rho^2 = R^2 - d^2$, so $16 = 25 - d^2$.',
              'So $d^2 = 9$ and $d = 3$.',
              'Area: $\\pi \\cdot 16 = 16\\pi \\approx 50.2654825$.',
              'The twin: swap the roles — at $d = 4$ the slice radius is $\\rho = 3$, area $9\\pi \\approx 28.2743339$, because Pythagoras treats $d$ and $\\rho$ symmetrically.',
              'Both triangles are 3-4-5: legs $(3, 4)$ with hypotenuse 5.',
              'Hence $d = 3$ prices the radius-4 slice at $16\\pi \\approx 50.2654825$; its twin is $(d, \\rho) = (4, 3)$.',
            ],
            answer: 'd = 3, slice 16π ≈ 50.2654825; twin at d = 4 with ρ = 3 (9π ≈ 28.2743339).',
          },
          {
            q: 'Run the Cavalieri experiment for the prisms of base $6 \\times 4$ and height 8: what does every horizontal slice meet in each prism, and what are both volumes?',
            solution: [
              'Right prism: every horizontal plane meets the $6 \\times 4$ base rectangle again — area 24 at every level.',
              'Oblique prism: the shear slides each level sideways; a translation never stretches, so the slice is a congruent $6 \\times 4$ rectangle — area 24 at every level again.',
              'Equal heights (8) and equal slice areas (24) at every level: Cavalieri forces equal volumes.',
              'Both: $V = 24 \\times 8 = 192$.',
              'The honest flag: the principle’s proof belongs to Integral Calculus; geometry verifies it by the slab experiment and uses it.',
              'Hence both prisms price at 192, with slice area 24 at every level.',
            ],
            answer: 'every horizontal slice: the 6 × 4 rectangle, area 24; both volumes 24 × 8 = 192.',
            figures: [
              {
                caption: 'Solved on the figure: the highlighted slab at height 4 in both prisms — a $6 \\times 4$ rectangle of area 24 in each, the oblique copy merely translated; with equal heights, Cavalieri prices both volumes at $24 \\times 8 = 192$.',
                svg: geo101FigS3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style: a conical tank stands apex-down, with rim radius 6 and depth 12. Water stands at depth 6 from the apex. Give the radius and area of the water surface, and repeat at depth 9.',
            solution: [
              'Flip the machine: measured from the APEX, the radius grows linearly — at depth $w$ the surface radius is $6w/12 = w/2$.',
              'At $w = 6$: surface radius $6 \\cdot 6/12 = 3$.',
              'Wet cross-section: a disc of radius 3, area $9\\pi \\approx 28.2743339$.',
              'At $w = 9$: surface radius $6 \\cdot 9/12 = 4.5$, area $20.25\\pi \\approx 63.6172512$.',
              'Consistency: the full tank at $w = 12$ gives radius 6 — the rim, as required.',
              'Hence depth 6: radius 3, area $9\\pi \\approx 28.2743339$; depth 9: radius 4.5, area $20.25\\pi \\approx 63.6172512$.',
            ],
            answer: 'depth 6 → radius 3, area 9π ≈ 28.2743339; depth 9 → radius 4.5, area 20.25π ≈ 63.6172512.',
          },
          {
            q: 'Exam-style: on the cone $r = 6$, $h = 12$ the slice areas at $y = 0, 3, 6, 9$ are $36\\pi$, $20.25\\pi$, $9\\pi$, $2.25\\pi$. Verify the ratio law $16 : 9 : 4 : 1$, and use it to price the $y = 3$ slice from the $y = 6$ slice alone.',
            solution: [
              'Divide the squared radii $36, 20.25, 9, 2.25$ by 2.25: they give $16, 9, 4, 1$ — the ratio law exactly.',
              'Why squares: areas of similar discs scale as the square of the radius, and the machine’s radii scale as $(h - y)/h$.',
              'From the $y = 6$ slice alone: radius 3 there, radius 4.5 at $y = 3$ — linear ratio $4.5/3 = 3/2$.',
              'Square it: area ratio $(3/2)^2 = 9/4$.',
              'So the area at $y = 3$ is $9\\pi \\cdot 9/4 = 20.25\\pi \\approx 63.6172512$ — agreeing with the direct machine price.',
              'Hence the ratio law verified, and the $y = 3$ slice priced at $20.25\\pi \\approx 63.6172512$ from the midheight slice alone.',
            ],
            answer: 'ratio 16 : 9 : 4 : 1 verified; y = 3 slice = 9π · 9/4 = 20.25π ≈ 63.6172512.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The right triangle with legs 6 and 8 is revolved about each leg in turn. Price both cones, and audit each with Pappus (area × centroid path).',
            solution: [
              'About leg 8: the 8-leg is the axis (height 8), the 6-leg swings as the radius — cone $r = 6$, $h = 8$.',
              'Volume: $\\tfrac{1}{3}\\pi \\cdot 36 \\cdot 8 = 96\\pi \\approx 301.5928947$.',
              'Pappus audit: area $\\tfrac{1}{2} \\cdot 6 \\cdot 8 = 24$; the centroid sits a third of the 6-leg from the axis, at distance 2; path $2\\pi \\cdot 2 = 4\\pi$; $24 \\cdot 4\\pi = 96\\pi$ — agrees.',
              'About leg 6: now radius 8, height 6 — volume $\\tfrac{1}{3}\\pi \\cdot 64 \\cdot 6 = 128\\pi \\approx 402.1238597$.',
              'Pappus audit: the centroid sits $8/3$ from the axis; path $2\\pi \\cdot 8/3 = 16\\pi/3$; $24 \\cdot 16\\pi/3 = 128\\pi$ — agrees.',
              'The fat leg became the radius, and radius enters squared: leg-6 revolution wins by $128\\pi - 96\\pi = 32\\pi \\approx 100.5309649$.',
              'Hence $96\\pi \\approx 301.5928947$ about leg 8 and $128\\pi \\approx 402.1238597$ about leg 6, each audited by Pappus to the last decimal.',
            ],
            answer: '96π ≈ 301.5928947 (about leg 8); 128π ≈ 402.1238597 (about leg 6); both agree with the Pappus cross-check.',
          },
          {
            q: 'For the sphere $R = 5$, complete the slice table at $d = 0, 3, 4$ with radii, areas and the name of each slice; then explain why $d$ and $\\rho$ swap symmetrically.',
            solution: [
              'Law: $\\rho = \\sqrt{25 - d^2}$.',
              '$d = 0$: $\\rho = 5$ — the great circle, area $25\\pi \\approx 78.5398163$.',
              '$d = 3$: $\\rho = 4$ — a small circle, area $16\\pi \\approx 50.2654825$.',
              '$d = 4$: $\\rho = 3$ — a small circle, area $9\\pi \\approx 28.2743339$.',
              'The swap: Pythagoras reads $d^2 + \\rho^2 = 25$, symmetric in $d$ and $\\rho$ — so $(3, 4)$ and $(4, 3)$ are both solutions with the same hypotenuse 5.',
              'Geometrically: a cut 3 deep with radius 4 and a cut 4 deep with radius 3 are the two mirror placements of the same 3-4-5 triangle.',
              'Hence the table $(5, 25\\pi)$, $(4, 16\\pi)$, $(3, 9\\pi)$, with the swap explained by the symmetric equation $d^2 + \\rho^2 = R^2$.',
            ],
            answer: 'd = 0 → ρ = 5 (great circle, 25π ≈ 78.5398163); d = 3 → ρ = 4 (16π ≈ 50.2654825); d = 4 → ρ = 3 (9π ≈ 28.2743339); the swap is Pythagoras’s symmetry.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that every horizontal slice of the sheared oblique prism (base $6 \\times 4$, height 8, shear 4) is congruent to its base; state Cavalieri’s principle verbatim; and price both prisms, flagging honestly where the proof sits.',
            solution: [
              'Model the shear: the level at height $y$ is the base rectangle translated by $4y/8$ in a fixed horizontal direction.',
              'A translation is an isometry: it preserves lengths, angles and area — so the slice at every level is a congruent $6 \\times 4$ rectangle, area 24.',
              'Cavalieri’s principle, verbatim: if two solids have equal heights and every plane parallel to the bases, taken at the same level in both, cuts equal areas, then the solids have equal volumes.',
              'Apply: equal height 8, equal slice area 24 at every level — equal volumes.',
              'Both volumes: $24 \\times 8 = 192$.',
              'Honest flag: the isometry argument verifies the slices level by level; the passage from matched slices to equal volumes is Cavalieri’s principle itself, whose full proof is Integral Calculus. Geometry verifies and uses; calculus proves.',
              'Hence every slice congruent to the base, the principle stated verbatim, and both prisms priced at 192.',
            ],
            answer: 'every slice: a translate of the 6 × 4 base, area 24; principle stated verbatim; both volumes 192, proof flagged to Integral Calculus.',
          },
          {
            q: 'Research item (stated, not reproduced): state Pappus’s theorem, flag its proof, and verify it on the semicircle of radius 5 revolved about its diameter, using the flagged centroid $4r/3\\pi$.',
            solution: [
              'Pappus’s theorem: a plane region revolved about an external axis in its plane sweeps a solid of volume = (area of the region) × (distance travelled by the region’s centroid). The proof belongs to Integral Calculus — used here as a named, flagged tool.',
              'The semicircle $r = 5$: area $\\tfrac{1}{2}\\pi \\cdot 25 = 25\\pi/2 \\approx 39.2699082$.',
              'Its centroid (the flagged fact, proved in calculus): on the axis of symmetry, at distance $4r/3\\pi = 20/3\\pi \\approx 2.1220659$ from the diameter.',
              'Revolving about the diameter: the centroid travels a circle of radius $20/3\\pi$ — path $2\\pi \\cdot 20/3\\pi = 40/3 \\approx 13.3333333$.',
              'Volume: $(25\\pi/2) \\cdot (40/3) = 500\\pi/3 \\approx 523.5987756$ — exactly $\\tfrac{4}{3}\\pi \\cdot 5^3$, the sphere’s direct formula.',
              'The audit: the sweep priced by Pappus lands on the pinned sphere volume to the last decimal; the flagged centroid was the only non-geometric ingredient.',
              'Hence Pappus stated and flagged; the semicircle audit gives $500\\pi/3 \\approx 523.5987756$.',
            ],
            answer: 'Pappus: V = area × centroid path; semicircle r = 5: (25π/2)·(40/3) = 500π/3 ≈ 523.5987756, matching (4/3)π·5³.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* terms + formula cards + closing                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'plane of section', def: 'The ideal flat blade: an infinite, infinitely thin plane passed through a solid at a stated position. Everything the chapter computes is relative to such a plane — move the plane and the answer can change, which is why every slice is quoted with its position.' },
        { term: 'cross-section', def: 'The set of points a plane of section and a solid share: a plane region for a solid block (bounded by the section curve), a curve for a hollow shell. The census of cross-sections over all positions is the solid’s fingerprint — cylinder, cone and sphere are told apart by their horizontal records alone.' },
        { term: 'slice machine', def: 'The cone’s radius law $r(y) = r(h-y)/h$, proved by AA similarity in the axial triangle: the horizontal slice $y$ above the base is a disc of that radius. Forward it prices radii; inverted it finds the height of a given slice.' },
        { term: 'great circle', def: 'The slice of a sphere by a plane through the centre: radius exactly $R$, the largest slice the sphere offers. Every plane through the centre yields one, in every orientation — the symmetry clause that makes the sphere the most symmetric solid in the book.' },
        { term: 'small circle', def: 'Any slice of a sphere by a plane that misses the centre: radius $\\rho = \\sqrt{R^2 - d^2} < R$ at plane-distance $d$. At $R = 5$ the distances $d = 3, 4$ give the 3-4-5 slice and its swap: radii $4$ and $3$.' },
        { term: 'Cavalieri’s principle', def: 'If two solids have equal heights and every plane parallel to the bases, at the same level in both, cuts equal areas, then the volumes are equal. Witness: the right and oblique prisms on base $6 \\times 4$, height 8 — both $V = 24 \\times 8 = 192$. Geometry verifies it by experiment; Integral Calculus owns the proof.' },
        { term: 'solid of revolution', def: 'The solid swept by a plane region spun a full turn about an axis in its plane. Rectangle → cylinder, right triangle → cone, semicircle → sphere; every revolved solid has circular cross-sections perpendicular to its axis.' },
        { term: 'generating curve', def: 'The plane region (or its boundary curve) that does the sweeping, named together with its axis: the same $6 \\times 4$ rectangle generates a cylinder of volume $144\\pi \\approx 452.3893421$ about one side and $96\\pi \\approx 301.5928947$ about the other — the axis choice is part of the address.' },
        { term: 'conic sections', def: 'The four curves cut from a cone by planes at graded angles: circle (perpendicular to the axis), ellipse (gentle incline), parabola (parallel to a generator — the boundary case), hyperbola branch (steeper than every generator). Named and ordered here; their equations are Coordinate Geometry’s reward.' },
        { term: 'Pappus’s theorem', def: 'A region revolved about an external axis in its plane sweeps volume = (region area) × (distance travelled by its centroid). Flagged: the proof is Integral Calculus; the audits here (rectangle $24 \\times 6\\pi = 144\\pi$, triangle $24 \\times 4\\pi = 96\\pi$, semicircle $(25\\pi/2)(40/3) = 500\\pi/3$) use plane-geometry centroid facts and land on the pinned volumes exactly.' },
      ],
    },
    {
      kind: 'formula',
      name: 'Cavalieri’s principle (exact statement)',
      latex: 'A_1(y) = A_2(y) \\text{ at every level} \\; \\wedge \\; h_1 = h_2 \\; \\Rightarrow \\; V_1 = V_2',
      note: 'witness pair: base $6 \\times 4$, height 8 — slice area 24 at every level, both $V = 192$; proof flagged to Integral Calculus',
    },
    {
      kind: 'formula',
      name: 'Pappus’s theorem (revolutions)',
      latex: 'V \\; = \\; A \\cdot (2\\pi \\, d_{\\text{centroid}})',
      note: 'flagged to calculus; audits: rectangle $24 \\cdot 6\\pi = 144\\pi \\approx 452.3893421$; triangle $24 \\cdot 4\\pi = 96\\pi$; semicircle $(25\\pi/2)(40/3) = 500\\pi/3 \\approx 523.5987756$',
    },
    {
      kind: 'formula',
      name: 'The three revolution volumes',
      latex: '\\text{cylinder } \\pi r^2 h, \\quad \\text{cone } \\tfrac{1}{3}\\pi r^2 h, \\quad \\text{sphere } \\tfrac{4}{3}\\pi R^3',
      note: 'pinned witnesses: $144\\pi$ and $96\\pi$ (one rectangle, two axes), $96\\pi$ and $128\\pi$ (one triangle, two legs), $500\\pi/3 \\approx 523.5987756$ (semicircle $r = 5$)',
    },
    {
      kind: 'formula',
      name: 'Volume by uniform slices',
      latex: 'V \\; = \\; A_{\\text{base}} \\times h',
      note: 'the uniform-cross-section family — prisms and cylinders, right and oblique — priced in Lesson 10.2; the oblique entries ride on Cavalieri’s principle',
    },
    {
      kind: 'para',
      text: 'The chapter’s honest ledger, balanced one last time. Proved here, from planar geometry only: the cylinder’s slice census, the cone’s slice machine and its ratio law, the sphere’s slice law with the 3-4-5 witness, and the shear’s isometry on every horizontal level. Verified by experiment and used: Cavalieri’s principle, whose proof is Integral Calculus’s, and Pappus’s theorem, audited exactly where plane-geometry centroid facts make the check honest. Named without being claimed: the conic sections, whose equations wait for Coordinate Geometry. And priced to the last decimal: every revolution volume in the census table, each recomputed by the harness engine before this lesson was allowed to ship. What carries forward is the family portrait: prisms and cylinders are exactly the solids whose horizontal slices never change, and Lesson 10.2 prices that uniform-cross-section family — right and oblique alike — by base times height, with Cavalieri signing the oblique entries and the slice machine standing behind every line of the account.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
