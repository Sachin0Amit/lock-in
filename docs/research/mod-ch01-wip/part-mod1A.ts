import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat A — lesson 1.1 'The Classical Failure'
 * Modern Physics ch.1 'The Quantum Crisis' (the book's FIRST written
 * chapter; EXAM-GAP LANE RUN 8, the ALL-SUBJECTS rotation slot 9:
 * physics/modern-physics — rotation slot 8 (cs/DBMS ch.1) was SKIPPED on
 * the STATE-time collision check: the cs lane closed DBMS ch.1 in CS RUN 43
 * and points at DBMS ch.2; the slot rejoins next cycle. Authored
 * orchestrator-solo after the gateway's empty-response wall killed the
 * 4-seat launch (the run-5/6/7 precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/mod-ch01-wip/pin_check_mod1.py (143/143 GREEN, run before
 * any prose). Official ground this fire: the IPhO official syllabus
 * (ipho-new.org) and AP Physics 2 (College Board, added researched this
 * fire) — the NEW-DISCIPLINE flagship verification; plus the 2019-SI exact
 * constants (h, k, c, e) and the CODATA derived set. STUDY-NEVER-REPRODUCE:
 * every figure, Illustration, quiz item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c1A = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict / the classical path
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  panel2: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* mod1A SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const mod1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1A(x)}" y="${r1A(y)}" font-family="${f1A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1A.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod1ADot = (x: number, y: number, color = c1A.ink, r = 3.5): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const mod1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c1A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod1ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1A(x2)},${r1A(y2)} ${r1A(bx + px * 4.5)},${r1A(by + py * 4.5)} ${r1A(bx - px * 4.5)},${r1A(by - py * 4.5)}" fill="${color}"/>`
}

const mod1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned physics for seat A's curves (mirrors pin_check_mod1.py) */
const h1A = 6.62607015e-34 // J s, exact
const k1A = 1.380649e-23 // J/K, exact
const c1Aspeed = 299792458 // m/s, exact
const c2A = 1.438776877e-2 // hc/k, m K

/* wavelength-form Planck function (data for the drawn curves) */
const mod1APlanck = (lam: number, T: number): number => {
  const x = c2A / (lam * T)
  if (x > 200) return 0
  return 8 * Math.PI * h1A * c1Aspeed / Math.pow(lam, 5) / (Math.exp(x) - 1)
}
/* Rayleigh-Jeans wavelength form */
const mod1ARJ = (lam: number, T: number): number => 8 * Math.PI * k1A * T / Math.pow(lam, 4)

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the cavity radiator: the hole is the blackbody */
const mod1AFig1 = (): string => {
  const p: string[] = []
  // the cavity body
  p.push(mod1ARect(90, 60, 380, 150, c1A.panel, c1A.ink, 2.4))
  p.push(mod1ATxt(280, 40, 'A CAVITY RADIATOR', 13.5, c1A.tealInk, 'middle', '700'))
  // the hollow interior (white region with trapped rays)
  p.push(mod1ARect(130, 92, 300, 86, c1A.paper, 'none', 0))
  // zig-zag trapped rays
  p.push(mod1ALine(150, 168, 200, 108, c1A.amber, 2))
  p.push(mod1ALine(200, 108, 258, 160, c1A.amber, 2))
  p.push(mod1ALine(258, 160, 316, 104, c1A.amber, 2))
  p.push(mod1ALine(316, 104, 372, 158, c1A.amber, 2))
  p.push(mod1ALine(372, 158, 408, 112, c1A.amber, 2))
  // wall absorption ticks
  p.push(mod1ADot(200, 108, c1A.red, 4))
  p.push(mod1ADot(258, 160, c1A.red, 4))
  p.push(mod1ADot(316, 104, c1A.red, 4))
  p.push(mod1ADot(372, 158, c1A.red, 4))
  p.push(mod1ATxt(280, 196, 'each wall hit: absorbed, re-emitted, absorbed again', 11, c1A.mid))
  // the small hole
  p.push(mod1ARect(60, 120, 30, 16, c1A.paper, c1A.ink, 2.2))
  p.push(mod1ALine(90, 120, 90, 136, c1A.ink, 2.6))
  // incoming ray through the hole
  p.push(mod1AArrow(8, 128, 66, 128, c1A.orange, 2.6))
  p.push(mod1ATxt(24, 112, 'in', 11, c1A.orange))
  p.push(mod1ATxt(20, 156, 'the hole: a photon trap', 11.5, c1A.orange, 'start'))
  // labels
  p.push(mod1ATxt(486, 100, 'walls at temperature T', 11.5, c1A.tealInk, 'start'))
  p.push(mod1ALine(470, 96, 452, 96, c1A.teal, 1.6))
  p.push(mod1ATxt(486, 124, 'radiation trapped, then', 11.5, c1A.mid, 'start'))
  p.push(mod1ATxt(486, 140, 'thermalised: the hole', 11.5, c1A.mid, 'start'))
  p.push(mod1ATxt(486, 156, 'leaks the universal spectrum', 11.5, c1A.mid, 'start'))
  return mod1ASvg(700, 216, 'A cavity radiator: the small hole behaves as a near-perfect blackbody', p)
}

/* Fig 2 — the mode-density parabola with the two pinned census points */
const mod1AFig2 = (): string => {
  const p: string[] = []
  const W = 700, H = 260, x0 = 70, y0 = 208, Wp = 560, Hp = 168
  const nuMax = 8e14
  const gMax = 8 * Math.PI * nuMax * nuMax / Math.pow(c1Aspeed, 3) // ~5.97e5
  const gx = (nu: number): number => x0 + (nu / nuMax) * Wp
  const gy = (g: number): number => y0 - (g / gMax) * Hp
  // axes
  p.push(mod1AArrow(x0, y0, x0 + Wp + 24, y0, c1A.ink, 2.2))
  p.push(mod1AArrow(x0, y0, x0, y0 - Hp - 20, c1A.ink, 2.2))
  p.push(mod1ATxt(x0, y0 + 40, 'frequency (Hz)', 11.5, c1A.ink, 'start'))
  p.push(mod1ATxt(x0 - 12, y0 - Hp - 8, 'g(ν)', 12, c1A.ink, 'end'))
  // the parabola
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const nu = (i / 60) * nuMax
    const g = 8 * Math.PI * nu * nu / Math.pow(c1Aspeed, 3)
    pts.push(`${r1A(gx(nu))},${r1A(gy(g))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1A.green}" stroke-width="2.6"/>`)
  // pinned census points: 3e14 -> 8.394991e4 ; 6e14 -> 3.357997e5
  for (const [nu, g, lbl] of [
    [3e14, 8.394991e4, '3×10¹⁴ → 8.395×10⁴'],
    [6e14, 3.357997e5, '6×10¹⁴ → 3.358×10⁵'],
  ] as Array<[number, number, string]>) {
    p.push(mod1ADot(gx(nu), gy(g), c1A.orange, 4.5))
    p.push(mod1ALine(gx(nu), gy(g), gx(nu) + 18, gy(g) - 26, c1A.orange, 1.4))
    p.push(mod1ATxt(gx(nu) + 22, gy(g) - 30, lbl, 11, c1A.orange, 'start'))
  }
  // ticks
  for (const nu of [2e14, 4e14, 6e14, 8e14]) {
    p.push(mod1ALine(gx(nu), y0, gx(nu), y0 + 6, c1A.mid, 1.6))
    p.push(mod1ATxt(gx(nu), y0 + 22, `${nu / 1e14}×10¹⁴`, 10.5, c1A.mid))
  }
  // the nu-squared note
  p.push(mod1ATxt(300, 62, 'g(ν) = 8πν²/c³ — modes per m³ per Hz', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(mod1ATxt(300, 82, 'quadratic growth: double ν, quadruple the mode count', 11, c1A.mid, 'middle'))
  p.push(mod1ATxt(x0 - 10, gy(gMax) + 4, '5.97×10⁵', 10.5, c1A.mid, 'end'))
  return mod1ASvg(W, H, 'The mode density in a cavity grows as the square of the frequency', p)
}

/* Fig 3 — equipartition's flat kT line vs the observed rising spectrum (log y) */
const mod1AFig3 = (): string => {
  const p: string[] = []
  const W = 720, H = 270, x0 = 74, y0 = 216, Wp = 580, Hp = 168
  const lamMin = 2.5e-7, lamMax = 3.2e-6
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const uObs = mod1APlanck(5e-7, 1500)
  // log y from 1e-4 uObs to 1e3 uObs (7 decades)
  const ly = (u: number): number => y0 - ((Math.log10(u / uObs) + 4) / 7) * Hp
  // axes
  p.push(mod1AArrow(x0, y0, x0 + Wp + 22, y0, c1A.ink, 2.2))
  p.push(mod1AArrow(x0, y0, x0, y0 - Hp - 18, c1A.ink, 2.2))
  p.push(mod1ATxt(x0, y0 + 40, 'wavelength (m) — log axis', 11.5, c1A.ink, 'start'))
  p.push(mod1ATxt(x0 - 10, y0 - Hp - 6, 'u_λ (log)', 12, c1A.ink, 'end'))
  // decade gridlines
  for (const d of [-3, -2, -1, 0, 1, 2]) {
    p.push(mod1ALine(x0, ly(uObs * Math.pow(10, d)), x0 + Wp, ly(uObs * Math.pow(10, d)), c1A.faint, 1))
  }
  // decade tick labels (plain, superscript-free wording)
  for (const [d, lbl] of [[-3, 'u/10⁻³'], [-2, 'u/10⁻²'], [-1, 'u/10⁻¹'], [0, 'u'], [1, '10u'], [2, '10²u']] as Array<[number, string]>) {
    p.push(mod1ATxt(x0 - 6, ly(uObs * Math.pow(10, d)) + 4, lbl, 9.5, c1A.mid, 'end'))
  }
  // the observed curve (Planck, 1500 K)
  const obs: string[] = []
  for (let i = 0; i <= 130; i++) {
    const lam = Math.pow(10, Math.log10(lamMin) + (i / 130) * (Math.log10(lamMax) - Math.log10(lamMin)))
    const u = mod1APlanck(lam, 1500)
    if (u > uObs * 1e-4) obs.push(`${r1A(lx(lam))},${r1A(ly(u))}`)
  }
  p.push(`<polyline points="${obs.join(' ')}" fill="none" stroke="${c1A.green}" stroke-width="2.8"/>`)
  // the classical RJ curve (log-linear on this frame: rises as lam^-4 toward the left)
  const rj: string[] = []
  for (let i = 0; i <= 130; i++) {
    const lam = Math.pow(10, Math.log10(lamMin) + (i / 130) * (Math.log10(lamMax) - Math.log10(lamMin)))
    const u = mod1ARJ(lam, 1500)
    if (u <= uObs * 900) rj.push(`${r1A(lx(lam))},${r1A(ly(u))}`)
  }
  p.push(`<polyline points="${rj.join(' ')}" fill="none" stroke="${c1A.red}" stroke-width="2.8" stroke-dasharray="7 5"/>`)
  // labels placed in the clear right-side sky
  p.push(mod1ATxt(lx(1.6e-6), ly(uObs * 40), 'observed spectrum (1500 K)', 11.5, c1A.green, 'start'))
  p.push(mod1ATxt(lx(1.6e-6), ly(uObs * 40) + 18, 'classical prediction (RJ):', 11.5, c1A.red, 'start'))
  p.push(mod1ATxt(lx(1.6e-6), ly(uObs * 40) + 34, 'kT per mode, every mode', 11.5, c1A.red, 'start'))
  p.push(mod1AArrow(lx(2.55e-7), ly(uObs * 700), lx(2.6e-7), ly(uObs * 850), c1A.red, 2.6))
  p.push(mod1ATxt(lx(2.9e-7) + 30, ly(uObs * 820), 'off to infinity (the catastrophe)', 11.5, c1A.red, 'start'))
  // wavelength ticks
  for (const lam of [3e-7, 5e-7, 1e-6, 2e-6]) {
    p.push(mod1ALine(lx(lam), y0, lx(lam), y0 + 6, c1A.mid, 1.6))
    const lbl = lam === 5e-7 ? '500 nm' : lam === 1e-6 ? '1 µm' : lam === 2e-6 ? '2 µm' : '300 nm'
    p.push(mod1ATxt(lx(lam), y0 + 22, lbl, 10.5, c1A.mid))
  }
  p.push(mod1ATxt(340, 30, 'the classical clash: one line cannot climb like the data', 12.5, c1A.tealInk, 'middle', '700'))
  return mod1ASvg(W, H, 'Equipartition predicts a diverging short-wavelength spectrum while the observed curve peaks and falls', p)
}

/* Fig 4 — Wien's 1896 fit: master of the peak, dead in the far infrared */
const mod1AFig4 = (): string => {
  const p: string[] = []
  const W = 760, H = 250
  const panels: Array<{ x: number; title: string; sub: string }> = [
    { x: 16, title: 'NEAR THE PEAK: FITS WELL', sub: 'the exponential shoulder looks right' },
    { x: 396, title: 'FAR INFRARED: CRASHES', sub: 'x·e⁻ˣ = 0.090484 at x = 0.1' },
  ]
  for (const pn of panels) {
    p.push(mod1ATxt(pn.x + 172, 26, pn.title, 12.5, c1A.tealInk, 'middle', '700'))
    p.push(mod1ATxt(pn.x + 172, 44, pn.sub, 11, c1A.mid, 'middle'))
  }
  // left panel: Wien vs observed near the peak
  const x0L = 40, y0L = 196, WpL = 300, HpL = 120
  const lamMinL = 3.5e-7, lamMaxL = 1.4e-6
  const lxL = (lam: number): number => x0L + ((Math.log10(lam) - Math.log10(lamMinL)) / (Math.log10(lamMaxL) - Math.log10(lamMinL))) * WpL
  const uP = mod1APlanck(5.015e-7, 5778)
  const lyL = (u: number): number => y0L - (u / uP) * HpL * 0.9
  p.push(mod1AArrow(x0L, y0L, x0L + WpL + 14, y0L, c1A.ink, 2))
  p.push(mod1AArrow(x0L, y0L, x0L, y0L - HpL - 12, c1A.ink, 2))
  const obsL: string[] = []
  for (let i = 0; i <= 80; i++) {
    const lam = Math.pow(10, Math.log10(lamMinL) + (i / 80) * (Math.log10(lamMaxL) - Math.log10(lamMinL)))
    const u = mod1APlanck(lam, 5778)
    if (u > 0 && u <= uP * 1.05) obsL.push(`${r1A(lxL(lam))},${r1A(lyL(u))}`)
  }
  p.push(`<polyline points="${obsL.join(' ')}" fill="none" stroke="${c1A.green}" stroke-width="2.6"/>`)
  const wienL: string[] = []
  for (let i = 0; i <= 80; i++) {
    const lam = Math.pow(10, Math.log10(lamMinL) + (i / 80) * (Math.log10(lamMaxL) - Math.log10(lamMinL)))
    const x = c2A / (lam * 5778)
    const u = mod1APlanck(5.015e-7, 5778) * Math.exp(-(x - 4.98))
    if (u <= uP * 1.05) wienL.push(`${r1A(lxL(lam))},${r1A(lyL(u))}`)
  }
  p.push(`<polyline points="${wienL.join(' ')}" fill="none" stroke="${c1A.amber}" stroke-width="2.4" stroke-dasharray="6 4"/>`)
  p.push(mod1ATxt(x0L + 8, 66, 'green: observed', 11, c1A.green, 'start'))
  p.push(mod1ATxt(x0L + 8, 82, 'amber: Wien fit', 11, c1A.amber, 'start'))
  // right panel: the far-IR tail — Wien dies as x e^-x, RJ and data ride the 1/x tail
  const x0R = 420, y0R = 196, WpR = 300, HpR = 120
  const lamMinR = 2e-6, lamMaxR = 3e-5
  const lxR = (lam: number): number => x0R + ((Math.log10(lam) - Math.log10(lamMinR)) / (Math.log10(lamMaxR) - Math.log10(lamMinR))) * WpR
  const uT = mod1ARJ(2e-6, 5778)
  const lyR = (u: number): number => y0R - (u / uT) * HpR * 0.62
  p.push(mod1AArrow(x0R, y0R, x0R + WpR + 14, y0R, c1A.ink, 2))
  p.push(mod1AArrow(x0R, y0R, x0R, y0R - HpR - 12, c1A.ink, 2))
  const tailRJ: string[] = []
  for (let i = 0; i <= 60; i++) {
    const lam = Math.pow(10, Math.log10(lamMinR) + (i / 60) * (Math.log10(lamMaxR) - Math.log10(lamMinR)))
    tailRJ.push(`${r1A(lxR(lam))},${r1A(lyR(mod1ARJ(lam, 5778)))}`)
  }
  p.push(`<polyline points="${tailRJ.join(' ')}" fill="none" stroke="${c1A.green}" stroke-width="2.6"/>`)
  const tailWien: string[] = []
  for (let i = 0; i <= 60; i++) {
    const lam = Math.pow(10, Math.log10(lamMinR) + (i / 60) * (Math.log10(lamMaxR) - Math.log10(lamMinR)))
    tailWien.push(`${r1A(lxR(lam))},${r1A(lyR(mod1ARJ(lam, 5778) * ((c2A / (lam * 5778)) * Math.exp(-c2A / (lam * 5778))) * (lam * 5778 / c2A)))}`)
  }
  p.push(`<polyline points="${tailWien.join(' ')}" fill="none" stroke="${c1A.red}" stroke-width="2.6" stroke-dasharray="6 4"/>`)
  p.push(mod1ATxt(x0R + 150, 92, 'data and RJ ride the 1/λ tail', 11, c1A.green, 'middle'))
  p.push(mod1ATxt(x0R + 150, 108, 'Wien collapses: x·e⁻ˣ → 0', 11, c1A.red, 'middle'))
  // shared wavelength ticks
  for (const lam of [5e-7, 1e-6, 1e-5, 3e-5]) {
    const lx = lam <= 1.4e-6 ? lxL(lam) : lxR(lam)
    const y0 = lam <= 1.4e-6 ? y0L : y0R
    p.push(mod1ALine(lx, y0, lx, y0 + 6, c1A.mid, 1.6))
    p.push(mod1ATxt(lx, y0 + 20, lam === 5e-7 ? '500 nm' : lam === 1e-6 ? '1 µm' : lam === 1e-5 ? '10 µm' : '30 µm', 10.5, c1A.mid))
  }
  return mod1ASvg(W, H, "Wien's exponential law fits the peak but collapses in the far infrared", p)
}

/* Sol-fig builders (used inside exercise solution figures) */

/* Sol Fig A — the truncated RJ integral growing as nu_max^3 */
const mod1AFig5 = (): string => {
  const p: string[] = []
  const kT = 1.380649e-23 * 1500, c = 299792458
  const W = 700, H = 250, x0 = 76, y0 = 206, Wp = 560, Hp = 156
  const vMax = 4e15
  const U = (v: number): number => (8 * Math.PI * kT / (3 * Math.pow(c, 3))) * Math.pow(v, 3)
  const umax = U(vMax)
  const gx = (v: number): number => x0 + (v / vMax) * Wp
  const gy = (u: number): number => y0 - (u / umax) * Hp
  p.push(mod1AArrow(x0, y0, x0 + Wp + 22, y0, c1A.ink, 2.2))
  p.push(mod1AArrow(x0, y0, x0, y0 - Hp - 18, c1A.ink, 2.2))
  p.push(mod1ATxt(x0 + Wp + 18, y0 + 20, 'cutoff ν (Hz)', 11.5, c1A.ink, 'end'))
  p.push(mod1ATxt(x0 - 10, y0 - Hp - 6, 'U', 12, c1A.ink, 'end'))
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const v = (i / 60) * vMax
    pts.push(`${r1A(gx(v))},${r1A(gy(U(v)))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1A.red}" stroke-width="2.8"/>`)
  // the two census points: 1e15 -> 6.4392 J/m^3 ; 2e15 -> 51.5135 J/m^3
  for (const [v, u, lbl] of [
    [1e15, 6.4392, '1×10¹⁵ → 6.44 J/m³'],
    [2e15, 51.5135, '2×10¹⁵ → 51.51 J/m³'],
  ] as Array<[number, number, string]>) {
    p.push(mod1ADot(gx(v), gy(u), c1A.orange, 4.5))
    p.push(mod1ALine(gx(v), gy(u), gx(v) + 14, gy(u) - 24, c1A.orange, 1.4))
    p.push(mod1ATxt(gx(v) + 18, gy(u) - 28, lbl, 11, c1A.orange, 'start'))
  }
  // the x8 bracket between the two points
  p.push(mod1ALine(gx(1e15), gy(6.4392) - 6, gx(1e15), gy(6.4392) - 18, c1A.mid, 1.4))
  p.push(mod1ALine(gx(2e15), gy(51.5135) - 6, gx(2e15), gy(51.5135) - 18, c1A.mid, 1.4))
  p.push(mod1ATxt(gx(1.5e15), gy(51.5135) - 34, 'ν_max ×2 ⇒ U ×8 (the ν³ law)', 11.5, c1A.tealInk, 'middle', '700'))
  p.push(mod1ATxt(320, 46, 'U(ν_max) = (8πkT/3c³)·ν_max³ at 1500 K', 12.5, c1A.tealInk, 'middle', '700'))
  for (const v of [1e15, 2e15, 3e15, 4e15]) {
    p.push(mod1ALine(gx(v), y0, gx(v), y0 + 6, c1A.mid, 1.6))
    p.push(mod1ATxt(gx(v), y0 + 22, `${v / 1e15}×10¹⁵`, 10.5, c1A.mid))
  }
  return mod1ASvg(W, H, 'The truncated Rayleigh-Jeans energy grows as the cube of the cutoff frequency', p)
}

/* Sol Fig B — the mode parabola with the 3e14/6e14 census pair */
const mod1AFig6 = (): string => {
  const p: string[] = []
  const c = 299792458
  const W = 700, H = 250, x0 = 76, y0 = 204, Wp = 560, Hp = 150
  const nuMax = 8e14
  const gMax = 8 * Math.PI * nuMax * nuMax / Math.pow(c, 3)
  const gx = (nu: number): number => x0 + (nu / nuMax) * Wp
  const gy = (g: number): number => y0 - (g / gMax) * Hp
  p.push(mod1AArrow(x0, y0, x0 + Wp + 22, y0, c1A.ink, 2.2))
  p.push(mod1AArrow(x0, y0, x0, y0 - Hp - 16, c1A.ink, 2.2))
  p.push(mod1ATxt(x0 + Wp + 18, y0 + 20, 'frequency (Hz)', 11.5, c1A.ink, 'end'))
  p.push(mod1ATxt(x0 - 10, y0 - Hp - 4, 'g(ν)', 12, c1A.ink, 'end'))
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const nu = (i / 60) * nuMax
    pts.push(`${r1A(gx(nu))},${r1A(gy(8 * Math.PI * nu * nu / Math.pow(c, 3)))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1A.green}" stroke-width="2.8"/>`)
  for (const [nu, lbl] of [
    [3e14, '8.395×10⁴'],
    [6e14, '3.358×10⁵'],
  ] as Array<[number, string]>) {
    const g = 8 * Math.PI * nu * nu / Math.pow(c, 3)
    p.push(mod1ADot(gx(nu), gy(g), c1A.orange, 4.5))
    p.push(mod1ALine(gx(nu), gy(g), gx(nu) - 16, gy(g) + 22, c1A.orange, 1.4))
    p.push(mod1ATxt(gx(nu) - 20, gy(g) + 34, lbl, 11, c1A.orange, 'end'))
  }
  // the quarter-height guide line
  p.push(mod1ALine(gx(6e14), gy(gMax / 4), x0 + 8, gy(gMax / 4), c1A.mid, 1.3, '4 4'))
  p.push(mod1ATxt(x0 + 96, gy(gMax / 4) - 8, 'one quarter of the 6×10¹⁴ count', 10.5, c1A.mid, 'middle'))
  p.push(mod1ATxt(320, 44, 'double ν ⇒ quadruple g: the ν² census', 12.5, c1A.tealInk, 'middle', '700'))
  for (const nu of [2e14, 4e14, 6e14, 8e14]) {
    p.push(mod1ALine(gx(nu), y0, gx(nu), y0 + 6, c1A.mid, 1.6))
    p.push(mod1ATxt(gx(nu), y0 + 22, `${nu / 1e14}×10¹⁴`, 10.5, c1A.mid))
  }
  return mod1ASvg(W, H, 'The mode-density parabola with the quarter-law census pair', p)
}

/* Sol Fig C — the flat kT-per-mode line: every drawer holds the same */
const mod1AFig7 = (): string => {
  const p: string[] = []
  const W = 700, H = 230, x0 = 80, y0 = 186, Wp = 540
  const nuMax = 8e14
  const gx = (nu: number): number => x0 + (nu / nuMax) * Wp
  p.push(mod1AArrow(x0, y0, x0 + Wp + 22, y0, c1A.ink, 2.2))
  p.push(mod1AArrow(x0, y0, x0, y0 - 128, c1A.ink, 2.2))
  p.push(mod1ATxt(x0 + Wp + 18, y0 + 20, 'frequency (Hz)', 11.5, c1A.ink, 'end'))
  p.push(mod1ATxt(x0 - 10, y0 - 132, '⟨E⟩', 12.5, c1A.ink, 'end'))
  // the classical flat line at kT (1500 K)
  p.push(mod1ALine(gx(0), y0 - 96, gx(nuMax), y0 - 96, c1A.red, 2.8))
  p.push(mod1ATxt(gx(2e14), y0 - 108, 'equipartition: kT = 2.071×10⁻²⁰ J for EVERY mode', 11.5, c1A.red, 'start'))
  // the quantum average curve dying exponentially (h nu/kT at 1500 K)
  const q: string[] = []
  for (let i = 0; i <= 60; i++) {
    const nu = (i / 60) * nuMax
    const x = 6.62607015e-34 * nu / (1.380649e-23 * 1500)
    const E = (x / (Math.exp(x) - 1)) * (1.380649e-23 * 1500)
    q.push(`${r1A(gx(nu))},${r1A(y0 - (E / (1.380649e-23 * 1500)) * 96)}`)
  }
  p.push(`<polyline points="${q.join(' ')}" fill="none" stroke="${c1A.green}" stroke-width="2.8"/>`)
  p.push(mod1ATxt(gx(4.2e14), y0 - 62, 'the quantum average (next lesson):', 11.5, c1A.green, 'start'))
  p.push(mod1ATxt(gx(4.2e14), y0 - 46, 'dies exponentially at high ν', 11.5, c1A.green, 'start'))
  p.push(mod1ATxt(330, 40, 'the catastrophe in one picture: a flat energy line times a rising mode count', 12.5, c1A.tealInk, 'middle', '700'))
  for (const nu of [2e14, 4e14, 6e14, 8e14]) {
    p.push(mod1ALine(gx(nu), y0, gx(nu), y0 + 6, c1A.mid, 1.6))
    p.push(mod1ATxt(gx(nu), y0 + 22, `${nu / 1e14}×10¹⁴`, 10.5, c1A.mid))
  }
  return mod1ASvg(W, H, 'Equipartition grants the same kT to every mode while the quantum average dies exponentially', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonMod1A: Lesson = {
  id: 'mod-the-classical-failure',
  number: '1.1',
  title: 'The Classical Failure',
  concepts: [
    'blackbody radiation', 'cavity radiator', 'spectral energy density', 'electromagnetic mode',
    'equipartition theorem', 'Rayleigh-Jeans law', "Wien's law", 'ultraviolet catastrophe',
  ],
  objectives: [
    'explain what a blackbody is and show why the small hole of a heated cavity is the practical blackbody',
    'count the electromagnetic modes of a cavity and derive the mode density g(ν) = 8πν²/c³',
    'apply the equipartition theorem mode-by-mode to obtain the Rayleigh-Jeans law and locate where it succeeds and where it explodes',
    "state Wien's 1896 exponential fit and explain why the far-infrared measurements rejected it",
    'narrate the 1900 crisis — the second cloud, the far-infrared data, the ultraviolet catastrophe — as the doorway Planck walked through',
  ],
  prerequisites: ['pf-temperature-versus-heat', 'therm-zeroth-law-temperature'],
  sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced'],
  blocks: [
    { kind: 'heading', text: 'The Two Clouds Over Nineteenth-Century Physics' },
    { kind: 'para', text: 'By the last decade of the nineteenth century, physics looked finished in the best possible sense. Newton\u2019s mechanics predicted the paths of planets and projectiles to exquisite accuracy; Maxwell\u2019s electromagnetic theory had united electricity, magnetism and light into one frame of field equations; and thermodynamics — the science of heat and work, built by Clausius, Kelvin and Boltzmann — had turned engines into arithmetic. A young physicist in 1890 could be forgiven for believing that the remaining work of the discipline was the filling-in of decimal places. Lord Kelvin voiced exactly this confidence in an 1900 address, and it is there that the famous image appears: two small clouds still hanging over the otherwise sunlit landscape of physics. The first cloud — the failed hunt for the medium through which light was supposed to travel — dissolved with Einstein\u2019s relativity in 1905. The second cloud — the equipartition theorem\u2019s refusal to match the observed energy of hot radiation — did something worse than dissolve.' },
    { kind: 'para', text: 'The second cloud grew into the quantum crisis. At its centre sat a deceptively domestic question: how much energy does a hot object radiate at each frequency? Answer that from the classical principles — Maxwell\u2019s fields plus Boltzmann\u2019s statistics plus the equipartition theorem — and the mathematics hands you a result so absurd that something in the classical machinery must be wrong. The story of this lesson is the story of that absurdity: a theory that succeeded everywhere it could be checked except where the new far-infrared thermometry of the 1890s could check it, and a divergence so violent that Ehrenfest later gave it the name it still carries — the ultraviolet catastrophe. Understanding precisely WHY the classical answer fails is the business of this lesson; the rescue, Planck\u2019s postulate, is the business of the next.' },
    { kind: 'para', text: 'The lesson is built as the examiners build it. JEE Main\u2019s modern-physics units open with the dual nature of radiation precisely because the blackbody spectrum is the evidence that forced the photon into physics; NEET\u2019s physics syllabus keeps the same ground in its dual-nature lines; AP Physics 2 devotes a unit to quantum, atomic, and nuclear physics whose opening pages retell exactly this failure; and the International Physics Olympiad\u2019s Category-style problems expect the mode-counting and Stefan-Boltzmann machinery of the next two lessons to be ready tools. Every number used here is pinned to the CODATA set — h = 6.62607015×10⁻³⁴ J·s, k = 1.380649×10⁻²³ J/K, c = 299792458 m/s, all exact by the 2019 SI — so the arithmetic you learn to run here is the arithmetic the SI itself runs.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'JEE Main 2026 lists the dual nature of radiation among its physics units, and its blackbody questions are conceptual: which curve, which shift, which law fails where. NEET asks the same ground through Wien-style ordering questions (which body glows bluer). AP Physics 2\u2019s quantum unit opens with blackbody radiation and the ultraviolet catastrophe as the historical entry to energy quantisation, and the released questions ask students to explain why classical physics fails at short wavelengths. A-Level and IB options carry the same story; IPhO problems occasionally price the mode-density derivation itself. Master the failure mechanism — the ν² mode growth under a fixed kT-per-mode — and every exam variant reduces to it.' },
    { kind: 'terms', items: [
      { term: 'blackbody', def: 'an ideal body that absorbs ALL radiation falling on it, and therefore — by the equilibrium argument of Kirchhoff — the best possible emitter at every wavelength once heated' },
      { term: 'cavity radiator', def: 'a hollow enclosure whose walls are held at one temperature, with a tiny hole through which radiation leaks out; the hole\u2019s spectrum is the universal blackbody spectrum' },
      { term: 'spectral energy density', def: 'the energy carried by radiation per unit volume of space per unit frequency (or per unit wavelength) — the quantity whose shape the crisis is about; symbol u(ν, T)' },
      { term: 'electromagnetic mode', def: 'one independent standing-wave pattern the radiation field can sustain inside a cavity; each mode is a storage drawer for radiant energy' },
      { term: 'mode density', def: 'the number of modes per unit volume per unit frequency interval, g(ν) = 8πν²/c³ — how fast the storage drawers multiply as frequency rises' },
      { term: 'equipartition theorem', def: 'the classical statistics result that every independent way a system can hold energy receives, in thermal equilibrium, an average of kT of energy (per quadratic degree of freedom: kT/2)' },
      { term: 'Rayleigh-Jeans law', def: 'the classical spectral law u(ν, T) = 8πν²kT/c³ — correct at low frequency, catastrophically wrong at high frequency' },
      { term: "Wien's law (1896)", def: 'the pre-quantum empirical fit u ∝ ν³e^(−hν/kT) — correct near the spectrum\u2019s peak and at short wavelengths, rejected by the far-infrared data of 1899-1900' },
      { term: 'ultraviolet catastrophe', def: 'the unbounded divergence of the classical Rayleigh-Jeans total energy — the name Ehrenfest coined for it in 1911' },
      { term: 'Wien displacement law', def: 'the 1893 result that the wavelength of maximum emission is inversely proportional to temperature, λ_max T = b with b = 2.897771955×10⁻³ m·K' },
    ] },

    { kind: 'heading', text: 'Blackbodies and the Cavity Radiator' },
    { kind: 'para', text: 'The story needs a perfect emitter to argue about, and the perfect emitter needs a definition. A body is said to be *black* if it absorbs every scrap of radiation that lands on it — reflects nothing, transmits nothing. The name is honest: soot, black velvet and oxidised metals are its everyday approximations. Why should a physicist care about perfect absorbers? Because Kirchhoff proved in 1859-60 that absorption and emission are two faces of one ability: a body that absorbs greedily at some wavelength must, at the same temperature, emit greedily there too. Good absorbers are good emitters, wavelength by wavelength. The consequence is immediate — a perfect absorber is the strongest possible emitter, at every wavelength and every temperature, of any body whatsoever. This universality is what makes the blackbody the right object to theorise about: its spectrum cannot depend on what the body is made of, only on its temperature. Kirchhoff\u2019s claim — that the ratio of emission to absorption is the same universal function for all bodies — set the agenda for forty years of measurements.' },
    { kind: 'para', text: 'Building a perfect absorber sounds hopeless — no paint absorbs everything — but 1860s physics found an engineering cheat of rare elegance. Take a hollow box whose walls are held at one fixed temperature T, and pierce it with a hole so small that its area is a negligible fraction of the interior wall area. Any ray of radiation entering the hole now faces a long future: it reflects off the inner walls, is partly absorbed at each strike, and the walls re-emit at temperature T, so the light bounces again and again, surrendering energy at every impact. The chance that it finds the pinhole and walks back out is vanishingly small. The hole, in other words, swallows light the way a blackbody should — and when the cavity is heated, the radiation leaking out of the hole is the cavity\u2019s own thermal radiation, shaped only by the temperature and not at all by the material of the walls. That last point is the whole prize: the hole leaks the UNIVERSAL spectrum, the same for a clay oven as for a platinum furnace at the same temperature.' },
    { kind: 'figure', svg: mod1AFig1(), caption: 'The cavity radiator. Radiation entering the small hole reflects and is absorbed repeatedly inside; the hole therefore absorbs like a blackbody, and the leakage spectrum of the heated cavity is the universal blackbody spectrum.' },
    { kind: 'callout', tone: 'definition', title: 'Blackbody, operationally', text: 'A blackbody is an ideal absorber (all incident radiation absorbed) and therefore, by Kirchhoff\u2019s theorem, an ideal emitter. Operationally, the small hole of a cavity held at temperature T IS a blackbody: the hole\u2019s absorption is as close to total as experiment allows, and the spectrum it leaks is the universal thermal spectrum that the classical theory of this lesson — and the quantum theory of the next — set out to predict.' },
    { kind: 'example', title: 'Why a furnace viewed through its peephole looks brighter than its walls', steps: [
      'Sol. Split the observation: the eye compares the light leaving the hole against the light leaving the outside wall surface.',
      'Take the wall surface first: it is an ordinary body — it reflects some of the room\u2019s light and absorbs the rest, and its thermal emission at, say, 1500 K is limited by its absorptivity.',
      'Now, the hole: radiation from outside that enters is trapped and absorbed almost entirely (absorptivity near 1), and by Kirchhoff\u2019s theorem its emission at 1500 K is the maximum any body allows.',
      'So the hole out-glows the wall around it: the peephole of a hot furnace reads as a fierce orange-white patch against a duller metal frame — the everyday signature of a near-blackbody.',
      'Hence blackness of absorption is brightness of emission — the paradox in the name is the theorem of Kirchhoff.',
    ] },
    { kind: 'para', text: 'The instrument companies of Berlin made the cavity radiator an industrial artefact in the 1890s: Lummer and Pringsheim built electrically heated hollow porcelain and iron furnaces with controlled apertures, and measured the leaking spectrum from the visible down into wavelengths of several micrometres. Their isotherms — spectra recorded at a series of fixed temperatures — gave the theory-builders their target. What the theory had to reproduce was threefold: the overall rise of the curves with temperature; the steady march of the peak toward shorter wavelengths as the temperature climbed (Wien\u2019s displacement law of 1893); and the exact shape between. Two candidate laws competed for the shape — and each owned half the graph.' },

    { kind: 'heading', text: 'Counting the Modes: How Fast the Drawers Multiply' },
    { kind: 'para', text: 'The classical attack on the spectrum came from counting. The radiation field inside a cavity is a standing-wave problem, and a standing-wave problem is a counting problem: how many distinct wiggles can the field support between the walls? Each distinct standing pattern — each allowed shape of the field with its own frequency — is called a *mode*, and a mode is a storage drawer: energy can be poured into it, and (this is the classical assumption, made explicit in the next section) the equipartition theorem says how much pours in. The counting itself is geometry, and the answer is one of the most reused formulas in physics.' },
    { kind: 'para', text: 'Count the modes per unit volume of cavity, per unit frequency interval around a frequency ν. A standing wave in the cavity must fit a whole number of half-wavelengths along each of the three dimensions — that is the boundary condition the conducting or reflecting walls impose. Turning the condition around, each allowed wave is labelled by a triple of integers, and the triples fill a three-dimensional lattice of points, one point per mode. The lattice is dense: the points belonging to waves whose frequency lies below ν fill a sphere in the label space, so the number of allowed waves with frequency less than ν grows as the VOLUME of that sphere — as ν³. Differentiate the volume count to get the count per unit frequency: the shell thickness brings down a factor of ν². Finally, electromagnetic waves are transverse and carry two independent polarisations, so the count doubles. The full derivation is worth walking once — it is the kind of derivation olympiad problems price directly.' },
    { kind: 'derivation', title: 'The mode density of a cavity: g(ν) = 8πν²/c³', statement: 'Show that the number of electromagnetic standing-wave modes per unit volume of a cavity, per unit frequency interval at frequency ν, is $g(\\nu) = 8\\pi\\nu^2/c^3$.', steps: [
      { label: 'Boundary condition', explanation: 'A standing wave along an edge of length L must fit a whole number n of half-wavelengths: $n\\lambda/2 = L$, so the allowed wavenumber components are integer multiples of $\\pi/L$. In the label space of wavevectors the allowed points form a cubic lattice of spacing $\\pi/L$.' },
      { label: 'Count below ν', explanation: 'Modes with frequency below ν are points with $|\\mathbf{k}| \\le 2\\pi\\nu/c$ — the positive octant of a sphere of radius $2\\pi\\nu/c$ in label space. Their number is the octant\u2019s volume over the lattice-cell volume: $\\frac{1}{8} \\cdot \\frac{4}{3}\\pi (2\\pi\\nu/c)^3 / (\\pi/L)^3 = \\frac{8\\pi}{3} \\frac{\\nu^3}{c^3} L^3$ (per polarisation).', },
      { label: 'Differentiate', explanation: 'The count per unit FREQUENCY is the derivative of the below-ν count: $\\mathrm{d}N/\\mathrm{d}\\nu = 8\\pi\\nu^2 L^3/c^3$ per polarisation.', },
      { label: 'Both polarisations', explanation: 'Electromagnetic waves are transverse: each wavevector carries two independent polarisation states, so the count doubles to $16\\pi\\nu^2 L^3/c^3$.', },
      { label: 'Per unit volume', explanation: 'Divide by the cavity volume $L^3$: the mode density is $g(\\nu) = 8\\pi\\nu^2/c^3$ — independent of the cavity\u2019s size and shape, as a universal census must be.', },
      { label: 'Verify the census', explanation: 'At ν = 6×10¹⁴ Hz (500 nm light): $g = 8\\pi(6\\times10^{14})^2/(299792458)^3 = 3.358\\times10^{5}$ modes per m³ per Hz — a third of a million drawers in each cubic metre for each 1 Hz sliver of spectrum. At 3×10¹⁴ Hz the count is 8.395×10⁴, exactly a quarter of it — the ν² law at work.', },
    ], result: '$g(\\nu) = 8\\pi\\nu^2/c^3$, and at ν = 6×10¹⁴ Hz it evaluates to 3.358×10⁵ modes per m³ per Hz.' },
    { kind: 'figure', svg: mod1AFig2(), caption: 'The mode-density census. The number of drawers per m³ per Hz grows as ν²: at 3×10¹⁴ Hz a cavity holds 8.395×10⁴ modes per m³ per Hz; at 6×10¹⁴ Hz it holds 3.358×10⁵ — four times as many for twice the frequency.' },
    { kind: 'example', title: 'How sparse the census is at microwave frequencies: counting drawers at 1×10¹² Hz, 300 K', steps: [
      'Sol. Split: the census needs one mode density and one energy per mode.',
      'Take the mode density: g(ν) = 8πν²/c³ = 8π × (10¹²)² / (299792458)³ = 8π×10²⁴ / 2.6944×10²⁵ = 0.933 modes per m³ per Hz.',
      'Now, the energy per drawer: equipartition grants kT = 1.380649×10⁻²³ × 300 = 4.142×10⁻²¹ J to each of them.',
      'Multiply: u_RJ = 0.933 × 4.142×10⁻²¹ = 3.864×10⁻²¹ J per m³ per Hz — a real, finite, tiny number.',
      'Hence the law is harmless at microwave frequencies (where hν ≪ kT) — the catastrophe lives entirely at the high-frequency end, where the drawer count explodes.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Where the ν² comes from — and why it is dangerous', text: 'The ν² is pure geometry: modes live in a three-dimensional label space, so their cumulative count grows as a volume (ν³) and their count per frequency as a surface shell (ν²). Nothing about the material, the walls or the temperature enters. That universality is what makes the factor trustworthy — and, as the next section shows, exactly what makes it lethal when it is multiplied by an energy-per-mode that refuses to die at high frequency.' },

    { kind: 'heading', text: 'Equipartition: kT for Every Drawer' },
    { kind: 'para', text: 'Counting the drawers is only half the classical machinery; the other half decides how much energy each drawer holds in thermal equilibrium. The answer comes from the equipartition theorem, the workhorse of classical statistical mechanics that Boltzmann built and that Kelvin\u2019s second cloud would eventually strangle. In the form needed here it reads: a system in equilibrium at temperature T, whose energy depends on a set of quadratic terms, carries an average of kT/2 of energy per quadratic term. A one-dimensional harmonic oscillator — the model of a mode of the electromagnetic field — has TWO quadratic terms (kinetic and potential), so the classical average energy per mode is $\\langle E \\rangle = kT$. No factor of frequency appears anywhere: at 1500 K, every mode of every frequency is assigned the same $kT = 1.381\\times10^{-23} \\times 1500 = 2.071\\times10^{-20}$ J. High-frequency drawers and low-frequency drawers hold identical average contents.' },
    { kind: 'para', text: 'Multiply the drawer count by the drawer content and the classical spectral law falls out. The energy stored per unit volume per unit frequency is the number of modes per unit volume per unit frequency times the energy per mode:' },
    { kind: 'equation', latex: 'u(\\nu, T) \\;=\\; g(\\nu)\\, kT \\;=\\; \\frac{8\\pi\\nu^2}{c^3}\\, kT', note: 'the Rayleigh-Jeans law — mode density times equipartition energy, with no free parameter beyond the constants' },
    { kind: 'para', text: 'The formula\u2019s career ran backwards. Rayleigh\u2019s 1900 note derived the scaling but miscounted the mode factor; Jeans\u2019s 1905 paper redid the counting carefully and supplied the 8π that the modern law carries — which is why the classical result, though it began with Rayleigh, is named for both. Their mathematics was correct; the census of modes has been verified in every electromagnetic test since. The failure was deeper than a factor: the law predicts that the spectral energy density grows as ν² without limit, so the total energy — the integral over all frequencies — diverges. Integrate the law out to a cutoff frequency ν_max and the enclosed energy is $U = (8\\pi kT/3c^3)\\,\\nu_{max}^3$; the ν³ growth means every increase of the cutoff multiplies the enclosed energy by the cube of the increase. Cut at 1×10¹⁵ Hz (a 300 nm wavelength) at 1500 K and the cavity already holds 6.4392 J/m³; cut at 2×10¹⁵ Hz (150 nm) and it holds 51.5135 J/m³ — eight times as much. Push the cutoff toward infinity and the energy follows it without bound. A cavity at any temperature would have to hold infinite energy, and every glow in the universe would be blinding ultraviolet. Experience — and the measured spectra — says otherwise.' },
    { kind: 'figure', svg: mod1AFig3(), caption: 'The clash at 1500 K. The observed spectrum (green) peaks near 2 µm and falls on both sides; the classical Rayleigh-Jeans prediction (red, dashed) climbs without limit toward short wavelengths — equipartition\u2019s kT-per-mode multiplied by the ν² mode census.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the catastrophe is not a small correction', text: 'It is tempting to imagine that the classical law is "roughly right, slightly over at high frequency." It is nothing of the sort: the divergence is total. The measured spectrum at 1500 K falls to nearly zero by 300 nm while the classical law demands more energy in each high-frequency sliver than the ENTIRE observed spectrum contains. There is no classical patch, no extra force, no correction term that repairs it — the failure is structural, and the next lesson\u2019s quantisation is the repair that worked.' },
    { kind: 'table', caption: 'The Rayleigh-Jeans census at two temperatures (all values pinned in the register)', head: ['quantity', 'at 300 K', 'at 1500 K'], rows: [
      ['kT per mode (J)', '4.142×10⁻²¹', '2.071×10⁻²⁰'],
      ['modes per m³ per Hz at 1×10¹² Hz', '0.933', '0.933'],
      ['u_RJ at 1×10¹² Hz (J/m³/Hz)', '3.864×10⁻²¹', '1.932×10⁻²⁰'],
      ['truncated U to 1×10¹⁵ Hz (J/m³)', '1.288', '6.4392'],
      ['truncated U to 2×10¹⁵ Hz (J/m³)', '10.303', '51.5135'],
    ] },
    { kind: 'para', text: 'Read the table\u2019s last two rows slowly: they are the catastrophe with numbers on it. At 1500 K the classical law requires 6.44 J/m³ of radiant energy below 1×10¹⁵ Hz alone — and 51.51 J/m³ below 2×10¹⁵ Hz, growing as the cube of the cutoff with no summit. The measured cavity in the same state holds a finite, modest energy: the true total at 1500 K, integrating the observed spectrum over all frequencies, is aT⁴ = 7.566×10⁻¹⁶ × (1500)⁴ = 0.00383 J/m³. The classical prediction below 150 nm is already more than thirteen THOUSAND times the entire quantum reality, and the ratio worsens with every widening of the band. No measurement of cavity energy has ever come in infinite; the classical ledger, left alone, insists they must.' },

    { kind: 'heading', text: "Wien's Exponential Fit and the Far-Infrared Rejection" },
    { kind: 'para', text: 'The catastrophe was a diagnosis made after the fact; in the 1890s the working problem was fitting the measured curves. Wilhelm Wien\u2019s route ran through thermodynamics and the 1893 displacement law first — the rigorous result that the ENTIRE spectrum reshapes itself under a simple scaling rule when temperature changes, so that the wavelength of maximum emission obeys $\\lambda_{max} T = b$, with $b = 2.897771955\\times10^{-3}$ m·K as the modern value. The displacement law is exact physics (the next lesson\u2019s quantum statistics will re-derive it and the lesson after will wield it), and it previews the peaks this chapter will keep citing: a 5778 K solar surface peaks at 501.5 nm, in the visible; human skin at 310 K peaks at 9.348 µm, deep in the infrared — the cameras that see body heat are reading Wien\u2019s law off your arm.' },
    { kind: 'para', text: 'In 1896 Wien went further and proposed a spectral SHAPE: an exponential of the form $u \\propto \\nu^3\\, e^{-h\\nu/kT}$ (his constant written differently, but the modern constants are these). It fit the then-available data beautifully — and it had a property that made it look principled rather than merely fitted: at high frequency the exponential dies, so the total energy converges. For several years Wien\u2019s law WAS the spectrum. Then the far infrared opened. Lummer and Pringsheim pushed their isotherms past 8 µm and reported the first wobble; by 1900 Heinrich Rubens and Ferdinand Kurlbaum, using the reststrahlen technique that isolates the far-infrared (tens of micrometres), measured the tail directly — and found it obeying a completely different law: linear in temperature, proportional to ν², the very law that diverges. In the far infrared the observed curve does not die exponentially; it settles onto the Rayleigh-Jeans tail. Normalised at the same anchor, the ratio of Wien\u2019s form to the observed tail is $x\\,e^{-x}$ with $x = h\\nu/kT$: at x = 0.1 that is 0.090484 — Wien\u2019s law underpredicts the far-infrared brightness by a factor of more than ten, and worse further out. The 1896 fit was dead on the side of the graph its author could not see.' },
    { kind: 'figure', svg: mod1AFig4(), caption: "Wien's law: master of the peak, casualty of the tail. Left: near the 5778 K peak the exponential fit (amber) tracks the observed curve (green). Right: in the far infrared the observed tail follows the ν²/T law while Wien's form collapses — the ratio x·e⁻ˣ falls to 0.090484 at x = 0.1." },
    { kind: 'list', marker: 'roman', items: [
      'For example, the peak-side evidence: Lummer-Pringsheim isotherms near 1600-2000 K through the visible and near-infrared matched Wien\u2019s exponential shoulder within their error bars — which is why the 1896 law held the field for four years.',
      'For example, the tail-side rejection: Rubens and Kurlbaum\u2019s 1900 reststrahlen measurements at tens of micrometres showed the long-wavelength energy rising linearly with T, exactly the equipartition behaviour, and flatly contradicting any exponential death.',
      'For example, the structural bind: a law that dies exponentially at high frequency cannot ALSO ride the ν² tail at low frequency unless its denominator carries a correction — which is precisely the slot Planck\u2019s $e^{h\\nu/kT} - 1$ fills.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why each law owned half the graph', text: 'Wien\u2019s form is the correct high-frequency (short-wavelength) limit: when $h\\nu \\gg kT$ the true quantum statistics reduce to it. Equipartition is the correct low-frequency limit: when $h\\nu \\ll kT$ the true statistics reduce to the classical kT-per-mode. The classical crisis, stated precisely, is that these two correct halves could not be joined by any classical mechanism — the join requires an energy quantum, which is why the 1900 far-infrared data, and not the well-fitted peak, was the observation that forced the revolution.' },

    { kind: 'heading', text: 'The Door Left Open for Planck' },
    { kind: 'para', text: 'Assemble the 1900 ledger and the bind is airtight. The mode census $g(\\nu) = 8\\pi\\nu^2/c^3$ is geometry, verified and unattackable. The equipartition energy kT-per-mode is Boltzmann statistics run straight — and it is confirmed by the far-infrared tail, where nature genuinely behaves classically. Yet multiply the two and the total energy diverges; cap the divergence with Wien\u2019s exponential and the far infrared rejects it; and the measured spectrum, finite and peaked, sits between the two correct limits mocking both. Kelvin\u2019s second cloud had condensed into a precise question: what modification of the energy-per-mode law lets the average die exponentially at high frequency while reducing to kT at low frequency, and what PHYSICAL principle generates that modification?' },
    { kind: 'para', text: 'In Berlin, the thermodynamicist Max Planck had spent years on the radiation problem from the entropy side, and the Rubens-Kurlbaum data reached him within days of being measured. His answer — a quantised exchange of energy between the cavity walls and the radiation, $E = nh\\nu$, bolted onto Boltzmann\u2019s counting — produced a denominator $e^{h\\nu/kT} - 1$ that does exactly the demanded join: at high frequency it behaves like Wien\u2019s exponential, at low frequency it expands as $1/x - 1/2 + \\ldots$, releasing the kT tail. At x = 0.01 the quantum correction is visible as the difference between 100 (the classical $1/x$) and 99.5008 (the exact $1/(e^x - 1)$) — half a percent, the signature of the $-1/2$ term. The next lesson walks the whole construction, the constant h it minted, and the reluctance of its author, who regarded the quantum at first as a formal device and spent years trying to un-invent it. The door out of the classical crisis — and into modern physics — opens there.' },
    { kind: 'callout', tone: 'historical', title: 'The name came later', text: 'The phrase "ultraviolet catastrophe" was coined by Paul Ehrenfest in 1911, a decade after the fix. The classical divergence was not a lived emergency in 1900 — no one had expected classical theory to reach the far ultraviolet — but the name stuck because it states the situation exactly: left to itself, the classical theory predicts that every cavity at every temperature pours out infinite ultraviolet energy. Histories that dramatise it as an "experimental failure of classical physics" are misreading the record: the catastrophe was a THEORETICAL verdict, sharpened by the far-infrared measurements that showed nature taking the quantum exit.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'A body is called a blackbody when it',
        options: ['emits only ultraviolet radiation when heated', 'absorbs all radiation incident on it, reflecting and transmitting nothing', 'is coloured black by pigment at room temperature', 'radiates only at a single characteristic frequency', 'absorbs exactly half of all incident radiation'],
        answer: 0,
        explain: 'The definition is absorptive: a blackbody swallows every incident scrap of radiation. The pigment option confuses an everyday colour with the idealised property; the single-frequency option contradicts the blackbody\u2019s continuous universal spectrum; absorbing exactly half defines a grey body of emissivity one-half; and emission behaviour is a CONSEQUENCE of perfect absorption (by Kirchhoff\u2019s theorem), not the definition itself.',
      },
      {
        q: 'The small hole pierced in a heated cavity wall is the best practical blackbody because',
        options: ['the walls are always made of black soot', 'the hole is small enough that standing waves cannot form inside', 'radiation entering the hole is reflected many times and almost surely absorbed before it can find its way back out', 'the hole concentrates all the cavity\u2019s radiation into one direction', 'the hole reflects all radiation and therefore absorbs nothing'],
        answer: 1,
        explain: 'The trap-and-absorb mechanism is the whole story: a ray that enters bounces among the interior walls, losing energy at every strike, and the probability of it escaping back through the pinhole is negligible. Soot is irrelevant (any wall material gives the same universal spectrum); standing waves form fine — they are the modes of the next section; concentration has nothing to do with it; and a perfect reflector would be the worst absorber, not the best.',
      },
      {
        q: 'The far-infrared measurements of Rubens and Kurlbaum (1900) killed Wien\u2019s 1896 law by showing that at long wavelengths the observed spectrum',
        options: ['falls off exponentially, faster than Wien predicted', 'is exactly zero beyond 10 µm', 'peaks again in the far infrared', 'depends on the wall material of the cavity', 'rises linearly with temperature, following the equipartition tail Wien\u2019s exponential cannot reproduce'],
        answer: 4,
        explain: 'The far-infrared tail turned out CLASSICAL: brightness proportional to T and to ν², the equipartition behaviour. Wien\u2019s exponential dies too fast there — the normalised ratio x·e⁻ˣ is 0.090484 at x = 0.1 and falls further as x shrinks. The spectrum does not vanish (it has the ν² tail), does not re-peak, and by Kirchhoff\u2019s universality it cannot depend on the wall material.',
      },
      {
        q: 'The equipartition theorem assigns each electromagnetic mode of a cavity, in equilibrium at temperature T, an average energy of',
        options: ['zero, because radiation has no rest mass', 'hν, half the photon energy', 'kT, independent of the mode\u2019s frequency', 'an amount that decreases as the frequency rises', '2kT, one kT for each transverse polarisation'],
        answer: 2,
        explain: 'Equipartition grants kT of average energy per oscillator — the two quadratic terms of a harmonic oscillator contribute kT/2 each. It is precisely the frequency-independence that builds the catastrophe: the ν² mode census times a constant kT diverges. The hν option is the quantum repair (and half of it is wrong even there); option 3 describes the QUANTUM average, not the classical one; and the two polarisations are already counted separately in the mode density, not by doubling the energy.',
      },
      {
        q: 'The number of electromagnetic modes per unit volume per unit frequency interval in a cavity',
        options: ['is the same at every frequency', 'grows as ν³, because the label space is three-dimensional', 'falls as 1/ν at high frequency', 'grows as ν², so doubling the frequency quadruples the mode count', 'depends on the size of the cavity but not the frequency'],
        answer: 3,
        explain: 'The mode density is g(ν) = 8πν²/c³: quadratic in frequency. The cumulative count below ν grows as ν³ (a volume in label space), but the count PER UNIT FREQUENCY is that volume\u2019s derivative — the shell grows as ν². The census values in this lesson: 8.395×10⁴ modes per m³ per Hz at 3×10¹⁴ Hz and 3.358×10⁵ at 6×10¹⁴ Hz — exactly a factor of four. The count is per unit VOLUME precisely so that the cavity size cancels.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the defining property of a blackbody and name the everyday objects that approximate one.',
          solution: [
            'Sol. Split the definition from the approximation.',
            'Take the definition: a blackbody absorbs ALL radiation incident on it — reflection and transmission are both exactly zero.',
            'Now, the consequence: by Kirchhoff\u2019s 1859-60 theorem, the best absorber at any wavelength is also the best emitter there, so a blackbody is the universal brightest body once heated.',
            'Hence soot, black velvet and the inside of any well-baffled box approximate the ideal; the cavity hole of this lesson is the laboratory\u2019s best version.',
          ],
          answer: 'a perfect absorber of all incident radiation (and therefore, by Kirchhoff\u2019s theorem, the best emitter); approximated by soot, black velvet, and especially the small hole of a heated cavity',
        },
        {
          q: 'Explain, in two sentences, why the pinhole in a cold oven wall looks black from outside.',
          solution: [
            'Sol. Split the traffic of light through the hole.',
            'Take the cold oven: any outside light entering the hole bounces among the interior walls and is absorbed at each strike; the chance of finding the pinhole again is tiny, so the hole returns almost no light.',
            'Hence to the eye the hole swallows light exactly as a black surface does — the trap, not any pigment, is doing the work.',
          ],
          answer: 'light that enters is trapped by repeated partial absorptions and cannot find the pinhole again, so the hole reflects essentially nothing and looks black',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Using Wien\u2019s displacement law (λ_max T = 2.897771955×10⁻³ m·K), find the peak wavelength of a star whose surface is at 6000 K.',
          solution: [
            'Sol. Split: the law is one division.',
            'Take the numbers: λ_max = 2.897771955×10⁻³ / 6000 = 4.8296×10⁻⁷ m.',
            'Now, convert: 4.8296×10⁻⁷ m = 482.96 nm ≈ 483 nm.',
            'Hence the star\u2019s output peaks in the blue-violet part of the visible band — which is why hot stars read blue.',
          ],
          answer: '482.96 nm (≈ 483 nm, blue-violet)',
        },
        {
          q: 'Two cavities glow at 300 K and 600 K. State (with reasons) what happens to each one\u2019s peak wavelength and to its total radiated energy.',
          solution: [
            'Sol. Split the two consequences of doubling T.',
            'Take the peak first: Wien\u2019s law says λ_max T = b is a constant product, so doubling T halves λ_max — the 300 K peak at 9.659 µm slides to 4.83 µm at 600 K.',
            'Now, the energy: the Stefan-Boltzmann ground (proved from Planck\u2019s law in lesson 1.3) makes the total flux grow as T⁴.',
            'Check: 600/300 = 2, and 2⁴ = 16 — the hotter cavity radiates 16 times as much total energy per unit area.',
            'Hence doubling T: the peak halves, the total energy multiplies by 16.',
          ],
          answer: 'the peak wavelength halves (9.659 µm → 4.83 µm) and the total radiated energy multiplies by 16',
        },
        {
          q: 'Where exactly did Wien\u2019s 1896 exponential law fail, and which 1899-1900 measurements killed it?',
          solution: [
            'Sol. Split the verdict from the evidence.',
            'Take the verdict: Wien\u2019s law died in the FAR INFRARED — the long-wavelength, low-frequency end of the spectrum.',
            'Now, the evidence: Lummer and Pringsheim\u2019s isotherms pushed past 8 µm showed the first deviations, and Rubens and Kurlbaum\u2019s 1900 reststrahlen measurements at tens of micrometres showed the tail rising linearly with T (the classical ν² behaviour), which no exponential can do.',
            'Hence the law that fit the peak for four years was rejected on the side of the graph it had never been tested against — the observation that forced Planck\u2019s quantised rescue.',
          ],
          answer: 'it failed in the far infrared (long wavelengths), where Lummer-Pringsheim (past 8 µm) and then Rubens-Kurlbaum (1900, reststrahlen at tens of µm) found a linear-in-T classical tail instead of Wien\u2019s exponential death',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Compute the Rayleigh-Jeans spectral energy density of a 300 K cavity at ν = 1×10¹² Hz (report in J per m³ per Hz).',
          solution: [
            'Sol. Split: u_RJ = (8πν²/c³)·kT — two factors, one multiplication.',
            'Take the mode density: g = 8π(10¹²)²/(299792458)³ = 8π×10²⁴ / 2.6944×10²⁵ = 0.933 modes per m³ per Hz.',
            'Now, the energy per mode: kT = 1.380649×10⁻²³ × 300 = 4.142×10⁻²¹ J.',
            'Multiply: u = 0.933 × 4.142×10⁻²¹ = 3.864×10⁻²¹ J/m³/Hz.',
            'Hence at microwave frequencies the classical drawer census is sparse (less than one mode per m³ per Hz) and the law is still honest.',
          ],
          answer: '3.864×10⁻²¹ J/m³/Hz',
        },
        {
          q: 'Show from the mode-density formula that doubling the frequency quadruples the Rayleigh-Jeans spectral energy density (at fixed T), and verify with the 3×10¹⁴ and 6×10¹⁴ Hz census values.',
          solution: [
            'Sol. Split the scaling from the check.',
            'Take the scaling: u_RJ ∝ ν²·kT, and kT is fixed at fixed T, so u(2ν)/u(ν) = (2ν/ν)² = 4.',
            'Now, the census: g(3×10¹⁴) = 8.395×10⁴ and g(6×10¹⁴) = 3.358×10⁵ modes per m³ per Hz.',
            'Check: 3.358×10⁵ / 8.395×10⁴ = 4.000 — exactly the ν² law.',
            'Hence the doubling census certifies the quadratic growth that drives the catastrophe.',
          ],
          answer: 'u ∝ ν² so the doubling ratio is 4; the census pair 8.395×10⁴ → 3.358×10⁵ confirms it exactly',
        },
        {
          q: 'Explain why equipartition — the kT-per-mode rule — forces the total cavity energy to diverge, however large or small kT is.',
          solution: [
            'Sol. Split the product into its two factors.',
            'Take the drawer content: equipartition assigns EVERY mode the same kT, with no frequency-dependent suppression — at any nonzero T the line is flat.',
            'Now, the drawer count: g(ν) = 8πν²/c³ grows without bound, so the energy per unit frequency is 8πν²kT/c³, which also grows without bound.',
            'Integrate: U = (8πkT/3c³)·ν³ evaluated to infinity is infinite — for ANY nonzero T (and the T → 0 limit just scales the same divergence).',
            'Hence the divergence is structural: a flat energy line multiplied by a quadratic drawer census has no summit — see the figure.',
          ],
          figures: [{ svg: mod1AFig7(), caption: 'The catastrophe mechanism: equipartition\u2019s flat kT line (red) times the rising mode census diverges, while the quantum average (green, next lesson) dies exponentially and converges.' }],
          answer: 'a frequency-independent kT per mode multiplied by a ν² mode count integrates to an infinite total energy at any nonzero temperature',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A 1500 K cavity is fed the classical Rayleigh-Jeans law. Compute the energy the law demands per cubic metre in the band up to ν = 1×10¹⁵ Hz, and state what happens if the cutoff is moved to 2×10¹⁵ Hz.',
          solution: [
            'Sol. Split: the truncated integral of 8πν²kT/c³ from 0 to ν_max is (8πkT/3c³)·ν_max³.',
            'Take the prefactor at 1500 K: 8πkT/3c³ = 8π × 2.071×10⁻²⁰ / (3 × 2.6944×10²⁵) = 6.439×10⁻⁴⁵ J·s³/m³.',
            'Now, the first cutoff: U = 6.439×10⁻⁴⁵ × (10¹⁵)³ = 6.4392 J/m³.',
            'Now, the doubled cutoff: U = 6.439×10⁻⁴⁵ × (2×10¹⁵)³ = 6.4392 × 8 = 51.5135 J/m³.',
            'Hence widening the band by 2× multiplies the demanded energy by 8 — the ν³ growth that never stops; see the figure.',
          ],
          figures: [{ svg: mod1AFig5(), caption: 'The truncated Rayleigh-Jeans energy at 1500 K: 6.4392 J/m³ at a 1×10¹⁵ Hz cutoff, 51.5135 J/m³ at 2×10¹⁵ Hz — cubing the cutoff cubes the demand.' }],
          answer: '6.4392 J/m³ up to 1×10¹⁵ Hz; 51.5135 J/m³ up to 2×10¹⁵ Hz (×8 for ×2 — the ν³ divergence)',
        },
        {
          q: 'Count the electromagnetic modes per cubic metre per hertz available to a cavity at ν = 3×10¹⁴ Hz (λ ≈ 1 µm).',
          solution: [
            'Sol. Split: the mode density is g(ν) = 8πν²/c³.',
            'Take the numerator: 8π × (3×10¹⁴)² = 8π × 9×10²⁸ = 2.262×10³⁰.',
            'Now, divide by c³: 2.262×10³⁰ / 2.6944×10²⁵ = 8.395×10⁴ modes per m³ per Hz.',
            'Hence near 1 µm each cubic metre of cavity offers eighty-four thousand drawers per hertz of bandwidth — and, by the quarter-law check, this is exactly one quarter of the 6×10¹⁴ Hz census (3.358×10⁵).',
          ],
          figures: [{ svg: mod1AFig6(), caption: 'The mode parabola at work: 8.395×10⁴ modes per m³ per Hz at 3×10¹⁴ Hz is exactly one quarter of the 3.358×10⁵ at 6×10¹⁴ Hz — the ν² census.' }],
          answer: '8.395×10⁴ modes per m³ per Hz',
        },
        {
          q: 'Using the mode-density formula, show that the count of modes below a frequency ν grows as ν³, and evaluate the ratio of below-3×10¹⁴ Hz counts to below-6×10¹⁴ Hz counts.',
          solution: [
            'Sol. Split: the below-ν count is the integral of the density.',
            'Take the integral: N(<ν) = ∫₀^ν 8πν\u2019²/c³ dν\u2019 = (8π/3c³)·ν³ — a cubic growth, inherited from the volume of the label-space sphere.',
            'Now, the ratio: N(<2ν)/N(<ν) = 2³ = 8 — eight times as many modes in total below the doubled frequency.',
            'Hence density ∝ ν² while cumulative count ∝ ν³: the shell (per-frequency) grows one power slower than the sphere (cumulative), which is the whole geometric story of the catastrophe.',
          ],
          figures: [{ svg: mod1AFig6(), caption: 'The parabola again: its AREA below each frequency is the cumulative count — the shell height grows as ν², the enclosed area as ν³.' }],
          answer: 'N(<ν) = (8π/3c³)ν³ grows cubically; the below-3×10¹⁴ to below-6×10¹⁴ ratio is 1:8',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'The ultraviolet catastrophe in one argument: assemble the mode census, the equipartition rule and the integral to explain why classical physics predicted every warm object to blaze with ultraviolet light.',
          solution: [
            'Sol. Split the argument into its three classical pillars and their product.',
            'Take pillar one: the mode census g(ν) = 8πν²/c³ is pure geometry — verified, unattackable, and growing quadratically forever.',
            'Now, pillar two: equipartition assigns every mode the same average energy kT, with no high-frequency cutoff — at any nonzero temperature.',
            'Now, pillar three: multiply and integrate — U = (8πkT/3c³)·ν³ diverges, demanding infinite energy and, per unit frequency, an energy density that RISES with ν (so the emission concentrates at ever higher, ultraviolet frequencies as the band widens).',
            'Hence a world run on classical statistics would have every cavity at every temperature radiating unbounded ultraviolet power — absurd against a universe where even furnace glow is finite and cool objects stay dark.',
          ],
          answer: 'the ν² mode census × the frequency-independent kT per mode integrates to an infinite, ultraviolet-weighted total — the classical prediction every measurement refutes',
        },
        {
          q: 'The Sun\u2019s effective surface temperature is about 5778 K. Use Wien\u2019s displacement law to find its peak wavelength, and state in which band of the electromagnetic spectrum it lands.',
          solution: [
            'Sol. Split: one division of the displacement product.',
            'Take the law: λ_max = b/T with b = 2.897771955×10⁻³ m·K.',
            'Now, the numbers: λ_max = 2.897771955×10⁻³ / 5778 = 5.015×10⁻⁷ m = 501.5 nm.',
            'Hence the peak lands at 501.5 nm — green light, near the middle of the visible band: the Sun\u2019s spectrum is tuned (by temperature alone) to the window where eyes and chlorophyll later evolved to use it.',
          ],
          answer: '501.5 nm — green, in the visible band',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'The quantum denominator 1/(e^x − 1) must reduce to the classical 1/x at small x. Expand it to two correction terms and evaluate the exact value at x = 0.01, reporting how far the classical 1/x misses.',
          solution: [
            'Sol. Split the expansion from the evaluation.',
            'Take the series: 1/(e^x − 1) = 1/x − 1/2 + x/12 − … (the Bernoulli expansion, valid as x → 0).',
            'Now, the classical limit: keeping only 1/x is Rayleigh-Jeans; the −1/2 is the first quantum-flavoured correction.',
            'Now, the evaluation: e^0.01 − 1 = 0.010050167, so 1/(e^0.01 − 1) = 99.500833, while the classical 1/x gives 100.',
            'Check: the miss is 100 − 99.500833 = 0.499167 — almost exactly the predicted −1/2 = −0.5 (the x/12 term contributes +0.000833).',
            'Hence at x = 0.01 the quantum correction is half a percent — small, but measurable, and it grows as x rises: this is the tail that the far-infrared data dragged into view.',
          ],
          answer: '1/(e^x−1) = 1/x − 1/2 + x/12 − …; at x = 0.01 the exact value is 99.500833 against the classical 100 — a 0.499 deficit dominated by the −1/2 term',
        },
        {
          q: 'Historical census: place Rayleigh (1900), Jeans (1905) and Ehrenfest (1911) in the story of the classical law, stating each one\u2019s contribution in a line.',
          solution: [
            'Sol. Split the three names by their dates and their roles.',
            'Take Rayleigh first: his 1900 note derived the T-linear, ν²-scaling law by equipartition — but miscounted the mode-density constant.',
            'Now, Jeans: his 1905 paper redid the standing-wave counting carefully and supplied the 8π factor, completing the law now named Rayleigh-Jeans.',
            'Now, Ehrenfest: in 1911 he coined the name "ultraviolet catastrophe" for the divergence — a decade after Planck\u2019s quantised repair had already closed it.',
            'Hence the law was completed classically (Rayleigh + Jeans) after the quantum had been forced (1900), and named (Ehrenfest) even later — the vocabulary of a crisis always arrives after its resolution.',
          ],
          answer: 'Rayleigh 1900: the law\u2019s scaling with a miscounted constant; Jeans 1905: the correct 8π mode counting; Ehrenfest 1911: the name "ultraviolet catastrophe"',
        },
      ] },
    ] },

    { kind: 'formula', name: 'Mode density of a cavity', latex: 'g(\\nu) = \\dfrac{8\\pi\\nu^2}{c^3}', note: 'modes per m³ per Hz, both polarisations included; pure geometry, independent of the walls' },
    { kind: 'formula', name: 'Rayleigh-Jeans law', latex: 'u(\\nu, T) = \\dfrac{8\\pi\\nu^2\\, kT}{c^3}', note: 'the classical spectral energy density; exact as hν ≪ kT, divergent at high ν' },
    { kind: 'formula', name: 'Truncated classical energy', latex: 'U(\\nu_{max}) = \\dfrac{8\\pi kT}{3c^3}\\, \\nu_{max}^{3}', note: 'grows as the cube of the cutoff — the divergence made explicit (6.4392 J/m³ at 1×10¹⁵ Hz, 1500 K)' },
    { kind: 'formula', name: 'Wien displacement law', latex: '\\lambda_{max} T = b = 2.897771955\\times10^{-3}\\ \\text{m·K}', note: 'the peak slides as 1/T: 501.5 nm for the Sun (5778 K), 9.348 µm for skin (310 K)' },
  ],
}


