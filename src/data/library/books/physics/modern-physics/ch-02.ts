import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 2 "Photons and the Photoelectric Effect"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 27, 2026-12-17 - the ALL-SUBJECTS
 * rotation slot 9's physics visit. The four-seat swarm delivered A/C/D whole;
 * seat B died empty twice on the gateway wall and was ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder and the run-2 precedent. Every number pinned by
 * pin_check_mod2.py 101/101 pre-prose: the photon ladder hc = 1239.842 eV*nm,
 * the work-function register (Cs 1.90 / Na 2.28 / K 2.29 / Ag 4.26 / Zn 4.30 /
 * Cu 4.70 / Pt 6.35 eV, web-verified with the honest spread notes), the
 * stopping-potential registers, the photon-count and momentum censuses, the
 * time-lag arithmetic (3.23 h vs < 1 ns), lambda_C = 2.4263102389e-12 m.
 * Lessons: 2.1 'Einstein's Equation' (mod-einsteins-equation, 7,283w,
 * key [0,4,2,3,0]); 2.2 'Stopping Potential' (mod-stopping-potential,
 * 6,005w, key [1,2,4,0,4]); 2.3 'Work Functions' (mod-work-functions,
 * 7,220w, key [2,3,4,2,1]); 2.4 'Photons Have Momentum'
 * (mod-photons-have-momentum, 7,745w, key [3,4,2,2,0]) — 28,253 words.
 * The planned-pool folds ride inside: 'Photon Counts Emitted by a Source
 * per Second' (hosted 2.1), 'Dual Behaviour of Matter' + 'Compton Named'
 * (hosted 2.4). STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz
 * item and exercise is OUR OWN; the Beiser/Krane ground is absorbed, not
 * copied (provenance: codata-2018, einstein-1905, millikan-1916,
 * jee-main-2026-syllabus, ap-physics-2-ced, ipho-syllabus).
 */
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

/* ==================================================================
/* ==================================================================
 * seat B — lesson 2.2 'Stopping Potential' (part-mod2B.ts)
 * Modern Physics ch.2 — the EXAM-GAP LANE RUN 27 swarm, task 2-B.
 * The seat died empty twice on the gateway wall; ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder and the run-2 precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/mod-ch02-wip/pin_check_mod2.py (101/101 GREEN pre-prose).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN; the Beiser ch.2 + Millikan 1916 ground is
 * absorbed, not copied (provenance: einstein-1905, millikan-1916,
 * jee-main-2026-syllabus).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + helpers (the RUN 27 vivid warm set — no blue/indigo) */
/* ------------------------------------------------------------------ */
const c2B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
}
const f2B = 'ui-sans-serif, system-ui, sans-serif'
const r2B = (v: number): number => Math.round(v * 100) / 100

const mod2BTxt = (
  x: number, y: number, s: string, size = 12, fill = c2B.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text x="${x}" y="${y}" font-family="${f2B}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const mod2BTxtH = (
  x: number, y: number, s: string, size = 12, fill = c2B.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f2B}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const mod2BLine = (
  x1: number, y1: number, x2: number, y2: number, stroke = c2B.tealInk, sw = 1.6, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`

const mod2BRect = (
  x: number, y: number, w: number, h: number, fill: string, stroke = 'none', sw = 0, rad = 0,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rad ? ` rx="${rad}"` : ''}/>`

const mod2BCirc = (cx: number, cy: number, r: number, fill: string, stroke: string, sw = 1.6): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod2BSvg = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

const mod2BArrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.8): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const L = 7
  const ax = x2 - L * Math.cos(ang)
  const ay = y2 - L * Math.sin(ang)
  const p1 = `${x2},${y2}`
  const p2 = `${ax + L * 0.5 * Math.sin(ang)},${ay - L * 0.5 * Math.cos(ang)}`
  const p3 = `${ax - L * 0.5 * Math.sin(ang)},${ay + L * 0.5 * Math.cos(ang)}`
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/><polygon points="${p1} ${p2} ${p3}" fill="${stroke}"/>`
}

/* ------------------------------------------------------------------ */
/* body figure 1 — the photocell circuit                               */
/* ------------------------------------------------------------------ */
const mod2BFig1 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 720, 420, c2B.white))
  // evacuated bulb envelope
  p.push(`<ellipse cx="250" cy="200" rx="150" ry="130" fill="#fffdf5" stroke="${c2B.tealInk}" stroke-width="2"/>`)
  // emitter plate (cathode, left)
  p.push(mod2BRect(170, 110, 14, 180, c2B.orange))
  p.push(mod2BTxtH(150, 92, 'EMITTER (the photocathode)', 12, c2B.orange, 'start', 'bold'))
  p.push(mod2BTxtH(148, 320, 'metal under study', 11, c2B.mid, 'start', 'normal', 'italic'))
  // collector ring (anode, right)
  p.push(`<path d="M 330 100 L 330 300 M 352 100 L 352 300 M 330 100 L 352 100 M 330 300 L 352 300" stroke="${c2B.teal}" stroke-width="3" fill="none"/>`)
  p.push(mod2BTxt(368, 92, 'COLLECTOR', 12, c2B.teal, 'start', 'bold'))
  p.push(mod2BTxt(366, 320, 'catches the photoelectrons', 11, c2B.mid, 'start', 'normal', 'italic'))
  // light in
  p.push(mod2BLine(30, 150, 60, 150, c2B.amber, 2, ''))
  p.push(mod2BLine(30, 170, 60, 170, c2B.amber, 2, ''))
  p.push(mod2BLine(30, 190, 60, 190, c2B.amber, 2, ''))
  p.push(mod2BArrow(60, 170, 150, 170, c2B.amber))
  p.push(mod2BTxtH(24, 132, 'light of frequency f', 12, c2B.amber, 'start', 'bold'))
  // electrons crossing
  p.push(mod2BCirc(250, 160, 5, c2B.orange, c2B.orange, 1))
  p.push(mod2BTxt(244, 148, 'e⁻', 11, c2B.orange))
  p.push(mod2BCirc(270, 220, 5, c2B.orange, c2B.orange, 1))
  p.push(mod2BTxt(264, 244, 'e⁻', 11, c2B.orange))
  p.push(mod2BCirc(255, 265, 5, c2B.orange, c2B.orange, 1))
  p.push(mod2BTxt(240, 285, 'e⁻', 11, c2B.orange))
  // external circuit: emitter -> meter -> battery -> collector
  p.push(mod2BLine(177, 200, 177, 370, c2B.tealInk))
  p.push(mod2BLine(177, 370, 300, 370, c2B.tealInk))
  // microammeter circle on the top wire
  p.push(mod2BCirc(240, 370, 22, c2B.white, c2B.tealInk, 2))
  p.push(mod2BTxt(196, 372, 'mA', 12, c2B.tealInk, 'middle', 'bold'))
  p.push(mod2BLine(262, 370, 341, 370, c2B.tealInk))
  p.push(mod2BLine(341, 370, 341, 300, c2B.tealInk))
  // variable battery (reverse bias) under the bulb
  p.push(mod2BLine(230, 370, 230, 402, c2B.tealInk))
  p.push(mod2BLine(214, 402, 226, 402, c2B.tealInk, 3))
  p.push(mod2BLine(234, 412, 246, 412, c2B.tealInk, 3))
  p.push(mod2BLine(214, 412, 226, 412, c2B.tealInk, 1.6))
  p.push(mod2BLine(234, 402, 246, 402, c2B.tealInk, 1.6))
  p.push(mod2BLine(246, 402, 246, 370, c2B.tealInk))
  p.push(mod2BLine(246, 370, 262, 370, c2B.tealInk))
  p.push(mod2BTxt(258, 414, 'variable reverse battery', 11.5, c2B.amber, 'start', 'bold'))
  p.push(mod2BTxt(24, 386, 'the photocurrent reads zero exactly', 10.5, c2B.mid, 'start'))
  p.push(mod2BTxt(24, 400, 'when the reverse potential', 10.5, c2B.mid, 'start'))
  p.push(mod2BTxt(24, 414, 'equals the stopping potential V', 10.5, c2B.mid, 'start'))
  return mod2BSvg(720, 440, 'The photocell circuit: light strikes the emitter, photoelectrons cross to the collector, and a variable reverse battery opposes them; the microammeter reads zero at the stopping potential.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the V_s–f parallel lines (Na and Cs)                */
/* ------------------------------------------------------------------ */
const mod2BFig2 = (): string => {
  const p: string[] = []
  const x0 = 90, y0 = 330, x1 = 660, ytop = 60
  const fx = (f: number): number => x0 + ((f - 3.5) / (8.5 - 3.5)) * (x1 - x0)   // f in 1e14 Hz
  const vy = (v: number): number => y0 - ((v + 2.8) / (4.2 + 2.8)) * (y0 - ytop) // v from -2.8..4.2
  p.push(mod2BRect(0, 0, 720, 430, c2B.white))
  // axes
  p.push(mod2BArrow(x0, y0, x1 + 18, y0, c2B.tealInk, 2))
  p.push(mod2BArrow(x0, y0, x0, ytop - 12, c2B.tealInk, 2))
  p.push(mod2BTxt(x1 + 12, y0 + 22, 'f  (×10¹⁴ Hz)', 12.5, c2B.tealInk, 'end', 'bold'))
  p.push(mod2BTxt(x0 - 14, ytop - 4, 'V', 12.5, c2B.tealInk, 'end', 'bold'))
  p.push(mod2BTxt(x0 - 14, ytop - 20, 's', 12.5, c2B.tealInk, 'end', 'bold'))
  // zero line
  p.push(mod2BLine(x0, vy(0), x1, vy(0), c2B.mid, 1, '4 4'))
  p.push(mod2BTxt(x0 - 10, vy(0) + 4, '0', 11, c2B.mid, 'end'))
  // the two parallel lines: V_s = (h/e) f − φ/e
  // Na: f0 5.5130e14, slope 4.1357 per 1e14 -> V = 4.1357*(f/1e14-5.5130)
  const naV = (f: number): number => 4.135667697 * (f - 5.5130)
  const csV = (f: number): number => 4.135667697 * (f - 4.5942)
  p.push(mod2BLine(fx(5.6), vy(naV(5.6)), fx(6.52), vy(naV(6.52)), c2B.orange, 2.4))
  p.push(mod2BLine(fx(4.7), vy(csV(4.7)), fx(5.6), vy(csV(5.6)), c2B.teal, 2.4))
  // threshold markers
  p.push(mod2BCirc(fx(5.5130), vy(0), 4.5, c2B.white, c2B.orange, 2))
  p.push(mod2BTxt(fx(5.5130), y0 + 26, '5.513', 11, c2B.orange, 'middle', 'bold'))
  p.push(mod2BTxt(fx(5.5130), y0 + 40, 'f₀ Na', 11, c2B.orange, 'middle'))
  p.push(mod2BCirc(fx(4.5942), vy(0), 4.5, c2B.white, c2B.teal, 2))
  p.push(mod2BTxt(fx(4.5942), y0 + 26, '4.594', 11, c2B.teal, 'middle', 'bold'))
  p.push(mod2BTxt(fx(4.5942), y0 + 40, 'f₀ Cs', 11, c2B.teal, 'middle'))
  // intercept markers on the V axis
  p.push(mod2BCirc(x0, vy(-2.280), 4.5, c2B.white, c2B.orange, 2))
  p.push(mod2BTxt(x0 + 12, vy(-2.280) + 4, '−2.280 = −φ/e Na', 11, c2B.orange, 'start'))
  p.push(mod2BCirc(x0, vy(-1.900), 4.5, c2B.white, c2B.teal, 2))
  p.push(mod2BTxt(x0 + 12, vy(-1.900) + 34, '−1.900 = −φ/e Cs', 11, c2B.teal, 'start'))
  // slope bracket between the Na line at two f's
  const bx1 = fx(6.0), by1 = vy(naV(6.0)), bx2 = fx(6.45), by2 = vy(naV(6.45))
  p.push(mod2BLine(bx1, by1 + 26, bx2, by2 + 26, c2B.amber, 1.4, ''))
  p.push(mod2BLine(bx1, by1 + 20, bx1, by1 + 32, c2B.amber, 1.4, ''))
  p.push(mod2BLine(bx2, by2 + 20, bx2, by2 + 32, c2B.amber, 1.4, ''))
  p.push(mod2BTxt(185, 260, 'slope = h/e = 4.136×10⁻¹⁵ V·s', 11.5, c2B.amber, 'middle', 'bold'))
  p.push(mod2BTxtH(fx(6.1), vy(naV(6.1)) - 12, 'sodium', 12, c2B.orange, 'start', 'bold'))
  p.push(mod2BTxtH(fx(5.1), vy(csV(5.1)) + 24, 'cesium', 12, c2B.teal, 'start', 'bold'))
  // working-point ticks: the 400 nm and 500 nm photons
  p.push(mod2BLine(fx(7.4948), y0, fx(7.4948), vy(0) - 6, c2B.mid, 1, '3 3'))
  p.push(mod2BTxt(fx(7.4948), y0 + 14, '7.495', 10.5, c2B.mid, 'middle'))
  p.push(mod2BLine(fx(5.9958), y0, fx(5.9958), vy(0) - 6, c2B.mid, 1, '3 3'))
  p.push(mod2BTxt(fx(5.9958), y0 + 14, '5.996', 10.5, c2B.mid, 'middle'))
  p.push(mod2BTxt(x0, y0 + 56, 'the two lines are PARALLEL — one slope (h/e) for every metal; only the intercept −φ/e moves', 11.5, c2B.mid, 'start', 'normal', 'italic'))
  return mod2BSvg(720, 430, 'Stopping potential versus frequency for sodium and cesium: two parallel lines of slope h/e with different intercepts and different threshold frequencies.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the I–V families at three intensities               */
/* ------------------------------------------------------------------ */
const mod2BFig3 = (): string => {
  const p: string[] = []
  const x0 = 110, y0 = 320, x1 = 640, ytop = 70
  const vx = (v: number): number => x0 + ((v + 1.4) / (1.8 + 1.4)) * (x1 - x0) // v in -1.4..1.8
  const iy = (i: number): number => y0 - (i / 2.2) * (y0 - ytop)              // i in 0..2.2 (arb.)
  p.push(mod2BRect(0, 0, 720, 400, c2B.white))
  p.push(mod2BArrow(x0, y0, x1 + 16, y0, c2B.tealInk, 2))
  p.push(mod2BArrow(x0, y0, x0, ytop - 12, c2B.tealInk, 2))
  p.push(mod2BTxt(x1 + 10, y0 + 22, 'V (volts)', 12.5, c2B.tealInk, 'end', 'bold'))
  p.push(mod2BTxt(x0 - 14, ytop - 4, 'I', 12.5, c2B.tealInk, 'end', 'bold'))
  // forward region is positive V to the right; stopping point at V_s = -0.820
  // three intensity families (same f = Na 400 nm): saturation 0.5, 1.0, 2.0 (arb units)
  const fam = (sat: number, color: string, dash: string): void => {
    // flat saturation to the right of V=0, knee rising from the stopping point
    p.push(mod2BLine(vx(0), iy(sat), x1 - 30, iy(sat), color, 2.2, dash))
    p.push(mod2BLine(vx(-0.82), iy(0), vx(-0.28), iy(sat * 0.92), color, 2.2, dash))
    p.push(mod2BLine(vx(-0.28), iy(sat * 0.92), vx(0), iy(sat), color, 2.2, dash))
  }
  fam(0.6, c2B.mid, '4 3')
  fam(1.1, c2B.teal, '')
  fam(2.0, c2B.orange, '')
  p.push(mod2BTxt(x1 - 28, iy(2.0) - 10, '2.0× intensity', 11.5, c2B.orange, 'end', 'bold'))
  p.push(mod2BTxt(x1 - 28, iy(1.1) - 10, '1.0× intensity', 11.5, c2B.teal, 'end', 'bold'))
  p.push(mod2BTxt(x1 - 28, iy(0.6) - 10, '0.5× intensity', 11.5, c2B.mid, 'end', 'bold'))
  // the stopping-potential rail: all three families die at the SAME V
  p.push(mod2BLine(vx(-0.82), y0, vx(-0.82), iy(2.0) - 14, c2B.red, 1.8, '5 3'))
  p.push(mod2BCirc(vx(-0.82), iy(0), 4.5, c2B.white, c2B.red, 2))
  p.push(mod2BTxt(vx(-0.82) - 8, y0 + 22, '−0.820', 11, c2B.red, 'middle', 'bold'))
  p.push(mod2BTxt(vx(-0.82) - 8, y0 + 38, 'V_s (Na, 400 nm)', 11, c2B.red, 'middle'))
  p.push(mod2BTxt(x0 + 4, y0 + 56, 'brightness buys CURRENT, never the stopping point — all three curves hit zero at the same −0.820 V', 11.5, c2B.mid, 'start', 'normal', 'italic'))
  return mod2BSvg(720, 400, 'Photocurrent versus applied potential at three lamp intensities and one frequency: the saturation current scales with intensity while the stopping potential stays fixed.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — thresholds and the dead zones on the f axis         */
/* ------------------------------------------------------------------ */
const mod2BFig4 = (): string => {
  const p: string[] = []
  const x0 = 70, y = 250, x1 = 660
  const fx = (f: number): number => x0 + ((f - 2.5) / (9.0 - 2.5)) * (x1 - x0) // f in 1e14 Hz
  p.push(mod2BRect(0, 0, 720, 384, c2B.white))
  // dead-zone bands (below each f0)
  p.push(mod2BRect(x0, y - 44, fx(4.5942) - x0, 44, c2B.panel))
  p.push(mod2BRect(x0, y, fx(5.5130) - x0, 44, c2B.panel2))
  p.push(mod2BLine(x0, y, x1, y, c2B.tealInk, 2))
  p.push(mod2BArrow(x0, y, x1 + 14, y, c2B.tealInk, 2))
  // thresholds
  p.push(mod2BLine(fx(4.5942), y - 52, fx(4.5942), y + 52, c2B.teal, 2))
  p.push(mod2BTxt(fx(4.5942), y + 76, 'Cs threshold', 11.5, c2B.teal, 'middle', 'bold'))
  p.push(mod2BTxt(fx(4.5942), y + 92, '4.594×10¹⁴ Hz', 11, c2B.teal, 'middle'))
  p.push(mod2BLine(fx(5.5130), y - 60, fx(5.5130), y + 60, c2B.orange, 2))
  p.push(mod2BTxt(fx(5.5130), y - 72, 'Na threshold', 11.5, c2B.orange, 'middle', 'bold'))
  p.push(mod2BTxt(fx(5.5130), y - 88, '5.513×10¹⁴ Hz', 11, c2B.orange, 'middle'))
  // the two photon markers
  p.push(mod2BCirc(fx(5.0), y + 22, 5, c2B.white, c2B.red, 2))
  p.push(mod2BTxtH(fx(5.0) + 10, y + 27, '600 nm photon — dead for Na (E 2.066 < φ 2.28)', 11, c2B.red, 'start', 'bold'))
  p.push(mod2BCirc(fx(7.4948), y - 26, 5, c2B.white, c2B.teal, 2))
  p.push(mod2BTxt(fx(7.4948) - 10, y - 30, '400 nm photon — ejects from BOTH', 11, c2B.teal, 'end', 'bold'))
  // band labels
  p.push(mod2BTxt(x0 + 8, y - 12, 'no ejection for Cs (any brightness)', 10.5, c2B.mid, 'start'))
  p.push(mod2BTxt(x0 + 8, y + 32, 'no ejection for Na', 10.5, c2B.mid, 'start'))
  p.push(mod2BTxt(x0, y + 128, 'below its threshold a metal stays silent at every intensity — the photon census, not the brightness, decides', 11.5, c2B.mid, 'start', 'normal', 'italic'))
  return mod2BSvg(720, 384, 'Threshold frequencies of sodium and cesium on the frequency axis with the no-ejection dead zones and the 600 nm and 400 nm photon markers.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */
const mod2BSol1 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 640, 190, c2B.white))
  p.push(mod2BRect(16, 16, 608, 40, c2B.panel, c2B.sep, 1.2, 8))
  p.push(mod2BTxt(320, 42, 'THE INTERCEPT IDENTITY ON THE SODIUM LINE AT 400 nm', 12, c2B.tealInk, 'middle', 'bold'))
  const row = (y: number, label: string, value: string, color: string): void => {
    p.push(mod2BTxt(30, y, label, 12.5, color, 'start', 'bold'))
    p.push(mod2BTxt(610, y, value, 12.5, color, 'end'))
  }
  row(84, '(h/e)·f  at 400 nm', '3.0996 V', c2B.tealInk)
  row(110, 'V_s measured at 400 nm', '0.8196 V', c2B.orange)
  p.push(mod2BLine(28, 122, 612, 122, c2B.sep, 1.4))
  row(146, 'difference = φ', '2.2800 eV = φ(Na) ✓', c2B.teal)
  p.push(mod2BTxt(320, 176, '(h/e)·f − V_s = φ — the y-intercept hands over the work function with no new apparatus', 11.5, c2B.mid, 'middle', 'normal', 'italic'))
  return mod2BSvg(640, 190, 'The intercept identity: the photon energy term minus the stopping potential recovers the sodium work function.', p.join(''))
}

const mod2BSol2 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 640, 190, c2B.white))
  p.push(mod2BRect(16, 16, 288, 120, c2B.panel, c2B.sep, 1.2, 8))
  p.push(mod2BRect(336, 16, 288, 120, c2B.panel2, c2B.sep, 1.2, 8))
  p.push(mod2BTxt(160, 40, 'WHAT DOUBLING BUYS', 11.5, c2B.tealInk, 'middle', 'bold'))
  p.push(mod2BTxt(160, 66, 'saturation current ×2', 12.5, c2B.teal, 'middle'))
  p.push(mod2BTxt(160, 88, 'photon arrival rate ×2', 12, c2B.tealInk, 'middle'))
  p.push(mod2BTxt(160, 112, 'more electrons per second', 11, c2B.mid, 'middle'))
  p.push(mod2BTxt(480, 40, 'WHAT DOUBLING LEAVES', 11.5, c2B.tealInk, 'middle', 'bold'))
  p.push(mod2BTxt(480, 66, 'V_s = 0.820 V, unmoved', 12.5, c2B.orange, 'middle'))
  p.push(mod2BTxt(480, 88, 'K_max = hν − φ, unchanged', 12, c2B.tealInk, 'middle'))
  p.push(mod2BTxt(480, 112, 'one photon, one electron', 11, c2B.mid, 'middle'))
  p.push(mod2BTxt(320, 166, 'brightness feeds the census of electrons, not the energy of each one', 11.5, c2B.mid, 'middle', 'normal', 'italic'))
  return mod2BSvg(640, 190, 'Doubling the intensity doubles the photocurrent but leaves the stopping potential unchanged.', p.join(''))
}

const mod2BSol3 = (): string => {
  const p: string[] = []
  p.push(mod2BRect(0, 0, 640, 190, c2B.white))
  p.push(mod2BRect(16, 16, 608, 40, c2B.panel, c2B.sep, 1.2, 8))
  p.push(mod2BTxt(320, 42, 'HOW A GRAPH WEIGHS PLANCK\u2019S CONSTANT', 12, c2B.tealInk, 'middle', 'bold'))
  const row = (y: number, label: string, value: string, color: string): void => {
    p.push(mod2BTxt(30, y, label, 12.5, color, 'start', 'bold'))
    p.push(mod2BTxt(610, y, value, 12.5, color, 'end'))
  }
  row(84, 'slope of the V_s–f line', '4.1357×10⁻¹⁵ V·s', c2B.orange)
  row(110, 'multiply the slope by e', '× 1.602176634×10⁻¹⁹ C', c2B.tealInk)
  p.push(mod2BLine(28, 122, 612, 122, c2B.sep, 1.4))
  row(146, 'h = slope × e', '6.626×10⁻³⁴ J·s ✓', c2B.teal)
  p.push(mod2BTxt(320, 176, 'Millikan\u2019s 1916 register: the slope alone is Planck\u2019s constant in volts per hertz', 11.5, c2B.mid, 'middle', 'normal', 'italic'))
  return mod2BSvg(640, 190, 'The slope of the stopping-potential line multiplied by the electron charge yields Planck\u2019s constant.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonMod2B: Lesson = {
  id: 'mod-stopping-potential',
  number: '2.2',
  title: 'Stopping Potential',
  concepts: [
    'stopping potential', 'photocell', 'reverse bias', 'threshold frequency',
    'saturation current', 'h over e slope', 'intensity independence', 'Millikan 1916',
  ],
  objectives: [
    'describe the photocell circuit and explain what the stopping potential measures',
    'derive V_s = (h/e)f − φ/e from Einstein\u2019s equation and read both its slope and its intercept',
    'explain how a stopping-potential graph weighs Planck\u2019s constant and why every metal\u2019s line shares the same slope',
    'state and justify the intensity-independence law: brightness moves the photocurrent, never the stopping point',
    'compute stopping potentials at any wavelength from the pinned register and locate a metal\u2019s dead zone',
  ],
  prerequisites: ['mod-einsteins-equation', 'mod-plancks-postulate'],
  sources: ['codata-2018', 'millikan-1916', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Circuit That Weighs an Electron' },
    { kind: 'para', text: 'Lesson 2.1 handed us the accounting rule: a photon of frequency f delivers exactly h·f of energy, and an escaping electron pays the single toll φ, so the fastest electrons leave with K_max = h·f − φ. That rule is arithmetic on paper until an instrument turns it into a voltage you can read off a dial. The instrument is the photocell, and the reading is the stopping potential — the single most exam-productive bridge in all of modern physics, because one clean measurement on one clean graph yields Planck\u2019s constant itself. This lesson builds the bridge: the circuit, the line law it enforces, the graph that weighs h, and the intensity law the graph refuses to break.' },
    { kind: 'para', text: 'The cell works like this. Inside an evacuated bulb sit two electrodes: the emitter, a plate of the metal under study, and the collector, a ring or plate facing it. Light of a chosen frequency f falls on the emitter; if f clears the threshold, photoelectrons leave the surface with a spread of kinetic energies from zero up to K_max. The external circuit connects emitter to collector through a microammeter and a variable battery — wired so that the collector sits at a NEGATIVE potential relative to the emitter. That is the reverse bias: the electric field between the electrodes now pushes the electrons backwards, draining their kinetic energy during the crossing.' },
    { kind: 'para', text: 'Now turn the dial. As the reverse potential grows, the slower electrons fail first — they arrive with energy to spare but not enough, and the field returns them home. The microammeter\u2019s reading falls as the potential climbs, and at one precise value it hits zero: even the FASTEST electrons, the ones that escaped with the full K_max, cannot make the crossing. That dial reading is the stopping potential V_s. The name is exact — it is the potential difference that exactly stops the fastest electron, converting every electronvolt of its kinetic energy into every volt of electrostatic climb: K_max = e·V_s. One equation, two energies, no calibration constants in between.' },
    { kind: 'para', text: 'Two pieces of laboratory honesty make the reading trustworthy. The first is the vacuum: the bulb is evacuated precisely so that the electrons fly freely — a single collision with an air molecule would randomise their energies and blur the sharp ceiling on which the whole measurement rests. The second is the surface: a work function is a property of the FIRST few atomic layers, so any oxide film or adsorbed gas quietly rewrites φ. This is why careful photocell work deposits fresh metal inside the vacuum — Millikan\u2019s rotating knife-wheel shavings were not theatre but the difference between a line and a smudge. Every number this chapter quotes belongs to a clean surface, and exam registers quote the same convention.' },
    { kind: 'para', text: 'Why is this one reading so valuable that an entire lesson grows around it? Because direct energy measurement at these scales is hopeless — an electron freed with a fraction of a trillionth of a joule cannot be weighed on any balance — but energy converts to potential with the single fixed exchange rate e, and potentials are the one quantity electrical meters read natively. The photocell is thus a TRANSULATOR: it turns an invisible kinetic energy into a dial voltage, exactly as a thermocouple turns temperature into voltage. The stopping potential inherits the photon ledger\u2019s sharpness (the ceiling K_max is exact), the electron charge\u2019s exactness (the exchange rate e is a defined SI constant), and the graph\u2019s simplicity (one straight line, two constants). Few instruments in the undergraduate cabinet deliver a fundamental constant from three dial readings; this one delivers the quantum of action itself, which is why the examiners return to it every year.' },
    { kind: 'figure', svg: mod2BFig1(), caption: 'The photocell circuit. Light strikes the emitter; photoelectrons cross the evacuated gap toward the collector; the variable reverse battery opposes them, and the microammeter reads zero exactly when the reverse potential equals the stopping potential.' },
    { kind: 'callout', tone: 'definition', title: 'Stopping potential, operationally', text: 'The stopping potential V_s is the minimum reverse potential difference between emitter and collector at which the photocurrent is exactly zero. At that setting even the most energetic photoelectron — one that escaped with K_max = h·f − φ — is turned back, because the electrostatic climb e·V_s consumes precisely its kinetic energy: K_max = e·V_s. Every slower electron is stopped a fortiori.' },
    { kind: 'terms', items: [
      { term: 'stopping potential', def: 'the reverse potential difference that reduces the photocurrent to exactly zero; it measures the maximum kinetic energy of the photoelectrons through K_max = e·V_s' },
      { term: 'reverse bias', def: 'the wiring in which the collector is held negative with respect to the emitter, so the field opposes the photoelectrons\u2019 crossing' },
      { term: 'photocurrent', def: 'the rate at which photoelectrons arrive at the collector, read on the microammeter; proportional to the emission rate when every emitted electron is collected' },
      { term: 'saturation current', def: 'the photocurrent\u2019s ceiling, reached once the potential difference assists or no longer impedes the electrons — every electron the light frees per second is collected; it scales with the light\u2019s intensity' },
      { term: 'threshold frequency', def: 'the frequency f₀ below which no photoemission occurs at any intensity; on the stopping-potential line it is the f-intercept, f₀ = φ/h' },
      { term: 'photocathode', def: 'the emitter surface of a practical photocell, chosen for a small work function so that the threshold sits as far into the visible as possible — cesium\u2019s 1.90 eV (λ₀ = 652.5 nm) is the classic choice' },
      { term: 'stopping-potential line', def: 'the straight line V_s = (h/e)·f − φ/e that a cell\u2019s dial readings trace against frequency; universal slope h/e, metal-set intercept −φ/e' },
    ] },

    { kind: 'heading', text: 'From Einstein\u2019s Equation to the Line Law' },
    { kind: 'para', text: 'The bridge from energy accounting to circuit reading is one substitution. Einstein\u2019s equation fixes the fastest electron\u2019s kinetic energy, and the instrument converts kinetic energy into potential. Put the two together and the photon\u2019s frequency appears on one side, the dial reading on the other.' },
    { kind: 'derivation', title: 'The stopping-potential line', statement: 'Starting from Einstein\u2019s photoelectric equation $K_{\\max} = h\\nu - \\varphi$ and the photocell reading $K_{\\max} = eV_s$, show that the stopping potential obeys the line law $V_s = \\dfrac{h}{e}\\,\\nu - \\dfrac{\\varphi}{e}$.', steps: [
      { label: 'Set the two facts', explanation: 'The physics: the fastest electron leaves the emitter with $K_{\\max} = h\\nu - \\varphi$, the photon\u2019s energy less the one toll φ. The circuit: the electron climbs the reverse potential difference $V_s$, and the crossing just fails when $K_{\\max} = eV_s$.' },
      { label: 'Equate', explanation: 'Set the two expressions of the same energy equal: $eV_s = h\\nu - \\varphi$ — the dial reading in volts is the photon\u2019s ledger minus the toll.' },
      { label: 'Divide by the charge', explanation: 'Divide both sides by e: $V_s = \\dfrac{h}{e}\\,\\nu - \\dfrac{\\varphi}{e}$ — a STRAIGHT LINE in the frequency ν.' },
      { label: 'Read the graph constants', explanation: 'The slope is h/e = 4.1357×10⁻¹⁵ V·s (no surface property); the V_s-intercept is −φ/e (the metal\u2019s fingerprint); the f-crossing is φ/h (the threshold).' },
    ], result: '$V_s = \\dfrac{h}{e}\\,\\nu - \\dfrac{\\varphi}{e}$ — slope $h/e$, intercept $-\\varphi/e$' },
    { kind: 'equation', latex: 'V_s = \\frac{h}{e}\\,\\nu - \\frac{\\varphi}{e}', note: 'where h/e = 4.135667697×10⁻¹⁵ V·s (Planck\u2019s constant over the electron charge, exact to the CODATA-2018 digits) and −φ/e is the metal\u2019s own fingerprint in volts.' },
    { kind: 'para', text: 'Read the line law as an examiner reads it. The slope h/e belongs to NO metal — it is nature\u2019s constant, the same 4.1357×10⁻¹⁵ V·s for sodium, cesium, platinum, anything. The intercept −φ/e belongs to the surface — sodium\u2019s sits at −2.280 V, cesium\u2019s at −1.900 V. And the line\u2019s crossing of the V_s = 0 axis happens at the threshold frequency f₀ = φ/h, the frequency whose photon carries exactly the toll and nothing more. Every exam question about this graph is one of those three reads: a slope, an intercept, or a crossing.' },
    { kind: 'example', title: 'The cesium cell at 400 nm: one division and one subtraction', steps: [
      'Sol. Split the photon\u2019s ledger from the metal\u2019s toll.',
      'Take the photon: E = hc/λ = 1239.842/400 = 3.100 eV (the chapter\u2019s pinned register).',
      'Take the toll: cesium\u2019s work function is φ = 1.90 eV — the most generous of the common photocathodes.',
      'Now, subtract: K_max = 3.100 − 1.900 = 1.200 eV, and since K_max = e·V_s, the stopping potential reads 1.200 V.',
      'Hence the dial would show 1.200 V of reverse bias before the 400-nm photocurrent dies — a number the pin engine confirms to four decimals (1.2000 V).',
    ] },
    { kind: 'para', text: 'Notice what the example did NOT use: no distance, no lamp brightness, no crossing time. The stopping potential is set by the photon\u2019s frequency and the surface\u2019s toll alone. That insensitivity is not a design accident but a law of nature, and it gets its own section below — after the graph has paid off its principal promise, the weighing of h.' },

    { kind: 'heading', text: 'The Line That Weighs Planck\u2019s Constant' },
    { kind: 'para', text: 'Here is the experiment that made the photoelectric effect physics\u2019 most precise early proving ground. Measure V_s at several frequencies for ONE metal; plot the dial readings against frequency; the points fall on a straight line. The slope of that line is h/e — Planck\u2019s constant expressed in volts per hertz. Multiply the slope by the electron charge (whose value was already pinned by Millikan\u2019s own oil-drop work) and h falls out of a tabletop apparatus.' },
    { kind: 'para', text: 'This is precisely what Robert Millikan did in the years straddling 1916 — in an irony he himself enjoyed, having set out to DISPROVE the light-quantum he considered reckless, and ending with the measurement that pinned it. His apparatus refined the photocell: a rotating knife-wheel inside the vacuum shaved fresh metal surfaces immediately before each run, because a contaminated surface shifts φ and would smear the line. His published slopes gave h to within about half a percent of the then-accepted value — and the modern CODATA-2018 constants say the slope should be 4.135667697×10⁻¹⁵ V·s, a number this chapter treats as exact throughout.' },
    { kind: 'figure', svg: mod2BFig2(), caption: 'Stopping potential against frequency for two photocathodes. Sodium\u2019s line crosses zero at 5.513×10¹⁴ Hz, cesium\u2019s at 4.594×10¹⁴ Hz; the lines are parallel with slope h/e = 4.136×10⁻¹⁵ V·s, and their V_s-axis intercepts sit at −φ/e (−2.280 V and −1.900 V).' },
    { kind: 'callout', tone: 'insight', title: 'Why every metal\u2019s line is parallel', text: 'The slope h/e contains no property of the surface — it is the exchange rate between photon frequency and electron energy, fixed for all matter. The metal only decides WHERE the line sits: a generous toll (small φ) slides the whole line up and left, moving the f-intercept toward lower frequencies and raising the intercept −φ/e. Parallelism is the graph\u2019s statement that Einstein\u2019s equation has exactly two parts: a universal photon term and a local surface term.' },
    { kind: 'example', title: 'The intercept hands over the work function: the sodium line at 400 nm', steps: [
      'Sol. Split the line\u2019s two payments at one frequency.',
      'Take the photon term: (h/e)·f at 400 nm equals the photon energy in volts — 3.0996 V.',
      'Take the dial: the sodium stopping potential measured at 400 nm is 0.8196 V (the pin engine\u2019s four-decimal value).',
      'Now, subtract: (h/e)·f − V_s = 3.0996 − 0.8196 = 2.2800 V — and the intercept identity says this difference IS φ.',
      'Check: sodium\u2019s pinned work function is 2.28 eV. The graph hands over the toll with no new apparatus.',
      'Hence one straight line measures BOTH constants: its slope weighs h, its intercept weighs φ.',
    ] },
    { kind: 'para', text: 'The working-point ticks on the figure mark where our two registered wavelengths sit for the chapter\u2019s metals: the 400-nm photon at f = 7.495×10¹⁴ Hz and the 500-nm photon at 5.996×10¹⁴ Hz. Between the ticks and the thresholds, every stopping potential this chapter asks you to compute is one subtraction away — photon energy in electronvolts from the register, less the work function in electronvolts, read as volts because one electronvolt of kinetic energy equals one volt of stopping potential.' },
    { kind: 'list', items: [
      'the slope read: any two points on a metal\u2019s line give slope = ΔV_s/Δf, and slope × e = h — the graph weighs Planck\u2019s constant without a single new instrument;',
      'the intercept read: extend the line to f = 0 and the V_s-axis crossing sits at −φ/e; equivalently, (h/e)·f − V_s = φ at every point — the toll handed over in volts;',
      'the crossing read: the line\u2019s f-intercept is the threshold frequency f₀ = φ/h — below it the register refuses at every brightness;',
      'the offset read: two metals\u2019 lines are exactly parallel (one slope h/e), so their horizontal separation at any V_s level is (φ₁ − φ₂)/h — the fingerprint difference measured in hertz.',
    ] },
    { kind: 'example', title: 'The cesium cell at 350 nm: the same division and subtraction, one row deeper', steps: [
      'Sol. Split the photon from the toll as always.',
      'Take the photon: E = 1239.842/350 = 3.542 eV.',
      'Take the toll: cesium\u2019s φ = 1.90 eV, so K_max = 3.542 − 1.900 = 1.642 eV.',
      'Now, the dial: V_s = 1.642 V — the register\u2019s cesium 350-nm row, confirmed by the pin engine to three decimals.',
      'Hence the same one-subtraction pattern serves every row of the table; the register is the shortcut, the line law is the reason.',
    ] },

    { kind: 'heading', text: 'Brightness Does Not Move the Line' },
    { kind: 'para', text: 'The second great law of the photocell is an absence. Crank the lamp — double its intensity at the SAME frequency — and the microammeter\u2019s saturation reading doubles: twice the photon rate, twice the electron rate, one-for-one. But the stopping potential does not move. The dial still dies at exactly the same reverse bias, because the FASTEST electron\u2019s energy K_max = h·f − φ depends on the frequency and the toll, not on how many photons per second arrive. Brightness buys census, not energy.' },
    { kind: 'figure', svg: mod2BFig3(), caption: 'Photocurrent against applied potential at one frequency for three lamp intensities. The saturation currents scale with brightness, but all three curves reach zero current at the same stopping potential, −0.820 V for sodium at 400 nm.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the two readings answer different questions', text: 'The commonest exam trap concedes too much to brightness. Current (and the saturation current) measures HOW MANY electrons per second cross — it scales with intensity. Stopping potential measures HOW MUCH ENERGY the fastest electron carries — it scales with frequency and ignores intensity entirely. A question that hands you a doubled lamp and asks for V_s wants the unchanged number; a question that asks for the new photocurrent wants the doubled one. Two dials, two answers, one lamp.' },
    { kind: 'example', title: 'The doubled lamp at sodium, 400 nm', steps: [
      'Sol. Split the census from the energy.',
      'Take the photon: still 400 nm, still 3.100 eV; the toll still 2.28 eV.',
      'Now, the census: twice the photon rate gives twice the emission rate, so the saturation current doubles.',
      'Now, the energy: K_max = 3.100 − 2.28 = 0.820 eV, so V_s = 0.820 V — unchanged by the doubling.',
      'Hence the microammeter reads twice the current at every potential, and dies at the same −0.820 V.',
    ] },
    { kind: 'para', text: 'The quantum explanation is one line — one photon is absorbed by one electron in one event, so no electron can wait for a second photon to top it up. The classical wave theory, which spreads the light\u2019s energy across the surface and expects the energy per electron to grow with brightness, cannot say this; lesson 2.3 runs the full failure census and the hours-versus-instant time-lag arithmetic. Here the law stands as the photocell\u2019s own signature: a frequency-tuned energy meter that brightness cannot bribe.' },
    { kind: 'para', text: 'One more piece of circuit craft belongs here, because examiners ask it and the figure shows it. The saturation current is not merely \u201clarge bias\u201d — it is the regime in which EVERY freed electron is collected: the collector sits positive enough (or the reverse bias removed) that even the slowest electron crosses. Below saturation, at small reverse biases, the slower electrons are turned back mid-flight and only the fast tail arrives; that is why the curves of the figure bend rather than step. The knee between the two regimes carries no new physics — it is the electron population\u2019s energy spread read through a voltage window — but knowing which regime a reading belongs to keeps the dial honest: V_s is read where the current dies, the saturation census is read where the curve flattens, and the two reads never interfere.' },

    { kind: 'heading', text: 'Reading the Cell Like an Examiner' },
    { kind: 'para', text: 'Every exam question set on this lesson is one of four moves, and the four moves can be rehearsed in advance. The SUBTRACTION move hands a wavelength and a metal and asks for V_s: one division by the wavelength (or one row of the register) and one subtraction of the toll. The SLOPE move shows two dial readings at two frequencies and asks for h: one ΔV_s/Δf and one multiplication by e. The INTERCEPT move hides the work function in the graph and asks for φ: one subtraction, (h/e)·f − V_s, or one extension of the line to the V_s axis. The VERDICT move gives a wavelength below threshold and asks what the meter shows: the honest answer is that there is no current and V_s is undefined — the trap is answering \u201czero\u201d, which confuses \u201cno stopping needed\u201d with \u201cno electrons at all\u201d.' },
    { kind: 'para', text: 'The register table plus the four moves cover the whole exam surface of Unit 17\u2019s photoelectric half. What the moves have in common is worth naming: they never need the lamp\u2019s brightness, the electrode spacing, or the crossing time. The stopping potential is a frequency-and-surface quantity, full stop. A question that tries to smuggle intensity into a V_s answer is testing exactly this lesson\u2019s discipline — the doubled-lamp family of the figure dies at one rail, and the rail is set by the photon\u2019s colour, not its count.' },
    { kind: 'example', title: 'The threshold hunt from two register rows: where does cesium stop answering', steps: [
      'Sol. Split the two rows that bracket the opening.',
      'Take the 600-nm row: E = 2.066 eV against φ = 1.90 eV — the photon clears the toll, V_s = 0.166 V.',
      'Take the 652.5-nm row: E = 1239.842/652.5 = 1.900 eV — the photon carries exactly the toll, K_max = 0, V_s = 0.',
      'Now, beyond: at 700 nm the photon carries 1.771 eV, a 0.129 eV SHORTFALL — no ejection at any brightness.',
      'Hence cesium\u2019s window closes at 652.5 nm, the red edge of the visible band: the reason cesium photocathodes are the classic choice for meters that must answer to visible light.',
    ] },

    { kind: 'heading', text: 'The Registers and the Dead Zones' },
    { kind: 'para', text: 'Everything the line law promises can be tabulated once and reused all season. Below are the stopping-potential registers for the two teaching metals, sodium and cesium, computed from the pinned photon ladder (hc = 1239.842 eV·nm) and the pinned tolls (φ(Na) = 2.28 eV, φ(Cs) = 1.90 eV). Beyond each metal\u2019s threshold wavelength the register simply refuses: the photon\u2019s energy is less than the toll, no electron leaves at any brightness, and the stopping potential is not small — it is undefined.' },
    { kind: 'table', caption: 'Stopping potentials (in volts, from V_s = E(λ) − φ) and the no-ejection verdicts. Photon energies from hc = 1239.842 eV·nm.', head: ['λ (nm)', 'E(λ) eV', 'V_s Na (φ 2.28)', 'V_s Cs (φ 1.90)'], rows: [
      ['200', '6.199', '3.919', '4.299'],
      ['300', '4.133', '1.853', '2.233'],
      ['350', '3.542', '1.262', '1.642'],
      ['400', '3.100', '0.820', '1.200'],
      ['500', '2.480', '0.200', '0.580'],
      ['600', '2.066', 'none (2.066 < 2.28)', '0.166'],
      ['652.5', '1.900', 'none', '≈ 0 (at λ₀)'],
    ] },
    { kind: 'figure', svg: mod2BFig4(), caption: 'The two metals\u2019 dead zones on the frequency axis. Below f₀ the register refuses at every brightness: the 600-nm photon (5.0×10¹⁴ Hz, 2.066 eV) sits inside sodium\u2019s dead zone while still working for cesium; the 400-nm photon ejects from both.' },
    { kind: 'para', text: 'Read the table as the examiner reads it. The 600-nm row is the verdict row: for sodium the photon energy 2.066 eV falls SHORT of the 2.28 eV toll by 0.214 eV, and no dial setting — and no lamp wattage — can create an electron that was never freed. For cesium the same photon clears the 1.90 eV toll with 0.166 eV to spare, and a small reverse bias of 0.166 V stops the current. Same light, two metals, opposite verdicts: the surface decides. The verdict rows are also the cheapest marks on the paper: no subtraction beyond the one comparison, and the examiner is watching for the word UNDEFINED rather than the number zero.' },
    { kind: 'para', text: 'The table also rewards a horizontal read. Because the two lines are exactly parallel, the frequency GAP between them is the same at every stopping-potential level: Δf = (φ_Na − φ_Cs)/h. Compute it once: the toll difference is 2.28 − 1.90 = 0.38 eV = 6.088×10⁻²⁰ J, and dividing by h gives 6.088×10⁻²⁰/6.62607015×10⁻³⁴ = 9.188×10¹³ Hz — the constant horizontal offset the figure shows between the sodium and cesium lines. A graph read this way is a differential measurement: it cancels the shared photon physics and isolates the two surfaces\u2019 fingerprints, which is precisely how examiners like the comparison questions framed.' },
    { kind: 'example', title: 'The parallel-offset read: weighing the toll difference in hertz', steps: [
      'Sol. Split the shared slope from the offsets.',
      'Take the two tolls: φ(Na) = 2.28 eV and φ(Cs) = 1.90 eV, a difference of 0.38 eV.',
      'Take the conversion: 0.38 × 1.602176634×10⁻¹⁹ = 6.088×10⁻²⁰ J.',
      'Now, divide by h: 6.088×10⁻²⁰ / 6.62607015×10⁻³⁴ = 9.188×10¹³ Hz — the horizontal gap between the two parallel lines at ANY V_s level.',
      'Check against the thresholds: f₀(Na) − f₀(Cs) = 5.5130×10¹⁴ − 4.5942×10¹⁴ = 9.188×10¹³ Hz — the same number, as the parallel construction demands.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'The official JEE Main 2026 syllabus (Unit 17, \u201cDual Nature of Matter and Radiation\u201d, NTA information bulletin) names \u201cPhotoelectric effect\u2026 Einstein\u2019s photoelectric equation\u201d verbatim, and its questions live almost entirely on this lesson\u2019s graph: read the slope to get h, read the intercept to get φ, locate the threshold, or re-run a register subtraction at a new wavelength. NEET\u2019s physics asks the same ground through threshold and intensity-independence one-liners. AP Physics 2\u2019s quantum unit sets stopping-potential free-response parts in exactly the slope-plus-intercept shape of this lesson\u2019s two examples. The pinned numbers to carry: slope 4.1357×10⁻¹⁵ V·s, the sodium register row (400 nm → 0.820 V), the cesium row (400 nm → 1.200 V), and the 600-nm dead-zone verdict for sodium.' },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The stopping potential of a photocell is',
        options: ['the potential difference that accelerates electrons to the collector at saturation', 'the reverse potential difference at which the photocurrent just falls to zero', 'the work function of the emitter measured in volts', 'the potential at which the photocurrent reaches its saturation ceiling', 'the photon\u2019s energy divided by the electron charge'],
        answer: 1,
        explain: 'The stopping potential is defined operationally: raise the reverse bias until even the fastest photoelectron fails to cross, and the microammeter reads zero. Option 3 describes the saturation condition, not the stopping one; option 2 confuses the toll (an energy in eV) with the dial reading (which equals K_max, the energy LEFT AFTER the toll); and option 4 names the photon\u2019s full energy h·f, ignoring that the electron paid φ to leave.',
      },
      {
        q: 'On a graph of stopping potential against frequency, the slope of the line for ANY metal equals',
        options: ['the work function φ of that metal', 'Planck\u2019s constant h itself, in joule-seconds', 'h/e = 4.1357×10⁻¹⁵ V·s, the same for every metal', 'the threshold frequency f₀ of that metal', 'φ/e, which differs from metal to metal'],
        answer: 2,
        explain: 'The line law V_s = (h/e)·f − φ/e makes the slope h/e — a universal constant containing no surface property, which is why sodium\u2019s and cesium\u2019s lines in the figure are exactly parallel. The metal sets the intercept −φ/e (option 4) and the f-axis crossing f₀ = φ/h (option 3), never the slope. Planck\u2019s constant in joule-seconds (option 1) is slope × e, one multiplication away.',
      },
      {
        q: 'The lamp intensity is doubled while the frequency stays fixed. The stopping potential',
        options: ['doubles, because twice the energy arrives per second', 'halves, because the energy spreads over more electrons', 'rises to the new saturation value', 'falls, because the electrons shield each other', 'stays exactly the same; only the photocurrent rises'],
        answer: 4,
        explain: 'Intensity sets the photon ARRIVAL RATE, which sets how many electrons per second escape — the photocurrent. The fastest electron\u2019s energy K_max = h·f − φ depends only on the frequency and the toll, so the reverse bias that stops it is unmoved. The figure\u2019s three intensity families all die at the same −0.820 V rail: brightness buys census, never energy.',
      },
      {
        q: 'A metal\u2019s threshold frequency is best read off the V_s–f line as',
        options: ['the f-intercept, where the line crosses V_s = 0', 'the slope divided by the electron charge', 'the V_s-axis intercept of the line', 'the saturation current divided by the charge', 'twice the slope of the line'],
        answer: 0,
        explain: 'At the threshold the photon carries exactly the toll, so K_max = 0 and the stopping potential is zero — the line crosses the f-axis at f₀ = φ/h (sodium: 5.513×10¹⁴ Hz; cesium: 4.594×10¹⁴ Hz). The V_s-axis intercept (option 2) instead reads −φ/e, the work function in volts; the slope (options 1 and 4) is h/e and has nothing to do with the crossing.',
      },
      {
        q: 'For sodium (φ = 2.28 eV) illuminated at 500 nm (E = 2.480 eV), the stopping potential is',
        options: ['4.760 V, the sum of the photon energy and the toll', '2.480 V, the photon energy read as volts', '0.580 V, the cesium subtraction', '0.214 V, the shortfall that blocks ejection', '0.200 V'],
        answer: 4,
        explain: 'K_max = E − φ = 2.480 − 2.28 = 0.200 eV, and one electronvolt of kinetic energy equals one volt of stopping potential: V_s = 0.200 V. Option 1 adds what the electron PAYS; option 2 forgets the toll entirely; option 3 is the right arithmetic for the WRONG metal (cesium, φ = 1.90); and option 4 quotes the 600-nm shortfall for sodium — that photon never ejects at all.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Define the stopping potential of a photocell and connect it to the maximum kinetic energy of the photoelectrons in one equation.',
          solution: [
            'Sol. Split the definition from the conversion.',
            'Take the definition: V_s is the minimum reverse potential difference at which the photocurrent is exactly zero — even the fastest electron fails to reach the collector.',
            'Now, the conversion: an electron of charge e climbing a potential difference V_s loses exactly e·V_s of kinetic energy.',
            'Hence at the stopping point the fastest electron\u2019s whole kinetic budget is spent: K_max = e·V_s.',
          ],
          answer: 'the reverse potential difference that reduces the photocurrent to zero; K_max = e·V_s converts it to the fastest electron\u2019s kinetic energy',
        },
        {
          q: 'Explain why the photocurrent must vanish exactly at V_s rather than fade gradually to zero beyond it.',
          solution: [
            'Sol. Split the electron census by energy.',
            'Take the spread: emitted electrons carry kinetic energies from zero up to the sharp ceiling K_max = h·f − φ — no electron exceeds it.',
            'Now, raise the reverse bias: at e·V_s below K_max the fastest electrons still cross and the meter reads them; at e·V_s = K_max the last of the population just fails.',
            'Hence the current dies exactly at V_s: the energy ceiling is sharp because the photon ledger is exact — there is no electron above the ceiling to arrive late.',
          ],
          answer: 'because the photoelectron energy distribution has a sharp ceiling K_max = e·V_s — no electron carries more, so the current cuts off exactly there',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A cesium photocathode (φ = 1.90 eV) is illuminated at 500 nm. Compute the stopping potential.',
          solution: [
            'Sol. Split the photon\u2019s energy from the toll.',
            'Take the photon: E = hc/λ = 1239.842/500 = 2.480 eV.',
            'Take the toll: φ(Cs) = 1.90 eV, so K_max = 2.480 − 1.900 = 0.580 eV.',
            'Now, read the dial: V_s = K_max/e = 0.580 V.',
            'Hence the register\u2019s cesium 500-nm row: 0.580 V.',
          ],
          answer: 'V_s = 0.580 V',
        },
        {
          q: 'A sodium emitter (φ = 2.28 eV) is illuminated at 300 nm. Compute the stopping potential.',
          solution: [
            'Sol. Split the ledger as always.',
            'Take the photon: E = 1239.842/300 = 4.133 eV.',
            'Take the toll: K_max = 4.133 − 2.28 = 1.853 eV.',
            'Now, the dial: V_s = 1.853 V.',
            'Hence the sodium 300-nm row of the register stands at 1.853 V.',
          ],
          answer: 'V_s = 1.853 V',
        },
        {
          q: 'The lamp driving a sodium cell at 400 nm is doubled in intensity. State what happens to (a) the saturation photocurrent and (b) the stopping potential, with reasons.',
          solution: [
            'Sol. Split the census from the energy — the two dials.',
            'Take (a): twice the photon rate gives twice the emission rate, so the saturation current doubles.',
            'Take (b): the fastest electron still escapes with K_max = 3.100 − 2.28 = 0.820 eV, set by frequency and toll alone.',
            'Now, the verdict: V_s stays at 0.820 V — brightness buys census, never the stopping point.',
            'Hence (a) doubles, (b) is unchanged at 0.820 V.',
          ],
          answer: '(a) the saturation current doubles; (b) V_s is unchanged at 0.820 V',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Use the intercept identity (h/e)·f − V_s = φ on the sodium line at 400 nm, where (h/e)·f = 3.0996 V and V_s = 0.8196 V, and state what it recovers.',
          figures: [{ svg: mod2BSol1(), caption: 'The intercept identity panel: the photon term 3.0996 V minus the dial 0.8196 V recovers the sodium work function 2.2800 eV.' }],
          solution: [
            'Sol. Split the two graph payments at one frequency.',
            'Take the photon term: (h/e)·f at 400 nm = 3.0996 V.',
            'Take the dial: V_s = 0.8196 V.',
            'Now, subtract: 3.0996 − 0.8196 = 2.2800 V.',
            'Hence the identity recovers φ(Na) = 2.2800 eV — the work function, with no new apparatus.',
          ],
          answer: 'φ(Na) = 2.2800 eV — the intercept identity hands over the work function',
        },
        {
          q: 'Compute cesium\u2019s threshold frequency from its work function (φ = 1.90 eV), then its threshold wavelength, using h = 6.62607015×10⁻³⁴ J·s and e = 1.602176634×10⁻¹⁹ C.',
          solution: [
            'Sol. Split the toll into joules, then into a frequency.',
            'Take the toll: φ = 1.90 eV = 1.90 × 1.602176634×10⁻¹⁹ = 3.044×10⁻¹⁹ J.',
            'Now, the frequency: f₀ = φ/h = 3.044×10⁻¹⁹ / 6.62607015×10⁻³⁴ = 4.594×10¹⁴ Hz.',
            'Now, the wavelength: λ₀ = c/f₀ = 2.998×10⁸ / 4.594×10¹⁴ = 6.525×10⁻⁷ m = 652.5 nm.',
            'Hence cesium opens at 4.594×10¹⁴ Hz — 652.5 nm, the red edge of the visible band (the pin engine\u2019s four-significant register).',
          ],
          answer: 'f₀(Cs) = 4.594×10¹⁴ Hz; λ₀ = 652.5 nm',
        },
        {
          q: 'Sodium is illuminated at 200 nm. Compute the maximum kinetic energy of the photoelectrons and the stopping potential.',
          solution: [
            'Sol. Split the ledger at the deep-ultraviolet row.',
            'Take the photon: E = 1239.842/200 = 6.199 eV.',
            'Take the toll: K_max = 6.199 − 2.28 = 3.919 eV.',
            'Now, the dial: V_s = 3.919 V — the register\u2019s largest sodium entry.',
            'Hence K_max = 3.919 eV and V_s = 3.919 V.',
          ],
          answer: 'K_max = 3.919 eV; V_s = 3.919 V',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A stopping-potential experiment on an unknown metal yields lines of slope 4.1357×10⁻¹⁵ V·s. Using e = 1.602176634×10⁻¹⁹ C, compute what the slope weighs, and name the constant.',
          figures: [{ svg: mod2BSol3(), caption: 'The slope readout: multiplying the line slope 4.1357×10⁻¹⁵ V·s by the electron charge weighs h = 6.626×10⁻³⁴ J·s.' }],
          solution: [
            'Sol. Split the slope from its meaning.',
            'Take the line law: the slope of V_s against f is h/e — universal for every metal.',
            'Now, multiply: h = slope × e = 4.1357×10⁻¹⁵ × 1.602176634×10⁻¹⁹ = 6.626×10⁻³⁴ J·s.',
            'Check: the CODATA-2018 value of h is 6.62607015×10⁻³⁴ J·s — the graph\u2019s product lands on it.',
            'Hence the slope weighs Planck\u2019s constant: h = 6.626×10⁻³⁴ J·s.',
          ],
          answer: 'h = slope × e = 6.626×10⁻³⁴ J·s — Planck\u2019s constant',
        },
        {
          q: 'Sodium (φ = 2.28 eV) is illuminated at 600 nm. State, with the arithmetic, whether photoemission occurs, and what a stopping-potential reading would be.',
          solution: [
            'Sol. Split the verdict from the consequence.',
            'Take the photon: E = 1239.842/600 = 2.066 eV.',
            'Take the toll: φ(Na) = 2.28 eV — the photon falls SHORT by 0.214 eV.',
            'Now, the verdict: no electron is freed at any intensity; the dead zone of the figure swallows the 600-nm row.',
            'Hence there is no photoemission, and the stopping potential is not zero — it is UNDEFINED, because there is no current to stop.',
          ],
          answer: 'no emission (2.066 < 2.28); V_s is undefined, not merely small',
        },
        {
          q: 'Explain why the sodium and cesium lines of the V_s–f graph are exactly parallel, and what distinguishes them.',
          solution: [
            'Sol. Split the line law into its universal and local parts.',
            'Take the slope: h/e contains only the photon-electron exchange rate — no surface property enters, so every metal\u2019s slope is the same 4.1357×10⁻¹⁵ V·s.',
            'Take the intercept: −φ/e carries the metal\u2019s own toll — sodium\u2019s line sits at −2.280 V, cesium\u2019s at −1.900 V.',
            'Now, the shift: a smaller toll slides the whole line up and left, moving the f-intercept to 4.594×10¹⁴ Hz for cesium against 5.513×10¹⁴ Hz for sodium.',
            'Hence parallel lines with different crossings: the universal slope is Einstein\u2019s photon term; the offset is the surface\u2019s fingerprint.',
          ],
          answer: 'the slope h/e is universal (no surface property), so the lines are parallel; the intercepts −φ/e and the thresholds f₀ = φ/h differ by the metal',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'An unknown photocathode gives V_s = 1.200 V at 400 nm and V_s = 0.580 V at 500 nm. Identify the metal and weigh h from the data.',
          solution: [
            'Sol. Split the two data points into slope and intercept.',
            'Take the frequencies: f(400 nm) = 7.4948×10¹⁴ Hz and f(500 nm) = 5.9958×10¹⁴ Hz, so Δf = 1.4990×10¹⁴ Hz.',
            'Take the slope: ΔV_s = 1.200 − 0.580 = 0.620 V, so slope = 0.620/1.4990×10¹⁴ = 4.136×10⁻¹⁵ V·s.',
            'Now, weigh h: slope × e = 4.136×10⁻¹⁵ × 1.602176634×10⁻¹⁹ = 6.626×10⁻³⁴ J·s — Planck\u2019s constant from two dial readings.',
            'Now, the intercept: (h/e)·f at 400 nm is 3.0996 V, so φ = 3.0996 − 1.200 = 1.8996 ≈ 1.90 eV.',
            'Hence the metal is cesium (φ = 1.90 eV) — and the data were, in truth, the register\u2019s cesium rows.',
          ],
          answer: 'slope 4.136×10⁻¹⁵ V·s → h = 6.626×10⁻³⁴ J·s; φ = 1.90 eV — the metal is cesium',
        },
        {
          q: 'State the intensity-independence law, and justify it from the one-photon-one-electron mechanism in at most five sentences.',
          figures: [{ svg: mod2BSol2(), caption: 'The intensity-independence panel: doubling the lamp buys twice the census and never the stopping point.' }],
          solution: [
            'Sol. Split the law from its mechanism.',
            'Take the law: at fixed frequency the stopping potential is the same at every intensity; brightness moves only the photocurrent.',
            'Take the mechanism: emission is a one-to-one event — one photon absorbed, one electron freed, in a time too short for any second photon to matter.',
            'Now, the census: more photons per second free more electrons per second, so the current (and its saturation value) scales with intensity.',
            'Now, the energy: the fastest electron\u2019s budget K_max = h·f − φ never mentions the arrival rate, so the stopping dial cannot move.',
            'Hence the two dials answer two different questions — the lamp can bribe the census but never the energy.',
          ],
          answer: 'V_s is intensity-independent because K_max = h·f − φ is set per photon event; intensity scales the electron RATE, not the fastest electron\u2019s energy',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A metal\u2019s V_s–f line crosses zero at f₀ = 4.5942×10¹⁴ Hz with slope 4.1357×10⁻¹⁵ V·s. Derive BOTH the metal\u2019s work function and Planck\u2019s constant from these two graph facts alone.',
          solution: [
            'Sol. Split the crossing from the slope.',
            'Take the crossing: at f₀ the photon carries exactly the toll, so φ = h·f₀.',
            'Take the slope: h = slope × e = 4.1357×10⁻¹⁵ × 1.602176634×10⁻¹⁹ = 6.626×10⁻³⁴ J·s.',
            'Now, the toll: φ = 6.62607015×10⁻³⁴ × 4.5942×10¹⁴ = 3.044×10⁻¹⁹ J = 3.044×10⁻¹⁹/1.602176634×10⁻¹⁹ = 1.900 eV.',
            'Check: 1.90 eV is cesium\u2019s pinned register — the graph\u2019s two facts identify the metal and weigh the constant in one pass.',
            'Hence h = 6.626×10⁻³⁴ J·s and φ = 1.900 eV (cesium).',
          ],
          answer: 'h = 6.626×10⁻³⁴ J·s; φ = h·f₀ = 1.900 eV (cesium)',
        },
        {
          q: 'A student\u2019s rounded register gives V_s(Na, 400 nm) = 0.820 V and V_s(Na, 500 nm) = 0.200 V. Re-derive the slope and intercept from these ROUNDED values, compare with the exact h/e = 4.135667697×10⁻¹⁵ V·s and φ = 2.28 eV, and pass judgement on the rounding.',
          solution: [
            'Sol. Split the rounded read from the exact register.',
            'Take the frequencies: f(400) = 7.49481×10¹⁴ Hz, f(500) = 5.99585×10¹⁴ Hz, Δf = 1.49896×10¹⁴ Hz.',
            'Take the slope: ΔV_s = 0.620 V, so slope = 0.620/1.49896×10¹⁴ = 4.1362×10⁻¹⁵ V·s — about 0.013 percent above the exact h/e.',
            'Now, the intercept: (h/e)·f at 400 nm is 3.0996 V, so φ = 3.0996 − 0.820 = 2.2796 eV against the exact 2.2800.',
            'Now, the judgement: the student\u2019s numbers are self-consistent with sodium to within the rounding they were given — the recoveries land within 0.02 percent of the pinned constants.',
            'Hence the read stands, PROVIDED the rounding is owned: quote four decimals when the data give four, and say so.',
          ],
          answer: 'slope 4.1362×10⁻¹⁵ V·s (0.013% high), intercept 2.2796 eV (0.0004 low) — consistent with sodium within rounding',
        },
      ] },
    ] },
  ],
}

/* ==================================================================
/* ==================================================================
 * seat C — lesson 2.3 'Work Functions' (part-mod2C.ts)
 * Modern Physics ch.2 — the EXAM-GAP LANE RUN 27 swarm, task 2-C.
 *
 * id mod-work-functions, quiz key [2,3,4,2,1] (pinned in
 * docs/research/mod-ch02-wip/pin_check_mod2.py — 101/101 GREEN before
 * any prose). Prerequisite: mod-einsteins-equation (2.2). Sources:
 * codata-2018, einstein-1905, ap-physics-2-ced.
 *
 * The pinned register this fire (web-verified 2026-12-17):
 *   phi (eV): Cs 1.90, K 2.29, Na 2.28, Zn 4.30, Cu 4.70, Ag 4.26, Pt 6.35
 *   honest spreads: Ag 4.26–4.73, Cs 1.90–2.14 across registers
 *   lambda_0 = hc/phi (nm): 652.55 / 543.79 / 541.42 / 291.09 / 288.34 /
 *   263.80 / 195.25; ordering Cs > Na > K > Ag > Zn > Cu > Pt
 *   E(650 nm) = 1.907 eV → ONLY Cs passes; K_max(Cu, 200 nm) = 1.499 eV;
 *   600-nm photon (2.066 eV) can never eject from Na (2.28) at any
 *   brightness; the classical time-lag census: one atom of area
 *   3.1416e-20 m^2 under 1.0e-3 W/m^2 gathers phi(Na) = 3.653e-19 J in
 *   1.163e4 s = 3.23 h against an observed lag < 1e-9 s — a miss of
 *   more than 13 orders of magnitude.
 * The engine wins over the prose: every number below is that register.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */


/* ------------------------------------------------------------------ */
/* seat C palette + font (vivid warm ONLY — never blue/indigo)         */
/* ------------------------------------------------------------------ */
const c2C = {
  ink: '#1e293b', // primary text
  mid: '#64748b', // mid text — second-level labels
  teal: '#059669', // secondary structure, captions, PASS verdicts
  tealInk: '#334155', // teal-ink titles
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / negative verdict / the failing side
  panelA: '#fef3c7', // amber-100 tinted panel
  panelB: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const f2C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* mod2C SVG helpers (plain text only — no carets, minus is U+2212)    */
/* ------------------------------------------------------------------ */
const mod2CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2C(x)}" y="${r2C(y)}" font-family="${f2C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2C.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(x2)}" y2="${r2C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod2CDot = (x: number, y: number, color = c2C.ink, r = 3.5): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${color}"/>`

const mod2CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod2CArrow = (x1: number, y1: number, x2: number, y2: number, color = c2C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod2CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2C(x2)},${r2C(y2)} ${r2C(bx + px * 4.5)},${r2C(by + py * 4.5)} ${r2C(bx - px * 4.5)},${r2C(by - py * 4.5)}" fill="${color}"/>`
}

const mod2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned physics for seat C (mirrors pin_check_mod2.py)           */
/* ------------------------------------------------------------------ */
const HC_EV_NM = 1239.841984 // hc in eV·nm (exact constants, rounded 6 dp)
const PHI2C: Array<[string, number, string]> = [
  // [metal, phi in eV, verdict colour role]
  ['Cs', 1.90, c2C.teal],
  ['Na', 2.28, c2C.teal],
  ['K', 2.29, c2C.teal],
  ['Ag', 4.26, c2C.amber],
  ['Zn', 4.30, c2C.amber],
  ['Cu', 4.70, c2C.amber],
  ['Pt', 6.35, c2C.red],
]
const E650 = HC_EV_NM / 650 // 1.907 eV — the verdict photon

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Body fig 1 — the phi bar-register: seven metals, one toll each */
const mod2CFig1 = (): string => {
  const p: string[] = []
  const x0 = 150, scale = 68.5714286 // px per eV (480 px spans 7 eV)
  p.push(mod2CTxt(360, 26, 'THE SEVEN-METAL WORK-FUNCTION REGISTER', 13.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(360, 43, 'seven clean-surface values; a measured φ shifts with the condition of the surface', 10.5, c2C.mid))
  const rows = [56, 80, 104, 128, 152, 176, 200]
  PHI2C.forEach(([m, phi, col], i) => {
    const w = phi * scale
    p.push(mod2CRect(x0, rows[i], w, 17, col === c2C.red ? c2C.panelB : c2C.panelA, col, 2))
    p.push(mod2CTxt(x0 - 8, rows[i] + 13.5, m, 12, c2C.ink, 'end', '700'))
    p.push(mod2CTxt(x0 + w + 8, rows[i] + 13.5, phi.toFixed(2), 11.5, col, 'start', '700'))
  })
  // the eV axis
  p.push(mod2CLine(x0, 228, 632, 228, c2C.ink, 2))
  for (let v = 0; v <= 7; v++) {
    const x = x0 + v * scale
    p.push(mod2CLine(x, 228, x, 234, c2C.mid, 1.4))
    p.push(mod2CTxt(x, 248, `${v}`, 10.5, c2C.mid))
  }
  p.push(mod2CTxt(390, 262, 'work function φ (eV)', 11.5, c2C.mid))
  p.push(mod2CTxt(630, 56, '1 eV = 1.602176634×10⁻¹⁹ J', 10.5, c2C.mid, 'end'))
  return mod2CSvg(720, 270, 'Bar register of the work functions of seven metals from caesium 1.90 electronvolts to platinum 6.35 electronvolts', p)
}

/* Body fig 2 — the lambda_0 strip against the visible band */
const mod2CFig2 = (): string => {
  const p: string[] = []
  const lamX = (lam: number): number => 80 + (lam - 150) * (580 / 550) // 150..700 nm
  p.push(mod2CTxt(360, 26, 'THRESHOLD WAVELENGTHS AGAINST THE VISIBLE BAND', 13.5, c2C.tealInk, 'middle', '700'))
  // the visible band panel (380–700 nm)
  p.push(mod2CRect(lamX(380), 118, lamX(700) - lamX(380), 50, c2C.panelA, c2C.sep, 1.4))
  p.push(mod2CTxt((lamX(380) + lamX(700)) / 2, 148, 'VISIBLE BAND 380–700 nm', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(lamX(210), 148, 'ultraviolet', 11.5, c2C.mid))
  // the wavelength axis
  p.push(mod2CArrow(70, 168, 676, 168, c2C.ink, 2.2))
  for (const lam of [200, 300, 400, 500, 600, 700]) {
    p.push(mod2CLine(lamX(lam), 168, lamX(lam), 174, c2C.mid, 1.4))
    p.push(mod2CTxt(lamX(lam), 190, `${lam}`, 10.5, c2C.mid))
  }
  p.push(mod2CTxt(375, 208, 'wavelength λ (nm)', 11.5, c2C.mid))
  // the seven thresholds: [metal, lambda_0 nm, colour, row]
  const marks: Array<[string, number, string, number, number]> = [
    ['Pt · 195.25', 195.25, c2C.red, 0],
    ['Cu · 263.80', 263.80, c2C.red, 1],
    ['Zn · 288.34', 288.34, c2C.red, 0],
    ['Ag · 291.09', 291.09, c2C.red, 1, 1],
    ['K · 541.42', 541.42, c2C.teal, 0],
    ['Na · 543.79', 543.79, c2C.teal, 1],
    ['Cs · 652.55', 652.55, c2C.teal, 0],
  ]
  for (const [lbl, lam, col, row, side] of marks) {
    const x = lamX(lam)
    const yLab = row === 0 ? 58 : 88
    p.push(mod2CLine(x, 114, x, 174, col, 2.2))
    p.push(mod2CLine(x, yLab + 8, x, 112, col, 1.2, '3 3'))
    p.push(mod2CTxt(side ? x + 8 : x, yLab, lbl, 11, col, side ? 'start' : 'middle', '700'))
  }
  // legend
  p.push(mod2CDot(88, 228, c2C.teal, 4.5))
  p.push(mod2CTxt(98, 232, 'opens inside the visible', 11, c2C.mid, 'start'))
  p.push(mod2CDot(292, 228, c2C.red, 4.5))
  p.push(mod2CTxt(302, 232, 'opens only in the ultraviolet', 11, c2C.mid, 'start'))
  return mod2CSvg(720, 250, 'Threshold wavelengths of the seven register metals laid on a wavelength axis against the visible band: caesium, sodium and potassium open in the visible, the other four only in the ultraviolet', p)
}

/* Body fig 3 — the time-lag clock pair: classical hours vs quantum instant */
const mod2CFig3 = (): string => {
  const p: string[] = []
  p.push(mod2CTxt(360, 26, 'THE TIME-LAG CLOCK PAIR', 13.5, c2C.tealInk, 'middle', '700'))
  // LEFT: the classical clock at 3.23 hours past the switch-on
  const cx = 185, cy = 118, R = 60
  p.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c2C.white}" stroke="${c2C.red}" stroke-width="2.4"/>`)
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6
    p.push(mod2CLine(cx + 52 * Math.sin(a), cy - 52 * Math.cos(a), cx + 59 * Math.sin(a), cy - 59 * Math.cos(a), c2C.mid, 1.6))
  }
  p.push(mod2CLine(cx, cy, cx + 34 * Math.sin((3.23 / 12) * 2 * Math.PI), cy - 34 * Math.cos((3.23 / 12) * 2 * Math.PI), c2C.ink, 3.5)) // hour hand
  p.push(mod2CLine(cx, cy, cx + 48 * Math.sin((14 / 60) * 2 * Math.PI), cy - 48 * Math.cos((14 / 60) * 2 * Math.PI), c2C.amber, 2.6)) // minute hand
  p.push(mod2CDot(cx, cy, c2C.ink, 3))
  p.push(mod2CTxt(cx, 208, 'classical wave theory', 12.5, c2C.red, 'middle', '700'))
  p.push(mod2CTxt(cx, 226, '1.163×10⁴ s ≈ 3.23 hours', 11.5, c2C.red, 'middle', '700'))
  // CENTRE: the verdict
  p.push(mod2CTxt(370, 118, 'a miss of more than', 11.5, c2C.red))
  p.push(mod2CTxt(370, 144, '10¹³', 21, c2C.red, 'middle', '800'))
  // RIGHT: the quantum instant at the surface
  p.push(mod2CRect(430, 190, 240, 20, c2C.panelB, c2C.ink, 2))
  p.push(mod2CTxt(550, 232, 'metal surface (sodium, φ = 2.28 eV)', 11, c2C.tealInk))
  p.push(mod2CArrow(455, 60, 540, 180, c2C.orange, 2.6))
  p.push(mod2CTxt(430, 52, 'one 500-nm photon,', 11, c2C.orange, 'start', '700'))
  p.push(mod2CTxt(452, 67, 'hf = 2.480 eV', 11, c2C.orange, 'start', '700'))
  p.push(mod2CTxt(600, 36, 'quantum verdict', 12, c2C.teal, 'middle', '700'))
  p.push(mod2CTxt(610, 56, 'ejection < 10⁻⁹ s', 12.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CDot(585, 183, c2C.teal, 4.5))
  p.push(mod2CArrow(588, 178, 638, 128, c2C.teal, 2.4))
  p.push(mod2CTxt(640, 120, 'e⁻ out:', 11, c2C.tealInk, 'end', '700'))
  p.push(mod2CTxt(640, 134, 'K_max = 0.200 eV', 11, c2C.tealInk, 'end', '700'))
  return mod2CSvg(720, 250, 'The time-lag clock pair: the classical wave theory needs 3.23 hours for one atom to gather the work function, while quantum ejection is observed within a nanosecond', p)
}

/* Body fig 4 — the wave-vs-photon verdict scoreboard (the five failures) */
const mod2CFig4 = (): string => {
  const p: string[] = []
  p.push(mod2CRect(28, 34, 664, 232, c2C.white, c2C.ink, 2))
  p.push(mod2CRect(28, 34, 664, 26, c2C.panelA, 'none', 0))
  p.push(mod2CRect(248, 34, 5, 232, c2C.red, 'none', 0))
  p.push(mod2CRect(498, 34, 5, 232, c2C.teal, 'none', 0))
  p.push(mod2CTxt(139, 51, 'THE FAILURE', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(373, 51, 'THE WAVE THEORY SAYS', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(604, 51, 'THE PHOTON ANSWERS', 11.5, c2C.tealInk, 'middle', '700'))
  const seps = [60, 101, 142, 183, 224]
  for (const y of seps) p.push(mod2CLine(28, y, 692, y, c2C.sep, 1.4))
  const rows: Array<[string[], string[], string[]]> = [
    [['a threshold frequency', 'exists at all'], ['any frequency works', 'if only it is bright enough'], ['below f₀ nothing,', 'however bright, ever']],
    [['intensity must not set', 'the electron energy'], ['a brighter wave carries', 'more energy per electron'], ['K_max reads hf alone,', 'blind to intensity']],
    [['the time-lag'], ['3.23 h for one atom', 'to gather the toll'], ['instant ejection,', '< 10⁻⁹ s']],
    [['what brightness buys'], ['faster electrons'], ['more electrons,', 'same energy each']],
    [['no ejection below f₀', '— ever'], ['patience should', 'eventually pay'], ['never: hf < φ', 'cannot pay the toll']],
  ]
  const centers = [80.5, 121.5, 162.5, 203.5, 244.5]
  rows.forEach(([a, b, c], i) => {
    const y = centers[i]
    const line = (arr: string[]): number => (arr.length === 2 ? -8 : 0)
    a.forEach((t, k) => p.push(mod2CTxt(139, y + line(a) + k * 16 + 4, t, 11.5, c2C.ink, 'middle', '600')))
    b.forEach((t, k) => p.push(mod2CTxt(373, y + line(b) + k * 16 + 4, t, 11, c2C.red, 'middle', '600')))
    c.forEach((t, k) => p.push(mod2CTxt(604, y + line(c) + k * 16 + 4, t, 11, c2C.teal, 'middle', '600')))
  })
  p.push(mod2CTxt(360, 288, 'the census the photon hypothesis answers in one line: K_max = hf − φ', 12, c2C.orange, 'middle', '700'))
  return mod2CSvg(720, 300, 'The wave-versus-photon verdict scoreboard listing the five failures of the wave theory and the one-line photon answer to each', p)
}

/* Body fig 5 — brightness buys count, not speed */
const mod2CFig5 = (): string => {
  const p: string[] = []
  p.push(mod2CTxt(360, 26, 'BRIGHTNESS BUYS COUNT, NOT SPEED', 13.5, c2C.tealInk, 'middle', '700'))
  // LEFT: the dim beam
  p.push(mod2CRect(60, 180, 240, 20, c2C.panelB, c2C.ink, 2))
  p.push(mod2CTxt(180, 222, 'sodium, λ = 400 nm', 11, c2C.tealInk))
  p.push(mod2CTxt(64, 58, 'dim beam', 11.5, c2C.amber, 'start', '700'))
  for (const [x1, y1, x2, y2] of [[80, 70, 130, 175], [145, 62, 185, 175], [205, 72, 240, 175]] as Array<[number, number, number, number]>) {
    p.push(mod2CArrow(x1, y1, x2, y2, c2C.amber, 2.2))
  }
  p.push(mod2CDot(262, 175, c2C.teal, 4.5))
  p.push(mod2CArrow(266, 170, 312, 118, c2C.teal, 2.4))
  p.push(mod2CTxt(316, 112, 'K_max = 0.820 eV', 11.5, c2C.tealInk, 'end', '700'))
  // RIGHT: the bright beam, same colour
  p.push(mod2CRect(420, 180, 240, 20, c2C.panelB, c2C.ink, 2))
  p.push(mod2CTxt(540, 222, 'sodium, λ = 400 nm', 11, c2C.tealInk))
  p.push(mod2CTxt(424, 50, 'same λ, 8× brighter', 11.5, c2C.orange, 'start', '700'))
  for (const [x1, y1, x2, y2] of [[432, 66, 462, 175], [470, 58, 500, 175], [508, 64, 538, 175], [546, 56, 576, 175], [584, 62, 614, 175], [622, 68, 646, 175], [560, 92, 590, 175]] as Array<[number, number, number, number]>) {
    p.push(mod2CArrow(x1, y1, x2, y2, c2C.orange, 2))
  }
  for (const x of [566, 596, 626]) {
    p.push(mod2CDot(x, 175, c2C.teal, 4.5))
    p.push(mod2CArrow(x + 4, 170, x + 44, 124, c2C.teal, 2.2))
  }
  p.push(mod2CTxt(660, 112, 'K_max = 0.820 eV', 11.5, c2C.tealInk, 'end', '700'))
  p.push(mod2CTxt(660, 126, 'unchanged', 10.5, c2C.teal, 'end', '700'))
  // the centre verdict
  p.push(mod2CTxt(360, 106, 'same colour', 11.5, c2C.mid))
  p.push(mod2CTxt(360, 126, '⇒ same energy each', 12, c2C.ink, 'middle', '700'))
  p.push(mod2CTxt(360, 146, 'brightness buys electrons per second', 10.5, c2C.mid))
  return mod2CSvg(720, 240, 'Two beams of the same 400 nanometre colour on sodium: the eight-times brighter beam ejects more electrons per second but the maximum kinetic energy stays 0.820 electronvolts on both sides', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (embedded inside exercise `figures` arrays)        */
/* ------------------------------------------------------------------ */

/* Sol fig 1 — the lambda_0 conversion machine */
const mod2CSol1 = (): string => {
  const p: string[] = []
  p.push(mod2CRect(30, 55, 160, 50, c2C.panelA, c2C.amber, 2))
  p.push(mod2CTxt(110, 78, 'hc', 13, c2C.ink, 'middle', '700'))
  p.push(mod2CTxt(110, 95, '1239.84 eV·nm', 11.5, c2C.amber, 'middle', '700'))
  p.push(mod2CArrow(190, 80, 238, 80, c2C.ink, 2.2))
  p.push(mod2CTxt(214, 70, '÷ φ', 12, c2C.ink, 'middle', '700'))
  p.push(mod2CRect(238, 55, 192, 50, c2C.white, c2C.teal, 2))
  p.push(mod2CTxt(334, 78, "φ = the metal's toll", 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(334, 95, 'in electronvolts', 10.5, c2C.mid))
  p.push(mod2CArrow(430, 80, 478, 80, c2C.ink, 2.2))
  p.push(mod2CTxt(454, 70, 'λ₀', 12, c2C.teal, 'middle', '700'))
  p.push(mod2CRect(478, 55, 172, 50, c2C.panelA, c2C.teal, 2))
  p.push(mod2CTxt(564, 78, 'λ₀ = 1239.84/φ nm', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(564, 95, 'the opening line', 10.5, c2C.mid))
  p.push(mod2CTxt(340, 130, 'worked: Zn — 1239.84 ÷ 4.30 = 288.34 nm (ultraviolet)', 11.5, c2C.orange, 'middle', '700'))
  p.push(mod2CTxt(340, 148, 'worked: Cs — 1239.84 ÷ 1.90 = 652.55 nm (deep red)', 11.5, c2C.orange, 'middle', '700'))
  return mod2CSvg(680, 165, 'The threshold-wavelength conversion machine: divide the constant hc equal to 1239.84 electronvolt nanometres by the work function in electronvolts to obtain the threshold wavelength in nanometres', p)
}

/* Sol fig 2 — the 650-nm verdict line against the seven gates */
const mod2CSol2 = (): string => {
  const p: string[] = []
  const x0 = 64, scale = 24, base = 200
  p.push(mod2CTxt(340, 24, 'THE 650-NM VERDICT LINE', 12.5, c2C.tealInk, 'middle', '700'))
  const rows = [48, 72, 96, 120, 144, 168, 192]
  PHI2C.forEach(([m, phi, col], i) => {
    const w = phi * scale
    p.push(mod2CRect(x0, rows[i], w, 17, col === c2C.red ? c2C.panelB : c2C.panelA, col, 1.8))
    p.push(mod2CTxt(x0 - 8, rows[i] + 13, m, 10.5, c2C.ink, 'end', '700'))
    p.push(mod2CTxt(x0 + w + 6, rows[i] + 13, col === c2C.teal && m === 'Cs' ? 'in — 0.007 eV spare' : 'out', 10, m === 'Cs' ? c2C.teal : c2C.red, 'start', '700'))
  })
  const yLine = base - E650 * scale // 1.907 eV
  p.push(mod2CLine(62, yLine, 620, yLine, c2C.orange, 2.4, '8 5'))
  p.push(mod2CTxt(620, yLine - 7, 'E(650 nm) = 1.907 eV', 11, c2C.orange, 'end', '700'))
  // the eV axis
  p.push(mod2CLine(x0, 214, x0 + 168, 214, c2C.ink, 1.8))
  for (let v = 0; v <= 7; v++) {
    p.push(mod2CLine(x0 + v * scale, 214, x0 + v * scale, 219, c2C.mid, 1.2))
    p.push(mod2CTxt(x0 + v * scale, 230, `${v}`, 9, c2C.mid))
  }
  p.push(mod2CTxt(252, 230, 'φ (eV)', 9.5, c2C.mid, 'start'))
  // the zoom bubble on the Cs gap
  p.push(mod2CLine(112, 154, 376, 106, c2C.orange, 1.2, '4 4'))
  p.push(`<circle cx="420" cy="90" r="46" fill="${c2C.white}" stroke="${c2C.orange}" stroke-width="2"/>`)
  p.push(mod2CTxt(415, 66, '1.907 eV', 10.5, c2C.orange, 'middle', '700'))
  p.push(mod2CLine(385, 74, 445, 74, c2C.orange, 2.2))
  p.push(mod2CTxt(415, 90, '0.007 eV', 10.5, c2C.orange, 'middle', '700'))
  p.push(mod2CLine(385, 98, 445, 98, c2C.teal, 2.2))
  p.push(mod2CTxt(415, 114, 'Cs: 1.90', 10.5, c2C.teal, 'middle', '700'))
  p.push(mod2CTxt(340, 248, 'only caesium clears the bar — by 0.007 eV', 11.5, c2C.orange, 'middle', '700'))
  return mod2CSvg(680, 250, 'The 650-nanometre photon energy line at 1.907 electronvolts drawn across the seven work-function bars: only caesium stays under the line, with a zoom bubble showing the 0.007 electronvolt margin', p)
}

/* Sol fig 3 — the lag arithmetic on a logarithmic clock */
const mod2CSol3 = (): string => {
  const p: string[] = []
  p.push(mod2CTxt(340, 30, 'P_atom = 1.0×10⁻³ W m⁻² × 3.1416×10⁻²⁰ m² = 3.1416×10⁻²³ W', 11, c2C.ink, 'middle', '600'))
  p.push(mod2CTxt(340, 50, 't = φ ÷ P = 3.653×10⁻¹⁹ J ÷ 3.1416×10⁻²³ W = 1.163×10⁴ s = 3.23 h', 11, c2C.ink, 'middle', '600'))
  const tX = (t: number): number => 50 + ((Math.log10(t) + 9) / 14) * 590 // 1e-9 .. 1e5 s
  p.push(mod2CArrow(44, 120, 646, 120, c2C.ink, 2))
  for (let d = -9; d <= 5; d++) {
    const x = tX(Math.pow(10, d))
    p.push(mod2CLine(x, 120, x, 126, c2C.mid, 1.2))
    const sup = '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'
    const digits = Math.abs(d).toString().split('').map((ch) => sup[Number(ch)]).join('')
    p.push(mod2CTxt(x, 142, d < 0 ? `10${sup[0]}${digits}` : `10${digits}`, 9, c2C.mid))
  }
  p.push(mod2CTxt(345, 160, 'time gathering the toll (s) — log axis', 10, c2C.mid))
  p.push(mod2CDot(tX(1e-9), 120, c2C.teal, 5))
  p.push(mod2CTxt(68, 96, 'quantum observed', 10, c2C.teal, 'middle', '700'))
  p.push(mod2CTxt(68, 108, '< 10⁻⁹ s', 10.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CDot(tX(1.163e4), 120, c2C.red, 5))
  p.push(mod2CTxt(598, 96, 'classical prediction', 10, c2C.red, 'middle', '700'))
  p.push(mod2CTxt(598, 108, '1.163×10⁴ s = 3.23 h', 10.5, c2C.red, 'middle', '700'))
  p.push(mod2CArrow(60, 178, 592, 178, c2C.red, 2))
  p.push(mod2CArrow(592, 178, 60, 178, c2C.red, 2))
  p.push(mod2CTxt(326, 196, 'a miss of more than 10¹³', 12, c2C.red, 'middle', '700'))
  return mod2CSvg(680, 200, 'The classical time-lag arithmetic on a logarithmic time axis: the atom gathers 3.1416 times ten to the minus 23 watts, needing 3.23 hours against an observed lag below a nanosecond', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonMod2C: Lesson = {
  id: 'mod-work-functions',
  number: '2.3',
  title: 'Work Functions',
  concepts: [
    'work function φ', 'threshold frequency f₀', 'threshold wavelength λ₀', 'seven-metal register',
    '650-nm verdict', 'time-lag census', 'intensity independence', "Einstein's photoelectric equation",
  ],
  objectives: [
    'define the work function φ as the per-metal escape toll and read the seven-metal register with confidence',
    'convert any work function into its threshold wavelength through λ₀ = hc/φ = 1239.84/φ(eV) nm',
    'run the ejection verdict for any wavelength against the register, including the 650-nm scan where only caesium passes',
    'prove why no intensity however large can eject electrons below the threshold frequency',
    'reproduce the classical time-lag census (3.23 hours against an observed nanosecond) and the five failures it belongs to',
    'answer all five failures with the single line K_max = hf − φ',
  ],
  prerequisites: ['mod-einsteins-equation'],
  sources: ['codata-2018', 'einstein-1905', 'ap-physics-2-ced'],
  blocks: [
    { kind: 'heading', text: 'The Toll at the Surface' },
    { kind: 'para', text: 'Picture one electron in the outermost skin of a metal. It is not free: the positive lattice of ions holds it with electrostatic forces from every side, and the surface is the last boundary it must cross. To leave the metal, the electron must pay an energy price — the least energy that lifts it from the Fermi sea of the metal to a state of rest just outside the surface. That price is set by the metal itself, by the kind of atoms in the lattice, by the way they pack, and by the state of the surface on that day. Physics names the price the **work function**, written $\\phi$, and measures it in electronvolts. One electronvolt is the kinetic energy an electron gains falling through one volt: $1\\ \\text{eV} = 1.602176634\\times10^{-19}\\ \\text{J}$, exact by the 2019 SI. The work function is the toll booth of the photoelectric effect: no electron crosses without paying it.' },
    { kind: 'para', text: 'Lesson 2.2 built the other half of the story. Einstein\u2019s 1905 proposal — that light of frequency $f$ travels as quanta each carrying $E = hf$ — turned the photoelectric equation into a single line: $K_{\\text{max}} = hf - \\phi$. The photon brings the payment $hf$; the metal charges the fixed toll $\\phi$; whatever remains becomes the electron\u2019s kinetic energy outside, and the fastest escaping electron carries the maximum of it, $K_{\\text{max}}$. That one line is the whole machinery of this lesson. What the lesson adds is the metal\u2019s side of the ledger: the actual numbers of $\\phi$ for seven real metals, the threshold each number implies, the verdicts those thresholds hand down on particular wavelengths, and the five-question census in which the wave theory of light fails and the photon hypothesis answers everything at once.' },
    { kind: 'para', text: 'Two derived quantities organise everything. Since the photon payment is $hf$, ejection demands $hf \\ge \\phi$, so there is a **threshold frequency** $f_0 = \\phi/h$: below it, no photon can pay the toll, and above it every photon can. The same statement on the wavelength side gives a **threshold wavelength** $\\lambda_0 = hc/\\phi$ — the longest wavelength that still opens the metal for business. These are not approximations or trends; they are exact rearrangements of the one equation, and every register entry in this lesson reproduces them to the pinned decimals. When you can read a metal\u2019s $\\phi$, you can read its $f_0$ and its $\\lambda_0$ without any further physics — the conversions are arithmetic, and the arithmetic is where exam marks live.' },
    { kind: 'para', text: 'A word of honesty before the register opens. The work function is a *surface* property, and real surfaces are never the ideal diagrams of textbooks: different crystal faces of the same metal expose different atomic arrangements, adsorbed gas layers shift the price by tenths of an electronvolt, and oxide films shift it further. Registers therefore quote clean-surface values with an honest spread. We pin the textbook set — the seven metals of the next section — and quote the spreads where they matter (silver and caesium carry the widest). The physics is unaffected: whatever the surface paid on the day of measurement, the photon either brings more than that price or it does not.' },
    { kind: 'callout', tone: 'definition', title: 'Work function', text: 'A metal\u2019s work function $\\phi$ is said to be the minimum energy that must be supplied to free an electron from that metal\u2019s surface — the least payment that releases one electron from rest inside to rest just outside. Thus $hf_0 = \\phi$: light of frequency $f_0$ pays exactly the toll, light of lower frequency never can. $\\phi$ is measured in electronvolts and is a property of the surface, not of the light.' },
    { kind: 'terms', items: [
      { term: 'work function φ', def: 'the minimum energy needed to free an electron from a given metal surface; a fixed per-metal price measured in electronvolts, set by the lattice and the condition of the surface' },
      { term: 'threshold frequency f₀', def: 'the minimum light frequency that can eject electrons from a metal, $f_0 = \\phi/h$: below f₀ no ejection occurs at any intensity, above it every photon pays the toll with kinetic energy to spare' },
      { term: 'threshold wavelength λ₀', def: 'the longest wavelength that still ejects electrons from a metal, $\\lambda_0 = hc/\\phi$ — the metal\u2019s opening line in the spectrum; wavelengths longer than λ₀ are closed for business' },
      { term: 'electronvolt (eV)', def: 'the energy an electron gains through a potential difference of one volt: 1 eV = 1.602176634×10⁻¹⁹ J exactly; the natural unit for work functions because the register spans 1.90 to 6.35 eV' },
      { term: 'photocathode', def: 'the photosensitive metal surface in a photocell from which electrons are ejected; caesium and caesium-coated surfaces are chosen precisely because their low toll opens in the visible and near-infrared' },
      { term: 'surface sensitivity', def: 'the dependence of the measured work function on the state of the surface — crystal face, adsorbed gases, oxide layers — the reason registers quote spreads such as Ag 4.26–4.73 eV and Cs 1.90–2.14 eV' },
    ] },
    { kind: 'heading', text: 'The Seven-Metal Register' },
    { kind: 'para', text: 'The examiners\u2019 working set contains seven metals, and the register reads like a leaderboard of escape prices. At the cheap end sits **caesium** at $\\phi = 1.90$ eV — the toll so low that ordinary red light can pay it, which is exactly why real photocathodes are caesium-coated. Its alkali cousins follow almost on top of one another: **sodium** at 2.28 eV and **potassium** at 2.29 eV, separated by one hundredth of an electronvolt — a near-tie that will matter when we order threshold wavelengths. Then a wide gulf, and the engineering metals: **silver** at 4.26 eV, **zinc** at 4.30 eV, **copper** at 4.70 eV. Finally the most reluctant surface in the set, **platinum** at 6.35 eV, whose toll is more than three times caesium\u2019s: $6.35/1.90 = 3.34$, so a platinum surface demands photons with 3.34 times the energy before the first electron can leave.' },
    { kind: 'figure', caption: 'The seven-metal work-function register as bars: caesium, sodium and potassium carry tolls near 2 eV (and open in the visible), silver, zinc and copper sit near 4–5 eV, and platinum at 6.35 eV is the most reluctant surface in the set — three and a third times the price of caesium.', svg: mod2CFig1() },
    { kind: 'para', text: 'Each entry in the register implies a threshold frequency and a threshold wavelength, and the full table is worth keeping in one view because every verdict question in the exercises is answered from it. The frequency column $f_0 = \\phi e/h$ follows from $hf_0 = \\phi$ with $\\phi$ converted to joules; the wavelength column $\\lambda_0 = hc/\\phi$ is the same statement through $\\lambda = c/f$, with the product $hc = 1239.841984\\ \\text{eV·nm}$ doing the conversion in one division. Notice how the alkali trio\u2019s thresholds land inside or near the visible band while the engineering metals\u2019 thresholds hide in the ultraviolet — the pattern the next figure makes visible.' },
    { kind: 'table', caption: 'The pinned seven-metal register: work function, threshold frequency and threshold wavelength (clean-surface textbook values, hc = 1239.84 eV·nm).', head: ['metal', 'φ (eV)', 'f₀ (10¹⁴ Hz)', 'λ₀ (nm)', 'where it opens'], rows: [
      ['Cs', '1.90', '4.594', '652.55', 'visible — deep red'],
      ['Na', '2.28', '5.513', '543.79', 'visible — green'],
      ['K', '2.29', '5.537', '541.42', 'visible — green'],
      ['Ag', '4.26', '10.301', '291.09', 'ultraviolet'],
      ['Zn', '4.30', '10.397', '288.34', 'ultraviolet'],
      ['Cu', '4.70', '11.365', '263.80', 'ultraviolet'],
      ['Pt', '6.35', '15.354', '195.25', 'deep ultraviolet'],
    ] },
    { kind: 'para', text: 'Reading the table is reading the physics. The three metals that open in the visible are precisely the three cheap ones: caesium\u2019s 652.55 nm threshold sits in the deep red, and sodium and potassium open at 543.79 and 541.42 nm — two green lines only 2.37 nm apart, a reminder that potassium\u2019s slightly *higher* toll (2.29 against 2.28 eV) buys a slightly *shorter* opening wavelength. Silver, zinc, copper and platinum demand wavelengths so short the visible band cannot supply them: their thresholds at 195–291 nm live in the ultraviolet, which is why a zinc plate in ordinary daylight stays silent and why the classic classroom demonstrations of the effect use zinc under ultraviolet lamps, not under torches.' },
    { kind: 'callout', tone: 'warn', title: 'Measured φ depends on the surface condition', text: 'The register quotes clean-surface values, but a measured work function moves with the crystal face exposed, with adsorbed gases and with oxide films. The honest spreads are wide: silver runs from 4.26 to 4.73 eV across registers, caesium from 1.90 to 2.14 eV. The spread shifts the threshold wavelength with it — silver\u2019s λ₀ runs from 291.09 nm down to 262.12 nm — but it never changes the structure of the physics: for whichever φ your surface carries that day, λ₀ = 1239.84/φ and the verdicts below follow. In numerical answers, use the register value you are given; never average the spread.' },
    { kind: 'heading', text: "Threshold Wavelengths: Each Metal's Opening Line" },
    { kind: 'para', text: 'The threshold wavelength deserves its own derivation, short as it is, because it is the quantity that connects the register to the spectrum. The argument is one chain of equalities with a single physical input: at the threshold, an electron leaves with *nothing to spare*.' },
    { kind: 'derivation', title: 'The threshold wavelength from the toll', statement: 'At threshold the fastest ejected electron has zero kinetic energy, so the photon payment exactly covers the toll.', steps: [
      { label: 'Start from Einstein\u2019s equation', formula: 'K_{\\text{max}} = hf - \\phi', explanation: 'the photon brings hf, the metal charges φ, and the electron keeps the remainder as kinetic energy.' },
      { label: 'Set K_max = 0', formula: 'hf_0 = \\phi', explanation: 'at the threshold frequency the fastest electron leaves with zero kinetic energy — the payment matches the toll exactly.' },
      { label: 'Solve for the frequency', formula: 'f_0 = \\frac{\\phi}{h}', explanation: 'with φ in joules; in electronvolts the same line reads f₀ = φ(eV) × e/h, and e/h = 2.41799×10¹⁴ Hz per eV.' },
      { label: 'Convert to wavelength', formula: '\\lambda_0 = \\frac{c}{f_0} = \\frac{hc}{\\phi}', explanation: 'the wavelength of a photon whose energy is exactly the toll — the longest wavelength that still opens the metal.' },
      { label: 'Insert the pinned constant', formula: '\\lambda_0(\\text{nm}) = \\frac{1239.84}{\\phi(\\text{eV})}', explanation: 'because hc = 1239.841984 eV·nm for the exact 2019-SI constants h and c; one division turns any register entry into its opening line.' },
    ], result: '$\\lambda_0 = hc/\\phi$ — with hc = 1239.84 eV·nm, the threshold wavelength in nanometres is 1239.84 divided by the work function in electronvolts.' },
    { kind: 'para', text: 'The formula carries an immediate structural consequence: $\\lambda_0$ runs **inverse** to $\\phi$. Double the toll, halve the opening wavelength. The register\u2019s ordering of thresholds is therefore the exact reverse of its ordering of work functions: $\\lambda_0$ descends as Cs (652.55), Na (543.79), K (541.42), Ag (291.09), Zn (288.34), Cu (263.80), Pt (195.25) nm, while $\\phi$ climbs 1.90, 2.28, 2.29, 4.26, 4.30, 4.70, 6.35 eV. Platinum\u2019s toll being 3.34 times caesium\u2019s forces its opening line to 652.55/3.34 ≈ 195 nm — and indeed 1239.84/6.35 = 195.25 nm. One division, verified across the whole register, is the kind of check that costs thirty seconds in an exam and catches every slip.' },
    { kind: 'figure', caption: 'The seven threshold wavelengths laid on one wavelength axis against the visible band: caesium opens at deep-red 652.55 nm, sodium and potassium open almost together in the green, and silver, zinc, copper and platinum keep their gates shut until the ultraviolet arrives.', svg: mod2CFig2() },
    { kind: 'para', text: 'The strip makes the near-tie and the gulf visible at once. Sodium and potassium open within 2.4 nm of each other — indistinguishable to anything but a good monochromator — while caesium\u2019s gate sits 109 nm further down the spectrum, in a region where cheap red and near-infrared photons already pay. On the ultraviolet side the four engineering metals cluster: silver and zinc open within 3 nm of each other (291.09 against 288.34), copper 25 nm shorter, platinum alone down at 195.25 nm. A wavelength axis drawn once is worth a page of prose: you can see, without any arithmetic, which lamps can drive which metals.' },
    { kind: 'example', title: 'Find the threshold wavelength of zinc and of caesium, and state where each sits in the spectrum.', steps: [
      'Sol. Split the two metals; the machinery is one division each.',
      'Take hc in the exam-friendly unit: hc = 1239.84 eV·nm (the exact 2019-SI product, rounded).',
      'Now, zinc: λ₀ = 1239.84/4.30 = 288.34 nm — shortward of the 380 nm violet edge, so zinc opens in the ultraviolet and stays shut under visible light.',
      'Now, caesium: λ₀ = 1239.84/1.90 = 652.55 nm — longward of 620 nm, deep in the red, so cheap red photons already pay the toll.',
      'Check the inverse law: caesium\u2019s toll is 4.30/1.90 = 2.26 times zinc\u2019s, and 288.34/652.55 = 1/2.26 — the halves agree.',
      'Hence Zn opens at 288.34 nm (ultraviolet) and Cs at 652.55 nm (deep red) — and the check certifies both divisions at once.',
    ], answer: 'λ₀(Zn) = 288.34 nm, ultraviolet; λ₀(Cs) = 652.55 nm, deep red — the inverse law ties the two answers together' },
    { kind: 'heading', text: 'The 650-Nanometre Verdict' },
    { kind: 'para', text: 'Verdict questions are the exam\u2019s favourite way to test this material, and the 650 nm scan is the classic. Deep-red light of wavelength 650 nm carries a photon energy of $E = 1239.84/650 = 1.907$ eV. Now walk down the register and compare that single number with each toll in turn. Caesium charges 1.90 eV — the photon carries 1.907, so it pays with 0.007 eV to spare, and the escaping electrons have $K_{\\text{max}} = 1.907 - 1.90 = 0.007$ eV: a whisper of an electron, but an ejection. Sodium charges 2.28 eV — the payment falls short by 0.214 eV, and no electron leaves. Potassium charges 2.29 eV — short by 0.383 eV, silence. Silver, zinc, copper and platinum are short by 2.35 to 4.44 eV — not a verdict, a non-starter. One photon energy, seven comparisons, one survivor.' },
    { kind: 'para', text: 'The margin is worth savouring because it is so small. Caesium clears the 650-nm bar by 0.007 eV out of 1.907 — three parts in a thousand. Had the register quoted the high end of caesium\u2019s honest spread, 2.14 eV, the photon at 1.907 eV would *fail* there too: 650-nm light ejects from caesium at the low-spread value and cannot at the high-spread one. That is not a contradiction; it is surface sensitivity doing exactly what the definition says. The lesson: when a question pins a register value, judge against that value and nothing else — the margin arithmetic is the answer.' },
    { kind: 'example', title: 'A 650-nm beam falls in turn on each of the seven register metals. Which of them eject electrons, and what is the maximum kinetic energy where ejection occurs?', steps: [
      'Sol. Split the work: one photon energy, then seven comparisons.',
      'Take the photon energy: E(650 nm) = 1239.84/650 = 1.907 eV — the payment on offer for every surface.',
      'Now, the scan: Cs charges 1.90 eV (1.90 < 1.907 — pays, with 0.007 eV spare); Na charges 2.28 (short by 0.214); K charges 2.29 (short by 0.383); Ag 4.26, Zn 4.30, Cu 4.70 and Pt 6.35 all fall short by more than the whole payment.',
      'So, the verdict: only caesium ejects — sodium and potassium miss, and the engineering metals never even reach the question.',
      'Now, the kinetic energy where ejection occurs: K_max(Cs) = 1.907 − 1.90 = 0.007 eV, the tiniest surplus in the register.',
      'Hence one survivor — Cs, with K_max = 0.007 eV — and every other metal of the register stays silent at 650 nm.',
    ], figures: [{ svg: mod2CSol2(), caption: 'The verdict line: the 650-nm photon energy 1.907 eV drawn across the seven work-function gates — only the caesium bar stays under the line, by 0.007 eV.' }], answer: 'only Cs ejects (1.90 < 1.907), with K_max = 0.007 eV; Na and K miss by 0.214 and 0.383 eV and the four UV metals never open' },
    { kind: 'para', text: 'The same scan answers a design question that photograph detectors and solar-eye devices answer daily: which surface works at which wavelength? A detector for 650-nm light needs a photocathode with $\\phi < 1.907$ eV, and in our register exactly one metal qualifies. Push the wavelength shorter and the eligible set widens: at 543 nm the photon carries 2.283 eV, so sodium just opens along with caesium; at 400 nm (3.100 eV) sodium, potassium and caesium all work, and by 200 nm (6.199 eV) every metal in the register including platinum pays out. The eligible set is a pure consequence of one inequality, $1239.84/\\lambda > \\phi$, run seven times.' },
    { kind: 'heading', text: 'Brighter Is Not Deeper' },
    { kind: 'para', text: 'Now the question students get wrong most often: what does brightness buy? Consider sodium under 600-nm red light. The photon energy is $1239.84/600 = 2.066$ eV; the toll is 2.28 eV; the payment falls short by 0.214 eV. Can we force an ejection by turning the lamp up — ten times, a thousand times, a searchlight? No. Brightness multiplies the *number* of photons arriving per second, never the energy *of* each photon. Every 600-nm photon arrives with 2.066 eV, and 2.066 < 2.28: each one individually fails to pay, and a queue of failed payments is still failed. A sodium surface under 600-nm light — however bright — ejects nothing, forever.' },
    { kind: 'para', text: 'The point repays a second statement in wave language, because the wave theory predicts exactly the opposite. In Maxwell\u2019s picture the light wave\u2019s energy is spread smoothly over the beam, and a brighter beam pumps energy into an electron faster; given enough brightness, the electron should gather the toll and leave, whatever the colour. The photon picture draws the line where the wave theory cannot: the toll is charged **per electron, per event**, and the paying unit is one photon whose whole energy arrives at once. Colour — frequency — sets what each payment is worth; brightness sets how many payments arrive. The two dials never mix.' },
    { kind: 'figure', caption: 'The intensity experiment on one sodium surface at fixed 400-nm colour: the eight-times brighter beam delivers eight times more photons, hence eight times more ejected electrons per second — but every electron still leaves with exactly the same maximum kinetic energy of 0.820 eV, because every photon still brings 3.100 eV and the toll is still 2.28 eV.', svg: mod2CFig5() },
    { kind: 'para', text: 'Above threshold, then, brightness has a precise and limited job. At 400 nm on sodium, each photon carries 3.100 eV and leaves 0.820 eV for the electron after the toll: doubling the lamp doubles the photon flux, hence doubles the number of electrons per second and the photocurrent — while the *fastest* electron still leaves with 0.820 eV, the *stopping potential* still reads 0.820 V, and the threshold stays exactly where it was. Brighter light is a wider gate with the same exit speed. Any exam answer that lets intensity touch $K_{\\text{max}}$, $V_s$ or $f_0$ has mixed the two dials, and the marker will catch it.' },
    { kind: 'callout', tone: 'warn', title: 'No intensity can buy an ejection', text: 'Below the threshold frequency, no intensity however large — searchlight, laser array, solar surface — ejects a single electron, because each photon individually carries less than the toll. Above threshold, intensity multiplies the electron count and never the electron energy. The common exam trap asserts that brighter light means faster electrons: it is the wave theory\u2019s answer, and it is wrong by exactly the experiment Millikan and Lenard made famous.' },
    { kind: 'heading', text: 'The Wave Theory\u2019s Five Failures' },
    { kind: 'para', text: 'By 1905 the experimental photoelectric record contained a census of facts, and the wave theory of light — complete, victorious Maxwellian wave theory — answered every one of them wrongly. The census is worth assembling in full, because it is the cleanest example in physics of a theory failing on every observable at once, and because the photon hypothesis will erase the whole list with a single line. The classical setup is this: a light wave of intensity $I$ falls on a metal; its energy is spread continuously over the wavefront; an electron at the surface absorbs wave energy continuously until it has gathered the work function, whereupon it leaves. Predict what that picture says, then read what experiment says.' },
    { kind: 'para', text: 'The classical prediction of the time-lag is the loudest failure, and it can be computed from the census\u2019s own numbers. Take a dim but honest lamp delivering $I = 1.0\\times10^{-3}\\ \\text{W m}^{-2}$ on a sodium photocell, and let one surface atom present its classical cross-section: a circle of radius one angstrom, area $A = \\pi(10^{-10})^2 = 3.1416\\times10^{-20}\\ \\text{m}^2$. The wave delivers to that atom the power $P = IA = 3.1416\\times10^{-23}\\ \\text{W}$ — twenty-three orders of magnitude less than a watt. The toll is $\\phi = 2.28$ eV $= 3.653\\times10^{-19}$ J. The gathering time is the division $t = \\phi/P = 1.163\\times10^{4}$ s: **3.23 hours** of continuous arrival before the first electron can leave. Experiment sees the first electrons in less than a nanosecond — the classical prediction misses by more than thirteen orders of magnitude.' },
    { kind: 'derivation', title: 'The classical time-lag census', statement: 'One atom of area π(10⁻¹⁰)² = 3.1416×10⁻²⁰ m² gathers wave energy under I = 1.0×10⁻³ W m⁻² until it holds the work function of sodium.', steps: [
      { label: 'The atom\u2019s share of the wave', formula: 'P = IA = 1.0\\times10^{-3} \\times 3.1416\\times10^{-20}', explanation: 'the wave spreads its power smoothly, so the atom collects only the power falling on its own cross-section: 3.1416×10⁻²³ W.' },
      { label: 'The toll in joules', formula: '\\phi = 2.28\\ \\text{eV} = 2.28 \\times 1.602176634\\times10^{-19} = 3.653\\times10^{-19}\\ \\text{J}', explanation: 'the sodium work function converted with the exact elementary charge.' },
      { label: 'Divide toll by power', formula: 't = \\frac{\\phi}{P} = \\frac{3.653\\times10^{-19}}{3.1416\\times10^{-23}} = 1.163\\times10^{4}\\ \\text{s}', explanation: 'the classical gathering time — hours, because the atom intercepts so little of a smooth wave.' },
      { label: 'Convert and compare', formula: '1.163\\times10^{4}\\ \\text{s} = 3.23\\ \\text{h}, \\quad \\text{observed} < 10^{-9}\\ \\text{s}', explanation: 'the ratio 1.163×10⁴ / 10⁻⁹ ≈ 10¹³: the prediction is wrong by more than thirteen orders of magnitude — among the largest misses in the history of measurement.' },
    ], result: 'The wave theory demands 1.163×10⁴ s = 3.23 hours for the first ejection; observation shows less than 10⁻⁹ s — a miss of more than 13 orders of magnitude.' },
    { kind: 'figure', caption: 'The time-lag clock pair: the classical wave theory needs 3.23 hours for one atom of sodium to gather the 3.653×10⁻¹⁹ J toll at 3.1416×10⁻²³ W, while the quantum picture ejects within a nanosecond of the first adequate photon\u2019s arrival — a miss of more than 13 orders of magnitude.', svg: mod2CFig3() },
    { kind: 'para', text: 'The lag is one failure; the census holds five, and each is fatal on its own. Listed in the order the experiments fixed them, and with the wave theory\u2019s own verdict against each:' },
    { kind: 'list', marker: 'roman', items: [
      '**A threshold frequency exists.** For every metal there is a frequency $f_0 = \\phi/h$ below which nothing is ejected, however bright the light and however long the wait. The wave theory knows no per-metal frequency floor: energy is energy, and a bright enough wave of any colour should eventually pay.',
      '**Intensity must not set the electron energy — and does not.** Experiment: brighter light of the same colour ejects *more* electrons, but never *faster* ones; $K_{\\text{max}}$ and the stopping potential are blind to intensity. The wave theory predicts the opposite: a brighter wave carries more amplitude, hence more energy per electron, hence faster ejections at higher energies.',
      '**The time-lag is missing.** As computed above, the classical gathering time for one atom under a dim lamp is 3.23 hours; observation shows ejection within $10^{-9}$ s — a miss of more than thirteen orders of magnitude. Real photoelectric devices fire instantly.',
      '**$K_{\\text{max}}$ depends on frequency, not intensity.** Experiment: change the colour, and the electron energy follows the frequency — the stopping-potential line versus frequency is straight with slope $h/e$. The wave theory ties electron energy to wave amplitude and has no use for frequency at all in setting it.',
      '**Below $f_0$, no ejection ever.** Not at any intensity, not after any patience: photons with $hf < \\phi$ simply cannot pay. The wave theory\u2019s continuous accumulation only needs *time*, so it must predict eventual ejection at any colour — and no amount of waiting has ever obliged.',
    ] },
    { kind: 'para', text: 'Set side by side, the two columns make the scale of the collapse plain. The wave theory fails on all five observables simultaneously — a threshold it cannot have, an intensity law backwards, a time-lag wrong by thirteen orders, an energy law with the wrong dial, and a refusal below threshold it cannot explain. No patch of Maxwell\u2019s theory fixes one failure without breaking another: smoothing the energy fixes the lag but kills the threshold; sharpening the threshold kills the intensity law. The census is not a list of anomalies waiting for a better wave model — it is the sound of a picture failing at its foundations.' },
    { kind: 'figure', caption: 'The wave-versus-photon verdict scoreboard: the five failures of the census, what the wave theory says about each, and the one-line answer the photon hypothesis gives — the whole collapse of the classical picture on one card.', svg: mod2CFig4() },
    { kind: 'heading', text: 'One Line Answers All Five' },
    { kind: 'para', text: 'Einstein\u2019s 1905 hypothesis is one sentence: light of frequency $f$ travels in quanta of energy $hf$, and photoemission is a single quantum paying a single toll for a single electron. Run the sentence against the census and watch every item fall. A threshold frequency exists because the payment is quantised: $hf \\ge \\phi$ is a genuine inequality, not a rate. Intensity counts photons and not their energy, so brightness multiplies the electron *count* and leaves $K_{\\text{max}} = hf - \\phi$ untouched — the intensity dial and the energy dial never mix. The time-lag collapses because no gathering is needed: the first photon that arrives *with* $hf \\ge \\phi$ delivers the whole toll at once, and under any real lamp such photons arrive within nanoseconds — the observed instant. The electron energy follows frequency because the payment $hf$ *is* the frequency. And below $f_0$, no photon ever carries enough, so no patience ever helps.' },
    { kind: 'para', text: 'Notice what the photon hypothesis did *not* do. It did not amend the wave theory — did not add a damping term, a surface layer, or a correction factor. It replaced the assumption that killed the wave theory everywhere at once: the assumption that light\u2019s energy spreads continuously through the beam. Restore the quantum, and the five failures turn out to be five consequences of one sentence. That is the shape of a scientific revolution at its best — not five repairs, but one idea that makes five repairs unnecessary. The same sentence carries the Compton shift and the photon momentum of the next lesson; the toll register of this lesson is simply where it first touched ground.' },
    { kind: 'callout', tone: 'theorem', title: 'Einstein\u2019s one-line census', text: 'One quantum pays one toll for one electron: $K_{\\text{max}} = hf - \\phi$. Hence: (i) $f_0 = \\phi/h$ — a hard threshold; (ii) brightness sets the electron count, never the electron energy; (iii) ejection is immediate when a paying photon arrives — no gathering, no lag; (iv) $K_{\\text{max}}$ tracks frequency because the payment is $hf$; (v) below $f_0$ every photon fails singly, so no intensity or patience ever ejects. Five observations, one line.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'JEE Main\u2019s dual-nature unit asks this lesson\u2019s questions almost verbatim: read a work function, convert to a threshold wavelength, judge ejection at a given wavelength, and explain why intensity cannot eject below threshold. NEET asks the register as ordering questions — which metal opens in the visible, which needs ultraviolet. AP Physics 2\u2019s quantum unit poses the five-failure census as explanation items: why the wave theory fails on threshold, on intensity, and on the time-lag. The numerical core is always the same two moves — $E = 1239.84/\\lambda$ and $K_{\\text{max}} = E - \\phi$ — run once per metal. Drill the register until the seven tolls and seven thresholds are recall, not derivation.' },
    { kind: 'formula', name: 'Einstein\u2019s photoelectric equation', latex: 'K_{\\text{max}} = hf - \\phi', note: 'the photon payment hf minus the metal\u2019s toll φ equals the fastest electron\u2019s kinetic energy outside — the one line behind the whole lesson' },
    { kind: 'formula', name: 'Threshold wavelength', latex: '\\lambda_0 = \\frac{hc}{\\phi} = \\frac{1239.84}{\\phi(\\text{eV})}\\ \\text{nm}', note: 'the metal\u2019s opening line: wavelengths longer than λ₀ cannot eject at any intensity' },
    { kind: 'formula', name: 'Threshold frequency', latex: 'f_0 = \\frac{\\phi}{h} = \\frac{\\phi(\\text{eV})}{4.1357\\times10^{-15}\\ \\text{eV·s}}', note: 'below f₀ nothing is ever ejected; e/h = 2.41799×10¹⁴ Hz per eV converts the register in one multiplication' },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'In the seven-metal register, which metal has the LOWEST work function and what is its value?',
        options: ['potassium, 2.29 eV', 'sodium, 2.28 eV', 'caesium, 1.90 eV', 'silver, 4.26 eV', 'platinum, 6.35 eV'],
        answer: 2,
        explain: 'Caesium carries the cheapest toll in the register at 1.90 eV — the reason real photocathodes are caesium-coated. Sodium (2.28) and potassium (2.29) are a near-tie just above it, silver\u2019s 4.26 eV is the cheapest of the engineering metals, and platinum\u2019s 6.35 eV is the most expensive surface in the set — the exact reverse of the ordering of threshold wavelengths.',
      },
      {
        q: 'The threshold wavelength of copper (φ = 4.70 eV) is closest to',
        options: ['195 nm', '288 nm', '653 nm', '264 nm', '544 nm'],
        answer: 3,
        explain: 'One division does it: λ₀ = 1239.84/4.70 = 263.80 nm, so 264 nm is the read. The distractors are the neighbours\u2019 thresholds: 288 nm is zinc\u2019s, 653 nm is caesium\u2019s and 544 nm is sodium\u2019s, while 195 nm belongs to the most expensive surface, platinum — mixing up the register is the trap this question exists to catch.',
      },
      {
        q: 'Five observations killed the wave theory of photoemission. Which statement below is NOT one of them?',
        options: ['no electrons emerge at all below the threshold frequency, however bright the light', 'the classical gathering time for one atom is 3.23 hours while ejection is observed within 10⁻⁹ s', 'brighter light of the same colour leaves the maximum kinetic energy unchanged', 'the maximum kinetic energy follows the frequency of the light, not its intensity', 'the emitted current rises steadily for minutes after a bright lamp is switched on'],
        answer: 4,
        explain: 'Options 1–4 are four of the five pinned failures — the hard threshold, the 3.23-hour lag against a nanosecond, intensity-blind K_max, and frequency-set energy (the fifth failure, intensity independence, is option 3\u2019s statement). A current that rises for minutes is the classical gathering picture\u2019s PREDICTION — precisely what is not observed, since the first adequate photon ejects at once. The wave theory\u2019s needs belong to the failure list; its slow currents belong to its corpse.',
      },
      {
        q: 'A 650-nm photon carries 1.907 eV. Which metals of the register can it eject from?',
        options: ['all seven metals', 'caesium and sodium only', 'caesium only', 'none of the seven', 'sodium and potassium only'],
        answer: 2,
        explain: 'The verdict is one comparison per metal: only caesium\u2019s toll (1.90 eV) sits below the 1.907 eV payment, and it passes by just 0.007 eV. Sodium misses by 0.214 eV and potassium by 0.383 eV, so the pair at 2.28–2.29 eV is out; the engineering metals at 4.26–6.35 eV are short by more than the entire payment. Even platinum would only open to wavelengths of 195.25 nm or shorter.',
      },
      {
        q: 'Sodium is lit with 400-nm light well above threshold. The lamp is made eight times brighter at the same wavelength. What happens?',
        options: ['the maximum kinetic energy rises eightfold', 'eight times as many electrons are ejected per second, each with the same K_max = 0.820 eV', 'the threshold wavelength of the sodium shifts shorter', 'the work function of the sodium surface drops', 'the first ejection is delayed because the surface needs more gathering time'],
        answer: 1,
        explain: 'Brightness multiplies the photon flux, so the electron count per second rises eightfold — but every 400-nm photon still brings 3.100 eV, the toll is still 2.28 eV, and every electron still leaves with K_max = 3.100 − 2.28 = 0.820 eV. The threshold and the work function belong to the metal, not to the lamp; and the gathering time is a wave-theory fiction the photon picture abolished — ejection was never delayed to begin with.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State what the work function of a metal measures, and name the metal of the seven-metal register with the lowest toll together with its value.',
          solution: [
            'Sol. Split the definition from the register read.',
            'Take the definition: the work function φ is the minimum energy that must be supplied to free one electron from the metal\u2019s surface — a fixed per-surface price, charged per electron, measured in electronvolts.',
            'Now, the register: the seven tolls read Cs 1.90, Na 2.28, K 2.29, Ag 4.26, Zn 4.30, Cu 4.70, Pt 6.35 eV — so the lowest belongs to caesium.',
            'Hence φ measures the per-electron escape toll of the surface; caesium carries the lowest at 1.90 eV.',
          ],
          answer: 'the minimum energy to free one electron from the surface; caesium, φ = 1.90 eV',
        },
        {
          q: 'From the register table, state the threshold wavelength of copper and the spectral band it sits in. What follows for copper under visible light?',
          solution: [
            'Sol. Split the table read from the consequence.',
            'Take the table: copper carries φ = 4.70 eV, so λ₀ = 1239.84/4.70 = 263.80 nm.',
            'Now, the band: 263.80 nm lies well short of the 380 nm violet edge — deep ultraviolet.',
            'Hence no visible wavelength (380–700 nm) can pay copper\u2019s toll: copper stays silent under all visible light, at any brightness.',
          ],
          answer: 'λ₀(Cu) = 263.80 nm, deep ultraviolet — no visible light can eject from copper at any intensity',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the threshold wavelength of zinc (φ = 4.30 eV) from hc = 1239.84 eV·nm, and verify your answer against the register.',
          solution: [
            'Sol. Split: one division plus one check.',
            'Take the formula: λ₀ = hc/φ = 1239.84/4.30.',
            'Now, the division: 1239.84/4.30 = 288.34 nm.',
            'Check against the register: the pinned entry for zinc reads exactly 288.34 nm — the division reproduces it.',
            'Hence λ₀(Zn) = 288.34 nm, ultraviolet — zinc\u2019s gate opens only to ultraviolet photons.',
          ],
          figures: [{ svg: mod2CSol1(), caption: 'The conversion machine at work on zinc: one division of 1239.84 eV·nm by the 4.30 eV toll gives the 288.34 nm opening line.' }],
          answer: '288.34 nm (ultraviolet), matching the pinned register entry',
        },
        {
          q: 'A caesium surface is lit with 400-nm light. Find the maximum kinetic energy of the ejected electrons and the stopping potential they would need.',
          solution: [
            'Sol. Split: photon energy first, then the subtraction.',
            'Take the payment: E(400 nm) = 1239.84/400 = 3.100 eV.',
            'Now, the toll: φ(Cs) = 1.90 eV, so K_max = 3.100 − 1.90 = 1.200 eV.',
            'Now, the stopping potential: an electron of 1.200 eV is stopped by 1.200 V, so V_s = 1.200 V.',
            'Hence K_max = 1.200 eV and V_s = 1.200 V — numerically equal because one electronvolt is exactly one volt\u2019s worth of stopping for one electron.',
          ],
          answer: 'K_max = 1.200 eV; V_s = 1.200 V',
        },
        {
          q: 'Will 500-nm light eject electrons from potassium (φ = 2.29 eV)? If yes, compute K_max and the stopping potential; if no, state the longest wavelength that would.',
          solution: [
            'Sol. Split: the verdict first, then the number.',
            'Take the payment: E(500 nm) = 1239.84/500 = 2.480 eV.',
            'Now, the verdict: 2.480 > φ = 2.29 eV, so the photon pays with 0.19 eV to spare — ejection occurs.',
            'Now, the surplus: K_max = 2.480 − 2.29 = 0.190 eV, and the stopping potential reads V_s = 0.190 V.',
            'Hence yes — K_max = 0.190 eV with V_s = 0.190 V; no shorter wavelength is needed, since 500 nm is already well below λ₀(K) = 541.42 nm.',
          ],
          answer: 'yes: E = 2.480 eV > 2.29 eV, so K_max = 0.190 eV and V_s = 0.190 V',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Run the 650-nm verdict for the full register: compute the photon energy, decide for each metal, and give K_max where ejection occurs.',
          solution: [
            'Sol. Split: one energy, seven verdicts.',
            'Take the payment: E(650 nm) = 1239.84/650 = 1.907 eV.',
            'Now, the scan: Cs charges 1.90 < 1.907 — pays; Na 2.28 and K 2.29 both exceed 1.907 — fail; Ag 4.26, Zn 4.30, Cu 4.70 and Pt 6.35 exceed it by far — fail.',
            'Now, the kinetic energy where ejection occurs: K_max(Cs) = 1.907 − 1.90 = 0.007 eV.',
            'Hence only caesium ejects at 650 nm, with K_max = 0.007 eV — the narrowest margin in the register.',
          ],
          figures: [{ svg: mod2CSol2(), caption: 'The verdict line for this scan: the 1.907 eV payment crosses all seven gates and only the caesium bar stays under it, by 0.007 eV.' }],
          answer: 'E(650) = 1.907 eV; only Cs passes (K_max = 0.007 eV); Na, K, Ag, Zn, Cu and Pt all fail',
        },
        {
          q: 'Copper under 200-nm ultraviolet: compute the photon energy, the maximum kinetic energy of the ejected electrons, and the stopping potential.',
          solution: [
            'Sol. Split: payment, toll, surplus.',
            'Take the payment: E(200 nm) = 1239.84/200 = 6.199 eV.',
            'Now, the toll: φ(Cu) = 4.70 eV, far below the payment — ejection is comfortably on.',
            'Now, the surplus: K_max = 6.199 − 4.70 = 1.499 eV, and the stopping potential reads V_s = 1.499 V.',
            'Hence K_max(Cu, 200 nm) = 1.499 eV with V_s = 1.499 V.',
          ],
          answer: 'K_max = 1.499 eV (V_s = 1.499 V)',
        },
        {
          q: 'A 600-nm beam falls on sodium. Show quantitatively that no ejection occurs, and state the change that would open the surface.',
          solution: [
            'Sol. Split the verdict from the remedy.',
            'Take the payment: E(600 nm) = 1239.84/600 = 2.066 eV.',
            'Now, the verdict: φ(Na) = 2.28 eV > 2.066 eV — every photon falls 0.214 eV short, so no electron leaves at any brightness.',
            'Now, the remedy: shorten the wavelength below λ₀(Na) = 1239.84/2.28 = 543.79 nm; there the payment exactly covers the toll and ejection begins.',
            'Hence 600 nm on sodium is dead — raising intensity changes nothing; only a wavelength below 543.79 nm opens the surface.',
          ],
          answer: 'E(600) = 2.066 eV < φ = 2.28 eV: no ejection at any intensity; the wavelength must drop below λ₀ = 543.79 nm',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Carry out the classical time-lag census: one sodium atom of cross-section π(10⁻¹⁰)² m² under 1.0×10⁻³ W m⁻² of wave light. Compare with the observed lag.',
          solution: [
            'Sol. Split: power per atom, toll in joules, division, verdict.',
            'Take the atom\u2019s share of the wave: P = IA = 1.0×10⁻³ × 3.1416×10⁻²⁰ = 3.1416×10⁻²³ W.',
            'Now, the toll in joules: φ(Na) = 2.28 eV = 2.28 × 1.602176634×10⁻¹⁹ = 3.653×10⁻¹⁹ J.',
            'Now, the gathering time: t = φ/P = 3.653×10⁻¹⁹/3.1416×10⁻²³ = 1.163×10⁴ s = 3.23 h.',
            'Now, the comparison: the observed lag is below 10⁻⁹ s, so the classical prediction is too long by a factor of 1.163×10¹³ — more than thirteen orders of magnitude.',
            'Hence the wave theory\u2019s 3.23 hours against a nanosecond of observation: the loudest of the five failures.',
          ],
          figures: [{ svg: mod2CSol3(), caption: 'The lag arithmetic on one log axis: the atom gathers 3.1416×10⁻²³ W, the toll needs 1.163×10⁴ s = 3.23 h, and the observed nanosecond sits thirteen decades to the left.' }],
          answer: 'P = 3.1416×10⁻²³ W; t = 1.163×10⁴ s = 3.23 h versus observed < 10⁻⁹ s — a miss of more than 13 orders of magnitude',
        },
        {
          q: 'Compute the threshold frequency of caesium from φ = 1.90 eV, and verify the identity f₀ = c/λ₀ using λ₀ = 652.55 nm.',
          solution: [
            'Sol. Split: the multiplication, then the identity check.',
            'Take the conversion factor: e/h = 1.602176634×10⁻¹⁹/6.62607015×10⁻³⁴ = 2.41799×10¹⁴ Hz per eV.',
            'Now, the multiplication: f₀ = 1.90 × 2.41799×10¹⁴ = 4.594×10¹⁴ Hz.',
            'Check the identity: c/λ₀ = 2.99792458×10⁸/652.55×10⁻⁹ = 4.594×10¹⁴ Hz — the same number, as f₀ = c/λ₀ demands.',
            'Hence f₀(Cs) = 4.594×10¹⁴ Hz, verified two independent ways.',
          ],
          answer: 'f₀(Cs) = 4.594×10¹⁴ Hz (= c/652.55 nm)',
        },
        {
          q: 'Sodium under 400-nm light reads a stopping potential of 0.820 V at 1.0 mW. Predict the stopping potential at 2.0 mW and at 0.5 mW (same wavelength), and explain what does change.',
          solution: [
            'Sol. Split: the invariance, then the only dial that moves.',
            'Take the law: V_s = K_max/e = (hf − φ)/e involves the photon energy hf and the toll φ — neither involves the intensity.',
            'Now, the predictions: at 2.0 mW, V_s = 0.820 V; at 0.5 mW, V_s = 0.820 V — unchanged, because every 400-nm photon still brings 3.100 eV and the toll is still 2.28 eV.',
            'Now, what does change: the photon flux — and with it the number of electrons per second, hence the photocurrent (doubled at 2.0 mW, halved at 0.5 mW).',
            'Hence brightness buys count and never speed: V_s stays 0.820 V while the current scales with the lamp.',
          ],
          answer: 'V_s = 0.820 V at both 2.0 mW and 0.5 mW; only the photocurrent (electron count) scales with intensity',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Enumerate the five failures of the wave theory of photoemission, and give the one-line photon answer to each.',
          solution: [
            'Sol. Split: five failures, five answers, one sentence of machinery.',
            'Take the census: (i) a threshold frequency exists below which nothing ejects; (ii) intensity must not set the electron energy, yet the wave theory needs it to; (iii) the classical time-lag is 3.23 hours where observation shows less than a nanosecond; (iv) K_max follows the frequency, not the intensity; (v) below f₀ no ejection ever occurs, whatever the brightness or the patience.',
            'Now, the one line: K_max = hf − φ — each photon pays one toll for one electron.',
            'Now, the five answers fall out: the quantised payment makes hf ≥ φ a hard threshold (i); brightness counts photons, not their energy, so K_max is intensity-blind (ii); no gathering is needed, so ejection is immediate (iii); the payment hf is the frequency, so the energy tracks colour (iv); and below f₀ every photon fails singly, so no patience ever helps (v).',
            'Hence one sentence retires the whole census — the mark of a replacement, not a repair.',
          ],
          answer: 'the five failures (hard threshold, intensity-blind K_max, the missing lag, frequency-set energy, never below f₀) are all answered by K_max = hf − φ',
        },
        {
          q: 'Silver\u2019s work function spreads from 4.26 to 4.73 eV across registers. Compute the range of threshold wavelengths this spread implies, and comment on what stays fixed.',
          solution: [
            'Sol. Split: two divisions, one comment.',
            'Take the low toll: λ₀ = 1239.84/4.26 = 291.09 nm — the pinned register value.',
            'Now, the high toll: λ₀ = 1239.84/4.73 = 262.12 nm.',
            'So, the spread: silver\u2019s opening line runs from 291.09 nm down to 262.12 nm as the surface condition raises the toll by 0.47 eV.',
            'Now, what stays fixed: the machinery λ₀ = hc/φ and the verdict rule λ < λ₀ — the spread moves the number, never the law.',
            'Hence silver opens anywhere in 262.12–291.09 nm depending on its surface, and every verdict must be judged against the φ actually quoted.',
          ],
          figures: [{ svg: mod2CSol1(), caption: 'The conversion machine applied to silver\u2019s spread: two tolls give two opening lines — 291.09 nm at φ = 4.26 eV and 262.12 nm at φ = 4.73 eV.' }],
          answer: 'λ₀ runs from 291.09 nm (φ = 4.26 eV) to 262.12 nm (φ = 4.73 eV); the law λ₀ = hc/φ is unchanged',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'You must build a detector for 650-nm light using the register\u2019s metals. Derive the eligibility condition, apply it to all seven metals, and give the longest wavelength at which sodium would still qualify.',
          solution: [
            'Sol. Split: the condition, the scan, and the sodium edge.',
            'Take the condition: a 650-nm photon carries E = 1239.84/650 = 1.907 eV, so a metal qualifies exactly when φ < 1.907 eV.',
            'Now, the scan: only Cs (1.90 eV) clears the bar; Na (2.28), K (2.29), Ag (4.26), Zn (4.30), Cu (4.70) and Pt (6.35) all fail — the detector must be caesium-coated, and even then K_max = 1.907 − 1.90 = 0.007 eV.',
            'Now, the sodium edge: sodium qualifies for wavelengths with 1239.84/λ > 2.28, i.e. λ < 543.79 nm — its threshold, in the green.',
            'Hence at 650 nm the register offers exactly one photocathode (Cs, by 0.007 eV), and sodium would need light below 543.79 nm to join.',
          ],
          answer: 'condition φ < 1.907 eV; only Cs qualifies (K_max = 0.007 eV); sodium joins only for λ < 543.79 nm',
        },
        {
          q: 'Explain, at research depth, why the work function is a surface fingerprint rather than a bulk constant, and why the photon picture survives the spread unscathed. Support the argument with the register\u2019s spreads and one numerical verdict that flips inside the spread.',
          solution: [
            'Sol. Split: the surface physics, the photon invariance, the number.',
            'Take the surface physics: the escaping electron crosses only the topmost atomic layers, so the toll it pays is set by the outermost arrangement — which crystal face is exposed, what gases are adsorbed, what oxide has grown. Faces of the same metal differ by tenths of an electronvolt; the register\u2019s spreads (Ag 4.26–4.73 eV, Cs 1.90–2.14 eV) are exactly this in numbers.',
            'Now, the photon invariance: Einstein\u2019s line K_max = hf − φ takes whatever φ the surface carries that day — the law never asked the toll to be a bulk constant, only that it be charged per electron per event. A spread in φ is a spread in thresholds, not a failure of the equation.',
            'Now, the number: 280-nm light carries E = 1239.84/280 = 4.428 eV. At the low spread (φ = 4.26 eV) it ejects, with K_max = 4.428 − 4.26 = 0.168 eV; at the high spread (φ = 4.73 eV) it cannot — the verdict flips inside one metal\u2019s spread.',
            'Hence φ is a surface fingerprint — measurable, tabulated with honest spreads — and the photon picture is untouched by the spread, because the payment-per-event structure holds for any toll the surface presents.',
          ],
          answer: 'φ is set by the outermost layers (face, adsorbates, oxide) so it varies — Ag 4.26–4.73, Cs 1.90–2.14 eV; K_max = hf − φ holds for whatever toll the surface presents — e.g. 280-nm light (4.428 eV) ejects from silver at the low spread (K_max = 0.168 eV) but not at the high',
        },
      ] },
    ] },
  ],
}

/* ==================================================================
/**
 * SEAT D — lesson 2.4 'Photons Have Momentum' (EXAM-GAP LANE RUN 27,
 * task 2-D of the mod-ch02 swarm; modern-physics ch.2 'Photons and the
 * Photoelectric Effect', the continuation of ch.1's register).
 *
 * Every arithmetic fact below is pinned in
 * docs/research/mod-ch02-wip/pin_check_mod2.py (101/101 GREEN, run BEFORE
 * any prose — the engine wins over the prose). Official ground this fire:
 * CODATA-2018 exact constants, Einstein's 1905 light-quantum paper (the
 * momentum paragraph), and the IPhO official syllabus. Sources keys:
 * codata-2018, einstein-1905, ipho-syllabus.
 *
 * THE PINS THIS SEAT CASHES: p(500 nm) = 1.3252e-27 kg m/s, p(0.1 nm
 * X-ray) = 6.6261e-24, p(600 nm) = 1.1043e-27, the 400/700 momentum ratio
 * 1.75 = 700/400; radiation pressure at the solar constant I = 1361 W/m^2:
 * 4.540e-6 Pa absorbing / 9.080e-6 Pa reflecting; the sail census: 1000
 * m^2 absorbing sail = 4.540e-3 N, 100 kg craft = 4.54e-5 m/s^2, doubling
 * the area doubles the force; the Compton named shift with lambda_C =
 * 2.4263102389e-12 m = 2.426 pm (CODATA-2018), shift(90 deg) = 2.426 pm,
 * shift(180 deg) = 4.853 pm, angle-only. Quiz key [3,4,2,2,0] probed FREE
 * against the LIVE shipped census. The two folds — 'Dual Behaviour of
 * Matter' and 'Compton Named' — are SECTIONS inside this lesson (mode
 * 'section': formal definition + worked example each). The FULL Compton
 * craft (spectra, electron kinematics) rides ch.4 'X-Rays and the Compton
 * Craft' — the pointer is named in prose. STUDY-NEVER-REPRODUCE: every
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (vivid warm ONLY — no blue, no indigo)        */
/* ------------------------------------------------------------------ */
const c2D = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — secondary labels
  teal: '#059669', // structure strokes, curves, the wave face
  tealInk: '#334155', // dark labels, titles
  amber: '#d97706', // connectors, ticks, incident arrows
  orange: '#ea580c', // accent — key values, the particle face
  red: '#dc2626', // refusal / recoil / forbidden region
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f2D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2D = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* mod2D SVG helpers (plain text only — no carets, minus is U+2212)    */
/* ------------------------------------------------------------------ */
const mod2DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2D(x)}" y="${r2D(y)}" font-family="${f2D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2D.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(x2)}" y2="${r2D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod2DDot = (x: number, y: number, color = c2D.ink, r = 3.5): string =>
  `<circle cx="${r2D(x)}" cy="${r2D(y)}" r="${r}" fill="${color}"/>`

const mod2DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod2DArrow = (x1: number, y1: number, x2: number, y2: number, color = c2D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod2DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2D(x2)},${r2D(y2)} ${r2D(bx + px * 4.5)},${r2D(by + py * 4.5)} ${r2D(bx - px * 4.5)},${r2D(by - py * 4.5)}" fill="${color}"/>`
}

/* wavy photon: sine carried along the segment (the light-quantum glyph) */
const mod2DWave = (
  x1: number, y1: number, x2: number, y2: number,
  amp = 6, waves = 5, color = c2D.teal, w = 2.4,
): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const pts: string[] = []
  const n = 72
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const off = amp * Math.sin(t * waves * 2 * Math.PI)
    pts.push(`${r2D(x1 + ux * len * t + px * off)},${r2D(y1 + uy * len * t + py * off)}`)
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

const mod2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned physics (mirrors pin_check_mod2.py §6–§7) */
const h2D = 6.62607015e-34 // J s, exact
const cSp2D = 299792458 // m/s, exact
const me2D = 9.1093837015e-31 // kg, CODATA-2018
const lamC2D = h2D / (me2D * cSp2D) // 2.4263102389e-12 m, the Compton wavelength
const I2D = 1361.0 // W/m^2, the solar constant at 1 AU (pinned)

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the massless shell: E = pc, m = 0 */
const mod2DFig1 = (): string => {
  const p: string[] = []
  const x0 = 80, y0 = 270
  // the forbidden-below / massive-above shading (triangle above the shell line)
  p.push(`<polygon points="${x0},${y0} ${x0},90 660,90" fill="${c2D.panel2}" opacity="0.45"/>`)
  p.push(mod2DTxt(370, 24, 'THE MASSLESS SHELL: E = pc', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(370, 44, 'relativity\u2019s energy\u2013momentum relation \u2192 one division to p = h/\u03BB', 11, c2D.mid, 'middle'))
  // axes
  p.push(mod2DArrow(x0, y0, 700, y0, c2D.ink, 2.2))
  p.push(mod2DArrow(x0, y0, x0, 90, c2D.ink, 2.2))
  p.push(mod2DTxt(690, 288, 'pc (J)', 11.5, c2D.ink, 'end'))
  p.push(mod2DTxt(60, 100, 'E (J)', 11.5, c2D.ink, 'end'))
  // the shell line (slope 198/580)
  p.push(mod2DLine(x0, y0, 660, 72, c2D.teal, 2.8))
  p.push(mod2DTxt(560, 150, 'the massless shell: E = pc', 11.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(560, 168, 'photon: m = 0', 11, c2D.teal, 'middle'))
  // the massive region label + rest-energy line
  p.push(mod2DTxt(270, 108, 'm > 0 \u2014 massive particles ride here', 11.5, c2D.tealInk, 'middle'))
  p.push(mod2DLine(x0, 240, 330, 240, c2D.amber, 2, '6 4'))
  p.push(mod2DTxt(340, 244, 'E = mc\u00B2 (rest energy)', 11, c2D.amber, 'start'))
  // photon census dots ON the line: 700 nm low, 400 nm far out
  p.push(mod2DDot(250, 212, c2D.orange, 5))
  p.push(mod2DLine(250, 212, 250, y0, c2D.mid, 1.2, '3 4'))
  p.push(mod2DTxt(230, 288, 'p(700 nm) = 9.4658\u00D710\u207B\u00B2\u2078 kg m/s', 10.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(240, 220, '700 nm photon: E = 1.771 eV', 10.5, c2D.mid, 'end'))
  p.push(mod2DDot(450, 144, c2D.orange, 5))
  p.push(mod2DLine(450, 144, 450, y0, c2D.mid, 1.2, '3 4'))
  p.push(mod2DTxt(452, 288, 'p(400 nm) = 1.6565\u00D710\u207B\u00B2\u2077 kg m/s', 10.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(470, 184, '400 nm photon: E = 3.100 eV', 10.5, c2D.orange, 'start'))
  // E ticks on the y-axis
  p.push(mod2DTxt(74, 148, '3.100 eV', 10.5, c2D.mid, 'end'))
  p.push(mod2DTxt(74, 216, '1.771 eV', 10.5, c2D.mid, 'end'))
  return mod2DSvg(740, 300, 'The massless shell: a particle with m = 0 must ride the line E = pc, so the photon inherits p = E/c = h/lambda', p)
}

/* Fig 2 — the inverse law: p = h/λ with the visible census + X-ray note */
const mod2DFig2 = (): string => {
  const p: string[] = []
  const x0 = 80, y0 = 240, Wp = 600
  const gx = (lam: number): number => x0 + (lam / 800) * Wp
  const gy = (pk: number): number => y0 - (pk / 3.4) * 170 // p in units of 1e-27
  p.push(mod2DTxt(360, 24, 'THE INVERSE LAW: p = h/\u03BB', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(360, 42, 'momentum falls as wavelength rises \u2014 the pinned census', 11, c2D.mid, 'middle'))
  p.push(mod2DArrow(x0, y0, 690, y0, c2D.ink, 2.2))
  p.push(mod2DArrow(x0, y0, x0, 62, c2D.ink, 2.2))
  p.push(mod2DTxt(684, 276, '\u03BB (nm)', 11.5, c2D.ink, 'end'))
  p.push(mod2DTxt(62, 66, 'p (kg m/s)', 11, c2D.ink, 'end'))
  for (const g of [1, 2, 3]) {
    p.push(mod2DLine(x0, gy(g), 680, gy(g), c2D.grid, 1))
    p.push(mod2DTxt(74, gy(g) + 4, `${g}\u00D710\u207B\u00B2\u2077`, 10.5, c2D.mid, 'end'))
  }
  // the hyperbola
  const pts: string[] = []
  for (let lam = 190; lam <= 800; lam += 8) {
    pts.push(`${r2D(gx(lam))},${r2D(gy(662.607 / lam))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c2D.teal}" stroke-width="2.8"/>`)
  // census dots
  for (const [lam, lbl, lx, anchor, dy] of [
    [400, '400 nm: 1.6565\u00D710\u207B\u00B2\u2077', 372, 'end', undefined],
    [500, '500 nm: 1.3252\u00D710\u207B\u00B2\u2077', 445, 'end', 17],
    [600, '600 nm: 1.1043\u00D710\u207B\u00B2\u2077', 522, 'end', undefined],
    [700, '700 nm: 9.4658\u00D710\u207B\u00B2\u2078', 597, 'end', 20],
  ] as Array<[number, string, number, string, number?]>) {
    const pk = 662.607 / lam
    p.push(mod2DDot(gx(lam), gy(pk), c2D.orange, 4.5))
    p.push(mod2DTxt(lx, gy(pk) + (dy === undefined ? -8 : dy), lbl, 10.5, c2D.orange, anchor))
  }
  // the ×1.75 bracket between the 400 and 700 census points
  p.push(mod2DLine(gx(400), gy(1.65652), gx(400), 116, c2D.mid, 1.2, '3 4'))
  p.push(mod2DLine(gx(700), gy(0.94658), gx(700), 116, c2D.mid, 1.2, '3 4'))
  p.push(mod2DArrow(gx(400), 110, gx(700), 110, c2D.tealInk, 1.8))
  p.push(mod2DTxt((gx(400) + gx(700)) / 2, 126, '×1.75 = 700/400', 11.5, c2D.tealInk, 'middle', '700'))
  // the X-ray off-scale note
  p.push(mod2DRect(490, 56, 220, 46, c2D.panel, c2D.sep, 1.6))
  p.push(mod2DTxt(600, 74, 'X-ray at 0.1 nm:', 10.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(600, 92, '6.6261\u00D710\u207B\u00B2\u2074 kg m/s (5000\u00D7)', 11, c2D.orange, 'middle', '700'))
  // x ticks
  for (const lam of [200, 400, 500, 600, 700, 800]) {
    p.push(mod2DLine(gx(lam), y0, gx(lam), y0 + 6, c2D.mid, 1.6))
    p.push(mod2DTxt(gx(lam), y0 + 22, `${lam}`, 10.5, c2D.mid, 'middle'))
  }
  p.push(mod2DTxt(648, y0 + 36, '800 nm \u2192', 10.5, c2D.mid, 'end'))
  return mod2DSvg(720, 280, 'Photon momentum against wavelength: the inverse curve p = h/lambda with the visible census and the X-ray far off scale', p)
}

/* Fig 3 — the sail pressure panel: absorb vs reflect, the bar census */
const mod2DFig3 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(380, 24, 'RADIATION PRESSURE AT THE SOLAR CONSTANT', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(380, 42, 'I = 1361 W/m\u00B2 \u2014 absorbing 4.540\u00D710\u207B\u2076 Pa, reflecting 9.080\u00D710\u207B\u2076 Pa', 11, c2D.mid, 'middle'))
  // left mini-panel: absorbing
  p.push(mod2DRect(40, 60, 320, 120, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(200, 76, 'ABSORBING SAIL', 11.5, c2D.tealInk, 'middle', '700'))
  for (const yy of [95, 120, 145]) {
    p.push(mod2DArrow(60, yy, 140, yy, c2D.amber, 2.2))
  }
  p.push(mod2DTxt(100, 88, 'sunlight', 10.5, c2D.mid, 'middle'))
  p.push(mod2DRect(160, 82, 14, 78, c2D.ink, c2D.ink, 1.5))
  p.push(mod2DTxt(167, 172, 'the photon stops', 10.5, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(245, 112, 'stops: \u0394p = p', 11, c2D.orange, 'start', '700'))
  // right mini-panel: mirror
  p.push(mod2DRect(400, 60, 320, 120, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(560, 76, 'MIRROR SAIL', 11.5, c2D.tealInk, 'middle', '700'))
  for (const yy of [95, 120, 145]) {
    p.push(mod2DArrow(420, yy, 500, yy, c2D.amber, 2.2))
    p.push(mod2DArrow(540, yy, 620, yy, c2D.amber, 2.2))
  }
  p.push(mod2DRect(520, 82, 14, 78, c2D.teal, c2D.teal, 1.5))
  p.push(mod2DTxt(562, 175, 'the photon rebounds', 10.5, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(580, 112, 'reverses: \u0394p = 2p', 11, c2D.orange, 'middle', '700'))
  // the pressure bars
  const yb = 280
  p.push(mod2DLine(80, yb, 680, yb, c2D.ink, 2))
  p.push(mod2DRect(180, yb - 50, 120, 50, c2D.teal, c2D.teal, 1.5))
  p.push(mod2DRect(380, yb - 100, 120, 100, c2D.orange, c2D.orange, 1.5))
  p.push(mod2DTxt(240, yb - 58, 'absorbing: 4.540\u00D710\u207B\u2076 Pa', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(440, yb - 108, 'reflecting: 9.080\u00D710\u207B\u2076 Pa', 11, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(310, yb - 118, 'exactly \u00D72', 11, c2D.red, 'middle', '700'))
  p.push(mod2DTxt(80, yb + 18, 'pressure scale \u00D710\u207B\u2076 Pa', 10.5, c2D.mid, 'start'))
  p.push(mod2DTxt(380, 312, '1000 m\u00B2 absorbing sail: F = 4.540\u00D710\u207B\u00B3 N \u2014 a 100 kg craft gains a = 4.54\u00D710\u207B\u2075 m/s\u00B2', 11.5, c2D.tealInk, 'middle', '700'))
  return mod2DSvg(760, 320, 'Radiation pressure at the solar constant: an absorbing surface takes I/c, a mirror takes 2I/c, and the 1000 square-metre sail census follows', p)
}

/* Fig 4 — the Compton billiard with the named shift */
const mod2DFig4 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(380, 24, 'THE PHOTON\u2013ELECTRON BILLIARD: THE SHIFT GETS ITS NAME', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(380, 42, 'Compton, 1923: X-rays off graphite \u2014 the wave picture has no room for this', 11, c2D.mid, 'middle'))
  // incoming photon
  p.push(mod2DWave(40, 200, 212, 200, 6, 5, c2D.teal, 2.4))
  p.push(`<polygon points="214,200 202,195 202,205" fill="${c2D.teal}"/>`)
  p.push(mod2DTxt(120, 176, 'incoming photon', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(120, 224, 'momentum p = h/\u03BB', 10.5, c2D.mid, 'middle'))
  // the electron at rest
  p.push(`<circle cx="240" cy="200" r="26" fill="${c2D.white}" stroke="${c2D.teal}" stroke-width="2.5"/>`)
  p.push(mod2DTxt(240, 205, 'e\u207B', 11, c2D.tealInk, 'middle', '700'))
  // scattered photon at 40 degrees
  const ox = 240 + 150 * Math.cos((40 * Math.PI) / 180)
  const oy = 200 - 150 * Math.sin((40 * Math.PI) / 180)
  p.push(mod2DWave(260, 183, ox, oy, 6, 5, c2D.orange, 2.4))
  p.push(mod2DTxt(368, 86, 'scattered photon', 11, c2D.orange, 'start', '700'))
  p.push(mod2DTxt(368, 102, '\u03BB\u2032 = \u03BB + \u0394\u03BB', 11, c2D.orange, 'start'))
  // angle arc
  const arc: string[] = []
  for (let a = 140; a <= 320; a += 6) {
    const rad = (a * Math.PI) / 180
    arc.push(`${r2D(240 + 45 * Math.cos(rad))},${r2D(200 - 45 * Math.sin(rad))}`)
  }
  p.push(`<polyline points="${arc.join(' ')}" fill="none" stroke="${c2D.amber}" stroke-width="1.8" stroke-dasharray="4 3"/>`)
  p.push(mod2DTxt(272, 152, '\u03B8', 12.5, c2D.amber, 'middle', '700'))
  // recoiling electron
  p.push(mod2DArrow(222, 218, 180, 270, c2D.red, 2.6))
  p.push(mod2DDot(180, 272, c2D.red, 4))
  p.push(mod2DTxt(150, 292, 'recoiling electron', 10.5, c2D.red, 'middle'))
  // the named-shift box
  p.push(mod2DRect(500, 66, 240, 184, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(620, 90, 'THE NAMED SHIFT', 12, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(620, 114, '\u0394\u03BB = \u03BB\u2032 \u2212 \u03BB', 12, c2D.ink, 'middle'))
  p.push(mod2DTxt(620, 138, '\u0394\u03BB = (h/m\u2091c)(1 \u2212 cos \u03B8)', 12.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(620, 164, 'the Compton wavelength:', 10.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(620, 182, 'h/(m\u2091c) = 2.426\u00D710\u207B\u00B9\u00B2 m', 11, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(620, 200, '= 2.426 pm (CODATA-2018)', 10.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(620, 222, 'shift(90\u00B0) = 2.426 pm', 11, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(620, 240, 'shift(180\u00B0) = 4.853 pm', 11, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(380, 316, 'the shift depends ONLY on \u03B8 \u2014 no \u03BB, no material', 11.5, c2D.tealInk, 'middle', '700'))
  return mod2DSvg(760, 330, 'The Compton billiard: an X-ray photon scatters from a free electron at angle theta with the named shift, one Compton wavelength at 90 degrees and two at 180', p)
}

/* Fig 5 — the two-instrument ledger (the Dual Behaviour fold's body figure) */
const mod2DFig5 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(370, 24, 'ONE RADIATION, TWO FACES', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(370, 42, 'the instrument decides which face shows', 11, c2D.mid, 'middle'))
  // left: wave face
  p.push(mod2DRect(30, 60, 330, 150, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(195, 84, 'WAVE FACE', 12.5, c2D.teal, 'middle', '700'))
  p.push(mod2DWave(250, 104, 330, 104, 5, 3, c2D.teal, 2))
  p.push(mod2DTxt(50, 110, 'interference \u2014 double slits add up', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(50, 130, 'diffraction \u2014 bending around edges', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(50, 150, 'polarisation \u2014 the transverse shake', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(50, 170, 'Maxwell\u2019s continuous field', 10.5, c2D.mid, 'start'))
  // right: particle face
  p.push(mod2DRect(380, 60, 330, 150, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(545, 84, 'PARTICLE FACE', 12.5, c2D.orange, 'middle', '700'))
  for (const xx of [560, 578, 596]) p.push(mod2DDot(xx, 104, c2D.orange, 4))
  p.push(mod2DTxt(400, 110, 'photoelectric ejection \u2014 h\u03BD vs \u03C6', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(400, 130, 'Compton collision \u2014 the billiard shift', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(400, 150, 'photons counted one by one', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(400, 170, 'Einstein\u2019s 1905 quanta', 10.5, c2D.mid, 'start'))
  // bottom banner
  p.push(mod2DTxt(370, 232, 'p = h/\u03BB carries BOTH words: \u03BB the wave\u2019s wavelength, p the particle\u2019s momentum', 11.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(370, 250, 'JEE Unit 17 \u00B7 AP Physics 2: the exam calls it the dual nature of radiation', 10.5, c2D.mid, 'middle'))
  return mod2DSvg(740, 260, 'The two-instrument ledger: the same radiation shows a wave face to interference benches and a particle face to ejection and collision instruments', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (embedded inside exercise figures arrays)          */
/* ------------------------------------------------------------------ */

/* Sol Fig 6 — the momentum census bars */
const mod2DFig6 = (): string => {
  const p: string[] = []
  const rows: Array<[number, string]> = [
    [200, '3.3130\u00D710\u207B\u00B2\u2077'],
    [300, '2.2087\u00D710\u207B\u00B2\u2077'],
    [400, '1.6565\u00D710\u207B\u00B2\u2077'],
    [500, '1.3252\u00D710\u207B\u00B2\u2077'],
    [600, '1.1043\u00D710\u207B\u00B2\u2077'],
    [700, '9.4658\u00D710\u207B\u00B2\u2078'],
  ]
  p.push(mod2DTxt(350, 24, 'THE MOMENTUM CENSUS, p = h/\u03BB', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(350, 42, 'bars in units of 10\u207B\u00B2\u2077 kg m/s', 10.5, c2D.mid, 'middle'))
  let yy = 64
  for (const [lam, lbl] of rows) {
    const wpx = (662.607 / lam) * 132.8
    p.push(mod2DRect(170, yy, wpx, 22, c2D.teal, c2D.teal, 1.2))
    p.push(mod2DTxt(160, yy + 16, `${lam} nm`, 11, c2D.mid, 'end'))
    p.push(mod2DTxt(178 + wpx, yy + 16, lbl, 11, c2D.orange, 'start', '700'))
    yy += 34
  }
  p.push(mod2DLine(170, 55, 170, 256, c2D.ink, 2))
  p.push(mod2DTxt(640, 76, 'p(400)/p(700)', 10.5, c2D.tealInk, 'start'))
  p.push(mod2DTxt(640, 92, '= 700/400 = 1.75', 10.5, c2D.tealInk, 'start', '700'))
  p.push(mod2DRect(60, 262, 620, 26, c2D.panel2, c2D.sep, 1.6))
  p.push(mod2DTxt(370, 280, 'X-ray 0.1 nm: p = 6.6261\u00D710\u207B\u00B2\u2074 kg m/s \u2014 5000\u00D7 the 500 nm photon, off this chart', 11, c2D.tealInk, 'middle', '700'))
  return mod2DSvg(700, 290, 'The momentum census as bars: from 3.3130 at 200 nm down to 0.9466 at 700 nm in units of 10 to the minus 27 kg m/s, with the X-ray 5000-fold above', p)
}

/* Sol Fig 7 — the pressure arithmetic chain */
const mod2DFig7 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(350, 24, 'THE PRESSURE ARITHMETIC', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(350, 42, 'I = 1361 W/m\u00B2 at Earth\u2019s orbit (the solar constant)', 10.5, c2D.mid, 'middle'))
  // box 1
  p.push(mod2DRect(40, 70, 150, 60, c2D.white, c2D.teal, 1.8))
  p.push(mod2DTxt(115, 95, 'I = 1361 W/m\u00B2', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(115, 112, 'solar constant', 9.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(190, 100, 240, 100, c2D.amber, 2.2))
  p.push(mod2DTxt(215, 92, '\u00F7 c', 10.5, c2D.amber, 'middle', '700'))
  // box 2
  p.push(mod2DRect(240, 70, 150, 60, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(315, 92, 'P = I/c', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(315, 110, '4.540\u00D710\u207B\u2076 Pa', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(315, 124, 'absorbing', 9.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(390, 100, 440, 100, c2D.amber, 2.2))
  p.push(mod2DTxt(415, 92, '\u00D72 (mirror)', 10.5, c2D.amber, 'middle', '700'))
  // box 3
  p.push(mod2DRect(440, 70, 180, 60, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(530, 92, 'P = 2I/c', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(530, 110, '9.080\u00D710\u207B\u2076 Pa', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(530, 124, 'reflecting', 9.5, c2D.mid, 'middle'))
  // down to force
  p.push(mod2DArrow(315, 130, 315, 170, c2D.amber, 2.2))
  p.push(mod2DTxt(330, 156, '\u00D7 A = 1000 m\u00B2', 10.5, c2D.amber, 'start', '700'))
  p.push(mod2DRect(240, 170, 150, 60, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(315, 192, 'F = P\u00B7A', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(315, 210, '4.540\u00D710\u207B\u00B3 N', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(315, 224, '1000 m\u00B2 sail', 9.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(390, 200, 440, 200, c2D.amber, 2.2))
  p.push(mod2DTxt(415, 192, '\u00F7 m = 100 kg', 10.5, c2D.amber, 'middle', '700'))
  // box 5
  p.push(mod2DRect(440, 170, 180, 60, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(530, 192, 'a = F/m', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(530, 210, '4.54\u00D710\u207B\u2075 m/s\u00B2', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(530, 224, 'the craft gains speed', 9.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(350, 258, 'double the area \u2192 double the force (F \u221D A); double the mass \u2192 halve the acceleration', 10.5, c2D.tealInk, 'middle'))
  return mod2DSvg(700, 270, 'The pressure arithmetic chain: 1361 over c gives 4.540 times ten to the minus 6 Pa absorbing, double for a mirror, times the sail area gives the force, over the mass gives the acceleration', p)
}

/* Sol Fig 8 — the shift census: Δλ against θ */
const mod2DFig8 = (): string => {
  const p: string[] = []
  const x0 = 80, y0 = 230, Wp = 540
  const gx = (th: number): number => x0 + (th / 180) * Wp
  const gy = (d: number): number => y0 - (d / 5) * 160
  p.push(mod2DTxt(350, 24, 'THE SHIFT CENSUS: \u0394\u03BB(\u03B8) = (h/m\u2091c)(1 \u2212 cos \u03B8)', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(350, 42, 'in picometres \u2014 angle-only, no \u03BB dependence', 10.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(x0, y0, 660, y0, c2D.ink, 2.2))
  p.push(mod2DArrow(x0, y0, x0, 60, c2D.ink, 2.2))
  p.push(mod2DTxt(656, 250, '\u03B8', 11.5, c2D.ink, 'end'))
  p.push(mod2DTxt(72, 64, '\u0394\u03BB (pm)', 11, c2D.ink, 'end'))
  for (const g of [1, 2, 3, 4, 5]) {
    p.push(mod2DLine(x0, gy(g), 620, gy(g), c2D.grid, 0.8))
    p.push(mod2DTxt(74, gy(g) + 4, `${g}`, 10.5, c2D.mid, 'end'))
  }
  const pts: string[] = []
  for (let th = 0; th <= 180; th += 4) {
    const d = 2.4263 * (1 - Math.cos((th * Math.PI) / 180))
    pts.push(`${r2D(gx(th))},${r2D(gy(d))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c2D.teal}" stroke-width="2.8"/>`)
  // dashed guides + census dots
  p.push(mod2DLine(x0, gy(2.4263), gx(90), gy(2.4263), c2D.sep, 1.4, '4 4'))
  p.push(mod2DLine(x0, gy(4.8526), gx(180), gy(4.8526), c2D.sep, 1.4, '4 4'))
  p.push(mod2DDot(gx(90), gy(2.4263), c2D.orange, 4.5))
  p.push(mod2DTxt(gx(90), gy(2.4263) - 10, '90\u00B0: 2.426 pm', 11, c2D.orange, 'middle', '700'))
  p.push(mod2DDot(gx(180), gy(4.8526), c2D.orange, 4.5))
  p.push(mod2DTxt(gx(180) - 8, gy(4.8526) - 10, '180\u00B0: 4.853 pm', 11, c2D.orange, 'end', '700'))
  p.push(mod2DTxt(120, 214, '\u03B8 = 0\u00B0: no shift', 10.5, c2D.mid, 'start'))
  for (const th of [0, 45, 90, 135, 180]) {
    p.push(mod2DLine(gx(th), y0, gx(th), y0 + 6, c2D.mid, 1.6))
    p.push(mod2DTxt(gx(th), y0 + 20, `${th}\u00B0`, 10.5, c2D.mid, 'middle'))
  }
  p.push(mod2DRect(420, 178, 240, 46, c2D.panel, c2D.sep, 1.6))
  p.push(mod2DTxt(540, 196, 'the SAME shift for every incident \u03BB', 10.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(540, 212, '0.05 nm or 0.20 nm: both 2.426 pm at 90\u00B0', 10, c2D.mid, 'middle'))
  return mod2DSvg(700, 270, 'The Compton shift census: delta lambda climbs from zero at 0 degrees through one Compton wavelength 2.426 pm at 90 degrees to 4.853 pm at 180', p)
}

/* ================================================================== */
/* lesson 2.4 — Photons Have Momentum                                  */
/* ================================================================== */
export const lessonMod2D: Lesson = {
  id: 'mod-photons-have-momentum',
  number: '2.4',
  title: 'Photons Have Momentum',
  concepts: [
    'photon momentum',
    'massless shell',
    'radiation pressure',
    'solar constant',
    'solar sail',
    'dual behaviour of radiation',
    'Compton shift',
    'Compton wavelength',
  ],
  objectives: [
    'derive p = E/c = h/\u03BB from the massless shell E\u00B2 = p\u00B2c\u00B2 + m\u00B2c\u2074 with m = 0',
    'compute photon momenta across the spectrum and compare their magnitudes against everyday momentum scales',
    'derive radiation pressure P = I/c for an absorbing surface and P = 2I/c for a perfect reflector at normal incidence',
    'evaluate the pressure census at the solar constant I = 1361 W/m\u00B2 and size the solar-sail force and acceleration',
    'state the two-instrument ledger of dual behaviour and sort real instruments into wave face and particle face',
    'name the Compton shift \u0394\u03BB = (h/m\u2091c)(1 \u2212 cos \u03B8), evaluate it at 90\u00B0 and 180\u00B0, and locate the full craft in chapter 4',
  ],
  prerequisites: ['mod-einsteins-equation', 'mod-stopping-potential'],
  sources: ['codata-2018', 'einstein-1905', 'ipho-syllabus'],
  blocks: [
    /* ---------------- section 1: the opening ---------------- */
    { kind: 'heading', text: 'Momentum: the Missing Half of the Photon' },
    { kind: 'para', text: 'Lesson 2.1 handed the light quantum its energy, $E = h\\nu$, and lesson 2.2 made that energy measurable with a stopping potential. But energy is only half of a particle\u2019s mechanical identity. A thrown ball carries energy \u2014 and momentum; a cue ball transfers both, and billiards is played with the second as much as the first. So the question this lesson answers is unavoidable: if light really comes in particles, those particles must carry momentum, and the theory must say how much. The answer will turn out to be one division \u2014 $p = h/\\lambda$ \u2014 and it will turn out to be the key that unlocks radiation pressure, solar sails, and the 1923 discovery that finally forced physicists to take the photon seriously as a billiard ball.' },
    { kind: 'para', text: 'The suspicion that light pushes is older than the quantum theory by three centuries. Johannes Kepler, watching comet tails in 1610, proposed that the Sun\u2019s light itself blows the tail backward \u2014 away from the Sun, always, whatever direction the comet travels. He was right for the wrong reasons: sunlight really does push the fine dust of a comet\u2019s tail more strongly than gravity pulls it (the dust grains are tiny and their area-to-mass ratio is huge). But for centuries the push was a conjecture without a number. It was James Clerk Maxwell who, in 1865, extracted the prediction from his equations of the electromagnetic field: a beam of light falling on a surface exerts a pressure proportional to its intensity. The classical theory said light pushes. What it could not say \u2014 what it had no vocabulary for \u2014 was that the push comes in packets.' },
    { kind: 'para', text: 'Einstein\u2019s 1905 light-quantum paper, the one lesson 2.1 built its case on, ends with exactly this gift. Having proposed that the energy of light is localised in quanta of size $h\\nu$, Einstein pointed out that each quantum must also carry momentum \u2014 and by the symmetry of a wave packet moving at $c$, the momentum must be $h\\nu/c$, which is $h/\\lambda$ written in the wavelength\u2019s language. He then proposed a test: radiation pressure, and the deflection of tiny suspended particles by light. The quantum of momentum was born in the same annus mirabilis as the quantum of energy, a full eighteen years before anyone scattered one off an electron and watched it happen.' },
    { kind: 'para', text: 'There is a paradox sitting in plain sight, and it is worth staring at before we compute anything. Newton defined momentum as mass times velocity, $p = mv$. But a photon\u2019s rest mass is exactly zero, and it moves at $c$ \u2014 so $mv$ reads $0 \\times c$, which is zero, which is wrong. The photon carries real, measurable momentum; radiation pressure is real; comet tails are real. The resolution is not a cleverer definition of \u201Ceffective mass\u201D but a stricter one: relativity redefines momentum through energy, and for a massless particle the two are the same quantity in different units. Momentum without mass is not a contradiction \u2014 it is the definition.' },
    { kind: 'para', text: 'The route through this lesson: first the massless shell, the one-line relativity argument that converts the photon\u2019s energy into its momentum; then the census \u2014 the actual momenta of visible and X-ray photons, pinned to nine digits; then the push, radiation pressure at the solar constant; then the sail, where the census turns into engineering; then the two folds this lesson hosts \u2014 the dual behaviour of matter, the exam\u2019s two-instrument ledger, and the Compton shift, the formula that got its discoverer a Nobel Prize and this book a chapter 4.' },

    /* ---------------- section 2: the massless shell ---------------- */
    { kind: 'heading', text: 'From the Massless Shell: E = pc' },
    { kind: 'para', text: 'Special relativity compresses the whole dynamics of a free particle into one invariant relation between energy and momentum. It is not a dynamical law \u2014 it says nothing about forces \u2014 it is a bookkeeping constraint: whatever the particle is doing, its energy and momentum must land on this curve. The relation reads' },
    { kind: 'equation', latex: 'E^2 = p^2c^2 + m^2c^4', note: 'the relativistic energy\u2013momentum relation; the last term is the rest energy $mc^2$, the floor a massive particle can never go below.' },
    { kind: 'para', text: 'Read the relation by mass. For a massive particle at rest, $p = 0$, and what survives is $E = mc^2$: the rest energy, the particle\u2019s minimum. Moving, it carries more \u2014 the $p^2c^2$ term. But for a photon the rest mass $m$ is exactly zero, and the floor vanishes: the relation collapses to $E^2 = p^2c^2$, hence $E = pc$. A massless particle has no energy ledger apart from its momentum. Its energy IS its momentum, counted in different units \u2014 joules on one side, kilogram-metres per second times $c$ on the other. In the energy\u2013momentum plane, the photon lives on the straight line $E = pc$, the massless shell, and nowhere else; massive particles ride above it, forever separated by their rest energy.' },
    { kind: 'derivation', title: 'Momentum from the massless shell', statement: 'One invariant, one substitution, one division: the whole photon momentum formula, from relativity\u2019s constraint to Planck\u2019s constant over the wavelength.', steps: [
      { label: 'The invariant', formula: 'E^2 = p^2c^2 + m^2c^4', explanation: 'Every observed (E, p) pair of a free particle satisfies this one relation; nothing about the particle\u2019s inner machinery enters.' },
      { label: 'Set m = 0', formula: 'E^2 = p^2c^2 \\;\\Rightarrow\\; E = pc', explanation: 'A massless particle has no rest-energy floor: its energy is its momentum in energy units. The $E = -pc$ branch is the antiparticle\u2019s, on the same shell.' },
      { label: 'Insert the quantum', formula: 'pc = h\\nu \\;\\Rightarrow\\; p = \\frac{h\\nu}{c}', explanation: 'Lesson 2.1 fixed the energy packet, $E = h\\nu$; the shell now prices its momentum as the same packet divided by $c$.' },
      { label: 'Trade \u03BD for \u03BB', formula: 'c = \\nu\\lambda \\;\\Rightarrow\\; p = \\frac{h}{\\lambda}', explanation: 'One division turns the frequency form into the wavelength form \u2014 and the wave word $\u03BB$ has walked into the particle word $p$.' },
    ], result: '$p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}$ \u2014 a particle with no rest mass still carries momentum, priced entirely by its wavelength.' },
    { kind: 'para', text: 'Look hard at $p = h/\\lambda$, because it is the hinge of the whole chapter. The left-hand side, momentum, is the particle word \u2014 the quantity billiards is played with, the quantity that pushes walls and knocks electrons flying. The right-hand side is the wave word \u2014 wavelength, the spacing of the very fringes that proved light was a wave in the first place. Planck\u2019s constant sits between them as the exchange rate. The formula does not say light is a particle or a wave; it says the two descriptions are two readings of one ledger, and it prices the conversion. That double reading has a name \u2014 the dual behaviour of matter \u2014 and this lesson hosts the fold that formalises it below.' },
    { kind: 'equation', latex: 'p = \\frac{E}{c} = \\frac{h\\nu}{c} = \\frac{h}{\\lambda}', note: 'the photon momentum, in all three of its costumes: energy over $c$, frequency form, wavelength form.' },
    { kind: 'figure', caption: 'The massless shell: a particle with m = 0 must ride the straight line E = pc \u2014 and riding it, the photon\u2019s energy and momentum are the same thing in different units. The two orange dots are the pinned visible census: the 700 nm photon sits near the origin with 1.771 eV of energy and 9.4658\u00D710\u207B\u00B2\u2078 kg m/s of momentum; the 400 nm photon is far out on the same line with 3.100 eV and 1.6565\u00D710\u207B\u00B2\u2077 kg m/s. Same line, different distance \u2014 wavelength buys position on the shell.', svg: mod2DFig1() },
    { kind: 'callout', tone: 'warn', title: 'No mass, yet momentum', text: 'Newton\u2019s $p = mv$ goes silent for $m = 0$; the shell $E = pc$ takes over. A photon\u2019s momentum is never mass times velocity \u2014 it is energy divided by $c$. The exam trap is to reason \u201Crest mass zero, therefore momentum zero\u201D: the premise is right, the inference is not. Radiation pressure, comet tails and the whole of this lesson exist because that inference fails.' },
    { kind: 'para', text: 'One bookkeeping convenience before the numbers. Since $E = pc$, momentum is often quoted in energy units: $pc$ in electron-volts. The chapter\u2019s pinned conversion constant $hc = 1239.841984$ eV\u00B7nm then does double duty, because $p\\lambda = h$, so $pc \\cdot \\lambda = hc$ in the same units. For the 500 nm photon at the centre of the chapter\u2019s census, $E = 2.480$ eV and therefore $pc = 2.480$ eV: the momentum, quoted in energy units, equals the energy. Dividing by $c$ converts to kilogram-metres per second, and that division is the next section\u2019s whole business.' },

    /* ---------------- section 3: the census ---------------- */
    { kind: 'heading', text: 'Momentum by the Numbers' },
    { kind: 'para', text: 'A formula this short deserves a census. Planck\u2019s constant is $6.62607015\\times10^{-34}$ J\u00B7s, exact by definition since 2019, so $p = h/\\lambda$ is a single division and there is nowhere to hide. At the chapter\u2019s working wavelength, 500 nm of green light, the division gives $p = 1.3252\\times10^{-27}$ kg m/s. To feel the scale: a snail of one gram crawling at one millimetre per second carries $10^{-6}$ kg m/s \u2014 twenty-one orders of magnitude more. One photon of sunlight pushes less than anything you have ever felt. And yet through a window of one square metre on a sunny day flow $3.4\\times10^{21}$ photons each second, and their momenta add up to something measurable \u2014 that is the story of the next section.' },
    { kind: 'table', caption: 'The pinned census: photon energy and momentum across the spectrum. Momentum climbs as wavelength falls \u2014 and the instrument face follows, wave benches at the bottom of the table, the Compton billiard at its top.', head: ['wavelength \u03BB', 'energy E = hc/\u03BB', 'momentum p = h/\u03BB', 'where the quantum shows'], rows: [
      ['0.1 nm (X-ray)', '12.398 keV', '6.6261\u00D710\u207B\u00B2\u2074 kg m/s', 'particle face \u2014 the Compton billiard'],
      ['400 nm (violet)', '3.100 eV', '1.6565\u00D710\u207B\u00B2\u2077 kg m/s', 'photocells of high work function'],
      ['500 nm (green)', '2.480 eV', '1.3252\u00D710\u207B\u00B2\u2077 kg m/s', 'the chapter\u2019s working wavelength'],
      ['600 nm (orange)', '2.066 eV', '1.1043\u00D710\u207B\u00B2\u2077 kg m/s', 'the sodium threshold\u2019s far side'],
      ['700 nm (red)', '1.771 eV', '9.4658\u00D710\u207B\u00B2\u2078 kg m/s', 'wave face \u2014 interference benches'],
    ] },
    { kind: 'para', text: 'The census has one law written all over it: momentum is inversely proportional to wavelength. Double the wavelength, halve the momentum \u2014 the ratio is exact, not approximate, because $h$ cancels: $p(\\lambda_1)/p(\\lambda_2) = \\lambda_2/\\lambda_1$. The pinned pair to remember is the visible bracket: the 400 nm violet photon carries 1.75 times the momentum of the 700 nm red photon, and $1.75 = 700/400$ exactly. In the same spirit the 500 nm photon beats the 600 nm photon by a clean factor of 1.2. No physics beyond one division is doing any work here \u2014 which is precisely why examiners love the ratio questions: they test whether you carry the inverse law in your head.' },
    { kind: 'figure', caption: 'The inverse law at work: p = h/\u03BB drawn as the exact hyperbola, with the pinned census dots \u2014 1.6565, 1.3252, 1.1043 and 0.9466 (all \u00D710\u207B\u00B2\u2077 kg m/s) at 400, 500, 600 and 700 nm. The bracket spanning the visible band reads \u00D71.75 = 700/400: violet momentum versus red. The X-ray point at 0.1 nm would sit 5000 times higher than the top of this frame.', svg: mod2DFig2() },
    { kind: 'para', text: 'Now the far end of the census, where the numbers stop being quaint. An X-ray photon of wavelength 0.1 nm \u2014 five thousand times shorter than green light \u2014 carries $p = 6.6261\\times10^{-24}$ kg m/s: exactly 5000 times the 500 nm value, by the same inverse law. That is the momentum regime where photons begin to push electrons around like respectable billiard balls, and it is no accident that the scattering experiment which finally demonstrated photon momentum (section 6 below) was done with X-rays. Compare regimes properly: hand the electron\u2019s worth of 2.480 eV to a real electron instead of a photon and the electron\u2019s momentum is $\\sqrt{2mE} \\approx 8.5\\times10^{-25}$ kg m/s \u2014 some 640 times the photon\u2019s. Equal energy does not mean equal momentum; the massless carrier is the lightweight of the two.' },
    { kind: 'callout', tone: 'insight', title: 'Twelve orders of wavelength, one law', text: 'From 700 nm red light to the 0.1 nm X-ray the wavelength shrinks by 7000\u00D7 and the momentum swells by the same factor: $9.4658\\times10^{-28}$ \u2192 $6.6261\\times10^{-24}$ kg m/s. One division \u2014 $p = h/\\lambda$ \u2014 spans the whole register. The inverse law is the cheapest formula in the chapter and the most re-asked.' },
    { kind: 'terms', items: [
      { term: 'photon momentum', def: 'the momentum a light quantum carries: $p = E/c = h/\\lambda$ \u2014 nonzero despite zero rest mass, priced entirely by the wavelength.' },
      { term: 'massless shell', def: 'the line $E = pc$ in the energy\u2013momentum plane: the only place a particle with $m = 0$ can live, and the constraint that hands the photon its momentum.' },
    ] },

    /* ---------------- section 4: radiation pressure ---------------- */
    { kind: 'heading', text: 'Radiation Pressure: Light That Pushes' },
    { kind: 'para', text: 'Momentum delivered to a surface per unit area per unit time is, by definition, a pressure \u2014 the same definition that lets a gas push a piston with $p = nkT$. Photons are simply a very sparse gas with very fast molecules. When a photon is absorbed by a wall, the wall must swallow its momentum whole: one $h/\\lambda$ per photon. When a photon is reflected by a perfect mirror, the wall must do more \u2014 first cancel the incoming momentum, then supply the outgoing momentum in the reversed direction \u2014 so each reflected photon pays $2h/\\lambda$. Count the photons striking per second, multiply by what each pays, divide by the area, and the pressure falls out. Remarkably, the wavelength cancels from the final answer: violet light and infrared light of the same intensity push equally hard.' },
    { kind: 'derivation', title: 'Radiation pressure, from the photon census', statement: 'A collimated beam carries energy and momentum in a fixed ratio: each joule of light drags in exactly 1/c kilogram-metres per second of momentum. Pressure is that delivery rate per square metre \u2014 and the wavelength never survives the arithmetic.', steps: [
      { label: 'Flux of photons', formula: '\\dot{N} = \\frac{I\\,A}{E_{\\text{ph}}}', explanation: 'A beam of intensity $I$ sweeps energy $I \\cdot A$ through an area $A$ each second; dividing by the photon energy $E_{\\text{ph}}$ counts photons per second.' },
      { label: 'Momentum each one carries', formula: 'p_{\\text{ph}} = \\frac{E_{\\text{ph}}}{c}', explanation: 'The massless shell again: momentum is energy over $c$ \u2014 every joule carries the same momentum whether violet or infrared.' },
      { label: 'Absorbing wall', formula: 'P = \\frac{\\dot{N}\\,p_{\\text{ph}}}{A} = \\frac{I}{c}', explanation: 'An absorbed photon hands the wall its whole momentum; momentum delivered per area per time is pressure \u2014 the intensity divided by the speed of light.' },
      { label: 'Mirror wall', formula: 'P = \\frac{\\dot{N}\\,(2p_{\\text{ph}})}{A} = \\frac{2I}{c}', explanation: 'A perfect reflector must also cancel the rebounding photon\u2019s momentum, so each photon pays $2p$ \u2014 exactly double, wavelength again cancelled.' },
    ], result: '$P_{\\text{abs}} = \\dfrac{I}{c}$ \u2014 and a perfect mirror pays exactly twice: $P_{\\text{ref}} = \\dfrac{2I}{c}$.' },
    { kind: 'equation', latex: 'P_{\\text{absorb}} = \\frac{I}{c} \\qquad P_{\\text{reflect}} = \\frac{2I}{c}', note: 'radiation pressure at normal incidence; the mirror pays double because it must also reverse the photon\u2019s outgoing momentum.' },
    { kind: 'para', text: 'Evaluate the pair at the one intensity the Sun pins for us. At Earth\u2019s orbit the solar flux is $I = 1361$ W/m\u00B2, the solar constant \u2014 the same number the chapter\u2019s energy census used. An absorbing black surface facing the Sun therefore feels $P = 1361/299792458 = 4.540\\times10^{-6}$ pascals, and a perfect mirror feels $9.080\\times10^{-6}$ pascals, exactly twice. For comparison, the atmosphere on your shoulders presses with 101325 pascals: sunlight\u2019s push is some 22 billion times gentler. Nobody feels it; but nothing in space absorbs it away either, and the number is honest, pinned arithmetic \u2014 intensity divided by an exact constant.' },
    { kind: 'figure', caption: 'Radiation pressure made concrete: an absorbing wall takes one photon-momentum per photon, a mirror takes two, and at the solar constant the pressures are 4.540\u00D710\u207B\u2076 Pa and 9.080\u00D710\u207B\u2076 Pa \u2014 the \u00D72 is exact. The bar census below the panels sets up the sail arithmetic: 1000 m\u00B2 of absorbing sail collects 4.540\u00D710\u207B\u00B3 newtons, and a 100 kg craft gains 4.54\u00D710\u207B\u2075 m/s\u00B2.', svg: mod2DFig3() },
    { kind: 'callout', tone: 'insight', title: 'Tiny pressure, free forever', text: '$4.540\\times10^{-6}$ Pa is about 22 billion times lighter than the atmosphere\u2019s 101325 Pa \u2014 but sunlight never refuels and never tires. Rockets pay for every newton-second with propellant; a sail collects its push from a star for the price of geometry. The exam gives you $I/c$ and $2I/c$; the engineering gives you the rest.' },

    /* ---------------- section 5: the sail ---------------- */
    { kind: 'heading', text: 'The Solar-Sail Census' },
    { kind: 'para', text: 'Turn the pressure into a spacecraft. Force is pressure times area, so the absorbing sail of the census \u2014 $A = 1000$ m\u00B2, a square 32 metres on a side \u2014 collects $F = 4.540\\times10^{-6} \\times 1000 = 4.540\\times10^{-3}$ newtons: the weight of about half a gram on Earth. Give the craft a mass of 100 kg and Newton\u2019s second law delivers $a = F/m = 4.54\\times10^{-5}$ m/s\u00B2. Small \u2014 a car does 0 to 100 in terms of $3$ m/s\u00B2 \u2014 but the sail pays no propellant bill, and the push never stops while the Sun is up. Sustained for one year ($3.156\\times10^7$ s) that acceleration adds $4.54\\times10^{-5} \\times 3.156\\times10^7 \\approx 1.43$ km/s of velocity, for free, every year.' },
    { kind: 'example', title: 'A 1000 m\u00B2 absorbing solar sail rides at Earth\u2019s orbit. Find the pressure it feels, the force on it, and the acceleration of its 100 kg craft.', steps: [
      'Sol. Split the chain: pressure first, then force, then acceleration.',
      'Take the pressure: absorbing, so $P = I/c = 1361/299792458 = 4.540\\times10^{-6}$ Pa.',
      'Now, the force: pressure times area $= 4.540\\times10^{-6} \\times 1000 = 4.540\\times10^{-3}$ N.',
      'Now, the acceleration: $a = F/m = 4.540\\times10^{-3}/100 = 4.54\\times10^{-5}$ m/s\u00B2.',
      'Check: doubling the sail area to 2000 m\u00B2 would double $F$ to $9.080\\times10^{-3}$ N and the acceleration to $9.08\\times10^{-5}$ m/s\u00B2 \u2014 the push is pure geometry.',
      'Hence the Sun, through sunlight alone, drags the craft at $4.54\\times10^{-5}$ m/s\u00B2 \u2014 about 1.43 km/s of extra speed per year, for free.',
    ], answer: 'P = 4.540\u00D710\u207B\u2076 Pa; F = 4.540\u00D710\u207B\u00B3 N; a = 4.54\u00D710\u207B\u2075 m/s\u00B2 (\u2248 1.43 km/s of free \u0394v per year)' },
    { kind: 'para', text: 'The census has two levers, and both are worth naming because the exam pulls them. Area: force is linear in $A$, so doubling the sail area doubles the force \u2014 a 500 m\u00B2 sail takes 2.270\u00D710\u207B\u00B3 N and a 2000 m\u00B2 sail takes 9.080\u00D710\u207B\u00B3 N, always at the same intensity. Mass: acceleration is inversely proportional to $m$, so the same 1000 m\u00B2 sail drags a 200 kg craft at $2.27\\times10^{-5}$ m/s\u00B2, exactly half. And reflectivity: a mirror doubles everything at a stroke, since $2I/c$ replaces $I/c$ \u2014 the same 1000 m\u00B2 as a perfect reflector delivers 9.080\u00D710\u207B\u00B3 N and $9.08\\times10^{-5}$ m/s\u00B2. Three levers, one pressure, no new physics beyond this lesson\u2019s two pinned formulas.' },

    /* ---------------- FOLD 1 (section): Dual Behaviour of Matter ---------------- */
    { kind: 'heading', text: 'Dual Behaviour of Matter' },
    { kind: 'para', text: 'Two facts sit side by side in every laboratory, refusing to merge into one picture. Shine light through a double-slit bench and it interferes \u2014 bands of bright and dark that only a wave, superposing over two paths, can draw. Shine the same light on a vacuum photocell and electrons come out one quantum at a time, $K_{max} = h\\nu - \\phi$ \u2014 a behaviour only a particle census can explain. Neither instrument lies. The fringes are real; the ejected electrons are real. What the classical mind lacked was permission to hold both truths at once. Radiation is said to show dual behaviour when the experiment performed on it decides which face appears: wavelength-scale instruments \u2014 slits, gratings, interferometers \u2014 always see the wave; collision-scale instruments \u2014 photocells, X-ray scatterers \u2014 always see the particle.' },
    { kind: 'callout', tone: 'definition', title: 'Dual behaviour of radiation', text: 'Radiation is said to exhibit dual behaviour when it presents a wave face (interference, diffraction, polarisation \u2014 the superposition of amplitudes) to wavelength-scale instruments and a particle face (photoelectric ejection, photon collisions \u2014 the exchange of quanta) to particle-scale instruments. The two faces are not alternating opinions but two readings of one entity, joined quantitatively by $E = h\\nu$ and $p = h/\\lambda$. Symbolically: an interference bench interrogates the wave, a photocell interrogates the particle \u2014 and the answer each returns is the truth about the same light.' },
    { kind: 'para', text: 'The ledger is best carried as an inventory \u2014 for each instrument, which face does it interrogate, and what does it read out:' },
    { kind: 'list', marker: 'roman', items: [
      'double-slit bench and diffraction grating: wave face \u2014 fringes whose spacing is set by the wavelength $\u03BB$; the particle census has no room for cancelled light plus bright light from nothing',
      'thin-film colours and interferometers: wave face \u2014 phase differences between paths, again pure $\u03BB$ bookkeeping',
      'vacuum photocell: particle face \u2014 one photon kicks out one electron, $K_{max} = h\u03BD \u2212 \u03C6$, intensity changing the count but never the energy',
      'X-ray scattering off electrons (the Compton billiard, section 6): particle face \u2014 wavelength changes on collision exactly as momentum conservation demands',
    ] },
    { kind: 'figure', caption: 'The two-instrument ledger: to the left, wavelength-scale benches read the wave face (interference, diffraction, polarisation); to the right, collision-scale instruments read the particle face (photoelectric ejection, the Compton billiard). The hinge that joins the columns is p = h/\u03BB \u2014 a wave\u2019s wavelength on the right side of the bar, a particle\u2019s momentum on the left.', svg: mod2DFig5() },
    { kind: 'para', text: 'Why must one entity carry both faces? Because $p = h/\\lambda$ forces it. The fringes prove the beam has a wavelength $\u03BB$; the shell proof proved a beam with energy also has momentum $p = h/\u03BB$; so the beam that draws fringes is the same beam that delivers momentum packets. Deny either face and the other collapses: a pure wave carries momentum smoothly, not in quanta \u2014 yet the photoelectric effect counts quanta; a pure particle stream cannot superpose with itself \u2014 yet fringes exist. The dual behaviour is not a compromise or a mood; it is what one invariant \u2014 Planck\u2019s constant standing between two readings \u2014 makes compulsory.' },
    { kind: 'example', title: 'Sort the bench: a double-slit assembly, a diffraction grating, a vacuum photocell, and a graphite X-ray scatterer \u2014 which face does each interrogate?', steps: [
      'Sol. Split by instrument: what does each one DO to the beam?',
      'Take the double slits and the grating: both superpose the beam across path differences of order $\u03BB$ and read out fringe patterns. Superposition is the wave\u2019s signature act \u2014 wave face.',
      'Now, the photocell: light ejects electrons one quantum at a time, $K_{max} = h\u03BD \u2212 \u03C6$, with brighter light raising the count but never the energy. One-for-one exchange \u2014 particle face.',
      'Now, the graphite scatterer: the X-ray leaves with a longer wavelength after colliding with an electron, a billiard\u2019s outcome. Momentum delivered in one packet \u2014 particle face.',
      'Hence the sorting: slits and grating \u2192 wave face; photocell and Compton scatterer \u2192 particle face \u2014 and the instrument, not the light, picks the face.',
    ], answer: 'double slits and grating \u2192 wave face (fringes); photocell and graphite scatterer \u2192 particle face (quanta exchanged)' },
    { kind: 'callout', tone: 'exam', title: 'Where the exam lives', text: 'JEE Main and Advanced carry the ledger as Unit 17, \u201CDual Nature of Radiation and Matter\u201D: expect the two-instrument sorting, $p = h/\u03BB$ numerics, and radiation pressure $I/c$ and $2I/c$ at normal incidence. AP Physics 2 phrases the same census through the photon model of light and wave\u2013particle duality; the IPhO syllabus lists photon momentum among its quantum-physics essentials. The sorting question is nearly free marks if the inventory above is memorised.' },

    /* ---------------- FOLD 2 (section): Compton Named ---------------- */
    { kind: 'heading', text: 'Compton Named' },
    { kind: 'para', text: 'In 1923 Arthur Compton did the experiment that made photon momentum undeniable. He scattered X-rays off graphite and watched the scattered beam: alongside the incoming wavelength, a second, longer wavelength appeared. The wave theory of scattering \u2014 Thomson\u2019s \u2014 had no room for this: an electron driven by a passing wave should re-radiate at exactly the driving frequency, so the wavelength should survive the collision unchanged. But treat the encounter as billiards \u2014 one photon of momentum $p = h/\\lambda$ striking a loosely bound electron, both energy and momentum conserved \u2014 and a wavelength change follows immediately: the photon hands the electron some of its energy, and since $p = E/c$ for a photon, less energy means less momentum means a longer wavelength. Compton\u2019s shift is the recoil of a quantum billiard, written in wavelength.' },
    { kind: 'callout', tone: 'definition', title: 'The Compton shift (named)', text: 'A photon scattered by a free electron through an angle $\u03B8$ is said to undergo the Compton shift $\u0394\u03BB = \u03BB\u2032 \u2212 \u03BB = \\dfrac{h}{m_e c}(1 - \\cos\\theta)$: its wavelength grows by an amount set only by the scattering angle. The constant $\\dfrac{h}{m_e c} = \u03BB_C = 2.4263102389\\times10^{-12}$ m $= 2.426$ pm (CODATA-2018) is the Compton wavelength of the electron \u2014 the natural unit of the shift.' },
    { kind: 'equation', latex: '\\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta)', note: 'the Compton shift, named; $h/(m_e c) = \u03BB_C = 2.4263102389\u00D710^{-12}$ m $= 2.426$ pm (CODATA-2018).' },
    { kind: 'para', text: 'The formula pays out two census values immediately, and both are pinned. At $\\theta = 90\u00B0$, $\\cos\u03B8 = 0$ and the shift is exactly one Compton wavelength: $\\Delta\u03BB = 2.426$ pm. At $\\theta = 180\u00B0$ \u2014 backscatter, the photon bounced straight back toward its source \u2014 $\\cos\u03B8 = -1$, the factor doubles to $1-(-1) = 2$, and the shift is $4.853$ pm, the maximum possible. Everywhere between, $\\Delta\u03BB$ slides smoothly between 0 and 4.853 pm. And here is the property that made the shift a clean test of the photon picture: at fixed angle the shift is the same for every incident wavelength. It contains no $\u03BB$ at all. A 0.05 nm X-ray and a 0.2 nm X-ray scattered at 90\u00B0 both gain exactly 2.426 pm; what changes between them is only the relative size of the gain \u2014 4.85% of the shorter wave, 1.21% of the longer \u2014 which is why X-rays, with wavelengths comparable to the shift itself, were the only regime where the effect was visible.' },
    { kind: 'figure', caption: 'The Compton billiard: an X-ray photon strikes a loosely bound electron and leaves at angle \u03B8 with a longer wavelength \u03BB\u2032 = \u03BB + \u0394\u03BB, while the electron recoils. The box names the shift: \u0394\u03BB = (h/m\u2091c)(1 \u2212 cos \u03B8), built from the Compton wavelength 2.426 pm \u2014 2.426 pm at 90\u00B0, 4.853 pm at 180\u00B0, and nothing else enters but the angle.', svg: mod2DFig4() },
    { kind: 'derivation', title: 'The Compton shift, in four moves', statement: 'Treat the photon and one loosely bound electron as a relativistic billiard: conserve energy and momentum exactly, eliminate the electron\u2019s recoil quantities, and the named shift is what survives. Chapter 4 does the full algebra and the spectra; here is the skeleton.', steps: [
      { label: 'Energy ledger', formula: "h\\nu + m_ec^2 = h\\nu' + \\gamma m_ec^2", explanation: 'The photon hands over part of its energy; the electron\u2019s total energy climbs from its rest value $m_ec^2$ to $\u03B3m_ec^2$.' },
      { label: 'Momentum ledger, both axes', formula: "\\frac{h\\nu}{c} = \\frac{h\\nu'}{c}\\cos\\theta + \\gamma m_e v\\cos\\varphi, \\qquad 0 = \\frac{h\\nu'}{c}\\sin\\theta - \\gamma m_e v\\sin\\varphi", explanation: 'The scattered photon leaves at angle $\u03B8$, the electron at angle $\u03C6$; the incoming beam has no sideways momentum, so the two sideways contributions must cancel.' },
      { label: 'Eliminate the electron', formula: '\\text{square, add, and use } \\gamma^2 = \\frac{1}{1 - v^2/c^2}', explanation: 'Squaring both ledgers and adding kills $\u03C6$ and $v$ together \u2014 the relativistic identity does the dirty work, leaving only $h$, $m_e$, $c$ and $\u03B8$.' },
      { label: 'Read the survivor', formula: "\\lambda' - \\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta)", explanation: 'The incident wavelength has cancelled: the shift is angle-only, a fact the census above cashes in at 90\u00B0 and 180\u00B0.' },
    ], result: '$\\Delta\\lambda = \\dfrac{h}{m_e c}(1 - \\cos\\theta) = \\lambda_C(1 - \\cos\\theta)$, with $\\lambda_C = h/(m_e c) = 2.426$ pm \u2014 named, and angle-only.' },
    { kind: 'para', text: 'Run the visibility numbers honestly, because they carry the historical punch. Against 500 nm sunlight, a 2.426 pm shift is a relative nudge of $2.426/5\\times10^5 \\approx 4.85\\times10^{-6}$ \u2014 half a part per hundred thousand, utterly invisible in any spectrometer of the 1920s. Against 50 pm X-rays the same shift is 4.85 per cent \u2014 a second spectral line, cleanly resolved, sitting right beside the unshifted one. That contrast \u2014 same shift, different visibility \u2014 is why the photon billiard had to be caught with X-rays, and it is the sharpest illustration of this lesson\u2019s recurring theme: the shift formula carries the particle face, and only the most collision-scale instruments get to see it.' },
    { kind: 'example', title: 'X-rays of wavelength 50 pm scatter off free electrons at 90\u00B0 and at 180\u00B0. Find both scattered wavelengths.', steps: [
      'Sol. Split: the shift is angle-only, one evaluation per angle.',
      'Take the constant: $\u03BB_C = h/(m_ec) = 2.426$ pm (CODATA-2018).',
      'Now, $\u03B8 = 90\u00B0$: $\u0394\u03BB = \u03BB_C(1 - \\cos 90\u00B0) = \u03BB_C(1 - 0) = 2.426$ pm, so $\u03BB\u2032 = 50 + 2.426 = 52.426$ pm.',
      'Now, $\u03B8 = 180\u00B0$: $\u0394\u03BB = \u03BB_C(1 - (-1)) = 2\u03BB_C = 4.853$ pm, so $\u03BB\u2032 = 54.853$ pm.',
      'Check: the same 2.426 pm machinery at both angles \u2014 only the factor $(1 - \\cos\,\u03B8)$ changes; relative to the incident 50 pm the two shifts are 4.85% and 9.71%.',
      'Hence the scattered spectrum carries two new lines \u2014 52.426 pm and 54.853 pm \u2014 shifted by exactly one and exactly two Compton wavelengths.',
    ], answer: '\u03BB\u2032 = 52.426 pm at 90\u00B0 (shift 2.426 pm); \u03BB\u2032 = 54.853 pm at 180\u00B0 (shift 4.853 pm)' },
    { kind: 'callout', tone: 'insight', title: 'Why Compton needed X-rays', text: 'The shift is angle-only: 2.426 pm at 90\u00B0 whatever the incident wavelength. Against 500 nm sunlight that is a 0.0005% nudge \u2014 invisible; against 50 pm X-rays it is 4.85% \u2014 a second spectral line, unmistakable. The formula never changes; only the regime that can resolve it does. This is the two-instrument ledger of section 5 in action: the collision-scale face shows only to collision-scale instruments.' },
    { kind: 'para', text: 'A pointer before the exercises. What this lesson carries is the named shift and its census: the formula, the Compton wavelength 2.426 pm, the two pinned values at 90\u00B0 and 180\u00B0, and the angle-only property. What chapter 4 \u2014 X-Rays and the Compton Craft \u2014 carries is the full machinery: the measured spectra with their paired shifted and unshifted lines, the kinematics of the recoiling electron, the relation between the two scattering angles, and the craft questions that close the X-ray story. When you reach that chapter, today\u2019s named shift is the key it hands you at the door.' },
    { kind: 'callout', tone: 'warn', title: 'The chapter 4 pointer, pinned', text: 'The FULL Compton craft \u2014 measured spectra, electron kinematics, the recoil-angle pairs \u2014 rides chapter 4, X-Rays and the Compton Craft. This lesson owns the named shift alone: $\u0394\u03BB = (h/m_e c)(1 - \\cos\u03B8)$ with its 90\u00B0 and 180\u00B0 census. Do not expect the spectral craft here, and do not re-derive it there \u2014 carry the formula across the chapters.' },

    /* ---------------- section 7: the close ---------------- */
    { kind: 'heading', text: 'The Lesson in One Breath' },
    { kind: 'para', text: 'Assemble the ledger and it reads as one sentence: relativity\u2019s invariant $E^2 = p^2c^2 + m^2c^4$ collapses for $m = 0$ to $E = pc$, so the photon\u2019s energy packet drags a momentum packet with it, $p = h/\\lambda$; the packet census runs from $9.4658\\times10^{-28}$ kg m/s at 700 nm to $6.6261\\times10^{-24}$ at 0.1 nm, inversely as the wavelength; the momentum flux is a pressure, $I/c$ absorbed and $2I/c$ reflected, worth $4.540\\times10^{-6}$ Pa and $9.080\\times10^{-6}$ Pa at the solar constant $1361$ W/m\u00B2; and 1000 m\u00B2 of absorbing sail therefore takes $4.540\\times10^{-3}$ N and a 100 kg craft gains $4.54\\times10^{-5}$ m/s\u00B2. The same $p = h/\\lambda$ that pushes sails forced the exam\u2019s two-instrument ledger \u2014 dual behaviour \u2014 and in 1923 it wrote its signature on scattered X-rays: the Compton shift, named $\u0394\u03BB = (h/m_ec)(1 - \\cos\u03B8)$ with $\u03BB_C = 2.426$ pm.' },
    { kind: 'list', marker: 'roman', items: [
      'the shell: $m = 0$ forces $E = pc$; with $E = h\u03BD$ and $c = \u03BD\u03BB$ this is $p = h/\u03BB$ \u2014 one division from the invariant to the census',
      'the census: 1.3252\u00D710\u207B\u00B2\u2077 kg m/s at 500 nm, 1.1043\u00D710\u207B\u00B2\u2077 at 600 nm, and the visible bracket 400/700 = 1.75 exactly',
      'the push: $P = I/c$ absorbing, $2I/c$ reflecting \u2014 at $I = 1361$ W/m\u00B2 that is 4.540\u00D710\u207B\u2076 Pa and 9.080\u00D710\u207B\u2076 Pa',
      'the sail: 1000 m\u00B2 absorbing \u2192 4.540\u00D710\u207B\u00B3 N; 100 kg \u2192 4.54\u00D710\u207B\u2075 m/s\u00B2; doubling the area doubles the force',
      'the folds: dual behaviour \u2014 the instrument decides the face; Compton named \u2014 $\u0394\u03BB = \u03BB_C(1 - \\cos\u03B8)$, 2.426 pm at 90\u00B0, 4.853 pm at 180\u00B0, angle-only, full craft in chapter 4',
    ] },
    { kind: 'terms', items: [
      { term: 'radiation pressure', def: 'momentum delivered per unit area per unit time by a beam: $I/c$ on an absorbing surface, $2I/c$ on a perfect reflector, at normal incidence.' },
      { term: 'solar constant', def: 'the solar energy flux at Earth\u2019s orbit, $I = 1361$ W/m\u00B2 \u2014 the pinned intensity of this lesson\u2019s pressure and sail census.' },
      { term: 'solar sail', def: 'a large, thin, reflective or absorbing sheet that propels a craft by radiation pressure alone: force $P \\cdot A$, acceleration $P A / M$, no propellant.' },
      { term: 'dual behaviour of radiation', def: 'the wave face (interference, diffraction) shown to wavelength-scale instruments and the particle face (ejection, collisions) shown to collision-scale instruments \u2014 the instrument decides.' },
      { term: 'Compton shift', def: 'the wavelength gain $\u0394\u03BB = (h/m_e c)(1 - \\cos\u03B8)$ of a photon scattered by a free electron; angle-only, maximum $2\u03BB_C$ at 180\u00B0.' },
      { term: 'Compton wavelength', def: '$\u03BB_C = h/(m_e c) = 2.4263102389\\times10^{-12}$ m $= 2.426$ pm (CODATA-2018) \u2014 the shift\u2019s natural unit, one $\u03BB_C$ per 90\u00B0 of scattering.' },
    ] },
    { kind: 'formula', name: 'Photon momentum', latex: 'p = \\frac{h}{\\lambda} = \\frac{E}{c}', note: 'the census: 1.3252\u00D710\u207B\u00B2\u2077 kg m/s at 500 nm; 1.1043\u00D710\u207B\u00B2\u2077 at 600 nm; 6.6261\u00D710\u207B\u00B2\u2074 at 0.1 nm.' },
    { kind: 'formula', name: 'Radiation pressure (normal incidence)', latex: 'P_{\\text{abs}} = \\frac{I}{c}, \\qquad P_{\\text{ref}} = \\frac{2I}{c}', note: 'at the solar constant I = 1361 W/m\u00B2: 4.540\u00D710\u207B\u2076 Pa and 9.080\u00D710\u207B\u2076 Pa.' },
    { kind: 'formula', name: 'Solar-sail push', latex: 'F = P\\,A \\;\\Rightarrow\\; a = \\frac{P\\,A}{M}', note: '1000 m\u00B2 absorbing sail: 4.540\u00D710\u207B\u00B3 N; a 100 kg craft: 4.54\u00D710\u207B\u2075 m/s\u00B2; F scales linearly with A.' },
    { kind: 'formula', name: 'Compton shift (named)', latex: '\\Delta\\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta) = \\lambda_C (1 - \\cos\\theta)', note: '\u03BB_C = 2.426 pm (CODATA-2018); shift(90\u00B0) = 2.426 pm, shift(180\u00B0) = 4.853 pm; angle-only.' },
    { kind: 'callout', tone: 'historical', title: 'Four centuries of light pressure', text: 'Kepler (1610) blamed sunlight for comet tails streaming away from the Sun \u2014 the first radiation-pressure argument on record. Maxwell (1865) computed the pressure from his field equations; Lebedev (1901) and Nichols and Hull (1903) measured it on the bench. Einstein (1905) quantised the push \u2014 each joule of light carries $1/c$ kg m/s of momentum \u2014 and Compton (1923) caught the quantum billiard red-handed in the X-ray shift that now bears his name, collecting the 1927 Nobel Prize for it. The formula this lesson built in one division took three centuries to earn.' },
    { kind: 'para', text: 'Close the loop that opened the lesson. Kepler saw comet tails and guessed that light pushes; Maxwell said how much; Einstein said the push comes in packets of momentum $h/\\lambda$; Compton caught a packet mid-collision and read its momentum off the recoil. Every number in the chain \u2014 $1.3252\\times10^{-27}$ kg m/s at 500 nm, $4.540\\times10^{-6}$ Pa at the solar constant, $2.426$ pm per 90\u00B0 of Compton angle \u2014 is one division away from $p = h/\\lambda$. The photon\u2019s momentum is the chapter\u2019s quiet master formula: small enough to hide for three centuries, sharp enough to name a Nobel Prize.' },
    /* ---------------- self-check quiz (key [3,4,2,2,0], probed FREE) ---------------- */
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The momentum of a single 500 nm photon is',
        options: ['3.313\u00D710\u207B\u2074\u2070 kg m/s', '6.626\u00D710\u207B\u00B3\u2074 kg m/s', '2.480 kg m/s', '1.3252\u00D710\u207B\u00B2\u2077 kg m/s', '3.973\u00D710\u207B\u00B9\u2079 kg m/s'],
        answer: 3,
        explain: 'One division: p = h/\u03BB = 6.62607015\u00D710\u207B\u00B3\u2074 / 5.00\u00D710\u207B\u2077 = 1.3252\u00D710\u207B\u00B2\u2077 kg m/s. The 3.313\u00D710\u207B\u2074\u2070 value multiplies h by \u03BB instead of dividing; 6.626\u00D710\u207B\u00B3\u2074 is Planck\u2019s constant itself, never divided by the wavelength; 2.480 is the photon\u2019s ENERGY in eV mislabelled as momentum; and 3.973\u00D710\u207B\u00B9\u2079 J is the energy in joules (hc/\u03BB), not the energy over c. Momentum without mass rides on E/c \u2014 and h/\u03BB is that same number.',
      },
      {
        q: 'Sunlight of intensity 1361 W/m\u00B2 falls normally on a surface that ABSORBS it completely. The radiation pressure is',
        options: ['4.540\u00D710\u207B\u00B3 Pa', '1.361\u00D710\u207B\u00B3 Pa', '9.080\u00D710\u207B\u2076 Pa', '4.540\u00D710\u207B\u2079 Pa', '4.540\u00D710\u207B\u2076 Pa'],
        answer: 4,
        explain: 'An absorbing surface takes I/c: 1361/299792458 = 4.540\u00D710\u207B\u2076 Pa. The 9.080\u00D710\u207B\u2076 Pa value is the perfect-reflector pressure, 2I/c \u2014 the trap is forgetting that the doubling belongs to mirrors, not absorbers. 4.540\u00D710\u207B\u00B3 Pa misreads the 1000 m\u00B2 sail FORCE (4.540\u00D710\u207B\u00B3 N) as a pressure; 1.361\u00D710\u207B\u00B3 is the intensity rescaled by hand; and 4.540\u00D710\u207B\u2079 slips three decimal places on the same division.',
      },
      {
        q: 'Light draws interference fringes on one bench and ejects electrons in a photocell on another. The dual behaviour of radiation says the light is',
        options: ['a wave only \u2014 the fringes settle it for good', 'a particle only \u2014 the ejection settles it for good', 'both: a wave face to wavelength-scale instruments and a particle face to collision-scale instruments \u2014 the instrument decides', 'a wave at low intensity and a particle at high intensity', 'neither \u2014 it is a classical field with no quantum face'],
        answer: 2,
        explain: 'The two-instrument ledger is the definition: slits, gratings and interferometers interrogate the wave (fringes from superposition), photocells and Compton scatterers interrogate the particle (one photon, one electron; momentum in packets). Neither face cancels the other \u2014 p = h/\u03BB carries both words. The intensity option is the photoelectric trap: intensity changes the COUNT of electrons, never their energy, so intensity never switches the face.',
      },
      {
        q: 'An X-ray photon scatters from a free electron through 90\u00B0. Its wavelength shift \u0394\u03BB is',
        options: ['0 pm \u2014 the shift vanishes at 90\u00B0', '4.853 pm', '2.426 pm', '2.426 nm', '1.213 pm'],
        answer: 2,
        explain: '\u0394\u03BB = \u03BB_C(1 \u2212 cos \u03B8) with \u03BB_C = h/(m_e c) = 2.4263102389\u00D710\u207B\u00B9\u00B2 m = 2.426 pm (CODATA-2018); at 90\u00B0 the cosine is zero, so the shift is exactly one Compton wavelength. The 4.853 pm value is the 180\u00B0 backscatter (the factor doubles); 1.213 pm would be half the shell, belonging to \u03B8 = 60\u00B0; 2.426 nm slips the units by 1000\u00D7; and the shift vanishes only at \u03B8 = 0\u00B0, never at 90\u00B0.',
      },
      {
        q: 'The full Compton craft \u2014 the measured scattered spectra and the recoiling electron\u2019s kinematics \u2014 is developed',
        options: ['in chapter 4, X-Rays and the Compton Craft', 'in lesson 2.1, Einstein\u2019s Equation', 'in this lesson\u2019s exercises only', 'nowhere \u2014 the named shift is the whole story', 'in the chapter 1 radiation-law lessons'],
        answer: 0,
        explain: 'This lesson pins the pointer in prose: it carries the NAMED shift \u2014 the formula, \u03BB_C = 2.426 pm, the 90\u00B0/180\u00B0 census and the angle-only property \u2014 while the FULL craft (spectra with shifted and unshifted lines, electron kinematics, recoil-angle pairs) rides chapter 4, X-Rays and the Compton Craft. Lesson 2.1 owns the energy quantum E = h\u03BD, not the collision; the exercises drill the named shift but cannot replace the spectra; and chapter 1’s radiation laws predate the photon billiard entirely.',
      },
    ] },

    /* ---------------- exercises (15: L1..L6 = 2/3/3/3/2/2) ---------------- */
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Compute the momentum of a 600 nm photon, in kg m/s.',
          solution: [
            'Sol. Split: one division, p = h/\u03BB.',
            'Take the numbers: h = 6.62607015\u00D710\u207B\u00B3\u2074 J s and \u03BB = 600 nm = 6.00\u00D710\u207B\u2077 m.',
            'Now, divide: p = 6.62607015\u00D710\u207B\u00B3\u2074 / 6.00\u00D710\u207B\u2077 = 1.1043\u00D710\u207B\u00B2\u2077 kg m/s.',
            'Hence the orange photon\u2019s momentum \u2014 quoted in energy units it would read pc = 2.066 eV, the photon\u2019s energy.',
          ],
          answer: 'p = 1.1043\u00D710\u207B\u00B2\u2077 kg m/s',
        },
        {
          q: 'Compute the momentum of a 0.1 nm X-ray photon and state how many times larger it is than the 600 nm photon\u2019s.',
          solution: [
            'Sol. Split: same division, then the ratio by the inverse law.',
            'Take the wavelength: \u03BB = 0.1 nm = 1.00\u00D710\u207B\u00B9\u2070 m.',
            'Now, divide: p = 6.62607015\u00D710\u207B\u00B3\u2074 / 1.00\u00D710\u207B\u00B9\u2070 = 6.6261\u00D710\u207B\u00B2\u2074 kg m/s.',
            'Now, the ratio: momenta are inversely proportional to wavelengths, so p(0.1 nm)/p(600 nm) = 600/0.1 = 6000.',
            'Hence the X-ray photon carries 6.6261\u00D710\u207B\u00B2\u2074 kg m/s \u2014 6000\u00D7 the orange photon\u2019s momentum, which is why X-rays, not sunlight, play billiards.',
          ],
          answer: 'p = 6.6261\u00D710\u207B\u00B2\u2074 kg m/s, exactly 6000\u00D7 the 600 nm value',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Verify with the pinned census that the 500 nm photon beats the 600 nm photon in momentum by a factor of exactly 1.2.',
          solution: [
            'Sol. Split: evaluate both momenta, then take the ratio.',
            'Take the census: p(500 nm) = 1.3252\u00D710\u207B\u00B2\u2077 and p(600 nm) = 1.1043\u00D710\u207B\u00B2\u2077 kg m/s.',
            'Now, the ratio: 1.32521/1.10434 = 1.2000.',
            'Check: the inverse law predicts the ratio as 600/500 = 1.2 exactly \u2014 h cancels from the quotient.',
            'Hence the census certifies the inverse law: the shorter photon carries 1.2\u00D7 the momentum.',
          ],
          figures: [{ svg: mod2DFig6(), caption: 'The momentum census the ratio comes from: bars of 0.9466, 1.1043, 1.3252, 1.6565, 2.2087 and 3.3130 (\u00D710\u207B\u00B2\u2077 kg m/s) for 700 down to 200 nm, with the 0.1 nm X-ray 5000\u00D7 above the 500 nm value \u2014 off the chart.' }],
          answer: '1.3252\u00D710\u207B\u00B2\u2077 / 1.1043\u00D710\u207B\u00B2\u2077 = 1.2000 = 600/500 exactly',
        },
        {
          q: 'Sunlight of intensity I = 1361 W/m\u00B2 (the solar constant) falls normally on a black, fully absorbing panel. Find the radiation pressure on it.',
          solution: [
            'Sol. Split: absorbing means P = I/c, one division.',
            'Take the constants: I = 1361 W/m\u00B2 and c = 299792458 m/s, exact.',
            'Now, divide: P = 1361/299792458 = 4.540\u00D710\u207B\u00B6 Pa.',
            'Check: no area appears \u2014 pressure is per square metre by definition; the panel\u2019s size enters only when the force is wanted.',
            'Hence the absorbing panel feels 4.540\u00D710\u207B\u00B6 pascals \u2014 about 22 billion times lighter than the atmosphere\u2019s 101325 Pa.',
          ],
          figures: [{ svg: mod2DFig7(), caption: 'The arithmetic chain: 1361 W/m\u00B2 divided by c gives the absorbing pressure 4.540\u00D710\u207B\u2076 Pa; the mirror\u2019s doubling gives 9.080\u00D710\u207B\u2076 Pa; times the 1000 m\u00B2 sail area and over the 100 kg mass, the acceleration 4.54\u00D710\u207B\u2075 m/s\u00B2.' }],
          answer: 'P = 4.540\u00D710\u207B\u2076 Pa',
        },
        {
          q: 'The same sunlight now falls on a perfect mirror. Find the pressure, and explain in one sentence why it is exactly double the absorbing value.',
          solution: [
            'Sol. Split: reflecting means P = 2I/c.',
            'Take the doubling: each photon must have its incoming momentum cancelled AND its outgoing momentum supplied, so every photon pays 2p instead of p.',
            'Now, the pressure: P = 2 \u00D7 1361/299792458 = 9.080\u00D710\u207B\u2076 Pa.',
            'Hence the mirror feels 9.080\u00D710\u207B\u2076 Pa \u2014 exactly double the absorber\u2019s 4.540\u00D710\u207B\u2076 Pa, because momentum reversal pays twice.',
          ],
          answer: 'P = 9.080\u00D710\u207B\u2076 Pa \u2014 exactly 2I/c, since a mirror both stops and re-launches each photon',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A 1000 m\u00B2 absorbing solar sail faces the Sun at Earth\u2019s orbit and carries a 100 kg craft. Find the force on the sail and the craft\u2019s acceleration.',
          solution: [
            'Sol. Split: pressure, then force, then acceleration.',
            'Take the pressure from the census: absorbing, P = I/c = 4.540\u00D710\u207B\u2076 Pa.',
            'Now, the force: F = P\u00B7A = 4.540\u00D710\u207B\u2076 \u00D7 1000 = 4.540\u00D710\u207B\u00B3 N.',
            'Now, the acceleration: a = F/m = 4.540\u00D710\u207B\u00B3/100 = 4.54\u00D710\u207B\u2075 m/s\u00B2.',
            'Hence sunlight alone drags the craft at 4.54\u00D710\u207B\u2075 m/s\u00B2 \u2014 about 1.43 km/s of extra speed for every year the sail rides full-on.',
          ],
          figures: [{ svg: mod2DFig7(), caption: 'The sail census as a chain: 1361 \u2192 \u00F7c \u2192 4.540\u00D710\u207B\u2076 Pa \u2192 \u00D71000 m\u00B2 \u2192 4.540\u00D710\u207B\u00B3 N \u2192 \u00F7100 kg \u2192 4.54\u00D710\u207B\u2075 m/s\u00B2 \u2014 each box one multiplication or division.' }],
          answer: 'F = 4.540\u00D710\u207B\u00B3 N; a = 4.54\u00D710\u207B\u2075 m/s\u00B2',
        },
        {
          q: 'State the two-instrument ledger of the dual behaviour of matter, and place each of these on its correct face: a diffraction grating, a vacuum photocell, a double-slit bench, a graphite X-ray scatterer.',
          solution: [
            'Sol. Split the definition from the sorting.',
            'Take the definition: radiation shows dual behaviour when wavelength-scale instruments read the wave face (superposition) and collision-scale instruments read the particle face (quanta exchanged).',
            'Now, the sorting: the grating and the double-slit bench superpose the beam over path differences of order \u03BB and draw fringes \u2014 wave face.',
            'Now, the photocell: one photon ejects one electron with K_max = h\u03BD \u2212 \u03C6 \u2014 particle face. The graphite scatterer: the photon bounces with a wavelength shift \u2014 particle face.',
            'Hence grating and slits \u2192 wave; photocell and Compton scatterer \u2192 particle \u2014 the exam register (JEE Unit 17, AP Physics 2) asks exactly this sorting.',
          ],
          answer: 'wave face: grating, double slits (fringes); particle face: photocell (ejection), graphite scatterer (Compton shift)',
        },
        {
          q: 'An X-ray photon scatters from a free electron through exactly 90\u00B0. Compute its wavelength shift, quoting the constant you use.',
          solution: [
            'Sol. Split: the named shift, one cosine.',
            'Take the constant: \u03BB_C = h/(m_e c) = 2.4263102389\u00D710\u207B\u00B9\u00B2 m = 2.426 pm (CODATA-2018).',
            'Now, the shift: \u0394\u03BB = \u03BB_C(1 \u2212 cos 90\u00B0) = \u03BB_C(1 \u2212 0) = \u03BB_C.',
            'Hence the 90\u00B0 shift is 2.426 pm \u2014 exactly one Compton wavelength, whatever the incident X-ray\u2019s wavelength.',
          ],
          answer: '\u0394\u03BB = \u03BB_C = 2.426 pm at 90\u00B0',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A 0.1 nm X-ray photon scatters straight back toward its source (\u03B8 = 180\u00B0) from a free electron. Find the shift and the scattered wavelength.',
          solution: [
            'Sol. Split: the named shift at backscatter.',
            'Take the cosine: cos 180\u00B0 = \u22121, so the factor is 1 \u2212 (\u22121) = 2 \u2014 the maximum possible.',
            'Now, the shift: \u0394\u03BB = 2\u03BB_C = 2 \u00D7 2.426 pm = 4.853 pm.',
            'Now, the scattered wavelength: \u03BB\u2032 = \u03BB + \u0394\u03BB = 100 pm + 4.853 pm = 104.853 pm.',
            'Hence backscatter carries the largest shift the billiard allows: 4.853 pm, and the photon leaves at 104.853 pm.',
          ],
          figures: [{ svg: mod2DFig8(), caption: 'The shift census at work: the \u0394\u03BB(\u03B8) curve climbs from zero through 2.426 pm at 90\u00B0 to its maximum 4.853 pm at 180\u00B0 \u2014 the backscatter point this question evaluates, with the same shift guaranteed at every incident wavelength.' }],
          answer: '\u0394\u03BB = 4.853 pm (2\u03BB_C); \u03BB\u2032 = 104.853 pm',
        },
        {
          q: 'Show that the Compton shift is angle-only: evaluate \u0394\u03BB at 90\u00B0 for incident X-rays of 0.05 nm and of 0.20 nm, and compare the two RELATIVE shifts.',
          solution: [
            'Sol. Split: the absolute shift first, the relative second.',
            'Take the shift: \u0394\u03BB = \u03BB_C(1 \u2212 cos 90\u00B0) = \u03BB_C = 2.426 pm \u2014 the formula contains no \u03BB, so both incident wavelengths shift identically.',
            'Now, the relative shifts: 2.426 pm is 2.426/50 = 4.85% of the 0.05 nm beam but 2.426/200 = 1.21% of the 0.20 nm beam.',
            'Check: same absolute shift, four-times-smaller relative effect at four-times-longer wavelength \u2014 the visibility law.',
            'Hence the shift is angle-only in absolute terms; only its relative size depends on \u03BB \u2014 which is why X-rays of short \u03BB made the effect visible.',
          ],
          answer: 'both shifts 2.426 pm; relative shifts 4.85% (0.05 nm) vs 1.21% (0.20 nm) \u2014 angle-only absolutely, \u03BB-dependent relatively',
        },
        {
          q: 'Two absorbing sails face the Sun at Earth\u2019s orbit: one of 500 m\u00B2, one of 1000 m\u00B2. Compute both forces and verify what doubling the area does.',
          solution: [
            'Sol. Split: one pressure, two areas.',
            'Take the pressure: absorbing, P = I/c = 4.540\u00D710\u207B\u2076 Pa, the same for both sails.',
            'Now, the small sail: F = 4.540\u00D710\u207B\u2076 \u00D7 500 = 2.270\u00D710\u207B\u00B3 N.',
            'Now, the doubled sail: F = 4.540\u00D710\u207B\u2076 \u00D7 1000 = 4.540\u00D710\u207B\u00B3 N.',
            'Hence doubling the area doubles the force, exactly \u2014 radiation push is pure geometry: F = (I/c)\u00B7A, linear in A.',
          ],
          answer: '2.270\u00D710\u207B\u00B3 N and 4.540\u00D710\u207B\u00B3 N \u2014 doubling A doubles F exactly',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A 100 kg sailcraft with a 1000 m\u00B2 absorbing sail starts from rest, riding full-on at Earth\u2019s orbit. How long does it take to gain 100 m/s of speed, in days?',
          solution: [
            'Sol. Split: acceleration from the census, then time from kinematics.',
            'Take the acceleration: a = F/m = 4.540\u00D710\u207B\u00B3/100 = 4.54\u00D710\u207B\u2075 m/s\u00B2.',
            'Now, the kinematics: from rest, v = a\u00B7t, so t = v/a = 100/4.54\u00D710\u207B\u2075 = 2.203\u00D710\u207B\u2076 s.',
            'Now, convert: 2.203\u00D710\u207B\u2076 s / 86400 s per day = 25.5 days.',
            'Hence a little over three weeks of steady sunlight buys 100 m/s \u2014 slow by rocket standards, free by any standards.',
          ],
          answer: 't = 2.203\u00D710\u207B\u2076 s \u2248 25.5 days',
        },
        {
          q: 'Model the Sun\u2019s light as if ALL of its 1361 W/m\u00B2 arrived as 500 nm photons (the chapter\u2019s honest census model). How many photons strike one square metre of sail each second, and what force do they deliver? Check the force against P = I/c.',
          solution: [
            'Sol. Split: the count, then the momentum bill, then the check.',
            'Take the photon energy: E = hc/\u03BB = 1239.841984/500 eV = 2.480 eV = 3.973\u00D710\u207B\u00B9\u2079 J.',
            'Now, the count: N = I/E = 1361/3.973\u00D710\u207B\u00B9\u2079 = 3.426\u00D710\u00B2\u00B9 photons per second per m\u00B2.',
            'Now, the momentum bill: each absorbed photon pays p = h/\u03BB = 1.3252\u00D710\u207B\u00B2\u2077 kg m/s, so F = N\u00B7p = 3.426\u00D710\u00B2\u00B9 \u00D7 1.3252\u00D710\u207B\u00B2\u2077 = 4.540\u00D710\u207B\u2076 N per m\u00B2.',
            'Check: 4.540\u00D710\u207B\u2076 N/m\u00B2 is 4.540\u00D710\u207B\u2076 Pa \u2014 exactly I/c, as the shell proof demanded (the wavelength cancels).',
            'Hence 3.426\u00D710\u00B2\u00B9 photons per second per square metre, delivering 4.540\u00D710\u207B\u2076 Pa \u2014 the census and the formula agree to four digits.',
          ],
          answer: 'N = 3.426\u00D710\u00B2\u00B9 photons/s/m\u00B2; F = 4.540\u00D710\u207B\u2076 N per m\u00B2 = I/c \u2713',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A 0.1 nm X-ray photon back-scatters (\u03B8 = 180\u00B0) from a free electron. Using the named shift alone, find the scattered wavelength, the FRACTION of the photon\u2019s energy transferred to the electron, and that energy in eV. (The full recoil kinematics is chapter 4\u2019s craft.)',
          solution: [
            'Sol. Split: the shifted wavelength, then the energy ledger.',
            'Take the shift: \u0394\u03BB = 2\u03BB_C = 4.853 pm at 180\u00B0, so \u03BB\u2032 = 100 pm + 4.853 pm = 104.853 pm.',
            'Now, the energy prices: E = hc/\u03BB, so the fraction lost is E\u2032/E = \u03BB/\u03BB\u2032 = 100/104.853.',
            'Now, the transferred fraction: 1 \u2212 100/104.853 = 4.853/104.853 = 0.04629 \u2014 4.63% of the photon\u2019s energy.',
            'Check the size: E(0.1 nm) = 12398.4 eV, so the electron collects 0.04629 \u00D7 12398.4 \u2248 574 eV \u2014 a real kick, and the reason X-rays (not visible light) made the shift measurable.',
            'Hence \u03BB\u2032 = 0.104853 nm with 4.63% (\u2248 574 eV) handed to the electron \u2014 chapter 4 completes the recoil angles and spectra.',
          ],
          answer: '\u03BB\u2032 = 0.104853 nm; 4.63% of the photon\u2019s energy (\u2248 574 eV) goes to the electron',
        },
        {
          q: 'Derive the radiation pressure of a collimated beam on a perfect absorber purely from the photon census (no appeal to Maxwell), showing the result holds for ANY wavelength mixture, and evaluate it at the solar constant.',
          solution: [
            'Sol. Split: momentum delivered per joule, then per second, then per area.',
            'Take the single photon: momentum p = E/c from the massless shell \u2014 the ratio E/p = c is the same for every wavelength.',
            'Now, the beam: let the beam deliver power \u2118 = \u03A3E\u1D62 per second across a mix of wavelengths \u03BB\u1D62; its momentum rate is \u03A3E\u1D62/c = \u2118/c \u2014 whatever the wavelength mix.',
            'Now, the pressure: divide by the area A: P = (\u2118/A)/c = I/c \u2014 only the intensity survives, no wavelength anywhere.',
            'Now, evaluate: P = 1361/299792458 = 4.540\u00D710\u207B\u2076 Pa; a perfect reflector doubles it to 9.080\u00D710\u207B\u2076 Pa.',
            'Hence the census proof reproduces the field theory\u2019s answer exactly: pressure is intensity over c, mix-independent \u2014 4.540\u00D710\u207B\u2076 Pa at the solar constant.',
          ],
          answer: 'P = I/c = 4.540\u00D710\u207B\u2076 Pa (absorbing), 2I/c = 9.080\u00D710\u207B\u2076 Pa (mirror) \u2014 wavelength-mix independent',
        },
      ] },
    ] },
  ],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'photons-and-photoelectric',
  title: 'Photons and the Photoelectric Effect',
  summary:
    'Einstein\u2019s photon hypothesis and the photoelectric equation; the stopping-potential and threshold-frequency registers; work function as the metal\u2019s fingerprint; the Compton shift named; and the dual-nature evidence the exam register demands.',
  status: 'complete',
  lessons: [lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D],
}
