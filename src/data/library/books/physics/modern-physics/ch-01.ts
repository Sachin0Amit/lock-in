import type { Chapter, Lesson } from '../../../types'

/**
 * Modern Physics — chapter 1 "The Quantum Crisis" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 8, the owner's internet-research gap
 * directive, the ALL-SUBJECTS rotation slot 9: physics/modern-physics —
 * the book's FIRST written chapter; rotation slot 8 (cs/DBMS ch.1) was
 * SKIPPED on the STATE-time collision check and rejoins next cycle;
 * authored orchestrator-solo after the gateway's empty-response wall
 * killed the 4-seat launch, the run-5/6/7 precedent).
 *
 * The four seats: 1.1 'The Classical Failure' (mod1A — 60/60, the cavity
 * radiator, the mode census 3.358e5 at 6e14 Hz, the truncated divergence
 * 6.4392/51.5135 J/m^3, the far-IR rejection, key [0,1,4,2,3]); 1.2
 * 'Planck's Postulate' (mod1B — 60/60, the ladder E = nh nu, the
 * geometric-series average, the two limits, Planck's 1900 constants
 * 1.148%/2.510% below modern, key [1,2,0,3,4]); 1.3 'The Radiation Laws'
 * (mod1C — 64/64, sigma derived from the Bose integral, the 4.9651
 * bisection, the two-peak census 882.6 vs 501.5 nm, Earth's 254.031 K,
 * key [2,3,1,0,4]); 1.4 'The Curves Read' (mod1D — 60/60, the isotherm
 * family, the wall 15.986410/8.77e6, the tail 0.92200, the T^5-vs-T^4
 * reconciliation, the universal summit, key [1,4,3,0,2]).
 *
 * THE PIN REGISTER: docs/research/mod-ch01-wip/pin_check_mod1.py
 * (151/151 GREEN, run BEFORE any prose). Official ground this fire:
 * the IPhO official syllabus (ipho-new.org) and AP Physics 2 (College
 * Board — added researched this fire), the NEW-DISCIPLINE flagship
 * verification, plus the 2019-SI exact constants (h, k, c, e). The
 * assembler keeps each seat's prefixed helpers (mod1A..mod1D) and its
 * own palette consts (c1A..c1D — the DLD slate census, byte-honest);
 * the shipped lesson objects are byte-pass-through from the parts.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */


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


/* ==================================================================
 * seat B — lesson 1.2 'Planck's Postulate'
 * Modern Physics ch.1 'The Quantum Crisis' (EXAM-GAP LANE RUN 8, the
 * ALL-SUBJECTS rotation slot 9: physics/modern-physics). Authored
 * orchestrator-solo after the gateway's empty-response wall (4/4 seats
 * dead; the run-5/6/7 precedent).
 *
 * Every arithmetic fact is pinned in docs/research/mod-ch01-wip/
 * pin_check_mod1.py (146/146 GREEN, run before any prose). STUDY-NEVER-
 * REPRODUCE: every figure, Illustration, quiz item and exercise below is
 * OUR OWN.
 * ================================================================== */

/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
const c1B = {
  ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155',
  amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff', paper: '#ffffff',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1B = (v: number): number => Math.round(v * 10) / 10

const mod1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f1B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod1BDot = (x: number, y: number, color = c1B.ink, r = 3.5): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${color}"/>`

const mod1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod1BArrow = (x1: number, y1: number, x2: number, y2: number, color = c1B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod1BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1B(x2)},${r1B(y2)} ${r1B(bx + px * 4.5)},${r1B(by + py * 4.5)} ${r1B(bx - px * 4.5)},${r1B(by - py * 4.5)}" fill="${color}"/>`
}

const mod1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* pinned physics for seat B (mirrors pin_check_mod1.py) */
const hB = 6.62607015e-34
const kB = 1.380649e-23
const cB = 299792458

/* the quantum average per mode, in units of kT: x/(e^x - 1) */
const mod1BUkT = (x: number): number => x / (Math.exp(x) - 1)

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the oscillator ladder with Boltzmann populations */
const mod1BFig1 = (): string => {
  const p: string[] = []
  const x0 = 120, y0 = 210, rungW = 240
  const rungs = 5
  for (let n = 0; n < rungs; n++) {
    const y = y0 - n * 44
    p.push(mod1BLine(x0, y, x0 + rungW, y, n === 0 ? c1B.teal : c1B.green, n === 0 ? 2.8 : 2.2))
    p.push(mod1BTxt(x0 + rungW + 14, y + 4, `n = ${n}  ·  E = ${n}hν`, 11.5, c1B.tealInk, 'start'))
    // population bars (Boltzmann, x = 2 -> e^-2n): 1, 0.1353, 0.0183, 0.00248, 0.000335
    const pop = Math.exp(-2 * n)
    const bw = pop * 150
    p.push(mod1BRect(x0 + 30, y - 10, Math.max(bw, 2), 8, c1B.panel, c1B.orange, 1.4))
    if (n <= 3) p.push(mod1BTxt(x0 + 30 + Math.max(bw, 2) + 8, y - 3, n === 0 ? 'population 1' : `${pop.toExponential(4).replace('e-', '×10⁻').replace('e+', '×10')}`, 10.5, c1B.orange, 'start'))
  }
  // quantum jumps arrow
  p.push(mod1BArrow(60, 166, 60, 122, c1B.amber, 2.6))
  p.push(mod1BTxt(56, 108, 'the jump', 11, c1B.amber, 'middle'))
  p.push(mod1BTxt(56, 92, 'absorbs hν', 11, c1B.amber, 'middle'))
  p.push(mod1BTxt(56, 44, 'the rungs sit hν apart', 12, c1B.tealInk, 'start', '700'))
  p.push(mod1BTxt(56, 62, 'populations ∝ e⁻ⁿˣ per rung', 11, c1B.mid, 'start'))
  return mod1BSvg(560, 236, "The quantised oscillator ladder with Boltzmann populations shrinking as e to the minus n x", p)
}

/* Fig 2 — the geometric-series average: weighted rungs vs the classical flat kT */
const mod1BFig2 = (): string => {
  const p: string[] = []
  const x0 = 90, y0 = 196, Wp = 470
  const xs = [0, 1, 2, 3, 4, 5]
  const barW = 52
  for (const x of xs) {
    const gx = x0 + x * (Wp / 5)
    const qU = mod1BUkT(x === 0 ? 0.001 : x) // x=0 means kT/1... handle limit as 1 (classical)
    const qH = (x === 0 ? 1 : qU) * 120
    const kH = 120
    p.push(mod1BRect(gx - barW / 2, y0 - qH, barW, qH, c1B.panel, c1B.green, 2))
    p.push(mod1BRect(gx - barW / 2, y0 - kH - 12, barW, 3, c1B.red, c1B.red, 1.6))
    p.push(mod1BTxt(gx, y0 + 18, x === 0 ? '→0' : `${x}`, 11.5, c1B.mid))
    if (x > 0) p.push(mod1BTxt(gx, y0 - qH - 8, qU.toFixed(4), 10.5, c1B.green, 'middle'))
  }
  p.push(mod1BTxt(x0 + Wp / 2, 28, '⟨E⟩/kT = x/(eˣ−1) — the quantum bars vs the classical red line at 1', 12, c1B.tealInk, 'middle', '700'))
  p.push(mod1BTxt(x0 - 24, y0 - 108, '⟨E⟩/kT', 11.5, c1B.ink, 'end'))
  p.push(mod1BTxt(x0 + Wp / 2, y0 + 40, 'x = hν/kT', 11.5, c1B.ink, 'middle'))
  p.push(mod1BTxt(x0 + 8, y0 - 132, 'red line: classical equipartition (⟨E⟩ = kT)', 11, c1B.red, 'start'))
  p.push(mod1BTxt(x0 + 8, y0 - 148, 'green bars: the quantum average — kisses kT at small x, dies exponentially at large x', 11, c1B.green, 'start'))
  return mod1BSvg(600, 246, 'The quantum mean energy per mode against the classical flat kT line', p)
}

/* Fig 3 — the three-regime map of the Planck distribution */
const mod1BFig3 = (): string => {
  const p: string[] = []
  const x0 = 70, y0 = 200, Wp = 560, Hp = 140
  // regimes shading: RJ (x<0.5), Planck core, Wien (x>5) on a log x-axis from 0.01 to 100
  const lx = (x: number): number => x0 + ((Math.log10(x) - Math.log10(0.01)) / (Math.log10(100) - Math.log10(0.01))) * Wp
  p.push(mod1BRect(lx(0.01), y0 - Hp, lx(0.5) - lx(0.01), Hp, c1B.panel, 'none', 0))
  p.push(mod1BRect(lx(5), y0 - Hp, lx(100) - lx(5), Hp, c1B.panel, 'none', 0))
  // the curve U/kT on the log axis
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const x = Math.pow(10, Math.log10(0.01) + (i / 90) * (Math.log10(100) - Math.log10(0.01)))
    pts.push(`${r1B(lx(x))},${r1B(y0 - mod1BUkT(x) * Hp)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1B.green}" stroke-width="2.8"/>`)
  // the classical limit line at 1
  p.push(mod1BLine(lx(0.01), y0 - 120, lx(0.5), y0 - 120, c1B.red, 2.6, '6 4'))
  p.push(mod1BLine(lx(5), y0 - 120, lx(100), y0 - 120, c1B.amber, 2.6, '6 4'))
  p.push(mod1BTxt(lx(0.05), y0 - 132, 'RJ limit: kT per mode (flat)', 11.5, c1B.red, 'middle'))
  p.push(mod1BTxt(lx(30), y0 - 132, 'Wien limit: x·e⁻ˣ (dies)', 11.5, c1B.amber, 'middle'))
  p.push(mod1BTxt(lx(2), y0 + 22, 'x = hν/kT (log axis)', 11.5, c1B.ink, 'middle'))
  p.push(mod1BTxt(lx(1.6), y0 - 60, 'one curve, both limits', 12, c1B.tealInk, 'middle', '700'))
  for (const x of [0.01, 0.1, 1, 10, 100]) {
    p.push(mod1BLine(lx(x), y0, lx(x), y0 + 6, c1B.mid, 1.6))
    p.push(mod1BTxt(lx(x), y0 + 38, `${x}`, 10.5, c1B.mid))
  }
  return mod1BSvg(660, 240, 'The three regimes of the Planck average: classical flat, quantum turnover, Wien exponential', p)
}

/* Fig 4 — the interpolation join: Wien and equipartition held hostage */
const mod1BFig4 = (): string => {
  const p: string[] = []
  const W = 740, H = 240
  const panels: Array<{ x: number; title: string; sub: string; note: string; color: string }> = [
    { x: 14, title: 'SMALL x (far infrared)', sub: '1/(eˣ−1) → 1/x − 1/2', note: 'at x = 0.01: 99.500833 vs the classical 100', color: c1B.red },
    { x: 384, title: 'LARGE x (near ultraviolet)', sub: '1/(eˣ−1) → e⁻ˣ', note: 'at x = 20: 1/(e²⁰−1) = e⁻²⁰ to 8 digits', color: c1B.amber },
  ]
  for (const pn of panels) {
    p.push(mod1BTxt(pn.x + 168, 30, pn.title, 12.5, c1B.tealInk, 'middle', '700'))
    p.push(mod1BTxt(pn.x + 168, 50, pn.sub, 12, pn.color, 'middle'))
    p.push(mod1BTxt(pn.x + 168, 70, pn.note, 11, c1B.mid, 'middle'))
    p.push(mod1BRect(pn.x + 20, 92, 296, 108, c1B.paper, c1B.sep, 1.6))
  }
  // left panel: the series expansion
  const lxL = (x: number): number => 34 + ((x - 0.005) / (0.055 - 0.005)) * 250
  const lyL = (v: number): number => 192 - (v / 105) * 84
  p.push(mod1BLine(34, 192, 314, 192, c1B.ink, 2))
  const ptsL: string[] = []
  for (let i = 0; i <= 40; i++) {
    const x = 0.005 + (i / 40) * 0.05
    ptsL.push(`${r1B(lxL(x))},${r1B(lyL(1 / x))}`)
  }
  p.push(`<polyline points="${ptsL.join(' ')}" fill="none" stroke="${c1B.red}" stroke-width="2.4"/>`)
  const ptsL2: string[] = []
  for (let i = 0; i <= 40; i++) {
    const x = 0.005 + (i / 40) * 0.05
    ptsL2.push(`${r1B(lxL(x))},${r1B(lyL(1 / (Math.exp(x) - 1)))}`)
  }
  p.push(`<polyline points="${ptsL2.join(' ')}" fill="none" stroke="${c1B.green}" stroke-width="2.4"/>`)
  p.push(mod1BTxt(46, 116, 'red: 1/x (classical)', 11, c1B.red, 'start'))
  p.push(mod1BTxt(46, 134, 'green: the exact quantum join', 11, c1B.green, 'start'))
  // right panel: the exponential side
  const lxR = (x: number): number => 404 + ((x - 5) / (30 - 5)) * 250
  const lyR = (v: number): number => 192 - (v / 0.02) * 84
  p.push(mod1BLine(404, 192, 684, 192, c1B.ink, 2))
  const ptsR: string[] = []
  for (let i = 0; i <= 40; i++) {
    const x = 5 + (i / 40) * 25
    ptsR.push(`${r1B(lxR(x))},${r1B(lyR(Math.exp(-x)))}`)
  }
  p.push(`<polyline points="${ptsR.join(' ')}" fill="none" stroke="${c1B.amber}" stroke-width="2.4"/>`)
  p.push(mod1BTxt(416, 116, 'the exponential death: e⁻ˣ', 11, c1B.amber, 'start'))
  p.push(mod1BTxt(416, 134, 'Wien\u2019s 1896 law lives here', 11, c1B.mid, 'start'))
  return mod1BSvg(W, H, 'The two limits of the quantum denominator: the classical 1/x join and the Wien exponential death', p)
}


/* Sol-fig builders (used inside exercise solution figures) */

/* Sol Fig A — the Boltzmann population census at x = 2 */
const mod1BFig5 = (): string => {
  const p: string[] = []
  const x0 = 110, y0 = 200
  const pops = [1, Math.exp(-2), Math.exp(-4), Math.exp(-6)]
  const labels = ['n = 0', 'n = 1', 'n = 2', 'n = 3']
  for (let i = 0; i < 4; i++) {
    const gx = x0 + i * 120
    const bh = Math.max(pops[i] * 140, 1.5)
    p.push(mod1BRect(gx - 30, y0 - bh, 60, bh, c1B.panel, c1B.green, 2))
    p.push(mod1BTxt(gx, y0 + 18, labels[i], 11.5, c1B.mid))
    p.push(mod1BTxt(gx, y0 - bh - 10, i === 0 ? '1' : pops[i].toPrecision(6).replace(/0+$/, ''), 11, c1B.orange))
  }
  p.push(mod1BTxt(320, 44, 'populations at x = 2: each rung holds e⁻² of the one below', 12.5, c1B.tealInk, 'middle', '700'))
  p.push(mod1BTxt(320, 64, 'P(2)/P(0) = e⁻⁴ = 0.01831564 — the second rung holds under 2 percent', 11.5, c1B.orange, 'middle'))
  p.push(mod1BTxt(320, 226, 'the exponential starvation that keeps high-frequency modes unfunded', 11, c1B.mid, 'middle'))
  return mod1BSvg(640, 240, 'The Boltzmann population census on the quantised ladder at x = 2', p)
}

/* Sol Fig B — the geometric-series average, bars against the closed form */
const mod1BFig6 = (): string => {
  const p: string[] = []
  const x0 = 90, y0 = 196, Wp = 470
  for (const x of [0.1, 1, 2, 3, 4, 5]) {
    const gx = x0 + ([0.1, 1, 2, 3, 4, 5].indexOf(x)) * (Wp / 5)
    const qU = mod1BUkT(x)
    const qH = qU * 120
    p.push(mod1BRect(gx - 26, y0 - qH, 52, qH, c1B.panel, c1B.green, 2))
    p.push(mod1BTxt(gx, y0 + 18, `${x}`, 11.5, c1B.mid))
    p.push(mod1BTxt(gx, y0 - qH - 8, qU.toFixed(4), 10.5, c1B.green, 'middle'))
  }
  p.push(mod1BLine(x0 - 10, y0 - 120, x0 + Wp + 10, y0 - 120, c1B.red, 2.4, '6 4'))
  p.push(mod1BTxt(x0 + Wp + 12, y0 - 116, 'classical 1', 11, c1B.red, 'start'))
  p.push(mod1BTxt(x0 + Wp / 2, 44, '⟨E⟩/kT = x/(eˣ−1): 0.9508 at x = 0.1 down to 0.1572 at x = 3', 12, c1B.tealInk, 'middle', '700'))
  p.push(mod1BTxt(x0 - 30, y0 - 108, '⟨E⟩/kT', 11.5, c1B.ink, 'end'))
  p.push(mod1BTxt(x0 + Wp / 2, y0 + 40, 'x = hν/kT', 11.5, c1B.ink, 'middle'))
  return mod1BSvg(600, 246, 'The quantum funding bars against the classical line', p)
}

/* Sol Fig C — the regime map with the three census temperatures marked */
const mod1BFig7 = (): string => {
  const p: string[] = []
  const x0 = 70, y0 = 200, Wp = 560, Hp = 140
  const lx = (x: number): number => x0 + ((Math.log10(x) - Math.log10(0.01)) / (Math.log10(100) - Math.log10(0.01))) * Wp
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const x = Math.pow(10, Math.log10(0.01) + (i / 90) * (Math.log10(100) - Math.log10(0.01)))
    pts.push(`${r1B(lx(x))},${r1B(y0 - mod1BUkT(x) * Hp)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1B.green}" stroke-width="2.8"/>`)
  p.push(mod1BLine(lx(0.01), y0 - 120, lx(0.5), y0 - 120, c1B.red, 2.2, '6 4'))
  p.push(mod1BLine(lx(5), y0 - 120, lx(100), y0 - 120, c1B.amber, 2.2, '6 4'))
  // the three working temperatures at 6e14 Hz: x = 19.197 (1500 K), 9.598 (3000 K), 4.984 (5778 K)
  for (const [x, lbl] of [[19.196972, '1500 K'], [9.598486, '3000 K'], [4.983638, '5778 K']] as Array<[number, string]>) {
    p.push(mod1BDot(lx(x), y0 - mod1BUkT(x) * Hp, c1B.orange, 4.5))
    p.push(mod1BTxt(lx(x) + 6, y0 - mod1BUkT(x) * Hp - 12, `${lbl}: x = ${x.toFixed(3)}`, 10.5, c1B.orange, 'start'))
  }
  p.push(mod1BTxt(lx(0.05), y0 - 132, 'RJ limit (flat kT)', 11.5, c1B.red, 'middle'))
  p.push(mod1BTxt(lx(28), y0 - 132, 'Wien limit (e⁻ˣ)', 11.5, c1B.amber, 'middle'))
  p.push(mod1BTxt(x0 + Wp / 2, y0 + 40, 'x = hν/kT (log axis) — the ruler that organises every spectrum', 11.5, c1B.ink, 'middle'))
  return mod1BSvg(660, 240, 'The regime map with the three census temperatures marked at 6e14 Hz', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/* ==================================================================
 * seat C — lesson 1.3 'The Radiation Laws'
 * Modern Physics ch.1 'The Quantum Crisis' (EXAM-GAP LANE RUN 8, the
 * ALL-SUBJECTS rotation slot 9: physics/modern-physics). Authored
 * orchestrator-solo after the gateway's empty-response wall (4/4 seats
 * dead; the run-5/6/7 precedent).
 *
 * Every arithmetic fact is pinned in docs/research/mod-ch01-wip/
 * pin_check_mod1.py (150/150 GREEN, run before any prose).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
const c1C = {
  ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155',
  amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff', paper: '#ffffff',
}
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1C = (v: number): number => Math.round(v * 10) / 10

const mod1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1C(x)}" y="${r1C(y)}" font-family="${f1C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod1CDot = (x: number, y: number, color = c1C.ink, r = 3.5): string =>
  `<circle cx="${r1C(x)}" cy="${r1C(y)}" r="${r}" fill="${color}"/>`

const mod1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod1CArrow = (x1: number, y1: number, x2: number, y2: number, color = c1C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod1CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1C(x2)},${r1C(y2)} ${r1C(bx + px * 4.5)},${r1C(by + py * 4.5)} ${r1C(bx - px * 4.5)},${r1C(by - py * 4.5)}" fill="${color}"/>`
}

const mod1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* pinned physics for seat C (mirrors pin_check_mod1.py) */
const hC = 6.62607015e-34
const kC = 1.380649e-23
const cC = 299792458
const eC = 1.602176634e-19
const SIGMA_C = 5.670374419e-8
const B_C = 2.897771955e-3
const A_C = 7.565733250280555e-16

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the sigma T^4 growth curve with the pinned census points */
const mod1CFig1 = (): string => {
  const p: string[] = []
  const W = 720, H = 260, x0 = 76, y0 = 212, Wp = 580, Hp = 160
  const Tm = 700
  const flux = (T: number): number => SIGMA_C * T * T * T * T
  const gx = (T: number): number => x0 + (T / Tm) * Wp
  const gy = (f: number): number => y0 - (f / flux(Tm)) * Hp
  // axes
  p.push(mod1CArrow(x0, y0, x0 + Wp + 22, y0, c1C.ink, 2.2))
  p.push(mod1CArrow(x0, y0, x0, y0 - Hp - 18, c1C.ink, 2.2))
  p.push(mod1CTxt(x0, y0 + 40, 'temperature (K)', 11.5, c1C.ink, 'start'))
  p.push(mod1CTxt(x0 - 12, y0 - Hp - 6, 'σT⁴ (W/m²)', 11.5, c1C.ink, 'end'))
  const pts: string[] = []
  for (let i = 0; i <= 70; i++) {
    const T = (i / 70) * Tm
    pts.push(`${r1C(gx(T))},${r1C(gy(flux(T)))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1C.green}" stroke-width="2.8"/>`)
  for (const [T, lbl] of [[300, '300 K → 459.30'], [400, '400 K → 1451.6'], [600, '600 K → 7348.8']] as Array<[number, string]>) {
    p.push(mod1CDot(gx(T), gy(flux(T)), c1C.orange, 4.5))
    p.push(mod1CLine(gx(T), gy(flux(T)), gx(T) + 16, gy(flux(T)) - 24, c1C.orange, 1.4))
    p.push(mod1CTxt(T === 300 ? gx(T) - 16 : gx(T) + 20, gy(flux(T)) - (T === 300 ? 10 : 28), lbl, 11, c1C.orange, T === 300 ? 'end' : 'start'))
  }
  // the T^4 note
  p.push(mod1CTxt(340, 50, 'the Stefan-Boltzmann law: flux = σT⁴', 12.5, c1C.tealInk, 'middle', '700'))
  p.push(mod1CTxt(340, 70, 'double T ⇒ sixteen times the flux (the 300→600 K arrow)', 11, c1C.mid, 'middle'))
  p.push(mod1CArrow(gx(300), gy(flux(300)) + 6, gx(600), gy(flux(300)) + 6, c1C.teal, 2))
  p.push(mod1CTxt(gx(450), gy(flux(300)) + 24, '×16', 11.5, c1C.teal, 'middle'))
  for (const T of [100, 200, 300, 400, 500, 600, 700]) {
    p.push(mod1CLine(gx(T), y0, gx(T), y0 + 6, c1C.mid, 1.5))
    p.push(mod1CTxt(gx(T), y0 + 22, `${T}`, 10.5, c1C.mid))
  }
  return mod1CSvg(W, H, 'The Stefan-Boltzmann growth of radiated flux with temperature', p)
}

/* Fig 2 — the Wien hyperbola with the five pinned bodies */
const mod1CFig2 = (): string => {
  const p: string[] = []
  const W = 760, H = 270, x0 = 80, y0 = 220, Wp = 620, Hp = 150
  const lamMin = 2.4e-7, lamMax = 1.3e-2
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const ly = (T: number): number => y0 - ((Math.log10(T) - Math.log10(2)) / (Math.log10(11000) - Math.log10(2))) * Hp
  // the hyperbola lam = b/T (draw as T = b/lam)
  const pts: string[] = []
  for (let i = 0; i <= 110; i++) {
    const lam = Math.pow(10, Math.log10(lamMin) + (i / 110) * (Math.log10(lamMax) - Math.log10(lamMin)))
    const T = B_C / lam
    if (T >= 2 && T <= 11000) pts.push(`${r1C(lx(lam))},${r1C(ly(T))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1C.green}" stroke-width="2.8"/>`)
  p.push(mod1CTxt(400, 24, 'the displacement hyperbola: λ_max T = b = 2.897771955×10⁻³ m·K', 12.5, c1C.tealInk, 'middle', '700'))
  const bodies: Array<[number, number, string]> = [
    [9940, 2.91526e-7, 'Sirius A (9940 K)'],
    [5778, 5.015182e-7, 'Sun (5778 K)'],
    [2700, 1.07325e-6, 'filament (2700 K)'],
    [310, 9.347651e-6, 'skin (310 K)'],
    [2.72548, 1.063215e-3, 'CMB (2.72548 K)'],
  ]
  for (const [T, lam, lbl] of bodies) {
    p.push(mod1CDot(lx(lam), ly(T), c1C.orange, 4.5))
    p.push(mod1CTxt(lx(lam) + 8, T === 9940 ? ly(T) - 24 : ly(T) - 10, lbl, 10.5, c1C.orange, 'start'))
  }
  p.push(mod1CArrow(x0, y0, x0 + Wp + 20, y0, c1C.ink, 2.2))
  p.push(mod1CArrow(x0, y0, x0, y0 - Hp - 14, c1C.ink, 2.2))
  p.push(mod1CTxt(x0 + Wp + 16, y0 + 22, 'λ_max (m, log)', 11.5, c1C.ink, 'end'))
  p.push(mod1CTxt(x0 - 12, y0 - Hp - 2, 'T (K)', 11.5, c1C.ink, 'end'))
  for (const [lam, lbl] of [[5e-7, '500 nm'], [1e-6, '1 µm'], [1e-5, '10 µm'], [1e-3, '1 mm']] as Array<[number, string]>) {
    p.push(mod1CLine(lx(lam), y0, lx(lam), y0 + 6, c1C.mid, 1.5))
    p.push(mod1CTxt(lx(lam), y0 + 22, lbl, 10.5, c1C.mid))
  }
  return mod1CSvg(W, H, 'The Wien displacement hyperbola carrying every hot body from Sirius to the CMB', p)
}

/* Fig 3 — the two-peak census: nu_max vs lambda_max at 5778 K */
const mod1CFig3 = (): string => {
  const p: string[] = []
  const W = 760, H = 250
  // left: u(nu) peak at 3.39684e14 Hz; right: u(lambda) peak at 501.5 nm; shared T band
  const x0L = 46, y0L = 200, WpL = 300, HpL = 116
  const nuMin = 1e14, nuMax = 1.4e15
  const lxL = (nu: number): number => x0L + ((Math.log10(nu) - Math.log10(nuMin)) / (Math.log10(nuMax) - Math.log10(nuMin))) * WpL
  const uNuMax = (() => {
    let best = 0
    for (let i = 1; i < 120; i++) {
      const nu = nuMin * Math.pow(nuMax / nuMin, i / 120)
      const x = hC * nu / (kC * 5778)
      const u = 8 * Math.PI * hC * Math.pow(nu, 3) / Math.pow(cC, 3) / (Math.exp(x) - 1)
      if (u > best) best = u
    }
    return best
  })()
  const lyL = (u: number): number => y0L - (u / uNuMax) * HpL * 0.88
  p.push(mod1CArrow(x0L, y0L, x0L + WpL + 12, y0L, c1C.ink, 2))
  p.push(mod1CArrow(x0L, y0L, x0L, y0L - HpL - 10, c1C.ink, 2))
  const ptsL: string[] = []
  for (let i = 1; i <= 110; i++) {
    const nu = nuMin * Math.pow(nuMax / nuMin, i / 110)
    const x = hC * nu / (kC * 5778)
    const u = 8 * Math.PI * hC * Math.pow(nu, 3) / Math.pow(cC, 3) / (Math.exp(x) - 1)
    ptsL.push(`${r1C(lxL(nu))},${r1C(lyL(u))}`)
  }
  p.push(`<polyline points="${ptsL.join(' ')}" fill="none" stroke="${c1C.green}" stroke-width="2.6"/>`)
  p.push(mod1CDot(lxL(3.39684e14), lyL(uNuMax), c1C.orange, 4.5))
  p.push(mod1CTxt(lxL(3.39684e14), lyL(uNuMax) - 12, 'ν_max = 3.39684×10¹⁴ Hz', 11, c1C.orange, 'middle'))
  p.push(mod1CTxt(x0L + WpL / 2, y0L + 22, 'u(ν) at 5778 K — peak at ν_max', 11, c1C.ink, 'middle'))
  // right panel: u(lambda)
  const x0R = 420, y0R = 200, WpR = 300, HpR = 116
  const lamMin = 2e-7, lamMax = 3e-6
  const lxR = (lam: number): number => x0R + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * WpR
  const uLamMax = (() => {
    let best = 0
    for (let i = 1; i < 120; i++) {
      const lam = lamMin * Math.pow(lamMax / lamMin, i / 120)
      const x = (hC * cC / kC) / (lam * 5778)
      const u = 8 * Math.PI * hC * cC / Math.pow(lam, 5) / (Math.exp(x) - 1)
      if (u > best) best = u
    }
    return best
  })()
  const lyR = (u: number): number => y0R - (u / uLamMax) * HpR * 0.88
  p.push(mod1CArrow(x0R, y0R, x0R + WpR + 12, y0R, c1C.ink, 2))
  p.push(mod1CArrow(x0R, y0R, x0R, y0R - HpR - 10, c1C.ink, 2))
  const ptsR: string[] = []
  for (let i = 1; i <= 110; i++) {
    const lam = lamMin * Math.pow(lamMax / lamMin, i / 110)
    const x = (hC * cC / kC) / (lam * 5778)
    const u = 8 * Math.PI * hC * cC / Math.pow(lam, 5) / (Math.exp(x) - 1)
    ptsR.push(`${r1C(lxR(lam))},${r1C(lyR(u))}`)
  }
  p.push(`<polyline points="${ptsR.join(' ')}" fill="none" stroke="${c1C.green}" stroke-width="2.6"/>`)
  p.push(mod1CDot(lxR(5.015182e-7), lyR(uLamMax), c1C.orange, 4.5))
  p.push(mod1CTxt(lxR(5.015182e-7), lyR(uLamMax) - 12, 'λ_max = 501.5 nm', 11, c1C.orange, 'middle'))
  p.push(mod1CTxt(x0R + WpR / 2, y0R + 22, 'u(λ) at 5778 K — peak at λ_max', 11, c1C.ink, 'middle'))
  // the mismatch banner
  p.push(mod1CTxt(380, 44, 'the two peaks do NOT correspond: c/ν_max = 882.6 nm ≠ 501.5 nm', 12.5, c1C.tealInk, 'middle', '700'))
  p.push(mod1CTxt(380, 62, 'the peaks differ because the variable changes (per-Hz vs per-λ densities)', 11, c1C.mid, 'middle'))
  return mod1CSvg(W, H, 'The frequency-form and wavelength-form spectra of the Sun peak at different coordinates', p)
}

/* Fig 4 — the Earth energy balance at 254.031 K */
const mod1CFig4 = (): string => {
  const p: string[] = []
  // the sun
  p.push(`<circle cx="90" cy="120" r="34" fill="${c1C.panel}" stroke="${c1C.amber}" stroke-width="2.6"/>`)
  p.push(mod1CTxt(90, 116, 'SUN', 12.5, c1C.tealInk, 'middle', '700'))
  p.push(mod1CTxt(90, 132, '5778 K', 11, c1C.amber, 'middle'))
  // rays to earth
  for (const dy of [-34, -12, 10, 32]) p.push(mod1CArrow(130, 120 + dy * 0.6, 330, 120 + dy, c1C.amber, 2.2))
  p.push(mod1CTxt(210, 22, 'intercepted: S = 1361 W/m² over the disc πR²', 11.5, c1C.amber, 'middle'))
  p.push(mod1CTxt(210, 38, 'πR²S = 1.73545×10¹⁷ W', 11.5, c1C.tealInk, 'middle', '700'))
  // the earth
  p.push(`<circle cx="430" cy="120" r="52" fill="${c1C.panel}" stroke="${c1C.green}" stroke-width="2.6"/>`)
  p.push(mod1CTxt(430, 116, 'EARTH', 12.5, c1C.tealInk, 'middle', '700'))
  p.push(mod1CTxt(430, 132, 'T_eff = 254.031 K', 11.5, c1C.orange, 'middle'))
  // albedo reflection
  p.push(mod1CArrow(392, 88, 340, 64, c1C.mid, 2))
  p.push(mod1CTxt(250, 60, 'reflected: A = 0.306', 11, c1C.mid, 'middle'))
  // re-radiation arrows
  for (const dy of [-40, 0, 40]) p.push(mod1CArrow(470 + Math.abs(dy) * 0.15, 120 + dy, 620 + Math.abs(dy) * 0.3, 120 + dy * 1.5, c1C.red, 2.2))
  p.push(mod1CTxt(578, 196, 're-radiated: σT⁴ over the sphere 4πR²', 11.5, c1C.red, 'middle'))
  p.push(mod1CTxt(575, 214, 'balance: [S(1−A)/4σ]^¼ = 254.031 K', 11.5, c1C.tealInk, 'middle'))
  // the no-albedo comparison
  p.push(mod1CTxt(575, 232, 'without clouds/ice (A = 0): 278.321 K', 11, c1C.mid, 'middle'))
  return mod1CSvg(700, 246, 'The planetary energy balance that fixes the effective radiating temperature of Earth', p)
}

/* Sol-fig builders (used inside exercise solution figures) */

/* Sol Fig A — the flux ratio census: 300 K vs 600 K (x16) */
const mod1CFig5 = (): string => {
  const p: string[] = []
  const bars: Array<[string, number]> = [['300 K', SIGMA_C * 300 ** 4], ['400 K', SIGMA_C * 400 ** 4], ['600 K', SIGMA_C * 600 ** 4]]
  const top = bars[2][1]
  const x0 = 130, y0 = 200
  for (let i = 0; i < 3; i++) {
    const gx = x0 + i * 150
    const bh = (bars[i][1] / top) * 140
    p.push(mod1CRect(gx - 45, y0 - bh, 90, bh, c1C.panel, c1C.green, 2.2))
    p.push(mod1CTxt(gx, y0 + 18, bars[i][0], 11.5, c1C.mid))
    p.push(mod1CTxt(gx, y0 - bh - 10, bars[i][1] < 1000 ? `${bars[i][1].toFixed(1)} W/m²` : `${(bars[i][1] / 1000).toFixed(1)} kW/m²`, 11, c1C.orange))
  }
  p.push(mod1CArrow(x0 + 45, y0 - (bars[0][1] / top) * 140 - 28, x0 + 105, y0 - (bars[2][1] / top) * 140 - 28, c1C.teal, 2.4))
  p.push(mod1CTxt(x0 + 75, y0 - (bars[2][1] / top) * 140 - 40, '300→600 K: ×16', 11.5, c1C.teal, 'middle'))
  p.push(mod1CTxt(320, 44, 'the T⁴ census: 459.3 → 1451.6 → 7348.8 W/m²', 12.5, c1C.tealInk, 'middle', '700'))
  p.push(mod1CTxt(320, 64, '2⁴ = 16 exactly — the fourth power the integration of lesson 1.2\u2019s law delivers', 11, c1C.mid, 'middle'))
  return mod1CSvg(640, 236, 'The radiated flux at three temperatures showing the exact sixteen-fold doubling census', p)
}

/* Sol Fig B — the displacement hyperbola read as one division */
const mod1CFig6 = (): string => {
  const p: string[] = []
  const W = 660, H = 220, x0 = 70, y0 = 170, Wp = 540, Hp = 110
  const lamMin = 2.4e-7, lamMax = 6e-6
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const ly = (T: number): number => y0 - ((T - 300) / (10600)) * Hp
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const lam = Math.pow(10, Math.log10(lamMin) + (i / 90) * (Math.log10(lamMax) - Math.log10(lamMin)))
    const T = B_C / lam
    if (T >= 300 && T <= 10900) pts.push(`${r1C(lx(lam))},${r1C(ly(T))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1C.green}" stroke-width="2.6"/>`)
  for (const [T, lam, lbl] of [[5778, B_C / 5778, 'Sun: 501.5 nm'], [1450, B_C / 1450, 'furnace: 1.998 µm'], [300, B_C / 300, 'room: 9.659 µm']] as Array<[number, number, string]>) {
    p.push(mod1CDot(lx(lam), ly(T), c1C.orange, 4.5))
    p.push(mod1CTxt(lx(lam) + 6, ly(T) - 10, lbl, 10.5, c1C.orange, 'start'))
  }
  p.push(mod1CArrow(x0, y0, x0 + Wp + 16, y0, c1C.ink, 2))
  p.push(mod1CArrow(x0, y0, x0, y0 - Hp - 10, c1C.ink, 2))
  p.push(mod1CTxt(x0 + Wp + 14, y0 + 20, 'λ_max', 11.5, c1C.ink, 'end'))
  p.push(mod1CTxt(x0 - 10, y0 - Hp - 2, 'T (K)', 11.5, c1C.ink, 'end'))
  p.push(mod1CTxt(330, 40, 'one division per body: λ_max = 2.897771955×10⁻³ / T', 12.5, c1C.tealInk, 'middle', '700'))
  return mod1CSvg(W, H, 'The displacement hyperbola as a one-division instrument with three bodies read off it', p)
}

/* Sol Fig C — the Earth energy-balance arithmetic panel */
const mod1CFig7 = (): string => {
  const p: string[] = []
  const rows = [
    ['intercepted power', 'πR²S = π × (6.371×10⁶)² × 1361', '1.73545×10¹⁷ W'],
    ['absorbed (A = 0.306)', '(1 − A) × intercepted', '1.20445×10¹⁷ W'],
    ['re-radiated at balance', '4πR² σ T⁴ = absorbed', 'the same, at T_eff'],
    ['T_eff', '[S(1−A)/(4σ)]^¼', '254.031 K'],
    ['T_eff with A = 0', '[S/(4σ)]^¼', '278.321 K'],
  ]
  let y = 56
  p.push(mod1CTxt(330, 34, 'the ledger that fixes Earth\u2019s radiating temperature', 12.5, c1C.tealInk, 'middle', '700'))
  for (const [a, b, c] of rows) {
    p.push(mod1CRect(30, y - 16, 600, 30, c1C.paper, c1C.sep, 1.4))
    p.push(mod1CTxt(44, y + 4, a, 11.5, c1C.tealInk, 'start'))
    p.push(mod1CTxt(300, y + 4, b, 11.5, c1C.ink, 'start'))
    p.push(mod1CTxt(614, y + 4, c, 11.5, c1C.orange, 'end'))
    y += 36
  }
  p.push(mod1CTxt(330, y + 16, 'the 24.29 K gap between the two last rows is the greenhouse\u2019s headline number', 11, c1C.mid, 'middle'))
  return mod1CSvg(660, y + 34, 'The step-by-step energy-balance ledger for the planetary equilibrium temperature', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/* ==================================================================
 * seat D — lesson 1.4 'The Curves Read'
 * Modern Physics ch.1 'The Quantum Crisis' (EXAM-GAP LANE RUN 8, the
 * ALL-SUBJECTS rotation slot 9: physics/modern-physics). Authored
 * orchestrator-solo after the gateway's empty-response wall (4/4 seats
 * dead; the run-5/6/7 precedent).
 *
 * Every arithmetic fact is pinned in docs/research/mod-ch01-wip/
 * pin_check_mod1.py (151/151 GREEN, run before any prose).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* seat D palette + font (the DLD slate census — 11 library-wide hexes) */
const c1D = {
  ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155',
  amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff', paper: '#ffffff',
}
const f1D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1D = (v: number): number => Math.round(v * 10) / 10

const mod1DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1D(x)}" y="${r1D(y)}" font-family="${f1D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod1DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1D.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1D(x1)}" y1="${r1D(y1)}" x2="${r1D(x2)}" y2="${r1D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod1DDot = (x: number, y: number, color = c1D.ink, r = 3.5): string =>
  `<circle cx="${r1D(x)}" cy="${r1D(y)}" r="${r}" fill="${color}"/>`

const mod1DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod1DArrow = (x1: number, y1: number, x2: number, y2: number, color = c1D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod1DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1D(x2)},${r1D(y2)} ${r1D(bx + px * 4.5)},${r1D(by + py * 4.5)} ${r1D(bx - px * 4.5)},${r1D(by - py * 4.5)}" fill="${color}"/>`
}

const mod1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* pinned physics for seat D (mirrors pin_check_mod1.py) */
const hD = 6.62607015e-34
const kD = 1.380649e-23
const cD = 299792458
const c2D = 1.438776877e-2 // hc/k, m K
const B_D = 2.897771955e-3
const A_D = 7.565733250280555e-16

/* the wavelength-form Planck function (the curves THIS lesson reads) */
const mod1DPlanck = (lam: number, T: number): number => {
  const x = c2D / (lam * T)
  if (x > 200) return 0
  return 8 * Math.PI * hD * cD / Math.pow(lam, 5) / (Math.exp(x) - 1)
}
const mod1DRJ = (lam: number, T: number): number => 8 * Math.PI * kD * T / Math.pow(lam, 4)

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the isotherm family at 3000/4000/5778 K with the peak trace */
const mod1DFig1 = (): string => {
  const p: string[] = []
  const W = 760, H = 280, x0 = 70, y0 = 232, Wp = 640, Hp = 170
  const lamMin = 2e-7, lamMax = 2.6e-6
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const uTop = mod1DPlanck(B_D / 5778, 5778)
  const ly = (u: number): number => y0 - (u / uTop) * Hp
  p.push(mod1DArrow(x0, y0, x0 + Wp + 18, y0, c1D.ink, 2.2))
  p.push(mod1DArrow(x0, y0, x0, y0 - Hp - 14, c1D.ink, 2.2))
  p.push(mod1DTxt(x0 + Wp + 14, y0 + 22, 'λ (m, log)', 11.5, c1D.ink, 'end'))
  p.push(mod1DTxt(x0 - 12, y0 - Hp - 2, 'u_λ', 11.5, c1D.ink, 'end'))
  // three isotherms
  for (const [T, col] of [[3000, c1D.amber], [4000, c1D.teal], [5778, c1D.green]] as Array<[number, string]>) {
    const pts: string[] = []
    for (let i = 1; i <= 130; i++) {
      const lam = Math.pow(10, Math.log10(lamMin) + (i / 130) * (Math.log10(lamMax) - Math.log10(lamMin)))
      const u = mod1DPlanck(lam, T)
      if (u <= uTop * 1.02) pts.push(`${r1D(lx(lam))},${r1D(ly(u))}`)
    }
    p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.6"/>`)
    const lamPeak = B_D / T
    p.push(mod1DDot(lx(lamPeak), ly(mod1DPlanck(lamPeak, T)), c1D.orange, 4))
  }
  // the peak trace (the hyperbola lam = b/T)
  const trace: string[] = []
  for (let i = 0; i <= 40; i++) {
    const T = 2900 + i * 80
    const lam = B_D / T
    if (lam >= lamMin && lam <= lamMax) trace.push(`${r1D(lx(lam))},${r1D(ly(mod1DPlanck(lam, T)))}`)
  }
  p.push(`<polyline points="${trace.join(' ')}" fill="none" stroke="${c1D.red}" stroke-width="2" stroke-dasharray="5 4"/>`)
  p.push(mod1DTxt(400, 28, 'the isotherm family: 3000, 4000, 5778 K — peaks on the dashed trace λ_max = b/T', 12, c1D.tealInk, 'middle', '700'))
  p.push(mod1DTxt(x0 + 60, 62, '3000 K (amber)', 11, c1D.amber, 'start'))
  p.push(mod1DTxt(x0 + 60, 78, '4000 K (teal)', 11, c1D.teal, 'start'))
  p.push(mod1DTxt(x0 + 60, 94, '5778 K (green)', 11, c1D.green, 'start'))
  for (const [lam, lbl] of [[3e-7, '300 nm'], [5e-7, '500 nm'], [1e-6, '1 µm'], [2e-6, '2 µm']] as Array<[number, string]>) {
    p.push(mod1DLine(lx(lam), y0, lx(lam), y0 + 6, c1D.mid, 1.5))
    p.push(mod1DTxt(lx(lam), y0 + 22, lbl, 10.5, c1D.mid))
  }
  return mod1DSvg(W, H, 'The Planck isotherm family with the peak trace running through their summits', p)
}

/* Fig 2 — the wall and the tail on one 3000 K isotherm */
const mod1DFig2 = (): string => {
  const p: string[] = []
  const W = 760, H = 250, x0 = 70, y0 = 204, Wp = 640, Hp = 150
  const lamMin = 2.4e-7, lamMax = 6e-5
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const uTop = mod1DPlanck(B_D / 3000, 3000)
  const ly = (u: number): number => y0 - (u / uTop) * Hp
  p.push(mod1DArrow(x0, y0, x0 + Wp + 18, y0, c1D.ink, 2.2))
  p.push(mod1DArrow(x0, y0, x0, y0 - Hp - 12, c1D.ink, 2.2))
  const T = 3000
  const pts: string[] = []
  for (let i = 1; i <= 140; i++) {
    const lam = Math.pow(10, Math.log10(lamMin) + (i / 140) * (Math.log10(lamMax) - Math.log10(lamMin)))
    const u = mod1DPlanck(lam, T)
    if (u <= uTop * 1.02) pts.push(`${r1D(lx(lam))},${r1D(ly(u))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c1D.green}" stroke-width="2.8"/>`)
  // the wall annotation at 300 nm
  p.push(mod1DDot(lx(3e-7), ly(mod1DPlanck(3e-7, 3000)), c1D.red, 4.5))
  
  p.push(mod1DLine(lx(3e-7), ly(mod1DPlanck(3e-7, 3000)), lx(3e-7) + 26, 96, c1D.red, 1.4, '3 3'))
  p.push(mod1DTxt(lx(3e-7) + 30, 92, 'the wall: x = 15.986410,', 11, c1D.red, 'start'))
  p.push(mod1DTxt(lx(3e-7) + 30, 108, 'suppression e^x = 8.77×10⁶', 11, c1D.red, 'start'))
  // the peak
  p.push(mod1DDot(lx(B_D / 3000), ly(uTop), c1D.orange, 4.5))
  p.push(mod1DTxt(lx(B_D / 3000), ly(uTop) - 14, 'peak: 965.9 nm', 11, c1D.orange, 'middle'))
  // the tail annotation at 30 um
  p.push(mod1DDot(lx(3e-5), ly(mod1DPlanck(3e-5, 3000)), c1D.teal, 4.5))
  p.push(mod1DTxt(lx(3e-5) - 6, ly(mod1DPlanck(3e-5, 3000)) - 12, 'tail: exact/RJ = 0.92200', 11, c1D.teal, 'end'))
  p.push(mod1DTxt(390, 28, 'one 3000 K isotherm: the exponential wall (left), the classical tail (right)', 12, c1D.tealInk, 'middle', '700'))
  for (const [lam, lbl] of [[3e-7, '300 nm'], [5e-7, '500 nm'], [1e-6, '1 µm'], [1e-5, '10 µm'], [3e-5, '30 µm']] as Array<[number, string]>) {
    p.push(mod1DLine(lx(lam), y0, lx(lam), y0 + 6, c1D.mid, 1.5))
    p.push(mod1DTxt(lx(lam), y0 + 22, lbl, 10.5, c1D.mid))
  }
  return mod1DSvg(W, H, 'The 3000 K isotherm annotated with its exponential wall and its Rayleigh-Jeans tail', p)
}

/* Fig 3 — the T^5 peak vs T^4 area census between 3000 and 6000 K */
const mod1DFig3 = (): string => {
  const p: string[] = []
  const W = 760, H = 260, x0 = 70, y0 = 214, Wp = 640, Hp = 150
  const lamMin = 2e-7, lamMax = 2.6e-6
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const uTop = mod1DPlanck(B_D / 6000, 6000)
  const ly = (u: number): number => y0 - (u / uTop) * Hp
  for (const [T, col] of [[3000, c1D.amber], [6000, c1D.green]] as Array<[number, string]>) {
    const pts: string[] = []
    for (let i = 1; i <= 130; i++) {
      const lam = Math.pow(10, Math.log10(lamMin) + (i / 130) * (Math.log10(lamMax) - Math.log10(lamMin)))
      const u = mod1DPlanck(lam, T)
      if (u <= uTop * 1.02) pts.push(`${r1D(lx(lam))},${r1D(ly(u))}`)
    }
    p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.6"/>`)
  }
  // the 32x peak arrow at the 6000 K peak
  const lamP6 = B_D / 6000
  p.push(mod1DArrow(lx(lamP6) + 14, ly(uTop) + 40, lx(lamP6) + 14, ly(uTop) + 4, c1D.orange, 2.4))
  p.push(mod1DTxt(lx(lamP6) + 22, ly(uTop) + 26, 'peak: ×32 (T⁵)', 11.5, c1D.orange, 'start'))
  // the 16x area bracket
  p.push(mod1DArrow(lx(2.3e-6), ly(mod1DPlanck(2.3e-6, 3000)) - 6, lx(2.3e-6), ly(mod1DPlanck(2.3e-6, 6000)) - 6, c1D.teal, 2.4))
  p.push(mod1DTxt(lx(2.3e-6) - 8, ly(mod1DPlanck(1.6e-6, 6000)) - 30, 'area: ×16 (T⁴)', 11.5, c1D.teal, 'end'))
  p.push(mod1DTxt(390, 40, '3000 K vs 6000 K: the peak grows faster than the area — the curve narrows', 12, c1D.tealInk, 'middle', '700'))
  p.push(mod1DTxt(390, 58, 'width ∝ 1/T: the 6000 K isotherm is half as wide, hence T⁵/T⁴ = T', 11, c1D.mid, 'middle'))
  for (const [lam, lbl] of [[3e-7, '300 nm'], [5e-7, '500 nm'], [1e-6, '1 µm'], [2e-6, '2 µm']] as Array<[number, string]>) {
    p.push(mod1DLine(lx(lam), y0, lx(lam), y0 + 6, c1D.mid, 1.5))
    p.push(mod1DTxt(lx(lam), y0 + 22, lbl, 10.5, c1D.mid))
  }
  return mod1DSvg(W, H, 'The T-cubed family: peak heights grow as T to the fifth, areas as T to the fourth', p)
}

/* Fig 4 — the universal peak line with the CMB point marked */
const mod1DFig4 = (): string => {
  const p: string[] = []
  const W = 760, H = 250
  const x0 = 60, y0 = 200, Wp = 660, Hp = 130
  const lamMin = 2.4e-7, lamMax = 1.3e-2
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const ly = (T: number): number => y0 - ((Math.log10(T) - Math.log10(2)) / (Math.log10(11000) - Math.log10(2))) * Hp
  const trace: string[] = []
  for (let i = 0; i <= 110; i++) {
    const lam = Math.pow(10, Math.log10(lamMin) + (i / 110) * (Math.log10(lamMax) - Math.log10(lamMin)))
    const T = B_D / lam
    if (T >= 2 && T <= 11000) trace.push(`${r1D(lx(lam))},${r1D(ly(T))}`)
  }
  p.push(`<polyline points="${trace.join(' ')}" fill="none" stroke="${c1D.green}" stroke-width="2.8"/>`)
  for (const [T, lam, lbl] of [[5778, B_D / 5778, 'Sun: x = 4.980190 at 500 nm'], [2.72548, 1.063215e-3, 'CMB: x = 4.9651 at 1.06322 mm'], [300, B_D / 300, 'room: 9.65924 µm']] as Array<[number, number, string]>) {
    p.push(mod1DDot(lx(lam), ly(T), c1D.orange, 4.5))
    p.push(mod1DTxt(lx(lam) + 8, ly(T) - 10, lbl, 10.5, c1D.orange, 'start'))
  }
  p.push(mod1DArrow(x0, y0, x0 + Wp + 16, y0, c1D.ink, 2.2))
  p.push(mod1DArrow(x0, y0, x0, y0 - Hp - 10, c1D.ink, 2.2))
  p.push(mod1DTxt(x0 + Wp + 12, y0 + 22, 'λ_max (m, log)', 11.5, c1D.ink, 'end'))
  p.push(mod1DTxt(x0 - 10, y0 - Hp, 'T (K, log)', 11.5, c1D.ink, 'end'))
  p.push(mod1DTxt(390, 40, 'every body peaks at the SAME x: 4.9651 — the universal coordinate', 12, c1D.tealInk, 'middle', '700'))
  p.push(mod1DTxt(390, 58, 'the trace IS the hyperbola λ_max T = b; only the axes rescale', 11, c1D.mid, 'middle'))
  return mod1DSvg(W, H, 'The universal peak trace from the Sun to the cosmic microwave background', p)
}

/* Sol-fig builders (used inside exercise solution figures) */

/* Sol Fig A — the wall and tail census panel */
const mod1DFig5 = (): string => {
  const p: string[] = []
  const rows = [
    ['wall at 300 nm', 'x = c2/(λT) = 15.986410', 'u below classical by e^15.9864 = 8.77×10⁶'],
    ['peak at 965.9 nm', 'x = 4.9651 (the universal peak)', 'u_max = 4.1718×10⁴ J/m⁴'],
    ['tail at 30 µm', 'x = 0.15986', 'exact/RJ = 0.92200 (the −1/2 term seen)'],
  ]
  let y = 56
  p.push(mod1DTxt(340, 34, 'the three coordinates of one 3000 K isotherm', 12.5, c1D.tealInk, 'middle', '700'))
  for (const [a, b, c] of rows) {
    p.push(mod1DRect(28, y - 16, 620, 30, c1D.paper, c1D.sep, 1.4))
    p.push(mod1DTxt(44, y + 4, a, 11.5, c1D.tealInk, 'start'))
    p.push(mod1DTxt(250, y + 4, b, 11.5, c1D.ink, 'start'))
    p.push(mod1DTxt(632, y + 4, c, 11, c1D.orange, 'end'))
    y += 36
  }
  p.push(mod1DTxt(340, y + 14, 'one curve, three regimes, one ruler x = c2/(λT)', 11, c1D.mid, 'middle'))
  return mod1DSvg(660, y + 30, 'The wall, peak and tail coordinates of the 3000 K isotherm as a ledger', p)
}

/* Sol Fig B — the 32x peak vs 16x area bar census */
const mod1DFig6 = (): string => {
  const p: string[] = []
  const bars: Array<[string, number, string]> = [
    ['peak height (T⁵)', 32, 'u_max(6000)/u_max(3000) = 2⁵'],
    ['total area (T⁴)', 16, 'aT⁴ ratio = 2⁴'],
    ['width (∝ 1/T)', 0.5, 'the curve halves its width on the doubling'],
  ]
  const x0 = 150, y0 = 196
  for (let i = 0; i < 3; i++) {
    const gx = x0 + i * 170
    const bh = (bars[i][1] / 32) * 130
    p.push(mod1DRect(gx - 55, y0 - bh, 110, bh, c1D.panel, c1D.green, 2.2))
    p.push(mod1DTxt(gx, y0 + 18, bars[i][0], 11, c1D.tealInk))
    p.push(mod1DTxt(gx, y0 - bh - 10, bars[i][1] === 0.5 ? '×1/2' : `×${bars[i][1]}`, 12, c1D.orange, 'middle', '700'))
    p.push(mod1DTxt(gx, y0 + 34, bars[i][2], 10, c1D.mid))
  }
  p.push(mod1DTxt(320, 44, 'why the peak outgrows the area: the width narrows as 1/T', 12.5, c1D.tealInk, 'middle', '700'))
  p.push(mod1DTxt(320, 64, 'peak/area = T: the reconciliation of the fifth and fourth powers', 11, c1D.mid, 'middle'))
  return mod1DSvg(640, 240, 'The growth census between 3000 K and 6000 K isotherms', p)
}

/* Sol Fig C — the CMB on the universal peak coordinate */
const mod1DFig7 = (): string => {
  const p: string[] = []
  const W = 680, H = 220, x0 = 60, y0 = 176, Wp = 580, Hp = 110
  const lamMin = 2.4e-7, lamMax = 1.3e-2
  const lx = (lam: number): number => x0 + ((Math.log10(lam) - Math.log10(lamMin)) / (Math.log10(lamMax) - Math.log10(lamMin))) * Wp
  const ly = (T: number): number => y0 - ((Math.log10(T) - Math.log10(2)) / (Math.log10(11000) - Math.log10(2))) * Hp
  const trace: string[] = []
  for (let i = 0; i <= 110; i++) {
    const lam = Math.pow(10, Math.log10(lamMin) + (i / 110) * (Math.log10(lamMax) - Math.log10(lamMin)))
    const T = B_D / lam
    if (T >= 2 && T <= 11000) trace.push(`${r1D(lx(lam))},${r1D(ly(T))}`)
  }
  p.push(`<polyline points="${trace.join(' ')}" fill="none" stroke="${c1D.green}" stroke-width="2.6"/>`)
  p.push(mod1DDot(lx(1.063215e-3), ly(2.72548), c1D.orange, 5))
  p.push(mod1DTxt(lx(1.063215e-3) - 10, ly(2.72548) - 12, 'CMB: T = 2.72548 K', 11, c1D.orange, 'end'))
  p.push(mod1DTxt(lx(1.063215e-3) - 10, ly(2.72548) + 20, 'λ_max = 1.06322 mm', 11, c1D.orange, 'end'))
  p.push(mod1DDot(lx(B_D / 5778), ly(5778), c1D.orange, 5))
  p.push(mod1DTxt(lx(B_D / 5778) + 8, ly(5778) - 10, 'Sun: 501.5 nm', 11, c1D.orange, 'start'))
  p.push(mod1DTxt(340, 40, 'x at the CMB peak: c2/(1.06322 mm × 2.72548 K) = 4.9651', 12, c1D.tealInk, 'middle', '700'))
  p.push(mod1DTxt(340, 60, 'the same coordinate as every body in the universe', 11, c1D.mid, 'middle'))
  p.push(mod1DArrow(x0, y0, x0 + Wp + 14, y0, c1D.ink, 2))
  p.push(mod1DArrow(x0, y0, x0, y0 - Hp - 8, c1D.ink, 2))
  return mod1DSvg(W, H, 'The cosmic microwave background sitting on the universal peak trace', p)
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

export const lessonMod1B: Lesson = {
  id: 'mod-plancks-postulate',
  number: '1.2',
  title: 'Planck\u2019s Postulate',
  concepts: [
    'energy quantisation', 'Planck\u2019s constant', 'oscillator ladder', 'Boltzmann distribution',
    'geometric-series average', 'Planck distribution', 'classical limit', 'Wien limit',
  ],
  objectives: [
    'state the quantisation postulate E = nhν and read the oscillator\u2019s allowed energies as a ladder with Boltzmann-spaced rungs',
    'derive the quantum mean energy per mode, ⟨E⟩ = hν/(e^{hν/kT} − 1), from the geometric-series average of the ladder',
    'verify both limits of the Planck distribution — the Rayleigh-Jeans tail and Wien\u2019s exponential — from the single denominator e^x − 1',
    'evaluate the Planck spectral energy density at any (ν, T) pair using the 2019-SI exact constants',
    'tell the history honestly: the December 1900 report, the constants Planck extracted, and his own view of the quantum as a formal device',
  ],
  prerequisites: ['mod-the-classical-failure'],
  sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced'],
  blocks: [
    { kind: 'heading', text: 'Berlin, December 1900' },
    { kind: 'para', text: 'The crisis lesson ended with a bind: the mode census demanded a growing energy, equipartition delivered a flat one, the far-infrared data sided with equipartition, and no classical mechanism joined the pieces. The man who broke the bind was not an outside revolutionary but the establishment\u2019s own thermodynamicist. Max Planck had spent the 1890s on radiation from the entropy side — he liked to say that he was drawn to the subject the way an ardent lover of physics is drawn to the deepest problems, and thermodynamics was his home ground. When Heinrich Rubens visited him on the evening of Sunday, 7 October 1900 and walked him through the new far-infrared measurements, Planck set to work that same night on a formula that would interpolate between Wien\u2019s exponential (good at high frequency) and the classical linear tail (good at low frequency). Within days the formula fit the data; within two months he had a derivation; and on 14 December 1900 he reported to the German Physical Society the price of the derivation — a postulate so strange that he spent the following decade trying to find a way round it.' },
    { kind: 'para', text: 'The postulate: the cavity walls exchange energy with the radiation field in discrete packets. An oscillator that resonates at frequency ν cannot hold any arbitrary energy E — it can hold only E = nhν, where n is a whole number and h is a new constant of nature. The packet hν is the quantum of energy at that frequency. Everything else in Planck\u2019s derivation is respectable nineteenth-century statistics: the rungs of this ladder are populated according to Boltzmann\u2019s e^(−E/kT) law, the mean energy is the population-weighted average over the rungs, and multiplying that mean by the (unattackable) mode census of the last lesson delivers the spectral law. The quantum lives in exactly one place — the replacement of a continuum of allowed energies by a ladder — and that one replacement tames the divergence and fits the spectrum from the far infrared to the ultraviolet.' },
    { kind: 'para', text: 'This lesson walks the construction at exam depth: the ladder and its Boltzmann populations, the geometric-series average (the mathematical heart — an olympiad favourite because it is pure summation discipline), the two limits that make the distribution credible, the evaluation of the spectral law with the 2019-SI constants, and the honest history of the constant h — including the two percent-sized gap between Planck\u2019s original 1900 values and the exact modern ones, a gap that took fifteen years of experiment to close. By the end you will be able to run the whole derivation yourself, from postulate to spectrum, on one sheet of paper.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'JEE Main\u2019s dual-nature unit prices the postulate directly: expect questions on the energy ladder E = nhν, on computing photon energies from wavelengths, and on why the classical average is replaced by the quantum one. NEET\u2019s physics keeps the same ladder arithmetic. AP Physics 2\u2019s quantum unit asks students to explain how Planck\u2019s hypothesis resolved the ultraviolet catastrophe — the two-limit argument of this lesson is precisely the released-answer shape. IPhO problems occasionally demand the geometric-series derivation itself as a warm-up part. The pinned numbers here (h = 6.62607015×10⁻³⁴ J·s and k = 1.380649×10⁻²³ J/K, both exact) are the ones every exam paper uses.' },
    { kind: 'terms', items: [
      { term: 'quantum (of energy)', def: 'the discrete packet hν by which an oscillator at frequency ν exchanges energy with the field; the smallest step of the ladder' },
      { term: 'Planck\u2019s constant', def: 'h = 6.62607015×10⁻³⁴ J·s (exact, 2019 SI) — the conversion factor between frequency and the energy step; the quantum\u2019s signature' },
      { term: 'oscillator ladder', def: 'the allowed energies Eₙ = nhν of a quantised oscillator — rungs spaced hν apart, from the ground rung n = 0 upward' },
      { term: 'Boltzmann distribution', def: 'the equilibrium rule that a state of energy E is populated in proportion to e^(−E/kT); it weights the ladder\u2019s rungs' },
      { term: 'geometric-series average', def: 'the summation identity Σ n e^(−nx) / Σ e^(−nx) = 1/(e^x − 1) that turns the weighted ladder into the quantum mean energy' },
      { term: 'Planck distribution', def: 'the spectral energy density u(ν, T) = (8πhν³/c³)/(e^{hν/kT} − 1) — the law that fits the whole blackbody spectrum' },
      { term: 'classical limit', def: 'the hν ≪ kT regime where the quantum average reduces to kT — the far-infrared tail where equipartition reigns' },
      { term: 'Wien limit', def: 'the hν ≫ kT regime where the quantum average reduces to hν·e^(−hν/kT) — the exponential shoulder Wien\u2019s 1896 law captured' },
    ] },

    { kind: 'heading', text: 'The Quantum of Energy and the Ladder' },
    { kind: 'para', text: 'Begin with the postulate itself. A wall of the cavity is matter, and matter at temperature T contains oscillating charges of every resonant frequency ν. Classically, such an oscillator is a dial: it can be set to any energy whatsoever — 1.37 J, 1.38 J, or any fraction between. Planck\u2019s postulate turns the dial into a staircase: the oscillator\u2019s energy can be only E = nhν with n = 0, 1, 2, …. The spacing of the rungs is hν, and it matters enormously that the spacing is PROPORTIONAL to the frequency: a low-frequency oscillator has closely spaced rungs (nearly a continuum — classical behaviour survives), while a high-frequency oscillator has widely spaced rungs (the staircase is nearly empty — quantum behaviour rules).' },
    { kind: 'para', text: 'Which rungs does a heat bath actually visit? Boltzmann\u2019s law answers: a rung of energy E carries population proportional to e^(−E/kT). On the ladder this reads e^(−nhν/kT) — each step up multiplies the population by the same factor e^(−x), where x = hν/kT is the dimensionless ruler of this chapter. At x = 2, each rung holds e^(−2) = 0.135 of the rung below, two rungs up holds e^(−4) = 0.01831564, and by four rungs up the population is below half a percent. The ladder is a declining census: the ground rung is crowded, the high rungs are ghost towns. THAT exponential thinning — absent from classical physics, where every energy is visited equally as far as the statistics care — is the mechanism that will tame the ultraviolet divergence: high-frequency modes are simply never funded.' },
    { kind: 'figure', svg: mod1BFig1(), caption: 'The quantised ladder at x = hν/kT = 2. The rungs sit hν apart; the Boltzmann populations shrink by e⁻² per rung — the second rung holds 1.8316×10⁻² of the ground rung\u2019s population, the third 2.48×10⁻³.' },
    { kind: 'list', marker: 'roman', items: [
      'For example, the ground-rung dominance: at x = 2 the ground rung holds 86.5 percent of the whole population — the ladder is a ground-state world with an excited minority of exactly e⁻² = 0.135335.',
      'For example, the two-rung census: P(2)/P(0) = e⁻⁴ = 0.01831564 — under two percent, which is why the second rung barely registers in any average taken at x = 2.',
      'For example, the frequency lever: the SAME walls at the SAME temperature host ladders with every spacing — the low-frequency ones crowded and classical, the high-frequency ones empty and quantum.',
    ] },
    { kind: 'derivation', title: 'The mean energy of the quantised ladder', statement: 'An oscillator at frequency ν in equilibrium at temperature T may hold Eₙ = nhν (n = 0, 1, 2, …), each rung populated in proportion to e^(−Eₙ/kT). Show that the mean energy is $\\langle E \\rangle = \\dfrac{h\\nu}{e^{h\\nu/kT} - 1}$.', steps: [
      { label: 'Set the ruler', explanation: 'Write x = hν/kT, so Eₙ = nhν = x·kT·n and the Boltzmann weight of rung n is e^(−nx). Everything below is one dimensionless sum.' },
      { label: 'Normalise', explanation: 'The total weight is $Z = \\sum_{n=0}^{\\infty} e^{-nx} = 1 + q + q^2 + \\cdots$ with $q = e^{-x}$ — a geometric series summing to $1/(1-q)$.' },
      { label: 'Weight the sum', explanation: 'The mean energy in kT units is $\\sum n\\,e^{-nx} / \\sum e^{-nx} = \\sum n q^n / \\sum q^n$. The numerator is $q + 2q^2 + 3q^3 + \\cdots = q/(1-q)^2$ (the derivative of the denominator series, a standard identity).', },
      { label: 'Divide', explanation: 'The quotient is $\\dfrac{q/(1-q)^2}{1/(1-q)} = \\dfrac{q}{1-q} = \\dfrac{1}{e^{x}-1}$ — the geometric-series identity of this lesson.', },
      { label: 'Restore units', explanation: 'Multiply by kT: $\\langle E \\rangle = \\dfrac{kT}{e^{x}-1} = \\dfrac{h\\nu}{e^{h\\nu/kT}-1}$.', },
      { label: 'Verify the census', explanation: 'At x = 2 the identity gives 1/(e²−1) = 0.31304 in kT units (both the series ratio and the closed form agree to ten digits in the engine). The classical kT would be 1: the quantised ladder at x = 2 carries less than a third of the classical funding.', },
    ], result: '$\\langle E \\rangle = h\\nu/(e^{h\\nu/kT} - 1)$ — the quantum mean; at x = 2 it is 0.31304·kT.' },
    { kind: 'example', title: 'Reading photon energies in electronvolts: the two working frequencies of this chapter', steps: [
      'Sol. Split: E = hν, and the eV conversion is one division by 1.602176634×10⁻¹⁹.',
      'Take ν = 6×10¹⁴ Hz (500 nm green light): E = 6.62607015×10⁻³⁴ × 6×10¹⁴ = 3.9756×10⁻¹⁹ J.',
      'Now, convert: 3.9756×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 2.481401 eV.',
      'Now, the second frequency: at ν = 1×10¹⁵ Hz (300 nm ultraviolet), E = 6.6261×10⁻¹⁹ J = 4.135667 eV.',
      'Hence visible photons carry 2-3 eV and near-ultraviolet ones about 4 eV — the energy scale that later makes the photoelectric effect (chapter 2) an electron-volt laboratory.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the spacing must be proportional to frequency', text: 'The rescue works because hν grows with ν. Low frequencies: the rungs are packed closer than kT, the ladder behaves like a continuum, and the classical kT is recovered (the far-infrared tail survives — as the data demands). High frequencies: the first rung already sits at hν ≫ kT, e^(−hν/kT) is tiny, the ladder is empty, and the mode goes unfunded (the divergence dies). A spacing that did NOT scale with frequency could not produce both limits — this one physical choice carries the whole fit.' },

    { kind: 'heading', text: 'The Average of the Ladder: the Geometric Series' },
    { kind: 'para', text: 'The derivation above compresses beautifully, but the engine room deserves a slow walk, because the summation identity is the most reusable mathematics in this chapter. The mean energy is a population-weighted average: add up each rung\u2019s energy times its probability, and divide by the total probability. Both sums are geometric series in q = e^(−x) — the denominator sums qⁿ, the numerator sums n·qⁿ. The denominator is the textbook series: 1 + q + q² + … = 1/(1−q). The numerator is the famous "arithmetic-geometric" series q + 2q² + 3q³ + …, which is the derivative of the denominator series with respect to q (differentiate qⁿ and you get n·qⁿ⁻¹, then multiply back one power of q) — giving q/(1−q)². Dividing the two collapses the ladder into one closed expression.' },
    { kind: 'para', text: 'The result repays inspection. In kT units the mean energy is x/(eˣ−1) — a function of the single dimensionless ruler x = hν/kT. Nothing else enters: not the material, not the cavity, not the frequency separately — only the RATIO of the quantum step to the thermal fund. At x = 0.1 (a rung spacing a tenth of kT) the mean is 0.950842·kT — nearly classical. At x = 1 it is 0.581978·kT — the turnover. At x = 3 it is 0.157188·kT — already starved. The crossover from classical to quantum funding lives in the decade x ≈ 1, which is exactly the decade the visible and near-infrared occupy at stellar temperatures (at the Sun\u2019s 5778 K, kT = 0.497910 eV, so green light at 2.48 eV sits at x ≈ 5).' },
    { kind: 'figure', svg: mod1BFig2(), caption: 'The quantum funding curve ⟨E⟩/kT = x/(eˣ−1) against the classical flat line at 1. The bars kiss the red line at small x (0.9508 at x = 0.1), cross the turnover near x = 1 (0.5820), and starve exponentially beyond (0.1572 at x = 3).' },
    { kind: 'para', text: 'It is worth knowing the route Planck himself took, because exams occasionally narrate it. He did not average the ladder directly; he worked from ENTROPY. His programme — laid out across papers from 1897 to 1900 — was to define the entropy of an oscillator as the logarithm of the number of ways its energy can be distributed, H = k ln W in modern notation, and to find the law S(E) whose derivative with respect to energy produces the measured spectrum. The entropy route and the averaging route are mathematically equivalent — both boil down to counting the ways quanta can be dealt out to oscillators — but the entropy formulation is where the DISCRETE counting first forced itself: to count ways, you must have a finite number of them, and a finite count requires the energy to come in indivisible units hν. The averaging derivation taught in this lesson is the modernised, cleaner path; the ladder and the logarithm are the same staircase seen from two sides.' },
    { kind: 'table', caption: 'The mean-energy census ⟨E⟩/kT = x/(eˣ−1) (all values pinned in the register)', head: ['x = hν/kT', '⟨E⟩/kT', 'regime'], rows: [
      ['0.01', '0.995008', 'classical — the RJ tail (99.5008% of kT)'],
      ['0.1', '0.950842', 'classical, first visible deficit'],
      ['1', '0.581978', 'the turnover decade'],
      ['2', '0.313035', 'quantum — the ladder starves'],
      ['3', '0.157188', 'quantum — exponential death under way'],
      ['20', '2.06×10⁻⁹ (≈ e⁻²⁰)', 'Wien regime — the mode is unfunded'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution: the mean is over RUNGS, not photons', text: 'A common confusion at this point: the derivation above averages the energy of ONE oscillator\u2019s ladder. The spectral law multiplies this per-mode average by the mode census g(ν). No photons have yet been introduced — Planck\u2019s 1900 paper quantised only the exchange between walls and field; the light itself still flowed classically in his picture. The photon as a particle of the FIELD is Einstein\u2019s 1905 move, and chapter 2 opens with it. Keep the two quantisations separate in your head and the history stays honest.' },

    { kind: 'heading', text: 'The Distribution and Its Two Limits' },
    { kind: 'para', text: 'Assemble the pieces. The spectral energy density at frequency ν and temperature T is the mode census times the quantum mean:' },
    { kind: 'equation', latex: 'u(\\nu, T) \\;=\\; g(\\nu)\\, \\langle E \\rangle \\;=\\; \\frac{8\\pi h\\nu^{3}}{c^{3}}\\; \\frac{1}{e^{h\\nu/kT} - 1}', note: 'the Planck distribution — mode density times ladder average, with h as the only new constant' },
    { kind: 'para', text: 'One formula, three regimes. Where hν ≪ kT (x → 0), expand the denominator: eˣ − 1 ≈ x + x²/2 + …, so 1/(eˣ−1) ≈ 1/x − 1/2 + x/12 − … and the leading term returns u ≈ 8πν²kT/c³ — the Rayleigh-Jeans law, exactly as the far-infrared data demands. The first correction is the −1/2: at x = 0.01 the exact value is 99.500833 against the classical 100 — a half-percent deficit, the quantum\u2019s fingerprint in the classical regime. Where hν ≫ kT (x → ∞), the −1 in the denominator becomes negligible and 1/(eˣ−1) ≈ e⁻ˣ: the law collapses to Wien\u2019s 1896 exponential form u ≈ (8πhν³/c³)e^(−hν/kT), with the ν³ prefactor his law carried. The join that no classical mechanism could supply is supplied by one minus sign.' },
    { kind: 'figure', svg: mod1BFig3(), caption: 'The three regimes on one curve: the classical flat (⟨E⟩ → kT), the turnover decade near x = 1, and the Wien exponential death. The dimensionless ruler x = hν/kT organises every cavity spectrum in physics.' },
    { kind: 'para', text: 'The limits deserve their own verification, because exam questions test exactly them. At x = 20, 1/(e²⁰−1) and e⁻²⁰ agree to eight significant digits (both 2.061×10⁻⁹) — the Wien limit is honest well before x = 20. At x = 0.01 the exact 1/(e^0.01−1) = 99.500833 sits a clean 1/2 below the classical 100 — the −1/2 expansion term made numerical. And the whole curve is what figure 4 draws: on the left panel the exact quantum join pulls away from 1/x visibly already at x = 0.05; on the right the exponential death takes over beyond x = 5.' },
    { kind: 'figure', svg: mod1BFig4(), caption: 'The two limits of the quantum denominator. Left: near x → 0 the exact 1/(eˣ−1) (green) hugs the classical 1/x (red) but sits below it by the −1/2 term. Right: at large x the denominator\u2019s −1 vanishes and the curve rides the pure exponential e⁻ˣ — Wien\u2019s law.' },
    { kind: 'para', text: 'Run one full evaluation to see the machinery at temperature. Take the working pair of this chapter, ν = 6×10¹⁴ Hz and T = 1500 K: the ruler reads x = hν/kT = 3.9756×10⁻¹⁹ / 2.0710×10⁻²⁰ = 19.196972 — deep in the Wien regime at furnace temperature for green light. The census prefactor 8πhν³/c³ = 1.3354×10⁻¹³ and the denominator e^19.196972 − 1 ≈ 2.185×10⁸ give u = 6.14255×10⁻²² J/m³/Hz — a whisper, against the classical law\u2019s 6.95444×10⁻¹⁵ for the same sliver: the quantum suppression has strangled the mode by a factor of more than ten thousand. THAT is the catastrophe\u2019s death certificate, computed one denominator at a time.' },
    { kind: 'example', title: 'One frequency, three furnaces: running the distribution at 6×10¹⁴ Hz', steps: [
      'Sol. Split: the prefactor 8πhν³/c³ = 1.33568×10⁻¹³ is fixed by frequency; only x and the denominator change with T.',
      'Take 1500 K: x = 19.196972, the denominator e^19.196972 − 1 = 2.1846×10⁸, and u = 6.14255×10⁻²² J/m³/Hz — green light is strangled at furnace temperature.',
      'Now, 3000 K: x = 9.598486, the denominator ≈ 1.4751×10⁴, and u = 9.05623×10⁻¹⁸ — fifteen thousand times more funding for a doubling of T.',
      'Now, 5778 K (the solar surface): x = 4.983638, the denominator ≈ 145.06, and u = 9.20674×10⁻¹⁶ — the visible band now rides near its peak.',
      'Hence the same frequency climbs the spectrum as T rises: x falls as 1/T, the denominator collapses, and the funding floods in — the Planck-curve family the next two lessons read.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'The ruler x = hν/kT organises the whole chapter', text: 'Notice what the three-temperature census really shows: temperature does not enter the spectrum directly — only through the ratio x = hν/kT. Cooled, any cavity behaves quantum (large x); heated, any cavity behaves classical (small x). This one dimensionless ruler decides which limit you are in, where the peak of the spectrum falls (the displacement law of lesson 1.3 will fall out of it), and why the SAME walls can be classical at microwave frequency and quantum at green in the same breath. When a later course hands you phonons, Bose-Einstein statistics or the cosmic microwave background, the same ruler with the same denominator will be waiting.' },
    { kind: 'callout', tone: 'insight', title: 'The single sign that ended the crisis', text: 'Wien\u2019s law failed because e⁻ˣ cannot fund the classical tail; equipartition failed because kT cannot die at high frequency. The repair is the denominator eˣ − 1: at small x it masquerades as x (classical), at large x as eˣ (Wien). Every quantum-statistics formula you will ever meet — phonons, bosons, the cosmic microwave background — carries this same denominator, and it all traces back to the ladder E = nhν and the geometric series of this lesson.' },

    { kind: 'heading', text: 'The Constants and the Reluctance' },
    { kind: 'para', text: 'The December 1900 report did something physics had never seen: it derived a spectral law from a postulate AND extracted numerical values for two new constants of nature from the fit. Planck\u2019s reported values — in his units, converted to SI — were h₀ = 6.55×10⁻³⁴ J·s and k₀ = 1.346×10⁻²³ J/K. Compare with the modern exact set (h = 6.62607015×10⁻³⁴, k = 1.380649×10⁻²³): h₀ sits 1.148 percent below the modern h, k₀ sits 2.510 percent below the modern k. That the fit from a handful of far-infrared isotherms landed within two percent of the values the 2019 SI later FIXED by definition is a staggering calibration — and the gap took fifteen years of experiment (Millikan\u2019s photoelectric work among it) to close. Note also what else fell out: Planck\u2019s k was the first quantitative determination of Boltzmann\u2019s constant, and with it the first precise count of Avogadro\u2019s number — the quantum crisis paid its first dividend to classical chemistry before it changed physics.' },
    { kind: 'para', text: 'The reluctance is part of the physics and belongs in the honest record. Planck did not introduce E = nhν because he believed light came in grains — he introduced it because the entropy arithmetic of the ladder produced the denominator that fit, and he regarded the quantisation, in his own words across his letters and papers of the era, as a formal device, "an act of desperation" as he later described it in a 1931 letter to the physicist R. W. Wood. For a decade he worked to derive the law WITHOUT the ladder — to un-invent his own postulate — and failed every time. The moral for a student is double-edged: physics accepts a postulate on the strength of its fit and its limits, not its plausibility; and the men who make revolutions are often the ones most disturbed by them. The quantum\u2019s physical meaning had to wait for Einstein\u2019s 1905 photons and the evidence that chapter 2 surveys.' },
    { kind: 'para', text: 'The machinery built in this lesson pays out immediately. Lesson 1.3 integrates the distribution over all frequencies and over the peak condition to harvest the two laws the data had already sketched — Stefan-Boltzmann\u2019s T⁴ flux and Wien\u2019s displacement — both now with their constants DERIVED from h, k and c rather than fitted. Lesson 1.4 reads the curve family itself: the T⁵ peak law, the short-wavelength wall, the long-wavelength tail, and the universal peak coordinate x = 4.9651 that every body in the universe shares. And beyond this chapter the same denominator carries the photoelectric craft, the phonon census of solid-state physics and the 2.72548 K whisper of the cosmic microwave background. Nothing in modern thermal physics escapes the geometric series you averaged here.' },
    { kind: 'callout', tone: 'historical', title: 'What the 14 December 1900 report actually claimed', text: 'Planck\u2019s lecture to the German Physical Society proposed the quantised exchange and derived the distribution; it did NOT propose photons, did not doubt the wave theory of light, and gave the constants as fit parameters with quoted uncertainties. The radical reading — light itself is granular — is Einstein\u2019s, five years later, from a very different phenomenon (the photoelectric effect). Exams sometimes conflate the two steps; the honest sequence is: Planck 1900 (the walls quantise), Einstein 1905 (the field quantises), Compton 1923 (the photons are particles with momentum).' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'Planck\u2019s postulate states that an oscillator of frequency ν can exchange energy with the radiation field only in amounts of',
        options: ['any value, as classical physics allows', 'integer multiples of hν', 'hν per unit time', 'kT per mode', 'ν/h units of action'],
        answer: 1,
        explain: 'The postulate restricts the energy to E = nhν with n a whole number — a ladder of rungs hν apart. Option 1 is precisely the classical continuum the postulate abolishes; hν per unit time confuses power with energy; kT per mode is the equipartition RESULT for the classical average, not the allowed-energies statement; and ν/h is not an energy at all.',
      },
      {
        q: 'On the Boltzmann-populated ladder at x = hν/kT = 2, the population of the second rung (n = 2) relative to the ground rung is',
        options: ['e⁻², about 0.135', 'half, because n = 2 of 4 rungs', 'e⁻⁴, about 0.01831564', 'e⁻¹, about 0.368', 'exactly 1, because populations do not depend on energy'],
        answer: 2,
        explain: 'Boltzmann weights go as e^(−E/kT) = e^(−nx): the second rung carries e^(−4) = 0.01831564 of the ground population. Option 1 (e⁻²) is the FIRST rung\u2019s ratio; the half option misreads the ladder index; e⁻¹ would be the ratio if the rungs sat kT apart; and energy-independent populations are the classical picture, not Boltzmann\u2019s.',
      },
      {
        q: 'In the limit x = hν/kT → 0, the Planck denominator 1/(eˣ − 1) behaves as',
        options: ['1/x, returning the Rayleigh-Jeans classical tail', 'e⁻ˣ, the Wien exponential', 'a constant, e⁻¹', 'zero, killing the mode entirely', 'x, vanishing linearly'],
        answer: 0,
        explain: 'Expanding eˣ − 1 ≈ x + x²/2 gives 1/(eˣ−1) ≈ 1/x − 1/2 + …: the leading term is 1/x, so u → (8πν²/c³)·kT — the Rayleigh-Jeans law that the far-infrared data confirms. The exponential e⁻ˣ is the LARGE-x limit; a constant or zero behaviour would fit neither end of the measured spectrum.',
      },
      {
        q: 'The geometric-series average Σ n·qⁿ / Σ qⁿ with q = e⁻ˣ evaluates to',
        options: ['1/(1−q), the denominator series alone', 'q²/(1−q)³', 'n·qⁿ, term by term with no closed form', 'q/(1−q)², times (1−q) — i.e. q/(1−q)', '(1−q)/q'],
        answer: 3,
        explain: 'The numerator sums to q/(1−q)² (the derivative trick on the denominator series) and the denominator to 1/(1−q); their quotient is q/(1−q) = 1/(eˣ−1). Option 2 forgets the numerator entirely; option 3 over-differentiates; the term-by-term claim denies the closed form this lesson verifies numerically at x = 2 (both sides 0.313035).',
      },
      {
        q: 'Planck\u2019s own view of the quantisation postulate in 1900-1910 was that it was',
        options: ['proof that light consists of particles', 'an exact statement about electron orbits in atoms', 'a consequence of Maxwell\u2019s equations', 'universally accepted immediately, including by the philosophical community', 'a provisional formal device — he spent years attempting to derive the law without it'],
        answer: 4,
        explain: 'The honest history: Planck treated the ladder as a formal device inside the entropy arithmetic — he later described the step as an act of desperation (his 1931 letter to R. W. Wood) — and worked for a decade to recover the law without quantisation. Photons are Einstein\u2019s 1905 proposal; electron orbits belong to Bohr 1913; Maxwell\u2019s equations know nothing of the ladder; and acceptance was anything but immediate.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State Planck\u2019s postulate in one sentence, and name the constant it introduces with its exact 2019-SI value.',
          solution: [
            'Sol. Split the postulate from the constant.',
            'Take the postulate: an oscillator of frequency ν exchanges energy with the field only in whole multiples of hν — its energy ladder runs E = nhν.',
            'Now, the constant: h = 6.62607015×10⁻³⁴ J·s, exact by the 2019 SI — the step size per unit frequency.',
            'Hence one sentence carries the revolution: the dial becomes a staircase whose rungs are hν apart.',
          ],
          answer: 'E = nhν only (n a whole number); h = 6.62607015×10⁻³⁴ J·s (exact)',
        },
        {
          q: 'What is the energy (in joules and in electronvolts) of one quantum of a 6×10¹⁴ Hz oscillator?',
          solution: [
            'Sol. Split: E = hν, then convert.',
            'Take the product: E = 6.62607015×10⁻³⁴ × 6×10¹⁴ = 3.97564×10⁻¹⁹ J.',
            'Now, convert: 3.97564×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 2.481401 eV.',
            'Hence one green-light quantum carries about two and a half electronvolts — the energy scale of atomic and solid-state transitions.',
          ],
          answer: '3.97564×10⁻¹⁹ J = 2.481401 eV',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the photon energy at ν = 1×10¹⁵ Hz (300 nm) in electronvolts.',
          solution: [
            'Sol. Split: one product, one division.',
            'Take the product: E = 6.62607015×10⁻³⁴ × 1×10¹⁵ = 6.62607×10⁻¹⁹ J.',
            'Now, convert: 6.62607×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 4.135667 eV.',
            'Hence the 300 nm quantum carries 4.135667 eV — near-ultraviolet photons straddle the 4 eV line.',
          ],
          answer: '4.135667 eV',
        },
        {
          q: 'Evaluate the quantum mean energy per mode (in units of kT) at x = hν/kT = 3, and state how it compares with the classical kT.',
          solution: [
            'Sol. Split: the mean in kT units is x/(eˣ − 1).',
            'Take the denominator: e³ − 1 = 20.0855 − 1 = 19.0855.',
            'Now, divide: 3 / 19.0855 = 0.157188.',
            'Hence the quantised ladder carries 15.7 percent of the classical funding at x = 3 — the starvation that kills the ultraviolet divergence.',
          ],
          answer: '0.157188 kT — about a seventh of the classical kT',
        },
        {
          q: 'Verify the geometric-series identity Σ n·qⁿ / Σ qⁿ = 1/(eˣ−1) numerically at x = 2, summing the first 100 terms of each series.',
          solution: [
            'Sol. Split: build both series with q = e⁻² = 0.135335.',
            'Take the denominator: Σ qⁿ = 1/(1−q) = 1/0.864665 = 1.156518.',
            'Now, the numerator: Σ n·qⁿ = q/(1−q)² = 0.135335/0.747645 = 0.181015.',
            'Divide: 0.181015/1.156518 = 0.156518.',
            'Now, the closed form: 1/(e²−1) = 1/6.389056 = 0.156518 — series and closed form agree to six digits.',
            'Hence the ladder mean at x = 2 is 0.156518 in units of hν… more usefully, multiplying by x gives the kT-units census x/(eˣ−1) = 0.313035: the quantised ladder carries 31.3 percent of the classical kT.',
          ],
          figures: [{ svg: mod1BFig6(), caption: 'The funding bars the identity produces: ⟨E⟩/kT falls from 0.9508 (x = 0.1) through 0.3130 (x = 2) to 0.1572 (x = 3) against the classical red line at 1.' }],
          answer: 'both sides 0.156518; in kT units the mean is x/(eˣ−1) = 0.313035',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Evaluate the Planck spectral energy density u(ν, T) at ν = 1×10¹⁵ Hz and T = 3000 K (report in J/m³/Hz).',
          solution: [
            'Sol. Split: u = (8πhν³/c³)·1/(eˣ − 1) with x = hν/kT.',
            'Take the ruler: x = 6.62607×10⁻¹⁹ / (1.380649×10⁻²³ × 3000) = 15.997477 — the Wien regime even at 3000 K.',
            'Now, the prefactor: 8πhν³/c³ = 8π × 6.62607×10⁻³⁴ × 10⁴⁵ / 2.6944×10²⁵ = 6.1826×10⁻¹³.',
            'Now, the denominator: e^15.997477 − 1 = 8.867×10⁶.',
            'Multiply: u = 6.1826×10⁻¹³ / 8.867×10⁶ = 6.97297×10⁻²⁰ J/m³/Hz.',
            'Hence the quantum suppression has strangled this near-UV sliver at 3000 K — the classical law would have claimed 5.05×10⁻⁷ for the same band, seven orders of magnitude more.',
          ],
          answer: '6.97297×10⁻²⁰ J/m³/Hz',
        },
        {
          q: 'Show that the Planck distribution reduces to the Rayleigh-Jeans law when hν ≪ kT, and confirm the half-percent deficit numerically at x = 0.01.',
          solution: [
            'Sol. Split the expansion from the check.',
            'Take the expansion: eˣ − 1 = x + x²/2 + x³/6 + …, so 1/(eˣ−1) = (1/x)·1/(1 + x/2 + x²/6 + …) ≈ (1/x)(1 − x/2 + …) = 1/x − 1/2 + ….',
            'Now, substitute: u = (8πhν³/c³)(kT/hν − 1/2 + …) = 8πν²kT/c³ − 4πhν²/c³ + … — the leading term is exactly the Rayleigh-Jeans law.',
            'Now, the check: 1/(e^0.01 − 1) = 99.500833 against the classical 1/x = 100 — a deficit of 0.499167, dominated by the −1/2 term.',
            'Hence the classical tail survives with the quantum correction as the first slim amendment — precisely what the far-infrared data licensed.',
          ],
          figures: [{ svg: mod1BFig7(), caption: 'The regime map the limits bracket: the 1500/3000/5778 K censuses at 6×10¹⁴ Hz (x = 19.197, 9.598, 4.984) slide from the Wien side toward the turnover as T rises.' }],
          answer: 'u → 8πν²kT/c³ as x → 0; at x = 0.01 the exact 99.500833 vs the classical 100 shows the −1/2 deficit',
        },
        {
          q: 'Show that the Planck distribution reduces to Wien\u2019s 1896 exponential form when hν ≫ kT, and verify the equality numerically at x = 20.',
          solution: [
            'Sol. Split the limit from the check.',
            'Take the limit: for x ≫ 1, eˣ − 1 ≈ eˣ, so 1/(eˣ − 1) ≈ e⁻ˣ.',
            'Now, substitute: u ≈ (8πhν³/c³)·e^(−hν/kT) — exactly Wien\u2019s 1896 law with the modern constants in place of his fitted ones.',
            'Now, the check: at x = 20, 1/(e²⁰ − 1) = 2.06115×10⁻⁹ and e⁻²⁰ = 2.06115×10⁻⁹ — agreement to eight significant digits.',
            'Hence Wien\u2019s law survives inside Planck\u2019s as the high-frequency limit — the half of the graph where it always fit.',
          ],
          answer: 'u → (8πhν³/c³)e^(−hν/kT); at x = 20 the two forms agree to 8 digits (2.06115×10⁻⁹)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Planck\u2019s 1900 report gave h₀ = 6.55×10⁻³⁴ J·s. By what percentage does it differ from the modern exact h, and what does the smallness of that gap tell you about the 1900 fit?',
          solution: [
            'Sol. Split: one relative-difference computation.',
            'Take the difference: 6.62607015×10⁻³⁴ − 6.55×10⁻³⁴ = 0.07607×10⁻³⁴.',
            'Now, the ratio: 0.07607/6.62607 = 0.011480 — a 1.148 percent shortfall.',
            'Hence the 1900 far-infrared fit landed within about one percent of the value the 2019 SI fixed by definition — a stunning calibration from a handful of isotherms, needing fifteen years of experiment to close.',
          ],
          answer: '1.148% below the modern h',
        },
        {
          q: 'Planck\u2019s 1900 report gave k₀ = 1.346×10⁻²³ J/K. Compute its percentage difference from the modern k, and state what this constant meant for physics in 1900.',
          solution: [
            'Sol. Split: the same relative-difference move.',
            'Take the difference: 1.380649×10⁻²³ − 1.346×10⁻²³ = 0.034649×10⁻²³.',
            'Now, the ratio: 0.034649/1.380649 = 0.025096 — a 2.510 percent shortfall.',
            'Now, the meaning: Planck\u2019s k was the FIRST quantitative determination of Boltzmann\u2019s constant, and with it (via the gas constant) the first precise Avogadro number — the radiation crisis paid classical chemistry its molecular census.',
            'Hence even the fit parameters were dividends: the quantum\u2019s birth certificate carried two constants, one for each century.',
          ],
          answer: '2.510% below the modern k; the first determination of Boltzmann\u2019s constant (and hence Avogadro\u2019s number)',
        },
        {
          q: 'Compute kT in electronvolts at the Sun\u2019s effective surface temperature (5778 K) and locate green light (2.481401 eV) on the x = hν/kT ruler.',
          solution: [
            'Sol. Split: one product, one quotient.',
            'Take kT: 1.380649×10⁻²³ × 5778 = 7.97739×10⁻²⁰ J.',
            'Now, convert: 7.97739×10⁻²⁰ / 1.602176634×10⁻¹⁹ = 0.497910 eV.',
            'Now, the ruler: x = 2.481401 / 0.497910 = 4.984.',
            'Hence solar green light sits at x ≈ 5 — the turnover\u2019s Wien side: the Sun funds its visible modes fully but its ultraviolet modes exponentially less, which is why sunlight is warm and survivable rather than a catastrophe.',
          ],
          answer: 'kT(5778 K) = 0.497910 eV; green light sits at x ≈ 4.98',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Explain in a structured paragraph why the exponential suppression e^(−hν/kT) — and it alone among classical candidates — could tame the ultraviolet divergence while keeping the far-infrared tail.',
          solution: [
            'Sol. Split the demands from the mechanism.',
            'Take the two demands: the far infrared requires the classical kT-per-mode funding (the data sides with equipartition there), and the near ultraviolet requires the funding to die fast enough that the ν² drawer census is beaten.',
            'Now, the mechanism: quantising the ladder at hν makes the funding per mode x·kT/(eˣ−1) — a function of the single ratio x = hν/kT.',
            'Now, the two limits: x → 0 returns kT (expanding eˣ − 1 ≈ x), and x → ∞ returns hν·e⁻ˣ — exponentially below the drawer census\u2019s polynomial growth, which any exponential beats.',
            'Now, the classical candidates: Wien\u2019s pure exponential fails the first demand; equipartition\u2019s flat line fails the second; only the eˣ − 1 denominator does both.',
            'Hence the exponential suppression tames the divergence exactly where it must and vanishes exactly where it must — the whole crisis closed by one minus sign in one denominator.',
          ],
          answer: 'the ladder average x·kT/(eˣ−1) is classical as x → 0 and exponentially dead as x → ∞ — the only shape that satisfies both ends of the measured spectrum',
        },
        {
          q: 'The history question: sequence Planck\u2019s quantisation (1900), Einstein\u2019s photons (1905) and Compton\u2019s confirmation (1923), and state precisely what each claimed about the LIGHT itself.',
          solution: [
            'Sol. Split the three steps by what each claimed about the field.',
            'Take Planck 1900: the WALLS quantise — energy is exchanged with the field in packets hν; the field itself remains a classical wave in his picture.',
            'Now, Einstein 1905: the FIELD quantises — light itself consists of quanta (photons) with energy hν, argued from the photoelectric effect.',
            'Now, Compton 1923: the photons are PARTICLES — X-ray quanta scatter off electrons carrying measurable momentum p = h/λ, the clinching particle-property evidence.',
            'Hence the honest sequence is walls → field → particles: Planck opened the account, Einstein named the coin, Compton proved its weight — a 23-year relay, not a single leap.',
          ],
          answer: 'Planck 1900: the walls quantise (the field stays classical); Einstein 1905: the field itself is granular; Compton 1923: the quanta carry momentum — photons as particles',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the arithmetic-geometric sum Σ n·qⁿ = q/(1−q)² from the geometric series Σ qⁿ = 1/(1−q), and verify at q = e⁻² = 0.135335 by direct summation of 200 terms.',
          solution: [
            'Sol. Split the derivation from the verification.',
            'Take the geometric series: S(q) = Σ qⁿ = 1/(1−q) for |q| < 1.',
            'Now, differentiate: S\u2019(q) = Σ n·qⁿ⁻¹ = 1/(1−q)² — term-by-term differentiation is legal inside the radius of convergence.',
            'Now, multiply by q: q·S\u2019(q) = Σ n·qⁿ = q/(1−q)² — the arithmetic-geometric sum.',
            'Now, verify: at q = 0.135335, the closed form gives 0.135335/0.747646 = 0.181023; summing n·qⁿ for n = 0…199 in the engine gives the same to ten digits.',
            'Hence the ladder\u2019s mean-energy arithmetic rests on one differentiation of the geometric series — the most reusable two lines in quantum statistics.',
          ],
          answer: 'Σ n·qⁿ = q/(1−q)² (differentiate Σ qⁿ = 1/(1−q) and multiply by q); verified at q = e⁻² to 10 digits',
        },
        {
          q: 'At x = 2, compute the ratio of populations P(n = 2)/P(n = 0) and the fraction of the total population sitting above the ground rung, and interpret both numbers physically.',
          solution: [
            'Sol. Split the two censuses.',
            'Take the ratio: P(2)/P(0) = e^(−2x) = e⁻⁴ = 0.01831564 — the second rung holds under two percent of the ground rung\u2019s population.',
            'Now, the above-ground fraction: 1 − P(0)/Z where Z = 1/(1−e⁻²) = 1.156517, so P(0)/Z = 1/1.156517 = 0.864665, and the excited fraction is 1 − 0.864665 = 0.135335.',
            'Check: that excited fraction equals exactly q = e⁻² — the whole excited census is one e⁻ˣ, a tidy identity of the geometric series.',
            'Hence at x = 2 the ladder is a ground-state world with a 13.5 percent excited minority — the concrete face of the exponential starvation that keeps high-frequency modes unfunded.',
          ],
          figures: [{ svg: mod1BFig5(), caption: 'The population census at x = 2: heights 1, 0.135335, 0.018316, 0.002479 — the second rung carries under two percent of the ground rung.' }],
          answer: 'P(2)/P(0) = e⁻⁴ = 0.01831564; the excited fraction above the ground rung is 1 − (1−e⁻²)·… = e⁻² = 0.135335',
        },
      ] },
    ] },

    { kind: 'formula', name: 'Planck\u2019s postulate (the ladder)', latex: 'E_n = n\\,h\\nu, \\quad n = 0, 1, 2, \\dots', note: 'the rungs sit hν apart; h = 6.62607015×10⁻³⁴ J·s exact (2019 SI)' },
    { kind: 'formula', name: 'Quantum mean energy per mode', latex: '\\langle E \\rangle = \\dfrac{h\\nu}{e^{h\\nu/kT} - 1} = \\dfrac{x\\,kT}{e^{x} - 1}', note: 'from the geometric-series average of the Boltzmann-populated ladder; classical kT as x → 0' },
    { kind: 'formula', name: 'Planck distribution', latex: 'u(\\nu, T) = \\dfrac{8\\pi h\\nu^{3}}{c^{3}}\\; \\dfrac{1}{e^{h\\nu/kT} - 1}', note: 'mode census times quantum mean; the whole blackbody spectrum in one denominator' },
    { kind: 'formula', name: 'The two limits', latex: 'x \\to 0:\\; u \\to \\dfrac{8\\pi\\nu^2 kT}{c^3} \\quad (\\text{RJ}); \\qquad x \\to \\infty:\\; u \\approx \\dfrac{8\\pi h\\nu^3}{c^3} e^{-h\\nu/kT} \\quad (\\text{Wien})', note: 'one minus sign joins the classical tail and Wien\u2019s exponential' },
  ],
}

export const lessonMod1C: Lesson = {
  id: 'mod-the-radiation-laws',
  number: '1.3',
  title: 'The Radiation Laws',
  concepts: [
    'Stefan-Boltzmann law', 'radiated flux', 'Wien displacement law', 'energy density constant',
    'radiation pressure', 'planetary equilibrium temperature', 'cosmic microwave background',
  ],
  objectives: [
    'derive the Stefan-Boltzmann law by integrating Planck\u2019s distribution and verify σ = 2π⁵k⁴/(15h³c²) from the exact constants',
    'derive the Wien displacement law from the peak condition of the wavelength-form spectrum and read λ_max = b/T as one division',
    'explain why the frequency-form and wavelength-form spectra peak at different coordinates (the 882.6-vs-501.5 nm census)',
    'run the energy-balance ledger that fixes a planet\u2019s effective radiating temperature from its solar constant and albedo',
    'compute radiation pressures and energy densities of blackbody radiation, and place the cosmic microwave background on the same ladder',
  ],
  prerequisites: ['mod-plancks-postulate'],
  sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced'],
  blocks: [
    { kind: 'heading', text: 'Two Laws Hiding in One Curve' },
    { kind: 'para', text: 'The Planck distribution of lesson 1.2 is a complete description of the cavity spectrum — but a formula is not yet physics until its consequences are harvested. Two of the oldest empirical laws of thermal radiation turn out to be hiding inside it, and the harvesting is worth doing slowly because it teaches the two standard moves of mathematical physics: integrating a spectrum to get its TOTAL, and locating a spectrum\u2019s PEAK by differentiation. The total, integrated over all frequencies, delivers the Stefan-Boltzmann law — flux growing as the fourth power of temperature, with the constant σ expressible entirely through h, k and c. The peak, located by setting a derivative to zero, delivers the Wien displacement law — the peak wavelength inversely proportional to temperature, with the constant b the same harvest. Both constants were measured in the nineteenth century (Stefan in 1879 from Tyndall-style data; Wien\u2019s displacement from the 1890s spectra); Planck\u2019s derivation DERIVED both from two exact constants of the twentieth-century SI — the strongest possible confirmation that the quantum postulate was the right surgery.' },
    { kind: 'para', text: 'This lesson also collects the applied census. The displacement law read as one division places every hot body in the universe on one hyperbola: Sirius at 291.5 nanometres, the Sun at 501.5, a filament at 1073, a furnace at 1998, your skin at 9348, the cosmic microwave background at 1.06322 millimetres. The Stefan-Boltzmann law turns temperature into power: a square metre of black surface at your skin temperature pours out 459.3 watts; the Sun\u2019s surface pours 6.32007×10⁷. And the radiation itself carries pressure — p = u/3 — the lever Boltzmann used in 1884 to reach the T⁴ law years before the spectrum was known, and the lever that today levitates solar sails. Every number in this paragraph is pinned in the register and recomputed in the engine; by the end of the lesson you will have re-derived them all from the exact 2019-SI constants.' },
    { kind: 'para', text: 'Exam mapping, briefly. JEE Main\u2019s modern-physics unit tests the Stefan-Boltzmann scaling and Wien-displacement arithmetic almost every year — the doubling census (×16 flux, half the peak) is a favourite distractor generator. NEET repeats the Wien ordering questions. AP Physics 2\u2019s quantum unit carries blackbody radiation with released items on both laws, and its thermal unit reuses the energy-balance ledger this lesson runs for Earth. IPhO experimental problems have priced the displacement-law fit of real spectra. The derivations here (the Bose integral and the peak condition) are the olympiad-level content; the census applications are the school-level content — one lesson, both floors.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'Expect four question shapes: (1) flux-ratio arithmetic from σT⁴ (the 16× doubling census); (2) λ_max = b/T one-division applications across bodies; (3) conceptual items on WHY the T⁴ and 1/T laws follow from the spectrum\u2019s shape; (4) planetary-temperature ledgers in the AP style. The two-peak mismatch (882.6 vs 501.5 nm for the Sun) is a rarer but decisive conceptual item — it separates students who memorised the displacement law from those who understand per-frequency versus per-wavelength densities.' },
    { kind: 'terms', items: [
      { term: 'Stefan-Boltzmann law', def: 'the total radiated flux of a blackbody grows as the fourth power of temperature: j = σT⁴, with σ = 5.670374419×10⁻⁸ W m⁻² K⁻⁴' },
      { term: 'Stefan-Boltzmann constant', def: 'σ = 2π⁵k⁴/(15h³c²) — no longer a fitted number but a derived one, assembled from the exact 2019-SI constants' },
      { term: 'energy density constant', def: 'a = 4σ/c = 7.565733×10⁻¹⁶ J m⁻³ K⁻⁴ — the coefficient of T⁴ in the TOTAL energy density of blackbody radiation' },
      { term: 'Wien displacement law', def: 'λ_max T = b = 2.897771955×10⁻³ m·K — the spectrum\u2019s peak slides inversely with temperature' },
      { term: 'radiation pressure', def: 'blackbody radiation of energy density u exerts pressure p = u/3 on its enclosure — the lever of Boltzmann\u2019s 1884 derivation and of solar sails' },
      { term: 'effective radiating temperature', def: 'the temperature a planet\u2019s surface would need to re-radiate the absorbed solar power as a blackbody: T_eff = [S(1−A)/(4σ)]^(1/4)' },
      { term: 'cosmic microwave background', def: 'the 2.72548 K blackbody spectrum filling the universe — the displacement law\u2019s coldest entry, peaking at 1.06322 mm' },
      { term: 'Bose integral', def: 'the definite integral ∫₀^∞ x³/(eˣ−1) dx = π⁴/15 ≈ 6.4939 — the special value of mathematics that makes the T⁴ law exact' },
    ] },

    { kind: 'heading', text: 'The Stefan-Boltzmann Law from the Distribution' },
    { kind: 'para', text: 'Integrate the Planck distribution over all frequencies and the total radiant energy density falls out. The integral looks forbidding — a cubic frequency over an exponential minus one — but the substitution x = hν/kT tames it completely. All the h, k and T dependence gathers into the substitution\u2019s prefactor, and the frequency integral becomes a pure number: ∫₀^∞ x³/(eˣ−1) dx = π⁴/15, one of the celebrated Bose integrals. The result is a T⁴ law with a coefficient assembled entirely from h, k and c — the temperature-exponent Stefan had read off laboratory data in 1879, now derived from the quantum postulate.' },
    { kind: 'derivation', title: 'The total energy density and the Stefan-Boltzmann constant', statement: 'Integrate the Planck distribution u(ν, T) over all frequencies, show the total is $aT^4$, and evaluate the constants to find $\\sigma = 2\\pi^5 k^4/(15 h^3 c^2) = 5.670374419\\times10^{-8}$ W m⁻² K⁻⁴ for the flux.', steps: [
      { label: 'Write the integral', explanation: '$u_{total}(T) = \\int_0^\\infty \\frac{8\\pi h \\nu^3}{c^3} \\frac{\\mathrm{d}\\nu}{e^{h\\nu/kT}-1}$ — the mode census times the quantum mean, summed over every drawer.', },
      { label: 'Substitute x = hν/kT', explanation: 'With ν = xkT/h and dν = (kT/h)dx, the integrand becomes $\\frac{8\\pi h}{c^3} \\frac{(xkT/h)^3}{e^x-1} \\frac{kT}{h} = \\frac{8\\pi k^4 T^4}{h^3 c^3} \\frac{x^3}{e^x - 1}$ — every dimensional factor outside, a pure shape integral inside.', },
      { label: 'Evaluate the Bose integral', explanation: '$\\int_0^\\infty \\frac{x^3}{e^x-1}\\mathrm{d}x = \\frac{\\pi^4}{15} = 6.4939$ — expand 1/(eˣ−1) as a geometric series Σ e^(−nx) and integrate term by term: Σ 6/n⁴ = 6·(π⁴/90) = π⁴/15. The engine verifies this numerically by quadrature.', },
      { label: 'Assemble the energy density', explanation: '$u_{total} = \\frac{8\\pi^5 k^4}{15 h^3 c^3} T^4 = aT^4$ with $a = 4\\sigma/c$ — the energy density constant 7.565733×10⁻¹⁶ J m⁻³ K⁻⁴.', },
      { label: 'Flux from energy density', explanation: 'Radiation isotropically filling a cavity streams out of a hole with flux $j = c\\,u_{total}/4$ (the geometric 1/4 from angular averaging): $j = \\sigma T^4$ with $\\sigma = \\frac{2\\pi^5 k^4}{15 h^3 c^2}$.', },
      { label: 'Evaluate σ from the exact constants', explanation: '$\\sigma = 2\\pi^5 (1.380649\\times10^{-23})^4 / (15 (6.62607015\\times10^{-34})^3 (299792458)^2) = 5.670374419\\times10^{-8}$ W m⁻² K⁻⁴ — the CODATA value to ten digits, from constants fixed by definition in 2019.', },
    ], result: '$j = \\sigma T^4$ with $\\sigma = 2\\pi^5 k^4/(15h^3c^2) = 5.670374419\\times10^{-8}$ W m⁻² K⁻⁴, and $u_{total} = aT^4$ with $a = 4\\sigma/c$.' },
    { kind: 'para', text: 'The census applications follow immediately. One square metre of blackbody surface at 300 K radiates σT⁴ = 5.670374419×10⁻⁸ × 8.1×10⁹ = 459.3002 watts — your body\u2019s order of radiated power, which is why thermal cameras work and why houses insulate. At 400 K the same square metre pours 1451.615 watts; at 600 K, 7348.803. The doubling census is the exam generator: 600 K is twice 300 K, and the flux ratio is 2⁴ = 16 exactly — 7348.803/459.3002 = 16.000. At the Sun\u2019s effective surface temperature of 5778 K the flux reaches σT⁴ = 6.32007×10⁷ W/m² — sixty-three megawatts per square metre of photosphere, the number that, diluted over the inverse-square spread to Earth\u2019s orbit, becomes the 1361 W/m² solar constant this lesson balances later.' },
    { kind: 'figure', svg: mod1CFig1(), caption: 'The Stefan-Boltzmann growth. The flux climbs as T⁴: 459.30 W/m² at 300 K, 1451.6 at 400 K, 7348.8 at 600 K — the doubling census ×16 marked in teal.' },
    { kind: 'table', caption: 'The flux census σT⁴ (all values pinned in the register)', head: ['temperature', 'flux per m²', 'note'], rows: [
      ['300 K', '459.3002 W/m²', 'skin-temperature blackbody; the thermal-camera band'],
      ['400 K', '1451.615 W/m²', 'scalding surface — 3.16× the 300 K flux (4⁴/3⁴ = 3.16)'],
      ['600 K', '7348.803 W/m²', 'exactly 16× the 300 K flux (2⁴)'],
      ['1450 K', '2.50659×10⁵ W/m²', 'a furnace glow — visibly orange'],
      ['5778 K', '6.32007×10⁷ W/m²', 'the solar photosphere — 63.2 MW per m²'],
    ] },
    { kind: 'example', title: 'The doubling census as an exam move: 300 K to 600 K and back', steps: [
      'Sol. Split: the ratio needs no constants at all.',
      'Take the law: flux ratio = (T₂/T₁)⁴ — the σ cancels.',
      'Now, the doubling: (600/300)⁴ = 2⁴ = 16 — the hotter square metre radiates sixteen times as much.',
      'Now, the reverse census: a body cooling from 600 K to 300 K drops to one-sixteenth of its flux — which is why a cooling furnace plummets through visible dull red into the dark infrared so fast.',
      'Hence any exam question on radiated-power ratios is one exponent away from done: (ratio)⁴.',
    ] },
    { kind: 'para', text: 'A word on the flux-to-density bridge, because it earns marks. The integration above produces an ENERGY DENSITY (joules per cubic metre); the Stefan-Boltzmann law quotes a FLUX (watts per square metre leaving a surface). The bridge is the geometric factor c/4: inside an isotropic cavity the radiation streams equally in all directions, and the net effusion through a small hole gathers the hemisphere-weighted average, dividing the isotropic flow c·u by 4. The same 1/4 is why the planetary balance carries the 4 in its 4σT⁴ denominator: a planet radiates from its whole sphere (4πR²) while intercepting with a disc (πR²), and the ratio is exactly the geometry of effusion. Nothing in the bridge is quantum — it is pure solid-angle bookkeeping — which is why it served Boltzmann in 1884 and serves solar-sail engineers today.' },
    { kind: 'callout', tone: 'insight', title: 'Why the fourth power is the quantum\u2019s fingerprint', text: 'Stefan guessed T⁴ from data in 1879; Boltzmann derived it in 1884 from thermodynamics plus the radiation pressure p = u/3 — without knowing anything about the spectral shape. Neither man could explain WHY the exponent is four. Planck\u2019s derivation shows it: the exponent counts the machinery — three factors of the mode census (ν² inside the integral\u2019s ν³) plus one from the substitution\u2019s measure, all riding on the single T that lives in x = hν/kT. The T⁴ law is the integrated shadow of the spectrum\u2019s shape, and its exactness for blackbodies is one of physics\u2019 cleanest checks that the quantum statistics are right.' },

    { kind: 'heading', text: 'The Wien Displacement Law, Derived' },
    { kind: 'para', text: 'The second harvest locates the peak. In the wavelength form u(λ, T) = 8πhc/λ⁵ · 1/(e^{hc/λkT} − 1), set the derivative with respect to λ to zero. The equation that survives is transcendental — it has no closed-form solution — but it is a beautiful one: 5(1 − e⁻ˣ) = x with x = hc/(λkT). Solving numerically (the engine runs a bisection) gives x = 4.965114231730742, so the peak wavelength obeys λ_max T = hc/(k·4.9651…) = 2.897771955×10⁻³ m·K — Wien\u2019s b, derived from the exact constants. The 5 is the fingerprint of the wavelength form\u2019s λ⁵ prefactor; in the frequency form the same move produces 3(1 − e⁻ˣ) = x and the peak x = 2.8214393721220787 — a DIFFERENT number, and the source of one of physics\u2019 best teaching traps, taken up two sections down.' },
    { kind: 'para', text: 'The displacement law is the most broadly useful one-liner in thermal physics: it is a single division. Sirius A at 9940 K peaks at 2.897771955×10⁻³/9940 = 291.5 nm — ultraviolet, which is why hot blue-white stars outshine the Sun in UV. The Sun at 5778 K peaks at 501.5 nm — green, mid-visible (evolution noticed). A 2700 K filament peaks at 1073 nm — just past the visible red, which is why incandescent light is warm-toned and inefficient: most of its power sits in the infrared. A furnace at 1450 K peaks at 1998 nm; your 310 K skin at 9348 nm — the 9-10 µm band where thermal imaging cameras and passive-infrared sensors live. And the coldest natural blackbody, the cosmic microwave background at 2.72548 K, peaks at 1.06322 millimetres — microwave, as its name promises. One hyperbola, every hot body in the universe on it.' },
    { kind: 'derivation', title: 'The peak condition and the displacement constant', statement: 'Show that the wavelength-form Planck spectrum peaks where $hc/(\\lambda kT) = x$ solves $5(1 - e^{-x}) = x$, and evaluate $b = hc/(kx) = 2.897771955\\times10^{-3}$ m·K.', steps: [
      { label: 'Write the wavelength form', explanation: '$u(\\lambda, T) = \\frac{8\\pi hc}{\\lambda^5} \\frac{1}{e^{hc/\\lambda kT} - 1}$ — the frequency census transcribed to per-wavelength density.', },
      { label: 'Differentiate', explanation: 'With $x = hc/\\lambda kT$ (so u ∝ x⁵/(eˣ − 1) up to T⁵ factors), setting du/dλ = 0 becomes d/dx [x⁵/(eˣ − 1)] = 0.', },
      { label: 'Reduce to the transcendental equation', explanation: 'The product rule gives $5x^4(e^x - 1) - x^5 e^x = 0$, i.e. $5(1 - e^{-x}) = x$ — after dividing out x⁴eˣ, the cleanest transcendental equation in the chapter.', },
      { label: 'Solve numerically', explanation: 'Bisection (the engine runs it) gives x = 4.965114231730742. There is no closed form — the equation mixes algebraic and exponential terms — but the root is universal: EVERY blackbody peaks at this same x.', },
      { label: 'Assemble b', explanation: 'At the peak, λ T = hc/(kx) = (6.62607015×10⁻³⁴ × 299792458)/(1.380649×10⁻²³ × 4.965114231730742) = 2.897771955×10⁻³ m·K — Wien\u2019s displacement constant from exact inputs.', },
      { label: 'Read it as an instrument', explanation: 'λ_max = 2.897771955×10⁻³/T: Sirius 291.5 nm (9940 K), Sun 501.5 nm (5778 K), filament 1073 nm (2700 K), furnace 1998 nm (1450 K), skin 9348 nm (310 K), room 9659 nm (300 K), CMB 1.06322 mm (2.72548 K) — the whole census of this lesson from one division.', },
    ], result: '$\\lambda_{max} T = b = 2.897771955\\times10^{-3}$ m·K with the universal peak coordinate x = 4.965114231730742.' },
    { kind: 'figure', svg: mod1CFig2(), caption: 'The displacement hyperbola. Every blackbody in the universe sits on λ_max T = b: Sirius (291.5 nm), the Sun (501.5 nm), a filament (1073 nm), skin (9348 nm), the CMB (1.06322 mm).' },
    { kind: 'example', title: 'Reading the hyperbola for a furnace: λ_max at 1450 K', steps: [
      'Sol. Split: the displacement law is one division.',
      'Take the division: λ_max = 2.897771955×10⁻³ / 1450 = 1.99846×10⁻⁶ m = 1.99846 µm.',
      'Now, interpret: 2 µm sits in the near infrared — beyond the deepest red the eye holds.',
      'Hence a 1450 K furnace glows dull orange-red precisely because its peak has slid past the visible band\u2019s edge: what you SEE of a hot object is the short-wavelength tail of a spectrum peaked in the invisible.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'The universal peak coordinate', text: 'The bisection\u2019s root x = 4.9651 is not just a step to b — it is a cosmic constant in its own right. Every blackbody spectrum, from the CMB to a blast furnace, peaks at the SAME dimensionless coordinate x = hc/(λkT) = 4.9651. Temperature scales the axes; the shape (and therefore the peak\u2019s position on the ruler) is fixed by the quantum statistics alone. When lesson 1.4 draws isotherm families, the peak trace IS this hyperbola, and the CMB\u2019s 1.06322 mm peak sits at x = 4.9651 exactly like the Sun\u2019s 501.5 nm.' },

    { kind: 'heading', text: 'The Two Peaks and Why They Differ' },
    { kind: 'para', text: 'Here is the trap the examiners love. The frequency-form spectrum u(ν, T) peaks where 3(1 − e⁻ˣ) = x, at x = 2.8214393721220787 — call it ν_max = 2.8214·kT/h. For the Sun (5778 K) that is ν_max = 3.39684×10¹⁴ Hz. Now convert naively: λ = c/ν_max = 299792458/3.39684×10¹⁴ = 882.6 nm. But the wavelength-form spectrum peaks at 501.5 nm! Both computations are correct; the wavelengths disagree because the two spectra are DIFFERENT FUNCTIONS — u(ν) is energy per unit FREQUENCY interval, u(λ) is energy per unit WAVELENGTH interval. A fixed slice dλ contains a varying number of Hz-slices (dν = c dλ/λ²), so the two densities redistribute and their maxima fall at different coordinates. The 882.6-versus-501.5 nanometre mismatch is not a paradox; it is the honest face of a change of variable.' },
    { kind: 'para', text: 'The practical moral has two halves. First, when a question says "the peak", it must say of WHAT: peak of the per-frequency spectrum (use x = 2.8214 and the kT/h ruler) or peak of the per-wavelength spectrum (use b/T). Mixing them produces real physical errors — a classic one is mis-locating the Sun\u2019s output as "peaked at 882 nm, in the infrared," which would make photovoltaics look hopeless. Second, the mismatch deepens with temperature asymmetry: the frequency peak sits at LOWER x than the wavelength peak (2.8214 vs 4.9651), so the per-frequency spectrum always peaks at a comparatively higher frequency than the per-wavelength spectrum\u2019s corresponding wavelength — the u(ν) curve leans into the blue, u(λ) into the red.' },
    { kind: 'figure', svg: mod1CFig3(), caption: 'The two-peak census at 5778 K. Left: the per-frequency spectrum peaks at ν_max = 3.39684×10¹⁴ Hz. Right: the per-wavelength spectrum peaks at λ_max = 501.5 nm. The naive conversion c/ν_max = 882.6 nm matches neither — different densities, different peaks.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: "peak wavelength" and "peak frequency" are different questions', text: 'Whenever an exam, a datasheet or a news article quotes a blackbody peak, check which density it means. Wien\u2019s b/T answers the PER-WAVELENGTH question. The per-frequency peak answers ν_max = 2.8214 kT/h. Both are right; converting between them by λ = c/ν is wrong. The 5 and the 3 in the two transcendental equations are the whole difference — and the 381-nanometre gap they open for the Sun is the check-sum that catches the error.' },

    { kind: 'list', marker: 'roman', items: [
      'For example, the census pair for the Sun: the per-frequency peak 3.39684×10¹⁴ Hz and the per-wavelength peak 501.5 nm — both derived, both honest, separated by the Jacobian dν = c dλ/λ².',
      'For example, the same trap at room temperature: the per-wavelength peak sits at 9.659 µm, while the per-frequency peak lands at 2.8214 × kT/h = 1.7596×10¹³ Hz — whose naive wavelength, 17.03 µm, is again NOT the Wien answer.',
      'For example, the exam discipline: read which density the question quotes, apply the matching root (4.9651 for λ-form, 2.8214 for ν-form), and never convert between the peaks directly.',
    ] },
    { kind: 'para', text: 'One more cross-check closes the loop between this lesson and the last. The photon that carries the Sun\u2019s peak wavelength — 501.5 nm — holds an energy hc/λ = 2.472178 eV, which is 4.9651 × kT at 5778 K: the universal peak coordinate made tangible. Every blackbody\u2019s dominant photon carries 4.9651 kT, from Sirius\u2019s 7.25-eV ultraviolet quanta to the CMB\u2019s 0.00066-eV microwave whispers. When chapter 2 meets the photoelectric effect, the electron-volt energies of this census become the currencies electrons actually exchange; here they simply certify that the displacement law and the photon energy are one ledger read at two heights.' },
    { kind: 'heading', text: 'Radiation in the World: Pressure, Planets and the CMB' },
    { kind: 'para', text: 'Radiation carries momentum as well as energy, and for blackbody radiation the ledger is exact: the pressure on an enclosure wall is p = u/3, one third of the energy density. At the Sun\u2019s surface, the total energy density is u = aT⁴ = 7.565733×10⁻¹⁶ × (5778)⁴ = 0.843259 J/m³ — so the radiation there pushes with p = 0.281086 pascals, about three millionths of an atmosphere: small against the gas pressure, but decisive for the radiation\u2019s own dynamics. Historically this 1/3 was Boltzmann\u2019s 1884 lever: combining radiation pressure with the adiabatic thermodynamics of light, he derived the T⁴ law twelve years before Planck and without any quantum — the one classical crown of the subject, and the reason p = u/3 belongs in every radiation census. Today the same pressure, at viable intensities, drives solar sails; in laboratories, optical tweezers live on it.' },
    { kind: 'para', text: 'The planetary ledger combines both laws into the most consequential piece of arithmetic in climate physics. A planet at orbital distance r receives the solar constant S diluted as S(r) = S(1 AU)·(1 AU/r)² — for Earth, 1361 W/m². The disc the planet presents (πR²) intercepts a fraction of that power — for Earth πR²S = π × (6.371×10⁶)² × 1361 = 1.73545×10¹⁷ watts — while the planet re-radiates from its WHOLE surface (4πR²) at σT⁴. A fraction A = 0.306 of the incoming power (clouds, ice, aerosols) is reflected straight back and never enters the thermal ledger. Balancing absorbed against radiated: πR²S(1 − A) = 4πR²σT⁴, so T_eff = [S(1 − A)/(4σ)]^(1/4) = [1361 × 0.694/(4 × 5.670374419×10⁻⁸)]^(1/4) = 254.031 K. Without any albedo the number would be 278.321 K — and the measured global mean surface temperature is higher still, near 288 K: the 34-kelvin gap between the 254-kelvin radiating level and the surface is the greenhouse effect\u2019s headline, and this one-line balance is where it is measured from.' },
    { kind: 'derivation', title: 'The planetary equilibrium temperature', statement: 'A planet at solar constant S with albedo A re-radiates as a blackbody. Show $T_{eff} = \\left[\\frac{S(1-A)}{4\\sigma}\\right]^{1/4}$ and evaluate it for Earth (S = 1361 W/m², A = 0.306).', steps: [
      { label: 'Intercepted power', explanation: 'The planet presents a disc of area πR² to the solar beam: intercepted = πR²S = π × (6.371×10⁶)² × 1361 = 1.73545×10¹⁷ W.', },
      { label: 'Absorbed after albedo', explanation: 'A fraction A is reflected without thermal consequence: absorbed = (1 − A)·πR²S = 0.694 × 1.73545×10¹⁷ = 1.20445×10¹⁷ W.', },
      { label: 'Radiated power', explanation: 'The whole sphere radiates as a blackbody: radiated = 4πR²·σT⁴ — the rotating surface averages day and night into one global temperature.', },
      { label: 'Balance and cancel', explanation: 'Setting radiated = absorbed cancels πR² entirely — the planet\u2019s SIZE never enters: (1 − A)S = 4σT⁴.', },
      { label: 'Solve for T', explanation: '$T = \\left[\\frac{S(1-A)}{4\\sigma}\\right]^{1/4} = \\left[\\frac{1361 \\times 0.694}{4 \\times 5.670374419\\times10^{-8}}\\right]^{1/4} = (4.1636\\times10^{9})^{1/4} = 254.031$ K.', },
      { label: 'The albedo-free comparison', explanation: 'With A = 0 the same ledger gives 278.321 K — the 24.29 K difference is the albedo\u2019s whole effect, and the further ~34 K rise to the measured 288 K surface temperature is the greenhouse\u2019s, riding on top of this baseline.', },
    ], result: 'T_eff(Earth) = 254.031 K (S = 1361 W/m², A = 0.306); without albedo, 278.321 K.' },
    { kind: 'figure', svg: mod1CFig4(), caption: 'The Earth energy balance. The intercepted disc (πR²S = 1.73545×10¹⁷ W), the albedo refund (A = 0.306), and the whole-sphere re-radiation balance at T_eff = 254.031 K.' },
    { kind: 'para', text: 'The coldest entry on the displacement hyperbola deserves its own sentence, because it is the universe\u2019s largest blackbody experiment. The cosmic microwave background is the thermal radiation of the early universe, cooled by 13.8 billion years of expansion to T = 2.72548 K. Its spectrum is the most perfect blackbody ever measured — space itself is the cavity — and it obeys every law of this lesson: the displacement law puts its peak at 2.897771955×10⁻³/2.72548 = 1.06322 mm (microwave, hence the name); lesson 1.4 will place its peak at the universal coordinate x = 4.9651 exactly like the Sun\u2019s; and its energy density, aT⁴ = 7.565733×10⁻¹⁶ × (2.72548)⁴ ≈ 4.17×10⁻¹⁴ J/m³, is the radiation floor of the cosmos — about 400 photons per cubic centimetre, the most abundant particles of physics after nothing at all. Every formula on this page scales without amendment from a blast furnace to the whole sky; that is what "universal" means in Planck\u2019s law.' },
    { kind: 'callout', tone: 'exam', title: 'The applied census at exam weight', text: 'Four applications carry the marks in this register: the flux census (σT⁴ with the 16× doubling), the displacement division (b/T across bodies), the radiation-pressure formula p = u/3 (a favourite IPhO half-marks item), and the planetary ledger (the AP Physics 2 released-question shape). Each is one line of arithmetic on the two derived constants — and each is recomputed in this lesson\u2019s engine from the exact 2019-SI inputs, so the numbers you quote are the numbers the SI quotes.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The total radiated flux of a blackbody at temperature T is',
        options: ['proportional to T, with the constant c', 'proportional to T³, because the mode census grows as ν²', 'proportional to T⁴, with σ = 2π⁵k⁴/(15h³c²)', 'proportional to T⁵, following the spectral peak', 'independent of T once the cavity is sealed'],
        answer: 2,
        explain: 'Integrating the Planck distribution (substitute x = hν/kT) gathers every T dependence into one T⁴ factor times the Bose integral π⁴/15. T³ ignores the substitution\u2019s measure; T⁵ is the PEAK HEIGHT\u2019s law (lesson 1.4), not the total; and a sealed cavity still fills with radiation whose density grows as T⁴.',
      },
      {
        q: 'The Wien displacement constant b = 2.897771955×10⁻³ m·K follows from the transcendental equation',
        options: ['3(1 − e⁻ˣ) = x, the frequency-form condition', 'eˣ = 5x, with x = 1.9220', 'x⁵e⁻ˣ = 1, with x = 1', '5(1 − e⁻ˣ) = x, solved by bisection at x = 4.9651', '5e⁻ˣ = x, with x ≈ 0.007'],
        answer: 3,
        explain: 'The wavelength-form spectrum carries a λ⁻⁵ prefactor, and setting du/dλ = 0 reduces exactly to 5(1 − e⁻ˣ) = x — no closed form, bisection root 4.965114231730742, and b = hc/(kx). The 3(1 − e⁻ˣ) = x equation is the FREQUENCY-form condition (root 2.8214) — the trap this lesson dissects; the other options are algebraic ghosts.',
      },
      {
        q: 'The Sun\u2019s per-frequency spectrum peaks at ν_max = 3.39684×10¹⁴ Hz. Converting by λ = c/ν_max gives 882.6 nm, but the quoted "solar peak wavelength" is 501.5 nm. The resolution is',
        options: ['one of the two spectra is mis-measured', 'the two spectra are different densities (per-Hz vs per-λ); their maxima legitimately fall at different coordinates', 'the conversion forgot the factor 2π', 'Wien\u2019s law applies only at radio wavelengths', 'the Sun\u2019s spectrum is not a blackbody, so the laws fail'],
        answer: 1,
        explain: 'u(ν) and u(λ) are energy per unit frequency and per unit wavelength — different functions related by a non-constant Jacobian (dν = c dλ/λ²), so their maxima differ (x = 2.8214 vs 4.9651). No mis-measurement, no missing 2π, no failure of the laws: the Sun\u2019s spectrum is the textbook blackbody, and the 381-nm gap is the honest signature of a change of variable.',
      },
      {
        q: 'A square metre of blackbody surface at 600 K radiates how much power, and what is the ratio to a 300 K surface?',
        options: ['7348.8 W, ×16', '459.3 W, equal', '1837.2 W, ×4', '14697.6 W, ×32', '459300 W, ×1000'],
        answer: 0,
        explain: 'σT⁴ at 600 K: 5.670374419×10⁻⁸ × 1.296×10¹¹ = 7348.803 W/m². The ratio to 300 K is (600/300)⁴ = 2⁴ = 16 exactly — the doubling census. ×4 would be the T² error, ×32 confuses the peak-height law (T⁵, lesson 1.4) with the flux law, and ×1000 is off the chart.',
      },
      {
        q: 'Earth\u2019s effective radiating temperature comes out 254.031 K with albedo A = 0.306. Which statement follows correctly?',
        options: ['the calculation proves the greenhouse effect does not exist', '254.031 K is the surface temperature you would measure at the equator at noon', 'the 254.031 K applies only to the night side', 'the calculation ignores rotation entirely and is therefore invalid', 'the size of the planet cancels from the balance; 254.031 K is the blackbody temperature the whole planet must radiate at, and the measured surface sits ~34 K warmer because of the atmosphere\u2019s greenhouse'],
        answer: 4,
        explain: 'Balancing πR²S(1−A) against 4πR²σT⁴ cancels R completely — the result is a planet-wide effective radiating temperature, not a local surface reading. The measured global surface (~288 K) sits ~34 K above the effective level because greenhouse gases re-absorb part of the outgoing radiation — the balance this lesson runs is precisely the baseline against which that gap is measured. Rotation is smuggled honestly into the whole-sphere average.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the Stefan-Boltzmann law and report the exact value of its constant.',
          solution: [
            'Sol. Split the law from the constant.',
            'Take the law: a blackbody surface of one square metre at temperature T radiates j = σT⁴ watts.',
            'Now, the constant: σ = 5.670374419×10⁻⁸ W m⁻² K⁻⁴ — and this is not a fitted number but 2π⁵k⁴/(15h³c²), assembled from the exact 2019-SI constants.',
            'Hence the whole thermal-emission ledger of physics rests on one derived constant.',
          ],
          answer: 'j = σT⁴ with σ = 5.670374419×10⁻⁸ W m⁻² K⁻⁴ = 2π⁵k⁴/(15h³c²)',
        },
        {
          q: 'Why do all accelerated charges radiate, and why does that make a cavity\u2019s walls radiate at its temperature?',
          solution: [
            'Sol. Split the mechanism from the consequence.',
            'Take the mechanism: Maxwell\u2019s theory makes any accelerating charge shed electromagnetic waves — a thermal wall is matter whose charges jiggle thermally, so the wall radiates.',
            'Now, the consequence: the jiggle is set by temperature (equipartition), so the emitted spectrum is the thermal spectrum — and inside a cavity the re-absorption and re-emission at the walls drives the field to the universal blackbody distribution.',
            'Hence radiation is not optional for matter above zero: it is the electromagnetic voice of thermal motion.',
          ],
          answer: 'accelerated charges radiate (Maxwell); thermal motion accelerates the wall\u2019s charges, so walls radiate and thermalise the cavity field at the wall temperature',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A furnace glows at 1450 K. Find its peak wavelength and state which spectral band it sits in.',
          solution: [
            'Sol. Split: one division of the displacement product.',
            'Take the division: λ_max = 2.897771955×10⁻³ / 1450 = 1.99846×10⁻⁶ m.',
            'Now, the band: 1.99846 µm ≈ 2.0 µm — the near infrared, just past the deepest visible red.',
            'Hence the furnace\u2019s visible glow (dull orange) is its short-wavelength tail; the peak itself is invisible.',
          ],
          answer: '1.99846 µm — near infrared',
        },
        {
          q: 'A body doubles in absolute temperature. State, with reasons, what happens to its total radiated flux and to its peak wavelength.',
          solution: [
            'Sol. Split the two laws.',
            'Take the flux: σT⁴ scales as T⁴, so doubling T multiplies the flux by 2⁴ = 16.',
            'Now, the peak: λ_max T = b is a constant product, so doubling T halves λ_max.',
            'Hence the hotter body blazes sixteenfold and shifts blue-ward by half — both moves on one census pair (see the figure).',
          ],
          figures: [{ svg: mod1CFig5(), caption: 'The census behind the doubling: 459.30 W/m² at 300 K and 7348.80 W/m² at 600 K — a factor of exactly 16.' }],
          answer: 'flux ×16; λ_max halved',
        },
        {
          q: 'The cosmic microwave background is a 2.72548 K blackbody. Find its peak wavelength and name the band.',
          solution: [
            'Sol. Split: one division, one naming.',
            'Take the division: λ_max = 2.897771955×10⁻³ / 2.72548 = 1.06322×10⁻³ m.',
            'Now, the band: 1.06322 mm is the microwave band — which is exactly why the 1964 discovery is called the cosmic MICROWAVE background.',
            'Hence the displacement law reaches from Sirius\u2019s ultraviolet to the universe\u2019s coldest glow with the same one-division move.',
          ],
          answer: '1.06322 mm — microwave',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Compute Earth\u2019s effective radiating temperature with S = 1361 W/m² and A = 0.306, and compare with the albedo-free value.',
          solution: [
            'Sol. Split: the balance gives T = [S(1−A)/(4σ)]^(1/4).',
            'Take the numerator: 1361 × 0.694 = 944.534 W/m².',
            'Now, the denominator: 4σ = 2.26815×10⁻⁷ W m⁻² K⁻⁴.',
            'Divide: 944.534/2.26815×10⁻⁷ = 4.1636×10⁹ K⁴.',
            'Take the fourth root: (4.1636×10⁹)^(1/4) = 254.031 K.',
            'Now, the comparison: without albedo, (1361/2.26815×10⁻⁷)^(1/4) = 278.321 K — 24.29 K warmer.',
            'Hence Earth reflects away enough sunlight to cool its blackbody baseline by 24 degrees; the atmosphere\u2019s greenhouse adds ~34 K back at the surface.',
          ],
          figures: [{ svg: mod1CFig7(), caption: 'The ledger: intercepted 1.73545×10¹⁷ W, absorbed 1.20445×10¹⁷ W, radiating level 254.031 K, albedo-free 278.321 K.' }],
          answer: 'T_eff = 254.031 K; albedo-free 278.321 K (a 24.29 K albedo effect)',
        },
        {
          q: 'Show that blackbody radiation of energy density u exerts pressure p = u/3, and compute the pressure at the Sun\u2019s surface.',
          solution: [
            'Sol. Split the argument from the number.',
            'Take the argument: an isotropic radiation field carries momentum flux; reflecting and absorbing walls feel one third of the energy density as pressure — p = u/3 (the result Boltzmann wielded in 1884).',
            'Now, the number: u = aT⁴ at the Sun = 7.565733×10⁻¹⁶ × (5778)⁴ = 0.843259 J/m³.',
            'Multiply: p = 0.843259/3 = 0.281086 Pa.',
            'Hence solar-surface radiation pushes with about three millionths of an atmosphere — negligible against gas pressure, but the very lever that once derived the T⁴ law classically.',
          ],
          answer: 'p = u/3; at 5778 K, u = 0.843259 J/m³ and p = 0.281086 Pa',
        },
        {
          q: 'Compute the total energy density of blackbody radiation at the Sun\u2019s effective temperature, and verify it against 4σT⁴/c.',
          solution: [
            'Sol. Split: u_total = aT⁴ with a = 4σ/c.',
            'Take a: 4 × 5.670374419×10⁻⁸ / 299792458 = 7.565733×10⁻¹⁶ J m⁻³ K⁻⁴.',
            'Now, the fourth power: (5778)⁴ = 1.11466×10¹⁵ K⁴.',
            'Multiply: u = 7.565733×10⁻¹⁶ × 1.11466×10¹⁵ = 0.843259 J/m³.',
            'Now, the cross-check: 4σT⁴/c = 4 × 6.32007×10⁷ / 2.99792458×10⁸ = 0.843259 J/m³ — identical, as the identity a = 4σ/c demands.',
            'Hence one cubic metre of solar-surface radiation carries under a joule — but it streams it across 3×10⁸ metres every second.',
          ],
          answer: 'u_total(5778 K) = 0.843259 J/m³ (= 4σT⁴/c, identity verified)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Compute the solar surface flux σT⁴ at 5778 K, and the photon energy at the resulting peak wavelength.',
          solution: [
            'Sol. Split: two one-line laws.',
            'Take the flux: σT⁴ = 5.670374419×10⁻⁸ × (5778)⁴ = 6.32007×10⁷ W/m².',
            'Now, the peak: λ_max = 2.897771955×10⁻³/5778 = 5.015182×10⁻⁷ m.',
            'Now, the photon: E = hc/λ = (6.62607015×10⁻³⁴ × 299792458)/5.015182×10⁻⁷ = 3.9608×10⁻¹⁹ J = 2.472178 eV.',
            'Hence the solar photosphere pours 63.2 MW/m² in photons of about 2.47 eV each — the numbers that, spread over Earth\u2019s orbit, run the planet\u2019s climate.',
          ],
          figures: [{ svg: mod1CFig6(), caption: 'The one-division instrument: three bodies read off the displacement hyperbola — Sun 501.5 nm, furnace 1.998 µm, room 9.659 µm.' }],
          answer: '6.32007×10⁷ W/m²; photons at the peak carry 2.472178 eV',
        },
        {
          q: 'How many times more flux does a 600 K blackbody radiate than a 300 K one, and how much more than a 400 K one? Report exact ratios.',
          solution: [
            'Sol. Split: ratios need no constants.',
            'Take the 600/300 ratio: (600/300)⁴ = 2⁴ = 16 exactly.',
            'Now, the 600/400 ratio: (600/400)⁴ = 1.5⁴ = 5.0625.',
            'Check against the census: 7348.803/1451.615 = 5.0625 — the same to six digits.',
            'Hence flux ratios are fourth-power ratios: the whole σT⁴ law in one exponent.',
          ],
          figures: [{ svg: mod1CFig5(), caption: 'The three-bar census: 459.3, 1451.6, 7348.8 W/m² — the ratios 16 and 5.0625 visible as bar heights.' }],
          answer: '×16 against 300 K; ×5.0625 against 400 K',
        },
        {
          q: 'A laser laboratory reports a radiation energy density of 0.843259 J/m³ — the solar-surface value. What radiation pressure does it exert, and how does it compare with atmospheric pressure?',
          solution: [
            'Sol. Split: p = u/3, then compare.',
            'Take the pressure: p = 0.843259/3 = 0.281086 Pa.',
            'Now, the comparison: atmospheric pressure is 101325 Pa, so the ratio is 0.281086/101325 = 2.774×10⁻⁶ — under three parts per million.',
            'Hence even the Sun\u2019s-surface radiation density pushes feebly against matter — and yet sails fly on it at practical intensities, because in space there is nothing to oppose it.',
          ],
          answer: '0.281086 Pa — about 2.774×10⁻⁶ of an atmosphere',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Derive the Wien displacement law from the peak condition 5(1 − e⁻ˣ) = x, explaining why the equation has no closed-form solution and how the bisection finds x = 4.9651.',
          solution: [
            'Sol. Split the derivation from the numerics.',
            'Take the peak condition: u(λ) ∝ x⁵/(eˣ − 1) with x = hc/λkT; setting du/dx = 0 gives 5x⁴(eˣ − 1) − x⁵eˣ = 0, which divides by x⁴eˣ to 5(1 − e⁻ˣ) = x.',
            'Now, the solvability: the equation mixes an algebraic term (x) with an exponential (e⁻ˣ) — no elementary closed form exists, which is why Wien\u2019s constant is quoted numerically.',
            'Now, the bisection: f(x) = 5(1 − e⁻ˣ) − x is negative at small x (−x dominates) and positive at large x (5 dominates); a sign change brackets the root, and halving the bracket 200 times pins x = 4.965114231730742 to twelve digits.',
            'Hence λ_max T = hc/(kx) = 2.897771955×10⁻³ m·K — the displacement constant from one bisection and two exact constants.',
          ],
          figures: [{ svg: mod1CFig6(), caption: 'The instrument the bisection buys: λ_max = b/T read across the furnace, the Sun and the room in one division each.' }],
          answer: 'the peak condition 5(1 − e⁻ˣ) = x has no closed form; bisection gives x = 4.965114231730742 and b = hc/(kx) = 2.897771955×10⁻³ m·K',
        },
        {
          q: 'Earth intercepts πR²S = 1.73545×10¹⁷ W (S = 1361 W/m², R = 6.371×10⁶ m). Verify the interception arithmetic and state the absorbed power after albedo A = 0.306.',
          solution: [
            'Sol. Split: area, then beam, then albedo.',
            'Take the disc area: πR² = π × (6.371×10⁶)² = π × 4.0589×10¹³ = 1.27513×10¹⁴ m².',
            'Now, the beam: intercepted = 1.27513×10¹⁴ × 1361 = 1.73545×10¹⁷ W.',
            'Now, the albedo: absorbed = (1 − 0.306) × 1.73545×10¹⁷ = 1.20445×10¹⁷ W.',
            'Hence Earth\u2019s thermal ledger runs on 1.20445×10¹⁷ watts — the number the whole-sphere σT⁴ re-radiation must balance at 254.031 K.',
          ],
          figures: [{ svg: mod1CFig7(), caption: 'The ledger from interception to balance: the disc, the beam, the albedo refund, and the two radiating temperatures.' }],
          answer: 'intercepted 1.73545×10¹⁷ W; absorbed after albedo 1.20445×10¹⁷ W',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Verify numerically that ∫₀^∞ x³/(eˣ − 1) dx = π⁴/15, by summing the series expansion over n up to 200 with quadrature.',
          solution: [
            'Sol. Split the identity from the verification.',
            'Take the expansion: 1/(eˣ − 1) = Σ e^(−nx) for x > 0, so the integral splits: ∫ x³/(eˣ−1) dx = Σ ∫ x³e^(−nx) dx = Σ 6/n⁴ (integrating x³e^(−nx) over [0, ∞) gives 3!/n⁴).',
            'Now, the sum: 6 × Σ 1/n⁴ = 6 × π⁴/90 = π⁴/15 — the zeta function\u2019s value ζ(4) = π⁴/90 doing the work.',
            'Now, the quadrature: numerically integrating x³/(eˣ−1) from 0 to 40 (the tail beyond is e⁻⁴⁰-suppressed) with a fine grid gives 6.49394 — and π⁴/15 = 6.49394.',
            'Hence the Bose integral is exact: π⁴/15 is the numerical heart of the T⁴ law, and ζ(4) is where it lives.',
          ],
          answer: '∫₀^∞ x³/(eˣ−1) dx = 6·ζ(4) = 6·π⁴/90 = π⁴/15 = 6.49394 (verified by quadrature)',
        },
        {
          q: 'The per-frequency peak of the solar spectrum sits at x = 2.8214393721220787. Compute ν_max at 5778 K, the naive wavelength c/ν_max, and reconcile it with the displacement-law 501.5 nm.',
          solution: [
            'Sol. Split: the frequency peak, the naive conversion, the reconciliation.',
            'Take ν_max: x·kT/h = 2.8214393721220787 × 7.97739×10⁻²⁰ / 6.62607015×10⁻³⁴ = 3.39684×10¹⁴ Hz.',
            'Now, the naive conversion: c/ν_max = 299792458/3.39684×10¹⁴ = 8.82562×10⁻⁷ m = 882.6 nm.',
            'Now, the reconciliation: u(ν) and u(λ) are different densities — a per-λ slice at short wavelength gathers MANY Hz-slices (dν = c dλ/λ²), shifting the λ-form peak to 501.5 nm. The 5-vs-3 in the two transcendental equations IS the Jacobian.',
            'Hence 882.6 nm and 501.5 nm are both correct answers to different questions — and the 381 nm gap is the checksum that catches every sloppy conversion.',
          ],
          answer: 'ν_max = 3.39684×10¹⁴ Hz; c/ν_max = 882.6 nm ≠ 501.5 nm — different densities, different peaks (x = 2.8214 vs 4.9651)',
        },
      ] },
    ] },

    { kind: 'formula', name: 'Stefan-Boltzmann law', latex: 'j = \\sigma T^{4}, \\quad \\sigma = \\dfrac{2\\pi^{5} k^{4}}{15 h^{3} c^{2}} = 5.670374419\\times10^{-8}\\ \\mathrm{W\\,m^{-2}\\,K^{-4}}', note: 'the integrated flux; derived from the Planck distribution, not fitted' },
    { kind: 'formula', name: 'Energy density constant', latex: 'u_{total} = aT^{4}, \\quad a = \\dfrac{4\\sigma}{c} = 7.565733\\times10^{-16}\\ \\mathrm{J\\,m^{-3}\\,K^{-4}}', note: 'the cavity\u2019s total radiant energy per unit volume' },
    { kind: 'formula', name: 'Wien displacement law', latex: '\\lambda_{max} T = b = \\dfrac{hc}{k\\,x_{peak}} = 2.897771955\\times10^{-3}\\ \\mathrm{m\\,K}', note: 'x_peak = 4.965114231730742 solves 5(1 − e⁻ˣ) = x' },
    { kind: 'formula', name: 'Radiation pressure', latex: 'p = \\dfrac{u}{3} \\quad\\text{and}\\quad T_{eff} = \\left[\\dfrac{S(1-A)}{4\\sigma}\\right]^{1/4}', note: 'Boltzmann\u2019s 1884 lever, and the planetary balance (Earth: 254.031 K)' },
  ],
}

export const lessonMod1D: Lesson = {
  id: 'mod-the-curves-read',
  number: '1.4',
  title: 'The Curves Read',
  concepts: [
    'Planck isotherm', 'spectral peak', 'short-wavelength wall', 'long-wavelength tail',
    'T⁴ area vs T⁵ peak', 'Kirchhoff universality', 'crisis resolved',
  ],
  objectives: [
    'read a Planck isotherm: locate its peak, wall and tail and name the regime governing each',
    'derive the T⁵ peak-height law and reconcile it with the T⁴ area law through the narrowing of the curve',
    'evaluate the exponential wall and the classical tail numerically on one 3000 K isotherm (x = 15.986410; exact/RJ = 0.92200)',
    'verify that every blackbody peaks at the same dimensionless coordinate x = 4.9651, from the Sun to the CMB',
    'state how the crisis resolved — which data forced what, and which doors (Einstein 1905, the photoelectric ground) the resolution opened',
  ],
  prerequisites: ['mod-the-radiation-laws', 'mod-the-classical-failure'],
  sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced'],
  blocks: [
    { kind: 'heading', text: 'Reading What Planck Bought' },
    { kind: 'para', text: 'Three lessons built one formula. Lesson 1.1 showed the classical machinery breaking — the mode census, the flat kT line, the far-infrared rejection of Wien\u2019s fit. Lesson 1.2 installed the repair — the ladder E = nhν, the geometric-series average, the denominator eˣ − 1. Lesson 1.3 harvested the integrals — the T⁴ flux and the 1/T displacement, both with derived constants. This closing lesson does what a working physicist actually does with a finished formula: it READS the curves. The reading is a skill, tested directly by every exam that draws a Planck isotherm, and it has four stops — the peak, the wall, the tail and the area — each governed by a different piece of the formula, and each carrying its own number that this chapter\u2019s engine has pinned.' },
    { kind: 'para', text: 'The figures in this lesson are computed, not sketched: each curve is the actual Planck function evaluated across its wavelength band with the exact constants, so the shape you see is the shape the SI produces. That honesty matters for the reading skill — the wall is not decorative steepness but the literal exponential e^(−hc/λkT) taking the curve down by a factor of 8.77 million between the peak at 965.9 nm and the 300 nm wall of the 3000 K isotherm; the tail is not a drawing habit but the 0.92200 shortfall against the Rayleigh-Jeans law that the far-infrared pioneers measured. A student who can annotate all four stops on a drawn isotherm — peak coordinate, wall x, tail ratio, enclosed area — owns the whole quantum crisis in one picture.' },
    { kind: 'para', text: 'The exam register for this lesson is the applied register. JEE Main\u2019s blackbody items are curve-reading items: given an isotherm, identify which temperature, which direction the peak moves, how the heights compare. NEET\u2019s dual-nature ground asks the same through qualitative comparisons. AP Physics 2\u2019s released items ask for the T⁵-versus-T⁴ reconciliation explicitly — the argument that the peak outgrows the area because the curve narrows. And the IPhO-style reading adds the universal peak coordinate x = 4.9651 as a cross-check on any spectrum a problem hands you. Every one of these is rehearsed below with pinned numbers.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'The four stops of the reading skill map to four question families: (1) peak questions — λ_max = b/T and the universal coordinate x = 4.9651; (2) wall questions — why short-wavelength output collapses (the exponential e^(−hc/λkT)); (3) tail questions — why long-wavelength output is classical (the 1/λ⁴ law); (4) scaling questions — the T⁵ peak against the T⁴ area with the narrowing width as the reconciliation. Each family appears below as a worked exercise; the quiz distils the vocabulary.' },
    { kind: 'terms', items: [
      { term: 'Planck isotherm', def: 'one slice of the Planck distribution at fixed temperature: the curve u(λ, T) against wavelength whose shape is the same for every body, scaled by temperature' },
      { term: 'peak trace', def: 'the locus of the isotherms\u2019 summits — the displacement hyperbola λ_max T = b drawn through the family' },
      { term: 'short-wavelength wall', def: 'the exponential collapse of the spectrum below its peak, governed by e^(−hc/λkT); the wall\u2019s x-coordinate measures the suppression' },
      { term: 'long-wavelength tail', def: 'the classical Rayleigh-Jeans regime above the peak, where the exact curve runs a measurable deficit (0.92200 at the 3000 K, 30 µm census point) below the classical 1/λ⁴ law' },
      { term: 'T⁵ peak law', def: 'the height of the isotherm\u2019s summit grows as the fifth power of temperature — one power faster than the T⁴ area' },
      { term: 'narrowing width', def: 'the reconciliation of the two powers: the isotherm\u2019s width shrinks as 1/T, so height × width ∝ T⁵ × (1/T) = T⁴' },
      { term: 'universal peak coordinate', def: 'every blackbody peaks at x = hc/(λ_max kT) = 4.9651 — from Sirius to the CMB, the same dimensionless summit' },
      { term: 'Kirchhoff universality', def: 'the 1859-60 claim that the emission/absorption ratio is the same universal function for all bodies — the claim that made one formula worth building' },
    ] },

    { kind: 'heading', text: 'The Isotherm Family and Its Peak Trace' },
    { kind: 'para', text: 'Figure 1 shows the family at three temperatures — 3000 K, 4000 K, 5778 K — each curve the true Planck function. Read the family rightward first: every isotherm dies the same exponential death at short wavelength, because the wall\u2019s x = hc/(λkT) grows as T shrinks. Then read the summits: each peak sits on the dashed trace, the displacement hyperbola of lesson 1.3, sliding toward shorter wavelengths as temperature climbs. The five-hundred-nanometre census column of this lesson makes the climb quantitative: at 500 nm the isotherm\u2019s height grows from 1.09096×10⁴ (3000 K) through 1.20096×10⁵ (4000 K) to 1.10559×10⁶ J/m⁴ (5778 K) — a hundredfold climb for less than a doubling of temperature, which is the T⁵ law being felt through a fixed wavelength window.' },
    { kind: 'para', text: 'The peak HEIGHT deserves its own law. At the summit, x = x_peak = 4.9651 and λ_max = b/T, so u_max = 8πhc/λ_max⁵ ÷ (e^4.9651 − 1) ∝ (T/b)⁵ ÷ 142.83 — the height grows as the FIFTH power of temperature. The engine verifies it directly on the computed curves: the 6000 K summit sits exactly 32.0 times above the 3000 K summit (2⁵ = 32). That fifth power is not a typo against lesson 1.3\u2019s fourth — the two laws measure different things, the SUMMIT and the AREA, and the reconciliation between them is one of the prettiest arguments in the chapter, saved for its own section below.' },
    { kind: 'figure', svg: mod1DFig1(), caption: 'The isotherm family — computed curves at 3000, 4000 and 5778 K on one log-wavelength frame. The summits ride the dashed peak trace (λ_max T = b); the fixed-wavelength climb at 500 nm runs 1.09096×10⁴ → 1.20096×10⁵ → 1.10559×10⁶ J/m⁴.' },
    { kind: 'table', caption: 'The 500 nm isotherm census (all values pinned in the register)', head: ['temperature', 'u(500 nm, T)', 'regime'], rows: [
      ['3000 K', '1.09096×10⁴ J/m⁴', 'past the peak (λ_max = 965.9 nm), on the blue shoulder'],
      ['4000 K', '1.20096×10⁵ J/m⁴', 'approaching the peak (λ_max = 724.4 nm)'],
      ['5778 K', '1.10559×10⁶ J/m⁴', 'at the peak (λ_max = 501.5 nm — 500 nm sits on the summit)'],
    ] },
    { kind: 'example', title: 'Reading the summit: the peak height of the solar isotherm', steps: [
      'Sol. Split: the summit needs the peak wavelength and the universal peak exponential.',
      'Take the peak: λ_max = b/T = 2.897771955×10⁻³/5778 = 5.015182×10⁻⁷ m.',
      'Now, the height: u_max = 8πhc/λ_max⁵ ÷ (e^4.9651 − 1) = 1.10561×10⁶ J/m⁴.',
      'Check the denominator: e^4.965114 − 1 = 142.325 — the universal summit suppression every body shares.',
      'Hence the solar isotherm\u2019s summit stands at 1.10561×10⁶ J/m⁴ — a million joules per cubic metre per metre of wavelength at its very best colour.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the 500 nm climb outpaces T⁵\u2019s naive ratio', text: 'At a FIXED wavelength the height grows faster than the summit does when the peak is moving toward you: the 500 nm window rides up the isotherm\u2019s shoulder as the summit approaches, then rides down its far side as the peak passes (the 5778 K census value is just below the summit\u2019s 1.10561×10⁶ because 500 nm sits 1.5 nm blue of the true peak). Fixed-wavelength radiometry — the kind pyrometers do — always reads the product of the T⁵ climb and the window\u2019s position on the moving curve.' },

    { kind: 'heading', text: 'The Wall and the Tail: One Isotherm, Two Extremes' },
    { kind: 'para', text: 'Now slow down on ONE isotherm — the 3000 K curve of figure 2 — and visit its three coordinates. The PEAK: at λ_max = 965.9 nm (b/T), the summit height 4.1718×10⁴ J/m⁴ sits at the universal coordinate x = 4.9651. The WALL: at 300 nm the ruler reads x = hc/(λkT) = 1.438776877×10⁻²/(3×10⁻⁷ × 3000) = 15.986410 — the denominator carries e^15.986410 = 8.77×10⁶, so the true output there is suppressed by nearly seven orders of magnitude against the classical prediction. That suppression IS the resolution of the ultraviolet catastrophe, made local: at this one wavelength, on this one isotherm, the quantum statistics have strangled the classical divergence by a factor of eight million. Shortward of 300 nm the factor grows exponentially — x hits 47.96 at 100 nm and the suppression is 1.4×10²⁰.' },
    { kind: 'para', text: 'The TAIL: at 30 µm the same ruler reads x = 0.15986 — deep in the classical regime. Here the exact curve and the Rayleigh-Jeans law differ by only the expansion\u2019s correction: exact/RJ = 0.92200, the −1/2 term of lesson 1.2\u2019s expansion made visible as a seven-percent deficit. This is the regime the 1900 far-infrared data dragged into physics — Rubens and Kurlbaum\u2019s reststrahlen wavelengths sat exactly here, tens of micrometres, where nature behaves classically and any successful theory must reduce to kT-per-mode. The Planck curve does, by construction; the 0.92200 census is the receipt. Between the wall and the tail the crossover runs through the summit — x falling from 15.99 through 4.9651 to 0.16 as λ sweeps 300 nm to 30 µm — one ruler, three regimes, one curve.' },
    { kind: 'figure', svg: mod1DFig2(), caption: 'The 3000 K isotherm annotated: the wall at 300 nm (x = 15.986410, suppression 8.77×10⁶), the summit at 965.9 nm (x = 4.9651), and the classical tail at 30 µm (exact/RJ = 0.92200).' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the wall is exponential, not a cutoff', text: 'A common misreading treats the short-wavelength collapse as if the spectrum simply STOPS below some wavelength. It never stops — the exponential fades smoothly, by definition of e^(−x). The practical signature is that the output at HALF the peak wavelength is already 142.8-fold suppressed (x doubles), and at a fifth, roughly 10⁷-fold. Exam questions exploit this: "which curve has more ultraviolet output" is answered by the exponent, not by any edge on the drawing.' },

    { kind: 'list', marker: 'roman', items: [
      'For example, the wall census: on the 3000 K isotherm the suppression reaches 8.77×10⁶ at 300 nm and 6.74×10²⁰ at 100 nm — the exponent x grows from 15.986410 to 47.9592 as λ shrinks threefold.',
      'For example, the summit census: every body\u2019s dominant photon carries 4.9651 kT — 1.28 eV for the Sun\u2019s 5778 K summit photon, and 0.00118 eV for the CMB\u2019s microwave one.',
      'For example, the tail census: the 0.92200 deficit at (30 µm, 3000 K) is the same −1/2 that read 99.500833 against 100 at x = 0.01 — one correction term, two regimes, one receipt.',
    ] },
    { kind: 'heading', text: 'The T⁴ Area Against the T⁵ Peak' },
    { kind: 'para', text: 'Set the two scalings side by side. Lesson 1.3 proved the AREA under each isotherm — the total energy density — grows as T⁴ (the Bose integral did it). This lesson computes the PEAK HEIGHT growing as T⁵ (the engine\u2019s 32.0× verification between 3000 and 6000 K). A student meeting both laws at once should feel a itch: if the curve\u2019s height quintuples-per-T but its enclosed area only quadruples-per-T, where does the extra power go? The answer is geometry: the isotherm also NARROWS. Its characteristic width — the stretch of wavelength over which the curve holds a significant fraction of its summit — scales as λ_max ∝ 1/T (the displacement law again). Height times width: T⁵ × (1/T) = T⁴ — the area law. The fifth and fourth powers are the same fact seen through two windows, and the narrowing width is the hinge between them.' },
    { kind: 'para', text: 'The engine verifies the whole triangle on the 3000-versus-6000 K pair: heights 32× (2⁵), areas 16× (2⁴ — computed by direct numerical integration of the curves against aT⁴), and therefore mean heights (area over width) 2× — the third census that closes the reconciliation. This triangle is the released-answer shape of the AP Physics 2 scaling questions and the discriminator in JEE curve-reading items: a student who knows the three powers and WHY they differ can extract any of them from any other.' },
    { kind: 'figure', svg: mod1DFig3(), caption: 'The reconciliation census between 3000 K and 6000 K: the summit grows ×32 (T⁵), the enclosed area ×16 (T⁴), because the curve narrows — width ∝ 1/T. Height times width = T⁴.' },
    { kind: 'derivation', title: 'The narrowing-width reconciliation', statement: 'Show that the isotherm peak height grows as T⁵, the area as T⁴, and reconcile the two through the width\u2019s 1/T scaling.', steps: [
      { label: 'The height', explanation: 'At the summit x = 4.9651 and λ_max = b/T, so $u_{max} = \\frac{8\\pi hc}{\\lambda_{max}^5 (e^{4.9651}-1)} = \\frac{8\\pi hc\\,T^5}{b^5 \\times 142.325}$ — every factor but T⁵ is constant: height ∝ T⁵.', },
      { label: 'The area', explanation: 'The area is the total energy density: $\\int u_\\lambda \\mathrm{d}\\lambda = aT^4$ (the Bose-integral harvest of lesson 1.3) — area ∝ T⁴, verified numerically on the computed curves.', },
      { label: 'The width', explanation: 'Define an effective width w = area/height: $w = aT^4 / (C T^5) = (a/C)/T$ — the width shrinks as exactly 1/T, which is the displacement law restated in the language of areas.', },
      { label: 'Reconcile', explanation: 'Height × width = T⁵ × (1/T) = T⁴ = area: the summit\u2019s extra power is spent narrowing the curve, not filling it. The engine\u2019s 3000-vs-6000 K census confirms all three numbers: 32×, 16×, and 2× for the mean height.', },
      { label: 'The physical picture', explanation: 'Heating a cavity does two things at once: it funds more energy (the T⁴ area) and it PUSHES the funded band toward shorter wavelengths (the 1/T width). The summit is the leading edge of that push — hence it runs one power hotter than the whole.', },
    ], result: 'height ∝ T⁵, width ∝ 1/T, area = height × width ∝ T⁴ — the fifth and fourth powers reconciled.' },
    { kind: 'example', title: 'The room-temperature census: two walls trading infrared', steps: [
      'Sol. Split: each wall radiates at its own temperature; the NET exchange needs both.',
      'Take one wall: at 300 K the isotherm peaks at λ_max = 2.897771955×10⁻³/300 = 9.65924 µm — deep infrared.',
      'Now, the flux: σT⁴ = 459.3002 W/m² leaves each square metre (lesson 1.3\u2019s census).',
      'Now, the trade: the facing wall radiates 459.3002 W/m² BACK at the same peak — the two fluxes cancel, which is why you do not feel a warm breeze from a wall at your own temperature.',
      'Hence the room is a two-way infrared marketplace in exact balance; any temperature difference unbalances it, and that net flow is what a thermal camera reads.',
    ] },

    { kind: 'para', text: 'The reading skill has an industrial face worth naming, because it prices the census in working instruments. Pyrometry — temperature measured from light — is the isotherm skill inverted: a two-colour pyrometer reads the output ratio at two fixed wavelengths and inverts the x-ruler for T, working entirely on the shoulder of the curve; a thermal camera reads the whole 9-10 µm band where room-temperature isotherms summit and images the 459.3 W/m² census pixel by pixel; an incandescent-filament engineer reads the visible fraction of a 2700 K isotherm and finds it small precisely because the summit at 1073 nm sits past the red edge. In every case the instrument is not measuring temperature directly — it is reading the curve family and solving back, which is why the shape laws of this lesson (wall, peak, tail, area) are also the calibration laws of a hundred-million-dollar industry.' },
    { kind: 'para', text: 'The same reading prices the planet. Earth\u2019s outgoing spectrum, viewed from space, is a 255 K isotherm windowed by absorption bands — the CO₂ and H₂O bands punch holes precisely where the 254.031 K curve carries its energy, and the escape of radiation through the 9.7-micrometre window (conveniently near the room-temperature summit) is what keeps the greenhouse arithmetic modest rather than runaway. Climate radiative transfer is, in the end, isotherm reading with the windows shaded — the same four stops, one more ledger line. A student who can annotate the four stops on figure 2 can read figure 4 of any climate paper.' },
    { kind: 'heading', text: 'The Universal Peak and the Doors Out of the Crisis' },
    { kind: 'para', text: 'The reading skill ends where the physics began: with universality. The summit of EVERY isotherm in the universe sits at the same dimensionless coordinate — x = hc/(λ_max kT) = 4.965114231730742 — because the peak condition 5(1 − e⁻ˣ) = x contains no property of the body at all. Figure 4 draws the consequence: the Sun\u2019s 501.5 nm summit, a room-temperature wall\u2019s 9.65924 µm summit, and the cosmic microwave background\u2019s 1.06322 mm summit all sit on one hyperbola, and the engine checks the CMB\u2019s coordinate explicitly (x = 1.438776877×10⁻²/(1.06322×10⁻³ × 2.72548) = 4.9651). Kirchhoff\u2019s 1859-60 universality claim — that one universal function governs all thermal emission — is not just vindicated; it is now a NUMBER. Temperature moves the axes; the shape, and therefore the summit\u2019s coordinate, is fixed by the quantum statistics alone.' },
    { kind: 'figure', svg: mod1DFig4(), caption: 'The universal peak trace. Sirius, the Sun, a room-temperature wall and the CMB all summit on one hyperbola — the engine checks the CMB\u2019s coordinate (x = 4.9651) explicitly.' },
    { kind: 'para', text: 'With the curves read, the crisis ledger closes. The far-infrared data demanded the classical tail — delivered by the expansion\u2019s 1/x term (0.92200 at the census point). The ultraviolet divergence demanded exponential death — delivered by the wall (8.77×10⁶ at the 300 nm census). The measured peaks demanded the displacement hyperbola — delivered by the universal x = 4.9651. And the total energy demanded finiteness — delivered by the T⁴ area with its derived constant. Every observation that broke classical physics is now a computed feature of one formula built on one postulate. That is what "resolution" means in physics: not silence, but arithmetic.' },
    { kind: 'para', text: 'A closing word on the reading discipline itself, because it outlives this chapter. The four stops — summit, wall, tail, area — are not four facts but one habit: at any coordinate of any spectrum, ask what regime you are standing in (read x), which law governs it (exponential, classical, or the crossover), and what the neighbouring regimes are doing (the Jacobians and narrowings that connect them). Every spectrum a physicist ever meets — stellar atmospheres, microwave backgrounds, laboratory plasmas, quantum circuits reading their own thermal noise — is a Planck curve wearing a costume. The student who can annotate figure 2 from memory carries the master key: the x-ruler opens all of them.' },
    { kind: 'para', text: 'The doors forward open on the same hinges. Einstein\u2019s 1905 photons — the energy QUANTUM promoted from a wall-rung to a particle of light — take hν out of this chapter\u2019s denominator and into the photoelectric effect, chapter 2\u2019s whole business: stopping potentials, work functions, the photon momentum that Compton scattered in 1923. The same denominator, applied to lattice vibrations instead of light, becomes phonons and the quantum theory of solids; applied to the expanding universe, it becomes the 2.72548 K whisper that Penzias and Wilson heard in 1965 and COBE measured to nine significant figures. And the specific-heat anomalies that formed Kelvin\u2019s second cloud\u2019s other face fell to the same ladder in Einstein\u2019s 1907 paper. One postulate, one series, one denominator — the whole modern entrance hall of physics is furnished from the geometric series you summed in lesson 1.2 and read as curves here.' },
    { kind: 'callout', tone: 'insight', title: 'The chapter\u2019s arithmetic on one sheet', text: 'Before the doors, take inventory — every number this chapter has computed, from one postulate and four exact constants: the quantum step at green light (hν = 2.481401 eV); the funding curve (x/(eˣ−1) = 0.313035 at x = 2); the two limits (99.500833 against 100; e⁻²⁰ to 8 digits); the integrated flux (σ = 5.670374419×10⁻⁸ from 2π⁵k⁴/15h³c²); the displacement constant (b = 2.897771955×10⁻³ from the x = 4.9651 bisection); the applied census (459.3, 1451.6, 7348.8, 6.32007×10⁷ W/m²; 254.031 K; 0.281086 Pa); and the four stops of the curves (summit 4.9651, wall 15.986410 with 8.77×10⁶ suppression, tail 0.92200, area aT⁴). Nothing was fitted: every figure descended from E = nhν and the geometric series. THAT is the sense in which the quantum crisis was a complete event — one postulate, one summation, the whole thermal universe re-priced.' },
    { kind: 'callout', tone: 'historical', title: 'Ehrenfest\u2019s name, Einstein\u2019s push, and what "resolved" really means', text: 'The catastrophe got its name from Paul Ehrenfest in 1911 — six years AFTER Einstein\u2019s photon paper had carried the quantum into the light itself, and long after Planck\u2019s fit. Resolution, likewise, was not a single event: the blackbody spectrum was explained in 1900, but the PHYSICS community accepted quantisation only as independent evidence accumulated — photoelectric (1905-1916, Millikan\u2019s verification), specific heats (1907-1913), and finally Compton (1923). The curves read in this lesson are the FIRST door; the honest history is that each door had to be forced separately, and the man who opened the first was the most reluctant revolutionary in the story.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'On a Planck isotherm, the peak, wall and tail are governed respectively by',
        options: ['the mode census, the Bose integral, the Boltzmann weight', 'x = 4.9651, the exponential e^(−hc/λkT), the classical 1/λ⁴ law', 'the T⁴ law, the T⁵ law, the Jacobian', 'Kirchhoff\u2019s theorem, Stefan\u2019s law, equipartition — in that order', 'the geometric series at all three coordinates'],
        answer: 1,
        explain: 'The summit sits at the universal coordinate x = 4.9651 (the peak condition\u2019s root); shortward, the exponential wall e^(−hc/λkT) suppresses the output (8.77×10⁶ at the 3000 K/300 nm census); longward, the curve rides the classical Rayleigh-Jeans 1/λ⁴ law with the 0.92200 deficit. The other options scramble machinery from the wrong coordinates.',
      },
      {
        q: 'When a blackbody\u2019s temperature doubles, its peak height grows',
        options: ['×2, like the displacement law\u2019s inverse', '×16, like the T⁴ area', '×64, compounding T⁴ and T⁵', 'not at all — the shape is universal', '×32, because the summit carries T⁵'],
        answer: 4,
        explain: 'The summit height runs u_max ∝ T⁵ (verified ×32.0 on the computed 3000-vs-6000 K curves): one power MORE than the area\u2019s T⁴ = ×16, because the displacement law also halves the peak\u2019s wavelength. ×2 confuses the width\u2019s scaling; ×64 double-counts; and the shape is universal in the dimensionless x-ruler, not in the dimensional heights.',
      },
      {
        q: 'The suppression factor at the 300 nm wall of a 3000 K isotherm is',
        options: ['exactly 2, from the −1/2 expansion term', '142.325, the universal summit denominator', '0.92200, the tail deficit', '8.77×10⁶, from e^15.986410 where x = hc/(λkT)', 'infinite — the wall is a true cutoff'],
        answer: 3,
        explain: 'At λ = 300 nm and T = 3000 K, x = 1.438776877×10⁻²/(3×10⁻⁷ × 3000) = 15.986410 and e^x = 8.77×10⁶ — the classical divergence is strangled by that factor at this coordinate. 142.325 is the summit\u2019s denominator (x = 4.9651); 0.92200 belongs to the 30 µm tail; and the wall fades exponentially — it never becomes a hard cutoff.',
      },
      {
        q: 'In the far tail at 30 µm (3000 K), the exact Planck curve sits at 0.92200 of the Rayleigh-Jeans prediction. This deficit is',
        options: ['the −1/2 term of the expansion 1/(eˣ−1) = 1/x − 1/2 + … made visible', 'an experimental error in the reference data', 'proof the cavity walls are imperfect', 'the same 142.325 factor in disguise', 'a consequence of the Sun\u2019s spectrum leaking in'],
        answer: 0,
        explain: 'At x = 0.15986 the expansion 1/(eˣ−1) ≈ 1/x − 1/2 predicts a ratio slightly below 1 — numerically 0.92200 at this coordinate. The deficit is THEORY, not error: it is the quantum correction\u2019s fingerprint inside the classical regime, the same −1/2 that showed as 99.500833-versus-100 at x = 0.01. Wall quality is irrelevant (Kirchhoff universality), and the 142.325 summit factor lives at a different coordinate entirely.',
      },
      {
        q: 'The cosmic microwave background (2.72548 K) peaks at 1.06322 mm. Its universal peak coordinate x = hc/(λ_max kT) is',
        options: ['15.986410 — it is colder, so the wall moves in', '0.92200 — microwave radiation is classical', '4.9651 — the same coordinate as every blackbody in the universe', '4.980190 — the solar value', 'undefined, because the CMB is not a cavity radiation'],
        answer: 2,
        explain: 'The peak condition contains no property of the body: EVERY blackbody summits at x = 4.965114231730742, and the engine verifies the CMB\u2019s coordinate exactly (c2/(1.06322 mm × 2.72548 K)). The solar value 4.980190 is the coordinate of the 500 nm WINDOW, not the summit; and space itself is the CMB\u2019s cavity — the most perfect blackbody ever measured.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Name the four stops of the isotherm-reading skill and the quantity that governs each.',
          solution: [
            'Sol. Split the stops and their rulers.',
            'Take the peak: located by λ_max = b/T, sitting at the universal coordinate x = 4.9651.',
            'Now, the wall: the exponential e^(−hc/λkT) — its x-coordinate measures the suppression (15.986410 at the 3000 K/300 nm census).',
            'Now, the tail: the classical Rayleigh-Jeans 1/λ⁴ law, with the exact curve at 0.92200 of it at the 30 µm census.',
            'Now, the area: the total energy aT⁴, the Bose-integral harvest.',
            'Hence one dimensionless ruler — x = hc/(λkT) — organises all four stops.',
          ],
          answer: 'peak (x = 4.9651), wall (e^(−hc/λkT)), tail (1/λ⁴ classical law), area (aT⁴)',
        },
        {
          q: 'What wavelength does a 300 K room-temperature wall emit at its peak, and in what band is that?',
          solution: [
            'Sol. Split: one division.',
            'Take the division: λ_max = 2.897771955×10⁻³/300 = 9.65924×10⁻⁶ m.',
            'Now, the band: 9.65924 µm is deep infrared — the thermal-imaging band.',
            'Hence every warm surface in a room is a 9.7-micrometre beacon, invisible to the eye and obvious to a thermal camera.',
          ],
          answer: '9.65924 µm — deep infrared',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Evaluate the Planck isotherm height at 500 nm for T = 3000 K, and state its regime relative to the peak.',
          solution: [
            'Sol. Split: the height is one evaluation of u(λ, T).',
            'Take the ruler: x = 1.438776877×10⁻²/(5×10⁻⁷ × 3000) = 9.591845 — past the summit, on the blue shoulder.',
            'Now, the height: u = 8πhc/(5×10⁻⁷)⁵ ÷ (e^9.591845 − 1) = 1.09096×10⁴ J/m⁴.',
            'Hence the 3000 K isotherm at 500 nm carries ten-thousand-odd J/m⁴ — real output, but already 30-fold below its 965.9 nm summit.',
          ],
          answer: '1.09096×10⁴ J/m⁴ — on the blue shoulder past the peak',
        },
        {
          q: 'Verify the T⁵ peak law directly: compute u_max at 3000 K and at 6000 K from the Planck function and report the ratio.',
          solution: [
            'Sol. Split: two summits, one ratio.',
            'Take the 3000 K summit: λ_max = 965.924 nm, u_max = 4.1718×10⁴ J/m⁴.',
            'Now, the 6000 K summit: λ_max = 482.962 nm, u_max = 1.33497×10⁶ J/m⁴.',
            'Divide: 1.33497×10⁶/4.1718×10⁴ = 32.0.',
            'Check the law: 2⁵ = 32 exactly — the fifth power, one more than the area\u2019s fourth.',
          ],
          figures: [{ svg: mod1DFig6(), caption: 'The growth census: summit ×32, area ×16, width ×1/2 — and 32 × 1/2 = 16 closes the triangle.' }],
          answer: 'the ratio is exactly 32 = 2⁵',
        },
        {
          q: 'State the physical cause of the short-wavelength wall, and compute the wall\u2019s x-coordinate at (300 nm, 3000 K).',
          solution: [
            'Sol. Split the cause from the census.',
            'Take the cause: at short wavelengths the rung spacing hν towers over kT, the ladder\u2019s Boltzmann population e^(−hν/kT) collapses, and the mode goes unfunded — the wall is the exponential taking over.',
            'Now, the census: x = 1.438776877×10⁻²/(3×10⁻⁷ × 3000) = 15.986410.',
            'Hence the suppression there is e^15.986410 = 8.77×10⁶ — the catastrophe strangled by seven orders of magnitude at one coordinate.',
          ],
          figures: [{ svg: mod1DFig5(), caption: 'The three coordinates of the 3000 K isotherm: wall (15.986410), summit (4.9651), tail (0.92200 of RJ).' }],
          answer: 'the Boltzmann starvation e^(−hν/kT); x = 15.986410 at (300 nm, 3000 K)',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'At (30 µm, 3000 K), the exact isotherm sits at 0.92200 of the Rayleigh-Jeans value. Verify this from the expansion and explain its physical meaning.',
          solution: [
            'Sol. Split the computation from the meaning.',
            'Take the ruler: x = 1.438776877×10⁻²/(3×10⁻⁵ × 3000) = 0.15986 — classical territory.',
            'Now, the exact/RJ ratio: (1/x)/[1/(eˣ−1)]⁻¹… write both: RJ ∝ 1/x = 6.2555; exact ∝ 1/(e^0.15986 − 1) = 5.7692; ratio = 0.92200.',
            'Now, the meaning: the deficit is the expansion\u2019s −1/2 term — the quantum correction INSIDE the classical regime, the same term that made 99.500833 at x = 0.01.',
            'Hence the tail is classical with a receipt: nature runs equipartition here, and the 1900 far-infrared data sat exactly on this regime.',
          ],
          figures: [{ svg: mod1DFig5(), caption: 'The tail census in context: 0.92200 at x = 0.15986 — the −1/2 term visible against the classical law.' }],
          answer: 'exact/RJ = 0.92200 at x = 0.15986 — the −1/2 expansion term, quantum correction inside the classical regime',
        },
        {
          q: 'Reconcile the T⁵ peak law with the T⁴ area law through the narrowing width, and verify the mean-height census on the 3000/6000 K pair.',
          solution: [
            'Sol. Split the three scalings and their product.',
            'Take the height: u_max ∝ T⁵ (verified ×32).',
            'Now, the area: aT⁴ (verified ×16 by direct integration of the computed curves).',
            'Now, the width: area/height ∝ T⁴/T⁵ = 1/T — the curve halves its width on the doubling.',
            'Now, the triangle: height × width = T⁵ × (1/T) = T⁴ = area — the three censuses (32×, 16×, ×1/2) satisfy 32 × 1/2 = 16 exactly.',
            'Hence height × width = T⁴: the summit\u2019s extra power is spent narrowing, and the area law is the width-weighted truth.',
          ],
          figures: [{ svg: mod1DFig6(), caption: 'The three-bar census: ×32 summit, ×16 area, ×1/2 width — 32 × 1/2 = 16 reconciles the powers.' }],
          answer: 'height ∝ T⁵, width ∝ 1/T, area = height × width ∝ T⁴; the 3000/6000 K census gives 32×, 16× and the halved width',
        },
        {
          q: 'Two 300 K walls face each other. What flux does each radiate, at what peak wavelength, and why does the room stay comfortable?',
          solution: [
            'Sol. Split the two fluxes and the balance.',
            'Take each wall: σT⁴ = 459.3002 W/m², peaking at 9.65924 µm.',
            'Now, the trade: each wall receives the other\u2019s 459.3002 W/m² at the same spectrum — net exchange zero at equal temperature.',
            'Now, the comfort: a person at 306 K skin radiates slightly more than the walls return (σ(306⁴ − 300⁴) ≈ 37.9 W/m² net), which is why the room feels neutral and a cold wall feels cold.',
            'Hence the room is a balanced two-way infrared market — the 9.66 µm peak is the currency.',
          ],
          figures: [{ svg: mod1DFig5(), caption: 'The room census on the isotherm ledger: both walls peak at 9.65924 µm and trade 459.3 W/m² each way.' }],
          answer: 'each radiates 459.3002 W/m² peaking at 9.65924 µm; equal-temperature trade nets zero',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Verify that the CMB\u2019s peak sits at the universal coordinate: compute x = hc/(λ_max kT) for λ_max = 1.06322 mm, T = 2.72548 K.',
          solution: [
            'Sol. Split: one substitution.',
            'Take the numerator: hc = 6.62607015×10⁻³⁴ × 299792458 = 1.98645×10⁻²⁵ J·m.',
            'Now, the denominator: λ kT = 1.06322×10⁻³ × 1.380649×10⁻²³ × 2.72548 = 4.0014×10⁻²⁶.',
            'Divide: x = 1.98645×10⁻²⁵/4.0014×10⁻²⁶ = 4.9651.',
            'Hence the universe\u2019s coldest natural spectrum summits at the SAME coordinate as the Sun\u2019s — Kirchhoff\u2019s universality made numerical (see the figure).',
          ],
          figures: [{ svg: mod1DFig7(), caption: 'The CMB on the universal trace: x = 4.9651 at (1.06322 mm, 2.72548 K), the same summit coordinate as the Sun\u2019s 501.5 nm.' }],
          answer: 'x = 4.9651 — the universal summit coordinate, verified for the CMB',
        },
        {
          q: 'The 500 nm window reads x = 4.980190 on the solar isotherm (5778 K). Explain why this is NOT the summit coordinate, and what it tells you instead.',
          solution: [
            'Sol. Split the two coordinates.',
            'Take the window: x = 1.438776877×10⁻²/(5×10⁻⁷ × 5778) = 4.980190.',
            'Now, the summit: the true peak sits at x = 4.9651 (λ_max = 501.5 nm) — the 500 nm window sits 1.5 nm BLUE of the summit, so its x is slightly LARGER.',
            'Now, the meaning: the window\u2019s height 1.10559×10⁶ J/m⁴ is a whisker below the summit\u2019s 1.10561×10⁶ — photovoltaic bands and human vision sit essentially ON the solar summit.',
            'Hence two nearly-equal x values, two different statements: 4.9651 is the law of all summits; 4.980190 is the address of one particular window.',
          ],
          answer: '4.980190 is the 500 nm window\u2019s coordinate (1.5 nm blue of the 501.5 nm summit at x = 4.9651) — near-peak, not the universal summit',
        },
        {
          q: 'Estimate how far the suppression grows from the 300 nm wall to the 100 nm wall on a 3000 K isotherm.',
          solution: [
            'Sol. Split: two x values, one ratio.',
            'Take the 300 nm x: 15.986410 (suppression 8.77×10⁶).',
            'Now, the 100 nm x: 1.438776877×10⁻²/(1×10⁻⁷ × 3000) = 47.9592.',
            'Now, the ratio: the suppression grows from e^15.99 to e^47.96 — a factor e^31.97 ≈ 7.9×10¹³ deeper.',
            'Hence the wall steepens without bound: at 100 nm the classical prediction exceeds the truth by ~10²⁰ — the catastrophe\u2019s full depth on display.',
          ],
          figures: [{ svg: mod1DFig5(), caption: 'The wall ledger: x = 15.986410 at 300 nm, x = 47.9592 at 100 nm — the suppression compounding exponentially.' }],
          answer: 'x grows 15.986410 → 47.9592; the suppression deepens by e^31.97 ≈ 7.9×10¹³',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Explain why the Planck law succeeded where Wien\u2019s 1896 law failed, in terms of the one correction term the denominator carries.',
          solution: [
            'Sol. Split the two forms and the correction.',
            'Take Wien\u2019s form: u ∝ ν³e^(−hν/kT) — the pure exponential. It dies correctly at high frequency but collapses at low: the normalized ratio to the true tail is x·e⁻ˣ = 0.090484 at x = 0.1.',
            'Now, Planck\u2019s form: u ∝ ν³/(eˣ − 1) — the exponential MINUS ONE. The subtraction changes the small-x behaviour completely: eˣ − 1 ≈ x, so the form crosses to 1/x and funds the classical tail.',
            'Now, the correction\u2019s reach: at x = 0.01 the −1 shifts the value from 100 to 99.500833 (the −1/2 of the expansion); at x = 20 it is invisible (1/(e²⁰−1) = e⁻²⁰ to 8 digits).',
            'Hence ONE subtraction — the −1 in the denominator — is the whole difference: it lets the exponential live at large x and lets the classical law live at small x, exactly what the data demanded.',
          ],
          answer: 'Wien\u2019s law lacks the −1: with it, the denominator crosses from eˣ behaviour (Wien limit) to x behaviour (classical tail); without it, the far infrared dies',
        },
        {
          q: 'State Kirchhoff\u2019s universality claim and explain how the universal peak coordinate x = 4.9651 vindicates it numerically.',
          solution: [
            'Sol. Split the claim from the verification.',
            'Take the claim: the ratio of emission to absorption is a universal function of wavelength and temperature alone — the same for every body, independent of material.',
            'Now, the function: that universal function IS the Planck distribution — built from h, k, c and nothing else.',
            'Now, the verification: the peak condition 5(1 − e⁻ˣ) = x contains no material parameter, so every body\u2019s summit sits at x = 4.9651 — Sirius, the Sun, a furnace, your skin, the CMB (the engine verifies all four census points on one hyperbola).',
            'Hence the universality that Kirchhoff asserted in 1860 as a theorem becomes, after Planck, a specific number: temperature scales the axes; the summit\u2019s coordinate is fixed by the constants.',
          ],
          answer: 'the universal function exists and every blackbody peaks at x = 4.9651 — material-independent, verified from Sirius to the CMB',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'The summit and the area scale differently (T⁵ vs T⁴). Show that a fixed log-wavelength window\u2019s output grows as T⁴ when the window sits well past the peak, and reconcile with the narrowing-width argument.',
          solution: [
            'Sol. Split the two window regimes.',
            'Take a window PAST the peak (tail side): there u(λ, T) ∝ T/λ⁴ (the RJ limit) — the window\u2019s output grows LINEARLY in T, because the tail is classical.',
            'Now, a window AT the summit: u grows as T⁵ (the peak rides through it, and the summit carries the extra power).',
            'Now, a window with the peak passing through: the output first climbs as the shoulder approaches (faster than T⁵ locally, since the 500 nm census climbs ×101 from 3000 to 5778 K), then falls back toward the T⁵ summit law once the peak has passed.',
            'Now, the reconciliation: integrating any window\u2019s climb over ALL windows reproduces the T⁴ area — the narrowing width transfers the fifth power\u2019s surplus from each window to the neighbouring ones.',
            'Hence fixed-window radiometry is a regime detective: linear growth means the window is in the tail, T⁵ growth means it rides the summit, and the transitions are where the peak crosses.',
          ],
          figures: [{ svg: mod1DFig6(), caption: 'The regime census: the summit carries T⁵, the tail carries T — and the area\u2019s T⁴ is the width-weighted sum over all windows.' }],
          answer: 'tail windows grow ∝ T (classical), summit windows ∝ T⁵, and the 1/T narrowing reconciles both into the T⁴ area',
        },
        {
          q: 'Closing census: assemble the four resolved observations (tail, wall, peak, area) with their pinned numbers, and state which observation forced the quantum and which merely confirmed it.',
          solution: [
            'Sol. Split the four stations of the resolved crisis.',
            'Take the tail: exact/RJ = 0.92200 at (30 µm, 3000 K) — the far-infrared data (Rubens-Kurlbaum 1900) that FORCED the quantised rescue.',
            'Now, the wall: suppression 8.77×10⁶ at (300 nm, 3000 K) — the divergence\u2019s death, confirmed by every short-wavelength measurement never showing blowup.',
            'Now, the peak: x = 4.9651 universal, λ_max T = b = 2.897771955×10⁻³ m·K — Wien\u2019s 1893 law, absorbed and derived.',
            'Now, the area: aT⁴ with σ derived = 5.670374419×10⁻⁸ — Stefan\u2019s 1879 law, derived from the exact constants.',
            'Hence the forcing observation was the tail (the classical regime nature actually occupies at long wavelength); wall, peak and area were confirmations the new law paid out immediately.',
          ],
          figures: [{ svg: mod1DFig5(), caption: 'The resolved ledger: wall 15.986410, summit 4.9651, tail 0.92200 — one curve, all observations paid.' }],
          answer: 'tail (0.92200 regime) forced the quantum; wall (8.77×10⁶), peak (4.9651) and area (σT⁴) confirmed it',
        },
      ] },
    ] },

    { kind: 'formula', name: 'Planck isotherm (wavelength form)', latex: 'u_\\lambda(\\lambda, T) = \\dfrac{8\\pi h c}{\\lambda^{5}} \\, \\dfrac{1}{e^{hc/\\lambda kT} - 1}', note: 'the curve this lesson reads; c2 = hc/k = 1.438776877×10⁻² m·K sets the ruler' },
    { kind: 'formula', name: 'Peak-height law', latex: 'u_{max} \\propto T^{5}, \\quad e^{x_{peak}} - 1 = 142.325', note: 'one power hotter than the area — the narrowing width is the reconciliation' },
    { kind: 'formula', name: 'Area law', latex: '\\int_0^\\infty u_\\lambda\\, \\mathrm{d}\\lambda = aT^{4}, \\quad a = 4\\sigma/c', note: 'height × width = T⁵ × (1/T) = T⁴' },
    { kind: 'formula', name: 'The universal summit', latex: 'x_{peak} = \\dfrac{hc}{\\lambda_{max}\\, kT} = 4.965114231730742', note: 'the same coordinate for every body in the universe, Sirius to CMB' },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'the-quantum-crisis',
  title: 'The Quantum Crisis',
  summary:
    'The classical failure register in four lessons: the two clouds of 1900 and the ultraviolet catastrophe told from the Rayleigh-Jeans side (mode census 8πν²/c³, kT per mode, the divergence made numeric at 6.4392 and 51.5135 J/m³); Planck’s postulate and the geometric-series average (E = nhν, ⟨E⟩ = hν/(e^{hν/kT}−1), the two limits verified at 99.500833 and e⁻²⁰); the harvested radiation laws (σ = 2π⁵k⁴/15h³c² = 5.670374419×10⁻⁸ derived, b = 2.897771955×10⁻³ m·K from the 4.9651 bisection, the 882.6-vs-501.5 nm two-peak census, Earth’s 254.031 K ledger); and the curves read (the T⁵ peak against the T⁴ area, the wall’s 8.77×10⁶ suppression at x = 15.986410, the tail’s 0.92200, the universal summit coordinate from Sirius to the CMB). Official ground this fire: the IPhO official syllabus and AP Physics 2 (both logged in SOURCE_LOG.md), plus the 2019-SI exact constants.',
  status: 'complete',
  lessons: [lessonMod1A, lessonMod1B, lessonMod1C, lessonMod1D],
  plannedLessons: [],
}
