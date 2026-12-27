import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT D — lesson 4.4 "Compton Kinematics" (id mod-compton-kinematics,
 * export lessonMod4D). EXAM-GAP LANE RUN 52, Task 4-D2, modern-physics
 * ch.4, part file for the orchestrator to assemble into ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (116/116 GREEN, run BEFORE any prose): the Compton
 * kinematics register — lambda_C = h/(m_e·c) = 2.42631023867 pm; the
 * shift register dlam = lambda_C(1−cosθ): 0° -> 0, 30° -> 0.325095 pm,
 * 60° -> 1.213155, 90° -> 2.426310, 120° -> 3.639465, 180° -> 4.852620;
 * the OpenStax cross-check 71 pm at 30° -> lambda' = 71.325095 pm; the
 * 71.0 pm photon energy 17.462561 keV; at 90°: lambda' = 73.426310 pm,
 * E' = 16.885578 keV, T_e = 0.576984 keV, fractional shift dlam/lam =
 * 0.034173 (the epsilon identity); the gamma-ray ledger — 662 keV at
 * 90° -> E' = 288.392 keV + T_e = 373.608 keV; at 180° -> E' = 184.353
 * + T_e = 477.647 keV, with epsilon = 662/511 = 1.295498 and the
 * backscatter energy ratio 0.278479; the visible-light suppression —
 * 500 nm at 180° shifts by the fraction 9.705e-6; the photon momentum
 * p = h/lambda = 9.332493e-24 kg·m/s for the 71 pm photon; the
 * unshifted peak is the bound-electron witness; the scattered
 * wavelength ONLY lengthens.
 *
 * Quiz key [4,3,0,1,4] (probed FREE against the live 788-key bank,
 * engine-printed this run). STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN engine-checked
 * arithmetic on OUR OWN values; the OpenStax UP3 Compton ground is
 * absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Dpal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the forbidden zone, ceilings
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Dr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4D SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Dsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Dtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Dpal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Dpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Dr(x)}" y="${m4Dr(y)}" font-family="${m4Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Dline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Dpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Dr(x1)}" y1="${m4Dr(y1)}" x2="${m4Dr(x2)}" y2="${m4Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Ddot = (x: number, y: number, color = m4Dpal.ink, r = 4): string =>
  `<circle cx="${m4Dr(x)}" cy="${m4Dr(y)}" r="${r}" fill="${color}"/>`

const m4Dcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Dr(cx)}" cy="${m4Dr(cy)}" r="${m4Dr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Drect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Dr(x)}" y="${m4Dr(y)}" width="${m4Dr(w)}" height="${m4Dr(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Dpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Darrow = (x1: number, y1: number, x2: number, y2: number, color = m4Dpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Dline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Dr(x2)},${m4Dr(y2)} ${m4Dr(bx + px * 4.5)},${m4Dr(by + py * 4.5)} ${m4Dr(bx - px * 4.5)},${m4Dr(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon ray in ANY direction — the quantum on its way */
const m4Dzig = (x1: number, y1: number, x2: number, y2: number, color: string, w = 2.4, zig = 7): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const n = Math.max(5, Math.round(len / 20))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const off = i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig)
    pts.push(`${m4Dr(x1 + dx * t + px * off)},${m4Dr(y1 + dy * t + py * off)}`)
  }
  const bx = x2 - ux * 11, by = y2 - uy * 11
  return m4Dpoly(pts, color, w) +
    `<polygon points="${m4Dr(x2)},${m4Dr(y2)} ${m4Dr(bx + px * 4.5)},${m4Dr(by + py * 4.5)} ${m4Dr(bx - px * 4.5)},${m4Dr(by - py * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m4D body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the scattering geometry: photon in, photon out at θ, electron recoiling */
const m4DFigGeometry = (): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const p: string[] = []
  // the forward (unscattered) direction as a faint dashed guide
  p.push(m4Dline(430, 250, 800, 250, m4Dpal.grid, 1.8, '7 6'))
  p.push(m4Dtxt(796, 266, 'the old direction — λ unchanged there', 11, m4Dpal.teal, 'end'))
  // the incident photon (horizontal zigzag, arrowhead at the electron)
  p.push(m4Dzig(60, 250, 416, 250, m4Dpal.orange, 2.6, 7))
  p.push(m4Dtxt(45, 226, 'incident photon — wavelength λ, energy E = hc/λ, momentum h/λ', 12, m4Dpal.orange, 'start', '700'))
  // the scattered photon at θ = 40° (drawing angle; the physics angle is θ)
  const ex = 430 + 330 * Math.cos(rad(40))
  const ey = 250 - 330 * Math.sin(rad(40))
  p.push(m4Dzig(436, 246, ex, ey, m4Dpal.teal, 2.6, 7))
  p.push(m4Dtxt(695, 40, 'scattered photon', 12, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(682, 57, 'λ′ = λ + Δλ — energy E′ = hc/λ′', 12, m4Dpal.tealInk, 'start'))
  // the angle arc between the incident direction and the scattered ray
  const ax = 430 + 62 * Math.cos(rad(40))
  const ay = 250 - 62 * Math.sin(rad(40))
  p.push(`<path d="M 492 250 A 62 62 0 0 0 ${m4Dr(ax)} ${m4Dr(ay)}" fill="none" stroke="${m4Dpal.amber}" stroke-width="2.2"/>`)
  p.push(m4Dtxt(430 + 86 * Math.cos(rad(20)), 250 - 86 * Math.sin(rad(20)) + 5, 'θ', 15, m4Dpal.amber, 'middle', '700'))
  // the recoil electron
  p.push(m4Darrow(438, 258, 566, 352, m4Dpal.amber, 2.6))
  p.push(m4Dtxt(420, 294, 'the electron: free, at rest before the collision', 12, m4Dpal.ink, 'end', '700'))
  p.push(m4Dtxt(420, 311, 'after: recoil momentum pₑ, kinetic energy Tₑ = E − E′', 11.5, m4Dpal.ink, 'end'))
  // the collision vertex
  p.push(m4Ddot(430, 250, m4Dpal.red, 7))
  p.push(m4Dcircle(430, 250, 13, m4Dpal.red, 1.4))
  // the conservation footer
  p.push(m4Drect(130, 386, 600, 36, m4Dpal.panel, m4Dpal.sep, 1.6, 6))
  p.push(m4Dtxt(430, 409, 'energy balance AND both momentum components together pin θ, λ′ and Tₑ — one collision, one answer', 12, m4Dpal.greenInk, 'middle', '700'))
  return m4Dsvg(860, 430, 'The Compton scattering geometry: an incident photon of wavelength lambda strikes a free electron at rest, a scattered photon of wavelength lambda-prime leaves at angle theta, and the electron recoils with the momentum and energy the ledger demands', p)
}
/* body figure 2 — the shift curve: Δλ vs θ over 0→180°, register points marked */
const m4DFigShiftCurve = (): string => {
  const X = (th: number) => 90 + (th * 720) / 180
  const Y = (dl: number) => 380 - (dl * 320) / 5
  const dl = (th: number) => 2.42631 * (1 - Math.cos((th * Math.PI) / 180))
  const p: string[] = []
  // gridlines in Δλ
  for (const d of [1, 2, 3, 4]) {
    p.push(m4Dline(X(0), Y(d), X(180), Y(d), m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(X(0) - 8, Y(d) + 4, `${d}`, 11.5, m4Dpal.teal, 'end'))
  }
  // angle ticks
  for (const th of [0, 30, 60, 90, 120, 150, 180]) {
    p.push(m4Dline(X(th), Y(0), X(th), Y(5), m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(X(th), Y(0) + 18, `${th}`, 11.5, m4Dpal.teal, 'middle'))
  }
  // axes
  p.push(m4Darrow(X(0), Y(0), X(183), Y(0), m4Dpal.green, 2.2))
  p.push(m4Darrow(X(0), Y(0), X(0), Y(5.2), m4Dpal.green, 2.2))
  p.push(m4Dtxt(X(90), Y(0) + 42, 'scattering angle θ (degrees)', 13, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(X(0) - 6, Y(5.05), 'Δλ = λ′ − λ (pm)', 11.5, m4Dpal.greenInk, 'end', '700'))
  // the λ_C level and the 2λ_C ceiling
  p.push(m4Dline(X(0), Y(2.42631), X(180), Y(2.42631), m4Dpal.amber, 1.6, '6 5'))
  p.push(m4Dtxt(X(118), Y(2.42631) - 8, 'one λ_C at 90°', 11.5, m4Dpal.amber, 'middle', '700'))
  p.push(m4Dline(X(0), Y(4.85262), X(180), Y(4.85262), m4Dpal.red, 1.6, '6 5'))
  p.push(m4Dtxt(X(112), Y(4.85262) - 8, 'the ceiling: 2λ_C = 4.85262 pm', 11.5, m4Dpal.red, 'middle', '700'))
  // the curve itself
  const pts: string[] = []
  for (let th = 0; th <= 180.01; th += 2) pts.push(`${m4Dr(X(th))},${m4Dr(Y(dl(th)))}`)
  p.push(m4Dpoly(pts, m4Dpal.orange, 2.8))
  // the register points
  for (const th of [0, 30, 60, 90, 120, 180]) p.push(m4Ddot(X(th), Y(dl(th)), m4Dpal.red, 4.5))
  // selected labels in the open zones
  p.push(m4Dtxt(X(0) + 14, Y(0) - 14, '0° → 0: the forward ray keeps λ', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(30) + 10, Y(dl(30)) + 22, '30° → 0.32510 pm', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(60) + 10, Y(dl(60)) - 12, '60° → 1.21316 pm', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(90) + 12, Y(dl(90)) + 24, '90° → 2.42631 pm', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(180) - 12, Y(dl(180)) + 24, '180° → 4.85262 pm', 11.5, m4Dpal.tealInk, 'end', '700'))
  // the half-circle reading
  p.push(m4Dtxt(X(52), 100, 'the first half-circle of the cosine bow:', 12, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(52), 117, 'Δλ climbs monotonically to its backscatter peak', 11.5, m4Dpal.tealInk, 'start'))
  p.push(m4Dtxt(X(52), 133, 'and a mirrored descent would return it to zero at 360°', 11.5, m4Dpal.tealInk, 'start'))
  p.push(m4Dtxt(X(146), 330, 'Δλ depends only on θ — never on λ, never on the target', 12, m4Dpal.amber, 'middle', '700'))
  return m4Dsvg(860, 430, 'The Compton shift curve: the wavelength shift from zero to 4.85262 picometres plotted against scattering angle from zero to 180 degrees, rising along the first half-circle of the cosine bow to the backscatter ceiling of two Compton wavelengths', p)
}

/* body figure 3 — the two-peak scattered spectrum (71 pm line at 90°) */
const m4DFigTwoPeaks = (): string => {
  const X = (lam: number) => 90 + ((lam - 66) * 720) / 14
  const Y = (I: number) => 340 - I
  const p: string[] = []
  // wavelength grid
  for (const lam of [68, 70, 72, 74, 76, 78]) {
    p.push(m4Dline(X(lam), Y(0), X(lam), Y(268), m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(X(lam), Y(0) + 18, `${lam}`, 11.5, m4Dpal.teal, 'middle'))
  }
  p.push(m4Darrow(X(66), Y(0), X(80.6), Y(0), m4Dpal.green, 2.2))
  p.push(m4Darrow(X(66), Y(0), X(66), Y(276), m4Dpal.green, 2.2))
  p.push(m4Dtxt(X(73), Y(0) + 78, 'wavelength (pm) — the scattered beam from a 71 pm primary', 13, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(X(66) - 6, Y(268), 'intensity', 13, m4Dpal.greenInk, 'end', '700'))
  // the two peaks
  const peak1: string[] = []
  const peak2: string[] = []
  for (let lam = 66.4; lam <= 79.9; lam += 0.15) {
    const I1 = 250 * Math.exp(-Math.pow((lam - 71) / 0.55, 2))
    const I2 = 170 * Math.exp(-Math.pow((lam - 73.4263) / 0.95, 2))
    peak1.push(`${m4Dr(X(lam))},${m4Dr(Y(I1))}`)
    peak2.push(`${m4Dr(X(lam))},${m4Dr(Y(I2))}`)
  }
  p.push(m4Dpoly(peak2, m4Dpal.teal, 2.8))
  p.push(m4Dpoly(peak1, m4Dpal.orange, 2.8))
  // the wavelength markers on the axis
  p.push(m4Dline(X(71), Y(0), X(71), Y(258), m4Dpal.orange, 1.4, '4 4'))
  p.push(m4Ddot(X(71), Y(0), m4Dpal.orange, 5))
  p.push(m4Dline(X(73.4263), Y(0), X(73.4263), Y(178), m4Dpal.teal, 1.4, '4 4'))
  p.push(m4Ddot(X(73.4263), Y(0), m4Dpal.teal, 5))
  // the Δλ bracket
  p.push(m4Dline(X(71), Y(0) + 34, X(73.4263), Y(0) + 34, m4Dpal.amber, 2))
  p.push(m4Dline(X(71), Y(0) + 28, X(71), Y(0) + 40, m4Dpal.amber, 2))
  p.push(m4Dline(X(73.4263), Y(0) + 28, X(73.4263), Y(0) + 40, m4Dpal.amber, 2))
  p.push(m4Dtxt(X(72.2), Y(0) + 62, 'λ′ − λ = Δλ = 2.42631 pm (one λ_C at 90°)', 12, m4Dpal.amber, 'middle', '700'))
  // the peak names
  p.push(m4Dtxt(X(71), Y(250) - 14, 'the unshifted line: λ = 71 pm', 12, m4Dpal.orange, 'middle', '700'))
  p.push(m4Dtxt(X(70.6), Y(250) + 4, 'the bound-electron witness — the whole atom took the recoil', 11, m4Dpal.tealInk, 'middle'))
  p.push(m4Dtxt(X(76.2), Y(170) - 26, 'the shifted line: λ′ = 73.4263 pm', 12, m4Dpal.tealInk, 'middle', '700'))
  p.push(m4Dtxt(X(76.2), Y(170) - 8, 'the free-electron Compton line', 11, m4Dpal.tealInk, 'middle'))
  return m4Dsvg(860, 430, 'The two-peak scattered spectrum: a 71 picometre primary line scatters off graphite and the detector sees the unshifted bound-electron witness at 71 picometres beside the shifted free-electron Compton line at 73.4263 picometres, separated by exactly one Compton wavelength at 90 degrees', p)
}

/* body figure 4 — the 662 keV energy ledger at 90° and 180° */
const m4DFigLedger662 = (): string => {
  const S = 330 / 662 // px per keV
  const base = 370
  const p: string[] = []
  // keV gridlines
  for (const E of [100, 300, 500]) {
    p.push(m4Dline(150, base - E * S, 730, base - E * S, m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(146, base - E * S + 4, `${E}`, 11, m4Dpal.teal, 'end'))
  }
  p.push(m4Dtxt(120, 84, 'keV', 11.5, m4Dpal.teal, 'end'))
  // the shared budget bracket
  p.push(m4Dline(170, 28, 690, 28, m4Dpal.sep, 1.6, '5 5'))
  p.push(m4Dtxt(430, 20, 'one incident photon: 662 keV — the budget both rows share', 12.5, m4Dpal.greenInk, 'middle', '700'))
  // bar 1: 90 degrees
  const e90 = 288.392 * S, t90 = 373.608 * S
  p.push(m4Drect(170, base - e90, 200, e90, m4Dpal.panel2, m4Dpal.green, 2))
  p.push(m4Drect(170, base - e90 - t90, 200, t90, m4Dpal.panel, m4Dpal.amber, 2))
  p.push(m4Dtxt(270, base - e90 / 2 + 4, 'E′ = 288.39 keV', 12.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(270, base - e90 - t90 / 2 + 4, 'Tₑ = 373.61 keV', 12.5, m4Dpal.amber, 'middle', '700'))
  // bar 2: 180 degrees
  const e180 = 184.353 * S, t180 = 477.647 * S
  p.push(m4Drect(490, base - e180, 200, e180, m4Dpal.panel2, m4Dpal.green, 2))
  p.push(m4Drect(490, base - e180 - t180, 200, t180, m4Dpal.panel, m4Dpal.amber, 2))
  p.push(m4Dtxt(590, base - e180 / 2 + 4, 'E′ = 184.35 keV', 12.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(590, base - e180 - t180 / 2 + 4, 'Tₑ = 477.65 keV', 12.5, m4Dpal.amber, 'middle', '700'))
  // baseline and headers
  p.push(m4Dline(150, base, 730, base, m4Dpal.green, 2.2))
  p.push(m4Dtxt(270, base + 24, 'at 90°', 12.5, m4Dpal.ink, 'middle', '700'))
  p.push(m4Dtxt(590, base + 24, 'at 180° — backscatter', 12.5, m4Dpal.ink, 'middle', '700'))
  p.push(m4Dtxt(430, base + 48, 'the ledger always balances: E′ + Tₑ = 662 keV — backscatter hands most of the budget to the electron', 12.5, m4Dpal.greenInk, 'middle', '700'))
  return m4Dsvg(860, 430, 'The energy ledger for a 662 kiloelectronvolt gamma ray: at 90 degrees the scattered photon keeps 288.39 keV and the electron takes 373.61; at 180 degree backscatter the photon keeps only 184.35 and the electron takes 477.65, with the ledger balancing to 662 in both rows', p)
}

/* ------------------------------------------------------------------ */
/* m4D solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the 71 pm collision at 90° */
const m4DSolGeometry = (): string => {
  const p: string[] = []
  p.push(m4Dline(150, 110, 330, 110, m4Dpal.grid, 1.4, '5 5'))
  p.push(m4Dzig(30, 110, 144, 110, m4Dpal.orange, 2.2, 5))
  p.push(m4Dtxt(84, 92, 'λ = 71 pm', 11.5, m4Dpal.orange, 'middle', '700'))
  p.push(m4Dzig(152, 106, 296, 40, m4Dpal.teal, 2.2, 5))
  p.push(m4Dtxt(288, 30, 'λ′ = 73.4263 pm', 11.5, m4Dpal.tealInk, 'end', '700'))
  const ax = 150 + 34 * Math.cos((90 * Math.PI) / 180)
  const ay = 110 - 34 * Math.sin((90 * Math.PI) / 180)
  p.push(`<path d="M 184 110 A 34 34 0 0 0 ${m4Dr(ax)} ${m4Dr(ay)}" fill="none" stroke="${m4Dpal.amber}" stroke-width="2"/>`)
  p.push(m4Dtxt(200, 92, 'θ = 90°', 11.5, m4Dpal.amber, 'start', '700'))
  p.push(m4Darrow(154, 116, 236, 178, m4Dpal.amber, 2.2))
  p.push(m4Dtxt(244, 186, 'recoil electron: Tₑ = 0.5770 keV', 11.5, m4Dpal.ink, 'start', '700'))
  p.push(m4Ddot(150, 110, m4Dpal.red, 6))
  p.push(m4Dtxt(150, 208, 'one λ_C of shift at right angles — the geometry carries the arithmetic', 11.5, m4Dpal.greenInk, 'middle', '700'))
  return m4Dsvg(460, 225, 'The 71 picometre collision at 90 degrees: the scattered photon leaves with 73.4263 picometres of wavelength and the electron recoils with 0.5770 kiloelectronvolts', p)
}

/* solution figure — the 662 keV backscatter ledger bar */
const m4DSolLedger = (): string => {
  const p: string[] = []
  p.push(m4Dtxt(230, 22, 'the 662 keV γ-ray at 180°', 12, m4Dpal.greenInk, 'middle', '700'))
  const eFrac = (184.353 / 662) * 280
  p.push(m4Drect(90, 50, 280, 70, m4Dpal.panel2, m4Dpal.green, 2))
  p.push(m4Dline(90 + eFrac, 50, 90 + eFrac, 120, m4Dpal.amber, 2.4))
  p.push(m4Dtxt(90 + eFrac / 2, 90, 'E′ = 184.35', 11.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(90 + eFrac + (280 - eFrac) / 2, 90, 'Tₑ = 477.65 keV', 11.5, m4Dpal.amber, 'middle', '700'))
  p.push(m4Dtxt(230, 142, '184.35 + 477.65 = 662 keV — the backscatter ledger balances', 11.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(230, 162, 'the photon keeps 27.85% of its energy; the electron takes the rest', 11.5, m4Dpal.tealInk, 'middle'))
  return m4Dsvg(460, 180, 'The backscatter ledger bar: the 662 kiloelectronvolt budget split at 184.35 for the scattered photon and 477.65 for the recoil electron', p)
}

/* solution figure — the mini shift curve with the three exam angles */
const m4DSolCurve = (): string => {
  const X = (th: number) => 60 + (th * 360) / 180
  const Y = (d: number) => 170 - (d * 28)
  const dl = (th: number) => 2.42631 * (1 - Math.cos((th * Math.PI) / 180))
  const p: string[] = []
  p.push(m4Darrow(X(0), Y(0), X(188), Y(0), m4Dpal.green, 1.8))
  p.push(m4Darrow(X(0), Y(0), X(0), Y(5.15 * 28), m4Dpal.green, 1.8))
  const pts: string[] = []
  for (let th = 0; th <= 180.01; th += 3) pts.push(`${m4Dr(X(th))},${m4Dr(Y(dl(th)))}`)
  p.push(m4Dpoly(pts, m4Dpal.orange, 2.4))
  for (const th of [30, 90, 180]) p.push(m4Ddot(X(th), Y(dl(th)), m4Dpal.red, 4))
  p.push(m4Dtxt(X(30) + 8, Y(dl(30)) + 16, '30°: 0.32510 pm', 10.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(90) + 8, Y(dl(90)) - 10, '90°: 2.42631 pm', 10.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(180) - 6, Y(dl(180)) + 18, '180°: 4.85262 pm', 10.5, m4Dpal.tealInk, 'end', '700'))
  p.push(m4Dtxt(X(90), 196, 'θ (degrees)', 11, m4Dpal.teal, 'middle'))
  p.push(m4Dtxt(X(0) - 4, 40, 'Δλ (pm)', 11, m4Dpal.teal, 'end', '700'))
  return m4Dsvg(460, 210, 'The mini shift curve with the three exam angles marked: 0.32510 picometres at 30 degrees, 2.42631 at 90 and 4.85262 at 180', p)
}

/* solution figure — the two-peak mini sketch */
const m4DSolPeaks = (): string => {
  const p: string[] = []
  const peak1: string[] = []
  const peak2: string[] = []
  for (let x = 40; x <= 440; x += 4) {
    const I1 = 92 * Math.exp(-Math.pow((x - 150) / 22, 2))
    const I2 = 62 * Math.exp(-Math.pow((x - 268) / 34, 2))
    peak1.push(`${m4Dr(x)},${m4Dr(140 - I1)}`)
    peak2.push(`${m4Dr(x)},${m4Dr(140 - I2)}`)
  }
  p.push(m4Dpoly(peak2, m4Dpal.teal, 2.4))
  p.push(m4Dpoly(peak1, m4Dpal.orange, 2.4))
  p.push(m4Dline(40, 140, 444, 140, m4Dpal.green, 1.8))
  p.push(m4Ddot(150, 140, m4Dpal.orange, 4.5))
  p.push(m4Ddot(268, 140, m4Dpal.teal, 4.5))
  p.push(m4Dline(150, 152, 268, 152, m4Dpal.amber, 1.8))
  p.push(m4Dtxt(209, 170, 'Δλ = λ_C(1−cosθ)', 11, m4Dpal.amber, 'middle', '700'))
  p.push(m4Dtxt(150, 36, 'λ — unshifted witness', 11, m4Dpal.orange, 'middle', '700'))
  p.push(m4Dtxt(286, 64, 'λ′ — shifted line', 11, m4Dpal.tealInk, 'middle', '700'))
  p.push(m4Dtxt(240, 190, 'wavelength →', 10.5, m4Dpal.teal, 'middle'))
  return m4Dsvg(460, 205, 'The two-peak mini sketch: the unshifted witness line at lambda beside the shifted Compton line at lambda-prime, separated by the shift dlam', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4D: Lesson = {
  id: 'mod-compton-kinematics',
  number: '4.4',
  title: 'Compton Kinematics',
  concepts: [
    'the Compton effect (1923)',
    'the two-peak scattered spectrum',
    'the Compton wavelength λ_C = h/(mₑ·c) = 2.42631 pm',
    'the shift law Δλ = λ_C(1−cosθ)',
    'the energy ledger E′ = E/(1 + ε(1−cosθ))',
    'the backscatter peak at 180°',
    'the bound-electron witness (the unshifted line)',
    'the photon momentum p = h/λ',
  ],
  objectives: [
    'recount the 1923 Compton experiment and explain why classical wave theory cannot move the scattered wavelength',
    'derive Δλ = λ_C(1−cosθ) from energy and both momentum components for a photon–free-electron collision',
    'read the angle register: Δλ at 0, 30, 60, 90, 120 and 180°, from 0 to the ceiling 2λ_C = 4.85262 pm',
    'run the energy ledger: λ′, E′ and the recoil energy Tₑ = E − E′ for any photon and any angle',
    'explain why visible light hides the shift (500 nm carries the fraction 9.7e-6 at 180°) while 662 keV γ-rays wear it openly',
    'explain the unshifted peak as the bound-electron witness and quote the photon momentum p = h/λ = 9.33e-24 kg·m/s for a 71 pm photon',
  ],
  prerequisites: ['mod-the-continuous-limit', 'mod-photons-have-momentum'],
  sources: ['codata-2018', 'compton-1923', 'openstax-up3-compton'],
  blocks: [
    { kind: 'para', text: "Lesson 4.2 gave the continuum its wall and lesson 4.3 gave the spikes their shells; both were emission stories — photons born inside the target. This lesson is a scattering story: photons already made, colliding with electrons on their way out. In 1923 Arthur Compton fired a monochromatic X-ray beam at a block of graphite and read the scattered beam with a crystal spectrometer, angle by angle. What he found should have been impossible: the scattered beam carried TWO wavelengths — the original line, untouched, and a second, longer line beside it. The wave theory of scattering had no room for that second line. A classical wave sweeping past a free electron shakes it, and the shaking electron re-radiates at exactly the driving frequency: the wavelength cannot move. Yet it moved, and the amount it moved depended on nothing but the angle." },

    { kind: 'para', text: "The quantum reading of the experiment is a billiard game. The photon is a particle with energy E = hc/λ and momentum p = h/λ — the momentum face earned in the prerequisites, where radiation pressure and the photon's kick were made concrete. It strikes a free electron, hands over part of its energy and momentum, and leaves with a longer wavelength λ′ = λ + Δλ while the electron recoils with the difference. The startling regularity is the fingerprint of a two-body collision: the shift Δλ depends only on the scattering angle θ — not on the incident wavelength, not on the target material, not on the beam intensity. Wavelength-blind, target-blind, intensity-blind: an angle-only law is exactly what conservation of energy and momentum produces when one of the two colliders has no internal structure to remember." },

    { kind: 'para', text: "The plan of this lesson follows the billiard inward. First the full derivation: three conservation equations, one elimination, and the shift law Δλ = λ_C(1−cosθ) with its natural unit λ_C = 2.42631 pm. Then the angle register — the shift read at six angles from 0° to 180°. Then the energy ledger: how the photon's energy divides between the scattered quantum and the recoil electron, for the 71 pm X-ray and the 662 keV γ-ray alike. Then the embarrassment of visible light, where the shift exists but drowns in the fifth decimal place. And finally the two peaks themselves — because the scattered beam's second, unshifted line is not a blemish on the theory but its best witness." },

    { kind: 'callout', tone: 'historical', title: 'Compton, 1923 — the paper that made the photon a billiard ball', text: "Arthur Holly Compton published 'A Quantum Theory of the Scattering of X-Rays by Light Elements' in 1923, scattering molybdenum K-alpha radiation off a graphite target and reading the shifted line with a crystal spectrometer. The same result was reached independently by Peter Debye. Classical electromagnetism — Thomson scattering — predicted re-radiation at the driving frequency only, and the doubled line forced physics to treat light quanta as carriers of directed momentum. The Nobel Prize followed in 1927, shared with C. T. R. Wilson. This lesson's derivation is Compton's own argument, cleaned of its period notation." },

    { kind: 'heading', text: 'The Billiard Derivation' },
    { kind: 'para', text: "Set the collision on the table. A photon of energy E = hc/λ and momentum h/λ meets a free electron at rest — rest energy mₑc², the electron's own currency of simply existing, worth 511 keV. After the collision a photon of energy E′ = hc/λ′ leaves at scattering angle θ, and the electron recoils with momentum pₑ and kinetic energy Tₑ at whatever angle the ledger demands. Three conservation equations govern the event — one for energy, one for each component of momentum — and the electron's recoil angle is an unknown we do not care about. The geometry figure below shows every quantity the bookkeeping must name; the derivation then eliminates the electron entirely and leaves the photon alone with the angle." },
    { kind: 'figure', caption: "The scattering geometry: an incident photon of wavelength λ strikes a free electron at rest, the scattered photon λ′ leaves at angle θ from the incident direction, and the electron recoils with momentum pₑ and kinetic energy Tₑ = E − E′. Energy and both momentum components together pin θ, λ′ and Tₑ — one collision, one answer.", svg: m4DFigGeometry() },
    { kind: 'derivation', title: 'From three conservation equations to the shift law', statement: "A photon of wavelength λ scatters off a free electron at rest; the scattered photon λ′ leaves at angle θ. Show that the wavelength shift is Δλ = λ_C(1−cosθ), independent of λ and of the target.", steps: [
      { label: 'Name the three currencies', formula: "E = \\frac{hc}{\\lambda}, \\qquad E' = \\frac{hc}{\\lambda'}, \\qquad \\text{electron rest energy} = m_e c^2", explanation: "The photon carries energy and momentum in the ratio c; the electron starts at rest, so its initial energy is its rest energy mₑc² and its initial momentum is zero." },
      { label: 'Conserve energy', formula: "E + m_e c^2 = E' + \\sqrt{(m_e c^2)^2 + p_e^2 c^2}", explanation: "The recoiling electron's total energy is the relativistic square root — rest energy plus the momentum term. Subtracting mₑc² from both sides later will isolate the electron's kinetic share Tₑ." },
      { label: 'Conserve momentum, both components', formula: "\\frac{h}{\\lambda} = \\frac{h}{\\lambda'}\\cos\\theta + p_e\\cos\\varphi, \\qquad 0 = \\frac{h}{\\lambda'}\\sin\\theta - p_e\\sin\\varphi", explanation: "Along the incident direction and across it, the photon's before-momentum must equal the after-momenta of the scattered photon (at angle θ) and the electron (at angle φ). Two equations, one unwanted unknown φ." },
      { label: 'Eliminate the recoil angle', formula: "p_e^2 c^2 = E^2 + E'^2 - 2EE'\\cos\\theta", explanation: "Square both momentum equations and add: the electron's terms survive, the angle φ dies in the identity cos²φ + sin²φ = 1, and the photon–photon geometry remains. This is the momentum triangle read in energy units." },
      { label: 'Isolate the electron from the energy equation', formula: "p_e^2 c^2 = (E - E')^2 + 2(E - E')\\, m_e c^2", explanation: "Move E′ to the left, square the relativistic energy relation, and the rest-energy term cancels: the electron's squared momentum is what the energy loss E − E′ buys, at rate mₑc²." },
      { label: 'Equate the two faces of pₑ²c² and divide by EE′', formula: "EE'(1 - \\cos\\theta) = (E - E')\\, m_e c^2", explanation: "Set the momentum face equal to the energy face; the E² and E′² terms cancel, leaving a relation with no electron variables at all. Divide by EE′mₑc² and substitute E = hc/λ twice: the 1/E′ − 1/E structure turns into λ′ − λ." },
    ], result: "λ′ − λ = (h/mₑc)(1−cosθ) = λ_C(1−cosθ), with λ_C = h/(mₑc) = 2.42631 pm — the shift depends on the angle alone, never on the wavelength, never on the target." },

    { kind: 'equation', latex: "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}\\,(1-\\cos\\theta) = \\lambda_C(1-\\cos\\theta) \\tag{1}", note: "the Compton shift law. Δλ is an absolute length, capped at 2λ_C = 4.85262 pm at backscatter and exactly zero at θ = 0. No wavelength, no target, no intensity appears anywhere in it — which is precisely why the 1923 graphite photograph could not be classical." },
    { kind: 'para', text: "The constant λ_C deserves its own slow read. Assemble it from the CODATA-2018 constants — h = 6.62607×10⁻³⁴ J·s, mₑ = 9.109×10⁻³¹ kg, c = 2.99792458×10⁸ m/s — and out comes λ_C = h/(mₑc) = 2.42631×10⁻¹² m = 2.42631 pm. It is a length built from nothing but Planck's constant, the electron's mass and the speed of light: a natural unit with no knob to turn. Physically it is the shift a photon suffers at a right angle — one λ_C per 90° of bend — and it is also the wavelength at which a photon's momentum h/λ exactly equals the electron's characteristic momentum mₑc. Hard photons punch far below that scale; soft photons coast far above it. Everything surprising about this lesson falls out of that one sentence." },
    { kind: 'callout', tone: 'definition', title: 'The Compton wavelength', text: "λ_C = h/(mₑc) = 2.42631 pm. Two readings, both exact: it is the wavelength shift at a scattering angle of 90°, and it is the wavelength whose photon carries momentum mₑc — the momentum scale of the electron itself. The maximum shift, at 180° backscatter, is 2λ_C = 4.85262 pm. The constant contains no reference to any experiment: it is arithmetic on three CODATA-2018 constants." },
    { kind: 'terms', items: [
      { term: 'Compton effect', def: 'the lengthening of a photon\'s wavelength when it scatters off a free electron — the billiard collision of this lesson, with shift Δλ = λ_C(1−cosθ).' },
      { term: 'scattering angle θ', def: 'the angle between the outgoing photon and the incident direction: 0° is the forward ray (no shift), 90° is the right angle (one λ_C), 180° is backscatter (the ceiling 2λ_C).' },
      { term: 'Compton wavelength λ_C', def: 'h/(mₑc) = 2.42631 pm — the shift per right angle, built from three constants, with no dependence on wavelength or material.' },
      { term: 'recoil electron', def: 'the struck electron, which carries the momentum and kinetic energy Tₑ = E − E′ the photon gave up; its recoil direction is fixed by momentum balance but never enters the shift law.' },
      { term: 'backscatter', def: 'scattering at θ = 180°, where the photon reverses direction, hands the electron the largest possible recoil, and keeps only E/(1 + 2ε) of its energy.' },
      { term: 'bound-electron witness', def: 'the unshifted peak in a scattered spectrum — photons that hit electrons bound so tightly the whole atom takes the recoil, collapsing the shift to nearly zero.' },
    ] },

    { kind: 'heading', text: 'The Angle Register' },
    { kind: 'para', text: "The shift law is one line of trigonometry, and its whole content fits in a table. Evaluate 1−cosθ at six angles and multiply by λ_C = 2.42631 pm: zero at 0°, 0.32510 pm at 30°, 1.21316 pm at 60°, one full λ_C at 90°, 3.63947 pm at 120°, and the ceiling 4.85262 pm at 180°. The shift-curve figure below plots the register as a curve: the first half-circle of the cosine bow, climbing monotonically from zero to its backscatter peak, with a mirrored descent (beyond 180°, in the full circle) that would carry it back to zero at 360°. Every scattered photon in every material in the universe walks this same curve — it is the only route from incident to scattered wavelength." },
    { kind: 'figure', caption: "The shift curve: Δλ = λ_C(1−cosθ) from 0° to 180°, with the register points at 0, 0.32510, 1.21316, 2.42631, 3.63947 and 4.85262 pm. The curve rides the first half-circle of the cosine bow to the ceiling 2λ_C = 4.85262 pm at backscatter; it depends on the angle alone — never on λ, never on the target.", svg: m4DFigShiftCurve() },
    { kind: 'table', caption: 'the Δλ-vs-angle register: six angles, one law, λ_C = 2.42631 pm throughout', head: ['θ', '1−cosθ', 'Δλ = λ_C(1−cosθ) (pm)', 'the reading'], rows: [
      ['0°', '0.000', '0.00000', 'the forward ray keeps λ exactly — no collision, no shift'],
      ['30°', '0.134', '0.32510', 'a gentle lean; the shift is a sixth of the ceiling'],
      ['60°', '0.500', '1.21316', 'exactly half a λ_C — the cosine\'s clean 0.5'],
      ['90°', '1.000', '2.42631', 'one full Compton wavelength per right angle'],
      ['120°', '1.500', '3.63947', 'one and a half λ_C, the mirror of the 60° row'],
      ['180°', '2.000', '4.85262', 'the ceiling: 2λ_C at backscatter, the maximum any photon can suffer'],
    ] },
    { kind: 'para', text: "Read the register twice. First as arithmetic: the 60° and 120° rows are the cosine's own symmetry — 1−cos60° = 0.5 and 1−cos120° = 1.5 — so the shifts halve and triple λ_C exactly, and the 30° row at 0.32510 pm is the OpenStax cross-check value: a 71 pm photon at 30° comes out at λ′ = 71 + 0.32510 = 71.3251 pm, which rounds to 71.33 pm. Second as a ceiling: no scattering event, at any angle, in any target, can shift a photon by more than 4.85262 pm. A proposed scattered wavelength shorter than λ + 0 is illegal; a proposed shift beyond 2λ_C is illegal; and everything between is the curve's to command. The register is also wavelength-blind — the same six rows govern the 71 pm X-ray, the 662 keV γ-ray and 500 nm light, a fact whose consequences fill the rest of this lesson." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: "Four moves examiners drill from this section: (1) know 1−cosθ cold at the six register angles — 0, 0.134, 0.5, 1, 1.5, 2; (2) the ceiling is 2λ_C = 4.85262 pm and it is angle-absolute; (3) λ′ = λ + Δλ — the scattered wavelength is the LONGER one, always added, never subtracted; (4) the shift is angle-only, so two different incident wavelengths scattered at the same angle shift by the SAME picometres but different fractions. Every exercise below is exam-style." },

    { kind: 'heading', text: 'The Energy Ledger' },
    { kind: 'para', text: "The shift law speaks in wavelengths; detectors speak in energy. Convert once and the whole ledger folds into a single division. With λ′ = λ + λ_C(1−cosθ) and E = hc/λ, the scattered energy becomes E′ = E/(1 + ε(1−cosθ)), where ε = E/(mₑc²) is the photon's punch measured against the electron's rest energy of 511 keV. The recoil electron takes the difference: Tₑ = E − E′. The parameter ε is the dial that grades the violence: an X-ray with ε ≈ 0.03 nudges the electron; a γ-ray with ε = 1.2955 — the 662 keV photon — fights the electron at its own weight: the ledger splits nearly in half at right angles, and at backscatter the γ-ray keeps barely more than a quarter of its budget." },
    { kind: 'equation', latex: "E' = \\frac{E}{1 + \\varepsilon(1-\\cos\\theta)}, \\qquad \\varepsilon = \\frac{E}{m_e c^2}, \\qquad T_e = E - E' \\tag{2}", note: "the energy ledger. ε = E/(mₑc²) grades the punch: 71 pm gives ε = 0.034173, a tickle; 662 keV gives ε = 1.2955, a slug. At 90° the 662 keV photon keeps E′ = 288.39 keV and the electron takes Tₑ = 373.61 keV; at 180° it keeps only 184.35 keV and the electron takes 477.65 keV." },
    { kind: 'example', title: 'The 71 pm photon at 90°: λ′, E′ and the recoil', steps: [
      "Sol. Split the wavelength ledger from the energy ledger.",
      "Take the incident energy: E = 1239.842/71.0 = 17.4626 keV — the one-division engine of lesson 4.2, reused.",
      "Now, the shift: at 90°, Δλ = λ_C = 2.42631 pm, so λ′ = 71 + 2.42631 = 73.4263 pm — the scattered photon is longer by exactly one natural unit.",
      "Now, the scattered energy: E′ = 1239.842/73.4263 = 16.8856 keV.",
      "Check the balance: Tₑ = E − E′ = 17.4626 − 16.8856 = 0.5770 keV, and 16.8856 + 0.5770 = 17.4626 keV — the ledger closes to the last digit.",
      "Hence λ′ = 73.4263 pm, E′ = 16.8856 keV, Tₑ = 0.5770 keV — the electron's share is 3.3% of the budget, a nudge, not a slug.",
    ], answer: "λ′ = 73.4263 pm, E′ = 16.8856 keV, Tₑ = 0.5770 keV — the ledger balances at 17.4626 keV" },
    { kind: 'para', text: "Scale the same bookkeeping up to the γ-ray and the ledger turns violent. The 662 keV photon — the workhorse calibration line of nuclear spectroscopy — carries ε = 662/511 = 1.2955: the photon outweighs the electron's rest energy. The ledger figure below stacks the split as bars in both rows: at 90° the photon keeps 288.39 keV and the electron takes 373.61 keV — more than half the budget; at 180° the photon keeps just 184.35 keV, a 27.85% survival fraction, while the electron takes 477.65 keV. Backscatter is how a γ-ray dumps most of its energy into matter in a single collision, and the figure's two rows are the whole story: same budget, same law, one dial turned from 90° to 180°." },
    { kind: 'figure', caption: "The 662 keV energy ledger at the two exam angles: at 90° the split is E′ = 288.39 keV plus Tₑ = 373.61 keV; at 180° backscatter it is E′ = 184.35 keV plus Tₑ = 477.65 keV. Both bars total 662 keV — the ledger always balances, and backscatter hands most of the budget to the electron.", svg: m4DFigLedger662() },
    { kind: 'table', caption: 'the energy ledger for the two register photons: ε = E/(mₑc²) grades the punch, the angle picks the row', head: ['photon', 'E (keV)', 'ε = E/(mₑc²)', 'θ', 'λ′ (pm)', 'E′ (keV)', 'Tₑ (keV)'], rows: [
      ['71 pm X-ray', '17.4626', '0.034173', '90°', '73.4263', '16.8856', '0.5770'],
      ['662 keV γ-ray', '662', '1.2955', '90°', '4.2992', '288.39', '373.61'],
      ['662 keV γ-ray', '662', '1.2955', '180°', '6.7255', '184.35', '477.65'],
    ] },
    { kind: 'example', title: 'The 662 keV γ-ray at 180°: the backscatter ledger', steps: [
      "Sol. Split the punch from the split.",
      "Take the punch: ε = 662/511 = 1.2955 — the photon's energy in units of the electron's rest energy.",
      "Now, the backscatter denominator: 1 + ε(1−cos180°) = 1 + 2 × 1.2955 = 3.5910.",
      "Now, the split: E′ = 662/3.5910 = 184.35 keV, so Tₑ = 662 − 184.35 = 477.65 keV.",
      "Check the wavelength face: λ = 1239.842/662 = 1.8729 pm, λ′ = 1.8729 + 4.85262 = 6.7255 pm, and 1239.842/6.7255 = 184.35 keV — both faces agree.",
      "Hence at backscatter the photon keeps 184.35 keV — 27.85% of its budget — and the electron takes 477.65 keV, the largest recoil the ledger allows.",
    ], answer: "E′ = 184.35 keV, Tₑ = 477.65 keV — the photon keeps 27.85%, the electron takes the rest" },
    { kind: 'para', text: "The register's gentlest row closes the loop with the textbook's own worked pair. Scatter the 71 pm photon at 30° instead: Δλ = 0.32510 pm, so λ′ = 71.3251 pm — the OpenStax cross-check verbatim — and the energies follow the same two divisions: E′ = 1239.842/71.3251 = 17.3830 keV, leaving Tₑ = 17.4626 − 17.3830 = 0.0796 keV for the electron. Notice what did the work: two divisions and one addition, no new physics. That is the quiet strength of the shift law — once Δλ is read off the angle register, the entire energy ledger is lesson 4.2's one-division engine run twice, and the balance E′ + Tₑ = E is automatic because both energies were converted from wavelengths of the SAME photon budget." },
    { kind: 'callout', tone: 'warn', title: 'The ledger has two currencies — keep them apart', text: "Wavelengths add; energies subtract. The shift law lives in wavelength currency: λ′ = λ + Δλ. The conservation law lives in energy currency: E′ + Tₑ = E. To move between them you must convert through hc (the 1239.842 engine) — you may never add an energy to a wavelength, subtract wavelengths to get an energy, or pretend ΔE corresponds to Δλ without the division. The classic exam wreckage: computing Tₑ as hc×Δλ/λ² and trusting it to four figures. It is an approximation, not the ledger; the ledger runs E′ = E/(1 + ε(1−cosθ)) exactly." },

    { kind: 'heading', text: 'Why Visible Light Hides It' },
    { kind: 'para', text: "Here is the puzzle the effect's history forces: if photons always shift, why did optics never notice? Because the shift is absolute while the visibility is fractional. The same ceiling of 4.85262 pm sits over every photon, but the fraction it represents depends on the wavelength it lands on — Δλ/λ = ε(1−cosθ), the punch parameter again, now read as a percentage. For the 71 pm X-ray at 90° the fraction is 2.42631/71 = 0.034173 — 3.42%, comfortably resolvable by a crystal spectrometer. For 500 nm green light at 180° the fraction is 4.85262/500000 = 9.7e-6 — a shift of four parts in a million, drowned inside any real spectral line's width. The fractional shift scales with the photon's energy: hard photons wear the effect, soft photons hide it." },
    { kind: 'example', title: '500 nm visible light at 180°: the fraction 9.7e-6', steps: [
      "Sol. Split the absolute shift from the relative fraction.",
      "Take the ceiling: at 180° the shift is Δλ = 4.85262 pm — the same for a green photon as for a γ-ray.",
      "Now, match the units: 500 nm = 5×10⁵ pm.",
      "Now, the fraction: 4.85262/5×10⁵ = 9.7e-6, so λ′ = 500.0049 nm — five decimal places into the noise.",
      "Check the energy face: a 500 nm photon carries 1239.842/500 = 2.4797 eV, so the electron's recoil is roughly E × 9.7e-6 ≈ 2.4×10⁻⁵ eV — a kick no instrument feels.",
      "Hence the shift exists but the fraction is 9.7e-6: visible light hides Compton inside its own linewidth, and the effect belongs to X-rays and γ-rays.",
    ], answer: "fraction 9.7e-6 — λ′ = 500.0049 nm, recoil ≈ 2.4×10⁻⁵ eV: invisible in optics" },
    { kind: 'para', text: "The momentum face completes the billiard. A photon of wavelength λ carries p = h/λ, and the 71 pm photon's momentum is 6.62607×10⁻³⁴/71×10⁻¹² = 9.33×10⁻²⁴ kg·m/s — small by everyday standards, but directed, and every bit of it must be returned by the scattered photon and the recoil electron together. That directed momentum is why the shift depends on angle at all: at θ = 0 the photon keeps its full momentum and the electron never moves; at 180° the photon reverses, so the electron must absorb double the incoming momentum — the largest recoil, hence the largest shift, hence the ceiling 2λ_C. The angle register is the momentum triangle wearing a wavelength costume, and the 9.33×10⁻²⁴ figure is the quantity that gets balanced at every point of the geometry figure." },
    { kind: 'callout', tone: 'insight', title: 'One law, three currencies', text: "The same collision reads in three units. In wavelength currency, the shift is absolute: Δλ = λ_C(1−cosθ), capped at 4.85262 pm. In energy currency, the split is graded by ε: E′ = E/(1 + ε(1−cosθ)). In momentum currency, the angle is the triangle: forward keeps everything, backscatter reverses everything. The constants h, c and mₑ appear in all three — λ_C, 511 keV, h/λ — which is why one derivation buys every ledger in this lesson." },

    { kind: 'heading', text: 'The Two Peaks' },
    { kind: 'para', text: "A real scattered spectrum refuses to be one line. The two-peak figure below shows what the detector actually records from the 71 pm primary at 90°: the shifted Compton line at λ′ = 73.4263 pm, exactly where the register put it — and beside it, at the original 71 pm, a second peak the classical theory would have predicted and the billiard theory, at first glance, cannot. The second line is not contamination of the beam, not detector drift, and not a failure of the shift law. It is photons that collided with a different partner: electrons bound so tightly to their atoms that the collision's recoil is taken by the whole atom. The atom is tens of thousands of times heavier than the electron, its ε is tens of thousands of times smaller, and the shift collapses to unmeasurable — the line stays put." },
    { kind: 'figure', caption: "The two-peak scattered spectrum from a 71 pm primary at 90°: the shifted free-electron line at λ′ = 73.4263 pm — one λ_C of shift — beside the unshifted bound-electron witness at λ = 71 pm, whose recoil was taken by whole atoms. The bracket between the peaks is Δλ = 2.42631 pm.", svg: m4DFigTwoPeaks() },
    { kind: 'para', text: "The unshifted peak is therefore a witness, and a useful one. Its presence proves the target holds tightly-bound electrons; its height relative to the shifted peak tracks how much of the electron population is bound versus effectively free — loosely-held outer electrons behave as free billiard partners and feed the shifted line, while inner-shell electrons anchor the unshifted one. The reading discipline follows: compute the free-electron line's position first — λ + λ_C(1−cosθ), always longer — and anything sitting exactly at λ is the witness, not the physics. Compton's 1923 spectra show both peaks for every scattering angle, and the gap between them grows along the angle register from 0.32510 pm at 30° to 4.85262 pm at 180° — the two-peak figure's bracket stretched and restretched by nothing but the cosine." },
    { kind: 'callout', tone: 'warn', title: 'The shift can never go the other way', text: "The scattered wavelength ONLY lengthens. Δλ = λ_C(1−cosθ) is non-negative for every angle — zero only at θ = 0, where there is no collision to speak of — and no material, no field, no clever geometry shortens a photon this way. A student who computes λ′ < λ has flipped a sign: check that 1−cosθ came out positive, that θ was measured from the FORWARD direction, and that the addition λ′ = λ + Δλ was not inverted. The only wavelength-shortening collision in the syllabus is the one that never happened." },

    { kind: 'formula', name: 'The Compton shift law', latex: '\\Delta\\lambda = \\lambda_C(1-\\cos\\theta)', note: "the angle-only shift: 0° → 0, 90° → λ_C = 2.42631 pm, 180° → 2λ_C = 4.85262 pm; independent of wavelength, target and intensity" },
    { kind: 'formula', name: 'The Compton wavelength', latex: '\\lambda_C = \\frac{h}{m_e c} = 2.42631\\ \\text{pm}', note: "assembled from CODATA-2018 constants; the right-angle shift and the wavelength at which photon momentum equals mₑc" },
    { kind: 'formula', name: 'The scattered-photon energy', latex: "E' = \\frac{E}{1 + \\varepsilon(1-\\cos\\theta)}, \\quad \\varepsilon = \\frac{E}{m_e c^2}", note: "the energy ledger: 71 pm at 90° → 16.8856 keV (Tₑ = 0.5770); 662 keV at 90° → 288.39 + 373.61; at 180° → 184.35 + 477.65" },
    { kind: 'formula', name: 'The photon momentum', latex: 'p = \\frac{h}{\\lambda}', note: "the billiard's currency: a 71 pm photon carries 9.33×10⁻²⁴ kg·m/s, all of which must be returned by the scattered photon plus the recoil electron" },
    { kind: 'para', text: "From the above discussion, it follows that Compton kinematics is energy and momentum conservation wearing X-ray clothes. One derivation — three equations, one elimination — produces an angle-only shift law, a natural length scale λ_C = 2.42631 pm, an energy ledger graded by ε, and a ceiling 2λ_C that no photon can beat. The register reads the law at six angles; the ledgers run it for the 71 pm X-ray and the 662 keV γ-ray; visible light's 9.7e-6 explains a century of optical silence; and the unshifted peak turns the theory's apparent failure into its finest witness. The next lesson returns to the machine that makes the photons — the Coolidge tube — with its filaments, its rotating anodes and its heat problem." },

    { kind: 'quiz', title: 'Self-check — the billiard in three currencies', items: [
      {
        q: 'At θ = 180° the Compton shift Δλ equals',
        options: [
          '0 pm — the photon reverses direction but keeps its wavelength',
          '0.32510 pm, since 180° is six times 30°',
          '2.42631 pm — one λ_C, the same shift as 90°',
          'a value that depends on the incident wavelength — longer λ, larger shift',
          '4.85262 pm = 2λ_C — the ceiling, independent of the incident wavelength',
        ],
        answer: 4,
        explain: 'The shift law multiplies λ_C = 2.42631 pm by 1−cos180° = 2, giving the absolute ceiling 4.85262 pm with no wavelength anywhere in it. Option 2 is the 90° value (one λ_C, not two); option 1 multiplies the wrong register row by the wrong factor; option 3 invents a wavelength dependence the derivation eliminated; option 0 mistakes reversal for survival — a backscattered photon is the one that changes most.',
      },
      {
        q: 'A graphite target scatters the 71 pm line at 90°. Beside the shifted line at 73.4263 pm the detector sees a peak still at 71 pm. The correct reading is',
        options: [
          'the crystal spectrometer drifted between calibrations',
          'some photons scattered off protons, whose smaller mass gives a smaller shift',
          'the incident beam contained two wavelengths from the start',
          'photons struck tightly-bound electrons and the WHOLE atom took the recoil — the bound-electron witness, its shift collapsed to nearly zero',
          'the shifted photons lost energy to heat inside the graphite on the way out',
        ],
        answer: 3,
        explain: 'The unshifted peak is the bound-electron witness: when the recoiling mass is the whole atom instead of one electron, the mass in λ_C = h/(mc) grows tens of thousands of times and the shift collapses below measurement. Option 2 is refuted by the incident beam being monochromatic (and both peaks would then shift apart at every angle); option 1 has the proton\'s mass the wrong way round — protons are heavier, and heavier means smaller shift, not a second visible line; option 0 is the calibration excuse the experiment was built to kill; option 4 confuses absorption with elastic scattering.',
      },
      {
        q: 'A 500 nm visible photon backscatters at 180°. Its wavelength becomes',
        options: [
          '500.0049 nm — the ceiling shift 4.85262 pm added, a fractional change of 9.7e-6',
          '504.85 nm — the shift is 4.85262 nm at 180°',
          '495.15 nm — the photon shortens on backscatter',
          '509.7 nm — the shift scales with the wavelength, 500 nm × 0.0194',
          'undefined — Compton scattering does not occur for visible light',
        ],
        answer: 0,
        explain: 'The shift is absolute — Δλ = 2λ_C = 4.85262 pm = 0.00485262 nm at 180°, for a green photon exactly as for a γ-ray — so λ′ = 500.0049 nm, the fraction 9.7e-6. Option 1 mistakes picometres for nanometres (a thousandfold slip); option 2 runs the shift backwards, violating the only-lengthens law; option 3 invents a proportional shift the angle-only law forbids; option 4 is the classic overreach — the collision happens, the shift just drowns inside the line width.',
      },
      {
        q: 'A 662 keV γ-ray scatters at 90° off a free electron. The recoil electron\'s kinetic energy is',
        options: [
          '662 keV — the photon gives up everything at a right angle',
          '373.61 keV, since the scattered photon keeps E′ = 288.39 keV',
          '331 keV — the two share the budget equally at 90°',
          '477.65 keV — the recoil energy is the same at every angle above 90°',
          '288.39 keV — that is what the electron takes; the photon keeps 373.61 keV',
        ],
        answer: 1,
        explain: 'At 90° the ledger runs E′ = 662/(1 + ε) with ε = 662/511 = 1.2955: E′ = 662/2.2955 = 288.39 keV, so Tₑ = 662 − 288.39 = 373.61 keV. Option 4 swaps the two shares; option 2 invents an equal split that only the ε = 0 limit approaches; option 3 quotes the 180° recoil (477.65 keV), which is the MAXIMUM, not the 90° value; option 0 forgets the scattered photon always keeps some energy — the forward ray keeps it all, and 90° is not forward.',
      },
      {
        q: 'Which statement about the scattered wavelength λ′ is exactly right?',
        options: [
          'it can fall below λ at small angles, since cosθ is positive there',
          'it depends on the target material — heavier atoms shorten the shift',
          'it equals λ for any angle when the electron is initially moving',
          'it lengthens only for angles above 90°, where the cosine is negative',
          'it ONLY lengthens — Δλ = λ_C(1−cosθ) ≥ 0, zero only at θ = 0, independent of λ and of the target',
        ],
        answer: 4,
        explain: 'The derivation\'s result is airtight: 1−cosθ is non-negative for every angle, so Δλ ≥ 0 with equality only at θ = 0, and neither λ nor the target appears in the law. Option 0 flips the sign of the shift; option 1 mistakes the bound-electron witness (which changes the recoiling mass, not the free-electron law) for a material dependence of the shift; option 2 belongs to a different collision the syllabus does not run; option 3 misreads 1−cosθ, which is positive below 90° too — 0.134 at 30°, 0.5 at 60°.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the shift register and the ledgers', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the two experimental facts of the 1923 graphite scattering that classical wave theory cannot explain, and name the one feature the classical theory CAN account for.',
          solution: [
            'Sol. Split the observed pair from the classical prediction.',
            'Take fact one: the scattered beam carries TWO wavelengths — the original line and a longer line beside it, where classical re-radiation allows only the driving frequency itself.',
            'Now, fact two: the separation between the two lines depends only on the scattering angle — 2.42631 pm at 90°, 4.85262 pm at 180° — with no reference to wavelength, target or intensity.',
            'Check the classical side: Thomson scattering does predict an unshifted component, because a shaken electron re-radiates at the driving frequency — which is why classical theory survives the unshifted peak and dies on the shifted one.',
            'Hence the doubled line and its angle-only law are the two facts the wave theory cannot own; the unshifted component is the one feature it shares.',
          ],
          answer: 'the doubled scattered line and its angle-only separation; classical theory can account only for the unshifted component',
        },
        {
          q: 'Define the Compton wavelength λ_C from three CODATA-2018 constants, evaluate it, and state its meaning at 90° and at 180°.',
          solution: [
            'Sol. Split the definition from the two readings.',
            'Take the definition: λ_C = h/(mₑc) — Planck\'s constant over the electron\'s momentum scale, assembled from constants alone with no experimental knob.',
            'Now, the evaluation: λ_C = 6.62607×10⁻³⁴/(9.109×10⁻³¹ × 2.99792458×10⁸) = 2.42631×10⁻¹² m = 2.42631 pm.',
            'Now, the right-angle reading: Δλ(90°) = λ_C(1−cos90°) = 2.42631 pm — one full λ_C of shift per 90° of bend.',
            'Check the backscatter reading: Δλ(180°) = λ_C(1−cos180°) = 2λ_C = 4.85262 pm — the ceiling, since 1−cosθ can never exceed 2.',
            'Hence λ_C = 2.42631 pm: the right-angle shift, with the backscatter ceiling at twice it.',
          ],
          answer: 'λ_C = h/(mₑc) = 2.42631 pm; shift 2.42631 pm at 90°, ceiling 2λ_C = 4.85262 pm at 180°',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute the Compton shift at 90° and at 180°, and state why the second value can never be exceeded.',
          solution: [
            'Sol. Split the two angle reads from the ceiling argument.',
            'Take the 90° read: Δλ = λ_C(1−cos90°) = 2.42631 × 1 = 2.42631 pm.',
            'Now, the 180° read: Δλ = 2.42631 × (1−cos180°) = 2.42631 × 2 = 4.85262 pm.',
            'Check the ceiling logic: 1−cosθ runs from 0 to 2 as θ runs from 0° to 180°, so no angle — and no target, and no wavelength — can push the shift beyond 2λ_C = 4.85262 pm.',
            'Hence 2.42631 pm at 90° and the absolute ceiling 4.85262 pm at 180°.',
          ],
          answer: 'Δλ(90°) = 2.42631 pm; Δλ(180°) = 4.85262 pm = 2λ_C, the maximum any photon can suffer',
        },
        {
          q: 'exam-style — Compute the shift at 60° and verify that it is exactly half the shift at 90°.',
          solution: [
            'Sol. Split the cosine read from the ratio check.',
            'Take the cosine: cos60° = 0.5, so 1−cos60° = 0.5 and Δλ = 2.42631 × 0.5 = 1.21316 pm.',
            'Now, the 90° comparison: Δλ(90°) = 2.42631 × 1 = 2.42631 pm.',
            'Check the ratio: 1.21316/2.42631 = 0.5000 — half the cosine term, half the shift, exactly.',
            'Hence Δλ(60°) = 1.21316 pm, one half of λ_C — the cosine\'s clean 0.5 doing all the work.',
          ],
          answer: 'Δλ(60°) = 1.21316 pm = λ_C/2 — exactly half the 90° shift',
        },
        {
          q: 'Compute the shift at 30° and at 120°, and state how many λ_C each shift carries.',
          solution: [
            'Sol. Split the two cosine reads.',
            'Take the 30° read: 1−cos30° = 1 − 0.8660 = 0.1340, so Δλ = 2.42631 × 0.1340 = 0.32510 pm.',
            'Now, the 120° read: 1−cos120° = 1 − (−0.5) = 1.5, so Δλ = 2.42631 × 1.5 = 3.63947 pm.',
            'Check the bookkeeping: the shifts are 0.134 λ_C and 1.5 λ_C — the cosine term decides, not the angle gap; 30° and 120° differ by 90°, but so do 0° and 90°, whose shifts differ by everything.',
            'Hence 0.32510 pm at 30° (a gentle lean) and 3.63947 pm at 120° (one and a half λ_C deep).',
          ],
          answer: 'Δλ(30°) = 0.32510 pm (0.134 λ_C); Δλ(120°) = 3.63947 pm (1.5 λ_C)',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — The 71 pm line scatters off graphite at 90°. Compute the scattered wavelength and the scattered photon\'s energy.',
          solution: [
            'Sol. Split the shift read from the energy conversion.',
            'Take the shift: at 90°, Δλ = λ_C = 2.42631 pm, so λ′ = 71 + 2.42631 = 73.4263 pm.',
            'Now, the energy: E′ = 1239.842/73.4263 = 16.8856 keV — the one-division engine of lesson 4.2, run on the scattered wavelength.',
            'Check against the incident face: the 71 pm photon carries 1239.842/71.0 = 17.4626 keV, so the photon gave up 0.5770 keV — energy the recoil electron must now carry.',
            'Hence λ′ = 73.4263 pm and E′ = 16.8856 keV — one λ_C longer, one division softer.',
          ],
          answer: 'λ′ = 73.4263 pm, E′ = 16.8856 keV',
          figures: [{ svg: m4DSolGeometry(), caption: 'The 90° collision for THIS solution: 71 pm in, 73.4263 pm out at a right angle, the electron recoiling with 0.5770 keV.' }],
        },
        {
          q: 'exam-style — OpenStax cross-check: a 71 pm photon scatters at 30°. Compute λ′ and verify the register\'s 0.32510 pm shift.',
          solution: [
            'Sol. Split the cosine read from the addition.',
            'Take the cosine: 1−cos30° = 0.1340, so Δλ = 2.42631 × 0.1340 = 0.32510 pm — the register\'s 30° row verbatim.',
            'Now, the addition: λ′ = 71 + 0.32510 = 71.3251 pm, which rounds to 71.33 pm — the textbook\'s worked pair.',
            'Check the legality: λ′ is longer than λ, as the only-lengthens law demands — the fractional change is 0.32510/71 = 0.0046, small because 30° is a gentle lean.',
            'Hence λ′ = 71.3251 pm at 30°, shift 0.32510 pm — the gentlest register row made visible.',
          ],
          answer: 'λ′ = 71.3251 pm (71.33 rounded), Δλ = 0.32510 pm',
        },
        {
          q: 'The 71 pm photon scatters at 120° instead of 90°. Compute λ′, E′ and the electron\'s share Tₑ.',
          solution: [
            'Sol. Split the shift from the ledger.',
            'Take the shift: 1−cos120° = 1.5, so Δλ = 2.42631 × 1.5 = 3.63947 pm and λ′ = 71 + 3.63947 = 74.6395 pm.',
            'Now, the scattered energy: E′ = 1239.842/74.6395 = 16.6111 keV.',
            'Now, the electron\'s share: Tₑ = 17.4626 − 16.6111 = 0.8515 keV — larger than the 90° recoil of 0.5770 keV, as the deeper angle demands.',
            'Check the balance: 16.6111 + 0.8515 = 17.4626 keV — the ledger closes.',
            'Hence λ′ = 74.6395 pm, E′ = 16.6111 keV, Tₑ = 0.8515 keV — one and a half λ_C of shift.',
          ],
          answer: 'λ′ = 74.6395 pm, E′ = 16.6111 keV, Tₑ = 0.8515 keV',
          figures: [{ svg: m4DSolCurve(), caption: 'The shift curve for THIS solution: 120° sits one and a half λ_C deep at 3.63947 pm, between the 90° and 180° register points.' }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — For the 71 pm photon at 90°, compute the recoil electron\'s kinetic energy Tₑ and verify the ledger balance.',
          solution: [
            'Sol. Split the two energies from their difference.',
            'Take the incident energy: E = 1239.842/71.0 = 17.4626 keV.',
            'Now, the scattered energy: λ′ = 71 + 2.42631 = 73.4263 pm gives E′ = 1239.842/73.4263 = 16.8856 keV.',
            'Now, the difference: Tₑ = 17.4626 − 16.8856 = 0.5770 keV.',
            'Check the balance: E′ + Tₑ = 16.8856 + 0.5770 = 17.4626 keV — the photon\'s budget closes exactly, as conservation demands.',
            'Hence Tₑ = 0.5770 keV — a nudge of a recoil, graded by ε = 0.034173.',
          ],
          answer: 'Tₑ = 0.5770 keV, with E′ + Tₑ = 17.4626 keV',
        },
        {
          q: 'exam-style — The 662 keV γ-ray backscatters at 180°. Compute E′ and Tₑ, and state the photon\'s survival fraction.',
          solution: [
            'Sol. Split the punch from the split.',
            'Take the punch: ε = 662/511 = 1.2955 — the γ-ray outweighs the electron\'s rest energy.',
            'Now, the backscatter denominator: 1 + ε(1−cos180°) = 1 + 2 × 1.2955 = 3.5910.',
            'Now, the split: E′ = 662/3.5910 = 184.35 keV, so Tₑ = 662 − 184.35 = 477.65 keV.',
            'Check the fraction: 184.35/662 = 0.2785 — the photon keeps 27.85% and the electron takes the largest recoil the ledger allows.',
            'Hence E′ = 184.35 keV and Tₑ = 477.65 keV — backscatter hands over nearly three-quarters of the budget.',
          ],
          answer: 'E′ = 184.35 keV, Tₑ = 477.65 keV — the photon keeps 27.85%',
          figures: [{ svg: m4DSolLedger(), caption: 'The backscatter ledger bar for THIS solution: the 662 keV budget split at 184.35 keV for the photon and 477.65 keV for the electron.' }],
        },
        {
          q: 'exam-style — The same 662 keV γ-ray scatters at 90° instead. Compute E′ and Tₑ, and compare the recoil with the 180° case.',
          solution: [
            'Sol. Split the right-angle split from the comparison.',
            'Take the denominator: 1 + ε(1−cos90°) = 1 + 1.2955 = 2.2955.',
            'Now, the split: E′ = 662/2.2955 = 288.39 keV, so Tₑ = 662 − 288.39 = 373.61 keV.',
            'Now, the comparison: the 180° recoil was 477.65 keV, so reversing the photon completely buys 477.65 − 373.61 = 104.04 keV of extra recoil for one extra λ_C of shift.',
            'Check both ledgers: 288.39 + 373.61 = 662 keV and 184.35 + 477.65 = 662 keV — every angle balances the same budget.',
            'Hence E′ = 288.39 keV and Tₑ = 373.61 keV at 90° — violent, yet still short of the backscatter ceiling.',
          ],
          answer: 'E′ = 288.39 keV, Tₑ = 373.61 keV — 104.04 keV less recoil than the 180° case',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — Fraction laws: compute Δλ/λ for the 71 pm photon at 90° and for 500 nm light at 180°, and connect the pair to the ε-grading of visibility.',
          solution: [
            'Sol. Split the two fractions from their shared ceiling.',
            'Take the X-ray fraction: Δλ/λ = 2.42631/71 = 0.034173 — 3.42%, comfortably resolvable by a crystal spectrometer.',
            'Now, the visible fraction: 4.85262/5×10⁵ = 9.7e-6 — four parts in a million, drowned inside any real line width.',
            'Now, the ε-connection: the fraction is exactly ε(1−cosθ), with ε = E/(mₑc²) — 0.034173 at 90° for the X-ray, while the 500 nm photon\'s ε ≈ 4.9×10⁻⁶ doubles to 9.7e-6 at backscatter.',
            'Check the pattern: hard photons wear the shift, soft photons hide it — the fractional shift scales with photon energy even though the absolute shift does not.',
            'Hence 3.42% versus 9.7e-6 — one law, two visibilities, graded by ε.',
          ],
          answer: 'Δλ/λ = 0.034173 (3.42%) for 71 pm at 90°; 9.7e-6 for 500 nm at 180° — the ε-grading',
          figures: [{ svg: m4DSolPeaks(), caption: 'The two-peak sketch for THIS solution: one incident line, one shifted partner — a gap that matters for 71 pm and vanishes for 500 nm.' }],
        },
        {
          q: 'A sodium-iodide detector faces a 662 keV source and records a backscatter peak near 184 keV plus the largest electron recoil at 477.65 keV. Explain both features with the energy ledger.',
          solution: [
            'Sol. Split the two features from one ceiling.',
            'Take the big recoil: at 180° the electron takes the maximum Tₑ = 477.65 keV — the recoil edge of the 662 keV line, where the photon keeps only 184.35 keV.',
            'Now, the backscatter peak: photons that scatter at 180° inside the surrounding shielding and then wander into the detector carry E′ = 184.35 keV — the ledger\'s own floor for this γ-ray.',
            'Now, the connection: the two features are one collision read twice — the electron\'s edge at 477.65 keV and the surviving photon at 184.35 keV, both fed by the same 180° row.',
            'Check the sum: 477.65 + 184.35 = 662 keV — the ledger balance itself is the detector\'s fingerprint.',
            'Hence the backscatter peak and the recoil edge are the 180° row of the energy ledger, wearing detector clothes.',
          ],
          answer: 'backscatter peak at 184.35 keV, recoil edge at 477.65 keV — the 180° ledger row summing to 662 keV',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research — Derive Δλ = λ_C(1−cosθ) from energy and momentum conservation for the photon–free-electron collision, then use the same argument to explain why the unshifted peak exists.',
          solution: [
            'Sol. Split the derivation from the witness argument.',
            'Take the three equations: energy E + mₑc² = E′ + the electron\'s relativistic total energy, and momentum conserved in both components with the electron leaving at angle φ.',
            'Now, eliminate φ: square and add the momentum pair to get pₑ²c² = E² + E′² − 2EE′cosθ.',
            'Now, isolate pₑ²c² from the energy equation: squaring the total energy gives pₑ²c² = (E−E′)² + 2(E−E′)mₑc².',
            'Now, equate the two faces and cancel the E² and E′² terms: EE′(1−cosθ) = (E−E′)mₑc², which divides by EE′mₑc² into λ′ − λ = (h/mₑc)(1−cosθ).',
            'Check the witness: if the struck electron is bound, the recoiling mass is the whole atom — thousands of times heavier — so the mass in h/(mc) grows by that factor and the shift collapses below measurement; those photons keep the original wavelength.',
            'Hence the free-electron shift law and the unshifted bound-electron witness fall out of one conservation argument: the mass in λ_C = h/(mc) does all the deciding.',
          ],
          answer: 'Δλ = (h/mₑc)(1−cosθ) for free electrons; bound electrons swap mₑ for the atomic mass and the shift collapses — the unshifted peak is the witness',
          figures: [{ svg: m4DSolPeaks(), caption: 'The structure THIS argument builds: the shifted free-electron line beside the unshifted bound-electron witness, one collision law apart.' }],
        },
        {
          q: 'Research — Show that the fractional shift is exactly Δλ/λ = ε(1−cosθ) with ε = E/(mₑc²), and use it to order the three register photons — 662 keV, 71 pm, 500 nm — by visibility of the effect.',
          solution: [
            'Sol. Split the identity from the ordering.',
            'Take the identity\'s core: λ_C/λ = (h/mₑc)/(hc/E) = E/(mₑc²) = ε — the punch parameter is the ratio of the two natural lengths.',
            'Now, assemble: Δλ/λ = λ_C(1−cosθ)/λ = ε(1−cosθ) — exact, with no approximation anywhere in the chain.',
            'Now, the ordering: 662 keV carries ε = 1.2955 (its backscatter wavelength 6.7255 pm is more than triple its 1.8729 pm incident wavelength); the 71 pm X-ray carries ε = 0.034173 (3.42% at 90°, crisply resolvable); 500 nm carries ε ≈ 4.9×10⁻⁶ (9.7e-6 even at 180° — invisible).',
            'Check the order: the γ-ray wears the effect openly, the X-ray measures it cleanly, visible light hides it — the visibility order is the ε order, exactly.',
            'Hence Δλ/λ = ε(1−cosθ) grades a century of optics\' silence and spectroscopy\'s fingerprints with one dimensionless dial.',
          ],
          answer: 'Δλ/λ = ε(1−cosθ) exactly; visibility order 662 keV (ε = 1.2955), 71 pm (ε = 0.034173), 500 nm (ε ≈ 4.9×10⁻⁶)',
        },
      ] },
    ] },
  ],
}

