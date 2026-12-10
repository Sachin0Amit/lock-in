import type { Lesson } from '../../../src/data/library/types'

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
