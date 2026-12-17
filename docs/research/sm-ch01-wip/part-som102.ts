import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som102 — seat 1.2 'Normal, Shear and Bearing Stress' (ENG RUN 20).
 * Every number rides the 134 GREEN pins of scripts/pin_check_sm1.py at the
 * pinned rounding exactly (W1 the handoff rod at 200 MPa tension; W4 the lap
 * joint: bolt area 113.0973 mm², tau 221.0485 MPa single shear and exactly
 * half that in double shear, bearing 208.3333 MPa on the 120 mm² projected
 * rectangle, net 89.2857 MPa on 280 mm² against gross 62.5 MPa on 400 mm²;
 * W5 the tie-rod ladder 500 -> 25.2313 -> 26 -> 530.9292 -> 150.6792 with
 * margin 5.8255 percent and FOS 2.1237; plus the E-variants of the master
 * plan: E1 229.1831 / 114.5916 / 225.0 / 112.5 / 75.0, E2 the clevis read
 * 110.5243, E3 159.1549 per bolt, E4 666.6667 -> 29.1346 -> 30 ->
 * 706.8583 -> 141.4710, E5 the FOS inversion 100 -> 750 -> 30.9019 -> 32 ->
 * 804.2477 -> 93.2548 -> FOS 2.6808).
 * Helper family somB (stems somB, c102, f102), palette c102 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.1
 * register read live from the LC catdir TOC + MIT 2.001 lectures 12-13 +
 * NPTEL IITKGP lectures 2-6 (SOURCE_LOG eng-sm-ch01-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c102 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f102 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somBTxt = (x: number, y: number, s: string, size = 13, color = c102.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somBLine = (x1: number, y1: number, x2: number, y2: number, color = c102.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somBCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBDot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somBArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c102.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const somBArrow = (x1: number, y1: number, x2: number, y2: number, color = c102.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const somBDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c102.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? somBTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : somBTxt(mx, my - off, label, 11.5, color)
  return somBLine(x1, y1, x2, y2, color, 1.2) + somBDot(x1, y1, color, 2.2) + somBDot(x2, y2, color, 2.2) + lbl
}
const somBBadge = (x: number, y: number, label: string, fill = c102.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    somBTxt(x, y + 4.5, label, 11, c102.white, 'middle', '700')
}
const somBHatch = (x: number, y: number, w: number, color = c102.mid): string => {
  const out: string[] = [somBLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(somBLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const somBPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c102.white}" stroke="${c102.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c102.ink}"/>`
const somBNum = (x: number, y: number, n: string, ring = c102.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c102.white}" stroke="${ring}" stroke-width="3"/>` +
  somBTxt(x, y + 4.5, n, 13, c102.ink, 'middle', '700')

/* F1 — the handoff rod's normal-stress readout (W1: 40 kN on 200 mm²). */
function somBF1(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'the handoff rod reads normal stress', 13, c102.ink, 'middle', '700'))
  // the rod, exploded at the imagined cut
  b.push(somBRect(96, 118, 120, 34, c102.panel, c102.ink, 2.5))
  b.push(somBRect(264, 118, 120, 34, c102.panel, c102.ink, 2.5))
  // the cut face forces: tension pulls AWAY from each cut face
  b.push(somBArrow(220, 127, 246, 127, c102.teal, 2.2))
  b.push(somBArrow(260, 143, 234, 143, c102.teal, 2.2))
  b.push(somBTxt(240, 94, 'the cut reveals the internal force', 11, c102.mid))
  b.push(somBTxt(240, 112, 'N = 40 kN', 11.5, c102.teal, 'middle', '700'))
  // the end pulls
  b.push(somBArrow(96, 135, 52, 135, c102.amber, 2.4))
  b.push(somBTxt(70, 120, '40 kN', 11.5, c102.amber, 'middle', '700'))
  b.push(somBArrow(384, 135, 428, 135, c102.amber, 2.4))
  b.push(somBTxt(404, 120, '40 kN', 11.5, c102.amber, 'middle', '700'))
  // length dim + the cross-section zoom
  b.push(somBDim(96, 182, 384, 182, 'L = 2 m', c102.mid, 14))
  b.push(somBRect(448, 88, 80, 80, c102.panel, c102.ink, 1.6, 4))
  b.push(somBTxt(488, 132, 'A', 16, c102.ink, 'middle', '700'))
  b.push(somBTxt(488, 190, 'A = 200 mm²', 11.5, c102.ink, 'middle', '700'))
  b.push(somBTxt(488, 208, 'σ = 200 MPa', 11.5, c102.teal, 'middle', '700'))
  // the readouts
  b.push(somBBadge(280, 236, 'σ = N ÷ A = 200 MPa, tension', c102.teal))
  b.push(somBTxt(280, 266, 'an average — exact because the rod is slender and homogeneous', 11.5, c102.mid))
  b.push(somBTxt(280, 290, 'σ = 40000 N ÷ 200 mm² = 200 N/mm² = 200 MPa', 12, c102.tealInk, 'middle', '700'))
  return somBSvg(560, 300, 'The witness rod pulled by forty kilonewtons at both ends, exploded at the imagined cut to reveal the internal force, with the cross-section of two hundred square millimetres and the average normal stress readout of two hundred megapascals in tension', b.join(''))
}

/* F2 — the lap joint single shear vs the butt splice double shear (W4). */
function somBF2(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'one bolt, two plane censuses', 13, c102.ink, 'middle', '700'))
  b.push(somBLine(280, 40, 280, 300, c102.sep, 1.4, '5 4'))
  // left panel: the lap joint in SINGLE shear
  b.push(somBTxt(130, 48, 'single shear — the lap joint', 12.5, c102.ink, 'middle', '700'))
  b.push(somBRect(40, 70, 160, 36, c102.panel, c102.ink, 2))
  b.push(somBRect(60, 106, 160, 36, c102.panel, c102.ink, 2))
  b.push(somBLine(66, 106, 194, 106, c102.amber, 1.6, '6 4'))
  b.push(somBRect(114, 54, 32, 8, c102.ink, '', 0, 2))
  b.push(somBRect(118, 62, 24, 84, c102.white, c102.ink, 2))
  b.push(somBArrow(40, 88, 14, 88, c102.amber, 2.4))
  b.push(somBTxt(30, 72, 'P', 11.5, c102.amber, 'middle', '700'))
  b.push(somBArrow(220, 124, 246, 124, c102.amber, 2.4))
  b.push(somBTxt(236, 112, 'P', 11.5, c102.amber, 'middle', '700'))
  b.push(somBTxt(130, 158, 'the single shear plane', 11, c102.amber, 'middle', '700'))
  b.push(somBBadge(130, 200, 'τ = V/A = 221.0485 MPa', c102.amber))
  b.push(somBTxt(130, 232, 'one plane carries all of P', 11.5, c102.mid))
  b.push(somBTxt(130, 256, 'A = π d²/4 = 113.0973 mm²', 11.5, c102.tealInk, 'middle', '700'))
  // right panel: the butt splice in DOUBLE shear
  b.push(somBTxt(390, 48, 'double shear — the butt splice', 12.5, c102.ink, 'middle', '700'))
  b.push(somBRect(296, 80, 52, 52, c102.panel, c102.ink, 2))
  b.push(somBRect(348, 86, 84, 40, c102.panel, c102.ink, 2))
  b.push(somBRect(432, 80, 52, 52, c102.panel, c102.ink, 2))
  b.push(somBLine(352, 86, 428, 86, c102.amber, 1.6, '6 4'))
  b.push(somBLine(352, 126, 428, 126, c102.amber, 1.6, '6 4'))
  b.push(somBRect(374, 64, 32, 8, c102.ink, '', 0, 2))
  b.push(somBRect(378, 72, 24, 68, c102.white, c102.ink, 2))
  b.push(somBArrow(296, 106, 266, 106, c102.amber, 2.4))
  b.push(somBTxt(284, 92, 'P/2', 11, c102.amber, 'middle', '700'))
  b.push(somBArrow(484, 106, 514, 106, c102.amber, 2.4))
  b.push(somBTxt(500, 92, 'P/2', 11, c102.amber, 'middle', '700'))
  b.push(somBTxt(316, 62, 'plane 1', 10.5, c102.amber, 'end'))
  b.push(somBTxt(316, 146, 'plane 2', 10.5, c102.amber, 'end'))
  b.push(somBTxt(390, 164, 'the center plate carries P', 11, c102.ink, 'middle', '700'))
  b.push(somBBadge(390, 200, 'τ = P/(2A) = 110.5243 MPa', c102.teal))
  b.push(somBTxt(390, 232, 'two planes share the flow — half each', 11.5, c102.mid))
  b.push(somBTxt(390, 256, 'same pin: A = 113.0973 mm²', 11.5, c102.tealInk, 'middle', '700'))
  b.push(somBTxt(280, 322, 'same force, same pin: the plane census halves the stress', 12, c102.tealInk, 'middle', '700'))
  return somBSvg(560, 340, 'Two joint panels: the lap joint where one shear plane carries the whole force giving 221.0485 megapascals, and the butt splice where two shear planes share the force giving exactly half, 110.5243 megapascals', b.join(''))
}

/* F3 — the bearing contact and the projected d × t rectangle (W4). */
function somBF3(): string {
  const b: string[] = []
  b.push(somBTxt(250, 20, 'bearing stress: the shank against the hole', 13, c102.ink, 'middle', '700'))
  // the plate in side view, section-hatched around the hole
  b.push(somBRect(200, 55, 100, 200, c102.panel, c102.ink, 2.2))
  b.push(somBHatch(204, 88, 92, c102.sep))
  b.push(somBHatch(204, 225, 92, c102.sep))
  b.push(somBCirc(250, 150, 30, c102.white, c102.ink, 2))
  // the shank pressing through, the loaded lower half of the hole
  b.push(somBRect(234, 46, 32, 212, c102.white, c102.teal, 2.4))
  b.push(somBArc(250, 150, 30, Math.PI, 0, c102.amber, 4))
  b.push(somBArrow(250, 26, 250, 44, c102.amber, 2.6))
  b.push(somBTxt(286, 34, 'F = 25 kN', 11.5, c102.amber, 'start', '700'))
  b.push(somBArrow(178, 150, 216, 150, c102.amber, 1.8))
  b.push(somBTxt(174, 154, 'd = 12 mm', 11.5, c102.amber, 'end'))
  b.push(somBTxt(250, 274, 'the shank bears on the lower half of the hole', 11.5, c102.mid))
  // the projected contact rectangle, zoomed
  b.push(somBTxt(412, 110, 'the projected contact area', 11.5, c102.ink, 'middle', '700'))
  b.push(somBLine(286, 180, 366, 176, c102.sep, 1.2, '4 3'))
  b.push(somBRect(370, 148, 85, 52, c102.panel, c102.amber, 2, 4))
  b.push(somBDim(370, 138, 455, 138, 'd = 12 mm', c102.amber, 12))
  b.push(somBDim(468, 148, 468, 200, 't = 10 mm', c102.amber, 12))
  b.push(somBTxt(412, 226, 'd × t = 120 mm²', 11.5, c102.tealInk, 'middle', '700'))
  b.push(somBBadge(250, 300, 'σ_b = F ÷ (d × t) = 208.3333 MPa', c102.amber))
  return somBSvg(540, 320, 'A bolt shank pressing through a plate hole with the bearing contact on the lower half of the hole, and the projected contact rectangle of twelve by ten millimetres giving 208.3333 megapascals', b.join(''))
}

/* F4 — the net versus gross section on the holed plate (W4: 280 vs 400). */
function somBF4(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'the holed plate: net versus gross', 13, c102.ink, 'middle', '700'))
  // the plate in top view, one hole, the net section plane dashed
  b.push(somBRect(60, 110, 300, 80, c102.panel, c102.ink, 2.2))
  b.push(somBCirc(150, 150, 24, c102.white, c102.ink, 2))
  b.push(somBLine(150, 100, 150, 204, c102.mid, 1.4, '5 4'))
  b.push(somBArrow(16, 150, 56, 150, c102.amber, 2.4))
  b.push(somBTxt(30, 136, 'P = 25 kN', 11, c102.amber, 'middle', '700'))
  // gross width on top, the two net runs + the hole below
  b.push(somBDim(60, 96, 360, 96, 'gross width w = 40 mm', c102.mid, 14))
  b.push(somBDim(60, 222, 126, 222, 'net 28', c102.mid, 14))
  b.push(somBDim(174, 222, 360, 222, 'net 28', c102.mid, 14))
  b.push(somBDim(126, 238, 174, 238, 'd = 12', c102.amber, 12))
  // the two honest reads
  b.push(somBBadge(452, 110, 'gross: 400 mm² → 62.5 MPa', c102.green))
  b.push(somBBadge(452, 146, 'net: 280 mm² → 89.2857 MPa', c102.amber))
  b.push(somBTxt(452, 196, 'the hole concentrates the flow', 11.5, c102.mid))
  b.push(somBTxt(210, 272, 'σ_net = 89.2857 vs σ_gross = 62.5 MPa — 1.43× from one hole', 12, c102.tealInk, 'middle', '700'))
  b.push(somBTxt(280, 300, 'the same 25 kN squeezed into 280 mm² instead of 400 mm²', 11.5, c102.mid))
  return somBSvg(560, 320, 'A flat plate in top view carrying twenty-five kilonewtons past one twelve millimetre hole: the gross width forty millimetres reads 62.5 megapascals while the net section of two hundred eighty square millimetres reads 89.2857 megapascals', b.join(''))
}

/* F5 — the design ladder and the factor of safety (W5). */
function somBF5(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'the design ladder and the factor of safety', 13, c102.ink, 'middle', '700'))
  b.push(somBArrow(26, 50, 26, 262, c102.mid, 2))
  const rows: { y: number; text: string; badge: string; rail: string; fill: string; ink: string }[] = [
    { y: 58, text: 'required area: A_req = F ÷ σ_allow', badge: '500 mm²', rail: c102.amber, fill: c102.panel, ink: c102.ink },
    { y: 106, text: 'required diameter: d_req = √(4 A_req ÷ π)', badge: '25.2313 mm', rail: c102.amber, fill: c102.panel, ink: c102.ink },
    { y: 154, text: 'the catalogue step-up: next standard size', badge: 'd = 26 mm', rail: c102.amber, fill: c102.amber, ink: c102.white },
    { y: 202, text: 'actual area: A = π · 26² ÷ 4', badge: '530.9292 mm²', rail: c102.teal, fill: c102.panel, ink: c102.ink },
    { y: 250, text: 'actual stress: σ_act = F ÷ A', badge: '150.6792 MPa', rail: c102.teal, fill: c102.panel, ink: c102.ink },
  ]
  for (const r of rows) {
    b.push(somBRect(40, r.y - 16, 330, 32, r.fill, '', 0, 6))
    b.push(somBRect(40, r.y - 16, 6, 32, r.rail, '', 0, 6))
    b.push(somBTxt(56, r.y + 4, r.text, 11.5, r.ink, 'start', r.fill === c102.amber ? '700' : '600'))
    b.push(somBBadge(460, r.y, r.badge, r.rail))
  }
  b.push(somBTxt(280, 296, 'σ_act = 150.6792 ≤ 160 MPa — margin 5.8255% under the allowance', 12, c102.teal, 'middle', '700'))
  b.push(somBTxt(280, 316, 'FOS = σ_y ÷ σ_act = 320 ÷ 150.6792 = 2.1237 ≥ the required 2', 11.5, c102.tealInk, 'middle', '700'))
  return somBSvg(560, 330, 'A five rung design ladder from the required area of five hundred square millimetres through the required diameter 25.2313 millimetres, the catalogue step to twenty-six millimetres, the actual area 530.9292 and the actual stress 150.6792 megapascals with the factor of safety 2.1237', b.join(''))
}

/* F6 — the whole connection census: every stress annotated on one joint. */
function somBF6(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'one joint, every stress read', 13, c102.ink, 'middle', '700'))
  b.push(somBTxt(280, 64, 'the honest ranking: τ > bearing > net > gross', 11.5, c102.tealInk, 'middle', '700'))
  // the lap joint in side view
  b.push(somBRect(100, 96, 200, 36, c102.panel, c102.ink, 2))
  b.push(somBRect(120, 132, 200, 36, c102.panel, c102.ink, 2))
  b.push(somBCirc(200, 114, 12, c102.white, c102.ink, 1.6))
  b.push(somBCirc(200, 150, 12, c102.white, c102.ink, 1.6))
  b.push(somBLine(124, 132, 296, 132, c102.amber, 1.6, '6 4'))
  b.push(somBRect(190, 80, 20, 108, c102.white, c102.teal, 2.2))
  b.push(somBRect(182, 72, 36, 8, c102.ink, '', 0, 2))
  // the keyed dots: amber shear plane, green bearing, teal net section
  b.push(somBDot(160, 132, c102.amber, 3.5))
  b.push(somBDot(190, 152, c102.green, 3.5))
  b.push(somBDot(188, 114, c102.teal, 3.5))
  b.push(somBDot(212, 114, c102.teal, 3.5))
  b.push(somBArrow(100, 114, 66, 114, c102.amber, 2.4))
  b.push(somBTxt(70, 100, 'P = 25 kN', 11, c102.amber, 'middle', '700'))
  b.push(somBArrow(320, 150, 354, 150, c102.amber, 2.4))
  b.push(somBTxt(338, 166, 'P', 11, c102.amber, 'middle', '700'))
  // the census legend
  b.push(somBBadge(280, 210, 'shear on the shank plane: τ = 221.0485 MPa', c102.amber))
  b.push(somBBadge(280, 244, 'bearing on the d × t rectangle: σ_b = 208.3333 MPa', c102.green))
  b.push(somBBadge(280, 278, 'net on the holed section: σ_net = 89.2857 MPa', c102.teal))
  b.push(somBBadge(280, 308, 'gross on the full plate: σ = 62.5 MPa', c102.ink))
  return somBSvg(560, 340, 'A lap joint with one bolt carrying twenty-five kilonewtons and every stress read at once: shear 221.0485 on the shank plane, bearing 208.3333 on the projected rectangle, net 89.2857 on the holed section and gross 62.5 on the full plate', b.join(''))
}

/* S1 — the lap-joint stress readout at the asked numbers (exercise figure). */
function somBS1(): string {
  const b: string[] = []
  b.push(somBTxt(270, 24, 'the lap-joint readout at the asked numbers', 13, c102.ink, 'middle', '700'))
  // the plate in top view with the bolt pinned at the hole
  b.push(somBRect(70, 80, 180, 80, c102.panel, c102.ink, 2.2))
  b.push(somBCirc(140, 120, 14, c102.white, c102.ink, 2))
  b.push(somBPin(140, 120))
  b.push(somBLine(140, 68, 140, 172, c102.mid, 1.4, '5 4'))
  b.push(somBArrow(14, 120, 64, 120, c102.amber, 2.4))
  b.push(somBTxt(39, 106, 'P = 25 kN', 11, c102.amber, 'middle', '700'))
  b.push(somBDim(70, 190, 126, 190, 'net 28', c102.mid, 12))
  b.push(somBDim(154, 190, 250, 190, 'net 28', c102.mid, 12))
  b.push(somBDim(126, 216, 154, 216, 'd = 12', c102.amber, 10))
  // the readout rows
  const rows: { y: number; label: string; value: string; color: string }[] = [
    { y: 70, label: 'bolt area π d²/4', value: '113.0973 mm²', color: c102.tealInk },
    { y: 104, label: 'shear on one plane', value: 'τ = 221.0485 MPa', color: c102.amber },
    { y: 138, label: 'bearing on d × t', value: 'σ_b = 208.3333 MPa', color: c102.green },
    { y: 172, label: 'net (w − d) t', value: 'σ_net = 89.2857 MPa', color: c102.teal },
    { y: 206, label: 'gross w × t', value: '62.5 MPa', color: c102.mid },
  ]
  for (const r of rows) {
    b.push(somBTxt(290, r.y, r.label, 11.5, c102.ink, 'start'))
    b.push(somBTxt(528, r.y, r.value, 11.5, r.color, 'end', '700'))
  }
  for (const y of [82, 116, 150, 184]) b.push(somBLine(280, y, 536, y, c102.sep, 1.2))
  b.push(somBTxt(270, 290, 'one load, four reads — the honest ranking τ > σ_b > σ_net > σ_gross', 12, c102.tealInk, 'middle', '700'))
  return somBSvg(540, 320, 'The lap joint of the exercise read out: bolt area 113.0973 square millimetres, shear 221.0485, bearing 208.3333, net 89.2857 and gross 62.5 megapascals, ranked honestly from shank to full plate', b.join(''))
}

/* S2 — the tie-rod design ladder as a serpentine flow (exercise figure). */
function somBS2(): string {
  const b: string[] = []
  b.push(somBTxt(270, 24, 'the tie-rod design ladder', 13, c102.ink, 'middle', '700'))
  const box = (x: number, y: number, w: number, l1: string, l2: string, fill: string, ink: string): void => {
    b.push(somBRect(x, y, w, 54, fill, fill === c102.teal ? '' : c102.ink, 2, 6))
    b.push(somBTxt(x + w / 2, y + 22, l1, 11, ink))
    b.push(somBTxt(x + w / 2, y + 40, l2, 11.5, ink, 'middle', '700'))
  }
  b.push(somBNum(115, 50, '1'))
  box(40, 66, 150, 'required area', 'A_req = 500 mm²', c102.panel, c102.tealInk)
  b.push(somBArrow(190, 93, 204, 93, c102.mid, 2))
  b.push(somBNum(279, 50, '2'))
  box(204, 66, 150, 'required diameter', 'd_req = 25.2313 mm', c102.panel, c102.tealInk)
  b.push(somBArrow(354, 93, 368, 93, c102.mid, 2))
  b.push(somBNum(442, 50, '3'))
  box(368, 66, 148, 'catalogue step-up', 'take d = 26 mm', c102.teal, c102.white)
  b.push(somBArrow(442, 120, 442, 146, c102.mid, 2))
  b.push(somBNum(350, 132, '4'))
  box(368, 146, 148, 'actual area', 'A = 530.9292 mm²', c102.panel, c102.tealInk)
  b.push(somBArrow(368, 173, 354, 173, c102.mid, 2))
  b.push(somBNum(146, 132, '5'))
  box(160, 146, 194, 'actual stress', '150.6792 MPa ≤ 160', c102.panel, c102.tealInk)
  b.push(somBTxt(257, 222, 'margin 5.8255% under the allowance', 11, c102.mid))
  b.push(somBTxt(270, 250, 'FOS = 320 ÷ 150.6792 = 2.1237 — the rod is twice-safe at yield', 11.5, c102.teal, 'middle', '700'))
  b.push(somBTxt(270, 300, 'analysis prices what exists; design dimensions what does not', 11.5, c102.mid))
  return somBSvg(540, 330, 'A five step serpentine ladder for the tie rod: required area 500 square millimetres, required diameter 25.2313 millimetres, catalogue diameter twenty-six, actual area 530.9292 and actual stress 150.6792 megapascals with margin 5.8255 percent and factor of safety 2.1237', b.join(''))
}

/* ================================================================== */
/* lesson 1.2 — som102 'Normal, Shear and Bearing Stress'              */
/* ================================================================== */
export const lessonSom102: Lesson = {
  id: 'som-normal-shear-bearing-stress',
  number: '1.2',
  title: 'Normal, Shear and Bearing Stress',
  concepts: ['normal stress', 'shearing stress', 'bearing stress', 'single and double shear', 'net section', 'factor of safety'],
  objectives: [
    'Compute the average normal stress σ = N/A on a plane section cut perpendicular to a member’s axis, and say honestly when that average is the exact stress: lesson 1.1’s witness rod carrying 40 kN over 200 mm² re-reads here as 200 MPa tension — re-derived, not quoted.',
    'Price a bolt in shear both ways: τ = V/A on one plane (221.0485 MPa when 25 kN rides a 12 mm shank of area 113.0973 mm²) and exactly half that (110.5243 MPa) when the butt splice shares the flow across two planes — the plane census, not the bolt count, decides.',
    'Read bearing stress on the projected contact rectangle d × t rather than the curved shank surface: 25000 N over 120 mm² gives 208.3333 MPa, and you can defend why the projection is the honest average of the contact flow.',
    'Compare the net and gross sections through a hole — (40 − 12) × 10 = 280 mm² against 400 mm², so 89.2857 MPa against 62.5 MPa — and rank a whole connection honestly: shear first, then bearing, then net, then gross.',
    'Run the design ladder from load to catalogue diameter: A_req = F/σ_allow = 500 mm², d_req = 25.2313 mm, step up to the catalogue’s d = 26 mm, then audit the landed stress 150.6792 MPa against the 160 MPa allowance — margin 5.8255% under.',
    'Define the factor of safety in both directions, σ_allow = σ_y/FOS and FOS = σ_y/σ_act, and verify the tie-rod twice: required 2 at yield 320 MPa with the 160 MPa allowance, actual 2.1237 on the as-built rod.',
  ],
  prerequisites: ['som-sectioning-internal-forces'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ==================== opening ==================== */
    { kind: 'heading', text: 'Three ratios, one idea' },
    { kind: 'para', text: 'Lesson 1.1 taught the move that makes stress discussable: cut the body, keep one piece in equilibrium, and the internal force on the cut face steps into the open. But a force alone is not yet a design quantity. A 40 kN pull is routine business for a thick steel tie and ruinous for a thin wire — the force needs a reference scale, and the body itself supplies one: the area of the cut. Divide the internal force by the area that carries it and the result is the stress, the intensity of the force flow, measured in newtons per square millimetre. That intensity, not the raw force, is what materials respond to and what handbooks bound.' },
    { kind: 'para', text: 'This lesson watches one and the same cut under three costumes, and each costume gets its own ratio because the force and the area both change character. When the internal force acts perpendicular to the cut face it is called a normal force and its intensity is the normal stress. When the force acts parallel to the face — the flow sliding along the cut like a deck of cards shearing — it is a shearing force and its intensity is the shearing stress. And when the force is transmitted by press-fit contact between two bodies, as a bolt shank pressing against the inside of a hole, the intensity on the contact surface is the bearing stress. Three ratios, one habit: name the surface the force rides on, then divide.' },
    { kind: 'figure', caption: 'Figure 1 — lesson 1.1’s handoff rod, cut and exploded: the 40 kN flow divides by the 200 mm² section to give the average normal stress 200 MPa. Tension pulls away from each cut face; the average is exact here because the rod is slender and homogeneous.', svg: somBF1() },
    { kind: 'para', text: 'A convention rides along from lesson 1.1 and now earns its keep. Normal stress carries a sign: tension (the material pulled, the force pointing away from the cut face) is positive; compression (the material pushed, the force pointing into the face) is negative. Shearing stress carries no such global sign in this chapter — what matters first is its magnitude and the plane it rides. The three sections that follow define each stress formally, derive its ratio, and then read one honest witness apiece, because the fastest way to own a definition is to compute it on a body you already trust.' },

    /* ==================== section 1: normal stress ==================== */
    { kind: 'heading', text: 'Normal stress on a plane section' },
    { kind: 'callout', tone: 'definition', title: 'Normal stress', text: 'A bar is said to carry uniform normal stress σ on a plane section if the resultant N of the internal forces on that section acts perpendicular to it and the intensity is constant across it. Thus σ = N/A, with N the normal force on the cut and A its area; σ is positive in tension and negative in compression.' },
    { kind: 'para', text: 'The definition says uniform, and the honesty of that word is the section’s real lesson. What the method of sections actually delivers is a resultant force N, distributed over the cut face by some pattern the cut alone cannot reveal. What the ratio σ = N/A delivers is the average of that pattern. The two coincide only when the distribution is flat — and that is exactly the situation of the slender homogeneous rod: Saint-Venant’s principle says that far enough from the points where the load is applied, the stress flow evens out across the section, and for a long thin bar “far enough” is a short distance. The average is then not an approximation to tolerate but the exact answer, and it is exact for a structural reason, not a lucky one.' },
    {
      kind: 'derivation',
      title: 'From the cut to the average stress',
      statement: 'Claim: the ratio σ = N/A is the average over the cut face of the local stress intensity, and it is the exact stress wherever that intensity is uniform.',
      steps: [
        { label: 'The local view', explanation: 'Cut the bar and pick an area element ΔA of the cut face. The material on one side pushes or pulls the element with a small resultant ΔF, which may be decomposed into a part perpendicular to the face and a part parallel to it.' },
        { label: 'The intensity', explanation: 'The normal intensity on the element is the quotient ΔF (perpendicular) divided by ΔA — force per area, the only intensity a force can wear on a surface.' },
        { label: 'The average', explanation: 'Summing the perpendicular parts over the whole face recovers the resultant N, so dividing N by the total area A produces the area-averaged intensity: the mean of the local pattern, weighted by area.' },
        { label: 'When average equals actual', explanation: 'If the local intensity is the same on every element — the uniform distribution — the mean of a constant is the constant, and the average IS the stress pointwise.' },
        { label: 'The structural guarantee', explanation: 'Uniformity is not assumed but engineered by nature in the slender homogeneous member away from load-application points: the flow lines straighten, the distribution flattens, and σ = N/A reads the true stress.' },
      ],
      result: 'Hence $\\sigma_{\\text{avg}} = \\dfrac{N}{A}$ — exact on the slender homogeneous rod, an honest area-average everywhere else.',
    },
    { kind: 'para', text: 'The unit bridge deserves one deliberate line, because every number in this book walks across it. One pascal is one newton per square metre — a feeble unit for steel, which carries of order a hundred million of them. Engineering therefore rides the megapascal, and the bridge is exact: $1\\ \\text{MPa} = 1\\ \\text{N/mm}^2$. A stress computed as newtons over square millimetres is already in megapascals, no conversion, no factor of a thousand misplaced. The modulus of lesson 1.1’s rod, 200 GPa, walks the same bridge: 200000 MPa.' },
    { kind: 'example', title: 'Illustration 1 — the handoff rod reads its normal stress', steps: [
      'The witness from lesson 1.1: a slender homogeneous rod of cross-section A = 200 mm² and length 2 m, pulled at both ends by F = 40 kN, modulus E = 200 GPa.',
      'Cut the rod anywhere between the end fittings and keep the left piece: equilibrium of a piece carrying one end pull gives the internal normal force N = 40 kN, tension, pointing away from the cut face.',
      'Take the ratio: $\\sigma = N/A = 40000/200 = 200\\ \\text{N/mm}^2 = 200\\ \\text{MPa}$ — positive by the tension convention.',
      'Check the elasticity chain of lesson 1.1 against it: $\\varepsilon = \\sigma/E = 200/200000 = 0.001$, and the stretch $\\delta = \\varepsilon L = 0.001 \\times 2000 = 2.000\\ \\text{mm}$ — the same digits, now earned as consequences of a stress rather than quoted as a doorstep.',
      'Sanity-read the result: 200 MPa is comfortably ordinary for structural steel, whose yield sits several times higher — the rod carries its load with room to spare, which is what a real design would then make precise.',
    ], answer: 'σ = 200 MPa tension; ε = 0.001 and δ = 2.000 mm follow.' },
    { kind: 'callout', tone: 'insight', title: 'The average-stress honesty', text: 'σ = N/A is an average — it prices the whole cut face with one number and so hides whatever hills and valleys the local distribution holds. On the slender homogeneous rod the hills are absent far from the grips and the average is exact. On a short stubby block, or right at a grip, a hole, or a sudden change of section, the local stress can rise well above the average, and that peak is a different (later-chapter) story. Say “average” when you mean average; claim “the stress” only where uniformity is earned.' },

    /* ==================== section 2: shearing stress ==================== */
    { kind: 'heading', text: 'Shearing stress and the plane census' },
    { kind: 'para', text: 'Slide two blocks past each other and the contact between them carries a force parallel to the surface, not perpendicular to it. Inside a member the same thing happens wherever the internal resultant lies IN the cut plane instead of perpendicular to it: a bolt connecting two overlapping plates is the canonical case, because the plates pull it in opposite directions along the interface between them. The intensity of that parallel force flow is the shearing stress, and its formula wears the same divide-by-area shape as the normal stress — but the plane it divides by is chosen with care, and choosing it wrong is the classic error of the whole chapter.' },
    { kind: 'callout', tone: 'definition', title: 'Shearing stress', text: 'A member is said to carry average shearing stress τ on a plane section if the resultant V of the internal forces on that section acts parallel to it. Thus τ = V/A, with V the shear force on the plane and A its area. The plane itself is part of the answer: the same bolt may be cut on one plane or on two, and the census of planes sets the number.' },
    {
      kind: 'derivation',
      title: 'Why double shear halves the stress',
      statement: 'Claim: the same bolt carrying the same force P reads τ = P/A when cut on one shear plane and τ = P/2A when the connection presents two shear planes — exactly half.',
      steps: [
        { label: 'Single shear', explanation: 'In the lap joint the two plates overlap and pull the shank in opposite directions along one interface. Cut the shank on that interface: equilibrium of either plate gives V = P on the single plane, so the average is P over the shank area.' },
        { label: 'Double shear', explanation: 'In the butt splice a center plate is sandwiched between two outer plates. Cut the shank on BOTH interfaces and keep the center piece: the center plate pulls with P on one side, so the two cut faces must together supply P — and by symmetry each carries P/2.' },
        { label: 'The ratio', explanation: 'Each plane now divides P/2 by the same shank area A, giving P over twice A. The denominator doubled, so the stress halved — arithmetic, once the equilibrium is honest about how many planes share the flow.' },
        { label: 'The census rule', explanation: 'Count shear PLANES, not bolts: the stress is the force on one plane divided by that plane’s area, and every connection must state its plane count before any number is quoted.' },
      ],
      result: 'Hence $\\tau_{\\text{single}} = \\dfrac{P}{A}$ and $\\tau_{\\text{double}} = \\dfrac{P}{2A} = \\tfrac{1}{2}\\,\\tau_{\\text{single}}$ — the plane census halves the read.',
    },
    { kind: 'para', text: 'The witness joint of this lesson is a lap joint carrying P = 25 kN through one bolt of shank diameter d = 12 mm connecting plates 10 mm thick and 40 mm wide. Nothing about it is exotic — which is precisely why every one of its numbers is worth owning. The shank’s cross-section is circular, so its area is π d²/4: with d = 12 that is π × 144/4 = 113.0973 mm². Cutting the shank on the single interface between the plates and balancing either plate gives V = P = 25 kN on that one plane, so the average shearing stress is 25000/113.0973 = 221.0485 MPa. Read that number twice: it is larger than the 200 MPa the much-slower lesson-1.1 rod carried in tension, because a 12 mm circle hides far less steel than a 200 mm² rod section.' },
    { kind: 'example', title: 'Illustration 2 — one bolt, two shear censuses', steps: [
      'The lap joint of the witness: P = 25 kN, one bolt d = 12 mm, plate thickness t = 10 mm, width w = 40 mm. Shank area $A = \\pi d^2/4 = \\pi \\times 144/4 = 113.0973\\ \\text{mm}^2$.',
      'Census (i), single shear: the lap overlap presents ONE interface, the cut there carries V = 25 kN, so $\\tau = 25000/113.0973 = 221.0485\\ \\text{MPa}$.',
      'Census (ii), double shear: rebuild the same flow as a butt splice — a center plate gripped by two outer plates through the same 12 mm pin. Two interfaces now cut the shank, the center piece’s equilibrium gives 12.5 kN per plane, and $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$.',
      'Compare: 110.5243 is exactly half of 221.0485 — not approximately, but exactly, because the same force divides by the same area twice over.',
      'The design moral: if shear governs, the butt splice buys a factor of two with geometry alone, before any richer bolt is specified.',
    ], answer: 'single shear τ = 221.0485 MPa; double shear τ = 110.5243 MPa — exactly half.' },
    { kind: 'para', text: 'For example, the same 25 kN flow can be arranged three ways through the same 12 mm pin, and the plane census prices each:', },
    { kind: 'list', marker: 'roman', items: [
      '(i) the lap joint, one plane: V = 25 kN on A = 113.0973 mm², reading τ = 221.0485 MPa;',
      '(ii) the butt splice, two planes: 12.5 kN on each plane, reading τ = 110.5243 MPa — the halved read;',
      '(iii) the clevis, also two planes: the pin is gripped by two outer lugs around a center tongue, and the read is the same 110.5243 MPa — different hardware, identical census.',
    ] },
    { kind: 'figure', caption: 'Figure 2 — the lap joint’s single shear plane (left) against the butt splice’s two planes (right): the same 25 kN through the same 113.0973 mm² shank reads 221.0485 MPa once and 110.5243 MPa twice-halved. Count planes, not bolts.', svg: somBF2() },
    { kind: 'callout', tone: 'warn', title: 'Count planes, not bolts', text: 'The classic slip is quoting the single-shear stress for a double-shear connection, or halving a read that was never shared. Before any τ is computed, draw the cut: how many parallel planes must slide for the joint to fail? One plane inherits the whole force; two planes split it. A clevis and a butt splice are different machines that share one census — two planes, half the stress.' },

    /* ==================== section 3: bearing stress ==================== */
    { kind: 'heading', text: 'Bearing stress on projected contact' },
    { kind: 'para', text: 'A third costume appears wherever force passes between two bodies through contact rather than through a cut: the bolt shank presses against the lower half of the hole it fills, a column bears on its base plate, a wheel bears on its rail. The contact is a surface, curved on the shank and curved on the hole, and the pressure on it is anything but flat — it peaks where the parts first meet and eases around the flanks. The design quantity is the average intensity of that contact flow, named the bearing stress, and its area is chosen by one deliberate convention: the projected area.' },
    { kind: 'callout', tone: 'definition', title: 'Bearing stress', text: 'Two bodies are said to carry bearing stress σ_b on a contact surface if the force F between them is transmitted by pressure on that surface and the intensity is averaged over the surface’s PROJECTION on the plane perpendicular to F. Thus σ_b = F/A_p; for a shank of diameter d bearing in a plate of thickness t, A_p = d × t.' },
    {
      kind: 'derivation',
      title: 'The projected area d × t',
      statement: 'Claim: the honest area for averaging the bolt-on-hole contact flow is the projected rectangle of width equal to the shank diameter d and depth equal to the plate thickness t.',
      steps: [
        { label: 'The contact surface', explanation: 'The shank touches the hole over a half-cylindrical surface of diameter d and length t — a curved, narrow band whose local pressure varies around the arc.' },
        { label: 'The projection', explanation: 'Project that curved band onto the plane containing the plate’s thickness and perpendicular to the bearing force: every point of the band maps onto a rectangle of width d (the shank’s projected width) and depth t (the plate’s thickness).' },
        { label: 'Why the projection is honest', explanation: 'The resultant F must pass through the projected rectangle no matter how the pressure redistributes around the arc, so F divided by d × t is the area-average of the actual contact flow — an average that cannot be flattered by assuming where the pressure sits.' },
        { label: 'The contrast', explanation: 'Averaging over the curved surface itself would smear the same force over a longer area and report a smaller stress — a flattered number with no equilibrium meaning.' },
      ],
      result: 'Hence $\\sigma_b = \\dfrac{F}{d\\,t}$ — the projected rectangle, never the curved shank surface.',
    },
    { kind: 'para', text: 'Run the witness joint’s third read. The shank bears on the plate over the projected rectangle d × t = 12 × 10 = 120 mm², so the bearing stress is 25000/120 = 208.3333 MPa. Two observations earn their keep. First, this is smaller than the single-shear read 221.0485 MPa — the plate’s 120 mm² of projected steel out-votes the shank’s 113.0973 mm² circle — but not by much, and either could govern once real allowances are attached. Second, the number is an average with the same honesty the normal stress wore: the true pressure peaks where the shank first bites the hole and falls around the flanks, and the single figure 208.3333 MPa prices the whole contact flow with one number. Design uses that average because it is the quantity equilibrium guarantees; the peak is a stress-concentration story, told properly in a later chapter.' },
    { kind: 'figure', caption: 'Figure 3 — the bearing read: the 12 mm shank pressing the lower half of its hole, section-hatched around the contact, with the projected d × t rectangle (120 mm²) zoomed to the right. The bearing average 208.3333 MPa rides the projection, never the curved surface.', svg: somBF3() },
    { kind: 'callout', tone: 'warn', title: 'Never the curved surface', text: 'The tempting slip is dividing the bearing force by the curved half-cylinder of shank-on-hole contact, because that surface “looks like” what touches. The result is a smaller, flattered stress with no claim on equilibrium — the resultant force does not pass through that curved area’s average. Bearing area means the projection: diameter times thickness, d × t, always.' },

    /* ==================== section 4: net versus gross ==================== */
    { kind: 'heading', text: 'The hole concentrates the flow: net and gross' },
    { kind: 'para', text: 'The bolt is not the only member of the joint that works for a living. The plate itself carries the same 25 kN past the hole, and the hole removes steel from exactly the section the flow must cross. Two reads of the plate are now in play. The gross section prices the full plate as if the hole were not there: width times thickness. The net section prices the plate along the plane the hole actually weakens: the width MINUS the hole diameter, times the thickness. The tension flow, forced through the narrowed straits on either side of the hole, reads the net number — and the ratio between the two reads is the joint’s own measure of what one hole costs.' },
    {
      kind: 'derivation',
      title: 'Net section through the hole',
      statement: 'Claim: on the plane through the hole’s center, the plate’s carrying area is the net area (w − d) × t, and the tension stress there is P divided by that net area.',
      steps: [
        { label: 'The gross read', explanation: 'Away from the hole the plate’s section is the full rectangle of width w and thickness t, and the average tension stress is P over w × t — the stress the flow would wear if nothing narrowed.' },
        { label: 'The cut through the hole', explanation: 'Now cut on the vertical plane through the hole’s center. On that plane the hole contributes no material — the carrying width is w minus the hole diameter d, and the thickness is unchanged.' },
        { label: 'The net read', explanation: 'The same resultant P now divides by the smaller area (w − d) × t, so the net stress exceeds the gross by the ratio w/(w − d) — the hole’s own concentration factor on this plane.' },
        { label: 'The honest use', explanation: 'The net read, not the gross, is the plate’s capacity number on the holed plane: the flow has no choice but to pass the straits, and the straits set the price.' },
      ],
      result: 'Hence $\\sigma_{\\text{net}} = \\dfrac{P}{(w-d)\\,t} > \\dfrac{P}{w\\,t} = \\sigma_{\\text{gross}}$ — the hole concentrates the flow.',
    },
    { kind: 'para', text: 'The witness plate pays this bill in full view. Gross: w × t = 40 × 10 = 400 mm², reading 25000/400 = 62.5 MPa — a leisurely average with the hole ignored. Net: (w − d) × t = (40 − 12) × 10 = 280 mm², reading 25000/280 = 89.2857 MPa — one hole, and the plate’s working stress jumps by the factor 40/28 = 1.43. The four reads of the whole joint can now be ranked honestly, because they all price the same 25 kN: the shank’s shear 221.0485 MPa, the plate’s bearing 208.3333 MPa, the net section 89.2857 MPa, the gross 62.5 MPa. If a single allowable stress were applied to this joint, shear would govern first and bearing second — and a designer who had only priced the gross section would have flattered the joint by a factor of nearly three and a half.' },
    { kind: 'figure', caption: 'Figure 4 — the holed plate in top view: gross width 40 mm reading 62.5 MPa against the net 28 mm runs reading 89.2857 MPa. The dashed plane through the hole is where the flow narrows; the badges carry both reads.', svg: somBF4() },
    { kind: 'callout', tone: 'insight', title: 'The honest ranking of the joint', text: 'Four surfaces price the same 25 kN, and ranking them is the joint’s physical exam: τ = 221.0485 on the shank plane > σ_b = 208.3333 on the projected rectangle > σ_net = 89.2857 on the holed plane > σ_gross = 62.5 on the full plate. The ranking is the checklist for ANY pinned joint — read all four, then let the smallest allowable decide which one governs. Skipping a read is how joints fail in the surface nobody computed.' },
    { kind: 'table', caption: 'The witness joint’s four reads — all carrying the same P = 25 kN (bolt d = 12 mm, plate t = 10 mm, width w = 40 mm)', head: ['surface', 'area rule', 'area (mm²)', 'stress (MPa)'], rows: [
      ['shank, single shear', 'π d²/4', '113.0973', 'τ = 221.0485'],
      ['shank, double shear', 'two planes of π d²/4', '113.0973 each', 'τ = 110.5243'],
      ['bearing on the plate', 'd × t', '120', 'σ_b = 208.3333'],
      ['net section', '(w − d) × t', '280', 'σ_net = 89.2857'],
      ['gross section', 'w × t', '400', 'σ = 62.5'],
    ] },
    { kind: 'example', title: 'Illustration 3 — the method transfers: a lighter joint read four ways', steps: [
      'A lighter lap joint carries P = 18 kN through one d = 10 mm bolt in plates t = 8 mm thick, w = 30 mm wide; every rule is unchanged, so every read transfers.',
      'Shank area: $A = \\pi \\times 100/4 = 78.5398\\ \\text{mm}^2$; single shear gives $\\tau = 18000/78.5398 = 229.1831\\ \\text{MPa}$, double shear exactly half at 114.5916 MPa.',
      'Bearing: the projected rectangle is d × t = 10 × 8 = 80 mm², so $\\sigma_b = 18000/80 = 225.0\\ \\text{MPa}$ — here bearing nearly catches the shear.',
      'Net: (30 − 10) × 8 = 160 mm² reads 112.5 MPa; gross: 30 × 8 = 240 mm² reads 75.0 MPa.',
      'Rank: 229.1831 > 225.0 > 112.5 > 75.0 — the same order as the witness, but the margin between the top two has shrunk to a few megapascals, which is exactly the kind of fact that decides which member to upsize.',
    ], answer: 'τ = 229.1831 (double 114.5916), σ_b = 225.0, σ_net = 112.5, σ_gross = 75.0 MPa — shear governs, bearing close behind.' },

    /* ==================== section 5: analysis versus design ==================== */
    { kind: 'heading', text: 'Analysis versus design: the tie-rod ladder' },
    { kind: 'para', text: 'Everything so far has been analysis: a body was GIVEN, and the lesson priced its stresses. Design runs the same algebra backwards. The allowable stress is given — the material’s consent, handed over by the code or the factor of safety — and the AREA is the unknown: how much steel must the section carry so the working stress lands under the allowance? One division answers it. A second step converts the required area into a required diameter for a round tie, and a third, very human step acknowledges that rods come from catalogues, not from formulas: the required diameter is rounded UP to the next stocked size, and the as-built rod is then re-analysed to confirm what was bought. Analysis prices what exists; design dimensions what does not; the catalogue arbitrates between them.' },
    {
      kind: 'derivation',
      title: 'The design ladder',
      statement: 'Claim: a member carrying force F under allowable stress σ_allow needs area F/σ_allow, hence diameter √(4F/πσ_allow), and the as-built diameter must then be audited back down to a stress.',
      steps: [
        { label: 'The inequality', explanation: 'Design demands the actual stress not exceed the allowance: the working force divided by the (unknown) area must stay at or under σ_allow.' },
        { label: 'The required area', explanation: 'Solving the inequality for the area gives its smallest legal value: force divided by allowable stress — any smaller area would push the working stress past the consent line.' },
        { label: 'The required diameter', explanation: 'For a round tie the area is π d²/4, so equating it to the required area and solving for d gives the diameter the algebra demands — usually some inconvenient decimal.' },
        { label: 'The catalogue step', explanation: 'Real rods come in stocked diameters, so the design rounds UP to the next available size — never down, because rounding down shrinks the area below the required value.' },
        { label: 'The audit', explanation: 'The as-built diameter gives the as-built area, and the actual stress is force divided by that area; the margin measures how far under the allowance the catalogue step landed.' },
      ],
      result: 'Hence $A_{\\text{req}} = \\dfrac{F}{\\sigma_{\\text{allow}}}$, $d_{\\text{req}} = \\sqrt{\\dfrac{4\\,A_{\\text{req}}}{\\pi}}$, then round UP and audit: $\\sigma_{\\text{act}} = \\dfrac{F}{A_{\\text{act}}} \\le \\sigma_{\\text{allow}}$.',
    },
    { kind: 'example', title: 'Illustration 4 — design the tie-rod, then audit it', steps: [
      'The brief: a round steel tie-rod must carry F = 80 kN under an allowable stress of 160 MPa; choose its diameter.',
      'Required area: $A_{\\text{req}} = 80000/160 = 500\\ \\text{mm}^2$ — the smallest legal section.',
      'Required diameter: $d_{\\text{req}} = \\sqrt{4 \\times 500/\\pi} = 25.2313\\ \\text{mm}$ — the algebra’s decimal, no stocked rod’s number.',
      'Catalogue step: round UP to d = 26 mm, giving $A = \\pi \\times 676/4 = 530.9292\\ \\text{mm}^2$ — 30.9292 mm² more steel than the minimum, bought by one catalogue notch.',
      'Audit: $\\sigma_{\\text{act}} = 80000/530.9292 = 150.6792\\ \\text{MPa} \\le 160$; the margin is $(160 - 150.6792)/160 = 5.8255\\%$ under the allowance — the design closes with room to spare.',
    ], answer: 'd = 26 mm; A = 530.9292 mm²; σ_act = 150.6792 MPa; margin 5.8255%.' },
    { kind: 'figure', caption: 'Figure 5 — the design ladder and the factor of safety, rung by rung: 500 mm² required, 25.2313 mm demanded, 26 mm stocked, 530.9292 mm² as-built, 150.6792 MPa landed — margin 5.8255%, FOS 2.1237 against the required 2.', svg: somBF5() },
    { kind: 'heading', text: 'The factor of safety' },
    { kind: 'para', text: 'The allowance 160 MPa did not fall from the sky; it is the material’s yield strength discounted for ignorance and consequence. The factor of safety is the discount stated as a ratio, and it runs in two directions that the ladder uses back to back. Design direction: the allowable stress is the yield strength DIVIDED by the required factor of safety. Audit direction: the actual factor of safety is the yield strength divided by the actual working stress — how many times over the rod could carry its load before first yield. The two directions must agree, and watching them agree is the final gate of any design.' },
    {
      kind: 'derivation',
      title: 'Allowable stress and the factor of safety',
      statement: 'Claim: with yield strength σ_y and required factor of safety FOS, the allowable stress is σ_y/FOS; conversely the achieved factor of safety is σ_y/σ_act.',
      steps: [
        { label: 'The design direction', explanation: 'The code says: work no-closer to yield than one FOS of the way. Dividing the yield strength by the required factor converts that command into a working number, the allowable stress.' },
        { label: 'The audit direction', explanation: 'Once the real member exists and carries its real force, the achieved factor is the yield strength over the actual stress — the number of multiples of the working load the member could tolerate before first yield.' },
        { label: 'The closure', explanation: 'If the design ladder was honest, the achieved factor is at least the required one: the audit inequality σ_act ≤ σ_y/FOS is the ladder’s final rung restated in safety language.' },
        { label: 'The reading', explanation: 'A factor just above the required value means an efficient design; a factor far above means steel bought and never used — honest, but priced.' },
      ],
      result: 'Hence $\\sigma_{\\text{allow}} = \\dfrac{\\sigma_y}{\\text{FOS}}$ and $\\text{FOS}_{\\text{act}} = \\dfrac{\\sigma_y}{\\sigma_{\\text{act}}}$ — two directions, one ratio.',
    },
    { kind: 'para', text: 'Close the tie-rod in safety language. The steel yields at σ_y = 320 MPa and the brief allowed 160 MPa — so the required factor of safety was 320/160 = 2, exactly. The as-built rod works at 150.6792 MPa, so the actual factor is 320/150.6792 = 2.1237: the rod would need 2.1237 times its working load to first yield, a shade more than the demanded 2. The 5.8255% margin under the allowance and the 0.1237 surplus of factor are the same catalogue notch wearing two costumes — one arithmetic either way, and both gates green.' },
    { kind: 'para', text: 'And with the tie-rod audited, the lesson’s cast is complete: one rod read in normal stress, one bolt read in shear both ways, one contact read in bearing, one plate read net and gross, and one design landed under its allowance. The figure below gathers the joint’s whole census on one drawing — the four reads, ranked — because a designer’s habit of mind is exactly that gathering: every surface priced, every read honest, the governing stress named.' },
    { kind: 'figure', caption: 'Figure 6 — the whole connection census on one joint: shear 221.0485 on the shank plane, bearing 208.3333 on the projected rectangle, net 89.2857 on the holed section, gross 62.5 on the full plate — the honest ranking, drawn once.', svg: somBF6() },
    { kind: 'list', items: [
      'Normal stress prices a force perpendicular to its plane: σ = N/A, signed tension-positive, exact on the slender homogeneous member — the witness rod’s 200 MPa.',
      'Shearing stress prices a force parallel to its plane: τ = V/A, and the plane census — one plane or two — halves or doubles the read: 221.0485 against 110.5243 on the same pin.',
      'Bearing stress prices contact through the projection, never the curved surface: σ_b = F/(d × t), the witness plate’s 208.3333 MPa on 120 mm².',
      'The hole concentrates the flow: net (w − d) × t = 280 mm² reads 89.2857 MPa where gross 400 mm² reads 62.5 MPa.',
      'Design divides force by allowance and rounds UP at the catalogue: 500 mm² → 25.2313 mm → 26 mm, audited at 150.6792 MPa with margin 5.8255%.',
      'The factor of safety runs both directions: σ_allow = σ_y/FOS (required 2 here) and FOS_act = σ_y/σ_act (achieved 2.1237) — one ratio, two gates.',
    ] },
    { kind: 'terms', items: [
      { term: 'normal stress', def: 'the intensity of a resultant force acting perpendicular to a plane section: σ = N/A, positive in tension, negative in compression; an area-average that is exact where the distribution is uniform.' },
      { term: 'average stress', def: 'the resultant on a cut divided by the cut’s area — the mean of the local stress pattern; exact on slender homogeneous members away from load points, honest-but-averaged elsewhere.' },
      { term: 'shearing stress', def: 'the intensity of a resultant force acting parallel to a plane section: τ = V/A; set by the plane census, since one plane inherits the whole force and two planes split it.' },
      { term: 'single shear', def: 'a connection presenting ONE shear plane to the bolt (the lap joint): the plane carries the full force and reads τ = P/A.' },
      { term: 'double shear', def: 'a connection presenting TWO shear planes (the butt splice, the clevis): each plane carries half the force and reads τ = P/2A — exactly half the single-shear read.' },
      { term: 'bearing stress', def: 'the average intensity of contact pressure between two bodies, taken on the PROJECTION of the contact surface perpendicular to the force: for a shank in a hole, σ_b = F/(d × t).' },
      { term: 'projected area', def: 'the d × t rectangle onto which the curved shank-on-hole contact maps; the only area whose average carries the full resultant with no assumption about where the pressure sits.' },
      { term: 'net section', def: 'a plate’s carrying area on the plane through a hole: (w − d) × t; the flow through the narrowed straits is priced here, not on the gross section.' },
      { term: 'gross section', def: 'the full section ignoring the hole: w × t; a leisurely average useful as contrast, never as capacity on the holed plane.' },
      { term: 'allowable stress', def: 'the working ceiling handed to a design: the yield strength divided by the required factor of safety, σ_allow = σ_y/FOS.' },
      { term: 'factor of safety', def: 'the ratio of failure capacity to working stress: required as σ_y/σ_allow in design, achieved as σ_y/σ_act in audit; both directions must agree at the final gate.' },
    ] },
    { kind: 'formula', name: 'Average normal stress', latex: '\\sigma = N/A', note: 'N the normal force on the cut, A its area; tension positive; exact on the slender homogeneous rod — the witness 40000/200 = 200 MPa' },
    { kind: 'formula', name: 'Average shearing stress', latex: '\\tau = V/A', note: 'V the force parallel to the plane; lap joint one plane P/A = 221.0485 MPa, butt splice two planes P/2A = 110.5243 MPa' },
    { kind: 'formula', name: 'Bearing stress', latex: '\\sigma_b = F/(d\\,t)', note: 'the PROJECTED rectangle, never the curved shank surface; witness 25000/120 = 208.3333 MPa' },
    { kind: 'formula', name: 'Net section stress', latex: '\\sigma_{\\text{net}} = P/((w-d)\\,t)', note: 'the hole removes its diameter from the width: (40 − 12) × 10 = 280 mm² reads 89.2857 against gross 62.5 MPa' },
    { kind: 'formula', name: 'The design ladder', latex: 'A_{\\text{req}} = F/\\sigma_{\\text{allow}},\\quad d_{\\text{req}} = \\sqrt{4A_{\\text{req}}/\\pi}', note: 'round UP to the catalogue size, then audit: 500 mm² → 25.2313 mm → 26 mm → 530.9292 mm² → 150.6792 MPa' },
    { kind: 'formula', name: 'Factor of safety', latex: '\\sigma_{\\text{allow}} = \\sigma_y/\\text{FOS},\\quad \\text{FOS}_{\\text{act}} = \\sigma_y/\\sigma_{\\text{act}}', note: 'two directions, one ratio; the tie-rod: required 2 (320/160), achieved 2.1237 (320/150.6792)' },
    { kind: 'callout', tone: 'exam', title: 'The GATE register', text: 'This lesson is the exam’s joint-species feeder: “find the shear, bearing and net-section stresses in the connection shown” is a recurring Section-2 question, and the traps are exactly this lesson’s cautions — forgetting the double-shear halving, dividing bearing by the curved surface, pricing the gross instead of the net. The design ladder appears as “determine the required diameter”, and the FOS inversion (allowable given, diameter asked) is the same ladder read backwards. Compute all reads, rank them, let the governing one speak.' },

    /* ==================== quiz ==================== */
    { kind: 'quiz', title: 'Check yourself — 1.2', items: [
      { q: 'The same pin carries the same force P through a lap joint (one shear plane) and then through a butt splice (two shear planes). How do the two average shearing stresses compare?',
        options: ['The double-shear read is exactly half the single-shear read, because each of the two planes carries P/2 over the same shank area',
          'The double-shear read is exactly double, because two planes mean twice the force',
          'The two reads are equal, because the pin and the force are unchanged',
          'The double-shear read is half only if the pin diameter also doubles',
          'The reads differ by a factor of √2, because the planes cut at an angle'],
        answer: 0,
        explain: 'Cutting the shank on both interfaces and keeping the center piece forces each plane to carry P/2, so τ = (P/2)/A — exactly half of P/A, no geometry change required. Choice B doubles what actually halves; C forgets the equilibrium of the center piece; D invents a condition the census never needs; E confuses this lesson with the oblique-plane lesson to come.' },
      { q: 'A bolt of shank diameter d presses through a plate of thickness t. The bearing stress on the plate is computed with which area?',
        options: ['the full cross-section of the plate, w × t',
          'the curved half-cylinder of shank touching the hole, π d t/2',
          'the shank’s circular cross-section, π d²/4',
          'the hole’s perimeter times the thickness, π d t',
          'the projected contact rectangle, d × t'],
        answer: 4,
        explain: 'The convention — and the equilibrium-honest choice — is the projection of the curved contact onto the plane perpendicular to the force: a rectangle of width d and depth t. Option A prices the wrong surface entirely; B is the flattered curved area this lesson explicitly forbids; C belongs to the shank’s shear read, not the plate’s bearing read; D prices an imaginary strip around the hole.' },
      { q: 'The witness plate (w = 40 mm wide, t = 10 mm thick, one d = 12 mm hole) carries 25 kN of tension. Its net-section read and its gross read are, respectively:',
        options: ['25000/400 = 62.5 MPa on the net and 25000/280 = 89.2857 MPa on the gross — the reads swapped',
          '25000/120 = 208.3333 MPa on both planes — the hole’s projected rectangle prices the section too',
          '25000/280 = 89.2857 MPa on the net and 25000/400 = 62.5 MPa on the gross — one hole, and the working stress jumps 1.43×',
          'both reads equal 62.5 MPa, since the same 25 kN crosses the plate everywhere',
          'both reads equal 89.2857 MPa, since the net rule prices every plane of the plate'],
        answer: 2,
        explain: 'Net area (40 − 12) × 10 = 280 mm² carries the flow through the straits and reads 25000/280 = 89.2857 MPa; the gross 400 mm² read, 62.5 MPa, ignores the hole. Option A swaps the two reads; B prices the bearing rectangle d × t where a section question wants (w − d) × t; D denies that the hole removes carrying area; E over-applies the net rule to planes the hole never narrows.' },
      { q: 'A tie-rod must carry F = 80 kN at an allowable stress of 160 MPa, and the algebra demands d = 25.2313 mm. What does design do at the catalogue?',
        options: ['round DOWN to 25 mm, staying closest to the algebra',
          'specify d = 25.2313 mm exactly, since the formula is the law',
          'double the diameter to 50.4626 mm for safety',
          're-run the algebra with a smaller allowable stress',
          'round UP to the next stocked size, d = 26 mm, then audit the as-built stress against the allowance'],
        answer: 4,
        explain: 'Rounding down shrinks the area below the required 500 mm² — an illegal section; the formula’s decimal is a demand, not a deliverable; doubling buys safety at double the price with no code asking for it; weakening the allowance moves the wrong variable. The honest ladder steps UP to 26 mm, buys 530.9292 mm², and lands 150.6792 MPa with margin 5.8255% — then reports it.' },
      { q: 'A steel yields at σ_y = 320 MPa and a member works at σ_act = 150.6792 MPa under a required factor of safety of 2. What does the factor-of-safety audit conclude?',
        options: ['the member fails the audit, since 2 × 150.6792 exceeds 320',
          'the achieved factor is 320 × 150.6792, far above 2',
          'the achieved factor is 320/150.6792 = 2.1237 ≥ 2 — the member passes with room to spare',
          'the achieved factor equals the required factor exactly, because the catalogue step always lands on the allowance',
          'the factor of safety cannot be computed without the member’s length'],
        answer: 2,
        explain: 'The audit direction divides yield by actual working stress: 320/150.6792 = 2.1237, which clears the required 2 — the same 5.8255% margin seen in stress language. Option A tests the wrong inequality (2 × σ_act against yield is the design direction run backwards); B multiplies where the definition divides; D wrongly assumes the catalogue step lands exactly on the allowance — the step-up left 9.3208 MPa of room; E reaches for a variable the definition never uses.' },
    ] },

    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — 1.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
      { level: 'L1', questions: [
        { q: 'The lesson-1.1 witness rod has cross-section A = 200 mm² and carries an axial tensile force of 40 kN. Compute its average normal stress.',
          solution: ['Split the task: the internal force on any transverse cut is N = 40 kN in tension, and the cut area is A = 200 mm².',
            'Take the ratio $\\sigma = N/A = 40000/200 = 200\\ \\text{N/mm}^2$.',
            'Check the unit bridge: 1 N/mm² = 1 MPa, so the read is 200 MPa, tension-positive.',
            'Check the register: lesson 1.1 priced the same rod at σ = 200 MPa, ε = 0.001, δ = 2.000 mm — the stress read agrees.'],
          answer: 'σ = 200 MPa (tension).' },
        { q: 'A bolt has shank diameter d = 12 mm. Compute the cross-sectional area of its shank, and state which plane this area prices in a lap joint.',
          solution: ['Take the circle rule: $A = \\pi d^2/4 = \\pi \\times 144/4$.',
            'Compute: $\\pi \\times 36 = 113.0973\\ \\text{mm}^2$ at the pinned 4-decimal rounding.',
            'Now, name the plane: in a lap joint this circle IS the single shear plane between the plates — the shank slides on it.',
            'So, the same number 113.0973 mm² is the denominator of the bolt’s shear read, and each of two planes in a butt splice prices this same circle.'],
          answer: 'A = 113.0973 mm² — the shank circle, i.e. the shear-plane area per plane.' },
        { q: 'The witness bolt (d = 12 mm) presses through a plate of thickness t = 10 mm while carrying 25 kN. Compute the bearing stress on the plate.',
          solution: ['Split: bearing averages the contact flow over the projected rectangle, not the curved shank surface.',
            'Take the projection: $A_p = d \\times t = 12 \\times 10 = 120\\ \\text{mm}^2$.',
            'Divide: $\\sigma_b = 25000/120 = 208.3333\\ \\text{MPa}$.',
            'Check the ranking: this sits just under the shank’s single-shear read 221.0485 MPa — bearing is a close second in this joint.'],
          answer: 'A_p = 120 mm²; σ_b = 208.3333 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The witness lap joint carries P = 25 kN through one d = 12 mm bolt in plates t = 10 mm thick, w = 40 mm wide. Read its full census in single shear: shank area, shear stress, bearing stress, net-section stress and gross-section stress, then rank them.',
          solution: ['Split the joint into its four priced surfaces: the shank circle, the projected bearing rectangle, the net section and the gross section.',
            'Shank: $A = \\pi \\times 144/4 = 113.0973\\ \\text{mm}^2$, one plane carries all 25 kN, so $\\tau = 25000/113.0973 = 221.0485\\ \\text{MPa}$.',
            'Bearing: $A_p = 120\\ \\text{mm}^2$, so $\\sigma_b = 25000/120 = 208.3333\\ \\text{MPa}$.',
            'Sections: net $(40-12) \\times 10 = 280\\ \\text{mm}^2$ reads 89.2857 MPa; gross $400\\ \\text{mm}^2$ reads 62.5 MPa.',
            'Rank: 221.0485 > 208.3333 > 89.2857 > 62.5 — shear governs, bearing follows, the hole nearly halves nothing: the plate is generous.'],
          answer: 'A = 113.0973 mm²; τ = 221.0485; σ_b = 208.3333; σ_net = 89.2857; σ_gross = 62.5 MPa — ranked shear > bearing > net > gross.',
          figures: [{ caption: 'The readout at the asked numbers: the holed plate in top view with the bolt pinned at the hole, and the five-row census — 113.0973 mm² shank, τ 221.0485, σ_b 208.3333, σ_net 89.2857, σ_gross 62.5 MPa — ranked honestly.', svg: somBS1() }] },
        { q: 'The same 25 kN flow is rebuilt as a clevis: a center tongue gripped by two outer plates through the same d = 12 mm pin. Compute the pin’s shearing stress and compare it with the lap joint’s 221.0485 MPa.',
          solution: ['Split the pin on BOTH interfaces and keep the tongue: its equilibrium gives 12.5 kN on each of the two planes.',
            'Take the read: $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$ per plane.',
            'Check against the lap read: 221.0485/110.5243 = 2 exactly — the halving is exact, not approximate.',
            'So, the census alone (two planes versus one) bought a factor of two on identical hardware.'],
          answer: 'τ = 110.5243 MPa — exactly half the lap joint’s single-shear read.' },
        { q: 'A lighter lap joint carries P = 18 kN through one d = 10 mm bolt in plates t = 8 mm thick, w = 30 mm wide. Read all four stresses, single shear, and rank them.',
          solution: ['Shank first: $A = \\pi \\times 100/4 = 78.5398\\ \\text{mm}^2$, so $\\tau = 18000/78.5398 = 229.1831\\ \\text{MPa}$; double shear would read 114.5916 MPa.',
            'Bearing next: $A_p = 10 \\times 8 = 80\\ \\text{mm}^2$, so $\\sigma_b = 18000/80 = 225.0\\ \\text{MPa}$.',
            'Sections last: net $(30-10) \\times 8 = 160\\ \\text{mm}^2$ reads 112.5 MPa; gross $240\\ \\text{mm}^2$ reads 75.0 MPa.',
            'Rank: 229.1831 > 225.0 > 112.5 > 75.0 — the witness order repeats, but shear’s lead over bearing is now only 4.1831 MPa.'],
          answer: 'τ = 229.1831 (double 114.5916); σ_b = 225.0; σ_net = 112.5; σ_gross = 75.0 MPa.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A lap joint must carry 36 kN through TWO identical d = 12 mm bolts that share the load equally. Compute each bolt’s shear stress and its bearing stress on a 10 mm plate, and name the governing read.',
          solution: ['Split the load: equal sharing gives 18 kN per bolt — the plane census plus the bolt census both done.',
            'Take the shear read per bolt: $\\tau = 18000/113.0973 = 159.1549\\ \\text{MPa}$ on each shank circle.',
            'Now, the bearing read per bolt: the same 18 kN over the projected $120\\ \\text{mm}^2$ gives $\\sigma_b = 18000/120 = 150.0\\ \\text{MPa}$.',
            'Check the ranking for THIS joint: 159.1549 > 150.0 — shear still governs, but by only 9.1549 MPa.',
            'Hence the lesson: sharing the load between two bolts lightened BOTH reads proportionally, and the ranking is joint-specific, not universal.'],
          answer: 'τ = 159.1549 MPa per bolt; σ_b = 150.0 MPa per bolt — shear governs by 9.1549 MPa.' },
        { q: 'Design a round tie-rod to carry F = 100 kN at an allowable stress of 150 MPa. Run the full ladder: required area, required diameter, the catalogue step to the next whole 10 mm above, and the audited stress.',
          solution: ['Required area first: $A_{\\text{req}} = 100000/150 = 666.6667\\ \\text{mm}^2$ — the smallest legal section.',
            'Required diameter: $d_{\\text{req}} = \\sqrt{4 \\times 666.6667/\\pi} = 29.1346\\ \\text{mm}$ — the algebra’s decimal.',
            'Catalogue step: the next stocked size is d = 30 mm, giving $A = \\pi \\times 900/4 = 706.8583\\ \\text{mm}^2$.',
            'Audit: $\\sigma_{\\text{act}} = 100000/706.8583 = 141.4710\\ \\text{MPa} \\le 150$ — margin 5.6860% under the allowance.',
            'So, the ladder closes: 666.6667 → 29.1346 → 30 → 706.8583 → 141.4710, every rung priced.'],
          answer: 'A_req = 666.6667 mm²; d_req = 29.1346 mm; take d = 30 mm: A = 706.8583 mm², σ_act = 141.4710 MPa.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The 25 kN flow through the d = 12 mm pin can be doubled-up two ways: a butt splice with ONE pin in double shear, or a lap joint with TWO pins sharing equally in single shear. Show both routes land the same pin stress.',
          solution: ['Route one, the butt splice: two planes share 25 kN, so each plane carries 12.5 kN and $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$.',
            'Route two, the two-bolt lap: each bolt takes 12.5 kN on its single plane, so $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$ again.',
            'Now, read why: both routes halve the FORCE before it divides by the same circle — one halved it across planes, the other across bolts.',
            'Check the design moral: plane count and bolt count are interchangeable currencies here — two planes or two bolts, the same relief.',
            'Hence both routes read 110.5243 MPa, exactly half of the one-bolt lap’s 221.0485 MPa.'],
          answer: 'Both routes give τ = 110.5243 MPa — halving the force, whether across planes or across bolts, halves the read.' },
        { q: 'Audit the W5 tie-rod (F = 80 kN, σ_allow = 160 MPa, built at d = 26 mm) through BOTH gates: the stress gate against the allowance and the factor-of-safety gate against the required 2 at yield σ_y = 320 MPa.',
          solution: ['Take the as-built area: $A = \\pi \\times 676/4 = 530.9292\\ \\text{mm}^2$ — the catalogue’s 26 mm bought from the required 500 mm².',
            'Gate one, stress: $\\sigma_{\\text{act}} = 80000/530.9292 = 150.6792\\ \\text{MPa} \\le 160$ — margin 5.8255%.',
            'Gate two, safety: required FOS = $320/160 = 2$; achieved FOS = $320/150.6792 = 2.1237 \\ge 2$.',
            'Check the agreement: the two gates encode one fact — 150.6792 sits 9.3208 MPa under 160 — in stress language and in ratio language.',
            'So, both gates green: the catalogue notch is the surplus wearing two costumes.'],
          answer: 'Gate one: 150.6792 ≤ 160 MPa (margin 5.8255%). Gate two: FOS 2.1237 ≥ 2 — the rod passes both.',
          figures: [{ caption: 'The audited ladder as a serpentine: 500 mm² required → 25.2313 mm demanded → catalogue 26 mm → 530.9292 mm² as-built → 150.6792 MPa landed, margin 5.8255% and FOS 2.1237 — both gates green.', svg: somBS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A steel yields at σ_y = 250 MPa and the code demands a factor of safety of 2.5. A round tie must carry F = 75 kN. Run the inverted ladder: allowable stress, required area, required diameter, catalogue step to d = 32 mm, audited stress and achieved factor.',
          solution: ['Invert the design direction first: $\\sigma_{\\text{allow}} = 250/2.5 = 100\\ \\text{MPa}$ — the code’s consent line.',
            'Required area: $A_{\\text{req}} = 75000/100 = 750\\ \\text{mm}^2$.',
            'Required diameter: $d_{\\text{req}} = \\sqrt{4 \\times 750/\\pi} = 30.9019\\ \\text{mm}$ — round UP to the catalogue’s d = 32 mm.',
            'As-built: $A = \\pi \\times 1024/4 = 804.2477\\ \\text{mm}^2$, so $\\sigma_{\\text{act}} = 75000/804.2477 = 93.2548\\ \\text{MPa}$.',
            'Achieved factor: $\\text{FOS} = 250/93.2548 = 2.6808 \\ge 2.5$ — the surplus 0.1808 of factor is the catalogue notch.',
            'Hence the inverted ladder closes green: 100 → 750 → 30.9019 → 32 → 804.2477 → 93.2548 → FOS 2.6808.'],
          answer: 'σ_allow = 100 MPa; A_req = 750 mm²; d_req = 30.9019 mm; take d = 32 mm: A = 804.2477 mm², σ_act = 93.2548 MPa, FOS 2.6808.' },
        { q: 'Show that a 36 kN lap joint with TWO d = 12 mm bolts sharing equally and a 36 kN butt splice with ONE d = 12 mm pin in double shear carry the SAME bolt stress, and compute that stress.',
          solution: ['Route one, two bolts: sharing gives 18 kN per bolt on one plane, so $\\tau = 18000/113.0973 = 159.1549\\ \\text{MPa}$.',
            'Route two, one pin in double shear: two planes share 36 kN, so $\\tau = 36000/(2 \\times 113.0973) = 159.1549\\ \\text{MPa}$.',
            'Now, see the identity: $18000/A = 36000/(2A)$ — dividing by 2 before or after the force is the same arithmetic.',
            'Check the census lesson: plane count and bolt count are both ways of stating “the flow is halved before it prices the circle”.'],
          answer: 'Both joints read τ = 159.1549 MPa — 18000/A and 36000/(2A) are one identity.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The witness joint’s bearing read is an average: σ_b = 25000/120 = 208.3333 MPa on the projected rectangle. Explain, without inventing peak numbers, why the TRUE contact pressure must exceed this average somewhere in the joint, and why design still quotes the average.',
          solution: ['Split the contact honestly: the shank touches the hole over a curved half-cylinder, and the pressure on it cannot be flat — the clearance means the shank first bites the hole along a narrow band and the flanks carry progressively less.',
            'Now, apply the average’s logic: a mean of a varying distribution is exceeded by the distribution’s peak unless the distribution is flat — and clearance geometry forbids flat here, so the local pressure exceeds 208.3333 MPa somewhere, just as the hole also concentrates the plate’s tension above 89.2857 MPa.',
            'Check what the average guarantees: whatever the pressure’s shape, its resultant is exactly 25 kN and its mean over the projection is exactly 208.3333 MPa — equilibrium fixes the mean while leaving the peak free.',
            'So, why design quotes it: the average is the number codes can bound with material tests and margins, and every excess above it is a stress-concentration story with its own (later-chapter) factors — inventing a peak digit now would be arithmetic theatre.',
            'Hence the honest position: 208.3333 MPa is the design’s true statement about the WHOLE contact flow — exact as a mean, knowingly silent about the peak, and the joint’s real margins are bought against precisely that silence.'],
          answer: 'The peak must exceed the 208.3333 MPa average (a non-flat distribution’s mean is always exceeded), yet the average is what design quotes: equilibrium fixes the mean exactly, the peak is free geometry, and codes bound what tests can price — the mean, with margins for what it hides.' },
      ] },
    ] },
  ],
}
