import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som303 — seat 3.3 'Saint-Venant, Stress Concentrations, Multiaxial
 * Loading' (ENG RUN 23). Every number rides the 178 GREEN pins of
 * scripts/pin_check_sm3.py at the pinned rounding exactly (W0 the P/A read:
 * P 10 kN on A0 78.5398 mm² -> sigma 127.3240 MPa; W1 Saint-Venant: the
 * perturbation dies within ~ the largest cross-section dimension — the
 * witness bar d0 10 mm honest beyond ~10-25 mm, the L0 50 gauge 5 diameters
 * in; W2 the hole: w 40, t 5, d 10, P 12 kN — gross 200 mm² 60 MPa, net
 * 150 mm² 80 MPa, d/w 0.25, K 2.62 (OUR chart read), sigma_max 209.6; W3
 * the fillet: w 40 -> 24, t 5, r 6 — D/d 1.6666667, r/d 0.25, K 1.55,
 * sigma_0 100, sigma_max 155.0; W4 generalized Hooke (nu 0.30): state
 * (100, 0, −50) MPa -> eps_x 0.000575, eps_y −0.000075, eps_z −0.0004; W5
 * dilatation e = 1e-4 = (1−2nu)·50/200000, k = 166666.6667 MPa, hydrostatic
 * 100 -> e = 6e-4 via e = 3(1−2nu)·sigma_h/E (the ENGINE-TRUTH correction:
 * the pre-prose formula had (1−nu) for (1−2nu)); W6 the thin tube: d 100,
 * t 2.5, p 2 — hoop 40, long 20, radial ~0, eps_h 1.7e-4, delta_d 0.017,
 * eps_l 4e-5, delta L(200) 0.008; variants E1 A_net 228, sigma 78.9474; E3
 * sigma_0 75, sigma_max 196.5; E4 K 1.80, sigma_0 90, sigma_max 162; E5
 * eps 0.00066/−0.00038/−0.00012, e 1.6e-4; E8 hoop 32, long 16, eps_h
 * 1.36e-4, delta_d 0.01088; E9 open tube eps_h 2e-4, delta_d 0.02, diff
 * 0.003; E10 FOS 1.1928 on sigma_max vs 3.125 on net; E13 line 6e-4).
 * Helper family somJ (stems somJ, c303, f303), palette c303 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register §§2.12-2.18 (multiaxial loading; generalized Hooke's law,
 * dilatation; bulk modulus, Saint-Venant's principle, stress
 * concentrations) + NPTEL IITKGP lecs 15-17 (thin-walled vessels) + MIT
 * 2.001 (SOURCE_LOG eng-sm-ch03-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c303 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f303 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somJSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somJTxt = (x: number, y: number, s: string, size = 13, color = c303.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somJLine = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somJRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somJCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somJDot = (x: number, y: number, color = c303.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somJPoly = (pts: [number, number][], color = c303.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somJArrow = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somJLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — Saint-Venant zones: a concentrated pull spreads over ~ the largest
 * cross-section dimension; the witness bar honest beyond 10-25 mm. */
const somJF1 = (): string => {
  const parts: string[] = []
  parts.push(somJRect(80, 70, 320, 40, c303.teal, '', 0, 2))
  parts.push(somJTxt(240, 95, 'the specimen (d₀ 10 mm)', 11.5, c303.white, 'middle', '700'))
  parts.push(somJArrow(60, 60, 88, 74, c303.red, 2.5))
  parts.push(somJArrow(60, 120, 88, 106, c303.red, 2.5))
  parts.push(somJTxt(52, 46, 'grips', 11, c303.red, 'end'))
  parts.push(somJRect(80, 70, 110, 40, c303.amber, c303.amber, 2.5, 2))
  parts.push(somJTxt(135, 130, 'the perturbed zone', 10.5, c303.amber, 'middle', '700'))
  parts.push(somJTxt(135, 146, '≈ one dimension deep', 10, c303.mid, 'middle'))
  parts.push(somJTxt(300, 130, 'beyond ~10-25 mm: σ = P/A honest (127.3240 MPa at P 10 kN)', 11, c303.tealInk, 'middle', '700'))
  parts.push(somJLine(430, 60, 430, 150, c303.ink, 1.6, '4 3'))
  parts.push(somJTxt(470, 76, 'gauge L₀ 50 mm', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 94, '= 5 diameters —', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 112, 'safely inside', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 130, 'the honest zone', 10.5, c303.tealInk, 'start'))
  return somJSvg(560, 168, 'Saint-Venant zones: the grip perturbation dies within about one cross-section dimension, leaving the P over A read honest along the middle of the specimen', parts)
}

/* F2 — the hole in the flat bar: w 40, t 5, d 10; the stress profile across
 * the net section peaks at 209.6 MPa (K 2.62 × net 80). */
const somJF2 = (): string => {
  const parts: string[] = []
  parts.push(somJRect(50, 60, 460, 50, c303.panel, c303.ink, 2, 2))
  parts.push(somJCirc(280, 85, 22, c303.teal, c303.tealInk, 2.5))
  parts.push(somJTxt(280, 130, 'hole d 10 (d/w 0.25)', 11, c303.tealInk, 'middle', '700'))
  parts.push(somJArrow(24, 85, 50, 85, c303.red, 3))
  parts.push(somJArrow(536, 85, 510, 85, c303.red, 3))
  parts.push(somJTxt(280, 46, 'P = 12 kN on w 40 × t 5', 11.5, c303.ink, 'middle', '700'))
  parts.push(somJPoly([[60, 168], [240, 168], [258, 138], [302, 138], [320, 168], [500, 168]], c303.orange, 2.6))
  parts.push(somJLine(240, 168, 510, 168, c303.ink, 1.4))
  parts.push(somJDot(280, 138, c303.red, 5))
  parts.push(somJTxt(280, 122, 'σ_max ≈ 209.6 MPa', 11, c303.red, 'middle', '700'))
  parts.push(somJTxt(430, 186, 'far field: 60 MPa gross', 10.5, c303.mid, 'middle'))
  parts.push(somJTxt(190, 186, 'net 80 MPa (A_net 150 mm²)', 10.5, c303.tealInk, 'middle'))
  parts.push(somJTxt(280, 212, 'the hole concentrates: 2.62 × the net-section stress, right at its flank', 11.5, c303.tealInk, 'middle', '700'))
  return somJSvg(560, 228, 'The hole in the flat bar: gross stress 60 megapascals, net stress 80, and the concentration profile peaking at about 209.6 megapascals at the hole flank', parts)
}

/* F3 — the fillet step: w 40 -> 24, t 5, r 6; flow lines squeeze through
 * the step; K 1.55 on sigma_0 100 = 155.0 MPa at the fillet toe. */
const somJF3 = (): string => {
  const parts: string[] = []
  parts.push(somJPoly([[40, 60], [180, 60], [180, 68], [200, 68], [200, 74], [330, 74], [330, 114], [200, 114], [200, 106], [180, 106], [180, 120], [40, 120]], c303.panel, 2, c303.panel))
  parts.push(somJPoly([[40, 60], [180, 60], [180, 68], [200, 68], [200, 74], [330, 74], [330, 114], [200, 114], [200, 106], [180, 106], [180, 120], [40, 120]], c303.ink, 2.2))
  parts.push(somJCirc(200, 74, 12, c303.amber, c303.amber, 2.4))
  parts.push(somJTxt(262, 56, 'fillet r 6', 11, c303.amber, 'middle', '700'))
  parts.push(somJTxt(110, 92, 'w 40', 11, c303.tealInk, 'middle'))
  parts.push(somJTxt(265, 96, 'd 24', 11, c303.tealInk, 'middle'))
  parts.push(somJArrow(20, 90, 44, 90, c303.red, 3))
  parts.push(somJTxt(280, 146, 'D/d 1.6666667, r/d 0.25 → K 1.55 (our chart read)', 11, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(280, 166, 'σ₀ = 12000/(24 × 5) = 100 MPa → σ_max ≈ 155.0 MPa at the toe', 11.5, c303.red, 'middle', '700'))
  parts.push(somJTxt(280, 188, 'sharp corners are broken corners: the radius is the design', 11, c303.mid, 'middle'))
  return somJSvg(560, 204, 'The fillet step: width 40 stepping to 24 through a radius 6 fillet, flow lines squeezing through the toe where the stress reaches about 155 megapascals', parts)
}

/* F4 — the triaxial element: three stress components (100, 0, −50) and the
 * three normal strains they produce through the generalized law. */
const somJF4 = (): string => {
  const parts: string[] = []
  parts.push(somJRect(150, 70, 90, 90, c303.panel, c303.ink, 2, 3))
  parts.push(somJArrow(150, 90, 110, 90, c303.red, 2.5))
  parts.push(somJArrow(240, 90, 280, 90, c303.red, 2.5))
  parts.push(somJTxt(195, 80, 'σ_x 100', 11, c303.red, 'middle', '700'))
  parts.push(somJArrow(170, 160, 170, 196, c303.green, 2.5))
  parts.push(somJArrow(220, 70, 220, 34, c303.green, 2.5))
  parts.push(somJTxt(262, 30, 'σ_y 0', 11, c303.green, 'middle', '700'))
  parts.push(somJArrow(150, 140, 118, 158, c303.teal, 2.5))
  parts.push(somJArrow(240, 90, 272, 72, c303.teal, 2.5))
  parts.push(somJTxt(300, 108, 'σ_z −50', 11, c303.teal, 'middle', '700'))
  parts.push(somJTxt(195, 180, 'the element', 10.5, c303.tealInk, 'middle'))
  parts.push(somJTxt(400, 60, 'ε_x = +0.000575 (stretches)', 11, c303.tealInk, 'start'))
  parts.push(somJTxt(400, 82, 'ε_y = −0.000075 (Poisson)', 11, c303.tealInk, 'start'))
  parts.push(somJTxt(400, 104, 'ε_z = −0.0004 (compresses)', 11, c303.tealInk, 'start'))
  parts.push(somJTxt(400, 134, 'one law, three answers:', 11, c303.ink, 'start', '700'))
  parts.push(somJTxt(400, 154, 'each strain carries every stress,', 10.5, c303.mid, 'start'))
  parts.push(somJTxt(400, 172, 'weighted by ν = 0.30', 10.5, c303.mid, 'start'))
  parts.push(somJTxt(300, 216, 'ε_x = (σ_x − ν(σ_y + σ_z))/E — the generalized Hooke\u2019s law', 12, c303.tealInk, 'middle', '700'))
  return somJSvg(560, 234, 'The triaxial element with stress components 100, 0 and minus 50 megapascals and the three normal strains the generalized law returns', parts)
}

/* F5 — the dilatation map: e = (1−2ν)(σ_sum)/E; the k line E/(3(1−2ν))
 * rising to infinity as ν → 0.5 (the incompressible wall). */
const somJF5 = (): string => {
  const parts: string[] = []
  const ox = 70, oy = 180, w = 320, h = 120
  const X = (nu: number) => ox + (nu / 0.5) * w
  const Y = (k: number) => oy - (k / 500000) * h
  parts.push(somJLine(ox, oy, ox + w + 16, oy, c303.ink, 2))
  parts.push(somJLine(ox, oy, ox, oy - h - 14, c303.ink, 2))
  parts.push(somJTxt(ox + w / 2, oy + 20, 'ν (Poisson)', 11, c303.ink))
  parts.push(somJTxt(ox - 40, oy - h / 2 - 6, 'k (MPa)', 11, c303.ink, 'middle'))
  parts.push(somJPoly([[X(0.0), Y(66666.7)], [X(0.1), Y(83333.3)], [X(0.2), Y(111111.1)], [X(0.3), Y(166666.7)], [X(0.4), Y(277777.8)], [X(0.47), Y(530303.0)]], c303.red, 2.6))
  parts.push(somJDot(X(0.3), Y(166666.7), c303.red, 5))
  parts.push(somJTxt(X(0.3) + 6, Y(166666.7) - 12, 'steel k 166666.6667', 10.5, c303.red, 'start', '700'))
  parts.push(somJLine(X(0.5), oy, X(0.5), oy - h - 10, c303.amber, 2, '5 4'))
  parts.push(somJTxt(X(0.5) - 6, oy - h - 20, 'ν → 0.5: k → ∞', 10.5, c303.amber, 'end', '700'))
  parts.push(somJTxt(520, 90, 'e = 3(1−2ν)σ_h/E', 11.5, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(520, 112, 'hydrostatic 100 MPa', 10.5, c303.mid, 'middle'))
  parts.push(somJTxt(520, 130, '→ e = 6e-4', 10.5, c303.mid, 'middle'))
  parts.push(somJTxt(300, 224, 'dilatation e = (1−2ν)(σ_x+σ_y+σ_z)/E — half-ν away from incompressibility', 11.5, c303.tealInk, 'middle', '700'))
  return somJSvg(580, 242, 'The bulk modulus map: k rising from 66667 megapascals at zero Poisson to infinity as nu approaches 0.5, the incompressible wall', parts)
}

/* F6 — the thin-walled tube: p 2 MPa, d 100, t 2.5; the wall element under
 * hoop 40 / long 20; delta_d 0.017 mm, delta L(200) 0.008 mm. */
const somJF6 = (): string => {
  const parts: string[] = []
  parts.push(somJCirc(170, 120, 62, c303.panel, c303.ink, 2.5))
  parts.push(somJCirc(170, 120, 54, c303.teal, c303.tealInk, 2))
  parts.push(somJTxt(170, 116, 'tube d 100', 11, c303.white, 'middle', '700'))
  parts.push(somJTxt(170, 132, 't 2.5, p 2', 10.5, c303.white))
  parts.push(somJArrow(60, 120, 104, 120, c303.red, 2.5))
  parts.push(somJArrow(280, 120, 236, 120, c303.red, 2.5))
  parts.push(somJTxt(170, 40, 'p from inside', 10.5, c303.red))
  parts.push(somJRect(340, 90, 80, 80, c303.amber, c303.ink, 2, 3))
  parts.push(somJArrow(380, 84, 380, 60, c303.red, 2.2))
  parts.push(somJTxt(380, 50, 'σ_h 40', 11, c303.red, 'middle', '700'))
  parts.push(somJArrow(426, 130, 452, 130, c303.green, 2.2))
  parts.push(somJTxt(452, 128, 'σ_l 20', 11, c303.green, 'start', '700'))
  parts.push(somJTxt(440, 190, 'the wall element', 10.5, c303.tealInk, 'middle'))
  parts.push(somJTxt(300, 226, 'hoop = pd/2t = 40 MPa, longitudinal = pd/4t = 20 MPa, radial ≈ 0', 11.5, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(300, 246, 'ε_h = (40 − 0.3×20)/200000 = 1.7e-4 → Δd 0.017 mm; ε_l 4e-5 → ΔL 0.008 mm', 11, c303.mid, 'middle'))
  return somJSvg(560, 264, 'The thin walled tube under 2 megapascals: the wall element carrying hoop stress 40 and longitudinal stress 20 megapascals, with the diameter growing 0.017 millimeters', parts)
}

/* S1 — E3's hole-variant ladder: w 36, t 4, d 9, P 8.1 kN → net 108 mm²,
 * σ₀ 75, K 2.62 → σ_max 196.5. */
const somJS1 = (): string => {
  const parts: string[] = []
  parts.push(somJTxt(300, 36, 'E3: the hole variant, the ladder in one strip', 12, c303.tealInk, 'middle', '700'))
  parts.push(somJRect(60, 60, 140, 34, c303.panel, c303.ink, 2, 4))
  parts.push(somJTxt(130, 82, 'w 36 × t 4', 11, c303.ink, 'middle', '700'))
  parts.push(somJArrow(210, 77, 250, 77, c303.ink, 2))
  parts.push(somJRect(255, 60, 140, 34, c303.teal, '', 0, 4))
  parts.push(somJTxt(325, 82, 'A_net 108 mm²', 11, c303.white, 'middle', '700'))
  parts.push(somJArrow(400, 77, 440, 77, c303.ink, 2))
  parts.push(somJRect(445, 60, 120, 34, c303.amber, '', 0, 4))
  parts.push(somJTxt(505, 82, 'σ₀ 75 MPa', 11, c303.ink, 'middle', '700'))
  parts.push(somJTxt(300, 124, 'K(d/w 0.25) = 2.62 → σ_max = 2.62 × 75 = 196.5 MPa', 12, c303.red, 'middle', '700'))
  parts.push(somJTxt(300, 148, 'P 8.1 kN on (36 − 9) × 4 = 108 mm² net', 11, c303.mid, 'middle'))
  parts.push(somJTxt(300, 172, 'same chart read as the witness hole — d/w 0.25 both times', 11, c303.tealInk, 'middle'))
  return somJSvg(600, 190, 'Exercise E3 solution figure: the ladder from plate dimensions to net area 108 to nominal stress 75 to maximum stress 196.5 megapascals', parts)
}

/* S2 — E8's tube variant: d 80, t 2, p 1.6 → hoop 32, long 16, Δd 0.01088. */
const somJS2 = (): string => {
  const parts: string[] = []
  parts.push(somJCirc(150, 110, 54, c303.panel, c303.ink, 2.5))
  parts.push(somJCirc(150, 110, 47, c303.teal, c303.tealInk, 2))
  parts.push(somJTxt(150, 106, 'd 80, t 2', 11, c303.white, 'middle', '700'))
  parts.push(somJTxt(150, 122, 'p 1.6 MPa', 10.5, c303.white))
  parts.push(somJRect(320, 76, 76, 68, c303.amber, c303.ink, 2, 3))
  parts.push(somJTxt(358, 104, 'hoop 32', 11, c303.ink, 'middle', '700'))
  parts.push(somJTxt(358, 124, 'long 16', 11, c303.ink, 'middle', '700'))
  parts.push(somJTxt(470, 84, 'ε_h = (32 − 0.3×16)/200000', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 104, '= 1.36e-4', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 124, 'Δd = 0.01088 mm', 11, c303.red, 'start', '700'))
  parts.push(somJTxt(300, 190, 'the same 2:1 hoop-to-long ratio — pd/2t over pd/4t — at every pressure', 11.5, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(300, 212, 'the Poisson term halves the hoop growth: (32 − 4.8) = 27.2 drives it', 11, c303.mid, 'middle'))
  return somJSvg(600, 230, 'Exercise E8 solution figure: the tube variant at 1.6 megapascals with hoop 32 and longitudinal 16 and diameter growth 0.01088 millimeters', parts)
}

export const lessonSom303: Lesson = {
  id: 'som-saint-venant-concentrations-multiaxial',
  number: '3.3',
  title: 'Saint-Venant, Stress Concentrations, Multiaxial Loading',
  concepts: ["Saint-Venant's principle", 'stress concentration factor', 'net section', 'fillet radius', 'generalized Hooke\u2019s law', 'dilatation', 'bulk modulus', 'hydrostatic state', 'thin-walled tube', 'hoop and longitudinal stress', 'Poisson coupling'],
  objectives: [
    'State Saint-Venant\u2019s principle as the working rule that σ = P/A is honest only beyond ~ the largest cross-section dimension, and place the witness bar\u2019s gauge inside the honest zone.',
    'Read the concentration charts honestly: K as a charted value at d/w and r/d, the maximum stress as K times the net-section nominal — 209.6 MPa at the pinned hole, 155.0 at the pinned fillet.',
    'Apply the generalized Hooke\u2019s law to a triaxial state and carry all three strains — including the Poisson cross-terms the one-dimensional bookkeeping never saw.',
    'Compute dilatation and the bulk modulus, and explain the ν → 0.5 incompressible wall that sends k to infinity.',
    'Price a thin-walled tube as the first multiaxial structure: hoop 2× longitudinal, the Poisson-corrected diametral growth 0.017 mm, and the open-ended contrast.',
  ],
  prerequisites: ['som-thermal-stresses-bookkeeping'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'para', text: 'Two quiet assumptions carried every answer of chapters 1-3: that the stress at a section is P/A, and that one stress component at a time tells the story. This final lesson of the axial arc prices both assumptions and then generalizes the bookkeeping that survives them. SAINT-VENANT\u2019S PRINCIPLE is the good news: the way a load is applied — grip, weld, pin — rearranges the stress only within roughly the largest cross-section dimension of the member, so the P/A read is honest everywhere else. STRESS CONCENTRATIONS are the bad news: where geometry jumps — a hole, a step, a sharp fillet — the stress climbs to a multiple K of the nominal, exactly where failure starts. And MULTIAXIAL LOADING is the generalization: real elements carry three stress components at once, and the strain in any direction feels all three through Poisson\u2019s ratio. The chapter\u2019s witness specimen (d₀ = 10 mm, A₀ = 78.5398 mm²) carries the argument one last time: at P = 10 kN the honest far-field read is 127.3240 MPa, and every statement in this lesson is about when and where that number holds.' },
    { kind: 'figure', caption: 'Saint-Venant\u2019s principle on the witness bar: the grip perturbation dies within about one cross-section dimension (10 mm here); the L₀ 50 mm gauge sits 5 diameters in — safely inside the honest zone where σ = P/A = 127.3240 MPa.', svg: somJF1() },
    { kind: 'heading', text: 'Saint-Venant: where the P/A read is honest' },
    { kind: 'para', text: 'The principle is stated as a distance, and the distance is geometric: elastic perturbations — how the load entered, how the support holds, how a hole interrupts — smooth out to the uniform P/A picture within a decay length of the order of the member\u2019s largest cross-section dimension. For the witness round bar (d₀ 10 mm) the working band is roughly 10-25 mm from any disturbance — our stated rule of thumb, honest about being a rule: the exact decay depends on the disturbance\u2019s shape. Beyond it, σ = 10000/78.5398 = 127.3240 MPa is a REAL stress, not an average. This is why the laboratory of lesson 2.3 placed its gauge L₀ = 50 mm — five diameters — away from the grips: the extensometer reads inside the honest zone, and the register\u2019s elastic slope is a material constant, not a grip artifact. It is also why a 10 mm gauge on the same bar (one diameter) would be risky: the perturbation could still own the read.' },
    { kind: 'callout', tone: 'theorem', title: 'Saint-Venant\u2019s principle, the working form', text: 'The details of load application change the stress field appreciably only within distances comparable to the largest cross-section dimension; beyond that, the section carries the statically equivalent uniform stress. Two consequences bookend the principle: strain gauges and gauges-lengths must sit outside the perturbed zone (the 5-diameter witness gauge), and design calculations may use σ = P/A for member proportions while treating local peaks separately (the concentration factors of the next heading).' },
    { kind: 'para', text: 'The principle also explains why chapter 1\u2019s oblique-plane and chapter 2\u2019s register numbers agreed at all: every pin in those chapters was read mid-gauge, five diameters from the grips. And it explains what a beginner feels as dishonesty — that σ = P/A cannot be true at a pinned end — with the honest answer: true, it is NOT true there, and it does not need to be. The P/A read is a far-field statement; near a disturbance the field is richer, and the next heading prices exactly how much richer when the disturbance is a hole or a step.' },
    { kind: 'heading', text: 'Stress concentrations: the K factor at holes and steps' },
    { kind: 'para', text: 'Drill a hole through a flat bar and the load must detour around it — the flow lines squeeze past the hole\u2019s flanks, and the stress there climbs to K times the nominal. The theory of elasticity solves the infinite plate exactly (K = 3 at a small hole in a wide plate); real finite bars are priced by CHARTS — K read against the geometry ratios. Our chart register, used consistently in this lesson and quoted as chart reads (approximate by nature, honest about it): a central hole at d/w = 0.25 gives K ≈ 2.62; a shoulder fillet at D/d = 1.6666667, r/d = 0.25 gives K ≈ 1.55; a sharper fillet at D/d = 1.5, r/d = 0.125 gives K ≈ 1.80. The nominal to multiply is the NET-section stress — the load divided by the area that survives the hole or the step.' },
    { kind: 'derivation', title: 'The pinned hole, from gross to peak', statement: 'One flat bar, one hole, three numbers — gross, net, and the concentrated maximum.', steps: [
      { label: 'The geometry and the gross read', formula: 'w = 40\\,\\text{mm},\\; t = 5\\,\\text{mm},\\; d = 10\\,\\text{mm},\\; P = 12\\,\\text{kN};\\; A_{gross} = 200\\,\\text{mm}^2,\\; \\sigma_{gross} = 60\\,\\text{MPa}', explanation: 'The far-field stress the bar would carry without the hole — the Saint-Venant read, honest far from the disturbance.' },
      { label: 'The net section', formula: 'A_{net} = (w - d)\\,t = 30 \\times 5 = 150\\,\\text{mm}^2,\\quad \\sigma_{net} = \\frac{12000}{150} = 80\\,\\text{MPa}', explanation: 'The load divided by the surviving area — the nominal the concentration chart multiplies. d/w = 0.25 fixes the chart position.' },
      { label: 'The chart read', formula: 'K \\approx 2.62 \\;(\\text{our register at } d/w = 0.25)', explanation: 'Read from the classical flat-bar-with-hole chart; between the elasticity limit of 3 (wide plate) and 1 (no hole), as the geometry demands.' },
      { label: 'The peak', formula: '\\sigma_{max} \\approx K\\,\\sigma_{net} = 2.62 \\times 80 = 209.6\\,\\text{MPa}', explanation: 'The exact product of the pinned read — the stress the hole\u2019s flank actually feels. The bar still averages 60; the flank lives at 209.6.' },
      { label: 'The fillet twin', formula: '\\sigma_0 = \\frac{12000}{24 \\times 5} = 100\\,\\text{MPa},\\quad \\sigma_{max} \\approx 1.55 \\times 100 = 155.0\\,\\text{MPa}', explanation: 'The stepped bar (w 40 → 24, r 6): same load, a gentler concentration — the fillet\u2019s radius spreads the detour the hole\u2019s cliff forced.' },
    ], result: 'Gross 60 → net 80 → peak ≈ 209.6 MPa at the hole flank; the fillet twin peaks at ≈ 155.0 MPa — K prices the geometry\u2019s cruelty.' },
    { kind: 'figure', caption: 'The hole at the pinned census: P 12 kN on w 40 × t 5 — gross 60 MPa, net 80 MPa on 150 mm², and the concentration profile peaking at ≈ 209.6 MPa (K 2.62) at the hole flank.', svg: somJF2() },
    { kind: 'figure', caption: 'The fillet at the pinned census: the 40 → 24 step through r 6; D/d 1.6666667 and r/d 0.25 read K ≈ 1.55, so the toe feels ≈ 155.0 MPa on a 100 MPa nominal — the radius is the design.', svg: somJF3() },
    { kind: 'callout', tone: 'warn', title: 'Ductility softens K — sometimes', text: 'A ductile steel loaded statically can yield locally at the 209.6 MPa flank, shed the overload to neighbors, and keep going — the 250 MPa yield is not breached STRUCTURALLY even though the elastic arithmetic says 209.6 approaches it (the audit: FOS 1.1928 on the peak versus 3.125 on the net). Brittle members, hardened members, and EVERY fatigue history get no such amnesty: concentrations are where cracks start, and fatigue design lives on K. The honest rule: static-ductile design may use net-section stress with the caveat named; brittle or cyclic design must price K, always.' },
    { kind: 'para', text: 'Why the charts read RATIOS, not sizes: geometric similarity. Two flat bars with holes at the same d/w are the same elasticity problem scaled — the field lines are identical drawings at two magnifications, so K depends on d/w alone and not on whether the bar is 40 mm or 400 mm wide. That is why one chart curve serves every size, and why a designer fixes the RATIO first (d/w 0.25 gives K 2.62) and then the size. It is also why tolerances matter at the ratio level: a hole drilled 1 mm oversize on a 40 mm bar moves d/w from 0.25 toward 0.275, and the chart\u2019s slope — steepest at small ratios — prices the drift. The register\u2019s reads carry that sensitivity inside their honest \u2248.' },
    { kind: 'heading', text: 'Multiaxial loading: the generalized Hooke\u2019s law' },
    { kind: 'para', text: 'Now the deeper generalization: an element under three stress components at once. The one-dimensional law σ = Eε of chapter 2 was the single-component case; with σ_x, σ_y and σ_z simultaneous, Poisson coupling enters every line — the strain in each direction carries its own stress AND the Poisson echoes of the other two. The GENERALIZED HOOKE\u2019S LAW for an isotropic material: ε_x = (σ_x − ν(σ_y + σ_z))/E, and cyclically for the others. The pinned state on the register steel (E 200000, ν 0.30): (σ_x, σ_y, σ_z) = (100, 0, −50) MPa. The x-strain: (100 − 0.3 × (0 − 50))/200000 = 115/200000 = 0.000575 — the x-direction stretches MORE than σ_x alone would give, because the z-compression poisons in extra lateral stretch. The y-strain: (0 − 0.3 × (100 − 50))/200000 = −0.000075 — a net Poisson shrinkage from two competing echoes. The z-strain: (−50 − 0.3 × 100)/200000 = −0.0004.' },
    { kind: 'figure', caption: 'The triaxial element at the pinned state (100, 0, −50) MPa: three components in, three strains out — ε_x 0.000575, ε_y −0.000075, ε_z −0.0004 — each carrying its own stress and the Poisson echoes of the others.', svg: somJF4() },
    { kind: 'para', text: 'Properties of the generalized law, each with its verified instance from the census:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) every strain carries every stress — ε_x 0.000575 at (100, 0, −50) exceeds the one-dimensional 0.0005 because the z-compression poisons in lateral stretch;',
      '(ii) the coupling is symmetric — the same ν weights every cross-term, so summing the three strains cancels every echo and leaves (1−2ν)(Σσ)/E;',
      '(iii) shape and volume separate — the deviatoric part distorts, the sum e dilates; the hydrostatic state squashes the cube square with e 6e-4 and zero distortion;',
      '(iv) the incompressible wall at ν = 0.5 zeros the dilatation and inverts k to infinity — rubber’s regime, the sealing mechanism;',
      '(v) thin tubes make it structural — the hoop element’s coupled growth 0.017 mm versus the uncoupled 0.02: a quarter of the read is Poisson’s.',
    ] },
    { kind: 'derivation', title: 'Dilatation and the bulk modulus', statement: 'Sum the three strains and the volume story falls out — with an incompressible wall at ν = 0.5.', steps: [
      { label: 'The sum', formula: 'e = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z = \\frac{(1-2\\nu)(\\sigma_x + \\sigma_y + \\sigma_z)}{E}', explanation: 'Add the three generalized lines: every Poisson cross-term cancels against its neighbor, leaving the stress SUM times (1 − 2ν) over E. The pinned state: e = 0.4 × 50/200000 = 1e-4 — checked directly as 0.000575 − 0.000075 − 0.0004 = 0.0001.' },
      { label: 'The bulk modulus', formula: 'k = \\frac{E}{3(1-2\\nu)} = \\frac{200000}{1.2} = 166666.6667\\,\\text{MPa}', explanation: 'The hydrostatic stiffness — pressure per unit volume change. The register steel\u2019s k: 166666.6667 MPa, five-sixths of E and rising steeply as ν grows.' },
      { label: 'The hydrostatic line', formula: 'e = \\frac{3(1-2\\nu)\\,\\sigma_h}{E} = \\frac{3 \\times 0.4 \\times 100}{200000} = 6\\text{e-}4 \\quad (\\sigma_h = 100\\,\\text{MPa all axes})', explanation: 'ENGINE-TRUTH note: the pre-prose formula draft had (1−ν) for (1−2ν) — corrected before any prose rode it. All-axes 100 MPa compresses the unit volume by 6e-4, a factor of three over the uniaxial read because three axes squeeze at once.' },
      { label: 'The incompressible wall', formula: '\\nu \\to 0.5 \\;\\Rightarrow\\; e \\to 0,\\; k \\to \\infty', explanation: 'Half-Poisson means volume cannot change — rubber\u2019s regime (lesson 2.2\u2019s dilatation limit, now with its stiffness meaning): the bulk modulus diverges, and hydrostatic pressure meets an infinite wall.' },
    ], result: 'e = (1−2ν)(Σσ)/E — 1e-4 at the pinned state, 6e-4 hydrostatic; k 166666.6667 MPa with the ν → 0.5 wall at infinity.' },
    { kind: 'figure', caption: 'The bulk-modulus map: k climbs from 66666.7 MPa at ν = 0 through the steel\u2019s 166666.6667 toward infinity as ν → 0.5 — the incompressible wall; the dilatation law e = 3(1−2ν)σ_h/E rides the panel.', svg: somJF5() },
    { kind: 'heading', text: 'The thin-walled tube: the first multiaxial structure' },
    { kind: 'para', text: 'The chapter closes by pricing a structure that lives in multiaxial stress honestly: a thin-walled pressure tube — mean diameter d = 100 mm, wall t = 2.5 mm, internal pressure p = 2 MPa. The pressure fights on two fronts: it blows the tube SIDWAYS (the hoop direction, fighting the full circumference) and stretches it LENGTHWISE (fighting the capped ends). The thin-wall arithmetic: σ_hoop = pd/2t = 2 × 100/5 = 40 MPa; σ_long = pd/4t = 20 MPa; the radial stress is bounded by p itself — 2 MPa against 40 — and dies to ≈ 0 in the thin-wall honesty. The 2:1 hoop-to-long ratio is the tube\u2019s signature, the reason pipes burst LENGTHWISE (the hoop stress fails first around the circumference).' },
    { kind: 'para', text: 'Now the multiaxial bookkeeping earns its keep: the hoop strain feels the hoop stress AND the longitudinal echo — ε_h = (40 − 0.3 × 20)/200000 = 34/200000 = 1.7e-4, so the diameter grows Δd = 1.7e-4 × 100 = 0.017 mm. The longitudinal strain: ε_l = (20 − 0.3 × 40)/200000 = 8/200000 = 4e-5, stretching a 200 mm run by 0.008 mm. Notice what the Poisson term did: it SUBTRACTED a quarter of the hoop effect (12/48 of the gross (40 − 0) read would be 2e-4; the coupling cut it to 1.7e-4). A one-dimensional analyst overestimates the growth; the generalized law prices the coupling exactly. This is the pressure-vessel doorway the book\u2019s positioning promised — chapter 7 will transform these stresses properly; the thin-wall arithmetic here is the honest first word.' },
    { kind: 'figure', caption: 'The thin tube at the pinned census: p 2 MPa on d 100, t 2.5 — the wall element carries hoop 40 and longitudinal 20 MPa; the Poisson-corrected growth reads Δd 0.017 mm and ΔL 0.008 mm on a 200 mm run.', svg: somJF6() },
    { kind: 'table', caption: 'The chapter\u2019s closing census — three honest-reading instruments and their pinned numbers.', head: ['instrument', 'the question it answers', 'the pinned read', 'the honesty note'], rows: [
      ['Saint-Venant zone', 'where σ = P/A is honest', 'beyond ~10-25 mm on d₀ 10; 127.3240 MPa far-field', 'a rule of thumb; the gauge sits 5 diameters in'],
      ['hole K register', 'how much the geometry multiplies', 'K 2.62 at d/w 0.25 → 209.6 MPa peak', 'chart read, ≈ quoted; exact product'],
      ['fillet K register', 'the gentler jump', 'K 1.55 at r/d 0.25 → 155.0 MPa peak', 'sharper r/d 0.125 reads 1.80'],
      ['generalized Hooke', 'three stresses → three strains', '0.000575 / −0.000075 / −0.0004 at (100, 0, −50)', 'every strain carries all three stresses'],
      ['dilatation + k', 'the volume story', 'e 1e-4; hydrostatic 6e-4; k 166666.6667 MPa', 'ν → 0.5 is the incompressible wall'],
      ['thin tube', 'the first multiaxial structure', '40/20 MPa; Δd 0.017 mm; ΔL 0.008 mm', '2:1 hoop-to-long; radial dies to ≈ 0'],
    ] },
    { kind: 'terms', items: [
      { term: 'Saint-Venant\u2019s principle', def: 'Load-application details perturb the stress field only within ~ the largest cross-section dimension; beyond it the statically equivalent uniform read holds.' },
      { term: 'Stress concentration factor (K)', def: 'The charted multiplier from net-section nominal to local peak: K 2.62 at the pinned hole, 1.55 at the pinned fillet — quoted as chart reads.' },
      { term: 'Net section', def: 'The area that survives a hole or step: (w − d)·t = 150 mm² on the pinned bar — the denominator the K chart multiplies.' },
      { term: 'Fillet radius', def: 'The radius softening a shoulder step; larger r lowers K — the design lever for every shaft shoulder and bracket corner.' },
      { term: 'Generalized Hooke\u2019s law', def: 'ε_x = (σ_x − ν(σ_y + σ_z))/E and cyclic twins: every strain carries all three stress components through the Poisson coupling.' },
      { term: 'Dilatation (e)', def: 'The relative volume change e = ε_x + ε_y + ε_z = (1−2ν)(Σσ)/E — 1e-4 at the pinned state, 6e-4 under hydrostatic 100 MPa.' },
      { term: 'Bulk modulus (k)', def: 'The hydrostatic stiffness E/(3(1−2ν)) — 166666.6667 MPa for the register steel, diverging as ν → 0.5.' },
      { term: 'Hydrostatic state', def: 'Equal stress on all three axes; its strain response is pure volume change at e = 3(1−2ν)σ_h/E, no shape change.' },
      { term: 'Incompressible limit', def: 'ν → 0.5: dilatation dies, bulk modulus diverges — rubber\u2019s regime, named in lesson 2.2 and now priced.' },
      { term: 'Thin-walled tube', def: 't ≤ d/20-ish: hoop pd/2t and longitudinal pd/4t carry the pressure, radial ≈ 0 — the 2:1 hoop-to-long signature.' },
      { term: 'Hoop stress', def: 'The circumferential stress pd/2t = 40 MPa at the pinned tube — the largest stress in the wall, the one that bursts pipes lengthwise.' },
      { term: 'Poisson-corrected growth', def: 'The diametral change with coupling: ε_h = (σ_h − νσ_l)/E = 1.7e-4 → Δd 0.017 mm — a quarter less than the one-dimensional read.' },
    ] },
    { kind: 'heading', text: 'Worked illustrations' },
    { kind: 'example', title: 'Where may the gauge sit? A Saint-Venant placement', steps: [
      'Split: place a 20 mm strain gauge on the witness bar honestly.',
      'Take the rule: perturbation dies within ~ the largest dimension — 10 mm for d₀ 10, with 2.5× margin prudent.',
      'Compute the honest band: beyond ~10-25 mm from either grip.',
      'Now, the placement: a 20 mm gauge must fit INSIDE the honest zone — center it at mid-gauge, 25 mm from each grip: the L₀ 50 mm laboratory choice exactly.',
      'Check the failure mode: a gauge straddling the grip zone would read grip friction as material stiffness — the 2.3 lesson\u2019s compliance trap in a new costume.'],
      answer: 'Center at mid-bar: 25 mm from each grip puts the whole 20 mm gauge inside the ~10-25 mm honest zone — the 5-diameter logic.' },
    { kind: 'example', title: 'The concentration audit: peak versus net versus gross', steps: [
      'Split: the pinned hole bar audited at three readings — 60, 80, 209.6 MPa.',
      'Take the gross 60: the far-field average — right for member proportions away from the hole.',
      'Compute the net 80: the load-sharing read — right for static-ductile checks with the caveat named.',
      'Now, the peak ≈ 209.6: the flank\u2019s elastic truth — mandatory for brittle, hardened, or cyclic service.',
      'Check the audit: FOS 1.1928 on the peak versus 3.125 on the net — the SAME bar is safe by one book and marginal by the other; name the book before you ship the design.'],
      answer: '60 / 80 / 209.6 MPa — three honest numbers for three questions; FOS 1.1928 vs 3.125 decides which book governs.' },
    { kind: 'example', title: 'The hydrostatic squeeze, priced', steps: [
      'Split: the register steel under 100 MPa compressive on ALL three axes.',
      'Take the law: e = 3(1−2ν)σ_h/E = 3 × 0.4 × 100/200000.',
      'Compute e = 6e-4 — the unit volume shrinks by six parts in ten thousand.',
      'Now, the shape check: all strains equal (−2e-4 each), so the cube stays a cube — pure volume change, no distortion.',
      'Check the stiffness: k = σ_h/e\u2019s reciprocal logic — 100/6e-4 = 166666.6667 MPa, the pinned k to the decimal.'],
      answer: 'e = 6e-4, uniform; the element squashes square — hydrostatic stiffness 166666.6667 MPa confirmed.' },
    { kind: 'example', title: 'Why pipes burst lengthwise', steps: [
      'Split: the failure-direction question on the pinned tube.',
      'Take the wall element: hoop 40 MPa (circumferential) vs longitudinal 20 MPa — the 2:1 signature.',
      'Compute the failure geometry: a crack grows when tension pulls its faces apart; the hoop tension pulls ACROSS a lengthwise crack.',
      'Now, the read: the 2× stress finds lengthwise paths easiest to open — steam pipes split into zippers along their length, never into rings.',
      'Check the design echo: pipe welds are inspected hardest in the lengthwise-seam orientation, where the hoop stress works.'],
      answer: 'Hoop 40 vs long 20 — the 2:1 signature opens lengthwise cracks first; pipes burst as zippers, not rings.' },
    { kind: 'example', title: 'The open-ended tube: coupling removed', steps: [
      'Split: the same tube (p 2, d 100, t 2.5) with NO end caps — a free-floating ring section.',
      'Take the stress change: σ_long = 0 — nothing pulls lengthwise; hoop stays 40.',
      'Compute the hoop strain: ε_h = 40/200000 = 2e-4 (no Poisson subtraction — nothing to couple).',
      'Now, the growth: Δd = 2e-4 × 100 = 0.02 mm — versus the capped tube\u2019s 0.017 mm; the difference is exactly the longitudinal echo\u2019s 0.003 mm.',
      'Check the lesson: coupling is real, direction-dependent, and removable — the generalized law prices each configuration honestly.'],
      answer: 'Open tube: ε_h 2e-4, Δd 0.02 mm — 0.003 mm more than capped, the longitudinal echo\u2019s exact worth.' },
    { kind: 'example', title: 'The 2:1 signature at any pressure', steps: [
      'Split: does the hoop-to-longitudinal ratio survive a pressure change?',
      'Take the pinned tube: p 2 gives hoop 40 and long 20 — the ratio 2.',
      'Compute the variant tube (E8): p 1.6, d 80, t 2 gives hoop 1.6 × 80/(2 × 2) = 32 and long 1.6 × 80/(4 × 2) = 16 — the ratio 2 again.',
      'Now, the reason: the ratio is pd/2t over pd/4t = 2 — geometry, not pressure; every thin tube shares it.',
      'Check the design habit: knowing the ratio pins the whole wall state once ONE stress is read.'],
      answer: '32/16 on the variant, 40/20 on the witness — the 2:1 hoop-to-long signature is geometry, valid at every pressure.' },
    { kind: 'example', title: 'The gauge that lied', steps: [
      'Split: a 10 mm window set against the grip on the witness bar — what does it read?',
      'Take the honest far-field: 127.3240 MPa at P 10 kN, the read the mid-bar gauge earns.',
      'Now, the grip-adjacent window: inside the ~10-25 mm perturbation band, the field is NOT uniform — grip friction, barb seating and the clamp’s own squeeze distort it.',
      'Compute the consequence honestly: the window averages a field that swings both above and below 127.3240 near the grip — its number is neither the nominal nor the peak, just a location-dependent artifact.',
      'Check the rule: Saint-Venant’s band is a PLACEMENT law — instruments live outside it, concentrations live inside it, and confusing the two is how bad data wears a good formula.'],
      answer: 'The grip-adjacent window reads the perturbation, not the material — only the mid-bar placement earns the honest 127.3240 MPa.' },
    { kind: 'quiz', title: 'Check the read', items: [
      { q: 'Saint-Venant\u2019s principle says the uniform σ = P/A read is honest',
        options: ['everywhere in the member', 'only at the exact midplane', 'only for brittle materials', 'only when the member is straight', 'beyond roughly the largest cross-section dimension from any load application or geometry jump'],
        answer: 4,
        explain: 'The perturbation decays within ~ the largest cross-section dimension — 10 mm for the d₀ 10 witness, honest beyond ~10-25 mm. The witness gauge sits 5 diameters in precisely to honor this. Option A is the assumption this lesson exists to fix.' },
      { q: 'The pinned hole bar (w 40, t 5, d 10, P 12 kN, K 2.62 at d/w 0.25): the peak flank stress is',
        options: ['60 MPa', '80 MPa', '209.6 MPa — K × the net-section 80', '150 MPa', '250 MPa'],
        answer: 2,
        explain: 'σ_max ≈ K·σ_net = 2.62 × 12000/150 = 2.62 × 80 = 209.6 MPa. Options A and B are the gross and net nominals — the ladder\u2019s lower rungs; option D invents a factor of 1.5 nowhere in the chart.' },
      { q: 'Under the triaxial state (100, 0, −50) MPa on the register steel, ε_x =',
        options: ['0.0005 (σ_x/E alone)', '−0.0004', '0.000575 — σ_x plus the Poisson gift of the z-compression', '0.0003', '0.000575 minus a lateral penalty'],
        answer: 2,
        explain: 'ε_x = (100 − 0.3(0 − 50))/200000 = 115/200000 = 0.000575 — the −50 MPa z-compression pulls in extra lateral stretch through Poisson coupling, MORE than the one-dimensional 0.0005.' },
      { q: 'As ν approaches 0.5, the bulk modulus k = E/(3(1−2ν))',
        options: ['approaches zero', 'diverges to infinity — the incompressible wall', 'approaches E/2', 'stays constant', 'becomes negative'],
        answer: 1,
        explain: 'The (1−2ν) factor dies at ν = 0.5: dilatation e → 0 for any finite stress, so k → ∞ — volume simply cannot change. Rubber lives at that wall; the steel\u2019s ν 0.30 leaves k finite at 166666.6667 MPa.' },
      { q: 'The pinned thin tube (p 2 MPa, d 100, t 2.5): the Poisson-corrected diametral growth is',
        options: ['0.02 mm — ε_h = 40/200000', '0.017 mm — ε_h = (40 − 0.3 × 20)/200000 = 1.7e-4', '0.008 mm — the longitudinal read', '0.017 cm', 'zero — pressure does not enlarge thin tubes'],
        answer: 1,
        explain: 'The hoop strain carries the longitudinal echo: (40 − 0.3 × 20)/200000 = 34/200000 = 1.7e-4; × d 100 = 0.017 mm. Option A skips the coupling (that is the OPEN tube\u2019s 0.02), option C is the lengthwise growth.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A flat bar w 50, t 6 carries P = 18 kN past a hole d 12. Compute the net-section stress.',
          solution: ['Split: the net-section read.',
            'Take A_net = (50 − 12) × 6 = 228 mm².',
            'Compute σ_net = 18000/228 = 78.9474 MPa.',
            'Check the gross for contrast: 18000/300 = 60 MPa — the hole\u2019s presence raises the local share by the area ratio.',
            'Hence, the net read is the nominal any K chart would multiply.'],
          answer: 'A_net 228 mm²; σ_net = 78.9474 MPa (gross 60).' },
        { q: 'On the witness bar (d₀ 10 mm), which gauge placement is honest: L₀ 50 mm centered mid-bar, or a 10 mm window touching the grip?',
          solution: ['Split: the Saint-Venant placement rule.',
            'Take the decay band: ~10-25 mm from any grip (the largest dimension is 10 mm).',
            'Compute the mid-bar window: 25 mm from each grip — the 50 mm gauge sits wholly inside the honest zone.',
            'Now, the grip-touching window: zero distance from the disturbance — inside the perturbed zone.',
            'Check the consequence: the honest gauge reads 127.3240 MPa at P 10 kN; the grip-straddling one reads grip friction as material.'],
          answer: 'The mid-bar 50 mm gauge (5 diameters in) is honest; the grip-touching window reads the perturbation, not the material.' },
        { q: 'A hole variant: w 36, t 4, d 9, P = 8.1 kN, K 2.62 at d/w 0.25. Compute σ₀ and σ_max.',
          solution: ['Split: the ladder, rung by rung.',
            'Take A_net = (36 − 9) × 4 = 108 mm².',
            'Compute σ₀ = 8100/108 = 75 MPa.',
            'Now, the peak: σ_max = 2.62 × 75 = 196.5 MPa.',
            'Check the ratio: d/w = 9/36 = 0.25 — the same chart position as the witness hole, so the same K.'],
          answer: 'σ₀ 75 MPa; σ_max ≈ 196.5 MPa.',
          figures: [{ caption: 'E3\u2019s ladder: w 36 × t 4 → A_net 108 → σ₀ 75 → K 2.62 → σ_max 196.5 MPa — the same chart position as the witness hole.', svg: somJS1() }] },
      ] },
      { level: 'L2', questions: [
        { q: 'A fillet variant: D/d 1.5, r/d 0.125 → K 1.80 (our register); d 20, t 6, P = 10.8 kN. Compute σ₀ and σ_max.',
          solution: ['Split: the sharper fillet\u2019s price.',
            'Take σ₀ = 10800/(20 × 6) = 90 MPa on the small section.',
            'Compute σ_max = 1.80 × 90 = 162 MPa.',
            'Now, the comparison: the witness fillet (r/d 0.25) read 1.55 — halving the relative radius raised K by 0.25.',
            'Check the design lever: more radius is the cheapest stress relief in machine design.'],
          answer: 'σ₀ 90 MPa; σ_max ≈ 162 MPa — the sharper r/d bought +0.25 of K.' },
        { q: 'Triaxial variant: (120, −40, 0) MPa on the register steel. Compute all three normal strains and the dilatation.',
          solution: ['Split: the generalized law, three lines, then the sum.',
            'Take ε_x = (120 − 0.3(−40 + 0))/200000 = 132/200000 = 0.00066.',
            'Compute ε_y = (−40 − 0.3(120 + 0))/200000 = −76/200000 = −0.00038.',
            'Now, ε_z = (0 − 0.3(120 − 40))/200000 = −24/200000 = −0.00012.',
            'Check the sum: 0.00066 − 0.00038 − 0.00012 = 1.6e-4 = (1 − 0.6) × 80/200000 — the (1−2ν) law verified.'],
          answer: 'ε 0.00066 / −0.00038 / −0.00012; e = 1.6e-4.' },
        { q: 'A tube variant: d 80, t 2, p 1.6 MPa. Compute both wall stresses and the diametral growth.',
          solution: ['Split: the thin-wall ladder with coupling.',
            'Take σ_h = 1.6 × 80/(2 × 2) = 32 MPa; σ_l = 1.6 × 80/(4 × 2) = 16 MPa.',
            'Compute ε_h = (32 − 0.3 × 16)/200000 = 27.2/200000 = 1.36e-4.',
            'Now, Δd = 1.36e-4 × 80 = 0.01088 mm.',
            'Check the ratio: 32/16 = 2 — the thin-wall signature holds at every pressure.'],
          answer: 'Hoop 32, long 16 MPa; ε_h 1.36e-4; Δd 0.01088 mm.',
          figures: [{ caption: 'E8\u2019s tube variant: hoop 32 / long 16 MPa, the Poisson-corrected growth 0.01088 mm — the 2:1 signature at every pressure.', svg: somJS2() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'State the bulk-modulus register for the chapter: steel k, the hydrostatic dilatation at σ_h 100, and the ν → 0.5 limit.',
          solution: ['Split: three pinned sentences.',
            'Take k = E/(3(1−2ν)) = 200000/1.2 = 166666.6667 MPa for the register steel.',
            'Compute the hydrostatic dilatation: e = 3(1−2ν)σ_h/E = 3 × 0.4 × 100/200000 = 6e-4.',
            'Now, the limit: ν → 0.5 sends (1−2ν) → 0 — e → 0 and k → ∞; volume becomes unmoving.',
            'Check the consistency: 100/6e-4 = 166666.6667 — the k definition and the dilatation law agree.'],
          answer: 'k 166666.6667 MPa; hydrostatic e 6e-4 at 100 MPa; ν = 0.5 is the incompressible wall (k → ∞).' },
        { q: 'For the pinned hole bar, compute both factors of safety — on the net stress and on the elastic peak — against the 250 MPa yield, and say what each is for.',
          solution: ['Split: two books, two duties.',
            'Take the net read: FOS_net = 250/80 = 3.125.',
            'Compute the peak read: FOS_peak = 250/209.6 = 1.1928.',
            'Now, the duties: the net book governs static-ductile design (local yield sheds to neighbors); the peak book governs brittle members and every fatigue history.',
            'Check the honesty: neither number is wrong — they answer different questions, and the design brief names which question is being asked.'],
          answer: 'FOS_net 3.125, FOS_peak 1.1928 — ductile-static vs brittle/fatigue books; name the book, then ship the number.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The same pinned tube with the end caps REMOVED (a free ring): compute ε_h and Δd, and account for the difference against the capped 0.017 mm.',
          solution: ['Split: remove the longitudinal component, re-run the law.',
            'Take σ_l = 0 uncapped; σ_h stays 40 MPa.',
            'Compute ε_h = 40/200000 = 2e-4 — no Poisson subtraction, nothing to couple.',
            'Now, Δd = 2e-4 × 100 = 0.02 mm.',
            'Check the account: capped read 0.017 mm; the 0.003 mm difference IS the longitudinal echo\u2019s worth (0.3 × 20/200000 × 100).'],
          answer: 'Open tube: ε_h 2e-4, Δd 0.02 mm — 0.003 mm more than capped; the removed coupling priced exactly.' },
        { q: 'The concentration audit essay-with-numbers: the pinned hole bar at P 12 kN — argue when the 80 MPa book is acceptable and when the 209.6 MPa book is mandatory.',
          solution: ['Split: the material, the history, the consequence.',
            'Take the material pole: ductile steel yields locally at 209.6 approaching the 250 wall, sheds the overload, and the NET section still governs collapse — FOS_net 3.125.',
            'Now, the history pole: under fatigue, the flank\u2019s 1.1928 margin is the crack nursery — cycles nucleate where K lives, and the net book is blind to it.',
            'Compute the consequence: a brittle grade (cast iron, hardened steel) with no yield amnesty fails at the flank; FOS_peak 1.1928 is the only honest number.',
            'Check the professional rule: static + ductile + benign → net with the caveat named; brittle, hardened, notched-in-service, or cyclic → K, always.'],
          answer: 'Net 80 (FOS 3.125) governs ductile-static; peak 209.6 (FOS 1.1928) governs brittle and fatigue — the audit names which book the service demands.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The practice essay: give three concrete design situations where Saint-Venant\u2019s principle decides an instrument or a detail placement, each anchored to a pinned number.',
          solution: ['Split: three situations, one principle.',
            'Take the laboratory: the extensometer\u2019s L₀ 50 mm gauge sits 5 diameters (25 mm) from the grips — outside the ~10-25 mm perturbation band — so E 200000 reads as a material constant.',
            'Now, the detail: a strain gauge rosette on a bracket must clear the bolt-hole cluster by ~ the plate\u2019s width — otherwise it reads the hole\u2019s K-field, not the member\u2019s load.',
            'Take the weld: a pipe weld\u2019s residual-stress zone perturbs the field within ~ one diameter; the pressure read pd/2t is honest a diameter away — the inspection grid spacing\u2019s logic.',
            'Check the common thread: every placement asks “how far from the disturbance is the largest dimension?” — Saint-Venant\u2019s decay length is a placement tool, not an excuse.'],
          answer: 'Gauge at 5 diameters, rosette past the hole cluster, inspection a diameter past the weld — the decay band (~10-25 mm on d₀ 10) is the working rule in all three.' },
        { q: 'The incompressibility essay: connect lesson 2.2\u2019s dilatation limit to this lesson\u2019s bulk modulus — why does ν = 0.5 mean BOTH e = 0 AND k = ∞, and what does rubber\u2019s regime imply for design?',
          solution: ['Split: one limit, two readings.',
            'Take the law: e = (1−2ν)(Σσ)/E — at ν = 0.5 the multiplier (1−2ν) vanishes, so NO stress state can change the volume.',
            'Compute the stiffness meaning: k = E/(3(1−2ν)) divides by the same vanishing factor — pressure per unit shrinkage diverges; the volume wall is infinite.',
            'Now, the design implication: rubber members transmit hydrostatic pressure without compressing — seals work because the squeezed volume must go SOMEWHERE (shape change, extrusion into gaps), never nowhere.',
            'Check the o-ring: confined rubber under pressure extrudes toward the gap — the incompressible wall turned into a sealing mechanism.',
            'Hence, ν = 0.5 is not a curiosity: it is why hydraulic seals seal and why rubber springs absorb shape-loads but shrug at hydrostatic ones.'],
          answer: 'At ν = 0.5 the (1−2ν) factor zeroes e and inverts k to infinity — rubber cannot compress, only reshapes: the physics behind every seal and o-ring extrusion.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The synthesis essay: derive the hydrostatic dilatation line e = 3(1−2ν)σ_h/E from the generalized Hooke\u2019s law, verify it at σ_h 100 (e 6e-4), and reconcile it with the uniaxial state\u2019s 1e-4 — why does tripling the axes NOT triple the strain?',
          solution: ['Split: the derivation, the verification, the reconciliation.',
            'Take the generalized lines under σ_h on all axes: ε_x = (σ_h − ν·2σ_h)/E = (1−2ν)σ_h/E, and each twin identical.',
            'Sum: e = 3(1−2ν)σ_h/E — the line, earned line by line.',
            'Verify: 3 × 0.4 × 100/200000 = 6e-4 at σ_h 100 — the pinned read.',
            'Now, the reconciliation: the UNIAXIAL state (100, 0, −50) carries stress SUM 50 against the hydrostatic\u2019s 300 — the line\u2019s driver is the SUM, not the count of axes.',
            'Check: e_uniaxial = 0.4 × 50/200000 = 1e-4 — one-sixth of 6e-4, exactly the ratio 50/300; the law never counted axes, it summed stresses.'],
          answer: 'e = (1−2ν)(Σσ)/E: 6e-4 at hydrostatic 100 (Σσ 300) vs 1e-4 at the pinned state (Σσ 50) — the stress sum, not the axis count, drives the volume.' },
      ] },
    ] },
    { kind: 'para', text: 'One more honesty layer closes the chapter: the K registers of this lesson are chart reads, and charts are EXPERIMENTS condensed. The classical curves behind 2.62, 1.55 and 1.80 were measured and computed across a century of elasticity work; finite-element analysis reproduces them to a few percent; and real parts carry tolerances that move d/w and r/d — so the honest quote is always σ_max ≈ K·σ_nominal with the approximation sign riding along. What is NOT approximate is the structure of the answer: geometry multiplies the nominal by a factor the chart owns, and the peak lives at the discontinuity\u2019s sharpest point. The multiplication is exact; the factor is a read; and the design margin exists precisely because the read carries a band. The same honesty runs through the whole chapter: the alpha census and the yield-temperature race carry service-band caveats, the two-term ledger carries sign discipline, and every chart read carries its approximation sign — the shelf’s habit of quoting numbers with their conditions is now fully formed.' },
    { kind: 'para', text: 'The synthesis this lesson performs is worth naming once more, slowly. Chapters 1 and 2 priced the MATERIAL (stress, strain, the register); chapter 3 priced the STRUCTURE (assemblies, temperature, geometry). What binds them is the honest sentence each instrument carries: Saint-Venant\u2019s decay band licenses the simple read where it may live; the K charts price the places it may not; the generalized law extends the bookkeeping to three simultaneous components without dropping a single Poisson echo; and the thin tube shows all three working at once \u2014 a far-field read for the wall proportions, a local honesty about every discontinuity, and a three-component ledger on the wall element. The pinned numbers \u2014 127.3240 far-field, 209.6 at the hole, 0.000575 in x, 6e-4 hydrostatic, 0.017 mm of coupled growth \u2014 are one chapter\u2019s worth of that discipline.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This lesson\u2019s examination costumes: the Saint-Venant placement question (is the gauge honest? answer by decay length), the ladder question (gross → net → K → peak: 60 → 80 → 2.62 → 209.6), the generalized-law triplet (three strains from one state, Poisson cross-terms mandatory), the k/dilatation pair (1e-4 state / 6e-4 hydrostatic / 166666.6667 k), and the thin-tube ladder (pd/2t and pd/4t, then the coupled growth 0.017 mm). Name the costume, run the pinned ladder, and quote the chart reads with their honest ≈.' },
    { kind: 'para', text: 'A practical word on how the three instruments of this lesson share a drawing board. A real bracket carries a hole AND a fillet AND a multiaxial state, and the professional sequence is always the same: establish the far-field with Saint-Venant\u2019s license (the P/A read, honest past the decay band), then walk the geometry\u2019s ladder at every discontinuity (gross to net to K to peak \u2014 60 to 80 to 2.62 to 209.6 on the pinned bar), then run the generalized law on the wall element that matters (the three strains, the echoes, the coupled growth). Each instrument\u2019s output feeds the next\u2019s input: the far-field sets the nominals, the charts set the multipliers, the law sets the deformations. No step can be skipped without an invisible assumption \u2014 and the pinned numbers exist precisely to keep every assumption visible.' },
    { kind: 'callout', tone: 'historical', title: 'The principle and the baron', text: 'Adhémar Jean Claude Barré de Saint-Venant — the hydraulics engineer who published the correct viscosity equations before Navier\u2019s death and corrected them after — stated his decay principle in 1855 memoirs on torsion and bending; it has survived every elasticity textbook since because it is the license under which all beam and bar theory operates. The concentration charts that price the holes and fillets grew from the 20th century\u2019s photoelasticity laboratories — the gelatin-and-polarized-light experiments whose fringes mapped K long before finite elements. The 1855 license and the laboratory charts are this lesson\u2019s two parents: one says where the simple formula may live, the other prices exactly what happens where it may not.' },
    { kind: 'para', text: 'The axial arc closes here. Three chapters walked the deformable body from the first cut (stress), through the material\u2019s answer (strain and the register), into the machinery of assemblies, temperature and multiaxial truth — every number on the pin engine, every figure code-computed, every honest caveat named. The shelf\u2019s next register line is torsion: the shaft, the twist, and the power it carries — the fourth chapter opens the engine\u2019s rotary half with the same law: earn every formula from the geometry, price every number with the machine.' },
  ],
}
