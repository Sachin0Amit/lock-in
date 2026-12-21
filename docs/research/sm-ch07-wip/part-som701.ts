import type { Block, Lesson } from '../../../src/data/library/types'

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
