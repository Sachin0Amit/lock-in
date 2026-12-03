import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 10 "Surface Areas and Volumes" (CLOSED COMPLETE by
 * RUN 142, 2026-12-02 — the maths lane, whole-chapter cadence, v9.7
 * protocol — five seats banked across runs 141-142).
 *
 * The five seats: 10.1 'Cross-Sections and Solids of Revolution' (geo101,
 * banked harness-green v-geo101 99/99); 10.2 'Prisms and Cylinders'
 * (geo102 — the RUN 141 dead seat authored whole at RUN 142 by the staged
 * B-body + B-tail agents: 6,731-word body + the tail, banked v-geo102
 * 94/94, 10,224 words); 10.3 'Pyramids, Cones and Frustums' (geo103 — the
 * RUN 141 staged partial 107/13 completed by the RUN 142 C-tail agent:
 * ratio laws, quiz [0,1,4,2,3], 15 exercises with 4 solution figures,
 * 12,386 words, banked v-geo103 122/122); 10.4 'Spheres, Hemispheres and
 * Combinations of Solids' (geo104, banked v-geo104 104/104); 10.5
 * 'Relation in Half Angle of Cone and Solid Angle at Vertex' (geo105 —
 * the RUN 141 body 60KB banked, tail + PINS gates completed by the RUN
 * 142 E-tail agent: 10,153 words, banked v-geo105 108/108). The master
 * pin set: scripts/pin_check_geo140.py 83/83.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in SOURCE_LOG's run-141 block): R.S. Khattar & Niteesh Khattar,
 * 'Mathematics for JEE Main & Advanced' vol. mensuration ch. 34 (the real
 * book — the solids census arc and worked-example structures), BYJU'S
 * board-exam mensuration register (the tent/reservoir/bucket aptitude
 * archetypes), CMU's solid-angle notes (the steradian machine), NCERT
 * class IX-X mensuration canon, and the sibling geometry chapters 1-9
 * (the slice machine of 9.1's sectors, the Pythagoras engine, the Cavalieri
 * honesty). STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure,
 * exercise and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch10.ts (which re-runs the verify-first harnesses
 * against THIS file and closes with the CLOSED chapter census).
 */
/* ================================================================== */
/* lesson 10.1 — from docs/research/geo-ch10-wip/part-geo101.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the slicing-and-revolution chapter)                  */
/* ------------------------------------------------------------------ */
const c101 = {
  ink: '#14532d', // primary text — deep violet ink
  mid: '#16a34a', // mid violet — axes, shapes, structure
  teal: '#0f766e', // slices, water levels, secondary structure
  amber: '#b45309', // sums, swept paths, key values
  orange: '#c2410c', // ticks, highlights, off-axis cuts
  red: '#b91c1c', // centres, right angles, warnings
  green: '#15803d', // verdicts, equal-volume stamps
  panel: '#ffedd5', // violet tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#fcd34d', // light separators (bar fills)
  faint: '#5eead4', // faint arcs, dashed sweeps
  white: '#ffffff',
  paper: '#ffedd5',
}
const f101 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo101 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo101Txt = (
  x: number, y: number, s: string,
  size = 13, color = c101.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo101Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c101.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Dot = (x: number, y: number, color = c101.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo101Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 1.8, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 1.8, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c101.mid, sw = 1.8, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo101Circ = (cx: number, cy: number, r: number, color = c101.mid, w = 1.8, dash = ''): string =>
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
  parts.push(geo101Ell(ax, top, r, ry, '', 0, c101.mid, 1.8))
  parts.push(geo101Ell(ax, bot, r, ry, '', 0, c101.mid, 1.8))
  parts.push(geo101Line(ax - r, top, ax - r, bot, c101.mid, 1.8))
  parts.push(geo101Line(ax + r, top, ax + r, bot, c101.mid, 1.8))
  const sA = (top + bot) / 2
  parts.push(geo101Ell(ax, sA, r, ry, c101.panel, 0.9, c101.teal, 1.8, '5 4'))
  parts.push(geo101Line(ax - r, sA, ax + r, sA, c101.teal, 1.6, '2 3'))
  parts.push(geo101Txt(ax, 182, 'every horizontal slice is the', 11, c101.teal))
  parts.push(geo101Txt(ax, 198, 'base again: a disc of radius 5', 11, c101.teal))
  parts.push(geo101Txt(ax, 216, 'area π·5² = 25π ≈ 78.5398163', 11, c101.ink))
  // panel B: vertical cut through the axis
  const bx = 350
  parts.push(geo101Txt(bx, 40, 'B. cut through the axis', 12, c101.mid, 'middle', '700'))
  parts.push(geo101Rect(bx - r, top, 2 * r, h, c101.panel, 0.75, c101.mid, 1.8))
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
  parts.push(geo101Rect(cx - half, top, 2 * half, h, c101.panel2, 0.85, c101.orange, 1.8))
  parts.push(geo101Line(cx, top - 4, cx, bot + 4, c101.faint, 1.6, '3 4'))
  parts.push(geo101Line(cx + 3 * u, top + 2, cx + 3 * u, bot - 2, c101.red, 1.6, '2 3'))
  parts.push(geo101Txt(cx, 182, 'at distance d = 3 the chord is', 11, c101.orange))
  parts.push(geo101Txt(cx, 198, '2√(5² − 3²) = 8, not the diameter', 11, c101.orange))
  parts.push(geo101Txt(cx, 216, 'area 8 × 12 = 96 &lt; 120', 11, c101.ink))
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
  parts.push(geo101Poly([[ax, apexY], [ax - R, baseY], [ax + R, baseY]], c101.panel, 0.4, c101.mid, 1.8))
  parts.push(geo101Ell(ax, baseY, R, 14, c101.panel, 0.85, c101.mid, 1.8))
  parts.push(geo101Line(ax, apexY - 8, ax, baseY, c101.faint, 1.6, '3 4'))
  // the slices at y = 3, 6, 9 (screen y = baseY − y·u), radii 4.5, 3, 1.5
  const slice = (y: number): number => baseY - y * u
  const rad = (y: number): number => (6 * (12 - y) * u) / 12
  for (const y of [3, 6, 9]) {
    parts.push(geo101Line(ax - rad(y), slice(y), ax + rad(y), slice(y), c101.teal, 2))
    parts.push(geo101Dot(ax - rad(y), slice(y), c101.teal, 3), geo101Dot(ax + rad(y), slice(y), c101.teal, 3))
    parts.push(geo101RA(ax, slice(y), 0, 1, 1, 0, 9, c101.red))
  }
  // the similar-triangle legs at y = 6: vertical h − y = 6 along the axis
  parts.push(geo101Line(ax, apexY, ax, slice(6), c101.amber, 1.8, '5 4'))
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
    parts.push(geo101Rect(x, base - hgt, 120, hgt, c101.sep, 0.9, c101.mid, 1.8))
    parts.push(geo101Txt(x + 60, base - hgt - 8, val, 11.5, c101.ink, 'middle', '700'))
    parts.push(geo101Txt(x + 60, base + 18, lab.split(',')[0], 11.5, c101.teal))
    parts.push(geo101Txt(x + 60, base + 34, lab.split(',')[1], 11.5, c101.amber))
  }
  parts.push(geo101Line(70, base, 700, base, c101.ink, 1.8))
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
  parts.push(geo101Circ(cx, cy, R, c101.mid, 1.8))
  parts.push(geo101Line(cx - R, cy, cx + R, cy, c101.faint, 1.4, '3 4'))
  parts.push(geo101Line(cx, cy - R, cx, cy + R, c101.faint, 1.4, '3 4'))
  // the slice: a circle of radius ρ = 4 seen edge-on (flattened ellipse) at height d = 3
  parts.push(geo101Ell(cx, fy, rho, 16, c101.panel, 0.55, c101.teal, 1.8, '4 4'))
  parts.push(geo101Line(cx - rho, fy, cx + rho, fy, c101.teal, 2))
  // the centre–foot–point right triangle
  parts.push(geo101Line(cx, cy, cx, fy, c101.amber, 2))
  parts.push(geo101Line(cx, fy, px, fy, c101.orange, 2))
  parts.push(geo101Line(cx, cy, px, fy, c101.red, 2))
  parts.push(geo101RA(cx, fy, 0, 1, 1, 0, 12, c101.red))
  parts.push(geo101Dot(cx, cy, c101.red, 4.5), geo101Dot(cx, fy, c101.amber, 3.5), geo101Dot(px, fy, c101.orange, 4))
  parts.push(geo101Txt(cx - 12, cy + 16, 'C', 12.5, c101.red, 'middle', '700'))
  parts.push(geo101Txt(cx - 12, fy + 4, 'F', 12.5, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(px + 12, fy + 4, 'P', 12.5, c101.orange, 'middle', '700'))
  parts.push(geo101Txt(cx - 10, (cy + fy) / 2 + 4, 'd = 3', 11.5, c101.amber, 'end'))
  parts.push(geo101Txt((cx + px) / 2, fy - 26, 'ρ = 4', 11.5, c101.orange, 'middle', '700'))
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
  parts.push(geo101Circ(cx, cy, R, c101.mid, 1.8))
  parts.push(geo101Line(cx, cy - R, cx, cy + R, c101.faint, 1.4, '3 4'))
  // great circle: through the centre, radius R
  parts.push(geo101Ell(cx, cy, R, 30, c101.panel, 0.45, c101.mid, 2))
  parts.push(geo101Dot(cx, cy, c101.red, 4.5))
  // small circles at d = 3 (ρ = 4) and d = 4 (ρ = 3)
  const y3 = cy - 3 * u, y4 = cy - 4 * u
  parts.push(geo101Ell(cx, y3, 4 * u, 24, 'none', 0, c101.teal, 1.8, '5 4'))
  parts.push(geo101Ell(cx, y4, 3 * u, 18, 'none', 0, c101.orange, 1.8, '5 4'))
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
  parts.push(geo101Poly([[ax, apexY], [ax - R, baseY], [ax + R, baseY]], c101.panel, 0.35, c101.mid, 1.8))
  parts.push(geo101Ell(ax, baseY, R, 20, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Line(ax, apexY - 20, ax, baseY + 30, c101.faint, 1.4, '3 4'))
  parts.push(geo101Txt(ax + 8, apexY - 24, 'axis', 10.5, c101.faint, 'start'))
  // circle: horizontal cut at y = 200 (half-width (200−60)/240·130 = 75.8)
  const hw = (y: number): number => ((y - apexY) / (baseY - apexY)) * R
  parts.push(geo101Line(ax - hw(200), 200, ax + hw(200), 200, c101.teal, 2))
  parts.push(geo101Line(ax + hw(200), 200, 340, 188, c101.faint, 1.4))
  parts.push(geo101Txt(348, 192, 'circle — plane perpendicular to the axis', 11.5, c101.teal, 'start', '700'))
  // ellipse: gentle incline, left side at y = 180 to right side at y = 240 (slope ≈ 20°)
  parts.push(geo101Line(ax - hw(180), 180, ax + hw(240), 240, c101.amber, 2))
  parts.push(geo101Line(ax + hw(240), 240, 340, 246, c101.faint, 1.4))
  parts.push(geo101Txt(348, 250, 'ellipse — a gentle incline', 11.5, c101.amber, 'start', '700'))
  // parabola: parallel to the right generator (slope 240/130), from left side at y = 140
  const xL = ax - hw(140)
  parts.push(geo101Line(xL, 140, xL + 160 * (R / (baseY - apexY)), 300, c101.orange, 2))
  parts.push(geo101Line(xL + 160 * (R / (baseY - apexY)), 300, 340, 304, c101.faint, 1.4))
  parts.push(geo101Txt(348, 308, 'parabola — parallel to a generator', 11.5, c101.orange, 'start', '700'))
  // hyperbola branch: steeper than every generator — a vertical plane left of the axis
  parts.push(geo101Line(120, 140, 120, 345, c101.red, 2))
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
  parts.push(geo101Rect(90, top, base, hgt, c101.panel, 0.55, c101.mid, 1.8))
  parts.push(geo101Line(90, bot, 90 + base, bot, c101.ink, 2))
  // oblique prism: the parallelogram sheared 4 units to the right
  parts.push(geo101Poly([[330, bot], [330 + base, bot], [330 + base + shear, top], [330 + shear, top]], c101.panel2, 0.55, c101.amber, 1.8))
  parts.push(geo101Line(330, bot, 330 + base, bot, c101.ink, 2))
  // equal-height slice lines at 2, 4, 6 units above the base
  for (const k of [2, 4, 6]) {
    const y = bot - k * u
    const x0 = 330 + ((bot - y) / hgt) * shear
    parts.push(geo101Line(90, y, 90 + base, y, c101.teal, 1.8, '5 4'))
    parts.push(geo101Line(x0, y, x0 + base, y, c101.teal, 1.8, '5 4'))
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
  parts.push(geo101Poly([[ax, apexY], [ax - R, baseY], [ax + R, baseY]], c101.panel, 0.4, c101.mid, 1.8))
  parts.push(geo101Ell(ax, baseY, R, 11, c101.panel, 0.85, c101.mid, 1.8))
  parts.push(geo101Line(ax, apexY, ax, baseY, c101.faint, 1.4, '3 4'))
  const slice = (y: number): number => baseY - y * u
  const rad = (y: number): number => (6 * (12 - y) * u) / 12
  for (const y of [3, 6, 9]) {
    parts.push(geo101Line(ax - rad(y), slice(y), ax + rad(y), slice(y), c101.teal, 1.8))
    parts.push(geo101Txt(ax, slice(y) + 14, `y = ${y}`, 10, c101.teal))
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
  parts.push(geo101Circ(cx, cy, R, c101.mid, 1.8))
  parts.push(geo101Line(cx - R, cy, cx + R, cy, c101.faint, 1.4, '3 4'))
  parts.push(geo101Line(cx, cy - R, cx, cy + R, c101.faint, 1.4, '3 4'))
  // slice at d = 3: solid, ρ = 4
  parts.push(geo101Ell(cx, fy, 4 * u, 16, c101.panel, 0.5, c101.teal, 1.8, '4 4'))
  parts.push(geo101Line(cx - 4 * u, fy, cx + 4 * u, fy, c101.teal, 2))
  // slice at d = 4: dashed, ρ = 3 (the swap)
  parts.push(geo101Ell(cx, fy4, 3 * u, 12, 'none', 0, c101.orange, 1.8, '4 4'))
  parts.push(geo101Line(cx - 3 * u, fy4, cx + 3 * u, fy4, c101.orange, 1.8, '6 4'))
  // both centre–foot–point triangles
  parts.push(geo101Line(cx, cy, cx, fy4, c101.amber, 1.8))
  parts.push(geo101Line(cx, fy, cx + 4 * u, fy, c101.orange, 1.8))
  parts.push(geo101Line(cx, cy, cx + 4 * u, fy, c101.red, 1.8))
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
  parts.push(geo101Txt(cx - 16, cy - 72, 'd = 4', 10.5, c101.amber, 'end'))
  parts.push(geo101Txt(120, fy + 4, 'ρ = 4', 11.5, c101.teal, 'end', '700'))
  parts.push(geo101Txt(146, fy4 + 4, 'ρ = 3', 11.5, c101.orange, 'end', '700'))
  parts.push(geo101Txt((cx + cx + 4 * u) / 2 + 16, (cy + fy) / 2 + 12, 'R = 5', 11.5, c101.red, 'start', '700'))
  parts.push(geo101Txt(380, 352, 'the 3-4-5 slice, twice over: (d, ρ) = (3, 4) and (4, 3) — the legs swap, the hypotenuse stays 5', 12, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(380, 372, 'foot construction: drop the perpendicular from C to each chord (the amber legs); Pythagoras: ρ² = R² − d² = 25 − d²', 11, c101.teal))
  return geo101Svg(
    760, 384,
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
  parts.push(geo101Rect(200, 84, 6 * u, 4 * u, c101.panel2, 0.75, c101.amber, 1.8))
  parts.push(geo101Txt(200 + 6 * u / 2, 84 + 4 * u / 2 + 4, '6 × 4', 10, c101.ink))
  parts.push(geo101Txt(258, 74, 'axis = side 4', 10, c101.faint, 'start'))
  parts.push(geo101Txt(200, 156, 'about side 4 → cylinder r = 6, h = 4', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(200, 174, 'V = π·6²·4 = 144π ≈ 452.3893421', 11.5, c101.amber, 'middle', '700'))
  // panel B: about side 6 → cylinder r = 4, h = 6
  parts.push(geo101Line(520, 62, 520, 132, c101.faint, 1.6, '3 4'))
  parts.push(geo101Rect(520 - 4 * u, 70, 2 * 4 * u, 6 * u, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70 + 6 * u, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Rect(520, 70, 4 * u, 6 * u, c101.panel2, 0.75, c101.amber, 1.8))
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
  parts.push(geo101Poly([[180, 70], [180, 150], [180 + 6 * u, 150]], c101.panel2, 0.75, c101.amber, 1.8))
  parts.push(geo101Txt(198, 124, '6 × 8', 10, c101.ink))
  parts.push(geo101Txt(180, 58, 'axis = leg 8', 10, c101.faint))
  parts.push(geo101Txt(180, 184, 'right triangle 6 × 8 about leg 8 → cone r = 6, h = 8', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(180, 202, 'V = (1/3)π·36·8 = 96π ≈ 301.5928947', 11.5, c101.amber, 'middle', '700'))
  // panel B: semicircle r = 5 about its diameter
  parts.push(geo101Line(520, 60, 520, 180, c101.faint, 1.6, '3 4'))
  parts.push(geo101Circ(520, 120, 5 * u, c101.faint, 1.6, '4 4'))
  parts.push(`<path d="M 520 70 A ${5 * u} ${5 * u} 0 0 1 520 170 Z" fill="${c101.panel2}" fill-opacity="0.75" stroke="${c101.amber}" stroke-width="1.8"/>`)
  parts.push(geo101Txt(575, 126, 'r = 5', 10, c101.ink, 'start'))
  parts.push(geo101Txt(520, 46, 'axis = diameter', 10, c101.faint))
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
  parts.push(geo101Rect(90, top, base, hgt, c101.panel, 0.45, c101.mid, 1.8))
  parts.push(geo101Line(90, bot, 90 + base, bot, c101.ink, 2))
  parts.push(geo101Poly([[330, bot], [330 + base, bot], [330 + base + shear, top], [330 + shear, top]], c101.panel2, 0.45, c101.amber, 1.8))
  parts.push(geo101Line(330, bot, 330 + base, bot, c101.ink, 2))
  // faint slice lines at 2 and 6 units
  for (const k of [2, 6]) {
    const y = bot - k * u
    const x0 = 330 + ((bot - y) / hgt) * shear
    parts.push(geo101Line(90, y, 90 + base, y, c101.teal, 1.6, '5 4'))
    parts.push(geo101Line(x0, y, x0 + base, y, c101.teal, 1.6, '5 4'))
  }
  // the highlighted slab at 4 units: the same 6 × 4 slice in both solids
  parts.push(geo101Rect(90, 116, base, 12, c101.panel, 0.95, c101.teal, 1.8))
  parts.push(geo101Txt(129, 58, 'the 6 × 4 slab: area 24', 10.5, c101.teal, 'middle', '700'))
  parts.push(geo101Poly([[359, 116], [437, 116], [431, 128], [353, 128]], c101.panel, 0.95, c101.teal, 1.8))
  parts.push(geo101Txt(402, 58, 'sheared: still area 24', 10.5, c101.teal, 'middle', '700'))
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
  parts.push(geo101Rect(200, 84, 6 * u, 4 * u, c101.panel2, 0.75, c101.amber, 1.8))
  parts.push(geo101Txt(200, 156, 'about side 4: r = 6, h = 4', 11.5, c101.ink, 'middle', '700'))
  parts.push(geo101Txt(200, 174, 'V = π r²h = π·36·4 = 144π ≈ 452.3893421', 11.5, c101.amber, 'middle', '700'))
  parts.push(geo101Txt(200, 192, 'centroid path 2π·3 = 6π; 24 × 6π = 144π — Pappus agrees', 10.5, c101.teal))
  // panel B: about side 6
  parts.push(geo101Line(520, 62, 520, 132, c101.faint, 1.6, '3 4'))
  parts.push(geo101Rect(520 - 4 * u, 70, 2 * 4 * u, 6 * u, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Ell(520, 70 + 6 * u, 4 * u, 9, 'none', 0, c101.faint, 1.6, '4 4'))
  parts.push(geo101Rect(520, 70, 4 * u, 6 * u, c101.panel2, 0.75, c101.amber, 1.8))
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

/* ================================================================== */
/* lesson 10.2 — from docs/research/geo-ch10-wip/part-geo102.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — teal family,        */
/* hue-shifted to the prisms-and-cylinders chapter)                    */
/* ------------------------------------------------------------------ */
const c102 = {
  ink: '#14532d', // primary text — deep violet ink
  mid: '#0f766e', // mid teal — axes, shapes, structure
  teal: '#0e7490', // captions, secondary structure, slice shading
  amber: '#b45309', // sums, push arrows, key values
  orange: '#c2410c', // ticks, highlights, diagonals
  red: '#b91c1c', // right angles, warnings, the impossible ✗
  green: '#15803d', // verdicts, equal-volume stamps
  panel: '#ccfbf1', // teal tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#99f6e4', // light separators (bar fills)
  faint: '#5eead4', // faint arcs, dashed copies
  white: '#ffffff',
  paper: '#f0fdfa',
}
const f102 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo102 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo102Txt = (
  x: number, y: number, s: string,
  size = 13, color = c102.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo102Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c102.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Dot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo102Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 1.8, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 1.8, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c102.mid, sw = 1.8, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Circ = (cx: number, cy: number, r: number, color = c102.mid, w = 1.8, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c102.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead at (x, y) pointing along deg (screen degrees, 0 = east) */
const geo102Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo102Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the prism push (base + translated copies → solid,  */
/* right vs oblique pair). Same trapezoid base in both panels.         */
/* ------------------------------------------------------------------ */
const geo102FigB1 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(330, 20, 'THE PUSH: ONE FLAT BASE, TWO SOLIDS', 13, c102.ink, 'middle', '700'))
  // divider
  parts.push(geo102Line(330, 36, 330, 258, c102.sep, 1.6, '4 5'))
  // panel A: the right push (straight up)
  parts.push(geo102Txt(148, 46, 'A. the perpendicular push', 12, c102.mid, 'middle', '700'))
  const bA: Array<[number, number]> = [[70, 228], [180, 228], [215, 196], [105, 196]]
  const up = 88
  const tA: Array<[number, number]> = bA.map((p) => [p[0], p[1] - up] as [number, number])
  for (const p of bA) parts.push(geo102Line(p[0], p[1], p[0], p[1] - up, c102.amber, 1.8))
  parts.push(geo102Poly(tA, c102.white, 0.65, c102.teal, 1.8, '5 4'))
  parts.push(geo102Poly(bA, c102.panel, 0.95, c102.mid, 1.8))
  parts.push(geo102Txt(142, 250, 'the base region', 11.5, c102.ink))
  parts.push(geo102Txt(142, 98, 'copies at every height', 10.5, c102.teal))
  parts.push(geo102Line(238, 228, 238, 140, c102.amber, 1.8))
  parts.push(geo102Head(238, 140, -90, c102.amber, 7), geo102Head(238, 228, 90, c102.amber, 7))
  parts.push(geo102Txt(248, 188, 'height h', 11, c102.amber, 'start'))
  parts.push(geo102Txt(148, 267, 'right prism: every copy sits', 11.5, c102.mid))
  parts.push(geo102Txt(148, 282, 'directly above the base', 11.5, c102.mid))
  // panel B: the oblique push (tilted)
  parts.push(geo102Txt(502, 46, 'B. the tilted push', 12, c102.mid, 'middle', '700'))
  const bB: Array<[number, number]> = [[410, 228], [520, 228], [555, 196], [445, 196]]
  const dx = 46, dy = 78
  const tB: Array<[number, number]> = bB.map((p) => [p[0] + dx, p[1] - dy] as [number, number])
  for (const p of bB) parts.push(geo102Line(p[0], p[1], p[0] + dx, p[1] - dy, c102.amber, 1.8))
  parts.push(geo102Poly(tB, c102.white, 0.65, c102.teal, 1.8, '5 4'))
  parts.push(geo102Poly(bB, c102.panel, 0.95, c102.mid, 1.8))
  parts.push(geo102Txt(492, 250, 'the same base region', 11.5, c102.ink))
  // perpendicular height marker: vertical from A up to the top plane
  parts.push(geo102Line(410, 228, 410, 150, c102.teal, 1.8, '4 4'))
  parts.push(geo102RA(410, 228, -1, 0, 0, -1, 9, c102.red))
  parts.push(geo102Txt(402, 194, 'h', 11, c102.teal, 'end'))
  parts.push(geo102Txt(546, 106, 'the push (slant)', 10.5, c102.amber, 'middle'))
  parts.push(geo102Txt(502, 267, 'oblique prism: copies slide sideways', 11.5, c102.mid))
  parts.push(geo102Txt(502, 282, 'same base, same height', 11.5, c102.mid))
  return geo102Svg(660, 288, 'The push that builds a prism: perpendicular versus tilted', 'One trapezoid base is pushed along a line. Pushed straight up it builds a right prism; pushed at a tilt it builds an oblique prism with the same base and the same perpendicular height.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the triangular prism net: rectangles 3×10, 4×10,   */
/* 5×10 plus two 3-4-5 caps. True to scale: u = 13 px per cm.          */
/* ------------------------------------------------------------------ */
const geo102FigB2 = (): string => {
  const parts: string[] = []
  const u = 13
  const w3 = 3 * u, w4 = 4 * u, w5 = 5 * u // 39, 52, 65
  const hh = 10 * u // 130
  const x0 = 95, yT = 100, yB = yT + hh // row top 100, bottom 230
  parts.push(geo102Txt(200, 20, 'THE 3-4-5 PRISM, UNFOLDED', 13, c102.ink, 'middle', '700'))
  // the three lateral rectangles
  parts.push(geo102Rect(x0, yT, w3, hh, c102.panel, 0.55, c102.mid, 1.8))
  parts.push(geo102Rect(x0 + w3, yT, w4, hh, c102.panel, 0.55, c102.mid, 1.8))
  parts.push(geo102Rect(x0 + w3 + w4, yT, w5, hh, c102.panel2, 0.75, c102.orange, 1.8))
  // fold lines
  parts.push(geo102Line(x0 + w3, yT, x0 + w3, yB, c102.sep, 1.6, '4 4'))
  parts.push(geo102Line(x0 + w3 + w4, yT, x0 + w3 + w4, yB, c102.sep, 1.6, '4 4'))
  // top cap on rect 3: right angle at (x0, yT), legs 39 (along edge) and 52 (up)
  const capT: Array<[number, number]> = [[x0, yT], [x0 + w3, yT], [x0, yT - w4]]
  parts.push(geo102Poly(capT, c102.white, 0.9, c102.teal, 1.8))
  parts.push(geo102RA(x0, yT, 1, 0, 0, -1, 9, c102.red))
  // bottom cap on rect 4: attached along its 52-wide bottom edge, right angle at (186, 230)
  const x4r = x0 + w3 + w4
  const capB: Array<[number, number]> = [[x0 + w3, yB], [x4r, yB], [x4r, yB + w3]]
  parts.push(geo102Poly(capB, c102.white, 0.9, c102.teal, 1.8))
  parts.push(geo102RA(x4r, yB, -1, 0, 0, 1, 9, c102.red))
  // width labels on free edges
  parts.push(geo102Txt(x0 + w3 / 2, yB + 16, '3 cm', 11, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 / 2, yT - 8, '4 cm', 11, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 + w5 / 2, yT - 8, '5 cm', 11, c102.ink))
  // cap area labels
  parts.push(geo102Txt(84, 74, '6 cm²', 9.5, c102.teal, 'end'))
  parts.push(geo102Txt(210, 252, '6 cm²', 9.5, c102.teal, 'start'))
  // face areas inside the rectangles
  parts.push(geo102Txt(x0 + w3 / 2, 172, '30', 13, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(x0 + w3 / 2, 187, 'cm²', 9.5, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 / 2, 172, '40', 13, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(x0 + w3 + w4 / 2, 187, 'cm²', 9.5, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 + w5 / 2, 172, '50', 13, c102.orange, 'middle', '700'))
  parts.push(geo102Txt(x0 + w3 + w4 + w5 / 2, 187, 'cm²', 9.5, c102.orange))
  // height arrow
  parts.push(geo102Line(259, yT, 259, yB, c102.amber, 1.8))
  parts.push(geo102Head(259, yT, -90, c102.amber, 7), geo102Head(259, yB, 90, c102.amber, 7))
  parts.push(geo102Txt(267, 168, 'h = 10 cm', 11, c102.amber, 'start'))
  // the census lines
  parts.push(geo102Txt(175, 302, 'lateral band: 30 + 40 + 50 = 120 cm²', 11.5, c102.mid, 'middle', '700'))
  parts.push(geo102Txt(175, 322, 'two caps: 6 + 6 = 12 cm², so TSA = 120 + 12 = 132 cm²', 11.5, c102.ink))
  parts.push(geo102Txt(175, 342, 'volume: cap area 6 × 10 = 60 cm³', 11.5, c102.teal))
  return geo102Svg(400, 356, 'The net of the 3-4-5 triangular prism, true to scale', 'Three rectangles 3 by 10, 4 by 10 and 5 by 10 form the lateral band; the two 3-4-5 caps carry 6 square cm each. The census reads volume 60, lateral area 120, total area 132.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the unrolled label: rectangle 2πr × h wrapping a   */
/* r = 7 circle, true to scale: s = 9 px/unit → r = 63 px, wrap 395.8. */
/* ------------------------------------------------------------------ */
const geo102FigB3 = (): string => {
  const parts: string[] = []
  const s = 9
  const R = 7 * s // 63
  const W = 14 * Math.PI * s // 395.84
  const H = 10 * s // 90
  const rx0 = 250, ry0 = 55
  parts.push(geo102Txt(340, 18, 'THE UNROLLED LABEL — TRUE TO SCALE', 13, c102.ink, 'middle', '700'))
  // left: the cylinder r = 7, h = 10
  parts.push(geo102Ell(105, 60, R, 17, c102.panel, 0.5, c102.orange, 1.8))
  parts.push(geo102Ell(105, 150, R, 17, '', 0, c102.mid, 1.8, '5 4'))
  parts.push(geo102Line(105 - R, 60, 105 - R, 150, c102.mid, 1.8))
  parts.push(geo102Line(105 + R, 60, 105 + R, 150, c102.mid, 1.8))
  parts.push(geo102Line(105, 60, 105 + R, 60, c102.orange, 2))
  parts.push(geo102Dot(105, 60, c102.orange, 3.5))
  parts.push(geo102Txt(136, 26, 'r = 7', 11.5, c102.orange))
  parts.push(geo102Line(190, 60, 190, 150, c102.amber, 1.8))
  parts.push(geo102Head(190, 60, -90, c102.amber, 7), geo102Head(190, 150, 90, c102.amber, 7))
  parts.push(geo102Txt(200, 96, 'h = 10', 11, c102.amber, 'start'))
  parts.push(geo102Txt(105, 184, 'the rim: 2πr = 14π ≈ 43.98', 10.5, c102.orange))
  parts.push(geo102Txt(105, 200, 'wraps once, exactly', 10.5, c102.teal))
  // arrow to the flat label
  parts.push(geo102Line(216, 110, 244, 110, c102.amber, 2))
  parts.push(geo102Head(244, 110, 0, c102.amber, 8))
  // right: the flat label rectangle 395.8 × 90
  parts.push(geo102Rect(rx0, ry0, W, H, c102.panel, 0.75, c102.mid, 1.8))
  parts.push(geo102Line(rx0 + 2, ry0 - 8, rx0 + 2, ry0 + 8, c102.ink, 1.6))
  parts.push(geo102Line(rx0 + W - 2, ry0 - 8, rx0 + W - 2, ry0 + 8, c102.ink, 1.6))
  parts.push(geo102Txt(rx0 + W / 2, 40, '2πr = 14π ≈ 43.98  (one full wrap)', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(rx0 + W / 2, 106, 'CSA = 2πr × h = 2πrh', 12.5, c102.mid, 'middle', '700'))
  parts.push(geo102Txt(rx0 + W - 8, 132, 'h = 10', 11, c102.amber, 'end'))
  // width bracket below
  parts.push(geo102Line(rx0, 160, rx0 + W, 160, c102.amber, 1.8))
  parts.push(geo102Head(rx0, 160, 180, c102.amber, 7), geo102Head(rx0 + W, 160, 0, c102.amber, 7))
  parts.push(geo102Txt(rx0 + W / 2, 178, 'width 43.98 units at the same 9 px/unit as the radius above', 10.5, c102.amber))
  parts.push(geo102Txt(340, 214, 'one sheet of paper, two shapes: rolled it is the curved band, flat it is a rectangle', 11.5, c102.teal))
  return geo102Svg(680, 232, 'The cylinder label unrolled, true to scale', 'A r = 7 cylinder of height 10 with its rim marked; the same rim flattened is a rectangle of width 14π ≈ 43.98 and height 10, drawn at the same 9 px per unit scale as the radius 63 px.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the two-Pythagoras diagonal machine on the         */
/* 12 × 9 × 8 room: floor diagonal 15, then vertical 15-8-17.          */
/* Projection: width 12 → 108 px along x; depth 9 → (−48, −36);        */
/* height 8 → 72 px up.                                                */
/* ------------------------------------------------------------------ */
const geo102FigB4 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(250, 18, 'THE DIAGONAL MACHINE: PYTHAGORAS, TWICE', 13, c102.ink, 'middle', '700'))
  const A: [number, number] = [160, 218]
  const B: [number, number] = [268, 218]
  const C: [number, number] = [220, 182]
  const D: [number, number] = [112, 182]
  const up = 72
  const A2: [number, number] = [A[0], A[1] - up]
  const B2: [number, number] = [B[0], B[1] - up]
  const C2: [number, number] = [C[0], C[1] - up]
  const D2: [number, number] = [D[0], D[1] - up]
  // hidden edges (through the back corner D)
  parts.push(geo102Line(A[0], A[1], D[0], D[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(D[0], D[1], C[0], C[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(D[0], D[1], D2[0], D2[1], c102.mid, 1.8, '4 4'))
  // visible edges
  parts.push(geo102Line(A[0], A[1], B[0], B[1], c102.mid, 1.8))
  parts.push(geo102Line(B[0], B[1], C[0], C[1], c102.mid, 1.8))
  parts.push(geo102Line(C[0], C[1], C2[0], C2[1], c102.mid, 1.8))
  parts.push(geo102Line(B[0], B[1], B2[0], B2[1], c102.mid, 1.8))
  parts.push(geo102Line(A[0], A[1], A2[0], A2[1], c102.mid, 1.8))
  parts.push(geo102Line(A2[0], A2[1], B2[0], B2[1], c102.mid, 1.8))
  parts.push(geo102Line(B2[0], B2[1], C2[0], C2[1], c102.mid, 1.8))
  parts.push(geo102Line(C2[0], C2[1], D2[0], D2[1], c102.mid, 1.8))
  parts.push(geo102Line(D2[0], D2[1], A2[0], A2[1], c102.mid, 1.8))
  // featured segments: floor diagonal, then body diagonal
  parts.push(geo102Line(A[0], A[1], C[0], C[1], c102.amber, 2))
  parts.push(geo102Line(A[0], A[1], C2[0], C2[1], c102.orange, 2))
  // right angles: at B (floor triangle), at C (vertical triangle)
  parts.push(geo102RA(B[0], B[1], -0.8, -0.6, -1, 0, 10, c102.red))
  parts.push(geo102RA(C[0], C[1], -0.857, 0.514, 0, -1, 10, c102.red))
  parts.push(geo102Dot(A[0], A[1], c102.ink, 4), geo102Dot(C[0], C[1], c102.ink, 4), geo102Dot(C2[0], C2[1], c102.ink, 4))
  // labels
  parts.push(geo102Txt(214, 234, '12', 11, c102.ink))
  parts.push(geo102Txt(254, 196, '9', 11, c102.ink, 'start'))
  parts.push(geo102Txt(230, 162, '8', 11, c102.ink, 'start'))
  parts.push(geo102Txt(196, 210, '15', 11.5, c102.amber, 'start', '700'))
  parts.push(geo102Txt(200, 128, '17', 12, c102.orange, 'end', '700'))
  parts.push(geo102Txt(250, 258, 'floor: 12² + 9² = 225 = 15²   →   body: 15² + 8² = 289 = 17²', 11.5, c102.ink, 'middle', '700'))
  return geo102Svg(500, 272, 'Two Pythagoras applications prove the 12-9-8 room diagonal 17', 'A cuboid room 12 by 9 by 8: the amber floor diagonal is 15 by the first Pythagoras, and the orange body diagonal is 17 by the second, closing the vertical triangle with legs 15 and 8.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the cube a = 4 with its body diagonal a√3.         */
/* Front square 80 px (u = 20), depth offset (−36, −30).               */
/* ------------------------------------------------------------------ */
const geo102FigB5 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(200, 18, 'THE CUBE AND ITS BODY DIAGONAL (a = 4)', 13, c102.ink, 'middle', '700'))
  const A: [number, number] = [150, 212]
  const B: [number, number] = [230, 212]
  const C: [number, number] = [230, 132]
  const D: [number, number] = [150, 132]
  const dd: [number, number] = [-36, -30]
  const A2: [number, number] = [A[0] + dd[0], A[1] + dd[1]]
  const B2: [number, number] = [B[0] + dd[0], B[1] + dd[1]]
  const C2: [number, number] = [C[0] + dd[0], C[1] + dd[1]]
  const D2: [number, number] = [D[0] + dd[0], D[1] + dd[1]]
  // hidden edges at the back-bottom-left corner A2
  parts.push(geo102Line(A[0], A[1], A2[0], A2[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(A2[0], A2[1], B2[0], B2[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(A2[0], A2[1], D2[0], D2[1], c102.mid, 1.8, '4 4'))
  // visible edges
  parts.push(geo102Line(A[0], A[1], B[0], B[1], c102.mid, 1.8))
  parts.push(geo102Line(B[0], B[1], C[0], C[1], c102.mid, 1.8))
  parts.push(geo102Line(C[0], C[1], D[0], D[1], c102.mid, 1.8))
  parts.push(geo102Line(D[0], D[1], A[0], A[1], c102.mid, 1.8))
  parts.push(geo102Line(B[0], B[1], B2[0], B2[1], c102.mid, 1.8))
  parts.push(geo102Line(B2[0], B2[1], C2[0], C2[1], c102.mid, 1.8))
  parts.push(geo102Line(C[0], C[1], C2[0], C2[1], c102.mid, 1.8))
  parts.push(geo102Line(D[0], D[1], D2[0], D2[1], c102.mid, 1.8))
  parts.push(geo102Line(D2[0], D2[1], C2[0], C2[1], c102.mid, 1.8))
  // floor diagonal then body diagonal
  parts.push(geo102Line(A[0], A[1], B2[0], B2[1], c102.teal, 1.8, '6 4'))
  parts.push(geo102Line(A[0], A[1], C2[0], C2[1], c102.orange, 2))
  parts.push(geo102Dot(A[0], A[1], c102.ink, 4), geo102Dot(C2[0], C2[1], c102.ink, 4))
  parts.push(geo102Txt(190, 230, 'a = 4', 11, c102.ink))
  parts.push(geo102Txt(180, 205, 'a√2', 10, c102.teal, 'start'))
  parts.push(geo102Txt(204, 148, 'a', 10, c102.ink, 'start'))
  parts.push(geo102Txt(146, 152, 'd = 4√3 ≈ 6.93', 11, c102.orange, 'end', '700'))
  parts.push(geo102Txt(200, 250, 'floor diagonal a√2 first, then body = √(2a² + a²) = a√3, so d² = 3a²', 11, c102.ink))
  return geo102Svg(400, 262, 'The cube a = 4 and its body diagonal 4√3', 'A cube of side 4 drawn in projection: the dashed teal floor diagonal is a√2, and the orange body diagonal closes the vertical triangle to a√3 ≈ 6.93, with d² = 3a².', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the capacity tank: outer 50×40, walls 1 → inner    */
/* 48×38 (top view, u = 6 px/cm) plus a corner zoom at 14 px/cm.       */
/* ------------------------------------------------------------------ */
const geo102FigB6 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(300, 18, 'WHY CAPACITY SUBTRACTS THE WALLS (TOP VIEW)', 13, c102.ink, 'middle', '700'))
  // main tank, u = 6: outer 300 × 240, wall 6 px
  parts.push(geo102Rect(40, 64, 300, 240, c102.panel2, 0.9, c102.ink, 1.8))
  parts.push(geo102Rect(46, 70, 288, 228, c102.white, 1, c102.mid, 1.8))
  parts.push(geo102Txt(190, 56, '50 cm', 11.5, c102.ink, 'middle', '700'))
  parts.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="20" y="184" font-family="${f102}" font-size="11.5" fill="${c102.ink}" text-anchor="middle" font-weight="700" transform="rotate(-90 20 184)">40 cm</text>`)
  parts.push(geo102Txt(190, 180, 'inner cavity: 48 × 38', 12, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(190, 198, 'the water only ever touches this', 10, c102.teal))
  parts.push(geo102Line(337, 80, 392, 60, c102.amber, 1.4))
  parts.push(geo102Txt(398, 58, 'wall = 1 cm', 11, c102.amber, 'start', '700'))
  // corner zoom, u = 14 (1 cm = 14 px)
  parts.push(geo102Txt(505, 96, 'the corner, zoomed', 11, c102.teal, 'middle', '700'))
  parts.push(geo102Rect(410, 104, 200, 14, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(596, 118, 14, 122, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(410, 118, 186, 122, c102.panel, 0.6, 'none', 1.2))
  parts.push(geo102Line(410, 104, 610, 104, c102.ink, 1.8))
  parts.push(geo102Line(610, 104, 610, 240, c102.ink, 1.8))
  parts.push(geo102Line(410, 118, 596, 118, c102.mid, 2))
  parts.push(geo102Line(596, 118, 596, 240, c102.mid, 2))
  parts.push(geo102Line(596, 196, 610, 196, c102.red, 2))
  parts.push(geo102Head(596, 196, 180, c102.red, 6), geo102Head(610, 196, 0, c102.red, 6))
  parts.push(geo102Txt(588, 200, '1 cm', 10, c102.red, 'end', '700'))
  parts.push(geo102Txt(505, 180, 'cavity', 11, c102.teal))
  parts.push(geo102Txt(505, 258, '(zoomed: 1 cm = 14 px here, 6 px in the main view)', 10, c102.teal))
  // the three numbers
  parts.push(geo102Txt(320, 332, 'outer volume 60,000 cm³ · cavity 51,072 cm³ ≈ 51.07 L · brick 8,928 cm³', 11.5, c102.ink, 'middle', '700'))
  return geo102Svg(640, 350, 'The tank with walls: outer 50 by 40, inner 48 by 38, top view', 'A tank with outer measure 50 by 40 and 1 cm walls: the inner cavity is 48 by 38, and a zoomed corner shows the 1 cm band. The census: outer 60,000 cubic cm, cavity 51,072, brick 8,928.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the ratio-law visual: equal radii (2:3) and the    */
/* equal-volume pair (6,2) vs (3,8), both 72π.                         */
/* ------------------------------------------------------------------ */
const geo102FigB7 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(330, 18, 'TWO RATIO LAWS AT A GLANCE', 13, c102.ink, 'middle', '700'))
  parts.push(geo102Line(330, 34, 330, 296, c102.sep, 1.6, '4 5'))
  // panel A: equal radii, heights 4 vs 6 (u = 13)
  parts.push(geo102Txt(165, 42, 'equal radii: V grows as h', 12, c102.mid, 'middle', '700'))
  parts.push(geo102Ell(100, 158, 39, 10, c102.panel, 0.85, c102.mid, 1.8))
  parts.push(geo102Ell(100, 210, 39, 10, '', 0, c102.mid, 2, '5 4'))
  parts.push(geo102Line(61, 158, 61, 210, c102.mid, 1.8))
  parts.push(geo102Line(139, 158, 139, 210, c102.mid, 1.8))
  parts.push(geo102Ell(230, 132, 39, 10, c102.panel, 0.85, c102.mid, 1.8))
  parts.push(geo102Ell(230, 210, 39, 10, '', 0, c102.mid, 2, '5 4'))
  parts.push(geo102Line(191, 132, 191, 210, c102.mid, 1.8))
  parts.push(geo102Line(269, 132, 269, 210, c102.mid, 1.8))
  parts.push(geo102Txt(100, 238, 'r = 3, h = 4', 11, c102.ink))
  parts.push(geo102Txt(100, 254, 'V = 36π ≈ 113.10', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(230, 238, 'r = 3, h = 6', 11, c102.ink))
  parts.push(geo102Txt(230, 254, 'V = 54π ≈ 169.65', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(165, 288, '36π : 54π = 2 : 3 — exactly the height ratio 4 : 6', 11.5, c102.mid, 'middle', '700'))
  // panel B: equal volumes, (6,2) vs (3,8) (u = 10)
  parts.push(geo102Txt(495, 42, 'equal volumes: r²h fixed', 12, c102.mid, 'middle', '700'))
  parts.push(geo102Ell(430, 190, 60, 12, c102.panel, 0.85, c102.teal, 1.8))
  parts.push(geo102Ell(430, 210, 60, 12, '', 0, c102.teal, 2, '5 4'))
  parts.push(geo102Line(370, 190, 370, 210, c102.teal, 1.8))
  parts.push(geo102Line(490, 190, 490, 210, c102.teal, 1.8))
  parts.push(geo102Ell(575, 130, 30, 8, c102.panel, 0.85, c102.teal, 1.8))
  parts.push(geo102Ell(575, 210, 30, 8, '', 0, c102.teal, 2, '5 4'))
  parts.push(geo102Line(545, 130, 545, 210, c102.teal, 1.8))
  parts.push(geo102Line(605, 130, 605, 210, c102.teal, 1.8))
  parts.push(geo102Txt(430, 238, 'r = 6, h = 2', 11, c102.ink))
  parts.push(geo102Txt(430, 254, 'V = 72π ≈ 226.19', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(575, 238, 'r = 3, h = 8', 11, c102.ink))
  parts.push(geo102Txt(575, 254, 'V = 72π ≈ 226.19', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(495, 288, 'same volume: 72π each — h × 4 forces r ÷ 2', 11.5, c102.green, 'middle', '700'))
  parts.push(geo102Txt(330, 318, 'volume law: r²h fixed → r ∝ 1/√h  ·  CSA law: rh fixed → r ∝ 1/h', 10.5, c102.ink))
  return geo102Svg(660, 332, 'Equal-radius cylinders and equal-volume cylinders side by side', 'Left: two cylinders of radius 3 with heights 4 and 6 hold 36π and 54π — ratio 2:3. Right: r = 6 h = 2 and r = 3 h = 8 hold the same 72π, since the product r²h is fixed at 72.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — the pipe annulus cross-section (outer 5, inner 4)  */
/* plus the side view: ring 9π pushed through length 20.               */
/* ------------------------------------------------------------------ */
const geo102FigB8 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(320, 18, 'THE PIPE: A RING PUSHED THROUGH A LENGTH', 13, c102.ink, 'middle', '700'))
  // annulus, u = 16: outer 80, inner 64
  parts.push(`<circle cx="170" cy="170" r="80" fill="${c102.panel2}" fill-opacity="0.9"/>`)
  parts.push(`<circle cx="170" cy="170" r="64" fill="${c102.white}"/>`)
  parts.push(geo102Circ(170, 170, 80, c102.ink, 1.8))
  parts.push(geo102Circ(170, 170, 64, c102.orange, 1.8))
  parts.push(geo102Dot(170, 170, c102.ink, 3.5))
  parts.push(geo102Line(170, 170, 250, 170, c102.ink, 2))
  parts.push(geo102Txt(206, 188, 'R = 5', 11, c102.ink))
  parts.push(geo102Line(170, 170, 215.3, 124.7, c102.orange, 2))
  parts.push(geo102Txt(247, 91, 'r = 4', 11, c102.orange))
  parts.push(geo102Txt(170, 292, 'ring: π(R² − r²) = π(25 − 16) = 9π ≈ 28.27', 11.5, c102.teal, 'middle', '700'))
  // arrow across
  parts.push(geo102Line(292, 170, 356, 170, c102.amber, 2))
  parts.push(geo102Head(356, 170, 0, c102.amber, 8))
  parts.push(geo102Txt(324, 156, 'push the ring', 10, c102.teal))
  // side view, u = 9: outer 90 wide, 180 tall; walls 36 px
  parts.push(geo102Rect(430, 80, 36, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(484, 80, 36, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(430, 80, 90, 180, 'none', 0, c102.ink, 1.8))
  parts.push(geo102Line(466, 80, 466, 260, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(484, 80, 484, 260, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(530, 80, 530, 260, c102.amber, 1.8))
  parts.push(geo102Head(530, 80, -90, c102.amber, 7), geo102Head(530, 260, 90, c102.amber, 7))
  parts.push(geo102Txt(538, 170, 'h = 20', 11, c102.amber, 'start'))
  parts.push(geo102Txt(475, 292, 'metal = ring × length = 9π × 20 = 180π ≈ 565.49', 11.5, c102.teal, 'middle', '700'))
  parts.push(geo102Txt(320, 322, 'a pipe question is an annulus question pushed through a length', 10.5, c102.ink))
  return geo102Svg(640, 340, 'The pipe: annulus cross-section and side view', 'Left: the ring between outer radius 5 and inner radius 4 has area 9π. Right: pushed through a length of 20, the metal volume is 9π × 20 = 180π ≈ 565.49 cubic cm.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the diagonal machine as the exercise sees it:  */
/* the two right triangles drawn flat and true to scale (8 px per      */
/* unit): floor 12-9 closes at 15, then vertical 15-8 closes at 17.    */
/* ------------------------------------------------------------------ */
const geo102FigS1 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(330, 20, 'THE TWO TRIANGLES OF THE 12-9-8 ROOM, TRUE TO SCALE', 13, c102.ink, 'middle', '700'))
  // panel A: the floor triangle — legs 12 and 9 at 8 px per unit
  parts.push(geo102Txt(138, 96, 'A. the floor triangle: legs 12 and 9', 11.5, c102.mid, 'middle', '700'))
  parts.push(geo102Poly([[90, 190], [186, 190], [90, 118]], c102.panel, 0.75, c102.mid, 1.8))
  parts.push(geo102Line(186, 190, 90, 118, c102.amber, 2))
  parts.push(geo102RA(90, 190, 1, 0, 0, -1, 9, c102.red))
  parts.push(geo102Dot(186, 190, c102.ink, 4), geo102Dot(90, 118, c102.ink, 4))
  parts.push(geo102Txt(138, 206, '12 m', 11, c102.ink))
  parts.push(geo102Txt(80, 158, '9 m', 11, c102.ink, 'end'))
  parts.push(geo102Txt(148, 148, '15 m', 11.5, c102.amber, 'start', '700'))
  // arrow between panels
  parts.push(geo102Line(215, 156, 368, 156, c102.amber, 2))
  parts.push(geo102Head(368, 156, 0, c102.amber, 8))
  parts.push(geo102Txt(292, 116, 'the floor diagonal is one leg of the vertical triangle', 10.5, c102.teal))
  // panel B: the vertical triangle — legs 15 and 8 at 8 px per unit
  parts.push(geo102Txt(460, 96, 'B. the vertical triangle: legs 15 and 8', 11.5, c102.mid, 'middle', '700'))
  parts.push(geo102Poly([[400, 200], [520, 200], [400, 136]], c102.panel2, 0.6, c102.teal, 1.8))
  parts.push(geo102Line(520, 200, 400, 136, c102.orange, 2))
  parts.push(geo102RA(400, 200, 1, 0, 0, -1, 9, c102.red))
  parts.push(geo102Dot(520, 200, c102.ink, 4), geo102Dot(400, 136, c102.ink, 4))
  parts.push(geo102Txt(460, 216, '15 m', 11, c102.ink))
  parts.push(geo102Txt(390, 172, '8 m', 11, c102.ink, 'end'))
  parts.push(geo102Txt(467, 158, '17 m', 11.5, c102.orange, 'start', '700'))
  // census
  parts.push(geo102Txt(330, 240, 'floor: 12² + 9² = 225 = 15²   ·   body: 15² + 8² = 289 = 17²', 11.5, c102.ink, 'middle', '700'))
  return geo102Svg(660, 254, 'Solved on the figure: the floor triangle and the vertical triangle of the room', 'The 12-9-8 room run as two flat right triangles at 8 px per metre: the amber floor triangle closes at 15, and the orange vertical triangle takes that 15 as one leg and closes at 17 — the longest pole the room admits.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the unrolled label priced for the exercise:    */
/* band rectangle 14π × 10 and the two caps, all at 4.5 px per unit.   */
/* ------------------------------------------------------------------ */
const geo102FigS2 = (): string => {
  const parts: string[] = []
  const s = 4.5
  const R = 7 * s // 31.5
  const W = 14 * Math.PI * s // 197.9
  const H = 10 * s // 45
  parts.push(geo102Txt(340, 18, 'LABEL, BAND AND CAPS AT ONE SCALE (4.5 px PER UNIT)', 13, c102.ink, 'middle', '700'))
  // the witness cylinder, small
  parts.push(geo102Ell(80, 70, R, 7, c102.panel, 0.85, c102.orange, 1.8))
  parts.push(geo102Ell(80, 115, R, 7, '', 0, c102.mid, 1.8, '5 4'))
  parts.push(geo102Line(48.5, 70, 48.5, 115, c102.mid, 1.8))
  parts.push(geo102Line(111.5, 70, 111.5, 115, c102.mid, 1.8))
  parts.push(geo102Line(80, 70, 111.5, 70, c102.orange, 2))
  parts.push(geo102Dot(80, 70, c102.orange, 3.5))
  parts.push(geo102Txt(80, 50, 'r = 7', 11, c102.orange))
  parts.push(geo102Line(126, 70, 126, 115, c102.amber, 1.8))
  parts.push(geo102Head(126, 70, -90, c102.amber, 7), geo102Head(126, 115, 90, c102.amber, 7))
  parts.push(geo102Txt(134, 96, 'h = 10', 11, c102.amber, 'start'))
  parts.push(geo102Line(185, 92, 225, 92, c102.amber, 2))
  parts.push(geo102Head(225, 92, 0, c102.amber, 8))
  // the flat band, true to scale
  parts.push(geo102Rect(240, 62, W, H, c102.panel, 0.75, c102.mid, 1.8))
  parts.push(geo102Txt(240 + W / 2, 52, '2πr = 14π ≈ 43.98  (one full wrap)', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(240 + W / 2, 88, '140π ≈ 439.82', 12, c102.mid, 'middle', '700'))
  parts.push(geo102Line(240 + W + 10, 62, 240 + W + 10, 107, c102.amber, 1.8))
  parts.push(geo102Head(240 + W + 10, 62, -90, c102.amber, 7), geo102Head(240 + W + 10, 107, 90, c102.amber, 7))
  parts.push(geo102Txt(240 + W + 18, 88, '10', 11, c102.amber, 'start'))
  // the two caps, same scale
  parts.push(geo102Circ(515, 85, R, c102.mid, 1.8))
  parts.push(geo102Circ(600, 85, R, c102.mid, 1.8))
  parts.push(geo102Line(515, 85, 546.5, 85, c102.orange, 2))
  parts.push(geo102Txt(515, 130, 'cap πr² = 49π', 10.5, c102.ink))
  parts.push(geo102Txt(600, 130, 'cap πr² = 49π', 10.5, c102.ink))
  parts.push(geo102Txt(557, 148, 'two caps: 98π ≈ 307.88', 11, c102.teal, 'middle', '700'))
  parts.push(geo102Txt(319, 130, 'CSA = 14π × 10 = 140π ≈ 439.82', 11, c102.teal, 'middle', '700'))
  // census
  parts.push(geo102Txt(340, 174, 'TSA = 140π + 98π = 238π ≈ 747.70 — and 2πr(h + r) = 2π · 7 · 17 = 238π agrees', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(340, 194, 'the rectangle width is the rim at this scale, the discs are the caps at the same scale', 10.5, c102.teal))
  return geo102Svg(680, 208, 'Solved on the figure: the label rectangle and the two caps of the witness cylinder', 'The r = 7, h = 10 cylinder unrolled at 4.5 px per unit: the band rectangle is 14π ≈ 43.98 wide and 10 tall, area 140π ≈ 439.82, and the two cap discs are 49π each, so the closed cylinder prices 140π + 98π = 238π ≈ 747.70 in total.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the pipe exercise solved on its cross-section: */
/* annulus outer 5 inner 4 at 16 px per unit, side view at 9 px per    */
/* unit; metal = ring × length = 9π × 20 = 180π.                       */
/* ------------------------------------------------------------------ */
const geo102FigS3 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(340, 18, 'THE PIPE EXERCISE ON ITS CROSS-SECTION: RING × LENGTH', 13, c102.ink, 'middle', '700'))
  // cross-section, 16 px per unit: outer 80, inner 64, wall 16
  parts.push(geo102Txt(150, 44, 'the cross-section (16 px per unit)', 11, c102.teal, 'middle', '700'))
  parts.push(`<circle cx="150" cy="140" r="80" fill="${c102.panel2}" fill-opacity="0.9"/>`)
  parts.push(`<circle cx="150" cy="140" r="64" fill="${c102.white}"/>`)
  parts.push(geo102Circ(150, 140, 80, c102.ink, 1.8))
  parts.push(geo102Circ(150, 140, 64, c102.orange, 1.8))
  parts.push(geo102Dot(150, 140, c102.ink, 3.5))
  parts.push(geo102Line(150, 140, 230, 140, c102.ink, 2))
  parts.push(geo102Txt(190, 132, 'R = 5', 11, c102.ink))
  parts.push(geo102Line(150, 140, 195.3, 94.7, c102.orange, 2))
  parts.push(geo102Txt(216, 74, 'r = 4', 11, c102.orange))
  parts.push(geo102Line(214, 140, 230, 140, c102.red, 1.8))
  parts.push(geo102Head(214, 140, 180, c102.red, 6), geo102Head(230, 140, 0, c102.red, 6))
  parts.push(geo102Txt(222, 158, '1', 10.5, c102.red, 'middle', '700'))
  // arrow
  parts.push(geo102Line(250, 140, 300, 140, c102.amber, 2))
  parts.push(geo102Head(300, 140, 0, c102.amber, 8))
  parts.push(geo102Txt(275, 126, 'push the ring', 10, c102.teal))
  // side view, 9 px per unit: outer 90 wide, bore 72, length 180
  parts.push(geo102Txt(375, 44, 'the pipe from the side (9 px per unit)', 11, c102.teal, 'middle', '700'))
  parts.push(geo102Rect(330, 50, 9, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(411, 50, 9, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(330, 50, 90, 180, 'none', 0, c102.ink, 1.8))
  parts.push(geo102Line(339, 50, 339, 230, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(411, 50, 411, 230, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(430, 50, 430, 230, c102.amber, 1.8))
  parts.push(geo102Head(430, 50, -90, c102.amber, 7), geo102Head(430, 230, 90, c102.amber, 7))
  parts.push(geo102Txt(438, 144, 'length 20', 11, c102.amber, 'start'))
  // census
  parts.push(geo102Txt(340, 256, 'ring π(R² − r²) = π(25 − 16) = 9π ≈ 28.27 cm²   ·   metal = 9π × 20 = 180π ≈ 565.49 cm³', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(340, 274, 'difference route: outer 500π − inner 320π = 180π — the same metal by equation 10.3 twice', 10.5, c102.teal))
  return geo102Svg(680, 282, 'Solved on the figure: the pipe ring and its pushed length', 'The cross-section at 16 px per cm: the ring between outer radius 5 and inner radius 4 is 9π ≈ 28.27 square cm, with the 1 cm wall marked. Pushed through a length of 20 (side view at 9 px per cm), the metal is 9π × 20 = 180π ≈ 565.49 cubic cm.', parts)
}

/* -- FIGURE APPEND MARKER (figures land above this line) -- */

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo102: Lesson = {
  id: 'geo-prisms-and-cylinders',
  number: '10.2',
  title: 'Prisms and Cylinders',
  concepts: [
    'prism',
    'uniform cross-section',
    'right vs oblique',
    'lateral surface',
    'cylinder',
    'unrolled label',
    'capacity',
    'body diagonal',
  ],
  objectives: [
    'Recognise the uniform cross-section family: a flat base pushed along a line, and state why base × height prices every member of it',
    'Distinguish right from oblique prisms, and explain why the perpendicular height (never the slant) enters the volume, with Cavalieri signing the oblique entries',
    'Derive the lateral and total surface laws for a right prism — LSA = perimeter × height, TSA = LSA + 2 bases — and run the 3-4-5 prism census (60 / 120 / 132)',
    'Derive the cylinder laws from the unrolled label — CSA = 2πrh, TSA = 2πr(h+r) — and price the witness cylinder r = 7, h = 10 exactly',
    'Prove the cuboid body diagonal by two Pythagoras applications (the 12-9-8 room: floor 15, body 17) and read the cube census a³, 6a², √3·a',
    'Convert capacity and volume along the litre ladder and subtract wall thickness honestly (outer 50×40×30, walls 1 → inner 48×38×28)',
    'Derive the cylinder ratio laws from the formulas — equal radii, equal heights, equal volumes, equal CSA — and price pipes by the annulus × length',
  ],
  prerequisites: ['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the uniform cross-section family                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The uniform cross-section family: a shape pushed along a line' },
    {
      kind: 'para',
      text: 'Lesson 10.1 taught you to look inside a solid with a knife, and the census it produced had one headline finding: for two solids — the prism and the cylinder — every horizontal slice came back identical. The knife found the same disc, or the same polygon, at the bottom, in the middle, and at the top. This lesson turns that finding inside out. Instead of cutting an existing solid open, we build one: take a flat region — a triangle, a trapezoid, a disc — and push it along a straight line. The region sweeps out a solid as it travels, and every intermediate position of the region is one slice of the finished solid. The pushed region is called the base, the line of travel fixes the axis, and the distance the base plane rises is the height. Because every slice is a congruent copy of the base, such solids are said to have a uniform cross-section, and they form a family with exactly two named members: the prisms, whose base is a polygon, and the cylinders, whose base is a region bounded by curves — for this lesson, a disc.',
    },
    {
      kind: 'para',
      text: 'The picture is worth stating in everyday language, because it is the mental machine behind everything that follows. A tall building is its floor plan pushed upward; a loaf of bread is its slice face pushed along the length of the pan; a coin is the disc of the minting die pushed through a thickness of metal; a pipe is an annulus — a ring — pushed along its length. In each case the solid is nothing but a two-dimensional area that has been given a history of straight-line motion. That is why these solids are the friendliest in the zoo: to know everything about the inside of one, you only need to know the flat region and how far it travelled. No slice ever surprises you, which is precisely what Lesson 10.1 verified knife-plane by knife-plane.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Uniform cross-section solids: prisms and cylinders',
      text: 'A solid has a uniform cross-section if there is a direction (the axis) such that every plane perpendicular to the axis meets the solid in a region congruent to a fixed flat region, the base. The perpendicular distance between the two end planes is the height $h$. If the base is a polygon, the solid is a prism; if the base is bounded by curves — for us, a disc — it is a cylinder. Every member of the family satisfies volume = (base area) × (height); the two families differ only in what the base looks like.',
    },
    {
      kind: 'para',
      text: 'Why does base times height price the whole family? For the right rectangular box, you proved it yourself long ago: count unit cubes, and the counting collapses to length × breadth × height. For every other member — a triangular prism, a hexagonal prism, an oblique sheared box, a cylinder — the honest route runs through Lesson 10.1. The slice census showed that a prism or cylinder has the same cross-section area $A$ at every level, and Cavalieri’s principle (stated there exactly, verified there by experiment, and honestly flagged: its full proof belongs to Integral Calculus) says that solids with equal heights and equal cross-section areas at every level have equal volumes. So compare any member of the family against a rectangular box of the same base area and the same height: the box has volume $A \\times h$, and therefore so does the member. One comparison, and the entire family is priced.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The first volume machine — and the only one geometry fully proves',
      text: 'Base × height is the first volume formula this course has met, and it is the only one that planar geometry proves outright: no limits, no third-argument mysteries — just the slice census and one Cavalieri comparison. When the pointed family arrives in Lesson 10.3 (pyramids and cones), the factor of one third will demand genuinely new machinery, and the sphere in Lesson 10.4 will demand more still. The uniform cross-section family is the flat, honest base camp: every later volume formula is checked against it, because every later solid is sliced or revolved into pieces that this machine can price.',
    },
    {
      kind: 'figure',
      caption: 'The push that builds the family, with the same trapezoid base used twice: pushed perpendicular to its plane the base sweeps a right prism; pushed at a tilt it sweeps an oblique prism whose copies slide sideways. The perpendicular height $h$ is marked in both panels — in the oblique case the push itself is longer than the height, and that distinction is about to matter.',
      svg: geo102FigB1(),
    },
    {
      kind: 'para',
      text: 'Read the two panels of the figure closely, because the pair is the family portrait. In the right push, every copy of the base sits directly above the base, the lateral edges are perpendicular to the base planes, and the lateral faces are rectangles. In the tilted push, the copies slide sideways: the lateral edges lean, the lateral faces become parallelograms, and the solid looks as if it has been shoved — but the base has not changed, the perpendicular height has not changed, and the slice record (the same base area at every level, by 10.1’s census) has not changed. What changed is only the dress: the shape of the side walls. That is the whole content of the words right and oblique, and it is the reason the volume law, when it comes, will refuse to notice the difference.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The prism family: right and oblique, the two surface laws for the right prism, and the product law for cuboids — Section 2.',
        '(ii) The cylinder as the circular prism: the unrolled label proved, and the witness census at $r = 7$, $h = 10$ — Section 3.',
        '(iii) The diagonal machine: Pythagoras applied twice inside a room, and the cube census — Section 4.',
        '(iv) Capacity versus volume: the litre ladder, and why capacity questions subtract the walls — Section 5.',
        '(v) The ratio laws derived from the formulas, with witnesses for each — Section 6.',
        '(vi) The exam shape of it all, with two full Illustrations: the painted tank and the metal pipe — Section 7.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 2. the prism family: right, oblique, and the two surface laws  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The prism family: right, oblique, and the two surface laws' },
    {
      kind: 'para',
      text: 'Now the definitions, made exact. A prism is the solid swept when a polygonal region (the base) is translated along a straight line. The translated copy at the far end is the second base, and the two are congruent, parallel polygons. Every lateral face connects a side of one base to the corresponding side of the other: it is a parallelogram, because the motion was a translation. The lateral edges — the segments joining corresponding vertices — are all parallel and all equal. When the translation direction is perpendicular to the base planes, the prism is right: the lateral faces stand up straight and are rectangles, and the lateral edge length equals the perpendicular height $h$. When the translation is tilted, the prism is oblique: the lateral faces are genuine parallelograms, the lateral edges are longer than the perpendicular height, and the solid leans. Both kinds are members of the uniform cross-section family — a horizontal knife meets either one in a congruent copy of the base, as 10.1’s slice census verified.',
    },
    {
      kind: 'para',
      text: 'The volume law treats the two kinds identically. Whatever the base polygon, whatever the lean, $V = A \\times h$ with $A$ the base area and $h$ the perpendicular height — Cavalieri signs the oblique entries, exactly as flagged in Section 1 and verified in the 10.1 experiment: an oblique prism and a right prism with the same $6 \\times 4$ base and the same height 8 both came out at $24 \\times 8 = 192$. The lean changes the dress, not the contents. The trap the exam loves is precisely here: an oblique prism advertises its long slanting lateral edge, and the unwary multiply the base by that slant. The slant is not the height. The height is measured perpendicular to the base planes, and only the perpendicular measurement enters the machine.',
    },
    {
      kind: 'para',
      text: 'It is worth running the oblique witness once in full, because it is the theorem’s strangest-looking consequence and the honest centrepiece of the 10.1 experiment. Take a stack of paper reams, each $6 \\times 4$ at the face and stacked to a height of $8$: a right box of volume $24 \\times 8 = 192$. Now slide every layer the same distance sideways: the stack leans, its lateral faces shear into parallelograms, its lateral edges grow longer than 8 — and its volume does not move, because no layer was added or removed and every horizontal slice is still the $6 \\times 4$ rectangle of area 24. The sheared stack and the upright stack have equal height and equal cross-sections at every level, so Cavalieri’s principle forces equal volumes: $24 \\times 8 = 192$ both, exactly as the experiment in Lesson 10.1 verified. The flag stays planted where 10.1 planted it: geometry states Cavalieri exactly and verifies it by experiment; the full proof is Integral Calculus’s, and this lesson borrows the theorem honestly, never pretending the shear argument was ours to finish.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Slant is not height — the oblique prism earns nothing extra',
      text: 'In an oblique prism the lateral edge has length $\\ell = \\sqrt{h^2 + d^2}$, where $d$ is how far the top copy slid sideways: the slant grows as the lean grows, while the perpendicular height stays fixed. The volume is $A \\times h$ — never $A \\times \\ell$. A sheared stack of paper reams holds exactly as much paper as the upright stack; sliding the cards does not create space. If a question gives you the slant and the sideways slide, recover $h$ with Pythagoras first, then multiply.',
    },
    {
      kind: 'para',
      text: 'Surface area needs more care, because here the dress does matter. Wrap the lateral faces of a right prism with paper and slice the paper band along one lateral edge: the band unrolls flat into a rectangle. Its height is the prism height $h$. Its width is the length of one trip around the base — the perimeter $p$ of the base polygon — because each lateral face contributes a strip whose length is its base side. So the lateral surface area of a right prism is $\\mathrm{LSA} = p \\times h$: the perimeter counted once per unit of height, the flat-band law. The total surface adds the two caps: $\\mathrm{TSA} = \\mathrm{LSA} + 2A$. For an oblique prism the band does not unroll to a rectangle — each lateral face is a parallelogram and must be priced with its own altitude — so the clean $p \\times h$ law is stated for right prisms, and every examination question about lateral surface means a right prism. With that flag planted, the two laws are the workhorses of the section.',
    },
    {
      kind: 'equation',
      latex: 'V \\; = \\; A_{\\text{base}} \\times h \\qquad \\text{(right and oblique prisms alike; Cavalieri signs the oblique entries)} \\tag{10.3}',
      note: 'equation 10.3 — the uniform cross-section machine; witness from 10.1: base $6 \\times 4 = 24$, height 8, right or oblique → $V = 192$; the 3-4-5 prism below: $V = 6 \\times 10 = 60$',
    },
    {
      kind: 'para',
      text: 'Before the worked prism, one special member deserves its own law, because aptitude papers adore it. In a cuboid with side lengths $a$, $b$, $c$, the three mutually perpendicular faces have areas $ab$, $bc$ and $ca$ — think of them as the areas painted if you brushed the floor and two walls. Suppose you know only those three face areas. Can the volume be recovered? It can, exactly, and the derivation is two lines. The product law is the kind of result that looks like a trick until you see it is just algebra wearing geometry’s coat.',
    },
    {
      kind: 'derivation',
      title: 'The product law: V = √(A₁ · A₂ · A₃) for a cuboid',
      statement: 'Claim: if the three mutually perpendicular face areas of a cuboid are $A_1$, $A_2$, $A_3$, then the volume is $V = \\sqrt{A_1 A_2 A_3}$. No new geometry is needed — only the fact that the faces are products of pairs of the side lengths.',
      steps: [
        {
          label: 'Name the sides',
          formula: 'A_1 = ab, \\quad A_2 = bc, \\quad A_3 = ca',
          explanation: 'Let the cuboid have side lengths $a$, $b$, $c$. Each face area is the product of the two sides that span it; the three faces named are the three distinct pairs.',
        },
        {
          label: 'Multiply the three areas',
          formula: 'A_1 A_2 A_3 = (ab)(bc)(ca) = a^2 b^2 c^2 = (abc)^2',
          explanation: 'Each side length appears exactly twice in the product — once from each of the two faces that contain it — so the product is a perfect square.',
        },
        {
          label: 'Take the square root',
          formula: 'V = abc = \\sqrt{A_1 A_2 A_3}',
          explanation: 'The volume is $abc$, and $abc$ is the positive square root of $(abc)^2$. The law is proved, not guessed.',
        },
      ],
      result: 'Witness, ours and honest: face areas $60$, $32$, $15$ give $V = \\sqrt{60 \\cdot 32 \\cdot 15} = \\sqrt{28800} \\approx 169.7056275$. The three face areas can never belong to a cuboid of any other volume — the square root is forced.',
    },
    {
      kind: 'para',
      text: 'A quick census of an ordinary cuboid keeps the two earlier laws warm. Take sides $25 \\times 10 \\times 2$: the volume is $25 \\cdot 10 \\cdot 2 = 500$, and the total surface is $2(25 \\cdot 10 + 10 \\cdot 2 + 25 \\cdot 2) = 2(250 + 20 + 50) = 640$ — perimeter-times-height and cap-doubling all at once, since a cuboid is the right prism whose base is a rectangle. Notice how the surface formula asks for the three distinct face areas and nothing else: the box has only three shapes of face, each appearing twice. Both numbers, 500 and 640, are worth carrying as sanity anchors for everything that follows.',
    },
    {
      kind: 'figure',
      caption: 'The 3-4-5 triangular prism unfolded into its net, true to scale at 13 px per cm: the lateral band is three rectangles — $3 \\times 10$ (30), $4 \\times 10$ (40) and $5 \\times 10$ (50) — and the two caps are the $3$-$4$-$5$ right triangles, $6$ each. Folding the net back up gives a prism of volume $6 \\times 10 = 60$, lateral area $120$ and total area $132$.',
      svg: geo102FigB2(),
    },
    {
      kind: 'para',
      text: 'Now the worked prism, run through slowly because every examination question about prisms is this census wearing a costume. Take a right triangular prism whose base is the $3$-$4$-$5$ right triangle and whose height is $10$. The base area is $\\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$, so the volume is $6 \\times 10 = 60$ by the machine of equation 10.3 — the caps are triangles instead of rectangles, and the machine does not care. The lateral band unrolls to a rectangle of width equal to the perimeter, $3 + 4 + 5 = 12$, and height $10$: lateral area $12 \\times 10 = 120$. The two caps add $2 \\times 6 = 12$, so the total surface is $120 + 12 = 132$. Three numbers — $60$, $120$, $132$ — and each came from a law that was proved, not illustrated.',
    },
    {
      kind: 'table',
      caption: 'The full census of the 3-4-5 triangular prism at height 10 — every row is one of this lesson’s laws wearing a number.',
      head: ['quantity', 'law used', 'computation', 'value'],
      rows: [
        ['base area A', 'triangle area', '½ · 3 · 4', '6'],
        ['volume V', 'A × h (equation 10.3)', '6 × 10', '60'],
        ['perimeter p', 'sum the sides', '3 + 4 + 5', '12'],
        ['lateral area LSA', 'p × h (the unrolled band)', '12 × 10', '120'],
        ['cap total', '2 × A', '2 × 6', '12'],
        ['total surface TSA', 'LSA + 2A', '120 + 12', '132'],
      ],
    },
    {
      kind: 'para',
      text: 'One habit to carry out of this section: read every prism question as three separate questions hiding in one — how much does it hold (base × height), how much wallpaper do the walls need (perimeter × height), and how much paint does everything take (that plus the two caps). The base can be any polygon; the machine never looks inside it. The only place the base shape matters is in computing $A$ and $p$, and for that you own the whole earlier arsenal — rectangles, parallelograms, triangles. The next section changes exactly one thing: the base stops being a polygon and becomes a disc, and the perimeter $p$ becomes the circumference $2\\pi r$.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the cylinder: the circular prism and the unrolled label     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The cylinder: the circular prism and the unrolled label' },
    {
      kind: 'para',
      text: 'Change one thing about the prism and you have the cylinder: let the base be a disc instead of a polygon. Push the disc perpendicular to its own plane through a height $h$ and the swept solid is the right circular cylinder — the same slice census applies, every horizontal slice is the base disc again, and equation 10.3 prices it the moment you feed it the disc’s area: $V = \\pi r^2 h$. The two caps are discs of radius $r$. The side wall is new in one respect only: it is curved — a single continuous band wrapping once around the axis, with no corners, no lateral edges, no vertices. The word lateral comes from the Latin latus, side, and names that band; the word curved describes its shape. For the cylinder the two words mean the same object: the lateral surface is the curved surface, and both are the band you could wrap a paper label around. (Oblique cylinders exist — push the disc along a tilt — and Cavalieri still prices their volumes; but every surface question in every examination means the right cylinder, so the band we prove is the band that stands straight.)',
    },
    {
      kind: 'para',
      text: 'The band is curved, but its area is not a mystery, because the band can be flattened without being distorted. This is the same move that priced the prism’s walls — unroll the side band into a flat rectangle — and the cylinder version deserves a full proof, since unlike the prism’s it deals with a curved edge. The claim has two parts: the curved band has area $2\\pi r h$, and the total surface with its two caps is $2\\pi r(h + r)$. Both fall out of one derivation, and the figure that follows is drawn true to scale so you can check the wrapping claim with your own eye.',
    },
    {
      kind: 'derivation',
      title: 'The unrolled label: CSA = 2πrh and TSA = 2πr(h + r)',
      statement: 'Claim: for a right circular cylinder of radius $r$ and height $h$, the curved band has area $2\\pi r h$, and adding the two caps gives $2\\pi r(h + r)$. The proof is one bending argument plus bookkeeping.',
      steps: [
        {
          label: 'Describe the band',
          formula: '\\text{band} = \\{(\\text{circle of radius } r) \\text{ at every height } 0 \\le y \\le h\\}',
          explanation: 'Every horizontal plane between the caps meets the cylinder in a circle of radius $r$ and length $2\\pi r$ — the rim, reproduced at every height (10.1’s census).',
        },
        {
          label: 'Cut and unroll',
          formula: '2\\pi r \\; \\longrightarrow \\; \\text{width of the flat rectangle}, \\qquad h \\; \\longrightarrow \\; \\text{height of the flat rectangle}',
          explanation: 'Slice the band along one vertical fibre and flatten it. Bending neither stretches nor tears: each horizontal circle of length $2\\pi r$ becomes a horizontal line of the same length, and each vertical fibre keeps its length $h$. The band is exactly the rectangle $2\\pi r \\times h$.',
        },
        {
          label: 'Price the band',
          formula: '\\mathrm{CSA} = 2\\pi r \\times h = 2\\pi r h',
          explanation: 'The curved surface area is the rectangle’s area: circumference times height. This is the label law.',
        },
        {
          label: 'Add the two caps',
          formula: '\\mathrm{TSA} = 2\\pi r h + 2 \\pi r^2 = 2\\pi r(h + r)',
          explanation: 'Each cap is a disc of area $\\pi r^2$; two of them add $2\\pi r^2$, and the sum factors neatly as $2\\pi r(h + r)$ — one circumference bracket multiplied by (height plus radius).',
        },
      ],
      result: 'Witness, ours: at $r = 7$, $h = 10$ the band is $2\\pi \\cdot 7 \\cdot 10 = 140\\pi \\approx 439.8229715$ and the total is $238\\pi \\approx 747.6990518$ — both recomputed by the harness engine before this lesson shipped.',
    },
    {
      kind: 'equation',
      latex: '\\mathrm{CSA} \\; = \\; 2\\pi r h \\qquad \\mathrm{TSA} \\; = \\; 2\\pi r\\,(h + r) \\tag{10.4}',
      note: 'equation 10.4 — the unrolled label laws; the rectangle is $2\\pi r$ wide (one full wrap) and $h$ tall; witness $r = 7$, $h = 10$: CSA $140\\pi \\approx 439.8229715$, TSA $238\\pi \\approx 747.6990518$',
    },
    {
      kind: 'figure',
      caption: 'The unrolled label, drawn at one scale throughout (9 px per unit): the $r = 7$ rim on the left wraps exactly once around the cylinder, and the same rim, flattened, is the $2\\pi r = 14\\pi \\approx 43.9822972$-wide, $10$-tall rectangle on the right — area $2\\pi r h = 140\\pi \\approx 439.8229715$, which is why the curved band and the label are the same object.',
      svg: geo102FigB3(),
    },
    {
      kind: 'para',
      text: 'Run the full census on the witness cylinder, $r = 7$, $h = 10$, keeping everything in exact multiples of $\\pi$ and converting only at the end. The base area is $\\pi r^2 = 49\\pi$, so the volume is $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$ — equation 10.3 with a disc base. The band is $2\\pi r h = 140\\pi \\approx 439.8229715$. The caps add $2 \\times 49\\pi = 98\\pi$, so the total surface is $140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$, which the factored form reproduces at once: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$. And the unrolled label itself is the rectangle $14\\pi \\approx 43.9822972$ wide by $10$ tall. Four numbers and one rectangle: the whole cylinder, priced.',
    },
    {
      kind: 'table',
      caption: 'The witness census at $r = 7$, $h = 10$ — exact values first, decimals only at the last step.',
      head: ['quantity', 'exact', 'decimal'],
      rows: [
        ['base area πr²', '49π', '153.9380400'],
        ['volume V = πr²h', '490π', '1539.3804003'],
        ['curved band CSA = 2πrh', '140π', '439.8229715'],
        ['two caps 2πr²', '98π', '307.8760801'],
        ['total surface TSA = 2πr(h+r)', '238π', '747.6990518'],
        ['unrolled label width 2πr', '14π', '43.9822972'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The four classic cylinder slips',
      text: 'First: feeding the diameter where the radius belongs — the formulas eat $r$, so a diameter of 7 must be halved before anything else happens. Second: dropping a cap — total surface needs both discs; $\\mathrm{TSA} = \\mathrm{CSA} + \\pi r^2$ is the half-open tank, not the closed one. Third: unrolling only half way — the label width is one full wrap $2\\pi r$, not $\\pi r$. Fourth: factoring wrongly, as $2\\pi r(h - r)$; the caps grow the bracket, $(h + r)$, never shrink it. The census table above is the antidote: compute exact multiples of $\\pi$, then convert once.',
    },
    {
      kind: 'para',
      text: 'One honest look forward. The rectangle unroll is a privilege of the cylinder: the band has no slant, so flattening it loses nothing. When the cone arrives in Lesson 10.3, its lateral surface is a slanted band that unrolls into a sector of a circle, not a rectangle — a different shape, priced by a different move. And when the sphere arrives in Lesson 10.4, its surface will not unroll at all without distortion, which is why the sphere needs its own machinery. The cylinder is the last solid whose surface hands itself over for free; enjoy the unroll while it lasts.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the diagonal machine: Pythagoras applied twice              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The diagonal machine: Pythagoras applied twice' },
    {
      kind: 'para',
      text: 'Volume and surface are not the only questions a box must answer. The oldest aptitude question in the solid book is this: what is the longest straight pole that fits inside a room? Not along a wall — a wall only admits the face diagonal — but from one corner to the farthest corner, through the open air of the middle. The answer is the body diagonal, and the delightful part is that no new formula is needed: the theorem you earned in the Pythagoras lesson, applied twice in succession, lands it exactly. We will prove it on the $12 \\times 9 \\times 8$ room — twelve long, nine deep, eight high — and the proof itself is the general formula; nothing is memorized that the two right triangles have not already computed.',
    },
    {
      kind: 'derivation',
      title: 'The diagonal machine: two Pythagoras applications prove the body diagonal',
      statement: 'Claim: the body diagonal of an $l \\times b \\times h$ cuboid has length $\\sqrt{l^2 + b^2 + h^2}$. Proof plan: Pythagoras on the floor, then Pythagoras again on the vertical triangle that the floor diagonal and the height make.',
      steps: [
        {
          label: 'First Pythagoras — on the floor',
          formula: '12^2 + 9^2 = 144 + 81 = 225 = 15^2',
          explanation: 'The floor is a $12 \\times 9$ rectangle, and its diagonal from the near corner to the far floor corner forms a right triangle with the two floor edges (right angle at the near corner). The floor diagonal is $\\sqrt{144 + 81} = 15$.',
        },
        {
          label: 'Why the second triangle is right',
          formula: '\\text{vertical edge} \\perp \\text{floor plane} \\implies \\text{vertical edge} \\perp \\text{floor diagonal}',
          explanation: 'The vertical edge of the room stands perpendicular to the entire floor plane, and a line perpendicular to a plane is perpendicular to every line in that plane through the foot — including the floor diagonal that starts at that foot. This is the licence for the second Pythagoras, and it is where a memorized formula usually hides its only real idea.',
        },
        {
          label: 'Second Pythagoras — up the vertical',
          formula: '15^2 + 8^2 = 225 + 64 = 289 = 17^2',
          explanation: 'The body diagonal from the near floor corner to the far top corner closes a right triangle whose legs are the floor diagonal 15 and the height 8. Its length is $\\sqrt{225 + 64} = 17$.',
        },
      ],
      result: 'The $12 \\times 9 \\times 8$ room admits a straight pole of length $17$ from corner to opposite corner: floor diagonal $15$ first, body diagonal $17$ second — proved, in two Pythagoras moves, with no formula recited.',
    },
    {
      kind: 'figure',
      caption: 'The diagonal machine on the $12 \\times 9 \\times 8$ room: the amber floor diagonal runs $12^2 + 9^2 = 15$, and the orange body diagonal closes the vertical triangle $15$-$8$-$17$, the right angle at the floor foot licensed by the perpendicularity of the vertical edge to the whole floor plane.',
      svg: geo102FigB4(),
    },
    {
      kind: 'para',
      text: 'Read the general law off the machine rather than off a card. If the room is $l \\times b \\times h$, the floor diagonal is $\\sqrt{l^2 + b^2}$, and the body diagonal squares to $\\left(\\sqrt{l^2+b^2}\\right)^2 + h^2 = l^2 + b^2 + h^2$: the body diagonal is $d = \\sqrt{l^2 + b^2 + h^2}$, the three-squares law. On our room that is $\\sqrt{144 + 81 + 64} = \\sqrt{289} = 17$ — the same 17, now visible as one shot. The machine view is the one to keep, because it tells you what to do when a question bends the setup: a diagonal that must stay on the floor is one Pythagoras; a diagonal that climbs is two; a question about the diagonal of the floor of a different room is still just the first application. The three-squares law is the shadow the machine casts, not a substitute for it.',
    },
    {
      kind: 'figure',
      caption: 'The same machine on the cube $a = 4$: the floor diagonal runs $a\\sqrt{2}$ by the first Pythagoras, the body diagonal closes $\\sqrt{2a^2 + a^2} = a\\sqrt{3}$ by the second — here $d = 4\\sqrt{3} \\approx 6.9282032$, with $d^2 = 3a^2 = 48$.',
      svg: geo102FigB5(),
    },
    {
      kind: 'para',
      text: 'The cube is the machine’s tidiest witness, so give it its census. Side $a = 4$: volume $a^3 = 64$; total surface $6a^2 = 96$ — six identical square faces; floor diagonal $a\\sqrt{2} = 4\\sqrt{2} \\approx 5.6568542$; body diagonal $a\\sqrt{3} = 4\\sqrt{3} \\approx 6.9282032$, with $d^2 = 3a^2 = 48$. Notice what the cube’s symmetry buys: every face diagonal is $a\\sqrt{2}$ and every body diagonal is $a\\sqrt{3}$ — no case analysis, because all faces and all corner pairs are congruent. And notice the persistent pecking order: side $a$, then face diagonal $a\\sqrt{2} \\approx 1.414a$, then body diagonal $a\\sqrt{3} \\approx 1.732a$ — the body diagonal is about $73\\%$ longer than the edge, which is exactly why the longest-pole question always has the body diagonal as its answer.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The longest pole in the room — the archetype',
      text: 'Whenever a question asks for the greatest straight distance inside a box — the longest rod that fits, the farthest two flies can be apart in a cubical cage, the largest straight line a room can host — the answer is the body diagonal, and the route is the machine: floor diagonal first, vertical Pythagoras second. Two checks come free: $d^2$ must exceed each single square ($17^2 > 12^2$ on our room), and $d$ must exceed every face diagonal ($17 > 15$). If your answer fails either check, a square root was dropped somewhere — go back to the two triangles.',
    },

    /* -------------------------------------------------------------- */
    /* 5. capacity versus volume: the litre ladder and the walls      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Capacity versus volume: the litre ladder and the walls' },
    {
      kind: 'para',
      text: 'Volume and capacity are twins that examinations deliberately keep apart. Volume is the measure of the solid itself — the number of unit cubes the region of space occupies, in $\\mathrm{cm}^3$, $\\mathrm{m}^3$ and their kin. Capacity is the measure of what a container can hold — the volume of the cavity inside, quoted in litres and millilitres because those are the units of pouring. For a solid block of metal the two questions coincide, since there is no cavity; for every tank, bottle and pipe, they differ by exactly the walls. The bridge between the two unit families is the litre ladder, and it is worth anchoring with pictures rather than memorising: a sugar cube of water is about $1\\ \\mathrm{cm}^3$, which is $1\\ \\mathrm{mL}$; the familiar $10 \\times 10 \\times 10$ cube holds $1000\\ \\mathrm{cm}^3$, which is $1\\ \\mathrm{L}$; and a cubic metre — the space a tall person could almost stand in — holds a million cubic centimetres, which is $1000\\ \\mathrm{L}$, a thousand one-litre bottles.',
    },
    {
      kind: 'table',
      caption: 'The litre ladder, each rung anchored to something you can picture.',
      head: ['rung', 'equivalence', 'the picture'],
      rows: [
        ['1 cm³ = 1 mL', 'one cubic centimetre', 'a sugar cube of water'],
        ['1000 cm³ = 1 L', 'a 10 × 10 × 10 cube', 'the carton of milk'],
        ['1 m³ = 1,000,000 cm³ = 1000 L', 'a cube of edge one metre', 'a thousand one-litre bottles'],
      ],
    },
    {
      kind: 'para',
      text: 'The ladder makes tank questions three-step and calm. Take the witness tank, outer measure $50 \\times 40 \\times 30$, in centimetres. Multiply: $50 \\cdot 40 = 2000$, and $2000 \\cdot 30 = 60{,}000$, so the tank’s outer volume is $60{,}000\\ \\mathrm{cm}^3$. Convert: $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$. Sanity-check: sixty litres is a medium household tank — plausible for a box you could hug. Every capacity question is this rhythm — multiply in cubic centimetres, convert along the ladder, check the answer against physical sense — and the rhythm is the same for cylinders, because the machine of equation 10.3 never asked what shape the base was.',
    },
    {
      kind: 'para',
      text: 'Now the subtlety that examinations adore: the walls. The water in a tank can only reach the cavity — it presses against the inner faces, and the walls themselves hold no water. So the capacity of a walled tank is the volume of the inner box, not the outer one, and any honest capacity computation must subtract the wall thickness on every side. Witness, ours: take the $50 \\times 40 \\times 30$ tank and give it walls $1\\ \\mathrm{cm}$ thick on all six sides. The cavity then measures $50 - 2 = 48$ by $40 - 2 = 38$ by $30 - 2 = 28$ — each dimension loses two wall thicknesses, one per face. Its volume is $48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3$, which is $51.072\\ \\mathrm{L} \\approx 51.07\\ \\mathrm{L}$ — nearly nine litres short of the naive sixty. The material the walls themselves use up is the difference: $60{,}000 - 51{,}072 = 8{,}928\\ \\mathrm{cm}^3$ of brick. And that difference can be checked by decomposing the shell: bottom and top, $2 \\times (50 \\times 40 \\times 1) = 4000$; front and back, $2 \\times (50 \\times 28 \\times 1) = 2800$; left and right, $2 \\times (38 \\times 28 \\times 1) = 2128$; and $4000 + 2800 + 2128 = 8928$ — the same 8,928 by two independent routes, which is what a proof feels like.',
    },
    {
      kind: 'figure',
      caption: 'The walled tank from above: the outer measure $50 \\times 40$ carries a $1\\ \\mathrm{cm}$ band of wall all round, so the cavity is $48 \\times 38$ — and the zoomed corner makes the one-centimetre band visible. In three dimensions the same subtraction applies to the height: the cavity is $48 \\times 38 \\times 28$, not $50 \\times 40 \\times 30$.',
      svg: geo102FigB6(),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three numbers, three different questions',
      text: 'A walled tank carries three honest numbers: the outer volume ($60{,}000\\ \\mathrm{cm}^3$ here — the space the tank occupies), the cavity volume ($51{,}072\\ \\mathrm{cm}^3$ — what it holds, the capacity), and the difference ($8{,}928\\ \\mathrm{cm}^3$ — the brick, the material). The examination names which one it wants: how much water = cavity; how much material = the difference; how much space does it occupy = outer. Two traps ride along: forgetting to subtract the wall from BOTH ends of every dimension ($-2t$, not $-t$), and mixing units — a wall of $1\\ \\mathrm{mm}$ with a tank of centimetres must be converted before anything is subtracted.',
    },
    {
      kind: 'para',
      text: 'Run the conversions both ways once, as a habit. The cavity holds $51{,}072\\ \\mathrm{cm}^3$, which the ladder reads as $51.072\\ \\mathrm{L}$ — and if a report wants two decimals, $51.07\\ \\mathrm{L}$, with the honest knowledge that the third decimal was cut, not corrected. The brick displaces $8928\\ \\mathrm{cm}^3 = 8.928\\ \\mathrm{L}$ of water if it is ever sunk. And the ratio of the two tells its own story: the walls ate away nearly a seventh of the naive capacity — which is precisely why examination problems keep the walls thin (1 cm on a 50 cm tank) and why the subtraction must be exact, not eyeballed.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the ratio laws, derived                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ratio laws, derived: how cylinder questions are really asked' },
    {
      kind: 'para',
      text: 'Aptitude papers rarely ask for a volume outright; they ask how a volume changes when a dimension changes, or how two cylinders compare. The discipline that never fails: write the formula, mark what is fixed, and read the proportionality straight off the symbols — then confirm on a witness. Nothing below is a memorised rule; each law is the formula $V = \\pi r^2 h$ (or the band $\\mathrm{CSA} = 2\\pi r h$) wearing one fixed quantity. We run all four cases, each with its own witness pair, and the witnesses are chosen so small that you can check every product in your head.',
    },
    {
      kind: 'para',
      text: 'Equal radii: $V = \\pi r^2 h$ with $r$ fixed is $V = (\\text{constant}) \\times h$, so the volume grows exactly as the height grows — linear, no surprises. Witness: two cylinders of radius $3$, heights $4$ and $6$: $\\pi \\cdot 9 \\cdot 4 = 36\\pi \\approx 113.0973355$ and $\\pi \\cdot 9 \\cdot 6 = 54\\pi \\approx 169.6460033$; the ratio $36\\pi : 54\\pi = 2:3$, which is exactly $4:6$, the height ratio. The same reading prices the band: with $r$ fixed, $\\mathrm{CSA} = 2\\pi r h$ grows as $h$ too. One factor, one proportionality — the honest baseline against which the next case’s squaring will stand out.',
    },
    {
      kind: 'para',
      text: 'Equal heights: $V = \\pi r^2 h$ with $h$ fixed is $V = (\\text{constant}) \\times r^2$, so the volume grows as the SQUARE of the radius — and this is the classic trap in the whole topic. Witness: two cylinders of height $5$, radii $3$ and $6$: $\\pi \\cdot 9 \\cdot 5 = 45\\pi \\approx 141.3716694$ and $\\pi \\cdot 36 \\cdot 5 = 180\\pi \\approx 565.4866776$. The radius only doubled, but $45\\pi : 180\\pi = 1:4$ — the volume quadrupled, because the radius enters squared. Whenever a question says the radius is doubled, tripled, halved, your first reflex must be to square the factor before comparing anything.',
    },
    {
      kind: 'para',
      text: 'Equal volumes: fix the product $r^2 h$. Then $r^2 h = k$ forces $r = \\sqrt{k/h}$, so the radius is proportional to $1/\\sqrt{h}$ — to quadruple the height you must halve the radius, not quarter it, because the radius enters through its square. Witness, ours: $6 \\cdot 6 \\cdot 2 = 72$ and $3 \\cdot 3 \\cdot 8 = 72$, so the cylinders $r = 6, h = 2$ and $r = 3, h = 8$ both hold $\\pi \\cdot 72 = 72\\pi \\approx 226.1946711$. The tall thin one and the short fat one are the same cylinder wearing different clothes — this is also the melting-and-recasting question, where metal is reshaped but its volume is preserved.',
    },
    {
      kind: 'para',
      text: 'Equal curved surfaces: fix the product $r h$. The band $\\mathrm{CSA} = 2\\pi r h = k$ forces $r = k/h$, so the radius is proportional to $1/h$ — a clean inverse, with no square root. Witness: $6 \\cdot 2 = 12$ and $3 \\cdot 4 = 12$, so $r = 6, h = 2$ and $r = 3, h = 4$ both have band area $2\\pi \\cdot 12 = 24\\pi \\approx 75.3982237$. Now set the two laws side by side, because their contrast is the discriminator examiners use: equal volumes put $r^2 h$ on trial ($r \\propto 1/\\sqrt{h}$: height × 4 → radius ÷ 2), while equal bands put $rh$ on trial ($r \\propto 1/h$: height × 2 → radius ÷ 2). If a question doubles a height and asks for the radius change, the square root versus linear distinction decides between two very different answers — and only writing the correct formula first gets it right.',
    },
    {
      kind: 'figure',
      caption: 'The two headline laws drawn to scale: on the left, equal radii $r = 3$ with heights 4 and 6 give volumes $36\\pi$ and $54\\pi$ — the 2 : 3 that mirrors 4 : 6; on the right, the equal-volume pair $r = 6, h = 2$ and $r = 3, h = 8$, both $72\\pi \\approx 226.1946711$, where quadrupling the height halves the radius.',
      svg: geo102FigB7(),
    },
    {
      kind: 'table',
      caption: 'The four ratio laws with their witness pairs — every product computable in the head, every ratio read off the formula.',
      head: ['what is fixed', 'formula reading', 'witness pair', 'consequence'],
      rows: [
        ['equal radii', 'V ∝ h', 'r = 3: (h 4) vs (h 6) → 36π : 54π', '2 : 3 = the height ratio'],
        ['equal heights', 'V ∝ r²', 'h = 5: (r 3) vs (r 6) → 45π : 180π', '1 : 4 — radius doubled, volume quadrupled'],
        ['equal volumes', 'r²h fixed → r ∝ 1/√h', '(6, 2) and (3, 8): 36·2 = 9·8 = 72 → 72π each', 'h × 4 → r ÷ 2'],
        ['equal CSA', 'rh fixed → r ∝ 1/h', '(6, 2) and (3, 4): 6·2 = 3·4 = 12 → 24π each', 'h × 2 → r ÷ 2 (no square root)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Derive, never assert',
      text: 'The ratio laws are two-line derivations, and the derivation is the memory: $V = \\pi r^2 h$ fixes $r^2 h$; the band fixes $rh$; equal radii leaves $h$; equal heights leave $r^2$. Any ratio question is one of these four wearing different words, and the witnesses above ($36\\pi$ vs $54\\pi$, $45\\pi$ vs $180\\pi$, $72\\pi$, $24\\pi$) are small enough to recompute on the spot. If you ever catch yourself quoting “radius goes as one over root height” without writing $r^2 h = k$ first, stop — the square root and its absence are exactly where the marks are won and lost.',
    },
    {
      kind: 'para',
      text: 'The aptitude register, collected in one place. “Two cylinders have equal radii and heights in ratio 2 : 3 — find the volume ratio” is the equal-radii law. “The radius is doubled and the height halved” is a two-factor product question: $r^2$ × 4 against $h$ × ½ nets $\\times 2$ — read it off the formula, factor by factor. “A cylinder is melted and recast” preserves volume, so $r^2 h$ is fixed. “Two cylinders have equal curved surface but heights $2$ and $8$ — compare radii” fixes $rh$: $r_1 \\cdot 2 = r_2 \\cdot 8$, so $r_1 : r_2 = 4 : 1$ — witness radii $8$ and $2$, whose products $8 \\cdot 2 = 2 \\cdot 8 = 16$ tie the bands equal. Whatever the costume, the move is identical: write the formula, fix the fixed thing, read the symbols.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the exam shape and two Illustrations                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape: two Illustrations' },
    {
      kind: 'para',
      text: 'Everything in this lesson was proved so that nothing in an examination has to be trusted on faith. The questions come in a small number of costumes, and each costume maps onto one proved law: surface questions map onto the unrolled band, capacity questions map onto the ladder plus the wall subtraction, diagonal questions map onto the two-Pythagoras machine, ratio questions map onto the four derivations of Section 6, and pipes — the favourite composite — map onto the annulus pushed through a length. The callout below collects the register; the two Illustrations that follow then run the two richest costumes end to end, at examination wording, with every number recomputed and every cross-check shown.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of prisms and cylinders',
      text: 'Six costumes, six proved tools. (1) Prism census: $V = A \\times h$ (equation 10.3), $\\mathrm{LSA} = p \\times h$, $\\mathrm{TSA} = \\mathrm{LSA} + 2A$ — the 3-4-5 prism’s 60 / 120 / 132 is the template. (2) Cylinder census: $V = \\pi r^2 h$, band $2\\pi r h$, total $2\\pi r(h+r)$ (equation 10.4) — keep exact multiples of $\\pi$ to the last step. (3) Capacity: multiply, convert along the litre ladder ($1000\\ \\mathrm{cm}^3 = 1\\ \\mathrm{L}$), and subtract walls from BOTH ends of each dimension when the tank has them. (4) The diagonal machine: two Pythagoras applications, $d^2 = l^2 + b^2 + h^2$ — floor first, then vertical; the longest-pole question is this machine. (5) Ratio laws: fix $r^2 h$ or $rh$ and read $r \\propto 1/\\sqrt{h}$ or $1/h$ — square-root versus linear is the discriminator. (6) Pipes and composites: ring $\\pi(R^2 - r^2)$ times the length for metal; outer and inner bands for surface. Cost questions wrap a rate around any of these — divide by the rate’s unit before multiplying.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the water-tank painting contract',
      steps: [
        'Set-up: a closed rectangular tank measures $50 \\times 40 \\times 30$ (centimetres, outer). Two questions arrive together: what is its capacity in litres, and what will it cost to paint all six outside faces at ₹2 per $100\\ \\mathrm{cm}^2$?',
        'Capacity: the tank is closed, so for the capacity-vs-outer question on a thin wall we read the ask carefully — the examination here says outer measure and a painting bill, so capacity first the plain way: $V = 50 \\cdot 40 \\cdot 30 = 60{,}000\\ \\mathrm{cm}^3$.',
        'Convert along the ladder: $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$. Sanity check: a huggable box, sixty litres — plausible.',
        'Painting: the three distinct face areas are $50 \\cdot 40 = 2000$, $40 \\cdot 30 = 1200$ and $50 \\cdot 30 = 1500$; each appears twice, so $\\mathrm{TSA} = 2(2000 + 1200 + 1500) = 2 \\cdot 4700 = 9400\\ \\mathrm{cm}^2$.',
        'Cost: $9400\\ \\mathrm{cm}^2$ is $94$ hundreds of square centimetres, and $94 \\times 2 = 188$ — the bill is ₹188.',
        'Cross-check: the product law of Section 2 agrees the box is consistent — faces $2000, 1200, 1500$ would force $V = \\sqrt{2000 \\cdot 1200 \\cdot 1500} = \\sqrt{3.6 \\times 10^9} = 60{,}000$ — exactly the volume computed, two routes, one answer.',
      ],
      answer: 'capacity 60,000 cm³ = 60 L; painting bill 9400 cm² × ₹2/100 = ₹188',
    },
    {
      kind: 'figure',
      caption: 'The pipe as the exam draws it: the metal is the ring between outer radius 5 and inner radius 4 — area $\\pi(R^2 - r^2) = 9\\pi \\approx 28.2743339$ — pushed through a length of 20, giving $9\\pi \\times 20 = 180\\pi \\approx 565.4866776$ of metal, with the side view showing the two dashed wall lines.',
      svg: geo102FigB8(),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the metal in the pipe',
      steps: [
        'Set-up: a hollow metal pipe is $20\\ \\mathrm{cm}$ long; its outer radius is $5\\ \\mathrm{cm}$ and its inner radius is $4\\ \\mathrm{cm}$. Find the volume of metal, and the total surface area of the pipe.',
        'The cross-section: the metal is the annulus between the two circles. Ring area $= \\pi(R^2 - r^2) = \\pi(25 - 16) = 9\\pi \\approx 28.2743339\\ \\mathrm{cm}^2$ — the difference of two discs, inner taken from outer.',
        'Metal volume: the ring pushed through the length — $9\\pi \\times 20 = 180\\pi \\approx 565.4866776\\ \\mathrm{cm}^3$. This is equation 10.3 twice: outer cylinder minus inner cylinder, $\\pi \\cdot 25 \\cdot 20 - \\pi \\cdot 16 \\cdot 20 = 500\\pi - 320\\pi = 180\\pi$.',
        'Outer band: $\\mathrm{CSA}_{outer} = 2\\pi R h = 2\\pi \\cdot 5 \\cdot 20 = 200\\pi \\approx 628.3185307\\ \\mathrm{cm}^2$.',
        'Inner band: the water-side wall — $\\mathrm{CSA}_{inner} = 2\\pi r h = 2\\pi \\cdot 4 \\cdot 20 = 160\\pi \\approx 502.6548246\\ \\mathrm{cm}^2$.',
        'The two end rings: each is the annulus $9\\pi$, so together $18\\pi \\approx 56.5486678\\ \\mathrm{cm}^2$.',
        'Total surface: $200\\pi + 160\\pi + 18\\pi = 378\\pi \\approx 1187.5220231\\ \\mathrm{cm}^2$ — every term an exact multiple of $\\pi$ until the final conversion.',
        'Cross-check: metal by the difference route, $500\\pi - 320\\pi = 180\\pi$, matches the ring route — the annulus and the subtracted cylinders are the same computation wearing two costumes.',
      ],
      answer: 'metal 180π ≈ 565.4866776 cm³; total surface 378π ≈ 1187.5220231 cm²',
    },
    {
      kind: 'para',
      text: 'The toolkit is now complete, and everything from here is these laws wearing new numbers. The self-check quiz and the practice ladder that follow run each costume in turn — a census, an unroll, a walled tank, a diagonal, a ratio, a pipe — and every solution keeps the discipline this body established: write the proved law, keep exact multiples of $\\pi$ to the last step, convert once, and cross-check any number that a second route can reach. If a result ever disagrees with one of the witnesses priced above — the 60 / 120 / 132 prism, the $490\\pi$ cylinder, the 17 pole, the 51.07-litre cavity — the error is yours, not the mathematics’s.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4,2,0,3,1] — PINNED, exact 42031)                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A right triangular prism has the 3-4-5 right triangle as its base and stands 10 units tall. What is its total surface area?',
          options: [
            '60 — the caps are triangles, so area and volume trade places',
            '120 — the lateral band is the whole surface',
            '126 — the band plus one cap',
            '144 — the band plus the two caps priced at 12 each',
            '132 — band 12 × 10 = 120 plus two caps 2 × 6 = 12',
          ],
          answer: 4,
          explain: 'The census runs: base area $\\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$; perimeter $3 + 4 + 5 = 12$; band $p \\times h = 12 \\times 10 = 120$; caps $2 \\times 6 = 12$; total $120 + 12 = 132$. Option (a) is the VOLUME ($6 \\times 10 = 60$) answering a different question — volume and surface are the twins the examination deliberately keeps apart. Option (b) prices only the unrolled band and forgets that both caps are still exposed. Option (c) adds one cap, but a prism has two congruent bases, top and bottom. Option (d) doubles the pair again: each cap is $6$, the pair is $12$, not $24$. The three census numbers 60 / 120 / 132 — volume, lateral, total — are exactly the trio the lesson pinned.',
        },
        {
          q: 'The closed cylinder $r = 7$, $h = 10$ is wrapped and lidded. Its total surface area is:',
          options: [
            '140π ≈ 439.8229715 — the unrolled band alone',
            '490π ≈ 1539.3804003 — the census number the lesson pinned',
            '238π ≈ 747.6990518 — the band 140π plus both caps 98π',
            '189π ≈ 593.7610115 — the band plus one cap',
            '154π ≈ 483.8052687 — the caps priced as rims, 2πr each, not discs',
          ],
          answer: 2,
          explain: 'Total = band + two caps: $2\\pi r h + 2\\pi r^2 = 140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$, and the factored law agrees at once: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$. Option (a) is the curved band only — the two lids are still missing. Option (b) is the VOLUME ($\\pi r^2 h = 490\\pi$): a genuinely pinned number, but the answer to a different question. Option (c) drops one cap, and a closed cylinder has two. Option (d) prices each cap by its rim length $2\\pi r = 14\\pi$ instead of its area $\\pi r^2 = 49\\pi$ — a rim is a length, a cap is a disc, and the census table exists to keep that distinction loud.',
        },
        {
          q: 'A room is 12 long, 9 deep and 8 high. The longest straight pole it admits, corner to corner through the open air, is:',
          options: [
            '17 — floor diagonal 15 first ($12^2 + 9^2 = 225$), then $15^2 + 8^2 = 289$',
            '15 — the floor diagonal already reaches the farthest point',
            '29 — the pole travels 12 + 9 + 8 along the walls',
            '8 — the height limits every direction',
            '≈ 17.49 — Pythagoras run with the depth 9 again as the vertical leg ($15^2 + 9^2 = 306$)',
          ],
          answer: 0,
          explain: 'The machine, applied twice: the floor diagonal is $\\sqrt{144 + 81} = \\sqrt{225} = 15$; the vertical edge stands perpendicular to the whole floor plane, hence to that diagonal, and the body diagonal closes $15^2 + 8^2 = 225 + 64 = 289 = 17^2$. Option (b) stops at the floor — the farthest corner sits 8 above the far floor corner, and $17 > 15$ is the pecking order check. Option (c) adds the edges, which is the distance a bug walks along the walls; a straight pole cuts through the air, and the saving from 29 to 17 is precisely what the diagonal measures. Option (d) prices the shortest direction, not the longest. Option (e) re-uses the depth as the vertical leg; the vertical leg is the height 8, and only $15^2 + 8^2$ lands on the perfect square $289 = 17^2$.',
        },
        {
          q: 'A closed tank measures $50 \\times 40 \\times 30$ outside, with walls 1 cm thick on all six sides. Its capacity — what the cavity actually holds — is:',
          options: [
            '60 L — capacity and outer volume are the same number',
            '59.241 L — each dimension loses one wall: 49 × 39 × 31',
            '54.72 L — 48 × 38 × 30: the base and sides subtracted, top forgotten',
            '51.072 L — 48 × 38 × 28 = 51,072 cm³, every dimension losing two walls',
            '43.056 L — 46 × 36 × 26, the walls subtracted twice over',
          ],
          answer: 3,
          explain: 'Each dimension is spanned by two faces, so each loses two wall thicknesses: $(50 - 2)(40 - 2)(30 - 2) = 48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3 = 51.072\\ \\mathrm{L}$. The brick the walls use up is $60{,}000 - 51{,}072 = 8{,}928\\ \\mathrm{cm}^3$, confirmed by the shell decomposition $4000 + 2800 + 2128$. Option (a) prices the OUTER volume — the space the tank occupies, not what it holds; the water only ever touches the cavity. Option (b) subtracts the wall once per dimension ($-t$), but every dimension meets two walls, so the honest subtraction is $-2t$. Option (c) forgets the top: the height also loses a base and a lid, giving 28, not 30. Option (e) over-corrects, subtracting four thicknesses per dimension; the walls sit exactly $2t$ in from each outer measure, no more.',
        },
        {
          q: 'A cylinder of radius 6 and height 2 is melted and recast as a cylinder four times as tall. The new radius is:',
          options: [
            '24 — losing height, the radius must grow to compensate',
            '3 — volume fixed means $r^2 h$ fixed: $6 \\cdot 6 \\cdot 2 = 72 = 3 \\cdot 3 \\cdot 8$',
            '6 — melting preserves the volume, so it preserves the radius too',
            '1.5 — the radius falls by the same factor as the height rose: $r \\propto 1/h$',
            '12 — a taller cylinder must be wider to hold the same amount',
          ],
          answer: 1,
          explain: 'Melting preserves volume, so $r^2 h$ is fixed: $6 \\cdot 6 \\cdot 2 = 72$ before, so $3 \\cdot 3 \\cdot h = 72$ after and $h = 8$ — both cylinders hold $\\pi \\cdot 72 = 72\\pi \\approx 226.1946711$. Because the radius enters SQUARED, the compensation takes its square root: height × 4 forces radius ÷ 2, the law $r \\propto 1/\\sqrt{h}$. Option (a) inverts the direction — taller AND wider together would grow the volume. Option (c) confuses preserving the volume with preserving the shape. Option (d) imports the band law: equal CSA fixes $rh$ and gives the linear $r \\propto 1/h$, but the question fixes the VOLUME, $r^2 h$ — square root versus linear is exactly the discriminator the lesson derived. Option (e) contradicts the fixed product: widening while heightening multiplies both factors.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — L1..L6, every one solved (key: numbers are pinned)  */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Censuses, Unrolls, Walls, Poles and Ratios',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A closed cuboid measures $25 \\times 10 \\times 2$ (centimetres). Price its volume and its total surface area, and cross-check the volume by the product law of Section 2.',
            solution: [
              'Split the census: the volume is the machine of equation 10.3; the surface doubles the three distinct face areas.',
              'Volume: $V = 25 \\cdot 10 \\cdot 2 = 500\\ \\mathrm{cm}^3$ — the base region pushed through the height.',
              'Face areas: $25 \\cdot 10 = 250$, $10 \\cdot 2 = 20$, $25 \\cdot 2 = 50$ — the three distinct pairs.',
              'Total surface: $2(250 + 20 + 50) = 2 \\cdot 320 = 640\\ \\mathrm{cm}^2$.',
              'Check by the product law: $\\sqrt{250 \\cdot 20 \\cdot 50} = \\sqrt{250000} = 500$ — the three faces force exactly this volume.',
              'Hence V = 500 cm³ and TSA = 640 cm², cross-checked two routes.',
            ],
            answer: 'V = 500 cm³; TSA = 640 cm²; product law √(250·20·50) = 500 agrees.',
          },
          {
            q: 'The cube $a = 4$. Give its volume, its total surface, and the full pecking order edge < face diagonal < body diagonal, each with its value.',
            solution: [
              'Volume: $a^3 = 64$.',
              'Surface: six identical squares, $6a^2 = 6 \\cdot 16 = 96$.',
              'Face diagonal (first Pythagoras): $a\\sqrt{2} = 4\\sqrt{2} \\approx 5.6568542$.',
              'Body diagonal (second Pythagoras): $a\\sqrt{3} = 4\\sqrt{3} \\approx 6.9282032$, with $d^2 = 3a^2 = 48$.',
              'Pecking order: $4 < 5.6568542 < 6.9282032$ — edge, face diagonal, body diagonal.',
              'Hence V = 64, TSA = 96, face diagonal $4\\sqrt{2} \\approx 5.6568542$, body diagonal $4\\sqrt{3} \\approx 6.9282032$.',
            ],
            answer: 'V = 64; TSA = 96; face diagonal 4√2 ≈ 5.6568542 < body diagonal 4√3 ≈ 6.9282032.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A right triangular prism has the 3-4-5 right triangle as its base and stands 10 tall. Run the full census: volume, lateral area, total surface.',
            solution: [
              'Take the base first: the 3-4-5 triangle is right with legs 3 and 4, so its area is $\\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$.',
              'Volume: $6 \\times 10 = 60$ — equation 10.3, which never looks inside the base.',
              'Now the band: perimeter $3 + 4 + 5 = 12$, so the unrolled rectangle is $12 \\times 10$.',
              'Lateral area: $12 \\times 10 = 120$.',
              'Caps: $2 \\times 6 = 12$; total surface $120 + 12 = 132$.',
              'Hence V = 60, LSA = 120, TSA = 132 — the pinned trio.',
            ],
            answer: 'V = 60; LSA = 120; TSA = 132.',
          },
          {
            q: 'The witness cylinder $r = 7$, $h = 10$. Price the volume, and unroll the label: give its width and its area, keeping exact multiples of $\\pi$ to the last step.',
            solution: [
              'Base disc: $\\pi r^2 = 49\\pi$.',
              'Volume: $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$.',
              'Unroll the band: the rectangle is one full wrap wide, $2\\pi r = 14\\pi \\approx 43.9822972$, and $h = 10$ tall.',
              'Band area: $14\\pi \\times 10 = 140\\pi \\approx 439.8229715$.',
              'Sense check: the band is a rectangle whose width at this radius exceeds four diameters — $14\\pi > 4 \\cdot 7$ — the wrap is generous, as a rim should be.',
              'Hence V = 490π ≈ 1539.3804003; label width 14π ≈ 43.9822972, band 140π ≈ 439.8229715.',
            ],
            answer: 'V = 490π ≈ 1539.3804003; width 14π ≈ 43.9822972; band 140π ≈ 439.8229715.',
          },
          {
            q: 'A stack of paper reams, each face $6 \\times 4$, stands 8 high. The whole stack is sheared sideways so it leans. Price both stacks, and name the principle that forces the agreement.',
            solution: [
              'Upright stack: base $6 \\times 4 = 24$, height 8 — $V = 24 \\times 8 = 192$.',
              'Sheared stack: no layer is added or removed, and every horizontal slice is still the $6 \\times 4$ rectangle of area 24 — the shear translates, never stretches.',
              'So check the Cavalieri conditions: equal heights (8) and equal slice areas (24) at every level.',
              'Volume: $24 \\times 8 = 192$ — the same, right or oblique.',
              'The honest flag: the principle is stated exactly and verified by the 10.1 experiment; its full proof belongs to Integral Calculus.',
              'Hence both stacks price 192, by Cavalieri’s principle.',
            ],
            answer: 'both 192; Cavalieri’s principle forces the agreement (proof flagged to calculus).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A cuboid has three mutually perpendicular face areas 60, 32 and 15. Recover its volume, and verify by recovering the side lengths and recomputing every face.',
            solution: [
              'Take the product law: $A_1A_2A_3 = (abc)^2$, because each side length appears twice in the product.',
              'Compute: $60 \\cdot 32 = 1920$, and $1920 \\cdot 15 = 28800$.',
              'So $V = \\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$.',
              'Now recover the sides: $a = V/A_2 = 120\\sqrt{2}/32 = 15\\sqrt{2}/4 \\approx 5.3033009$; $b = V/A_3 = 120\\sqrt{2}/15 = 8\\sqrt{2} \\approx 11.3137085$; $c = V/A_1 = 120\\sqrt{2}/60 = 2\\sqrt{2} \\approx 2.8284271$.',
              'Check every face: $ab = 5.3033009 \\times 11.3137085 = 60$; $bc = 11.3137085 \\times 2.8284271 = 32$; $ca = 2.8284271 \\times 5.3033009 = 15$ — all three reproduce.',
              'Hence $V = \\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$, from sides $15\\sqrt{2}/4$, $8\\sqrt{2}$, $2\\sqrt{2}$.',
            ],
            answer: 'V = √(60·32·15) = √28800 = 120√2 ≈ 169.7056275.',
          },
          {
            q: 'A room is 12 m long, 9 m deep and 8 m high. Prove the longest straight pole it admits measures 17 m, running the two Pythagoras applications in order, and check the answer beats the floor diagonal.',
            solution: [
              'Floor first: the floor diagonal closes the right triangle with legs 12 and 9 (right angle at the near corner).',
              'Compute: $12^2 + 9^2 = 144 + 81 = 225 = 15^2$, so the floor diagonal is 15.',
              'Licence for the second step: the vertical edge stands perpendicular to the whole floor plane, hence to every floor line through its foot — including that diagonal.',
              'Body: $15^2 + 8^2 = 225 + 64 = 289 = 17^2$.',
              'Check the pecking order: $17 > 15$ (beats the floor diagonal) and $17^2 = 289 > 144$ (beats every single edge squared).',
              'Hence the pole is 17 m — floor 15 first, body 17 second.',
            ],
            answer: 'floor diagonal 15; body diagonal 17 — the pole is 17 m.',
            figures: [
              {
                caption: 'Solved on the figure: the two right triangles drawn flat and true to scale (8 px per metre) — the amber floor triangle closes $12^2 + 9^2 = 225 = 15^2$, and the orange vertical triangle takes that 15 as a leg and closes $15^2 + 8^2 = 289 = 17^2$.',
                svg: geo102FigS1(),
              },
            ],
          },
          {
            q: 'A closed tank measures $50 \\times 40 \\times 30$ centimetres. Run the capacity rhythm — multiply, convert, sanity-check — and state the litres.',
            solution: [
              'Multiply in cubic centimetres: $50 \\cdot 40 = 2000$, and $2000 \\cdot 30 = 60{,}000\\ \\mathrm{cm}^3$.',
              'Convert along the ladder: $1000\\ \\mathrm{cm}^3 = 1\\ \\mathrm{L}$, so $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$.',
              'Sanity-check: sixty litres is a huggable household tank — plausible for a box of this size.',
              'Hence 60 L, by the multiply-convert-check rhythm.',
            ],
            answer: '60,000 cm³ = 60 L.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'The $50 \\times 40 \\times 30$ tank is built with walls 1 cm thick on all six sides. Compute the capacity of the cavity and the volume of the brick, and check the brick by decomposing the shell.',
            solution: [
              'Subtract two wall thicknesses from each dimension, one per face: $50 - 2 = 48$, $40 - 2 = 38$, $30 - 2 = 28$.',
              'Cavity: $48 \\cdot 38 = 1824$, and $1824 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3$ — the ladder reads $51.072\\ \\mathrm{L} \\approx 51.07\\ \\mathrm{L}$.',
              'Brick: $60{,}000 - 51{,}072 = 8{,}928\\ \\mathrm{cm}^3$.',
              'Now decompose the shell: bottom and top, $2 \\times (50 \\times 40 \\times 1) = 4000$; front and back, $2 \\times (50 \\times 28 \\times 1) = 2800$; left and right, $2 \\times (38 \\times 28 \\times 1) = 2128$.',
              'Sum: $4000 + 2800 + 2128 = 8928$ — the same 8,928 by a second, independent route.',
              'Hence capacity 51.072 L ≈ 51.07 L; brick 8,928 cm³, verified both ways.',
            ],
            answer: 'cavity 48×38×28 = 51,072 cm³ ≈ 51.07 L; brick 8,928 cm³ (two routes).',
          },
          {
            q: 'The witness cylinder $r = 7$, $h = 10$ is closed with two lids. Unroll its label to price the band, add the caps, and verify the total surface by the factored law $2\\pi r(h + r)$.',
            solution: [
              'Unroll: the band flattens to the rectangle of width one full wrap, $2\\pi r = 14\\pi \\approx 43.9822972$, and height 10.',
              'Band: $14\\pi \\times 10 = 140\\pi \\approx 439.8229715$.',
              'Caps: two discs of $49\\pi$, together $98\\pi \\approx 307.8760801$.',
              'Total: $140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$.',
              'Check by the factored law: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$ — addition and factoring agree.',
              'Hence band 140π ≈ 439.8229715, caps 98π ≈ 307.8760801, TSA 238π ≈ 747.6990518.',
            ],
            answer: 'width 14π ≈ 43.9822972; band 140π ≈ 439.8229715; TSA 238π ≈ 747.6990518.',
            figures: [
              {
                caption: 'Solved on the figure: band and caps at one scale (4.5 px per unit) — the rectangle $14\\pi \\times 10$ carries $140\\pi \\approx 439.82$, each cap disc carries $49\\pi$, and the closed cylinder prices $140\\pi + 98\\pi = 238\\pi \\approx 747.70$, confirmed by $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17$.',
                svg: geo102FigS2(),
              },
            ],
          },
          {
            q: 'A metal pipe is 20 cm long; its outer radius is 5 cm and its inner radius is 4 cm. How much metal does it contain? Solve on the cross-section, then cross-check by subtracting cylinders.',
            solution: [
              'Split the solid at its cross-section: the metal is the annulus between the two circles.',
              'Ring area: $\\pi(R^2 - r^2) = \\pi(25 - 16) = 9\\pi \\approx 28.2743339\\ \\mathrm{cm}^2$ — the wall is 1 cm thick all round.',
              'The pipe is that ring pushed through the length: $V = 9\\pi \\times 20 = 180\\pi \\approx 565.4866776\\ \\mathrm{cm}^3$.',
              'Cross-check by the difference route: outer cylinder $\\pi \\cdot 25 \\cdot 20 = 500\\pi$ minus inner $\\pi \\cdot 16 \\cdot 20 = 320\\pi$.',
              'Compare: $500\\pi - 320\\pi = 180\\pi$ — the annulus and the subtracted cylinders are one computation in two costumes.',
              'Hence the metal is 180π ≈ 565.4866776 cm³.',
            ],
            answer: 'ring 9π ≈ 28.2743339 cm²; metal 9π × 20 = 180π ≈ 565.4866776 cm³.',
            figures: [
              {
                caption: 'Solved on the figure: the cross-section at 16 px per cm — the ring between outer radius 5 and inner radius 4 carries $9\\pi \\approx 28.27$, wall 1 cm marked — pushed through the length-20 side view (9 px per cm) to give $9\\pi \\times 20 = 180\\pi \\approx 565.49$ of metal.',
                svg: geo102FigS3(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Two cylinders share radius 3; their heights are 4 and 6. Derive the volume ratio from the formula first, then confirm it on the witness volumes.',
            solution: [
              'Fix the radius: $V = \\pi r^2 h = \\pi \\cdot 9 \\cdot h$ — with $r$ fixed, the volume grows linearly in $h$.',
              'Witnesses: $\\pi \\cdot 9 \\cdot 4 = 36\\pi \\approx 113.0973355$ and $\\pi \\cdot 9 \\cdot 6 = 54\\pi \\approx 169.6460033$.',
              'Ratio: $36\\pi : 54\\pi = 2 : 3$ — exactly the height ratio $4 : 6$.',
              'The same reading prices the bands: with $r$ fixed, $\\mathrm{CSA} = 2\\pi r h$ grows as $h$ too.',
              'Hence 2 : 3, derived from $V = \\pi r^2 h$ and confirmed on 36π against 54π.',
            ],
            answer: '36π : 54π = 2 : 3, exactly the height ratio 4 : 6.',
          },
          {
            q: 'A cylinder of radius 6 and height 2 is melted and recast with radius 3. Find the new height, price both volumes, and state the proportionality the computation instantiates.',
            solution: [
              'Take the preserved quantity: melting keeps the volume, so $r^2 h$ is fixed.',
              'Old product: $6 \\cdot 6 \\cdot 2 = 72$; new requirement: $3 \\cdot 3 \\cdot h = 72$.',
              'So $9h = 72$ and $h = 8$.',
              'Price both: $\\pi \\cdot 36 \\cdot 2 = 72\\pi$ and $\\pi \\cdot 9 \\cdot 8 = 72\\pi$ — both $72\\pi \\approx 226.1946711$.',
              'Read the law: equal volumes force $r \\propto 1/\\sqrt{h}$ — height × 4 halved the radius, because the radius enters squared.',
              'Hence h = 8, both volumes 72π ≈ 226.1946711, the recast instantiating $r^2 h$ fixed.',
            ],
            answer: 'h = 8; both cylinders hold 72π ≈ 226.1946711 (r²h fixed at 72).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Produce the full census table of the witness cylinder $r = 7$, $h = 10$ — base area, volume, band, caps, total surface, label width — exact multiples of $\\pi$ first and decimals last, and verify the total surface by two independent routes.',
            solution: [
              'Split the census by law, one row per law.',
              'Base area: $\\pi r^2 = 49\\pi \\approx 153.9380400$.',
              'Volume: $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$.',
              'Band: $2\\pi r h = 140\\pi \\approx 439.8229715$; caps: $2\\pi r^2 = 98\\pi \\approx 307.8760801$.',
              'Total surface, route one — add: $140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$.',
              'Total surface, route two — factor: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$ — the routes agree exactly.',
              'Label width: $2\\pi r = 14\\pi \\approx 43.9822972$.',
              'Hence the six-row census: 49π, 490π ≈ 1539.3804003, 140π ≈ 439.8229715, 98π ≈ 307.8760801, 238π ≈ 747.6990518, width 14π ≈ 43.9822972 — TSA verified twice.',
            ],
            answer: '49π; 490π ≈ 1539.3804003; 140π ≈ 439.8229715; 98π ≈ 307.8760801; 238π ≈ 747.6990518; width 14π ≈ 43.9822972.',
          },
          {
            q: 'Audit the Illustration-2 pipe completely: metal volume, outer band, inner band, the two end rings, and total surface — as a witness table in exact multiples of $\\pi$, with the metal cross-checked by the difference route.',
            solution: [
              'Row one — metal: ring $\\pi(25 - 16) = 9\\pi$, pushed through 20: $9\\pi \\times 20 = 180\\pi \\approx 565.4866776$.',
              'Row two — outer band: $2\\pi R h = 2\\pi \\cdot 5 \\cdot 20 = 200\\pi \\approx 628.3185307$.',
              'Row three — inner band: $2\\pi r h = 2\\pi \\cdot 4 \\cdot 20 = 160\\pi \\approx 502.6548246$.',
              'Row four — end rings: $2 \\times 9\\pi = 18\\pi \\approx 56.5486678$.',
              'Total surface: $200\\pi + 160\\pi + 18\\pi = 378\\pi \\approx 1187.5220231$.',
              'Cross-check the metal: outer cylinder minus inner, $500\\pi - 320\\pi = 180\\pi$ — agrees with the ring route to the last multiple of $\\pi$.',
              'Hence the audit: metal 180π ≈ 565.4866776 cm³; surface 378π ≈ 1187.5220231 cm².',
            ],
            answer: 'metal 180π ≈ 565.4866776 cm³; outer 200π; inner 160π; rings 18π; total 378π ≈ 1187.5220231 cm².',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The uniform cross-section machine (equation 10.3)',
      latex: 'V \\; = \\; A_{\\text{base}} \\times h',
      note: 'prisms and cylinders, right or oblique alike; witnesses: 3-4-5 prism $6 \\times 10 = 60$; cylinder $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$; oblique = right: $24 \\times 8 = 192$',
    },
    {
      kind: 'formula',
      name: 'Right prism: the unrolled band and the two caps',
      latex: '\\mathrm{LSA} \\; = \\; p \\times h, \\qquad \\mathrm{TSA} \\; = \\; \\mathrm{LSA} + 2A',
      note: 'witness: the 3-4-5 prism at height 10 — perimeter $12$, band $120$, caps $12$, total $132$',
    },
    {
      kind: 'formula',
      name: 'Cylinder: the unrolled label (equation 10.4)',
      latex: '\\mathrm{CSA} \\; = \\; 2\\pi r h, \\qquad \\mathrm{TSA} \\; = \\; 2\\pi r\\,(h + r)',
      note: 'witness $r = 7$, $h = 10$: band $140\\pi \\approx 439.8229715$, total $238\\pi \\approx 747.6990518$, label width $14\\pi \\approx 43.9822972$',
    },
    {
      kind: 'formula',
      name: 'The cuboid product law',
      latex: 'V \\; = \\; \\sqrt{A_1 A_2 A_3}',
      note: 'three mutually perpendicular face areas force the volume, since each side appears twice in the product; witness $\\sqrt{60 \\cdot 32 \\cdot 15} = \\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$',
    },
    {
      kind: 'formula',
      name: 'The body diagonal (three-squares law)',
      latex: 'd \\; = \\; \\sqrt{l^2 + b^2 + h^2}, \\qquad d_{\\text{cube}} \\; = \\; a\\sqrt{3}',
      note: 'proved by two Pythagoras applications, floor first: room $12 \\times 9 \\times 8$ gives $15$ then $17$; cube $a = 4$: $d^2 = 3a^2 = 48$, $d = 4\\sqrt{3} \\approx 6.9282032$',
    },
    {
      kind: 'formula',
      name: 'Capacity: the litre ladder and the walled cavity',
      latex: '1000\\ \\mathrm{cm}^3 \\; = \\; 1\\ \\mathrm{L}, \\qquad V_{\\text{cavity}} \\; = \\; (L - 2t)(B - 2t)(H - 2t)',
      note: 'witness: outer $50 \\times 40 \\times 30 = 60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$; walls 1 give cavity $48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3 \\approx 51.07\\ \\mathrm{L}$ and brick $8{,}928\\ \\mathrm{cm}^3$',
    },
    {
      kind: 'formula',
      name: 'The cylinder ratio laws and the pipe',
      latex: 'r^2 h \\text{ fixed} \\; \\Rightarrow \\; r \\propto 1/\\sqrt{h}, \\qquad rh \\text{ fixed} \\; \\Rightarrow \\; r \\propto 1/h, \\qquad V_{\\text{pipe}} \\; = \\; \\pi(R^2 - r^2)\\, h',
      note: 'equal radii: $V \\propto h$ (witness $36\\pi : 54\\pi = 2 : 3$); equal heights: $V \\propto r^2$; equal volumes: witness $6 \\cdot 6 \\cdot 2 = 3 \\cdot 3 \\cdot 8 = 72$; pipe outer 5 inner 4 length 20: $9\\pi \\times 20 = 180\\pi \\approx 565.4866776$',
    },
    {
      kind: 'terms',
      items: [
        { term: 'prism', def: 'A solid swept by translating a polygonal base along a straight line: two congruent parallel bases joined by parallelogram lateral faces, and the same cross-section at every level. Volume $A \\times h$ by equation 10.3; witness the 3-4-5 prism at height 10, $V = 60$.' },
        { term: 'right prism', def: 'A prism pushed perpendicular to its base planes: the lateral faces are rectangles and the lateral edge length equals the perpendicular height $h$. Every examination surface question means this member: $\\mathrm{LSA} = p \\times h$.' },
        { term: 'oblique prism', def: 'A prism pushed along a tilt: the lateral faces shear into parallelograms and the lateral edges outgrow the height, but the volume does not move — Cavalieri prices it at the same $A \\times h$. Witness: base $6 \\times 4$, height 8, right or oblique, both $192$.' },
        { term: 'lateral surface', def: 'The band of side walls between the two bases — the part a label could wrap. A right prism’s band unrolls to the rectangle $p \\times h$; a cylinder’s to $2\\pi r h$; on a cylinder the words lateral and curved name the same band.' },
        { term: 'cylinder', def: 'The circular member of the uniform cross-section family: a disc pushed through a height $h$. Volume $\\pi r^2 h$; witness $r = 7$, $h = 10$: $V = 490\\pi \\approx 1539.3804003$, total surface $238\\pi \\approx 747.6990518$.' },
        { term: 'unrolled label', def: 'The cylinder’s curved band flattened without distortion: a rectangle of width one full wrap $2\\pi r$ and height $h$, area $2\\pi r h$. At $r = 7$ the width is $14\\pi \\approx 43.9822972$ and the band is $140\\pi \\approx 439.8229715$.' },
        { term: 'body diagonal', def: 'The segment joining opposite corners of a cuboid through its interior — the longest straight distance the box hosts, and the aptitude archetype of the longest pole. Priced by two Pythagoras applications; the 12-9-8 room admits a pole of 17.' },
        { term: 'three-squares law', def: 'The machine’s one-shot shadow: $d^2 = l^2 + b^2 + h^2$. On the cube it reads $d^2 = 3a^2$ — at $a = 4$, $d = 4\\sqrt{3} \\approx 6.9282032$, about 73% longer than the edge.' },
        { term: 'capacity', def: 'The volume a container’s cavity can hold, quoted in litres: for a walled tank it is the inner volume, not the outer one. Witness: outer $50 \\times 40 \\times 30$ with 1 cm walls holds $48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3 \\approx 51.07\\ \\mathrm{L}$.' },
        { term: 'litre ladder', def: 'The bridge between cubic and poured units: $1\\ \\mathrm{cm}^3 = 1\\ \\mathrm{mL}$, $1000\\ \\mathrm{cm}^3 = 1\\ \\mathrm{L}$, $1\\ \\mathrm{m}^3 = 1000\\ \\mathrm{L}$. The $50 \\times 40 \\times 30$ tank holds $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$.' },
        { term: 'annulus', def: 'The ring between two concentric circles, area $\\pi(R^2 - r^2)$ — a pipe’s cross-section. Outer 5, inner 4: ring $9\\pi \\approx 28.2743339$; pushed through length 20: metal $180\\pi \\approx 565.4866776$.' },
        { term: 'product law', def: 'A cuboid’s volume from its three mutually perpendicular face areas: $V = \\sqrt{A_1 A_2 A_3}$, because each side length appears twice in the product. Witness faces 60, 32, 15: $\\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$.' },
      ],
    },
    {
      kind: 'para',
      text: 'The chapter’s spine is now visible. Lesson 10.1 looked inside solids with a knife; this lesson built the family the knife found: push a flat base along a line, every slice is the base again, and base × height prices prisms and cylinders alike — right or oblique, polygon or disc. Around that one machine the lesson hung everything an examination asks: the unrolled band for surface, the two-Pythagoras machine for the pole in the room, the litre ladder and the wall subtraction for capacity, the ratio laws read off $r^2 h$ and $rh$, and the annulus pushed through a length for pipes. What comes next breaks the pattern on purpose. Lesson 10.3 takes up the pointed family — pyramids and cones — whose slices shrink as the solid rises toward the apex, so the base × height machine overcounts by exactly a factor of three. How that factor is earned, and why it survives every shape of point, is the next lesson’s work; this lesson’s machine will remain the base camp it is checked against.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 10.3 — from docs/research/geo-ch10-wip/part-geo103.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the pointed-solid chapter; seat C of RUN 141)        */
/* ------------------------------------------------------------------ */
const c103 = {
  ink: '#14532d', // primary text — deep violet ink
  mid: '#b45309', // mid amber — axes, shapes, structure
  teal: '#0f766e', // captions, water, secondary structure
  amber: '#d97706', // heights, connectors, key values
  orange: '#ea580c', // slants, ticks, witness values
  red: '#b91c1c', // centres, right angles, the flagged
  green: '#15803d', // verdicts, agreements
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // violet tinted fill
  sep: '#fde68a', // light separators
  faint: '#fbbf24', // faint arcs, grids
  white: '#ffffff',
  paper: '#fffbeb',
}
const f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo103 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo103Txt = (
  x: number, y: number, s: string,
  size = 13, color = c103.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo103Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c103.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo103Dot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo103Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 1.8, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo103Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill: string, fillOp: number, stroke: string, w = 1.8, dash = '',
): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo103RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c103.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo103Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo103Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo103Circ = (cx: number, cy: number, r: number, color = c103.mid, w = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo103Sector = (
  cx: number, cy: number, r: number, m0: number, m1: number,
  fill: string, fillOp: number,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}"/>`
}

/** equal-length tick marks across a segment at (x, y), segment direction ang (deg) */
const geo103Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo103Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 1.8)
  }
  return s
}

/** vertical dimension line with end ticks and a horizontal label */
const geo103DimV = (x: number, yTop: number, yBot: number, label: string, color: string, anchor: 'start' | 'end' = 'end', off = 12, dash = ''): string => {
  const t = 6
  return geo103Line(x, yTop, x, yBot, color, 1.6, dash) +
    geo103Line(x - t, yTop, x + t, yTop, color, 1.6) +
    geo103Line(x - t, yBot, x + t, yBot, color, 1.6) +
    geo103Txt(x + (anchor === 'start' ? off : -off), (yTop + yBot) / 2 + 4, label, 11.5, color, anchor)
}

const geo103Svg = (w: number, h: number, aria: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg"><title>${aria}</title><desc>Lesson 10.3 diagram: ${aria}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g103num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the square pyramid, anatomy of a point             */
/* ------------------------------------------------------------------ */
const geo103Fig1 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE SQUARE PYRAMID — ANATOMY OF A POINT', 13, c103.ink, 'middle', '700'))
  // left: the solid in oblique projection (base 10, height 12, schematic depth)
  const V: [number, number] = [255, 80]
  const A: [number, number] = [135, 390], B: [number, number] = [375, 390], C: [number, number] = [455, 340], D: [number, number] = [215, 340]
  const M: [number, number] = [255, 390] // front side midpoint
  const O: [number, number] = [295, 365] // base centre
  parts.push(geo103Poly([A, B, C, D], c103.panel2, 0.45, 'none', 0))
  parts.push(geo103Line(A[0], A[1], C[0], C[1], c103.faint, 1.4, '3 4'))
  parts.push(geo103Line(B[0], B[1], D[0], D[1], c103.faint, 1.4, '3 4'))
  parts.push(geo103Poly([V, A, B], c103.panel, 0.4, 'none', 0))
  parts.push(geo103Line(V[0], V[1], C[0], C[1], c103.ink, 1.8))
  parts.push(geo103Line(V[0], V[1], D[0], D[1], c103.ink, 1.8))
  parts.push(geo103Poly([A, B, C, D], c103.panel2, 0, c103.ink, 1.8))
  parts.push(geo103Poly([V, A, B], c103.panel, 0, c103.ink, 1.8))
  parts.push(geo103Line(V[0], V[1], O[0], O[1], c103.amber, 1.8, '5 4'))
  parts.push(geo103Line(O[0], O[1], M[0], M[1], c103.amber, 1.8, '5 4'))
  parts.push(geo103Line(V[0], V[1], M[0], M[1], c103.orange, 2))
  parts.push(geo103RA(O[0], O[1], -0.14, -0.99, -0.85, 0.53, 12, c103.amber))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4.5))
  parts.push(geo103Dot(O[0], O[1], c103.amber, 3.5), geo103Dot(M[0], M[1], c103.orange, 3.5))
  parts.push(geo103Txt(V[0] + 14, V[1] + 2, 'V (apex)', 12, c103.red, 'start'))
  parts.push(geo103Txt(255, 410, 'a = 10', 11.5, c103.ink))
  parts.push(geo103Txt(287, 226, 'h = 12', 11.5, c103.amber, 'start'))
  parts.push(geo103Txt(236, 248, 's = 13', 11.5, c103.orange, 'end'))
  parts.push(geo103Txt(305, 362, 'O', 11, c103.amber, 'start'))
  parts.push(geo103Txt(266, 383, 'M', 10.5, c103.orange, 'start'))
  parts.push(geo103Txt(368, 200, 'lateral edge', 10.5, c103.teal, 'start'))
  // right: the hidden right triangle, true to scale (17 px per unit)
  const O2: [number, number] = [490, 390], M2: [number, number] = [575, 390], V2: [number, number] = [490, 186]
  parts.push(geo103Txt(532, 152, 'the face-slant machine', 12, c103.teal, 'middle', '700'))
  parts.push(geo103Line(O2[0], O2[1], V2[0], V2[1], c103.amber, 1.8))
  parts.push(geo103Line(O2[0], O2[1], M2[0], M2[1], c103.amber, 1.8))
  parts.push(geo103Line(V2[0], V2[1], M2[0], M2[1], c103.orange, 2))
  parts.push(geo103RA(O2[0], O2[1], 1, 0, 0, -1, 11, c103.red))
  parts.push(geo103Dot(V2[0], V2[1], c103.red, 4), geo103Dot(M2[0], M2[1], c103.orange, 3.5), geo103Dot(O2[0], O2[1], c103.amber, 3.5))
  parts.push(geo103Txt(532, 410, 'a/2 = 5', 11, c103.amber))
  parts.push(geo103Txt(478, 292, 'h = 12', 11, c103.amber, 'end'))
  parts.push(geo103Txt(540, 282, 's = 13', 11.5, c103.orange, 'start', '700'))
  parts.push(geo103Txt(320, 438, 'the face slant s = 13 ends at a side midpoint — the hidden 5-12-13 inside the pyramid', 11.5, c103.teal))
  parts.push(geo103Txt(320, 456, 'the lateral edge e = √(h² + (a√2/2)²) = √194 ≈ 13.9283883 ends at a corner — never confuse the two', 11.5, c103.ink))
  return geo103Svg(640, 474, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the three-pyramids dissection (edge 6)             */
/* ------------------------------------------------------------------ */
const geo103Fig2 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE THREE-PYRAMIDS DISSECTION — 216 = 72 + 72 + 72', 13, c103.ink, 'middle', '700'))
  const FBL: [number, number] = [160, 438], FBR: [number, number] = [400, 438], FTR: [number, number] = [400, 198], FTL: [number, number] = [160, 198]
  const BBL: [number, number] = [292, 330], BBR: [number, number] = [532, 330], BTR: [number, number] = [532, 92], BTL: [number, number] = [292, 92]
  // the three pyramid bases, tinted
  parts.push(geo103Poly([FBL, FBR, BBR, BBL], c103.teal, 0.13, 'none', 0)) // bottom base
  parts.push(geo103Poly([FBL, FTL, BTL, BBL], c103.panel2, 0.6, 'none', 0)) // left base
  parts.push(geo103Poly([FBL, FBR, FTR, FTL], c103.panel, 0.5, 'none', 0)) // front base
  // hidden cube edges
  parts.push(geo103Line(FBL[0], FBL[1], BBL[0], BBL[1], c103.sep, 1.8, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BBR[0], BBR[1], c103.sep, 1.8, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BTL[0], BTL[1], c103.sep, 1.8, '5 4'))
  // visible cube wireframe
  parts.push(geo103Line(FBL[0], FBL[1], FBR[0], FBR[1], c103.ink, 1.8))
  parts.push(geo103Line(FBR[0], FBR[1], FTR[0], FTR[1], c103.ink, 1.8))
  parts.push(geo103Line(FTR[0], FTR[1], FTL[0], FTL[1], c103.ink, 1.8))
  parts.push(geo103Line(FTL[0], FTL[1], FBL[0], FBL[1], c103.ink, 1.8))
  parts.push(geo103Line(FTL[0], FTL[1], BTL[0], BTL[1], c103.ink, 2))
  parts.push(geo103Line(BTL[0], BTL[1], BTR[0], BTR[1], c103.ink, 2))
  parts.push(geo103Line(BTR[0], BTR[1], FTR[0], FTR[1], c103.ink, 2))
  parts.push(geo103Line(BTR[0], BTR[1], BBR[0], BBR[1], c103.ink, 2))
  parts.push(geo103Line(BBR[0], BBR[1], FBR[0], FBR[1], c103.ink, 2))
  // the pyramid fan from the common apex
  parts.push(geo103Line(BTR[0], BTR[1], FBL[0], FBL[1], c103.red, 2))
  parts.push(geo103Line(BTR[0], BTR[1], FTL[0], FTL[1], c103.amber, 1.7, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], FBR[0], FBR[1], c103.amber, 1.7, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], BBL[0], BBL[1], c103.amber, 1.7, '4 3'))
  parts.push(geo103Dot(BTR[0], BTR[1], c103.red, 5))
  parts.push(geo103Txt(BTR[0] - 6, BTR[1] - 12, 'common apex', 10.5, c103.red, 'end'))
  // the three volumes
  parts.push(geo103Txt(222, 322, 'V = 72', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(226, 266, 'V = 72', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(460, 356, 'V = 72', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(150, 428, 'edge 6', 11, c103.teal, 'end'))
  parts.push(geo103Txt(320, 462, 'each pyramid: square base 36, height 6 — V = (1/3) · 36 · 6 = 72', 12, c103.teal))
  parts.push(geo103Txt(320, 480, 'the cube is tiled EXACTLY: three congruent pyramids,', 11.5, c103.ink))
  parts.push(geo103Txt(320, 496, 'one third each — the special case, proved', 11.5, c103.ink))
  return geo103Svg(640, 504, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — face slant vs edge slant, true to scale            */
/* ------------------------------------------------------------------ */
const geo103Fig3 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'TWO SLANTS, ONE PYRAMID — FACE SLANT 13, EDGE SLANT √194 ≈ 13.9283883', 13, c103.ink, 'middle', '700'))
  // left: the face-slant triangle (5-12-13), 16 px per unit
  const O: [number, number] = [150, 290], M: [number, number] = [230, 290], V: [number, number] = [150, 98]
  parts.push(geo103Poly([O, M, V], c103.panel, 0.4, 'none', 0))
  parts.push(geo103Line(O[0], O[1], V[0], V[1], c103.amber, 1.8))
  parts.push(geo103Line(O[0], O[1], M[0], M[1], c103.amber, 1.8))
  parts.push(geo103Line(V[0], V[1], M[0], M[1], c103.orange, 2))
  parts.push(geo103RA(O[0], O[1], 1, 0, 0, -1, 11, c103.red))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4), geo103Dot(M[0], M[1], c103.orange, 3.5), geo103Dot(O[0], O[1], c103.amber, 3.5))
  parts.push(geo103Txt(190, 312, 'a/2 = 5', 11, c103.amber))
  parts.push(geo103Txt(138, 198, 'h = 12', 11, c103.amber, 'end'))
  parts.push(geo103Txt(200, 190, 's = 13', 11.5, c103.orange, 'start', '700'))
  parts.push(geo103Txt(190, 334, 'the FACE slant: to the side midpoint', 11, c103.teal))
  // right: the edge-slant triangle (12, 5√2, √194), same vertical scale
  const O2: [number, number] = [400, 290], M2: [number, number] = [513, 290], V2: [number, number] = [400, 98]
  parts.push(geo103Poly([O2, M2, V2], c103.panel2, 0.4, 'none', 0))
  parts.push(geo103Line(O2[0], O2[1], V2[0], V2[1], c103.amber, 2, '5 4'))
  parts.push(geo103Line(O2[0], O2[1], M2[0], M2[1], c103.amber, 2, '5 4'))
  parts.push(geo103Line(V2[0], V2[1], M2[0], M2[1], c103.orange, 1.8, '6 4'))
  parts.push(geo103RA(O2[0], O2[1], 1, 0, 0, -1, 11, c103.red))
  parts.push(geo103Dot(V2[0], V2[1], c103.red, 4), geo103Dot(M2[0], M2[1], c103.orange, 3.5), geo103Dot(O2[0], O2[1], c103.amber, 3.5))
  parts.push(geo103Txt(456, 312, 'a√2/2 ≈ 7.0710678', 10.5, c103.amber))
  parts.push(geo103Txt(388, 198, 'h = 12', 11, c103.amber, 'end'))
  parts.push(geo103Txt(468, 182, 'e = √194 ≈ 13.9283883', 11, c103.orange, 'start', '700'))
  parts.push(geo103Txt(456, 334, 'the EDGE slant: to a corner', 11, c103.teal))
  parts.push(geo103Txt(320, 356, 'both triangles stand at the same scale — the exam bait is asking for one while printing the other', 11.5, c103.ink))
  return geo103Svg(640, 370, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the cone: Pythagoras in the elevation (6-8-10)     */
/* ------------------------------------------------------------------ */
const geo103Fig4 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE RIGHT CONE — PYTHAGORAS IN THE ELEVATION (6-8-10)', 13, c103.ink, 'middle', '700'))
  const V: [number, number] = [250, 74], O: [number, number] = [250, 218]
  parts.push(geo103Poly([V, [142, 218], [358, 218]], c103.panel, 0.35, 'none', 0))
  parts.push(geo103Ell(O[0], O[1], 108, 22, c103.white, 0.55, c103.mid, 1.8))
  parts.push(geo103Line(V[0], V[1], 142, 218, c103.ink, 1.8))
  parts.push(geo103Line(V[0], V[1], 358, 218, c103.ink, 1.8))
  parts.push(geo103Arc(250, 218, 108, Math.PI, 2 * Math.PI, c103.sep, 1.6, '4 4'))
  parts.push(geo103Line(V[0], V[1], O[0], O[1], c103.amber, 1.8, '5 4'))
  parts.push(geo103Line(O[0], O[1], 358, 218, c103.amber, 1.8))
  parts.push(geo103RA(250, 218, 0, -1, 1, 0, 11, c103.red))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4.5), geo103Dot(O[0], O[1], c103.amber, 3.5))
  parts.push(geo103Txt(366, 222, 'r = 6', 11.5, c103.amber, 'start'))
  parts.push(geo103Txt(238, 150, 'h = 8', 11.5, c103.amber, 'end'))
  parts.push(geo103Txt(286, 138, 'l = 10', 11.5, c103.orange, 'end', '700'))
  parts.push(geo103Txt(320, 302, 'l² = h² + r², proved: 10² = 8² + 6² — the elevation IS the right triangle', 12, c103.teal))
  parts.push(geo103Txt(320, 322, 'the axis drops perpendicular to the base (the revolution of Lesson 10.1 guarantees it)', 11.5, c103.ink))
  return geo103Svg(640, 342, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the unroll certificate (216° sector, radius 10)    */
/* ------------------------------------------------------------------ */
const geo103Fig5 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE UNROLL CERTIFICATE — THE CURVED SIDE BECOMES A SECTOR', 13, c103.ink, 'middle', '700'))
  const C: [number, number] = [230, 245]
  parts.push(geo103Sector(C[0], C[1], 130, -18, 198, c103.panel, 0.45))
  parts.push(geo103Line(C[0], C[1], C[0] + 130 * Math.cos((-18 * Math.PI) / 180), C[1] - 130 * Math.sin((-18 * Math.PI) / 180), c103.mid, 1.8))
  parts.push(geo103Line(C[0], C[1], C[0] + 130 * Math.cos((198 * Math.PI) / 180), C[1] - 130 * Math.sin((198 * Math.PI) / 180), c103.mid, 1.8))
  parts.push(geo103Arc(C[0], C[1], 130, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.mid, 2))
  parts.push(geo103Arc(C[0], C[1], 42, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.orange, 2))
  parts.push(geo103Dot(C[0], C[1], c103.red, 4.5))
  parts.push(geo103Txt(230, 236, 'apex', 10.5, c103.red, 'middle'))
  parts.push(geo103Txt(230, 178, '216°', 12.5, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(299, 262, 'l = 10', 11.5, c103.mid, 'start', '700'))
  parts.push(geo103Txt(230, 98, 'arc = 2πr = 12π ≈ 37.6991118', 11.5, c103.mid))
  parts.push(geo103Txt(482, 130, 'the certificate', 12, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(482, 154, 'sector area = π · l² · (216/360)', 11.5, c103.ink))
  parts.push(geo103Txt(482, 174, '= π · 100 · 0.6 = 60π', 11.5, c103.ink))
  parts.push(geo103Txt(482, 194, '≈ 188.4955592', 12.5, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(482, 214, '= CSA = π r l ✓', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Circ(490, 330, 72, c103.teal, 1.8))
  parts.push(geo103Line(490, 330, 562, 330, c103.teal, 2))
  parts.push(geo103Txt(534, 326, 'r = 6', 10.5, c103.teal))
  parts.push(geo103Txt(490, 416, 'the base circle: 2π · 6 = 12π', 11, c103.teal))
  parts.push(geo103Txt(320, 442, 'the glue law: sector arc = base circumference — 12π = 12π — and the sector closes onto the cone exactly', 11.5, c103.teal))
  return geo103Svg(640, 458, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the completion machine (frustum 4/2/6)             */
/* ------------------------------------------------------------------ */
const geo103Fig6 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE COMPLETION MACHINE — FINISH THE CONE, SUBTRACT THE TOP', 13, c103.ink, 'middle', '700'))
  const APEX: [number, number] = [280, 230]
  parts.push(geo103Poly([APEX, [250, 318], [310, 318]], c103.panel, 0.35, 'none', 0))
  parts.push(geo103Poly([[220, 408], [340, 408], [310, 318], [250, 318]], c103.panel2, 0.45, 'none', 0))
  parts.push(geo103Line(APEX[0], APEX[1], 220, 408, c103.faint, 1.8, '5 4'))
  parts.push(geo103Line(APEX[0], APEX[1], 340, 408, c103.faint, 1.8, '5 4'))
  parts.push(geo103Line(APEX[0], APEX[1], 250, 318, c103.orange, 1.8, '5 4'))
  parts.push(geo103Line(APEX[0], APEX[1], 310, 318, c103.orange, 1.8, '5 4'))
  parts.push(geo103Line(220, 408, 250, 318, c103.ink, 2))
  parts.push(geo103Line(340, 408, 310, 318, c103.ink, 2))
  parts.push(geo103Ell(280, 408, 60, 12, c103.panel2, 0.5, c103.mid, 1.8))
  parts.push(geo103Ell(280, 318, 30, 7, c103.panel, 0.6, c103.orange, 2))
  parts.push(geo103Line(APEX[0], APEX[1], 280, 408, c103.teal, 1.8, '4 4'))
  parts.push(geo103Line(280, 408, 340, 408, c103.amber, 1.8))
  parts.push(geo103Line(280, 318, 310, 318, c103.amber, 2))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(280, 218, 'apex (completed)', 10.5, c103.red))
  parts.push(geo103Txt(316, 436, 'R = 4', 11.5, c103.amber, 'start'))
  parts.push(geo103Txt(244, 310, 'r = 2', 11, c103.amber, 'end'))
  parts.push(geo103DimV(392, 230, 408, 'H = 12', c103.mid, 'start', 10))
  parts.push(geo103DimV(446, 318, 408, 'h = 6', c103.teal, 'start', 10))
  parts.push(geo103DimV(446, 230, 318, 'H − h = 6', c103.orange, 'start', 10))
  parts.push(geo103Txt(178, 330, 'the cut plane', 10.5, c103.teal))
  parts.push(geo103Txt(178, 344, '(parallel to base)', 10, c103.teal))
  parts.push(geo103Txt(320, 452, 'similar triangles: 2/6 = 4/12 = 1/2 — the small cone is the big cone at exactly half scale', 11.5, c103.teal))
  parts.push(geo103Txt(320, 470, 'H = h · R/(R − r) = 6 · 4/2 = 12, so V = 64π − 8π = 56π ≈ 175.9291886', 12, c103.orange, 'middle', '700'))
  return geo103Svg(640, 484, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the reservoir witness (4/2/6) and its slant        */
/* ------------------------------------------------------------------ */
const geo103Fig7 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE RESERVOIR WITNESS — A FRUSTUM AND ITS HIDDEN SLANT TRIANGLE', 13, c103.ink, 'middle', '700'))
  // frustum, scale 22 px per unit: R=4 (rx 88), r=2 (rx 44), h=6 (132)
  parts.push(geo103Poly([[142, 372], [318, 372], [297.3, 310], [162.7, 310]], c103.teal, 0.35, 'none', 0))
  parts.push(geo103Ell(230, 310, 67.3, 13, c103.teal, 0.4, c103.teal, 1.8))
  parts.push(geo103Ell(230, 372, 88, 18, c103.panel2, 0.45, c103.mid, 1.8))
  parts.push(geo103Line(142, 372, 186, 240, c103.ink, 1.8))
  parts.push(geo103Line(318, 372, 274, 240, c103.ink, 1.8))
  parts.push(geo103Ell(230, 240, 44, 10, c103.panel, 0.55, c103.mid, 2))
  parts.push(geo103Line(230, 240, 230, 372, c103.amber, 1.8, '4 4'))
  parts.push(geo103Txt(230, 350, 'water (level drawn, not full)', 10, c103.teal))
  parts.push(geo103Txt(230, 404, 'R = 4', 11.5, c103.amber))
  parts.push(geo103Txt(230, 222, 'r = 2', 11, c103.amber))
  parts.push(geo103DimV(120, 240, 372, 'h = 6', c103.teal, 'end', 10))
  parts.push(geo103Txt(314, 300, 'l = 2√10 ≈ 6.3245553', 11, c103.orange, 'start', '700'))
  // the slant triangle, true to scale, 20 px per unit
  const O2: [number, number] = [480, 372], M2: [number, number] = [520, 372], V2: [number, number] = [480, 252]
  parts.push(geo103Txt(500, 218, 'the wall\u2019s right triangle', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Line(O2[0], O2[1], V2[0], V2[1], c103.teal, 2))
  parts.push(geo103Line(O2[0], O2[1], M2[0], M2[1], c103.amber, 2))
  parts.push(geo103Line(V2[0], V2[1], M2[0], M2[1], c103.orange, 2))
  parts.push(geo103RA(O2[0], O2[1], 1, 0, 0, -1, 10, c103.red))
  parts.push(geo103Dot(V2[0], V2[1], c103.red, 3.5), geo103Dot(M2[0], M2[1], c103.orange, 3), geo103Dot(O2[0], O2[1], c103.amber, 3))
  parts.push(geo103Txt(468, 316, 'h = 6', 10.5, c103.teal, 'end'))
  parts.push(geo103Txt(500, 392, 'R − r = 2', 10.5, c103.amber))
  parts.push(geo103Txt(528, 300, 'l', 11.5, c103.orange, 'start', '700'))
  parts.push(geo103Txt(320, 420, 'l² = h² + (R − r)² = 36 + 4 = 40, so l = √40 = 2√10 ≈ 6.3245553 — the slant never lies, and never equals the depth', 11.5, c103.teal))
  return geo103Svg(640, 436, aria, parts)
}

/* ------------------------------------------------------------------ */
/* ILLUSTRATION FIGURE 1 — the tent (canvas + air + the honest floor)  */
/* ------------------------------------------------------------------ */
const geo103Ill1 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE TENT — CANVAS AND AIR ON THE 6-8-10 CONE', 13, c103.ink, 'middle', '700'))
  const V: [number, number] = [210, 66], O: [number, number] = [210, 210]
  parts.push(geo103Line(70, 236, 376, 236, c103.ink, 2))
  parts.push(geo103Poly([V, [102, 210], [318, 210]], c103.panel, 0.45, 'none', 0))
  parts.push(geo103Ell(210, 210, 108, 22, c103.white, 0.6, c103.mid, 1.8))
  parts.push(geo103Poly([V, [102, 210], [318, 210]], c103.panel, 0, c103.mid, 1.8))
  parts.push(geo103Poly([V, [186, 210], [234, 210]], c103.white, 0.85, c103.teal, 1.6))
  parts.push(geo103Line(V[0], V[1], O[0], O[1], c103.amber, 2, '5 4'))
  parts.push(geo103Line(O[0], O[1], 318, 210, c103.amber, 1.8))
  parts.push(geo103RA(210, 210, 0, -1, 1, 0, 11, c103.red))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4), geo103Dot(O[0], O[1], c103.amber, 3.5))
  parts.push(geo103Txt(266, 252, 'r = 6', 11, c103.amber))
  parts.push(geo103Txt(192, 142, 'h = 8', 11, c103.amber, 'end'))
  parts.push(geo103Txt(274, 124, 'l = 10', 11, c103.orange, 'start', '700'))
  parts.push(geo103Txt(210, 272, 'canvas = CSA = π r l = 60π ≈ 188.4955592 m²', 11.5, c103.ink))
  parts.push(geo103Txt(210, 292, 'floor = π r² = 36π ≈ 113.0973355 m² (usually not bought)', 11, c103.teal))
  // the air-and-persons panel
  parts.push(`<rect x="428" y="66" width="188" height="196" rx="8" fill="${c103.panel}" stroke="${c103.mid}" stroke-width="1.8"/>`)
  parts.push(geo103Txt(522, 92, 'the air inside', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(522, 116, 'V = 96π', 12, c103.ink, 'middle'))
  parts.push(geo103Txt(522, 136, '≈ 301.5928947 m³', 11.5, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(522, 166, '18 m³ per person:', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(522, 186, '96π / 18 ≈ 16.7551608', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(522, 214, '→ 16 whole persons', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Txt(522, 236, '17 × 18 = 306 > 301.59:', 10, c103.red, 'middle'))
  parts.push(geo103Txt(522, 252, 'the 17th does not fit', 10, c103.red, 'middle'))
  return geo103Svg(640, 320, aria, parts)
}

/* ------------------------------------------------------------------ */
/* ILLUSTRATION FIGURE 2 — the drinking glass (98π/3 certified)        */
/* ------------------------------------------------------------------ */
const geo103Ill2 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE DRINKING GLASS — THE DIRECT FORMULA, CERTIFIED', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Poly([[192, 90], [288, 90], [264, 308], [216, 308]], c103.panel2, 0.5, 'none', 0))
  parts.push(geo103Ell(240, 90, 48, 10, c103.white, 0.6, c103.mid, 1.8))
  parts.push(geo103Ell(240, 308, 24, 8, c103.panel2, 0.6, c103.mid, 2))
  parts.push(geo103Line(192, 90, 216, 308, c103.ink, 1.8))
  parts.push(geo103Line(288, 90, 264, 308, c103.ink, 1.8))
  parts.push(geo103DimV(150, 90, 308, 'h = 14', c103.teal, 'end', 10))
  parts.push(geo103Txt(240, 68, 'R = 2 (the rim)', 11, c103.amber, 'middle'))
  parts.push(geo103Txt(240, 332, 'r = 1 (the base)', 11, c103.amber, 'middle'))
  // the certificate panel
  parts.push(`<rect x="408" y="60" width="204" height="230" rx="8" fill="${c103.paper}" stroke="${c103.sep}" stroke-width="1.6"/>`)
  parts.push(geo103Txt(510, 88, 'the direct machine', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(510, 112, 'V = π·14/3·(4 + 1 + 2)', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 132, '= 98π/3 ≈ 102.6253600 ml', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(510, 166, 'the completion check', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(510, 190, 'H = 14·2/1 = 28', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 210, 'big: 112π/3 ≈ 117.2861257', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 230, 'small: 14π/3 ≈ 14.6607657', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 258, 'difference = 98π/3 ✓', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Txt(320, 360, 'a tall slim glass: 98π/3 ≈ 102.6253600 ml', 11.5, c103.teal))
  parts.push(geo103Txt(320, 377, 'just over the classic 100 ml shot,', 11.5, c103.teal))
  parts.push(geo103Txt(320, 394, 'priced by one formula and certified by another', 11.5, c103.teal))
  return geo103Svg(640, 402, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the dissection at edge 12                      */
/* ------------------------------------------------------------------ */
const geo103Sol1 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — THE DISSECTION AT EDGE 12', 13, c103.ink, 'middle', '700'))
  const FBL: [number, number] = [150, 444], FBR: [number, number] = [414, 444], FTR: [number, number] = [414, 180], FTL: [number, number] = [150, 180]
  const BBL: [number, number] = [294, 324], BBR: [number, number] = [558, 324], BTR: [number, number] = [558, 60], BTL: [number, number] = [294, 60]
  parts.push(geo103Poly([FBL, FBR, BBR, BBL], c103.teal, 0.12, 'none', 0))
  parts.push(geo103Poly([FBL, FTL, BTL, BBL], c103.panel2, 0.55, 'none', 0))
  parts.push(geo103Poly([FBL, FBR, FTR, FTL], c103.panel, 0.45, 'none', 0))
  parts.push(geo103Line(FBL[0], FBL[1], BBL[0], BBL[1], c103.sep, 1.6, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BBR[0], BBR[1], c103.sep, 1.6, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BTL[0], BTL[1], c103.sep, 1.6, '5 4'))
  parts.push(geo103Line(FBL[0], FBL[1], FBR[0], FBR[1], c103.ink, 2))
  parts.push(geo103Line(FBR[0], FBR[1], FTR[0], FTR[1], c103.ink, 2))
  parts.push(geo103Line(FTR[0], FTR[1], FTL[0], FTL[1], c103.ink, 2))
  parts.push(geo103Line(FTL[0], FTL[1], FBL[0], FBL[1], c103.ink, 2))
  parts.push(geo103Line(FTL[0], FTL[1], BTL[0], BTL[1], c103.ink, 1.8))
  parts.push(geo103Line(BTL[0], BTL[1], BTR[0], BTR[1], c103.ink, 1.8))
  parts.push(geo103Line(BTR[0], BTR[1], FTR[0], FTR[1], c103.ink, 1.8))
  parts.push(geo103Line(BTR[0], BTR[1], BBR[0], BBR[1], c103.ink, 1.8))
  parts.push(geo103Line(BBR[0], BBR[1], FBR[0], FBR[1], c103.ink, 1.8))
  parts.push(geo103Line(BTR[0], BTR[1], FBL[0], FBL[1], c103.red, 2))
  parts.push(geo103Line(BTR[0], BTR[1], FTL[0], FTL[1], c103.amber, 1.6, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], FBR[0], FBR[1], c103.amber, 1.6, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], BBL[0], BBL[1], c103.amber, 1.6, '4 3'))
  parts.push(geo103Dot(BTR[0], BTR[1], c103.red, 5))
  parts.push(geo103Txt(548, 48, 'common apex', 10.5, c103.red, 'end'))
  parts.push(geo103Txt(222, 312, 'V = 576', 12.5, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(212, 258, 'V = 576', 12.5, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(480, 356, 'V = 576', 12.5, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(282, 484, 'edge 12', 10.5, c103.teal))
  parts.push(geo103Txt(320, 466, '12³ = 1728 = 576 + 576 + 576 — each pyramid: ⅓ · 144 · 12 = 576', 12, c103.teal))
  return geo103Svg(640, 494, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the unroll, solved (216° sector)               */
/* ------------------------------------------------------------------ */
const geo103Sol2 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — THE UNROLL AT r = 6, l = 10', 13, c103.ink, 'middle', '700'))
  const C: [number, number] = [240, 230]
  parts.push(geo103Sector(C[0], C[1], 122, -18, 198, c103.panel, 0.45))
  parts.push(geo103Line(C[0], C[1], C[0] + 122 * Math.cos((-18 * Math.PI) / 180), C[1] - 122 * Math.sin((-18 * Math.PI) / 180), c103.mid, 1.8))
  parts.push(geo103Line(C[0], C[1], C[0] + 122 * Math.cos((198 * Math.PI) / 180), C[1] - 122 * Math.sin((198 * Math.PI) / 180), c103.mid, 1.8))
  parts.push(geo103Arc(C[0], C[1], 122, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.mid, 1.8))
  parts.push(geo103Arc(C[0], C[1], 40, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.orange, 2))
  parts.push(geo103Dot(C[0], C[1], c103.red, 4.5))
  parts.push(geo103Txt(240, 221, 'apex', 10, c103.red, 'middle'))
  parts.push(geo103Txt(240, 172, 'θ = 216°', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(306, 246, 'l = 10', 11, c103.mid, 'start', '700'))
  parts.push(geo103Txt(240, 92, 'arc = 2π·6 = 12π ≈ 37.6991118', 11, c103.mid))
  parts.push(geo103Txt(500, 118, 'θ = (r/l) · 360°', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 140, '= (6/10) · 360° = 216°', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 178, 'area = π · 100 · 0.6', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 198, '= 60π ≈ 188.4955592', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(500, 218, '= CSA ✓', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Txt(320, 402, 'the glue law closes it: arc = base circumference, 12π = 12π — roll it back and the sector IS the cone', 11.5, c103.teal))
  return geo103Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the slice machine returns: water in the cone       */
/* ------------------------------------------------------------------ */
const geo103Fig8 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE SLICE MACHINE RETURNS — WATER IN THE INVERTED CONE', 13, c103.ink, 'middle', '700'))
  const APEX: [number, number] = [240, 408]
  parts.push(geo103Poly([APEX, [144, 216], [336, 216]], c103.panel, 0.35, 'none', 0))
  parts.push(geo103Ell(240, 216, 96, 20, c103.white, 0.55, c103.mid, 1.8))
  parts.push(geo103Line(APEX[0], APEX[1], 144, 216, c103.ink, 1.8))
  parts.push(geo103Line(APEX[0], APEX[1], 336, 216, c103.ink, 1.8))
  parts.push(`<path d="M 240 408 L 208 344 A 32 7 0 0 1 272 344 Z" fill="${c103.teal}" fill-opacity="0.45"/>`)
  parts.push(geo103Ell(240, 344, 32, 7, c103.teal, 0.5, c103.teal, 1.8))
  parts.push(geo103Line(240, 344, 272, 344, c103.amber, 1.8))
  parts.push(geo103Line(240, 216, 336, 216, c103.amber, 1.8))
  parts.push(geo103Line(240, 216, 240, 408, c103.teal, 1.6, '4 4'))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(240, 426, 'apex', 10.5, c103.red))
  parts.push(geo103Txt(290, 212, 'r = 6', 11.5, c103.amber))
  parts.push(geo103Txt(230, 300, 'h = 12', 11.5, c103.teal, 'end'))
  parts.push(geo103Txt(282, 330, 'r_w = 2', 11, c103.amber, 'start', '700'))
  parts.push(geo103DimV(300, 344, 408, 'depth 4', c103.teal, 'start', 10))
  parts.push(geo103DimV(372, 216, 408, 'h = 12', c103.mid, 'start', 10))
  parts.push(geo103Txt(480, 130, 'similar triangles:', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(480, 152, 'r_w / 4 = 6 / 12', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(480, 174, 'r_w = 2', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(480, 212, 'V_water = π · 2² · 4/3', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(480, 232, '= 16π/3 ≈ 16.7551608', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(480, 260, '(4/12)³ = 1/27 of the cone', 11, c103.teal, 'middle'))
  parts.push(geo103Txt(320, 438, 'depth 4 of height 12: the water cone is the whole cone at scale 1/3 — radius 2, volume 16π/3 ≈ 16.7551608', 11.5, c103.teal))
  return geo103Svg(640, 454, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the frustum 6/3/4 by completion                */
/* ------------------------------------------------------------------ */
const geo103Sol3 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — THE FRUSTUM R = 6, r = 3, h = 4 BY COMPLETION', 12.5, c103.ink, 'middle', '700'))
  // true to scale at 26 px per unit: base centre (230, 410), H = 8 → apex (230, 202), h = 4 → rim (230, 306)
  const APEX: [number, number] = [230, 202]
  parts.push(geo103Poly([[74, 410], [386, 410], [308, 306], [152, 306]], c103.panel2, 0.5, 'none', 0))
  parts.push(geo103Ell(230, 410, 156, 26, c103.white, 0.6, c103.mid, 1.8))
  parts.push(geo103Ell(230, 306, 78, 13, c103.panel, 0.5, c103.ink, 1.8))
  parts.push(geo103Line(230, 202, 74, 410, c103.amber, 2, '6 4'))
  parts.push(geo103Line(230, 202, 386, 410, c103.amber, 2, '6 4'))
  parts.push(geo103Line(230, 202, 152, 306, c103.orange, 1.8, '4 3'))
  parts.push(geo103Line(230, 202, 308, 306, c103.orange, 1.8, '4 3'))
  parts.push(geo103Line(74, 410, 152, 306, c103.ink, 1.8))
  parts.push(geo103Line(386, 410, 308, 306, c103.ink, 1.8))
  parts.push(geo103Line(230, 410, 230, 202, c103.teal, 1.6, '4 4'))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(244, 196, 'shared apex', 10, c103.red, 'start'))
  parts.push(geo103Txt(250, 402, 'R = 6', 11, c103.mid, 'middle'))
  parts.push(geo103Txt(318, 302, 'r = 3', 11, c103.ink, 'start'))
  parts.push(geo103DimV(60, 306, 410, 'h = 4', c103.ink, 'start', 6))
  parts.push(geo103DimV(408, 202, 410, 'H = 8', c103.amber, 'start', 6))
  parts.push(geo103Txt(200, 260, 'H − h = 4', 10, c103.orange, 'end'))
  parts.push(geo103Txt(486, 96, 'completion:', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(486, 118, 'H = h·R/(R − r) = 4·6/3 = 8', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 152, 'big cone ⅓π·36·8', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 172, '= 96π ≈ 301.5928947', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 206, 'small cone ⅓π·9·4', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 226, '= 12π ≈ 37.6991118', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 260, '96π − 12π = 84π', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(486, 282, '≈ 263.8937829 ✓', 12, c103.green, 'middle', '700'))
  parts.push(geo103Txt(486, 312, 'l = √(4² + 3²) = 5', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 332, 'CSA = π·9·5 = 45π ≈ 141.3716694', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 352, 'TSA = 45π + 36π + 9π = 90π', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(320, 462, 'the dashed completion cone carries the rim on its sides:', 11, c103.teal))
  parts.push(geo103Txt(320, 478, 'the similarity ratio 3/6 = 4/8 = 1/2 is the picture, and the algebra agrees', 11, c103.teal))
  return geo103Svg(640, 486, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — water at depth 6 in the inverted cone          */
/* ------------------------------------------------------------------ */
const geo103Sol4 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — WATER AT DEPTH 6, CONE r = 6, h = 12', 12.5, c103.ink, 'middle', '700'))
  // true to scale at 22 px per unit: apex (240, 420), rim y = 420 − 12·22 = 156 half-width 132, water y = 288 half-width 66
  const APEX: [number, number] = [240, 420]
  parts.push(geo103Poly([APEX, [108, 156], [372, 156]], c103.panel, 0.3, 'none', 0))
  parts.push(`<path d="M 240 420 L 174 288 A 66 12 0 0 1 306 288 Z" fill="${c103.teal}" fill-opacity="0.45"/>`)
  parts.push(geo103Ell(240, 288, 66, 12, c103.teal, 0.55, c103.teal, 2))
  parts.push(geo103Ell(240, 156, 132, 24, c103.white, 0.55, c103.mid, 1.8))
  parts.push(geo103Line(240, 420, 108, 156, c103.ink, 1.8))
  parts.push(geo103Line(240, 420, 372, 156, c103.ink, 1.8))
  parts.push(geo103Line(240, 288, 306, 288, c103.amber, 1.8))
  parts.push(geo103Line(240, 156, 372, 156, c103.amber, 1.8))
  parts.push(geo103Line(240, 156, 240, 420, c103.teal, 1.6, '4 4'))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(240, 438, 'apex', 10.5, c103.red))
  parts.push(geo103Txt(318, 196, 'r = 6', 11.5, c103.amber, 'start'))
  parts.push(geo103Txt(310, 284, 'r_w = 3', 11.5, c103.amber, 'start', '700'))
  parts.push(geo103DimV(390, 156, 420, 'h = 12', c103.mid, 'start', 8))
  parts.push(geo103DimV(330, 288, 420, 'depth 6', c103.teal, 'start', 8))
  parts.push(geo103Txt(500, 108, 'similar triangles:', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(500, 130, 'r_w / 6 = 6 / 12', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 152, 'r_w = 3', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(500, 190, 'V = ⅓π·3²·6 = 18π', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 210, '≈ 56.5486678', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(500, 246, '(6/12)³ = 1/8 of 144π', 11.5, c103.teal, 'middle'))
  parts.push(geo103Txt(500, 266, '= 18π ✓', 12, c103.green, 'middle', '700'))
  parts.push(geo103Txt(500, 304, 'empty frustum:', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 324, '144π − 18π = 126π', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 344, '≈ 395.8406744 ✓', 12, c103.green, 'middle', '700'))
  parts.push(geo103Txt(320, 462, 'depth 6 of height 12: the water cone is the whole cone at scale 1/2 — radius 3, volume 18π ≈ 56.5486678', 11.5, c103.teal))
  return geo103Svg(640, 478, aria, parts)
}

/* -- FIGURE APPEND (figure builders land above this line) -- */

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo103: Lesson = {
  id: 'geo-pyramids-cones-and-frustums',
  number: '10.3',
  title: 'Pyramids, Cones and Frustums',
  concepts: ['pyramid', 'cone', 'slant height', 'unrolled sector', 'frustum', 'similar-triangle completion', 'three-pyramids dissection'],
  objectives: [
    'Dissect a cube into three congruent square-base pyramids and verify each carries exactly one third of the volume — edge 6: 216 into 72, 72, 72 — and state honestly what the general one-third law still owes to calculus',
    'Run the pyramid census at base 10, height 12: V = ⅓·100·12 = 400, the face slant 13 through the hidden 5-12-13 triangle, LSA = 260 and TSA = 360, with the face-slant versus edge-slant distinction owned (e = √194 ≈ 13.9283883, never used for LSA)',
    'Prove l² = h² + r² for the right cone from the elevation triangle, and derive CSA = πrl by the unroll: sector radius l = 10, sector angle (r/l)·360° = 216°, sector area 60π ≈ 188.4955592 = CSA — the certificate checked both ways',
    'Price the frustum twice — by completion (similar triangles force H = 12, then 64π − 8π = 56π) and by the direct formula πh/3·(R² + r² + Rr) — and DERIVE the direct formula from the completion algebra via the difference of cubes',
    'Work the aptitude register: the tent (canvas 60π ≈ 188.4955592 m², air 96π ≈ 301.5928947 m³, the honest 16-person floor), the reservoir witness (4/2/6), the drinking glass (98π/3 ≈ 102.6253600 ml), and the water-level slice machine returning from Lesson 10.1',
    'State and verify the cone ratio laws — V ∝ h at equal radii, V ∝ r² at equal heights, r ∝ 1/√h at equal volume — with the 24π witness (r = 6, h = 2 versus r = 3, h = 8), and sit every exam costume of the family in its machine',
  ],
  prerequisites: ['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the pointed family                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The pointed family: solids that come to a point' },
    {
      kind: 'para',
      text: 'Lesson 10.2 left you with the uniform family: prisms and cylinders, solids that keep the same cross-section from floor to ceiling so that the volume machine stays a plain multiplication, base area times height. This lesson opens the other family — the pointed solids. A pyramid takes a polygon base and tapers it, triangular face by triangular face, to a single point called the apex. A cone takes a circular base and tapers it, along a smooth curved side, to the same kind of apex. The base survives the journey; the top does not: instead of a second copy of the base, the solid collapses to a point (or, for wedges and roofs, to an edge). Everything that made 10.2 easy is now gone — the cross-section SHRINKS with height — and everything interesting in this chapter lives in exactly how it shrinks.',
    },
    {
      kind: 'para',
      text: 'The vocabulary is the prism family\u2019s, pointed. A pyramid is named by its base: a square pyramid has a square base with four triangular faces, a hexagonal pyramid a hexagonal base with six. The apex is the common meeting point of the faces. A right circular cone is its round sibling: a circular base, an apex directly above the base centre, and a curved side unrolled flat like the sector you studied when circles were cut open. In both, the HEIGHT h is the perpendicular distance from the apex down to the base plane — not the length of any slanted edge — and this is the same base-versus-height discipline Lesson 9.1 taught for triangles, now wearing three dimensions. We work with right solids throughout (apex over the base centre), exactly as 10.2 worked with right prisms and cylinders.',
    },
    {
      kind: 'para',
      text: 'And here is the headline, the fact this whole chapter is built to earn: every pyramid holds exactly ONE THIRD of the prism that shares its base and height, and every cone holds exactly one third of its cylinder. Not approximately one third — exactly, and the fraction does not care what the base shape is. Square base, triangular base, circle, it matters not: V = ⅓ · (base area) · h. This is the deepest fact of the chapter, deeper than any surface-area recipe, and we will treat it with the respect deep facts deserve: a real proof in the special case (Section 2\u2019s dissection), a numerically verified experiment everywhere else, and an honest flag about who owns the fully general proof (Integral Calculus — we will not pretend otherwise).',
    },
    {
      kind: 'figure',
      caption: 'The square pyramid\u2019s anatomy: on the left, the solid with its apex V, its height h = 12 dropping to the base centre O, its apothem OM = 5 running to the side midpoint M, and the face slant s = 13 rising from M back to the apex; on the right, the hidden right triangle pulled out of the solid at true scale — legs 5 and 12, hypotenuse 13, the 5-12-13 triple living inside an ordinary pyramid.',
      svg: geo103Fig1('The square pyramid anatomy: on the left an oblique drawing of the pyramid with apex V, dashed amber height and apothem meeting at the base centre, solid orange face slant to the side midpoint, base edge labelled a = 10; on the right the extracted right triangle with legs a/2 = 5 and h = 12 and hypotenuse s = 13, right angle marked; a footnote distinguishes the lateral edge 13.9283883.'),
    },
    {
      kind: 'para',
      text: 'One distinction before the machines, because every exam in this territory hunts for it. A pyramid (or cone) has THREE lengths that all lean: the height h, straight down the axis; the SLANT height, along a face from apex to the midpoint of a base side (for the cone, along the curved side); and the lateral EDGE, from apex to a base CORNER. These are different numbers with different formulas, and Figure F3 will show them side by side at true scale. The route from here: Section 2 proves the one-third law in its special case with the three-pyramids dissection. Section 3 runs the full pyramid census — volume, slant, surface areas. Section 4 does the cone, where the unrolled sector converts the curved side into an ordinary sector you can price. Section 5 builds the frustum by completing the cut-away cone. Section 6 works the aptitude register — tents, reservoirs, glasses. Section 7 brings the slice machine of Lesson 10.1 back for water levels, and Sections 8 and 9 drill and card everything.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the three-pyramids dissection                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The three-pyramids dissection: the one-third law, proved in the special case' },
    {
      kind: 'para',
      text: 'Take the friendliest possible pyramid question: how much of a cube does a pyramid eat? More precisely — take a cube of edge 6, so its volume is 6 × 6 × 6 = 216, and cut it with three planes into pyramids. The recipe: pick a main diagonal of the cube, the long diagonal that runs from one corner clean through the centre to the opposite corner. The three square FACES that meet at the starting corner become the bases of three pyramids; the far end of the diagonal becomes their COMMON apex. Every face of the cube belongs to exactly one of the three pyramids, every pyramid has a square base of 6 × 6 = 36 and a height of 6, and between them the three pyramids account for the whole cube. Figure F2 draws the cut: three tinted bases, one red apex, and the main diagonal as the spine of the dissection.',
    },
    {
      kind: 'figure',
      caption: 'The three-pyramids dissection of the edge-6 cube: the front, left and bottom faces (tinted) are the three square bases; the opposite corner of the main diagonal (red) is the common apex; the amber dashed lines are the interior pyramid edges, and the red spine is the main diagonal itself. Each pyramid claims exactly one third of the 216: volume 72 apiece.',
      svg: geo103Fig2('A cube of edge 6 in oblique projection dissected into three square-base pyramids sharing the main diagonal as a red spine: front, left and bottom faces tinted as the three bases, dashed amber edges running to the common apex at the far corner, each region labelled V = 72, with the caption 216 = 72 + 72 + 72.'),
    },
    {
      kind: 'derivation',
      title: 'Why the three pyramids tile the cube exactly',
      statement: 'Claim: a cube of edge 6 splits into exactly three congruent square-base pyramids of volume 72 each — so each carries precisely one third of 216, and for the special case where the pyramid\u2019s height equals the prism\u2019s height, V = ⅓ · (base area) · h is proved outright.',
      steps: [
        {
          label: 'The three pyramids, named',
          formula: '\\text{bases: front, left, bottom faces} \\quad \\text{apex: the far corner}',
          explanation: 'Pyr-front has the front face (6 × 6 = 36) as base and the far corner as apex; Pyr-left and Pyr-bottom are built the same way on the left and bottom faces. All three share the far corner, and each contains the main diagonal from the shared corner to the apex as an edge.',
        },
        {
          label: 'They tile: every point belongs to exactly one',
          formula: 'z \\le \\min(x, y), \\;\\; y \\le \\min(x, z), \\;\\; x \\le \\min(y, z)',
          explanation: 'Run coordinates along the cube\u2019s three edges from the shared corner. A point sits in Pyr-bottom exactly when its height coordinate z is no larger than its other two coordinates — the bottom-base pyramid is the set of points "closest to the floor". Likewise for the other two. Every point of the cube has SOME coordinate that is the smallest, so every point lands in exactly one pyramid; the ties (two coordinates equal) are the shared wall faces, which have area but no volume. Nothing is double-counted, nothing is missed.',
        },
        {
          label: 'They are congruent',
          formula: '\\text{rotation by } 120^{\\circ} \\text{ about the main diagonal}',
          explanation: 'Spin the cube one third of a turn about the main diagonal: the front face rotates onto the bottom face, the bottom onto the left, the left onto the front — and each pyramid rotates exactly onto the next. Congruent solids have equal volumes (the same principle that priced Cavalieri\u2019s equal slices in Lesson 10.1), so the three volumes are equal.',
        },
        {
          label: 'Read the one-third law off the tiling',
          formula: '3V = 216 = 36 \\times 6 \\;\\Rightarrow\\; V = \\tfrac{1}{3} \\cdot 36 \\cdot 6 = 72',
          explanation: 'The three equal volumes sum to the cube: 3V = 216, so V = 72. But notice what else is true: base area times height, 36 × 6, is itself 216 — the pyramid\u2019s base and height are exactly the cube\u2019s face and edge. So V = ⅓ · (base area) · h, with the one-third now PROVED rather than announced. Each pyramid is priced honestly: ⅓ · 36 · 6 = 72.',
        },
      ],
      result: 'Each pyramid: base 36, height 6, volume 72 = ⅓ · 36 · 6 — and 72 + 72 + 72 = 216. The one-third law holds in the special case (square base, height equal to the prism\u2019s), proved by tiling and congruence alone.',
    },
    {
      kind: 'table',
      caption: 'The dissection experiment, run and re-run: every row is recomputed by the harness before the prose ships. The final row is the general edge-b cube — the same argument word for word.',
      head: ['the cube', 'the three pyramids', 'each pyramid', 'the check'],
      rows: [
        ['edge 6: 6³ = 216', 'congruent, base 36, height 6', '⅓ · 36 · 6 = 72', '72 + 72 + 72 = 216 ✓'],
        ['edge 9: 9³ = 729', 'congruent, base 81, height 9', '⅓ · 81 · 9 = 243', '243 × 3 = 729 ✓'],
        ['edge 12: 12³ = 1728', 'congruent, base 144, height 12', '⅓ · 144 · 12 = 576', '576 × 3 = 1728 ✓'],
        ['edge b: b³', 'congruent, base b², height b', 'b³/3', '3 · b³/3 = b³ ✓'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest flag: what the dissection does NOT prove',
      text: 'The dissection nails the special case — square base, apex at a corner, pyramid height equal to the prism height. The GENERAL one-third law claims more: any polygonal base, apex anywhere above it at perpendicular height h, one third of the prism with the same base and height. That general statement is true, but its proof needs the calculus idea of summing infinitely many shrinking slices — Lesson 10.1\u2019s slice machine (cross-sections shrink as the square of the distance from the apex) finished by Integral Calculus. This book\u2019s position is deliberate: we PROVE the special case by dissection, we VERIFY the general law numerically on every witness in this lesson (the harness recomputes each one before the prose is allowed to stand), and we flag the general proof as owed to calculus. We do not fake the general argument, and you should not either — knowing exactly which part is proved, which is verified, and which is borrowed is what separates a theorem from a slogan.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the pyramid census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The pyramid census: base 10, height 12, every number earned' },
    {
      kind: 'para',
      text: 'Now the machines, run on a single witness pyramid so every number shares one figure: a square pyramid with base side a = 10 and height h = 12. The volume is immediate from the one-third law: the circumscribing prism would hold 100 × 12 = 1200 cubic units, so the pyramid holds ⅓ · 100 · 12 = 400. Volume was the easy part. The interesting question is the SURFACE — the four triangular faces — and for that we need the height of each face triangle, which is a new length: the slant height. The face is an isosceles triangle of base 10, and its own height runs from the apex V down to the midpoint M of a base side. That length, called s, is not the pyramid\u2019s height and not its edge; it hides a right triangle inside the solid, and pulling that triangle out is the whole trick.',
    },
    {
      kind: 'figure',
      caption: 'The census pyramid\u2019s two slants at true scale: left, the face-slant triangle (legs a/2 = 5 and h = 12, hypotenuse s = 13 — the 5-12-13 triple); right, the edge-slant triangle (legs a√2/2 ≈ 7.0710678 and h = 12, hypotenuse e = √194 ≈ 13.9283883), drawn dashed because it plays no role in the surface areas. Same vertical scale, genuinely different hypotenuses.',
      svg: geo103Fig3('Two right triangles at the same scale from a square pyramid: the solid amber one with legs 5 and 12 and hypotenuse 13 (the face slant to the side midpoint), and the dashed one with legs 7.0710678 and 12 and hypotenuse 13.9283883 (the edge slant to a corner), with a note that exams hunt for the confusion.'),
    },
    {
      kind: 'derivation',
      title: 'The slant machine: s² = h² + (a/2)²',
      statement: 'Claim: in a regular pyramid with square base of side a and height h, the face slant satisfies s² = h² + (a/2)² — and at a = 10, h = 12 the hidden right triangle is exactly 5-12-13, so s = 13.',
      steps: [
        {
          label: 'Locate the two legs inside the solid',
          formula: 'OM = \\tfrac{a}{2} = 5, \\qquad OV = h = 12',
          explanation: 'Let O be the centre of the square base and M the midpoint of the front side. The segment OM is the apothem of the square — half the side, 5 — and it meets the side at a right angle (the perpendicular from the centre of a square to its side bisects that side). The segment OV is the pyramid\u2019s height, 12, perpendicular to the whole base plane by the meaning of height.',
        },
        {
          label: 'The right angle is earned, not drawn',
          formula: 'OV \\perp OM \\Rightarrow \\triangle VOM \\text{ right at } O',
          explanation: 'A line perpendicular to a plane is perpendicular to EVERY line in that plane through the foot — the same three-dimensional right angle we certified for cylinders in 10.2. Since OV is perpendicular to the base plane and OM lies in it, the triangle VOM is genuinely right-angled at O, in the solid, not just in the drawing.',
        },
        {
          label: 'Pythagoras finishes it',
          formula: 's^2 = 12^2 + 5^2 = 169 \\Rightarrow s = 13',
          explanation: 'The face slant VM is the hypotenuse: s² = 144 + 25 = 169, so s = 13 — the 5-12-13 triple, hiding inside an ordinary pyramid. This is not numerology: the triple appears because half-the-base 5 and the height 12 were chosen to complete it, exactly as 6-8-10 will appear in the cone census.',
        },
        {
          label: 'Surface areas, all four faces at once',
          formula: '\\text{LSA} = 4 \\cdot \\tfrac{1}{2} \\cdot 10 \\cdot 13 = 260, \\quad \\text{TSA} = 260 + 100 = 360',
          explanation: 'Each of the four triangular faces has base 10 and height s = 13 (the face slant is the face\u2019s own height — that is its whole job), so each face has area ½ · 10 · 13 = 65 and the lateral surface area is 4 × 65 = 260. Adding the square base, 100, gives the total surface area 360. Both numbers will be recomputed by the harness before this paragraph is allowed to ship.',
        },
      ],
      result: 's = 13 (the hidden 5-12-13), LSA = 260, TSA = 360, V = 400 — the full census of the base-10, height-12 pyramid, every number a consequence of one right triangle.',
    },
    {
      kind: 'table',
      caption: 'The census card for the witness pyramid (a = 10, h = 12): five quantities, five machines, one hidden 5-12-13 triple. The last row is the distinction Figure F3 draws — a different triangle, not a different face.',
      head: ['quantity', 'the machine', 'the value'],
      rows: [
        ['volume V', '⅓ · base area · h = ⅓ · 100 · 12', '400'],
        ['face slant s', '√(h² + (a/2)²) = √(144 + 25)', '13 (5-12-13)'],
        ['lateral surface area', '½ · perimeter · s = ½ · 40 · 13', '260'],
        ['total surface area', 'LSA + base = 260 + 100', '360'],
        ['lateral edge e (for contrast)', '√(h² + (a√2/2)²) = √(144 + 50) = √194', '≈ 13.9283883'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 's versus e — the classic pyramid trap',
      text: 'Lateral surface area needs the FACE slant s, the perpendicular from apex to side midpoint — never the lateral edge e. Run the trap deliberately: ½ · perimeter · e = ½ · 40 · 13.9283883 = 278.5677655, which overshoots the true LSA of 260 by 18.5677655. The error is not small, and it is not random — it comes from pricing four slanted triangles with the wrong height. The geometry is the tell: s ends at a side midpoint (where the face\u2019s own altitude must land), e ends at a corner. When an exam prints a pyramid with a base side and an edge length but no slant, it is testing whether you can build the right triangle yourself — Figure F3 is that test, answered.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the cone                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The cone: Pythagoras proved, and the curved side unrolled' },
    {
      kind: 'para',
      text: 'The right circular cone is the pointed family\u2019s round citizen — a solid of revolution, born when Lesson 10.1 spun a right triangle about one of its legs. That birth certificate settles its geometry before we compute anything: the axis drops PERPENDICULAR to the base (it was the spin axis), every point of the rim is the same distance r from the centre, and one look at the elevation — the flat triangle you see when you slice the cone through its axis — shows the whole slant story at once. The elevation of our witness cone is an isosceles triangle with apex angle at the top, base 2r = 12, and two equal sides running from apex to rim. Cut that elevation in half with the axis and you are looking at a genuine right triangle: one leg is the height h = 8, one leg is the radius r = 6, and the hypotenuse is the slant height l, the distance from apex to rim along the curved side.',
    },
    {
      kind: 'figure',
      caption: 'The cone\u2019s elevation at true scale (r = 6, h = 8, l = 10): the dashed amber axis drops perpendicular to the base, the solid amber radius runs to the rim, and the right angle at the base centre is marked. The slant l is the elevation triangle\u2019s hypotenuse — Pythagoras in the solid, not borrowed from a formula sheet.',
      svg: geo103Fig4('The elevation of a right cone with apex at top, dashed axis of height 8, base radius 6 to the rim, slant 10 marked on the right side, right angle marked at the base centre, and the verdict 10 squared equals 8 squared plus 6 squared.'),
    },
    {
      kind: 'derivation',
      title: 'l² = h² + r², proved — not borrowed',
      statement: 'Claim: for a right circular cone of height h and base radius r, the slant height satisfies l² = h² + r²; at r = 6, h = 8 the slant is exactly 10 (the 6-8-10 triple).',
      steps: [
        {
          label: 'The right angle is structural',
          formula: '\\text{axis} \\perp \\text{base plane}',
          explanation: 'A right cone is the revolution of a right triangle about its height leg (Lesson 10.1\u2019s generating-curve story). Revolution guarantees the axis meets the base plane at a right angle, and the radius drawn at the foot of the axis lies IN the base plane — so axis and radius are perpendicular in the solid.',
        },
        {
          label: 'Name the triangle',
          formula: '\\text{legs } h = 8, r = 6; \\quad \\text{hypotenuse } l',
          explanation: 'Take the apex V, the base centre O, and a rim point R. The triangle VOR is right-angled at O: leg VO is the height 8, leg OR is the radius 6, and VR is the slant l — the same segment the curved side slides along.',
        },
        {
          label: 'Pythagoras, the earned theorem',
          formula: 'l^2 = h^2 + r^2 = 64 + 36 = 100 \\Rightarrow l = 10',
          explanation: 'The Pythagorean theorem was proved in its own lesson; here it is applied inside a solid. The hypotenuse 10 is the slant — and the 6-8-10 triple returns, the same triple that priced the lateral surface of pyramids, now wearing round clothes.',
        },
        {
          label: 'Why this matters beyond the witness',
          formula: 'l = \\sqrt{h^2 + r^2}',
          explanation: 'Every slant question about a cone reduces to this triangle. Given any two of r, h, l, the third follows — and the exercises will run all three directions. The elevation triangle is the cone\u2019s passport control: nothing about its surfaces can be computed without showing this triangle first.',
        },
      ],
      result: 'l² = h² + r² with the right angle structurally guaranteed by revolution; witness 6-8-10 gives l = 10 exactly.',
    },
    {
      kind: 'para',
      text: 'Volume first, while the one-third law is warm. The cone\u2019s circumscribing cylinder (same base r = 6, same height h = 8) holds π · 36 · 8 = 288π ≈ 904.7786842 cubic units; the cone\u2019s volume is exactly one third of that, V = ⅓ π r² h = ⅓ · 36 · 8 · π = 96π ≈ 301.5928947. The fraction is the same one third the dissection proved for pyramids — the round sibling inherits the law, verified here to the seventh decimal, its general proof flagged to calculus exactly as before. (The engine checks that 288π/3 lands on 96π precisely; the cylinder is the ceiling the cone fills a third of.)',
    },
    {
      kind: 'equation',
      latex: 'V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h, \\qquad l^2 = h^2 + r^2, \\qquad \\text{CSA} = \\pi r l, \\qquad \\text{TSA} = \\pi r (r + l) \\tag{10.3}',
      note: 'the cone\u2019s four machines; the volume inherits the one-third law (flagged), the slant is Pythagoras (proved above), and the curved-surface machine is the unroll certificate derived below',
    },
    {
      kind: 'para',
      text: 'Now the curved surface — and here the cone repays a debt to Lesson 9.2\u2019s sector machinery. Cut the curved side along one slant line and flatten it: the skin opens into a SECTOR of a circle, exactly as a lampshade flattens into a paper wedge. Three facts pin the sector down completely. Its radius is the slant l = 10 (the seam you cut along). Its arc length must equal the base circumference 2π r = 12π (the rim was glued to the rim). And therefore its angle is forced: a sector of radius 10 with arc 12π spans (12π / 2π) · 360° = 216° — three fifths of a full turn, more than half. Figure F5 draws that sector at true scale, and its area is the certificate: the curved surface area, computed two independent ways.',
    },
    {
      kind: 'figure',
      caption: 'The unroll certificate at true scale: the curved side of the 6-8-10 cone opens into a sector of radius l = 10 and angle 216°, with arc 2πr = 12π ≈ 37.6991118 equal to the base circumference (mini circle at right, r = 6). The sector\u2019s area works out to π · 100 · 0.6 = 60π ≈ 188.4955592 — exactly πrl, the curved-surface machine.',
      svg: geo103Fig5('A filled sector of radius 10 and angle 216 degrees with its arc labelled 12 pi, the apex at the sector centre, an angle mark of 216 degrees, and beside it the base circle of radius 6 with circumference 12 pi; a certificate column equates the sector area to 60 pi and the curved surface area.'),
    },
    {
      kind: 'derivation',
      title: 'The unroll certificate: CSA = π r l, derived',
      statement: 'Claim: the curved surface of a right cone unrolls to a sector of radius l and angle (r/l) · 360°, whose area is π r l — and at r = 6, h = 8 the certificate reads 60π ≈ 188.4955592 both ways.',
      steps: [
        {
          label: 'The glue law fixes the arc',
          formula: '\\text{arc} = 2\\pi r = 12\\pi',
          explanation: 'The rim of the sector was the rim of the cone: cutting along one slant opens the skin but does not stretch it, so the sector\u2019s arc must be exactly the base circle\u2019s circumference. This is the one input the unroll is not free to choose.',
        },
        {
          label: 'The arc fixes the angle',
          formula: '\\theta = \\frac{\\text{arc}}{2\\pi l} \\cdot 360^{\\circ} = \\frac{r}{l} \\cdot 360^{\\circ} = 216^{\\circ}',
          explanation: 'A full circle of radius l would have circumference 2π l = 20π; our arc is 12π of those 20π, a fraction r/l = 6/10 = 0.6 of the full turn — 216°. The sector is three fifths of a circle of radius 10, which is what Figure F5 draws.',
        },
        {
          label: 'The sector area, by the 9.2 machine',
          formula: '\\text{area} = \\pi l^2 \\cdot \\frac{\\theta}{360^{\\circ}} = \\pi \\cdot 100 \\cdot 0.6 = 60\\pi',
          explanation: 'The sector-area machine from the circle lesson: the sector owns the same fraction of the circle\u2019s area as of its circumference. One hundred π is the full circle of radius 10; three fifths of it is 60π ≈ 188.4955592.',
        },
        {
          label: 'The certificate closes both ways',
          formula: '\\pi r l = \\pi \\cdot 6 \\cdot 10 = 60\\pi ✓',
          explanation: 'Now compute the same area by the formula everyone memorises: π r l. It lands on 60π to every digit — and the algebra shows this is no accident of the witness: π l² · (r/l) = π r l identically. The unroll DERIVES the formula; the witness confirms it; the harness recomputes both before the prose ships.',
        },
      ],
      result: 'CSA = π r l, earned: sector radius l, sector angle (r/l) · 360° = 216°, sector area 60π ≈ 188.4955592 = π r l — the curved surface priced by an argument, not a decree.',
    },
    {
      kind: 'para',
      text: 'The total surface area is now bookkeeping: the cone wears its curved skin (60π) over a flat base (π r² = 36π), so TSA = 60π + 36π = 96π ≈ 301.5928947 — which factors neatly as π r (r + l) = π · 6 · 16. And here the 6-8-10 census delivers its party trick: the volume was also 96π. Volume and total surface area land on the SAME number, 301.5928947, to every printed digit. Treat it with full honesty, as the next callout does: it is a verified witness, not a law.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The V = TSA witness — verified, named, not over-explained',
      text: 'For the 6-8-10 cone: V = ⅓ π · 36 · 8 = 96π ≈ 301.5928947 and TSA = π r (r + l) = π · 6 · 16 = 96π ≈ 301.5928947. Equal to every digit — because ⅓ · 36 · 8 = 96 and 6 · 16 = 96, both machines landing on 96 before π even enters. What would have to hold generally? V = TSA asks ⅓ r h = r + l, i.e. r h = 3 r + 3 l; the triple (6, 8, 10) satisfies it (48 = 48), but the sibling cone (r = 3, h = 4, l = 5) does not: its V is 12π ≈ 37.6991118 while its TSA is 24π ≈ 75.3982237 — not equal, off by a factor of exactly 2. So the witness is a coincidence of the 6-8-10 family, verified numerically, named honestly, and forced into no false generality. The engine checks the equality AND the counter-example; you should quote both.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the frustum                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The frustum: the completion machine and the derived formula' },
    {
      kind: 'para',
      text: 'Slice a cone with a plane parallel to its base, lift the small cone off, and what remains is a frustum — the bucket, the reservoir, the drinking glass, the lampshade. A frustum carries THREE measurements: the bottom radius R, the top radius r, and the perpendicular height h, the gap between the two parallel circles. Its curved wall is a slanted band whose slant length l is another derived quantity, never given for free. The frustum is the exam\u2019s favourite pointed-solid because it combines every machine of this lesson: Pythagoras for the slant, similar triangles for the completion, and the one-third law twice — once for the big cone, once for the small one it removes. Our witness: a reservoir frustum with R = 4, r = 2, h = 6.',
    },
    {
      kind: 'figure',
      caption: 'The completion machine at true scale: the frustum (R = 4, r = 2, h = 6, solid violet) completed by the dashed cone above it — apex 12 units above the base, of which the top 6 are the removed small cone (amber). The dimension braces read H = 12, h = 6 and H − h = 6; the similar-triangle ratio 2/6 = 4/12 = 1/2 is the completion\u2019s engine.',
      svg: geo103Fig6('A frustum with bottom radius 4 and top radius 2 and height 6, completed by a dashed cone whose apex sits 12 units above the base; the small cone on top is dashed amber; braces label H = 12, h = 6 and H minus h = 6; a note states the similar triangle ratio and the volumes 64 pi minus 8 pi equals 56 pi.'),
    },
    {
      kind: 'derivation',
      title: 'The completion derivation: the direct formula, earned from the difference of cubes',
      statement: 'Claim: for a frustum with radii R, r and height h, V = π h/3 · (R² + r² + R r) — derived by completing the cone and subtracting, not asserted from a formula sheet; the witness (4, 2, 6) gives 56π ≈ 175.9291886 on both routes.',
      steps: [
        {
          label: 'Complete the cone; similar triangles find H',
          formula: 'H = \\frac{h\\,R}{R - r} = \\frac{6 \\cdot 4}{2} = 12',
          explanation: 'Extend the wall lines until they meet: the completed big cone has base radius R and total height H, and the removed small cone has radius r and height H − h. The wall makes the two cones SIMILAR, so r/H-small = R/H: algebra on r(H) = R(H − h) gives H = h R/(R − r). At the witness: H = 6 · 4/2 = 12, so the small cone reaches 12 − 6 = 6 above the cut — exactly half scale, as Figure F6 shows.',
        },
        {
          label: 'Price the big cone and the small cone',
          formula: '\\tfrac{1}{3}\\pi \\cdot 16 \\cdot 12 = 64\\pi, \\qquad \\tfrac{1}{3}\\pi \\cdot 4 \\cdot 6 = 8\\pi',
          explanation: 'Both cones pay the one-third law: big cone ⅓ π R² H = ⅓ π · 16 · 12 = 64π ≈ 201.0619298; small cone ⅓ π r² (H − h) = ⅓ π · 4 · 6 = 8π ≈ 25.1327412. Every input came from similar triangles — nothing was assumed.',
        },
        {
          label: 'Subtract, and tidy with the difference of cubes',
          formula: '\\tfrac{\\pi h}{3(R - r)}\\,(R^3 - r^3) = \\frac{\\pi h}{3}\\,(R^2 + R r + r^2)',
          explanation: 'In general, V = ⅓ π R² H − ⅓ π r² (H − h) with H = hR/(R − r) and H − h = h r/(R − r): factor out πh/3(R − r) and the bracket is R³ − r³. The difference-of-cubes identity R³ − r³ = (R − r)(R² + R r + r²) cancels the denominator exactly, leaving the direct formula — no approximation anywhere in the chain.',
        },
        {
          label: 'The witness lands on both routes',
          formula: '64\\pi - 8\\pi = 56\\pi \\approx 175.9291886',
          explanation: 'Direct route: π · 6/3 · (16 + 4 + 8) = π · 2 · 28 = 56π ≈ 175.9291886. Completion route: 64π − 8π = 56π. The two roads agree to the last digit, as the harness verifies — and the agreement is forced, not lucky, because the algebra above shows the formula IS the subtraction.',
        },
      ],
      result: 'V = π h/3 · (R² + r² + R r), derived from completion plus the difference of cubes; witness 56π ≈ 175.9291886 both ways — the derivation rendered honest.',
    },
    {
      kind: 'para',
      text: 'The slant comes from its own hidden right triangle, drawn in the wall itself: one leg is the height h = 6, the other leg is the horizontal step between the two radii, R − r = 2, and the hypotenuse is the slant l. So l² = h² + (R − r)² = 36 + 4 = 40 and l = √40 = 2√10 ≈ 6.3245553 — Figure F7 shows the triangle beside the reservoir at true scale. The curved wall\u2019s area then has two roads. The direct band-unroll — flatten the slanted band into an annulus sector and price it — is flagged honestly in the callout below: it needs sector machinery this lesson routes around. The road we HAVE earned is subtraction, and it is a derivation, not a slogan: the band\u2019s area is the big cone\u2019s curved skin minus the small cone\u2019s.',
    },
    {
      kind: 'derivation',
      title: 'The curved band by subtraction — and the flag kept honest',
      statement: 'Claim: CSA = π (R + r) l for every frustum; at the witness, CSA = 12√10 π ≈ 119.2150592. The direct band-unroll (an annulus sector) is flagged; the subtraction route below is fully earned by the cone unroll of Section 4.',
      steps: [
        {
          label: 'Similar triangles share out the slant',
          formula: 'L_{\\text{big}} = \\sqrt{160} = 4\\sqrt{10} \\approx 12.6491106, \\quad L_{\\text{small}} = 2\\sqrt{10} \\approx 6.3245553',
          explanation: 'The completed big cone has slant √(H² + R²) = √(144 + 16) = √160 = 4√10; the small cone has slant √(6² + 2²) = √40 = 2√10. Their difference is the band\u2019s slant l: 4√10 − 2√10 = 2√10 ✓ — the similarity ratio 1/2 splits the big slant cleanly, and the harness checks every one of these surds.',
        },
        {
          label: 'Subtract the two curved skins',
          formula: '16\\sqrt{10}\\,\\pi - 4\\sqrt{10}\\,\\pi = 12\\sqrt{10}\\,\\pi \\approx 119.2150592',
          explanation: 'Big cone CSA = π R L-big = π · 4 · 4√10 = 16√10 π ≈ 158.9534123; small cone CSA = π r L-small = π · 2 · 2√10 = 4√10 π ≈ 39.7383531. The difference is the band: 12√10 π ≈ 119.2150592 — both cones\u2019 skins were certified by the unroll, so this subtraction inherits two proofs.',
        },
        {
          label: 'The general algebra closes',
          formula: '\\pi l\\,\\frac{R^2 - r^2}{R - r} = \\pi (R + r)\\,l',
          explanation: 'In general, CSA = π R · l R/(R − r) − π r · l r/(R − r) = π l (R² − r²)/(R − r) — and (R² − r²) = (R − r)(R + r) cancels, leaving π (R + r) l. The formula is the subtraction, proved; the witness agrees: π · 6 · 2√10 = 12√10 π.',
        },
        {
          label: 'What we did NOT do — the flag',
          formula: '\\text{band} \\to \\text{annulus sector (flagged)}',
          explanation: 'The tempting road — flatten the band directly into a ring-sector and compute its area as a big sector minus a small one — is a real argument, but it needs the annulus-sector machinery run carefully (two radii, one angle, two arcs), and this lesson routes around it by subtraction instead. The result is the same formula either way; the honest bookkeeping is that our proof is the subtraction, the band-unroll is flagged, and both land on 119.2150592 at the witness.',
        },
      ],
      result: 'CSA = π (R + r) l, derived by subtraction of two earned unroll certificates; witness 12√10 π ≈ 119.2150592; the direct band-unroll flagged, not faked.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The band-unroll flag — and the TSA bookkeeping',
      text: 'Two honest notes before the reservoir is priced. First, the flag: the frustum\u2019s curved band would unroll into an annulus sector, and although the final formula π (R + r) l is correct, this lesson derives it by subtraction (Section 4\u2019s certificates) rather than by flattening the ring — the full annulus-sector argument is flagged, and pretending otherwise would be exactly the fake-proof move this book refuses. Second, the TSA: the frustum wears TWO flat circles plus the band, so TSA = CSA + π R² + π r² = 119.2150592 + 16π + 4π = π (20 + 12√10) ≈ 182.0469123. Examine the reservoir story before you add both circles: an OPEN reservoir (or an open glass) has no top lid — then TSA = CSA + π R² = π (16 + 12√10) ≈ 169.4805416 only. Closed or open is a reading-comprehension question, and it changes the answer by π r².',
    },
    {
      kind: 'figure',
      caption: 'The reservoir witness (R = 4, r = 2, h = 6) drawn with a schematic water level, and — at right, true to scale — the wall\u2019s hidden right triangle: legs h = 6 and R − r = 2, hypotenuse l = √40 = 2√10 ≈ 6.3245553. The slant runs on the outside of the solid and never equals the depth.',
      svg: geo103Fig7('A reservoir frustum of bottom radius 4, top radius 2 and depth 6 with teal water partially filling it, height brace h = 6, slant labelled 2 root 10 about 6.3245553; beside it the true-scale right triangle with legs 6 and 2 and hypotenuse l, right angle marked; the caption computes l squared equals 40.'),
    },
    {
      kind: 'table',
      caption: 'The reservoir witness card (R = 4, r = 2, h = 6): every quantity priced on every route this lesson earned. The two-route agreements are the point — they are forced by the algebra, not lucky.',
      head: ['quantity', 'the completion route', 'the direct route', 'the value'],
      rows: [
        ['total height H', 'h R/(R − r) = 6 · 4/2', '—', '12'],
        ['slant l', '4√10 − 2√10 (slants shared out)', '√(h² + (R − r)²) = √40', '2√10 ≈ 6.3245553'],
        ['volume V', '64π − 8π', 'π · 6/3 · (16 + 4 + 8)', '56π ≈ 175.9291886'],
        ['curved area CSA', '16√10 π − 4√10 π', 'π (R + r) l = π · 6 · 2√10', '12√10 π ≈ 119.2150592'],
        ['total area TSA (closed)', 'CSA + 16π + 4π', 'π (20 + 12√10)', '≈ 182.0469123'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 6. the aptitude register                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The aptitude register: tents, reservoirs and glasses' },
    {
      kind: 'para',
      text: 'Examiners rarely print the word cone or the word frustum. They print a tent, a reservoir, a drinking glass, a silo, a heap of grain, a burst water pipe — and the job of this register is to translate the story back into the machines before any arithmetic happens. The translation is always the same three moves. Name the solid (a conical tent is a cone; a bucket is a frustum; a grain heap coned on a circular plot is a cone). Name the machine the question wants — canvas, cloth, tarpaulin and paint on the curved side are CSA questions; capacity, air, water and grain are V questions; metal sheet for the whole vessel is a TSA question, with the open-top reading checked against the story. Track the units to the end: square metres for canvas, cubic metres for air, litres from cubic metres at a thousand to one, and millilitres from cubic centimetres one to one — so the 98π/3 of a glass in centimetres is already a reading in millilitres. Illustrations 1 and 2 run the two classic costumes end to end.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the conical tent: canvas, air and the honest floor',
      steps: [
        'Translate the story: a conical tent of base radius 6 m and height 8 m. The elevation triangle is 6-8-10, so the slant l = 10 m — computed, not guessed, because canvas is sold along the slant.',
        'The canvas covers the curved side only: CSA = π r l = π · 6 · 10 = 60π ≈ 188.4955592 square metres. The floor is usually the ground itself: π r² = 36π ≈ 113.0973355 m² of earth, not canvas — unless the question says water-proof groundsheet, this stays unbought.',
        'The air is the volume: V = ⅓ π r² h = ⅓ π · 36 · 8 = 96π ≈ 301.5928947 cubic metres.',
        'Persons at 18 m³ of air each: 96π / 18 ≈ 16.7551608 — and the honest answer is 16 whole persons. The 17th would demand 17 × 18 = 306 cubic metres, more than the 301.5928947 the tent holds: rounding UP sells a tent that suffocates someone.',
        'Hence: canvas 60π ≈ 188.4955592 m², capacity 16 persons, and both answers carry their units and their honesty.',
      ],
      answer: 'canvas 60π ≈ 188.4955592 m²; air 96π ≈ 301.5928947 m³; 16 whole persons (the floor, stated honestly).',
      figures: [
        {
          caption: 'Illustration 1, on the figure: the tent cone at true scale (r = 6, h = 8, l = 10) with its door, the canvas line priced at 60π ≈ 188.4955592 m², the floor noted as unbought earth, and the air panel running 96π ≈ 301.5928947 m³ down to the honest 16-person floor (17 × 18 = 306 does not fit).',
          svg: geo103Ill1('A conical tent with slant 10, height 8 and radius 6 standing on a ground line, with a white door triangle on the front, labels pricing the canvas at 60 pi square metres and the floor at 36 pi, and a side panel computing the air volume 96 pi cubic metres and the sixteen-person floor with the note that seventeen times eighteen exceeds it.'),
        },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the drinking glass: the direct formula, certified by completion',
      steps: [
        'Translate the story: a slim glass shaped like a frustum — rim radius R = 2 cm, base radius r = 1 cm, height h = 14 cm. Capacity means volume, in cubic centimetres, which read directly as millilitres.',
        'Run the direct machine: V = π h/3 · (R² + r² + R r) = π · 14/3 · (4 + 1 + 2) = π · 14/3 · 7 = 98π/3 ≈ 102.6253600 ml.',
        'Certify it by completion: the completed cone has height H = h R/(R − r) = 14 · 2/1 = 28 cm, so the big cone holds ⅓ π · 4 · 28 = 112π/3 ≈ 117.2861257 and the removed small cone (radius 1, height 14) holds ⅓ π · 1 · 14 = 14π/3 ≈ 14.6607657.',
        'Subtract: 112π/3 − 14π/3 = 98π/3 ≈ 102.6253600 — the two roads agree to the last digit, exactly as the difference-of-cubes algebra forces.',
        'Hence the glass holds 98π/3 ≈ 102.6253600 ml — a long slim drink, just over the classic 100 ml shot, priced and certified.',
      ],
      answer: 'V = 98π/3 ≈ 102.6253600 ml, certified by completion (112π/3 − 14π/3 = 98π/3).',
      figures: [
        {
          caption: 'Illustration 2, on the figure: the glass at scale (rim radius 2, base radius 1, height 14) beside its certificate panel — the direct machine\u2019s 98π/3 ≈ 102.6253600 ml and the completion check H = 28, 112π/3 − 14π/3 = 98π/3.',
          svg: geo103Ill2('A tall slim frustum glass with rim radius 2, base radius 1 and height 14 drawn to scale, beside a certificate panel showing the direct volume computation 98 pi over 3 about 102.6253600 millilitres and the completion check with big cone 117.2861257 and small cone 14.6607657.'),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson — six costumes, six machines',
      text: 'One: the CANVAS question (tent, tarpaulin, lampshade) — CSA = π r l for the cone, π (R + r) l for the frustum, with the slant earned from Pythagoras first. Two: the CAPACITY question (air, water, grain) — the one-third law, ⅓ π r² h or π h/3 (R² + r² + R r), with a whole-person or whole-bucket floor applied honestly. Three: the SHEET-METAL question (closed vessel versus open reservoir) — TSA with the top circle kept or dropped by the story, a swing of π r². Four: the PYRAMID question (monument, roof, wedge) — the census machine with LSA = ½ · perimeter · s, and the s-versus-e trap for the unwary. Five: the SLANT BAIT — an exam prints the edge and asks the face price (or the depth and asks the wall length 2√10 ≈ 6.3245553): build the right triangle, never guess. Six: the UNIT QUESTION — cubic metres to litres (× 1000), cubic centimetres to millilitres (× 1), square metres to square centimetres (× 10 000). Every exercise below wears at least one of these six costumes; name the costume before computing.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the slice machine returns                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The slice machine returns: water in the inverted cone' },
    {
      kind: 'para',
      text: 'One more costume deserves its own section, because it is the exam\u2019s cleverest mash-up of this chapter with Lesson 10.1: the PARTIALLY FILLED cone. Stand a cone on its apex (an inverted cone, the shape of a filter funnel or a water cooler\u2019s bottom) and pour water in to a depth of 4 in a cone of radius 6 and height 12. The water is not a frustum of the original — it is a CONE of its own: a scaled copy of the whole cone, similar by construction, because the water surface is a circle parallel to the base. The slice machine of Lesson 10.1 (the cross-section radius shrinks linearly from apex to rim) plus similar triangles prices the water exactly: the water cone has the whole cone\u2019s shape at scale 4/12 = 1/3, so its radius is 6 · 4/12 = 2 and its volume is ⅓ π · 2² · 4 = 16π/3 ≈ 16.7551608. Figure F8 draws the witness at true scale, similar triangles marked.',
    },
    {
      kind: 'figure',
      caption: 'The water witness at true scale: an inverted cone (r = 6, h = 12) standing on its apex, filled with water to depth 4; the similar triangles force the water radius r_w = 6 · 4/12 = 2, and the water volume is ⅓ π · 2² · 4 = 16π/3 ≈ 16.7551608 — one twenty-seventh of the whole cone, because volume scales as the CUBE of the linear scale.',
      svg: geo103Fig8('An inverted cone standing on its apex with base radius 6 at top and height 12, teal water filled to depth 4 from the apex with water surface radius 2 marked, dimension braces for depth 4 and height 12, and a right column deriving the water radius 2 and volume 16 pi over 3 about 16.7551608, one twenty-seventh of the cone.'),
    },
    {
      kind: 'para',
      text: 'Two honest footnotes to the witness. First, the cube law: the water occupies depth fraction 4/12 = 1/3 of the cone, but only (1/3)³ = 1/27 of the volume — 16π/3 out of the whole cone\u2019s ⅓ π · 36 · 12 = 144π ≈ 452.3893421. Volume scales as the cube of the linear scale, the same lesson the slice machine taught in 10.1’s area ratios, one dimension up. The empty part above the water is a frustum (R = 6, r = 2, h = 8) holding 144π − 16π/3 = 416π/3 ≈ 435.6341813 — and the frustum formula prices it identically: π · 8/3 · (36 + 4 + 12) = 416π/3, a two-machine agreement the harness verifies. Second, a coincidence to admire and not to over-read: the water volume 16π/3 ≈ 16.7551608 is the SAME seven-decimal number as the tent\u2019s per-person quotient 96π/18 — different machines, identical value (both are exactly 16π/3). It is a witness of arithmetic, not a theorem of geometry; the engine checks the equality, and you may smile at it.',
    },
    {
      kind: 'para',
      text: 'How the exam dresses this one: it gives you the cone and a depth (or a radius of the water surface — the same triangle run backwards), and it asks for the water volume, the empty volume, or the depth at which the cone is half full. Half full by volume is the sneaky variant: it wants $(1/2)^{1/3}$ of the height, an irrational fraction no integer depth will give — which is exactly why honest exams ask for the depth 4 of our witness instead. When you see a partial fill, draw the mini cone inside the big one, mark the shared angle, and run similar triangles once: everything else is the machines of Sections 4 and 5.',
    },

    /* -------------------------------------------------------------- */
    /* 8. the ratio laws of the cone                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ratio laws of the cone: how volume answers to radius and height' },
    {
      kind: 'para',
      text: 'Every volume formula in this lesson is V = ⅓ π r² h or a cousin of it, and the constants ⅓ and π have a wonderful property: they do not care about ratios. Strip them out and what remains is the pure skeleton r² h — radius SQUARED, height LINEAR — and the three ratio laws of the family read straight off the skeleton, the same derive-don\u2019t-assert move that priced the prisms in Lesson 10.2. First law: at equal radii, V ∝ h. Double the height of a cone and you double the volume; the radius never enters the comparison. Second law: at equal heights, V ∝ r². Double the radius and the volume QUADRUPLES, because the radius is squared before anything else touches it — the one-third law inherits the cylinder\u2019s square and then divides by 3, so a cone is four times itself when its rim is twice as wide. Third law, the converse the first two force jointly: at equal volumes, r² h is constant, so r ∝ 1/√h — halve the radius and the height must QUADRUPLE to hold the same air, because √2 squared gives back the factor 2 that the halving lost.',
    },
    {
      kind: 'para',
      text: 'Laws asserted are worth little; laws witnessed are worth everything, and the pinned witness pair is a small miracle of bookkeeping. Cone A: r = 6, h = 2 — V = ⅓ π · 36 · 2 = 24π ≈ 75.3982237. Cone B: r = 3, h = 8 — V = ⅓ π · 9 · 8 = 24π ≈ 75.3982237. Identical volumes to the last digit, with the radius HALVED (6 to 3) and the height QUADRUPLED (2 to 8) — the third law standing on the table in person. And the pair double-checks the other two laws in passing: grow cone A along its axis to h = 4 and the volume runs ⅓ π · 36 · 4 = 48π ≈ 150.7964474, exactly double — the linear law; widen cone B at its height to r = 6 and the volume runs ⅓ π · 36 · 8, exactly four times its 24π — the squared law. Three checks, one witness table, zero new assumptions: the harness recomputes every one of these products before this lesson ships.',
    },
    {
      kind: 'table',
      caption: 'The ratio-law witness card: one pair of cones (24π each) and two verification cones, every cell a direct product of the machines. The equal-volume column is the third law made visible — radius halved, height quadrupled, nothing gained.',
      head: ['cone (r, h)', 'the product ⅓ π r² h', 'the value', 'what it witnesses'],
      rows: [
        ['A (6, 2)', '⅓ π · 36 · 2', '24π ≈ 75.3982237', 'the base of the witness pair'],
        ['B (3, 8)', '⅓ π · 9 · 8', '24π ≈ 75.3982237', 'equal V with r halved, h ×4 — r ∝ 1/√h'],
        ['A\u2032 (6, 4)', '⅓ π · 36 · 4', '48π ≈ 150.7964474', 'equal r: h ×2 doubled V — V ∝ h'],
        ['B\u2032 (6, 8)', '⅓ π · 36 · 8', '96π ≈ 301.5928947', 'equal h: r ×2 quadrupled V — V ∝ r²'],
      ],
    },
    {
      kind: 'para',
      text: 'How the exam dresses the laws. It never says state the third law; it asks HOW MANY TIMES must the height grow to double the volume at fixed radius — and the linear law answers ×2 — or by what FACTOR must the radius grow for the same doubling at fixed height — and the squared law answers ×√2, an irrational the exam leaves as √2 because no honest decimal finishes it. It asks whether a cone of radius 3 and height 8 holds more, less, or the same as a cone of radius 6 and height 2 — and the witness pair answers the SAME, before any arithmetic, if you have the skeleton r² h in your hand. It runs the pyramid versions identically, because B = a² wears the same exponents: at a fixed square base the volume is linear in h, at a fixed height it is quadratic in a, and equal volumes force a ∝ 1/√h — so the dissection pyramids of Section 2 obey every law this section earned for the cone, with the base edge standing in for the radius.',
    },
    {
      kind: 'para',
      text: 'Two honest footnotes. First, the laws are family traits: the cylinder\u2019s π r² h has the same skeleton r² h, so EVERY ratio law of this section holds for cylinders too — the ⅓ and π drop out of any ratio because they divide out. What the constants do NOT drop out of is comparisons ACROSS the family: the cylinder on the same base and height always holds exactly three times the cone (96π against 32π at r = 4, h = 6, say), the one-third law as a ratio, not a tendency. Second, the laws are silent about slants and areas: doubling the height doubles the volume but does NOT double the surface — the CSA of a cone depends on the slant l = √(h² + r²), which grows by less than the height grows. Volume answers to the skeleton r² h; area answers to Pythagoras; an exam that swaps the two is the trap this chapter has been training you to catch since the s-versus-e callout.',
    },

    /* -------------------------------------------------------------- */
    /* 9. self-check quiz (key [0,1,4,2,3] — PINNED, exact 01423)      */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A cube of edge 9 is dissected into three congruent square-base pyramids, exactly as the edge-6 cube was in Figure F2. What volume does each pyramid carry?',
          options: [
            '243 — each carries exactly one third of 9³',
            '729 — each pyramid carries the whole cube\u2019s volume',
            '216 — the volume of the edge-6 cube\u2019s pyramids',
            '81 — the edge squared and then divided by nothing',
            '486 — each carries two thirds of the cube',
          ],
          answer: 0,
          explain: 'The dissection splits the cube into THREE congruent pyramids of equal volume, so each carries 9³/3 = 729/3 = 243 — and 3 × 243 = 729 closes the census. Option (b) forgets the division: 729 is the WHOLE cube, not one of its three pyramids. Option (c) is the edge-6 witness (216 into 72, 72, 72) dragged to the wrong cube — the one-third LAW carries over, the NUMBERS do not. Option (d) squares the edge (9² = 81) and stops: a pyramid\u2019s volume is built on the base AREA (9² = 81) times the height (9) times one third — 81 · 9/3 = 243, so 81 is only the base plate. Option (e) applies a two-thirds law that no machine in this lesson supports; 729 · 2/3 = 486 would leave the three pyramids summing to 1458, more than the cube they tile — an impossible census, which is itself the refutation.',
        },
        {
          q: 'The square pyramid has base edge 10 and height 12. What is its FACE slant s (apex to the midpoint of a base side), and what is the right triangle that earns it?',
          options: [
            '12 — the face slant is the height itself',
            '13 — √(12² + 5²), the hidden 5-12-13 triangle to a side midpoint',
            '13.9283883 — √(12² + (5√2)²), the slant to a base corner',
            '15.6204994 — √(12² + 10²), Pythagoras with the full edge as a leg',
            '17 — the legs 12 and 5 added linearly',
          ],
          answer: 1,
          explain: 'The face slant runs from the apex to the midpoint M of a base side, and the height drops to the base centre O: the triangle VOM has legs h = 12 and a/2 = 5 and hypotenuse s, so s² = 144 + 25 = 169 and s = 13 — the 5-12-13 triple hiding inside the pyramid. Option (a) confuses the vertical height with the slanted face measure; the height ends at the base CENTRE, the slant at a side MIDPOINT, and only a degenerate pyramid would make them equal. Option (c) is the true EDGE slant e = √(12² + (5√2)²) = √194 ≈ 13.9283883 — a genuine length of this pyramid, but it ends at a CORNER, not a side midpoint, and using it for LSA gives ½ · 40 · 13.9283883 ≈ 278.5677655 instead of the true 260, an overshoot of 18.5677655. Option (d) feeds the FULL edge 10 into the leg: the right angle sits at the base centre, so the horizontal leg is the half-edge 5, not the whole edge. Option (e) adds the legs linearly (12 + 5 = 17); Pythagoras adds their SQUARES, and √169 = 13, not 17.',
        },
        {
          q: 'A conical tent stands on a base of radius 6 m with height 8 m, and canvas covers the curved side only. How many square metres of canvas does the tent need?',
          options: [
            '96π ≈ 301.5928947 — the total surface area of the tent',
            '36π ≈ 113.0973355 — the area of the floor',
            '48π ≈ 150.7964474 — π r h, the height used for the side',
            '120π ≈ 376.9911184 — the cylinder\u2019s lateral formula 2π r h',
            '60π ≈ 188.4955592 — π r l with the slant l = √(8² + 6²) = 10',
          ],
          answer: 4,
          explain: 'Canvas covers the curved side, so this is a CSA question and the machine is CSA = π r l — with the slant EARNED first: the elevation triangle is 6-8-10, so l = √(36 + 64) = 10 and CSA = π · 6 · 10 = 60π ≈ 188.4955592 m². Option (a) prices TSA = π r (r + l) = π · 6 · 16 = 96π ≈ 301.5928947 — a true number of this tent, but it buys the floor too, and the floor is the ground. Option (b) prices only the floor π r² = 36π ≈ 113.0973355 — the exact piece the story does NOT want. Option (c) runs π r h = π · 6 · 8 = 48π: the height is the VERTICAL leg, and canvas lies along the SLANT — substituting h for l is the classic unslantered mistake, and here it undersells the canvas by 12π ≈ 37.6991118. Option (d) borrows the cylinder\u2019s lateral formula 2π r h; a cone is not a cylinder, and its unroll is a SECTOR of angle 216°, not a full rectangle. The witness bonus: this tent\u2019s V = 96π EQUALS its TSA — a coincidence of the 6-8-10 family, verified and named, never generalised.',
        },
        {
          q: 'A reservoir has the shape of a frustum: bottom radius R = 4, top radius r = 2, depth h = 6. What volume of water does it hold?',
          options: [
            '64π ≈ 201.0619298 — the completed big cone\u2019s volume',
            '8π ≈ 25.1327412 — the removed small cone\u2019s volume',
            '56π ≈ 175.9291886 — π · 6/3 · (16 + 4 + 8)',
            '96π — the circumscribing cylinder π R² h',
            '54π ≈ 169.6460033 — π · 3² · 6, the mean-radius cylinder',
          ],
          answer: 2,
          explain: 'The frustum is a frustum: run the direct machine V = π h/3 · (R² + r² + R r) = π · 6/3 · (16 + 4 + 8) = 2π · 28 = 56π ≈ 175.9291886 — and the completion certifies it: similar triangles force the completed height H = h R/(R − r) = 6 · 4/2 = 12, the big cone holds ⅓ π · 16 · 12 = 64π ≈ 201.0619298, the removed small cone (r = 2, h = 6) holds ⅓ π · 4 · 6 = 8π ≈ 25.1327412, and 64π − 8π = 56π ✓. Option (a) prices the whole completed cone and never subtracts the top. Option (b) subtracts the WRONG SIDE — it reports the small cone itself. Option (d) is the circumscribing cylinder π R² h = 96π: the frustum fills one third of what that cylinder holds only for a cone; here the honest share is 56π/96π = 7/12, between one third and one. Option (e) squares the MEAN of the radii, π · 3² · 6 = 54π — close (within 2π ≈ 6.2831853 of the truth) and therefore dangerous: the machine demands R² + r² + R r = 28, not the mean-radius 9; the average-of-squares 10 exceeds the square-of-the-average 9.',
        },
        {
          q: 'An inverted cone (r = 6, h = 12) stands on its apex and water is poured in to a depth of 4. What volume of water is in the cone?',
          options: [
            '48π ≈ 150.7964474 — one third of the whole cone\u2019s volume',
            '16π ≈ 50.2654825 — one ninth of the whole cone\u2019s volume',
            '8π/3 ≈ 8.3775804 — ⅓ π · 2 · 4',
            '16π/3 ≈ 16.7551608 — ⅓ π · 2² · 4',
            '144π ≈ 452.3893421 — the whole cone\u2019s volume',
          ],
          answer: 3,
          explain: 'The water cone is the whole cone at linear scale 4/12 = 1/3: similar triangles price the water radius at 6 · 4/12 = 2, and V = ⅓ π · 2² · 4 = 16π/3 ≈ 16.7551608 — one twenty-seventh of the whole cone, because volume scales as the CUBE of the linear scale: (1/3)³ · 144π = 144π/27 = 16π/3 ✓. Option (a) scales the volume LINEARLY with depth (144π/3 = 48π); depth is one dimension, volume three — the linear law is exactly the trap the cube law exists to kill. Option (b) applies the AREA exponent (1/3)²: 144π/9 = 16π — which is also the price of the CYLINDER π · 2² · 4 standing on the water\u2019s disc; the cone holds one third of that cylinder, 16π/3. Option (c) forgets to square the radius: ⅓ π · 2 · 4 = 8π/3 treats the radius linearly inside the product; the machine is ⅓ π r² h, and the squaring is not optional. Option (e) reports the WHOLE cone 144π ≈ 452.3893421 — the water surface at depth 4 is not the rim; the empty frustum above the water holds the other 416π/3 ≈ 435.6341813.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Points, Slants and Completions',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A square pyramid has base edge $a = 6$ and height $h = 10$. Compute its volume, and state what fraction of the circumscribing box (base $6 \\times 6$, height 10) it fills.',
            solution: [
              'The one-third law: $V = \\tfrac{1}{3} B h$ with base area $B = a^2 = 36$.',
              'So $V = \\tfrac{1}{3} \\cdot 36 \\cdot 10 = 120$ — no rounding, an exact integer.',
              'The circumscribing box holds $36 \\cdot 10 = 360$.',
              'Fraction: $120/360 = 1/3$ — the one-third law seen from the box\u2019s side, the same witness the dissection proved on the cube.',
              'Hence volume 120, exactly one third of its box.',
            ],
            answer: 'V = ⅓ · 36 · 10 = 120; exactly 1/3 of the box\u2019s 360.',
          },
          {
            q: 'A right circular cone has $r = 3$, $h = 4$. Earn the slant, then price the volume, the curved surface area and the total surface area.',
            solution: [
              'Pythagoras in the elevation triangle: $l = \\sqrt{h^2 + r^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$ — the 3-4-5 triple, proved not borrowed.',
              'Volume: $V = \\tfrac{1}{3} \\pi r^2 h = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 4 = 12\\pi \\approx 37.6991118$.',
              'Curved surface: $\\text{CSA} = \\pi r l = \\pi \\cdot 3 \\cdot 5 = 15\\pi \\approx 47.1238898$.',
              'Base disc: $\\pi r^2 = 9\\pi \\approx 28.2743339$.',
              'Total: $\\text{TSA} = 15\\pi + 9\\pi = 24\\pi \\approx 75.3982237$.',
              'Hence $l = 5$, $V = 12\\pi \\approx 37.6991118$, $\\text{CSA} = 15\\pi \\approx 47.1238898$, $\\text{TSA} = 24\\pi \\approx 75.3982237$ — and note $V \\ne \\text{TSA}$ here, unlike the 6-8-10 witness.',
            ],
            answer: 'l = 5; V = 12π ≈ 37.6991118; CSA = 15π ≈ 47.1238898; TSA = 24π ≈ 75.3982237.',
          },
          {
            q: 'A square pyramid has base edge $a = 12$ and height $h = 8$. Find the face slant, the lateral surface area and the total surface area.',
            solution: [
              'Face-slant machine: $s = \\sqrt{h^2 + (a/2)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10$ — the 6-8-10 triple with the legs swapped roles.',
              'Lateral area: $\\text{LSA} = 4 \\cdot \\tfrac{1}{2} a s = 4 \\cdot \\tfrac{1}{2} \\cdot 12 \\cdot 10 = 240$.',
              'Base: $a^2 = 144$.',
              'Total: $\\text{TSA} = 240 + 144 = 384$.',
              'Sanity check on the route: the leg $(a/2) = 6$ is the half-edge, not the edge 12 — running Pythagoras with 12 would give $\\sqrt{208} \\approx 14.4222051$, a slant that belongs to no triangle in this pyramid.',
              'Hence $s = 10$, $\\text{LSA} = 240$, $\\text{TSA} = 384$.',
            ],
            answer: 's = 10 (6-8-10); LSA = 240; TSA = 384.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A cube of edge 9 is dissected into three congruent square-base pyramids sharing one main diagonal as spine (the edge-6 construction of Section 2, scaled). Give each pyramid\u2019s volume and close the census.',
            solution: [
              'Cube volume: $9^3 = 729$.',
              'The dissection theorem, special case: three congruent pyramids tile the cube, each with a cube face as base and the far corner as apex.',
              'Each pyramid: $V = 729/3 = 243$.',
              'Cross-check by the one-third law directly: base $= 9^2 = 81$, height $= 9$, so $V = \\tfrac{1}{3} \\cdot 81 \\cdot 9 = \\tfrac{1}{3} \\cdot 729 = 243$ ✓ — the two routes agree, as they must.',
              'Census closes: $243 + 243 + 243 = 729$ — nothing lost, nothing invented.',
              'Hence 243 per pyramid, verified both ways.',
            ],
            answer: 'each pyramid V = 729/3 = 243; census 243 + 243 + 243 = 729.',
          },
          {
            q: 'A right circular cone has $r = 5$, $h = 12$. Earn the slant, then price CSA, TSA and V.',
            solution: [
              'Pythagoras: $l = \\sqrt{h^2 + r^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$ — the 5-12-13 triple.',
              'CSA: $\\pi r l = \\pi \\cdot 5 \\cdot 13 = 65\\pi \\approx 204.2035225$.',
              'Base disc: $\\pi r^2 = 25\\pi \\approx 78.5398163$.',
              'TSA: $65\\pi + 25\\pi = 90\\pi \\approx 282.7433388$.',
              'V: $\\tfrac{1}{3} \\pi r^2 h = \\tfrac{1}{3} \\pi \\cdot 25 \\cdot 12 = 100\\pi \\approx 314.1592654$.',
              'Hence $l = 13$, $\\text{CSA} = 65\\pi \\approx 204.2035225$, $\\text{TSA} = 90\\pi \\approx 282.7433388$, $V = 100\\pi \\approx 314.1592654$ — here V exceeds TSA, the other side of the witness lesson: the 6-8-10 equality is a coincidence, not a law.',
            ],
            answer: 'l = 13; CSA = 65π ≈ 204.2035225; TSA = 90π ≈ 282.7433388; V = 100π ≈ 314.1592654.',
          },
          {
            q: 'The cone $r = 6$, $l = 10$ is unrolled into a sector. Compute the sector\u2019s arc, its angle and its area, and verify the area equals the cone\u2019s CSA.',
            solution: [
              'Glue law: the sector\u2019s arc must wrap the base circle exactly — arc $= 2\\pi r = 12\\pi \\approx 37.6991118$.',
              'Sector angle: $\\theta = (r/l) \\cdot 360^\\circ = (6/10) \\cdot 360^\\circ = 216^\\circ$ — the rim fraction of the full turn.',
              'Sector area by the fraction law: $\\pi l^2 \\cdot (216/360) = \\pi \\cdot 100 \\cdot 0.6 = 60\\pi \\approx 188.4955592$.',
              'Certificate: the cone\u2019s CSA by the direct machine is $\\pi r l = \\pi \\cdot 6 \\cdot 10 = 60\\pi$ — identical, because the unroll IS the curved side.',
              'Hence arc $12\\pi \\approx 37.6991118$, angle $216^\\circ$, area $60\\pi \\approx 188.4955592 = \\text{CSA}$ ✓ — the unroll certificate closes both ways.',
            ],
            answer: 'arc 12π ≈ 37.6991118; angle 216°; sector area 60π ≈ 188.4955592 = CSA.',
            figures: [
              {
                caption: 'Solved on the figure: the unroll of the $r = 6$, $l = 10$ cone as the $216^\\circ$ sector of radius 10 — arc $12\\pi \\approx 37.6991118$ wrapping the base circle of circumference $12\\pi$, and the certificate column closing the area at $60\\pi \\approx 188.4955592$, equal to the CSA by both routes.',
                svg: geo103Sol2('The solved unroll: a filled sector of radius 10 and angle 216 degrees with its arc labelled 12 pi about 37.6991118, the apex at the sector centre, and a certificate column equating the sector area 60 pi to the curved surface area, checked both ways.'),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A cube of edge 12 is dissected into three congruent square-base pyramids. Compute each pyramid\u2019s volume by BOTH routes (dissection and one-third law), verify the general pattern across edges 6, 9, 12, and state precisely what the dissection proves and what it leaves to calculus.',
            solution: [
              'Cube volume: $12^3 = 1728$; the dissection gives each pyramid $1728/3 = 576$.',
              'One-third law on one pyramid: base $= 12^2 = 144$, height $= 12$, so $V = \\tfrac{1}{3} \\cdot 144 \\cdot 12 = 576$ ✓ — the routes agree.',
              'Pattern across the family: edge 6 gives $216 \\to 72$ each, edge 9 gives $729 \\to 243$ each, edge 12 gives $1728 \\to 576$ each — in symbols $3 \\cdot (b^3/3) = b^3$ at every edge tested.',
              'What is PROVED: the special case — a cube tilable by three congruent right square pyramids, so the one-third law holds there exactly, with no limits taken.',
              'What is owed to calculus: the GENERAL pyramid (any base, apex anywhere over it) — the experiment suggests one third universally, and Integral Calculus owns that proof; this lesson flags it honestly and never fakes it.',
              'Hence 576 per pyramid at edge 12, the pattern $3 \\cdot (b^3/3) = b^3$ verified at 6, 9, 12, and the general case flagged, not faked.',
            ],
            answer: 'each V = 576 by both routes; 216→72, 729→243, 1728→576 across edges 6, 9, 12; special case proved, general case flagged to calculus.',
            figures: [
              {
                caption: 'Solved on the figure: the edge-12 cube in oblique projection dissected by its main diagonal spine into three congruent square-base pyramids, each priced $\\tfrac{1}{3} \\cdot 144 \\cdot 12 = 576$; the census $1728 = 576 + 576 + 576$ closes on the drawing itself.',
                svg: geo103Sol1('A cube of edge 12 in oblique projection dissected into three square-base pyramids sharing the main diagonal as a red spine, each region labelled V = 576, with dashed amber edges running to the common apex and the caption 1728 equals 576 plus 576 plus 576.'),
              },
            ],
          },
          {
            q: 'The census pyramid ($a = 10$, $h = 12$) needs its four faces sheeted. Compute the face slant, the LSA and the TSA; then compute the edge slant $e$ and the WRONG LSA an exam hopes you produce with it.',
            solution: [
              'Face slant: $s = \\sqrt{h^2 + (a/2)^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$ — the hidden 5-12-13.',
              'LSA: $4 \\cdot \\tfrac{1}{2} \\cdot 10 \\cdot 13 = 260$.',
              'TSA: $260 + 100 = 360$.',
              'Edge slant (apex to a corner): the horizontal leg is the HALF-DIAGONAL $a\\sqrt{2}/2 = 5\\sqrt{2} \\approx 7.0710678$, so $e = \\sqrt{144 + 50} = \\sqrt{194} \\approx 13.9283883$.',
              'The trap LSA: $\\tfrac{1}{2} \\cdot 40 \\cdot 13.9283883 = 278.5677655$ — overshooting the true 260 by 18.5677655.',
              'The distinction, stated: the slant to a side MIDPOINT prices the triangular faces; the slant to a CORNER prices only the lateral edges — sheeting follows the faces.',
              'Hence $s = 13$, $\\text{LSA} = 260$, $\\text{TSA} = 360$, and the trap value 278.5677655 named for what it is.',
            ],
            answer: 's = 13; LSA = 260; TSA = 360; e = √194 ≈ 13.9283883; trap LSA 278.5677655 (overshoot 18.5677655).',
          },
          {
            q: 'A frustum has bottom radius $R = 6$, top radius $r = 3$, height $h = 4$. Earn the slant, then price CSA and V by the direct formula.',
            solution: [
              'Slant machine: $l = \\sqrt{h^2 + (R - r)^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$ — another 3-4-5, this time from the wall\u2019s own right triangle (legs 4 and 3).',
              'CSA: $\\pi (R + r) l = \\pi \\cdot 9 \\cdot 5 = 45\\pi \\approx 141.3716694$.',
              'Direct volume machine: $V = \\pi h/3 \\cdot (R^2 + r^2 + R r) = \\pi \\cdot 4/3 \\cdot (36 + 9 + 18) = \\pi \\cdot 4/3 \\cdot 63 = 84\\pi \\approx 263.8937829$.',
              'The bracket, read honestly: $R^2 + r^2 + Rr = 63$ is NOT the mean-radius square ($4.5^2 = 20.25$) nor the sum of squares (45) — the cross term $Rr = 18$ is the frustum\u2019s own signature.',
              'Hence $l = 5$, $\\text{CSA} = 45\\pi \\approx 141.3716694$, $V = 84\\pi \\approx 263.8937829$ — the direct route; the completion route certifies it in the next exercise.',
            ],
            answer: 'l = 5; CSA = 45π ≈ 141.3716694; V = 84π ≈ 263.8937829.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Certify the frustum $R = 6$, $r = 3$, $h = 4$ of the previous exercise BY COMPLETION: find the completed height $H$, price the big and small cones, subtract, and confirm the direct formula\u2019s $84\\pi$. Then finish the vessel: TSA (closed).',
            solution: [
              'Similar triangles in the completion: $H = h R/(R - r) = 4 \\cdot 6/3 = 8$, with the removed small cone of height $H - h = 4$ above the rim.',
              'Big cone: $V = \\tfrac{1}{3} \\pi R^2 H = \\tfrac{1}{3} \\pi \\cdot 36 \\cdot 8 = 96\\pi \\approx 301.5928947$.',
              'Small cone: $V = \\tfrac{1}{3} \\pi r^2 (H - h) = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 4 = 12\\pi \\approx 37.6991118$.',
              'Subtract: $96\\pi - 12\\pi = 84\\pi \\approx 263.8937829$ — equal to the direct machine\u2019s $\\pi \\cdot 4/3 \\cdot 63 = 84\\pi$ ✓, the difference-of-cubes algebra $(64 - 8)/2 = 16 + 8 + 4 = 28$ standing behind the agreement.',
              'Slants agree too: big $\\sqrt{64 + 36} = 10$, small $\\sqrt{16 + 9} = 5$, and $10 - 5 = 5 = l$ ✓ (the similarity ratio $3/6 = 4/8 = 1/2$ halves the big slant exactly).',
              'TSA (closed): $\\text{CSA} + \\pi R^2 + \\pi r^2 = 45\\pi + 36\\pi + 9\\pi = 90\\pi \\approx 282.7433388$.',
              'Hence $H = 8$, completion gives $96\\pi - 12\\pi = 84\\pi$ = direct ✓, and closed TSA $= 90\\pi \\approx 282.7433388$.',
            ],
            answer: 'H = 8; big 96π − small 12π = 84π ≈ 263.8937829 = direct ✓; TSA = 90π ≈ 282.7433388.',
            figures: [
              {
                caption: 'Solved on the figure: the frustum ($R = 6$, $r = 3$, $h = 4$) completed by the dashed cone — apex 8 units above the base, of which the top 4 are the removed small cone — with the certificate column running $H = 8$, $96\\pi - 12\\pi = 84\\pi \\approx 263.8937829$, and the slant check $10 - 5 = 5$.',
                svg: geo103Sol3('The solved completion: a frustum with bottom radius 6, top radius 3 and height 4 completed by a dashed cone whose apex sits 8 units above the base, the small dashed cone above the rim, dimension braces for H = 8 and h = 4, and a certificate column showing the big cone 96 pi minus the small cone 12 pi equals 84 pi about 263.8937829, checked against the direct formula.'),
              },
            ],
          },
          {
            q: 'Cone A has $r = 6$, $h = 2$; cone B has $r = 3$, $h = 8$. Show they hold the same volume, name the law the pair witnesses, and then answer the two exam questions: at fixed radius, how many times must the height grow to double the volume; at fixed height, by what factor must the radius grow to double the volume?',
            solution: [
              'Cone A: $V = \\tfrac{1}{3} \\pi \\cdot 36 \\cdot 2 = 24\\pi \\approx 75.3982237$.',
              'Cone B: $V = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 8 = 24\\pi \\approx 75.3982237$ — identical.',
              'The law witnessed: equal volumes force $r^2 h$ constant, so $r \\propto 1/\\sqrt{h}$ — the radius HALVED (6 to 3) demands the height QUADRUPLED (2 to 8), since $\\sqrt{4} = 2$.',
              'Doubling at fixed radius: the skeleton is $r^2 h$ with $r$ frozen, so $V \\propto h$ linearly — the height must grow $\\times 2$. Witness: cone A grown to $h = 4$ gives $\\tfrac{1}{3} \\pi \\cdot 36 \\cdot 4 = 48\\pi = 2 \\cdot 24\\pi$ ✓.',
              'Doubling at fixed height: $V \\propto r^2$, so the radius must grow by $\\sqrt{2}$ — an irrational the exam leaves as $\\sqrt{2}$, because $r^2$ then grows by $(\\sqrt{2})^2 = 2$ exactly. Witness: cone B widened to $r = 6$ gives $\\tfrac{1}{3} \\pi \\cdot 36 \\cdot 8 = 96\\pi = 4 \\cdot 24\\pi$ — four times, so halving BACK to $r = 3$ divides by 4, and the $\\sqrt{2}$ step is the square root of that factor.',
              'Hence equal volumes ($24\\pi$ each, $r \\propto 1/\\sqrt{h}$), $\\times 2$ height for a doubling at fixed radius, $\\sqrt{2}$ radius for a doubling at fixed height.',
            ],
            answer: 'both 24π ≈ 75.3982237 (r ∝ 1/√h); fixed r: height × 2; fixed h: radius × √2.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'An inverted cone ($r = 6$, $h = 12$) stands on its apex with water poured in to depth 6. Find the water radius, the water volume, the fraction of the cone the water occupies, and the volume of the empty frustum above it — each number verified by a second machine where one exists.',
            solution: [
              'Similar triangles: the water surface at depth 6 is a circle parallel to the rim, so $r_w / 6 = 6/12$ and $r_w = 3$.',
              'Water volume: $V = \\tfrac{1}{3} \\pi r_w^2 \\cdot 6 = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 6 = 18\\pi \\approx 56.5486678$.',
              'Fraction of the cone: the water cone is the whole cone at linear scale $6/12 = 1/2$, so the volume fraction is $(1/2)^3 = 1/8$ — cross-check: $18\\pi / 144\\pi = 1/8$ ✓, where the whole cone is $\\tfrac{1}{3} \\pi \\cdot 36 \\cdot 12 = 144\\pi \\approx 452.3893421$.',
              'Empty part: $144\\pi - 18\\pi = 126\\pi \\approx 395.8406744$.',
              'Second machine on the empty part: it is a frustum ($R = 6$, $r = 3$, $h = 6$), so $V = \\pi \\cdot 6/3 \\cdot (36 + 9 + 18) = 2\\pi \\cdot 63 = 126\\pi$ ✓ — the two machines agree to the digit.',
              'Hence water radius 3, water $18\\pi \\approx 56.5486678$, fraction $1/8$, empty frustum $126\\pi \\approx 395.8406744$ — every claim double-checked.',
            ],
            answer: 'r_w = 3; V_water = 18π ≈ 56.5486678; fraction (1/2)³ = 1/8; empty frustum 126π ≈ 395.8406744.',
            figures: [
              {
                caption: 'Solved on the figure: the inverted cone ($r = 6$, $h = 12$) with water to depth 6 — the similar triangles $r_w/6 = 6/12$ force $r_w = 3$, the water cone holds $\\tfrac{1}{3}\\pi \\cdot 9 \\cdot 6 = 18\\pi \\approx 56.5486678$, one eighth of $144\\pi$, and the empty frustum holds $126\\pi \\approx 395.8406744$, verified by the direct frustum machine.',
                svg: geo103Sol4('The solved water fill: an inverted cone standing on its apex with base radius 6 and height 12, teal water filled to depth 6 with water surface radius 3 marked, similar triangles labelled, and a certificate column showing the water volume 18 pi about 56.5486678, the one-eighth fraction, and the empty frustum 126 pi about 395.8406744.'),
              },
            ],
          },
          {
            q: 'The conical tent of Illustration 1 ($r = 6$ m, $h = 8$ m) is quoted by a vendor: canvas for the curved side, floor left to the ground, air at 18 m³ per person. Price all three claims honestly, including the largest whole number of persons the tent honestly holds.',
            solution: [
              'Slant first: $l = \\sqrt{6^2 + 8^2} = 10$ — the 6-8-10 elevation triangle, proved by Pythagoras.',
              'Canvas (curved side only): $\\text{CSA} = \\pi r l = \\pi \\cdot 6 \\cdot 10 = 60\\pi \\approx 188.4955592$ m².',
              'Floor: $\\pi r^2 = 36\\pi \\approx 113.0973355$ m² of earth — NOT canvas; the vendor who bills it is billing the ground.',
              'Air: $V = \\tfrac{1}{3} \\pi r^2 h = \\tfrac{1}{3} \\pi \\cdot 36 \\cdot 8 = 96\\pi \\approx 301.5928947$ m³.',
              'Persons: $96\\pi / 18 \\approx 16.7551608$ — the honest floor is 16 whole persons.',
              'The floor\u2019s proof by contradiction: 16 persons demand $16 \\cdot 18 = 288 \\le 301.5928947$ ✓, but 17 demand $17 \\cdot 18 = 306 > 301.5928947$ — the seventeenth person suffocates by 4.4071053 m³; rounding UP sells a tent that does not exist.',
              'Hence canvas $60\\pi \\approx 188.4955592$ m², unbought floor $36\\pi$, capacity 16 persons — every claim carrying its unit and its honesty.',
            ],
            answer: 'canvas 60π ≈ 188.4955592 m²; floor 36π (not canvas); air 96π ≈ 301.5928947 m³; 16 whole persons (16·18 = 288 fits, 17·18 = 306 does not).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'The drinking glass of Illustration 2: rim radius $R = 2$ cm, base radius $r = 1$ cm, height $h = 14$ cm. Price its capacity by the direct frustum machine AND by completion, present the two-route agreement as a witness table, and state the capacity in millilitres with the unit chain made explicit.',
            solution: [
              'Direct machine: $V = \\pi h/3 \\cdot (R^2 + r^2 + R r) = \\pi \\cdot 14/3 \\cdot (4 + 1 + 2) = \\pi \\cdot 14/3 \\cdot 7 = 98\\pi/3 \\approx 102.6253600$ cm³.',
              'Completion height: $H = h R/(R - r) = 14 \\cdot 2/1 = 28$ cm.',
              'Big cone: $\\tfrac{1}{3} \\pi \\cdot 4 \\cdot 28 = 112\\pi/3 \\approx 117.2861257$ cm³.',
              'Small cone removed (radius 1, height 14): $\\tfrac{1}{3} \\pi \\cdot 1 \\cdot 14 = 14\\pi/3 \\approx 14.6607657$ cm³.',
              'Subtract: $112\\pi/3 - 14\\pi/3 = 98\\pi/3 \\approx 102.6253600$ ✓ — the two routes land on the same digit.',
              'Witness table of the glass: direct $98\\pi/3$; completion $112\\pi/3 - 14\\pi/3 = 98\\pi/3$; agreement exact because the algebra forces it, not because the arithmetic was lucky.',
              'Unit chain: 1 cm³ of water reads as 1 ml, so the capacity is $98\\pi/3 \\approx 102.6253600$ ml — just over the classic 100 ml shot.',
              'Hence $V = 98\\pi/3 \\approx 102.6253600$ ml, certified two ways.',
            ],
            answer: 'direct 98π/3 ≈ 102.6253600 cm³; completion 112π/3 − 14π/3 = 98π/3 ✓; capacity ≈ 102.6253600 ml.',
          },
          {
            q: 'The reservoir witness ($R = 4$, $r = 2$, $h = 6$) must be reported to the water authority: wall length, wetted curved surface, capacity, sheet metal for a CLOSED lid and for an OPEN top. Price all five, with the slant earned and the closed-versus-open swing stated as an exact multiple of $\\pi$.',
            solution: [
              'Wall\u2019s right triangle: legs $h = 6$ and $R - r = 2$, so $l = \\sqrt{36 + 4} = \\sqrt{40} = 2\\sqrt{10} \\approx 6.3245553$ m.',
              'Wetted curved surface: $\\text{CSA} = \\pi (R + r) l = \\pi \\cdot 6 \\cdot 2\\sqrt{10} = 12\\sqrt{10}\\,\\pi \\approx 119.2150592$ m².',
              'Capacity: $V = \\pi h/3 \\cdot (R^2 + r^2 + R r) = \\pi \\cdot 6/3 \\cdot (16 + 4 + 8) = 2\\pi \\cdot 28 = 56\\pi \\approx 175.9291886$ m³ — the completion route ($H = 12$, $64\\pi - 8\\pi$) certifies the same digit.',
              'CLOSED lid: $\\text{TSA} = \\text{CSA} + \\pi R^2 + \\pi r^2 = 12\\sqrt{10}\\,\\pi + 16\\pi + 4\\pi = \\pi (20 + 12\\sqrt{10}) \\approx 182.0469123$ m².',
              'OPEN top: $\\text{TSA} = \\text{CSA} + \\pi R^2 = \\pi (16 + 12\\sqrt{10}) \\approx 169.4805416$ m².',
              'The swing: closed minus open $= \\pi r^2 = 4\\pi \\approx 12.5663706$ m² — the top disc alone; reading comprehension (is the reservoir lidded?) is worth exactly $4\\pi$ of sheet metal.',
              'Hence $l = 2\\sqrt{10} \\approx 6.3245553$ m, CSA $12\\sqrt{10}\\,\\pi \\approx 119.2150592$ m², capacity $56\\pi \\approx 175.9291886$ m³, closed $\\approx 182.0469123$ m², open $\\approx 169.4805416$ m², swing $4\\pi \\approx 12.5663706$ m².',
            ],
            answer: 'l = 2√10 ≈ 6.3245553 m; CSA 12√10 π ≈ 119.2150592 m²; V = 56π ≈ 175.9291886 m³; closed π(20+12√10) ≈ 182.0469123 m²; open π(16+12√10) ≈ 169.4805416 m²; swing 4π ≈ 12.5663706 m².',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. formula cards + terms + closing                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The one-third law (pyramid and cone)',
      latex: 'V = \\tfrac{1}{3} \\, B \\, h',
      note: 'witnesses: edge-6 cube dissection $216 \\to 72 + 72 + 72$; edge 9: $729 \\to 243$ each; edge 12: $1728 \\to 576$ each; the general case flagged honestly to Integral Calculus — the special case is proved, never faked',
    },
    {
      kind: 'formula',
      name: 'The square-pyramid census machine',
      latex: 'V = \\tfrac{1}{3} a^2 h, \\quad s = \\sqrt{h^2 + (a/2)^2}, \\quad \\text{LSA} = \\tfrac{1}{2} P s',
      note: 'census witness $a = 10$, $h = 12$: V = 400, $s = 13$ (5-12-13), LSA = 260, TSA = 360; the edge slant $e = \\sqrt{194} \\approx 13.9283883$ prices edges, never faces (trap LSA 278.5677655)',
    },
    {
      kind: 'formula',
      name: 'The right circular cone',
      latex: 'l^2 = h^2 + r^2, \\quad V = \\tfrac{1}{3} \\pi r^2 h, \\quad \\text{CSA} = \\pi r l, \\quad \\text{TSA} = \\pi r (r + l)',
      note: '6-8-10 witness: $l = 10$, V = $96\\pi \\approx 301.5928947$, CSA = $60\\pi \\approx 188.4955592$, TSA = $96\\pi$ — the V = TSA equality is a coincidence of the family, verified and named',
    },
    {
      kind: 'formula',
      name: 'The unroll certificate (cone CSA)',
      latex: '\\text{arc} = 2\\pi r, \\quad \\theta = \\tfrac{r}{l} \\cdot 360^{\\circ}, \\quad \\text{sector area} = \\pi l^2 \\cdot \\tfrac{\\theta}{360^{\\circ}} = \\pi r l',
      note: 'witness: $r = 6$, $l = 10$ — arc $12\\pi \\approx 37.6991118$, angle $216^{\\circ}$, sector area $60\\pi \\approx 188.4955592$ = CSA, closing both ways',
    },
    {
      kind: 'formula',
      name: 'The frustum (direct machine and completion)',
      latex: 'V = \\tfrac{\\pi h}{3} (R^2 + r^2 + R r), \\quad l = \\sqrt{h^2 + (R - r)^2}, \\quad \\text{CSA} = \\pi (R + r) \\, l',
      note: 'witness $R = 4$, $r = 2$, $h = 6$: $l = 2\\sqrt{10} \\approx 6.3245553$, CSA $12\\sqrt{10}\\,\\pi \\approx 119.2150592$, V = $56\\pi \\approx 175.9291886$; completion: $H = hR/(R - r) = 12$, $64\\pi - 8\\pi$ agrees; TSA closed $\\pi (20 + 12\\sqrt{10}) \\approx 182.0469123$, open $\\pi (16 + 12\\sqrt{10}) \\approx 169.4805416$',
    },
    {
      kind: 'formula',
      name: 'The cone ratio laws (and the slice machine)',
      latex: 'r \\text{ fixed}: V \\propto h; \\quad h \\text{ fixed}: V \\propto r^2; \\quad V \\text{ fixed}: r \\propto 1/\\sqrt{h}; \\quad \\text{fill at depth } d: \\; r_w = \\tfrac{d}{h} r, \\; V_w = \\left(\\tfrac{d}{h}\\right)^3 V',
      note: 'witnesses: $r = 6, h = 2$ and $r = 3, h = 8$ both $24\\pi \\approx 75.3982237$; water at depth 4 of the $r = 6$, $h = 12$ cone: $16\\pi/3 \\approx 16.7551608$, exactly $1/27$ of $144\\pi$',
    },
    {
      kind: 'terms',
      items: [
        { term: 'pyramid', def: 'The prism\u2019s pointed sibling: a base polygon with triangular faces rising to one apex. Its volume is $\\tfrac{1}{3} B h$ — the one-third law — proved exactly for the cube\u2019s three-pyramid dissection (edge 6: 72 each; edge 9: 243 each; edge 12: 576 each) and flagged to calculus in general.' },
        { term: 'apex', def: 'The point where every face of a pointed solid meets: the pyramid\u2019s vertex over the base centre, the cone\u2019s tip on the axis. The completion machine reconstructs a frustum\u2019s apex (at height $H = hR/(R - r)$ above the base) and the dissection\u2019s three pyramids share one at a cube corner.' },
        { term: 'slant height', def: 'A length measured ALONG a sloped face, never vertically. Two distinct slants wear one word: the face slant $s$ (apex to side midpoint, $s = \\sqrt{h^2 + (a/2)^2}$) prices lateral area; the edge slant $e$ (apex to corner, $e = \\sqrt{h^2 + (a\\sqrt{2}/2)^2} = \\sqrt{194} \\approx 13.9283883$ in the census) prices edges only. The cone\u2019s slant $l = \\sqrt{h^2 + r^2}$ unrolls into the sector\u2019s radius.' },
        { term: 'unrolled sector', def: 'The cone\u2019s curved side flattened: a sector of radius $l$ whose arc wraps the base ($2\\pi r$), whose angle is $\\theta = (r/l) \\cdot 360^{\\circ}$ (216° in the census), and whose area $\\pi l^2 (\\theta/360^{\\circ})$ equals $\\pi r l$ — the certificate that derives CSA instead of asserting it.' },
        { term: 'frustum', def: 'What remains when a plane parallel to the base slices off a cone\u2019s or pyramid\u2019s top: two parallel faces, similar shapes, a trapezoid profile. Volume $\\tfrac{\\pi h}{3}(R^2 + r^2 + Rr)$; the cross term $Rr$ is its signature — the mean-radius shortcut $54\\pi$ misses the reservoir\u2019s true $56\\pi$.' },
        { term: 'similar-triangle completion', def: 'The frustum\u2019s second route: extend the walls to rebuild the removed cone. The similarity ratio $r/R$ splits everything in half for the 4/2/6 reservoir ($H = 12$, slants $4\\sqrt{10}$ and $2\\sqrt{10}$, volumes $64\\pi$ and $8\\pi$), and the subtraction certifies the direct formula by the difference of cubes $(64 - 8)/2 = 16 + 8 + 4$.' },
        { term: 'three-pyramids dissection', def: 'The special-case proof of the one-third law: a cube splits along its main diagonal spine into three congruent square-base pyramids, so each carries exactly $b^3/3$ ($216 \\to 72$, $729 \\to 243$, $1728 \\to 576$). What it proves is the special case; the general pyramid\u2019s one-third law belongs to Integral Calculus, and this lesson flags the debt honestly.' },
        { term: 'one-third law', def: 'Pyramid and cone hold exactly one third of the circumscribing prism and cylinder on the same base and height: $\\tfrac{1}{3} B h$ and $\\tfrac{1}{3} \\pi r^2 h$. Dissection proves it for the cube\u2019s pyramids; the cylinder comparison (tent air $96\\pi$ against $288\\pi$) makes it a ratio; Cavalieri and the slice machine carry it to the whole family.' },
        { term: 'glue law', def: 'The edge-matching clause of every unroll: when a curved side is flattened, its boundary arc must re-wrap the rim exactly — the cone\u2019s sector arc equals the base circumference ($12\\pi = 12\\pi$). It is what turns the sector\u2019s arbitrary angle into the pinned $\\theta = (r/l) \\cdot 360^{\\circ}$ and makes the certificate close both ways.' },
        { term: 'witness', def: 'A worked example whose every digit is recomputed by two independent machines, so agreement certifies the method rather than the arithmetic: the tent\u2019s V = TSA ($96\\pi$ both), the reservoir\u2019s $56\\pi$ by completion and direct formula, the water\u2019s $126\\pi$ frustum priced by subtraction and direct machine, the ratio pair\u2019s $24\\pi$ twice.' },
        { term: 'aptitude register', def: 'The exam-translation table of Section 6: a story names a solid (tent = cone, bucket = frustum, heap = cone), a machine (canvas = CSA, capacity = V, sheet metal = TSA with the open-top check), and a unit chain (cubic metres to litres at 1000 : 1, cubic centimetres to millilitres at 1 : 1) — name all three before any arithmetic.' },
        { term: 'slice machine', def: 'Lesson 10.1\u2019s linear radius law returning for partial fills: a horizontal cut of an inverted cone at depth $d$ has radius $r_w = (d/h) \\, r$, and the water cone holds $((d/h))^3$ of the volume — depth 4 of the $r = 6$, $h = 12$ cone: radius 2, $16\\pi/3 \\approx 16.7551608$, one twenty-seventh of the cone; depth 6: radius 3, $18\\pi$, one eighth.' },
      ],
    },
    {
      kind: 'para',
      text: 'The pointed family\u2019s ledger, balanced one last time. Proved here, from planar geometry only: the cone\u2019s elevation Pythagoras $l^2 = h^2 + r^2$, the unroll certificate CSA = πrl (arc = circumference, angle 216°, sector area 60π closing both ways), the ratio laws from the skeleton r² h with the 24π pair standing on the table, and the three-pyramids dissection 216 = 72 + 72 + 72 — the one-third law in the special case, with the general case flagged to calculus and never faked. Derived, not asserted: the frustum\u2019s direct formula, earned from the completion algebra by the difference of cubes, and certified at 56π by two routes on the reservoir. Priced and worn: the tent\u2019s canvas 60π ≈ 188.4955592 m² with its honest 16-person floor, the glass\u2019s 98π/3 ≈ 102.6253600 ml, the water\u2019s 16π/3 ≈ 16.7551608 at one twenty-seventh of its cone. What carries forward is the family\u2019s remaining member: the sphere, the round family\u2019s crown — no apex, no edges, every slice a circle, every cross-section a disc or a point, the only solid whose shadow is a great circle from every direction. Lesson 10.4 gives it the census it deserves: the slice law ρ² = R² − d², the volume ⁴⁄₃πR³ that the cone\u2019s one-third arithmetic only hints at, and the hemisphere balances that finish the solid round of the chapter\u2019s portrait.',
    },
  ],
}

/* ================================================================== */
/* lesson 10.4 — from docs/research/geo-ch10-wip/part-geo104.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — mid rose family,    */
/* hue-shifted to the sphere-and-combinations chapter)                 */
/* ------------------------------------------------------------------ */
const c104 = {
  ink: '#14532d', // primary text — deep violet ink
  mid: '#be123c', // mid rose — axes, shapes, structure
  teal: '#0f766e', // captions, secondary structure, water lines
  amber: '#b45309', // sums, motion arrows, connectors
  orange: '#c2410c', // ticks, highlights, key values
  red: '#b91c1c', // centres, hidden-face deaths, the impossible ✗
  green: '#15803d', // verdicts, EXACT flags, the honest yes
  panel: '#ffe4e6', // rose tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#fecdd3', // light separators (bar fills, water)
  faint: '#fb7185', // faint arcs, grids
  white: '#ffffff',
  paper: '#fff1f2',
} // mid rose — axes, shapes, structure
const f104 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo104 SVG helpers (plain text only — no $, minus is U+2212;        */
/* every figure ships role="img" + <title> + <desc>)                   */
/* ------------------------------------------------------------------ */
const geo104Txt = (
  x: number, y: number, s: string,
  size = 13, color = c104.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo104Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c104.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo104Dot = (x: number, y: number, color = c104.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo104Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 1.8, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** ellipse (the 3-D disc: equators, flat faces, tank rims) */
const geo104Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill: string, fillOp: number, stroke: string, w = 1.8, dash = '',
): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo104Circ = (cx: number, cy: number, r: number, color = c104.mid, w = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo104Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo104Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo104RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c104.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** the death mark ×: two short crossing strokes (a hidden face dies here) */
const geo104Cross = (x: number, y: number, s = 7, color = c104.red, w = 1.8): string =>
  geo104Line(x - s, y - s, x + s, y + s, color, w) + geo104Line(x - s, y + s, x + s, y - s, color, w)

const geo104Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the semicircle-to-sphere sweep (r = 5)             */
/* ------------------------------------------------------------------ */
const geo104B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE SEMICIRCLE SWEEPS INTO THE SPHERE', 13, c104.ink, 'middle', '700'))
  // left panel: the semicircle of radius 5 about its diameter (u = 26, r_px = 130)
  const cxL = 185, cyL = 240, rL = 130
  parts.push(`<path d="M ${(cxL - rL).toFixed(1)} ${cyL} A ${rL} ${rL} 0 0 1 ${(cxL + rL).toFixed(1)} ${cyL} Z" fill="${c104.panel}" fill-opacity="0.4" stroke="none"/>`)
  parts.push(`<path d="M ${(cxL - rL).toFixed(1)} ${cyL} A ${rL} ${rL} 0 0 1 ${(cxL + rL).toFixed(1)} ${cyL}" fill="none" stroke="${c104.mid}" stroke-width="1.8" stroke-linecap="round"/>`)
  parts.push(geo104Line(cxL - rL - 18, cyL, cxL + rL + 18, cyL, c104.teal, 1.8, '7 5'))
  // rotation hint: dashed ellipse with two arrowheads (computed tangents)
  parts.push(geo104Ell(cxL, cyL, rL + 20, 24, 'none', 0, c104.faint, 1.8, '5 6'))
  const hA = 208 * Math.PI / 180, hB = 332 * Math.PI / 180
  const hxA = cxL + (rL + 20) * Math.cos(hA), hyA = cyL + 24 * Math.sin(hA)
  const hxB = cxL + (rL + 20) * Math.cos(hB), hyB = cyL + 24 * Math.sin(hB)
  const dA = Math.atan2(24 * Math.cos(hA), -(rL + 20) * Math.sin(hA)) * 180 / Math.PI
  const dB = Math.atan2(24 * Math.cos(hB), -(rL + 20) * Math.sin(hB)) * 180 / Math.PI
  parts.push(geo104Head(hxA, hyA, dA, c104.amber, 8), geo104Head(hxB, hyB, dB, c104.amber, 8))
  // radius mark r = 5 to the arc at screen angle −58°
  const rx = cxL + rL * Math.cos((-58 * Math.PI) / 180), ry = cyL + rL * Math.sin((-58 * Math.PI) / 180)
  parts.push(geo104Line(cxL, cyL, rx, ry, c104.ink, 2))
  parts.push(geo104Dot(cxL, cyL, c104.red, 4))
  parts.push(geo104Txt(238, 178, 'r = 5', 12, c104.ink))
  parts.push(geo104Txt(cxL, 282, 'the diameter is the rotation axis', 11.5, c104.teal))
  parts.push(geo104Txt(cxL, 320, 'one half-turn paints every circle of latitude', 11.5, c104.amber))
  parts.push(geo104Txt(cxL, 344, 'LEFT: the generator · RIGHT: the swept solid', 11.5, c104.teal))
  // right panel: the sphere, equator dashed, r = 5 marked
  const cxR = 475, cyR = 240
  parts.push(geo104Circ(cxR, cyR, rL, c104.mid, 2))
  parts.push(geo104Ell(cxR, cyR, rL, 34, 'none', 0, c104.teal, 2, '6 5'))
  parts.push(geo104Line(cxR, cyR, cxR - 92, cyR - 92, c104.ink, 2))
  parts.push(geo104Dot(cxR, cyR, c104.red, 4))
  parts.push(geo104Txt(400, 168, 'r = 5', 12, c104.ink))
  parts.push(geo104Txt(cxR, 296, 'the equator: the great circle of 10.1', 11.5, c104.teal))
  parts.push(geo104Txt(cxR, 320, 'no edges · no vertices · no flat face', 11.5, c104.amber))
  parts.push(geo104Txt(320, 404, '10.1 swept the r = 5 semicircle into V = 500π/3 ≈ 523.5987756; this lesson prices the skin', 12, c104.teal))
  return geo104Svg(640, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the band idea and the four-great-discs identity    */
/* ------------------------------------------------------------------ */
const geo104B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE BAND IDEA — THE SKIN PRICES BY HEIGHT ALONE', 13, c104.ink, 'middle', '700'))
  const cx = 300, cy = 222, R = 120 // R = 5 at u = 24
  // the projected band: horizontal strip y = 150..198 ∩ the disc (computed)
  const y1 = 198, y2 = 150
  const rx1 = Math.sqrt(R * R - (cy - y1) ** 2), rx2 = Math.sqrt(R * R - (cy - y2) ** 2)
  parts.push(`<path d="M ${(cx - rx2).toFixed(1)} ${y2} L ${(cx + rx2).toFixed(1)} ${y2} A ${R} ${R} 0 0 1 ${(cx + rx1).toFixed(1)} ${y1} L ${(cx - rx1).toFixed(1)} ${y1} A ${R} ${R} 0 0 1 ${(cx - rx2).toFixed(1)} ${y2} Z" fill="${c104.panel}" fill-opacity="0.6" stroke="none"/>`)
  parts.push(geo104Circ(cx, cy, R, c104.mid, 2))
  // latitude ellipses (dashed) + equator (solid)
  parts.push(geo104Ell(cx, y2, rx2, rx2 * 0.25, 'none', 0, c104.teal, 2, '6 5'))
  parts.push(geo104Ell(cx, y1, rx1, rx1 * 0.25, 'none', 0, c104.teal, 2, '6 5'))
  parts.push(geo104Ell(cx, cy, R, 30, 'none', 0, c104.amber, 1.8))
  // band height dimension, drawn OUTSIDE the sphere to the right (the arcs
  // criss-cross the band interior, so no in-band label seat exists):
  // extension lines from the two cutting planes, arrow between, label clear
  parts.push(geo104Line(cx + rx2 + 6, y2, 452, y2, c104.faint, 1.4))
  parts.push(geo104Line(cx + rx1 + 6, y1, 452, y1, c104.faint, 1.4))
  parts.push(geo104Line(446, y2, 446, y1, c104.orange, 1.8))
  parts.push(geo104Head(446, y1, 90, c104.orange, 7), geo104Head(446, y2, -90, c104.orange, 7))
  parts.push(geo104Txt(456, 178, 'h = 2', 12, c104.orange, 'start'))
  // radius mark to lower right (label seated below-right of the radius
  // endpoint, clear of the outline and of the external dimension)
  const rr = (20 * Math.PI) / 180
  parts.push(geo104Line(cx, cy, cx + R * Math.cos(rr), cy + R * Math.sin(rr), c104.ink, 2))
  parts.push(geo104Dot(cx, cy, c104.red, 4))
  parts.push(geo104Txt(cx + 116, cy + 62, 'R = 5', 12, c104.ink, 'start'))
  // captions stacked BELOW the sphere (the circle bottom is y = 342 — the
  // old seats at y = 292/316 sat inside the disc and crossed the outline)
  parts.push(geo104Txt(300, 362, 'the great circle: disc area πR² = 25π ≈ 78.5398163', 11.5, c104.amber))
  parts.push(geo104Txt(300, 384, 'the band of height h = 2: curved area 2πRh = 20π ≈ 62.8318531', 11.5, c104.teal))
  parts.push(geo104Txt(320, 414, 'whole skin = band of height 10: 2π·5·10 = 100π ≈ 314.1592654 = 4 × 25π — four great discs', 12, c104.ink))
  parts.push(geo104Txt(320, 436, 'the band law 2πRh is STATED here and verified at its endpoints; its proof is one line of Integral Calculus', 11.5, c104.teal))
  return geo104Svg(640, 458, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the hemisphere face census (r = 6)                 */
/* ------------------------------------------------------------------ */
const geo104Hemi = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE HEMISPHERE FACE CENSUS — DOME PLUS DISC', 13, c104.ink, 'middle', '700'))
  const cx = 320, cy = 242, r = 96, ry = 22 // r = 6 at u = 16
  parts.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} A ${r} ${ry} 0 0 1 ${cx - r} ${cy} Z" fill="${c104.panel}" fill-opacity="0.45" stroke="none"/>`)
  parts.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${c104.mid}" stroke-width="1.8" stroke-linecap="round"/>`)
  parts.push(geo104Ell(cx, cy, r, ry, c104.sep, 0.9, c104.mid, 1.8))
  parts.push(geo104Line(cx, cy, cx + r, cy, c104.ink, 2))
  parts.push(geo104Dot(cx, cy, c104.red, 4))
  parts.push(geo104Txt(cx + r + 8, cy + 4, 'r = 6', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 128, 'the dome: half the skin = 2πr² = 72π ≈ 226.1946711', 12.5, c104.mid))
  parts.push(geo104Txt(320, 306, 'the flat disc face: πr² = 36π ≈ 113.0973355', 12.5, c104.teal))
  parts.push(geo104Txt(320, 340, 'closed hemisphere: TSA = 2πr² + πr² = 3πr² = 108π ≈ 339.2920066', 13, c104.ink, 'middle', '700'))
  parts.push(geo104Txt(320, 368, 'V = (2/3)πr³ = 144π ≈ 452.3893421 — exactly half the sphere’s flesh', 12, c104.teal))
  return geo104Svg(640, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the Archimedes certificate at R = 3                */
/* ------------------------------------------------------------------ */
const geo104Arch = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE ARCHIMEDES CERTIFICATE — SPHERE IN ITS CIRCUMSCRIBING CYLINDER (R = 3)', 12.5, c104.ink, 'middle', '700'))
  const cx = 320, top = 150, bot = 306, rx = 78, ry = 18 // R = 3 at u = 26; height 6u = 156
  parts.push(`<path d="M ${cx - rx} ${top} L ${cx + rx} ${top} L ${cx + rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx - rx} ${bot} Z" fill="${c104.panel}" fill-opacity="0.35" stroke="none"/>`)
  parts.push(geo104Line(cx - rx, top, cx - rx, bot, c104.mid, 1.8), geo104Line(cx + rx, top, cx + rx, bot, c104.mid, 1.8))
  parts.push(geo104Ell(cx, top, rx, ry, c104.white, 0.55, c104.mid, 1.8))
  parts.push(`<path d="M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot}" fill="none" stroke="${c104.mid}" stroke-width="1.8"/>`)
  parts.push(geo104Circ(cx, 228, 78, c104.ink, 2))
  parts.push(geo104Ell(cx, 228, 78, 17, 'none', 0, c104.teal, 1.8, '6 5'))
  const ra = ((-35) * Math.PI) / 180
  parts.push(geo104Line(cx, 228, cx + 78 * Math.cos(ra), 228 + 78 * Math.sin(ra), c104.ink, 2))
  parts.push(geo104Dot(cx, 228, c104.red, 4))
  parts.push(geo104Txt(352, 205, 'R = 3', 12, c104.ink, 'middle'))
  parts.push(geo104Txt(406, 236, 'h = 6 = 2R', 12, c104.teal, 'start'))
  parts.push(geo104Txt(30, 176, 'V sphere = 36π ≈ 113.0973355', 12, c104.ink, 'start'))
  parts.push(geo104Txt(30, 200, 'V cyl = 54π ≈ 169.6460033', 12, c104.ink, 'start'))
  parts.push(geo104Txt(30, 224, '3 × 36π = 2 × 54π — 2 : 3 EXACT', 12, c104.green, 'start', '700'))
  parts.push(geo104Txt(610, 176, 'SA sphere = 36π ≈ 113.0973355', 12, c104.ink, 'end'))
  parts.push(geo104Txt(610, 200, 'TSA cyl = 54π ≈ 169.6460033', 12, c104.ink, 'end'))
  parts.push(geo104Txt(610, 224, '3 × 36π = 2 × 54π — 2 : 3 EXACT', 12, c104.green, 'end', '700'))
  parts.push(geo104Txt(320, 368, 'both the volume AND the total surface area sit at exactly 2 : 3 — checked to the digit by 3 × 36π = 2 × 54π', 12, c104.ink))
  parts.push(geo104Txt(320, 392, 'Archimedes proved the ratio in On the Sphere and Cylinder (c. 225 BCE); the cylinder-and-sphere figure', 12, c104.teal))
  parts.push(geo104Txt(320, 410, 'was carved on his tomb, as Plutarch records — verified history, no folklore needed', 12, c104.teal))
  parts.push(geo104Txt(320, 440, 'the two formulas stay calculus-owned; the 2 : 3 relation is exact algebra standing on them', 11.5, c104.amber))
  return geo104Svg(640, 458, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the capsule (r = 3, h = 10), hidden faces marked   */
/* ------------------------------------------------------------------ */
const geo104Capsule = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE CAPSULE — CYLINDER r = 3, h = 10 WITH TWO HEMISPHERICAL CAPS', 12.5, c104.ink, 'middle', '700'))
  const xL = 290, xR = 356, yT = 160, yB = 270, r = 33
  parts.push(`<path d="M ${xL} ${yT} L ${xR} ${yT} A ${r} ${r} 0 0 1 ${xR} ${yB} L ${xL} ${yB} A ${r} ${r} 0 0 1 ${xL} ${yT} Z" fill="${c104.panel}" fill-opacity="0.4" stroke="${c104.mid}" stroke-width="1.8" stroke-linejoin="round"/>`)
  // the two flat faces die (dashed red seams + crosses)
  parts.push(geo104Line(xL, yT, xL, yB, c104.red, 1.8, '5 4'), geo104Line(xR, yT, xR, yB, c104.red, 1.8, '5 4'))
  parts.push(geo104Cross(xL, 215, 8), geo104Cross(xR, 215, 8))
  // dimensions
  parts.push(geo104Line(xL, 140, xR, 140, c104.amber, 2))
  parts.push(geo104Head(xL, 140, 180, c104.amber, 7), geo104Head(xR, 140, 0, c104.amber, 7))
  parts.push(geo104Txt((xL + xR) / 2, 132, 'h = 10', 12, c104.amber))
  parts.push(geo104Line(xR, 215, xR + r, 215, c104.ink, 2))
  parts.push(geo104Dot(xR, 215, c104.red, 3.5))
  parts.push(geo104Txt(418, 219, 'r = 3', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 315, 'V = 90π + 36π = 126π ≈ 395.8406744 (volume adds — nothing is lost)', 12.5, c104.ink))
  parts.push(geo104Txt(320, 340, 'TSA = 60π + 36π = 96π ≈ 301.5928947 — both flat faces die (×)', 12.5, c104.ink, 'middle', '700'))
  return geo104Svg(640, 358, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the toy: cone on hemisphere, junction flats marked */
/* ------------------------------------------------------------------ */
const geo104Toy = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE TOY — CONE r = 3, h = 5 ON A HEMISPHERE r = 3', 12.5, c104.ink, 'middle', '700'))
  const ax = 320, yT = 100, yJ = 210, r = 66, ry = 14
  parts.push(geo104Poly([[ax, yT], [ax - r, yJ], [ax + r, yJ]], c104.panel, 0.5, c104.mid, 1.8))
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ} A ${r} ${ry} 0 0 1 ${ax - r} ${yJ} Z" fill="${c104.panel2}" fill-opacity="0.55" stroke="none"/>`)
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ}" fill="none" stroke="${c104.mid}" stroke-width="1.8"/>`)
  parts.push(geo104Ell(ax, yJ, r, ry, 'none', 0, c104.red, 2, '6 4'))
  parts.push(geo104Cross(280, yJ, 8), geo104Cross(360, yJ, 8))
  parts.push(geo104Line(ax, yT, ax, yJ, c104.teal, 1.8, '5 4'))
  parts.push(geo104Txt(356, 132, 'h = 5', 12, c104.teal, 'start'))
  parts.push(geo104Line(ax, yJ, ax + r, yJ, c104.ink, 2))
  parts.push(geo104Txt(398, 224, 'r = 3', 12, c104.ink, 'start'))
  const mx = (ax + ax + r) / 2, my = (yT + yJ) / 2
  parts.push(geo104Dot(mx, my, c104.orange, 3.5))
  parts.push(geo104Txt(398, 152, 'l = √34 ≈ 5.8309519', 12, c104.orange, 'start'))
  parts.push(geo104Txt(320, 330, 'V = 15π + 18π = 33π ≈ 103.6725576 (volume adds)', 12.5, c104.ink))
  parts.push(geo104Txt(320, 354, 'TSA = πrl + 2πr² = π(18 + 3√34) ≈ 111.5040947', 12.5, c104.ink, 'middle', '700'))
  parts.push(geo104Txt(320, 378, 'the cone skin and the dome live; the two junction flats die (×)', 12, c104.teal))
  return geo104Svg(640, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the tent: cylinder + cone roof (r = 3)             */
/* ------------------------------------------------------------------ */
const geo104Tent = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE TENT — CYLINDER r = 3, h = 5 UNDER A CONE r = 3, h = 4 (l = 5)', 12.5, c104.ink, 'middle', '700'))
  const ax = 320, yC = 110, yJ = 178, yB = 263, r = 51, ry = 13
  parts.push(`<path d="M ${ax - r} ${yJ} L ${ax + r} ${yJ} L ${ax + r} ${yB} A ${r} ${ry} 0 0 1 ${ax - r} ${yB} Z" fill="${c104.panel2}" fill-opacity="0.4" stroke="none"/>`)
  parts.push(geo104Line(ax - r, yJ, ax - r, yB, c104.mid, 1.8), geo104Line(ax + r, yJ, ax + r, yB, c104.mid, 1.8))
  parts.push(`<path d="M ${ax - r} ${yB} A ${r} ${ry} 0 0 0 ${ax + r} ${yB}" fill="none" stroke="${c104.mid}" stroke-width="1.8"/>`)
  parts.push(geo104Poly([[ax, yC], [ax - r, yJ], [ax + r, yJ]], c104.panel, 0.5, c104.mid, 1.8))
  parts.push(geo104Ell(ax, yJ, r, ry, 'none', 0, c104.red, 2, '5 4'))
  parts.push(geo104Cross(300, yJ, 7))
  parts.push(geo104Line(ax, yC, ax, yJ, c104.teal, 1.8, '5 4'))
  parts.push(geo104Txt(356, 124, 'h = 4', 12, c104.teal, 'start'))
  parts.push(geo104Dot((ax + ax + r) / 2, (yC + yJ) / 2, c104.orange, 3.5))
  parts.push(geo104Txt(378, 140, 'l = 5 (3-4-5)', 12, c104.orange, 'start'))
  parts.push(geo104Line(249, yJ, 249, yB, c104.amber, 2))
  parts.push(geo104Head(249, yJ, 90, c104.amber, 7), geo104Head(249, yB, -90, c104.amber, 7))
  parts.push(geo104Txt(242, 224, 'h = 5', 12, c104.amber, 'end'))
  parts.push(geo104Line(ax, yB, ax + r, yB, c104.ink, 2))
  parts.push(geo104Txt(380, 267, 'r = 3', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 330, 'V = 45π + 12π = 57π ≈ 179.0707813 (volume adds)', 12.5, c104.ink))
  parts.push(geo104Txt(320, 354, 'canvas = 30π + 15π = 45π ≈ 141.3716694 — curved skins only (no floor; top disc dies, ×)', 12.5, c104.ink, 'middle', '700'))
  return geo104Svg(640, 372, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — the joined-cubes hidden-face census (8 × 4 × 4)    */
/* ------------------------------------------------------------------ */
const geo104Cubes = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE JOINED-CUBES TRAP — TWO CUBES OF SIDE 4, END TO END', 12.5, c104.ink, 'middle', '700'))
  const x0 = 70, y0 = 170, w = 176, h = 88, dx = 26, dy = -16, seam = x0 + w / 2
  parts.push(geo104Poly([[x0, y0], [x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + dx, y0 + dy]], c104.panel, 0.3, c104.mid, 1.8))
  parts.push(geo104Poly([[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 + dy + h], [x0 + w, y0 + h]], c104.panel2, 0.3, c104.mid, 1.8))
  parts.push(geo104Poly([[x0, y0], [seam, y0], [seam, y0 + h], [x0, y0 + h]], c104.panel, 0.5, c104.mid, 1.8))
  parts.push(geo104Poly([[seam, y0], [x0 + w, y0], [x0 + w, y0 + h], [seam, y0 + h]], c104.panel2, 0.5, c104.mid, 1.8))
  // the dead seam face (one 4×4 square, but TWO faces die)
  parts.push(geo104Poly([[seam, y0], [seam + dx, y0 + dy], [seam + dx, y0 + dy + h], [seam, y0 + h]], c104.red, 0.12, c104.red, 1.8, '5 4'))
  parts.push(geo104Cross(seam + 13, y0 + 44, 8), geo104Cross(seam + 13, y0 + 62, 8))
  // dimension labels
  parts.push(geo104Txt((x0 + seam) / 2, y0 - 22, '4', 12, c104.ink))
  parts.push(geo104Txt((seam + x0 + w) / 2, y0 - 22, '4', 12, c104.ink))
  parts.push(geo104Txt(x0 + w / 2, y0 + h + 20, '8', 12, c104.ink))
  parts.push(geo104Txt(x0 - 10, y0 + h / 2, '4', 12, c104.ink, 'end'))
  // the census arithmetic
  parts.push(geo104Txt(420, 170, 'naive: 96 + 96 = 192', 12, c104.ink, 'start'))
  parts.push(geo104Txt(420, 192, 'the seam kills TWO faces: 16 + 16', 12, c104.red, 'start'))
  parts.push(geo104Txt(420, 214, 'TSA = 160 = 2(32 + 32 + 16)', 12, c104.green, 'start', '700'))
  parts.push(geo104Txt(420, 236, 'V = 64 + 64 = 128 — volume adds', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 298, 'one 4 × 4 square of seam — but TWO faces die, one from each cube', 12, c104.teal))
  return geo104Svg(640, 316, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B9 — melting: sphere r = 4.2 → cylinder r = 6, h 2.744  */
/* ------------------------------------------------------------------ */
const geo104Melt = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'MELTING IS VOLUME CONSERVATION — SPHERE r = 4.2 RECAST AS CYLINDER r = 6, h = 2.744', 12, c104.ink, 'middle', '700'))
  parts.push(geo104Circ(150, 180, 63, c104.mid, 2))
  parts.push(geo104Ell(150, 180, 63, 15, 'none', 0, c104.teal, 1.8, '6 5'))
  parts.push(geo104Line(150, 180, 150 + 63 * Math.cos((-40 * Math.PI) / 180), 180 + 63 * Math.sin((-40 * Math.PI) / 180), c104.ink, 2))
  parts.push(geo104Txt(206, 132, 'r = 4.2', 12, c104.ink, 'start'))
  parts.push(geo104Txt(150, 282, 'sphere r = 4.2', 12.5, c104.ink))
  parts.push(geo104Txt(150, 304, '(4.2)³ = 74.088 → V = 98.784π ≈ 310.3390887', 12, c104.ink))
  parts.push(geo104Line(240, 180, 330, 180, c104.amber, 2))
  parts.push(geo104Head(330, 180, 0, c104.amber, 9))
  parts.push(geo104Txt(285, 164, 'melt + recast', 12, c104.amber, 'middle', '700'))
  parts.push(geo104Txt(285, 200, 'V unchanged', 11.5, c104.amber))
  const rx = 90, ry = 16, top = 160, bot = 201
  parts.push(`<path d="M 350 ${top} L 530 ${top} L 530 ${bot} A ${rx} ${ry} 0 0 1 350 ${bot} Z" fill="${c104.panel2}" fill-opacity="0.45" stroke="none"/>`)
  parts.push(geo104Line(350, top, 350, bot, c104.mid, 1.8), geo104Line(530, top, 530, bot, c104.mid, 1.8))
  parts.push(geo104Ell(440, top, rx, ry, c104.white, 0.5, c104.mid, 1.8))
  parts.push(`<path d="M 350 ${bot} A ${rx} ${ry} 0 0 0 530 ${bot}" fill="none" stroke="${c104.mid}" stroke-width="1.8"/>`)
  parts.push(geo104Txt(440, 282, 'cylinder r = 6, h = 2.744', 12.5, c104.ink))
  parts.push(geo104Txt(440, 304, '36π × 2.744 = 98.784π ✓ (π cancels)', 12, c104.green))
  parts.push(geo104Txt(320, 332, 'h = 98.784π ÷ 36π = 98.784 ÷ 36 = 2.744 EXACT — decimal arithmetic, no rounding anywhere', 12, c104.teal))
  return geo104Svg(640, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B10 — the water-rise tank (sphere r = 3, 20 × 20 base)  */
/* ------------------------------------------------------------------ */
const geo104Tank = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'DISPLACEMENT — THE RISE MEASURES THE SUBMERGED VOLUME', 12.5, c104.ink, 'middle', '700'))
  const xL = 180, xR = 380, yT = 110, yB = 250, yA = 167.2, yBe = 170
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yB - yA).toFixed(1)}" fill="${c104.sep}" fill-opacity="0.6"/>`)
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yBe - yA).toFixed(1)}" fill="${c104.panel2}" fill-opacity="0.95"/>`)
  parts.push(geo104Circ(280, 220, 30, c104.mid, 1.8))
  parts.push(geo104Ell(280, 220, 30, 7, 'none', 0, c104.teal, 1.4, '5 4'))
  parts.push(geo104Line(280, 220, 310, 220, c104.ink, 2))
  parts.push(geo104Txt(322, 224, 'r = 3', 11.5, c104.ink, 'start'))
  parts.push(geo104Line(xL, yBe, xR, yBe, c104.teal, 2, '6 4'))
  parts.push(geo104Line(xL, yT, xL, yB, c104.ink, 1.8), geo104Line(xR, yT, xR, yB, c104.ink, 1.8), geo104Line(xL, yB, xR, yB, c104.ink, 1.8))
  parts.push(geo104Line(xL, yA, xR, yA, c104.amber, 1.8))
  parts.push(geo104Txt(392, 160, 'after', 11.5, c104.amber, 'start'))
  parts.push(geo104Txt(392, 184, 'before', 11.5, c104.teal, 'start'))
  parts.push(geo104Txt(320, 96, 'the sliver is drawn true to scale: 0.2827433 cm at u = 10 → 2.8 px', 11.5, c104.amber))
  parts.push(geo104Txt(280, 292, 'the sphere pushes out V = 36π ≈ 113.0973355 of water', 12.5, c104.ink))
  parts.push(geo104Txt(280, 314, 'base 20 × 20 → area 400 → rise = 36π/400 = 0.09π ≈ 0.2827433 cm', 12.5, c104.ink, 'middle', '700'))
  return geo104Svg(640, 330, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the seam census (exercise 8)                   */
/* ------------------------------------------------------------------ */
const geo104SolSeam = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 8, ON THE FIGURE — THE SEAM CENSUS', 12.5, c104.ink, 'middle', '700'))
  parts.push(geo104Poly([[140, 80], [260, 80], [260, 200], [140, 200]], c104.panel, 0.5, c104.mid, 1.8))
  parts.push(geo104Poly([[260, 80], [380, 80], [380, 200], [260, 200]], c104.panel2, 0.5, c104.mid, 1.8))
  parts.push(geo104Line(260, 80, 260, 200, c104.red, 2))
  parts.push(geo104Cross(260, 140, 9))
  parts.push(geo104Txt(200, 222, '4', 12, c104.ink))
  parts.push(geo104Txt(320, 222, '4', 12, c104.ink))
  parts.push(geo104Txt(394, 144, '4', 12, c104.ink, 'start'))
  parts.push(geo104Txt(430, 92, 'each cube: 6 × 16 = 96', 12, c104.ink, 'start'))
  parts.push(geo104Txt(430, 116, 'naive sum: 192', 12, c104.ink, 'start'))
  parts.push(geo104Txt(430, 140, 'the seam buries 2 faces: −16 −16', 12, c104.red, 'start'))
  parts.push(geo104Txt(430, 164, 'TSA = 160', 12.5, c104.green, 'start', '700'))
  parts.push(geo104Txt(430, 188, 'V = 128 — volume adds', 12, c104.ink, 'start'))
  return geo104Svg(640, 240, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the certificate at R = 5 (exercise 10)         */
/* ------------------------------------------------------------------ */
const geo104SolArch = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 10, ON THE FIGURE — THE CERTIFICATE AT R = 5', 12.5, c104.ink, 'middle', '700'))
  const cx = 320, top = 130, bot = 260, rx = 65, ry = 15
  parts.push(`<path d="M ${cx - rx} ${top} L ${cx + rx} ${top} L ${cx + rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx - rx} ${bot} Z" fill="${c104.panel}" fill-opacity="0.35" stroke="none"/>`)
  parts.push(geo104Line(cx - rx, top, cx - rx, bot, c104.mid, 1.8), geo104Line(cx + rx, top, cx + rx, bot, c104.mid, 1.8))
  parts.push(geo104Ell(cx, top, rx, ry, c104.white, 0.55, c104.mid, 1.8))
  parts.push(`<path d="M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot}" fill="none" stroke="${c104.mid}" stroke-width="2"/>`)
  parts.push(geo104Circ(cx, 195, 65, c104.ink, 1.8))
  parts.push(geo104Ell(cx, 195, 65, 14, 'none', 0, c104.teal, 1.6, '6 5'))
  parts.push(geo104Line(cx, 195, cx + 65 * Math.cos((-40 * Math.PI) / 180), 195 + 65 * Math.sin((-40 * Math.PI) / 180), c104.ink, 2))
  parts.push(geo104Txt(345, 174, 'R = 5', 12, c104.ink, 'middle'))
  parts.push(geo104Txt(28, 310, 'V sphere = 500π/3 ≈ 523.5987756', 12, c104.ink, 'start'))
  parts.push(geo104Txt(28, 334, 'V cyl = 250π ≈ 785.3981634', 12, c104.ink, 'start'))
  parts.push(geo104Txt(28, 358, '3 × 500π/3 = 2 × 250π — 2 : 3 EXACT', 12, c104.green, 'start', '700'))
  parts.push(geo104Txt(612, 310, 'SA sphere = 100π ≈ 314.1592654', 12, c104.ink, 'end'))
  parts.push(geo104Txt(612, 334, 'TSA cyl = 150π ≈ 471.2388980', 12, c104.ink, 'end'))
  parts.push(geo104Txt(612, 358, '3 × 100π = 2 × 150π — 2 : 3 EXACT', 12, c104.green, 'end', '700'))
  return geo104Svg(640, 386, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — dome down, water up (exercise 11)              */
/* ------------------------------------------------------------------ */
const geo104SolRise = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 11, ON THE FIGURE — DOME DOWN, WATER UP', 12.5, c104.ink, 'middle', '700'))
  const xL = 200, xR = 400, yT = 110, yB = 250, yA = 138.7, yBe = 150
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yB - yA).toFixed(1)}" fill="${c104.sep}" fill-opacity="0.6"/>`)
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yBe - yA).toFixed(1)}" fill="${c104.panel2}" fill-opacity="0.95"/>`)
  parts.push(`<path d="M 240 190 A 60 60 0 0 0 360 190 A 60 12 0 0 1 240 190 Z" fill="${c104.panel}" fill-opacity="0.7" stroke="none"/>`)
  parts.push(`<path d="M 240 190 A 60 60 0 0 0 360 190" fill="none" stroke="${c104.mid}" stroke-width="1.8"/>`)
  parts.push(geo104Ell(300, 190, 60, 12, 'none', 0, c104.red, 1.8, '5 4'))
  parts.push(geo104Cross(300, 190, 7))
  parts.push(geo104Line(xL, yBe, xR, yBe, c104.teal, 2, '6 4'))
  parts.push(geo104Line(xL, yT, xL, yB, c104.ink, 1.8), geo104Line(xR, yT, xR, yB, c104.ink, 1.8), geo104Line(xL, yB, xR, yB, c104.ink, 1.8))
  parts.push(geo104Line(xL, yA, xR, yA, c104.amber, 1.8))
  parts.push(geo104Txt(412, 142, 'after', 11.5, c104.amber, 'start'))
  parts.push(geo104Txt(412, 156, 'before', 11.5, c104.teal, 'start'))
  parts.push(geo104Txt(300, 126, 'rise = 144π/400 = 0.36π ≈ 1.1309734 cm', 12, c104.amber, 'middle', '700'))
  parts.push(geo104Txt(300, 292, 'the dome-down hemisphere r = 6 pushes out V = 144π ≈ 452.3893421', 12, c104.ink))
  parts.push(geo104Txt(300, 314, 'base area 400 spreads it: 144π/400 = 0.36π ≈ 1.1309734 cm — orientation is irrelevant to displacement', 12, c104.teal))
  return geo104Svg(640, 330, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the toy censused (exercise 7)                  */
/* ------------------------------------------------------------------ */
const geo104SolToy = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 7, ON THE FIGURE — THE TOY, CENSUSED', 12.5, c104.ink, 'middle', '700'))
  const ax = 320, yT = 95, yJ = 205, r = 66, ry = 14
  parts.push(geo104Poly([[ax, yT], [ax - r, yJ], [ax + r, yJ]], c104.panel, 0.5, c104.mid, 1.8))
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ} A ${r} ${ry} 0 0 1 ${ax - r} ${yJ} Z" fill="${c104.panel2}" fill-opacity="0.55" stroke="none"/>`)
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ}" fill="none" stroke="${c104.mid}" stroke-width="1.8"/>`)
  parts.push(geo104Ell(ax, yJ, r, ry, 'none', 0, c104.red, 2, '6 4'))
  parts.push(geo104Cross(280, yJ, 8), geo104Cross(360, yJ, 8))
  parts.push(geo104Line(ax, yT, ax, yJ, c104.teal, 1.8, '5 4'))
  parts.push(geo104Txt(356, 132, 'h = 5', 12, c104.teal, 'start'))
  parts.push(geo104Dot(353, 150, c104.orange, 3.5))
  parts.push(geo104Txt(398, 147, 'l = √34 ≈ 5.8309519', 12, c104.orange, 'start'))
  parts.push(geo104Txt(398, 217, 'r = 3', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 320, 'V = 15π + 18π = 33π ≈ 103.6725576', 12.5, c104.ink))
  parts.push(geo104Txt(320, 344, 'alive: cone skin 3√34π ≈ 54.9554269 + dome 18π ≈ 56.5486678', 12, c104.teal))
  parts.push(geo104Txt(320, 368, 'dead: the two junction flats, 2 × 9π = 18π ≈ 56.5486678 (×)', 12, c104.red))
  parts.push(geo104Txt(320, 392, 'TSA = π(18 + 3√34) ≈ 111.5040947', 12.5, c104.green, 'middle', '700'))
  return geo104Svg(640, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo104: Lesson = {
  id: 'geo-spheres-hemispheres-and-combinations-of-solids',
  number: '10.4',
  title: 'Spheres, Hemispheres and Combinations of Solids',
  concepts: ['sphere', 'hemisphere', 'circumscribing cylinder', 'Archimedes certificate', 'combination of solids', 'volume conservation', 'displacement'],
  objectives: [
    'State and use the sphere\u2019s two formulas — skin $4\\pi r^{2}$ and flesh $\\tfrac{4}{3}\\pi r^{3}$ — and run the r = 14 census with true-π values (SA = 784π ≈ 2463.0086404, V = 10976π/3 ≈ 11494.0403219), naming the 22/7 quick-check and its known error honestly',
    'Halve the sphere into the hemisphere\u2019s three measures — V = ⅔πr³, CSA = 2πr², TSA = 3πr² — and prove the TSA face census 2πr² + πr² by counting faces',
    'Verify the Archimedes certificate: a sphere and its circumscribing cylinder sit in the exact ratio 2 : 3 in BOTH volume and total surface area (witness R = 3: 36π ≈ 113.0973355 vs 54π ≈ 169.6460033 both ways), and state the tomb theorem as verified history',
    'Apply the ratio laws — surface areas scale as the square of the radius ratio, volumes as the cube — and run the inverse ladder: SA 1 : 2 → radii 1 : √2 → volumes 1 : 2√2 ≈ 1 : 2.8284271',
    'Price combinations of solids by the census discipline — volumes add, hidden faces die — on the capsule (126π ≈ 395.8406744; 96π ≈ 301.5928947), the toy (33π ≈ 103.6725576; π(18 + 3√34) ≈ 111.5040947), the tent (57π ≈ 179.0707813; canvas 45π ≈ 141.3716694), and the joined cubes (160, not 192)',
    'Use volume conservation for melting and recasting (sphere r = 4.2 → cylinder r = 6 gives h = 2.744 EXACT) and displacement for water rise (sphere r = 3 fully submerged in a 20 × 20 tank → rise 0.09π ≈ 0.2827433 cm)',
  ],
  prerequisites: ['geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-cross-sections-and-solids-of-revolution'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — the crown of the round family                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The crown of the round family' },
    {
      kind: 'para',
      text: 'Three lessons of this chapter have been a march around the third dimension. Lesson 10.1 built the slice machine and the revolution sweep; 10.2 priced the uniform family — prisms and cylinders, the same cross-section at every height; 10.3 priced the pointed family — pyramids, cones and frustums, tapering to an apex or to a smaller copy of the base. One solid of the round family has been waiting in the wings since 10.1, where a semicircle of radius 5 swept about its diameter and painted a sphere of volume 500π/3 ≈ 523.5987756. This lesson makes that swept solid a full citizen of mensuration: two formulas of its own, a hemisphere cousin with three measures of its own, the most famous certificate in solid geometry, and a set of rules — the census discipline — for pricing solids built by gluing other solids together.',
    },
    {
      kind: 'para',
      text: 'First the object itself. A sphere of radius r is the solid filled by all points within distance r of a fixed centre (the surface — the points at distance exactly r — is what a soap bubble films). It is the most symmetric solid in existence: every plane through the centre slices it in the same great circle, the radius-r disc that starred in 10.1\u2019s slice machine; its shadow, its silhouettes and its cross-sections are all round. The sweep figure shows its birth certificate: the semicircle of radius 5 about its diameter, one half-turn, and every point of the arc has painted its circle of latitude, the equator being the greatest of them. No edges, no vertices, no flat face anywhere — and that is exactly why its two formulas cannot be assembled from base-times-height the way the prism\u2019s and the cylinder\u2019s were. There is no base. So this lesson states the two formulas, verifies their consequences to the last digit, and is honest about what it does not prove.',
    },
    {
      kind: 'figure',
      caption: 'The semicircle of radius 5 sweeps a half-turn about its diameter (left) and paints the sphere (right): each arc point carries its circle of latitude, the equator being the great circle of radius 5. The 10.1 sweep already gave the volume 500π/3 ≈ 523.5987756; this lesson prices the skin and checks the flesh against the circumscribing cylinder.',
      svg: geo104B1('The semicircle of radius 5 about its diameter sweeps a half-turn into the sphere', 'Left panel: a filled semicircle of radius 5 standing on a dashed diameter axis, with a dashed rotation ellipse and two amber arrowheads showing the half-turn, and the radius marked r equals 5. Right panel: the resulting sphere as a circle of the same radius with a dashed equator ellipse, the great circle of 10.1, and a note that the solid has no edges, vertices or flat faces.'),
    },
    {
      kind: 'para',
      text: 'The honest flag comes before any formula, because the discipline of this book is to say what is proved and what is used. The sphere\u2019s two measures — skin $4\\pi r^{2}$ and flesh $\\tfrac{4}{3}\\pi r^{3}$ — are facts of Integral Calculus; no finite slicing-and-adding argument produces them exactly. What geometry CAN do, and what this lesson does, is verify their consequences to the last digit: the Archimedes certificate of Section 4 pins the sphere against its circumscribing cylinder in the exact ratio 2 : 3 in both volume and total surface area; every census decimal below is machine-recomputed; and the combination rules of Sections 6 and 7 are proved face by face. Call it the verify-and-name discipline: use the flagged formula, verify the relation built on it, name the owner of the deep proof.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two facts on trust, every relation on proof',
      text: 'The sphere\u2019s surface area 4πr² and volume (4/3)πr³ are this chapter\u2019s two honest flags: their proofs belong to Integral Calculus, and we use them without pretending otherwise. Everything built ON them here is proved or machine-verified. The hemisphere\u2019s total-surface census (Section 3) is a count of faces. The Archimedes ratio 2 : 3 (Section 4) is exact algebra on top of the two formulas — and it is the check that makes them trustworthy. The ratio laws (Section 5) are consequences of the powers r² and r³. The combination census (Sections 6–7) is a face audit. Conservation (Section 8) is the definition of melting. The flag sits on the seed formulas; the harvest is proved here.',
    },
    {
      kind: 'para',
      text: 'The route. Section 2 states the census and runs the r = 14 witness with true-π decimals, naming the 22/7 quick-check and its error. Section 3 halves the sphere into the hemisphere and counts its faces. Section 4 draws the circumscribing cylinder and verifies the 2 : 3 certificate at witness R = 3. Section 5 extracts the ratio laws and the aptitude register. Sections 6 and 7 build combinations — capsule, toy, tent, joined cubes — under the census discipline. Section 8 runs volume conservation: melting, recasting, displacement, water rise. Section 9 shapes the examination. The close hands the cone\u2019s apex angle to Lesson 10.5.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the sphere census                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The sphere census: the two formulas' },
    {
      kind: 'para',
      text: 'Here are the two formulas, in full dress: the skin of a sphere of radius r measures $4\\pi r^{2}$, and the flesh it encloses measures $\\tfrac{4}{3}\\pi r^{3}$. Both carry r alone — no base, no height, no slant, because a sphere has no base and no height: one number, r, knows everything about it. The area formula carries a sanity check you can run in one line: a sphere’s skin costs exactly FOUR of its great-circle discs, since $4 \\times \\pi r^{2} = 4\\pi r^{2}$ — and that identity is not a fluke of arithmetic but the boundary case of a genuine structure, the band idea sketched below. The volume formula is the circumscribing cylinder’s flesh with a 2/3 haircut — and that 2/3 is not a coincidence either; Section 4 turns it into a certificate.',
    },
    {
      kind: 'para',
      text: 'The band idea, stated honestly. Cut the sphere between two parallel planes a distance h apart: the strip of curved skin between them is called a band, and — this is the beautiful fact — the band’s area depends only on R and h, NOT on where the band sits. A band near the pole prices the same as a band of equal height around the equator. The law reads: curved area of any band of height h on a sphere of radius R is 2πRh. The full sphere is the band of height 2R, so its skin is 2πR·2R = 4πR²; the hemisphere’s dome is the band of height R, skin 2πR² — the two endpoints agree exactly with the flagged formulas, and the band figure verifies them at R = 5 with h = 2. The law appears in Archimedes’ On the Sphere and Cylinder; its modern proof is one line of Integral Calculus, and we flag that line rather than pretend to it. What geometry contributes is the verification: at every height the numbers land where the formulas say.',
    },
    {
      kind: 'figure',
      caption: 'The band idea on the sphere of radius 5: the strip between two parallel planes of height h = 2 has curved area 2πRh = 20π ≈ 62.8318531 wherever it sits; the whole skin is the band of height 10, area 100π ≈ 314.1592654 — exactly four great-circle discs of 25π each; the dome alone is the band of height 5. The law is stated, verified at its endpoints, and its proof flagged to Calculus.',
      svg: geo104B2('The band idea: a sphere of radius 5 with a shaded band of height 2 between two dashed latitude ellipses', 'A circle of radius 5 with two dashed latitude ellipses bounding a shaded horizontal band of height 2, an orange height arrow labelled h equals 2, the solid equator ellipse labelled as the great circle of area 25 pi, a radius line R equals 5, and captions giving the band area 20 pi, the whole skin 100 pi as four great discs, and the note that the band law is stated with its proof flagged to calculus.'),
    },
    {
      kind: 'equation',
      latex: 'SA = 4\\pi r^{2} \\qquad V = \\tfrac{4}{3}\\pi r^{3} \\tag{10.4}',
      note: 'the two flagged facts — skin and flesh of the sphere; both carry r alone, and every consequence in this lesson is verified on top of them',
    },
    {
      kind: 'para',
      text: 'Now the census, at the chapter’s favourite witness r = 14 — chosen because its 22/7 history is famous and its true-π decimals are honest. Skin: $4\\pi \\times 196 = 784\\pi = 2463.0086404$. Flesh: $\\tfrac{4}{3}\\pi \\times 2744 = \\tfrac{10976\\pi}{3} = 11494.0403219$. Both decimals are machine-recomputed true π to seven places — this book prints the engine’s output, not a rounded folk value. The table also lists the two great-circle quantities, because Section 4 will need the disc and the exam needs the circumference.',
    },
    {
      kind: 'table',
      caption: 'The r = 14 census: true-π values (7 d.p.) against the 22/7 quick-check canon, with the error of the canon named in the last column. The engine recomputed every decimal.',
      head: ['quantity at r = 14', 'formula', 'true π (7 d.p.)', 'the 22/7 quick-check'],
      rows: [
        ['skin SA', '4πr² = 784π', '2463.0086404', '2464 — over by 0.9913596'],
        ['flesh V', '(4/3)πr³ = 10976π/3', '11494.0403219', '11498⅔ ≈ 11498.6666667 — over by 4.6263447'],
        ['great circumference', '2πr = 28π', '87.9645943', '88 — over by 0.0354057'],
        ['great-circle disc', 'πr² = 196π', '615.7521601', '616 — over by 0.2478399'],
      ],
    },
    {
      kind: 'para',
      text: 'The 22/7 column deserves its honesty note in full. Aptitude papers love 22/7 because at r = 14 every 7 cancels: the skin becomes $4 \\times \\tfrac{22}{7} \\times 196 = 2464$ and the flesh $\\tfrac{4}{3} \\times \\tfrac{22}{7} \\times 2744 = \\tfrac{34496}{3} = 11498\\tfrac{2}{3}$, both computable in the head. That canon is a QUICK-CHECK, not the truth: 22/7 exceeds π by about 0.0012645, so the quick-check skin reads 0.9913596 units over and the flesh 4.6263447 units over — small in proportion (about 0.04% in both), but real and predictable. The discipline of this book: print true-π values, name the shortcut where it earns its keep, and if an examination key demands the 22/7 figure, write 2464 or 11498⅔ KNOWINGLY — never accidentally, and never calling it exact.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the hemisphere                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The hemisphere: half the solid, three measures' },
    {
      kind: 'para',
      text: 'Cut the sphere through its centre with any great-circle plane and keep one half: the hemisphere. Everything the cut does is honest halving — the flesh becomes half of $\\tfrac{4}{3}\\pi r^{3}$, namely $\\tfrac{2}{3}\\pi r^{3}$; the curved skin (the dome) becomes half of $4\\pi r^{2}$, namely $2\\pi r^{2}$. But the cut also does something addition cannot half: it CREATES a new face. The plane through the centre leaves behind a full flat disc of area πr² — a great-circle disc, the very disc 10.1 used as the slice-machine witness. So a closed hemisphere shows TWO faces to the world, and its total surface area is a census, not a halving.',
    },
    {
      kind: 'derivation',
      title: 'The hemisphere face census: why TSA = 3πr²',
      statement: 'Claim: a closed hemisphere of radius r has total surface area 3πr² — the dome contributes 2πr² and the flat disc πr². Only the two halvings lean on the flagged sphere formulas; the census itself is a count of faces.',
      steps: [
        {
          label: 'Halve the skin',
          formula: '\\text{dome} = \\tfrac{1}{2} \\times 4\\pi r^{2} = 2\\pi r^{2}',
          explanation: 'The great-circle plane cuts the sphere’s skin into two congruent domes; half of 4πr² is 2πr². This is the curved surface area, CSA.',
        },
        {
          label: 'Price the new face',
          formula: '\\text{flat disc} = \\pi r^{2}',
          explanation: 'The cut passes through the centre, so the face it creates is a full great-circle disc of radius r — not a semicircle, not a half-disc: the FLAT FACE of a hemisphere is a whole circle.',
        },
        {
          label: 'Count the faces',
          formula: '\\text{TSA} = 2\\pi r^{2} + \\pi r^{2} = 3\\pi r^{2}',
          explanation: 'A closed hemisphere shows exactly two faces: the dome and the disc. Both are outside surface; neither hides. The census is the proof.',
        },
        {
          label: 'Open hemispheres (bowls and domes)',
          formula: '\\text{open CSA} = 2\\pi r^{2}',
          explanation: 'A bowl (flat face open) or a dome over a round floor shows only the curved skin: 2πr². Exam language — “closed”, “hollow”, “open” — exists precisely to move this census around; read the word, count the faces.',
        },
      ],
      result: 'Closed hemisphere: V = (2/3)πr³, CSA = 2πr², TSA = 3πr². The face count is proved here; the halves inherit the flag on the sphere’s formulas.',
    },
    {
      kind: 'figure',
      caption: 'The hemisphere face census at r = 6: the dome carries half the sphere’s skin, 2πr² = 72π ≈ 226.1946711; the cut’s flat disc face carries πr² = 36π ≈ 113.0973355; the closed solid’s total surface is the count 3πr² = 108π ≈ 339.2920066. The flesh is exactly half the sphere’s: (2/3)πr³ = 144π ≈ 452.3893421.',
      svg: geo104Hemi('The hemisphere face census at r = 6: dome, flat disc and the 3πr² total', 'A hemisphere of radius 6 drawn as a filled dome above a sep-tinted elliptical flat face, with the radius marked on the face, captions giving the dome area 72 pi, the flat disc 36 pi, the closed total 108 pi and the volume 144 pi.'),
    },
    {
      kind: 'para',
      text: 'Run the census at r = 6, the hemisphere’s favourite witness — chosen because its flat disc, 36π ≈ 113.0973355, will reappear as the Archimedes certificate’s sphere volume in the next section, and because 6³ = 216 keeps the flesh arithmetic transparent. Note how the three measures sit in simple π-multiples of each other: flesh 144π, dome 72π, disc 36π, total 108π — the whole census in one family of multiples of 36π.',
    },
    {
      kind: 'table',
      caption: 'The hemisphere census at r = 6: three measures and the face count, all true-π to seven places. The total 108π = 3πr² is the count dome + disc.',
      head: ['quantity at r = 6', 'formula', 'true π (7 d.p.)'],
      rows: [
        ['flesh V', '(2/3)πr³ = 144π', '452.3893421'],
        ['dome CSA', '2πr² = 72π', '226.1946711'],
        ['flat disc face', 'πr² = 36π', '113.0973355'],
        ['closed TSA', '3πr² = 108π', '339.2920066'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 2πr² trap: half the sphere is not half a sentence',
      text: '“The surface area of a hemisphere is 2πr²” is the half-true sentence that costs more marks than any other in this chapter. 2πr² is the CURVED surface alone — the dome. A closed hemisphere’s total surface is 3πr²: the flat disc πr² is real outside surface, sitting right there in the plane of the cut. The habit that fixes it permanently is the census question: HOW MANY FACES does this solid show? A bowl or an open dome: one face, 2πr². A closed hemisphere: two faces, 3πr². The word “closed” in a question is not decoration — it is the census instruction.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the Archimedes certificate                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Archimedes certificate: sphere and circumscribing cylinder' },
    {
      kind: 'para',
      text: 'Now the certificate. Take the sphere of radius R and wrap it in the TIGHTEST cylinder that swallows it: the cylinder of the same radius R and height exactly the diameter 2R. The sphere touches that circumscribing cylinder along its equator and at the two pole points; every other point of the sphere’s skin hides inside. Archimedes asked what the two solids share, and the answer — proved in his On the Sphere and Cylinder and regarded by him as his greatest discovery — is the most elegant ratio in solid geometry, and the finest verification tool this chapter owns.',
    },
    {
      kind: 'derivation',
      title: 'The certificate, verified: two clauses of 2 : 3',
      statement: 'Claim: for every R, the sphere of radius R and its circumscribing cylinder (radius R, height 2R) satisfy V_sphere : V_cylinder = 2 : 3 AND SA_sphere : TSA_cylinder = 2 : 3. The algebra below is exact; the witness R = 3 turns it into numbers.',
      steps: [
        {
          label: 'The cylinder’s flesh',
          formula: 'V_{cyl} = \\pi R^{2} \\cdot 2R = 2\\pi R^{3}',
          explanation: 'The 10.2 machine — base disc πR² carried over height 2R. Nothing here is flagged: the cylinder was priced in Lesson 10.2.',
        },
        {
          label: 'The sphere’s flesh (flagged formula)',
          formula: 'V_{sph} = \\tfrac{4}{3}\\pi R^{3}',
          explanation: 'The calculus-owned volume of equation (10.4). We use it and name its owner — that is the discipline.',
        },
        {
          label: 'The volume ratio',
          formula: '\\frac{V_{sph}}{V_{cyl}} = \\frac{\\tfrac{4}{3}\\pi R^{3}}{2\\pi R^{3}} = \\frac{2}{3}',
          explanation: 'R³ and π cancel completely, so the ratio is exact for EVERY radius — which is why one witness certifies the whole law.',
        },
        {
          label: 'The wrap’s total surface',
          formula: 'TSA_{cyl} = 2\\pi R(2R) + 2\\pi R^{2} = 4\\pi R^{2} + 2\\pi R^{2} = 6\\pi R^{2}',
          explanation: 'Lateral skin 2πRh with h = 2R gives 4πR²; the two flat caps add 2πR². The 10.2 census again, no flags.',
        },
        {
          label: 'The surface ratio',
          formula: '\\frac{SA_{sph}}{TSA_{cyl}} = \\frac{4\\pi R^{2}}{6\\pi R^{2}} = \\frac{2}{3}',
          explanation: 'R² and π cancel; the SAME 2/3 returns. Two clauses, one ratio, both exact — the certificate is complete.',
        },
      ],
      result: 'V_sphere : V_cylinder = SA_sphere : TSA_cylinder = 2 : 3, exactly, for every R. Witness R = 3: 36π ≈ 113.0973355 against 54π ≈ 169.6460033 in BOTH volume and surface — and 3 × 36π = 2 × 54π checks the ratio to the digit.',
    },
    {
      kind: 'figure',
      caption: 'The certificate at witness R = 3, true to scale: the cylinder of radius 3 and height 6, with the sphere inscribed — touching at equator and poles. Volume: sphere 36π ≈ 113.0973355, cylinder 54π ≈ 169.6460033. Total surface: sphere 36π ≈ 113.0973355, cylinder 54π ≈ 169.6460033. Both clauses sit at exactly 2 : 3, and Archimedes had this figure carved on his tomb.',
      svg: geo104Arch('The Archimedes certificate at R = 3: the sphere inscribed in its circumscribing cylinder, both ratios 2 to 3', 'A cylinder of radius 3 and height 6 drawn true to scale with an inscribed sphere touching at equator and poles, a dashed equator ellipse, the radius R equals 3 and height 2R marked, left column giving the volumes 36 pi and 54 pi with the exact ratio, right column giving the surface areas 36 pi and 54 pi with the exact ratio, and captions citing Archimedes and the tomb figure.'),
    },
    {
      kind: 'para',
      text: 'Run the witness at R = 3 and watch the numbers double up. Volume: sphere $\\tfrac{4}{3}\\pi \\times 27 = 36\\pi \\approx 113.0973355$, cylinder $\\pi \\times 9 \\times 6 = 54\\pi \\approx 169.6460033$. Surface: sphere $4\\pi \\times 9 = 36\\pi \\approx 113.0973355$, cylinder $6\\pi \\times 9 = 54\\pi \\approx 169.6460033$ — the SAME two numbers serve both clauses. That doubling is a coincidence of the witness, not of the law: volume and area factors agree only when $\\tfrac{4}{3}R^{3} = 4R^{2}$, that is, exactly at R = 3. But the coincidence makes the certificate unforgettable — 36π and 54π, twice each, always in the ratio 2 : 3 — and it is precisely the pair to quote when an exam hands you the cylinder’s volume and asks for the sphere’s, or the cylinder’s wrap and asks for the sphere’s skin.',
    },
    {
      kind: 'para',
      text: 'One sentence of verified history, because the certificate deserves it: Archimedes proved this ratio — together with the sphere’s two formulas — in his treatise On the Sphere and Cylinder (around 225 BCE), and a cylinder circumscribing a sphere was carved on his tomb, as Plutarch records. That is all the folklore the story needs, and none of it is invented: the figure on the tomb is attested, and it is the figure drawn above. The modern addition this book makes is the audit: every decimal in the witness is machine-recomputed, and the exercises re-run the certificate at R = 5, where the sphere’s volume $\\tfrac{500\\pi}{3} \\approx 523.5987756$ is the very number Lesson 10.1 swept out of the semicircle — the chapter’s circle closes.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Archimedes certificate (the chapter’s verification tool)',
      text: 'A sphere of radius R and its circumscribing cylinder — same radius R, height 2R, touching at equator and poles — satisfy V_sphere : V_cylinder = 2 : 3 and SA_sphere : TSA_cylinder = 2 : 3, both EXACT for every R. In this lesson the certificate is the standing check on the two flagged formulas: any error in 4πR² or (4/3)πR³ would break the 2 : 3, and the ratio is re-verified at R = 3 in the text and at R = 5 in Exercise 10. In exam language, every “sphere inscribed in a cylinder” question is a 2/3 split: cylinder 54π → sphere 36π; cylinder wrap 54π → sphere skin 36π.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What the certificate is NOT',
      text: 'The 2 : 3 ratio is not a definition of π, not a replacement for the two formulas, and not “the sphere is two-thirds of everything”. It compares exactly two solids: the sphere and ITS circumscribing cylinder — same radius, height equal to the diameter. Change the cylinder’s height, or swap in a cone, and the ratio dies: a sphere inscribed in a cone is a different and harder story. When you quote 2 : 3, name the solids — radius R, height 2R, touching at equator and poles — or the sentence is loose. And the ratio certifies RELATIONS, not formulas: it stands on the flagged formulas, it does not prove them.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the ratio laws                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ratio laws: r² for skin, r³ for flesh' },
    {
      kind: 'para',
      text: 'The two formulas are powers of r — r² and r³ — and powers turn ratios into machines. Scale every length of a sphere by the factor k and the skin scales by k² (area is two-dimensional), the flesh by k³ (volume is three-dimensional). In ratio language: for two spheres of radii $r_{1}$ and $r_{2}$, the skins sit in the ratio $r_{1}^{2} : r_{2}^{2}$ and the flesh in the ratio $r_{1}^{3} : r_{2}^{3}$. The π’s cancel on both sides — the ratios never need a value of π at all, which is why they are EXACT statements even while the underlying quantities carry the transcendental guest.',
    },
    {
      kind: 'para',
      text: 'Run the witness radii 2 : 3. Skin: $16\\pi \\approx 50.2654825$ against $36\\pi \\approx 113.0973355$ — the ratio $4 : 9 = 2^{2} : 3^{2}$. Flesh: $\\tfrac{32\\pi}{3} \\approx 33.5103216$ against $36\\pi \\approx 113.0973355$ — the ratio $8 : 27 = 2^{3} : 3^{3}$. Notice how violently the two laws diverge: the larger ball carries 9/4 of the skin but 27/8 of the flesh. Skin grows slowly, flesh grows fast — the geometric fact behind every “bigger pot, cheaper soup” argument in the kitchen, the warehouse and the biology text.',
    },
    {
      kind: 'table',
      caption: 'The ratio census at radii 1, 2, 3: the skin ratios are the squares 1 : 4 : 9, the flesh ratios the cubes 1 : 8 : 27 — every π cancels in the ratio columns, so the laws are exact.',
      head: ['radius', 'skin SA', 'flesh V', 'skin ratio to r = 1', 'flesh ratio to r = 1'],
      rows: [
        ['1', '4π ≈ 12.5663706', '4π/3 ≈ 4.1887902', '1 : 1', '1 : 1'],
        ['2', '16π ≈ 50.2654825', '32π/3 ≈ 33.5103216', '4 : 1', '8 : 1'],
        ['3', '36π ≈ 113.0973355', '36π ≈ 113.0973355', '9 : 1', '27 : 1'],
      ],
    },
    {
      kind: 'para',
      text: 'The ladder also runs DOWN, and this is the exam’s favourite direction. Suppose sphere A’s skin is HALF of sphere B’s. What follows? Skin ratio 1 : 2 → radius ratio 1 : √2 (the square root undoes the square; √2 = 1.4142136) → flesh ratio 1 : (√2)³ = 1 : 2√2 ≈ 1 : 2.8284271. Each rung applies its own power: halving the skin halves the SQUARE of the radius, so the radius itself shrinks only by the factor √2; and the flesh, being r³, shrinks by $(\\sqrt{2})^{3} = 2\\sqrt{2}$. Half the skin therefore buys only $\\tfrac{1}{2\\sqrt{2}} \\approx 0.3535534$ of the flesh — a bit over a quarter. Witness it concretely: spheres of radii 2 and $2\\sqrt{2} = 2.8284271$ have skins $16\\pi$ and $32\\pi$ (exactly 1 : 2) and flesh $\\tfrac{32\\pi}{3} \\approx 33.5103216$ against $\\tfrac{64\\sqrt{2}\\pi}{3} \\approx 94.7815027$ (exactly 1 : 2√2).',
    },
    {
      kind: 'para',
      text: 'Generalize the ladder once and you own the whole register: SA ratio → radius ratio → volume ratio, taking square roots on the way down (roots undo squares) and cubes on the way across (flesh is r³). Skin 1 : 3 → radii 1 : √3 → flesh 1 : 3√3 ≈ 1 : 5.1961524. Skin 1 : 4 → radii 1 : 2 → flesh 1 : 8, exact. Every rung is an exact algebraic step on exact ratios — π never enters, and the census of witnesses in the table above audits every rung the exercises will ask for.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The aptitude register: ball-cost versus ball-capacity',
      text: 'Two twin questions appear in every aptitude paper, and the ratio laws answer both in one breath. COST of a solid ball (same material, same finish) tracks its SURFACE — the metal you melt, the skin you paint or polish: cost ratio = skin ratio = (radius ratio)². CAPACITY of a hollow ball tracks its VOLUME: capacity ratio = flesh ratio = (radius ratio)³. The classic trap: “a ball of double the diameter costs how much more, and holds how much more?” Double diameter = double radius: cost ×4 (2²), capacity ×8 (2³) — different multipliers, and the option list will offer one where the other belongs. Read the verb: cost, paint, polish → skin → square; hold, fill, capacity → flesh → cube. The inverse ladder covers the “half the radius” and “one-third the cost” variants by the same rungs — and always reduce diameter ratios to radius ratios first, because the formulas know r, not d.',
    },

    /* -------------------------------------------------------------- */
    /* 6. combinations of solids                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Combinations of solids: the census discipline' },
    {
      kind: 'para',
      text: 'A combination of solids is what you get by gluing solids together at congruent faces — a hemisphere capping a cylinder, a cone standing on a hemisphere, a cube carrying another cube. Gluing affects the two measures DIFFERENTLY, and the asymmetry is the whole art of the topic. VOLUME: the glue joins the parts without deleting any of them, so volumes simply ADD — $V_{total} = V_{1} + V_{2} + \\cdots$. SURFACE: the faces that get glued become interior — hidden — and stop being surface at all. So surface area never adds blindly; it is a FACE CENSUS: $S_{total}$ is the sum over EXPOSED faces only. Hidden faces die.',
    },
    {
      kind: 'para',
      text: 'The discipline in one line: volumes add, surfaces subtract. Before pricing any combination’s surface, list its faces, mark which are glued (dead) and which are exposed (alive), and price only the living. Three worked solids follow — the capsule, the toy, the tent — and each exercises a different kind of death: the capsule kills two flat discs at its ends; the toy kills two flats at one junction; the tent kills a disc by roofing it over and never had a floor to begin with.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the capsule, censused face by face',
      steps: [
        'The capsule: a cylinder of radius 3 and length 10, capped at each end by a hemisphere of radius 3 — two solids, glued at two flat discs of area π × 9 = 9π each.',
        'Volume census (nothing dies): the cylinder contributes π × 9 × 10 = 90π ≈ 282.7433388; the two caps together make one whole sphere, 4/3 π × 27 = 36π ≈ 113.0973355.',
        'Total V = 90π + 36π = 126π ≈ 395.8406744 — volume adds, honestly.',
        'Face census: the cylinder shows its curved wall (alive) and two flat discs (both glued — dead); each cap shows its dome (alive) and its flat disc (dead). Living surface = wall + two domes.',
        'Wall CSA = 2π × 3 × 10 = 60π ≈ 188.4955592; two domes = one sphere’s skin = 4π × 9 = 36π ≈ 113.0973355. Total TSA = 60π + 36π = 96π ≈ 301.5928947.',
        'Audit: a naive closed-sum (cylinder TSA 78π ≈ 245.0442274 plus two closed hemispheres 2 × 3π × 9 = 54π ≈ 169.6460033, total 132π ≈ 414.6902301) overcounts exactly the four dead flats: 18π + 18π = 36π ≈ 113.0973355 of phantom surface. And 132π − 36π = 96π — the census is right.',
      ],
      answer: 'V = 126π ≈ 395.8406744; TSA = 96π ≈ 301.5928947 — both end discs and both cap flats die; the naive sum errs by exactly 36π.',
    },
    {
      kind: 'figure',
      caption: 'The capsule at r = 3, h = 10: the cylinder’s wall (60π ≈ 188.4955592) and the two caps’ domes (36π ≈ 113.0973355) are the living surface — total 96π ≈ 301.5928947. The two flat seams are dashed red and crossed: both die. The volume, which adds, is 126π ≈ 395.8406744.',
      svg: geo104Capsule('The capsule: cylinder of radius 3 and height 10 with two hemispherical caps, flat seams crossed out', 'A capsule drawn true to scale: a rectangle body of width 6 and height 10 between two semicircular caps of radius 3, two vertical dashed red seams at the junctions each carrying a red cross, an amber dimension arrow for h equals 10 and a radius line r equals 3, with the volume 126 pi and the total surface 96 pi printed below.'),
    },
    {
      kind: 'para',
      text: 'The toy — a cone of radius 3 and height 5 standing on a hemisphere of radius 3 — kills its faces at ONE junction, and it is the exam’s favourite because the surviving cone skin drags a surd along. Volume first: cone $\\tfrac{1}{3}\\pi \\times 9 \\times 5 = 15\\pi \\approx 47.1238898$, hemisphere $\\tfrac{2}{3}\\pi \\times 27 = 18\\pi \\approx 56.5486678$; total $33\\pi \\approx 103.6725576$. Surface next, by census: the living faces are the cone’s curved skin $\\pi r l$ and the dome $2\\pi r^{2}$; the two flat faces at the junction — the cone’s base disc and the hemisphere’s flat disc — are glued face-to-face and BOTH die. The slant comes from the cone’s right triangle: $l = \\sqrt{3^{2} + 5^{2}} = \\sqrt{34} \\approx 5.8309519$. So TSA $= \\pi r l + 2\\pi r^{2} = 3\\pi\\sqrt{34} + 18\\pi = \\pi(18 + 3\\sqrt{34}) \\approx 111.5040947$. Note the discipline: the surd survives to the last line — the engine computes $\\pi(18 + 3\\sqrt{34})$ in one piece, and the printed decimal is its seven-place output, never a rounded l multiplied in stages.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the toy: one junction, two deaths',
      steps: [
        'Geometry: cone r = 3, h = 5 resting on a hemisphere r = 3; the toy sits on its dome, and the two flat faces meet at the junction plane.',
        'Slant first (never round early): l = √(r² + h²) = √(9 + 25) = √34 ≈ 5.8309519 — an exact surd, kept exact.',
        'Volume adds: cone (1/3)π × 9 × 5 = 15π ≈ 47.1238898; hemisphere (2/3)π × 27 = 18π ≈ 56.5486678; total 33π ≈ 103.6725576.',
        'Face census: alive — the cone’s curved skin πrl = 3√34π ≈ 54.9554269 and the dome 2πr² = 18π ≈ 56.5486678; dead — the cone’s base disc 9π and the hemisphere’s flat disc 9π, glued face to face at the junction.',
        'TSA = 3√34π + 18π = π(18 + 3√34) ≈ 111.5040947 — computed as one expression; the engine prints 111.5040947 to seven places.',
        'Audit: the naive closed-sum π(36 + 3√34) ≈ 168.0527624 overcounts the two dead discs, 2 × 9π = 18π ≈ 56.5486678; 168.0527624 − 56.5486678 = 111.5040947 — the census survives the audit.',
      ],
      answer: 'V = 33π ≈ 103.6725576; TSA = π(18 + 3√34) ≈ 111.5040947 — cone skin and dome live, both junction flats die.',
    },
    {
      kind: 'figure',
      caption: 'The toy at r = 3, h = 5: the cone’s skin πrl = 3√34π ≈ 54.9554269 and the dome 2πr² = 18π ≈ 56.5486678 are the living surface — total π(18 + 3√34) ≈ 111.5040947. The junction ellipse is dashed red and crossed twice: both flat faces die. The volume, which adds, is 33π ≈ 103.6725576.',
      svg: geo104Toy('The toy: a cone of radius 3 and height 5 standing on a hemisphere of radius 3, junction flats crossed', 'A triangle cone with amber-marked slant l equals root 34 about 5.8309519 standing on a filled dome below a dashed red junction ellipse carrying two red crosses, the height h equals 5 dashed in teal, the radius r equals 3 marked on the junction, and the volume 33 pi and total surface pi of 18 plus 3 root 34 printed below.'),
    },

    {
      kind: 'para',
      text: 'The tent — a cylinder of radius 3 and height 5 topped by a cone of radius 3 and height 4 — changes the census question: a tent has NO floor (the ground is free) and its top disc is ROOFED OVER, so the canvas is the two curved skins and nothing else. The cone’s slant is the oldest friend in the book: $l = \\sqrt{3^{2} + 4^{2}} = 5$, the 3-4-5 triangle, exact. Volume adds honestly: cylinder $\\pi \\times 9 \\times 5 = 45\\pi \\approx 141.3716694$, cone $\\tfrac{1}{3}\\pi \\times 9 \\times 4 = 12\\pi \\approx 37.6991118$; total $57\\pi \\approx 179.0707813$. Canvas: cylinder wall $2\\pi \\times 3 \\times 5 = 30\\pi \\approx 94.2477796$ plus cone skin $\\pi \\times 3 \\times 5 = 15\\pi \\approx 47.1238898$ — total $45\\pi \\approx 141.3716694$. Note the twin values: 45π appears TWICE with different meanings — the flesh of the cylinder and the cloth of the tent. It is a coincidence of the numbers 3, 5, 4 that examiners enjoy exploiting: read WHAT is asked (volume inside? canvas outside?) before quoting either.',
    },
    {
      kind: 'figure',
      caption: 'The tent at r = 3: the cylinder wall (30π ≈ 94.2477796) and the cone roof (15π ≈ 47.1238898) are the canvas — total 45π ≈ 141.3716694. The junction disc is dashed red and crossed: it is roofed over, not canvas; the floor is ground. The enclosed volume, which adds, is 57π ≈ 179.0707813.',
      svg: geo104Tent('The tent: a cylinder of radius 3 and height 5 topped by a cone of radius 3, height 4 and slant 5', 'A true-to-scale tent drawing: an amber-filled cylinder body under a rose-filled triangle cone roof, a dashed red junction ellipse with a red cross marking the roofed-over disc, teal dashed cone height h equals 4, amber dimension arrow h equals 5 for the wall, the slant l equals 5 marked on the roof edge, radius r equals 3 on the base, and the volume 57 pi and canvas 45 pi printed below.'),
    },
    {
      kind: 'table',
      caption: 'The combination census: three glued solids and one welded pair. Volumes add everywhere; living surface is the face census — every dead face is named. All π-values are true-π to seven places.',
      head: ['combination', 'volume (parts add)', 'living surface (the census)', 'the dead faces'],
      rows: [
        ['capsule: cylinder r = 3, h = 10 + two hemispheres r = 3', '90π + 36π = 126π ≈ 395.8406744', 'wall 60π + two domes 36π = 96π ≈ 301.5928947', 'two end discs 18π + two cap flats 18π'],
        ['toy: cone r = 3, h = 5 on hemisphere r = 3', '15π + 18π = 33π ≈ 103.6725576', 'cone skin 3√34π + dome 18π = π(18 + 3√34) ≈ 111.5040947', 'cone base 9π + hemisphere flat 9π'],
        ['tent: cylinder r = 3, h = 5 + cone r = 3, h = 4 (l = 5)', '45π + 12π = 57π ≈ 179.0707813', 'canvas 30π + 15π = 45π ≈ 141.3716694', 'top disc roofed over; no floor is sold'],
        ['two cubes of side 4, joined end to end', '64 + 64 = 128', '96 + 96 − 32 = 160', 'the two 4 × 4 seam faces, 16 each'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why volume adds but surface subtracts',
      text: 'Gluing is a VOLUMETRIC union: the parts never overlap — they meet at faces — so every point of every part survives and the flesh sums. Surface is a CENSUS of boundaries: a glued face becomes interior, matter on both sides of it, and the outside world can no longer touch it. So the naive sum overcounts by exactly twice each glued face — once from each side’s bookkeeping — and the correction is always a subtraction. Remember the direction of each error: forget to add a part’s volume and you are SHORT; forget a hidden face and you are OVER. The joined-cubes trap of the next section is the purest specimen of the over-error.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the joined-cubes trap                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The joined-cubes trap: 160, not 192' },
    {
      kind: 'para',
      text: 'The trap is now official, and we spring it in the open. Two cubes of side 4 are joined end to end. The naive answer — surface = 96 + 96 = 192 — is WRONG, and the error is exactly the hidden-face census: the join buries two 4 × 4 faces (16 each), so the honest total is 192 − 32 = 160. The cuboid formula agrees: the joined solid is one cuboid 8 × 4 × 4, and 2(8×4 + 8×4 + 4×4) = 2(32 + 32 + 16) = 160. Three independent doors — naive-minus-dead, cuboid formula, per-cube count — all open onto 160, and the figure draws the seam where the deaths happen.',
    },
    {
      kind: 'figure',
      caption: 'The joined-cubes census: two cubes of side 4 become the cuboid 8 × 4 × 4. The red parallelogram at the seam is one 4 × 4 square seen in perspective — but TWO faces die there, one from each cube. Naive 192 minus 32 = 160; the cuboid formula 2(32 + 32 + 16) agrees; the volume 64 + 64 = 128 adds unchanged.',
      svg: geo104Cubes('The joined-cubes trap: an 8 by 4 by 4 cuboid with the dead seam faces crossed in red', 'An oblique drawing of a cuboid built from two rose- and amber-tinted cubes of side 4, the seam face drawn as a red dashed parallelogram with two red crosses, dimension labels 4, 4, 8 and 4, and the census arithmetic 192 minus 32 equals 160 with the volume 128 printed alongside.'),
    },
    {
      kind: 'derivation',
      title: 'The hidden-face census, proved three ways',
      statement: 'Claim: two cubes of side 4 joined end to end have total surface area 160 — not 192. Proof by census, cross-checked by the cuboid formula and by the per-cube count.',
      steps: [
        {
          label: 'Each cube’s skin',
          formula: '6s^{2} = 6 \\times 16 = 96',
          explanation: 'A cube of side 4 wears six square faces of 16 each. Two separate cubes: 96 + 96 = 192 — the naive sum, correct only while they are apart.',
        },
        {
          label: 'The seam kills two faces',
          formula: '192 - 2 \\times 16 = 160',
          explanation: 'The join hides exactly two 4 × 4 faces — the right face of the left cube and the left face of the right cube. Both become interior; 32 square units of boundary vanish from the world.',
        },
        {
          label: 'Cross-check: the cuboid formula',
          formula: '2(8 \\times 4 + 8 \\times 4 + 4 \\times 4) = 2(32 + 32 + 16) = 160',
          explanation: 'The joined solid is a cuboid 8 × 4 × 4; its three face-pairs price 32, 32 and 16. The 10.2 formula knows nothing about the history of the gluing — and it lands on the same 160.',
        },
        {
          label: 'Per-cube audit',
          formula: '5 \\times 16 + 5 \\times 16 = 80 + 80 = 160',
          explanation: 'After the join each cube shows FIVE faces (96 − 16 = 80). Two wounded cubes, 160. Three doors, one answer: the census is proved.',
        },
      ],
      result: 'TSA = 160 exactly; V = 64 + 64 = 128 (volume adds, untouched). The skill is the census question — which faces die, and how many — and it transfers to every combination question the exam can print.',
    },
    {
      kind: 'para',
      text: 'Notice what did NOT change: the volume. 64 + 64 = 128 either way — gluing conserves flesh, exactly as Section 6 promised. The exam’s phrasing “two cubes joined end to end” is a census instruction in disguise: end to end kills one pair of faces; stacked face-to-face also kills one pair; joined along an edge or at a mere corner is a different and trickier story that boards avoid. And the count scales: three cubes of side 4 in a row kill two pairs, 3 × 96 − 2 × 32 = 224; a 2 × 2 × 2 block of unit cubes kills many more. Every variant is the same question — list the faces, mark the dead, price the living.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '“Joined” is a census instruction',
      text: 'Whenever a question glues solids, WRITE THE CENSUS before any arithmetic: (1) list each part’s faces; (2) mark the glued pairs — every join kills TWO faces, one from each part; (3) price the survivors. The classic half-step is subtracting only ONE hidden face (192 − 16 = 176): wrong, because the seam buries one face from EACH side. The other half-trap is subtracting from the volume: volume never loses anything to gluing — 128 is 128. And when the exam asks for “the surface area of the combination”, it means the LIVING surface: the answer 160, not 192, is the entire mark.',
    },

    /* -------------------------------------------------------------- */
    /* 8. volume conservation                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Conserved volume: melting, recasting, displacement' },
    {
      kind: 'para',
      text: 'The last machine of the lesson is the oldest idea in mensuration: AMOUNT OF STUFF does not care about SHAPE OF STUFF. Melt a solid and its volume survives the furnace exactly; recast it and the new solid carries the same flesh; submerge it and it pushes out exactly its own volume of water. None of this needs a formula of its own — it needs the discipline of setting volumes equal and cancelling π. The chapter’s flagged formulas supply the flesh; conservation supplies the equation.',
    },
    {
      kind: 'para',
      text: 'The melting witness, in full. A sphere of radius 4.2 is melted and recast as a cylinder of radius 6. Sphere flesh: $\\tfrac{4}{3}\\pi \\times 4.2^{3} = \\tfrac{4}{3}\\pi \\times 74.088 = 98.784\\pi$. Cylinder flesh: $\\pi \\times 36 \\times h$. Set equal and cancel π: $36h = 98.784$, so $h = 2.74$ — and notice the decimal TERMINATES: $98.784 ÷ 36 = 2.744$ exactly, a clean four-significant-figure answer with no π-value ever consulted and no rounding ever taken. That is the signature of a genuine conservation problem: the answer is exact because π cancels, and any decimal in the question was designed to terminate.',
    },
    {
      kind: 'figure',
      caption: 'Melting is volume conservation: the sphere r = 4.2 (V = 98.784π ≈ 310.3390887) is recast as the squat cylinder r = 6, h = 2.744, and 36π × 2.744 = 98.784π checks exactly. π cancels; the height is pure decimal arithmetic — 98.784 ÷ 36 = 2.744, terminating, no rounding.',
      svg: geo104Melt('Melting: the sphere of radius 4.2 is recast as a squat cylinder of radius 6 and height 2.744', 'Left: a rose-filled sphere of radius 4.2 with a dashed equator ellipse and radius mark. Centre: an amber arrow labelled melt plus recast with the note that volume is unchanged. Right: the resulting squat amber-tinted cylinder of radius 6 and height 2.744 with its rim ellipses. Captions give 98.784 pi on the left, the check 36 pi times 2.744 equals 98.784 pi on the right, and the exact division below.'),
    },
    {
      kind: 'derivation',
      title: 'The conservation machine: melt, recast, submerge',
      statement: 'Claim: melting, recasting and submerging are one machine — the volume is invariant, so set volumes equal and let π cancel.',
      steps: [
        {
          label: 'Melt: the flesh persists',
          formula: 'V_{new} = V_{old}',
          explanation: 'Melting changes shape, never amount: the new solid’s volume EQUALS the old. This is definition-level, owned by no calculus.',
        },
        {
          label: 'Recast into a cylinder',
          formula: '\\pi r_{c}^{2} h = V_{old} \\quad\\Rightarrow\\quad h = \\frac{V_{old}}{\\pi r_{c}^{2}}',
          explanation: 'One unknown — the height; divide by the base area. π sits on both sides and cancels: the arithmetic left over is pure decimal work.',
        },
        {
          label: 'The r = 4.2 witness',
          formula: '\\tfrac{4}{3}\\pi(4.2)^{3} = 98.784\\pi = \\pi \\cdot 36 \\cdot h \\quad\\Rightarrow\\quad h = \\frac{98.784}{36} = 2.744',
          explanation: '4.2³ = 74.088; times 4/3 gives 98.784; divided by 36 gives 2.744 exactly — a terminating decimal. No value of π was ever used: the machine’s signature.',
        },
        {
          label: 'Displace: the same machine',
          formula: '\\text{rise} = \\frac{V_{sub}}{A_{base}}',
          explanation: 'A fully submerged object pushes out exactly its own volume of water; spread over the tank’s base area, the level climbs by V/A. Sphere r = 3 into the 20 × 20 tank: 36π/400 = 0.09π ≈ 0.2827433 cm.',
        },
      ],
      result: 'One machine, three costumes: melt-and-set-equal, recast-and-divide, submerge-and-spread. Every answer is EXACT because π cancels; the decimals this lesson prints (2.744, 0.2827433) are engine outputs, not rounded hopes.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the displacement machine, end to end',
      steps: [
        'Set-up: a rectangular tank of base 20 × 20 (base area 400) holds water; a solid sphere of radius 3 is dropped in and sinks — fully submerged.',
        'The invariant: the sphere’s flesh V = (4/3)π × 27 = 36π ≈ 113.0973355 leaves the sphere and enters the water; nothing else changes.',
        'The rise: spread over the base, rise = 36π/400 = 0.09π ≈ 0.2827433 cm — under three millimetres, which is why the arithmetic, not the eye, is the instrument.',
        'The brim variant: if the tank were full to the brim, the SAME machine spills — overflow volume = 36π ≈ 113.0973355, exactly the sphere’s flesh.',
        'Honesty note: the model ignores wetting and surface tension (the exam does too), and the object must be FULLY submerged — a floating ball displaces only its weight’s worth of water, which is different physics.',
      ],
      answer: 'rise = 0.09π ≈ 0.2827433 cm — or overflow = 36π ≈ 113.0973355 if the tank was full: one machine, one cancelled π.',
    },
    {
      kind: 'figure',
      caption: 'The displacement register on the pinned tank: base 20 × 20 (area 400), sphere r = 3 fully submerged. The displaced volume 36π ≈ 113.0973355 spreads over the base as the rise 36π/400 = 0.09π ≈ 0.2827433 cm — drawn here at its true scale of 2.8 pixels; the amber sliver between the before (dashed teal) and after (solid amber) lines is the whole answer.',
      svg: geo104Tank('The water-rise tank: base 20 by 20, a submerged sphere of radius 3, and the amber sliver of rise', 'A rectangle tank outlined in ink with sep-tinted water, a rose sphere of radius 3 resting at the bottom with a dashed equator ellipse, a dashed teal before-line and a solid amber after-line separated by a thin amber-tinted sliver drawn true to scale, labels before and after on the right, and captions giving the displaced volume 36 pi and the rise 0.09 pi about 0.2827433 centimetres.'),
    },

    /* -------------------------------------------------------------- */
    /* 9. the examination shape                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The examination shape of this lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How the exam asks it — six registers, one pin set',
      text: '(1) Hemisphere census: a “closed hemisphere” prices TSA = 3πr², never the dome-only 2πr² — the flat disc πr² is the mark. (2) The certificate: sphere in cylinder → quote 2 : 3 in BOTH volume and surface; at R = 3 the pair is 36π ≈ 113.0973355 and 54π ≈ 169.6460033. (3) Ratio laws: cost ↔ skin ↔ r²; capacity ↔ flesh ↔ r³; inverse ladders SA 1 : 2 → r 1 : √2 → V 1 : 2√2. (4) Combinations: capsule, toy, tent — volumes add, hidden faces die, and the toy’s surd l = √34 ≈ 5.8309519 survives to the final line. (5) The joined-cubes trap: 160, not 192 — count the dead. (6) Conservation: melting with terminating decimals (2.744), displacement rise and overflow (0.09π ≈ 0.2827433). Board papers quote true π; aptitude papers want the 22/7 quick-check — know which key you are answering, and every number above is machine-verified in this book’s engine.',
    },
    {
      kind: 'para',
      text: 'The close. One family member remains unpriced by a formula of its own — the cone — and Lesson 10.5 turns to its most useful angle: the half-angle at the apex, the geometry that decides how wide a torch beam spreads, how much a CCTV eye sees, and how a view-cone sweeps a room. The combinations of this lesson already hint at it: every cone in a combination — the toy’s cone-on-hemisphere, the tent’s cone-on-cylinder — carries its apex angle silently, and 10.5 will make it speak, ending in the solid angle at a vertex, the face census’s next costume. Bring the discipline with you: volumes add, surfaces subtract, π cancels, and every decimal is checked.',
    },

    /* -------------------------------------------------------------- */
    /* terms + formula cards                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'sphere', def: 'The solid of all points within distance r of a fixed centre — the most symmetric solid there is: every plane through the centre slices it in the same great circle, and it has no base, no height, no slant, no edge and no corner. Its skin 4πr² and flesh (4/3)πr³ are the chapter’s two formulas flagged to Integral Calculus.' },
        { term: 'great circle', def: 'A slice through the centre: a disc of radius r, area πr² — the largest cross-section the sphere owns, and the plane that halves it into hemispheres. The sphere’s skin costs exactly four great discs (4πr² = 4 × πr²), an identity the band idea explains.' },
        { term: 'hemisphere', def: 'Half a sphere cut by a great-circle plane: flesh (2/3)πr³, dome 2πr², and — the census — a flat disc face of πr², so a CLOSED hemisphere’s total surface is 3πr². An open bowl or dome shows only the curved 2πr². Read the word “closed”; count the faces.' },
        { term: 'circumscribing cylinder', def: 'The tightest cylinder that swallows a sphere of radius R: the same radius R, height exactly the diameter 2R, touching at equator and poles. It is the certificate’s partner solid — cylinder flesh 2πR³, wrap 6πR².' },
        { term: 'Archimedes certificate', def: 'The exact relation between a sphere and its circumscribing cylinder: volumes in the ratio 2 : 3 AND total surface areas in the ratio 2 : 3, for every R. Witness R = 3: 36π ≈ 113.0973355 against 54π ≈ 169.6460033, both ways. Proved by Archimedes (c. 225 BCE) in On the Sphere and Cylinder; the figure was carved on his tomb.' },
        { term: 'combination of solids', def: 'Solids glued at congruent faces. Volumes ADD (gluing conserves flesh); surfaces are a FACE CENSUS — glued faces become interior and die, so the naive sum overcounts by twice each glued face. Capsule, toy and tent are the worked specimens.' },
        { term: 'hidden face', def: 'A face buried by gluing (or roofed over, or resting on the ground for free): real material, zero exposure, no surface-area contribution. Every join kills two of them — one from each part. The joined-cubes trap (192 vs 160) is the canonical audit.' },
        { term: 'volume conservation', def: 'The invariance behind melting and recasting: shape changes, amount does not — set volumes equal and cancel π. Sphere r = 4.2 recast as cylinder r = 6 gives h = 98.784/36 = 2.744 EXACT, no π-value ever used.' },
        { term: 'displacement', def: 'The water register of the same invariance: a fully submerged object pushes out exactly its own volume; spread over the tank’s base area A, the level rises by V/A. Sphere r = 3 into the 20 × 20 tank: rise 36π/400 = 0.09π ≈ 0.2827433 cm; full to the brim, the same 36π overflows.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The sphere’s two formulas (flagged)',
      latex: 'SA = 4\\pi r^{2} \\qquad V = \\tfrac{4}{3}\\pi r^{3}',
      note: 'r = 14 → 784π ≈ 2463.0086404 and 10976π/3 ≈ 11494.0403219; proofs owned by Integral Calculus, consequences verified here (the 22/7 quick-check at r = 14: 2464 and 11498⅔ ≈ 11498.6666667, over by 0.9913596 and 4.6263447)',
    },
    {
      kind: 'formula',
      name: 'The hemisphere’s three measures',
      latex: 'V = \\tfrac{2}{3}\\pi r^{3}, \\quad CSA = 2\\pi r^{2}, \\quad TSA = 3\\pi r^{2}',
      note: 'r = 6 → 144π ≈ 452.3893421, 72π ≈ 226.1946711, 108π ≈ 339.2920066; the TSA is the face census — dome 2πr² + disc πr²',
    },
    {
      kind: 'formula',
      name: 'The Archimedes certificate',
      latex: 'V_{sph} : V_{cyl} = SA_{sph} : TSA_{cyl} = 2 : 3',
      note: 'cylinder radius R, height 2R; witness R = 3: 36π ≈ 113.0973355 vs 54π ≈ 169.6460033, in BOTH volume and surface — exact for every R',
    },
    {
      kind: 'formula',
      name: 'The ratio laws and the inverse ladder',
      latex: 'SA_{1} : SA_{2} = r_{1}^{2} : r_{2}^{2}, \\qquad V_{1} : V_{2} = r_{1}^{3} : r_{2}^{3}',
      note: 'witness 2 : 3 → skins 4 : 9, flesh 8 : 27; the inverse ladder: SA 1 : 2 → radii 1 : √2 → flesh 1 : 2√2 ≈ 1 : 2.8284271',
    },
    {
      kind: 'formula',
      name: 'The combination census',
      latex: 'V_{total} = \\sum V_{parts}, \\qquad S_{total} = \\sum S_{exposed}',
      note: 'volumes add, hidden faces die; capsule 126π ≈ 395.8406744 / 96π ≈ 301.5928947; toy 33π ≈ 103.6725576 / π(18 + 3√34) ≈ 111.5040947; tent 57π ≈ 179.0707813 / canvas 45π ≈ 141.3716694; cubes 160, not 192',
    },
    {
      kind: 'formula',
      name: 'The conservation machine (melting and recasting)',
      latex: 'V_{new} = V_{old} \\quad\\Rightarrow\\quad h = \\frac{V_{old}}{\\pi r^{2}}',
      note: 'sphere r = 4.2 → cylinder r = 6: h = 98.784/36 = 2.744 EXACT (4.2³ = 74.088; ×4/3 = 98.784; π cancels, the decimal terminates)',
    },
    {
      kind: 'formula',
      name: 'The displacement machine',
      latex: '\\text{rise} = \\frac{V_{sub}}{A_{base}}',
      note: 'sphere r = 3 in the 20 × 20 tank: 36π/400 = 0.09π ≈ 0.2827433 cm; full to the brim, the same 36π ≈ 113.0973355 overflows',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [2,3,4,1,0] — PINNED 23410)                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A hemisphere is CLOSED (flat face included). Why is its total surface area 3πr² and not 2πr²?',
          options: [
            'because the dome alone measures 3πr² when the radius is cubed instead of squared',
            'because the flat face is a semicircle of area πr²/2, giving 2πr² + πr²/2',
            'because the dome contributes half the sphere’s skin, 2πr², AND the cut leaves a full circular disc of area πr²: 2πr² + πr² = 3πr²',
            'because a hemisphere is half a sphere and half of 4πr² is 2πr² — the flat face is open',
            'because the flat face measures 2πr² and the dome πr², and they add the same way',
          ],
          answer: 2,
          explain: 'The census: a closed hemisphere shows TWO faces. The dome is half the sphere’s skin, 2πr²; the great-circle cut leaves a FULL disc of area πr² (the flat face of a hemisphere is a whole circle, not a semicircle — the cut passes through the centre, so the disc has radius r). Together 3πr². Option (a) is numerology — 3πr² has a structural reason, and r³ belongs to volume, not area. Option (b) is the classic face error: the flat face is πr², not πr²/2. Option (d) is the dome-only trap — it prices an OPEN bowl, not a closed hemisphere. Option (e) swaps the two faces’ areas; the dome is the 2πr² piece. Whenever the word “closed” appears, count the faces.',
        },
        {
          q: 'A sphere sits inside its circumscribing cylinder (same radius, height = diameter). What ratio ties the two solids?',
          options: [
            '1 : 2, the sphere’s volume to the cylinder’s height',
            '3 : 4, the sphere’s surface to the cylinder’s lateral surface',
            '4 : 9, the square of the radius ratio',
            '2 : 3 — in BOTH volume and total surface area, exactly, for every radius',
            '1 : √2, the inverse-ladder radius ratio',
          ],
          answer: 3,
          explain: 'The Archimedes certificate: V_sphere/V_cylinder = (4/3)πR³/(2πR³) = 2/3 and SA_sphere/TSA_cylinder = 4πR²/6πR² = 2/3 — R and π cancel in both, so the ratio is exact at every radius. Witness R = 3: 36π ≈ 113.0973355 against 54π ≈ 169.6460033, both clauses. Option (a) compares a volume to a length — category error. Option (b) invents a lateral-only comparison that is not the certificate (lateral 4πR² vs sphere 4πR² would be 1 : 1, in fact). Option (c) is the two-spheres ratio law wearing the wrong clothes: 4 : 9 compares skins of DIFFERENT spheres, not sphere-to-cylinder. Option (e) is the inverse ladder of Section 5, no cylinder in sight. When you quote 2 : 3, name both clauses — that is what makes it the certificate.',
        },
        {
          q: 'Two spheres have radii 2 and 3. The ratio of their VOLUMES is:',
          options: [
            '2 : 3 — volumes scale with the radius',
            '4 : 9 — volumes scale with the squared radius',
            '6 : 9, the product of radius and 3',
            '4 : 6, the diameters in the same order',
            '8 : 27 — volumes scale with the CUBED radius ratio',
          ],
          answer: 4,
          explain: 'Flesh is r³: (2/3)³ = 8/27. Directly: (4/3)π·8 = 32π/3 ≈ 33.5103216 against (4/3)π·27 = 36π ≈ 113.0973355, and 33.5103216 : 113.0973355 = 8 : 27 exactly (π cancels). Option (a) is the linear guess — only LENGTHS scale like that. Option (b) is the SKIN law (4 : 9) applied to the wrong measure. Option (c) is invented arithmetic. Option (d) is the diameter ratio 4 : 6, which equals the radius ratio 2 : 3 and is still not the volume ratio. The full register: radii 2 : 3 → skins 4 : 9 → flesh 8 : 27; keep the three ratios on three shelves.',
        },
        {
          q: 'A toy is a cone standing on a hemisphere, flat faces glued. Which faces survive into the toy’s total surface area?',
          options: [
            'every face of both solids, added — gluing changes nothing about surface',
            'the cone’s curved skin πrl and the hemisphere’s dome 2πr² — the two glued flat faces are hidden and die',
            'only the cone’s surface; the hemisphere is completely covered by the cone',
            'the cone’s flat base disc πr² and the hemisphere’s dome 2πr²',
            'twice the hemisphere’s TSA, since the toy is half cone, half hemisphere',
          ],
          answer: 1,
          explain: 'The census discipline: volumes add, but glued faces become interior and die. In the toy the cone’s base disc (πr²) and the hemisphere’s flat disc (πr²) are glued face-to-face at the junction — both are hidden, so the living surface is cone skin πrl plus dome 2πr² = π(18 + 3√34) ≈ 111.5040947 at r = 3, h = 5, l = √34 ≈ 5.8309519. Option (a) is the naive closed-sum error (here it would add 18π ≈ 56.5486678 of phantom surface). Option (c) is false — the dome is the toy’s bottom and fully exposed. Option (d) resurrects a dead face (the cone’s base is glued) while pricing the dome correctly. Option (e) has no meaning: “twice the TSA” counts every hidden face twice over. List the faces; mark the dead; price the living.',
        },
        {
          q: 'A solid sphere of radius 3 is dropped into a rectangular tank of base 20 × 20 and sinks, fully submerged. The water level rises by:',
          options: [
            '0.09π ≈ 0.2827433 cm — the rise is V/base area = 36π/400',
            '3 cm, the radius of the ball',
            '4 cm — the displaced volume divided by the sphere’s own cross-section 9π',
            '12π cm — one third of the displaced volume, as if only part of the ball entered',
            '36π ≈ 113.0973355 cm — the displaced volume itself',
          ],
          answer: 0,
          explain: 'The displacement machine: the fully submerged sphere pushes out exactly its flesh, V = (4/3)π·27 = 36π ≈ 113.0973355, and that volume spreads over the base area 400: rise = 36π/400 = 0.09π ≈ 0.2827433 cm — under three millimetres. Option (b) confuses a LENGTH of the ball with the rise. Option (c) divides by the ball’s own great-circle area: the water spreads over the TANK’s base, area 400 — the ball’s cross-section is irrelevant once it is fully under. Option (d) takes a fraction of the displaced volume with no area anywhere — a rise is volume OVER area, and 400 is the only area in the story. Option (e) names the displaced VOLUME as if it were a rise — cm³ masquerading as cm; if the tank were full to the brim, that same 36π would be the OVERFLOW volume, not a height. Same machine, two costumes: rise when there is headroom, overflow when there is none.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Spheres, Hemispheres, Combinations and Conserved Volume',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A solid sphere has radius 7. Find its total surface area and its volume (true π, seven places), and state what the 22/7 quick-check gives for each.',
            solution: [
              'Skin: SA = 4πr² = 4π × 49 = 196π ≈ 615.7521601.',
              'Flesh: V = (4/3)πr³ = (4/3)π × 343 = 1372π/3 ≈ 1436.7550402.',
              'Quick-check with 22/7: SA = 4 × 22/7 × 49 = 616, over by 0.2478399.',
              'V = (4/3) × 22/7 × 343 = 4 × 22 × 49/3 = 4312/3 = 1437⅓ ≈ 1437.3333333, over by 0.5782931.',
              'The 7s cancel in the quick-check — that is why 22/7 is the aptitude shortcut — but the canon is over in both measures, because 22/7 exceeds π.',
              'Hence SA = 196π ≈ 615.7521601 and V = 1372π/3 ≈ 1436.7550402; the 22/7 canon answers 616 and 1437⅓.',
            ],
            answer: 'SA = 196π ≈ 615.7521601; V = 1372π/3 ≈ 1436.7550402 (22/7 quick-check: 616 and 4312/3 = 1437⅓, both slightly over).',
          },
          {
            q: 'A closed hemisphere has radius 2. Find its volume, its curved surface area, and its total surface area.',
            solution: [
              'Flesh: V = (2/3)πr³ = (2/3)π × 8 = 16π/3 ≈ 16.7551608.',
              'Dome: CSA = 2πr² = 2π × 4 = 8π ≈ 25.1327412.',
              'Face census: a closed hemisphere shows the dome AND the flat disc πr² = 4π ≈ 12.5663706.',
              'TSA = 8π + 4π = 12π ≈ 37.6991118 — the 3πr² count, dome + disc.',
              'Hence V ≈ 16.7551608, CSA ≈ 25.1327412, TSA ≈ 37.6991118.',
            ],
            answer: 'V = 16π/3 ≈ 16.7551608; CSA = 8π ≈ 25.1327412; TSA = 12π ≈ 37.6991118 (dome 8π + disc 4π).',
          },
          {
            q: 'A sphere has DIAMETER 10. Find its volume and its surface area — and name the trap a diameter question sets.',
            solution: [
              'Halve first: r = d/2 = 5. The formulas know r, not d.',
              'V = (4/3)π × 125 = 500π/3 ≈ 523.5987756 — the very sphere 10.1 swept out of the r = 5 semicircle.',
              'SA = 4π × 25 = 100π ≈ 314.1592654.',
              'The trap: plugging d = 10 straight in gives 4πd² = 400π (four times the true skin) and (4/3)πd³ = 4000π/3 (eight times the true flesh).',
              'Hence V = 500π/3 ≈ 523.5987756 and SA = 100π ≈ 314.1592654, with r = 5 named first.',
            ],
            answer: 'r = 5 → V = 500π/3 ≈ 523.5987756, SA = 100π ≈ 314.1592654; plugging d in directly overstates SA ×4 and V ×8.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Two spheres have radii 2 and 3. Give the ratio of their surface areas and of their volumes, and verify both ratios by computing all four quantities.',
            solution: [
              'Skin law: SA ratio = (r ratio)² = 4 : 9.',
              'Flesh law: V ratio = (r ratio)³ = 8 : 27.',
              'Verify skins: 4π × 4 = 16π ≈ 50.2654825 against 4π × 9 = 36π ≈ 113.0973355 — and 16π : 36π = 4 : 9.',
              'Verify flesh: (4/3)π × 8 = 32π/3 ≈ 33.5103216 against (4/3)π × 27 = 36π ≈ 113.0973355 — and 32π/3 : 36π = 8 : 27.',
              'π cancels in both ratios: the LAWS are exact even though the QUANTITIES carry π.',
              'Hence skins 4 : 9 and flesh 8 : 27 — the r² and r³ laws, witnessed.',
            ],
            answer: 'skins 4 : 9 (16π vs 36π); flesh 8 : 27 (32π/3 vs 36π) — both laws verified by direct computation.',
          },
          {
            q: 'A closed hemispherical bowl of radius 10 is (a) drained of its content and (b) wrapped over its whole outside. Find both quantities.',
            solution: [
              'Content = flesh: V = (2/3)π × 1000 = 2000π/3 ≈ 2094.3951024.',
              'Wrap = TOTAL surface, by census: the dome 2π × 100 = 200π ≈ 628.3185307 plus the flat disc π × 100 = 100π ≈ 314.1592654.',
              'TSA = 200π + 100π = 300π ≈ 942.4777961 — the 3πr² law at r = 10.',
              'The word “closed” is doing census work: without the flat face, the wrap would be 200π only.',
              'Hence drain 2000π/3 ≈ 2094.3951024 and wrap 300π ≈ 942.4777961.',
            ],
            answer: 'V = 2000π/3 ≈ 2094.3951024; TSA = 300π ≈ 942.4777961 (dome 200π + disc 100π).',
          },
          {
            q: 'A marble sphere of radius 2 sinks to the bottom of a rectangular tank of base 10 × 10, fully submerged. How far does the water level rise?',
            solution: [
              'Displaced flesh: V = (4/3)π × 8 = 32π/3 ≈ 33.5103216.',
              'Base area: 10 × 10 = 100.',
              'Rise = V/A = 32π/300 = 8π/75 ≈ 0.3351032 cm.',
              'The machine, not the eye: the whole answer is a volume spread over an area — π cancelled inside the division, and the decimal is the engine’s 7-place output.',
              'Hence the level climbs ≈ 0.3351032 cm.',
            ],
            answer: 'rise = 32π/300 = 8π/75 ≈ 0.3351032 cm.',
          },
        ] },

        { level: 'L3', questions: [
          {
            q: 'A toy is made by standing a cone of radius 3 and height 5 on a hemisphere of radius 3. Find its volume and its total surface area — and say exactly which faces died at the junction.',
            solution: [
              'Volume adds: cone (1/3)π × 9 × 5 = 15π ≈ 47.1238898; hemisphere (2/3)π × 27 = 18π ≈ 56.5486678.',
              'V = 15π + 18π = 33π ≈ 103.6725576.',
              'Slant: l = √(3² + 5²) = √34 ≈ 5.8309519 — kept as a surd to the final line, never rounded early.',
              'Census: alive — the cone’s curved skin πrl = 3√34π ≈ 54.9554269 and the dome 2πr² = 18π ≈ 56.5486678; dead — the cone’s base disc 9π and the hemisphere’s flat disc 9π, glued face to face.',
              'TSA = 3√34π + 18π = π(18 + 3√34) ≈ 111.5040947 — computed in one piece.',
              'Hence V = 33π ≈ 103.6725576 and TSA = π(18 + 3√34) ≈ 111.5040947; the two junction flats died.',
            ],
            answer: 'V = 33π ≈ 103.6725576; TSA = π(18 + 3√34) ≈ 111.5040947 — cone skin and dome live, both junction flats die.',
            figures: [
              {
                caption: 'Exercise 7, solved on the figure: the cone (h = 5, slant l = √34 ≈ 5.8309519) standing on the hemisphere dome (r = 3); the dashed red junction ellipse carries the two death crosses; the arithmetic separates the living πrl + 18π from the dead 18π and lands on TSA = π(18 + 3√34) ≈ 111.5040947.',
                svg: geo104SolToy('The toy censused: cone on hemisphere with the dead junction flats crossed', 'A triangle cone with teal dashed height 5, orange slant dot labelled l equals root 34 about 5.8309519, standing on an amber-tinted dome, a dashed red junction ellipse with two red crosses, and the arithmetic lines: volume 33 pi, living skin 3 root 34 pi plus 18 pi, dead flats 18 pi, total pi of 18 plus 3 root 34 about 111.5040947.'),
              },
            ],
          },
          {
            q: 'Two cubes of side 4 are joined end to end into a cuboid. A student answers “surface area 192”. Give the correct value with the correction, and the cuboid cross-check.',
            solution: [
              'The student summed the closed cubes: 6 × 16 + 6 × 16 = 192 — correct only for two SEPARATE cubes.',
              'The join buries TWO 4 × 4 faces: the right face of the left cube and the left face of the right cube — 32 square units die.',
              'Correct TSA = 192 − 32 = 160.',
              'Cross-check: the solid is the cuboid 8 × 4 × 4, and 2(8×4 + 8×4 + 4×4) = 2(32 + 32 + 16) = 160 — the 10.2 formula agrees with the census.',
              'Volume check: 64 + 64 = 128 — gluing never touches flesh.',
              'Hence TSA = 160, not 192; the mark lives in counting the dead.',
            ],
            answer: 'TSA = 160 (naive 192 minus the two dead 4 × 4 faces, 32); cross-check 2(32 + 32 + 16) = 160; V = 128.',
            figures: [
              {
                caption: 'Exercise 8, solved on the figure: the two squares of side 4 with their shared seam in thick red and one death cross — one seam square, but TWO faces die; the arithmetic column runs 96 + 96 = 192 → −16 −16 → 160, with the volume 128 adding unchanged.',
                svg: geo104SolSeam('The seam census: two squares of side 4 sharing a red seam edge with a death cross', 'Two tinted squares of side 4 side by side sharing a thick red vertical edge carrying a red cross, dimension labels 4, 4 and 4, and the arithmetic column: each cube 96, naive 192, the seam buries 2 faces minus 16 minus 16, total 160, volume 128.'),
              },
            ],
          },
          {
            q: 'A solid metal sphere of radius 4.2 is melted and recast as a cylinder of base radius 6. Find the cylinder’s height, and verify it by re-multiplying.',
            solution: [
              'Conservation: V_cylinder = V_sphere — the furnace changes shape, not amount.',
              'Sphere: (4/3)π × 4.2³; 4.2³ = 74.088, and (4/3) × 74.088 = 98.784 — so V = 98.784π.',
              'Cylinder: π × 6² × h = 36πh.',
              'Cancel π: 36h = 98.784, so h = 98.784/36 = 2.744 — exact, a terminating decimal, no π-value ever consulted.',
              'Verify: 36π × 2.744 = 98.784π ✓ — the flesh round-trips through the division and the multiplication.',
              'Hence h = 2.744 EXACT.',
            ],
            answer: 'h = 2.744 EXACT (98.784/36 with π cancelled), verified by 36π × 2.744 = 98.784π.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'A sphere of radius 5 is inscribed in its circumscribing cylinder. Find both volumes and both total surface areas, and verify the certificate’s ratio in both clauses.',
            solution: [
              'Cylinder (radius 5, height 10): V = π × 25 × 10 = 250π ≈ 785.3981634.',
              'TSA cyl = 2π × 5 × 10 + 2π × 25 = 100π + 50π = 150π ≈ 471.2388980.',
              'Sphere: V = (4/3)π × 125 = 500π/3 ≈ 523.5987756 — the very number 10.1 swept; SA = 4π × 25 = 100π ≈ 314.1592654.',
              'Volume clause: 3 × 500π/3 = 500π = 2 × 250π ✓ — ratio 2 : 3 exact.',
              'Surface clause: 3 × 100π = 300π = 2 × 150π ✓ — ratio 2 : 3 exact again.',
              'Hence the certificate at R = 5: the sphere fills 2/3 of the cylinder’s flesh and wears 2/3 of its wrap.',
            ],
            answer: 'V 500π/3 ≈ 523.5987756 vs 250π ≈ 785.3981634; SA 100π ≈ 314.1592654 vs 150π ≈ 471.2388980 — both clauses 2 : 3 exact.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the R = 5 cylinder with the inscribed sphere touching at equator and poles; the left column certifies the volumes (500π/3 against 250π), the right column the surfaces (100π against 150π), and both green lines verify 3 × small = 2 × large.',
                svg: geo104SolArch('The certificate at R = 5: inscribed sphere in its cylinder with both ratio clauses verified', 'A cylinder of radius 5 and height 10 drawn true to scale with an ink sphere inscribed, dashed teal equator, radius R equals 5 marked, left column giving sphere volume 500 pi over 3 about 523.5987756 and cylinder volume 250 pi about 785.3981634 with the exact 2 to 3 check, right column giving surface areas 100 pi about 314.1592654 and 150 pi about 471.2388980 with the same check.'),
              },
            ],
          },
          {
            q: 'A hemispherical bowl of radius 6 is pushed dome-down into a rectangular tank of base 20 × 20 until fully submerged. How far does the water rise?',
            solution: [
              'Displaced flesh: the closed hemisphere’s V = (2/3)π × 216 = 144π ≈ 452.3893421.',
              'Base area: 20 × 20 = 400.',
              'Rise = V/A = 144π/400 = 0.36π ≈ 1.1309734 cm.',
              'Shape audit: the orientation — dome-down, flat face up — is irrelevant; displacement counts VOLUME only, whatever faces the water sees.',
              'Scale check: this is four times the pinned sphere-r = 3 rise (0.36π vs 0.09π), because 144π = 4 × 36π — the machine is linear in the displaced volume.',
              'Hence the level climbs ≈ 1.1309734 cm.',
            ],
            answer: 'rise = 144π/400 = 0.36π ≈ 1.1309734 cm.',
            figures: [
              {
                caption: 'Exercise 11, solved on the figure: the dome-down hemisphere (radius 6) resting on the tank floor of the 20 × 20 tank, water filled to the amber after-line 11.3 pixels above the dashed teal before-line — the rise 0.36π ≈ 1.1309734 cm drawn true to scale.',
                svg: geo104SolRise('The dome-down hemisphere displacing 144 pi of water in the 20 by 20 tank', 'A tank rectangle with sep-tinted water, a rose hemisphere resting dome-down on the floor with its flat face up outlined by a dashed red ellipse and cross, a dashed teal before-line and a solid amber after-line separated by an amber sliver, labels before and after, and the rise line 144 pi over 400 equals 0.36 pi about 1.1309734 centimetres.'),
              },
            ],
          },
        ] },

        { level: 'L5', questions: [
          {
            q: 'Sphere A’s surface area is exactly half of sphere B’s. Give the ratio of their radii and of their volumes, and witness both ratios with radii 2 and 2√2.',
            solution: [
              'Skin law inverted: SA ratio 1 : 2 → radius ratio 1 : √2 (the square root undoes the square; √2 = 1.4142136).',
              'Flesh: cube the radius ratio — 1 : (√2)³ = 1 : 2√2 ≈ 1 : 2.8284271.',
              'Witness: take r_A = 2 and r_B = 2√2 = 2.8284271.',
              'Skins: 4π × 4 = 16π ≈ 50.2654825 against 4π × 8 = 32π ≈ 100.5309649 — exactly 1 : 2.',
              'Flesh: (4/3)π × 8 = 32π/3 ≈ 33.5103216 against (4/3)π × 16√2 = 64√2π/3 ≈ 94.7815027 — exactly 1 : 2√2.',
              'Hence radii 1 : √2 and volumes 1 : 2√2: half the skin buys only ≈ 0.3535534 of the flesh — a bit over a quarter.',
            ],
            answer: 'radii 1 : √2 (1.4142136); volumes 1 : 2√2 ≈ 1 : 2.8284271; witnessed by r = 2 and r = 2√2 (skins 16π : 32π, flesh 32π/3 : 64√2π/3).',
          },
          {
            q: 'A medicine capsule is a cylinder of radius 3 and length 10 with a hemisphere of radius 3 capping each end. Find its capacity, its surface area, and the cost of polishing the whole surface at ₹2 per cm².',
            solution: [
              'Capacity: cylinder π × 9 × 10 = 90π ≈ 282.7433388; the two caps make one whole sphere, 36π ≈ 113.0973355.',
              'V = 90π + 36π = 126π ≈ 395.8406744 — volume adds, nothing dies.',
              'Census: alive — the wall 2π × 3 × 10 = 60π ≈ 188.4955592 and the two domes together 4π × 9 = 36π ≈ 113.0973355; dead — two end discs and two cap flats.',
              'TSA = 60π + 36π = 96π ≈ 301.5928947.',
              'Polish cost = rate × area = 2 × 96π = 192π ≈ 603.1857895 rupees.',
              'Hence capacity 126π ≈ 395.8406744 cm³, surface 96π ≈ 301.5928947 cm², cost 192π ≈ 603.1857895.',
            ],
            answer: 'V = 126π ≈ 395.8406744; TSA = 96π ≈ 301.5928947; polish cost 192π ≈ 603.1857895.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register (stated, not proved here): the band law says a band of a sphere of radius R cut by two parallel planes distance h apart has curved area 2πRh, wherever the band sits. Verify the law at its two endpoint cases, use it for a band of height 2 on a sphere of radius 5, and say whose proof is flagged.',
            solution: [
              'Endpoint 1: the whole sphere is the band of height h = 2R — area 2πR · 2R = 4πR², exactly the flagged skin formula.',
              'Endpoint 2: the hemisphere’s dome is the band of height h = R — area 2πR · R = 2πR², exactly the dome census of Section 3.',
              'Both endpoints agree with formulas this lesson already machine-verified; the law is consistent where we can check it exactly.',
              'The in-between case: sphere R = 5, band h = 2 → area 2π × 5 × 2 = 20π ≈ 62.8318531 — the same price whether the band hugs a pole or straddles the equator.',
              'The general “wherever it sits” is the part whose proof is one integral — flagged to Integral Calculus, as the book flags 4πR² itself.',
              'Hence 20π ≈ 62.8318531 for the R = 5, h = 2 band; endpoints verified, proof owned by Calculus.',
            ],
            answer: 'endpoints 4πR² (h = 2R) and 2πR² (h = R) both check; band R = 5, h = 2 → 20π ≈ 62.8318531; the general proof is flagged to Integral Calculus.',
          },
          {
            q: 'A solid sphere of radius 3 is dropped into a tank of base 20 × 20 that is FULL to the brim. The overflow is caught, then melted and recast as a cylinder of base radius 2. Find the overflow volume and the cylinder’s height — one chain, two machines.',
            solution: [
              'Machine 1, displacement at the brim: overflow = displaced flesh = (4/3)π × 27 = 36π ≈ 113.0973355.',
              'Machine 2, conservation: the cylinder holds the same flesh — π × 2² × h = 36π.',
              'Cancel π: 4h = 36, so h = 9 — exact, π gone.',
              'The chain: the ball’s flesh becomes water temporarily, then metal again — volume is the conserved currency at every step, which is why the final answer is exact.',
              'Hence overflow 36π ≈ 113.0973355 cm³ and cylinder height 9 cm EXACT.',
            ],
            answer: 'overflow = 36π ≈ 113.0973355 cm³; cylinder height h = 36π/4π = 9 cm EXACT — displacement feeding conservation.',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 10.5 — from docs/research/geo-ch10-wip/part-geo105.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — mid blue family,    */
/* hue-shifted to the solid-angle close of the solids chapter)         */
/* ------------------------------------------------------------------ */
const c105 = {
  ink: '#14532d', // primary text — deep violet ink
  mid: '#0d9488', // mid blue — axes, angles, structure
  teal: '#0f766e', // captions, secondary structure, sibling units
  amber: '#b45309', // sums, motion arrows, connectors
  orange: '#c2410c', // ticks, highlights, key values
  red: '#b91c1c', // centres, right angles, the trap ✗
  green: '#15803d', // verdicts, EXACT flags, the honest yes
  panel: '#fef3c7', // blue tinted fill
  panel2: '#ffedd5', // violet tinted fill
  sep: '#fcd34d', // light separators (bar fills, arcs)
  faint: '#fcd34d', // faint arcs, grids
  white: '#ffffff',
  paper: '#ffedd5',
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
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo105Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c105.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo105Dot = (x: number, y: number, color = c105.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo105Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 1.8, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** ellipse (the 3-D disc: cone bases, beam cross-sections, cap rims) */
const geo105Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill: string, fillOp: number, stroke: string, w = 1.8, dash = '',
): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo105Circ = (cx: number, cy: number, r: number, color = c105.mid, w = 1.8, dash = ''): string =>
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
  parts.push(`<path d="M ${lx} ${by} A 180 34 0 0 0 ${rx} ${by}" fill="none" stroke="${c105.mid}" stroke-width="1.8"/>`)
  parts.push(geo105Line(ax, ay, lx, by, c105.ink, 1.8))
  parts.push(geo105Line(ax, ay, rx, by, c105.ink, 1.8))
  // the through-axis cross-section: shaded triangle apex–diameter
  parts.push(geo105Poly([[ax, ay], [lx, by], [rx, by]], c105.panel, 0.5, c105.mid, 2))
  // axis (dashed) and radius, with the right angle at the base centre
  parts.push(geo105Line(ax, ay, bx, by, c105.teal, 1.8, '6 5'))
  parts.push(geo105Line(bx, by, rx, by, c105.mid, 1.8))
  parts.push(geo105RA(bx, by, 0, -1, 1, 0, 13, c105.red))
  // half-angle arcs at the apex: axis is screen 90°, right slant is 53.130°
  parts.push(geo105Arc(ax, ay, 100, (53.13 * Math.PI) / 180, Math.PI / 2, c105.orange, 1.8))
  parts.push(geo105Arc(ax, ay, 100, Math.PI / 2, (126.87 * Math.PI) / 180, c105.faint, 1.8, '4 4'))
  parts.push(geo105Txt(392, 138, 'θ/2 = 36.8698976°', 12.5, c105.orange, 'start', '700'))
  // labels
  parts.push(geo105Txt(420, 186, 'l = 10 (slant)', 12, c105.ink, 'start'))
  parts.push(geo105Txt(410, 294, 'r = 6 (base radius)', 12, c105.mid, 'middle'))
  parts.push(geo105Txt(320, 184, 'h = 8', 12, c105.teal, 'start'))
  parts.push(geo105Dot(ax, ay, c105.red, 4.5), geo105Dot(bx, by, c105.ink, 4), geo105Dot(rx, by, c105.mid, 4))
  parts.push(geo105Txt(332, 62, 'apex', 11.5, c105.red, 'start'))
  parts.push(geo105Txt(338, 316, 'base centre', 11, c105.ink, 'start'))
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
  parts.push(`<rect x="54" y="176" width="46" height="48" rx="7" fill="${c105.panel}" stroke="${c105.ink}" stroke-width="2"/>`)
  parts.push(geo105Line(100, 184, 100, 216, c105.ink, 2))
  parts.push(geo105Txt(76, 244, 'torch', 11, c105.ink))
  // the beam wedge (panel fill) and its two edge rays
  parts.push(geo105Poly([[ax, ay], [ex, top], [ex, bot]], c105.panel2, 0.5, c105.amber, 2))
  // the axis (dashed) and the beam disc at distance 12
  parts.push(geo105Line(ax, ay, ex, ey, c105.teal, 2, '6 5'))
  parts.push(geo105Ell(ex, ey, 14, 120, c105.panel, 0.6, c105.mid, 1.8))
  parts.push(geo105Line(ex, top, ex, bot, c105.mid, 1.8))
  // half-angle arc (upper) and mirror arc (lower, fainter)
  parts.push(geo105Arc(ax, ay, 96, (-22.62 * Math.PI) / 180, 0, c105.orange, 1.8))
  parts.push(geo105Arc(ax, ay, 96, 0, (22.62 * Math.PI) / 180, c105.faint, 1.8, '4 4'))
  parts.push(geo105Txt(204, 172, 'half-angle = 22.6198649°', 12.5, c105.orange, 'start', '700'))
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
  parts.push(geo105Arc(cxL, cyL, rL, (-60 * Math.PI) / 180, 0, c105.amber, 1.8))
  parts.push(geo105Line(cxL, cyL, cxL + rL, cyL, c105.ink, 1.8))
  parts.push(geo105Line(cxL, cyL, cxL + rL * Math.cos((-60 * Math.PI) / 180), cyL + rL * Math.sin((-60 * Math.PI) / 180), c105.ink, 1.8))
  parts.push(geo105Arc(cxL, cyL, 36, (-60 * Math.PI) / 180, 0, c105.red, 1.8))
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
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xRr.toFixed(1)} ${bndY}" fill="none" stroke="${c105.mid}" stroke-width="2"/>`)
  // axis to the pole, radius to the rim, the half-angle α at the centre
  parts.push(geo105Line(cxR, cyR, cxR, poleY, c105.teal, 2, '6 5'))
  parts.push(geo105Line(cxR, cyR, xRr, bndY, c105.ink, 1.8))
  parts.push(geo105Line(515, 114, 490, 145, c105.amber, 1.6))
  parts.push(geo105Txt(600, 112, 'cap A = ω r²', 12, c105.amber, 'end', '700'))
  parts.push(geo105Arc(cxR, cyR, 46, (-90 * Math.PI) / 180, (-30 * Math.PI) / 180, c105.red, 1.8))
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
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xRr.toFixed(1)} ${bndY}" fill="none" stroke="${c105.mid}" stroke-width="2"/>`)
  // axis, radius, half-angle at the centre (true scale: 60° between them)
  parts.push(geo105Line(cx, cy, cx, poleY, c105.teal, 2, '6 5'))
  parts.push(geo105Line(cx, cy, xRr, bndY, c105.ink, 1.8))
  parts.push(geo105Arc(cx, cy, 58, (-90 * Math.PI) / 180, (-30 * Math.PI) / 180, c105.orange, 1.8))
  parts.push(geo105Txt(302, 196, 'α = 60°', 12.5, c105.orange, 'end', '700'))
  parts.push(geo105Txt(446, 180, 'r = 1 (unit sphere)', 12, c105.ink, 'start'))
  parts.push(geo105Txt(cx, 94, 'cap A = π', 12.5, c105.amber, 'middle', '700'))
  parts.push(geo105Txt(214, 218, 'cap rim', 10.5, c105.mid, 'middle'))
  parts.push(geo105Dot(cx, cy, c105.red, 4.5))
  parts.push(geo105Txt(350, 306, 'centre = the cone’s apex', 11, c105.red, 'middle'))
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
  parts.push(geo105Line(x0, y0, 566, y0, c105.ink, 1.8))
  parts.push(geo105Head(566, y0, 0, c105.ink))
  parts.push(geo105Line(x0, y0, x0, 56, c105.ink, 1.8))
  parts.push(geo105Head(x0, 56, -90, c105.ink))
  parts.push(geo105Txt(320, 392, 'α — the half angle, in degrees', 12, c105.ink))
  parts.push(geo105Txt(26, 64, 'Ω (sr)', 12, c105.ink, 'start'))
  // the curve: Ω(α) = 2π(1 − cos α), sampled every 5°
  const pts: string[] = []
  for (let a = 0; a <= 90; a += 5) {
    const om = 2 * Math.PI * (1 - Math.cos((a * Math.PI) / 180))
    pts.push(`${px(a).toFixed(1)},${py(om).toFixed(1)}`)
  }
  parts.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c105.mid}" stroke-width="1.8"/>`)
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
  parts.push(geo105Line(ax, ay, p(210, eR)[0], p(210, eR)[1], c105.ink, 1.8))
  parts.push(geo105Line(ax, ay, p(210, eL)[0], p(210, eL)[1], c105.ink, 1.8))
  parts.push(geo105Line(ax, ay, ax, ay + 218, c105.teal, 1.8, '6 5'))
  // the two cap arcs (the caps sit on spheres centred at the apex)
  parts.push(geo105Arc(ax, ay, r2, (eR * Math.PI) / 180, (eL * Math.PI) / 180, c105.amber, 2))
  parts.push(geo105Arc(ax, ay, r1, (eR * Math.PI) / 180, (eL * Math.PI) / 180, c105.mid, 2))
  // labels at the arc endpoints (the endpoints ride the cone edges)
  parts.push(geo105Txt(365, 118, 'r = 1', 11.5, c105.mid, 'start'))
  parts.push(geo105Txt(405, 182, 'r = 2', 11.5, c105.amber, 'start'))
  parts.push(geo105Txt(300, 150, 'A = π', 11.5, c105.ink, 'middle', '700'))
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
  parts.push(geo105Line(lx, ly, lx + fanR, ly - drop(fanR), c105.amber, 1.8))
  parts.push(geo105Line(lx, ly, lx + fanR, ly + drop(fanR), c105.amber, 1.8))
  parts.push(geo105Line(lx, ly, lx + fanR, ly, c105.teal, 2, '6 5'))
  // the two patch arcs (endpoints ride the fan edges): 3 km inner, 6 km outer
  parts.push(geo105Arc(lx, ly, r1, -aRad, aRad, c105.mid, 2))
  parts.push(geo105Arc(lx, ly, r2, -aRad, aRad, c105.orange, 2))
  parts.push(geo105Txt(lx + r1 + 8, ly - 14, '3 km: ≈ 47,728 m²', 11.5, c105.mid, 'start', '700'))
  parts.push(geo105Txt(lx + r2 + 8, ly - 30, '6 km: ≈ 190,911 m²', 11.5, c105.orange, 'start', '700'))
  // the half angle between axis and upper edge
  parts.push(geo105Arc(lx, ly, 84, -aRad, 0, c105.red, 1.8))
  parts.push(geo105Txt(210, 156, 'α = 10°', 12, c105.red, 'start', '700'))
  parts.push(geo105Txt(440, 202, 'the beam axis (sea level)', 11, c105.teal, 'end'))
  parts.push(geo105Txt(320, ly - 96, 'the instant fan: azimuth Φ = 20°, elevation ±10°', 11.5, c105.amber, 'middle', '700'))
  // the lighthouse: lantern room on a tower, below the beam origin
  parts.push(geo105Poly([[lx - 12, ly + 10], [lx + 12, ly + 10], [lx + 22, ly + 160], [lx - 22, ly + 160]], c105.panel, 0.9, c105.ink, 1.8))
  parts.push(`<rect x="${lx - 15}" y="${ly - 16}" width="30" height="26" rx="4" fill="${c105.amber}" fill-opacity="0.85" stroke="${c105.ink}" stroke-width="2"/>`)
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
  parts.push(`<path d="M ${lx} ${by} A 144 28 0 0 0 ${rx} ${by}" fill="none" stroke="${c105.mid}" stroke-width="1.8"/>`)
  parts.push(geo105Poly([[ax, ay], [lx, by], [rx, by]], c105.panel, 0.5, c105.mid, 1.8))
  parts.push(geo105Line(ax, ay, bx, by, c105.teal, 1.8, '6 5'))
  parts.push(geo105Line(bx, by, rx, by, c105.mid, 1.8))
  parts.push(geo105RA(bx, by, 0, -1, 1, 0, 13, c105.red))
  parts.push(geo105Arc(ax, ay, 88, (slantDeg * Math.PI) / 180, Math.PI / 2, c105.orange, 1.8))
  parts.push(geo105Txt(ax + 100, ay + 66, 'θ/2 = 36.8698976°', 12.5, c105.orange, 'start', '700'))
  parts.push(geo105Txt(rx + 10, (ay + by) / 2 + 4, 'l = 15', 12, c105.ink, 'start'))
  parts.push(geo105Txt((bx + rx) / 2, by - 6, 'r = 9', 12, c105.mid, 'middle'))
  parts.push(geo105Txt(294, 180, 'h = 12', 12, c105.teal, 'end'))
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
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY.toFixed(1)} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xRr.toFixed(1)} ${bndY.toFixed(1)}" fill="none" stroke="${c105.mid}" stroke-width="2"/>`)
  parts.push(geo105Line(cx, cy, cx, cy - R, c105.teal, 2, '6 5'))
  parts.push(geo105Line(cx, cy, xRr, bndY, c105.ink, 1.8))
  parts.push(geo105Arc(cx, cy, 52, -Math.PI / 2, -Math.PI / 4, c105.orange, 1.8))
  parts.push(geo105Txt(312, 186, 'α = 45°', 12.5, c105.orange, 'end', '700'))
  parts.push(geo105Txt(cx + 60, (cy + bndY) / 2, 'r = 5', 12, c105.ink, 'start'))
  parts.push(geo105Txt(cx, 84, 'cap A = 46.0075592', 12.5, c105.amber, 'middle', '700'))
  parts.push(geo105Dot(cx, cy, c105.red, 4.5))
  parts.push(geo105Txt(420, 244, 'centre = the cone’s apex', 11, c105.red, 'end'))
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
  parts.push(geo105Line(ax, ay, ax + 218, ay + 218, c105.ink, 1.8))
  parts.push(geo105Line(ax, ay, ax - 218, ay + 218, c105.ink, 1.8))
  parts.push(geo105Line(ax, ay, ax, ay + 228, c105.teal, 1.8, '6 5'))
  for (let i = 0; i < 3; i++) {
    const r = rads[i], ey = ay + r * Math.sin((60 * Math.PI) / 180)
    parts.push(geo105Arc(ax, ay, r, (60 * Math.PI) / 180, (120 * Math.PI) / 180, cols[i], 2))
    // area label seated right of the cone’s 45-degree right edge
    parts.push(geo105Txt(ax + (ey - ay) + 13, ey + 4, areas[i], 11.5, cols[i], 'start', '700'))
    // r-label just below its arc on the axis; the third drops lower to clear
    // the axis endpoint (ay + 228) and the Ω note
    parts.push(geo105Txt(ax, ay + r + 18 + (i === 2 ? 16 : 0), rLabels[i], 11, c105.teal, 'middle'))
  }
  parts.push(geo105Dot(ax, ay, c105.red, 4.5))
  parts.push(geo105Txt(320, 48, 'apex', 11, c105.red, 'middle'))
  parts.push(geo105Txt(312, 282, 'Ω = π sr at ALL three distances', 11.5, c105.teal, 'end', '700'))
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

export const chapter10: Chapter = {
  number: 10,
  slug: 'solids-and-volumes',
  title: 'Surface Areas and Volumes',
    summary:
      'The third dimension: prisms and cylinders, pyramids and cones, spheres and hemispheres — each formula either proved by dissection (Cavalieri\u2019s principle stated honestly) or flagged as a fact whose proof belongs to calculus. Frustums and combinations of solids complete the aptitude and board scope; the cone/sphere limit arguments open the door Integral Calculus will walk through.',
  status: 'complete',
  lessons: [lessonGeo101, lessonGeo102, lessonGeo103, lessonGeo104, lessonGeo105],
  plannedLessons: [],
}
