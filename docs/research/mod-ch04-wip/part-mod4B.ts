import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT B — lesson 4.2 "The Continuous Limit" (id mod-the-continuous-limit,
 * export lessonMod4B). EXAM-GAP LANE RUN 52, Task 4-B, modern-physics ch.4,
 * part file for the orchestrator to assemble into ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (130/130 GREEN with the S1B seat-B additions, run
 * BEFORE any prose): the CODATA-2018 register (h = 6.62607015e-34 J·s,
 * c = 2.99792458e8 m/s, e = 1.602176634e-19 C, hc = 1239.841984 eV·nm,
 * hc = 1.986445857e-25 J·m); the Duane-Hunt register lam_min = hc/eV —
 * 25 kV -> 49.59 pm, 30 -> 41.33, 40 -> 31.00, 50 -> 24.80, 60 -> 20.66,
 * 100 -> 12.40, 150 -> 8.27, 87 -> 14.25, 17.5 -> 70.85 pm; the pm-form
 * lam_min(pm) = 1239.842/V(kV); the frequency face f_max = eV/h —
 * 50 kV -> 1.20899e19 Hz, 25 -> 6.04497e18, 60 -> 1.45079e19,
 * 100 -> 2.41799e19, 150 -> 3.62698e19 Hz; the c-product identity
 * f_max·lam_min = c (pinned at 50 kV); the h-measurement craft — the
 * 50.0 kV / 24.80 pm pair gives h = 6.6269e-34 J·s (dev 1.27e-4 from
 * CODATA) and the 60.0 kV / 20.66 pm pair gives h = 6.6248e-34
 * (dev 1.95e-4, the S1B computed addition — the spec's draft 6.626e-34
 * is the CODATA value itself, not the honest recovery from the rounded
 * pair); the photon-split ledger — 40 keV = 24 + 16 with 24 keV ->
 * 51.66 pm and the 16 keV remainder floor -> 77.49 pm; 20 keV ->
 * 61.99, 15 -> 82.66, 10 -> 123.98, 30 -> 41.33, 12.4 -> 99.99,
 * 6.2 -> 199.97, 17.48 keV (Mo K-alpha) -> 70.93 pm, 25 keV -> 49.59,
 * 40 keV -> 31.00 pm; the cutoff-voltage identity (a photon of E keV is
 * first admitted at V = E kV — 17.48 keV needs 17.48 kV); the inverse
 * line 1/lam_min vs V through the origin (1/lam(25) = 0.02016,
 * 1/lam(150) = 0.12098 per pm); Duane and Hunt published the cutoff law
 * in 1915.
 *
 * Quiz key [4,0,3,2,0] (probed FREE against the live 788-key bank,
 * engine-printed this run). STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN engine-checked
 * arithmetic on OUR OWN values; the OpenStax UP3 Compton-context ground
 * is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Bpal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the forbidden zone, the wall
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Br = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4B SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Bsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Btxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Bpal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Bpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Br(x)}" y="${m4Br(y)}" font-family="${m4Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Bline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Bpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Br(x1)}" y1="${m4Br(y1)}" x2="${m4Br(x2)}" y2="${m4Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Bdot = (x: number, y: number, color = m4Bpal.ink, r = 4): string =>
  `<circle cx="${m4Br(x)}" cy="${m4Br(y)}" r="${r}" fill="${color}"/>`

const m4Bcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Br(cx)}" cy="${m4Br(cy)}" r="${m4Br(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Brect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Br(x)}" y="${m4Br(y)}" width="${m4Br(w)}" height="${m4Br(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Bpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Barrow = (x1: number, y1: number, x2: number, y2: number, color = m4Bpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Bline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Br(x2)},${m4Br(y2)} ${m4Br(bx + px * 4.5)},${m4Br(by + py * 4.5)} ${m4Br(bx - px * 4.5)},${m4Br(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon arrow — the X-ray quantum on its way out */
const m4Bphoton = (x1: number, y: number, x2: number, color: string, w = 2.2, zig = 7): string => {
  const n = Math.max(6, Math.round((x2 - x1) / 18))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y + (i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig))
    pts.push(`${m4Br(x)},${m4Br(yy)}`)
  }
  return m4Bpoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* m4B body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the Duane-Hunt hyperbola: lam_min vs V */
const m4BFigHyperbola = (): string => {
  const X = (V: number) => 90 + (V * 720) / 160
  const Y = (lam: number) => 380 - (lam * 320) / 52
  const p: string[] = []
  // faint horizontal grid + lambda ticks
  for (const lam of [10, 20, 30, 40, 50]) {
    p.push(m4Bline(X(0), Y(lam), X(160), Y(lam), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(0) - 8, Y(lam) + 4, `${lam}`, 11.5, m4Bpal.teal, 'end'))
  }
  // vertical grid at register voltages
  for (const V of [25, 50, 75, 100, 125, 150]) {
    p.push(m4Bline(X(V), Y(0), X(V), Y(52), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(V), Y(0) + 18, `${V}`, 11.5, m4Bpal.teal, 'middle'))
  }
  // axes
  p.push(m4Barrow(X(0), Y(0), X(163), Y(0), m4Bpal.green, 2.2))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(55), m4Bpal.green, 2.2))
  p.push(m4Btxt(X(80), Y(0) + 40, 'tube voltage V (kV)', 13, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Btxt(X(0) - 6, Y(53), 'λₘᵢₙ (pm)', 13, m4Bpal.greenInk, 'end', '700'))
  // the hyperbola lam = 1239.842/V
  const pts: string[] = []
  for (let V = 23.8; V <= 160; V += 2) pts.push(`${m4Br(X(V))},${m4Br(Y(1239.842 / V))}`)
  p.push(m4Bpoly(pts, m4Bpal.orange, 2.6))
  // the register points
  for (const V of [25, 30, 40, 50, 60, 100, 150]) p.push(m4Bdot(X(V), Y(1239.842 / V), m4Bpal.red, 4.5))
  // selected labels (placed in the empty zones the curve leaves open)
  p.push(m4Bdot(X(25), Y(49.59), m4Bpal.red, 4.5))
  p.push(m4Btxt(X(25) + 8, Y(49.59) - 10, '25 kV → 49.59 pm', 11.5, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(50) + 14, Y(24.80) - 22, '50 kV → 24.80 pm', 11.5, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(100) + 14, Y(12.40) - 10, '100 kV → 12.40 pm', 11.5, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(150) - 60, Y(0) - 14, '150 kV → 8.27 pm', 11.5, m4Bpal.tealInk, 'end', '700'))
  p.push(m4Barrow(X(150) - 56, Y(0) - 18, X(150) - 4, Y(8.27) + 6, m4Bpal.tealInk, 1.6))
  // the 1/V reading guide
  p.push(m4Barrow(X(128), Y(30), X(117), Y(13.5), m4Bpal.amber, 2))
  p.push(m4Btxt(X(132), Y(33), 'the wall falls as 1/V:', 12, m4Bpal.amber, 'start', '700'))
  p.push(m4Btxt(X(132), Y(49), 'double V and the floor halves', 11.5, m4Bpal.amber, 'start'))
  p.push(m4Btxt(X(160), 90, 'no tube can push a photon', 11.5, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(160), 106, 'above this wall', 11.5, m4Bpal.red, 'end', '700'))
  return m4BsvgWrap(860, 430, 'The Duane-Hunt hyperbola: the minimum wavelength lambda_min in picometres falls as one over the tube voltage, with the register points marked at 25, 30, 40, 50, 60, 100 and 150 kilovolts', p)
}

/* body figure 2 — the inverse straight line: 1/lam_min vs V */
const m4BFigInverseline = (): string => {
  const X = (V: number) => 90 + (V * 720) / 160
  const Y = (u: number) => 380 - (u * 320) / 0.14
  const p: string[] = []
  for (const u of [0.04, 0.08, 0.12]) {
    p.push(m4Bline(X(0), Y(u), X(160), Y(u), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(0) - 8, Y(u) + 4, u.toFixed(2), 11.5, m4Bpal.teal, 'end'))
  }
  for (const V of [25, 50, 75, 100, 125, 150]) {
    p.push(m4Bline(X(V), Y(0), X(V), Y(0.14), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(V), Y(0) + 18, `${V}`, 11.5, m4Bpal.teal, 'middle'))
  }
  p.push(m4Barrow(X(0), Y(0), X(163), Y(0), m4Bpal.green, 2.2))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(0.145), m4Bpal.green, 2.2))
  p.push(m4Btxt(X(80), Y(0) + 40, 'tube voltage V (kV)', 13, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Btxt(X(0) - 6, Y(0.143), '1/λₘᵢₙ (per pm)', 13, m4Bpal.greenInk, 'end', '700'))
  // the straight line through the origin: u = V/1239.842
  p.push(m4Bline(X(0), Y(0), X(160), Y(160 / 1239.842), m4Bpal.orange, 2.6))
  // register points
  for (const V of [25, 30, 40, 50, 60, 100, 150]) p.push(m4Bdot(X(V), Y(1 / (1239.842 / V)), m4Bpal.red, 4.5))
  p.push(m4Btxt(X(25) + 12, Y(0) - 32, '25 kV → 0.0202', 11.5, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(150) - 6, Y(0.1210) - 12, '150 kV → 0.1210', 11.5, m4Bpal.tealInk, 'end', '700'))
  // the doubling bracket 50 -> 100
  p.push(m4Bline(X(50), Y(0.0403), X(100), Y(0.0403), m4Bpal.amber, 1.6, '4 4'))
  p.push(m4Bline(X(100), Y(0.0403), X(100), Y(0.0807), m4Bpal.amber, 1.6, '4 4'))
  p.push(m4Btxt(X(102), Y(0.0605) + 22, 'double V → double 1/λₘᵢₙ', 11.5, m4Bpal.amber, 'start', '700'))
  p.push(m4Btxt(X(3), 80, 'a straight line through the origin,', 12, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(3), 98, 'slope e/(hc) — one volt always', 11.5, m4Bpal.tealInk, 'start'))
  p.push(m4Btxt(X(3), 116, 'buys the same increment of 1/λₘᵢₙ', 11.5, m4Bpal.tealInk, 'start'))
  return m4BsvgWrap(860, 430, 'The inverse straight line: one over the minimum wavelength plotted against tube voltage passes through the origin with slope e over hc, register points on the line', p)
}

/* body figure 3 — the one-electron split ledger: 40 keV = 24 + 16 */
const m4BFigCascade = (): string => {
  const p: string[] = []
  // the incoming electron
  p.push(m4Barrow(30, 96, 118, 96, m4Bpal.tealInk, 2.4))
  p.push(m4Btxt(64, 78, 'electron', 12, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Btxt(64, 118, '40 keV', 12.5, m4Bpal.tealInk, 'middle', '700'))
  // the full bar (12 px per keV, 40 keV = 480 px)
  p.push(m4Brect(120, 74, 480, 44, m4Bpal.panel, m4Bpal.green, 2))
  p.push(m4Bline(408, 74, 408, 118, m4Bpal.orange, 2.6))
  p.push(m4Btxt(264, 100, 'photon 1: 24 keV', 13, m4Bpal.orange, 'middle', '700'))
  p.push(m4Btxt(504, 100, 'the remainder: 16 keV', 12.5, m4Bpal.amber, 'middle', '700'))
  // the total bracket
  p.push(m4Btxt(360, 62, 'all the electron had: 40 keV', 12.5, m4Bpal.greenInk, 'middle', '700'))
  // the two photons leave as waves
  p.push(m4Bphoton(180, 158, 300, m4Bpal.orange, 2.4))
  p.push(m4Btxt(240, 186, 'λ = 51.66 pm', 12.5, m4Bpal.orange, 'middle', '700'))
  p.push(m4Bphoton(438, 158, 558, m4Bpal.amber, 2.4))
  p.push(m4Btxt(498, 186, 'floor photon: λ = 77.49 pm', 12.5, m4Bpal.amber, 'middle', '700'))
  p.push(m4Btxt(504, 204, 'if the remainder quits in one jump', 11, m4Bpal.teal, 'middle'))
  // the ledger line
  p.push(m4Brect(120, 232, 480, 40, m4Bpal.panel2, m4Bpal.sep, 1.6, 6))
  p.push(m4Btxt(360, 257, 'the ledger balances: 24 + 16 = 40 keV — nothing created, nothing lost', 12.5, m4Bpal.greenInk, 'middle', '700'))
  return m4BsvgWrap(860, 300, 'The split ledger for one 40 kiloelectronvolt electron: a 24 kiloelectronvolt photon of wavelength 51.66 picometres leaves a 16 kiloelectronvolt remainder whose own floor photon has wavelength 77.49 picometres', p)
}

/* body figure 4 — the continuum shape on the energy axis, with the cliff */
const m4BFigCliff = (): string => {
  const X = (E: number) => 90 + (E * 720) / 60
  const Y = (I: number) => 380 - I
  const p: string[] = []
  for (const E of [10, 20, 30, 40, 50, 60]) {
    p.push(m4Bline(X(E), Y(0), X(E), Y(320), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(E), Y(0) + 18, `${E}`, 11.5, m4Bpal.teal, 'middle'))
  }
  p.push(m4Barrow(X(0), Y(0), X(64), Y(0), m4Bpal.green, 2.2))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(335), m4Bpal.green, 2.2))
  p.push(m4Btxt(X(30), Y(0) + 40, 'photon energy (keV) — the 50 kV beam', 13, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Btxt(X(0) - 6, Y(320), 'intensity', 13, m4Bpal.greenInk, 'end', '700'))
  // the bremsstrahlung shape: fast rise, broad hump, decay into the cliff
  const pts: string[] = [`${m4Br(X(0))},${m4Br(Y(0))}`]
  for (let E = 0.5; E <= 50.01; E += 0.5) {
    const I = 320 * (E / 12) * Math.exp(1 - E / 12)
    pts.push(`${m4Br(X(E))},${m4Br(Y(I))}`)
  }
  p.push(m4Bpoly(pts, m4Bpal.orange, 2.8))
  // the cliff at 50 keV (labels hang left of the wall line)
  p.push(m4Bline(X(50), Y(0), X(50), Y(320), m4Bpal.red, 2.4, '6 4'))
  p.push(m4Bdot(X(50), Y(56), m4Bpal.red, 5))
  p.push(m4Btxt(X(50) - 10, 80, 'THE CLIFF — nothing beyond E = eV = 50 keV', 12.5, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(50) - 10, 96, 'f_max = eV/h = 1.20899×10¹⁹ Hz', 12, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(50) - 10, 112, 'the same wall in wavelength: λₘᵢₙ = 24.80 pm', 12, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(8), 40, 'the soft side has no wall — filtration decides where the observed tail ends', 12, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(26), 150, 'most photons land mid-spectrum', 11.5, m4Bpal.amber, 'start', '700'))
  p.push(m4Barrow(X(25), 158, X(16), 106, m4Bpal.amber, 1.8))
  return m4BsvgWrap(860, 430, 'The continuum shape on the energy axis for a 50 kilovolt beam: intensity rises smoothly, humps mid-spectrum and ends in a sharp cliff at 50 kiloelectronvolts, while the soft side carries no wall', p)
}

/* svg wrapper with aria-label (kept as a function so every figure call site reads the same) */
function m4BsvgWrap(w: number, h: number, label: string, body: string[]): string {
  return m4Bsvg(w, h, label, body)
}

/* ------------------------------------------------------------------ */
/* m4B solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the 40 keV cascade audit */
const m4BSolCascade = (): string => {
  const p: string[] = []
  p.push(m4Brect(40, 30, 380, 34, m4Bpal.panel, m4Bpal.green, 1.8))
  p.push(m4Bline(268, 30, 268, 64, m4Bpal.orange, 2.4))
  p.push(m4Btxt(154, 52, '24 keV', 12, m4Bpal.orange, 'middle', '700'))
  p.push(m4Btxt(324, 52, '16 keV', 12, m4Bpal.amber, 'middle', '700'))
  p.push(m4Btxt(230, 20, "the electron's 40 keV", 11.5, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Bphoton(90, 92, 170, m4Bpal.orange, 2.2, 5))
  p.push(m4Btxt(130, 120, 'λ = 51.66 pm', 11.5, m4Bpal.orange, 'middle', '700'))
  p.push(m4Bphoton(300, 92, 380, m4Bpal.amber, 2.2, 5))
  p.push(m4Btxt(340, 120, 'λ = 77.49 pm', 11.5, m4Bpal.amber, 'middle', '700'))
  p.push(m4Btxt(230, 152, '24 + 16 = 40 keV — the ledger balances', 11.5, m4Bpal.greenInk, 'middle', '700'))
  return m4Bsvg(460, 170, 'The cascade audit: the 40 kiloelectronvolt bar splits into 24 and 16, each piece carrying its own wavelength', p)
}

/* solution figure — the cutoff gate for the Mo K-alpha photon */
const m4BSolCutoff = (): string => {
  const X = (lam: number) => 50 + ((lam - 68) * 360) / 6
  const p: string[] = []
  // forbidden zone left of the wall
  p.push(m4Brect(X(68), 70, X(70.85) - X(68), 26, m4Bpal.panel2, '', 0, 3))
  p.push(m4Btxt(X(69.4), 88, 'forbidden: λ < λₘᵢₙ', 11, m4Bpal.red, 'middle', '700'))
  // the axis
  p.push(m4Barrow(X(68), 96, X(74.3), 96, m4Bpal.green, 2))
  for (const lam of [68, 69, 70, 71, 72, 73, 74]) {
    p.push(m4Bline(X(lam), 92, X(lam), 100, m4Bpal.teal, 1.4))
    p.push(m4Btxt(X(lam), 116, `${lam}`, 10.5, m4Bpal.teal, 'middle'))
  }
  p.push(m4Btxt(X(71.2), 138, 'wavelength (pm)', 11.5, m4Bpal.greenInk, 'middle', '700'))
  // the wall at 70.85 and the photon at 70.93 — 4.8 px apart, honestly scaled
  p.push(m4Bline(X(70.85), 60, X(70.85), 96, m4Bpal.red, 2.4))
  p.push(m4Bdot(X(70.93), 83, m4Bpal.orange, 5))
  p.push(m4Btxt(X(70.85), 50, 'λₘᵢₙ at 17.5 kV = 70.85 pm', 11, m4Bpal.red, 'middle', '700'))
  p.push(m4Btxt(X(70.93), 68, 'Mo Kα: 70.93 pm', 11, m4Bpal.orange, 'middle', '700'))
  p.push(m4Btxt(X(72.6), 88, 'allowed', 11, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Btxt(X(71.2), 160, 'the gate opens when the wall moves LEFT of the photon', 11.5, m4Bpal.tealInk, 'middle', '700'))
  return m4Bsvg(460, 175, 'The cutoff gate: at 17.5 kilovolts the minimum wavelength is 70.85 picometres, just short of the 70.93 picometre molybdenum K-alpha photon, which is therefore admitted', p)
}

/* solution figure — the two faces of one wall */
const m4BSolFaces = (): string => {
  const p: string[] = []
  // left panel: the frequency wall rises linearly with V
  p.push(m4Btxt(120, 24, 'THE FREQUENCY FACE', 11.5, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Barrow(30, 120, 210, 120, m4Bpal.green, 1.8))
  p.push(m4Barrow(30, 120, 30, 40, m4Bpal.green, 1.8))
  p.push(m4Bline(30, 120, 196, 46, m4Bpal.orange, 2.4))
  p.push(m4Btxt(118, 136, 'V (kV)', 11, m4Bpal.teal, 'middle'))
  p.push(m4Btxt(22, 40, 'f_max', 11, m4Bpal.orange, 'end', '700'))
  p.push(m4Btxt(120, 158, 'f_max = eV/h — rises linearly with V', 11, m4Bpal.amber, 'middle', '700'))
  // right panel: the wavelength floor falls as 1/V
  p.push(m4Btxt(400, 24, 'THE WAVELENGTH FACE', 11.5, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Barrow(310, 120, 490, 120, m4Bpal.green, 1.8))
  p.push(m4Barrow(310, 120, 310, 40, m4Bpal.green, 1.8))
  const pts: string[] = []
  for (let V = 2; V <= 100; V += 4) pts.push(`${m4Br(310 + V * 1.8)},${m4Br(120 - (1400 / (V + 12)) * 0.55)}`)
  p.push(m4Bpoly(pts, m4Bpal.red, 2.4))
  p.push(m4Btxt(400, 136, 'V (kV)', 11, m4Bpal.teal, 'middle'))
  p.push(m4Btxt(302, 40, 'λₘᵢₙ', 11, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(400, 158, 'λₘᵢₙ = hc/eV — falls as 1/V', 11, m4Bpal.amber, 'middle', '700'))
  // the identity footer
  p.push(m4Brect(150, 176, 220, 26, m4Bpal.panel2, m4Bpal.sep, 1.4, 5))
  p.push(m4Btxt(260, 194, 'one wall: f_max·λₘᵢₙ = c', 11.5, m4Bpal.greenInk, 'middle', '700'))
  return m4Bsvg(520, 210, 'The two faces of the cutoff: the frequency wall rises linearly with voltage, the wavelength floor falls as one over voltage, and their product is c', p)
}

/* solution figure — the Duane-Hunt line with the measured pair ringed */
const m4BSolHline = (): string => {
  const X = (V: number) => 50 + (V * 360) / 160
  const Y = (u: number) => 160 - (u * 120) / 0.14
  const p: string[] = []
  p.push(m4Barrow(X(0), Y(0), X(165), Y(0), m4Bpal.green, 1.8))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(0.145), m4Bpal.green, 1.8))
  p.push(m4Bline(X(0), Y(0), X(160), Y(160 / 1239.842), m4Bpal.orange, 2.2))
  p.push(m4Btxt(X(80), Y(0) + 22, 'V (kV)', 11, m4Bpal.teal, 'middle'))
  p.push(m4Btxt(X(0) - 4, Y(0.143), '1/λₘᵢₙ', 11, m4Bpal.teal, 'end', '700'))
  // the 50 kV reference pair and the ringed 60 kV measured pair
  p.push(m4Bdot(X(50), Y(1 / 24.80), m4Bpal.teal, 4))
  p.push(m4Btxt(X(50) - 12, Y(1 / 24.80) + 18, '50 kV pair', 10.5, m4Bpal.teal, 'end'))
  p.push(m4Bcircle(X(60), Y(1 / 20.66), 9, m4Bpal.red, 2.2))
  p.push(m4Bdot(X(60), Y(1 / 20.66), m4Bpal.red, 4))
  p.push(m4Btxt(X(60) + 14, Y(0) - 20, 'the measured pair:', 11, m4Bpal.red, 'start', '700'))
  p.push(m4Btxt(X(60) + 14, Y(0) - 6, '60.0 kV, 20.66 pm', 11, m4Bpal.red, 'start', '700'))
  p.push(m4Btxt(X(4), 60, 'the slope of this line', 11, m4Bpal.amber, 'start', '700'))
  p.push(m4Btxt(X(4), 74, 'IS e/(hc) — one line,', 11, m4Bpal.amber, 'start'))
  p.push(m4Btxt(X(4), 88, 'one Planck constant', 11, m4Bpal.amber, 'start'))
  return m4Bsvg(460, 200, 'The Duane-Hunt line: one over the measured minimum wavelength against tube voltage, with the 60 kilovolt 20.66 picometre pair ringed on the line whose slope gives h', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4B: Lesson = {
  id: 'mod-the-continuous-limit',
  number: '4.2',
  title: 'The Continuous Limit',
  concepts: [
    'the bremsstrahlung continuum',
    'the Duane-Hunt law',
    'the short-wavelength limit λₘᵢₙ = hc/eV',
    'the frequency cliff f_max = eV/h',
    'the cutoff cliff at E = eV',
    'the photon-split ledger',
    'the h-measurement craft',
    'the soft end and filtration',
  ],
  objectives: [
    'explain why one stopped electron can emit photons of any energy up to eV — and why many electrons make the continuum',
    'derive the Duane-Hunt limit λₘᵢₙ = hc/eV from energy conservation and evaluate it at any tube voltage',
    'convert between the two faces of the limit — λₘᵢₙ = hc/eV and f_max = eV/h — using f_max·λₘᵢₙ = c',
    'read the register: λₘᵢₙ at 25, 30, 40, 50, 60, 87, 100 and 150 kV, and the doubling law (double V, halve λₘᵢₙ)',
    "run the photon-split ledger: from a split of one electron's energy to the wavelength of each piece",
    'recover h from a measured (V, λₘᵢₙ) pair and state the honest deviation from the CODATA value',
  ],
  prerequisites: ['mod-production-register', 'mod-einsteins-equation'],
  sources: ['codata-2018', 'duane-hunt-law', 'openstax-up3-compton'],
  blocks: [
    { kind: 'para', text: "Lesson 4.1 left us inside a working tube and read a full spectrum off a molybdenum target: a smooth hill with sharp spikes standing on it. The spikes are the characteristic lines — that story is lesson 4.3's. This lesson owns the smooth hill, the bremsstrahlung continuum, and it owns the one feature of that hill no classical argument can produce: a cliff. Turn the tube voltage up and the whole hill hardens toward a floor no photon ever crosses; turn it down and the floor retreats to softer wavelengths. A continuous spectrum with a perfectly sharp edge is a quantum signature twice over — continuous because photons arrive in all sizes, edged because no photon can carry more than one electron's whole budget. The edge has a name (the Duane-Hunt limit), a formula (λₘᵢₙ = hc/eV), and — the real prize — it is Planck's constant made visible in a laboratory basement." },

    { kind: 'heading', text: 'Why the Continuum Exists' },
    { kind: 'para', text: "Begin with one electron. It arrives at the anode carrying kinetic energy eV — at 50 kV that is exactly 50 keV, since one electron accelerated through one volt gains one electron-volt. (Ch.2's photoelectric engine runs in reverse here: there, light paid electrons out of metal; here, voltage pays electrons into a beam.) Inside the metal the electron meets the strong electric fields of nuclei and other electrons, scatters off them, changes direction, and sheds energy into the electromagnetic field — in quanta. Each shed quantum is an X-ray photon. Nothing in the rules fixes how much the electron must give up per encounter: it may lose all 50 keV in a single hard stop, or 24 keV here and 16 keV there, or a long scrape of tiny payouts. Any fraction of the budget is a legal photon." },
    { kind: 'para', text: "Now multiply. One milliampere of tube current means 6.2415×10¹⁵ electrons striking the target every second; a 100 mA medical tube runs a hundred times that. Every one of those electrons writes its own private photon ledger — its own split of its own eV — and the beam's spectrum is the sum of trillions of such ledgers written per second. One electron alone would emit a handful of discrete photons at whatever fractions it happened to pay out. A torrent of electrons, each stopping through a different random sequence of scatterings, fills in every fraction of the budget: the result is the continuum, smooth because it is a census, not a melody." },
    { kind: 'callout', tone: 'insight', title: 'One budget, one ceiling', text: "Energy conservation does not care how clever the cascade is: the sum of every photon's energy from one electron is exactly the kinetic energy that electron arrived with, eV. So the strongest photon the whole tube can ever deliver is one electron's entire budget cashed in a single step — a photon of energy eV. That single sentence contains the entire content of this lesson; everything else is arithmetic." },
    { kind: 'para', text: "For example, follow one 40 keV electron through three legal stopping histories and watch the wavelengths each payout buys (λ = hc/E, with E the photon energy in keV):" },
    { kind: 'list', marker: 'roman', items: [
      "all 40 keV in one stop — one photon at the cliff, λ = 31.00 pm;",
      "a 24 keV payout (λ = 51.66 pm) leaving a 16 keV remainder whose own floor photon sits at λ = 77.49 pm — the split audited in the cascade figure below;",
      "a 30 keV payout (λ = 41.33 pm) then a 10 keV tail (λ = 123.98 pm) — the same total energy, a harder first ledger.",
    ] },
    { kind: 'para', text: "Classical electrodynamics — the physics of ch.1's first failure — knew how an accelerating charge radiates, and it predicted a continuum, but a continuum with no edge: an electron decelerating in a target should sweep smoothly through every frequency, with nothing special anywhere. The edge is pure quantum bookkeeping. It exists because energy is delivered in electrons of fixed budget eV and carried away in photons of quantized energy hν; the sharpest photon is the full-budget cash-out. Duane and Hunt mapped this edge experimentally in 1915 and found it behaved exactly as the bookkeeping demands — the limit moved with the tube voltage and with nothing else. That experiment is one of the cleanest early proofs that ch.2's photon picture governs X-rays as strictly as visible light." },
    { kind: 'para', text: "The cliff-shape figure below assembles the whole story on one axis. The 50 kV beam's intensity rises smoothly from the soft end, humps in the mid-spectrum where most photons land, and then — at photon energy E = eV = 50 keV — drops vertically to nothing: the cutoff cliff, beyond which sits exactly nothing, at any target, at any dose. Read on the frequency axis, the cliff stands at f_max = eV/h = 1.20899×10¹⁹ Hz; read on the wavelength axis, the same wall is λₘᵢₙ = 24.80 pm. One wall, two coordinates — and the rest of this lesson is learning to operate it." },
    { kind: 'figure', caption: "The continuum shape on the photon-energy axis for a 50 kV beam: a smooth rise, a mid-spectrum hump, and the vertical cutoff cliff at E = eV = 50 keV (f_max = 1.20899×10¹⁹ Hz; λₘᵢₙ = 24.80 pm). The soft side carries no wall — filtration decides where the observed tail ends.", svg: m4BFigCliff() },
    { kind: 'terms', items: [
      { term: 'bremsstrahlung', def: "German for braking radiation: the X-rays emitted when a fast electron decelerates in the electric fields inside a target. The bremsstrahlung mechanism produces the continuous spectrum, and it is the only emitter whose reach is set by the tube voltage alone." },
      { term: 'the continuous spectrum (the continuum)', def: "The smooth part of the X-ray spectrum: photons at every energy from nearly zero up to the cutoff eV, present because trillions of electrons each pay out their own random fractions." },
      { term: 'the short-wavelength limit (Duane-Hunt limit)', def: "The minimum wavelength the continuum can contain, λₘᵢₙ = hc/eV — the wavelength of the photon that carries one electron's full energy. Named for Duane and Hunt, who measured the edge in 1915." },
      { term: 'the cutoff cliff', def: "The abrupt end of the spectrum at photon energy E = eV — equivalently at frequency f_max = eV/h or wavelength λₘᵢₙ = hc/eV. Nothing exists beyond it, at any voltage, for any target." },
      { term: 'the photon-split ledger', def: "The energy audit of one electron's stop: each payout becomes a photon of wavelength λ = hc/E, the pieces sum to eV, and every partial remainder carries its own smaller ceiling." },
      { term: 'the soft end', def: "The long-wavelength side of the continuum, where no voltage limit exists; the observed edge there is set by absorption in the anode, the window and any filtration — not by the emission physics." },
    ] },

    { kind: 'heading', text: 'The Sharpest Possible Photon' },
    { kind: 'para', text: "Consider the extreme event on purpose. One electron of energy eV meets the target and stops — and suppose, against the odds, that it delivers everything in one act: one photon takes the whole budget. The photon's energy is then eV, the largest the tube can ever produce, and through ch.2's Planck relation it has a definite frequency and wavelength. Every other stopping history — any split, any scrape — produces photons of smaller energy and longer wavelength. So the full-budget photon is not merely the strongest photon available; it is the boundary marker of the entire spectrum. One line of algebra makes the boundary exact." },
    { kind: 'derivation', title: 'The Duane-Hunt limit from energy conservation', statement: "An electron of charge $e$ accelerated through voltage $V$ arrives with kinetic energy $eV$ and stops in the target. Find the minimum wavelength the emitted continuum can contain.", steps: [
      { label: 'The incoming budget', formula: 'E_{\\text{in}} = eV', explanation: "One electron through one volt gains one electron-volt of kinetic energy — the tube voltage is the energy budget in eV units, read directly off the dial." },
      { label: 'The photon it can buy', formula: 'E_{\\gamma} = h\\nu = \\frac{hc}{\\lambda}', explanation: "A photon of frequency ν and wavelength λ carries Planck's constant times its frequency — ch.2's energy currency, now spent by electrons instead of paying them." },
      { label: 'The conservation wall', formula: '\\frac{hc}{\\lambda} \\le eV', explanation: "The emitted photon cannot carry more energy than the electron arrived with. Equality is the extreme single-step stop; every strict inequality is a softer photon." },
      { label: 'Invert for the floor', formula: '\\lambda \\ge \\lambda_{\\min} = \\frac{hc}{eV}', explanation: "Turning the energy wall inside out makes it a wavelength floor: a shorter wavelength would demand more energy than any electron owns." },
      { label: 'The practical picometre form', formula: '\\lambda_{\\min}(\\text{pm}) = \\frac{1239.842}{V(\\text{kV})}', explanation: "Insert hc = 1239.842 eV·nm (CODATA-2018) and divide by the voltage in kilovolts — one division gives the floor to four significant figures." },
    ], result: "λₘᵢₙ = hc/eV — the Duane-Hunt limit. A floor set by the voltage alone; with hc = 1239.842 eV·nm the working form is λₘᵢₙ(pm) = 1239.842/V(kV)." },
    { kind: 'equation', latex: '\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{1239.842\\ \\text{eV}\\cdot\\text{nm}}{V}, \\tag{1}', note: "where V is the tube voltage; taking V in kilovolts makes λₘᵢₙ come out in picometres directly. The same wall in frequency units is f_max = eV/h — equation (2) below." },
    { kind: 'para', text: "Read the formula's silences as carefully as its content. No target material appears in it: tungsten, molybdenum, copper or any other anode share one λₘᵢₙ at the same voltage, because the limit is pure energy bookkeeping and the target only supplies the braking fields. No filament current appears either: current sets how many electrons stop per second — the intensity — not how hard any single photon can be. Only V enters, and it enters as one over V: double the voltage and the floor halves. The register of the next section is just this one division, performed seven times." },
    { kind: 'callout', tone: 'definition', title: 'Short-wavelength limit — the formal statement', text: "A tube running at voltage V is said to produce a continuous spectrum bounded below by the short-wavelength limit λₘᵢₙ if no emitted photon has a wavelength smaller than λₘᵢₙ = hc/eV. Thus, λₘᵢₙ = hc/eV ⟺ E_max = eV: the wavelength floor and the energy ceiling are the same statement written in the two currencies of light." },
    { kind: 'para', text: "The hyperbola figure below plots the law across the working range of tube voltages, with the register points marked. At 25 kV the floor sits at 49.59 pm; at 30 kV it drops to 41.33 pm; at 40 kV, 31.00 pm; at 50 kV, 24.80 pm; at 60 kV, 20.66 pm; at 100 kV, 12.40 pm; and a 150 kV therapy-scale tube pushes its floor to 8.27 pm. Watch the two halving pairs the curve makes visible: from 25 to 50 kV the floor halves (49.59 → 24.80 pm), and from 50 to 100 kV it halves again (24.80 → 12.40 pm). The curve also shows why the soft end is crowded: near the origin the hyperbola climbs steeply — small voltages confine the whole spectrum to long wavelengths — while at high voltage the curve flattens and each extra kilovolt buys less hardening than the one before." },
    { kind: 'figure', caption: "The Duane-Hunt hyperbola: the wavelength floor λₘᵢₙ = 1239.842/V(kV) pm falls as 1/V. The marked points are the register read in the table below; the two halving pairs (25 → 50 and 50 → 100 kV) ride the same curve.", svg: m4BFigHyperbola() },

    { kind: 'heading', text: 'The Duane-Hunt Register' },
    { kind: 'para', text: "A register is a table you can operate without re-deriving. The engine behind every row is the same single division, λₘᵢₙ(pm) = 1239.842/V(kV), so the register rewards two habits: sanity-check any quoted λₘᵢₙ by one division, and use the halving pairs as a built-in lie detector — any table in which doubling the voltage fails to halve the floor is misprinted somewhere. The frequency column is the second face of the same wall, f_max = eV/h, worth glancing at now because the next section reads it in full." },
    { kind: 'table', caption: "The Duane-Hunt register: λₘᵢₙ = 1239.842/V(kV) pm and f_max = eV/h, computed from CODATA-2018 constants and rounded to four significant figures (five where the fifth is meaningful)", head: ['tube voltage V (kV)', 'λₘᵢₙ (pm)', 'f_max (Hz)', 'the halving companion'], rows: [
      ['25', '49.59', '6.04497×10¹⁸', '50 kV halves it: 24.80 pm'],
      ['30', '41.33', '7.25397×10¹⁸', '60 kV halves it: 20.66 pm'],
      ['40', '31.00', '9.67196×10¹⁸', '—'],
      ['50', '24.80', '1.20899×10¹⁹', '100 kV halves it: 12.40 pm'],
      ['60', '20.66', '1.45079×10¹⁹', '—'],
      ['87', '14.25', '2.10365×10¹⁹', 'the radiography workhorse of lesson 4.5'],
      ['100', '12.40', '2.41799×10¹⁹', '—'],
      ['150', '8.27', '3.62698×10¹⁹', 'therapy scale'],
    ] },
    { kind: 'para', text: "Two rows deserve a second look. The 87 kV row is the radiography workhorse — lesson 4.5 builds a whole tube around it — and its floor at 14.25 pm means the hardest photon in that beam carries 87 keV: by the conservation argument, the cutoff photon's energy in keV always equals the voltage in kV, an identity worth memorizing in both directions. And the register runs the admission test of lesson 4.1's Mo Kα spike backwards: the 17.48 keV molybdenum photon (λ = 70.93 pm) first appears the moment λₘᵢₙ drops below 70.93 pm, which by one division happens at V = 17.48 kV. A characteristic line is admitted exactly when the continuum's wall passes its energy — no spike can exist below its own threshold voltage." },
    { kind: 'callout', tone: 'warn', title: 'The floor is not the peak', text: "λₘᵢₙ is a boundary, not a brightness. The cliff photon — the one at λₘᵢₙ — is the rarest photon in the beam, because full-budget single-step stops are the least likely stopping history. The continuum is densest mid-spectrum; a spectrum misread as brightest at the cutoff will mispredict every detector reading. Intensity is lesson 4.1's ledger (I ∝ Z·i·V²); this lesson's law only bounds the spectrum's reach." },
    { kind: 'example', title: "Read the register twice: λₘᵢₙ at 30 kV, then verify the halving law at 60 kV", steps: [
      "Sol. Split the direct read from the halving check.",
      "Take the direct division: λₘᵢₙ = 1239.842/30 = 41.328 pm → 41.33 pm at four significant figures.",
      "Now, the companion voltage: 60 kV gives λₘᵢₙ = 1239.842/60 = 20.664 pm → 20.66 pm.",
      "Check the halving law: 41.328/2 = 20.664 — doubling the voltage has halved the floor to the last digit, exactly the 1/V law.",
      "Hence λₘᵢₙ(30 kV) = 41.33 pm and λₘᵢₙ(60 kV) = 20.66 pm, with 20.66 = 41.33/2 confirming the register against itself.",
    ], answer: "λₘᵢₙ = 41.33 pm at 30 kV and 20.66 pm at 60 kV — the doubling law exact to rounding" },

    { kind: 'heading', text: 'The Frequency Face' },
    { kind: 'para', text: "Divide the energy wall E ≤ eV by Planck's constant and the same physics appears in frequency units: f_max = eV/h. This is the face that energy-sensitive detectors read, and it has a property the wavelength face hides: it is linear in V. Double the voltage and the cliff frequency doubles — no hyperbola, no curvature, just a straight law of slope e/h. At 50 kV the cliff stands at f_max = 1.20899×10¹⁹ Hz; at 100 kV it stands at 2.41799×10¹⁹ Hz, exactly twice. Frequency is the natural currency for absorption edges and detector thresholds, which respond to photon energy; wavelength is the natural currency for crystals, which respond to path differences. Same wall, two currencies, and the exchange rate between them is c." },
    { kind: 'equation', latex: 'f_{\\max} = \\frac{eV}{h}, \\qquad f_{\\max} \\cdot \\lambda_{\\min} = c, \\tag{2}', note: "the frequency cliff and the wavelength floor are one wall: multiply them and the tube cancels — f_max·λₘᵢₙ = (eV/h)(hc/eV) = c. At 50 kV the register values 1.20899×10¹⁹ Hz and 24.80 pm multiply back to c within their own rounding." },
    { kind: 'para', text: "The product identity f_max·λₘᵢₙ = c deserves a slow read, because it is easy to mistake for a coincidence of this particular law. It is not: it is the statement that the two faces describe the same photon. The cliff photon — the full-budget cash-out — has frequency f_max and wavelength λₘᵢₙ simultaneously, and any photon's frequency and wavelength are locked together by c. What the identity really says is that voltage arithmetic done in energy units and voltage arithmetic done in wavelength units must agree, and the agreement is exact because both faces came from the same conservation wall. When an exercise hands you one face, the other is one division or one multiplication away — no physics left to do." },
    { kind: 'para', text: "Plot the wall as 1/λₘᵢₙ against V — the inverse-line figure below — and the hyperbola straightens into a ray through the origin. Every register point lands on the same straight line: 25 kV sits at 0.0202 per pm, 150 kV at 0.1210 per pm, and the halving pairs become doubling pairs (50 kV at 0.0403 per pm, 100 kV at 0.0806 per pm — exactly double). The slope of this line is e/(hc): one volt of acceleration buys the same increment of inverse wavelength always, which is the linear law in its cleanest form. This is also the plot the h-measurement craft uses, because a straight line with a known slope is the most honest measuring instrument physics has." },
    { kind: 'figure', caption: "The inverse straight line: 1/λₘᵢₙ = eV/(hc) against tube voltage — through the origin, slope e/(hc), every register point on the line, and the 50 → 100 kV doubling shown as the bracket.", svg: m4BFigInverseline() },
    { kind: 'callout', tone: 'insight', title: 'Why straighten a curve?', text: "A hyperbola hides its constants in curvature; a line through the origin prints them in its slope. Duane and Hunt's 1915 plot was this straight line, and its measured slope handed over e/(hc) — hence h — with no X-ray wavelength standards to trust beyond the diffracting crystal itself. Whenever a law of the form one-over-something appears, ask what plotting the reciprocal buys. Here it buys linearity, one shared slope for every target, and the cleanest h-measurement of the pre-electronics era." },

    { kind: 'heading', text: 'Measuring h from the Cliff' },
    { kind: 'para', text: "Turn the register into a measuring instrument. The wavelength floor λₘᵢₙ = hc/eV contains exactly one unverified constant — h. Everything else is metrology within reach of a good laboratory: the tube voltage V is read off a calibrated divider, and λₘᵢₙ is the extrapolated edge of the continuum as sorted by a crystal spectrometer (the Bragg geometry of lesson 4.5 does the sorting). Rearranged, the law is a Planck-constant meter: h = eV·λₘᵢₙ/c. Duane and Hunt published this route in 1915 — a direct measurement of h from the X-ray cliff, independent of the photoelectric route ch.2 took through Einstein's equation, and it agreed." },
    { kind: 'para', text: "The craft lies in reading the edge honestly. The cliff is not a vertical wall in the recorded spectrum — detection efficiency, target self-absorption and filtration all tilt it — so the experimentalist extrapolates the steep high-frequency side back to zero intensity and takes that intercept as λₘᵢₙ. Three numbers then enter: the electron charge e, fixed by definition at 1.602176634×10⁻¹⁹ C since the 2019 SI revision; the voltage; and the wavelength. Multiply eV to get the electron's budget in joules, divide the wavelength by c to get the photon's period, and the product is Planck's constant itself. The Illustration below runs one full measurement." },
    { kind: 'example', title: "Recover h from one Duane-Hunt measurement: a 50.0 kV tube whose extrapolated edge reads 24.80 pm", steps: [
      "Sol. Split the budget, the period, and the product.",
      "Take the electron's budget: eV = 1.602176634×10⁻¹⁹ × 5.0000×10⁴ = 8.0109×10⁻¹⁵ J.",
      "Now, the photon's period at the edge: λₘᵢₙ/c = 2.480×10⁻¹¹/2.99792×10⁸ = 8.2724×10⁻²⁰ s.",
      "Now, multiply — h = eV·λₘᵢₙ/c = 8.0109×10⁻¹⁵ × 8.2724×10⁻²⁰ = 6.6269×10⁻³⁴ J·s.",
      "Check against CODATA-2018: h = 6.62607×10⁻³⁴ J·s, so this measurement reads high by 1.27×10⁻⁴ in relative terms — about 0.013%, honest for an edge read to four figures.",
      "Hence the cliff measured h = 6.6269×10⁻³⁴ J·s — Planck's constant pulled straight out of a tube voltage and a wavelength.",
    ], answer: "h = 6.6269×10⁻³⁴ J·s (deviation 1.27×10⁻⁴ above the CODATA-2018 value 6.62607×10⁻³⁴)" },
    { kind: 'para', text: "The deviation is this lesson's honesty note. Reading the edge as 24.80 pm — four significant figures — already rounds the input by up to half a unit in the last place, and that rounding lands almost one-to-one in h. Run the same craft on a second pair and watch the spread: a tube at 60.0 kV with its edge read at 20.66 pm returns h = 6.6248×10⁻³⁴ J·s, now 1.95×10⁻⁴ below CODATA. Two honest measurements, one 0.013% high and one 0.020% low, bracket the true value — which is exactly what a four-figure edge can promise. Every λₘᵢₙ in this chapter's register carries the same rounding contract." },

    { kind: 'heading', text: 'The Split Ledger' },
    { kind: 'para', text: "The continuum is not built from cliff photons; it is built from splits. When an electron pays out in installments, each installment becomes its own photon, and each installment's wavelength comes from the same hc/E division — smaller energy, longer wavelength, with no emission-side floor except zero energy itself. The cascade figure below audits one electron's two-step stop: a 40 keV electron pays 24 keV into one photon (λ = 51.66 pm) and carries a 16 keV remainder, whose own single-step floor sits at λ = 77.49 pm. Read the figure's bookkeeping bar carefully: the energies sum (24 + 16 = 40 keV), but the wavelengths do not — 51.66 + 77.49 is a meaningless sum. The ledger balances in energy, never in wavelength." },
    { kind: 'para', text: "The remainder's floor deserves its name. The 16 keV that survives the first payout is still a legal X-ray budget, and the hardest photon it can ever produce is 16 keV — wavelength 77.49 pm, computed by the same 1239.842/16 division. If the remainder splits again — say 10 keV out (λ = 123.98 pm) and 6 keV carried on — each new generation brings its own smaller ceiling, and the spectrum inherits photons from every generation at once. That is the microscopic origin of the smooth hill: not one electron's story but the sum over trillions of electrons, each writing a different cascade, every fraction of the original eV represented." },
    { kind: 'figure', caption: "The split ledger for one 40 keV electron: the 24 keV first payout emits at λ = 51.66 pm and leaves a 16 keV remainder whose floor photon is λ = 77.49 pm. The bar carries energy conservation; each wavelength reads off λ = 1239.842/E(keV) pm.", svg: m4BFigCascade() },
    { kind: 'para', text: "One discipline keeps every ledger honest: convert energy to wavelength only after the energies are known, and never add wavelengths. The conversion is the same one-division engine — λ(pm) = 1239.842/E(keV) — applied to any piece, and it closes on itself: a 24 keV photon carries λ = 51.66 pm, and dividing 1239.842 by 51.66 returns 24 keV. Every wavelength in this lesson, from the 31.00 pm cliff of a 40 keV budget down to the 199.97 pm of a 6.2 keV soft photon, is one division away from its energy. The exercises below drill exactly this two-way traffic." },
    { kind: 'example', title: "Two-step stop, two wavelengths: a 40 keV electron pays 30 keV, then 10 keV", steps: [
      "Sol. Split the two payouts and convert each.",
      "Take the first payout: E₁ = 30 keV → λ₁ = 1239.842/30 = 41.33 pm.",
      "Now, the remainder and its payout: 40 − 30 = 10 keV → λ₂ = 1239.842/10 = 123.98 pm.",
      "Check the ledger: 30 + 10 = 40 keV — the budgets sum, while the wavelengths 41.33 and 123.98 pm do not (nor should they).",
      "Check the ceiling: each payout's wavelength sits above the parent electron's cliff at λₘᵢₙ = 1239.842/40 = 31.00 pm, as every legal photon must.",
      "Hence the stop emits 41.33 pm and then 123.98 pm — a harder first ledger than the 24-then-16 split, drawn from the same 40 keV electron.",
    ], answer: "λ₁ = 41.33 pm (30 keV) and λ₂ = 123.98 pm (10 keV), both above the parent's 31.00 pm cliff" },

    { kind: 'heading', text: 'The Soft Side' },
    { kind: 'para', text: "Walk to the other end of the spectrum and the wall disappears. The Duane-Hunt argument bounds the spectrum only from above in energy: a photon may carry any fraction of eV, however small — a tenth of the budget, a thousandth, a millionth — so there is no emission-side floor on photon energy and no emission-side ceiling on wavelength. Nothing in the continuum physics forbids a photon of a thousandth of the budget from being created. What stops soft photons from being seen is absorption. Soft X-rays are eaten on their way out — in the anode material itself, in the tube's window, in the air, and in any filtration deliberately placed in the beam. The observed soft edge is therefore material science: a property of what the photons travelled through, not of how they were made." },
    { kind: 'para', text: "The beam that survives filtration still carries the middle of the continuum comfortably. Two soft register photons are worth naming: 12.4 keV rides at λ = 99.99 pm — almost exactly one hundred picometres — and 6.2 keV rides at λ = 199.97 pm, twice the wavelength, half the energy, the halving law running toward the soft end. Lesson 4.5 owns the full filtration ledger and the dose arithmetic; here, carry away the structural point: the continuum's soft end is shaped, not generated. Emission offers every fraction; absorption decides which fractions survive." },
    { kind: 'callout', tone: 'warn', title: 'The continuum does not start at λₘᵢₙ', text: "A persistent misreading treats λₘᵢₙ as the spectrum's centre of gravity, as if emission began at the floor. It is the opposite: λₘᵢₙ is the hardest edge and its photon is the rarest, and the spectrum's mass sits at longer wavelengths, well below the cliff in energy. If a diagram shows the continuum peaking at λₘᵢₙ, the diagram is wrong; if a solution places the maximum there, the solution is wrong." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: "The four moves examiners drill from this lesson: (1) one-division λₘᵢₙ reads via λₘᵢₙ(pm) = 1239.842/V(kV); (2) the doubling law — double V, halve λₘᵢₙ; (3) the frequency conversion — f_max = eV/h, so 50 kV gives 1.20899×10¹⁹ Hz, with f_max·λₘᵢₙ = c as the built-in check; (4) the split ledger — convert each payout by λ(pm) = 1239.842/E(keV) and sum energies, never wavelengths. Every exercise below is exam-style; the h-recovery chain h = eV·λₘᵢₙ/c is the standard L4 finisher." },
    { kind: 'formula', name: 'The Duane-Hunt limit (wavelength face)', latex: '\\lambda_{\\min} = \\frac{hc}{eV}', note: "the continuum's floor; with hc = 1239.842 eV·nm, λₘᵢₙ(pm) = 1239.842/V(kV) — 50 kV → 24.80 pm, 100 kV → 12.40 pm" },
    { kind: 'formula', name: 'The Duane-Hunt limit (frequency face)', latex: 'f_{\\max} = \\frac{eV}{h}', note: "the cliff frequency, linear in V: 50 kV → 1.20899×10¹⁹ Hz, 150 kV → 3.62698×10¹⁹ Hz; always check with f_max·λₘᵢₙ = c" },
    { kind: 'formula', name: 'The split-ledger conversion', latex: '\\lambda = \\frac{hc}{E} \\;\\Rightarrow\\; \\lambda(\\text{pm}) = \\frac{1239.842}{E(\\text{keV})}', note: "any photon piece: 24 keV → 51.66 pm, 16 keV → 77.49 pm, 15 keV → 82.66 pm; energies sum, wavelengths never" },
    { kind: 'para', text: "From the above discussion, it follows that the continuous limit is a single idea worn twice: energy conservation written into a spectrum. One electron's budget eV is the ceiling in energy (the cliff at E = eV), the floor in wavelength (λₘᵢₙ = hc/eV) and the wall in frequency (f_max = eV/h) — one wall, three currencies, all pinned by the same inequality. Everything else in this lesson — the register, the halving law, the inverse straight line, the split ledger, the h-measurement craft — is that wall being read, plotted, straightened or audited. The next lesson leaves the wall and climbs the spikes: the characteristic lines, where the target's own electrons fall between shells." },

    { kind: 'quiz', title: 'Self-check — the wall in three currencies', items: [
      {
        q: 'A single 40 keV electron stops inside a tungsten target. Which statement about the photons this ONE electron can emit is exactly right?',
        options: [
          'It must emit exactly one photon carrying all 40 keV — energy conservation permits no other outcome',
          'It can emit only photons of exactly 40, 20 or 10 keV, since photon energies come in fixed kiloelectronvolt units',
          'It can emit photons of any energy whatever — including energies above 40 keV if the target assists',
          'It can emit any number of photons whose wavelengths add up to 40 keV worth of wavelength',
          'It can emit any number of photons whose energies sum to at most 40 keV, and no single photon can exceed 40 keV',
        ],
        answer: 4,
        explain: 'The conservation wall acts on energy, both per photon and in total: each payout becomes a photon of some energy between zero and 40 keV, the pieces sum to 40 keV, and 40 keV itself is the hardest possible single photon — the cliff. Option 1 invents a keV quantisation of payouts (any fraction is legal — that is the continuum\'s whole origin); option 0 invents a one-photon requirement (splits are perfectly legal); option 2 breaks the ceiling (the target cannot lend energy the electron never carried in); option 3 commits the classic ledger crime — energies sum, wavelengths never do.',
      },
      {
        q: 'Two tubes run side by side at the same voltage: one with a tungsten anode, one with a molybdenum anode. Their continuous spectra have',
        options: [
          'the same λₘᵢₙ — the Duane-Hunt limit depends on V alone, not on the target',
          'different λₘᵢₙ values, smaller for the heavier tungsten target',
          'the same λₘᵢₙ only if their filament currents are also equal',
          'no λₘᵢₙ at all, since a continuum is smooth by definition',
          'the same λₘᵢₙ only if both anodes run at the same temperature',
        ],
        answer: 0,
        explain: 'λₘᵢₙ = hc/eV falls straight out of the conservation wall, and the target appears nowhere in it — the anode supplies braking fields, efficiency and the characteristic spikes, not the ceiling. The two spectra differ everywhere except at the cliff: the spikes sit at different energies and the intensities differ (I ∝ Z·i·V²). Filament current sets how many photons per second, not how hard any one photon can be; temperature belongs to the heat ledger; and smoothness never erased the edge — that edge is precisely what Duane and Hunt measured in 1915.',
      },
      {
        q: 'At 50 kV the register gives λₘᵢₙ = 24.80 pm. The frequency of the hardest photon in this beam is',
        options: [
          'c × λₘᵢₙ ≈ 7.44×10⁻³ in mixed units — multiplying instead of dividing does not even produce a frequency',
          'c/λₘᵢₙ misread as 24.80 nanometres instead of picometres, giving 1.21×10¹⁶ Hz',
          'eV/h with V taken as 50 instead of 50 000 volts, giving 1.21×10¹⁶ Hz',
          'c/λₘᵢₙ = (2.99792×10⁸ m/s)/(2.480×10⁻¹¹ m) = 1.20899×10¹⁹ Hz — the same value eV/h returns',
          'undefined, since a continuous spectrum carries no single characteristic frequency',
        ],
        answer: 3,
        explain: 'The cliff is a real photon with a real frequency: divide c by the wavelength in metres (24.80 pm = 2.480×10⁻¹¹ m) to get 1.20899×10¹⁹ Hz, and the independent route eV/h = (1.602176634×10⁻¹⁹ × 5.0000×10⁴)/(6.62607015×10⁻³⁴) lands on the same number — the identity f_max·λₘᵢₙ = c at work. Option 2 is the kilovolt trap (eV needs volts); option 1 is the picometre trap (both traps coincidentally print 1.21×10¹⁶ — two wrong units, one wrong answer); option 0 multiplies where it should divide; option 4 confuses smoothness with structurelessness — the wall IS the structure.',
      },
      {
        q: 'An electron in a tube running at voltage V converts ALL of its kinetic energy into exactly ONE photon. What wavelength does that photon have?',
        options: [
          'a wavelength longer than λₘᵢₙ, since single-step conversion wastes some energy',
          'such an event is impossible — energy conservation forbids converting the whole budget at once',
          'exactly λₘᵢₙ = hc/eV — this one event is the cliff itself',
          'a wavelength that depends on the target\'s atomic number Z',
          'half of λₘᵢₙ, since the electron splits its budget between acceleration and stopping',
        ],
        answer: 2,
        explain: 'Full conversion in one step is the equality case of the conservation wall hc/λ ≤ eV: the photon takes the whole budget eV, so λ = hc/eV — the Duane-Hunt limit itself, which is why the edge photon is called the cliff photon. The event is rare, not forbidden (option 1 confuses improbable with illegal); it cannot land longer than λₘᵢₙ, since a one-photon stop leaving energy unspent has nowhere to put it; Z never enters the limit; and no mechanism halves anything.',
      },
      {
        q: 'The soft (long-wavelength) end of the recorded continuum is shaped by',
        options: [
          'absorption — in the anode, the tube window, the air and any filtration; emission itself sets no long-wavelength limit',
          'the same conservation law as the hard end, giving a second sharp cutoff on the soft side',
          'the K-absorption edge of the target material, which truncates the continuum there',
          'a rule that each electron may split its energy at most twice before quitting',
          'the filament current, since more electrons crowd the soft end harder',
        ],
        answer: 0,
        explain: 'The Duane-Hunt wall bounds photon energy from above only: any fraction of eV, however small, is an emission-legal photon, so emission offers no ceiling on wavelength. What gets recorded is what survives the journey — soft photons are preferentially eaten by anode self-absorption, the window, air paths and deliberate filtration, which is why different filtrations show different soft edges from the same tube (lesson 4.5 runs that ledger). There is no second cutoff (option 1 reverses the inequality\'s one-sided direction); the K-edge (option 2) governs the characteristic spikes\' threshold, not the continuum\'s tail; split counts are unlimited (option 3); and current scales the whole intensity, not one end (option 4).',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the continuous limit', sets: [
      { level: 'L1', questions: [
        {
          q: 'exam-style — Compute the Duane-Hunt wavelength λₘᵢₙ for a tube running at 40 kV, and state the energy of the photon that sits on this cliff.',
          solution: [
            'Sol. Split the division from the energy identity.',
            'Take the register engine: λₘᵢₙ(pm) = 1239.842/V(kV) = 1239.842/40 = 30.996 pm → 31.00 pm at four significant figures.',
            'Now, the cliff photon\'s energy: it carries one electron\'s whole budget, E = eV = 40 keV — the identity E(keV) = V(kV) in the direction students forget.',
            'Check by the reverse division: λ = 1239.842/40 keV = 31.00 pm — the energy face and the wavelength face agree, as f_max·λₘᵢₙ = c demands.',
            'Hence λₘᵢₙ = 31.00 pm and the cliff photon carries 40 keV.',
          ],
          answer: 'λₘᵢₙ = 31.00 pm; cliff photon energy 40 keV',
        },
        {
          q: 'exam-style — A tube doubles its voltage from 50 kV to 100 kV. Compute both Duane-Hunt wavelengths and verify the halving law on the pair.',
          solution: [
            'Sol. Split the two divisions from their ratio.',
            'Take the 50 kV floor: λₘᵢₙ = 1239.842/50 = 24.7968 pm → 24.80 pm.',
            'Now, the 100 kV floor: λₘᵢₙ = 1239.842/100 = 12.3984 pm → 12.40 pm.',
            'Check the ratio: 24.7968/12.3984 = 2.000 exactly — doubling V has halved λₘᵢₙ, the 1/V law with nothing left over.',
            'Hence 24.80 pm → 12.40 pm under doubling: each volt buys the same increment of 1/λₘᵢₙ, the straight-line law at work.',
          ],
          answer: 'λₘᵢₙ = 24.80 pm at 50 kV and 12.40 pm at 100 kV — the halving exact',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute λₘᵢₙ for a 60 kV tube two independent ways: by the one-division engine and by halving the register\'s 30 kV value.',
          solution: [
            'Sol. Split the two routes before running either.',
            'Take route one, the engine: λₘᵢₙ = 1239.842/60 = 20.664 pm → 20.66 pm.',
            'Now, route two, the halving law: the register reads λₘᵢₙ(30 kV) = 41.33 pm, and doubling 30 → 60 kV must halve it: 41.328/2 = 20.664 pm.',
            'Check: the routes agree to the last printed digit — the doubling law is the same 1/V algebra read backwards, so agreement is guaranteed, not lucky.',
            'Hence λₘᵢₙ(60 kV) = 20.66 pm, certified by the engine and by the halving companion at once.',
          ],
          answer: 'λₘᵢₙ = 20.66 pm at 60 kV — one division and one halving agree',
        },
        {
          q: 'Compute the frequency of the hardest photon a 50 kV tube can emit, from the energy face f_max = eV/h, and cross-check the result against the register\'s λₘᵢₙ = 24.80 pm.',
          solution: [
            'Sol. Split the frequency face from the c-product cross-check.',
            'Take the electron\'s budget in joules: eV = 1.602176634×10⁻¹⁹ × 5.0000×10⁴ = 8.0109×10⁻¹⁵ J.',
            'Now, divide by Planck\'s constant: f_max = 8.0109×10⁻¹⁵/6.62607015×10⁻³⁴ = 1.20899×10¹⁹ Hz.',
            'Check the identity: f_max·λₘᵢₙ = 1.20899×10¹⁹ × 24.80×10⁻¹² = 2.998×10⁸ m/s = c within the register\'s rounding — the two faces are one wall.',
            'Hence f_max = 1.20899×10¹⁹ Hz at 50 kV, with the cliff photon at λₘᵢₙ = 24.80 pm.',
          ],
          answer: 'f_max = 1.20899×10¹⁹ Hz (λₘᵢₙ = 24.80 pm; f_max·λₘᵢₙ = c)',
          figures: [{ svg: m4BSolFaces(), caption: 'The two faces for THIS solution: the linear frequency wall and the 1/V wavelength floor, joined by f_max·λₘᵢₙ = c.' }],
        },
        {
          q: 'The frequency face is linear in V. Verify the linearity on the register by computing f_max at 25 kV and at 150 kV, and state the factor between them.',
          solution: [
            'Sol. Split the two cliffs from their ratio.',
            'Take the small cliff: f_max(25 kV) = (25/50) × 1.20899×10¹⁹ = 6.04497×10¹⁸ Hz.',
            'Now, the large cliff: f_max(150 kV) = 3 × 1.20899×10¹⁹ = 3.62698×10¹⁹ Hz.',
            'Check the linearity: 3.62698×10¹⁹/6.04497×10¹⁸ = 6.000 — six times the voltage, six times the cliff frequency, the fixed slope e/h at work.',
            'Hence 6.04497×10¹⁸ Hz at 25 kV and 3.62698×10¹⁹ Hz at 150 kV — a factor of exactly 6, the linear law certified.',
          ],
          answer: 'f_max = 6.04497×10¹⁸ Hz at 25 kV and 3.62698×10¹⁹ Hz at 150 kV — factor exactly 6',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — A 40 keV electron pays out a 24 keV photon in its first encounter. Compute that photon\'s wavelength and the wavelength floor of the 16 keV remainder.',
          solution: [
            'Sol. Split the two budgets before converting either.',
            'Take the first payout: E₁ = 24 keV → λ₁ = 1239.842/24 = 51.66 pm.',
            'Now, the remainder\'s ceiling: 40 − 24 = 16 keV, whose own hardest photon sits at λ₂ = 1239.842/16 = 77.49 pm.',
            'Check the ledger: 24 + 16 = 40 keV balances, while 51.66 + 77.49 is a meaningless sum — energies add, wavelengths never do.',
            'Hence the first photon rides at 51.66 pm and the 16 keV remainder can never emit harder than 77.49 pm.',
          ],
          answer: 'λ₁ = 51.66 pm (24 keV); remainder floor λ₂ = 77.49 pm (16 keV)',
          figures: [{ svg: m4BSolCascade(), caption: 'The cascade audit for THIS solution: the 40 keV bar split at 24 + 16, each piece carrying its own wavelength.' }],
        },
        {
          q: 'exam-style — Compute the wavelengths of a 20 keV photon and a 10 keV photon, and state the factor between the two wavelengths.',
          solution: [
            'Sol. Split the two conversions from their ratio.',
            'Take the harder photon: λ(20 keV) = 1239.842/20 = 61.99 pm.',
            'Now, the softer one: λ(10 keV) = 1239.842/10 = 123.98 pm.',
            'Check the factor: 123.98/61.99 = 2.000 — halving the energy doubles the wavelength, the same 1/E law that runs the whole register.',
            'Hence 61.99 pm and 123.98 pm — a factor of exactly 2 for a factor of exactly half.',
          ],
          answer: 'λ = 61.99 pm (20 keV) and 123.98 pm (10 keV) — factor 2',
        },
        {
          q: 'A student claims a 40 keV electron can emit a 40 pm photon. Audit the claim: what energy does a 40 pm photon carry, is the emission legal, and where does the cliff sit?',
          solution: [
            'Sol. Split the energy read from the legality verdict.',
            'Take the reverse division: a 40 pm photon carries E = 1239.842/40 = 30.996 keV → 31.00 keV.',
            'Now, the legality: 31.00 keV < the electron\'s 40 keV budget, so the emission is legal — the student is right, and the photon is NOT the cliff photon.',
            'Check the cliff: the parent\'s floor sits at λₘᵢₙ = 1239.842/40 = 31.00 pm, shorter than 40 pm — the claimed photon sits on the legal, softer side of the wall.',
            'Hence the claim stands: a 40 pm photon carries 31.00 keV and is legal; the cliff itself is 9 pm harder at 31.00 pm.',
          ],
          answer: 'a 40 pm photon carries 31.00 keV — legal (below the 40 keV budget); the parent cliff sits at 31.00 pm',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — A crystal spectrometer reads the extrapolated edge of a tube\'s continuum at 20.66 pm while the HV divider reads 60.0 kV. Recover Planck\'s constant from this one pair and state the honest deviation from CODATA-2018.',
          solution: [
            'Sol. Split the budget, the period, and the product.',
            'Take the electron\'s budget: eV = 1.602176634×10⁻¹⁹ × 6.0000×10⁴ = 9.6131×10⁻¹⁵ J.',
            'Now, the photon\'s period at the edge: λₘᵢₙ/c = 2.066×10⁻¹¹/2.99792×10⁸ = 6.8914×10⁻²⁰ s.',
            'Now, multiply — h = eV·λₘᵢₙ/c = 9.6131×10⁻¹⁵ × 6.8914×10⁻²⁰ = 6.6248×10⁻³⁴ J·s.',
            'Check the honesty: CODATA-2018 gives 6.62607×10⁻³⁴ J·s, so this read lands 1.95×10⁻⁴ low — a 0.020% miss, exactly what a four-figure edge read carries.',
            'Hence h = 6.6248×10⁻³⁴ J·s from the 60 kV pair — bracketed against the 50 kV pair\'s 6.6269×10⁻³⁴, the true value sits between.',
          ],
          answer: 'h = 6.6248×10⁻³⁴ J·s (1.95×10⁻⁴ below CODATA-2018\'s 6.62607×10⁻³⁴)',
          figures: [{ svg: m4BSolHline(), caption: 'The Duane-Hunt line for THIS solution: the measured pair ringed on the straight line whose slope is e/(hc).' }],
        },
        {
          q: 'exam-style — Compute the wavelength of a 15 keV photon, and show that a 30 keV electron paying out its whole budget in one jump emits exactly the 30 kV Duane-Hunt wavelength.',
          solution: [
            'Sol. Split the piece read from the one-jump identity.',
            'Take the piece: λ(15 keV) = 1239.842/15 = 82.66 pm.',
            'Now, the one-jump identity: a 30 keV electron\'s full-budget photon carries 30 keV, so λ = 1239.842/30 = 41.33 pm — the same division that reads the register\'s 30 kV row.',
            'Check: λₘᵢₙ(30 kV) = 41.33 pm from the table — the full-budget single-step stop IS the cutoff photon; the identity E(keV) = V(kV) closes the loop.',
            'Hence 82.66 pm for the 15 keV piece and 41.33 pm for the full jump — the cliff is just the largest legal piece of any budget.',
          ],
          answer: 'λ(15 keV) = 82.66 pm; the 30 keV one-jump photon is the 30 kV cutoff photon, λₘᵢₙ = 41.33 pm',
        },
        {
          q: 'exam-style — A 40 keV electron stops in three generations: 24 keV out, then 10 keV out, the remainder carried to its last encounter. Name every wavelength the ledger can quote, and check the balance.',
          solution: [
            'Sol. Split the generations and convert each.',
            'Take generation one: 24 keV out → λ₁ = 1239.842/24 = 51.66 pm.',
            'Now, generation two: 10 keV out → λ₂ = 1239.842/10 = 123.98 pm.',
            'Now, the remainder: 40 − 24 − 10 = 6 keV, whose own floor photon sits at λ₃ = 1239.842/6 = 206.64 pm.',
            'Check the balance: 24 + 10 + 6 = 40 keV — the budget closes exactly; the three wavelengths carry no arithmetic relation among themselves, and none should exist.',
            'Hence the ledger quotes 51.66 pm, 123.98 pm and a 6 keV remainder with floor 206.64 pm — three generations, one budget, zero leakage.',
          ],
          answer: 'λ₁ = 51.66 pm, λ₂ = 123.98 pm, remainder 6 keV (floor λ₃ = 206.64 pm); 24 + 10 + 6 = 40 keV',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — The molybdenum Kα photon carries 17.48 keV (λ = 70.93 pm). Find the smallest tube voltage that admits this photon into the beam, and quote the register row that confirms the gate has just opened.',
          solution: [
            'Sol. Split the threshold from the just-barely confirmation.',
            'Take the threshold identity: the photon is admitted when λₘᵢₙ drops to its wavelength, i.e. when eV = 17.48 keV — so V = 17.48 kV, the identity E(keV) = V(kV) read backwards.',
            'Now, the just-barely row: at 17.5 kV the engine gives λₘᵢₙ = 1239.842/17.5 = 70.85 pm — 0.08 pm short of the photon\'s 70.93 pm.',
            'Check the gate logic: λₘᵢₙ = 70.85 pm < 70.93 pm means the wall now sits on the short side of the Kα photon — the photon is on the legal, longer-wavelength side, and the gate has opened.',
            'Hence the 17.48 keV photon first appears at V = 17.48 kV, and 17.5 kV already clears it by 0.08 pm.',
          ],
          answer: 'V = 17.48 kV; the 17.5 kV register row (λₘᵢₙ = 70.85 pm < 70.93 pm) confirms the gate has opened',
          figures: [{ svg: m4BSolCutoff(), caption: 'The gate for THIS solution: the 70.85 pm wall just left of the 70.93 pm Mo Kα photon — the photon sits on the allowed side.' }],
        },
        {
          q: 'A radiographer wants a beam whose Duane-Hunt floor is exactly 12.40 pm. What tube voltage does the register prescribe, and what cliff frequency comes with that choice?',
          solution: [
            'Sol. Split the inverse voltage read from the frequency companion.',
            'Take the inverse read: λₘᵢₙ(pm) = 1239.842/V(kV) rearranges to V = 1239.842/12.40 = 99.99 kV → the register\'s 100 kV row within its rounding.',
            'Now, the companion cliff: f_max = eV/h at 100 kV = 2 × 1.20899×10¹⁹ = 2.41799×10¹⁹ Hz.',
            'Check the pair by the c-product: 2.41799×10¹⁹ × 12.40×10⁻¹² = 2.998×10⁸ m/s = c within rounding — voltage, floor and cliff are one consistent set.',
            'Hence V = 100 kV (the raw division reads 99.99) with cliff frequency 2.41799×10¹⁹ Hz.',
          ],
          answer: 'V = 100 kV, f_max = 2.41799×10¹⁹ Hz (λₘᵢₙ = 12.40 pm)',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive both faces of the Duane-Hunt limit from energy conservation in one chain — the wavelength floor λₘᵢₙ = hc/eV and the frequency cliff f_max = eV/h — and close the chain with the identity f_max·λₘᵢₙ = c.',
          solution: [
            'Sol. Split the wall into its two currencies.',
            'Take the conservation wall: one electron arrives with budget eV, so every emitted photon obeys hν ≤ eV — no photon outearns its maker.',
            'Now, the frequency face: divide the wall by h — f_max = eV/h. The cliff rises linearly with V at fixed slope e/h.',
            'Now, the wavelength face: substitute ν = c/λ into the wall — hc/λ ≤ eV inverts to λ ≥ λₘᵢₙ = hc/eV. The floor falls as 1/V.',
            'Check the closure: f_max·λₘᵢₙ = (eV/h)(hc/eV) = c — the tube cancels because the two faces are one photon read twice; numerically at 50 kV, 1.20899×10¹⁹ Hz × 24.80 pm returns c within rounding.',
            'Hence one inequality, two faces, one identity — the complete Duane-Hunt structure from energy conservation alone.',
          ],
          answer: 'λₘᵢₙ = hc/eV and f_max = eV/h, with f_max·λₘᵢₙ = c — one wall in two currencies',
          figures: [{ svg: m4BSolFaces(), caption: 'The structure THIS derivation builds: the linear frequency cliff, the 1/V wavelength floor, and the c-product joining them.' }],
        },
        {
          q: 'The chapter\'s workhorse tube runs at 87 kV. Compute its λₘᵢₙ, then argue why a molybdenum target at the same 87 kV would share that floor — and name the ONE spectral feature that would move between the two targets.',
          solution: [
            'Sol. Split the division from the universality argument.',
            'Take the floor: λₘᵢₙ = 1239.842/87 = 14.25 pm.',
            'Now, the universality: the limit came from hc/λ ≤ eV, a statement about the electron\'s budget alone — tungsten\'s Z never entered it, and neither would molybdenum\'s; both targets share the 14.25 pm wall at 87 kV.',
            'Now, what moves: the characteristic spikes — each target\'s K lines sit at its own energies (tungsten\'s Kα near 59.32 keV, molybdenum\'s Kα at 17.48 keV) — along with the Z-driven intensity and the soft-end absorption.',
            'Check the geometry: the 14.25 pm cliff reads 87 keV by the identity E(keV) = V(kV), and both targets\' Kα lines sit below 87 keV, so both spectra lay their spikes on the same continuum — different addresses, one shared wall.',
            'Hence λₘᵢₙ = 14.25 pm for either target at 87 kV; only the spikes\' addresses (and the intensity ledger) move with the target.',
          ],
          answer: 'λₘᵢₙ = 14.25 pm at 87 kV for any target; only the characteristic spikes\' positions (with the Z-driven intensity) change',
        },
      ] },
    ] },
  ],
}
