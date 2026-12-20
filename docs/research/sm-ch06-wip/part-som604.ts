import type { Block, Lesson } from '../../../src/data/library/types'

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
const somUChannel = (xw: number, yTop: number, hp: number, bw: number, stroke = c604.ink, w = 2.8): string[] =>
  [somULine(xw, yTop, xw, yTop + hp, stroke, w), somULine(xw, yTop, xw + bw, yTop, stroke, w), somULine(xw, yTop + hp, xw + bw, yTop + hp, stroke, w)]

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
  somUTxt(368, 196, 'unbalanced: torque V·(x̄ + e) = 276.0146768 N·m', 11, c604.red, 'start'),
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
  somUTxt(368, 334, 'zero net torque — the member bends without spinning', 11, c604.mid, 'start'),
  /* the e dimension on deck B */
  somULine(272, 306, 290, 306, c604.tealInk, 1.6),
  somULine(272, 300, 272, 312, c604.tealInk, 1.4),
  somULine(290, 300, 290, 312, c604.tealInk, 1.4),
])

/* F2 — the channel shear-flow anatomy: flange wedges, the couple, the web. */
const somUF2 = (): string => somUSvg(680, 340, 'Anatomy of the shear flow on the WS11 channel under a 6 kilonewton downward load: each flange flow grows linearly from zero at the free tip to its junction maximum, feeding the web flow, so each one-leg flange gathers a resultant force of 846.7400508 newton and the two anti-parallel forces form the 169.3480102 newton-metre couple', [
  somUTxt(340, 24, 'The channel shear-flow ledger: wedges on the flanges, a couple between them', 15, c604.ink, 'middle', '700'),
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
  somUTxt(412, 90, 'each flange gathers F_f = 846.7400508 N', 11.5, c604.ink, 'start', '700'),
  somUTxt(412, 112, 'the two one-leg forces are ANTI-PARALLEL', 11.5, c604.mid, 'start'),
  somUTxt(412, 134, 'couple C = F_f·h = 169.3480102 N·m', 11.5, c604.amber, 'start', '700'),
  somUTxt(412, 166, 'the web carries V along the web line', 11.5, c604.mid, 'start'),
  somUTxt(412, 188, 'internal system = V at the web + the couple', 11.5, c604.mid, 'start'),
  somUTxt(412, 220, 'statically the same as ONE force V', 11.5, c604.ink, 'start', '700'),
  somUTxt(412, 242, 'acting at e = C/V = 28.2246684 mm', 11.5, c604.teal, 'start', '700'),
  somUTxt(412, 264, 'on the side OPPOSITE the flanges', 11.5, c604.teal, 'start'),
  somUTxt(412, 296, 'tau web at the root 2.6460627 MPa,', 11, c604.mid, 'start'),
  somUTxt(412, 314, 'at midheight 3.0595099 MPa — the web does the carrying', 11, c604.mid, 'start'),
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
  somUTxt(490, 306, 'the agreement is exact ALGEBRA: F_f·h/V = (V·t·b²·h/(4I))·h/V', 11, c604.mid, 'middle'),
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
  somUTxt(498, 320, 'open-vs-closed: the flow can circulate once the loop closes', 11, c604.mid, 'middle'),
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
  somUTxt(470, 170, 'σ = M_z·y/I_z + M_y·x/I_y', 12, c604.ink, 'start', '700'),
  somUTxt(470, 192, 'M_y = M_z·tan15° = 3.2153903 kN·m', 11.5, c604.mid, 'start'),
  somUTxt(470, 214, 'I_y = h·b³/12 = 2.88e-5 m⁴', 11.5, c604.mid, 'start'),
  somUTxt(470, 236, 'α = atan((I_z/I_y)·tan15°)', 11.5, c604.ink, 'start', '700'),
  somUTxt(470, 258, 'I_z/I_y = 2.7777778 — the NA swings', 11.5, c604.mid, 'start'),
  somUTxt(470, 276, 'toward the WEAK axis, 2.78 × the tilt', 11.5, c604.mid, 'start'),
  somUTxt(470, 306, 'the member deflects off the load plane too', 11, c604.mid, 'start'),
])

/* F6 — the design-rule card. */
const somUF6 = (): string => somUSvg(680, 300, 'The design-rule card for open sections: compute the shear-centre offset, run the load line through it, restrain the twist when you cannot, or close the section for 238 times the torsional stiffness', [
  somUTxt(340, 26, 'The design rule: seat the load on the shear centre', 15, c604.ink, 'middle', '700'),
  somUBadge(40, 70, '1'),
  somUTxt(66, 66, 'compute e = b²h²t/(4I) — or e = F_f·h/V — from the centreline geometry', 12, c604.ink, 'start'),
  somUTxt(66, 84, 'for the WS11 channel: e = 28.2246684 mm, e &lt; b = 80 mm always', 11, c604.mid, 'start'),
  somUBadge(40, 130, '2'),
  somUTxt(66, 126, 'run the load line through the SC — on the web\u2019s FREE side, e from the web centerline', 12, c604.ink, 'start'),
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
            svg: somUSvg(340, 230, 'The twist-free hang: a bracket arm extends from the channel web on its free side by 28.2246684 millimetres, placing the load line on the shear centre so the section bends without twisting', [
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
