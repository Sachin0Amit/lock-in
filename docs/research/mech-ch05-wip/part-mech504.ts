/* part-mech504 — seat 5.4 'Products of Inertia and Principal Axes' (ENG RUN 9, Task ID 5.4,
 * authored from spec-504 + the pin engine pin_check_mech5.py; every number below rides a GREEN
 * pin or a 6dp string derived at full precision from the engine's own constants — nothing
 * hand-rounded).
 * Staged saves: helpers + figures + opening first, then sec1-sec6 prose,
 * then terms + formula + quiz + exercises + the lesson export. */
import type { Lesson, Block } from '../../../src/data/library/types'

/* DLD slate palette — the ONLY hexes allowed in this file */
const c54 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f54 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---------- the 54-stem SVG helper family (new names; no 5A/5B collisions) ---------- */
const mech5DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech5DTxt = (x: number, y: number, s: string, size = 13, color = c54.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f54}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech5DLine = (x1: number, y1: number, x2: number, y2: number, color = c54.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech5DDot = (x: number, y: number, color = c54.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech5DCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5DPoly = (pts: string, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5DArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c54.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  const sweep = a2 > a1 ? 0 : 1
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${large} ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech5DArrow = (x1: number, y1: number, x2: number, y2: number, color = c54.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech5DHatch = (x1: number, y1: number, x2: number, y2: number, color = c54.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech5DDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c54.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech5DTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech5DTxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour carried by the ring (r = 11 >= 10.5) */
const mech5DBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c54.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f54}" font-size="11.5" fill="${c54.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* pill: computed width from text length, font >= 9.5 (10.5 here), dark ink on the light panel */
const mech5DPill = (cx: number, y: number, s: string, color = c54.ink, size = 10.5): string => {
  const w = Math.round(s.length * size * 0.62 + 16)
  const h = size + 10
  return `<rect x="${cx - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${c54.panel}" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${cx}" y="${y + size * 0.36}" font-family="${f54}" font-size="${size}" fill="${c54.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

/* ================= FIGURES (8: six body + two riding exercise solutions) =================
 * Every figure is generated true-to-scale from the pin engine's constants:
 * F1 the Ixy definition sketch, rectangle 100 x 80 at 2.0 px/mm,
 * F2 the symmetry law, same rectangle at 2.0 px/mm,
 * F3 the triangle sign flip, legs 120 x 90 at 1.3 px/mm,
 * F4 the rotated axes diagram, theta = 30 deg at 1.6 px/mm,
 * F5 Mohr's circle TRUE TO SCALE: centre 21,866,666.666667, R 16,704,490.414257, 1 px = 200,000 mm⁴,
 * F6 the unequal-leg composite, 100 x 80 + 40 x 30 at 2.2 px/mm,
 * ExMohr the exercise Mohr back-solve at 1 px = 250,000 mm⁴, ExComp the exercise composite at 2.0 px/mm. */

/* F1 — the definition: every element pays its coordinates (Ixy = ∫xy dA) */
const mech5DF1 = (): string => {
  const b: string[] = []
  const s = 2.0, ox = 140, oy = 380
  /* the corner axes and the rectangle 100 x 80 (200 x 160 px) */
  b.push(mech5DArrow(ox, oy, 500, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 100, c54.ink, 2))
  b.push(mech5DRect(ox, oy - 160, 200, 160, c54.panel, c54.ink, 2))
  /* one element dA at (x, y) = (62, 56) mm, with its dashed coordinate arms */
  const ex = ox + 62 * s, ey = oy - 56 * s /* (264, 268) */
  b.push(mech5DLine(ex, oy, ex, ey + 9, c54.mid, 1.3, '5 4'))
  b.push(mech5DLine(ox, ey, ex - 9, ey, c54.mid, 1.3, '5 4'))
  b.push(mech5DRect(ex - 7, ey - 7, 14, 14, c54.amber, c54.ink, 1.2))
  b.push(mech5DTxt(ex + 14, ey - 10, 'element dA at (x, y)', 11, c54.ink, 'start'))
  b.push(mech5DTxt(ex + 14, ey + 8, 'pays x·y·dA', 11, c54.amber, 'start', '700'))
  b.push(mech5DTxt(ox - 12, oy + 6, 'O', 11.5, c54.ink, 'end'))
  b.push(mech5DTxt(ex, oy + 20, 'x', 11.5, c54.tealInk, 'middle', '700'))
  b.push(mech5DTxt(ox - 14, ey + 4, 'y', 11.5, c54.tealInk, 'end', '700'))
  b.push(mech5DDim(ox, oy + 26, ox + 200, oy + 26, 'b = 100 mm'))
  b.push(mech5DDim(ox + 216, oy, ox + 216, oy - 160, 'h = 80 mm'))
  /* the sign map of xy on the right */
  b.push(mech5DLine(560, 230, 700, 230, c54.faint, 1.6))
  b.push(mech5DLine(630, 150, 630, 310, c54.faint, 1.6))
  b.push(mech5DTxt(655, 208, '+', 16, c54.teal, 'middle', '700'))
  b.push(mech5DTxt(605, 208, '−', 16, c54.red, 'middle', '700'))
  b.push(mech5DTxt(605, 268, '+', 16, c54.teal, 'middle', '700'))
  b.push(mech5DTxt(655, 268, '−', 16, c54.red, 'middle', '700'))
  b.push(mech5DTxt(630, 140, 'the sign map of xy', 11.5, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(630, 336, 'quarters I and III pay positive,', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(630, 354, 'II and IV pay negative.', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(420, 52, 'the product of inertia prices every element by its coordinates', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(420, 74, 'Ixy = ∫xy dA — the rectangle 100×80 about its corner axes: b²h²/4 = 16,000,000 mm⁴', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(420, 438, 'closure by the product-PA: Ixy = 0 + 8000·50·40 = 16,000,000 mm⁴, exact', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 460, 'The definition of the product of inertia: a 100 by 80 millimetre rectangle on corner axes with one shaded element paying its coordinates product; Ixy equals the integral of x times y over the area and equals 16,000,000 mm⁴ for this rectangle', b.join(''))
}

/* F2 — the symmetry law: mirror twins cancel, pairwise */
const mech5DF2 = (): string => {
  const b: string[] = []
  const cx = 280, cy = 220
  /* the rectangle and its centroidal axes */
  b.push(mech5DRect(cx - 100, cy - 80, 200, 160, c54.panel, c54.ink, 2))
  b.push(mech5DLine(110, cy, 450, cy, c54.tealInk, 2, '7 5'))
  b.push(mech5DLine(cx, 80, cx, 106, c54.tealInk, 2, '7 5'))
  b.push(mech5DLine(cx, 134, cx, 360, c54.tealInk, 2, '7 5'))
  /* a mirror pair: (+30, +25) and (−30, +25) mm from the centre */
  const px = cx + 60, py = cy - 50, qx = cx - 60
  b.push(mech5DRect(px - 6, py - 6, 12, 12, c54.amber, c54.ink, 1.2))
  b.push(mech5DRect(qx - 6, py - 6, 12, 12, c54.orange, c54.ink, 1.2))
  b.push(mech5DTxt(px + 12, py + 4, '+xy dA', 11, c54.amber, 'start', '700'))
  b.push(mech5DTxt(qx - 12, py + 4, '−xy dA', 11, c54.orange, 'end', '700'))
  b.push(mech5DPill(cx, 120, 'every element has a mirror twin: +xy dA − xy dA = 0', c54.teal))
  /* the two axis choices, priced */
  b.push(mech5DPill(280, 376, 'centroidal axes: Ixy = 0 — the symmetry law', c54.teal))
  b.push(mech5DPill(560, 200, 'corner axes: Ixy = 16,000,000 mm⁴', c54.amber))
  b.push(mech5DTxt(560, 230, 'the SAME rectangle: the product belongs', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(560, 246, 'to the AXES, not to the shape', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(420, 48, 'the symmetry law: an axis of symmetry forces Ixy = 0', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(420, 70, 'the 100×80 rectangle about its centroidal axes — every element at (x, y) has a twin at (−x, y)', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(420, 404, 'the product-PA keeps the books: Ixy = Ixy_c + A·x̄·ȳ = 0 + 8000·50·40 = 16,000,000 mm⁴ about the corner', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 420, 'The symmetry law for products of inertia: the 100 by 80 millimetre rectangle about centroidal axes with a mirror pair of elements cancelling, centroidal product zero, corner product 16,000,000 mm⁴', b.join(''))
}

/* F3 — the triangle: the sign flip told honestly (corner +, centroidal −) */
const mech5DF3 = (): string => {
  const b: string[] = []
  const s = 1.3
  /* LEFT panel: corner axes, scale 1.3 px/mm — legs 120 on x, 90 on y */
  const ox1 = 120, oy1 = 360
  b.push(mech5DArrow(ox1, oy1, 330, oy1, c54.ink, 2))
  b.push(mech5DArrow(ox1, oy1, ox1, 170, c54.ink, 2))
  b.push(mech5DPoly(`${ox1},${oy1} ${ox1 + 120 * s},${oy1} ${ox1},${oy1 - 90 * s}`, c54.panel, c54.ink, 2))
  const g1x = ox1 + 40 * s, g1y = oy1 - 30 * s /* centroid (40, 30) mm */
  b.push(mech5DDot(g1x, g1y, c54.amber, 4.5))
  b.push(mech5DTxt(g1x + 12, g1y - 6, 'A = 5400, x̄ = 40, ȳ = 30', 10.5, c54.amber, 'start', '700'))
  b.push(mech5DDim(ox1, oy1 + 18, ox1 + 120 * s, oy1 + 18, 'b = 120 mm'))
  b.push(mech5DDim(ox1 - 16, oy1, ox1 - 16, oy1 - 90 * s, 'h = 90 mm'))
  b.push(mech5DTxt(198, 128, 'corner axes', 12, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(198, 147, 'Ixy = +4,860,000 mm⁴', 11.5, c54.teal, 'middle', '700'))
  b.push(mech5DTxt(198, 164, 'Ixy = b²h²/24', 10.5, c54.mid, 'middle'))
  /* RIGHT panel: centroidal axes through the same triangle */
  const ox2 = 450, oy2 = 360
  const g2x = ox2 + 40 * s, g2y = oy2 - 30 * s /* (502, 321) */
  b.push(mech5DPoly(`${ox2},${oy2} ${ox2 + 120 * s},${oy2} ${ox2},${oy2 - 90 * s}`, c54.white, c54.ink, 2))
  b.push(mech5DLine(390, g2y, 640, g2y, c54.tealInk, 2, '7 5'))
  b.push(mech5DLine(g2x, 236, g2x, 402, c54.tealInk, 2, '7 5'))
  b.push(mech5DDot(g2x, g2y, c54.amber, 4.5))
  b.push(mech5DTxt(528, 128, 'centroidal axes', 12, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(528, 147, 'Ixy = −1,620,000 mm⁴', 11.5, c54.red, 'middle', '700'))
  b.push(mech5DTxt(528, 164, 'Ixy = −b²h²/72 — the sign flips', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(528, 340, 'the same triangle, axes moved to the centroid', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(380, 52, 'the right triangle: the sign flip told honestly', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(380, 74, 'legs 120 on x and 90 on y — the corner product is positive, the centroidal product is negative', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(380, 412, 'closure: −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ — the product-PA explains the flip exactly', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(760, 440, 'The sign flip of a right triangle with legs 120 and 90 millimetres: the product of inertia is plus 4,860,000 mm⁴ about the corner axes and minus 1,620,000 mm⁴ about the centroidal axes', b.join(''))
}

/* F4 — rotation of axes: theta = 30 deg about the corner, the trio and the invariants */
const mech5DF4 = (): string => {
  const b: string[] = []
  const ox = 150, oy = 350, s = 1.6
  /* the rectangle and the original axes */
  b.push(mech5DRect(ox, oy - 128, 160, 128, c54.panel, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, 400, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 150, c54.ink, 2))
  b.push(mech5DTxt(406, oy + 4, 'x', 11.5, c54.ink, 'start', '700'))
  b.push(mech5DTxt(ox - 10, 154, 'y', 11.5, c54.ink, 'end', '700'))
  /* the rotated axes at 30 deg */
  b.push(mech5DArrow(ox, oy, ox + 0.866 * 240, oy - 0.5 * 240, c54.teal, 2.4))
  b.push(mech5DArrow(ox, oy, ox - 0.5 * 150, oy - 0.866 * 150, c54.teal, 1.8))
  b.push(mech5DTxt(ox + 0.866 * 240 + 8, oy - 0.5 * 240 - 4, 'x′', 11.5, c54.teal, 'start', '700'))
  b.push(mech5DTxt(ox - 0.5 * 150 - 8, oy - 0.866 * 150 - 4, 'y′', 11.5, c54.teal, 'end', '700'))
  b.push(mech5DArc(ox, oy, 64, 0, Math.PI / 6, c54.amber, 2))
  b.push(mech5DTxt(ox + 86 * Math.cos(Math.PI / 12) + 6, oy - 86 * Math.sin(Math.PI / 12) + 4, 'θ = 30°', 11.5, c54.amber, 'start', '700'))
  b.push(mech5DPill(290, 176, 'the circle doubles every angle: 2θ = 60°', c54.orange))
  /* the ledger of the 30 deg readings */
  b.push(mech5DBadge(470, 130, '1', c54.teal))
  b.push(mech5DTxt(492, 134, 'Ix′ = 5,610,260.206116', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 170, '2', c54.orange))
  b.push(mech5DTxt(492, 174, 'Iy′ = 38,123,073.127218', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 210, '3', c54.amber))
  b.push(mech5DTxt(492, 214, 'Ixy′ = 3,843,078.061835', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 250, '4', c54.green))
  b.push(mech5DTxt(492, 254, 'sum fixed: 43,733,333.33 mm⁴', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 290, '5', c54.red))
  b.push(mech5DTxt(492, 294, 'det fixed too: Ix·Iy − Ixy²', 11.5, c54.ink, 'start'))
  b.push(mech5DTxt(370, 52, 'rotation of axes about the corner: θ = 30°', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(370, 74, 'the transformation trio mixes all three entries — the two invariants never move', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(370, 434, 'substitution check: 5,610,260.206116 + 38,123,073.127218 = 43,733,333.33 mm⁴ = Ix + Iy ✓', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 460, 'Rotation of axes by 30 degrees about the corner of the 100 by 80 rectangle: the transformed values 5610260.206116, 38123073.127218 and 3843078.061835 mm⁴ with the sum and determinant invariants intact', b.join(''))
}

/* F5 — Mohr's circle for inertia, TRUE TO SCALE from the engine numbers (1 px = 200,000 mm⁴) */
const mech5DF5 = (): string => {
  const b: string[] = []
  const k = 200000, cx = 280, cy = 240
  const R = 16704490.414257 / k /* 83.522 px */
  const x1 = cx + (17066666.666667 - 21866666.666667) / k /* 256 */
  const y1 = cy - 16000000 / k /* 160 */
  const x30 = cx + (5610260.206116 - 21866666.666667) / k /* 198.7 */
  const y30 = cy - 3843078.061835 / k /* 220.8 */
  const x45 = cx + (5866666.666667 - 21866666.666667) / k /* 200 */
  const y45 = cy - (-4800000) / k /* 264 */
  const xImax = cx + R, xImin = cx - R
  /* axes */
  b.push(mech5DArrow(170, cy, 455, cy, c54.mid, 1.6))
  b.push(mech5DArrow(cx, 350, cx, 128, c54.mid, 1.6))
  b.push(mech5DTxt(462, cy + 4, 'I', 11.5, c54.mid, 'start', '700'))
  b.push(mech5DTxt(cx + 10, 134, 'Ixy′', 11.5, c54.mid, 'start', '700'))
  /* the circle, the diameter, the radius to the x-point, the 2-theta arc */
  b.push(mech5DCirc(cx, cy, R, 'none', c54.teal, 3))
  b.push(mech5DLine(xImin, cy, xImax, cy, c54.faint, 1.3, '6 5'))
  b.push(mech5DLine(cx, cy, x1, y1, c54.faint, 1.4, '4 4'))
  b.push(mech5DArc(cx, cy, R, 1.86279, Math.PI, c54.red, 2.2, '5 4'))
  /* the plotted points */
  b.push(mech5DDot(cx, cy, c54.amber, 4.5))
  b.push(mech5DBadge(x1, y1, '1', c54.amber))
  b.push(mech5DBadge(304, 320, '2', c54.orange))
  b.push(mech5DBadge(x30, y30, '3', c54.teal))
  b.push(mech5DBadge(x45, y45, '4', c54.red))
  b.push(mech5DDot(xImax, cy, c54.green, 5))
  b.push(mech5DDot(xImin, cy, c54.green, 5))
  b.push(mech5DTxt(xImax + 9, cy - 4, 'Imax', 10.5, c54.green, 'start', '700'))
  b.push(mech5DTxt(xImin - 9, cy + 12, 'Imin', 10.5, c54.green, 'end', '700'))
  /* the legend of readings */
  b.push(mech5DTxt(550, 108, 'readings (mm⁴)', 11, c54.ink, 'start', '700'))
  b.push(mech5DBadge(532, 128, '1', c54.amber))
  b.push(mech5DTxt(550, 124, 'x-face point (Ix, Ixy)', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 140, '(17,066,666.666667, 16,000,000)', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 170, '2', c54.orange))
  b.push(mech5DTxt(550, 166, 'y-face point (Iy, −Ixy)', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 182, '(26,666,666.666667, −16,000,000)', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 212, '3', c54.teal))
  b.push(mech5DTxt(550, 208, 'the 30° reading', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 224, '(5,610,260.206116, 3,843,078.061835)', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 254, '4', c54.red))
  b.push(mech5DTxt(550, 250, 'the 45° read', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 266, 'Ix′ = Imean − Ixy = 5,866,666.666667', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 296, '5', c54.green))
  b.push(mech5DTxt(550, 292, 'principal ends', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 308, 'Imax = 38,571,157.080923', 10, c54.mid, 'start'))
  b.push(mech5DTxt(550, 324, 'Imin = 5,162,176.252410', 10, c54.mid, 'start'))
  b.push(mech5DTxt(380, 48, 'Mohr’s circle for inertia — drawn true to scale', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(380, 70, 'centre Imean = 21,866,666.666667 mm⁴, radius R = 16,704,490.414257 mm⁴; 1 px = 200,000 mm⁴', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(380, 440, 'axes rotated θ move the radius 2θ the same way round — 2θ₁ = 73.300757° lands the x-point on Imin', 11.5, c54.ink, 'middle', '600'))
  b.push(mech5DTxt(380, 458, 'half way (2θ = 90°) sits the 45° read: Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴', 11.5, c54.mid, 'middle'))
  return mech5DSvg(760, 470, 'Mohr circle for inertia drawn true to scale: centre 21,866,666.666667, radius 16,704,490.414257 mm⁴, with the x and y face points, the 30 degree reading, the 45 degree read and the principal ends plotted', b.join(''))
}

/* F6 — the unequal-leg composite: products add, part by part */
const mech5DF6 = (): string => {
  const b: string[] = []
  const s = 2.2, ox = 150, oy = 430
  /* part 1: 100 x 80 at the corner; part 2: 40 x 30 on top-right */
  b.push(mech5DArrow(ox, oy, 500, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 160, c54.ink, 2))
  b.push(mech5DRect(ox, oy - 80 * s, 100 * s, 80 * s, c54.panel, c54.ink, 2))
  b.push(mech5DRect(ox + 100 * s, oy - 110 * s, 40 * s, 30 * s, c54.white, c54.ink, 2))
  b.push(mech5DBadge(ox + 50 * s, oy - 40 * s, '1', c54.amber))
  b.push(mech5DBadge(ox + 120 * s, oy - 95 * s, '2', c54.orange))
  b.push(mech5DDim(ox, oy + 16, ox + 100 * s, oy + 16, '100 mm'))
  b.push(mech5DDim(ox + 112, oy, ox + 112, oy - 80 * s, '80 mm'))
  b.push(mech5DDim(ox + 100 * s, oy - 110 * s - 12, ox + 140 * s, oy - 110 * s - 12, '40 mm'))
  /* the ledger */
  b.push(mech5DBadge(512, 134, '1', c54.amber))
  b.push(mech5DTxt(530, 130, '100×80 at the corner: A = 8000', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(530, 146, 'Ixy = 0 + 8000·50·40 = 16,000,000', 10.5, c54.mid, 'start'))
  b.push(mech5DBadge(512, 186, '2', c54.orange))
  b.push(mech5DTxt(530, 182, '40×30 top-right: A = 1200', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(530, 198, 'Ixy = 0 + 1200·120·95 = 13,680,000', 10.5, c54.mid, 'start'))
  b.push(mech5DPill(560, 236, 'Σ Ixy = 29,680,000 mm⁴', c54.teal))
  b.push(mech5DTxt(530, 272, 'Ix = 27,986,666.666667 mm⁴', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(530, 290, 'Iy = 44,106,666.666667 mm⁴', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(370, 48, 'the unequal-leg angle: products add part by part', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(370, 70, 'corner axes; each rectangle owns zero product of its own — symmetry kills it, the shift revives it', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(370, 452, '16,000,000 + 13,680,000 = 29,680,000 mm⁴ — the shift terms pay the whole product', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 470, 'The unequal-leg angle composite at corner axes: a 100 by 80 rectangle plus a 40 by 30 rectangle with centroids at 50 by 40 and 120 by 95 millimetres, products summing to 29,680,000 mm⁴', b.join(''))
}

/* ---- exercise solution figures ---- */

/* ExMohr — E12's Mohr back-solve, true to scale (1 px = 250,000 mm⁴) */
const mech5DExMohr = (): string => {
  const b: string[] = []
  const k = 250000, cx = 250, cy = 230
  const R = 16704490.414257 / k /* 66.818 px */
  const xa = cx + (17066666.666667 - 21866666.666667) / k /* 230.8 */
  const ya = cy - 16000000 / k /* 166 */
  const x45 = cx + (5866666.666667 - 21866666.666667) / k /* 186 */
  const y45 = cy - (-4800000) / k /* 249.2 */
  const xImax = cx + R, xImin = cx - R
  b.push(mech5DArrow(150, cy, 400, cy, c54.mid, 1.6))
  b.push(mech5DArrow(cx, 330, cx, 130, c54.mid, 1.6))
  b.push(mech5DTxt(406, cy + 4, 'I', 11.5, c54.mid, 'start', '700'))
  b.push(mech5DTxt(cx + 8, 348, 'Ixy′', 11.5, c54.mid, 'start', '700'))
  b.push(mech5DCirc(cx, cy, R, 'none', c54.teal, 3))
  /* the radius to the x-point with its right-triangle legs */
  b.push(mech5DLine(cx, cy, xa, ya, c54.ink, 1.8))
  b.push(mech5DLine(xa, ya, xa, cy, c54.red, 1.4, '4 4'))
  b.push(mech5DLine(xa, cy, cx, cy, c54.red, 1.4, '4 4'))
  b.push(mech5DTxt(xa, ya - 18, 'Ixy = 16,000,000', 10.5, c54.red, 'middle', '700'))
  b.push(mech5DTxt((xa + cx) / 2, cy + 16, 'Δ = 4,800,000', 10.5, c54.red, 'middle', '700'))
  b.push(mech5DDot(cx, cy, c54.amber, 4.5))
  b.push(mech5DDot(xa, ya, c54.amber, 5))
  b.push(mech5DTxt(xa - 9, ya - 6, 'x-point', 10.5, c54.ink, 'end', '700'))
  b.push(mech5DDot(xImax, cy, c54.green, 5))
  b.push(mech5DDot(xImin, cy, c54.green, 5))
  b.push(mech5DTxt(xImax + 9, cy - 4, 'Imax', 10.5, c54.green, 'start', '700'))
  b.push(mech5DTxt(xImin - 9, cy - 4, 'Imin', 10.5, c54.green, 'end', '700'))
  b.push(mech5DDot(x45, y45, c54.amber, 5))
  b.push(mech5DPill(200, 320, '45°: Ix′ = Imean − Ixy = 5,866,666.666667', c54.red))
  b.push(mech5DTxt(320, 44, 'Ex12 — the Mohr circle back-solve, true to scale', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(320, 64, '1 px = 250,000 mm⁴ — centre 21,866,666.666667, x-point (17,066,666.666667, 16,000,000)', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(320, 400, 'R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴', 11.5, c54.ink, 'middle', '600'))
  b.push(mech5DTxt(320, 418, 'Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴ — the determinant invariant rides along', 11.5, c54.mid, 'middle'))
  return mech5DSvg(640, 430, 'The exercise Mohr circle back-solve drawn true to scale: the radius to the x point forms a right triangle of legs 4,800,000 and 16,000,000, giving R 16,704,490.414257 and the principal pair 38,571,157.080923 and 5,162,176.252410 mm⁴', b.join(''))
}

/* ExComp — E10's unequal-leg angle priced part by part (1 px = 2 mm) */
const mech5DExComp = (): string => {
  const b: string[] = []
  const s = 2.0, ox = 150, oy = 390
  b.push(mech5DArrow(ox, oy, 500, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 130, c54.ink, 2))
  b.push(mech5DTxt(506, oy + 4, 'x', 11.5, c54.ink, 'start', '700'))
  b.push(mech5DTxt(ox - 10, 134, 'y', 11.5, c54.ink, 'end', '700'))
  b.push(mech5DRect(ox, oy - 80 * s, 100 * s, 80 * s, c54.panel, c54.ink, 2))
  b.push(mech5DRect(ox + 100 * s, oy - 110 * s, 40 * s, 30 * s, c54.white, c54.ink, 2))
  b.push(mech5DBadge(ox + 50 * s, oy - 40 * s, '1', c54.amber))
  b.push(mech5DBadge(ox + 120 * s, oy - 95 * s, '2', c54.orange))
  b.push(mech5DDim(ox, oy + 16, ox + 100 * s, oy + 16, '100 mm'))
  b.push(mech5DDim(ox + 100 * s, oy - 110 * s - 12, ox + 140 * s, oy - 110 * s - 12, '40 mm'))
  b.push(mech5DBadge(500, 134, '1', c54.amber))
  b.push(mech5DTxt(518, 130, 'A = 8000, x̄·ȳ = 50·40', 10, c54.ink, 'start'))
  b.push(mech5DTxt(518, 146, 'Ixy = 16,000,000 mm⁴', 10, c54.mid, 'start'))
  b.push(mech5DBadge(500, 186, '2', c54.orange))
  b.push(mech5DTxt(518, 182, 'A = 1200, x̄·ȳ = 120·95', 10, c54.ink, 'start'))
  b.push(mech5DTxt(518, 198, 'Ixy = 13,680,000 mm⁴', 10, c54.mid, 'start'))
  b.push(mech5DPill(520, 240, 'Σ Ixy = 29,680,000 mm⁴', c54.teal))
  b.push(mech5DTxt(518, 276, 'Ix = 27,986,666.666667', 10, c54.ink, 'start'))
  b.push(mech5DTxt(518, 292, 'Iy = 44,106,666.666667', 10, c54.ink, 'start'))
  b.push(mech5DTxt(320, 44, 'Ex10 — the unequal-leg angle, priced part by part', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(320, 64, '1 px = 2 mm — corner axes; each part owns zero product, the shifts pay everything', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(320, 414, '16,000,000 + 13,680,000 = 29,680,000 mm⁴; Ix = 27,986,666.666667, Iy = 44,106,666.666667 mm⁴', 11.5, c54.ink, 'middle', '600'))
  return mech5DSvg(640, 430, 'The exercise unequal-leg angle composite at corner axes: part one pays 16,000,000 and part two 13,680,000 mm⁴ of product, summing to 29,680,000 with Ix 27,986,666.666667 and Iy 44,106,666.666667 mm⁴', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks: Block[] = [
  { kind: 'para', text: 'Chapter 5 has so far priced every shape with two numbers per axis — the second moments Ix and Iy — plus the parallel-axis theorem to carry them between frames. One entry of the inertia table has been quietly missing: the PRODUCT of inertia, the mixed second moment that measures how an area splits its weight between the x and y axes together. Ix and Iy are built from squares, so they can never go negative; the product is built from the coordinates themselves, x·y, so it carries a SIGN and can be zero, positive or negative. The 100×80 workhorse rectangle of this chapter, hung from its corner axes, owns Ix = 17,066,666.666667 mm⁴ and Iy = 26,666,666.666667 mm⁴ — and a third number, Ixy = 16,000,000 mm⁴, that those two never mention. That third number decides where the principal axes point, and this lesson is about finding it, killing it, reviving it, rotating it and finally drawing it as a circle.' },
  { kind: 'para', text: 'The plan is mechanical and honest. Section 1 defines the product, proves the symmetry law — an axis of symmetry forces Ixy = 0 — and pairs it with the product-parallel-axis identity, the closure that moves a product between parallel frames. Section 2 feeds the triangle and the quarter circle through the same mill and tells the sign story honestly: the triangle’s centroidal product is −1,620,000 mm⁴, negative where the rectangle’s is zero, and the quarter circle’s is −1,080,666.281119 mm⁴. Section 3 rotates the axes and derives the transformation trio, then checks it against the two invariants no rotation can touch. Section 4 solves tan 2θ = −2Ixy/(Ix−Iy) = 10/3 exactly and reads the principal pair Imax = 38,571,157.080923 and Imin = 5,162,176.252410 mm⁴ — substituting first and trusting no root on reputation. Section 5 draws Mohr’s circle for inertia to scale and takes the 45° shortcut read. Section 6 composites: the unequal-leg angle pays 29,680,000 mm⁴ of product part by part, and the Z-section teaches which symmetries kill products and which do not.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston file the product of inertia with Mohr’s circle for inertia at the back of the moments-of-inertia chapter, and Hibbeler runs the same trio — transformation equations, principal axes, Mohr’s circle — as one inseparable package. The staple questions: state why an axis of symmetry is principal; rotate Ix, Iy, Ixy through a given angle; find the principal angles and principal moments; read a Mohr circle drawn to scale. Every one is priced in this lesson from the same corner-axes rectangle, and the Z-section trap — a centre of symmetry does NOT zero the product — is a standing examiner’s favourite.' },
  { kind: 'figure', caption: 'The definition sketch — each element pays its coordinates: Ixy = ∫xy dA over the 100×80 rectangle about the corner axes is b²h²/4 = 16,000,000 mm⁴, and the product-PA closure 0 + 8000·50·40 lands on it exactly', svg: mech5DF1() },
]

/* ================= SECTION 1 — definition, symmetry law, product-PA ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The definition, the symmetry law, and the product-parallel-axis identity' },
  { kind: 'para', text: 'Define it once, cleanly: the product of inertia of a plane area about a pair of x-y axes is $I_{xy} = \\int xy\\, dA$ — the same element-by-element bookkeeping that built Ix from y² and Iy from x², but with the raw coordinates multiplied instead of squared. That one change of diet changes everything. Squares are never negative, so Ix and Iy always exceed zero; the product xy flips sign whenever an element sits on the other side of either axis, so Ixy is a SIGNED number that can vanish — and, as section 4 will show, it is exactly the term that vanishes when the axes are right. The units are mm⁴ like every second moment, and the price is paid coordinate by coordinate: an element far out on the diagonal pays heavily, an element on either axis pays nothing, because its x or its y is zero. For the 100×80 rectangle standing on its corner axes, the integral prices every element positive (the whole rectangle sits in the sign map’s plus-plus quarter) and the total comes to b²h²/4 = 16,000,000 mm⁴ — derived by integration below, not quoted.' },
  { kind: 'derivation', title: 'The rectangle’s product by integration', statement: 'Show that the 100×80 rectangle about its corner axes has Ixy = b²h²/4 = 16,000,000 mm⁴.', steps: [
    { label: 'Set up the double integral', explanation: 'The definition prices every element at its coordinates: Ixy = ∫∫xy dy dx taken over 0 ≤ x ≤ 100 and 0 ≤ y ≤ 80 — the whole rectangle sits in the first quadrant, so every contribution is positive.' },
    { label: 'Integrate in y first', explanation: 'The inner integral ∫₀ʰ x·y dy = x·h²/2 — each vertical strip pays x times half the height squared, the strip’s own weighted average of y.', formula: '\\int_0^{h} x\\,y\\,dy = \\tfrac{x h^2}{2}' },
    { label: 'Integrate in x', explanation: 'What remains is ∫₀ᵇ (x·h²/2) dx = b²h²/4. The result is symmetric in b and h, as any product of the two dimensions should be.', formula: '\\int_0^{b} \\tfrac{x h^2}{2}\\,dx = \\tfrac{b^2 h^2}{4}' },
    { label: 'Price the register rectangle', explanation: '100²·80²/4 = 16,000,000 mm⁴ — and the product-parallel-axis closure confirms it independently: 0 + 8000·50·40 = 16,000,000 mm⁴, exact to the digit.' },
  ], result: 'Ixy = b²h²/4 = 16,000,000 mm⁴ about the corner axes — the largest product the rectangle owns, and one the symmetry law will kill the moment the axes move to the centroid.' },
  { kind: 'para', text: 'The symmetry law is the cheapest theorem in the chapter and the most used. STATE it plainly: if an area has an axis of symmetry, the product of inertia about any pair of axes made of that line and a perpendicular line is ZERO. The mechanism is the mirror twin. Take the 100×80 rectangle about the centroidal axes through its centre: every element at (+x, +y) has an exact twin at (−x, +y), same area, mirrored coordinate; their products are +xy dA and −xy dA and they cancel PAIRWISE, not on average — the whole integral is a perfect cancellation, element by element, so Ixy = 0 identically, no integration needed. The same argument zeroes the product about ANY symmetric configuration: the circle about any centroidal diameter pair, the I-section about its web-and-flange axes, the T-section of section 5.1 about its vertical axis of symmetry. And the corollary is the reason the law matters: an axis of symmetry is automatically a PRINCIPAL axis (section 4), because a principal axis is precisely one about which the product vanishes.' },
  { kind: 'figure', caption: 'The symmetry law at work — about the centroidal axes every element at (x, y) owns a twin at (−x, y) and the products cancel pairwise: Ixy = 0, while the SAME rectangle on its corner axes pays 0 + 8000·50·40 = 16,000,000 mm⁴', svg: mech5DF2() },
  { kind: 'para', text: 'Moving a product between parallel frames needs a theorem too, and it is the product-parallel-axis identity: $I_{xy} = I_{xy,c} + A\\,\\bar{x}\\,\\bar{y}$, where Ixy_c is the product about the parallel centroidal axes and (x̄, ȳ) is the centroid’s position in the working frame. The proof is the same expansion that built the parallel-axis theorem for moments — substitute x = x_c + x̄, y = y_c + ȳ into ∫xy dA and watch the cross terms collapse into the centroidal definition — but the SHAPE of the result differs in a way that rewards attention. The moments’ theorem adds ONE shift per moment (A·d²); the product’s adds ONE shift total, the single term A·x̄·ȳ, with no own-term rescue: if the shifts are big the product is big, even when the centroidal product is zero. The register rectangle shows the identity doing honest bookkeeping in both directions: from the centroidal frame, 0 + 8000·50·40 = 16,000,000 mm⁴ lands exactly on the corner value derived by integration; from the corner frame backwards, 16,000,000 − 8000·50·40 = 0 recovers the symmetry law. One identity, two frames, zero doubt.' },
  { kind: 'formula', name: 'the product of inertia', latex: 'I_{xy} = \\int xy\\, dA', note: 'the signed mixed second moment; rectangle 100×80 about its corner axes: b²h²/4 = 16,000,000 mm⁴.' },
  { kind: 'formula', name: 'the product-parallel-axis identity', latex: 'I_{xy} = I_{xy,c} + A\\,\\bar{x}\\,\\bar{y}', note: 'one shift, no own-term rescue; the rectangle’s closure 0 + 8000·50·40 = 16,000,000 mm⁴ is exact.' },
]

/* ================= SECTION 2 — the triangle and the quarter circle: signs ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The triangle and the quarter circle: products carry signs' },
  { kind: 'para', text: 'The rectangle was the polite case: every element in one sign quadrant, product positive, nothing cancelled. The right triangle is where the sign stops being decoration. Stand the register’s triangle on the same corner axes — 120 along x, 90 along y, hypotenuse from (120, 0) to (0, 90) — and integrate xy dA over it: the corner value comes to b²h²/24 = 4,860,000 mm⁴, one sixth of the circumscribing rectangle’s b²h²/4, because the triangle is the rectangle with the upper-right half shaved off and that half owned the biggest coordinates. Now move to the centroidal axes. The centroid sits at (b/3, h/3) = (40, 30) in the corner frame, the area is 5400 mm², and the product-PA identity reorganises the books: Ixy_corner = Ixy_c + A·x̄·ȳ, so Ixy_c = 4,860,000 − 5400·40·30 = 4,860,000 − 6,480,000 = −1,620,000 mm⁴. The engine reports the centroidal product as a NEGATIVE number — −b²h²/72 = −1,620,000 mm⁴ in closed form — and the prose says so, because the minus is the information. A negative product says the area’s weight sits against the xy sense of the frame: enough of the triangle lies where x·y is small relative to the shifted origin that the cancellation overshoots.' },
  { kind: 'figure', caption: 'The sign flip, told honestly — the 120×90 right triangle owns Ixy = +4,860,000 mm⁴ (b²h²/24) about the corner axes and Ixy = −1,620,000 mm⁴ (−b²h²/72) about its centroidal axes; the closure −1,620,000 + 5400·40·30 = 4,860,000 exact', svg: mech5DF3() },
  { kind: 'example', title: 'The triangle, end to end', steps: [
    'Corner axes: integrate xy dA over the triangle — Ixy = b²h²/24 = 120²·90²/24 = 4,860,000 mm⁴.',
    'Centroid row: A = 120×90/2 = 5400 mm², at (x̄, ȳ) = (40, 30) in the corner frame.',
    'Shift term: A·x̄·ȳ = 5400·40·30 = 6,480,000 mm⁴ — bigger than the corner value itself.',
    'Product-PA backwards: Ixy_c = 4,860,000 − 6,480,000 = −1,620,000 mm⁴ = −b²h²/72 — the sign flips, honestly reported.',
    'Closure check: −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ ✓ — the identity closes to the digit.',
  ], answer: 'Ixy_corner = 4,860,000 mm⁴; Ixy_c = −1,620,000 mm⁴ — one triangle, two signs, both earned.' },
  { kind: 'para', text: 'The quarter circle completes the sign census with a curved boundary. About its corner axes — the two straight radii — the product integrates to r⁴/8; at r = 90 that is 8,201,250 mm⁴. The centroidal move subtracts the shift A·x̄·ȳ, and for the quarter disc both centroid coordinates are the familiar 4r/3π: A = π·90²/4 = 6,361.725124 mm², x̄ = ȳ = 4·90/3π = 38.197186 mm, so the shift is A·x̄·ȳ = 29,160,000/π = 9,281,916.281119 mm⁴ — larger than the corner value, and the centroidal product lands NEGATIVE again: 8,201,250 − 9,281,916.281119 = −1,080,666.281119 mm⁴. The pattern across the register is now complete and worth stating as a law of thumb: every first-quadrant shape standing on its corner axes owns a POSITIVE corner product; the centroidal product is zero exactly when symmetry provides the cancellation, and negative whenever the shift term outbids the corner value — which it does for the triangle and the quarter disc, and does not for shapes whose centroid sits low enough in the corner frame.' },
  { kind: 'table', caption: 'the register’s product table — every value pinned or closed-form exact', head: ['shape', 'axes', 'Ixy (mm⁴)', 'how'], rows: [
    ['rectangle 100×80', 'corner', '16,000,000', 'b²h²/4, by integration'],
    ['rectangle 100×80', 'centroidal', '0', 'symmetry law: mirror twins cancel'],
    ['triangle 120×90', 'corner', '4,860,000', 'b²h²/24'],
    ['triangle 120×90', 'centroidal', '−1,620,000', '−b²h²/72; PA: 4,860,000 − 6,480,000'],
    ['quarter circle r = 90', 'corner', '8,201,250', 'r⁴/8'],
    ['quarter circle r = 90', 'centroidal', '−1,080,666.281119', 'PA: 8,201,250 − 29,160,000/π'],
  ] },
]

/* ================= SECTION 3 — rotation of axes and the two invariants ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'Rotating the axes: the transformation trio and the two invariants' },
  { kind: 'para', text: 'Loads do not respect the axes you happened to draw, so the inertia table must be portable under rotation — and the product is the reason the portability is interesting. Rotate the axes about the SAME origin by an angle θ measured counterclockwise from x to x′, so an element at (x, y) reports to the new frame as x′ = x cosθ + y sinθ and y′ = y cosθ − x sinθ. Integrating the definitions in the new frame turns every entry into a MIX of all three old entries: Ix′ drags in Ix, Iy and Ixy alike, Iy′ gets the complementary mix, and Ixy′ gets the difference plus the product. Nothing is lost and nothing invented — the three numbers are one tensor wearing three coats, and the trio of transformation equations is the tailor. The corner-axes rectangle at θ = 30° is the worked instance this lesson carries everywhere: Ix′ = 5,610,260.206116 mm⁴, Iy′ = 38,123,073.127218 mm⁴, Ixy′ = 3,843,078.061835 mm⁴, each derived below and each checked against the invariants.' },
  { kind: 'derivation', title: 'The transformation trio, derived', statement: 'Derive Ix′, Iy′ and Ixy′ for axes rotated by θ about a common origin.', steps: [
    { label: 'Rotate the coordinates', explanation: 'An element at (x, y) sits at (x′, y′) = (x cosθ + y sinθ, y cosθ − x sinθ) in the rotated frame — the rotation matrix applied element-wise.', formula: "x' = x\\cos\\theta + y\\sin\\theta, \\quad y' = y\\cos\\theta - x\\sin\\theta" },
    { label: 'Square y′ and integrate', explanation: 'Ix′ = ∫(y cosθ − x sinθ)² dA expands into Ix cos²θ + Iy sin²θ − 2Ixy sinθ cosθ; halving the angles with the double-angle identities packs it into the standard form.', formula: "I_{x'} = \\tfrac{I_x + I_y}{2} + \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta" },
    { label: 'The complementary mix', explanation: 'Iy′ = ∫(x cosθ + y sinθ)² dA gives the same expression with the cos2θ term flipped — and adding the two collapses the angle terms entirely, which is the first invariant staring back.' },
    { label: 'The product mixes the difference', explanation: 'x′y′ integrates to (Ix − Iy)/2·sin2θ + Ixy·cos2θ: the product is rebuilt from the moment DIFFERENCE and its own old value — which is why setting it to zero solves for the principal angle in section 4.', formula: "I_{x'y'} = \\tfrac{I_x - I_y}{2}\\sin 2\\theta + I_{xy}\\cos 2\\theta" },
  ], result: 'The trio prices any rotated frame from (Ix, Iy, Ixy) alone — with the sum Ix + Iy and the determinant Ix·Iy − Ixy² standing untouched at every angle.' },
  { kind: 'para', text: 'Run the numbers once, slowly. The corner rectangle owns Ix = 17,066,666.666667 mm⁴, Iy = 26,666,666.666667 mm⁴, Ixy = 16,000,000 mm⁴; at θ = 30° the doubled angle is 60°, cos 2θ = 0.5, sin 2θ = 0.8660254. The mean is (Ix + Iy)/2 = 21,866,666.666667 and the half-difference is (Ix − Iy)/2 = −4,800,000, so Ix′ = 21,866,666.666667 − 2,400,000 − 13,856,406.460551 = 5,610,260.206116 mm⁴; Iy′ lands on 38,123,073.127218 mm⁴; and Ixy′ = −4,800,000·0.8660254 + 16,000,000·0.5 = 3,843,078.061835 mm⁴. Now the checks that make the arithmetic trustworthy rather than lucky. The SUM is invariant: 5,610,260.206116 + 38,123,073.127218 = 43,733,333.33 mm⁴, the same total the original pair owned. The DETERMINANT is invariant: Ix·Iy − Ixy² comes to 199,111,111,111,111 mm⁸ — about 1.991111×10¹⁴ — before the rotation and after it, to the tolerance the engine checks. Every rotation is bookkeeping among three entries with two receipts; if your trio breaks either receipt, the slip is in your arithmetic, not the theory.' },
  { kind: 'figure', caption: 'The rotation at work — θ = 30° about the corner carries the trio to Ix′ = 5,610,260.206116, Iy′ = 38,123,073.127218, Ixy′ = 3,843,078.061835 mm⁴, while the sum 43,733,333.33 mm⁴ and the determinant never move', svg: mech5DF4() },
  { kind: 'para', text: 'One special angle deserves a bookmark before the circle arrives. At θ = 45° the doubled angle is 90°, so cos 2θ = 0 and sin 2θ = 1, and the trio collapses to one-line reads: Ix′ = Imean − Ixy = 21,866,666.666667 − 16,000,000 = 5,866,666.666667 mm⁴, Ixy′ = (Ix − Iy)/2 = −4,800,000 mm⁴, and Iy′ = Imean + Ixy = 37,866,666.666667 mm⁴. Notice what the 45° frame does to the product: it rebuilds it entirely from the moment difference, sign and all — the product and the half-difference have, in a precise sense, exchanged jobs. Section 5’s Mohr circle is nothing more than this collapse drawn as geometry, and the 45° read is its most quoted shortcut.' },
  { kind: 'formula', name: 'the rotation trio', latex: "I_{x'} = \\tfrac{I_x + I_y}{2} + \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta, \\quad I_{y'} = \\tfrac{I_x + I_y}{2} - \\tfrac{I_x - I_y}{2}\\cos 2\\theta + I_{xy}\\sin 2\\theta, \\quad I_{x'y'} = \\tfrac{I_x - I_y}{2}\\sin 2\\theta + I_{xy}\\cos 2\\theta", note: 'θ = 30° on the corner rectangle: 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴.' },
]

/* ================= SECTION 4 — principal axes ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Principal axes: where the product vanishes' },
  { kind: 'para', text: 'Among all the frames sharing an origin there is one pair of directions with a claim to special status: the PRINCIPAL axes, the pair about which the product of inertia is zero and the two moments sit at their extremes. The definition is one line of algebra — set Ixy′ = 0 in the transformation trio — and it hands over tan 2θ = −2Ixy/(Ix − Iy). For the corner rectangle that is tan 2θ = −2·16,000,000/(17,066,666.666667 − 26,666,666.666667) = −32,000,000/(−9,600,000) = 10/3 EXACTLY, a rational number the engine pins with pride. The doubled angle is 2θ = 73.300757°, so the first principal direction sits at θ₁ = 36.650378° from the corner x-axis, and its partner rides the perpendicular at 126.650378°. Everything else about the principal frame follows from two derived quantities: the mean Imean = (Ix + Iy)/2 = 21,866,666.666667 mm⁴, and the radius R = √((Ix − Iy)/2)² + Ixy² = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴ — the amplitude bound on how far any rotated moment can swing from the mean.' },
  { kind: 'derivation', title: 'The principal moments from the amplitude bound', statement: 'Show that the extreme moments are Imean ± R, with R = √((Ix − Iy)/2)² + Ixy².', steps: [
    { label: 'Write the swing from the mean', explanation: 'The rotation formula rearranges to Ix′ − Imean = (Ix − Iy)/2·cos 2θ − Ixy·sin 2θ — a cosine and a sine blended with fixed coefficients.', formula: "I_{x'} - I_{\\text{mean}} = \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta" },
    { label: 'Bound the blend', explanation: 'Any blend A·cos φ + B·sin φ swings between −√(A² + B²) and +√(A² + B²); here A = (Ix − Iy)/2 = −4,800,000 and B = Ixy = 16,000,000, so the amplitude is R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.' },
    { label: 'Locate the extremes', explanation: 'The extremum condition dIx′/dθ = 0 is exactly tan 2θ = −2Ixy/(Ix − Iy) — the principal-angle equation again; substituting the root back puts cos and sin in ratio 3 : 10 and the swing lands on −R, then +R a quarter turn later.' },
    { label: 'Name the pair', explanation: 'Imax = Imean + R = 38,571,157.080923 mm⁴ and Imin = Imean − R = 5,162,176.252410 mm⁴ — and their product, Imax·Imin = 199,111,111,111,111 mm⁸, reproduces the determinant invariant exactly, as it must.' },
  ], result: 'Imean = 21,866,666.666667 mm⁴, R = 16,704,490.414257 mm⁴, Imax = 38,571,157.080923 mm⁴, Imin = 5,162,176.252410 mm⁴ — the principal set about the corner, with the determinant invariant intact.' },
  { kind: 'para', text: 'Now the honesty clause, because the formula’s first root does not always mean what newcomers assume. Substitute θ₁ = 36.650378° back into the rotation formulas — the engine does, and so should you — and Ix′ lands on Imean − R = 5,162,176.252410 mm⁴: the first root here carries the MINIMUM, not the maximum. There is no paradox, only bookkeeping: with Iy > Ix and Ixy positive, tilting counterclockwise by 36.650378° aligns x′ with the rectangle’s slimmest direction, and the MAXIMUM, Imax = 38,571,157.080923 mm⁴, waits on the perpendicular axis at 126.650378°. The lesson is a habit, not a fact: solve tan 2θ, then SUBSTITUTE and label the roots by what they carry. The determinant closes the case at the principal frame too — Imax·Imin = 199,111,111,111,111 mm⁸ ≈ 1.991111×10¹⁴ mm⁸ matches the corner-frame determinant — and the sum is still 43,733,333.33 mm⁴. Two invariants, one principal set, zero ambiguity.' },
  { kind: 'example', title: 'The principal set, end to end', steps: [
    'Inputs: Ix = 17,066,666.666667, Iy = 26,666,666.666667, Ixy = 16,000,000 mm⁴ about the corner.',
    'Principal angle: tan 2θ = −2·16,000,000/(−9,600,000) = 10/3 = 3.333333 exactly; 2θ = 73.300757°, θ₁ = 36.650378°.',
    'Mean and radius: Imean = 21,866,666.666667 mm⁴; R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.',
    'Substitute θ₁: Ix′ = Imean − R = 5,162,176.252410 mm⁴ — the first root carries the MINIMUM.',
    'The partner axis at 126.650378° carries Imax = Imean + R = 38,571,157.080923 mm⁴.',
    'Invariants: the sum stays 43,733,333.33 mm⁴ and Imax·Imin = 199,111,111,111,111 mm⁸ = the determinant ✓.',
  ], answer: 'θ₁ = 36.650378° carries Imin = 5,162,176.252410 mm⁴; Imax = 38,571,157.080923 mm⁴ sits at 126.650378°.' },
  { kind: 'callout', tone: 'warn', title: 'The traps, priced', text: 'Assuming the first root of tan 2θ is Imax — here it is Imin; substitute, always. Dropping the 2 in tan 2θ or reading 2θ as the answer: 73.300757° is twice the angle you want, and θ₁ = 36.650378° is the direction. Calculator in the wrong mode: 10/3 fed to a radians-mode arctan quietly returns 1.2793. And the quietest trap: principal axes belong to an ORIGIN. This set is about the CORNER; the centroidal principal axes of the same rectangle are its symmetry axes (Ixy_c = 0 already), a different and much easier question. Say which origin you mean, or the numbers are unanchored.' },
  { kind: 'para', text: 'The symmetry corollary now pays off. For the rectangle about its CENTROIDAL axes, the symmetry law already reported Ixy_c = 0, so the centroidal frame is principal as it stands: the principal moments there are just the centroidal moments Ix = 4,266,666.666667 and Iy = 6,666,666.666667 mm⁴, and the principal directions are the rectangle’s own edges. The corner frame needed a genuine rotation because the shift term 8000·50·40 had pumped a product into a frame that owned none. Every shape, at every origin, owns exactly two principal directions, 90° apart; the only question is how far the working frame sits from them, and the product Ixy is that distance, measured in mm⁴.' },
]

/* ================= SECTION 5 — Mohr's circle for inertia ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'Mohr’s circle for inertia: the picture that remembers the algebra' },
  { kind: 'para', text: 'The transformation trio has a hidden shape: feed it a running angle and the three outputs trace a circle. Plot each frame as a point — the x-frame at (Ix, Ixy), the y-frame at (Iy, −Ixy) — and every rotated frame lands on the circle through those two points, whose centre sits on the I-axis at Imean and whose radius is R. For the corner rectangle: plot the x-point at (17,066,666.666667, 16,000,000), the y-point at (26,666,666.666667, −16,000,000), and the geometry hands you centre Imean = 21,866,666.666667 mm⁴ and radius R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴ — the same pair section 4 earned by algebra, now read off a drawing. The doubling law is the circle’s working rule: rotating the AXES by θ moves the radius point by 2θ the same way round, which is why the principal ends (where the circle crosses the I-axis, product zero) sit 2θ₁ = 73.300757° of circle-travel from the x-point, while the axes themselves moved only 36.650378°.' },
  { kind: 'figure', caption: 'Mohr’s circle for inertia, drawn true to scale from the engine numbers — centre 21,866,666.666667, radius 16,704,490.414257 mm⁴, 1 px = 200,000 mm⁴; the x-point (17,066,666.666667, 16,000,000), the 30° reading, the 45° read and the principal ends all plotted', svg: mech5DF5() },
  { kind: 'para', text: 'Read it like an engineer, with coordinates. The x-point sits 4,800,000 mm⁴ LEFT of the centre (because Ix < Imean) and 16,000,000 mm⁴ ABOVE it (because Ixy is positive), so its radius makes the angle 180° − 73.300757° = 106.699243° with the positive I-axis. March counterclockwise along the circle by the doubled principal angle 73.300757° and the point lands on the I-axis at the LOW end: Imin = 5,162,176.252410 mm⁴ — the circle agrees with section 4’s substitution, root by root. Keep marching to the other crossing and Imax = 38,571,157.080923 mm⁴ waits there. The 45° read is the circle’s shortcut prize: 2θ = 90° of travel from the x-point lands the point directly BELOW the centre’s level minus the product — Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴, Ixy′ = (Ix − Iy)/2 = −4,800,000 mm⁴, with Iy′ = 37,866,666.666667 mm⁴ diametrically opposite. One arc, three answers, no calculator trigonometry beyond the doubling.' },
  { kind: 'para', text: 'Why trust the picture? Because it IS the algebra, parametrised. The x-coordinate of a radius point at angle φ is Imean + R·cos φ, which is the rotation formula wearing a costume, and the doubling law is just the double-angle identity made visible: the trio mixes cos 2θ and sin 2θ, so the natural parameter on the circle is 2θ. The invariants, which the algebra guarded as receipts, become properties of the drawing: the centre cannot move because the sum Ix + Iy fixes it, and the radius cannot change because the determinant fixes Imax·Imin = Imean² − R². That is why Mohr’s circle is safe in an exam even when drawn freehand — the worst that can happen is a sloppy scale, never a wrong structure. This lesson’s figure is drawn to scale regardless: 1 px = 200,000 mm⁴, the radius 83.52 px, every plotted point a pinned number.' },
]

/* ================= SECTION 6 — composites and judgement ================= */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Composites: the unequal-leg angle, the Z-section, and the judgement' },
  { kind: 'para', text: 'Products composite exactly the way moments did in section 5.3 — split, price, sum — with one twist that makes the work LIGHTER: every rectangular part owns ZERO centroidal product of its own, because each rectangle is symmetric about its own centroidal axes. The whole composite product is therefore the sum of shift terms, A·x̄·ȳ per part, each evaluated in the working frame. The register’s unequal-leg angle stands on the corner axes: a 100×80 rectangle (A = 8000, centroid at (50, 40)) plus a 40×30 rectangle on top-right (A = 1200, centroid at (120, 95)). Part one pays 0 + 8000·50·40 = 16,000,000 mm⁴; part two pays 0 + 1200·120·95 = 13,680,000 mm⁴; the angle’s product is 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact — and there is no minus to keep track of, because every part sits in the first quadrant of the corner frame. The same split prices the moments: Ix = 17,066,666.666667 + 90,000 + 10,830,000 = 27,986,666.666667 mm⁴ and Iy = 26,666,666.666667 + 160,000 + 17,280,000 = 44,106,666.666667 mm⁴.' },
  { kind: 'example', title: 'The unequal-leg angle, end to end', steps: [
    'Part 1, the 100×80 leg: A = 8000 mm², centroid (50, 40); own product 0 by symmetry; shift 8000·50·40 = 16,000,000 mm⁴.',
    'Part 2, the 40×30 leg: A = 1200 mm², centroid (120, 95); own product 0 by symmetry; shift 1200·120·95 = 13,680,000 mm⁴.',
    'Sum the products: Ixy = 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact.',
    'Sum the moments: Ix = 17,066,666.666667 + (40·30³/12 + 1200·95²) = 27,986,666.666667 mm⁴; Iy = 26,666,666.666667 + (30·40³/12 + 1200·120²) = 44,106,666.666667 mm⁴.',
    'Ready for section 4’s machinery: tan 2θ = −2·29,680,000/(27,986,666.666667 − 44,106,666.666667) = 3.682382 for this angle’s own principal read (worked in the exercises).',
  ], answer: 'Ixy = 29,680,000 mm⁴; Ix = 27,986,666.666667 mm⁴; Iy = 44,106,666.666667 mm⁴ — the shift terms paid everything.' },
  { kind: 'figure', caption: 'The unequal-leg composite at the corner axes — part 1 pays 16,000,000, part 2 pays 1200·120·95 = 13,680,000 mm⁴, and the sum 29,680,000 mm⁴ carries Ix = 27,986,666.666667 and Iy = 44,106,666.666667 mm⁴ with it', svg: mech5DF6() },
  { kind: 'para', text: 'The Z-section delivers the lesson’s sharpest edge: a centre of symmetry is NOT an axis of symmetry. Build a Z from three rectangles about the common centroid — a 12×90 web standing on both centroidal axes, plus two 60×12 flanges whose centroids sit at (+36, +51) and (−36, −51) — and price the product part by part. The web contributes zero twice over: its own symmetry kills its product, and it rides ON the centroidal axes so its shift is zero. Each flange also owns zero product of its own — but the shifts do not cancel, and here is the trap: point symmetry maps (x, y) to (−x, −y), and the product of a flipped element is (−x)(−y)·dA = +xy·dA, the SAME sign. The two flanges pay 720·36·51 = 1,321,920 mm⁴ each, ADDING to Ixy = 2,643,840 mm⁴. The moment sums come to Ix = 729,000 + 2·(8,640 + 1,872,720) = 4,491,720 mm⁴ and Iy = 12,960 + 2·(216,000 + 933,120) = 2,311,200 mm⁴, and the section’s principal read follows the by-now-familiar route: tan 2θ = −2·2,643,840/2,180,520 = −2.424963, 2θ = −67.589853°, θ = −33.794927°, with Imean = 3,401,460 mm⁴ and R = √(1,090,260² + 2,643,840²) = 2,859,817.618870 mm⁴ — and notice the aim has flipped: a negative tangent means the first root here carries the MAXIMUM, Imax = 6,261,277.618870 mm⁴, with Imin = 541,642.381130 mm⁴ perpendicular. Only the axis kind of symmetry forces Ixy = 0; the Z has none, and pays for it.' },
  { kind: 'para', text: 'The judgement, then, is short. The product matters wherever the load does not respect a symmetry axis: unsymmetric bending of a Z-purlin, the shear centre of an angle, the stress read on a beam whose neutral axis is not perpendicular to its plane of loading — all of chapter-level consequences that begin with a nonzero Ixy and the principal axes that tame it. You may ignore the product, guilt-free, whenever an axis of symmetry is in play — any doubly or singly symmetric section about its symmetry pair needs none of this machinery, because the symmetry law has already zeroed it and named the principal axes for you. And when the numbers must be produced: define Ixy = ∫xy dA, kill it with symmetry where symmetry exists, move it with Ixy = Ixy_c + A·x̄·ȳ frame to frame, rotate it with the trio, and check the sum and the determinant at every step. Four tools, two receipts, one circle — that is the whole territory, and every number in it came from the engine, not from memory.' },
]


/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'product of inertia', def: 'the signed mixed second moment Ixy = ∫xy dA, in mm⁴ like every second moment; the 100×80 rectangle owns 16,000,000 mm⁴ about its corner axes and 0 about its centroidal axes.' },
    { term: 'symmetry law', def: 'an axis of symmetry forces Ixy = 0 about that line and any perpendicular: every element at (x, y) has a twin at (−x, y) and the products cancel pairwise; the corollary — a symmetry axis is automatically principal.' },
    { term: 'product-parallel-axis identity', def: 'Ixy = Ixy_c + A·x̄·ȳ — one shift term, no own-term rescue; the rectangle’s closure 0 + 8000·50·40 = 16,000,000 mm⁴ and the triangle’s −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ both close exact.' },
    { term: 'rotation of axes', def: 'the transformation trio: Ix′ = Imean + (Ix−Iy)/2·cos2θ − Ixy·sin2θ, Iy′ the complement, Ixy′ = (Ix−Iy)/2·sin2θ + Ixy·cos2θ; at θ = 30° the corner rectangle reads 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴.' },
    { term: 'invariants of the inertia matrix', def: 'the two receipts no rotation can break: the sum Ix + Iy fixed at 43,733,333.33 mm⁴ for the corner rectangle, and the determinant Ix·Iy − Ixy² fixed at 199,111,111,111,111 mm⁸ (≈ 1.991111×10¹⁴).' },
    { term: 'principal axes', def: 'the frame in which Ixy′ = 0 and the moments are extreme; for the corner rectangle tan 2θ = −2Ixy/(Ix−Iy) = 10/3 exactly, 2θ = 73.300757°, θ₁ = 36.650378° — and the first root carries the MINIMUM here, by substitution, not by hope.' },
    { term: 'principal moments of inertia', def: 'Imean = 21,866,666.666667 mm⁴ plus-or-minus the radius R = 16,704,490.414257 mm⁴: Imax = 38,571,157.080923 and Imin = 5,162,176.252410 mm⁴ about the corner; their product reproduces the determinant.' },
    { term: 'Mohr’s circle for inertia', def: 'the plot of (Ix, Ixy) and (Iy, −Ixy) with centre Imean and radius R; axes rotated θ move the point 2θ round the circle; the 45° shortcut read: Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴.' },
    { term: 'unequal-leg angle', def: 'an L-section whose legs differ, so no symmetry rescues it; the register’s 100×80 + 40×30 composite pays Ixy = 16,000,000 + 1200·120·95 = 29,680,000 mm⁴ about the corner axes, all of it shift terms.' },
    { term: 'point symmetry', def: 'the Z-section’s 180° symmetry about its centroid — and a trap with teeth: (−x)(−y) = +xy, so mirrored-flip elements ADD their products (Ixy = 2,643,840 mm⁴ for the worked Z); only an axis of symmetry zeroes the product.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the product of inertia', latex: 'I_{xy} = \\int xy\\, dA', note: 'signed, in mm⁴; rectangle 100×80 about corner axes: b²h²/4 = 16,000,000 mm⁴ by integration.' },
  { kind: 'formula', name: 'the product-parallel-axis identity', latex: 'I_{xy} = I_{xy,c} + A\\,\\bar{x}\\,\\bar{y}', note: 'one shift, no own-term rescue; closure 0 + 8000·50·40 = 16,000,000 mm⁴ exact.' },
  { kind: 'formula', name: 'the rotation trio', latex: "I_{x'} = \\tfrac{I_x + I_y}{2} + \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta, \\quad I_{y'} = \\tfrac{I_x + I_y}{2} - \\tfrac{I_x - I_y}{2}\\cos 2\\theta + I_{xy}\\sin 2\\theta, \\quad I_{x'y'} = \\tfrac{I_x - I_y}{2}\\sin 2\\theta + I_{xy}\\cos 2\\theta", note: 'θ = 30° on the corner rectangle: 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴.' },
  { kind: 'formula', name: 'the principal angle', latex: '\\tan 2\\theta_p = -\\dfrac{2 I_{xy}}{I_x - I_y}', note: 'corner rectangle: −2·16,000,000/(17,066,666.666667 − 26,666,666.666667) = 10/3 exactly; 2θ₁ = 73.300757°, θ₁ = 36.650378°.' },
  { kind: 'formula', name: 'the principal moments', latex: 'I_{\\max,\\,\\min} = \\tfrac{I_x + I_y}{2} \\pm \\sqrt{\\left(\\tfrac{I_x - I_y}{2}\\right)^{2} + I_{xy}^{2}}', note: 'Imean = 21,866,666.666667, R = √(4,800,000² + 16,000,000²) = 16,704,490.414257; Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴.' },
  { kind: 'formula', name: 'the two invariants', latex: "I_x + I_y = I_{x'} + I_{y'}, \\qquad I_x I_y - I_{xy}^2 = \\text{fixed}", note: 'sum 43,733,333.33 mm⁴ and determinant 199,111,111,111,111 mm⁸ at every angle — the receipts that catch sign slips.' },
  { kind: 'formula', name: 'the closed forms worth memorising', latex: 'I_{xy} = \\tfrac{b^2 h^2}{4}\\;\\text{(rect, corner)}, \\quad \\tfrac{b^2 h^2}{24}\\;\\text{(tri, corner)}, \\quad \\tfrac{r^4}{8}\\;\\text{(quarter, corner)}', note: 'centroidal: 0, −b²h²/72, and r⁴/8 − 4r⁴/9π; the r = 90 quarter circle lands on −1,080,666.281119 mm⁴.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the machinery', items: [
    { q: 'The product of inertia of the 100×80 rectangle about its own CENTROIDAL axes is —',
      options: [
        'zero — every element at (x, y) has a mirror twin at (−x, y), and +xy dA cancels −xy dA pairwise',
        '16,000,000 mm⁴ — the corner value rides along unchanged under parallel-axis shifts',
        '8000·50·40 = 16,000,000 mm⁴ — the shift term survives any frame change',
        'positive but unknown without integration — symmetry says nothing about products',
      ], answer: 0,
      explain: 'The symmetry law is the mechanism, not a slogan: the mirror twin at (−x, y) carries product −xy dA and the cancellation is pairwise, element by element, so the integral is identically zero. Option 1 mistakes the CORNER-axes value (16,000,000 mm⁴) for the centroidal one, option 2 forgets that the shift term A·x̄·ȳ is added TO the centroidal value and only exists when the axes are displaced, and option 3 is simply false — symmetry is the one thing that can zero a product without any integration at all.' },
    { q: 'The product-parallel-axis identity Ixy = Ixy_c + A·x̄·ȳ, applied to the 100×80 rectangle (A = 8000 mm², centroid at (50, 40)), gives the CORNER value as —',
      options: [
        '16,000,000 + 16,000,000 = 32,000,000 mm⁴ — the shift doubles the corner value',
        '0 + 0 = 0 — the centroidal term always dominates the answer',
        '0 + 8000·50·40 = 16,000,000 mm⁴ — the centroidal product is zero by symmetry, so the shift term is the whole story',
        '8000·50·40/2 = 8,000,000 mm⁴ — the shift splits between the two axes',
      ], answer: 2,
      explain: 'The identity adds exactly ONE shift term, A·x̄·ȳ, to the centroidal product — and the rectangle’s centroidal product is 0 by the symmetry law, so the corner value is the shift alone: 0 + 8000·50·40 = 16,000,000 mm⁴, closing the integration result to the digit. Option 1 double-counts a value that was never in the centroidal frame, option 3 invents a halving the identity never licenses (moments split A·d² per axis, but a product has a single mixed shift), and option 2 ignores the shift entirely — the same error that would price the corner frame as if it were the centroidal one.' },
    { q: 'The right triangle (120 on x, 90 on y) about its CENTROIDAL axes: the product of inertia is —',
      options: [
        '+4,860,000 mm⁴ — the corner value, unchanged by the move to the centroid',
        '+1,620,000 mm⁴ — same sign as the corner value, smaller by a factor of three',
        'zero — every triangle has an axis of symmetry through its centroid',
        '−1,620,000 mm⁴ — the shift term 5400·40·30 = 6,480,000 outbids the corner value 4,860,000, and the sign flips honestly',
      ], answer: 3,
      explain: 'The product-PA identity runs backwards: Ixy_c = 4,860,000 − 6,480,000 = −1,620,000 mm⁴, which is the closed form −b²h²/72 with the minus carried openly — the shift term exceeds the corner value, so the centroidal product goes negative, and that negative is information about where the triangle’s weight sits. Option 0 confuses the two frames, option 1 keeps the wrong sign with the right magnitude (the classic half-learned flip), and option 2 is false on the law: a right triangle has NO axis of symmetry — only the rectangle’s mirror twins could zero anything here.' },
    { q: 'The corner-axes rectangle is rotated by θ = 30°. Which quantity is GUARANTEED unchanged?',
      options: [
        'Ix alone — a rotation only stirs the product term',
        'the sum Ix + Iy = 43,733,333.33 mm⁴ — and the determinant Ix·Iy − Ixy² with it; both receipts survive every angle',
        'Ixy alone — products never move under rotation of axes',
        'the radius of gyration about the x-axis — kx rides with Ix and is equally invariant',
      ], answer: 1,
      explain: 'The two invariants are the sum and the determinant: 5,610,260.206116 + 38,123,073.127218 still equals 43,733,333.33 mm⁴ after the 30° rotation, and Ix·Iy − Ixy² stays at 199,111,111,111,111 mm⁸ — they are the receipts that catch arithmetic slips. Option 0 is wrong because Ix itself moves to 5,610,260.206116 mm⁴ (a 67 percent drop), option 2 is the inverse error (Ixy′ = 3,843,078.061835 mm⁴, not 16,000,000), and option 4 smuggles in a quantity nobody promised: kx = √(Ix/A) moves whenever Ix moves, which is exactly what rotations do.' },
    { q: 'For the corner rectangle, tan 2θ = −2Ixy/(Ix−Iy) = 10/3 gives 2θ = 73.300757°. What does θ₁ = 36.650378° actually CARRY?',
      options: [
        'Imax = 38,571,157.080923 mm⁴ — the first root of the equation is always the maximum',
        'Ix unchanged at 17,066,666.666667 mm⁴ — the principal angle only relabels the product',
        'nothing in particular — Ixy = 0 follows automatically at any angle, so the number is decorative',
        'Imin = 5,162,176.252410 mm⁴ — substitute and check: the rotation formulas land on Imean − R; Imax rides the perpendicular axis at 126.650378°',
      ], answer: 3,
      explain: 'Substitution is the only honest labeller: at θ₁ = 36.650378° the rotation formulas give Ix′ = 21,866,666.666667 − 16,704,490.414257 = 5,162,176.252410 mm⁴ = Imean − R, so the first root carries the MINIMUM whenever Iy > Ix with Ixy positive, and the maximum waits at θ₁ + 90° = 126.650378°. Option 0 is the assumption the engine’s numbers refute, option 1 ignores that Ix itself rotates (the trio mixes all three entries), and option 2 misstates the definition — Ixy′ = 0 happens exactly at the principal angles, which is what makes them principal, not decorative.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the machinery', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the rectangle by integration: the 100×80 rectangle stands on corner axes. Derive Ixy = b²h²/4 and price it, then confirm with the product-PA closure.', solution: [
        'Sol. One double integral over the first quadrant, then one shift-term check.',
        'Now, the definition: Ixy = ∫₀¹⁰⁰ ∫₀⁸⁰ x·y dy dx — every element sits in the plus-plus quarter, so nothing cancels.',
        'Then, the inner integral: ∫₀⁸⁰ x·y dy = x·80²/2 = 3200x per unit strip.',
        'So, the outer integral: ∫₀¹⁰⁰ 3200x dx = 1600·100² = 16,000,000 mm⁴ — which is b²h²/4 = 100²·80²/4.',
        'Check the closure: Ixy = Ixy_c + A·x̄·ȳ = 0 + 8000·50·40 = 16,000,000 mm⁴, exact to the digit.',
        'Hence, Ixy = 16,000,000 mm⁴ (= b²h²/4) about the corner axes — integration and the product-PA agree identically.',
      ], answer: 'Ixy = 16,000,000 mm⁴ (= b²h²/4), confirmed by 0 + 8000·50·40' },
      { q: 'Ex2 — the same rectangle about its centroidal axes: state Ixy and justify it in one sentence of mechanism, then say what the corner value 16,000,000 mm⁴ is made of.', solution: [
        'Sol. The symmetry law does the work; the product-PA explains where the corner value came from.',
        'Now, the mechanism: every element at (x, y) about the centroid has a mirror twin at (−x, y), and their products +xy dA and −xy dA cancel pairwise — so Ixy_c = 0 identically, no integration.',
        'Then, the corollary worth naming: the centroidal axes are therefore PRINCIPAL axes of the rectangle already.',
        'So, the corner value: Ixy_corner = Ixy_c + A·x̄·ȳ = 0 + 8000·50·40 = 16,000,000 mm⁴ — pure shift term, no own-product rescue.',
        'Hence, Ixy_c = 0 by the symmetry law, and the entire 16,000,000 mm⁴ belongs to the displacement A·x̄·ȳ.',
      ], answer: 'Ixy_c = 0 (symmetry law); corner Ixy = 0 + 8000·50·40 = 16,000,000 mm⁴' },
      { q: 'Ex3 — the triangle on corner axes: the right triangle with legs 120 on x and 90 on y. Price Ixy from the closed form and close the books with the product-PA.', solution: [
        'Sol. Corner value from b²h²/24, closure from the centroid row.',
        'Now, the closed form: Ixy = b²h²/24 = 120²·90²/24 = 4,860,000 mm⁴.',
        'Then, the centroid row: A = 120×90/2 = 5400 mm², sitting at (x̄, ȳ) = (40, 30) in the corner frame.',
        'So, the shift term: A·x̄·ȳ = 5400·40·30 = 6,480,000 mm⁴ — already bigger than the corner value.',
        'Hence, the closure: Ixy_c + 6,480,000 = 4,860,000, so Ixy_c = −1,620,000 mm⁴ — announced now, worked honestly in Ex4.',
      ], answer: 'Ixy = 4,860,000 mm⁴ (= b²h²/24); the closure forces Ixy_c = −1,620,000 mm⁴' },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the sign flip: the same 120×90 triangle about its CENTROIDAL axes. Compute Ixy_c two independent ways and reconcile the minus sign.', solution: [
        'Sol. Two routes, one negative number, no hiding.',
        'Now, route one, the closed form: Ixy_c = −b²h²/72 = −120²·90²/72 = −1,620,000 mm⁴.',
        'Then, route two, the product-PA backwards: Ixy_c = Ixy_corner − A·x̄·ȳ = 4,860,000 − 5400·40·30 = 4,860,000 − 6,480,000 = −1,620,000 mm⁴ ✓.',
        'So, the honest read: the shift term outbids the corner value, the cancellation overshoots, and the centroidal product is genuinely NEGATIVE — the area’s weight leans against the xy sense of the centroidal frame.',
        'Hence, Ixy_c = −1,620,000 mm⁴ (= −b²h²/72) on both routes — the sign flip is real, reported, and closed by −1,620,000 + 5400·40·30 = 4,860,000 exact.',
      ], answer: 'Ixy_c = −1,620,000 mm⁴ (= −b²h²/72), via both the closed form and the product-PA' },
      { q: 'Ex5 — the quarter circle: r = 90 about its corner axes (the two straight radii). Price Ixy = r⁴/8 and the centroidal product via the shift term.', solution: [
        'Sol. Corner value by the closed form, centroidal value by the product-PA.',
        'Now, the corner value: Ixy = r⁴/8 = 90⁴/8 = 8,201,250 mm⁴.',
        'Then, the centroid row: A = π·90²/4 = 6,361.725124 mm² with x̄ = ȳ = 4r/3π = 38.197186 mm.',
        'So, the shift: A·x̄·ȳ = 29,160,000/π = 9,281,916.281119 mm⁴ — bigger than the corner value, as with the triangle.',
        'Hence, Ixy_c = 8,201,250 − 9,281,916.281119 = −1,080,666.281119 mm⁴ — the quarter disc joins the negative-centroidal club.',
      ], answer: 'Ixy_corner = 8,201,250 mm⁴; Ixy_c = −1,080,666.281119 mm⁴' },
      { q: 'Ex6 — the unequal-leg angle’s product, part by part: the 100×80 rectangle at the corner plus a 40×30 rectangle on top-right (centroid at (120, 95)), corner axes. Price Ixy and explain why no minus appears.', solution: [
        'Sol. Split, price the shifts, sum — the own-products are all zero.',
        'Now, part 1: A = 8000 mm² at (50, 40); own centroidal product 0 by symmetry; shift 8000·50·40 = 16,000,000 mm⁴.',
        'Then, part 2: A = 40×30 = 1200 mm² at (120, 95); own product 0 by symmetry; shift 1200·120·95 = 13,680,000 mm⁴.',
        'So, the sum: Ixy = 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact.',
        'Hence, Ixy = 29,680,000 mm⁴ — and no minus appears because every part sits in the first quadrant of the corner frame, so every shift is positive.',
      ], answer: 'Ixy = 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — rotate the corner rectangle’s axes by θ = 30°: run the transformation trio on Ix = 17,066,666.666667, Iy = 26,666,666.666667, Ixy = 16,000,000 mm⁴ and check both invariants.', solution: [
        'Sol. The trio at 2θ = 60°, then the two receipts.',
        'Now, the angles: cos 2θ = cos 60° = 0.5 and sin 2θ = sin 60° = 0.8660254; Imean = 21,866,666.666667 mm⁴; half-difference (Ix − Iy)/2 = −4,800,000 mm⁴.',
        'Then, Ix′ = 21,866,666.666667 − 4,800,000·0.5 − 16,000,000·0.8660254 = 5,610,260.206116 mm⁴.',
        'So, Iy′ = 21,866,666.666667 + 4,800,000·0.5 + 16,000,000·0.8660254 = 38,123,073.127218 mm⁴, and Ixy′ = −4,800,000·0.8660254 + 16,000,000·0.5 = 3,843,078.061835 mm⁴.',
        'Check the receipts: Ix′ + Iy′ = 43,733,333.33 mm⁴ = the original sum ✓, and the determinant Ix·Iy − Ixy² stays at 199,111,111,111,111 mm⁸ ✓.',
        'Hence, the 30° frame reads 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴, both invariants intact.',
      ], answer: 'Ix′ = 5,610,260.206116; Iy′ = 38,123,073.127218; Ixy′ = 3,843,078.061835 mm⁴' },
      { q: 'Ex8 — the 45° reading: θ = 45° on the same corner rectangle. Use the shortcut and confirm with the full trio.', solution: [
        'Sol. At 45° the doubled angle is 90°, and the trio collapses to one-line reads.',
        'Now, the collapse: cos 2θ = cos 90° = 0 and sin 2θ = sin 90° = 1.',
        'Then, Ix′ = Imean + (Ix − Iy)/2·0 − Ixy·1 = 21,866,666.666667 − 16,000,000 = 5,866,666.666667 mm⁴ — the shortcut Ix′ = Imean − Ixy.',
        'So, the companions: Ixy′ = (Ix − Iy)/2·1 + Ixy·0 = −4,800,000 mm⁴, and Iy′ = Imean + Ixy = 37,866,666.666667 mm⁴.',
        'Check the receipt: 5,866,666.666667 + 37,866,666.666667 = 43,733,333.33 mm⁴ = the invariant sum ✓.',
        'Hence, the 45° frame reads Ix′ = 5,866,666.666667, Ixy′ = −4,800,000, Iy′ = 37,866,666.666667 mm⁴ — the product and the half-difference have exchanged jobs.',
      ], answer: 'Ix′ = 5,866,666.666667 mm⁴ (= Imean − Ixy); Ixy′ = −4,800,000 mm⁴; Iy′ = 37,866,666.666667 mm⁴' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — the principal set about the corner: find tan 2θ, 2θ, θ₁, Imean, R, Imax and Imin for Ix = 17,066,666.666667, Iy = 26,666,666.666667, Ixy = 16,000,000 mm⁴ — and state, by substitution, which root carries the maximum.', solution: [
        'Sol. The principal equation, the mean and radius, then the substitution that labels the roots.',
        'Now, the angle: tan 2θ = −2·16,000,000/(17,066,666.666667 − 26,666,666.666667) = −32,000,000/(−9,600,000) = 10/3 = 3.333333 exactly; 2θ = 73.300757°, so θ₁ = 36.650378°.',
        'Then, the mean and radius: Imean = 21,866,666.666667 mm⁴ and R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.',
        'So, substitute θ₁: Ix′ = Imean − R = 5,162,176.252410 mm⁴ — the first root carries the MINIMUM, because Iy > Ix with Ixy positive.',
        'The partner axis at 126.650378° carries Imax = Imean + R = 38,571,157.080923 mm⁴.',
        'Check the receipt at the principal frame: Imax·Imin = 199,111,111,111,111 mm⁸ = the determinant invariant ✓.',
        'Hence, θ₁ = 36.650378° carries Imin = 5,162,176.252410 mm⁴ and Imax = 38,571,157.080923 mm⁴ sits at 126.650378°.',
      ], answer: 'tan 2θ = 10/3; θ₁ = 36.650378° carries Imin = 5,162,176.252410 mm⁴; Imax = 38,571,157.080923 mm⁴ at 126.650378°' },
      { q: 'Ex10 — the unequal-leg angle, full read: price Ix, Iy and Ixy for the corner-axes composite (the 100×80 leg plus the 40×30 leg with centroid at (120, 95)).', solution: [
        'Sol. Split into the two rectangles; every own-product is zero, every shift is positive.',
        'Now, the product: part 1 pays 8000·50·40 = 16,000,000 mm⁴ and part 2 pays 1200·120·95 = 13,680,000 mm⁴, so Ixy = 29,680,000 mm⁴ exact.',
        'Then, Ix: part 1 = 17,066,666.666667 mm⁴ (pinned), part 2 = 40·30³/12 + 1200·95² = 90,000 + 10,830,000, so Ix = 27,986,666.666667 mm⁴.',
        'So, Iy: part 1 = 26,666,666.666667 mm⁴ (pinned), part 2 = 30·40³/12 + 1200·120² = 160,000 + 17,280,000, so Iy = 44,106,666.666667 mm⁴.',
        'Hence, Ixy = 29,680,000 mm⁴, Ix = 27,986,666.666667 mm⁴, Iy = 44,106,666.666667 mm⁴ — the shift terms paid the whole product.',
        'See the split below: each part’s centroid row and its shift, summed in the ledger.',
      ], answer: 'Ixy = 29,680,000 mm⁴; Ix = 27,986,666.666667 mm⁴; Iy = 44,106,666.666667 mm⁴',
        figures: [{ caption: 'the Ex10 split, true to scale (1 px = 2 mm): 16,000,000 + 1200·120·95 = 29,680,000 mm⁴ of product, with Ix = 27,986,666.666667 and Iy = 44,106,666.666667 mm⁴', svg: mech5DExComp() }] },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the angle-section principal angle: from Ex10’s corner values (Ix = 27,986,666.666667, Iy = 44,106,666.666667, Ixy = 29,680,000 mm⁴), find tan 2θ, the principal angle and the principal moments — substituting to label the roots.', solution: [
        'Sol. The same four moves as Ex9, on the composite’s numbers.',
        'Now, the angle: tan 2θ = −2·29,680,000/(27,986,666.666667 − 44,106,666.666667) = −59,360,000/(−16,120,000) = 3.682382; 2θ = 74.806971°, so θ₁ = 37.403486°.',
        'Then, the mean and radius: Imean = (27,986,666.666667 + 44,106,666.666667)/2 = 36,046,666.666667 mm⁴; R = √(8,060,000² + 29,680,000²) = 30,754,934.563416 mm⁴.',
        'So, substitute θ₁: Ix′ lands on Imean − R = 5,291,732.103251 mm⁴ — the first root carries the MINIMUM again (the composite keeps the corner rectangle’s habit).',
        'The perpendicular axis at 127.403486° carries Imax = 36,046,666.666667 + 30,754,934.563416 = 66,801,601.230083 mm⁴.',
        'Hence, θ₁ = 37.403486° carries Imin = 5,291,732.103251 mm⁴; Imax = 66,801,601.230083 mm⁴ rides at 127.403486°.',
      ], answer: 'tan 2θ = 3.682382; θ₁ = 37.403486° carries Imin = 5,291,732.103251 mm⁴; Imax = 66,801,601.230083 mm⁴ at 127.403486°' },
      { q: 'Ex12 — the Mohr back-solve: a circle of inertia has centre 21,866,666.666667 mm⁴ and carries the x-point (17,066,666.666667, 16,000,000). Recover R, the principal pair, the principal angle, and the 45° read.', solution: [
        'Sol. The right triangle under the radius gives everything.',
        'Now, the legs: the x-point sits Δ = 17,066,666.666667 − 21,866,666.666667 = −4,800,000 mm⁴ from the centre horizontally and 16,000,000 mm⁴ vertically.',
        'Then, the radius: R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.',
        'So, the principal pair: Imax = 21,866,666.666667 + 16,704,490.414257 = 38,571,157.080923 mm⁴ and Imin = 5,162,176.252410 mm⁴.',
        'The angle: the radius to the x-point makes 180° − 73.300757° = 106.699243° with the I-axis; rotating the radius clockwise by 106.699243° reaches Imax, so the axes rotate 53.349622° clockwise — the partner of θ₁ = 36.650378°.',
        'And the 45° read: 2θ = 90° of counterclockwise travel from the x-point lands Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴ with Ixy′ = −4,800,000 mm⁴.',
        'Hence, R = 16,704,490.414257 mm⁴, Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴, and the 45° read 5,866,666.666667 mm⁴.',
        'See the circle below: the radius triangle, the principal ends and the 45° point, drawn true to scale.',
      ], answer: 'R = 16,704,490.414257 mm⁴; Imax = 38,571,157.080923; Imin = 5,162,176.252410 mm⁴; 45° read Ix′ = 5,866,666.666667 mm⁴',
        figures: [{ caption: 'the Ex12 back-solve, true to scale (1 px = 250,000 mm⁴): the radius triangle 4,800,000 × 16,000,000 gives R = 16,704,490.414257 mm⁴, and the 45° point reads Ix′ = 5,866,666.666667 mm⁴', svg: mech5DExMohr() }] },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the Z-section’s symmetry read: a web 12×90 centred on the common centroid plus two 60×12 flanges whose centroids sit at (+36, +51) and (−36, −51). (a) Which parts own zero product and why; (b) price Ixy, Ix, Iy; (c) find the principal angle and moments; (d) state the law the section teaches.', solution: [
        'Sol. The point-symmetry trap, priced end to end.',
        'Now, (a): every rectangle owns zero centroidal product of its own by the symmetry law — and the web additionally rides ON the centroidal axes, so its shift is zero too; only the two flanges pay shifts.',
        'Then, (b), the product: the flange shifts are 720·36·51 = 1,321,920 mm⁴ each, and they ADD — because (−x)(−y) = +xy, point symmetry flips BOTH signs and the product survives — so Ixy = 2,643,840 mm⁴.',
        'The moments: Ix = 729,000 + 2·(8,640 + 1,872,720) = 4,491,720 mm⁴ and Iy = 12,960 + 2·(216,000 + 933,120) = 2,311,200 mm⁴.',
        'So, (c), the principal read: tan 2θ = −2·2,643,840/(4,491,720 − 2,311,200) = −2.424963; 2θ = −67.589853°, θ = −33.794927°; Imean = 3,401,460 mm⁴; R = √(1,090,260² + 2,643,840²) = 2,859,817.618870 mm⁴.',
        'Substitute θ: Ix′ lands on Imean + R = 6,261,277.618870 mm⁴ — the NEGATIVE tangent flips the aim, and the first root here carries the MAXIMUM; Imin = 541,642.381130 mm⁴ rides perpendicular.',
        'Hence, (d): a centre of symmetry is NOT an axis of symmetry — only the axis kind forces Ixy = 0, and the Z-section pays 2,643,840 mm⁴ for lacking one.',
      ], answer: 'Ixy = 2,643,840 mm⁴ (≠ 0); Ix = 4,491,720, Iy = 2,311,200 mm⁴; θ = −33.794927° carries Imax = 6,261,277.618870, Imin = 541,642.381130 mm⁴' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonMech504: Lesson = {
  id: 'mech-products-of-inertia-principal-axes',
  number: '5.4',
  title: 'Products of Inertia and Principal Axes',
  concepts: [
    'product of inertia',
    'symmetry law',
    'principal axes',
    'principal moments of inertia',
    'Mohr’s circle for inertia',
    'rotation of axes',
    'unequal-leg angle',
  ],
  objectives: [
    'Define the product of inertia Ixy = ∫xy dA as the signed mixed second moment, derive the 100×80 rectangle’s corner value b²h²/4 = 16,000,000 mm⁴ by integration, and state the symmetry law that zeroes it on centroidal axes',
    'Apply the product-parallel-axis identity Ixy = Ixy_c + A·x̄·ȳ as the moving crew: 0 + 8000·50·40 = 16,000,000 mm⁴ for the rectangle, −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ for the 120×90 triangle, and 8,201,250 − 29,160,000/π = −1,080,666.281119 mm⁴ for the r = 90 quarter circle',
    'Run the rotation trio at θ = 30° on the corner rectangle: Ix′ = 5,610,260.206116, Iy′ = 38,123,073.127218, Ixy′ = 3,843,078.061835 mm⁴, verified against the two invariants (sum fixed at 43,733,333.33 mm⁴, determinant fixed at 199,111,111,111,111 mm⁸)',
    'Solve tan 2θ = −2Ixy/(Ix−Iy) = 10/3 for the principal axes about the corner: 2θ = 73.300757°, θ₁ = 36.650378°, Imean = 21,866,666.666667, R = 16,704,490.414257, Imax = 38,571,157.080923 and Imin = 5,162,176.252410 mm⁴ — substituting to learn which root is which',
    'Read Mohr’s circle for inertia true to scale: centre Imean, radius R, the 2θ doubling law, and the 45° shortcut Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴',
    'Composite the product: the unequal-leg angle pays 16,000,000 + 1200·120·95 = 29,680,000 mm⁴ part by part, while the Z-section proves a centre of symmetry is not an axis of symmetry (Ixy = 2,643,840 mm⁴ ≠ 0)',
  ],
  prerequisites: ['mech-moments-of-inertia-parallel-axis', 'mech-centroids-by-composite-parts'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}

