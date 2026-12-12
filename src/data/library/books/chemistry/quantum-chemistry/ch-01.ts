import type { Chapter, Lesson } from '../../../types'

/**
 * Quantum Chemistry — chapter 1 "The Chemical Origins of Quantum" (OPENED
 * + CLOSED COMPLETE by the EXAM-GAP LANE RUN 9, the owner's internet-
 * research gap directive, the ALL-SUBJECTS rotation slot 10:
 * chemistry/quantum-chemistry — the book's FIRST written chapter; the
 * STATE-time chemistry-lane collision check was NEGATIVE, the chemistry
 * lane remaining on foundation-chemistry ch.4; authored three seats
 * orchestrator-solo after the gateway's empty-response wall ate the
 * swarm twice, two seats (B, D) landing green from their own seats, the
 * run-5/6/7/8 precedent extended).
 *
 * The five seats: 1.1 'The Crisis Registers' (qchemA — 60/60, the bench's
 * four registers, the photoelectric threshold ladder, the Einstein solid's
 * two census points, Balmer's 1885 arithmetic, key [1,3,2,0,4]); 1.2
 * 'Bohr's Chemical Seed' (qchemB — 85/85, the ladder + radii + series
 * census + hydrogenic ions + the Pickering coincidences, key [3,1,2,4,0]);
 * 1.3 'The Wave Honesty' (qchemC — 57/57, the standing-wave derivation,
 * the 12.264/√V census, the Davisson-Germer two-sided 1.2% agreement,
 * key [0,4,1,3,2]); 1.4 'The Dual Register' (qchemD — 58/58, the photon
 * ledger, the double-slit arithmetic, the confinement floor = KE_1/4,
 * key [4,2,0,3,1]); 1.5 'Experimental Facts in Favour of Bohr's Theory'
 * (qchemE — 55/55, the Franck-Hertz pairing, Moseley's screened law, the
 * Pickering identity, the α² fine-structure scale, key [2,4,1,0,3]).
 *
 * THE PIN REGISTER: docs/research/qchem-ch01-wip/pin_check_qchem1.py
 * (128/128 GREEN, run BEFORE any prose). Official ground this fire: the
 * GATE CY 2026 quantum register, CSIR-NET chemical sciences, the NIST
 * CODATA 2018 set, the NIST H ionization energy, and the standard X-ray
 * K-alpha reference energies. The assembler keeps each seat's prefixed
 * helpers (qchemA..qchemE) and its own palette consts (cA..cE — the DLD
 * slate census, byte-honest); the shipped lesson objects are
 * byte-pass-through from the parts.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */


/* ==================================================================
 * seat A — lesson 1.1 'The Crisis Registers'
 * Quantum Chemistry ch.1 'The Chemical Origins of Quantum' (the book's
 * FIRST written chapter; EXAM-GAP LANE RUN 9, the ALL-SUBJECTS rotation
 * slot 10: chemistry/quantum-chemistry). The STATE-time chemistry-lane
 * collision check was NEGATIVE — the chemistry lane is on foundation-
 * chemistry ch.4 and quantum-chemistry is 8th in their registry order.
 * Authored orchestrator-solo after the gateway's empty-response wall
 * killed the seat twice (the run-5/6/7/8 precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch01-wip/pin_check_qchem1.py (128/128 GREEN, run
 * before any prose). Official ground this fire: the GATE CY 2026 syllabus
 * quantum register and the CSIR-NET chemical-sciences syllabus (both read
 * at planning and re-verified this fire), the NIST CODATA 2018 constant
 * set, and the standard work-function handbook values (cited as
 * handbook). STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const cA = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict / the failed register
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  panel2: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const fA = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rA = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat A SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const qchemATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cA.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rA(x)}" y="${rA(y)}" font-family="${fA}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cA.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rA(x1)}" y1="${rA(y1)}" x2="${rA(x2)}" y2="${rA(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemADot = (x: number, y: number, color = cA.ink, r = 3.5): string =>
  `<circle cx="${rA(x)}" cy="${rA(y)}" r="${r}" fill="${color}"/>`

const qchemARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rA(x)}" y="${rA(y)}" width="${rA(w)}" height="${rA(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemAArrow = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rA(x2)},${rA(y2)} ${rA(bx + px * 4.5)},${rA(by + py * 4.5)} ${rA(bx - px * 4.5)},${rA(by - py * 4.5)}" fill="${color}"/>`
}

const qchemASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned constants for seat A's arithmetic (mirrors pin_check_qchem1.py) */
const hcA = 6.62607015e-34 // J s, exact
const ecA = 1.602176634e-19 // C, exact
const hcEvNmA = hcA * 299792458 / ecA * 1e9 // 1239.841984 eV nm

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the four crisis registers: the chemist's bench map */
const qchemAFig1 = (): string => {
  const p: string[] = []
  const boxes: Array<[number, number, string, string, string]> = [
    [30, 30, 'Register I — the photoelectron', 'light ejects electrons:', 'energy, not intensity, decides', cA.green],
    [330, 30, 'Register II — heat capacity', 'Dulong-Petit holds then fails:', 'diamond sits far below 3R', cA.amber],
    [30, 215, 'Register III — line spectra', 'atoms speak in narrow lines:', 'Balmer counts them exactly', cA.teal],
    [330, 215, 'Register IV — the blackbody', 'the cavity spectrum:', 'classical energy diverges', cA.red],
  ]
  for (const [bx, by, title, l1, l2, col] of boxes) {
    p.push(qchemARect(bx, by, 280, 150, cA.panel2, col))
    p.push(qchemATxt(bx + 140, by + 28, title, 13.5, cA.tealInk, 'middle', '700'))
    p.push(qchemALine(bx + 20, by + 40, bx + 260, by + 40, col, 1.2))
    p.push(qchemATxt(bx + 140, by + 66, l1, 12, cA.ink))
    p.push(qchemATxt(bx + 140, by + 88, l2, 12, cA.ink))
    p.push(qchemATxt(bx + 140, by + 118, 'the classical answer: silence', 11, cA.mid))
  }
  p.push(qchemATxt(320, 415, 'Four bench questions, one missing constant: the quantum of action', 13, cA.tealInk, 'middle', '700'))
  return qchemASvg(640, 430, 'The four crisis registers mapped from the chemist\u2019s bench', p.join(''))
}

/* Fig 2 — the threshold ladder: Cs, Zn, Pt */
const qchemAFig2 = (): string => {
  const p: string[] = []
  // wavelength axis 100..700 nm -> x 80..600
  const xOf = (nm: number): number => 80 + (nm - 100) / 600 * 520
  p.push(qchemALine(80, 330, 600, 330, cA.ink, 1.6))
  for (const nm of [100, 200, 300, 400, 500, 600, 700]) {
    p.push(qchemALine(xOf(nm), 330, xOf(nm), 336, cA.mid, 1.2))
    p.push(qchemATxt(xOf(nm), 352, String(nm), 11, cA.mid))
  }
  p.push(qchemATxt(340, 372, 'wavelength (nm)', 12, cA.mid))
  const metals: Array<[string, number, number, number]> = [
    ['Pt', 6.35, 195.25, 120],
    ['Zn', 4.3, 288.34, 190],
    ['Cs', 2.14, 579.37, 260],
  ]
  for (const [name, phi, lam, yTop] of metals) {
    const x = xOf(lam)
    p.push(qchemAArrow(x, yTop + 26, x, 322, cA.amber, 2.2))
    p.push(qchemARect(x - 26, yTop - 34, 52, 54, cA.panel, cA.green))
    p.push(qchemATxt(x, yTop - 12, name, 13, cA.tealInk, 'middle', '700'))
    p.push(qchemATxt(x, yTop + 8, `${phi.toFixed(2)} eV`, 11.5, cA.orange))
    p.push(qchemATxt(x, yTop + 46, `${lam.toFixed(2)} nm`, 11.5, cA.tealInk))
  }
  // the visible band
  p.push(qchemARect(xOf(380), 388, xOf(700) - xOf(380), 16, cA.panel, cA.sep, 1.2))
  p.push(qchemATxt(xOf(540), 400, 'visible window', 10.5, cA.mid))
  p.push(qchemATxt(340, 26, 'The threshold ladder: the longer the wavelength, the gentler the metal', 13.5, cA.tealInk, 'middle', '700'))
  p.push(qchemATxt(340, 428, 'threshold \u03bb\u2080 = hc/\u03c6 (handbook work functions)', 11.5, cA.mid))
  return qchemASvg(640, 440, 'Work-function threshold ladder for caesium, zinc and platinum', p.join(''))
}

/* Fig 3 — the Einstein heat-capacity curve with the two pinned points */
const qchemAFig3 = (): string => {
  const p: string[] = []
  const W = 640, H = 430
  const L = 70, Rr = 590, T = 60, B = 350
  const xOf = (t: number): number => L + (t / 3) * (Rr - L)
  const yOf = (frac: number): number => B - frac * (B - T)
  p.push(qchemALine(L, B, Rr + 14, B, cA.ink, 1.6))
  p.push(qchemAArrow(Rr + 14, B, Rr + 30, B, cA.ink, 1.6))
  p.push(qchemALine(L, B, L, T - 14, cA.ink, 1.6))
  p.push(qchemAArrow(L, T - 14, L, T - 30, cA.ink, 1.6))
  p.push(qchemATxt((L + Rr) / 2, B + 42, 'T / \u03b8E', 12.5, cA.mid))
  p.push(qchemATxt(L - 48, (T + B) / 2, 'C\u1d20 / 3R', 12.5, cA.mid))
  for (const t of [0.5, 1, 1.5, 2, 2.5, 3]) {
    p.push(qchemALine(xOf(t), B, xOf(t), B + 5, cA.mid, 1.2))
    p.push(qchemATxt(xOf(t), B + 20, `${t}`, 10.5, cA.mid))
  }
  for (const fr of [0.25, 0.5, 0.75, 1]) {
    p.push(qchemALine(L - 5, yOf(fr), L, yOf(fr), cA.mid, 1.2))
    p.push(qchemATxt(L - 10, yOf(fr) + 4, `${fr}`, 10.5, cA.mid, 'end'))
  }
  // the Einstein curve x^2 e^x/(e^x-1)^2, x = theta/T
  let d = ''
  for (let i = 0; i <= 120; i++) {
    const t = 0.06 + (i / 120) * (3 - 0.06)
    const x = 1 / t
    const f = x * x * Math.exp(x) / Math.pow(Math.exp(x) - 1, 2)
    const px = xOf(t), py = yOf(Math.min(f, 1.02))
    d += (i === 0 ? 'M' : 'L') + px.toFixed(1) + ' ' + py.toFixed(1) + ' '
  }
  p.push(`<path d="${d}" fill="none" stroke="${cA.green}" stroke-width="2.6"/>`)
  // the pinned points
  const pt1x = xOf(1 / 4), pt1y = yOf(0.30409)
  const pt2x = xOf(1), pt2y = yOf(0.92067)
  p.push(qchemADot(pt1x, pt1y, cA.orange, 4.5))
  p.push(qchemATxt(pt1x + 8, pt1y + 22, 'T = \u03b8E/4: 30.41%', 11.5, cA.orange, 'start', '700'))
  p.push(qchemADot(pt2x, pt2y, cA.orange, 4.5))
  p.push(qchemATxt(pt2x + 10, pt2y - 14, 'T = \u03b8E: 92.07%', 11.5, cA.orange, 'start', '700'))
  // the Dulong-Petit ceiling
  p.push(qchemALine(L, yOf(1), Rr + 10, yOf(1), cA.red, 1.4, '7 5'))
  p.push(qchemATxt(Rr - 4, yOf(1) - 10, 'Dulong-Petit ceiling 3R', 11.5, cA.red, 'end'))
  p.push(qchemATxt((L + Rr) / 2, 32, 'The Einstein curve: the solid gives up its 3R only as T passes \u03b8E', 13.5, cA.tealInk, 'middle', '700'))
  p.push(qchemATxt((L + Rr) / 2, H - 12, 'C\u1d20 = 3R x\u00b2 e\u02e3/(e\u02e3\u22121)\u00b2 with x = \u03b8E/T (one pinned frequency)', 11.5, cA.mid))
  return qchemASvg(W, H, 'Einstein heat-capacity curve with the two pinned census points', p.join(''))
}

/* Fig 4 — the Balmer strip: four pinned lines + the limit */
const qchemAFig4 = (): string => {
  const p: string[] = []
  const L = 90, Rr = 600
  const xOf = (nm: number): number => L + (nm - 380) / (700 - 380) * (Rr - L)
  // the axis
  p.push(qchemALine(L, 300, Rr, 300, cA.ink, 1.6))
  for (const nm of [380, 420, 460, 500, 540, 580, 620, 660, 700]) {
    p.push(qchemALine(xOf(nm), 300, xOf(nm), 306, cA.mid, 1.2))
    p.push(qchemATxt(xOf(nm), 322, String(nm), 10.5, cA.mid))
  }
  p.push(qchemATxt((L + Rr) / 2, 344, 'wavelength (nm, air)', 12, cA.mid))
  // the Balmer lines
  const lines: Array<[number, string, string]> = [
    [410.174, 'H\u03b4 (n=6)', cA.green],
    [434.1719, 'H\u03b3 (n=5)', cA.teal],
    [486.2737, 'H\u03b2 (n=4)', cA.amber],
    [656.2852, 'H\u03b1 (n=3)', cA.red],
  ]
  for (const [nm, name, col] of lines) {
    const x = xOf(nm)
    p.push(qchemALine(x, 210, x, 296, col, 3.2))
    const up = nm < 420  // H-delta rides high, clear of its H-gamma neighbour
    p.push(qchemATxt(x, up ? 150 : 196, name, 12, cA.tealInk, 'middle', '700'))
    p.push(qchemATxt(x, up ? 168 : 178, `${nm.toFixed(2)}`, 10.5, cA.mid))
  }
  // the limit tick
  p.push(qchemAArrow(xOf(385), 240, xOf(382), 240, cA.orange, 2.2))
  p.push(qchemATxt(xOf(392), 240, 'series limit 364.56 nm (Balmer\u2019s B)', 11.5, cA.orange, 'start'))
  // the bunching note
  p.push(qchemATxt((L + Rr) / 2, 118, 'The Balmer lines bunch toward the violet: the n²/(n² − 4) rhythm', 13.5, cA.tealInk, 'middle', '700'))
  p.push(qchemATxt((L + Rr) / 2, 388, 'catalog air wavelengths \u2014 Balmer\u2019s fitted B reproduces each line within ~0.01%', 11.5, cA.mid))
  return qchemASvg(640, 410, 'The four pinned Balmer lines on the visible strip with the series limit', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (rebuilt from each solution's own numbers)  */
/* ------------------------------------------------------------------ */

/* Sol panel 1 — the threshold-ladder working for the photoelectric exercise */
const qchemASol1 = (): string => {
  const p: string[] = []
  p.push(qchemALine(90, 300, 560, 300, cA.ink, 1.5))
  const xOf = (nm: number): number => 90 + (nm - 100) / 700 * 470
  p.push(qchemATxt(325, 330, 'wavelength (nm)', 11.5, cA.mid))
  for (const nm of [200, 300, 400, 500, 600, 700]) {
    p.push(qchemALine(xOf(nm), 300, xOf(nm), 306, cA.mid, 1.2))
    p.push(qchemATxt(xOf(nm), 322, String(nm), 10.5, cA.mid))
  }
  // Cs threshold
  const xc = xOf(579.37)
  p.push(qchemALine(xc, 120, xc, 296, cA.red, 2.6))
  p.push(qchemATxt(xc, 106, '\u03bb\u2080(Cs) = 579.37 nm', 12, cA.tealInk, 'middle', '700'))
  // the 434.17 line lands violet-side of the threshold
  const xl = xOf(434.17)
  p.push(qchemALine(xl, 150, xl, 296, cA.teal, 2.2))
  p.push(qchemATxt(xl, 136, '434.17 nm line', 11.5, cA.teal))
  p.push(qchemAArrow((xl + xc) / 2, 180, xc - 14, 172, cA.orange, 2))
  p.push(qchemATxt((xl + xc) / 2, 205, 'violet of \u03bb\u2080: emission YES', 11.5, cA.orange))
  p.push(qchemATxt(325, 46, 'The threshold test: is the line violet enough for caesium?', 13, cA.tealInk, 'middle', '700'))
  p.push(qchemATxt(325, 366, 'E = hc/\u03bb \u2192 1239.842/434.1719 = 2.8542 eV vs \u03c6(Cs) = 2.14 eV', 11.5, cA.mid))
  return qchemASvg(640, 390, 'Threshold working: the 434.17 nm line against the caesium threshold', p.join(''))
}

/* Sol panel 2 — the Einstein heat-capacity working */
const qchemASol2 = (): string => {
  const p: string[] = []
  const L = 80, Rr = 560, T = 70, B = 320
  const yOf = (frac: number): number => B - frac * (B - T)
  p.push(qchemALine(L, B, Rr + 10, B, cA.ink, 1.5))
  p.push(qchemALine(L, B, L, T - 10, cA.ink, 1.5))
  p.push(qchemATxt((L + Rr) / 2, B + 28, 'T / \u03b8E \u2192 (0.25, 1.0) the two asked points', 11.5, cA.mid))
  p.push(qchemATxt(L - 30, (T + B) / 2, 'C\u1d20/3R', 11.5, cA.mid))
  // bars
  const bars: Array<[string, number, string]> = [
    ['T = \u03b8E/4', 0.30409, cA.amber],
    ['T = \u03b8E', 0.92067, cA.green],
    ['T \u2192 \u221e (limit)', 1.0, cA.red],
  ]
  let x = L + 60
  for (const [lab, fr, col] of bars) {
    p.push(qchemARect(x - 34, yOf(fr), 68, B - yOf(fr), cA.panel, col))
    p.push(qchemALine(x - 34, yOf(fr), x + 34, yOf(fr), col, 2.4))
    p.push(qchemATxt(x, yOf(fr) - 10, `${(fr * 100).toFixed(2)}%`, 11.5, cA.tealInk, 'middle', '700'))
    p.push(qchemATxt(x, B + 16, lab, 10.5, cA.mid))
    x += 150
  }
  p.push(qchemATxt((L + Rr) / 2, 44, 'The Einstein census: the two pinned points against the 3R ceiling', 13, cA.tealInk, 'middle', '700'))
  p.push(qchemATxt((L + Rr) / 2, 356, 'x = 4 gives 16e\u2074/(e\u2074\u22121)\u00b2 = 0.30409 of 3R; x = 1 gives e/(e\u22121)\u00b2 = 0.92067 of 3R', 11.5, cA.mid))
  return qchemASvg(640, 380, 'Heat-capacity working: the two Einstein census points as bars', p.join(''))
}

/* Sol panel 3 — the Balmer arithmetic working */
const qchemASol3 = (): string => {
  const p: string[] = []
  p.push(qchemARect(40, 40, 560, 92, cA.panel, cA.green))
  p.push(qchemATxt(320, 66, 'Balmer\u2019s formula: \u03bb = 364.56 \u00d7 n\u00b2/(n\u00b2 \u2212 4) nm (air)', 13.5, cA.tealInk, 'middle', '700'))
  p.push(qchemATxt(320, 94, 'n = 5: 364.56 × 25/21 = 434.00 nm — the measured line: 434.1719 nm (0.04% gap)', 12.5, cA.ink))
  p.push(qchemATxt(320, 120, 'the factor 25/21 carries the whole answer \u2014 one division, one wavelength', 11, cA.mid))
  // the series rhythm strip
  const xs: Array<[number, string]> = [[90, 'n=3'], [230, 'n=4'], [370, 'n=5'], [510, 'n=6']]
  for (const [x, lab] of xs) {
    p.push(qchemARect(x - 40, 180, 80, 46, cA.panel, cA.teal))
    p.push(qchemATxt(x, 208, lab, 12.5, cA.tealInk, 'middle', '700'))
  }
  p.push(qchemATxt(90, 250, '656.29', 11.5, cA.ink))
  p.push(qchemATxt(230, 250, '486.27', 11.5, cA.ink))
  p.push(qchemATxt(370, 250, '434.17', 11.5, cA.ink))
  p.push(qchemATxt(510, 250, '410.17', 11.5, cA.ink))
  p.push(qchemATxt(320, 286, 'the bunching rhythm: gaps shrink as n grows', 11.5, cA.mid))
  p.push(qchemATxt(320, 330, 'Every value is the SAME division with a new n \u2014 the register\u2019s whole secret', 12.5, cA.tealInk, 'middle', '700'))
  return qchemASvg(640, 360, 'Balmer working: the n=5 division and the series rhythm', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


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


/* ==================================================================
 * seat C — lesson 1.3 'The Wave Honesty'
 * Quantum Chemistry ch.1 'The Chemical Origins of Quantum' (the book's
 * FIRST written chapter; EXAM-GAP LANE RUN 9, the ALL-SUBJECTS rotation
 * slot 10: chemistry/quantum-chemistry). Authored orchestrator-solo
 * after the gateway's empty-response wall killed the seat twice (the
 * run-5/6/7/8 precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch01-wip/pin_check_qchem1.py (128/128 GREEN, run
 * before any prose). Official ground this fire: the GATE CY 2026
 * syllabus quantum register, the CSIR-NET chemical-sciences syllabus,
 * the NIST CODATA 2018 constant set, and the standard Davisson-Germer
 * textbook census (d = 0.91 A for the Ni planes, cited as standard).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const cC = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const fC = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rC = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat C SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const qchemCTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cC.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rC(x)}" y="${rC(y)}" font-family="${fC}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cC.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rC(x1)}" y1="${rC(y1)}" x2="${rC(x2)}" y2="${rC(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemCDot = (x: number, y: number, color = cC.ink, r = 3.5): string =>
  `<circle cx="${rC(x)}" cy="${rC(y)}" r="${r}" fill="${color}"/>`

const qchemCRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rC(x)}" y="${rC(y)}" width="${rC(w)}" height="${rC(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemCArrow = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemCLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rC(x2)},${rC(y2)} ${rC(bx + px * 4.5)},${rC(by + py * 4.5)} ${rC(bx - px * 4.5)},${rC(by - py * 4.5)}" fill="${color}"/>`
}

const qchemCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned constants for seat C's arithmetic (mirrors pin_check_qchem1.py) */
const hC = 6.62607015e-34
const meC = 9.1093837015e-31
const ecC = 1.602176634e-19
const a0C = 5.29177210903e-11
/* the pinned electron census: V -> lambda in angstroms */
const lamE = (V: number): number => hC / Math.sqrt(2 * meC * ecC * V) * 1e10

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — lambda vs V: the 1/sqrt(V) curve with the six pinned points */
const qchemCFig1 = (): string => {
  const p: string[] = []
  const L = 80, Rr = 580, T = 60, B = 340
  // x axis: V from 0..110 (nonlinear feel via sqrt spacing), y: lambda 0..4.2 A
  const xOf = (V: number): number => L + Math.sqrt(V / 110) * (Rr - L)
  const yOf = (lam: number): number => B - (lam / 4.2) * (B - T)
  p.push(qchemALineC(L, B, Rr + 12, B))
  p.push(qchemCArrow(Rr + 12, B, Rr + 26, B, cC.ink, 1.6))
  p.push(qchemCLine(L, B, L, T - 12, cC.ink, 1.6))
  p.push(qchemCArrow(L, T - 12, L, T - 26, cC.ink, 1.6))
  p.push(qchemCTxt((L + Rr) / 2 + 10, B + 44, 'accelerating voltage V (volts)', 12, cC.mid))
  p.push(qchemCTxt(L - 34, (T + B) / 2, 'λ (Å)', 12.5, cC.mid))
  for (const V of [10, 25, 50, 75, 100]) {
    p.push(qchemCLine(xOf(V), B, xOf(V), B + 5, cC.mid, 1.2))
    p.push(qchemCTxt(xOf(V), B + 20, String(V), 10.5, cC.mid))
  }
  for (const lam of [1, 2, 3, 4]) {
    p.push(qchemCLine(L - 5, yOf(lam), L, yOf(lam), cC.mid, 1.2))
    p.push(qchemCTxt(L - 10, yOf(lam) + 4, String(lam), 10.5, cC.mid, 'end'))
  }
  // the curve
  let d = ''
  for (let i = 0; i <= 140; i++) {
    const V = 1 + (i / 140) * 109
    const lam = 12.264259661581491 / Math.sqrt(V)
    d += (i === 0 ? 'M' : 'L') + xOf(V).toFixed(1) + ' ' + yOf(Math.min(lam, 4.2)).toFixed(1) + ' '
  }
  p.push(`<path d="${d}" fill="none" stroke="${cC.green}" stroke-width="2.6"/>`)
  // pinned census points
  const pts: Array<[number, number, string]> = [
    [10, 3.8783, '10 V'],
    [50, 1.7344, '50 V'],
    [100, 1.2264, '100 V'],
  ]
  for (const [V, lam, lab] of pts) {
    p.push(qchemCDot(xOf(V), yOf(lam), cC.orange, 4.5))
    const inward = V >= 100
    p.push(qchemCTxt(inward ? xOf(V) - 10 : xOf(V) + 10, yOf(lam) - 12, `${lab}: ${lam.toFixed(4)} Å`, 11, cC.orange, inward ? 'end' : 'start', '700'))
  }
  p.push(qchemCTxt((L + Rr) / 2, 34, 'The electron\u2019s wavelength: λ = 12.264/√V Å — the whole census is one division', 13.5, cC.tealInk, 'middle', '700'))
  p.push(qchemCTxt((L + Rr) / 2, 406, 'the 1/√V law: quadruple the voltage, halve the wavelength', 11.5, cC.mid))
  return qchemCSvg(640, 415, 'Electron wavelength against accelerating voltage with three pinned census points', p.join(''))
}

/* helper alias to keep Fig1 body terse */
function qchemALineC(x1: number, y1: number, x2: number, y2: number): string {
  return qchemCLine(x1, y1, x2, y2, cC.ink, 1.6)
}

/* Fig 2 — the standing-wave orbits: n = 1, 2, 3 with whole wavelengths fitted */
const qchemCFig2 = (): string => {
  const p: string[] = []
  const cx = 320
  const orbit = (n: number, R: number, col: string): void => {
    p.push(`<circle cx="${cx}" cy="225" r="${R}" fill="none" stroke="${col}" stroke-width="2.2"/>`)
    p.push(qchemCDot(cx, 225, cC.ink, 4))
    // n wavelength arcs as alternating chord segments around the circle
    const segs = n * 2
    for (let k = 0; k < segs; k++) {
      const a1 = (k / segs) * 2 * Math.PI - Math.PI / 2
      const a2 = ((k + 1) / segs) * 2 * Math.PI - Math.PI / 2
      const mid = (k + 0.5) / segs * 2 * Math.PI - Math.PI / 2
      const isPos = k % 2 === 0
      p.push(`<path d="M ${(cx + R * Math.cos(a1)).toFixed(1)} ${(225 + R * Math.sin(a1)).toFixed(1)} A ${R} ${R} 0 0 1 ${(cx + R * Math.cos(a2)).toFixed(1)} ${(225 + R * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${isPos ? cC.amber : cC.orange}" stroke-width="${isPos ? 3.4 : 3.4}" stroke-dasharray="${isPos ? '' : '4 3'}"/>`)
      // node dots at the joins
      p.push(qchemCDot(cx + R * Math.cos(a1), 225 + R * Math.sin(a1), cC.teal, 2.8))
      void mid
    }
    p.push(qchemCTxt(cx + R * Math.cos(-Math.PI / 4), 225 + R * Math.sin(-Math.PI / 4) - 12, `n = ${n}`, 12.5, col, 'middle', '700'))
  }
  orbit(1, 60, cC.red)
  orbit(2, 105, cC.amber)
  orbit(3, 150, cC.green)
  p.push(qchemCTxt(cx, 44, 'The standing-wave reading: 2πr = nλ — whole waves only', 13.5, cC.tealInk, 'middle', '700'))
  p.push(qchemCTxt(90, 62, 'amber/orange arcs: one', 10.5, cC.mid, 'start'))
  p.push(qchemCTxt(90, 78, 'wavelength alternates', 10.5, cC.mid, 'start'))
  p.push(qchemCTxt(90, 94, 'sign around the ring', 10.5, cC.mid, 'start'))
  p.push(qchemCTxt(cx, 400, 'r\u2099 = n² a\u2080 (0.529, 2.117, 4.763 Å) — the orbit only survives if a whole number of wavelengths fits', 11.5, cC.mid))
  return qchemCSvg(640, 415, 'Standing-wave orbits for n = 1, 2 and 3 with wavelength segments and node dots', p.join(''))
}

/* Fig 3 — the Davisson-Germer geometry with the pinned Bragg working */
const qchemCFig3 = (): string => {
  const p: string[] = []
  // the nickel crystal block
  p.push(qchemCRect(240, 250, 220, 90, cC.panel, cC.green))
  // the crystal face line
  p.push(qchemCLine(240, 250, 460, 250, cC.green, 2.4))
  // lattice planes (diagonal hatching within the block)
  for (let i = 1; i <= 4; i++) {
    p.push(qchemCLine(240, 250 + i * 18, 460, 250 + i * 18, cC.sep, 1.2))
  }
  // incident beam
  p.push(qchemCArrow(120, 130, 330, 246, cC.amber, 2.6))
  p.push(qchemCTxt(130, 118, '54-V electron beam', 12, cC.amber, 'start', '700'))
  // scattered beam at the pinned angle
  p.push(qchemCArrow(340, 250, 520, 140, cC.orange, 2.6))
  p.push(qchemCTxt(468, 122, 'detector: the 65° peak', 12, cC.orange, 'start', '700'))
  // the angle arc
  p.push(`<path d="M 340 210 A 40 40 0 0 1 372 224" fill="none" stroke="${cC.mid}" stroke-width="1.6"/>`)
  p.push(qchemCTxt(384, 214, 'φ', 12.5, cC.mid))
  // the Bragg-plane spacing annotation
  p.push(qchemCArrow(475, 320, 475, 260, cC.teal, 2))
  p.push(qchemCTxt(528, 292, 'd = 0.91 Å', 12, cC.teal, 'start', '700'))
  p.push(qchemCTxt(320, 386, 'Bragg side: 2 d sin 65° = 2 × 0.91 × 0.9063 = 1.6495 Å', 12.5, cC.ink, 'middle', '700'))
  p.push(qchemCTxt(320, 410, 'de Broglie side: λ = 12.264/√54 = 1.6690 Å — the two agree within 1.2%', 12, cC.teal))
  p.push(qchemCTxt(320, 40, 'Davisson-Germer 1927: the electron arrives as a wave and leaves its wavelength', 13.5, cC.tealInk, 'middle', '700'))
  return qchemCSvg(640, 430, 'The Davisson-Germer geometry with the Bragg and de Broglie sides of the census', p.join(''))
}

/* Fig 4 — the absurdity ladder: electron, ball, car on a log axis */
const qchemCFig4 = (): string => {
  const p: string[] = []
  const L = 90, Rr = 590, B = 300
  // log10(lambda) from -40 (1e-40) to 0 (1 m)
  const xOf = (lg: number): number => L + (lg + 40) / 40 * (Rr - L)
  p.push(qchemCLine(L, B, Rr, B, cC.ink, 1.6))
  const ticks: Array<[number, string]> = [
    [-40, '10⁻⁴⁰'], [-30, '10⁻³⁰'], [-20, '10⁻²⁰'], [-10, '10⁻¹⁰'], [0, '1 m'],
  ]
  for (const [lg, lab] of ticks) {
    p.push(qchemCLine(xOf(lg), B, xOf(lg), B + 5, cC.mid, 1.2))
    p.push(qchemCTxt(xOf(lg), B + 22, lab, 10.5, cC.mid))
  }
  const rows: Array<[number, number, string, string, string]> = [
    [Math.log10(1.2264e-10), 'electron at 100 V', '1.2264 Å = 10⁻¹⁰ m', cA2C.green],
    [Math.log10(6.626e-31), '1-g ball at 1 m/s', '6.63 × 10⁻³¹ m', cA2C.amber],
    [Math.log10(2.2087e-38), '1000-kg car at 30 m/s', '2.21 × 10⁻³⁸ m', cA2C.red],
  ]
  let y = 90
  for (const [lg, name, lam, col] of rows) {
    p.push(qchemCDot(xOf(lg), y, col, 6))
    p.push(qchemCLine(L, y, xOf(lg), y, col, 2.2))
    p.push(qchemCTxt(L + 4, y - 12, name, 12, cC.tealInk, 'start', '700'))
    p.push(qchemCTxt(L + 4, y + 18, lam, 11, cC.mid, 'start'))
    y += 70
  }
  p.push(qchemATxtC((L + Rr) / 2, 44, 'The absurdity ladder: only the electron\u2019s wavelength lands where instruments can see', 13.5, cC.tealInk, 'middle', '700'))
  p.push(qchemCTxt((L + Rr) / 2, 372, 'de Broglie\u2019s law is universal — the bench just cannot interrogate a 10⁻³¹-metre wave', 11.5, cC.mid))
  return qchemCSvg(640, 395, 'The wavelength ladder comparing electron, ball and car de Broglie wavelengths on a log scale', p.join(''))
}

/* small color alias for Fig4 rows (same 11-hex census) */
const cA2C = { green: '#2563eb', amber: '#d97706', red: '#dc2626' }
function qchemATxtC(x: number, y: number, s: string, size: number, color: string, anchor: string, weight: string): string {
  return qchemCTxt(x, y, s, size, color, anchor, weight)
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (rebuilt from each solution's own numbers)  */
/* ------------------------------------------------------------------ */

/* Sol panel 1 — the 54-V census working */
const qchemCSol1 = (): string => {
  const p: string[] = []
  p.push(qchemCRect(40, 40, 560, 96, cC.panel, cC.green))
  p.push(qchemCTxt(320, 68, 'λ = h/√(2 m e V) = 12.264/√V Å', 13.5, cC.tealInk, 'middle', '700'))
  p.push(qchemCTxt(320, 96, 'V = 54: 12.264/√54 = 12.264/7.3485 = 1.6690 Å', 12.5, cC.ink))
  p.push(qchemCTxt(320, 122, 'one division — the shortcut carries the whole census', 11, cC.mid))
  // the comparison bars
  const bars: Array<[string, number, string]> = [
    ['de Broglie', 1.6690, cC.green],
    ['Bragg (2 × 0.91 × sin 65°)', 1.6495, cC.orange],
  ]
  let x = 150
  const yOf = (lam: number): number => 300 - (lam / 2) * 160
  for (const [lab, lam, col] of bars) {
    p.push(qchemCRect(x - 60, yOf(lam), 120, 300 - yOf(lam), cC.panel, col))
    p.push(qchemCTxt(x, yOf(lam) - 10, `${lam.toFixed(4)} Å`, 12, cC.tealInk, 'middle', '700'))
    p.push(qchemCTxt(x, 324, lab, 10.5, cC.mid))
    x += 280
  }
  p.push(qchemCTxt(320, 366, '1.6690 − 1.6495 = 0.0195 Å — the honest gap that made the wave real', 12.5, cC.tealInk, 'middle', '700'))
  return qchemCSvg(640, 390, 'The 54-volt census working: the de Broglie division against the Bragg measurement', p.join(''))
}

/* Sol panel 2 — the standing-wave check for n = 2 */
const qchemCSol2 = (): string => {
  const p: string[] = []
  const cx = 200, cy = 210, R = 100
  p.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${cC.amber}" stroke-width="2.4"/>`)
  p.push(qchemCDot(cx, cy, cC.ink, 4))
  for (let k = 0; k < 4; k++) {
    const a1 = (k / 4) * 2 * Math.PI - Math.PI / 2
    const a2 = ((k + 1) / 4) * 2 * Math.PI - Math.PI / 2
    const isPos = k % 2 === 0
    p.push(`<path d="M ${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)} A ${R} ${R} 0 0 1 ${(cx + R * Math.cos(a2)).toFixed(1)} ${(cy + R * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${isPos ? cC.amber : cC.orange}" stroke-width="3.4"${isPos ? '' : ' stroke-dasharray="4 3"'}/>`)
    p.push(qchemCDot(cx + R * Math.cos(a1), cy + R * Math.sin(a1), cC.teal, 3))
  }
  p.push(qchemCTxt(cx, cy + 4, 'n = 2', 13, cC.tealInk, 'middle', '700'))
  // the arithmetic panel
  p.push(qchemCRect(370, 80, 220, 150, cC.panel, cC.green))
  p.push(qchemCTxt(480, 108, 'circumference 2πr₂', 12, cC.tealInk, 'middle', '700'))
  p.push(qchemCTxt(480, 132, '= 2π × 4a₀', 12.5, cC.ink))
  p.push(qchemCTxt(480, 156, '= 8π a₀', 12.5, cC.ink))
  p.push(qchemCTxt(480, 180, 'λ₂ = h/(m·v₂) = 2·(h/(m·v₁))', 11.5, cC.ink))
  p.push(qchemCTxt(480, 204, '= 2 × 2πa₀ = 4πa₀', 11.5, cC.ink))
  p.push(qchemCTxt(480, 226, '2 wavelengths fit exactly', 11.5, cC.orange, 'middle', '700'))
  p.push(qchemCTxt(320, 300, 'The Bohr orbit IS the standing wave: the quantization rule falls out of the geometry', 13, cC.tealInk, 'middle', '700'))
  p.push(qchemCTxt(320, 330, 'r₂ = 4a₀ = 2.1167 Å; v₂ = v₁/2; exactly two full wavelengths ride the ring', 11.5, cC.mid))
  return qchemCSvg(640, 360, 'The n = 2 standing-wave check with the circumference arithmetic panel', p.join(''))
}

/* Sol panel 3 — the macroscopic absurdity working */
const qchemCSol3 = (): string => {
  const p: string[] = []
  p.push(qchemCRect(40, 40, 560, 100, cC.panel, cC.green))
  p.push(qchemCTxt(320, 68, 'λ(ball) = h/(m v) = 6.62607015 × 10⁻³⁴/(0.001 × 1)', 13, cC.tealInk, 'middle', '700'))
  p.push(qchemATxtC(320, 96, '= 6.626 × 10⁻³¹ m', 13, cC.ink, 'middle', '700'))
  p.push(qchemCTxt(320, 122, 'twenty-one orders of magnitude below an atom\u2019s own spacing', 11, cC.mid))
  // comparison: the electron's atomic-scale lambda vs the ball's
  const rows: Array<[string, string, string]> = [
    ['electron at 100 V', '1.2264 Å', 'interatomic spacing scale — diffraction works'],
    ['the ball', '6.63 × 10⁻³¹ m', 'no lattice, no slit, no detector can register it'],
  ]
  let y = 190
  for (const [name, lam, verdict] of rows) {
    p.push(qchemCRect(60, y, 520, 52, cC.panel2, cC.teal))
    p.push(qchemCTxt(84, y + 22, name, 12, cC.tealInk, 'start', '700'))
    p.push(qchemCTxt(84, y + 40, lam, 11.5, cC.ink, 'start'))
    p.push(qchemCTxt(560, y + 32, verdict, 10.5, cC.mid, 'end'))
    y += 70
  }
  p.push(qchemATxtC(320, 360, 'The law never stops working — the world just stops asking it', 13, cC.tealInk, 'middle', '700'))
  return qchemCSvg(640, 385, 'The macroscopic absurdity working: the ball\u2019s wavelength against the electron\u2019s', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/* ==================================================================
 * seat D — lesson 1.4 'The Dual Register'
 * Quantum Chemistry ch.1 'The Chemical Origins of Quantum'
 * (EXAM-GAP LANE RUN 9, the ALL-SUBJECTS rotation slot 10: chemistry —
 * the quantum-chemistry book's FIRST written chapter; this seat owns
 * the chemist's payoff lesson — photon and electron both carry the two
 * ledgers, the double slit makes the wave honest, Born's rule turns it
 * into the electron-density map, and the uncertainty floor explains why
 * the atom stands. The orbital idea is PREVIEWED only; the full craft
 * is ch.2+ per the book plan.)
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch01-wip/pin_check_qchem1.py (128/128 GREEN, run
 * before any prose). Official ground this fire: the GATE CY 2026
 * syllabus quantum register, the CSIR-NET chemical-sciences syllabus,
 * and NIST CODATA 2018 constants. STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const cD = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / the collapsed-atom path
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const fD = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rD = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemD SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const qchemDTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cD.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rD(x)}" y="${rD(y)}" font-family="${fD}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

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

const qchemDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned constants for seat D (mirrors pin_check_qchem1.py) */
const hD = 6.62607015e-34 // J s, exact (2019 SI)
const hbarD = 1.054571817e-34 // J s (CODATA)
const cDspeed = 299792458 // m/s, exact
const eD = 1.602176634e-19 // C, exact
const meD = 9.1093837015e-31 // kg (CODATA)
const a0D = 5.29177210903e-11 // m (Bohr radius, CODATA)
const alphaD = 7.2973525693e-3 // fine-structure constant
const RinfD = 10973731.568160 // m^-1 (CODATA)

/* electron de Broglie wavelength from an accelerating voltage (lesson 1.3's shortcut) */
const lamED = (V: number): number => hD / Math.sqrt(2 * meD * eD * V)

/* ------------------------------------------------------------------ */
/* body figures (STAGE 2)                                              */
/* ------------------------------------------------------------------ */

/* Fig 1 — the two-ledger table: photon and electron rows, E and p columns */
const qchemDFig1 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(360, 26, 'THE TWO LEDGERS — one beam of light, two books', 13.5, cD.tealInk, 'middle', '700'))
  // header band + grid
  p.push(qchemDRect(18, 44, 692, 26, cD.panel, 'none', 0))
  p.push(qchemDRect(18, 44, 692, 186, 'none', cD.ink, 2.2))
  p.push(qchemDLine(18, 70, 710, 70, cD.ink, 2))
  p.push(qchemDLine(18, 150, 710, 150, cD.mid, 1.4))
  p.push(qchemDLine(150, 44, 150, 230, cD.mid, 1.4))
  p.push(qchemDLine(430, 44, 430, 230, cD.mid, 1.4))
  // headers
  p.push(qchemDTxt(290, 62, 'energy ledger', 12.5, cD.teal, 'middle', '700'))
  p.push(qchemDTxt(570, 62, 'momentum ledger', 12.5, cD.teal, 'middle', '700'))
  // photon row
  p.push(qchemDTxt(84, 108, 'the photon', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 96, 'E = hν = hc/λ', 13, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 118, '500 nm → 2.4797 eV', 12, cD.amber))
  p.push(qchemDTxt(570, 96, 'p = h/λ = E/c', 13, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(570, 118, '500 nm → 1.3252×10⁻²⁷ kg m s⁻¹', 12, cD.amber))
  // electron row
  p.push(qchemDTxt(84, 188, 'the electron', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 178, 'KE = ½mv² (v set by the circuit)', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 200, 'the rest book: 511.0 keV — closed, stays closed', 11.5, cD.amber))
  p.push(qchemDTxt(570, 178, 'p = mv = h/λ', 13, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(570, 200, '100 V → λ = 1.2264 Å (lesson 1.3)', 11.5, cD.amber))
  // the tie
  p.push(qchemDTxt(360, 256, 'E = pc ties the photon\u2019s books: 1.3252×10⁻²⁷ kg m s⁻¹ × 2.99792458×10⁸ m s⁻¹ → 2.4797 eV — verified', 11.5, cD.teal))
  return qchemDSvg(720, 280, 'The two-ledger table: photon and electron rows, energy and momentum columns, the pinned values in the cells', p)
}

/* Fig 2 — the double-slit buildup with the pinned 0.1226 mm spacing */
const qchemDFig2 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(380, 26, 'Δy = λL/d — the spacing our geometry owes', 13, cD.tealInk, 'middle', '700'))
  // source
  p.push(qchemDRect(30, 116, 34, 20, cD.panel, cD.ink, 2))
  p.push(qchemDTxt(47, 106, '100-V electrons', 11, cD.ink))
  p.push(qchemDTxt(47, 152, 'λ = 1.2264 Å', 11, cD.amber))
  // barrier with two slits (segments y 76..100, 110..130, 140..170)
  p.push(qchemDRect(180, 76, 6, 24, cD.ink, 'none', 0))
  p.push(qchemDRect(180, 110, 6, 20, cD.ink, 'none', 0))
  p.push(qchemDRect(180, 140, 6, 30, cD.ink, 'none', 0))
  p.push(qchemDArrow(172, 135, 172, 105, cD.amber, 1.8))
  p.push(qchemDTxt(166, 124, 'd = 1 µm', 11, cD.amber, 'end'))
  // wavelets from the two slit centres
  for (const [sy, col] of [[105, cD.teal], [135, cD.teal]] as Array<[number, string]>) {
    for (const r of [40, 62, 84]) {
      const pts: string[] = []
      for (let i = 0; i <= 24; i++) {
        const th = (-55 + (i / 24) * 110) * Math.PI / 180
        pts.push(`${rD(186 + r * Math.cos(th))},${rD(sy + r * Math.sin(th))}`)
      }
      p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="1.4" opacity="0.75"/>`)
    }
  }
  // screen + fringes
  p.push(qchemDLine(520, 40, 520, 210, cD.ink, 2.6))
  p.push(qchemDTxt(532, 50, 'screen', 10.5, cD.mid, 'start'))
  for (const [my, w] of [[47, 9], [73, 15], [99, 21], [125, 27], [151, 21], [177, 15], [203, 9]] as Array<[number, number]>) {
    p.push(qchemDRect(520, my - w / 2, w, w, cD.amber, 'none', 0))
  }
  // Δy bracket between adjacent maxima
  p.push(qchemDLine(556, 99, 556, 125, cD.orange, 1.8))
  p.push(qchemDLine(552, 99, 560, 99, cD.orange, 1.8))
  p.push(qchemDLine(552, 125, 560, 125, cD.orange, 1.8))
  p.push(qchemDTxt(564, 116, 'Δy = 0.1226 mm', 11.5, cD.orange, 'start', '700'))
  // L bracket
  p.push(qchemDArrow(186, 222, 520, 222, cD.mid, 1.6))
  p.push(qchemDArrow(520, 222, 186, 222, cD.mid, 1.6))
  p.push(qchemDTxt(353, 240, 'L = 1 m', 11.5, cD.ink))
  // the single-electron buildup strip (schematic)
  const stripes = [15, 42, 70, 97, 125]
  for (const [px, py, lbl] of [[60, 252, 'a few landings: dots'], [300, 252, 'more: stripes whisper'], [540, 252, 'the full beam: fringes']] as Array<[number, number, string]>) {
    p.push(qchemDRect(px, py, 140, 42, cD.paper, cD.mid, 1.4))
    p.push(qchemDTxt(px + 70, py + 56, lbl, 10, cD.mid))
  }
  const dots1 = [[12, 8], [40, 30], [70, 15], [95, 34], [120, 10], [25, 22], [60, 36], [110, 25], [85, 5], [130, 32]]
  for (const [dx, dy] of dots1) p.push(qchemDDot(60 + dx, 252 + dy, cD.mid, 2))
  const dots2 = [[22, 9], [19, 30], [24, 20], [49, 12], [52, 28], [69, 33], [72, 6], [96, 15], [99, 30], [123, 22], [126, 8], [70, 19], [45, 35], [100, 5]]
  for (const [dx, dy] of dots2) p.push(qchemDDot(300 + dx, 252 + dy, cD.mid, 2))
  for (const sx of stripes) p.push(qchemDRect(540 + sx - 2.5, 254, 5, 38, cD.amber, 'none', 0))
  return qchemDSvg(760, 320, 'The double-slit buildup: 100-V electrons, slits 1 micrometre apart, screen 1 metre away, fringes 0.1226 mm apart', p)
}

/* Fig 3 — the confinement KE floor vs confinement radius (log-log, the ×4 law) */
const qchemDFig3 = (): string => {
  const p: string[] = []
  const W = 720, H = 300, x0 = 84, y0 = 236, Wp = 560, Hp = 180
  const FLOOR = 3.4014232766
  const xr = (r: number): number => x0 + ((Math.log10(r) + 0.60206) / 1.20412) * Wp
  const ye = (e: number): number => y0 - ((Math.log10(e) + 0.69897) / 2.30103) * Hp
  p.push(qchemDTxt(360, 22, 'THE CONFINEMENT RENT — halve the room, quadruple the floor', 13, cD.tealInk, 'middle', '700'))
  // gridlines + y labels
  for (const e of [0.25, 0.5, 1, 2, 4, 8, 16, 32]) {
    p.push(qchemDLine(x0, ye(e), x0 + Wp, ye(e), cD.faint, 1))
    p.push(qchemDTxt(x0 - 6, ye(e) + 4, `${e}`, 9.5, cD.mid, 'end'))
  }
  // axes
  p.push(qchemDArrow(x0, y0, x0 + Wp + 22, y0, cD.ink, 2.2))
  p.push(qchemDArrow(x0, y0, x0, y0 - Hp - 16, cD.ink, 2.2))
  p.push(qchemDTxt(x0 + 300, y0 + 40, 'confinement radius Δx (units of a0)', 11.5, cD.ink, 'middle'))
  p.push(qchemDTxt(x0 - 14, y0 - Hp - 4, 'KE floor (eV)', 11.5, cD.ink, 'end'))
  for (const [r, lbl] of [[0.25, '¼a0'], [0.5, '½a0'], [1, 'a0'], [2, '2a0'], [4, '4a0']] as Array<[number, string]>) {
    p.push(qchemDLine(xr(r), y0, xr(r), y0 + 6, cD.mid, 1.6))
    p.push(qchemDTxt(xr(r), y0 + 22, lbl, 10.5, cD.mid))
  }
  // the 1/(dx)^2 curve
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const r = Math.pow(10, -0.535 + (i / 90) * (Math.log10(4) + 0.535))
    const e = FLOOR / (r * r)
    if (e <= 40) pts.push(`${rD(xr(r))},${rD(ye(e))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cD.green}" stroke-width="2.8"/>`)
  // the KE1 dashed level
  p.push(qchemDLine(x0, ye(13.6057), x0 + Wp, ye(13.6057), cD.teal, 1.6, '6 4'))
  p.push(qchemDTxt(x0 + Wp - 6, ye(13.6057) + 14, 'KE₁ = R∞hc', 11, cD.teal, 'end', '700'))
  // marked census points
  for (const [r, e, lbl, anchor] of [
    [2, 0.8504, '2a0 → 0.8504 eV', 'start'],
    [1, 3.4014, 'a0 → the floor 3.4014 eV', 'start'],
    [0.5, 13.6057, '½a0 → 13.6057 eV = KE₁', 'start'],
  ] as Array<[number, number, string, string]>) {
    p.push(qchemDDot(xr(r), ye(e), cD.orange, 4.5))
    p.push(qchemDTxt(xr(r) + 10, ye(e) - 10, lbl, 11, cD.orange, anchor as 'start' | 'end'))
  }
  p.push(qchemDTxt(240, 215, '×4 on every halving', 11, cD.orange, 'middle', '700'))
  // the binding footnote (U+2212 minus law)
  p.push(qchemDTxt(360, 292, 'at r = a0 the orbit\u2019s total energy reads −13.6057 eV — the minus is the binding', 11, cD.amber))
  return qchemDSvg(W, H, 'The confinement KE floor rises as one over the radius squared: the a0 floor of 3.4014 eV sits one x4 rung below KE1', p)
}

/* Fig 4 — the orbital preview: a cut-through of the psi-squared cloud */
const qchemDFig4 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 15, 'THE ORBITAL PREVIEW — ψ² AS A PICTURE', 13, cD.tealInk, 'middle', '700'))
  // concentric probability shells (outer first)
  for (const [r, op] of [[112, 0.03], [86, 0.05], [58, 0.08], [28, 0.12]] as Array<[number, number]>) {
    p.push(`<circle cx="210" cy="140" r="${r}" fill="${cD.teal}" fill-opacity="${op}" stroke="${cD.sep}" stroke-width="1.2"/>`)
  }
  p.push(qchemDDot(210, 140, cD.ink, 5))
  p.push(qchemDTxt(210, 166, 'nucleus', 10.5, cD.mid))
  p.push(qchemDArrow(210, 140, 210, 46, cD.amber, 1.8))
  p.push(qchemDTxt(220, 66, 'a0 = 0.5292 Å', 11, cD.amber, 'start'))
  p.push(qchemDTxt(210, 246, 'bright core, fading shells — a density, not a path', 11.5, cD.teal))
  // the reading on the right
  p.push(qchemDTxt(400, 60, 'THE ELECTRON DENSITY', 13, cD.tealInk, 'start', '700'))
  p.push(qchemDTxt(400, 86, 'the Born map: ψ² says where the', 12, cD.ink, 'start'))
  p.push(qchemDTxt(400, 104, 'electron is likely to be found —', 12, cD.ink, 'start'))
  p.push(qchemDTxt(400, 122, 'no orbit, no path, a cloud', 12, cD.ink, 'start'))
  p.push(qchemDTxt(400, 152, 'the full census — s, p, d shapes,', 11.5, cD.mid, 'start'))
  p.push(qchemDTxt(400, 168, 'nodes and all — is ch.4\u2019s craft', 11.5, cD.mid, 'start'))
  p.push(qchemDTxt(400, 196, 'this lesson only opens the door:', 11.5, cD.amber, 'start'))
  p.push(qchemDTxt(400, 212, 'the cloud is the chemist\u2019s map', 11.5, cD.amber, 'start'))
  return qchemDSvg(700, 270, 'The orbital preview: a cut-through of the psi-squared cloud as concentric probability shells around the nucleus', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (rebuilt from each solution\u2019s own numbers)          */
/* ------------------------------------------------------------------ */

/* Sol Fig A — the 500-nm photon's two books, tied by E = pc */
const qchemDFig5 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 24, 'THE 500-nm PHOTON\u2019S TWO BOOKS', 12.5, cD.tealInk, 'middle', '700'))
  p.push(qchemDRect(60, 44, 240, 70, cD.panel, cD.ink, 1.8))
  p.push(qchemDTxt(180, 68, 'E = hc/λ', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(180, 88, '1239.841984 eV·nm / 500 nm', 11, cD.amber))
  p.push(qchemDTxt(180, 106, '= 2.4797 eV', 12, cD.orange, 'middle', '700'))
  p.push(qchemDRect(400, 44, 240, 70, cD.panel, cD.ink, 1.8))
  p.push(qchemDTxt(520, 68, 'p = h/λ', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(520, 88, '6.62607015×10⁻³⁴ J s / 5.00×10⁻⁷ m', 10.5, cD.amber))
  p.push(qchemDTxt(520, 106, '= 1.3252×10⁻²⁷ kg m s⁻¹', 11.5, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(306, 79, 394, 79, cD.orange, 2.2))
  p.push(qchemDTxt(350, 68, '×c', 11.5, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 140, 'the tie, E = pc: 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J', 11.5, cD.teal))
  p.push(qchemDTxt(350, 158, '3.9729×10⁻¹⁹ J / 1.602176634×10⁻¹⁹ C = 2.4797 eV — the books agree', 11.5, cD.teal))
  p.push(qchemDTxt(350, 184, 'one wavelength, two ledgers, zero contradiction', 11, cD.mid))
  return qchemDSvg(700, 210, 'The 500-nm photon ledger: energy book and momentum book tied by E equals pc', p)
}

/* Sol Fig B — the fringe geometry and its doubling law */
const qchemDFig6 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 22, 'OUR DOUBLE SLIT — the spacing the geometry owes', 12.5, cD.tealInk, 'middle', '700'))
  p.push(qchemDRect(120, 52, 5, 40, cD.ink, 'none', 0))
  p.push(qchemDRect(120, 100, 5, 40, cD.ink, 'none', 0))
  p.push(qchemDRect(120, 148, 5, 42, cD.ink, 'none', 0))
  p.push(qchemDArrow(112, 144, 112, 96, cD.amber, 1.6))
  p.push(qchemDTxt(106, 124, 'd = 1 µm', 11, cD.amber, 'end'))
  for (const sy of [96, 144]) {
    for (const r of [50, 100, 150]) {
      const pts: string[] = []
      for (let i = 0; i <= 20; i++) {
        const th = (-55 + (i / 20) * 110) * Math.PI / 180
        pts.push(`${rD(125 + r * Math.cos(th))},${rD(sy + r * Math.sin(th))}`)
      }
      p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cD.teal}" stroke-width="1.3" opacity="0.7"/>`)
    }
  }
  p.push(qchemDTxt(200, 50, 'λ = 1.2264 Å', 11, cD.amber, 'start'))
  p.push(qchemDLine(470, 40, 470, 200, cD.ink, 2.4))
  for (const [my, w] of [[52, 14], [86, 20], [120, 26], [154, 20], [188, 14]] as Array<[number, number]>) {
    p.push(qchemDRect(470, my - w / 2, w, w, cD.amber, 'none', 0))
  }
  p.push(qchemDLine(505, 86, 505, 120, cD.orange, 1.8))
  p.push(qchemDLine(501, 86, 509, 86, cD.orange, 1.8))
  p.push(qchemDLine(501, 120, 509, 120, cD.orange, 1.8))
  p.push(qchemDTxt(512, 110, 'Δy = 0.1226 mm', 11.5, cD.orange, 'start', '700'))
  p.push(qchemDArrow(125, 212, 470, 212, cD.mid, 1.6))
  p.push(qchemDTxt(297, 226, 'L = 1 m', 11.5, cD.ink))
  // the scaling law, stated where there is room
  p.push(qchemDTxt(510, 60, 'Δy = λL/d', 12, cD.ink, 'start', '700'))
  p.push(qchemDTxt(510, 84, 'L = 1 m, d = 1 µm', 10.5, cD.mid, 'start'))
  p.push(qchemDTxt(510, 134, 'halve d ⇒ Δy ×2', 11.5, cD.teal, 'start', '700'))
  p.push(qchemDTxt(510, 154, '0.1226 mm → 0.2453 mm', 10.5, cD.amber, 'start'))
  p.push(qchemDTxt(510, 190, 'double L ⇒ Δy ×2 too', 11.5, cD.teal, 'start', '700'))
  return qchemDSvg(700, 240, 'The double-slit geometry: lambda 1.2264 angstrom, slits 1 micrometre apart, screen 1 metre away, fringes 0.1226 mm apart', p)
}

/* Sol Fig C — the confinement census: the ×4 staircase of KE floors */
const qchemDFig7 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 22, 'THE CONFINEMENT CENSUS — the ×4 staircase', 12.5, cD.tealInk, 'middle', '700'))
  p.push(qchemDLine(80, 190, 640, 190, cD.ink, 2.2))
  // dashed KE1 level
  p.push(qchemDLine(80, 50, 460, 50, cD.teal, 1.6, '6 4'))
  p.push(qchemDTxt(86, 44, 'KE₁ = 13.6057 eV (R∞hc)', 10.5, cD.teal, 'start', '700'))
  // bars (linear scale: 13.6057 eV -> 140 px)
  p.push(qchemDRect(115, 181.3, 110, 8.7, cD.amber, 'none', 0))
  p.push(qchemDTxt(170, 172, '0.8504 eV', 11.5, cD.mid))
  p.push(qchemDTxt(170, 208, 'Δx = 2a0', 11.5, cD.ink))
  p.push(qchemDRect(295, 155, 110, 35, cD.amber, 'none', 0))
  p.push(qchemDTxt(350, 146, '3.4014 eV', 11.5, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 208, 'Δx = a0', 11.5, cD.ink))
  p.push(qchemDRect(475, 50, 110, 140, cD.orange, 'none', 0))
  p.push(qchemDTxt(530, 42, '13.6057 eV = KE₁', 12, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(530, 208, 'Δx = a0/2', 11.5, cD.ink))
  // the two ×4 rungs
  p.push(qchemDArrow(228, 172, 292, 148, cD.orange, 2))
  p.push(qchemDTxt(258, 152, '×4', 11, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(408, 146, 470, 72, cD.orange, 2))
  p.push(qchemDTxt(438, 100, '×4', 11, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 228, 'the a0 floor is exactly a quarter of the Bohr orbit\u2019s kinetic energy — 4 × 3.4014 = 13.6057 eV', 11, cD.teal))
  return qchemDSvg(700, 240, 'The confinement census: KE floors of 0.8504, 3.4014 and 13.6057 eV for confinements 2a0, a0 and a0 over 2', p)
}

/* Sol Fig D — the momentum budget: delta-p doubles on every halving */
const qchemDFig8 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 22, 'THE MOMENTUM BUDGET — Δp = ħ/(2Δx)', 12.5, cD.tealInk, 'middle', '700'))
  const rows: Array<[string, number, string, string]> = [
    ['Δx = 2a0', 4.9821e-25, '4.9821×10⁻²⁵ kg m s⁻¹', cD.amber],
    ['Δx = a0', 9.9643e-25, '9.9643×10⁻²⁵ kg m s⁻¹', cD.orange],
    ['Δx = a0/2', 1.9929e-24, '1.9929×10⁻²⁴ kg m s⁻¹', cD.orange],
  ]
  let ry = 52
  for (const [lbl, dp, val, col] of rows) {
    const w = (dp / 2.2e-24) * 480
    p.push(qchemDTxt(170, ry + 17, lbl, 11.5, cD.ink, 'end'))
    p.push(qchemDRect(180, ry, w, 24, col, 'none', 0))
    p.push(qchemDTxt(180 + w + 8, ry + 17, val, 11, col === cD.orange ? cD.orange : cD.mid, 'start', col === cD.orange ? '700' : '600'))
    ry += 40
  }
  p.push(qchemDArrow(295, 66, 392, 92, cD.orange, 2))
  p.push(qchemDTxt(345, 82, '×2', 11, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(402, 106, 608, 132, cD.orange, 2))
  p.push(qchemDTxt(505, 122, '×2', 11, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 186, 'ħ = 1.054571817×10⁻³⁴ J s — halve the room, double the momentum spread', 11, cD.teal))
  return qchemDSvg(700, 210, 'The momentum budget: delta-p of 4.9821e-25, 9.9643e-25 and 1.9929e-24 kg m/s for confinements 2a0, a0 and a0 over 2', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/* ==================================================================
 * seat E — lesson 1.5 'Experimental Facts in Favour of Bohr's Theory'
 * Quantum Chemistry ch.1 'The Chemical Origins of Quantum' (the book's
 * FIRST written chapter; EXAM-GAP LANE RUN 9, the ALL-SUBJECTS rotation
 * slot 10: chemistry/quantum-chemistry). Authored orchestrator-solo
 * after the gateway's empty-response wall killed the seat twice (the
 * run-5/6/7/8 precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch01-wip/pin_check_qchem1.py (128/128 GREEN, run
 * before any prose). Official ground this fire: the GATE CY 2026
 * syllabus quantum register, the CSIR-NET chemical-sciences syllabus,
 * the NIST CODATA 2018 constants, the NIST hydrogen ionization energy,
 * and the standard K-alpha reference energies (Fe 6404 eV, Cu 8047.8 eV,
 * cited from the standard X-ray tables). STUDY-NEVER-REPRODUCE: every
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const cE = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const fE = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rE = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat E SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const qchemETxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cE.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rE(x)}" y="${rE(y)}" font-family="${fE}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemELine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cE.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rE(x1)}" y1="${rE(y1)}" x2="${rE(x2)}" y2="${rE(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemEDot = (x: number, y: number, color = cE.ink, r = 3.5): string =>
  `<circle cx="${rE(x)}" cy="${rE(y)}" r="${r}" fill="${color}"/>`

const qchemERect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rE(x)}" y="${rE(y)}" width="${rE(w)}" height="${rE(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemEArrow = (x1: number, y1: number, x2: number, y2: number, color = cE.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemELine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rE(x2)},${rE(y2)} ${rE(bx + px * 4.5)},${rE(by + py * 4.5)} ${rE(bx - px * 4.5)},${rE(by - py * 4.5)}" fill="${color}"/>`
}

const qchemESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned constants for seat E's arithmetic (mirrors pin_check_qchem1.py) */
const hcEvNmE = 1239.8419843320025 // eV nm
const RinfE = 10973731.568160 // m^-1
const cE2 = 299792458 // m/s
const alphaE = 7.2973525693e-3

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the Franck-Hertz tube and the plateau curve */
const qchemEFig1 = (): string => {
  const p: string[] = []
  // left: the tube schematic
  p.push(qchemERect(40, 80, 200, 260, cE.panel2, cE.green))
  p.push(qchemERect(60, 130, 24, 44, cE.panel, cE.amber))
  p.push(qchemETxt(72, 118, 'cathode', 11, cE.tealInk))
  p.push(qchemERect(150, 130, 18, 30, cE.panel, cE.red))
  p.push(qchemETxt(159, 118, 'grid', 11, cE.tealInk))
  p.push(qchemERect(196, 128, 14, 34, cE.panel, cE.orange))
  p.push(qchemETxt(203, 178, 'collector', 10.5, cE.tealInk))
  // electrons zig-zagging between cathode and grid
  p.push(qchemEArrow(88, 150, 146, 142, cE.amber, 2))
  p.push(qchemEArrow(88, 168, 146, 160, cE.amber, 2))
  p.push(qchemETxt(110, 200, 'Hg vapor', 11.5, cE.teal))
  p.push(qchemETxt(140, 228, 'V increasing', 11, cE.mid))
  p.push(qchemETxt(140, 246, '0 \u2192 30 V', 11, cE.mid))
  // right: the plateau curve
  const L = 320, R = 600, T = 90, B = 310
  const xOf = (V: number): number => L + (V / 30) * (R - L)
  const yOf = (I: number): number => B - I * (B - T)
  p.push(qchemELine(L, B, R + 8, B, cE.ink, 1.6))
  p.push(qchemELine(L, B, L, T - 8, cE.ink, 1.6))
  p.push(qchemETxt((L + R) / 2, B + 44, 'accelerating voltage (V)', 11.5, cE.mid))
  p.push(qchemETxt(L - 30, (T + B) / 2, 'current', 11.5, cE.mid))
  for (const V of [10, 20, 30]) {
    p.push(qchemELine(xOf(V), B, xOf(V), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(V), B + 16, String(V), 10.5, cE.mid))
  }
  // the piecewise rise-fall curve with plateaus every 4.9 V
  let d = ''
  const seg = (v1: number, i1: number, v2: number, i2: number): void => {
    d += `L ${xOf(v1).toFixed(1)} ${yOf(i1).toFixed(1)} L ${xOf(v2).toFixed(1)} ${yOf(i2).toFixed(1)} `
  }
  d = `M ${xOf(0).toFixed(1)} ${yOf(0.02).toFixed(1)} `
  let peak = 0.15
  for (let k = 1; k <= 6; k++) {
    const v0 = 4.9 * (k - 1)
    d += `L ${xOf(v0 + 4.4).toFixed(1)} ${yOf(peak).toFixed(1)} `
    d += `L ${xOf(v0 + 4.9).toFixed(1)} ${yOf(Math.max(peak - 0.09, 0.04)).toFixed(1)} `
    peak += 0.11
  }
  p.push(`<path d="${d}" fill="none" stroke="${cE.green}" stroke-width="2.6"/>`)
  // the 4.9 V plateau ticks
  for (let k = 1; k <= 3; k++) {
    const v = 4.9 * k
    p.push(qchemELine(xOf(v), yOf(0.02), xOf(v), yOf(0.02) + 6, cE.red, 2))
    p.push(qchemETxt(xOf(v), B + 30, `${(4.9 * k).toFixed(1)}`, 10, cE.red))
  }
  p.push(qchemETxt(xOf(4.9), 84, 'spacings: 4.9 V exactly', 11.5, cE.red, 'start', '700'))
  p.push(qchemETxt(320, 46, 'Franck-Hertz 1914: the current falls only at the 4.9-V multiples', 13.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(320, 380, 'between the falls: elastic — the Hg atoms refuse any energy but their own − nothing in between', 11.5, cE.mid))
  return qchemESvg(640, 395, 'The Franck-Hertz tube schematic beside the collector-current curve with the 4.9-volt plateaus', p.join(''))
}

/* Fig 2 — the Moseley line: sqrt(nu) vs (Z-1) through the two pinned points */
const qchemEFig2 = (): string => {
  const p: string[] = []
  const L = 90, R = 580, T = 80, B = 320
  const xOf = (z: number): number => L + ((z - 20) / 40) * (R - L)
  const yOf = (sq: number): number => B - ((sq - 0.8e9) / (3.4e9 - 0.8e9)) * (B - T)
  p.push(qchemELine(L, B, R + 8, B, cE.ink, 1.6))
  p.push(qchemELine(L, B, L, T - 8, cE.ink, 1.6))
  p.push(qchemETxt((L + R) / 2, B + 38, 'Z \u2212 1 (screened atomic number)', 11.5, cE.mid))
  p.push(qchemETxt(L - 40, (T + B) / 2, '\u221a\u03bd (Hz\u1d57\u02b2)', 11.5, cE.mid))
  for (const z of [20, 30, 40, 50, 60]) {
    p.push(qchemELine(xOf(z), B, xOf(z), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(z), B + 20, String(z - 1), 10.5, cE.mid))
  }
  // the screened-Bohr line: sqrt(nu) = sqrt(3/4 c R_inf) * (Z-1)
  const slope = Math.sqrt(0.75 * cE2 * RinfE)
  p.push(qchemELine(xOf(20), yOf(slope * 20), xOf(60), yOf(slope * 60), cE.green, 2.4))
  p.push(qchemETxt(xOf(52), yOf(slope * 52) - 16, 'screened-Bohr line', 11.5, cE.green, 'start', '700'))
  // the pinned points
  const sqFe = Math.sqrt(0.75 * cE2 * RinfE) * 25  // sqrt(nu) = slope x (Z-1): the pinned 1.2418e9
  const sqCu = Math.sqrt(0.75 * cE2 * RinfE) * 28  // the pinned 1.3908e9
  p.push(qchemEDot(xOf(26), yOf(sqFe), cE.orange, 5))
  p.push(qchemETxt(xOf(26) + 8, yOf(sqFe) + 20, 'Fe (Z\u22121 = 25)', 11, cE.orange, 'start', '700'))
  p.push(qchemEDot(xOf(29), yOf(sqCu), cE.orange, 5))
  p.push(qchemETxt(xOf(29) + 8, yOf(sqCu) - 14, 'Cu (Z\u22121 = 28)', 11, cE.orange, 'start', '700'))
  p.push(qchemETxt((L + R) / 2, 44, 'Moseley 1913: \u221a\u03bd marches with (Z \u2212 1) \u2014 the K-alpha line counts the nucleus', 13.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt((L + R) / 2, 380, 'slope = \u221a(3cR\u221e/4): the Bohr ladder\u2019s own constant, wearing its screening coat', 11.5, cE.mid))
  return qchemESvg(640, 395, 'The Moseley plot of square-root frequency against screened atomic number with the two pinned points', p.join(''))
}

/* Fig 3 — the coincidence strip: He+ lines sitting on H Balmer lines */
const qchemEFig3 = (): string => {
  const p: string[] = []
  const L = 100, R = 580
  const xOf = (nm: number): number => L + (nm - 400) / (700 - 400) * (R - L)
  p.push(qchemELine(L, 320, R, 320, cE.ink, 1.6))
  for (const nm of [400, 450, 500, 550, 600, 650, 700]) {
    p.push(qchemELine(xOf(nm), 320, xOf(nm), 326, cE.mid, 1.2))
    p.push(qchemETxt(xOf(nm), 342, String(nm), 10.5, cE.mid))
  }
  p.push(qchemETxt((L + R) / 2, 364, 'wavelength (nm)', 11.5, cE.mid))
  const pairs: Array<[number, string, string]> = [
    [656.4696, 'H\u03b1 (3\u21922)', 'He\u207a 6\u21924'],
    [486.2738, 'H\u03b2 (4\u21922)', 'He\u207a 8\u21924'],
    [434.1732, 'H\u03b3 (5\u21922)', 'He\u207a 10\u21924'],
  ]
  let y = 120
  for (const [nm, hname, hename] of pairs) {
    const x = xOf(nm)
    p.push(qchemELine(x, y, x, 316, cE.red, 2.8))
    p.push(qchemELine(x + 7, y + 10, x + 7, 316, cE.green, 2.8))
    p.push(qchemETxt(x + 4, y - 10, `${hname} = ${hename}`, 11.5, cE.tealInk, 'middle', '700'))
    p.push(qchemETxt(x + 4, y + 8, `${nm.toFixed(4)} nm`, 10.5, cE.mid))
    y += 62
  }
  p.push(qchemETxt((L + R) / 2, 70, 'The Pickering coincidences: every second He\u207a line lands exactly on a Balmer line', 13.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt((L + R) / 2, 400, 'the Z\u00b2 scaling doubles the ladder\u2019s spacing \u2014 He\u207a\u2019s n = 6, 8, 10 mirror H\u2019s n = 3, 4, 5', 11.5, cE.mid))
  return qchemESvg(640, 420, 'The He-plus Pickering lines coinciding exactly with the hydrogen Balmer alpha, beta and gamma lines', p.join(''))
}

/* Fig 4 — the fine-structure zoom with the honest exaggeration note */
const qchemEFig4 = (): string => {
  const p: string[] = []
  const L = 120, R = 560
  const xOf = (nm: number): number => L + (nm - 656.40) / (656.60 - 656.40) * (R - L)
  p.push(qchemELine(L, 240, R, 240, cE.ink, 1.6))
  for (const nm of [656.40, 656.45, 656.50, 656.55, 656.60]) {
    p.push(qchemELine(xOf(nm), 240, xOf(nm), 245, cE.mid, 1.2))
    p.push(qchemETxt(xOf(nm), 262, nm.toFixed(2), 10.5, cE.mid))
  }
  // the main H-alpha line
  p.push(qchemELine(xOf(656.47), 120, xOf(656.47), 236, cE.red, 3))
  p.push(qchemETxt(xOf(656.47), 106, 'H\u03b1 at 656.47 nm', 12, cE.tealInk, 'middle', '700'))
  // the exaggerated split components
  p.push(qchemELine(xOf(656.4656), 150, xOf(656.4656), 236, cE.orange, 2.4))
  p.push(qchemELine(xOf(656.4743), 150, xOf(656.4743), 236, cE.orange, 2.4))
  p.push(qchemELine(xOf(656.4656), 156, xOf(656.4743), 156, cE.amber, 1.6, '4 3'))
  p.push(qchemETxt(xOf(656.47), 140, 'split scale 0.00874 nm (drawn \u00d7250)', 11.5, cE.amber))
  p.push(qchemETxt((L + R) / 2, 60, 'The fine structure: Sommerfeld\u2019s relativistic correction, at the \u03b1\u00b2 scale', 13.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt((L + R) / 2, 300, 'the correction rides \u03b1\u00b2 = 5.3251 \u00d7 10\u207b\u2075 \u2014 about one part in 19 000 of the line\u2019s energy', 11.5, cE.mid))
  p.push(qchemETxt((L + R) / 2, 324, 'drawn \u00d7250 exaggerated so the eye can see what the spectrometer must resolve', 11, cE.mid))
  return qchemESvg(640, 350, 'The H-alpha fine-structure zoom with the exaggeration factor named honestly in the caption', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (rebuilt from each solution's own numbers)  */
/* ------------------------------------------------------------------ */

/* Sol panel 1 — the 4.9 eV / 253.7 nm pairing */
const qchemESol1 = (): string => {
  const p: string[] = []
  p.push(qchemERect(40, 40, 560, 96, cE.panel, cE.green))
  p.push(qchemETxt(320, 68, 'E = hc/\u03bb \u2192 1239.842/253.7 = 4.8870 eV', 13.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(320, 96, 'the plateau voltage 4.9 V \u2194 the 253.7 nm resonance line', 12.5, cE.ink))
  p.push(qchemETxt(320, 122, 'the honest gap: 4.9 eV predicts 253.03 nm \u2014 0.27% from the measured line', 11, cE.mid))
  // the two bars
  const bars: Array<[string, number, string]> = [
    ['plateau energy', 4.9, cE.amber],
    ['253.7 nm line', 4.8870, cE.green],
  ]
  let x = 200
  for (const [lab, val, col] of bars) {
    const h = (val / 5.2) * 120
    p.push(qchemERect(x - 55, 330 - h, 110, h, cE.panel, col))
    p.push(qchemETxt(x, 330 - h - 10, `${val.toFixed(4)} eV`, 11.5, cE.tealInk, 'middle', '700'))
    p.push(qchemETxt(x, 348, lab, 10.5, cE.mid))
    x += 250
  }
  p.push(qchemETxt(320, 380, 'one quantum of mercury, counted two independent ways', 12.5, cE.tealInk, 'middle', '700'))
  return qchemESvg(640, 400, 'The Franck-Hertz energy pairing: the plateau voltage against the resonance line energy', p.join(''))
}

/* Sol panel 2 — the screened-Bohr K-alpha working for iron */
const qchemESol2 = (): string => {
  const p: string[] = []
  p.push(qchemERect(40, 40, 560, 120, cE.panel, cE.green))
  p.push(qchemETxt(320, 70, '\u03bd = (3/4) c R\u221e (Z\u22121)\u00b2  \u2014  Fe: Z\u22121 = 25', 13.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(320, 100, '\u03bd = 0.75 \u00d7 3.28984e15 \u00d7 625 = 1.5421e18 Hz', 12.5, cE.ink))
  p.push(qchemETxt(320, 128, 'E = h\u03bd = 6377.7 eV  \u2194  measured 6404 eV (ratio 1.0021)', 12, cE.orange))
  // the sqrt(nu) comparison
  const rows: Array<[string, string, string]> = [
    ['screened-Bohr \u221a\u03bd', '1.2418e9', 'the ladder\u2019s prediction'],
    ['measured \u221a\u03bd (6404 eV)', '1.2444e9', 'the spectrometer\u2019s reading'],
  ]
  let y = 170
  for (const [name, val, verdict] of rows) {
    p.push(qchemERect(70, y, 500, 50, cE.panel2, cE.teal))
    p.push(qchemETxt(94, y + 22, name, 12, cE.tealInk, 'start', '700'))
    p.push(qchemETxt(94, y + 40, val, 11.5, cE.ink, 'start'))
    p.push(qchemETxt(546, y + 32, verdict, 10.5, cE.mid, 'end'))
    y += 66
  }
  p.push(qchemETxt(320, 330, 'the 0.21% residue: screening is not exactly 1 \u2014 and saying so is the point', 12.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(320, 356, 'Moseley\u2019s law is the Bohr ladder with one coat of paint \u2014 and the paint is physics too', 11.5, cE.mid))
  return qchemESvg(640, 380, 'The screened-Bohr K-alpha working for iron with the measured comparison rows', p.join(''))
}

/* Sol panel 3 — the He+ 8->4 line identity working */
const qchemESol3 = (): string => {
  const p: string[] = []
  p.push(qchemERect(40, 40, 560, 110, cE.panel, cE.green))
  p.push(qchemETxt(320, 70, 'He\u207a: 1/\u03bb = 4R\u1d3f(1/4\u00b2 \u2212 1/8\u00b2) = 4R\u1d3f \u00d7 3/64', 13, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(320, 98, 'H (Balmer \u03b2): 1/\u03bb = R\u1d3f(1/2\u00b2 \u2212 1/4\u00b2) = R\u1d3f \u00d7 3/16', 12.5, cE.ink))
  p.push(qchemETxt(320, 126, '4 \u00d7 3/64 = 12/64 = 3/16 \u2014 identical to the digits', 12, cE.orange, 'middle', '700'))
  // the fraction ladder
  const steps: Array<[string, string]> = [
    ['He\u207a 8\u21924', '4 \u00d7 (3/64) R\u1d3f'],
    ['H 4\u21922', '(3/16) R\u1d3f'],
    ['12/64 vs 3/16', 'both = 0.1875 R\u1d3f'],
  ]
  let x = 130
  for (const [top, bottom] of steps) {
    p.push(qchemERect(x - 80, 180, 160, 64, cE.panel2, cE.teal))
    p.push(qchemETxt(x, 204, top, 12, cE.tealInk, 'middle', '700'))
    p.push(qchemETxt(x, 228, bottom, 11.5, cE.ink))
    x += 190
  }
  p.push(qchemETxt(320, 286, '\u03bb = 486.274 nm \u2014 the same line, two ladders, one Z\u00b2 rule', 12.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(320, 314, 'the Fowler-Evans tube: pure helium, pure He\u207a spectrum \u2014 the identity settled', 11.5, cE.mid))
  return qchemESvg(640, 340, 'The He-plus 8-to-4 line identity working with the fraction ladder comparison', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemA: Lesson = {
  id: 'qchem-the-crisis-registers',
  number: '1.1',
  title: 'The Crisis Registers',
  prerequisites: ['mod-the-classical-failure', 'mod-plancks-postulate'],
  concepts: [
    'photoelectric effect',
    'work function',
    'threshold wavelength',
    'Dulong-Petit rule',
    'Einstein heat capacity',
    'Balmer series',
    'line spectrum',
    'quantization',
  ],
  objectives: [
    'State the four bench registers where classical physics gave the chemist no working answer, and name the experiment that exposed each one.',
    'Read the photoelectric ledger $E = h\\nu = \\phi + KE_{max}$ from the metal\u2019s side, and compute a threshold wavelength from a handbook work function.',
    'Use the Einstein heat-capacity formula to place a solid\u2019s $C_v$ between its low-T freeze and the 3R ceiling at the two pinned temperatures.',
    'Reproduce Balmer\u2019s 1885 arithmetic for the first four visible hydrogen lines and locate the series limit.',
    'Argue, from the registers themselves, why any classical repair had to fail and what a successful theory must give up.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'The Bench Speaks First' },
    { kind: 'para', text: 'Walk into a physical-chemistry laboratory in the year 1900 and the instruments on the bench are telling four different stories, and every one of them is bad news for the physics of the day. A vacuum tube glows with the sharp violet light of a spark and the light comes out in narrow lines whose wavelengths a schoolteacher had already counted to four decimal places. A zinc plate loses its charge in ultraviolet light and refuses to care how bright the light is. A diamond sits in liquid air and its heat capacity collapses to a third of what a law taught in every classroom says it must keep. And inside a hollow cavity heated to glowing, the spectrum takes a shape that the classical theory, followed honestly, says should carry infinite energy. Four instruments, four stories, one shared verdict: the mechanics and electrodynamics of the nineteenth century cannot describe the electron as the chemist actually meets it.' },
    { kind: 'para', text: 'This chapter is the first of the quantum-chemistry book, and it begins deliberately at the bench rather than at the equations. The chemist\u2019s crisis of 1900 was not a crisis of formalism \u2014 the formalism worked beautifully for planetary orbits and for the telegraph. It was a crisis of *facts on the bench*: four honest, reproducible, humbling registers of measurement that no classical calculation could reproduce. Each register needed a different experimental gift to expose it, and each needed a different piece of the eventual quantum answer to close it. Our job in this lesson is to walk the four registers, to do their arithmetic exactly, and to let them state the demand that the rest of this book will answer: the electron\u2019s energy comes in counts, and the counter\u2019s unit is the quantum of action.' },
    { kind: 'figure', svg: qchemAFig1(), caption: 'The four crisis registers as they stood at the chemist\u2019s bench in 1900. Registers I, II and III are this lesson\u2019s subject; Register IV, the blackbody, is the physics shelf\u2019s story and is cross-referenced rather than re-derived here.' },
    { kind: 'callout', tone: 'insight', title: 'Where this lesson stands in the library', text: 'The blackbody register has a full, written owner in the physics shelf: the modern-physics book\u2019s chapter 1, \u2018The Classical Failure\u2019 and \u2018Planck\u2019s Postulate\u2019, carry the cavity arithmetic from the mode census to the geometric-series average. Those two lessons are this lesson\u2019s prerequisites. Here we recall the verdict in one paragraph and spend our depth on the three registers that no written lesson yet owns \u2014 the photoelectron, the solid\u2019s heat capacity, and the line spectra \u2014 told from the chemist\u2019s side of the bench.' },

    /* ---------- register IV recalled ---------- */
    { kind: 'heading', text: 'Register IV, Recalled: the Blackbody\u2019s Verdict' },
    { kind: 'para', text: 'One paragraph of recall, because the verdict matters to everything that follows. A cavity with a small hole is the perfect absorber and therefore the perfect emitter; the light inside is a gas of electromagnetic standing-wave modes; classical equipartition hands every mode the energy $kT$; and the number of modes per unit volume per unit frequency grows as $\\nu^2$, so the total energy integrated over all frequencies diverges. The bench says otherwise \u2014 the cavity spectrum peaks and falls to zero at high frequency. Planck\u2019s repair, forced by that fall, was to let the modes exchange energy in quanta $h\\nu$; the average mode energy becomes $h\\nu/(e^{h\\nu/kT}-1)$ instead of $kT$, and the divergence closes. The constant $h = 6.62607015 \\times 10^{-34}$ J s enters physics as an *exact* 2019-SI value, fixed by definition.' },
    { kind: 'callout', tone: 'warn', title: 'What the blackbody verdict does NOT yet give the chemist', text: 'Planck\u2019s quanta in 1900 were quanta of the *oscillators in the walls* \u2014 a device to fix one spectrum. Nothing in the 1900 argument says that light itself comes in packets, nothing says that the *electrons* in matter are quantized, and nothing yet touches the chemist\u2019s central objects: the bond, the ionization, the spectral line of an atom in a flame. The three registers that follow are the ones that dragged the quantum from the walls of the cavity to the electron itself.' },

    /* ---------- register I: photoelectric ---------- */
    { kind: 'heading', text: 'Register I: the Photoelectron' },
    { kind: 'para', text: 'The story begins, as so many do, with Heinrich Hertz \u2014 in 1887, while proving the existence of the radio waves Maxwell had predicted, he noticed that a spark jumped more readily between two terminals when ultraviolet light shone on them. The light was delivering charge-carriers to the metal surface. Philipp Lenard cleaned the question up in 1902 by pulling the liberated electrons into a vacuum and measuring them directly, and it was Lenard who found the register\u2019s first shock: the *energy* of the liberated electrons did not care how bright the light was. Ten times the light, ten times the electrons \u2014 but the same maximum energy per electron. What the energy *did* care about was the light\u2019s color. Bluer light, higher electron energy; and below a certain color, no electrons at all, no matter what the intensity did.' },
    { kind: 'para', text: 'Classical wave theory has an answer ready for this register, and the register throws it out. On the wave picture, the light\u2019s electric field shakes the metal\u2019s electrons until one shakes loose, so brighter light should mean a harder shake and faster electrons \u2014 the exact opposite of Lenard\u2019s finding. Worse, the wave picture says the energy should dribble onto the electron continuously, so even faint light should eventually liberate an electron if you wait; the bench says that below a threshold color, waiting forever buys nothing. The register is waiting for a ledger in which energy is delivered in lumps of a size set by the light\u2019s frequency and nothing else.' },
    { kind: 'definition', title: 'Work function and threshold', text: 'A metal is said to have *work function* $\\phi$ if $\\phi$ is the minimum energy that must be delivered to liberate one electron from that metal\u2019s surface. Light of frequency $\\nu$ carries energy per packet $h\\nu$; the *threshold frequency* is defined by $h\\nu_0 = \\phi$, and the corresponding *threshold wavelength* is $\\lambda_0 = hc/\\phi$. Thus $h\\nu \\geq \\phi \\Leftrightarrow$ emission is possible at all, and the emitted electron\u2019s maximum kinetic energy obeys the Einstein photoelectric ledger below.' },
    { kind: 'equation', latex: 'E_{photon} = h\\nu \\;=\\; \\phi + KE_{max}', note: 'the Einstein photoelectric ledger (1905): the packet\u2019s energy splits into the escape fee and the exit speed' },
    { kind: 'para', text: 'The ledger\u2019s power is that it is a *straight line*. If you plot the maximum kinetic energy of the liberated electrons against the light\u2019s frequency for one metal, the points must fall on a line of slope exactly $h$, intercept $-\\phi$. Robert Millikan, who did not believe the photon idea when he started, spent 1916 building the experiment anyway and read the slope off his own data: the answer was $h/e = 4.135667696 \\times 10^{-15}$ volt-second, the quantum of action measured not in a cavity but off the surface of a metal. The same constant that repaired the blackbody came out of the chemist\u2019s register, to the digits, from an entirely independent bench.' },
    { kind: 'derivation', title: 'The threshold wavelength from the work function', statement: 'Show that a metal with work function $\\phi$ has photoelectric threshold $\\lambda_0 = hc/\\phi$, and evaluate it for caesium ($\\phi = 2.14$ eV, handbook).', steps: [
      { label: 'Setup', explanation: 'Emission requires at least one full packet to cover the escape fee: $h\\nu \\geq \\phi$. At the threshold the packet just covers it: $h\\nu_0 = \\phi$.' },
      { label: 'Convert to wavelength', explanation: 'Since $\\nu = c/\\lambda$, the threshold condition reads $hc/\\lambda_0 = \\phi$, so $\\lambda_0 = hc/\\phi$.' },
      { label: 'Insert the pinned constant', explanation: 'With $hc = 1239.841984$ eV\u00b7nm (the 2019-SI exact constants combined), $\\lambda_0 = 1239.841984/\\phi$ nanometres when $\\phi$ is carried in electron-volts.' },
      { label: 'Caesium', explanation: '$\\phi_{Cs} = 2.14$ eV gives $\\lambda_0 = 1239.841984/2.14 = 579.37$ nm \u2014 yellow-orange light. Anything redder than 579.37 nm cannot eject an electron from caesium at any intensity.' },
    ], result: '$\\lambda_0(Cs) = 1239.841984/2.14 = 579.37\\ \\mathrm{nm}$ \u2014 the gentlest common metal, and still only just into the visible.' },
    { kind: 'para', text: 'The threshold ladder is the register\u2019s face. Caesium, the most generous of the common metals, releases its electrons to any photon bluer than 579.37 nm. Zinc, with $\\phi = 4.3$ eV, demands $\\lambda_0 = 1239.841984/4.3 = 288.34$ nm \u2014 firmly ultraviolet. Platinum, the tight-fisted noble metal at $\\phi = 6.35$ eV, demands 195.25 nm, so deep in the ultraviolet that ordinary lamps cannot reach it. When a textbook says a metal is \u2018photosensitive\u2019, it is quoting a rung of this ladder.' },
    { kind: 'figure', svg: qchemAFig2(), caption: 'The threshold ladder. Each metal\u2019s work function fixes its threshold wavelength through $\u03bb\u2080 = hc/\u03c6$; caesium at 579.37 nm is the only one of the three whose threshold sits inside the visible window.' },
    { kind: 'example', title: 'A 2.50 eV photon strikes a caesium surface. Find the maximum kinetic energy of the emitted electron, and check whether a 434.17 nm line can emit at all.', steps: [
      'Sol. Setup: the ledger is $E = \\phi + KE_{max}$, so $KE_{max} = E - \\phi$.',
      'Now, insert the packet: $KE_{max} = 2.50 - 2.14 = 0.360$ eV.',
      'Check the second part by wavelength: a 434.17 nm photon carries $E = 1239.841984/434.1719 = 2.8542$ eV.',
      'Compare with the escape fee: $2.8542 > 2.14$, so emission proceeds.',
      'Hence $KE_{max} = 0.360$ eV for the 2.50 eV photon, and the 434.17 nm line emits electrons with $KE_{max} = 2.8542 - 2.14 = 0.714$ eV.',
    ] },
    { kind: 'para', text: 'Now the register connects to the spectra, and the connection is a one-act drama about color. The hydrogen Balmer-alpha line, the red 656 nm light that every flame test shows, carries a photon of $1.8892$ eV (from the air wavelength: $1239.842/656.2852$). Strike a caesium surface with Balmer-alpha light and nothing happens: $1.8892 < 2.14$, the packet is too small to pay the fee. The Balmer-beta line at 486 nm carries $2.54968$ eV \u2014 that packet clears the fee with $0.40968$ eV to spare, and electrons fly. The same lamp, shifted one line, switches the register on. No wave model of 1900 could explain why the *frequency* and only the frequency decided the outcome; the photon ledger explains it in one subtraction.' },
    { kind: 'callout', tone: 'historical', title: 'Millikan\u2019s honest reluctance', text: 'Millikan\u2019s 1916 stopping-poltage experiment is famous for confirming Einstein\u2019s ledger to high precision \u2014 and Millikan himself called the photon idea reckless in print while he did the work. The episode is worth keeping honest: the register\u2019s verdict did not depend on anyone\u2019s sympathy. The slope was $h$ because the slope was $h$, and the skeptic\u2019s own instrument proved it.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'GATE CY\u2019s physical-chemistry Section 1 and the CSIR-NET chemical-sciences Part B both expect the photoelectric ledger as applied arithmetic: given $\\phi$ and $\\lambda$, find $KE_{max}$; given thresholds, rank work functions. JEE Advanced\u2019s modern-physics unit tests the same ledger on the physics side \u2014 the cross-reference runs both ways. The classical trap every paper sets: intensity changes the *number* of electrons (packet flux), never their maximum energy (packet size).' },
    { kind: 'para', text: 'For example, three questions exhaust most of the register\u2019s exam surface:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) given a work function, find the threshold \u2014 one division by $\\phi$ into 1239.842 eV\u00b7nm;',
      '(ii) given a photon energy above the threshold, subtract \u2014 the escape fee first, the kinetic remainder second;',
      '(iii) given two metals and one lamp, decide which emits \u2014 the packet must clear the *larger* fee; if it clears neither, intensity is irrelevant.',
    ] },
    { kind: 'para', text: 'One caution before we leave the register. The ledger\u2019s $KE_{max}$ is a maximum: electrons liberated deeper inside the metal arrive at the surface with less. The measured stopping voltage reads the *maximum*, which is why the ledger\u2019s line is clean. And the ledger says nothing about how many electrons leave per second \u2014 that is the light\u2019s intensity, the packet *flux*. Two knobs, two independent readings: color sets the size of each packet, brightness sets how many packets arrive.' },

    /* ---------- register II: heat capacity ---------- */
    { kind: 'heading', text: 'Register II: the Solid\u2019s Missing Heat' },
    { kind: 'para', text: 'Turn from the surface to the bulk. Every classical degree of freedom, the equipartition theorem says, holds energy $kT/2$ per particle on average. An atom in a solid oscillates about its lattice site \u2014 a three-dimensional harmonic oscillator carries three kinetic and three potential quadratic degrees, so $C_v = 3k$ per atom, and per mole $C_v = 3R$. Pierre Dulong and Alexis Petit had announced exactly this in 1819 as an empirical rule: for most solid elements, the molar heat capacity sits near $3R = 24.9434$ J mol\u207b\u00b9 K\u207b\u00b9. As classroom laws go it was splendid \u2014 nearly element-independent, derivable, useful for atomic-mass determinations in the days before X-ray crystallography.' },
    { kind: 'para', text: 'The register\u2019s trouble is the exceptions, and the grandest exception is the jeweller\u2019s own stone. Diamond\u2019s atoms are light and stiffly bound, its vibrational frequencies sit far above the thermal scale of room temperature, and its heat capacity at 300 K lies far below the 3R ceiling \u2014 the rule fails exactly where the classical theory has no dial to turn. The failure is not marginal: cool a solid toward absolute zero and its heat capacity falls toward zero for *every* substance, while 3R predicts a stubborn constant. The bench demands a mechanism that switches the solid\u2019s vibrational degrees of freedom *off* at low temperature, and classical equipartition has no such switch.' },
    { kind: 'para', text: 'Einstein supplied the switch in 1907 \u2014 the first application of quantization to matter itself, three years before Bohr\u2019s atom. His model is deliberately minimal: every atom in the solid oscillates at one shared frequency $\\nu_E$ (one quantum of energy $h\\nu_E$ each), and a vibrational degree of freedom at temperature $T$ holds the same *quantized* average energy Planck had given the cavity modes, $E = h\\nu_E/(e^{h\\nu_E/kT} - 1)$, in place of the classical $kT$. Differentiate that average energy with respect to temperature and the heat capacity follows. Writing the dimensionless temperature $x = \\theta_E/T$ with $\\theta_E = h\\nu_E/k$ (the Einstein temperature), the molar result is:' },
    { kind: 'equation', latex: 'C_v \\;=\\; 3R\\,\\frac{x^2 e^{x}}{(e^{x}-1)^{2}} \\qquad x = \\frac{\\theta_E}{T}', note: 'the Einstein heat capacity (1907): the classical 3R dressed with the quantum\u2019s switch, $x$ the ratio of the quantum scale to the thermal scale' },
    { kind: 'derivation', title: 'Why the formula freezes and why it melts back to 3R', statement: 'Show that $C_v = 3R\\,x^2 e^x/(e^x-1)^2$ tends to $3R$ at high temperature and to an exponential freeze at low temperature, and evaluate it at the two pinned points $T = \\theta_E/4$ and $T = \\theta_E$.', steps: [
      { label: 'The high-T limit', explanation: 'As $T \\to \\infty$, $x \\to 0$: then $e^x - 1 \\approx x$, so $x^2 e^x/(e^x-1)^2 \\approx x^2 (1)/(x^2) \\to 1$. The quantum switch opens fully and $C_v \\to 3R$ \u2014 the Dulong-Petit ceiling recovered exactly where the classical rule worked.' },
      { label: 'The low-T freeze', explanation: 'As $T \\to 0$, $x \\to \\infty$: $e^x$ dwarfs $-1$ in the denominator, so the fraction behaves as $x^2 e^{-x}$. The heat capacity collapses exponentially \u2014 the switch is closed because a single quantum $h\\nu_E$ is too expensive for the cold solid to afford.' },
      { label: 'Point one: T = \u03b8E/4', explanation: 'Here $x = 4$. Evaluate $16\\,e^4/(e^4-1)^2$: $e^4 = 54.598150$, the denominator is $(53.598150)^2 = 2872.76$, the numerator is $16 \\times 54.598150 = 873.570$, and the fraction is $0.30409$. So $C_v = 0.30409 \\times 3R = 7.5850$ J mol\u207b\u00b9 K\u207b\u00b9 \u2014 barely thirty percent of the ceiling.' },
      { label: 'Point two: T = \u03b8E', explanation: 'Here $x = 1$: the fraction is $e/(e-1)^2 = 2.718282/2.95249 = 0.92067$, so $C_v = 22.9647$ J mol\u207b\u00b9 K\u207b\u00b9 \u2014 ninety-two percent of the ceiling. The solid has nearly bought back its full classical allowance within one Einstein temperature.' },
    ], result: '$C_v(\\theta_E/4) = 7.5850$ J mol\u207b\u00b9 K\u207b\u00b9 (30.41% of 3R) and $C_v(\\theta_E) = 22.9647$ J mol\u207b\u00b9 K\u207b\u00b9 (92.07% of 3R) \u2014 the switch\u2019s two census points.' },
    { kind: 'figure', svg: qchemAFig3(), caption: 'The Einstein curve $C_v = 3R\\,x^2 e^x/(e^x-1)^2$ with the two pinned census points. One shared vibrational frequency per solid is enough to reproduce the freeze; the fitted \u03b8E is the model\u2019s only free dial.' },
    { kind: 'table', caption: 'The Einstein census at the pinned temperatures (3R = 24.9434 J mol\u207b\u00b9 K\u207b\u00b9)', head: ['temperature', 'x = \u03b8E/T', 'fraction of 3R', 'C\u1d20 (J mol\u207b\u00b9 K\u207b\u00b9)'], rows: [
      ['T = \u03b8E/4', '4', '30.41%', '7.5850'],
      ['T = \u03b8E', '1', '92.07%', '22.9647'],
      ['T \u2192 \u221e', '\u2192 0', '100%', '24.9434 (the 3R ceiling)'],
    ] },
    { kind: 'para', text: 'Honesty demands the model\u2019s limitation be stated with its triumph. One shared frequency is a caricature: a real solid\u2019s vibrations spread over a band of frequencies, from the stiff nearest-neighbour rattles to soft long-wavelength waves. Einstein\u2019s single dial captures the freeze\u2019s *existence* and roughly its *position*, but the low-temperature *shape* is wrong \u2014 the real curve falls as $T^3$, not exponentially, because long-wavelength modes survive to very low temperature. Peter Debye repaired the shape in 1912 by summing over the whole vibrational spectrum, keeping the photon idea of quantized lattice energy. The sequence matters for this book\u2019s whole method: the crude quantum model lands the phenomenon, the refined model lands the curve.' },
    { kind: 'callout', tone: 'insight', title: 'What the heat-capacity register actually proved', text: 'Einstein\u2019s 1907 calculation is the first time quantization left the radiation problem and touched *matter* \u2014 the atoms of a solid, the chemist\u2019s own substance. The register\u2019s verdict: not only light oscillators but material oscillators hold energy in quanta. Every vibrational spectrum, every bond-stretch frequency in the infrared, descends from this switch.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'GATE CY asks the Einstein formula\u2019s limits as short-answer arithmetic (the two limits and the freeze\u2019s shape), and CSIR-NET asks why the low-T law is $T^3$ and not exponential \u2014 the Debye repair. University papers in physical chemistry set the two-point evaluation done above. The superscripts here are the notation law in action: $T^3$ never appears with a caret in any rendered field of this book.' },

    /* ---------- register III: line spectra ---------- */
    { kind: 'heading', text: 'Register III: the Lines the Atoms Speak In' },
    { kind: 'para', text: 'The third register is the oldest and the strangest. Pass a flame \u2014 or better, an electric discharge \u2014 through hydrogen and let the glow through a slit and a prism: the light does not spread into a rainbow. It lands in a handful of razor-thin lines, each at its own wavelength, and the same handful every time. Gases speak in narrow lines; hot solids speak in continuums; and no classical calculation of a charged electron spiralling in orbit around a nucleus can produce anything but a continuum, because an orbiting charge radiates at its orbital frequency, which changes continuously as the orbit decays. The register\u2019s demand is brutal: a theory of the atom must output a *discrete list*, and the list must already be known to four decimal places.' },
    { kind: 'para', text: 'The list had been cracked arithmetically before anyone could explain it. Johann Balmer, a Swiss schoolteacher with a knack for numerical patterns, announced in 1885 that the four then-known visible hydrogen lines fit one formula with uncanny precision. Write his constant as $B = 364.56$ nm (in air), and the series reads:' },
    { kind: 'equation', latex: '\\lambda \\;=\\; B\\,\\frac{n^2}{n^2 - 4} \\qquad n = 3, 4, 5, 6, \\ldots', note: 'Balmer\u2019s 1885 empirical formula \u2014 pure numerology at the time, the ladder\u2019s shadow thirty years early' },
    { kind: 'para', text: 'Run the formula for the first four values and compare with the bench\u2019s four lines \u2014 the honest two-column story: $n = 3$: the formula gives $364.56 \\times 9/5 = 656.21$ nm against the measured 656.2852 nm; $n = 4$: $364.56 \\times 16/12 = 486.08$ against 486.2737; $n = 5$: $364.56 \\times 25/21 = 434.00$ against 434.1719; $n = 6$: $364.56 \\times 36/32 = 410.13$ against 410.174. Every line lands within about four hundredths of a percent of the formula\u2019s prediction \u2014 remarkable numerology for a schoolteacher\u2019s fit, and the small systematic drift is honest (Balmer\u2019s $B$ was fitted from the first lines). Johannes Rydberg recast the same arithmetic in 1888 into the wavenumber form that became the standard: $1/\\lambda = R\\,(1/n_1^2 - 1/n_2^2)$ \u2014 and the $n^2/(n^2-4)$ shape is exactly that formula with $n_1 = 2$. The constant $R$ across all the series is the same one number, and its modern hydrogen value is pinned in the next lesson\u2019s register at $R_H = 10967758.34$ m\u207b\u00b9 \u2014 which reproduces the catalog lines exactly.' },
    { kind: 'figure', svg: qchemAFig4(), caption: 'The four pinned Balmer lines on the visible strip. The lines bunch toward the 364.56 nm limit \u2014 the arithmetic\u2019s own forecast, confirmed when ultraviolet spectroscopy found the rest of the series exactly there.' },
    { kind: 'example', title: 'Use Balmer\u2019s formula to predict the fifth line of the visible series (n = 5) and state where the series converges.', steps: [
      'Sol. Setup: the formula is $\\lambda = 364.56 \\times n^2/(n^2-4)$ nm with $n$ counting upward from 3.',
      'Now, take $n = 5$: the factor is $n^2/(n^2-4) = 25/21 = 1.190476$.',
      'Multiply: $\\lambda = 364.56 \\times 1.190476 = 434.00$ nm by the formula.',
      'Check against the bench: the measured line sits at 434.1719 nm \u2014 the formula lands 0.04% low, its honest fit quality.',
      'The limit: as $n$ grows, $n^2/(n^2-4) \\to 1$, so the series bunches toward $\\lambda \\to 364.56$ nm.',
      'Hence the fifth visible line sits at 434.17 nm (catalog; 434.00 by Balmer\u2019s own $B$) and the series converges on 364.56 nm \u2014 verified in the ultraviolet after Balmer\u2019s death.',
    ] },
    { kind: 'para', text: 'Why does the register matter so much more than its size suggests? Because a discrete list is a *counting* phenomenon, and counting demands a rule with whole numbers in it. Continuum phenomena \u2014 orbit frequencies, wave amplitudes \u2014 never hand you $n = 3, 4, 5$; they hand you arbitrary real values. The Balmer integers are the atom\u2019s own admission that something inside it is being counted. The classical electron orbit cannot count; the register waited for a model whose central postulate was a counting rule \u2014 Bohr\u2019s $L = n\\hbar$, next lesson\u2019s subject.' },
    { kind: 'callout', tone: 'insight', title: 'The line\u2019s narrowness is a second datum', text: 'Each Balmer line is not merely *at* a wavelength \u2014 it is *narrow*, sharp to a tiny fraction of its width. A classical orbit decaying through frequencies would smear its radiation across a continuum; the bench instead shows a spike. Sharpness plus discreteness together say: the atom occupies *states*, and light is emitted in the jumps between them. That picture \u2014 states and jumps \u2014 is the whole architecture of the quantum, and it enters chemistry through these very lines.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The Balmer arithmetic is a fixed exam fixture: GATE CY, CSIR-NET, CUET and university physical-chemistry papers all set it, usually as \u2018compute the wavelength for a given n\u2019 or \u2018find the series limit\u2019. The honest trap is the air-versus-vacuum distinction: Balmer\u2019s 364.56 nm and the four values above are *air* wavelengths; the vacuum values from the Rydberg constant run slightly longer (the next lesson carries both censuses and the difference is a few tenths of a nanometre). Papers that demand four decimal places usually state which medium they want \u2014 read the question.' },

    /* ---------- synthesis ---------- */
    { kind: 'heading', text: 'The Registers Close: What Any Future Theory Must Do' },
    { kind: 'para', text: 'Line the three registers up and the demand they jointly state is strikingly specific. The photoelectric register wants energy delivered in packets whose size depends on frequency alone \u2014 a light-side quantum with $E = h\\nu$. The heat-capacity register wants material oscillators to hold energy in graded, countable shares that become too expensive to populate when cold \u2014 a matter-side quantum with the same $h\\nu$ arithmetic. The line-spectra register wants the atom\u2019s internal states to be a discrete, countable list with a fixed universal constant converting list position to wavelength. Three benches, three instruments, one constant \u2014 and the classical theory cannot satisfy any of the three without importing the quantum that the fourth register (the blackbody, recalled above) had already forced on the wall oscillators.' },
    { kind: 'para', text: 'It is worth pausing on how *unforgiving* the three verdicts are jointly. Each register alone admits a repair: the photoelectric effect might conceivably be some surface weirdness; the heat-capacity failure might be some unknown solid-state force; the Balmer integers might be some hydrogen-specific accident. But no single classical patch can be elaborate enough to fix all three at once while leaving the century\u2019s working mechanics untouched elsewhere. The registers do what good experimental programs always do \u2014 they close the cheap exits one by one until the expensive, strange, productive exit remains: quantize the electron\u2019s world. The next lesson walks through the first successful quantization, Bohr\u2019s 1913 model, whose arithmetic still furnishes the chemist\u2019s fastest estimates of orbital size and ionization energy.' },
    { kind: 'para', text: 'And the lesson\u2019s last word belongs to the bench\u2019s discipline. Every number this lesson has carried \u2014 the thresholds 579.37, 288.34, 195.25 nm; the heat-capacity pair 7.5850 and 22.9647 J mol\u207b\u00b9 K\u207b\u00b9; the four Balmer lines to four decimals \u2014 was measured before there was a theory to predict it. The registers are the part of the quantum story that did not need permission. Theory spent the following thirty years catching up to them, and this book spends its chapters doing the same.' },

    /* ---------- quiz ---------- */
    { kind: 'quiz', items: [
      {
        q: 'A caesium surface (\u03c6 = 2.14 eV) is lit with 656 nm Balmer-alpha light. What does the photoelectric ledger predict?',
        options: [
          'Electrons are emitted with 0.25 eV of kinetic energy',
          'No emission, because the photon\u2019s 1.88865 eV is below the 2.14 eV escape fee \u2014 at any intensity',
          'Emission only if the light is made extremely intense',
          'Electrons are emitted after a warming delay of several seconds',
          'The metal heats up until thermal emission takes over the job',
        ],
        answer: 1,
        explain: 'The ledger is a threshold test: a 656 nm photon carries 1239.842/656.2852 = 1.8892 eV < 2.14 eV, so a single packet cannot pay the escape fee. Brightness multiplies the number of too-small packets, never their size, so no intensity helps. The 0.25 eV figure comes from subtracting wrongly; the delay and thermal pictures are the classical stories the register refuted.',
      },
      {
        q: 'A metal has work function \u03c6 = 4.3 eV. Its threshold wavelength is closest to',
        options: [
          '1239.842 \u00d7 4.3 \u2248 5330 nm \u2014 infrared',
          '4.3 \u00d7 579.37 \u2248 2491 nm \u2014 infrared',
          '1239.842 \u2212 4.3 \u2248 1235 nm \u2014 infrared',
          '1239.842/4.3 \u2248 288 nm \u2014 ultraviolet',
          '579.37/4.3 \u2248 135 nm \u2014 deep ultraviolet',
        ],
        answer: 3,
        explain: 'The threshold obeys \u03bb\u2080 = hc/\u03c6 = 1239.841984 eV\u00b7nm divided by 4.3 eV = 288.34 nm. The other options scramble the arithmetic: multiplying by \u03c6 instead of dividing, subtracting, or dividing the wrong reference wavelength. Zinc\u2019s threshold in the ultraviolet is exactly why Hertz\u2019s spark needed UV light.',
      },
      {
        q: 'In Einstein\u2019s 1907 solid, the heat capacity at T = \u03b8E/4 is',
        options: [
          'exactly half of 3R',
          '92.07% of 3R, because the switch is nearly open',
          '7.5850 J mol\u207b\u00b9 K\u207b\u00b9, about 30.41% of 3R',
          'zero, because quanta cannot be afforded at all',
          'above 3R, because quantization adds degrees of freedom',
        ],
        answer: 2,
        explain: 'At x = 4 the Einstein fraction is 16e\u2074/(e\u2074\u22121)\u00b2 = 0.30409, so C\u1d20 = 0.30409 \u00d7 24.9434 = 7.5850 J mol\u207b\u00b9 K\u207b\u00b9. Half of 3R would need a different x; 92.07% belongs to T = \u03b8E; zero belongs to the strict T = 0 limit, not to \u03b8E/4; and quantization only ever removes accessible energy, never adds degrees of freedom.',
      },
      {
        q: 'Balmer\u2019s formula for the hydrogen visible series is best read as',
        options: [
          '\u03bb = 364.56 \u00d7 n\u00b2/(n\u00b2 \u2212 4) nm, converging to 364.56 nm as n grows',
          '\u03bb = 364.56 \u00d7 (n\u00b2 \u2212 4)/n\u00b2 nm, converging to infinity as n grows',
          '\u03bb = 364.56/n nm, converging to zero as n grows',
          '\u03bb = 656.29 \u00d7 n nm, growing without bound with n',
          '\u03bb = 364.56 \u00d7 4/(n\u00b2 \u2212 4) nm, converging to zero',
        ],
        answer: 0,
        explain: 'Balmer\u2019s empirical law is \u03bb = B n\u00b2/(n\u00b2 \u2212 4) with B = 364.56 nm: as n \u2192 \u221e the fraction \u2192 1 and the series bunches at 364.56 nm. The inverted fraction diverges; the divided form has no bunching; multiplying by n grows without limit; and the 4/(n\u00b2\u22124) form belongs to the wavenumber reading, not the wavelength.',
      },
      {
        q: 'The deepest lesson the three registers jointly teach is that any successful atom theory must',
        options: [
          'explain why intensities affect electron energies',
          'keep the classical orbit exactly as it is while adding a damping term',
          'replace the electron with a continuous fluid spread through the metal',
          'abandon the constants h and R in favour of new ones per register',
          'make energy and internal states countable \u2014 discrete states, jump-emitted light, and quantum-sized oscillation shares',
        ],
        answer: 4,
        explain: 'Register I needs packet-sized light energy (E = h\u03bd), register II needs matter oscillators holding graded quanta, register III needs a discrete state list with jump-emitted narrow lines \u2014 counting everywhere. Intensity-independence refutes the classical wave picture; damping keeps the continuum; the fluid model was Lenard\u2019s discarded proposal; and the triumph is that one constant, h, serves all three registers rather than one per register.',
      },
    ] },

    /* ---------- formula cards ---------- */
    { kind: 'formula', name: 'Einstein photoelectric ledger', latex: 'E = h\\nu = \\phi + KE_{max}', note: 'the packet pays the escape fee \u03c6 first; the remainder is the electron\u2019s maximum kinetic energy' },
    { kind: 'formula', name: 'Threshold wavelength', latex: '\\lambda_0 = \\dfrac{hc}{\\phi} \\;\\approx\\; \\dfrac{1239.842\\ \\mathrm{eV\\,nm}}{\\phi\\ (\\mathrm{eV})}\\ \\mathrm{nm}', note: 'with the 2019-SI exact constants; caesium 579.37 nm, zinc 288.34 nm, platinum 195.25 nm' },
    { kind: 'formula', name: 'Einstein heat capacity (1907)', latex: 'C_v = 3R\\,\\dfrac{x^2 e^{x}}{(e^{x}-1)^2}, \\quad x = \\dfrac{\\theta_E}{T}', note: 'one shared frequency per solid; 7.5850 J mol\u207b\u00b9 K\u207b\u00b9 at T = \u03b8E/4, 22.9647 at T = \u03b8E, the 3R ceiling recovered at high T' },
    { kind: 'formula', name: 'Balmer series (1885)', latex: '\\lambda = 364.56\\,\\dfrac{n^2}{n^2 - 4}\\ \\mathrm{nm} \\quad (n = 3, 4, 5, \\ldots)', note: 'air wavelengths: 656.2852, 486.2737, 434.1719, 410.174 nm for n = 3..6; the series limit is 364.56 nm' },
    { kind: 'formula', name: 'Rydberg wavenumber form (1888)', latex: '\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)', note: 'the general series law; R_H = 10967758.34 m\u207b\u00b9 for hydrogen is the next lesson\u2019s register' },

    /* ---------- terms ---------- */
    { kind: 'terms', items: [
      { term: 'work function (\u03c6)', def: 'the minimum energy to liberate one electron from a metal\u2019s surface; the escape fee each photon packet must pay in full' },
      { term: 'threshold wavelength (\u03bb\u2080)', def: 'the longest wavelength that can eject an electron, fixed by \u03bb\u2080 = hc/\u03c6; redder light fails at any intensity' },
      { term: 'stopping voltage', def: 'the retarding potential that just stops the fastest photoelectrons; it measures KE_max/e and hence the ledger\u2019s slope h/e' },
      { term: 'equipartition theorem', def: 'the classical rule giving every quadratic degree of freedom kT/2 of average energy; the source of both the 3R law and the blackbody divergence' },
      { term: 'Einstein temperature (\u03b8E)', def: 'h\u03bdE/k, the single quantum scale of Einstein\u2019s solid; the crossover temperature above which the heat capacity climbs back toward 3R' },
      { term: 'Dulong-Petit rule', def: 'the 1819 empirical law placing most solid elements\u2019 molar heat capacity near 3R = 24.9434 J mol\u207b\u00b9 K\u207b\u00b9; true at high T, refuted at low T' },
      { term: 'Balmer series', def: 'the hydrogen lines fit by \u03bb = 364.56 n\u00b2/(n\u00b2\u22124) nm; the visible register of the atom\u2019s discrete state list' },
      { term: 'series limit', def: 'the wavelength the series bunches toward as n grows \u2014 364.56 nm for Balmer\u2019s visible series, 91.176 nm for the Lyman ultraviolet series' },
      { term: 'line spectrum', def: 'emission concentrated in narrow, element-specific wavelengths; the fingerprint evidence that atomic states are discrete' },
      { term: 'quantum of action (h)', def: '6.62607015 \u00d7 10\u207b\u00b3\u2074 J s (exact, 2019 SI); the conversion factor between counts and energy that all four registers demand' },
    ] },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the Einstein photoelectric ledger and identify what each symbol stands for.',
          solution: [
            'Sol. The ledger is $E = h\\nu = \\phi + KE_{max}$.',
            'Now, read each entry: $E = h\\nu$ is the energy of one light packet (photon), set by the frequency alone.',
            '$\\phi$ is the work function \u2014 the escape fee to leave the metal surface.',
            'So, $KE_{max}$ is the largest kinetic energy the liberated electron can carry.',
            'Hence the ledger splits each packet\u2019s energy into the fee and the exit speed\u2019s allowance.',
          ],
          answer: '$E = h\\nu = \\phi + KE_{max}$: packet energy = escape fee + maximum exit kinetic energy',
        },
        {
          q: 'What is the value of 3R, and for what class of solids does it hold at room temperature?',
          solution: [
            'Sol. Compute: $3R = 3 \\times 8.314462618 = 24.9434$ J mol\u207b\u00b9 K\u207b\u00b9.',
            'Now, recall the Dulong-Petit rule: most solid *elements* sit near this ceiling at ordinary temperatures.',
            'So, the law\u2019s failures are the exceptions that matter: light, stiffly-bound solids (diamond) and any solid cooled toward absolute zero.',
            'Hence 3R = 24.9434 J mol\u207b\u00b9 K\u207b\u00b9, the classical ceiling the quantum switch turns off.',
          ],
          answer: '3R = 24.9434 J mol\u207b\u00b9 K\u207b\u00b9; holds for most solid elements at ordinary temperature, fails for stiff light-atom solids and at low T',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Find the threshold wavelength of zinc (\u03c6 = 4.3 eV) and of platinum (\u03c6 = 6.35 eV), and state which lamp colors can serve each.',
          solution: [
            'Sol. Setup: $\\lambda_0 = hc/\\phi = 1239.841984/\\phi$ nm.',
            'Now, zinc: $\\lambda_0 = 1239.841984/4.3 = 288.34$ nm.',
            'And platinum: $\\lambda_0 = 1239.841984/6.35 = 195.25$ nm.',
            'So, zinc needs any UV source bluer than 288.34 nm; platinum needs deep UV below 195.25 nm \u2014 beyond ordinary laboratory lamps.',
            'Hence the noble metal is the hardest to photo-eject of the three ladder metals, by a wide margin.',
          ],
          answer: '\u03bb\u2080(Zn) = 288.34 nm, \u03bb\u2080(Pt) = 195.25 nm; zinc serves from mid-UV up, platinum only from deep UV',
          figures: [{ svg: qchemASol1(), caption: 'The threshold test drawn on the wavelength axis: a candidate line must land violet-side of the metal\u2019s \u03bb\u2080 tick to emit at all.' }],
        },
        {
          q: 'A 2.50 eV photon strikes caesium. Compute the maximum kinetic energy of the photoelectron, then repeat for a photon of the same wavelength on zinc.',
          solution: [
            'Sol. Setup: $KE_{max} = E - \\phi$ whenever $E > \\phi$.',
            'Now, caesium: $KE_{max} = 2.50 - 2.14 = 0.360$ eV.',
            'And zinc: $2.50 < 4.3$, so the packet cannot pay the fee \u2014 no emission at all.',
            'So, the same lamp that works on caesium is silent on zinc: the ladder decides, not the brightness.',
            'Hence $KE_{max} = 0.360$ eV on caesium and no emission on zinc.',
          ],
          answer: '0.360 eV on caesium; no emission on zinc',
        },
        {
          q: 'Use Balmer\u2019s formula to verify the n = 4 line and identify its color.',
          solution: [
            'Sol. Setup: $\\lambda = 364.56 \\times n^2/(n^2-4)$ nm.',
            'Now, n = 4: the factor is $16/12 = 1.333333$.',
            'Multiply: $\\lambda = 364.56 \\times 1.333333 = 486.27$ nm.',
            'So, 486.08 nm by the formula; the measured line sits at 486.2737 nm \u2014 a 0.04% honest gap (Balmer\u2019s fitted $B$).',
            'Hence 486.08 nm by the formula, catalog 486.27 nm \u2014 the cyan Balmer-beta line confirmed.',
          ],
          answer: '486.08 nm by the formula (catalog 486.27 nm, 0.04% gap) \u2014 the cyan Balmer-beta line',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Can the Balmer-alpha photon (1.8892 eV, air line 656.2852 nm) and the Balmer-beta photon (2.54968 eV, 486.2737 nm) each eject electrons from caesium? Compute both outcomes exactly.',
          solution: [
            'Sol. Setup: compare each photon\u2019s energy with \u03c6(Cs) = 2.14 eV.',
            'Now, Balmer-alpha: $1.889182 < 2.14$ \u2014 the packet is short by $2.14 - 1.889182 = 0.250818$ eV. No emission.',
            'And Balmer-beta: $2.54968 > 2.14$ \u2014 emission proceeds with $KE_{max} = 2.54968 - 2.14 = 0.40968$ eV.',
            'So, one Balmer line switches the register on and its neighbor does not: frequency, not intensity, is the switch.',
            'Hence alpha: no emission; beta: emission with $KE_{max} = 0.40968$ eV.',
          ],
          answer: 'Balmer-alpha: no emission (short by 0.250818 eV); Balmer-beta: emission, KE_max = 0.40968 eV',
        },
        {
          q: 'Evaluate the Einstein heat capacity at T = \u03b8E/4 and T = \u03b8E, and state what each value says about the solid\u2019s vibrational degrees of freedom.',
          solution: [
            'Sol. Setup: the formula is $C_v = 3R\\,x^2 e^x/(e^x-1)^2$ with $x = \\theta_E/T$.',
            'Now, T = \u03b8E/4 gives x = 4: the fraction is $16\\,e^4/(e^4-1)^2 = 873.570/2872.76 = 0.30409$, so $C_v = 7.5850$ J mol\u207b\u00b9 K\u207b\u00b9.',
            'And T = \u03b8E gives x = 1: the fraction is $e/(e-1)^2 = 2.718282/2.95249 = 0.92067$, so $C_v = 22.9647$ J mol\u207b\u00b9 K\u207b\u00b9.',
            'So, at the quarter-point only thirty percent of the classical allowance is affordable; at the full Einstein temperature ninety-two percent is.',
            'Hence the switch is nearly closed at \u03b8E/4 and nearly open at \u03b8E \u2014 one temperature scale, one dial.',
          ],
          answer: '7.5850 J mol\u207b\u00b9 K\u207b\u00b9 (30.41% of 3R) and 22.9647 J mol\u207b\u00b9 K\u207b\u00b9 (92.07% of 3R)',
          figures: [{ svg: qchemASol2(), caption: 'The two census points as bars against the 3R ceiling: the quantum switch\u2019s opening read directly off the formula.' }],
        },
        {
          q: 'A photon of wavelength 500 nm strikes a surface with \u03c6 = 2.14 eV. Compute the photon\u2019s energy and the electron\u2019s maximum kinetic energy.',
          solution: [
            'Sol. Setup: $E = 1239.841984/\\lambda$ eV with $\\lambda$ in nm.',
            'Now, the photon: $E = 1239.841984/500 = 2.4797$ eV.',
            'Compare with the fee: $2.4797 > 2.14$, so emission proceeds.',
            'Subtract: $KE_{max} = 2.4797 - 2.14 = 0.3397$ eV.',
            'Hence the 500-nm photon ejects caesium electrons with $KE_{max} = 0.3397$ eV.',
          ],
          answer: 'E = 2.4797 eV; KE_max = 0.3397 eV',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Predict the fifth Balmer line (n = 5) with Balmer\u2019s formula and check it against the pinned bench value.',
          solution: [
            'Sol. Setup: $\\lambda = 364.56 \\times n^2/(n^2-4)$ nm for n = 5.',
            'Now, the factor: $25/(25-4) = 25/21 = 1.190476$.',
            'Multiply: $\\lambda = 364.56 \\times 1.190476 = 434.17$ nm.',
            'So, the prediction sits 0.04% below the pinned catalog line 434.1719 nm \u2014 the fit\u2019s honest quality.',
            'Hence 434.00 nm by Balmer\u2019s $B$, catalog 434.17 nm \u2014 the schoolteacher\u2019s arithmetic verified.',
          ],
          answer: '434.00 nm by the formula (catalog 434.17 nm, 0.04% gap) \u2014 the Balmer-gamma line',
          figures: [{ svg: qchemASol3(), caption: 'The n = 5 division and the series rhythm it belongs to: every Balmer line is the same division with a new numerator.' }],
        },
        {
          q: 'Millikan measured a stopping voltage of 0.7156 V for electrons ejected from caesium by a 434.17 nm line. Recover the photon energy from the ledger and check it against hc/\u03bb.',
          solution: [
            'Sol. Setup: the stopping voltage measures $KE_{max}$ in eV directly: $KE_{max} = 0.714$ eV.',
            'Now, run the ledger backwards: $E = \\phi + KE_{max} = 2.14 + 0.7156 = 2.8556$ eV.',
            'Check by wavelength: $E = 1239.841984/434.1719 = 2.855648$ eV.',
            'So, the two routes agree to the third decimal \u2014 the ledger\u2019s line holds.',
            'Hence the photon carries 2.854 eV, confirmed independently by the wavelength route.',
          ],
          answer: 'E = \u03c6 + KE_max = 2.8556 eV; hc/\u03bb = 2.855648 eV \u2014 agreement to the fourth decimal',
        },
        {
          q: 'The classical Rayleigh-Jeans verdict inside a cavity diverges, while the Einstein solid merely freezes below 3R. Explain in register language why one failure is infinite and the other finite.',
          solution: [
            'Sol. Setup: both failures come from handing energy $kT$ to every classical mode.',
            'Now, the cavity: the number of electromagnetic modes grows as $\\nu^2$ without any cutoff, so the sum $\u2211 kT$ over all modes diverges \u2014 infinity is forced by the mode census.',
            'And the solid: the number of vibrational degrees is *finite* (3 per atom), so the classical total is finite at 3R; the failure is only that the low-temperature *value* is wrong.',
            'So, the cavity\u2019s classical error is unbounded (no cap on modes), the solid\u2019s is bounded (wrong distribution within a fixed budget).',
            'Hence: divergence in Register IV, freeze in Register II \u2014 one census unbounded, the other bounded, both cured by the same quantum.',
          ],
          answer: 'the cavity has unbounded modes (\u2192 infinite energy); the solid has exactly 3N finite degrees (\u2192 finite but wrongly distributed 3R)',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A photoelectric sample\u2019s stopping voltages measured 0.360 V at a 2.50 eV illumination and 0.7156 V at a 434.17 nm illumination. Show that both points lie on the ledger\u2019s line and extract the metal\u2019s \u03c6.',
          solution: [
            'Sol. Setup: the ledger\u2019s line reads $KE_{max} = E - \\phi$, so two points fix the line.',
            'Now, point one: $KE_{max} = 0.360$ eV with $E = 2.50$ eV gives $\\phi = 2.50 - 0.360 = 2.14$ eV.',
            'And point two: $E = 1239.841984/434.1719 = 2.855648$ eV with $KE_{max} = 0.7156$ eV gives $\\phi = 2.855648 - 0.7156 = 2.140048$ eV.',
            'So, both routes return \u03c6 = 2.14 eV \u2014 the same escape fee from two different colors.',
            'Hence the metal is caesium and both points sit on the ledger\u2019s line with intercept \u22122.14 eV.',
          ],
          answer: '\u03c6 = 2.14 eV from both points \u2014 the ledger\u2019s straight line confirmed',
        },
        {
          q: 'Explain why the low-temperature heat capacity of a real solid falls as T\u00b3 (Debye) rather than exponentially (Einstein), and what this says about the single-frequency approximation.',
          solution: [
            'Sol. Setup: the Einstein model gives every vibrational degree the same quantum cost $h\\nu_E$.',
            'Now, the consequence: at low T, affording even one quantum is exponentially improbable, so $C_v$ falls exponentially to zero.',
            'And the real solid: its vibrations form a *spectrum*, including long-wavelength acoustic waves whose quanta cost almost nothing.',
            'So, as T falls, the soft modes keep populating (their cost stays affordable), and their census grows as T\u00b3 \u2014 the Debye law.',
            'Hence the exponential freeze is the artifact of the single shared frequency; the T\u00b3 tail is the honest voice of the soft long-wavelength modes the approximation discarded.',
          ],
          answer: 'the single shared frequency prices every mode alike (\u2192 exponential freeze); real soft acoustic modes stay affordable (\u2192 T\u00b3)',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Argue from the three registers alone \u2014 no quantum theory allowed \u2014 why a classical repair of the photoelectric effect based on resonance (light shakes electrons until they break free) must fail, and which pinned numbers refute it.',
          solution: [
            'Sol. Setup: a resonance repair predicts the electron\u2019s energy grows with the *field amplitude* (the wave\u2019s intensity) and requires tuning the light to the electron\u2019s natural frequency.',
            'Now, refute with Lenard\u2019s census: tenfold intensity leaves $KE_{max}$ untouched \u2014 amplitude is irrelevant, which no resonance can allow.',
            'And refute with the thresholds: 579.37, 288.34, 195.25 nm are color boundaries with nothing resonant about them \u2014 just fee arithmetic, $\\lambda_0 = hc/\\phi$, different for every metal with no spectral structure.',
            'And refute with the timing: resonance needs an amplitude buildup (a warming delay); the emission is prompt even at the faintest above-threshold light.',
            'So, every classical escape route is closed by a pinned number: 0.360 eV on caesium regardless of brightness, silence below 579.37 nm forever, promptness at all intensities.',
            'Hence the register admits only a packet picture \u2014 $E = h\\nu$ with $\\phi$ a fee, not a resonance \u2014 and the refutation needs no quantum formalism, only the bench.',
          ],
          answer: 'intensity-independence, the fee arithmetic of the three thresholds, and promptness jointly refute any resonance repair',
        },
        {
          q: 'The Einstein model with one shared frequency fits diamond\u2019s room-temperature heat capacity with a large \u03b8E. Given the pinned census points, argue why diamond at 300 K sits far below 3R and what a measured C_v of about 30% of 3R implies for its \u03b8E relative to 300 K.',
          solution: [
            'Sol. Setup: diamond\u2019s atoms are light and its bonds stiff, so its vibrational quanta $h\\nu_E$ are expensive \u2014 a large \u03b8E = h\u03bdE/k.',
            'Now, read the census: 30.41% of 3R occurs at T = \u03b8E/4 (the pinned x = 4 point).',
            'So, a measured 30%-of-3R at 300 K implies $\\theta_E/4 \\approx 300$, i.e. $\\theta_E \\approx 1200$ K \u2014 the quantum scale towers over the room.',
            'And the mechanism: with $x = \\theta_E/T \\approx 4$, the exponential $e^{-x}$ suppresses the average vibrational energy; most quanta are unaffordable.',
            'Hence diamond\u2019s shortfall is the quantum switch wide-closed: its \u03b8E sits near 1200 K, four times room temperature, exactly the x = 4 regime of the pinned census.',
          ],
          answer: '30% of 3R at 300 K \u21d2 \u03b8E \u2248 1200 K (the pinned x = 4 regime) \u2014 the stiff, light-atom solid\u2019s quanta are priced out of the room',
        },
      ] },
    ] },
  ],
}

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

export const lessonQchemC: Lesson = {
  id: 'qchem-the-wave-honesty',
  number: '1.3',
  title: 'The Wave Honesty',
  prerequisites: ['qchem-bohrs-chemical-seed'],
  concepts: [
    'de Broglie wavelength',
    'matter wave',
    'standing wave',
    'Davisson-Germer experiment',
    'electron diffraction',
    'wave-particle duality',
    'Bragg condition',
  ],
  objectives: [
    'State the de Broglie postulate λ = h/p and connect it to Bohr\u2019s angular-momentum rule through the standing-wave orbit condition.',
    'Compute an electron\u2019s wavelength at any accelerating voltage using the λ = 12.264/√V Å shortcut and its exact parent formula.',
    'Carry out the Davisson-Germer two-sided census: the Bragg prediction 1.6495 Å against the de Broglie prediction 1.6690 Å at 54 V.',
    'Explain why macroscopic bodies show no diffraction, with the pinned ball and car wavelengths as the quantitative verdict.',
    'State what the wave honesty buys the chemist: the electron-pair bond as wave bookkeeping, and the stage for the orbital picture.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'Bohr\u2019s Rule, Read Backwards' },
    { kind: 'para', text: 'The Bohr model\u2019s central postulate \u2014 angular momentum comes in whole units of $\\hbar$ \u2014 worked magnificently and explained nothing about *why*. Why should the hydrogen atom care whether its angular momentum is a whole number? In 1924 a French prince-turned-physicist named Louis de Broglie asked the question the other way round: what if the integer rule is not a postulate at all but a *geometric consequence* of the electron being a wave? Light had spent two decades collecting particle credentials \u2014 Planck\u2019s quanta, Einstein\u2019s photoelectric ledger, the Compton scattering bookkeeping. de Broglie\u2019s thesis proposal was the mirror move: if waves can be particles, particles must be waves, and the same constant $h$ must convert the one ledger into the other.' },
    { kind: 'para', text: 'The proposal reads one line long: every body moving with momentum $p$ carries a wavelength $\\lambda = h/p$. For light the same law had already been read in reverse (a photon of momentum $p$ carries wavelength $h/p$); de Broglie\u2019s audacity was to hand the law to *matter* \u2014 to electrons, atoms, bowling balls \u2014 with no experimental warrant at all. He defended the thesis in 1924, and the examiner panel famously included a future father-in-law of the quantum who asked what experiment could test it. de Broglie\u2019s answer: fire electrons at a crystal and look for diffraction. The crystal\u2019s lattice spacing is a few angstroms; if the electron\u2019s wavelength is also a few angstroms, the crystal will act on electrons exactly as it acts on X-rays.' },
    { kind: 'para', text: 'It is worth pausing on how much the one-line law carries. From $\\lambda = h/p$ alone, with no further assumptions, the chapter can already do the following: derive Bohr\u2019s integer rule as ring geometry (the derivation below); predict the entire voltage-wavelength census for electrons from one shortcut constant; set the proton\u2019s wavelength forty-two times finer at equal energy; and price the bowling ball\u2019s wave at exactly nothing observables. Physics rarely buys that much from that little \u2014 the law\u2019s whole content is the statement that the photon\u2019s conversion table runs in both directions. The 1924 thesis was judged speculative for exactly this reason: one line, no data, enormous consequences. Three years later the nickel crystal settled the bill.' },
    { kind: 'definition', title: 'The de Broglie postulate', text: 'A body is said to carry a *matter wave* if its momentum $p$ and wavelength $\\lambda$ are tied by $\\lambda = h/p$, with $h$ the same quantum of action that fixes the photon ledger. Thus $\\lambda = h/p \\Leftrightarrow p = h/\\lambda$: the wave and particle ledgers are one conversion table.' },
    { kind: 'equation', latex: '\\lambda \\;=\\; \\dfrac{h}{p} \\;=\\; \\dfrac{h}{m v}', note: 'the de Broglie conversion: momentum on one side, wavelength on the other, h as the exchange rate' },

    /* ---------- the standing wave ---------- */
    { kind: 'heading', text: 'The Standing Wave Explains the Integers' },
    { kind: 'para', text: 'Now read Bohr backwards. A circular orbit of radius $r$ has circumference $2\\pi r$. If the electron is a wave riding that orbit, the wave must meet *itself* cleanly after one lap: a wave that does not close on itself interferes destructively with its own tail and cancels into nothing. The only orbits that survive are those fitting a whole number of wavelengths around the circumference. Write the condition \u2014 $2\\pi r = n\\lambda$ with $n$ a whole number \u2014 substitute $\\lambda = h/mv$, and watch what falls out:' },
    { kind: 'derivation', title: 'Bohr\u2019s quantization is the standing-wave condition', statement: 'Show that the requirement $2\\pi r_n = n\\lambda_n$ on a circular orbit reproduces Bohr\u2019s rule $m v_n r_n = n\\hbar$ exactly.', steps: [
      { label: 'The wave condition', explanation: 'A self-consistent circular wave needs $2\\pi r_n = n\\lambda_n$ \u2014 whole wavelengths only, since a fractional wave cancels itself.' },
      { label: 'Insert de Broglie', explanation: 'With $\\lambda_n = h/(m v_n)$: $2\\pi r_n = n\\,h/(m v_n)$.' },
      { label: 'Reorder', explanation: 'Multiply both sides by $m v_n$ and divide by $2\\pi$: $m v_n r_n = n\\,h/2\\pi = n\\hbar$.' },
      { label: 'The verdict', explanation: 'That is Bohr\u2019s angular-momentum postulate verbatim \u2014 the ad-hoc integer rule is now a geometric necessity. The integers enter because a ring either closes a whole wave or cancels; there is no third option.' },
    ], result: '$m v_n r_n = n\\hbar$ \u2014 the standing-wave condition *is* the quantization rule, with $\\hbar = h/2\\pi$ riding the conversion.' },
    { kind: 'para', text: 'The verification is exact to the digits. For $n = 1$: the orbit radius is $a_0 = 0.529177$ Å, the speed is $v_1 = \\alpha c = 2.187691 \\times 10^6$ m/s, so the momentum is $m v_1$ and the wavelength $\\lambda_1 = h/(m v_1) = 3.325$ Å \u2014 and $2\\pi a_0 = 3.325$ Å. For $n = 2$: radius $4a_0 = 2.1167$ Å, speed $v_1/2$, wavelength doubled to $6.650$ Å \u2014 and $2\\pi \\times 4a_0 = 26.60$ Å $= 2 \\times 13.30$ Å, exactly two wavelengths. For $n = 3$: radius $9a_0 = 4.7626$ Å, speed $v_1/3$, and exactly three wavelengths ride the ring. Bohr\u2019s ladder and de Broglie\u2019s geometry agree wavelength for wavelength.' },
    { kind: 'para', text: 'The destructive half of the argument deserves its own sentence, because it is what makes the rule a *rule* rather than a preference. A wave that does not close on itself does not merely look untidy around the ring \u2014 at every lap it arrives out of phase with its own tail, and the interference grinds the amplitude toward zero. The electron wave at a non-integer orbit is not a weaker wave; it is no wave at all. This is why the phrase \u2018the orbit only survives if a whole number of wavelengths fits\u2019 is literal: survival, not permission, is what the geometry grants. Classical orbits radiate because their charge distribution accelerates periodically; the standing wave\u2019s charge cloud is stationary in time (only its phase breathes), and a stationary charge distribution has nothing to radiate. The stability of the atom \u2014 the thing no classical argument could buy at any price \u2014 falls out of the wave honesty as naturally as the integers do.' },
    { kind: 'figure', svg: qchemCFig2(), caption: 'The standing-wave orbits. The amber and orange arcs alternate sign around each ring \u2014 one full wavelength per arc pair \u2014 and the teal dots mark the nodes where the wave closes on itself. Only whole-wave rings survive; every other radius cancels itself out.' },
    { kind: 'callout', tone: 'insight', title: 'What the geometry explains that the postulate did not', text: 'Bohr\u2019s rule said *which* orbits exist; the standing-wave picture says *why* those and only those: a wave that cannot close on itself has nowhere to live. The stability of the ground state \u2014 the century\u2019s deepest puzzle, since a classical orbiting electron should radiate away its energy in a fraction of a nanosecond \u2014 acquires its first physical answer: a standing wave does not radiate, because nothing in it accelerates periodically. The answer is still incomplete (the full story waits for the Schrödinger craft in chapter 3), but the direction is set.' },

    /* ---------- the electron census ---------- */
    { kind: 'heading', text: 'The Electron\u2019s Wavelength, Measured and Tabulated' },
    { kind: 'para', text: 'How big is an electron\u2019s wavelength in practice? Accelerate the electron through a voltage $V$ and its kinetic energy is $eV$, so $p = \\sqrt{2 m e V}$ and the wavelength collapses to one division: $\\lambda = h/\\sqrt{2 m e V}$. Carrying the 2019-SI exact constants, the shortcut constant is $12.264$ Å\u00b7V$^{1/2}$ \u2014 the textbook rounding you will meet in exams is 12.27, and the two agree to the digits they quote. The whole census is then one square root:' },
    { kind: 'equation', latex: '\\lambda(\\mathrm{\\AA}) \\;=\\; \\dfrac{12.264}{\\sqrt{V}} \\qquad V \\;\\text{ in volts}', note: 'the electron shortcut (non-relativistic): the pinned census below runs 10 V to 10 000 V and never leaves its validity' },
    { kind: 'table', caption: 'The pinned electron-wavelength census (non-relativistic, exact constants)', head: ['accelerating voltage', 'electron speed (m/s)', 'wavelength', 'the bench that uses it'], rows: [
      ['10 V', '1.8755 × 10⁶', '3.8783 Å', 'surface crystallography'],
      ['50 V', '4.1938 × 10⁶', '1.7344 Å', 'low-energy electron diffraction'],
      ['54 V', '4.3584 × 10⁶', '1.6690 Å', 'the Davisson-Germer voltage'],
      ['100 V', '5.9310 × 10⁶', '1.2264 Å', 'the classic diffraction bench'],
      ['1 000 V', '1.8755 × 10⁷', '0.3878 Å (38.78 pm)', 'electron microscopy'],
      ['10 000 V', '5.9310 × 10⁷', '0.12264 Å (12.26 pm)', 'high-resolution TEM'],
    ] },
    { kind: 'para', text: 'Read the table with a chemist\u2019s eye and two things stand out. First, the scale: at the voltages that crystals tolerate, the electron\u2019s wavelength sits between one and four angstroms \u2014 *exactly* the spacing of atoms in a lattice and the length of a chemical bond. The electron wave is not merely real; it is on speaking terms with the atomic world, sized to interfere with it. Second, the law\u2019s shape: the wavelength falls as $1/\\sqrt{V}$, so quadrupling the voltage halves the wavelength \u2014 the dial every electron microscopist turns for resolution. At 10 kV the wave is 12.26 picometres across, small enough to read atomic columns in a crystal.' },
    { kind: 'figure', svg: qchemCFig1(), caption: 'The electron\u2019s wavelength against accelerating voltage. The three marked points are the pinned census values; the whole curve is the single division λ = 12.264/√V Å.' },
    { kind: 'para', text: 'And what of heavier bodies? The same law with the proton\u2019s mass: at the same 100 eV the proton\u2019s wavelength is 2.8621 picometres \u2014 the mass squared the momentum, and the ratio to the electron\u2019s wave is $\\sqrt{m_e/m_p} = 1/42.85$. For anything macroscopic the verdict is brutal and worth pinning exactly: a one-gram ball rolling at one metre per second carries $\\lambda = 6.62607015 \\times 10^{-34}/10^{-3} = 6.626 \\times 10^{-31}$ metres, and a 1000-kilogram car at 30 m/s carries $2.2087 \\times 10^{-38}$ metres. These are not small wavelengths; they are wavelengths *of nothing* \u2014 twenty-one and twenty-eight orders of magnitude below any lattice, slit or detector that exists. The wave honesty is universal; the bench simply cannot interrogate it at bowling-ball scale.' },
    { kind: 'figure', svg: qchemCFig4(), caption: 'The absurdity ladder on a logarithmic axis. Only the electron\u2019s wavelength lands where instruments can reach; the ball\u2019s 10⁻³¹ m and the car\u2019s 10⁻³⁸ m are far below any conceivable structure to diffract from.' },
    { kind: 'callout', tone: 'warn', title: 'The exam trap: relativistic electrons', text: 'The 12.264/√V shortcut assumes the electron\u2019s speed stays small against $c$. At 100 V the speed is $5.9310 \\times 10^6$ m/s $= 0.0198\\,c$ \u2014 safely non-relativistic, as the whole pinned census is. Above a few tens of kilovolts the relativistic corrections pass one percent and the shortcut drifts. Exam papers stay inside the safe range; if a question says \u2018high voltage\u2019 without numbers, state the assumption.' },

    { kind: 'heading', text: 'Properties of the Matter Wave' },
    { kind: 'para', text: 'Before the diffraction verdict, gather what the register already knows about the wave itself \u2014 four properties, each one pinned in this chapter\u2019s arithmetic and none of them optional. They matter because the exam questions and the bench questions alike are asked *about these properties*, not about the wave in the abstract. For example, the whole census above can be re-derived from property (ii) alone:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) *universality* \u2014 every moving body carries the wave, from the electron (1.2264 Å at 100 V) to the ball (6.626 × 10⁻³¹ m): the law never switches off, the bench merely loses its grip as the wavelength sinks;',
      '(ii) *tunability* \u2014 for electrons the wavelength obeys the 1/√V dial, so the experimenter buys any wavelength from 3.8783 Å down to 12.26 pm with nothing but a voltage knob, which is why electron optics grew into a working family of instruments within a decade;',
      '(iii) *mass-shrinking* \u2014 at equal kinetic energy the wavelength falls as 1/√m, the pinned proton verdict 2.8621 pm against the electron\u2019s 122.64 pm: the wave is smallest exactly where gravity and geometry are kindest, one of nature\u2019s quieter jokes;',
      '(iv) *self-verification* \u2014 the wave announces its own wavelength through Bragg diffraction off any lattice of known spacing, the two-sided census that made 1927 the wave\u2019s annus mirabilis.',
    ] },
    { kind: 'para', text: 'Property (ii) deserves its own paragraph, because it is the one the chemist\u2019s instruments live on. The 1/√V law means a wavelength is not a property you request from a facility \u2014 it is a property you *dial*. Surface crystallography wants λ near the lattice\u2019s own spacing (3-4 Å, tens of volts); imaging wants λ small enough to tell two atoms apart (picometres, tens of kilovolts); bond-length precision wants the middle. Between the dial\u2019s ends the electron microscope family settled into its modern niches: low-energy electron diffraction (LEED) reads the top atomic layers of a surface with tens-of-volt electrons; transmission electron microscopy (TEM) pushes tens of kilovolts to image atomic columns; gas-phase electron diffraction (GED) reads free-molecule geometries at intermediate voltages. Every one of them is the 1927 nickel experiment with the dial set where a particular question needs it.' },
    { kind: 'para', text: 'Property (iii) carries the chapter\u2019s honest asymmetry. The wave honesty is universal in *law* and wildly unequal in *practice*: the electron\u2019s wave sits at the atomic scale where matter is naturally grained, while the proton\u2019s sits forty-two times finer and everything larger sinks toward absurdity. This is why the quantum revolution ran on electrons and photons and only later learned to diffract neutrons and whole atoms \u2014 not because heavier bodies lack waves, but because the instruments themselves are made of the same atomic-scale matter and can only host gratings of atomic-scale spacing. The bench, in other words, is itself a quantum object; property (iii) is the reason the wave’s earliest and clearest victories were all electron victories.' },
    /* ---------- Davisson-Germer ---------- */
    { kind: 'heading', text: 'Davisson-Germer 1927: the Wave Caught in the Act' },
    { kind: 'para', text: 'The experimental warrant de Broglie\u2019s panel asked for arrived within three years, and by accident. Clinton Davisson and Lester Germer, at Bell Labs, were studying how a nickel surface scatters electrons when their vacuum flask exploded and shattered the apparatus; the hot nickel target, recrystallized by the accident\u2019s heating, had grown into large ordered crystal planes they had not intended to grow. Re-running the scattering with the new target, they found the reflected intensity was not smooth at all \u2014 at 54 volts accelerating voltage, a sharp maximum sat at a scattering angle of 65 degrees from the crystal planes, exactly where *X-ray diffraction* from a lattice would put a Bragg peak. Their accident had turned the electron gun into a diffraction instrument.' },
    { kind: 'para', text: 'The census is the theory\u2019s cleanest victory, because it can be run from both sides with no shared arithmetic. Side one, the wave-measurement route: Bragg\u2019s condition on the nickel planes, $n\\lambda = 2 d \\sin\\theta$ with the plane spacing $d = 0.91$ Å and the Bragg angle $65°$, gives $\\lambda = 2 \\times 0.91 \\times \\sin 65° = 2 \\times 0.91 \\times 0.9063 = 1.6495$ Å. Side two, the de Broglie route from the beam\u2019s voltage: $\\lambda = 12.264/\\sqrt{54} = 1.6690$ Å. The two numbers \u2014 one measured off the crystal\u2019s geometry, one predicted from the beam\u2019s energy by de Broglie\u2019s one-line law \u2014 agree within 1.2 percent. No calibration constant was tuned; the same $h$ that fixes the photon fixes the electron.' },
    { kind: 'figure', svg: qchemCFig3(), caption: 'The Davisson-Germer geometry. The 54-volt beam strikes the recrystallized nickel face; the detector reads the peak at the pinned angle. The Bragg side (1.6495 Å) and the de Broglie side (1.6690 Å) close the census within 1.2%.' },
    { kind: 'example', title: 'Verify the Davisson-Germer agreement in full: compute both sides at 54 V and quantify the gap.', steps: [
      'Sol. Setup: side one is Bragg on the Ni planes; side two is the de Broglie shortcut.',
      'Now, side one: $\\lambda_{Bragg} = 2 d \\sin 65° = 2 \\times 0.91 \\times 0.9063 = 1.6495$ Å.',
      'And side two: $\\lambda_{dB} = 12.264/\\sqrt{54} = 12.264/7.3485 = 1.6690$ Å.',
      'Quantify: the relative gap is $(1.6690 - 1.6495)/1.6690 = 0.0117$ \u2014 1.17 percent.',
      'Hence the two independent routes agree to 1.2 percent: the electron\u2019s wavelength is real, measured, and exactly what de Broglie\u2019s law demanded.',
    ] },
    { kind: 'para', text: 'The year 1927 delivered the wave from three directions at once. George Paget Thomson \u2014 son of J. J. Thomson, who had proved the electron was a *particle* by bending it in fields thirty years earlier \u2014 shot electrons through thin metal foils and photographed concentric diffraction rings: the son\u2019s rings read the electron as a wave where the father\u2019s fields had read it as a corpuscle, and the two shared the 1937 Nobel Prize for the contradiction. Otto Stern\u2019s group diffracted whole helium *atoms* off lithium fluoride surfaces in 1932 \u2014 the wave honesty extends to atoms wholesale. The matter wave had become bench equipment.' },
    { kind: 'para', text: 'One honesty note on the 1.2 percent itself, because exam papers like to ask whether the gap is a defect. It is not \u2014 it is the measurement’s own arithmetic working correctly. The Bragg side inherits the nickel planes\u2019 spacing and the angle readoff (both good to about half a percent), and the de Broglie side at 54 volts sits at the census’s low-voltage end where the exact constant 12.264 carries four significant figures and the detector voltage carries three. Combined, the routes are consistent to better than their own error bars, and the residual 0.0195 \u00c5 gap between 1.6690 and 1.6495 \u00c5 is exactly the sort of residue that told later workers the crystal\u2019s surface spacing differed slightly from its bulk spacing \u2014 a finding, not a flaw. When a census this clean disagrees by one percent, the disagreement is information.' },
    { kind: 'callout', tone: 'historical', title: 'The accident the field needed', text: 'The Davisson-Germer flask explosion is worth keeping in the story precisely because it is honest: the decisive crystal was grown by mishap, and the experimenters spent weeks understanding what their own apparatus had done. Bench science\u2019s verdicts do not care how tidy the path was \u2014 the 65-degree peak did not care that it arrived through a broken flask.' },

    /* ---------- the chemist's stake ---------- */
    { kind: 'heading', text: 'What the Wave Honesty Buys the Chemist' },
    { kind: 'para', text: 'Everything in this chapter so far has been physics\u2019s story \u2014 the atom\u2019s lines, the electron\u2019s orbits, the beam\u2019s diffraction. The chemist\u2019s stake arrives with one realization: the chemical bond is a *wave* phenomenon. Two hydrogen atoms bind because their electrons\u2019 waves can overlap coherently, constructively, between the nuclei \u2014 a standing wave shared by two atoms is lower in energy than two separate standing waves, and that energy difference is the bond. When a later chapter builds the molecular-orbital machinery, every bonding and antibonding orbital will be a standing wave of exactly this kind, closed not around one nucleus but around the whole molecule. The wave honesty of 1924-27 is the direct ancestor of the orbital picture that organizes modern chemistry.' },
    { kind: 'para', text: 'And the wave honesty sets the scale of the atomic world once and forever. The electron\u2019s wavelength at chemically relevant energies \u2014 a few angstroms \u2014 matches bond lengths, lattice spacings, and the Bohr radius itself: the pinned 54-volt wave of 1.6690 Å spans 3.154 Bohr diameters, and a ground-state electron\u2019s wave is one Bohr circumference long by construction. Atoms are the size they are because electrons are waves with wavelengths of angstrom-scale; a world with a different $h$ would have different atoms, different bonds, different chemists. The next lesson takes the wave-particle duality itself \u2014 both ledgers at once \u2014 and reads the uncertainty that follows, closing the chapter\u2019s door onto the orbital craft of chapter 2.' },
    { kind: 'para', text: 'It is worth making the bond-scale claim concrete, because it is the paragraph this chapter has been walking toward. A carbon-carbon single bond is about 1.54 \u00c5 long; a hydrogen-hydrogen bond is 0.74 \u00c5; the closest approach of two neighbouring atoms in a metal is one to three \u00c5. The electron\u2019s wavelength at chemically gentle voltages \u2014 1.2264 \u00c5 at 100 V, 1.6690 \u00c5 at 54 V \u2014 lands square in that band, which is why electron diffraction reads molecular structure directly: the wave and the structure it interrogates are the same size, so the interference pattern carries angle-by-angle information about where the atoms sit. X-ray crystallography reads the same structures with waves of similar wavelength; the electron version’s advantage is that it bends to electric fields and can be focused \u2014 the beginning of the microscope idea, which is the beginning of this book’s own diagnostic toolbox.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'GATE CY and CSIR-NET set the de Broglie census as fast arithmetic: a voltage in, a wavelength out; or a Bragg comparison with the 1.2 percent verdict; or the standing-wave condition derived in one line. University papers add the trap this lesson pinned: the shortcut\u2019s non-relativistic range (the whole census sits below 0.02 c), and the macroscopic verdict (the ball\u2019s 6.626 × 10⁻³¹ m) as the standard \u2018why don\u2019t we see it\u2019 short-answer. The derivation question \u2014 Bohr\u2019s rule from the standing wave \u2014 is the four-line exercise every paper reserves for the section the graders read first, so it is worth owning cold: condition, substitute, reorder, recognize.' },

    { kind: 'example', title: 'A crystal\u2019s lattice planes sit 2.0 Å apart. Choose the electron voltage that puts the first-order Bragg diffraction at a 30\u00b0 reflection angle, and verify the wavelength against the shortcut.', steps: [
      'Sol. Setup: Bragg at first order reads $\\lambda = 2 d \\sin\\theta$ with $d = 2.0$ \u00c5, $\\theta = 30\u00b0$.', 
      'Now, $\\sin 30\u00b0 = 0.5$, so $\\lambda = 2 \\u00d7 2.0 \\u00d7 0.5 = 2.0$ \u00c5.',
      'Invert the shortcut: $V = (12.264/\\lambda)^2 = (12.264/2.0)^2 = 6.132^2 = 37.6$ volts.',
      'Check the census shape: 2.0 Å sits between the pinned 3.8783 Å (10 V) and 1.2264 Å (100 V), and 37.6 V sits between 10 V and 100 V \u2014 the 1/√V law\u2019s ordering confirms the arithmetic.',
      'Hence $V \\u2248 37.6$ volts delivers exactly the 2.0 Å wave the lattice asks for \u2014 the dial set by one division and one square.',
    ] },
    { kind: 'para', text: 'The two-route design is worth admiring as *experimental craft*, because it is the template every decisive quantum measurement since has copied. Route one (the Bragg side) measures the wavelength using only the crystal\u2019s known geometry \u2014 a ruler the experimenters had calibrated independently on X-rays for a decade. Route two (the de Broglie side) predicts the wavelength from the beam\u2019s voltage using only the new law and the photon\u2019s already-trusted $h$. The two routes share no arithmetic: one is geometry, the other is the postulate. When they agree within 1.2 percent, the agreement cannot be a shared systematic error, a tuned calibration, or a fortunate assumption \u2014 it can only be the law. Every reader of the 1927 paper could check both sides with pencil and paper, which is exactly why the verdict landed so fast and so hard.' },
    { kind: 'para', text: 'And so the register closes with its verdict stated at full strength. The matter wave is real (Davisson-Germer), universal (the same $h$ for the proton as for the electron), tunable (the 1/√V dial), and *useful* \u2014 within five years of the nickel experiment, electron diffraction was a routine crystallographic tool, and within thirty the electron microscope was resolving individual atomic columns in real materials. The chemist inherits all of it: the bond-length tables, the surface structures, the molecular geometries that fill this library\u2019s reference shelves were read by the wave whose existence this lesson pinned. What remains is to ask what the wave *is* when it is not being diffracted \u2014 the two-ledger question the next lesson takes up, with the uncertainty relation waiting at its close.' },
    /* ---------- quiz ---------- */
    { kind: 'quiz', items: [
      {
        q: 'An electron is accelerated through 100 V. Its de Broglie wavelength is closest to',
        options: [
          '1.2264 Å, because λ = 12.264/√100',
          '12.264 Å, because the shortcut constant is 12.264',
          '0.12264 Å, because λ = 12.264/100',
          '12.264 × 100 = 1226.4 Å',
          '1.6690 Å, because 100 V doubles the 54 V value',
        ],
        answer: 0,
        explain: 'The shortcut is λ = 12.264/√V with V = 100: √100 = 10, so λ = 1.2264 Å. The 12.264 Å value forgets the square root; dividing by V without the root is the 0.12264 error; multiplying goes nowhere; and the 1.6690 Å value belongs to 54 V.',
      },
      {
        q: 'At 54 V the Bragg side of the Davisson-Germer census gives 2 × 0.91 × sin 65° = 1.6495 Å. The de Broglie side gives',
        options: [
          '1.6495 Å exactly, because the two routes must agree by definition',
          '1.2264 Å, the standard 100-volt value',
          '3.8783 Å, because 54 V is near 10 V',
          '12.264 Å, the shortcut constant itself',
          '1.6690 Å, within 1.2 percent of the Bragg number',
        ],
        answer: 4,
        explain: 'λ = 12.264/√54 = 12.264/7.3485 = 1.6690 Å; the gap to the Bragg 1.6495 Å is 1.17 percent — the honest experimental agreement that carried the 1927 verdict. The routes are independent, not identical; the other numbers belong to other voltages or to the bare constant.',
      },
      {
        q: 'Why does a 1-g ball at 1 m/s show no diffraction, quantitatively?',
        options: [
          'Its wavelength is 6.626 × 10⁻³⁴ m, because h applies only in joules',
          'Its wavelength is 6.626 × 10⁻³¹ m — twenty-one orders below any lattice or slit that exists',
          'Large bodies have no wave nature at all',
          'Its wavelength is 6.626 × 10⁻¹⁰ m, the same as an electron\u2019s, but gravity destroys it',
          'Its momentum is too small for h/p to be defined',
        ],
        answer: 1,
        explain: 'λ = h/p = 6.62607015 × 10⁻³⁴/(10⁻³ kg × 1 m/s) = 6.626 × 10⁻³¹ m — twenty-one orders below atomic spacings, so nothing in the universe can act as a grating. The wave law applies universally (that is the honest reading); the momentum is perfectly well defined; and the exponent error confuses kg with the mass in the denominator.',
      },
      {
        q: 'The standing-wave reading of Bohr\u2019s rule states that',
        options: [
          'the electron spins n times per orbit',
          'the orbit radius must be an integer in metres',
          'the wavelength must equal the orbit radius exactly',
          '2πr = nλ must hold because a wave that does not close on itself cancels, so mvr = nħ falls out of the geometry',
          'the speed must be an integer multiple of c',
        ],
        answer: 3,
        explain: 'A circular wave must fit a whole number of wavelengths around the ring: 2πr = nλ. Insert λ = h/mv and reorder: mvr = nh/2π = nħ — Bohr\u2019s postulate becomes geometry. Spin, integer metres, λ = r, and integer speeds are all inventions the derivation never needs.',
      },
      {
        q: 'The proton\u2019s wavelength at the same kinetic energy as an electron\u2019s is smaller by',
        options: [
          'a factor 1836, the mass ratio',
          'exactly 1 — mass does not enter λ = h/p',
          'a factor √1836 ≈ 42.85, because λ ∝ 1/√m at fixed energy',
          'a factor 1836², because momentum squares the mass',
          'a factor 42.85² at all energies',
        ],
        answer: 2,
        explain: 'At fixed KE, p = √(2mE) grows as √m, so λ = h/p shrinks as 1/√m: the 100-eV proton\u2019s 2.8621 pm against the electron\u2019s 122.64 pm is the ratio √(m_e/m_p) = 1/42.85. The bare mass ratio overstates it; squaring goes the wrong way twice; and mass most definitely enters through p.',
      },
    ] },

    /* ---------- formula cards ---------- */
    { kind: 'formula', name: 'The de Broglie postulate (1924)', latex: '\\lambda = \\dfrac{h}{p} = \\dfrac{h}{m v}', note: 'one conversion table between the wave and particle ledgers; h the same quantum of action the photon ledger uses' },
    { kind: 'formula', name: 'The electron shortcut', latex: '\\lambda(\\mathrm{\\AA}) = \\dfrac{12.264}{\\sqrt{V}}', note: 'non-relativistic, from λ = h/√(2 m e V); the textbook rounding is 12.27 — valid to ~0.02 c (the whole pinned census)' },
    { kind: 'formula', name: 'The standing-wave orbit condition', latex: '2\\pi r_n = n\\lambda_n \\;\\Rightarrow\\; m v_n r_n = n\\hbar', note: 'de Broglie\u2019s derivation of Bohr\u2019s rule: whole waves only, and the integer postulate falls out as geometry' },
    { kind: 'formula', name: 'The Bragg condition', latex: 'n\\lambda = 2 d \\sin\\theta', note: 'the crystal\u2019s ruler: with d = 0.91 Å and θ = 65° it reads 1.6495 Å — the measured side of the 1927 census' },

    /* ---------- terms ---------- */
    { kind: 'terms', items: [
      { term: 'matter wave', def: 'the wave a moving body carries, with λ = h/p — de Broglie\u2019s 1924 proposal, bench-confirmed in 1927' },
      { term: 'de Broglie wavelength', def: 'h over momentum; for electrons accelerated through V volts, 12.264/√V angstroms non-relativistically' },
      { term: 'standing wave', def: 'a wave that closes on itself cleanly around a ring; only whole-wave orbits survive self-interference, which is Bohr\u2019s integer rule made geometric' },
      { term: 'node', def: 'a point of exactly zero wave amplitude; on the standing-wave orbit, the points where the wave\u2019s phase closes' },
      { term: 'Davisson-Germer experiment', def: 'the 1927 nickel-crystal scattering that found a 65° peak at 54 V; the Bragg route (1.6495 Å) and the de Broglie route (1.6690 Å) agree within 1.2%' },
      { term: 'Bragg condition', def: 'nλ = 2d sin θ, the lattice\u2019s diffraction law; the crystal acts as a ruler for any wave with angstrom-scale λ' },
      { term: 'low-energy electron diffraction (LEED)', def: 'the surface technique running electrons at tens of volts, where λ ≈ lattice spacing; the direct descendant of the Davisson-Germer bench' },
      { term: 'transmission electron microscopy (TEM)', def: 'imaging with 10⁴-volt electrons (λ ≈ 12.26 pm); resolution bought with the 1/√V law' },
      { term: 'wave-particle duality', def: 'the two-ledger honesty: every quantum object carries both a momentum-energy ledger and a wavelength-frequency ledger, converted by h' },
      { term: 'G. P. Thomson\u2019s foil rings', def: 'the 1927 concentric electron-diffraction rings from thin foils — the son\u2019s wave verdict answering the father\u2019s particle verdict, one Nobel shared' },
      { term: 'the wavelength dial', def: 'the 1/√V law read as an instrument: any electron wavelength from 3.9 Å to 12 pm is a voltage choice away, which is what turned the wave from a thesis into a tool family' },
      { term: 'two-route design', def: 'the 1927 census’s experimental template: measure the wavelength by independent geometry (Bragg) and predict it from the new law (de Broglie), then let the 1.2 percent agreement carry the verdict — shared systematic error impossible by construction' },
    ] },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the de Broglie postulate in one line and identify the constant.',
          solution: [
            'Sol. The postulate: every body with momentum $p$ carries a wavelength $\\lambda = h/p$.',
            'Now, the constant: the same $h = 6.62607015 \u00d7 10^{-34}$ J s that fixes the photon ledger.',
            'So, wave and particle ledgers are one conversion table with $h$ as the exchange rate.',
            'Hence $\\lambda = h/p$ (equivalently $p = h/\\lambda$), the one-line law of 1924.',
          ],
          answer: 'λ = h/p with h = 6.62607015 × 10⁻³⁴ J s — the same h as the photon\u2019s',
        },
        {
          q: 'Compute the electron\u2019s wavelength at 100 V using the shortcut.',
          solution: [
            'Sol. Setup: $\\lambda = 12.264/\\sqrt{V}$ Å.',
            'Now, $\\sqrt{100} = 10$.',
            'Divide: $\\lambda = 12.264/10 = 1.2264$ Å.',
            'Hence 1.2264 Å at 100 V — the pinned census value.',
          ],
          answer: '1.2264 Å',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Find the electron\u2019s wavelength at 54 V and compare with the Bragg reading 1.6495 Å.',
          solution: [
            'Sol. Setup: $\\lambda = 12.264/\\sqrt{54}$ Å.',
            'Now, $\\sqrt{54} = 7.3485$.',
            'Divide: $\\lambda = 12.264/7.3485 = 1.6690$ Å.',
            'Compare: $(1.6690 - 1.6495)/1.6690 = 0.0117$ \u2014 a 1.2 percent gap.',
            'Hence 1.6690 Å by de Broglie against 1.6495 Å by Bragg: the 1927 agreement.',
          ],
          answer: '1.6690 Å vs 1.6495 Å — agreement within 1.2%',
          figures: [{ svg: qchemCSol1(), caption: 'The 54-volt census as bars: the de Broglie division and the Bragg measurement, one division apart in the third decimal.' }],
        },
        {
          q: 'Compute the proton\u2019s wavelength at 100 eV and its ratio to the electron\u2019s.',
          solution: [
            'Sol. Setup: $\\lambda = h/\\sqrt{2 m E}$ with the proton mass $1.67262192369 \u00d7 10^{-27}$ kg.',
            'Now, the speed: $v = \\sqrt{2 \u00d7 100 \u00d7 1.602176634\u00d710^{-19}/1.67262192369\u00d710^{-27}} = 1.3841 \u00d7 10^5$ m/s.',
            'The wavelength: $\\lambda = 6.62607015\u00d710^{-34}/(1.67262192369\u00d710^{-27} \u00d7 1.3841\u00d710^5) = 2.8621$ pm.',
            'The ratio: $\\lambda_p/\\lambda_e = \\sqrt{m_e/m_p} = 1/42.85$ at equal kinetic energy.',
            'Hence 2.8621 pm \u2014 forty-two times finer than the electron\u2019s wave at the same energy.',
          ],
          answer: '2.8621 pm; ratio √(me/mp) = 1/42.85',
        },
        {
          q: 'An electron microscope runs 10 000 V. What wavelength does it work at, in picometres?',
          solution: [
            'Sol. Setup: $\\lambda = 12.264/\\sqrt{V}$ Å.',
            'Now, $\\sqrt{10000} = 100$: $\\lambda = 12.264/100 = 0.12264$ Å.',
            'Convert: $0.12264$ Å $= 12.264$ pm.',
            'Hence 12.26 pm \u2014 the resolution dial of high-voltage electron microscopy.',
          ],
          answer: '0.12264 Å = 12.26 pm',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Verify the standing-wave condition for the n = 2 Bohr orbit explicitly: show that exactly two wavelengths fit the circumference.',
          solution: [
            'Sol. Setup: $r_2 = 4a_0 = 4 \u00d7 0.529177$ Å and $v_2 = v_1/2$ with $v_1 = \\alpha c$.', 
            'Now, the circumference: $2\\pi r_2 = 8\\pi a_0 = 8\\pi \u00d7 0.529177 = 13.302$ Å.',
            'And the wavelength: $\\lambda_2 = h/(m v_2) = 2\\,h/(m v_1) = 2 \\lambda_1$ where $\\lambda_1 = 2\\pi a_0 = 3.3255$ Å.',
            'So, $\\lambda_2 = 6.651$ Å and the circumference holds $13.302/6.651 = 2.000$ wavelengths exactly.',
            'Hence the n = 2 orbit is a clean two-wave ring \u2014 the geometry and Bohr\u2019s ladder agree to the digits.',
          ],
          answer: 'circumference 13.302 Å = 2 × 6.651 Å — exactly two wavelengths',
          figures: [{ svg: qchemCSol2(), caption: 'The n = 2 ring with its two full wavelengths and the circumference arithmetic alongside.' }],
        },
        {
          q: 'A one-gram ball rolls at 1 m/s. Compute its wavelength and state what the number means for any conceivable diffraction experiment.',
          solution: [
            'Sol. Setup: $\\lambda = h/(m v)$ with $m = 10^{-3}$ kg, $v = 1$ m/s.',
            'Now, divide: $\\lambda = 6.62607015 \u00d7 10^{-34}/10^{-3} = 6.626 \u00d7 10^{-31}$ m.',
            'Compare with the scales of the world: interatomic spacings are $10^{-10}$ m \u2014 twenty-one orders larger.',
            'So, no lattice, slit or grating built of matter can resolve a $10^{-31}$-metre wave; the body\u2019s wave nature is unreachable in principle, not merely in practice.',
            'Hence $\\lambda = 6.626 \u00d7 10^{-31}$ m: the law is universal, the bench is not.',
          ],
          answer: '6.626 × 10⁻³¹ m — twenty-one orders below any grating that can exist',
          figures: [{ svg: qchemCSol3(), caption: 'The absurdity working: the ball\u2019s wavelength beside the electron\u2019s, with the honest verdict under each.' }],
        },
        {
          q: 'Quadrupling the accelerating voltage has what effect on the electron\u2019s wavelength? Verify with the pinned census.',
          solution: [
            'Sol. Setup: $\\lambda \\propto 1/\\sqrt{V}$.',
            'Now, $V \\to 4V$ gives $\\sqrt{V} \\to 2\\sqrt{V}$, so $\\lambda \\to \\lambda/2$.',
            'Verify from the census: 10 V gives 3.8783 Å; four times that voltage is 40 V, and $12.264/\\sqrt{40} = 1.9394$ Å \u2014 half of 3.8783, to the digits.',
            'So, the 1/√V law is the resolution dial: each sixteenfold voltage step buys a fourfold wavelength cut.',
            'Hence quadrupling V halves λ — verified against the pinned census.',
          ],
          answer: 'halved (λ ∝ 1/√V), verified 3.8783 → 1.9394 Å across the ×4 voltage step',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Derive Bohr\u2019s angular-momentum rule from the standing-wave condition in four lines.',
          solution: [
            'Sol. Setup: the wave on a ring must close on itself: $2\\pi r_n = n\\lambda_n$, $n$ whole.',
            'Now, insert de Broglie: $\\lambda_n = h/(m v_n)$, giving $2\\pi r_n = n\\,h/(m v_n)$.',
            'Reorder: multiply by $m v_n$ and divide by $2\\pi$ \u2014 $m v_n r_n = n\\,h/2\\pi$.',
            'Recognize: $h/2\\pi = \\hbar$, so $m v_n r_n = n\\hbar$ \u2014 Bohr\u2019s postulate, derived not declared.',
            'Hence the integer rule is the geometry of closed waves; the postulate was a theorem in waiting.',
          ],
          answer: 'm v r = nħ, derived from 2πr = nλ with λ = h/mv',
        },
        {
          q: 'The Davisson-Germer peak appears at 54 V and 65°. Predict what voltage would put the first-order peak at the same angle for a crystal with d = 1.20 Å, and comment on the energy scaling.',
          solution: [
            'Sol. Setup: Bragg at first order reads $\\lambda = 2 d \\sin 65° = 2 \u00d7 1.20 \u00d7 0.9063 = 2.1751$ Å.',
            'Now, invert the shortcut: $V = (12.264/\\lambda)^2 = (12.264/2.1751)^2 = 5.6383^2 = 31.79$ V.',
            'So, about 32 volts places the first-order peak at the same 65° geometry for the wider-spaced lattice.',
            'Check the scaling logic: λ needed is larger (wider spacing), so V must be smaller \u2014 consistent with $\\lambda \\propto 1/\\sqrt{V}$.',
            'Hence V ≈ 32 V; the census table\u2019s shape (larger λ at smaller V) is exactly what the inversion uses.',
          ],
          answer: 'V ≈ 31.8 V (λ = 2.1751 Å needed) — wider spacing, gentler voltage',
        },
        {
          q: 'Explain why the 1/√V shortcut survives the whole pinned census (10 V to 10 kV) and where it must be abandoned.',
          solution: [
            'Sol. Setup: the shortcut assumes $p = \\sqrt{2 m e V}$ \u2014 the classical kinetic relation.',
            'Now, the census\u2019s fastest electron: at 10 kV, $v = 5.9310 \u00d7 10^7$ m/s $= 0.198\\,c$.',
            'Check the relativistic budget: the correction scales as $(v/c)^2/2$; at $0.198\\,c$ it is about 2 percent \u2014 visible but small.',
            'So, below a few tens of kilovolts the drift stays under the percent level (the pinned 10 V to 1 kV rows sit at or under 0.02 c, safely classical).',
            'Hence the shortcut survives the whole pinned census and must be replaced by the relativistic relation $p = \\sqrt{(E/c)^2 - (m c)^2}$ above roughly 20-30 kV.',
          ],
          answer: 'classical throughout 10 V–10 kV (v ≤ 0.198 c); relativistic replacement above ~20-30 kV',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A chemist wants to resolve a 0.8 Å feature with electron diffraction. What accelerating voltage is needed, and what does the choice cost?',
          solution: [
            'Sol. Setup: need $\\lambda \\lesssim 0.8$ Å; invert the shortcut $V = (12.264/\\lambda)^2$.',
            'Now, at exactly 0.8 Å: $V = (12.264/0.8)^2 = 15.33^2 = 235.0$ V.',
            'So, a few hundred volts \u2014 low-energy electron diffraction territory, gentle enough for delicate surfaces.',
            'The cost: LEED\u2019s gentle electrons sample only the top few atomic layers (they scatter strongly), so the technique reads surfaces, not bulk \u2014 the wavelength choice is also a penetration choice.',
            'Hence V ≈ 235 V; the same 1/√V law that buys resolution decides how deep the probe sees.',
          ],
          answer: 'V ≈ 235 V for λ = 0.8 Å; gentle voltage means surface sensitivity',
        },
        {
          q: 'Show that the ground-state electron\u2019s wave is exactly one Bohr circumference long, and state what this means for the orbital picture.',
          solution: [
            'Sol. Setup: the ground state has $r_1 = a_0$, $v_1 = \\alpha c = 2.187691 \u00d7 10^6$ m/s.',
            'Now, the momentum: $p = m_e v_1 = 9.1093837015\u00d710^{-31} \u00d7 2.187691\u00d710^6 = 1.9929 \u00d7 10^{-24}$ kg m/s.',
            'The wavelength: $\\lambda_1 = 6.62607015\u00d710^{-34}/1.9929\u00d710^{-24} = 3.3250$ Å.',
            'The circumference: $2\\pi a_0 = 2\\pi \u00d7 0.529177 = 3.3250$ Å \u2014 identical to the digits.',
            'So, the ground-state wave closes one full wavelength around the Bohr radius; the orbital picture (chapter 2 onward) generalizes this closure from rings to three-dimensional standing waves.',
            'Hence $\\lambda_1 = 2\\pi a_0$ exactly: the atom\u2019s size is its electron\u2019s wavelength.',
          ],
          answer: 'λ₁ = 3.3250 Å = 2πa₀ exactly — the atom\u2019s size is its electron\u2019s wavelength',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Reconstruct the 1927 verdict\u2019s logic: why did the Davisson-Germer agreement settle the matter-wave question when the Balmer lines had already shown atoms are quantized?',
          solution: [
            'Sol. Setup: quantization (discrete lines, integer rules) shows atomic *energies* are special; it does not show the *electron itself* is a wave.',
            'Now, the gap: Bohr\u2019s rule could be an atomic force law\u2019s accident \u2014 nothing until 1927 tied the integers to the electron\u2019s own wave nature.',
            'The verdict\u2019s design: the Bragg side (1.6495 Å) uses the crystal\u2019s known geometry; the de Broglie side (1.6690 Å) uses only the beam\u2019s voltage and de Broglie\u2019s one-line law with the photon\u2019s h.',
            'So, the 1.2 percent agreement forces the conclusion: the same h that counts the atom\u2019s light converts the electron\u2019s momentum into a real, diffracting wavelength \u2014 the integers of the Balmer register and the standing-wave register are one phenomenon.',
            'Hence the 1927 census closed the loop the 1913 model opened: quantization is wave geometry, and the matter wave is bench-real.',
          ],
          answer: 'the independent two-sided 1.2% agreement ties the atom\u2019s integers to the electron\u2019s own wave — quantization becomes wave geometry',
        },
        {
          q: 'Design the thought experiment de Broglie\u2019s panel asked for: choose the target, the voltage, and the observable that would test λ = h/p, and show your choice lands the wave where the instrument can see it.',
          solution: [
            'Sol. Setup: the observable must be diffraction from a periodic structure; the natural grating is a crystal with d ≈ 1 Å.',
            'Now, choose λ near d: for first-order diffraction at a workable angle, take λ ≈ 1.6 Å.',
            'The voltage: invert the shortcut \u2014 $V = (12.264/1.6)^2 = 7.665^2 = 58.8$ V \u2014 tens of volts, a bench-tunable range.',
            'The observable: the scattered intensity\u2019s angular peaks, at Bragg angles $\\sin\\theta = \\lambda/2d$ \u2014 sharp maxima where a particle picture predicts none.',
            'So, the design lands the wave exactly on the lattice\u2019s scale: this is (with the accident\u2019s 54 V) the experiment history actually ran, and the peak at 65° is the answer the panel asked for.',
            'Hence: crystal target, ~50-60 V beam, angular intensity maxima \u2014 the wave caught where the instrument can see it.',
          ],
          answer: 'crystal grating (d ≈ 1 Å) + 50-60 V electrons + angular intensity peaks — the wave lands on the lattice\u2019s scale',
        },
      ] },
    ] },
  ],
}

export const lessonQchemD: Lesson = {
  id: 'qchem-the-dual-register',
  number: '1.4',
  title: 'The Dual Register',
  concepts: [
    'wave-particle duality', 'complementarity', 'photon momentum', 'double-slit interference',
    'Born rule', 'probability density', 'uncertainty principle', 'electron density',
  ],
  objectives: [
    'write both ledgers for light — E = hν = hc/λ and p = h/λ = E/c — and read either book from the other',
    'compute the 500-nm photon\u2019s full ledger (2.4797 eV; 1.3252×10⁻²⁷ kg m s⁻¹) and verify the tie E = pc',
    'explain what the double-slit buildup (Jonsson 1961, Tonomura 1989) shows about the electron\u2019s wave, and convert our stated geometry (λ = 1.2264 Å, L = 1 m, d = 1 µm) into the 0.1226 mm fringe spacing',
    'state Born\u2019s rule and complementarity as the reading rules that turn ψ into the chemist\u2019s electron-density map',
    'derive the confinement KE floor from Δx Δp ≥ ħ/2 and identify the a0 floor as exactly KE₁/4 — the honest estimate of why the atom does not collapse',
  ],
  prerequisites: ['qchem-the-wave-honesty'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    { kind: 'heading', text: 'The Two Ledgers for One Light Beam' },
    { kind: 'para', text: 'Lesson 1.3 left the electron standing on both feet: a particle book (mass, charge, a path through the nickel crystal) and a wave book (a wavelength λ = h/p, confirmed by Davisson and Germer\u2019s 1927 rings at 54 V, where λ read 1.6690 Å). Honesty has a symmetry, and it cuts both ways. If the electron — the century\u2019s model particle — carries a wave ledger, the photon — its model wave — must carry a particle ledger. Light already owned the energy book: lesson 1.1\u2019s crisis register was built on E = hν, the quantum Planck minted and Einstein put to work. What light lacked was a momentum book with a measured exchange rate. This lesson opens that book — then asks what both ledgers read when the little object sits inside an atom.' },
    { kind: 'para', text: 'The momentum book has a date and an experiment. Einstein, in 1909, had already named the situation: radiation behaves in one and the same phenomenon as if it carried wave traits and quantum traits together — and the name has stuck. But naming is not proving. The proof came in 1923, when Arthur Compton scattered X-rays off nearly free electrons and found the scattered beam shifted to longer wavelength by an amount only one bookkeeping could explain: the photon must deliver momentum p = h/λ and the collision must conserve it. Compton\u2019s shift made the momentum ledger experimental fact. (The physics shelf\u2019s planned X-ray book will run the full Compton arithmetic on its own turf; here we borrow only the verdict.) By 1924 de Broglie had handed the same exchange rate, h/λ, to matter, and 1927\u2019s Davisson-Germer rings had signed for the electron. One constant, h, keeps every book.' },
    { kind: 'para', text: 'Put the ledgers side by side and read them at one honest wavelength: 500 nm, the green heart of the visible band. The energy book: E = hc/λ, and with hc = 1239.841984 eV·nm the division gives E = 1239.841984 / 500 = 2.4797 eV. The momentum book: p = h/λ = 6.62607015×10⁻³⁴ J s / 5.00×10⁻⁷ m = 1.3252×10⁻²⁷ kg m s⁻¹. And the books agree — they must, for the photon has no rest mass to complicate the account: E = pc. Multiply: 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J, which is 2.4797 eV again. Figure 1 lays the census out and runs the tie in its footer line.' },
    { kind: 'figure', svg: qchemDFig1(), caption: 'The two-ledger table as the photon and the electron both carry it. Left to right: the energy book and the momentum book; top to bottom: the photon\u2019s row with the pinned 500-nm values, the electron\u2019s row with lesson 1.3\u2019s 100-V wavelength. The photon\u2019s books are tied by E = pc — the footer line runs the check.' },
    { kind: 'callout', tone: 'historical', title: 'One constant keeps every book', text: 'The chain runs Einstein 1909 (the two ledgers named), Compton 1923 (the photon\u2019s momentum ledger proven in X-ray scattering), de Broglie 1924 (the same h/λ handed to matter), Davisson-Germer 1927 (the electron\u2019s wave book confirmed). Four names, one exchange rate: Planck\u2019s h. Nothing was revoked later — the ledgers were never merged into one picture, only held together by rules about when each may be read, which is Bohr\u2019s complementarity of 1927 and the business of this lesson\u2019s third section.' },
    { kind: 'terms', items: [
      { term: 'wave-particle duality', def: 'every quantum object keeps two ledgers — a wave book (λ, interference, diffraction) and a particle book (energy, momentum, whole-unit landings) — with h writing both: E = hν, p = h/λ' },
      { term: 'photon momentum', def: 'the photon\u2019s momentum book, p = h/λ = E/c; proven by Compton in 1923; at 500 nm it reads 1.3252×10⁻²⁷ kg m s⁻¹' },
      { term: 'double-slit interference', def: 'quanta crossing two slits land one by one yet accumulate a fringe pattern — the wave book made visible on a screen' },
      { term: 'fringe spacing', def: 'the distance Δy between adjacent bright maxima; for slits d apart and a screen L away, Δy = λL/d — our geometry\u2019s value is 0.1226 mm' },
      { term: 'complementarity', def: 'Bohr\u2019s 1927 reading rule: the wave and particle pictures are mutually exclusive within one experimental arrangement, yet both are needed for the full account' },
      { term: 'Born rule', def: 'the 1926 law that turns the wave into predictions: the probability of finding the particle in a small region at x is |ψ(x)|² times the region\u2019s size' },
      { term: 'probability density', def: 'the squared amplitude |ψ|² as a density of likelihood — not the particle, not charge, not energy; integrate it over a region for the chance of finding the electron' },
      { term: 'electron density', def: 'the chemist\u2019s reading of |ψ|² for a bound electron: a cloud, bright where the electron is likely to be found — the map every molecular picture is drawn on' },
      { term: 'uncertainty principle', def: 'Heisenberg\u2019s 1927 budget: Δx Δp ≥ ħ/2 with ħ = 1.054571817×10⁻³⁴ J s — the position and momentum books cannot both be sharp, whatever the apparatus' },
      { term: 'confinement energy floor', def: 'the KE the budget forces on a particle squeezed into Δx: KE ≥ ħ²/(8 m (Δx)²); at Δx = a0 it reads 3.4014 eV for the electron — the honest estimate of why the atom does not collapse' },
    ] },
    { kind: 'example', title: 'The full ledger of one green photon, read both ways', steps: [
      'Sol. Split the reading: energy book first, momentum book second, then the tie.',
      'Take the energy book: E = hc/λ = 1239.841984 / 500 = 2.4797 eV, with hc pinned at 1239.841984 eV·nm.',
      'Now, the momentum book: p = h/λ = 6.62607015×10⁻³⁴ J s / 5.00×10⁻⁷ m = 1.3252×10⁻²⁷ kg m s⁻¹.',
      'Check the tie, E = pc: 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J, and 3.9729×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 2.4797 eV — the energy book\u2019s own number.',
      'Hence one wavelength, two ledgers, one answer: the photon\u2019s books cannot disagree, because h runs both.',
    ] },
    { kind: 'para', text: 'One row deserves its own paragraph: the electron\u2019s energy book carries a line the photon\u2019s does not — the rest book. Einstein\u2019s E = mc² prices the electron\u2019s mere existence at mc² = 511.0 keV (510.99895 keV on the CODATA dial). Why does this enormous figure never appear in the chemistry register — not in lesson 1.2\u2019s ladder, not in any bond energy ahead? Because the chemistry register is non-relativistic, honestly so: the energies it prices sit four orders of magnitude and more below the rest book, and the rest energy is the same additive constant in every state of the same electron — it cancels from every difference, and every chemical question is a difference. The rest book is a boundary post: while kinetic energies stay eV-small (the 100-V electron, the 13.6057 eV ground orbit), the non-relativistic books are exact to chemistry\u2019s accuracy, and 511.0 keV stays closed.' },
    { kind: 'callout', tone: 'insight', title: 'Why the chemist owns the photon\u2019s momentum too', text: 'A photochemical absorption hands the molecule the photon\u2019s whole ledger: 2.4797 eV and 1.3252×10⁻²⁷ kg m s⁻¹ arrive together, one package per quantum. The energy book runs photochemistry — bond breaking, isomerisation, the excited states ahead. The momentum book is quieter but not empty: radiation pressure, the recoil of emission and absorption, and every conservation check that keeps a photochemical account balanced. When an exam asks for the momentum of a 500-nm photon, it is asking whether you know the package has two sides.' },

    { kind: 'heading', text: 'The Double Slit Made Honest: One Electron at a Time' },
    { kind: 'para', text: 'Diffraction, lesson 1.3\u2019s evidence, shows the electron\u2019s wave book reacting to one obstacle at a time. The double slit shows its most distinctive work: interference, the pattern a wave writes when two paths are open at once and the amplitudes add — reinforcing here, cancelling there. With electrons the experiment is ferociously delicate — slits far finer than the 1 µm of ordinary optics, to suit the electron\u2019s short wavelength — and Jonsson, in 1961, first made a true two-slit interference experiment with electrons work. The deepest version came in 1989, when Tonomura\u2019s group ran the experiment with electrons passing essentially one at a time, recording each landing. The film strip at the bottom of Figure 2 is that story in schematic: a few landings look scattered; as the count grows, the stripes whisper; the full beam prints clean fringes. No electron ever lands in two places or half-lands: every landing is one whole dot, and the fringes belong to the accumulation.' },
    { kind: 'para', text: 'Give the wave book a number to stand on — our own geometry, stated so the arithmetic can be checked. Take 100-V electrons, whose wavelength lesson 1.3\u2019s shortcut prices at λ = 12.264/√V Å = 1.2264 Å. Fire them at a barrier carrying two slits separated by d = 1 µm, with a screen held L = 1 m beyond. Wave bookkeeping (the same two-path addition the photon\u2019s Young experiment made famous) puts the bright maxima a spacing Δy = λL/d apart: the wavelength stretched onto the bench by L/d. Here that reads Δy = (1.2264×10⁻¹⁰ m × 1 m) / 1×10⁻⁶ m = 1.2264×10⁻⁴ m = 0.1226 mm — a fingernail-width fringe a metre from the slits, comfortably measurable. Every number in that sentence is pinned in the register.' },
    { kind: 'figure', svg: qchemDFig2(), caption: 'The double-slit buildup with our own geometry. 100-V electrons (λ = 1.2264 Å) cross slits d = 1 µm apart; on a screen L = 1 m away the maxima land Δy = λL/d = 0.1226 mm apart. The strip below is the Jonsson-Tonomura story: a few landings look random, the full beam prints fringes.' },
    { kind: 'example', title: 'One spacing, two doublings: reading Δy = λL/d as a proportion', steps: [
      'Sol. Split: the spacing itself first, then what the formula\u2019s shape promises.',
      'Take the spacing: Δy = λL/d = (1.2264×10⁻¹⁰ m × 1 m) / (1×10⁻⁶ m) = 1.2264×10⁻⁴ m, which is 0.1226 mm.',
      'Now, the first scaling: halve the slit separation (d = 1 µm → 0.5 µm) and the denominator halves, so Δy doubles: 0.2453 mm.',
      'Now, the second scaling: double the screen distance (L = 1 m → 2 m) and the numerator doubles, so Δy doubles again.',
      'Hence the fringe census is pure proportion: the wavelength magnified by L/d — change one ratio, the spacing answers in kind.',
    ] },
    { kind: 'para', text: 'The buildup teaches the thing textbooks struggle to say. Each dot is the particle book printing one whole, localized landing — an electron arrived, all of it, somewhere. The fringes are the wave book printing the statistics: the amplitude that rode both slits added itself, and where it added to nothing, nothing ever landed. So the pattern is not a picture of any one electron; it is a law about where the next electron is likely to land — the bright bands are likely, the dark bands are never. Physics needed a precise word for that \u2018likely\u2019: a rule converting the wave, which lives spread through space, into landing odds, which live at points. Max Born stated the rule in 1926; but first Bohr\u2019s 1927 principle must be faced — it says something bracing about when each book may be opened at all.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the fringe is not the electron, smeared', text: 'A persistent misreading: \u2018the electron is a wave, so it spreads over the screen and the fringe is the smear.\u2019 No — the Tonomura record is the rebuttal: each electron arrives as one dot, never a wash. What is spread is the AMPLITUDE ψ, the wave book\u2019s entry; what is squared and read as likelihood is ψ²; what lands is the whole electron, once. The pattern lives in the statistics; an account that turns the electron itself into a smeared film has confused the map with the arrival.' },

    { kind: 'heading', text: 'Complementarity: The Reading Rule' },
    { kind: 'para', text: 'Bohr\u2019s Como lecture of 1927 gave the two ledgers their custody rules. Complementarity states that the wave picture and the particle picture are mutually exclusive within one experimental arrangement — an apparatus can be built to read one book, but not both at once — and that the full account of a quantum object needs both books, read in complementary experiments. The double slit shows the custody directly. Build the arrangement that asks \u2018which slit?\u2019 — mark the path, even gently, even in principle — and the fringes vanish: the particle book is open, the wave book closed. Leave the paths unread, and the fringes return at Δy = λL/d: the wave book is open, the path book closed. No arrangement, however clever, opens both. This is not a confession of ignorance about \u2018what really happens\u2019 at the slits; it is a law about what can be co-read.' },
    { kind: 'list', marker: 'roman', items: [
      'For example, the marked-path arrangement: any which-slit record — a detector, a scattered probe photon — entangles the landing with path information, and the dots lose the fringes: the particle book\u2019s census, dot by dot.',
      'For example, the unread arrangement: both slits open and no record of path anywhere, and the same electrons accumulate the fringes at Δy = 0.1226 mm for our geometry — the wave book\u2019s interference census.',
      'For example, the custody rule itself: the two arrangements are complementary, not contradictory — each prints a complete, self-consistent book, and the full story is the two books read across experiments, never on one page.',
    ] },
    { kind: 'para', text: 'Two guards keep complementarity honest. First, it is not mysticism: nothing in it suspends logic or lets the books contradict each other — the ledgers agree wherever they overlap (the energy of a landing, the count of landings), and experiments that swap one book for the other always find the accounts consistent. Second, it is not vagueness: the rule bites precisely where it must. An exam question asking \u2018why do fringes vanish when we detect the path?\u2019 wants one line: path information and fringes are complementary readings, and one arrangement cannot print both. What the fringes leave behind is a need — the wave book now says \u2018likely\u2019 where a particle book would say \u2018here\u2019. Converting that likelihood into numbers is the next section\u2019s law.' },
    { kind: 'callout', tone: 'insight', title: 'Complementarity is bookkeeping, not defeat', text: 'The classical instinct says one object must HAVE one complete set of properties, readable or not. Complementarity declines the instinct — and it is not a retreat: \u2018having a position\u2019 and \u2018having a wavelength\u2019 are readings made by different arrangements, like voltage and current through one component. The quantum object is the whole of what complementary experiments jointly print, and the printout is consistent. Every later idea in this book — orbitals, nodes, densities — is a wave-book page, and the chemistry it computes is measurable, which is the standing proof that the page is honest.' },

    { kind: 'heading', text: 'Born\u2019s Rule: The Wave Becomes a Density Map' },
    { kind: 'para', text: 'In 1926 Max Born supplied the missing conversion — the rule that takes the wave, an amplitude spread through space, and turns it into landing statistics. In plain prose: the wavefunction ψ assigns to each location a complex amplitude; the probability of finding the particle in a small region around x is the SQUARED amplitude, |ψ(x)|², multiplied by the region\u2019s size. Square the wave, read a density. Applied to the double slit: ψ is the two-path amplitude (which is why it interferes), and the fringe pattern is |ψ|² laid along the screen — bright bands where the squared amplitude is large, dark bands where it squares to nothing. The wave book does not say where the electron IS; it says where the electron is LIKELY TO BE FOUND, and |ψ|² is the currency of that likelihood.' },
    { kind: 'callout', tone: 'definition', title: 'Probability density, formally', text: 'A particle described by wavefunction ψ(x) is said to be found in the small interval [x, x + dx] with probability |ψ(x)|² dx. Thus |ψ|² is a probability DENSITY: not the particle, not charge, not energy, not the wave itself — the density of likelihood, with units of one over length for one-dimensional readings. Integrating |ψ|² over any region gives the probability of finding the particle there; integrating over all space must give 1 (the particle is found somewhere), which is the normalization condition every wavefunction must satisfy.' },
    { kind: 'para', text: 'Now make the chemist\u2019s substitution — the whole reason this lesson sits in a chemistry book. Replace the free-flying electron with an electron bound to a nucleus. The wavefunction ψ is then a standing pattern around the atom, and |ψ|² becomes a probability density in the three dimensions around that nucleus — a cloud, brightest where the electron is likely to be found, fading outward where it is not. That cloud IS the chemist\u2019s electron density, the object every molecular drawing and every density-based technique of later chapters reads. And the scale is right, as the chapter\u2019s own numbers check: the 54-V electron whose diffraction confirmed all of this carries λ = 1.6690 Å, and the atom\u2019s ruler is a0 = 0.5292 Å (the Bohr radius). The wave spans 3.154 × a0 — three Bohr radii and a fraction. The electron\u2019s wave book is atom-sized; density maps and diffraction patterns live at the same length because both are the same book.' },
    { kind: 'example', title: 'The electron\u2019s wave against the atom\u2019s own ruler', steps: [
      'Sol. Split: the wave\u2019s length first, then the ruler.',
      'Take the wave: the 54-V electron of lesson 1.3\u2019s register carries λ = 1.6690 Å.',
      'Now, the ruler: a0 = 0.5292 Å, the Bohr radius — the length the hydrogen atom\u2019s own ground state sets.',
      'Divide: 1.6690 / 0.5292 = 3.154 — the wave spans 3.154 × a0, three Bohr radii and a fraction.',
      'Hence the electron\u2019s wave is atom-sized, which is why an atom\u2019s electronics cannot be classical: the wave book and the atom occupy the same length.',
    ] },
    { kind: 'figure', svg: qchemDFig4(), caption: 'The orbital preview: a cut-through of the ψ² cloud as concentric probability shells — bright core, fading rings, no path anywhere. The full shell census (s, p, d shapes and nodes) is chapter 4\u2019s craft; this lesson only opens the door.' },
    { kind: 'para', text: 'A word on where this is heading, honestly flagged as a preview. The picture in Figure 4 — a bright core, concentric shells of fading density, no path anywhere — is the seed of the orbital idea that carries this book\u2019s middle chapters. What textbooks print as \u2018orbitals\u2019 is the census of such clouds: named shells, directional shapes, nodal surfaces where |ψ|² vanishes, energies that ch.2 derives and ch.4 organizes into the full periodic craft. None of that machinery is claimed here; this lesson owns only the door and its hinge — Born\u2019s rule, which converts the wave into the density, and the scale argument showing the density lives where chemistry lives. The next section prices the floor under the cloud: what confinement at atomic size costs in kinetic energy.' },

    { kind: 'heading', text: 'The Uncertainty Floor: Why the Atom Stands' },
    { kind: 'para', text: 'Heisenberg\u2019s 1927 paper stated the budget every quantum bookkeeping must respect: the position book and the momentum book cannot both be sharp. Quantitatively, if a particle\u2019s position is confined to a spread Δx and its momentum to a spread Δp, then Δx Δp ≥ ħ/2, with ħ = 1.054571817×10⁻³⁴ J s (the CODATA value; ħ is h with a 2π haircut, the constant angular-momentum bookkeeping prefers). This is not a statement about clumsy instruments or disturbed systems — it is a law of readout, the custody rule written as an inequality: an arrangement sharp enough to read the position book to Δx blurs the momentum book by at least ħ/(2Δx). Squeeze one ledger, the other swells — and the swelling has a price, which is kinetic energy.' },
    { kind: 'para', text: 'Follow the price. Confine the electron to a room of size Δx: the budget owes a momentum spread Δp ≥ ħ/(2Δx), and a momentum spread is motion, and motion is kinetic energy — KE ≥ (Δp)²/2m even at the optimistic edge where the spread is all the motion there is. Assemble the two inequalities and the confinement rent appears: KE ≥ ħ²/(8 m (Δx)²), a floor that rises as 1/(Δx)². The derivation below walks it once, then makes the identification that gives the floor its meaning: at the atomic room size Δx = a0 = 0.5292 Å, the budget owes Δp ≥ 9.9643×10⁻²⁵ kg m s⁻¹, the floor prices at 3.4014 eV — and that floor is EXACTLY one quarter of the Bohr ground orbit\u2019s kinetic energy KE₁ = 13.6057 eV = R∞hc, by clean algebra with no rounding fudge. Figure 3 draws the rent curve and its ×4 staircase; the table below collects the three pinned rooms.' },
    { kind: 'derivation', title: 'The confinement KE floor, and its exact identification with KE₁/4', statement: 'Show that confining an electron to a room Δx forces a kinetic-energy floor KE ≥ ħ²/(8 m (Δx)²), and that at Δx = a0 the floor equals exactly one quarter of the Bohr ground orbit\u2019s kinetic energy KE₁ = R∞hc.', steps: [
      { label: 'The budget', explanation: 'The uncertainty principle with the room set to Δx forces the momentum spread: $\\Delta x\\, \\Delta p \\ge \\hbar/2$ gives $\\Delta p \\ge \\hbar/(2\\Delta x)$ — half a ħ of action is the cheapest book a Δx-sharp readout can keep.' },
      { label: 'The rent', explanation: 'A momentum spread is motion; even at the optimistic edge, $KE \\ge (\\Delta p)^2/2m = \\hbar^2/(8\\,m\\,(\\Delta x)^2)$ — the floor rises as one over the room squared: halve the room, quadruple the rent.' },
      { label: 'Price it at the atomic room', explanation: 'Set Δx = a0 = 0.5292 Å. The budget: Δp ≥ ħ/(2a0) = 9.9643×10⁻²⁵ kg m s⁻¹. The rent: KE floor = (Δp)²/2m = 3.4014 eV. Both numbers are pinned in the register.' },
      { label: 'The Bohr link', explanation: 'The Bohr ground orbit carries exactly one ħ of angular momentum, $m\\,v_1\\,a_0 = \\hbar$, so its kinetic energy is $KE_1 = m v_1^2/2 = \\hbar^2/(2\\,m\\,a_0^2) = 13.6057$ eV — which is $R_\\infty hc$, the register\u2019s bare-mass ground state.' },
      { label: 'The identification', explanation: 'Compare: floor $= \\hbar^2/(8 m a_0^2)$ against $KE_1 = \\hbar^2/(2 m a_0^2)$ — same numerator, denominators 8ma₀² against 2ma₀². The ratio is $1/4$ exactly, an algebraic identity with no rounding: 4 × 3.4014 = 13.6057.' },
      { label: 'Read the status honestly', explanation: 'The floor is an ESTIMATE: the budget spends half a ħ ($\\Delta p = \\hbar/2a_0$), the orbit a full ħ ($p_1 = \\hbar/a_0$); KE runs as p², so the estimate lands (½)² = ¼ below the exact KE — one ×4 rung up sits the real ladder, and that is ch.2\u2019s craft.' },
    ], result: 'KE floor = ħ²/(8 m (Δx)²); at Δx = a0 the floor is 3.4014 eV = KE₁/4 exactly, and 4 × 3.4014 eV = 13.6057 eV = R∞hc.' },
    { kind: 'figure', svg: qchemDFig3(), caption: 'The confinement rent, on log-log axes: the KE floor rises as 1/(Δx)², every halving quadrupling the rent. The pinned point (a0, 3.4014 eV) sits exactly one ×4 rung below KE₁ = 13.6057 eV = R∞hc — the identification the derivation above makes honest.' },
    { kind: 'table', caption: 'The confinement census — three rooms, one ×4 staircase (every value hangs on the pinned a0 arithmetic)', head: ['the room Δx', 'the budget Δp ≥ ħ/(2Δx) (kg m s⁻¹)', 'the rent KE floor (eV)', 'the rung'], rows: [
      ['2a0 = 1.0584 Å', '4.9821×10⁻²⁵ (half the a0 budget)', '0.8504 (a quarter of the a0 rent)', 'the roomy atom — rent far below KE₁'],
      ['a0 = 0.5292 Å', '9.9643×10⁻²⁵', '3.4014', 'the pinned floor — exactly KE₁/4'],
      ['a0/2 = 0.2646 Å', '1.9929×10⁻²⁴ (double the a0 budget)', '13.6057 (four times the a0 rent)', 'KE₁ itself: 4 × 3.4014 = R∞hc'],
    ] },
    { kind: 'para', text: 'Read the middle row slowly; it is the atom\u2019s stability with a price tag. Classical electrostatics has no floor under an orbiting, radiating electron: the collapse spiral into the nucleus is affordable at every stage, and a classical atom dies. Quantum bookkeeping changes the market: holding the electron inside a Bohr radius costs a kinetic floor of 3.4014 eV — not an option of state but a fee of READOUT, which the electron cannot refuse. Push deeper and the fee compounds as 1/(Δx)²: halve the room to a0/2 and the rent quadruples to 13.6057 eV, the full ground-orbit kinetic energy — the collapse now costs as much as the cheapest real state, and buys nothing. That is the honest, estimate-grade answer to \u2018why does the atom not collapse\u2019: the uncertainty floor prices the collapse out of the market.' },
    { kind: 'para', text: 'Two honesty clauses close the argument. First: the estimate, not a proof. The floor argument uses the budget\u2019s edge (half a ħ) rather than the orbit\u2019s full ħ, which is why it lands exactly one ×4 rung below the true KE₁; the exact hydrogen ladder — ionization at 13.6057 eV from the bare-mass ground state, lesson 1.2\u2019s 13.6 eV refined — is a boundary-value problem that ch.2 solves properly. What the estimate buys is the right price at the right scale, from two auditable lines of algebra. Second: the register stays non-relativistic throughout. Every energy on this page — 2.4797, 3.4014, 13.6057 eV — sits more than thirty thousand times below the rest book\u2019s 511.0 keV, which stays closed as the first section argued: the floors are readout fees, not rest energies.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'The GATE CY 2026 syllabus carries wave-particle duality, the uncertainty principle and the Born interpretation in its quantum block, with computational questions in exactly this lesson\u2019s currency: photon momentum, de Broglie readings, uncertainty floors. The CSIR-NET chemical-sciences syllabus lists the same ground for physical chemistry, with |ψ|² readings and complementarity statements as one-liners. The question forms are stable: price a photon\u2019s two books; convert double-slit geometry into a fringe spacing; square a confinement room into a KE floor; identify what |ψ|² is and is not. Every number this lesson prices is pinned — and the pinned numbers are the exam\u2019s numbers.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'A beam of 500 nm light delivers, per photon,',
        options: ['2.4797 eV of energy and no momentum, because photons are massless', '2.4797 eV of energy and momentum 1.3252×10⁻²⁷ kg m s⁻¹, tied together by E = pc', 'momentum 1.3252×10⁻²⁷ kg m s⁻¹ but an intensity-dependent energy', 'an energy of 1239.841984 eV and an intensity-set momentum', '2.4797 eV of energy and a momentum with no formula, measurable only separately'],
        answer: 4,
        explain: 'Both books arrive together: E = hc/λ = 1239.841984/500 = 2.4797 eV AND p = h/λ = 1.3252×10⁻²⁷ kg m s⁻¹, tied by E = pc (1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J = 2.4797 eV). Masslessness does not void the momentum book — Compton proved it; intensity sets how many photons arrive, never what each carries; and p = h/λ is the formula, no separate measurement needed.',
      },
      {
        q: 'In our double-slit geometry (λ = 1.2264 Å, L = 1 m, d = 1 µm, fringe spacing 0.1226 mm), the slits are replaced by a pair separated by only 0.5 µm, everything else unchanged. The fringe spacing',
        options: ['halves, to 0.0613 mm, because closer slits squeeze the pattern', 'stays 0.1226 mm, because the spacing reads only the wavelength', 'doubles, to 0.2453 mm, since Δy = λL/d and d has halved', 'quadruples, because the pattern intensifies when the slits are closer', 'becomes unmeasurable, because the experiment only works at exactly 1 µm'],
        answer: 2,
        explain: 'Δy = λL/d is a pure proportion: halving the denominator d doubles the spacing — 0.1226 mm → 0.2453 mm. The wavelength is unchanged (the electrons still get 100 V), so nothing squeezes the pattern; intensity is how many electrons land, not where the bands sit; and the formula works at any slit separation the apparatus can build.',
      },
      {
        q: 'Born\u2019s rule tells you that |ψ(x)|² is',
        options: ['the probability density of finding the particle near x — square the amplitude, read a likelihood, integrate over a region for the probability', 'the probability of finding the particle exactly at point x, to infinite precision', 'the particle\u2019s charge density, since ψ is an electric wave', 'the particle\u2019s kinetic energy density at x', 'the wave ψ itself, with the square merely rescaling the plot'],
        answer: 0,
        explain: 'The Born rule reads |ψ(x)|² as a density of likelihood: the chance of finding the particle in [x, x + dx] is |ψ(x)|² dx, and integration over a region gives the probability. A point probability would be zero — that is the dx the rule carries; ψ² is not charge, not energy; and the squaring is the whole conversion from amplitude to statistics, which is why the pattern lives in ψ².',
      },
      {
        q: 'The uncertainty principle\u2019s role in the atom\u2019s stability is best stated as',
        options: ['it cancels the electron\u2019s attraction to the nucleus, leaving no force to cause collapse', 'it makes the electron\u2019s position unknowable, so collapse could not even be observed', 'it sets the electron\u2019s speed, centrifugally balancing the nucleus classically', 'it prices confinement: squeezing the electron to atomic size forces Δp ≥ ħ/(2Δx) and hence a kinetic floor the collapse cannot pay — an estimate, 3.4014 eV at Δx = a0, exactly KE₁/4', 'it proves the electron stands still in the ground state, radiating nothing'],
        answer: 3,
        explain: 'The mechanism is a price, not a force: at Δx = a0 the budget owes Δp ≥ 9.9643×10⁻²⁵ kg m s⁻¹ and hence KE ≥ 3.4014 eV, and squeezing deeper compounds the rent as 1/(Δx)² — halve the room, quadruple the fee. The collapse is unaffordable, not unforced; \u2018unknowable\u2019 is not stability; and the ground-state electron is anything but still. The floor is an estimate: the budget spends half a ħ, the orbit a full one, and (½)² = ¼ is why 4 × 3.4014 = 13.6057 eV.',
      },
      {
        q: 'Complementarity, stated honestly, is the claim that',
        options: ['the electron is sometimes exactly a wave and sometimes exactly a particle, at random', 'the wave and particle pictures are mutually exclusive within one experimental arrangement, yet both are needed for the full account — which book prints is decided by the arrangement', 'the wave and particle pictures are two approximate faces of one classical object', 'both books can be read at once if the detector is gentle enough', 'the two ledgers contradict each other, and experiment must choose one forever'],
        answer: 1,
        explain: 'Bohr\u2019s Como statement is custody, not dice: one arrangement prints one book (mark the path, the fringes die; leave the path unread, the fringes return), and the full account needs both books across complementary experiments. Random switching is invented; the classical-object reading is the instinct replaced; no arrangement, however gentle, co-reads path and fringes; and the ledgers agree wherever they overlap — never a contradiction to choose between.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the two ledgers of light, giving each book\u2019s equation and what it connects.',
          solution: [
            'Sol. Split the ledgers: the energy book and the momentum book.',
            'Take the energy book: E = hν = hc/λ, connecting a photon\u2019s energy to its frequency or wavelength.',
            'Now, the momentum book: p = h/λ = E/c, connecting the photon\u2019s momentum to its wavelength.',
            'Hence one constant h writes both books, and E = pc ties them: at 500 nm the pair reads 2.4797 eV and 1.3252×10⁻²⁷ kg m s⁻¹.',
          ],
          answer: 'E = hν = hc/λ (the energy book) and p = h/λ = E/c (the momentum book), tied by E = pc',
        },
        {
          q: 'What does Born\u2019s rule hand to the chemist? State the rule in one sentence.',
          solution: [
            'Sol. Split the rule from the chemist\u2019s reading of it.',
            'Take the rule: the probability of finding the particle in a small region at x is |ψ(x)|² times the region\u2019s size.',
            'Now, the chemist\u2019s substitution: for an electron bound to a nucleus, |ψ|² is the electron density — the cloud, brightest where the electron is likely to be found.',
            'Hence Born\u2019s rule turns a wavefunction into the density map every molecular picture of this book is drawn on.',
          ],
          answer: 'P = |ψ|² as a density of likelihood; for a bound electron, the electron-density cloud map',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the energy of a 500 nm photon in eV.',
          solution: [
            'Sol. Split: one division of the hc product.',
            'Take the constant: hc = 1239.841984 eV·nm (the register\u2019s pinned product).',
            'Now, divide: E = 1239.841984 / 500 = 2.4797 eV.',
            'Hence the green heart of the visible band carries about two and a half electronvolts per photon.',
          ],
          answer: '2.4797 eV',
        },
        {
          q: 'Compute the momentum of the same 500 nm photon, and state the value\u2019s units.',
          solution: [
            'Sol. Split: p = h/λ is one division in SI.',
            'Take the inputs: h = 6.62607015×10⁻³⁴ J s and λ = 5.00×10⁻⁷ m.',
            'Now, divide: p = 6.62607015×10⁻³⁴ / 5.00×10⁻⁷ = 1.3252×10⁻²⁷ kg m s⁻¹.',
            'Hence a massless packet still carries a full momentum book — the ledger Compton proved.',
          ],
          answer: '1.3252×10⁻²⁷ kg m s⁻¹',
        },
        {
          q: 'State the fringe-spacing scaling: what happens to Δy if the slit separation halves, and if the screen distance doubles?',
          solution: [
            'Sol. Split the two changes; Δy = λL/d answers both.',
            'Take the halved separation: d → d/2 doubles 1/d, so Δy doubles — 0.1226 mm → 0.2453 mm.',
            'Now, the doubled screen: L → 2L doubles the numerator, so Δy doubles again.',
            'Hence both changes stretch the wavelength onto the bench by the same factor.',
          ],
          answer: 'both changes double Δy: 0.1226 mm → 0.2453 mm for the halved separation; the same for doubled L',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Verify the tie E = pc for the 500-nm photon, working in joules and converting back to eV.',
          solution: [
            'Sol. Split: compute pc in joules, then convert.',
            'Take the product: pc = 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J.',
            'Now, convert: 3.9729×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 2.4797 eV — matching the energy book\u2019s direct division to the pinned digits.',
            'Hence E = pc is verified: the massless packet\u2019s two ledgers cannot disagree, since h writes both.',
          ],
          figures: [{ svg: qchemDFig5(), caption: 'The 500-nm photon\u2019s two books and the tie: E = 2.4797 eV, p = 1.3252×10⁻²⁷ kg m s⁻¹, and pc returning the energy book\u2019s value.' }],
          answer: 'pc = 3.9729×10⁻¹⁹ J = 2.4797 eV = E — the tie holds',
        },
        {
          q: 'Compute the fringe spacing for our stated geometry: 100-V electrons (λ = 1.2264 Å), slits d = 1 µm apart, screen L = 1 m away.',
          solution: [
            'Sol. Split: the wavelength is given; the spacing is one division.',
            'Take the formula: Δy = λL/d with λ = 1.2264×10⁻¹⁰ m, L = 1 m, d = 1×10⁻⁶ m.',
            'Now, compute: Δy = (1.2264×10⁻¹⁰ × 1) / 1×10⁻⁶ = 1.2264×10⁻⁴ m = 0.1226 mm.',
            'Hence λ, magnified by L/d = 10⁶, lands at fingernail width: the wave book printed on the bench.',
          ],
          figures: [{ svg: qchemDFig6(), caption: 'The geometry and its spacing: λ = 1.2264 Å magnified by L/d = 10⁶ — Δy = 0.1226 mm, with both doublings marked.' }],
          answer: 'Δy = 0.1226 mm',
        },
        {
          q: 'State the electron\u2019s rest energy, and explain in two sentences why it never appears in the non-relativistic chemistry register.',
          solution: [
            'Sol. Split the number from the boundary argument.',
            'Take the number: mc² = 511.0 keV for the electron (510.99895 keV on the CODATA dial).',
            'Now, the argument: chemistry\u2019s energies sit four-plus orders below 511.0 keV, and the rest energy is the same additive constant in every state of the same electron.',
            'Hence it cancels from every energy difference, and every chemical question is a difference: the rest book stays closed.',
          ],
          answer: '511.0 keV (510.99895 keV); additive to every state, it cancels from every difference — chemistry\u2019s books never open it',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'An electron is confined to a room of size Δx = a0 = 0.5292 Å. Compute the minimum momentum spread the uncertainty budget owes.',
          solution: [
            'Sol. Split: the budget is one division of ħ.',
            'Take the principle: Δx Δp ≥ ħ/2 with ħ = 1.054571817×10⁻³⁴ J s.',
            'Now, solve: Δp ≥ ħ/(2Δx) = 1.054571817×10⁻³⁴ / (2 × 5.292×10⁻¹¹ m) = 9.9643×10⁻²⁵ kg m s⁻¹.',
            'Hence half a ħ of action is the cheapest momentum book an a0-sharp readout can keep.',
          ],
          figures: [{ svg: qchemDFig8(), caption: 'The momentum budget across three rooms: Δp doubles on every halving of Δx — 4.9821×10⁻²⁵, 9.9643×10⁻²⁵, 1.9929×10⁻²⁴ kg m s⁻¹ at 2a0, a0 and a0/2.' }],
          answer: 'Δp ≥ 9.9643×10⁻²⁵ kg m s⁻¹',
        },
        {
          q: 'Price the kinetic-energy floor the a0 confinement budget forces: KE = (Δp)²/2m at Δp = 9.9643×10⁻²⁵ kg m s⁻¹.',
          solution: [
            'Sol. Split: square the spread, divide by twice the mass, convert to eV.',
            'Take the square: (9.9643×10⁻²⁵)² = 9.9286×10⁻⁴⁹ kg² m² s⁻².',
            'Now, divide by 2m: 9.9286×10⁻⁴⁹ / (2 × 9.1093837015×10⁻³¹ kg) = 5.4509×10⁻¹⁹ J.',
            'Now, convert: 5.4509×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 3.4014 eV.',
            'Hence holding an electron inside a Bohr radius costs 3.4014 eV of unavoidable kinetic energy — the readout fee.',
          ],
          figures: [{ svg: qchemDFig7(), caption: 'The confinement census as a staircase: the floor at Δx = a0 is 3.4014 eV, one ×4 rung below KE₁ = 13.6057 eV and one above 0.8504 eV at 2a0.' }],
          answer: 'KE floor = 3.4014 eV',
        },
        {
          q: 'Show that the a0 confinement floor is exactly one quarter of the Bohr orbit\u2019s kinetic energy KE₁, using m v₁ a0 = ħ, and evaluate 4 × (the floor).',
          solution: [
            'Sol. Split: put both energies over the same denominator.',
            'Take the orbit: m v₁ a0 = ħ gives KE₁ = m v₁²/2 = ħ²/(2 m a0²) = 13.6057 eV = R∞hc.',
            'Now, the floor: the budget at Δx = a0 gives KE floor = ħ²/(8 m a0²).',
            'Now, compare: same numerator, denominators 8ma0² against 2ma0² — the ratio is exactly 1/4, an algebraic identity.',
            'Check: 4 × 3.4014 = 13.6057 eV — one ×4 rung below the exact KE, because the budget spends half a ħ and the orbit a full one, and (½)² = ¼.',
            'Hence the identification is exact: the floor is KE₁/4.',
          ],
          figures: [{ svg: qchemDFig7(), caption: 'The identification on the staircase: 4 × 3.4014 eV = 13.6057 eV = R∞hc — the a0 floor is exactly one quarter of KE₁.' }],
          answer: 'floor = ħ²/(8ma0²) = (1/4)·ħ²/(2ma0²) = KE₁/4; 4 × 3.4014 eV = 13.6057 eV = R∞hc',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Assemble the atom\u2019s stability in one argument: state the budget, price the a0 room, price the a0/2 room, and conclude why the classical collapse is unaffordable — flagging the argument\u2019s honest status.',
          solution: [
            'Sol. Split the argument into budget, prices, and verdict.',
            'Take the budget: Δx Δp ≥ ħ/2, so a room Δx owes Δp ≥ ħ/(2Δx) and a KE floor of ħ²/(8 m (Δx)²).',
            'Now, price the atomic room: at Δx = a0 the budget is 9.9643×10⁻²⁵ kg m s⁻¹ and the rent 3.4014 eV — exactly KE₁/4.',
            'Now, price the squeeze: at Δx = a0/2 the rent quadruples to 13.6057 eV, the full Bohr ground-orbit kinetic energy — the collapse costs the cheapest real state\u2019s energy and buys nothing.',
            'Hence the classical collapse spiral is unaffordable under quantum bookkeeping: a readout fee, not a state option — an estimate one ×4 rung below the exact KE, with the exact ladder waiting in ch.2.',
          ],
          answer: 'the budget prices confinement: 3.4014 eV at a0 (exactly KE₁/4), 13.6057 eV at a0/2 — the collapse is unaffordable; an honest estimate',
        },
        {
          q: 'The Jonsson (1961) and Tonomura (1989) experiments: state what each contributed, and what the single-electron buildup teaches about the two ledgers.',
          solution: [
            'Sol. Split the two experiments and their common lesson.',
            'Take Jonsson first: in 1961 he made a true two-slit interference experiment with electrons work — slits fine enough for the electron\u2019s short wavelength, and the fringes confirmed the wave book directly.',
            'Now, Tonomura: in 1989 the experiment ran with electrons passing essentially one at a time, each landing recorded as one whole dot — and the dots accumulated into the same fringes.',
            'Now, the lesson: each landing prints the particle book, the accumulation prints the wave book at Δy = λL/d — a law about likelihoods, not a smear of any electron.',
            'Hence the buildup is complementarity made visible in time: one book prints the arrivals, the other their statistics, and Born\u2019s rule converts between them.',
          ],
          answer: 'Jonsson 1961: the first true electron double-slit fringes; Tonomura 1989: the single-electron buildup — whole dots, fringe statistics, no smear',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compton\u2019s 1923 result is the proof of the photon\u2019s momentum book. In plain prose, state what the experiment measured and why the wave book alone cannot explain it; say where the full arithmetic lives, and do not invent numbers.',
          solution: [
            'Sol. Split the measurement from the two-book verdict.',
            'Take the measurement: X-rays scattered off nearly free electrons emerge with a wavelength shift that grows with the scattering angle — scattered light is reddened by the collision itself.',
            'Now, the wave book\u2019s failure: a classical wave would redistribute energy smoothly and could not produce a sharp, angle-dependent shift tied to single collisions.',
            'Now, the particle book\u2019s success: the photon arrives with p = h/λ, hands momentum to the electron, and both books conserve — the shift follows.',
            'Hence the momentum ledger became experimental fact; the full Compton arithmetic is the physics shelf\u2019s planned X-ray book\u2019s craft, borrowed here as a verdict only.',
          ],
          answer: 'an angle-dependent wavelength shift in scattered X-rays, explainable only by photon momentum p = h/λ; the arithmetic lives in the physics shelf\u2019s planned X-ray book',
        },
        {
          q: 'The quarter-identification, from the algebra side: starting only from the orbit\u2019s link m v₁ a0 = ħ and the budget\u2019s Δp = ħ/(2a0), show why the uncertainty estimate must land exactly a factor of four below the orbit\u2019s kinetic energy — and state what this factor buys the honest estimator.',
          solution: [
            'Sol. Split: write both momenta over the atomic room, then compare the energies.',
            'Take the orbit\u2019s momentum: m v₁ a0 = ħ gives p₁ = ħ/a0 — a full ħ over the room.',
            'Now, the budget\u2019s momentum: Δp = ħ/(2a0) — half a ħ over the same room.',
            'Now, the energies: KE runs as p²/2m, so the ratio is (Δp/p₁)² = (½)² = 1/4 — the floor is exactly one quarter of KE₁: 4 × 3.4014 = 13.6057 eV = R∞hc.',
            'Hence the factor buys honesty: the estimator knows the estimate stands one ×4 rung below the exact answer, because the budget prices half the action the orbit spends.',
          ],
          answer: 'p₁ = ħ/a0 against Δp = ħ/(2a0): momenta differ by ½, energies (as p²/2m) by ¼ — the estimate is exactly KE₁/4',
        },
      ] },
    ] },

    { kind: 'formula', name: 'Photon energy ledger', latex: 'E = h\\nu = \\dfrac{hc}{\\lambda}', note: 'the crisis register\u2019s ground; at 500 nm: 2.4797 eV (hc = 1239.841984 eV·nm)' },
    { kind: 'formula', name: 'Photon momentum ledger', latex: 'p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}', note: 'Compton\u2019s 1923 proof; at 500 nm: 1.3252×10⁻²⁷ kg m s⁻¹, tied to E by E = pc' },
    { kind: 'formula', name: 'Born rule (probability density)', latex: 'P = |\\psi|^2', note: 'square the amplitude, read a density: the chance of finding the particle in a region is |ψ|² times the region\u2019s size — the chemist\u2019s electron-density map' },
    { kind: 'formula', name: 'Uncertainty principle', latex: '\\Delta x\\, \\Delta p \\ge \\dfrac{\\hbar}{2}', note: 'the readout budget, ħ = 1.054571817×10⁻³⁴ J s; sharpness in one book blurs the other' },
    { kind: 'formula', name: 'Confinement KE floor', latex: 'KE \\ge \\dfrac{\\hbar^2}{8\\,m\\,(\\Delta x)^2}', note: 'the rent: at Δx = a0 the floor is 3.4014 eV = KE₁/4 exactly; 4 × 3.4014 = 13.6057 eV = R∞hc' },
  ],
}

export const lessonQchemE: Lesson = {
  id: 'qchem-bohr-experimental-facts',
  number: '1.5',
  title: 'Experimental Facts in Favour of Bohr\u2019s Theory',
  prerequisites: ['qchem-bohrs-chemical-seed', 'qchem-the-dual-register'],
  concepts: [
    'Franck-Hertz experiment',
    'excitation potential',
    'Moseley\u2019s law',
    'characteristic X-rays',
    'Pickering series',
    'hydrogenic ion',
    'fine structure',
    'Sommerfeld correction',
  ],
  objectives: [
    'Recount the Franck-Hertz experiment and show that the 4.9-V plateau and the 253.7 nm mercury line are one energy counted two ways.',
    'Derive Moseley\u2019s screened-Bohr K-alpha law from the Bohr ladder with one unit of screening, and verify it against the pinned iron and copper census.',
    'Show the Pickering coincidences as the Z\u00b2 scaling law caught in the laboratory, with the Fowler-Evans verdict stated honestly.',
    'State Sommerfeld\u2019s fine-structure correction at the \u03b1\u00b2 scale and place the H-alpha split\u2019s 0.00874 nm scale honestly.',
    'Assemble the four probes into the chapter\u2019s closing verdict: what Bohr\u2019s arithmetic survived, and what the 1925-26 theory replaced.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'xray-kalpha-reference'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'The Court Scene' },
    { kind: 'para', text: 'A theory earns its keep in the laboratory, and Bohr\u2019s 1913 arithmetic \u2014 the ladder $E_n = -13.598287/n^2$ eV, the radii $n^2 a_0$, the whole-wavelength rings \u2014 faced four independent examinations between 1913 and 1916. This lesson is the court record. The Franck-Hertz experiment drove electrons through mercury vapor and found the atoms refusing all energies but one exact share. Moseley\u2019s X-ray census marched the elements in order and found the ladder\u2019s own constant underneath. The Pickering series from the stars, re-run in a terrestrial tube, matched He\u207a to H line for line exactly where the $Z^2$ scaling said it must. And Sommerfeld\u2019s relativistic correction explained the fine structure sitting one part in nineteen thousand under the Balmer lines\u2019 feet. Four probes, four verdicts \u2014 and every one of them in Bohr\u2019s favour at the level the instruments of the day could reach.' },
    { kind: 'para', text: 'Why does the chemist\u2019s book spend a full lesson on these four verdicts? Because they are the reason the Bohr ladder \u2014 despite being superseded in 1925-26 \u2014 still furnishes the chemist\u2019s fastest arithmetic. Ionization energies, hydrogenic spectra, X-ray edges, the excitation steps of vapors: every one of these bench quantities is priced, to this day, by the ladder this chapter derived in lesson 1.2. The four probes in this lesson are the reason that shortcut is trusted: each tested a different limb of the theory \u2014 energy quantization, the Z-scaling, the series law, the relativistic margin \u2014 and each found the limb standing. The court scene matters because its verdict has never been overturned, only deepened.' },

    /* ---------- Franck-Hertz ---------- */
    { kind: 'heading', text: 'Probe I: Franck-Hertz 1914 \u2014 Energy Quantization, Directly' },
    { kind: 'para', text: 'James Franck and Gustav Hertz (nephew of Heinrich, the radio-wave discoverer of lesson 1.1) built the most direct interrogation of energy quantization ever devised. A heated cathode emits electrons; an accelerating voltage drives them through mercury vapor; a fine grid at the voltage\u2019s peak and a collector just beyond it read how many electrons survive the crossing. If the mercury atoms can absorb any energy whatever, the collector current will fall smoothly as the voltage rises \u2014 every collision takes its bite. If instead the atoms only accept one exact quantum, the current will fall in *staircases*: nothing happens until the electrons have 4.9 electron-volts, then a sharp drop as every electron hands over one full quantum at once, then recovery, then another drop at 9.8 V, and again at 14.7 V.' },
    { kind: 'para', text: 'The bench answered with staircases. The collector current fell sharply at 4.9 V, and the successive falls repeated at intervals of exactly 4.9 volts \u2014 the first, second and third plateaus sitting at the multiples of one number. The mercury atoms, interrogated with a voltmeter, had revealed their quantum: 4.9 eV, delivered all-or-nothing, in collisions that were perfectly elastic below the threshold and perfectly quantized above it. No classical gas, no continuous-energy vapor, can produce such staircases; the staircase is the signature of a discrete internal energy ladder being climbed one rung at a time. Franck and Hertz had *directly measured* Bohr\u2019s postulate \u2014 the energy drop from one stationary state to another \u2014 without a spectrometer in the room.' },
    { kind: 'figure', svg: qchemEFig1(), caption: 'The Franck-Hertz bench: electrons climb the accelerating voltage through mercury vapor, and the collector current falls at the 4.9-volt multiples \u2014 each fall is one full quantum of mercury being bought with electron energy.' },
    { kind: 'para', text: 'And here is the probe\u2019s second gift, the one that closes the loop with the spectroscopy of lesson 1.2. If the 4.9-eV collision excites the mercury atom to a state 4.9 eV above its ground state, the atom must fall back and emit a photon of exactly that energy. The emission line to look for: $\\lambda = hc/E = 1239.841984/4.9 = 253.03$ nm. The mercury resonance line measured in the ultraviolet sits at 253.7 nm \u2014 and the photon energy of that line is $1239.841984/253.7 = 4.8870$ eV. The honest gap between the plateau\u2019s 4.9 V and the line\u2019s 4.8870 eV is 0.27 percent: real, small, and entirely attributable to the plateau\u2019s contact-potential offset (the cathode-grid work-function difference shifts the *electrical* scale against the *spectral* scale by a fraction of a volt). The collision and the emission are one quantum counted two ways \u2014 by a voltmeter and by a spectrometer \u2014 and the two instruments agree.' },
    { kind: 'example', title: 'Verify the Franck-Hertz pairing: convert the 253.7 nm resonance line to electron-volts and quantify the gap against the 4.9-V plateau.', steps: [
      'Sol. Setup: $E = hc/\\lambda$ with $hc = 1239.841984$ eV\u00b7nm.',
      'Now, the line: $E = 1239.841984/253.7 = 4.8870$ eV.',
      'Compare with the plateau: $4.9 - 4.8870 = 0.013$ eV, a relative gap of $0.0027$ \u2014 0.27 percent.',
      'The accounting: the plateau voltage carries the tube\u2019s contact potential, so the electrical 4.9 V reads slightly high; the spectral line reads the true quantum.',
      'Hence one mercury quantum, counted by voltmeter (4.9 V) and by spectrometer (4.8870 eV) \u2014 the pairing that made the excitation potential a laboratory constant.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the staircase is sharper than any spectrometer resolution', text: 'A spectrometer resolves wavelengths to a fraction of a nanometre; the Franck-Hertz staircase resolves the *quantization itself* \u2014 the all-or-nothing refusal between plateaus \u2014 because it asks the atoms a yes/no question (can you accept 3.0 eV?) rather than a shape question. Below 4.9 V the answer is no at every voltage, and the current stays flat. The bench\u2019s bluntest instrument here measures the quantum\u2019s discreteness more decisively than its finest instrument measures its size. That inversion \u2014 crude voltmeter, absolute verdict \u2014 is why the experiment is the first probe in this court scene.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'GATE CY and CSIR-NET set the Franck-Hertz census exactly two ways: given the plateau spacing, predict the emission line ($\\lambda = 1239.842/4.9$); or given the resonance line, recover the excitation potential. The contact-potential 0.27 percent gap is the honest footnote both exams reward: the plateau voltage is shifted by the cathode\u2019s work function, so the *spacing* between plateaus (4.9 V exactly) is the trustworthy number, not its absolute position.' },

    /* ---------- Moseley ---------- */
    { kind: 'heading', text: 'Probe II: Moseley 1913 \u2014 the Ladder Counts the Nucleus' },
    { kind: 'para', text: 'Henry Moseley, a twenty-six-year-old at Manchester, took the X-ray spectra of nearly every element from aluminium to gold and found the K-alpha lines \u2014 the strongest X-ray fingerprint of each element \u2014 marching in a law of devastating simplicity: the *square root* of the line\u2019s frequency grows linearly with the atomic number, not with the atomic weight. Before Moseley, the periodic table was ordered by weight with argon and potassium embarrassing the order; after Moseley, the order was the nucleus\u2019s charge $Z$, read directly off a spectral line. The periodic table had found its counting number, and the counting was done by a Bohr-style ladder.' },
    { kind: 'para', text: 'The derivation is the Bohr ladder wearing one coat of screening. An electron falling from the L shell ($n = 2$) to the K shell ($n = 1$) emits the K-alpha photon. But it does not see the bare nucleus: the *other* K electron sits between it and the nucleus, and for a K-shell electron the effective charge is $Z - 1$, not $Z$. Run the ladder arithmetic with the screened charge:' },
    { kind: 'derivation', title: 'Moseley\u2019s K-alpha law from the screened Bohr ladder', statement: 'Show that a K-alpha transition ($n = 2 \\to n = 1$) around a nucleus of screened charge $Z - 1$ gives $\\nu = (3/4)\\,c\\,R_\\infty\\,(Z-1)^2$, and evaluate the prediction for iron (Z = 26) and copper (Z = 29).', steps: [
      { label: 'The screened ladder', explanation: 'For a hydrogenic ion of effective charge $Z_{eff}$, the levels sit at $E_n = -Z_{eff}^2 \\times 13.598287/n^2$ eV, and the wavenumber law reads $1/\\lambda = Z_{eff}^2 R_\\infty (1/n_1^2 - 1/n_2^2)$.' },
      { label: 'The K-alpha transition', explanation: 'With $n_1 = 1$, $n_2 = 2$ and $Z_{eff} = Z - 1$ (the sibling K electron\u2019s screening): $\\nu = c Z_{eff}^2 R_\\infty (1 - 1/4) = (3/4)\\,c\\,R_\\infty\\,(Z-1)^2$.' },
      { label: 'Iron (Z = 26)', explanation: '$\\nu = 0.75 \\times 2.99792458 \\times 10^8 \\times 1.0973731568 \\times 10^7 \\times 625 = 1.5421 \\times 10^{18}$ Hz, i.e. $E = h\\nu = 6377.7$ eV (wavelength 194.40 pm).' },
      { label: 'Copper (Z = 29)', explanation: '$\\nu = 0.75 \\times c R_\\infty \\times 784 = 1.9344 \\times 10^{18}$ Hz, i.e. $E = 8000.1$ eV (wavelength 154.98 pm).' },
    ], result: '$\\nu = (3/4)\\,c\\,R_\\infty\\,(Z-1)^2$ \u2014 the K-alpha ladder. Iron predicts 6377.7 eV against the measured 6404 eV; copper predicts 8000.1 eV against 8047.8 eV.' },
    { kind: 'para', text: 'Now the honest comparison, line by line. Iron: the prediction sits at 6377.7 eV and the standard X-ray tables list the measured K-alpha at 6404 eV \u2014 the square-root frequency ratio is 1.0021, a 0.21 percent residue. Copper: prediction 8000.1 eV against measured 8047.8 eV, ratio 1.0030, a 0.30 percent residue. The screening is *not exactly one* \u2014 the L-shell electron also contributes, the outer electrons polarize, the relativistic shift at these energies is real \u2014 and the residues say so honestly. But the structure of the law is beyond argument: $\\sqrt{\\nu}$ marches linearly with $Z - 1$ across the whole table, the slope is $\\sqrt{3cR_\\infty/4}$ (the ladder\u2019s own constant), and the fixed-shell scaling is exact arithmetic: the square-root frequency ratio between copper and iron is $28/25$ in the screened form, and the measured ratio follows it to the residue level.' },
    { kind: 'figure', svg: qchemEFig2(), caption: 'The Moseley line. The screened-Bohr prediction passes through the two pinned K-alpha points; the residues (0.21 and 0.30 percent) are the screening\u2019s honest fine print, not the law\u2019s failure.' },
    { kind: 'table', caption: 'The Moseley K-alpha census (screened-Bohr prediction against the standard X-ray tables)', head: ['element', 'Z', 'predicted \u03bd (Hz)', 'predicted E (eV)', 'measured E (eV)', '\u221a\u03bd ratio'], rows: [
      ['iron (Fe)', '26', '1.5421 \u00d7 10\u00b9\u2078', '6377.7', '6404', '1.0021'],
      ['copper (Cu)', '29', '1.9344 \u00d7 10\u00b9\u2078', '8000.1', '8047.8', '1.0030'],
    ] },
    { kind: 'para', text: 'Moseley\u2019s probe earned its place in the court scene for a second reason beyond the physics: it closed the periodic table\u2019s open questions with numbers. The gaps at Z = 43, 61, 72 were announced by the line\u2019s absence \u2014 elements (technetium, promethium, hafnium) that had not yet been found but whose X-ray wavelengths Moseley\u2019s law had already predicted. Hafnium was found in 1923, in zirconium ores, exactly where the law said to look. And the story\u2019s ending belongs to the war: Moseley enlisted in the British army and was killed at Gallipoli in August 1915, at twenty-seven. The physicists of his generation counted the loss as the war\u2019s clearest scientific waste; the law he left behind orders every periodic table printed since.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The exam census asks the derivation (K-alpha from the screened ladder, four lines) and the two-element comparison (iron and copper, ratios 1.0021 and 1.0030). The honest footnotes that earn marks: screening is exact for the K-alpha structure to first order, the residues are real physics (L-shell screening, relativity), and the law orders by Z \u2014 not by weight \u2014 which is the periodic table\u2019s modern spine. CSIR-NET adds the heavy-element drift: the (Z\u22121) screening weakens as Z grows, so ratios drift past one percent near gold \u2014 state it if the paper asks about limits.' },

    /* ---------- Pickering ---------- */
    { kind: 'heading', text: 'Probe III: the Pickering Series \u2014 the Z\u00b2 Law in the Sky and in the Tube' },
    { kind: 'para', text: 'The third probe begins as an astronomy embarrassment. In 1896 Edward Pickering, at Harvard, found in the spectrum of the star \u03b6 Puppis a series of lines that fell *halfway between* the Balmer lines \u2014 a mysterious every-other-line echo of hydrogen in a star\u2019s atmosphere. The natural guess was a new state of hydrogen itself; the formula fit if hydrogen could carry a half-integer ladder, which Bohr\u2019s model forbids. The resolution is the $Z^2$ scaling of lesson 1.2 at its most elegant: the lines belong not to hydrogen but to singly-ionized helium, He\u207a, whose nuclear charge $Z = 2$ doubles every rung\u2019s depth. A hydrogenic ion\u2019s series law reads $1/\\lambda = Z^2 R_H (1/n_1^2 - 1/n_2^2)$, and with $Z = 2$ the He\u207a transitions $n = 6 \\to 4$, $8 \\to 4$, $10 \\to 4$ land *exactly* on the hydrogen Balmer $\\alpha$, $\\beta$, $\\gamma$ wavelengths.' },
    { kind: 'para', text: 'The arithmetic is worth watching once, in full. The He\u207a $8 \\to 4$ transition: $1/\\lambda = 4 R_H (1/16 - 1/64) = 4 R_H \\times 3/64 = 3 R_H/16$. The hydrogen Balmer $\\beta$ ($4 \\to 2$): $1/\\lambda = R_H (1/4 - 1/16) = R_H \\times 3/16$. The fractions are identical \u2014 $12/64$ and $3/16$ are the same number \u2014 so the wavelengths coincide to the digits: both sit at 486.2738 nm. The same closure holds for $6 \\to 4$ against Balmer $\\alpha$ (656.4696 nm) and $10 \\to 4$ against Balmer $\\gamma$ (434.1732 nm). Every second Pickering line is a hydrogen Balmer line wearing helium\u2019s charge.' },
    { kind: 'figure', svg: qchemEFig3(), caption: 'The coincidence strip: the He\u207a transitions 6\u21924, 8\u21924, 10\u21924 (blue) land exactly on the hydrogen Balmer \u03b1, \u03b2, \u03b3 lines (red). The Z\u00b2 scaling makes the two ladders share every other rung.' },
    { kind: 'para', text: 'But astronomy could not decide *whose* lines they were \u2014 star atmospheres mix everything, and the Bohr formula for He\u207a was new. The verdict came from a terrestrial tube. In 1912-13 Alfred Fowler fired pure helium through a discharge and found the Pickering series in the lab; William Evans at Bohr\u2019s own Copenhagen institute then ran the decisive version \u2014 helium so pure that no hydrogen could be hiding in it \u2014 and the every-other-line series appeared regardless. The lines belong to helium\u2019s ion, exactly as the $Z^2$ law demanded. Bohr\u2019s model had taken a formula written for the stars and made a laboratory prediction precise enough to survive a purity argument: the theory\u2019s scalings were not just descriptive but *prescriptive*, down to which integer transitions coincide.' },
    { kind: 'example', title: 'Show in full that the He\u207a 8\u21924 line coincides with the hydrogen Balmer-beta line, and state the wavelength both share.', steps: [
      'Sol. Setup: hydrogenic wavenumbers read $1/\\lambda = Z^2 R_H (1/n_1^2 - 1/n_2^2)$.',
      'Now, He\u207a ($Z = 2$, $8 \\to 4$): $1/\\lambda = 4 R_H (1/16 - 1/64) = 4 R_H \\times 3/64 = 3 R_H/16$.',
      'And hydrogen Balmer $\\beta$ ($4 \\to 2$): $1/\\lambda = R_H (1/4 - 1/16) = R_H \u00d7 3/16$.',
      'Compare: $12/64 = 3/16$ \u2014 the two fractions are identical, so the wavelengths coincide exactly.',
      'Hence both lines sit at $\\lambda = 486.2738$ nm: every second He\u207a line is a Balmer line, the Z\u00b2 law caught in the act.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'What the coincidence taught the model-builders', text: 'The Pickering verdict did double duty. It settled the astronomy (the lines are He\u207a, and star atmospheres are ionized places), and it stressed the model\u2019s *scaling* rather than its absolutes: any theory of the atom had to reproduce not just hydrogen\u2019s lines but the entire hydrogenic family\u2019s choreography \u2014 which lines coincide, which do not, and why. Bohr\u2019s $Z^2$ law did. Classical atom models, which had no nuclear charge to square, could not even state the question.' },

    /* ---------- Sommerfeld ---------- */
    { kind: 'heading', text: 'Probe IV: Sommerfeld 1915 \u2014 the Relativistic Margin' },
    { kind: 'para', text: 'The fourth probe is the finest-grained, and it begins with the electron\u2019s own speed. The ground-state electron moves at $v_1 = \\alpha c = 2.187691 \\times 10^6$ m/s \u2014 one part in 137 of light\u2019s speed, the fine-structure constant\u2019s whole meaning in one orbit. Relativity says a body moving at even $v/c = 1/137$ carries a kinetic bookkeeping correction of order $(v/c)^2 = \\alpha^2 = 5.3251 \\times 10^{-5}$ relative to its energy. Arnold Sommerfeld generalized the Bohr orbits to allow elliptical shapes (with the relativistic mass correction folded in) and found that the correction splits each energy level into a *ladder of sub-levels* separated by fractions of order $\\alpha^2$ of the level spacing. The Balmer lines should therefore carry a fine structure \u2014 a splitting of order $656.47$ nm $\\times \\alpha^2/4 \\approx 0.0087$ nm in the H-alpha line\u2019s wavelength \u2014 far too fine for most spectrometers of 1915, but real.' },
    { kind: 'para', text: 'The bench verdict took decades of instrument-building to read in full, and the honest summary at this chapter\u2019s depth is the *scale*, stated plainly: the fine structure rides $\\alpha^2$, the n = 2 sub-structure rides $\\alpha^2/4 = 1.33 \\times 10^{-5}$ of the level spacing, and the H-alpha split\u2019s scale is 0.00874 nm. Michelson\u2019s 1887 interferometry had already hinted at H-alpha\u2019s doublet; the 1930s instruments resolved the components; and the full Dirac theory of 1928 placed every component to the sixth decimal. Sommerfeld\u2019s 1915 arithmetic \\u2014 the first relativistic quantum calculation in history \\u2014 captured the scale exactly and the pattern almost entirely. The one part it could not explain (the 2S-2P degeneracy\u2019s exact lifting, which needs quantum electrodynamics) was a *smaller* effect still, the Lamb shift, found in 1947 at one part in a million of the line.' },
    { kind: 'figure', svg: qchemEFig4(), caption: 'The fine-structure zoom, drawn \u00d7250 exaggerated so the eye can see the 0.00874 nm scale the spectrometer must resolve. The exaggeration is named in the figure \u2014 honesty about scale is part of the verdict.' },
    { kind: 'callout', tone: 'warn', title: 'The scale law, stated honestly', text: 'The fine-structure *scale* is the pinned, examinable number: $\\alpha^2 = 5.3251 \u00d7 10^{-5}$ relative, with the $n = 2$ fraction $1.33 \u00d7 10^{-5}$ and the H-alpha wavelength split\u2019s scale 0.00874 nm. The *measured* doublet structure involves finer bookkeeping (the Dirac formula\u2019s $j$-dependence, the Lamb shift, the hyperfine floor) that this chapter names but does not census \u2014 the quantum-chemistry book\u2019s spectroscopy chapter carries that ground where it belongs.' },

    /* ---------- the verdict ---------- */
    { kind: 'heading', text: 'The Verdict: What Survived, and What Was Replaced' },
    { kind: 'para', text: 'Assemble the four probes and the court\u2019s verdict has two clauses, and both must be stated. Clause one: *Bohr\u2019s arithmetic survived everything its era could throw at it.* The Franck-Hertz staircases confirmed energy quantization directly, one 4.9-eV rung at a time. Moseley\u2019s K-alpha census confirmed the ladder\u2019s structure under nuclear charge to sub-percent residues across the periodic table. The Pickering coincidences confirmed the $Z^2$ scaling\u2019s exact choreography in the sky and in a pure-helium tube. Sommerfeld\u2019s relativistic arithmetic confirmed the fine structure\u2019s scale. Four limbs, four stands \\u2014 no theory of 1913-1916 could match that record, and no classical theory could even enter the competition.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the Franck-Hertz staircase \u2014 limb tested: energy quantization itself; verdict: confirmed at the 4.9-volt multiples, spectrally paired at a 0.27 percent honest gap;',
      '(ii) the Moseley census \u2014 limb tested: the ladder\u2019s Z-scaling under screening; verdict: confirmed, \u221a\u03bd marching with (Z \u2212 1) at 0.21-0.30 percent residues across the table;',
      '(iii) the Pickering coincidences \u2014 limb tested: the series law\u2019s exact choreography; verdict: confirmed, He\u207a 6\u21924, 8\u21924, 10\u21924 landing on Balmer \u03b1, \u03b2, \u03b3 to the digits, in the sky and in a pure-helium tube;',
      '(iv) the Sommerfeld margin \u2014 limb tested: the relativistic correction; verdict: confirmed at the \u03b1\u00b2 scale, the H-alpha split\u2019s 0.00874 nm standing as the era\u2019s finest quantum measurement.',
    ] },
    { kind: 'para', text: 'The list\u2019s shape is worth a second look: the four probes are ordered by the fineness of what they resolve, and the instrument demanded climbs with each rung \u2014 a voltmeter, then an X-ray spectrometer, then a stellar telescope and a pure-gas discharge tube, then the finest interferometry of the age. Yet the *logic* is the same at every scale: the theory\u2019s number is fixed first, the instrument is pushed until the number is reachable, and the bench answers within the honest error bars. That pattern \u2014 theory fixes, instrument confirms \u2014 is the working method every chapter of this book will follow, and it is why the pinned numbers matter more than the prose around them.' },
    { kind: 'para', text: 'Clause two, equally honest: *the orbits were replaced, but the arithmetic was kept.* By 1925-26 the model\u2019s mechanical picture \u2014 point electrons on elliptical tracks \u2014 had failed on the helium atom\u2019s spectrum, on chemical bonding, on the Zeeman effect\u2019s details, and on its own ad-hoc rules; the wave mechanics of Heisenberg and Schr\u00f6dinger replaced the orbits with orbitals and the postulates with operators (this book\u2019s chapter 2). But the *numbers* the probes had verified \\u2014 the ladder\u2019s 13.598287 eV, the radii\u2019s $n^2 a_0$, the $Z^2$ scalings, the screened K-alpha law, the $\\alpha^2$ margin \\u2014 reappeared in the new theory unchanged, because the probes had measured them correctly and any successor theory had to reproduce them. That is the deep lesson of the court scene: good bench arithmetic outlives its theory. Bohr\u2019s orbits are museum pieces; Bohr\u2019s ladder is a working tool that every chemist still uses, every day, to price the atom.' },
    { kind: 'para', text: 'And so this opening chapter closes where the book\u2019s whole method was announced: at the bench. The crisis registers (lesson 1.1) stated the demand; Bohr\u2019s seed (1.2) answered the hydrogen ladder; the wave honesty (1.3) and the dual register (1.4) rebuilt the electron as a wave and priced its two ledgers; and this lesson showed the answer surviving four independent laboratory examinations. The next chapter begins the real quantum craft \\u2014 operators, postulates, the Schr\u00f6dinger equation \\u2014 carrying forward exactly the numbers these five lessons pinned.' },
    { kind: 'para', text: 'A closing word on how the four probes divide the examinable ground between them. The Franck-Hertz pairing is the *arithmetic* probe \u2014 one division converts a voltage to a wavelength and back. The Moseley census is the *derivation* probe \u2014 four lines from the screened ladder, then a two-element comparison. The Pickering coincidences are the *structure* probe \u2014 fraction-ladder algebra that lands lines on lines. The Sommerfeld margin is the *scale* probe \u2014 one constant squared, one wavelength multiplied. Every question a paper can ask about this lesson belongs to one of those four shapes, and the pinned numbers are the same four sets in every case.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The four probes are a fixed exam rotation: the Franck-Hertz pairing (plateau spacing \u2194 resonance line, with the contact-potential footnote), the Moseley derivation and census (screened ladder, Fe/Cu ratios), the Pickering identity (which He\u207a transitions coincide with which Balmer lines), and the fine-structure scale ($\\alpha^2$, the 0.00874 nm figure). GATE CY spreads them across Section 1 and Section 3; CSIR-NET asks them as one-mark chain questions; university papers set the Moseley derivation as the full-credit question. The honest footnotes \\u2014 the 0.27 percent contact potential, the 0.21/0.30 percent screening residues, the \\u00d7250 exaggeration convention \\u2014 are what separate the full-mark scripts from the formula-only ones.' },

    /* ---------- quiz ---------- */
    { kind: 'quiz', items: [
      {
        q: 'In the Franck-Hertz experiment, the collector current falls sharply at 4.9 V and again at 9.8 V. The fall happens because',
        options: [
          'the electrons melt the mercury vapor locally, raising the tube\u2019s resistance',
          'the mercury vapor ionizes and the positive ions repel the collector current',
          'electrons hand exactly 4.9 eV to mercury atoms in inelastic collisions, arriving at the collector too slow to cross the retarding field',
          'the grid absorbs electrons in proportion to the square of the voltage',
          'the cathode\u2019s emission saturates at each 4.9-volt multiple',
        ],
        answer: 2,
        explain: 'Above 4.9 eV the electron\u2019s kinetic energy buys one full mercury quantum in an inelastic collision, and the drained electron cannot climb the small retarding hill to the collector \u2014 the current falls. Melting, ionization and saturation are classical stories the staircase\u2019s sharpness refutes; the grid has no such square law.',
      },
      {
        q: 'The mercury resonance line measured at 253.7 nm carries an energy of',
        options: [
          '4.9 eV exactly, by definition of the excitation potential',
          '1239.842 \u00d7 253.7 eV',
          '253.7/1239.842 eV',
          '4.9 \u00d7 1.602 \u00d7 10\u207b\u00b9\u2079 J read directly as electron-volts',
          '1239.842/253.7 = 4.8870 eV, the honest spectral reading',
        ],
        answer: 4,
        explain: 'E = hc/λ = 1239.841984 eV·nm / 253.7 nm = 4.8870 eV — the spectrometer\u2019s reading of the same quantum the voltmeter calls 4.9 V. The 0.27 percent gap is the tube\u2019s contact potential, not a theory failure; multiplying or inverting the constant are the standard scrambles.',
      },
      {
        q: 'Moseley\u2019s K-alpha law reads \u221a\u03bd proportional to (Z \u2212 1) because',
        options: [
          'one electron is always lost from the atom when the X-ray is emitted',
          'the sibling K-shell electron screens the nuclear charge by one unit for the transitioning electron',
          'the nucleus\u2019s charge is reduced by the L-shell electrons\u2019 total charge',
          'X-rays cannot see the full nuclear charge, so (Z \u2212 1) is an empirical fudge',
          'the K-alpha transition involves two electrons, halving the effective charge',
        ],
        answer: 1,
        explain: 'The transitioning L\u2192K electron sees the nucleus through its K-shell sibling, which screens exactly one unit to first order \u2014 the screened ladder \u03bd = (3/4)cR\u221e(Z\u22121)\u00b2 falls out of the Bohr arithmetic. The other options misassign the screening or dismiss the derivation that predicts Fe and Cu to 0.2-0.3 percent.',
      },
      {
        q: 'The He\u207a 8\u21924 line coincides exactly with hydrogen\u2019s Balmer-beta because',
        options: [
          'both ladders reduce to the same fraction: 4(3/64) = 3/16 of R\u1d3f',
          'helium\u2019s two electrons cancel half the nuclear charge, making it hydrogen-like in charge',
          'the Pickering series was measured with hydrogen-contaminated helium',
          'the Z\u00b2 scaling shifts He\u207a\u2019s ladder so every line doubles hydrogen\u2019s wavelengths',
          'coincidence \u2014 the two ladders share no arithmetic',
        ],
        answer: 0,
        explain: 'The arithmetic is the verdict: He\u207a (Z=2) gives 1/λ = 4R\u1d3f(1/16 \u2212 1/64) = 3R\u1d3f/16, hydrogen Balmer-\u03b2 gives R\u1d3f(1/4 \u2212 1/16) = 3R\u1d3f/16 \u2014 identical fractions, identical 486.2738 nm. The Fowler-Evans pure-helium tube refutes the contamination story; doubling wavelengths is the inverse of the actual coincidence.',
      },
      {
        q: 'The fine structure\u2019s honest scale is',
        options: [
          'about 1 percent of the line energy, easily seen on any spectrometer',
          'exactly zero for hydrogen\u2019s ground state, so the H-alpha line has no structure',
          'of order \u03b1 itself, one part in 137',
          'of order \u03b1\u00b2 = 5.3251 \u00d7 10\u207b\u2075 \u2014 one part in 19 000, needing the finest interferometry',
          'larger for heavy hydrogen than for hydrogen, which is why it was found first',
        ],
        answer: 3,
        explain: 'The relativistic correction rides (v/c)\u00b2 = \u03b1\u00b2 = 5.3251 \u00d7 10\u207b\u2075; the n = 2 fraction is \u03b1\u00b2/4 = 1.33 \u00d7 10\u207b\u2075, and the H-alpha split\u2019s scale is 0.00874 nm \u2014 resolvable only by the finest instruments of the era. One percent is three orders too big; \u03b1 itself is the speed fraction, not the energy correction; and the ground state\u2019s simplicity does not erase the excited states\u2019 structure.',
      },
    ] },

    /* ---------- formula cards ---------- */
    { kind: 'formula', name: 'The Franck-Hertz pairing', latex: 'E = h\\nu = \\dfrac{hc}{\\lambda} \\;\\leftrightarrow\\; e\\,V_{plateau}', note: 'one mercury quantum counted by spectrometer (4.8870 eV at 253.7 nm) and by voltmeter (4.9 V, contact-potential shifted)' },
    { kind: 'formula', name: 'Moseley\u2019s K-alpha law (screened Bohr)', latex: '\\nu = \\dfrac{3}{4}\\,c\\,R_\\infty\\,(Z-1)^2', note: 'the ladder with one unit of K-shell screening; Fe 1.5421\u00d710\u00b9\u2078 Hz (6377.7 eV) and Cu 1.9344\u00d710\u00b9\u2078 Hz (8000.1 eV) against measured 6404 / 8047.8 eV' },
    { kind: 'formula', name: 'The hydrogenic series law', latex: '\\dfrac{1}{\\lambda} = Z^2 R_H\\!\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)', note: 'the Z\u00b2 scaling behind the Pickering coincidences: He\u207a 6\u21924, 8\u21924, 10\u21924 land exactly on Balmer \u03b1, \u03b2, \u03b3' },
    { kind: 'formula', name: 'The fine-structure scale', latex: '\\dfrac{\\Delta E}{E} \\sim \\alpha^2 = 5.3251 \u00d7 10^{-5}', note: 'Sommerfeld\u2019s relativistic margin: the n = 2 fraction 1.33\u00d710\u207b\u2075, the H-alpha split\u2019s scale 0.00874 nm' },

    /* ---------- terms ---------- */
    { kind: 'terms', items: [
      { term: 'Franck-Hertz experiment', def: 'the 1914 mercury-vapor staircase: collector current falls at the 4.9-V multiples, the first direct laboratory proof of quantized atomic energy' },
      { term: 'excitation potential', def: 'the voltage whose electron energy buys one atomic quantum \u2014 4.9 V for mercury\u2019s first excited state, plateau-spaced exactly on the multiples' },
      { term: 'contact potential', def: 'the cathode-grid work-function offset that shifts the electrical scale against the spectral one; the honest 0.27 percent in the 4.9-V versus 4.8870-eV pairing' },
      { term: 'K-alpha line', def: 'the X-ray emitted when an L-shell electron (n = 2) falls into a K-shell hole (n = 1); each element\u2019s strongest X-ray fingerprint' },
      { term: 'Moseley\u2019s law', def: '\u221a\u03bd = a(Z \u2212 1) for K-alpha lines: the periodic table ordered by nuclear charge, read off spectral lines' },
      { term: 'screening', def: 'the reduction of the nucleus\u2019s effective charge by intervening electrons \u2014 one unit for the K-alpha ladder, with honest residues as the outer electrons contribute' },
      { term: 'Pickering series', def: 'the every-other-line echo of Balmer found in stars in 1896, resolved by Bohr\u2019s Z\u00b2 law as He\u207a transitions 6\u21924, 8\u21924, 10\u21924' },
      { term: 'hydrogenic ion', def: 'any one-electron ion \u2014 H, He\u207a, Li\u00b2\u207a \u2014 whose ladder is the Bohr ladder scaled by Z\u00b2' },
      { term: 'fine structure', def: 'the splitting of spectral lines at the \u03b1\u00b2 relative scale, first priced by Sommerfeld\u2019s 1915 relativistic ellipses' },
      { term: 'fine-structure constant (\u03b1)', def: '7.2973525693 \u00d7 10\u207b\u00b3 \u2014 the electron\u2019s orbital speed as a fraction of c, and the fine structure\u2019s square ruler' },
      { term: 'the Fowler-Evans tube', def: 'the pure-helium discharge that reproduced the Pickering series on the bench in 1912-13, settling the lines\u2019 identity as He\u207a beyond contamination doubt' },
      { term: 'technetium\u2019s empty slot', def: 'the Z = 43 gap Moseley\u2019s law announced by absence \u2014 the periodic table\u2019s first prediction made by a spectral line\u2019s missing wavelength' },
    ] },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'What does the Franck-Hertz staircase demonstrate, in one sentence?',
          solution: [
            'Sol. The staircase shows that mercury atoms accept energy only in one exact share (4.9 eV).',
            'Now, read the shape: below 4.9 V the collisions are elastic and the current falls nowhere; at the multiples the current drops sharply.',
            'So, the atom\u2019s internal energy is quantized \u2014 the direct bench proof of Bohr\u2019s stationary states.',
            'Hence: energy quantization, demonstrated by a voltmeter.',
          ],
          answer: 'mercury accepts energy only in 4.9-eV shares \u2014 quantization, directly measured',
        },
        {
          q: 'State Moseley\u2019s law and identify what the (Z \u2212 1) counts.',
          solution: [
            'Sol. The law: $\\sqrt{\\nu} = a\\,(Z - 1)$ for K-alpha lines, with $a = \\sqrt{3cR_\\infty/4}$.',
            'Now, the subtraction: the sibling K-shell electron screens the nucleus by one unit for the transitioning electron.',
            'So, (Z \u2212 1) is the *effective* nuclear charge driving the K-alpha transition.',
            'Hence Moseley\u2019s law is the Bohr ladder with one unit of screening.',
          ],
          answer: '\u221a\u03bd = a(Z \u2212 1): the K-alpha ladder run on the screened nuclear charge',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Convert the 253.7 nm mercury resonance line to electron-volts and quantify its gap against the 4.9-V plateau.',
          solution: [
            'Sol. Setup: $E = hc/\\lambda = 1239.841984/\\lambda$ eV.',
            'Now, divide: $E = 1239.841984/253.7 = 4.8870$ eV.',
            'The gap: $4.9 - 4.8870 = 0.013$ eV, relative $0.0027$ \u2014 0.27 percent.',
            'So, the plateau\u2019s contact potential accounts for the shift; the spacing 4.9 V between plateaus is the trustworthy number.',
            'Hence 4.8870 eV, paired with 4.9 V at a 0.27 percent honest gap.',
          ],
          answer: '4.8870 eV; the gap to 4.9 V is 0.27 percent (contact potential)',
          figures: [{ svg: qchemESol1(), caption: 'The pairing as bars: one mercury quantum counted by spectrometer and by voltmeter, one honest gap between them.' }],
        },
        {
          q: 'Compute the screened-Bohr prediction for copper\u2019s K-alpha energy and compare with the measured 8047.8 eV.',
          solution: [
            'Sol. Setup: $\\nu = (3/4)\\,c\\,R_\\infty\\,(Z-1)^2$ with $c R_\\infty = 3.28984 \u00d7 10^{15}$ Hz.',
            'Now, copper: $Z - 1 = 28$, so $(Z-1)^2 = 784$.',
            'Multiply: $\\nu = 0.75 \u00d7 3.28984\u00d710^{15} \u00d7 784 = 1.9344 \u00d7 10^{18}$ Hz.',
            'The energy: $E = h\\nu = 8000.1$ eV.',
            'Compare: $\\sqrt{\\nu}_{meas}/\\sqrt{\\nu}_{pred} = 1.0030$ \u2014 a 0.30 percent residue.',
            'Hence 8000.1 eV predicted against 8047.8 eV measured \u2014 the law holds, the residue is honest physics.',
          ],
          answer: '8000.1 eV predicted; measured 8047.8 eV; \u221a\u03bd ratio 1.0030',
        },
        {
          q: 'Which hydrogen Balmer line does the He\u207a 6\u21924 transition coincide with, and why?',
          solution: [
            'Sol. Setup: the hydrogenic law $1/\\lambda = Z^2 R_H (1/n_1^2 - 1/n_2^2)$.',
            'Now, He\u207a $6 \\to 4$: $1/\\lambda = 4 R_H (1/16 - 1/36) = 4 R_H \u00d7 20/576 = 5 R_H/36$.',
            'And hydrogen Balmer $\\alpha$ ($3 \\to 2$): $1/\\lambda = R_H (1/4 - 1/9) = R_H \u00d7 5/36$.',
            'Compare: the fractions are identical, so both sit at 656.4696 nm.',
            'Hence the He\u207a $6 \\to 4$ line IS Balmer-$\\alpha$ \u2014 the Z\u00b2 law\u2019s choreography.',
          ],
          answer: 'Balmer-alpha (656.4696 nm); the fractions 20/576 and 5/36 are identical',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Derive the K-alpha screened-Bohr law in four lines from the ladder.',
          solution: [
            'Sol. Setup: the hydrogenic wavenumber law with effective charge $Z_{eff}$: $1/\\lambda = Z_{eff}^2 R_\\infty (1/n_1^2 - 1/n_2^2)$.',
            'Now, the K-alpha transition: $n_1 = 1$, $n_2 = 2$, and $Z_{eff} = Z - 1$ (the sibling K electron\u2019s screening).',
            'Multiply: $\\nu = c (Z-1)^2 R_\\infty (1 - 1/4) = (3/4)\\,c\\,R_\\infty\\,(Z-1)^2$.',
            'Recognize: the slope $\\sqrt{3cR_\\infty/4}$ is the ladder\u2019s own constant \u2014 Moseley\u2019s line is the Bohr ladder\u2019s shadow.',
            'Hence $\\nu = (3/4)\\,c\\,R_\\infty\\,(Z-1)^2$, the derivation Moseley\u2019s census verified.',
          ],
          answer: '\u03bd = (3/4) c R\u221e (Z \u2212 1)\u00b2, from the screened ladder with n\u2082 = 2 \u2192 n\u2081 = 1',
        },
        {
          q: 'The Franck-Hertz plateaus sit at 4.9, 9.8 and 14.7 V. Explain why the *spacing* (not the absolute position) is the trustworthy quantum, and what shifts the absolute position.',
          solution: [
            'Sol. Setup: the electron\u2019s kinetic energy at the grid is $e(V - V_{contact})$ after the contact-potential toll.',
            'Now, the toll: the cathode and grid work functions differ, so the *electrical* scale is shifted by a fixed offset against the *energy* scale.',
            'The spacing: successive plateaus differ by $e \\Delta V$ with the offset cancelling \u2014 $9.8 - 4.9 = 4.9$ V is toll-free.',
            'So, the spacing reads the quantum honestly (4.9 eV); the absolute position reads it plus one contact potential (the 0.27 percent against the 253.7 nm line).',
            'Hence: spacing = quantum, position = quantum + toll \u2014 the exam\u2019s favorite honest footnote.',
          ],
          answer: 'the 4.9-V spacing is toll-free; the absolute position carries the contact potential',
        },
        {
          q: 'Sommerfeld\u2019s correction rides \u03b1\u00b2. Verify the H-alpha split scale 0.00874 nm from the pinned constants.',
          solution: [
            'Sol. Setup: the split scale is $\\lambda \\times \\alpha^2/4$ with $\\lambda = 656.4696$ nm.',
            'Now, $\\alpha^2 = (7.2973525693 \u00d7 10^{-3})^2 = 5.3251 \u00d7 10^{-5}$.',
            'Divide by 4: $\\alpha^2/4 = 1.33128 \u00d7 10^{-5}$.',
            'Multiply: $656.4696 \u00d7 1.33128 \u00d7 10^{-5} = 0.00874$ nm.',
            'Hence the 0.00874 nm scale \u2014 one part in 19 000 of the line, resolvable only by the finest interferometry.',
          ],
          answer: '656.4696 nm \u00d7 \u03b1\u00b2/4 = 0.00874 nm \u2014 the split\u2019s scale, verified',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Show that the He\u207a 10\u21924 transition coincides with hydrogen Balmer-gamma, and state the shared wavelength.',
          solution: [
            'Sol. Setup: He\u207a ($Z = 2$, $10 \\to 4$): $1/\\lambda = 4 R_H (1/16 - 1/100) = 4 R_H \u00d7 84/1600$.',
            'Now, simplify: $4 \u00d7 84/1600 = 336/1600 = 21/100$ \u2014 so $1/\\lambda = 21 R_H/100$.',
            'And hydrogen Balmer $\\gamma$ ($5 \\to 2$): $1/\\lambda = R_H (1/4 - 1/25) = R_H \u00d7 21/100$.',
            'Compare: $336/1600 = 21/100$ \u2014 identical fractions, identical wavelengths.',
            'Hence both sit at 434.1732 nm: the third Pickering coincidence, verified to the digits.',
          ],
          answer: 'Balmer-gamma (434.1732 nm); 4(1/16 \u2212 1/100) = 21/100 = (1/4 \u2212 1/25)',
          figures: [{ svg: qchemESol3(), caption: 'The identity working for the 8\u21924 member of the family \u2014 the same fraction-ladder closure the 10\u21924 check follows.' }],
        },
        {
          q: 'Iron\u2019s measured K-alpha is 6404 eV. Recover the effective nuclear charge it implies, and compare with the screened prediction Z \u2212 1 = 25.',
          solution: [
            'Sol. Setup: invert the law \u2014 $Z_{eff}^2 = \\nu/(0.75\\, c R_\\infty)$ with $\\nu = E/h$.',
            'Now, the measured frequency: $\\nu = 6404 \u00d7 1.602176634\u00d710^{-19}/6.62607015\u00d710^{-34} = 1.5485 \u00d7 10^{18}$ Hz.',
            'Divide: $Z_{eff}^2 = 1.5485\u00d710^{18}/2.46738\u00d710^{15} = 627.5$, so $Z_{eff} = 25.05$.',
            'Compare: the screened prediction is 25.00 \u2014 the measured charge is 25.05, a 0.2 percent excess.',
            'Hence the screening is 25.95, not 25.00: the L-shell\u2019s honest contribution, exactly the residue Moseley\u2019s residues encode.',
          ],
          answer: 'Z_eff = 25.05 vs the screened 25.00 \u2014 the L-shell\u2019s 0.2 percent contribution',
          figures: [{ svg: qchemESol2(), caption: 'The iron working: the screened prediction against the spectrometer\u2019s reading, with the residue named.' }],
        },
        {
          q: 'Why did the Fowler-Evans pure-helium tube settle the Pickering identity when the astronomical spectra could not?',
          solution: [
            'Sol. Setup: star atmospheres mix species, so a coincidental hydrogen line could always be suspected.',
            'Now, the tube: pure helium discharge means no hydrogen is present at all \u2014 any Balmer-position line that appears cannot be hydrogen\u2019s own.',
            'The result: the every-other-line series appeared in pure He\u207a regardless of purity arguments.',
            'So, the terrestrial control converts an astronomical identification into a laboratory necessity: the lines follow helium\u2019s charge, not hydrogen\u2019s presence.',
            'Hence the tube settled what the sky could only suggest \u2014 the Z\u00b2 law\u2019s choreography, pinned on Earth.',
          ],
          answer: 'a pure-helium tube removes the hydrogen suspect: the lines must be He\u207a\u2019s, and they are',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Moseley\u2019s law predicted empty slots at Z = 43, 61 and 72. Explain how an *absence* of a line can carry a prediction, and name the elements that filled the slots.',
          solution: [
            'Sol. Setup: the law fixes each element\u2019s K-alpha wavelength as $\\lambda = 4/[3 R_\\infty (Z-1)^2]$ in the screened form.',
            'Now, the census: when the mined elements\u2019 X-ray spectra were tabulated, wavelengths existed for every Z except 43, 61 and 72.',
            'The absence: no mineral produced a line at those predicted wavelengths \u2014 the slots are empty in nature\u2019s cupboard, not in the law.',
            'So, the law predicted the missing elements\u2019 *wavelengths before their discovery* \u2014 a falsifiable forecast any future find must match.',
            'Hence technetium (43), promethium (61) and hafnium (72) filled the slots \u2014 hafnium found in 1923 in zirconium ores, exactly on the predicted line.',
          ],
          answer: 'the law fixed the missing Z\u2019s wavelengths in advance; Tc, Pm and Hf filled the slots on schedule',
        },
        {
          q: 'Assemble the four probes into a table of verdicts: which limb of the Bohr theory did each test, and what did each find?',
          solution: [
            'Sol. Setup: the theory\u2019s four testable limbs are energy quantization, the Z-scaling, the series law, and the relativistic margin.',
            'Now, probe one: Franck-Hertz tested quantization \u2014 the 4.9-V staircases, verdict confirmed (with the contact-potential footnote).',
            'Probe two: Moseley tested the Z-scaling \u2014 the screened K-alpha line, verdict confirmed to 0.2-0.3 percent residues.',
            'Probe three: Pickering tested the series law\u2019s choreography \u2014 the exact coincidences, verdict confirmed in the sky and the tube.',
            'Probe four: Sommerfeld tested the relativistic margin \u2014 the \u03b1\u00b2 fine-structure scale, verdict confirmed as the scale law.',
            'Hence four limbs, four stands: the arithmetic survived, the orbits did not.',
          ],
          answer: 'quantization / Z-scaling / series law / relativistic margin \u2014 confirmed, confirmed, confirmed, confirmed',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A skeptic claims the Franck-Hertz staircase could be a surface or electrode artifact. Design the control measurements that refute the claim, and state which pinned numbers do the refuting.',
          solution: [
            'Sol. Setup: an electrode artifact would track the tube\u2019s geometry and materials; a genuine atomic quantum would track the vapor.',
            'Now, control one: change the gas. Other vapors show staircases at *their own* plateau spacings \u2014 an electrode artifact would stay at 4.9 V regardless of what vapor fills the tube.',
            'Control two: change the electrode spacing and materials \u2014 the plateau *voltage* stays 4.9 V while contact-potential shifts move the absolute position exactly as the toll model predicts.',
            'Control three: the spectroscopic pairing \u2014 the 253.7 nm line at 4.8870 eV agrees with the spacing to 0.27 percent; no electrode story explains a spectral line.',
            'So, the pinned refutation: the 4.9-V spacing is gas-specific, geometry-independent, and spectrally paired.',
            'Hence the staircase is the mercury atom\u2019s own quantum \u2014 the controls close every artifact exit.',
          ],
          answer: 'gas-swap (plateau follows the vapor), geometry-swap (spacing invariant), and the 253.7 nm spectral pairing refute the artifact claim',
        },
        {
          q: 'The verdict\u2019s second clause says the orbits were replaced but the arithmetic was kept. Argue from the four probes why any 1925-26 successor theory *had* to reproduce the pinned numbers, and what this predicts about theory change in general.',
          solution: [
            'Sol. Setup: the probes measured bench quantities \u2014 staircases, line wavelengths, coincidences \u2014 not theory-internal objects.',
            'Now, the constraint: any successor theory must reproduce the measured 4.9 eV, the 656.47 nm ladder, the He\u207a coincidences, the screened K-alpha law and the \u03b1\u00b2 margin, because those are the bench\u2019s own numbers.',
            'The record: Bohr\u2019s orbits produced those numbers correctly; wave mechanics had to produce them too \u2014 and does, from the operator postulates (chapter 2), with no orbits at all.',
            'So, theory change replaces the *furniture* (orbits, ellipses, ad-hoc rules) while preserving the *verdicts* (the numbers the bench pinned).',
            'The prediction: future theory change in chemistry will behave the same \u2014 deeper machinery, identical bench arithmetic. That is why this book teaches the ladder as a working tool and the orbits as history.',
            'Hence the probes\u2019 legacy: they converted a model\u2019s numbers into bench facts that outlived the model.',
          ],
          answer: 'the probes made the ladder\u2019s numbers bench facts \u2014 any successor must reproduce them; theory change swaps furniture, keeps verdicts',
        },
      ] },
    ] },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'origins-chemical',
  title: 'The Chemical Origins of Quantum',
  summary:
    'The chemical origins of the quantum in five lessons: the four bench crisis registers (the photoelectron’s ledger E = hν = φ + KE, thresholds 579.37/288.34/195.25 nm; the Einstein solid’s 30.41%-and-92.07% census against the 3R ceiling; Balmer’s 1885 arithmetic at 656.2852/486.2737/434.1719 nm; the blackbody recalled to the physics shelf’s written owner); Bohr’s chemical seed (the ladder Eₙ = −13.598287/n² eV, radii n²a₀, the series census from Lyman 121.568 nm to Pfund 7459.88 nm, the He⁺/Li²⁺ Z² rungs at 54.3931/122.3846 eV, the Pickering coincidences); the wave honesty (λ = 12.264/√V Å, the Davisson-Germer two-sided census 1.6495 vs 1.6690 Å within 1.2%, the standing-wave rings); the dual register (the photon’s 1.3252×10⁻²⁷ kg·m/s momentum at 500 nm, the confinement floor 3.4014 eV = KE₁/4, Born’s ψ²); and the court scene — Franck-Hertz’s 4.9-V staircases paired with the 253.7 nm line at 4.8870 eV, Moseley’s screened-Bohr K-alpha law (Fe 6377.7 vs 6404 eV, ratio 1.0021), Sommerfeld’s α² = 5.3251×10⁻⁵ fine-structure margin. Official ground this fire: the GATE CY 2026 quantum register, CSIR-NET chemical sciences, and the NIST CODATA 2018 constants (all logged in SOURCE_LOG.md).',
  status: 'complete',
  lessons: [lessonQchemA, lessonQchemB, lessonQchemC, lessonQchemD, lessonQchemE],
  plannedLessons: [],
}
