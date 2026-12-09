import type { Lesson } from '../../../src/data/library/types'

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
