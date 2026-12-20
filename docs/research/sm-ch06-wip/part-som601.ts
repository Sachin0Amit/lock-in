import type { Block, Lesson } from '../../../src/data/library/types'

// seat 6.1 (som601), ENG RUN 28, every number rides
// pin_check_sm6.py 141 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch06-ground (Beer 7e ch.4 'Pure Bending' downloaded live; NPTEL
// K. Ramesh IITM lec26+lec28 live), helper family somR (c601, f601),
// STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somR — palette c601, font f601 (seat 6.1 only)
// ------------------------------------------------------------------
const c601 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f601 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somRTxt = (x: number, y: number, s: string, size = 13, color = c601.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f601}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somRLine = (x1: number, y1: number, x2: number, y2: number, color = c601.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somRCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRDot = (x: number, y: number, color = c601.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somRPoly = (pts: [number, number][], color = c601.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRArrow = (x1: number, y1: number, x2: number, y2: number, color = c601.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somRLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges light disc with dark digit r >= 11, pills width-computed generous
const somRBadge = (cx: number, cy: number, label: string): string =>
  somRCirc(cx, cy, 11, c601.panel, c601.ink, 1.5) + somRTxt(cx, cy + 3.5, label, 10, c601.ink, 'middle', '700')
const somRPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c601.panel}" stroke="${c601.ink}" stroke-width="1.5"/>` + somRTxt(cx, y + size + 4, s, size, c601.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somRF1..somRF6
// ------------------------------------------------------------------
const somRF1 = (): string => {
  const g: string[] = []
  const xa = 60, xb = 246.7, xc = 433.3, xd = 620 // 6 m span: 93.33 px/m
  // deck A — the loading
  g.push(somRTxt(340, 18, 'DECK A — THE CARRIED SPECIMEN, SPLIT: FOUR-POINT LOADING', 12, c601.ink))
  g.push(somRArrow(xb, 26, xb, 40, c601.red, 2.2), somRArrow(xc, 26, xc, 40, c601.red, 2.2))
  g.push(somRTxt(xb + 14, 32, '6 kN', 10.5, c601.red, 'start', '700'), somRTxt(xc + 14, 32, '6 kN', 10.5, c601.red, 'start', '700'))
  g.push(somRRect(xa, 44, xd - xa, 14, c601.panel, c601.ink))
  g.push(`<polygon points="${xa},58 ${xa - 9},74 ${xa + 9},74" fill="${c601.ink}"/>`, `<polygon points="${xd},58 ${xd - 9},74 ${xd + 9},74" fill="${c601.ink}"/>`)
  g.push(somRLine(xa - 14, 74, xd + 14, 74, c601.ink, 2.5))
  g.push(somRArrow(xa, 98, xa, 78, c601.green, 2.2), somRArrow(xd, 98, xd, 78, c601.green, 2.2))
  g.push(somRTxt(xa, 110, 'R_A = 6 kN', 10.5, c601.green, 'middle', '700'), somRTxt(xd, 110, 'R_B = 6 kN', 10.5, c601.green, 'middle', '700'))
  g.push(somRTxt((xa + xb) / 2, 124, '2 m', 10.5, c601.mid), somRTxt((xb + xc) / 2, 124, '2 m', 10.5, c601.mid), somRTxt((xc + xd) / 2, 124, '2 m', 10.5, c601.mid))
  // deck B — shear staircase
  g.push(somRTxt(340, 146, 'DECK B — SHEAR V (kN)', 12, c601.ink))
  g.push(`<polygon points="${xa},160 ${xb},160 ${xb},186 ${xa},186" fill="${c601.teal}" opacity="0.15"/>`)
  g.push(`<polygon points="${xc},212 ${xd},212 ${xd},186 ${xc},186" fill="${c601.red}" opacity="0.12"/>`)
  g.push(somRPoly([[xa, 186], [xa, 160], [xb, 160], [xb, 186], [xc, 186], [xc, 212], [xd, 212], [xd, 186]], c601.teal, 2.6))
  g.push(somRLine(xa, 186, xd, 186, c601.mid, 1.2))
  g.push(somRTxt(150, 154, '+6', 11, c601.teal, 'middle', '700'), somRTxt(340, 182, '0', 11, c601.mid, 'middle', '700'), somRTxt(528, 224, '−6', 11, c601.red, 'middle', '700'))
  g.push(somRTxt(340, 172, 'V = 0 on [2, 4]', 10.5, c601.mid, 'middle', '700'))
  // deck C — moment plateau
  g.push(somRTxt(340, 248, 'DECK C — BENDING MOMENT M (kN·m)', 12, c601.ink))
  g.push(`<polygon points="${xa},332 ${xb},286 ${xc},286 ${xd},332" fill="${c601.teal}" opacity="0.12"/>`)
  g.push(somRPoly([[xa, 332], [xb, 286], [xc, 286], [xd, 332]], c601.teal, 2.6))
  g.push(somRLine(xa, 332, xd, 332, c601.mid, 1.2))
  const lad: [number, number, string][] = [[153.3, 309, '6'], [xb, 286, '12'], [340, 286, '12'], [xc, 286, '12'], [526.7, 309, '6']]
  for (const [x, y, s] of lad) {
    g.push(somRDot(x, y, c601.ink, 4))
    g.push(somRTxt(x, y - 8, s, 11, c601.ink, 'middle', '700'))
  }
  g.push(somRLine(xb, 298, xc, 298, c601.amber, 1.8, '4 3'), somRTxt(340, 314, 'plateau 12 — PURE BENDING, V = 0', 10.5, c601.amber, 'middle', '700'))
  g.push(somRPill(340, 352, 'M = P1·a = 6 × 2 = 12 kN·m — the plateau identity', 12))
  return somRSvg(680, 380, 'The carried specimen evolving to four-point loading: deck A the beam with two 6 kN loads at x = 2 m and x = 4 m and reactions R_A = R_B = 6 kN, deck B the shear staircase +6, 0, −6 kN with V = 0 on the middle stretch, deck C the moment rising 6x to the constant plateau 12 kN·m on [2, 4] with ladder 6/12/12/12/6 and the identity M = P1·a.', g)
}

const somRF2 = (): string => {
  const g: string[] = []
  // left: the bent segment, three nested arcs, plane end sections
  g.push(somRTxt(200, 24, 'THE BENT SEGMENT — SECTIONS STAY PLANE', 12, c601.ink))
  g.push(`<path d="M 80 96 Q 200 190 320 96" fill="none" stroke="${c601.amber}" stroke-width="2.4"/>`)
  g.push(`<path d="M 80 120 Q 200 200 320 120" fill="none" stroke="${c601.teal}" stroke-width="2.4" stroke-dasharray="7 5"/>`)
  g.push(`<path d="M 80 144 Q 200 208 320 144" fill="none" stroke="${c601.teal}" stroke-width="2.4"/>`)
  g.push(somRLine(74, 96, 86, 146, c601.ink, 3), somRLine(326, 96, 314, 146, c601.ink, 3))
  g.push(somRTxt(200, 84, 'top fibre: contracts — ε = −7.5e-5', 10.5, c601.amber, 'middle', '700'))
  g.push(somRTxt(200, 222, 'neutral surface: ε = 0, length unchanged', 10.5, c601.tealInk, 'middle', '700'))
  g.push(somRTxt(200, 244, 'bottom fibre: stretches — ε = +7.5e-5', 10.5, c601.teal, 'middle', '700'))
  g.push(somRTxt(200, 266, 'the end sections stay straight and perpendicular', 10.5, c601.mid))
  // right: the linear stress wedge
  g.push(somRTxt(470, 24, 'THE STRESS PROFILE IT DEMANDS', 12, c601.ink))
  g.push(`<polygon points="430,96 370,96 430,152" fill="${c601.amber}" opacity="0.18"/>`)
  g.push(`<polygon points="430,152 490,208 430,208" fill="${c601.teal}" opacity="0.18"/>`)
  g.push(somRLine(430, 92, 430, 212, c601.ink, 1.6), somRLine(414, 152, 446, 152, c601.tealInk, 1.8, '5 3'))
  g.push(somRArrow(372, 104, 402, 104, c601.amber, 2), somRArrow(488, 200, 458, 200, c601.teal, 2))
  g.push(somRTxt(368, 90, 'σ_top = −15.0 MPa (compression)', 10.5, c601.amber, 'middle', '700'))
  g.push(somRTxt(456, 228, 'σ_bot = +15.0 MPa (tension)', 10.5, c601.teal, 'middle', '700'))
  g.push(somRTxt(446, 156, 'σ = 0 at the NA', 10.5, c601.mid, 'start'))
  g.push(somRPill(340, 300, 'strain linear in y → stress linear in y — Hooke copies the geometry', 12))
  g.push(somRTxt(340, 340, 'sagging: compression top, tension bottom — the sign read honestly', 10.5, c601.mid))
  return somRSvg(680, 360, 'The linear strain and stress profile of pure bending: the bent segment with its top fibre contracting at strain −7.5e-5, the dashed neutral surface unchanged, the bottom fibre stretching at +7.5e-5, and beside it the stress wedge from −15.0 MPa compression at the top fibre through zero on the neutral axis to +15.0 MPa tension at the bottom.', g)
}

const somRF3 = (): string => {
  const g: string[] = []
  g.push(somRRect(90, 22, 500, 62, c601.white, c601.ink, 1.8, 8))
  g.push(somRTxt(340, 44, '1 — GEOMETRY (kinematics)', 12.5, c601.ink, 'middle', '700'))
  g.push(somRTxt(340, 68, 'plane sections remain plane → ε = −κ·y, linear in y, zero on the NA', 11.5, c601.mid))
  g.push(somRArrow(340, 90, 340, 112, c601.teal, 2.5), somRTxt(354, 104, 'same section, elastic material', 10.5, c601.mid, 'start'))
  g.push(somRRect(90, 116, 500, 62, c601.white, c601.ink, 1.8, 8))
  g.push(somRTxt(340, 138, '2 — MATERIAL (Hooke)', 12.5, c601.ink, 'middle', '700'))
  g.push(somRTxt(340, 162, 'stress copies strain: σ = E·ε = −E·κ·y — a linear stress ladder', 11.5, c601.mid))
  g.push(somRArrow(340, 184, 340, 206, c601.teal, 2.5), somRTxt(354, 198, 'equilibrium of the cut section', 10.5, c601.mid, 'start'))
  g.push(somRRect(90, 210, 500, 74, c601.white, c601.ink, 1.8, 8))
  g.push(somRTxt(340, 232, '3 — EQUILIBRIUM (the decider)', 12.5, c601.ink, 'middle', '700'))
  g.push(somRTxt(340, 254, 'no axial force → ∫ y dA = 0 → THE NA PASSES THROUGH THE CENTROID', 11.5, c601.ink, 'middle', '700'))
  g.push(somRTxt(340, 272, 'moment resultant → M = E·I·κ → σ = My/I', 11.5, c601.amber, 'middle', '700'))
  g.push(somRPill(340, 306, 'geometry fixes the SHAPE of the ladder; equilibrium fixes WHERE it reads zero', 11.5))
  return somRSvg(680, 330, 'The three-step derivation map: the geometry box where plane sections remain plane and strain varies linearly as epsilon = −kappa·y, the material box where Hooke turns it into a linear stress ladder, and the equilibrium box whose zero force resultant forces the first moment to vanish and places the neutral axis at the centroid, whose moment resultant delivers sigma = My/I.', g)
}

const somRF4 = (): string => {
  const g: string[] = []
  // left: the section with its five rungs
  g.push(somRRect(110, 40, 132, 220, c601.panel, c601.ink))
  for (const y of [40, 95, 150, 205, 260]) g.push(somRLine(114, y, 238, y, c601.mid, 1, '3 3'))
  g.push(somRLine(100, 150, 254, 150, c601.tealInk, 1.8, '6 4'))
  const mm: [number, string][] = [[40, '+100'], [95, '+50'], [150, '0'], [205, '−50'], [260, '−100']]
  for (const [y, s] of mm) g.push(somRTxt(96, y + 4, s, 10.5, c601.mid, 'end'))
  g.push(somRTxt(252, 44, '−15.0 MPa', 11, c601.amber, 'start', '700'), somRTxt(252, 99, '−7.5', 11, c601.amber, 'start'), somRTxt(252, 154, '0', 11, c601.mid, 'start'), somRTxt(252, 209, '+7.5', 11, c601.teal, 'start'), somRTxt(252, 264, '+15.0 MPa', 11, c601.teal, 'start', '700'))
  g.push(somRTxt(176, 286, '120 × 200 rectangle (WS2)', 11.5, c601.ink, 'middle', '700'))
  g.push(somRTxt(176, 304, 'NA at the centroid = mid-height', 10.5, c601.mid))
  g.push(somRLine(300, 30, 300, 280, c601.sep, 1.5, '6 5'))
  // right: the linear profile graph
  g.push(somRTxt(400, 30, 'σ (MPa)', 11, c601.ink))
  g.push(somRLine(400, 40, 400, 260, c601.ink, 1.5), somRLine(330, 150, 560, 150, c601.mid, 1.2, '4 4'))
  g.push(somRPoly([[310, 40], [490, 260]], c601.teal, 2.8))
  const rungs: [number, number, string, string, string, string, boolean][] = [
    [310, 40, '−15.0', c601.amber, 'end', '700', true], [355, 95, '−7.5', c601.amber, 'end', '600', true],
    [400, 150, '0', c601.mid, 'end', '600', false], [445, 205, '+7.5', c601.teal, 'start', '600', true], [490, 260, '+15.0', c601.teal, 'start', '700', true],
  ]
  for (const [x, y, s, col, anch, wt, dot] of rungs) {
    if (dot) g.push(somRDot(x, y, c601.ink, 4))
    else g.push(somRBadge(x, y, 'NA'))
    g.push(somRTxt(x + (anch === 'end' ? (dot ? -10 : -18) : 10), y + 4, s, 11, col, anch, wt))
  }
  g.push(somRTxt(490, 282, 'equal steps of 7.5 MPa per 50 mm', 10.5, c601.mid, 'end'))
  g.push(somRPill(500, 306, 'sigma = M·y/I — the ladder IS the formula', 11.5))
  return somRSvg(680, 330, 'The WS2 stress ladder on the 120 by 200 rectangle at M = 12 kN·m: five rungs 50 mm apart reading −15.0, −7.5, 0, +7.5, +15.0 MPa from the top fibre to the bottom, with the same linear profile plotted beside the section passing through zero on the neutral axis at mid-height.', g)
}

const somRF5 = (): string => {
  const g: string[] = []
  g.push(somRTxt(340, 26, 'THE ARC THE LADDER BELONGS TO (drawn exaggerated)', 12, c601.ink))
  g.push(somRDot(340, 52, c601.orange, 5))
  g.push(somRTxt(340, 44, 'centre of curvature', 10.5, c601.mid))
  g.push(somRLine(340, 52, 130, 196, c601.orange, 1.6, '6 4'), somRLine(340, 52, 550, 196, c601.orange, 1.6, '6 4'))
  g.push(somRTxt(212, 118, 'ρ = 1333.3333333 m', 11, c601.orange, 'middle', '700'))
  g.push(`<path d="M 100 180 Q 340 268 580 180" fill="none" stroke="${c601.teal}" stroke-width="2.8"/>`)
  g.push(somRTxt(340, 152, 'top fibre contracts: 0.15 mm over the 2 m gauge', 10.5, c601.amber, 'middle', '700'))
  g.push(somRTxt(340, 208, 'the bent axis — the neutral surface in side view', 10.5, c601.mid))
  g.push(somRTxt(340, 252, 'bottom fibre stretches equally', 10.5, c601.teal, 'middle', '700'))
  g.push(somRPill(340, 292, 'κ = M/EI = 7.5e-4 1/m → ρ = 1/κ = 1333.3333333 m', 12))
  g.push(somRTxt(340, 328, 'M = E·I·κ — moment and curvature proportional through the flexural rigidity EI', 10.5, c601.mid))
  return somRSvg(680, 340, 'The curvature geometry: a sagging arc with its centre of curvature above and dashed radius lines to the ends, rho = 1333.3333333 m labelled on the radius, the top fibre contracting 0.15 mm over the 2 m gauge, the bottom fibre stretching equally, and the moment–curvature relation kappa = M/EI = 7.5e-4 1/m.', g)
}

const somRF6 = (): string => {
  const g: string[] = []
  // left: the T-section, 1.5 px/mm, flange top
  g.push(somRRect(120, 30, 180, 30, c601.panel, c601.ink))
  g.push(somRRect(195, 60, 30, 180, c601.white, c601.ink))
  g.push(somRLine(100, 97.5, 330, 97.5, c601.tealInk, 1.8, '6 4'))
  g.push(somRTxt(210, 20, 'flange 120 × 20 (A = 2400 mm²)', 10.5, c601.ink, 'middle', '700'))
  g.push(somRTxt(232, 160, 'web 20 × 120 (A = 2400 mm²)', 10.5, c601.ink, 'start'))
  g.push(somRTxt(108, 34, '+140', 10.5, c601.mid, 'end'), somRTxt(108, 101, '95', 10.5, c601.tealInk, 'end', '700'), somRTxt(108, 244, '0', 10.5, c601.mid, 'end'))
  g.push(somRLine(88, 34, 88, 97.5, c601.amber, 1.6), somRLine(88, 97.5, 88, 240, c601.green, 1.6))
  g.push(somRTxt(80, 70, 'c_top 45', 10.5, c601.amber, 'end', '700'), somRTxt(80, 172, 'c_bot 95', 10.5, c601.green, 'end', '700'))
  g.push(somRTxt(330, 101, 'NA — ybar = 95 mm from bottom', 11, c601.tealInk, 'start', '700'))
  g.push(somRTxt(210, 262, 'I = 8.84e6 mm⁴', 11, c601.ink, 'middle', '700'))
  g.push(somRTxt(210, 280, 'NA pulled toward the heavy flange side', 10.5, c601.amber, 'middle', '700'))
  g.push(somRTxt(210, 298, 'stress follows DISTANCE, not area', 10.5, c601.mid, 'middle', '700'))
  // right: the unequal ladder profile
  g.push(somRTxt(420, 20, 'the ladder at M = 12 kN·m', 10.5, c601.mid))
  g.push(`<polygon points="310,30 420,30 420,97.5" fill="${c601.amber}" opacity="0.15"/>`)
  g.push(`<polygon points="420,97.5 652,240 420,240" fill="${c601.teal}" opacity="0.12"/>`)
  g.push(somRLine(420, 30, 420, 240, c601.ink, 1.5))
  g.push(somRPoly([[310, 30], [652, 240]], c601.teal, 2.6))
  g.push(somRDot(310, 30, c601.ink, 4), somRTxt(318, 26, 'σ_top = 61.0859729 MPa', 10.5, c601.amber, 'start', '700'))
  g.push(somRDot(420, 97.5, c601.ink, 4), somRTxt(428, 112, 'σ = 0 at the NA', 10.5, c601.mid, 'start'))
  g.push(somRDot(652, 240, c601.ink, 4), somRTxt(648, 258, 'σ_bot = 128.9592760 MPa', 10.5, c601.teal, 'end', '700'))
  g.push(somRPill(520, 300, 'equal areas 2400/2400 — unequal stresses', 11))
  return somRSvg(680, 320, 'The WS3 T-section read: flange 120 by 20 on top of web 20 by 120, the neutral axis at ybar = 95 mm from the bottom with c_top 45 mm and c_bot 95 mm dimensioned, I = 8.84e6 mm⁴, and the linear profile reading 61.0859729 MPa compression at the top fibre against 128.9592760 MPa tension at the bottom — equal areas, unequal stresses.', g)
}

// ------------------------------------------------------------------
// two solution figures somRSol1, somRSol2
// ------------------------------------------------------------------
const somRSol1 = (): string => {
  const g: string[] = []
  g.push(somRTxt(150, 22, 'carried single load — P 12 at midspan', 11, c601.ink, 'middle', '700'))
  g.push(`<polygon points="40,120 150,70 260,120" fill="${c601.teal}" opacity="0.12"/>`)
  g.push(somRPoly([[40, 120], [150, 70], [260, 120]], c601.teal, 2.4))
  g.push(somRDot(150, 70, c601.ink, 4), somRTxt(150, 62, '18', 11, c601.ink, 'middle', '700'))
  g.push(somRTxt(150, 140, 'M_max = P·L/4 = 18 kN·m', 10.5, c601.mid))
  g.push(somRLine(280, 30, 280, 150, c601.sep, 1.5, '6 5'))
  g.push(somRTxt(410, 22, 'four-point — P1 = 6 at x = 2, 4', 11, c601.ink, 'middle', '700'))
  g.push(`<polygon points="300,120 350,87 470,87 520,120" fill="${c601.teal}" opacity="0.12"/>`)
  g.push(somRPoly([[300, 120], [350, 87], [470, 87], [520, 120]], c601.teal, 2.4))
  for (const x of [350, 410, 470]) g.push(somRDot(x, 87, c601.ink, 4))
  g.push(somRTxt(410, 79, '12', 11, c601.ink, 'middle', '700'))
  g.push(somRTxt(410, 140, 'M = P1·a = 12 kN·m plateau', 10.5, c601.mid))
  g.push(somRTxt(280, 172, 'plateau/peak = 12/18 = 2/3 — a third traded for V = 0', 10.5, c601.amber, 'middle', '700'))
  return somRSvg(560, 190, 'Solution diagram comparing the two bending-moment diagrams: the carried single 12 kN load peaking at 18 kN·m at midspan against the four-point split holding a constant plateau of 12 kN·m between the loads, ratio 12/18 = 2/3.', g)
}

const somRSol2 = (): string => {
  const g: string[] = []
  g.push(somRRect(70, 30, 108, 18, c601.panel, c601.ink))
  g.push(somRRect(121, 48, 18, 108, c601.white, c601.ink))
  g.push(somRLine(62, 70.5, 190, 70.5, c601.tealInk, 1.6, '5 4'))
  g.push(somRTxt(196, 74, 'NA 95 mm', 10, c601.tealInk, 'start', '700'))
  g.push(somRLine(64, 39, 64, 70.5, c601.amber, 1.4))
  g.push(somRTxt(58, 56, 'd = 35', 10, c601.amber, 'end', '700'))
  g.push(somRTxt(300, 34, 'both centroids sit d = 35 mm from the NA', 10.5, c601.mid))
  g.push(somRTxt(230, 54, 'flange: own 120×20³/12 = 8e4', 10.5, c601.ink, 'start'))
  g.push(somRTxt(230, 72, 'Ad² = 2400 × 35² = 2.94e6', 10.5, c601.ink, 'start'))
  g.push(somRTxt(230, 90, '→ flange 3.02e6 mm⁴', 10.5, c601.amber, 'start', '700'))
  g.push(somRTxt(230, 114, 'web: own 20×120³/12 = 2.88e6', 10.5, c601.ink, 'start'))
  g.push(somRTxt(230, 132, 'Ad² = 2400 × 35² = 2.94e6', 10.5, c601.ink, 'start'))
  g.push(somRTxt(230, 150, '→ web 5.82e6 mm⁴', 10.5, c601.amber, 'start', '700'))
  g.push(somRPill(300, 172, 'I = 3.02e6 + 5.82e6 = 8.84e6 mm⁴', 11))
  return somRSvg(560, 190, 'Solution diagram of the WS3 T-section decomposition about the neutral axis at 95 mm: the flange contributing 3.02e6 mm⁴ and the web 5.82e6 mm⁴ by the parallel-axis theorem with both centroids 35 mm from the axis, summing to I = 8.84e6 mm⁴.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonSom601: Lesson = {
  id: 'som-flexure-formula-earned',
  number: '6.1',
  title: 'The Flexure Formula Earned',
  concepts: ['pure bending', 'flexure formula', 'neutral axis', 'neutral surface', 'second moment of area', 'plane sections remain plane', 'curvature', 'section modulus preview'],
  objectives: [
    'Earn sigma = My/I from the strain geometry of pure bending',
    'Locate the neutral axis at the centroid and know WHY it sits there',
    'Read linear stress ladders on real sections at engine-pinned values',
    'Connect bending moment to curvature: kappa = M/EI and rho = 1/kappa',
  ],
  prerequisites: ['som-singularity-functions-beam-bookkeeping'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'The Pure-Bending Laboratory' },
    { kind: 'para', text: 'Chapter 5 left the carried specimen mid-story: a 6 m simply supported beam carrying 12 kN at midspan, whose peak moment 18 kN·m sits exactly where the shear is busiest. This lesson performs surgery on that specimen. The same 12 kN total is split into two 6 kN loads set down at x = 2 m and x = 4 m, and the arithmetic of the span transforms: the middle 2 m now carries a constant moment with the shear force switched off entirely. Engineers call that stretch pure bending, and they build whole laboratories around it, because it is the one regime where a beam behaves exactly as the simplest theory says it must. This lesson lives on that plateau: it earns the flexure formula there, tests it on a rectangle and a T-beam, and hands the result to lesson 6.2 as a design instrument.' },
    { kind: 'para', text: 'Why insist on a laboratory at all? Because the flexure formula is a chain of three claims — a geometric claim, a material claim, an equilibrium claim — and every one of them is exactly true only when nothing else is happening in the beam. Where shear is alive, sections warp slightly and the moment changes from station to station; the formula survives as an excellent approximation, but the clean derivation deserves a clean stage. The four-point loading purchases that stage with ordinary statics, no exotic rig required: two loads, two supports, and the middle of the span does pure bending for free.' },
    { kind: 'figure', caption: 'Figure F1 — The carried specimen evolving to four-point loading: the shear staircase +6/0/−6 kN and the moment plateau 12 kN·m on [2, 4]', svg: somRF1() },
    { kind: 'para', text: 'Figure F1 stages the evolution in three decks, and the decks must be read together. Deck A shows the loading: two 6 kN forces pressing down at the third points, two 6 kN reactions pushing up at the supports, and nothing between them. Deck B turns that into the shear staircase: +6 kN on the left stretch, zero across the middle, −6 kN on the right — the jump at each load exactly the load itself. Deck C integrates the shear into the moment: the diagram climbs 6x from each support, meets the flat plateau 12 kN·m between the loads, and descends symmetrically. Where the shear diagram is flat at zero, the moment diagram is flat at 12, and that flatness is the entire experimental advantage: every station on [2, 4] is identical, so the section has no excuses about where it sits.' },
    { kind: 'example', title: 'Worked example — WS1: the four-point pure-bending witness', steps: [
      'The same beam as chapter 5 (L = 6 m, total 12 kN) now splits into two 6 kN loads down at x = 2 m and x = 4 m.',
      'Symmetry gives R_A = R_B = 6 kN; the shear reads V = +6 kN on (0, 2), 0 on (2, 4), −6 kN on (4, 6).',
      'The moment rises 6x from each support and meets the constant plateau 12 kN·m on [2, 4] — pure bending, V = 0 there.',
      'The M ladder at x = 1..5 m reads 6 / 12 / 12 / 12 / 6 kN·m, and the identity M = P1·a = 6 × 2 = 12 kN·m prices the plateau in one line.',
      'Carried comparison: the single 12 kN at midspan read M_max = P·L/4 = 18 kN·m; the split reads a plateau/peak of 12/18, plateau 2 m long.',
    ], answer: 'Plateau M = 12 kN·m on a 2 m stretch with V = 0 — the four-point register, carried comparison 12/18 against chapter 5\u2019s single-load peak 18 = P·L/4.' },
    { kind: 'table', caption: 'The WS1 register at a glance — five stations, one plateau', head: ['x (m)', 'V (kN)', 'M (kN·m)', 'What the station teaches'], rows: [
      ['1', '+6', '6', 'shear alive, moment climbing — not yet the laboratory'],
      ['2', '0', '12', 'plateau begins: pure bending from here to x = 4'],
      ['3', '0', '12', 'midspan: identical to x = 2 and x = 4 — no excuses'],
      ['4', '−6', '12', 'plateau ends: the shear returns, the laboratory closes'],
      ['5', '−6', '6', 'mirror of x = 1 — the register is symmetric'],
    ] },
    { kind: 'heading', text: 'Plane Sections Remain Plane' },
    { kind: 'para', text: 'On the plateau the beam bends into a circular arc, and one geometric observation does all the work: cross-sections that were plane before bending stay plane and stay perpendicular to the bent axis. Imagine the beam sliced into a deck of thin cards; bending rotates each card rigidly about one line, it does not bend, twist or warp any card. Slices above one particular surface squeeze shorter, slices below it stretch longer, and the squeeze or stretch grows in exact proportion to the distance y from that surface. The strain therefore varies linearly through the depth: epsilon = −kappa·y measured about the neutral axis, with kappa the curvature — negative above (compression), positive below (tension) for a sagging moment, and exactly zero on the surface itself.' },
    { kind: 'para', text: 'That zero-stretch surface earns its own name, the neutral surface, and its trace on any cross-section is the neutral axis. Nothing in the geometry so far says WHERE the neutral axis lies inside the section — the kinematics only says strain is linear about some line. Finding the line is equilibrium\u2019s job, and it will turn out to be the single most quoted sentence in beam theory: the neutral axis passes through the centroid. Keep the two claims separate in your head — geometry fixes the shape of the strain ladder, equilibrium fixes where the ladder reads zero — and the derivation in the next section will feel inevitable rather than memorised.' },
    { kind: 'figure', caption: 'Figure F2 — Plane sections remain plane: the linear strain geometry, top fibre −7.5e-5, bottom fibre +7.5e-5, zero on the neutral surface', svg: somRF2() },
    { kind: 'para', text: 'Figure F2 shows the deformed segment and its profile side by side. The three nested arcs tell the story: the top fibre curves more tightly and ends up shorter, the dashed middle surface keeps its exact original length, and the bottom fibre curves more gently and ends up longer. The bold end sections stay straight and rock rigidly, perpendicular to the bent axis — that is the assumption in a picture. On the right, the stress wedge Hooke will build from this geometry: compression growing linearly to −15.0 MPa at the top fibre, zero on the neutral axis, tension growing linearly to +15.0 MPa at the bottom, with the sagging sign convention read honestly.' },
    { kind: 'terms', items: [
      { term: 'Pure bending', def: 'A stretch of beam with V = 0 and M constant, as on [2, 4] of the WS1 register; the only regime where the strain geometry is exactly circular and the flexure derivation is exact rather than approximate.' },
      { term: 'Plane sections remain plane', def: 'The kinematic assumption that a cross-section rotates rigidly about the neutral axis without warping; it forces the strain to vary linearly with the distance y from the neutral axis.' },
      { term: 'Neutral surface', def: 'The longitudinal surface that neither stretches nor contracts in bending; every fibre of it keeps its original length, which is the definition that names it.' },
      { term: 'Neutral axis (NA)', def: 'The trace of the neutral surface on a cross-section: the line where epsilon = 0 and sigma = 0, located at the centroid of the section by the zero-force equilibrium of pure bending.' },
      { term: 'Flexure formula', def: 'sigma = M·y/I: bending stress proportional to the distance y from the neutral axis, with the whole-section second moment I in the denominator and the peak at the extreme fibres.' },
      { term: 'Second moment of area (I)', def: 'The integral of y² over the section about the neutral axis, in mm⁴ or m⁴; the rectangle\u2019s is bh³/12, and it is the geometry\u2019s price list for stiffness — area far from the axis counts hugely, area near it barely.' },
      { term: 'Curvature (kappa)', def: 'The rate of rotation per unit length of the bent axis, kappa = M/EI in 1/m; its reciprocal rho = 1/kappa is the radius of the arc the axis bends into.' },
      { term: 'Section modulus (preview)', def: 'S = I/c, the ratio that converts a moment straight to the extreme-fibre stress sigma = M/S in one division; the design instrument lesson 6.2 will sharpen into beam sizing.' },
    ] },
    { kind: 'heading', text: 'Three Steps to the Flexure Formula' },
    { kind: 'para', text: 'The derivation is three moves, each borrowed from a different discipline, and the order is not decoration. Geometry (kinematics) hands over a strain that varies linearly with y. Hooke\u2019s law (the material) converts that linear strain into a linear stress — a ladder of the same shape, scaled by E. Equilibrium (statics) then does two jobs at once: the vanishing of the axial force resultant decides where the ladder reads zero, and the moment resultant decides what the ladder\u2019s slope must be for the applied moment M. Figure F3 maps the moves before any algebra arrives, because students who memorise the algebra without the map cannot say why the neutral axis sits where it sits.' },
    { kind: 'figure', caption: 'Figure F3 — The derivation map: geometry makes strain linear, Hooke makes stress linear, equilibrium places the NA and delivers sigma = My/I', svg: somRF3() },
    { kind: 'derivation', title: 'The Flexure Formula, Earned', statement: 'For an elastic beam in pure bending, the stress at distance y from the neutral axis is sigma = M·y/I, with the NA passing through the centroid of the section.', steps: [
      { label: 'Geometry: strain is linear', formula: '\\varepsilon = -\\kappa\\,y', explanation: 'Plane sections remain plane and rotate rigidly about the neutral axis, so every fibre\u2019s strain is proportional to its signed distance y from that axis — negative above (compression) and positive below (tension) for sagging. The proportionality constant is the curvature kappa, so the whole claim compresses to epsilon = −kappa·y.' },
      { label: 'Material: Hooke makes stress linear', formula: '\\sigma = E\\,\\varepsilon = -E\\,\\kappa\\,y', explanation: 'Inside the elastic range stress is proportional to strain, so the stress profile is a linear ladder of the same slope, scaled by E. Every honesty limit of the final formula is bought at this step: the ladder is exactly as true as Hooke\u2019s law is.' },
      { label: 'Equilibrium: the force resultant vanishes', formula: '\\int_A \\sigma\\,dA = -E\\kappa \\int_A y\\,dA = 0', explanation: 'Pure bending applies no net axial force to the section, so the stress integral must vanish. Since E·kappa is not zero, the first moment of the section about the NA must vanish — integral y dA = 0. The unique line about which a section\u2019s first moment vanishes is the line through its centroid: THE NEUTRAL AXIS PASSES THROUGH THE CENTROID, wherever the shape puts it.' },
      { label: 'Equilibrium: the moment resultant', formula: 'M = \\int_A y\\,\\sigma\\,dA = E\\kappa \\int_A y^2\\,dA = E\\,I\\,\\kappa', explanation: 'The applied moment equals the sum of each fibre\u2019s stress times its lever arm y. The integral of y² over the whole section is its second moment I, and the resulting M = E·I·kappa is the moment–curvature law: moment and curvature are proportional through the flexural rigidity EI.' },
      { label: 'Eliminate kappa', formula: '\\sigma = \\frac{M\\,y}{I}', explanation: 'Dividing the stress profile sigma = −E·kappa·y by kappa from the moment equation eliminates the curvature and leaves the flexure formula: sigma = M·y/I, linear in y, zero on the NA, extreme at the fibres, with the sag-tension signs read honestly against the picture.' },
    ], result: 'sigma = M·y/I with the NA at the centroid; kappa = M/EI and rho = 1/kappa ride along for free.' },
    { kind: 'para', text: 'The centroid result deserves its own paragraph, because it is the step students most often assume rather than earn. Nothing about shape preference put the NA at the centroid; the zero-force equilibrium of pure bending did, through the vanishing of integral y dA. For the symmetric rectangle the centroid happens to sit at mid-height, which makes the ladder comfortably symmetric. But the WS3 T-beam later in this lesson shows the same law dragging the neutral axis toward the wide flange, 95 mm up a 140 mm section — equilibrium, not symmetry, decides, and the designer who forgets which step placed the axis will not know when the placement moves.' },
    { kind: 'para', text: 'One sign convention, read honestly. For a sagging (positive) moment the top fibres compress and the bottom fibres stretch, so with y measured upward from the NA the strain is epsilon = −kappa·y and the stress carries the same minus sign; with y measured downward the formula reads sigma = M·y/I with both positive at the bottom. The magnitudes are what the ladder reads; the signs are what the fibre feels. Keep the picture in your head — compression top, tension bottom for a sagging beam, reversed for hogging — and the algebra will never lie to you, because every sign in the formula is just the picture written down.' },
    { kind: 'heading', text: 'The Rectangle Witness: The Ladder and the Curvature' },
    { kind: 'para', text: 'Feed the formula the library register: the WS2 rectangle, 120 mm wide by 200 mm deep, with E = 200 GPa. Its constants are A = 0.024 m² = 24000 mm², I_z = bh³/12 = 8.0e-5 m⁴ = 80.0e6 mm⁴, and c = 100 mm from the NA to the outer fibre. At the plateau moment M = 12 kN·m the formula prices every fibre at once, and the ladder it produces is the exam\u2019s favourite sketch. Every number below is pinned by the engine at the 7-decimal truth — quoted, never recomputed.' },
    { kind: 'example', title: 'Worked example — WS2: the rectangle stress ladder and curvature', steps: [
      'Constants: rectangle 120 × 200 mm, E = 200 GPa; A = 0.024 m² = 24000 mm², I_z = bh³/12 = 8.0e-5 m⁴ = 80.0e6 mm⁴, c = 100 mm.',
      'Peak at the plateau: sigma_max = Mc/I = 12e6 × 100/8.0e7 = 15.0 MPa — compression on the top fibre, tension on the bottom.',
      'The ladder at y = 0 / 50 / 100 mm from the NA reads 0 / 7.5 / 15 MPa — equal steps, strictly linear.',
      'Strain: epsilon_max = sigma_max/E = 15.0/200000 = 7.5e-5; the top fibre contracts 0.15 mm over the 2 m gauge.',
      'Curvature: kappa = M/EI = 7.5e-4 1/m, so rho = 1/kappa = 1333.3333333 m — the arc of Figure F5.',
      'Carried comparison: at the single-load peak M = 18 kN·m the same rectangle reads sigma_max = 22.5 MPa, and the margin to yield (sigma_y 250) at the plateau reading is 235.0 MPa.',
    ], answer: 'sigma_max = 15.0 MPa at M = 12 kN·m; ladder 0 / 7.5 / 15 MPa; kappa = 7.5e-4 1/m, rho = 1333.3333333 m; NA at the centroid; at M = 18, sigma_max = 22.5 MPa, margin 235.0 MPa.' },
    { kind: 'formula', name: 'Second moment of a rectangle', latex: 'I_z = \\dfrac{b h^3}{12}', note: 'about the centroidal axis parallel to the base b, with h the bending depth: 120 × 200³/12 = 8.0e-5 m⁴ = 80.0e6 mm⁴ for the WS2 witness.' },
    { kind: 'figure', caption: 'Figure F4 — The WS2 stress ladder: −15.0/−7.5/0/+7.5/+15.0 MPa across the 120 × 200 rectangle, equal 7.5 MPa steps per 50 mm', svg: somRF4() },
    { kind: 'para', text: 'Figure F4 is the ladder to memorise, in both of its costumes. On the section itself, the five rungs sit 50 mm apart and each step is exactly 7.5 MPa, because the profile is the straight line sigma = M·y/I: half the distance, half the stress; the NA rung reads zero by definition; the two outer rungs read the full 15.0 MPa with opposite signs. On the graph to the right the same data is a single straight line through the zero axis — no curvature anywhere, because nothing in sigma = My/I bends. Nothing about the ladder depends on the area being large; it depends only on distance and on I. That is the first hint of the WS3 lesson to come, where equal areas produce profoundly unequal stresses.' },
    { kind: 'formula', name: 'Moment–curvature', latex: '\\kappa = \\dfrac{M}{E\\,I}, \\qquad \\rho = \\dfrac{1}{\\kappa}', note: 'at M = 12 kN·m on the WS2 rectangle: kappa = 7.5e-4 1/m and rho = 1333.3333333 m; EI is the flexural rigidity, the beam\u2019s resistance to being bent into an arc.' },
    { kind: 'figure', caption: 'Figure F5 — Curvature made visible: kappa = M/EI = 7.5e-4 1/m, rho = 1333.3333333 m, top-fibre contraction 0.15 mm over the 2 m gauge', svg: somRF5() },
    { kind: 'para', text: 'Figure F5 draws the arc the ladder belongs to, and its most honest feature is the word exaggerated in the title. A radius of 1333.3333333 m is a nearly flat curve — drawn to true scale over the 2 m gauge the arc would be indistinguishable from its chord, which is why bending experiments read strain gauges rather than rulers: the measurable signature is the 0.15 mm contraction of the top fibre, not any visible sag. The physics content is the proportionality: double the moment and kappa doubles, rho halves, and every rung of the stress ladder doubles with it. The beam is a linear instrument, and kappa = M/EI is its calibration line.' },
    { kind: 'heading', text: 'The T-Beam: Stress Follows Distance, Not Area' },
    { kind: 'para', text: 'Break the symmetry and the formula\u2019s character shows. The WS3 witness is a T-beam: flange 120 × 20 on top, web 20 × 120 below it, overall depth 140 mm — and here is the tempting trap — the two pieces have EQUAL areas, 2400 mm² each. Equilibrium still demands the NA at the centroid, and for this T the centroid sits at ybar = 95 mm from the bottom, pulled toward the heavy flange side: 140 − 95 = 45 mm below the top face. The second moment assembles by the parallel-axis theorem, piece by piece: the flange contributes 3.02e6 mm⁴, the web 5.82e6 mm⁴, and I = 8.84e6 mm⁴ about the neutral axis.' },
    { kind: 'para', text: 'Now read the fibres at the plateau moment M = 12 kN·m. The top fibre is only c_top = 45 mm from the NA and reads sigma_top = 61.0859729 MPa; the bottom fibre is c_bot = 95 mm away and reads sigma_bot = 128.9592760 MPa — more than twice the top reading, despite the flange being six times wider than the web. Stress follows DISTANCE, not area, and no sentence in this lesson pays its way better: students who carry the intuition stress spreads over area will misread every asymmetric section they meet. Figure F6 shows the unequal ladder that equal areas produced.' },
    { kind: 'figure', caption: 'Figure F6 — The WS3 T-section: NA at ybar = 95 mm from the bottom, c_top 45 mm, c_bot 95 mm, and the unequal fibre readings 61.0859729 / 128.9592760 MPa', svg: somRF6() },
    { kind: 'para', text: 'Figure F6 deserves the slow read. The NA sits 95 mm above the bottom — above mid-height, because the wide flange drags the centroid toward itself — so the compression zone above the axis is shallow (45 mm) while the tension zone below is deep (95 mm). The linear ladder still runs, but its slope is steeper than the rectangle\u2019s because I shrank from 8.0e7 to 8.84e6 mm⁴, and the two fibre readings differ by the ratio of their distances alone: 95 to 45, which is 128.9592760 to 61.0859729. Equal areas, unequal stresses — that sentence is the whole witness, and the profile wedge on the right of the figure is the sentence drawn.' },
    { kind: 'para', text: 'The parallel-axis arithmetic deserves one worked breath, because it is the second-most-fumbled computation in the chapter. Both piece centroids happen to sit exactly 35 mm from the NA — the web\u2019s at 60 mm and the flange\u2019s at 130 mm, straddling 95 symmetrically — so each piece contributes its own second moment plus A·d² = 2400 × 35² = 2.94e6 mm⁴. The flange\u2019s own term is a sliver (120 × 20³/12 = 8e4 mm⁴) while the web\u2019s own term is respectable (20 × 120³/12 = 2.88e6 mm⁴), yet both totals are dominated by the identical Ad² shift. Notice what that says: distance from the axis, squared, beats local size — the same lesson the stresses taught, one level deeper in the mathematics.' },
    { kind: 'table', caption: 'The three witnesses of seat 6.1, all fed by the carried register', head: ['Witness', 'Section / span', 'Headline numbers', 'The lesson it teaches'], rows: [
      ['WS1', '6 m beam, four-point 6 + 6 kN', 'V = 0, M = 12 kN·m plateau on [2, 4]; ladder 6/12/12/12/6', 'pure bending is a real, purchasable regime'],
      ['WS2', 'rectangle 120 × 200, E 200 GPa', 'sigma_max 15.0 MPa; kappa 7.5e-4 1/m; rho 1333.3333333 m', 'the linear ladder and the moment–curvature law'],
      ['WS3', 'T flange 120 × 20 + web 20 × 120', 'ybar 95 mm; I 8.84e6 mm⁴; 61.0859729 / 128.9592760 MPa', 'stress follows distance, not area; NA rides the centroid'],
    ] },
    { kind: 'heading', text: 'The Honest Limits of sigma = My/I' },
    { kind: 'para', text: 'State the limits as honestly as the formula. The derivation is exact for pure bending of a prismatic elastic beam whose sections stay plane; the shear-free plateau honours every word of that sentence, which is what made it worth purchasing in WS1. The material step is Hooke\u2019s law, so the linear ladder is a fiction beyond the elastic range — the formula is earned only inside it. At the plateau reading the rectangle works at 15.0 MPa against sigma_y = 250, a margin of 235.0 MPa pinned by the engine; even at the carried peak of 22.5 MPa the linear read remains comfortably honest. And plane sections do warp slightly where shear is alive, which is why careful writers apply the flexure formula at stations away from concentrated loads whenever the problem allows the choice.' },
    { kind: 'para', text: 'The formula\u2019s next life is design. Divide I by the extreme-fibre distance c and the pair collapses into the section modulus S = I/c — for the WS2 rectangle, S = I/c = 8.0e5 mm³ — so that sigma_max = M/S prices a whole section in one division, no ladder required. That quotient is the deepest practical consequence of the derivation: it packs geometry and distance into one number a designer can compare across candidate sections. Lesson 6.2 takes it from there — allowables, several materials, and the sizing of real beams — exactly as the chapter arc promised.' },
    { kind: 'callout', tone: 'exam', title: 'What exams ask from 6.1', text: 'Four question families dominate. State the three-step derivation and justify the NA at the centroid through integral y dA = 0 — the justification, not the location, is what earns the marks. Compute I for a rectangle (bh³/12) and a T (parallel axis), then read the full stress ladder at a named moment. Convert moment to curvature, kappa = M/EI, and quote rho = 1/kappa with units — 1/m against m is a graded distinction. And explain why equal areas do not mean equal stresses: the WS3 witness pair 61.0859729 / 128.9592760 MPa is the favourite conceptual trap. Sketch the ladder in every answer; examiners reward the shape as much as the number.' },
    { kind: 'exercises', title: 'Seat 6.1 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three steps that earn the flexure formula, and state where the neutral axis sits and which step puts it there.', solution: [
          'Step one, geometry: plane sections remain plane, so strain varies linearly, epsilon = −kappa·y about the NA — negative above, positive below for sagging.',
          'Step two, material: Hooke\u2019s law converts the linear strain into a linear stress ladder, sigma = E·epsilon, honest only inside the elastic range.',
          'Step three, equilibrium: the zero force resultant forces integral y dA = 0, which places the NA at the centroid, and the moment resultant M = integral y·sigma dA then delivers sigma = My/I.',
          'So the NA sits at the centroid — by equilibrium, not by symmetry or shape preference.',
          'Check the logic against Figure F3: geometry fixed the ladder\u2019s shape, equilibrium fixed where it reads zero — the two jobs are different and both are essential.',
        ], answer: 'Geometry (linear strain), Hooke (linear stress), equilibrium (zero force resultant puts the NA at the centroid; the moment resultant gives sigma = My/I).' },
        { q: 'On the plateau of the WS1 register, what are V and M, and why is that combination called the honest laboratory?', solution: [
          'V = 0 and M = 12 kN·m constant on [2, 4] — the middle 2 m of the split register, between the two 6 kN loads.',
          'With V = 0 there is no shear partner and no span-wise change of moment, so the strain geometry is exactly the circular arc the derivation assumes.',
          'Every station on the plateau is identical, so any section cut there is as good as any other — no favourable or unlucky station to argue about.',
          'Compare the carried single-load case: M_max = 18 kN·m sits exactly where V is largest, so stress and shear complicate each other at the same station.',
          'That is the honesty: the four-point arrangement traded a third of the peak moment (12 against 18) to purchase the exact conditions the flexure derivation demands.',
        ], answer: 'V = 0 with M = 12 kN·m constant: pure bending, the exact regime the derivation assumes, which is why the plateau is the honest laboratory.' },
        { q: 'At the neutral axis of the WS2 rectangle, what are epsilon and sigma, and why must both vanish there?', solution: [
          'Both vanish: epsilon = 0 and sigma = 0 on the neutral axis, at mid-height 100 mm from either fibre.',
          'The strain must vanish by definition — the neutral surface neither stretches nor contracts, and that property is what names it.',
          'The stress then vanishes because Hooke\u2019s law multiplies the zero strain by E: no strain, no stress, regardless of how large the moment is.',
          'Geometrically the NA passes through the centroid, where integral y dA = 0; for the symmetric rectangle the centroid coincides with mid-height.',
          'Feel the ladder: 0 / 7.5 / 15 MPa at 0 / 50 / 100 mm — the zero rung is the axis itself, the anchor every other reading leans on.',
        ], answer: 'epsilon = 0 and sigma = 0 on the NA: zero strain by definition of the neutral surface, zero stress by Hooke; the axis sits at the centroid.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the WS2 rectangle (120 × 200 mm) at the plateau M = 12 kN·m, compute I_z and sigma_max, and read the ladder at 50 mm from the NA.', solution: [
          'I_z = bh³/12 = 120 × 200³/12 = 8.0e-5 m⁴ = 80.0e6 mm⁴, with c = 100 mm.',
          'Peak: sigma_max = Mc/I = 12e6 × 100/8.0e7 = 15.0 MPa — compression top, tension bottom for the sagging plateau.',
          'Ladder at y = 50 mm: sigma = M·y/I = 12e6 × 50/8.0e7 = 7.5 MPa, exactly half the fibre reading.',
          'The linear law in action: half the distance, half the stress; at the NA itself the rung reads 0.',
          'Full ladder for the sketch: −15.0 / −7.5 / 0 / +7.5 / +15.0 MPa at +100 / +50 / 0 / −50 / −100 mm — Figure F4 drawn from numbers.',
        ], answer: 'I_z = 8.0e-5 m⁴ = 80.0e6 mm⁴; sigma_max = 15.0 MPa; at 50 mm the stress is 7.5 MPa.' },
        { q: 'A square section 100 × 100 mm carries M = 10 kN·m. Compute I about the NA, the peak stress, and the stress at 25 mm from the NA.', solution: [
          'I = b·h³/12 = 100 × 100³/12 = 8333333.3333 mm⁴, with c = 50 mm to either fibre.',
          'Peak: sigma_max = Mc/I = 10e6 × 50/8333333.3333 = 60.0 MPa.',
          'At y = 25 mm: sigma = 10e6 × 25/8333333.3333 = 30.0 MPa — half the peak for half the distance.',
          'Check the ladder shape: rungs 0 / 30.0 / 60.0 MPa at 0 / 25 / 50 mm — linear all the way, as the formula promises.',
          'Moral for later: a square is the worst proportioned rectangle — the 120 × 200 witness carries more moment at less stress because depth enters I cubed.',
        ], answer: 'I = 8333333.3333 mm⁴; sigma_max = 60.0 MPa at the fibres; 30.0 MPa at 25 mm from the NA.' },
        { q: 'The carried comparison: the same 12 kN total applied once at midspan (chapter 5) versus split into 6 kN at x = 2 and x = 4. Compute both peak/plateau moments and the plateau-to-peak ratio. (Solution figure attached.)', figures: [{ caption: 'The two moment diagrams: the carried single load peaking at 18 = P·L/4 against the four-point plateau of 12 = P1·a.', svg: somRSol1() }], solution: [
          'Carried single load: M_max = P·L/4 = 12 × 6/4 = 18 kN·m at midspan — chapter 5\u2019s read.',
          'Four-point split: M = P1·a = 6 × 2 = 12 kN·m, constant on [2, 4] — the plateau.',
          'Plateau-to-peak ratio: 12/18 = 2/3 — the split surrenders a third of the peak moment.',
          'The price buys purity: what the plateau loses in magnitude it gains in V = 0 across the whole middle stretch.',
          'The solution figure shows both diagrams to the same scale: a triangle peaking at 18 beside a flat table at 12 — the honest laboratory is visibly flatter.',
        ], answer: 'M_max 18 kN·m (single load) against the plateau 12 kN·m (four-point); ratio 12/18 = 2/3, traded for a shear-free middle 2 m.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive I_z = bh³/12 from the definition I = integral y² dA, measuring y from the centroidal axis of the rectangle.', solution: [
          'Set up: a strip of width b at distance y, of height dy, has dA = b·dy, so I = integral from −h/2 to +h/2 of y²·b·dy.',
          'Integrate: the antiderivative is b·y³/3, to be evaluated between the limits −h/2 and +h/2.',
          'Evaluate: b/3 × [(h/2)³ − (−h/2)³] = b/3 × [h³/8 + h³/8] = b·h³/12.',
          'Read the cube: doubling the depth multiplies I by eight — depth is the expensive direction, which is why beams are laid wide and deep rather than square.',
          'Apply to the witness: 120 × 200³/12 = 8.0e-5 m⁴ = 80.0e6 mm⁴, the engine-pinned WS2 constant used in every ladder of this lesson.',
        ], answer: 'I_z = integral −h/2..h/2 of b·y² dy = b·h³/12; for 120 × 200 mm this is 8.0e-5 m⁴ = 80.0e6 mm⁴.' },
        { q: 'Reconstruct the WS3 T-beam\u2019s I by the parallel-axis theorem, piece by piece, and verify the engine-pinned total. (Solution figure attached.)', figures: [{ caption: 'The T decomposed about the NA at 95 mm: each 2400 mm² piece contributes its own second moment plus Ad² with d = 35 mm.', svg: somRSol2() }], solution: [
          'Geometry: flange 120 × 20 on top, web 20 × 120 below, d = 140 mm, A_f = A_w = 2400 mm², ybar = 95 mm from the bottom.',
          'Both centroids sit 35 mm from the NA: the web\u2019s at 60 mm and the flange\u2019s at 130 mm, and 95 − 60 = 130 − 95 = 35 — the T straddles its own axis symmetrically in area, not in width.',
          'Flange: own I = 120 × 20³/12 = 8e4 mm⁴, plus Ad² = 2400 × 35² = 2.94e6 mm⁴, total 3.02e6 mm⁴.',
          'Web: own I = 20 × 120³/12 = 2.88e6 mm⁴, plus the same Ad² = 2.94e6 mm⁴, total 5.82e6 mm⁴.',
          'Sum: I = 3.02e6 + 5.82e6 = 8.84e6 mm⁴ — the pinned total, with the Ad² shifts dominating both pieces.',
          'The solution figure lays out both computations beside the section; note that the shift term, not the local size, sets each total — distance squared beats geometry again.',
        ], answer: 'Flange 3.02e6 mm⁴ + web 5.82e6 mm⁴ = I = 8.84e6 mm⁴ about the NA at ybar = 95 mm; both pieces share d = 35 mm.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The WS3 T-beam is INVERTED — flange 120 × 20 at the bottom, web 20 × 120 above. At the same M = 12 kN·m, locate the NA and read both fibre stresses, and say what changed and what did not.', solution: [
          'Flip the geometry: measuring from the bottom, the flange centroid now sits at 10 mm and the web\u2019s at 80 mm.',
          'Centroid: ybar = (2400 × 10 + 2400 × 80)/4800 = 45 mm from the bottom — the NA chases the flange, which now hangs at the bottom.',
          'Distances swap: c_top = 95 mm, c_bot = 45 mm, and I is unchanged at 8.84e6 mm⁴, because the flip preserves every distance-to-NA in the section.',
          'Readings swap: the top fibre now reads 128.9592760 MPa and the bottom 61.0859729 MPa — the same two numbers with their hats exchanged.',
          'The law holds: stress followed distance before the flip and follows distance after it; only the geography moved.',
        ], answer: 'ybar = 45 mm from the bottom; c_top 95, c_bot 45; sigma_top = 128.9592760 MPa, sigma_bot = 61.0859729 MPa — same I, same numbers, exchanged hats.' },
        { q: 'Curvature workout on the WS2 rectangle at the plateau: compute kappa, rho, and the top-fibre change over the 2 m gauge, and explain why rho is so enormous.', solution: [
          'Flexural rigidity: EI = 200e9 × 8.0e-5 = 1.6e10 N·m².',
          'Curvature: kappa = M/EI = 12/1.6e10 = 7.5e-4 1/m — the pinned value.',
          'Radius: rho = 1/kappa = 1333.3333333 m — over a kilometre of radius for a 12 kN·m plateau.',
          'Fibre change: epsilon_max = 7.5e-5, so over the 2 m gauge the top fibre contracts 0.15 mm — measurable by a strain gauge, invisible to a ruler.',
          'Why so enormous: EI is huge in SI units, so a modest M bends the beam almost imperceptibly — which is exactly why bending experiments are strain-gauge experiments, as Figure F5 confesses with the word exaggerated.',
        ], answer: 'kappa = 7.5e-4 1/m; rho = 1333.3333333 m; the top fibre contracts 0.15 mm over 2 m — the arc is real but nearly flat, because EI dwarfs M.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Margin audit: with sigma_y = 250 MPa, quote the WS2 rectangle\u2019s margin to yield at the plateau reading, express the working stress as a share of yield, and state what the linear derivation demands of that share.', solution: [
          'Plateau reading: sigma_max = 15.0 MPa at M = 12 kN·m — the stress the ladder tops out at.',
          'Margin: 250 − 15.0 = 235.0 MPa — the engine-pinned figure.',
          'Share of yield: 15.0 MPa is 6% of the 250 MPa yield strength — the plateau works the material at one-sixteenth of its capacity.',
          'Even at the carried peak, M = 18 kN·m reads sigma_max = 22.5 MPa, still deep inside the elastic range.',
          'The demand: the derivation is only as honest as Hooke\u2019s law, so the linear ladder must stay inside the elastic range — at 6% of yield it does, with room to spare, and the honest-limits paragraph can rest easy.',
        ], answer: 'Margin 235.0 MPa at the plateau; the working stress is 6% of yield, so the linear read is comfortably honest; the carried peak 22.5 MPa stays inside the elastic range too.' },
        { q: 'The WS3 trap, stated and dismantled: the flange and web both have A = 2400 mm², yet their extreme-fibre stresses differ by more than a factor of two. Show the two readings from the pinned constants and explain precisely what a student who equates area with stress has misunderstood.', solution: [
          'The pinned readings: sigma_top = 61.0859729 MPa at c_top = 45 mm; sigma_bot = 128.9592760 MPa at c_bot = 95 mm.',
          'The ratio 128.9592760/61.0859729 = 95/45 — exactly the ratio of the distances, and nothing else.',
          'The formula says so: sigma = M·y/I contains area NOWHERE — only the distance y and the whole-section second moment I.',
          'Where area actually enters: through I in the denominator, where it is weighted by y² — area far from the NA counts hugely, area near it barely at all.',
          'The student\u2019s error: treating stress as load divided by local area. Bending stress is not a sharing-out; it is a linear ladder in y, and the NA\u2019s position at 95 mm — pulled toward the heavy flange — fixes which zone is deep and which is shallow.',
        ], answer: '61.0859729 vs 128.9592760 MPa, in the ratio 45 : 95 of their distances; area enters only through I weighted by y², so equal areas produce unequal stresses.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the complete derivation essay: from plane sections to sigma = My/I with the centroid argument explicit, then apply it to the WS2 rectangle to produce the ladder, the curvature and the margin, and close with the honest limits. Every number you quote must be the engine-pinned value.', solution: [
          'Geometry: plane sections remain plane and rotate rigidly about the NA, so epsilon = −kappa·y — linear in y, zero on the neutral surface.',
          'Material: Hooke gives sigma = E·epsilon, a linear stress ladder of slope E·kappa, valid only inside the elastic range.',
          'Equilibrium, force: pure bending applies no axial resultant, so integral sigma dA = 0 forces integral y dA = 0 about the NA — the NA passes through the centroid, wherever the shape puts it.',
          'Equilibrium, moment: M = integral y·sigma dA = E·kappa·I defines I as the second moment, eliminates kappa, and delivers sigma = M·y/I.',
          'Application: the WS2 rectangle has I_z = 8.0e-5 m⁴ = 80.0e6 mm⁴ and c = 100 mm, so at M = 12 kN·m the ladder runs −15.0/−7.5/0/+7.5/+15.0 MPa, kappa = 7.5e-4 1/m, rho = 1333.3333333 m, and the margin to yield is 235.0 MPa.',
          'Limits: the ladder is exact on the shear-free plateau, honest inside the elastic range, and it silently assumes plane sections — where shear lives, sections warp and the formula\u2019s word ends; that is why WS1 bought a plateau with V = 0 before this lesson spent it.',
        ], answer: 'The three-step arc earns sigma = My/I with the NA at the centroid; on the WS2 rectangle at M = 12 kN·m it reads 15.0 MPa at the fibres, kappa 7.5e-4 1/m, rho 1333.3333333 m, margin 235.0 MPa — honest inside the elastic range on the V = 0 plateau.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 6.1 check', items: [
      { q: 'For ANY cross-section in pure bending — the WS3 T-beam included — the neutral axis passes through the centroid because…', options: [
        'the centroid is always the point of maximum bending stress',
        'plane sections remain plane, which forces the NA to the centroid by geometry alone',
        'the zero force resultant demands integral y dA = 0 about the NA, and the centroid is the unique line with that property',
        'the material\u2019s elastic modulus E is smallest at the centroid',
        'the moment resultant M = integral y·sigma dA vanishes on any axis through the centroid',
      ], answer: 2, explain: 'Pure bending applies no net axial force to the section, so the stress integral must vanish: integral sigma dA = E·kappa·integral y dA = 0, and since E·kappa is not zero the first moment about the NA must vanish — a property only the centroidal axis has. Geometry (option 1) delivers the linear strain but says nothing about where the zero line sits; equilibrium, not kinematics, places the NA. Option 0 is false at both ends: the centroid is where stress is ZERO, the opposite of maximum — the extreme fibres carry the peak. Option 3 invents a material gradient; E is a constant of the material, not a function of position in the section. Option 4 invokes the wrong resultant: it is the FORCE resultant that vanishes at the centroid; the moment resultant there equals M, not zero.' },
      { q: 'On the WS2 rectangle at M = 12 kN·m, the bending stress at 50 mm from the neutral axis is…', options: [
        '15.0 MPa — the same as the extreme fibre, because stress does not vary within the section',
        '3.75 MPa — stress falls with the square of distance, and 50 is half of 100',
        '0 MPa — bending stress lives only at the extreme fibres',
        '7.5 kPa — the right digits with a units slip',
        '7.5 MPa — exactly half the 15.0 MPa fibre reading, by the linear law sigma = My/I',
      ], answer: 4, explain: 'The flexure formula is linear in y: sigma = M·y/I = 12e6 × 50/8.0e7 = 7.5 MPa, and the ladder rungs step 7.5 MPa per 50 mm — 0 at the NA, 7.5 at 50 mm, 15.0 at the fibre. Option 0 flattens the ladder: stress varying with distance IS the content of the formula, and the fibre value belongs only at the fibre. Option 1 imports the wrong power — strain geometry is linear and sigma follows y to the FIRST power; y² appears only inside I, not in the profile. Option 2 confuses the zero rung: only the NA itself reads zero; at 50 mm the station is halfway up the ladder, not at its foot. Option 3 slips the units: with N, mm and mm⁴ the result lands in N/mm² = MPa, so 7.5 MPa — three orders of magnitude above kPa.' },
      { q: 'For the WS2 rectangle at M = 12 kN·m, the curvature kappa = M/EI equals…', options: [
        '1.5e5 1/m — the moment divided by I alone, with E dropped',
        '1333.3333333 1/m — the radius quoted as a curvature',
        '7.5e-4 m — the right digits with the wrong units',
        '7.5e-4 1/m — and rho = 1/kappa = 1333.3333333 m',
        '1.875e-4 1/m — as if the rectangle\u2019s I were four times larger',
      ], answer: 3, explain: 'kappa = M/EI = 12/(200e9 × 8.0e-5) = 7.5e-4 1/m, and its reciprocal is the radius rho = 1333.3333333 m — curvature is an angle per unit length (1/m), the radius is a length (m), and the pair invert each other through kappa·rho = 1. Option 0 drops E from the denominator and inflates the answer by a factor of 2e9: M/I is not a curvature, it is a stress-like quantity. Option 1 is the radius wearing the wrong hat — 1333.3333333 is metres, not inverse metres, and swapping rho for kappa inverts the geometry of the arc. Option 2 has the digits right and the units wrong: a curvature expressed in metres would be an angle with no turn in it. Option 4 divides by 6.4e10 instead of 1.6e10, as though I were bh³/48 — the rectangle\u2019s constant is bh³/12, pinned at 8.0e-5 m⁴.' },
      { q: 'The WS3 T-beam (flange 120 × 20 on top, web 20 × 120 below, I = 8.84e6 mm⁴, M = 12 kN·m) carries at its TOP fibre…', options: [
        '128.9592760 MPa — the larger reading, because the flange has the larger area',
        '61.0859729 MPa — Mc_top/I with c_top = 45 mm, since the NA sits at ybar = 95 mm',
        '15.0 MPa — the rectangle\u2019s fibre reading carried over unchanged',
        'zero — the wide flange shields itself from bending',
        'equal stress top and bottom, because the two pieces have equal areas of 2400 mm²',
      ], answer: 1, explain: 'The NA sits at the centroid, ybar = 95 mm from the bottom, so the top fibre is only c_top = 140 − 95 = 45 mm away: sigma_top = M·c_top/I = 12e6 × 45/8.84e6 = 61.0859729 MPa, while the bottom fibre at 95 mm reads 128.9592760 MPa — stress follows distance, not area. Option 0 quotes the BOTTOM fibre\u2019s number and justifies it with area, the exact trap: area enters only through I, weighted by y², never as a local divisor. Option 2 carries the WS2 rectangle\u2019s 15.0 MPa across sections — a different I and a different c make a different reading, and the T\u2019s I is nearly ten times smaller. Option 3 invents shielding; the flange carries the full linear-ladder value at its own distance, 61.0859729 MPa. Option 4 equates equal areas with equal stresses, which the pinned pair disproves in one line: the ratio is 95/45, the ratio of distances.' },
      { q: 'The honest-limits paragraph of the derivation: the linear stress ladder may be quoted because…', options: [
        'equilibrium holds beyond yield too, so the formula survives plastic flow unchanged',
        'the margin is 235.0 MPa, so the beam is overdesigned and must be slimmed before the formula is honest',
        'plane sections remain plane even after yielding, keeping strain linear and stress linear together',
        'the plateau works the rectangle at 15.0 MPa against sigma_y = 250 — 6% of yield, deep inside the elastic range where Hooke\u2019s law is honest',
        'the margin must exceed 235.0 MPa for every beam, or the derivation collapses',
      ], answer: 3, explain: 'The material step of the derivation IS Hooke\u2019s law, so the linear ladder is exactly as honest as the elastic range is; at the plateau the rectangle works at 15.0 MPa of its 250 MPa yield — 6% of yield, margin 235.0 MPa — comfortably inside that range, which is what licenses the ladder. Option 0 keeps equilibrium but drops the material: equilibrium alone never makes stress proportional to strain, and past yield the linear ladder is a fiction. Option 1 misreads a margin as a design verdict — lesson 6.1 earns the formula, lesson 6.2 judges designs, and nothing here demands slimming. Option 2 halves the assumption: plane sections keep STRAIN linear after yield, but stress stops tracking strain once Hooke fails, so linearity of strain no longer buys linearity of stress. Option 4 hard-codes a threshold: 235.0 MPa is this witness\u2019s margin at this moment, not a universal validity condition.' },
    ] },
  ],
}
