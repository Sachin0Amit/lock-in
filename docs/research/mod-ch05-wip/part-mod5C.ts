import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT C — lesson 5.3 "The Uncertainty Pair" (id mod-uncertainty-pair,
 * export lessonMod5C). EXAM-GAP LANE RUN 65, Task RUN65-C2, modern-physics
 * ch.5, part file for the orchestrator to assemble into ch-05.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch05-wip/
 * GROUND.md and recomputed by v-mod5C.ts (74 checks GREEN, run BEFORE any
 * prose): the pair register ħ = h/2π = 1.0545718176e-34 J·s, ħ/2 = h/4π =
 * 5.2728591e-35 J·s (exact identity); the atom box Δx = 1e-10 m →
 * Δp_min = 5.2728591e-25 kg·m/s, KE_min = 0.952496 eV (1.526006e-19 J),
 * Δv = 5.788382e5 m/s (0.2646 of the Bohr speed 2.1876913e6, 36.8× the
 * 300-K kT 0.025852 eV); the nucleus box Δx = 1e-14 m → Δp_min =
 * 5.2728591e-21 kg·m/s, nucleon KE_min = 51874.53 eV = 51.875 keV,
 * Δv = 3.152451e6 m/s = 1.051545% c (KE/rest 5.5e-5 of 938.272 MeV);
 * the electron-in-nucleus verdict 95.250 MeV (1.526006e-11 J; classical
 * Δv arithmetic 5.788382e9 m/s = 19.3c — the bookkeeping refusing);
 * the honesty contrast nucleon-in-atom 5.18745e-4 eV (Δv 315.245 m/s),
 * the ×1e8 ladder both ways; the tour de force Δp = ħ/a₀ = 1.992852e-24
 * kg·m/s = me·v₁ (Bohr momentum, identity to 1e-8) → KE = 13.605693 eV =
 * Ry EXACTLY (rel dev 9.0436e-9); the natural linewidth τ = 1e-8 s →
 * ΔE = 5.2728591e-27 J = 3.290962e-8 eV (GROUND register face, arbiter
 * tolerance 1e-4), Δf = 7.957747e6 Hz ≈ 8.0 MHz = 1/(4πτ); the slit a =
 * 1 µm, λ = 500 nm → sinθ₁ = 0.5, θ₁ = 30°, Δp_x = 6.6260701e-28 kg·m/s,
 * a·Δp_x = h exactly (4π above the floor); the dust register m = 1e-9 kg
 * at Δx = 1e-6 m → Δv = 5.2728591e-20 m/s (1.6639e-12 m of wobble per
 * year); the confinement formula KE_min = (ħ/2)²/(2mΔx²) = ħ²/(8mΔx²);
 * history: the 1927 paper, written at age 25.
 *
 * NOTATION: no caret in any plain field (Unicode superscripts only:
 * 10⁻³⁵, ms⁻¹, Δpₓ, a₀, θ₁); SVG <text> plain with U+2212 minus; every TeX
 * command double-backslashed and only inside $...$; straight apostrophes.
 * ELI5 pedagogy throughout (tiny sentences, home-first analogies,
 * name-and-gloss, warm coach voice), Cengage anchors kept (formal
 * definitions + "In five-year-old words:", Sol./connective solution
 * chains, no step numbers).
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-65 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m5Cpal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the wall, the impossible bar
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m5Cfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m5Cr = (v: number): number => Math.round(v * 10) / 10

/* register constants the figure builders compute from (all engine-pinned) */
const m5Chbar = 1.0545718176e-34 // ħ J·s (CODATA-2018 via h/2π)
const m5ChbarHalf = 5.2728591e-35 // ħ/2 J·s = h/4π
const m5Cme = 9.1093837015e-31 // kg
const m5Cmp = 1.67262192369e-27 // kg
const m5Cee = 1.602176634e-19 // C (J per eV)
const m5Ca0 = 5.29177210903e-11 // m (Bohr radius)

/* plain-text superscript helper: 4 → '⁴', −4 → '⁻⁴' (no carets, ever) */
const m5Csup = (n: number): string =>
  (n < 0 ? '⁻' : '') + String(Math.abs(n)).replace(/[0-9]/g, (ch) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+ch])

/* ------------------------------------------------------------------ */
/* m5C SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m5Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m5Ctxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m5Cpal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m5Cpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m5Cr(x)}" y="${m5Cr(y)}" font-family="${m5Cfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m5Cline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m5Cpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m5Cr(x1)}" y1="${m5Cr(y1)}" x2="${m5Cr(x2)}" y2="${m5Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m5Cdot = (x: number, y: number, color = m5Cpal.ink, r = 4): string =>
  `<circle cx="${m5Cr(x)}" cy="${m5Cr(y)}" r="${r}" fill="${color}"/>`

const m5Ccircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m5Cr(cx)}" cy="${m5Cr(cy)}" r="${m5Cr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m5Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m5Cr(x)}" y="${m5Cr(y)}" width="${m5Cr(w)}" height="${m5Cr(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m5Cpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m5Carrow = (x1: number, y1: number, x2: number, y2: number, color = m5Cpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m5Cline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m5Cr(x2)},${m5Cr(y2)} ${m5Cr(bx + px * 4.5)},${m5Cr(by + py * 4.5)} ${m5Cr(bx - px * 4.5)},${m5Cr(by - py * 4.5)}" fill="${color}"/>`
}

/* a sinusoid path — the wave being boxed (plain polylines, no markup) */
const m5Cwave = (x0: number, y0: number, len: number, amp: number, cycles: number, color: string, w = 2.2, dash = ''): string => {
  const n = Math.max(32, Math.round(cycles * 24))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = x0 + (len * i) / n
    const y = y0 - amp * Math.sin((2 * Math.PI * cycles * i) / n)
    pts.push(`${m5Cr(x)},${m5Cr(y)}`)
  }
  return m5Cpoly(pts, color, w, dash)
}

/* horizontal measure with end ticks */
const m5Cmeasure = (x1: number, x2: number, y: number, color = m5Cpal.ink): string =>
  m5Cline(x1, y - 5, x1, y + 5, color, 2) +
  m5Cline(x2, y - 5, x2, y + 5, color, 2) +
  m5Cline(x1, y, x2, y, color, 2)

/* vertical measure with end ticks */
const m5CmeasureV = (y1: number, y2: number, x: number, color = m5Cpal.ink): string =>
  m5Cline(x - 5, y1, x + 5, y1, color, 2) +
  m5Cline(x - 5, y2, x + 5, y2, color, 2) +
  m5Cline(x, y1, x, y2, color, 2)

/* svg wrapper with aria-label (kept as a function so every figure call site reads the same) */
function m5CsvgWrap(w: number, h: number, label: string, body: string[]): string {
  return m5Csvg(w, h, label, body)
}

/* ------------------------------------------------------------------ */
/* m5C body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the boxed-wave picture: squeeze the box, the wavelengths shorten */
const m5CFigBoxWave = (): string => {
  const p: string[] = []
  // the box: two dashed walls, Δx wide
  p.push(m5Cline(490, 110, 490, 330, m5Cpal.greenInk, 2.6, '7 5'))
  p.push(m5Cline(790, 110, 790, 330, m5Cpal.greenInk, 2.6, '7 5'))
  p.push(m5Cmeasure(490, 790, 90, m5Cpal.greenInk))
  p.push(m5Ctxt(640, 76, 'Δx — the box the wave must live in', 13, m5Cpal.greenInk, 'middle', '700'))
  // the longest wave that fits: half a wavelength spans the box
  p.push(m5Cwave(490, 220, 300, 58, 0.5, m5Cpal.green, 3))
  p.push(m5Ctxt(640, 148, 'λ = 2Δx fits — half a wave, nods at the walls', 12, m5Cpal.green, 'middle', '700'))
  // a shorter component also fits: more momentum
  p.push(m5Cwave(490, 290, 300, 30, 1.5, m5Cpal.amber, 2.4))
  p.push(m5Ctxt(640, 352, 'a shorter λ fits too — and p = h/λ says: more momentum', 12, m5Cpal.amber, 'middle', '700'))
  // the too-long wave: cannot live in the box
  p.push(m5Cwave(40, 220, 380, 44, 0.55, m5Cpal.red, 2.6))
  p.push(m5Cwave(490, 220, 300, 44, 0.275, m5Cpal.red, 2, '4 5'))
  p.push(m5Ctxt(230, 128, 'a longer wave cannot box:', 12.5, m5Cpal.red, 'middle', '700'))
  p.push(m5Ctxt(230, 146, 'λ > 2Δx — inside the box it cannot', 12, m5Cpal.red, 'middle'))
  p.push(m5Ctxt(230, 163, 'even bend through half a cycle', 12, m5Cpal.red, 'middle'))
  // the ledger strip
  p.push(m5Crect(120, 384, 620, 36, m5Cpal.panel, m5Cpal.sep, 1.6, 6))
  p.push(m5Ctxt(430, 408, 'squeeze Δx and the shortest carryable λ shortens with it — so the momentum spread must grow', 12.5, m5Cpal.greenInk, 'middle', '700'))
  return m5CsvgWrap(860, 430, 'The boxed-wave picture: a wave confined to a box of width Δx must contain at least half a wavelength, so its shortest component has lambda of order 2Δx and its momentum spread grows as the box shrinks', p)
}

/* body figure 2 — the single-slit picture: a = 1 µm, λ = 500 nm, θ₁ = 30° */
const m5CFigSlit = (): string => {
  const CX = 110, CY = 215, SX = 450
  const half = (SX - CX) * Math.tan(Math.PI / 6)
  const ray = (deg: number, color: string, w: number, dash = ''): string => {
    const t = (deg * Math.PI) / 180
    return m5Cline(CX, CY, SX, CY - (SX - CX) * Math.tan(t), color, w, dash)
  }
  const p: string[] = []
  // the wall with the slit
  p.push(m5Crect(86, 60, 24, 130, m5Cpal.panel2, m5Cpal.ink, 1.6, 3))
  p.push(m5Crect(86, 240, 24, 170, m5Cpal.panel2, m5Cpal.ink, 1.6, 3))
  p.push(m5CmeasureV(190, 240, 54, m5Cpal.ink))
  p.push(m5Ctxt(54, 258, 'a = 1 µm', 12, m5Cpal.ink, 'middle', '700'))
  // incoming plane waves
  for (const yy of [203, 215, 227]) p.push(m5Carrow(16, yy, 78, yy, m5Cpal.teal, 2.2))
  p.push(m5Ctxt(16, 40, 'incoming: λ = 500 nm', 11.5, m5Cpal.tealInk, 'start', '700'))
  // the screen and the bright central band (first dark edges at ±30°)
  p.push(m5Cline(SX, 20, SX, 410, m5Cpal.green, 3.2))
  p.push(m5Cline(SX, Math.max(20, CY - half), SX, Math.min(410, CY + half), m5Cpal.amber, 9))
  p.push(m5Ctxt(SX + 16, 120, 'the bright', 11.5, m5Cpal.amber, 'start', '700'))
  p.push(m5Ctxt(SX + 16, 136, 'central band', 11.5, m5Cpal.amber, 'start', '700'))
  // the fan: dashed rays inside the band, first-dark edges at 30°
  for (const deg of [-10, 10]) ray(deg, m5Cpal.teal, 1.6, '2 5')
  for (const deg of [-20, 20]) ray(deg, m5Cpal.teal, 1.6, '2 5')
  ray(-30, m5Cpal.red, 2.2, '6 4')
  ray(30, m5Cpal.red, 2.2, '6 4')
  p.push(m5Cline(CX, CY, SX, CY, m5Cpal.ink, 1.8, '2 6'))
  p.push(m5Ctxt(280, 234, 'the old beam direction', 11.5, m5Cpal.ink, 'middle'))
  p.push(m5Ctxt(SX - 26, 48, 'first dark edge, θ₁ = 30°', 12, m5Cpal.red, 'end', '700'))
  p.push(m5Ctxt(SX - 26, 396, 'first dark edge, θ₁ = 30°', 12, m5Cpal.red, 'end', '700'))
  // the angle arc (from the axis up to the first-dark ray)
  const arcPts: string[] = []
  for (let d = -30; d <= 0; d += 2) {
    const t = (d * Math.PI) / 180
    arcPts.push(`${m5Cr(CX + 64 * Math.cos(t))},${m5Cr(CY + 64 * Math.sin(t))}`)
  }
  p.push(m5Cpoly(arcPts, m5Cpal.red, 1.8))
  p.push(m5Ctxt(140, 192, 'θ₁', 13, m5Cpal.red, 'middle', '700'))
  // the ledger panel on the right
  p.push(m5Crect(500, 66, 340, 128, m5Cpal.panel, m5Cpal.sep, 1.6, 6))
  p.push(m5Ctxt(670, 92, 'the slit writes the spread', 12.5, m5Cpal.greenInk, 'middle', '700'))
  p.push(m5Ctxt(670, 116, 'sinθ₁ = λ/a = 500/1000 = 0.5', 12.5, m5Cpal.orange, 'middle', '700'))
  p.push(m5Ctxt(670, 140, 'Δpₓ = p·sinθ₁ = 6.6260701×10⁻²⁸ kg·m/s', 12.5, m5Cpal.orange, 'middle', '700'))
  p.push(m5Ctxt(670, 164, 'a·Δpₓ = h exactly — 4π above the floor', 12.5, m5Cpal.tealInk, 'middle', '700'))
  p.push(m5Ctxt(670, 226, 'the fan is drawn to scale in angle:', 11.5, m5Cpal.tealInk, 'middle'))
  p.push(m5Ctxt(670, 242, 'a is only twice λ, so the beam really', 11.5, m5Cpal.tealInk, 'middle'))
  p.push(m5Ctxt(670, 258, 'spreads a full 60° between its dark edges', 11.5, m5Cpal.tealInk, 'middle'))
  return m5CsvgWrap(860, 430, 'The single-slit picture: a slit of width a equals one micrometre diffracts 500 nanometre light with the first dark edge at theta one of 30 degrees, and the slit product a times delta p x equals h exactly', p)
}

/* body figure 3 — the confinement bars on an honest log scale */
const m5CFigBars = (): string => {
  const base = 380, top = 70
  const Y = (E: number) => base - ((Math.log10(E) + 4) / 13) * (base - top)
  const p: string[] = []
  // decade gridlines from 10^-4 to 10^9 eV
  for (let d = -4; d <= 8; d += 2) {
    const y = Y(Math.pow(10, d))
    p.push(m5Cline(110, y, 810, y, m5Cpal.grid, 1, '2 6'))
    p.push(m5Ctxt(102, y + 4, `10${m5Csup(d)}`, 11.5, m5Cpal.teal, 'end'))
  }
  p.push(m5Carrow(110, base, 110, 52, m5Cpal.green, 2.2))
  p.push(m5Ctxt(110, 40, 'KE_min (eV, log scale)', 12.5, m5Cpal.greenInk, 'start', '700'))
  p.push(m5Cline(110, base, 820, base, m5Cpal.green, 2.2))
  p.push(m5Ctxt(470, 22, 'the confinement ladder — box ÷ 10⁴ lifts the floor ×10⁸', 13, m5Cpal.greenInk, 'middle', '700'))
  // the four bars
  const bars: Array<[number, number, string, string, string, string]> = [
    [260, 5.18745e-4, '5.18745×10⁻⁴ eV', 'a nucleon', 'in an atom box', m5Cpal.teal],
    [420, 0.952496, '0.952496 eV', 'an electron', 'in an atom box', m5Cpal.green],
    [580, 51874.53, '51.875 keV', 'a nucleon', 'in a nucleus box', m5Cpal.amber],
    [740, 9.525e7, '95.250 MeV', 'an electron', 'in a nucleus box', m5Cpal.red],
  ]
  for (const [x, E, val, who, where, col] of bars) {
    p.push(m5Crect(x - 55, Y(E), 110, base - Y(E), col === m5Cpal.red ? m5Cpal.panel2 : m5Cpal.panel, col, 2.2, 3))
    p.push(m5Ctxt(x, Y(E) - 26, val, 12.5, col, 'middle', '700'))
    p.push(m5Ctxt(x, base + 20, who, 12, m5Cpal.ink, 'middle', '700'))
    p.push(m5Ctxt(x, base + 37, where, 12, m5Cpal.ink, 'middle', '700'))
  }
  p.push(m5Ctxt(740, 130, 'the impossible bar —', 11.5, m5Cpal.red, 'middle', '700'))
  p.push(m5Ctxt(740, 148, 'electrons cannot', 11.5, m5Cpal.red, 'middle', '700'))
  p.push(m5Ctxt(740, 166, 'live in nuclei', 11.5, m5Cpal.red, 'middle', '700'))
  p.push(m5Ctxt(740, 184, '(the beta verdict)', 11, m5Cpal.red, 'middle'))
  return m5CsvgWrap(860, 430, 'The confinement ladder on a logarithmic scale: a nucleon in an atom box needs 0.000519 eV, an electron in an atom 0.952496 eV, a nucleon in a nucleus 51.875 keV, and an electron in a nucleus 95.250 MeV, the impossible bar', p)
}

/* body figure 4 — the natural line-shape sketch: a short life writes a wide line */
const m5CFigLinewidth = (): string => {
  const f0 = 440, hwhm = 70, base = 350, peak = 240
  const yAt = (x: number) => base - peak / (1 + ((x - f0) / hwhm) * ((x - f0) / hwhm))
  const p: string[] = []
  // axes
  p.push(m5Carrow(90, base, 800, base, m5Cpal.green, 2.2))
  p.push(m5Carrow(90, base, 90, 60, m5Cpal.green, 2.2))
  p.push(m5Ctxt(430, 384, 'frequency f', 13, m5Cpal.greenInk, 'middle', '700'))
  p.push(m5Ctxt(104, 74, 'intensity', 12.5, m5Cpal.greenInk, 'start', '700'))
  // the Lorentzian line shape
  const pts: string[] = []
  for (let x = 110; x <= 780; x += 4) pts.push(`${m5Cr(x)},${m5Cr(yAt(x))}`)
  p.push(m5Cpoly(pts, m5Cpal.orange, 2.8))
  // half-height dashed guides and the Δf measure
  p.push(m5Cline(f0 - hwhm, 66, f0 - hwhm, base, m5Cpal.teal, 1.8, '5 4'))
  p.push(m5Cline(f0 + hwhm, 66, f0 + hwhm, base, m5Cpal.teal, 1.8, '5 4'))
  p.push(m5Cline(96, base - peak / 2, 505, base - peak / 2, m5Cpal.teal, 1.6, '2 6'))
  p.push(m5Ctxt(500, base - peak / 2 - 8, 'half height', 11.5, m5Cpal.tealInk, 'end', '700'))
  p.push(m5Cmeasure(f0 - hwhm, f0 + hwhm, 80, m5Cpal.orange))
  p.push(m5Ctxt(f0, 70, 'Δf', 12.5, m5Cpal.orange, 'middle', '700'))
  p.push(m5Cdot(f0, base - peak, m5Cpal.red, 4.5))
  p.push(m5Ctxt(f0, 96, 'f₀', 12.5, m5Cpal.red, 'middle', '700'))
  // the ledger panel
  p.push(m5Crect(520, 196, 316, 128, m5Cpal.panel, m5Cpal.sep, 1.6, 6))
  p.push(m5Ctxt(678, 222, 'a short life cannot fake a pure tone', 12.5, m5Cpal.greenInk, 'middle', '700'))
  p.push(m5Ctxt(678, 248, 'τ = 1×10⁻⁸ s → ΔE = ħ/(2τ)', 12, m5Cpal.orange, 'middle', '700'))
  p.push(m5Ctxt(678, 272, '= 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV', 12, m5Cpal.orange, 'middle', '700'))
  p.push(m5Ctxt(678, 296, 'Δf = ΔE/h = 1/(4πτ) = 7.957747×10⁶ Hz', 12, m5Cpal.orange, 'middle', '700'))
  p.push(m5Ctxt(678, 316, '≈ 8.0 MHz — every line is born this wide', 11.5, m5Cpal.tealInk, 'middle'))
  return m5CsvgWrap(860, 430, 'The natural line shape: a state that lives ten to the minus eight seconds emits a bell-shaped line whose full width at half height is delta f about 8.0 megahertz, set by the energy-time pair', p)
}

/* ------------------------------------------------------------------ */
/* m5C solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the atom box: the half-wave fit and its price */
const m5CSolAtomBox = (): string => {
  const p: string[] = []
  p.push(m5Cline(60, 60, 60, 160, m5Cpal.greenInk, 2.4, '6 4'))
  p.push(m5Cline(360, 60, 360, 160, m5Cpal.greenInk, 2.4, '6 4'))
  p.push(m5Cmeasure(60, 360, 46, m5Cpal.greenInk))
  p.push(m5Ctxt(210, 34, 'Δx = 1×10⁻¹⁰ m (one atom)', 12, m5Cpal.greenInk, 'middle', '700'))
  p.push(m5Cwave(60, 115, 300, 34, 0.5, m5Cpal.green, 2.6))
  p.push(m5Ctxt(210, 186, 'the longest fitting wave: λ = 2Δx', 11.5, m5Cpal.green, 'middle', '700'))
  p.push(m5Ctxt(378, 84, 'Δp_min = ħ/(2Δx)', 11.5, m5Cpal.orange, 'start', '700'))
  p.push(m5Ctxt(378, 102, '= 5.2728591×10⁻²⁵ kg·m/s', 11.5, m5Cpal.orange, 'start', '700'))
  p.push(m5Ctxt(378, 126, 'KE_min = 0.952496 eV', 11.5, m5Cpal.red, 'start', '700'))
  p.push(m5Ctxt(378, 146, 'the atom\'s rent: real, and', 11, m5Cpal.tealInk, 'start'))
  p.push(m5Ctxt(378, 162, 'unavoidable', 11, m5Cpal.tealInk, 'start'))
  return m5Csvg(560, 200, 'The atom box for this solution: an electron confined to one tenth of a nanometre carries at least half a wave of lambda 2Δx, a momentum spread of 5.2728591 times ten to the minus twenty-five, and a kinetic energy of 0.952496 electronvolts', p)
}

/* solution figure — the electron-in-a-nucleus verdict, box vs box */
const m5CSolNucleus = (): string => {
  const p: string[] = []
  // the atom box, big
  p.push(m5Crect(40, 60, 150, 90, m5Cpal.panel, m5Cpal.green, 2.2, 5))
  p.push(m5Ctxt(115, 44, 'atom box, Δx = 1×10⁻¹⁰ m', 11.5, m5Cpal.greenInk, 'middle', '700'))
  p.push(m5Cdot(115, 105, m5Cpal.green, 7))
  p.push(m5Ctxt(115, 132, 'electron KE_min', 11, m5Cpal.ink, 'middle', '700'))
  p.push(m5Ctxt(115, 148, '0.952496 eV', 12, m5Cpal.green, 'middle', '700'))
  // the nucleus box, small
  p.push(m5Crect(300, 84, 34, 22, m5Cpal.panel2, m5Cpal.red, 2.2, 3))
  p.push(m5Ctxt(317, 64, 'nucleus box, Δx = 1×10⁻¹⁴ m', 11.5, m5Cpal.red, 'middle', '700'))
  p.push(m5Cdot(317, 95, m5Cpal.red, 4))
  p.push(m5Ctxt(317, 132, 'electron KE_min', 11, m5Cpal.ink, 'middle', '700'))
  p.push(m5Ctxt(317, 148, '95.250 MeV', 12, m5Cpal.red, 'middle', '700'))
  // the ladder between
  p.push(m5Carrow(210, 105, 282, 105, m5Cpal.orange, 2.4))
  p.push(m5Ctxt(246, 92, 'box ÷10⁴', 11.5, m5Cpal.orange, 'middle', '700'))
  p.push(m5Ctxt(246, 124, 'energy ×10⁸', 11.5, m5Cpal.orange, 'middle', '700'))
  p.push(m5Ctxt(230, 182, 'no beta spectrum ever carried such electrons — they cannot live here', 11.5, m5Cpal.greenInk, 'middle', '700'))
  return m5Csvg(460, 200, 'The electron-in-a-nucleus verdict for this solution: shrinking the box by ten to the four raises the minimum energy by ten to the eight, from 0.952496 electronvolts to 95.250 megaelectronvolts, which no beta spectrum shows', p)
}

/* solution figure — the linewidth read: tau sets the width */
const m5CSolLinewidth = (): string => {
  const f0 = 200, hwhm = 60, base = 160, peak = 110
  const yAt = (x: number) => base - peak / (1 + ((x - f0) / hwhm) * ((x - f0) / hwhm))
  const p: string[] = []
  p.push(m5Cline(30, base, 290, base, m5Cpal.green, 2))
  const pts: string[] = []
  for (let x = 40; x <= 280; x += 3) pts.push(`${m5Cr(x)},${m5Cr(yAt(x))}`)
  p.push(m5Cpoly(pts, m5Cpal.orange, 2.2))
  p.push(m5Cline(f0 - hwhm, 34, f0 - hwhm, base, m5Cpal.teal, 1.6, '4 4'))
  p.push(m5Cline(f0 + hwhm, 34, f0 + hwhm, base, m5Cpal.teal, 1.6, '4 4'))
  p.push(m5Cmeasure(f0 - hwhm, f0 + hwhm, 40, m5Cpal.orange))
  p.push(m5Ctxt(230, 44, 'Δf = 1/(4πτ)', 11.5, m5Cpal.orange, 'start', '700'))
  p.push(m5Ctxt(230, 62, '= 7.957747×10⁶ Hz', 11.5, m5Cpal.orange, 'start', '700'))
  p.push(m5Ctxt(230, 80, 'at τ = 1×10⁻⁸ s', 11.5, m5Cpal.tealInk, 'start'))
  p.push(m5Ctxt(230, 98, '10× shorter life, 10× wider line', 11, m5Cpal.tealInk, 'start'))
  p.push(m5Ctxt(f0, 174, 'f₀', 11.5, m5Cpal.red, 'middle', '700'))
  p.push(m5Ctxt(230, 194, 'the line is born this wide — no instrument sharpened it', 11, m5Cpal.greenInk, 'middle', '700'))
  return m5Csvg(460, 200, 'The linewidth read for this solution: a lifetime of ten to the minus eight seconds writes a line of width delta f equal to 7.957747 times ten to the six hertz, one over four pi tau', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

const lessonMod5C: Lesson = {
  id: 'mod-uncertainty-pair',
  number: '5.3',
  title: 'The Uncertainty Pair',
  concepts: [
    'uncertainty principle Δx·Δp ≥ ħ/2',
    'the exam form h/4π',
    'confinement energy KE_min = (ħ/2)²/(2mΔx²)',
    'electrons cannot live in nuclei (95.250 MeV)',
    'hydrogen ground state priced by the floor (13.605693 eV)',
    'natural linewidth Δf = 1/(4πτ)',
    'the classical limit: ħ is tiny',
  ],
  objectives: [
    'you can state the uncertainty pair in both forms and quote the floor ħ/2 = h/4π = 5.2728591×10⁻³⁵ J·s',
    'you can price the confinement of any particle in a box: Δp_min = ħ/(2Δx) and KE_min = (ħ/2)²/(2mΔx²)',
    'you can run the atom-box and nucleus-box registers (0.952496 eV, 51.875 keV, 95.250 MeV) and explain why electrons cannot live in nuclei',
    'you can derive the hydrogen ground-state kinetic energy 13.605693 eV from Δx = a₀ and say what the exact landing means',
    'you can compute a natural linewidth from a lifetime: ΔE = ħ/(2τ) and Δf = 1/(4πτ)',
    'you can show why the macroscopic world reads classical, using the dust grain wobble 5.2728591×10⁻²⁰ m/s',
  ],
  prerequisites: ['mod-de-broglie-matter-waves', 'mod-davisson-germer'],
  sources: ['codata-2018', 'heisenberg-1927', 'openstax-up3-matter-waves'],
  blocks: [
    { kind: 'para', text: "Try a little game you have been winning all your life. Look at a rolling ball. You can see where it is. You can time how fast it goes. Do both at once and nobody charges you a thing. Now step into the quantum world. There the same game has a price. Lesson 5.1 handed every particle a wave. Lesson 5.2 watched electrons diffract through nickel like light through a grating. And here is the catch: a wave cannot be squeezed into one place without bulging somewhere else. The bulge is motion. This lesson reads the price ticket, and the ticket fits on one line." },

    { kind: 'para', text: "The ticket's whole content is one tiny number. It is ħ/2 = h/4π = 5.2728591×10⁻³⁵ J·s. Call it the floor. Everything in this lesson grows from it. Box an electron to the size of an atom and the floor charges it 0.952496 eV of jiggle. Box it to the size of a nucleus and the charge becomes 95.250 MeV — a bill no electron ever pays, which is why electrons do not live in nuclei. Set the box to hydrogen's own size and the floor hands back 13.605693 eV: the ground state of hydrogen, priced before anyone mentions a postulate. Let an excited state live for only 1×10⁻⁸ s and the floor widens every spectral line it emits by about 8.0 MHz. One number, and all of that." },

    { kind: 'para', text: "Before the arithmetic, hold the picture. Fill a bathtub and slap the water. The wave you make is long and lazy. Now squeeze the same splash through a narrow gap between two bricks. What comes out? A stubby wave that fans out wide and wiggles fast. That everyday fan is the whole lesson. Where you squeeze a wave, it pays in wiggle. Keep that picture in your pocket. Every formula below is that sentence wearing clothes." },

    { kind: 'heading', text: 'The Price Ticket' },
    { kind: 'para', text: "First, the two sides of the product, because both deserve their plain gloss. Physicists measure 'where' with a spread, written Δx: the width of the region where the particle might be found — a blur radius, not a dot. They measure 'how fast' with a spread too: Δp, the width of the band of momenta the particle might carry. Both are honest widths of the same particle at the same moment, measured the way a ruler measures a smudge: edge to edge. For years the question looked idle — could both widths be zero at once? Then the answer arrived, and it is a firm no." },

    { kind: 'para', text: "Heisenberg's discovery was that the product Δx·Δp cannot be pushed below a fixed constant of nature. Shrink the position blur and the momentum blur grows, so the product stays above the floor. Push on one side and the other side rises. Nothing you buy improves the deal: better microscopes, colder rooms, steadier hands — none of it moves the floor. That is because the floor is not built by clumsy instruments. It is woven into what it means to be a wave." },

    { kind: 'callout', tone: 'definition', title: 'The uncertainty principle — the formal statement', text: "A particle is said to obey the uncertainty principle if the product of the spread of its position Δx and the spread of its momentum Δp cannot fall below ħ/2: in symbols, Δx·Δp ≥ ħ/2 = h/4π = 5.2728591×10⁻³⁵ J·s, where Δx and Δp are the measured widths of the position and momentum distributions of the same quantum state. In five-year-old words: a wave squeezed into a small box must wiggle faster — and the fast wiggling IS the momentum spread. Squeeze where, and how-fast blurs. The two blurs, multiplied together, can never dip under the floor." },

    { kind: 'equation', latex: '\\Delta x\\,\\Delta p \\ \\ge\\ \\frac{\\hbar}{2} \\ =\\ \\frac{h}{4\\pi} \\ =\\ 5.2728591\\times 10^{-35}\\ \\text{J}\\cdot\\text{s}, \\tag{1}', note: "the price ticket in the exam form. The identity ħ/2 = h/4π is exact — the same floor written with ħ = h/2π or with plain h, engine-pinned both ways. The factor h/(ħ/2) = 4π ≈ 12.57 is worth memorising too: it is how far the single-slit demonstration below clears the floor." },

    { kind: 'para', text: "In exams the floor almost always appears as h/4π, and hurried students write h/2π or plain h and lose the mark. Check the form against the value and the slips catch themselves. The true floor is 5.2728591×10⁻³⁵ J·s. Plain ħ = 1.0545718176×10⁻³⁴ J·s is exactly twice the floor — a factor-of-2 error. Plain h = 6.62607015×10⁻³⁴ J·s is 4π ≈ 12.57 times the floor. Three constants, one family, one right member for the floor: h/4π. Write it that way and the number confirms the algebra." },

    { kind: 'callout', tone: 'historical', title: 'Heisenberg, 1927, twenty-five years old', text: "Werner Heisenberg published the uncertainty relation in 1927, in the Zeitschrift für Physik, at age 25 — the paper that gave the quantum world its most-quoted sentence. He did not draw it as a limit on instruments; he derived it from the new matrix mechanics, and Bohr turned it into the language of complementarity that lesson 5.4 prices. The constant was soon fixed in today's form: the product of spreads carries ħ/2 = h/4π. A twenty-five-year-old wrote the rule that every camera, every microscope, and every atom obeys." },

    { kind: 'figure', caption: "The boxed-wave picture: a wave confined to a box of width Δx must nod at the walls, so the longest wave that fits spans half a wavelength (λ = 2Δx) and shorter components ride along, each carrying p = h/λ. The red wave is too long to box at all — inside Δx it cannot even bend through half a cycle. Squeezing Δx therefore forces the momentum spread up: that is the whole uncertainty pair in one drawing.", svg: m5CFigBoxWave() },

    { kind: 'para', text: "The boxed-wave picture above is worth more than its ink. A wave lives inside the box, so it must nod at the walls — or fade to nothing there. The longest wave that can do that fills the box with half a wavelength: λ ≈ 2Δx. Anything longer cannot fit; drawn in red, it cannot even bend through half a cycle inside the box. So the boxed wave must contain components of wavelength down to about 2Δx, and every component carries momentum p = h/λ. Shorter λ, bigger p. The momentum spread is born in that moment: box the wave, and it must carry momenta spread over a band of width of order h/(2Δx) at least." },

    { kind: 'heading', text: 'Why It Is True in One Picture' },
    { kind: 'para', text: "The picture sets the shape of the law, but a shape is not a constant. To pin the exact floor — to say ħ/2 and not just 'of order h' — you must first say precisely what a spread is. Vague words give vague constants. Honest definitions give an honest inequality." },

    { kind: 'para', text: "So here is the derivation, with every step in the open. Two moves do the work: define the spreads as root-mean-square widths, then let one algebraic inequality squeeze the product. The physics hides in a single famous line — the order of measuring position and momentum matters, by exactly iħ." },

    { kind: 'derivation', title: 'From spreads to the floor: Δx·Δp ≥ ħ/2', statement: "Take any quantum state and define the spreads as honest root-mean-square widths: $\\Delta x$ measures how far the state typically sits from its average position, $\\Delta p$ how far its momentum typically sits from its average momentum. Show that their product cannot fall below $\\hbar/2$.", steps: [
      { label: 'The box sets the scale', formula: '\\lambda_{\\text{shortest}} \\approx 2\\Delta x, \\qquad p_{\\text{top}} \\approx \\frac{h}{\\lambda_{\\text{shortest}}} = \\frac{h}{2\\Delta x}', explanation: "The boxed-wave picture fixes the shape: confined to Δx, the wave must nod at the walls, so its shortest fitting wavelength is about 2Δx and the momentum content reaches up to about h/(2Δx). The product Δx·Δp is floored by a constant — the picture alone cannot say WHICH constant." },
      { label: 'Define the spreads honestly', formula: '\\Delta x = \\sqrt{\\langle x^2 \\rangle - \\langle x \\rangle^2}, \\qquad \\Delta p = \\sqrt{\\langle p^2 \\rangle - \\langle p \\rangle^2}', explanation: "A spread is a root-mean-square width: the average of the squared distance from the average. These are the Δ's the principle talks about — and these are the widths experiments actually quote." },
      { label: 'Cauchy–Schwarz bounds the product', formula: '\\Delta x\\,\\Delta p \\ \\ge\\ \\left| \\left\\langle \\left(x - \\langle x \\rangle\\right)\\left(p - \\langle p \\rangle\\right) \\right\\rangle \\right|', explanation: "The product of two widths is never smaller than the size of their overlap — the same inequality that says the product of two vector lengths bounds their dot product. One line of algebra, no physics in it yet." },
      { label: 'Bring in the commutator', formula: 'xp - px = i\\hbar', explanation: "The whole quantum content lives in this one line: measure position then momentum, or momentum then position, and the two orders differ by exactly iħ. This is why the pair cannot both be sharp." },
      { label: 'Split real from imaginary', formula: '\\left| \\tfrac{1}{2}\\left\\langle (x-\\langle x\\rangle)(p-\\langle p\\rangle) + (p-\\langle p\\rangle)(x-\\langle x\\rangle) \\right\\rangle + \\tfrac{1}{2}\\langle xp - px \\rangle \\right| \\ \\ge\\ \\tfrac{1}{2}\\left| \\langle xp - px \\rangle \\right| = \\frac{\\hbar}{2}', explanation: "Expand the overlap and it splits into a real symmetric piece plus iħ/2 from the commutator. A real number added to iħ/2 has modulus at least ħ/2 — the real part can only help." },
      { label: 'Equality, when it comes', formula: '\\Delta x\\,\\Delta p = \\frac{\\hbar}{2} \\quad \\text{only for Gaussian-shaped states}', explanation: "The floor is touched exactly by bell-shaped Gaussian wave packets; every other shape pays more. The single slit below pays 4π times the floor — honest overspending, not evasion." },
    ], result: '$\\Delta x\\,\\Delta p \\ \\ge\\ \\frac{\\hbar}{2} \\ =\\ \\frac{h}{4\\pi}$' },

    { kind: 'para', text: "Nature is kind enough to demonstrate all this on a benchtop. Fire light — or electrons — at a slit of width a. The slit confines each particle's position to a = Δx as it passes. The wave diffracts, and the diffracted beam's momentum along the slit width is spread over a fan of width Δpₓ ≈ p·sinθ₁, where θ₁ marks the first dark edge, given by sinθ₁ = λ/a. Multiply before you think: a·Δpₓ = a·(h/λ)·(λ/a) = h. The slit hands you the product exactly, on a plate." },

    { kind: 'figure', caption: "The single-slit demonstration at its pinned register: a = 1 µm and λ = 500 nm give sinθ₁ = 0.5, θ₁ = 30°, and the slit writes Δpₓ = 6.6260701×10⁻²⁸ kg·m/s on the beam — the product a·Δpₓ = h exactly, a 4π overspend above the floor ħ/2. The fan is drawn to scale in angle: with the slit only twice the wavelength, the beam really does spread a full 60° between its first dark edges.", svg: m5CFigSlit() },

    { kind: 'para', text: "The single-slit picture above runs the demonstration's real numbers. Take a = 1 µm and λ = 500 nm. Then sinθ₁ = 500/1000 = 0.5, so θ₁ = 30° — the beam spreads a full 60° between its first dark edges. The photon momentum is p = h/λ = 1.3252140×10⁻²⁷ kg·m/s, so the exit spread is Δpₓ = p·sinθ₁ = 6.6260701×10⁻²⁸ kg·m/s. And the product: a·Δpₓ = (1×10⁻⁶)×(6.6260701×10⁻²⁸) = 6.6260701×10⁻³⁴ J·s = h, exactly. The floor asks for ħ/2 = 5.2728591×10⁻³⁵ J·s; the slit pays h — 4π ≈ 12.57 times the floor. Overspend, never underspend: that is the shape of every honest demonstration." },

    { kind: 'para', text: "Notice what the slit did NOT do. It did not disturb anything after the fact — the spreading happens as the wave passes through, all at once. The slit is not a clumsy thumb on a scale; it is the floor made visible. Keep that distinction safe. It becomes the whole drama of lesson 5.4, where Heisenberg's microscope tries to watch the disturbance happen and finds the same product, immovable, at h/2." },

    { kind: 'heading', text: 'The Electron in an Atom' },
    { kind: 'para', text: "Now put the floor to work. Squeeze an electron into a box the size of an atom: Δx = 1×10⁻¹⁰ m — one ångström, the width of a single hydrogen atom. The floor demands Δp ≥ ħ/(2Δx) = 5.2728591×10⁻³⁵/1×10⁻¹⁰ = 5.2728591×10⁻²⁵ kg·m/s. There is no way around it. An electron that lives inside an atom must carry at least that much momentum spread, forever." },

    { kind: 'para', text: "Price the momentum in energy. Kinetic energy runs as p²/2m, so KE_min = (5.2728591×10⁻²⁵)²/(2×9.1093837×10⁻³¹) = 1.526006×10⁻¹⁹ J = 0.952496 eV. Read that number slowly. It is not decoration. It says an electron in an atom is ALWAYS moving — squeezed to atom size, it jiggles with at least a full electronvolt of kinetic energy, about 36.8 times the thermal kick room temperature hands over (kT at 300 K is 0.025852 eV). No amount of cooling freezes an electron into stillness inside an atom. The wiggle is rent, and the lease is the floor." },

    { kind: 'para', text: "The speed spread tells the same story in velocity language: Δv = Δp/mₑ = 5.788382×10⁵ m/s. The Bohr orbital speed from lesson 5.1's register is 2.1876913×10⁶ m/s — the confined electron's spread is 0.2646 of it, comfortably the same order. An estimate built from nothing but the floor and one box size lands within a factor of four of the real orbital speed. That is what an honest order-of-magnitude estimate looks like: a few times off, never a fantasy." },

    { kind: 'para', text: "One table now carries the whole lesson's boxes. Each row is the same two-step recipe — floor to momentum, momentum to energy and speed — run for a different particle in a different box. The table is this chapter's most reused exhibit. The exercises below run its rows again and again, so it pays to read it slowly once." },

    { kind: 'table', caption: "The confinement register: every row is the floor applied twice — Δp_min = ħ/(2Δx), then KE_min = (Δp)²/2m and Δv = Δp/m. The hydrogen row uses the estimate Δp = ħ/Δx, twice the strict minimum; the tour-de-force section explains why that choice lands exactly.", head: ['the box', 'the particle', 'Δx (m)', 'Δp_min (kg·m/s)', 'KE_min', 'Δv (m/s)'], rows: [
      ['an atom', 'electron', '1×10⁻¹⁰', '5.2728591×10⁻²⁵', '0.952496 eV', '5.788382×10⁵'],
      ['a nucleus', 'nucleon', '1×10⁻¹⁴', '5.2728591×10⁻²¹', '51.875 keV', '3.152451×10⁶ = 1.051545% c'],
      ['a nucleus', 'electron', '1×10⁻¹⁴', '5.2728591×10⁻²¹', '95.250 MeV — impossible', '5.788382×10⁹ = 19.3× c (the arithmetic refuses)'],
      ['an atom', 'nucleon', '1×10⁻¹⁰', '5.2728591×10⁻²⁵', '5.18745×10⁻⁴ eV', '315.245'],
      ['hydrogen itself', 'electron', 'a₀ = 5.29177×10⁻¹¹', '1.992852×10⁻²⁴ (the estimate Δp = ħ/a₀)', '13.605693 eV = Ry', '2.1876913×10⁶ (the Bohr speed)'],
    ] },

    { kind: 'callout', tone: 'warn', title: 'The floor is a minimum, not the measurement', text: "Δp_min is the LEAST the box permits, not the momentum you will measure. Real atoms carry more structure: real hydrogen's electron holds exactly 13.605693 eV of kinetic energy (lesson 2's Bohr register), and the estimate here earns that number honestly. But never quote KE_min as the kinetic energy of a named state. Exams phrase it as 'estimate the minimum kinetic energy' — the word minimum is doing load-bearing work. And keep the two forms apart: the strict floor uses ħ/(2Δx); the tour-de-force estimate uses ħ/Δx. Mixing them is the classic self-inflicted factor of 2." },

    { kind: 'heading', text: 'The Nucleon in a Nucleus' },
    { kind: 'para', text: "Shrink the box ten-thousand-fold and watch the rent explode. A nucleus is about 1×10⁻¹⁴ m across — ten thousand times smaller than an atom. The floor's momentum demand rises by the same factor of 10⁴: Δp = 5.2728591×10⁻³⁵/1×10⁻¹⁴ = 5.2728591×10⁻²¹ kg·m/s. The inverse rule is the engine of everything that follows: smaller box, bigger mandatory spread." },

    { kind: 'para', text: "Now price it for a nucleon — a proton or neutron, mass 1.6726219×10⁻²⁷ kg. KE_min = (5.2728591×10⁻²¹)²/(2×1.6726219×10⁻²⁷) = 51874.53 eV = 51.875 keV. The speed spread is Δv = 3.152451×10⁶ m/s, which is 1.051545% of the speed of light. Run the honesty audit too: 51.875 keV is only 5.5×10⁻⁵ of the proton's rest energy (938.272 MeV), so the Newtonian kinetic-energy formula is on safe ground here — no relativistic repair needed. A nucleon in a nucleus is a heavy, slow, permanently jiggling thing with a fifty-keV-scale rent." },

    { kind: 'para', text: "Now the famous verdict. Squeeze an ELECTRON into that same nucleus-sized box. Same floor, same Δp = 5.2728591×10⁻²¹ kg·m/s — but the electron is 1836.15267 times lighter, and KE runs as 1/m, so the bill jumps to 95.250 MeV. Pause on the scale: not kilo, not mega by accident — ninety-five MILLION electronvolts of forced jiggle, 1.526006×10⁻¹¹ J. The 1930s asked where beta-decay electrons come from, and if they lived in nuclei they would arrive carrying just such colossal energies. No beta spectrum ever showed such electrons. The classical speed bookkeeping refuses even harder: Δv comes out 5.788382×10⁹ m/s — 19.3 times the speed of light, the arithmetic itself waving a red flag. Verdict, one number deep: electrons cannot live in nuclei. The nucleus is built from nucleons." },

    { kind: 'figure', caption: "The confinement ladder on an honest log scale — each gridline step is a factor of 100: a nucleon in an atom box rents at 5.18745×10⁻⁴ eV, an electron in an atom at 0.952496 eV, a nucleon in a nucleus at 51.875 keV, and the electron-in-a-nucleus bar towers to 95.250 MeV. That tallest bar is the impossible rent — the one number that keeps electrons out of nuclei.", svg: m5CFigBars() },

    { kind: 'para', text: "The confinement bars above stack all four rents on one honest log scale, and the full ladder spans eight decades. The two atom-box bars sit near the bottom. The nucleon-in-nucleus bar climbs to 51.875 keV. The electron-in-nucleus bar towers at 95.250 MeV, tagged as the impossible one. Between the bars the ladder's rule shows plainly: shrink the box by 10⁴ and the floor multiplies by 10⁸ — squared, because momentum enters the energy twice." },

    { kind: 'para', text: "Run the ladder the other way for a smile. A nucleon squeezed only to ATOM size carries a floor of just 5.18745×10⁻⁴ eV — a wobble of 315.245 m/s, so small that no chemist has ever needed the number. Both directions are the same rule: box ÷ 10⁴ → rent × 10⁸. The nucleus is expensive precisely because it is small; the atom is cheap precisely because it is roomy. One inverse law, four fates." },

    { kind: 'heading', text: 'Hydrogen from Nothing' },
    { kind: 'para', text: "Now the tour de force. Ask the floor a cheeky question: what happens if the box is hydrogen itself? Set Δx = a₀ = 5.29177210903×10⁻¹¹ m — the Bohr radius, the size hydrogen's own ground state announces. For this estimate take the momentum scale as Δp ≈ ħ/Δx — twice the strict minimum. Why twice? Because a ground-state wave is not a hard-walled box but a soft bell curve, and the soft curve's momentum width sits at the ħ/Δx scale. That one honest choice carries the estimate to an exact landing." },

    { kind: 'para', text: "Everything else is arithmetic you can do on a napkin. Take the momentum, square it, divide by twice the electron mass. What comes out is the most famous number in the chapter — and it was waiting for us the whole time." },

    { kind: 'example', title: "Hydrogen priced from the floor alone", steps: [
      "Sol. Set the box to hydrogen's own size and run the floor.",
      "Take the box: Δx = a₀ = 5.29177210903×10⁻¹¹ m, the Bohr radius.",
      "Now, the momentum estimate: Δp ≈ ħ/a₀ = 1.0545718176×10⁻³⁴/5.29177210903×10⁻¹¹ = 1.992852×10⁻²⁴ kg·m/s.",
      "Check the register: lesson 5.1's Bohr momentum is p₁ = mₑv₁ = 1.992852×10⁻²⁴ kg·m/s — the same figure to eight decimal places, because p₁·a₀ = ħ exactly.",
      "Now, the energy: KE = (Δp)²/2mₑ = (1.992852×10⁻²⁴)²/(2×9.1093837×10⁻³¹) = 13.605693 eV.",
      "Check the verdict: the Bohr register's Rydberg is 13.605693 eV — the estimate lands on it EXACTLY, relative deviation 9.0436×10⁻⁹.",
      "Hence hydrogen's ground-state kinetic energy is an output, not an input: set the box to the atom's own size and the floor quotes the Rydberg.",
    ], answer: "Δp = ħ/a₀ = 1.992852×10⁻²⁴ kg·m/s = mₑv₁; KE = 13.605693 eV = Ry exactly (rel dev 9.0436×10⁻⁹)" },

    { kind: 'para', text: "Sit with what just happened. We never used Bohr's postulates. We never solved a wave equation. We never measured anything. We said: the electron lives inside a₀. The floor did the rest, and out came the exact ground-state kinetic energy — engine-checked to nine decimal places. Lesson 5.1 found the same number from de Broglie's wave-counting, where λ₁ = 2πa₀ = 3.324918 Å fits the orbit exactly. Two independent roads, one destination: the wave-fit and the floor are two views of the same lock." },

    { kind: 'callout', tone: 'insight', title: 'The floor is not a fence — it is a builder', text: "The popular story says the uncertainty principle caps what we can KNOW. Hydrogen says something richer: the floor CONSTRUCTS. An electron cannot sit still in an atom; the forced jiggle is precisely the ground-state kinetic energy; the atom's size is the bargain between this rent and the electric attraction's credit. The principle is load-bearing structure, not fine print. When a physicist says the floor 'explains' why atoms are stable, this computation is what they mean — an electron cannot spiral into the nucleus, because shrinking its box makes the rent explode: 95.250 MeV at nuclear size, a bill nothing pays." },

    { kind: 'para', text: "One caution before the next section. The estimate quoted the kinetic half alone. The full energy ledger adds the electric attraction's credit side, which tips the total down to the ionization energy hydrogen actually shows — Bohr's arithmetic, lesson 2's register. Here the point is only that the kinetic half, priced from the floor with no postulates, lands exactly. The floor set the scale; the attraction set the sign." },

    { kind: 'heading', text: 'The Energy-Time Pair' },
    { kind: 'para', text: "The pair has a sibling, and the sibling runs the box-office of light. Swap position for energy and momentum for time: ΔE·Δt ≥ ħ/2. Read it plainly. A state that holds its energy for only a short time τ cannot have that energy pinned to an exact value; the energy blur grows as the clock shrinks. Nothing here is about instruments, again. It is the same wave mathematics in different clothes: to know a tone's frequency exactly, you must listen forever." },

    { kind: 'para', text: "The sibling earns its keep in spectroscopy, where it answers a question the microscope never asks: why is no spectral line perfectly sharp? The answer is a bargain every decaying state strikes, and it is priced below." },

    { kind: 'equation', latex: '\\Delta E\\,\\Delta t \\ \\ge\\ \\frac{\\hbar}{2}, \\qquad \\Delta E_{\\min} = \\frac{\\hbar}{2\\tau}, \\qquad \\Delta f = \\frac{\\Delta E}{h} = \\frac{1}{4\\pi\\tau}, \\tag{2}', note: "the energy-time pair and its spectral consequence. For a state living τ = 1×10⁻⁸ s: ΔE = 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV and Δf = 7.957747×10⁶ Hz ≈ 8.0 MHz. The frequency face needs no constants beyond the floor: Δf = 1/(4πτ) exactly." },

    { kind: 'para', text: "Name the new players before using them. The lifetime τ of an excited state is the time it survives before decaying — a single atom's version of a half-life. The natural linewidth of a spectral line is the width the state's own lifetime writes on the emitted light, with no instrument anywhere in the story: Δf = 1/(4πτ). Short life, wide line. Long life, sharp line. Every lamp and every star pays this toll." },

    { kind: 'figure', caption: "The natural line shape: a state living τ = 1×10⁻⁸ s emits a bell whose full width at half height is Δf = ΔE/h = 1/(4πτ) = 7.957747×10⁶ Hz ≈ 8.0 MHz, with the energy blur ΔE = 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV behind it. No instrument drew this width; the lifetime did.", svg: m5CFigLinewidth() },

    { kind: 'para', text: "The line-shape sketch above shows the anatomy. The line's peak sits at f₀. Its bell falls to half height a distance Δf/2 on either side, and that full width is the lifetime's signature. Run the pinned numbers once: τ = 1×10⁻⁸ s gives ΔE = ħ/(2τ) = 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV, hence Δf = ΔE/h = 7.957747×10⁶ Hz — about 8.0 MHz, engine-pinned both ways. A short lifetime cannot fake a pure tone. Every spectral line in every star and every lamp is born this wide." },

    { kind: 'example', title: 'The linewidth register, run in both directions', steps: [
      "Sol. Take the lifetime and let the floor write the line's width.",
      "Take the state: an excited atom living τ = 1×10⁻⁸ s.",
      "Now, the energy blur: ΔE = ħ/(2τ) = 1.0545718176×10⁻³⁴/(2×10⁻⁸) = 5.2728591×10⁻²⁷ J — the floor, exactly.",
      "Now, in electronvolts: 5.2728591×10⁻²⁷/1.602176634×10⁻¹⁹ = 3.290962×10⁻⁸ eV — the register's value.",
      "Now, the frequency face: Δf = ΔE/h = 5.2728591×10⁻²⁷/6.62607015×10⁻³⁴ = 7.957747×10⁶ Hz — the same 1/(4πτ) with no energy step at all.",
      "Check the scaling: halve the life to τ = 1×10⁻⁹ s and the width doubles to 7.957747×10⁷ Hz — ten times shorter, ten times wider.",
      "Hence the register: a 1×10⁻⁸ s life writes an 8 MHz line; width and lifetime trade inversely, forever.",
    ], answer: "ΔE = 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV; Δf = 7.957747×10⁶ Hz ≈ 8.0 MHz; τ ÷ 10 → Δf × 10" },

    { kind: 'heading', text: 'Why Your Room Looks Classical' },
    { kind: 'para', text: "After all this forced jiggling, why does your desk look so quiet? Because the floor's bill depends on mass and box size, and a desk's numbers are absurd. Take a respectable dust grain: m = 1×10⁻⁹ kg — a microgram — localized to Δx = 1×10⁻⁶ m, a micrometre, which is superb positioning by everyday standards. The floor demands Δp = ħ/(2Δx) = 5.2728591×10⁻³⁵/1×10⁻⁶ = 5.2728591×10⁻²⁹ kg·m/s. Divide by the mass and the wobble is Δv = 5.2728591×10⁻²⁰ m/s." },

    { kind: 'para', text: "Is that fast or slow? The honest answer needs a time machine: let the wobble run for a whole year and see how far the grain drifts. The example below runs the row properly and finds the quantum world behaving itself perfectly at your desk." },

    { kind: 'example', title: 'The dust grain that cannot misbehave', steps: [
      "Sol. Run the classical-limit row of the register.",
      "Take the grain: m = 1×10⁻⁹ kg, confined to Δx = 1×10⁻⁶ m.",
      "Now, the floor's momentum: Δp = ħ/(2Δx) = 5.2728591×10⁻³⁵/1×10⁻⁶ = 5.2728591×10⁻²⁹ kg·m/s.",
      "Now, the speed spread: Δv = Δp/m = 5.2728591×10⁻²⁹/1×10⁻⁹ = 5.2728591×10⁻²⁰ m/s.",
      "Check the scale: keep that wobble running for a full year (3.15576×10⁷ s) and the grain drifts 1.66×10⁻¹² m — about a sixtieth of an atom's width, from a YEAR of jiggling.",
      "Hence the verdict: the floor is real at every scale, but at dust scale it is unmeasurable — no instrument will ever see a 10⁻²⁰ m/s drift.",
    ], answer: "Δv = 5.2728591×10⁻²⁰ m/s — real, and eternally unmeasurable; a year of it adds 1.66×10⁻¹² m" },

    { kind: 'para', text: "Scale up from dust to tennis balls and cars and the floor sinks further by dozens of orders of magnitude — lesson 5.1's wavelength register already showed the collapse: a car's wave is 6.62607015×10⁻³⁸ m. The quantum floor does not switch off anywhere. It simply sinks below every horizon your senses or instruments own. The world you touch is classical because its copy of the floor sits unimaginably low — one fixed constant, 5.2728591×10⁻³⁵ J·s, quietly marking where quantum stops and habit begins." },

    { kind: 'callout', tone: 'exam', title: 'Exam corner — the order-of-magnitude register', text: "JEE Main and NEET drill this lesson as a two-step recipe, and the two steps are always the same: (1) momentum first — Δp_min = ħ/(2Δx), or the looser Δp ≈ ħ/Δx when the question says 'estimate'; (2) then price it — KE = (Δp)²/2m with the particle's own mass. Memorise the register's anchors: atom box → 0.952496 eV for an electron; nucleus box → 51.875 keV for a nucleon; the impossibility verdict 95.250 MeV for an electron in a nucleus; hydrogen → 13.605693 eV; linewidth → Δf = 1/(4πτ) ≈ 8.0 MHz at τ = 1×10⁻⁸ s; dust → 5.2728591×10⁻²⁰ m/s. Quoting the anchor first, then showing the two steps, is the fastest safe script in this chapter." },

    { kind: 'list', marker: 'roman', items: [
      "Name the box: read Δx off the question — an atom is 1×10⁻¹⁰ m, a nucleus is 1×10⁻¹⁴ m, hydrogen's own radius is a₀ = 5.29177×10⁻¹¹ m.",
      "Momentum first: apply the floor, Δp_min = ħ/(2Δx) = 5.2728591×10⁻³⁵/Δx — or Δp ≈ ħ/Δx when the question asks for an estimate.",
      "Price it in the particle's own mass: KE_min = (Δp)²/2m — electrons are cheap to jiggle; nucleons are 1836.15267 times dearer in the same box.",
      "Quote the exam form: the floor is ħ/2 = h/4π = 5.2728591×10⁻³⁵ J·s — never plain h (4π too big), never ħ alone (2× too big).",
      "Sanity-check the speed against c: 1.051545% c for a nucleon in a nucleus is honest; 19.3× c means the classical bookkeeping itself says no.",
    ] },

    { kind: 'heading', text: 'The Takeaway' },
    { kind: 'para', text: "Step back and count what one constant bought. It priced the atom's floor at 0.952496 eV and the nucleus's at 51.875 keV. It convicted the electron of not living in nuclei at 95.250 MeV. It rebuilt hydrogen's ground state at 13.605693 eV without a single postulate. It widened every spectral line by its lifetime's signature, Δf = 1/(4πτ). And it left your room alone on purpose, because 5.2728591×10⁻³⁵ J·s is smaller than any bill you will ever feel. That is a good day's work for one number." },

    { kind: 'para', text: "The words worth carrying forward are collected below — read them once more, then let lesson 5.4 take the thought experiments onto the bench." },

    { kind: 'terms', items: [
      { term: 'uncertainty principle', def: 'the law that the product of a state\'s position spread and momentum spread cannot fall below ħ/2 = h/4π = 5.2728591×10⁻³⁵ J·s: Δx·Δp ≥ ħ/2. A constant of nature, not an instrument limit.' },
      { term: 'momentum spread (Δp)', def: 'the width of the band of momenta a particle may carry at one moment — the how-fast blur that grows whenever the where-blur shrinks.' },
      { term: 'wave packet', def: 'a wave built from many wavelengths so that it occupies a limited region Δx; the shorter the packet, the wider the wavelength (and momentum) band inside it.' },
      { term: 'confinement energy', def: 'the minimum kinetic energy the floor charges for living in a box: KE_min = (ħ/2)²/(2mΔx²) = ħ²/(8mΔx²). The atom-box electron pays 0.952496 eV; the nucleus-box nucleon pays 51.875 keV.' },
      { term: 'energy-time pair', def: 'the sibling law ΔE·Δt ≥ ħ/2: a state that holds its energy for only Δt carries at least ħ/(2Δt) of energy blur.' },
      { term: 'lifetime (τ)', def: 'the time an excited state survives before decaying; the clock in the energy-time pair.' },
      { term: 'natural linewidth', def: 'the spectral width Δf = 1/(4πτ) that a state\'s lifetime writes on the light it emits — Δf = 7.957747×10⁶ Hz ≈ 8.0 MHz for τ = 1×10⁻⁸ s. Born this wide, with no instrument involved.' },
    ] },

    { kind: 'para', text: "Lesson 5.4 takes the floor onto the bench of thought experiments. Heisenberg's gamma-ray microscope will multiply the same two spreads and land on h/2 exactly, at every wavelength and every aperture angle — the floor again, immovable. The which-path trade will price a 500-nm photon's gentle kick (0.2453% of a 1-eV electron's momentum, too soft to see with) against a 10-pm X-ray's hammer blow (122.656× that momentum, a kick that ruins the very thing it measures). Bring the floor with you: every thought experiment ahead is this price ticket, argued with a lamp." },

    { kind: 'formula', name: 'The uncertainty pair (exam form)', latex: '\\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi} = 5.2728591\\times 10^{-35}\\ \\text{J}\\cdot\\text{s}', note: 'the floor of joint knowledge; ħ/2 = h/4π exactly — never plain h (4π too big) and never ħ alone (2× too big)' },
    { kind: 'formula', name: 'The confinement price', latex: '\\Delta p_{\\min} = \\frac{\\hbar}{2\\Delta x}, \\qquad KE_{\\min} = \\frac{(\\hbar/2)^2}{2m\\,\\Delta x^2} = \\frac{\\hbar^2}{8\\,m\\,\\Delta x^2}', note: 'box a particle of mass m into Δx and this is the least jiggle allowed: electron at 1 Å → 0.952496 eV; nucleon at 10 fm → 51.875 keV; electron at 10 fm → 95.250 MeV (impossible)' },
    { kind: 'formula', name: 'The energy-time pair and the linewidth', latex: '\\Delta E\\,\\Delta t \\ge \\frac{\\hbar}{2}, \\qquad \\Delta f = \\frac{\\Delta E}{h} = \\frac{1}{4\\pi\\tau}', note: 'a state living τ = 1×10⁻⁸ s writes ΔE = 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV and Δf = 7.957747×10⁶ Hz ≈ 8.0 MHz' },
    { kind: 'formula', name: 'The hydrogen estimate', latex: '\\Delta p \\approx \\frac{\\hbar}{a_0}, \\qquad KE = \\frac{\\Delta p^2}{2 m_e} = 13.605693\\ \\text{eV} = R_y', note: 'the tour de force: Δp = 1.992852×10⁻²⁴ kg·m/s = mₑv₁ exactly (p₁·a₀ = ħ), so the floor prices the Rydberg with relative deviation 9.0436×10⁻⁹' },
    { kind: 'formula', name: 'The single-slit product', latex: 'a\\,\\Delta p_x = a\\,p\\,\\sin\\theta_1 = a\\,\\frac{h}{\\lambda}\\cdot\\frac{\\lambda}{a} = h', note: 'the benchtop demonstration: a = 1 µm, λ = 500 nm → sinθ₁ = 0.5, θ₁ = 30°, Δpₓ = 6.6260701×10⁻²⁸ kg·m/s — h, i.e. 4π times the floor' },

    { kind: 'quiz', title: 'Self-check — the floor, the boxes, the width', items: [
      {
        q: 'Which line states the uncertainty principle in the form a marking scheme wants?',
        options: [
          'Δx·Δp ≤ h/4π — the product of spreads has a ceiling, so sharpness together is always achievable',
          'Δx·Δp ≥ h — the product of spreads never falls below Planck\'s constant itself',
          'Δx·Δv ≥ h/4π — velocity, not momentum, is what the principle constrains',
          'Δx·Δp ≥ ħ — the product never falls below h/2π, twice the true floor',
          'Δx·Δp ≥ h/4π — the product of position spread and momentum spread has a floor of ħ/2 = 5.2728591×10⁻³⁵ J·s',
        ],
        answer: 4,
        explain: 'The floor is ħ/2, and since ħ = h/2π the exam form reads h/4π: option 4 is the only line with both the right constant and the right direction. Option 0 inverts the inequality into a ceiling — the pair forbids joint sharpness, it never grants it. Option 1 overstates the floor by the factor h/(ħ/2) = 4π ≈ 12.57 (the slit demonstration pays h, but the FLOOR is smaller). Option 2 swaps in velocity without dividing by the mass — the mass-free form is Δx·Δv ≥ h/4πm, and as written it fails for every particle at once. Option 3 doubles the floor (ħ instead of ħ/2), the classic slip that the value 5.2728591×10⁻³⁵ J·s catches.',
      },
      {
        q: 'An electron is confined to a nucleus-sized box, Δx = 1×10⁻¹⁴ m. The floor forces on it a minimum kinetic energy of about',
        options: [
          '0.952496 eV — the atom-box price, unchanged because energy depends on the floor alone',
          '51.875 keV — the same price a nucleon pays in the same box',
          '13.605693 eV — the hydrogen ground state, since the box is now smaller than a₀',
          'about 1 eV — confinement energies never exceed a few electronvolts',
          '95.250 MeV — and no beta spectrum ever showed such electrons, which is exactly why electrons cannot live in nuclei',
        ],
        answer: 4,
        explain: 'Same box, same Δp_min = 5.2728591×10⁻²¹ kg·m/s, but KE runs as 1/m and the electron is 1836.15267 times lighter than a nucleon: (5.2728591×10⁻²¹)²/(2×9.1093837×10⁻³¹) = 95.250 MeV. Option 0 quotes the atom-box row and ignores the ×10⁸ ladder. Option 1 forgets the mass swap — 51.875 keV is the NUCLEON\'s bill in this box. Option 2 quotes the hydrogen row, whose box is thousands of times wider; the Rydberg belongs at a₀, not at 10⁻¹⁴ m. Option 3 invents a cap the floor does not have — the bill grows as the box shrinks, without limit.',
      },
      {
        q: 'Setting Δx = a₀ in the confinement estimate Δp ≈ ħ/Δx prices hydrogen\'s ground-state kinetic energy at 13.605693 eV. What is the honest conclusion?',
        options: [
          'The floor does not merely cap knowledge — set to the atom\'s own size, it constructs the ground state, landing on the Rydberg exactly (rel dev 9.0436×10⁻⁹)',
          'The agreement is within ten percent, so the estimate confirms the floor only roughly and nothing sharper can be said',
          'The electron must be travelling at the speed of light for the energy to come out this large',
          'The estimate only bounds the energy from above, so the exact match is a lucky accident with no content',
          'The Rydberg itself must be wrong by one part in 10⁸, since estimates cannot be exact',
        ],
        answer: 0,
        explain: 'The engine pins the landing: Δp = ħ/a₀ = 1.992852×10⁻²⁴ kg·m/s equals the Bohr momentum mₑv₁ to eight decimals (p₁·a₀ = ħ exactly), and KE = 13.605693 eV matches the Rydberg with relative deviation 9.0436×10⁻⁹ — exact to nine significant figures, far beyond any rough agreement. Option 1 lowballs a pinned identity. Option 2 invents relativity the arithmetic never used — v₁ = αc is about 0.7% of the speed of light. Option 3 mistakes the floor for a ceiling: Δp ≈ ħ/Δx is a LOWER scale, and it landed on the true value because ħ and a₀ set the atom. Option 4 blames the constant the CODATA register fixes instead of admiring the estimate that found it.',
      },
      {
        q: 'An excited atomic state survives τ = 1×10⁻⁸ s before decaying. The spectral line it emits is born with a frequency width of about',
        options: [
          'zero — a decaying state still emits one exact frequency until the instant it dies',
          '1×10⁸ Hz — the reciprocal of the lifetime, with no other constant in sight',
          '7.957747×10⁶ Hz ≈ 8.0 MHz — the energy blur ΔE = ħ/(2τ) read through Δf = ΔE/h',
          '3.290962×10⁻⁸ Hz — the energy blur quoted in frequency units as it stands',
          '8.0 MHz only if the atom is hydrogen — heavier atoms emit sharper lines',
        ],
        answer: 2,
        explain: 'The energy-time pair charges ΔE = ħ/(2τ) = 5.2728591×10⁻²⁷ J, and the photon inherits the blur: Δf = ΔE/h = 7.957747×10⁶ Hz — the same 1/(4πτ), about 8.0 MHz, for ANY emitter with this lifetime. Option 4 invents a hydrogen privilege the law does not grant: τ sets the width, not the element. Option 0 forgets that a short tone cannot be pure — the decay chops the wave. Option 1 drops the 4π: 1/τ = 1×10⁸ Hz is 12.57 times too wide. Option 3 pastes an ENERGY into a frequency slot — 3.290962×10⁻⁸ eV must be divided by h before it reads in hertz.',
      },
      {
        q: 'A dust grain of mass 1×10⁻⁹ kg is localized to Δx = 1×10⁻⁶ m. Its minimum speed spread is Δv = 5.2728591×10⁻²⁰ m/s. Why does no one ever see the grain wobble?',
        options: [
          'Because macroscopic objects have no wave character at all, so the floor does not apply to them',
          'Because Δv grows with mass — heavier things wobble more, but slowly enough to miss',
          'Because the grain is too large to have a position, so Δx is undefined for it',
          'Because ħ is tiny: the real spread 5.2728591×10⁻²⁰ m/s would take a year to drift the grain 1.66×10⁻¹² m — unmeasurable by any instrument',
          'Because instruments actively cancel the quantum wobble of every macroscopic object they watch',
        ],
        answer: 3,
        explain: 'The floor applies to everything — the dust row uses the same ħ/(2Δx) as the electron rows — but the bill scales as 1/m: divide Δp = 5.2728591×10⁻²⁹ kg·m/s by 1×10⁻⁹ kg and the spread is 10⁻²⁰ m/s, drifting the grain about a sixtieth of an atom\'s width in a whole year. Option 0 claims an exemption the floor never grants — the dust grain has a wave too, just an absurdly small one. Option 1 inverts the scaling: Δv SHRINKS as mass grows, and that is precisely why the world looks classical. Option 2 denies the grain a position no ruler disputes. Option 4 invents an active cancellation no instrument performs.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the uncertainty pair', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the uncertainty pair in the exam form and in one plain sentence say what it floors. Then name one thing it does NOT say.',
          solution: [
            'Sol. Split the statement, its floor, and its silence.',
            'Take the statement: the product of the position spread and the momentum spread of the same state cannot fall below the floor — Δx·Δp ≥ ħ/2.',
            'Now, the floor\'s value: ħ/2 = h/4π = 5.2728591×10⁻³⁵ J·s, an exact constant of nature, not a gadget limit.',
            'So, the one-sentence reading: squeeze where a thing is and its how-fast blurs — the two blurs multiplied never dip under the floor.',
            'Check the silence: the pair says nothing about knowing ONE quantity alone — each spread can shrink to zero, just never both at once.',
            'Hence the exam form is Δx·Δp ≥ h/4π, flooring joint sharpness only — the villain is wavehood, not clumsy instruments.',
          ],
          answer: 'Δx·Δp ≥ h/4π (ħ/2 = 5.2728591×10⁻³⁵ J·s): the JOINT sharpness of position and momentum is floored; either one alone can be exact',
        },
        {
          q: 'A beam of electrons passes through a slit. A student narrows the slit to pin the beam\'s position harder and is surprised that the beam fans out wider. Set the record straight.',
          solution: [
            'Sol. Split the geometry from the momentum bookkeeping.',
            'Take the geometry: the slit confines each electron\'s position to a as it passes, and the wave diffracts — the first dark edge obeys sinθ₁ = λ/a.',
            'Now, the bookkeeping: the exit momentum along the slit width spans Δpₓ ≈ p·sinθ₁ = (h/λ)·(λ/a) = h/a, which GROWS as a shrinks.',
            'Check the product: a·Δpₓ ≈ h — squeeze a and the spread must rise so the product stays above the floor ħ/2.',
            'Hence the fan is the fee: a narrower slit pins position harder and pays a wider momentum spread — the floor collecting its rent in full view.',
          ],
          answer: 'narrowing a raises Δpₓ ≈ h/a (sinθ₁ = λ/a grows): a·Δpₓ ≈ h ≥ ħ/2 — the beam must fan wider',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'An electron is confined to a region of size Δx = 1×10⁻¹⁰ m — one atom. Compute the minimum momentum spread the floor forces on it, and price that momentum in electronvolts.',
          solution: [
            'Sol. Run the floor, then price the momentum in the electron\'s own mass.',
            'Take the floor: Δp_min = ħ/(2Δx) = 5.2728591×10⁻³⁵/1×10⁻¹⁰ = 5.2728591×10⁻²⁵ kg·m/s.',
            'Now, the energy: KE_min = (Δp)²/2mₑ = (5.2728591×10⁻²⁵)²/(2×9.1093837×10⁻³¹) = 1.526006×10⁻¹⁹ J.',
            'Now, in electronvolts: 1.526006×10⁻¹⁹/1.602176634×10⁻¹⁹ = 0.952496 eV — about 36.8 times the 300-K thermal kick of 0.025852 eV.',
            'Check the speed reading: Δv = Δp/mₑ = 5.788382×10⁵ m/s — the electron cannot be still in its box.',
            'Hence the atom-box register: Δp_min = 5.2728591×10⁻²⁵ kg·m/s and KE_min = 0.952496 eV — the atomic rent, computed in two lines.',
          ],
          answer: 'Δp_min = 5.2728591×10⁻²⁵ kg·m/s; KE_min = 0.952496 eV (1.526006×10⁻¹⁹ J)',
          figures: [{ svg: m5CSolAtomBox(), caption: 'The atom box for THIS solution: the confined wave must fit half a wavelength into Δx, and the panel reads off the two prices — Δp_min = 5.2728591×10⁻²⁵ kg·m/s and the 0.952496 eV rent.' }],
        },
        {
          q: 'For the atom-boxed electron, compute the minimum speed spread Δv and compare it with the Bohr orbital speed 2.1876913×10⁶ m/s from lesson 5.1. What does the comparison say about the estimate\'s honesty?',
          solution: [
            'Sol. Divide the momentum by the mass, then set the result against the real orbit.',
            'Take the division: Δv = Δp/mₑ = 5.2728591×10⁻²⁵/9.1093837×10⁻³¹ = 5.788382×10⁵ m/s.',
            'Now, the comparison: the Bohr speed is 2.1876913×10⁶ m/s, so Δv/v₁ = 0.2646 — about a quarter.',
            'Check the order: an estimate built from nothing but the floor lands within a factor of four of the true orbital speed — the same order of magnitude, honestly earned.',
            'Now, the physics reading: the floor DEMANDS motion of order v₁/4 at least; Bohr\'s orbit supplies the actual value; the two agree in scale because both are set by ħ and a₀.',
            'Hence Δv = 5.788382×10⁵ m/s, about 0.26 of the Bohr speed — an order-of-magnitude estimate honest to within a few times.',
          ],
          answer: 'Δv = 5.788382×10⁵ m/s ≈ 0.26 × v₁ (2.1876913×10⁶ m/s) — same order, honest within a few times',
        },
        {
          q: 'An electron in an atom carries KE_min = 0.952496 eV of unavoidable jiggle. Room temperature offers thermal kicks of kT = 0.025852 eV (300 K). How many times stronger is the quantum rent than the thermal kick, and what happens if you cool the atom toward absolute zero?',
          solution: [
            'Sol. Form the ratio, then read what cooling can and cannot do.',
            'Take the ratio: 0.952496/0.025852 = 36.8 — the quantum rent is about 37 thermal kicks bundled together.',
            'Now, the physics: the rent is NOT thermal — it comes from the floor via Δp = ħ/(2Δx), so no refrigerator touches it.',
            'Check the extreme: at absolute zero the thermal part vanishes, yet KE_min stands at 0.952496 eV — the zero-point jiggle, in floor language.',
            'Hence cooling cannot still the electron: it can strip the 0.025852 eV of thermal motion, never the 0.952496 eV of confinement rent.',
          ],
          answer: '0.952496/0.025852 = 36.8× — the rent is quantum, not thermal; cooling removes the thermal part, never the floor\'s 0.952496 eV',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A nucleon is confined to a nucleus of size Δx = 1×10⁻¹⁴ m. Compute Δp_min, and verify that it is exactly 10⁴ times the atom-box value 5.2728591×10⁻²⁵ kg·m/s.',
          solution: [
            'Sol. Apply the floor at the nuclear box.',
            'Take the floor: Δp_min = ħ/(2Δx) = 5.2728591×10⁻³⁵/1×10⁻¹⁴ = 5.2728591×10⁻²¹ kg·m/s.',
            'Now, the ladder check: 5.2728591×10⁻²¹/5.2728591×10⁻²⁵ = 10⁴ — the box shrank by 10⁴ and the momentum demand rose by the same factor, as ħ/(2Δx) promises.',
            'Check the direction: smaller box, bigger mandatory spread — the inverse rule the whole lesson runs on.',
            'Hence Δp_min = 5.2728591×10⁻²¹ kg·m/s, exactly 10⁴ × the atom-box value — the floor\'s first nuclear bill.',
          ],
          answer: 'Δp_min = 5.2728591×10⁻²¹ kg·m/s = 10⁴ × 5.2728591×10⁻²⁵ (the atom-box value)',
        },
        {
          q: 'Price the nucleon\'s nuclear confinement: compute KE_min in electronvolts and the speed spread Δv, and check the speed against the speed of light to confirm the Newtonian arithmetic is honest.',
          solution: [
            'Sol. Price the momentum in the nucleon\'s mass, then audit the speed.',
            'Take the energy: KE_min = (5.2728591×10⁻²¹)²/(2×1.6726219×10⁻²⁷) = 51874.53 eV — call it 51.875 keV.',
            'Now, the speed: Δv = Δp/m = 5.2728591×10⁻²¹/1.6726219×10⁻²⁷ = 3.152451×10⁶ m/s.',
            'Check against light: 3.152451×10⁶/2.99792458×10⁸ = 1.051545% — barely past one percent of c.',
            'Now, the audit: KE_min against the proton\'s rest energy 938.272 MeV gives 5.5×10⁻⁵ — Newtonian arithmetic is honest at one percent of c.',
            'Hence the nuclear register: 51.875 keV of rent and 1.051545% c of wobble — heavy jiggling, honestly non-relativistic.',
          ],
          answer: 'KE_min = 51874.53 eV = 51.875 keV; Δv = 3.152451×10⁶ m/s = 1.051545% c (KE/rest = 5.5×10⁻⁵, Newtonian fine)',
        },
        {
          q: 'The 1930s question: could beta-decay electrons be living inside nuclei? Compute the KE_min the floor charges an electron in a nucleus-sized box (Δx = 1×10⁻¹⁴ m), and give the verdict with the beta-spectrum evidence.',
          solution: [
            'Sol. Same box, lighter prisoner — and the verdict falls out.',
            'Take the shared momentum: the box fixes Δp_min = 5.2728591×10⁻²¹ kg·m/s, exactly the nucleon\'s bill.',
            'Now, the mass swap: the electron is 1836.15267 times lighter, and KE runs as 1/m, so the energy is 1836.15267 × 51874.53 eV.',
            'Now, the number: KE_min = 95.250 MeV — ninety-five million electronvolts, 1.526006×10⁻¹¹ J of forced jiggle.',
            'Check the evidence: beta spectra show electrons at keV-to-MeV energies; none ever arrived at 95.250 MeV — the electrons are not stored in nuclei at all.',
            'So, the arithmetic itself protests: Δv = 5.788382×10⁹ m/s is 19.3× c, the classical bookkeeping refusing the arrangement outright.',
            'Hence the verdict, one number deep: electrons cannot live in nuclei — nuclei are built of nucleons, and beta electrons are born in the decay, not stored.',
          ],
          answer: 'KE_min = 95.250 MeV (1836.15267 × 51.875 keV) — no beta spectrum shows such electrons: electrons cannot live in nuclei',
          figures: [{ svg: m5CSolNucleus(), caption: 'The verdict diagram for THIS solution: same floor, box shrunk ÷10⁴, electron instead of nucleon — the energy ladder climbs ×10⁸ to 95.250 MeV, a height no beta spectrum ever reached.' }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — Estimate the kinetic energy of the electron in the hydrogen ground state by the confinement method: take Δx = a₀ = 5.29177210903×10⁻¹¹ m and Δp ≈ ħ/Δx, and compare your answer with the Rydberg 13.605693 eV.',
          solution: [
            'Sol. Set the box to the atom\'s own size and let the floor quote the price.',
            'Take the momentum: Δp ≈ ħ/a₀ = 1.0545718176×10⁻³⁴/5.29177210903×10⁻¹¹ = 1.992852×10⁻²⁴ kg·m/s.',
            'Check the register: lesson 5.1\'s Bohr momentum is p₁ = mₑv₁ = 1.992852×10⁻²⁴ kg·m/s — the same figure, because p₁·a₀ = ħ exactly.',
            'Now, the energy: KE = (Δp)²/2mₑ = (1.992852×10⁻²⁴)²/(2×9.1093837×10⁻³¹) = 13.605693 eV.',
            'Check the verdict: the Rydberg is 13.605693 eV — relative deviation 9.0436×10⁻⁹, an exact landing for an estimate.',
            'Hence the exam script: Δp = ħ/a₀ = 1.992852×10⁻²⁴ kg·m/s and KE = 13.605693 eV = Ry — the uncertainty floor prices hydrogen\'s ground state.',
          ],
          answer: 'Δp = 1.992852×10⁻²⁴ kg·m/s = mₑv₁; KE = 13.605693 eV = Ry exactly (rel dev 9.0436×10⁻⁹)',
        },
        {
          q: 'exam-style — An excited atomic state lives τ = 1×10⁻⁸ s. Compute the natural linewidth Δf of the spectral line it emits, in hertz, and state the width of the energy blur in eV.',
          solution: [
            'Sol. Let the energy-time floor write the line\'s width.',
            'Take the energy blur: ΔE = ħ/(2τ) = 1.0545718176×10⁻³⁴/(2×1×10⁻⁸) = 5.2728591×10⁻²⁷ J.',
            'Now, in electronvolts: 5.2728591×10⁻²⁷/1.602176634×10⁻¹⁹ = 3.290962×10⁻⁸ eV.',
            'Now, the frequency face: Δf = ΔE/h = 5.2728591×10⁻²⁷/6.62607015×10⁻³⁴ = 7.957747×10⁶ Hz.',
            'Check the shortcut: 1/(4πτ) = 1/(4π×10⁻⁸) = 7.957747×10⁶ Hz — the same width with no energy step at all.',
            'Hence the register: ΔE = 3.290962×10⁻⁸ eV and Δf = 7.957747×10⁶ Hz ≈ 8.0 MHz — a 1×10⁻⁸ s life writes an 8 MHz line.',
          ],
          answer: 'Δf = 7.957747×10⁶ Hz ≈ 8.0 MHz; ΔE = 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV',
          figures: [{ svg: m5CSolLinewidth(), caption: 'The linewidth read for THIS solution: τ = 1×10⁻⁸ s writes the 7.957747×10⁶ Hz width; the inverse trade means a ten-times shorter life writes a ten-times wider line.' }],
        },
        {
          q: 'exam-style — Light of wavelength 500 nm passes through a slit of width a = 1 µm. Find the first diffraction angle θ₁, the momentum spread Δpₓ the slit writes on the light, and the product a·Δpₓ.',
          solution: [
            'Sol. Read the angle, spread the momentum, multiply the product.',
            'Take the angle: sinθ₁ = λ/a = 500/1000 = 0.5, so θ₁ = 30° — the beam spreads 60° between its first dark edges.',
            'Now, the photon momentum: p = h/λ = 6.62607015×10⁻³⁴/5×10⁻⁷ = 1.3252140×10⁻²⁷ kg·m/s.',
            'Now, the spread: Δpₓ = p·sinθ₁ = 1.3252140×10⁻²⁷ × 0.5 = 6.6260701×10⁻²⁸ kg·m/s.',
            'Check the product: a·Δpₓ = (1×10⁻⁶)×(6.6260701×10⁻²⁸) = 6.6260701×10⁻³⁴ = h exactly.',
            'So, the honest reading: h is 4π ≈ 12.57 times the floor ħ/2 = 5.2728591×10⁻³⁵ J·s — the slit overspends, never underspends.',
            'Hence θ₁ = 30°, Δpₓ = 6.6260701×10⁻²⁸ kg·m/s, and a·Δpₓ = h — the uncertainty pair made visible on a benchtop.',
          ],
          answer: 'sinθ₁ = 0.5, θ₁ = 30°; Δpₓ = 6.6260701×10⁻²⁸ kg·m/s; a·Δpₓ = h exactly (4π × the floor)',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — A student writes the uncertainty floor as Δx·Δp ≥ ħ. Correct the statement in exam form, give the correct numerical floor in J·s, and name the slip sizes the student\'s version commits.',
          solution: [
            'Sol. Fix the constant, then audit the slips.',
            'Take the correct form: Δx·Δp ≥ ħ/2, which is h/4π since ħ = h/2π — the exact identity, engine-pinned both ways.',
            'Now, the number: ħ/2 = 5.2728591×10⁻³⁵ J·s.',
            'Now, slip one: the student doubled the floor — ħ = 1.0545718176×10⁻³⁴ is exactly twice 5.2728591×10⁻³⁵.',
            'So, slip two in h-language: the student\'s ħ reads h/2π, while the true floor is h/4π — another factor of 2.',
            'Check the family: the common wrong floors are plain h (4π too big, 6.62607015×10⁻³⁴) and plain ħ (2× too big) — the slit\'s a·Δpₓ = h is an OVERSPEND, not the floor.',
            'Hence the exam form is Δx·Δp ≥ h/4π = 5.2728591×10⁻³⁵ J·s; the student\'s version is twice the true floor.',
          ],
          answer: 'Δx·Δp ≥ ħ/2 = h/4π = 5.2728591×10⁻³⁵ J·s; the student\'s ħ floor is 2× too big (plain h would be 4π too big)',
        },
        {
          q: 'exam-style — A proton is confined to a nucleus of size 1×10⁻¹⁴ m. Compute its minimum speed spread, express it as a percentage of the speed of light, and justify using the Newtonian kinetic energy formula at this speed.',
          solution: [
            'Sol. Momentum first, speed second, audit third.',
            'Take the momentum: Δp_min = ħ/(2Δx) = 5.2728591×10⁻³⁵/1×10⁻¹⁴ = 5.2728591×10⁻²¹ kg·m/s.',
            'Now, the speed: Δv = Δp/mₚ = 5.2728591×10⁻²¹/1.6726219×10⁻²⁷ = 3.152451×10⁶ m/s.',
            'Now, as a percentage of light: 3.152451×10⁶/2.99792458×10⁸ × 100 = 1.051545%.',
            'Check the Newtonian license: KE_min = 51.875 keV against the proton\'s rest energy 938.272 MeV gives 5.5×10⁻⁵ — deep in non-relativistic territory.',
            'Hence Δv = 3.152451×10⁶ m/s = 1.051545% c, and the Newtonian arithmetic is honest because the rent is about 0.006% of the rest energy.',
          ],
          answer: 'Δv = 3.152451×10⁶ m/s = 1.051545% c; KE/rest = 5.5×10⁻⁵ — the Newtonian arithmetic is honest',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research-grade derivation: starting from the floor Δx·Δp ≥ ħ/2, derive the general confinement-energy formula KE_min = (ħ/2)²/(2mΔx²), show it equals ħ²/(8mΔx²), and evaluate it for an electron at Δx = 1×10⁻¹⁰ m to confirm the register\'s 0.952496 eV.',
          solution: [
            'Sol. Build the formula from the floor, then run it at the atom box.',
            'Take the floor at equality: the least momentum the box permits is Δp_min = ħ/(2Δx).',
            'Now, price it: KE_min = (Δp_min)²/2m = (ħ/2Δx)²/2m = (ħ/2)²/(2mΔx²).',
            'Now, the second dress: (ħ/2)²/2 = ħ²/8, so KE_min = ħ²/(8mΔx²) — one formula, two costumes.',
            'Now, evaluate for an electron at Δx = 1×10⁻¹⁰ m: (5.2728591×10⁻³⁵)²/(2×9.1093837×10⁻³¹×10⁻²⁰) = 1.526006×10⁻¹⁹ J = 0.952496 eV — the register value, from the formula alone.',
            'Check the shape: the energy rises as 1/Δx² — halve the box and the rent quadruples; the ladder\'s ×10⁸ for ÷10⁴ follows at once.',
            'Hence KE_min = (ħ/2)²/(2mΔx²) = ħ²/(8mΔx²), giving 0.952496 eV for the atom-boxed electron — the general price list every row of the register uses.',
          ],
          answer: 'KE_min = (ħ/2)²/(2mΔx²) = ħ²/(8mΔx²); at Δx = 1×10⁻¹⁰ m with m = mₑ: 0.952496 eV — the register value',
        },
        {
          q: 'Explain, with the numbers, why a short lifetime broadens a spectral line: run the energy-time pair for τ = 1×10⁻⁸ s and then for τ = 1×10⁻⁹ s, and state the rule the two rows demonstrate.',
          solution: [
            'Sol. Run the pair twice and read the rule off the pair.',
            'Take the first life: τ = 1×10⁻⁸ s gives ΔE = ħ/(2τ) = 5.2728591×10⁻²⁷ J = 3.290962×10⁻⁸ eV.',
            'Now, the first width: Δf = ΔE/h = 7.957747×10⁶ Hz ≈ 8.0 MHz — or directly, Δf = 1/(4πτ).',
            'Now, the second life: τ = 1×10⁻⁹ s gives Δf = 1/(4π×10⁻⁹) = 7.957747×10⁷ Hz ≈ 80 MHz.',
            'Check the ratio: life divided by 10, width multiplied by 10 — the inverse trade Δf·τ = 1/(4π), a constant.',
            'So, the physics: a short tone cannot be pure — the state\'s brief existence blurs its energy, and the photon inherits the blur exactly.',
            'Hence the rule: the natural linewidth is Δf = 1/(4πτ) — shorten the life and the line widens in inverse proportion, forever.',
          ],
          answer: 'τ = 1×10⁻⁸ s → Δf = 7.957747×10⁶ Hz; τ = 1×10⁻⁹ s → 7.957747×10⁷ Hz; Δf·τ = 1/(4π) — the inverse trade',
        },
      ] },
    ] },
  ],
}

export { lessonMod5C }

