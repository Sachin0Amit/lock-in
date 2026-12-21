import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat M — lesson 3.4 "The Tunnelling Craft"
 * Quantum Chemistry ch.3 'The Schrodinger Craft and the Model Systems'
 * (EXAM-GAP LANE RUN 40, rotation slot 10). Prereqs: lesson 3.1
 * 'qchem-the-box-solved' (the infinite box) and chapter 2's
 * 'qchem-postulates-read'. The GATE CY 2026 syllabus prices this line
 * verbatim — 'infinite and finite square wells; concept of tunnelling' —
 * and this lesson is the chapter's barrier-craft seat: the finite well,
 * the evanescent exponential, the transmission coefficient, the Gamow
 * exponent, alpha decay, ammonia inversion and the STM.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch03-wip/pin_check_qchem3.py (GREEN 266/266 across
 * the six seats; the seat-M register lives in its SEAT 4 block) and is
 * recomputed by the engine docs/research/qchem-ch03-wip/v-qchem304.ts.
 * Official ground that fires the register: the GATE CY 2026 syllabus
 * 'Structure' lines (re-verified verbatim), the CSIR-NET chemical-sciences
 * syllabus, NIST CODATA-2018 constants, the LibreTexts/Rioux ammonia
 * register, and the CERN Ra-226 chain register. LAW: ENGINE WINS OVER
 * PROSE — no number outside the register. STUDY-NEVER-REPRODUCE absolute:
 * every figure, Illustration, quiz item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton -> figures -> prose -> quiz -> exercises,
 * engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat M palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const cM = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, axes
  green: '#16a34a', // green — structure strokes, quantum side
  teal: '#0d9488', // teal — secondary accents, tails
  amber: '#d97706', // amber — connectors, ticks, markers
  orange: '#ea580c', // orange — highlights, key values
  red: '#dc2626', // red — refusal, the classical path, barriers
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — barrier fills, glow
  mint: '#5eead4', // mint — transmitted-wave fills
  white: '#ffffff',
}
const fM = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rM = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemM SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemMTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cM.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cM.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rM(x)}" y="${rM(y)}" font-family="${fM}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemMLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cM.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rM(x1)}" y1="${rM(y1)}" x2="${rM(x2)}" y2="${rM(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemMDot = (x: number, y: number, color = cM.ink, r = 3.5): string =>
  `<circle cx="${rM(x)}" cy="${rM(y)}" r="${r}" fill="${color}"/>`

const qchemMRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rM(x)}" y="${rM(y)}" width="${rM(w)}" height="${rM(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemMArrow = (x1: number, y1: number, x2: number, y2: number, color = cM.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemMLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rM(x2)},${rM(y2)} ${rM(bx + px * 4.5)},${rM(by + py * 4.5)} ${rM(bx - px * 4.5)},${rM(by - py * 4.5)}" fill="${color}"/>`
}

const qchemMPoly = (pts: [number, number][], color = cM.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${rM(p[0])},${rM(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemMSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemMPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${cM.amberPanel}" stroke="${cM.ink}" stroke-width="1.5"/>` + qchemMTxt(cx, y + size + 4, s, size, cM.ink, 'middle', '700')
}

/* the pinned physics for seat M's figures (mirrors the engine ledger) */
const KAPPA_4EV = 1.0244e10 // m^-1, the 4 eV work-function register
const DELTA_4EV_A = 0.976 // Å, 1/kappa
const T_PER_A = 0.1286 // transmission per extra 1 Å
const KAPPA_1EV_NM = 5.122 // nm^-1, the 1 eV below 2 eV register

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the rectangular barrier with evanescent tails, 0.976 A marked */
const qchemMFig1 = (): string => {
  const p: string[] = []
  const xL = 150, xR = 430, yBase = 300, yTop = 110 // barrier geometry
  // region fills: allowed | barrier | allowed
  p.push(qchemMRect(40, 96, xL - 40, yBase - 96, cM.white, cM.mid, 1.2))
  p.push(qchemMRect(xL, 96, xR - xL, yBase - 96, cM.gold, cM.red, 2))
  p.push(qchemMRect(xR, 96, 240, yBase - 96, cM.white, cM.mid, 1.2))
  // axes
  p.push(qchemMArrow(40, yBase, 660, yBase, cM.ink, 2))
  p.push(qchemMArrow(40, yBase, 40, 60, cM.ink, 2))
  p.push(qchemMTxt(652, yBase + 16, 'x', 12, cM.ink, 'middle'))
  p.push(qchemMTxt(52, 66, 'V(x), E', 12, cM.ink, 'middle'))
  // barrier height labels
  p.push(qchemMTxt((xL + xR) / 2, 90, 'V₀ — the barrier', 12.5, cM.red, 'middle', '700'))
  p.push(qchemMTxt((xL + xR) / 2, 108, 'width a', 11, cM.red, 'middle'))
  // energy line of the incoming electron
  const yE = 232
  p.push(qchemMLine(40, yE, 650, yE, cM.teal, 2.2, '8 5'))
  p.push(qchemMTxt(90, yE + 16, 'E of the electron', 11.5, cM.teal, 'start', '700'))
  // evanescent tails drawn directly: from the E line up into each barrier edge
  const tailL: [number, number][] = []
  for (let i = 0; i <= 55; i++) {
    const x = xL - i * 2.2
    const t = Math.exp(-i * 0.16)
    tailL.push([x, 118 + (yE - 118) * t])
  }
  const tailR: [number, number][] = []
  for (let i = 0; i <= 55; i++) {
    const x = xR + i * 2.2
    const t = Math.exp(-i * 0.16)
    tailR.push([x, 118 + (yE - 118) * t])
  }
  p.push(qchemMPoly(tailL, cM.orange, 2.6))
  p.push(qchemMPoly(tailR, cM.orange, 2.6))
  p.push(qchemMDot(xL, 118, cM.orange, 3.5), qchemMDot(xR, 118, cM.orange, 3.5))
  p.push(qchemMTxt(xL - 12, 106, 'evanescent tail', 11, cM.orange, 'end', '700'))
  p.push(qchemMTxt(xR + 12, 106, 'evanescent tail', 11, cM.orange, 'start', '700'))
  // decay-length callout on the right tail
  p.push(qchemMLine(xR + 2.2 * 44.4, 118 + (yE - 118) * Math.exp(-44.4 * 0.16), xR + 2.2 * 44.4, yE, cM.mid, 1.4, '4 3'))
  p.push(qchemMTxt(xR + 106, 170, 'falls 1/e per 0.976 Å', 11, cM.orange, 'start', '700'))
  p.push(qchemMTxt(668, 186, '(κ = 1.0244e10 m⁻¹) — extinct within a few Å', 10.5, cM.mid, 'end'))
  // incident / reflected / transmitted arrows
  p.push(qchemMArrow(52, yE + 26, 140, yE + 26, cM.teal, 2.4))
  p.push(qchemMTxt(88, yE + 44, 'incident ψ — oscillating', 10.5, cM.teal, 'middle'))
  p.push(qchemMArrow(140, yE + 58, 62, yE + 58, cM.amber, 2.2))
  p.push(qchemMTxt(104, yE + 76, 'reflected', 10.5, cM.amber, 'middle'))
  p.push(qchemMArrow(436, yE + 26, 620, yE + 26, cM.green, 2.4))
  p.push(qchemMTxt(528, yE + 44, 'transmitted — smaller but alive', 10.5, cM.green, 'middle'))
  // width bracket
  p.push(qchemMLine(xL, 316, xR, 316, cM.ink, 1.6))
  p.push(qchemMLine(xL, 310, xL, 322, cM.ink, 1.6), qchemMLine(xR, 310, xR, 322, cM.ink, 1.6))
  p.push(qchemMTxt((xL + xR) / 2, 334, 'a — the forbidden stretch', 11.5, cM.ink, 'middle', '700'))
  p.push(qchemMPill(345, 366, 'classical law: V above E means never — quantum law: exp(−2κa) means maybe', 12))
  return qchemMSvg(680, 392, 'The rectangular barrier with evanescent tails: a barrier of height V0 and width a standing above the electron energy E, an exponential tail leaking into the forbidden region on each side and falling to 1/e of its edge value in 0.976 Å for the 4 eV work-function register with kappa 1.0244e10 per metre, incident and reflected waves on the left and a weakened transmitted wave on the right.', p)
}

/* Fig 2 — the Coulomb barrier of alpha decay: 34.20 MeV top vs the 4.784 MeV alpha */
const qchemMFig2 = (): string => {
  const p: string[] = []
  const x0 = 66, xEnd = 640, yBase = 296, yTopPx = 84, Vmax = 40 // V scale 0..40 MeV
  const rToX = (r: number): number => x0 + (r / 70) * (xEnd - x0)
  const vToY = (V: number): number => yBase - (V / Vmax) * (yBase - yTopPx)
  // axes
  p.push(qchemMArrow(x0, yBase, xEnd + 12, yBase, cM.ink, 2))
  p.push(qchemMArrow(x0, yBase, x0, yTopPx - 18, cM.ink, 2))
  p.push(qchemMTxt(xEnd + 6, yBase + 16, 'r (fm)', 12, cM.ink, 'middle'))
  p.push(qchemMTxt(x0 + 6, yTopPx - 24, 'V (MeV)', 12, cM.ink, 'middle'))
  for (const V of [10, 20, 30]) {
    p.push(qchemMLine(x0, vToY(V), xEnd, vToY(V), cM.mid, 1, '3 4'))
    p.push(qchemMTxt(x0 - 4, vToY(V) + 4, `${V}`, 10, cM.mid, 'end'))
  }
  // the daughter nucleus (Rn-222) drawn as a disc left of R
  p.push(`<circle cx="${rToX(3.2)}" cy="${yBase - 10}" r="34" fill="${cM.mint}" opacity="0.35"/>`)
  p.push(`<circle cx="${rToX(3.2)}" cy="${yBase - 10}" r="34" fill="none" stroke="${cM.teal}" stroke-width="2"/>`)
  p.push(qchemMTxt(rToX(3.2), yBase - 13, 'Rn-222', 10.5, cM.tealInk, 'middle', '700'))
  // the Coulomb tail V(r) = 247.67/r from R to 70 fm
  const curve: [number, number][] = []
  for (let i = 0; i <= 130; i++) {
    const r = 7.24 + (i * (70 - 7.24)) / 130
    curve.push([rToX(r), vToY(247.673 / r)])
  }
  p.push(qchemMPoly(curve, cM.red, 2.8))
  // the well floor inside the nucleus (schematic)
  p.push(qchemMPoly([[x0 + 4, yBase - 6], [rToX(6.4), yBase - 6], [rToX(7.24), vToY(34.2)]], cM.red, 2.2))
  // barrier top marker
  p.push(qchemMDot(rToX(7.24), vToY(34.2), cM.red, 4))
  p.push(qchemMLine(rToX(7.24), vToY(34.2), rToX(7.24), yBase, cM.mid, 1.4, '4 3'))
  p.push(qchemMTxt(rToX(7.24) + 6, 74, 'barrier top V(R) = 34.20 MeV', 11.5, cM.red, 'start', '700'))
  p.push(qchemMTxt(rToX(7.24) + 6, 92, 'at R = 7.24 fm (1.2 × 222 to the 1/3)', 10.5, cM.mid, 'start'))
  // the alpha energy line and the two turning points
  const yE = vToY(4.784)
  p.push(qchemMLine(x0, yE, xEnd, yE, cM.teal, 2.2, '8 5'))
  p.push(qchemMTxt(112, yE - 18, 'the alpha: E = 4.784 MeV', 11.5, cM.teal, 'start', '700'))
  p.push(qchemMDot(rToX(7.24), yE, cM.teal, 4), qchemMDot(rToX(51.8), yE, cM.teal, 4))
  p.push(qchemMTxt(rToX(7.24), yBase + 16, 'R = 7.24 fm', 11, cM.tealInk, 'middle', '700'))
  p.push(qchemMTxt(rToX(51.8), yBase + 16, 'b = 51.8 fm', 11, cM.tealInk, 'middle', '700'))
  // the forbidden stretch shading between R and b
  p.push(`<rect x="${rToX(7.24)}" y="${vToY(4.784)}" width="${rToX(51.8) - rToX(7.24)}" height="${yBase - vToY(4.784)}" fill="${cM.amberPanel}" opacity="0.55"/>`)
  p.push(qchemMTxt((rToX(7.24) + rToX(51.8)) / 2, yBase - 14, 'the stretch R → b: no classical road', 11, cM.orange, 'middle', '700'))
  // the G-craft label
  p.push(qchemMPill(340, 366, 'the wall is 7.1x the projectile: only exp(−G/2) gets across — G = 155.75 for Ra-226', 12))
  p.push(qchemMTxt(340, 342, 'V(r) = 2 × 86 × 1.44 / r MeV·fm — the Coulomb hill, quoted to 2 decimals', 10.5, cM.mid, 'middle'))
  return qchemMSvg(680, 396, 'The Coulomb barrier for the alpha decay of Ra-226: the daughter Rn-222 disc of radius 7.24 fm, the barrier rising to 34.20 MeV at the nuclear surface and falling along 2 times 86 times 1.44 divided by r, the alpha energy line at 4.784 MeV cutting the curve at the inner turning point R and the outer turning point b at 51.8 fm, with the amber forbidden stretch between them.', p)
}

/* Fig 3 — the ammonia inversion double well and the 0.7933 per-cm splitting */
const qchemMFig3 = (): string => {
  const p: string[] = []
  const xC = 340, yBase = 320, yTop = 78 // barrier top
  // the double-well potential V(q) proportional to (q^2 - 1)^2, q in -1.6..1.6
  const well: [number, number][] = []
  for (let i = 0; i <= 160; i++) {
    const q = -1.62 + (i * 3.24) / 160
    const V = (q * q - 1) * (q * q - 1)
    well.push([xC + q * 150, yTop + (V / 4.6) * (yBase - yTop)])
  }
  p.push(qchemMPoly(well, cM.red, 2.8))
  // axes
  p.push(qchemMArrow(xC - 252, yBase, xC + 252, yBase, cM.ink, 2))
  p.push(qchemMArrow(xC, yBase, xC, 52, cM.ink, 2))
  p.push(qchemMTxt(xC + 240, yBase + 18, 'the umbrella bend q', 11.5, cM.ink, 'middle'))
  p.push(qchemMTxt(xC + 14, 58, 'V(q)', 12, cM.ink, 'middle'))
  // barrier top label
  p.push(qchemMTxt(xC, 70, 'the inversion barrier — 2020 cm⁻¹ = 24.15 kJ/mol', 11.5, cM.red, 'middle', '700'))
  // the two umbrella sketches: N up / N down
  const umb = (x: number, y: number, up: boolean): string => {
    const tip = up ? y - 22 : y + 22
    return qchemMPoly([[x - 26, y + 12], [x, tip], [x + 26, y + 12]], cM.teal, 2.4) +
      qchemMDot(x, tip, cM.orange, 5) +
      qchemMDot(x - 26, y + 12, cM.teal, 3) + qchemMDot(x + 26, y + 12, cM.teal, 3) + qchemMDot(x, y + 12, cM.teal, 3)
  }
  p.push(umb(xC - 150, 262, false))
  p.push(umb(xC + 150, 262, true))
  p.push(qchemMTxt(xC - 150, 298, 'N below: one umbrella', 10.5, cM.tealInk, 'middle'))
  p.push(qchemMTxt(xC + 150, 298, 'N above: the other', 10.5, cM.tealInk, 'middle'))
  // the doublet: two rungs in each well, split magnified for visibility
  const yS = 236, yA = 252
  p.push(qchemMLine(xC - 96, yS, xC - 44, yS, cM.green, 3))
  p.push(qchemMLine(xC - 96, yA, xC - 44, yA, cM.green, 3))
  p.push(qchemMLine(xC + 44, yS, xC + 96, yS, cM.green, 3))
  p.push(qchemMLine(xC + 44, yA, xC + 96, yA, cM.green, 3))
  p.push(qchemMTxt(xC - 122, yS + 4, 'ψ_s', 11, cM.ink, 'end', '700'))
  p.push(qchemMTxt(xC - 122, yA + 4, 'ψ_a', 11, cM.ink, 'end', '700'))
  p.push(qchemMTxt(xC + 122, yS + 4, 'ψ_s', 11, cM.ink, 'start', '700'))
  p.push(qchemMTxt(xC + 122, yA + 4, 'ψ_a', 11, cM.ink, 'start', '700'))
  // the splitting arrow (magnified honesty)
  p.push(qchemMArrow(xC - 30, yA - 4, xC - 30, yS + 4, cM.orange, 2.2))
  p.push(qchemMTxt(xC - 36, 210, 'the splitting: 0.7933 cm⁻¹', 11, cM.orange, 'end', '700'))
  p.push(qchemMTxt(xC - 36, 226, 'drawn thousands of times too big to see', 9.5, cM.mid, 'end'))
  // the flip arrow across the barrier top
  p.push(qchemMArrow(xC - 100, 130, xC + 100, 130, cM.amber, 2.4))
  p.push(qchemMTxt(xC, 120, 'the flip — through the wall, not over it', 11, cM.amber, 'middle', '700'))
  p.push(qchemMPill(340, 361, 'tunnelling clock: 23.79 GHz = 9.84e-05 eV — classical bend clock: 1197x faster', 12))
  return qchemMSvg(680, 384, 'The ammonia inversion double well: the umbrella-bend potential with two wells for nitrogen below and above the hydrogen plane, a barrier of 2020 per cm (24.15 kJ per mole) at the planar top, the symmetric and antisymmetric doublet rungs in the wells whose splitting of 0.7933 per cm is drawn magnified about a thousand times for visibility, and the flip arrow that crosses the wall rather than climbing it.', p)
}

/* Fig 4 — the Geiger-Nuttall line: the three chain nuclides on one line in 1/sqrt(E) */
const qchemMFig4 = (): string => {
  const p: string[] = []
  const x0 = 96, xEnd = 600, yBase = 292, yTopPx = 74
  // x: 1/sqrt(E) from 0.33 to 0.49 ; y: ln(T-half in s) from -12 to 28
  const xToPx = (x: number): number => x0 + ((x - 0.33) / 0.16) * (xEnd - x0)
  const yToPx = (y: number): number => yBase - ((y + 12) / 40) * (yBase - yTopPx)
  // axes + gridlines
  p.push(qchemMArrow(x0, yBase, xEnd + 12, yBase, cM.ink, 2))
  p.push(qchemMArrow(x0, yBase, x0, yTopPx - 16, cM.ink, 2))
  p.push(qchemMTxt(xEnd, yBase + 18, '1 / sqrt(E_alpha)  (MeV)^(−1/2)', 11.5, cM.ink, 'middle'))
  p.push(qchemMTxt(x0 + 10, yTopPx - 22, 'ln T½ (s)', 11.5, cM.ink, 'middle'))
  for (const yv of [20, 10, 0, -10]) {
    p.push(qchemMLine(x0, yToPx(yv), xEnd, yToPx(yv), cM.mid, 1, '3 4'))
    p.push(qchemMTxt(x0 - 6, yToPx(yv) + 4, `${yv}`, 10, cM.mid, 'end'))
  }
  // the two GN legs through the three nuclides (honest points)
  const pts: Array<[number, number, string, string]> = [
    [0.4573, 24.65, 'Ra-226', '1600 y'],
    [0.4043, 5.23, 'Po-218', '3.10 min'],
    [0.3573, -8.71, 'Po-214', '164.3 μs'],
  ]
  p.push(qchemMLine(xToPx(pts[0][0]), yToPx(pts[0][1]), xToPx(pts[1][0]), yToPx(pts[1][1]), cM.green, 2.6))
  p.push(qchemMLine(xToPx(pts[1][0]), yToPx(pts[1][1]), xToPx(pts[2][0]), yToPx(pts[2][1]), cM.green, 2.6, ''))
  for (const [x, y, name, life] of pts) {
    p.push(qchemMDot(xToPx(x), yToPx(y), cM.orange, 5))
    p.push(qchemMTxt(xToPx(x) + 10, yToPx(y) - 8, `${name}`, 11.5, cM.ink, 'start', '700'))
    p.push(qchemMTxt(xToPx(x) + 10, yToPx(y) + 8, `${life}`, 10.5, cM.tealInk, 'start'))
    p.push(qchemMTxt(xToPx(x), yBase + 16, x === pts[0][0] ? '0.457' : x === pts[1][0] ? '0.404' : '0.357', 10, cM.mid, 'middle'))
  }
  // the E labels
  p.push(qchemMTxt(xToPx(pts[0][0]) - 10, yToPx(pts[0][1]) + 22, '4.784 MeV', 10, cM.mid, 'end'))
  p.push(qchemMTxt(xToPx(pts[1][0]) - 10, yToPx(pts[1][1]) + 22, '6.115 MeV', 10, cM.mid, 'end'))
  p.push(qchemMTxt(xToPx(pts[2][0]) + 10, yToPx(pts[2][1]) - 22, '7.833 MeV', 10, cM.mid, 'start'))
  // slope badges
  p.push(qchemMTxt((xToPx(pts[0][0]) + xToPx(pts[1][0])) / 2 + 40, 150, 'slope leg 1: 280.5', 11, cM.green, 'middle', '700'))
  p.push(qchemMTxt((xToPx(pts[1][0]) + xToPx(pts[2][0])) / 2 + 46, 240, 'slope leg 2: 393.8', 11, cM.green, 'middle', '700'))
  p.push(qchemMPill(330, 356, 'ln T½ falls linearly in 1/sqrt(E) — higher alpha energy, exponentially faster decay', 12))
  return qchemMSvg(680, 384, 'The Geiger-Nuttall line for the Ra-226 chain: logarithm of the half-life in seconds plotted against the inverse square root of the alpha energy, with Ra-226 at 0.457 and 1600 years, Po-218 at 0.404 and 3.10 minutes, Po-214 at 0.357 and 164.3 microseconds, joined by two legs of slope 280.5 and 393.8 — the same order, with the daughter-charge correction riding as the residual.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (Cengage-chain companions, one per exercise)        */
/* ------------------------------------------------------------------ */

/* Sol Fig 1 — the STM gap with its decay tails */
const qchemMSol1 = (): string => {
  const p: string[] = []
  // sample surface with atoms
  p.push(qchemMRect(60, 250, 560, 34, cM.amberPanel, cM.ink, 1.8))
  for (const ax of [130, 250, 370, 490]) p.push(`<circle cx="${ax}" cy="250" r="13" fill="${cM.gold}" stroke="${cM.ink}" stroke-width="1.6"/>`)
  p.push(qchemMTxt(110, 302, 'the sample — atoms as hills', 10.5, cM.tealInk, 'start'))
  // the tip
  p.push(`<polygon points="345,96 355,96 350,190 340,190" fill="${cM.orangePanel}" stroke="${cM.ink}" stroke-width="1.8"/>`)
  p.push(`<polygon points="348,86 352,86 350,102 348,102" fill="${cM.red}"/>`)
  p.push(qchemMTxt(390, 92, 'the tip — one wire, one atom wide', 10.5, cM.ink, 'start'))
  // the gap with decay tails
  p.push(qchemMLine(300, 190, 300, 236, cM.mid, 1.4, '3 3'))
  p.push(qchemMTxt(262, 216, 'gap a ≈ 1 Å', 11, cM.red, 'end', '700'))
  const tailL: [number, number][] = []
  for (let i = 0; i <= 44; i++) {
    const y = 190 + i * 1.05
    const t = Math.exp(-i * 0.13)
    tailL.push([350 - (350 - 306) * t, y])
  }
  p.push(qchemMPoly(tailL, cM.orange, 2.4))
  p.push(qchemMTxt(210, 128, 'ψ decays across the gap', 10.5, cM.orange, 'middle', '700'))
  p.push(qchemMTxt(210, 144, '1/e per 0.976 Å', 10, cM.mid, 'middle'))
  // the law pill
  p.push(qchemMPill(340, 336, 'I ∝ exp(−2κa): T per Å = 0.1286 — each extra Å cuts the current 7.78x', 12))
  return qchemMSvg(680, 366, 'The STM gap with its decay tails: a one-atom-wide tip a about 1 Å above a sample surface drawn with atoms as hills, the evanescent wave decaying across the vacuum gap at one e-fold per 0.976 Å, and the exponential current law with transmission 0.1286 per angstrom and a 7.78-fold cut for each extra angstrom.', p)
}

/* Sol Fig 2 — the Gamow-exponent comparison bars */
const qchemMSol2 = (): string => {
  const p: string[] = []
  const yBase = 288, yTopPx = 64, Gmax = 170
  const gToY = (G: number): number => yBase - (G / Gmax) * (yBase - yTopPx)
  p.push(qchemMLine(70, yBase, 620, yBase, cM.ink, 2))
  p.push(qchemMTxt(616, yBase + 18, 'G = 2π Z_d Z_alpha alpha c/v', 11, cM.ink, 'middle'))
  const bars: Array<[number, string, string, string]> = [
    [155.75, 'Ra-226', '1600 y', cM.red],
    [134.48, 'Po-218', '3.10 min', cM.orange],
    [115.99, 'Po-214', '164.3 μs', cM.amber],
  ]
  const xs = [150, 330, 510], bw = 110
  bars.forEach(([G, name, life, col], i) => {
    p.push(qchemMRect(xs[i], gToY(G), bw, yBase - gToY(G), col, cM.ink, 1.8))
    p.push(qchemMTxt(xs[i] + bw / 2, gToY(G) - 12, `G = ${G.toFixed(2)}`, 11.5, cM.ink, 'middle', '700'))
    p.push(qchemMTxt(xs[i] + bw / 2, yBase + 18, `${name}`, 11.5, cM.tealInk, 'middle', '700'))
    p.push(qchemMTxt(xs[i] + bw / 2, yBase + 34, `${life}`, 10.5, cM.mid, 'middle'))
  })
  // the delta-G bracket from Ra top to Po-214 top
  p.push(qchemMLine(xs[0] + bw, gToY(155.75) + 10, xs[2], gToY(155.75) + 10, cM.mid, 1.3, '3 3'))
  p.push(qchemMLine(xs[0] + bw, gToY(115.99) + 10, xs[2], gToY(115.99) + 10, cM.mid, 1.3, '3 3'))
  p.push(qchemMArrow(xs[2] + 6, gToY(155.75) + 10, xs[2] + 6, gToY(115.99) + 10, cM.teal, 2))
  p.push(qchemMTxt(xs[2] + 14, (gToY(155.75) + gToY(115.99)) / 2 + 22, 'ΔG = 39.76', 11, cM.teal, 'start', '700'))
  p.push(qchemMPill(340, 344, 'exp(ΔG) = 1.689e17 naive vs 3.073e14 observed — the naive model overprices ~550x', 12))
  return qchemMSvg(680, 372, 'The Gamow-exponent comparison bars for the Ra-226 chain: G equals 155.75 for Ra-226 with half-life 1600 years, 134.48 for Po-218 with 3.10 minutes and 115.99 for Po-214 with 164.3 microseconds, with the delta-G bracket of 39.76 marking the Ra-226 to Po-214 gap that the naive model converts to 1.689e17 against the observed 3.073e14, an overprice of about 550.', p)
}

/* Sol Fig 3 — the chain timeline: 1600 y -> 3.10 min   -> 164.3 microseconds */
const qchemMSol3 = (): string => {
  const p: string[] = []
  const y = 170
  p.push(qchemMArrow(60, y, 640, y, cM.ink, 2.4))
  p.push(qchemMTxt(350, y - 58, 'the Ra-226 chain census — three clocks, one exponential law', 12.5, cM.ink, 'middle', '700'))
  const stations: Array<[number, string, string, string, string]> = [
    [130, 'Ra-226', '→ Rn-222', '4.784 MeV', '1600 y'],
    [350, 'Po-218', '→ Po-214', '6.115 MeV', '3.10 min'],
    [570, 'Po-214', '→ Pb-210', '7.833 MeV', '164.3 μs'],
  ]
  for (const [x, name, edge, En, life] of stations) {
    p.push(`<circle cx="${x}" cy="${y}" r="26" fill="${cM.orangePanel}" stroke="${cM.ink}" stroke-width="1.8"/>`)
    p.push(qchemMTxt(x, y + 5, name, 11.5, cM.ink, 'middle', '700'))
    p.push(qchemMTxt(x, y + 52, edge, 10.5, cM.tealInk, 'middle'))
    p.push(qchemMTxt(x, y + 68, `${En}`, 10.5, cM.mid, 'middle'))
    p.push(qchemMTxt(x, y - 40, life, 13, cM.red, 'middle', '700'))
  }
  p.push(qchemMTxt(240, y + 108, 'each stage buys ~1 MeV of alpha energy', 10.5, cM.mid, 'middle'))
  p.push(qchemMTxt(460, y + 108, 'and cuts the clock by orders of magnitude', 10.5, cM.mid, 'middle'))
  p.push(qchemMPill(350, 322, 'Ra-226 / Po-214 = 5.05e10 s / 1.643e-4 s = 3.073e14 — fourteen orders in three nuclides', 12))
  return qchemMSvg(680, 356, 'The chain timeline for the Ra-226 family: three stations Ra-226 decaying to Rn-222 with a 4.784 MeV alpha and half-life 1600 years, Po-218 decaying to Po-214 with 6.115 MeV and 3.10 minutes, and Po-214 decaying to Pb-210 with 7.833 MeV and 164.3 microseconds, with the observed Ra-226 to Po-214 half-life ratio 3.073e14 printed below.', p)
}

export const lessonQchemM: Lesson = {
  id: 'qchem-tunnelling-craft',
  number: '3.4',
  title: 'The Tunnelling Craft',
  concepts: ['finite square well', 'barrier penetration', 'evanescent wave', 'transmission coefficient', 'Gamow factor', 'alpha decay', 'ammonia inversion', 'scanning tunnelling microscope'],
  objectives: [
    'Solve the finite square well and the barrier problem by matching waves at the edges, and name the evanescent exponential that lives in every classically forbidden region',
    'Compute kappa = sqrt(2m(V0 − E))/hbar and the transmission coefficient T for rectangular barriers at engine-pinned values, including the 2.8390e-04 Illustration',
    'Price alpha decay with the Coulomb barrier top, the Gamow exponent G = 2π Z_d Z_alpha alpha c/v, and the Geiger–Nuttall line — and tell the naive-model honesty honestly',
    'Explain the ammonia inversion double well: the 0.7933 cm⁻¹ splitting, the 23.79 GHz tunnelling clock and the 1197x ratio to the classical bend',
    'Apply the exponential-craft law — 7.78x per Å — to the scanning tunnelling microscope and to every exam question that prices tunnelling current or rate',
  ],
  prerequisites: ['qchem-the-box-solved', 'qchem-postulates-read'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'libretexts-rioux-ammonia', 'cern-ra226-chain'],
  blocks: [
    { kind: 'heading', text: 'The Wall You Can Walk Through' },
    { kind: 'para', text: 'Lesson 3.1 solved the box by making its walls infinite: outside $V = \\infty$, the wavefunction had to be exactly zero, and the physics lived entirely between the walls. This lesson does the honest thing chemists must do with every real wall — it lowers it. A metal surface is not an infinite potential; it is a work function, a few electron-volts tall. A nucleus is not an infinite barrier; it is a Coulomb hill, thirty-something MeV at its crown. Lower the wall and something extraordinary happens immediately: the wavefunction no longer dies to zero at the edge. It leaks. Inside the wall — the region where $V > E$ and classical mechanics forbids the particle outright — the Schrödinger equation does not stop having solutions; it changes their character. Where the energy allows motion the solutions oscillate, sines and cosines; where the energy falls short the solutions are exponentials, and the one that stays finite as $x$ grows is the decaying exponential $\\exp(-\\kappa x)$. That exponential is called the evanescent wave, and it is the single most consequential object in this chapter: it is the reason alpha particles escape nuclei, the reason ammonia flips inside-out, and the reason a needle a nanometre from a surface can feel a single atom.' },
    { kind: 'para', text: 'The craft of the finite well and the barrier is therefore a craft of matching. At every edge where the potential steps, the wavefunction and its derivative must both be continuous — two conditions per edge, and the oscillating piece inside hands them an amplitude and a phase to match against the exponential piece outside. Solve the algebra once and the answer compresses into one number: κ, the decay constant. It collects everything the forbidden region knows — the particle mass, the wall height, the energy shortfall — into a single inverse length. Everything else in this lesson, from the transmission coefficient to the Gamow factor to the STM contrast, is that one exponential read at different distances, for different masses, at different heights.' },
    { kind: 'figure', caption: 'Figure F1 — the rectangular barrier with its evanescent tails: the wave leaks into the forbidden region and falls to 1/e of its edge value every 0.976 Å (the 4 eV work-function register, κ = 1.0244e10 m⁻¹)', svg: qchemMFig1() },
    { kind: 'para', text: 'Read Figure F1 in three moves. First the geometry: a barrier of height $V_0$ and width $a$ stands over the electron energy $E$, so the stretch between the edges is classically forbidden — $V > E$ from wall to wall. Second the leak: at each edge the wave does not stop; it continues as an exponential that has fallen to about a third of its edge value within one decay length, 0.976 Å, and to almost nothing after a few of them. Third the traffic: the incident wave splits at the first edge into a reflected piece and the evanescent ghost; if the barrier is narrow enough for the ghost to reach the far edge with amplitude to spare, a transmitted wave emerges and carries real current. The classical law says never; the quantum law says exp(−2κa) — and every application in this lesson is a negotiation with that exponential.' },
    { kind: 'derivation', title: 'The evanescent wave and the decay constant kappa', statement: 'Inside a region where $V_0 > E$ the time-independent Schrödinger equation admits exponential solutions $\\exp(\\pm\\kappa x)$ with $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$; the physical tail is the decaying one, and its inverse length prices every barrier in this lesson.', steps: [
      { label: 'Write the TISE in the forbidden region', formula: '-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + V_0\\psi = E\\psi \\quad\\Rightarrow\\quad \\frac{d^2\\psi}{dx^2} = \\kappa^2\\psi', explanation: 'Move the potential term across and divide by the kinetic prefactor: inside the wall the curvature of psi is proportional to psi itself, with a positive constant — the defining mark of an exponential, not an oscillation.' },
      { label: 'Define kappa', formula: '\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}', explanation: 'The square root collects the mass, the wall height and the energy shortfall into one inverse length. Big mass, tall wall, deeper shortfall — all three fatten the exponent.' },
      { label: 'Choose the physical root', formula: '\\psi_{\\text{ev}} = A\\,e^{-\\kappa x}', explanation: 'The growing exponential is unnormalizable and is discarded; the decaying exponential is the evanescent wave — oscillation with the phase stripped out, amplitude doing all the work.' },
      { label: 'Price the 4 eV work-function register', formula: '\\kappa = \\frac{\\sqrt{2 m_e (4.0\\,\\text{eV})}}{\\hbar} = 1.0244\\times 10^{10}\\ \\text{m}^{-1}', explanation: 'An electron leaving a metal with a 4 eV work function meets exactly this register. The engine pins kappa at 1.0244e10 per metre — quoted, never recomputed by hand.' },
      { label: 'Read the decay length', formula: '\\delta = \\kappa^{-1} = 0.976\\ \\text{Å}', explanation: 'One over kappa is the distance over which the tail falls by a factor e — 0.976 Å, about one atomic diameter. That single number is why surfaces feel atomic and why the next sections can price currents and clocks.' },
    ], result: 'κ = sqrt(2m(V₀−E))/ħ; the 4 eV register: κ = 1.0244e10 m⁻¹, decay length 1/κ = 0.976 Å.' },
    { kind: 'example', title: 'Worked example — the 4 eV wall at three depths', steps: [
      'Sol. Split: amplitude first, then probability — they differ by a square.',
      'The amplitude of the evanescent tail at depth x is exp(−κx): at 1 Å it reads exp(−1.0244) = 0.3588 of the edge value — about a third.',
      'At 2 Å: 0.3588² = 0.1287; at 3 Å: 0.0461 — the amplitude is nearly dead after three atomic diameters.',
      'The probability follows as the square: 0.3588² = 0.1286 per Å — the same 0.1286 the STM section will price currents with.',
      'Check the identity: exp(−2κa) = (exp(−κa))². Amplitude squares into transmission, always — keep the two currencies separate and the factor of 2 never gets lost.',
    ], answer: 'Amplitudes 0.3588 / 0.1287 / 0.0461 at 1 / 2 / 3 Å; squared, they give the transmission 0.1286 per Å — the exp(−2κa) law.' },
    { kind: 'terms', items: [
      { term: 'Finite square well', def: 'A well of finite depth: the walls are high but not infinite, so the wavefunction leaks into the walls and the particle has a nonzero probability of being found outside — the honest upgrade of lesson 3.1\u2019s box.' },
      { term: 'Barrier penetration', def: 'The passage of a particle through a region where V > E. Classically forbidden; quantum mechanically possible with probability exp(−2κa) through a barrier of width a — the subject of this whole lesson.' },
      { term: 'Evanescent wave', def: 'The non-oscillating exponential solution exp(−κx) that lives in a classically forbidden region: the same wavefunction, with the phase stripped out and the amplitude doing all the work.' },
      { term: 'Decay constant (kappa)', def: 'κ = sqrt(2m(V₀−E))/ħ in units of inverse length: the one number that collects mass, wall height and energy shortfall. Its inverse is the decay length — 0.976 Å for the 4 eV register.' },
      { term: 'Penetration depth', def: 'The distance 1/κ over which the evanescent amplitude falls by a factor e. Electrons at metal surfaces: about an Å; alpha particles at nuclei: a few fm — the physics scales with sqrt(mass).' },
      { term: 'Transmission coefficient', def: 'T, the fraction of incident probability flux that emerges from the far side of a barrier. For a wide, tall barrier T ~ 16(E/V₀)exp(−2κa): an algebraic prefactor times the exponential that rules everything.' },
    ] },
    { kind: 'heading', text: 'The Transmission Craft' },
    { kind: 'para', text: 'Ask the barrier the practical question: of the probability flux marching in from the left, what fraction survives to march out on the right? That fraction is the transmission coefficient T, and the matching algebra of section 1 prices it exactly — incident, reflected, evanescent and transmitted pieces joined by continuity at both edges. The exact answer is a ratio of hyperbolic functions, which is honest but unreadable. The craft is to read its limit. For a barrier both wide and tall — the regime where κa is large, so the exponential has done most of its dying inside the wall — the exact expression collapses to a memorable and exam-central approximation, and every number in this lesson lives inside it.' },
    { kind: 'equation', latex: 'T \\;\\sim\\; 16\\,\\frac{E}{V_0}\\,e^{-2\\kappa a}, \\qquad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar} \\quad (E \\ll V_0)', note: 'the wide-tall-barrier limit; the prefactor is algebra, the exponential is destiny — the Illustration below prices both at engine truth' },
    { kind: 'para', text: 'Read the law as two parts wearing different hats. The prefactor 16(E/V₀) is algebra: for an electron 1 eV below a 2 eV barrier it evaluates to 8, a number of no dramatic consequence. The exponential exp(−2κa) is destiny: the same problem has κ = 5.122 nm⁻¹, and at a width of a = 1 nm the exponent is −10.244, so the exponential alone contributes 3.55e-05. Multiply the two and T = 2.8390e-04 — the pinned Illustration. Note the division of labour: the prefactor decides the fine print, the exponent decides the fate. Double the width and you double the exponent; the prefactor never notices, and T crashes by a factor of e to the power 10.244.' },
    { kind: 'example', title: 'Worked example — the 2.8390e-04 Illustration', steps: [
      'Sol. Split: kappa, prefactor, exponential, product.',
      'κ = sqrt(2 m_e (1 eV))/ħ with the shortfall V₀ − E = 1 eV: κ = 5.122 nm⁻¹ — the engine pins it.',
      'Prefactor: 16(E/V₀) = 16 × (1/2) = 8. Algebra, nothing more.',
      'Exponential: exp(−2κa) = exp(−2 × 5.122 × 1) = exp(−10.244) = 3.55e-05.',
      'Product: T = 8 × 3.55e-05 = 2.8390e-04 — one crossing attempt in about 3522 succeeds.',
      'Read the boss: drop the prefactor entirely and T is still of order 1e-05; fatten the barrier by 1 nm and T falls to 1.006e-08 — the exponent priced the change, not the 8.',
    ], answer: 'κ = 5.122 nm⁻¹; T = 16(E/V₀)exp(−2κa) = 2.8390e-04 at a = 1 nm — about one electron in 3522 crosses.' },
    { kind: 'table', caption: 'The width ladder for the Illustration electron (1 eV below a 2 eV barrier): the prefactor 8 never changes, the exponent owns everything', head: ['barrier width a', 'exponent −2κa', 'T (engine-pinned)', 'crossings per 1e6 attempts'], rows: [
      ['1 nm', '−10.244', '2.8390e-04', 'about 284'],
      ['2 nm', '−20.488', '1.006e-08', 'about 0.01'],
      ['3 nm', '−30.732', '3.54e-13', 'essentially never'],
    ] },
    { kind: 'para', text: 'The width ladder is the lesson\u2019s first honest shock. One nanometre of forbidden territory costs a factor of about 3500 in transmission; a second nanometre costs another factor of about 2800; a third makes the crossing vanish into the noise of the universe. Nothing in the algebraic prefactor can compete — it stays 8 while the world collapses by twelve orders of magnitude. This is why engineers speak of tunnelling lengths and not tunnelling percentages: the currency of barrier physics is the exponent, and the exponent is paid in units of the decay length. Whenever an exam question offers a barrier twice as wide or twice as tall, do not compute a new prefactor — recompute the exponent, and the answer will reveal itself.' },
    { kind: 'callout', tone: 'insight', title: 'The exponential-craft law', text: 'Every successful tunnelling argument in chemistry and physics rides the same sleight: identify κ, then count how many decay lengths the forbidden stretch demands. Mass enters under the square root, so the proton\u2019s penalty at the same 1 eV shortfall is κ = 2.20e11 m⁻¹ — 42.9 times the electron\u2019s, by exactly sqrt(1836) — which is why electron tunnelling builds instruments while proton tunnelling builds chemistry and alpha tunnelling builds nuclear clocks. The craft: quote the pinned κ, quote the width in decay lengths, and let exp(−2κa) speak.' },
    { kind: 'callout', tone: 'warn', title: 'Three standard ways to lose the marks', text: 'One: quoting T = exp(−κa) — the amplitude law — where the transmission exp(−2κa) is wanted; forgetting the square costs a factor that is itself exponential. Two: using κ = sqrt(2mE)/ħ (the oscillating-wave number k) inside the barrier instead of sqrt(2m(V₀−E))/ħ; inside the forbidden region the shortfall V₀ − E, not the energy E, drives the decay. Three: reporting T as a percentage of the barrier height or some such — T is a probability fraction, dimensionless, between 0 and 1, and 2.8390e-04 means about one success in 3522 attempts, not 2.8 percent of anything.' },
    { kind: 'heading', text: 'The Alpha Craft' },
    { kind: 'para', text: 'Now trade the electron for an alpha particle and the nanometre wall for the nucleus. Radium-226 decays by emitting a 4.784 MeV alpha — the main line of a decay whose total energy Q = 4.871 MeV, the small difference riding away as nuclear recoil. Classical mechanics makes the process a flat impossibility. The daughter nucleus Rn-222 has charge 86, the alpha charge 2, and the Coulomb repulsion between them builds a barrier that at the nuclear surface stands 34.20 MeV tall — the engine\u2019s pinned top, computed at the pinned radius R = 1.2 × $222^{1/3}$ fm = 7.24 fm. The alpha\u2019s entire energy would buy less than a seventh of the climb: 34.20 against 4.784, a wall 7.1 times taller than the projectile. A ball thrown at a seventh of the height needed does not occasionally clear the wall; it never does. Yet radium-226 decays with a half-life of 1600 years, patient but relentless. The barrier is crossed, and only tunnelling explains how.' },
    { kind: 'figure', caption: 'Figure F2 — the Coulomb barrier of alpha decay: 34.20 MeV at the nuclear surface R = 7.24 fm against the 4.784 MeV alpha; the forbidden stretch runs from the inner turning point R to the outer turning point b = 51.8 fm', svg: qchemMFig2() },
    { kind: 'para', text: 'Figure F2 is the picture Gamow drew in 1928, and every feature is a pinned number. The red curve is the Coulomb hill V(r) = 2 × 86 × 1.44/r MeV·fm, plunging as the charges separate. Inside R = 7.24 fm the alpha sits in the nuclear well — drawn as the mint disc — bound at 4.784 MeV, dashed teal line. The alpha line meets the hill at two turning points: the inner one at R itself, the outer one at b = 51.8 fm, where V has fallen to exactly the alpha\u2019s energy. Between them stretches the forbidden zone, shaded amber: some 44 fm of V > E territory, which at the alpha\u2019s decay length is a vast expanse. Classically the alpha can surge back and forth against the inner wall forever and never cross. Quantum mechanically it presses an evanescent whisper into that amber stretch on every collision with the wall, and once per 1600 years on average, the whisper emerges at b as a real alpha.' },
    { kind: 'derivation', title: 'The Gamow exponent: pricing the Coulomb crossing', statement: 'The WKB transmission through the Coulomb barrier from R to b compresses to a single exponent G = 2π Z_d Z_alpha α c/v; the decay rate carries exp(−G), and the half-life census of the Ra-226 chain rides that one exponential.', steps: [
      { label: 'Set up the WKB integral', formula: 'T \\sim \\exp\\left(-2\\int_R^b \\kappa(r)\\,dr\\right), \\quad \\kappa(r) = \\frac{\\sqrt{2m_\\alpha (V(r) - E)}}{\\hbar}', explanation: 'A barrier of varying height is a chain of thin rectangular barriers, and the exponents accumulate: the transmission is the exponential of minus twice the integral of the local decay constant across the forbidden stretch.' },
      { label: 'Do the Coulomb integral', formula: '2\\int_R^b \\kappa\\,dr \\;\\to\\; G = \\frac{2\\pi Z_d Z_\\alpha \\alpha c}{v}', explanation: 'The 1/r shape integrates to an arccos whose large-argument limit collapses to the clean form Gamow found: the daughter charge, the alpha charge 2, the fine-structure constant, the speed of light, and — decisively — the alpha speed v in the denominator.' },
      { label: 'Price the Ra-226 alpha', formula: 'v = 1.5186\\times 10^7\\ \\text{m/s}, \\quad G = 155.75, \\quad G/2 = 77.88', explanation: 'The 4.784 MeV alpha crawls at 1.5186e7 m/s — just 0.05067 of light speed, firmly nonrelativistic. The engine pins G at 155.75; the honest WKB exponent on the transmission is G/2 = 77.88.' },
      { label: 'Attach the attempt frequency', formula: '\\lambda \\sim \\nu_{\\text{assault}}\\,e^{-G}', explanation: 'The alpha strikes the inner wall about once per nuclear period — roughly 1e21 assaults per second — and each assault succeeds with probability of order exp(−G). The astronomically small exponential and the astronomically large attempt rate meet in the middle: at a half-life of 1600 years.' },
      { label: 'Read the sensitivity', formula: 'e^{-G}\\ \\text{with}\\ G \\propto 1/v \\propto 1/\\sqrt{E_\\alpha}', explanation: 'Because G varies as one over the alpha speed, a modest gain in alpha energy thins the exponent dramatically — the single fact behind the Geiger-Nuttall line and the entire chain census that follows.' },
    ], result: 'G = 2π Z_d Z_alpha α c/v; Ra-226: G = 155.75 (G/2 = 77.88), rate ∝ exp(−G) — the exponential that sets every alpha half-life.' },
    { kind: 'para', text: 'The census makes the sensitivity visceral. Radium-226: 4.784 MeV, 1600 years. Polonium-218 one rung down the chain: 6.115 MeV, 3.10 minutes. Polonium-214: 7.833 MeV, 164.3 microseconds. Same physics, same element family, barely three MeV of extra alpha energy — and the clock runs faster by fourteen orders of magnitude, from deep geological time to a blink shorter than a camera flash. The observed Ra-226 to Po-214 half-life ratio is 3.073e14 (1600 years is 5.05e10 seconds; divide by 1.643e-4). No other quantum-mechanical effect renders fourteen orders of magnitude from a three-MeV nudge; the exponential is doing exactly what its shape promises.' },
    { kind: 'figure', caption: 'Figure F4 — the Geiger-Nuttall line: ln T½ against 1/√E_alpha for the three chain nuclides; legs of slope 280.5 and 393.8 — the same order, the daughter-charge correction riding as the residual', svg: qchemMFig4() },
    { kind: 'para', text: 'Figure F4 turns the census into the oldest law of alpha radioactivity. Geiger and Nuttall noticed in 1911 — seventeen years before Gamow explained it — that log T½ falls almost linearly as 1/√E_alpha rises, and Figure F4 shows why: G ∝ 1/v ∝ 1/√E, so ln T½ ∝ G/2 inherits the linearity. The two legs of the chain read slopes 280.5 and 393.8 — the same order of magnitude, as the register demands. They are not identical because each nuclide hands the alpha a slightly different daughter charge (86, 84, 82), and the Z-correction rides on top of the energy trend as the residual. Exams love this plot in both directions: given a half-life, read the energy; given the energy, read the half-life.' },
    { kind: 'callout', tone: 'historical', title: 'Gamow, and independently Gurney and Condon', text: 'In 1928 George Gamow — and, in the same journal issue, Ronald Gurney and Edward Condon — applied the brand-new wave mechanics to alpha decay and turned a seventeenth-year-old empirical line into an exponential with a mechanism. The Coulomb barrier, which Rutherford\u2019s scattering had mapped in 1911, became computable: one integral, one exponent, half-lives spanning fourteen orders of magnitude priced from two MeV. It was the first great triumph of quantum mechanics outside the atom\u2019s spectrum — tunnelling announced itself not with a paradox but with a geiger counter.' },
    { kind: 'para', text: 'Now the honesty — the part this lesson refuses to skip. Take the naive Gamow model at face value: rate ∝ exp(−G), so the rate ratio between Po-214 and Ra-226 should be exp(ΔG) = exp(39.76) = 1.689e17. The observed half-life ratio is 3.073e14. The naive model overprices the speed-up by a factor of about 550 — real, engine-pinned, and not embarrassing. Two physics corrections close the gap, and both are crafts of the same register. First, the finite nuclear radius: the barrier does not start at r = 0 with the 1/r potential diverging to infinity; it starts at R = 7.24 fm, and the exact WKB integral over a truncated Coulomb tail is thinner than the naive one — worth roughly a factor between a few and a few hundred depending on the nuclide. Second, the pre-formation factor: the alpha must already exist, assembled from two protons and two neutrons inside the parent nucleus, and that probability is far from unity — a smallish, weakly varying number that multiplies every assault rate. Finite radius plus pre-formation together turn 1.689e17 into the observed 3.073e14, and the honest sentence to write in an exam is: the naive Gamow model overprices by about 550x, the finite nuclear radius and the pre-formation factor close the gap.' },
    { kind: 'callout', tone: 'insight', title: 'Why an honest 550x is a victory, not a failure', text: 'A naive model that lands within two to three orders of a fourteen-order-of-magnitude span has captured essentially all of the physics — the exponential. The 550x residue is the part of the story that lives in nuclear structure (where exactly the barrier starts; how often an alpha is pre-formed), and every correction that closes it is itself pinned to the register: R = 7.24 fm from the 1.2 × $A^{1/3}$ rule, the pre-formation factor from cluster models. Learn to say which physics owns which orders of magnitude: the exponential owns fourteen, the radius and pre-formation own two-to-three. That decomposition is the craft.' },
    { kind: 'heading', text: 'The Ammonia Clock' },
    { kind: 'para', text: 'Chemistry\u2019s most famous tunnelling clock weighs 17 grams per mole and smells of household cleaner. The ammonia molecule, NH₃, is a shallow pyramid: three hydrogens at the base, a nitrogen at the apex. And the pyramid is not stuck — the nitrogen can push through the plane of the hydrogens and come out the other side, turning the umbrella inside-out. Energetically that inversion means climbing over the planar configuration, where the molecule pays its maximum bending strain: the barrier top sits at 2020 cm⁻¹ above the well bottoms, which is 24.15 kJ/mol of pinned register. A classical molecule at room temperature has only about 6 molecules in 100000 poised above that barrier at any instant (kT ≈ 207 cm⁻¹ against the 2020 cm⁻¹ top), so a classical umbrella should flip rarely — at roughly the frequency of the bending vibration itself, 950 cm⁻¹, the classical umbrella clock. Ammonia does no such thing.' },
    { kind: 'figure', caption: 'Figure F3 — the ammonia inversion double well: N below and N above the hydrogen plane, the 2020 cm⁻¹ (24.15 kJ/mol) barrier, and the symmetric/antisymmetric doublet whose 0.7933 cm⁻¹ splitting is drawn thousands of times magnified to be visible', svg: qchemMFig3() },
    { kind: 'para', text: 'Figure F3 shows what wave mechanics does with two identical wells separated by a wall: it splits every level in two. The symmetric combination ψ_s and the antisymmetric combination ψ_a — one with the nitrogen\u2019s wavefunction in phase across the two wells, one out of phase — differ minutely in energy, and the difference is the inversion splitting: 0.7933 cm⁻¹, pinned. The figure confesses honestly that it has drawn the doublet gap thousands of times too big to be visible; on true scale the splitting is about one 2500th of the barrier height. Read the physics, not the pixels: the molecule does not climb the 24.15 kJ/mol wall at all — it tunnels through it, and the rate of that through-the-wall flip is the split itself read as a frequency: ν = c × 0.7933 cm⁻¹ = 23.79 GHz, an energy of 9.84e-05 eV.' },
    { kind: 'para', text: 'Put the two clocks side by side and the craft of tunnelling shows its teeth. The classical bend clock — the frequency of the umbrella vibration if flipping required climbing — runs at 950 cm⁻¹. The tunnelling clock runs at 0.7933 cm⁻¹. The ratio is 1197: the classical umbrella clock runs 1197 times faster than the tunnelling clock that ammonia actually uses. That ratio is the whole inversion story in one number — the molecule has traded a slow clock for a wall it can actually cross, and the crossover is exponential, not thermal: no amount of heating changes the split the way it would change a classical climb, because the split is set by κ and the barrier width, engine arithmetic all the way down.' },
    { kind: 'example', title: 'Worked example — the ammonia clock arithmetic', steps: [
      'Sol. Split: the split, the frequency, the energy, the wavelength.',
      'The register: splitting 0.7933 cm⁻¹ between ψ_s and ψ_a of the inversion doublet.',
      'Frequency: ν = c × 0.7933 cm⁻¹ = 2.379e10 Hz = 23.79 GHz — the nitrogen flips 23.79 billion times per second.',
      'Energy: E = hν = 9.84e-05 eV — about one 2500th of the 2020 cm⁻¹ barrier above.',
      'Wavelength: λ = c/ν = 1.26 cm — the classic microwave band, and the maser\u2019s plumbing size.',
      'The clock ratio: 950 / 0.7933 = 1197 — classical bend against tunnelling flip, tunnelling loses the race and wins the wall.',
    ], answer: '0.7933 cm⁻¹ → 23.79 GHz = 9.84e-05 eV at λ = 1.26 cm; classical/tunnelling clock ratio 1197x.' },
    { kind: 'para', text: 'The 23.79 GHz line is not a laboratory curiosity — it is a cosmic celebrity. Ammonia clouds in interstellar space shine on exactly this line, radio astronomers map star-forming regions with it, and back on Earth the ammonia maser — the first maser ever built, in 1954 — used the two members of the inversion doublet as its working pair. The logic is beautifully simple: the doublet split is tiny, 9.84e-05 eV, so a modest electric field and a set of charged deflectors can sort a beam of ammonia into molecules sitting in the upper member versus the lower. Send the upper-population beam into a cavity and stimulated emission at 23.79 GHz amplifies coherently — microwave amplification by stimulated emission of radiation, the maser, ancestor of the laser. A tunnelling splitting, sorted and stimulated, became the most stable clock humans had yet built.' },
    { kind: 'callout', tone: 'insight', title: 'Why the double well splits and the single well does not', text: 'Two identical wells side by side are the molecule\u2019s version of the two-box problem: a state localized in the left well and its mirror twin localized in the right well are degenerate classically, and any coupling between the wells — however weak — lifts that degeneracy into a symmetric/antisymmetric pair. The coupling here is precisely the evanescent tail leaking through the 24.15 kJ/mol barrier: thin tails, tiny split (0.7933 cm⁻¹); no barrier, no split. Measure the split, infer the leak — that inference is the craft chemists call tunnelling spectroscopy.' },
    { kind: 'heading', text: 'The STM Register' },
    { kind: 'para', text: 'Now the instrument that made evanescent electrons a household tool. The scanning tunnelling microscope brings a conducting tip — one atom at its apex — to within about an Ångström of a conducting surface and applies a small bias voltage. Electrons that classically have no route across the vacuum gap tunnel it: the gap is a rectangular barrier whose height is set by the work function, the 4 eV register of section 1, and whose width is the gap itself. The current is proportional to the overlap of the tip\u2019s evanescent tail with the sample\u2019s — proportional, that is, to exp(−2κa) with κ = 1.0244e10 m⁻¹. Per extra 1 Å of gap the transmission is multiplied by exp(−2κ × 1 Å) = 0.1286: the current falls 7.78 times for every single Å of extra distance. That one number is the entire operating principle of the instrument.' },
    { kind: 'table', caption: 'The STM gap ladder at the 4 eV register: transmission relative to a 1 Å working gap, and the cumulative cut in current', head: ['gap a', 'transmission exp(−2κa) (rel. contact)', 'cumulative current cut', 'what the feedback feels'], rows: [
      ['1 Å', '0.1286', 'x1 (the working gap)', 'the imaging current, picoampere scale'],
      ['2 Å', '1.65e-02', 'x7.78', 'a sevenfold drop — the tip is retracted'],
      ['3 Å', '2.13e-03', 'x60.5', 'essentially dark — a stray contour'],
      ['4 Å', '2.73e-04', 'x471', 'silence — the gap has closed the channel'],
    ] },
    { kind: 'para', text: 'Read the ladder and the microscope\u2019s genius is plain. The exponential does not merely reduce the current far from the surface — it makes the current a fanatically sensitive ruler for it. A drift of just 0.1 Å, a tenth of an atomic diameter, changes the tunnelling current by about 23 percent; the feedback loop that holds the current constant therefore holds the gap constant to a few picometres, and the tip\u2019s height above the sample becomes a map of the sample\u2019s electron density at atomic resolution. Every atom is a mountain in this currency: across a single atomic radius the current falls by nearly a factor of eight, so the surface topography arrives as contrast no optical microscope could dream of. The same exponential is also the instrument\u2019s honesty constraint — a clean, sharp tip and a pristine vacuum are not conveniences but requirements, because a stray protrusion or an adsorbed molecule changes the gap by exactly the fraction of an Å that redraws the image.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the verbatim line and the barrier craft', text: 'The GATE CY 2026 chemistry syllabus prices this lesson verbatim: \u201cinfinite and finite square wells; concept of tunnelling\u201d — the finite well is the matching algebra of section 1, and \u201cconcept of tunnelling\u201d is the evanescent exponential and its transmission law, asked as derivations, as T-computations, and as qualitative traps (the particle is found where classical mechanics forbids it; the wavefunction is nonzero inside the wall). The CSIR-NET chemical-sciences syllabus prices the barrier craft harder: κ scalings with mass and shortfall, the Gamow factor\u2019s 1/v structure, and the ammonia doublet as a tunnelling signature. The NEET/JEE modern-physics register rides on the same physics at friendlier numbers: threshold work functions, photoelectric edges, and de Broglie wavelengths — all one κ away.' },
    { kind: 'list', items: [
      'State the setup: V > E in the gap, so the TISE gives exp(±κx); keep the decaying root.',
      'Quote the register: κ = sqrt(2m(V₀−E))/ħ = 1.0244e10 m⁻¹, decay length 0.976 Å.',
      'Write the law: I ∝ exp(−2κa); per extra 1 Å the factor is 0.1286, the cut 7.78x.',
      'Price the consequences: the 2-Å gap cuts the working current x7.78, the 3-Å gap x60.5, and 0.1 Å of drift moves it about 23 percent.',
      'Close with the craft: constant-current feedback turns the exponential into picometre rulership — atomic resolution because atoms are mountains in exp(−2κa) currency.',
    ], ordered: true },
    { kind: 'heading', text: 'The Craft, Assembled' },
    { kind: 'para', text: 'One exponential, four costumes. Section 1 dressed it as the evanescent tail with κ = 1.0244e10 m⁻¹ and a 0.976 Å decay length; section 2 squared it into the transmission law and priced the 2.8390e-04 Illustration; section 3 integrated it across the Coulomb hill and read the alpha census — 1600 years, 3.10 minutes, 164.3 microseconds — off a single G = 2π Z_d Z_alpha α c/v, with the honesty of the 1.689e17-versus-3.073e14 gap told in full; section 4 let it leak sideways between two wells and built the 23.79 GHz ammonia clock at 1197x slower than the classical bend; and section 5 charged a tip with it and drew atoms. The quiz and exercises that follow are all that one exponential asked in different dialects — master the κ-craft of quoting it, squaring it, integrating it and charging it, and every answer below is arithmetic you have already done.' },
    { kind: 'formula', name: 'The evanescent decay constant', latex: '\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}', note: 'the 4 eV register: κ = 1.0244e10 m⁻¹, decay length 1/κ = 0.976 Å; the proton at the same shortfall: 2.20e11 m⁻¹' },
    { kind: 'formula', name: 'Rectangular-barrier transmission', latex: 'T \\sim 16\\,\\frac{E}{V_0}\\,e^{-2\\kappa a}', note: 'E << V₀; the Illustration: κ = 5.122 nm⁻¹, T = 2.8390e-04 at a = 1 nm — one crossing in about 3522' },
    { kind: 'formula', name: 'The Gamow exponent', latex: 'G = \\frac{2\\pi Z_d Z_\\alpha \\alpha c}{v}', note: 'rate ∝ exp(−G); Ra-226: v = 1.5186e7 m/s (0.05067 c), G = 155.75, G/2 = 77.88; ΔG(Ra−Po-214) = 39.76' },
    { kind: 'formula', name: 'The Coulomb barrier top', latex: 'V(R) = \\frac{2 Z_d \\times 1.439965\\ \\text{MeV·fm}}{R}', note: 'R = 7.24 fm for Rn-222 by the 1.2 × A-to-the-one-third rule → V_top = 34.20 MeV against the 4.784 MeV alpha — 7.1x tall; outer turning point b = 51.8 fm' },
    { kind: 'formula', name: 'The STM exponential law', latex: 'I \\propto e^{-2\\kappa a}', note: 'T per extra 1 Å = 0.1286 — the current cuts 7.78x per Å; 0.1 Å of drift moves it about 23 percent' },
    { kind: 'formula', name: 'The ammonia inversion splitting', latex: '\\Delta E = h c \\times 0.7933\\ \\text{cm}^{-1}', note: '= 9.84e-05 eV = 23.79 GHz at λ = 1.26 cm; barrier 2020 cm⁻¹ = 24.15 kJ/mol; clock ratio 1197x' },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'Inside a classically forbidden region (V > E) the time-independent Schrödinger equation hands you…', options: [
        'a second oscillating solution — sines and cosines, just with a shorter wavelength',
        'no solution at all: psi must be exactly zero, as it was at the infinite walls of lesson 3.1',
        'a growing exponential exp(+kappa x) that conveniently normalizes itself at infinity',
        'a decaying exponential with kappa = sqrt(2mE)/hbar — the energy E, not the shortfall, drives it',
        'a decaying exponential exp(−kappa x) with kappa = sqrt(2m(V0 − E))/hbar — the shortfall V0 − E drives it',
      ], answer: 4, explain: 'In the forbidden region the TISE reads d²ψ/dx² = κ²ψ with κ² proportional to the shortfall V₀ − E, so the solutions are exponentials and the physical root is the decaying one — the evanescent wave of Figure F1. Option 0 keeps the oscillating character that belongs only where V < E. Option 1 is the infinite-wall habit of lesson 3.1 — precisely what lowering the wall releases. Option 2 picks the unnormalizable root, discarded on sight. Option 3 plants the classic substitution error: inside the barrier it is V₀ − E, not E, that enters kappa; sqrt(2mE)/hbar is the oscillating-region wave number k.' },
      { q: 'For a wide, tall rectangular barrier (E << V0) the transmission coefficient is dominated by…', options: [
        'the exponential exp(−2 kappa a) — the prefactor 16(E/V0) is algebraic fine print',
        'the prefactor 16(E/V0) — it carries the barrier physics in the ratio E/V0',
        'the barrier height alone: T = V0/(V0 − E) measures how far E sits below the top',
        'the incident speed: faster electrons tunnel proportionally faster, T proportional to v',
        'the wavefunction amplitude itself, un-squared: T = exp(−kappa a), one factor of kappa a',
      ], answer: 0, explain: 'The wide-tall limit collapses the matching algebra to T ~ 16(E/V0)·exp(−2κa), and the 2.8390e-04 Illustration shows the division of labour: prefactor 8, exponential 3.55e-05 — the exponent prices everything. Option 1 mistakes the fine print for the physics: the width ladder crashes twelve orders of magnitude while the 8 stays 8. Option 2 invents a ratio with no matched-wave content. Option 3 smuggles classical flux thinking into an amplitude problem — v never enters T for a fixed barrier. Option 4 forgets the square: exp(−κa) is the AMPLITUDE law and transmission squares it, the standard lost mark.' },
      { q: 'The Coulomb barrier facing the Ra-226 alpha (Z_d = 86) at the nuclear surface R = 7.24 fm…', options: [
        'is exactly the alpha\u2019s own energy 4.784 MeV, so the escape is marginal but classically possible',
        'is 155.75 MeV tall — the Gamow exponent quoted as an energy',
        'stands 34.20 MeV — 7.1 times the 4.784 MeV alpha, so no classical crossing exists',
        'is 51.8 MeV — the outer turning point b quoted as an energy',
        'is 7.24 MeV — the nuclear radius quoted as an energy',
      ], answer: 2, explain: 'The engine prices the top as V(R) = 2 × 86 × 1.439965/7.24 = 34.20 MeV against the alpha\u2019s 4.784 MeV — a wall 7.1 times taller than the projectile, the classical impossibility that tunnelling must and does resolve. Option 0 confuses the alpha line with the wall it crosses. Option 1 wears the exponent G = 155.75 as an energy — G is dimensionless. Option 3 quotes the outer turning point b = 51.8 fm as an energy. Option 4 copies the radius number into the wrong column.' },
      { q: 'The alpha-honesty: the naive Gamow model predicts a Ra-226/Po-214 rate ratio exp(delta-G) = 1.689e17, but the observed half-life ratio is 3.073e14. The gap closes because…', options: [
        'the observed half-lives are wrong — 164.3 microseconds is a calibration artefact',
        'the Gamow exponent should use the Q value 4.871 MeV instead of the line energy, adding exactly the missing factor',
        'relativistic corrections to v = 1.5186e7 m/s inflate the exponent by the missing amount',
        'the finite nuclear radius (the barrier starts at 7.24 fm, not zero) and the alpha pre-formation factor close it — a ~550x overprice, not a failure',
        'the assault frequency of about 1e21 per second was miscounted and absorbs the difference',
      ], answer: 3, explain: 'The naive model integrates the Coulomb tail from r = 0 outward and assumes the alpha exists pre-packed with probability one; the honest model starts the barrier at the pinned surface R = 7.24 fm and multiplies by a pre-formation factor below unity — together they turn 1.689e17 into the observed 3.073e14. Option 0 attacks a CERN-grade measurement instead of the model. Option 1 misprices the recoil share (4.871 − 4.784 = 0.087 MeV) as the whole gap. Option 2 is empty — at 0.05067 c the alpha is firmly nonrelativistic. Option 4 confuses the multiplicative assault rate with the exponent, where all fourteen orders of magnitude live.' },
      { q: 'In an STM at the 4 eV register, each extra 1 Å of tip–sample gap…', options: [
        'cuts the tunnelling current by a fixed 0.1286 picoampere — the law is linear in the gap',
        'cuts the current by about 23 percent, the same fractional change whatever the extra distance',
        'leaves the current unchanged below 3 Å — only wider gaps matter',
        'cuts the current in half — exponential laws with kappa = 1.0244e10 m⁻¹ halve per Å',
        'multiplies the transmission by 0.1286 — a 7.78x cut; and even 0.1 Å of drift moves the current about 23 percent',
      ], answer: 4, explain: 'The law is I ∝ exp(−2κa): per extra 1 Å the factor is exp(−2 × 1.0244e10 × 1e-10) = 0.1286, a 7.78-fold cut, and fractional changes accumulate multiplicatively — the 2-Å gap cuts x7.78, the 3-Å gap x60.5. Option 0 makes the law linear; the whole point of the register is that it is not. Option 1 quotes the 0.1-Å sensitivity as the per-Å law — 23 percent is what a tenth of an Å buys. Option 2 invents a threshold. Option 3 confuses the decay length with a half-life: the amplitude falls 1/e per 0.976 Å and the transmission squares it.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the evanescent-wave law inside a classically forbidden region, then quote kappa and the decay length for the 4 eV work-function register — and check their product.', solution: [
          'Sol. Split: the solution form first, then the register, then the identity.',
          'Inside V > E the TISE reads psi-double-prime = kappa²·psi, so the solutions are exponentials; the physical root decays: psi = A·exp(−kappa x).',
          'Kappa collects the physics: kappa = sqrt(2m(V0 − E))/hbar — mass, wall height and energy shortfall under one root, in units of inverse length.',
          'The 4 eV register: kappa = 1.0244e10 m⁻¹, so the decay length is 1/kappa = 0.976 Å.',
          'Check: 1.0244e10 × 0.976e-10 = 1.00 — the decay length is exactly one kappa-inverse, the distance over which the amplitude falls by a factor e.',
          'So the tail loses 63 percent of its amplitude across a single atomic radius — the leak is real but one Å wide.',
        ], answer: 'psi = A·exp(−kappa x) with kappa = sqrt(2m(V0−E))/hbar; the 4 eV register: kappa = 1.0244e10 m⁻¹, decay length 1/kappa = 0.976 Å, and kappa × 0.976 Å = 1.00.' },
        { q: 'The STM per-Å law: the transmission per extra 1 Å of gap is 0.1286. Compute the current cut when the gap grows from 1 Å to 2 Å, the cut of a 2-Å gap relative to barrier-free contact, and the current change a 0.1 Å drift buys.', solution: [
          'Sol. Split: per-Å factor, cumulative factor, then the fine-grained drift.',
          'Per extra Å the transmission multiplies by 0.1286 — the current is cut 7.78x per Å (1/0.1286 = 7.78).',
          'From the 1-Å working gap to 2 Å: one extra Å — the working current is cut x7.78.',
          'Relative to barrier-free contact, the 2-Å gap transmits 0.1286² = 1.65e-02 — a cumulative cut of x60.5.',
          'The drift: exp(2 × kappa × 0.1 Å) = 1.227 — a 0.1 Å change moves the current about 23 percent.',
          'Read the craft: the same 7.78x repeats per Å while 0.1 Å already buys a fifth of the signal — that is why the feedback loop holds picometres.',
        ], answer: 'Per extra Å: x7.78 (factor 0.1286); the 2-Å gap vs contact: 1.65e-02, a x60.5 cut; a 0.1 Å drift moves the current ~23 percent.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The rectangular-barrier Illustration: an electron 1 eV below a 2 eV barrier, 1 nm wide. Quote kappa, the prefactor, the exponential, and T.', solution: [
          'Sol. Split: kappa, prefactor, exponential, product.',
          'Kappa: sqrt(2 m_e (1 eV))/hbar with the shortfall V0 − E = 1 eV — the engine pins kappa = 5.122 nm⁻¹.',
          'Prefactor: 16(E/V0) = 16 × (1/2) = 8 — algebra, nothing more.',
          'Exponential: exp(−2 kappa a) = exp(−2 × 5.122 × 1) = exp(−10.244) = 3.55e-05.',
          'Product: T = 8 × 3.55e-05 = 2.8390e-04 — about one crossing attempt in 3522 succeeds.',
          'Sanity: drop the prefactor and T stays of order 1e-05; double the width and it falls to 1.006e-08 — the exponent, not the 8, is the physics.',
        ], answer: 'kappa = 5.122 nm⁻¹; T = 16(E/V0)·exp(−2 kappa a) = 8 × 3.55e-05 = 2.8390e-04 — one in about 3522 crosses.' },
        { q: 'Quote the speed of the 4.784 MeV Ra-226 alpha and its fraction of c, and verify the nonrelativistic treatment is honest.', solution: [
          'Sol. Split: the rest-energy check, then the speed, then the fraction.',
          'Rest energy of the alpha: m_alpha c² = about 3727 MeV — the 4.784 MeV kinetic energy is 0.13 percent of it, so nonrelativistic mechanics is honest.',
          'Speed: v = sqrt(2 × 4.784e6 eV × 1.602e-19 J/eV / 6.6447e-27 kg) — the engine pins v = 1.5186e7 m/s.',
          'Fraction of light: v/c = 0.05067 — the alpha crawls at five percent of c.',
          'Why it matters: the Gamow exponent G = 2π Z_d Z_alpha alpha c/v carries 1/v — the slowness is exactly what makes G enormous and the decay patient.',
          'Check the kinetic energy: m v²/2 returns 4.784 MeV — the register closes on itself.',
        ], answer: 'v = 1.5186e7 m/s = 0.05067 c — nonrelativistic (KE is 0.13 percent of the 3727 MeV rest energy), and the 1/v in G is what makes the barrier so expensive.' },
        { q: 'The ammonia clock: convert the 0.7933 cm⁻¹ inversion splitting to a frequency in GHz, an energy in eV, and a wavelength in cm.', solution: [
          'Sol. Split: wavenumber to frequency, frequency to energy, then the wavelength check.',
          'Frequency: nu = c × 0.7933 cm⁻¹ = 2.379e10 Hz = 23.79 GHz — the nitrogen flips 23.79 billion times per second.',
          'Energy: E = h × nu = 9.84e-05 eV — about one 2500th of the 2020 cm⁻¹ barrier above.',
          'Wavelength: lambda = c/nu = 1.26 cm — the classic microwave band, the maser\u2019s plumbing size.',
          'Read the physics: the flip is tunnelling through the 24.15 kJ/mol wall, not climbing it — the classical bend clock at 950 cm⁻¹ runs 1197x faster and crosses nothing.',
          'So one pinned wavenumber prices a clock, an energy and a wavelength — the register speaks all three currencies.',
        ], answer: '0.7933 cm⁻¹ → 23.79 GHz = 9.84e-05 eV at lambda = 1.26 cm; the tunnelling flip, 1197x slower than the classical bend.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Gamow exponent G for the Ra-226 alpha (Z_d = 86, E = 4.784 MeV) and quote G/2, stating what each factor contributes.', solution: [
          'Sol. Split: the speed, then G, then the honest exponent.',
          'Speed of the 4.784 MeV alpha: v = 1.5186e7 m/s (0.05067 c) — pinned by the engine.',
          'G = 2π × Z_d × Z_alpha × alpha × c/v = 2π × 86 × 2 × 7.2974e-3 × c/v.',
          'The arithmetic lands at G = 155.75 — the full exponential the decay rate carries.',
          'The honest WKB exponent on the transmission is G/2 = 77.88 — the factor of 2 is the same squaring that separates amplitude from probability in section 1.',
          'Read the charge sensitivity: Z_d enters linearly, so each rung down the chain thins G — the census that follows is priced by it.',
        ], answer: 'G = 155.75 (G/2 = 77.88) for Ra-226; rate ∝ exp(−155.75), with Z_d = 86 and the alpha\u2019s 0.05067 c slowness doing the damage.' },
        { q: 'Build the Coulomb barrier top for Ra-226: from R = 1.2 × $222^{1/3}$ fm to V in MeV, and confront it with the alpha energy.', solution: [
          'Sol. Split: the radius rule, the barrier top, the confrontation.',
          'Radius rule: R = 1.2 × $222^{1/3}$ fm — the engine pins R = 7.24 fm for the daughter Rn-222.',
          'Barrier top: V(R) = 2 × Z_d × 1.439965 MeV·fm / R = 2 × 86 × 1.439965 / 7.24.',
          'The engine pins V_top = 34.20 MeV.',
          'Confrontation: the alpha carries 4.784 MeV — the wall is 7.1 times taller than the projectile.',
          'Verdict: classically impossible by a factor of 7.1 in energy; quantum mechanically the crossing is priced by exp(−G/2) — and 1600 years is what that price buys.',
        ], answer: 'R = 7.24 fm; V_top = 34.20 MeV against the 4.784 MeV alpha — a wall 7.1x the projectile, crossable only by tunnelling.' },
        { q: 'The chain census (solution figure attached): quote the half-life and alpha energy of Ra-226, Po-218 and Po-214, convert the Ra-226 half-life to seconds, and compute the observed Ra-226/Po-214 half-life ratio.', figures: [{ caption: 'The chain timeline: Ra-226 (4.784 MeV, 1600 y) → Po-218 (6.115 MeV, 3.10 min  ) → Po-214 (7.833 MeV, 164.3 μs) — three clocks on one exponential law.', svg: qchemMSol3() }], solution: [
          'Sol. Split: the three clocks, the conversion, the ratio.',
          'Ra-226 → Rn-222: E_alpha = 4.784 MeV, T½ = 1600 y — the grandparent clock.',
          'Po-218 → Po-214: E_alpha = 6.115 MeV, T½ = 3.10 min   = 186 s.',
          'Po-214 → Pb-210: E_alpha = 7.833 MeV, T½ = 164.3 microseconds — the sprinter.',
          'Conversion: 1600 y × 3.156e7 s/y = 5.05e10 s.',
          'Ratio: 5.05e10 / 1.643e-4 = 3.073e14 — fourteen orders of magnitude across three nuclides of one decay family, as the solution figure lays out on one timeline.',
        ], answer: '1600 y (4.784 MeV) : 3.10 min   (6.115 MeV) : 164.3 μs (7.833 MeV); Ra-226/Po-214 = 5.05e10 s / 1.643e-4 s = 3.073e14.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The alpha-honesty (solution figure attached): from delta-G = 39.76 compute the naive-Gamow Ra-226/Po-214 rate ratio, compare it with the observed half-life ratio, and name the corrections that close the gap.', figures: [{ caption: 'The G-comparison bars: G = 155.75 / 134.48 / 115.99 for Ra-226 / Po-218 / Po-214, with the delta-G = 39.76 bracket — the naive exp(delta-G) = 1.689e17 against the observed 3.073e14.', svg: qchemMSol2() }], solution: [
          'Sol. Split: the model ratio, the observed ratio, the overprice, the corrections.',
          'Naive model: rate ratio = exp(delta-G) = exp(39.76) = 1.689e17 — the model\u2019s promise.',
          'Observed: the half-life ratio is 3.073e14, and rates invert half-lives — so the observed RATE ratio is 3.073e14 too.',
          'Overprice: 1.689e17 / 3.073e14 = about 550 — the naive model overprices the speed-up by ~550x.',
          'Correction one, the finite nuclear radius: the barrier starts at R = 7.24 fm, not at r = 0 where 1/r diverges — the honest WKB tail is thinner.',
          'Correction two, pre-formation: the alpha must exist pre-assembled inside the parent, a factor well below unity on every assault.',
          'The solution figure bars the three G values with the delta-G bracket: the exponential owns fourteen orders, the two corrections own the remaining two-to-three.',
        ], answer: 'exp(39.76) = 1.689e17 vs 3.073e14 observed — a ~550x overprice, closed by the finite nuclear radius (R = 7.24 fm) and the alpha pre-formation factor.' },
        { q: 'The Geiger-Nuttall line: quote the two slopes across the Ra-226 chain and explain why log T-half falls almost linearly in 1/sqrt(E_alpha).', solution: [
          'Sol. Split: the two legs, then the mechanism.',
          'Leg one (Ra-226 → Po-218): slope 280.5. Leg two (Po-218 → Po-214): slope 393.8 — the engine pins both.',
          'Same order of magnitude, not identical — each nuclide hands the alpha a different daughter charge (86, 84, 82) and the Z-correction rides as the residual.',
          'Mechanism: ln T-half carries G/2, and G = 2π Z_d Z_alpha alpha c/v varies as 1/v — that is, as 1/sqrt(E_alpha).',
          'So log T-half against 1/sqrt(E) is an almost-straight line: higher alpha energy, thinner exponent, exponentially faster clock.',
          'Exam read: 4.784 MeV buys 1600 years; 6.115 MeV buys 186 s; 7.833 MeV buys 164.3 microseconds — the line trades energy for time at an exchange rate the exponential sets.',
        ], answer: 'Slopes 280.5 and 393.8 — same order; the linearity is G ∝ 1/v ∝ 1/sqrt(E) inherited by ln T-half, with the daughter-charge correction riding as the residual.' },
        { q: 'The STM cumulative ladder (solution figure attached): compute the transmission at 1, 2, 3 and 4 Å of gap at the 4 eV register, and read off what each extra Å does to the current.', figures: [{ caption: 'The STM gap with its decay tails: the tip one atom wide, the ≈1 Å gap, the evanescent wave falling 1/e per 0.976 Å — and the law I ∝ exp(−2 kappa a) with T per Å = 0.1286.', svg: qchemMSol1() }], solution: [
          'Sol. Split: the four gaps, the per-Å pattern, the verdict.',
          'T(1 Å) = 0.1286 — the working gap, the engine\u2019s pinned per-Å transmission.',
          'T(2 Å) = 0.1286² = 1.65e-02; T(3 Å) = 2.13e-03; T(4 Å) = 2.73e-04.',
          'Cumulative cuts from the working gap: x7.78 at 2 Å, x60.5 at 3 Å, x471 at 4 Å — the same 7.78x repeating, multiplied.',
          'The solution figure shows why: the evanescent amplitude falls 1/e per 0.976 Å, so every Å of gap is roughly one more full extinction of the amplitude, and the current squares it.',
          'Verdict: the current is a fanatically sensitive gap ruler — atoms are mountains in exp(−2 kappa a) currency, which is the whole resolution story.',
        ], answer: 'T = 0.1286 / 1.65e-02 / 2.13e-03 / 2.73e-04 at 1 / 2 / 3 / 4 Å — each extra Å cuts the current x7.78 (cumulative x60.5, x471): atomic resolution from one exponential.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The clock ratio: the classical umbrella bend of ammonia runs at about 950 cm⁻¹ while the tunnelling clock runs at 0.7933 cm⁻¹. Compute the ratio and state what closes the gap between the two clocks.', solution: [
          'Sol. Split: two clocks, one ratio, one mechanism.',
          'Classical bend clock: 950 cm⁻¹ — the frequency of the umbrella vibration if the flip had to climb.',
          'Tunnelling clock: 0.7933 cm⁻¹ — the inversion splitting, the rate at which the molecule actually flips.',
          'Ratio: 950 / 0.7933 = 1197 — the classical clock runs 1197 times faster, and crosses nothing.',
          'The closer of the gap: the molecule tunnels the 2020 cm⁻¹ (24.15 kJ/mol) wall instead of climbing it — the split is set by kappa and the barrier width, not by thermal energy.',
          'Consequence: the flip survives cooling — a tunnelling clock does not stop when the thermal ladder is taken away, which is why cold ammonia clouds still shine at 23.79 GHz.',
        ], answer: '950 / 0.7933 = 1197x; the molecule tunnels the 24.15 kJ/mol barrier instead of climbing it, so the clock runs on kappa, not on temperature.' },
        { q: 'The ammonia maser: explain why the 9.84e-05 eV doublet makes stimulated emission at 23.79 GHz practical, and quote the wavelength the cavity must be built for.', solution: [
          'Sol. Split: the doublet, the sorting, the cavity, the legacy.',
          'The doublet: psi_s and psi_a of the inversion motion differ by 9.84e-05 eV = h × 23.79 GHz — a tiny, sharp, engine-pinned gap.',
          'Sorting: because the split is so small, an inhomogeneous electric field easily deflects molecules in the upper doublet member away from the lower — a beam enriched in the upper state is easy to make.',
          'Stimulated emission: send the enriched beam into a cavity tuned to 23.79 GHz and the upper-state molecules radiate coherently into it — amplification, the maser.',
          'Wavelength: lambda = c/nu = 1.26 cm — microwave plumbing, not optics; the first maser (1954) ran exactly this line.',
          'Legacy: the tunnelling doublet became the most stable clock of its era — barrier penetration promoted from decay physics to precision metrology.',
        ], answer: 'The 9.84e-05 eV doublet is easy to invert by field sorting and radiates coherently at 23.79 GHz; the cavity is built for lambda = 1.26 cm.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the complete alpha-decay essay: barrier top, Gamow exponent, the chain census, the naive-model honesty, and the corrections that close it. Every number must be the engine-pinned value.', solution: [
          'Sol. Split: barrier, exponent, census, honesty, corrections.',
          'Barrier: R = 1.2 × $222^{1/3}$ = 7.24 fm; V_top = 2 × 86 × 1.439965/7.24 = 34.20 MeV against the 4.784 MeV alpha — classically impossible by 7.1x.',
          'Exponent: v = 1.5186e7 m/s (0.05067 c); G = 2π Z_d Z_alpha alpha c/v = 155.75; the transmission carries exp(−G/2) with G/2 = 77.88.',
          'Census: Ra-226 1600 y (5.05e10 s), Po-218 3.10 min   (186 s), Po-214 164.3 microseconds; observed Ra-226/Po-214 half-life ratio 3.073e14.',
          'Honesty: the naive model prices exp(delta-G) = exp(39.76) = 1.689e17 — an overprice of about 550x against the observed 3.073e14.',
          'Corrections: the finite nuclear radius (the barrier starts at 7.24 fm, not r = 0) and the alpha pre-formation factor close the gap; the exponential owns fourteen orders, structure owns the last two-to-three.',
          'Moral: the Geiger-Nuttall line (slopes 280.5, 393.8) is the law\u2019s face; the 550x residue is where nuclear structure lives — say both, in that order, for full marks.',
        ], answer: 'Wall 34.20 MeV vs 4.784 MeV; G = 155.75; census 1600 y / 3.10 min   / 164.3 μs; naive 1.689e17 vs observed 3.073e14 — ~550x closed by the finite radius and pre-formation.' },
        { q: 'The STM design essay: from kappa to the feedback loop — why the exponential makes the microscope honest about distance, and what it demands in return.', solution: [
          'Sol. Split: kappa, the law, the loop, the demands.',
          'Register: kappa = 1.0244e10 m⁻¹ at the 4 eV work function; decay length 0.976 Å — one atomic radius per e-fold.',
          'Law: I ∝ exp(−2 kappa a); per extra 1 Å the transmission multiplies by 0.1286 — the current cuts x7.78, x60.5 by 3 Å, x471 by 4 Å.',
          'Sensitivity: a 0.1 Å drift moves the current about 23 percent — the exponential converts picometres into percent, the conversion every feedback loop needs.',
          'Loop: hold the current constant, and the tip\u2019s height traces the surface\u2019s electron density at atomic resolution — atoms are mountains in this currency.',
          'Demands: the same exponential punishes any gap contamination — clean tips, pristine vacuum, vibration isolation; a stray protrusion fakes an atom as easily as a real one makes contrast.',
          'Close the loop with section 1: the STM is the evanescent wave of Figure F1 charged with a bias voltage — the craft\u2019s purest instrument.',
        ], answer: 'kappa = 1.0244e10 m⁻¹; I ∝ exp(−2 kappa a) cuts x7.78 per Å and ~23 percent per 0.1 Å — constant-current feedback turns that into picometre rulership, at the price of clean tips and vacuum.' },
      ] },
    ] },
  ],
}
