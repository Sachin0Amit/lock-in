import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 1.2 "Bohr's Chemical Seed"
 * Quantum Chemistry ch.1 'The Chemical Origins of Quantum' — the book's
 * FIRST written chapter (EXAM-GAP LANE RUN 9, the ALL-SUBJECTS rotation
 * slot 10: chemistry/quantum-chemistry; run 8 was physics/modern-physics,
 * consecutive-subjects law holds). Prereq: lesson 1.1 (seat A,
 * 'qchem-the-crisis-registers').
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch01-wip/pin_check_qchem1.py (GREEN 128/128, run
 * before any prose). Official ground that fire: the GATE CY 2026 syllabus
 * quantum register, the CSIR-NET chemical-sciences syllabus, NIST CODATA
 * 2018 constants, and the NIST hydrogen ionization energy. LAW: ENGINE
 * WINS OVER PROSE — no number outside the register. STUDY-NEVER-REPRODUCE:
 * every figure, Illustration, quiz item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton -> figures -> prose -> quiz -> exercises,
 * engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const cB = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions, Lyman arrows
  tealInk: '#334155', // slate ink text (titles)
  amber: '#d97706', // connectors, ticks, Balmer arrows
  orange: '#7c3aed', // accent — highlights, key values, Paschen arrows
  red: '#dc2626', // refusal / limits / the classical path
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  panel2: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const fB = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rB = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemB SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const qchemBTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cB.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rB(x)}" y="${rB(y)}" font-family="${fB}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemBLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cB.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rB(x1)}" y1="${rB(y1)}" x2="${rB(x2)}" y2="${rB(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemBDot = (x: number, y: number, color = cB.ink, r = 3.5): string =>
  `<circle cx="${rB(x)}" cy="${rB(y)}" r="${r}" fill="${color}"/>`

const qchemBRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rB(x)}" y="${rB(y)}" width="${rB(w)}" height="${rB(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemBArrow = (x1: number, y1: number, x2: number, y2: number, color = cB.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemBLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rB(x2)},${rB(y2)} ${rB(bx + px * 4.5)},${rB(by + py * 4.5)} ${rB(bx - px * 4.5)},${rB(by - py * 4.5)}" fill="${color}"/>`
}

const qchemBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned physics for seat B's figures (mirrors pin_check_qchem1.py) */
const a0B = 5.29177210903e-11 // m, CODATA Bohr radius
const RHB = 10967758.34 // m^-1, hydrogen Rydberg (reduced mass)
const E1B = 13.598287264 // eV, Bohr E_1 with reduced mass (register L05)
const alphaB = 7.2973525693e-3 // fine-structure constant
const cBspeed = 299792458 // m/s, exact

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the energy ladder: n = 1..6 at -13.5983/n^2 eV, series arrows */
const qchemBFig1 = (): string => {
  const p: string[] = []
  const x0 = 100, x1 = 560, y0 = 372, Hp = 306, Emin = -14.8, Emax = 1.4
  const y = (E: number): number => y0 - ((E - Emin) / (Emax - Emin)) * Hp
  // gridlines at 0, -4, -8, -12
  for (const E of [0, -4, -8, -12]) {
    p.push(qchemBLine(x0, y(E), x1, y(E), cB.faint, 1, '3 4'))
    p.push(qchemBTxt(x0 + 6, y(E) + 4, E === 0 ? '0' : `−${Math.abs(E)}`, 9.5, cB.mid, 'start'))
  }
  p.push(qchemBLine(x0, 66, x0, y0, cB.ink, 2.2))
  p.push(qchemBTxt(110, 396, 'energy (eV)', 11.5, cB.ink, 'start'))
  // the six rungs
  const En = [1, 2, 3, 4, 5, 6].map((n) => ({ n, E: -E1B / (n * n) }))
  for (const { n, E } of En) p.push(qchemBLine(x0, y(E), x1, y(E), cB.ink, 2.4))
  // inline labels for n = 1, 2 (left side)
  p.push(qchemBTxt(92, y(-E1B) + 4, 'n = 1', 11, cB.tealInk, 'end', '700'))
  p.push(qchemBTxt(92, y(-E1B) + 19, '−13.5983 eV', 10, cB.mid, 'end'))
  p.push(qchemBTxt(92, y(-E1B / 4) + 4, 'n = 2', 11, cB.tealInk, 'end', '700'))
  p.push(qchemBTxt(92, y(-E1B / 4) + 19, '−3.3996 eV', 10, cB.mid, 'end'))
  // stacked labels with leaders for n = 3..6 (crowded near the continuum)
  const slots: Array<[number, number]> = [[3, 118], [4, 98], [5, 80], [6, 62]]
  for (const [n, sy] of slots) {
    const E = -E1B / (n * n)
    p.push(qchemBLine(x1, y(E), 568, sy, cB.mid, 1.2))
    p.push(qchemBTxt(574, sy + 4, `n = ${n},  −${(E1B / (n * n)).toFixed(4)} eV`, 10, cB.tealInk, 'start'))
  }
  // the continuum
  p.push(qchemBLine(x0, y(0), x1, y(0), cB.red, 2, '6 4'))
  p.push(qchemBTxt(330, y(0) - 8, 'E = 0 — the continuum (ionization limit)', 10.5, cB.red, 'middle', '700'))
  // Lyman lane (to n = 1)
  p.push(qchemBArrow(142, y(-E1B / 4), 142, y(-E1B) + 4, cB.teal, 2.4))
  p.push(qchemBArrow(172, y(-E1B / 9), 172, y(-E1B) + 4, cB.teal, 2.2))
  p.push(qchemBTxt(157, 320, 'Lyman', 11, cB.teal, 'middle', '700'))
  p.push(qchemBTxt(157, 334, '(to n = 1)', 9.5, cB.teal, 'middle'))
  // Balmer lane (to n = 2)
  p.push(qchemBArrow(300, y(-E1B / 9), 300, y(-E1B / 4) + 4, cB.amber, 2.4))
  p.push(qchemBArrow(328, y(-E1B / 16), 328, y(-E1B / 4) + 4, cB.amber, 2.2))
  p.push(qchemBArrow(356, y(-E1B / 25), 356, y(-E1B / 4) + 4, cB.amber, 2))
  p.push(qchemBTxt(328, 200, 'Balmer', 11, cB.amber, 'middle', '700'))
  p.push(qchemBTxt(328, 214, '(to n = 2)', 9.5, cB.amber, 'middle'))
  // Paschen lane (to n = 3)
  p.push(qchemBArrow(462, y(-E1B / 16), 462, y(-E1B / 9) + 4, cB.orange, 2.4))
  p.push(qchemBArrow(490, y(-E1B / 25), 490, y(-E1B / 9) + 4, cB.orange, 2))
  p.push(qchemBTxt(476, 146, 'Paschen', 11, cB.orange, 'middle', '700'))
  p.push(qchemBTxt(476, 160, '(to n = 3)', 9.5, cB.orange, 'middle'))
  p.push(qchemBTxt(380, 26, 'THE HYDROGEN ENERGY LADDER: E_n = −13.5983/n² eV', 13, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(380, 45, 'one photon per arrow — radiation only on jumps', 10.5, cB.mid, 'middle'))
  return qchemBSvg(760, 430, 'The hydrogen energy ladder with six levels and the Lyman Balmer and Paschen series arrows', p)
}

/* Fig 2 — the orbit census: r_n (n^2 growth) and v_n (1/n decay) */
const qchemBFig2 = (): string => {
  const p: string[] = []
  // left panel: true-scale concentric orbits
  p.push(qchemBTxt(185, 26, 'RADII: r_n = n² a0', 12.5, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(185, 44, 'true scale 1 : 4 : 9', 10.5, cB.mid, 'middle'))
  const cx = 185, cy = 152
  p.push(`<circle cx="${cx}" cy="${cy}" r="120" fill="none" stroke="${cB.green}" stroke-width="2.6"/>`)
  p.push(`<circle cx="${cx}" cy="${cy}" r="53.3" fill="none" stroke="${cB.teal}" stroke-width="2.4"/>`)
  p.push(`<circle cx="${cx}" cy="${cy}" r="13.3" fill="none" stroke="${cB.amber}" stroke-width="2.6"/>`)
  p.push(qchemBDot(cx, cy, cB.red, 4.5))
  p.push(qchemBTxt(cx, cy + 6, '+e', 12.5, cB.red, 'middle', '700'))
  p.push(qchemBDot(40, 258, cB.amber, 4))
  p.push(qchemBTxt(50, 262, 'n = 1:  0.529177 Å', 10.5, cB.ink, 'start'))
  p.push(qchemBDot(40, 276, cB.teal, 4))
  p.push(qchemBTxt(50, 280, 'n = 2:  2.1167 Å = 4 × a0', 10.5, cB.ink, 'start'))
  p.push(qchemBDot(40, 294, cB.green, 4))
  p.push(qchemBTxt(50, 298, 'n = 3:  4.7626 Å = 9 × a0', 10.5, cB.ink, 'start'))
  // right panel: 1/n speed bars
  p.push(qchemBTxt(580, 26, 'SPEEDS: v_n = αc/n', 12.5, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(580, 44, 'v_1 = αc = 2.187691×10⁶ m/s', 10.5, cB.mid, 'middle'))
  const base = 240, full = 150
  for (let n = 1; n <= 6; n++) {
    const bx = 434 + (n - 1) * 50, bh = full / n
    p.push(qchemBRect(bx, base - bh, 36, bh, cB.panel, cB.green, 1.8))
    p.push(qchemBTxt(bx + 18, base - bh - 8, (2.187691 / n).toFixed(3), 9.5, cB.amber, 'middle'))
    p.push(qchemBTxt(bx + 18, base + 16, `${n}`, 10.5, cB.ink, 'middle'))
  }
  p.push(qchemBLine(420, base, 736, base, cB.ink, 2.2))
  p.push(qchemBTxt(580, 278, 'orbit number n', 11, cB.ink, 'middle'))
  p.push(qchemBTxt(580, 294, 'v_3 = 7.29230×10⁵ m/s = v_1/3 — one third, three times the radius', 10, cB.mid, 'middle'))
  p.push(qchemBTxt(424, 60, 'v (10⁶ m/s)', 10, cB.mid, 'start'))
  return qchemBSvg(760, 310, 'The orbit census: radii growing as n squared and speeds decaying as one over n', p)
}

/* Fig 3 — the hydrogenic ladder: Z = 1, 2, 3 ground states, the Z^2 rule */
const qchemBFig3 = (): string => {
  const p: string[] = []
  const base = 84, scale = 1.62 // px per eV
  p.push(qchemBTxt(360, 26, 'THE HYDROGENIC LADDER: E ∝ Z²', 13, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(360, 45, 'one electron, nuclear charge +Ze — the ground rung steepens as Z²', 10.5, cB.mid, 'middle'))
  p.push(qchemBLine(60, base, 660, base, cB.ink, 2.4))
  p.push(qchemBTxt(660, base - 8, 'E = 0', 10.5, cB.red, 'end', '700'))
  const ions: Array<{ x: number; z: number; tag: string; ev: string; kj: string }> = [
    { x: 140, z: 1, tag: 'Z = 1 (H)', ev: '−13.5983 eV', kj: '1312.0 kJ/mol' },
    { x: 360, z: 2, tag: 'Z = 2 (He⁺)', ev: '−54.3931 eV = 4 × E_H', kj: '5248.1 kJ/mol' },
    { x: 580, z: 3, tag: 'Z = 3 (Li²⁺)', ev: '−122.3846 eV = 9 × E_H', kj: '11808.3 kJ/mol' },
  ]
  for (const io of ions) {
    const d = E1B * io.z * io.z * scale
    p.push(qchemBRect(io.x - 45, base, 90, d, cB.panel, cB.green, 2.2))
    p.push(qchemBTxt(io.x, base - 8, io.tag, 11, cB.tealInk, 'middle', '700'))
    p.push(qchemBTxt(io.x, base + d + 18, io.ev, 10.5, cB.amber, 'middle', '700'))
    p.push(qchemBTxt(io.x, base + d + 34, io.kj, 10, cB.mid, 'middle'))
  }
  // the multiplier rungs
  p.push(qchemBLine(185, base + E1B * 4 * scale, 315, base + E1B * 4 * scale, cB.amber, 1.4, '4 3'))
  p.push(qchemBTxt(250, base + E1B * 4 * scale - 6, '× 4', 11, cB.amber, 'middle', '700'))
  p.push(qchemBLine(405, base + E1B * 9 * scale, 535, base + E1B * 9 * scale, cB.amber, 1.4, '4 3'))
  p.push(qchemBTxt(470, base + E1B * 9 * scale - 6, '× 9', 11, cB.amber, 'middle', '700'))
  p.push(qchemBTxt(360, 330, 'r_n shrinks as a0/Z, v_n grows as Zαc/n — same laws, steeper ladder', 10, cB.mid, 'middle'))
  return qchemBSvg(720, 334, 'The hydrogenic ion ladder with the Z squared rule for helium ion and lithium ion', p)
}

/* Fig 4 — the Balmer strip: alpha/beta/gamma on a wavelength axis + the limit */
const qchemBFig4 = (): string => {
  const p: string[] = []
  const x0 = 70, Wp = 620, y0 = 140, lamMin = 340, lamMax = 720
  const x = (l: number): number => x0 + ((l - lamMin) / (lamMax - lamMin)) * Wp
  p.push(qchemBTxt(380, 26, 'THE BALMER STRIP (n1 = 2): HYDROGEN IN THE VISIBLE', 13, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(380, 44, 'alpha, beta, gamma — and the limit the ladder never reaches', 10.5, cB.mid, 'middle'))
  // the series limit (dashed) and its label
  p.push(qchemBLine(x(364.705), 54, x(364.705), y0, cB.red, 2, '5 4'))
  p.push(qchemBTxt(x(364.705), 46, 'series limit 364.705 nm', 10, cB.red, 'middle', '700'))
  // the three pinned lines
  p.push(qchemBLine(x(656.470), 62, x(656.470), y0, cB.amber, 3.2))
  p.push(qchemBTxt(x(656.470), 54, 'α 656.470', 10.5, cB.amber, 'middle', '700'))
  p.push(qchemBLine(x(486.274), 88, x(486.274), y0, cB.teal, 2.8))
  p.push(qchemBTxt(x(486.274), 80, 'β 486.274', 10.5, cB.teal, 'middle', '700'))
  p.push(qchemBLine(x(434.173), 104, x(434.173), y0, cB.orange, 2.6))
  p.push(qchemBTxt(x(434.173), 96, 'γ 434.173', 10.5, cB.orange, 'middle', '700'))
  // the crowding arrow: gamma toward the limit
  p.push(qchemBArrow(x(434.173) - 4, 112, x(384) , 112, cB.mid, 1.6, '3 3'))
  p.push(qchemBTxt(x(400), 124, 'lines crowd as n2 climbs', 9.5, cB.mid, 'middle'))
  // axis
  p.push(qchemBArrow(x0, y0, x0 + Wp + 10, y0, cB.ink, 2.2))
  for (const l of [400, 500, 600, 700]) {
    p.push(qchemBLine(x(l), y0, x(l), y0 + 6, cB.mid, 1.6))
    p.push(qchemBTxt(x(l), y0 + 22, `${l}`, 10.5, cB.mid, 'middle'))
  }
  p.push(qchemBTxt(380, y0 + 44, 'wavelength (nm) — vacuum', 11.5, cB.ink, 'middle'))
  p.push(qchemBTxt(x0, 122, 'shorter λ', 10, cB.mid, 'start'))
  p.push(qchemBTxt(x0 + Wp, 122, 'longer λ', 10, cB.mid, 'end'))
  return qchemBSvg(760, 210, 'The Balmer strip with alpha beta gamma lines and the 364.705 nanometre series limit', p)
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (rebuilt from each solution's own numbers)  */
/* ------------------------------------------------------------------ */

/* Sol Fig A — the ladder panel: the Lyman-alpha jump 2 -> 1 */
const qchemBFig5 = (): string => {
  const p: string[] = []
  const xL = 120, xR = 420, y0 = 210, Hp = 170, Emin = -14.4, Emax = 0.6
  const y = (E: number): number => y0 - ((E - Emin) / (Emax - Emin)) * Hp
  p.push(qchemBTxt(320, 24, 'LYMAN ALPHA: THE 2 → 1 JUMP', 12.5, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(320, 42, '13.598287264 × (1 − 1/4) eV from the ladder', 10.5, cB.mid, 'middle'))
  p.push(qchemBLine(xL, y(0), xR, y(0), cB.faint, 1.4, '5 4'))
  p.push(qchemBTxt(xR + 8, y(0) + 4, 'E = 0', 9.5, cB.mid, 'start'))
  for (const [n, lbl] of [[3, 'E_3 = −1.5109 eV'], [2, 'E_2 = −3.3996 eV'], [1, 'E_1 = −13.5983 eV']] as Array<[number, string]>) {
    const E = -E1B / (n * n)
    p.push(qchemBLine(xL, y(E), xR, y(E), cB.ink, 2.4))
    p.push(qchemBTxt(xL - 6, y(E) + 4, lbl, 10, n === 1 ? cB.tealInk : cB.mid, 'end', n === 1 ? '700' : '600'))
    p.push(qchemBTxt(xR + 8, y(E) + 4, `n = ${n}`, 10, cB.tealInk, 'start'))
  }
  p.push(qchemBArrow(190, y(-E1B / 4), 190, y(-E1B) + 4, cB.teal, 2.6))
  p.push(qchemBTxt(206, 130, 'hν = E_2 − E_1', 11, cB.amber, 'start', '700'))
  p.push(qchemBTxt(206, 148, '= 10.19872 eV', 11.5, cB.amber, 'start', '700'))
  p.push(qchemBTxt(206, 166, 'λ = 121.568 nm', 10, cB.mid, 'start'))
  return qchemBSvg(640, 240, 'Lyman alpha jump panel with photon energy 10.19872 electronvolts', p)
}

/* Sol Fig B — the hydrogenic panel: Z = 1, 2, 3 ground states for solutions */
const qchemBFig6 = (): string => {
  const p: string[] = []
  const base = 96, scale = 1.35 // px per eV
  p.push(qchemBTxt(320, 26, 'THE Z² LADDER (SOLUTION): E_1(Z) = Z² × 13.598287264 eV', 12, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(320, 44, 'the hydrogenic scaling the exercises price', 10.5, cB.mid, 'middle'))
  p.push(qchemBLine(60, base, 580, base, cB.ink, 2.2))
  const ions: Array<{ x: number; z: number; ev: string; kj: string }> = [
    { x: 135, z: 1, ev: '13.5983 eV', kj: '1312.0 kJ/mol' },
    { x: 305, z: 2, ev: '54.3931 eV', kj: '5248.1 kJ/mol' },
    { x: 475, z: 3, ev: '122.3846 eV', kj: '11808.3 kJ/mol' },
  ]
  for (const io of ions) {
    const d = E1B * io.z * io.z * scale
    p.push(qchemBRect(io.x - 35, base, 70, d, cB.panel, cB.green, 2))
    p.push(qchemBTxt(io.x, base - 8, `Z = ${io.z}`, 10.5, cB.tealInk, 'middle', '700'))
    p.push(qchemBTxt(io.x, base + d + 16, io.ev, 10, cB.amber, 'middle', '700'))
    p.push(qchemBTxt(io.x, base + d + 31, io.kj, 9.5, cB.mid, 'middle'))
  }
  p.push(qchemBLine(170, base + E1B * 4 * scale, 270, base + E1B * 4 * scale, cB.amber, 1.4, '4 3'))
  p.push(qchemBTxt(220, base + E1B * 4 * scale - 6, '× 4', 10.5, cB.amber, 'middle', '700'))
  p.push(qchemBLine(340, base + E1B * 9 * scale, 440, base + E1B * 9 * scale, cB.amber, 1.4, '4 3'))
  p.push(qchemBTxt(390, base + E1B * 9 * scale - 6, '× 9', 10.5, cB.amber, 'middle', '700'))
  return qchemBSvg(640, 300, 'Hydrogenic Z squared ladder panel with helium ion and lithium ion ground states', p)
}

/* Sol Fig C — the strip panel: where a computed line lands on the census */
const qchemBFig7 = (): string => {
  const p: string[] = []
  const x0 = 60, Wp = 560, y0 = 150, lamMin = 340, lamMax = 700
  const x = (l: number): number => x0 + ((l - lamMin) / (lamMax - lamMin)) * Wp
  p.push(qchemBTxt(330, 24, 'THE BALMER STRIP: WHERE THE ARITHMETIC LANDS', 12.5, cB.tealInk, 'middle', '700'))
  p.push(qchemBTxt(330, 42, 'vacuum wavelengths from R_H = 10967758.34 m⁻¹', 10.5, cB.mid, 'middle'))
  p.push(qchemBLine(x(364.705), 56, x(364.705), y0, cB.red, 2, '5 4'))
  p.push(qchemBTxt(x(364.705), 48, 'series limit 364.705 nm', 9.5, cB.red, 'middle', '700'))
  p.push(qchemBLine(x(434.173), 108, x(434.173), y0, cB.orange, 2.4))
  p.push(qchemBTxt(x(434.173), 100, 'γ 434.173', 9.5, cB.orange, 'middle'))
  p.push(qchemBLine(x(486.274), 92, x(486.274), y0, cB.teal, 2.6))
  p.push(qchemBTxt(x(486.274), 84, 'β 486.274', 9.5, cB.teal, 'middle'))
  p.push(qchemBLine(x(656.470), 70, x(656.470), y0, cB.amber, 3))
  p.push(qchemBDot(x(656.470), y0, cB.orange, 5))
  p.push(qchemBTxt(x(656.470), 62, 'α 656.470', 10, cB.amber, 'middle', '700'))
  p.push(qchemBArrow(x0, y0, x0 + Wp + 10, y0, cB.ink, 2.2))
  for (const l of [400, 500, 600]) {
    p.push(qchemBLine(x(l), y0, x(l), y0 + 6, cB.mid, 1.6))
    p.push(qchemBTxt(x(l), y0 + 22, `${l}`, 10, cB.mid, 'middle'))
  }
  p.push(qchemBTxt(330, y0 + 44, 'wavelength (nm) — vacuum', 11, cB.ink, 'middle'))
  return qchemBSvg(660, 210, 'The Balmer strip panel with the computed 656.470 nanometre line', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemB: Lesson = {
  id: 'qchem-bohrs-chemical-seed',
  number: '1.2',
  title: "Bohr's Chemical Seed",
  concepts: [
    'Bohr model', 'stationary state', 'angular momentum quantization', 'Bohr radius',
    'Rydberg constant', 'spectral series', 'hydrogenic ion', 'ionization energy',
  ],
  objectives: [
    'state the three Bohr postulates formally and identify the radiation clause as the break with classical electrodynamics',
    'derive the radius, speed and energy ladder of the stationary states from force balance plus L = n ħ, and recite the pinned census values (a0, r_2, r_3, v_1, v_3, E_1)',
    'run the Rydberg-formula arithmetic to produce the pinned spectral census: Lyman, Balmer, Paschen, Brackett and Pfund wavelengths, photon energies and series limits',
    'apply the Z² scaling to hydrogenic ions (He⁺, Li²⁺) in eV and kJ/mol, and compute the Pickering coincidences on the hydrogen Balmer ladder',
    'connect the ladder to chemistry: the ionization-energy reading, the reduced-mass honesty (R_inf vs R_H, the 1.08e-5 gap), and the 1312.0 kJ/mol currency',
  ],
  prerequisites: ['qchem-the-crisis-registers'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'nist-h-ionization'],
  blocks: [
    { kind: 'heading', text: "Bohr's Three Postulates" },
    { kind: 'para', text: "Lesson 1.1 left the quantum in an uncomfortable position. The crisis registers — the photoelectric effect and the heat capacity of solids — had pinned energy quantisation to the EXCHANGE of radiation: light delivered energy in packets of $h\\nu$, and lattice vibrations stored it in quanta. What the registers had not touched was the atom itself. In 1913 the Danish physicist Niels Bohr published the trilogy On the Constitution of Atoms and Molecules — three papers the literature calls the Great Model — and did what no one had dared: he took Planck's constant INSIDE the atom, made it the law of the electron's motion, and derived the spectrum of hydrogen from first principles. The setting could not have been simpler: one electron of charge $-e$ and mass $m_e$ circling one proton of charge $+e$, bound by the Coulomb attraction, with nothing else in the universe to complicate the bookkeeping." },
    { kind: 'para', text: "Bohr built the model on three postulates, stated here in the formal register the rest of the chapter will use. First, the stationary states. An electron of the hydrogen atom is said to occupy a stationary state if its total energy $E$ is one of a discrete set of values $E_1, E_2, E_3, \\ldots$, and while it remains in that state it does not radiate — although a charged particle on a circular orbit is, by Maxwell's electrodynamics, a guaranteed and continuous radiator. Thus $E = E_n$ permits the motion, and the classical radiation reaction is suspended exactly as long as the electron holds that energy. This is the postulate that buys the atom its existence: without it, the classical electron spirals into the nucleus in a fraction of a nanosecond." },
    { kind: 'para', text: "Second, the quantization of angular momentum. Of all the circular orbits Newton and Coulomb permit, the stationary states are those whose angular momentum $L$ is an integer multiple of the reduced Planck constant. The electron is said to move in an allowed orbit if and only if $L = m_e v r = n\\hbar$, with $n$ a positive integer and $\\hbar = h/2\\pi = 1.054571817\\times10^{-34}$ J s. The integer $n$ — the principal quantum number — labels the stationary states from here to the end of the chapter: every radius, every speed, every energy, every wavelength is a function of $n$." },
    { kind: 'para', text: "Third, the radiation clause. Radiation is emitted only when the electron jumps between stationary states. An electron in a state of energy $E_i$ is said to make a transition to a state of energy $E_f$ (with $E_i > E_f$) if it emits one quantum of frequency $\\nu$ carrying away the difference; the reverse jump absorbs one quantum. Thus the emitted frequency obeys $h\\nu = E_i - E_f$ — the frequency condition. Radiation is an EVENT in this model, never a process: nothing comes out while the electron waits on its rung, and everything comes out in the jump." },
    { kind: 'callout', tone: 'definition', title: 'The frequency condition, formally', text: "A transition between stationary states $E_i$ and $E_f$ ($E_i > E_f$) is said to emit radiation of frequency $\\nu$ if and only if $h\\nu = E_i - E_f$; a transition the other way absorbs radiation of the same frequency. Thus the spectrum is a ledger of energy differences — every spectral line is the arithmetic of two rungs, and no rung radiates by itself." },
    { kind: 'terms', items: [
      { term: 'Bohr model', def: "the 1913 quantized-orbit model of one-electron atoms: stationary states, angular momentum $L = n\\hbar$, radiation only on jumps — the first theory to derive a spectrum from first principles" },
      { term: 'stationary state', def: "one of the discrete energy states $E_n$ in which the electron persists without radiating; classical electrodynamics is suspended inside them" },
      { term: 'angular momentum quantization', def: "the postulate that the orbiting electron's angular momentum takes only the values $L = n\\hbar$ ($n = 1, 2, 3, \\ldots$), with $\\hbar = 1.054571817\\times10^{-34}$ J s" },
      { term: 'principal quantum number', def: "the integer $n$ labelling the stationary states; the ladder's shape is $E_n$ proportional to $-1/n^2$" },
      { term: 'Bohr radius', def: "the $n = 1$ orbit radius, $a_0 = 4\\pi\\varepsilon_0\\hbar^2/(m_e e^2) = 5.29177210903\\times10^{-11}$ m $= 0.529177$ Å — the atomic length unit" },
      { term: 'Rydberg constant', def: "the wavenumber scale of the hydrogen spectrum: $R_H = 10967758.34$ m⁻¹ for hydrogen; $R_{inf} = 10973731.568160$ m⁻¹ for the fixed-nucleus (bare-mass) limit" },
      { term: 'spectral series', def: "a family of lines sharing one lower level $n_1$: Lyman ($n_1 = 1$), Balmer ($n_1 = 2$), Paschen ($n_1 = 3$), Brackett ($n_1 = 4$), Pfund ($n_1 = 5$)" },
      { term: 'frequency condition', def: "Bohr's radiation rule: $h\\nu = E_i - E_f$ on a jump; the spectrum is the arithmetic of energy differences" },
      { term: 'hydrogenic ion', def: "a one-electron system with nuclear charge $+Ze$ — H, He⁺, Li²⁺ — for which the Bohr ladder is exact with energies scaled by $Z^2$" },
      { term: 'ionization energy', def: "the energy lifting the electron from its ground state to the continuum $E = 0$: 13.598287264 eV = 1312.0 kJ/mol for hydrogen in Bohr's arithmetic (NIST: 13.598434599702 eV)" },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: "GATE CY 2026's chemistry syllabus and the CSIR-NET chemical-sciences syllabus both carry the Bohr model as standing ground: postulate statements, the radius and energy arithmetic, series identification, hydrogenic ions. The questions are formula-fast — radius ratios, $Z^2$ scalings, series limits, kJ/mol conversions — and each is one line of the ladder arithmetic this lesson derives. Master the ladder and every exam variant reduces to it." },
    { kind: 'para', text: "Three postulates plus Newton plus Coulomb: that is the entire equipment. Nothing else is assumed and everything else is derived — the radii, the speeds, the energies, the spectral wavelengths, the ionization energy, the whole ladder. The next section walks the derivation the way the examiners price it: force balance, the quantization clause, then the rungs one by one." },

    { kind: 'heading', text: 'The Radius and Energy Ladder' },
    { kind: 'para', text: "The mechanical core is one sentence: the Coulomb attraction supplies the centripetal force. For an electron of speed $v$ on an orbit of radius $r$ around a nucleus of charge $+Ze$, $\\frac{m_e v^2}{r} = \\frac{Ze^2}{4\\pi\\varepsilon_0 r^2}$ — one relation between two unknowns, so the classical atom owns a continuum of possible orbits. The quantization postulate supplies the second relation, $m_e v r = n\\hbar$, and the pair solves cleanly. The full walk is the centerpiece of the chapter; every later section spends its results." },
    { kind: 'derivation', title: 'The Bohr ladder: radius, speed and energy of the nth orbit', statement: "Derive the radius, speed and energy of the $n$th stationary state of a hydrogenic ion of nuclear charge $+Ze$, and show that the energies form the ladder $E_n$ proportional to $-1/n^2$.", steps: [
      { label: 'Force balance', explanation: "The Coulomb attraction is the centripetal force: $\\frac{m_e v^2}{r} = \\frac{Ze^2}{4\\pi\\varepsilon_0 r^2}$ — one relation between the two unknowns $v$ and $r$; the classical atom is still a continuum here." },
      { label: 'Quantization closes the system', explanation: "The postulate $m_e v r = n\\hbar$ is the second relation. Write $v = n\\hbar/(m_e r)$ from it and substitute into the force balance to eliminate $v$ in favour of $r$." },
      { label: 'The radius', explanation: "The substitution gives $r_n = \\frac{n^2 a_0}{Z}$ with $a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2}$. Evaluating the constants: $a_0 = 5.29177210903\\times10^{-11}$ m $= 0.529177$ Å — the Bohr radius, and with it the size of the hydrogen atom." },
      { label: 'The speed', explanation: "Back-substitute into the quantization clause: $v_n = \\frac{Z\\alpha c}{n}$, where $\\alpha = \\frac{e^2}{4\\pi\\varepsilon_0\\hbar} = \\frac{1}{137.036}$ is the fine-structure constant. The ground-state speed is $v_1 = \\alpha c = 2.187691\\times10^6$ m/s — fast, but only 0.73% of light speed." },
      { label: 'The energy', explanation: "The total energy is $E_n = \\frac{1}{2}m_e v_n^2 - \\frac{Ze^2}{4\\pi\\varepsilon_0 r_n}$. For the $1/r$ Coulomb orbit the virial theorem makes the potential energy $-2$ times the kinetic, so $E_n = -\\frac{Z^2 R_{inf} hc}{n^2}$ before the reduced-mass correction of the next section — one negative ladder, spacing collapsing as $1/n^3$ toward the continuum." },
      { label: 'Verify the census', explanation: "The bare-mass depth of the $n = 1$ rung is $R_{inf} hc = 13.605693123$ eV; the kinetic check $\\frac{1}{2} m_e v_1^2$ returns exactly 13.605693 eV, the bare-mass consistency of the arithmetic; the reduced-mass honesty of the next section brings the quoted ladder value to $E_1 = 13.598287264$ eV." },
    ], result: "$r_n = \\frac{n^2 a_0}{Z}$, $v_n = \\frac{Z\\alpha c}{n}$, $E_n = -\\frac{Z^2 R_H hc}{n^2}$ — the three laws every question in this chapter prices." },
    { kind: 'equation', latex: 'E_n = -\\frac{R_H h c}{n^2} \\qquad \\frac{1}{2} m_e v_n^2 = \\frac{R_H h c}{n^2}', note: 'the energy ladder in Rydberg form: rung n lies $R_H hc/n^2$ below the continuum, and the virial splits it — KE the rung depth, PE twice that below zero' },
    { kind: 'equation', latex: 'a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2} = 5.29177210903\\times10^{-11}\\ \\text{m}', note: 'the Bohr radius from the two postulates — 0.529177 Å, the atomic length unit chemistry still quotes' },
    { kind: 'figure', svg: qchemBFig1(), caption: 'The hydrogen energy ladder, E_n = −13.5983/n² eV. The n = 1 rung lies 13.5983 eV below the continuum; the arrow families are the Lyman (to n = 1), Balmer (to n = 2) and Paschen (to n = 3) series — one photon per arrow, each photon one energy difference.' },
    { kind: 'para', text: "Read the ladder like a staircase. The rungs crowd together as $n$ climbs — the spacing collapses as $1/n^3$, which is why the spectrum shows lines crowding toward each series limit. The radii climb as $n^2$: an atom in orbit $n = 3$ is nine times wider than one in orbit $n = 1$, and near the continuum the atom is enormous — Rydberg atoms kilometres across are laboratory fact. The ladder's zero is the continuum: the electron at rest, infinitely far away, unbound. Ionization is the climb from $n = 1$ all the way to that zero, and the height of the climb is the ionization energy." },
    { kind: 'callout', tone: 'insight', title: 'The virial pair: how one rung splits into three numbers', text: "For the $1/r$ Coulomb orbit the virial theorem fixes the split: PE = $-2$ KE, so $E = $ KE $+$ PE = $-$KE. At $n = 1$ the pinned pair reads KE$_1$ = 13.598287 eV and PE$_1$ = $-27.196575$ eV, summing to $E_1 = -13.598287$ eV. The bare-mass kinetic energy $\\frac{1}{2}m_e v_1^2$ evaluates to 13.605693 eV $= R_{inf} hc$ — the reduced-mass bookkeeping lives entirely in the potential term." },
    { kind: 'table', caption: 'The ladder census for hydrogen, n = 1 to 6 (all values recomputed by the engine from the pin register)', head: ['n', 'r_n (Å)', 'v_n (10⁶ m/s)', 'E_n (eV)'], rows: [
      ['1', '0.529177', '2.187691', '−13.5983'],
      ['2', '2.1167', '1.093846', '−3.3996'],
      ['3', '4.7626', '0.729230', '−1.5109'],
      ['4', '8.4668', '0.546923', '−0.8499'],
      ['5', '13.2294', '0.437538', '−0.5439'],
      ['6', '19.0504', '0.364615', '−0.3777'],
    ] },
    { kind: 'example', title: 'Orbit n = 3 of the hydrogen atom: radius, speed, energy', steps: [
      'Sol. Split the three laws: radius first, then speed, then energy.',
      'Take the radius: r_3 = 9 a0 = 9 × 0.529177 Å = 4.7626 Å — nine times the ground orbit, wider than a small molecule.',
      'Now, the speed: v_3 = v_1/3 = 2.187691×10⁶/3 = 7.29230×10⁵ m/s — one third of the ground speed, still 0.24% of light speed.',
      'Now, the energy: E_3 = −13.598287264/9 = −1.5109 eV — the electron is held one ninth as tightly as at n = 1.',
      'Hence the n = 3 atom is nine times wider, three times slower and nine times looser — the census numbers the spectral arithmetic of the next sections will spend.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution: the orbits do not radiate, and nothing spirals', text: "The classical electron on a circular orbit MUST radiate and would spiral into the nucleus in nanoseconds. The stationary-state postulate is precisely the suspension of that rule: while $E = E_n$ holds, nothing radiates. The atom does not spiral because the postulate forbids it — the price is that radiation becomes an event (a jump), never a process. Answers that describe the electron 'gradually radiating as it circles' are classical answers, and they are wrong by decree." },
    { kind: 'para', text: "One more reading of the speed law. The ground-state speed is $\\alpha c$ with $v_1/c = 1/137.036$: the electron moves at 0.73% of light speed, fast by human standards yet slow enough that relativistic corrections stay small — they are the $\\alpha^2$-scale margins the next section meets as the 1.08×10⁻⁵ gap between Bohr's ladder and NIST's ionization energy, and they return in lesson 1.5 as the fine structure of the Balmer lines." },

    { kind: 'heading', text: 'Two Rydberg Constants: The Reduced-Mass Honesty' },
    { kind: 'para', text: "The derivation above quietly let the proton stand still. It does not: both bodies circle their common centre of mass, and the electron's motion belongs to the reduced mass $\\mu = \\frac{m_e m_p}{m_e + m_p}$ in place of $m_e$. The correction factor is $\\mu/m_e = 0.9994556794$ — a fifth of a percent — and it rescales every spectral wavenumber: $R_H = R_{inf} \\times \\mu/m_e = 10973731.568160 \\times 0.9994556794 = 10967758.34$ m⁻¹. The fixed-nucleus value $R_{inf}$ is the CODATA reference constant; the real hydrogen spectrum answers to $R_H$." },
    { kind: 'para', text: "Multiply by $hc$ and the ladder acquires its currency. The bare-mass depth is $R_{inf} hc = 13.605693123$ eV; the honest Bohr value is $E_1 = R_H hc = 13.598287264$ eV. The measured answer stands beside them: the NIST ionization energy of hydrogen is 13.598434599702 eV. Bohr's reduced-mass arithmetic misses it by a relative 1.08×10⁻⁵ — a gap of order $\\alpha^2$ ($\\alpha^2 = 5.3251\\times10^{-5}$), the signature of the relativistic and QED corrections the 1913 model does not carry. A century of quantum electrodynamics fits inside that fifth decimal place." },
    { kind: 'figure', svg: qchemBFig2(), caption: 'The orbit census at a glance. Left: radii grow as n² — 0.529 Å, 2.117 Å, 4.763 Å for n = 1, 2, 3, drawn to true scale. Right: speeds decay as 1/n from 2.188×10⁶ m/s at n = 1 toward the continuum.' },
    { kind: 'callout', tone: 'insight', title: 'Why the textbook says 13.6', text: "The rounding 13.6 eV is honest to a relative 1.3×10⁻⁴ ($|13.6 - 13.598287|/13.598287$), and 1312.0 kJ/mol is the chemist's rendering of the same rung. Use 13.6 eV for one-figure estimates; use 13.598287264 eV when this chapter's arithmetic is being priced; use 13.605693123 eV only when the problem explicitly fixes the nucleus. Three constants, one rung — the discipline is choosing the right one." },
    { kind: 'para', text: "Multiply the rung by Avogadro's number and the electron-volt becomes the chemist's kilojoule-per-mole: 13.598287264 eV per atom is 1312.0 kJ/mol. This number opens the periodic table's great ladder of ionization energies — hydrogen's rung is its first entry, and the hydrogenic remnants of heavier elements climb it by $Z^2$ (the next sections). Bohr's model was a chemical seed before it was a physical theory: it made the atom's stability, its size and its binding energy into arithmetic that chemistry could build on." },
    { kind: 'example', title: "From electron-volts to kilojoules per mole: the hydrogen ground rung", steps: [
      'Sol. Split the conversion: atom-scale energy first, then the mole.',
      'Take the rung: E_1 = 13.598287264 eV. One electron-volt is e = 1.602176634×10⁻¹⁹ J, so the rung is 13.598287264 × 1.602176634×10⁻¹⁹ = 2.17869×10⁻¹⁸ J per atom.',
      'Now, the mole: multiply by N_A = 6.02214076×10²³ mol⁻¹: 2.17869×10⁻¹⁸ × 6.02214076×10²³ = 1.312035×10⁶ J/mol.',
      'Hence 1312.035 kJ/mol — the value the pin register logs as 1312.0 kJ/mol, and the number every chemistry exam quotes as the ionization energy of hydrogen.',
    ] },

    { kind: 'heading', text: 'The Spectral Census: One Formula, Five Series' },
    { kind: 'para', text: "The census predates the model by a generation. In 1885 a Swiss schoolmaster, Johann Jakob Balmer, fit the four visible hydrogen lines to $\\lambda = 364.56\\, n^2/(n^2-4)$ nm in air — 656.2852, 486.2737, 434.1719 and 410.2947 nm, the census the register logs. In 1888 Janne Rydberg recast the pattern in wavenumbers and wrote the general formula below; in 1908 Walther Ritz stated the combination principle, that spectra are differences of term values. Bohr's model did what no fit can: it derived the formula and assigned its constant a meaning — $R_H$ is the energy ladder's scale factor divided by $hc$." },
    { kind: 'equation', latex: '\\frac{1}{\\lambda} = R_H \\left( \\frac{1}{n_1^2} - \\frac{1}{n_2^2} \\right)', note: 'the Rydberg formula: every hydrogen line is a difference of two ladder rungs divided by hc — lower level n1, upper level n2' },
    { kind: 'derivation', title: 'The Rydberg formula from the ladder', statement: "Show that the frequency condition turns the energy ladder into the Rydberg formula, and identify the constant $R_H$.", steps: [
      { label: 'Subtract the rungs', explanation: "A jump from $n_2$ (higher) down to $n_1$ (lower) releases the photon $h\\nu = E_{n_2} - E_{n_1} = R_H hc\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ — the frequency condition applied to the ladder $E_n = -R_H hc/n^2$." },
      { label: 'Divide by hc', explanation: "Dividing both sides by $hc$ converts photon energy to wavenumber: $\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$. The ladder's scale constant reappears as the Rydberg constant — the same number in two costumes." },
      { label: 'Check against the census', explanation: "Balmer-alpha ($n_1 = 2$, $n_2 = 3$): $\\frac{1}{\\lambda} = R_H \\times \\frac{5}{36}$; with $R_H = 10967758.34$ m⁻¹ this gives $\\lambda = 656.4696$ nm in vacuum — the census value 656.470 nm the exercises recompute." },
    ], result: "$\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ — the constant $R_H$ is the energy ladder's scale, written in wavenumbers." },
    { kind: 'para', text: "Fix the lower level $n_1$ and let the upper level $n_2$ climb: the family of lines that results is said to be a spectral series. Five carry the hydrogen census. The Lyman series ($n_1 = 1$, ultraviolet): alpha at 121.568 nm carrying 10.19872 eV, series limit 91.176 nm. The Balmer series ($n_1 = 2$, visible): alpha 656.470 nm = 1.88865 eV, beta 486.274 nm = 2.54968 eV, gamma 434.173 nm, limit 364.705 nm. The Paschen series ($n_1 = 3$, infrared): alpha 1875.63 nm = 0.66103 eV. Then the far-infrared Brackett series ($n_1 = 4$, alpha 4052.28 nm) and Pfund series ($n_1 = 5$, alpha 7459.88 nm). As $n_2$ climbs, the lines crowd toward the series limit — the ladder's collapsing rung spacing drawn in light." },
    { kind: 'figure', svg: qchemBFig4(), caption: 'The Balmer strip. The three pinned visible lines — alpha 656.470 nm, beta 486.274 nm, gamma 434.173 nm — crowd toward the series limit at 364.705 nm, the wavelength the ladder approaches as n2 climbs and never quite reaches.' },
    { kind: 'table', caption: 'The series census of hydrogen (vacuum wavelengths from R_H = 10967758.34 m⁻¹; alpha photon energies in eV)', head: ['series', 'n1', 'region', 'alpha (nm)', 'alpha photon (eV)', 'limit (nm)'], rows: [
      ['Lyman', '1', 'ultraviolet', '121.568', '10.19872', '91.176'],
      ['Balmer', '2', 'visible', '656.470', '1.88865', '364.705'],
      ['Paschen', '3', 'infrared', '1875.63', '0.66103', '—'],
      ['Brackett', '4', 'far infrared', '4052.28', '—', '—'],
      ['Pfund', '5', 'far infrared', '7459.88', '—', '—'],
    ] },
    { kind: 'para', text: "Wavelengths convert to frequencies by $\\nu = c/\\lambda$: the Balmer-alpha line answers to 4.56674×10¹⁴ Hz. The photon-energy column is chemical currency. Balmer-alpha's 1.88865 eV falls short of cesium's 2.14 eV work function from lesson 1.1 — it ejects nothing; Balmer-beta's 2.54968 eV clears it by 0.41 eV. The crisis registers and the spectral census are one ledger: the same photon energies that paint hydrogen's visible spectrum red also fail (or succeed) at a photoelectric threshold. Physics is not two subjects wearing different coats." },
    { kind: 'callout', tone: 'historical', title: 'Ritz and the combination arithmetic', text: "Walther Ritz's 1908 combination principle stated that hydrogen's spectral wavenumbers pair off as differences of term values: $\\nu(4 \\to 1) = \\nu(4 \\to 2) + \\nu(2 \\to 1)$ — the engine verifies both sides land on $R_H c \\times 15/16$. Before Bohr the terms were empirical bookkeeping; after Bohr each term IS a rung, $R_H hc/n^2$. An empirical rule was promoted to a theorem in five years — the fastest such laundering in physics." },
    { kind: 'list', marker: 'roman', items: [
      'For example, series identification: a line at 121.568 nm has wavenumber R_H × 3/4, and only the Lyman formula (n_1 = 1, n_2 = 2) produces that fraction — the census identifies the family before any spectroscope is consulted.',
      'For example, limit arithmetic: the Balmer limit is 1/(R_H/4) = 4/R_H = 364.705 nm and the Lyman limit 1/R_H = 91.176 nm — each series converges on its own n1 term as n2 climbs.',
      'For example, the photon ledger: Lyman-alpha carries 10.19872 eV — enough to ionize nothing at threshold-free atoms but enough to break any rung shallower than itself; the census of photon energies is the census of the ladder read downward.',
    ] },

    { kind: 'heading', text: 'The Hydrogenic Ions and the Z² Rule' },
    { kind: 'para', text: "A hydrogenic ion is said to be a system of ONE electron bound to a nucleus of charge $+Ze$ — He⁺ ($Z = 2$) and Li²⁺ ($Z = 3$) are the examiners' favourites. The ladder derivation carries through unchanged with $e^2$ replaced by $Ze^2$ at every Coulomb occurrence: $E_n = -\\frac{Z^2 R_H hc}{n^2}$, radii shrink as $a_0/Z$, speeds grow as $Z\\alpha c/n$. The He⁺ ground rung therefore lies $4 \\times 13.598287264 = 54.393149$ eV deep $= 5248.1$ kJ/mol; the Li²⁺ rung $9 \\times 13.598287264 = 122.384585$ eV $= 11808.3$ kJ/mol. The helium ion's electron circles at $2\\alpha c$ — 1.46% of light speed, twice the hydrogen speed." },
    { kind: 'figure', svg: qchemBFig3(), caption: 'The hydrogenic ladder. One electron, nuclear charge +Ze: the ground rung steepens as Z² — 13.5983 eV for H, 54.3931 eV (4 ×) for He⁺, 122.3846 eV (9 ×) for Li²⁺ — while the radius shrinks as a0/Z.' },
    { kind: 'para', text: "The $Z^2$ rule solved a live astronomical puzzle. In 1896 Edward Pickering reported, in the spectrum of the star ζ Puppis, a series of lines falling into a Balmer-like pattern but sitting where NO hydrogen line should be. Fowler reproduced similar lines in the laboratory in 1912-13, and the community speculated about hydrogen under exotic conditions. Bohr's answer was helium: the Pickering-Fowler lines belong to He⁺, whose $Z^2$-scaled ladder makes every transition with BOTH quantum numbers even land exactly on a hydrogen Balmer line — 6→4 on Balmer-alpha (656.470 nm), 8→4 on Balmer-beta (486.274 nm), 10→4 on Balmer-gamma (434.173 nm) — while the odd-$n$ lines fall where hydrogen has nothing. In 1913 Evans ran the discharge in a tube with rigorously purified helium: the series appeared only when helium was present, and the He⁺ identification was settled." },
    { kind: 'callout', tone: 'historical', title: 'The coincidence, computed', text: "Fold the $Z^2$ into the quantum numbers: $\\frac{1}{\\lambda_{He^+}} = 4R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) = R_H\\left(\\frac{1}{(n_1/2)^2} - \\frac{1}{(n_2/2)^2}\\right)$. A He⁺ line with $n_1 = 2m$, $n_2 = 2n$ is therefore the hydrogen line $m \\to n$ EXACTLY. The even-$n$ Pickering lines ride hydrogen's Balmer ladder; the odd-$n$ ones do not. No coincidence at all — a computation, and Bohr's model passed its first test against another element's spectrum." },
    { kind: 'example', title: 'The He⁺ 8→4 line: the Pickering coincidence in one calculation', steps: [
      'Sol. Split: compute the He⁺ wavenumber, then compare with the hydrogen census.',
      'Take the He⁺ formula: 1/λ = 4R_H(1/16 − 1/64) = 4R_H × 0.046875 = R_H × 0.1875.',
      'Now, hydrogen Balmer-beta: 1/λ = R_H(1/4 − 1/16) = R_H × 0.1875 — the same wavenumber to the last digit.',
      'Hence the He⁺ 8→4 line lands on 486.274 nm, exactly Balmer-beta: the star series was the helium ion speaking the hydrogen alphabet.',
    ] },
    { kind: 'para', text: "One electron and one nucleus: that is the whole membership of the exact club. Add a second electron and the clean ladder fogs — the electrons screen each other from the nucleus, $Z$ stops meaning the bare charge, and the Bohr formula becomes an approximation. That fog is chemistry's territory, and it is where the seed planted in 1913 grew: Bohr himself used the model to build the periodic table's shell picture, and the ionization-energy ladder of the elements is the direct descendant of this lesson's arithmetic." },

    { kind: 'heading', text: 'The Chemical Seed: Ionization Energies as the Legacy' },
    { kind: 'para', text: "Read the ladder chemically and the periodic table appears. The ionization energy of an atom is the height of its weakest-held electron's rung above the continuum. For hydrogen that rung is 13.598287264 eV = 1312.0 kJ/mol — remove the electron and there is no atom left. Strip helium's FIRST electron and the remnant is He⁺, a hydrogenic ion whose next ionization is the He⁺ rung: 54.393149 eV = 5248.1 kJ/mol. Strip lithium's first two and the remnant Li²⁺ demands 122.384585 eV = 11808.3 kJ/mol. The bare-remnant rungs obey $Z^2$ exactly — the Bohr ladder measured in the periodic table's own currency, and the reason a chemistry syllabus claims this physics as its own." },
    { kind: 'para', text: "For neutral multi-electron atoms the $Z^2$ rule bends: inner electrons screen the nuclear charge, so the outermost electron answers to something between $Z$ and $1$, and the ladder acquires the shell structure that organises the periodic table. The qualitative furniture of chemistry — shells, subshells, the periodic recurrence of properties — is the descendant of the stationary-state idea. Quantum mechanics (lessons 1.3 and 1.4) will replace the orbits with orbitals, but it keeps the ladder's shape, the Bohr radius as the atomic length scale, and the hydrogenic ladder as the one exact solvable case every approximation is tested against." },
    { kind: 'callout', tone: 'insight', title: 'What survives into quantum chemistry', text: "The orbit picture dies in 1925-26; the arithmetic survives. $E_n$ proportional to $-1/n^2$ becomes the exact hydrogen-atom energy formula of wave mechanics; $a_0$ becomes the bohr, the unit of atomic length; the frequency condition becomes the Bohr-Einstein frequency rule; and the hydrogenic ladder remains quantum chemistry's exact reference — the standard every approximation must face." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the recurring asks', text: "The GATE and CSIR-NET pattern on this material: (radius, speed, energy) ratios between two orbits; series identification from a wavelength or wavenumber; hydrogenic $Z^2$ scalings with kJ/mol conversions; ionization-energy arithmetic; and the reduced-mass gap between $R_{inf}$ and $R_H$. Every one is one line of this lesson's ladder — compute, do not recall." },
    { kind: 'para', text: "One honesty remains. The postulates were decrees: Bohr could not say WHY angular momentum should come in multiples of $\\hbar$, and he said so. The next lesson hands the argument to Louis de Broglie — if the electron is a wave, an orbit is a standing wave, a wave must fit a whole number of its own wavelengths around its circle, and the quantization clause becomes geometry. The seed's strangest ingredient turns out to be its most prophetic." },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: "Bohr's angular-momentum postulate assigns the electron in the nth stationary state an angular momentum of",
        options: ['h/2πn — the reciprocal law', "n × h, with Planck's h rather than h-bar", 'ħ/n — one h-bar divided by the orbit number', 'n ħ — an integer multiple of ħ = h/2π = 1.054571817×10⁻³⁴ J s', 'zero, because the orbit is a standing condition with no rotation'],
        answer: 3,
        explain: 'The postulate reads L = n ħ with n a positive integer: orbit 1 carries ħ, orbit 2 carries 2ħ, and so on. The reciprocal form ħ/n has no postulate behind it; nh is wrong by a factor of 2π (h versus ħ = h/2π); ħ/n inverts the law; and the angular momentum of a circular orbit is mvr, which the postulate quantizes — it is not zero.',
      },
      {
        q: 'The radius of the nth Bohr orbit grows with n as',
        options: ['n, linearly in the orbit number', 'n², so orbit n = 3 has radius 9 a0 = 4.7626 Å', '1/n², shrinking as the atom gets excited', 'n³, like the cumulative mode count of a cavity', 'it stays fixed at a0 for every stationary state'],
        answer: 1,
        explain: 'The ladder derivation gives r_n = n² a0 with a0 = 0.529177 Å: doubling n quadruples the radius, tripling n nines it. Orbit 3 is therefore 9 × 0.529177 = 4.7626 Å wide. Linear growth ignores the algebra of the force-balance pair; 1/n² is the ENERGY law misapplied to the radius; n³ is the below-n mode count of lesson 1.1; and the radius is exactly what the postulates force to vary.',
      },
      {
        q: "The ionization energy of ground-state hydrogen in Bohr's reduced-mass arithmetic is",
        options: ['10.19872 eV — the Lyman-alpha photon energy', '27.196575 eV — the magnitude of the potential energy', '13.598287264 eV, about 1312.0 kJ/mol — the depth of the n = 1 rung below the continuum', '3.3996 eV — the depth of the n = 2 rung', 'infinite, because the ladder has infinitely many rungs'],
        answer: 2,
        explain: 'Ionization climbs from the n = 1 rung at −13.598287264 eV to the continuum at zero, so the bill is 13.598287264 eV = 1312.035 kJ/mol. Option 1 is the 2→1 photon, not the ground-rung depth; option 2 is PE_1 = −2E_1, the virial partner; option 3 (3.3996) is the n = 2 rung, the binding an EXCITED atom loses; and infinitely many rungs still sum to a finite depth because their spacing collapses.',
      },
      {
        q: 'For hydrogenic ions the ground-state binding energy scales with nuclear charge Z as',
        options: ['Z, linearly with the charge', '1/Z, because the electron is held more loosely as Z grows', 'Z³', 'logarithmically in Z', 'Z² — He⁺ sits 4 × 13.598287264 = 54.393149 eV deep, Li²⁺ 9 × = 122.384585 eV'],
        answer: 4,
        explain: 'Replacing e² by Ze² in the ladder derivation squares the Z everywhere it matters: E_n = −Z² R_H hc/n². The He⁺ ground rung is 4 times the hydrogen rung (54.393149 eV = 5248.1 kJ/mol) and the Li²⁺ rung is 9 times (122.384585 eV = 11808.3 kJ/mol). Linear or reciprocal scaling forgets the algebra; Z³ belongs to nothing here; and the Bohr ladder for one electron is exact — screening only enters with more electrons.',
      },
      {
        q: 'Every other hydrogen Balmer line is matched EXACTLY by a helium-ion line because',
        options: ["the Z² factor folds into the quantum numbers: He⁺ 6→4 equals H 3→2, He⁺ 8→4 equals H 4→2, He⁺ 10→4 equals H 5→2", 'helium and hydrogen share the same Rydberg constant AND the same quantum numbers by numerical coincidence', 'the helium nucleus captures an electron mid-jump, shifting the emitted wavelength into place', 'Pickering calibrated his stellar spectroscope against hydrogen standards, so the plates were forced to agree', 'relativistic corrections shift the He⁺ lines exactly onto the hydrogen positions'],
        answer: 0,
        explain: "The algebra is exact: 1/λ(He⁺) = 4R_H(1/n1² − 1/n2²) = R_H(1/(n1/2)² − 1/(n2/2)²), so a He⁺ transition with both n even reproduces the hydrogen line of the halved numbers — 6→4 lands on Balmer-alpha's 656.470 nm, 8→4 on beta's 486.274 nm, 10→4 on gamma's 434.173 nm. The equal Rydberg constants are false (Z² rescales them); capture and calibration stories are history that never happened; and relativistic shifts are the 1.08×10⁻⁵-scale margins, far too small to manufacture the coincidence.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: "State Bohr's three postulates for the hydrogen atom, one sentence each, and identify which clause departs most violently from classical electrodynamics.",
          solution: [
            'Sol. Split the three decrees, then judge them against Maxwell.',
            'Take postulate one: the electron occupies stationary states — a discrete set of energies E_1, E_2, E_3, … — and while it holds one of them it does not radiate at all.',
            'Take postulate two: the allowed orbits are exactly those with angular momentum L = m_e v r = n ħ, n a positive integer (ħ = 1.054571817×10⁻³⁴ J s).',
            'Take postulate three: radiation appears only on a jump, one quantum per jump, with hν = E_i − E_f — the frequency condition.',
            'Hence the third clause is the violent one: classically an orbiting charge MUST radiate continuously, and Bohr decrees that it radiates never — except in events.',
          ],
          answer: 'stationary states without radiation; L = n ħ quantization; radiation only on jumps at hν = E_i − E_f — the radiation clause breaks classical electrodynamics',
        },
        {
          q: 'Compute the radius of the n = 2 Bohr orbit in angstroms, and state in words what the n² law means for the size of an excited atom.',
          solution: [
            'Sol. Split: one multiplication, then one reading.',
            'Take the radius law: r_n = n² a0 with a0 = 0.529177 Å.',
            'Multiply: r_2 = 4 × 0.529177 = 2.1167 Å.',
            'Now, the reading: each step up the ladder squares the orbit number, so an atom excited to n = 4 is sixteen times wider than in its ground state — size is a function of excitation.',
            'Hence the n = 2 orbit has radius 2.1167 Å, exactly four times the Bohr radius.',
          ],
          answer: 'r_2 = 4 a0 = 2.1167 Å — the radius grows as n², so excitation inflates the atom quadratically',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the radius of the n = 3 Bohr orbit in angstroms.',
          solution: [
            'Sol. Split: the n² law is one multiplication.',
            'Take the law: r_3 = 9 a0 = 9 × 0.529177 Å.',
            'Multiply: 9 × 0.529177 = 4.7626 Å.',
            'Check the scale: 4.7626 Å is about the length of a small molecule — an excited hydrogen atom is not a point, it is a sizeable object.',
            'Hence the n = 3 orbit has radius 4.7626 Å, nine times the ground orbit.',
          ],
          answer: 'r_3 = 9 a0 = 4.7626 Å',
        },
        {
          q: "Compute the electron's speed in the n = 3 orbit, and express it as a percentage of the speed of light.",
          solution: [
            'Sol. Split: the speed law first, then the comparison.',
            'Take the law: v_n = αc/n with αc = 2.187691×10⁶ m/s.',
            'Divide: v_3 = 2.187691×10⁶/3 = 7.29230×10⁵ m/s.',
            'Now, the percentage: 7.29230×10⁵ / 2.998×10⁸ = 0.00243 — about 0.24% of light speed.',
            'Hence the n = 3 electron is three times slower than the ground-state electron but still fast by everyday standards.',
          ],
          answer: 'v_3 = 7.29230×10⁵ m/s, about 0.24% of c (the 1/n decay from v_1 = αc)',
        },
        {
          q: 'Convert the hydrogen ground-rung depth 13.598287264 eV into kJ/mol, quoting the register value.',
          solution: [
            'Sol. Split the conversion: joules per atom, then joules per mole.',
            'Take the atom scale: 13.598287264 eV × 1.602176634×10⁻¹⁹ J/eV = 2.17869×10⁻¹⁸ J.',
            'Now, the mole: multiply by N_A = 6.02214076×10²³ mol⁻¹ to get 1.312035×10⁶ J/mol.',
            'Check: 1.312035×10⁶ J/mol = 1312.035 kJ/mol — the register logs 1312.0 kJ/mol.',
            'Hence the chemist\'s ionization energy of hydrogen is 1312.0 kJ/mol, the electron-volt rung rendered in chemical currency.',
          ],
          answer: '1312.0 kJ/mol (1312.035 kJ/mol in full arithmetic)',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Compute the wavelength of the Balmer-alpha line (n = 3 → 2) from the Rydberg arithmetic with R_H = 10967758.34 m⁻¹, and quote the vacuum census value.',
          figures: [{ svg: qchemBFig7(), caption: 'The Balmer strip with the computed line: the 3→2 arithmetic lands on 656.470 nm, the red census line of the visible spectrum.' }],
          solution: [
            'Sol. Split: wavenumber first, then wavelength.',
            'Take the Rydberg formula: 1/λ = R_H(1/4 − 1/9) = R_H × 5/36 = 10967758.34 × 0.138889 = 1.52330×10⁶ m⁻¹.',
            'Now, invert: λ = 1/1.52330×10⁶ = 6.56470×10⁻⁷ m.',
            'Convert: 6.56470×10⁻⁷ m = 656.470 nm in vacuum.',
            'Hence the computed line lands exactly on the census value 656.470 nm — the red line that gave hydrogen spectroscopy its face.',
          ],
          answer: '656.470 nm (vacuum) — 1/λ = R_H × 5/36 inverted',
        },
        {
          q: 'Compute the photon energy of the Lyman-alpha line (2 → 1) in eV directly from the ladder E_n = −13.598287264/n² eV.',
          figures: [{ svg: qchemBFig5(), caption: 'The ladder panel for the solution: the 2→1 jump releases E_2 − E_1 = 10.19872 eV, the Lyman-alpha photon.' }],
          solution: [
            'Sol. Split: read the two rungs, then subtract.',
            'Take the rungs: E_1 = −13.598287264 eV and E_2 = −13.598287264/4 = −3.3996 eV.',
            'Subtract: hν = E_2 − E_1 = −3.3996 − (−13.598287264) = 10.19872 eV.',
            'Check against the census: the register logs the Lyman-alpha photon as 10.19872 eV and its wavelength as 121.568 nm.',
            'Hence the ultraviolet photon that binds the Lyman census carries 10.19872 eV — three quarters of the ground-rung depth.',
          ],
          answer: '10.19872 eV (λ = 121.568 nm) — E_1 × (1 − 1/4)',
        },
        {
          q: "The Balmer-alpha photon carries 1.88865 eV. Use lesson 1.1's cesium work function (2.14 eV) to decide whether it ejects a photoelectron, and state what Balmer-beta (2.54968 eV) does instead.",
          solution: [
            'Sol. Split the two photons against one threshold.',
            'Take Balmer-alpha: 1.88865 eV < 2.14 eV — the photon cannot pay the work function, so no electron leaves the cesium surface.',
            'Now, Balmer-beta: 2.54968 eV > 2.14 eV — the photon clears the threshold.',
            'Subtract: the ejected electron carries KE_max = 2.54968 − 2.14 = 0.41 eV of kinetic energy.',
            'Hence alpha fails and beta succeeds with 0.41 eV to spare — the same register entry ties this lesson\'s census to lesson 1.1\'s photoelectric ledger.',
          ],
          answer: 'Balmer-alpha: no emission (1.88865 < 2.14 eV); Balmer-beta: emission with KE_max = 0.41 eV',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Compute the ionization energy of He⁺ from the Z² rule, in eV and in kJ/mol.',
          figures: [{ svg: qchemBFig6(), caption: 'The Z² ladder panel for the solution: the He⁺ ground rung sits 4 × 13.5983 = 54.3931 eV below the continuum — 5248.1 kJ/mol.' }],
          solution: [
            'Sol. Split: the scaling first, then the unit conversion.',
            'Take the Z² rule: E_1(Z) = Z² × 13.598287264 eV, and helium\'s remnant ion has Z = 2.',
            'Multiply: E_1(He⁺) = 4 × 13.598287264 = 54.393149 eV.',
            'Now, the mole: 54.393149 eV × 1.602176634×10⁻¹⁹ J/eV × 6.02214076×10²³ mol⁻¹ = 5.24814×10⁶ J/mol = 5248.1 kJ/mol.',
            'Hence removing the last electron of helium costs 54.393149 eV — 5248.1 kJ/mol, four times hydrogen\'s bill.',
          ],
          answer: '54.393149 eV = 5248.1 kJ/mol (4 × E_1 by the Z² rule)',
        },
        {
          q: 'Show that the He⁺ 8→4 line lands exactly on the hydrogen Balmer-beta line, and give the shared wavelength.',
          figures: [{ svg: qchemBFig7(), caption: 'The strip panel for the coincidence: the He⁺ 8→4 line shares Balmer-beta\'s tick at 486.274 nm — the Pickering line explained.' }],
          solution: [
            'Sol. Split: compute both wavenumbers, then compare.',
            'Take the He⁺ line: 1/λ = 4R_H(1/16 − 1/64) = 4R_H × 3/64 = R_H × 3/16.',
            'Now, hydrogen Balmer-beta: 1/λ = R_H(1/4 − 1/16) = R_H × 3/16 — the same wavenumber, term by term.',
            'Evaluate: λ = 16/(3 × 10967758.34) = 4.86274×10⁻⁷ m = 486.274 nm.',
            'Hence the He⁺ 8→4 line and hydrogen Balmer-beta coincide EXACTLY at 486.274 nm — the Pickering coincidence the Z² rule turns from a puzzle into a computation.',
          ],
          answer: 'both wavenumbers equal R_H × 3/16: the shared wavelength is 486.274 nm',
        },
        {
          q: 'Compute the Balmer series limit wavelength — the wavelength the n = 2 series approaches as the upper level n2 climbs without bound.',
          solution: [
            'Sol. Split: the limit is the formula with the second term gone.',
            'Take the Rydberg formula with n1 = 2 and n2 → ∞: 1/λ_limit = R_H(1/4 − 0) = R_H/4.',
            'Invert: λ_limit = 4/R_H = 4/10967758.34 = 3.64705×10⁻⁷ m.',
            'Convert: 3.64705×10⁻⁷ m = 364.705 nm.',
            'Hence the Balmer lines crowd toward 364.705 nm and never cross it — the ladder\'s collapsing spacing drawn as a spectral traffic jam.',
          ],
          answer: '364.705 nm — the n1 = 2 term 1/(R_H/4) = 4/R_H inverted',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Compute the ground-state energy depth and ionization energy of Li²⁺ from the Z² rule, in eV and kJ/mol.',
          figures: [{ svg: qchemBFig6(), caption: 'The Z² ladder panel again: the Li²⁺ ground rung sits 9 × 13.5983 = 122.3846 eV below the continuum — 11808.3 kJ/mol, the deepest rung this lesson prices.' }],
          solution: [
            'Sol. Split: the scaling, then the two currencies.',
            'Take the Z² rule with Z = 3: E_1(Li²⁺) = 9 × 13.598287264 eV.',
            'Multiply: 9 × 13.598287264 = 122.384585 eV.',
            'Now, the mole: 122.384585 eV × 1.602176634×10⁻¹⁹ J/eV × 6.02214076×10²³ mol⁻¹ = 1.180832×10⁷ J/mol = 11808.3 kJ/mol.',
            'Hence lithium\'s doubly-stripped remnant holds its last electron at 122.384585 eV — 11808.3 kJ/mol, nine times the hydrogen rung.',
          ],
          answer: '122.384585 eV = 11808.3 kJ/mol (9 × E_1 by the Z² rule)',
        },
        {
          q: 'The bare-mass ladder gives R_inf hc = 13.605693123 eV. Apply the reduced-mass factor μ/m_e = 0.9994556794 to obtain Bohr\'s E_1, then quote the NIST ionization energy and the size of the remaining gap.',
          solution: [
            'Sol. Split: the correction, then the verdict.',
            'Take the correction: E_1 = 13.605693123 × 0.9994556794 eV.',
            'Multiply: E_1 = 13.598287264 eV — the reduced-mass depth the whole chapter quotes.',
            'Now, the measured answer: the NIST ionization energy of hydrogen is 13.598434599702 eV.',
            'Compare: (13.598434599702 − 13.598287264)/13.598287264 = 1.08×10⁻⁵ — of order α² (α² = 5.3251×10⁻⁵), the relativistic and QED margin the 1913 model does not carry.',
            'Hence a fifth of a percent of reduced mass brings Bohr within 1.08×10⁻⁵ of NIST — and the residue belongs to the fine-structure corrections of later lessons.',
          ],
          answer: 'E_1 = 13.598287264 eV; NIST 13.598434599702 eV; the gap is a relative 1.08×10⁻⁵ (α² order)',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Historical census: date and state the contribution of each name this lesson cites — Balmer, Rydberg, Pickering, Ritz, Fowler, Evans and Bohr — in the assembly of the ladder and its evidence.',
          solution: [
            'Sol. Split the seven names by date and role.',
            'Take the pre-model arithmetic: Balmer (1885) fit the four visible lines to λ = 364.56 n²/(n²−4) nm in air; Rydberg (1888) recast the pattern in wavenumbers as the general formula; Pickering (1896) found the star series that would not fit hydrogen; Ritz (1908) stated the combination principle — spectra as differences of term values.',
            'Now, the model years: Bohr (1913) published the Great Model trilogy and derived the ladder, the Rydberg constant and the frequency condition from three postulates; Fowler (1912-13) reproduced the star lines in the laboratory and disputed their origin; Evans (1913) ran the purified-helium discharge that settled the lines as He⁺.',
            'Hence the census reads: three empirical laws first, then one theory that explained them all and one experiment that closed the last objection — the model\'s evidence was older than the model.',
          ],
          answer: 'Balmer 1885 (the visible fit); Rydberg 1888 (the wavenumber formula); Pickering 1896 (the star series); Ritz 1908 (combination); Fowler 1912-13 (laboratory lines); Evans 1913 (the pure-He⁺ tube); Bohr 1913 (the derivation that joined them)',
        },
        {
          q: 'The ladder in one argument: assemble force balance, L = n ħ and the frequency condition to derive E_n = −R_H hc/n² and the Rydberg formula, then state why the result is EXACT for hydrogenic ions only.',
          solution: [
            'Sol. Split the argument into its three moves and one restriction.',
            'Take the mechanics: force balance m_e v²/r = Ze²/(4πε0 r²) plus the postulate m_e v r = n ħ solve the pair — radius r_n = n² a0/Z, speed v_n = Zαc/n.',
            'Now, the energy: with the virial (PE = −2KE for the 1/r orbit) the total energy collapses to E_n = −Z² R_H hc/n² — one negative ladder, hydrogen (Z = 1) the special case.',
            'Now, the spectrum: the frequency condition hν = E_n2 − E_n1 divided by hc gives 1/λ = R_H(1/n1² − 1/n2²) — the Rydberg formula with a derived constant.',
            'Hence the restriction: every step used ONE electron and a bare charge +Ze, so the ladder is exact only for hydrogenic systems (H, He⁺, Li²⁺ …); more electrons screen the charge and the clean arithmetic fogs — chemistry\'s territory.',
          ],
          answer: 'force balance + L = n ħ → r_n = n² a0/Z, v_n = Zαc/n; the virial + frequency condition → E_n = −Z² R_H hc/n² and 1/λ = R_H(1/n1² − 1/n2²); exact only for one-electron (hydrogenic) systems',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Bohr energy ladder', latex: 'E_n = -\\frac{R_H hc}{n^2} \\quad (\\text{in eV: } -13.5983/n^2)', note: 'rung n lies R_H hc/n² below the continuum; E_1 = 13.598287264 eV = 1312.0 kJ/mol with the reduced mass' },
    { kind: 'formula', name: 'Bohr radius law', latex: 'r_n = n^2 a_0, \\qquad a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2} = 0.529177\\ \\text{Å}', note: 'r_2 = 2.1167 Å, r_3 = 4.7626 Å; hydrogenic ions shrink as a0/Z' },
    { kind: 'formula', name: 'Bohr speed law', latex: 'v_n = \\frac{\\alpha c}{n}, \\qquad \\alpha = \\frac{1}{137.036}', note: 'v_1 = 2.187691×10⁶ m/s (0.73% of c), v_3 = 7.29230×10⁵ m/s; hydrogenic ions speed up as Zαc/n' },
    { kind: 'formula', name: 'Rydberg formula', latex: '\\frac{1}{\\lambda} = R_H \\left( \\frac{1}{n_1^2} - \\frac{1}{n_2^2} \\right), \\qquad R_H = 10967758.34\\ \\text{m}^{-1}', note: 'Lyman 121.568 nm, Balmer 656.470/486.274/434.173 nm, Paschen 1875.63 nm; limits 91.176 nm and 364.705 nm' },
    { kind: 'formula', name: 'Hydrogenic Z² scaling', latex: 'E_n(Z) = -\\frac{Z^2 R_H hc}{n^2}', note: 'He⁺ ground 54.393149 eV = 5248.1 kJ/mol; Li²⁺ ground 122.384585 eV = 11808.3 kJ/mol; the Pickering coincidences follow' },
  ],
}
