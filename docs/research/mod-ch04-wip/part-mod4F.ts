import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT F — lesson 4.6 "X Rays and the Ordering of the Elements"
 * (id mod-ordering-elements, export lessonMod4F). EXAM-GAP LANE RUN 52,
 * modern-physics ch.4, part file for the orchestrator to assemble into
 * ch-04.ts. STAGED in passes (helpers + figure builders first, then prose,
 * then quiz + exercises) per the v9.1 save-often law.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (147/147 GREEN, run BEFORE any prose — S0/S3/S6 plus
 * the seat-F derived section S6F): the Moseley slope a = sqrt(0.75 x
 * R_inf.c) = 4.967272e7 in units of Hz^(1/2); the model register
 * (sigma = 1): Cu Z = 29 -> sqrt-nu = a.28 = 1.39083616e9, nu =
 * 1.934478e18 Hz, lambda = 0.154977 nm, E = 8.000148 keV vs measured
 * 0.15406 nm / 8.0478 keV (dev +0.6%); Mo Z = 42 -> model 0.072279 nm vs
 * measured 0.07107 nm / 17.445363 keV (dev +1.7%); Ag model 0.057421 vs
 * measured 0.05608 nm / 22.108452 keV (dev +2.4%); Fe model 0.194404 vs
 * measured 0.193604 nm (dev +0.4%); W model 0.022800 vs measured
 * 0.020901 nm / 59.3184 keV (dev +9.09%, the honest high-Z drift —
 * relativity plus screening); the back-solved screenings from measured
 * lambda: Cu Z-sigma = 28.083292 -> sigma = 0.917, Mo Z-sigma = 41.347480
 * -> sigma = 0.653; the gap predictions: Tc Z = 43 lambda model
 * 0.068879 nm (E model 18.0003 keV; measured ~18.4 keV = 0.0673827 nm,
 * dev +2.2%), Hf Z = 72 lambda model 0.024103 nm (E model 51.4393 keV;
 * measured ~54.6 keV), Re Z = 75 lambda model 0.022188 nm (E model
 * 55.8790 keV); W K-beta 67.244 keV with K-beta/K-alpha = 1.133643;
 * W L-alpha model 0.147921 nm (sigma_L = 7.4) vs measured 0.14764 nm;
 * the XRF fingerprint energies Cu 8.05, Mo 17.48, Ag 22.16, W 59.32 keV;
 * ~40 elements measured; Ar Z = 18, Co Z = 27; Gallipoli 1915, Moseley
 * age 27; hafnium 1923 (Coster and de Hevesy, Bohr's Copenhagen lab).
 *
 * Quiz key [1,0,2,2,4] (probed FREE against the live shipped library by
 * the engine, pairwise Hamming >= 3 book-wide). Exercises 15 questions,
 * sets L1:2 L2:3 L3:3 L4:3 L5:2 L6:2, every solution a steps-array
 * (Cengage chain, 'Sol.' lead, connective-led moves, answer terminal).
 *
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the Moseley-1913 / hyperphysics ground is absorbed and named, never
 * copied (sources: codata-2018, moseley-1913, hyperphysics-moseley).
 */

/* ------------------------------------------------------------------ */
/* seat F palette + font (the run-52 vivid warm set — no blue/indigo,  */
/* no retired hexes; every hex from the BOOK_FORMAT vivid table)       */
/* ------------------------------------------------------------------ */
const m4Fpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / wrong-order verdict
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m4Ffont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Fr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4F SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212; powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Fsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Ftxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Fpal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Fpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Fr(x)}" y="${m4Fr(y)}" font-family="${m4Ffont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Fline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Fpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Fr(x1)}" y1="${m4Fr(y1)}" x2="${m4Fr(x2)}" y2="${m4Fr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Fdot = (x: number, y: number, color = m4Fpal.ink, r = 3.5): string =>
  `<circle cx="${m4Fr(x)}" cy="${m4Fr(y)}" r="${r}" fill="${color}"/>`

const m4Fcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Fr(cx)}" cy="${m4Fr(cy)}" r="${m4Fr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Frect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${m4Fr(x)}" y="${m4Fr(y)}" width="${m4Fr(w)}" height="${m4Fr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const m4Fpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Farrow = (x1: number, y1: number, x2: number, y2: number, color = m4Fpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Fline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Fr(x2)},${m4Fr(y2)} ${m4Fr(bx + px * 4.5)},${m4Fr(by + py * 4.5)} ${m4Fr(bx - px * 4.5)},${m4Fr(by - py * 4.5)}" fill="${color}"/>`
}

/* a narrow spike on a spectrum baseline (the peak shape of a K-alpha line) */
const m4Fspike = (x: number, baseY: number, topY: number, fill: string): string =>
  `<polygon points="${m4Fr(x - 11)},${m4Fr(baseY)} ${m4Fr(x - 3)},${m4Fr(baseY - (baseY - topY) * 0.45)} ${m4Fr(x)},${m4Fr(topY)} ${m4Fr(x + 3)},${m4Fr(baseY - (baseY - topY) * 0.45)} ${m4Fr(x + 11)},${m4Fr(baseY)}" fill="${fill}"/>`

/* the pinned Moseley slope (Hz^1/2 units): sqrt(nu) = a x (Z - sigma)   */
const m4Fa = 4.967272e7

/* ------------------------------------------------------------------ */
/* m4F body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the Moseley plot: sqrt-nu vs Z, gaps ringed */
const m4FFig1 = (): string => {
  const p: string[] = []
  const x0 = 92, x1 = 660, yTop = 52, yBase = 380
  const xz = (z: number): number => x0 + ((z - 18) * (x1 - x0)) / 62
  const yv = (v: number): number => yBase - (v / 4.2e9) * (yBase - yTop)
  // frame + axes
  p.push(m4Fline(x0, yTop - 4, x0, yBase, m4Fpal.green, 2.2))
  p.push(m4Fline(x0, yBase, x1 + 14, yBase, m4Fpal.green, 2.2))
  // x ticks Z = 20..80
  for (let z = 20; z <= 80; z += 10) {
    p.push(m4Fline(xz(z), yBase, xz(z), yBase + 7, m4Fpal.amber, 1.6))
    p.push(m4Ftxt(xz(z), yBase + 22, String(z), 10.5, m4Fpal.teal))
  }
  // y ticks 1..4 x 10^9
  for (let k = 1; k <= 4; k++) {
    const y = yv(k * 1e9)
    p.push(m4Fline(x0 - 7, y, x0, y, m4Fpal.amber, 1.6))
    p.push(m4Ftxt(x0 - 13, y + 4, String(k), 10.5, m4Fpal.teal, 'end'))
  }
  p.push(m4Ftxt(x0 - 13, yv(4e9) - 10, '×10⁹', 10.5, m4Fpal.teal, 'end'))
  // the model straight line sqrt-nu = a(Z-1), Z = 20..80
  p.push(m4Fpoly(
    [`${m4Fr(xz(20))},${m4Fr(yv(m4Fa * 19))}`, `${m4Fr(xz(80))},${m4Fr(yv(m4Fa * 79))}`],
    m4Fpal.green, 2.6,
  ))
  // measured points on the line (model values, engine-pinned products)
  const pts: Array<[number, number, string, string]> = [
    [29, m4Fa * 28, 'Cu (29)', 'end'],
    [42, m4Fa * 41, 'Mo (42)', 'middle'],
    [47, m4Fa * 46, 'Ag (47)', 'middle'],
    [74, m4Fa * 73, 'W (74)', 'end'],
  ]
  for (const [z, v, label, anchor] of pts) {
    p.push(m4Fdot(xz(z), yv(v), m4Fpal.orange, 5.5))
    const above = anchor === 'end' || z === 47
    p.push(m4Ftxt(xz(z) + (anchor === 'end' ? -10 : 0), yv(v) + (above ? -12 : 20), label, 10.5, m4Fpal.tealInk, anchor, '700'))
  }
  // the four gaps ringed, labels led out to the right margin
  const rings: Array<[number, number, string, number]> = [
    [43, m4Fa * 42, 'hole at Z = 43 — technetium', 220],
    [61, m4Fa * 60, 'hole at Z = 61 — promethium', 150],
    [72, m4Fa * 71, 'hole at Z = 72 — hafnium', 110],
    [75, m4Fa * 74, 'hole at Z = 75 — rhenium', 86],
  ]
  for (const [z, v, label, ly] of rings) {
    p.push(m4Fcircle(xz(z), yv(v), 13, m4Fpal.teal, 2, m4Fpal.panel, '5 4'))
    p.push(m4Fline(xz(z) + 13, yv(v), 668, ly + 4, m4Fpal.grid, 1.4, '3 4'))
    p.push(m4Ftxt(672, ly, label, 10.5, m4Fpal.tealInk, 'start', '700'))
  }
  // titles + axis labels
  p.push(m4Ftxt(376, 22, 'THE MOSELEY PLOT: √ν AGAINST Z', 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(376, 39, 'one straight line through the K-alpha frequencies of ~40 elements — √ν = a(Z−1)', 11, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(376, yBase + 44, 'atomic number Z →', 11.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(`<text transform="rotate(-90 24 216)" x="24" y="216" font-family="${m4Ffont}" font-size="11.5" fill="${m4Fpal.tealInk}" text-anchor="middle" font-weight="700">√ν (10⁹ √Hz) →</text>`)
  return m4Fsvg(860, 430, 'The Moseley plot: the square root of the K-alpha frequency rises as one straight line with atomic number Z from 18 to 80, with measured points for copper, molybdenum, silver and tungsten on the line and dashed rings at the four gaps Z = 43, 61, 72 and 75', p)
}

/* body figure 2 — the two pair-swaps the Z order fixed */
const m4FFig2 = (): string => {
  const p: string[] = []
  p.push(m4Ftxt(430, 22, 'THE TWO PAIR-SWAPS THE LINE FIXED', 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(430, 40, 'strict atomic-weight order inverts each pair; the Z rungs restore it', 11, m4Fpal.teal, 'middle'))
  // row 1: argon / potassium
  p.push(m4Frect(70, 56, 250, 64, m4Fpal.panel, m4Fpal.green, 2))
  p.push(m4Ftxt(195, 84, 'ARGON', 14, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(195, 106, 'Z = 18 — the lower rung', 11, m4Fpal.mid, 'middle'))
  p.push(m4Frect(540, 56, 250, 64, m4Fpal.panel, m4Fpal.green, 2))
  p.push(m4Ftxt(665, 84, 'POTASSIUM', 14, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(665, 106, 'Z = 19 — the next rung up', 11, m4Fpal.mid, 'middle'))
  p.push(m4Farrow(330, 88, 530, 88, m4Fpal.green, 2.6))
  p.push(m4Ftxt(430, 78, 'Z order: 18 → 19', 11, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Farrow(530, 140, 330, 140, m4Fpal.red, 1.8, '6 5'))
  p.push(m4Ftxt(430, 156, 'the weight scale would put potassium first — the lines refuse', 10.5, m4Fpal.red, 'middle'))
  // row 2: cobalt / nickel
  p.push(m4Frect(70, 176, 250, 64, m4Fpal.panel2, m4Fpal.green, 2))
  p.push(m4Ftxt(195, 204, 'COBALT', 14, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Ftxt(195, 226, 'Z = 27 — the lower rung', 11, m4Fpal.mid, 'middle'))
  p.push(m4Frect(540, 176, 250, 64, m4Fpal.panel2, m4Fpal.green, 2))
  p.push(m4Ftxt(665, 204, 'NICKEL', 14, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Ftxt(665, 226, 'Z = 28 — the next rung up', 11, m4Fpal.mid, 'middle'))
  p.push(m4Farrow(330, 208, 530, 208, m4Fpal.green, 2.6))
  p.push(m4Ftxt(430, 198, 'Z order: 27 → 28', 11, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Farrow(530, 258, 330, 258, m4Fpal.red, 1.8, '6 5'))
  p.push(m4Ftxt(430, 274, 'the weight scale would put nickel first — the lines refuse', 10.5, m4Fpal.red, 'middle'))
  p.push(m4Ftxt(430, 306, 'the rungs are Z, not weight — both inversions dissolve', 12, m4Fpal.greenInk, 'middle', '700'))
  return m4Fsvg(860, 320, 'The two pair-swaps: argon at Z = 18 sorts before potassium at Z = 19 and cobalt at Z = 27 before nickel at Z = 28 although the atomic-weight scale would invert each pair, with the weight-order arrows refused in red', p)
}

/* body figure 3 — the prediction ledger: hole → predicted wavelength → discovery */
const m4FFig3 = (): string => {
  const p: string[] = []
  p.push(m4Ftxt(430, 22, "FROM HOLE TO ELEMENT: THE LINE'S PREDICTIONS", 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(430, 40, 'each gap carried a predicted K-alpha wavelength — the discoveries paid it back', 11, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(150, 62, 'the hole', 10.5, m4Fpal.teal, 'middle', '700'))
  p.push(m4Ftxt(430, 62, 'the prediction', 10.5, m4Fpal.teal, 'middle', '700'))
  p.push(m4Ftxt(712, 62, 'the payoff', 10.5, m4Fpal.teal, 'middle', '700'))
  const rows: Array<{ y: number; hole: string; mid: string; pay: string; hot: boolean }> = [
    { y: 84, hole: 'hole at Z = 43', mid: 'λ(Kα) = 0.0689 nm', pay: 'technetium — 1937, artificial', hot: true },
    { y: 138, hole: 'hole at Z = 72', mid: 'λ(Kα) = 0.0241 nm', pay: 'hafnium — 1923, Copenhagen', hot: true },
    { y: 192, hole: 'hole at Z = 75', mid: 'λ(Kα) = 0.0222 nm', pay: 'rhenium — 1925', hot: true },
    { y: 246, hole: 'hole at Z = 61', mid: 'kept its secret longest', pay: 'promethium — reactor era', hot: false },
  ]
  for (const r of rows) {
    p.push(m4Frect(40, r.y, 220, 32, m4Fpal.panel, m4Fpal.sep, 1.8))
    p.push(m4Ftxt(150, r.y + 21, r.hole, 11.5, r.hot ? m4Fpal.amber : m4Fpal.amber, 'middle', '700'))
    p.push(m4Farrow(264, r.y + 16, 300, r.y + 16, m4Fpal.amber, 2))
    p.push(m4Frect(302, r.y, 258, 32, m4Fpal.panel2, m4Fpal.sep, 1.8))
    p.push(m4Ftxt(431, r.y + 21, r.mid, 11.5, m4Fpal.tealInk, 'middle', '700'))
    p.push(m4Farrow(564, r.y + 16, 600, r.y + 16, r.hot ? m4Fpal.orange : m4Fpal.mid, 2))
    p.push(m4Frect(602, r.y, 222, 32, r.hot ? m4Fpal.panel : m4Fpal.paper, r.hot ? m4Fpal.orange : m4Fpal.grid, 1.8))
    p.push(m4Ftxt(713, r.y + 21, r.pay, 10.5, r.hot ? m4Fpal.orange : m4Fpal.mid, 'middle', '700'))
  }
  p.push(m4Ftxt(430, 312, 'four holes, four payoffs — the line sold the periodic table its missing elements', 11, m4Fpal.mid, 'middle'))
  return m4Fsvg(860, 330, 'The prediction ledger: the holes at Z = 43, 72, 75 and 61 carried predicted K-alpha wavelengths 0.0689, 0.0241 and 0.0222 nanometres, paid off as technetium 1937, hafnium 1923, rhenium 1925 and promethium in the reactor era', p)
}

/* body figure 4 — the XRF fingerprint spectrum */
const m4FFig4 = (): string => {
  const p: string[] = []
  const x0 = 70, baseY = 280, x1 = 800
  const xe = (E: number): number => x0 + E * 10.3
  p.push(m4Ftxt(430, 22, 'THE XRF FINGERPRINT: FOUR K-ALPHA ENERGIES', 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(430, 40, 'excite any sample with X rays — the K-alpha energies come back naming the elements', 11, m4Fpal.teal, 'middle'))
  // axes
  p.push(m4Fline(x0, 60, x0, baseY, m4Fpal.green, 2.2))
  p.push(m4Fline(x0, baseY, x1, baseY, m4Fpal.green, 2.2))
  for (let E = 0; E <= 70; E += 10) {
    p.push(m4Fline(xe(E), baseY, xe(E), baseY + 7, m4Fpal.amber, 1.6))
    p.push(m4Ftxt(xe(E), baseY + 22, String(E), 10.5, m4Fpal.teal))
  }
  // the four fingerprint spikes
  p.push(m4Fspike(xe(8.05), baseY, 138, m4Fpal.orange))
  p.push(m4Fspike(xe(17.48), baseY, 92, m4Fpal.orange))
  p.push(m4Fspike(xe(22.16), baseY, 128, m4Fpal.orange))
  p.push(m4Fspike(xe(59.32), baseY, 152, m4Fpal.orange))
  p.push(m4Ftxt(xe(8.05), 126, 'Cu Kα — 8.05 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(xe(17.48), 80, 'Mo Kα — 17.48 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(xe(22.16), 116, 'Ag Kα — 22.16 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(xe(59.32), 140, 'W Kα — 59.32 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(430, baseY + 44, 'photon energy (keV) →', 11.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(`<text transform="rotate(-90 26 170)" x="26" y="170" font-family="${m4Ffont}" font-size="11.5" fill="${m4Fpal.tealInk}" text-anchor="middle" font-weight="700">intensity →</text>`)
  p.push(m4Ftxt(430, 322, 'the energies name the elements — the fingerprint reads out of the same straight line Moseley drew', 10.5, m4Fpal.mid, 'middle'))
  return m4Fsvg(860, 330, 'The X-ray fluorescence fingerprint: four K-alpha spikes at 8.05 kilo-electron-volts for copper, 17.48 for molybdenum, 22.16 for silver and 59.32 for tungsten on an energy axis from 0 to 70 kilo-electron-volts', p)
}

/* ------------------------------------------------------------------ */
/* m4F solution figures (compact diagrams inside exercise solutions)   */
/* ------------------------------------------------------------------ */

/* solution figure — the Z = 43 gap read on the line */
const m4FSolTc = (): string => {
  const p: string[] = []
  p.push(m4Fpoly([['60,128'], ['390,104']].map(s => s.join(',').replace(',', ',')), m4Fpal.green, 2.4))
  p.push(m4Fdot(150, 121, m4Fpal.orange, 5))
  p.push(m4Ftxt(150, 145, 'Mo (42)', 10.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Fdot(270, 111, m4Fpal.orange, 5))
  p.push(m4Ftxt(270, 135, 'Ru (44)', 10.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Fcircle(210, 116, 14, m4Fpal.teal, 2, m4Fpal.panel, '5 4'))
  p.push(m4Ftxt(210, 84, 'Z = 43 — no line measured here', 11, m4Fpal.orange, 'middle', '700'))
  p.push(m4Ftxt(210, 166, 'the gap the line predicted — and the λ it sold with it', 10, m4Fpal.mid, 'middle'))
  return m4Fsvg(440, 180, 'The Z = 43 gap on the Moseley line: molybdenum at 42 and ruthenium at 44 sit on the straight line while Z = 43 carries a dashed ring with no measured point', p)
}

/* solution figure — the sigma back-solve read on the rung */
const m4FSolSigma = (): string => {
  const p: string[] = []
  p.push(m4Fline(40, 110, 400, 110, m4Fpal.green, 2.2))
  p.push(m4Ftxt(220, 30, 'copper on the Moseley line: Z = 29', 11, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Fline(180, 102, 180, 118, m4Fpal.mid, 2))
  p.push(m4Ftxt(180, 138, 'Z−σ = 28.000', 10.5, m4Fpal.mid, 'middle', '700'))
  p.push(m4Ftxt(180, 154, 'the σ = 1 model rung', 9.5, m4Fpal.mid, 'middle'))
  p.push(m4Fline(236, 94, 236, 126, m4Fpal.orange, 2.2))
  p.push(m4Ftxt(236, 84, 'Z−σ = 28.083', 10.5, m4Fpal.orange, 'middle', '700'))
  p.push(m4Ftxt(236, 66, 'the measured λ speaks', 9.5, m4Fpal.orange, 'middle'))
  p.push(m4Fline(180, 124, 236, 124, m4Fpal.red, 1.6))
  p.push(m4Fline(180, 119, 180, 129, m4Fpal.red, 1.6))
  p.push(m4Fline(236, 119, 236, 129, m4Fpal.red, 1.6))
  p.push(m4Ftxt(300, 128, 'the offset IS σ = 0.917', 10.5, m4Fpal.red, 'start', '700'))
  return m4Fsvg(440, 180, 'The sigma back-solve for copper: the sigma equals one model rung sits at Z minus sigma = 28.000 while the measured wavelength places the true rung at 28.083, the offset being sigma = 0.917', p)
}

/* solution figure — the XRF identify read */
const m4FSolXRF = (): string => {
  const p: string[] = []
  const xe = (E: number): number => 40 + E * 5.2
  p.push(m4Fline(40, 140, 410, 140, m4Fpal.green, 2))
  p.push(m4Fspike(xe(8.05), 140, 112, m4Fpal.grid))
  p.push(m4Fspike(xe(22.16), 140, 106, m4Fpal.grid))
  p.push(m4Fspike(xe(59.32), 140, 116, m4Fpal.grid))
  p.push(m4Fspike(xe(17.48), 140, 58, m4Fpal.orange))
  p.push(m4Ftxt(xe(8.05), 128, 'Cu', 10, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(xe(22.16), 122, 'Ag', 10, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(xe(59.32), 132, 'W', 10, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(xe(17.48), 46, '17.48 keV → Mo', 11, m4Fpal.orange, 'middle', '700'))
  p.push(m4Ftxt(400, 158, 'keV →', 10, m4Fpal.teal, 'end'))
  p.push(m4Ftxt(220, 172, 'the tallest line names the culprit', 9.5, m4Fpal.mid, 'middle'))
  return m4Fsvg(440, 180, 'The XRF identify read: faint fingerprint peaks for copper, silver and tungsten with the dominant peak at 17.48 kilo-electron-volts highlighted, identifying molybdenum', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonMod4F: Lesson = {
  id: 'mod-ordering-elements',
  number: '4.6',
  title: 'X Rays and the Ordering of the Elements',
  concepts: [
    "Moseley's law",
    'the Moseley plot',
    'atomic number',
    'the screening constant σ',
    'the K-alpha fingerprint',
    'the predicted elements',
    'X-ray fluorescence',
  ],
  objectives: [
    'state Moseley\'s law √ν = a(Z−σ) with a = 4.96727×10⁷ √Hz and explain how a measured K-alpha wavelength becomes a √ν read',
    'derive the law from the hydrogenic K-alpha model and verify the slope a against the engine register',
    'explain why atomic number, not atomic weight, orders the elements, and apply the correction to the argon–potassium and cobalt–nickel pairs',
    'read the line\'s gaps at Z = 43, 61, 72 and 75 and connect each hole to its predicted K-alpha wavelength and its eventual discovery',
    'back-solve the screening constant σ from a measured K-alpha wavelength for copper and molybdenum',
    'identify elements from XRF fingerprint energies (Cu 8.05, Mo 17.48, Ag 22.16, W 59.32 keV) and name where the σ = 1 model honestly drifts',
  ],
  prerequisites: ['mod-characteristic-lines', 'mod-the-series-census'],
  sources: ['codata-2018', 'moseley-1913', 'hyperphysics-moseley'],
  // STAGED PASS 2 — prose blocks (quiz + exercises land last in pass 3).
  blocks: [
    { kind: 'para', text: "Every lesson of this chapter has leaned on one quiet pairing: that a K-alpha line belongs to its element — copper's at 8.05 keV, molybdenum's at 17.48 keV — and that the pairing is precise enough to build on. Lesson 4.3 explained the lines with a shell model; this lesson harvests them. In 1913 and 1914 a 26-year-old physicist in Rutherford's Manchester laboratory measured the K series of some forty elements, formed one clean combination of the numbers, plotted it against the count of nuclear charges, and found a straight line where chemistry's periodic table had shown bumps, inversions and holes. The law was Moseley's law, the plot was the Moseley plot, and between them they fixed what an element IS: a place in the count of protons." },
    { kind: 'para', text: "The road runs in six stages. First, the Manchester census itself — what was measured, with what instrument, and the plot that came out of it. Second, the straight line derived, not fitted: the hydrogenic model of lesson 4.3, square-rooted, with its slope a = 4.96727×10⁷ √Hz. Third, the two pair-swaps the line corrected — argon before potassium, cobalt before nickel — and why the balance room could never see what X rays see. Fourth, the gaps in the line and the four elements they predicted: technetium, promethium, hafnium, rhenium. Fifth, the honest register — where the straight line bends, and the named causes of the bending. Sixth, the modern harvest: X-ray fluorescence reading element names straight off peak energies, the method Moseley built by hand now running in portable boxes." },

    { kind: 'heading', text: 'Manchester, 1913: a Census of the Elements' },
    { kind: 'para', text: "Henry Moseley came to Manchester after Oxford and joined the laboratory that Rutherford had built around the nucleus. The house business was alpha particles and radioactivity, but the young man asked a different question: the new crystal spectrometer — Bragg's instrument, the one lesson 4.5 previewed — could read X-ray wavelengths to a precision no older method approached, and every element bombarded with electrons prints a K series. So he built a catalogue: element after element, target after target, each one bombarded, each one diffracted, each one printing its K-alpha and K-beta wavelengths on a photographic plate. Some forty elements went into the census, and the work ran through 1913 and into 1914." },
    { kind: 'para', text: "The instrument's job was the wavelength; the arithmetic's job was everything after. From each measured λ the frequency follows at once through ν = c/λ — divide the speed of light by the wavelength and the number that remains belongs to the element, not to the instrument. The K-alpha line is the right line to read: it is the strongest feature of the spectrum, the L→K jump of lesson 4.3's vacancy story, and it sits far from its neighbours, cleanly separated from the K-beta and from the continuum. One number per element, then: the K-alpha frequency ν. The whole art of the next move was choosing what to plot it against." },
    { kind: 'para', text: "The choice of the square root is the model's own hint, borrowed straight from lesson 4.3. There, the hydrogenic vacancy model said the K-alpha energy grows as the square of the effective charge: E(Kα) = 0.75 × 13.6 × (Z−1)² eV, because the electron falling into the K vacancy sees the nuclear charge Z minus about one screen of shielding. If the energy grows quadratically in (Z−1), the frequency does too — so the square root of the frequency must grow LINEARLY. Plot √ν against Z and the model demands a straight line of slope a = √(0.75·R∞·c) = 4.96727×10⁷ in the √hertz units the axis carries. Moseley plotted, and the line was there." },
    { kind: 'figure', caption: 'The Moseley plot: √ν of the K-alpha line against atomic number Z for the whole census — one straight line of slope a = 4.96727×10⁷ √Hz through about forty elements, with the measured points for Cu, Mo, Ag and W riding it and the four gaps ringed at Z = 43, 61, 72 and 75. Every ring is an element nobody had yet seen.', svg: m4FFig1() },
    { kind: 'para', text: "What the eye saw in 1913 was discipline where chemistry had shown noise. Plotted against atomic weight, the K-alpha frequencies wander — the points bend, cluster and occasionally swap places, because the weight scale is not the quantity the atom's inner shells answer to. Plotted against atomic number, the same forty points fall on one line, as straight as any line in physics, with nothing off the curve and nothing between the rungs. The plot below is that discipline drawn whole: the straight ramp, the four flagship points on it, and — the part this lesson chases next — the four places where the census ran out of elements but the line ran on." },
    { kind: 'callout', tone: 'historical', title: 'The man and the moment', text: "Henry Gwyn Jeffreys Moseley, aged 26 during the measurements, working in Rutherford's Manchester laboratory, measured K-series wavelengths for some forty elements in 1913–14 and found the straight law that carries his name. The crystal spectrometer did the reading; the square root did the unveiling. Two years later he was dead at Gallipoli, aged 27 — the census was his monument, and the periodic table has run on Z ever since." },
    { kind: 'terms', items: [
      { term: 'Moseley plot', def: 'The graph of √ν (square root of the K-alpha frequency) against atomic number Z. All elements fall on one straight line of slope a = 4.96727×10⁷ √Hz; the straightness is the discovery.' },
      { term: 'Atomic number', def: 'The count of positive charges on a nucleus — the proton count. The Moseley plot showed that this integer, not the atomic weight, is the quantity the periodic table is indexed by.' },
      { term: 'K-alpha frequency', def: 'The frequency of the L→K transition line, read from the measured wavelength through ν = c/λ. The strongest, cleanest fingerprint each element prints under electron bombardment.' },
      { term: 'The screening constant σ', def: 'The small deduction from Z in Moseley\'s law √ν = a(Z−σ): the nuclear charge as the falling electron actually sees it. About 1 for K-alpha lines — back-solved honestly as 0.917 for Cu and 0.653 for Mo.' },
    ] },
    { kind: 'para', text: "Four properties of the line are worth carrying separately, each with its verified instance:" },
    { kind: 'list', items: [
      'ONE line for ALL elements: Cu at Z = 29, Mo at 42, Ag at 47 and W at 74 ride the same ramp — no per-element constants, one shared slope a.',
      'equal steps in Z make equal steps in √ν: one unit of atomic number lifts √ν by exactly a = 4.96727×10⁷ √Hz, from argon at Z = 18 to the end of the census and beyond.',
      'nothing sits between the rungs: the line is a ladder of integers — a gap means a missing element, never a half-element; the rings at Z = 43, 61, 72 and 75 in the figure are holes, not kinks.',
      'the line runs on past the census: where no element had been measured, the straight edge still points — which is how the empty rungs sold wavelengths before they sold elements.',
    ] },

    { kind: 'heading', text: 'The Straight Line and What It Says' },
    { kind: 'para', text: "The derivation is short because lesson 4.3 already did the heavy work. Its hydrogenic vacancy model said: an L electron falling into a K vacancy makes the Lyman-alpha jump of a hydrogen-like ion whose effective charge is Z−1 — the bare nuclear charge Z, minus about one unit screened by the K electron that is left behind. The model energy is E(Kα) = 0.75 × 13.6 × (Z−1)² eV, with the 13.6 eV the hydrogen ground-state energy 13.605693 eV in three-figure dress. Square-rooting turns that quadratic growth into the linear law the plot displays, and the constants collect into one slope shared by every element in the census." },
    { kind: 'derivation', title: "Moseley's law from the hydrogenic K-alpha model", statement: 'Take the hydrogenic vacancy model of lesson 4.3 — the L→K fall feeling the nuclear charge Z screened by one unit — and turn the model energy into the straight law the Moseley plot displays.', steps: [
      { label: 'Write the model energy', formula: 'E_{K\\alpha} = \\tfrac{3}{4}\\times 13.605693\\,(Z-1)^2\\ \\text{eV}', explanation: 'The falling electron makes the Lyman-alpha jump of a hydrogen-like ion with effective charge Z−1: three-quarters of the Rydberg energy 13.605693 eV, times the square of the effective charge.' },
      { label: 'Convert energy to frequency', formula: 'h\\nu = E_{K\\alpha} \\;\\Rightarrow\\; \\nu = \\tfrac{3}{4} R_{\\infty} c\\,(Z-1)^2', explanation: 'Divide the energy by h: the Rydberg frequency R∞·c = 3.289841960×10¹⁵ Hz carries the conversion, and the frequency grows as the square of Z−1.' },
      { label: 'Square-root both sides', formula: '\\sqrt{\\nu} = \\sqrt{\\tfrac{3}{4} R_{\\infty} c}\\,(Z-1)', explanation: 'The square root turns quadratic growth into the straight line the plot shows — this is why the Moseley plot is drawn in √ν and not in ν, where the same data would bend on a parabola.' },
      { label: 'Evaluate the slope once', formula: 'a = \\sqrt{\\tfrac{3}{4} R_{\\infty} c} = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}', explanation: 'One square root of a pinned constant: 0.75 × 3.289841960×10¹⁵ = 2.4674×10¹⁵, whose square root is 4.96727×10⁷. Every element shares the slope; only the screening σ can differ from 1.' },
    ], result: '√ν = a(Z−σ) with a = 4.96727×10⁷ √Hz and σ ≈ 1 for K-alpha lines — the straight line of the Moseley plot, derived from the vacancy model and not fitted to the data.' },
    { kind: 'equation', latex: '\\sqrt{\\nu} = a\\,(Z-\\sigma), \\qquad a = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}, \\qquad \\sigma \\approx 1', note: "Moseley's law in the plot's own variables: ν is the K-alpha frequency from the measured wavelength, Z the atomic number, a the shared slope, σ the screening constant — about 1 for the K series, drifting honestly to 0.917 at Cu and 0.653 at Mo on the back-solve." },
    { kind: 'example', title: 'Read the Moseley line for copper: √ν, then ν, then the model wavelength, then the honest gap.', steps: [
      'Sol. Split the line read from the honest check.',
      'Take the slope and the rung: a = 4.96727×10⁷ √Hz and copper\'s rung is Z−σ = 29−1 = 28, so √ν = a·28 = 1.3908×10⁹ √Hz.',
      'Now, square the read: ν = (1.3908×10⁹)² = 1.93×10¹⁸ Hz — the engine pins the same product, computed unrounded from R∞·c, at 1.934478×10¹⁸ Hz.',
      'Now, the wavelength face: λ = c/ν = 2.9979×10⁸/1.934478×10¹⁸ = 0.15498 nm on the σ = 1 model — the measured print is 0.15406 nm.',
      'Check the gap: (0.15498−0.15406)/0.15406 = +0.6% — small, real, and the first taste of the σ drift this lesson names openly.',
      'Hence copper reads off the line as √ν = 1.3908×10⁹ √Hz, ν = 1.93×10¹⁸ Hz, λ(model) = 0.15498 nm against 0.15406 nm measured.',
    ], answer: '√ν(Cu) = 1.3908×10⁹ √Hz; ν = 1.93×10¹⁸ Hz; λ(model) = 0.15498 nm vs λ(measured) = 0.15406 nm — one honest +0.6%' },
    { kind: 'para', text: "The deeper claim is in what the line refuses to use. Nowhere in √ν = a(Z−σ) does an atomic weight appear — the straight law of forty elements runs on ONE variable, the charge count, and the plot's straightness is the proof that this one variable is the atom's real serial number. The weight, by contrast, is a bag average: most natural elements are mixtures of isotopes, nuclei that share the proton count but not the neutron count, and the balance room reports their blend as one decimal. A blended quantity cannot be a clean rung; an integer count can. That is the whole argument, and the two pair-swaps of the next section are its receipts." },
    { kind: 'callout', tone: 'insight', title: 'The line reads the nucleus directly', text: "A K-alpha frequency is set by the pull of the nuclear charge on an inner-shell electron — the deepest, most private part of the atom, screened only slightly. So the Moseley plot is a direct instrument reading of Z, element by element, decades before anyone could count protons by other means. The line did not tidy the periodic table; it told the table what it had been about all along — and it did so with the arithmetic of one straight line, checkable by anyone who could divide and square-root." },
    { kind: 'table', caption: 'The honest model register — K-alpha wavelengths on the σ = 1 model against the measured print (engine-pinned; deviations grow with Z, and the last row is the loud one)', head: ['element', 'Z', 'model λ (nm)', 'measured λ (nm)', 'measured Kα (keV)', 'deviation'], rows: [
      ['Fe', '26', '0.194404', '0.193604', '—', '+0.4%'],
      ['Cu', '29', '0.154977', '0.15406', '8.05', '+0.6%'],
      ['Mo', '42', '0.072279', '0.07107', '17.45', '+1.7%'],
      ['Ag', '47', '0.057421', '0.05608', '22.11', '+2.4%'],
      ['W', '74', '0.022800', '0.020901', '59.32', '+9%'],
    ] },
    { kind: 'para', text: "Read the table down its last column and the honesty clause of this chapter writes itself. At iron and copper the σ = 1 model is within a percent — a working ladder. At molybdenum and silver the gap is one to two percent — a ladder with a labelled sag. At tungsten the gap is nine percent — the model is still the right address system, but its wavelengths need a correction that grows with Z. Lesson 4.3 promised that the deviations would be named and not hidden; the register above is that promise kept, and the section after the gap stories comes back to the two causes — relativistic orbits and drifting screening — with the back-solved numbers." },

    { kind: 'heading', text: 'The Corrections: Two Pairs Put Right' },
    { kind: 'para', text: "The weight-ordered table had two famous embarrassments. Argon, a noble gas discovered in 1894, outweighed potassium, the reactive metal behind it in the old ordering — and yet every chemical instinct said argon belongs BEFORE potassium, the inert one closing period three and the alkali metal opening period four. Cobalt and nickel told the same story one period later: the weight scale put nickel first, but their chemistries ran cobalt-then-nickel. Mendeleev's school had papered over both inversions with hand-waving — the pairs simply had to be swapped by fiat, weight be hanged. Moseley's plot dissolved the fiat: argon's K-alpha rung sits below potassium's on the line, cobalt's below nickel's, because Z = 18 < 19 and Z = 27 < 28. The inversions were never chemical mysteries; they were the weight scale's own artefact." },
    { kind: 'figure', caption: 'The two pair-swaps the line fixed: argon (Z = 18) sorts before potassium (Z = 19) and cobalt (Z = 27) before nickel (Z = 28), each against the weight scale\'s contrary vote — refused in red. The rungs are Z, not weight; both inversions dissolve the moment the lines are read.', svg: m4FFig2() },
    { kind: 'para', text: "Why could the X rays see what balances could not? Because the two instruments measure different things. The balance room weighs the whole atom — protons AND neutrons, lumped together, averaged over whatever isotope mixture the sample carries. The K-alpha frequency hears only the nuclear charge an inner electron feels, and that charge is a whole number of protons, identical across every isotope of the element. When the neutron count runs high relative to the proton count, the weight leans one way while Z stands still — and that is exactly the lean that inverted the argon–potassium and cobalt–nickel pairs. The lines could not be fooled because they never listened to neutrons in the first place." },
    { kind: 'list', marker: 'roman', items: [
      'the argon–potassium correction: Z = 18 precedes Z = 19 on the line, so the noble gas closes period three and potassium opens period four — the weight inversion disappears as an artefact.',
      'the cobalt–nickel correction: Z = 27 precedes Z = 28, so the pair takes the order their chemistries always claimed — the second artefact, likewise dissolved.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Weight is not identity', text: "It is tempting to treat atomic weight as the element's serial number because it orders MOST pairs correctly — the exceptions are famous precisely because they are rare. But rare is not none: the two inversions above were enough to show the weight key was borrowing its authority. After Moseley the logic is airtight: identity is the proton count, weight is a mass average over isotopes, and a key that can be inverted by a neutron surplus is not a key at all. Every later confirmation — isotopy, transmutation, the physical count of nuclear charge — landed on Z's side." },

    { kind: 'heading', text: 'The Gaps That Predicted Elements' },
    { kind: 'para', text: "A straight line through the known elements makes a sharper statement than any filled row can: it marks the EMPTY places. On Moseley's plot the census ran unbroken across most of the ramp, but four rungs had no owner — Z = 43, Z = 61, Z = 72 and Z = 75, ringed in the first figure. Each ring is a demand: an element must exist at this rung, its K-alpha wavelength is already computable from the line, and any candidate ore can be tested against that wavelength in an afternoon. Between 1913 and 1937 the rings were cashed one by one, and each payoff strengthened the same message — the line did not file what chemists had found; it predicted what they had not. The prediction ledger below gathers all four on one page: the hole, the wavelength it sold, and the discovery that paid." },
    { kind: 'figure', caption: 'The prediction ledger: each hole on the line, the K-alpha wavelength the model sold for it — 0.0689 nm at Z = 43, 0.0241 nm at Z = 72, 0.0222 nm at Z = 75 — and the discovery that paid: technetium 1937, hafnium 1923, rhenium 1925, promethium in the reactor era.', svg: m4FFig3() },
    { kind: 'para', text: "The Z = 43 ring is the strangest story. Its predicted wavelength — 0.068879 nm on the model, 0.0689 nm as quoted — sits neatly between molybdenum's 0.07107 nm and the rung above, and for years nothing in nature matched it. The element was finally made, not found: in 1937 technetium turned up among the products of cyclotron bombardment, the first ARTIFICIAL element, and its K-alpha energy measured near 18.4 keV — the model's own 18.00 keV face for that wavelength sitting honestly nearby. Technetium's scarcity in nature is its own footnote: the ring had stayed empty for so long because element 43 decays away — what little the Earth once had is long gone." },
    { kind: 'para', text: "The Z = 72 ring went to Copenhagen. Bohr's institute had reasons of its own to care — the new quantum mechanics of 1923 needed element 72 to be a transition metal, not a rare earth, and the Moseley hole said a transition metal was waiting at exactly that rung. In 1923 Dirk Coster and George de Hevesy X-ray-scanned candidate ores in Bohr's Copenhagen laboratory, found the fingerprint that matched the hole, and named the new element hafnium — after Copenhagen's own Latin name. The ring at Z = 75 followed in 1925 with rhenium, and its predicted wavelength 0.022188 nm ≈ 0.0222 nm carried the same high-Z caveat as tungsten's row: the model interpolates, the measured print decides. The last ring, Z = 61, kept its secret longest — promethium was tracked down only decades later among the products of nuclear reactors." },
    { kind: 'table', caption: 'The gap register — each ringed hole, the K-alpha wavelength the model sold for it, and the payoff (promethium\'s λ is left unquoted here; the ring at Z = 61 is part of the story but its number is not in this lesson\'s register)', head: ['the hole', 'the element', 'model λ(Kα) (nm)', 'the payoff'], rows: [
      ['Z = 43', 'technetium', '0.068879', '1937 — the first artificial element'],
      ['Z = 61', 'promethium', '—', 'filled only in the reactor era'],
      ['Z = 72', 'hafnium', '0.024103', '1923 — Coster and de Hevesy, Copenhagen'],
      ['Z = 75', 'rhenium', '0.022188', '1925'],
    ] },
    { kind: 'example', title: 'Run the technetium prediction: the hole at Z = 43, the wavelength it sold, and the energy face the discoverers matched.', steps: [
      'Sol. Split the line read from the payoff.',
      'Take the hole: technetium\'s rung is Z−σ = 43−1 = 42, so the model says √ν = a·42 = 2.0863×10⁹ √Hz and ν = 4.352×10¹⁸ Hz.',
      'Now, the wavelength: λ = c/ν = 2.9979×10⁸/4.352×10¹⁸ = 0.06888 nm — the engine pins the unrounded product at 0.068879 nm, quoted as 0.0689 nm in the register.',
      'Now, the energy face: E = hc/λ = 1239.84/0.068879 = 18.00 keV on the model, and the measured K-alpha sits near 18.4 keV — the familiar model-sits-low bias at the high-Z end, named as always.',
      'Check the neighbourhood: 0.0689 nm falls between molybdenum\'s 0.07107 nm (Z = 42) and the next rung up — exactly where a Z = 43 element must land.',
      'Hence the hole at Z = 43 sold λ = 0.0689 nm ≈ 18.0 keV, and element 43 — technetium, made artificial in 1937 — paid the prediction in full.',
    ], answer: 'λ(Tc Kα, model) = 0.068879 nm ≈ 0.0689 nm, E model 18.00 keV, measured near 18.4 keV — the Z = 43 ring paid off' },
    { kind: 'callout', tone: 'insight', title: 'Prediction is the strongest credit', text: "Filing forty measured elements earns a tidy plot; predicting the wavelength of an element nobody has ever held earns a law. The four rings did exactly that — hafnium in 1923, rhenium in 1925, technetium in 1937, promethium later still — and each payoff converted the Moseley line from a sorting tool into a physical statement about what elements CAN exist. That is the difference between a catalogue and a theory, and it is why the plot's four dashed rings belong in the same conversation as any great prediction of the quantum era." },

    { kind: 'heading', text: 'The Honest Register: Where the Straight Line Bends' },
    { kind: 'para', text: "The law's σ is not a decoration; it is a measurement. Take any element's measured K-alpha wavelength, form √ν = √(c/λ), divide by the slope a, and the quotient IS Z−σ — the rung the element actually occupies on the line. For copper the measured 0.15406 nm gives Z−σ = 28.083292, so σ = 29 − 28.083 = 0.917 — nearly the clean unit the vacancy model guessed. For molybdenum the measured 0.07107 nm gives Z−σ = 41.347480, so σ = 42 − 41.347 = 0.653 — further from the unit. The screening electron is not a fixed curtain of exactly one charge unit; how much it shields depends on Z, on the orbit shapes, and on how the two K electrons and the falling electron arrange their mutual repulsion." },
    { kind: 'para', text: "The same honesty explains the register's loud last row. At tungsten (Z = 74) the σ = 1 model sells 0.022800 nm against 0.020901 nm measured — a nine percent overshoot, and the deviation has grown steadily down the table: +0.4% at iron, +0.6% at copper, +1.7% at molybdenum, +2.4% at silver, +9% at tungsten. Two causes carry the blame, and both are physics rather than scandal. First, the inner orbits of a high-Z atom are fast — a sizeable fraction of light speed — and relativistic corrections shift the levels in ways the non-relativistic vacancy model never heard of. Second, a single fixed σ was always an approximation: the screening charge is shared among electrons whose response changes with Z. The model bends; the bending is named." },
    { kind: 'callout', tone: 'warn', title: 'A ladder, not a last word', text: "Examination papers love Moseley's law in its clean σ = 1 form, and for good reason: it is the fastest address system in atomic physics. But never sell it as exact. The honest statement has three clauses — the line is straight, the slope is a = 4.96727×10⁷ √Hz, and the deviations grow with Z (+0.6% at Cu, +1.7% at Mo, +9% at W) for the two named reasons. An answer that quotes the law without its caveat is half an answer." },
    { kind: 'para', text: "Working physics copes the way the register suggests: the model interpolates, the measured tables decide. Between neighbours of similar Z the σ = 1 law predicts wavelengths to a few percent — splendid for designing a hunt, as Copenhagen's hafnium scan showed. At the high-Z end the model's λ is a starting bid and the measured print is the closing price. This division of labour is not a weakness of Moseley's law; it is the normal posture of every good approximate law in physics, from the Bohr ladder of chapter 3 to the efficiency ledger of lesson 4.1 — the clean form gets you there, the honest register keeps you honest." },

    { kind: 'heading', text: 'X Rays as Element Detective: XRF Today' },
    { kind: 'para', text: "Turn the whole chapter around and the K-alpha line becomes a tool instead of a datum. X-ray fluorescence — XRF — fires X rays (or an electron beam) at a sample, knocks inner-shell electrons out of whatever atoms are there, and watches the vacancies fill: every filled K vacancy ships a K-alpha photon at the element's own fingerprint energy. The spectrometer reads those energies, and the energies name the elements, because the Moseley law behind them is one-to-one. No chemistry is destroyed — the sample is read, not consumed — and the reading needs no reference standard beyond the pinned register itself: 8.05 keV says copper, 17.48 keV says molybdenum, 22.16 keV says silver, 59.32 keV says tungsten. The XRF fingerprint spectrum below draws the four flagship energies on one axis — the whole detective kit in one picture." },
    { kind: 'figure', caption: 'The XRF fingerprint: four K-alpha spikes on the energy axis — Cu at 8.05 keV, Mo at 17.48 keV, Ag at 22.16 keV, W at 59.32 keV. An unknown sample\'s peak energies name its elements directly, the same census Moseley ran by hand now running in a portable box.', svg: m4FFig4() },
    { kind: 'para', text: "The reading method is three steps and a lifetime of practice. Measure the peak energies of the fluoresced spectrum; match each energy against the pinned K-alpha register (the table and the figure above); name the elements, using the K-beta companions as confirmation when the case needs it — tungsten's Kα at 59.32 keV comes with its Kβ at 67.244 keV, ratio 1.1336, a two-line signature harder to fake than any single line. Why inner-shell lines and not visible light? Because chemistry owns the outer electrons — molecular bonds shift visible lines by amounts that blur identity — while the K shell sits so deep inside that its frequencies answer to the nucleus alone. The fingerprint is literally nuclear." },
    { kind: 'list', items: [
      'Cu Kα = 8.05 keV — the copper fingerprint; the model face of lesson 4.3 sells it as 8.0001 keV, the +0.6% honest gap.',
      'Mo Kα = 17.48 keV — the molybdenum fingerprint; measured λ = 0.07107 nm, the line whose neighbourhood ringed technetium.',
      'Ag Kα = 22.16 keV — the silver fingerprint; measured λ = 0.05608 nm, the +2.4% row of the register.',
      'W Kα = 59.32 keV — the tungsten fingerprint, with Kβ = 67.244 keV alongside (ratio 1.1336); the +9% row that names the model\'s honest end.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson pays', text: "Expect exam-style items in four shapes: a direct Moseley-law compute (√ν = a(Z−σ) with a = 4.96727×10⁷ √Hz), a σ back-solve from a measured λ (Cu 0.917, Mo 0.653), a statement pair on the argon–potassium and cobalt–nickel corrections, and a fingerprint identification from an XRF energy (17.48 keV → Mo, 59.32 keV → W, with Kβ 67.244 keV as the companion check). The gap predictions are the advanced paper's favourite: know λ = 0.0689 nm for Z = 43, 0.0241 nm for Z = 72 and 0.0222 nm for Z = 75, and the years 1923, 1925 and 1937 attached to hafnium, rhenium and technetium. Every numerical here is exam-style unless stated otherwise; none is from an official paper." },

    { kind: 'heading', text: "Gallipoli 1915 and the Method's Legacy" },
    { kind: 'para', text: "The census had barely stopped growing when the war took its author. Moseley enlisted despite the protests of the men of science who knew precisely what the army would be losing, and in August 1915 he landed at Gallipoli with the British forces; he was killed there on the 10th of that month, aged 27. Rutherford — who had tried to keep him out of the infantry — grieved him as the most talented student the Manchester laboratory had trained, and the verdict has never been overturned: in two years of work the young man had settled the periodic table's architecture, predicted four elements, and armed every later spectroscopist with the cleanest law in atomic physics. What he might have done with the quantum mechanics of the 1920s is one of physics' oldest what-ifs." },
    { kind: 'callout', tone: 'historical', title: 'The method outlives the man', text: "Gallipoli, 1915: the campaign that cost Moseley his life also fixed his legacy in place. The Z-census he began was completed within a decade — hafnium in 1923, rhenium in 1925, and the reactor era filling the rest — and every completion ran on his instrument: measure the K-alpha wavelength, read the rung, name the element. The 27-year-old's two-year method became permanent furniture of physics, chemistry and materials science alike." },
    { kind: 'para', text: "The legacy is easy to list because it is everywhere. Atomic number is now chemistry's own index — the periodic table on every laboratory wall is Moseley's table, ordered by Z. Crystallography grew from the same spectrometer craft: monochromatic K-alpha beams (copper's and molybdenum's above all) became the standard lamps of X-ray diffraction, the technique that read DNA's helix and a century of crystal structures. Materials analysis runs on XRF — mining cores, archaeological bronzes, forensic swabs, art forgeries, all read by the same fingerprint logic. And the deepest legacy is the idea itself: that a physical measurement of the atom's interior can outrank human bookkeeping, and hand the sciences their own dictionary." },
    { kind: 'para', text: "The chapter closes where the census began, with the numbers straight. One slope — a = 4.96727×10⁷ √Hz — through about forty elements; one correction — Z over weight — at two famous pairs; four rings — 43, 61, 72, 75 — sold and paid; one honest register of drift, named and never hidden; and one modern harvest — XRF — that turns the whole apparatus into a hand-held instrument. The X ray began this chapter as a mystery of production and ends it as the element's own signature: the count of protons, read out in photons." },
    { kind: 'terms', items: [
      { term: 'X-ray fluorescence (XRF)', def: 'The technique of reading a sample\'s elements from the K-alpha (and K-beta) photon energies emitted when X rays knock out inner-shell electrons. The fingerprint energies — Cu 8.05, Mo 17.48, Ag 22.16, W 59.32 keV — name the elements one-to-one.' },
      { term: 'Technetium', def: 'Element 43, predicted by the ring on the Moseley line and first made artificially in 1937 — the first man-made element, its K-alpha measured near 18.4 keV against the model\'s 18.00 keV face.' },
      { term: 'Hafnium', def: 'Element 72, found in 1923 by Coster and de Hevesy in Bohr\'s Copenhagen laboratory by X-ray scanning ores for the fingerprint the Z = 72 ring sold — λ(Kα) model 0.024103 nm. Named after Copenhagen itself.' },
      { term: 'The Z-census', def: 'The completed assignment of every integer Z to an element — the programme Moseley\'s straight line launched. The four rings were its last empty rungs, each filled by the method that ringed it.' },
    ] },
    { kind: 'formula', name: "Moseley's law", latex: '\\sqrt{\\nu} = a\\,(Z-\\sigma), \\qquad a = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}', note: 'the K-alpha straight line: ν = c/λ from the measured wavelength, Z the atomic number, σ ≈ 1 the screening constant (back-solved 0.917 at Cu, 0.653 at Mo)' },
    { kind: 'formula', name: 'The slope from the pinned constants', latex: 'a = \\sqrt{\\tfrac{3}{4} R_{\\infty} c} = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}', note: 'one square root: 0.75 × 3.289841960×10¹⁵ Hz = 2.4674×10¹⁵, whose square root is the shared slope of every K-alpha rung' },
    { kind: 'formula', name: 'The K-alpha energy model', latex: 'E_{K\\alpha} = \\tfrac{3}{4} \\times 13.605693\\,(Z-1)^2\\ \\text{eV}', note: 'the vacancy model behind the law; Cu (Z = 29) sells 8.000148 keV against 8.0478 keV measured — the +0.6% honest gap' },
    { kind: 'formula', name: 'The prediction recipe', latex: '\\lambda(Z) = \\frac{c}{\\left[a\\,(Z-1)\\right]^2}', note: 'the ring\'s price tag: λ = 0.068879 nm at Z = 43, 0.024103 nm at Z = 72, 0.022188 nm at Z = 75 — quoted with the high-Z caveat' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The discovery the Moseley plot sold was that an element\'s address in the periodic table is fixed by',
        options: [
          'its atomic weight, as the balance room measures it',
          'its atomic number Z — the count of positive charges in its nucleus',
          'the alphabetical order of its chemical symbol',
          'its place in the historical order of discovery',
          'the density of its solid form',
        ],
        answer: 1,
        explain: 'The straightness of √ν against Z showed that one count — the nuclear charge — orders the elements: argon (Z = 18) precedes potassium (Z = 19) and cobalt (27) precedes nickel (28) however the weight scale leans. The weight option fails because the weight scale inverts exactly those pairs; alphabetical order, discovery order and density have nothing to do with the K-alpha frequency, which listens to the nucleus alone.',
      },
      {
        q: 'In Moseley\'s law √ν = a(Z−σ), the screening constant σ for K-alpha lines comes out near 1 because',
        options: [
          'the electron falling into the K vacancy sees the nucleus screened by about one K-shell charge — its fallen neighbour',
          'one proton is permanently missing from the nucleus',
          'the whole L shell screens the nucleus by one full unit',
          'σ counts the atomic-weight deficit of the element',
          'the X-ray photon loses one unit of charge in flight',
        ],
        answer: 0,
        explain: 'The hydrogenic read of lesson 4.3: a K vacancy leaves exactly ONE other K electron in the shell, and that neighbour screens about one unit of the nuclear charge from the electron falling in — so the faller sees Z−1 and σ ≈ 1. The nucleus keeps all its protons; the L shell sits too far out to screen a K jump by a whole unit; σ has nothing to do with weight; and photons carry no charge.',
      },
      {
        q: 'On the measured Moseley plot the K-alpha rungs run unbroken from Z = 44 (ruthenium) up to Z = 72 (hafnium) except for one hole. The missing element was',
        options: [
          'technetium, Z = 43',
          'rhenium, Z = 75',
          'promethium, Z = 61',
          'hafnium, Z = 72',
          'none — the span was complete from the start',
        ],
        answer: 2,
        explain: 'Between Z = 44 and Z = 72 the only ringed hole sits at Z = 61 — promethium, which kept its secret longest and was tracked down only in the reactor era. Technetium (43) and rhenium (75) lie outside that span, and hafnium is the span\'s upper endpoint, not a hole inside it; the span was NOT complete, which is precisely why the ring was a prediction.',
      },
      {
        q: 'An XRF spectrometer fires X rays at an unknown alloy and records a strong K-alpha line at 59.32 keV. The element responsible is',
        options: [
          'copper — its Kα sits at 8.05 keV',
          'molybdenum — its Kα sits at 17.48 keV',
          'tungsten — its Kα sits at 59.32 keV',
          'silver — its Kα sits at 22.16 keV',
          'the line is too hard for XRF to name',
        ],
        answer: 2,
        explain: 'The fingerprint register is one-to-one: 59.32 keV is the pinned W K-alpha energy, confirmable by its K-beta companion at 67.244 keV (ratio 1.1336). Copper, molybdenum and silver each own their own pinned energies — 8.05, 17.48 and 22.16 keV — and nothing about 59.32 keV is beyond XRF; it is one of the standard hard-element fingerprints.',
      },
      {
        q: 'The σ = 1 model predicts tungsten\'s K-alpha wavelength 9% long. The honest account of the drift is',
        options: [
          'tungsten\'s K shell holds three electrons, screening two units',
          'the slope a itself grows with Z',
          'the L shell empties out at high Z',
          'X rays slow down in air and shift the measured print',
          'relativistic effects in the fast inner orbits, plus the failure of one fixed screening constant',
        ],
        answer: 4,
        explain: 'At Z = 74 the inner-shell electrons move at a sizeable fraction of light speed, so relativistic corrections shift the levels; and the screening is no longer exactly one clean unit — the back-solved σ drifts (0.917 at Cu, 0.653 at Mo). Option 1 invents a third K electron; a is a pinned constant of nature; the L shell does not empty; and air does not shift a spectrometer print. The deviations grow from +0.6% at Cu to +1.7% at Mo to +9% at W — named, never hidden.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: "State Moseley's law in words and in symbols, naming what each symbol in the law carries.",
          solution: [
            'Sol. Split the words from the symbols.',
            'Take the words: the square root of the K-alpha frequency grows in a straight line with the element\'s atomic number — one line through about forty elements, found in 1913–14.',
            'Now, the symbols: √ν = a(Z−σ), where ν is the K-alpha frequency read from the measured wavelength through ν = c/λ, Z the atomic number, a the shared slope a = √(0.75·R∞·c) = 4.96727×10⁷ √Hz, and σ the screening constant.',
            'Now, the reading of σ: about 1 for K-alpha lines — the electron falling into the K vacancy sees the nuclear charge minus roughly one unit screened by its fallen K-shell neighbour.',
            'Hence the law: √ν = a(Z−σ) — one straight line whose slope is a shared constant of nature and whose only per-element freedom is the small screening offset.',
          ],
          answer: '√ν = a(Z−σ): ν = c/λ from the measured K-alpha wavelength, Z the proton count, a = 4.96727×10⁷ √Hz the shared slope, σ ≈ 1 the screening constant',
        },
        {
          q: 'Compute √ν and then ν for the copper K-alpha line on the σ = 1 model (Z = 29, a = 4.96727×10⁷ √Hz).',
          solution: [
            'Sol. Split the rung arithmetic from the square.',
            'Take the rung: Z−σ = 29−1 = 28, so √ν = a·28 = 4.96727×10⁷ × 28 = 1.3908×10⁹ √Hz.',
            'Now, square it: ν = (1.3908×10⁹)² = 1.93×10¹⁸ Hz — the engine pins the same product, computed unrounded from R∞·c, at 1.934478×10¹⁸ Hz.',
            'Check: copper\'s measured print is 0.15406 nm, which reads ν = c/λ = 1.946×10¹⁸ Hz — within 0.6% of the model square, the honest gap the register names.',
            'Hence the copper rung: √ν = 1.3908×10⁹ √Hz and ν = 1.93×10¹⁸ Hz on the σ = 1 model.',
          ],
          answer: '√ν(Cu) = 1.3908×10⁹ √Hz; ν = 1.93×10¹⁸ Hz (pinned model value 1.934478×10¹⁸ Hz)',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: "The line's hole at Z = 43 belonged to an element no one had seen. Use the σ = 1 model to predict its K-alpha wavelength, and compare with molybdenum's measured 0.07107 nm.",
          solution: [
            'Sol. Split the rung read from the neighbourhood check.',
            'Take the rung: Z−σ = 43−1 = 42, so √ν = a·42 = 2.0863×10⁹ √Hz and ν = 4.352×10¹⁸ Hz.',
            'Now, the wavelength: λ = c/ν = 2.9979×10⁸/4.352×10¹⁸ = 0.0689 nm — the engine pins the unrounded product at 0.068879 nm.',
            'Check the neighbourhood: 0.0689 nm sits just below molybdenum\'s 0.07107 nm at Z = 42 — exactly where a Z = 43 rung must land on the line.',
            'Hence the prediction λ = 0.0689 nm for the Z = 43 hole — paid off in 1937 when technetium, the first artificial element, matched it.',
          ],
          answer: 'λ(Z = 43, model) = 0.068879 nm ≈ 0.0689 nm — below Mo\'s 0.07107 nm, paid off by technetium',
          figures: [{ svg: m4FSolTc(), caption: 'The gap read for THIS solution: the Z = 43 rung ringed on the line between molybdenum (42) and ruthenium (44).' }],
        },
        {
          q: 'Argon and potassium confused the weight-ordered table; so did cobalt and nickel. State what Z does to both confusions, and why the K-alpha lines could see what balances could not.',
          solution: [
            'Sol. Split the two corrections from the seeing.',
            'Take the first pair: argon, Z = 18, precedes potassium, Z = 19, whatever the balance room says — argon\'s K-alpha rung sits below potassium\'s on the line.',
            'Now, the second pair: cobalt, Z = 27, precedes nickel, Z = 28, for the same reason — the lines fix the rungs and the rungs fix the order.',
            'Now, the seeing: a K-alpha frequency is set by the nuclear charge count alone, a number the X-ray spectrometer reads directly, while the weight scale mixes in neutrons and averages over isotopes — a blended decimal that can lean either way.',
            'Hence Z orders both pairs correctly, and the lines see the charge count that balances cannot.',
          ],
          answer: 'Ar (18) before K (19) and Co (27) before Ni (28) — the K-alpha lines read Z, the proton count, which no weight-scale averaging can shuffle',
        },
        {
          q: 'From the model energy E(Kα) = 0.75 × 13.6 × (Z−1)² eV, compute the copper K-alpha energy and compare with the measured 8.0478 keV.',
          solution: [
            'Sol. Split the model square from the honest gap.',
            'Take the rung: (Z−1)² = 28² = 784, so E = 0.75 × 13.6 × 784 eV = 8000 eV — the engine pins the unrounded product at 8.000148 keV.',
            'Now, the gap: (8.0478−8.0001)/8.0478 = 0.6% — the model sits 0.6% low, the same honest gap the wavelength face shows.',
            'Check the wavelength face: hc/E = 1239.84/8.0001 = 0.15498 nm on the model against 0.15406 nm measured — the two faces agree, as they must.',
            'Hence the copper model K-alpha: 8.00 keV against 8.0478 keV measured — a +0.6% gap, small and real.',
          ],
          answer: 'E(Cu Kα, model) = 8.000148 keV ≈ 8.00 keV vs 8.0478 keV measured — the +0.6% honest gap',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Hafnium filled the hole at Z = 72. Predict its K-alpha wavelength on the σ = 1 model, and state who paid the prediction off and where.',
          solution: [
            'Sol. Split the rung read from the payoff.',
            'Take the rung: Z−σ = 72−1 = 71, so √ν = a·71 = 3.5268×10⁹ √Hz and ν = 1.244×10¹⁹ Hz.',
            'Now, the wavelength: λ = c/ν = 2.9979×10⁸/1.244×10¹⁹ = 0.0241 nm — the engine pins the product at 0.024103 nm.',
            'Now, the payoff: in 1923 Dirk Coster and George de Hevesy, working in Bohr\'s Copenhagen laboratory, X-ray-scanned candidate ores, found the matching fingerprint and named element 72 hafnium, after Copenhagen\'s Latin name.',
            'Check the energy face: hc/λ = 1239.84/0.024103 = 51.44 keV on the model, with the measured K-alpha near 54.6 keV — the familiar high-Z gap, honest and named.',
            'Hence hafnium\'s ring predicted λ = 0.024103 nm ≈ 0.0241 nm, and Copenhagen paid the prediction in 1923.',
          ],
          answer: "λ(Hf Kα, model) = 0.024103 nm ≈ 0.0241 nm (51.44 keV model face) — found 1923 by Coster and de Hevesy in Bohr's Copenhagen lab",
        },
        {
          q: 'Rhenium filled the hole at Z = 75 in 1925. Predict its K-alpha wavelength on the σ = 1 model, and say what the model\'s track record at neighbouring Z warns about the prediction.',
          solution: [
            'Sol. Split the rung read from the drift remark.',
            'Take the rung: Z−σ = 75−1 = 74, so √ν = a·74 = 3.6758×10⁹ √Hz and ν = 1.351×10¹⁹ Hz.',
            'Now, the wavelength: λ = c/ν = 2.9979×10⁸/1.351×10¹⁹ = 0.0222 nm — the engine pins the product at 0.022188 nm.',
            'Now, the drift remark: at Z = 74 the same model already runs 9% long on tungsten (0.022800 against 0.020901 nm measured), so a Z = 75 prediction carries a same-size warning label — the model interpolates, the measured print decides.',
            'Hence the Z = 75 prediction λ = 0.022188 nm ≈ 0.0222 nm, quoted with the honest high-Z caveat.',
          ],
          answer: "λ(Re Kα, model) = 0.022188 nm ≈ 0.0222 nm — with the +9%-class high-Z caveat inherited from the tungsten row",
        },
        {
          q: "Molybdenum's measured K-alpha wavelength is 0.07107 nm. Back-solve the screening constant σ for molybdenum from the law √ν = a(Z−σ).",
          solution: [
            'Sol. Split the measured frequency from the back-solve.',
            'Take the measured frequency: ν = c/λ = 2.9979×10⁸/7.107×10⁻¹¹ m = 4.219×10¹⁸ Hz, so √ν = 2.054×10⁹ √Hz.',
            'Now, the rung: Z−σ = √ν/a = 2.054×10⁹/4.96727×10⁷ = 41.347.',
            'Now, the screening: σ = 42 − 41.347 = 0.653 — the engine pins the same back-solve at Z−σ = 41.347480.',
            'Check against the model face: the σ = 1 wavelength 0.072279 nm runs 1.7% long against the measured 0.07107 nm — the same story as σ below 1, the faller seeing a bit more charge than Z−1.',
            'Hence molybdenum\'s screening: σ = 0.653.',
          ],
          answer: 'σ(Mo) = 42 − 41.347 = 0.653 — the model\'s 0.072279 nm runs 1.7% long because the true screening is less than one unit',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: "Copper's measured K-alpha wavelength is 0.15406 nm. Back-solve Z−σ and then σ for copper, and compare with molybdenum's σ = 0.653.",
          solution: [
            'Sol. Split the measured frequency from the subtraction.',
            'Take the measured frequency: ν = c/λ = 2.9979×10⁸/1.5406×10⁻¹⁰ m = 1.946×10¹⁸ Hz, so √ν = 1.3950×10⁹ √Hz.',
            'Now, the rung: Z−σ = √ν/a = 1.3950×10⁹/4.96727×10⁷ = 28.083.',
            'Now, the screening: σ = 29 − 28.083 = 0.917 — the engine pins the back-solve at Z−σ = 28.083292.',
            'Check the comparison: copper\'s σ = 0.917 sits close to the clean 1 while molybdenum\'s 0.653 sits further off — the screening constant is not one fixed number, and the drift is part of the honest register.',
            'Hence copper\'s back-solve: Z−σ = 28.083 and σ = 0.917.',
          ],
          answer: 'Z−σ = 28.083 → σ = 29 − 28.083 = 0.917 — near the clean 1, against molybdenum\'s 0.653',
          figures: [{ svg: m4FSolSigma(), caption: "The back-solve read for THIS solution: copper's measured λ places the rung at Z−σ = 28.083, an offset of 0.917 from the σ = 1 model rung at 28.000." }],
        },
        {
          q: 'On the measured Moseley plot the K-alpha rungs run unbroken from Z = 44 (ruthenium) to Z = 72 (hafnium) except for one hole. Name the missing Z, the element that owns it, and why the line could say so much about an element nobody had ever held.',
          solution: [
            'Sol. Split the count from the claim.',
            'Take the count: the integers from 44 to 72 each carry a measured K-alpha rung except one — the ringed hole at Z = 61, flanked on both sides by measured rungs.',
            'Now, the name: Z = 61 is promethium — the hole that stayed unfilled longest, tracked down only in the reactor era.',
            'Now, the claim: the line turns a missing rung into a prediction — the hole\'s K-alpha wavelength follows from the same straight law, so the element\'s fingerprint was on file before the element was.',
            'Hence the hole: Z = 61, promethium — a fingerprint sold by the line, cashed decades later.',
          ],
          answer: 'Z = 61 — promethium, the reactor-era holdout; the line sold its fingerprint before anyone held the element',
        },
        {
          q: 'From the honest register, quote the σ = 1 model deviations for copper, molybdenum and tungsten, and state the trend with Z together with its two named causes.',
          solution: [
            'Sol. Split the three quotes from the trend.',
            'Take the register: copper\'s model λ = 0.154977 nm against 0.15406 nm measured — +0.6%; molybdenum\'s 0.072279 against 0.07107 — +1.7%; tungsten\'s 0.022800 against 0.020901 — +9%.',
            'Now, the trend: the deviation grows with Z, from under a percent at copper to nine percent at tungsten — the σ = 1 ladder bends at the high-Z end.',
            'Now, the causes, named honestly: relativistic corrections to the fast inner orbits, and the failure of one fixed screening constant — the back-solved σ drifts from 0.917 at copper to 0.653 at molybdenum.',
            'Check the direction: at every row the model wavelength runs long — the model frequency falls short — so the true lines sit at harder photons than the model sells.',
            'Hence the trend +0.6% → +1.7% → +9% with Z, caused by relativity and drifting screening — named, never hidden.',
          ],
          answer: 'Cu +0.6%, Mo +1.7%, W +9% — growing with Z, from relativistic corrections and the drift of σ away from a fixed value',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — An XRF read of an unknown sample shows its dominant K-alpha line at 17.48 keV. Name the element, quote the fingerprint energies it competes with, and read the spectrum.',
          solution: [
            'Sol. Split the identification from the fingerprint table.',
            'Take the pinned table: Cu Kα = 8.05 keV, Mo Kα = 17.48 keV, Ag Kα = 22.16 keV, W Kα = 59.32 keV.',
            'Now, the match: 17.48 keV is molybdenum\'s fingerprint exactly — the sample carries Mo.',
            'Check the neighbours: the nearest competing fingerprints sit at 8.05 and 22.16 keV, far enough away that the read is unambiguous.',
            'Hence the element is molybdenum — the fingerprint energy names it, the same way Moseley named forty elements by hand.',
          ],
          answer: '17.48 keV → molybdenum (Mo Kα); the neighbouring fingerprints are Cu 8.05 keV and Ag 22.16 keV',
          figures: [{ svg: m4FSolXRF(), caption: 'The identify read for THIS solution: the 17.48 keV peak dominant against faint Cu, Ag and W fingerprints — molybdenum, named by its K-alpha energy.' }],
        },
        {
          q: 'exam-style — A second sample fluoresces at 59.32 keV, with a weaker companion line at 67.244 keV. Name the element and verify the pair against the Kβ/Kα ratio.',
          solution: [
            'Sol. Split the identification from the companion check.',
            'Take the table: 59.32 keV is the pinned W K-alpha fingerprint — the sample carries tungsten.',
            'Now, the companion: 67.244 keV is the pinned W Kβ energy, the M→K transition riding above the L→K line.',
            'Now, the ratio check: 67.244/59.32 = 1.1336 — exactly the pinned Kβ/Kα ratio for tungsten, so the two lines move together as one element\'s signature.',
            'Hence the sample is tungsten: Kα = 59.32 keV with Kβ = 67.244 keV, ratio 1.1336 — a two-line confirmation, the luxury Moseley never had.',
          ],
          answer: 'tungsten — W Kα 59.32 keV with Kβ 67.244 keV, ratio 1.1336 confirming the single-element read',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research the ordering question: why does atomic number Z, read from K-alpha frequencies, beat atomic weight A as the key that orders the elements? Build the case from the straightness of the line, the pair-swaps and the isotopes.',
          solution: [
            'Sol. Split the three legs of the case.',
            'Take the straightness leg: √ν against Z forms one straight line through about forty elements — a law of one variable — while √ν against weight scatters, because the frequency listens to charge, not to mass.',
            'Now, the pair-swap leg: argon–potassium and cobalt–nickel invert on the weight scale but sit correctly on the Z rungs — Z orders, weight misorders.',
            'Now, the isotope leg: an element\'s weight is a bag average over isotopes — nuclei that share the proton count but not the neutron count — so the balance room can never supply a unique rung, while the charge count is one clean integer per element.',
            'Check the verdict against the holes: the line\'s rings at Z = 43, 61, 72 and 75 predicted missing elements — a prediction a weight key cannot define so sharply, since a weight gap is just a blank decimal.',
            'Hence Z wins on all legs: one straight law, the corrections, the isotope argument and the predictive rings — atomic number is the element\'s address.',
          ],
          answer: 'Z beats A: one straight law in Z alone, both weight-inversions corrected by Z, weight averaging over isotopes while Z stays a clean count, and only a Z-key defines predictive rings',
        },
        {
          q: 'Research the hafnium story: retell the chain from the ringed hole at Z = 72 to the 1923 discovery in Copenhagen, and say what the episode proved about the method.',
          solution: [
            'Sol. Split the chain from the verdict.',
            'Take the ring: Moseley\'s line ran unbroken up to Z = 71 and showed a hole at Z = 72 — an element with a predictable K-alpha wavelength and no owner.',
            'Now, the prediction: the σ = 1 model sold the hole a K-alpha wavelength of 0.024103 nm ≈ 0.0241 nm — the fingerprint to hunt for.',
            'Now, the hunt: in 1923 Dirk Coster and George de Hevesy, working in Bohr\'s Copenhagen laboratory, X-ray-scanned candidate ores and found the Z = 72 fingerprint; they named the element hafnium, after Copenhagen\'s Latin name.',
            'Check what it proved: the discovery was a prediction paid in full — an element found because its place on the line demanded it, not because anyone stumbled on it.',
            'Hence the hafnium episode proved the method\'s deepest claim: the Moseley plot is not a way to file what you have found — it is a way to know what you have not found yet.',
          ],
          answer: "hole at Z = 72 → predicted λ = 0.0241 nm → Coster and de Hevesy find hafnium in Copenhagen, 1923 — the line predicted an element and the element obeyed",
        },
      ] },
    ] },
  ],
}
