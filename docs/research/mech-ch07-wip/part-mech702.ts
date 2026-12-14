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

const openingBlocks: Block[] = [
  { kind: 'heading', text: 'General Plane Motion: the Velocity Construction' },
  { kind: 'para', text: 'The previous lesson moved a PARTICLE — a point that carries no orientation, whose whole kinematic story fits in one position vector. This lesson hands the same treatment to a RIGID BODY: a shape whose points are mutually locked, so that one angular rate ω now governs an entire field of point velocities at once. The moment a link, a wheel, a ladder or a connecting rod moves in the plane, two questions immediately present themselves: how fast is any chosen point of the body moving, and where — if anywhere — is the body momentarily at rest? The answer to the second question, the instantaneous center, quietly answers the first for every point at once, and the construction that delivers both is this lesson\u2019s whole content.' },
  { kind: 'para', text: 'The engineering payoff is everywhere in the machinery register. The piston\u2019s speed inside a running engine is not a choice — it is FORCED by the crank\u2019s geometry, and a designer who cannot compute it cannot size the gas loads. A rolling wheel\u2019s rim speed decides tyre wear, flange clearance and rail noise. A sliding ladder\u2019s top end accelerates even when its foot moves uniformly — the classic warning that kinematic constraints amplify motion. Every one of these reads in three lines once the construction is in hand: pick a point with a known velocity, add the rotation the body imposes, and close the unknown at the constraint.' },
  { kind: 'callout', tone: 'exam', title: 'What this lesson is not', text: 'This lesson is the VELOCITY layer only — the construction of point velocities on a moving rigid body. The ACCELERATION layer (the Coriolis-priced relative construction, a_t and a_n for rotating points) belongs to ch.8\u2019s kinetics opening, where the forces that demand those accelerations arrive to pay for them. And the physics shelf\u2019s mechanics book owns the particle-level relative-motion register; we cross-reference it honestly and build the body-level machinery it does not need — the tools the theory-of-machines shelf will lean on for links, gears and cams.' },
]
