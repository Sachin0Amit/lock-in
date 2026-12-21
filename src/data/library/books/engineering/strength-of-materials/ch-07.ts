import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 7 "Transformation of Stress and Strain" —
 * COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 29 (2026-12-21) under the whole-chapter cadence, all
 * four seats as docs/research/sm-ch07-wip/part-som70{1,2,3,4}.ts. The
 * verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm7.py — 138/138 GREEN pre-prose, every witness
 * engine-computed at double precision) and the master plan
 * docs/research/sm-ch07-wip/SM_CH07_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch07-ground: Beer, Johnston, DeWolf & Mazurek 7e ch.7
 * 'Transformation of Stress and Strain' — the Mohr construction read LIVE in
 * the downloaded book PDF pp. 452-453 (Beer's plotting convention: X at
 * (sigma_x, -tau_xy) below the axis, rotate the same sense 2theta), Gere &
 * Goodno ch.7-8 arc (Cengage, live), NPTEL K. Ramesh lecs 6-9 + 13-14 (live),
 * GATE 2026 ME Section 2, and the library's own ch.1-6 registers (E 200 GPa,
 * nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa) — six
 * independent legs, two real books. THE AMENDMENT-16 SVG AUDIT:
 * scripts/sm7_svg_harness.ts over all 32 chapter figures (6 body + 2
 * solution per seat), ridden to ZERO on BOTH passes before this assembly
 * (the static round AND the agent-browser bbox pass via
 * audit-svg-overlaps.page.js — ENG RUN 30, 124 -> 0). THE SEATS: 7.1 'Mohr's
 * Circle for Plane Stress' (som701), 7.2 'Mohr's Circle for Plane Strain'
 * (som702), 7.3 'Strain Gauges and Rosettes' (som703), 7.4 'Thin Cylinders
 * Under Pressure' (som704). Every seat's counted words ride the
 * countLessonWords floors (>= 6,000 each; the assembler's job-2 census and
 * verify-sm-ch07.ts print the live per-seat counts and the chapter total).
 * Six-plus body figures + two solution figures per seat, all code-computed
 * SVG on the DLD slate, helper families somV/somW/somX/somY disjoint
 * (palettes c701..c704 value-identical), quiz keys probed FREE vs the LIVE
 * all-books census (7.1 [4,0,1,2,1], 7.2 [1,2,1,4,3], 7.3 [3,4,0,1,1],
 * 7.4 [2,3,4,4,0] — pairwise spreads 4/4/5/5/4/5; min spread vs the 21-key
 * som bank is 2, the recorded achievable optimum: 21 keys x 149 keys/ball >
 * 3125 covers the space at radius 3, so the >= 3-vs-bank law became
 * unsatisfiable and is recorded honestly; zero LIVE collisions, >= 4
 * distinct digits per key). THE ARC THE CHAPTER CARRIES: 7.1 turns ONE state
 * of stress (the WS1 beam point: sigma_x 3.0, tau_xy 0.315, sigma_y 0 at the
 * carried x = 1 m station, 40 mm below the NA of the WS2 rectangle) into a
 * CIRCLE — the equations road and the circle road return the same three
 * numbers at 15/30/45 deg (sigma_1 3.0327182, sigma_2 -0.0327182, theta_p
 * 5.9298896 deg CCW, the centre 1.5, R 1.5327182, drawn to scale at 78
 * px/MPa); 7.2 repeats the whole grammar in strain language (eps_x 15.0,
 * eps_y -4.5, gamma_xy 4.095 micro EXACTLY through the carried G, centre
 * 5.25, R_eps 9.9626681, eps_1 15.2126681, the gamma/2 halving trap, the
 * direction COINCIDENCE tan 2 theta = 0.21 both roads) and closes the Hooke
 * loop (principal strains HAND you sigma_1 3.0327182 / sigma_2 -0.0327182
 * again); 7.3 makes the language MEASURED (the gauge anatomy, the one-gauge
 * atom 11.898187, the 45 deg rosette 220/60/-40 resolved eps_1 223.4166406 /
 * theta_p -6.4973084, the 60 deg delta rosette 150/-30/-60 with the
 * invariant 3 eps_avg, the full voltages->eps->circle->Hooke->sigma pipeline
 * to sigma_1 46.2399227); 7.4 cashes the chapter in on the pressure vessel
 * (hoop 60 / axial 30 / radial ~ 0 — the already-principal state, the 2:1
 * ratio, in-plane shear 15 vs ABSOLUTE 30, the sphere at 30 uniform with the
 * point-circle, the swelling ledger delta_r 0.03825 vs 0.01575 mm,
 * volumetric 570 vs 315 micro).
 * STUDY-NEVER-REPRODUCE absolute.
 */


/* ==================== seat 7.1 (som701) ==================== */


// seat 7.1 (som701), ENG RUN 29, every number rides
// pin_check_sm7.py 138 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch07-ground (Beer 7e ch.7 'Transformation of Stress and Strain'
// read live pp. 440-461; Gere/Goodno convention carried; NPTEL IITK som),
// helper family somV (c701, f701), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somV — palette c701, font f701 (seat 7.1 only)
// ------------------------------------------------------------------
const c701 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f701 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somVSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somVTxt = (x: number, y: number, s: string, size = 13, color = c701.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f701}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somVLine = (x1: number, y1: number, x2: number, y2: number, color = c701.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somVRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somVCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somVDot = (x: number, y: number, color = c701.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somVPoly = (pts: [number, number][], color = c701.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somVArrow = (x1: number, y1: number, x2: number, y2: number, color = c701.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somVLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges light disc with dark digit r >= 10.5, pills width-computed generous
const somVBadge = (cx: number, cy: number, label: string): string =>
  somVCirc(cx, cy, 11, c701.panel, c701.ink, 1.5) + somVTxt(cx, cy + 3.5, label, 10.5, c701.ink, 'middle', '700')
const somVPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c701.panel}" stroke="${c701.ink}" stroke-width="1.5"/>` + somVTxt(cx, y + size + 4, s, size, c701.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somVF1..somVF6
// ------------------------------------------------------------------
const somVF1 = (): string => {
  const g: string[] = []
  const xa = 70, x1m = 163.3, xb = 256.7, xc = 443.3, xd = 630 // 6 m span: 93.33 px/m
  // deck A — the beam cut at x = 1 m
  g.push(somVTxt(350, 20, 'DECK A — THE CARRIED BEAM, CUT AT x = 1 m', 12, c701.ink))
  g.push(somVArrow(xb, 36, xb, 48, c701.red, 2.2), somVArrow(xc, 36, xc, 48, c701.red, 2.2))
  g.push(somVTxt(xb + 12, 42, '6 kN', 10.5, c701.red, 'start', '700'), somVTxt(xc + 12, 42, '6 kN', 10.5, c701.red, 'start', '700'))
  g.push(somVRect(xa, 48, xd - xa, 14, c701.panel, c701.ink))
  g.push(`<polygon points="${xa},62 ${xa - 9},78 ${xa + 9},78" fill="${c701.ink}"/>`, `<polygon points="${xd},62 ${xd - 9},78 ${xd + 9},78" fill="${c701.ink}"/>`)
  g.push(somVLine(xa - 14, 78, xd + 14, 78, c701.ink, 2.5))
  g.push(somVArrow(xa, 92, xa, 80, c701.green, 2.2), somVArrow(xd, 92, xd, 80, c701.green, 2.2))
  g.push(somVTxt(xa, 104, 'R_A = 6 kN', 10.5, c701.green, 'middle', '700'), somVTxt(xd, 104, 'R_B = 6 kN', 10.5, c701.green, 'middle', '700'))
  g.push(somVTxt((xa + xb) / 2 + 30, 100, '2 m', 10.5, c701.mid), somVTxt((xb + xc) / 2, 100, '2 m', 10.5, c701.mid), somVTxt((xc + xd) / 2, 100, '2 m', 10.5, c701.mid))
  g.push(somVLine(x1m, 32, x1m, 112, c701.amber, 2.2, '6 4'))
  g.push(somVDot(x1m, 55, c701.amber, 4.5))
  g.push(somVTxt(x1m + 6, 118, 'the point lives here — x = 1 m: V = 6 kN, M = 6 kN·m', 10.5, c701.amber, 'start', '700'))
  // deck B — section sketch + the stress element
  g.push(somVTxt(350, 140, 'DECK B — THE ELEMENT AT THE POINT, 40 mm BELOW THE NEUTRAL AXIS', 12, c701.ink))
  g.push(somVRect(60, 170, 90, 150, c701.white, c701.ink))
  g.push(somVLine(52, 245, 158, 245, c701.tealInk, 1.8, '6 4'))
  g.push(somVTxt(164, 249, 'NA', 10.5, c701.tealInk, 'start', '700'))
  g.push(somVDot(105, 275, c701.orange, 5))
  g.push(somVLine(105, 245, 105, 275, c701.amber, 1.4))
  g.push(somVTxt(96, 264, '40', 10, c701.amber, 'end', '700'))
  g.push(somVTxt(164, 279, 'tension side', 10, c701.orange, 'start', '700'))
  g.push(somVTxt(105, 164, 'WS2 rectangle — side view', 10.5, c701.mid))
  g.push(somVLine(240, 170, 240, 310, c701.sep, 1.5, '6 5'))
  // the element, square 340-430 x 180-270, standard complementary shear: right face up, top face right
  g.push(somVRect(340, 180, 90, 90, c701.white, c701.ink, 2))
  g.push(somVArrow(436, 225, 462, 225, c701.teal, 2.2), somVArrow(334, 225, 308, 225, c701.teal, 2.2))
  g.push(somVTxt(468, 229, 'σx = 3.0 MPa (tension)', 10.5, c701.teal, 'start', '700'))
  g.push(somVArrow(436, 242, 436, 208, c701.amber, 2.2), somVArrow(334, 208, 334, 242, c701.amber, 2.2))
  g.push(somVArrow(352, 174, 418, 174, c701.amber, 2.2), somVArrow(418, 276, 352, 276, c701.amber, 2.2))
  g.push(somVTxt(468, 182, 'τxy = 0.315 MPa', 10.5, c701.amber, 'start', '700'))
  g.push(somVTxt(385, 168, 'σy = 0', 10.5, c701.mid, 'middle', '700'))
  g.push(somVTxt(452, 296, 'plane stress: σz = τzx = τzy = 0', 10, c701.mid, 'start'))
  g.push(somVArrow(312, 292, 342, 292, c701.ink, 1.6), somVArrow(312, 292, 312, 264, c701.ink, 1.6))
  g.push(somVTxt(348, 296, 'x', 10.5, c701.ink, 'start', '700'), somVTxt(306, 262, 'y', 10.5, c701.ink, 'end', '700'))
  // deck C — the readings
  g.push(somVTxt(350, 330, 'DECK C — THE READINGS (THE WS1 STATE)', 11.5, c701.ink))
  g.push(somVPill(150, 364, 'σx = M·y/I = 3.0 MPa', 11))
  g.push(somVPill(400, 364, 'Q(40) = 120×60×70 = 5.04e-4 m³', 11))
  g.push(somVPill(200, 402, 'τxy = V·Q/(I·b) = 0.315 MPa', 11))
  g.push(somVPill(490, 402, 'σy = 0 — the free wall carries nothing', 11))
  return somVSvg(700, 430, 'The carried specimen staged in three decks: the beam cut at x = 1 m where V = 6 kN and M = 6 kN·m, the stress element at the point 40 mm below the neutral axis of the 120 by 200 rectangle carrying sigma_x = 3.0 MPa tension, tau_xy = 0.315 MPa and sigma_y = 0 under plane stress, and the readings sigma_x = M y over I, Q(40) = 120x60x70 = 5.04e-4 cubic metres, tau_xy = V Q over I b.', g)
}

const somVF2 = (): string => {
  const g: string[] = []
  const panels: [number, number, string, string, string, string, string][] = [
    [120, 15, 'θ = 15°', 'σx′ 2.9565381', 'σy′ 0.0434619', 'τx′y′ −0.4772020', 'sum 3.0'],
    [350, 30, 'θ = 30°', 'σx′ 2.5227980', 'σy′ 0.4772020', 'τx′y′ −1.1415381', 'sum 3.0'],
    [580, 45, 'θ = 45°', 'σx′ 1.8150000', 'σy′ 1.1850000', 'τx′y′ −1.5000000', 'sum 3.0'],
  ]
  for (const [cx, ang, title, l1, l2, l3, l4] of panels) {
    g.push(somVTxt(cx, 30, title, 12.5, c701.ink, 'middle', '700'))
    // original axes dashed, rotated axes solid
    g.push(somVLine(cx - 52, 118, cx + 52, 118, c701.sep, 1.4, '5 4'), somVLine(cx, 66, cx, 170, c701.sep, 1.4, '5 4'))
    g.push(`<g transform="rotate(${-ang} ${cx} 118)">` + somVLine(cx - 52, 118, cx + 52, 118, c701.teal, 2) + somVLine(cx, 66, cx, 170, c701.teal, 2) + somVRect(cx - 31, 87, 62, 62, c701.white, c701.ink, 2.2) + `</g>`)
    g.push(somVTxt(cx, 196, l1, 11, c701.teal, 'middle', '700'))
    g.push(somVTxt(cx, 214, l2, 11, c701.mid, 'middle', '700'))
    g.push(somVTxt(cx, 232, l3, 11, c701.amber, 'middle', '700'))
    g.push(somVTxt(cx, 252, l4, 10.5, c701.tealInk, 'middle', '700'))
  }
  g.push(somVPill(350, 292, 'the equations road and the circle road return the same three numbers at every angle', 11.5))
  return somVSvg(700, 330, 'The transformation-ladder triptych: the WS1 stress element redrawn on axes rotated 15, 30 and 45 degrees counterclockwise, each panel stamping the engine-pinned face readings sigma_x-prime, sigma_y-prime and tau_x-prime-y-prime with the constant sum 3.0 MPa.', g)
}

const somVF3 = (): string => {
  const g: string[] = []
  g.push(somVRect(80, 22, 540, 88, c701.white, c701.ink, 1.8, 8))
  g.push(somVTxt(200, 44, '1 — THE WEDGE (cut along x′)', 12.5, c701.ink, 'middle', '700'))
  g.push(somVTxt(200, 66, 'the oblique face ΔA tilts θ from the x-face;', 11.5, c701.mid))
  g.push(somVTxt(200, 86, 'its partners shrink to ΔA cosθ and ΔA sinθ', 11.5, c701.mid))
  g.push(somVPoly([[450, 94], [560, 94], [560, 30]], c701.teal, 2.2))
  g.push(somVTxt(495, 56, 'ΔA', 9.5, c701.amber, 'middle', '700'))
  g.push(somVTxt(566, 64, 'ΔA cosθ', 9.5, c701.mid, 'start'))
  g.push(somVTxt(505, 106, 'ΔA sinθ', 9.5, c701.mid, 'middle'))
  g.push(somVArrow(350, 112, 350, 130, c701.teal, 2.5), somVTxt(364, 124, 'equilibrium along x′ and y′ — two force sums', 10.5, c701.mid, 'start'))
  g.push(somVRect(80, 134, 540, 66, c701.white, c701.ink, 1.8, 8))
  g.push(somVTxt(350, 158, '2 — THE TWO FORCE SUMS', 12.5, c701.ink, 'middle', '700'))
  g.push(somVTxt(350, 182, 'ΣF along x′ = 0 delivers σx′; ΣF along y′ = 0 delivers τx′y′ — nothing but statics', 11.5, c701.mid))
  g.push(somVArrow(350, 206, 350, 224, c701.teal, 2.5), somVTxt(364, 218, 'the double-angle identities compress the algebra', 10.5, c701.mid, 'start'))
  g.push(somVRect(80, 228, 540, 112, c701.white, c701.ink, 1.8, 8))
  g.push(somVTxt(350, 252, '3 — THE THREE EQUATIONS (plane stress)', 12.5, c701.ink, 'middle', '700'))
  g.push(somVTxt(350, 278, 'σx′ = ½(σx + σy) + ½(σx − σy) cos 2θ + τxy sin 2θ', 11.5, c701.ink, 'middle', '700'))
  g.push(somVTxt(350, 298, 'σy′ = ½(σx + σy) − ½(σx − σy) cos 2θ − τxy sin 2θ', 11.5, c701.ink, 'middle', '700'))
  g.push(somVTxt(350, 318, 'τx′y′ = −½(σx − σy) sin 2θ + τxy cos 2θ', 11.5, c701.ink, 'middle', '700'))
  g.push(somVTxt(350, 334, 'add the pair: σx′ + σy′ = σx + σy — the invariant, angle-free', 10.5, c701.amber, 'middle', '700'))
  return somVSvg(700, 360, 'The equations road as an algebra map: the wedge cut along the tilted face with area Delta A and its partners Delta A cos theta and Delta A sin theta, the two equilibrium sums along the rotated axes, and the three transformation equations with the angle-free invariant sigma_x-prime plus sigma_y-prime equals sigma_x plus sigma_y.', g)
}

const somVF4 = (): string => {
  const g: string[] = []
  // to scale: sigma = 0 at px 320, 78 px per MPa, tau axis vertical, cy 210
  g.push(somVTxt(350, 22, "MOHR'S CIRCLE FOR THE WS1 STATE — DRAWN TO SCALE", 12.5, c701.ink, 'middle', '700'))
  g.push(somVLine(180, 210, 664, 210, c701.mid, 1.5), `<polygon points="668,210 660,206.5 660,213.5" fill="${c701.mid}"/>`)
  g.push(somVLine(320, 362, 320, 62, c701.mid, 1.5), `<polygon points="320,58 316.5,66 323.5,66" fill="${c701.mid}"/>`)
  g.push(somVTxt(185, 202, 'σ (MPa)', 11, c701.ink, 'start', '700'))
  g.push(somVTxt(328, 68, 'τ (MPa)', 11, c701.ink, 'start', '700'))
  g.push(`<circle cx="437" cy="210" r="119.55" fill="none" stroke="${c701.teal}" stroke-width="2.8"/>`)
  // radius C to X and the 2-theta arc
  g.push(somVLine(437, 210, 554, 234.57, c701.amber, 2.2))
  g.push(`<path d="M 554 234.57 A 119.55 119.55 0 0 0 556.55 210" fill="none" stroke="${c701.orange}" stroke-width="2.4"/>`)
  g.push(somVTxt(573, 218, '2θp', 10.5, c701.orange, 'start', '700'))
  // points
  g.push(somVDot(437, 210, c701.ink, 4.5), somVDot(554, 234.57, c701.teal, 4.5), somVDot(320, 185.43, c701.teal, 4.5))
  g.push(somVDot(556.55, 210, c701.orange, 5), somVDot(317.45, 210, c701.orange, 5))
  g.push(somVDot(437, 90.45, c701.red, 4.5), somVDot(437, 329.55, c701.red, 4.5))
  // labels
  g.push(somVTxt(430, 234, 'C (1.5, 0)', 11, c701.ink, 'end', '700'))
  g.push(somVTxt(488, 248, 'R = 1.5327182 MPa', 11, c701.amber, 'middle', '700'))
  g.push(somVTxt(560, 244, 'X (3.0, −0.315)', 11, c701.tealInk, 'start', '700'))
  g.push(somVTxt(312, 180, 'Y (0, +0.315)', 11, c701.tealInk, 'end', '700'))
  g.push(somVTxt(562, 202, 'A: σ1 = 3.0327182', 11, c701.orange, 'start', '700'))
  g.push(somVTxt(310, 228, 'B: σ2 = −0.0327182', 11, c701.orange, 'end', '700'))
  g.push(somVTxt(437, 82, 'D: τ max = +1.5327182 MPa', 11, c701.red, 'middle', '700'))
  g.push(somVTxt(437, 348, 'E: τ = −1.5327182 MPa', 11, c701.red, 'middle', '700'))
  g.push(somVPill(350, 392, 'θp = 5.9298896° CCW · 2θp = 11.8597791° · 2R = 3.0654363 MPa', 11))
  g.push(somVTxt(350, 420, '2θ on the circle = θ on the element, SAME sense — the rule that aims the circle at the answer', 11, c701.mid))
  return somVSvg(700, 430, "Mohr's circle for the WS1 state drawn to scale: sigma axis horizontal and tau axis vertical, the circle of centre C at 1.5 MPa and radius 1.5327182 MPa through X at (3.0, minus 0.315) and Y at (0, plus 0.315), principal points A at sigma_1 = 3.0327182 and B at sigma_2 = minus 0.0327182, max-shear points D and E at plus and minus 1.5327182, with the 2-theta_p arc at C and the same-sense rotation rule.", g)
}

const somVF5 = (): string => {
  const g: string[] = []
  g.push(somVTxt(190, 56, 'UNIAXIAL — σx 3.0 ALONE', 12, c701.ink, 'middle', '700'))
  g.push(somVTxt(480, 56, 'PURE SHEAR — τ 0.315 ALONE', 12, c701.ink, 'middle', '700'))
  // left panel: centre 1.5, R 1.5 at 40 px/MPa, sigma=0 at px 130, cy 190
  g.push(somVLine(60, 190, 320, 190, c701.mid, 1.4), somVLine(130, 110, 130, 262, c701.mid, 1.4, '4 4'))
  g.push(`<circle cx="190" cy="190" r="60" fill="none" stroke="${c701.teal}" stroke-width="2.6"/>`)
  g.push(somVDot(250, 190, c701.orange, 5), somVDot(130, 190, c701.orange, 5), somVDot(190, 130, c701.red, 4.5), somVDot(190, 250, c701.red, 4.5))
  g.push(somVTxt(256, 186, 'σ1 = 3.0', 11, c701.orange, 'start', '700'))
  g.push(somVTxt(124, 214, 'σ2 = 0', 11, c701.orange, 'end', '700'))
  g.push(somVTxt(190, 118, 'τmax = 1.5 at 45°', 11, c701.red, 'middle', '700'))
  g.push(somVTxt(190, 278, 'θp = 0 — the x-face IS principal', 10.5, c701.mid, 'middle'))
  g.push(somVTxt(190, 296, 'the circle passes through the origin — σ2 = 0', 10.5, c701.mid, 'middle'))
  // right panel: centre 0, R 0.315 at 150 px/MPa, sigma=0 at px 480, cy 190
  g.push(somVLine(360, 190, 660, 190, c701.mid, 1.4), somVLine(480, 110, 480, 262, c701.mid, 1.4, '4 4'))
  g.push(`<circle cx="480" cy="190" r="47.25" fill="none" stroke="${c701.teal}" stroke-width="2.6"/>`)
  g.push(somVDot(480, 237.25, c701.teal, 4.5), somVDot(480, 142.75, c701.teal, 4.5), somVDot(527.25, 190, c701.orange, 5), somVDot(432.75, 190, c701.orange, 5))
  g.push(somVTxt(480, 134, 'Y (0, +0.315)', 10.5, c701.tealInk, 'middle', '700'))
  g.push(somVTxt(480, 256, 'X (0, −0.315)', 10.5, c701.tealInk, 'middle', '700'))
  g.push(somVTxt(538, 186, 'σ1 = +0.315 at +45°', 10.5, c701.orange, 'start', '700'))
  g.push(somVTxt(421, 186, 'σ2 = −0.315', 10.5, c701.orange, 'end', '700'))
  g.push(somVTxt(480, 278, 'the 45° planes: why brittle torsion shafts break on a 45° helix', 10.5, c701.amber, 'middle', '700'))
  g.push(somVPill(350, 322, 'two limits, one grammar: R = (σ1 − σ2)/2 — 1.5 and 0.315 MPa', 11))
  return somVSvg(700, 340, 'The two limit circles side by side: the uniaxial circle of centre 1.5 and radius 1.5 passing through sigma_1 = 3.0 and sigma_2 = 0 with tau max 1.5 on the 45 degree planes, and the pure-shear circle centred on the origin of radius 0.315 with principal stresses plus and minus 0.315 on the 45 degree diagonal planes.', g)
}

const somVF6 = (): string => {
  const g: string[] = []
  // circle space: sigma = 0 at px 240, 55 px per MPa, cy 130
  g.push(somVTxt(190, 24, 'CIRCLE SPACE — FOUR DIAMETERS, ONE MIDPOINT', 12, c701.ink, 'middle', '700'))
  g.push(somVLine(150, 130, 450, 130, c701.mid, 1.3))
  g.push(`<circle cx="322.5" cy="130" r="84.3" fill="none" stroke="${c701.teal}" stroke-width="2.4"/>`)
  g.push(somVLine(322.5, 34, 322.5, 226, c701.amber, 1.6, '6 4'))
  g.push(somVTxt(322.5, 250, 'the vertical line σ = 1.5 — every pair splits evenly across it', 10.5, c701.amber, 'middle', '700'))
  // four diameters at theta 0/15/30/45
  const dia: [number, number, number, number, string][] = [
    [405.0, 147.3, 240.0, 112.7, '0°'], [402.6, 103.8, 242.4, 156.2, '15°'],
    [378.8, 67.2, 266.2, 192.8, '30°'], [339.8, 47.5, 305.2, 212.5, '45°'],
  ]
  for (const [px, py, qx, qy, tag] of dia) g.push(somVLine(322.5, 130, px, py, c701.mid, 1.3, '4 3') + somVLine(322.5, 130, qx, qy, c701.mid, 1.3, '4 3'))
  for (const [px, py, , , tag] of dia) {
    g.push(somVDot(px, py, c701.teal, 4))
    g.push(somVTxt(px + 8, py - 4, tag, 10.5, c701.tealInk, 'start', '700'))
  }
  g.push(somVDot(322.5, 130, c701.ink, 4.5), somVTxt(322.5, 122, 'C', 11, c701.ink, 'middle', '700'))
  // sum chips
  g.push(somVTxt(565, 46, 'THE SUM NEVER MOVES', 11.5, c701.ink, 'middle', '700'))
  const chips: [string, string][] = [
    ['θ 0°', '3.0 + 0.0 = 3.0'], ['θ 15°', '2.9565381 + 0.0434619 = 3.0'],
    ['θ 30°', '2.5227980 + 0.4772020 = 3.0'], ['θ 45°', '1.8150000 + 1.1850000 = 3.0'],
  ]
  chips.forEach(([th, s], i) => {
    const y = 70 + i * 44
    g.push(somVRect(445, y, 240, 34, c701.panel, c701.ink, 1.4, 6))
    g.push(somVTxt(465, y + 21, th, 11, c701.amber, 'start', '700'))
    g.push(somVTxt(515, y + 21, s, 11, c701.ink, 'start', '700'))
  })
  g.push(somVPill(350, 302, 'σx′ + σy′ = σx + σy = 3.0 MPa at EVERY angle — the invariant', 11.5))
  return somVSvg(700, 330, 'The invariance sweep: in circle space the four diameters at element angles 0, 15, 30 and 45 degrees all pivot on the centre C at 1.5 MPa on the vertical line sigma = 1.5, and the four chips stamp sigma_x-prime plus sigma_y-prime = 3.0 MPa at every angle.', g)
}

// ------------------------------------------------------------------
// two solution figures somVSol1, somVSol2
// ------------------------------------------------------------------
const somVSol1 = (): string => {
  const g: string[] = []
  g.push(somVTxt(230, 22, 'THE WS1 CIRCLE WITH THE LADDER SWEEP', 11.5, c701.ink, 'middle', '700'))
  g.push(somVLine(90, 165, 470, 165, c701.mid, 1.3), somVLine(150, 70, 150, 260, c701.mid, 1.3, '4 4'))
  g.push(`<circle cx="228" cy="165" r="79.7" fill="none" stroke="${c701.teal}" stroke-width="2.4"/>`)
  // sweep points theta 0/15/30/45
  const pts: [number, number, string, number, number][] = [[306.0, 181.4, '0°', 7, 12], [303.7, 140.2, '15°', 7, 12], [281.2, 105.6, '30°', 8, -9], [244.4, 87.0, '45°', 2.6, -9]]
  for (const [px, py, tag, dx, dy] of pts) {
    g.push(somVDot(px, py, c701.orange, 4.5))
    g.push(somVTxt(px + dx, py + dy, tag, 10.5, c701.orange, 'start', '700'))
  }
  g.push(somVDot(228, 165, c701.ink, 4), somVTxt(222, 190, 'C (1.5, 0)', 10.5, c701.ink, 'end', '700'))
  g.push(somVDot(307.7, 165, c701.red, 5), somVTxt(316, 172, 'A: σ1 = 3.0327182', 10.5, c701.red, 'start', '700'))
  g.push(somVDot(226.3, 165, c701.red, 5), somVTxt(140, 130, 'B: σ2 = −0.0327182', 10.5, c701.red, 'end', '700'))
  g.push(somVLine(146, 133, 220, 158, c701.sep, 1.2, '3 3'))
  g.push(somVLine(228, 165, 306, 181.4, c701.amber, 1.8))
  g.push(somVTxt(262, 186, 'R = 1.5327182', 10.5, c701.amber, 'middle', '700'))
  g.push(somVTxt(280, 292, '2θp = 11.8597791° → θp = 5.9298896° CCW — the sweep rides the circle', 10.5, c701.mid))
  g.push(somVTxt(280, 310, 'each stop is one (σx′, τx′y′) pair — the equations road lands on the same dots', 10.5, c701.mid))
  return somVSvg(560, 330, 'Solution diagram: the WS1 Mohr circle with the ladder sweep points at 0, 15, 30 and 45 degrees marked on it, centre C at 1.5 MPa, radius 1.5327182, principal points A and B, and the 2-theta_p rotation labelled.', g)
}

const somVSol2 = (): string => {
  const g: string[] = []
  // left: the plain element
  g.push(somVTxt(150, 22, 'THE STATE AS GIVEN', 11, c701.ink, 'middle', '700'))
  g.push(somVRect(100, 60, 100, 100, c701.white, c701.ink, 2))
  g.push(somVArrow(206, 110, 230, 110, c701.teal, 2), somVArrow(94, 110, 70, 110, c701.teal, 2))
  g.push(somVTxt(236, 114, 'σx 3.0', 10.5, c701.teal, 'start', '700'))
  g.push(somVTxt(150, 46, 'σy = 0', 10.5, c701.mid, 'middle'))
  g.push(somVArrow(206, 126, 206, 94, c701.amber, 2), somVArrow(94, 94, 94, 126, c701.amber, 2))
  g.push(somVArrow(118, 54, 182, 54, c701.amber, 2), somVArrow(182, 166, 118, 166, c701.amber, 2))
  g.push(somVTxt(240, 80, 'τxy 0.315', 10.5, c701.amber, 'start', '700'))
  g.push(somVTxt(150, 190, 'shear alive — not principal yet', 10.5, c701.mid, 'middle'))
  // right: principal directions marked
  g.push(somVTxt(410, 22, 'THE PRINCIPAL DIRECTIONS', 11, c701.ink, 'middle', '700'))
  g.push(somVRect(360, 60, 100, 100, c701.white, c701.ink, 2))
  g.push(somVLine(354, 110, 466, 110, c701.sep, 1.3, '4 4'), somVLine(410, 54, 410, 166, c701.sep, 1.3, '4 4'))
  g.push(`<g transform="rotate(-5.9298896 410 110)">` + somVLine(340, 110, 480, 110, c701.orange, 2.2) + somVLine(410, 40, 410, 172, c701.orange, 2.2) + `</g>`)
  g.push(`<path d="M 440 110 A 30 30 0 0 0 439.8 106.9" fill="none" stroke="${c701.amber}" stroke-width="1.8"/>`)
  g.push(somVTxt(446, 102, 'θp', 10, c701.amber, 'start', '700'))
  g.push(somVTxt(474, 92, 'σ1 3.0327182', 10.5, c701.orange, 'start', '700'))
  g.push(somVTxt(474, 124, 'σ2 −0.0327182', 10.5, c701.orange, 'start', '700'))
  g.push(somVTxt(405, 190, 'τ = 0 on the principal faces — θp = 5.9298896°', 10, c701.tealInk, 'middle', '700'))
  g.push(somVTxt(300, 226, '45° further on: the max-shear planes, σ′ = 1.5, τmax = 1.5327182', 10.5, c701.amber, 'middle', '700'))
  return somVSvg(560, 250, 'Solution diagram: the 2-D state element with sigma_x 3.0, sigma_y 0 and tau_xy 0.315 on the left, and on the right the same element with the principal axes dashed and rotated 5.9298896 degrees counterclockwise carrying sigma_1 and sigma_2 with zero shear.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonSom701: Lesson = {
  id: 'som-mohrs-circle-plane-stress',
  number: '7.1',
  title: "Mohr's Circle for Plane Stress",
  concepts: ['plane stress', 'stress transformation', "Mohr's circle", 'principal planes', 'principal stresses', 'maximum in-plane shear', 'stress invariants', 'the 2-theta rule'],
  objectives: [
    'Read the WS1 beam-point state (sigma_x 3.0, tau_xy 0.315, sigma_y 0) off the carried specimen',
    'Run the transformation equations and the circle road at 15/30/45 deg and watch them agree',
    'Construct Mohr\'s circle honestly: X below the axis, C, R, and the 2-theta same-sense rule',
    'Read the principal and max-shear limits, including the uniaxial and pure-shear degenerate circles',
  ],
  prerequisites: ['som-shear-centre'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'One Point of the Carried Beam, Two Roads' },
    { kind: 'para', text: 'The carried specimen evolves again. Chapter 6 bought the pure-bending plateau — V = 0, M = 12 kN·m on [2, 4] — and read the flexure ladder on the WS2 rectangle (120 wide × 200 deep, I_z = 80.0e6 mm⁴); but the plateau was a special station, the one place where the stress element carries a single normal component and nothing else. This lesson moves the surgery to x = 1 m, where V = 6 kN and M = 6 kN·m: shear and bending alive at the same station, the ordinary condition of every real beam. The witness is a point 40 mm BELOW the neutral axis — the tension side of the sagging rectangle — and there three components live on one element at once: sigma_x = M·y/I = 3.0 MPa of tension, tau_xy = V·Q/(I·b) = 0.315 MPa of shear, and sigma_y = 0, because the element\u2019s other faces are free wall. The chapter\u2019s whole job is one sentence about that triple: the same state of stress can be described from infinitely many rotated directions, every description must agree, and the agreement is not an accident — it is a CIRCLE.' },
    { kind: 'para', text: 'Two roads deliver the agreement, and this lesson walks both. The equations road cuts a little wedge of the element, writes two force sums, and compresses the trigonometry into the three transformation equations — algebra that hands you any rotated view on demand. The circle road, due to Otto Mohr (1835–1918), plots the same algebra as geometry: every rotated view becomes one point on a single circle drawn from the unrotated readings, and reading the circle replaces re-deriving the algebra. The claim of the chapter — and the claim you must be able to defend in an exam — is that the two roads are the same numbers read two ways. We prove it at the WS1 state by sweeping the element through 15, 30 and 45 degrees and watching both roads land on identical seven-decimal values.' },
    { kind: 'figure', caption: 'Figure F1 — The carried specimen cut at x = 1 m: V = 6 kN and M = 6 kN·m at the cut, the element 40 mm below the NA carrying sigma_x 3.0 / tau_xy 0.315 / sigma_y 0, and the readings deck', svg: somVF1() },
    { kind: 'para', text: 'Figure F1 stages the witness in three decks, and the decks must be read together. Deck A shows where the point lives: the four-point beam of chapters 5 and 6, cut at x = 1 m, where the register reads V = +6 kN and M = +6 kN·m — one metre into the span, before the plateau begins, with both internal actions fully alive. Deck B zooms to the element at the point 40 mm below the neutral axis: the section sketch on the left fixes the location (the NA runs through mid-height of the symmetric rectangle, so 40 mm below it is 40 mm into the tension zone), and the element on the right shows the three components with their honest signs — tension pulling outward on the x-faces at 3.0 MPa, the complementary shear pair at 0.315 MPa spinning the element, and nothing normal on the y-faces. Deck C prices each reading from the carried constants, and every number there is engine-pinned at the seven-decimal truth — quoted, never recomputed.' },
    { kind: 'example', title: 'Worked example — WS1: the beam-point state at x = 1 m, 40 mm below the NA', steps: [
      'The station: the carried four-point register at x = 1 m reads V = 6 kN and M = 6 kN·m (the moment ladder climbs 6x from the support); the witness point sits y = 40 mm below the NA of the WS2 rectangle.',
      'Normal stress: sigma_x = M·y/I = 6e6 × 0.040 / 8.0e-5 = 3.0 MPa — positive, tension, because the point is below the NA of a sagging beam.',
      'First moment beyond the cut: Q(40) = 120 × 60 × 70 = 504000 mm³ = 5.04e-4 m³ — the strip from the point to the bottom fibre, 60 mm tall, centroid 70 mm below the NA.',
      'Shear stress: tau_xy = V·Q/(I·b) = 6e3 × 5.04e-4 / (8.0e-5 × 0.12) = 0.315 MPa — the pinned reading, alive because V is alive.',
      'The third face: sigma_y = 0 — plane stress; nothing normal presses on the beam\u2019s side wall, and sigma_z, tau_zx, tau_zy vanish with it.',
      'State on one line: (sigma_x, sigma_y, tau_xy) = (3.0, 0, 0.315) MPa — the triple the entire chapter will transform, rotate and circle.',
    ], answer: 'The WS1 state is sigma_x = 3.0 MPa, sigma_y = 0, tau_xy = 0.315 MPa at the point 40 mm below the NA — Q(40) = 5.04e-4 m³, priced straight off the carried register.' },
    { kind: 'para', text: 'Keep one habit from the worked read: the three components are not three separate facts but one object, the state of stress at a point, and the element is only its bookkeeping device. Rotate the paper and the physics does not change — the components must redistribute so that the same physical condition is described on the new faces. That redistribution is exactly what the transformation equations compute and exactly what the circle displays. Before either road is built, notice what the state already promises: sigma_x 3.0 and sigma_y 0 average to 1.5 MPa, so whatever geometry the rotated views trace, its centre sits at 1.5 on the normal-stress axis. The circle is already announcing itself inside the triple.' },
    { kind: 'heading', text: 'The Transformation Equations, Earned from a Wedge' },
    { kind: 'para', text: 'The equations road begins with a cut, not a formula. Slice the element along an oblique face whose outward normal x′ makes an angle theta with the x direction, and keep the little triangular wedge that results. Its oblique face has area ΔA; the two original faces that close the triangle shrink to ΔA cos theta and ΔA sin theta, because each is the projection of the oblique face. On those three faces the known stresses act: sigma_x and tau_xy on the x-face, sigma_y on the y-face, and — the unknowns the wedge exists to find — sigma_x′ and tau_x′y′ on the oblique face itself. The wedge carries no body forces worth counting at this scale, so two equilibrium sums along and across x′ deliver the two unknowns. Nothing enters but statics and the geometry of the cut; that is the whole derivation, and Figure F3 maps it before any algebra arrives.' },
    { kind: 'figure', caption: 'Figure F3 — The equations road: the wedge with faces ΔA, ΔA cosθ, ΔA sinθ, the two force sums, and the three transformation equations with the angle-free invariant', svg: somVF3() },
    { kind: 'para', text: 'Read Figure F3 top to bottom, because its order is the logic. Box 1 is the geometry of the cut — three faces, one unknown orientation, and the two projected areas that make every force the product of a stress and a projected area. Box 2 is the physics: two force sums, along x′ and perpendicular to it, each a four-term equation because four stresses act on four faces. Box 3 is the bookkeeping: the double-angle identities cos²θ = ½(1 + cos 2θ), sin²θ = ½(1 − cos 2θ) and sin 2θ = 2 sin θ cos θ compress the squared terms, and the three equations emerge in their exam-standard form. The fourth line of Box 3 is the free gift: add the first two equations member to member and every theta-dependent term cancels, leaving sigma_x′ + sigma_y′ = sigma_x + sigma_y — the sum of the normal stresses on perpendicular faces is invariant under rotation. For the WS1 state that invariant reads 3.0 MPa at every angle, and it is the first hint that the rotated views live on a circle centred at 1.5 MPa.' },
    { kind: 'derivation', title: 'The Transformation Equations, Wedge by Wedge', statement: 'For a state of plane stress (sigma_x, sigma_y, tau_xy), the normal and shear stresses on faces whose normal is rotated by theta from x are the three transformation equations below, and their sum sigma_x-prime + sigma_y-prime is invariant.', steps: [
      { label: 'Cut the wedge', formula: '\\Delta A,\\ \\Delta A\\cos\\theta,\\ \\Delta A\\sin\\theta', explanation: 'Slice along the oblique face whose normal x′ tilts theta counterclockwise from x. The oblique face carries area ΔA and the unknowns; the two closing faces are its projections, ΔA cos theta on the x-face and ΔA sin theta on the y-face, so every known stress acts on a projected area.' },
      { label: 'Equilibrium along x-prime', formula: '\\sigma_{x^\\prime}\\,\\Delta A = \\sigma_x\\,\\Delta A\\cos\\theta\\cos\\theta + \\sigma_y\\,\\Delta A\\sin\\theta\\sin\\theta + 2\\,\\tau_{xy}\\,\\Delta A\\cos\\theta\\sin\\theta', explanation: 'Sum the forces along the oblique normal: sigma_x contributes twice its projection (normal then shear partner), sigma_y once, tau_xy twice. Dividing by ΔA and applying sin 2θ = 2 sin θ cos θ leaves the first transformation equation.' },
      { label: 'The double-angle identities', formula: '\\cos^2\\theta = \\tfrac{1}{2}(1+\\cos 2\\theta), \\quad \\sin^2\\theta = \\tfrac{1}{2}(1-\\cos 2\\theta)', explanation: 'These two, plus sin 2θ = 2 sin θ cos θ, are the only trigonometry the derivation borrows. They exist precisely to convert squared projections into first-power functions of 2θ — the compression that makes the circle visible.' },
      { label: 'The normal equation', formula: '\\sigma_{x^\\prime} = \\tfrac{\\sigma_x+\\sigma_y}{2} + \\tfrac{\\sigma_x-\\sigma_y}{2}\\cos 2\\theta + \\tau_{xy}\\sin 2\\theta', explanation: 'The average (sigma_x + sigma_y)/2 is the angle-free pedestal; the two angle terms are a radius vector swinging around that pedestal. Read this form with the circle in mind and Section 4 will feel inevitable.' },
      { label: 'The partner equations', formula: '\\tau_{x^\\prime y^\\prime} = -\\tfrac{\\sigma_x-\\sigma_y}{2}\\sin 2\\theta + \\tau_{xy}\\cos 2\\theta; \\qquad \\sigma_{y^\\prime} = \\tfrac{\\sigma_x+\\sigma_y}{2} - \\tfrac{\\sigma_x-\\sigma_y}{2}\\cos 2\\theta - \\tau_{xy}\\sin 2\\theta', explanation: 'The shear sum along the oblique face gives tau_x′y′. The sigma_y′ equation follows by replacing theta with theta + 90° — the y′ face is the x′ face a quarter turn on — which flips both angle terms in sign. Adding the pair kills every angle term at once.' },
    ], result: 'The three transformation equations, with the invariant $\\sigma_{x^\\prime} + \\sigma_{y^\\prime} = \\sigma_x + \\sigma_y$ riding along free — for the WS1 state, 3.0 MPa at every angle.' },
    { kind: 'formula', name: 'Transformation equations (plane stress)', latex: '\\sigma_{x^\\prime} = \\dfrac{\\sigma_x+\\sigma_y}{2} + \\dfrac{\\sigma_x-\\sigma_y}{2}\\cos 2\\theta + \\tau_{xy}\\sin 2\\theta, \\quad \\sigma_{y^\\prime} = \\dfrac{\\sigma_x+\\sigma_y}{2} - \\dfrac{\\sigma_x-\\sigma_y}{2}\\cos 2\\theta - \\tau_{xy}\\sin 2\\theta, \\quad \\tau_{x^\\prime y^\\prime} = -\\dfrac{\\sigma_x-\\sigma_y}{2}\\sin 2\\theta + \\tau_{xy}\\cos 2\\theta', note: 'at the WS1 state (3.0, 0, 0.315): theta 15 deg reads 2.9565381 / 0.0434619 / −0.4772020; 30 deg reads 2.5227980 / 0.4772020 / −1.1415381; 45 deg reads 1.8150000 / 1.1850000 / −1.5000000.' },
    { kind: 'para', text: 'Two habits make the equations road safe. First, theta is the angle from x to x′, positive counterclockwise, and 2θ — not θ — is what the trigonometry eats: a 15-degree rotation of the element is a 30-degree step in the equations, a fact the circle will make visible rather than mysterious. Second, the minus signs are load-bearing. The sigma_y′ equation subtracts both angle terms because its face is a quarter turn around, and the tau_x′y′ equation subtracts its sine term because the shear changes sign when the face normal rotates through the first quadrant. Students who "clean up" those minus signs produce symmetric-looking equations that disagree with the circle by entire terms — the honest sign convention is the one the engine pins, and the caution box later in this lesson lists exactly which signs carry which convention.' },
    { kind: 'heading', text: 'The Ladder: Three Angles, Two Roads' },
    { kind: 'para', text: 'Now watch the state at work. The WS2 witness is the SAME WS1 state — (3.0, 0, 0.315) MPa, nothing else changed — with the element redrawn on axes rotated 15, 30 and 45 degrees counterclockwise. Each angle gets read twice, once by the equations road (substitute into the three equations) and once by the circle road (walk the circle the angle-step the rule prescribes), and the census of this lesson is that the two roads return identical seven-decimal values at every stop. The ladder is worth building angle by angle because it converts the transformation from a formula you believe into a table you have checked. Figure F2 shows the three rotated elements with their pinned face readings; the worked example below walks the 15-degree stop in full, both roads, one number at a time.' },
    { kind: 'figure', caption: 'Figure F2 — The transformation-ladder triptych: the WS1 element redrawn at 15, 30 and 45 deg, each panel stamping the pinned sigma_x-prime, sigma_y-prime, tau_x-prime-y-prime readings', svg: somVF2() },
    { kind: 'example', title: 'Worked example — WS2: the ladder at 15 degrees, both roads', steps: [
      'Equations road, normal pair: sigma_x′ = 1.5 + 1.5·cos 30° + 0.315·sin 30° = 1.5 + 1.2990381 + 0.1575 = 2.9565381 MPa.',
      'Partner: sigma_y′ = 3.0 − 2.9565381 = 0.0434619 MPa — or by the second equation, 1.5 − 1.2990381 − 0.1575, the same to the last digit.',
      'Shear: tau_x′y′ = −1.5·sin 30° + 0.315·cos 30° = −0.75 + 0.2727980 = −0.4772020 MPa — the minus sign is the equation\u2019s own, not a verdict.',
      'Circle road: X sits 2θp = 11.8597791° below the axis at C, so a 15° CCW rotation of the element walks the circle point 2 × 15 = 30° CCW from CX, to the angle −11.8597791° + 30° = 18.1402209°.',
      'Read the point: sigma_x′ = 1.5 + R·cos 18.1402209° = 1.5 + 1.5327182 × 0.9503375 = 2.9565381 MPa, and −tau_x′y′ = R·sin 18.1402209° = 0.4772020, so tau_x′y′ = −0.4772020 MPa.',
      'Invariance check: 2.9565381 + 0.0434619 = 3.0 MPa exactly — the sum never moved.',
    ], answer: 'At 15 deg both roads return sigma_x′ = 2.9565381, sigma_y′ = 0.0434619, tau_x′y′ = −0.4772020 MPa — identical to the last decimal; the two roads are one road.' },
    { kind: 'para', text: 'The other two rungs ride the same machinery, and the table below is the census. At 30 degrees the equations return 2.5227980 / 0.4772020 / −1.1415381 MPa; the circle road walks to −11.8597791° + 60° = 48.1402209° and reads 1.5 + 1.5327182·cos 48.1402209° = 2.5227980 — the same digits again. At 45 degrees the pair lands at 1.8150000 / 1.1850000 / −1.5000000 MPa, and the shear reading −1.5 is no coincidence: at theta = 45° the equations collapse to tau_x′y′ = −(sigma_x − sigma_y)/2, the half-difference, because the circle point has walked to the top of the circle where the ordinate is the full radius. Notice what has happened to the shear along the way: it started at 0.315 and has grown to 1.5 — nearly five times larger — purely by changing the direction of view. The maximum in-plane shear of this state is not 0.315; it is R = 1.5327182 MPa, and no exam question about this beam point is safe until that sentence is believed.' },
    { kind: 'table', caption: 'The WS2 transformation ladder — three angles, both roads, one census', head: ['θ', 'σx′ (MPa)', 'σy′ (MPa)', 'τx′y′ (MPa)', 'σx′ + σy′', 'circle road (angle of the point at C)'], rows: [
      ['0°', '3.0', '0.0', '0.315', '3.0', '−11.8597791° — X itself, below the axis'],
      ['15°', '2.9565381', '0.0434619', '−0.4772020', '3.0', '18.1402209°: 1.5 + R cos 18.14° = 2.9565381'],
      ['30°', '2.5227980', '0.4772020', '−1.1415381', '3.0', '48.1402209°: 1.5 + R cos 48.14° = 2.5227980'],
      ['45°', '1.8150000', '1.1850000', '−1.5000000', '3.0', '78.1402209°: at D, the full radius — τ = −1.5'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'The three sign books that decide the circle', text: 'Every exam fumble in this chapter is one of three sign conventions wearing a disguise, so pin all three now. Book one, the ELEMENT: tau_xy is positive when the shear arrow on the +x face points +y (up) — the standard Beer and Gere drawing — and the complementary arrows (right face up, top face right) complete the pattern; the WS1 element in Figure F1 is drawn exactly that way, tau_xy = +0.315. Book two, the CIRCLE: the plotting rule sends X to (sigma_x, −tau_xy) and Y to (sigma_y, +tau_xy), so a POSITIVE tau_xy always plots X below the axis and Y above — the pinned WS1 plot, X = (3.0, −0.315) below. The face-by-face memory rule behind it: a face whose shearing stress tends to rotate the element CLOCKWISE plots above the sigma axis, counterclockwise below — check it on the WS1 element, where the x-face arrow tilts the element counterclockwise (the counter is below, X sits below) and the y-face arrow tilts it clockwise (the clock is above, Y sits above). Book three, the DOUBLING: theta on the element is 2θ on the circle, SAME sense — 15° CCW on the element is 30° CCW on the circle, always. And a note of honesty: the beam\u2019s own V-bookkeeping (which side of which cut) can place the physical shear arrow opposite to the element book; the engine pins the element book — tau_xy = +0.315 with X below — and this lesson never leaves it. Mix any two books and the circle still draws, but every angle it reports answers a question nobody asked.' },
    { kind: 'heading', text: "Mohr's Circle, Constructed Honestly" },
    { kind: 'para', text: 'The circle is not a mnemonic attached to the equations; it is the equations, rearranged. Take the first and third transformation equations, transpose the average (sigma_x + sigma_y)/2 out of the normal equation, square both equations, and add: the cross terms cancel because the angle vector\u2019s two components are cos 2θ and sin 2θ, whose squares sum to one. What survives is the equation of a circle in the (sigma′, tau′) plane — centre (sigma_avg, 0), radius R = sqrt(((sigma_x − sigma_y)/2)² + tau_xy²). Every rotated view of the state is a point on that circle, and the unrotated state is a point on it too, which is the fact that makes the whole graphic computable: from the one known point you can draw the entire circle without ever substituting an angle.' },
    { kind: 'derivation', title: 'Why the Points Lie on a Circle — and What the Circle Reads', statement: 'Eliminating theta from the first and third transformation equations yields (sigma_x-prime − sigma_avg)² + tau_x-prime-y-prime² = R², a circle of centre sigma_avg = (sigma_x + sigma_y)/2 and radius R = sqrt(((sigma_x − sigma_y)/2)² + tau_xy²); the principal stresses are sigma_avg ± R on planes found from tan 2 theta_p = 2 tau_xy/(sigma_x − sigma_y).', steps: [
      { label: 'Transpose and square', formula: '\\left(\\sigma_{x^\\prime} - \\tfrac{\\sigma_x+\\sigma_y}{2}\\right)^2 = \\left(\\tfrac{\\sigma_x-\\sigma_y}{2}\\cos 2\\theta + \\tau_{xy}\\sin 2\\theta\\right)^2', explanation: 'The pedestal term moves to the left; the two angle terms remain as components of one vector of length to be found. Squaring introduces the cross term that the shear equation will cancel.' },
      { label: 'Square the shear equation', formula: '\\tau_{x^\\prime y^\\prime}^2 = \\left(-\\tfrac{\\sigma_x-\\sigma_y}{2}\\sin 2\\theta + \\tau_{xy}\\cos 2\\theta\\right)^2', explanation: 'The same two quantities appear again with the sine and cosine roles exchanged and a minus sign on the sine term — the exact rotation-of-components pattern whose cross terms will die on addition.' },
      { label: 'Add — the cross terms cancel', formula: '\\left(\\sigma_{x^\\prime}-\\sigma_{ave}\\right)^2 + \\tau_{x^\\prime y^\\prime}^2 = \\left(\\tfrac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2 = R^2', explanation: 'The cross terms are ±(sigma_x − sigma_y)·tau_xy·sin 2θ cos 2θ and kill each other; cos² + sin² = 1 finishes the job. The left side is the squared distance from (sigma_x′, tau_x′y′) to (sigma_avg, 0) — constant for every theta. That is a circle.' },
      { label: 'The principal reads', formula: '\\tan 2\\theta_p = \\dfrac{2\\tau_{xy}}{\\sigma_x - \\sigma_y}, \\qquad \\sigma_{1,2} = \\sigma_{ave} \\pm R', explanation: 'The circle meets the tau = 0 axis at two points, the extreme normal stresses; they occur where dsigma_x′/dtheta = 0, which is exactly the tangent condition above. On the principal planes the shear vanishes — that is what meeting the axis means.' },
      { label: 'The max-shear reads', formula: '\\theta_s = \\theta_p + 45^\\circ, \\qquad \\tau_{\\max} = R, \\qquad \\sigma^\\prime = \\sigma_{ave}', explanation: 'The shear extremes sit a quarter circle away from the principal points: 90° on the circle is 45° on the element. There the normal stress is the average sigma′ = sigma_avg — the shear planes are never shear alone.' },
    ], result: 'A circle of centre $\\sigma_{ave} = 1.5$ MPa and radius $R = 1.5327182$ MPa for the WS1 state; the principal stresses 3.0327182 and −0.0327182 MPa at theta_p = 5.9298896°, the max in-plane shear 1.5327182 MPa at theta_s = 50.9298896° with sigma-prime 1.5 MPa.' },
    { kind: 'para', text: 'Construction now, honestly, by the plotting rule Beer gives in Section 7.4 and the engine pins numerically. Plot the x-face point X at (sigma_x, −tau_xy) — for the WS1 state that is X = (3.0, −0.315), BELOW the axis, because the rule flips the sign of the shear ordinate; plot the y-face point Y at (sigma_y, +tau_xy) = (0, +0.315), above the axis. Join X and Y: the segment crosses the sigma axis at C = ((sigma_x + sigma_y)/2, 0) = (1.5, 0), and the circle centred there through X and Y has radius R = sqrt(((sigma_x − sigma_y)/2)² + tau_xy²) = sqrt(1.5² + 0.315²) = 1.5327182 MPa, hence diameter 2R = 3.0654363 MPa. The derivation above is the proof that this graphic is legitimate and not a trick: the circle\u2019s centre is the algebra\u2019s invariant pedestal and its radius is exactly the algebra\u2019s R, so every point (sigma_x′, −tau_x′y′) the equations can generate already lives on it. Every downstream read — principal stresses, principal directions, max shear — is now geometry on one drawing, and the five-step recipe below is the exam-speed version.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Plot X at (sigma_x, −tau_xy) = (3.0, −0.315) and Y at (sigma_y, +tau_xy) = (0, +0.315) — the pinned convention, X below.',
      '(ii) Join XY; its intersection with the sigma axis is the centre C = (1.5, 0) — the average, angle-free forever.',
      '(iii) Draw the circle through X and Y about C; its radius is R = 1.5327182 MPa, its diameter 3.0654363 MPa.',
      '(iv) Mark A and B where the circle crosses the axis: sigma_1 = 3.0327182 and sigma_2 = −0.0327182 MPa — the principal stresses, shear zero there.',
      '(v) The angle from CX to CA, halved, is theta_p: 2θp = 11.8597791°, so theta_p = 5.9298896° counterclockwise — same sense as the rotation that aims the element at the principal plane.',
    ] },
    { kind: 'figure', caption: 'Figure F4 — Mohr\u2019s circle for the WS1 state, drawn to scale: C (1.5, 0), R = 1.5327182 MPa, X (3.0, −0.315), Y (0, +0.315), A and B the principal reads, D and E the max-shear reads, the 2θp arc at C', svg: somVF4() },
    { kind: 'para', text: 'Figure F4 is the lesson\u2019s centrepiece and it is drawn to scale — 78 pixels per MPa, every coordinate computed from the pinned numbers, nothing exaggerated. Read it with a ruler\u2019s eye. The circle\u2019s centre sits at 1.5 MPa on the axis, and the X point hangs 0.315 below it at 3.0: the tiny tilt of the diameter XY is the entire shear content of the state, and the circle it sweeps is far taller than it is wide because R (1.5327182) dwarfs tau_xy (0.315). The principal points A and B hug the ends of the horizontal diameter: A at 3.0327182, barely beyond the raw sigma_x reading of 3.0, and B at −0.0327182, barely compressive — a nearly-uniaxial state, which is why this point\u2019s circle looks like the uniaxial circle of Figure F5 with a small shear-powered inflation. The 2θp arc at C is small too — 11.8597791° — but it is the angle that aims everything: halved, it tilts the principal axis 5.9298896° counterclockwise from x, and continued another 90° on the circle it reaches D, the top of the circle, where the shear read is the full radius.' },
    { kind: 'example', title: 'Worked example — WS4: the circle read end to end', steps: [
      'Construct: X = (3.0, −0.315), Y = (0, +0.315); the segment XY crosses the axis at C = (1.5, 0); radius R = sqrt(1.5² + 0.315²) = 1.5327182 MPa; diameter 2R = 3.0654363 MPa.',
      'Principal stresses: sigma_1 = C + R = 3.0327182 MPa and sigma_2 = C − R = −0.0327182 MPa — tension-dominant, barely biaxial.',
      'Principal direction: tan 2θp = 2(0.315)/(3.0 − 0) = 0.21, so 2θp = 11.8597791° and theta_p = 5.9298896° counterclockwise — the same sense the circle\u2019s CX-to-CA rotation runs.',
      'Max in-plane shear: theta_s = theta_p + 45° = 50.9298896°; there tau = R = 1.5327182 MPa and the companion normal is sigma′ = sigma_avg = 1.5 MPa on both shear planes.',
      'Yield margin: the design reads the EXTREME normal, not the raw bending value: sigma_y − sigma_1 = 250 − 3.0327182 = 246.9672818 MPa — the circle\u2019s correction to sigma_x is only 0.0327182 MPa, but the margin is quoted from the principal read.',
      'Two-road oath: every number in this list also falls out of the equations at theta = 5.9298896° and 50.9298896° — the circle never disagrees with the algebra it was built from.',
    ], answer: 'C (1.5, 0), R = 1.5327182 MPa; sigma_1 = 3.0327182 at theta_p = 5.9298896° CCW, sigma_2 = −0.0327182; tau_max = 1.5327182 at theta_s = 50.9298896° with sigma′ = 1.5 MPa; margin to yield 246.9672818 MPa.' },
    { kind: 'formula', name: 'Circle centre and radius', latex: '\\sigma_{ave} = \\dfrac{\\sigma_x+\\sigma_y}{2}, \\qquad R = \\sqrt{\\left(\\dfrac{\\sigma_x-\\sigma_y}{2}\\right)^{\\!2} + \\tau_{xy}^{\\,2}}', note: 'for the WS1 state: sigma_avg = 1.5 MPa and R = sqrt(1.5² + 0.315²) = 1.5327182 MPa — the centre is the invariant half-sum, the radius the half-difference and shear combined.' },
    { kind: 'formula', name: 'Principal stresses and the max-shear pair', latex: '\\tan 2\\theta_p = \\dfrac{2\\tau_{xy}}{\\sigma_x-\\sigma_y}, \\quad \\sigma_{1,2} = \\sigma_{ave} \\pm R, \\quad \\theta_s = \\theta_p + 45^\\circ, \\quad \\tau_{\\max} = R, \\quad \\sigma^\\prime = \\sigma_{ave}', note: 'WS1 numbers: tan 2θp = 0.21, 2θp = 11.8597791°, theta_p = 5.9298896°; sigma_1,2 = 3.0327182 / −0.0327182 MPa; theta_s = 50.9298896°, tau_max = 1.5327182 MPa, sigma′ = 1.5 MPa.' },
    { kind: 'heading', text: 'The Limits: Uniaxial and Pure Shear' },
    { kind: 'para', text: 'Every method earns its keep on the degenerate cases, and the carried registers supply two beauties. Strip the shear partner from the WS1 state — set tau_xy = 0 and keep sigma_x = 3.0 acting alone — and you have the uniaxial limit: the state a beam point feels under pure bending, where V = 0 kills tau_xy = V·Q/(I·b) at the root. Give the normal partner the same treatment — sigma_x = 0 with tau_xy = 0.315 alone — and you have the pure-shear limit: the torsion state of chapter 4, where a shaft element carries nothing but shear. Both are not merely special cases of the circle; they are the two boundaries every other plane-stress circle lives between, and each teaches a sentence exams love to probe. Figure F5 draws them side by side, each to its own honest scale.' },
    { kind: 'figure', caption: 'Figure F5 — The two limit circles: uniaxial (centre 1.5, R 1.5 — through 3.0 and 0, tangent story at the origin) and pure shear (centre 0, R 0.315 — the diagonal-plane principals ±0.315)', svg: somVF5() },
    { kind: 'example', title: 'Worked example — WS3: the uniaxial and pure-shear limits', steps: [
      'Uniaxial state: sigma_x = 3.0, sigma_y = 0, tau_xy = 0 — the pure-bending condition (V = 0), as on the plateau where the shear partner vanishes.',
      'Its circle: centre sigma_avg = 1.5 MPa, radius R = sqrt(1.5² + 0²) = 1.5 MPa — the circle passes through sigma_1 = 3.0 and sigma_2 = 0, touching the origin.',
      'Its reads: theta_p = 0 — the x-face IS a principal face, no rotation needed; tau_max = R = 1.5 MPa at theta_s = 45°, with sigma′ = 1.5 MPa on the shear planes.',
      'Pure-shear state: tau_xy = 0.315 alone, sigma_x = sigma_y = 0 — the torsion carryover; its circle is centred on the origin with R = 0.315 MPa.',
      'Its reads: X and Y sit at (0, −0.315) and (0, +0.315) — the circle cuts the sigma axis at sigma_1 = +0.315 and sigma_2 = −0.315, a tension-compression pair of EQUAL magnitude.',
      'The directions: 90° on the circle from XY is 45° on the element, so the principals sit at +45° and −45° — tension on one diagonal, compression on the other.',
    ], answer: 'Uniaxial: circle centre 1.5, R 1.5, sigma_1 = 3.0, sigma_2 = 0, theta_p = 0, tau_max = 1.5 at 45° with sigma′ = 1.5. Pure shear: centre 0, R 0.315, sigma_1 = +0.315 at +45°, sigma_2 = −0.315 at −45°.' },
    { kind: 'para', text: 'The pure-shear read is the chapter\u2019s first engineer-worth-its-salary result, because it explains a fracture pattern you can see in any scrapyard. A brittle material — grey cast iron, chalk, a dry spaghetti stick — is far weaker in tension than in shear, and torsion loads every element of a shaft in pure shear. But the circle says pure shear is not the worst normal stress the material feels: rotate 45 degrees and the same state carries sigma_1 = +0.315 of pure TENSION on one diagonal plane. The brittle shaft therefore cracks along that 45-degree helix, perpendicular to the tension it cannot survive — the spiral you can draw on a failed chalk stick with your thumbnail runs at exactly the angle the circle predicted. Chapter 4 built the torsion formula; this circle explains why torsion specimens break the way they do, and the two chapters now tell one story.' },
    { kind: 'table', caption: 'The three circles of seat 7.1 — the full state and its two limits', head: ['Witness', 'State (MPa)', 'Centre, R (MPa)', 'σ1, σ2 (MPa)', 'θp', 'τmax (plane)'], rows: [
      ['WS1 full state', 'σx 3.0, σy 0, τxy 0.315', '1.5, 1.5327182', '3.0327182, −0.0327182', '5.9298896°', '1.5327182 at 50.9298896°'],
      ['Uniaxial limit', 'σx 3.0 alone (V = 0)', '1.5, 1.5', '3.0, 0', '0°', '1.5 at 45°, σ′ = 1.5'],
      ['Pure-shear limit', 'τxy 0.315 alone', '0, 0.315', '+0.315, −0.315', '+45° and −45°', '0.315 on the original faces'],
    ] },
    { kind: 'heading', text: 'The Invariant and the Two-Road Promise' },
    { kind: 'para', text: 'One number refuses to move, and Figure F6 is built around it. Sweep the element through any angle you like — 0, 15, 30, 45, or anywhere else — and add the two normal readings: sigma_x′ + sigma_y′ = 3.0 MPa at every stop, because the average (sigma_x′ + sigma_y′)/2 = sigma_avg = 1.5 MPa is the circle\u2019s centre and the centre does not rotate. In circle space the statement has a picture: every diameter through the moving point X′ passes through C, so the pair (sigma_x′, sigma_y′) always splits evenly across the vertical line sigma = 1.5 — one reading a step right of centre, its partner exactly the same step left. The four chips in the figure stamp the sum at the four ladder angles, and the sweep below the equation verifies it in the seventh decimal; an invariant that holds at four angles is a theorem, and it holds at every angle because it holds at the centre.' },
    { kind: 'figure', caption: 'Figure F6 — The invariance sweep: four diameters at 0/15/30/45 deg all pivoting on C, the vertical line σ = 1.5 splitting every pair, and the sum σx′ + σy′ = 3.0 stamped at each angle', svg: somVF6() },
    { kind: 'para', text: 'The invariant is more than a curiosity; it is the transformation\u2019s quality control. Whatever road you take — equations, circle, or a measured rosette two lessons from now — the pair of normal readings must sum to 3.0 MPa, and any computation that returns a different sum has made an arithmetic error you can catch without redoing it. The same discipline scales up: the sum and the radius together (sigma_avg and R) are the two invariants of the plane-stress transformation, the two numbers that fully identify the circle and hence the state. Two lessons from now the identical grammar reappears in strain language — gamma/2 riding where tau sat — and the rosettes of lesson 7.3 will resolve a state from three gauge readings precisely because invariants pin what the gauges must reproduce.' },
    { kind: 'terms', items: [
      { term: 'Plane stress', def: 'The state in which one family of faces carries nothing: sigma_z = tau_zx = tau_zy = 0, leaving the triple (sigma_x, sigma_y, tau_xy) to describe everything — the WS1 element at a free wall, and the reason a 2-D circle suffices.' },
      { term: 'State of stress at a point', def: 'The full collection of normal and shear components on ALL planes through a point, represented by one element; rotating the element changes the description, never the physics, which is what the transformation equations enforce.' },
      { term: 'Transformation equations', def: 'The three relations giving sigma_x-prime, sigma_y-prime and tau_x-prime-y-prime on faces rotated by theta — earned from the equilibrium of a wedge, eating 2θ in every trigonometric term, and summing to the invariant.' },
      { term: "Mohr's circle", def: 'The circle in the (sigma, tau) plane on which every rotated view of the state lies: centre (sigma_avg, 0), radius R, plotted from X = (sigma_x, −tau_xy) and Y = (sigma_y, +tau_xy) with rotations doubled and same-sense.' },
      { term: 'Principal planes', def: 'The two planes on which the shear stress vanishes; their normals sit at theta_p = 5.9298896° and theta_p + 90° for the WS1 state, found from tan 2 theta_p = 2 tau_xy/(sigma_x − sigma_y).' },
      { term: 'Principal stresses', def: 'The normal stresses on the principal planes, sigma_avg ± R — the extreme normal readings the state can show: 3.0327182 and −0.0327182 MPa at the WS1 point, quoted for margins because they are the extremes.' },
      { term: 'Maximum in-plane shearing stress', def: 'The largest shear any in-plane rotation can show, equal to the radius R — 1.5327182 MPa at the WS1 point on planes 45° from the principals, always accompanied by the normal sigma′ = sigma_avg = 1.5 MPa.' },
      { term: 'Stress invariant', def: 'A combination of components that rotation cannot change: the normal-stress sum sigma_x + sigma_y = 3.0 MPa here (hence sigma_avg = 1.5), and with R the pair (sigma_avg, R) that fully identifies the circle and the state.' },
    ] },
    { kind: 'heading', text: 'Where the Circle Goes Next' },
    { kind: 'para', text: 'The grammar built here is the chapter\u2019s engine, and the remaining seats refuel it three ways. Lesson 7.2 runs the identical equations in strain language — eps_x-prime, eps_y-prime, gamma_x-prime-y-prime/2 — with gamma/2 riding exactly where tau sat, so the strain circle of the SAME WS1 beam point has centre 5.25 microstrain and radius 9.9626681 microstrain, and its principal directions coincide with the stress directions found here; closing the loop, Hooke converts the strain principals back to the stress principals 3.0327182 and −0.0327182 MPa — the same numbers, two alphabets. Lesson 7.3 makes the language measured: strain gauges read directions, and 45-degree and 60-degree rosettes resolve a full state from three readings because the invariants pin what the gauges must satisfy. Lesson 7.4 cashes everything in on the pressure vessel, whose wall state (hoop, axial, radial ≈ 0) is already principal — a circle you can draw before you compute. And the method scales to real beam points without ceremony: the carried I-beam\u2019s web-flange junction at the plateau moment reads sigma_x = 42.4612787 MPa with tau_xy = 3.4017274 MPa, and its circle — centre 21.2306394, radius 21.5014371 — lands sigma_1 = 42.7320765 MPa at theta_p = 4.5514865°; the exercises below take you there.' },
    { kind: 'para', text: 'Sit with the picture one last minute before the exercises. One triple of numbers — (3.0, 0, 0.315) MPa — became a circle whose every point is a legitimate description of the same physics, whose horizontal diameter ends are the worst normals the point will ever feel, and whose top and bottom are the worst shears; the equations and the graphic read those numbers two ways and never disagree. That is the whole chapter in one image, and the exercises now ask you to walk it: substitutions first, inversions next, the two-road cross-checks after, then the judgments and the carried registers, closing with the derivation essay that rebuilds the circle from a wedge and a force sum.' },
    { kind: 'exercises', title: 'Seat 7.1 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Build the WS1 state from the carried register: at x = 1 m (V = 6 kN, M = 6 kN·m), 40 mm below the NA of the WS2 rectangle (b 120, h 200, I_z = 8.0e-5 m⁴), compute sigma_x, Q(40) and tau_xy, and state sigma_y with its reason.', solution: [
          'Normal stress: sigma_x = M·y/I = 6e6 × 0.040 / 8.0e-5 = 3.0 MPa — tension, because the point is below the NA of a sagging beam.',
          'First moment: Q(40) = 120 × 60 × 70 = 504000 mm³ = 5.04e-4 m³ — the strip from the point down to the bottom fibre, centroid 70 mm below the NA.',
          'Shear stress: tau_xy = V·Q/(I·b) = 6e3 × 5.04e-4 / (8.0e-5 × 0.12) = 0.315 MPa — alive because V is alive.',
          'Third face: sigma_y = 0 — the beam wall is a free surface, and plane stress takes sigma_z, tau_zx, tau_zy with it.',
          'Check the deck: Figure F1\u2019s bottom deck stamps exactly these three readings — the substitution re-derived the staged state.',
        ], answer: 'sigma_x = 3.0 MPa (tension), Q(40) = 5.04e-4 m³, tau_xy = 0.315 MPa, sigma_y = 0 — the WS1 triple (3.0, 0, 0.315) MPa.' },
        { q: 'From the WS1 triple alone, compute the centre and radius of its Mohr circle, and quote the diameter the principal stresses will span.', solution: [
          'Centre: sigma_avg = (sigma_x + sigma_y)/2 = (3.0 + 0)/2 = 1.5 MPa — on the sigma axis, angle-free forever.',
          'Radius: R = sqrt(((sigma_x − sigma_y)/2)² + tau_xy²) = sqrt(1.5² + 0.315²) = sqrt(2.25 + 0.099225) = sqrt(2.349225) = 1.5327182 MPa.',
          'Diameter: 2R = 3.0654363 MPa — the span sigma_1 − sigma_2 the circle\u2019s horizontal diameter will cover.',
          'Sanity read: the radius exceeds the half-difference 1.5 by the shear\u2019s vector contribution — tau_xy inflates the circle beyond the uniaxial radius.',
        ], answer: 'C (1.5, 0), R = 1.5327182 MPa, diameter 2R = 3.0654363 MPa.' },
        { q: 'Read the ladder at 45 degrees by the equations road: compute sigma_x′, sigma_y′ and tau_x′y′ for the WS1 state, and verify the invariant on your own numbers.', solution: [
          'Normal: sigma_x′ = 1.5 + 1.5·cos 90° + 0.315·sin 90° = 1.5 + 0 + 0.315 = 1.8150000 MPa — cos 90° kills the difference term.',
          'Partner: sigma_y′ = 3.0 − 1.8150000 = 1.1850000 MPa — or by the second equation, 1.5 − 0 − 0.315, the same digits.',
          'Shear: tau_x′y′ = −1.5·sin 90° + 0.315·cos 90° = −1.5 − 0 = −1.5000000 MPa — at 45° the shear reads the full half-difference.',
          'Invariant: 1.8150000 + 1.1850000 = 3.0 MPa — the sum never moved, as promised.',
          'Circle read: the point has walked 90° on the circle to the TOP, where the ordinate is R = 1.5 and the abscissa is the centre 1.5 — matching the equations.',
        ], answer: 'At 45 deg: sigma_x′ = 1.8150000, sigma_y′ = 1.1850000, tau_x′y′ = −1.5000000 MPa; the sum is 3.0 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'One-step inversion: a rotated view of the WS1 state reads sigma_x′ = 2.9565381, sigma_y′ = 0.0434619, tau_x′y′ = −0.4772020 MPa. Find the rotation theta that produced it, by the circle road. (Solution figure attached.)', figures: [{ caption: 'The WS1 circle with the ladder sweep — the unknown stop sits between X and the 30° point, and the angle at C identifies it.', svg: somVSol1() }], solution: [
          'Legitimacy first: 2.9565381 + 0.0434619 = 3.0 MPa — the pair sums to the invariant, so this stop genuinely lies on the WS1 circle.',
          'Plot the stop: (sigma_x′, −tau_x′y′) = (2.9565381, +0.4772020) — ABOVE the axis, because tau_x′y′ came out negative.',
          'Its angle at C: atan2(0.4772020, 2.9565381 − 1.5) = atan2(0.4772020, 1.4565381) = 18.1402209°.',
          'Subtract X\u2019s angle: X sits at −11.8597791° at C, so the sweep is 18.1402209° − (−11.8597791°) = 30° on the circle.',
          'Halve it: theta = 30°/2 = 15°, counterclockwise — the solution figure shows the stop riding the sweep exactly where the ladder pinned it.',
        ], answer: 'theta = 15° counterclockwise — the circle road inverts the transformation by one angle subtraction and one halving.' },
        { q: 'One-step inversion, the principal angle: for the WS1 state compute theta_p from tan 2 theta_p = 0.21, and determine WHICH rotated face carries sigma_1. (Solution figure attached.)', figures: [{ caption: 'The 2-D state element with its principal directions marked — the x′ axis tilted 5.9298896° CCW carries sigma_1 with zero shear.', svg: somVSol2() }], solution: [
          'Solve: tan 2 theta_p = 2(0.315)/(3.0 − 0) = 0.21, so 2 theta_p = 11.8597791° and theta_p = 5.9298896°, counterclockwise from x.',
          'Which face: substitute into the normal equation — sigma_x′ at 5.9298896° = 1.5 + 1.5·cos 11.8597791° + 0.315·sin 11.8597791° = 3.0327182 MPa = sigma_1.',
          'So the face tilted 5.9298896° CCW from the x-face carries the TENSION extreme; its partner at theta_p + 90° carries sigma_2 = −0.0327182 MPa.',
          'Both principal faces carry zero shear — that is the definition, and the circle shows it as the points where the circle meets the axis.',
          'Circle check: walking CCW from CX, CA reaches the axis at the LARGER root — A = sigma_1 — so the CCW-tilted face is the tension face, as the substitution confirmed.',
        ], answer: 'theta_p = 5.9298896° CCW; the face tilted 5.9298896° from x carries sigma_1 = 3.0327182 MPa, its partner sigma_2 = −0.0327182 MPa, both shear-free.' },
        { q: 'One-step inversion, the shear planes: find theta_s for the WS1 state, the shear stress there, and the normal stress that accompanies it on those planes.', solution: [
          'Angle: theta_s = theta_p + 45° = 5.9298896° + 45° = 50.9298896° — a quarter circle beyond the principal points.',
          'Shear there: tau = R = 1.5327182 MPa — the full radius, the largest any in-plane rotation can show.',
          'Companion normal: sigma′ = sigma_avg = 1.5 MPa on BOTH shear faces — shear planes are never shear alone.',
          'Signs: the pair comes in ± — the opposite plane at 140.9298896° carries tau = −1.5327182 MPa with the same 1.5 normal.',
          'Ladder tie-in: at 45° the sweep already read tau_x′y′ = −1.5; another 5.9298896° of element rotation climbs to the top of the circle where the read is the full R.',
        ], answer: 'theta_s = 50.9298896°; tau_max = 1.5327182 MPa with sigma′ = 1.5 MPa on both max-shear planes.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The two-road cross-check at 30 degrees: read sigma_x′, sigma_y′ and tau_x′y′ for the WS1 state by the equations road AND by the circle road, and state the verdict.', solution: [
          'Equations road: sigma_x′ = 1.5 + 1.5·cos 60° + 0.315·sin 60° = 1.5 + 0.75 + 0.2727980 = 2.5227980 MPa.',
          'Partners: sigma_y′ = 3.0 − 2.5227980 = 0.4772020 MPa; tau_x′y′ = −1.5·sin 60° + 0.315·cos 60° = −1.2990381 + 0.1575 = −1.1415381 MPa.',
          'Circle road: the point walks to −11.8597791° + 60° = 48.1402209° at C; sigma_x′ = 1.5 + 1.5327182·cos 48.1402209° = 2.5227980 MPa.',
          'Circle shear: −tau_x′y′ = 1.5327182·sin 48.1402209° = 1.1415381, so tau_x′y′ = −1.1415381 MPa — and sigma_y′ = 3.0 − 2.5227980 = 0.4772020 MPa by the invariant.',
          'Verdict: identical to the last decimal on all three components; the sum 2.5227980 + 0.4772020 = 3.0 MPa seals it — two roads, one physics.',
        ], answer: 'At 30 deg both roads return 2.5227980 / 0.4772020 / −1.1415381 MPa, sum 3.0 MPa — the two-road agreement, exact.' },
        { q: 'The uniaxial chain: strip tau_xy from the WS1 state and rebuild the circle, then read theta_p, sigma_1, sigma_2, tau_max and sigma′ — and explain why the radius halved relative to the span.', solution: [
          'Strip the shear: V = 0 kills tau_xy = V·Q/(I·b) at the source, leaving sigma_x = 3.0 alone — the pure-bending condition of the plateau register.',
          'Rebuild: centre (3.0 + 0)/2 = 1.5 MPa; radius sqrt(1.5² + 0²) = 1.5 MPa — the shear\u2019s vector contribution is gone, so the circle halves relative to the 3.0654363 span of the full state.',
          'Normals: sigma_1 = 1.5 + 1.5 = 3.0 MPa and sigma_2 = 1.5 − 1.5 = 0 — the circle passes through the origin.',
          'Directions: theta_p = 0 — the x-face is already principal; tau_max = 1.5 MPa at theta_s = 45° with sigma′ = 1.5 MPa.',
          'The moral: a state with ZERO applied shear still shears its 45° planes at half the normal extreme — shear is a property of the direction of view, not an ingredient the loading must list.',
        ], answer: 'Uniaxial circle: centre 1.5, R 1.5 MPa; sigma_1 = 3.0, sigma_2 = 0, theta_p = 0; tau_max = 1.5 MPa at 45° with sigma′ = 1.5 MPa.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Margin audit at the WS1 point: quote the yield margin from the PRINCIPAL read, quantify how much the circle added to the raw bending value, and judge when that correction matters and when it does not.', solution: [
          'The extreme normal is sigma_1 = 3.0327182 MPa — the principal read, not the raw bending value sigma_x = 3.0.',
          'The circle added sigma_1 − sigma_x = 0.0327182 MPa — the shear\u2019s inflation of the normal extreme, tiny here because tau_xy = 0.315 is small against the half-difference 1.5.',
          'Margin: sigma_y − sigma_1 = 250 − 3.0327182 = 246.9672818 MPa — the engine-pinned figure, quoted from the extreme the circle guarantees.',
          'Judgment here: sigma_1 is about 1.2% of the 250 MPa yield — at this margin the 0.0327182 correction sits far below any drawing tolerance, so it does not change the verdict.',
          'When it matters: wherever tau_xy is comparable to the half-difference — the I-beam junction of L5 moves sigma_1 by 0.27 MPa on a 42 MPa reading — thin margins demand the sigma_1 habit, not the sigma_x shortcut.',
        ], answer: 'Margin 246.9672818 MPa from sigma_1 = 3.0327182 MPa; the circle\u2019s correction is 0.0327182 MPa — negligible at 1.2% of yield here, decisive wherever shear rivals the half-difference.' },
        { q: 'Ductile-criterion judgment: for the WS1 point compare tau_max with the carried tau_y = 144.3376 MPa and sigma_1 with sigma_y = 250 MPa, state which number a ductile-yield check watches, and justify why the in-plane max shear is the ABSOLUTE max here.', solution: [
          'Shear read: tau_max in-plane = R = 1.5327182 MPa against tau_y = 144.3376 MPa — about 1.1% of the shear yield.',
          'Normal read: sigma_1 = 3.0327182 MPa against sigma_y = 250 MPa — about 1.2%; both sit near 1% of their limits, nothing governs yet.',
          'The absolute claim: sigma_1 = 3.0327182 > 0 and sigma_2 = −0.0327182 < 0 — the principals straddle zero, so no out-of-plane circle can beat the in-plane radius; the in-plane max shear IS the absolute max at this point.',
          'Ductile verdict: ductile yield follows distortion, and distortion follows shear — the tau_max read is the one a Tresca-style check watches, with sigma_1 reserved for brittle or normal-stress criteria.',
          'The habit: quote BOTH extremes every time; the material — and only the material — decides which number is the verdict.',
        ], answer: 'tau_max = 1.5327182 MPa (about 1.1% of tau_y 144.3376) and sigma_1 = 3.0327182 MPa (about 1.2% of sigma_y 250); with sigma_1 > 0 > sigma_2 the in-plane shear is absolute — both far from limit, the shear read the ductile one.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Carried-register integration: build BOTH limit circles of the carried specimen — the uniaxial state (the WS1 normal reading with the shear partner switched off, V = 0) and the pure-shear state (the chapter-4 torsion register at tau = 0.315 alone) — and place the full WS1 circle between them.', solution: [
          'Uniaxial: sigma_x = 3.0 alone — circle centre (3.0 + 0)/2 = 1.5 MPa, radius sqrt(1.5² + 0²) = 1.5 MPa; theta_p = 0; sigma_1 = 3.0, sigma_2 = 0; tau_max = 1.5 MPa at 45° with sigma′ = 1.5 MPa.',
          'Pure shear: tau_xy = 0.315 alone — circle centred on the origin, R = 0.315 MPa; the principals are sigma_1 = +0.315 MPa at +45° and sigma_2 = −0.315 MPa at −45°, the diagonal tension-compression pair.',
          'The placement: the full WS1 state carries both ingredients, and its radius is the vector sum sqrt(1.5² + 0.315²) = 1.5327182 MPa — shear inflating the uniaxial radius, exactly between the two limits.',
          'The fracture story: the pure-shear circle exposes the +45° tension diagonal — brittle torsion shafts crack on the 45° helix perpendicular to it, the chapter-4 carryover the circle finally explains.',
          'One grammar: the same five-step recipe produced all three circles — the limits are not new methods, they are the method at its boundaries.',
        ], answer: 'Uniaxial: centre 1.5, R 1.5, sigma_1 3.0, sigma_2 0, theta_p 0, tau_max 1.5 at 45°. Pure shear: centre 0, R 0.315, sigma_1 +0.315 at +45°, sigma_2 −0.315. The WS1 circle (R 1.5327182) lives between them.' },
        { q: 'The carried echo — Mohr applied to a REAL beam point: at the WS9 I-beam\u2019s web-flange junction (y = 88 mm, I = 24869717.3333 mm⁴) at the plateau M = 12 kN·m with V = 6 kN, the state reads sigma_x = 42.4612787 MPa, tau_xy = 3.4017274 MPa, sigma_y = 0. Construct its circle and read the principals, the angle and the max shear, and verify whether the in-plane max shear is the absolute max.', solution: [
          'Centre: (42.4612787 + 0)/2 = 21.2306394 MPa — the half-sum pedestal, same construction as WS1.',
          'Radius: sqrt(21.2306394² + 3.4017274²) = sqrt(450.7400577 + 11.5717489) = sqrt(462.3118066) = 21.5014371 MPa.',
          'Principals: sigma_1 = 21.2306394 + 21.5014371 = 42.7320765 MPa and sigma_2 = 21.2306394 − 21.5014371 = −0.2707977 MPa.',
          'Angle: tan 2 theta_p = 2(3.4017274)/42.4612787 = 0.1602703… → 2 theta_p = 9.1029730°, theta_p = 4.5514865°; tau_max in-plane = R = 21.5014371 MPa.',
          'The absolute question: sigma_1 > 0 and sigma_2 < 0 — the principals straddle zero, so the in-plane max shear IS the absolute max; the same verdict structure as WS1, one grammar, a real junction.',
        ], answer: 'Junction circle: centre 21.2306394, R 21.5014371 MPa; sigma_1 = 42.7320765 MPa at theta_p = 4.5514865°, sigma_2 = −0.2707977 MPa; tau_max = 21.5014371 MPa, in-plane = absolute because the principals straddle zero.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full derivation essay: earn the transformation equations from the wedge, extract the invariant, eliminate theta to prove the points lie on a circle, read the principal and max-shear formulas from the geometry, and verify every read against the WS1 numbers and the 15/30/45 sweep. Every number you quote must be the engine-pinned value.', solution: [
          'Wedge: cut along the face whose normal x′ tilts theta from x — faces ΔA, ΔA cosθ, ΔA sinθ carry the knowns sigma_x, sigma_y, tau_xy on the projections and the unknowns sigma_x′, tau_x′y′ on the oblique face.',
          'Equilibrium: the two force sums along and across x′, divided by ΔA, give the pair; the double-angle identities cos²θ = ½(1 + cos 2θ), sin²θ = ½(1 − cos 2θ), sin 2θ = 2 sin θ cos θ compress them into the three transformation equations.',
          'Invariant: adding the normal pair member to member cancels every angle term — sigma_x′ + sigma_y′ = sigma_x + sigma_y = 3.0 MPa for the WS1 state, angle-free.',
          'Circle: transpose the average, square the normal and shear equations, add — the cross terms cancel by cos² + sin² = 1, leaving (sigma_x′ − 1.5)² + tau_x′y′² = R² with R = sqrt(1.5² + 0.315²) = 1.5327182 MPa: a circle of centre 1.5.',
          'Reads: tan 2 theta_p = 2(0.315)/3.0 = 0.21 → 2 theta_p = 11.8597791°, theta_p = 5.9298896°; sigma_1,2 = 1.5 ± 1.5327182 = 3.0327182 / −0.0327182 MPa; theta_s = 50.9298896° with tau_max = 1.5327182 and sigma′ = 1.5 MPa.',
          'Verification: the 15/30/45 sweep returns 2.9565381 / 2.5227980 / 1.8150000 MPa on sigma_x′ with every pair summing to 3.0 — both roads identical — and the limits bracket the circle (uniaxial R 1.5, pure shear R 0.315, WS1 R = sqrt(1.5² + 0.315²) between them).',
        ], answer: 'The wedge earns the three equations and the invariant; eliminating theta yields the circle (centre 1.5, R 1.5327182 MPa); the reads sigma_1 = 3.0327182, sigma_2 = −0.0327182 at theta_p = 5.9298896°, tau_max = 1.5327182 at 50.9298896° with sigma′ = 1.5 MPa — every number double-road-verified.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 7.1 check', items: [
      { q: 'For the WS1 state (sigma_x = 3.0, sigma_y = 0, tau_xy = 0.315 MPa), the centre and radius of Mohr\u2019s circle are…', options: [
        'C (3.0, 0) with R = 0.315 MPa — the shear alone taken as the radius',
        'C (1.5, 0.315) with R = 1.5 MPa — the centre lifted by the shear',
        'C (1.5, 0) with R = 3.0 MPa — the raw normal wearing the radius hat',
        'C (0, 0) with R = 3.0 MPa — the origin mistaken for the centre',
        'C (1.5, 0) with R = 1.5327182 MPa — the half-sum pedestal and the vector radius',
      ], answer: 4, explain: 'The centre is the angle-free half-sum (3.0 + 0)/2 = 1.5 MPa, sitting ON the sigma axis — the shear never moves it, which disposes of option 1\u2019s lifted centre and option 3\u2019s origin. The radius is the distance from that centre to the plotted face X: sqrt(((3.0 − 0)/2)² + 0.315²) = sqrt(2.349225) = 1.5327182 MPa. Option 0 keeps only the shear — 0.315 is the ORDINATE of X, not its distance from C. Option 2 quotes the raw sigma_x = 3.0 as the radius; the principal span is 2R = 3.0654363, so no radius of this circle equals 3.0. Option 4 is the construction the engine pins.' },
      { q: 'By Beer\u2019s plotting rule, the point X for the WS1 state sits at…', options: [
        '(3.0, −0.315) — sigma_x plotted right, the shear ordinate flipped negative for X',
        '(3.0, +0.315) — the sign flip forgotten',
        '(0.315, −3.0) — the axes swapped',
        '(1.5, −0.315) — the centre plotted in place of the face',
        '(3.0, 0) — the shear dropped from the ordinate',
      ], answer: 0, explain: 'The rule plots the x-face at (sigma_x, −tau_xy): the normal goes right as usual but the shear ordinate flips sign, so the positive 0.315 lands BELOW the axis — X = (3.0, −0.315), mirrored by Y = (0, +0.315) above. Option 1 forgets the flip and would seat X above the axis, reversing every angle the circle reports — the most common exam fumble in the chapter. Option 2 swaps the axes; sigma is always the abscissa, tau the ordinate. Option 3 plots the centre C, which carries no flip and no shear. Option 4 drops the shear entirely and loses the tilt of XY that aims the whole construction.' },
      { q: 'Rotating the WS1 element 15° counterclockwise moves its point on Mohr\u2019s circle by…', options: [
        '15° counterclockwise — the element angle taken literally on the circle',
        '30° counterclockwise — twice the element angle, the same sense',
        '30° clockwise — doubled but with the sense flipped',
        '15° clockwise — neither doubled nor same-sense',
        '45° — the principal-to-shear step confused with a sweep step',
      ], answer: 1, explain: 'The doubling rule is exact: theta on the element is 2θ on the circle, SAME sense — a 15° CCW element rotation walks the point 30° CCW from CX, to −11.8597791° + 30° = 18.1402209° at C, which reads sigma_x′ = 2.9565381 MPa, the pinned 15° stop. Option 0 walks only 15° and lands the point short, returning a value no rung of the ladder carries. Option 2 doubles correctly but flips the sense — clockwise walking reads a different stop altogether. Option 3 fails both halves of the rule at once. Option 4 quotes the 45° step from theta_p to theta_s (a quarter circle between principal and shear points), which is a different journey, not this sweep.' },
      { q: 'Across the whole 0/15/30/45 sweep of the WS1 state, the sum sigma_x′ + sigma_y′ equals…', options: [
        '3.0654363 MPa — the diameter mistaken for the sum',
        '1.5 MPa — the average quoted as the sum',
        '3.0 MPa at EVERY angle — the invariant sigma_x + sigma_y',
        'a value that varies with theta — 2.5227980 MPa at the 30° stop, for instance',
        '0 MPa — the normal and its partner cancelling',
      ], answer: 2, explain: 'Adding the first two transformation equations member to member kills every angle term at once: sigma_x′ + sigma_y′ = sigma_x + sigma_y = 3.0 MPa at every angle — the sweep verifies it in the seventh decimal (3.0 + 0.0, 2.9565381 + 0.0434619, 2.5227980 + 0.4772020, 1.8150000 + 1.1850000, all 3.0). Option 0 quotes 2R, the span between the principals — the diameter, not the sum. Option 1 quotes the AVERAGE, half the sum, which is the centre\u2019s abscissa. Option 3 mistakes a single sigma_x′ reading for the sum and denies the invariant the whole section is built on. Option 4 invents a cancellation the equations do not contain — the partner is 3.0 minus the reading, not its negative.' },
      { q: 'The pure-shear limit — tau_xy = 0.315 MPa acting alone — has principal stresses…', options: [
        'sigma_1 = sigma_2 = +0.315 MPa — equal principals, the circle shrunk to a point',
        'sigma_1 = +0.315 MPa at +45° and sigma_2 = −0.315 MPa at −45° — the diagonal tension-compression pair',
        'sigma_1 = 0.63 MPa and sigma_2 = 0 MPa — the shear doubled into a normal',
        'sigma_1 = +0.315 MPa at 0° and sigma_2 = −0.315 MPa at 90° — the original faces kept as principal',
        'sigma_1 = 0 MPa and sigma_2 = −0.315 MPa — only the compression diagonal counted',
      ], answer: 1, explain: 'Pure shear plots X and Y on the tau axis at (0, ∓0.315); the circle centred on the origin cuts the sigma axis at ±R = ±0.315, so the principals are a tension-compression pair of EQUAL magnitude on the 45° diagonals — sigma_1 = +0.315 at +45°, sigma_2 = −0.315 at −45° — which is exactly why brittle torsion shafts crack on a 45° helix perpendicular to the hidden tension. Option 0 makes the principals equal, which is the hydrostatic limit where the circle shrinks to a point — the opposite extreme of pure shear. Option 2 doubles the shear into a normal no rotation can show. Option 3 keeps the original faces principal, but those faces carry ZERO normal stress here — the circle crosses the axis 45° away from them. Option 4 keeps only the compressive root and misses the tension diagonal, the half-read that loses the fracture story.' },
    ] },
  ],
}

/* ==================== seat 7.2 (som702) ==================== */


// seat 7.2 (som702), ENG RUN 29, every number rides
// pin_check_sm7.py 138 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch07-ground (Beer 7e ch.7 secs 7.10-7.12 read live; concepts only),
// helper family somW (c702, f702), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somW — palette c702, font f702 (seat 7.2 only)
// ------------------------------------------------------------------
const c702 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f702 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somWSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somWTxt = (x: number, y: number, s: string, size = 13, color = c702.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f702}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somWLine = (x1: number, y1: number, x2: number, y2: number, color = c702.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somWRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somWCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somWDot = (x: number, y: number, color = c702.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somWPoly = (pts: [number, number][], color = c702.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somWArrow = (x1: number, y1: number, x2: number, y2: number, color = c702.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somWLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges light disc with dark digit r >= 11, pills width-computed generous
const somWBadge = (cx: number, cy: number, label: string): string =>
  somWCirc(cx, cy, 11, c702.panel, c702.ink, 1.5) + somWTxt(cx, cy + 3.5, label, 10.5, c702.ink, 'middle', '700')
const somWPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c702.panel}" stroke="${c702.ink}" stroke-width="1.5"/>` + somWTxt(cx, y + size + 4, s, size, c702.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somWF1..somWF6
// ------------------------------------------------------------------
const somWF1 = (): string => {
  const g: string[] = []
  // left: original dashed square + deformed element (exaggerated × 5000)
  g.push(somWTxt(160, 22, 'THE ELEMENT, DEFORMED (exaggerated × 5000)', 12, c702.ink))
  g.push(somWPoly([[60, 220], [180, 220], [180, 100], [60, 100], [60, 220]], c702.mid, 1.6, 'none', '5 4'))
  g.push(somWPoly([[60, 220], [189, 220], [191.46, 97.3], [62.46, 97.3], [60, 220]], c702.teal, 2.6))
  g.push(somWArrow(60, 238, 189, 238, c702.teal, 2.2), somWTxt(60, 258, 'eps_x = +15.0 micro — the x fibre stretches', 10.5, c702.teal, 'start', '700'))
  g.push(somWArrow(207, 220, 207, 97, c702.amber, 2.2), somWTxt(214, 160, 'eps_y = −4.5 micro', 10.5, c702.amber, 'start', '700'))
  g.push(somWTxt(214, 178, 'the y fibre contracts', 10.5, c702.amber, 'start'))
  g.push(somWLine(60, 220, 100, 220, c702.orange, 2.2), somWLine(60, 220, 60, 180, c702.orange, 2.2))
  g.push(`<path d="M 92 220 A 32 32 0 0 0 60 188" fill="none" stroke="${c702.orange}" stroke-width="1.6"/>`)
  g.push(somWTxt(60, 278, 'gamma_xy = +4.095 micro-rad: the angle closes', 10.5, c702.orange, 'start', '700'))
  g.push(somWTxt(150, 304, 'one metre of x surface becomes 1.0000150 m', 10.5, c702.mid))
  g.push(somWTxt(150, 322, '15 microstrain = 15 mm of change per kilometre', 10.5, c702.mid))
  // right: where the numbers come from
  g.push(somWTxt(490, 22, 'WHERE THE THREE NUMBERS COME FROM', 12, c702.ink))
  g.push(somWRect(360, 40, 300, 84, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(378, 62, 'eps_x = sigma_x / E', 11.5, c702.ink, 'start', '700'))
  g.push(somWTxt(378, 84, '= 3.0 / 200000 = 15.0 microstrain', 11, c702.teal, 'start'))
  g.push(somWTxt(378, 108, 'Hooke one-dimensional: stress over modulus', 10.5, c702.mid, 'start'))
  g.push(somWRect(360, 132, 300, 84, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(378, 154, 'eps_y = −nu·sigma_x / E', 11.5, c702.ink, 'start', '700'))
  g.push(somWTxt(378, 176, '= −0.30 × 15.0 = −4.5 microstrain', 11, c702.amber, 'start'))
  g.push(somWTxt(378, 200, 'Poisson: stretching x squeezes y', 10.5, c702.mid, 'start'))
  g.push(somWRect(360, 224, 300, 84, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(378, 246, 'gamma_xy = tau_xy / G', 11.5, c702.ink, 'start', '700'))
  g.push(somWTxt(378, 268, '= 0.315 / 76923.0769 = 4.095 micro-rad EXACT', 11, c702.orange, 'start'))
  g.push(somWTxt(378, 292, 'G = E / (2(1+nu)) — the carried register', 10.5, c702.mid, 'start'))
  g.push(somWPill(490, 332, 'same point as seat 7.1 — strain language now', 11.5))
  return somWSvg(680, 344, 'The WS5 beam point in strain language: a square element drawn exaggerated 5000 times with the x fibre stretching 15.0 microstrain, the y fibre contracting 4.5 microstrain and the right angle closing by gamma 4.095 micro-rad, beside three source boxes deriving each number from sigma_x over E, minus nu times sigma_x over E, and tau_xy over G.', g)
}

const somWF2 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 22, 'THE SUBSTITUTION DICTIONARY — ONE GRAMMAR, TWO ALPHABETS', 12, c702.ink))
  // left box: stress world
  g.push(somWRect(40, 44, 250, 216, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(165, 68, 'STRESS WORLD (seat 7.1)', 12, c702.ink, 'middle', '700'))
  const sw: [string, string][] = [
    ['sigma_x = 3.0 MPa', c702.ink], ['sigma_y = 0', c702.ink], ['tau_xy = 0.315 MPa', c702.orange],
    ['centre sigma_avg = 1.5 MPa', c702.tealInk], ['radius R = 1.5327182 MPa', c702.tealInk],
    ['axes: sigma vs tau', c702.mid], ['theta_p = 5.9298896 deg', c702.amber],
  ]
  sw.forEach(([s, col], i) => g.push(somWTxt(58, 92 + i * 23, s, 11, col, 'start')))
  // right box: strain world
  g.push(somWRect(390, 44, 250, 216, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(515, 68, 'STRAIN WORLD (seat 7.2)', 12, c702.ink, 'middle', '700'))
  const ew: [string, string][] = [
    ['eps_x = 15.0 micro', c702.ink], ['eps_y = −4.5 micro', c702.ink], ['gamma_xy / 2 = 2.0475 micro', c702.orange],
    ['centre eps_avg = 5.25 micro', c702.tealInk], ['radius R_eps = 9.9626681 micro', c702.tealInk],
    ['axes: eps vs gamma/2', c702.mid], ['theta_p = 5.9298896 deg', c702.amber],
  ]
  ew.forEach(([s, col], i) => g.push(somWTxt(408, 92 + i * 23, s, 11, col, 'start')))
  // the three mapping arrows
  g.push(somWArrow(294, 92, 386, 92, c702.ink, 2.2), somWTxt(340, 84, 'sigma to eps', 10, c702.ink, 'middle', '700'))
  g.push(somWArrow(386, 138, 294, 138, c702.orange, 2.2), somWTxt(340, 128, 'tau to gamma/2', 10, c702.orange, 'middle', '700'))
  g.push(somWTxt(340, 152, 'HALVED', 10, c702.red, 'middle', '700'))
  g.push(somWArrow(294, 222, 386, 222, c702.amber, 2.2), somWTxt(340, 214, 'theta_p unchanged', 9.5, c702.amber, 'middle', '700'))
  g.push(somWPill(340, 292, 'substitute sigma by eps, tau by gamma/2 — every stress formula becomes a strain formula', 11.5))
  return somWSvg(680, 316, 'The substitution dictionary as a two-column map: the stress world listing sigma_x 3.0 MPa, sigma_y 0, tau_xy 0.315 MPa, centre 1.5 MPa and radius 1.5327182 MPa against the strain world listing eps_x 15.0 micro, eps_y minus 4.5 micro, gamma_xy over 2 = 2.0475 micro, centre 5.25 micro and radius 9.9626681 micro, with arrows mapping sigma to eps, tau to the halved gamma over 2, and theta_p unchanged at 5.9298896 degrees.', g)
}

const somWF3 = (): string => {
  const g: string[] = []
  // scale 14 px per micro-unit; centre C (241.5,165); R 139.48 px
  const cx = 241.5, cy = 165
  g.push(somWLine(60, cy, 400, cy, c702.ink, 1.6))                       // eps axis
  g.push(somWLine(cx, 30, cx, 306, c702.ink, 1.6))                        // gamma/2 axis
  g.push(somWCirc(cx, cy, 139.48, 'none', c702.teal, 2.8))
  g.push(somWLine(378, 193.7, 105, 136.3, c702.amber, 2.2))               // diameter X–Y
  g.push(somWLine(cx, 304.5, cx, 25.5, c702.tealInk, 1.8, '6 4'))         // vertical diameter (gamma_max/2)
  g.push(`<path d="M 295.3 176.3 A 55 55 0 0 0 296.5 165" fill="none" stroke="${c702.red}" stroke-width="1.8"/>`)
  g.push(somWDot(378, 193.7, c702.amber), somWDot(105, 136.3, c702.amber))
  g.push(somWDot(380.97, cy, c702.teal, 5), somWDot(104.02, cy, c702.teal, 5))
  g.push(somWDot(cx, 25.5, c702.tealInk), somWDot(cx, 304.5, c702.tealInk))
  g.push(somWDot(cx, cy, c702.ink, 3.5))
  g.push(somWTxt(320, 216, 'X (15.0, −2.0475)', 10.5, c702.amber, 'middle', '700'))
  g.push(somWTxt(60, 120, 'Y (−4.5, +2.0475)', 10.5, c702.amber, 'middle', '700'))
  g.push(somWTxt(388, 152, 'A', 10.5, c702.teal, 'start', '700'))
  g.push(somWTxt(98, 152, 'B', 10.5, c702.teal, 'end', '700'))
  g.push(somWTxt(cx, 18, 'D: gamma/2 = +R_eps = 9.9626681', 10.5, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(cx, 322, 'E: gamma/2 = −9.9626681', 10.5, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(236, 153, 'C (5.25, 0)', 10.5, c702.ink, 'end', '700'))
  g.push(somWTxt(282, 192, '2 theta_p', 10.5, c702.red, 'middle', '700'))
  // tick reads on the eps axis
  g.push(somWTxt(168, 180, '0', 10.5, c702.mid))
  // legend column
  const leg: [string, string][] = [
    ['MOHR\u2019S CIRCLE FOR STRAIN — to scale', c702.ink],
    ['horizontal axis: eps (microstrain)', c702.mid],
    ['vertical axis: gamma/2 (micro-rad)', c702.mid],
    ['centre C: eps_avg = 5.25 micro', c702.tealInk],
    ['R_eps = 9.9626681 micro', c702.tealInk],
    ['eps_1 15.2126681 · eps_2 −4.7126681', c702.teal],
    ['gamma_max = 2R_eps = 19.9253363', c702.orange],
    ['2 theta_p = 11.8597791 deg, arc X→A', c702.red],
    ['ordinate plots gamma/2 — the halving', c702.orange],
  ]
  leg.forEach(([s, col], i) => g.push(somWTxt(432, 56 + i * 24, s, 11, col, 'start', i === 0 ? '700' : '600')))
  g.push(somWPill(528, 306, 'to scale — ordinate halved, honest circle', 11))
  return somWSvg(680, 344, 'Mohr\u2019s circle for plane strain drawn to scale: horizontal eps axis and halved gamma over 2 ordinate, centre C at 5.25 micro, radius 9.9626681 micro, X plotted at 15.0 minus 2.0475 and Y at minus 4.5 plus 2.0475, principal reads eps_1 15.2126681 and eps_2 minus 4.7126681 at A and B, the 2 theta_p arc of 11.8597791 degrees, and the vertical diameter reading gamma_max 19.9253363 micro-rad.', g)
}

const somWF4 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 20, 'THE DIRECTION COINCIDENCE — TWO CIRCLES, ONE ANGLE', 12, c702.ink))
  // top deck: stress circle (34 px per MPa)
  const c1x = 200, c1y = 108, s1 = 34
  g.push(somWTxt(340, 44, 'STRESS CIRCLE (MPa) — seat 7.1', 11.5, c702.ink, 'middle', '700'))
  g.push(somWLine(60, c1y, 360, c1y, c702.ink, 1.4))
  g.push(somWCirc(c1x, c1y, 1.5327182 * s1, 'none', c702.ink, 2.6))
  g.push(somWLine(c1x + 1.5 * s1, c1y + 0.315 * s1, c1x - 1.5 * s1, c1y - 0.315 * s1, c702.amber, 1.8))
  g.push(`<path d="M ${c1x + 50 * Math.cos(0.2069895)} ${c1y + 50 * Math.sin(0.2069895)} A 50 50 0 0 0 ${c1x + 50} ${c1y}" fill="none" stroke="${c702.red}" stroke-width="1.6"/>`)
  g.push(somWDot(c1x + 1.5327182 * s1, c1y, c702.teal, 4.5), somWDot(c1x - 1.5327182 * s1, c1y, c702.teal, 4.5))
  g.push(somWDot(c1x + 1.5 * s1, c1y + 0.315 * s1, c702.amber), somWDot(c1x - 1.5 * s1, c1y - 0.315 * s1, c702.amber))
  g.push(somWTxt(c1x + 1.5327182 * s1 + 8, c1y - 8, 'sigma_1 = 3.0327182', 10.5, c702.teal, 'start', '700'))
  g.push(somWTxt(c1x - 1.5327182 * s1 - 8, c1y - 8, 'sigma_2 = −0.0327182', 10.5, c702.teal, 'end', '700'))
  g.push(somWTxt(c1x + 1.5 * s1 + 49, c1y + 14, 'X (3.0, −0.315)', 10, c702.amber, 'start', '700'))
  g.push(somWTxt(c1x - 1.5 * s1 - 9, c1y - 24, 'Y (0, +0.315)', 10, c702.amber, 'end', '700'))
  g.push(somWTxt(c1x + 66, c1y + 32, '2 theta_p', 10, c702.red, 'start', '700'))
  // middle band: the shared angle
  g.push(somWPill(340, 186, 'theta_p = 5.9298896 deg — THE SAME ANGLE (tan 2 theta_p = 0.21)', 11.5))
  // bottom deck: strain circle (8 px per micro)
  const c2x = 480, c2y = 274, s2 = 8
  g.push(somWTxt(240, 218, 'STRAIN CIRCLE (micro) — seat 7.2', 11.5, c702.ink, 'end', '700'))
  g.push(somWLine(300, c2y, 660, c2y, c702.ink, 1.4))
  g.push(somWCirc(c2x, c2y, 9.9626681 * s2, 'none', c702.teal, 2.6))
  g.push(somWLine(c2x + 9.75 * s2, c2y + 2.0475 * s2, c2x - 9.75 * s2, c2y - 2.0475 * s2, c702.amber, 1.8))
  g.push(`<path d="M ${c2x + 60 * Math.cos(0.2069895)} ${c2y + 60 * Math.sin(0.2069895)} A 60 60 0 0 0 ${c2x + 60} ${c2y}" fill="none" stroke="${c702.red}" stroke-width="1.6"/>`)
  g.push(somWDot(c2x + 9.9626681 * s2, c2y, c702.teal, 4.5), somWDot(c2x - 9.9626681 * s2, c2y, c702.teal, 4.5))
  g.push(somWDot(c2x + 9.75 * s2, c2y + 2.0475 * s2, c702.amber), somWDot(c2x - 9.75 * s2, c2y - 2.0475 * s2, c702.amber))
  g.push(somWTxt(c2x + 9.9626681 * s2 + 8, c2y - 8, 'eps_1 = 15.2126681', 10, c702.teal, 'start', '700'))
  g.push(somWTxt(c2x - 9.9626681 * s2 - 8, c2y - 8, 'eps_2 = −4.7126681', 10.5, c702.teal, 'end', '700'))
  g.push(somWTxt(676, c2y + 20, 'X (15.0, −2.0475)', 10, c702.amber, 'end', '700'))
  g.push(somWTxt(c2x - 9.75 * s2 - 10, c2y - 28, 'Y (−4.5, +2.0475)', 10, c702.amber, 'end', '700'))
  // left margin note
  g.push(somWRect(30, 232, 200, 92, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(130, 254, 'WHY THEY SHARE IT', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(130, 274, 'gamma_xy = tau_xy / G', 10.5, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(130, 292, 'gamma_xy = 0 WHEREVER tau_xy = 0', 10, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(130, 310, 'Hooke welds the two alphabets', 10, c702.mid, 'middle'))
  return somWSvg(680, 356, 'The direction coincidence as two stacked circles: the seat 7.1 stress circle with centre 1.5 MPa, radius 1.5327182 MPa, principal reads 3.0327182 and minus 0.0327182 MPa, above the seat 7.2 strain circle with centre 5.25 micro, radius 9.9626681 micro, principal reads 15.2126681 and minus 4.7126681 micro, both circles carrying the identical 2 theta_p arc because tan 2 theta_p equals 0.21 in both alphabets and gamma_xy vanishes wherever tau_xy does.', g)
}

const somWF5 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 22, 'THE HOOKE LOOP — STRAINS HAND YOU THE STRESSES', 12, c702.ink))
  // left: the strain circle (6 px per micro)
  const c1x = 150, c1y = 148, s1 = 6
  g.push(somWLine(40, c1y, 262, c1y, c702.ink, 1.4))
  g.push(somWCirc(c1x, c1y, 9.9626681 * s1, 'none', c702.teal, 2.6))
  g.push(somWDot(c1x + 9.9626681 * s1, c1y, c702.teal, 4.5), somWDot(c1x - 9.9626681 * s1, c1y, c702.teal, 4.5))
  g.push(somWTxt(c1x, 62, 'eps circle (micro)', 11, c702.teal, 'middle', '700'))
  g.push(somWTxt(c1x + 9.9626681 * s1 + 6, c1y + 18, 'eps_1 15.2126681', 10, c702.teal, 'start', '700'))
  g.push(somWTxt(110, 222, 'eps_2 −4.7126681', 10, c702.teal, 'middle', '700'))
  g.push(somWTxt(c1x, c1y - 9.9626681 * s1 - 8, 'R_eps 9.9626681', 10, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(c1x, 238, 'eps_avg 5.25', 10, c702.tealInk, 'middle', '700'))
  // middle: the Hooke arrows
  g.push(somWArrow(286, 130, 452, 130, c702.orange, 2.6))
  g.push(somWTxt(369, 112, 'E = 200 GPa, nu = 0.30', 10.5, c702.orange, 'middle', '700'))
  g.push(somWTxt(369, 144, 'divide by (1 − nu²)', 10.5, c702.orange, 'middle', '700'))
  g.push(somWArrow(452, 186, 286, 186, c702.green, 2.2))
  g.push(somWTxt(369, 204, 'inverse road: measured eps straight to sigma', 10, c702.green, 'middle', '700'))
  g.push(somWTxt(369, 220, 'sigma_x = E(eps_x + nu·eps_y)/(1 − nu²)', 10, c702.mid, 'middle'))
  // right: the stress circle (26 px per MPa)
  const c2x = 520, c2y = 148, s2 = 26
  g.push(somWLine(400, c2y, 662, c2y, c702.ink, 1.4))
  g.push(somWCirc(c2x, c2y, 1.5327182 * s2, 'none', c702.ink, 2.6))
  g.push(somWDot(c2x + 1.5327182 * s2, c2y, c702.teal, 4.5), somWDot(c2x - 1.5327182 * s2, c2y, c702.teal, 4.5))
  g.push(somWTxt(c2x, 62, 'sigma circle (MPa) — seat 7.1', 11, c702.ink, 'middle', '700'))
  g.push(somWTxt(c2x + 1.5327182 * s2 + 6, c2y + 18, 'sigma_1 3.0327182', 10, c702.teal, 'start', '700'))
  g.push(somWTxt(c2x - 1.5327182 * s2 - 6, c2y + 18, 'sigma_2 −0.0327182', 10, c702.teal, 'end', '700'))
  g.push(somWTxt(c2x, c2y - 1.5327182 * s2 - 8, 'R 1.5327182', 10, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(c2x, c2y + 1.5327182 * s2 + 18, 'centre 1.5', 10, c702.tealInk, 'middle', '700'))
  // bottom mapping stamps
  g.push(somWTxt(340, 262, 'centre maps: E·eps_avg/(1 − nu) = 1.5 MPa — radius maps: E·R_eps/(1 + nu) = 1.5327182 MPa', 10.5, c702.amber, 'middle', '700'))
  g.push(somWPill(340, 296, 'same numbers, two alphabets — the chapter\u2019s hinge', 11.5))
  return somWSvg(680, 320, 'The Hooke loop: the strain circle on the left stamped eps_1 15.2126681 and eps_2 minus 4.7126681 micro passes through the arrow labelled E 200 GPa and nu 0.30 with division by 1 minus nu squared into the stress circle on the right stamped sigma_1 3.0327182 and sigma_2 minus 0.0327182 MPa, with the reverse inverse-Hooke arrow beneath and the centre and radius mapping lines E·eps_avg over 1 minus nu equal to 1.5 MPa and E·R_eps over 1 plus nu equal to 1.5327182 MPa.', g)
}

const somWF6 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 22, 'ONE GAUGE AT 30 DEG — ONE NUMBER', 12, c702.ink))
  // left: the element with the 30 deg gauge line
  g.push(somWRect(60, 110, 130, 130, c702.white, c702.ink, 2))
  g.push(somWLine(60, 240, 190, 165, c702.orange, 3))
  g.push(`<path d="M 112 240 A 52 52 0 0 0 105.01 214" fill="none" stroke="${c702.red}" stroke-width="1.8"/>`)
  g.push(somWTxt(126, 232, '30 deg', 11, c702.red, 'start', '700'))
  g.push(somWTxt(125, 96, 'the gauge line, 30 deg off the x axis', 10.5, c702.mid))
  g.push(somWBadge(96, 138, '?'))
  g.push(somWRect(36, 262, 200, 44, c702.panel, c702.ink, 1.5, 8))
  g.push(somWTxt(136, 280, 'THE READING', 10, c702.mid, 'middle', '700'))
  g.push(somWTxt(136, 298, 'eps(30) = 11.898187 micro', 11.5, c702.orange, 'middle', '700'))
  // right: both roads
  g.push(somWRect(280, 44, 376, 118, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(298, 66, 'ROAD 1 — the circle read', 11, c702.ink, 'start', '700'))
  g.push(somWTxt(298, 88, 'eps(30) = eps_avg + R_eps·cos(2 theta_p − 60 deg)', 10.5, c702.tealInk, 'start'))
  g.push(somWTxt(298, 108, '= 5.25 + 9.9626681 × cos(−48.1402209 deg)', 10.5, c702.tealInk, 'start'))
  g.push(somWTxt(298, 128, '= 5.25 + 6.6481870 = 11.898187 micro', 10.5, c702.teal, 'start', '700'))
  g.push(somWRect(280, 172, 376, 96, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(298, 194, 'ROAD 2 — the substitution equation', 11, c702.ink, 'start', '700'))
  g.push(somWTxt(298, 216, 'eps_x\u2019(30) = 5.25 + 9.75 cos 60 + 2.0475 sin 60', 10.5, c702.tealInk, 'start'))
  g.push(somWTxt(298, 238, '= 11.8981870 micro — agreement better than 1e-15', 10.5, c702.teal, 'start', '700'))
  g.push(somWPill(468, 298, 'three gauges make a rosette (seat 7.3)', 11.5))
  return somWSvg(680, 320, 'The gauge-at-30 witness: a square element with a gauge line inclined 30 degrees from the x axis carrying the reading eps at 30 degrees of 11.898187 microstrain, beside two agreeing roads — the circle read eps_avg plus R_eps times cosine of 2 theta_p minus 60 degrees equal to 11.898187, and the substitution equation 5.25 plus 9.75 cosine 60 plus 2.0475 sine 60 equal to 11.8981870, with the rosette foreshadow pill.', g)
}

// ------------------------------------------------------------------
// two solution figures somWSol1, somWSol2
// ------------------------------------------------------------------
const somWSol1 = (): string => {
  const g: string[] = []
  // strain circle, scale 8 px per micro, centre (150,118)
  const cx = 150, cy = 118
  g.push(somWLine(40, cy, 268, cy, c702.ink, 1.4))
  g.push(somWCirc(cx, cy, 79.7, 'none', c702.teal, 2.6))
  g.push(somWLine(cx + 78, cy + 16.38, cx - 78, cy - 16.38, c702.amber, 1.6))
  const ladder: [number, number, string][] = [
    [225.74, 93.19, '15 deg'], [203.19, 58.64, '30 deg'], [166.38, 40.0, '45 deg'],
  ]
  for (const [x, y, s] of ladder) { g.push(somWDot(x, y, c702.orange, 4.5)); g.push(somWTxt(x + 8, y - 6, s, 10, c702.orange, 'start', '700')) }
  g.push(somWDot(228, 134.38, c702.amber), somWTxt(238, 154, 'X', 10, c702.amber, 'middle', '700'))
  g.push(somWDot(72, 101.62, c702.amber), somWTxt(64, 88, 'Y', 10, c702.amber, 'middle', '700'))
  g.push(somWDot(cx + 79.7, cy, c702.teal, 4.5), somWDot(cx - 79.7, cy, c702.teal, 4.5))
  g.push(somWTxt(218, 112, 'A', 10.5, c702.teal, 'middle', '700'), somWTxt(cx - 79.7, cy + 36, 'B', 10, c702.teal, 'middle', '700'))
  g.push(somWDot(cx, cy, c702.ink, 3), somWTxt(150, 212, 'C (5.25, 0), R_eps 9.9626681', 10, c702.ink, 'middle', '700'))
  const list: [string, string][] = [
    ['THE LADDER, CIRCLE-READ', c702.ink],
    ['15 deg: eps 14.7174977', c702.orange],
    ['30 deg: eps 11.8981870', c702.orange],
    ['45 deg: eps 7.2975000', c702.orange],
    ['g/2: −3.1018130 / −7.4199977 / −9.75', c702.tealInk],
    ['sum eps_x\u2019 + eps_y\u2019 = 10.5 — invariant', c702.teal],
  ]
  list.forEach(([s, col], i) => g.push(somWTxt(296, 66 + i * 24, s, 10.5, col, 'start', i === 0 ? '700' : '600')))
  return somWSvg(560, 218, 'Solution diagram: the WS5 strain circle with centre 5.25 micro and radius 9.9626681 micro carrying the ladder points X-prime at 15, 30 and 45 degrees reading eps 14.7174977, 11.8981870 and 7.2975 with halved shears minus 3.1018130, minus 7.4199977 and minus 9.75, and the invariant sum 10.5 micro at every angle.', g)
}

const somWSol2 = (): string => {
  const g: string[] = []
  g.push(somWRect(30, 54, 168, 92, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(114, 76, 'MEASURED (micro)', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(114, 98, 'eps_1 = 15.2126681', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(114, 118, 'eps_2 = −4.7126681', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(114, 138, 'the strain circle\u2019s A and B', 9.5, c702.mid, 'middle'))
  g.push(somWArrow(202, 100, 240, 100, c702.orange, 2.4))
  g.push(somWTxt(221, 88, 'HOOKE', 10, c702.orange, 'middle', '700'))
  g.push(somWTxt(221, 118, '(1 − nu²)', 9.5, c702.mid, 'middle'))
  g.push(somWRect(244, 54, 168, 92, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(328, 76, 'LOOP OUTPUT (MPa)', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(328, 98, 'sigma_1 = 3.0327182', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(328, 118, 'sigma_2 = −0.0327182', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(328, 138, 'seat 7.1\u2019s circle, reproduced', 9.5, c702.mid, 'middle'))
  g.push(somWArrow(416, 100, 454, 100, c702.amber, 2.4))
  g.push(somWTxt(435, 88, 'VS', 10, c702.amber, 'middle', '700'))
  g.push(somWTxt(435, 48, 'sigma_y 250', 9.5, c702.mid, 'middle'))
  g.push(somWRect(458, 54, 92, 92, c702.panel, c702.ink, 1.8, 8))
  g.push(somWTxt(504, 76, 'VERDICT', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(504, 98, '246.9672818', 10.5, c702.orange, 'middle', '700'))
  g.push(somWTxt(504, 118, 'MPa margin', 9.5, c702.mid, 'middle'))
  g.push(somWPill(280, 182, 'the strain road and the stress road land on the same margin', 11))
  return somWSvg(560, 204, 'Solution diagram of the Hooke loop for the margin exercise: the measured principal strains 15.2126681 and minus 4.7126681 microstrain pass through Hooke with division by 1 minus nu squared into the principal stresses 3.0327182 and minus 0.0327182 MPa, and against the 250 MPa yield strength the margin reads 246.9672818 MPa.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonSom702: Lesson = {
  id: 'som-mohrs-circle-plane-strain',
  number: '7.2',
  title: 'Mohr\u2019s Circle for Plane Strain',
  concepts: ['plane strain', 'strain transformation', 'Mohr\u2019s circle for strain', 'the gamma/2 convention', 'principal strains', 'maximum in-plane shear strain', 'the Hooke loop', 'direction coincidence'],
  objectives: [
    'Transform plane strain by the substitution dictionary: sigma becomes eps, tau becomes gamma/2',
    'Construct Mohr\u2019s circle for strain to scale and read eps_1, eps_2 and gamma_max = 2R_eps',
    'Prove the direction coincidence: principal strain and principal stress axes are the same axes',
    'Close the Hooke loop: principal strains hand you the principal stresses without a stress circle',
  ],
  prerequisites: ['som-mohrs-circle-plane-stress'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'The Same Point, a Second Alphabet' },
    { kind: 'para', text: 'Seat 7.1 took one physical point and taught it to speak stress: the carried specimen at x = 1 m, a point 40 mm below the neutral axis of the WS2 rectangle, where the bending stress reads sigma_x = 3.0 MPa and the shear stress tau_xy = 0.315 MPa, and where those two numbers spun a Mohr\u2019s circle of centre 1.5 MPa, radius 1.5327182 MPa, principal stresses 3.0327182 and −0.0327182 MPa, and principal direction theta_p = 5.9298896 deg. This lesson visits the same point, stands at the same station, and teaches it a second language. Nothing physical has changed — same beam, same load, same material — but the alphabet does: instead of asking what forces act on inclined planes, we ask how the material DEFORMS near that point. The three numbers that describe the deformation are the normal strains eps_x and eps_y and the shearing strain gamma_xy, and the astonishing fact this lesson earns is that they obey the entire seat 7.1 grammar, equation for equation and circle for circle, with one small disciplined substitution.' },
    { kind: 'para', text: 'Why bother with a second alphabet at all? Because measurement and design speak different dialects. Strain gauges measure DEFORMATION — a bonded grid of fine wire reports how much a surface stretches, never what stress it carries — so every experimental road into a stress state runs through strain first. Design codes, on the other hand, compare stresses against yield strengths. The engineer\u2019s daily work is translation between the two, and the translation instrument is Hooke\u2019s law. This lesson builds the strain alphabet to full fluency — transformation equations, principal strains, Mohr\u2019s circle for strain — and then closes the loop Hooke opens: the principal strains, once found, HAND you the principal stresses with two multiplications and one division. The chapter\u2019s hinge is exactly that sentence, and seat 7.3\u2019s rosettes will swing on it.' },
    { kind: 'figure', caption: 'Figure F1 — The WS5 beam point in strain language: the deforming element (exaggerated) with eps_x = +15.0, eps_y = −4.5, gamma_xy = +4.095 micro, and where each number comes from', svg: somWF1() },
    { kind: 'para', text: 'Figure F1 shows the element in both of its bodies. The dashed square is the element before deformation; the solid outline is the same element after the state has acted on it, and the caption\u2019s exaggeration factor of 5000 is doing honest work — at true scale the deformation would be thinner than the ink. Three things happen at once: the horizontal fibre stretches by 15.0 microstrain (a metre of surface becomes 1.0000150 m), the vertical fibre contracts by 4.5 microstrain (Poisson\u2019s revenge for the x stretch), and the right angle between the fibres closes by gamma_xy = 4.095 micro-rad. The panel on the right derives each number from the seat 7.1 stress state: eps_x = sigma_x/E = 3.0/200000, eps_y = −nu·sigma_x/E with nu = 0.30, and gamma_xy = tau_xy/G — where the carried shear modulus G = 76923.0769 MPa makes the third division land on EXACTLY 4.095 micro-rad, no rounding, a small gift from the chapter register.' },
    { kind: 'example', title: 'Worked example — WS5: the beam point in strain language, and its circle\u2019s vital statistics', steps: [
      'The state: eps_x = 15.0 microstrain, eps_y = −4.5 microstrain, gamma_xy = 4.095 micro-rad — the seat 7.1 stress state (3.0, 0, 0.315 MPa) translated by Hooke.',
      'Centre: eps_avg = (eps_x + eps_y)/2 = (15.0 − 4.5)/2 = 5.25 micro — the strain twin of the stress circle\u2019s centre.',
      'Radius: R_eps = sqrt(((eps_x − eps_y)/2)² + (gamma_xy/2)²) = sqrt(9.75² + 2.0475²) = 9.9626681 micro — note the HALVED gamma inside the root.',
      'Principal strains: eps_1 = 5.25 + 9.9626681 = 15.2126681 micro and eps_2 = 5.25 − 9.9626681 = −4.7126681 micro.',
      'Maximum in-plane shear strain: gamma_max = 2R_eps = 19.9253363 micro-rad — the circle\u2019s vertical extent read as a diameter.',
      'Direction: tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 4.095/19.5 = 0.21, so 2 theta_p = 11.8597791 deg and theta_p = 5.9298896 deg — the SAME angle seat 7.1 found for the stresses.',
    ], answer: 'eps_avg = 5.25 micro, R_eps = 9.9626681 micro, eps_1 = 15.2126681 micro, eps_2 = −4.7126681 micro, gamma_max = 19.9253363 micro-rad, theta_p = 5.9298896 deg — the strain circle\u2019s complete register, every value engine-pinned.' },
    { kind: 'para', text: 'Two features of that register deserve a pause before any machinery arrives. First, the angle: seat 7.1\u2019s stress circle and this lesson\u2019s strain circle name the SAME principal direction, 5.9298896 deg, to all seven decimals — not a lucky accident but a structural fact this lesson will prove from Hooke\u2019s law. Second, the numbers themselves: 15.2126681 and −4.7126681 are strains, not stresses, yet they will reproduce seat 7.1\u2019s stresses 3.0327182 and −0.0327182 MPa exactly when Hooke closes the loop in the fifth section. Same numbers, two alphabets — the sentence this whole lesson exists to write large.' },

    { kind: 'heading', text: 'The Substitution Dictionary: gamma/2 Rides Where tau Sat' },
    { kind: 'para', text: 'Seat 7.1 earned the stress-transformation equations: for axes rotated by theta out of x and y, the normal stresses recombine as sigma_x\u2019 = (sigma_x + sigma_y)/2 + (sigma_x − sigma_y)/2·cos 2theta + tau_xy·sin 2theta, the companion sigma_y\u2019 follows by rotating through a further 90 deg, and the shear tau_x\u2019y\u2019 = −(sigma_x − sigma_y)/2·sin 2theta + tau_xy·cos 2theta. The strain-transformation equations are not new mathematics to be memorised beside the old — they ARE the old mathematics, wearing strain\u2019s clothes. The dictionary has exactly two entries and one warning label. Entry one: every normal stress sigma becomes the corresponding normal strain eps. Entry two: every shearing STRESS tau becomes HALF the corresponding shearing strain, gamma/2 — never gamma itself. Figure F2 draws the dictionary as a map between the two worlds.' },
    { kind: 'figure', caption: 'Figure F2 — The substitution dictionary: sigma becomes eps, tau becomes gamma/2 (halved — the one asymmetry), theta_p maps unchanged', svg: somWF2() },
    { kind: 'para', text: 'Read the map slowly, because the halving is where every error of this lesson lives. The normal entries translate one-for-one: sigma_x 3.0 MPa corresponds to eps_x 15.0 micro, sigma_y 0 to eps_y −4.5 micro. The shear entry does not: tau_xy 0.315 MPa corresponds to gamma_xy/2 = 2.0475 micro, NOT to 4.095. Why the half? Because gamma_xy is an ANGLE — twice the tilt that the circle\u2019s shear ordinate tracks. The stress circle plots tau itself; the strain circle plots gamma/2 so that the transformed equations keep the same trigonometric skeleton. Substitute tau by gamma and the cos 2theta term would arrive with a factor of 2 too large and the circle would not close; substitute tau by gamma/2 and every equation lands form-identical. The bottom line of the dictionary: theta_p maps unchanged — the principal directions are the same in both alphabets, which is the coincidence Figure F4 will stage.' },
    { kind: 'derivation', title: 'The Strain Transformation Set, Earned by Substitution', statement: 'Substituting sigma by eps and tau by gamma/2 in the seat 7.1 stress-transformation equations yields the strain-transformation equations for eps_x\u2019, eps_y\u2019 and gamma_x\u2019y\u2019/2 — form-identical, with the invariance eps_x\u2019 + eps_y\u2019 = eps_x + eps_y riding along.', steps: [
      { label: 'Start from the stress template', formula: '\\sigma_{x\u2019} = \\tfrac{\\sigma_x+\\sigma_y}{2} + \\tfrac{\\sigma_x-\\sigma_y}{2}\\cos 2\\theta + \\tau_{xy}\\sin 2\\theta', explanation: 'This is seat 7.1\u2019s first transformation equation, quoted verbatim from the stress lesson. The plan is not to re-derive it from force equilibria on inclined planes — that work is done — but to translate it term by term through the dictionary and watch the strain set fall out.' },
      { label: 'Apply the dictionary entries', formula: '\\sigma \\to \\varepsilon, \\qquad \\tau \\to \\frac{\\gamma}{2}', explanation: 'Every normal stress is replaced by the corresponding normal strain, and every shearing stress by HALF the corresponding shearing strain. In the template the terms (sigma_x + sigma_y)/2, (sigma_x − sigma_y)/2 and tau_xy·sin 2theta become (eps_x + eps_y)/2, (eps_x − eps_y)/2 and (gamma_xy/2)·sin 2theta respectively — the half rides inside the sine term exactly where tau sat.' },
      { label: 'The first strain equation', formula: '\\varepsilon_{x\u2019} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta', explanation: 'The translated template IS the strain-transformation equation for the normal strain on axes rotated by theta. Check it against the trivial cases: at theta = 0 it reads eps_x\u2019 = eps_x (nothing rotated, nothing changed), and at theta = 90 deg the cosine flips sign and it reads eps_y — both honest.' },
      { label: 'Rotate a quarter turn for the companion', formula: '\\varepsilon_{y\u2019} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} - \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta - \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta', explanation: 'The y\u2019 axis is the x\u2019 axis rotated a further 90 deg, so 2theta advances by 180 deg and both cosine and sine flip sign — the same move the stress set made. Adding the two members shows the cosine and sine terms cancel: eps_x\u2019 + eps_y\u2019 = eps_x + eps_y, the strain twin of the stress invariance. For the WS5 state the sum is 15.0 + (−4.5) = 10.5 micro at EVERY angle — the trace survives translation.' },
      { label: 'The shear equation, already halved', formula: '\\frac{\\gamma_{x\u2019}y\u2019}{2} = -\\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\sin 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\cos 2\\theta', explanation: 'Translating tau_x\u2019y\u2019 through the dictionary produces gamma_x\u2019y\u2019/2 directly — the shear equation is neatest written with the half already in place, which is precisely the form Mohr\u2019s circle wants. Translating the stress equation\u2019s two terms: the −(sigma_x − sigma_y)/2·sin 2theta becomes −(eps_x − eps_y)/2·sin 2theta, and tau_xy·cos 2theta becomes (gamma_xy/2)·cos 2theta. The set is complete: three equations, one dictionary, no new mechanics.' },
    ], result: 'eps_x\u2019 + eps_y\u2019 = eps_x + eps_y (the invariant), with gamma/2 riding where tau sat — the entire seat 7.1 grammar transfers to strain at the price of one halving.' },
    { kind: 'formula', name: 'Strain transformation (plane strain)', latex: '\\varepsilon_{x\\prime} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta, \\qquad \\tfrac{\\gamma_{x\\prime y\\prime}}{2} = -\\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\sin 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\cos 2\\theta', note: 'earned by the substitution sigma becomes eps, tau becomes gamma/2; eps_y\u2019 follows with both trig terms flipped; on the WS5 state at 30 deg it reads eps_x\u2019 = 11.8981870 micro and gamma_x\u2019y\u2019/2 = −7.4199977 micro-rad.' },
    { kind: 'table', caption: 'The substitution dictionary, entry by entry — how each seat 7.1 object translates into strain language', head: ['Stress world (seat 7.1)', 'Strain world (seat 7.2)', 'The WS5 state, translated', 'Notes'], rows: [
      ['sigma_x', 'eps_x', '3.0 MPa becomes 15.0 micro', 'one-for-one via Hooke'],
      ['sigma_y', 'eps_y', '0 becomes −4.5 micro', 'one-for-one, Poisson carries the sign'],
      ['tau_xy', 'gamma_xy/2', '0.315 MPa becomes 2.0475 micro', 'HALVED — the one asymmetry'],
      ['sigma_avg = (sigma_x+sigma_y)/2', 'eps_avg = (eps_x+eps_y)/2', '1.5 MPa becomes 5.25 micro', 'the circle\u2019s centre, each alphabet'],
      ['R = sqrt(((sigma_x−sigma_y)/2)² + tau_xy²)', 'R_eps = sqrt(((eps_x−eps_y)/2)² + (gamma_xy/2)²)', '1.5327182 MPa becomes 9.9626681 micro', 'same skeleton, halved ordinate inside'],
      ['sigma_1, sigma_2', 'eps_1, eps_2', '3.0327182 / −0.0327182 become 15.2126681 / −4.7126681', 'the principal pair, values differ, DIRECTIONS shared'],
      ['tau_max (in-plane) = R', 'gamma_max/2 (in-plane) = R_eps', '1.5327182 MPa becomes 9.9626681 micro', 'gamma_max = 2R_eps = 19.9253363 micro-rad'],
      ['theta_p, theta_s', 'theta_p, theta_s', '5.9298896 / 50.9298896 deg — identical', 'the direction coincidence, proved below'],
    ] },
    { kind: 'heading', text: 'Building the Strain Circle' },
    { kind: 'para', text: 'The construction is Beer\u2019s plotting rule carried across the dictionary. Given the strain components, plot a point X of abscissa eps_x and ordinate MINUS gamma_xy/2 — for our state X sits at (15.0, −2.0475) — and a point Y of abscissa eps_y and ordinate PLUS gamma_xy/2, at (−4.5, +2.0475). The diameter XY defines the circle: its centre sits at eps_avg = 5.25 micro on the eps axis, and its radius R_eps = 9.9626681 micro follows from the right triangle the half-difference and the halved shear make. Note what the ordinate is: gamma/2, the halved shear — the circle plots the shear STRAIN at half size so that the trigonometry of the stress circle transfers unchanged. Figure F3 draws the construction to scale, 14 pixels per microstrain, nothing exaggerated.' },
    { kind: 'figure', caption: 'Figure F3 — Mohr\u2019s circle for strain constructed honestly to scale: centre 5.25 micro, R_eps 9.9626681 micro, X at (15.0, −2.0475), Y at (−4.5, +2.0475), the principal reads on the eps axis, the 2 theta_p arc, gamma_max = 2R_eps = 19.9253363 as the vertical diameter', svg: somWF3() },
    { kind: 'para', text: 'Figure F3 rewards a slow read, because every geometric feature is a numbered claim. The circle crosses the eps axis at exactly two places, and those crossings ARE the principal strains: eps_1 = 15.2126681 micro where the circle reaches its rightmost point A, and eps_2 = −4.7126681 micro at its leftmost point B — shearing strain is zero on principal planes, which is what the crossings mean. The arc from X to A subtends the angle 2 theta_p = 11.8597791 deg, and half of it — theta_p = 5.9298896 deg — is the physical rotation that carries the x axis onto the first principal direction. The vertical diameter, from D at gamma/2 = +9.9626681 down to E at −9.9626681, has length 2R_eps = 19.9253363 micro-rad: that diameter IS the maximum in-plane shear strain, read at the top of the circle rather than computed. And the two plotted points X and Y sit at HALF the shear — 2.0475, not 4.095 — the dictionary\u2019s warning label drawn in coordinates.' },
    { kind: 'example', title: 'Worked example — the circle walk to 30 deg, both roads in one motion', steps: [
      'The question: the element rotates by theta = 30 deg; what normal and shear strains do the new axes carry?',
      'Circle road: start at X (15.0, −2.0475) and rotate the diameter by DOUBLE the physical angle, 2 theta = 60 deg, counterclockwise on the circle — the double-angle rule the stress circle taught.',
      'The rotated point X\u2019 lands at plotted angle 60 − 11.8597791 = 48.1402209 deg above the eps axis, at abscissa eps_avg + R_eps·cos(48.1402209 deg) = 5.25 + 6.6481870 = 11.8981870 micro.',
      'Its plotted ordinate is R_eps·sin(48.1402209 deg) = 7.4199977 micro, and the plotted ordinate is MINUS gamma_x\u2019y\u2019/2 — so gamma_x\u2019y\u2019/2 = −7.4199977 and gamma_x\u2019y\u2019 = −14.8399954 micro-rad.',
      'Equation road: eps_x\u2019 = 5.25 + 9.75·cos 60 + 2.0475·sin 60 = 11.8981870 micro and gamma_x\u2019y\u2019/2 = −9.75·sin 60 + 2.0475·cos 60 = −7.4199977 micro — identical to seven decimals.',
      'The companion: eps_y\u2019 = 5.25 − 4.875 − 1.7731870 = −1.3981870 micro, and the invariance holds: 11.8981870 + (−1.3981870) = 10.5 = eps_x + eps_y.',
    ], answer: 'At theta = 30 deg: eps_x\u2019 = 11.8981870 micro, eps_y\u2019 = −1.3981870 micro, gamma_x\u2019y\u2019 = −14.8399954 micro-rad — circle road and equation road agree to the last digit, and the sum stays 10.5 micro.' },
    { kind: 'callout', tone: 'warn', title: 'The double-radius trap', text: 'Two halvings guard this lesson, and students drop one or both. Trap one: plotting gamma_xy itself as the ordinate instead of gamma_xy/2 — the circle then reads a radius of 10.5750426 instead of 9.9626681 micro and every principal strain comes out wrong. Trap two: reading gamma_max off the circle as R_eps (9.9626681) instead of the DIAMETER 2R_eps (19.9253363 micro-rad) — the radius is gamma_max/2 precisely because the ordinate was halved; the two halves cancel only when you double back. The discipline: the ordinate is gamma/2 on the way IN, and gamma_max = 2R_eps on the way OUT. Quoting gamma_max = 9.9626683 or thereabouts is the classic exam-wrecker — it is the halving showing up unforgiven at the answer line.' },
    { kind: 'para', text: 'With the construction trusted, the three-angle ladder prices the whole sweep. Three rotations — 15, 30 and 45 deg — are enough to watch every quantity move, and each row below was computed BOTH roads (substitution equations and circle-point read) and verified against the engine pins at seven decimals. The table is this lesson\u2019s answer to seat 7.1\u2019s transformation ladder: same angles, same discipline, strain\u2019s numbers.' },
    { kind: 'table', caption: 'The three-angle ladder in strain language — computed from the WS5 state by BOTH roads, identical at 7 decimals; the invariant sum 10.5 micro holds at every angle', head: ['theta (deg)', 'eps_x\u2019 (micro)', 'eps_y\u2019 (micro)', 'gamma_x\u2019y\u2019/2 (micro-rad)', 'gamma_x\u2019y\u2019 (micro-rad)', 'eps_x\u2019 + eps_y\u2019 (micro)'], rows: [
      ['15', '14.7174977', '−4.2174977', '−3.1018130', '−6.2036260', '10.5'],
      ['30', '11.8981870', '−1.3981870', '−7.4199977', '−14.8399954', '10.5'],
      ['45', '7.2975000', '3.2025000', '−9.7500000', '−19.5000000', '10.5'],
      ['theta_p = 5.9298896', '15.2126681', '−4.7126681', '0', '0', '10.5'],
      ['theta_s = 50.9298896', '5.2500000', '5.2500000', '−9.9626681', '−19.9253363', '10.5'],
    ] },
    { kind: 'formula', name: 'Principal strains and gamma_max', latex: '\\varepsilon_{1,2} = \\varepsilon_{\\text{avg}} \\pm R_\\varepsilon, \\qquad R_\\varepsilon = \\sqrt{\\left(\\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\right)^2 + \\left(\\tfrac{\\gamma_{xy}}{2}\\right)^2}, \\qquad \\gamma_{\\max} = 2R_\\varepsilon', note: 'the strain circle\u2019s reads: 5.25 ± 9.9626681 gives eps_1 = 15.2126681 and eps_2 = −4.7126681 micro, gamma_max = 19.9253363 micro-rad, tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 0.21.' },
    { kind: 'para', text: 'Read the ladder\u2019s shape, not just its cells. The normal strain eps_x\u2019 descends monotonically — 15.0 at rest, 14.7174977 at 15 deg, 11.8981870 at 30 deg, 7.2975000 at 45 deg — trading magnitude for angle while eps_y\u2019 climbs the same amounts, their sum frozen at 10.5 micro: the invariant is not a formula to recite but a visible cancellation. The halved shear sweeps from −2.0475 (the rest ordinate) down through −3.1018130 and −7.4199977 to −9.75 at 45 deg, closing on the radius itself; the full shear gamma_x\u2019y\u2019 at 45 deg reads −19.5 micro-rad, tempting one to call it the maximum — but the last two rows correct that: the true maximum −19.9253363 waits at theta_s = 50.9298896 deg, and 45 deg only reaches 19.5 because the state\u2019s own gamma_xy = 4.095 inflates the true radius under the root — gamma_max = sqrt(19.5² + 4.095²) = 19.9253363, beyond the 45-deg plane\u2019s reach. On the principal rows the shear reads exactly zero — the definition of a principal direction, drawn as a cell.' },

    { kind: 'heading', text: 'One Angle, Two Circles: the Direction Coincidence' },
    { kind: 'para', text: 'Here is the numerical coincidence that opens this lesson\u2019s deepest door. Seat 7.1\u2019s stress circle found its principal direction from tan 2 theta_p = 2·tau_xy/(sigma_x − sigma_y) = 0.63/3.0 = 0.21. This lesson\u2019s strain circle found its principal direction from tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 4.095/19.5 = 0.21. The SAME number 0.21, hence the same 2 theta_p = 11.8597791 deg, hence the same theta_p = 5.9298896 deg. Two independent alphabets, two independent circles, one direction. Is it luck? It cannot be — the same agreement would appear for every state and every isotropic elastic material — so it must be structure, and the structure is Hooke\u2019s law.' },
    { kind: 'figure', caption: 'Figure F4 — The direction coincidence: the stress circle and the strain circle stacked, each carrying the identical 2 theta_p = 11.8597791 deg arc — one direction, 5.9298896 deg, shared', svg: somWF4() },
    { kind: 'para', text: 'Figure F4 stacks the two circles so the shared angle is visible as geometry, not just arithmetic: the red 2-theta_p arc leans at the same inclination off the horizontal on both decks, and the pill between them stamps the shared value. The reason is a two-line proof. Hooke\u2019s law for shear says gamma_xy = tau_xy/G for every pair of rectangular axes — so gamma_xy vanishes on exactly those axes where tau_xy does. A principal direction of STRESS is an axis of zero shear stress; on that same axis the shear STRAIN is therefore zero too, and zero shear strain is the defining property of a principal STRAIN direction. The two definitions land on the same axes, always. Translated into tangents: eps_x − eps_y = (1 + nu)(sigma_x − sigma_y)/E and gamma_xy = tau_xy/G with G = E/(2(1 + nu)) combine to gamma_xy/(eps_x − eps_y) = 2·tau_xy/(sigma_x − sigma_y), the two tangents equal identically — 0.21 equals 0.21 not because these numbers are friendly but because (1 + nu)/G·E cancels itself.' },
    { kind: 'example', title: 'Worked example — the coincidence proved on the WS5 numbers', steps: [
      'Strain road: tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 4.095/19.5 = 0.21 exactly, so 2 theta_p = 11.8597791 deg and theta_p = 5.9298896 deg.',
      'Stress road: tan 2 theta_p = 2·tau_xy/(sigma_x − sigma_y) = 2 × 0.315/3.0 = 0.63/3.0 = 0.21 exactly — the same tangent digit for digit.',
      'The algebra behind it: gamma_xy/(eps_x − eps_y) = (tau_xy/G)/((1 + nu)(sigma_x − sigma_y)/E) = 2·tau_xy/(sigma_x − sigma_y) once G = E/(2(1 + nu)) is substituted — the E\u2019s and (1 + nu)\u2019s cancel identically.',
      'The shear axes agree too: theta_s = theta_p + 45 = 50.9298896 deg in BOTH alphabets, and on those planes the normal reads sit at the centre of each circle — sigma\u2019 = 1.5 MPa and eps\u2019 = 5.25 micro, twin centring moves.',
      'Consequence: a strain rosette bonded to a surface finds principal strain directions; for an isotropic elastic material those ARE the principal stress directions — one measurement answers two alphabets\u2019 questions.',
    ], answer: 'tan 2 theta_p = 0.21 on both roads; theta_p = 5.9298896 deg and theta_s = 50.9298896 deg coincide — the principal stress and strain directions are the same axes, proved from Hooke and G = E/(2(1 + nu)).' },
    { kind: 'para', text: 'The coincidence is worth naming because it carries the chapter\u2019s experimental program. A gauge cannot feel stress; it feels strain. Yet the direction a rosette reports — the theta_p of the strain circle — is simultaneously the theta_p of the stress circle, so the measurement answers the design question\u2019s geometry directly. Only the VALUES then need translation, and that translation is the next section\u2019s Hooke loop. Keep the division of labour clear: geometry comes free from the coincidence; magnitudes cost one pass through E and nu. Every experimental stress analysis in engineering practice runs exactly this two-stage pipeline.' },

    { kind: 'heading', text: 'The Hooke Loop: Strains Hand You the Stresses' },
    { kind: 'para', text: 'Now the loop closes, and it closes on principal strains — which is why the coincidence mattered. On the principal axes the shear vanishes in both alphabets, so each principal direction carries a one-dimensional Hooke law, contaminated only by Poisson\u2019s coupling to its partner: sigma_1 = E(eps_1 + nu·eps_2)/(1 − nu²) and sigma_2 = E(eps_2 + nu·eps_1)/(1 − nu²). The (1 − nu²) in the denominator is the plane-stress bookkeeping for the lateral contraction the free surface allows; the nu·eps partner terms are the mutual interference of the two principal stretches. Feed the pair the strain circle\u2019s crossings and watch seat 7.1 reappear.' },
    { kind: 'figure', caption: 'Figure F5 — The Hooke loop: the eps circle (eps_1 15.2126681, eps_2 −4.7126681 micro) passes through E, nu and (1 − nu²) into the sigma circle (sigma_1 3.0327182, sigma_2 −0.0327182 MPa) — seat 7.1\u2019s circle reproduced exactly', svg: somWF5() },
    { kind: 'example', title: 'Worked example — WS6: the loop closes on seat 7.1\u2019s exact numbers', steps: [
      'Inputs, from the strain circle\u2019s crossings: eps_1 = 15.2126681 micro = 15.2126681e-6 and eps_2 = −4.7126681 micro = −4.7126681e-6.',
      'First member: sigma_1 = E(eps_1 + nu·eps_2)/(1 − nu²) = 200000 × (15.2126681 − 0.3 × 4.7126681)e-6/0.91 = 200000 × 13.7988677e-6/0.91.',
      'The arithmetic lands: sigma_1 = 3.0327182 MPa — digit for digit seat 7.1\u2019s major principal stress, engine-pinned on both sides of the loop.',
      'Second member: sigma_2 = E(eps_2 + nu·eps_1)/(1 − nu²) = 200000 × (−4.7126681 + 4.5638004)e-6/0.91 = −0.0327182 MPa — again seat 7.1\u2019s value exactly.',
      'The radius rides along too: tau_max = (sigma_1 − sigma_2)/2 = E·R_eps/(1 + nu) = 200000 × 9.9626681e-6/1.3 = 1.5327182 MPa — seat 7.1\u2019s circle radius, recovered from strain\u2019s.',
      'The centre as well: sigma_avg = E·eps_avg/(1 − nu) = 200000 × 5.25e-6/0.7 = 1.5 MPa — the whole stress circle is the strain circle after scaling centre by E/(1 − nu) and radius by E/(1 + nu).',
    ], answer: 'sigma_1 = 3.0327182 MPa and sigma_2 = −0.0327182 MPa — the strain circle reproduces seat 7.1\u2019s stress circle EXACTLY: same numbers, two alphabets, the chapter\u2019s hinge.' },
    { kind: 'formula', name: 'The Hooke loop (plane stress)', latex: '\\sigma_1 = \\dfrac{E(\\varepsilon_1 + \\nu\\,\\varepsilon_2)}{1-\\nu^2}, \\qquad \\sigma_2 = \\dfrac{E(\\varepsilon_2 + \\nu\\,\\varepsilon_1)}{1-\\nu^2}', note: 'principal strains in, principal stresses out: on the WS5 state it reads 3.0327182 and −0.0327182 MPa, reproducing seat 7.1 exactly; tau_max = E·R_eps/(1 + nu) = 1.5327182 MPa rides along.' },
    { kind: 'para', text: 'The loop has a second entrance, and practicing engineers use it more often than the first. Given a MEASURED strain state in some arbitrary axes — eps_x, eps_y, gamma_xy straight off the gauges — you need not find principal strains first at all. The inverse Hooke law translates in place: sigma_x = E(eps_x + nu·eps_y)/(1 − nu²), sigma_y = E(eps_y + nu·eps_x)/(1 − nu²), and tau_xy = G·gamma_xy. On the WS5 numbers it lands instantly: sigma_x = 200000 × (15.0 − 1.35)e-6/0.91 = 3.0 MPa, sigma_y = 200000 × (−4.5 + 4.5)e-6/0.91 = 0, and tau_xy = 76923.0769 × 4.095e-6 = 0.315 MPa — the seat 7.1 state recovered without any circle being drawn in either alphabet. The two roads — principalise then loop, or translate in place — are algebraically the same pipeline run in different orders; choose by what the question asks. If it asks for DIRECTIONS, draw the strain circle first and let the coincidence name the angles. If it asks only for the stress COMPONENTS, the inverse law is three lines.' },

    { kind: 'heading', text: 'One Gauge, One Number — and the Honest Limits' },
    { kind: 'para', text: 'Before the limits, the atom. Everything this lesson built — the dictionary, the circle, the coincidence, the loop — compresses into a single sentence: one gauge at one angle reads one number, and both roads agree on it. Bond a single gauge at 30 deg to the WS5 surface and it reports the normal strain in that direction, eps(30) = eps_avg + R_eps·cos(2 theta_p − 60 deg) = 5.25 + 9.9626681 × cos(−48.1402209 deg) = 11.898187 microstrain. The substitution equation road computes the same reading as 5.25 + 9.75·cos 60 + 2.0475·sin 60 = 11.8981870 micro, and the two roads agree to better than 1e-15 — machine precision, one number. Figure F6 stages the element, the gauge line and both roads.' },
    { kind: 'figure', caption: 'Figure F6 — The gauge-at-30 witness: one gauge line at 30 deg on the WS5 element reads 11.898187 micro, both roads agreeing to 1e-15 — the rosette\u2019s atom', svg: somWF6() },
    { kind: 'example', title: 'Worked example — WS9: the single gauge at 30 deg', steps: [
      'Setup: the WS5 state (eps_x 15.0, eps_y −4.5, gamma_xy 4.095 micro) and one gauge bonded at theta = 30 deg; the gauge feels only the NORMAL strain along its grid direction.',
      'Circle road: eps(30) = eps_avg + R_eps·cos(2 theta_p − 2 theta) = 5.25 + 9.9626681 × cos(11.8597791 − 60) = 5.25 + 9.9626681 × cos(−48.1402209 deg).',
      'The cosine evaluates to 6.6481870 of radius: eps(30) = 5.25 + 6.6481870 = 11.898187 microstrain — the engine-pinned WS9 value.',
      'Equation road: eps_x\u2019(30) = 5.25 + 9.75 cos 60 + 2.0475 sin 60 = 5.25 + 4.875 + 1.7731870 = 11.8981870 micro — identical.',
      'Agreement: the two roads differ by less than 1e-15 in double precision — one number, no rounding seam, exactly what the pin bank demands.',
      'Foreshadow: ONE gauge gives one number; THREE gauges at three angles give three equations in the three unknowns eps_x, eps_y, gamma_xy — that inversion is the strain rosette, seat 7.3\u2019s whole subject.',
    ], answer: 'eps(30) = 11.898187 microstrain, both roads agreeing to 1e-15 — one gauge, one equation, one number: the atom from which seat 7.3\u2019s rosettes are built.' },
    { kind: 'para', text: 'Now the honest limits, stated with the same care the numbers got. Two phrases — plane stress and plane strain — sound interchangeable and are not, and this lesson\u2019s own witness is the cleanest place to split them. A state of PLANE STRESS has sigma_z = tau_zx = tau_zy = 0: the thin free surface of the beam carries no stress through its thickness. A state of PLANE STRAIN has eps_z = gamma_zx = gamma_zy = 0: nothing deforms through the thickness. The beam surface point is the FIRST and emphatically not the second: sigma_z = 0, but eps_z = −nu(sigma_x + sigma_y)/E = −0.3 × 3.0/200000 = −4.5 microstrain — the surface sinks through its thickness precisely because Poisson makes stretching x squeeze every perpendicular direction. Plane stress does NOT generally produce plane strain; the witness says so numerically.' },
    { kind: 'para', text: 'Does that spoil Mohr\u2019s circle for strain? Not at all — and saying why separates users from memorisers. The circle consumes only the IN-PLANE components eps_x, eps_y, gamma_xy, and those obey the transformation equations exactly in either setting: the derivation by substitution never once used eps_z. So the strain circle is exact for this plane-stress surface point, exact for a genuinely plane-strain body such as a long dam or tunnel, and exact in between — feed it honest in-plane numbers and it pays honest in-plane answers. What the third dimension changes is the MAXIMUM shear question. The z axis is a principal direction of strain in both settings (Hooke keeps gamma_zx = gamma_zy at zero when the surface is free), so the full three-dimensional read compares three principal strains: here they are eps_1 = 15.2126681, eps_z = −4.5, eps_2 = −4.7126681, and because eps_z = −4.5 sits BETWEEN the other two, the largest circle is still the in-plane one and the absolute maximum shear strain is the in-plane 2R_eps = 19.9253363 micro-rad. Had eps_z fallen outside that span, an out-of-plane circle would have won — the three-dimensional check seat 7.4 will run on the pressure vessel.' },
    { kind: 'para', text: 'One more symmetry deserves its sentence, the deep one. The hydrostatic/deviatoric split lives identically in both alphabets: eps_avg = (eps_x + eps_y)/2 is the volumetric-within-the-plane part that no rotation can move (the invariant sum proves it), just as sigma_avg is the pressure-like part no rotation can move; and the deviatoric remainders — the half-differences and the shears — are the parts the circle actually spins. The centre of the circle is the alphabet\u2019s hydrostatic heartbeat; the radius is its deviatoric muscle. That is WHY the substitution dictionary works at all: rotation acts only on the deviatoric part, and the deviatoric parts of stress and strain obey the same two-term trigonometry. The circle is that sentence, drawn.' },
    { kind: 'terms', items: [
      { term: 'Plane strain', def: 'The state eps_z = gamma_zx = gamma_zy = 0: no deformation through the thickness. Distinct from plane stress (sigma_z = 0); the WS5 beam surface is plane stress with eps_z = −4.5 microstrain, not plane strain.' },
      { term: 'Strain transformation', def: 'The rule set carrying eps_x, eps_y, gamma_xy into axes rotated by theta: obtained from the stress set by the substitution sigma becomes eps, tau becomes gamma/2, with the invariant sum eps_x\u2019 + eps_y\u2019 = eps_x + eps_y riding along at 10.5 micro on the WS5 state.' },
      { term: 'Mohr\u2019s circle for strain', def: 'The circle through X (eps_x, −gamma_xy/2) and Y (eps_y, +gamma_xy/2) on eps-vs-gamma/2 axes: centre eps_avg, radius R_eps = sqrt(((eps_x − eps_y)/2)² + (gamma_xy/2)²); the WS5 circle reads centre 5.25 micro, R_eps 9.9626681 micro.' },
      { term: 'The gamma/2 convention', def: 'The strain circle plots HALF the shearing strain as its ordinate — the one asymmetry in the substitution dictionary — so that gamma_max is read as the DIAMETER 2R_eps; forgetting either half is the double-radius trap.' },
      { term: 'Principal strains', def: 'The extreme normal strains on the shear-free axes: eps_1,2 = eps_avg ± R_eps, here 15.2126681 and −4.7126681 micro, at theta_p = 5.9298896 deg — the same axes as the principal stresses.' },
      { term: 'Maximum in-plane shear strain', def: 'gamma_max = 2R_eps = 19.9253363 micro-rad, read as the circle\u2019s vertical diameter at theta_s = 50.9298896 deg, where both normal strains sit at eps_avg = 5.25 micro.' },
      { term: 'The Hooke loop', def: 'The translation from principal strains to principal stresses: sigma_1,2 = E(eps_1,2 + nu·eps_partner)/(1 − nu²); on the WS5 state it returns 3.0327182 and −0.0327182 MPa, seat 7.1\u2019s circle exactly.' },
      { term: 'Direction coincidence', def: 'The principal strain and principal stress axes coincide because gamma_xy = tau_xy/G vanishes wherever tau_xy does: tan 2 theta_p = 0.21 by both roads, theta_p = 5.9298896 deg shared — the hinge that lets strain measurements answer stress-direction questions.' },
    ] },
    { kind: 'exercises', title: 'Seat 7.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Translate the seat 7.1 stress state (sigma_x = 3.0 MPa, sigma_y = 0, tau_xy = 0.315 MPa) into strain language using the carried register E = 200 GPa, nu = 0.30, G = 76923.0769 MPa, and verify that gamma_xy comes out exact.', solution: [
          'eps_x = sigma_x/E = 3.0/200000 = 15.0 microstrain — the one-dimensional Hooke read on the x fibre.',
          'eps_y = −nu·sigma_x/E = −0.30 × 15.0 = −4.5 microstrain — Poisson contracts the unstressed y fibre.',
          'gamma_xy = tau_xy/G = 0.315/76923.0769 = 4.095 micro-rad, and the division is EXACT because the carried G makes 1/G = 13e-6 per MPa: 0.315 × 13 = 4.095.',
          'Check the dictionary\\u2019s warning: the circle\\u2019s shear ordinate is gamma_xy/2 = 2.0475 micro, NOT 4.095 — the halving starts here.',
          'The WS5 register is complete: 15.0, −4.5, 4.095 micro — the three numbers every later row of this lesson consumes.',
        ], answer: 'eps_x = 15.0 microstrain, eps_y = −4.5 microstrain, gamma_xy = 4.095 micro-rad exactly (1/G = 13e-6 per MPa); the circle ordinate is gamma_xy/2 = 2.0475 micro.' },
        { q: 'From the strain circle\\u2019s centre 5.25 micro and radius R_eps = 9.9626681 micro alone, quote the principal strains, the maximum in-plane shear strain, and the normal strain carried by the planes of maximum shear.', solution: [
          'Principal strains sit at the eps-axis crossings: eps_1 = centre + radius = 5.25 + 9.9626681 = 15.2126681 micro.',
          'eps_2 = centre − radius = 5.25 − 9.9626681 = −4.7126681 micro — the circle\\u2019s two honest extremes.',
          'Maximum in-plane shear strain: gamma_max = 2R_eps = 19.9253363 micro-rad — the DIAMETER, not the radius; the halved ordinate makes the doubling mandatory.',
          'On the max-shear planes (theta_s = 50.9298896 deg) both normal strains sit at the centre: eps\\u2019 = 5.25 micro each — the strain twin of sigma\\u2019 = sigma_avg = 1.5 MPa on the stress circle\\u2019s shear planes.',
          'Structure to notice: the shear planes carry no extreme normal strain, and the principal planes carry no shear — the circle\\u2019s geometry is the statement.',
        ], answer: 'eps_1 = 15.2126681 micro, eps_2 = −4.7126681 micro, gamma_max = 2R_eps = 19.9253363 micro-rad, and eps\\u2019 = 5.25 micro on every max-shear plane.' },
        { q: 'State the substitution dictionary in one sentence, then apply it: write the strain-transformation equation for eps_x\\u2019 by translating the stress equation term by term, and identify which term rides where tau_xy sat.', solution: [
          'The dictionary in one sentence: replace every normal stress by the corresponding normal strain, and every shearing stress by HALF the corresponding shearing strain — sigma becomes eps, tau becomes gamma/2, nothing else moves.',
          'The stress template: sigma_x\\u2019 = (sigma_x + sigma_y)/2 + (sigma_x − sigma_y)/2·cos 2theta + tau_xy·sin 2theta.',
          'Translate term by term: the average term becomes (eps_x + eps_y)/2 = 5.25 micro; the difference term becomes (eps_x − eps_y)/2 = 9.75 micro; the sine term\\u2019s tau_xy becomes (gamma_xy/2)·sin 2theta — the HALVED shear rides exactly where tau_xy sat.',
          'Result: eps_x\\u2019 = 5.25 + 9.75·cos 2theta + 2.0475·sin 2theta (micro) — the WS5 state\\u2019s own transformation machine.',
          'Instant use at theta = 15 deg: 5.25 + 9.75 × 0.8660254 + 2.0475 × 0.5 = 14.7174977 micro — the ladder\\u2019s first rung, computed before the circle is even drawn.',
        ], answer: 'sigma becomes eps and tau becomes gamma/2; eps_x\\u2019 = 5.25 + 9.75 cos 2theta + 2.0475 sin 2theta micro, with (gamma_xy/2) riding where tau_xy sat; at 15 deg it reads 14.7174977 micro.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Inversion: one gauge bonded at 30 deg to the WS5 surface reads 11.898187 microstrain, and the normal strains are known to be eps_x = 15.0 and eps_y = −4.5 micro. Recover gamma_xy from the single reading.', solution: [
          'One gauge gives one equation: eps(30) = eps_avg + ((eps_x − eps_y)/2)·cos 60 + (gamma_xy/2)·sin 60.',
          'Known pieces: eps_avg = 5.25 micro, (eps_x − eps_y)/2 = 9.75 micro, cos 60 = 0.5, sin 60 = 0.8660254.',
          'Solve for the halved shear: (gamma_xy/2) = (11.898187 − 5.25 − 9.75 × 0.5)/0.8660254 = (11.898187 − 10.125)/0.8660254 = 1.773187/0.8660254 = 2.0475 micro.',
          'Undouble: gamma_xy = 2 × 2.0475 = 4.095 micro-rad — the WS5 value recovered from one inclined reading.',
          'Moral: the halving convention works both directions — invert a normal reading and the shear arrives halved, ready to be doubled once, not twice.',
        ], answer: 'gamma_xy = 4.095 micro-rad, from (gamma_xy/2) = (11.898187 − 10.125)/0.8660254 = 2.0475 micro.' },
        { q: 'Compute the full transformed state at theta = 45 deg, and then answer honestly: is gamma_x\\u2019y\\u2019 at 45 deg the maximum in-plane shear strain? Quantify the gap.', solution: [
          'At 45 deg the trigonometry collapses: cos 90 = 0 and sin 90 = 1, so eps_x\\u2019 = 5.25 + 2.0475 = 7.2975 micro and eps_y\\u2019 = 5.25 − 2.0475 = 3.2025 micro.',
          'The halved shear: gamma_x\\u2019y\\u2019/2 = −9.75 × 1 + 0 = −9.75 micro, so gamma_x\\u2019y\\u2019 = −19.5 micro-rad — equal and opposite to the x-y normal-strain difference.',
          'The tempting claim: 19.5 is the max. The correction: gamma_max = 2R_eps = sqrt((eps_x − eps_y)² + gamma_xy²) = sqrt(19.5² + 4.095²) = 19.9253363 micro-rad.',
          'The gap is 19.9253363 − 19.5 = 0.4253363 micro-rad — real, measurable, and entirely caused by the state\\u2019s own gamma_xy = 4.095 feeding the radius under the root.',
          'The honest rule: gamma at 45 deg equals −(eps_x − eps_y) ALWAYS, but it equals gamma_max only when gamma_xy = 0; the maximum lives at theta_s = theta_p + 45 = 50.9298896 deg, not at 45.',
        ], answer: 'eps_x\\u2019 = 7.2975, eps_y\\u2019 = 3.2025 micro, gamma_x\\u2019y\\u2019 = −19.5 micro-rad — close to but NOT gamma_max = 19.9253363; the gap 0.4253363 is gamma_xy\\u2019s fingerprint.' },
        { q: 'The Hooke one-step: from the strain circle\\u2019s principal strains eps_1 = 15.2126681 and eps_2 = −4.7126681 micro, compute both principal stresses at the surface, and say what property of the principal axes lets you use a two-term formula.', solution: [
          'On principal axes the shear strain is zero, so Hooke\\u2019s plane-stress pair applies with no shear coupling: sigma_1 = E(eps_1 + nu·eps_2)/(1 − nu²) and sigma_2 = E(eps_2 + nu·eps_1)/(1 − nu²).',
          'First member: eps_1 + nu·eps_2 = 15.2126681 − 0.3 × 4.7126681 = 13.7988677 micro, and sigma_1 = 200000 × 13.7988677e-6/0.91 = 3.0327182 MPa.',
          'Second member: eps_2 + nu·eps_1 = −4.7126681 + 4.5638004 = −0.1488677 micro, and sigma_2 = 200000 × (−0.1488677e-6)/0.91 = −0.0327182 MPa.',
          'Both are seat 7.1\\u2019s pinned values digit for digit — the loop closes exactly, not approximately.',
          'The property that licensed the two-term form: PRINCIPAL axes carry zero shear strain, so each direction obeys a one-dimensional law with only Poisson\\u2019s lateral coupling left; off the principal axes you would need the full inverse set including tau_xy = G·gamma_xy.',
        ], answer: 'sigma_1 = 3.0327182 MPa, sigma_2 = −0.0327182 MPa — seat 7.1\\u2019s exact stresses, licensed by the zero shear strain on the principal axes.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two-road check at theta = 15 deg: transform the WS5 state by the substitution equations AND by walking the strain circle, quote all six numbers, and verify the invariance. (Solution figure attached.)', figures: [{ caption: 'The WS5 strain circle with the ladder points at 15, 30 and 45 deg: the 15-deg point reads eps 14.7174977 micro with halved shear −3.1018130, and the invariant sum 10.5 holds at every angle.', svg: somWSol1() }], solution: [
          'Equation road: eps_x\\u2019 = 5.25 + 9.75·cos 30 + 2.0475·sin 30 = 5.25 + 8.4437477 + 1.02375 = 14.7174977 micro.',
          'Equation road, companions: eps_y\\u2019 = 5.25 − 8.4437477 − 1.02375 = −4.2174977 micro; gamma_x\\u2019y\\u2019/2 = −9.75·sin 30 + 2.0475·cos 30 = −4.875 + 1.7731870 = −3.1018130 micro, gamma_x\\u2019y\\u2019 = −6.2036260 micro-rad.',
          'Circle road: the plotted point X\\u2019 sits at plotted angle 2 theta − 2 theta_p = 30 − 11.8597791 = 18.1402209 deg above the eps axis; its abscissa is 5.25 + 9.9626681·cos(18.1402209 deg) = 14.7174977 micro — identical.',
          'Circle road, ordinate: R_eps·sin(18.1402209 deg) = 3.1018130 micro is the PLOTTED ordinate, which is −gamma_x\\u2019y\\u2019/2, so gamma_x\\u2019y\\u2019/2 = −3.1018130 — identical again; the two roads disagree by at most 1e-15 in double precision.',
          'Invariance: 14.7174977 + (−4.2174977) = 10.5 micro = eps_x + eps_y — the trace holds, as the solution figure\\u2019s caption stamps.',
        ], answer: 'eps_x\\u2019 = 14.7174977, eps_y\\u2019 = −4.2174977 micro, gamma_x\\u2019y\\u2019/2 = −3.1018130 (gamma = −6.2036260 micro-rad) by BOTH roads; the sum stays 10.5 micro.' },
        { q: 'Prove the strain circle reproduces seat 7.1\\u2019s stress circle WHOLESALE: map the centre and the radius through Hooke, and check both mapped values against the engine-pinned stress circle.', solution: [
          'The centre maps through the plane-stress trace: sigma_avg = E(eps_x + eps_y)/(2(1 − nu)) = E·eps_avg/(1 − nu) = 200000 × 5.25e-6/0.7 = 1.5 MPa — seat 7.1\\u2019s centre exactly.',
          'The radius maps through the shear law: R_sigma = E·R_eps/(1 + nu) = 200000 × 9.9626681e-6/1.3 = 1.5327182 MPa — seat 7.1\\u2019s radius exactly.',
          'Cross-check the extremes: sigma_1 = 1.5 + 1.5327182 = 3.0327182 MPa and sigma_2 = 1.5 − 1.5327182 = −0.0327182 MPa — the pinned principal pair, recovered from strain\\u2019s circle without ever drawing a stress circle.',
          'Why the denominators differ: the centre lives on the volumetric (trace) part, scaled by E/(1 − nu); the radius lives on the deviatoric (shape-changing) part, scaled by E/(1 + nu) — the hydrostatic/deviatoric split mapping each half by its own modulus.',
          'Consequence worth carrying: E·gamma_max/(2(1 + nu)) = 1.5327182 MPa is tau_max — a strain measurement alone prices the maximum shear stress, one division.',
        ], answer: 'Centre maps by E/(1 − nu): 1.5 MPa; radius maps by E/(1 + nu): 1.5327182 MPa — seat 7.1\\u2019s stress circle reproduced wholesale from strain\\u2019s.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Judgment call: is the WS5 beam-surface state plane strain or plane stress? Compute eps_z, decide where it sits among the three principal strains, and conclude whether the in-plane gamma_max is the ABSOLUTE maximum shear strain.', solution: [
          'The surface is free: sigma_z = 0 — the state is PLANE STRESS by the stress alphabet.',
          'But Hooke does not freeze the thickness: eps_z = −nu(sigma_x + sigma_y)/E = −0.3 × 3.0/200000 = −4.5 microstrain — NOT zero, so the state is emphatically NOT plane strain.',
          'The three principal strains: eps_1 = 15.2126681, eps_z = −4.5, eps_2 = −4.7126681 micro — and eps_z = −4.5 sits BETWEEN eps_2 = −4.7126681 and eps_1.',
          'The absolute maximum shear strain is the largest circle\\u2019s diameter: since the in-plane span eps_1 − eps_2 = 19.9253363 micro-rad exceeds the out-of-plane spans (15.2126681 − (−4.5) = 19.7126681 and (−4.5) − (−4.7126681) = 0.2126681), the IN-PLANE gamma_max IS the absolute maximum.',
          'The margin was thin: 19.9253363 against 19.7126681 — had the shear been slightly smaller, the x-z circle would have won; the three-dimensional check is never decoration.',
        ], answer: 'Plane stress (sigma_z = 0) with eps_z = −4.5 microstrain, not plane strain; eps_z is the middle principal strain, so the in-plane gamma_max = 19.9253363 micro-rad IS the absolute maximum — narrowly, over the x-z circle\\u2019s 19.7126681.' },
        { q: 'Margin audit by the strain road alone: from the measured principal strains (15.2126681 and −4.7126681 micro), run the Hooke loop to sigma_1, and price the margin to yield against sigma_y = 250 MPa. (Solution figure attached.)', figures: [{ caption: 'The eps-to-sigma loop for the margin audit: principal strains 15.2126681 / −4.7126681 micro pass through Hooke and (1 − nu²) into sigma_1 = 3.0327182 MPa, and the margin to the 250 MPa yield reads 246.9672818 MPa.', svg: somWSol2() }], solution: [
          'Loop the major strain: sigma_1 = 200000 × (15.2126681 − 0.3 × 4.7126681)e-6/0.91 = 3.0327182 MPa — the pinned value.',
          'Loop the minor strain: sigma_2 = −0.0327182 MPa — nearly zero, but the loop keeps its sign honest.',
          'Margin: sigma_y − sigma_1 = 250 − 3.0327182 = 246.9672818 MPa — the engine-pinned WS1 margin, now reached WITHOUT seat 7.1\\u2019s stress circle.',
          'The two roads agree because they must: strains determine stresses uniquely through Hooke, so any honest strain road lands on the same margin the stress road found.',
          'Design reading: the surface works at 3.0327182 MPa of its 250 MPa capacity — about 1.2 percent of yield — so the strain alphabet\\u2019s small numbers are not small safety; they are just a different unit system on the same physics.',
        ], answer: 'sigma_1 = 3.0327182 MPa by the strain road; margin = 246.9672818 MPa — identical to seat 7.1\\u2019s stress-road margin, as uniqueness demands.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Carried-register integration: the bank\\u2019s uniaxial limit state (sigma_x = 3.0 MPa alone, tau_xy = 0 — the plateau register of seat 7.1) translated into strain language. Build its strain circle completely and compare it with the WS5 circle: what changed, what did not?', solution: [
          'Translate: eps_x = 3.0/200000 = 15.0 micro, eps_y = −0.3 × 15.0 = −4.5 micro, gamma_xy = 0/76923.0769 = 0 — Poisson survives, the shear dies.',
          'Circle: centre = (15.0 − 4.5)/2 = 5.25 micro, radius = (15.0 − (−4.5))/2 = 9.75 micro — no shear term under the root.',
          'Reads: eps_1 = 15.0, eps_2 = −4.5 micro; theta_p = 0 (the x axis is already principal — uniaxial states are born principal); gamma_max = 2 × 9.75 = 19.5 micro-rad at theta_s = 45 deg.',
          'Compare with WS5: the CENTRE is identical, 5.25 micro in both — because eps_avg tracks the trace, and the trace (eps_x + eps_y = 10.5) is the same in both states.',
          'The radius alone grew, 9.75 to 9.9626681 micro, and only because gamma_xy = 4.095 slid under the root: sqrt(9.75² + 2.0475²) — the shear is the entire difference between the two circles, the centre never moved.',
        ], answer: 'Plateau strain circle: centre 5.25 micro, R_eps 9.75 micro, eps_1 = 15.0, eps_2 = −4.5 micro, theta_p = 0, gamma_max = 19.5 micro-rad at 45 deg — same centre as WS5, radius inflated 9.75 to 9.9626681 by the shear alone.' },
        { q: 'The pretend rosette: read the WS5 state at 0, 45 and 90 deg — eps_a = 15.0, eps_b = 7.2975, eps_c = −4.5 micro — and run seat 7.3\\u2019s rosette algebra BACKWARDS to recover the full strain state, verifying every element against the bank.', solution: [
          'The three readings are genuine members of the WS5 family: eps(0) = eps_x = 15.0; eps(45) = eps_avg + (gamma_xy/2) = 5.25 + 2.0475 = 7.2975; eps(90) = eps_y = −4.5 micro.',
          'Rosette algebra: eps_x = eps_a = 15.0 and eps_y = eps_c = −4.5 fall out directly — the two normal components were the easy readings.',
          'The shear from the bisector: gamma_xy = 2·eps_b − eps_a − eps_c = 2 × 7.2975 − 15.0 + 4.5 = 14.595 − 10.5 = 4.095 micro-rad — the WS5 value, recovered from three normal readings that contain no shear gauge.',
          'Why it works: the 45-deg reading is the bisector strain, and the bisector carries the shear\\u2019s whole signature — gamma_xy = 2·eps(45) − eps(0) − eps(90) is the inversion seat 7.3 will run for real gauges.',
          'The recovered state (15.0, −4.5, 4.095 micro) is the WS5 register exactly: the pretend rosette closes on the bank, and the real one in seat 7.3 is this computation wearing wires.',
        ], answer: 'eps_x = 15.0, eps_y = −4.5 micro from the 0/90 readings; gamma_xy = 2 × 7.2975 − 15.0 + 4.5 = 4.095 micro-rad from the bisector — the full WS5 state recovered rosette-style.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The derivation essay: derive the strain-transformation set from the stress set by the substitution dictionary, verify the set on the WS5 state at one angle of your choice by both roads, close the Hooke loop to reproduce seat 7.1\\u2019s stress circle, and finish with the plane-stress/plane-strain verdict on the witness surface. Every number quoted must be engine-pinned or double-precision verified.', solution: [
          'Dictionary: sigma becomes eps, tau becomes gamma/2 — applied to seat 7.1\\u2019s template it yields eps_x\\u2019 = (eps_x + eps_y)/2 + (eps_x − eps_y)/2·cos 2theta + (gamma_xy/2)·sin 2theta, the companion eps_y\\u2019 with both trig terms flipped, and gamma_x\\u2019y\\u2019/2 = −(eps_x − eps_y)/2·sin 2theta + (gamma_xy/2)·cos 2theta; adding the first two members proves the invariant eps_x\\u2019 + eps_y\\u2019 = eps_x + eps_y = 10.5 micro on the WS5 state at every angle.',
          'Verification at theta = 30 deg: equation road gives eps_x\\u2019 = 5.25 + 4.875 + 1.7731870 = 11.8981870 micro, eps_y\\u2019 = −1.3981870 micro, gamma_x\\u2019y\\u2019/2 = −7.4199977 micro; circle road from X (15.0, −2.0475) rotated 60 deg lands at plotted angle 48.1402209 deg reading abscissa 11.8981870 and ordinate 7.4199977 — the two roads agree to 1e-15.',
          'The circle\\u2019s own register: centre eps_avg = 5.25 micro, R_eps = sqrt(9.75² + 2.0475²) = 9.9626681 micro, eps_1 = 15.2126681, eps_2 = −4.7126681 micro, gamma_max = 2R_eps = 19.9253363 micro-rad, theta_p = 5.9298896 deg from tan 2 theta_p = 4.095/19.5 = 0.21.',
          'The Hooke loop closes: sigma_1 = 200000 × (15.2126681 − 1.4138004)e-6/0.91 = 3.0327182 MPa and sigma_2 = −0.0327182 MPa — seat 7.1\\u2019s stress circle digit for digit; equivalently the centre maps by E/(1 − nu) to 1.5 MPa and the radius by E/(1 + nu) to 1.5327182 MPa.',
          'The verdict: the witness surface is plane STRESS (sigma_z = 0) and NOT plane strain — eps_z = −nu(sigma_x + sigma_y)/E = −4.5 microstrain — yet Mohr\\u2019s circle for strain stays exact because it consumes only in-plane components; and since eps_z = −4.5 sits between eps_1 and eps_2, the in-plane gamma_max = 19.9253363 micro-rad is also the absolute maximum, though only narrowly over the x-z circle\\u2019s 19.7126681.',
          'The essay\\u2019s one-sentence moral: one substitution, one halving, one loop — the entire seat 7.1 grammar repeats in strain language, and the principal strains hand back the principal stresses exactly.',
        ], answer: 'The substitution set with its 10.5-micro invariant, verified at 30 deg (11.8981870 / −1.3981870 / −7.4199977, both roads to 1e-15); the circle reads 5.25 / 9.9626681 / 15.2126681 / −4.7126681 / 19.9253363 at theta_p 5.9298896 deg; the Hooke loop returns 3.0327182 and −0.0327182 MPa; the surface is plane stress with eps_z = −4.5 micro, in-plane gamma_max absolute.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 7.2 check', items: [
      { q: 'On Mohr\u2019s circle for strain, the point X for the WS5 state (eps_x = 15.0, gamma_xy = 4.095 micro-rad) is plotted at…', options: [
        '(15.0, −4.095) — the full shearing strain as the ordinate, exactly as the stress circle plotted tau_xy',
        '(15.0, −2.0475) — abscissa eps_x, ordinate MINUS half the shearing strain: the gamma/2 convention',
        '(15.0, +2.0475) — the halved shear, but with the sign flipped positive like the stress circle\u2019s X',
        '(15.0, +4.095) — the full shear, plotted positive because strain reverses the stress convention',
        '(9.75, −2.0475) — the half-difference of the normal strains on the abscissa, shear ordinate halved',
      ], answer: 1, explain: 'The strain circle plots X at (eps_x, −gamma_xy/2): abscissa 15.0, ordinate −4.095/2 = −2.0475 micro — the halving is the one asymmetry the whole lesson leans on, and the minus sign matches Beer\u2019s plotting rule in BOTH alphabets. Option 0 drops the half: plotting the full shear inflates the circle\u2019s radius to sqrt(9.75² + 4.095²) and corrupts every downstream read. Option 2 keeps the half but flips the sign — with +2.0475 the X point would sit above the axis and the principal direction would come out mirrored. Option 3 compounds both errors at once, full shear and flipped sign. Option 4 swaps the abscissa for the half-difference 9.75 — that number lives under the radius formula, not on the X point\u2019s abscissa, which is the plain normal strain eps_x.' },
      { q: 'The principal STRAIN directions and principal STRESS directions coincide because…', options: [
        'the two circles happen to share their centre value: 5.25 micro and 1.5 MPa agree after unit conversion',
        'the transformation equations are form-identical in both alphabets, so every angle transforms identically',
        'Hooke\u2019s shear law gamma_xy = tau_xy/G makes the shear strain vanish on exactly the axes where the shear stress vanishes — and each kind of principal direction is defined by that vanishing',
        'the principal strains are proportional to the principal stresses through E alone, so the directions scale together',
        'Mohr constructed both circles with the same double-angle rule, so the coincidence is a plotting convention',
      ], answer: 2, explain: 'The proof is two lines: gamma_xy = tau_xy/G on EVERY pair of rectangular axes, so gamma_xy = 0 precisely where tau_xy = 0; a principal stress axis is a zero-shear-stress axis, a principal strain axis is a zero-shear-strain axis, and the same axes satisfy both — tan 2 theta_p = 0.21 by both roads at this seat. Option 1 stops one step short: form-identical equations alone would still allow different principal angles, because the inputs differ — it is the Hooke coupling of the shears that welds the axes, not the shared algebra. Option 0 numerology: 5.25 micro and 1.5 MPa map through E/(1 − nu), a coincidence of THIS state, and centres never determine directions anyway. Option 3 drops Poisson: the mapping is E, nu and (1 − nu²) together, and proportionality of VALUES is not even the claim — the claim is shared axes. Option 4 inverts cause and effect: the double-angle rule is the drawing convention that works BECAUSE the directions coincide, not the reason they do.' },
      { q: 'Closing the Hooke loop on the strain circle\u2019s principal strains (eps_1 = 15.2126681, eps_2 = −4.7126681 micro) yields sigma_1 = …', options: [
        '15.2126681 MPa — the strain value wearing a stress hat, no E and no (1 − nu²)',
        '3.0327182 MPa — E(eps_1 + nu·eps_2)/(1 − nu²), seat 7.1\u2019s major principal stress digit for digit',
        '1.5 MPa — the number the loop centres on',
        '3.0 MPa — the uniaxial read, ignoring the nu·eps_2 coupling in the numerator',
        '0.315 MPa — the shear stress, recovered from the loop\u2019s radius',
      ], answer: 1, explain: 'The loop\u2019s first member: eps_1 + nu·eps_2 = 15.2126681 − 0.3 × 4.7126681 = 13.7988677 micro, times E = 200000 MPa, divided by 1 − nu² = 0.91, lands on 3.0327182 MPa — exactly the pinned seat 7.1 value, which is the chapter\u2019s hinge. Option 0 quotes the strain as if stresses and strains shared units — 15.2126681 is microstrain, and the E and (1 − nu²) bookkeeping is the whole conversion. Option 2 names the loop\u2019s CENTRE, E·eps_avg/(1 − nu) = 1.5 MPa, not its principal extreme. Option 3 drops the Poisson term nu·eps_2 = −1.4138004 micro: without it the loop returns 3.3434435 rather than the pinned 3.0327182 — the minor principal strain visibly couples in. Option 4 recovers the wrong kind of number: 0.315 MPa is tau_xy of the state, and the loop on principal strains carries no shear at all — the max shear stress 1.5327182 MPa, not 0.315, is what the loop\u2019s radius maps to.' },
      { q: 'The WS5 beam-surface point: which statement is the honest one?', options: [
        'It is plane strain, because sigma_z = 0 on any free surface',
        'It is plane strain, because the element is thin compared with the beam\u2019s 200 mm depth',
        'eps_z = −4.5 microstrain there, which proves Mohr\u2019s circle for strain fails at surface points',
        'It is plane strain, because plane stress and plane strain are the same condition in two notations',
        'It is plane STRESS (sigma_z = 0) whose eps_z = −4.5 microstrain is NOT zero — and Mohr\u2019s circle for strain still applies exactly, because it consumes only the in-plane components',
      ], answer: 4, explain: 'The free surface enforces sigma_z = 0 (plane STRESS), but Hooke lets the thickness breathe: eps_z = −nu(sigma_x + sigma_y)/E = −0.3 × 3.0/200000 = −4.5 microstrain, so the state is NOT plane strain — the two conditions are genuinely different, and the witness says so numerically. Option 0 confuses the two alphabets: sigma_z = 0 is the plane-stress criterion and says nothing about eps_z. Option 1 invents a thickness rule — plane strain is a statement about strain components, not element slenderness, and thin elements under in-plane load are the classic plane-STRESS case. Option 2 overcorrects: a nonzero eps_z does not invalidate the circle, which never consumed eps_z — the in-plane transformation is exact either way. Option 3\u2019s twin error dressed as a definition: the conditions differ in which COMPONENTS vanish, not in notation. Option 4 is the honest verdict, and it also fixes the 3-D follow-up: here eps_z = −4.5 sits between eps_1 and eps_2, so the in-plane gamma_max remains the absolute maximum.' },
      { q: 'The maximum in-plane shear strain of the WS5 state, read from the strain circle, is…', options: [
        '9.9626681 micro-rad — the radius, quoted as the maximum',
        '15.2126681 micro-rad — the major principal strain, the circle\u2019s largest abscissa',
        '19.5000000 micro-rad — eps_x − eps_y, valid because the 45-deg planes always carry the maximum',
        '19.9253363 micro-rad — the DIAMETER 2R_eps, read at theta_s = 50.9298896 deg where both normal strains sit at eps_avg = 5.25 micro',
        '4.095 micro-rad — the state\u2019s own shear component, unchanged by the rotation',
      ], answer: 3, explain: 'The strain circle plots gamma/2 as its ordinate, so the radius R_eps = 9.9626681 micro is HALF the maximum in-plane shear strain, and gamma_max = 2R_eps = 19.9253363 micro-rad — the full vertical diameter, reached at theta_s = theta_p + 45 = 50.9298896 deg with both normal strains centred at eps_avg = 5.25 micro. Option 0 is the double-radius trap: the halved ordinate means the radius alone is gamma_max/2, and quoting it as the maximum halves the answer. Option 1 reads the wrong extremum: 15.2126681 micro is the largest NORMAL strain, an abscissa, not a shear. Option 2 quotes the 45-deg value eps_x − eps_y = 19.5 — real, but short of the maximum by 0.4253363 micro-rad precisely because this state\u2019s gamma_xy = 4.095 feeds the radius under the root; only when gamma_xy = 0 does the 45-deg plane carry the maximum. Option 4 forgets that gamma_xy transforms: the component 4.095 belongs to the x-y axes and the transformed shear reaches −19.9253363 at theta_s — components are not invariants.' },
    ] },
  ],
}

/* ==================== seat 7.3 (som703) ==================== */


// seat 7.3 (som703), ENG RUN 29 RELAUNCH (task 6-cR), every number rides
// SM_CH07_MASTER_PLAN WS5/WS6/WS7/WS8/WS9 engine pins (pin_check_sm7.py
// 138/138 GREEN); new exercise gauge angles python-verified at 7 decimals
// (/tmp/verify703.py — both roads agree to 1e-15), helper family somX
// (c703, f703), STUDY-NEVER-REPRODUCE absolute (Beer 7e sec 7.13 concepts
// only, no book numbers or text).

// ------------------------------------------------------------------
// helper family somX — palette c703, font f703 (seat 7.3 only)
// ------------------------------------------------------------------
const c703 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f703 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somXSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somXTxt = (x: number, y: number, s: string, size = 13, color = c703.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f703}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somXLine = (x1: number, y1: number, x2: number, y2: number, color = c703.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somXRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somXCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somXDot = (x: number, y: number, color = c703.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somXPoly = (pts: [number, number][], color = c703.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somXArrow = (x1: number, y1: number, x2: number, y2: number, color = c703.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somXLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges light disc with dark digit r >= 11, pills width-computed generous
const somXBadge = (cx: number, cy: number, label: string): string =>
  somXCirc(cx, cy, 11, c703.panel, c703.ink, 1.5) + somXTxt(cx, cy + 3.5, label, 10.5, c703.ink, 'middle', '700')
const somXPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c703.panel}" stroke="${c703.ink}" stroke-width="1.5"/>` + somXTxt(cx, y + size + 4, s, size, c703.ink, 'middle', '700')
}
// seat-local: a serpentine gauge filament drawn along a direction from O
const somXGauge = (ox: number, oy: number, angDeg: number, len: number, color = c703.amber): string => {
  const a = (angDeg * Math.PI) / 180
  const ux = Math.cos(a), uy = -Math.sin(a)
  const px = -uy, py = ux
  const pts: [number, number][] = []
  const n = 7
  pts.push([ox, oy])
  for (let i = 0; i < n; i++) {
    const s = (len / n) * i
    const e = (len / n) * (i + 1)
    const off = i % 2 === 0 ? 2.6 : -2.6
    pts.push([ox + ux * s + px * off, oy + uy * s + py * off])
    pts.push([ox + ux * e + px * off, oy + uy * e + py * off])
  }
  return somXPoly(pts, color, 2.2)
}

// ------------------------------------------------------------------
// six body figures somXF1..somXF6
// ------------------------------------------------------------------
const somXF1 = (): string => {
  const g: string[] = []
  g.push(somXTxt(340, 20, 'THE BONDED GAUGE — GRID, BACKING, LEADS', 12, c703.ink))
  // specimen surface
  g.push(somXRect(60, 208, 400, 30, c703.panel, c703.ink))
  for (const x of [76, 106, 136, 166, 196, 226, 256, 286, 316, 346, 376]) g.push(somXLine(x, 238, x - 10, 208 + 30, c703.sep, 1))
  g.push(somXTxt(260, 256, 'specimen surface (the free surface — plane stress)', 10.5, c703.mid))
  // backing
  g.push(somXRect(130, 150, 260, 44, c703.white, c703.ink, 1.8, 3))
  g.push(somXTxt(260, 144, 'paper backing', 10.5, c703.mid, 'middle', '700'))
  // serpentine grid (horizontal lines, U-turns at the ends)
  const rows = [160, 169, 178]
  const ser: [number, number][] = [[160, rows[0]]]
  for (let i = 0; i < rows.length; i++) {
    ser.push([358, rows[i]])
    if (i < rows.length - 1) ser.push([358, rows[i + 1]])
    else ser.push([160, rows[i]])
  }
  g.push(somXPoly(ser, c703.amber, 2.4))
  // leads
  g.push(somXLine(160, rows[0], 96, rows[0], c703.amber, 2), somXDot(96, rows[0], c703.amber, 3.5))
  g.push(somXLine(358, rows[2], 424, rows[2], c703.amber, 2), somXDot(424, rows[2], c703.amber, 3.5))
  g.push(somXTxt(78, 142, 'leadwire', 9.5, c703.amber, 'start', '700'))
  g.push(somXTxt(440, 192, 'leadwire', 9.5, c703.amber, 'end', '700'))
  g.push(somXTxt(244, 130, 'metallic grid — the sensitive length', 11, c703.amber, 'middle', '700'))
  // measurement axis arrow
  g.push(somXArrow(150, 286, 380, 286, c703.teal, 2.2))
  g.push(somXTxt(265, 302, 'grid axis = the ONE direction this gauge reads', 10.5, c703.teal, 'middle', '700'))
  // right column: the electrical story
  g.push(somXLine(470, 60, 470, 280, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(575, 60, 'THE ELECTRICAL STORY', 12, c703.ink))
  g.push(somXTxt(575, 84, 'stretch it: longer, thinner wire', 10.5, c703.mid))
  g.push(somXTxt(575, 102, 'resistance R rises with stretch', 10.5, c703.mid))
  g.push(somXTxt(575, 126, 'dR/R = GF · eps, GF about 2.0', 11.5, c703.amber, 'middle', '700'))
  g.push(somXTxt(575, 150, 'the Wheatstone bridge turns dR/R', 10.5, c703.mid))
  g.push(somXTxt(575, 168, 'into a voltage — the raw read', 10.5, c703.mid))
  g.push(somXPill(575, 206, 'voltage in, strain out', 12))
  g.push(somXTxt(575, 252, 'GF calibrates the gauge: about 2', 10.5, c703.mid))
  g.push(somXTxt(575, 270, 'for metal foil — the datasheet', 10.5, c703.mid))
  return somXF1Wrap(g)
}
const somXF1Wrap = (g: string[]): string =>
  somXSvg(680, 320, 'Anatomy of a bonded strain gauge: a serpentine metallic grid cemented on a paper backing lying on the specimen surface, with leadwires to the Wheatstone bridge; the grid axis is the one direction the gauge reads, and the resistance change dR over R equals the gauge factor about 2 times the strain.', g)

const somXF2 = (): string => {
  const g: string[] = []
  g.push(somXTxt(180, 20, 'ONE GAUGE, ONE ANGLE — THE WS9 ATOM', 12, c703.ink))
  // element with x axis and a gauge at 30 deg
  g.push(somXRect(70, 90, 220, 170, c703.white, c703.ink, 1.8, 4))
  const ox = 110, oy = 235
  g.push(somXLine(ox, oy, ox + 165, oy, c703.tealInk, 1.6, '5 4'))
  g.push(somXTxt(ox + 172, oy + 4, 'x', 11, c703.tealInk, 'start', '700'))
  g.push(somXGauge(ox, oy, 30, 150, c703.amber))
  g.push(somXDot(ox, oy, c703.ink, 3.5))
  g.push(`<path d="M ${ox + 44} ${oy} A 44 44 0 0 0 ${ox + 38.1} ${oy - 22}" fill="none" stroke="${c703.orange}" stroke-width="1.6"/>`)
  g.push(somXTxt(ox + 58, oy - 10, '30 deg', 10, c703.orange, 'start', '700'))
  g.push(somXTxt(180, 286, 'gauge axis at theta = 30 deg from the x axis', 10.5, c703.amber, 'middle', '700'))
  // right column: the one-line atom
  g.push(somXLine(340, 40, 340, 300, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(510, 48, 'WHAT THE GAUGE REPORTS', 12, c703.ink))
  g.push(somXTxt(510, 74, 'eps(θ) = eps_avg + R_eps cos(2θp − 2θ)', 11.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(510, 100, 'carried WS5 state: eps_x 15.0, eps_y −4.5,', 10.5, c703.mid))
  g.push(somXTxt(510, 118, 'gamma_xy 4.095 microstrain system', 10.5, c703.mid))
  g.push(somXTxt(510, 142, 'eps_avg 5.25 · R_eps 9.9626681 · θp 5.9298896', 10.5, c703.tealInk, 'middle', '700'))
  g.push(somXTxt(510, 166, 'at theta = 30 deg: cos(2 theta_p − 60 deg) road and', 10.5, c703.mid))
  g.push(somXTxt(510, 184, 'the component road agree to 1e-15 — one number:', 10.5, c703.mid))
  g.push(somXPill(510, 220, 'eps(30 deg) = 11.898187 microstrain', 12.5))
  g.push(somXTxt(510, 264, 'one gauge gives ONE equation of the three', 10.5, c703.amber, 'middle', '700'))
  g.push(somXTxt(510, 282, 'the full state needs — hence the rosette', 10.5, c703.amber, 'middle', '700'))
  return somXSvg(680, 310, 'The WS9 atom: a single strain gauge bonded at 30 degrees on the carried beam-point strain state, beside the gauge equation eps of theta equals eps avg plus R eps times cosine of 2 theta p minus 2 theta, which evaluates to 11.898187 microstrain with both roads agreeing.', g)
}

const somXF3 = (): string => {
  const g: string[] = []
  g.push(somXTxt(200, 20, 'THE 45 DEG RECTANGULAR ROSETTE — WIRED', 12, c703.ink))
  const ox = 150, oy = 225
  // dashed reference axes
  g.push(somXLine(ox, oy, ox + 160, oy, c703.tealInk, 1.4, '5 4'))
  g.push(somXLine(ox, oy, ox, oy - 160, c703.tealInk, 1.4, '5 4'))
  g.push(somXTxt(ox + 168, oy + 4, 'x', 11, c703.tealInk, 'start', '700'))
  g.push(somXTxt(ox, oy - 168, 'y', 11, c703.tealInk, 'middle', '700'))
  // three gauges 0 / 45 / 90
  g.push(somXGauge(ox, oy, 0, 110, c703.amber))
  g.push(somXGauge(ox, oy, 45, 110, c703.teal))
  g.push(somXGauge(ox, oy, 90, 110, c703.orange))
  g.push(somXDot(ox, oy, c703.ink, 3.5))
  g.push(somXBadge(ox + 126, oy, 'a'))
  g.push(somXBadge(ox + 92, oy - 92, 'b'))
  g.push(somXBadge(ox, oy - 126, 'c'))
  g.push(somXTxt(ox + 132, oy + 28, '220', 11, c703.amber, 'middle', '700'))
  g.push(somXTxt(ox + 92, oy - 112, '60', 11, c703.teal, 'middle', '700'))
  g.push(somXTxt(ox, oy - 146, '−40', 11, c703.orange, 'middle', '700'))
  // angle arcs
  g.push(`<path d="M ${ox + 40} ${oy} A 40 40 0 0 0 ${ox + 28.3} ${oy - 28.3}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(`<path d="M ${ox + 28.3} ${oy - 28.3} A 40 40 0 0 0 ${ox} ${oy - 40}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(somXTxt(ox + 52, oy - 12, '45', 10, c703.mid, 'start'))
  g.push(somXTxt(ox + 16, oy - 48, '45', 10, c703.mid, 'start'))
  g.push(somXTxt(200, 302, 'three gauges share one point O: 0, 45, 90 deg from the x axis', 10.5, c703.mid))
  // right: the wiring ledger
  g.push(somXLine(400, 40, 400, 300, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(545, 52, 'THE THREE READINGS (WS7)', 12, c703.ink))
  const led: [string, string, string][] = [
    ['eps_a = 220 microstrain', 'gauge a at 0 deg', c703.amber],
    ['eps_b = 60 microstrain', 'gauge b at 45 deg', c703.teal],
    ['eps_c = −40 microstrain', 'gauge c at 90 deg', c703.orange],
  ]
  let yy = 80
  for (const [s1, s2, col] of led) {
    g.push(somXTxt(424, yy, s1, 11, col, 'start', '700'))
    g.push(somXTxt(424, yy + 16, s2, 9.5, c703.mid, 'start'))
    yy += 42
  }
  g.push(somXRect(420, 210, 250, 64, c703.white, c703.ink, 1.5, 6))
  g.push(somXTxt(545, 232, 'eps_x = eps_a = 220 · eps_y = eps_c = −40', 10.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(545, 252, 'gamma_xy = 2 eps_b − eps_a − eps_c', 10.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(545, 268, '= 120 − 180 = −60 micro-rad', 10.5, c703.red, 'middle', '700'))
  g.push(somXPill(545, 296, 'negative gamma — clockwise swing', 11))
  return somXSvg(680, 330, 'The 45 degree rectangular rosette wired at one point: three gauges at 0, 45 and 90 degrees reading 220, 60 and minus 40 microstrain, with the ledger eps x 220, eps y minus 40, gamma xy = 2 eps b minus eps a minus eps c = minus 60 micro-rad.', g)
}

const somXF4 = (): string => {
  const g: string[] = []
  // left: the resolution ledger
  g.push(somXTxt(160, 22, 'LEDGER — READINGS TO STATE', 12, c703.ink))
  const led: [string, string][] = [
    ['eps_a 220 at 0 deg', 'eps_x = 220 microstrain'],
    ['eps_c −40 at 90 deg', 'eps_y = −40 microstrain'],
    ['2 eps_b − eps_a − eps_c', 'gamma_xy = −60 micro-rad'],
    ['(eps_x + eps_y)/2', 'centre = 90 microstrain'],
    ['sqrt(130² + 30²)', 'R = 133.4166406 micro'],
    ['centre ± R', 'eps_1 223.4166406, eps_2 −43.4166406'],
    ['tan 2 theta_p = −60/260', 'theta_p = −6.4973084 deg'],
    ['2 R', 'gamma_max = 266.8332813 micro-rad'],
  ]
  let yy = 50
  for (const [l, r] of led) {
    g.push(somXTxt(24, yy, l, 10, c703.mid, 'start'))
    g.push(somXTxt(300, yy, r, 10.5, c703.ink, 'end', '700'))
    g.push(somXLine(24, yy + 8, 300, yy + 8, c703.panel, 1))
    yy += 34
  }
  // right: the strain circle to scale (0.7 px per microstrain)
  g.push(somXTxt(510, 22, 'THE CIRCLE, TO SCALE', 12, c703.ink))
  const cx = 505, cy = 205, k = 0.7
  const X = (e: number): number => cx + e * k
  const Y = (h: number): number => cy - h * k
  g.push(somXLine(X(-70), cy, X(250), cy, c703.sep, 1.3))
  g.push(somXTxt(445, 190, 'eps', 10.5, c703.mid, 'middle'))
  g.push(somXCirc(cx, cy, 133.4166406 * k, 'none', c703.teal, 2.6))
  // diameter
  g.push(somXLine(X(-43.4166406), cy, X(223.4166406), cy, c703.tealInk, 1.4, '5 4'))
  g.push(somXDot(cx, cy, c703.ink, 4))
  g.push(somXTxt(cx - 15, cy + 17, 'centre 90', 10.5, c703.ink, 'start', '700'))
  // principal points
  g.push(somXDot(X(223.4166406), cy, c703.teal, 5))
  g.push(somXTxt(X(223.4166406) - 62, cy - 21, 'eps_1', 10.5, c703.teal, 'start', '700'))
  g.push(somXTxt(X(223.4166406) - 62, cy - 9, '223.4166406', 10.5, c703.teal, 'start', '700'))
  g.push(somXDot(X(-43.4166406), cy, c703.orange, 5))
  g.push(somXTxt(490, cy + 35, 'eps_2 −43.4166406', 10.5, c703.orange, 'middle', '700'))
  // gauge points: a (220, −30), b (60, −130), c (−40, +30) in (eps, gamma/2)
  const pa: [number, number][] = [[X(220), Y(-30)], [X(60), Y(-130)], [X(-40), Y(30)]]
  const pl = ['a 220', 'b 60', 'c −40']
  const pcol = [c703.amber, c703.teal, c703.orange]
  pa.forEach((p, i) => {
    g.push(somXDot(p[0], p[1], pcol[i], 5))
    const dy = i === 1 ? 12 : -10
    g.push(i === 0
      ? somXTxt(p[0] - 10, p[1] + dy, pl[i], 10, pcol[i], 'end', '700')
      : somXTxt(p[0] + (i === 2 ? 14 : 10), p[1] + dy, pl[i], 10.5, pcol[i], 'start', '700'))
  })
  // radius to gauge a and the 2 theta_p arc
  g.push(somXLine(cx, cy, pa[0][0], pa[0][1], c703.amber, 1.8, '6 4'))
  g.push(`<path d="M ${X(60)} ${cy} A ${60 * k} ${60 * k} 0 0 1 ${cx + 60 * k * Math.cos(-12.9946168 * Math.PI / 180)} ${cy - 60 * k * Math.sin(-12.9946168 * Math.PI / 180)}" fill="none" stroke="${c703.red}" stroke-width="1.4"/>`)
  g.push(somXTxt(596, 241, '2 theta_p', 10.5, c703.red, 'start', '700'))
  g.push(somXTxt(596, 253, '−12.9946168', 10.5, c703.red, 'start', '700'))
  g.push(somXTxt(cx - 8, Y(-130) + 22, 'gamma_xy/2 plotted signed', 9.5, c703.mid, 'start'))
  g.push(somXPill(500, 356, 'theta_p −6.4973084 deg — axis swings CLOCKWISE', 11.5))
  return somXSvg(680, 386, 'The 45 rosette resolution map: the ledger from readings 220, 60, minus 40 to the state eps x 220, eps y minus 40, gamma xy minus 60, centre 90, R 133.4166406, principal strains 223.4166406 and minus 43.4166406, theta p minus 6.4973084 degrees, gamma max 266.8332813, beside the strain circle drawn to scale with the three gauge points and the clockwise principal swing.', g)
}

const somXF5 = (): string => {
  const g: string[] = []
  g.push(somXTxt(190, 20, 'THE 60 DEG DELTA ROSETTE — WIRED', 12, c703.ink))
  const ox = 160, oy = 215
  g.push(somXLine(ox, oy, ox + 150, oy, c703.tealInk, 1.4, '5 4'))
  g.push(somXTxt(ox + 158, oy + 4, 'x', 11, c703.tealInk, 'start', '700'))
  g.push(somXGauge(ox, oy, 0, 100, c703.amber))
  g.push(somXGauge(ox, oy, 60, 100, c703.teal))
  g.push(somXGauge(ox, oy, 120, 100, c703.orange))
  g.push(somXDot(ox, oy, c703.ink, 3.5))
  g.push(somXBadge(ox + 116, oy, 'a'))
  g.push(somXBadge(ox + 62, oy - 104, 'b'))
  g.push(somXBadge(ox - 62, oy - 104, 'c'))
  g.push(somXTxt(ox + 124, oy + 28, '150', 11, c703.amber, 'middle', '700'))
  g.push(somXTxt(ox + 62, oy - 124, '−30', 11, c703.teal, 'middle', '700'))
  g.push(somXTxt(ox - 62, oy - 124, '−60', 11, c703.orange, 'middle', '700'))
  g.push(`<path d="M ${ox + 36} ${oy} A 36 36 0 0 0 ${ox + 18} ${oy - 31.2}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(`<path d="M ${ox + 18} ${oy - 31.2} A 36 36 0 0 0 ${ox - 18} ${oy - 31.2}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(somXTxt(ox + 46, oy - 12, '60', 10, c703.mid, 'start'))
  g.push(somXTxt(ox, oy - 44, '60', 10, c703.mid))
  g.push(somXTxt(190, 288, 'gauges at 0, 60, 120 deg — equal angles, no favoured axis', 10.5, c703.mid))
  // right: the delta ledger + invariant
  g.push(somXLine(380, 40, 380, 310, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(535, 52, 'RESOLUTION (WS8)', 12, c703.ink))
  g.push(somXRect(404, 64, 262, 46, c703.white, c703.amber, 1.6, 6))
  g.push(somXTxt(535, 82, 'INVARIANT: eps_a + eps_b + eps_c = 60', 11, c703.amber, 'middle', '700'))
  g.push(somXTxt(535, 100, '= 3 × eps_avg — holds for ANY state', 10.5, c703.mid, 'middle'))
  const led: [string, string][] = [
    ['eps_x = eps_a = 150', 'eps_y = (2(eps_b + eps_c) − eps_a)/3 = −110'],
    ['gamma_xy = 2(eps_b − eps_c)/√3 = 34.6410162', 'centre 20 · R 131.1487705'],
    ['eps_1 151.1487705 · eps_2 −111.1487705', 'gamma_max 262.2975410 micro-rad'],
  ]
  let yy = 132
  for (const [l, r] of led) {
    g.push(somXTxt(535, yy, l, 10.5, c703.ink, 'middle', '700'))
    g.push(somXTxt(535, yy + 16, r, 9.5, c703.mid, 'middle'))
    yy += 42
  }
  g.push(somXPill(535, 258, 'equal-angle symmetry — the delta wins', 10.5))
  g.push(somXTxt(535, 300, 'same point, same physics, different wiring', 10.5, c703.tealInk, 'middle', '700'))
  return somXSvg(680, 330, 'The 60 degree delta rosette: three gauges at 0, 60 and 120 degrees reading 150, minus 30 and minus 60 microstrain, with the invariant sum 60 equal to three times the average strain and the resolved state eps x 150, eps y minus 110, gamma xy 34.6410162 micro-rad, centre 20, R 131.1487705.', g)
}

const somXF6 = (): string => {
  const g: string[] = []
  g.push(somXTxt(340, 20, 'THE FULL PIPELINE — WS7 NUMBERS RIDING', 12, c703.ink))
  // station 1: voltages
  g.push(somXRect(24, 52, 140, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(94, 76, '1 — BRIDGE', 11.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(94, 92, 'three voltages', 10, c703.mid, 'middle'))
  const vs = ['V_a', 'V_b', 'V_c']
  vs.forEach((s, i) => {
    g.push(somXRect(44, 110 + i * 34, 100, 26, c703.panel, c703.mid, 1.2, 5))
    g.push(somXTxt(94, 127 + i * 34, s, 10.5, c703.ink, 'middle', '700'))
  })
  g.push(somXTxt(94, 226, 'GF · bridge = eps', 9.5, c703.mid, 'middle'))
  // arrow
  g.push(somXArrow(168, 147, 196, 147, c703.teal, 2.4))
  // station 2: strain state
  g.push(somXRect(200, 52, 140, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(270, 76, '2 — STRAIN STATE', 11.5, c703.ink, 'middle', '700'))
  const st: [string, string][] = [['eps_x 220', 'eps_y −40'], ['gamma_xy −60', 'centre 90'], ['R 133.4166406', 'micro system']]
  let yy = 106
  for (const [l, r] of st) {
    g.push(somXTxt(270, yy, l, 10.5, c703.tealInk, 'middle', '700'))
    g.push(somXTxt(270, yy + 16, r, 10.5, c703.tealInk, 'middle', '700'))
    yy += 44
  }
  g.push(somXTxt(270, 226, 'the rosette ledger', 9.5, c703.mid, 'middle'))
  // arrow
  g.push(somXArrow(344, 147, 372, 147, c703.teal, 2.4))
  // station 3: circle
  g.push(somXRect(376, 52, 140, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(446, 76, '3 — THE CIRCLE', 11.5, c703.ink, 'middle', '700'))
  g.push(somXCirc(446, 156, 44, 'none', c703.teal, 2.2))
  g.push(somXLine(402, 156, 490, 156, c703.tealInk, 1.2, '4 3'))
  g.push(somXDot(446, 156, c703.ink, 3))
  g.push(somXTxt(446, 100, 'eps_1 223.4166406', 10.5, c703.teal, 'middle', '700'))
  g.push(somXTxt(446, 216, 'eps_2 −43.4166406', 10.5, c703.orange, 'middle', '700'))
  g.push(somXTxt(446, 232, 'centre 90 · R 133.4166406', 9.5, c703.mid, 'middle'))
  // arrow
  g.push(somXArrow(520, 147, 548, 147, c703.teal, 2.4))
  // station 4: Hooke
  g.push(somXRect(552, 52, 104, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(604, 76, '4 — HOOKE', 11.5, c703.ink, 'middle', '700'))
  const hs: [string, string][] = [['sigma_1', '46.2399227'], ['sigma_2', '5.1886487'], ['tau_max', '20.5256370']]
  yy = 106
  for (const [l, r] of hs) {
    g.push(somXTxt(604, yy, l + ' MPa', 10, c703.mid, 'middle'))
    g.push(somXTxt(604, yy + 16, r, 10.5, c703.red, 'middle', '700'))
    yy += 44
  }
  g.push(somXTxt(604, 226, 'E 200 GPa · nu 0.30', 9.5, c703.mid, 'middle'))
  g.push(somXPill(340, 280, 'three voltages in — three stresses out, one point on the surface', 12))
  g.push(somXTxt(340, 320, 'every arrow is one worked move: ledger, circle, Hooke — the exam walks it end to end', 10.5, c703.mid))
  return somXSvg(680, 340, 'The full pipeline on the WS7 numbers: station one three bridge voltages from the gauges, station two the strain state eps x 220, eps y minus 40, gamma xy minus 60 with centre 90 and R 133.4166406, station three the strain circle reading principal strains 223.4166406 and minus 43.4166406, station four Hooke delivering sigma 1 46.2399227, sigma 2 5.1886487 and tau max 20.5256370 MPa.', g)
}

// ------------------------------------------------------------------
// two solution figures somXSol1, somXSol2
// ------------------------------------------------------------------
const somXSol1 = (): string => {
  const g: string[] = []
  g.push(somXTxt(150, 20, 'THE BEAM ROSETTE — WIRED', 11, c703.ink, 'middle', '700'))
  const ox = 110, oy = 160
  g.push(somXLine(ox, oy, ox + 120, oy, c703.tealInk, 1.3, '5 4'))
  g.push(somXGauge(ox, oy, 0, 84, c703.amber))
  g.push(somXGauge(ox, oy, 45, 84, c703.teal))
  g.push(somXGauge(ox, oy, 90, 84, c703.orange))
  g.push(somXDot(ox, oy, c703.ink, 3))
  g.push(somXBadge(ox + 100, oy, 'a'))
  g.push(somXBadge(ox + 74, oy - 74, 'b'))
  g.push(somXBadge(ox, oy - 100, 'c'))
  g.push(somXTxt(ox + 106, oy + 26, '15.0', 10, c703.amber, 'middle', '700'))
  g.push(somXTxt(ox + 74, oy - 94, '7.2975', 10, c703.teal, 'middle', '700'))
  g.push(somXTxt(ox, oy - 118, '−4.5', 10, c703.orange, 'middle', '700'))
  g.push(somXTxt(150, 214, 'tension side of the carried beam, x = 1 m', 9.5, c703.mid))
  // right: the one-line resolution
  g.push(somXLine(280, 34, 280, 210, c703.sep, 1.3, '6 5'))
  g.push(somXTxt(420, 44, 'eps_45 = eps_avg + gamma_xy/2', 10.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(420, 64, '= 5.25 + 2.0475 = 7.2975', 10.5, c703.teal, 'middle', '700'))
  g.push(somXRect(300, 84, 240, 66, c703.white, c703.ink, 1.4, 6))
  g.push(somXTxt(420, 104, 'eps_x 15.0 · eps_y −4.5 · gamma_xy 4.095', 10, c703.ink, 'middle', '700'))
  g.push(somXTxt(420, 124, 'centre 5.25 · R_eps 9.9626681', 10, c703.tealInk, 'middle', '700'))
  g.push(somXTxt(420, 140, 'the WS5 register, measured', 9.5, c703.mid, 'middle'))
  g.push(somXPill(420, 182, 'gauges RECOVER the carried state', 10.5))
  return somXSvg(560, 230, 'Solution diagram: the 45 degree rosette bonded on the tension side of the carried beam at x = 1 m wired with its readings 15.0, 7.2975 and minus 4.5 microstrain, and the one-line resolution showing eps 45 = eps avg + gamma xy over 2 = 7.2975, recovering exactly the carried WS5 state.', g)
}

const somXSol2 = (): string => {
  const g: string[] = []
  g.push(somXTxt(200, 20, 'THE RESOLVED CIRCLE — PRINCIPAL DIRECTIONS', 11, c703.ink, 'middle', '700'))
  const cx = 200, cy = 130, k = 0.55
  g.push(somXLine(cx - 105, cy, cx + 105, cy, c703.sep, 1.2))
  g.push(somXCirc(cx, cy, 133.4166406 * k, 'none', c703.teal, 2.2))
  g.push(somXLine(cx - 133.4166406 * k, cy, cx + 133.4166406 * k, cy, c703.tealInk, 1.2, '4 3'))
  g.push(somXDot(cx, cy, c703.ink, 3.5))
  g.push(somXTxt(cx, cy + 20, 'centre 90', 10.5, c703.ink, 'middle', '700'))
  g.push(somXDot(cx + 133.4166406 * k, cy, c703.teal, 4.5))
  g.push(somXTxt(cx + 133.4166406 * k + 7, cy - 10, 'eps_1 223.4166406', 10.5, c703.teal, 'start', '700'))
  g.push(somXDot(cx - 133.4166406 * k, cy, c703.orange, 4.5))
  g.push(somXTxt(cx - 133.4166406 * k - 7, cy - 10, 'eps_2 −43.4166406', 10.5, c703.orange, 'end', '700'))
  g.push(somXDot(cx + 220 * k, cy + 30 * k, c703.amber, 4))
  g.push(somXTxt(cx + 220 * k + 6, cy + 30 * k + 4, 'a', 9.5, c703.amber, 'start', '700'))
  g.push(somXDot(cx + 60 * k, cy + 130 * k, c703.teal, 4))
  g.push(somXTxt(cx + 60 * k - 8, cy + 130 * k + 10, 'b', 9.5, c703.teal, 'end', '700'))
  g.push(somXDot(cx - 40 * k, cy - 30 * k, c703.orange, 4))
  g.push(somXTxt(cx - 40 * k - 8, cy - 30 * k - 6, 'c', 10.5, c703.orange, 'end', '700'))
  g.push(somXTxt(200, 226, '2 theta_p −12.9946168 on the circle; theta_p −6.4973084', 9.5, c703.mid))
  // right: the physical element with the principal direction
  g.push(somXLine(400, 40, 400, 210, c703.sep, 1.3, '6 5'))
  const ex = 480, ey = 130
  g.push(somXRect(ex - 45, ey - 45, 90, 90, c703.white, c703.ink, 1.6, 3))
  g.push(somXLine(ex - 60, ey, ex + 60, ey, c703.tealInk, 1.3, '5 4'))
  g.push(somXTxt(ex + 66, ey + 4, 'x', 10, c703.tealInk, 'start', '700'))
  const ang = 6.4973084 * Math.PI / 180
  g.push(somXLine(ex - 62 * Math.cos(ang), ey + 62 * Math.sin(ang), ex + 62 * Math.cos(ang), ey - 62 * Math.sin(ang), c703.red, 2.2))
  g.push(somXTxt(ex + 48, ey - 40, 'eps_1', 9.5, c703.red, 'start', '700'))
  g.push(somXTxt(ex - 20, ey + 66, '6.4973084 deg CLOCKWISE from x', 9.5, c703.red, 'middle', '700'))
  g.push(somXPill(480, 220, 'eps_1 223.4166406', 10))
  return somXSvg(560, 242, 'Solution diagram: the WS7 strain circle resolved to scale with centre 90, principal strains 223.4166406 and minus 43.4166406 microstrain, the three gauge points marked, and beside it the physical element whose principal tensile axis lies 6.4973084 degrees clockwise from the x axis.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonSom703: Lesson = {
  id: 'som-strain-gauges-rosettes',
  number: '7.3',
  title: 'Strain Gauges and Rosettes',
  concepts: ['strain gauge', 'gauge factor', 'rosette', 'rectangular rosette', 'delta rosette', 'strain resolution', 'principal strains from rosettes', 'the stress pipeline'],
  objectives: [
    'Read a bonded gauge: resistance tracks its own axial strain through the gauge factor, and a bridge turns that into a voltage',
    'Resolve a full plane-strain state from a 45 deg rectangular rosette and read its circle, signs included',
    'Resolve the same state from a 60 deg delta rosette and know when the equal-angle wiring wins',
    'Walk the full pipeline: three voltages to strains to circle to principal stresses through Hooke',
  ],
  prerequisites: ['som-mohrs-circle-plane-strain'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'gere-goodno-mechanics-of-materials'],
  blocks: [
    { kind: 'heading', text: 'The Gauge: Reading Strain Through Resistance' },
    { kind: 'para', text: 'Chapter 7 so far has been a theory of states — stress states in 7.1, strain states in 7.2 — and every one of them was given, never measured. This lesson measures. The instrument is the bonded strain gauge: a metal-grid resistor cemented to the surface whose resistance tracks its own axial strain through a gauge factor of about 2, with a Wheatstone bridge converting that resistance change into a voltage the data system reads. Everything else in the lesson — rosettes, circles, Hooke — is bookkeeping stacked on top of that one electrical fact.' },
    { kind: 'para', text: 'Figure F1 shows the anatomy. The sensitive element is a serpentine grid of thin metallic foil — the zigzag packs a long conductor into a small patch — mounted on a paper backing that cements to the specimen and electrically isolates it, with two leadwires carrying the grid\u2019s resistance out to the bridge. The bridge reports the dimensionless change dR/R = GF · eps, with GF the gauge factor calibrated at about 2.0 for metal foil, so the whole chain from stretch to resistance to voltage is a straight line with no guesswork in it. The one property to burn in early: the grid is a ONE-DIRECTION instrument. However the surface deforms, the gauge reports the normal strain along its own grid axis and nothing else — and that single-mindedness is exactly what the rosette will exploit.' },
    { kind: 'figure', caption: 'Figure F1 — Gauge anatomy: the serpentine metallic grid on its backing, leadwires to the Wheatstone bridge, one measurement axis', svg: somXF1() },
    { kind: 'para', text: 'Read Figure F1 with the electrical story in the margin: elongating the grid makes the conductor longer and thinner, resistance rises, the bridge unbalances, and the voltage shift is proportional to the strain through the gauge factor. The grid\u2019s averaging character is worth noticing now, because it returns later as an honest limit: the reading is the average strain over the grid\u2019s active length, a blessing on uniform surfaces and a quiet distortion where strain changes steeply along the grid. And notice the direction discipline in the figure — the grid axis is drawn as one arrow, because that arrow is the only direction this instrument can see.' },
    { kind: 'terms', items: [
      { term: 'Strain gauge', def: 'A bonded metal-grid resistor cemented to a surface; stretching the grid along its axis changes its electrical resistance, and that resistance change reports the normal strain in the grid\u2019s own direction and no other.' },
      { term: 'Gauge factor', def: 'The calibration constant GF in dR/R = GF · eps — about 2.0 for metal foil, quoted on every gauge datasheet; it converts the measured resistance change into strain in one division.' },
      { term: 'Wheatstone bridge', def: 'The four-arm resistor circuit that turns a tiny dR/R into a readable bridge voltage; it is the electrical front end of every strain gauge channel and the first box of the pipeline.' },
      { term: 'Rosette', def: 'Three gauges bonded at ONE point at three known angles; three readings give three transformation equations, and solving them recovers the full plane-strain state eps_x, eps_y, gamma_xy at that point.' },
      { term: 'Rectangular rosette', def: 'The 45 deg wiring — gauges at 0, 45 and 90 deg; the 0 and 90 deg gauges read eps_x and eps_y directly and the 45 deg gauge isolates the shear: gamma_xy = 2 eps_45 − (eps_0 + eps_90).' },
      { term: 'Delta rosette', def: 'The 60 deg wiring — gauges at 0, 60 and 120 deg with equal-angle symmetry and the invariant eps_a + eps_b + eps_c = 3 eps_avg; the natural choice when no axis is favoured.' },
      { term: 'Transverse sensitivity', def: 'A real grid responds slightly to strain perpendicular to its axis (typically about one percent); datasheets quote a correction factor, and precision work applies it — the honest small print of the one-direction story.' },
      { term: 'Resolution pipeline', def: 'The full measurement walk: three bridge voltages to three strains, ledger to eps_x/eps_y/gamma_xy, circle to principal strains and theta_p, Hooke to principal stresses — this lesson\u2019s spine, drawn in Figure F6.' },
    ] },
    { kind: 'heading', text: 'One Gauge, One Direction: The Rosette\u2019s Atom' },
    { kind: 'para', text: 'Seat 7.2\u2019s transformation equation is the gauge\u2019s instruction sheet. A gauge bonded at angle theta does not measure eps_x or eps_y or any named component — it measures the normal strain in ITS direction: eps(theta) = eps_avg + R_eps · cos(2 theta_p − 2 theta), the same law that built the strain circle, read at one angle. Every rosette result in this lesson is that equation applied three times at three angles; nothing more, nothing less. The WS9 witness runs it once: one gauge, bonded at 30 deg, on the carried beam-point strain state (eps_x 15.0, eps_y −4.5, gamma_xy 4.095 microstrain, whose circle has eps_avg 5.25, R_eps 9.9626681 and theta_p 5.9298896 deg from seat 7.2).' },
    { kind: 'example', title: 'Worked example — WS9: one gauge at 30 deg reads one number', steps: [
      'The carried WS5 state: eps_x 15.0, eps_y −4.5, gamma_xy 4.095 microstrain; its circle: eps_avg 5.25, R_eps 9.9626681, theta_p 5.9298896 deg.',
      'Gauge equation at theta = 30 deg: eps(30) = eps_avg + R_eps · cos(2 theta_p − 60 deg) = 5.25 + 9.9626681 · cos(11.8597791 deg − 60 deg).',
      'Cosine road: cos(−48.1402209 deg) times 9.9626681 gives 6.6481870, so eps(30) = 5.25 + 6.6481870 = 11.898187 microstrain.',
      'Component road (the same equation unfolded): eps = 5.25 + 9.75 · cos 60 deg + 2.0475 · sin 60 deg = 5.25 + 4.875 + 1.7731870 = 11.8981870 microstrain.',
      'Both roads agree to 1e-15 — one equation, one number — and the number is ONE equation in the state\u2019s THREE unknowns, which is why a rosette buys three gauges.',
    ], answer: 'eps(30 deg) = 11.898187 microstrain on the WS5 beam-point state — the rosette\u2019s atom, cosine road and component road agreeing to 1e-15.' },
    { kind: 'figure', caption: 'Figure F2 — The WS9 atom: one gauge bonded at 30 deg reports 11.898187 microstrain on the carried beam-point state', svg: somXF2() },
    { kind: 'para', text: 'Figure F2 stages the atom. On the element the gauge sits at 30 deg from the x axis, obediently reporting the normal strain along its own tilted axis; on the right the equation does the work, and the two roads — the cosine form straight from the circle and the component form with eps_avg, the half-difference and gamma_xy/2 — land on the same 11.898187. Notice what the reading is NOT: not eps_avg (5.25), not eps_1 (15.2126681), not any single component — it is a genuine mixture of all three unknowns, which is precisely why one reading cannot be inverted. One equation, three unknowns: the rosette exists to buy the other two equations, and the next section cashes them.' },
    { kind: 'heading', text: 'The 45 Degree Rosette: Three Readings, One State' },
    { kind: 'para', text: 'Bond three gauges at one point at 0, 45 and 90 deg and you hold three equations — eps(0), eps(45), eps(90) in the transformation law — with the state\u2019s three unknowns eps_x, eps_y, gamma_xy inside them. This is the rectangular rosette, and its angles are chosen so the algebra collapses to three lines. Gauges a (0 deg) and c (90 deg) read the normal components directly, eps_x = eps_a and eps_y = eps_c, because the shear term vanishes on the axes. The 45 deg gauge is the shear detector: its reading mixes eps_avg with gamma_xy/2 and nothing else, so rearranging isolates gamma_xy = 2 eps_b − eps_a − eps_c — one subtraction away from a complete state.' },
    { kind: 'figure', caption: 'Figure F3 — The 45 deg rosette wired: gauges a/b/c at 0/45/90 deg reading 220/60/−40 microstrain (the WS7 witness)', svg: somXF3() },
    { kind: 'para', text: 'Figure F3 wires the WS7 witness: three gauges sharing point O, axes fanned 0/45/90, reading 220, 60 and −40 microstrain. The ledger box on the right is the entire resolution: the 0 and 90 deg readings hand over eps_x = 220 and eps_y = −40 untouched, and the 45 deg reading delivers gamma_xy = 2 × 60 − 220 − (−40) = 120 − 180 = −60 micro-rad. Three voltages, three lines of arithmetic, one complete plane-strain state — that is the rectangular rosette\u2019s whole magic, and the derivation block below shows the third line is earned from the transformation equation, not memorised off a card.' },
    { kind: 'example', title: 'Worked example — WS7: the 45 deg rosette resolved', steps: [
      'Readings: eps_a 220 at 0 deg, eps_b 60 at 45 deg, eps_c −40 at 90 deg — three equations, three unknowns, one point.',
      'Normals: eps_x = eps_a = 220 microstrain; eps_y = eps_c = −40 microstrain.',
      'Shear: gamma_xy = 2 eps_b − eps_a − eps_c = 120 − 180 = −60 micro-rad — NEGATIVE, and the sign is about to steer the principal axis.',
      'Circle: centre (220 − 40)/2 = 90; R = sqrt(130² + 30²) = 133.4166406; so eps_1 = 223.4166406 and eps_2 = −43.4166406 microstrain.',
      'Direction: tan 2 theta_p = gamma_xy/(eps_x − eps_y) = −60/260 = −0.2307692, so 2 theta_p = −12.9946168 deg and theta_p = −6.4973084 deg — CLOCKWISE; gamma_max = 2R = 266.8332813 micro-rad.',
    ], answer: 'eps_x 220, eps_y −40, gamma_xy −60 micro-rad; centre 90, R 133.4166406, eps_1 223.4166406, eps_2 −43.4166406 microstrain, theta_p −6.4973084 deg, gamma_max 266.8332813 micro-rad.' },
    { kind: 'table', caption: 'The 45 deg resolution ledger — each reading, each claim, each sign carried', head: ['Reading', 'Angle', 'Feeds', 'Value (WS7)'], rows: [
      ['eps_a', '0 deg', 'eps_x directly', '220 microstrain'],
      ['eps_b', '45 deg', 'gamma_xy = 2 eps_b − eps_a − eps_c', '−60 micro-rad'],
      ['eps_c', '90 deg', 'eps_y directly', '−40 microstrain'],
      ['centre', '—', '(eps_x + eps_y)/2', '90 microstrain'],
      ['R_eps', '—', 'sqrt of half-difference² + (gamma_xy/2)²', '133.4166406 micro'],
      ['theta_p', '—', 'half of atan(gamma_xy/(eps_x − eps_y))', '−6.4973084 deg'],
    ] },
    { kind: 'derivation', title: 'gamma_xy = 2 eps_45 − (eps_0 + eps_90), Earned', statement: 'For any plane-strain state, a gauge at 45 deg satisfies 2 eps_45 = eps_x + eps_y + gamma_xy; hence gamma_xy = 2 eps_45 − (eps_0 + eps_90).', steps: [
      { label: 'The transformation equation at angle theta', formula: '\\varepsilon(\\theta) = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta', explanation: 'Seat 7.2\u2019s equation: the normal strain in direction theta is the average strain, plus the half-difference weighted by cos 2 theta, plus gamma_xy/2 weighted by sin 2 theta. A gauge bonded at theta reads exactly this quantity — the equation is the gauge\u2019s calibration against the state.' },
      { label: 'Gauge at 0 deg', formula: '\\varepsilon_0 = \\varepsilon_x', explanation: 'With theta = 0 the cosine term adds the full half-difference and the sine term vanishes, so the average and the half-difference reassemble into eps_x: the 0 deg gauge reads the x normal directly, with no shear riding along.' },
      { label: 'Gauge at 90 deg', formula: '\\varepsilon_{90} = \\varepsilon_y', explanation: 'Theta = 90 deg flips the geometry: cos 180 deg = −1 subtracts the half-difference and sin 180 deg = 0, so the pair reassembles into eps_y — the 90 deg gauge reads the y normal, again shear-free.' },
      { label: 'Gauge at 45 deg', formula: '\\varepsilon_{45} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\gamma_{xy}}{2}', explanation: 'Cos 90 deg = 0 silences the difference term and sin 90 deg = 1 leaves gamma_xy/2 standing alone with the average: the 45 deg reading is pure mean plus pure shear-half, which is exactly why it exists — it is the only one of the three gauges that has seen gamma_xy.' },
      { label: 'Solve for gamma_xy', formula: '\\gamma_{xy} = 2\\varepsilon_{45} - (\\varepsilon_0 + \\varepsilon_{90})', explanation: 'Double the 45 deg reading and subtract the two normal readings; every eps_x and eps_y cancels and gamma_xy stands alone. For WS7: 2 × 60 − (220 + (−40)) = 120 − 180 = −60 micro-rad — the ledger line, now earned rather than quoted.' },
    ], result: 'gamma_xy = 2 eps_45 − (eps_0 + eps_90): the 45 deg gauge is the shear detector, and the rectangular rosette resolves a full state in three lines.' },
    { kind: 'callout', tone: 'exam', title: 'The sign story: negative gamma swings CLOCKWISE', text: 'The WS7 gamma_xy came out −60 micro-rad, and that minus sign is not bookkeeping — it is geometry. Tan 2 theta_p = −60/260 puts 2 theta_p at −12.9946168 deg, so theta_p = −6.4973084 deg: the principal tensile axis leaves the x axis rotating CLOCKWISE, toward gauge c\u2019s compressive side and away from gauge a\u2019s tensile one. Students who drop the sign quote +6.4973084 and draw the axis on the wrong side of the x axis — a wrong answer wearing right-looking digits. The discipline, in three habits: carry the sign of gamma_xy through the arctangent; plot gamma_xy/2 WITH its sign on the circle (gauge a\u2019s point sits at (220, −30), below the eps axis, and that below-ness IS the clockwise swing drawn); and let the circle\u2019s geometry echo the metal\u2019s. A rosette is a sign machine — it resolves magnitudes AND directions, and the direction is half the answer.' },
    { kind: 'figure', caption: 'Figure F4 — The 45 resolution map: the ledger from three readings to the state, and the strain circle to scale with theta_p −6.4973084 deg marked', svg: somXF4() },
    { kind: 'para', text: 'Figure F4 assembles the resolution. The left ledger walks each reading to its claim and every line lands on the pinned value; the right panel draws the circle to scale — centre 90, radius 133.4166406 — with the three gauge points plotted at (eps, gamma_xy/2) with the sign carried, so gauge a at (220, −30) sits BELOW the eps axis and gauge c at (−40, +30) above it. The principal diameter reads eps_1 223.4166406 on the right and eps_2 −43.4166406 on the left, the dashed radius to gauge a makes the −12.9946168 deg (2 theta) angle with the eps axis, and gamma_max = 2R = 266.8332813 micro-rad waits at the circle\u2019s top and bottom. A figure like this is the exam answer before any words: state, circle, direction, all from three voltages.' },
    { kind: 'heading', text: 'The 60 Degree Delta Rosette: The Equal-Angle Alternative' },
    { kind: 'para', text: 'The rectangular rosette leans on the x and y axes: two of its three gauges sit ON them. The delta rosette removes that favouritism — three gauges at one point at 0, 60 and 120 deg, evenly fanned like the arms of a peace sign, so no direction is privileged and the pattern has threefold symmetry. The price is slightly heavier algebra: no gauge sits on the y axis any more, so eps_y and gamma_xy must be extracted from combinations of all three readings. The reward is a beautiful invariant: because 60 + 60 + 120 spreads the three directions symmetrically, the readings always sum to three times the average strain — eps_a + eps_b + eps_c = 3 eps_avg — a free checksum the rectangular wiring cannot offer.' },
    { kind: 'para', text: 'The resolution formulas are worth writing once, slowly. With eps_a at 0 deg, eps_b at 60 deg and eps_c at 120 deg: eps_x = eps_a (the axis gauge still reads a normal directly); eps_y = (2(eps_b + eps_c) − eps_a)/3, built from the two off-axis readings; and gamma_xy = 2(eps_b − eps_c)/sqrt(3), the difference of the off-axis pair amplified by the 60 deg geometry. The symmetric sum drops out of the first two lines automatically — add them and the eps_y formula plus eps_a rebuilds 3 eps_avg — which is why the invariant works for EVERY strain state, not just special ones.' },
    { kind: 'figure', caption: 'Figure F5 — The 60 deg delta rosette wired: readings 150/−30/−60 at 0/60/120 deg, with the invariant sum 60 = 3 eps_avg (the WS8 witness)', svg: somXF5() },
    { kind: 'para', text: 'Figure F5 wires the WS8 witness: gauges a, b, c at 0, 60, 120 deg reading 150, −30 and −60 microstrain, and the invariant box checking the sum — 150 − 30 − 60 = 60 = 3 × 20, since this state\u2019s average strain is (150 − 110)/2 = 20 microstrain. The resolved state reads eps_x 150, eps_y −110, gamma_xy 34.6410162 micro-rad, and the circle follows immediately: centre 20, R 131.1487705, eps_1 151.1487705, eps_2 −111.1487705, gamma_max 262.2975410 micro-rad. Three readings, a slightly heavier ledger, the same complete state — the delta is the rectangular rosette\u2019s equal, not its understudy.' },
    { kind: 'example', title: 'Worked example — WS8: the delta rosette resolved to stresses', steps: [
      'Readings: eps_a 150 at 0 deg, eps_b −30 at 60 deg, eps_c −60 at 120 deg microstrain; invariant check: 150 − 30 − 60 = 60 = 3 eps_avg, so eps_avg 20.',
      'Normals: eps_x = eps_a = 150; eps_y = (2(eps_b + eps_c) − eps_a)/3 = (2(−90) − 150)/3 = −330/3 = −110 microstrain.',
      'Shear: gamma_xy = 2(eps_b − eps_c)/sqrt(3) = 2(30)/1.7320508 = 34.6410162 micro-rad — positive this time, so the principal axis swings counterclockwise (2 theta_p = 7.5890895 deg, theta_p 3.7945447 deg, python-verified).',
      'Circle: centre (150 − 110)/2 = 20; R = sqrt(130² + 17.3205081²) = 131.1487705; eps_1 151.1487705, eps_2 −111.1487705 microstrain; gamma_max 2R = 262.2975410 micro-rad.',
      'Hooke (E 200 GPa, nu 0.30): sigma_1 = E(eps_1 + nu eps_2)/(1 − nu²) = 25.8910196 MPa; sigma_2 = −14.4624482 MPa — a tension-compression principal pair from three voltages.',
    ], answer: 'eps_x 150, eps_y −110, gamma_xy 34.6410162 micro-rad; centre 20, R 131.1487705, eps_1 151.1487705, eps_2 −111.1487705 microstrain, gamma_max 262.2975410 micro-rad; Hooke: sigma_1 25.8910196 MPa, sigma_2 −14.4624482 MPa.' },
    { kind: 'table', caption: 'The two wirings compared — same physics, different algebra, different natural habitat', head: ['Property', '45 deg rectangular', '60 deg delta'], rows: [
      ['Gauge angles', '0 / 45 / 90', '0 / 60 / 120'],
      ['Normals', 'eps_x = eps_a, eps_y = eps_c — direct', 'eps_x = eps_a; eps_y = (2(eps_b + eps_c) − eps_a)/3'],
      ['Shear', 'gamma_xy = 2 eps_b − eps_a − eps_c', 'gamma_xy = 2(eps_b − eps_c)/sqrt(3)'],
      ['Invariant', 'none as clean', 'eps_a + eps_b + eps_c = 3 eps_avg (WS8: 60)'],
      ['Natural habitat', 'axes known and aligned with the structure', 'near-hydrostatic states, no favoured axis'],
      ['WS witness', 'WS7: 220/60/−40, centre 90, R 133.4166406', 'WS8: 150/−30/−60, centre 20, R 131.1487705'],
    ] },
    { kind: 'para', text: 'When does the delta win? Two habitats, both honest. Near-hydrostatic states — where eps_x and eps_y are close and the strain circle is small — punish any wiring that leans its accuracy on one axis, while the delta\u2019s equal angles spread the sensitivity evenly and its invariant catches a bad channel instantly: if the three readings do not sum to 3 eps_avg, something is wrong with the instrumentation, not the state. And whenever the structure\u2019s directions are unknown or untrustworthy — a cast casing, a forged fitting, a patch of unknown residual stress — the symmetric fan measures the point without pretending anyone knew where the axes were. The rectangular rosette keeps the crown where axes ARE known: on beams and bars whose x axis is drawn for you, its direct-reading normals are faster and its 45 deg gauge is the shear detector.' },
    { kind: 'heading', text: 'Hooke Closes the Pipeline: From Strains to Stresses' },
    { kind: 'para', text: 'The rosette ends its own story at a strain state — but structures are designed in stress language, and seat 7.2 built the bridge. The free surface a rosette is bonded to carries plane stress (sigma_z = 0 there), and Hooke\u2019s plane-stress pair converts the principal strains directly: sigma_1 = E(eps_1 + nu eps_2)/(1 − nu²) and sigma_2 = E(eps_2 + nu eps_1)/(1 − nu²), with the Poisson term mixing each principal strain with its partner. Because Hooke is isotropic, the principal DIRECTIONS coincide — the strain circle\u2019s theta_p is the stress circle\u2019s theta_p, which is why seat 7.2 could carry one angle across two alphabets. The worked WS7 numbers show the walk landing exactly on the carried stress register.' },
    { kind: 'example', title: 'Worked example — WS7 to stress: Hooke with a two-road tau_max', steps: [
      'Inputs from the WS7 circle: eps_1 223.4166406, eps_2 −43.4166406 microstrain; E 200 GPa, nu 0.30.',
      'sigma_1 = 200000 × (223.4166406 + 0.3 × (−43.4166406))e-6 / 0.91 = 200000 × 210.3916484e-6 / 0.91 = 46.2399227 MPa.',
      'sigma_2 = 200000 × (−43.4166406 + 0.3 × 223.4166406)e-6 / 0.91 = 200000 × 23.6083516e-6 / 0.91 = 5.1886487 MPa.',
      'tau_max road one: (sigma_1 − sigma_2)/2 = (46.2399227 − 5.1886487)/2 = 20.5256370 MPa.',
      'tau_max road two (the rosette shortcut): E · R_eps/(1 + nu) = 200000 × 133.4166406e-6 / 1.3 = 26.6833281 / 1.3 = 20.5256370 MPa — the same, because Hooke maps the strain circle\u2019s radius onto the stress circle\u2019s radius through one scale factor.',
    ], answer: 'sigma_1 46.2399227 MPa, sigma_2 5.1886487 MPa, tau_max 20.5256370 MPa — road one (stress pair) and road two (E·R_eps/(1 + nu)) agree exactly.' },
    { kind: 'figure', caption: 'Figure F6 — The full pipeline on the WS7 numbers: three voltages to strain state to circle to Hooke to stresses', svg: somXF6() },
    { kind: 'para', text: 'Figure F6 is the lesson\u2019s spine drawn as four stations. Station one is electrical: three gauges, three bridge voltages, each converted to a strain through its gauge factor. Station two is the ledger: the rosette algebra of this lesson compresses three readings into eps_x 220, eps_y −40, gamma_xy −60 and immediately into centre 90 and R 133.4166406. Station three is the circle, reading eps_1 223.4166406 and eps_2 −43.4166406 with the clockwise theta_p marked. Station four is Hooke, delivering sigma_1 46.2399227, sigma_2 5.1886487 and tau_max 20.5256370 MPa. The exam\u2019s favourite question is simply this figure walked in prose — practice it until each arrow is one sentence.' },
    { kind: 'heading', text: 'The Honest Limits of a Bonded Grid' },
    { kind: 'para', text: 'State the limits as honestly as the resolution. The grid AVERAGES: a gauge reports the mean strain over its active length, so on a steep gradient — beside a hole, at a weld toe, across a beam\u2019s depth in one short gauge — the reading under-reports the peak it straddles; short gauges localize, and placement is a measurement decision, not an afterthought. Temperature changes resistance too, and a bridge cannot tell thermal dR from mechanical dR: precision work bonds a dummy gauge on an unstressed piece of the same material in the same thermal environment and lets the bridge cancel the drift. And the one-direction story has small print — transverse sensitivity means a real grid also answers, by about one percent, to strain across its axis, with the datasheet factor as the correction.' },
    { kind: 'para', text: 'One point per rosette is the deepest limit: everything in this lesson resolves ONE point\u2019s state — three gauges share O, and a rosette elsewhere on the structure tells you nothing about this one. Full-field questions want many rosettes or optical methods; the rosette is a point instrument, priced and deployed accordingly. What it loses in coverage it pays back in honesty: carried to the live structure, the machine works. A 45 deg rosette bonded on the tension side of the carried four-point beam at x = 1 m reads eps_0 15.0, eps_45 7.2975 and eps_90 −4.5 microstrain — and the resolution below recovers the seat 7.2 register EXACTLY, python-verified: eps_45 = eps_avg + gamma_xy/2 = 5.25 + 2.0475 = 7.2975, the measured middle gauge agreeing with the theory it never knew about.' },
    { kind: 'example', title: 'Worked example — the beam rosette: measurement meets the carried register', steps: [
      'The setup: a 45 deg rosette on the tension side of the carried four-point beam at x = 1 m reads eps_0 15.0, eps_45 7.2975, eps_90 −4.5 microstrain.',
      'Normals: eps_x = 15.0, eps_y = −4.5; shear: gamma_xy = 2 × 7.2975 − 15.0 − (−4.5) = 14.595 − 10.5 = 4.095 micro-rad.',
      'Circle: centre 5.25, R_eps 9.9626681, eps_1 15.2126681, eps_2 −4.7126681 microstrain, theta_p 5.9298896 deg — the WS5 register, reproduced from measurements alone.',
      'Hooke: sigma_1 = 200000 × (15.2126681 + 0.3 × (−4.7126681))e-6 / 0.91 = 3.0327182 MPa; sigma_2 = −0.0327182 MPa — the WS6 stress pair, to the seventh decimal.',
      'The moral: the WS9 atom at 30 deg on this same state read 11.898187; three gauges at 0/45/90 recovered EVERYTHING — the pipeline is not theory about measurement, it is measurement.',
    ], answer: 'The beam rosette resolves eps_x 15.0, eps_y −4.5, gamma_xy 4.095 micro-rad, circle centre 5.25 and R_eps 9.9626681, eps_1 15.2126681, eps_2 −4.7126681 microstrain, and Hooke lands on sigma_1 3.0327182, sigma_2 −0.0327182 MPa — the carried WS5/WS6 pins exactly.' },
    { kind: 'exercises', title: 'Seat 7.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The WS9 atom re-aimed: on the carried beam-point state (eps_x 15.0, eps_y −4.5, gamma_xy 4.095 microstrain; eps_avg 5.25, R_eps 9.9626681, theta_p 5.9298896 deg), a gauge is bonded at 60 deg. Compute eps(60 deg).', solution: [
          'Gauge equation: eps(60 deg) = eps_avg + R_eps · cos(2 theta_p − 120 deg) = 5.25 + 9.9626681 · cos(11.8597791 − 120 deg).',
          'Component road: eps = 5.25 + 9.75 · cos 120 deg + 2.0475 · sin 120 deg = 5.25 − 4.875 + 1.7731870.',
          'Both roads give 2.1481870 microstrain (python-verified; agreement to 1e-15).',
          'The reading collapsed from the 30 deg atom\u2019s 11.898187: rotating the gauge 30 deg further carried it from the stretched quadrant toward the compressed one.',
          'Still one equation of three — a gauge at ANY angle, 60 deg included, cannot resolve the state alone.',
        ], answer: 'eps(60 deg) = 2.1481870 microstrain — both roads agree; still a single equation, not a state.' },
        { q: 'Substitute the WS7 readings (eps_a 220 at 0 deg, eps_b 60 at 45 deg, eps_c −40 at 90 deg) into the resolution ledger: extract eps_x, eps_y, gamma_xy and the circle centre, stating which gauge feeds which unknown.', solution: [
          'eps_x = eps_a = 220 microstrain: the 0 deg gauge reads the x normal directly, shear-free.',
          'eps_y = eps_c = −40 microstrain: the 90 deg gauge reads the y normal directly.',
          'gamma_xy = 2 eps_b − eps_a − eps_c = 120 − 180 = −60 micro-rad: only the 45 deg gauge has seen the shear.',
          'Centre: (eps_x + eps_y)/2 = (220 − 40)/2 = 90 microstrain.',
          'Three readings, three lines, one state — the substitution IS the rosette.',
        ], answer: 'eps_x 220, eps_y −40, gamma_xy −60 micro-rad, centre 90 microstrain.' },
        { q: 'A gauge with gauge factor 2.00 rides a bridge that reads a resistance change of 240 micro-ohm per ohm. Compute the strain it reports, and state what the same resistance change would read if the gauge factor were 2.10.', solution: [
          'Gauge law: dR/R = GF · eps, so eps = (dR/R)/GF = 240e-6 / 2.00.',
          'eps = 120.0000000 microstrain — one division, the datasheet constant doing all the work.',
          'At GF 2.10 the same 240 micro-ohm per ohm reads eps = 240e-6/2.10 = 114.2857143 microstrain (division verified).',
          'The strain is INVERTED in the gauge factor: underestimating GF overestimates strain, and vice versa, proportionally.',
          'That is why the GF line on the datasheet is calibration, not decoration — every downstream number scales by it.',
        ], answer: 'eps = 120.0000000 microstrain at GF 2.00; the same resistance change at GF 2.10 reads 114.2857143 microstrain.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Invert the ledger: the carried beam point at x = 1 m reads eps_0 15.0, eps_45 7.2975, eps_90 −4.5 microstrain. Recover gamma_xy in one line and check it against the carried register.', solution: [
          'One line: gamma_xy = 2 eps_45 − (eps_0 + eps_90) = 14.595 − (15.0 + (−4.5)).',
          '= 14.595 − 10.5 = 4.095 micro-rad.',
          'The carried register says gamma_xy = tau_xy/G = 4.095 micro-rad exactly — the inversion lands on the engine pin.',
          'The check certifies both ends at once: the rosette algebra AND the seat 7.2 state it measures.',
          'Note the middle gauge earned its keep — without eps_45 there is no shear information anywhere in the pair.',
        ], answer: 'gamma_xy = 2 × 7.2975 − 10.5 = 4.095 micro-rad, matching the carried register exactly.' },
        { q: 'Gauge-at-angle inversion: on the WS7 resolved state (eps_x 220, eps_y −40, gamma_xy −60 microstrain system), predict what a gauge bonded at 30 deg reads — at 7 decimals.', solution: [
          'State to circle: eps_avg 90, half-difference 130, gamma_xy/2 = −30, R_eps 133.4166406, theta_p −6.4973084 deg.',
          'Gauge equation: eps(30 deg) = 90 + 130 · cos 60 deg + (−30) · sin 60 deg = 90 + 65 − 25.9807621.',
          'eps(30 deg) = 129.0192379 microstrain (python-verified; the cosine road agrees).',
          'Sanity: the reading sits between the centre 90 and eps_1 223.4166406 — a 30 deg gauge leans toward the tensile principal direction.',
          'The inversion direction matters: state to reading is deterministic; reading to state needs three gauges.',
        ], answer: 'eps(30 deg) = 129.0192379 microstrain on the WS7 state.' },
        { q: 'Hooke inversion: from the WS7 circle (eps_1 223.4166406, eps_2 −43.4166406 microstrain), compute sigma_1 in one substitution (E 200 GPa, nu 0.30), and say why sigma_1 does NOT ride on eps_1 alone.', solution: [
          'Hooke plane stress: sigma_1 = E(eps_1 + nu · eps_2)/(1 − nu²).',
          'Numerator: 223.4166406 + 0.3 × (−43.4166406) = 223.4166406 − 13.0249922 = 210.3916484 microstrain.',
          'sigma_1 = 200000 × 210.3916484e-6 / 0.91 = 46.2399227 MPa — the engine pin.',
          'The nu · eps_2 term is why: the transverse compression POISONS the tensile direction, so sigma_1 comes out below E · eps_1 alone.',
          'Drop the Poisson term and you inflate the stress — the uniaxial habit misapplied to a plane-stress state.',
        ], answer: 'sigma_1 = 200000 × 210.3916484e-6/0.91 = 46.2399227 MPa — the Poisson mixing of eps_2 is structural, not optional.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The delta chain: resolve the WS8 readings (150, −30, −60 microstrain at 0/60/120 deg) all the way to the circle — eps_x, eps_y, gamma_xy, centre, R, eps_1, eps_2, gamma_max — checking the invariant on the way.', solution: [
          'Invariant: 150 + (−30) + (−60) = 60 = 3 eps_avg, so eps_avg = 20 — the checksum passes before any algebra.',
          'eps_x = eps_a = 150; eps_y = (2(eps_b + eps_c) − eps_a)/3 = (−180 − 150)/3 = −110 microstrain.',
          'gamma_xy = 2(eps_b − eps_c)/sqrt(3) = 2(30)/1.7320508 = 34.6410162 micro-rad.',
          'Circle: centre (150 − 110)/2 = 20; R = sqrt(130² + 17.3205081²) = 131.1487705 microstrain.',
          'Principal reads: eps_1 = 20 + 131.1487705 = 151.1487705; eps_2 = −111.1487705 microstrain; gamma_max = 2R = 262.2975410 micro-rad.',
        ], answer: 'eps_x 150, eps_y −110, gamma_xy 34.6410162 micro-rad; centre 20, R 131.1487705, eps_1 151.1487705, eps_2 −111.1487705 microstrain, gamma_max 262.2975410 micro-rad.' },
        { q: 'Resolve WS7 to its principal DIRECTION and predict two readings: what does a gauge bonded AT theta_p read, and what does one at 30 deg read? Carry the negative-gamma sign discipline end to end. (Solution figure attached.)', figures: [{ caption: 'The WS7 circle resolved: centre 90, R 133.4166406, principal strains 223.4166406 and −43.4166406, with the physical element showing the eps_1 axis 6.4973084 deg clockwise from x.', svg: somXSol2() }], solution: [
          'State: eps_x 220, eps_y −40, gamma_xy −60; tan 2 theta_p = −60/260 = −0.2307692, so 2 theta_p = −12.9946168 deg and theta_p = −6.4973084 deg — the MINUS is kept.',
          'A gauge bonded exactly at theta_p measures the normal strain in the principal direction: eps(theta_p) = eps_avg + R_eps · cos(0) = 90 + 133.4166406 = 223.4166406 = eps_1 — it would read the maximum directly.',
          'Gauge at 30 deg: eps = 90 + 130 · cos 60 deg + (−30) · sin 60 deg = 129.0192379 microstrain (python-verified).',
          'The physical picture: the tensile axis leans 6.4973084 deg CLOCKWISE from x, toward the compressed gauge c — the negative gamma drew it there.',
          'Flip the sign of theta_p and every prediction lands on the wrong side of the x axis: sign discipline is not cosmetic.',
        ], answer: 'theta_p = −6.4973084 deg (clockwise); a gauge at theta_p reads eps_1 = 223.4166406; a gauge at 30 deg reads 129.0192379 microstrain.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The tau_max double road: for the WS7 state, compute tau_max by BOTH roads — (sigma_1 − sigma_2)/2 and E · R_eps/(1 + nu) — and judge why they must agree and what the shortcut skips.', solution: [
          'Road one: sigma_1 46.2399227, sigma_2 5.1886487 MPa, so (sigma_1 − sigma_2)/2 = 41.0512740/2 = 20.5256370 MPa.',
          'Road two: E · R_eps/(1 + nu) = 200000 × 133.4166406e-6 / 1.3 = 26.6833281 / 1.3 = 20.5256370 MPa.',
          'They must agree: Hooke in plane stress scales the strain circle\u2019s diameter onto the stress circle\u2019s by the single factor E/(1 + nu) — radius maps to radius.',
          'What the shortcut skips: it never forms sigma_1 or sigma_2 — two Hooke substitutions avoided, and the answer rides the rosette\u2019s R_eps directly.',
          'Judgment: use the shortcut as a CHECK, not a replacement — forming the stresses is the point of the pipeline; the radius road certifies it.',
        ], answer: 'Both roads give tau_max = 20.5256370 MPa; the shortcut is Hooke\u2019s radius-scaling E·R_eps/(1 + nu), valid because the principal directions coincide in isotropic plane stress.' },
        { q: 'Rosette selection under constraints: (a) a near-hydrostatic patch on a cast fitting with no known axes; (b) the tension face of a beam whose x axis is obvious. Which wiring wins each, and what does grid averaging do on a steep gradient? Defend both choices.', solution: [
          '(a) Delta: equal-angle symmetry measures the point without favouring any axis, and the invariant eps_a + eps_b + eps_c = 3 eps_avg instantly flags a failing channel on an unremarkable state.',
          '(b) Rectangular 45: with the beam axis known, eps_x and eps_y read directly and the 45 deg gauge is the shear detector — the fastest honest ledger on a drawn axis.',
          'Near-hydrostatic states shrink the strain circle; a wiring that leans its accuracy on one axis spends it where the circle is smallest, while the delta spreads the sensitivity evenly.',
          'Grid averaging: on a steep gradient the gauge reports the mean over its active length — it under-reads the peak it straddles, so shorten the gauge or move it off the cliff edge.',
          'Selection is a measurement decision: the wiring matches what you KNOW about the state; the gauge length matches what you FEAR about the gradient.',
        ], answer: '(a) delta — symmetry plus the invariant checksum; (b) rectangular 45 — direct normals and the shear detector; steep gradients under-read through grid averaging, so localize the gauge.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The beam rosette full pipeline: the 45 rosette on the tension side of the carried four-point beam at x = 1 m reads eps_0 15.0, eps_45 7.2975, eps_90 −4.5 microstrain. Resolve the state, read the circle, walk Hooke to stresses, and verify every number against the carried pins. (Solution figure attached.)', figures: [{ caption: 'The beam rosette wired with its readings 15.0 / 7.2975 / −4.5 microstrain, and the one-line eps_45 identity eps_avg + gamma_xy/2 = 5.25 + 2.0475.', svg: somXSol1() }], solution: [
          'Ledger: eps_x = 15.0, eps_y = −4.5, gamma_xy = 2 × 7.2975 − 15.0 + 4.5 = 4.095 micro-rad — the WS5 state to the last digit.',
          'Circle: centre 5.25; R_eps = sqrt(9.75² + 2.0475²) = 9.9626681; eps_1 15.2126681, eps_2 −4.7126681 microstrain; theta_p 5.9298896 deg.',
          'Hooke: sigma_1 = 200000 × (15.2126681 + 0.3 × (−4.7126681))e-6 / 0.91 = 3.0327182 MPa; sigma_2 = −0.0327182 MPa — the WS6 pair exactly.',
          'tau_max check: (sigma_1 − sigma_2)/2 = 1.5327182 MPa and E · R_eps/(1 + nu) = 200000 × 9.9626681e-6 / 1.3 = 1.5327182 MPa — both roads again.',
          'The solution figure shows the wiring and the eps_45 identity: 5.25 + 2.0475 = 7.2975 — the middle gauge\u2019s reading was the theory\u2019s prediction all along.',
        ], answer: 'eps_x 15.0, eps_y −4.5, gamma_xy 4.095 micro-rad; centre 5.25, R_eps 9.9626681, eps_1 15.2126681, eps_2 −4.7126681 microstrain, theta_p 5.9298896 deg; sigma_1 3.0327182, sigma_2 −0.0327182 MPa — every carried pin reproduced.' },
        { q: 'One gauge is not a rosette: the WS9 atom (a gauge at 30 deg on the WS5 state) read 11.898187 microstrain. Verify the reading by both roads, then argue precisely how many MORE gauges you need, at which angles, to recover the full state — and why 0/45/90 is a sufficient answer.', solution: [
          'Road one: 5.25 + 9.9626681 · cos(11.8597791 − 60 deg) = 5.25 + 6.6481870 = 11.898187 microstrain.',
          'Road two: 5.25 + 9.75 · cos 60 deg + 2.0475 · sin 60 deg = 11.8981870 — agreement to 1e-15 (python-verified).',
          'The state has three unknowns; the gauge equation is one linear equation in them — two more INDEPENDENT gauges are required.',
          'Any two further distinct angles would do algebraically; 0/45/90 is chosen because two readings become normals DIRECTLY and the third isolates gamma_xy with one subtraction — the ledger collapses to three lines.',
          'The general truth: N unknowns need N independent readings; the rosette is the minimal instrument, wired for legibility rather than bare sufficiency.',
        ], answer: 'The atom reads 11.898187 by both roads; the state needs two more independent gauges — 0/45/90 suffices because it makes eps_x, eps_y direct and gamma_xy a one-line subtraction.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The derivation essay: from the strain transformation equation, derive gamma_xy = 2 eps_45 − (eps_0 + eps_90); then generalize — write the three-equation system ANY rosette solves for arbitrary angles theta_1, theta_2, theta_3; and close with the delta\u2019s equal-angle resolution and its invariant, showing where 3 eps_avg comes from. Every WS number you quote must be the engine-pinned value.', solution: [
          'Start: eps(theta) = (eps_x + eps_y)/2 + ((eps_x − eps_y)/2) · cos 2 theta + (gamma_xy/2) · sin 2 theta — the equation a bonded gauge implements mechanically at its own angle.',
          'Angles 0/45/90: eps_0 = eps_x (the cosine reconstructs the half-difference, the sine vanishes); eps_90 = eps_y (the cosine flips sign); eps_45 = (eps_x + eps_y)/2 + gamma_xy/2 (the cosine vanishes, the sine = 1) — the only gauge that has seen gamma_xy.',
          'Solve: 2 eps_45 − (eps_0 + eps_90) = (eps_x + eps_y + gamma_xy) − (eps_x + eps_y) = gamma_xy; WS7 rides it: 2 × 60 − (220 + (−40)) = −60 micro-rad.',
          'Generalize: for arbitrary theta_1, theta_2, theta_3 the readings give three linear equations eps_i = eps_avg + ((eps_x − eps_y)/2) cos 2 theta_i + (gamma_xy/2) sin 2 theta_i in the unknowns eps_avg, the half-difference and gamma_xy/2 — solvable whenever the three 2 theta_i are distinct mod 180 deg.',
          'Delta close: at 0/60/120 the same system yields eps_x = eps_a, eps_y = (2(eps_b + eps_c) − eps_a)/3, gamma_xy = 2(eps_b − eps_c)/sqrt(3); summing the three readings cancels the direction-dependent cosine and sine parts of the symmetric fan, leaving eps_a + eps_b + eps_c = 3 eps_avg — WS8\u2019s 60 = 3 × 20, the invariant as a theorem.',
        ], answer: 'The 45 deg ledger line is earned from the transformation equation; any three distinct angles solve the three-equation linear system; the delta\u2019s symmetric fan cancels the oscillating terms so eps_a + eps_b + eps_c = 3 eps_avg always — 60 = 3 × 20 on WS8.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 7.3 check', items: [
      { q: 'A single strain gauge bonded at 30 deg on a surface reads 11.898187 microstrain — the WS9 atom. What exactly does that one number tell you?', options: [
        'the complete plane-strain state — eps_x, eps_y and gamma_xy, since the gauge samples every direction through its grid',
        'eps_x, because the gauge axis is measured from the x axis and therefore reports the x component',
        'only eps_avg, since every gauge reading is an average over the grid length',
        'the normal strain in the gauge\u2019s own direction: eps(30 deg) = eps_avg + R_eps · cos(2 theta_p − 60 deg) — one equation of the three the state needs',
        'the maximum shear strain gamma_max, because the bridge reads the extreme of the strain circle',
      ], answer: 3, explain: 'The gauge implements the transformation equation at its own angle: eps(30 deg) = 5.25 + 9.9626681 · cos(11.8597791 − 60 deg) = 11.898187 microstrain — a mixture of all three unknowns, hence ONE equation, not a state. Option 0 inflates one reading into three unknowns\u2019 worth of information; resolving the state is the rosette\u2019s job, not one gauge\u2019s. Option 1 confuses the reference frame (30 deg is measured FROM x) with the component read — only a gauge at 0 deg reports eps_x. Option 2 half-truths the averaging: the grid averages over its LENGTH, but the reading is centre plus radius times cosine, not the centre alone — 11.898187 differs from eps_avg 5.25. Option 4 grabs for the circle\u2019s extreme: gamma_max = 2R needs R, and R needs multiple readings — one gauge never sees it.' },
      { q: 'The WS7 rectangular rosette reads eps_a 220, eps_b 60, eps_c −40 microstrain at 0/45/90 deg. The shear strain gamma_xy is…', options: [
        '+60 micro-rad — eps_b taken as the shear, since the 45 deg gauge is the shear detector',
        '−30 micro-rad — half of −60, because the gauge equation carries gamma_xy/2',
        '+260 micro-rad — eps_a − eps_c, the circle\u2019s horizontal span',
        '+240 micro-rad — eps_a + eps_b + eps_c, the rosette invariant',
        '−60 micro-rad — 2 eps_b − eps_a − eps_c = 120 − 180, and the minus is what swings theta_p clockwise',
      ], answer: 4, explain: 'The ledger line is gamma_xy = 2 eps_b − eps_a − eps_c = 2 × 60 − 220 − (−40) = 120 − 180 = −60 micro-rad, and the negative sign is geometry: tan 2 theta_p = −60/260 puts theta_p at −6.4973084 deg, the clockwise swing. Option 0 quotes the middle gauge raw — the 45 deg gauge carries eps_avg + gamma_xy/2, not gamma_xy alone. Option 1 keeps only the half from the equation\u2019s form; the ledger doubles the reading before subtracting. Option 2 subtracts the normals — that is twice the half-difference (260 = 2 × 130), a diameter of the circle, not a shear. Option 3 borrows the DELTA\u2019s invariant, which sums to 3 eps_avg; a rectangle\u2019s readings carry no such clean sum.' },
      { q: 'For the WS8 delta rosette (readings 150, −30, −60 microstrain at 0/60/120 deg), the sum eps_a + eps_b + eps_c = 60 is best understood as…', options: [
        '3 × eps_avg — the delta invariant: the symmetric 60/120 fan cancels the direction-dependent parts of every gauge equation, leaving three times the average strain',
        'gamma_max — the readings combine into the total shear the state carries',
        'eps_x + eps_y — the sum of the normal components themselves',
        'R_eps, the strain circle\u2019s radius, summed across the three gauges',
        'twice the circle centre — 60 = 2 × 30, since the centre is half the readings\u2019 sum',
      ], answer: 0, explain: 'The invariant is a theorem: at 0/60/120 deg the cosine and sine parts of the three gauge equations cancel in the sum, leaving exactly 3 eps_avg — and indeed eps_avg = (150 − 110)/2 = 20, so 3 × 20 = 60, the engine-pinned checksum. Option 1 wanders into shear: gamma_max = 2R = 262.2975410 micro-rad here, a different quantity entirely. Option 2 misses the factor: eps_x + eps_y = 150 + (−110) = 40 = 2 eps_avg, not 3. Option 3 confuses the checksum with the radius R 131.1487705 — the sum involves no square roots and no shear. Option 4 back-fits arithmetic: the centre is 20, not 30, and the invariant\u2019s factor is 3, not 2 — the sum is three averages, full stop.' },
      { q: 'The WS7 state resolves to eps_1 223.4166406, eps_2 −43.4166406 microstrain (E 200 GPa, nu 0.30). The maximum in-plane shear stress tau_max is…', options: [
        '(eps_1 − eps_2)/2 = 133.4166406 MPa — half the strain difference, read directly in stress units',
        '20.5256370 MPa — and both roads give it: (sigma_1 − sigma_2)/2 and E · R_eps/(1 + nu)',
        '46.2399227 MPa — the larger principal stress, since shear peaks where tension peaks',
        '29.3223386 MPa — E · R_eps/(1 − nu²), Hooke\u2019s denominator applied to the radius',
        '266.8332813 MPa — gamma_max converted at face value through E',
      ], answer: 1, explain: 'tau_max = (sigma_1 − sigma_2)/2 = (46.2399227 − 5.1886487)/2 = 20.5256370 MPa, and the rosette shortcut agrees: E · R_eps/(1 + nu) = 200000 × 133.4166406e-6/1.3 = 20.5256370 MPa — Hooke maps the strain radius by E/(1 + nu). Option 0 wears strains as stresses: 133.4166406 is R_eps in MICROSTRAIN, a number with no stress unit until Hooke scales it. Option 2 quotes sigma_1 — shear peaks at 45 deg to the principal axes, not on them. Option 3 divides by the wrong Hooke denominator: (1 − nu²) belongs to the sigma pair, while the radius carries E/(1 + nu). Option 4 converts gamma_max = 266.8332813 micro-rad at face value through E — even a correct conversion would need the shear modulus, and the units would still be wrong.' },
      { q: 'The WS7 rosette resolves gamma_xy = −60 micro-rad and reports theta_p = −6.4973084 deg. The honest reading of that angle is…', options: [
        'an arithmetic fault — principal directions are geometric facts and cannot be negative',
        'the principal tensile axis lies 6.4973084 deg CLOCKWISE from the x axis — the negative gamma_xy swings it that way, toward gauge c\u2019s compressive side',
        'the direction of the MINIMUM principal strain eps_2, since negative angles track the negative strain',
        'an angle measured from the y axis, because the rosette\u2019s third gauge is vertical',
        'a half-computed value — the true principal angle is 2 theta_p = −12.9946168 deg',
      ], answer: 1, explain: 'Theta_p is measured from the x axis and its sign is information: tan 2 theta_p = −60/260 = −0.2307692 gives 2 theta_p = −12.9946168 deg, theta_p = −6.4973084 deg — a clockwise lean of the eps_1 axis, drawn honestly in Figure F4. Option 0 refuses sign discipline: negative angles are ordinary clockwise rotations, not faults. Option 2 invents a rule; under the pinned convention theta_p points at the MAXIMUM (eps(theta_p) = eps_1 = 223.4166406), and the eps_2 direction sits 90 deg away. Option 3 moves the datum: the transformation equation\u2019s theta is measured from x, and gauge c\u2019s mount does not move it. Option 4 forgets that the arctangent doubles the angle — 2 theta_p is the circle\u2019s angle, theta_p the metal\u2019s, and the halving is the whole point of the 2 theta rule.' },
    ] },
  ],
}

// --- S5 saved: quiz + final ---

/* ==================== seat 7.4 (som704) ==================== */


// seat 7.4 (som704), ENG RUN 29, every number rides
// pin_check_sm7.py 138 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch07-ground (Beer 7e ch.7 sec. 7.9 read live, pp. 478-485),
// helper family somY (c704, f704). ORCHESTRATOR-WRITES seat: the wave
// agent died empty twice and the final fast-tier relaunch died on the
// context deadline (the 40th-42nd empty-death record), so the
// orchestrator authored this seat directly per the RUN 28 ladder law —
// staged saves, every number the engine pins. STUDY-NEVER-REPRODUCE
// absolute.

// ------------------------------------------------------------------
// helper family somY — palette c704, font f704 (seat 7.4 only)
// ------------------------------------------------------------------
const c704 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f704 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somYSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somYTxt = (x: number, y: number, s: string, size = 13, color = c704.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f704}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somYLine = (x1: number, y1: number, x2: number, y2: number, color = c704.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somYRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somYCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somYDot = (x: number, y: number, color = c704.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somYPoly = (pts: [number, number][], color = c704.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somYArrow = (x1: number, y1: number, x2: number, y2: number, color = c704.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somYLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somYBadge = (cx: number, cy: number, label: string): string =>
  somYCirc(cx, cy, 11, c704.panel, c704.ink, 1.5) + somYTxt(cx, cy + 3.5, label, 10.5, c704.ink, 'middle', '700')
const somYPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c704.panel}" stroke="${c704.ink}" stroke-width="1.5"/>` + somYTxt(cx, y + size + 4, s, size, c704.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somYF1..somYF6
// ------------------------------------------------------------------
const somYF1 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE HOOP FREE BODY — THE CYLINDER SPLIT LENGTHWISE', 12, c704.ink))
  const cx = 340, cy = 190, r = 130
  g.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="10"/>`)
  g.push(`<path d="M ${cx - 112} ${cy} A 112 112 0 0 0 ${cx + 112} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="4"/>`)
  g.push(somYRect(cx - r - 6, cy - 7, 12, 14, c704.teal, c704.ink, 1.5), somYRect(cx + r - 6, cy - 7, 12, 14, c704.teal, c704.ink, 1.5))
  g.push(somYTxt(cx - r - 40, cy + 40, 'sigma_h·t·L', 11, c704.teal, 'middle', '700'), somYTxt(cx + r + 40, cy + 40, 'sigma_h·t·L', 11, c704.teal, 'middle', '700'))
  for (const a of [30, 70, 110, 150]) {
    const th = (Math.PI * a) / 180
    const xi = cx - 100 * Math.cos(th), yi = cy + 100 * Math.sin(th)
    const xo = cx - 70 * Math.cos(th), yo = cy + 70 * Math.sin(th)
    g.push(somYArrow(xi, yi, xo, yo, c704.red, 2.2))
  }
  g.push(somYTxt(cx, cy + 146, 'p·2r·L pushes the half-tube down — the projected footprint of the curved wall', 11, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, 44, 'burst balance: p·2r·L = sigma_h·2t·L → sigma_h = pr/t = 60.0 MPa', 11.5, c704.amber, 'middle', '700'))
  g.push(somYPill(340, 360, 'two wall bands carry the burst: the hoop stress is pr/t, the bigger twin', 12))
  return somYSvg(680, 380, 'The hoop free body: the half-cylinder cut lengthwise with the pressure load and the two wall-tension bands', g)
}

const somYF2 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 12, 'THE AXIAL FORCE BALANCE — THE END VIEW', 12, c704.ink))
  const cx = 250, cy = 170, r = 110, ri = 96
  g.push(somYCirc(cx, cy, r, c704.panel, c704.ink, 2.5), somYCirc(cx, cy, ri, c704.white, c704.ink, 2))
  g.push(somYTxt(cx, cy - 36, 'pressure disc', 11, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, cy - 18, 'p·pi·r²', 11.5, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, cy + 22, '84.8230016 kN', 11, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, 306, 'the ring 2·pi·r·t = 2827.4333882 mm² carries it: sigma_a = 30.0 MPa', 11, c704.teal, 'middle', '700'))
  const ex = 520, ey = 170
  g.push(somYCirc(ex, ey, 70, 'none', c704.ink, 2.5), somYCirc(ex, ey, 58, c704.teal, c704.ink, 1.6))
  g.push(somYArrow(ex, ey - 20, ex + 46, ey - 20, c704.amber, 2.2), somYTxt(ex + 58, ey - 16, 'L', 11, c704.amber, 'start', '700'))
  g.push(somYTxt(ex, ey + 92, 'closed ends pull the shell: sigma_a axial', 10.5, c704.ink, 'middle', '700'))
  g.push(somYPill(340, 42, 'p·pi·r² = sigma_a·2·pi·r·t → sigma_a = pr/2t — HALF the hoop', 12))
  return somYSvg(680, 330, 'The axial force balance: the pressure disc against the wall ring, the closed-end view', g)
}

const somYF3 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE VESSEL ELEMENT — ALREADY PRINCIPAL', 12, c704.ink))
  const s = 120, x = 230, y = 90
  g.push(somYRect(x, y, s, s, 'none', c704.ink, 2.5))
  g.push(somYArrow(x - 66, y + s / 2, x - 10, y + s / 2, c704.teal, 2.6), somYArrow(x + s + 66, y + s / 2, x + s + 10, y + s / 2, c704.teal, 2.6))
  g.push(somYTxt(x + s / 2 - 10, y - 14, 'sigma_h = 60.0 MPa', 11.5, c704.teal, 'end', '700'))
  g.push(somYTxt(312, y + s + 30, 'hoop — around the circumference', 10.5, c704.teal, 'start', '700'))
  g.push(somYArrow(x + s / 2, y - 52, x + s / 2, y - 6, c704.green, 2.6), somYArrow(x + s / 2, y + s + 52, x + s / 2, y + s + 6, c704.green, 2.6))
  g.push(somYTxt(x + s + 100, y + s / 2 - 6, 'sigma_a = 30.0 MPa', 11.5, c704.green, 'middle', '700'))
  g.push(somYTxt(x + s + 100, y + s / 2 + 12, 'axial — along the axis', 10.5, c704.green, 'middle', '700'))
  g.push(somYLine(x + s / 2, y + s / 2, x + s / 2 + 30, y + s / 2 - 30, c704.amber, 1.6, '4 3'))
  g.push(somYTxt(x + s / 2 + 64, y + s / 2 - 36, 'no shear arrows: symmetry', 10.5, c704.amber, 'start', '700'))
  g.push(somYTxt(x + s / 2 + 64, y + s / 2 - 22, 'makes these planes principal', 10.5, c704.amber, 'start', '700'))
  g.push(somYTxt(x - 60, y + s + 72, 'radial ~ 0 at the wall (third principal, out of plane)', 10.5, c704.mid, 'start', '700'))
  g.push(somYPill(340, 316, '60 / 30 / ~0 — Mohr reads this state with NO rotation at all', 12))
  return somYSvg(680, 340, 'The vessel stress element: hoop 60, axial 30, radial about zero, already principal', g)
}

const somYF4 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE VESSEL MOHR TRIPLE — IN-PLANE 15, ABSOLUTE 30', 12, c704.ink))
  const y0 = 300, x0 = 70, ppm = 8.6
  g.push(somYArrow(x0, y0, 630, y0, c704.ink, 2))
  g.push(somYTxt(596, y0 + 30, 'sigma (MPa)', 10.5, c704.mid, 'start'))
  for (const v of [0, 15, 30, 45, 60]) g.push(somYDot(x0 + v * ppm, y0, c704.mid, 2.5), somYTxt(x0 + v * ppm + (v === 30 ? -16 : v === 60 ? 16 : 0), y0 + 16, String(v), 10.5, c704.mid))
  const c1x = x0 + 45 * ppm, r1 = 15 * ppm
  const c3x = x0 + 30 * ppm, r3 = 30 * ppm
  g.push(somYCirc(c1x, y0, r1, 'none', c704.teal, 2.6))
  g.push(somYCirc(c3x, y0, r3, 'none', c704.amber, 2.4, '6 4'))
  g.push(somYDot(x0 + 60 * ppm, y0, c704.ink, 4), somYTxt(x0 + 60 * ppm + 38, y0 - 10, 'hoop 60', 10.5, c704.ink, 'middle', '700'))
  g.push(somYDot(x0 + 30 * ppm, y0, c704.ink, 4), somYTxt(x0 + 30 * ppm + 22, y0 - 26, 'axial 30', 10.5, c704.ink, 'start', '700'))
  g.push(somYDot(x0, y0, c704.ink, 4), somYTxt(x0, y0 - 10, 'radial 0', 10, c704.ink, 'middle', '700'))
  g.push(somYDot(c1x, y0 - r1, c704.teal, 4), somYTxt(c1x, y0 - r1 - 8, 'in-plane max shear 15', 10.5, c704.teal, 'middle', '700'))
  g.push(somYDot(c3x, y0 - r3, c704.amber, 4), somYTxt(c3x + 100, y0 - r3 + 4, 'ABSOLUTE max shear 30', 10.5, c704.amber, 'start', '700'))
  g.push(somYTxt(c3x + 100, y0 - r3 + 20, 'on the hoop-radial planes', 10.5, c704.amber, 'start', '700'))
  g.push(somYPill(340, 578, 'the 3-D law: with radial ~ 0 the absolute max shear doubles the in-plane read', 12))
  return somYSvg(680, 600, 'The vessel Mohr circles in three dimensions: the in-plane shear 15 and the absolute 30', g)
}

const somYF5 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE SPHERE COMPARISON — HALF THE HOOP, ZERO SHEAR EVERYWHERE', 12, c704.ink))
  g.push(somYTxt(180, 52, 'CYLINDER (the F3 element)', 11, c704.ink, 'middle', '700'))
  const x1 = 130, y1 = 80, s1 = 100
  g.push(somYRect(x1, y1, s1, s1, 'none', c704.ink, 2.2))
  g.push(somYArrow(x1 - 40, y1 + s1 / 2, x1 - 6, y1 + s1 / 2, c704.teal, 2.2), somYArrow(x1 + s1 + 40, y1 + s1 / 2, x1 + s1 + 6, y1 + s1 / 2, c704.teal, 2.2))
  g.push(somYArrow(x1 + s1 / 2, y1 - 22, x1 + s1 / 2, y1 - 4, c704.green, 2.2), somYArrow(x1 + s1 / 2, y1 + s1 + 24, x1 + s1 / 2, y1 + s1 + 4, c704.green, 2.2))
  g.push(somYTxt(x1 + s1 / 2, y1 - 40, '60', 10.5, c704.teal, 'middle', '700'), somYTxt(x1 + s1 / 2, y1 + s1 + 40, '30', 10.5, c704.green, 'middle', '700'))
  g.push(somYTxt(180, 236, 'circle centre 45, R 15 (in-plane)', 10, c704.mid, 'middle', '700'))
  g.push(somYTxt(500, 52, 'SPHERE (same r, t, p)', 11, c704.ink, 'middle', '700'))
  const x2 = 450, y2 = 80, s2 = 100
  g.push(somYRect(x2, y2, s2, s2, 'none', c704.ink, 2.2))
  const arrs: [number, number, number, number][] = [[x2 - 40, y2 + s2 / 2, x2 - 6, y2 + s2 / 2], [x2 + s2 + 40, y2 + s2 / 2, x2 + s2 + 6, y2 + s2 / 2], [x2 + s2 / 2, y2 - 22, x2 + s2 / 2, y2 - 4], [x2 + s2 / 2, y2 + s2 + 34, x2 + s2 / 2, y2 + s2 + 4], [x2 - 28, y2 - 28, x2 - 6, y2 - 6], [x2 + s2 + 28, y2 + s2 + 28, x2 + s2 + 6, y2 + s2 + 6]]
  for (const [ax, ay, bx, by] of arrs) g.push(somYArrow(ax, ay, bx, by, c704.amber, 2.2))
  g.push(somYTxt(x2 + s2 / 2, y2 - 40, '30 every direction', 10.5, c704.amber, 'middle', '700'))
  g.push(somYTxt(500, 236, 'circle shrinks to a POINT at 30', 10, c704.amber, 'middle', '700'))
  g.push(somYLine(636, 56, 636, 130, c704.sep, 1.4), somYDot(636, 100, c704.amber, 6))
  g.push(somYTxt(636, 146, 'R = 0', 9.5, c704.amber, 'middle', '700'))
  g.push(somYPill(340, 288, 'equal principal stresses → zero shear on EVERY plane: the hydrostatic-tension limit', 12))
  g.push(somYTxt(340, 326, 'sigma_sphere = pr/2t = 30.0 MPa — HALF the cylinder hoop at identical p, r, t', 11, c704.ink, 'middle', '700'))
  return somYSvg(680, 348, 'The sphere comparison: the cylinder element against the uniform sphere element and the point circle', g)
}

const somYF6 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE SWELLING LEDGER — RADIAL GROWTH AND VOLUME', 12, c704.ink))
  g.push(somYTxt(30, 60, 'delta_r (mm)', 11, c704.ink, 'start', '700'))
  g.push(somYRect(140, 48, 152, 16, c704.teal, c704.ink, 1.5), somYTxt(300, 60, 'cylinder 0.03825', 10.5, c704.teal, 'start', '700'))
  g.push(somYRect(140, 70, 63, 16, c704.amber, c704.ink, 1.5), somYTxt(210, 82, 'sphere 0.01575', 10.5, c704.amber, 'start', '700'))
  g.push(somYLine(140, 44, 140, 92, c704.sep, 1.4))
  g.push(somYTxt(30, 130, 'volumetric (micro)', 11, c704.ink, 'start', '700'))
  g.push(somYRect(140, 118, 228, 16, c704.teal, c704.ink, 1.5), somYTxt(374, 130, 'cylinder 570.0', 10.5, c704.teal, 'start', '700'))
  g.push(somYRect(140, 140, 126, 16, c704.amber, c704.ink, 1.5), somYTxt(272, 152, 'sphere 315.0', 10.5, c704.amber, 'start', '700'))
  g.push(somYLine(140, 114, 140, 162, c704.sep, 1.4))
  g.push(somYTxt(30, 200, 'eps_hoop 255.0 / eps_axial 60.0 micro (cylinder) — eps 105.0 uniform (sphere)', 10.5, c704.mid, 'start', '700'))
  g.push(somYTxt(30, 222, 'E 200 GPa, nu 0.30 — the carried register; delta_r = r·eps_hoop', 10.5, c704.mid, 'start', '700'))
  g.push(somYPill(340, 270, 'the sphere swells to 55.2631579 percent of the cylinder read — at half the peak stress', 12))
  g.push(somYTxt(340, 316, 'why LPG bullets and deep-sea housings are spherical, told in engine numbers', 11, c704.ink, 'middle', '700'))
  return somYSvg(680, 340, 'The swelling ledger: radial growth and volumetric strain bars for the cylinder and the sphere', g)
}

// two solution figures somYSol1, somYSol2
const somYSol1 = (): string => {
  const g: string[] = []
  g.push(somYTxt(170, 20, 'the exercise vessel, cut lengthwise', 11, c704.ink, 'middle', '700'))
  const cx = 170, cy = 130, r = 88
  g.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="8"/>`)
  g.push(`<path d="M ${cx - 76} ${cy} A 76 76 0 0 0 ${cx + 76} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="3"/>`)
  for (const a of [35, 75, 105, 145]) {
    const th = (Math.PI * a) / 180
    g.push(somYArrow(cx - 66 * Math.cos(th), cy + 66 * Math.sin(th), cx - 44 * Math.cos(th), cy + 44 * Math.sin(th), c704.red, 2))
  }
  g.push(somYTxt(cx, cy + 106, 'p 2.4 MPa · r 200 mm · t 4 mm', 10.5, c704.red, 'middle', '700'))
  g.push(somYRect(cx - r - 6, cy - 6, 12, 12, c704.teal, c704.ink, 1.4), somYRect(cx + r - 6, cy - 6, 12, 12, c704.teal, c704.ink, 1.4))
  g.push(somYTxt(cx, 266, 'sigma_h = pr/t = 120.0 MPa', 10.5, c704.teal, 'middle', '700'), somYTxt(cx, 282, 'sigma_a = pr/2t = 60.0 MPa', 10.5, c704.teal, 'middle', '700'))
  g.push(somYPill(170, 304, 'p·pi·r² = 301.5928947 kN on the ring', 11))
  return somYSvg(340, 320, 'Solution figure: the exercise vessel cut lengthwise with its engine readings', g)
}

const somYSol2 = (): string => {
  const g: string[] = []
  g.push(somYTxt(170, 20, 'the exercise vessel Mohr triple', 11, c704.ink, 'middle', '700'))
  const y0 = 150, x0 = 40, ppm = 1.7
  g.push(somYArrow(x0, y0, 330, y0, c704.ink, 2))
  for (const v of [0, 30, 60, 90, 120]) g.push(somYDot(x0 + v * ppm, y0, c704.mid, 2.2), somYTxt(x0 + v * ppm + (v === 0 ? -12 : v === 60 ? -14 : v === 120 ? 14 : 0), y0 + 14, String(v), 10.5, c704.mid))
  g.push(somYCirc(x0 + 90 * ppm, y0, 30 * ppm, 'none', c704.teal, 2.2))
  g.push(somYCirc(x0 + 60 * ppm, y0, 60 * ppm, 'none', c704.amber, 2, '5 4'))
  g.push(somYDot(x0 + 120 * ppm, y0, c704.ink, 3.6), somYTxt(x0 + 120 * ppm + 36, y0 - 9, 'hoop 120', 10.5, c704.ink, 'middle', '700'))
  g.push(somYDot(x0 + 60 * ppm, y0, c704.ink, 3.6), somYTxt(x0 + 60 * ppm - 24, y0 - 9, 'axial 60', 10.5, c704.ink, 'end', '700'))
  g.push(somYDot(x0, y0, c704.ink, 3.6), somYTxt(x0 - 4, y0 - 9, 'r = 0', 10.5, c704.ink, 'end', '700'))
  g.push(somYDot(x0 + 90 * ppm, y0 - 30 * ppm, c704.teal, 3.4), somYTxt(x0 + 90 * ppm, y0 - 20, 'in-plane 30', 10.5, c704.teal, 'middle', '700'))
  g.push(somYDot(x0 + 60 * ppm, y0 - 60 * ppm, c704.amber, 3.4), somYTxt(x0 + 96, y0 - 110, 'ABSOLUTE 60', 10.5, c704.amber, 'start', '700'))
  g.push(somYPill(170, 300, 'same shape as WS10, doubled: p 2.4 vs 1.2 MPa', 11))
  return somYSvg(340, 320, 'Solution figure: the exercise vessel Mohr circles with the in-plane and absolute shear reads', g)
}
export const lessonSom704: Lesson = {
  id: 'som-thin-cylinders-pressure',
  number: '7.4',
  title: 'Thin Cylinders Under Pressure',
  concepts: ['thin-walled vessel', 'hoop stress', 'axial stress', 'radial stress', 'the 2:1 ratio', 'absolute maximum shear', 'volumetric strain', 'spherical efficiency'],
  objectives: [
    'Earn the hoop and axial stresses of a thin cylinder from two free-body cuts',
    'Read the vessel state through Mohr — in-plane 15 against the absolute 30',
    'Price the swelling: hoop and axial strains, radial growth, volumetric strain',
    'Explain the sphere efficiency from the uniform-stress point-circle limit',
  ],
  prerequisites: ['som-strain-gauges-rosettes'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Structure That Is Already Principal' },
    { kind: 'para', text: 'Every state this chapter has transformed needed work: a beam point had its bending stress and shear stress gathered off the section, an element had to be rotated through theta, a rosette had to be resolved from three gauge readings. The pressure vessel skips all of it. Pressurize a thin cylindrical shell and symmetry does the rotating for you — the hoop direction, the axial direction and the radial direction arrive as principal directions, with no shear on their planes and nothing left to transform. The vessel is the chapter cashing in: seat 7.1 built the circle, and this lesson hands it a state that sits on its own diameter to begin with.' },
    { kind: 'para', text: 'Thin is a working condition, not an adjective. The wall must be thin enough that the stress does not vary appreciably through it — the honest rule of thumb is t/r of at most about 0.1, and our carried vessel works at t/r = 3/150 = 0.02, comfortably inside. What thinness buys is a uniform stress through the wall, so the free-body cuts of this lesson read like the beam cuts of chapter 5: equilibrium alone, no elasticity needed. The thick-wall world beyond that bound (Lame\u2019s equations) is real and waiting, but it is a different lesson; everything here is earned by two scissors cuts and the carried E 200 GPa and nu 0.30.' },
    { kind: 'para', text: 'A word on what the cuts assume, because the assumptions are the honesty of the whole lesson. First, the pressure is GAUGE — the atmosphere outside presses back, and the net load on the wall is the difference; a vacuum vessel would run the same laws with the sign flipped and buckling, not bursting, as the failure mode. Second, the weight of the shell and its contents is ignored: for a horizontal gas vessel the additional bending stress from self-weight is orders of magnitude below the membrane pair, and codes add it only where supports introduce real local bending. Third, the ends are assumed far from the stations we read — within roughly one diameter of a dome or a stiffener joint, bending disturbances decay and the membrane state of this lesson resumes. None of the three assumptions touches the numbers that follow; all three tell you where those numbers stop being the whole story.' },
    { kind: 'para', text: 'Why does symmetry do the rotating? Because a cylinder has no preferred diagonal. Rotate the vessel about its axis by any angle and the geometry, the load and the wall all look identical; if a shear stress existed on the hoop-axial element faces, that rotation would have to produce a physically different state from an identical one — a contradiction. The same argument kills any principal direction other than hoop, axial and radial: those three are the only directions the vessel can tell apart, so they are the only directions the stresses can align with. This is the deepest tool in the chapter, and the cheapest to apply: before transforming any state, ask what the STRUCTURE itself can distinguish. The beam could distinguish every direction off its axis, so its states needed real rotations; the vessel can distinguish only three, and they arrive principal for free.' },
    { kind: 'figure', caption: 'Figure F1 — The hoop free body: the cylinder split lengthwise, the pressure load p·2r·L against the two wall-tension bands, reading sigma_h = pr/t = 60.0 MPa', svg: somYF1() },
    { kind: 'para', text: 'Figure F1 performs the first cut. Slice the cylinder lengthwise through a diametral plane and keep the lower half; over the length L, the gas pressure pushes that half-tube downward with total force p × 2r × L, the projected footprint of the curved wall. What holds it? The two wall bands at the cut edges, each of cross-section t·L, each carrying the hoop tension sigma_h·t·L. Balance the two and the length cancels: sigma_h = pr/t. With the carried vessel — r 150 mm, t 3 mm, p 1.2 MPa gauge — the hoop reads 60.0 MPa. This is the bigger twin of the vessel\u2019s two stresses, and it will explain in a moment why pipes split along their length rather than around it.' },
    { kind: 'example', title: 'Worked example — WS10: the cylinder derived, both cuts', steps: [
      'The carried vessel: steel cylinder, mean radius r 150 mm, wall t 3 mm, internal gauge pressure p 1.2 MPa; the thin-wall bound t/r 0.02 sits inside the honest 0.1.',
      'Hoop cut: p·2r·L against 2·sigma_h·t·L gives sigma_h = pr/t = 1.2 × 150/3 = 60.0 MPa.',
      'Axial cut: the pressure disc p·pi·r² = 84.8230016 kN pushes the closed end out; the wall ring 2·pi·r·t = 2827.4333882 mm² carries it, so sigma_a = pr/2t = 30.0 MPa.',
      'The ratio is structural, not numeric: sigma_h/sigma_a = 2 exactly — the hoop is twice the axial in ANY thin cylinder, whatever p, r and t are.',
      'Radial stress at the wall is roughly zero: it ranges from −p inside to 0 outside, and against 60 MPa a 1.2 MPa spread is noise at thin-wall accuracy.',
    ], answer: 'Hoop 60.0 MPa, axial 30.0 MPa, radial about zero — the 2:1 vessel pair earned by two free-body cuts, the thin-wall bound honest at t/r 0.02.' },
    { kind: 'figure', caption: 'Figure F2 — The axial force balance: the pressure disc p·pi·r² = 84.8230016 kN against the wall ring 2·pi·r·t = 2827.4333882 mm², reading sigma_a = 30.0 MPa', svg: somYF2() },
    { kind: 'para', text: 'Figure F2 is the second cut, and it answers the question the first one cannot: what pulls the vessel ENDWISE? Cap the tube and the pressure now acts on the projected disc of area pi·r², pushing the end out with p·pi·r² = 84.8230016 kN. The only material in the way is the wall ring of circumference 2·pi·r and thickness t — 2827.4333882 mm² of steel — so the axial stress is pr/2t, exactly half the hoop. Notice what the two cuts have in common: neither used E, neither used nu, neither used Mohr. Equilibrium alone fixed both principal stresses, which is why the vessel reads as the cleanest application of everything seats 7.1 through 7.3 built.' },
    { kind: 'heading', text: 'Why Pipes Split Lengthwise' },
    { kind: 'para', text: 'The 2:1 ratio is the most consequential pair of numbers in vessel design. The hoop stress stretches the wall AROUND the circumference; the axial stress pulls ALONG the tube. A crack, a seam or a rust pit is a stress riser, and it will run perpendicular to the biggest tension — so a weak line in a pipe wall finds itself aligned with the axial stress and then pried apart by the hoop. The result is the everyday observation this lesson explains: pressurized pipes fail by splitting LENGTHWISE into two long lips, not by breaking cleanly around their circumference. The failure mode was never a mystery of materials; it is the 2:1 ratio wearing work clothes.' },
    { kind: 'para', text: 'It also prices the welds. A longitudinal seam weld carries the hoop stress — the bigger twin — while a circumferential seam only ever carries the axial. Designers who must weld therefore put their best inspection effort into the long seams, and codes price the two seam classes differently. Nothing about that judgment needs a computer: sigma_h = pr/t and sigma_a = pr/2t, balanced on a napkin, already rank the risks. The carried vessel works its hoop at 60.0 MPa against a 120 MPa brief — a margin of 60 MPa that lesson exercises will walk through as a design brief.' },
    { kind: 'para', text: 'The failure folklore has a chemistry echo worth one sentence. Where a steel pipe rusts from the outside, the loss is rarely uniform — it pits, and a pit is a small lens of missing wall whose sharpest axis runs along the pipe. The hoop stress prying across that sharp axis is twice the axial prying along it, so pits burst outward into lengthwise splits for the same reason seams rank the way they do. The 2:1 ratio is thus the common cause behind THREE observations students meet before they ever meet the equation: the lengthwise split, the inspected long seam, and the rust pit that always seems to find the worst possible orientation. Mechanics rarely invents new failure modes; it explains the ones the world already showed you.' },
    { kind: 'figure', caption: 'Figure F3 — The vessel element: hoop 60.0 MPa and axial 30.0 MPa on planes that symmetry has already made principal, radial about zero', svg: somYF3() },
    { kind: 'para', text: 'Figure F3 packages the state the way seat 7.1 would want to receive it: a square element with tension arrows on four faces, hoop 60.0 MPa horizontal, axial 30.0 MPa vertical, and — the honest detail — no shear arrows at all. Symmetry guarantees that the element cut along the hoop and axial directions carries no shear: any diagonal cut would have to explain why the vessel prefers one diagonal over its mirror, and the cylinder has no such preference. A state with zero shear on its faces is principal by definition; the theta_p hunt of seat 7.1 ends here at theta_p = 0 before it starts.' },
    { kind: 'heading', text: 'The Vessel Through Mohr: In-Plane 15, Absolute 30' },
    { kind: 'para', text: 'Feed the state into seat 7.1\u2019s circle as a two-dimensional plane-stress problem — hoop and axial only — and the circle has centre (sigma_h + sigma_a)/2 = 45 MPa and radius (sigma_h − sigma_a)/2 = 15 MPa. The maximum in-plane shear is 15.0 MPa, living on planes at 45 degrees to the hoop direction, with a normal stress of 45 MPa on them. So far the chapter grammar, exactly as advertised. But the vessel carries a THIRD principal stress — the radial, about zero — and seat 7.1\u2019s circle was silent about it because a plane-stress circle is a two-dimensional projection of a three-dimensional answer.' },
    { kind: 'para', text: 'The full read draws three circles, one per pair of principal directions: hoop-axial (60/30), axial-radial (30/0) and hoop-radial (60/0). The biggest radius wins the absolute maximum shear, and here it is the hoop-radial pair: (60 − 0)/2 = 30.0 MPa, TWICE the in-plane read, on planes at 45 degrees between the hoop and radial directions. The lesson is bigger than the vessel: whenever the out-of-plane principal value lies outside the in-plane pair, the plane-stress circle understates the true maximum shear. The vessel is where the 2-D grammar of seats 7.1 and 7.2 meets its 3-D honesty clause.' },
    { kind: 'figure', caption: 'Figure F4 — The vessel Mohr triple: the three circles on one sigma axis, the in-plane max shear 15.0 MPa against the ABSOLUTE max shear 30.0 MPa on the hoop-radial planes', svg: somYF4() },
    { kind: 'callout', tone: 'warn', title: 'The 30-versus-15 trap', text: 'A student who only ever drew the in-plane circle answers 15 MPa and moves on — and for the vessel that answer is off by a factor of two. The absolute maximum shear stress is the largest of the three pairwise half-differences (sigma_1 − sigma_2)/2, (sigma_2 − sigma_3)/2, (sigma_1 − sigma_3)/2, and with principal values 60, 30 and about 0 the winner is (60 − 0)/2 = 30 MPa on the hoop-radial planes. Any time the smallest principal value is NOT the in-plane minimum, the out-of-plane pair outranks the in-plane one. Torsion bars, pressure vessels and shafts under combined load all live in this gap; the exercises will make you compute both reads every time.' },
    { kind: 'heading', text: 'The Swelling: Strains, Growth, and Volume' },
    { kind: 'para', text: 'Stresses principal by symmetry hand their strains to Hooke with the same elegance. The hoop strain combines its own stress with Poisson\u2019s pull-back from the axial: eps_h = (sigma_h − nu·sigma_a)/E = (60 − 0.3 × 30)/200000 = 255.0 microstrain. The axial strain does the mirror calculation: eps_a = (sigma_a − nu·sigma_h)/E = (30 − 0.3 × 60)/200000 = 60.0 microstrain. The vessel lengthens by 60 micro per unit length and swells by 255 micro around its girth — the shell grows 4.25 times faster around than along, a direct fingerprint of the 2:1 stress ratio working through Poisson.' },
    { kind: 'para', text: 'Radial growth falls out of the hoop strain without any new mechanics: a circle of radius r growing at hoop strain eps_h gains delta_r = r·eps_h = 150 × 2.55e-4 = 0.03825 mm — the diameter widens 0.0765 mm, about the thickness of a human hair, per atmosphere-and-a-bit of gauge pressure. The volumetric strain of the enclosed gas adds the three principal strains: 2·eps_h + eps_a = 570.0 microstrain, so a litre of vessel volume becomes 1.00057 litres. Small numbers, but they are the numbers relief valves, clearance fits and strapping tensions quietly live by.' },
    { kind: 'para', text: 'The strain ledger also feeds the rosette lesson directly, and the connection is worth spelling out. Bond a 45-degree rosette to the outside of the carried vessel — gauges along the hoop, along the 45-degree diagonal and along the axis — and it reads eps_0 = 255.0, eps_90 = 60.0 and eps_45 = eps_avg + gamma_xy/2 = (255.0 + 60.0)/2 + 0 = 157.5 microstrain: the zero gamma_xy is the signature of an already-principal state, the experimental confirmation that symmetry left no shear to resolve. The gauge walk of seat 7.3 thus ends where this lesson begins: three voltages, one state, and a circle that needs no rotation. The seat 7.2 strain circle of this vessel would have centre (255.0 + 60.0)/2 = 157.5 micro and radius (255.0 − 60.0)/2 = 97.5 micro — the same 2:1 ratio carried into strain language by Hooke and Poisson together.' },
    { kind: 'table', caption: 'The WS10 cylinder ledger — every number engine-pinned', head: ['quantity', 'value', 'how it was earned'], rows: [
      ['sigma_h (hoop)', '60.0 MPa', 'burst balance p·2r·L = sigma_h·2t·L'],
      ['sigma_a (axial)', '30.0 MPa', 'end balance p·pi·r² = sigma_a·2·pi·r·t'],
      ['sigma_r (radial)', '~ 0 MPa', '−p inside to 0 outside; noise vs 60'],
      ['max shear in-plane', '15.0 MPa', '(sigma_h − sigma_a)/2, 45 deg planes'],
      ['max shear ABSOLUTE', '30.0 MPa', '(sigma_h − sigma_r)/2, hoop-radial planes'],
      ['eps_hoop', '255.0 micro', '(sigma_h − nu·sigma_a)/E'],
      ['eps_axial', '60.0 micro', '(sigma_a − nu·sigma_h)/E'],
      ['delta_r', '0.03825 mm', 'r·eps_h = 150 × 2.55e-4'],
      ['volumetric strain', '570.0 micro', '2·eps_h + eps_a'],
      ['t required at 120 MPa brief', '1.5 mm', 't = pr/sigma_allow'],
    ] },
    { kind: 'heading', text: 'The Sphere: the Point-Circle Limit' },
    { kind: 'para', text: 'Curve the vessel the other way — make it spherical with the same r 150 mm, t 3 mm and p 1.2 MPa — and every tangential direction becomes simultaneously a hoop and an axial direction. The stress is sigma = pr/2t = 30.0 MPa in EVERY tangential direction: equal to the cylinder\u2019s axial, HALF its hoop. No direction is preferred, so no shear exists on any plane through the point, and the Mohr circle of seat 7.1 shrinks to a single point at 30 MPa. That point-circle is the hydrostatic-tension limit the 7.1 grammar promised and rarely delivered: an honest circle of radius zero.' },
    { kind: 'para', text: 'The strains follow the uniform state: eps = sigma(1 − nu)/E = 30 × 0.7/200000 = 105.0 microstrain in every tangential direction, radial growth delta_r = 150 × 1.05e-4 = 0.01575 mm, and volumetric strain 3·eps = 315.0 microstrain — against the cylinder\u2019s 570.0. The sphere works its wall at half the peak stress AND swells less, from the same metal at the same pressure. That double win is the whole reason LPG bullets, deep-sea housings and astronaut pressure vessels are spheres wherever geometry allows; where it does not, the cylinder\u2019s axial direction gets recruited with domed ends that keep the shell close to the membrane ideal.' },
    { kind: 'figure', caption: 'Figure F5 — The sphere comparison: the cylinder element 60/30 against the sphere\u2019s uniform 30-every-direction, the Mohr circle shrunk to a point at R = 0', svg: somYF5() },
    { kind: 'figure', caption: 'Figure F6 — The swelling ledger: delta_r 0.03825 against 0.01575 mm and volumetric 570.0 against 315.0 microstrain, the sphere\u2019s double win in bars', svg: somYF6() },
    { kind: 'table', caption: 'Cylinder versus sphere at identical p 1.2 MPa, r 150 mm, t 3 mm', head: ['quantity', 'cylinder', 'sphere', 'the honest read'], rows: [
      ['peak membrane stress', '60.0 MPa hoop', '30.0 MPa uniform', 'the sphere works the wall at HALF the peak'],
      ['stress state', '60 / 30 / ~0', '30 / 30 / ~0', 'cylinder 2:1; sphere equal-equal'],
      ['max shear in-plane', '15.0 MPa', '0 MPa', 'the sphere has none on any plane'],
      ['max shear absolute', '30.0 MPa', '0 MPa', 'point-circle: R = 0'],
      ['tangential strain', '255.0 micro', '105.0 micro', 'uniform beats the hoop-ladder'],
      ['axial strain', '60.0 micro', '105.0 micro', 'the sphere strains equally everywhere'],
      ['delta_r', '0.03825 mm', '0.01575 mm', 'the sphere swells under half as far'],
      ['volumetric strain', '570.0 micro', '315.0 micro', '55.2631579 percent of the cylinder\u2019s'],
    ] },
    { kind: 'heading', text: 'The Design Walk and the Chapter\u2019s Close' },
    { kind: 'para', text: 'Design is the same arithmetic run backwards. The brief: a vessel of radius 150 mm must hold p 1.2 MPa at a hoop stress no more than 120 MPa. The hoop law inverts without ceremony: t = pr/sigma_allow = 1.2 × 150/120 = 1.5 mm. The carried vessel\u2019s seated wall of 3 mm therefore clears the brief with a 60 MPa margin — it works at 60.0 against a 120 ceiling, a factor of two, exactly the safety posture codes expect of a vessel whose failure mode is a lengthwise rip. Add the corrosion allowance and the rolling tolerance and the seated 3 mm is a sensible shop answer, not an accident.' },
    { kind: 'para', text: 'The same walk prices the shell\u2019s other quiet decisions. The absolute-max-shear clause sets what the material must survive in shear: 30.0 MPa against the carried steel\u2019s shear yield 144.3376 MPa — a wide margin, which is why thin gas vessels fail by tearing at defects long before any shear mechanism wakes. The strain ledger sets the clearances: a pipe sliding into this vessel\u2019s end fitting must tolerate 0.03825 mm of radial growth plus the axial stretch of 60 micro per metre of shell, or the joint will feel the pressure as a pre-load it was never designed for. And the dome question — where a cylinder must end, the head that closes it — is priced by the same 2:1 arithmetic bent into a meridian, the first step into the thin-shell theory this book deliberately leaves at the door.' },
    { kind: 'para', text: 'One echo closes the chapter. The WS12 junction state — the carried I-beam\u2019s web-flange junction at the peak moment, sigma_x 42.4612787 MPa with tau_xy 3.4017274 MPa — went through seat 7.1\u2019s circle: centre 21.2306394, R 21.5014371, sigma_1 42.7320765, sigma_2 −0.2707977, theta_p 4.5514865 degrees. Every number of that walk was necessary: the beam needed its state gathered, rotated and read. The vessel needed nothing — its state arrived principal, and the only honest work was remembering to add the third circle. That contrast is the chapter\u2019s parting lesson: transformation is a tool for states that are not yet principal, and the best engineers know when the tool has no work to do.' },
    { kind: 'example', title: 'Worked example — WS11: the sphere priced and the point-circle read', steps: [
      'Same r 150 mm, t 3 mm, p 1.2 MPa: sigma = pr/2t = 30.0 MPa in every tangential direction.',
      'Equal principal stresses mean zero shear on EVERY plane: the Mohr circle has radius R = 0 — the hydrostatic-tension limit.',
      'Strain by Hooke with the biaxial correction: eps = sigma(1 − nu)/E = 30 × 0.7/200000 = 105.0 microstrain.',
      'Radial growth delta_r = r·eps = 0.01575 mm — less than half the cylinder\u2019s 0.03825 mm.',
      'Volumetric strain 3·eps = 315.0 micro vs the cylinder\u2019s 570.0: the sphere swells to 55.2631579 percent of the cylinder volume strain at half the peak stress.',
    ], answer: 'The sphere works at 30.0 MPa uniform with a point-circle Mohr read, strains 105.0 micro equally in all tangential directions, and swells 0.01575 mm — the efficiency story in four engine numbers.' },
    { kind: 'example', title: 'Worked example — WS12: the beam junction echo', steps: [
      'The carried WS9 I-beam junction at the peak moment: sigma_x 42.4612787 MPa, tau_xy 3.4017274 MPa — a state that is NOT principal.',
      'The seat 7.1 circle: centre (42.4612787 + 0)/2 = 21.2306394 MPa, R = sqrt(21.2306394² + 3.4017274²) = 21.5014371 MPa.',
      'The reads: sigma_1 42.7320765 MPa, sigma_2 −0.2707977 MPa, theta_p 4.5514865 degrees — a real rotation was needed.',
      'The contrast: the vessel\u2019s state needed theta_p = 0; the beam\u2019s needed 4.5514865 degrees and a full circle walk to price its max shear 21.5014371 MPa.',
      'The close: transformation is the tool for states not yet principal — and the craft is knowing when the state already sits on its own diameter.',
    ], answer: 'The junction echoes through the 7.1 circle at centre 21.2306394, R 21.5014371, sigma_1 42.7320765, theta_p 4.5514865 deg — against the vessel\u2019s theta_p 0, the chapter\u2019s closing contrast.' },
    { kind: 'terms', items: [
      { term: 'Thin-walled vessel', def: 'A pressurized shell whose wall is thin enough that stress is uniform through it — the honest bound t/r of at most about 0.1, with the carried vessel at 0.02.' },
      { term: 'Hoop stress', def: 'The circumferential tension sigma_h = pr/t, the vessel\u2019s bigger principal stress, carried by the wall bands that hold the burst of any lengthwise half-tube free body.' },
      { term: 'Axial stress', def: 'The endwise tension sigma_a = pr/2t, carried by the wall ring that resists the pressure pushing the closed ends out; always half the hoop in a thin cylinder.' },
      { term: 'Radial stress', def: 'The through-wall compression ranging from −p at the inside face to 0 at the outside; treated as approximately zero at the wall in the thin-wall law, and the third principal value of the vessel state.' },
      { term: 'The 2:1 ratio', def: 'sigma_h = 2·sigma_a exactly, a structural consequence of the two free-body cuts; the reason pressurized pipes split lengthwise and longitudinal seams are inspected hardest.' },
      { term: 'Absolute maximum shear', def: 'The largest of the three pairwise half-differences of principal stresses; with radial about zero it is sigma_h/2 = 30 MPa on the hoop-radial planes — twice the in-plane 15 MPa the 2-D circle shows.' },
      { term: 'Volumetric strain', def: 'The sum of the three principal strains — 2·eps_h + eps_a = 570.0 microstrain for the carried cylinder, 3·eps = 315.0 micro for the sphere; the number relief valves and clearance fits live by.' },
      { term: 'Spherical efficiency', def: 'The sphere\u2019s double win at identical p, r, t: half the peak membrane stress and less than half the swelling (delta_r 0.01575 vs 0.03825 mm), which is why storage bullets are spheres.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A thin cylinder carries p 0.8 MPa at mean radius 100 mm with wall 2.5 mm. Read its hoop and axial stresses and state the ratio.', solution: [
          'The hoop law: sigma_h = pr/t = 0.8 × 100/2.5 = 32.0 MPa.',
          'The axial law: sigma_a = pr/2t = 0.8 × 100/5 = 16.0 MPa.',
          'The ratio 32.0/16.0 = 2 exactly — the structural 2:1, independent of p, r and t.',
          'The thin-wall bound: t/r = 2.5/100 = 0.025, comfortably inside the honest 0.1.',
        ], answer: 'Hoop 32.0 MPa, axial 16.0 MPa — the 2:1 pair exactly, at t/r 0.025.' },
        { q: 'A spherical vessel of radius 250 mm and wall 5 mm holds p 1.6 MPa. What does its wall carry, and what would a cylinder of the same r, t and p carry?', solution: [
          'Sphere: sigma = pr/2t = 1.6 × 250/10 = 40.0 MPa, uniform in every tangential direction.',
          'Cylinder hoop: pr/t = 1.6 × 250/5 = 80.0 MPa.',
          'The sphere works the wall at HALF the cylinder hoop — 40.0 against 80.0 — the efficiency ratio pr/2t : pr/t.',
          'The cylinder\u2019s axial would read 40.0 MPa: the sphere\u2019s uniform value IS the cylinder axial, everywhere.',
        ], answer: 'Sphere 40.0 MPa uniform; the same-geometry cylinder hoods at 80.0 MPa — exactly half.' },
        { q: 'For the carried WS10 vessel (r 150 mm, t 3 mm, p 1.2 MPa), read the in-plane maximum shear stress and the planes it lives on.', solution: [
          'In-plane circle: centre (60 + 30)/2 = 45 MPa, radius (60 − 30)/2 = 15.0 MPa.',
          'The max in-plane shear is 15.0 MPa on planes at 45 degrees to the hoop direction.',
          'The normal stress on those planes equals the circle centre: 45 MPa.',
          'Hold the absolute read for L3 — the in-plane number is only ever the 2-D projection.',
        ], answer: 'In-plane max shear 15.0 MPa at 45 degrees to the hoop, on 45 MPa normal stress.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Design walk: a vessel of radius 200 mm must hold p 1.2 MPa at hoop stress at most 80 MPa. Find the minimum wall and check the thin-wall bound.', solution: [
          'Invert the hoop law: t = pr/sigma_allow = 1.2 × 200/80 = 3.0 mm.',
          'The bound: t/r = 3/200 = 0.015, deep inside the honest 0.1 — the thin-wall law is self-consistent at its own answer.',
          'At the seated t 3 mm the vessel works its hoop at exactly 80 MPa: zero margin, so practice would seat a corrosion allowance on top.',
          'The axial stress at that wall: pr/2t = 40.0 MPa — half the hoop, as always.',
        ], answer: 't_min 3.0 mm at t/r 0.015; the axial companion reads 40.0 MPa.' },
        { q: 'A cylinder of radius 150 mm must grow by delta_r = 0.06 mm under pressure. Find the hoop strain required and the hoop stress that produces it (nu 0.30, E 200 GPa).', solution: [
          'The growth law inverts: eps_h = delta_r/r = 0.06/150 = 4.0e-4 = 400.0 microstrain.',
          'Hooke for the vessel: eps_h = (sigma_h − nu·sigma_a)/E with sigma_a = sigma_h/2, so eps_h = sigma_h(1 − nu/2)/E = 0.85·sigma_h/E.',
          'Invert: sigma_h = eps_h·E/0.85 = 400e-6 × 200e9/0.85 = 94.1176471 MPa.',
          'The axial companion: sigma_a = 47.0588235 MPa — the 2:1 ratio intact.',
        ], answer: 'eps_h 400.0 micro; sigma_h 94.1176471 MPa (sigma_a 47.0588235 MPa) through the 0.85 Poisson factor.' },
        { q: 'Read the volumetric strain of the carried WS10 vessel and explain the 2 in 2·eps_h + eps_a.', solution: [
          'The ledger: eps_h 255.0 micro, eps_a 60.0 micro — engine-pinned.',
          'Volumetric: 2 × 255.0 + 60.0 = 570.0 microstrain.',
          'The 2 counts the two circumferential directions: the girth is a circle, and its area (hence the volume) scales with the SQUARE of the radius, so the hoop strain enters twice.',
          'The axial enters once: length scales linearly. One litre of vessel volume becomes 1.00057 litres.',
        ], answer: '570.0 microstrain — the hoop counted twice because area scales with r², the axial once.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two cuts, one vessel: show from the free bodies that sigma_a = sigma_h/2 for ANY thin cylinder, and verify the identity on the WS10 numbers.', solution: [
          'Hoop cut: p·2r·L = sigma_h·2t·L gives sigma_h = pr/t.',
          'Axial cut: p·pi·r² = sigma_a·2·pi·r·t gives sigma_a = pr/2t.',
          'Divide: sigma_a/sigma_h = (pr/2t)/(pr/t) = 1/2 — structural, no numbers involved.',
          'Verification on the carries: 60.0 = 1.2 × 150/3 and 30.0 = 1.2 × 150/6; 30.0 = 60.0/2 exactly.',
        ], answer: 'Both laws reduce to pr/t and pr/2t; the ratio is 1/2 by algebra and 60.0/30.0 = 2 by the engine.' },
        { q: 'The vessel\u2019s absolute maximum shear: compute all three pairwise half-differences for the WS10 state (60/30/~0), identify the winner and its planes.', figures: [{ caption: 'The exercise vessel Mohr triple: the same three-circle read, with the in-plane 15 and the absolute 60 marked on the doubled geometry.', svg: somYSol2() }], solution: [
          'The three candidates: (sigma_h − sigma_a)/2 = 15.0, (sigma_a − sigma_r)/2 = 15.0, (sigma_h − sigma_r)/2 = 30.0 MPa.',
          'The winner is the hoop-radial pair: 30.0 MPa, TWICE the in-plane read.',
          'Its planes sit at 45 degrees between the hoop and radial directions — they cut THROUGH the wall, not around it.',
          'The 2-D circle of seats 7.1-7.2 never sees this read; it is the honest 3-D clause the vessel exposes.',
        ], answer: 'Absolute max shear 30.0 MPa on the hoop-radial 45-degree planes; both in-plane candidates read 15.0.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Judgment: for identical p, r, t, rank cylinder against sphere on peak stress, max shear and swelling, and say what each ranking buys the designer.', solution: [
          'Peak stress: sphere 30.0 = half the cylinder hoop 60.0 — the sphere needs half the wall for the same brief, or works at half the stress for the same wall.',
          'Max shear: the cylinder carries an absolute 30.0 MPa (hoop-radial); the sphere carries ZERO on every plane — shear-driven failure modes simply switch off.',
          'Swelling: delta_r 0.01575 vs 0.03825 mm, volumetric 315.0 vs 570.0 micro — the sphere distorts less, kinder to seals and clearances.',
          'The costs: spheres are harder to manufacture and to stack; hence domed cylindrical shells where geometry or logistics demands a cylinder.',
        ], answer: 'The sphere wins all three reads (30 vs 60 MPa, 0 vs 30 MPa shear, 0.01575 vs 0.03825 mm); manufacturing and logistics buy back the cylinder.' },
        { q: 'The carried vessel\u2019s brief is sigma_h at most 120 MPa. Price the margin at the seated t 3 mm, then find the wall that would just saturate the brief.', solution: [
          'Working hoop at t 3 mm: sigma_h = 60.0 MPa against the 120 ceiling — margin 60.0 MPa, a factor of two.',
          'The saturating wall: t = pr/sigma_allow = 1.2 × 150/120 = 1.5 mm.',
          'The margin story: the seated wall is twice the saturating one — the factor-of-two posture codes expect of a vessel whose failure is a lengthwise rip.',
          'At t 1.5 mm the axial companion would read 60.0 MPa — the hoop of the 3 mm vessel: the ratio never rests.',
        ], answer: 'Margin 60.0 MPa at t 3 mm; the brief saturates at t 1.5 mm.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A second vessel: p 3.0 MPa, r 120 mm, t 3 mm. Read its stress pair, its absolute max shear, and check the thin-wall bound.', figures: [{ caption: 'The exercise vessel cut lengthwise: the same two-cut earn at the doubled pressure, with the engine readings stamped.', svg: somYSol1() }], solution: [
          'Hoop: pr/t = 3.0 × 120/3 = 120.0 MPa; axial: pr/2t = 60.0 MPa — the 2:1 intact.',
          'Absolute max shear: (sigma_h − sigma_r)/2 = 120.0/2 = 60.0 MPa on the hoop-radial planes; the in-plane read is 30.0.',
          'Thin-wall bound: t/r = 3/120 = 0.025 — inside the honest 0.1.',
          'Doubling p against the WS10 geometry doubled both stresses: the laws are linear in p.',
        ], answer: 'Hoop 120.0, axial 60.0 MPa; absolute max shear 60.0 MPa (in-plane 30.0); t/r 0.025.' }, { q: 'The WS12 echo with a twist: the carried I-beam junction (sigma_x 42.4612787, tau_xy 3.4017274 MPa) against the WS10 vessel state — which state needed a rotation, and what are the two sigma_1 reads?', solution: [
          'The junction through the 7.1 circle: centre 21.2306394, R 21.5014371, sigma_1 42.7320765 MPa at theta_p 4.5514865 degrees.',
          'The vessel state: already principal — theta_p 0, sigma_1 = sigma_h = 60.0 MPa with no circle work at all.',
          'The two sigma_1 reads: 42.7320765 (beam junction) vs 60.0 (vessel hoop) — and only the beam needed the transformation machinery.',
          'The honest close: the vessel\u2019s only subtle read is the 3-D clause — absolute max shear 30.0 vs in-plane 15.0.',
        ], answer: 'The junction rotated 4.5514865 degrees to sigma_1 42.7320765; the vessel needed nothing to reach sigma_1 60.0.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The derivation essay: earn BOTH vessel stresses from their free bodies, prove the 2:1 ratio, derive the absolute-max-shear clause, and close with the sphere as the point-circle limit — every number the engine pins.', solution: [
          'Hoop: cut lengthwise, balance p·2r·L against sigma_h·2t·L: sigma_h = pr/t — 60.0 MPa on the carries.',
          'Axial: cut the end, balance p·pi·r² = 84.8230016 kN against sigma_a·2·pi·r·t = sigma_a × 2827.4333882 mm²: sigma_a = pr/2t — 30.0 MPa.',
          'The ratio: (pr/2t)/(pr/t) = 1/2 by algebra alone — structural, not numeric; pipes split lengthwise because the bigger twin pries along the seam.',
          'The 3-D clause: principal values 60/30/~0; the largest pairwise half-difference is (60 − 0)/2 = 30.0 MPa on the hoop-radial planes — twice the in-plane 15.0 the 2-D circle shows.',
          'The sphere: every tangential direction is both hoop and axial, so sigma = pr/2t = 30.0 uniform, the circle radius collapses to zero, shear vanishes on every plane, and the swelling halves (delta_r 0.01575 mm, volumetric 315.0 micro) — the point-circle limit of the seat 7.1 grammar.',
        ], answer: 'Both stresses from equilibrium (60.0/30.0 MPa), the 2:1 by algebra, the absolute clause 30.0 MPa on hoop-radial planes, and the sphere as the R = 0 limit — the chapter\u2019s whole arc in one essay.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 7.4 check', items: [
      { q: 'For a thin cylinder (t/r well inside 0.1), the ratio of hoop to axial stress is…', options: [
        '1:1 — pressure acts equally in all directions inside the shell',
        '4:1 — the hoop carries the burst twice over and the curvature doubles it again',
        '2:1 — from the two free-body cuts, sigma_h = pr/t and sigma_a = pr/2t, structurally for ANY p, r, t',
        '1:2 — the axial direction carries the longer path',
        'whatever pi makes it — the ratio depends on the radius',
      ], answer: 2, explain: 'The two cuts fix it by algebra: the lengthwise burst balance gives sigma_h = pr/t and the end balance gives sigma_a = pr/2t, so the ratio is exactly 2 and carries no dependence on p, r or t (option 4 dies on the same algebra — r cancels). Option 0 is the sphere\u2019s state, not the cylinder\u2019s: pressure acts equally on the GAS, but the shell\u2019s two directions resist through different free bodies. Option 1 invents curvature doubling that no cut produces. The engine\u2019s own pair, 60.0 over 30.0 MPa, is this ratio wearing numbers.' },
      { q: 'The ABSOLUTE maximum shear stress in the WS10 vessel (principal values 60/30/~0 MPa) is…', options: [
        '45.0 MPa — the average of hoop and axial, misread as a shear',
        '15.0 MPa — the in-plane circle radius, which is the whole answer in 2-D',
        '90.0 MPa — the hoop-axial difference, not halved',
        '30.0 MPa — (sigma_h − sigma_r)/2 on the hoop-radial planes, twice the in-plane read',
        'zero — the state is principal, and principal states carry no shear anywhere',
      ], answer: 3, explain: 'Three principal values make three circles; the largest radius is (60 − 0)/2 = 30.0 MPa, and it lives on planes at 45 degrees between hoop and radial — planes the in-plane circle cannot see. Option 1 is the honest IN-PLANE answer (60 − 30)/2 = 15.0 and exactly the trap the 3-D clause exists to catch: with the smallest principal value out of plane, the absolute read doubles. Option 2 forgets the half in the shear definition. Option 0 averages stresses into a fake shear. Option 4 over-praises the principal state: principal PLANES carry no shear, but 45-degree cuts through the same point still do.' },
      { q: 'A sphere and a cylinder share p 1.2 MPa, r 150 mm, t 3 mm. The sphere\u2019s Mohr circle…', options: [
        'is the cylinder\u2019s circle shifted right by the axial stress',
        'has the same radius as the cylinder\u2019s in-plane circle but a different centre',
        'does not exist for spheres; Mohr is only for plane stress',
        'doubles, because the sphere curves in two directions',
        'shrinks to a single point at 30.0 MPa — equal principals in every tangential direction, zero shear on every plane',
      ], answer: 4, explain: 'In the sphere every tangential direction is simultaneously hoop and axial, so sigma = pr/2t = 30.0 MPa uniformly: the principal values are equal, the circle\u2019s radius R = (sigma_1 − sigma_2)/2 collapses to zero, and a point-circle means no plane through the point carries shear — the hydrostatic-tension limit of the seat 7.1 grammar. Option 0 describes a translation that no symmetry produces. Option 1 mistakes the sphere for another 2-D state with the same spread. Option 3\u2019s intuition is backwards: the second curvature HALVES the stress (pr/2t), it does not double the circle. Option 2 forgets that a uniform biaxial tension IS a plane stress — the emptiest plane stress there is.' },
      { q: 'The thin-wall assumption is honest when…', options: [
        'the pressure is small, regardless of the wall thickness',
        'the material is ductile enough to average the stress gradient',
        'r exceeds 150 mm specifically — the carried vessel\u2019s radius is the bound',
        'the vessel is spherical, since spheres have no through-wall gradient',
        't/r is at most about 0.1, so the stress is effectively uniform through the wall — the WS10 vessel sits at 0.02',
      ], answer: 4, explain: 'The law is geometric, not material or dimensional in any absolute sense: at t/r up to about 0.1 the through-wall variation stays small enough to ignore, and uniform-stress free bodies like F1 and F2 become honest. The carried vessel\u2019s 0.02 and the exercise vessels at 0.015-0.025 all sit well inside. Option 0 confuses the LOAD with the GEOMETRY: a thin wall at huge pressure still varies if t/r grows. Option 1 invents a material averaging that no free body uses. Option 2 hard-codes one vessel\u2019s radius — the bound is the RATIO, which is why the 200 mm-radius exercise at t 3 mm (0.015) passes just as cleanly. Option 3 is false twice over: spheres have the same through-wall −p-to-0 jump; the thin-wall law just prices their membrane stress.' },
      { q: 'The swelling ledger at identical p, r, t: the sphere\u2019s volumetric strain against the cylinder\u2019s is…', options: [
        '315.0 against 570.0 micro — 55.2631579 percent, the sphere swells to just over half the cylinder\u2019s',
        'equal — same pressure, same volume change',
        '570.0 against 315.0 micro — the sphere swells MORE because it curves two ways',
        'zero in both — pressure compresses the gas, not the shell',
        'double in the sphere — two curvatures, two strains',
      ], answer: 0, explain: 'The engine ledger: the cylinder\u2019s 2·eps_h + eps_a = 2 × 255.0 + 60.0 = 570.0 microstrain against the sphere\u2019s 3·eps = 3 × 105.0 = 315.0 micro — the sphere reaches 315/570 = 55.2631579 percent of the cylinder\u2019s volume strain, on top of working at half the peak stress. Option 1 ignores that the STATES differ (60/30 ladder vs uniform 30). Option 2 swaps the two vessels and invents a two-curvature bonus that actually halves the stress. Option 3 confuses the gas\u2019s compression with the SHELL\u2019s strain — the ledger prices the wall\u2019s swelling, not the contents. Option 4 doubles down on the same curvature fall-back: two directions of curvature are why the sphere is EFFICIENT, not why it swells.' },
    ] },
  ],
}


export const chapter7: Chapter = {
  number: 7,
  slug: 'transformations-mohr',
  title: 'Transformation of Stress and Strain',
  summary:
    'Plane stress transformation by the equations and by Mohr\u2019s circle — constructed honestly, read for principal stresses and maximum shear; plane strain transformation with Mohr\u2019s circle again; strain measurement by gauges and rosettes resolved into principal strains and stresses; thin cylinders under pressure as the first transformation application.',
  status: 'complete',
  lessons: [lessonSom701, lessonSom702, lessonSom703, lessonSom704],
  plannedLessons: [],
}
