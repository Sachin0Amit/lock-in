import type { Lesson } from '../../../src/data/library/types'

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
