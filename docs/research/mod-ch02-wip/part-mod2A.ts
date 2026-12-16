import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT A — lesson 2.1 "Einstein's Equation" (id mod-einsteins-equation,
 * export lessonMod2A). EXAM-GAP LANE RUN 27 swarm, modern-physics ch.2
 * "Photons and the Photoelectric Effect", part file for the orchestrator
 * to assemble into ch-02.ts.
 *
 * Every arithmetic fact is pinned in docs/research/mod-ch02-wip/
 * pin_check_mod2.py (101/101 GREEN, run BEFORE any prose): hc = 1239.842
 * eV·nm; the ladder E(200/300/400/500/600/700 nm) = 6.199/4.133/3.100/
 * 2.480/2.066/1.771 eV; E(350 nm) = 3.542 eV; K_max(Na, 200 nm) =
 * 6.199 − 2.28 = 3.919 eV; one 500-nm photon = 3.973e−19 J; the count
 * census 1.00 mW at 500 nm = 2.517e15 photons/s (2.00 mW → 5.034e15;
 * 700 nm → 3.524e15; 60 W all-600-nm → 1.812e20). The fold HOSTED here:
 * "Photon Counts Emitted by a Source per Second" (mode 'section' +
 * example-family). The wave-theory failure census rides lesson 2.3 —
 * this lesson only NAMES the tail. Quiz key [0,4,2,3,0] (probed FREE
 * against the live shipped library). STUDY-NEVER-REPRODUCE: every
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the RUN 27 vivid warm set — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const c2A = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — secondary labels
  teal: '#059669', // teal structure: electrons, K_max, passing bars
  tealInk: '#334155', // slate ink for headings inside figures
  amber: '#d97706', // connectors, ticks, photon energy
  orange: '#ea580c', // accent — photons, key values, arrows
  red: '#dc2626', // refusal / toll / no-ejection verdicts
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint gridlines, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f2A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* mod2A SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const mod2ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2A(x)}" y="${r2A(y)}" font-family="${f2A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2A.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2A(x1)}" y1="${r2A(y1)}" x2="${r2A(x2)}" y2="${r2A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod2ADot = (x: number, y: number, color = c2A.ink, r = 3.5): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="${r}" fill="${color}"/>`

const mod2ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2A(x)}" y="${r2A(y)}" width="${r2A(w)}" height="${r2A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod2AArrow = (x1: number, y1: number, x2: number, y2: number, color = c2A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod2ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2A(x2)},${r2A(y2)} ${r2A(bx + px * 4.5)},${r2A(by + py * 4.5)} ${r2A(bx - px * 4.5)},${r2A(by - py * 4.5)}" fill="${color}"/>`
}

/* a sine-wave photon trail (the wave packet that carries ONE quantum) */
const mod2AWave = (x1: number, y: number, x2: number, amp: number, cycles: number, color: string, w = 2.2): string => {
  const pts: string[] = []
  const n = Math.max(24, Math.round(cycles * 12))
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y + amp * Math.sin((2 * Math.PI * cycles * i) / n)
    pts.push(`${r2A(x)},${r2A(yy)}`)
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

const mod2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned physics for seat A (mirrors pin_check_mod2.py) */
const hc2A = 1239.841984 // eV·nm, computed from CODATA-2018 exact h, c, e
const hJs2A = 6.62607015e-34 // J s, exact
const cMs2A = 299792458 // m/s, exact
const hcJm2A = 1.9864458571e-25 // J·m
const eC2A = 1.602176634e-19 // C, exact
const E2A = (nm: number): number => hc2A / nm // photon energy in eV

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the photoelectric scene: photons in, at most one electron each out */
const mod2AFig1 = (): string => {
  const p: string[] = []
  p.push(mod2ATxt(350, 26, 'ONE PHOTON IN — AT MOST ONE ELECTRON OUT', 13.5, c2A.tealInk, 'middle', '700'))
  // the photon beam (three wave packets, each worth hν)
  for (const y of [90, 125, 160]) {
    p.push(mod2AWave(18, y, 228, 9, 4, c2A.orange, 2.3))
    p.push(mod2AArrow(228, y, 250, y, c2A.orange, 2.3))
  }
  p.push(mod2ATxt(125, 62, 'photons of frequency ν — hν each', 12, c2A.orange, 'middle', '700'))
  p.push(mod2ATxt(125, 196, 'brightness sets HOW MANY arrive', 11, c2A.mid))
  // the metal slab — the toll gate
  p.push(mod2ARect(252, 58, 112, 138, c2A.panel, c2A.ink, 2.4))
  p.push(mod2ATxt(308, 118, 'metal', 12.5, c2A.ink, 'middle', '700'))
  p.push(mod2ATxt(308, 136, 'surface', 12.5, c2A.ink, 'middle', '700'))
  p.push(mod2ATxt(308, 162, 'φ = toll', 11.5, c2A.red, 'middle', '700'))
  p.push(mod2ATxt(308, 214, 'work function φ: the escape toll', 11.5, c2A.mid))
  // the ejected electrons — at most one per photon
  const ej: Array<[number, number, number]> = [[95, 88, 505], [130, 130, 505], [168, 175, 505]]
  for (const [y0, y1, xEnd] of ej) {
    p.push(mod2ADot(372, y0, c2A.teal, 4.2))
    p.push(mod2AArrow(376, y0, xEnd, y1, c2A.teal, 2.2))
  }
  p.push(mod2ATxt(513, 88, 'photoelectrons', 12, c2A.tealInk, 'start', '700'))
  p.push(mod2ATxt(513, 112, 'K_max = hν − φ', 12, c2A.ink, 'start', '700'))
  p.push(mod2ATxt(513, 136, 'at most ONE per photon', 11, c2A.mid, 'start'))
  p.push(mod2ATxt(513, 160, 'frequency sets their ENERGY', 11, c2A.mid, 'start'))
  p.push(mod2ATxt(350, 240, 'the one-in-one-out law: a photon either pays one electron\u2019s way or pays nothing', 11.5, c2A.tealInk))
  return mod2ASvg(700, 252, 'Photons strike a metal surface; each photon ejects at most one electron whose kinetic energy is hν minus the work function', p)
}

/* Fig 2 — the escape-toll bookkeeping: hν arrives, φ stays, K_max leaves */
const mod2AFig2 = (): string => {
  const p: string[] = []
  const base = 210, scale = 26 // px per eV
  p.push(mod2ATxt(350, 28, 'THE ESCAPE TOLL — ENERGY BOOKKEEPING, PHOTON BY PHOTON', 13, c2A.tealInk, 'middle', '700'))
  p.push(mod2ALine(60, base, 660, base, c2A.ink, 2.4))
  p.push(mod2ATxt(360, 243, 'energy zero: an electron just free of the metal', 11.5, c2A.mid))
  // column 1 — a 300-nm photon on sodium: 4.133 eV in, toll 2.28, K 1.85
  const x1 = 120, w1 = 130
  const hTot = E2A(300) * scale // 107.5 px
  const hToll = 2.28 * scale // 59.3 px
  const top1 = base - hTot
  p.push(mod2ARect(x1, base - hToll, w1, hToll, c2A.panel2, c2A.red, 2))
  p.push(mod2ARect(x1, top1, w1, hTot - hToll, c2A.panel, c2A.teal, 2))
  p.push(mod2ARect(x1, top1, w1, hTot, 'none', c2A.amber, 2.4))
  p.push(mod2ATxt(x1 + w1 / 2, top1 - 10, '300-nm photon: hν = 4.133 eV', 11.5, c2A.amber, 'middle', '700'))
  p.push(mod2ALine(x1 + w1, top1 + (hTot - hToll) / 2, x1 + w1 + 14, top1 + (hTot - hToll) / 2, c2A.teal, 1.6))
  p.push(mod2ATxt(x1 + w1 + 18, top1 + (hTot - hToll) / 2 - 2, 'K_max = 1.85 eV —', 11.5, c2A.teal, 'start', '700'))
  p.push(mod2ATxt(x1 + w1 + 18, top1 + (hTot - hToll) / 2 + 15, 'the take-home', 11, c2A.mid, 'start'))
  p.push(mod2ALine(x1 + w1, base - hToll / 2, x1 + w1 + 14, base - hToll / 2, c2A.red, 1.6))
  p.push(mod2ATxt(x1 + w1 + 18, base - hToll / 2 - 2, 'φ = 2.28 eV — the toll', 11.5, c2A.red, 'start', '700'))
  p.push(mod2ATxt(x1 + w1 + 18, base - hToll / 2 + 15, '(stays in the metal)', 11, c2A.mid, 'start'))
  // column 2 — a 600-nm photon: 2.066 eV < φ: no escape
  const x2 = 430, w2 = 130
  const h2 = E2A(600) * scale // 53.7 px
  const top2 = base - h2
  p.push(mod2ARect(x2, top2, w2, h2, c2A.panel2, c2A.red, 2.2))
  p.push(mod2ALine(x2 + 30, top2 + 14, x2 + w2 - 30, base - 14, c2A.red, 2.6))
  p.push(mod2ALine(x2 + w2 - 30, top2 + 14, x2 + 30, base - 14, c2A.red, 2.6))
  p.push(mod2ATxt(x2 + w2 / 2, top2 - 10, '600-nm photon: 2.066 eV — under the toll', 11.5, c2A.red, 'middle', '700'))
  p.push(mod2ATxt(x2 + w2 / 2, 228, 'no electron leaves — however bright', 11.5, c2A.red, 'middle', '700'))
  return mod2ASvg(700, 250, 'Energy bookkeeping per photon: the photon energy hν arrives, the work function toll stays in the metal, and the leftover K_max leaves with the electron; a photon below the toll ejects nothing', p)
}

/* Fig 3 — the photon-energy hyperbola E = 1239.842/λ with the ladder census */
const mod2AFig3 = (): string => {
  const p: string[] = []
  const W = 700, H = 268, x0 = 72, y0 = 218, Wp = 556, Hp = 168
  const lamMin = 150, lamMax = 800, eMax = 7
  const gx = (lam: number): number => x0 + ((lam - lamMin) / (lamMax - lamMin)) * Wp
  const gy = (e: number): number => y0 - (e / eMax) * Hp
  p.push(mod2ATxt(380, 26, 'THE PHOTON-ENERGY HYPERBOLA:  E = 1239.842 / λ', 13, c2A.tealInk, 'middle', '700'))
  // gridlines + y ticks (1..6 eV)
  for (const e of [1, 2, 3, 4, 5, 6]) {
    p.push(mod2ALine(x0, gy(e), x0 + Wp, gy(e), c2A.grid, 1))
    p.push(mod2ATxt(x0 - 8, gy(e) + 4, `${e}`, 10.5, c2A.mid, 'end'))
  }
  // axes
  p.push(mod2AArrow(x0, y0, x0 + Wp + 22, y0, c2A.ink, 2.2))
  p.push(mod2AArrow(x0, y0, x0, y0 - Hp - 16, c2A.ink, 2.2))
  p.push(mod2ATxt(x0 + Wp / 2, y0 + 38, 'wavelength λ (nm)', 11.5, c2A.ink, 'middle'))
  p.push(mod2ATxt(x0 + 6, y0 - Hp - 4, 'E (eV)', 11.5, c2A.ink, 'start', '700'))
  for (const lam of [200, 300, 400, 500, 600, 700]) {
    p.push(mod2ALine(gx(lam), y0, gx(lam), y0 + 6, c2A.mid, 1.6))
    p.push(mod2ATxt(gx(lam), y0 + 21, `${lam}`, 10.5, c2A.mid))
  }
  // the hyperbola (started where E first fits under the frame top)
  const pts: string[] = []
  for (let lam = 180; lam <= lamMax; lam += 4) pts.push(`${r2A(gx(lam))},${r2A(gy(E2A(lam)))}`)
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c2A.amber}" stroke-width="2.8"/>`)
  // the sodium toll line and threshold crossing
  p.push(mod2ALine(x0, gy(2.28), x0 + Wp, gy(2.28), c2A.red, 1.8, '7 5'))
  p.push(mod2ATxt(x0 + 8, gy(2.28) - 8, 'sodium toll φ = 2.28 eV', 11, c2A.red, 'start', '700'))
  const lam0 = 543.8
  p.push(mod2ADot(gx(lam0), gy(2.28), c2A.teal, 4.6))
  p.push(mod2ALine(gx(lam0), gy(2.28) + 10, gx(lam0), y0, c2A.teal, 1.4, '3 4'))
  p.push(mod2ATxt(gx(lam0) + 6, gy(2.28) + 26, 'λ₀(Na) = 543.8 nm', 10.5, c2A.teal, 'start', '700'))
  // the ladder census dots
  const ladder: Array<[number, string]> = [
    [200, '6.199'], [300, '4.133'], [400, '3.100'], [500, '2.480'], [600, '2.066'], [700, '1.771'],
  ]
  for (const [lam, e] of ladder) {
    const X = gx(lam), Y = gy(E2A(lam))
    p.push(mod2ADot(X, Y, c2A.orange, 4.4))
    p.push(mod2ALine(X + 6, Y - 6, X + 16, Y - 16, c2A.orange, 1.4))
    p.push(mod2ATxt(X + 18, Y - 18, e, 10.5, c2A.orange, 'start', '700'))
  }
  return mod2ASvg(W, H, 'Photon energy E equals 1239.842 divided by the wavelength in nanometres: the hyperbola with the ladder census at 200 to 700 nm and the sodium threshold crossing at 543.8 nm', p)
}

/* Fig 4 — the photon-count census: at fixed power the count RISES with λ */
const mod2AFig4 = (): string => {
  const p: string[] = []
  const W = 700, H = 258, x0 = 74, y0 = 210, Wp = 556, Hp = 158
  const lamMin = 150, lamMax = 800, nMax = 4.2 // in 10^15 photons/s at 1 mW
  const gx = (lam: number): number => x0 + ((lam - lamMin) / (lamMax - lamMin)) * Wp
  const gy = (n: number): number => y0 - (n / nMax) * Hp
  const n15 = (lam: number): number => (1e-3 * lam * 1e-9) / hcJm2A / 1e15
  p.push(mod2ATxt(380, 26, 'PHOTON COUNT AT FIXED POWER:  N/s = Pλ/(hc)  (P = 1.00 mW)', 13, c2A.tealInk, 'middle', '700'))
  for (const n of [1, 2, 3, 4]) {
    p.push(mod2ALine(x0, gy(n), x0 + Wp, gy(n), c2A.grid, 1))
    p.push(mod2ATxt(x0 - 8, gy(n) + 4, `${n}`, 10.5, c2A.mid, 'end'))
  }
  p.push(mod2AArrow(x0, y0, x0 + Wp + 22, y0, c2A.ink, 2.2))
  p.push(mod2AArrow(x0, y0, x0, y0 - Hp - 16, c2A.ink, 2.2))
  p.push(mod2ATxt(x0 + Wp / 2, y0 + 38, 'wavelength λ (nm)', 11.5, c2A.ink, 'middle'))
  p.push(mod2ATxt(x0 + 6, y0 - Hp - 4, 'N (×10¹⁵ photons s⁻¹)', 11.5, c2A.ink, 'start', '700'))
  for (const lam of [200, 300, 400, 500, 600, 700]) {
    p.push(mod2ALine(gx(lam), y0, gx(lam), y0 + 6, c2A.mid, 1.6))
    p.push(mod2ATxt(gx(lam), y0 + 21, `${lam}`, 10.5, c2A.mid))
  }
  // the census line (linear in λ)
  p.push(mod2ALine(gx(lamMin), gy(n15(lamMin)), gx(lamMax), gy(n15(lamMax)), c2A.teal, 2.8))
  // census points
  const census: Array<[number, string]> = [
    [300, '1.510'], [500, '2.517'], [600, '3.020'], [700, '3.524'],
  ]
  for (const [lam, n] of census) {
    const X = gx(lam), Y = gy(n15(lam))
    p.push(mod2ADot(X, Y, c2A.orange, 4.4))
    p.push(mod2ALine(X + 6, Y + 6, X + 16, Y + 18, c2A.orange, 1.4))
    p.push(mod2ATxt(X + 18, Y + 24, n, 10.5, c2A.orange, 'start', '700'))
  }
  p.push(mod2ATxt(640, 168, 'longer λ ⇒ MORE photons per watt', 12, c2A.teal, 'end', '700'))
  p.push(mod2ATxt(640, 186, 'each longer photon carries less energy', 10.5, c2A.mid, 'end'))
  p.push(mod2ATxt(640, 202, '(1.771 eV at 700 nm vs 2.480 at 500 nm)', 10.5, c2A.mid, 'end'))
  return mod2ASvg(W, H, 'At fixed 1.00 mW power the photon emission rate rises linearly with wavelength: 1.510e15 per second at 300 nm up to 3.524e15 at 700 nm', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (embedded in exercise figures arrays)              */
/* ------------------------------------------------------------------ */

/* Sol fig 5 — the K_max ledger on sodium: same toll, shrinking surplus */
const mod2AFig5 = (): string => {
  const p: string[] = []
  const x0 = 70, scale = 55, toll = 2.28 * scale // 125.4 px
  p.push(mod2ATxt(340, 24, 'THE K_max LEDGER ON SODIUM — TOLL φ = 2.28 eV', 12.5, c2A.tealInk, 'middle', '700'))
  // row 1: 200 nm — 6.199 eV in
  const w1 = E2A(200) * scale // 341 px
  const y1 = 45, bh = 40
  p.push(mod2ARect(x0, y1, toll, bh, c2A.red, 'none', 0))
  p.push(mod2ATxt(x0 + toll / 2, y1 + 25, 'φ 2.28', 11, c2A.white, 'middle', '700'))
  p.push(mod2ARect(x0 + toll, y1, w1 - toll, bh, c2A.teal, 'none', 0))
  p.push(mod2ATxt(x0 + toll + (w1 - toll) / 2, y1 + 25, 'K_max 3.919 eV', 11.5, c2A.white, 'middle', '700'))
  p.push(mod2ARect(x0, y1, w1, bh, 'none', c2A.amber, 2.4))
  p.push(mod2ATxt(x0 - 8, y1 + 25, '200 nm', 12, c2A.ink, 'end', '700'))
  p.push(mod2ATxt(x0 + w1 + 12, y1 + 25, 'photon in: 6.199 eV', 11.5, c2A.amber, 'start', '700'))
  // row 2: 400 nm — 3.100 eV in
  const w2 = E2A(400) * scale // 170.5 px
  const y2 = 135
  p.push(mod2ARect(x0, y2, toll, bh, c2A.red, 'none', 0))
  p.push(mod2ATxt(x0 + toll / 2, y2 + 25, 'φ 2.28', 11, c2A.white, 'middle', '700'))
  p.push(mod2ARect(x0 + toll, y2, w2 - toll, bh, c2A.teal, 'none', 0))
  p.push(mod2ATxt(x0 + toll + (w2 - toll) / 2, y2 + 25, '0.820', 10.5, c2A.white, 'middle', '700'))
  p.push(mod2ARect(x0, y2, w2, bh, 'none', c2A.amber, 2.4))
  p.push(mod2ATxt(x0 - 8, y2 + 25, '400 nm', 12, c2A.ink, 'end', '700'))
  p.push(mod2ATxt(x0 + w2 + 12, y2 + 25, 'photon in: 3.100 eV', 11.5, c2A.amber, 'start', '700'))
  p.push(mod2ATxt(340, 205, 'the toll never changes; the leftover is the kinetic energy', 11.5, c2A.mid))
  return mod2ASvg(680, 220, 'The K_max ledger on sodium: the fixed 2.28 eV toll carved from a 6.199 eV photon leaves 3.919 eV, and from a 3.100 eV photon leaves only 0.820 eV', p)
}

/* Sol fig 6 — the count-conversion flow: power over photon energy */
const mod2AFig6 = (): string => {
  const p: string[] = []
  p.push(mod2ATxt(340, 24, 'THE COUNT-CONVERSION FLOW (1.00 mW, 500 nm)', 12.5, c2A.tealInk, 'middle', '700'))
  p.push(mod2ARect(24, 60, 190, 46, c2A.panel, c2A.ink, 2))
  p.push(mod2ATxt(119, 80, 'P = 1.00 mW', 12, c2A.ink, 'middle', '700'))
  p.push(mod2ATxt(119, 97, '1.00×10⁻³ J per second', 10.5, c2A.mid))
  p.push(mod2ARect(24, 120, 190, 46, c2A.panel, c2A.ink, 2))
  p.push(mod2ATxt(119, 140, 'λ = 500 nm', 12, c2A.ink, 'middle', '700'))
  p.push(mod2ATxt(119, 157, '2.480 eV = 3.973×10⁻¹⁹ J each', 10.5, c2A.mid))
  p.push(mod2ARect(280, 90, 180, 46, c2A.panel2, c2A.ink, 2))
  p.push(mod2ATxt(370, 110, 'N/s = Pλ / (hc)', 12.5, c2A.ink, 'middle', '700'))
  p.push(mod2ATxt(370, 127, 'power ÷ energy of one photon', 10, c2A.mid))
  p.push(mod2ARect(506, 90, 156, 46, c2A.teal, 'none', 0))
  p.push(mod2ATxt(584, 110, '2.517×10¹⁵', 12.5, c2A.white, 'middle', '700'))
  p.push(mod2ATxt(584, 127, 'photons per second', 10, c2A.white))
  p.push(mod2AArrow(216, 84, 276, 106, c2A.amber, 2.2))
  p.push(mod2AArrow(216, 142, 276, 120, c2A.amber, 2.2))
  p.push(mod2AArrow(462, 113, 502, 113, c2A.amber, 2.2))
  p.push(mod2ATxt(340, 190, 'one division spreads the wattage over photons of 2.480 eV each', 11.5, c2A.mid))
  return mod2ASvg(680, 205, 'The count-conversion flow: the 1.00 mW power and the 500 nm photon energy feed the formula N equals P lambda over hc, giving 2.517e15 photons per second', p)
}

/* Sol fig 7 — the 650 nm ejection verdict: only caesium's toll sits below */
const mod2AFig7 = (): string => {
  const p: string[] = []
  const base = 190, scale = 34
  const lineY = base - E2A(650) * scale // 1.907 eV -> y = 125.2
  p.push(mod2ATxt(340, 22, 'WHO ESCAPES AT 650 nm?  BARS: φ OF THE METAL — LINE: PHOTON ENERGY', 12, c2A.tealInk, 'middle', '700'))
  p.push(mod2ALine(56, lineY, 640, lineY, c2A.red, 2, '7 5'))
  p.push(mod2ATxt(640, lineY - 8, '650-nm photon: E = 1.907 eV', 11.5, c2A.red, 'end', '700'))
  p.push(mod2ALine(56, base, 640, base, c2A.ink, 2.2))
  const metals: Array<[number, number, string, boolean]> = [
    [90, 1.90, 'Cs', true], [240, 2.28, 'Na', false], [390, 2.29, 'K', false], [540, 4.30, 'Zn', false],
  ]
  const bw = 76
  for (const [x, phi, name, passes] of metals) {
    const h = phi * scale
    const fill = passes ? c2A.teal : c2A.panel
    const stroke = passes ? 'none' : c2A.red
    p.push(mod2ARect(x, base - h, bw, h, fill, stroke, passes ? 0 : 2))
    p.push(mod2ATxt(x + bw / 2, base - 10, `${phi.toFixed(2)} eV`, 10.5, passes ? c2A.white : c2A.ink))
    p.push(mod2ATxt(x + bw / 2, base + 22, name, 12.5, c2A.ink, 'middle', '700'))
    if (passes) {
      p.push(mod2ATxt(x + bw / 2, base - h - 8, 'K = 0.007 eV', 10.5, c2A.teal, 'middle', '700'))
    } else {
      // a red cross inside the top of the failing bar
      p.push(mod2ALine(x + 22, base - h + 12, x + bw - 22, base - h + 34, c2A.red, 3))
      p.push(mod2ALine(x + bw - 22, base - h + 12, x + 22, base - h + 34, c2A.red, 3))
    }
  }
  p.push(mod2ATxt(340, 232, 'only caesium\u2019s toll (1.90 eV) sits below the 1.907 eV arrival — and barely', 11.5, c2A.mid))
  return mod2ASvg(680, 240, 'The 650 nm verdict: work-function bars for caesium 1.90, sodium 2.28, potassium 2.29 and zinc 4.30 eV against the photon energy line at 1.907 eV — only caesium passes', p)
}

export const lessonMod2A: Lesson = {
  id: 'mod-einsteins-equation',
  number: '2.1',
  title: 'Einstein’s Equation',
  concepts: [
    'photon', 'light quantum', 'Einstein’s photoelectric equation', 'work function',
    'one-in-one-out law', 'electronvolt register hc = 1239.842 eV·nm', 'photon flux (photons per second)', 'threshold wavelength',
  ],
  objectives: [
    'state the 1905 light-quantum heuristic and explain how it carries Planck’s cavity ladder E = nhν out into free space',
    'write the photoelectric equation in both its frequency form and its wavelength form and name every symbol in each',
    'use the electronvolt register E(eV) = 1239.842/λ(nm) to convert between wavelength and photon energy instantly',
    'decide ejection verdicts by comparing photon energy against the work-function toll, and locate threshold wavelengths',
    'compute photon emission rates from power with N/s = Pλ/(hc) and explain why the photon count RISES with wavelength',
  ],
  prerequisites: ['mod-plancks-postulate', 'mod-the-classical-failure'],
  sources: ['codata-2018', 'einstein-1905', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The 1905 Heuristic: Light Carries Its Energy in Lumps' },
    { kind: 'para', text: 'The previous lesson ended with Planck’s rescue of the blackbody spectrum: the cavity-wall oscillators may hold energy only in multiples of a rung, $E = nh\\nu$, and the constant $h$ that sets the rung spacing fixed the spectrum. But notice where the quantisation lived — in the MATTER. The walls could exchange energy only in lumps; the radiation between them remained, in Planck’s own presentation, a perfectly classical wave, continuous and infinitely divisible. Planck regarded the lumpiness as a formal device, a trick of counting that happened to reproduce the measured curve, and he spent the following decade trying to un-invent it. In 1905 a twenty-six-year-old patent clerk in Bern asked the question that Planck’s caution had left lying on the table: if energy can only flow between walls and field in lumps of $h\\nu$, why should the lumpiness evaporate the instant the energy leaves the wall? What if the lump travels?' },
    { kind: 'para', text: 'Albert Einstein’s answer is the opening move of modern physics. In a paper whose German title translates as “On a heuristic point of view concerning the production and transformation of light”, he proposed that a beam of light of frequency $\\nu$, travelling through empty space, carries its energy not as a smooth spread of wave amplitude but as discrete quanta, each carrying the same rung energy $E = h\\nu$ that Planck had confined to the oscillators. The word heuristic is doing honest work in that title: Einstein was not claiming a complete new theory of light — interference and diffraction still demand the wave picture, and he knew it — but proposing a guiding hypothesis powerful enough to explain, at one stroke, several facts about how light interacts with matter that the wave picture could not touch. Chief among them stood a dusty laboratory puzzle: the photoelectric effect, the ejection of electrons from a metal surface by light. The next three sections build the equation Einstein wrote for it, and this lesson stays with that equation all the way to a working numerical toolkit.' },
    { kind: 'para', text: 'The heuristic splits into two independent dials what the classical wave had fused into one. In the wave picture, a beam’s energy arrives at a rate set by its amplitude: turn the brightness up and more energy flows per second, with no other change. In the quantum picture, the beam is a traffic stream: its brightness measures HOW MANY quanta pass per second, while its colour (the frequency) fixes HOW MUCH energy each quantum carries. Brightness and colour are dials on separate panels. The energy delivered per second by a beam is the product of the two: the photon traffic rate multiplied by the energy per photon. Keep that product in mind — it will run every calculation in this lesson, from electron energies to photon censuses to the quantum ceiling of a photocurrent.' },
    { kind: 'derivation', title: 'From Planck’s rung to the photon census of a beam', statement: 'Show that a monochromatic beam of frequency $\\nu$ and power $P$ emits $N = P/(h\\nu)$ photons per second, and restate the result in wavelength form.', steps: [
      { label: 'The rung', explanation: 'Each quantum of light of frequency $\\nu$ carries exactly $h\\nu$ of energy — the same rung spacing Planck introduced for the cavity oscillators, now carried by the beam itself.' },
      { label: 'The beam total', explanation: 'A beam delivering $N$ photons in a time $t$ therefore delivers total energy $U = Nh\\nu$ — the whole stream is the head-count times the rung.' },
      { label: 'Differentiate the stream', explanation: 'Power is energy per time: $P = U/t = (N/t)\\,h\\nu$. Solving for the emission rate gives $N/t = P/(h\\nu)$ — the photon flux is the power divided by the energy of one photon.' },
      { label: 'Wavelength form', explanation: 'Since $\\nu = c/\\lambda$, the flux becomes $N/t = P\\lambda/(hc)$: at fixed power the count grows in direct proportion to the wavelength, because longer-wavelength photons carry less energy each. This formula is the working engine of the photon-count section near the end of this lesson.' },
      { label: 'Sanity check', explanation: 'At $P = 1.00$ mW and $\\lambda = 500$ nm the rate evaluates to $2.517 \\times 10^{15}$ photons per second — a quintillion-scale traffic of quanta in a beam too faint to feel on the hand. Ordinary light sources emit astronomical numbers of quanta; the discreteness hides only because each quantum is so small.' },
    ], result: '$N/t = P/(h\\nu) = P\\lambda/(hc)$ — power divided by the energy of one photon gives the photon emission rate; at 1.00 mW and 500 nm this is 2.517×10¹⁵ photons per second.' },
    { kind: 'equation', latex: 'E = h\\nu', note: 'the energy of ONE light quantum (one photon): the Planck constant h = 6.62607015×10⁻³⁴ J s times the frequency ν in hertz' },
    { kind: 'callout', tone: 'historical', title: 'The Nobel that honoured the equation, not the relativity', text: 'When Einstein received the Nobel Prize in 1921 (awarded in 1922), the citation honoured “his discovery of the law of the photoelectric effect” — the equation this lesson builds — and said nothing of relativity, which the committee still regarded as too speculative. The irony runs deep: the patent clerk’s “heuristic point of view”, written in the same miraculous year as his relativity papers, was judged the safer bet. History endorsed both, but the prize-givers were right about one thing — the light quantum was the idea that founded quantum physics.' },

    { kind: 'heading', text: 'Lenard’s Trigger: The 1902 Data the Equation Had to Face' },
    { kind: 'para', text: 'Three years before Einstein’s paper, Philipp Lenard had turned the photoelectric effect from a curiosity into a precision puzzle. His apparatus was disarmingly simple by modern standards: a clean metal surface inside an evacuated tube, illuminated by light of controllable colour and brightness; the electrons that light shakes loose — Lenard called them simply the “rays” the light released — are collected by a nearby electrode, and their energies are measured by opposing them with an adjustable retarding voltage and finding the voltage that just stops the fastest of them. Sweep the brightness, sweep the colour, record the energy. If light is a classical wave spreading its energy smoothly over the surface, the answer should be boring: brighter light should hand each electron more energy, and everything else should hardly matter. What Lenard measured in 1902 was not boring. It was, from the classical standpoint, nonsense — three independent violations, each fatal on its own.' },
    { kind: 'list', marker: 'roman', items: [
      'For example, the intensity shock: doubling the brightness of the light did NOT double the electron energies — it left the maximum energy essentially untouched and merely increased the NUMBER of electrons ejected. Bright light meant a bigger crowd of electrons at the same speed; the wave picture demanded faster electrons.',
      'For example, the colour shock: the electron energy responded strongly, and linearly, to the light’s FREQUENCY — bluer (higher-frequency) light produced faster electrons in strict proportion. Below a critical threshold frequency, characteristic of the metal, no electrons came out at all, however intense the beam.',
      'For example, the timing shock: emission began the instant the light arrived, even in dim light, with no measurable delay. Classically, a dim wave spreads its energy so thinly that a single electron should need a long time — the honest arithmetic, done in lesson 2.3, gives HOURS for a lamp an atom’s width away — to gather enough to escape. Nothing of the sort was observed.',
    ] },
    { kind: 'para', text: 'Read the three shocks together and they point one way. If light delivers its energy in indivisible lumps — all of $h\\nu$ to one electron in one elementary act, none of it shared — then intensity controls the arrival rate of lumps (more electrons, same energy each), frequency controls the lump size (faster electrons for bluer light), and timing needs no accumulation period at all (the lump arrives whole, instantly). Lenard’s data was the trap; what was missing was the picture of light that springs it. The wave theory, to its credit, had explained interference, diffraction and polarization beautifully — and it would keep explaining them forever. It simply could not explain this. The full failure census — intensity dependence, the time-lag arithmetic, the threshold — is gathered and run to ground in lesson 2.3; this lesson only names the tail of that failure and moves to the repair.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: what the wave theory cannot say', text: 'The classical wave has only one dial — amplitude — so it must couple brightness to electron energy. It has no mechanism to make energy depend on frequency alone, no way to explain a below-threshold silence at any brightness, and no way to deliver energy instantly to one spot. If you find yourself saying “brighter light gives faster electrons”, you are reasoning classically — and you are wrong. Brighter light gives MORE electrons; bluer light gives FASTER ones.' },

    { kind: 'heading', text: 'One In, One Out: The Photon-Electron Ledger' },
    { kind: 'para', text: 'Einstein’s repair is a bookkeeping law, and its discipline is absolute. A photon of frequency $\\nu$ arrives carrying $h\\nu$. In a single elementary act, the WHOLE photon is absorbed by ONE electron — the photon does not drip its energy gradually, does not share itself among several electrons, does not leave change. The electron, now holding $h\\nu$, sits on a metal surface, and the metal holds its electrons by electrical attraction; to escape the surface the electron must pay a fixed exit price, characteristic of the metal, called the work function $\\varphi$. Whatever energy survives the payment is the electron’s kinetic energy outside. And the traffic law: ONE photon can liberate AT MOST ONE electron. If a photon is absorbed and no single electron can pay the toll with it, the photon’s energy is dissipated harmlessly — no other electron can queue up to collect the remainder, because there is no remainder. This is the one-in-one-out law, and it converts every question about photoemission into arithmetic on one photon.' },
    { kind: 'figure', svg: mod2AFig1(), caption: 'The photoelectric scene. Photons of frequency ν (orange, hν each) strike a metal surface whose work function φ acts as the escape toll; at most one electron leaves per photon, with kinetic energy up to K_max = hν − φ. Brightness sets how many photons arrive; frequency sets what each arrival is worth.' },
    { kind: 'callout', tone: 'definition', title: 'Work function, formally', text: 'A metal’s work function $\\varphi$ is the minimum energy an electron must absorb to escape the metal’s surface: the escape toll. A metal is said to emit photoelectrons if and only if the photon energy $h\\nu$ satisfies $h\\nu \\ge \\varphi$; the kinetic energy of the fastest ejected electron is then $K_{\\max} = h\\nu - \\varphi$. The work function is a property of the SURFACE (material and condition), measured in electronvolts: sodium pays 2.28 eV, caesium 1.90 eV, zinc 4.30 eV. The full register of seven metals and its uses occupy lesson 2.3.' },
    { kind: 'terms', items: [
      { term: 'photon', def: 'one quantum of light of frequency ν, carrying energy E = hν and no rest mass; the indivisible traffic unit of a light beam' },
      { term: 'work function φ', def: 'the minimum energy an electron must absorb to escape a given metal surface — the single escape toll of the photoelectric ledger, paid from one photon’s hν' },
      { term: 'photoelectron', def: 'an electron ejected from a surface by absorbing a whole photon; its kinetic energy after escape is at most hν − φ' },
      { term: 'one-in-one-out law', def: 'one absorbed photon liberates at most one electron; if hν < φ the photon ejects nothing, however bright the beam' },
      { term: 'threshold frequency f₀', def: 'the lowest light frequency that can eject electrons from a metal: f₀ = φ/e·(e/h) = φ/h in hertz; below f₀ emission is impossible' },
      { term: 'threshold wavelength λ₀', def: 'the longest wavelength that still ejects: λ₀ = hc/φ. For sodium (φ = 2.28 eV), λ₀ = 1239.842/2.28 = 543.8 nm' },
      { term: 'photon flux', def: 'the emission rate of a source in photons per second: N/s = P/(hν) = Pλ/(hc) — power divided by the energy of one photon' },
      { term: 'electronvolt (eV)', def: 'the kinetic energy one electron charge gains through one volt: 1 eV = 1.602176634×10⁻¹⁹ J — the working energy register of photon physics' },
    ] },
    { kind: 'derivation', title: 'The photoelectric equation: energy bookkeeping in one elementary act', statement: 'Derive the maximum kinetic energy of the photoelectrons: $K_{\\max} = h\\nu - \\varphi$.', steps: [
      { label: 'The elementary act', explanation: 'One electron absorbs ONE whole photon and gains $h\\nu$ of energy — the photon ceases to exist; there is no sharing, no partial absorption in the ledger.' },
      { label: 'The toll', explanation: 'To leave the metal the electron must pay the work function $\\varphi$ — the least energy that frees an electron from the surface. Electrons buried deeper pay MORE, so the survivors carry at most the leftover.' },
      { label: 'The leftover', explanation: 'Energy conservation in the act: kinetic energy outside = energy in − toll = $h\\nu - \\varphi$. The MAXIMUM corresponds to a surface electron paying the minimum toll: $K_{\\max} = h\\nu - \\varphi$.' },
      { label: 'The threshold', explanation: 'If $h\\nu < \\varphi$ the leftover would be negative — impossible. No electron escapes; the photon’s energy degrades into heat in the metal. At exactly $h\\nu = \\varphi$ the electron escapes with zero kinetic energy: this defines the threshold frequency $f_0 = \\varphi/h$.' },
      { label: 'Read the consequences', explanation: 'The equation says, in symbols, exactly what Lenard saw: K_max depends on ν alone (never on intensity — intensity multiplies the NUMBER of photons, not the energy of one), and no emission exists below $\\varphi$ at any brightness.' },
    ], result: '$K_{\\max} = h\\nu - \\varphi$ — Einstein’s photoelectric equation: the photon’s energy minus the one-time escape toll equals the fastest electron’s kinetic energy.' },
    { kind: 'para', text: 'One experimental handle completes the picture before the arithmetic begins. The fastest electrons can be halted by a retarding voltage: raise the opposing potential until even the swiftest electron stalls, and that stopping potential $V_s$ satisfies $eV_s = K_{\\max}$ — the charge times the voltage exactly cancels the kinetic energy. This is the bridge from the equation to the laboratory: it turns “electron energy” into a voltmeter reading, and in lesson 2.2 the stopping-potential method extracts the Planck constant itself from the slope of $V_s$ against frequency. Here it is enough to know that $K_{\\max}$ is not a fiction: it is measurable, in volts, to three decimal places.' },
    { kind: 'figure', svg: mod2AFig2(), caption: 'The escape-toll bookkeeping. Left: a 300-nm photon (4.133 eV) on sodium pays the 2.28 eV toll and the electron leaves with the 1.85 eV leftover. Right: a 600-nm photon (2.066 eV) cannot cover the toll — the photon ejects nothing, however bright the beam.' },

    { kind: 'heading', text: 'The Photoelectric Equation in Both Forms' },
    { kind: 'para', text: 'The ledger of the last section compresses into one line, and that line is the most examined equation in the whole of modern physics. It comes in two costumes for two habits of describing light. The frequency form speaks the language of the 1905 paper: light as oscillation, characterised by frequency $\\nu$. The wavelength form speaks the language of the laboratory: light graded by wavelength $\\lambda$, the quantity a monochromator or a colour filter actually selects. They are the same equation — connected by $\\nu = c/\\lambda$ through the exact speed of light — and a fluent solver translates between them without pausing.' },
    { kind: 'equation', latex: 'K_{\\max} \\;=\\; h\\nu - \\varphi \\;=\\; \\frac{hc}{\\lambda} - \\varphi', note: 'the photoelectric equation in both forms: frequency form hν − φ, wavelength form hc/λ − φ — one ledger, two costumes' },
    { kind: 'para', text: 'The equation’s most useful by-product is the threshold. Ejection demands $h\\nu \\ge \\varphi$, so the critical frequency is $f_0 = \\varphi/h$, and in wavelength language the LONGEST wavelength that still ejects is $\\lambda_0 = hc/\\varphi$. Beyond the threshold wavelength the ledger closes for that metal: every photon is too poor to pay the toll, and the brightest lamp in the world changes nothing. Sodium, with $\\varphi = 2.28$ eV, gives up at $\\lambda_0 = 1239.842/2.28 = 543.8$ nm — light redder than 543.8 nm (the yellow-green and beyond) is already too poor for it. Caesium, with the smallest toll in the common register at 1.90 eV, keeps working out to 652.5 nm; zinc (4.30 eV) needs ultraviolet at 288.3 nm or shorter. The threshold is where a metal’s photoelectric personality lives, and the toll table at the end of the lesson reads as a roster of thresholds.' },
    { kind: 'formula', name: 'Photoelectric equation — frequency form', latex: 'K_{\\max} = h\\nu - \\varphi', note: 'photon energy hν in, work-function toll φ out; K_max in eV when hν and φ are in eV' },
    { kind: 'formula', name: 'Photoelectric equation — wavelength form', latex: 'K_{\\max} = \\frac{hc}{\\lambda} - \\varphi', note: 'the laboratory form: wavelength in, toll subtracted, same ledger' },
    { kind: 'formula', name: 'Threshold wavelength', latex: '\\lambda_0 = \\frac{hc}{\\varphi}', note: 'the longest wavelength that can eject; emission requires λ ≤ λ₀ (equivalently ν ≥ f₀ = φ/h)' },

    { kind: 'heading', text: 'The Electronvolt Register: Working the Numbers' },
    { kind: 'para', text: 'Every computation in this chapter runs in the same practical register, and learning it is the single highest-yield skill of the lesson. Photon energies in joules are absurdly small — a 500-nm photon carries 3.973×10⁻¹⁹ J — so the working unit is the electronvolt, the energy one electron charge gains falling through one volt: 1 eV = 1.602176634×10⁻¹⁹ J (the electron charge is exact by definition). Combine the exact constants $h$ and $c$, divide by the electron charge, and shift the decimal: the product $hc$ comes to 1239.842 eV·nm. That single number turns photon energy into one division:' },
    { kind: 'formula', name: 'The eV register (the chapter’s engine)', latex: 'E(\\text{eV}) = \\frac{1239.842}{\\lambda(\\text{nm})}', note: 'photon energy in eV equals 1239.842 divided by the wavelength in nanometres — one division, no unit juggling' },
    { kind: 'para', text: 'The register is worth internalising with its ladder: the photon energies at the six working wavelengths of this chapter, computed by the one-division rule and pinned to the last decimal. Read down the table and watch the hyperbola breathe — double the wavelength, halve the energy, exactly. Every exercise in this chapter checks its arithmetic against these six values.' },
    { kind: 'table', caption: 'The photon-energy ladder (E = 1239.842/λ, the chapter’s working census)', head: ['wavelength λ (nm)', 'photon energy E (eV)', 'photon energy E (J)'], rows: [
      ['200', '6.199', '9.932×10⁻¹⁹'],
      ['300', '4.133', '6.621×10⁻¹⁹'],
      ['400', '3.100', '4.966×10⁻¹⁹'],
      ['500', '2.480', '3.973×10⁻¹⁹'],
      ['600', '2.066', '3.310×10⁻¹⁹'],
      ['700', '1.771', '2.838×10⁻¹⁹'],
    ] },
    { kind: 'figure', svg: mod2AFig3(), caption: 'The photon-energy hyperbola E = 1239.842/λ drawn over the visible and near-ultraviolet band, with the ladder census (orange dots at 200–700 nm) and the sodium threshold marked where the hyperbola sinks below the 2.28 eV toll line at λ₀ = 543.8 nm.' },
    { kind: 'example', title: 'Run the register: a 350-nm ultraviolet photon and a 700-nm deep-red photon', steps: [
      'Sol. Split: two lookups in the one-division register.',
      'Take 350 nm: E = 1239.842/350 = 3.542 eV — near-ultraviolet, enough to eject from sodium (toll 2.28) with 1.262 eV to spare.',
      'Take 700 nm: E = 1239.842/700 = 1.771 eV — deep red. Compare against the register of tolls: even caesium, the cheapest at 1.90 eV, refuses it, because 1.771 < 1.90.',
      'Check the doubling law: 700 = 2 × 350, and 3.542/1.771 = 2.000 — doubling the wavelength halves the energy, exactly as a hyperbola must.',
      'Hence 3.542 eV at 350 nm and 1.771 eV at 700 nm; the register spits out both in one division each.',
    ], answer: 'E(350 nm) = 3.542 eV; E(700 nm) = 1.771 eV — the exact 1/λ hyperbola, verified by the doubling check' },
    { kind: 'para', text: 'When a result must be quoted in joules — for energy bookkeeping against kinetic theory, or for a momentum calculation later in the chapter — multiply the eV value by the exact charge $e = 1.602176634 \\times 10^{-19}$. The 500-nm row of the table: 2.480 eV × 1.602176634×10⁻¹⁹ J/eV = 3.973×10⁻¹⁹ J. Working the SI route directly, $E = hc/\\lambda = (6.62607015 \\times 10^{-34} \\times 299792458)/(500 \\times 10^{-9})$ gives the same 3.973×10⁻¹⁹ J to the fourth digit — the two registers agree because they are the same constants rearranged. Keep both alive: the eV register for speed, the SI register for honesty when the units are inspected.' },
    { kind: 'callout', tone: 'insight', title: 'Why 1239.842 — and why not 1240?', text: 'The register constant is $hc/e \\times 10^{9}$: the exact Planck constant times the exact speed of light, divided by the exact electron charge. Because h, c and e are all exact by definition in the 2019 SI, 1239.842 eV·nm is not a measured roughness — it is arithmetic, and it is reproducible to the last digit. Many textbooks round it to 1240 eV·nm for mental arithmetic; this book keeps 1239.842 because every exercise answer here is machine-checked, and the engine wins.' },

    { kind: 'heading', text: 'Photon Counts Emitted by a Source per Second' },
    { kind: 'para', text: 'The derivation in the opening section quietly handed us a formula that deserves its own census, because it answers a question every experimenter eventually asks: a source pushing out $P$ watts of monochromatic light — how many photons is that per second? The answer is the power divided by the energy of one photon, and with the eV register it takes three lines: convert the wavelength to a photon energy with $E(\\text{eV}) = 1239.842/\\lambda(\\text{nm})$; convert that energy to joules by multiplying by $1.602176634 \\times 10^{-19}$; divide the power in watts by the result. Or skip the middle step entirely and use the wavelength form $N/s = P\\lambda/(hc)$, which is the same thing compressed. Either way, the census comes out in units of 10¹⁵ per second for laboratory-scale powers — light is a traffic stream of staggering volume.' },
    { kind: 'example', title: 'The 1.00 mW, 500-nm laser census: 2.517×10¹⁵ photons per second', steps: [
      'Sol. Split: one photon energy, then one division.',
      'Take the photon energy: E = 1239.842/500 = 2.480 eV = 2.480 × 1.602176634×10⁻¹⁹ J = 3.973×10⁻¹⁹ J.',
      'Now, divide the power: N/s = (1.00×10⁻³ J/s)/(3.973×10⁻¹⁹ J) = 2.517×10¹⁵ photons per second.',
      'Check by the wavelength route: N/s = Pλ/(hc) = (1.00×10⁻³ × 500×10⁻⁹)/(1.9864458571×10⁻²⁵) = 2.517×10¹⁵ — the two forms agree.',
      'Hence a pocket-laser-feeble beam still streams two and a half QUADRILLION photons every second.',
    ], answer: '2.517×10¹⁵ photons per second' },
    { kind: 'example', title: 'Double the power, redden the beam: 2.00 mW at 500 nm, then 1.00 mW at 700 nm', steps: [
      'Sol. Split: one scaling, one surprise.',
      'Take the doubling: the count is proportional to power at fixed wavelength, so 2.00 mW at 500 nm gives 2 × 2.517×10¹⁵ = 5.034×10¹⁵ photons per second.',
      'Now, the reddening: at the SAME power 1.00 mW but at 700 nm, each photon carries only 1.771 eV (2.838×10⁻¹⁹ J), so the count is 1.00×10⁻³/2.838×10⁻¹⁹ = 3.524×10¹⁵ photons per second.',
      'Check the ratio: 3.524/2.517 = 1.40 = 700/500 — the count grows in exact proportion to the wavelength.',
      'Hence the redder beam emits MORE photons per second than the green one at identical power: a longer wavelength means weaker photons, and weaker photons mean a bigger crowd per watt.',
    ], answer: '5.034×10¹⁵ per second at 2.00 mW, 500 nm; 3.524×10¹⁵ per second at 1.00 mW, 700 nm — the count RISES with wavelength at fixed power' },
    { kind: 'para', text: 'Scale the same arithmetic up to an ordinary lamp and the census becomes comic. Model a 60 W bulb as emitting every one of its watts as 600-nm photons (an idealisation — real bulbs spread over a broad thermal spectrum — but a honest order-of-magnitude move): one 600-nm photon carries 2.066 eV = 3.310×10⁻¹⁹ J, so the bulb streams $60/(3.310 \\times 10^{-19}) = 1.812 \\times 10^{20}$ photons per second. Every second, a hundred and eighty billion billion quanta leave the filament. At arm’s length a fraction of them enter your eye, and the visual system turns the flood into a quiet, continuous image — which is why nobody, looking at a lamp, suspects that light arrives in indivisible lumps. The lumps are simply far too small and too numerous for the senses to resolve. Yet the arithmetic of the photoelectric effect catches the lumpiness cleanly, because its ledger is per photon: one lump, one electron, one toll.' },
    { kind: 'figure', svg: mod2AFig4(), caption: 'The photon-count census at fixed power (P = 1.00 mW): the emission rate climbs linearly with wavelength — 1.510×10¹⁵ per second at 300 nm, 2.517×10¹⁵ at 500 nm, 3.020×10¹⁵ at 600 nm, 3.524×10¹⁵ at 700 nm. Longer wavelength means weaker photons, so more of them fit in one watt.' },
    { kind: 'callout', tone: 'insight', title: 'The census paradox: photon-rich is not energy-rich', text: 'The count rising with wavelength feels backwards at first sight, and the resolution is the whole two-dial picture: at fixed power the ENERGY per second is fixed, so if each photon carries less (1.771 eV at 700 nm against 2.480 eV at 500 nm), there must be more photons — the count is the energy budget divided by the per-photon price. The paradox matters in the laboratory: a photon-counting detector fires MORE often under deep-red light than under green at the same power, while a photocell may fire far LESS, because the per-photon verdict (can this one photon pay the toll?) fails for red light. Counts are traffic; ejection is a per-photon income test. Never conflate the two.' },
    { kind: 'para', text: 'The fold’s arithmetic closes the loop with the one-in-one-out law. The photon flux sets the CEILING on the photoelectron flux: at most one electron per photon, so a 1.00 mW 500-nm beam can never drive more than 2.517×10¹⁵ electrons per second out of any surface — a maximum photocurrent of $2.517 \\times 10^{15} \\times 1.602176634 \\times 10^{-19} = 4.03 \\times 10^{-4}$ A, about 0.40 mA. Real photocells fall short of the ceiling, because not every photon is absorbed in the sensitive layer and not every absorbed photon finds an electron able to escape; but no optical trick, focusing lens or mirror array can push the current PAST the ceiling. Brightness buys traffic, never per-photon energy — the sentence Lenard’s data was waiting for.' },

    { kind: 'heading', text: 'The Equation Reads the Experiment: Sodium, From 200 nm Down' },
    { kind: 'para', text: 'Assemble the toolkit — the equation, the register, the toll — and it reads an experiment end to end. Take sodium, the classic photocathode metal, toll $\\varphi = 2.28$ eV, threshold $\\lambda_0 = 543.8$ nm. Sweep monochromatic light down the spectrum and subtract the toll from each photon energy: at 200 nm the 6.199 eV photon leaves 3.919 eV of surplus; at 300 nm, 1.853 eV; at 350 nm, 1.262 eV; at 400 nm, 0.820 eV; at 500 nm only 0.200 eV — the electron barely stumbles out; at 543.8 nm exactly, the surplus is zero and the ledger closes. Beyond 543.8 nm the same sodium, under the same lamp, is silent forever. The census below is the experiment predicted by pure arithmetic — and it is also the answer sheet for several of this lesson’s exercises.' },
    { kind: 'table', caption: 'The sodium K_max ladder (φ = 2.28 eV): photon energy minus the fixed toll', head: ['λ (nm)', 'photon energy E (eV)', 'K_max = E − 2.28 (eV)'], rows: [
      ['200', '6.199', '3.919'],
      ['300', '4.133', '1.853'],
      ['350', '3.542', '1.262'],
      ['400', '3.100', '0.820'],
      ['500', '2.480', '0.200'],
      ['543.8 (= λ₀)', '2.280', '0.000'],
    ] },
    { kind: 'example', title: 'The pin of the ladder: K_max on sodium under 200-nm light, in both registers', steps: [
      'Sol. Split: photon energy, subtraction, conversion.',
      'Take the photon energy: E(200 nm) = 1239.842/200 = 6.199 eV.',
      'Now, subtract the toll: K_max = 6.199 − 2.28 = 3.919 eV.',
      'Convert for the SI ledger: K_max = 3.919 × 1.602176634×10⁻¹⁹ = 6.279×10⁻¹⁹ J.',
      'Hence the fastest photoelectrons out of 200-nm-lit sodium carry 3.919 eV = 6.279×10⁻¹⁹ J — nearly half the photon’s energy, since the toll is only 2.28.',
    ], answer: 'K_max = 3.919 eV = 6.279×10⁻¹⁹ J' },
    { kind: 'callout', tone: 'warn', title: 'The wave-theory tail — named here, run to ground in lesson 2.3', text: 'Everything this lesson has said about the classical failure is a NAMED tail of a longer census: the wave theory cannot explain the intensity-independence of K_max, cannot survive the threshold (a below-toll flood ejecting nothing), and cannot reconcile its own time-lag arithmetic — classically a dim lamp needs HOURS to charge one atom to the escape energy, while the experiment sees emission in under a nanosecond. The full failure census, with every number computed, is collected in lesson 2.3. What matters here is the shape of the hole: all three failures fall to the single move of this lesson — one photon, one electron, one toll.' },
    { kind: 'para', text: 'Where the story goes next is measurement. The stopping potential turns the equation into a straight line: plot the retarding voltage $V_s = K_{\\max}/e$ against frequency and the slope is $h/e$, the Planck constant in volt-seconds — so a table of voltages reads off the quantum of action itself. That is lesson 2.2, which walks the method and its history (Millikan’s painstaking 1916 verification, which confirmed Einstein’s equation against his own skepticism). Lesson 2.3 runs the full work-function register of seven metals and collects the wave theory’s complete failure census; and lesson 2.4 adds the second shock — photons carry momentum. This lesson’s equation is the hinge: everything after it is either measurement or consequence.' },
    { kind: 'para', text: 'Close the lesson with the sentence the whole construction serves: light of frequency $\\nu$ travels as quanta of energy $h\\nu$; each quantum is absorbed whole by one electron, which may then escape a surface after paying the surface’s toll $\\varphi$, carrying away the leftover $K_{\\max} = h\\nu - \\varphi$ in kinetic energy; and brightness — the photon traffic rate $P\\lambda/(hc)$ — decides only how many electrons may leave, never how fast they leave. That is Einstein’s equation, and with the eV register it is also, now, your daily calculator.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'In Einstein’s 1905 picture, the energy carried by ONE photon of light of frequency ν is',
        options: [
          'hν — one quantum, proportional to the frequency',
          'kT, set by the temperature of the source',
          'proportional to the intensity of the beam',
          'the same for every colour of light',
          'hν/2 — half a quantum, by symmetry with equipartition',
        ],
        answer: 0,
        explain: 'The heuristic’s whole content is the rung: one quantum carries exactly hν, the Planck constant times the frequency. Option 2 is equipartition’s classical energy-per-mode, the very idea the photon replaced; option 3 confuses the TRAFFIC dial (intensity sets how many photons pass) with the per-photon energy; option 4 contradicts the ladder-table census (6.199 eV at 200 nm against 1.771 eV at 700 nm); and no half-quantum exists — the quantum is indivisible.',
      },
      {
        q: 'Using the electronvolt register hc = 1239.842 eV·nm, a 600-nm photon carries',
        options: ['1.771 eV', '2.480 eV', '3.100 eV', '6.199 eV', '2.066 eV'],
        answer: 4,
        explain: 'One division: E = 1239.842/600 = 2.066 eV. The distractors are the ladder’s other rungs: 1.771 eV is the 700-nm photon, 2.480 eV the 500-nm, 3.100 eV the 400-nm and 6.199 eV the 200-nm. A 600-nm photon is below sodium’s 2.28 eV toll — which is why 600-nm light ejects nothing from sodium, however bright.',
      },
      {
        q: 'Light above the threshold frequency falls on a metal. Doubling the beam’s intensity (same ν) does what to K_max, the maximum kinetic energy of the ejected electrons?',
        options: [
          'doubles K_max — twice the energy arrives per second',
          'halves K_max — the same energy shared among twice as many electrons',
          'leaves K_max unchanged: intensity multiplies the photon COUNT, never the energy of one photon',
          'raises K_max by the work function φ',
          'pushes K_max past the threshold, so emission starts only now',
        ],
        answer: 2,
        explain: 'The one-in-one-out law judges each photon alone: K_max = hν − φ contains no intensity term. Doubling the brightness doubles the number of photons arriving per second and hence the number of electrons ejected (up to the one-per-photon ceiling), but every photon is still worth the same hν. Option 1 is the classical amplitude intuition Lenard’s data killed; option 5 is impossible because the beam was already above threshold.',
      },
      {
        q: 'A 1.00 mW laser beam at 500 nm emits how many photons per second?',
        options: ['1.51×10¹⁵', '3.02×10¹⁵', '3.52×10¹⁵', '2.52×10¹⁵', '1.81×10²⁰'],
        answer: 3,
        explain: 'N/s = Pλ/(hc) = (1.00×10⁻³ × 500×10⁻⁹)/(1.9864458571×10⁻²⁵) = 2.517×10¹⁵ ≈ 2.52×10¹⁵ photons per second. The distractors are the census at other wavelengths for the same power: 1.51×10¹⁵ is the 300-nm count, 3.02×10¹⁵ the 600-nm and 3.52×10¹⁵ the 700-nm; and 1.81×10²⁰ is the 60 W bulb census at 600 nm — the wrong POWER by six orders of magnitude.',
      },
      {
        q: 'At fixed power 1.00 mW, comparing a 700-nm beam with a 500-nm beam, the photon emission rate',
        options: [
          'rises to 3.524×10¹⁵ per second — the longer wavelength packs MORE photons into the same watt',
          'falls to 1.80×10¹⁵ per second, because each photon carries more energy',
          'stays at 2.517×10¹⁵ per second — the rate is independent of wavelength',
          'drops to zero, since 700-nm photons cannot eject anything',
          'doubles to 5.034×10¹⁵ per second, doubling with the wavelength',
        ],
        answer: 0,
        explain: 'The count obeys N/s = Pλ/(hc): linear in wavelength. At 700 nm each photon carries 1.771 eV (weaker than the 500-nm photon’s 2.480 eV), so the same watt funds a bigger crowd: 3.524×10¹⁵ per second against 2.517×10¹⁵ — a ratio of exactly 700/500 = 1.40. Option 4 confuses the count with the ejection verdict — a 700-nm photon’s 1.771 eV sits below even caesium’s 1.90 eV toll, so it ejects nothing, but the photons themselves still stream out at 3.524×10¹⁵ per second; option 5 confuses the wavelength change with the POWER doubling that gives 5.034×10¹⁵.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State Einstein’s photoelectric equation in its frequency form and give the physical meaning of every symbol in it.',
          solution: [
            'Sol. Split the equation into its three energy terms.',
            'Take the form: K_max = hν − φ, with h = 6.62607015×10⁻³⁴ J s the Planck constant, ν the frequency of the incident light, and φ the work function of the emitting metal.',
            'Now, the meanings: hν is the energy of ONE photon; φ is the escape toll each electron must pay to leave the surface; K_max is the greatest kinetic energy any ejected electron can carry (surface electrons pay the least toll and so leave fastest).',
            'Hence the ledger in words: in comes one quantum hν, the metal keeps φ, and at most one electron leaves with the leftover — zero leftover exactly at the threshold hν = φ.',
          ],
          answer: 'K_max = hν − φ: hν the one-photon energy, φ the work-function toll, K_max the fastest electron’s kinetic energy',
        },
        {
          q: 'Use the electronvolt register hc = 1239.842 eV·nm to compute the energy of a 400-nm photon in eV.',
          solution: [
            'Sol. Split: one division in the eV register.',
            'Take the register: E(eV) = 1239.842/λ(nm).',
            'Now, evaluate: E = 1239.842/400 = 3.100 eV.',
            'Check against the ladder table of this lesson: the 400-nm row reads 3.100 eV — the register and the table agree.',
            'Hence a 400-nm violet photon carries 3.100 eV.',
          ],
          answer: '3.100 eV',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Express the energy of one 500-nm photon in joules, and reconcile the result with the eV value 2.480 eV.',
          solution: [
            'Sol. Split: run the SI register, then convert.',
            'Take the SI route: E = hc/λ = (6.62607015×10⁻³⁴ × 299792458)/(500×10⁻⁹) = 1.9864458571×10⁻²⁵/5.00×10⁻⁷ = 3.973×10⁻¹⁹ J.',
            'Now, reconcile: 3.973×10⁻¹⁹ J ÷ 1.602176634×10⁻¹⁹ J/eV = 2.480 eV — exactly the register value.',
            'Hence one 500-nm photon carries 3.973×10⁻¹⁹ J, which is 2.480 eV: the two registers are the same constants rearranged.',
          ],
          answer: '3.973×10⁻¹⁹ J (= 2.480 eV)',
        },
        {
          q: 'A sodium surface (φ = 2.28 eV) is illuminated with 600-nm light. Can photoemission occur? Give the numerical verdict and the sodium threshold.',
          solution: [
            'Sol. Split: the verdict is one comparison of photon energy against the toll.',
            'Take the photon energy: E(600 nm) = 1239.842/600 = 2.066 eV.',
            'Check: 2.066 eV < φ = 2.28 eV — the photon cannot pay the toll, so no electron escapes, however bright the beam.',
            'Now, the threshold: λ₀ = 1239.842/2.28 = 543.8 nm; 600 nm lies 56 nm beyond it, deep in the silent zone.',
            'Hence photoemission is impossible at 600 nm on sodium — the flood of below-toll photons ejects nothing.',
          ],
          answer: 'no — E(600 nm) = 2.066 eV < φ(Na) = 2.28 eV; the sodium threshold is λ₀ = 543.8 nm and 600 nm is past it',
        },
        {
          q: 'Compute the maximum kinetic energy of photoelectrons ejected from sodium (φ = 2.28 eV) by 300-nm light.',
          solution: [
            'Sol. Split: one register lookup, one subtraction.',
            'Take the photon energy: E(300 nm) = 1239.842/300 = 4.133 eV.',
            'Now, subtract the toll: K_max = 4.133 − 2.28 = 1.853 eV.',
            'Hence the fastest photoelectrons out of 300-nm-lit sodium carry 1.853 eV of kinetic energy — the middle rung of the sodium ladder.',
          ],
          answer: 'K_max = 1.853 eV',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Build the K_max ladder for sodium (φ = 2.28 eV) at 200 nm and at 400 nm, and state the ratio of the two kinetic energies. Why is the ratio not simply the wavelength ratio?',
          solution: [
            'Sol. Split: two photon energies, one shared toll.',
            'Take 200 nm: E = 1239.842/200 = 6.199 eV, so K_max = 6.199 − 2.28 = 3.919 eV.',
            'Take 400 nm: E = 1239.842/400 = 3.100 eV, so K_max = 3.100 − 2.28 = 0.820 eV.',
            'Check the ratio: 3.919/0.820 = 4.78 — NOT the wavelength ratio 2, because the fixed 2.28 eV toll is subtracted first: at 400 nm the toll eats nearly three quarters of the photon.',
            'Hence the ladder reads 3.919 eV and 0.820 eV with ratio 4.78 — the toll is constant, so the surplus compresses faster than the photon weakens.',
          ],
          figures: [{ svg: mod2AFig5(), caption: 'The K_max ledger on sodium: the same 2.28 eV toll carved from a 6.199 eV photon leaves 3.919 eV; carved from a 3.100 eV photon it leaves only 0.820 eV.' }],
          answer: 'K_max = 3.919 eV (200 nm) and 0.820 eV (400 nm), ratio 4.78 — the fixed toll compresses the surplus',
        },
        {
          q: 'Find the threshold wavelength and threshold frequency of caesium (φ = 1.90 eV), and quote sodium’s threshold (φ = 2.28 eV) for comparison.',
          solution: [
            'Sol. Split: thresholds come from setting the surplus to zero.',
            'Take caesium: λ₀ = hc/φ = 1239.842/1.90 = 652.5 nm; f₀ = c/λ₀ = 299792458/(652.5×10⁻⁹) = 4.594×10¹⁴ Hz.',
            'Now, sodium: λ₀ = 1239.842/2.28 = 543.8 nm, giving f₀ = 5.513×10¹⁴ Hz.',
            'Check the ordering: the SMALLER toll (caesium) works with the LONGER wavelength — 652.5 nm against 543.8 nm, as the inverse law demands.',
            'Hence caesium stays responsive deep into the red while sodium closes shop at 543.8 nm.',
          ],
          answer: 'λ₀(Cs) = 652.5 nm (f₀ = 4.594×10¹⁴ Hz); λ₀(Na) = 543.8 nm (f₀ = 5.513×10¹⁴ Hz)',
        },
        {
          q: 'A 2.00 mW laser at 500 nm runs for one minute. Compute the photons per second it emits and the total number delivered in that minute.',
          solution: [
            'Sol. Split: rate first, then the total.',
            'Take the rate: N/s = Pλ/(hc) = (2.00×10⁻³ × 500×10⁻⁹)/(1.9864458571×10⁻²⁵) = 5.034×10¹⁵ photons per second — exactly double the 1.00 mW census of 2.517×10¹⁵, since the count is proportional to power at fixed wavelength.',
            'Now, the minute: 5.034×10¹⁵ × 60 = 3.020×10¹⁷ photons delivered in 60 s.',
            'Hence 5.034×10¹⁵ photons per second and 3.020×10¹⁷ photons in the minute — a 302-quadrillion-strong delivery.',
          ],
          figures: [{ svg: mod2AFig6(), caption: 'The count-conversion flow for the 500-nm beam: power divided by the energy of one photon (2.480 eV = 3.973×10⁻¹⁹ J) gives the emission rate.' }],
          answer: '5.034×10¹⁵ photons per second; 3.020×10¹⁷ photons in one minute',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A 1.00 mW beam at 700 nm illuminates a photocell. Compute the photons per second it delivers, compare with the 500-nm count at the same power, and explain why the redder beam is photon-richer.',
          solution: [
            'Sol. Split: two census rates from one formula.',
            'Take the 700-nm rate: N/s = Pλ/(hc) = (1.00×10⁻³ × 700×10⁻⁹)/(1.9864458571×10⁻²⁵) = 3.524×10¹⁵ photons per second.',
            'Take the 500-nm rate for the same power: 2.517×10¹⁵ per second.',
            'Check the ratio: 3.524/2.517 = 1.40 = 700/500 — the count grows in exact proportion to the wavelength.',
            'Hence the red beam is photon-richer (3.524×10¹⁵ against 2.517×10¹⁵ per second) because each of its photons is WEAKER — 1.771 eV against 2.480 eV — so more of them fit inside the same watt.',
          ],
          answer: '3.524×10¹⁵ photons per second at 700 nm against 2.517×10¹⁵ at 500 nm — richer by exactly the wavelength ratio 1.40',
        },
        {
          q: 'Model a 60 W bulb as emitting ALL its power as 600-nm photons. Compute its photon emission rate and compare with the 1.00 mW 500-nm laser census.',
          solution: [
            'Sol. Split: one photon energy, one division, one comparison.',
            'Take the photon energy: E(600 nm) = 1239.842/600 = 2.066 eV = 2.066 × 1.602176634×10⁻¹⁹ = 3.310×10⁻¹⁹ J.',
            'Now, divide the power: N/s = 60/3.310×10⁻¹⁹ = 1.812×10²⁰ photons per second.',
            'Check against the laser: the bulb carries 6.0×10⁴ times the power and, at slightly longer wavelength, 1.812×10²⁰/2.517×10¹⁵ ≈ 7.2×10⁴ times the photons — the extra 1.2× factor is the 600/500 wavelength bonus.',
            'Hence 1.812×10²⁰ photons per second — an ordinary lamp sheds a hundred and eighty billion billion quanta every second.',
          ],
          answer: '1.812×10²⁰ photons per second — about 7.2×10⁴ times the 1.00 mW 500-nm census',
        },
        {
          q: 'Light of 650 nm falls on four surfaces: caesium (φ = 1.90 eV), sodium (2.28 eV), potassium (2.29 eV) and zinc (4.30 eV). Decide for each whether photoemission occurs, and compute the leftover kinetic energy where it does.',
          solution: [
            'Sol. Split: one photon energy, four verdicts.',
            'Take the photon energy: E(650 nm) = 1239.842/650 = 1.907 eV.',
            'Now, the comparisons: caesium 1.90 < 1.907 — passes, with K_max = 1.907 − 1.90 = 0.007 eV; sodium 2.28 > 1.907 — fails; potassium 2.29 > 1.907 — fails; zinc 4.30 > 1.907 — fails by more than a factor of two.',
            'Check the margin: the caesium surplus of 0.007 eV is almost nothing — the photon clears the toll by less than one percent of itself, which is what a threshold crossing looks like numerically.',
            'Hence only caesium ejects, and barely; the other three surfaces stay silent under the same beam.',
          ],
          figures: [{ svg: mod2AFig7(), caption: 'The 650-nm verdict strip: the photon’s 1.907 eV clears only caesium’s 1.90 eV toll; sodium, potassium and zinc refuse it.' }],
          answer: 'only caesium ejects (K_max = 0.007 eV); sodium, potassium and zinc cannot pay the 650-nm toll',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Derive the photon-count formula N/s = Pλ/(hc) from the definition of power, then apply it to a 1.00 mW 300-nm ultraviolet beam and show that its count is exactly half the 600-nm count at the same power.',
          solution: [
            'Sol. Split: the derivation is one substitution chain.',
            'Take the definition of power: a beam delivering N photons per second, each worth hν = hc/λ, delivers P = (N/s)·(hc/λ) of energy per second.',
            'Now, solve for the rate: N/s = P·λ/(hc) — power times wavelength over the fixed product hc.',
            'Apply to the ultraviolet beam: N/s = (1.00×10⁻³ × 300×10⁻⁹)/(1.9864458571×10⁻²⁵) = 1.510×10¹⁵ photons per second.',
            'Check the halving: the 600-nm count at 1.00 mW is 3.020×10¹⁵ per second, and 1.510×10¹⁵ is exactly half of it — since N ∝ λ at fixed power, halving the wavelength halves the count because each photon doubles its energy.',
            'Hence 1.510×10¹⁵ photons per second, exactly half the 600-nm census — the formula and the hyperbola agree.',
          ],
          answer: 'N/s = Pλ/(hc); 1.510×10¹⁵ photons per second at 1.00 mW and 300 nm — half the 600-nm count, since N ∝ λ at fixed P',
        },
        {
          q: 'Working entirely in the SI register, compute the kinetic energy in joules of the fastest electron ejected from sodium (φ = 2.28 eV) by 200-nm light: photon energy hc/λ first, then the subtraction in eV, then the conversion with e.',
          solution: [
            'Sol. Split: two SI evaluations and one conversion.',
            'Take the photon energy: E = hc/λ = (6.62607015×10⁻³⁴ × 299792458)/(200×10⁻⁹) = 9.932×10⁻¹⁹ J, which converts to 9.932×10⁻¹⁹/1.602176634×10⁻¹⁹ = 6.199 eV — the 200-nm rung.',
            'Now, subtract the toll: K_max = 6.199 − 2.28 = 3.919 eV.',
            'Convert back to joules: K_max = 3.919 × 1.602176634×10⁻¹⁹ = 6.279×10⁻¹⁹ J.',
            'Check: 9.932×10⁻¹⁹ − 2.28×1.602176634×10⁻¹⁹ = 9.932×10⁻¹⁹ − 3.653×10⁻¹⁹ = 6.279×10⁻¹⁹ J — the subtraction works in joules too, as it must.',
            'Hence the fastest sodium photoelectrons under 200-nm light carry 6.279×10⁻¹⁹ J — both registers tell one story.',
          ],
          answer: 'K_max = 3.919 eV = 6.279×10⁻¹⁹ J',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A 1.00 mW 500-nm beam falls on an ideal photocell in which every photon ejects one electron. Compute the largest photocurrent the one-in-one-out law allows, and explain what sets this ceiling and why no optical arrangement can beat it.',
          solution: [
            'Sol. Split: the ceiling is one electron per photon, times the electron charge.',
            'Take the census: the beam carries 2.517×10¹⁵ photons per second (the pinned 1.00 mW 500-nm count).',
            'Now, the one-in-one-out law caps the electron rate at the same number: 2.517×10¹⁵ electrons per second at absolute best.',
            'Convert to current: I = N·e = 2.517×10¹⁵ × 1.602176634×10⁻¹⁹ C/s = 4.033×10⁻⁴ A ≈ 0.403 mA.',
            'Hence I_max ≈ 0.403 mA: brightness alone sets the ceiling (traffic × charge per carrier), and no lens, mirror or concentrator can raise it, because there is only ONE electron available per photon no matter how the light is gathered.',
          ],
          answer: 'I_max = 4.033×10⁻⁴ A ≈ 0.403 mA — one electron per photon at 2.517×10¹⁵ photons per second',
        },
        {
          q: 'Reconcile two census facts: at fixed 1.00 mW power the 700-nm beam emits MORE photons per second than the 500-nm beam, yet a sodium photocell emits a current under the 500-nm beam and none under the 700-nm beam.',
          solution: [
            'Sol. Split: the count is a traffic rate; ejection is a per-photon income test.',
            'Take the counts: 3.524×10¹⁵ per second at 700 nm against 2.517×10¹⁵ at 500 nm — the red beam is richer in photons by the ratio 1.40.',
            'Now, the per-photon verdicts: E(500 nm) = 2.480 eV > φ(Na) = 2.28 eV, so each 500-nm photon can pay the toll and leave 0.200 eV of surplus; E(700 nm) = 1.771 eV < 2.28 eV, so every one of the 3.524×10¹⁵ red photons per second fails the income test individually.',
            'Check the logic: no accumulation exists in the ledger — a below-toll photon cannot bank partial energy toward a later escape, so the red flood ejects nothing however long it shines.',
            'Hence brightness cannot substitute for colour: intensity decides how many electrons leave WHEN emission happens; frequency decides WHETHER it happens at all.',
          ],
          answer: 'the 700-nm beam is photon-richer (3.524×10¹⁵ vs 2.517×10¹⁵ per second) but each of its photons carries 1.771 eV < φ(Na) = 2.28 eV, so no single photon can eject — frequency, not intensity, decides ejection',
        },
      ] },
    ] },
  ],
}

