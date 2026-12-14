/* part-mech702 — seat 7.2 'General Plane Motion: the Velocity Construction' (ENG RUN 14).
 * Orchestrator-writes per the RUN 12/13 precedent (the swarm died empty a sixth
 * time at launch; the pointer names the fallback): staged saves, every number
 * riding the 87 GREEN pins of scripts/pin_check_mech7.py at the pinned rounding
 * exactly. Helper family mech7B (disjoint from the mech6 and mech7A families),
 * palette c72 value-identical to the DLD slate. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c72 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech7BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7BTxt = (x: number, y: number, s: string, size = 13, color = c72.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f72}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7BLine = (x1: number, y1: number, x2: number, y2: number, color = c72.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7BDot = (x: number, y: number, color = c72.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech7BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c72.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech7BArrow = (x1: number, y1: number, x2: number, y2: number, color = c72.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech7BHatch = (x1: number, y1: number, x2: number, y2: number, color = c72.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
const mech7BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c72.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech7BTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech7BTxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
const mech7BBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c72.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f72}" font-size="11.5" fill="${c72.ink}" text-anchor="middle" font-weight="700">${n}</text>`
const mech7BPill = (x: number, y: number, s: string, ring: string, ink = c72.ink, fill = c72.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f72}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
const mech7BPin = (x: number, y: number, r = 7): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c72.white}" stroke="${c72.ink}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="${y}" r="${(r / 2.4).toFixed(1)}" fill="${c72.ink}"/>`

/* F1 — the rolling wheel velocity field (W1). Scale 200 px per m: R = 0.4 m
 * → 80 px, center (400, 220), ground y = 300, contact (400, 300). Velocity
 * scale 6 px per m s⁻¹: v_c = 6 → 36 px; v_top = 12 → 72 px; the rim point
 * at β = 90° from the contact is the RIGHTMOST point (480, 220); its chord
 * from the contact is 2R·sin45° = 0.4√2 = 0.565685 m → 113.1 px, and its
 * speed ω·chord = 6√2 = 8.485281 → 50.9 px at 45° down-right (components
 * 6 m s⁻¹ each → 36 px each; the wheel spins cw for rightward rolling). */
const mech7BF1 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(120, 300, 690, 300, c72.ink, 1.8))
  b.push(mech7BHatch(140, 300, 200, 312, c72.mid, 5))
  b.push(mech7BHatch(560, 300, 620, 312, c72.mid, 5))
  b.push(mech7BCirc(400, 220, 80, 'none', c72.mid, 3))
  b.push(mech7BLine(400, 220, 400, 300, c72.sep, 1.4, '5 4'))
  b.push(mech7BDim(400, 220, 400, 300, 'R = 0.4 m', c72.sep, 10.5))
  b.push(mech7BLine(400, 220, 480, 220, c72.sep, 1.4, '4 4'))
  b.push(mech7BLine(400, 300, 480, 220, c72.orange, 1.8, '5 4'))
  b.push(mech7BTxt(428, 286, 'chord = 0.4\u221a2 = 0.565685 m', 10.5, c72.orange, 'start'))
  b.push(mech7BDot(400, 220, c72.ink, 4.5))
  b.push(mech7BTxt(388, 214, 'O', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BArrow(400, 220, 436, 220, c72.amber, 2.6))
  b.push(mech7BTxt(418, 240, 'v\u1d04 = 6', 11, c72.amber, 'middle', '700'))
  b.push(mech7BDot(400, 140, c72.teal, 4.5))
  b.push(mech7BArrow(400, 140, 472, 140, c72.amber, 2.8))
  b.push(mech7BTxt(478, 136, 'v_top = 2v\u1d04 = 12', 11, c72.amber, 'start', '700'))
  b.push(mech7BDot(480, 220, c72.teal, 4.5))
  b.push(mech7BArrow(480, 220, 516, 256, c72.amber, 2.6))
  b.push(mech7BTxt(522, 252, '\u03b2 = 90\u00b0 from the contact:', 10.5, c72.teal, 'start', '700'))
  b.push(mech7BTxt(522, 268, 'v = \u03c9\u00b7chord = 6\u221a2 = 8.485281', 10.5, c72.teal, 'start'))
  b.push(mech7BDot(400, 300, c72.red, 5))
  b.push(mech7BTxt(400, 330, 'the contact point: v = v\u1d04 \u2212 \u03c9R = 0 \u2014 the IC rides here', 11, c72.red, 'middle', '600'))
  b.push(mech7BPill(150, 120, '\u03c9 = v\u1d04/R = 15 rad s\u207b\u00b9 (cw)', c72.orange))
  b.push(mech7BTxt(400, 60, 'the rolling wheel R = 0.4 m at v\u1d04 = 6 m s\u207b\u00b9 \u2014 one \u03c9 rules the whole rim', 12.5, c72.ink, 'middle', '700'))
  return mech7BSvg(740, 370, 'A rolling wheel of radius 0.4 metres: center velocity 6, top velocity 12, contact point at zero, and the rim point at beta 90 degrees moving 8.485281 perpendicular to its chord', b.join(''))
}

/* F2 — the three motion species panel. No scale claims: schematic arrows.
 * (a) pure translation: identical arrows on two points of a link, ω = 0;
 * (b) fixed-axis rotation about a pin: v = ω·r, the far point's arrow longer
 *     (40 px vs 30 px at 0.5 px per unit radius: r 80 → 40, r 60 → 30);
 * (c) general plane motion: a tilted rod with one end's velocity arrow plus
 *     rotation arcs — the two effects superposed. */
const mech7BF2 = (): string => {
  const b: string[] = []
  b.push(mech7BBadge(56, 60, '1', c72.teal))
  b.push(mech7BTxt(74, 64, 'pure translation', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BLine(70, 170, 210, 170, c72.mid, 3))
  b.push(mech7BDot(90, 170, c72.ink, 4.5))
  b.push(mech7BDot(190, 170, c72.ink, 4.5))
  b.push(mech7BArrow(90, 170, 134, 170, c72.amber, 2.4))
  b.push(mech7BArrow(190, 170, 234, 170, c72.amber, 2.4))
  b.push(mech7BTxt(140, 208, '\u03c9 = 0: every point shares the same v', 10.5, c72.ink, 'middle'))
  b.push(mech7BBadge(276, 60, '2', c72.teal))
  b.push(mech7BTxt(294, 64, 'rotation about a fixed axis', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BLine(290, 170, 430, 170, c72.mid, 3))
  b.push(mech7BLine(350, 170, 350, 110, c72.mid, 3))
  b.push(mech7BPin(350, 170))
  b.push(mech7BTxt(344, 192, 'pivot', 10, c72.mid, 'end'))
  b.push(mech7BDot(430, 170, c72.ink, 4.5))
  b.push(mech7BDot(350, 110, c72.ink, 4.5))
  b.push(mech7BArrow(430, 170, 430, 130, c72.amber, 2.4))
  b.push(mech7BArrow(350, 110, 320, 110, c72.amber, 2.4))
  b.push(mech7BTxt(442, 152, 'v = \u03c9\u00b7r', 10.5, c72.amber, 'start', '700'))
  b.push(mech7BTxt(390, 208, 'the speed grows with the radius', 10.5, c72.ink, 'middle'))
  b.push(mech7BBadge(496, 60, '3', c72.teal))
  b.push(mech7BTxt(514, 64, 'general plane motion', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BLine(560, 190, 690, 130, c72.mid, 3))
  b.push(mech7BDot(560, 190, c72.ink, 4.5))
  b.push(mech7BDot(690, 130, c72.ink, 4.5))
  b.push(mech7BArrow(560, 190, 604, 174, c72.amber, 2.4))
  b.push(mech7BArc(625, 160, 14, 0.4, 2.4, c72.orange, 1.5, '3 3'))
  b.push(mech7BArc(625, 160, 24, 2.9, 4.6, c72.orange, 1.5, '3 3'))
  b.push(mech7BTxt(628, 218, 'v(P) = v_A + \u03c9 \u00d7 r \u2014 carry + spin', 10.5, c72.ink, 'middle'))
  b.push(mech7BTxt(370, 280, 'one rigid body, three motion species \u2014 the third is the first two superposed', 11.5, c72.ink, 'middle', '600'))
  return mech7BSvg(740, 300, 'Three panels: pure translation with identical point velocities, fixed-axis rotation where speed grows with radius, and general plane motion superposing both effects', b.join(''))
}

/* F3 — the crank-slider construction (W2). Scale 500 px per m: O = (150, 280),
 * A = O + 60·(cos60°, −sin60°) = (180, 228), B = (150 + 0.404674·500, 280) =
 * (352, 280). Velocity scale 30 px per m s⁻¹: v_A = 2.4 → 72 px at SVG
 * direction (−0.8660254, −0.5) (the math components (−2.078461, +1.2) flip y);
 * v_B = 2.440275 → 73.2 px pointing left along the axis. */
const mech7BF3 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(90, 280, 680, 280, c72.ink, 1.8))
  b.push(mech7BHatch(100, 280, 160, 292, c72.mid, 5))
  b.push(mech7BHatch(460, 280, 520, 292, c72.mid, 5))
  b.push(mech7BLine(150, 280, 180, 228, c72.teal, 3.2))
  b.push(mech7BLine(180, 228, 352, 280, c72.mid, 3.2))
  b.push(mech7BRect(338, 265, 28, 30, c72.panel, c72.ink, 1.8, 3))
  b.push(mech7BPin(150, 280))
  b.push(mech7BDot(180, 228, c72.ink, 4.5))
  b.push(mech7BArc(150, 280, 46, 0, 1.0472, c72.orange, 1.6, '4 4'))
  b.push(mech7BTxt(206, 268, '60\u00b0', 10.5, c72.orange, 'start', '700'))
  b.push(mech7BArc(150, 280, 26, 0.7, 2.9, c72.amber, 1.5, '3 3'))
  b.push(mech7BPill(96, 344, '\u03c9 = 20 rad s\u207b\u00b9 (ccw)', c72.orange))
  b.push(mech7BTxt(140, 298, 'O', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BTxt(170, 216, 'A', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BTxt(364, 302, 'B', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BTxt(200, 246, 'r = 0.12 m', 10.5, c72.teal, 'start'))
  b.push(mech7BTxt(252, 238, 'l = 0.36 m', 10.5, c72.mid, 'start'))
  b.push(mech7BArrow(180, 228, 118, 192, c72.amber, 2.8))
  b.push(mech7BTxt(96, 184, 'v_A = 2.4', 11, c72.amber, 'start', '700'))
  b.push(mech7BArrow(352, 280, 279, 280, c72.amber, 2.8))
  b.push(mech7BTxt(316, 322, 'v_B = 2.440275', 11, c72.amber, 'middle', '700'))
  b.push(mech7BTxt(370, 60, 'the crank-slider at \u03b8 = 60\u00b0: the construction reads the piston at 2.440275 m s\u207b\u00b9', 12.5, c72.ink, 'middle', '700'))
  b.push(mech7BTxt(560, 246, 'v_A \u22a5 crank at A;', 10.5, c72.ink, 'middle'))
  b.push(mech7BTxt(560, 262, 'v_B along the slide', 10.5, c72.ink, 'middle'))
  return mech7BSvg(740, 380, 'The crank and slider at sixty degrees: the crank pin moves 2.4 perpendicular to the crank, the piston moves 2.440275 along the slide, rod length 0.36, crank radius 0.12', b.join(''))
}

/* F4 — the IC construction on the same crank-slider (W3). Scale 300 px per m:
 * O = (140, 380), A = O + 36·(cos60°, −sin60°) = (158, 349), B = (140 +
 * 0.404674·300, 380) = (261, 380), IC = (261, 380 − 0.700916·300) = (261, 170).
 * Radii: dist(IC,A) = 0.689348 → 206.8 px; dist(IC,B) = 0.700916 → 210.3 px.
 * Velocity scale 25 px per m s⁻¹: v_A 60 px at SVG (−0.8660254, −0.5) →
 * (−52, −30); v_B 61 px left along the axis. */
const mech7BF4 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(90, 380, 660, 380, c72.ink, 1.8))
  b.push(mech7BHatch(100, 380, 160, 392, c72.mid, 5))
  b.push(mech7BHatch(420, 380, 480, 392, c72.mid, 5))
  b.push(mech7BLine(140, 380, 158, 349, c72.teal, 3.2))
  b.push(mech7BLine(158, 349, 261, 380, c72.mid, 3.2))
  b.push(mech7BRect(247, 366, 28, 28, c72.panel, c72.ink, 1.8, 3))
  b.push(mech7BPin(140, 380))
  b.push(mech7BLine(261, 380, 261, 170, c72.mid, 1.6, '6 5'))
  b.push(mech7BLine(140, 380, 261, 170, c72.teal, 1.6, '6 5'))
  b.push(mech7BLine(261, 170, 158, 349, c72.orange, 1.8, '5 4'))
  b.push(mech7BDot(261, 170, c72.orange, 5))
  b.push(mech7BTxt(274, 166, 'IC (0.404674, 0.700916) m', 10.5, c72.orange, 'start', '700'))
  b.push(mech7BTxt(146, 262, 'dist(IC, A) = 0.689348 m', 10.5, c72.orange, 'end'))
  b.push(mech7BTxt(272, 284, 'dist(IC, B) = 0.700916 m', 10.5, c72.orange, 'start'))
  b.push(mech7BDot(158, 349, c72.ink, 4.5))
  b.push(mech7BTxt(150, 342, 'A', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BArrow(158, 349, 106, 319, c72.amber, 2.6))
  b.push(mech7BTxt(86, 312, 'v_A = 2.4', 10.5, c72.amber, 'start', '700'))
  b.push(mech7BArrow(261, 380, 200, 380, c72.amber, 2.6))
  b.push(mech7BTxt(226, 402, 'v_B', 10.5, c72.amber, 'middle', '700'))
  b.push(mech7BTxt(128, 398, 'O', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BLine(251, 380, 251, 370, c72.sep, 1.2))
  b.push(mech7BLine(251, 370, 261, 370, c72.sep, 1.2))
  b.push(mech7BPill(310, 208, '\u03c9_AB = v_A / dist(IC, A) = 2.4 / 0.689348 = 3.481553 rad s\u207b\u00b9', c72.orange))
  b.push(mech7BTxt(370, 438, 'the IC route: the \u22a5s through A and B meet at (0.404674, 0.700916) \u2014 v_B = \u03c9\u00b70.700916 = 2.440275 m s\u207b\u00b9', 11, c72.ink, 'middle', '600'))
  return mech7BSvg(740, 460, 'The instantaneous center construction: the perpendicular lines through A and B meet at the IC, the two radii 0.689348 and 0.700916 metres yield omega 3.481553 and piston speed 2.440275', b.join(''))
}

/* F5 — the superposition anatomy of the rolling wheel (W1 again). Same wheel
 * as F1 (center (370, 230), R 80 px, ground y = 310). Ghost arrows at 6 px
 * per m s⁻¹: translation ghost v_O = 6 → 36 px (dashed sep), rotation ghost
 * ωR = 6 → 36 px (dashed sep), resultants amber: top 72 px, center 36 px,
 * contact 0, front rim point the parallelogram (36, 0) + (0, 36) = 50.9 px. */
const mech7BF5 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(120, 310, 690, 310, c72.ink, 1.8))
  b.push(mech7BHatch(140, 310, 200, 322, c72.mid, 5))
  b.push(mech7BHatch(540, 310, 600, 322, c72.mid, 5))
  b.push(mech7BCirc(370, 230, 80, 'none', c72.mid, 3))
  b.push(mech7BLine(370, 230, 370, 150, c72.sep, 1.3, '4 4'))
  b.push(mech7BLine(370, 230, 450, 230, c72.sep, 1.3, '4 4'))
  b.push(mech7BArrow(370, 144, 406, 144, c72.sep, 1.8))
  b.push(mech7BArrow(370, 156, 406, 156, c72.sep, 1.8))
  b.push(mech7BTxt(362, 141, 'v_O = 6', 9.5, c72.sep, 'end'))
  b.push(mech7BTxt(362, 162, '\u03c9R = 6', 9.5, c72.sep, 'end'))
  b.push(mech7BArrow(370, 150, 442, 150, c72.amber, 2.8))
  b.push(mech7BTxt(448, 146, 'v_top = 6 + 6 = 12 = 2v\u1d04', 11, c72.amber, 'start', '700'))
  b.push(mech7BArrow(370, 230, 406, 230, c72.amber, 2.6))
  b.push(mech7BTxt(414, 224, 'v\u1d04 = 6', 10.5, c72.amber, 'start', '700'))
  b.push(mech7BArrow(370, 316, 406, 316, c72.sep, 1.8))
  b.push(mech7BArrow(370, 324, 334, 324, c72.sep, 1.8))
  b.push(mech7BDot(370, 310, c72.red, 5))
  b.push(mech7BTxt(382, 348, 'the ghosts cancel: v = 0', 10.5, c72.red, 'start', '600'))
  b.push(mech7BArrow(450, 230, 486, 230, c72.sep, 1.8))
  b.push(mech7BArrow(450, 230, 450, 266, c72.sep, 1.8))
  b.push(mech7BArrow(450, 230, 486, 266, c72.amber, 2.6))
  b.push(mech7BTxt(492, 292, 'the front point: (6, 0) + (0, \u22126) \u2192 6\u221a2 = 8.485281', 10.5, c72.teal, 'start'))
  b.push(mech7BPill(150, 110, 'v(P) = v_O + \u03c9 \u00d7 r_OP', c72.orange))
  b.push(mech7BTxt(370, 60, 'the superposition anatomy \u2014 translation carries, rotation spins, the sum is the truth', 12.5, c72.ink, 'middle', '700'))
  return mech7BSvg(740, 380, 'The rolling wheel decomposed: dashed ghost arrows for translation and rotation add at the top to 12, cancel at the contact to zero, and compose a diagonal 8.485281 at the front point', b.join(''))
}

/* F6 — the sliding ladder (W4). Scale 60 px per m: wall x = 100, floor y = 400,
 * A = (280, 400), B = (100, 160), IC = (x_A, y_B) = (280, 160). Velocity scale
 * 24 px per m s⁻¹: v_A = 2 → 48 px right; v_B = 1.5 → 36 px down. Radii:
 * dist(IC,A) = y_B = 4 m → 240 px; dist(IC,B) = x_A = 3 m → 180 px. */
const mech7BF6 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(80, 400, 700, 400, c72.ink, 1.8))
  b.push(mech7BHatch(300, 400, 380, 412, c72.mid, 6))
  b.push(mech7BHatch(120, 400, 190, 412, c72.mid, 6))
  for (let i = 0; i < 6; i++) b.push(mech7BLine(100, 180 + i * 36, 88, 192 + i * 36, c72.mid, 1.4))
  b.push(mech7BLine(100, 120, 100, 400, c72.ink, 1.8))
  b.push(mech7BLine(280, 400, 100, 160, c72.teal, 3.5))
  b.push(mech7BDot(280, 400, c72.ink, 5))
  b.push(mech7BDot(100, 160, c72.ink, 5))
  b.push(mech7BTxt(292, 420, 'A', 12, c72.ink, 'start', '700'))
  b.push(mech7BTxt(88, 148, 'B', 12, c72.ink, 'end', '700'))
  b.push(mech7BArrow(280, 400, 328, 400, c72.amber, 2.8))
  b.push(mech7BTxt(334, 404, 'v_A = 2 m s\u207b\u00b9', 11, c72.amber, 'start', '700'))
  b.push(mech7BArrow(100, 160, 100, 196, c72.amber, 2.8))
  b.push(mech7BTxt(108, 216, 'v_B = 1.5 m s\u207b\u00b9 (down)', 11, c72.amber, 'start', '700'))
  b.push(mech7BLine(280, 160, 280, 400, c72.orange, 1.8, '5 4'))
  b.push(mech7BLine(280, 160, 100, 160, c72.orange, 1.8, '5 4'))
  b.push(mech7BDot(280, 160, c72.orange, 5))
  b.push(mech7BTxt(292, 156, 'IC (3, 4) m', 11, c72.orange, 'start', '700'))
  b.push(mech7BTxt(290, 300, 'dist(IC, A) = y_B = 4 m', 10.5, c72.orange, 'start'))
  b.push(mech7BTxt(190, 174, 'dist(IC, B) = x_A = 3 m', 10.5, c72.orange, 'middle'))
  b.push(mech7BPill(310, 120, '\u03c9 = 0.5 rad s\u207b\u00b9 \u2014 the radii ARE the 3-4 legs', c72.orange))
  b.push(mech7BArc(280, 400, 44, 2.2143, 3.1416, c72.orange, 1.6, '4 4'))
  b.push(mech7BTxt(216, 380, '\u03b8 = 53.130102\u00b0', 10.5, c72.orange, 'end', '700'))
  b.push(mech7BTxt(186, 288, 'l = 5 m', 10.5, c72.teal, 'end', '700'))
  b.push(mech7BTxt(400, 70, 'the sliding ladder \u2014 x_A = 3 m, y_B = 4 m: the foot slides out at 2, the top falls at 1.5', 12.5, c72.ink, 'middle', '700'))
  return mech7BSvg(740, 440, 'A ladder of length 5 metres with its foot at 3 metres sliding out at 2 and top at 4 falling at 1.5: the instantaneous center sits at the point 3 across and 4 up, whose radii are the ladder legs', b.join(''))
}

const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The three motion species' },
  { kind: 'para', text: 'Every plane motion of a rigid body belongs to one of three species, and naming the species is half the solution. In pure TRANSLATION the body keeps its orientation while every point traces congruent paths: the angular rate is ω = 0 and every point shares one identical velocity vector — a rack sliding in its guides, a cabin on a level lift. In rotation about a FIXED AXIS one point (the pivot) stands still while every other point sweeps a circle about it, its speed v = ω·r growing linearly with the radius: a flywheel on its shaft, a door on its hinges. GENERAL PLANE MOTION is the honest mixture — the body translates AND rotates simultaneously, as a rolling wheel does, as every linkage link does. The taxonomy is not decoration: each species hands you a ready-made construction, and the third species borrows both.' },
  { kind: 'para', text: 'The rolling wheel walks the species boundaries in one figure. A wheel of radius R = 0.4 m rolls without slipping at center speed v_c = 6 m s⁻¹; the rolling condition — the contact patch never slides — forces the spin rate to ω = v_c/R = 6/0.4 = 15 rad s⁻¹. Now read the velocity field the superposition v(P) = v_O + ω × r_OP produces: the CENTER carries the pure translation, 6 m s⁻¹; the TOP point gains the full rotation ωR = 6 m s⁻¹ aligned with the travel, so v_top = 6 + 6 = 12 m s⁻¹ — exactly twice the center; the CONTACT point gains ωR = 6 m s⁻¹ OPPOSED to the travel, so v = 6 − 6 = 0 — the wheel momentarily pivots about its contact patch. And the front rim point at β = 90° from the contact? Its chord from the contact measures 2R·sin(β/2) = 0.4·√2 = 0.565685 m, so its speed is ω·chord = 15 × 0.565685 = 8.485281 m s⁻¹ — the √2 landing of a 45° seat, aimed perpendicular to that chord.' },
  { kind: 'figure', caption: 'The rolling wheel velocity field — the center at v_c = 6, the top at 2v_c = 12, the contact at exactly zero (the IC rides there), and the β = 90° rim point at ω·(0.4√2) = 8.485281 m s⁻¹ perpendicular to its chord', svg: mech7BF1() },
  { kind: 'para', text: 'Why is the superposition lawful at all? Because rigid-body kinematics is LINEAR in position: for any two points A and B of one body, v_B − v_A is exactly the cross product ω × r_AB — the velocity differences between points form a rigid rotation field, independent of whatever the reference point is doing. So the body\u2019s motion always splits uniquely into a translation (choose any reference point, the center is the honest choice) plus a spin about it. Change the reference point and the two pieces reshuffle, but the FIELD — every point\u2019s actual velocity — is invariant. That invariance is the license for every construction in this lesson: the pieces are bookkeeping, the field is physics.' },
  { kind: 'figure', caption: 'The three motion species — pure translation with ω = 0 and identical point velocities, fixed-axis rotation with v = ω·r growing along the radius, and general plane motion superposing a carrying velocity with a spin', svg: mech7BF2() },
  { kind: 'para', text: 'A unit audit before the machinery, because the cross product invites dimensional slips. ω × r_OP carries (rad s⁻¹) × m: the radian is dimensionless by construction (arc over radius), so the product lands in m s⁻¹ honestly. The rolling condition v_c = ω·R closes the same way — 6 m s⁻¹ = 15 rad s⁻¹ × 0.4 m — and the top-point doubling 2v_c = 12 m s⁻¹ needs no new unit at all. Every speed this lesson computes is a length times an angular rate or a sum of such; if a result ever arrives in strange units, the error is in the construction, not in the arithmetic.' },
  { kind: 'callout', tone: 'definition', title: 'The rigid-body velocity field, stated once', text: 'For a rigid body moving in the plane, there is an angular rate ω (one number, sign included, for the WHOLE body) such that for any two points A and B: v_B = v_A + ω × r_AB, where r_AB is the position of B relative to A, rotating with the body. The velocity difference field is a pure rotation about A regardless of A\u2019s own motion — this one sentence generates the relative-velocity construction (sec. 2), the instantaneous center (sec. 3), and the rolling-wheel reads (sec. 4) alike.' },
]

const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The relative-velocity construction' },
  { kind: 'para', text: 'The working equation of general plane motion is the definition above rearranged for reading: v_B = v_A + ω × r_BA. Its grammar deserves a slow parse. The first term is a CARRY — the velocity of whichever point you chose as reference, usually a point whose velocity the constraints hand you for free. The second term is a SPIN — ω × r_BA, a vector perpendicular to the line AB (cross products of planar vectors always come out along the normal, which in the plane means ALONG the line\u2019s perpendicular) with magnitude ω·|r_BA|. So the construction has exactly one unknown geometric act: erect the perpendicular to AB at the tip of v_A and let it carry the spin piece. Everything else is bookkeeping.' },
  { kind: 'para', text: 'Work the crank-slider, the machinery register\u2019s canonical witness. Crank OA turns at ω = 20 rad s⁻¹ counterclockwise with radius r = 0.12 m; rod AB of length l = 0.36 m joins the crank pin A to the piston B, which is forced by its guides to slide along the x-axis; the instant drawn has the crank at θ = 60°. The crank pin\u2019s velocity comes free from the fixed-axis species: v_A = ω·r = 20 × 0.12 = 2.4 m s⁻¹, perpendicular to the crank — its components read v_Ax = −v_A·sin θ = −2.4 × sin60° = −2.078461 and v_Ay = v_A·cos θ = 2.4 × 0.5 = +1.2 m s⁻¹ (the pin is swinging up-and-left at this instant). The piston\u2019s velocity is the unknown: horizontal by constraint, size unknown, sign unknown.' },
  { kind: 'example', title: 'The piston speed by the construction, in five moves', steps: [
    'State: ω = 20 rad s⁻¹ ccw, r = 0.12 m, l = 0.36 m, θ = 60°; A = (0.06, 0.103923) m from the geometry.',
    'Carry: v_A = ω·r = 2.4 m s⁻¹ ⊥ crank → components (−2.078461, +1.2) m s⁻¹.',
    'Locate B: B_x = r·cos θ + √(l² − r²·sin²θ) = 0.06 + √(0.1296 − 0.0108) = 0.06 + √0.1188 = 0.404674 m, so r_BA = (0.344674, −0.103923) m.',
    'Spin: v_B − v_A must be ⊥ AB with size ω_AB·l — two unknowns (v_B, ω_AB), two equations (x and y).',
    'Close: the y-equation kills ω_AB against the known v_Ay, the x-equation hands over v_B = −2.440275 m s⁻¹ and ω_AB = 3.481553 rad s⁻¹, clockwise.',
    'Check: the relative piece v_B/A = v_B − v_A = (−0.361814, −1.2) m s⁻¹ has size 1.253359 = ω_AB·l = 3.481553 × 0.36 ✓.',
  ], answer: 'v_B = −2.440275 m s⁻¹ (toward the crank at this instant); ω_AB = 3.481553 rad s⁻¹ clockwise' },
  { kind: 'figure', caption: 'The crank-slider at θ = 60° — the crank pin A riding at v_A = 2.4 m s⁻¹ perpendicular to the crank, the piston B forced to 2.440275 m s⁻¹ along the slide, the rod the spin carrier between them', svg: mech7BF3() },
  { kind: 'para', text: 'The construction\u2019s answer deserves an independent audit, and calculus provides one. The piston position as a function of the crank angle is B_x(θ) = r·cos θ + √(l² − r²·sin²θ) — the first term is the pin\u2019s reach, the second the rod\u2019s horizontal span. Differentiate: dB_x/dθ = −r·sin θ − r²·sin θ·cos θ/√(l² − r²·sin²θ), which at θ = 60° prices to −0.122014 m per radian; chain-rule once more and v_B = ω·dB_x/dθ = 20 × (−0.122014) = −2.440275 m s⁻¹. The construction and the calculus agree to the pinned sixth decimal — and the third route, the instantaneous center of the next section, will land on the same number again. Three independent engines, one answer: this is what a trustworthy kinematic fact looks like.' },
  { kind: 'para', text: 'Read the SIGN honestly, because the exam farms it. The piston moves at −2.440275 m s⁻¹ — TOWARD the crank at this instant — even though the crank pin is swinging upward-and-leftward. The rod is the translator of that intent: its angular rate ω_AB = 3.481553 rad s⁻¹ clockwise is what converts the pin\u2019s mostly-upward carry into the piston\u2019s pure leftward slide. Nothing here is paradoxical; it is the constraint doing its work. The general lesson: in constraint chains, the direction of one link\u2019s motion often inverts the intuition of the input — compute, never guess.' },
  { kind: 'callout', tone: 'warn', title: 'The classic error: a free-spinning relative velocity', text: 'The relative piece v_B/A = v_B − v_A is NOT a free vector you may point anywhere. It must be perpendicular to AB (the spin constraint) with magnitude exactly ω_AB·l (the rigidity constraint). Sketches that draw v_B/A parallel to the rod, or sized by guesswork, have already broken rigidity — no later arithmetic can rescue them. The discipline: after closing the construction, ALWAYS verify |v_B − v_A| = ω_AB·l and the perpendicularity; on the witness above that check reads 1.253359 = 3.481553 × 0.36, and it costs thirty seconds.' },
]

const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The instantaneous center of zero velocity' },
  { kind: 'para', text: 'The superposition field of section 1 has a magnificent property: at every instant of general plane motion (with ω ≠ 0) there exists exactly one point of the extended body whose velocity is momentarily ZERO — the instantaneous center, IC. It is the point where the pure rotation about it reproduces the whole field: v(P) = ω × r_IP for every point P. Finding it needs no algebra, only the perpendiculars the construction already taught: at any point A whose velocity DIRECTION is known, the IC lies somewhere on the line through A perpendicular to v_A (because v_A = ω × r_IA demands r_IA ⊥ v_A). Two such perpendiculars from two points of known velocity direction meet at the IC — or fail to meet, which itself is the diagnosis of pure translation, the ω = 0 case where the IC retreats to infinity.' },
  { kind: 'para', text: 'Run it on the crank-slider. The piston\u2019s velocity is horizontal, so the perpendicular through B is the VERTICAL line x = B_x. The crank pin\u2019s velocity is perpendicular to the crank, so the perpendicular through A is the crank line OA itself, extended. The two meet at IC = (0.404674, 0.700916) m — on the vertical through B (both coordinates share B_x = 0.404674 ✓) and on the crank line\u2019s 60° slope (0.700916/0.404674 = tan60° ✓). The radii price the field: dist(IC, A) = 0.689348 m and dist(IC, B) = 0.700916 m (pure vertical, as drawn). Then ω = v_A/dist(IC, A) = 2.4/0.689348 = 3.481553 rad s⁻¹ — the SAME angular rate the relative construction returned, now from pure geometry — and the piston speed falls out at v_B = ω·dist(IC, B) = 3.481553 × 0.700916 = 2.440275 m s⁻¹, the triple consistency closed.' },
  { kind: 'figure', caption: 'The instantaneous center construction — the vertical through B and the extended crank line meet at the IC (0.404674, 0.700916) m; the two radii 0.689348 and 0.700916 m convert v_A = 2.4 into ω_AB = 3.481553 rad s⁻¹ and v_B back out at 2.440275 m s⁻¹', svg: mech7BF4() },
  { kind: 'para', text: 'When does the IC route beat the component algebra? Whenever the two perpendiculars are visible on the drawing — a piston on a slide, a rolling contact, a yoke slot — the IC converts the problem into one proportion: ω from any known point, then every other point by radius. The rolling wheel is the extreme case: the contact point IS the IC (v = 0 there), so the whole rim reads by radius alone, no equations at all. But the route has two honest failure modes. In pure translation the perpendiculars are parallel forever — the IC is at infinity, and the honest tool is the species table, not a desperate drawing. And when a point\u2019s velocity direction is unknown (both components free), its perpendicular cannot be drawn — the construction needs two direction-known points, or it must fall back to the algebra of section 2.' },
  { kind: 'para', text: 'One word of discipline about the name. The instantaneous center is INSTANTANEOUS: it is at rest for this instant only, and it WALKS along as the motion proceeds — for the rolling wheel it hops around the rim, for the crank-slider it sweeps a closed curve through the plane. The body never actually pivots about a material point pinned in space; the IC is a bookkeeping point of the velocity FIELD, not a physical hinge. Its gift is that ω is body-wide — one number for the whole rigid body at this instant — while the radii convert that one number into every point\u2019s speed. Carry the image of a spinning turntable whose center keeps sliding: the spin rate is one number, the center\u2019s address is a new question every instant.' },
  { kind: 'callout', tone: 'insight', title: 'ω is the democracy, v the local tax', text: 'On ONE rigid body at ONE instant, ω is the same for every point — a single democratic number — while v varies point by point with each radius: the local tax. This asymmetry is why the IC route is so cheap: find ω once (any point will do as the donor), then multiply by radii forever. It is also why \u2018the velocity of the body\u2019 is a category error — bodies have angular rates, points have velocities. Exam language follows: \u2018the angular velocity of the rod\u2019 is well-posed; \u2018the velocity of the rod\u2019 is not, until a point is named.' },
]

const openingBlocks: Block[] = [
  { kind: 'heading', text: 'General Plane Motion: the Velocity Construction' },
  { kind: 'para', text: 'The previous lesson moved a PARTICLE — a point that carries no orientation, whose whole kinematic story fits in one position vector. This lesson hands the same treatment to a RIGID BODY: a shape whose points are mutually locked, so that one angular rate ω now governs an entire field of point velocities at once. The moment a link, a wheel, a ladder or a connecting rod moves in the plane, two questions immediately present themselves: how fast is any chosen point of the body moving, and where — if anywhere — is the body momentarily at rest? The answer to the second question, the instantaneous center, quietly answers the first for every point at once, and the construction that delivers both is this lesson\u2019s whole content.' },
  { kind: 'para', text: 'The engineering payoff is everywhere in the machinery register. The piston\u2019s speed inside a running engine is not a choice — it is FORCED by the crank\u2019s geometry, and a designer who cannot compute it cannot size the gas loads. A rolling wheel\u2019s rim speed decides tyre wear, flange clearance and rail noise. A sliding ladder\u2019s top end accelerates even when its foot moves uniformly — the classic warning that kinematic constraints amplify motion. Every one of these reads in three lines once the construction is in hand: pick a point with a known velocity, add the rotation the body imposes, and close the unknown at the constraint.' },
  { kind: 'callout', tone: 'exam', title: 'What this lesson is not', text: 'This lesson is the VELOCITY layer only — the construction of point velocities on a moving rigid body. The ACCELERATION layer (the Coriolis-priced relative construction, a_t and a_n for rotating points) belongs to ch.8\u2019s kinetics opening, where the forces that demand those accelerations arrive to pay for them. And the physics shelf\u2019s mechanics book owns the particle-level relative-motion register; we cross-reference it honestly and build the body-level machinery it does not need — the tools the theory-of-machines shelf will lean on for links, gears and cams.' },
]

const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Rolling without slipping: the superposition read' },
  { kind: 'para', text: 'Rolling contact deserves its own section because the machinery world is full of it — road wheels, rail wheels, drums, balls in bearings — and because the rolling condition is the single most profitable constraint in the velocity register: v_contact = 0. Write the wheel\u2019s center speed as v_c and radius as R; the contact statement v_c − ω·R = 0 locks the spin to the travel, ω = v_c/R, and instantly upgrades the problem from general plane motion to pure rotation about the contact point — the contact IS the instantaneous center, for free. Every other point of the wheel then reads by radius from the contact: the center at distance R carries ω·R = v_c, the top at distance 2R carries ω·2R = 2v_c, and the β = 90° rim point at chord distance 2R·sin(β/2) carries ω·2R·sin(β/2) = 2v_c·sin(β/2).' },
  { kind: 'para', text: 'Price the witness world once more, now through the superposition lens. The R = 0.4 m wheel at v_c = 6 m s⁻¹ spins at ω = 15 rad s⁻¹; the decomposition v(P) = v_O + ω × r_OP stacks a uniform 6 m s⁻¹ carrying field on a 15 rad s⁻¹ spin field. At the top the two align: v_top = v_O + ωR = 6 + 6 = 12 m s⁻¹. At the contact they oppose: 6 − 6 = 0. At the front point the two are perpendicular — (6, 0) from the carry plus (0, −6) from the spin in a down-facing sense — and the resultant closes as the 45° diagonal of magnitude √(6² + 6²) = 6√2 = 8.485281 m s⁻¹, the same number the chord method returns. The ghost-arrow figure below shows the stacking explicitly; learn to SEE the two fields overlaid and every rolling problem becomes a picture, not a computation.' },
  { kind: 'figure', caption: 'The superposition anatomy — dashed ghosts for the carrying field (v_O = 6 everywhere) and the spin field (ωR = 6 at the rim, reversed below the center) add to 12 at the top, cancel to 0 at the contact, and compose 6√2 = 8.485281 at the front point', svg: mech7BF5() },
  { kind: 'para', text: 'The chord formula deserves its own badge because it prices ANY rim point without naming a frame: v_rim(β) = 2ωR·sin(β/2), where β is measured along the rim from the contact point. Check its boundary values against everything the section has built: at β = 0 it reads 0 (the contact); at β = 180° it reads 2ωR (the top, the maximum); at β = 90° it reads 2ωR·sin45° = ωR√2 — on the witness wheel 15 × 0.4·√2 = 8.485281 m s⁻¹ as before. And it hides a lovely identity: v_rim(β) = v_c exactly when sin(β/2) = 1/2, that is β = 60° — the points 60° from the contact move at the center\u2019s own speed, a free sanity anchor for any drawn field.' },
  { kind: 'para', text: 'The design read is the exam\u2019s favorite closing move. Since v_top = 2v_c, the wheel\u2019s highest speed — and with it the centrifugal stress in the rim, the flange-clearance demand on rails, the aerodynamic and acoustic signature — is owned by the center speed alone. A rail wheel of R = 0.35 m whose top point must stay under 14 m s⁻¹ therefore caps the train at v_c = 7 m s⁻¹, spinning at ω = 7/0.35 = 20 rad s⁻¹; double the radius at the same cap and the spin rate halves (the rim stress falls with ω²R² scaling), which is one quiet reason large wheels ride smoother than small ones. One constraint, one formula, and a whole sizing conversation.' },
  { kind: 'callout', tone: 'exam', title: 'The three rolling numbers to recite', text: 'Rolling without slipping at center speed v_c on radius R: the spin is ω = v_c/R; the contact is the instantaneous center (v = 0); the top moves at 2v_c and every rim point at 2v_c·sin(β/2) with β from the contact. Three sentences that convert any rolling-wheel question — field reading, IC location, rim-point speed — into a proportion. The L5 exercise drills the chord method end to end; the L2 exercise hides the β = 60° identity for you to catch.' },
]

const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'Linked bodies: the sliding ladder' },
  { kind: 'para', text: 'When two ends of one body are separately constrained — a ladder\u2019s foot on the floor, its top on the wall — the constraint equation itself becomes the velocity engine. The ladder of length l = 5 m has its foot A at x_A = 3 m and top B at y_B = 4 m (a 3-4-5 seat: sin θ = y_B/l = 0.8, cos θ = x_A/l = 0.6, θ = 53.130102°). The wall-floor frame enforces x_A² + y_B² = l² for every instant; DIFFERENTIATE it and the velocities fall out: 2x_A·ẋ_A + 2y_B·ẏ_B = 0, that is x_A·v_A + y_B·v_B = 0. Drive the foot outward at v_A = 2 m s⁻¹ and the top MUST slide down at v_B = −x_A·v_A/y_B = −3 × 2/4 = −1.5 m s⁻¹. No rod construction was needed — the constraint did all the work — and the sign is honest: outward foot, descending top.' },
  { kind: 'para', text: 'Now audit that read with the IC, because one engine is never enough. The foot\u2019s velocity is horizontal, so its perpendicular is the vertical line through A; the top\u2019s velocity is vertical, so its perpendicular is the horizontal line through B. They meet at IC = (x_A, y_B) = (3, 4) m — and the geometry here is almost a joke: the two IC radii ARE the ladder\u2019s own legs, dist(IC, A) = y_B = 4 m horizontally across and dist(IC, B) = x_A = 3 m vertically down. One body-wide ω then prices both ends: ω = v_A/dist(IC, A) = 2/4 = 0.5 rad s⁻¹, and v_B = ω·dist(IC, B) = 0.5 × 3 = 1.5 m s⁻¹ downward — the differentiated constraint and the IC agree to the figure. The angular rate also has its calculus face: θ̇ = −v_A/(l·sin θ) = −2/(5 × 0.8) = −0.5 rad s⁻¹, the negative sign reading θ is closing — the ladder falls flat.' },
  { kind: 'figure', caption: 'The sliding ladder — foot A at x_A = 3 sliding out at v_A = 2, top B at y_B = 4 falling at v_B = 1.5; the IC at (3, 4) m whose radii are the ladder\u2019s own 3-4 legs, ω = 0.5 rad s⁻¹ body-wide, θ = 53.130102°', svg: mech7BF6() },
  { kind: 'para', text: 'The two engines earned their keep by agreeing, but notice WHAT each is good at. The differentiated constraint needed only the frame equation — no drawing, no perpendiculars — and it generalizes instantly to uglier constraints (a ladder foot pinned to a sliding collar, a rising drawbridge). The IC needed only the two velocity directions and a ruler, and it returns the field\u2019s shape — WHERE the quiet point sits — which the algebra never volunteers. The exam strategy writes itself: run whichever engine the givens favor, then audit with the other. On the ladder both runs cost three lines; on uglier worlds one of them usually costs ten.' },
  { kind: 'para', text: 'A closing warning that makes the ladder famous: uniform foot speed does NOT mean uniform top speed. v_B = −x_A·v_A/y_B depends on the INSTANT\u2019s geometry — as the ladder falls toward the floor, y_B shrinks and the same 2 m s⁻¹ foot drives v_B toward ever larger values until the idealized model loses contact with reality (and the wall). The kinematic lesson stands even where the physical ladder fails: constraints REDISTRIBUTE motion, they do not preserve it. The same amplification, taken seriously, is the whole theory of quick-return mechanisms and toggle presses — the theory-of-machines shelf will price it with accelerations, for which this lesson\u2019s velocity field is the ground floor.' },
  { kind: 'callout', tone: 'insight', title: 'One world, two engines, one number', text: 'The ladder closes three ways — differentiated constraint, relative-velocity construction, IC — and all three land on ω = 0.5 rad s⁻¹, v_B = 1.5 m s⁻¹ down. That agreement is not luck: the three engines are algebraic rearrangements of the same rigidity statement, x_A\u00b2 + y_B\u00b2 = l\u00b2. When two of YOUR routes disagree, one of them has mishandled the geometry (a wrong perpendicular, a stale instant) — recompute from the constraint equation, which has no drawing to lie. The discipline is the accountant\u2019s: two independent ledgers per transaction, minimum.' },
]

const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Choosing the route: an engineer\u2019s decision rule' },
  { kind: 'para', text: 'Three engines now sit in the toolbox — the relative-velocity construction, the instantaneous center, and the differentiated constraint — and the craft is choosing before computing. Choose the RELATIVE construction when the geometry gives you a point\u2019s full velocity and the constraint gives another point\u2019s direction: it is always lawful, needs no drawing tricks, and extends unchanged to three dimensions. Choose the IC when two velocity DIRECTIONS are visible (slides, rolling contact, yokes): it converts the problem to one proportion and prices the whole field by radii. Choose the CONSTRAINT DIFFERENTIATION when the frame equation is simpler than the mechanism (the ladder\u2019s x_A² + y_B² = l², any closed loop\u2019s holonomic law): it bypasses the construction entirely and its signs come out honest from the algebra.' },
  { kind: 'para', text: 'Two questions settle most choices. First: WHAT is known — full velocity vectors (favor the construction), bare directions (favor the IC), a clean position equation (favor differentiation)? Second: WHAT is asked — one point\u2019s speed (any engine), the whole field (IC wins), the mechanism\u2019s input-output ratio (differentiation wins), the body\u2019s ω alone (any donor point serves)? Under exam pressure the two questions rarely take half a minute, and the wrong route never FAILS — it merely triples the arithmetic while the right one finishes in three lines. The failure mode to actually fear is mixing routes mid-solution: finish one ledger, then audit with another, never blend them.' },
  { kind: 'para', text: 'Close the units and the signs one final time, because this lesson\u2019s machinery has more moving parts than the particle lesson did. Angular rates are rad s⁻¹ with a SIGN (the ccw-positive convention is this book\u2019s law); the cross product\u2019s perpendicularity is not optional — |v_B/A| = ω·|r_BA| with v_B/A exactly ⊥ r_BA, always, as the W2 check 1.253359 = 3.481553 × 0.36 demonstrated; rolling means v_contact = 0 exactly, not approximately, and every rolling formula inherits it. A construction whose pieces fail any of these audits is wrong regardless of how plausible its answer looks — the audits ARE the theory.' },
  { kind: 'para', text: 'And the doorstep. Everything here priced VELOCITIES — the first derivative layer. The next chapter\u2019s kinetics asks the second-derivative questions: what FORCES buy these velocity changes, what acceleration does the rod\u2019s ω_AB = 3.481553 rad s⁻¹ imply at its endpoints, why does the ladder\u2019s top — whose v_B grows as it falls — need a force audit before it is believed. The relative-velocity construction gains an acceleration twin (with a Coriolis term when frames rotate, the particle lesson\u2019s vocabulary returning), and the instantaneous center gains a sibling that is NOT simply zero-velocity\u2019s neighbor. The habits are already yours: pick the engine, respect the constraint, audit twice, and let no vector point anywhere rigidity forbids.' },
]

const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'rigid body', def: 'a system of points whose mutual distances are locked; one angular rate ω therefore governs the whole velocity field' },
    { term: 'translation', def: 'the motion species with ω = 0 — every point of the body shares one identical velocity vector' },
    { term: 'rotation about a fixed axis', def: 'the species with one stationary pivot; every other point sweeps a circle at v = ω·r' },
    { term: 'general plane motion', def: 'translation and rotation superposed — the species of rolling wheels, links and rods' },
    { term: 'relative-velocity equation', def: 'v_B = v_A + ω × r_BA: the carry plus the spin, with the spin piece ⊥ AB of size ω·|r_BA|' },
    { term: 'instantaneous center (IC)', def: 'the point of the extended body momentarily at rest; found from two velocity directions by perpendiculars' },
    { term: 'rolling without slipping', def: 'the contact condition v_contact = 0, forcing ω = v_c/R and making the contact point the IC' },
    { term: 'angular velocity ω', def: 'the body-wide spin rate in rad s⁻¹, sign-carrying (ccw positive by this book\u2019s convention)' },
  ] },
]

const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'relative velocity', latex: 'v_B = v_A + \\omega \\times r_{B/A}', note: 'the construction this lesson runs' },
  { kind: 'formula', name: 'fixed-axis speed', latex: 'v = \\omega\\, r', note: 'every point of the spinning body, by radius' },
  { kind: 'formula', name: 'rolling condition', latex: 'v_c = \\omega R', note: 'the contact point is momentarily at rest' },
  { kind: 'formula', name: 'rim-point speed', latex: 'v_{\\text{rim}}(\\beta) = 2\\omega R\\,\\sin(\\beta/2)', note: 'the chord from the contact point; max 2v_c at the top' },
  { kind: 'formula', name: 'instantaneous center', latex: '\\omega = \\frac{v_A}{d(IC, A)}', note: 'any point donates; ω is body-wide' },
  { kind: 'formula', name: 'ladder constraint read', latex: 'x_A v_A + y_B v_B = 0', note: 'differentiate x_A\u00b2 + y_B\u00b2 = l\u00b2' },
]
