/* part-mech502 — seat 5.2 'Theorems of Pappus-Guldinus' (ENG RUN 8, authored from spec-502
 * + the pin engine pin_check_mech5.py; every number below rides a GREEN pin or a Python-derived
 * 6dp string computed from the engine's own constants — nothing hand-rounded).
 * Staged saves: helpers + figures + opening first, then sec1-sec6 prose,
 * then terms + formula + quiz + exercises + the lesson export. */
import type { Lesson, Block } from '../../../src/data/library/types'

/* DLD slate palette — the ONLY hexes allowed in this file */
const c52 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f52 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---------- the 52-stem SVG helper family (new names; no 4A/4B/5A collisions) ---------- */
const mech5BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech5BTxt = (x: number, y: number, s: string, size = 13, color = c52.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f52}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech5BLine = (x1: number, y1: number, x2: number, y2: number, color = c52.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech5BDot = (x: number, y: number, color = c52.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech5BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5BPoly = (pts: string, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c52.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  const sweep = a2 > a1 ? 0 : 1
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${large} ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech5BArrow = (x1: number, y1: number, x2: number, y2: number, color = c52.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech5BHatch = (x1: number, y1: number, x2: number, y2: number, color = c52.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* P17 amendment-15 badge: light disc, dark ink, the colour carried by the ring (font 11.5 >= 10.5) */
const mech5BBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c52.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f52}" font-size="11.5" fill="${c52.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* P17 pill: computed width from text length, font >= 9.5, dark ink on the light panel */
const mech5BPill = (cx: number, y: number, s: string, color = c52.ink, size = 10.5): string => {
  const w = Math.round(s.length * size * 0.62 + 16)
  const h = size + 10
  return `<rect x="${cx - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${c52.panel}" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${cx}" y="${y + size * 0.36}" font-family="${f52}" font-size="${size}" fill="${c52.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

/* ================= FIGURES (8: six body + two riding exercise solutions) =================
 * Every figure is generated true-to-scale from the pin engine's constants:
 * F1 r = 100 mm quarter demo (1.0 px/mm), F2 torus R = 120, r = 50 (1.05 px/mm),
 * F3 cone legs 120 x 90 (1.5 px/mm), F4 sphere r = 75 (1.35 px/mm),
 * F5 machine part cyl r = 30 h = 80 + nozzle r = 30 h = 45 (2.0 px/mm),
 * F6 hemisphere arc r = 120 (0.85 px/mm), ExRim triangle 25 x 80 (1.6 px/mm),
 * ExTank cyl r = 50 h = 100 + cone r = 50 h = 40 (1.5 px/mm). */

/* F1 — the two theorems on one r = 100 quarter-circle demo */
const mech5BF1 = (): string => {
  const b: string[] = []
  const s = 1.0, r = 100
  const axL = 120, cyL = 330, axR = 520, cyR = 330
  /* LEFT panel — T1 surface: the quarter ARC (L = pi r/2 = 157.079633) about the vertical axis */
  b.push(mech5BLine(axL, 90, axL, 396, c52.tealInk, 2, '7 5'))
  b.push(mech5BArc(axL, cyL, r * s, Math.PI / 2, 0, c52.teal, 3.2))
  b.push(mech5BLine(axL, cyL, axL + r * s, cyL, c52.mid, 1.4, '5 4'))
  const ybA = (2 * r / Math.PI) * s /* 63.661977 mm -> px */
  b.push(mech5BDot(axL + ybA, cyL - ybA, c52.amber, 4.5))
  b.push(mech5BArrow(axL + 4, cyL - 34, axL + ybA - 6, cyL - ybA + 2, c52.amber, 1.8))
  b.push(mech5BTxt(axL + 30, cyL - 62, '\u0233 = 2r/\u03c0 = 63.661977', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BCirc(axL, cyL, r * s, 'none', c52.faint, 1.3, '4 5'))
  b.push(mech5BArrow(axL - 26, cyL - 60, axL - 10, cyL - 78, c52.orange, 1.8))
  b.push(mech5BTxt(axL - 34, cyL - 84, 'revolve', 11, c52.orange, 'end'))
  b.push(mech5BTxt(axL, 60, 'T1 \u2014 the curve sweeps a SURFACE', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(axL, 82, 'L = \u03c0r/2 = 157.079633 mm', 11.5, c52.teal, 'middle', '600'))
  b.push(mech5BTxt(axL, 430, 'A = 2\u03c0\u00b7\u0233\u00b7L = 62831.853072 mm\u00b2 = 2\u03c0r\u00b2', 12, c52.ink, 'middle', '600'))
  /* RIGHT panel — T2 volume: the quarter AREA (A = pi r squared over 4 = 7853.981634) about the same axis */
  b.push(mech5BLine(axR, 90, axR, 396, c52.tealInk, 2, '7 5'))
  b.push(mech5BPoly(`${axR},${cyR} ${axR},${cyR - r * s} ${axR + r * s},${cyR}`, c52.panel, c52.ink, 2))
  b.push(mech5BArc(axR, cyR, r * s, Math.PI / 2, 0, c52.ink, 2))
  const ybV = (4 * r / (3 * Math.PI)) * s /* 42.441318 mm -> px */
  b.push(mech5BDot(axR + ybV, cyR - ybV, c52.amber, 4.5))
  b.push(mech5BArrow(axR + 4, cyR - 30, axR + ybV - 5, cyR - ybV + 2, c52.amber, 1.8))
  b.push(mech5BTxt(axR + 26, cyR - 58, '\u0233 = 4r/3\u03c0 = 42.441318', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BArrow(axR - 26, cyR - 60, axR - 10, cyR - 78, c52.orange, 1.8))
  b.push(mech5BTxt(axR - 34, cyR - 84, 'revolve', 11, c52.orange, 'end'))
  b.push(mech5BTxt(axR, 60, 'T2 \u2014 the area sweeps a VOLUME', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(axR, 82, 'A = \u03c0r\u00b2/4 = 7853.981634 mm\u00b2', 11.5, c52.teal, 'middle', '600'))
  b.push(mech5BTxt(axR, 430, 'V = 2\u03c0\u00b7\u0233\u00b7A = 2094395.102393 mm\u00b3 = 2\u03c0r\u00b3/3', 12, c52.ink, 'middle', '600'))
  return mech5BSvg(740, 456, 'The two theorems of Pappus-Guldinus on one quarter-circle of radius 100 millimetres: the arc sweeps a surface of 62831.853072 square millimetres, the area sweeps a volume of 2094395.102393 cubic millimetres', b.join(''))
}

/* F2 — the torus generation (W1: circle r = 50, axis R = 120 from its centre) */
const mech5BF2 = (): string => {
  const b: string[] = []
  const s = 1.05, R = 120, r = 50
  const ax = 200, cy = 210
  const cx = ax + R * s /* 126 px right of the axis */
  /* the swept band, light; the generating circle, solid; the ghost twin, dashed */
  b.push(mech5BCirc(cx, cy, (R + r) * s, c52.panel, 'none'))
  b.push(mech5BCirc(ax, cy, (R + r) * s, 'none', c52.faint, 1.2, '4 5'))
  b.push(mech5BCirc(ax, cy, (R - r) * s, c52.white, c52.faint, 1.2, '4 5'))
  b.push(mech5BCirc(cx, cy, r * s, c52.panel, c52.teal, 3))
  b.push(mech5BCirc(ax - R * s, cy, r * s, 'none', c52.teal, 2, '6 4'))
  /* the axis, the centroidal path line, the two dimension arrows */
  b.push(mech5BLine(ax, 76, ax, 368, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax, cy, cx, cy, c52.mid, 1.4, '5 4'))
  b.push(mech5BArrow(ax, cy - 44, cx - r * s + 4, cy - 44, c52.amber, 1.8))
  b.push(mech5BTxt((ax + cx - r * s) / 2 + 6, cy - 56, 'R = 120', 11.5, c52.amber, 'middle', '700'))
  b.push(mech5BArrow(cx, cy, cx + r * s * Math.cos(Math.PI / 4), cy - r * s * Math.sin(Math.PI / 4), c52.ink, 1.6))
  b.push(mech5BTxt(cx + 34, cy - 44, 'r = 50', 11.5, c52.ink, 'start', '700'))
  b.push(mech5BDot(cx, cy, c52.amber, 4.5))
  b.push(mech5BTxt(ax, 60, 'the generating circle rides at \u0233 = R = 120 from the axis', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(370, 400, 'V = 2\u03c0\u00b7\u0233\u00b7A_gen = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3', 12, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(370, 420, 'A = 2\u03c0\u00b7\u0233\u00b7L_gen = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2', 12, c52.teal, 'middle', '600'))
  return mech5BSvg(740, 440, 'The torus generation: a circle of radius 50 millimetres centred 120 millimetres from the axis of revolution sweeps the ring, volume 5921762.639635 cubic millimetres and surface 236870.505585 square millimetres', b.join(''))
}

/* F3 — the triangle-to-cone generation (W2: axis-leg 120, radius-leg 90) */
const mech5BF3 = (): string => {
  const b: string[] = []
  const s = 1.5, axLeg = 120, rLeg = 90
  const ax = 150, y0 = 130
  const H = axLeg * s /* 180 px */, W = rLeg * s /* 135 px */
  /* the swept cone silhouette, dashed mirror; the generating triangle, filled */
  b.push(mech5BPoly(`${ax},${y0} ${ax - W},${y0 + H} ${ax},${y0 + H}`, 'none', c52.faint, 1.4, '5 4'))
  b.push(mech5BPoly(`${ax},${y0} ${ax + W},${y0 + H} ${ax},${y0 + H}`, c52.panel, c52.ink, 2))
  /* the axis and the base diameter */
  b.push(mech5BLine(ax, 84, ax, 396, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax - W, y0 + H, ax + W, y0 + H, c52.mid, 1.4, '5 4'))
  /* the centroid: (r/3, h/3) from the corner on the axis = 30 mm from the axis */
  const gx = ax + (rLeg / 3) * s /* 45 px */, gy = y0 + (2 * axLeg / 3) * s /* y0+120 px */
  b.push(mech5BDot(gx, gy, c52.amber, 4.5))
  b.push(mech5BArrow(ax + 4, gy - 24, gx - 5, gy - 4, c52.amber, 1.8))
  b.push(mech5BTxt(ax + 14, gy - 40, '\u0233 = r/3 = 30 from the axis', 11.5, c52.amber, 'start', '700'))
  /* the leg labels */
  b.push(mech5BTxt(ax - 12, y0 + H / 2, 'axis-leg 120', 11.5, c52.tealInk, 'end', '700'))
  b.push(mech5BTxt(ax + W / 2, y0 + H + 22, 'radius-leg 90', 11.5, c52.teal, 'middle', '700'))
  b.push(mech5BTxt(370, 64, 'revolve the triangle about its axis-leg: the cone', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(370, 430, 'V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 = (1/3)\u03c0\u00b790\u00b2\u00b7120 exactly', 12, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(370, 450, 'the classic cone formula is Pappus with the centroid riding at h/3', 11.5, c52.mid, 'middle'))
  return mech5BSvg(740, 470, 'The cone generation: a right triangle with axis leg 120 and radius leg 90 millimetres revolved about its axis leg, volume 1017876.019763 cubic millimetres, the centroid riding 30 millimetres from the axis', b.join(''))
}

/* F4 — the semicircle-to-sphere generation (W3: area r = 75 and arc r = 75) */
const mech5BF4 = (): string => {
  const b: string[] = []
  const s = 1.35, r = 75
  const cx = 370, cy = 224, R = r * s /* 101.25 px */
  /* the diameter axis; the half-disc filled; the arc stroked heavy; the ghost mirror */
  b.push(mech5BLine(120, cy, 640, cy, c52.tealInk, 2, '7 5'))
  b.push(mech5BPathHalf(cx, cy, R))
  b.push(mech5BArc(cx, cy, R, Math.PI, 0, c52.teal, 3))
  b.push(mech5BArc(cx, cy, R, 0, Math.PI, c52.faint, 1.3, '5 4'))
  /* the two centroids on the symmetry radius: area at 4r/3pi, arc at 2r/pi */
  const gA = (4 * r / (3 * Math.PI)) * s /* 42.97 px */, gL = (2 * r / Math.PI) * s /* 64.46 px */
  b.push(mech5BDot(cx, cy - gA, c52.amber, 4.5))
  b.push(mech5BDot(cx, cy - gL, c52.orange, 4.5))
  b.push(mech5BArrow(cx - 60, cy - 116, cx - 6, cy - gA - 6, c52.amber, 1.8))
  b.push(mech5BArrow(cx - 60, cy - 98, cx - 6, cy - gL + 6, c52.orange, 1.8))
  b.push(mech5BTxt(cx - 66, cy - 120, 'AREA centroid: 4r/3\u03c0 = 31.830989', 11.5, c52.amber, 'end', '700'))
  b.push(mech5BTxt(cx - 66, cy - 94, 'ARC centroid: 2r/\u03c0 = 47.746483', 11.5, c52.orange, 'end', '700'))
  b.push(mech5BTxt(cx, 66, 'one semicircle, two centroids, two classic formulas', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(280, 396, 'revolve the AREA: V = 2\u03c0\u00b731.830989\u00b78835.729338', 11.5, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(280, 414, '= 1767145.867644 mm\u00b3 = (4/3)\u03c0r\u00b3', 11.5, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(540, 396, 'revolve the ARC: A = 2\u03c0\u00b747.746483\u00b7235.619449', 11.5, c52.teal, 'middle', '600'))
  b.push(mech5BTxt(540, 414, '= 70685.834706 mm\u00b2 = 4\u03c0r\u00b2', 11.5, c52.teal, 'middle', '600'))
  return mech5BSvg(740, 436, 'The sphere generation: a semicircle of radius 75 millimetres revolved about its diameter re-derives the volume formula from the area centroid and the surface formula from the arc centroid', b.join(''))
}
/* the half-disc fill used by F4 (path with a straight close along the diameter) */
const mech5BPathHalf = (cx: number, cy: number, R: number): string =>
  `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="${c52.panel}" fill-opacity="0.55" stroke="none"/>`

/* F5 — the machine part split (W5: cylinder r = 30 h = 80 + cone nozzle r = 30 h = 45) */
const mech5BF5 = (): string => {
  const b: string[] = []
  const s = 2.0
  const ax = 200, yT = 104
  const rw = 30 * s /* 60 px */, hc = 80 * s /* 160 px */, hn = 45 * s /* 90 px */
  const yM = yT + hc /* the split line */, yB = yM + hn
  /* the swept silhouette (dashed mirror) and the half-profile (filled) */
  b.push(mech5BPoly(`${ax},${yT} ${ax - rw},${yT} ${ax - rw},${yM} ${ax},${yB}`, 'none', c52.faint, 1.3, '5 4'))
  b.push(mech5BRect(ax, yT, rw, hc, c52.panel, c52.ink, 2))
  b.push(mech5BPoly(`${ax + rw},${yM} ${ax},${yB} ${ax},${yM}`, c52.panel, c52.ink, 2))
  /* the axis and the split line between the two Pappus jobs */
  b.push(mech5BLine(ax, 70, ax, 408, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax - rw, yM, ax + rw, yM, c52.mid, 1.3, '4 4'))
  /* the two centroids: rectangle at r/2 = 15, nozzle triangle at r/3 = 10 */
  const g1 = ax + 15 * s, g2 = ax + 10 * s
  b.push(mech5BDot(g1, yT + hc / 2, c52.amber, 4.5))
  b.push(mech5BDot(g2, yB - hn / 3, c52.orange, 4.5))
  b.push(mech5BArrow(ax + 4, yT + 24, g1 - 5, yT + hc / 2 - 4, c52.amber, 1.8))
  b.push(mech5BArrow(ax + 4, yM + 40, g2 - 5, yB - hn / 3 - 4, c52.orange, 1.8))
  b.push(mech5BTxt(g1 + 12, yT + 20, '\u0233 = r/2 = 15', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BTxt(g2 + 12, yM + 26, '\u0233 = r/3 = 10', 11.5, c52.orange, 'start', '700'))
  /* badges carry the split bookkeeping */
  b.push(mech5BBadge(430, 128, '1', c52.amber))
  b.push(mech5BTxt(452, 124, 'cylinder: A = 80\u00d730/2 = 1200, V = 2\u03c0\u00b715\u00b71200', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(452, 142, '= 226194.671058 mm\u00b3', 11.5, c52.ink, 'start', '700'))
  b.push(mech5BBadge(430, 184, '2', c52.orange))
  b.push(mech5BTxt(452, 180, 'nozzle: A = 45\u00d730/2 = 675, V = 2\u03c0\u00b710\u00b7675', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(452, 198, '= 42411.500823 mm\u00b3', 11.5, c52.orange, 'start', '700'))
  b.push(mech5BPill(540, 238, 'total 268606.171881 mm\u00b3', c52.teal, 10.5))
  b.push(mech5BTxt(370, 62, 'the composite register: Pappus per part, then sum', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(370, 434, 'check: \u03c0r\u00b2h + (1/3)\u03c0r\u00b2h_noz = 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3', 11.5, c52.mid, 'middle'))
  return mech5BSvg(740, 456, 'The machine part split: a cylinder of radius 30 and height 80 plus a cone nozzle of radius 30 and height 45, each revolved by Pappus separately and summed to 268606.171881 cubic millimetres', b.join(''))
}

/* F6 — the hemisphere shell (W6: quarter arc r = 120, pole to equator) */
const mech5BF6 = (): string => {
  const b: string[] = []
  const s = 0.85, r = 120
  const ax = 210, cy = 310, R = r * s /* 102 px */
  /* the axis, the equator line, the generating quarter arc, the ghost twin */
  b.push(mech5BLine(ax, 96, ax, 372, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax, cy, ax + R, cy, c52.mid, 1.4, '5 4'))
  b.push(mech5BArc(ax, cy, R, Math.PI / 2, 0, c52.teal, 3.2))
  b.push(mech5BArc(ax, cy, R, 0, -Math.PI / 2, c52.faint, 1.3, '5 4'))
  /* the arc centroid: (2r/pi, 2r/pi) from the circle centre = 76.394373 mm from the axis */
  const g = (2 * r / Math.PI) * s /* 64.94 px */
  b.push(mech5BDot(ax + g, cy - g, c52.amber, 4.5))
  b.push(mech5BArrow(ax + 4, cy - 34, ax + g - 6, cy - g + 2, c52.amber, 1.8))
  b.push(mech5BTxt(ax + 18, cy - 56, '\u0233 = 2r/\u03c0 = 76.394373', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BArrow(ax - 26, cy - 74, ax - 10, cy - 92, c52.orange, 1.8))
  b.push(mech5BTxt(ax - 34, cy - 98, 'revolve the arc pole-to-equator', 11, c52.orange, 'end'))
  b.push(mech5BTxt(430, 130, 'L = \u03c0r/2 = 188.495559 mm', 11.5, c52.teal, 'start', '700'))
  b.push(mech5BTxt(430, 152, 'A = 2\u03c0\u00b7\u0233\u00b7L', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(430, 172, '= 90477.868423 mm\u00b2', 12, c52.ink, 'start', '700'))
  b.push(mech5BTxt(430, 194, '= 2\u03c0\u00b7120\u00b2 exactly', 11.5, c52.teal, 'start', '600'))
  b.push(mech5BTxt(370, 430, 'the pressure-vessel head: a surface priced from one arc and one centroid', 11.5, c52.mid, 'middle'))
  return mech5BSvg(740, 452, 'The hemisphere shell generation: a quarter arc of radius 120 millimetres revolved from pole to equator sweeps 90477.868423 square millimetres, exactly 2 pi r squared', b.join(''))
}

/* ---- exercise solution figures (the two riding ones) ---- */

/* ExRim — E7's revolved-triangle flywheel rim (radial leg 25, axial leg 80, corner on the axis) */
const mech5BExRim = (): string => {
  const b: string[] = []
  const s = 1.6
  const ax = 170, cy = 268
  const W = 25 * s /* 40 px */, H = 80 * s /* 128 px */
  /* the swept rim silhouette (dashed mirror) and the generating triangle (filled) */
  b.push(mech5BPoly(`${ax},${cy} ${ax - W},${cy} ${ax},${cy - H}`, 'none', c52.faint, 1.3, '5 4'))
  b.push(mech5BPoly(`${ax},${cy} ${ax + W},${cy} ${ax},${cy - H}`, c52.panel, c52.ink, 2))
  b.push(mech5BLine(ax, 92, ax, 360, c52.tealInk, 2, '7 5'))
  /* the centroid at (r/3, h/3) from the corner on the axis: 25/3 = 8.333333 mm from the axis */
  const gx = ax + (25 / 3) * s, gy = cy - (80 / 3) * s
  b.push(mech5BDot(gx, gy, c52.amber, 4.5))
  b.push(mech5BArrow(ax + 4, gy - 26, gx - 5, gy - 4, c52.amber, 1.8))
  b.push(mech5BTxt(ax + 14, gy - 42, '\u0233 = 25/3 = 8.333333', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BTxt(ax + W / 2 + 14, cy + 22, 'radial 25', 11.5, c52.teal, 'middle', '700'))
  b.push(mech5BTxt(ax - 12, cy - H / 2, 'axial 80', 11.5, c52.tealInk, 'end', '700'))
  b.push(mech5BTxt(320, 66, 'the E7 rim: one triangle, one centroid, one ring of metal', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(320, 396, 'A = 80\u00d725/2 = 1000 mm\u00b2, V = 2\u03c0\u00b7(25/3)\u00b71000 = 52359.877560 mm\u00b3', 12, c52.ink, 'middle', '600'))
  return mech5BSvg(640, 420, 'The E7 flywheel rim solution: a right triangle with radial leg 25 and axial leg 80 millimetres revolved about its corner axis, volume 52359.877560 cubic millimetres', b.join(''))
}

/* ExTank — E11's cone-nozzle tank (cylinder r = 50 h = 100 + cone bottom r = 50 h = 40) */
const mech5BExTank = (): string => {
  const b: string[] = []
  const s = 1.5
  const ax = 150, yT = 108
  const rw = 50 * s /* 75 px */, hc = 100 * s /* 150 px */, hn = 40 * s /* 60 px */
  const yM = yT + hc, yB = yM + hn
  b.push(mech5BPoly(`${ax},${yT} ${ax - rw},${yT} ${ax - rw},${yM} ${ax},${yB}`, 'none', c52.faint, 1.3, '5 4'))
  b.push(mech5BRect(ax, yT, rw, hc, c52.panel, c52.ink, 2))
  b.push(mech5BPoly(`${ax + rw},${yM} ${ax},${yB} ${ax},${yM}`, c52.panel, c52.ink, 2))
  b.push(mech5BLine(ax, 74, ax, 400, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax - rw, yM, ax + rw, yM, c52.mid, 1.3, '4 4'))
  /* the two centroids: rectangle at R/2 = 25, cone triangle at r/3 = 50/3 = 16.666667 */
  const g1 = ax + 25 * s, g2 = ax + (50 / 3) * s
  b.push(mech5BDot(g1, yT + hc / 2, c52.amber, 4.5))
  b.push(mech5BDot(g2, yM + hn / 3, c52.orange, 4.5))
  b.push(mech5BArrow(ax + 4, yT + 30, g1 - 5, yT + hc / 2 - 4, c52.amber, 1.8))
  b.push(mech5BArrow(ax + 4, yM + 34, g2 - 5, yM + hn / 3 - 4, c52.orange, 1.8))
  b.push(mech5BTxt(g1 + 12, yT + 24, '\u0233 = 25', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BTxt(g2 + 12, yM + 22, '\u0233 = 50/3 = 16.666667', 11.5, c52.orange, 'start', '700'))
  b.push(mech5BBadge(400, 150, '1', c52.amber))
  b.push(mech5BTxt(422, 146, 'shell: A = 100\u00d750 = 5000, V = 2\u03c0\u00b725\u00b75000', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(422, 164, '= 785398.163397 mm\u00b3', 11.5, c52.ink, 'start', '700'))
  b.push(mech5BBadge(400, 210, '2', c52.orange))
  b.push(mech5BTxt(422, 206, 'cone: A = 40\u00d750/2 = 1000, V = 2\u03c0\u00b7(50/3)\u00b71000', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(422, 224, '= 104719.755120 mm\u00b3', 11.5, c52.orange, 'start', '700'))
  b.push(mech5BPill(510, 262, 'tank 890117.918517 mm\u00b3', c52.teal, 10.5))
  b.push(mech5BTxt(320, 64, 'the E11 tank: shell plus cone bottom, each by its own centroid', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(320, 430, 'classic check: \u03c0\u00b750\u00b2\u00b7100 + (1/3)\u03c0\u00b750\u00b2\u00b740 = 890117.918517 mm\u00b3 \u2713', 11.5, c52.mid, 'middle'))
  return mech5BSvg(640, 452, 'The E11 cone-nozzle tank solution: a cylindrical shell of radius 50 and height 100 over a cone bottom of radius 50 and depth 40, total volume 890117.918517 cubic millimetres', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks: Block[] = [
  { kind: 'para', text: 'Chapter 5 so far has treated the centroid as a statics bookkeeping device: a weighted average that locates where a distributed load acts. This lesson reveals the centroid\u2019s second, theatrical life. Revolve a plane curve about an axis and it sweeps a surface; revolve a plane area and it sweeps a solid. The two theorems of Pappus-Guldinus say you never need to integrate to know how MUCH surface or how MUCH volume: multiply the generating measure by one number — the length of the circular path $2\\pi \\bar{y}$ traced by its centroid. That is the entire machinery: two formulas, one geometric meaning for $\\bar{y}$, and one honest restriction on the axis.' },
  { kind: 'para', text: 'The plan runs from the statements to the showcase. First the two theorems themselves, with the no-cutting law stated the way working engineers state it: the axis must not cross the generating curve or area, and when it does, the THEOREM fails — not the geometry. Then the torus, the one solid whose centroid distance is a design dimension you choose, and the cone and the sphere, where Pappus re-derives the classic formulas $(1/3)\\pi r^2 h$, $(4/3)\\pi r^3$ and $4\\pi r^2$ from centroids alone. Then the composite machine part, where Pappus is applied part by part and summed — the register arithmetic of the whole chapter in one drawing. The finish is judgement: when Pappus beats integration, when it merely ties it, and how examiners price the difference.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston treat surfaces and volumes of revolution as the natural payoff of centroids (chapter 5, the theorem of Pappus-Guldinus); Hibbeler prices the same material in his centroid chapter\u2019s back half. The typical questions: find the volume of a torus or a machine part by the theorem of Pappus; find the surface area of a vessel generated by revolving a curve; locate the centroid the other way round — given the volume, find the centroid distance. Every one is one multiplication after the centroid table of section 5.1: the theorems are centroids\u2019 best customers.' },
  { kind: 'figure', caption: 'The two theorems on one demo — a quarter circle of radius 100: the arc sweeps A = 62831.853072 mm\u00b2, the area sweeps V = 2094395.102393 mm\u00b3, each by one centroid path', svg: mech5BF1() },
]

/* ================= SECTION 1 — the two theorems ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The two theorems of Pappus-Guldinus' },
  { kind: 'para', text: 'State them clean, because every exam question in this lesson is one of these two sentences wearing a costume. THEOREM 1 (surface): the area of a surface of revolution generated by revolving a plane curve of length $L$ about a non-cutting axis equals the curve length times the path of its centroid, $A = 2\\pi \\bar{y} L$, where $\\bar{y}$ is the distance from the generating curve\u2019s centroid to the AXIS OF REVOLUTION. THEOREM 2 (volume): the volume of a body of revolution generated by revolving a plane area $A$ about a non-cutting axis equals the area times its centroid\u2019s path, $V = 2\\pi \\bar{y} A$, with $\\bar{y}$ now measured to the generating AREA\u2019s centroid. In both theorems the centroid travels one full revolution, so the multiplier $2\\pi \\bar{y}$ is literally the circumference of the circle its centroid sweeps — the theorems are \u201cmeasure times centroid travel.\u201d' },
  { kind: 'para', text: 'One subscript discipline keeps the two theorems from colliding in your head: T1 consumes the CURVE\u2019s centroid (the arc centroid, $2r/\\pi$ for a circular arc), T2 consumes the AREA\u2019s centroid ($4r/3\\pi$ for a semicircle), and these are DIFFERENT points of the same drawing. The semicircle of radius 75 in section 3 makes the pair vivid: its area centroid rides at 31.830989 mm from the diameter while its arc centroid rides at 47.746483 mm — one semicircle, two centroids, two different classic formulas at the end. Write $\\bar{y}_{area}$ and $\\bar{y}_{arc}$ on your rough work whenever a figure offers both; the classic exam slip is feeding one where the other is owed.' },
  { kind: 'derivation', title: 'T2 read off a ring-sum, proved', statement: 'Show that the volume swept by revolving a plane area A about a non-cutting axis is V = 2\u03c0\u0233A, with \u0233 the centroid distance.', steps: [
    { label: 'Slice the area into elements', explanation: 'Cut the generating area into tiny elements dA, each sitting at its own distance y from the axis of revolution.' },
    { label: 'Price one element\u2019s sweep', explanation: 'Revolving one element sweeps a thin circular ring of volume dV = 2\u03c0y dA — circumference times cross-section, exact as dA shrinks.' },
    { label: 'Sum the rings', explanation: 'V = \u222e 2\u03c0y dA over the whole area; the 2\u03c0 is a constant and comes out of the integral.' },
    { label: 'Recognize the first moment', explanation: 'What remains, \u222e y dA, is the DEFINITION of \u0233A: the first moment of the area about the axis. So V = 2\u03c0 \u00b7 \u0233A.' },
  ], result: 'V = 2\u03c0\u0233A — the volume theorem is the first moment of the generating area wearing a circle. The surface theorem T1 falls out the same way with curve elements dL sweeping rings dA = 2\u03c0y dL.' },
  { kind: 'para', text: 'The restriction rides with the statements and deserves its own sentence now, because sections 2 to 5 never violate it: the axis must NOT cut the generating curve or area. The proof shows why — a piece of the area sitting ON the far side of the axis sweeps with a NEGATIVE y, and the ring-sum silently adds a negative volume to a positive one, arriving at a number that is neither the swept volume nor anything geometric. When the axis cuts the generator, the theorem fails, not the geometry: the solid exists, your one-multiplication shortcut does not. Touching is allowed, though — a bowl generated by a quarter-circle with its corner ON the axis (section 4) is the standard legal case, because the offending element has y = 0, not a wrong sign.' },
  { kind: 'formula', name: 'T1 — the surface theorem', latex: 'A = 2 \\pi \\bar{y} L', note: 'a plane curve of length L, revolved once about a non-cutting axis; \u0233 is the ARC centroid\u2019s distance from the axis.' },
  { kind: 'formula', name: 'T2 — the volume theorem', latex: 'V = 2 \\pi \\bar{y} A', note: 'a plane area A, revolved once; \u0233 is the AREA centroid\u2019s distance. 2\u03c0\u0233 is the path the centroid travels.' },
]

/* ================= SECTION 2 — the torus ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The torus: the theorem\u2019s home ground' },
  { kind: 'para', text: 'The torus — the doughnut, the O-ring, the tire — is the shape the theorems were born for, because its generating curve is a FULL circle whose centroid sits at a distance you choose with the design. Take the register\u2019s torus: a circle of radius r = 50 revolved about an axis R = 120 from its centre. The generating circle has area A_gen = \u03c0r\u00b2 = 7853.981634 mm\u00b2 and length L_gen = 2\u03c0r = 314.159265 mm, and its centroid rides at exactly \u0233 = R = 120 from the axis — no centroid table needed, the answer is a design dimension. Both theorems then collapse to single multiplications: the volume is V = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3 and the surface is A = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2.' },
  { kind: 'para', text: 'The cross-check is the pleasure of the example. The torus has classic closed forms — V = 2\u03c0\u00b2Rr\u00b2 and A = 4\u03c0\u00b2Rr — derived by integration or by ancient argument, and the engine confirms both against the Pappus numbers to the last digit: 2\u03c0\u00b2\u00b7120\u00b750\u00b2 = 5921762.639635 mm\u00b3 and 4\u03c0\u00b2\u00b7120\u00b750 = 236870.505585 mm\u00b2. Nothing was integrated; the centroid table plus two multiplications reached the same truth. And the axis never came close to the circle: the nearest point of the generating circle sits at R \u2212 r = 70 mm from the axis, comfortably clear — the no-cutting law is satisfied by 70 mm of daylight, which is exactly the kind of check an examiner wants to see stated, not assumed.' },
  { kind: 'example', title: 'The torus, end to end', steps: [
    'Generating circle: A_gen = \u03c0\u00b750\u00b2 = 7853.981634 mm\u00b2, L_gen = 2\u03c0\u00b750 = 314.159265 mm.',
    'Centroid distance: the circle\u2019s centroid is its centre, so \u0233 = R = 120 mm — a design dimension, not a lookup.',
    'No-cutting check: the circle\u2019s nearest approach to the axis is R \u2212 r = 70 mm > 0 — the axis never cuts the generator.',
    'Volume by T2: V = 2\u03c0\u00b7\u0233\u00b7A_gen = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3.',
    'Surface by T1: A = 2\u03c0\u00b7\u0233\u00b7L_gen = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2.',
    'Cross-check: the closed forms 2\u03c0\u00b2Rr\u00b2 and 4\u03c0\u00b2Rr reproduce both numbers digit for digit.',
  ], answer: 'V = 5921762.639635 mm\u00b3, A = 236870.505585 mm\u00b2 — both theorems at one multiplication each' },
  { kind: 'figure', caption: 'The torus generation — the circle r = 50 rides with its centre at \u0233 = R = 120 from the axis; V = 5921762.639635 mm\u00b3 and A = 236870.505585 mm\u00b2 fall out of two multiplications', svg: mech5BF2() },
  { kind: 'para', text: 'Notice what the torus teaches about the 2\u03c0\u0233 multiplier: it is the path length 2\u03c0R = 753.982237 mm that the circle\u2019s centre travels, and for a FULL circle generator every point of the curve is equally far from the axis, so centroid bookkeeping vanishes entirely. That is why O-ring catalogues can list seal volumes as formulas in R and r rather than integrals: for the ring family, the theorem of Pappus IS the catalogue. The same full-circle generator also makes the torus the cleanest place to SEE the theorem fail — slide the axis inward until it crosses the circle (R < r) and the ring-sum starts cancelling positive against negative swept volume; the doughnut\u2019s self-intersecting geometry still exists, but the one-line theorem no longer prices it.' },
]

/* ================= SECTION 3 — the cone and the sphere ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The cone and the sphere: Pappus re-derives the classics' },
  { kind: 'para', text: 'The cone is the theorem\u2019s most satisfying special case, because everyone already knows its answer. Generate a cone by revolving a right triangle about its axis-leg — the register\u2019s triangle has axis-leg 120 and radius-leg 90. The triangle\u2019s area is A = 120\u00d790/2 = 5400 mm\u00b2, and the centroid table of section 5.1 puts a right triangle\u2019s centroid r/3 of the way along its radius-leg: \u0233 = 90/3 = 30 mm from the axis. T2 then gives V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 — and the classic formula (1/3)\u03c0r\u00b2h = (1/3)\u03c0\u00b790\u00b2\u00b7120 gives the same number EXACTLY, because algebraically they are the same statement: 2\u03c0\u00b7(r/3)\u00b7(rh/2) = \u03c0r\u00b2h/3. The classic cone formula is Pappus with the centroid already substituted.' },
  { kind: 'derivation', title: 'The cone formula as a Pappus special case', statement: 'Show that revolving a right triangle (radius leg r, axis leg h) about its axis-leg gives V = (1/3)\u03c0r\u00b2h by the theorem of Pappus.', steps: [
    { label: 'The generating area', explanation: 'A = rh/2 — the triangle\u2019s own area, legs r (radial) and h (axial).' },
    { label: 'The centroid distance', explanation: 'A right triangle\u2019s centroid rides r/3 from its corner leg, so \u0233 = r/3 from the axis of revolution.' },
    { label: 'Apply T2', explanation: 'V = 2\u03c0\u0233A = 2\u03c0(r/3)(rh/2) = \u03c0r\u00b2h/3.' },
    { label: 'Compare with the classic', explanation: '(1/3)\u03c0r\u00b2h — identical. For the register\u2019s numbers: V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 on both routes.' },
  ], result: 'The cone formula IS the theorem of Pappus with \u0233 = r/3 substituted — the centroid table and the volume formula are one identity in two clothes.' },
  { kind: 'figure', caption: 'The cone generation — the right triangle (axis-leg 120, radius-leg 90) with its centroid at \u0233 = r/3 = 30: V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3, the classic (1/3)\u03c0r\u00b2h exactly', svg: mech5BF3() },
  { kind: 'para', text: 'The sphere is Pappus\u2019s showcase act: ONE semicircle revolved about its diameter re-derives the two most famous formulas in geometry, and it needs two different centroids to do it. Take the register\u2019s semicircle, radius r = 75, flat side (the diameter) on the axis. The generating AREA is \u03c0r\u00b2/2 = 8835.729338 mm\u00b2 with its centroid at 4r/3\u03c0 = 31.830989 mm from the axis; T2 gives V = 2\u03c0\u00b731.830989\u00b78835.729338 = 1767145.867644 mm\u00b3, and (4/3)\u03c0r\u00b3 = (4/3)\u03c0\u00b775\u00b3 matches digit for digit. The generating ARC is \u03c0r = 235.619449 mm long with its centroid at 2r/\u03c0 = 47.746483 mm; T1 gives A = 2\u03c0\u00b747.746483\u00b7235.619449 = 70685.834706 mm\u00b2, and 4\u03c0r\u00b2 matches. Volume from the area centroid, surface from the arc centroid — the theorems did not merely compute, they EXPLAINED where the classic formulas come from.' },
  { kind: 'figure', caption: 'The sphere pair — one semicircle of radius 75: the area centroid 4r/3\u03c0 = 31.830989 drives V = 1767145.867644 mm\u00b3; the arc centroid 2r/\u03c0 = 47.746483 drives A = 70685.834706 mm\u00b2', svg: mech5BF4() },
  { kind: 'para', text: 'A word about legality, because the sphere\u2019s axis looks suspicious: the diameter axis lies along the flat edge of the semicircle, TOUCHING it but not crossing it. The no-cutting law forbids the axis passing through the generator\u2019s interior; elements on the boundary contribute y = 0 to the ring-sum, which is harmless. The semicircle\u2019s interior sits entirely on one side, every y \u2265 0, and both theorems hold in full. This touching case is not a loophole — it is the standard configuration of the whole family: the bowl of section 4 puts its quarter-circle\u2019s corner on the axis the same way. What is NOT allowed is the axis entering and exiting the generator\u2019s interior, and the engine\u2019s honesty note stands: when a problem does that, the theorem fails, not the geometry.' },
]

/* ================= SECTION 4 — the bowl and the shell ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'The bowl and the shell: the touching-axis family' },
  { kind: 'para', text: 'Revolve a quarter-CIRCLE area about its flat edge, corner on the axis, and you sweep a hemispherical bowl — the deepest of the touching-axis shapes. The register\u2019s bowl has radius r = 40: the generating area is \u03c0r\u00b2/4 = 1256.637061 mm\u00b2 with its centroid at 4r/3\u03c0 = 16.976527 mm from the axis. T2 then prices the bowl\u2019s capacity in one multiplication: V = 2\u03c0\u00b716.976527\u00b71256.637061 = 134041.286553 mm\u00b3, which is exactly 2\u03c0r\u00b3/3 = 2\u03c0\u00b740\u00b3/3. Read the algebra once and you own the family: 2\u03c0\u00b7(4r/3\u03c0)\u00b7(\u03c0r\u00b2/4) = 2\u03c0r\u00b3/3 for EVERY radius — the quarter-disc\u2019s centroid is the entire content of the bowl formula.' },
  { kind: 'para', text: 'The shell companion is the same trick one dimension down. A hemispherical SHELL — the pressure-vessel head, the Dome of the louvre window, the contact lens — is swept not by an area but by a quarter-ARC run from the pole to the equator. For the register\u2019s shell, radius r = 120: the arc length is L = \u03c0r/2 = 188.495559 mm and the quarter-arc\u2019s centroid sits at 2r/\u03c0 = 76.394373 mm from the axis. T1 gives A = 2\u03c0\u00b776.394373\u00b7188.495559 = 90477.868423 mm\u00b2 = 2\u03c0\u00b7120\u00b2 exactly. Notice the pattern the family shares with the sphere: surface from the ARC centroid, volume from the AREA centroid, both centroids tabulated in section 5.1, and both formulas collapsing to classic closed forms — here 2\u03c0r\u00b2 for the dome\u2019s skin and 2\u03c0r\u00b3/3 for the bowl\u2019s belly.' },
  { kind: 'figure', caption: 'The hemisphere shell — the quarter arc r = 120 (L = 188.495559 mm, centroid at 2r/\u03c0 = 76.394373 mm) swept pole-to-equator: A = 90477.868423 mm\u00b2 = 2\u03c0\u00b7120\u00b2', svg: mech5BF6() },
  { kind: 'para', text: 'The engineering payoff is that real vessels are built from exactly these primitives. A dished tank head is a spherical cap (the shell theorem\u2019s quarter-arc); its capacity is the bowl theorem\u2019s quarter-area; a straight cylindrical barrel between two heads is a rectangle revolved; a conical hopper underneath is the triangle theorem of section 3. No integrals appear anywhere in the bill of materials — just the centroid table of section 5.1 and the two multiplications. When a catalogue quotes a 120 mm-radius dome head as needing 90477.868423 mm\u00b2 of sheet, it is quoting T1 with \u0233 = 2r/\u03c0; the theorem is not a classroom curiosity, it is how the sizing was done in the first place.' },
]

/* ================= SECTION 5 — the composite machine part ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'The composite machine part: Pappus per part, summed' },
  { kind: 'para', text: 'Composite bodies of revolution are where the theorems earn their keep, and the discipline is exactly the composite-centroid discipline of section 5.1 carried one dimension up: split the generating profile into primitives, run T2 on EACH primitive with its own centroid, sum the volumes. The register\u2019s machine part is a cylinder of radius r = 30, height h = 80, with a conical nozzle of radius r = 30, height h = 45 hanging below. The cylinder\u2019s generating rectangle is 80\u00d730 = 2400 mm\u00b2 with centroid at r/2 = 15 mm from the axis, so V_cyl = 2\u03c0\u00b715\u00b72400 = 226194.671058 mm\u00b3. The nozzle\u2019s generating triangle is 45\u00d730/2 = 675 mm\u00b2 with centroid at r/3 = 10 mm, so V_noz = 2\u03c0\u00b710\u00b7675 = 42411.500823 mm\u00b3. The register total: 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3.' },
  { kind: 'example', title: 'The machine part, end to end', steps: [
    'Split the generating profile at the shoulder: rectangle (80 tall, 30 radial) for the barrel, triangle (45 tall, 30 radial) for the nozzle.',
    'Barrel: the generating rectangle is 80 tall by 30 radial, A = 80\u00d730 = 2400 mm\u00b2, centroid at r/2 = 15 mm \u21d2 V = 2\u03c0\u00b715\u00b72400 = 226194.671058 mm\u00b3.',
    'Nozzle: A = 45\u00d730/2 = 675 mm\u00b2, centroid at r/3 = 10 mm \u21d2 V = 2\u03c0\u00b710\u00b7675 = 42411.500823 mm\u00b3.',
    'Sum: V = 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3.',
    'Classic check: \u03c0\u00b730\u00b2\u00b780 + (1/3)\u03c0\u00b730\u00b2\u00b745 reproduces the same total \u2014 Pappus per part IS the classic formula per part.',
  ], answer: 'V = 268606.171881 mm\u00b3 (226194.671058 + 42411.500823)' },
  { kind: 'figure', caption: 'The machine part split — the barrel\u2019s rectangle (centroid at r/2 = 15) and the nozzle\u2019s triangle (centroid at r/3 = 10) price separately: 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3', svg: mech5BF5() },
  { kind: 'para', text: 'Two disciplines make the composite route safe. First, split the profile so every primitive sits ENTIRELY on one side of the axis with a known centroid — the shoulder line between barrel and nozzle does that here, and each part\u2019s \u0233 comes straight from the triangle and rectangle rows of the centroid table. Second, verify against the classics when the primitives are classics: the barrel and the nozzle both have closed forms (\u03c0r\u00b2h and (1/3)\u03c0r\u00b2h), and the engine checks the Pappus arithmetic against them before any prose is allowed to quote the total. For primitives WITHOUT closed forms — a fillet profile, a cam flank, a crown of arbitrary curve — Pappus stops being a cross-check and becomes the only practical route, which is precisely its historical job.' },
  { kind: 'para', text: 'The honest counter-read: when does Pappus beat direct integration, and when does it merely tie? It ties on every primitive whose classic formula was itself derived by integration — the cone, the sphere, the bowl — because the two routes are the same integral regrouped. It WINS when the generating area is a composite of table shapes whose centroid you can write down instantly: three table rows and two multiplications against a page of setting-up integrals. It LOSES when the centroid is harder than the volume — for a generating area whose centroid needs its own numerical integration, T2 has merely moved the integral, not removed it. The judgement is a centroid-table judgement: know your table, and the theorem turns every revolved assembly into arithmetic.' },
]

/* ================= SECTION 6 — the no-cutting law and the judgement ================= */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'The no-cutting law, the failure mode, and the judgement' },
  { kind: 'para', text: 'The restriction deserves its own section because it is the theorem\u2019s only sharp edge. Restated with the engine\u2019s honesty: the axis of revolution must not CROSS the generating curve or area. The mechanism of failure is visible in the ring-sum proof — an element at distance y sweeps a ring of volume 2\u03c0y dA with the SIGN of y, so elements on the far side of the axis contribute negative rings. When the axis cuts the generator, the one-multiplication answer mixes positive and negative swept volume and returns a number with no geometric meaning: the theorem fails, NOT the geometry — the revolved solid exists exactly as drawn, and a proper integration (or a split of the area into non-cutting pieces, each priced separately) still recovers its volume. The repair is always the same move: cut the generator so each piece lies on one side, apply T2 to each, add.' },
  { kind: 'para', text: 'Touching is legal and worth distinguishing from crossing, because the classic shapes live on the boundary. The bowl\u2019s quarter-circle has its corner ON the axis; the sphere\u2019s semicircle has its whole diameter ON the axis; the machine part\u2019s barrel has its rectangle\u2019s inner edge ON the axis. In every legal touching case the offending elements have y = 0 — they sweep rings of zero volume and zero surface — so the ring-sum stays a sum of non-negative terms and the theorems hold verbatim. The examiner\u2019s favourite trap is a figure where the axis just GRAZES a fillet or passes through a hole: a through-hole is fine (each piece of an annular generator is on one side, and the hole is simply absent area), but a generator that loops AROUND the axis and crosses it — a spiral, an S-curve straddling the axis — is where the one-line theorem dies and the split-and-sum repair begins.' },
  { kind: 'para', text: 'The judgement checklist, then, is short enough for an exam margin. Identify the generator and its measure: curve for T1, area for T2 — the wrong measure with the right centroid is the most common silent error. Fetch the centroid from the table (arc 2r/\u03c0, semicircle area 4r/3\u03c0, quarter-area 4r/3\u03c0 from the corner legs, triangle r/3, rectangle midway) and check the axis does not cross the generator. Multiply: measure times 2\u03c0\u0233. Cross-check against a classic formula when one exists, and state the no-cutting check in one clause — \u201cnearest approach R \u2212 r = 70 mm > 0\u201d — because that clause is what separates a Pappus solution from a lucky one. And remember the kinematic reading that makes the formulas stick: 2\u03c0\u0233 is a genuine DISTANCE the centroid travels, the same centroid-path idea that returns in chapter 7\u2019s virtual-work and vibration chapters as $\\int y\\,dm$ bookkeeping.' },
  { kind: 'callout', tone: 'warn', title: 'The traps, priced', text: 'Feeding the ARC centroid into T2 (or the AREA centroid into T1) — the two differ by a factor 4r/3\u03c0 versus 2r/\u03c0 on the same semicircle, and the answer lands silently wrong. Half-revolution problems: the theorems price ONE full revolution; a three-quarter turn sweeps 3/4 of the answer, never 3/4 of the centroid path. Using the shape\u2019s own centre instead of the generating centroid (the torus forgives you, nothing else does). And the axis-cutting trap: a beautiful one-multiplication number for a generator the axis crosses is WRONG by construction — split the area and sum the pieces.' },
]

/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'surface of revolution', def: 'the surface swept when a plane curve is revolved once about an axis that does not cut it; priced by T1, A = 2\u03c0\u0233L.' },
    { term: 'body of revolution', def: 'the solid swept when a plane area is revolved once about a non-cutting axis; priced by T2, V = 2\u03c0\u0233A.' },
    { term: 'generating curve', def: 'the plane curve doing the sweeping for T1; its length L and its ARC centroid feed the theorem.' },
    { term: 'generating area', def: 'the plane area doing the sweeping for T2; its area A and its AREA centroid feed the theorem — a different centroid from the arc\u2019s.' },
    { term: 'axis of revolution', def: 'the line the generator turns about; \u0233 is measured from it, and it must not cross the generator (touching is legal).' },
    { term: 'theorem of Pappus (surface)', def: 'A = 2\u03c0\u0233L \u2014 curve length times the circumference of its centroid\u2019s path; the dome\u2019s 2\u03c0r\u00b2 and the torus\u2019s 4\u03c0\u00b2Rr are special cases.' },
    { term: 'theorem of Pappus (volume)', def: 'V = 2\u03c0\u0233A \u2014 area times its centroid\u2019s path; the cone\u2019s (1/3)\u03c0r\u00b2h and the sphere\u2019s (4/3)\u03c0r\u00b3 are special cases.' },
    { term: 'the no-cutting law', def: 'the axis must not cross the generator: far-side elements sweep with negative sign and the ring-sum cancels silently \u2014 the theorem fails, not the geometry; the repair is to split the generator into non-cutting pieces.' },
    { term: 'torus', def: 'the ring swept by a full circle of radius r centred R from the axis: V = 2\u03c0\u00b2Rr\u00b2, A = 4\u03c0\u00b2Rr, with \u0233 = R a design dimension.' },
    { term: 'centroidal path', def: 'the circumference 2\u03c0\u0233 the generating centroid travels in one revolution \u2014 the shared multiplier of both theorems, and a real distance a point on the body physically covers.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'T1 — the surface theorem', latex: 'A = 2 \\pi \\bar{y} L', note: 'curve length times its centroid\u2019s path; hemisphere shell r = 120: 90477.868423 mm\u00b2 = 2\u03c0r\u00b2.' },
  { kind: 'formula', name: 'T2 — the volume theorem', latex: 'V = 2 \\pi \\bar{y} A', note: 'area times its centroid\u2019s path; the machine part: 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3.' },
  { kind: 'formula', name: 'the torus pair', latex: 'V = 2 \\pi^2 R r^2, \\quad A = 4 \\pi^2 R r', note: 'Pappus with \u0233 = R; at R = 120, r = 50: 5921762.639635 mm\u00b3 and 236870.505585 mm\u00b2.' },
  { kind: 'formula', name: 'the sphere pair', latex: 'V = \\tfrac{4}{3} \\pi r^3, \\quad A = 4 \\pi r^2', note: 're-derived from one semicircle: area centroid 4r/3\u03c0 for V, arc centroid 2r/\u03c0 for A; at r = 75: 1767145.867644 mm\u00b3, 70685.834706 mm\u00b2.' },
  { kind: 'formula', name: 'the cone special case', latex: 'V = \\tfrac{1}{3} \\pi r^2 h', note: 'T2 with the triangle\u2019s \u0233 = r/3; at r = 90, h = 120: 1017876.019763 mm\u00b3 on both routes.' },
  { kind: 'formula', name: 'the bowl and dome', latex: 'V = \\tfrac{2}{3} \\pi r^3 \\; (\\text{quarter-area}), \\quad A = 2 \\pi r^2 \\; (\\text{quarter-arc})', note: 'the touching-axis family; bowl r = 40: 134041.286553 mm\u00b3; dome r = 120: 90477.868423 mm\u00b2.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the theorems', items: [
    { q: 'A plane area A is revolved once about a non-cutting axis. The volume swept is \u2014',
      options: [
        'A\u00b7(2\u03c0)\u00b2, because the centroid travels a full circle\u2019s worth twice over',
        'A\u00b7L, the generating area times the length of its boundary curve',
        '2\u03c0\u00b7A\u00b2, the area squared times the revolution constant',
        'V = 2\u03c0\u0233A \u2014 the area times the circumference 2\u03c0\u0233 that its centroid travels',
      ], answer: 3,
      explain: 'T2 multiplies the generating AREA by its centroid\u2019s PATH 2\u03c0\u0233, exactly what the ring-sum dV = 2\u03c0y dA delivers after factoring out 2\u03c0. Option 0 squares the revolution, option 1 smuggles T1\u2019s curve length into a volume, and option 2 squares the area itself \u2014 none of them is the first moment \u0233A the proof produces, and all three disagree with the machine-part total 268606.171881 mm\u00b3 the register checks.' },
    { q: 'The register torus (circle r = 50, axis R = 120 from its centre): the volume by T2 is \u2014',
      options: [
        '2\u03c0\u00b750\u00b77853.981634 = 616850.275068 mm\u00b3 (using r as the centroid distance)',
        '2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3',
        '4\u03c0\u00b2\u00b7120\u00b750 = 236870.505585 (that formula, with these units)',
        '\u03c0\u00b750\u00b2\u00b7120 = 942477.796077 mm\u00b3 (a plain cylinder of the same radius and length)',
      ], answer: 1,
      explain: 'For a full-circle generator the centroid is the circle\u2019s own centre, so \u0233 = R = 120 exactly \u2014 option 0 feeds the circle\u2019s radius instead of the axis distance and undercounts by the factor R/r = 2.4. Option 2 is T1\u2019s SURFACE answer wearing volume units, and option 3 prices a cylinder, ignoring that the disc is swept at radius 120, not stacked at radius 50; the cross-check 2\u03c0\u00b2Rr\u00b2 confirms 5921762.639635.' },
    { q: 'The axis of revolution passes THROUGH the interior of the generating area. What is true?',
      options: [
        'The one-line theorems fail \u2014 split the generator into non-cutting pieces and price each; the revolved solid itself still exists',
        'The theorems apply unchanged with \u0233 = 0, since the axis passes through the area',
        'The theorems apply with \u0233 replaced by the area\u2019s maximum distance from the axis',
        'The volume is undefined \u2014 a cut generator cannot sweep any solid at all',
      ], answer: 0,
      explain: 'The ring-sum prices every element at 2\u03c0y dA with the SIGN of y, so far-side elements sweep negative rings and the one-multiplication answer silently cancels positive against negative \u2014 the theorem fails, not the geometry. Option 1 would claim zero volume for the sphere itself, option 2 invents a law the proof never licensed, and option 3 is simply false: the solid is perfectly well defined, only the shortcut dies, and the split-and-sum repair recovers it.' },
    { q: 'The register cone: right triangle, axis-leg 120, radius-leg 90, revolved about its axis-leg. The centroid distance T2 needs is \u2014',
      options: [
        'h/3 = 40 mm from the axis (the axis-leg divided by three)',
        'r/2 = 45 mm from the axis (the rectangle rule)',
        'r/3 = 30 mm from the axis \u2014 and V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 matches (1/3)\u03c0\u00b790\u00b2\u00b7120 exactly',
        'the hypotenuse\u2019s midpoint, 90/\u221a2 = 63.639610 mm from the axis',
      ], answer: 2,
      explain: 'A right triangle\u2019s centroid sits r/3 along each leg from the corner, so the radial distance from the axis is 30 mm. Option 0 confuses the radial measure with the height measure (40 mm is how far up, not how far out), option 1 borrows the rectangle rule that belongs to the barrel\u2019s generator, and option 3 is a invented point \u2014 no hypotenuse-midpoint rule exists; only \u0233 = 30 makes Pappus reproduce the classic cone formula digit for digit.' },
    { q: 'The semicircle of radius 75 is revolved about its diameter. Which pairing re-derives the sphere\u2019s classic formulas?',
      options: [
        'both V and A from the AREA centroid 4r/3\u03c0 = 31.830989',
        'both V and A from the ARC centroid 2r/\u03c0 = 47.746483',
        'V from the AREA centroid 4r/3\u03c0 = 31.830989, A from the ARC centroid 2r/\u03c0 = 47.746483',
        'V from the ARC centroid and A from the AREA centroid, the reverse pairing',
      ], answer: 2,
      explain: 'T2 consumes the generating AREA\u2019s centroid and T1 consumes the generating ARC\u2019s centroid \u2014 two different points of the same semicircle. The reverse pairing of option 3 gives 2\u03c0\u00b747.746483\u00b78835.729338 = 2650718.801466 mm\u00b3 and 2\u03c0\u00b731.830989\u00b7235.619449 = 47123.889804 mm\u00b2, matching neither (4/3)\u03c0r\u00b3 = 1767145.867644 nor 4\u03c0r\u00b2 = 70685.834706; options 0 and 1 reuse one centroid for both theorems and fail the same way on one of the two formulas.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the theorems', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the O-ring torus: a circle of radius r = 25 revolved about an axis R = 90 from its centre. The volume and the surface?', solution: [
        'Sol. The ring generator makes both answers one multiplication.',
        'Now, the generating circle: A_gen = \u03c0\u00b725\u00b2 = 1963.495408 mm\u00b2 and L_gen = 2\u03c0\u00b725 = 157.079633 mm.',
        'Then, the centroid distance: the circle\u2019s centroid is its centre, so \u0233 = R = 90 — and the nearest approach 90 \u2212 25 = 65 mm > 0 clears the no-cutting law.',
        'So, V = 2\u03c0\u00b7\u0233\u00b7A_gen = 2\u03c0\u00b790\u00b71963.495408 = 1110330.495123 mm\u00b3.',
        'And A = 2\u03c0\u00b7\u0233\u00b7L_gen = 2\u03c0\u00b790\u00b7157.079633 = 88826.439610 mm\u00b2.',
        'Hence, V = 1110330.495123 mm\u00b3, A = 88826.439610 mm\u00b2 (the closed forms 2\u03c0\u00b2Rr\u00b2 and 4\u03c0\u00b2Rr agree digit for digit).',
      ], answer: 'V = 1110330.495123 mm\u00b3; A = 88826.439610 mm\u00b2' },
      { q: 'Ex2 — the cone: a right triangle with axis-leg h = 100 and radius-leg r = 60 is revolved about its axis-leg. The volume by Pappus, and the classic check?', solution: [
        'Sol. One triangle, one centroid row, one multiplication.',
        'Now, A = 100\u00d760/2 = 3000 mm\u00b2, and the triangle\u2019s centroid rides r/3 = 20 mm from the axis.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b720\u00b73000 = 376991.118431 mm\u00b3.',
        'So, the classic check: (1/3)\u03c0r\u00b2h = (1/3)\u03c0\u00b760\u00b2\u00b7100 = 376991.118431 mm\u00b3 \u2713.',
        'Hence, V = 376991.118431 mm\u00b3 \u2014 Pappus and the classic formula are the same identity with \u0233 = r/3 substituted.',
      ], answer: 'V = 376991.118431 mm\u00b3 (= (1/3)\u03c0\u00b760\u00b2\u00b7100)' },
      { q: 'Ex3 — the flywheel web: a rectangle 50 mm radial by 12 mm axial, its centroid 140 mm from the axis, revolved once. The volume?', solution: [
        'Sol. A rectangle generator prices like any area: measure times centroid path.',
        'Now, A = 50\u00d712 = 600 mm\u00b2 and \u0233 = 140 mm.',
        'Then, V = 2\u03c0\u00b7140\u00b7600 = 527787.565803 mm\u00b3.',
        'Check it as a plain ring: \u03c0(165\u00b2 \u2212 115\u00b2)\u00b712 = \u03c0\u00b714000\u00b712 = 527787.565803 mm\u00b3 \u2713.',
        'Hence, V = 527787.565803 mm\u00b3 \u2014 and the ring check is the answer to \u201cwhy must the rectangle not straddle the axis.\u201d',
      ], answer: 'V = 527787.565803 mm\u00b3' },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the bowl: a quarter-circle area of radius r = 60, corner on the axis, revolved about its flat edge. The capacity?', solution: [
        'Sol. The touching-axis family, priced from the quarter-disc\u2019s centroid row.',
        'Now, A = \u03c0r\u00b2/4 = \u03c0\u00b760\u00b2/4 = 2827.433388 mm\u00b2, and its centroid rides 4r/3\u03c0 = 25.464791 mm from the axis \u2014 the same centroid row section 5.1 pinned for the r = 60 semicircle.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b725.464791\u00b72827.433388 = 452389.342117 mm\u00b3.',
        'So, the closed form: 2\u03c0r\u00b3/3 = 2\u03c0\u00b760\u00b3/3 = 452389.342117 mm\u00b3 \u2713.',
        'Hence, V = 452389.342117 mm\u00b3 \u2014 the bowl formula IS Pappus with \u0233 = 4r/3\u03c0 substituted.',
      ], answer: 'V = 452389.342117 mm\u00b3 (= 2\u03c0\u00b760\u00b3/3)' },
      { q: 'Ex5 — the ball bearing\u2019s surface: the semicircular ARC of radius r = 45 revolved about its diameter. The surface area?', solution: [
        'Sol. T1 with the arc\u2019s own centroid \u2014 not the area\u2019s.',
        'Now, the generating arc: L = \u03c0r = \u03c0\u00b745 = 141.371669 mm, centroid at 2r/\u03c0 = 28.647890 mm from the diameter.',
        'Then, A = 2\u03c0\u00b7\u0233\u00b7L = 2\u03c0\u00b728.647890\u00b7141.371669 = 25446.900494 mm\u00b2.',
        'So, the classic check: 4\u03c0r\u00b2 = 4\u03c0\u00b745\u00b2 = 25446.900494 mm\u00b2 \u2713.',
        'Hence, A = 25446.900494 mm\u00b2 \u2014 the full sphere\u2019s skin from one arc and one table row.',
      ], answer: 'A = 25446.900494 mm\u00b2 (= 4\u03c0\u00b745\u00b2)' },
      { q: 'Ex6 — the register torus\u2019s skin: circle r = 50, axis R = 120. The surface area by T1, and the volume it would take to fill the ring?', solution: [
        'Sol. Both theorems at one centroid distance each.',
        'Now, T1: L_gen = 2\u03c0\u00b750 = 314.159265 mm with \u0233 = R = 120 gives A = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2.',
        'Then, T2: A_gen = \u03c0\u00b750\u00b2 = 7853.981634 mm\u00b2 with the same \u0233 gives V = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3.',
        'So, the cross-checks: 4\u03c0\u00b2Rr = 236870.505585 mm\u00b2 and 2\u03c0\u00b2Rr\u00b2 = 5921762.639635 mm\u00b3 \u2713 \u2713.',
        'Hence, A = 236870.505585 mm\u00b2, V = 5921762.639635 mm\u00b3 \u2014 the same \u0233 = R serves both theorems because the generator is a full circle.',
      ], answer: 'A = 236870.505585 mm\u00b2; V = 5921762.639635 mm\u00b3' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the flywheel rim: a right triangle with radial leg 25 and axial leg 80, its corner on the axis, revolved about that axis. The rim\u2019s volume?', solution: [
        'Sol. The triangle\u2019s centroid row does all the work.',
        'Now, A = 80\u00d725/2 = 1000 mm\u00b2, and the centroid rides 25/3 = 8.333333 mm from the corner axis.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b78.333333\u00b71000 = 52359.877560 mm\u00b3.',
        'So, the classic check: (1/3)\u03c0\u00b725\u00b2\u00b780 = 52359.877560 mm\u00b3 \u2713.',
        'Hence, V = 52359.877560 mm\u00b3 \u2014 one triangle generates the whole ring of rim metal.',
        'See the generation below: the filled triangle and its dashed twin are the two lobes of the swept ring.',
      ], answer: 'V = 52359.877560 mm\u00b3',
        figures: [{ caption: 'the E7 rim generation, true to scale (radial 25, axial 80, 1.6 px/mm): \u0233 = 25/3 = 8.333333, V = 52359.877560 mm\u00b3', svg: mech5BExRim() }] },
      { q: 'Ex8 — the machine part at scale: cylinder r = 40, h = 60 with a cone nozzle r = 40, h = 30 below. The volume by Pappus per part?', solution: [
        'Sol. Split at the shoulder, price each primitive, sum.',
        'Now, the barrel: rectangle A = 60\u00d740 = 2400 mm\u00b2, \u0233 = r/2 = 20 mm \u21d2 V = 2\u03c0\u00b720\u00b72400 = 301592.894745 mm\u00b3.',
        'Then, the nozzle: triangle A = 30\u00d740/2 = 600 mm\u00b2, \u0233 = r/3 = 13.333333 mm \u21d2 V = 2\u03c0\u00b713.333333\u00b7600 = 50265.482457 mm\u00b3.',
        'So, the total: 301592.894745 + 50265.482457 = 351858.377202 mm\u00b3.',
        'Check: \u03c0\u00b740\u00b2\u00b760 + (1/3)\u03c0\u00b740\u00b2\u00b730 = 351858.377202 mm\u00b3 \u2713.',
        'Hence, V = 351858.377202 mm\u00b3 \u2014 Pappus per part is the classic formula per part, summed.',
      ], answer: 'V = 351858.377202 mm\u00b3 (301592.894745 + 50265.482457)' },
      { q: 'Ex9 — the ball: the semicircle AREA of radius r = 90 revolved about its diameter. The volume?', solution: [
        'Sol. T2 with the AREA centroid row \u2014 the volume half of the sphere pair.',
        'Now, A = \u03c0r\u00b2/2 = \u03c0\u00b790\u00b2/2 = 12723.450247 mm\u00b2, centroid at 4r/3\u03c0 = 38.197186 mm from the diameter.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b738.197186\u00b712723.450247 = 3053628.059289 mm\u00b3.',
        'So, the classic check: (4/3)\u03c0r\u00b3 = (4/3)\u03c0\u00b790\u00b3 = 3053628.059289 mm\u00b3 \u2713.',
        'Hence, V = 3053628.059289 mm\u00b3 \u2014 and note the arc centroid 2r/\u03c0 = 57.295780 would have been the WRONG feed here.',
      ], answer: 'V = 3053628.059289 mm\u00b3 (= (4/3)\u03c0\u00b790\u00b3)' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex10 — the dished tank head: a quarter-circle of radius r = 75, corner on the tank axis. Price BOTH the head\u2019s skin (the quarter-arc swept) and the head\u2019s capacity (the quarter-area swept).', solution: [
        'Sol. The touching-axis family, both theorems on one quarter-circle.',
        'Now, the skin: L = \u03c0r/2 = \u03c0\u00b775/2 = 117.809725 mm, arc centroid at 2r/\u03c0 = 47.746483 mm \u21d2 A = 2\u03c0\u00b747.746483\u00b7117.809725 = 35342.917353 mm\u00b2 = 2\u03c0r\u00b2 \u2713.',
        'Then, the capacity: A_gen = \u03c0r\u00b2/4 = 4417.864669 mm\u00b2, area centroid at 4r/3\u03c0 = 31.830989 mm \u21d2 V = 2\u03c0\u00b731.830989\u00b74417.864669 = 883572.933822 mm\u00b3.',
        'So, the sanity check: the head is half a sphere of the same radius, and half of 1767145.867644 = 883572.933822 \u2713.',
        'Hence, skin 35342.917353 mm\u00b2, capacity 883572.933822 mm\u00b3 \u2014 one quarter-circle, one centroid table, two theorems.',
      ], answer: 'A = 35342.917353 mm\u00b2 (2\u03c0r\u00b2); V = 883572.933822 mm\u00b3 (2\u03c0r\u00b3/3)' },
      { q: 'Ex11 — the cone-nozzle tank: a cylindrical shell r = 50, h = 100 over a conical bottom r = 50, h = 40. The tank\u2019s working volume by Pappus per part?', solution: [
        'Sol. Shell and cone bottom, each with its own centroid.',
        'Now, the shell: rectangle A = 100\u00d750 = 5000 mm\u00b2, \u0233 = r/2 = 25 mm \u21d2 V = 2\u03c0\u00b725\u00b75000 = 785398.163397 mm\u00b3.',
        'Then, the cone: triangle A = 40\u00d750/2 = 1000 mm\u00b2, \u0233 = r/3 = 16.666667 mm \u21d2 V = 2\u03c0\u00b716.666667\u00b71000 = 104719.755120 mm\u00b3.',
        'So, the tank: 785398.163397 + 104719.755120 = 890117.918517 mm\u00b3.',
        'Check: \u03c0\u00b750\u00b2\u00b7100 + (1/3)\u03c0\u00b750\u00b2\u00b740 = 890117.918517 mm\u00b3 \u2713.',
        'Hence, V = 890117.918517 mm\u00b3 \u2014 the split line at the shoulder keeps every generator on one side of the axis.',
        'See the split below: the shoulder line separates the two Pappus jobs.',
      ], answer: 'V = 890117.918517 mm\u00b3 (785398.163397 + 104719.755120)',
        figures: [{ caption: 'the E11 tank split, true to scale (r = 50, shell h = 100, cone h = 40, 1.5 px/mm): 785398.163397 + 104719.755120 = 890117.918517 mm\u00b3', svg: mech5BExTank() }] },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex12 — the fat torus: circle r = 30, axis R = 100. Both theorems, and the exact ratio V/A \u2014 what does the ratio depend on?', solution: [
        'Sol. Both theorems, then read the ratio algebraically.',
        'Now, A_gen = \u03c0\u00b730\u00b2 = 2827.433388 mm\u00b2 and L_gen = 2\u03c0\u00b730 = 188.495559 mm, both at \u0233 = R = 100 (nearest approach 70 mm > 0 \u2713).',
        'Then, V = 2\u03c0\u00b7100\u00b72827.433388 = 1776528.792196 mm\u00b3 and A = 2\u03c0\u00b7100\u00b7188.495559 = 118435.252813 mm\u00b2.',
        'So, the ratio: V/A = (2\u03c0\u0233A_gen)/(2\u03c0\u0233L_gen) = A_gen/L_gen = \u03c0r\u00b2/2\u03c0r = r/2 = 15 exactly \u2014 the centroid distance cancels.',
        'Hence, V = 1776528.792196 mm\u00b3, A = 118435.252813 mm\u00b2, V/A = r/2 = 15 \u2014 for ANY torus the ratio is r/2, a pure generator property.',
      ], answer: 'V = 1776528.792196 mm\u00b3; A = 118435.252813 mm\u00b2; V/A = r/2 = 15' },
      { q: 'Ex13 — the capsule tank: cylinder r = 20, L = 100 with TWO hemispherical ends of r = 20. The volume by Pappus, and the classic check?', solution: [
        'Sol. Three generators: one rectangle, two quarter-area bowls.',
        'Now, the shell: A = 100\u00d720 = 2000 mm\u00b2, \u0233 = r/2 = 10 mm \u21d2 V = 2\u03c0\u00b710\u00b72000 = 125663.706144 mm\u00b3.',
        'Then, each end: quarter-area A = \u03c0\u00b720\u00b2/4 = 314.159265 mm\u00b2, \u0233 = 4r/3\u03c0 = 8.488264 mm \u21d2 V = 2\u03c0r\u00b3/3 = 2\u03c0\u00b720\u00b3/3 = 16755.160819 mm\u00b3.',
        'So, both ends: 2\u00d716755.160819 = 33510.321638 mm\u00b3, and the capsule: 125663.706144 + 33510.321638 = 159174.027782 mm\u00b3.',
        'Check: \u03c0\u00b720\u00b2\u00b7100 + (4/3)\u03c0\u00b720\u00b3 = 125663.706144 + 33510.321638 = 159174.027782 mm\u00b3 \u2713.',
        'Hence, V = 159174.027782 mm\u00b3 \u2014 the pressure-vessel classic, priced with no integral in sight.',
      ], answer: 'V = 159174.027782 mm\u00b3 (125663.706144 + 33510.321638)' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex14 — the seal design: a polymer O-ring with R = 60, r = 12 (a fat torus, aspect ratio R/r = 5). Compute V and A, verify the exact ratio V/A = r/2 = 6, and state the design law the ratio expresses.', solution: [
        'Sol. The torus pair, then the law the pair encodes.',
        'Now, A_gen = \u03c0\u00b712\u00b2 = 452.389342 mm\u00b2 and L_gen = 2\u03c0\u00b712 = 75.398224 mm, both at \u0233 = R = 60 (nearest approach 48 mm > 0 \u2713).',
        'Then, V = 2\u03c0\u00b760\u00b7452.389342 = 170546.764051 mm\u00b3 and A = 2\u03c0\u00b760\u00b775.398224 = 28424.460675 mm\u00b2.',
        'Check the closed forms: 2\u03c0\u00b2Rr\u00b2 = 2\u03c0\u00b2\u00b760\u00b7144 = 170546.764051 mm\u00b3 and 4\u03c0\u00b2Rr = 4\u03c0\u00b2\u00b760\u00b712 = 28424.460675 mm\u00b2 \u2713 \u2713.',
        'So, the ratio: V/A = 170546.764051/28424.460675 = 6.000000 = r/2 exactly \u2014 because V/A = A_gen/L_gen = \u03c0r\u00b2/(2\u03c0r) for every torus, independent of R.',
        'Hence, V = 170546.764051 mm\u00b3, A = 28424.460675 mm\u00b2, and the design law: a torus\u2019s volume-to-skin ratio is r/2 \u2014 the cross-section alone sets how much seal volume rides per unit of groove surface, which is why fatter O-rings, not longer ones, buy compression volume.',
      ], answer: 'V = 170546.764051 mm\u00b3; A = 28424.460675 mm\u00b2; V/A = r/2 = 6 exactly, independent of R' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonMech502: Lesson = {
  id: 'mech-pappus-guldinus-theorems',
  number: '5.2',
  title: 'Theorems of Pappus-Guldinus',
  concepts: [
    'surface of revolution',
    'body of revolution',
    'theorem of Pappus (volume)',
    'theorem of Pappus (surface)',
    'centroid distance',
    'torus',
    'generation axis',
  ],
  objectives: [
    'State both theorems with their honest restriction: A = 2\u03c0\u0233L for the curve swept (T1), V = 2\u03c0\u0233A for the area swept (T2), \u0233 always the generating centroid\u2019s distance from the AXIS OF REVOLUTION, and the no-cutting law with its touching exception',
    'Run the torus at one multiplication each: A_gen = 7853.981634 mm\u00b2, L_gen = 314.159265 mm at \u0233 = R = 120 give V = 5921762.639635 mm\u00b3 and A = 236870.505585 mm\u00b2, cross-checked against 2\u03c0\u00b2Rr\u00b2 and 4\u03c0\u00b2Rr',
    'Watch Pappus re-derive the classics: the cone\u2019s (1/3)\u03c0r\u00b2h = 1017876.019763 mm\u00b3 from \u0233 = r/3, the sphere\u2019s (4/3)\u03c0r\u00b3 = 1767145.867644 mm\u00b3 from 4r/3\u03c0 = 31.830989 and 4\u03c0r\u00b2 = 70685.834706 mm\u00b2 from 2r/\u03c0 = 47.746483',
    'Price the touching-axis family: the bowl 2\u03c0r\u00b3/3 = 134041.286553 mm\u00b3 at r = 40 and the hemisphere shell 2\u03c0r\u00b2 = 90477.868423 mm\u00b2 at r = 120',
    'Split composites and sum: the machine part 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3, each primitive with its own table centroid (r/2 for the rectangle, r/3 for the triangle)',
    'Judge the theorem\u2019s edge: why an axis that cuts the generator kills the shortcut but not the geometry, why V/A = r/2 for every torus, and when the centroid table beats integration',
  ],
  prerequisites: ['mech-centroids-by-composite-parts'],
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
