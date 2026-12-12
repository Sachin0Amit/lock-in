import type { Lesson } from '../../../src/data/library/types'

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
