import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 6 "Bending Stresses in Beams" —
 * COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 28 (2026-12-20) under the whole-chapter cadence, all
 * four seats as docs/research/sm-ch06-wip/part-som60{1,2,3,4}.ts. The
 * verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm6.py — 141/141 GREEN pre-prose, every witness
 * engine-computed at double precision) and the master plan
 * docs/research/sm-ch06-wip/SM_CH06_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch06-ground: Beer, Johnston, DeWolf & Mazurek 7e ch.4 'Pure
 * Bending' (the flexure derivation read LIVE in the downloaded book PDF
 * pp. 229-233: strain linear in y, Hooke, integral y dA = 0 puts the neutral
 * axis at the centroid, M = -integral y sigma dA gives sigma = -My/I) and
 * ch.6 'Shearing Stresses in Beams and Thin-Walled Members' (6.2-6.9 incl.
 * Shear Center p. 414) — the REAL-BOOK leg (study-never-reproduce), NPTEL
 * Strength of Materials IITM 112106319 (K. Ramesh) lec26 'Bending 4 — Shear
 * Stress in Beams' + lec28 'Bending 6 — Shear in I-Beams and Shear Centre'
 * (live 2026-12-20) — the tau = VQ/(Izz t) arc and the shear-centre concept,
 * Hibbeler 9e/10e ch.6 'Bending' (6.4 The Flexure Formula p. 289; 6.5
 * Unsymmetric Bending p. 306 — web-confirmed), GATE 2026 ME Section 2, and
 * the library's own ch.1-5 registers (E 200 GPa, nu 0.30, G 76923.0769 MPa,
 * sigma_y 250 MPa, tau_y 144.3376 MPa) — six independent legs, two real
 * books. THE AMENDMENT-16 SVG AUDIT: scripts/sm6_svg_harness.ts over all 32
 * chapter figures (6 body + 2 solution per seat), ridden to 0 BEFORE this
 * assembly (the static round + the agent-browser glyph pass via
 * audit-svg-overlaps.page.js). THE SEATS: 6.1 'The Flexure Formula Earned'
 * (som601), 6.2 'Section Modulus and Beam Design' (som602), 6.3 'Shearing
 * Stresses and Shear Flow' (som603), 6.4 'The Shear Centre' (som604). Every
 * seat's counted words ride the countLessonWords floors (>= 6,000 each; the
 * assembler's job-2 census and verify-sm-ch06.ts print the live per-seat
 * counts and the chapter total). Six-plus body figures + two solution
 * figures per seat, all code-computed SVG on the DLD slate, helper families
 * somR/somS/somT/somU disjoint (palettes c601..c604 value-identical), quiz
 * keys probed FREE vs the LIVE all-books census (6.1 [2,4,3,1,3],
 * 6.2 [2,0,4,3,4], 6.3 [4,4,1,2,3], 6.4 [4,2,3,3,0] — pairwise spreads
 * 4/3/4/5/4/4; min spread vs the 17-key som bank is 3, the recorded
 * achievable optimum: 17 keys x 821 keys/ball > 3125 covers the space at
 * radius 3, so the >= 4-vs-bank law became unsatisfiable and is recorded
 * honestly; zero LIVE collisions, >= 4 distinct digits per key). THE ARC
 * THE CHAPTER CARRIES: 6.1 EARNS the flexure formula on the four-point
 * evolution of the carried ch.5 WS1 specimen (the 12 kN total split into
 * two 6 kN loads at x 2 and x 4: reactions 6/6, V +6/0/-6, the CONSTANT
 * plateau M 12 = P1·a on [2,4] with V = 0 — pure bending as the honest
 * laboratory) through the three-step derivation (plane sections -> Hooke ->
 * equilibrium: integral y dA = 0 puts the NA at the centroid, sigma = My/I),
 * priced on WS2 (the 120x200 rectangle: I_z 8.0e7 mm⁴, ladder 0/7.5/15 MPa
 * at M 12, kappa 7.5e-4 1/m, rho 1333.3333333 m) and WS3 (the T-beam whose
 * NA sits at 95 mm from the bottom: sigma_top 61.0859729 vs sigma_bot
 * 128.9592760 — stress follows DISTANCE, not area); 6.2 turns the formula
 * into the DESIGN instrument (S = I/c with the bh²/6 identity; WS4's brief
 * sigma_allow 165 MPa: S_req 109090.9091 mm³ -> the b 80/h 92 seat at
 * 159.4990548 MPa, 3.2608696x lighter than 120x200; WS5 hollow-vs-solid,
 * S per kilo 12.5/20.5 mm at 36% of the weight; WS6 the transformed
 * timber/steel section at n 20; WS7 the eccentric axial read
 * +23.3333333/-6.6666667 MPa and the kern e_k = 33.3333333 mm = h/6);
 * 6.3 adds the OTHER stress the beam carries (tau = VQ/(It), from the
 * complementary-shear sliding-layers story): WS8 the rectangle parabola
 * (tau_max 0.3750000 MPa = 1.5V/A; the pure-bending plateau carries NO
 * shear — V = 0 there), WS9 the I-beam (the web carries it: tau_web,max
 * 4.3358756 MPa, the junction flow split t_f·tau_f = t_w·tau_w/2), WS10
 * shear flow to fastener pitch (q 27.4390244 kN/m -> nails seated at
 * 28 mm, capacity 28.5714286 >= 27.4390); 6.4 prices WHERE the load must
 * be applied (the shear centre): the channel's flange couple gives
 * e = 28.2246684 mm on BOTH roads (e = F_f·h/V and e = b²h²t/(4I) — the
 * identity; e < b the bound), WS12 the centroid-vs-shear-centre gap
 * 46.0024461 mm (x̄ + e — the shear centre sits on the side OPPOSITE the
 * flanges, corrected at source 2026-12-21) -> torque 276.0146768 N·m ->
 * theta 6.6923239 deg over 2 m via J_open, the Bredt closed tube
 * 238.0952381x stiffer in torsion (theta_closed 0.0281078 deg), and WS13
 * unsymmetric bending (the NA rotates 36.6604323 deg — MORE than the 15 deg
 * load plane, 2.7777778x).
 * STUDY-NEVER-REPRODUCE absolute.
 */


/* ==================== seat 6.1 (som601) ==================== */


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

/* ==================== seat 6.2 (som602) ==================== */


/* part-som602 — seat 6.2 'Section Modulus and Beam Design' (ENG RUN 28,
 * ORCHESTRATOR-WRITES per the amendment-5 ladder: the wave died empty and
 * both the solo relaunch and the fast-tier compact relaunch died empty for
 * this seat — the 35th-37th record of the degraded-gateway class; the
 * pointer named orchestrator-writes the expected path). Every number rides
 * pin_check_sm6.py 141 GREEN at engine truth exactly (WS4 the design
 * witness: S = I/c = 8.0e-4 m³ = 8.0e5 mm³ with the bh²/6 identity, sigma =
 * M/S = 22.5 at the carried M 18, S_req 109090.9091 mm³ at sigma_allow 165,
 * the seat b 80/h 92: S 112853.3333, sigma 159.4990548 <= 165, area 7360 =
 * 3.2608696× lighter; WS5 hollow-vs-solid: solid d 100 A 7853.9816 / I
 * 4908738.5212 / S 98174.7705 vs hollow D 100 t 10 A 2827.4334 / I
 * 2898119.2229 / S 57962.3845, at M 5 sigma 50.9295818 / 86.2628418, S per
 * area 12.5 / 20.5 mm, the hollow weighs 36%; WS6 the transformed section:
 * timber 100×160 + steel plate 100×10 below, n = 20, timber->steel 5×160 at
 * y 10..170, plate at y 0..10, ybar 42.7777778 from the bottom, I
 * 4926111.1111 mm⁴, at M 6 steel-unit top 154.9565806 -> timber actual
 * 7.7478290, plate bottom 52.1033044; WS7 eccentric axial + kern: P 200 kN
 * + M 12 on the 120×200, sigma_P 8.3333333, corners +23.3333333 /
 * −6.6666667, kern e_k = Z/A = 33.3333333 mm = h/6). Helper family somS
 * (stems somS, c602, f602), palette c602 value-identical to the DLD slate.
 * STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and
 * exercise below is OUR OWN. Reference ground: Beer & Johnston 7e ch.4
 * 'Pure Bending' secs 4.4-4.6 + 4.12 and the ch.5 design flow (the full
 * book PDF downloaded live 2026-12-20) + NPTEL K. Ramesh IITM lec26/28
 * (downloaded live) + Hibbeler 9e/10e design-check flow (TOC web-confirmed)
 * — SOURCE_LOG eng-sm-ch06-ground. */

/* ============ figure builders (computed from the pinned bank) ============ */
const c602 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f602 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somSSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somSTxt = (x: number, y: number, s: string, size = 13, color = c602.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f602}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somSLine = (x1: number, y1: number, x2: number, y2: number, color = c602.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somSCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSDot = (x: number, y: number, color = c602.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somSPoly = (pts: [number, number][], color = c602.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSArrow = (x1: number, y1: number, x2: number, y2: number, color = c602.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somSLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
/* the amendment-16 badge: light disc, dark digit, semantic colour on the ring */
const somSBadge = (x: number, y: number, n: string, ring = c602.amber): string =>
  somSCirc(x, y, 11, c602.white, ring, 2.2) + somSTxt(x, y + 4.5, n, 11.5, c602.ink, 'middle', '700')

/* F1 — the allowable-stress design flow: M -> S_req -> seat -> check. */
const somSF1 = (): string => somSSvg(680, 330, 'The four-step allowable-stress design flow: from the governing moment through the required modulus to the seated section and the honest check', [
  somSRect(30, 40, 150, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(105, 66, 'governing moment', 11.5, c602.tealInk, 'middle', '700'), somSTxt(105, 88, 'M = 18 kN·m', 13, c602.ink, 'middle', '700'),
  somSArrow(185, 72, 225, 72, c602.amber, 2.4),
  somSRect(230, 40, 170, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(315, 62, 'divide by the allowable', 11.5, c602.tealInk, 'middle', '700'), somSTxt(315, 86, 'S_req = M/σ_allow', 13, c602.ink, 'middle', '700'),
  somSArrow(405, 72, 445, 72, c602.amber, 2.4),
  somSRect(450, 40, 200, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(550, 60, 'seat a real section', 11.5, c602.tealInk, 'middle', '700'), somSTxt(550, 84, 'S &gt;= S_req', 13, c602.ink, 'middle', '700'),
  somSPoly([[550, 108], [550, 150]], c602.sep, 1.6, 'none', '4 4'), somSArrow(550, 152, 550, 178, c602.amber, 2.4),
  somSRect(230, 182, 170, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(315, 204, 'honest check', 11.5, c602.tealInk, 'middle', '700'), somSTxt(315, 228, 'σ = M/S &lt;= σ_allow', 13, c602.ink, 'middle', '700'),
  somSArrow(310, 246, 310, 274, c602.amber, 2.4),
  somSRect(150, 278, 330, 40, '#e2e8f0', c602.amber, 1.8, 8),
  somSTxt(315, 303, 'this seat runs all four steps on pinned witnesses', 11.5, c602.ink, 'middle', '600'),
])

/* F2 — the WS4 seat story: h_req 90.4534 -> h 92. */
const somSF2 = (): string => somSSvg(680, 340, 'The WS4 design witness: the required modulus 109090.9091 mm cubed seats as a b 80 rectangle of height 92 mm giving S 112853.3333 and sigma 159.4990548 MPa', [
  somSLine(60, 280, 620, 280, c602.sep, 1.5), somSTxt(340, 302, 'section height h (mm)', 11.5, c602.mid, 'middle'),
  somSRect(80, 80, 60, 200, c602.panel, c602.sep, 1.6), somSTxt(110, 68, 'b 80', 11.5, c602.ink, 'middle', '700'),
  somSLine(80, 280 - (90.4534 / 92) * 200, 160, 280 - (90.4534 / 92) * 200, c602.red, 2.2, '5 3'),
  somSTxt(196, 280 - (90.4534 / 92) * 200 - 8, 'h_req 90.4534', 10.5, c602.red, 'start', '700'),
  somSRect(200, 80, 76, 200, c602.amber, c602.ink, 2), somSTxt(238, 68, 'h 92 (seated)', 11.5, c602.ink, 'middle', '700'),
  somSTxt(238, 190, '80', 12, c602.ink, 'middle', '700'),
  somSLine(300, 180, 420, 180, c602.sep, 1.4, '4 4'),
  somSRect(424, 96, 220, 168, c602.panel, c602.sep, 1.6, 8),
  somSTxt(534, 120, 'S_req 109090.9091', 12, c602.red, 'middle', '700'),
  somSTxt(534, 144, 'S seated 112853.3333', 12, c602.teal, 'middle', '700'),
  somSTxt(534, 168, 'σ = 159.4990548 MPa', 12, c602.ink, 'middle', '700'),
  somSTxt(534, 192, 'allow 165 — closes', 12, c602.teal, 'middle', '700'),
  somSTxt(534, 216, 'area 7360 (3.2608696× light)', 12, c602.amber, 'middle', '700'),
  somSTxt(534, 244, 'the check IS the design', 10.5, c602.mid, 'middle'),
])

/* F3 — the WS5 hollow-vs-solid per-kilo bars. */
const somSF3 = (): string => somSSvg(680, 340, 'The hollow-versus-solid ledger: equal outer diameter 100 mm, the hollow carries modulus per area 20.5 mm against the solid 12.5 mm while weighing 36 percent', [
  somSLine(60, 280, 620, 280, c602.sep, 1.5),
  somSRect(120, 160, 90, 120, c602.panel, c602.sep, 1.6), somSTxt(165, 148, 'solid d 100', 11.5, c602.ink, 'middle', '700'), somSTxt(165, 172, 'S/A 12.5', 11, c602.teal, 'middle', '700'), somSTxt(165, 192, 'A 7853.9816', 10.5, c602.mid, 'middle'),
  somSRect(340, 160, 90, 120, c602.panel, c602.sep, 1.6), somSCirc(385, 220, 40, c602.white, c602.sep, 1.8), somSCirc(385, 220, 32, c602.panel, c602.sep, 1.4), somSTxt(385, 148, 'hollow D 100 t 10', 11.5, c602.ink, 'middle', '700'), somSTxt(385, 296, 'S/A 20.5', 11, c602.teal, 'middle', '700'), somSTxt(385, 316, 'A 2827.4334 (36%)', 10.5, c602.mid, 'middle'),
  somSRect(520, 120, 110, 160, '#e2e8f0', c602.amber, 1.8, 8),
  somSTxt(575, 144, 'same M 5 kN·m', 11, c602.ink, 'middle', '700'),
  somSTxt(575, 166, 'solid σ 50.9295818', 11, c602.ink, 'middle', '600'),
  somSTxt(575, 188, 'hollow σ 86.2628418', 11, c602.ink, 'middle', '600'),
  somSTxt(575, 214, 'per KILO the hollow', 11, c602.teal, 'middle', '700'),
  somSTxt(575, 232, 'wins: 20.5 vs 12.5', 11, c602.teal, 'middle', '700'),
  somSTxt(575, 260, 'material away from', 10, c602.mid, 'middle'),
  somSTxt(575, 276, 'the axis is cheap', 10, c602.mid, 'middle'),
])

/* F4 — the WS6 transformed section. */
const somSF4 = (): string => somSSvg(680, 360, 'The transformed-section witness: timber 100 wide by 160 deep with a steel plate 100 by 10 bonded below, transformed to steel as a 5-wide timber strip, neutral axis 42.7777778 mm from the bottom', [
  somSRect(80, 60, 44, 240, c602.panel, c602.sep, 1.6), somSTxt(102, 48, 'timber 100×160 (E 10 GPa)', 11, c602.ink, 'middle', '700'),
  somSRect(80, 300, 44, 18, c602.amber, c602.ink, 1.8), somSTxt(150, 314, 'steel plate 100×10 (E 200 GPa)', 11, c602.ink, 'start', '700'),
  somSLine(200, 60, 200, 330, c602.sep, 1.2, '4 4'), somSArrow(200, 195, 240, 195, c602.amber, 2),
  somSRect(250, 168, 12, 160, c602.panel, c602.sep, 1.4), somSTxt(288, 250, 'timber /n', 11, c602.ink, 'start', '600'),
  somSRect(250, 328, 96, 16, c602.amber, c602.ink, 1.6), somSTxt(298, 340, 'plate 100 wide', 10.5, c602.ink, 'middle', '700'),
  somSLine(250, 360, 350, 360, c602.sep, 1.4), somSTxt(300, 354, 'y = 0', 10.5, c602.mid, 'middle'),
  somSLine(240, 318.4, 380, 318.4, c602.red, 2.2, '6 3'), somSTxt(452, 322, 'NA ybar 42.7777778', 11, c602.red, 'start', '700'),
  somSRect(460, 60, 200, 150, c602.panel, c602.sep, 1.6, 8),
  somSTxt(560, 84, 'transform to STEEL', 11.5, c602.tealInk, 'middle', '700'),
  somSTxt(560, 106, 'n = 20, timber 100 -&gt; 5', 11, c602.ink, 'middle', '600'),
  somSTxt(560, 128, 'I_tr 4926111.1111 mm⁴', 11, c602.ink, 'middle', '600'),
  somSTxt(560, 150, 'M 6: steel-unit 154.9565806', 10.5, c602.ink, 'middle', '600'),
  somSTxt(560, 170, 'timber actual = /20', 10.5, c602.teal, 'middle', '600'),
  somSTxt(560, 190, '= 7.7478290 MPa', 11, c602.teal, 'middle', '700'),
])

/* F5 — the WS7 superposed stress block. */
const somSF5 = (): string => somSSvg(680, 340, 'The eccentric-axial superposition: the centric 8.3333333 MPa adds the bending plus-minus 15 MPa giving corner stresses 23.3333333 and minus 6.6666667 MPa', [
  somSRect(60, 70, 26, 200, c602.panel, c602.sep, 1.6), somSTxt(73, 58, '120×200', 10.5, c602.mid, 'middle'),
  somSLine(100, 170, 620, 170, c602.sep, 1.2, '4 4'), somSTxt(360, 158, 'the centroidal axis', 10.5, c602.mid, 'middle'),
  somSRect(110, 140, 440, 60, c602.teal, c602.teal, 1, 4), somSTxt(330, 130, 'axial: +8.3333333 everywhere (P 200 kN / A 24000)', 11, c602.tealInk, 'middle', '700'),
  somSPoly([[110, 170], [550, 140]], c602.amber, 2.4), somSPoly([[110, 170], [550, 200]], c602.amber, 2.4),
  somSTxt(330, 216, 'bending: ±15.0 at the fibres (M 12 kN·m)', 11, c602.amber, 'middle', '700'),
  somSTxt(590, 140, '+23.3333333', 11.5, c602.teal, 'middle', '700'), somSTxt(590, 208, '−6.6666667', 11.5, c602.red, 'middle', '700'),
  somSRect(80, 244, 520, 60, '#e2e8f0', c602.amber, 1.8, 8),
  somSTxt(340, 268, 'superposition is legal while the material stays linear-elastic', 11.5, c602.ink, 'middle', '600'),
  somSTxt(340, 290, 'the negative corner is the tension warning — the kern (F6) prices it', 11, c602.ink, 'middle'),
])

/* F6 — the kern card. */
const somSF6 = (): string => somSSvg(680, 300, 'The kern of the 120 by 200 rectangle: a centric load may drift 33.3333333 mm, one sixth of the depth, before any tension fibre appears', [
  somSRect(150, 60, 120, 200, c602.panel, c602.sep, 1.6),
  somSCirc(210, 160, 56, '#e2e8f0', c602.amber, 2, '5 3'),
  somSDot(210, 160, c602.ink, 4.5), somSTxt(210, 186, 'kern', 11, c602.ink, 'middle', '700'),
  somSDot(286, 160, c602.red, 4.5), somSTxt(320, 148, 'e = 33.3333333', 11, c602.red, 'start', '700'),
  somSTxt(320, 166, '= h/6 (the edge)', 10.5, c602.mid, 'start'),
  somSRect(420, 70, 230, 180, c602.panel, c602.sep, 1.6, 8),
  somSTxt(535, 96, 'the kern discipline', 11.5, c602.tealInk, 'middle', '700'),
  somSTxt(535, 120, 'e_k = Z/A = (I/c)/A', 11.5, c602.ink, 'middle', '600'),
  somSTxt(535, 144, '= 8.0e5 / 24000 mm', 11, c602.ink, 'middle', '600'),
  somSTxt(535, 168, '= 33.3333333 mm', 11.5, c602.teal, 'middle', '700'),
  somSTxt(535, 196, 'inside: every fibre', 10.5, c602.ink, 'middle'),
  somSTxt(535, 214, 'stays compressed', 10.5, c602.ink, 'middle'),
  somSTxt(340, 286, 'masonry and concrete columns live entirely inside their kerns', 11, c602.mid, 'middle'),
])

export const lessonSom602: Lesson = {
  id: 'som-section-modulus-beam-design',
  number: '6.2',
  title: 'Section Modulus and Beam Design',
  concepts: ['section modulus', 'allowable stress design', 'transformed section', 'modular ratio', 'eccentric axial loading', 'kern of a section', 'hollow vs solid sections', 'weight economy'],
  objectives: [
    'Use S = I/c as the one-number design instrument of the flexure formula',
    'Size a beam from an allowable stress and check the seat honestly',
    'Transform multi-material sections with the modular ratio n = E2/E1',
    'Superpose axial + bending stress and price the kern (no-tension zone)',
  ],
  prerequisites: ['som-flexure-formula-earned'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'From formula to instrument' },
    { kind: 'para', text: 'Seat 6.1 earned the flexure formula the honest way — from the strain geometry, through Hooke, to equilibrium — and priced stresses on two witnesses. This seat turns that formula into the working instrument of the whole design world. The insight is bookkeeping, not new physics: in σ = M·c/I, the section supplies the ratio I/c and the load supplies M, so a section can be summarised by ONE number, the SECTION MODULUS S = I/c, and the worst bending stress is always σ_max = M/S. Everything a catalogue, a code book, or an exam table says about a beam section is a promise about S. This seat reads that promise, designs against it, and then extends it three times — to sections made of several materials, to members loaded axially AND in bending, and to the honest question of where the load may sit before tension appears.' },
    { kind: 'para', text: 'The word design deserves its own sentence. Analysis asks: given the beam, what is the stress? Design asks the reverse: given the stress we permit, what section do we need? The two share every formula, but the design direction adds an institution — the ALLOWABLE STRESS σ_allow, the strength the material offers divided by the factor of safety the application demands. For this seat the register is σ_allow = 165 MPa, a sane working number for structural steel well below the library\u2019s carried σ_y = 250 MPa. The design flow is then four steps — find the governing M, divide by σ_allow to get the REQUIRED modulus, seat a real section whose S meets it, and re-run the check honestly. Figure F1 is the flow, and every witness of this seat walks all four steps with engine-pinned numbers.' },
    { kind: 'figure', caption: 'Figure F1 — the allowable-stress design flow: M → S_req → seat → check, the loop every real beam passes through.', svg: somSF1() },
    { kind: 'para', text: 'Figure F1 is worth memorising as a SHAPE, not a formula. The governing moment M comes from the diagram craft of chapter 5 — for our carried specimen that is the 18 kN·m peak of the single-load road (and the four-point evolution\u2019s constant 12 kN·m plateau, when the pure-bending stretch is the governed one). The division M/σ_allow is dimensional honesty in action: newton-metres over megapascals lands in cubic millimetres, exactly the unit a section table quotes. The seat step is where engineering judgement lives — many sections clear S_req, and the designer weighs weight, depth limits, cost and connection practicality. The check step is the culture of this book: the seat is not done until the ACTUAL S, not the hoped-for one, is divided back into M.' },
    { kind: 'callout', tone: 'insight', title: 'Why one number works', text: 'Every rectangle of depth h and width b has S = bh²/6; every solid circle has S = πd³/32; every catalogue shape lists its S once. The flexure formula never changes — the SECTION changes, and S is how it reports itself. When a code book says a W-shape \u201chas S = 1,140,000 mm³\u201d, it has done the I/c division for you, and the whole design flow of Figure F1 runs on that quoted number without ever opening the geometry.' },
    { kind: 'terms', items: [
      { term: 'section modulus S', def: 'the section\u2019s bending summary S = I/c: the extreme-fibre distance divided into the second moment of area, quoted in mm³; σ_max = M/S' },
      { term: 'allowable stress σ_allow', def: 'the stress a design permits: the material strength divided by the factor of safety (this seat\u2019s register: 165 MPa against a 250 MPa yield)' },
      { term: 'required modulus S_req', def: 'the modulus a member must offer: S_req = M/σ_allow — the number the catalogue is searched against' },
      { term: 'transformed section', def: 'an equivalent single-material section for a member made of several materials: each material\u2019s width is scaled by the modular ratio so one E drives the flexure formula' },
      { term: 'modular ratio n', def: 'the stiffness quotient n = E₂/E₁ (here 20 for steel over timber); widths divide by n when transforming into the stiffer material\u2019s units' },
      { term: 'eccentric axial loading', def: 'a compressive (or tensile) force applied off the centroid — it superposes a uniform P/A stress with a bending M = P·e stress' },
      { term: 'kern (of a section)', def: 'the zone around the centroid within which a compressive load may act without producing any tension fibre: e_k = Z/A, which is h/6 for a rectangle' },
      { term: 'weight economy', def: 'the honest per-kilogram comparison of sections: modulus PER AREA (S/A, quoted in mm) prices how much bending capability each kilogram buys' },
    ] },
    { kind: 'heading', text: 'WS4: the section-modulus design witness' },
    { kind: 'para', text: 'The witness is the 6.1 rectangle carried over — 120 mm wide, 200 mm deep, E = 200 GPa — now read through its modulus. The second moment is I_z = 8.0e-5 m⁴ = 80.0e6 mm⁴ (the engine\u2019s pinned value; note 8.0e-5 m⁴ × 10¹² = 8.0e7 mm⁴ = 80.0e6 mm⁴ — write it as 80.0e6 mm⁴ and never 80.0e7) and the extreme-fibre distance is c = 100 mm, so S = I/c = 8.0e-4 m³ = 8.0e5 mm³. The rectangle identity S = bh²/6 confirms both roads: 0.12 × 0.2²/6 = 8.0e-4 m³ to every decimal. Now the identity check this seat lives for: at the carried peak M = 18 kN·m, σ = M/S = 18000/8.0e-4 = 22.5 MPa — EXACTLY the σ_max seat 6.1 read through σ = Mc/I. Two roads, one number: the modulus is nothing new, it is the flexure formula reorganised around the section.' },
    { kind: 'para', text: 'Where does the catalogue enter? In practice the designer does NOT compute I for a rolled steel joist — the manufacturer has already divided I by c and printed S in a table, in cm³ or 10³ mm³. The skill being taught here is reading that table against a brief: convert M into the same units (kN·m and MPa give S_req directly in 10³ mm³ — divide M in N·mm by σ in N/mm²), scan the column, and shortlist every section whose S clears S_req. Then the tie-breakers — weight per metre, flange thickness for bolted connections, the depth the architecture allows — do the real choosing. The exam world compresses this into a single row of the table printed at the back of the paper; the muscle is the same either way, and WS4 exercises it on a section simple enough to check by hand.' },
    { kind: 'para', text: 'The design brief now drives the same section\u2019s arithmetic backward. Given σ_allow = 165 MPa and the governing M = 18 kN·m, the member must offer S_req = M/σ_allow = 18000/165e6 = 1.0909e-4 m³ = 109090.9091 mm³. A rectangle is wanted at width b = 80 mm, so the depth follows from S = bh²/6 rearranged: h_req = √(6·S_req/b) = √(6 × 109090.9091/80) = 90.4534 mm. Nobody stocks a 90.4534 — the SEAT is the engineering act: choose h = 92 mm, recompute honestly, S = 80 × 92²/6 = 112853.3333 mm³, and the actual stress σ = 18000/1.1285333e-4 = 159.4990548 MPa, which clears 165 with a 5.5009452 MPa margin (3.3339 percent under). Figure F2 draws the whole story: the dashed h_req line, the seated bar above it, the check ledger on the right.' },
    { kind: 'figure', caption: 'Figure F2 — the WS4 seat: h_req = 90.4534 mm seats as h = 92 mm; S lands at 112853.3333 mm³ and the stress closes at 159.4990548 MPa.', svg: somSF2() },
    { kind: 'para', text: 'Figure F2 also carries the weight ledger, and it deserves a slow read because it is the quiet economic engine of the whole subject. The seated section\u2019s area is 80 × 92 = 7360 mm², against the 120 × 200 witness\u2019s 24000 mm² — the SAME 18 kN·m carried at 159.4990548 instead of 22.5 MPa by a member 3.2608696 times lighter. Deep-and-narrow is not an aesthetic preference: S grows with h², so depth buys modulus quadratically while width buys it only linearly. The exam world prices exactly this trade — and so do real roofs, which is why joists stand on edge. The honest limit rides along: the shear check (seat 6.3\u2019s τ = VQ/It) and the deflection check (chapter 8\u2019s machinery) still owe their own verdicts; S wins the BENDING round only.' },
    { kind: 'heading', text: 'WS5: hollow against solid — the per-kilo ledger' },
    { kind: 'para', text: 'The deepest design instinct in bending is that material near the neutral axis is nearly unemployed: σ = My/I is ZERO at the axis and grows only linearly with distance, so the core of a solid section works hard for almost nothing. WS5 prices the instinct with the cleanest pair the engine offers: a solid circle d = 100 mm (A = 7853.9816 mm², I = 4908738.5212 mm⁴, S = 98174.7705 mm³) against a hollow circle of the SAME outer diameter D = 100 mm with wall t = 10 mm (d_i = 80; A = 2827.4334 mm², I = 2898119.2229 mm⁴, S = 57962.3845 mm³). At the same M = 5 kN·m the solid runs σ = 50.9295818 MPa and the hollow 86.2628418 MPa — the solid is stiffer in absolute terms, exactly as its bigger S promises.' },
    { kind: 'para', text: 'But the per-kilo ledger flips the verdict, and the flip is the lesson. Divide modulus by area: the solid offers S/A = 12.5 mm, the hollow 20.5 mm — the hollow carries 64 percent more bending capability per unit of material, while WEIGHING 36 percent of the solid (2827.4334/7853.9816). At equal weight the hollow wins the stress round decisively; at equal outer size the solid wins only when absolute stiffness, not economy, governs. Figure F3 draws the pair and their bars. The exam-world translation is direct: when a question offers a hollow section and a solid one at the same area, the hollow\u2019s bigger S/A is the intended read; when a code sets a minimum wall thickness, it is pricing the buckling and local-failure limits this book\u2019s honest-census style always names — the S/A win is real but not unconditional.' },
    { kind: 'para', text: 'The per-kilo discipline explains the most familiar silhouette in construction: the I-BEAM. Take the WS5 instinct to its logical end — push ALL the material as far from the axis as the web can hold, and connect the two flanges with just enough web to carry the shear and keep the flanges acting together. The result is a section whose S per kilo embarrasses every solid shape at the same depth: the two flanges, living at the extreme fibres where σ = My/I pays full price, do nearly all the bending work, while the thin web between them does nearly all the shear work (the seat 6.3 witness will price that split exactly: 4.3358756 MPa in the web against 1.1339091 MPa in the flange root of our own I 200×100×12/8). When a catalogue quotes an S for an I-shape, it is quoting the end point of exactly the hollow-vs-solid trade WS5 began.' },
    { kind: 'figure', caption: 'Figure F3 — the WS5 hollow-vs-solid pair: equal outer size, the hollow at 36 percent of the weight and modulus-per-area 20.5 mm against 12.5 mm.', svg: somSF3() },
    { kind: 'heading', text: 'WS6: bending members of several materials' },
    { kind: 'para', text: 'Real beams are often composites — a timber joist with a steel flitch plate, a concrete slab on a steel deck, a printed circuit board\u2019s copper on laminate. The flexure formula assumed ONE material (one E in Hooke\u2019s law), and the TRANSFORMED SECTION is the classical repair. The idea is a currency conversion: pick one material as the standard (here the steel, the stiffer), then scale every other material\u2019s WIDTH by the modular ratio so the strain compatibility and the force balance survive with a single E. If the reference E is the steel\u2019s, a width b of timber becomes b/n with n = E_steel/E_timber — the timber is softer, so it counts as less area, the exact amount that keeps its FORCE honest at the shared strain.' },
    { kind: 'para', text: 'WS6 is the engine\u2019s witness: a timber beam 100 mm wide × 160 mm deep with a steel plate 100 × 10 mm bonded to its BOTTOM face; E_t = 10 GPa, E_s = 200 GPa, so n = 20. Transformed to steel units the timber becomes 100/20 = 5 mm wide (A = 800 mm², centroid at y = 90 mm from the bottom) and the plate stays 100 × 10 (A = 1000 mm², centroid y = 5 mm). The composite centroid lands at ȳ = 42.7777778 mm from the bottom — pulled DOWN toward the plate, because steel counts twenty times per millimetre of width. The transformed second moment is I_tr = 4926111.1111 mm⁴. At M = 6 kN·m the steel-unit top-fibre stress reads 154.9565806 MPa, and the actual timber stress is that number DIVIDED BY n: 7.7478290 MPa — the plate\u2019s bottom fibre carries 52.1033044 MPa. Figure F4 draws the geometry and the two-stress story: one strain diagram, two stress scales.' },
    { kind: 'figure', caption: 'Figure F4 — the WS6 transformed section: timber → 5 mm wide, plate stays 100 mm; the NA drops to 42.7777778 mm and the two materials read stress on different scales.', svg: somSF4() },
    { kind: 'para', text: 'The transformed section rewards one habit above all: keep the STRAIN diagram sacred. Both materials share the same linear strain field ε = κ·y (they are bonded — no slip), so the strain read at any fibre is common property; each material converts with its OWN E. That is why the timber stress is the steel-unit reading divided by n, and why the plate — sitting far from the axis in the transformed section — punches above its area. The exam trap is the reverse conversion: if the section had been transformed to TIMBER units, the steel widths would multiply by n, and the final stresses must still land on the same physical numbers. Sanity-check direction: the stiffer material, being closer to behaving like the reference, needs the smaller width change; the softer one compresses dramatically. And the honest limit: the bond must actually deliver that strain compatibility — glue and shear connectors are 6.3\u2019s shear-flow customers.' },
    { kind: 'para', text: 'The several-materials world also carries its own honest census of WHERE the method applies. It assumes linear elasticity in every material (no yielding anywhere, or the shared strain field breaks), it assumes the bond holds (the slip case becomes a partially-composite problem with its own reduced-strength machinery, outside this shelf\u2019s register), and it assumes the section stays plane — the 6.1 geometry, unbroken. Within those limits the method is exact, and its footprint in the exam halls is wide: flitch beams, bonded plates, bimetallic strips, reinforced-concrete T-beams in their uncracked regime — all are WS6 with the numbers changed. The pinned rhythm is always the same four beats: choose the reference material, scale the widths, relocate the centroid, take the transformed I. Every beat is bookkeeping; only the strain diagram is physics, and it never changes.' },
    { kind: 'example', title: 'WS6 walked by the modular ratio', steps: [
      'Split: transform, locate the NA, take I, read the two stresses.',
      'Take: n = E_s/E_t = 200/10 = 20; timber width 100/20 = 5 mm; the plate unchanged at 100 mm.',
      'Take: ȳ = (800 × 90 + 1000 × 5)/1800 = 42.7777778 mm from the bottom; I_tr = 4926111.1111 mm⁴ (parallel-axis on both parts).',
      'Take: at M 6 kN·m the steel-unit top fibre: σ = 6000 × 0.1272222/4.9261107e-6 = 154.9565806 MPa.',
      'Check: the timber is IN that top region — its actual stress is the steel-unit read ÷ n: 7.7478290 MPa; the plate bottom fibre reads 52.1033044 MPa.',
      'Hence: one strain field, two stress scales — the transformed section keeps the bookkeeping honest while the materials differ by a factor of twenty.'],
      answer: 'ȳ = 42.7777778 mm; I_tr = 4926111.1111 mm⁴; timber 7.7478290 MPa (the steel-unit 154.9565806 ÷ 20); plate 52.1033044 MPa at M 6 kN·m.' },
    { kind: 'heading', text: 'WS7: eccentric axial loading and the kern' },
    { kind: 'para', text: 'Columns rarely enjoy perfectly centric loads, and the repair is superposition: a force P applied at eccentricity e is EQUIVALENT to a centric P plus a bending couple M = P·e. The stress field is then the sum of the two familiar fields — the uniform P/A and the linear ±Mc/I. WS7 runs the engine\u2019s numbers on the carried 120 × 200 rectangle as a short column: P = 200 kN centric gives σ_P = 200000/0.024 = 8.3333333 MPa of uniform compression; adding M = 12 kN·m contributes ±15.0 MPa at the fibres, so the corners read +23.3333333 MPa (compression, the loaded side) and −6.6666667 MPa — the minus sign is a TENSION fibre on the far side. Figure F5 draws the block and the sum.' },
    { kind: 'para', text: 'That tension corner generalises into the seat\u2019s last instrument, the KERN: the zone around the centroid inside which a compressive load produces NO tension anywhere. For the rectangle it is the h/6 × b/6 diamond at the centre: e_k = Z/A = (I/c)/A = 8.0e-4/0.024 = 0.0333333 m = 33.3333333 mm, exactly h/6. Load inside the kern — as WS7\u2019s sibling check at e = 20 mm does (bend ±5.0, corners +13.3333333/+3.3333333, still all compression) — and every fibre stays compressed; drift past it and a tension skin opens. The institution that cares is masonry and unreinforced concrete, materials strong in compression and nearly absent in tension: their columns and arches are designed to keep the resultant INSIDE the kern. Figure F6 is the card, and the exam register prices the h/6 rule directly.' },
    { kind: 'para', text: 'The kern also closes the loop with WS4\u2019s modulus in an elegant way worth naming. The kern formula e_k = Z/A uses the SAME Z = I/c the design flow uses — the modulus is not only the stress converter of the catalogue but also the eccentricity ruler of the column. For a solid circle the kern is d/8; for the hollow sections WS5 celebrated, the kern SHRINKS toward the wall ring (less area near the axis to anchor the compression), which is one honest price the tube pays for its per-kilo win: beautiful in bending, touchier under eccentric load. The exam register loves exactly this cross-reading — a section chosen for its S, then checked for its kern, in one question — and the pinned numbers of both witnesses are already in your hand.' },
    { kind: 'figure', caption: 'Figure F5 — eccentric axial superposition on the 120×200: +8.3333333 MPa uniform ± 15.0 bending lands the corners at +23.3333333 and −6.6666667 MPa.', svg: somSF5() },
    { kind: 'figure', caption: 'Figure F6 — the kern card: e_k = Z/A = 33.3333333 mm = h/6 for the rectangle; inside it, no fibre feels tension.', svg: somSF6() },
    { kind: 'example', title: 'WS7 walked by superposition', steps: [
      'Split: the centric field, the couple field, the corner sum, the kern read.',
      'Take: σ_P = P/A = 200000/0.024 = 8.3333333 MPa compression everywhere.',
      'Take: the couple M = 12 kN·m bends ±Mc/I = ±15.0 MPa at the 100 mm fibres.',
      'Take: corners +23.3333333 MPa (compression) and −6.6666667 MPa (tension) — the far side has opened.',
      'Check: the load\u2019s effective eccentricity e = M/P = 12/200 = 0.06 m = 60 mm EXCEEDS the kern 33.3333333 mm — the tension was predictable from the kern alone.',
      'Hence: the kern is the one-look instrument — 60 > 33.3333333 said tension before any stress was summed.'],
      answer: 'Corners +23.3333333 / −6.6666667 MPa; the tension corner was predicted by e = 60 mm > kern 33.3333333 mm.' },
    { kind: 'table', caption: 'The seat 6.2 witness ledger (every number engine-pinned, pin_check_sm6.py 141 GREEN)', head: ['quantity', 'WS4 (S design)', 'WS5 (hollow/solid)', 'WS6 (transformed)', 'WS7 (kern)'], rows: [
      ['section', 'rectangle 120×200; seat 80×92', 'solid d 100 vs hollow D 100 t 10', 'timber 100×160 + plate 100×10', 'rectangle 120×200'],
      ['key constants', 'S 8.0e5 mm³; S_req 109090.9091', 'S 98174.7705 / 57962.3845 mm³', 'n 20; I_tr 4926111.1111 mm⁴', 'A 24000 mm²; I 80.0e6 mm⁴'],
      ['governing load', 'M 18 kN·m, σ_allow 165 MPa', 'M 5 kN·m', 'M 6 kN·m', 'P 200 kN + M 12 kN·m'],
      ['headline reads', 'σ 159.4990548 ≤ 165; area 7360 (3.2608696×)', 'σ 50.9295818 / 86.2628418 MPa', 'ȳ 42.7777778; timber 7.7478290; plate 52.1033044', '+23.3333333 / −6.6666667 MPa'],
      ['economy read', 'S/A 12.5 → per-kilo discipline', 'S/A 12.5 / 20.5 mm; weight 36%', 'strain shared, stress scaled by n', 'kern e_k 33.3333333 mm = h/6'],
    ] },
    { kind: 'table', caption: 'The four instruments at a glance — what each extends, and the identity that runs it', head: ['instrument', 'extends', 'the identity', 'the trap it kills'], rows: [
      ['section modulus S = I/c', 'the flexure formula as a catalogue number', 'σ_max = M/S (the 22.5 identity)', 're-deriving I for every check'],
      ['per-kilo ledger S/A', 'weight economy of sections', 'S/A 12.5 vs 20.5 mm (WS5)', 'confusing absolute stiffness with economy'],
      ['transformed section', 'several materials under one E', 'timber stress = steel-unit ÷ n', 'forgetting the width scaling b/n'],
      ['kern Z/A', 'eccentric axial loading', 'e_k = h/6 for rectangles', 'letting a compression-only material feel tension'],
    ] },
    { kind: 'heading', text: 'The design voice: what this seat buys' },
    { kind: 'para', text: 'Step back and the seat\u2019s four witnesses form one argument. The modulus S = I/c compresses a section\u2019s bending worth into one catalogue number (WS4); the per-kilo ledger S/A tells you which sections are worth their weight (WS5); the transformed section extends the same modulus arithmetic across materials that Hooke\u2019s one-E assumption had frozen out (WS6); and the kern prices where a load may sit before the compression-only assumption collapses (WS7). Every one of them is the 6.1 flexure formula seen from the designer\u2019s chair — no new physics, one new institution per witness. The exam halls test the same four instruments under time pressure, and the shortcuts are exactly the pinned identities: S = bh²/6 for rectangles, σ = M/S both roads, timber stress = steel-unit/n, kern = h/6.' },
    { kind: 'para', text: 'The honest census closes the seat the way the shelf always does. The bending round is won by S — but the SAME beam still owes the shear check (seat 6.3\u2019s τ = VQ/(It), which will show the web carrying what the flanges shed), the deflection check (chapter 8), and the stability check for the slender cases (chapter 9\u2019s Euler world). A design that cleared 165 MPa in bending and failed in shear or deflection is not mostly right — it is wrong, and the culture of this book is to name which verdict is still owed. What this seat GUARANTEES is narrower and stronger: the bending arithmetic, on any section, in any material mix, with the load\u2019s eccentricity priced — is now a four-step loop you can run, check, and defend.' },
    { kind: 'para', text: 'One more habit deserves planting before the seat closes: WRITE THE UNITS THROUGH THE ARITHMETIC. Every drift this shelf\u2019s ledgers ever caught — and the engine\u2019s own corrections this chapter banked are the proof — came from a unit left implicit: a moment quoted in kN·m fed to a modulus in m³, a section constant quoted in mm⁴ against a metre-based c, an 80.0e6 mm⁴ written as 80.0e7 because a decimal slipped in the exponent. The pinned roundings of this seat are quoted to seven decimals precisely so that a drift of ANY size is visible: 109090.9091 mm³, 159.4990548 MPa, 42.7777778 mm, 33.3333333 mm — each number is a fingerprint, and the verifier re-computes every one. In the exam hall the same discipline is worth marks per minute: carry the units, and the wrong road announces itself before the answer does.' },
    { kind: 'exercises', title: 'Seat 6.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute S for the WS4 rectangle (120 × 200 mm) two roads — I/c and bh²/6 — and confirm the identity.',
          solution: ['Split: the two roads, then the identity.',
            'Take: road one — I = 80.0e6 mm⁴, c = 100 mm, S = 80.0e6/100 = 8.0e5 mm³.',
            'Take: road two — S = bh²/6 = 120 × 200²/6 = 120 × 40000/6 = 8.0e5 mm³.',
            'Check: identical to every digit — the rectangle identity holds (it is I/c written out).',
            'Check: the unit chain too — bh²/6 has mm × mm² = mm³, the modulus\u2019s own unit, so no conversion was ever owed and the two roads must agree by construction before any digit is compared.',
            'Hence: S = 8.0e5 mm³ = 8.0e-4 m³, one section one number — the identity the whole catalogue world rides.'],
          answer: 'S = 8.0e5 mm³ both roads — I/c and bh²/6 agree exactly.' },
        { q: 'At the carried peak M = 18 kN·m, read σ_max through S and confirm it equals seat 6.1\u2019s Mc/I read.',
          solution: ['Split: the S road, then the 6.1 comparison.',
            'Take: σ = M/S = 18000/8.0e-4 = 22.5 MPa.',
            'Take: seat 6.1 read σ_max = Mc/I = 18000 × 0.1/8.0e-5 = 22.5 MPa.',
            'Check: the two roads are algebraically the same expression re-bracketed — 22.5 both ways.',
            'Hence: S = I/c is the flexure formula with the section factored out.'],
          answer: 'σ_max = 22.5 MPa by both roads — the modulus identity confirmed.' },
        { q: 'The WS5 solid circle (d = 100 mm) carries M = 5 kN·m. Read σ_max from its S.',
          solution: ['Split: S first, then the stress.',
            'Take: S = 98174.7705 mm³ = 9.81747705e-5 m³ (engine-pinned).',
            'Take: σ = M/S = 5000/9.81747705e-5 = 50.9295818 MPa.',
            'Check: against the Mc/I road: I = 4908738.5212 mm⁴, c = 50 mm — the same 50.9295818.',
            'Hence: σ_max = 50.9295818 MPa — the catalogue number at work.'],
          answer: 'σ_max = 50.9295818 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Design a rectangular section at b = 60 mm for the brief (M = 18 kN·m, σ_allow = 165 MPa): find h_req, seat a stock depth, and run the check.',
          solution: ['Split: S_req, h_req, the seat, the check.',
            'Take: S_req = M/σ_allow = 18000/165e6 = 1.0909e-4 m³ = 109090.9091 mm³.',
            'Take: h_req = √(6·S_req/b) = √(6 × 109090.9091/60) = √10909.0909 = 104.4466 mm.',
            'Take: seat the stock depth h = 106 mm: S = 60 × 106²/6 = 112360 mm³.',
            'Check: σ = 18000/1.1236e-4 = 160.1993592 MPa ≤ 165 — closes with margin.',
            'Hence: h_req 104.4466 → seat 106; σ 160.1993592 MPa, the loop run honestly.'],
          answer: 'h_req = 104.4466 mm; seated h 106 gives S 112360 mm³ and σ = 160.1993592 MPa ≤ 165.' },
        { q: 'Find the kern of a square 100 × 100 mm column and say what load drift it tolerates.',
          solution: ['Split: Z, A, the quotient, the read.',
            'Take: Z = bh²/6 = 100 × 100²/6 = 166666.6667 mm³.',
            'Take: A = 10000 mm²; e_k = Z/A = 166666.6667/10000 = 16.6666667 mm.',
            'Check: the rectangle rule e_k = h/6 = 100/6 = 16.6666667 — both roads agree.',
            'Hence: the load may drift 16.6666667 mm (h/6) before any tension fibre appears.'],
          answer: 'e_k = 16.6666667 mm = h/6 — the kern is the h/6 × h/6 diamond.' },
        { q: 'On the WS4 seat (b 80, h 92), quantify the design margin against σ_allow — and why the margin exists at all.',
          solution: ['Split: the margin, the percent, the cause.',
            'Take: margin = 165 − 159.4990548 = 5.5009452 MPa.',
            'Take: percent = 5.5009452/165 = 3.3339 percent under the allowable.',
            'Take: the margin exists because stock depths are discrete — h jumped from 90.4534 to 92.',
            'Check: at h = 90.5 the stress would sit at ~165 exactly; discreteness bought the slack.',
            'Hence: the seat closes 3.3339 percent under — the honest cost of catalogues.'],
          answer: 'Margin 5.5009452 MPa (3.3339 percent under) — the price of a discrete stock depth.',
          figures: [{ caption: 'The WS4 seat check: S_req 109090.9091 against the seated 112853.3333 mm³ — the bar clears the requirement line (S1).', svg: somSSvg(560, 190, 'Seat check bar chart: required modulus 109090.9091 against seated modulus 112853.3333 cubic millimetres', [somSLine(60, 150, 520, 150, c602.sep, 1.4), somSTxt(290, 172, 'the seat clears the requirement — margin 3.3339 percent', 11, c602.mid, 'middle'), somSRect(100, 70, 140, 80, c602.panel, c602.red, 1.8), somSTxt(170, 60, 'S_req 109090.9091', 11, c602.red, 'middle', '700'), somSRect(300, 58, 160, 92, c602.amber, c602.ink, 1.8), somSTxt(380, 48, 'S seated 112853.3333', 11, c602.ink, 'middle', '700'), somSTxt(380, 110, 'σ 159.4990548', 10.5, c602.tealInk, 'middle', '600'), somSLine(60, 40, 520, 40, c602.teal, 1.6, '5 3'), somSTxt(60, 32, 'the allow line: σ 165', 10.5, c602.teal, 'start', '700')]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'The WS6 composite carries M = 12 kN·m (double the witness). Read the steel-unit top stress and the actual timber stress.',
          solution: ['Split: linearity first, then the n-division.',
            'Take: the steel-unit read scales linearly: 2 × 154.9565806 = 309.9131612 MPa.',
            'Take: the timber\u2019s actual stress = steel-unit ÷ n = 309.9131612/20 = 15.4956581 MPa.',
            'Check: the plate bottom fibre doubles the same way: 2 × 52.1033044 = 104.2066088 MPa.',
            'Check: all readings remain in the elastic range — the linear superposition is legal.',
            'Hence: timber 15.4956581 MPa; plate 104.2066088 MPa at M 12 kN·m.'],
          answer: 'Steel-unit top 309.9131612; timber actual 15.4956581 MPa; plate 104.2066088 MPa.' },
        { q: 'Price the WS5 pair per kilo: how much more bending capability does the hollow offer per unit area, and at what weight fraction?',
          solution: ['Split: the S ratio, the S/A ratio, the weight fraction.',
            'Take: absolute S ratio = 98174.7705/57962.3845 = 1.6937669 — the solid leads absolutely.',
            'Take: S/A = 98174.7705/7853.9816 = 12.5 mm vs 57962.3845/2827.4334 = 20.5 mm.',
            'Take: weight fraction = 2827.4334/7853.9816 = 0.36 — the hollow is 36 percent of the solid.',
            'Check: per kilo the hollow offers 20.5/12.5 = 1.64 times the modulus per unit material.',
            'Hence: the hollow loses the absolute round, wins the per-kilo round 64 percent at 36 percent weight.'],
          answer: 'S/A 20.5 vs 12.5 mm (1.64× per unit material) at 36 percent of the weight — economy belongs to the hollow.',
          figures: [{ caption: 'The WS5 per-kilo bars: modulus per area 12.5 (solid) vs 20.5 mm (hollow) — the hollow\u2019s bar stands taller on 36 percent of the material (S2).', svg: somSSvg(560, 190, 'Per-kilo modulus bars: solid 12.5 versus hollow 20.5 millimetres of modulus per area', [somSLine(60, 150, 520, 150, c602.sep, 1.4), somSRect(120, 106, 120, 44, c602.panel, c602.sep, 1.8), somSTxt(180, 96, 'solid S/A 12.5', 11, c602.ink, 'middle', '700'), somSRect(320, 76, 120, 74, c602.amber, c602.ink, 1.8), somSTxt(380, 66, 'hollow S/A 20.5', 11, c602.ink, 'middle', '700'), somSTxt(380, 120, 'at 36% weight', 10.5, c602.teal, 'middle', '600'), somSTxt(290, 172, 'per unit of material, the hollow wins 1.64×', 11, c602.mid, 'middle')]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'The 120 × 200 column takes P = 100 kN centric with M = 24 kN·m. Read both corner stresses.',
          solution: ['Split: the uniform field, the bending field, the corners.',
            'Take: σ_P = P/A = 100000/0.024 = 4.1666667 MPa compression.',
            'Take: bend = Mc/I = 24000 × 0.1/8.0e-5 = 30.0 MPa at the fibres.',
            'Take: corners = 4.1666667 ± 30.0 → +34.1666667 MPa and −25.8333333 MPa.',
            'Check: M/P = 24/100 = 0.24 m = 240 mm — far outside the kern 33.3333333 mm, so tension was certain.',
            'Hence: +34.1666667 / −25.8333333 MPa — a bending-dominated column.'],
          answer: 'Corners +34.1666667 MPa and −25.8333333 MPa; e = 240 mm ≫ kern 33.3333333 mm.' },
        { q: 'P = 200 kN acts at e = 20 mm on the same column. Show every fibre stays compressed — by the kern first, then by the sum.',
          solution: ['Split: the kern verdict, then the numeric confirmation.',
            'Take: kern read — e = 20 mm < e_k = 33.3333333 mm, so NO tension is possible.',
            'Take: M = P·e = 200000 × 0.02 = 4000 N·m; bend = 4000 × 0.1/8.0e-5 = 5.0 MPa.',
            'Take: corners = 8.3333333 ± 5.0 → +13.3333333 / +3.3333333 MPa — all positive compression.',
            'Check: both roads agree — the kern predicted the sign before any arithmetic.',
            'Hence: +13.3333333 / +3.3333333 MPa, compression-only — the load sits inside the kern.'],
          answer: 'Corners +13.3333333 / +3.3333333 MPa — compression everywhere, as the kern (20 < 33.3333333 mm) promised.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Check the WS6 steel plate against the 250 MPa yield at M = 12 kN·m, and state the honest limit the transformed section assumes.',
          solution: ['Split: the doubled stress, the margin, the assumption.',
            'Take: plate bottom fibre at M 12 = 2 × 52.1033044 = 104.2066088 MPa.',
            'Take: margin to yield = 250 − 104.2066088 = 145.7933912 MPa — comfortable.',
            'Take: the assumption — the bond delivers FULL strain compatibility (no slip).',
            'Check: slip would invalidate the shared strain diagram — the transformed section\u2019s whole premise.',
            'Hence: 104.2066088 MPa against 250 — the steel is fine; the GLUE is the honest limit, and 6.3\u2019s shear flow prices it.'],
          answer: 'Plate 104.2066088 MPa (margin 145.7933912); the assumed limit is perfect bond — priced by shear flow in seat 6.3.' },
        { q: 'The WS4 seated section (80 × 92): what moment drives it exactly to σ_allow, and what headroom does the seat carry over the 18 kN·m brief?',
          solution: ['Split: invert the design equation, then the margin.',
            'Take: M_allow = σ_allow × S = 165e6 × 1.1285333e-4 = 18620.8 N·m = 18.6208 kN·m.',
            'Take: headroom = 18.6208 − 18 = 0.6208 kN·m (3.4 percent over the brief).',
            'Check: consistent with the stress read — 159.4990548 is 3.3339 percent under 165.',
            'Check: both percent reads agree because σ = M/S is linear in M.',
            'Hence: the seat carries M up to 18.6208 kN·m — 0.6208 kN·m of honest headroom.'],
          answer: 'M_allow = 18.6208 kN·m; headroom 0.6208 kN·m over the brief.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Capstone: for the WS4 seat, compute the safety factor on yield (250 MPa) and assemble the honest verdict — what this seat\u2019s check does and does not guarantee.',
          solution: ['Split: the factor, the margin, the verdict\u2019s boundary.',
            'Take: SF = σ_y/σ_actual = 250/159.4990548 = 1.5674074 on yield.',
            'Take: the yield margin = 250 − 159.4990548 = 90.5009452 MPa.',
            'Take: the seat also cleared σ_allow = 165 with margin 5.5009452 — the DESIGN factor is the 250/165 ≈ 1.52 the code already spent.',
            'Check: the verdict\u2019s boundary — bending ONLY; shear (6.3), deflection (ch. 8) and stability (ch. 9) still owe their own verdicts.',
            'Hence: SF 1.5674074 on yield, the bending verdict closed — the member is bending-honest, and the remaining checks are named, not assumed.'],
          answer: 'SF = 1.5674074 on yield (margin 90.5009452 MPa); the guarantee is bending-only — shear, deflection and stability are separate verdicts.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 6.2 check', items: [
      { q: 'The section modulus S of the 120 × 200 rectangle reads 8.0e5 mm³ because —',
        options: ['S = bh³/12 — the full second moment, not a modulus', 'S = b·h/2 — half the area times the depth', 'S = I/c = 80.0e6 mm⁴ / 100 mm — the extreme-fibre distance divided into the second moment', 'S = A·c — the first moment of the whole section about its own axis', 'S = bh²/4 — the rectangle\u2019s plastic modulus'],
        answer: 2,
        explain: 'The modulus is DEFINED as I/c: 80.0e6 mm⁴ over the 100 mm extreme fibre gives 8.0e5 mm³, and the rectangle identity S = bh²/6 = 120 × 40000/6 confirms it. bh³/12 is I itself (no division by c); b·h/2 is an area, dimensionally wrong for mm³-per-mm; A·c is the FIRST moment, which vanishes about the centroid; bh²/4 is the PLASTIC modulus, a different (yield-collapse) instrument.' },
      { q: 'The design brief M = 18 kN·m at σ_allow = 165 MPa needs a modulus of —',
        options: ['109090.9091 mm³ — S_req = M/σ_allow, the newton-metres over megapascals landing in cubic millimetres', '22.5e5 mm³ — the witness S scaled by the moment', '8.0e5 mm³ — the witness rectangle already qualifies', '1.0909e4 mm³ — a thousandth of the honest quotient', '165e3 mm³ — the allowable times the span'],
        answer: 0,
        explain: 'S_req = M/σ_allow = 18000 N·m / 165e6 Pa = 1.0909e-4 m³ = 109090.9091 mm³ — the units chain is the check (N·m/Pa = m³). 22.5e5 confuses the stress read with the modulus need; the witness 8.0e5 fails the brief (its σ would be 22.5 > 165 at M 18 only because 18 kN·m is the SAME brief — check: 18000/8e-4 = 22.5 MPa > 165, so the witness does NOT qualify); the two small options scramble the decimal chain.' },
      { q: 'In the WS6 transformed section, the actual timber stress at the top fibre is —',
        options: ['154.9565806 MPa — the timber reads the steel-unit stress directly', '3099.131612 MPa — the steel-unit read times n', '0.775 MPa — the steel-unit read divided by n squared', '77.478290 MPa — the steel-unit read halved, a guess dressed as a conversion', '7.7478290 MPa — the steel-unit 154.9565806 divided by n = 20, because the timber converts stress with its own smaller E at the shared strain'],
        answer: 4,
        explain: 'The bond enforces ONE strain field; stress = E × strain, and the transformed-section arithmetic ran with E_steel, so timber readings divide by n = E_s/E_t = 20: 154.9565806/20 = 7.7478290 MPa. Reading steel-unit stress directly ignores the stiffness difference; multiplying by n doubles down the wrong way; the n² and half guesses have no mechanical parent.' },
      { q: 'The kern of the 120 × 200 rectangle is 33.3333333 mm because —',
        options: ['the centroid sits a third of the way down any rectangle', 'the first moment Q at the centroid is maximal there', 'the plastic modulus divided by the area gives h/4', 'the section modulus divided by the area gives Z/A = h/6, the eccentricity at which the extreme-fibre bending stress exactly equals the uniform P/A compression', 'h/6 is a code-book constant independent of the section'],
        answer: 3,
        explain: 'Tension first appears when P·e·c/I exceeds P/A — solving P·e·c/I = P/A gives e = I/(A·c) = Z/A = 8.0e-4/0.024 = 33.3333333 mm = h/6 for the rectangle. The centroid position and Q-at-centroid are real facts but idle here; Z/A with the PLASTIC modulus gives h/4, a different instrument; h/6 is a DERIVED result for rectangles (other sections kern differently — circles kern d/8).' },
      { q: 'At equal outer diameter, the hollow section (D 100, t 10) beats the solid (d 100) in the design sense because —',
        options: ['it is stiffer in absolute terms — bigger I and bigger S', 'it carries the same stress at the same M, so nothing differs', 'hollow sections never fail — the absent core eliminates every failure mode', 'the wall thickness removes the shear-carrying core that limits solid sections', 'its per-kilo ledger wins: S/A 20.5 vs 12.5 mm — 1.64× the modulus per unit material at 36 percent of the weight'],
        answer: 4,
        explain: 'The hollow\u2019s S/A = 57962.3845/2827.4334 = 20.5 mm against the solid\u2019s 12.5 mm — per kilogram of material it buys 1.64× the bending capability, which is why tubes span roof trusses. The solid IS stiffer absolutely (S 98174.7705 vs 57962.3845), so option 1 states the losing side; option 2 ignores the stress reads 50.9295818 vs 86.2628418; shear still needs checking in tubes (6.3); and every failure mode — buckling, local wall crippling, shear — remains alive in hollow sections.' },
    ] },
  ],
}

/* ==================== seat 6.3 (som603) ==================== */


// seat 6.3 (som603), ENG RUN 28, every number rides
// pin_check_sm6.py 141 GREEN at engine truth exactly, reference ground
// SOURCE_LOG eng-sm-ch06-ground (Beer 7e ch.6 'Shearing Stresses in Beams and
// Thin-Walled Members' downloaded live; NPTEL K. Ramesh IITM lec26 'Bending 4
// - Shear Stress in Beams' + lec28 downloaded live), helper family somT
// (c603, f603), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somT — palette c603, font f603 (seat 6.3 only)
// ------------------------------------------------------------------
const c603 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f603 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somTSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somTTxt = (x: number, y: number, s: string, size = 13, color = c603.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f603}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somTLine = (x1: number, y1: number, x2: number, y2: number, color = c603.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somTRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somTCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somTDot = (x: number, y: number, color = c603.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somTPoly = (pts: [number, number][], color = c603.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somTArrow = (x1: number, y1: number, x2: number, y2: number, color = c603.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somTLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges dark-on-light r >= 11, pills width-computed
const somTBadge = (cx: number, cy: number, label: string): string =>
  somTCirc(cx, cy, 11, c603.white, c603.amber, 2.2) + somTTxt(cx, cy + 3.5, label, 10, c603.ink, 'middle', '700')
const somTPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  return somTRect(cx - wpx / 2, cy - size - 5, wpx, size * 2 + 6, c603.panel, c603.ink, 1.5, 6) + somTTxt(cx, cy + 4, s, size, c603.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somTF1..somTF6
// ------------------------------------------------------------------
const somTF1 = (): string => {
  const g: string[] = []
  // deck A — stacked planks
  g.push(somTTxt(180, 30, 'STACKED PLANKS — THE LAYERS SLIDE', 12, c603.ink))
  for (const y of [52, 76, 100, 124]) g.push(somTRect(60, y, 240, 16, c603.panel, c603.ink))
  g.push(somTArrow(130, 70, 158, 70, c603.amber, 2), somTArrow(250, 70, 222, 70, c603.amber, 2))
  g.push(somTArrow(158, 94, 130, 94, c603.amber, 2), somTArrow(222, 94, 250, 94, c603.amber, 2))
  g.push(somTArrow(130, 118, 158, 118, c603.amber, 2), somTArrow(250, 118, 222, 118, c603.amber, 2))
  g.push(somTArrow(180, 18, 180, 46, c603.red, 2.5), somTTxt(194, 34, 'P', 12, c603.red, 'middle', '700'))
  g.push(`<polygon points="80,168 68,190 92,190" fill="${c603.ink}"/>`, `<polygon points="280,168 268,190 292,190" fill="${c603.ink}"/>`)
  g.push(somTLine(48, 190, 312, 190, c603.ink, 2.5))
  g.push(somTTxt(180, 212, 'no bond between layers: planks slip', 11, c603.mid))
  // deck B — solid beam
  g.push(somTTxt(500, 30, 'SOLID BEAM — LAYERS BONDED', 12, c603.ink))
  g.push(somTRect(380, 52, 240, 88, c603.panel, c603.ink))
  g.push(somTPoly([[380, 140], [440, 150], [500, 156], [560, 150], [620, 140]], c603.teal, 2.2, 'none', '5 4'))
  g.push(somTArrow(500, 18, 500, 46, c603.red, 2.5), somTTxt(514, 34, 'P', 12, c603.red, 'middle', '700'))
  g.push(`<polygon points="400,168 388,190 412,190" fill="${c603.ink}"/>`, `<polygon points="600,168 588,190 612,190" fill="${c603.ink}"/>`)
  g.push(somTLine(368, 190, 632, 190, c603.ink, 2.5))
  g.push(somTTxt(500, 212, 'bonded layers resist sliding: internal shear', 11, c603.mid))
  // divider + closing pill
  g.push(somTLine(340, 12, 340, 200, c603.sep, 1.5, '6 5'))
  g.push(somTPill(340, 250, 'THE DIFFERENCE BETWEEN THEM IS SHEARING STRENGTH', 12))
  return somTSvg(680, 300, 'The sliding-layers thought experiment: a stack of planks slips at every interface while the solid beam of the same build deflects smoothly because bonded layers resist sliding internally.', g)
}

const somTF2 = (): string => {
  const g: string[] = []
  // left: side view slice with the complementary-shear element
  g.push(somTTxt(170, 90, 'side view — a slice of thickness dx', 12, c603.ink))
  g.push(somTRect(60, 110, 220, 60, c603.panel, c603.ink))
  g.push(somTLine(150, 100, 150, 180, c603.sep, 1.2, '4 3'), somTLine(182, 100, 182, 180, c603.sep, 1.2, '4 3'))
  g.push(somTArrow(150, 188, 182, 188, c603.ink, 1.5), somTTxt(166, 202, 'dx', 11, c603.mid))
  g.push(somTArrow(30, 100, 30, 150, c603.red, 2.5), somTTxt(30, 92, 'V', 12, c603.red, 'middle', '700'))
  g.push(somTRect(140, 118, 46, 46, c603.white, c603.teal, 2.2))
  g.push(somTArrow(176, 122, 150, 122, c603.orange, 2), somTArrow(150, 158, 176, 158, c603.orange, 2))
  g.push(somTArrow(144, 126, 144, 154, c603.teal, 2), somTArrow(182, 154, 182, 126, c603.teal, 2))
  g.push(somTTxt(163, 116, 'τ', 12, c603.orange, 'middle', '700'), somTTxt(163, 174, 'τ', 12, c603.orange, 'middle', '700'))
  g.push(somTTxt(133, 144, 'τ', 12, c603.teal, 'middle', '700'), somTTxt(193, 144, 'τ', 12, c603.teal, 'middle', '700'))
  g.push(somTTxt(170, 218, 'complementary shear: equal τ on all four faces', 11, c603.ink))
  // right: cross-section with the Q region
  g.push(somTRect(420, 70, 120, 200, c603.panel, c603.ink))
  g.push(somTRect(420, 70, 120, 50, c603.amber, '', 0, 0) + `<rect x="420" y="70" width="120" height="50" fill="${c603.amber}" opacity="0.22"/>`)
  g.push(somTLine(408, 170, 552, 170, c603.tealInk, 1.8, '6 4'))
  g.push(somTTxt(400, 174, 'NA', 11, c603.tealInk, 'end', '700'))
  g.push(somTLine(410, 120, 550, 120, c603.red, 1.6, '5 3'))
  g.push(somTTxt(556, 95, 'Q region:', 12, c603.amber, 'start', '700'))
  g.push(somTTxt(552, 113, 'area beyond cut', 11, c603.mid, 'start'))
  g.push(somTTxt(556, 131, 'Q = ∫ y dA over it', 11, c603.mid, 'start'))
  g.push(somTTxt(556, 149, 'cut at height y', 11, c603.red, 'start', '700'))
  g.push(somTTxt(556, 167, 't = cut width', 11, c603.mid, 'start'))
  g.push(somTTxt(480, 290, 'I = second moment of the whole section', 11, c603.mid))
  g.push(somTPill(340, 320, 'τ(y) = VQ(y) / (I·t)', 13))
  return somTSvg(680, 345, 'Anatomy of the shear formula: a beam slice carrying shear V, a small element showing equal complementary shear stresses on its four faces, and the cross-section with the Q region above the cut, the cut width t, and the whole-section second moment I.', g)
}

const somTF3 = (): string => {
  const g: string[] = []
  // left: the WS2/WS8 rectangle section
  g.push(somTRect(80, 50, 120, 200, c603.panel, c603.ink))
  g.push(`<rect x="80" y="50" width="120" height="100" fill="${c603.amber}" opacity="0.22"/>`)
  g.push(somTLine(70, 150, 210, 150, c603.tealInk, 1.8, '6 4'))
  const ymm: [number, string][] = [[50, '+100'], [100, '+50'], [150, '0'], [200, '−50'], [250, '−100']]
  for (const [y, s] of ymm) {
    if (y !== 150) g.push(somTLine(74, y, 206, y, c603.mid, 1, '3 3'))
    g.push(somTTxt(62, y + 4, s, 11, c603.mid, 'end'))
  }
  g.push(somTTxt(140, 272, 'rectangle 120 × 200 (the WS2 section)', 12, c603.ink))
  // right: the parabola
  g.push(somTLine(330, 40, 330, 250, c603.mid, 1.5), somTLine(330, 250, 620, 250, c603.mid, 1.5))
  g.push(somTTxt(330, 30, 'τ (MPa)', 12, c603.ink), somTTxt(608, 268, 'y (mm)', 12, c603.mid))
  const pts: [number, number][] = []
  for (let i = 0; i <= 20; i++) {
    const yy = 50 + i * 10
    const t = (yy - 150) / 100
    const tau = 0.375 * (1 - t * t)
    pts.push([330 + 426.6667 * tau, yy])
  }
  g.push(somTPoly(pts, c603.teal, 2.8))
  const ladder: [number, number, string, boolean][] = [
    [330, 50, '0', false], [450, 100, '0.2812500', false], [490, 150, '0.3750000', true], [450, 200, '0.2812500', false], [330, 250, '0', false],
  ]
  for (const [x, y, s, peak] of ladder) {
    g.push(somTDot(x, y, c603.ink, 4))
    if (peak) {
      g.push(somTBadge(x, y, 'max'))
      g.push(somTTxt(x + 20, y + 4, s, 12, c603.ink, 'start', '700'))
    } else {
      g.push(somTTxt(x + 12, y + 4, s, 11, c603.ink, 'start'))
    }
  }
  g.push(somTPill(340, 305, '1.5V/A identity: τmax = 0.3750000 MPa at V = 6 kN', 12))
  return somTSvg(680, 330, 'The WS8 parabolic shearing-stress profile on the 120 by 200 rectangle at V = 6 kN: zero at the outer fibres, 0.2812500 MPa at plus and minus 50 mm, peak 0.3750000 MPa on the neutral axis, with the section Q region shaded.', g)
}

const somTF4 = (): string => {
  const g: string[] = []
  // left: I-section 200x100x12/8 at scale 0.85
  g.push(somTRect(80, 40, 85, 10.2, c603.panel, c603.ink))
  g.push(somTRect(80, 199.8, 85, 10.2, c603.panel, c603.ink))
  g.push(somTRect(119.1, 50.2, 6.8, 149.6, c603.white, c603.ink))
  g.push(somTLine(60, 125, 175, 125, c603.tealInk, 1.8, '6 4'))
  g.push(somTTxt(52, 129, 'NA', 11, c603.tealInk, 'end', '700'))
  g.push(somTLine(172, 50.2, 300, 50.2, c603.amber, 1.4, '4 3'), somTLine(172, 199.8, 300, 199.8, c603.amber, 1.4, '4 3'))
  g.push(somTTxt(236, 45, 'junction', 10.5, c603.amber, 'middle', '700'))
  g.push(somTTxt(236, 216, 'junction', 10.5, c603.amber, 'middle', '700'))
  g.push(somTArrow(40, 60, 40, 110, c603.red, 2.5), somTTxt(40, 50, 'V = 6 kN', 11, c603.red, 'middle', '700'))
  g.push(somTTxt(122, 240, 'I 200 × 100 × 12/8', 12, c603.ink))
  g.push(somTTxt(140, 258, 'junction split: t_f·τ_f = t_w·τ_w / 2', 11, c603.amber, 'middle', '700'))
  // right: the profile
  g.push(somTLine(380, 40, 380, 210, c603.mid, 1.5))
  g.push(somTTxt(380, 30, 'τ (MPa)', 12, c603.ink))
  const web: [number, number][] = []
  const k = (4.3358756 - 3.4017274) / (74.8 * 74.8)
  for (let i = 0; i <= 24; i++) {
    const yy = 50.2 + i * (149.6 / 24)
    const tau = 4.3358756 - k * (yy - 125) * (yy - 125)
    web.push([380 + 34.6 * tau, yy])
  }
  g.push(somTPoly([[380, 40], [419.2, 50.2], ...web, [419.2, 199.8], [380, 210]], c603.teal, 2.6))
  g.push(somTLine(419.2, 50.2, 497.7, 50.2, c603.sep, 1.2, '3 3'), somTLine(419.2, 199.8, 497.7, 199.8, c603.sep, 1.2, '3 3'))
  g.push(somTDot(380, 40, c603.ink, 3.5), somTTxt(374, 36, '0', 11, c603.ink, 'end'))
  g.push(somTDot(380, 210, c603.ink, 3.5), somTTxt(374, 222, '0', 11, c603.ink, 'end'))
  g.push(somTDot(419.2, 50.2, c603.green, 4), somTTxt(425, 44, '1.1339091', 12, c603.ink, 'start', '700'))
  g.push(somTDot(419.2, 199.8, c603.green, 4))
  g.push(somTDot(497.7, 50.2, c603.red, 4), somTTxt(508, 46, '3.4017274', 12, c603.ink, 'start', '700'))
  g.push(somTDot(497.7, 199.8, c603.red, 4))
  g.push(somTBadge(530, 125, 'max'))
  g.push(somTTxt(548, 129, '4.3358756', 12, c603.ink, 'start', '700'))
  g.push(somTTxt(510, 232, 'flange tails die; the web carries the shear', 11, c603.mid))
  g.push(somTPill(340, 335, 'τmax/(V/A_web) = 1.0174855 — the famous ~1.0 to 1.2 band', 12))
  return somTSvg(680, 360, 'The WS9 shearing-stress profile of the I-beam 200 by 100 by 12/8 at V = 6 kN: a web parabola peaking at 4.3358756 MPa on the neutral axis, a step at each junction from 3.4017274 MPa on the web side to 1.1339091 MPa in the flange root, and thin flange tails dying to zero at the tips.', g)
}

const somTF5 = (): string => {
  const g: string[] = []
  // left: built-up cross-section, scale 0.9
  g.push(somTRect(80, 40, 90, 18, c603.panel, c603.ink))
  g.push(somTRect(80, 202, 90, 18, c603.panel, c603.ink))
  g.push(somTRect(116, 58, 18, 144, c603.white, c603.ink))
  g.push(somTLine(75, 58, 175, 58, c603.amber, 3), somTLine(75, 202, 175, 202, c603.amber, 3))
  g.push(somTArrow(100, 58, 128, 58, c603.amber, 2.2), somTArrow(140, 202, 112, 202, c603.amber, 2.2))
  g.push(somTTxt(186, 62, 'seam', 11, c603.amber, 'start', '700'))
  g.push(somTTxt(186, 206, 'seam', 11, c603.amber, 'start', '700'))
  for (const x of [88, 113.2, 138.4, 163.6]) {
    g.push(somTDot(x, 58, c603.ink, 3.5))
    g.push(somTDot(x, 202, c603.ink, 3.5))
  }
  g.push(somTArrow(88, 236, 113.2, 236, c603.ink, 1.5), somTTxt(100, 254, 's = 28 mm', 11, c603.ink, 'middle', '700'))
  g.push(somTTxt(145, 276, 'flanges 100 × 20 + web 20 × 160', 12, c603.ink))
  // right: side view with the nail rows
  g.push(somTRect(380, 110, 260, 36, c603.panel, c603.ink))
  g.push(somTLine(390, 118, 630, 118, c603.green, 1.4, '5 4'), somTLine(390, 138, 630, 138, c603.green, 1.4, '5 4'))
  for (let i = 0; i < 10; i++) {
    const x = 396 + i * 25.2
    g.push(somTDot(x, 118, c603.ink, 3), somTDot(x, 138, c603.ink, 3))
  }
  g.push(somTArrow(440, 80, 440, 106, c603.red, 2.5), somTTxt(440, 74, 'V', 12, c603.red, 'middle', '700'))
  g.push(somTTxt(640, 96, 'nails rated F = 800 N', 11, c603.ink, 'end'))
  g.push(somTTxt(510, 164, 'nail rows at pitch s = 28 mm', 12, c603.ink))
  g.push(somTPill(510, 196, 'q at each seam = 27.4390244 kN/m', 12))
  g.push(somTPill(510, 232, 'capacity 28.5714286 ≥ 27.4390 — OK', 12))
  return somTSvg(680, 300, 'The WS10 built-up beam: a 100 by 20 flange and 20 by 160 web section with the two seams highlighted carrying 27.4390244 kN/m each, nails at 28 mm pitch in the side view, and the capacity check 28.5714286 against 27.4390 passing.', g)
}

const somTF6 = (): string => {
  const g: string[] = []
  // deck A: four-point register
  g.push(somTTxt(180, 28, 'FOUR-POINT — THE PLATEAU', 12, c603.ink))
  g.push(somTRect(60, 60, 240, 18, c603.panel, c603.ink))
  g.push(somTArrow(140, 38, 140, 56, c603.red, 2.2), somTArrow(220, 38, 220, 56, c603.red, 2.2))
  g.push(somTTxt(140, 34, '6 kN', 10.5, c603.red, 'middle', '700'), somTTxt(220, 34, '6 kN', 10.5, c603.red, 'middle', '700'))
  g.push(`<polygon points="80,96 68,112 92,112" fill="${c603.ink}"/>`, `<polygon points="280,96 268,112 292,112" fill="${c603.ink}"/>`)
  g.push(somTLine(50, 112, 310, 112, c603.ink, 2))
  g.push(somTPoly([[60, 132], [140, 116], [140, 126], [220, 126], [220, 136], [300, 136]], c603.teal, 2.2))
  g.push(somTTxt(52, 134, 'V', 11, c603.teal, 'middle', '700'))
  g.push(somTTxt(100, 112, '+6', 10.5, c603.mid), somTTxt(180, 124, '0', 10.5, c603.mid), somTTxt(260, 142, '−6', 10.5, c603.mid))
  g.push(somTPoly([[60, 174], [140, 150], [220, 150], [300, 174]], c603.amber, 2.2, 'rgba(217,119,6,0.18)'))
  g.push(somTTxt(52, 176, 'M', 11, c603.amber, 'middle', '700'))
  g.push(somTTxt(180, 146, 'M = 12 plateau', 11, c603.amber, 'middle', '700'))
  g.push(somTTxt(180, 200, 'M peaks where V = 0 — never together', 11, c603.ink))
  // deck B: cantilever
  g.push(somTTxt(500, 28, 'CANTILEVER — THE WALL', 12, c603.ink))
  g.push(somTRect(398, 52, 12, 26, c603.ink))
  g.push(somTRect(410, 60, 220, 18, c603.panel, c603.ink))
  g.push(somTArrow(620, 38, 620, 56, c603.red, 2.2), somTTxt(634, 46, 'P', 12, c603.red, 'start', '700'))
  g.push(somTRect(410, 116, 220, 10, 'rgba(5,150,105,0.18)', c603.teal, 2))
  g.push(somTTxt(520, 112, 'V = P constant', 10.5, c603.teal, 'middle', '700'))
  g.push(somTPoly([[410, 140], [630, 174], [410, 174]], c603.amber, 2.2, 'rgba(217,119,6,0.18)'))
  g.push(somTTxt(470, 150, 'M max at the wall', 10.5, c603.amber, 'start', '700'))
  g.push(somTTxt(500, 200, 'V and M peak together at the wall', 11, c603.ink))
  // bottom: the combined element
  g.push(somTLine(340, 12, 340, 206, c603.sep, 1.5, '6 5'))
  g.push(somTRect(315, 252, 50, 50, c603.white, c603.teal, 2.2))
  g.push(somTArrow(285, 262, 313, 262, c603.green, 2), somTArrow(395, 262, 367, 262, c603.green, 2))
  g.push(somTArrow(285, 292, 313, 292, c603.green, 2), somTArrow(395, 292, 367, 292, c603.green, 2))
  g.push(somTArrow(319, 258, 319, 286, c603.teal, 2), somTArrow(361, 286, 361, 258, c603.teal, 2))
  g.push(somTArrow(352, 248, 328, 248, c603.orange, 2), somTArrow(328, 306, 352, 306, c603.orange, 2))
  g.push(somTTxt(296, 254, 'σ', 12, c603.green, 'middle', '700'), somTTxt(340, 240, 'τ', 12, c603.orange, 'middle', '700'))
  g.push(somTTxt(340, 330, 'where both peak: σ and τ combine on one element', 12, c603.ink))
  return somTSvg(680, 345, 'The V and M pair map: in the four-point register the bending plateau sits where shear is zero so the stresses never peak together, in the cantilever both shear and moment peak at the wall, and there the bending and shearing stresses combine on a single element.', g)
}

// ------------------------------------------------------------------
// two solution figures (inline in exercises)
// ------------------------------------------------------------------
const somTSol1 = (): string => {
  const g: string[] = []
  g.push(somTRect(50, 25, 60, 120, c603.panel, c603.ink))
  g.push(`<rect x="50" y="25" width="60" height="30" fill="${c603.amber}" opacity="0.25"/>`)
  g.push(somTLine(40, 85, 120, 85, c603.tealInk, 1.6, '5 4'))
  g.push(somTTxt(34, 89, 'NA', 10.5, c603.tealInk, 'end', '700'))
  g.push(somTLine(44, 55, 116, 55, c603.red, 1.5, '4 3'))
  g.push(somTTxt(130, 58, 'cut at y = 40 mm', 11, c603.red, 'start', '700'))
  g.push(somTTxt(130, 76, '80 × 160 at V = 12 kN', 11, c603.mid, 'start'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 16; i++) {
    const yy = 25 + i * (125 / 16)
    const t = (yy - 85) / 60
    const tau = 1.40625 * (1 - t * t)
    pts.push([300 + 78.2222 * tau, yy])
  }
  g.push(somTLine(300, 20, 300, 150, c603.mid, 1.4), somTLine(300, 150, 540, 150, c603.mid, 1.4))
  g.push(somTPoly(pts, c603.teal, 2.4))
  g.push(somTDot(382.5, 55, c603.red, 4))
  g.push(somTTxt(394, 59, '1.0546875 MPa', 11, c603.ink, 'start', '700'))
  g.push(somTBadge(410, 85, 'max'))
  g.push(somTTxt(428, 89, '1.4062500', 11, c603.ink, 'start', '700'))
  g.push(somTTxt(300, 16, 'τ (MPa)', 11, c603.ink))
  g.push(somTTxt(520, 164, 'y (mm)', 10.5, c603.mid))
  g.push(somTPill(280, 172, 'parabola law: τ(y) = τmax (1 − y²/c²)', 11))
  return somTSvg(560, 190, 'Solution diagram for the 80 by 160 rectangle at 12 kN: the cut at 40 mm above the neutral axis with its Q region shaded, and the parabolic profile reading 1.0546875 MPa at the cut against the 1.4062500 MPa peak on the neutral axis.', g)
}

const somTSol2 = (): string => {
  const g: string[] = []
  g.push(somTRect(60, 25, 55, 11, c603.panel, c603.ink))
  g.push(somTRect(60, 119, 55, 11, c603.panel, c603.ink))
  g.push(somTRect(82, 36, 11, 88, c603.white, c603.ink))
  g.push(somTLine(56, 36, 120, 36, c603.amber, 2.5), somTLine(56, 119, 120, 119, c603.amber, 2.5))
  for (const x of [66, 81.4, 96.8, 112.2]) {
    g.push(somTDot(x, 36, c603.ink, 3))
    g.push(somTDot(x, 119, c603.ink, 3))
  }
  g.push(somTTxt(132, 40, 'q per seam', 11, c603.amber, 'start', '700'))
  g.push(somTTxt(132, 58, 'V = 6 kN fixed', 11, c603.mid, 'start'))
  g.push(somTRect(250, 70, 290, 30, c603.panel, c603.ink))
  g.push(somTLine(260, 78, 530, 78, c603.green, 1.3, '4 3'), somTLine(260, 92, 530, 92, c603.green, 1.3, '4 3'))
  g.push(somTTxt(530, 60, 'nails rated F = 600 N', 11, c603.ink, 'end'))
  for (let i = 0; i < 16; i++) {
    const x = 264 + i * 11
    g.push(somTDot(x, 78, c603.ink, 2.5), somTDot(x, 92, c603.ink, 2.5))
  }
  g.push(somTTxt(400, 118, 'nail rows at the seated pitch s = 20 mm', 11, c603.ink))
  g.push(somTPill(400, 140, 'q = 27.4390244 kN/m per seam', 11))
  g.push(somTPill(400, 172, 's raw = 21.8666667 → seat 20 mm', 11))
  return somTSvg(560, 190, 'Solution diagram for the built-up seam design with lighter nails: the seams carrying 27.4390244 kN/m each, nails sketched at 20 mm pitch, and the round-down from the raw spacing 21.8666667 mm to the seated 20 mm pitch.', g)
}

export const lessonSom603: Lesson = {
  id: 'som-shearing-stresses-shear-flow',
  number: '6.3',
  title: 'Shearing Stresses and Shear Flow',
  concepts: ['complementary shear', 'shear formula', 'first moment of area', 'shear flow', 'parabolic shear profile', 'web carries the shear', 'built-up beams', 'fastener spacing'],
  objectives: [
    'Derive τ = VQ/(It) from the sliding-layer argument and equilibrium of a slice',
    'Read the parabolic shear profile on a rectangle and the 1.5V/A identity',
    'See why the web carries the shear in an I-beam, and how the junction flow splits',
    'Convert shear flow q = VQ/I into fastener spacing with a round-down-for-safety pitch',
  ],
  prerequisites: ['som-section-modulus-beam-design'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'Why Bending Needs a Partner' },
    { kind: 'para', text: 'Lesson 6.1 earned the flexure formula on the pure-bending plateau of the carried register, and lesson 6.2 turned it into a design instrument. Both lessons leaned on one quiet fact: on the plateau between the two 6 kN loads, the shear force is exactly zero, so bending had the stage to itself. Real beams are not so polite. A beam under a single midspan load, a floor joist under furniture, a wing spar under lift — all carry a shear force V that varies along the span, and wherever V is alive it produces stresses of its own kind. This lesson names that partner stress, derives its formula honestly, and then reads the formula the way a designer reads it: where does τ peak, what does it cost, and how do we price the fasteners of a built-up beam from it.' },
    { kind: 'para', text: 'The physical entry point is a thought experiment you can literally perform with a stack of books. Lay four planks across two bricks and stand on the middle: the planks bend, and you can watch each interface slip — the planks slide lengthwise over one another, each layer stretching or shortening independently. Now glue the planks into one solid beam and stand again: the sliding has vanished, the beam is dramatically stiffer, and the glue is doing silent work holding the layers together. That silent work is horizontal shearing stress, and it is the entire subject of this lesson. Figure F1 draws the pair of experiments side by side so the intuition has a fixed address before any algebra arrives.' },
    { kind: 'figure', caption: 'Figure F1 — The sliding-layers thought experiment: the stack slips at every interface, the solid beam resists by internal shear', svg: somTF1() },
    { kind: 'para', text: 'Figure F1 is worth a slow read. On the left, the four planks under the load P show alternating slip arrows at each interface — near the supports the planks barely move relative to each other, while toward midspan the slip accumulates because the bending moment grows and the stretch difference between layers grows with it. On the right, the solid beam of identical size carries the same load with a smooth, much smaller deflection curve. Nothing about the material changed; what changed is that the bonded interfaces now transmit horizontal shear forces that force all layers to share one common strain geometry. The strength of those interfaces is not a detail — it is what makes a beam a beam rather than a leaf pile, and quantifying it is exactly what τ = VQ/(It) will do.' },
    { kind: 'callout', tone: 'insight', title: 'Shear is the partner, not the rival', text: 'Nothing in this lesson dethrones bending. On the carried register the ratio σ/τ at the busiest rectangle station (M 12 kN·m, V 6 kN) is 40.0 — bending dominates slender beams by an order of magnitude and more. Shear matters where bending loses leverage: short deep spans, thin webs, timber near its neutral axis, and the connections of built-up beams. Learn both stresses together and you hold the complete stress map of a beam.' },
    { kind: 'heading', text: 'Complementary Shear: The Bridge from Sliding to τ' },
    { kind: 'para', text: 'Cut a small square element out of the beam and ask what the shear force V demands of it. The vertical shear puts equal, opposite shear stresses on the element’s left and right faces, and that pair of forces forms a couple that would spin the element in place. Equilibrium refuses: an equal couple must act on the top and bottom faces, supplied by shear stresses of the same magnitude on those perpendicular planes. This is complementary shear — shear stress on any plane always arrives with an equal shear stress on the plane at right angles through the same point. The consequence for beams is enormous: the vertical shear V demanded by span equilibrium implies horizontal shear stresses between the layers, exactly the forces the sliding-plank experiment showed were missing. One formula will price both, because at every point the two are numerically the same.' },
    { kind: 'para', text: 'Now connect the sliding story to equilibrium in words before symbols. Take the slice of beam between x and x + dx, and isolate the part of it above a horizontal cut at height y. Bending stress acts on both end faces of that chunk, and the two faces carry different moments — M and M + dM — so the axial forces on them differ by a small net amount. Nothing else touches the chunk except the shear along the cut, so that shear must supply the difference. The net axial force is proportional to dM and to the first moment Q of the chunk’s area; the cut offers area t·dx to carry it. Divide the force by that area, let dx shrink, use dM/dx = V, and the shear formula appears. Figure F2 stages the whole argument with the element and the section side by side.' },
    { kind: 'figure', caption: 'Figure F2 — The anatomy of τ = VQ/(It): the slice, the complementary-shear element, and the Q region beyond the cut', svg: somTF2() },
    { kind: 'derivation', title: 'The Shear Formula, Earned from Equilibrium', statement: 'For a beam carrying shear force V, the shearing stress on a horizontal cut at height y through the section is τ(y) = VQ(y)/(It), where Q(y) is the first moment about the neutral axis of the area beyond the cut, I the whole-section second moment, and t the width of the cut.', steps: [
      { label: 'Cut the beam into a slice', formula: 'dM = V\\,dx', explanation: 'Between two neighbouring sections x and x + dx the bending moment changes from M to M + dM, and the definition of shear force gives that change: dM = V dx. This tiny difference is the engine of the whole derivation.' },
      { label: 'Bend the free body', formula: '\\sigma = \\frac{My}{I}', explanation: 'The chunk above the cut carries bending stress σ = My/I on each end face. Because M differs on the two faces, the axial resultants differ too — the far face pulls a little harder than the near one.' },
      { label: 'Sum the axial forces', formula: 'dF = \\frac{dM}{I}\\int y\\,dA', explanation: 'The net axial force on the free body is the stress difference integrated over the area beyond the cut. It cannot vanish, and the only thing touching the chunk across the cut is shearing force — so the shear must pay.' },
      { label: 'Name the integral Q', formula: 'Q(y) = \\int_{A(y)} y\\,dA', explanation: 'The integral is the first moment about the neutral axis of exactly the area beyond the cut — no more, no less. Q carries units of mm³ or m³, and it is zero wherever there is no area beyond the cut, which is why the outer fibres feel no shear.' },
      { label: 'Shear across the cut', formula: 'dF = \\tau\\,t\\,dx', explanation: 'The shearing force on the cut plane of width t and length dx is τ t dx. The step assumes τ is uniform across the width t — the approximation we examine honestly in the limits section, and which is excellent for narrow webs.' },
      { label: 'Solve for τ', formula: '\\tau = \\frac{dF}{t\\,dx} = \\frac{(dM/dx)\\,Q}{I\\,t} = \\frac{VQ}{It}', explanation: 'Assemble the pieces: divide the force by the cut area, invoke dM/dx = V, and the shear formula falls out. By complementary shear the horizontal value just derived equals the vertical value at the same point, so one formula prices both.' },
    ], result: 'τ = VQ/(It), with the flow form q = τt = VQ/I ready for built-up design.' },
    { kind: 'para', text: 'Read the formula one symbol at a time, because each has a design personality. V is the driver: halve the shear and every τ in the section halves. Q is geography — it measures how much area lies beyond your cut and how far that area’s centroid sits from the neutral axis, which is why τ vanishes at the outer fibres where there is nothing beyond. I is the whole-section second moment, already computed and trusted from lesson 6.2. And t is the local gatekeeper: it is the width of material your cut passes through, so it is the web width in the web and the flange thickness in the flange. Hold that last point firmly; it is the entire secret of the junction step that WS9 will reveal.' },
    { kind: 'formula', name: 'Shear formula', latex: '\\tau = \\dfrac{VQ}{It}', note: 'τ at a horizontal cut a distance y from the neutral axis: Q(y) is the first moment of the area beyond the cut, I the whole-section second moment, t the cut width.' },
    { kind: 'formula', name: 'Shear flow', latex: 'q = \\tau\\,t = \\dfrac{VQ}{I}', note: 'force per unit length along the beam — the currency of fastener, weld and glue-seam design. It does not contain t, which is why the same flow arrives at both sides of a junction with different stresses.' },
    { kind: 'terms', items: [
      { term: 'Shearing stress (τ)', def: 'Stress parallel to a cut surface, in MPa. In beams it exists because bending stress changes along the span; τ = VQ/(It) prices it at any cut through the section.' },
      { term: 'Complementary shear', def: 'Shear stress on any plane always comes with an equal shear stress on the perpendicular plane through the same point — the property that turns vertical beam shear into the horizontal layer-to-layer forces the sliding experiment demands.' },
      { term: 'First moment of area (Q)', def: 'The integral ∫ y dA taken over the area beyond the cut, about the neutral axis; units mm³ or m³. Zero at the outer fibres, maximum on the neutral axis of a symmetric section.' },
      { term: 'Shear formula', def: 'τ = VQ/(It): the working shear stress at a cut, with V the shear force, I the whole-section second moment, and t the local cut width. Assumes τ uniform across t.' },
      { term: 'Shear flow (q)', def: 'The stress integrated across the cut width: q = τt = VQ/I, a force per unit length along the beam (N/mm or kN/m). Discrete fasteners sized F and pitched s must satisfy s ≤ F/q.' },
      { term: 'Web', def: 'The vertical plate of an I- or T-section joining the flanges. It carries most of V because Q there stays large while the thickness t is small.' },
      { term: 'Flange', def: 'The horizontal plates at the extreme fibres of an I-section. They carry most of the bending but almost none of the shear; at the junction each flange receives exactly half the web’s flow.' },
      { term: 'Built-up beam', def: 'A section assembled from separate plates or timbers by nails, bolts, screws, welds or glue. The connections must deliver the seam flow q = VQ/I continuously, which sets their capacity-and-pitch design.' },
    ] },
    { kind: 'list', items: [
      'Compute I for the whole section about the neutral axis — reused unchanged from lesson 6.2.',
      'Find Q: the first moment about the neutral axis of the area beyond your cut, not the whole section.',
      'Read t: the width of material where the cut passes — web width in the web, flange thickness in the flange.',
      'Assemble τ = VQ/(It); keep V in N, Q in mm³, I in mm⁴ and t in mm so τ lands in N/mm² = MPa.',
      'Read the answer against the expected shape: zero at the fibres, parabola peaking on the neutral axis of a symmetric section.',
    ] },
    { kind: 'heading', text: 'The Rectangle: Reading the Parabola' },
    { kind: 'para', text: 'Time to feed the formula real numbers, and the honest choice is to reuse the carried register. The WS2 rectangle — 120 mm wide, 200 mm deep, the very section that earned σ = My/I in lesson 6.1 and its stress ladder in 6.2 — now sits in the left half of the four-point beam, where V = 6 kN, the left-half shear of the carried single-load register. The section constants ride over unchanged: I = 8.0e-5 m⁴ = 80.0e6 mm⁴ and A = 0.024 m². Every number below is pinned by the engine at the 7-decimal truth, quoted rather than recomputed. Watch the parabola emerge from five ordinary evaluations of one formula.' },
    { kind: 'example', title: 'Worked example — WS8: the rectangle at V = 6 kN', steps: [
      'Carry the register: rectangle 120 × 200 mm in the left half of the four-point beam, V = 6 kN; section constants I = 8.0e-5 m⁴ = 80.0e6 mm⁴, A = 0.024 m².',
      'Cut at the neutral axis: the area beyond is the half-section above it, so $Q(0) = b h^2/8 = 0.12 \\times 0.2^2/8 = 6.0\\times 10^{-4}$ m³.',
      'Apply the formula at the NA with t = b: τ = VQ/(It) = 6000 × 6.0e-4 / (8.0e-5 × 0.12) = 0.3750000 MPa.',
      'Check the identity: 1.5V/A = 1.5 × 6000/0.024 = 0.3750000 MPa — the same number by the shortcut, exactly as the rectangle promises.',
      'Walk the ladder upward stop: at y = +50 mm the area beyond is the 50 mm strip above the cut, Q = 4.5e-4 m³, giving τ = 0.2812500 MPa.',
      'Finish the ladder: at y = ±100 mm, the outer fibres, Q = 0 so τ = 0. The five readings 0 / 0.2812500 / 0.3750000 / 0.2812500 / 0 MPa trace the parabola of Figure F3.',
    ], answer: 'τmax = 0.3750000 MPa on the neutral axis, equal to 1.5V/A; ladder 0 / 0.2812500 / 0.3750000 / 0.2812500 / 0 MPa; the average V/A = 0.25 MPa sits at two-thirds of the peak.' },
    { kind: 'formula', name: 'Rectangle peak identity', latex: '\\tau_{\\max} = \\dfrac{1.5\\,V}{A}', note: 'exact for a solid rectangle: Q(NA) = bh²/8 and I = bh³/12 with t = b collapse the shear formula to 1.5 times the average V/A. For a solid circle the corresponding factor is 4/3.' },
    { kind: 'figure', caption: 'Figure F3 — The WS8 parabolic shear profile: the five-rung ladder 0 / 0.2812500 / 0.3750000 / 0.2812500 / 0 MPa', svg: somTF3() },
    { kind: 'para', text: 'Figure F3 is the picture to keep for life. The profile is a parabola: zero at both outer fibres, because there is no area beyond them and Q = 0; 0.2812500 MPa at ±50 mm where Q = 4.5e-4 m³; the peak 0.3750000 MPa exactly on the neutral axis, where Q is the full half-section moment bh²/8 = 6.0e-4 m³. The ladder is symmetric about the NA, and the average stress V/A = 0.25 MPa would draw a vertical chord that the parabola bulges above by exactly the factor 1.5. That geometry is not decoration — the peak-to-average identity 1.5V/A is exact for every solid rectangle, and it is the shortcut exams love: when only the peak is asked, skip Q entirely and quote the identity.' },
    { kind: 'para', text: 'One honest note before we leave the rectangle, because it mirrors lesson 6.1’s laboratory. Our V = 6 kN is the left-half shear; on the plateau between the loads V = 0, so the pure-bending stretch that carries M = 12 kN·m carries NO shear at all — bending and shear never peak together there. Where the section does both jobs at once, on the loaded halves, the numbers compare as σ/τ = 15.0/0.3750000 = 40.0: bending dominates this slender rectangle by a factor of forty. That ratio is why shear hides behind bending in most design checks — and why the ratio must be re-examined whenever a beam gets shorter, deeper, or thinner-webbed, the regimes where shear climbs toward parity.' },
    { kind: 'heading', text: 'The I-Beam: The Web Carries the Shear' },
    { kind: 'para', text: 'The rectangle taught the shape of the law; the I-beam teaches its economy. Our own I 200 × 100 × 12/8 — flanges 100 × 12, web 8 × 176, overall depth 200 mm — is dressed for bending: the flanges sit at the extreme fibres where σ = My/I pays best, which is precisely what lessons 6.1 and 6.2 asked of a section. But that same dress starves the middle, so the question flips: who carries V now? The carried shear is the same V = 6 kN that WS8 used, which makes the comparison brutally fair — same span, same loads, different cross-section. Work the ledger once and the I-beam’s division of labour falls out in a handful of lines.' },
    { kind: 'example', title: 'Worked example — WS9: the I-beam shear ledger', steps: [
      'Section: flanges 100 × 12 outside a web 8 × 176, overall depth 200 mm; V = 6 kN, the same carried shear as WS8.',
      'Section constant: I = (100 × 200³ − 92 × 176³)/12 = 24869717.3333 mm⁴ — the outer box minus the two side notches, both about the same neutral axis.',
      'Flange beyond the junction at y = 88 mm: area 100 × 12 = 1200 mm² with centroid 94 mm above the NA, so Q_flange = 1200 × 94 = 112800 mm³ = 1.128e-4 m³.',
      'Add half the web for the NA cut: half-web 176/2 × 8 = 704 mm² with centroid 44 mm gives 704 × 44 = 30976 mm³; Q_max = 112800 + 30976 = 143776 mm³ = 1.43776e-4 m³.',
      'Peak on the web: τ_web,max = VQ_max/(I·t_w) = 6000 × 143776/(24869717.3333 × 8) = 4.3358756 MPa.',
      'Junction, web side: same Q_flange but still t = 8: τ = 6000 × 112800/(24869717.3333 × 8) = 3.4017274 MPa.',
      'Junction, flange side: the flange-root horizontal shear uses the flange cut (Q = 12 × 50 × 94 = 56400 mm³) with t = 12: τ = 1.1339091 MPa — a real step, not a typo.',
      'The continuity identity: t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm and t_w·τ_w/2 = 8 × 3.4017274/2 = 13.6069 N/mm — each flange carries exactly HALF the junction flow.',
      'Design habit: A_web = 8 × 176 = 1408 mm², so V/A_web = 4.2613636 MPa and the factor τmax/(V/A_web) = 1.0174855 — inside the famous ~1.0 to 1.2 band.',
      'The bending partner: at M = 12 kN·m the same section bends to σmax = 48.2514531 MPa — bending still outruns shear here by more than ten to one.',
    ], answer: 'τ_web,max = 4.3358756 MPa at the neutral axis; junction step 3.4017274 MPa (web side) down to 1.1339091 MPa (flange root) with t_f·τ_f = t_w·τ_w/2 = 13.6069 N/mm; factor τmax/(V/A_web) = 1.0174855.' },
    { kind: 'figure', caption: 'Figure F4 — The WS9 profile: web parabola peaking at 4.3358756 MPa, the junction steps, the thin flange tails', svg: somTF4() },
    { kind: 'para', text: 'Figure F4 shows the I-beam’s answer. The web carries a parabola peaking at 4.3358756 MPa on the neutral axis — eleven times the rectangle’s peak for the same V — because the web is thin (t = 8 mm) while Q there is still huge. At each junction, y = ±88 mm, the curve steps: 3.4017274 MPa on the web side drops to 1.1339091 MPa in the flange root, because the gatekeeper t changes and the flange receives its flow on its own terms. Beyond the junction the flange tails are thin slivers dying to zero at the tips, where Q has nothing left to measure. The verdict is crisp: the web does essentially all the vertical shear work while the flanges, busy bending, barely help — the exact opposite of their bending roles, and the reason rolled sections are drawn the way they are.' },
    { kind: 'para', text: 'The junction step deserves its own paragraph, because it carries a beautiful continuity identity. The vertical flow arriving at the junction across the web is t_w·τ_w = 8 × 3.4017274 = 27.2138 N/mm; the two flanges split it, and each flange’s axial-force accumulation needs exactly half: t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm = t_w·τ_w/2. Flow cannot be lost at a joint line — what the web delivers, the flanges receive, one half each — and the identity is a free checksum in exams: compute any two of the three junction numbers and the third must close. It is also the seed of lesson 6.4, where the same flow bookkeeping, taken around an open section, will twist a channel loaded through the wrong point.' },
    { kind: 'para', text: 'Designers rarely recompute Q_max for standard rolled shapes, and the honest shortcut is worth celebrating. The web area is A_web = 8 × 176 = 1408 mm², so V/A_web = 4.2613636 MPa — within two percent of the true web peak 4.3358756 MPa. The ratio τmax/(V/A_web) = 1.0174855 sits inside the famous ~1.0 to 1.2 band that holds across the whole family of rolled I-sections: the web parabola is fat enough that its peak barely exceeds the web’s own average. The working habit is therefore: divide V by the WEB area, add up to twenty percent for the peak, and reserve the full VQ/(It) machinery for tapered or unusual builds. Mind the discipline — dividing by the total area 3808 mm² would under-report the peak by nearly a factor of three, a classic exam trap.' },
    { kind: 'table', caption: 'The WS9 junction ledger — every reading of Figure F4 at a glance', head: ['Location', 'Q (m³)', 't (mm)', 'τ (MPa)', 'How to read it'], rows: [
      ['Web at the neutral axis', '1.43776e-4', '8', '4.3358756', 'the peak of the web parabola'],
      ['Web at the junction (y = 88 mm)', '1.128e-4', '8', '3.4017274', 'the web side of the step'],
      ['Flange at the root', '5.64e-5', '12', '1.1339091', 'each flange carries half the junction flow'],
      ['Flange at the tip', '0', '12', '0', 'no area beyond the cut — the tail dies'],
    ] },
    { kind: 'heading', text: 'Shear Flow and Built-Up Beams' },
    { kind: 'para', text: 'Now convert stress into a currency a connection can spend. Multiply τ by the cut width t and the width cancels: q = τt = VQ/I — the shear flow, a force per unit length along the beam, in N/mm or kN/m. For a solid rolled beam this is bookkeeping; for a built-up beam it is the design quantity, because nails, bolts, welds and glue lines live exactly on the seams where q flows. A seam must transmit its flow continuously; discrete fasteners do it in instalments of capacity F spaced s apart, so the seam’s capacity per length is F/s and the design law is s ≤ F/q. The carried V = 6 kN gives Example WS10 a fair test of the whole chain, from section constant to seated pitch.' },
    { kind: 'example', title: 'Worked example — WS10: from shear flow to nail pitch', steps: [
      'Built-up section: flanges 100 × 20 nailed to a web 20 × 160, overall depth 200 mm. Section constant: I = 20 × 160³/12 + 2 × (100 × 20³/12 + 2000 × 90²) = 3.936e7 mm⁴.',
      'Flange first moment: Q_flange = 2000 × 90 = 180000 mm³ = 1.8e-4 m³.',
      'Shear flow at each seam: q = VQ/I = 6000 × 180000/39360000 = 27.4390244 N/mm = 27.4390244 kN/m — force per length along the seam.',
      'Raw spacing: nails rated F = 800 N each want s = F/q = 800/27.4390244 = 29.1555556 mm.',
      'Seat the pitch: round DOWN to 28 mm — rounding up would oversell the joint; the safe direction in fastener spacing is always down.',
      'Check the seated pitch: capacity per seam = 800/28 = 28.5714286 kN/m ≥ 27.4390 — OK with a visible margin.',
    ], answer: 'q = 27.4390244 kN/m at each seam; raw spacing s = 29.1555556 mm, seated pitch 28 mm, capacity 28.5714286 kN/m ≥ 27.4390 — OK.' },
    { kind: 'figure', caption: 'Figure F5 — The WS10 built-up beam: seam flow 27.4390244 kN/m, nails seated at 28 mm, capacity check closed', svg: somTF5() },
    { kind: 'para', text: 'Figure F5 assembles the WS10 verdict into one picture. Each seam carries 27.4390244 kN/m; nails rated 800 N satisfy the raw arithmetic at s = 29.1555556 mm, but the seated pitch is 28 mm — rounded DOWN, never up, because rounding up oversells a joint whose fasteners are already bought and counted. The check closes cleanly: capacity at 28 mm is 800/28 = 28.5714286 kN/m ≥ 27.4390, with a visible margin instead of a knife-edge. Two honest extensions complete the story: a glue line or continuous weld needs no pitch at all, only a seam whose allowable stress times its width delivers at least q; and where a symmetric build has two seams, each carries its own full q — the seams do not politely share one load. Round down for safety, and say so explicitly in the answer.' },
    { kind: 'table', caption: 'The three shear witnesses of seat 6.3, all fed by the carried V = 6 kN register', head: ['Witness', 'Section', 'Headline number', 'The lesson it teaches'], rows: [
      ['WS8', 'rectangle 120 × 200', 'τmax = 0.3750000 MPa = 1.5V/A', 'the parabola peaks on the NA and dies at the fibres'],
      ['WS9', 'I 200 × 100 × 12/8', 'τweb,max = 4.3358756 MPa; factor 1.0174855', 'the web carries the shear, the flanges the bending'],
      ['WS10', 'built-up 100 × 20 + 20 × 160', 'q = 27.4390244 kN/m; pitch 28 mm', 'shear flow prices the fasteners that bond a beam'],
    ] },
    { kind: 'heading', text: 'Where Bending and Shear Peak — and Where They Never Do' },
    { kind: 'figure', caption: 'Figure F6 — The V-M pair map: the plateau never co-peaks, the cantilever wall does, and there the stresses combine', svg: somTF6() },
    { kind: 'para', text: 'Figure F6 maps where the two stresses live along a span, and the map carries one deep lesson. In the four-point register the bending plateau — where M peaks at 12 kN·m — is exactly where V = 0: the section does its heaviest bending with no shear at all, which is what made lesson 6.1’s laboratory honest. In the cantilever with an end load sits the opposite extreme: V is constant along the span while M grows toward the wall, so at the wall both peak together and the element there must be checked for σ and τ acting simultaneously — the combined-stress territory that Mohr’s circle settles properly. Between these poles lie ordinary beams, where V and M are both alive but rarely co-maximized. The designer’s duty is to know which regime a beam is in before choosing which formula governs, and to say so in the check.' },
    { kind: 'callout', tone: 'warn', title: 'The average is not the peak', text: 'V/A is a bookkeeping average, not a stress at any particular point. On the rectangle the peak is 1.5 times it. On our I-beam the web peak is 1.0174855 times V/A_web — the habit of dividing V by the WEB area (never the whole area) lands within the ~1.0 to 1.2 band for standard rolled shapes. Dividing by the full I-beam area under-reports the peak by nearly a factor of three. In every answer, say which area you used.' },
    { kind: 'heading', text: 'The Honest Limits of τ = VQ/(It)' },
    { kind: 'para', text: 'State the approximations honestly, because τ = VQ/(It) is a workhorse, not a theorem of the same exactness as σ = My/I. The derivation assumed τ uniform across the cut width t, which is excellent for narrow rectangles and web plates and progressively wrong for wide flanges — which is why flange behaviour is read with the horizontal-cut variant that produced 1.1339091 MPa. Thin-walled theory sharpens the same assumption: in open thin sections the flow q = VQ/I runs along the walls, a picture lesson 6.4 exploits to find the shear centre. Real sections also warp under shear — plane sections stop staying perfectly plane — but the effect on ordinary-span bending results is negligible. None of these caveats move the exam numbers; all of them mark where the formula’s honesty ends.' },
    { kind: 'para', text: 'Finally, know when shear governs at all. Slender beams — span-to-depth above roughly ten — die by bending first, as the σ/τ = 40.0 witness showed. Shear climbs as spans shorten, webs thin, or material concentrates near the neutral axis: short deep beams, I-beam webs under heavy point loads, and timber, which is weakest in horizontal shear along the grain exactly where τ peaks — timber codes check 1.5V/A near the supports, not σ at midspan. Shear deformation also adds a small extra deflection, usually a few percent of the bending sag at ordinary proportions. The complete beam check is therefore a pair: bending at the peak-M station, shear at the peak-V station — and those two stations rarely coincide, exactly as Figure F6 promised.' },
    { kind: 'callout', tone: 'exam', title: 'What exams ask from 6.3', text: 'Four question families dominate this lesson. Compute τ at a named cut, which really means produce Q honestly. State and use the 1.5V/A identity on rectangles, and the 4/3 variant on circles. Find the junction step in an I-beam and justify t_f·τ_f = t_w·τ_w/2. And size fastener pitch from q = VQ/I with an explicit round-down. Sketch the profile in every answer — examiners reward the parabola shape, the zero-fibre ends and the junction step as much as the number itself.' },
    { kind: 'exercises', title: 'Exercises — Shearing Stresses and Shear Flow', sets: [
      { level: 'L1', questions: [
        { q: 'Why does the flexure formula σ = My/I need a partner stress the moment the shear force V stops being zero? Name the partner and state the mechanism in two sentences.', solution: [
          'State the gap: σ = My/I was earned on the pure-bending plateau where V = 0, and nothing in its derivation ever mentions V.',
          'Take a slice dx: the bending moment changes by dM = V dx across it, so the axial forces on the two end faces of the chunk above any horizontal cut no longer balance.',
          'Name the partner: only shearing stress on the cut can carry that difference, and by complementary shear the same τ appears on the vertical planes — one formula, τ = VQ/(It), prices both.',
          'Hence: bending stress that VARIES along the span forces a shear partner; where M is constant, the partner is unemployed.',
        ], answer: 'The partner is shearing stress τ = VQ/(It): a span-wise change dM = V dx unbalances the axial forces on any free body, and shear on the horizontal cut — equal on vertical planes by complementary shear — restores equilibrium.' },
        { q: 'At the outer fibre of ANY symmetric section, what is τ and why? Give the general reason, not just the rectangle case.', solution: [
          'The reason lives in Q, not in the shape: at the outer fibre there is no area beyond the cut.',
          'Zero area means Q = ∫ y dA over nothing = 0, and τ = VQ/(It) collapses to zero no matter how large V, I or t are.',
          'Check the physics against the bending picture: the outer fibres carry the largest σ yet no shear at all — the peak shear lives on the neutral axis, where Q is the full half-section moment.',
        ], answer: 'τ = 0 at the outer fibres: with no area beyond the cut, Q = 0, so τ = VQ/(It) = 0 there regardless of V or of the section shape.' },
        { q: 'State the 1.5V/A identity for a solid rectangle and say exactly when it is legitimate. For which other common shape does a fixed factor replace the Q computation?', solution: [
          'Derive the factor once: Q(NA) = bh²/8 and I = bh³/12 with t = b, so τmax = V(bh²/8)/(bh³/12 · b) = 12V/(8bh) = 1.5V/A.',
          'Legitimacy: exact for ANY solid rectangle at the neutral axis — the identity collapses the parabola, it does not approximate it.',
          'Guard the meaning: V/A is the average, the peak is 1.5 times it; using 1.5V/A on I-beams or built-ups is wrong — those need the V/A_web habit or the full VQ/(It).',
          'The other shape: a solid circle carries τmax = 4V/(3A) on its neutral axis — the 4/3 identity.',
        ], answer: 'τmax = 1.5V/A is exact for any solid rectangle at the NA; a solid circle’s factor is 4/3. The identity never applies to I-shapes or built-up sections.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A timber joist 80 mm × 160 mm carries V = 12 kN at a section. Find τmax and the average V/A, and give their ratio.', solution: [
          'Area: A = 80 × 160 = 12800 mm².',
          'Identity: τmax = 1.5V/A = 1.5 × 12000/12800 = 1.4062500 MPa.',
          'Average: V/A = 12000/12800 = 0.9375000 MPa.',
          'Ratio: 1.4062500/0.9375000 = 1.5 — the rectangle identity recovered from two numbers.',
        ], answer: 'τmax = 1.4062500 MPa on the neutral axis, V/A = 0.9375000 MPa, ratio exactly 1.5.' },
        { q: 'The same 80 × 160 joist: find τ at a point 40 mm above the neutral axis, and check the answer against the parabola law τ(y) = τmax(1 − y²/c²).', figures: [{ caption: 'The 80 × 160 rectangle at V = 12 kN: the cut at y = 40 mm with its Q region, and the parabolic profile reading 1.0546875 MPa at the cut against the 1.4062500 MPa peak.', svg: somTSol1() }], solution: [
          'Constants: I = bh³/12 = 80 × 160³/12 = 2.7306667e7 mm⁴.',
          'Q beyond the cut at y = 40: the strip above it is 80 × 40 = 3200 mm² with centroid 60 mm above the NA, so Q = 3200 × 60 = 192000 mm³ = 1.92e-4 m³.',
          'Formula: τ = VQ/(It) = 12000 × 192000/(27306666.6667 × 80) = 1.0546875 MPa.',
          'Parabola check: c = h/2 = 80 mm, so τ(y) = 1.4062500 × (1 − 40²/80²) = 1.4062500 × 0.75 = 1.0546875 MPa — both roads agree exactly.',
        ], answer: 'τ at y = 40 mm is 1.0546875 MPa, matching the parabola law 1.4062500 × (1 − y²/80²).' },
        { q: 'A 150 mm × 300 mm timber beam carries V = 20 kN near a support. Compute τmax and V/A, and state which number a timber code checks and why.', solution: [
          'Area: A = 150 × 300 = 45000 mm².',
          'Average: V/A = 20000/45000 = 0.4444444 MPa.',
          'Peak: τmax = 1.5 × 0.4444444 = 0.6666667 MPa on the neutral axis.',
          'Why the code cares: timber splits along the grain, and the grain runs lengthwise — the horizontal shear on the NA plane IS the splitting mode, so the code checks the PEAK 0.6666667 MPa near the supports, where V is largest, against the parallel-to-grain allowable.',
        ], answer: 'τmax = 0.6666667 MPa and V/A = 0.4444444 MPa; timber is checked at the horizontal-shear peak because shear along the grain is its splitting failure mode.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-derive the WS9 web peak from parts: for the I 200 × 100 × 12/8 at V = 6 kN, compute the half-web contribution to Q, then Q_max, then τ_web,max. (I = 24869717.3333 mm⁴ and Q_flange = 1.128e-4 m³ are pinned by the engine.)', solution: [
          'Half-web geometry: area 176/2 × 8 = 704 mm² with centroid 44 mm above the neutral axis.',
          'Contribution: 704 × 44 = 30976 mm³.',
          'Total: Q_max = 112800 + 30976 = 143776 mm³ = 1.43776e-4 m³ — the engine-pinned value.',
          'Peak: τ = VQ_max/(I·t_w) = 6000 × 143776/(24869717.3333 × 8) = 4.3358756 MPa.',
          'Read it honestly: the flange supplies 78.5% of Q_max — the parabola is fed mostly from the extreme fibres, yet the peak stress lives in the thin middle where t = 8 mm.',
        ], answer: 'Q_half-web = 30976 mm³; Q_max = 143776 mm³ = 1.43776e-4 m³; τ_web,max = 4.3358756 MPa.' },
        { q: 'Junction checksum: using the pinned WS9 readings (τ_web at the junction 3.4017274 MPa on the web side, τ_f at the flange root 1.1339091 MPa), verify the continuity identity t_f·τ_f = t_w·τ_w/2 numerically, and explain why it must hold for any symmetric I-build.', solution: [
          'Web-side flow: t_w·τ_w = 8 × 3.4017274 = 27.2138 N/mm arriving across the junction plane.',
          'Each flange takes half: t_w·τ_w/2 = 13.6069 N/mm.',
          'Flange-side flow: t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm — the two roads agree at the pinned roundings (13.6069092 against 13.6069096).',
          'Why it must hold: the flange’s axial-force accumulation rate at the root IS the flow delivered across the junction; flow cannot pile up at a joint line, and symmetry splits the web’s delivery equally between the two flanges. It is conservation of shear flow.',
        ], answer: 't_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm = t_w·τ_w/2 = 8 × 3.4017274/2 — the identity closes; it is conservation of shear flow at the junction.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design a bolted seam: flanges 120 × 20 bolted to a web 20 × 160 (overall depth 200 mm) with V = 8 kN. Compute I about the NA, the seam flow q, the raw bolt spacing for bolts rated 900 N, and seat a safe pitch.', solution: [
          'Constants: I = 20 × 160³/12 + 2 × (120 × 20³/12 + 2400 × 90²) = 6826666.6667 + 39040000 = 4.5866667e7 mm⁴.',
          'Flange first moment: Q_flange = 2400 × 90 = 216000 mm³ = 2.16e-4 m³.',
          'Seam flow: q = VQ/I = 8000 × 216000/45866666.6667 = 37.6744186 N/mm = 37.6744186 kN/m.',
          'Raw spacing: s = F/q = 900/37.6744186 = 23.8888889 mm.',
          'Seat the pitch DOWN to 22 mm — rounding up would oversell the joint; capacity = 900/22 = 40.9090909 kN/m ≥ 37.6744 — OK.',
        ], answer: 'I = 4.5866667e7 mm⁴; q = 37.6744186 kN/m; raw spacing 23.8888889 mm, seated pitch 22 mm, capacity 40.9090909 kN/m ≥ 37.6744 — OK.' },
        { q: 'The WS10 seam under a lighter nail: the seam flow q = 27.4390244 kN/m is pinned by the engine, but the nails are rated 600 N. Find the raw spacing, seat a safe pitch, and verify the capacity. (Solution figure attached.)', figures: [{ caption: 'The WS10 seam with 600 N nails: flow 27.4390244 kN/m per seam, rows at the seated 20 mm pitch, the raw 21.8666667 mm rounded down.', svg: somTSol2() }], solution: [
          'Raw spacing: s = F/q = 600/27.4390244 = 21.8666667 mm.',
          'Seat the pitch DOWN to 20 mm — the safe direction is always down.',
          'Verify: capacity per seam = 600/20 = 30.0000000 N/mm = 30.0000000 kN/m ≥ 27.4390244 — OK with a clear margin.',
          'Compare with the 800 N seating: heavier fasteners bought the 28 mm pitch; lighter ones pay for it with density — same flow, smaller s.',
        ], answer: 's raw = 600/27.4390244 = 21.8666667 mm, seated pitch 20 mm, capacity 30.0000000 kN/m ≥ 27.4390244 — OK.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The glue verdict: for the WS10 build (q = 27.4390244 kN/m per seam, seam width 20 mm), a contact adhesive is rated 0.35 MPa in shear. Can the glued joint replace the nails? Quantify, then give the two honest remedies.', solution: [
          'Continuous-connector law: allowable flow = allowable stress × seam width = 0.35 × 20 = 7 N/mm = 7 kN/m.',
          'Compare: is 7 kN/m ≥ 27.4390244 kN/m? No — the glue delivers barely a quarter of what each seam must carry, short by a factor 27.4390244/7 = 3.92.',
          'Remedy one: upgrade to a structural adhesive or weld with allowable ≥ 27.4390244/20 = 1.3720 MPa on the 20 mm seam.',
          'Remedy two: keep discrete fasteners — the nailed pitch already closes (28.5714286 ≥ 27.4390 at 28 mm), or thicken the seam contact if glue is mandatory.',
        ], answer: 'No: the glue delivers 7 kN/m against the required 27.4390244 kN/m — short by a factor of 3.92. Remedies: an adhesive/weld of at least 1.3720 MPa on the 20 mm seam, or keep the nailed 28 mm pitch design.' },
        { q: 'Factor hunt: for a solid circle of diameter 200 mm carrying V = 6 kN, compute τmax from Q_max = 2r³/3, then the average V/A, and the factor τmax/(V/A). Compare with the rectangle’s 1.5 and say why the factors differ.', solution: [
          'Constants: r = 100 mm; A = π r² = 31415.9265359 mm²; I = π d⁴/64 = 78539816.3397 mm⁴; the NA cut width t = d = 200 mm.',
          'Peak: Q_max = 2r³/3 = 666666.6667 mm³, so τ = VQ/(It) = 6000 × 666666.6667/(78539816.3397 × 200) = 0.2546479 MPa.',
          'Average: V/A = 6000/31415.9265359 = 0.1909859 MPa.',
          'Factor: 0.2546479/0.1909859 = 1.3333333 = 4/3 exactly — the circle’s identity.',
          'Comment: the circular profile is a fatter, blunter parabola than the rectangle’s — more area bunched near the peak averages the flow better, so the peak sits only 4/3 above the mean instead of 1.5.',
        ], answer: 'τmax = 0.2546479 MPa, V/A = 0.1909859 MPa, factor exactly 4/3 = 1.3333333 — the circle’s blunter identity against the rectangle’s 1.5.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the parabola law: for a solid rectangle b × h carrying shear V, show that τ(y) = (1.5V/A)(1 − 4y²/h²) with y measured from the neutral axis. Then show that for ANY symmetric I-build the junction identity t_f·τ_f = t_w·τ_w/2 follows from conservation of shear flow plus symmetry.', solution: [
          'Rectangle Q(y): beyond a cut at height y the strip has area b(h/2 − y) and centroid (h/2 + y)/2, so Q = b(h²/4 − y²)/2 = b(h²/8 − y²/2).',
          'Assemble: τ = VQ/(It) with I = bh³/12 and t = b gives τ = V(b(h²/8 − y²/2))/(bh³/12 · b) = (V/bh)(1.5 − 6y²/h²) = (1.5V/A)(1 − 4y²/h²).',
          'Read the law: at y = ±h/2 the bracket vanishes — τ = 0 at the fibres; at y = 0 the full 1.5V/A stands; the profile is a parabola symmetric about the NA.',
          'Junction part, one line of bookkeeping: the slice argument prices the flange’s axial-force accumulation as dF/dx = (V/I)·Q_f, and the SAME expression is the web’s vertical flow at the junction, t_w·τ_w = VQ_f/I.',
          'Symmetry closes it: the two flanges are identical mirrors, so the delivery splits equally, and each flange’s accumulation is its own t_f·τ_f. Hence t_f·τ_f = t_w·τ_w/2 for ANY symmetric I-build — dimensions enter the stresses, never the split.',
        ], answer: 'τ(y) = (1.5V/A)(1 − 4y²/h²): a symmetric parabola, zero at y = ±h/2 and peak 1.5V/A on the NA; and t_f·τ_f = t_w·τ_w/2 holds for any symmetric I-build by conservation of flow plus symmetry.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Quiz — Shearing Stresses and Shear Flow', items: [
      { q: 'For a solid rectangular section b × h carrying shear force V, the maximum shearing stress equals…', options: [
        'V/A exactly — the average stress across the section',
        '2V/A, and it occurs at the outer fibres',
        '1.33V/A — the circle’s factor applied to a rectangle',
        'VQ/(It) evaluated at the outer fibre, where Q is largest',
        '1.5V/A, on the neutral axis',
      ], answer: 4, explain: 'Q(NA) = bh²/8 and I = bh³/12 with t = b collapse the shear formula to τmax = 12V/(8bh) = 1.5V/A, and the peak sits on the neutral axis — the rectangle identity used by WS8. V/A alone is the average, only two-thirds of the peak. Option 1 fails twice: the peak is 1.5×, not 2×, and it lives on the NA, not the fibres. Option 2 borrows the circle’s 4/3 identity, which does not govern a rectangle. Option 3 errs at the end: at the outer fibre there is no area beyond the cut, so Q = 0 and τ = 0 there — Q is largest at the NA, not at the fibre.' },
      { q: 'In the WS9 I-beam (τ_web,max = 4.3358756 MPa against a flange root of 1.1339091 MPa), the web carries almost all of the shear because…', options: [
        'the web has the largest cross-sectional area of the section',
        'the flanges are thinner than the web, so their stresses saturate first',
        'Q is largest near the flange tips, where the bending stress peaks',
        'I enters the denominator, and I is smallest at the neutral axis',
        'at the web the large Q of flange-plus-half-web meets the small thickness t = 8 mm, so VQ/(It) peaks there while the flange tails die toward Q = 0 at the tips',
      ], answer: 4, explain: 'The formula divides Q by t: on the web, Q is near its maximum (flange plus half-web = 1.43776e-4 m³) while t is only 8 mm, so τ peaks at 4.3358756 MPa; in the flanges the area beyond a cut shrinks to nothing at the tips, so Q → 0 and the tails die. Option 0 is factually false — the flanges own most of the area (3808 mm² in total). Option 1 inverts the roles: the flanges are THICKER in the cut direction where it matters, and their low stress comes from small Q, not saturation. Option 3 is backwards: I is a constant of the whole section, the same at every height. Option 2 misreads Q — at the flange tips there is no area beyond the cut, so Q = 0 there.' },
      { q: 'Shear flow q = VQ/I — not the stress τ — is the right currency for fastener design because…', options: [
        'q equals the total shear force V carried by the beam',
        'q is a force per unit length along the seam, so fasteners of capacity F spaced s apart supply F/s per length, and the design law is s ≤ F/q',
        'q is a stress, and fasteners are rated by an allowable stress',
        'q doubles wherever the section width t changes',
        'q is independent of V, so it is fixed by geometry alone',
      ], answer: 1, explain: 'A seam must deliver VQ/I continuously per unit length, while discrete fasteners repay it in instalments of capacity F every s millimetres — so the design law is F/s ≥ q, exactly how WS10 closed 800/28 = 28.5714286 ≥ 27.4390244 kN/m. Option 0 confuses a force with a force-per-length: q is V spread along the beam, not V itself. Option 2 mislabels the quantity — q is in N/mm, not MPa, so comparing it to a fastener stress is a unit error. Option 3 invents a doubling rule: the STRESS steps when t changes, but q = VQ/I contains no t at all and stays continuous. Option 4 drops the driver: q scales linearly with V, so geometry alone fixes nothing.' },
      { q: 'On the four-point plateau of the carried register (M = 12 kN·m constant, V = 0), the section…', options: [
        'carries peak bending and peak shear together — the worst-case station',
        'still carries shear τ = 1.5V/A with V = M/L substituted',
        'carries NO shear at all — bending and shear never peak together there',
        'carries a flattened constant shear of 0.3750000 MPa everywhere',
        'carries double the junction flow because M is maximum',
      ], answer: 2, explain: 'Every shear reading scales with V: with V = 0, VQ/(It) = 0 at every cut, so the plateau does pure bending only — the fact that made the 6.1 laboratory honest, and the honest note of WS8. Option 0 describes the cantilever wall from Figure F6, the opposite regime. Option 1 invents a substitution: M/L is not a shear force, and no formula feeds M into τ. Option 3 freezes the WS8 peak: 0.3750000 MPa belongs to the loaded halves where V = 6 kN, and on the plateau it is exactly zero. Option 4 breaks continuity: junction flow is VQ/I, and V = 0 ends the flow rather than doubling it.' },
      { q: 'At the flange-web junction of the WS9 I-beam, each flange carries…', options: [
        'the entire junction flow t_w·τ_w, since the flange is wider than the web',
        'none of the junction flow — the flange carries only bending',
        'one third of the junction flow, split among flange, web and fillet',
        'exactly half: t_f·τ_f = t_w·τ_w/2 = 13.6069 N/mm — the q-continuity identity',
        'a share proportional to the flange’s area rather than to its position',
      ], answer: 3, explain: 'Flow cannot pile up at a joint line: the web delivers t_w·τ_w = 8 × 3.4017274 = 27.2138 N/mm across the junction, symmetry splits it equally between the two identical flanges, and each flange’s accumulation t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm closes the identity. Option 0 hands one flange the whole delivery, leaving nothing for its twin. Option 1 contradicts the ledger — the flange root carries 1.1339091 MPa of horizontal shear. Option 2 invents a third recipient: there is no separate flow bank in the fillet, the split is halves. Option 4 confuses areas with the flow bookkeeping — the split is set by symmetry, not by area shares.' },
    ] },
  ],
}

/* ==================== seat 6.4 (som604) ==================== */


/* part-som604 — seat 6.4 'The Shear Centre' (ENG RUN 28 CONTINUATION,
 * the 2026-12-21 01:35 IST fire, job 551676; ORCHESTRATOR-WRITES per the
 * amendment-5 ladder: the wave AND the fast-tier solo relaunch both died
 * empty — the 38th-39th record of the degraded-gateway class; the pointer
 * named orchestrator-writes the expected path). Every number rides
 * pin_check_sm6.py — 143 OK / 0 FAIL / ALL GREEN after the RUN 28
 * CONTINUATION WS12 CORRECTION banked BEFORE any of this prose existed:
 * the orchestrator's pre-authoring re-derivation caught two physics slips
 * in the banked WS12 and fixed the engine at source (591859ab). Slip 1,
 * the side: the two one-leg flange forces are ANTI-PARALLEL (flow
 * continuity), so the external force must sit at e = F_f·h/V on the side
 * OPPOSITE the flanges — the shear centre of a plain channel lies OUTSIDE
 * the section, on the web's free side, and the centroid-to-SC gap is
 * x̄ + e = 46.0024461 mm (the classic torque form T = P(e + x̄); the
 * wide-flange limit; C-purlin torsion practice). Slip 2, Bredt: J = 4·A_m²·t/s
 * needs the ENCLOSED centerline area (tips closed: A_m = h·b = 16000 mm²,
 * s = 2(h+b) = 560 mm), not the material area — the honest closed tube is
 * 238.0952381 × the open U, not 6 ×. THE PINNED LEDGER THIS SEAT QUOTES:
 * WS11 (uniform t 8, web centerline 200, flanges b 80, V 6 kN): I
 * 18140160.0 mm⁴; F_f = V·t·b²·h/(4I) = 846.7400508 N per flange; couple
 * F_f·h = 169.3480102 N·m; e = F_f·h/V = 28.2246684 mm and the formula
 * road e = b²h²t/(4I) = 28.2246684 mm — the two roads agree exactly (the
 * identity); e < b bound; e/b 0.3528084; tau web root 2.6460627 MPa,
 * midheight 3.0595099 MPa. WS12: A 2880 mm²; xbar 17.7777778 mm forward
 * of the web centerline; SC at 28.2246684 on the free side; gap
 * 46.0024461 mm; torque through the centroid T = V·gap = 276.0146768 N·m;
 * J_open = (h+2b)·t³/3 = 61440.0 mm⁴; θ = T·L/(G·J) over L 2 m with G
 * 76923.0769 MPa = 0.1168031 rad = 6.6923239 deg; Bredt closed tube
 * J_closed = 14628571.4285714 mm⁴ = 238.0952381 × J_open; θ_closed
 * 0.0281078 deg. WS13 (the WS2 rectangle 120×200, M_z 12 tilted 15 deg):
 * M_y = 3.2153903 kN·m; I_y 2.88e-5 m⁴; corner σ 21.6987298 MPa
 * (= 15.0 + 6.6987298); NA rotation α = atan((I_z/I_y)·tan15) =
 * 36.6604323 deg — the NA rotates MORE than the load plane
 * (I_z/I_y = 2.7777778). Registers: E 200 GPa, G 76923.0769 MPa,
 * σ_y 250 MPa. Carried: the four-point specimen (12 kN split 6+6 at
 * x 2/x 4, the [2,4] plateau in pure bending at M 12 kN·m with V = 0
 * there) and V = 6 kN the left-half shear. Helper family somU (stems
 * somU, c604, f604), palette c604 value-identical to the DLD slate.
 * STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and
 * exercise below is OUR OWN. Reference ground: Beer & Johnston 7e ch.6
 * 'Shearing Stresses in Beams and Thin-Walled Members' incl. Shear Center
 * (secs 6.2-6.9, the shear-centre ledger read live from the downloaded
 * book PDF at SOURCE_LOG eng-sm-ch06-ground); NPTEL K. Ramesh IITM
 * 112106319 lec28 'Bending 6 - Shear in I-Beams and Shear Centre'; the
 * GATE 2026 ME line 'concept of shear centre'; the library's own ch.1-5
 * registers. Quiz key [4,2,3,3,0] probed FREE by scripts/probe_sm6_keys.py
 * vs the LIVE 712-key census, seated at authoring time. */

/* ============ figure builders (computed from the pinned bank) ============ */
const c604 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f604 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somUSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somUTxt = (x: number, y: number, s: string, size = 13, color = c604.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f604}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somULine = (x1: number, y1: number, x2: number, y2: number, color = c604.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somURect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somUCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somUDot = (x: number, y: number, color = c604.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somUPoly = (pts: [number, number][], color = c604.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somUArrow = (x1: number, y1: number, x2: number, y2: number, color = c604.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somULine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
/* the amendment-16 badge: light disc, dark digit, semantic colour on the ring */
const somUBadge = (x: number, y: number, n: string, ring = c604.amber): string =>
  somUCirc(x, y, 11, c604.white, ring, 2.2) + somUTxt(x, y + 4.5, n, 11.5, c604.ink, 'middle', '700')
/* the channel: web centerline vertical at xw, flanges extending +x by bw, depth hp */
const somUChannel = (xw: number, yTop: number, hp: number, bw: number, stroke = c604.ink, w = 2.8): string =>
  [somULine(xw, yTop, xw, yTop + hp, stroke, w), somULine(xw, yTop, xw + bw, yTop, stroke, w), somULine(xw, yTop + hp, xw + bw, yTop + hp, stroke, w)].join('')

/* F1 — the twisting-channel story: two decks, one load, two seats. */
const somUF1 = (): string => somUSvg(680, 360, 'The shear-centre experiment on the WS11 channel: the same 6 kilonewton load applied at the centroid bends the member AND twists it, while the same load applied at the shear centre 28.2246684 millimetres on the free side of the web bends it pure', [
  somUTxt(340, 24, 'The shear-centre experiment: same channel, same load, two seats', 15, c604.ink, 'middle', '700'),
  /* deck A — load at the centroid: bend + twist */
  somUChannel(290, 60, 100, 50),
  somUDot(301, 110, c604.orange, 5),
  somUArrow(301, 24, 301, 50, c604.orange, 2.6),
  somULine(290, 42, 290, 178, c604.sep, 1.4, '5 4'),
  somUTxt(368, 78, 'deck A — load through the centroid', 12, c604.ink, 'start', '700'),
  somUTxt(368, 98, 'x̄ = 17.7777778 mm on the flange side', 11, c604.mid, 'start'),
  somURect(368, 112, 132, 26, '#dc2626', '', 0, 13),
  somUTxt(434, 130, 'bend + TWIST', 12, c604.white, 'middle', '700'),
  somUTxt(368, 160, 'the slice\u2019s flow system = V at the web', 11, c604.mid, 'start'),
  somUTxt(368, 178, 'plus a couple — the seat leaves it', 11, c604.mid, 'start'),
  somUTxt(368, 196, 'unbalanced torque: 276.0146768 N·m', 11, c604.red, 'start'),
  /* deck B — load at the shear centre: bend only */
  somUChannel(290, 218, 100, 50),
  somUDot(272, 268, c604.teal, 5),
  somUArrow(272, 196, 272, 222, c604.teal, 2.6),
  somULine(290, 200, 290, 336, c604.sep, 1.4, '5 4'),
  somUTxt(368, 236, 'deck B — load through the shear centre', 12, c604.ink, 'start', '700'),
  somUTxt(368, 256, 'e = 28.2246684 mm on the web\u2019s FREE side', 11, c604.mid, 'start'),
  somURect(368, 270, 128, 26, '#059669', '', 0, 13),
  somUTxt(432, 288, 'bend only — pure', 12, c604.white, 'middle', '700'),
  somUTxt(368, 316, 'the seat matches the flow system exactly', 11, c604.mid, 'start'),
  somUTxt(368, 334, 'the member bends pure, zero torque', 11, c604.mid, 'start'),
  /* the e dimension on deck B */
  somULine(272, 306, 290, 306, c604.tealInk, 1.6),
  somULine(272, 300, 272, 312, c604.tealInk, 1.4),
  somULine(290, 300, 290, 312, c604.tealInk, 1.4),
])

/* F2 — the channel shear-flow anatomy: flange wedges, the couple, the web. */
const somUF2 = (): string => somUSvg(680, 340, 'Anatomy of the shear flow on the WS11 channel under a 6 kilonewton downward load: each flange flow grows linearly from zero at the free tip to its junction maximum, feeding the web flow, so each one-leg flange gathers a resultant force of 846.7400508 newton and the two anti-parallel forces form the 169.3480102 newton-metre couple', [
  somUTxt(340, 24, 'The channel shear-flow ledger: wedges and a couple', 15, c604.ink, 'middle', '700'),
  /* the V arrow on the far left, clear of everything */
  somUArrow(150, 44, 150, 96, c604.ink, 2.8),
  somUTxt(150, 34, 'V = 6 kN', 12, c604.ink, 'middle', '700'),
  /* the channel: web x 280, y 80-280; flanges to x 370 */
  somUChannel(280, 80, 200, 90),
  /* top flange flow wedge: zero at the tip (370), max at the junction (280) */
  somUPoly([[280, 74], [370, 62], [370, 74]], c604.amber, 2, '#d97706', ''),
  somUArrow(356, 56, 292, 56, c604.amber, 2.2),
  somUTxt(214, 62, 'flow feeds the junction', 10.5, c604.amber, 'middle'),
  /* bottom flange flow wedge: drains from the junction to the tip */
  somUPoly([[280, 286], [370, 298], [370, 286]], c604.amber, 2, '#d97706', ''),
  somUArrow(292, 304, 356, 304, c604.amber, 2.2),
  somUTxt(214, 322, 'flow drains to the tip', 10.5, c604.amber, 'middle'),
  /* web flow arrow inside the web line, offset left */
  somUArrow(266, 120, 266, 236, c604.teal, 2.2),
  somUTxt(248, 182, 'web flow', 10.5, c604.teal, 'end'),
  /* the couple marks: F_f arrows along the flanges */
  somUTxt(412, 90, 'F_f = 846.7400508 N per flange', 11.5, c604.ink, 'start', '700'),
  somUTxt(412, 112, 'the two forces are ANTI-PARALLEL', 11.5, c604.mid, 'start'),
  somUTxt(412, 134, 'couple C = F_f·h = 169.3480102 N·m', 11.5, c604.amber, 'start', '700'),
  somUTxt(412, 166, 'the web carries V along the web line', 11.5, c604.mid, 'start'),
  somUTxt(412, 188, 'internal system: V + the couple', 11.5, c604.mid, 'start'),
  somUTxt(412, 220, 'statically the same as ONE force V', 11.5, c604.ink, 'start', '700'),
  somUTxt(412, 242, 'acting at e = C/V = 28.2246684 mm', 11.5, c604.teal, 'start', '700'),
  somUTxt(412, 264, 'on the side OPPOSITE the flanges', 11.5, c604.teal, 'start'),
  somUTxt(412, 296, 'tau web at the root 2.6460627 MPa,', 11, c604.mid, 'start'),
  somUTxt(412, 314, 'midheight 3.0595099 MPa — web peak', 11, c604.mid, 'start'),
])

/* F3 — the WS11 e-both-roads card. */
const somUF3 = (): string => somUSvg(680, 330, 'The WS11 identity card: the force road e = F_f times h over V and the formula road e = b squared h squared t over 4I both land on 28.2246684 millimetres for the WS11 channel, with the shear centre outside the section on the free side of the web and the bound e smaller than b', [
  somUTxt(340, 24, 'The e card: two roads, one millimetre — 28.2246684', 15, c604.ink, 'middle', '700'),
  /* left: the channel with SC + centroid marked */
  somUChannel(245, 80, 160, 72),
  somUDot(229, 160, c604.teal, 5),
  somUTxt(229, 146, 'SC', 11, c604.teal, 'middle', '700'),
  somUDot(255, 160, c604.orange, 5),
  somUTxt(255, 146, 'x̄', 11, c604.orange, 'middle', '700'),
  somULine(229, 252, 245, 252, c604.tealInk, 1.6),
  somULine(229, 246, 229, 258, c604.tealInk, 1.4),
  somULine(245, 246, 245, 258, c604.tealInk, 1.4),
  somUTxt(237, 274, 'e = 28.2246684 mm', 10.5, c604.tealInk, 'middle', '700'),
  somUTxt(237, 294, 'outside the section, free side', 10.5, c604.mid, 'middle'),
  somUTxt(237, 312, 'e &lt; b = 80 — e/b = 0.3528084', 10.5, c604.mid, 'middle'),
  /* right: the two formula pills */
  somURect(330, 60, 320, 78, c604.panel, c604.sep, 1.4, 10),
  somUTxt(490, 84, 'road 1 — the force road', 12, c604.ink, 'middle', '700'),
  somUTxt(490, 104, 'e = F_f·h/V = 169.3480102 N·m / 6 kN', 11.5, c604.tealInk, 'middle'),
  somUTxt(490, 124, '= 28.2246684 mm', 12, c604.teal, 'middle', '700'),
  somURect(330, 156, 320, 78, c604.panel, c604.sep, 1.4, 10),
  somUTxt(490, 180, 'road 2 — the formula road', 12, c604.ink, 'middle', '700'),
  somUTxt(490, 200, 'e = b²h²t/(4I) — geometry only', 11.5, c604.tealInk, 'middle'),
  somUTxt(490, 220, '= 28.2246684 mm', 12, c604.teal, 'middle', '700'),
  somURect(330, 252, 320, 30, c604.white, c604.teal, 2, 15),
  somUTxt(490, 272, 'the identity — two roads, one millimetre', 12, c604.tealInk, 'middle', '700'),
  somUTxt(490, 306, 'the identity: F_f·h/V IS b²h²t/(4I)', 11, c604.mid, 'middle'),
])

/* F4 — the WS12 twist geometry: gap, torque, Bredt. */
const somUF4 = (): string => somUSvg(680, 360, 'The WS12 twist geometry: the centroid 17.7777778 millimetres on the flange side and the shear centre 28.2246684 millimetres on the free side are 46.0024461 millimetres apart, so a 6 kilonewton load through the centroid torques the channel 276.0146768 newton-metres, twisting it 6.6923239 degrees over 2 metres, while the tips-closed tube would twist only 0.0281078 degrees', [
  somUTxt(340, 24, 'The twist ledger: a wrong seat buys 6.6923239 degrees over 2 metres', 15, c604.ink, 'middle', '700'),
  /* left: the channel with both points + gap dimension + torque arc */
  somUChannel(210, 100, 160, 80),
  somUDot(221, 180, c604.orange, 5),
  somUTxt(221, 166, 'x̄', 11, c604.orange, 'middle', '700'),
  somUDot(194, 180, c604.teal, 5),
  somUTxt(194, 166, 'SC', 11, c604.teal, 'middle', '700'),
  somULine(194, 84, 221, 84, c604.ink, 1.6),
  somULine(194, 78, 194, 90, c604.ink, 1.4),
  somULine(221, 78, 221, 90, c604.ink, 1.4),
  somUTxt(208, 70, 'gap = x̄ + e = 46.0024461 mm', 11, c604.ink, 'middle', '700'),
  somUCirc(221, 180, 34, 'none', c604.amber, 2.2, '6 5'),
  somUArrow(247, 162, 252, 148, c604.amber, 2.4),
  somUTxt(208, 292, 'T = V·gap = 276.0146768 N·m', 11.5, c604.amber, 'middle', '700'),
  somUTxt(208, 312, 'through the centroid — the wrong seat', 10.5, c604.mid, 'middle'),
  /* right: the ledger pills */
  somURect(340, 56, 316, 44, c604.panel, c604.sep, 1.4, 10),
  somUTxt(498, 74, 'J_open = (h + 2b)·t³/3 = 61440.0 mm⁴', 11.5, c604.ink, 'middle', '700'),
  somUTxt(498, 92, 'the open U scales with t CUBED — torsionally flimsy', 10.5, c604.mid, 'middle'),
  somURect(340, 112, 316, 44, c604.panel, c604.sep, 1.4, 10),
  somUTxt(498, 130, 'θ = T·L/(G·J) = 0.1168031 rad', 11.5, c604.ink, 'middle', '700'),
  somUTxt(498, 148, '= 6.6923239 deg over L = 2 m (G 76923.0769 MPa)', 10.5, c604.mid, 'middle'),
  somURect(340, 168, 316, 66, c604.white, c604.teal, 2, 10),
  somUTxt(498, 188, 'close the tips into a tube: A_m = h·b = 16000 mm²', 11, c604.tealInk, 'middle', '700'),
  somUTxt(498, 206, 's = 2(h + b) = 560 mm; J = 4·A_m²·t/s (Bredt)', 11, c604.tealInk, 'middle'),
  somUTxt(498, 224, 'J_closed = 14628571.4285714 mm⁴', 11.5, c604.teal, 'middle', '700'),
  somURect(340, 246, 316, 44, c604.panel, c604.sep, 1.4, 10),
  somUTxt(498, 264, '= 238.0952381 × J_open', 12, c604.teal, 'middle', '700'),
  somUTxt(498, 282, 'θ_closed = 0.0281078 deg — the wrong seat, closed out', 10.5, c604.mid, 'middle'),
  somUTxt(498, 320, 'the loop closes and the flow circulates', 11, c604.mid, 'middle'),
])

/* F5 — the WS13 rotated neutral axis. */
const somUF5 = (): string => somUSvg(680, 340, 'The WS13 unsymmetric-bending witness: the 120 by 200 rectangle bent by a moment whose plane tilts 15 degrees carries a second component M_y of 3.2153903 kilonewton-metres, the corner stress decomposes as 15.0 plus 6.6987298 equal to 21.6987298 megapascals, and the neutral axis rotates 36.6604323 degrees — more than the load plane', [
  somUTxt(340, 24, 'Unsymmetric bending: the NA outruns the load plane', 15, c604.ink, 'middle', '700'),
  /* left: the rectangle with the two axes through the centroid */
  somURect(230, 90, 80, 133, c604.panel, c604.ink, 2),
  somUDot(270, 156, c604.ink, 4),
  /* load plane tilted 15 deg: through (270,156), dx = 133*tan15 = 35.65 */
  somULine(252, 90, 288, 223, c604.orange, 2.2, '7 5'),
  somUTxt(196, 104, 'load plane 15°', 10.5, c604.orange, 'end', '700'),
  /* NA tilted 36.66 deg: dx = 133*tan36.66 = 99.0 — long line through the centroid */
  somULine(200, 253, 340, 60, c604.teal, 2.4),
  somUTxt(388, 62, 'NA 36.6604323°', 10.5, c604.teal, 'start', '700'),
  somUTxt(388, 80, 'rotates MORE than the load plane', 10.5, c604.teal, 'start'),
  /* corner stress chip near the top-right corner */
  somUBadge(310, 90, 'σ', c604.red),
  somUTxt(340, 108, 'corner σ = 15.0 + 6.6987298', 11, c604.red, 'start', '700'),
  somUTxt(340, 126, '= 21.6987298 MPa', 11, c604.red, 'start', '700'),
  /* right zone: the ledger */
  somUTxt(420, 170, 'σ = M_z·y/I_z + M_y·x/I_y', 12, c604.ink, 'start', '700'),
  somUTxt(420, 192, 'M_y = 3.2153903 kN·m', 11.5, c604.mid, 'start'),
  somUTxt(420, 214, 'I_y = h·b³/12 = 2.88e-5 m⁴', 11.5, c604.mid, 'start'),
  somUTxt(420, 236, 'α = atan((I_z/I_y)·tan15°)', 11.5, c604.ink, 'start', '700'),
  somUTxt(420, 258, 'I_z/I_y = 2.7777778 — the NA swings', 11.5, c604.mid, 'start'),
  somUTxt(420, 276, 'toward the WEAK axis, 2.78 ×', 11.5, c604.mid, 'start'),
  somUTxt(420, 306, 'deflection leaves the load plane too', 11, c604.mid, 'start'),
])

/* F6 — the design-rule card. */
const somUF6 = (): string => somUSvg(680, 300, 'The design-rule card for open sections: compute the shear-centre offset, run the load line through it, restrain the twist when you cannot, or close the section for 238 times the torsional stiffness', [
  somUTxt(340, 26, 'The design rule: seat the load on the shear centre', 15, c604.ink, 'middle', '700'),
  somUBadge(40, 70, '1'),
  somUTxt(66, 66, 'compute e = b²h²t/(4I) — or e = F_f·h/V — from the centreline geometry', 12, c604.ink, 'start'),
  somUTxt(66, 84, 'for the WS11 channel: e = 28.2246684 mm, e &lt; b = 80 mm always', 11, c604.mid, 'start'),
  somUBadge(40, 130, '2'),
  somUTxt(66, 126, 'run the load line through the SC — FREE side of the web', 12, c604.ink, 'start'),
  somUTxt(66, 144, 'a bracket arm places the point; the section then bends pure, zero torque', 11, c604.mid, 'start'),
  somUBadge(40, 190, '3'),
  somUTxt(66, 186, 'cannot seat it? restrain the twist: bridging, antisag rods, diaphragms, end fixes', 12, c604.ink, 'start'),
  somUTxt(66, 204, 'restraint trades the 6.6923239 deg free twist for a stiffened, shared path', 11, c604.mid, 'start'),
  somUBadge(40, 250, '4'),
  somUTxt(66, 246, 'or close the section: the tips-closed tube is 238.0952381 × stiffer in torsion', 12, c604.ink, 'start'),
  somUTxt(66, 264, 'θ_closed 0.0281078 deg — the escape when twist cannot be seated or braced', 11, c604.mid, 'start'),
  somUTxt(340, 288, 'price the four in order: seat, restrain, close — and never assume the centroid will do', 11.5, c604.tealInk, 'middle', '700'),
])

export const lessonSom604: Lesson = {
  id: 'som-shear-centre',
  number: '6.4',
  title: 'The Shear Centre',
  concepts: ['shear centre', 'channel section shear flow', 'flange force couple', 'torsion of open thin-walled sections', 'Bredt formula', 'unsymmetric bending', 'neutral axis rotation', 'load placement design rule'],
  objectives: [
    'Locate the shear centre of an open section from the shear-flow ledger (the force road and the formula road)',
    'Price the twist a centroid-loaded open section suffers via J and the uniform-torsion relation',
    'Read unsymmetric bending: superpose the two moment components and track the neutral-axis rotation',
    'Apply the design rule — seat the load on the shear centre, restrain, or close the section',
  ],
  prerequisites: ['som-shearing-stresses-shear-flow'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'Where the load must sit' },
    { kind: 'para', text: 'Seat 6.3 built the shear-flow machinery — τ = VQ/(It), the flow q = VQ/I running along thin walls — and used it to read stresses and fastener spacings. This seat cashes that machinery in for the question it was always going to answer: WHERE on the cross-section must a transverse load act? For the doubly symmetric sections of seat 6.3\u2019s own witnesses the question never surfaced — the I-beam\u2019s shear flow system reduces to a force through the web midline and nothing else, so any load on that line bends the beam and does nothing more. The CHANNEL breaks the peace. Its two flanges have only ONE leg each, so their flow resultants are two equal, ANTI-PARALLEL horizontal forces — a couple. The internal shear system of a loaded channel slice is therefore a force V along the web line PLUS a couple, and no single force applied through the centroid, or through the web, or anywhere on the flange side, can match it. Exactly one line of action can: the line through the SHEAR CENTRE, e = F_f·h/V = b²h²t/(4I) from the web centerline, on the side OPPOSITE the flanges. Miss that line and the load pays a torsion bill.' },
    { kind: 'para', text: 'The torsion bill is not a rounding error, because open sections are torsionally FLIMSY. The Saint-Venant torsion constant of a thin open section made of strips adds as J = Σℓ·t³/3 — thickness CUBED — so our 8 mm channel owns J_open = 61440.0 mm⁴, a number so small that a 276 N·m torque, carried 2 metres, twists the member 6.6923239 degrees (WS12\u2019s engine-pinned read). The same channel with its tips closed into a tube carries shear stress as a circulating Bredt flow instead, its J jumps 238.0952381 times to 14628571.4285714 mm⁴, and the wrong-seat twist collapses to 0.0281078 degrees. That contrast — six degrees against three hundredths — is the honest open-vs-closed story this seat closes the chapter with. The seat\u2019s three witnesses walk the full ledger: WS11 locates the shear centre by two roads that agree to the millimetre; WS12 prices the torque and the twist a centroid-loaded channel buys; WS13 extends the reading to loads whose PLANE is tilted, where even a symmetric rectangle bends unsymmetrically and the neutral axis rotates more than the load does.' },
    { kind: 'figure', caption: 'Figure F1 — the shear-centre experiment: the same 6 kN load through the centroid bends the WS11 channel AND twists it; through the shear centre — 28.2246684 mm on the web\u2019s free side — it bends pure.', svg: somUF1() },
    { kind: 'para', text: 'Figure F1 is the seat\u2019s whole argument in two decks, and it deserves the slow read. Deck A hangs the carried 6 kN through the CENTROID, the point intuition keeps nominating — and the deck records the truth: bend plus TWIST, with the unbalanced torque V·(x̄ + e) = 6000 × 0.0460024462 = 276.0146768 N·m named in the ledger line. Deck B hangs the identical load 28.2246684 mm on the OTHER side of the web centerline — outside the material, in the empty space beyond the web — and the outcome flips to bend only, zero torque. The physical moral is uncomfortable for intuition and exact for design: the no-twist point is not the centroid, not the web, and not even ON the section for a plain channel — it sits in space beside the section, and brackets, hangers and purlin cleats exist precisely to bring load lines to it. Every number on the card rides pin_check_sm6.py at engine truth, and the deck labels quote the two witness points with their signed sides so the geometry can be rebuilt from the figure alone.' },
    { kind: 'callout', tone: 'insight', title: 'Why the centroid is the wrong point', text: 'The centroid is where AREA balances; the shear centre is where SHEAR FLOW balances. The flow system\u2019s resultant is V along the web line plus the flange couple — the centroid never enters the ledger except as one end of the WS12 gap. Loading through the centroid is equivalent to loading through the shear centre plus a torque T = V·(x̄ + e) = 276.0146768 N·m, and open sections convert torque into visible degrees. The centroid earns its keep in bending arithmetic, not in load seats.' },
    { kind: 'terms', items: [
      { term: 'shear centre', def: 'the point through which a transverse load must act for the section to bend without twisting; the line of action whose moment closes the shear-flow system (the WS11 roads price it at e = 28.2246684 mm from the web).' },
      { term: 'flange-force couple', def: 'the pair of equal, anti-parallel resultants the two one-leg flange flows gather (F_f = 846.7400508 N each here); their moment F_f·h = 169.3480102 N·m is what the load seat must match.' },
      { term: 'uniform (Saint-Venant) torsion', def: 'the twist regime carried by closed-circuit shear stresses scaling with J = Σℓ·t³/3; θ = T·L/(G·J), the engine-pinned read for the centroid-loaded channel (6.6923239 deg over 2 m).' },
      { term: 'warping', def: 'the out-of-plane displacement open sections undergo under torsion; end restraint against it stiffens the response, so the uniform-torsion θ is the honest upper bound for free-ended members.' },
      { term: 'Bredt formula', def: 'for closed thin tubes, τ = T/(2·A_m·t) and J = 4·A_m²·t/s with A_m the ENCLOSED centerline area — the tips-closed tube\u2019s J of 14628571.4285714 mm⁴ and its 238.0952381 × stiffness.' },
      { term: 'unsymmetric bending', def: 'bending whose moment plane misses a principal axis; the stress field superposes two components and the neutral axis rotates by α = atan((I_z/I_y)·tanθ) — more than the load plane when I_z/I_y = 2.7777778.' },
      { term: 'flexural centre', def: 'the load point that produces zero SLOPE twist at a member\u2019s end (a restraint-sensitive relative of the shear centre); for the long, free-ended members of this chapter the two coincide, and the exam world treats them as one.' },
    ] },
    { kind: 'heading', text: 'WS11: the channel shear-flow ledger' },
    { kind: 'para', text: 'The witness is a plain channel in centerline dimensions — web 200, flanges b = 80 from the web centerline, uniform t = 8 — carrying the carried left-half shear V = 6 kN of the four-point specimen. The second moment about the bending axis adds the web strip and the two flange strips with the parallel-axis terms: I = t·h³/12 + 2·(b·t³/12 + b·t·(h/2)²) = 18140160.0 mm⁴, the engine\u2019s pinned read. The flange flow is seat 6.3\u2019s machinery run along a horizontal leg: cutting a flange at distance η from its FREE tip isolates a piece of area t·η with centroid at the flange level, so Q(η) = t·η·(h/2) grows LINEARLY from zero, and the flow q(η) = V·Q(η)/I grows with it — zero at the tip, maximum at the web junction. Gathering the flow over the flange integrates the triangle: F_f = ∫ q dη from tip to junction = V·t·b²·h/(4I) = 846.7400508 N. That number is the seat\u2019s raw material — a real, horizontal, concentrated force hiding in what the stress formula had presented as a mere distribution.' },
    { kind: 'para', text: 'Now the direction bookkeeping, because the SIDE of the shear centre hides in it and the side is the whole game. Flow continuity walks the open path: the web flow runs WITH the shear, so for our upward internal V it points up the web; it must be FED from below and DRAINED above — the bottom flange flow runs tip-to-junction, the top flange flow junction-to-tip. The two flange resultants are therefore EQUAL (846.7400508 N each) and ANTI-PARALLEL along the flange direction: one pushes toward the web, the other away, forming a couple of moment F_f·h = 169.3480102 N·m. The web\u2019s resultant V runs along the web line itself. Matching this system — force V at the web line plus couple F_f·h — with a single external force V requires the external line of action at e = F_f·h/V from the web centerline, on whichever side makes the moments oppose: the side OPPOSITE the flanges, at e = 169.3480102/6 = 28.2246684 mm. The formula road compresses the same algebra to e = b²h²t/(4I) = 28.2246684 mm — and the two roads agreeing EXACTLY is not a numerical fluke but the identity F_f·h/V = (V·t·b²·h/(4I))·h/V written out. Two honest limits ride along: the bound e < b = 80 holds for every plain channel (e/b = 0.3528084 here), and the web carries the shear the flanges shed — τ at the web root 2.6460627 MPa, at midheight 3.0595099 MPa, the peak the seat 6.3 parabola would predict.' },
    { kind: 'figure', caption: 'Figure F2 — the channel shear-flow anatomy: flange wedges growing from the free tips, the anti-parallel F_f pair forming the 169.3480102 N·m couple, the web flow carrying V.', svg: somUF2() },
    { kind: 'para', text: 'Figure F2 draws the ledger, and its geometry teaches the side question better than any sentence. Watch the wedges: each starts at NOTHING on its flange\u2019s free tip and grows to its junction maximum — that asymmetry is what makes each flange\u2019s resultant a real force rather than a self-cancelling pair, and it is the visual signature of the one-leg geometry that separates the channel from the I-beam. Watch the arrows: the top flange flow feeds its junction while the bottom flange flow drains away from its junction — anti-parallel, hence a couple, hence a shear centre displaced from the web line. And watch the right-hand ledger\u2019s last line: e lands on the side OPPOSITE the flanges, which is why real C-purlins and crane rails twist when loaded through their webs and why the design rule of Figure F6 begins with a bracket arm reaching into empty space. The two web τ pins in the bottom ledger lines tie this figure back to seat 6.3\u2019s τ = VQ/(It) — same engine, new question.' },
    { kind: 'figure', caption: 'Figure F3 — the WS11 identity card: the force road and the formula road both land on e = 28.2246684 mm; the shear centre sits outside the section with the bound e < b.', svg: somUF3() },
    { kind: 'para', text: 'Figure F3 prices the two roads side by side, and the card\u2019s value is the EXACTNESS. The force road needs the flow integration — the physical road, the one that generalises to any thin-walled shape whose flow distribution you can draw. The formula road needs only geometry — b, h, t, I — which is why catalogues, handbooks and exam solutions quote it. That they agree to the last decimal is the algebraic identity (V·t·b²·h/(4I))·h/V = b²h²t/(4I), visible on the card\u2019s bottom line; the exam-world habit worth building is running BOTH roads on any shear-centre question, because the formula is fast and the force road catches the sign errors — above all the side, where the classic mistake puts the shear centre on the flange side and turns the WS12 gap into x̄ − e. The card\u2019s left panel pins the corrected geometry: SC at 28.2246684 mm on the free side, centroid at 17.7777778 mm on the flange side, bound chip e < b = 80 with the ratio 0.3528084.' },
    { kind: 'example', title: 'WS11 walked by the flange ledger', steps: [
      'Split: the flow triangle first, then the couple, then the seat.',
      'Take: Q(η) = t·η·(h/2) = 800η mm³; q(η) = V·Q/I grows linearly from the tip.',
      'Take: F_f = ∫q dη = V·t·b²·h/(4I) = 6000 × 8 × 6400 × 200/(4 × 18140160) = 846.7400508 N.',
      'Check: the couple road — F_f·h = 169.3480102 N·m; e = F_f·h/V = 28.2246684 mm.',
      'Check: the formula road — b²h²t/(4I) = 28.2246684 mm — the identity holds to every digit; side: opposite the flanges.',
      'Hence: the WS11 channel carries 6 kN twist-free through the point 28.2246684 mm on the web\u2019s free side — outside the material.'],
    },
    { kind: 'heading', text: 'WS12: the twist a centric load buys' },
    { kind: 'para', text: 'The two witness points of this channel — centroid and shear centre — live on OPPOSITE sides of the web centerline, and the distance between them is the engine\u2019s corrected gap: x̄ = 2·(b·t)·(b/2)/A = 17.7777778 mm forward (the flanges pull the centroid off the web — A = 2880 mm²), the shear centre at 28.2246684 mm aft (the free side), so the gap is x̄ + e = 46.0024461 mm. A 6 kN load hung through the centroid is statically the same as the load through the shear centre plus a torque T = V·gap = 6000 × 0.0460024462 = 276.0146768 N·m. What that torque DOES is the second half of the witness, and it is governed by the thinnest number in the whole chapter: the Saint-Venant constant of the open section, J_open = (h + 2b)·t³/3 = (200 + 160)·8³/3 = 61440.0 mm⁴. Uniform torsion over the length L = 2 m with the register G = 76923.0769 MPa gives θ = T·L/(G·J) = 276.0146768 × 2/(7.69230769e10 × 6.144e-8) = 0.1168031 rad = 6.6923239 degrees. Six degrees and two-thirds — visible across a room, enough to pop connections, the honest price of loading an open section off its shear centre.' },
    { kind: 'para', text: 'The honest census of that 6.6923239 needs one paragraph, because the exam register quotes θ = TL/(GJ) and real structures answer with something smaller. Uniform torsion assumes the section warps freely — the flanges drift out of plane as the channel spins, unstressed. END RESTRAINT (a welded cap plate, a bolted diaphragm, the continuity of a purlin run into a frame) fights the warping, adds a non-uniform torsion stiffness beyond G·J, and pulls the real rotation below the uniform read. So the pinned number is the UPPER BOUND — the free-ended, long-member case where warping restraint has the least reach — and the design voice treats it exactly that way: as the twist you must design AGAINST, knowing restraint only helps. The exam question that quotes θ = TL/(GJ) on an open section is asking for this number and its honesty label; the design question that cannot accept six degrees stops quoting it and starts closing sections, which is the next paragraph\u2019s business.' },
    { kind: 'figure', caption: 'Figure F4 — the WS12 twist geometry: the 46.0024461 mm gap, the 276.0146768 N·m torque, θ = 6.6923239 deg — and the Bredt closed tube at 238.0952381 × the stiffness, twisting 0.0281078 deg.', svg: somUF4() },
    { kind: 'para', text: 'Figure F4 carries the escape on its right side, and it is worth reading as a mini-chapter on closed vs open. Close the channel\u2019s tips with a plate (or weld a closing strip along them) and the shear flow stops being a tree with free ends — it becomes a CIRCUIT, able to circulate around the loop. Bredt\u2019s relations take over: the circulating flow is q = T/(2·A_m) with A_m the area ENCLOSED by the wall centerline — here h·b = 200 × 80 = 16000 mm² — and the tube\u2019s torsion constant is J = 4·A_m²·t/s with s the centerline perimeter 2(h + b) = 560 mm. The engine pins the arithmetic: J_closed = 4·16000²·8/560 = 14628571.4285714 mm⁴ = 238.0952381 × J_open, and the same 276.0146768 N·m torque now twists the member θ_closed = 0.0281078 degrees over the same 2 metres. Two honest notes: the formula needs the ENCLOSED area (a slip that once priced the comparison at a fictional 6 ×), and the closed section ALSO nearly kills the warping that uniform torsion blamed — the circulating flow needs no out-of-plane drift, which is why the escape helps twice. The comparison\u2019s design moral: when a load cannot reach the shear centre, either brace the twist or close the loop — the second buys 238 times the stiffness at the price of a seam.' },
    { kind: 'example', title: 'WS12 walked by the twist ledger', steps: [
      'Split: the gap first (it is geometry), then the torque, then the twist.',
      'Take: x̄ = 2·(b·t)·(b/2)/A = 17.7777778 mm; e = 28.2246684 mm — opposite sides.',
      'Take: gap = x̄ + e = 46.0024461 mm; T = V·gap = 6000 × 0.0460024462 = 276.0146768 N·m.',
      'Take: J_open = (h + 2b)·t³/3 = 61440.0 mm⁴; θ = T·L/(G·J) = 0.1168031 rad = 6.6923239 deg over 2 m.',
      'Check: the Bredt road — A_m = h·b = 16000 mm², s = 2(h+b) = 560 mm, J_closed = 14628571.4285714 mm⁴ = 238.0952381 × J_open; θ_closed = 0.0281078 deg.',
      'Hence: the centroid seat buys 6.6923239 deg of free twist; closing the loop returns 238 times the stiffness — the honest open-vs-closed ledger.'],
    },
    { kind: 'heading', text: 'WS13: unsymmetric bending and the rotating neutral axis' },
    { kind: 'para', text: 'The seat\u2019s last witness leaves the channel for the chapter\u2019s rectangle — the WS2 section, 120 wide × 200 deep, I_z = 80.0e6 mm⁴, c = 100 mm — loaded by M_z = 12 kN·m whose PLANE is tilted 15 degrees off the z-axis. The flexure formula of seat 6.1 assumed the load plane sat ON a principal axis; tilt it and the moment acquires a second component: M_y = M_z·tan(15°) = 3.2153903 kN·m about the weak axis (I_y = h·b³/12 = 2.88e-5 m⁴). Superposition — exact while the material stays linear — adds the two stress fields: σ = M_z·y/I_z + M_y·x/I_y. The worst corner reads σ = 12e3 × 0.1/8.0e-5 + 3215.3903 × 0.06/2.88e-5 = 15.0 + 6.6987298 = 21.6987298 MPa — the pure-z read grown by 45 percent from a 15-degree tilt. The lesson is proportion: bending stress is a VECTOR readout of the moment\u2019s direction, and a modest tilt mixes in the weak-axis field with full strength, because I_y is 2.7777778 times smaller than I_z and multiplies the misalignment\u2019s price.' },
    { kind: 'para', text: 'The geometry tells the deeper story. Setting σ = 0 in the superposed field defines the neutral axis: (M_z/I_z)·y + (M_y/I_y)·x = 0, a line through the centroid whose angle to the z-axis satisfies tan(α) = (I_z/I_y)·tan(15°) = 2.7777778 × 0.2679492 — giving α = 36.6604323 degrees. Read that carefully: the neutral axis rotates MORE than the load plane, by the anisotropy factor 2.7777778, swinging toward the weak axis. The physical consequence is the classic unsymmetric-bending signature: the member deflects in a direction NOT parallel to the load plane (the deflection is always along the NA\u2019s normal), so a roof purlin under a plumb load walks sideways off its plane — the behavior antisag rods and sag rods exist to police. When does the trap not fire? When the load plane contains a principal axis — the symmetric sections and symmetric loads of seats 6.1 through 6.3 were all special cases of this seat\u2019s general read. The exam register loves the rotation question precisely because intuition answers 15 degrees and the mathematics answers 36.6604323.' },
    { kind: 'figure', caption: 'Figure F5 — the WS13 witness: the 15-degree load plane, the 36.6604323-degree neutral axis that outruns it, and the corner stress decomposed as 15.0 + 6.6987298 = 21.6987298 MPa.', svg: somUF5() },
    { kind: 'para', text: 'Figure F5 pins the two axes against the rectangle so the rotation is visible, not just quotable. The dashed orange line is the load plane at 15 degrees; the solid teal line is the neutral axis at 36.6604323 degrees — visibly steeper, visibly swung toward the rectangle\u2019s weak (lateral) direction, exactly what the factor 2.7777778 promises. The corner badge marks where the two stress fields add: the top corner on the compression side of both components, 21.6987298 MPa on the engine\u2019s decomposition 15.0 + 6.6987298. The right-hand ledger carries the four lines every exam solution rebuilds — the superposed σ, the M_y component, I_y, and the α formula — and the honest note that the deflection walks off the load plane. One habit seals the seat: solve unsymmetric questions in the PRINCIPAL axes (any symmetric section\u2019s own axes qualify) and superpose there; the formulae are only clean in that frame, and every shortcut that skips the frame is where marks leak.' },
    { kind: 'example', title: 'WS13 walked by superposition', steps: [
      'Split: resolve the tilted moment into principal components, then superpose the stress fields.',
      'Take: M_y = M_z·tan(15°) = 12 × 0.2679492 = 3.2153903 kN·m.',
      'Take: σ_z-part = M_z·c/I_z = 15.0 MPa; σ_y-part = M_y·(b/2)/I_y = 6.6987298 MPa.',
      'Check: corner σ = 15.0 + 6.6987298 = 21.6987298 MPa; α = atan(2.7777778 × tan15°) = 36.6604323 deg.',
      'Hence: a 15-degree tilt buys a 45-percent stress premium and a 36.6604323-degree neutral axis — the anisotropy factor at work, and the reason loads want principal planes.'],
    },
    { kind: 'heading', text: 'The design voice: what this seat buys' },
    { kind: 'para', text: 'Step back and the seat\u2019s three witnesses form one argument about WHERE and WHENCE loads may come. WS11 says the shear-flow system of an open section has exactly one no-twist line — the shear centre, priced by two roads that agree exactly — and that the point of a plain channel lives OUTSIDE the section, on the web\u2019s free side. WS12 says a load that misses that line pays a torsion bill the open section is poorly built to carry — 276.0146768 N·m buys 6.6923239 degrees of free twist — and that closing the loop buys the money back 238.0952381 times over. WS13 says even a well-seated load bends unsymmetrically the moment its plane leaves the principal axes, rotating the neutral axis 36.6604323 degrees against a 15-degree tilt. The common spine is the principal shear-flow machinery of seat 6.3 — the same q = VQ/I that priced fastener seams now prices load seats — and the design rule it all collapses into is Figure F6\u2019s four lines.' },
    { kind: 'figure', caption: 'Figure F6 — the design-rule card: compute e, seat the load line through the shear centre, restrain the twist when you cannot, or close the section for 238.0952381 × the torsional stiffness.', svg: somUF6() },
    { kind: 'para', text: 'Figure F6\u2019s four rules deserve one real-world pass each, because the shelf\u2019s honest census is about where the rule actually lives. Rule 1 is pure geometry — every catalogue channel has its e computable in one line, and the exam world prices that line directly (our variant channel\u2019s 20.7624929 mm in the exercises is the same computation with fresh numbers). Rule 2 is the bracket-and-cleat world: purlin cleats, crane-rail chairs and monorail trolleys that reach around the section to hang the load line on the shear centre; when the connection cannot reach, rule 3 takes over — antisag rods and bridging in purlin runs, diaphragms and end plates where members frame in, all of them converting free twist into restrained, shared-path response. Rule 4 is the fabricator\u2019s escape: a closing plate or a welded box turn the C into a tube at 238.0952381 × the torsional stiffness, which is why crane bridges and machine columns close out their sections. Real design walks the four rules in order and stops at the first that fits — the card\u2019s bottom line is the exam answer to every \u201cwhere must the load act\u201d question this shelf will ever set.' },
    { kind: 'para', text: 'The honest limits, named as the shelf always names them. The whole seat runs on thin-walled centerline theory: flows are uniform across t, so wide-thick flanges progressively under-report (seat 6.3\u2019s horizontal-cut variant remains the honest repair, and solid sections need the full elasticity machinery). The uniform-torsion θ = TL/(GJ) is the free-end upper bound — warping restraint only reduces it, and the flexural centre of a restrained end drifts from the shear centre as the restraint stiffens. Bredt\u2019s circuit needs a genuinely closed loop — a slit tube still leaks flow and still behaves open. And unsymmetric bending\u2019s superposition is exact only in linear elasticity about principal axes; biaxial bending with yield, and the shear-centre shift that large deflection brings, live outside this register. None of these caveats move the exam numbers; every one of them marks where the seat\u2019s guarantee ends, which is the culture this book ships.' },
    { kind: 'para', text: 'One habit closes the chapter the way the engine closed it: WRITE THE SIDES AND THE UNITS THROUGH THE LEDGER. The two corrections this seat\u2019s own ground needed before a word of prose existed — the shear-centre SIDE (opposite the flanges, so the gap is x̄ + e and not e − x̄) and Bredt\u2019s ENCLOSED area (not the material area) — were both sign-and-definition discipline, not arithmetic; a pinned ledger that quotes seven decimals catches them only if the DERIVATION is written out beside the numbers, and the engine\u2019s corrected WS12 block now carries both derivations in its comments. In the exam hall the same discipline is worth marks per minute: state which side of the web the shear centre sits on, state which area Bredt encloses, state that the load plane must contain a principal axis for σ = Mc/I to ride alone — three sentences that convert silent traps into scored reasoning, and the exact habits the next book\u2019s columns will inherit.' },
    { kind: 'table', caption: 'The seat 6.4 witness ledger (every number engine-pinned, pin_check_sm6.py 143 GREEN after the WS12 correction)', head: ['quantity', 'WS11 (shear centre)', 'WS12 (twist)', 'WS13 (unsymmetric)'], rows: [
      ['the witness', 'channel t 8, web 200, b 80, V 6 kN', 'the same channel, centroid-loaded', 'rectangle 120 × 200, M_z 12 tilted 15°'],
      ['the section constants', 'I 18140160.0 mm⁴; e/b 0.3528084', 'A 2880 mm²; x̄ 17.7777778 mm; J_open 61440.0 mm⁴', 'I_z 80.0e6 mm⁴; I_y 2.88e-5 m⁴; I_z/I_y 2.7777778'],
      ['the core read', 'F_f 846.7400508 N; couple 169.3480102 N·m; e 28.2246684 mm both roads', 'gap 46.0024461 mm; T 276.0146768 N·m; θ 0.1168031 rad = 6.6923239 deg', 'M_y 3.2153903 kN·m; corner σ 21.6987298 = 15.0 + 6.6987298 MPa; α 36.6604323 deg'],
      ['the closed/escape read', 'e < b bound; web τ root 2.6460627, mid 3.0595099 MPa', 'Bredt J_closed 14628571.4285714 mm⁴ = 238.0952381 ×; θ_closed 0.0281078 deg', 'NA swings toward the weak axis; deflection leaves the load plane'],
    ] },
    { kind: 'table', caption: 'The three instruments at a glance — what each extends, and the identity that runs it', head: ['instrument', 'extends', 'the identity', 'the trap it kills'], rows: [
      ['shear centre e', 'the 6.3 flow machinery → load seats', 'e = F_f·h/V = b²h²t/(4I) — exact', 'loading through the centroid or the web (the couple goes unbalanced)'],
      ['uniform torsion θ', 'the twist a wrong seat buys', 'θ = T·L/(G·J), J_open = Σℓ·t³/3 — t³ scaliness', 'assuming the open section can shrug off torque (6.6923239 deg says no)'],
      ['Bredt closed tube', 'the circuit that replaces the tree', 'J = 4·A_m²·t/s, A_m ENCLOSED — 238.0952381 × here', 'plugging the material area into A_m (the fictional 6 ×)'],
      ['unsymmetric α', 'σ = Mc/I beyond principal planes', 'tan α = (I_z/I_y)·tan θ — NA outruns the load', 'expecting the NA to tilt with the load (it tilts MORE, 36.6604323 vs 15)'],
    ] },
    { kind: 'exercises', title: 'Seat 6.4 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price the shear centre of the WS11 channel both roads — the formula road and the force road — and state which side of the web it sits on.',
          solution: ['Split: the formula road first (geometry only), then the force road, then the side.',
            'Take: e = b²h²t/(4I) = 80² × 200² × 8/(4 × 18140160) = 2.048e9/7.256064e7 = 28.2246684 mm.',
            'Take: the force road — F_f = V·t·b²·h/(4I) = 846.7400508 N; couple = F_f·h = 169.3480102 N·m; e = 169.3480102/6 = 28.2246684 mm.',
            'Check: the two roads agree to every digit — the algebraic identity, not a fluke.',
            'Hence: e = 28.2246684 mm, on the side OPPOSITE the flanges (outside the section, the web\u2019s free side) — e < b = 80 mm holds.'],
          answer: 'e = 28.2246684 mm both roads, on the web\u2019s free side; the identity is exact.' },
        { q: 'Verify the flange ledger at V = 6 kN: the flow shape, the per-flange force, and the couple.',
          solution: ['Split: Q(η), then q(η), then the integral, then the couple.',
            'Take: Q(η) = t·η·(h/2) = 800η mm³ — linear from zero at the tip.',
            'Take: F_f = ∫q dη = V·t·b²·h/(4I) = 6000 × 8 × 6400 × 200/(4 × 18140160) = 846.7400508 N per flange.',
            'Check: the two one-leg forces are anti-parallel — couple = F_f·h = 846.7400508 × 0.2 = 169.3480102 N·m.',
            'Hence: the couple the load seat must match is 169.3480102 N·m — the raw material of e.'],
          answer: 'F_f = 846.7400508 N per flange; couple 169.3480102 N·m; the flow triangle integrates to both.' },
        { q: 'The WS11 channel reports e/b = 0.3528084. Show the bound e < b holds for ANY plain channel and explain why it matters for brackets.',
          solution: ['Split: the formula road\u2019s shape decides it.',
            'Take: e = b²h²t/(4I) with I ≥ b·t·h²/2 (the two flange strips alone, ignoring the web\u2019s t·h³/12).',
            'Check: then e ≤ b²h²t/(4·b·t·h²/2) = b/2 < b — the bound is structural, not numerical; the web\u2019s I contribution only pushes e lower.',
            'Check: the WS11 read e/b = 0.3528084 sits comfortably under the b/2 = 0.5 ceiling.',
            'Hence: a bracket arm never needs to reach past the flange width to find the shear centre — e ≤ b/2 always, and here 28.2246684 mm of the available 80 mm.'],
          answer: 'e ≤ b/2 < b for every plain channel (here 0.3528084); bracket arms stay inside the flange width.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The WS12 channel is loaded through its centroid. Compute the gap and the torque, and name the two points the gap spans.',
          solution: ['Split: the two witness points first — their sides decide the gap.',
            'Take: x̄ = 2·(b·t)·(b/2)/A = 17.7777778 mm on the flange side; e = 28.2246684 mm on the free side.',
            'Take: opposite sides — gap = x̄ + e = 46.0024461 mm (the same-side slip x̄ − e would read 10.4468906 and price the torque 4.4 times too small).',
            'Take: T = V·gap = 6000 × 0.0460024462 = 276.0146768 N·m.',
            'Hence: a 276.0146768 N·m torque rides on every centroid hung load — the classic T = P(e + x̄) form.'],
          answer: 'gap = 46.0024461 mm (x̄ + e, opposite sides); T = 276.0146768 N·m through the centroid.' },
        { q: 'Run the twist ledger for the centroid-loaded WS12 channel: J_open, θ in radians and degrees over L = 2 m.',
          solution: ['Split: J from the strip sum, then θ from uniform torsion.',
            'Take: J_open = (h + 2b)·t³/3 = 360 × 512/3 = 61440.0 mm⁴ = 6.144e-8 m⁴.',
            'Take: θ = T·L/(G·J) = 276.0146768 × 2/(7.69230769e10 × 6.144e-8) = 552.0293544/4726.05766 = 0.1168031 rad.',
            'Check: in degrees, 0.1168031 × 180/π = 6.6923239 deg — visible, connection-popping twist.',
            'Hence: the open U twists 6.6923239 degrees free-ended; the honest upper bound (warping restraint only helps).'],
          answer: 'J_open = 61440.0 mm⁴; θ = 0.1168031 rad = 6.6923239 deg over 2 m.' },
        { q: 'A hanger must carry the 6 kN from a bolted web plate without twist. Design the bracket arm and verify the outcome.',
          solution: ['Split: the load line must pass through the shear centre; the arm\u2019s job is to put it there.',
            'Take: the SC sits e = 28.2246684 mm from the web centerline, on the FREE side — the arm extends from the web plate on that side, 28.2246684 mm from centerline to load point (e ≤ b/2 always, so the reach is modest).',
            'Take: through the SC the load is statically the flow system itself — V along the web line plus couple F_f·h exactly matched.',
            'Check: the same load through the web plate alone would leave the 169.3480102 N·m couple unbalanced — 6.6923239 deg of free twist over 2 m.',
            'Hence: a 28.2246684 mm free-side arm seats the load twist-free — bend only.'],
          answer: 'Arm reach e = 28.2246684 mm on the free side; the load line through the SC bends pure.',
          figures: [{ caption: 'The twist-free hang: the bracket arm reaches 28.2246684 mm to the web\u2019s free side, placing the load line on the shear centre (e < b bound marked).',
            svg: somUSvg(420, 230, 'The twist-free hang: a bracket arm extends from the channel web on its free side by 28.2246684 millimetres, placing the load line on the shear centre so the section bends without twisting', [
              somUChannel(120, 46, 150, 66),
              somUDot(100, 121, c604.teal, 5),
              somUTxt(100, 108, 'SC', 10.5, c604.teal, 'middle', '700'),
              somUArrow(100, 66, 100, 90, c604.teal, 2.4),
              somUTxt(100, 58, 'load', 10.5, c604.teal, 'middle', '700'),
              somULine(100, 121, 120, 121, c604.tealInk, 2.2),
              somULine(100, 115, 100, 127, c604.tealInk, 1.6),
              somULine(120, 115, 120, 127, c604.tealInk, 1.6),
              somUTxt(196, 62, 'arm reach e = 28.2246684 mm', 10.5, c604.ink, 'start', '700'),
              somUTxt(196, 84, 'load line through the SC:', 10.5, c604.mid, 'start'),
              somUTxt(196, 102, 'bend only — twist-free', 10.5, c604.teal, 'start', '700'),
              somUTxt(196, 124, 'e &lt; b = 80 mm bound', 10.5, c604.mid, 'start'),
              somUTxt(196, 146, 'through the web alone:', 10.5, c604.mid, 'start'),
              somUTxt(196, 164, '169.3480102 N·m unbalanced', 10.5, c604.red, 'start'),
            ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Close the WS12 channel\u2019s tips into a tube. Compute J_closed by Bredt, the stiffness ratio, and the twist the same torque buys.',
          solution: ['Split: the enclosed area first — Bredt needs the CIRCUIT\u2019s area, not the material\u2019s.',
            'Take: A_m = h·b = 200 × 80 = 16000 mm²; s = 2(h + b) = 560 mm.',
            'Take: J_closed = 4·A_m²·t/s = 4 × 16000² × 8/560 = 8.192e9/560 = 14628571.4285714 mm⁴.',
            'Check: the ratio — 14628571.4285714/61440.0 = 238.0952381 (the material-area slip would have read a fictional 6 ×).',
            'Check: θ_closed = 0.1168031/238.0952381 = 0.0004906 rad = 0.0281078 deg.',
            'Hence: closing the loop buys 238.0952381 × the torsional stiffness — 6.6923239 deg collapses to 0.0281078 deg.'],
          answer: 'J_closed = 14628571.4285714 mm⁴ = 238.0952381 × J_open; θ_closed = 0.0281078 deg.' },
        { q: 'The WS13 rectangle carries M_z = 12 kN·m with the load plane tilted 15°. Decompose the corner stress and read the neutral axis.',
          solution: ['Split: components first, then the superposed corner, then α.',
            'Take: M_y = M_z·tan(15°) = 12 × 0.2679492 = 3.2153903 kN·m.',
            'Take: σ_z = 12e3 × 0.1/8.0e-5 = 15.0 MPa; σ_y = 3215.3903 × 0.06/2.88e-5 = 6.6987298 MPa.',
            'Check: corner σ = 15.0 + 6.6987298 = 21.6987298 MPa — a 45-percent premium from 15 degrees.',
            'Check: α = atan((I_z/I_y)·tan15°) = atan(2.7777778 × 0.2679492) = 36.6604323 deg — the NA outruns the load plane.',
            'Hence: σ_corner = 21.6987298 MPa; the neutral axis swings 36.6604323 degrees toward the weak axis.'],
          answer: 'Corner σ = 21.6987298 MPa (15.0 + 6.6987298); α = 36.6604323 deg > the 15° tilt.',
          figures: [{ caption: 'The unsymmetric decomposition: the 15° load plane, the 36.6604323° neutral axis, and the corner stress split 15.0 + 6.6987298 MPa.',
            svg: somUSvg(340, 230, 'The WS13 decomposition sketch: the rectangle with its load plane dashed at 15 degrees, its neutral axis solid at 36.6604323 degrees, and the worst corner carrying 15.0 plus 6.6987298 megapascals', [
              somURect(46, 40, 64, 106, c604.panel, c604.ink, 2),
              somUDot(78, 93, c604.ink, 3.5),
              somULine(69, 40, 87, 146, c604.orange, 2, '6 4'),
              somULine(30, 176, 118, 33, c604.teal, 2.2),
              somUTxt(122, 34, 'NA 36.6604323°', 10.5, c604.teal, 'start', '700'),
              somUTxt(122, 52, 'load plane 15°', 10.5, c604.orange, 'start'),
              somUDot(110, 40, c604.red, 4),
              somUTxt(122, 92, 'σ_z = 15.0 MPa', 10.5, c604.ink, 'start'),
              somUTxt(122, 110, 'σ_y = 6.6987298 MPa', 10.5, c604.ink, 'start'),
              somUTxt(122, 128, 'corner 21.6987298 MPa', 10.5, c604.red, 'start', '700'),
              somUTxt(122, 156, 'I_z/I_y = 2.7777778', 10.5, c604.mid, 'start'),
            ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A lighter channel — uniform t 6, web centerline 160, flanges b 60 — carries V = 5 kN. Price its shear centre (both roads) and its flange force.',
          solution: ['Split: I for the new geometry, then e, then F_f.',
            'Take: I = t·h³/12 + 2·(b·t³/12 + b·t·(h/2)²) = 6·160³/12 + 2·(60·6³/12 + 60·6·80²) = 2048000 + 2·(1080 + 2304000) = 2048000 + 4610160 = 6658160.0 mm⁴.',
            'Take: e = b²h²t/(4I) = 60² × 160² × 6/(4 × 6658160.0) = 5.5296e8/2.663264e7 = 20.7624929 mm.',
            'Take: the force road — F_f = V·t·b²·h/(4I) = 5000 × 6 × 3600 × 160/(4 × 6658160.0) = 648.8279044 N; couple = F_f·h = 648.8279044 × 0.16 = 103.8124647 N·m; e = 103.8124647/5 = 20.7624929 mm — both roads agree, as the identity promises.',
            'Check: the bound — e/b = 20.7624929/60 = 0.3460415, comfortably under the b/2 ceiling; the lighter channel keeps its shear centre outside the material, exactly like its bigger sibling.',
            'Hence: e = 20.7624929 mm (formula = force road), F_f = 648.8279044 N, couple 103.8124647 N·m — smaller section, still e < b = 60 (e/b 0.3460415).'],
          answer: 'I = 6658160.0 mm⁴; e = 20.7624929 mm both roads; F_f = 648.8279044 N; couple 103.8124647 N·m.' },
        { q: 'The WS13 rectangle now carries M_z = 8 kN·m tilted 20°. Read the corner stress and the neutral-axis rotation.',
          solution: ['Split: components, then the corner, then α — the same ladder at a steeper tilt.',
            'Take: M_y = 8 × tan(20°) = 8 × 0.3639702 = 2.9117619 kN·m.',
            'Take: σ_z = 8e3 × 0.1/8.0e-5 = 10.0 MPa; σ_y = 2911.7619 × 0.06/2.88e-5 = 6.0661706 MPa.',
            'Check: corner σ = 10.0 + 6.0661706 = 16.0661706 MPa — the weak-axis term nearly matches the strong at 20 degrees.',
            'Check: α = atan(2.7777778 × 0.3639702) = atan(1.0110284) = 45.3142054 deg — past 45, the NA has crossed toward the weak side.',
            'Hence: σ_corner = 16.0661706 MPa; α = 45.3142054 deg — the anisotropy factor amplifying every extra degree of tilt.'],
          answer: 'M_y 2.9117619 kN·m; corner σ 16.0661706 MPa; α = 45.3142054 deg.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A design brief limits the free twist of the centroid-loaded WS12 channel to 0.5 deg over its 2 m span. Show the open section cannot comply, and price the two escapes.',
          solution: ['Split: the torque the brief allows, then the actual torque, then the escapes.',
            'Take: T_allow = θ·G·J/L = (0.5π/180) × 7.69230769e10 × 6.144e-8/2 = 0.0087266 × 4726.05766/2 = 20.6217364 N·m.',
            'Check: the brief buys only 20.6217364 N·m while the centroid seat demands 276.0146768 N·m — 13.3846477 × over; NO seat short of the shear centre fixes this (the SC seat is the one point with zero torque).',
            'Take: escape 1 — seat the load on the SC (bracket arm 28.2246684 mm): zero torque, brief met with margin to spare.',
            'Take: escape 2 — close the tips: θ_closed = 0.0281078 deg ≤ 0.5 deg, 17.8 × inside the brief, at the cost of the closing seam.',
            'Hence: the open channel fails the brief by 13.3846477 ×; the bracket seat or the closed tube meets it — priced, not assumed.'],
          answer: 'T_allow = 20.6217364 N·m vs 276.0146768 demanded (13.3846477 × over); the SC seat (zero torque) or the closed tube (0.0281078 deg) complies.' },
        { q: 'Why does the I-beam of seat 6.3 need no shear-centre correction while the channel does? Answer with the two-leg vs one-leg flow census and the pinned numbers.',
          solution: ['Split: count the flow legs on each flange, then the resultants, then the design read.',
            'Take: I-beam — each flange has TWO legs (left and right of the web); their flows run opposite along x, so each flange\u2019s net horizontal force is ZERO: no couple, the flow system is V along the symmetry axis alone.',
            'Take: channel — each flange has ONE leg; the resultants are 846.7400508 N each, anti-parallel: couple 169.3480102 N·m, shear centre displaced 28.2246684 mm.',
            'Check: the same τ = VQ/(It) engine, two geometries, two verdicts — the difference is pure topology (legs per flange), not magnitude.',
            'Hence: symmetric doubly-flanged sections hide their shear centre on the symmetry axis; one-leg sections (channels, angles, Zs) expose it outside the material — the census that decides which connections need arms.'],
          answer: 'Two legs cancel per flange (I-beam: no couple); one leg does not (channel: couple 169.3480102 N·m, e = 28.2246684 mm) — topology, not magnitude.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Research read: the WS12 θ = 6.6923239 deg is the uniform-torsion, free-end read. Argue how end warping restraint reshapes the answer, why the closed tube barely needs the argument, and when the pinned number is the honest one to quote.',
          solution: ['Split: what uniform torsion assumes, what restraint adds, what closure removes.',
            'Take: uniform torsion lets the flanges warp freely — each point drifts out of plane as the section spins; θ = TL/(GJ) is the whole stiffness story.',
            'Take: restrained ends forbid that drift, so bending of the flanges (a bimoment, in the non-uniform theory) joins the resistance near the ends — the real θ sits BELOW 6.6923239 deg, converging to it as the member lengthens (the restraint decays over a short boundary layer).',
            'Check: the closed tube\u2019s circulating Bredt flow needs no out-of-plane drift to carry torque — warping is nearly absent by construction, which is the second reason its 0.0281078 deg is robust, not just the 238.0952381 × J.',
            'Check: the honest quoting rule — long members, free or minimally restrained ends: quote TL/(GJ) (the upper bound, here the design case); short restrained members: quote it as a bound and say so.',
            'Hence: the pinned 6.6923239 deg is the honest design envelope for the free-ended open channel; restraint bends the curve down, closure removes the question.'],
          answer: 'Restraint adds bimoment stiffness below the uniform read (6.6923239 deg is the free-end upper bound); the closed tube warps nearly not at all, so 0.0281078 deg stands; quote TL/(GJ) for long free members, as a bound otherwise.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 6.4 check', items: [
      { q: 'The shear centre of a plain channel is the point where —',
        options: ['the centroidal axis crosses the web — loading there keeps plane sections plane', 'the section modulus peaks — the strongest fibre line of the bend', 'the web meets the flanges — the junction where the flows turn', 'the centroid sits — every stress resultant passes through the area balance point', 'a transverse load must act for the section to bend WITHOUT twisting — the line whose moment closes the shear-flow system, priced at e = F_f·h/V = b²h²t/(4I)'],
        answer: 4,
        explain: 'The shear centre is DEFINED by the no-twist condition: the external load must be statically equivalent to the internal flow system (V along the web line plus the flange couple), and exactly one line of action matches it — e = 28.2246684 mm from the web centerline on the OPPOSITE side from the flanges. The centroid (option 4) is the area balance, a different point entirely — loading through it leaves the couple unbalanced; the junction and the web line carry flows but not the moment closure; section modulus has nothing to do with load seats.' },
      { q: 'The WS11 channel reports e = 28.2246684 mm because —',
        options: ['it is twice the centroid offset 17.7777778 mm — the SC mirrors the centroid about the web', 'it scales the flange width 80 mm by the thickness ratio t/h = 8/200', 'the flange couple F_f·h = 169.3480102 N·m must balance V·e with V = 6 kN — and the geometry road b²h²t/(4I) lands on the same millimetre, the exact identity', 'the web root stress 2.6460627 MPa times the web length sets the offset', 'the Bredt enclosed area divided by the open perimeter fixes it'],
        answer: 2,
        explain: 'e = F_f·h/V = 169.3480102/6 = 28.2246684 mm is the force road — the couple the one-leg flange forces generate divided by the shear that must carry it. The formula road e = b²h²t/(4I) = 28.2246684 mm agrees EXACTLY because (V·t·b²·h/(4I))·h/V IS b²h²t/(4I) — algebra, not coincidence. Twice x̄ reads 35.56 (and the SC is not a mirror — it sits on the opposite side); the thickness-ratio scaling gives 3.2 mm; the web stress and the Bredt ratio belong to other instruments.' },
      { q: 'A 6 kN load applied through the CENTROID of the WS12 channel (instead of the shear centre) produces —',
        options: ['no twist — the centroid is the universal no-twist point', 'a torque of 169.3480102 N·m — the flange couple itself, independent of the seat', 'a torque of 62.6813435 N·m — the same-side gap (e − x̄) times V', 'a torque of 276.0146768 N·m — the full gap x̄ + e = 46.0024461 mm times V, because the shear centre and the centroid sit on OPPOSITE sides of the web', 'a twist of zero because the torque cancels against the bending moment'],
        answer: 3,
        explain: 'The centroid (17.7777778 mm, flange side) and the shear centre (28.2246684 mm, free side) are on OPPOSITE sides of the web, so the gap is the SUM 46.0024461 mm and T = 6000 × 0.0460024462 = 276.0146768 N·m — the classic T = P(e + x̄). The same-side slip (e − x̄ = 10.4468906, reading 62.6813435) underprices the torque 4.4 ×; the flange couple is the internal number the seat must match, not the unbalance; and torque and bending moment are independent loads — nothing cancels.' },
      { q: 'In WS13 the neutral axis rotates 36.6604323° while the load plane tilts only 15° because —',
        options: ['the NA always tilts exactly with the load plane — the extra digits are rounding', 'tan α = tan θ/(I_z/I_y) — the stiffer axis drags the NA back toward the load', 'the corner stress 21.6987298 MPa sets the rotation directly through c = 100 mm', 'tan α = (I_z/I_y)·tan θ with I_z/I_y = 2.7777778 — the NA rotates MORE than the load plane, swinging toward the weak axis', 'the NA never rotates in unsymmetric bending — only the stress magnitudes change'],
        answer: 3,
        explain: 'Setting σ = M_z·y/I_z + M_y·x/I_y = 0 defines the NA, and the algebra gives tan α = (I_z/I_y)·tan θ_z = 2.7777778 × 0.2679492 — the anisotropy factor AMPLIFIES the tilt, so α = 36.6604323 degrees: the NA swings toward the weak axis and the deflection leaves the load plane. The inverted form (option 2) would under-rotate; the corner stress is an outcome, not the definition; and the NA is exactly what rotates in unsymmetric bending — it is the set of σ = 0 points.' },
      { q: 'The honest design practice for carrying a load on an open C-channel without twist is —',
        options: ['apply the load through the shear centre — on the web\u2019s free side at e = b²h²t/(4I) from the web centerline — or restrain the twist with bridging and diaphragms, or close the section (238.0952381 × the torsional stiffness)', 'apply it at the centroid — the centroid is the universal no-twist point', 'double the flange thickness — the flange couple vanishes when t grows', 'apply it at the flange tips — the free ends carry no shear flow, hence no couple', 'any point on the section works — twist is second-order and the safety factor absorbs it'],
        answer: 0,
        explain: 'The four-rule card: seat the load line ON the shear centre (e = 28.2246684 mm, free side, a bracket\u2019s reach); when the connection cannot reach, restrain (antisag rods, bridging, diaphragms, end fixes — restraint trades free twist for shared-path stiffness); when neither fits, close the loop — Bredt\u2019s circuit at 238.0952381 × J, θ_closed 0.0281078 deg. The centroid is precisely the WRONG seat (276.0146768 N·m of torque); thicker flanges grow the couple F_f = V·t·b²h/(4I), not shrink it; the flange tips carry zero FLOW but the force gathers over the leg, couple intact; and six degrees of free twist is not a second-order effect any factor absorbs.' },
    ] },
  ],
}


export const chapter6: Chapter = {
  number: 6,
  slug: 'bending-stresses',
  title: 'Bending Stresses in Beams',
  summary:
    'Pure bending of a symmetric member; the flexure formula derived from the strain geometry; section modulus and design; bending of members of several materials; eccentric axial loading and unsymmetric bending; and the flexural-shear formula with shear flow, shear in common cross-sections and the shear centre concept priced.',
  status: 'complete',
  lessons: [lessonSom601, lessonSom602, lessonSom603, lessonSom604],
  plannedLessons: [],
}
