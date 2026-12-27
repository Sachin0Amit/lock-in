import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT C — lesson 4.3 "Characteristic Lines" (id mod-characteristic-lines,
 * export lessonMod4C). EXAM-GAP LANE RUN 52, Task 4-C2, modern-physics ch.4,
 * part file for the orchestrator to assemble into ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (116+ GREEN, run BEFORE any prose): the CODATA-2018
 * register (h = 6.62607015e-34 J·s, c = 2.99792458e8 m/s, e = 1.602176634e-19 C,
 * hc = 1239.841984 eV·nm, R_inf·c = 3.289841960e15 Hz, Ry = 13.605693 eV);
 * the S3 characteristic-line register — the hydrogenic K-alpha model
 * E_Ka = (3/4)·13.6·(Z−1)² eV with model values Cu 8.000148 keV /
 * 0.154977 nm, Mo 17.153378 keV / 0.072279 nm, Ag 0.057421 nm,
 * Fe 0.194404 nm, W 0.022800 nm; the measured register Cu 8.0478 keV /
 * 0.15406 nm, Mo 17.445363 keV / 0.07107 nm, Ag 22.108452 keV /
 * 0.05608 nm, Fe 0.193604 nm, W 59.3184 keV / 0.020901 nm; the honest
 * model-vs-measured deviations Cu +0.5966%, Mo +1.7007%, Ag +2.3912%,
 * W +9.0857%; the K-beta register W Kβ1 = 67.244 keV with ratio
 * 67.244/59.318 = 1.133643; the L-series model with sigma_L = 7.4 giving
 * W L-alpha model 0.147921 nm vs measured 0.14764 nm; the Moseley slope
 * a = sqrt(3/4·R_inf·c) = 4.967272e7 Hz^(1/2) with the back-solved
 * screenings Cu sigma = 0.916708 (Z−sigma = 28.083292) and
 * Mo sigma = 0.652520 (Z−sigma = 41.347480); the Moseley intercept
 * arithmetic a·28 = 1.39083616e9, a·41 = 2.03658152e9, a·46 = 2.28494512e9;
 * the threshold gate lam_min(17.5 kV) = 70.848113 pm against the Mo K-alpha
 * photon 17.48 keV = 70.929175 pm; the fingerprint table Cu 0.15406 nm /
 * 8.05 keV, Mo 0.07107 / 17.45, Ag 0.05608 / 22.11, W 0.02090 / 59.32.
 * Outline-pinned (seat C register, COMMON_SPEC §SEAT C): W K-edge 69.5 kV,
 * Ag K threshold 22.16 keV, Mo needs V > 17.5 kV.
 *
 * NOTATION: no caret in any plain field (Unicode superscripts only:
 * (Z−1)², 10⁻⁹, √ν, Hz½); SVG <text> plain with U+2212 minus; every TeX
 * command double-backslashed and only inside $...$; straight apostrophes.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Cpal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the vacancy, the wall
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Cfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Cr = (v: number): number => Math.round(v * 10) / 10

/* register constants the figure builders compute from (all engine-pinned) */
const m4Cc = 2.99792458e8 // speed of light m/s (CODATA-2018)
const m4CRinfC = 3.289841960e15 // R_inf·c in Hz (CODATA-2018)
const m4CaMose = 4.967272e7 // Moseley slope √(3/4·R_inf·c), Hz½

/* ------------------------------------------------------------------ */
/* m4C SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Ctxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Cpal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Cpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Cr(x)}" y="${m4Cr(y)}" font-family="${m4Cfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Cline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Cpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Cr(x1)}" y1="${m4Cr(y1)}" x2="${m4Cr(x2)}" y2="${m4Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Cdot = (x: number, y: number, color = m4Cpal.ink, r = 4): string =>
  `<circle cx="${m4Cr(x)}" cy="${m4Cr(y)}" r="${r}" fill="${color}"/>`

const m4Ccircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Cr(cx)}" cy="${m4Cr(cy)}" r="${m4Cr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Cr(x)}" y="${m4Cr(y)}" width="${m4Cr(w)}" height="${m4Cr(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Cpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Carrow = (x1: number, y1: number, x2: number, y2: number, color = m4Cpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Cline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Cr(x2)},${m4Cr(y2)} ${m4Cr(bx + px * 4.5)},${m4Cr(by + py * 4.5)} ${m4Cr(bx - px * 4.5)},${m4Cr(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon arrow — the X-ray quantum on its way out */
const m4Cphoton = (x1: number, y: number, x2: number, color: string, w = 2.2, zig = 7): string => {
  const n = Math.max(6, Math.round((x2 - x1) / 18))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y + (i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig))
    pts.push(`${m4Cr(x)},${m4Cr(yy)}`)
  }
  return m4Cpoly(pts, color, w)
}

/* the hydrogenic K-alpha model: lambda in nm from (Z−1)² — computed, not quoted */
const m4ClamModel = (Z: number): number => m4Cc / (0.75 * m4CRinfC * (Z - 1) * (Z - 1)) * 1e9

/* ------------------------------------------------------------------ */
/* m4C body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the shell-vacancy transition diagram */
const m4CFigShells = (): string => {
  const p: string[] = []
  // the depth axis: deeper rung = more tightly bound
  p.push(m4Carrow(70, 380, 70, 60, m4Cpal.green, 2.2))
  p.push(m4Ctxt(70, 46, 'deeper = more tightly bound', 12, m4Cpal.greenInk, 'start', '700'))
  // the three rungs: K deepest (red), L (amber), M (teal)
  p.push(m4Cline(130, 330, 430, 330, m4Cpal.red, 5))
  p.push(m4Cline(130, 200, 430, 200, m4Cpal.amber, 5))
  p.push(m4Cline(130, 95, 430, 95, m4Cpal.teal, 5))
  p.push(m4Ctxt(438, 334, 'K shell', 13, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(438, 204, 'L shell', 13, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(438, 99, 'M shell', 13, m4Cpal.teal, 'start', '700'))
  // the knock-out: incoming electron, ejected K electron, the vacancy
  p.push(m4Carrow(34, 396, 128, 338, m4Cpal.ink, 2.4))
  p.push(m4Ctxt(36, 412, 'incoming electron', 11.5, m4Cpal.ink, 'start', '700'))
  p.push(m4Carrow(146, 322, 84, 250, m4Cpal.red, 2.4))
  p.push(m4Ctxt(4, 236, 'K electron knocked out', 11.5, m4Cpal.red, 'start', '700'))
  p.push(m4Ccircle(146, 330, 7, m4Cpal.red, 2.2, m4Cpal.panel2))
  p.push(m4Ctxt(146, 356, 'the vacancy', 11, m4Cpal.red, 'middle', '700'))
  // the falls: L→K (Kα) and M→K (Kβ), plus the dashed M→L (Lα)
  p.push(m4Carrow(250, 194, 250, 322, m4Cpal.orange, 2.6))
  p.push(m4Ctxt(258, 262, 'Kα: L→K', 12.5, m4Cpal.orange, 'start', '700'))
  p.push(m4Carrow(330, 89, 330, 322, m4Cpal.amber, 2.6))
  p.push(m4Ctxt(338, 210, 'Kβ: M→K', 12.5, m4Cpal.amber, 'start', '700'))
  p.push(m4Carrow(386, 89, 386, 192, m4Cpal.tealInk, 1.8, '5 4'))
  p.push(m4Ctxt(394, 172, 'Lα: M→L', 11.5, m4Cpal.tealInk, 'start', '700'))
  // the photons each fall pays out
  p.push(m4Cphoton(262, 286, 415, m4Cpal.orange, 2.2, 6))
  p.push(m4Ctxt(410, 306, 'Kα photon — the L→K gap', 11.5, m4Cpal.orange, 'middle', '700'))
  p.push(m4Cphoton(342, 150, 500, m4Cpal.amber, 2.2, 6))
  p.push(m4Ctxt(480, 128, 'Kβ photon — the M→K gap', 11.5, m4Cpal.amber, 'middle', '700'))
  // the tungsten example panel
  p.push(m4Crect(560, 60, 272, 132, m4Cpal.panel, m4Cpal.sep, 1.6, 6))
  p.push(m4Ctxt(696, 88, 'a tungsten read (Z = 74)', 12.5, m4Cpal.greenInk, 'middle', '700'))
  p.push(m4Ctxt(696, 114, 'Kα = 59.32 keV', 12.5, m4Cpal.orange, 'middle', '700'))
  p.push(m4Ctxt(696, 140, 'Kβ = 67.244 keV', 12.5, m4Cpal.amber, 'middle', '700'))
  p.push(m4Ctxt(696, 166, 'Kβ sits 1.1336× above Kα', 12, m4Cpal.tealInk, 'middle', '700'))
  p.push(m4Ctxt(430, 408, 'the vacancy falls inward; every drop pays one photon whose energy is exactly that gap', 12.5, m4Cpal.greenInk, 'middle', '700'))
  return m4CsvgWrap(860, 430, 'The shell-vacancy diagram: an incoming electron knocks out a K electron, and L or M electrons fall into the vacancy, emitting the K-alpha or K-beta photon whose energy equals the shell gap', p)
}

/* body figure 2 — the Moseley plot: √ν vs Z with the σ = 1 line */
const m4CFigMoseley = (): string => {
  const X = (Z: number) => 90 + ((Z - 20) * 720) / 60
  const Y = (u: number) => 380 - (u * 320) / 4.2e9
  const sqnu = (lam_nm: number) => Math.sqrt(m4Cc / (lam_nm * 1e-9))
  const p: string[] = []
  // grids
  for (const u of [1e9, 2e9, 3e9, 4e9]) {
    p.push(m4Cline(X(20), Y(u), X(80), Y(u), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(20) - 8, Y(u) + 4, `${u / 1e9}`, 11.5, m4Cpal.teal, 'end'))
  }
  for (const Z of [20, 30, 40, 50, 60, 70, 80]) {
    p.push(m4Cline(X(Z), Y(0), X(Z), Y(4.2e9), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(Z), Y(0) + 18, `${Z}`, 11.5, m4Cpal.teal, 'middle'))
  }
  p.push(m4Carrow(X(20), Y(0), X(83), Y(0), m4Cpal.green, 2.2))
  p.push(m4Carrow(X(20), Y(0), X(20), Y(4.28e9), m4Cpal.green, 2.2))
  p.push(m4Ctxt(X(50), Y(0) + 40, 'atomic number Z', 13, m4Cpal.greenInk, 'middle', '700'))
  p.push(m4Ctxt(X(20) - 6, Y(4.1e9) - 8, '√ν (10⁹ Hz½)', 13, m4Cpal.greenInk, 'end', '700'))
  // the σ = 1 model line √ν = a(Z−1)
  p.push(m4Cline(X(20), Y(m4CaMose * 19), X(80), Y(m4CaMose * 79), m4Cpal.orange, 2.6))
  p.push(m4Ctxt(X(52), Y(m4CaMose * 51) - 16, 'the σ = 1 line: √ν = a(Z−1)', 12.5, m4Cpal.orange, 'start', '700'))
  p.push(m4Ctxt(X(52), Y(m4CaMose * 51) - 0, 'a = 4.96727×10⁷ Hz½', 11.5, m4Cpal.orange, 'start'))
  // the measured points (computed from the measured wavelengths)
  const pts: Array<[number, number, string]> = [
    [26, 0.193604, 'Fe'], [29, 0.15406, 'Cu'], [42, 0.07107, 'Mo'], [47, 0.05608, 'Ag'], [74, 0.020901, 'W'],
  ]
  for (const [Z, lam, name] of pts) {
    p.push(m4Cdot(X(Z), Y(sqnu(lam)), m4Cpal.red, 5))
    p.push(m4Ctxt(X(Z) + 5, Y(sqnu(lam)) - 12, name, 12, m4Cpal.red, 'start', '700'))
  }
  // the honest drift note
  p.push(m4Ctxt(X(24), 80, 'every measured point rides just above', 11.5, m4Cpal.tealInk, 'start', '700'))
  p.push(m4Ctxt(X(24), 96, 'the σ = 1 line — the screening', 11.5, m4Cpal.tealInk, 'start'))
  p.push(m4Ctxt(X(24), 112, 'constant σ is a shade under 1', 11.5, m4Cpal.tealInk, 'start'))
  p.push(m4Ctxt(X(78), 360, 'the straight line that ordered the elements (lesson 4.6 rings its holes)', 11.5, m4Cpal.amber, 'end', '700'))
  return m4CsvgWrap(860, 430, 'The Moseley plot: the square root of the K-alpha frequency against atomic number lies on the straight line root-nu equals a times Z minus one, with the measured points for iron, copper, molybdenum, silver and tungsten riding just above it', p)
}

/* body figure 3 — the λ_Kα vs Z decay curve with Cu/Mo/Ag/W marked */
const m4CFigLamVsZ = (): string => {
  const X = (Z: number) => 90 + ((Z - 20) * 720) / 60
  const Y = (lam: number) => 380 - (lam * 320) / 0.24
  const p: string[] = []
  for (const lam of [0.05, 0.1, 0.15, 0.2]) {
    p.push(m4Cline(X(20), Y(lam), X(80), Y(lam), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(20) - 8, Y(lam) + 4, lam.toFixed(2), 11.5, m4Cpal.teal, 'end'))
  }
  for (const Z of [20, 30, 40, 50, 60, 70, 80]) {
    p.push(m4Cline(X(Z), Y(0), X(Z), Y(0.24), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(Z), Y(0) + 18, `${Z}`, 11.5, m4Cpal.teal, 'middle'))
  }
  p.push(m4Carrow(X(20), Y(0), X(83), Y(0), m4Cpal.green, 2.2))
  p.push(m4Carrow(X(20), Y(0), X(20), Y(0.247), m4Cpal.green, 2.2))
  p.push(m4Ctxt(X(50), Y(0) + 40, 'atomic number Z', 13, m4Cpal.greenInk, 'middle', '700'))
  p.push(m4Ctxt(X(20) - 6, Y(0.24), 'λ_Kα (nm)', 13, m4Cpal.greenInk, 'end', '700'))
  // the model curve λ = c/(3/4·R∞c·(Z−1)²)
  const pts: string[] = []
  for (let Z = 23.6; Z <= 80.01; Z += 0.5) pts.push(`${m4Cr(X(Z))},${m4Cr(Y(m4ClamModel(Z)))}`)
  p.push(m4Cpoly(pts, m4Cpal.orange, 2.6))
  // the four fingerprint elements, measured values
  const marks: Array<[number, number, string]> = [
    [29, 0.15406, 'Cu 0.15406 nm'], [42, 0.07107, 'Mo 0.07107 nm'], [47, 0.05608, 'Ag 0.05608 nm'], [74, 0.020901, 'W 0.02090 nm'],
  ]
  for (const [Z, lam, label] of marks) {
    p.push(m4Cdot(X(Z), Y(lam), m4Cpal.red, 5))
  }
  p.push(m4Ctxt(X(29) + 12, Y(0.15406) + 20, 'Cu 0.15406 nm', 11.5, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(42) - 10, Y(0.07107) + 22, 'Mo 0.07107 nm', 11.5, m4Cpal.red, 'end', '700'))
  p.push(m4Ctxt(X(47) + 10, Y(0.05608) + 22, 'Ag 0.05608 nm', 11.5, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(74) - 12, Y(0.020901) + 22, 'W 0.02090 nm', 11.5, m4Cpal.red, 'end', '700'))
  // annotations
  p.push(m4Ctxt(X(62), 100, 'the (Z−1)⁻² collapse: one step up Z', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(X(62), 116, 'hardens the line fast — the curve', 11.5, m4Cpal.amber, 'start'))
  p.push(m4Ctxt(X(62), 132, 'plunges by more than a factor of 7', 11.5, m4Cpal.amber, 'start'))
  p.push(m4Ctxt(150, 30, 'model curve: the hydrogenic', 11.5, m4Cpal.orange, 'start', '700'))
  p.push(m4Ctxt(150, 46, '(Z−1)² prediction; the dots', 11.5, m4Cpal.orange, 'start'))
  p.push(m4Ctxt(150, 62, 'are the measured lines', 11.5, m4Cpal.orange, 'start'))
  return m4CsvgWrap(860, 430, 'The K-alpha wavelength against atomic number: the hydrogenic model curve falls as one over Z minus one squared, with the measured copper, molybdenum, silver and tungsten lines marked on and just above it', p)
}

/* body figure 4 — the model-vs-measured honest deviation bars */
const m4CFigDevBars = (): string => {
  const p: string[] = []
  const base = 340
  const H = (pct: number) => (pct / 10) * 250
  // grid + axis
  for (const pct of [2, 4, 6, 8, 10]) {
    p.push(m4Cline(110, base - (pct / 10) * 250, 810, base - (pct / 10) * 250, m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(102, base - (pct / 10) * 250 + 4, `${pct}%`, 11.5, m4Cpal.teal, 'end'))
  }
  p.push(m4Carrow(110, base, 820, base, m4Cpal.green, 2.2))
  p.push(m4Ctxt(460, 60, 'the model drifts — λ_model above λ_measured, as percent of measured', 13, m4Cpal.greenInk, 'middle', '700'))
  // the four bars
  const bars: Array<[number, number, string, string]> = [
    [180, 0.6, '+0.6%', 'Cu Z=29'], [370, 1.7, '+1.7%', 'Mo Z=42'],
    [560, 2.4, '+2.4%', 'Ag Z=47'], [750, 9.1, '+9.1%', 'W Z=74'],
  ]
  const colors = [m4Cpal.teal, m4Cpal.amber, m4Cpal.mid, m4Cpal.red]
  bars.forEach(([x, pct, lab, name], i) => {
    p.push(m4Crect(x - 55, base - H(pct), 110, H(pct), i === 3 ? m4Cpal.panel2 : m4Cpal.panel, colors[i], 2.2, 3))
    p.push(m4Ctxt(x, base - H(pct) - 12, lab, 13.5, colors[i], 'middle', '700'))
    p.push(m4Ctxt(x, base + 22, name, 12.5, m4Cpal.ink, 'middle', '700'))
  })
  p.push(m4Ctxt(460, base + 52, 'copper nearly pure hydrogenic · tungsten bends by 9% — relativistic K shells + imperfect screening', 12, m4Cpal.tealInk, 'middle', '700'))
  p.push(m4Ctxt(460, base + 74, 'the deviations are named, not hidden: the model is a first word, not the last', 11.5, m4Cpal.amber, 'middle', '700'))
  return m4CsvgWrap(860, 430, 'The honest deviation bars: the hydrogenic model wavelength sits above the measured K-alpha wavelength by 0.6 percent for copper, 1.7 for molybdenum, 2.4 for silver and 9.1 for tungsten', p)
}

/* svg wrapper with aria-label (kept as a function so every figure call site reads the same) */
function m4CsvgWrap(w: number, h: number, label: string, body: string[]): string {
  return m4Csvg(w, h, label, body)
}

/* ------------------------------------------------------------------ */
/* m4C solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the ladder read: which fall makes which line */
const m4CSolShells = (): string => {
  const p: string[] = []
  p.push(m4Cline(60, 140, 200, 140, m4Cpal.red, 4))
  p.push(m4Cline(60, 80, 200, 80, m4Cpal.amber, 4))
  p.push(m4Cline(60, 28, 200, 28, m4Cpal.teal, 4))
  p.push(m4Ctxt(208, 144, 'K', 12, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(208, 84, 'L', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(208, 32, 'M', 12, m4Cpal.teal, 'start', '700'))
  p.push(m4Carrow(110, 74, 110, 132, m4Cpal.orange, 2.4))
  p.push(m4Ctxt(120, 108, 'Kα', 12, m4Cpal.orange, 'start', '700'))
  p.push(m4Carrow(160, 34, 160, 132, m4Cpal.amber, 2.4))
  p.push(m4Ctxt(170, 84, 'Kβ', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(230, 120, 'M→K pays more than L→K:', 11.5, m4Cpal.greenInk, 'start', '700'))
  p.push(m4Ctxt(230, 136, 'Kβ is always the harder line', 11.5, m4Cpal.greenInk, 'start'))
  return m4Csvg(460, 170, 'The ladder read for this solution: L to K makes K-alpha, M to K makes K-beta, and the deeper fall always pays the harder photon', p)
}

/* solution figure — the Moseley back-solve: ringed Cu point on the line */
const m4CSolMoseley = (): string => {
  const X = (Z: number) => 60 + ((Z - 20) * 360) / 60
  const Y = (u: number) => 160 - (u * 120) / 4.2e9
  const sqnu = (lam_nm: number) => Math.sqrt(m4Cc / (lam_nm * 1e-9))
  const p: string[] = []
  p.push(m4Carrow(X(20), Y(0), X(84), Y(0), m4Cpal.green, 1.8))
  p.push(m4Carrow(X(20), Y(0), X(20), Y(4.2e9), m4Cpal.green, 1.8))
  p.push(m4Cline(X(20), Y(m4CaMose * 19), X(80), Y(m4CaMose * 79), m4Cpal.orange, 2.2))
  p.push(m4Ctxt(X(50), Y(0) + 18, 'Z', 11, m4Cpal.teal, 'middle'))
  p.push(m4Ctxt(X(22), Y(4.05e9), '√ν', 11, m4Cpal.teal, 'start'))
  p.push(m4Ccircle(X(29), Y(sqnu(0.15406)), 9, m4Cpal.red, 2.2))
  p.push(m4Cdot(X(29), Y(sqnu(0.15406)), m4Cpal.red, 4))
  p.push(m4Ctxt(X(29) + 12, Y(sqnu(0.15406)) + 16, 'Cu: Z−σ = 28.083', 11, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(29) + 12, Y(sqnu(0.15406)) + 30, '→ σ = 0.917', 11, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(56), Y(m4CaMose * 56) - 12, '√ν = a(Z−1)', 11, m4Cpal.orange, 'middle', '700'))
  return m4Csvg(460, 200, 'The Moseley back-solve for this solution: the measured copper point ringed against the sigma equals one line, whose horizontal offset reads 28.083 and gives sigma 0.917', p)
}

/* solution figure — the threshold gate for the Mo Kα photon */
const m4CSolGate = (): string => {
  const X = (lam: number) => 50 + ((lam - 70.6) * 360) / 0.8
  const p: string[] = []
  // forbidden zone left of the wall
  p.push(m4Crect(X(70.6), 66, X(70.85) - X(70.6), 26, m4Cpal.panel2, '', 0, 3))
  p.push(m4Ctxt(X(70.72), 84, 'forbidden: λ < λₘᵢₙ', 10.5, m4Cpal.red, 'middle', '700'))
  // the axis
  p.push(m4Carrow(X(70.6), 96, X(71.6), 96, m4Cpal.green, 2))
  for (const lam of [70.6, 70.8, 71.0, 71.2, 71.4]) {
    p.push(m4Cline(X(lam), 92, X(lam), 100, m4Cpal.teal, 1.4))
    p.push(m4Ctxt(X(lam), 114, `${lam.toFixed(1)}`, 10.5, m4Cpal.teal, 'middle'))
  }
  p.push(m4Ctxt(X(71.1), 134, 'wavelength (pm)', 11.5, m4Cpal.greenInk, 'middle', '700'))
  // the wall at 70.85 and the photon at 70.93 — honestly scaled
  p.push(m4Cline(X(70.85), 56, X(70.85), 96, m4Cpal.red, 2.4))
  p.push(m4Cdot(X(70.93), 80, m4Cpal.orange, 5))
  p.push(m4Ctxt(X(70.85), 46, 'λₘᵢₙ at 17.5 kV = 70.85 pm', 10.5, m4Cpal.red, 'middle', '700'))
  p.push(m4Ctxt(X(71.05), 66, 'Mo Kα: 70.93 pm', 10.5, m4Cpal.orange, 'middle', '700'))
  p.push(m4Ctxt(X(71.1), 158, 'the gate opens when the wall passes the photon', 11.5, m4Cpal.tealInk, 'middle', '700'))
  return m4Csvg(460, 175, 'The threshold gate for this solution: at 17.5 kilovolts the minimum wavelength is 70.85 picometres, just short of the 70.93 picometre molybdenum K-alpha photon, so the line is admitted', p)
}

/* solution figure — the W Kα/Kβ register bars with the 1.1336 ratio */
const m4CSolKbeta = (): string => {
  const p: string[] = []
  const scale = 5.6 // px per keV
  p.push(m4Crect(90, 36, 59.318 * scale, 30, m4Cpal.panel, m4Cpal.orange, 2))
  p.push(m4Ctxt(90 + 59.318 * scale + 8, 56, 'Kα = 59.318 keV', 12, m4Cpal.orange, 'start', '700'))
  p.push(m4Crect(90, 84, 67.244 * scale, 30, m4Cpal.panel2, m4Cpal.amber, 2))
  p.push(m4Ctxt(90 + 67.244 * scale + 8, 104, 'Kβ = 67.244 keV', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Cline(90, 126, 90 + 67.244 * scale, 126, m4Cpal.tealInk, 1.6, '4 4'))
  p.push(m4Ctxt(90 + 33.6 * scale, 146, 'Kβ/Kα = 67.244/59.318 = 1.1336', 12, m4Cpal.tealInk, 'middle', '700'))
  p.push(m4Ctxt(90, 20, 'the tungsten K register, to scale', 11.5, m4Cpal.greenInk, 'start', '700'))
  return m4Csvg(560, 165, 'The tungsten K register for this solution: the K-beta bar at 67.244 kiloelectronvolts is 1.1336 times the K-alpha bar at 59.318', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4C: Lesson = {
  id: 'mod-characteristic-lines',
  number: '4.3',
  title: 'Characteristic Lines',
  concepts: [
    'the K-vacancy cascade',
    'the characteristic lines Kα and Kβ',
    'the hydrogenic model E_Kα ≈ (3/4)·13.6·(Z−1)² eV',
    "Moseley's law √ν = a(Z−σ)",
    'the screening constants σ_K and σ_L',
    'the K-edge excitation threshold',
    'the element fingerprint table',
  ],
  objectives: [
    'tell the vacancy story: how a knocked-out K electron and the falling L and M electrons manufacture the Kα and Kβ photons',
    'derive the hydrogenic model E_Kα ≈ (3/4)·13.6·(Z−1)² eV, apply it at any Z, and quote its honest deviations from measurement',
    'use Moseley\'s law √ν = a(Z−σ) with a = 4.96727×10⁷ Hz½ and back-solve the screening constant σ from a measured wavelength',
    'run the Kβ register (W Kβ1 = 67.244 keV, Kβ/Kα = 1.1336) and the L-series model with σ_L = 7.4',
    'state the excitation-threshold rule and compute the gate voltage that admits a given K line into the beam',
    'read the Cu/Mo/Ag/W fingerprint table in both currencies — wavelength and photon energy — and convert between them',
  ],
  prerequisites: ['mod-production-register', 'mod-energy-level-arithmetic'],
  sources: ['codata-2018', 'hyperphysics-moseley', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Lesson 4.1 drew one spectrum and put two mechanisms on it: the smooth bremsstrahlung hill, and a handful of spikes standing on the hill at addresses no dial controls. Lesson 4.2 owned the hill — its cliff, its register, its split ledger. This lesson owns the spikes. A characteristic line is the target speaking in its own voice: while the continuum's hardest photon is set by the tube voltage alone, the spikes sit at wavelengths fixed by the target's atomic number, unchanged when you double the voltage, the current, or the cooling flow. That voltage-independence is the tell. A photon that ignores the dial must be paying out a difference of internal energy levels inside the target's own atoms — and the whole craft of this lesson is learning to read those differences, model them with a hydrogenic formula, straighten them into Moseley's line, and tabulate them into the fingerprint that identifies any element in any beam." },

    { kind: 'heading', text: 'The Vacancy Story' },
    { kind: 'para', text: "Start with the machinery of the spike. In a heavy atom the electrons are organised into shells by binding energy: the K shell (n = 1) holds the two tightest-bound electrons, the L shell (n = 2) the next eight, the M shell (n = 3) the next eighteen — the same n-ladder lesson 4.2's neighbour, the Bohr arithmetic of mod-energy-level-arithmetic, made physical. An incoming electron from the tube, carrying tens of keV, can do something no light interaction can: it can strike one of the two K electrons squarely enough to eject it from the atom entirely. The atom is now wounded — a vacancy sits in its deepest shell, and the atom carries a huge store of potential energy, because every electron above the hole is sitting on a rung far above an empty floor." },
    { kind: 'para', text: "The wound closes fast, and the closing pays. An L electron drops into the K vacancy, and the energy it gives up — the whole L-to-K binding-energy gap — leaves as one photon. That photon is the Kα line. Or an M electron, falling from one rung higher, drops into the same hole and pays the bigger M-to-K gap: that is the Kβ line, always the harder photon of the two. The falling electron does not choose to emit because it is pretty; it emits because the vacancy is a steep downhill and quantum mechanics charges a toll for every drop. The shell diagram below shows the whole story in one picture: the knock-out that creates the vacancy, the falls that fill it, and the photons each fall pays." },
    { kind: 'figure', caption: "The shell-vacancy diagram: an incoming tube electron knocks out a K electron and leaves a vacancy; an L electron falling in emits the Kα photon (the L→K gap), an M electron falling in emits the harder Kβ photon (the M→K gap), and an M→L fall pays the softer Lα line. The tungsten panel quotes the register: Kα = 59.32 keV, Kβ = 67.244 keV, ratio 1.1336.", svg: m4CFigShells() },
    { kind: 'para', text: "Read the diagram's economics closely, because every exercise in this lesson runs on it. The photon's energy is exactly the gap between the rungs the fall crosses — no more, no less — so the line's energy is a property of the atom's ladder, not of the electron that climbed it. The incoming tube electron merely opens the account; it does not set the price. Two consequences follow immediately. First, the same vacancy can be filled in several ways — by an L electron (Kα) or an M electron (Kβ) — so a K vacancy pays out a family of lines, the K series, all sharing one hole. Second, a vacancy in the L shell pays its own family: an M electron falling into an L hole emits an Lα photon, softer and longer-wavelength than any K line, because the L-to-M gap is far smaller than the K-to-L gap. The families stack: K series hardest, L series softer, M series softer still." },
    { kind: 'callout', tone: 'definition', title: 'Characteristic line — the formal statement', text: "A characteristic line is a spectral line emitted when an electron falls into a vacancy in an inner shell of a target atom; its photon energy equals the binding-energy difference of the two shells involved. The line is characteristic of the target element — its energy depends on the target's atomic number Z and on nothing else about the tube — and lines are named by the shell that fills the vacancy: Kα (L→K), Kβ (M→K), Lα (M→L)." },
    { kind: 'terms', items: [
      { term: 'the K shell', def: "The innermost electron shell (n = 1) of a heavy atom, holding two electrons bound by tens of keV in a heavy target — tungsten's K electrons sit deepest of all the elements used in X-ray work, which is why tungsten's lines are the hardest." },
      { term: 'the vacancy', def: "The empty seat left in an inner shell after an electron is ejected. The vacancy is the entire production licence for characteristic radiation: no vacancy, no line — which is why every K line carries a threshold voltage." },
      { term: 'the Kα line', def: "The photon emitted when an L electron falls into a K vacancy (L→K). The workhorse of X-ray crystallography: copper's Kα at 0.15406 nm is the most-used wavelength in the discipline's history." },
      { term: 'the Kβ line', def: "The photon emitted when an M electron falls into a K vacancy (M→K). Harder than Kα — the M rung sits further above K — but fainter, because M electrons are fewer and the fall less probable. For tungsten the register reads Kβ1 = 67.244 keV against Kα at 59.3184 keV, a ratio of 1.1336." },
      { term: 'the L series', def: "The family of lines paid when M (or higher) electrons fall into an L-shell vacancy. Softer than the K series by roughly an order of magnitude; tungsten's Lα line rides near 0.14764 nm, in the soft band the tube window and air preferentially eat." },
      { term: 'the fingerprint', def: "The set of line energies a target emits — Cu 8.05 keV, Mo 17.45 keV, Ag 22.11 keV, W 59.32 keV — as identity-fixing as a barcode. X-ray fluorescence spectroscopy is the industrial art of reading that barcode from the lines alone." },
      { term: 'the screening constant σ', def: "The correction that turns the bare hydrogenic formula into a working model: the falling electron does not see the full nuclear charge Z but roughly Z−σ, because the electrons left behind in the same inner shell screen one unit of charge. For K lines σ is a shade under 1; for L lines it is much larger." },
      { term: 'the K-edge', def: "The minimum photon energy (equivalently, tube voltage) that can eject a K electron at all — the price of creating the vacancy. K lines cannot exist below it, whatever the current: the factory that makes vacancies is shut." },
    ] },
    { kind: 'para', text: "One more piece of the story belongs here because examiners love it and physics demands it: the ejected K electron does not become a photon. It leaves as an electron, carrying its binding energy plus whatever share of the incoming electron's momentum it took — it joins the target's electron sea and, like every stopping electron, contributes to the continuum instead. The characteristic spike and the bremsstrahlung hill are thus made by different exits of the same entrance: the hill is the incoming electron's own braking payout; the spikes are the target's internal relighting, paid from binding-energy accounts that existed before the tube was switched on. That is why the spike addresses stand still while the hill shifts wholesale with every kilovolt." },

    { kind: 'heading', text: 'The Hydrogenic Model' },
    { kind: 'para', text: "The vacancy story names the mechanism; a model turns it into numbers. The question the model answers: given a target of atomic number Z, what energy should the Kα line carry? The falling electron is, just before the fall, bound in the L shell of an atom whose K shell is half-empty — one electron gone, one still in place. To a first approximation the falling electron sees a nucleus of charge Z with exactly one K electron in the way, screening one unit of charge. Its effective nuclear charge is therefore Z_eff ≈ Z−1, and the levels it occupies are the hydrogenic levels — the Bohr formula of mod-energy-level-arithmetic with Z−1 standing where hydrogen's 1 stands. The Kα photon is the difference between the n = 2 and n = 1 rungs of that scaled ladder." },
    { kind: 'derivation', title: 'The hydrogenic Kα energy from the Bohr ladder', statement: "Model the electron that falls into the K vacancy as hydrogenic with effective nuclear charge $Z_{eff} = Z - 1$: one K electron remains and screens one unit of the nuclear charge. Find the energy of the photon emitted in the $n = 2 \\to n = 1$ fall.", steps: [
      { label: 'The hydrogenic ladder', formula: 'E_n = -\\frac{13.6\\,Z_{eff}^2}{n^2}\\ \\text{eV}', explanation: "The Bohr levels scale as the square of the charge the electron sees. With one K electron screening one unit, the falling electron's ladder is hydrogen's multiplied by (Z−1)² — lesson 4.2's arithmetic wearing a heavier crown." },
      { label: 'The two rungs of the fall', formula: 'E_2 - E_1 = 13.6\\,Z_{eff}^2\\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right) = \\frac{3}{4}\\cdot 13.6\\,Z_{eff}^2\\ \\text{eV}', explanation: "The L→K gap is three quarters of the ladder's ground-scale — the same 3/4 that runs hydrogen's Lyman-α, now multiplied by (Z−1)². For bare hydrogen this factor gives 10.2 eV; for a tungsten ion it is amplified by 73²." },
      { label: 'Insert the screened charge', formula: 'E_{K\\alpha} \\approx \\frac{3}{4}\\cdot 13.6\\,(Z-1)^2\\ \\text{eV}', explanation: "One line, one screening assumption: Z_eff = Z−1 because exactly one K electron remains. Every number in the model register below is this formula evaluated at the target's Z." },
      { label: 'The frequency face', formula: '\\nu_{K\\alpha} = \\frac{3}{4}\\,R_\\infty c\\,(Z-1)^2', explanation: "Dividing by h trades the electron-volt form for the frequency form with R∞c = 3.289842×10¹⁵ Hz — the face Moseley plotted, because a spectrometer measures frequencies, not electron-volts." },
    ], result: "E_Kα ≈ (3/4)·13.6·(Z−1)² eV — the hydrogenic model of the Kα line. One screening electron, one squared charge, one 3/4 from the n = 2 → n = 1 gap." },
    { kind: 'equation', latex: 'E_{K\\alpha} \\approx \\frac{3}{4}\\cdot 13.6\\,(Z-1)^2\\ \\text{eV}, \\qquad \\nu_{K\\alpha} = \\frac{3}{4}\\,R_\\infty c\\,(Z-1)^2, \\tag{1}', note: "the model in both currencies. Evaluate the energy face at Cu (Z = 29): (3/4)·13.6·28² = 8.0001 keV. The measured value is 8.0478 keV — the model is close, and the model's error is honest and systematic, as the register below shows." },
    { kind: 'para', text: "Now hold the model against measurement — the register that keeps this lesson honest. For copper (Z = 29) the model gives E_Kα = 8.0001 keV, which converts to a wavelength of 0.15498 nm; the measured line sits at 0.15406 nm, 8.0478 keV. The model's wavelength is long by 0.6% — remarkably good for a one-argument formula. For molybdenum (Z = 42) the model gives 17.1534 keV, λ = 0.072279 nm, against a measured 17.4454 keV at 0.07107 nm: 1.7% long. For silver (Z = 47) the model wavelength is 0.057421 nm against 0.05608 measured: 2.4% long. And for tungsten (Z = 74) the model gives λ = 0.0228 nm against the measured 0.02090 nm — a full 9% long. The drift is not noise; it is the model's honest signature, growing with Z exactly as the physics of screening and relativity says it must." },
    { kind: 'table', caption: "The model-vs-measured register: the hydrogenic prediction E_Kα ≈ (3/4)·13.6·(Z−1)² eV against the measured Kα line, with the honest deviation of the model wavelength above the measured one", head: ['target (Z)', 'model λ_Kα (nm)', 'measured λ_Kα (nm)', 'measured E_Kα (keV)', 'honest deviation'], rows: [
      ['Fe (26)', '0.194404', '0.193604', '6.40', '+0.4%'],
      ['Cu (29)', '0.15498', '0.15406', '8.0478', '+0.6%'],
      ['Mo (42)', '0.072279', '0.07107', '17.4454', '+1.7%'],
      ['Ag (47)', '0.057421', '0.05608', '22.1085', '+2.4%'],
      ['W (74)', '0.0228', '0.02090', '59.3184', '+9%'],
    ] },
    { kind: 'para', text: "The deviation bars below make the drift visible at a glance: a low-Z row of nearly flat bars — copper's model is within a hair of pure hydrogenic behaviour — and then a climb, molybdenum at 1.7%, silver at 2.4%, tungsten standing a full 9% above its measurement. Two honest causes share the blame, and both strengthen as Z grows. Screening is imperfect: the surviving K electron does not cancel exactly one unit of charge, and the higher shells lean in too, so the effective charge is not precisely Z−1 — which is why Moseley's σ (next section) comes out just under 1 and varies from element to element. And relativity bends the ladder: in a Z = 74 field the K electrons move at a substantial fraction of c, their masses grow, the K rung sinks deeper than any non-relativistic formula allows, and the real gap — hence the real photon — hardens beyond the model's reach. The model is the first word on the Kα line, not the last; the honest deviations are part of the lesson, named rather than smoothed away." },
    { kind: 'figure', caption: "The model-vs-measured deviation bars: the hydrogenic model wavelength sits above the measured Kα wavelength by +0.6% (Cu), +1.7% (Mo), +2.4% (Ag) and +9% (W) — the drift grows with Z because screening and relativistic corrections both strengthen as the nucleus's charge deepens.", svg: m4CFigDevBars() },
    { kind: 'callout', tone: 'warn', title: 'Do not hide the drift', text: "A model that quotes Cu to 0.6% and W to 9% is not two models — it is one model with an honesty range. Never quote the hydrogenic Kα formula for tungsten to four figures as if it were exact, and never fudge a measured register to agree with the model. The engine of this chapter carries both columns — model and measured — and so should every solution: give the model value, give the measured value, name the gap. Exam mark schemes award the gap when they ask for a 'comment on the model'." },
    { kind: 'example', title: 'Run the model register: copper\'s Kα in energy and wavelength, model against measured', steps: [
      "Sol. Split the model evaluation from the measured comparison.",
      "Take the model at Z = 29: E_Kα = (3/4)·13.6·(29−1)² = (3/4)·13.6·784 = 8000.1 eV → the register's 8.0001 keV.",
      "Now, the model wavelength: λ = 1239.842/8.0001 = 0.15498 nm — the six-figure register value 0.154977 rounded to five.",
      "Now, the measured pair: λ = 0.15406 nm and E = 8.0478 keV — the model sits above the measured wavelength by (0.15498 − 0.15406)/0.15406 = +0.6%.",
      "Check the direction: the model being long in λ means it is soft in energy — imperfect screening lets the model's ladder run shallow; the real atom's gap is a little steeper.",
      "Hence the copper verdict: model 8.0001 keV / 0.15498 nm, measured 8.0478 keV / 0.15406 nm, honest deviation +0.6% — hydrogenic arithmetic surviving contact with a real atom to better than one percent.",
    ], answer: "model E_Kα = 8.0001 keV (λ = 0.15498 nm); measured 8.0478 keV (λ = 0.15406 nm); deviation +0.6%" },

    { kind: 'heading', text: "Moseley's Law" },
    { kind: 'para', text: "Henry Moseley, working in Rutherford's Manchester laboratory in 1913-14, did something more radical than model one line: he measured the Kα frequencies of a long run of elements and plotted the square root of the frequency against the element's place in the periodic table. The points fell on a straight line. That straightness is the deep content of the hydrogenic model — take equation (1)'s frequency face, ν ∝ (Z−1)², and square-root it: √ν ∝ (Z−1). Any law of the form (Z−1)² prints a straight line when you plot its square root, and Moseley's genius was to plot the form that makes the physics visible. His version allows the screening to be a parameter rather than a hardcoded 1: √ν = a(Z−σ), with a the slope and σ the screening constant the line's geometry hands back." },
    { kind: 'equation', latex: '\\sqrt{\\nu_{K\\alpha}} = a\\,(Z - \\sigma), \\qquad a = \\sqrt{\\tfrac{3}{4} R_\\infty c} = 4.96727\\times 10^{7}\\ \\text{Hz}^{1/2}, \\tag{2}', note: "Moseley's law for the K series. The slope a is fixed by nature — √(3/4·R∞c) = 4.96727×10⁷ Hz½ — while the screening σ is the line's horizontal offset, back-solved from each element's measured wavelength: Cu gives σ = 0.917, Mo gives σ = 0.653." },
    { kind: 'para', text: "The slope deserves a moment of respect, because it is not a fitted number: a = √(3/4·R∞c) = 4.96727×10⁷ Hz½, built from the Rydberg frequency that hydrogen's own spectrum fixes. Moseley's line therefore has one free parameter only — the offset σ — and that parsimony is what made his plot an instrument. Slide the σ = 1 line along the Z axis and it passes through the measured points; the slide distance IS the screening. The model intercepts are worth memorising in their own right: for copper the σ = 1 prediction is √ν = a×28 = 1.39084×10⁹ Hz½; for molybdenum a×41 = 2.03658×10⁹ Hz½; for silver a×46 = 2.28495×10⁹ Hz½. The measured points sit just above these — above, because the true screening is a shade under 1, pushing the effective charge up and the line's frequency with it." },
    { kind: 'para', text: "Back-solving σ is the law's daily work, and it is one square root. Take copper's measured Kα wavelength, 0.15406 nm: the frequency is ν = c/λ, so √ν = 1.39496×10⁹ Hz½ — then divide by a and the line reports Z−σ = 28.083, hence σ = 29 − 28.083 = 0.917. Run the same craft on molybdenum (λ = 0.07107 nm) and the line reports Z−σ = 41.347, so σ = 0.653. Two elements, two screenings, both under 1 — the surviving K electron screens slightly less than one full unit, and it screens less effectively in molybdenum than in copper. The Moseley plot below carries all of this at once: the σ = 1 line, the measured points for Fe, Cu, Mo, Ag and W riding just above it, and the drift that grows — gently — toward tungsten." },
    { kind: 'figure', caption: "The Moseley plot: √ν of the measured Kα lines against Z, on the straight line √ν = a(Z−1) with a = 4.96727×10⁷ Hz½. The Fe, Cu, Mo, Ag and W points ride just above the σ = 1 line — the back-solved screenings (Cu σ = 0.917, Mo σ = 0.653) measure exactly that lift.", svg: m4CFigMoseley() },
    { kind: 'callout', tone: 'insight', title: 'The line that ordered the elements', text: "Moseley's straight line did more than model Kα — it re-keyed the periodic table to atomic number. Arrange the elements by Z and every Kα lands on one line, gaps and all; arrange them by atomic weight (the 1913 standard) and the line kinks. Lesson 4.6 tells that story in full — the pair-swaps it fixed, the holes it rang at Z = 43, 61, 72, 75, the elements the holes predicted. Here, take the structural point: a two-parameter line (slope fixed, one screening offset) swallowed forty elements' worth of spectra. That is what plotting √ν instead of ν buys — the same trick as 4.2's inverse straight line, used this time to read charge instead of Planck's constant." },
    { kind: 'example', title: 'Model the silver line: the hydrogenic prediction against the measured 0.05608 nm', steps: [
      "Sol. Split the model ladder from the measured verdict.",
      "Take the model at Z = 47: E_Kα ≈ (3/4)·13.6·46² = (3/4)·13.6·2116 = 21590 eV ≈ 21.6 keV — the energy face, good to the precision the screening assumption earns.",
      "Now, the model wavelength from the frequency face: ν = (3/4)·R∞c·46² = (3/4)·3.289842×10¹⁵·2116, and λ = c/ν = 0.057421 nm — the register's six-figure model value.",
      "Now, the measured line: λ = 0.05608 nm (E = 22.1085 keV — the fingerprint table's 22.11 keV).",
      "Check the deviation: (0.057421 − 0.05608)/0.05608 = +2.4% — the model long in wavelength, the real line harder, the drift larger than copper's +0.6% and smaller than tungsten's +9%.",
      "Hence silver's verdict: model 0.057421 nm, measured 0.05608 nm, deviation +2.4% — the (Z−1)² ladder bending under Z = 47's growing screening and relativistic load.",
    ], answer: "model λ_Kα(Ag) = 0.057421 nm; measured 0.05608 nm; honest deviation +2.4%" },

    { kind: 'heading', text: 'The Kβ Register and the L-Series' },
    { kind: 'para', text: "One K vacancy, several payouts — the K series is not one line but a family, and the family's hardest member gets its own register. When an M electron (rather than an L electron) falls into the K hole, the fall crosses one extra rung and the photon comes out harder: for tungsten, Kβ1 carries 67.244 keV against Kα's 59.3184 keV. The ratio Kβ/Kα = 67.244/59.318 = 1.1336 is the register's cleanest entry — a dimensionless fingerprint that no tube setting can move. Intensities, though, run the other way: the Kβ spike is always the fainter of the two, because M electrons are fewer than L electrons and the M→K fall competes with other exits for the same vacancy. Crystallographers who want pure Kα radiation put a filter between target and beam tuned to eat Kβ preferentially — nickel foil for a copper target — one of the craft's oldest tricks, and a direct consequence of the ratio being fixed." },
    { kind: 'para', text: "Below the K series lies the L series, and its model repeats the hydrogenic trick with two changes. The fall is now M→L: in hydrogen language, n = 3 → n = 2, whose gap carries the factor (1/4 − 1/9) = 5/36 instead of 3/4. And the screening is far heavier: an L electron is screened by the entire K pair below it plus its L-shell partner, so the effective charge runs nearer Z−7.4 than Z−1. Back-solving the L series for tungsten hands over σ_L = 7.4, and the model then reads λ_Lα = 0.1479 nm for the measured 0.14764 nm — a miss of under two parts in a thousand, better than the K model manages at the same Z, because at the L rung the relativistic corrections that bend tungsten's K ladder are far milder. The Lα line is correspondingly soft: near 0.148 nm it sits in the band that air and tube windows eat, which is why the K lines dominate every practical beam even though the L series is always there." },
    { kind: 'equation', latex: 'E_{L\\alpha} \\approx \\frac{5}{36}\\cdot 13.6\\,(Z-\\sigma_L)^2\\ \\text{eV}, \\qquad \\sigma_L = 7.4\\ \\text{(back-solved for W)}, \\tag{3}', note: "the L-series model: the M→L gap carries 5/36 (the n = 3 → n = 2 hydrogenic factor) and the screening σ_L = 7.4. For tungsten it gives λ_Lα = 0.1479 nm against the measured 0.14764 nm — inside 0.2%." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: "The four moves examiners drill from the first half of this lesson: (1) name the fall — Kα is L→K, Kβ is M→K, Lα is M→L, and the photon's energy is the gap; (2) evaluate E_Kα ≈ (3/4)·13.6·(Z−1)² eV fast, and convert to λ with 1239.842/E(keV) nm; (3) quote the honest deviations — Cu +0.6%, Mo +1.7%, W +9% — when asked to 'comment on the model'; (4) run the Kβ ratio 1.1336 and the σ_L = 7.4 L-series check. Every exercise below is exam-style." },

    { kind: 'heading', text: 'The Excitation Threshold' },
    { kind: 'para', text: "A characteristic line has a birth certificate, and the continuum's wall signs it. To emit a Kα photon at all, the target must first possess a K vacancy — and vacancies are made by incoming electrons energetic enough to eject a K electron outright. Below that energy the whole K series is silent: there are L and M electrons aplenty, but no hole for any of them to fall into. This is the excitation threshold, and in tube language it is a voltage statement: the K lines of a target appear only when the tube voltage pushes the Duane-Hunt wall past the line's energy — lesson 4.2's gate, now working as the vacancy factory's switch." },
    { kind: 'para', text: "Read the gate on the chapter's working targets. Molybdenum's Kα photon carries 17.48 keV (λ = 70.93 pm), so the gate opens when λ_min drops below 70.93 pm — which happens at V = 17.48 kV, and comfortably by 17.5 kV, where the register's wall sits at 70.85 pm. Below 17.5 kV a molybdenum spectrum is pure continuum; above it, the 17.48 keV spike stands up out of the hill. Silver's threshold is pinned at 22.16 keV — push a silver-target tube past 22.16 kV and the 22.11 keV Kα line appears. Tungsten's K-edge sits at 69.5 kV, and the 69.5 kV number teaches the deepest point in this section: the edge (the full K binding energy, the price of the vacancy) is HIGHER than the Kα photon energy (59.32 keV, the K−L gap the fall pays). The vacancy costs the whole ladder depth; the photon only pays the top step. Every threshold in the register follows the same logic, and the list below gathers them." },
    { kind: 'list', items: [
      "Mo: the Kα line at 17.48 keV (70.93 pm) is admitted when V pushes λ_min below 70.93 pm — the gate opens at 17.48 kV, and the register's 17.5 kV row (λ_min = 70.85 pm) confirms it open.",
      "Ag: the K threshold is pinned at 22.16 keV; the fingerprint Kα line at 22.11 keV (0.05608 nm) appears just past it.",
      "W: the K-edge sits at 69.5 kV — the price of ejecting a K electron outright — while the Kα photon the vacancy later pays carries only 59.32 keV, the K→L step.",
      "The general rule: no vacancy, no line. A tube can run all year below its target's threshold and never emit one characteristic photon, no matter the filament current.",
      "The diagnostic flip side: seeing a target's Kα in a spectrum certifies that the tube voltage exceeded the K threshold — a one-line voltage audit hidden inside every recorded spectrum.",
    ] },
    { kind: 'formula', name: 'The hydrogenic Kα model', latex: 'E_{K\\alpha} \\approx \\frac{3}{4}\\cdot 13.6\\,(Z-1)^2\\ \\text{eV}', note: "one screening electron, one 3/4 gap factor: Cu → 8.0001 keV, Mo → 17.1534 keV; honest deviations +0.6% and +1.7% against measurement" },
    { kind: 'formula', name: "Moseley's law (K series)", latex: '\\sqrt{\\nu_{K\\alpha}} = a\\,(Z-\\sigma), \\quad a = 4.96727\\times 10^{7}\\ \\text{Hz}^{1/2}', note: "the straight line that ordered the elements; back-solved screenings Cu σ = 0.917, Mo σ = 0.653 — both a shade under the hardcoded 1" },
    { kind: 'formula', name: 'The threshold gate', latex: 'V_{\\text{gate}}(\\text{kV}) = E_{\\text{line}}(\\text{keV})', note: "a K line of energy E keV is admitted when the tube voltage first exceeds E kV — the identity E(keV) = V(kV) from lesson 4.2, now as the vacancy factory's switch" },

    { kind: 'heading', text: 'The Fingerprint Table' },
    { kind: 'para', text: "Everything in this lesson compresses into one table, and the table is the chapter's most-used page. Four targets, two currencies: the Kα wavelength a crystallographer diffracts with, and the Kα photon energy a fluorescence detector counts. The two columns are one division apart — λ = 1239.842/E — and the energies climb by factors that make each element unmistakable: copper's 8.05 keV, molybdenum's 17.45, silver's 22.11, tungsten's 59.32. No two targets share a fingerprint; a single good Kα read identifies the emitter. The decay-curve figure below shows the same register as geometry: the model's (Z−1)⁻² curve plunging through the four measured points, each sitting on — or a whisker above — the hydrogenic line, the +0.6% to +9% drift riding the curve's whole length." },
    { kind: 'table', caption: "The fingerprint table: the Kα register of the chapter's four working targets, in both currencies, with the Kβ companion where the register pins it (tungsten: Kβ1 = 67.244 keV, Kβ/Kα = 1.1336)", head: ['target', 'λ_Kα (nm)', 'E_Kα (keV)', 'the companion entry'], rows: [
      ['Cu (Z = 29)', '0.15406', '8.05', "crystallography's workhorse wavelength"],
      ['Mo (Z = 42)', '0.07107', '17.45', 'gate opens at 17.48 kV (17.5 kV wall: 70.85 pm)'],
      ['Ag (Z = 47)', '0.05608', '22.11', 'threshold pinned at 22.16 keV'],
      ['W (Z = 74)', '0.02090', '59.32', 'Kβ1 = 67.244 keV — ratio 1.1336'],
    ] },
    { kind: 'para', text: "The fingerprint table earns its name from what it lets you do backwards. Run a fluorescence measurement — blast an unknown sample with X-rays, watch it re-emit its own characteristic lines — and the Kα energy you count names the element: 17.45 keV out means molybdenum, 59.32 keV means tungsten, no chemistry required. Airport scanners, mining assayers, art conservators and archaeologists all run this one table in silicon. And the model curve underneath is what makes the identification robust rather than lucky: because the lines obey Moseley's straight line to within a few percent, a SINGLE measured Kα pins Z to within a unit or two even before the fine comparison — the line is calibrated by the very law this lesson derived. The decay-curve figure is the whole argument in one drawing." },
    { kind: 'figure', caption: "The decay curve: the hydrogenic model λ_Kα ∝ (Z−1)⁻² plunging from copper's 0.15406 nm to tungsten's 0.02090 nm, with the measured Cu, Mo, Ag and W points marked on and just above the curve — the fingerprint register as geometry, its honest drift riding the full length.", svg: m4CFigLamVsZ() },
    { kind: 'para', text: "From the above discussion, it follows that a characteristic line is a controlled accident with a price tag: a vacancy opened by one electron above threshold, paid off by another electron falling one rung-gap at a time, at energies the hydrogenic ladder predicts to within a drift the deviations table names honestly. The next lesson takes the same photons and bounces them off free electrons — Compton's craft — where the wavelength finally moves; lesson 4.6 takes Moseley's line and marches the periodic table along it. Between them they own everything this lesson's spikes make possible." },

    { kind: 'quiz', title: 'Self-check — the vacancy, the model, the line', items: [
      {
        q: 'A K-shell vacancy in a tungsten target is filled by an M electron falling in. Which line is emitted, and why is it harder than the photon an L-electron fall would pay?',
        options: [
          'an Lα photon — any electron falling into a K vacancy pays the same energy, so the name of the line does not depend on the rung of the falling electron',
          'a Kβ photon, but softer than Kα, because M electrons are more numerous than L electrons and their fall is the shallower one',
          'a Kα photon — the vacancy being in the K shell fixes the photon energy, whatever rung the falling electron starts from',
          'a Kβ photon, harder than Kα because the M rung sits further above the K vacancy than the L rung does, so the M→K fall pays a bigger gap',
          'no line at all — a single fall produces only continuous radiation; characteristic spikes need many electrons falling simultaneously',
        ],
        answer: 3,
        explain: 'The line is named by the rung the falling electron starts from: M→K is Kβ, and since the M rung sits further above the empty K seat than the L rung does, the fall pays the bigger gap — tungsten\'s register reads Kβ = 67.244 keV against Kα = 59.3184 keV, ratio 1.1336. Option 0 names the wrong family (Lα is the M→L fall into an L vacancy); option 1 gets the naming right but reverses the hardness; option 2 confuses the vacancy\'s shell with the falling electron\'s shell — K shell vacancies pay a FAMILY of lines, Kα and Kβ among them; option 4 denies the discreteness that is the whole signature of a bound-state transition.',
      },
      {
        q: 'In the hydrogenic model of the Kα line, the falling electron is assigned an effective nuclear charge of about Z−1. The physical reason is that',
        options: [
          'one electron remains in the K shell, and it screens roughly one unit of nuclear charge from the falling electron',
          'the nucleus loses one unit of charge when the K electron is ejected',
          'the falling electron itself carries one unit of negative charge, cancelling one unit of nuclear charge wherever it goes',
          'the eight L-shell electrons contribute exactly one unit of screening in total, and the K shell contributes none',
          'the tube voltage lowers the effective nuclear charge by one unit for the duration of the fall',
        ],
        answer: 0,
        explain: 'The vacancy story leaves one K electron behind, and that survivor sits between the nucleus and the falling electron, cancelling approximately one unit of the nuclear charge — so the ladder the faller slides down is hydrogen\'s scaled by (Z−1)², giving E_Kα ≈ (3/4)·13.6·(Z−1)² eV. Option 1 violates charge conservation (ejection moves the electron out of the atom, it does not delete its charge); option 2 confuses the electron\'s own charge with screening (the electron does not cancel the charge it orbits — it is the OTHER electrons that screen); option 3 names the wrong shell (the L shell\'s screening shows up in the L-series constant σ_L = 7.4, not in σ_K); option 4 invents a dial dependence the model does not have — the line\'s energy never reads the tube voltage.',
      },
      {
        q: 'Moseley\'s law √ν = a(Z−σ), back-solved from copper\'s measured Kα wavelength of 0.15406 nm, gives σ = 0.917. What does that number tell you?',
        options: [
          'the copper nucleus carries 0.917 units of electric charge',
          'on average 0.917 K electrons are missing from each copper atom while the tube runs',
          'the hydrogenic model fails for copper and must be replaced by a fully relativistic formula',
          'the screening is slightly less than one full unit — the surviving K electron shields a shade under one unit of charge, which is why the measured √ν rides just above the σ = 1 line',
          'σ depends on the tube voltage, and 0.917 is its value at the excitation threshold',
        ],
        answer: 3,
        explain: 'σ measures the charge the falling electron does NOT see: Z−σ = 28.083 for copper means the faller behaves as if orbiting a charge of 28.083 rather than the bare 29 — the survivor screens 0.917 of a unit, slightly less than the hardcoded 1 the (Z−1) model assumes, which is exactly why the measured points sit a little above the σ = 1 line on the Moseley plot. Option 0 confuses screening with the nuclear charge itself (Z stays 29); option 1 turns a spectroscopic constant into a population count; option 2 overstates the verdict — 0.917 is the model WORKING, absorbing its own error into one honest parameter; option 4 invents a dial dependence no measured σ shows.',
      },
      {
        q: 'A molybdenum-target tube runs at 15 kV. Its recorded spectrum shows',
        options: [
          'the full K series at reduced intensity, since a lower voltage only weakens the spikes without removing them',
          'no K lines at all — the Duane-Hunt wall has not passed the Kα photon energy, so no K vacancy can be created and the spectrum is pure continuum',
          'only the Kβ line, since the softer Kα photons are absorbed by the tube window on the way out',
          'the K series at unchanged wavelength but shifted in energy by the reduced voltage',
          'the Kα line at twice its usual wavelength, since halving the voltage doubles every wavelength the tube produces',
        ],
        answer: 1,
        explain: 'Below the threshold there is no vacancy factory: at 15 kV every incoming electron arrives with 15 keV, less than the 17.48 keV the Mo Kα photon carries, the Duane-Hunt wall sits at λ_min = 1239.842/15 = 82.66 pm — longer than the line\'s 70.93 pm — and no K electron can be ejected at all. No vacancy, no line: the gate opens at 17.48 kV, and the register\'s 17.5 kV row (wall at 70.85 pm) confirms it just open. Option 0 misreads intensity as existence; option 2 inverts the filtration story (the window eats soft photons, not Kα); option 3 and option 4 both let the dial move the line\'s address — but the address is the target\'s own shell gap, fixed at 0.07107 nm / 17.45 keV for every voltage above threshold.',
      },
      {
        q: 'The hydrogenic model\'s Kα wavelength drift grows from +0.6% at copper to +9% at tungsten. The honest attribution is',
        options: [
          'measurement error in the tungsten wavelength — four-figure registers cannot be trusted near 0.02 nm',
          'a failure of energy conservation inside heavy atoms, which the model cannot encode',
          'contamination of the spike position by the bremsstrahlung continuum underneath it',
          'an arithmetic slip in the model: heavy targets should use (Z−2)² instead of (Z−1)²',
          'physics the one-argument model omits — imperfect screening (σ is not exactly 1) and the relativistic contraction of the K shell, both of which strengthen as Z grows',
        ],
        answer: 4,
        explain: 'Both correction families push the same way and both scale with Z: the screening is imperfect (the survivor\'s cloud does not cancel exactly one unit, and Moseley\'s back-solved σ values — Cu 0.917, Mo 0.653 — measure the shortfall), and at Z = 74 the K electrons move at a substantial fraction of c, so their relativistic mass sinks the K rung deeper than any non-relativistic ladder allows. The real gap hardens, the real photon comes out harder than the model predicts, and the model\'s wavelength drifts long — 0.6% at Cu, 1.7% at Mo, 2.4% at Ag, 9% at W. Option 0 libels the register (the deviations are systematic, not scatter); option 1 is nonsense (conservation is exact); option 3 blames the pedestal for the spike\'s address; option 3\'s sibling, option 4 as a fixed (Z−2), cannot grow with Z the way the measured drift does.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — characteristic lines', sets: [
      { level: 'L1', questions: [
        {
          q: 'exam-style — For each fall, name the line it pays: (a) L→K in a copper target; (b) M→K; (c) M→L. State which of the three photons is the hardest and why.',
          solution: [
            'Sol. Split the three falls and read each rung pair.',
            'Take fall (a): an L electron dropping into a K vacancy — the L→K gap pays the Kα line, copper\'s at 0.15406 nm.',
            'Now, fall (b): an M electron dropping into the same K vacancy — the M→K gap pays Kβ, from one rung higher.',
            'Now, fall (c): an M electron dropping into an L vacancy — the M→L gap pays the Lα line, a ladder step that never touches the K depth.',
            'Check the hardness order: the M→K gap is the deepest of the three, the L→K gap next, and the M→L gap far the smallest — so Kβ is hardest, Kα second, Lα softest.',
            'Hence (a) Kα, (b) Kβ, (c) Lα, with Kβ the hardest because its fall starts furthest above the vacancy it fills.',
          ],
          answer: '(a) Kα (L→K); (b) Kβ (M→K); (c) Lα (M→L) — Kβ hardest: deepest fall, biggest gap',
          figures: [{ svg: m4CSolShells(), caption: 'The ladder read for THIS solution: each fall named by its rung pair, with the M→K gap visibly the deepest of the three.' }],
        },
        {
          q: 'A student doubles the tube voltage on a molybdenum-target tube from 20 kV to 40 kV and expects the Kα line\'s wavelength to halve in response. Set the record straight: what changes, what does not, and why.',
          solution: [
            'Sol. Split the dial-controlled spectrum from the target-fixed one.',
            'Take what changes: the continuum hardens — λ_min runs from 1239.842/20 = 61.99 pm to 1239.842/40 = 31.00 pm — and the intensity climbs as I ∝ Z·i·V², so the spikes grow brighter too.',
            'Now, what does not: the Kα spike stays pinned at 0.07107 nm (17.45 keV), because its energy is the target\'s own K−L shell gap, a property of the molybdenum ladder.',
            'Check the mechanism: the incoming electron only OPENS the vacancy; the falling L electron PAYS the gap — no tube dial appears anywhere in that payout.',
            'Hence the student has halved the wrong quantity: the continuum\'s floor halves, the spike\'s address does not move a bit — that voltage-independence is precisely what makes the line "characteristic".',
          ],
          answer: 'λ_min halves (61.99 → 31.00 pm) and intensity rises; the Kα line stays at 0.07107 nm / 17.45 keV — shell gaps do not read dials',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute the hydrogenic model wavelength of the Kα line for iron (Z = 26) and compare it with the measured 0.193604 nm.',
          solution: [
            'Sol. Split the model evaluation from the measured comparison.',
            'Take the model energy: E_Kα ≈ (3/4)·13.6·(26−1)² = (3/4)·13.6·625 = 6377.7 eV ≈ 6.38 keV.',
            'Now, the model wavelength: λ = 1239.842/6.3777 = 194.4 pm — the register\'s six-figure model value is 0.194404 nm.',
            'Now, the measured line: λ = 0.193604 nm — the model sits LONG by (0.194404 − 0.193604)/0.193604 ≈ +0.4%.',
            'Check the direction: model long in wavelength means soft in energy — the same imperfect-screening shortfall that shows up as σ < 1 in Moseley\'s back-solve.',
            'Hence iron\'s verdict: model 0.194404 nm, measured 0.193604 nm, deviation about +0.4% — the hydrogenic ladder already within half a percent at Z = 26.',
          ],
          answer: 'model λ_Kα(Fe) = 0.194404 nm; measured 0.193604 nm; deviation ≈ +0.4%',
        },
        {
          q: 'exam-style — Evaluate the hydrogenic model energy of the copper Kα line directly, and reconcile the energy-face verdict with the wavelength-face verdict (model 0.15498 nm vs measured 0.15406 nm).',
          solution: [
            'Sol. Split the two faces before comparing either.',
            'Take the energy face: E_Kα ≈ (3/4)·13.6·28² = (3/4)·13.6·784 = 8000.1 eV — the register\'s 8.0001 keV.',
            'Now, the measured energy: 8.0478 keV — the model is LOW by (8.0478 − 8.0001)/8.0478 ≈ 0.6%.',
            'Now, reconcile the faces: E = hc/λ locks them together — a model energy 0.6% low is the SAME statement as a model wavelength 0.6% long (0.15498 vs 0.15406 nm).',
            'Check the physics: the real K−L gap is slightly steeper than the (Z−1)² ladder because the surviving K electron screens a shade under one unit — the faller sees a little more charge than the model grants.',
            'Hence one verdict in two currencies: model 8.0001 keV vs measured 8.0478 keV — soft by 0.6% in energy, long by 0.6% in wavelength, one honest deviation.',
          ],
          answer: 'model E_Kα(Cu) = 8.0001 keV vs measured 8.0478 keV — 0.6% soft in energy, the same +0.6% long in wavelength',
        },
        {
          q: 'exam-style — Compute the hydrogenic model energy of the molybdenum Kα line and compare with the measured 17.4454 keV. Quote the deviation in both currencies.',
          solution: [
            'Sol. Split the model energy from its wavelength shadow.',
            'Take the model at Z = 42: E_Kα ≈ (3/4)·13.6·41² = (3/4)·13.6·1681 = 17153.4 eV — the register\'s 17.1534 keV.',
            'Now, the model wavelength: λ = 1239.842/17.1534 = 0.072279 nm — the register\'s six-figure model value.',
            'Now, the measured pair: E = 17.4454 keV at λ = 0.07107 nm.',
            'Check both currencies: the model is (17.4454 − 17.1534)/17.4454 ≈ 1.7% LOW in energy and (0.072279 − 0.07107)/0.07107 ≈ +1.7% LONG in wavelength — the same miss, twice told.',
            'Hence the molybdenum verdict: model 17.1534 keV / 0.072279 nm, measured 17.4454 keV / 0.07107 nm, honest deviation 1.7% — the drift already past copper\'s 0.6%.',
          ],
          answer: 'model 17.1534 keV (0.072279 nm) vs measured 17.4454 keV (0.07107 nm) — 1.7% in both currencies',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — Back-solve Moseley\'s screening constant for copper: measured λ_Kα = 0.15406 nm, slope a = 4.96727×10⁷ Hz½. Report Z−σ and σ.',
          solution: [
            'Sol. Split the frequency read from the line\'s geometry.',
            'Take the frequency: ν = c/λ = 2.99792458×10⁸/1.5406×10⁻¹⁰ = 1.94590×10¹⁸ Hz.',
            'Now, the Moseley ordinate: √ν = 1.39496×10⁹ Hz½.',
            'Now, divide by the slope: Z−σ = √ν/a = 1.39496×10⁹/4.96727×10⁷ = 28.083 — the register\'s back-solved value.',
            'Check: σ = 29 − 28.083 = 0.917, a shade under the hardcoded 1 — which is why copper\'s measured √ν sits just above the σ = 1 line on the plot.',
            'Hence Cu reports Z−σ = 28.083 and σ = 0.917: the surviving K electron screens 0.917 of a unit, not quite one.',
          ],
          answer: 'Z−σ = 28.083, σ = 0.917 — screening just under one unit of charge',
          figures: [{ svg: m4CSolMoseley(), caption: 'The back-solve for THIS solution: copper\'s measured point ringed against the σ = 1 line, its horizontal offset reading 28.083 and handing over σ = 0.917.' }],
        },
        {
          q: 'exam-style — Back-solve Moseley\'s screening constant for molybdenum: measured λ_Kα = 0.07107 nm. Report Z−σ and σ, and compare with copper\'s 0.917.',
          solution: [
            'Sol. Split the frequency read from the screening verdict.',
            'Take the frequency: ν = c/λ = 2.99792458×10⁸/7.107×10⁻¹¹ = 4.21831×10¹⁸ Hz.',
            'Now, the Moseley ordinate: √ν = 2.05385×10⁹ Hz½.',
            'Now, divide by the slope: Z−σ = 2.05385×10⁹/4.96727×10⁷ = 41.347 — the register\'s value.',
            'Check the comparison: σ = 42 − 41.347 = 0.653, smaller than copper\'s 0.917 — the surviving K electron screens LESS effectively in molybdenum than in copper.',
            'Hence Mo reports Z−σ = 41.347 and σ = 0.653: the screening constant is not a universal 1 but drifts down the periodic table, one honest crack in the (Z−1) shortcut.',
          ],
          answer: 'Z−σ = 41.347, σ = 0.653 — less screening than copper\'s 0.917, the drift real and element-dependent',
        },
        {
          q: 'Compute the σ = 1 model prediction of √ν for copper — the intercept a×28 — and state where the measured √ν (back from λ = 0.15406 nm) lands relative to it, with the physical reason.',
          solution: [
            'Sol. Split the model intercept from the measured point.',
            'Take the model intercept: √ν(model) = a×28 = 4.96727×10⁷ × 28 = 1.39084×10⁹ Hz½ — the register\'s pinned value.',
            'Now, the measured ordinate: from λ = 0.15406 nm, √ν = 1.39496×10⁹ Hz½ (the same number the copper back-solve used).',
            'Now, compare: the measured point sits ABOVE the model line — 1.39496×10⁹ against 1.39084×10⁹, a lift of about 0.3%.',
            'Check the reason: a lift above the σ = 1 line means the faller saw MORE charge than Z−1 — the true screening is σ = 0.917 < 1, the survivor does not quite cancel a full unit.',
            'Hence the model intercept 1.39084×10⁹ Hz½, the measured 1.39496×10⁹ Hz½ just above it — the 0.3% lift IS the screening, read as geometry.',
          ],
          answer: 'a×28 = 1.39084×10⁹ Hz½; measured √ν = 1.39496×10⁹ Hz½ sits ≈0.3% above — the lift is σ = 0.917 < 1',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — Find the smallest tube voltage at which the molybdenum Kα photon (17.48 keV, λ = 70.93 pm) can appear, and verify with the register\'s 17.5 kV wall.',
          solution: [
            'Sol. Split the threshold identity from the wall check.',
            'Take the threshold: the photon is admitted when the Duane-Hunt wall first drops to its wavelength — eV = 17.48 keV, so V = 17.48 kV, the identity E(keV) = V(kV) read backwards.',
            'Now, the register check: at 17.5 kV the wall sits at λ_min = 1239.842/17.5 = 70.85 pm.',
            'Now, compare: 70.85 pm < 70.93 pm — the wall has passed the photon, putting the Kα line on the legal, longer-wavelength side of the floor.',
            'Check the vacancy logic: past the gate the incoming electrons can at last eject K electrons outright, and every vacancy begins paying its L→K toll.',
            'Hence the gate opens at V = 17.48 kV, certified by the 17.5 kV register row — below 17.5 kV a molybdenum spectrum is pure continuum.',
          ],
          answer: 'V = 17.48 kV; the 17.5 kV wall (70.85 pm < 70.93 pm) confirms the gate just open',
          figures: [{ svg: m4CSolGate(), caption: 'The gate for THIS solution: the 70.85 pm wall just short of the 70.93 pm Mo Kα photon — the line sits on the allowed side, the gate open.' }],
        },
        {
          q: 'exam-style — Tungsten\'s K-edge sits at 69.5 kV while its Kα photon carries only 59.32 keV. Explain the 10 keV gap between "price of the vacancy" and "energy of the photon", and state the smallest voltage at which the W Kα spike can exist.',
          solution: [
            'Sol. Split the vacancy\'s price from the photon\'s payout.',
            'Take the price: ejecting a K electron outright removes it from the atom entirely — that costs the full K binding energy, pinned at 69.5 keV for tungsten (the K-edge).',
            'Now, the payout: once the vacancy exists, the falling L electron only descends from the L rung to the K rung — it pays the K−L gap, 59.32 keV.',
            'Now, the difference: 69.5 − 59.32 = 10.18 keV — roughly the L binding energy itself, the depth the L electron started above the vacancy.',
            'Check the logic: the edge must ALWAYS exceed the line energy, since the vacancy costs the whole ladder depth while the photon pays only its top step.',
            'Hence the W Kα spike first exists once V passes the K-edge at 69.5 kV — no vacancy, no line, however hard the wall squeezes the continuum below that.',
          ],
          answer: 'edge = full K binding (69.5 kV); photon = K−L gap (59.32 keV); gap 10.18 keV ≈ the L rung depth — the spike exists only past 69.5 kV',
        },
        {
          q: 'exam-style — Verify the L-series model for tungsten: with σ_L = 7.4, compute the model λ_Lα and compare with the measured 0.14764 nm.',
          solution: [
            'Sol. Split the model energy from the measured verdict.',
            'Take the hydrogenic L gap: M→L is n = 3 → n = 2, carrying (1/4 − 1/9) = 5/36 of the ladder scale.',
            'Now, the model energy: E_Lα ≈ (5/36)·13.6·(74 − 7.4)² = (5/36)·13.6·66.6² = (5/36)·13.6·4435.56 = 8381.7 eV ≈ 8.38 keV.',
            'Now, the model wavelength: λ = 1239.842/8.3817 = 147.9 pm = 0.1479 nm — the register\'s 0.147921 nm.',
            'Check against measurement: measured λ_Lα = 0.14764 nm — the model is long by under 0.2%, BETTER than the K model manages at the same Z, because the L rung sits shallower where relativity bends less.',
            'Hence the L-series verdict: σ_L = 7.4 delivers 0.1479 nm against 0.14764 nm measured — the heavy-screening ladder verified inside a fifth of a percent.',
          ],
          answer: 'model λ_Lα(W) = 0.1479 nm vs measured 0.14764 nm — within 0.2% with σ_L = 7.4',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — Tungsten\'s Kα line carries 59.318 keV and the register\'s Kβ/Kα ratio is 1.133643. Compute the Kβ1 photon energy and verify it against the register.',
          solution: [
            'Sol. Split the ratio from the register check.',
            'Take the ratio as a multiplier: E_Kβ = 1.133643 × E_Kα = 1.133643 × 59.318 keV.',
            'Now, multiply: 59.318 × 1.1336434 = 67.244 keV — the register\'s pinned Kβ1 value (the seven-figure form of the pinned quotient 67.244/59.318).',
            'Now, sanity-check the physics: Kβ is the M→K fall, one rung deeper than L→K, so a ratio just over 1 is right — the extra step adds roughly the L-to-M gap, here about 7.9 keV.',
            'Check the fingerprint use: the PAIR (59.32, 67.24) at the fixed ratio 1.1336 identifies tungsten in any beam, whatever the tube settings.',
            'Hence E_Kβ1(W) = 67.244 keV, the ratio 1.133643 closing the register to the last digit.',
          ],
          answer: 'E_Kβ1 = 67.244 keV (59.318 × 1.133643) — the K register\'s pair, ratio pinned',
          figures: [{ svg: m4CSolKbeta(), caption: 'The register for THIS solution: the Kβ bar at 67.244 keV drawn 1.1336× the Kα bar at 59.318 keV, to scale.' }],
        },
        {
          q: 'exam-style — Convert the fingerprint table both ways: (a) tungsten\'s 59.32 keV into a wavelength; (b) silver\'s 0.05608 nm into an energy. Quote each result as the table prints it.',
          solution: [
            'Sol. Split the two conversions from the one-division engine.',
            'Take conversion (a): λ = 1239.842/59.32 = 20.90 pm = 0.02090 nm — the table\'s tungsten wavelength, four figures.',
            'Now, conversion (b): E = 1239.842/0.05608 = 22108.5 eV = 22.11 keV — the table\'s silver energy.',
            'Now, cross-check the pair: the same engine run backwards returns the inputs — 1239.842/0.02090 = 59.32 keV and 1239.842/22.11 = 0.05608 nm.',
            'Check the honesty: hc = 1239.842 eV·nm carries CODATA-2018 inside it, so each four-figure answer is exact to the table\'s own rounding contract.',
            'Hence 59.32 keV ↔ 0.02090 nm for W and 0.05608 nm ↔ 22.11 keV for Ag — one division, either direction, the two currencies of one photon.',
          ],
          answer: '(a) λ(W) = 0.02090 nm; (b) E(Ag) = 22.11 keV — the fingerprint table\'s own printed values',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research — Explain why σ_K comes out below 1 rather than exactly 1, and why the model\'s deviation grows from +0.6% (Cu) through +1.7% (Mo) to +9% (W). Name both correction families and state which way each pushes the photon energy.',
          solution: [
            'Sol. Split the screening account from the relativistic account.',
            'Take the screening story: the (Z−1) model grants the survivor a full unit of cancellation, but its cloud is diffuse — part of the time it sits OUTSIDE the falling electron\'s radius and shields nothing, while the higher shells add a little screening of their own; the net is σ = 0.917 at Cu, 0.653 at Mo — the faller sees slightly MORE than Z−1 of charge.',
            'Now, the direction: more seen charge means a steeper ladder, a bigger gap, a HARDER photon than the model — so the model\'s wavelength drifts long, which is exactly the +0.6%/+1.7% sign.',
            'Now, the relativistic story: as Z grows, the K electrons orbit at a substantial fraction of c, their mass rises, the K rung sinks deeper than any non-relativistic ladder allows — the real K−L gap widens further, again pushing the true photon HARDER than the model.',
            'Check the Z-scaling: both effects grow with the nuclear field\'s depth — screening efficiency and v/c both climb with Z — which is why the deviation triples by Mo and reaches 9% at W instead of saturating.',
            'Hence the honest verdict: σ < 1 (imperfect screening) plus relativistic K-shell contraction, both pushing the measured photon harder than the (Z−1)² ladder, both strengthening with Z — the drift is physics, not error.',
          ],
          answer: 'σ_K < 1: imperfect screening (faller sees more than Z−1) + relativistic K contraction — both push the real photon harder, both scale with Z: +0.6% → +9%',
        },
        {
          q: 'Research — The L series runs on σ_L = 7.4, more than seven times the K-series screening. Build the anatomy of that number, then verify the model at tungsten: compute λ_Lα and compare with the measured 0.14764 nm.',
          solution: [
            'Sol. Split the anatomy from the verification.',
            'Take the anatomy: an electron falling into an L vacancy is screened by the ENTIRE K pair below it (2 units) plus its L-shell partner (about 1 unit) — and the back-solve says the net effective subtraction is 7.4, larger than the naive 3 because the M-run electron also penetrates poorly and the L rung sits deep enough to feel the inner clouds strongly.',
            'Now, why 7.4 and not 3: screening is not head-counting — what matters is how much charge lies INSIDE the faller\'s orbit, and for an M electron collapsing onto the L rung the two K electrons count nearly fully while the remaining L electron and the outer clouds contribute the rest of the measured 7.4.',
            'Now, verify the model: E_Lα ≈ (5/36)·13.6·(74 − 7.4)² = 8381.7 eV ≈ 8.38 keV, so λ = 1239.842/8.3817 = 0.1479 nm.',
            'Check the comparison: measured 0.14764 nm — the model is long by under 0.2%, better than the K model\'s 9% at the same Z because the L rung sits shallower where relativistic bending is mild.',
            'Hence σ_L = 7.4 is the measured weight of everything that screens an L-rung fall, and it delivers the Lα wavelength to a fifth of a percent — the heavy-screening ladder verified.',
          ],
          answer: 'σ_L = 7.4: K pair + L partner + poor M penetration; model λ_Lα = 0.1479 nm vs measured 0.14764 nm — within 0.2%',
        },
      ] },
    ] },
  ],
}
