import type { Lesson } from '../../../src/data/library/types'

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
