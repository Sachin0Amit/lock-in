import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT D — lesson 3.4 "The Model's Limits" (id mod-the-models-limits,
 * export lessonMod3D). EXAM-GAP LANE RUN 39 whole-chapter swarm, modern-physics
 * ch.3, part file for the orchestrator to assemble into ch-03.ts.
 *
 * Every number below is PINNED for seat D (the correspondence register, the
 * de Broglie standing-wave register, the Franck-Hertz register, the limits
 * list and the survivors — nothing outside the pinned list is quoted):
 * - THE CORRESPONDENCE REGISTER (exact rational ladder, register-free):
 *   nu_photon(n→n−1)/f_rev,n = n(2n−1)/(2(n−1)²); at n = 10: 190/162 = 1.17284;
 *   at n = 100: 19900/19602 = 1.01520; at n = 1000: 1999000/1996002 = 1.00150 —
 *   converging to 1 (monotone fall); the large-n tail nu → 2·R_H·c/n³;
 *   f_rev,1 = 2|E1|/h = 6.5797e15 Hz; f_rev,2 = 8.2246e14 Hz;
 *   nu(3→2) = 4.5667e14 Hz (R_H·c × 5/36).
 * - THE DE BROGLIE STANDING-WAVE REGISTER (1923): 2·pi·r_n = n·lambda_dB;
 *   lambda_dB(n) = h/(m_e·v_n) = 2·pi·a0·n EXACTLY; lambda_dB(1) = 3.3249 Å
 *   = 0.33249 nm; lambda_dB(2) = 0.66499 nm; the n = 4 census:
 *   2·pi·r_4 = 4·lambda_dB(4) exactly.
 * - THE FRANCK-HERTZ REGISTER (1914): mercury's first excitation potential
 *   4.9 eV; released as 254 nm ultraviolet (1239.842/4.9 = 253.03 computed vs
 *   254 observed — the within-1% honesty note; 1239.842/254 = 4.8812 eV);
 *   current dips at 4.9/9.8/14.7 V (2×4.9, 3×4.9); 4.9 eV = 7.85067e-19 J;
 *   Franck and Hertz shared the 1925 Nobel.
 * - THE LIMITS LIST: helium and every two-electron atom fail (no handle on
 *   electron-electron repulsion); fine structure (Balmer lines are close
 *   multiplets — H-alpha splits at the 1e-4 scale); the Zeeman effect
 *   (magnetic splitting needs quantum numbers the model does not own); the
 *   intensity puzzle (frequencies predicted, intensities not); the postulates
 *   stay ad hoc (the WHY waits for the wave reading).
 * - WHAT SURVIVES: the Rydberg register (R_H = 1.0967758e7 m⁻¹ to ~1e-5 of
 *   observation) and the level ladder E_n = −13.6/n² eV; Bohr's 1922 Nobel.
 * - Constants: a0 = 5.2918e-11 m; hbar = 1.054571817e-34 J·s;
 *   m_e = 9.1093837015e-31 kg; h = 6.62607015e-34 J·s; R_H = 1.0967758e7 m⁻¹;
 *   E1 = 13.6057 eV.
 *
 * Quiz key [4,0,2,4,3] (probed FREE against the live shipped library).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN engine-checked arithmetic on OUR OWN values; the
 * NCERT/OpenStax ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the BOOK_FORMAT vivid table)          */
/* ------------------------------------------------------------------ */
const m3Dpal = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — secondary labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // primary green ink — titles, emphasised labels
  lime: '#65a30d', // bright lime — formulas, values
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted curves
  red: '#dc2626', // refusal / negative verdict, misfits
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m3Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m3Dsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const m3Dtxt = (x: number, y: number, s: string, size = 13, c = m3Dpal.ink, anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-family="${m3Dfont}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const m3Dln = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.6, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m3Drect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.4, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`
const m3Dcirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.4): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

/* ------------------------------------------------------------------ */
/* figure 1 — the correspondence convergence plot                      */
/* ------------------------------------------------------------------ */
const m3DFigCorr = (): string => {
  const W = 860, H = 420
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  // plot window: log10(n) from 0.6 (n ~ 4) to 3.1 (n ~ 1259); ratio 1.00..1.35
  const xOf = (n: number) => 100 + ((Math.log10(n) - 0.6) / 2.5) * 680
  const yOf = (r: number) => 330 - ((r - 1.0) / 0.35) * 270
  // faint horizontal gridlines every 0.05
  for (let k = 0; k <= 7; k++) {
    const r = 1.0 + 0.05 * k
    parts.push(m3Dln(100, yOf(r), 780, yOf(r), k === 0 ? m3Dpal.sep : m3Dpal.grid, k === 0 ? 1.4 : 1.0))
    parts.push(m3Dtxt(92, yOf(r) + 4, r.toFixed(2), 11.5, k === 0 ? m3Dpal.red : m3Dpal.mid, 'end'))
  }
  // the classical limit line at ratio = 1.00
  parts.push(m3Dln(100, yOf(1.0), 780, yOf(1.0), m3Dpal.red, 2, '8 5'))
  parts.push(m3Dtxt(104, yOf(1.0) - 10, 'the classical limit', 12.5, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(104, yOf(1.0) - 28, 'ν → f_rev', 12.5, m3Dpal.red, 'start'))
  // axes
  parts.push(m3Dln(100, 330, 100, 52, m3Dpal.mid, 1.6))
  parts.push(m3Dln(100, 330, 800, 330, m3Dpal.mid, 1.6))
  parts.push(m3Dtxt(430, 372, 'n (the quantum number, log scale)', 13, m3Dpal.mid, 'middle'))
  parts.push(m3Dtxt(92, 44, 'ν / f_rev', 13, m3Dpal.mid, 'end'))
  for (const n of [10, 100, 1000]) {
    parts.push(m3Dln(xOf(n), 330, xOf(n), 336, m3Dpal.mid, 1.4))
    parts.push(m3Dtxt(xOf(n), 352, `${n}`, 12.5, m3Dpal.mid, 'middle'))
  }
  // the curve: ratio = n(2n-1)/(2(n-1)^2), log-spaced from n = 6 to 1000
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const n = 6 * Math.pow(1000 / 6, i / 90)
    const r = (n * (2 * n - 1)) / (2 * (n - 1) * (n - 1))
    pts.push(`${xOf(n).toFixed(1)},${yOf(r).toFixed(1)}`)
  }
  parts.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${m3Dpal.green}" stroke-width="2.4"/>`)
  // the pinned census points
  parts.push(m3Dcirc(xOf(10), yOf(1.17284), 6, m3Dpal.orange, m3Dpal.white, 1.6))
  parts.push(m3Dtxt(xOf(10) + 12, yOf(1.17284) - 10, 'n = 10 → 1.17284', 12.5, m3Dpal.orange, 'start', 'bold'))
  parts.push(m3Dcirc(xOf(100), yOf(1.01520), 6, m3Dpal.amber, m3Dpal.white, 1.6))
  parts.push(m3Dtxt(xOf(100) + 16, yOf(1.01520) - 26, 'n = 100 → 1.01520', 12.5, m3Dpal.amber, 'start', 'bold'))
  parts.push(m3Dcirc(xOf(1000), yOf(1.00150), 6, m3Dpal.tealInk, m3Dpal.white, 1.6))
  parts.push(m3Dtxt(xOf(1000) - 12, yOf(1.00150) - 14, 'n = 1000 → 1.00150', 12.5, m3Dpal.tealInk, 'end', 'bold'))
  // the small-n note and the halving note
  parts.push(m3Dtxt(106, 74, 'at n = 3 the ratio is 15/8 = 1.875 — far above this window', 12, m3Dpal.mid, 'start'))
  parts.push(m3Drect(560, 68, 236, 58, m3Dpal.panel, m3Dpal.sep, 1.4, 6))
  parts.push(m3Dtxt(572, 92, 'the excess over 1 falls as 3/(2n)', 12.5, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Dtxt(572, 112, 'halve the gap by doubling n', 12, m3Dpal.tealInk, 'start'))
  parts.push(m3Dtxt(30, 404, 'The correspondence ladder: the quantum line falls monotonically onto the classical one — 17.3% high at n = 10, 1.5% at n = 100, 0.15% at n = 1000.', 12.5, m3Dpal.teal, 'start'))
  return m3Dsvg(W, H, 'The correspondence ratio falling from 1.17284 at n = 10 through 1.01520 at n = 100 to 1.00150 at n = 1000, closing onto the classical limit line at 1.00', parts)
}

/* ------------------------------------------------------------------ */
/* figure 2 — the de Broglie standing wave on the n = 4 orbit          */
/* ------------------------------------------------------------------ */
const m3DFigWave = (): string => {
  const W = 800, H = 440
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  const cx = 285, cy = 230, r = 128, A = 13
  // the dashed base orbit
  parts.push(m3Dcirc(cx, cy, r, 'none', m3Dpal.green, 1.8))
  // the wrapped standing wave: rho = r + A sin(4 theta), n = 4 wavelengths
  const wpts: string[] = []
  for (let i = 0; i <= 260; i++) {
    const th = (i / 260) * 2 * Math.PI
    const rho = r + A * Math.sin(4 * th)
    wpts.push(`${(cx + rho * Math.cos(th)).toFixed(1)},${(cy + rho * Math.sin(th)).toFixed(1)}`)
  }
  parts.push(`<polyline points="${wpts.join(' ')}" fill="none" stroke="${m3Dpal.orange}" stroke-width="2.4"/>`)
  // the eight nodes where the wave crosses the orbit
  for (let k = 0; k < 8; k++) {
    const th = (k * Math.PI) / 4
    parts.push(m3Dcirc(cx + r * Math.cos(th), cy + r * Math.sin(th), 4, m3Dpal.teal, m3Dpal.white, 1.2))
  }
  parts.push(m3Dtxt(428, 202, 'a node', 11.5, m3Dpal.tealInk, 'start'))
  // nucleus
  parts.push(m3Dcirc(cx, cy, 6, m3Dpal.orange))
  parts.push(m3Dtxt(cx + 12, cy - 10, 'nucleus', 11.5, m3Dpal.mid, 'start'))
  // orbit label
  parts.push(m3Dtxt(cx - 4, cy - r - 18, 'the n = 4 orbit — r₄ = 16a₀', 13, m3Dpal.greenInk, 'middle', 'bold'))
  // wavelength chip on the wave
  parts.push(m3Dtxt(cx - 4, cy + r + 34, 'four wavelengths wrap the circumference: 2πr₄ = 4·λ₄ — EXACTLY', 13, m3Dpal.orange, 'middle', 'bold'))
  // the fit / misfit chip
  parts.push(m3Drect(510, 66, 262, 176, m3Dpal.panel, m3Dpal.sep, 1.4, 6))
  parts.push(m3Dtxt(524, 94, 'the fit / misfit census', 13.5, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Drect(524, 108, 14, 14, m3Dpal.green, '', 0, 3))
  parts.push(m3Dtxt(548, 120, 'FIT — n whole wavelengths close', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(548, 138, 'on themselves: the wave stands', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(548, 156, 'and the orbit survives', 12, m3Dpal.ink, 'start'))
  parts.push(m3Drect(524, 172, 14, 14, m3Dpal.red, '', 0, 3))
  parts.push(m3Dtxt(548, 184, 'MISFIT — a gapped wave meets', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(548, 202, 'itself out of phase, cancels,', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(548, 220, 'and the orbit dies', 12, m3Dpal.ink, 'start'))
  // the side ledger
  parts.push(m3Drect(510, 262, 262, 118, m3Dpal.panel2, m3Dpal.sep, 1.4, 6))
  parts.push(m3Dtxt(524, 288, 'the wavelength register', 13, m3Dpal.tealInk, 'start', 'bold'))
  parts.push(m3Dtxt(524, 312, 'λₙ = 2πa₀·n  (exact)', 13, m3Dpal.orange, 'start', 'bold'))
  parts.push(m3Dtxt(524, 336, 'λ₁ = 3.3249 Å = 0.33249 nm', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(524, 356, 'λ₄ = 13.30 Å — four laps of λ₁', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(30, 424, "De Broglie's standing wave on the n = 4 orbit: 2πr₄ = 4·λ₄ exactly — the wave closes on itself.", 12.5, m3Dpal.teal, 'start'))
  return m3Dsvg(W, H, 'A circle orbit carrying exactly four de Broglie wavelengths with the fit and misfit census chips', parts)
}

/* ------------------------------------------------------------------ */
/* figure 3 — the Franck-Hertz curve                                   */
/* ------------------------------------------------------------------ */
const m3DFigFranck = (): string => {
  const W = 820, H = 400
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  const x0 = 90, y0 = 310, xw = 640, yh = 230
  const xOf = (v: number) => x0 + (v / 18) * xw
  const yOf = (i: number) => y0 - (i / 100) * yh
  // axes
  parts.push(m3Dln(x0, y0, x0 + xw + 24, y0, m3Dpal.mid, 1.6))
  parts.push(m3Dln(x0, y0, x0, y0 - yh - 18, m3Dpal.mid, 1.6))
  parts.push(m3Dtxt(x0 + xw + 30, y0 + 4, 'V', 13, m3Dpal.mid, 'middle'))
  parts.push(m3Dtxt(x0 + xw / 2, y0 + 44, 'tube voltage (volts)', 13, m3Dpal.mid, 'middle'))
  parts.push(m3Dtxt(x0 - 14, y0 - yh - 8, 'I', 13, m3Dpal.mid, 'middle'))
  parts.push(m3Dtxt(x0 - 20, y0 - yh / 2, 'collector current', 12.5, m3Dpal.mid, 'middle'))
  for (const v of [4.9, 9.8, 14.7]) {
    parts.push(m3Dln(xOf(v), y0, xOf(v), y0 - yh, m3Dpal.sep, 1.2, '4 5'))
    parts.push(m3Dtxt(xOf(v), y0 + 20, `${v}`, 12.5, m3Dpal.amber, 'middle', 'bold'))
  }
  parts.push(m3Dtxt(xOf(2.2), y0 + 20, '0', 12.5, m3Dpal.mid, 'middle'))
  parts.push(m3Dtxt(xOf(17.2), y0 + 20, 'V', 12.5, m3Dpal.mid, 'middle'))
  // the current curve: climbs, cliffs at 4.9 / 9.8 / 14.7, climbs again
  const seg: Array<[number, number]> = [
    [0, 6], [2.4, 26], [4.9, 46], [4.9, 26], [7.4, 48], [9.8, 68], [9.8, 48], [12.3, 68], [14.7, 88], [14.7, 68], [16.4, 84], [17.7, 96],
  ]
  const pts = seg.map(([v, i]) => `${xOf(v).toFixed(1)},${yOf(i).toFixed(1)}`).join(' ')
  parts.push(`<polyline points="${pts}" fill="none" stroke="${m3Dpal.green}" stroke-width="2.6"/>`)
  // the three dip markers (labels in the right-hand column, clear of the curve)
  parts.push(m3Dcirc(xOf(4.9), yOf(26), 5.5, m3Dpal.red, m3Dpal.white, 1.5))
  parts.push(m3Dcirc(xOf(9.8), yOf(48), 5.5, m3Dpal.red, m3Dpal.white, 1.5))
  parts.push(m3Dcirc(xOf(14.7), yOf(68), 5.5, m3Dpal.red, m3Dpal.white, 1.5))
  parts.push(m3Dtxt(640, 196, 'dip 1 — 4.9 V', 12.5, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(640, 214, 'one 4.9 eV deposition', 12, m3Dpal.orange, 'start'))
  parts.push(m3Dtxt(640, 232, 'dip 2 — 9.8 V = 2 × 4.9', 12.5, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(640, 250, 'two depositions on the climb', 12, m3Dpal.orange, 'start'))
  parts.push(m3Dtxt(640, 268, 'dip 3 — 14.7 V = 3 × 4.9', 12.5, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(640, 286, 'three whole depositions', 12, m3Dpal.orange, 'start'))
  // annotations
  parts.push(m3Dtxt(160, yOf(8) - 10, 'below 4.9 eV: elastic bounces — the current climbs', 12, m3Dpal.tealInk, 'start'))
  parts.push(m3Drect(xOf(5.4), 96, 258, 74, m3Dpal.panel, m3Dpal.sep, 1.4, 6))
  parts.push(m3Dtxt(xOf(5.4) + 12, 120, 'each excited mercury atom sheds', 12, m3Dpal.greenInk, 'start'))
  parts.push(m3Dtxt(xOf(5.4) + 12, 138, 'the 4.9 eV as ONE ultraviolet photon:', 12, m3Dpal.greenInk, 'start'))
  parts.push(m3Dtxt(xOf(5.4) + 12, 158, 'the 254 nm replay', 12.5, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(30, 384, 'The Franck-Hertz curve: the current dips at 4.9, 9.8 and 14.7 V — the energy ladder caught on a dial.', 12.5, m3Dpal.teal, 'start'))
  return m3Dsvg(W, H, 'The Franck-Hertz collector current versus tube voltage with dips at 4.9, 9.8 and 14.7 volts and the 254 nm ultraviolet annotation', parts)
}

/* ------------------------------------------------------------------ */
/* figure 4 — the limits map: what survives / what waits               */
/* ------------------------------------------------------------------ */
const m3DFigLimits = (): string => {
  const W = 860, H = 460
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  // column headers
  parts.push(m3Dtxt(40, 50, 'WHAT SURVIVES', 14.5, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Dln(40, 58, 200, 58, m3Dpal.green, 2))
  parts.push(m3Dtxt(460, 50, 'WHAT WAITS', 14.5, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dln(460, 58, 580, 58, m3Dpal.red, 2))
  // left column — the survivors
  parts.push(m3Drect(40, 72, 380, 96, m3Dpal.panel, m3Dpal.green, 1.8, 6))
  parts.push(m3Dtxt(56, 98, 'the Rydberg register', 13.5, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Dtxt(56, 120, 'R_H = 1.0967758 × 10⁷ m⁻¹ — the series census', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(56, 140, 'holds to about 10⁻⁵ of observation', 12, m3Dpal.ink, 'start'))
  parts.push(m3Drect(40, 186, 380, 96, m3Dpal.panel, m3Dpal.green, 1.8, 6))
  parts.push(m3Dtxt(56, 212, 'the level ladder', 13.5, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Dtxt(56, 234, 'Eₙ = −13.6/n² eV — every depth, every gap,', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(56, 254, 'every ionization price the exams ask for', 12, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(40, 312, 'plus the correspondence demand itself', 12.5, m3Dpal.tealInk, 'start'))
  // right column — the five waits
  const waits: string[][] = [
    ['helium and every two-electron atom', 'no handle on the electron-electron repulsion'],
    ['fine structure', 'H-alpha is a close multiplet at the 10⁻⁴ scale'],
    ['the Zeeman effect', 'magnetic splitting needs quantum numbers the model does not own'],
    ['the intensity puzzle', 'frequencies priced; the how-often never'],
    ['the postulates stay ad hoc', 'the WHY of n·hbar only half-answered'],
  ]
  waits.forEach((wrow, k) => {
    const y = 72 + k * 60
    parts.push(m3Drect(460, y, 372, 50, m3Dpal.panel2, m3Dpal.red, 1.4, 5))
    parts.push(m3Dtxt(474, y + 20, wrow[0], 12.5, m3Dpal.red, 'start', 'bold'))
    parts.push(m3Dtxt(474, y + 38, wrow[1], 11.5, m3Dpal.ink, 'start'))
  })
  // arrows to the deep books
  parts.push(m3Dln(220, 322, 220, 376, m3Dpal.green, 2))
  parts.push(`<polygon points="220,382 214,370 226,370" fill="${m3Dpal.green}"/>`)
  parts.push(m3Dtxt(232, 352, 'carried into every deep book', 12, m3Dpal.greenInk, 'start'))
  parts.push(m3Dln(646, 372, 250, 396, m3Dpal.amber, 1.8))
  parts.push(`<polygon points="244,398 258,390 254,402" fill="${m3Dpal.amber}"/>`)
  parts.push(m3Dln(646, 372, 470, 396, m3Dpal.amber, 1.8))
  parts.push(`<polygon points="464,398 478,390 474,402" fill="${m3Dpal.amber}"/>`)
  parts.push(m3Dln(646, 372, 690, 396, m3Dpal.amber, 1.8))
  parts.push(`<polygon points="686,398 700,392 694,404" fill="${m3Dpal.amber}"/>`)
  // the deep-book panels
  parts.push(m3Drect(90, 402, 200, 44, m3Dpal.panel, m3Dpal.teal, 1.8, 6))
  parts.push(m3Dtxt(190, 429, 'quantum-mechanics', 13, m3Dpal.tealInk, 'middle', 'bold'))
  parts.push(m3Drect(330, 402, 200, 44, m3Dpal.panel, m3Dpal.teal, 1.8, 6))
  parts.push(m3Dtxt(430, 429, 'atomic-physics', 13, m3Dpal.tealInk, 'middle', 'bold'))
  parts.push(m3Drect(580, 402, 200, 44, m3Dpal.panel, m3Dpal.teal, 1.8, 6))
  parts.push(m3Dtxt(680, 429, 'nuclear-physics', 13, m3Dpal.tealInk, 'middle', 'bold'))
  parts.push(m3Dtxt(40, 30, "The limits map: what the model got right is carried forward; what it cannot handle is named, with its reason, and handed to the deep books.", 12.5, m3Dpal.mid, 'start'))
  return m3Dsvg(W, H, 'The limits map with the survivors column, the five waits column and arrows into the quantum-mechanics, atomic-physics and nuclear-physics books', parts)
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (compact panels for exercise solutions)    */
/* ------------------------------------------------------------------ */
const m3DSolRatio = (): string => {
  const W = 560, H = 230
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  parts.push(m3Dtxt(24, 36, 'the excess over 1 falls as 3/(2n)', 13.5, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Drect(24, 50, 512, 30, m3Dpal.panel2, m3Dpal.grid, 1.2, 4))
  parts.push(m3Dtxt(34, 70, 'n = 10:  190/162 = 1.17284   exact excess 28/162 = 17.28%', 12.5, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(500, 70, '0.150', 12.5, m3Dpal.tealInk, 'end', 'bold'))
  parts.push(m3Drect(24, 86, 512, 30, m3Dpal.panel, m3Dpal.grid, 1.2, 4))
  parts.push(m3Dtxt(34, 106, 'n = 100:  19900/19602 = 1.01520   exact excess 1.52%', 12.5, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(500, 106, '0.015', 12.5, m3Dpal.tealInk, 'end', 'bold'))
  parts.push(m3Drect(24, 122, 512, 30, m3Dpal.panel2, m3Dpal.grid, 1.2, 4))
  parts.push(m3Dtxt(34, 142, 'n = 1000:  1999000/1996002 = 1.00150   exact excess 0.15%', 12.5, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(500, 142, '0.0015', 12.5, m3Dpal.tealInk, 'end', 'bold'))
  parts.push(m3Dtxt(24, 178, 'right column: the 3/(2n) estimate — halve the gap by doubling n', 12.5, m3Dpal.orange, 'start', 'bold'))
  parts.push(m3Dtxt(24, 208, 'THIS panel is the correspondence register: exact fractions, exact excesses, the estimate alongside.', 12, m3Dpal.teal, 'start'))
  return m3Dsvg(W, H, 'The correspondence register rows at n equal 10, 100 and 1000 with exact fractions and the 3 over 2n estimate', parts)
}

const m3DSolWave = (): string => {
  const W = 560, H = 250
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  const cx = 140, cy = 122, r = 80, A = 8
  parts.push(m3Dcirc(cx, cy, r, 'none', m3Dpal.green, 1.6))
  const wpts: string[] = []
  for (let i = 0; i <= 200; i++) {
    const th = (i / 200) * 2 * Math.PI
    const rho = r + A * Math.sin(4 * th)
    wpts.push(`${(cx + rho * Math.cos(th)).toFixed(1)},${(cy + rho * Math.sin(th)).toFixed(1)}`)
  }
  parts.push(`<polyline points="${wpts.join(' ')}" fill="none" stroke="${m3Dpal.orange}" stroke-width="2.2"/>`)
  for (let k = 0; k < 8; k++) {
    const th = (k * Math.PI) / 4
    parts.push(m3Dcirc(cx + r * Math.cos(th), cy + r * Math.sin(th), 3.2, m3Dpal.teal, m3Dpal.white, 1.2))
  }
  parts.push(m3Dcirc(cx, cy, 4.5, m3Dpal.orange))
  parts.push(m3Dtxt(cx, cy - r - 12, 'n = 4: four waves wrap once', 12.5, m3Dpal.greenInk, 'middle', 'bold'))
  parts.push(m3Drect(292, 52, 248, 152, m3Dpal.panel, m3Dpal.sep, 1.4, 6))
  parts.push(m3Dtxt(304, 78, 'the n = 4 census', 13, m3Dpal.tealInk, 'start', 'bold'))
  parts.push(m3Dtxt(304, 104, 'λ₄ = 2πa₀·4 = 13.30 Å', 12.5, m3Dpal.orange, 'start', 'bold'))
  parts.push(m3Dtxt(304, 128, '2πr₄ = 2π·16a₀ = 32πa₀', 12.5, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(304, 152, '4·λ₄ = 4 × 8πa₀ = 32πa₀', 12.5, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(304, 180, 'EQUAL — EXACTLY ✓', 13, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Dtxt(292, 224, 'one wave at n = 1 (λ₁ = 3.3249 Å); two at n = 2 (λ₂ = 0.66499 nm).', 12, m3Dpal.tealInk, 'start'))
  return m3Dsvg(W, H, 'The n = 4 standing-wave census with the 32 pi a0 equality of circumference and four wavelengths', parts)
}

const m3DSolLedger = (): string => {
  const W = 560, H = 240
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  parts.push(m3Dtxt(24, 36, 'the Franck-Hertz ledger — both ends of the hc ladder', 13.5, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Drect(24, 52, 512, 116, m3Dpal.panel, m3Dpal.sep, 1.4, 6))
  parts.push(m3Dtxt(38, 78, 'IN:  one deposition 4.9 eV = 7.85067 × 10⁻¹⁹ J', 12.5, m3Dpal.ink, 'start'))
  parts.push(m3Dtxt(38, 102, 'FORWARD:  1239.842 / 4.9 = 253.03 nm computed', 12.5, m3Dpal.tealInk, 'start'))
  parts.push(m3Dtxt(38, 126, 'SEEN:  254 nm ultraviolet from the excited atoms', 12.5, m3Dpal.orange, 'start', 'bold'))
  parts.push(m3Dtxt(38, 150, 'BACK:  1239.842 / 254 = 4.8812 eV — within 1% of 4.9', 12.5, m3Dpal.tealInk, 'start'))
  parts.push(m3Drect(24, 178, 240, 30, m3Dpal.panel2, m3Dpal.amber, 1.4, 4))
  parts.push(m3Dtxt(34, 198, 'dip 2 = 9.8 V = 2 × 4.9', 12.5, m3Dpal.amber, 'start', 'bold'))
  parts.push(m3Drect(284, 178, 240, 30, m3Dpal.panel2, m3Dpal.amber, 1.4, 4))
  parts.push(m3Dtxt(294, 198, 'dip 3 = 14.7 V = 3 × 4.9', 12.5, m3Dpal.amber, 'start', 'bold'))
  parts.push(m3Dtxt(24, 226, 'the 1% honesty note: computed 253.03 nm vs observed 254 nm — the register is rounded, the agreement real.', 12, m3Dpal.teal, 'start'))
  return m3Dsvg(W, H, 'The Franck-Hertz ledger panel from the 4.9 eV deposition to the 254 nm ultraviolet and back', parts)
}

const m3DSolDips = (): string => {
  const W = 560, H = 220
  const parts: string[] = []
  parts.push(m3Drect(0, 0, W, H, m3Dpal.paper))
  parts.push(m3Dtxt(24, 34, 'the multiples register — 4.9, 9.8, 14.7 V', 13, m3Dpal.greenInk, 'start', 'bold'))
  parts.push(m3Drect(40, 148, 150, 40, m3Dpal.panel2, m3Dpal.red, 1.4, 4))
  parts.push(m3Dtxt(50, 164, 'dip 1 — 4.9 V', 12, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(50, 180, '7.85067 × 10⁻¹⁹ J', 11, m3Dpal.ink, 'start'))
  parts.push(m3Drect(210, 108, 160, 40, m3Dpal.panel2, m3Dpal.red, 1.4, 4))
  parts.push(m3Dtxt(220, 124, 'dip 2 — 9.8 V', 12, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(220, 140, '1.57013 × 10⁻¹⁸ J', 11, m3Dpal.ink, 'start'))
  parts.push(m3Drect(390, 68, 150, 40, m3Dpal.panel2, m3Dpal.red, 1.4, 4))
  parts.push(m3Dtxt(400, 84, 'dip 3 — 14.7 V', 12, m3Dpal.red, 'start', 'bold'))
  parts.push(m3Dtxt(400, 100, '2.35520 × 10⁻¹⁸ J', 11, m3Dpal.ink, 'start'))
  parts.push(m3Dln(190, 148, 210, 128, m3Dpal.amber, 1.6))
  parts.push(m3Dln(370, 108, 390, 88, m3Dpal.amber, 1.6))
  parts.push(m3Dtxt(40, 200, 'each extra 4.9 V of acceleration buys exactly one more inelastic collision — the staircase of depositions.', 12, m3Dpal.teal, 'start'))
  return m3Dsvg(W, H, 'The deposition staircase of Franck-Hertz dips at 4.9, 9.8 and 14.7 volts with joule conversions', parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonMod3D: Lesson = {
  id: 'mod-the-models-limits',
  number: '3.4',
  title: "The Model's Limits",
  concepts: [
    'the correspondence principle',
    'the rational frequency ladder',
    'the de Broglie wavelength',
    'the standing-wave census: 2πrₙ = n·λₙ',
    'the first excitation potential 4.9 eV',
    'the 254 nm ultraviolet replay',
    'the limits of the Bohr model',
    'what survives: the R_H register and the level ladder',
  ],
  objectives: [
    "State the correspondence principle and compute the exact ratio ν(n→n−1)/f_rev,n = n(2n−1)/(2(n−1)²) at any n, reading the fall 1.17284 → 1.01520 → 1.00150 → 1 as the classical limit arriving.",
    "Derive the de Broglie standing-wave identity λₙ = 2πa₀·n from the quantum condition m_e·v·r = n·ħ and the matter-wave definition λ = h/(m_e·v), and verify λ₁ = 3.3249 Å = 0.33249 nm.",
    "Read the n-wavelength census on any orbit (the n = 4 case: 2πr₄ = 4·λ₄ exactly) and explain why a misfit wave annihilates itself.",
    "Reproduce the Franck-Hertz register: mercury's first excitation potential 4.9 eV = 7.85067 × 10⁻¹⁹ J, the 254 nm ultraviolet replay (1239.842/4.9 = 253.03 nm, within 1% of observed), and the current dips at 4.9, 9.8 and 14.7 V.",
    "Name each Bohr-model limit with its reason — two-electron atoms, fine structure, the Zeeman effect, intensities, the ad hoc postulates — and state what survives: the R_H register to about 10⁻⁵ and the Eₙ = −13.6/n² eV ladder.",
  ],
  prerequisites: ['mod-the-series-census', 'mod-energy-level-arithmetic', 'mod-work-functions', 'mod-photons-have-momentum'],
  sources: ['codata-2018', 'franck-hertz-1914', 'de-broglie-1924', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Lesson 3.3 closed the census: every line hydrogen owns — every ultraviolet, visible and infrared frequency — priced by the Rydberg register. Yet the census rests on two postulates that were commands, not conclusions: the orbits are stable because they are said to be, and the angular momentum comes in packets of $n\\hbar$ because it is said to. This lesson faces the question a good model must eventually face: why? Why should angular momentum be quantised at all, and why should the atom refuse every energy except its ladder? The answer arrives in two movements — Bohr's own correspondence bridge, which shows the quantum ladder blending into classical physics as $n$ grows, and de Broglie's standing wave, which turns the second postulate from a command into a geometric necessity. Then the honest accounting: what the model still cannot do, where the failures come from, and where the deep books take over." },
    { kind: 'para', text: "A why, in physics, has a precise shape: a deeper principle from which the postulated rule FALLS instead of standing by decree. The demand is not decorative — the JEE Main syllabus states de Broglie's explanation of the second postulate as an examinable line, and NEET frames the Franck-Hertz register exam-style, so every register in this lesson is examinable end to end. Two answers came, and they differ in kind. The correspondence principle (Bohr, from 1913 onward) is a consistency demand: it shows the quantum rules blending into the classical ones exactly where classical physics is known to hold. The standing-wave reading (de Broglie, 1923) is a mechanism: it exhibits the quantisation as a boundary condition on a wave. We take them in order, then let a 1914 tube testify, then tally the failures without flinching." },
    { kind: 'callout', tone: 'historical', title: "Two Nobel registers bound this lesson", text: "Bohr received the 1922 Nobel for the model whose limits we now map; Franck and Hertz shared the 1925 Nobel for the tube that made the energy ladder visible on a dial. The 1914 experiment and the 1923 wave proposal bracket the model's finest hour and its honest ending — the survey book closes on both." },
    { kind: 'heading', text: "Bohr's Bridge: The Correspondence Principle" },
    { kind: 'para', text: "The correspondence principle is said to hold for a quantum theory when, as the quantum numbers grow without bound, the theory's predictions blend smoothly into those of classical mechanics in the domain where classical mechanics is known to be true. Thus, any successor theory is REQUIRED to reproduce the classical limit — the principle is a boundary condition on all future physics, not merely a virtue of this one. Bohr wielded it as a working tool, not a slogan: he compared the one frequency the quantum model emits for a jump against the one frequency the classical model orbits at, and watched the two numbers merge as the ladder climbed. The comparison needs exactly two clocks, and the model owns both." },
    { kind: 'callout', tone: 'definition', title: "Correspondence principle — the formal statement", text: "A quantum theory is said to obey the correspondence principle if its predictions tend to the classical predictions as the quantum numbers grow — here, as the ratio ν(n→n−1)/f_rev,n → 1 for n → ∞. The limit is approached from above, monotonically, and is never reached at any finite n." },
    { kind: 'para', text: "The quantum clock is the photon. The jump from orbit $n$ down to orbit $n-1$ emits one line of frequency $\nu_{n \\to n-1} = R_H c\\left(\\frac{1}{(n-1)^2} - \\frac{1}{n^2}\\right)$ — the series census of lesson 3.3, read one rung at a time. The classical clock is the orbital revolution frequency, the identity lesson 3.2 pinned: $f_{\\text{rev},n} = \\frac{2|E_1|}{h\\,n^3}$, with $f_{\\text{rev},1} = 2|E_1|/h = 6.5797 \\times 10^{15}\\ \\text{Hz}$ and every higher orbit slower by the exact cube — $f_{\\text{rev},2} = 8.2246 \\times 10^{14}\\ \\text{Hz}$. Classical physics says the orbiting electron radiates at its revolution frequency; the quantum model says it radiates at the jump frequency. The correspondence question is blunt: how far apart are the two numbers, and what happens as $n$ grows?" },
    { kind: 'para', text: "The answer is an exact rational ladder — no approximation anywhere in it. Take the ratio and every register-dependent constant cancels: $\\frac{\\nu_{n \\to n-1}}{f_{\\text{rev},n}} = \\frac{n(2n-1)}{2(n-1)^2}$. At $n = 2$ the ratio is exactly $3$ — the emitted line rides at three times its own orbital frequency, a scandalously non-classical gap. At $n = 3$ it is $15/8 = 1.875$: the pinned frequencies oblige, with $\\nu_{3 \\to 2} = 4.5667 \\times 10^{14}\\ \\text{Hz}$ riding $1.87$ times the orbital clock $f_{\\text{rev},3} = 2.4369 \\times 10^{14}\\ \\text{Hz}$. The visible spectrum lives entirely in this non-classical zone — which is exactly why classical physics, listening for the revolution frequency, could never hear the ladder." },
    { kind: 'para', text: "The fall has a law. Subtract one from the ratio and the exact excess is $\\frac{3n-2}{2(n-1)^2}$, which for large $n$ behaves as $\\frac{3}{2n}$ — a clean inverse law. At $n = 10$ the exact excess is $28/162 = 0.17284$ against the estimate $3/(2 \\cdot 10) = 0.15$; at $n = 100$ the exact $0.015202$ against $0.015$; at $n = 1000$ the exact $0.0015020$ against $0.0015$. The practical reading is the halving rule: double $n$ and the gap halves. And the fall is provably monotone — the excess $(3n-2)/(2(n-1)^2)$ strictly decreases for every $n \\ge 2$ — so the ladder approaches the classical limit from ABOVE, never touching it at any finite $n$: a limit in the strict sense, reached only in the $n \\to \\infty$ blending." },
    { kind: 'para', text: "For example, the three pinned readings of the ladder, each an exact fraction with no rounding:" },
    { kind: 'list', marker: 'roman', items: [
      "at $n = 10$ the ratio is $190/162 = 1.17284$ — the photon line 17.28% above the classical clock;",
      "at $n = 100$ it is $19900/19602 = 1.01520$ — the excess down to 1.52%;",
      "at $n = 1000$ it is $1999000/1996002 = 1.00150$ — a 0.15% gap, about one part in 666, the blend all but complete.",
    ] },
    { kind: 'example', title: "Compute the correspondence ratio at n = 10 exactly, and measure how far the quantum line still sits above the classical clock.", steps: [
      "Sol. The exact rational ladder reads $\\frac{\\nu_{n \\to n-1}}{f_{\\text{rev},n}} = \\frac{n(2n-1)}{2(n-1)^2}$; take $n = 10$.",
      "Take the numerator: $n(2n-1) = 10 \\times 19 = 190$; the denominator: $2(n-1)^2 = 2 \\times 81 = 162$.",
      "Compute: $\\frac{190}{162} = 1.17284$ — the photon frequency of the $10 \\to 9$ fall exceeds the orbital clock by 17.28%.",
      "Check the excess law: $\\frac{3n-2}{2(n-1)^2} = \\frac{28}{162} = 0.17284$ ✓, against the large-$n$ estimate $3/(2n) = 0.15$.",
      "Hence the ratio at $n = 10$ is 1.17284 — a 17% gap that closes as $3/(2n)$: 1.52% left at $n = 100$, 0.15% at $n = 1000$, the classical limit arriving.",
    ], answer: "190/162 = 1.17284 (the gap above 1 falls as 3/(2n))" },
    { kind: 'figure', caption: "The correspondence convergence: the exact ratio $\\nu_{n \\to n-1}/f_{\\text{rev},n}$ plotted against $n$ on a logarithmic axis — the pinned census points 1.17284 at $n = 10$, 1.01520 at $n = 100$, 1.00150 at $n = 1000$, falling monotonically onto the classical-limit line at 1.00, the excess running as $3/(2n)$ throughout.", svg: m3DFigCorr() },
    { kind: 'para', text: "Read the plot as a promise kept twice. First, it certifies the model where the model could be checked: high-$n$ transitions were the one place classical radiation theory had a foothold, and the ladder walks the quantum frequencies exactly into that foothold. Second, it certifies the direction of the future: any true successor must reproduce this curve, because the curve is the observed blend of the quantum and classical worlds — and when the wave mechanics of the deep books arrives, this limit is among its first tests, passed by construction. The correspondence principle thus turned the phrase 'the postulates happen to work' into 'the postulates are the visible edge of something deeper': a fence around the ladder that outlived the ladder's own lawgiver." },
    { kind: 'table', caption: "The correspondence ladder — the exact rational ratio $\\nu_{n \\to n-1}/f_{\\text{rev},n} = n(2n-1)/(2(n-1)^2)$ at five rungs, with the percentage gap above the classical limit.", head: ['n', 'the exact fraction', 'the ratio', 'the gap above 1'], rows: [
      ['2', '3/1', '3.00000', '200%'],
      ['3', '15/8', '1.87500', '87.5%'],
      ['10', '190/162', '1.17284', '17.28%'],
      ['100', '19900/19602', '1.01520', '1.52%'],
      ['1000', '1999000/1996002', '1.00150', '0.15%'],
    ] },
    { kind: 'para', text: "Honesty demands the complement: the correspondence principle certifies the ladder; it does not explain it. Nothing in the ratio argument says why $n$ is restricted to whole numbers, why a ground state exists, or why angular momentum — of all quantities — is the one that comes in packets of $\\hbar$. Consistency with the classical limit is a lower bar than truth. The mechanism arrives in the next section, and it is one of the great moves in the history of physics: a graduate student asks what a wave would do on a circle, and the postulate falls out as geometry." },
    { kind: 'callout', tone: 'warn', title: "A limit is not an equality", text: "Do not read the classical limit as an identity that holds at some finite n. At n = 1000 the ratio is still 1.00150 — 0.15% high — and the approach is strictly one-sided, from above. Exam-style items offer 'the ratio equals 1 for n ≥ 100' as a distractor; the honest statement is monotone convergence, 1.17284 → 1.01520 → 1.00150 → 1, with the excess falling as 3/(2n) and never quite vanishing." },
    { kind: 'heading', text: "De Broglie's Standing Waves: The Why Arrives" },
    { kind: 'para', text: "In 1923 Louis de Broglie turned the photon register inside out. Lesson 2 established that light — a wave — carries momentum $p = h/\\lambda$; de Broglie proposed the reverse: matter — a particle — carries a wave. A matter wave is said to accompany every moving particle with wavelength $\\lambda_{\\text{dB}} = \\frac{h}{m_e v}$, the same Planck constant that priced photons now measuring electrons. For the electron in its Bohr orbit the question writes itself: what does a wave do on a circle? A wave on a ring must meet its own tail after one lap; a wave that fails to close on itself interferes with itself and cancels. The only waves that survive are those carrying a whole number of wavelengths around the circumference: $2\\pi r_n = n\\lambda_{\\text{dB}}$ with $n = 1, 2, 3, \\ldots$ — and that integer is the orbit's quantum number, now a wave count." },
    { kind: 'callout', tone: 'definition', title: "Standing wave on an orbit — the formal condition", text: "A matter wave is said to be a standing wave on a circular orbit when a whole number of its wavelengths fit the circumference: 2πr = n·λ_dB with n a positive integer. The integer that counts the wavelengths IS the orbit's quantum number — the de Broglie reading of Bohr's n." },
    { kind: 'para', text: "Now run the census — de Broglie's masterstroke, and the derivation every exam board loves. The circumference of orbit $n$ is $2\\pi r_n = 2\\pi a_0 n^2$. The wavelength on orbit $n$ follows from the quantum condition itself: $m_e v_n r_n = n\\hbar$ gives $m_e v_n = n\\hbar/r_n$, so $\\lambda_{\\text{dB}}(n) = \\frac{h}{m_e v_n} = \\frac{h r_n}{n\\hbar} = \\frac{2\\pi r_n}{n}$, using $h/\\hbar = 2\\pi$ exactly. Divide circumference by wavelength and the census closes: $2\\pi r_n / \\lambda_{\\text{dB}}(n) = n$ — EXACTLY $n$ wavelengths on orbit $n$, for every $n$, with no rounding anywhere. The wavelength ladder reads $\\lambda_{\\text{dB}}(n) = 2\\pi a_0 n$: it grows linearly while the circumference grows quadratically, and their ratio is the integer $n$. Bohr's command has become geometry." },
    { kind: 'derivation', title: "The de Broglie identity on the Bohr orbits", statement: "Derive the wavelength carried by the electron on the $n$-th Bohr orbit from the angular-momentum condition and the matter-wave definition, and verify the ground value numerically.", steps: [
      { label: "Start from the quantum condition", formula: "m_e v_n r_n = n\\hbar", explanation: "Bohr's second postulate, the command this derivation is out to explain; solve it for the momentum, $m_e v_n = n\\hbar/r_n$." },
      { label: "Apply the matter-wave definition", formula: "\\lambda_{\\text{dB}}(n) = \\frac{h}{m_e v_n} = \\frac{h\\,r_n}{n\\hbar}", explanation: "De Broglie's wavelength is Planck's constant over the momentum; the quantum condition supplies the momentum, and $h/\\hbar = 2\\pi$ exactly." },
      { label: "Insert the radius ladder", formula: "\\lambda_{\\text{dB}}(n) = \\frac{2\\pi r_n}{n} = 2\\pi a_0 n", explanation: "With $r_n = n^2 a_0$ the circumference is $2\\pi a_0 n^2$; dividing by $n$ leaves the wavelength growing linearly — the ladder is EXACT, no approximation anywhere." },
      { label: "Verify the ground value", formula: "\\lambda_{\\text{dB}}(1) = 2\\pi a_0 = 3.3249 \\times 10^{-10}\\ \\text{m} = 0.33249\\ \\text{nm}", explanation: "Direct: $2\\pi \\times 5.2918 \\times 10^{-11}\\ \\text{m} = 3.3249\\ \\text{Å}$ — the ground orbit carries exactly one wave, and $\\lambda_{\\text{dB}}(2) = 0.66499\\ \\text{nm}$ carries two." },
    ], result: "$\\lambda_{\\text{dB}}(n) = 2\\pi a_0 n$ exactly: the circumference $2\\pi r_n = 2\\pi a_0 n^2$ holds $n$ whole wavelengths — $2\\pi r_4 = 4\\lambda_{\\text{dB}}(4) = 32\\pi a_0$ at $n = 4$ — and the quantum condition $m_e v r = n\\hbar$ stands explained as a standing-wave boundary condition." },
    { kind: 'para', text: "Carry three wavelengths in your pocket. The ground state carries $\\lambda_{\\text{dB}}(1) = 3.3249\\ \\text{Å} = 0.33249\\ \\text{nm}$ — one wave wrapped once, exactly the ground circumference. The second orbit carries $\\lambda_{\\text{dB}}(2) = 0.66499\\ \\text{nm}$ — a doubled wavelength on a quadrupled circumference, so two waves fit. The fourth orbit carries $\\lambda_{\\text{dB}}(4) = 13.2997\\ \\text{Å} \\approx 13.30\\ \\text{Å}$ on a sixteenfold circumference, and the census reads four. The pattern is the exam's fastest check: the wavelength grows as $n$, the circumference as $n^2$, so the count is $n$ — always exactly $n$, never $n$ plus a fraction, which is why the misfits cannot hide." },
    { kind: 'para', text: "The $n = 4$ census deserves its own line because it is the figure's whole argument: $2\\pi r_4 = 2\\pi \\cdot 16 a_0 = 32\\pi a_0$, and $4\\lambda_{\\text{dB}}(4) = 4 \\times 2\\pi a_0 \\times 4 = 32\\pi a_0$ — the same length twice, EXACTLY, no approximation anywhere in the chain. Draw the wave and the fit is visible: four full wavelengths wrap the circle, the wave closes on itself, and the orbit survives. Draw any misfit — three and a half waves, say — and the wave arrives back out of phase with itself: crest against trough, silence. The misfit orbits are not forbidden by decree; they annihilate themselves. That is the answer to the unanswered why, drawn once and for all." },
    { kind: 'figure', caption: "The standing-wave reading of the second postulate: on the $n = 4$ orbit ($r_4 = 16a_0$) exactly four de Broglie wavelengths wrap the circumference — $2\\pi r_4 = 4\\lambda_{\\text{dB}}(4) = 32\\pi a_0$, exact — the wave closes on itself, and the fit/misfit census decides which orbits survive.", svg: m3DFigWave() },
    { kind: 'callout', tone: 'insight', title: "Why a misfit wave dies", text: "After one lap, a gapped wave returns shifted by the fraction of a wavelength it failed to close. Superposed on itself lap after lap, the shifted copies cancel in pairs, and no standing amplitude can build. Only integer fits are self-reinforcing, so only integer fits are observed. The quantisation is not imposed on the wave — it is what a wave on a circle CAN do, the same self-selection an organ pipe applies to whole numbers of half-wavelengths." },
    { kind: 'para', text: "Stand back and score the move. The second postulate — $m_e v r = n\\hbar$, the command that started everything — now reads as a wave's boundary condition: an electron wave on a ring must close on itself, and closure forces the momentum-radius product to carry one $\\hbar$ per wavelength. The first postulate half-falls too: a true standing wave has no net time-varying dipole to radiate with, so the stable-orbit command gains its first physical foothold. And the correspondence ladder gains a spirit-level explanation: as $n$ grows, the wavelength shrinks against the orbit and the wave looks locally like a classical current. The why is no longer a mystery; it is a doorway, and the doorway opens into wave mechanics — the deep books' first chapter." },
    { kind: 'heading', text: "The Franck-Hertz Witness: Energy Steps Made Visible" },
    { kind: 'para', text: "In 1914 — while Bohr's model was barely two years old — James Franck and Gustav Hertz fired electrons through mercury vapour and measured how much current survived to a collector. A heated cathode releases electrons; a grid accelerates them through a voltage $V$; a collector plate sits just beyond, held slightly negative so that only electrons with energy to spare can reach it. Below a critical energy the collisions are elastic — the atoms refuse the energy, and the collector current climbs with the voltage. At $4.9\\ \\text{V}$ of acceleration the current falls sharply; past the dip it recovers, climbs, and falls again at $9.8\\ \\text{V}$, and again at $14.7\\ \\text{V}$. An atom's first excitation potential is said to be the smallest electron energy it can absorb and later re-emit — for mercury, $4.9\\ \\text{eV} = 7.85067 \\times 10^{-19}\\ \\text{J}$. The tube is the energy ladder fitted with a dial." },
    { kind: 'callout', tone: 'definition', title: "First excitation potential — the formal statement", text: "An atom is said to have first excitation potential V₁ when e·V₁ is the smallest kinetic energy an electron can deliver that the atom absorbs — lifting it from the ground state to the first excited level. Mercury's is 4.9 eV; the atom sheds the absorbed energy as one photon of ultraviolet." },
    { kind: 'para', text: "The reading is Bohr arithmetic done by collision instead of by light. An electron accelerated through $4.9\\ \\text{V}$ arrives carrying $4.9\\ \\text{eV}$ of kinetic energy — exactly one quantum — and hands the whole amount to a mercury atom, lifting the atom from its ground state to its first excited level. The electron reaches the collector impoverished, and the current dips. Below $4.9\\ \\text{eV}$ the atom cannot accept a smaller step — the ladder has no rung at $2\\ \\text{eV}$ or $4\\ \\text{eV}$ to accept — so every collision is elastic, the marbles-off-bowling-balls bounce, and the current climbs. The dip is the ladder's first rung, measured mechanically." },
    { kind: 'para', text: "The excited atom does not keep the energy: it sheds it as one photon of ultraviolet, and the hc ladder prices the light. Compute forward from the deposition: $1239.842/4.9 = 253.03\\ \\text{nm}$. Observe backward from the glow: the tube emits at $254\\ \\text{nm}$, and $1239.842/254 = 4.8812\\ \\text{eV}$. The two ends of the ledger agree within one percent — computed $253.03\\ \\text{nm}$ against observed $254\\ \\text{nm}$, deposited $4.9\\ \\text{eV}$ against the photon's $4.8812\\ \\text{eV}$ — and the small residue is the honesty note this register carries: the quoted numbers are rounded ends of one quantum, and the agreement across them is real. The ultraviolet you cannot see is the ladder, glowing." },
    { kind: 'example', title: "Run the Franck-Hertz ledger: from the 4.9 eV deposition to the emitted wavelength, and back from the observed 254 nm.", steps: [
      "Sol. One deposition in, one photon out: the hc ladder prices a photon at $\\lambda = 1239.842/E$ with $E$ in eV and $\\lambda$ in nm.",
      "Take $E = 4.9$ eV: $\\lambda = 1239.842/4.9 = 253.03$ nm.",
      "Check the observed replay: the tube glows at 254 nm — the pair differ by 0.4%, inside the rounding of the two registers.",
      "Now, read backwards from the wavelength: $E = 1239.842/254 = 4.8812$ eV, within 1% of the dip register's 4.9 eV.",
      "So the multiples close the case: the dips at $9.8\\ \\text{V}$ and $14.7\\ \\text{V}$ are $2 \\times 4.9$ and $3 \\times 4.9$ — two and three whole depositions.",
      "Hence the ledger: 4.9 eV in → 253.03 nm computed vs 254 nm observed → 4.8812 eV back — one quantum wearing two rounded labels.",
    ], answer: "1239.842/4.9 = 253.03 nm vs 254 nm observed; back-computed 4.8812 eV; multiples 9.8 V and 14.7 V" },
    { kind: 'figure', caption: "The Franck-Hertz register: the collector current climbing between cliffs at $4.9$, $9.8$ and $14.7\\ \\text{V}$ — one, two, three whole $4.9\\ \\text{eV}$ depositions — with each excited mercury atom replaying the quantum as the $254\\ \\text{nm}$ ultraviolet line (computed $253.03\\ \\text{nm}$, within 1%).", svg: m3DFigFranck() },
    { kind: 'para', text: "Then the multiples, which are the deepest part of the curve. Between the dips the current recovers because an electron short of the full $4.9\\ \\text{eV}$ can deposit nothing — it bounces elastically to the grid with energy to spare. At $9.8\\ \\text{V} = 2 \\times 4.9\\ \\text{V}$ the electron carries enough for TWO depositions, delivered in two separate collisions along its crossing, so the current dips a second time; at $14.7\\ \\text{V} = 3 \\times 4.9\\ \\text{V}$, three collisions, a third dip. The dip voltages are the $4.9\\ \\text{eV}$ ladder read on a voltmeter — $9.8\\ \\text{eV} = 1.57013 \\times 10^{-18}\\ \\text{J}$ and $14.7\\ \\text{eV} = 2.35520 \\times 10^{-18}\\ \\text{J}$ of cumulative deposition — and nothing in classical physics produces a repeating cliff like it. A classical atom accepts energy in any amount; THIS atom accepts $4.9$, or $9.8$, or $14.7\\ \\text{eV}$: rungs, stamped in collector current." },
    { kind: 'callout', tone: 'historical', title: "The 1925 Nobel", text: "Franck and Hertz shared the 1925 Nobel for the tube. Its weight is easy to state: spectroscopy had shown atoms emit light in discrete frequencies, and the Bohr frequency condition priced the emission; the Franck-Hertz tube showed atoms absorb energy in discrete chunks from electron collisions — the same ladder witnessed from the dark side, with no spectra involved. Energy quantisation became a fact about atoms, not about light." },
    { kind: 'para', text: "Why does the tube witness the model and not merely the ladder? Because it validates the quantity the postulates rest on: energy itself, quantised independently of light. Spectra could be dismissed as a peculiarity of emission; the Franck-Hertz tube shows the same discreteness when electrons deliver the energy by collision, with no photon present at the moment of absorption. The ladder lives in the atom, not in the light. That separation of the quantum from the electromagnetic is exactly what the coming failures will need: when the model breaks down, it will break down in bookkeeping and machinery, not in the reality of the rungs the tube just stamped." },
    { kind: 'heading', text: "The Limits List: Where the Model Fails" },
    { kind: 'para', text: "A model earns its keep twice: once by predicting, once by failing precisely. The Bohr model's failures are not scattered embarrassments — they form a list, every entry with a named reason, and the list is the syllabus of everything the deep books must build. Five entries, in the order the community met them. Each is examinable as an assertion-style item — know the failure AND the reason — and each is a door: the failure names the shelf where its own answer lives." },
    { kind: 'list', items: [
      "Helium and every two-electron atom fail: the model's arithmetic is one electron around one centre, and a second electron brings a repulsion the orbit bookkeeping has no page for.",
      "Fine structure fails: the Balmer lines are close multiplets — H-alpha splits at the 10⁻⁴ scale — and the model draws one clean line where nature draws a cluster.",
      "The Zeeman effect fails: magnetic splitting needs quantum numbers the model does not own; its entire state is the single integer $n$.",
      "The intensity puzzle fails: the frequency condition prices every line's position, but nothing says which jumps happen often and which rarely — the brightnesses stay unpredicted.",
      "The postulates stay ad hoc: the standing wave explains the shape of the second postulate, but why a wave accompanies matter at all waits for the wave equation.",
    ] },
    { kind: 'para', text: "Take the helium failure slowly, because it is the most instructive. The model's entire machinery — force balance plus quantum condition — solves ONE electron moving in the pull of ONE centre. Helium's ground state holds two electrons in the same shell, each repelling the other with the same Coulomb strength that binds them to the nucleus, and the bookkeeping has no way to even write that triangle down: two radii, two speeds, one shared potential, no orbital census for either electron alone. Patch attempts occupied two decades and failed; the honest conclusion was that the failure is structural, not cosmetic. Every two-electron system — helium, and every neutral atom beyond hydrogen — waited for wave mechanics, which handles the repulsion by adding it to the energy bookkeeping instead of to an orbit." },
    { kind: 'para', text: "The spectroscopic failures came with numbers attached. High-resolution instruments resolved each Balmer line into a close multiplet — H-alpha, the census's showcase red line, splits at the 10⁻⁴ scale into components the model renders as one — and the splitting traced to the electron's magnetic behaviour, a degree of freedom the orbit picture does not contain. The Zeeman effect made the deficiency structural: in a magnetic field, lines split in patterns governed by a new quantum number for orientation, and the model has nowhere to put it — its entire state is the single integer $n$. One quantum number cannot carry orientation, multiplet structure, or the fine details of shape; the atomic-physics book adds the angular-momentum and magnetic ladders the observations demand." },
    { kind: 'para', text: "The remaining failures are quieter but equally damning. The intensity puzzle: the model prices WHERE each line sits and is silent on HOW BRIGHT it runs — the $3 \\to 2$ jump and the $5 \\to 2$ jump both land on Balmer rungs, yet one blazes and one whispers, and nothing in the frequency condition knows why. A classical radiator's brightness follows from its motion; the Bohr atom has no rule for the how-often, and the missing rule is statistical at heart. And the postulates themselves: even after the standing wave explains the second postulate's shape, the wave's own rules — what equation the electron wave obeys, why $\\hbar$ sets the scale, what replaces the orbit — are unwritten. These are not defects of arithmetic but debts of MECHANISM, and mechanism is what the deep books sell." },
    { kind: 'table', caption: "The limits register — each failure, the model's verdict, and the deep book that takes the phenomenon up where this survey leaves it named.", head: ['phenomenon', "the model's verdict", 'who takes it up'], rows: [
      ['helium and two-electron atoms', 'no handle on the electron-electron repulsion — the one-orbit arithmetic has no second-electron page', 'atomic-physics; quantum-mechanics'],
      ['fine structure', 'single lines where nature draws close multiplets — H-alpha splits at the 10⁻⁴ scale', 'atomic-physics'],
      ['the Zeeman effect', 'magnetic splitting needs quantum numbers the model does not own', 'atomic-physics; quantum-mechanics'],
      ['line intensities', 'frequencies priced exactly; the how-often of each jump never', 'quantum-mechanics'],
      ['the why of the postulates', 'the shape explained by the standing wave; the wave rules themselves unwritten', 'quantum-mechanics'],
    ] },
    { kind: 'figure', caption: "The limits map: the survivors — the Rydberg register at its 10⁻⁵ precision and the $E_n = -13.6/n^2\\ \\text{eV}$ ladder — carried forward, and the five named waits handed with their reasons to the deep books: quantum-mechanics, atomic-physics, nuclear-physics.", svg: m3DFigLimits() },
    { kind: 'heading', text: "What Survives, and Where the Deep Books Take Over" },
    { kind: 'para', text: "Now the surviving register, which is larger than the failures suggest. The Rydberg constant stands: $R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$, matching observation to about one part in 100,000 — the 10⁻⁵ precision the series census banked, earned with nothing fitted. The level ladder stands: $E_n = -13.6/n^2\\ \\text{eV}$, every depth, every gap, every ionization price the examination halls ask for, and none of the five failures touches it — helium's failure is about a SECOND electron, fine structure about splittings at the 10⁻⁴ scale, Zeeman about labels within a level. The correspondence demand stands, promoted from virtue to law: every successor theory must blend into classical physics where classical physics is true. Bohr received the 1922 Nobel on this register, and the register has never needed a correction — only an extension." },
    { kind: 'para', text: "Where the deep books take over, in the order of the doors they open. The quantum-mechanics book owns the why completely: the wave equation that makes the standing wave a solution rather than a picture, the probability cloud in place of the orbit, and the intensity machinery that finally prices the how-often of each jump. The atomic-physics book owns the atom's interior architecture: the additional quantum numbers, the fine-structure and Zeeman ladders, and the two-electron bookkeeping that finally cracks helium. The nuclear-physics book takes the other end of the atom — the nucleus this chapter treated as a point charge of $+Ze$, opened into its own register of structure and energy. Each door is named on the limits map: the failures are the deep books' syllabus, handed over with their reasons attached." },
    { kind: 'callout', tone: 'exam', title: "Exam corner — JEE Main: the de Broglie line", text: "JEE Main states de Broglie's explanation of the second postulate as a syllabus line — exam-style items ask for λ = h/(mv) on Bohr orbits and the census 2πr = nλ. The fastest moves: λ(n) = 2πa₀·n grows as n (so λ₄ = 13.30 Å), and the count of waves on orbit n is n exactly. The correspondence ratio n(2n−1)/(2(n−1)²) and its 3/(2n) gap law are the advanced paper's favourite derivations from this lesson." },
    { kind: 'callout', tone: 'exam', title: "Exam corner — NEET: the Franck-Hertz register", text: "NEET frames the Franck-Hertz register exam-style: the first excitation potential 4.9 eV = 7.85067 × 10⁻¹⁹ J, the emitted 254 nm ultraviolet (the hc ladder gives 1239.842/4.9 = 253.03 nm, within 1%), and the dips repeating at 9.8 V and 14.7 V as two and three depositions. Expect the limits list as assertion-style items too — two-electron failure, fine structure, Zeeman, intensities — and know one survivor as the counterweight: the Rydberg register and the Eₙ = −13.6/n² eV ladder." },
    { kind: 'para', text: "Close the ledger the way the model itself would want: by counting. Two postulates produced a ladder of orbits, a complete spectrum, an ionization price — and this lesson has audited the whole account. The audit credits the rational correspondence ladder (1.17284 to 1.01520 to 1.00150 to 1), the standing-wave identity $\\lambda_{\\text{dB}}(n) = 2\\pi a_0 n$ with its census, and the Franck-Hertz witness at $4.9\\ \\text{eV}$ and $254\\ \\text{nm}$; it debits five named failures and routes each to the book that owns it. That is what a good model's ending looks like: not a collapse, but a handoff — every unanswered why converted into somebody's next chapter." },
    { kind: 'terms', items: [
      { term: 'the correspondence principle', def: "The demand that a quantum theory's predictions blend into classical mechanics as the quantum numbers grow — here the exact rational ladder $\\nu_{n \\to n-1}/f_{\\text{rev},n} = n(2n-1)/(2(n-1)^2)$ falling monotonically onto 1 from above." },
      { term: 'the rational frequency ladder', def: "The exact ratio $n(2n-1)/(2(n-1)^2)$: 3 at $n = 2$, $15/8$ at $n = 3$, 1.17284 at $n = 10$, 1.01520 at $n = 100$, 1.00150 at $n = 1000$ — register-free, exact, monotone." },
      { term: 'the classical limit', def: "The blending state toward which the quantum frequencies fall: $\\nu \\to f_{\\text{rev}}$, with the excess over 1 shrinking as $3/(2n)$ — halve the gap by doubling $n$; no finite $n$ attains it." },
      { term: 'the de Broglie wavelength', def: "The matter-wave length $\\lambda_{\\text{dB}} = h/(m_e v)$; on Bohr orbits the exact identity $\\lambda_{\\text{dB}}(n) = 2\\pi a_0 n$ holds, giving $\\lambda_{\\text{dB}}(1) = 3.3249\\ \\text{Å} = 0.33249\\ \\text{nm}$ and $\\lambda_{\\text{dB}}(2) = 0.66499\\ \\text{nm}$." },
      { term: 'the standing-wave census', def: "The whole-number fit $2\\pi r_n = n\\lambda_{\\text{dB}}$ — exactly $n$ wavelengths on orbit $n$ (at $n = 4$: $2\\pi r_4 = 4\\lambda_{\\text{dB}}(4) = 32\\pi a_0$ exactly) — the boundary condition that explains the quantum condition." },
      { term: 'matter wave', def: "De Broglie's 1923 proposal that every moving particle is accompanied by a wave, the photon momentum relation run in reverse: $\\lambda = h/(m_e v)$ — the same Planck constant measuring electrons." },
      { term: 'the first excitation potential', def: "The smallest electron energy an atom absorbs and re-emits — mercury's is $4.9\\ \\text{eV} = 7.85067 \\times 10^{-19}\\ \\text{J}$, replayed as the $254\\ \\text{nm}$ ultraviolet line (computed $253.03\\ \\text{nm}$)." },
      { term: 'the Franck-Hertz curve', def: "The 1914 collector-current register: climbs broken by dips at $4.9$, $9.8$ and $14.7\\ \\text{V}$ — one, two, three $4.9\\ \\text{eV}$ depositions; the energy ladder made mechanical (the shared 1925 Nobel)." },
      { term: 'fine structure', def: "The close multiplet splitting of spectral lines at the 10⁻⁴ scale — H-alpha the showcase — the first entry on the limits list that the single-integer model cannot draw." },
      { term: 'the Zeeman effect', def: "The splitting of spectral lines in a magnetic field, governed by quantum numbers the Bohr model does not own — its entire state is the single integer $n$." },
    ] },
    { kind: 'quiz', title: 'Self-check — the limits and the rescue of the rescue', items: [
      {
        q: 'The correspondence ratio at n = 100 (nu of the 100 → 99 jump over the 100th revolution frequency) is:',
        options: ['1.17284 — that is the n = 10 rung', '1.00150 — that is the n = 1000 rung', '2.000 — that is the large-n LIMIT, not n = 100', '0.8557 — that is the reciprocal at n = 10', '1.01520 — the exact fraction 19900/19602'],
        answer: 4,
        explain: "The correspondence ladder reads n(2n − 1)/(2(n − 1)²); at n = 100 that is 100 × 199/(2 × 9801) = 19900/19602 = 1.01520. The n = 10 rung is 1.17284, the n = 1000 rung is 1.00150, and 2.000 is where the ratio would sit if the ladder never converged — it converges instead, which is the whole point.",
      },
      {
        q: 'The de Broglie wavelength of the electron on the FIRST Bohr orbit is:',
        options: ['0.33249 nm — exactly 2πa₀', '0.0529 nm — that is a₀ itself, the radius, not the wave', '3.3249 nm — a factor-of-ten slip on the conversion', '0.66499 nm — that is the n = 2 wave', '6.626 nm — that misapplies Planck\'s constant directly'],
        answer: 0,
        explain: "The identity λ_dB(n) = 2πa₀·n is exact on every Bohr orbit; at n = 1 the wave is 2π × 5.2918 × 10⁻¹¹ m = 3.3249 × 10⁻¹⁰ m = 0.33249 nm. The 0.66499 nm option is the n = 2 wave, and the 0.0529 nm option confuses the orbit's radius with the wave that wraps it — the circumference is 2π times longer than the radius, and so is the wave.",
      },
      {
        q: 'The first excitation potential of mercury vapour — the Franck-Hertz energy — is:',
        options: ['13.6 eV — that is hydrogen\'s binding energy', '10.2 eV — that is Lyman-alpha\'s photon', '4.9 eV — the mercury quantum, replayed as 254 nm UV', '54.4 eV — that is He⁺\'s ionization', '9.8 eV — that is the SECOND dip, 2 × 4.9'],
        answer: 2,
        explain: "Franck and Hertz measured mercury absorbing energy only in 4.9 eV quanta — the first excitation potential — and the excited atoms re-emitted it as the 254 nm ultraviolet line (1239.842/4.9 = 253.03 nm computed, within 1% of the observed 254). The 9.8 eV option is the second dip: two whole collisions, not a new quantum.",
      },
      {
        q: 'The deepest reason the Bohr model fails for neutral helium is:',
        options: ['its ladder runs out of levels above n = 6', 'its ground-state speed would exceed c/137', 'the Z² law fails numerically for Z = 2', 'the Rydberg constant shifts too far from its hydrogen value', 'TWO electrons — the model owns no handle on their mutual repulsion'],
        answer: 4,
        explain: "Helium has two electrons, and each sees a nucleus PARTIALLY screened by the other — an electron-electron interaction the Bohr arithmetic has no slot for. The single-integer orbit is one particle around one charge; the Z² law cannot even decide which Z to use (unsceened 2 or screened 1 — the observed answer sits between), and the ladder arithmetic collapses. This failure class is the model's honest edge, and the quantum-mechanics book owns it.",
      },
      {
        q: 'The standing-wave condition that de Broglie read into Bohr\'s second postulate is:',
        options: ['2πr = λ — one wavelength wrapping every orbit', 'λ = n²·a₀ — the radius law confused with the wave law', '2πr = n²·λ — squaring the wave count', '2πrₙ = n·λ_dB — the orbit holds exactly n whole wavelengths', '2πr = n/λ — inverted; waves do not multiply into lengths'],
        answer: 3,
        explain: "De Broglie\'s reading: a stationary orbit is one whose circumference fits a whole number of electron wavelengths — 2πrₙ = n·λ_dB. It is an identity in the Bohr arithmetic (λ_dB(n) = 2πa₀·n exactly), and it is the WHY the second postulate never had: the wave survives only when it closes on itself; a misfit wave interferes itself out of existence.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the limits register', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the correspondence ratio at n = 10 exactly, and state the gap above the classical clock.', figures: [{ caption: 'The n = 10 correspondence compute: ν(10→9)/f_rev,10 = 190/162 = 1.17284 — THIS panel shows the rational ladder rung and its 17% gap above the classical line.', svg: m3DSolRatio() }], solution: [
          "Sol. The correspondence ratio reads n(2n − 1)/(2(n − 1)²).",
          "Take n = 10: 10 × 19/(2 × 81) = 190/162.",
          "Compute: 190/162 = 1.17284.",
          "The gap: 0.17284 above the classical line — a 17% excess, closing as n grows.",
          "Hence 190/162 = 1.17284 — the quantum photon still runs 17% fast of the classical clock at n = 10.",
        ], answer: "190/162 = 1.17284 (a 17% gap)" },
        { q: 'Evaluate the revolution frequency of the ground Bohr orbit from the energy register.', solution: [
          "Sol. The exact Bohr identity: f_rev,1 = 2|E₁|/h.",
          "Take |E₁| = 2.1799 × 10⁻¹⁸ J and h = 6.62607015 × 10⁻³⁴ J·s.",
          "Compute: f = 2 × 2.1799 × 10⁻¹⁸/6.62607015 × 10⁻³⁴ = 6.5797 × 10¹⁵ Hz.",
          "Hence 6.58 × 10¹⁵ laps per second — the clock the correspondence ladder slows down toward classical speeds.",
        ], answer: "f_rev,1 = 6.5797 × 10¹⁵ Hz" },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the de Broglie wavelength on the ground Bohr orbit in nanometres.', solution: [
          "Sol. The wave identity: λ_dB(1) = 2πa₀.",
          "Take a₀ = 5.2918 × 10⁻¹¹ m: 2π × 5.2918 × 10⁻¹¹ = 3.3249 × 10⁻¹⁰ m.",
          "Convert: 0.33249 nm.",
          "Hence λ_dB(1) = 0.33249 nm — the wave that wraps the ground orbit exactly once.",
        ], answer: "λ_dB(1) = 0.33249 nm" },
        { q: 'Evaluate the correspondence ratio at n = 3, and read how fast it closes toward 1.', solution: [
          "Sol. The ratio at n = 3: 3 × 5/(2 × 4) = 15/8.",
          "Compute: 15/8 = 1.875.",
          "Compare the ladder: 1.875 (n = 3) falls to 1.17284 (n = 10), 1.01520 (n = 100), 1.00150 (n = 1000).",
          "Hence 15/8 = 1.875 — an 87.5% gap at n = 3, already halved by n = 10 and gone by n = 1000; the closure is monotone and rapid.",
        ], answer: "15/8 = 1.875 at n = 3" },
        { q: 'Convert the mercury 4.9 eV quantum into joules.', solution: [
          "Sol. The conversion rides the elementary charge: 1 eV = 1.602176634 × 10⁻¹⁹ J.",
          "Take 4.9 eV: 4.9 × 1.602176634 × 10⁻¹⁹ = 7.85067 × 10⁻¹⁹ J.",
          "Hence 7.85067 × 10⁻¹⁹ J — the energy one mercury atom absorbs per collision, and the exact quantum of the 254 nm ultraviolet replay.",
        ], answer: "7.85067 × 10⁻¹⁹ J" },
      ] },
      { level: 'L3', questions: [
        { q: 'Verify the standing-wave census on the n = 4 orbit: how many de Broglie wavelengths wrap its circumference?', figures: [{ caption: 'The n = 4 standing wave: 2πr₄ = 32πa₀ = 4 × λ_dB(4) — THIS panel is the fit census itself: four whole waves, closed and surviving.', svg: m3DSolWave() }], solution: [
          "Sol. The circumference: 2πr₄ = 2π × 16a₀ = 32πa₀.",
          "The wave on orbit 4: λ_dB(4) = 2πa₀ × 4 = 8πa₀.",
          "Divide: 32πa₀/8πa₀ = 4 — four whole wavelengths.",
          "Hence the n = 4 orbit carries exactly 4 wavelengths: the wave closes on itself, the orbit survives — the census generalises as 2πrₙ = n·λ_dB(n).",
        ], answer: "4 whole wavelengths (2πr₄ = 4·λ_dB(4))" },
        { q: 'Back-solve the photon energy of the observed 254 nm Franck-Hertz emission line.', figures: [{ caption: 'The 254 nm back-solve on the hc ladder: 1239.842/254 = 4.8812 eV — THIS panel shows the observed quantum against the 4.9 eV deposition, the 1% honest gap.', svg: m3DSolLedger() }], solution: [
          "Sol. The hc ladder: E = 1239.842/λ(nm).",
          "Take λ = 254 nm: E = 1239.842/254.",
          "Compute: E = 4.8812 eV.",
          "Compare the deposition: 4.9 eV absorbed, 4.88 eV re-emitted — a 1% register difference the prose names honestly.",
          "Hence 4.88 eV — the observed ultraviolet quantum, the absorbed 4.9 eV wearing a wavelength.",
        ], answer: "E(254 nm) = 4.8812 eV" },
        { q: 'Evaluate the correspondence ratio at n = 1000 and confirm it reads 1.00150.', solution: [
          "Sol. The ratio: n(2n − 1)/(2(n − 1)²) at n = 1000.",
          "Compute the numerator: 1000 × 1999 = 1999000.",
          "Compute the denominator: 2 × 999² = 2 × 998001 = 1996002.",
          "Divide: 1999000/1996002 = 1.001498.",
          "Hence 1.00150 — a 0.15% gap, the classical clock nearly reached; the quantum-classical bridge is closing exactly as Bohr promised.",
        ], answer: "1999000/1996002 = 1.00150" },
      ] },
      { level: 'L4', questions: [
        { q: 'State the accelerating voltage at which the Franck-Hertz curve shows its THIRD dip, and explain what has happened.', figures: [{ caption: 'The dip census: 4.9, 9.8, 14.7 V — THIS panel marks the third cliff as three whole 4.9 eV depositions, not a new quantum.', svg: m3DSolDips() }], solution: [
          "Sol. The dips sit at the whole multiples of the first excitation potential.",
          "Take the third: 3 × 4.9 = 14.7 V.",
          "Read the physics: the electron has made THREE inelastic collisions on its way to the collector, depositing 3 × 4.9 eV — one per mercury atom it excites.",
          "Hence 14.7 V — the third cliff; the register is 4.9 eV quanta, and the curve counts them.",
        ], answer: "14.7 V (3 × 4.9)" },
        { q: 'The revolution frequency of the n = 2 orbit, and the photon frequency of the 3 → 2 jump: compute both and compare.', solution: [
          "Sol. The clock: f_rev,2 = f_rev,1/8 = 6.5797 × 10¹⁵/8 = 8.2246 × 10¹⁴ Hz.",
          "The photon: ν(3 → 2) = R_H·c × 5/36 = 4.5667 × 10¹⁴ Hz.",
          "Compare: the photon runs 1.875 times the n = 3 clock — the correspondence ratio 15/8 at n = 3, seated numerically.",
          "Hence f_rev,2 = 8.2246 × 10¹⁴ Hz and ν(3→2) = 4.5667 × 10¹⁴ Hz — the quantum line still ahead of the classical clock, the gap closing with n.",
        ], answer: "8.2246 × 10¹⁴ Hz against 4.5667 × 10¹⁴ Hz (ratio 15/8)" },
        { q: 'Which entry on the limits list does each observation belong to: (i) H-alpha splits into close components; (ii) a helium discharge defies the ladder; (iii) the line intensities do not follow the model?', solution: [
          "Sol. Classify by the failure\'s mechanism, not its name.",
          "Take (i): the splitting of a single line into close multiplets — fine structure, the single-integer state too coarse.",
          "Take (ii): two electrons with partial screening — the multi-electron failure, the Z² register without a usable Z.",
          "Take (iii): frequencies right, brightness wrong — the intensity puzzle, transition probabilities the model never owned.",
          "Hence (i) fine structure, (ii) the multi-electron failure, (iii) the intensity puzzle — three debts, one lesson\'s honesty.",
        ], answer: "(i) fine structure; (ii) multi-electron failure; (iii) the intensity puzzle" },
      ] },
      { level: 'L5', questions: [
        { q: 'Find the smallest n at which the correspondence gap falls below 1%.', solution: [
          "Sol. The exact excess reads (3n − 2)/(2(n − 1)²).",
          "Take the 1% threshold: (3n − 2)/(2(n − 1)²) < 0.01.",
          "Test n = 151: 451/45000 = 0.010022 — still above.",
          "Test n = 152: 454/45602 = 0.009956 — below.",
          "Hence n = 152 — the asymptotic 3/(2n) estimate gives 150, and the exact ladder lands at 152; the classical clock is reached to 1% by the 152nd rung.",
        ], answer: "n = 152" },
        { q: 'Compute λ_dB(2) on the second Bohr orbit and verify it doubles the ground wave.', solution: [
          "Sol. The identity: λ_dB(n) = 2πa₀·n.",
          "Take n = 2: λ_dB(2) = 2 × 0.33249 = 0.66499 nm.",
          "Verify from the definition: v₂ = v₁/2 halves the speed, and λ = h/(m_e·v₂) doubles the wave ✓.",
          "Hence 0.66499 nm — the wave count must double to wrap the 4a₀ circumference, and it does: 2π × 4a₀/λ_dB(2) = 2.",
        ], answer: "λ_dB(2) = 0.66499 nm = 2 × λ_dB(1)" },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove from the two Bohr definitions that λ_dB(n) = 2πa₀·n exactly, and explain what the identity does to the second postulate.', solution: [
          "Sol. Take the angular-momentum condition: m_e·vₙ·rₙ = n·ℏ.",
          "Rearrange: rₙ = n·ℏ/(m_e·vₙ) = n·(h/2π)/(m_e·vₙ).",
          "The wave definition rides alongside: λ_dB(n) = h/(m_e·vₙ).",
          "Substitute: 2πrₙ = 2π·n·ℏ/(m_e·vₙ) = n·(h/(m_e·vₙ)) = n·λ_dB(n) — the standing-wave condition is the postulate, exactly.",
          "Hence λ_dB(n) = 2πa₀·n is not an approximation but an identity: the second postulate IS the statement that the orbit\'s wave closes on itself. De Broglie turned Bohr\'s rule into geometry; the WHY the rescue lacked arrived three years later in a doctoral thesis.",
        ], answer: "2πrₙ = n·λ_dB(n) exactly; the postulate is the closed wave" },
        { q: 'The partial-screening verdict: explain why neutral helium\'s first ionization energy can be neither 13.6 eV nor 54.4 eV, and what that honest gap does to the model.', solution: [
          "Sol. The Z² law prices a hydrogenic ground state at 13.6·Z² eV.",
          "Take helium\'s two candidates: UNSCREENED (each electron alone with Z = 2) gives 54.4 eV; FULLY SCREENED (each electron seeing a neutral Z = 1 core) gives 13.6 eV.",
          "The reality sits between: each electron PARTIALLY screens the other, so the effective charge is neither 1 nor 2 — a number the two-postulate arithmetic has no way to compute.",
          "Read the honest gap: the model\'s answer is forced to be one of the two extremes, and the observed ionization is neither — the failure is structural, not numerical.",
          "Hence the verdict: helium defeats the Bohr ladder not because the arithmetic errs but because the arithmetic has no slot for the second electron\'s repulsion — the deepest entry on the limits list, and the door the quantum-mechanics book opens.",
        ], answer: "between 13.6 and 54.4 eV — a structural gap, not a numerical one" },
      ] },
    ] },
  ],
}