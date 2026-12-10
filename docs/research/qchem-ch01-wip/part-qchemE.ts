import type { Lesson } from '../../../src/data/library/types'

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
