import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat D — lesson 4.4 "The Spin Added"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). Prereqs: lesson 4.3
 * 'qchem-orbital-census' (the radial census) and lesson 4.2's
 * 'qchem-commutator-pair' (the angular-momentum ladder). The GATE CY
 * 2026 syllabus prices this seat's lines verbatim — 'electron spin;
 * Pauli exclusion principle' — and CSIR-NET prices 'orbital and spin
 * angular momenta'. This lesson is the chapter's spin seat: the
 * Stern-Gerlach verdict, the spin postulate, the s(s+1) algebra, the
 * magnetic energy ledger, the Zeeman triplet, the alpha^2 fine-structure
 * census and the 2n^2 spin-doubling that opens chapter 5.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch04-wip/pin_check_qchem4.py (GREEN 273/273 across
 * the six seats; the seat-D register lives in its SEAT 4 block) and is
 * recomputed by the engine docs/research/qchem-ch04-wip/v-qchem404.ts.
 * Official ground that fires the register: the GATE CY 2026 syllabus
 * 'Structure' lines (re-verified verbatim), the CSIR-NET chemical-sciences
 * syllabus, the NIST CODATA-2018 constants spine, and OpenStax University
 * Physics vol. 3 sec. 8.3/8.4. LAW: ENGINE WINS OVER PROSE — no number
 * outside the register. STUDY-NEVER-REPRODUCE absolute: every figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton -> figures -> prose -> quiz -> exercises,
 * engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const cD = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, axes, ghost lines
  green: '#16a34a', // green — structure strokes, spin-up side
  teal: '#0d9488', // teal — secondary accents, spin-down side
  amber: '#d97706', // amber — connectors, ticks, markers
  orange: '#ea580c', // orange — highlights, key values
  red: '#dc2626', // red — refuted predictions, classical failure
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — glow fills
  mint: '#5eead4', // mint — faint grids, field arrows
  white: '#ffffff',
}
const fD = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rD = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemD SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemDTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cD.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cD.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rD(x)}" y="${rD(y)}" font-family="${fD}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemDLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cD.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rD(x1)}" y1="${rD(y1)}" x2="${rD(x2)}" y2="${rD(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemDDot = (x: number, y: number, color = cD.ink, r = 3.5): string =>
  `<circle cx="${rD(x)}" cy="${rD(y)}" r="${r}" fill="${color}"/>`

const qchemDRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rD(x)}" y="${rD(y)}" width="${rD(w)}" height="${rD(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemDArrow = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemDLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rD(x2)},${rD(y2)} ${rD(bx + px * 4.5)},${rD(by + py * 4.5)} ${rD(bx - px * 4.5)},${rD(by - py * 4.5)}" fill="${color}"/>`
}

const qchemDPoly = (pts: [number, number][], color = cD.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${rD(p[0])},${rD(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemDPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${cD.amberPanel}" stroke="${cD.ink}" stroke-width="1.5"/>` + qchemDTxt(cx, y + size + 4, s, size, cD.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the spin cone: |S| = 0.86602540 hbar precessing at 54.7356 deg */
const qchemDFig1 = (): string => {
  const p: string[] = []
  const OX = 300, OY = 260, K = 150 // px per hbar
  const zTop = OY - K * 0.5 // S_z = +0.5 hbar
  const zBot = OY + K * 0.5
  const rx = Math.sqrt(0.5) * K, ry = 26 // cone mouth (perspective-squashed)
  // field axis through both cones
  p.push(qchemDLine(OX, OY, OX, 78, cD.mid, 1.6, '6 4'))
  p.push(qchemDArrow(OX, 96, OX, 58, cD.ink, 2.2))
  p.push(qchemDTxt(OX + 12, 64, 'B along +z', 12, cD.ink, 'start', '700'))
  // upper cone (m_s = +1/2): mouth ellipse, back arc dashed, slant walls
  p.push(`<ellipse cx="${OX}" cy="${zTop}" rx="${rD(rx)}" ry="${ry}" fill="none" stroke="${cD.mid}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  p.push(`<path d="M ${OX - rx} ${zTop} A ${rD(rx)} ${ry} 0 0 0 ${OX + rx} ${zTop}" fill="${cD.amberPanel}" fill-opacity="0.35" stroke="none"/>`)
  p.push(qchemDLine(OX, OY, OX - rx, zTop, cD.green, 1.8))
  p.push(qchemDLine(OX, OY, OX + rx, zTop, cD.green, 1.8))
  // the spin vector on the front of the upper cone
  const vx = OX + rx * 0.82, vy = zTop + ry * 0.57
  p.push(qchemDArrow(OX, OY, vx, vy, cD.green, 3))
  p.push(qchemDDot(OX, OY, cD.ink, 4))
  // the projection tick and drop line
  p.push(qchemDLine(vx, vy, OX, vy, cD.mid, 1.4, '3 3'))
  p.push(qchemDLine(OX, OY, OX, zTop, cD.teal, 3))
  p.push(qchemDTxt(OX - 16, (OY + zTop) / 2 + 4, 'S_z = +0.5 ħ', 12, cD.teal, 'end', '700'))
  p.push(qchemDTxt(vx + 10, vy - 8, '|S| = 0.86602540 ħ', 12.5, cD.green, 'start', '700'))
  // the tilt arc with the magic angle
  p.push(`<path d="M ${OX} ${OY - 62} A 62 62 0 0 1 ${rD(OX + 43)} ${rD(OY - 43)}" fill="none" stroke="${cD.orange}" stroke-width="2"/>`)
  p.push(qchemDTxt(OX + 14, OY - 72, '54.7356°', 12.5, cD.orange, 'start', '700'))
  p.push(qchemDTxt(OX + 14, OY - 56, 'cos θ = 0.5/0.86602540 = 0.57735', 10.5, cD.mid, 'start'))
  // precession arrow on the cone mouth
  p.push(`<path d="M ${OX + rx * 0.9} ${zTop - ry * 0.8} A ${rD(rx * 0.92)} ${rD(ry * 0.9)} 0 0 0 ${OX - rx * 0.9} ${zTop - ry * 0.8}" fill="none" stroke="${cD.amber}" stroke-width="2"/>`)
  p.push(qchemDTxt(OX + rx + 14, zTop - 18, 'the vector precesses on the cone', 11, cD.amber, 'start', '700'))
  // lower cone (m_s = -1/2): mirrored, teal
  p.push(`<ellipse cx="${OX}" cy="${zBot}" rx="${rD(rx)}" ry="${ry}" fill="none" stroke="${cD.mid}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  p.push(qchemDLine(OX, OY, OX - rx, zBot, cD.teal, 1.8))
  p.push(qchemDLine(OX, OY, OX + rx, zBot, cD.teal, 1.8))
  const vx2 = OX + rx * 0.82, vy2 = zBot - ry * 0.57
  p.push(qchemDArrow(OX, OY, vx2, vy2, cD.teal, 3))
  p.push(qchemDLine(OX, OY, OX, zBot, cD.teal, 3, '6 4'))
  p.push(qchemDTxt(OX - 16, (OY + zBot) / 2 + 4, 'S_z = −0.5 ħ', 12, cD.teal, 'end', '700'))
  p.push(qchemDTxt(vx2 + 10, vy2 + 14, 'm_s = −1/2 member', 11, cD.teal, 'start', '700'))
  p.push(qchemDTxt(vx + 10, vy + 16, 'm_s = +1/2 member', 11, cD.green, 'start', '700'))
  p.push(qchemDPill(340, 396, 'two projections only: m_s = ±1/2 — the census that doubles every orbital', 12))
  return qchemDSvg(680, 420, 'The spin cone: the spin vector of magnitude 0.86602540 hbar precessing on a cone tilted 54.7356 degrees from the field axis, with projection S_z of plus or minus 0.5 hbar marked for the two members, the cosine of the tilt 0.5 divided by 0.86602540 equal to 0.57735, and the two cones drawn about one field axis B along +z.', p)
}

/* Fig F2 — the Stern-Gerlach verdict: the Ag beam splits into two spots */
const qchemDFig2 = (): string => {
  const p: string[] = []
  const beamY = 190
  // oven
  p.push(qchemDRect(36, 160, 74, 60, cD.orangePanel, cD.amber, 2))
  p.push(qchemDTxt(73, 186, 'Ag oven', 12, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(73, 204, '5s¹ outer electron', 10, cD.amber, 'middle'))
  // collimator
  p.push(qchemDRect(146, 138, 14, 26, cD.amberPanel, cD.ink, 1.6))
  p.push(qchemDRect(146, 216, 14, 26, cD.amberPanel, cD.ink, 1.6))
  p.push(qchemDTxt(153, 262, 'collimator', 10.5, cD.tealInk, 'middle'))
  // incoming beam
  p.push(qchemDArrow(112, beamY, 148, beamY, cD.teal, 2.4))
  p.push(qchemDArrow(162, beamY, 240, beamY, cD.teal, 2.4, '7 4'))
  // magnet poles: sharp wedge above (N), grooved plate below (S)
  p.push(qchemDPoly([[250, 96], [396, 96], [323, 148]], cD.red, 2.2, cD.orangePanel))
  p.push(qchemDTxt(323, 88, 'sharp wedge (N)', 11, cD.red, 'middle', '700'))
  p.push(qchemDRect(250, 232, 146, 26, cD.amberPanel, cD.red, 2))
  p.push(qchemDTxt(323, 250, 'grooved plate (S)', 11, cD.red, 'middle', '700'))
  p.push(qchemDTxt(323, 274, 'field gradient ∂B/∂z — the wedge makes the force', 10.5, cD.mid, 'middle'))
  // field arrows between poles
  for (const [fx1, fy1, fy2] of [[286, 226, 152], [323, 226, 152], [360, 226, 152]] as [number, number, number][]) {
    p.push(qchemDArrow(fx1, fy1, fx1, fy2, cD.mint, 1.8))
  }
  p.push(qchemDTxt(408, 196, 'B', 13, cD.tealInk, 'start', '700'))
  // the split tracks to the screen
  p.push(qchemDLine(398, beamY, 556, 128, cD.green, 2.4, '7 4'))
  p.push(qchemDLine(398, beamY, 556, 252, cD.teal, 2.4, '7 4'))
  // the refuted classical/orbital prediction: one straight-through spot
  p.push(qchemDLine(398, beamY, 556, beamY, cD.mid, 1.6, '3 4'))
  p.push(`<circle cx="566" cy="${beamY}" r="12" fill="none" stroke="${cD.mid}" stroke-width="1.6" stroke-dasharray="4 3"/>`)
  p.push(qchemDLine(557, beamY - 9, 575, beamY + 9, cD.red, 2.6))
  p.push(qchemDLine(557, beamY + 9, 575, beamY - 9, cD.red, 2.6))
  p.push(qchemDTxt(566, 172, 'an orbital l = 0 story leaves', 10.5, cD.red, 'middle', '700'))
  p.push(qchemDTxt(566, 216, 'ONE spot here — refuted', 10.5, cD.red, 'middle', '700'))
  // the screen and the two real spots
  p.push(qchemDRect(556, 78, 16, 200, cD.amberPanel, cD.ink, 1.8))
  p.push(`<ellipse cx="570" cy="128" rx="11" ry="6.5" fill="${cD.green}"/>`)
  p.push(`<ellipse cx="570" cy="252" rx="11" ry="6.5" fill="${cD.orange}"/>`)
  p.push(qchemDTxt(588, 124, 'm_s = +1/2', 12, cD.green, 'start', '700'))
  p.push(qchemDTxt(588, 140, 'deflected up', 10, cD.mid, 'start'))
  p.push(qchemDTxt(588, 248, 'm_s = −1/2', 12, cD.orange, 'start', '700'))
  p.push(qchemDTxt(588, 264, 'deflected down', 10, cD.mid, 'start'))
  p.push(qchemDTxt(588, 190, 'glass plate', 10.5, cD.tealInk, 'start'))
  p.push(qchemDPill(320, 396, 'the verdict: TWO spots, no smear — the silver moment is not orbital', 12))
  return qchemDSvg(680, 420, 'The Stern-Gerlach experiment: a silver oven feeds a collimated beam through an inhomogeneous field made by a sharp wedge pole and a grooved pole, and the beam lands on a glass plate as exactly two spots labelled m_s = +1/2 and m_s = -1/2, while a crossed ghost circle on the plate marks the single spot a pure orbital l = 0 story would have left and the refutation of that story.', p)
}

/* Fig F3 — the n=2 Zeeman composite: orbital triplet, each member spin-split */
const qchemDFig3 = (): string => {
  const p: string[] = []
  const yBare = 190, xBare = 80, xBareEnd = 250
  // bare level
  p.push(qchemDLine(xBare, yBare, xBareEnd, yBare, cD.green, 3))
  p.push(qchemDTxt((xBare + xBareEnd) / 2, yBare - 26, 'n = 2, l = 1 — bare', 12, cD.ink, 'middle', '700'))
  p.push(qchemDTxt((xBare + xBareEnd) / 2, yBare - 10, '3.401423 eV above 1s', 10.5, cD.mid, 'middle'))
  // the field-on arrow
  p.push(qchemDArrow(xBareEnd + 16, yBare, xBareEnd + 92, yBare, cD.amber, 2.4))
  p.push(qchemDTxt(xBareEnd + 54, yBare - 12, 'field on', 11, cD.amber, 'middle', '700'))
  p.push(qchemDTxt(xBareEnd + 54, yBare + 20, '(1 tesla)', 10.5, cD.mid, 'middle'))
  // the orbital triplet at x 380..560
  const xT0 = 400, xT1 = 560
  const yP = 112, y0 = 190, yM = 268
  p.push(qchemDLine(xT0, y0, xT1, y0, cD.green, 3))
  p.push(qchemDLine(xT0, yP, xT1, yP, cD.green, 3))
  p.push(qchemDLine(xT0, yM, xT1, yM, cD.green, 3))
  // m_l labels at right
  p.push(qchemDTxt(xT1 + 10, yP + 4, 'm_l = +1', 12, cD.tealInk, 'start', '700'))
  p.push(qchemDTxt(xT1 + 10, y0 + 4, 'm_l = 0', 12, cD.tealInk, 'start', '700'))
  p.push(qchemDTxt(xT1 + 10, yM + 4, 'm_l = −1', 12, cD.tealInk, 'start', '700'))
  // spacing brackets between the triplet members
  p.push(qchemDArrow(xT0 - 22, y0 - 6, xT0 - 22, yP + 6, cD.orange, 2))
  p.push(qchemDArrow(xT0 - 22, y0 + 6, xT0 - 22, yM - 6, cD.orange, 2))
  p.push(qchemDTxt(xT0 - 30, (y0 + yP) / 2 - 4, '5.788382e-5 eV', 11, cD.orange, 'end', '700'))
  p.push(qchemDTxt(xT0 - 30, (y0 + yM) / 2 + 12, '5.788382e-5 eV', 11, cD.orange, 'end', '700'))
  p.push(qchemDTxt(xT0 - 30, (y0 + yM) / 2 - 4, 'per m_l step', 10, cD.mid, 'end'))
  p.push(qchemDTxt(xT0 - 30, (y0 + yP) / 2 + 12, 'per m_l step', 10, cD.mid, 'end'))
  // the spin doublets on each member (tiny orange pairs, magnified honesty)
  for (const yy of [yP, y0, yM]) {
    p.push(qchemDLine(xT0 + 40, yy - 5, xT0 + 90, yy - 5, cD.orange, 2))
    p.push(qchemDLine(xT0 + 40, yy + 5, xT0 + 90, yy + 5, cD.orange, 2))
    p.push(qchemDLine(xT0 + 110, yy - 5, xT0 + 140, yy - 5, cD.orange, 2))
    p.push(qchemDLine(xT0 + 110, yy + 5, xT0 + 140, yy + 5, cD.orange, 2))
  }
  p.push(qchemDTxt(xT0 + 65, yP - 14, 'm_s = ±1/2 on every member', 10.5, cD.orange, 'middle', '700'))
  p.push(qchemDTxt((xT0 + xT1) / 2 + 30, 306, 'spin gap 1.159e-4 eV — drawn magnified to be visible at all', 10.5, cD.orange, 'middle'))
  p.push(qchemDTxt(320, 346, 'the NORMAL Zeeman triplet: three components at m = +1, 0, −1', 12, cD.ink, 'middle', '700'))
  p.push(qchemDPill(340, 396, 'an orbital triplet, every member doubled by spin — the honest composite', 12))
  return qchemDSvg(680, 420, 'The Zeeman composite of the n=2 level: on the left the bare 2p level at 3.401423 eV above 1s, and under a 1 tesla field the normal Zeeman triplet with components at m_l = +1, 0 and -1 separated by 5.788382e-5 eV per m_l step, each component drawn with a small spin doublet of gap 1.159e-4 eV noted as magnified to be visible.', p)
}

/* Fig F4 — the 2p fine-structure doublet: the alpha^2 census in µeV */
const qchemDFig4 = (): string => {
  const p: string[] = []
  const x0 = 120, xL = 470, y0 = 96, scale = 3.3 // px per µeV below bare
  // µeV scale axis
  p.push(qchemDArrow(x0 - 34, y0 + 10, x0 - 34, 316, cD.ink, 2))
  p.push(qchemDTxt(x0 - 44, 66, 'shift (µeV)', 11.5, cD.ink, 'middle'))
  for (const g of [0, -20, -40, -60]) {
    const gy = y0 - g * scale
    p.push(qchemDLine(x0, gy, xL, gy, cD.mint, 1, '3 5'))
    p.push(qchemDTxt(x0 - 40, gy + 4, `${g === 0 ? '0' : '−' + Math.abs(g)}`, 10.5, cD.mid, 'end'))
  }
  // bare 2p reference line
  p.push(qchemDLine(x0, y0, xL, y0, cD.mid, 2.2, '8 5'))
  p.push(qchemDTxt((x0 + xL) / 2, y0 - 12, 'bare 2p — 3.401423 eV above 1s, before the α² census', 11, cD.mid, 'middle'))
  // j = 3/2 level
  const y32 = y0 - (-11.321) * scale
  p.push(qchemDLine(x0 + 40, y32, xL - 60, y32, cD.green, 3.4))
  p.push(qchemDTxt(xL + 10, y32 + 4, 'j = 3/2', 12.5, cD.green, 'start', '700'))
  p.push(qchemDTxt(xL + 10, y32 + 20, '−11.321 µeV', 11.5, cD.green, 'start'))
  // j = 1/2 level
  const y12 = y0 - (-56.603) * scale
  p.push(qchemDLine(x0 + 40, y12, xL - 60, y12, cD.teal, 3.4))
  p.push(qchemDTxt(xL + 10, y12 + 4, 'j = 1/2', 12.5, cD.teal, 'start', '700'))
  p.push(qchemDTxt(xL + 10, y12 + 20, '−56.603 µeV', 11.5, cD.teal, 'start'))
  // the gap bracket
  const bx = x0 + 30
  p.push(qchemDArrow(bx, y12 - 3, bx, y32 + 3, cD.orange, 2.2))
  p.push(qchemDArrow(bx, y32 + 3, bx, y12 - 3, cD.orange, 2.2))
  p.push(qchemDTxt(bx + 8, (y12 + y32) / 2 - 6, '45.283 µeV', 12, cD.orange, 'start', '700'))
  p.push(qchemDTxt(bx + 8, (y12 + y32) / 2 + 10, '= 10.949 GHz', 11, cD.orange, 'start'))
  p.push(qchemDTxt(bx + 8, (y12 + y32) / 2 + 26, 'measured: 10.97 GHz', 10.5, cD.amber, 'start'))
  // the census note
  p.push(qchemDTxt(340, 356, 'the two shifts price the Dirac ladder: α² = 5.325135e-5 of the bare level, split 5/4 vs 1/4', 11, cD.tealInk, 'middle'))
  p.push(qchemDPill(340, 392, 'the spin’s first spectroscopic fingerprint — a µeV doublet on an eV ladder', 12))
  return qchemDSvg(680, 416, 'The fine-structure doublet of the 2p level drawn on a micro-electron-volt scale under the bare 2p line: the j = 3/2 member shifted -11.321 µeV and the j = 1/2 member shifted -56.603 µeV, with the 45.283 µeV gap between them equal to 10.949 GHz and the measured 10.97 GHz marked beside it.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol S1 — the Larmor arithmetic strip: mu_B to 28.024951 GHz */
const qchemDSol1 = (): string => {
  const p: string[] = []
  const y0 = 56, yh = 78
  p.push(qchemDRect(28, y0, 200, yh, cD.amberPanel, cD.ink, 1.8))
  p.push(qchemDTxt(128, y0 + 26, 'μ_B = 9.2740100783e-24 J/T', 11.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(128, y0 + 52, '= 5.788382e-05 eV/T', 12, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(234, y0 + yh / 2, 276, y0 + yh / 2, cD.amber, 2.4))
  p.push(qchemDTxt(255, y0 + 22, '× g_e', 11, cD.amber, 'middle', '700'))
  p.push(qchemDTxt(255, y0 + 40, '× B = 1 T', 10.5, cD.mid, 'middle'))
  p.push(qchemDRect(282, y0, 190, yh, cD.orangePanel, cD.ink, 1.8))
  p.push(qchemDTxt(377, y0 + 26, 'dE = 1.159e-4 eV', 12, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(377, y0 + 52, 'g_e = 2.00231930436256', 10.5, cD.tealInk, 'middle'))
  p.push(qchemDArrow(478, y0 + yh / 2, 520, y0 + yh / 2, cD.amber, 2.4))
  p.push(qchemDTxt(499, y0 + 24, '÷ h', 11, cD.amber, 'middle', '700'))
  p.push(qchemDRect(526, y0, 140, yh, cD.amberPanel, cD.ink, 1.8))
  p.push(qchemDTxt(596, y0 + 26, 'f = 28.024951 GHz', 12, cD.green, 'middle', '700'))
  p.push(qchemDTxt(596, y0 + 52, 'per tesla — microwave', 10, cD.tealInk, 'middle'))
  p.push(qchemDTxt(340, 160, 'the EPR engineer’s constant: one tesla of field trades for 28.024951 billion flips per second', 11, cD.ink, 'middle'))
  return qchemDSvg(680, 178, 'The Larmor arithmetic strip: the Bohr magneton converted from 9.2740100783e-24 joules per tesla to 5.788382e-05 electron-volts per tesla, multiplied by the g factor 2.00231930436256 and one tesla to give the split 1.159e-4 eV, then divided by h to give the Larmor frequency 28.024951 GHz per tesla, the microwave constant of EPR spectroscopy.', p)
}

/* Sol S2 — the Boltzmann near-equality bars: 0.995499 vs 1 */
const qchemDSol2 = (): string => {
  const p: string[] = []
  const base = 236, H = 150
  const x1 = 170, x2 = 380, wBar = 96
  // axes
  p.push(qchemDArrow(90, base, 600, base, cD.ink, 2))
  p.push(qchemDArrow(90, base, 90, 56, cD.ink, 2))
  p.push(qchemDTxt(102, 64, 'relative population', 11, cD.ink, 'start'))
  // lower-state bar (1.000000)
  p.push(qchemDRect(x1, base - H, wBar, H, cD.amberPanel, cD.green, 2))
  p.push(qchemDTxt(x1 + wBar / 2, base - H + 22, '1.000000', 12, cD.green, 'middle', '700'))
  p.push(qchemDTxt(x1 + wBar / 2, base + 20, 'm_s = −1/2 (lower)', 11, cD.ink, 'middle', '700'))
  // upper-state bar (0.995499) — visually a whisker shorter, honestly
  const hUp = H * 0.995499
  p.push(qchemDRect(x2, base - hUp, wBar, hUp, cD.orangePanel, cD.orange, 2))
  p.push(qchemDTxt(x2 + wBar / 2, base - hUp + 22, '0.995499', 12, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(x2 + wBar / 2, base + 20, 'm_s = +1/2 (upper)', 11, cD.ink, 'middle', '700'))
  // the excess bracket
  p.push(qchemDLine(x1, base - H, x2, base - H, cD.mid, 1.4, '4 3'))
  p.push(qchemDArrow(x2 + wBar + 26, base - H, x2 + wBar + 26, base - hUp, cD.amber, 2))
  p.push(qchemDTxt(x2 + wBar + 34, base - H + 8, 'the excess:', 10.5, cD.amber, 'start', '700'))
  p.push(qchemDTxt(x2 + wBar + 34, base - H + 24, '1 − 0.995499 = 0.004501', 10.5, cD.amber, 'start'))
  p.push(qchemDTxt(x2 + wBar + 34, base - H + 40, 'about 0.45 percent', 10.5, cD.mid, 'start'))
  p.push(qchemDTxt(340, 286, 'at 298.15 K and 1 T the two spin rooms are nearly equally full — EPR sees the whisker', 11, cD.ink, 'middle'))
  return qchemDSvg(680, 306, 'The Boltzmann near-equality bars at 298.15 kelvin and 1 tesla: the lower spin state m_s = -1/2 normalized to 1.000000 and the upper state m_s = +1/2 at 0.995499 of that height, with the excess 1 minus 0.995499 equal to 0.004501, about 0.45 percent, marked between the nearly equal bars.', p)
}

/* Sol S3 — the 2n^2 census ladder: 2, 8, 18, 32 */
const qchemDSol3 = (): string => {
  const p: string[] = []
  const rows: [number, number, string, string, string][] = [
    [4, 96, 'n = 4', '2n² = 32', '16 orbitals × 2 spin states'],
    [3, 178, 'n = 3', '2n² = 18', '9 orbitals × 2 spin states'],
    [2, 260, 'n = 2', '2n² = 8', '4 orbitals × 2 spin states'],
    [1, 342, 'n = 1', '2n² = 2', '1 orbital × 2 spin states'],
  ]
  for (const [n, y, lab, census, detail] of rows) {
    const highlight = n === 3
    if (highlight) p.push(qchemDRect(150, y - 26, 400, 44, cD.amberPanel, cD.amber, 1.6))
    p.push(qchemDLine(170, y, 470, y, highlight ? cD.amber : cD.green, highlight ? 3.4 : 3))
    p.push(qchemDTxt(150, y + 4, lab, 12, cD.ink, 'end', '700'))
    p.push(qchemDTxt(486, y + 4, census, 12.5, highlight ? cD.amber : cD.green, 'start', '700'))
    p.push(qchemDTxt(486, y + 22, detail, 10.5, cD.tealInk, 'start'))
  }
  p.push(qchemDArrow(560, 348, 560, 100, cD.mid, 1.8))
  p.push(qchemDTxt(574, 88, 'energy', 10.5, cD.mid, 'start'))
  p.push(qchemDTxt(340, 388, 'the n = 3 shell holds 18 electrons — the census Pauli’s rule completes', 11.5, cD.ink, 'middle'))
  return qchemDSvg(680, 404, 'The spin-doubling census ladder: the first four shells n = 1 to 4 drawn as rungs carrying 2, 8, 18 and 32 electron states, each labelled as orbitals times two spin states, with the n = 3 rung highlighted as the shell that holds 18 electrons.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemD: Lesson = {
  id: 'qchem-spin-added',
  number: '4.4',
  title: 'The Spin Added',
  concepts: ['electron spin', 'spin quantum number', 'magnetic moment', 'Stern-Gerlach experiment', 'Zeeman effect', 'fine structure', 'Pauli preview', 'spin doubling'],
  objectives: [
    'State the spin postulate — a fourth quantum number s = 1/2 with m_s = ±1/2 — and compute |S| = (√3/2)ħ = 0.86602540 ħ',
    'Explain why the Stern-Gerlach beam splits into exactly two spots, and why that verdict cannot be an orbital story',
    'Compute the Zeeman splitting of the n = 2 level at 1 tesla (5.788382e-05 eV per m_l step) and the Larmor frequency 28.024951 GHz',
    'Price the fine-structure doublet of the 2p level: shifts −56.603 and −11.321 µeV, a 45.283 µeV = 10.949 GHz split against the measured 10.97 GHz',
    'State the spin-doubling census 2n² = 2, 8, 18, 32 and the Pauli preview that opens chapter 5',
  ],
  prerequisites: ['qchem-orbital-census', 'qchem-commutator-pair'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    { kind: 'heading', text: 'The Quantum Number That Nothing Orbital Predicts' },
    { kind: 'para', text: 'Lesson 4.3 completed the census of the hydrogen orbitals, and every quantum number it counted was minted by the orbital solutions themselves: $n$ from the energy ladder, $l$ from the angular momentum, $m_l$ from one chosen projection. This lesson begins from a fact that census cannot explain. An atom sitting in an s state — $l = 0$, zero orbital angular momentum, no circulating charge anywhere in its wavefunction — still behaves like a small magnet. A magnetic moment where the orbital story says there must be none is an anomaly, and the anomaly is the doorway: something about the electron is not orbital at all.' },
    { kind: 'para', text: 'Unpack the anomaly for a moment. Classical physics builds magnetism out of circulating charge: a current loop makes a moment, and a spherical stationary charge cloud makes nothing. Yet the spectra of the alkali atoms showed doublet lines their orbital levels could not price, and the beam experiment of section 3 will show atoms of exactly this $l = 0$ kind splitting in two. The evidence keeps pointing the same way: the electron carries a second, private angular momentum that belongs to the particle rather than to its orbital wavefunction.' },
    { kind: 'callout', tone: 'historical', title: 'Uhlenbeck, Goudsmit and the half-quantum of 1925', text: 'In 1925 two graduate students in Leiden, Samuel Goudsmit and George Uhlenbeck, proposed that the electron carries an intrinsic angular momentum of one-half unit of ħ, with a magnetic moment attached — the spin. Even they worried that a literally spinning ball of electron size made no classical sense, and the doubling of the moment’s gyromagnetic ratio needed Thomas precession to settle. The idea survived for one reason only: it priced measurements that nothing else could. That is the only survival test physics offers.' },
    { kind: 'callout', tone: 'definition', title: 'The spin postulate', text: 'The electron is said to possess spin if it carries an intrinsic angular momentum S, independent of every orbital quantum number, whose magnitude obeys the same ladder algebra as orbital angular momentum, with spin quantum number s = 1/2 and exactly two projections m_s = ±1/2 along any chosen axis. In symbols: $s = \\tfrac{1}{2}$, $m_s = \\pm\\tfrac{1}{2}$, $|\\mathbf{S}| = \\sqrt{s(s+1)}\\,\\hbar$.' },
    { kind: 'para', text: 'The postulate adds a fourth quantum number, and an electron’s address becomes the four-entry list $(n, l, m_l, m_s)$. For example, count what the fourth entry does to the census of chapter 4 so far.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the 1s electron: $n = 1$, $l = 0$, $m_l = 0$, and $m_s = \\pm 1/2$ — two complete addresses where the orbital census had one, so the innermost shell holds two electrons;',
      '(ii) the 2p subshell: three $m_l$ values multiplied by two $m_s$ values — six addresses on the same three orbitals;',
      '(iii) the whole $n = 2$ shell: one 2s orbital plus three 2p orbitals, every orbital doubled — eight addresses, the number $2n^2$ in miniature.',
    ] },
    { kind: 'para', text: 'Each of those counts is the same move applied at different altitudes: the spin doubles whatever the orbital census provides. The doubling is not decoration. It decides how many electrons a shell can hold, it splits spectral lines that the orbital ladder leaves single, and it is the raw material of every configuration chapter 5 will build. This lesson prices the doubling honestly, from the algebra through the energy ledger to the doubled census itself.' },
    { kind: 'terms', items: [
      { term: 'spin quantum number (s)', def: 'the intrinsic angular-momentum quantum number of the electron: s = 1/2, fixed once and for all, independent of n, l and m_l. It replaces l in the ladder formula for the magnitude of S.' },
      { term: 'spin projection (m_s)', def: 'the projection of the spin on a chosen axis, in units of ħ: exactly two values, m_s = +1/2 (spin up) and m_s = −1/2 (spin down). No third value exists, and no larger projection exists.' },
      { term: 'magnetic moment (μ)', def: 'the measure of a particle’s magnetic strength. The electron’s spin moment points opposite its spin because its charge is negative: μ_z = −g_e μ_B m_s.' },
      { term: 'Bohr magneton (μ_B)', def: 'the natural unit of atomic magnetism: μ_B = 9.2740100783e-24 J/T = 5.788382e-05 eV/T. Every magnetic energy in this lesson is priced in multiples of it.' },
      { term: 'g factor (g_e)', def: 'the multiplier connecting spin and moment: g_e = 2.00231930436256. Dirac’s theory predicts exactly 2; quantum electrodynamics dresses the value with the small 0.002319… excess.' },
      { term: 'spin doubling', def: 'the multiplication of every orbital state into two spin states, m_s = ±1/2. It turns the shell census n² into 2n² and single spectral lines into close pairs.' },
    ] },
    { kind: 'callout', tone: 'warn', title: 'Spin is not a spinning ball', text: 'The word spin is a gift of history, not a mechanical description. If the electron were a charged ball spinning fast enough to make its moment, its surface would have to move in violation of relativity — the classical picture fails outright. Spin is intrinsic angular momentum, as fundamental a property as mass and charge, and Dirac’s relativistic quantum mechanics produces it automatically rather than postulating it. Treat the ball picture as scaffolding and take it down.' },
    { kind: 'para', text: 'One sign convention before the algebra. Because the electron’s charge is negative, its spin magnetic moment points opposite its spin vector: $\\boldsymbol{\\mu} = -g_e \\mu_B \\mathbf{S}/\\hbar$, so that the measurable projection is $\\mu_z = -g_e \\mu_B m_s$. The minus sign will place the $m_s = -1/2$ state at the bottom of the energy ledger in section 4, and it is worth fixing now, once, before any arithmetic starts.' },
    { kind: 'heading', text: 'The Spin Algebra' },
    { kind: 'para', text: 'The angular-momentum algebra of lesson 4.2 never asked whether the angular momentum it processed was orbital. The ladder operators only demanded the commutation relations, and the spin components obey them exactly as the orbital ones do. So the algebra applies verbatim, with $s$ in place of $l$: the magnitude of the spin comes out $\\sqrt{s(s+1)}\\,\\hbar$, not $s\\,\\hbar$. With $s = 1/2$ the magnitude is $\\sqrt{3/4}\\,\\hbar = (\\sqrt{3}/2)\\,\\hbar = 0.86602540\\,\\hbar$.' },
    { kind: 'equation', latex: '|\\mathbf{S}| = \\sqrt{s(s+1)}\\,\\hbar = \\frac{\\sqrt{3}}{2}\\,\\hbar = 0.86602540\\,\\hbar', note: 'the magnitude follows from the s(s+1) ladder rule, not from the projection quantum number itself — a half-integer s does not mean a half-integer ħ magnitude.' },
    { kind: 'para', text: 'Now the projection. The algebra allows $2s + 1 = 2$ values of $m_s$, and no more: $S_z = m_s \\hbar = \\pm 0.5\\,\\hbar$. Here is the geometry that surprises every newcomer: a vector of magnitude $0.86602540\\,\\hbar$ that never shows a projection larger than $0.5\\,\\hbar$ can never point along the axis. It is permanently tilted, and the tilt angle is compulsory arithmetic, not a choice.' },
    { kind: 'para', text: 'Compute the tilt. The cosine of the angle $\\theta$ between the spin vector and the field axis is $\\cos\\theta = S_z/|\\mathbf{S}| = 0.5/0.86602540 = 0.57735$ — which is exactly $1/\\sqrt{3}$ — so $\\theta = 54.7356°$. Every electron spin, always, sits at 54.7356° from whatever axis you choose to measure. The angle is a piece of furniture of the quantum world: you cannot tidy it away, and no experiment has ever found a spin standing upright.' },
    { kind: 'para', text: 'The number deserves a second look, because you have met it before and will meet it again. Lesson 4.6 opens the d_z² nodal cones at exactly the same 54.7356°, for the same reason: $\\arccos(1/\\sqrt{3})$ is one number wearing two coats. Here it tilts the spin vector out of the field axis; there it opens the cones of the d_z² angular function. When the cones return later in the chapter, you can greet the angle by name.' },
    { kind: 'figure', caption: 'Figure F1 — the spin cone: |S| = 0.86602540 ħ precessing at 54.7356° from the field axis, its projection S_z = ±0.5 ħ fixed, the cosine 0.5/0.86602540 = 0.57735 marked, and the two members m_s = +1/2 and −1/2 drawn about one axis.', svg: qchemDFig1() },
    { kind: 'para', text: 'Figure F1 draws the honest picture: the vector sharp in magnitude and in one projection only, riding a cone about the field axis and precessing around it — the precession whose clock speed section 4 will pin at 28.024951 GHz per tesla. The cone is not a hedge; it is what the non-commutation of lesson 4.2 leaves visible when $S_z$ is measured.' },
    { kind: 'callout', tone: 'insight', title: 'Why only one projection is sharp', text: 'Measure S_z and you destroy all knowledge of S_x and S_y — the components fail to commute, exactly as lesson 4.2 showed for L. The vector therefore keeps its magnitude and one projection sharp, and the transverse directions stay open: the cone. A spin standing perfectly still along z would claim sharp values for all three components at once, which the algebra forbids. The tilt of 54.7356° is the uncertainty principle drawn as geometry.' },
    { kind: 'para', text: 'The census consequence is immediate and needs no new machinery: with two projections allowed, every orbital of chapter 4 — every $(n, l, m_l)$ triple — becomes two states once spin is counted. The 2s orbital is two states; each of the three 2p orbitals is two states; the pattern repeats at every altitude of the ladder. What the two states cost energetically in a magnetic field is the business of the rest of this lesson.' },
    { kind: 'heading', text: 'Stern-Gerlach: The Verdict' },
    { kind: 'para', text: 'Postulates are cheap; verdicts are not. In 1922 in Frankfurt, Otto Stern and Walther Gerlach sent a beam of neutral silver atoms through an inhomogeneous magnetic field — a sharp wedge pole facing a grooved plate — and let the beam land on a glass plate. The design is the whole cleverness: a uniform field would only torque each moment, but a field with a gradient converts the moment’s projection into a force, $\\mathbf{F} = \\nabla(\\boldsymbol{\\mu}\\cdot\\mathbf{B})$, and sorts the atoms along the gradient direction by that projection. Deflection becomes measurement.' },
    { kind: 'para', text: 'Ask the orbital census what should land on the plate. Silver’s outer electron is a 5s electron — the configuration is [Kr]4d¹⁰5s¹ — so $l = 0$ and the orbital angular momentum is zero. A pure orbital story predicts a single undeflected spot: no moment, no force, no sorting. The classical picture does worse: with moments allowed to point any which way, it predicts a continuous smear along the plate. Both stories make their promise before the experiment speaks.' },
    { kind: 'para', text: 'What landed was exactly two spots — sharp, separated, with nothing between. No smear, and certainly not one spot. The counting honesty is the heart of the lesson: two spots from an $l = 0$ atom is a number the orbital census cannot produce under any reading. The moment that split the beam does not belong to the orbital wavefunction at all. It belongs to the electron itself, and it has exactly two projections — the spin postulate of section 1, written backwards from the evidence.' },
    { kind: 'figure', caption: 'Figure F2 — the Stern-Gerlach verdict: an Ag beam through the wedge-and-plate gradient lands as two spots labelled m_s = +1/2 and m_s = −1/2; the crossed ghost circle marks the single spot a pure orbital story would have left, refuted on the glass.', svg: qchemDFig2() },
    { kind: 'para', text: 'Figure F2 records the layout and the verdict: the oven and collimator feed the beam through the gradient, the wedge and the grooved plate do the sorting, and the plate shows the pair of spots with the refuted one-spot prediction crossed out between them. Read the figure as an argument, not an illustration: the two spots are the premises, the fourth quantum number is the conclusion, and nothing in between is assumed.' },
    { kind: 'callout', tone: 'historical', title: 'The verdict came before the postulate', text: 'Stern and Gerlach did not set out to discover spin — they meant to test space quantization of orbital angular momentum, and their own theory predicted something other than what they saw. The two spots sat on the plate unexplained for three years, until Goudsmit and Uhlenbeck read them in 1925 as the signature of an intrinsic half-quantum. Evidence first, law second: the order in which physics actually happens, however untidy it looks in textbooks.' },
    { kind: 'para', text: 'Why is this the postulate’s cleanest evidence? Because the atoms are neutral, so no electric force competes; because the outer electron is $l = 0$, so no orbital moment can borrow the credit; and because the count is exactly two, which matches $2s + 1 = 2$ with nothing to spare. A fully modern treatment tracks which projection survives along the local field direction and adds nuance — but it changes no census. The verdict is two, and two is what the spin postulate says.' },
    { kind: 'para', text: 'The verdict hands the lesson its objects: two projections, $m_s = \\pm 1/2$, carried by a moment of a measurable size. What remains is to attach numbers — the magnitude 0.86602540 ħ already computed, and next the energy that a field charges for holding each projection. That ledger is the bridge from beam-deflection evidence to spectroscopy, and it is where every exam calculation in this lesson lives.' },
    { kind: 'heading', text: 'The Magnetic Energy Ledger' },
    { kind: 'para', text: 'A magnetic moment in a uniform field carries an energy, and the form of that energy is classical before it is quantum: $U = -\\boldsymbol{\\mu}\\cdot\\mathbf{B}$. Insert the electron’s spin moment from section 1 — $\\mu_z = -g_e \\mu_B m_s$ — and the ledger falls out in one line. Because $m_s$ takes exactly two values, the ledger has exactly two entries, equally spaced about the field-free energy; every magnetic energy in this lesson is a multiple of one spacing.' },
    { kind: 'derivation', title: 'The magnetic energy ledger', statement: 'Price the energies of the two spin states of one electron in a uniform field B directed along +z, and quote the split at 1 tesla.', steps: [
      { label: 'Spin projection', formula: 'S_z = m_s \\hbar', explanation: 'the only sharp component; m_s = ±1/2 by the postulate of section 1.' },
      { label: 'Moment projection', formula: '\\mu_z = -g_e \\mu_B m_s', explanation: 'the electron’s charge is negative, so its moment opposes its spin; g_e = 2.00231930436256.' },
      { label: 'Energy of a moment in a field', formula: 'U = -\\mu_z B', explanation: 'a moment aligned with the field sits lower; the field does work against the anti-aligned case.' },
      { label: 'Collect the ledger', formula: 'U = g_e \\mu_B m_s B', explanation: 'substituting the moment into the energy: linear in m_s, two equally spaced states, no higher-order terms in the uniform field.' },
      { label: 'Size the split at 1 tesla', formula: '\\Delta E = g_e \\mu_B B = 1.159019\\times 10^{-4}\\ \\text{eV}', explanation: 'g_e μ_B = 1.85695e-23 J per tesla; dividing by the charge converts to 1.159e-4 eV — quoted to three decimals from now on.' },
    ], result: 'The two spin states at 1 T sit $1.159\\times 10^{-4}\\ \\text{eV}$ apart: $U = \\pm\\tfrac{1}{2} g_e \\mu_B B$ for $m_s = \\pm\\tfrac{1}{2}$, with the $m_s = -1/2$ member the lower — its moment, not its spin, aligns with B.' },
    { kind: 'para', text: 'Read the ledger. The m_s = −1/2 entry sits half the split below the field-free level and the m_s = +1/2 entry half the split above it, so the pair straddles the origin symmetrically. The split itself — 1.159e-4 eV per tesla — is minuscule on the thermal scale: kT at room temperature is about one fortieth of an electron-volt, two orders of magnitude larger. Magnetic energies are honest but small, and that smallness has consequences the tables below make exact.' },
    { kind: 'example', title: 'Illustration: the Larmor arithmetic', steps: [
      'Sol. Split: the magneton, the field leg, then the frequency.',
      'The Bohr magneton in SI units: μ_B = 9.2740100783e-24 J/T. In energy-per-field units, divide by the electron charge: μ_B = 5.788382e-05 eV/T.',
      'One tesla through the g factor: dE = g_e μ_B B = 2.00231930436256 × 5.788382e-05 eV = 1.159019e-04 eV — quoted as 1.159e-4 eV.',
      'Divide by h, using h/e = 4.13566770e-15 eV·s: f = 1.159019e-04 / 4.13566770e-15 = 28.024951 GHz — the flip rate of one unpaired electron at one tesla.',
      'Read the result: every tesla of field buys 28.024951 GHz of resonance. EPR spectrometers are microwave instruments because this constant puts one-tesla electron flips squarely in the microwave band.',
    ], answer: 'μ_B = 5.788382e-05 eV/T; dE at 1 T = 1.159019e-04 eV; f = 28.024951 GHz per tesla — the EPR engineer’s constant.' },
    { kind: 'para', text: 'The frequency deserves its own sentence, because it is the clock hidden inside Figure F1’s cone. The tilted spin vector precesses about the field axis, and the precession frequency is $f = g_e \\mu_B B / h$ — 28.024951 GHz at one tesla, the value the Illustration just priced. Electron paramagnetic resonance lives on this line: an instrument sweeps the field until the flip energy matches its microwave photon, and the resonance pins the product $g_e \\mu_B B$. Trade field for frequency along the same line and the constant never changes.' },
    { kind: 'table', caption: 'The 1 T ledger: every magnetic number of this lesson at one tesla', head: ['quantity', 'value at 1 T'], rows: [
      ['|S| in units of ħ', '0.86602540'],
      ['S_z (the two projections)', '±0.5 ħ'],
      ['tilt of S from the field axis', '54.7356°'],
      ['μ_B', '9.2740100783e-24 J/T = 5.788382e-05 eV/T'],
      ['g_e', '2.00231930436256'],
      ['spin split g_e μ_B B', '1.159e-4 eV'],
      ['Larmor frequency g_e μ_B B / h', '28.024951 GHz'],
      ['population ratio N(upper)/N(lower) at 298.15 K', '0.995499'],
    ] },
    { kind: 'para', text: 'The last row of the table is the thermal honesty, and it closes the ledger. Boltzmann distributes the two spin states by $\\exp(-\\Delta E/kT)$: at 298.15 K and 1 T the ratio is 0.995499. The upper room holds almost as many electrons as the lower — an excess of only 0.004501, about half a percent. This is why resonance spectroscopy fights for every advantage: stronger fields stretch the split, cryogenic temperatures shrink kT, and both multiply the exponent that the half-percent rides on. Even ten tesla leaves the ratio above 0.95.' },
    { kind: 'callout', tone: 'warn', title: 'Which state is lower?', text: 'With E = g_e μ_B m_s B and B along +z, the m_s = −1/2 state is the lower one, at −g_e μ_B B/2 — because the electron’s magnetic moment, which points opposite its spin, is what aligns with the field. Textbooks differ in sign conventions; the physically quoted quantity is convention-free: the SPLIT g_e μ_B B = 1.159e-4 eV per tesla. Quote the split and you can never be caught on the wrong side of a sign.' },
    { kind: 'formula', name: 'Spin magnitude', latex: '|\\mathbf{S}| = \\sqrt{s(s+1)}\\,\\hbar', note: 'for s = 1/2: |S| = (√3/2)ħ = 0.86602540 ħ — bigger than the projection 0.5 ħ, hence the tilt.' },
    { kind: 'formula', name: 'Spin energy in a field', latex: 'E = g_e \\mu_B m_s B', note: 'the split between the m_s = ±1/2 pair is g_e μ_B B = 1.159e-4 eV per tesla.' },
    { kind: 'formula', name: 'Larmor frequency', latex: 'f = \\frac{g_e \\mu_B B}{h}', note: '28.024951 GHz per tesla — the EPR resonance clock of one unpaired electron.' },
    { kind: 'formula', name: 'Orbital Zeeman step', latex: '\\Delta E = \\mu_B B\\, m_l', note: 'spacing 5.788382e-05 eV per m_l step at 1 T — the triplet pricing of section 5.' },
    { kind: 'formula', name: 'Shell capacity with spin', latex: 'N = 2n^2', note: '2, 8, 18, 32 for n = 1, 2, 3, 4 — the n² orbitals of chapter 4, each doubled by spin.' },
    { kind: 'heading', text: 'The Zeeman Effect on the n=2 Level' },
    { kind: 'para', text: 'Apply the same field thinking to the orbital projections. In a uniform field each $m_l$ member of a level shifts by $\\Delta E = \\mu_B B\\, m_l$, so the members separate by $\\mu_B B$ per step — $5.788382\\times 10^{-5}$ eV at one tesla. The $n = 2$ level’s $l = 1$ sublevel carries three projections, $m_l = +1, 0, -1$, and the field pulls the level into exactly three components: the normal Zeeman triplet, named and counted.' },
    { kind: 'figure', caption: 'Figure F3 — the n = 2 Zeeman composite: the bare 2p level at 3.401423 eV above 1s splits into the orbital triplet m_l = +1, 0, −1 with spacing 5.788382e-5 eV per step at 1 T, and each member carries its own spin doublet of gap 1.159e-4 eV — both magnifications drawn honestly.', svg: qchemDFig3() },
    { kind: 'para', text: 'Figure F3 draws the composite, and its honesty is the teaching. The triplet spacing — tens of µeV against the 3.401423 eV the level energy carries — is stretched to be visible, and the spin gap on each member is stretched much further still. The real ladder is an eV skeleton with µeV furniture; the diagram labels which magnification is which so the picture never lies about its own scale.' },
    { kind: 'para', text: 'Why does each triplet member carry a doublet? Because the ledger of section 4 rides on every state: the spin projections $m_s = \\pm 1/2$ split each $m_l$ member by the full spin gap of 1.159e-4 eV, independent of the orbital projection. The honest hydrogen picture under a field is therefore a triplet of doublets — nine states where the bare ladder drew three — and a high-resolution instrument begins to resolve exactly that.' },
    { kind: 'para', text: 'The emission lines follow selection rules learned in lesson 4.2: $\\Delta l = \\pm 1$ and $\\Delta m_l = 0, \\pm 1$. Transitions from the triplet down to the 1s ground level are therefore priced at three frequencies — one per allowed $\\Delta m_l$ — spaced equally by $\\mu_B B$. The three-line pattern is the classic spectroscopic fingerprint of a field, and the per-line spacing is the same 5.788382e-05 eV per tesla the level diagram carries.' },
    { kind: 'para', text: 'Exam-style pricing questions live at exactly this altitude: give a field, ask for the triplet count and the per-step spacing. The count comes from $2l + 1$, the spacing from $\\mu_B B$ — and the spin doubling on each member comes from the ledger. Keep the three magnitudes separate in your head (orbital step, spin split, level energy) and no Zeeman question can ambush you.' },
    { kind: 'equation', latex: '\\Delta E = \\mu_B B\\, m_l, \\qquad m_l = +1,\\, 0,\\, -1', note: 'the normal Zeeman triplet of the 2p sublevel at B = 1 T: spacing 5.788382e-05 eV, each member further split by the spin ledger of section 4.' },
    { kind: 'heading', text: 'The Fine Structure' },
    { kind: 'para', text: 'Now switch the external field off. Even at zero field the 2p level is not the single rung the Coulomb ladder drew. Dirac’s relativistic electron carries two corrections of the same small size: the kinetic-energy shift that relativity charges for speed, and the spin-orbit coupling — the spin moment riding, in the electron’s frame, through the electric field of its own orbital motion. The second correction exists only because the electron spins; both scale as the square of the fine-structure constant relative to the bare energy.' },
    { kind: 'derivation', title: 'The alpha-squared census of 2p', statement: 'Price the Dirac fine-structure shifts of the bare 2p level and the doublet they leave behind.', steps: [
      { label: 'The bare ladder', formula: 'E_2 = \\tfrac{1}{4}(13.605693\\ \\text{eV}) = 3.401423\\ \\text{eV}', explanation: 'the Coulomb ladder of lesson 4.2: the bare 2p rung sits one quarter of the ground-state energy above it.' },
      { label: 'The dressing scale', formula: '\\alpha^2 = (7.2973525693\\times 10^{-3})^2 = 5.325135\\times 10^{-5}', explanation: 'the fine-structure constant squared — the relative size of every Dirac correction on the ladder.' },
      { label: 'The census weights', formula: 'c_j = \\frac{2}{j + 1/2} - \\frac{3}{4}', explanation: 'Dirac’s coefficient at n = 2: j = 1/2 gives 5/4, j = 3/2 gives 1/4. Both members share the scale; they differ in the weight.' },
      { label: 'Shift of j = 1/2', formula: '\\Delta E_{1/2} = -\\frac{E_2 \\alpha^2}{4}\\cdot\\frac{5}{4} = -56.603\\ \\mu\\text{eV}', explanation: 'the heavier weight gives the deeper shift; the minus sign places the member below the bare rung.' },
      { label: 'Shift of j = 3/2', formula: '\\Delta E_{3/2} = -\\frac{E_2 \\alpha^2}{4}\\cdot\\frac{1}{4} = -11.321\\ \\mu\\text{eV}', explanation: 'the lighter weight, the shallower shift — the second member of the doublet.' },
      { label: 'The doublet gap', formula: '\\Delta E_{1/2} - \\Delta E_{3/2} = 45.283\\ \\mu\\text{eV}', explanation: 'divide by h/e = 4.13566770e-15 eV·s to speak spectroscopy: 10.949 GHz.' },
    ], result: 'The 2p level is a doublet: $-56.603$ and $-11.321\\ \\mu\\text{eV}$ below the bare ladder, $45.283\\ \\mu\\text{eV} = 10.949\\ \\text{GHz}$ apart — measured: 10.97 GHz.' },
    { kind: 'para', text: 'The honesty clause comes next, and it is the best part of the story. Dirac’s census lands at 10.949 GHz; the measured doublet is 10.97 GHz. The gap between those numbers is real physics, not error: it is the Lamb shift, the quantum-electrodynamic correction that lifts the 2s level and nudges 2p, living outside the α² census of this derivation. Flag it, respect it, and do not try to price it with the tools of this lesson — that is a story quantum electrodynamics tells.' },
    { kind: 'figure', caption: 'Figure F4 — the 2p fine-structure doublet: the j = 1/2 member at −56.603 µeV and the j = 3/2 member at −11.321 µeV under the bare 2p line, the 45.283 µeV gap between them equal to 10.949 GHz, the measured 10.97 GHz marked beside it.', svg: qchemDFig4() },
    { kind: 'para', text: 'Figure F4 prices the census on a micro-electron-volt scale: two levels hanging below the dashed bare rung, the deeper one the j = 1/2 member, the bracket between them carrying both currencies — 45.283 µeV and 10.949 GHz — with the measured 10.97 GHz sitting a whisker away. The figure is drawn in µeV against a bare ladder counted in eV, and the caption keeps the two scales honest.' },
    { kind: 'callout', tone: 'insight', title: 'The spin’s first spectroscopic fingerprint', text: 'Nothing in the Coulomb ladder doubles the 2p level: the orbital solutions of chapter 4 know nothing of j. Only the spin-orbit term — which exists because the electron spins — pulls one member down 56.603 µeV and the other 11.321 µeV. The fine-structure doublet is the spin’s first fingerprint inside hydrogen’s own spectrum: no beams, no magnets, just the electron confessing in line positions. Section 3 gave the verdict by deflection; this section gives it by spectroscopy.' },
    { kind: 'para', text: 'One nuance deserves its sentence. In Dirac’s exact ladder the j = 1/2 members of n = 2 — the 2s and the 2p — share their shift exactly, a degeneracy the Lamb shift famously breaks. This lesson keeps to the 2p doublet and its two weights, which is the part the α² census prices cleanly. The degeneracy, the Lamb shift and the QED ledger are flagged honestly and left for a course with more machinery.' },
    { kind: 'heading', text: 'The Census Doubled and the Pauli Preview' },
    { kind: 'para', text: 'Assemble the census. Every orbital — every $(n, l, m_l)$ triple the chapter counted in lesson 4.3 — now holds two addresses, $m_s = \\pm 1/2$. A shell with principal number $n$ offers $n^2$ orbitals, so the shell offers $2n^2$ states: 2, 8, 18, 32 for $n = 1, 2, 3, 4$. The $n = 3$ shell holds 18 electrons — nine orbitals, two spin states each — and the pattern is the doubling this lesson priced, written as capacity.' },
    { kind: 'para', text: 'The census is a ceiling, not a wish, and the rule that makes it a ceiling is previewed here and built in chapter 5: no two electrons in an atom may share all four quantum numbers $(n, l, m_l, m_s)$. Wolfgang Pauli’s exclusion principle needs the fourth number to say — and this lesson supplied the fourth number. Every aufbau ordering, every configuration, every block of the periodic table is the 2n² census enforced by Pauli’s rule; the two lines of the GATE syllabus belong together for exactly this reason.' },
    { kind: 'callout', tone: 'exam', title: 'Priced here, verbatim', text: 'GATE CY 2026, Section-1 ‘Structure’, lists in one breath: ‘Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.’ This lesson priced the first half of that breath — the spin postulate, the two-spot verdict, the ledger and the doubled census — and hands the second half to chapter 5. CSIR-NET chemical sciences lists ‘orbital and spin angular momenta’ — sections 2 and 4. NEET-UG, JEE Main and CUET atomic-structure questions ask the census 2n² and the two-spot verdict as one-liners. Exam-style: know 0.86602540 ħ, 54.7356°, 28.024951 GHz per tesla and 2, 8, 18, 32 cold.' },
    { kind: 'para', text: 'One thread, followed end to end, is the whole lesson. The Stern-Gerlach verdict said two; the postulate said $s = 1/2$ with two projections; the algebra said $0.86602540\\,\\hbar$ tilted at $54.7356°$; the ledger said 1.159e-4 eV per tesla and $28.024951$ GHz; the field tripled the 2p level in $5.788382\\times 10^{-5}$ eV steps and doubled every member; the Dirac census doubled the 2p level again, by $45.283\\ \\mu\\text{eV} = 10.949$ GHz; and the census closed at $2, 8, 18, 32$ with Pauli holding the door. The electron does more than orbit — and every chemistry that follows leans on the difference.' },
    { kind: 'example', title: 'Illustration: the spin-doubling census', steps: [
      'Sol. Split: the orbital census, the doubling, the ladder, the shell.',
      'The orbital census: a shell of principal number n offers n² orbitals — 1, 4, 9, 16 for n = 1, 2, 3, 4, the count lesson 4.3 drew.',
      'The doubling: two m_s values ride every orbital, so the state census is 2n².',
      'The ladder: 2 × 1 = 2; 2 × 4 = 8; 2 × 9 = 18; 2 × 16 = 32 — the shells fill 2, 8, 18, 32.',
      'The shell: n = 3 carries 9 orbitals × 2 = 18 electrons — the census chapter 5 turns into capacity through Pauli’s rule.',
    ], answer: '2n² = 2, 8, 18, 32 for n = 1, 2, 3, 4; the n = 3 shell holds 18 electrons.' },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'The magnitude |S| of the electron’s spin angular momentum is:',
        options: ['(√3/2)ħ = 0.86602540 ħ', 'ħ/2', 'ħ', '√2 ħ', '2 ħ'],
        answer: 0,
        explain: 'The ladder rule |S| = √(s(s+1))ħ with s = 1/2 gives √(3/4)ħ = (√3/2)ħ = 0.86602540 ħ. ħ/2 is only the projection S_z; the magnitude exceeds the projection — that mismatch is what forces the permanent tilt of 54.7356°.' },
      { q: 'The angle between the spin vector S and the field axis, for either projection, is:',
        options: ['0° — the spin aligns with the field', '45°', '54.7356°', '90°', 'it depends on the field strength'],
        answer: 2,
        explain: 'cos θ = S_z/|S| = 0.5/0.86602540 = 0.57735 = 1/√3, so θ = 54.7356° for both members. Field strength changes the precession rate and the energy split, never the geometry: the tilt is compulsory arithmetic, and the same angle reappears as the d_z² cone angle in lesson 4.6.' },
      { q: 'The Stern-Gerlach beam of silver atoms splits into exactly two spots because:',
        options: ['the single 5s electron carries an intrinsic spin moment with m_s = ±1/2', 'the orbital angular momentum l = 1 splits into three projections', 'the field gradient polarizes the nuclear moments of the Ag atoms', 'thermal collisions split the beam statistically in two', 'the beam carries two isotopes bent differently'],
        answer: 0,
        explain: 'Silver’s outer electron is 5s¹: l = 0 means no orbital moment and no orbital splitting, so an orbital story predicts one spot. Thermal or isotope effects would smear or multiply the beam, not double it cleanly. Two spots = two spin projections = the spin postulate’s cleanest evidence.' },
      { q: 'At B = 1 T, the spacing between adjacent m_l components of the 2p level — the orbital Zeeman step — is:',
        options: ['1.159e-4 eV, the spin split', '5.788382e-05 eV, one μ_B B', '2.894e-05 eV, half a μ_B B', '3.401423 eV, the bare level energy', 'zero — the level does not split'],
        answer: 1,
        explain: 'The orbital step is ΔE = μ_B B = 5.788382e-05 eV per tesla. The 1.159e-4 eV figure is the SPIN split g_e μ_B B — about 0.1 percent more than twice the orbital step, because g_e = 2.00231930436256 exceeds 2 by that whisker. The bare energy sets the ladder’s altitude, not its spacing.' },
      { q: 'With spin counted, the capacity of the shell with principal number n is:',
        options: ['n²', '2n', 'n(2l + 1)', '2(2l + 1)', '2n²'],
        answer: 4,
        explain: 'The shell offers n² orbitals (lesson 4.3) and spin doubles every orbital, giving 2n² states: 2, 8, 18, 32 for n = 1 to 4. The other forms count orbitals or single-subshell states but miss the doubling that the fourth quantum number supplies.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the spin postulate for the electron and compute |S| in units of ħ. Check the result against the projection S_z = ±0.5 ħ and say what the mismatch forces.', solution: [
          'Sol. Split: the postulate, the ladder rule, the comparison.',
          'The postulate: s = 1/2 with m_s = ±1/2 — a fourth quantum number that no orbital solution mints.',
          'The ladder rule applies verbatim with s in place of l: |S| = √(s(s+1)) ħ = √(3/4) ħ = (√3/2) ħ = 0.8660254 ħ.',
          'Compare: the projection is only S_z = ±0.5 ħ — the magnitude exceeds it by a wide margin, so no spin ever stands along the axis.',
          'The mismatch forces the tilt: cos θ = 0.5/0.86602540 = 0.57735, which the next exercise turns into the angle.',
        ], answer: 's = 1/2, m_s = ±1/2; |S| = √(s(s+1)) ħ = 0.8660254 ħ versus S_z = ±0.5 ħ — the projection gap forces the permanent tilt.' },
        { q: 'From |S| = 0.86602540 ħ and S_z = ±0.5 ħ, compute the angle the spin vector makes with the field axis, and name where else in this chapter the same angle appears.', solution: [
          'Sol. Split: the cosine, the angle, the echo.',
          'The cosine: cos θ = S_z/|S| = 0.5/0.86602540 = 0.57735 — exactly 1/√3.',
          'The angle: θ = arccos(0.57735) = 54.7356° — the same for both projections, since flipping the sign of S_z changes the side of the axis, not the size of the tilt.',
          'The echo: lesson 4.6 opens the d_z² nodal cones at the same 54.7356° — arccos(1/√3) is one number wearing two coats: the spin tilt here, the cone geometry there.',
        ], answer: 'θ = 54.7356°, with cos θ = 1/√3 — the same magic angle that opens the d_z² cones of lesson 4.6.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Convert the Bohr magneton from SI to energy-per-field units — μ_B = 9.2740100783e-24 J/T in eV/T — then price the spin split that one tesla charges through the g factor.', solution: [
          'Sol. Split: the conversion, then the g-factor leg.',
          'One electron-volt is 1.602176634e-19 J: divide the magneton by the charge to speak energy per field.',
          'μ_B = 9.2740100783e-24 / 1.602176634e-19 = 5.788382e-05 eV/T.',
          'The g-factor leg at 1 T: g_e μ_B = 2.00231930436256 × 5.788382e-05 = 1.159019e-04 eV — the full spin split.',
          'Note the whisker: because g_e exceeds 2 by 0.00231930436256, the spin split edges out the orbital step 5.788382e-05 eV by just over twice itself.',
        ], answer: 'μ_B = 5.788382e-05 eV/T; one tesla through g_e = 2.00231930436256 prices the spin split at 1.159019e-04 eV — quoted 1.159e-4 eV.' },
        { q: 'Compute the energy separation of the two spin states of a free electron at B = 1 T, quote it as the ledger asks, and say which state sits lower.', solution: [
          'Sol. Split: the ledger, the joules, the electron-volts, the ordering.',
          'The ledger: E = g_e μ_B m_s B with m_s = ±1/2 — two entries half the split above and below the field-free level.',
          'In joules: ΔE = g_e μ_B B = 2.00231930436256 × 9.2740100783e-24 J/T × 1 T = 1.85695e-23 J.',
          'In electron-volts: divide by 1.602176634e-19 → ΔE = 1.159019e-04 eV, quoted 1.159e-4 eV.',
          'The ordering: the m_s = −1/2 state sits lower, because the electron’s moment — which points opposite its spin — is what aligns with the field.',
        ], answer: 'ΔE = 1.159e-4 eV at 1 T (1.85695e-23 J); the m_s = −1/2 state is the lower one.' },
        { q: 'The 2p sublevel sits in a 1 T field. Compute the orbital Zeeman step, list the three components with their shifts, and name the pattern — then say what rides on each component.', solution: [
          'Sol. Split: the step, the components, the name, the riders.',
          'The step: ΔE = μ_B B per m_l — 5.788382e-05 eV at 1 T.',
          'The components: m_l = +1 shifts up 5.788382e-05 eV; m_l = 0 stays put; m_l = −1 shifts down 5.788382e-05 eV.',
          'The name: the normal Zeeman triplet — three equally spaced components from the 2l + 1 = 3 orbital projections.',
          'The riders: each member carries its own spin doublet of gap 1.159e-4 eV — the honest composite of Figure F3, a triplet of doublets.',
        ], answer: 'step = 5.788382e-05 eV per m_l at 1 T; components at +step, 0, −step; the normal Zeeman triplet, every member spin-doubled.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Larmor arithmetic (solution figure attached): from μ_B in J/T to the flip frequency of one unpaired electron at B = 1 T. Show every conversion, and name the instrument class that lives on this constant.', figures: [{ caption: 'The Larmor arithmetic strip: μ_B = 9.2740100783e-24 J/T = 5.788382e-05 eV/T, through g_e and one tesla to dE = 1.159e-4 eV, divided by h to f = 28.024951 GHz — the EPR engineer’s constant.', svg: qchemDSol1() }], solution: [
          'Sol. Split: the unit conversion, the field leg, the frequency, the instrument.',
          'μ_B = 9.2740100783e-24 J/T; divide by the electron charge to speak energy: μ_B = 5.788382e-05 eV/T.',
          'The field leg: ΔE = g_e μ_B B = 2.00231930436256 × 5.788382e-05 eV × 1 T = 1.159019e-04 eV.',
          'The frequency: f = ΔE/h with h/e = 4.13566770e-15 eV·s — f = 1.159019e-04 / 4.13566770e-15 = 28.024951 GHz, as the solution figure’s strip runs start to finish.',
          'The instrument: EPR — electron paramagnetic resonance — sweeps the field until the flip energy matches its microwave photon; the constant 28.024951 GHz per tesla is why the plumbing is microwave.',
        ], answer: 'f = g_e μ_B B / h = 28.024951 GHz at 1 T — the EPR resonance clock, microwave-native.' },
        { q: 'The fine-structure census: quote the bare 2p energy, compute α², then price the two Dirac shifts and the doublet gap in both µeV and GHz — and confront the measured value honestly.', solution: [
          'Sol. Split: the bare rung, the dressing scale, the two weights, the gap, the honesty.',
          'The bare rung: E₂ = 13.605693 / 4 = 3.401423 eV above the ground state.',
          'The dressing scale: α = 7.2973525693e-3, so α² = 5.325135e-5 — the fine-structure fraction of the bare energy.',
          'The two weights at n = 2: Dirac’s coefficient 2/(j + 1/2) − 3/4 gives 5/4 for j = 1/2 and 1/4 for j = 3/2.',
          'The shifts: ΔE(j = 1/2) = −(3.401423 × 5.325135e-5 / 4) × 5/4 = −56.603 µeV; ΔE(j = 3/2) = −11.321 µeV.',
          'The gap: 45.283 µeV, and dividing by h/e = 4.13566770e-15 eV·s makes it 10.949 GHz — measured: 10.97 GHz; the whisker is the Lamb shift, outside this census.',
        ], answer: 'bare 3.401423 eV; α² = 5.325135e-5; shifts −56.603 and −11.321 µeV; doublet 45.283 µeV = 10.949 GHz against a measured 10.97 GHz.' },
        { q: 'The spin-doubling census (solution figure attached): build 2n² for n = 1 through 4 from the orbital census, and state how many electrons the n = 3 shell holds.', figures: [{ caption: 'The 2n² census ladder: the shells n = 1 to 4 carrying 2, 8, 18 and 32 states — n² orbitals each doubled by spin — with the n = 3 rung highlighted at 18 electrons.', svg: qchemDSol3() }], solution: [
          'Sol. Split: the orbital census, the doubling, the ladder, the shell.',
          'The orbital census: n² orbitals per shell — 1, 4, 9, 16 for n = 1, 2, 3, 4, the count lesson 4.3 drew.',
          'The doubling: two m_s values ride every orbital, so the state census is 2n².',
          'The ladder: 2, 8, 18, 32 — the solution figure draws it rung by rung with the orbital arithmetic labelled.',
          'The shell: n = 3 carries 9 orbitals × 2 = 18 electrons — the number Pauli’s rule will enforce as capacity in chapter 5.',
        ], answer: '2n² = 2, 8, 18, 32; the n = 3 shell holds 18 electrons (9 orbitals × 2 spin states).' },
      ] },
      { level: 'L4', questions: [
        { q: 'The Boltzmann honesty (solution figure attached): compute the population ratio N(upper)/N(lower) for the two spin states at 298.15 K and B = 1 T, quantify the excess, and state what spectroscopy does about it.', figures: [{ caption: 'The Boltzmann near-equality bars: the lower state normalized to 1.000000, the upper at 0.995499 — the excess 0.004501, about 0.45 percent, marked between the two nearly equal rooms.', svg: qchemDSol2() }], solution: [
          'Sol. Split: the split, the yardstick, the ratio, the fight.',
          'The split at 1 T: ΔE = g_e μ_B B = 1.159019e-04 eV — the ledger’s price for flipping one electron.',
          'The yardstick: kT at 298.15 K is about 1/40 of an electron-volt — two orders of magnitude larger than the split.',
          'Boltzmann: N(upper)/N(lower) = exp(−ΔE/kT) ≈ 0.995499 at 298.15 K and 1 T.',
          'The excess: 1 − 0.995499 = 0.004501 — about 0.45 percent, the near-equality the solution figure’s bars show.',
          'The fight: raise the field (the split grows linearly) and drop the temperature (kT shrinks) — both amplify the exponent the half-percent rides on.',
        ], answer: 'N(upper)/N(lower) = 0.995499 at 298.15 K, 1 T — an excess of 0.004501; EPR answers with high fields and cryogenic temperatures.' },
        { q: 'The Stern-Gerlach counting essay: set up the experiment, state what the orbital story and the classical story each promise, give the verdict, and read it as the spin postulate written backwards.', solution: [
          'Sol. Split: the setup, the two promises, the verdict, the reading.',
          'The setup: a beam of neutral silver atoms — outer electron 5s¹ — through an inhomogeneous field; the gradient turns moment projections into forces and sorts the beam on a glass plate.',
          'The orbital promise: l = 0 means no orbital moment, so ONE undeflected spot — the ghost prediction Figure F2 crosses out.',
          'The classical promise: continuously many moment orientations smear into one broad band, not two sharp lines.',
          'The verdict: exactly two spots, sharp, with nothing between — a census neither rival story can produce.',
          'The reading: the moment belongs to the electron itself and takes exactly two projections, m_s = ±1/2 — the spin postulate, inferred from the glass.',
        ], answer: 'Two spots from an l = 0 atom: orbital stories predict one spot, classical stories a smear — the verdict is an intrinsic, two-valued moment, the spin postulate’s evidence.' },
        { q: 'Exam-style Zeeman pricing: a 2p sublevel sits in a 1 T field. Price the three orbital components, state the selection rules for emission down to 1s, and count the lines the triplet can emit.', solution: [
          'Sol. Split: the components, the rules, the count.',
          'The components: m_l = +1, 0, −1 at shifts +5.788382e-05 eV, 0 and −5.788382e-05 eV — spacing μ_B B per step at 1 T.',
          'The rules: Δl = ±1 (2p → 1s qualifies) and Δm_l = 0, ±1 — the chapter 4 selection arithmetic.',
          'The count: three allowed m-changes → three emission lines at three frequencies, equally spaced by μ_B B.',
          'The resolution note: each line is itself a close spin pair with gap 1.159e-4 eV — the fine structure waiting behind the triplet.',
        ], answer: 'shifts +5.788382e-05, 0, −5.788382e-05 eV; rules Δl = ±1, Δm_l = 0, ±1; three equally spaced lines, each spin-doubled.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The EPR instrument essay: why does the Larmor constant make EPR a microwave technique, and how do the near-equal room-temperature populations shape the instrument’s design? Quote every number at its engine-pinned value.', solution: [
          'Sol. Split: the constant, the band, the populations, the design.',
          'The constant: f = g_e μ_B B / h = 28.024951 GHz per tesla — one tesla of field trades for 28.024951 billion flips per second.',
          'The band: that frequency is microwave, so an EPR spectrometer is cavities, waveguides and swept-field electromagnets — not optics.',
          'The populations: N(upper)/N(lower) = 0.995499 at 298.15 K and 1 T — absorption is weak because the two rooms are nearly equally full.',
          'The design: sweep B until the resonance condition g_e μ_B B = h·f is met, and push the ratio away from 0.995499 with larger fields and colder samples — every improvement multiplies the small exponent ΔE/kT.',
        ], answer: '28.024951 GHz per tesla puts the resonance in the microwave band; the 0.995499 near-equality forces high fields and cryogenics to sharpen the absorption.' },
        { q: 'The fine-structure honesty essay: name the two Dirac corrections, state the α² scaling, price the predicted doublet, quote the measured value, and say what closes the residual — and why this lesson leaves it unpriced.', solution: [
          'Sol. Split: the corrections, the scale, the census, the residual.',
          'The corrections: the relativistic kinetic shift and the spin-orbit coupling — the second exists only because the electron spins.',
          'The scale: both ride α² = 5.325135e-5 of the bare energy; the bare 2p rung is E₂ = 3.401423 eV.',
          'The census: the weights 5/4 and 1/4 give shifts −56.603 and −11.321 µeV — a doublet of 45.283 µeV = 10.949 GHz.',
          'The measured value: 10.97 GHz — Dirac lands close and slightly short.',
          'The residual: the Lamb shift, a quantum-electrodynamic correction outside the α² census — flagged honestly here, priced only with QED machinery.',
        ], answer: 'relativistic + spin-orbit terms at α² of the bare 3.401423 eV; doublet −56.603/−11.321 µeV, 45.283 µeV = 10.949 GHz vs measured 10.97 GHz — the Lamb residue closes the rest.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full spin ledger essay: assemble the entire lesson in one chain — postulate, algebra, verdict, ledger, triplet, doublet, census — quoting every pinned number at its pinned rounding.', solution: [
          'Sol. Split: the seven stations, in order.',
          'Postulate: s = 1/2 with m_s = ±1/2 — a fourth quantum number nothing orbital mints.',
          'Algebra: |S| = 0.86602540 ħ, S_z = ±0.5 ħ, tilt 54.7356° with cos θ = 0.57735 = 1/√3 — the angle that returns as the d_z² cone angle of lesson 4.6.',
          'Verdict: the Ag beam (5s¹, l = 0) lands as two sharp spots — the moment is not orbital.',
          'Ledger: E = g_e μ_B m_s B; split 1.159e-4 eV per tesla; Larmor clock 28.024951 GHz per tesla; Boltzmann ratio 0.995499 at 298.15 K.',
          'Triplet: the 2p level splits in 5.788382e-05 eV steps at 1 T — the normal Zeeman triplet, each member spin-doubled.',
          'Doublet: Dirac’s α² census (α² = 5.325135e-5 on the bare 3.401423 eV) shifts −56.603 and −11.321 µeV — 45.283 µeV = 10.949 GHz against a measured 10.97 GHz.',
          'Census: 2n² = 2, 8, 18, 32; the n = 3 shell holds 18 electrons; Pauli’s rule in chapter 5 turns the census into capacity.',
        ], answer: 'postulate → |S| = 0.86602540 ħ at 54.7356° → two-spot verdict → 1.159e-4 eV and 28.024951 GHz per tesla → 5.788382e-05 eV triplet steps → −56.603/−11.321 µeV doublet (45.283 µeV = 10.949 GHz vs 10.97) → census 2, 8, 18, 32.' },
        { q: 'The Pauli preview essay: state the exclusion principle with all four quantum numbers, show that the 2n² census is its shadow, and explain why chapter 5’s aufbau opens on the fourth number this lesson supplied.', solution: [
          'Sol. Split: the rule, the shadow, the architecture, the handoff.',
          'The rule: no two electrons in an atom may share all four quantum numbers (n, l, m_l, m_s) — Pauli exclusion, quoted by GATE CY 2026 in the same breath as electron spin.',
          'The shadow: n² orbital addresses (lesson 4.3) times two spin projections (this lesson) gives 2n² states per shell — 2, 8, 18, 32 — but only the rule makes those states exclusive, turning a census into a capacity.',
          'The architecture: with exclusivity granted, each orbital holds exactly two electrons of opposite spin; subshells 1, 3, 5, 7 orbitals wide fill in sequence — configurations, blocks, the periodic table’s shape.',
          'The handoff: chapter 5 builds the aufbau on the fourth number this lesson supplied — spin doubles the world; Pauli decides who may live in it.',
        ], answer: 'no two electrons share all of (n, l, m_l, m_s); the 2n² census (2, 8, 18, 32) is the rule’s shadow; chapter 5’s aufbau is this census enforced.' },
      ] },
    ] },
  ],
}
