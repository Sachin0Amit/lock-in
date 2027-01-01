import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT A — lesson 5.1 "de Broglie's Matter Waves" (id mod-de-broglie-matter-waves,
 * export lessonMod5A). EXAM-GAP LANE RUN 65 whole-chapter swarm, modern-physics
 * ch.5 'Matter Waves and Uncertainty', part file for the orchestrator to
 * assemble into ch-05.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch05-wip/
 * GROUND.md (the census of pin_check_mod5.py, 129/129 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch05-wip/v-mod5A.ts (76/76 GREEN) — the
 * engine wins over prose. The SEAT A register: the electron wavelength law
 * λ(Å) = 12.27/√V (textbook form; engine constant 12.264260 Å at 1 V, the
 * rounding named once) with the scan 10 V → 3.878299, 50 V → 1.734428,
 * 54 V → 1.668954, 100 V → 1.226426, 150 V → 1.001373, 200 V → 0.867214,
 * 500 V → 0.548473, 1000 V → 0.387830 Å and λ = 1.000 Å at V = 150.412 V;
 * by kinetic energy 1 eV → 12.264260, 1.5 eV → 10.013726, 2 eV → 8.672141,
 * 13.6057 eV → 3.324919 Å; the mass ladder at the same 1 V — proton
 * 0.286211 Å (√(mp/me) = 42.850352, mp/me = 1836.15267), proton at 100 V
 * 2.862114 pm, alpha particle 0.143598 Å; the thermal register at 300 K
 * (kT = 0.025852 eV) — neutron 1.778856 Å, electron 76.2765 Å, He atom
 * 0.892977 Å; the everyday hidden-wave ledger — dust 1e-9 kg at 1 m/s →
 * 6.62607015e-25 m, bullet 20 g at 300 m/s → 1.104345e-34 m, tennis ball
 * 58 g at 30 m/s → 3.808086e-34 m, car 1000 kg at 10 m/s → 6.62607015e-38 m;
 * the Bohr wave count — v₁ = αc = 2.1876913e6 m/s, p₁ = 1.992852e-24 kg·m/s,
 * λ₁ = 3.324918 Å = 2πa₀ (identity to 1e-8), the KE route λ(13.6057 eV) =
 * 3.324919 Å agreeing, r₂ = 4a₀, λ₂ = 2λ₁ = 6.649836 Å, r₃ = 9a₀ =
 * 4.762595e-10 m, λ₃ = 3λ₁ = 9.974754 Å; the phase-velocity register —
 * u = c²/v = 4.108236e10 m/s, u/c = 137.03599 = 1/α, u/v = 18778.86, group
 * velocity = particle speed, internal clock f = me·c²/h = 1.235589e20 Hz;
 * the photon contrast — a 2 eV photon is 619.920992 nm against a 2 eV
 * electron's 8.672141 Å (ratio 714.8419); the kick ledger — photon momentum
 * 500 nm → 1.3252140e-27 kg·m/s and 10 pm → 6.6260701e-23 against a 1-eV
 * electron's 5.402748e-25, kick ratios 0.0024533 (0.2453%) and 122.656.
 * Engine-added pins (not in GROUND.md, recomputed in v-mod5A.ts): the
 * 12.27 rounding is under 0.05%; λ(400 V) = 0.613213 Å (quadruple V halves
 * λ); electron speed at 100 V = 5.930965e6 m/s with the relativity margin
 * 100/(me·c²) = 1.957e-4; v(1 eV) = 5.930965e5 m/s; electron at 100 V =
 * 122.6426 pm; Bohr KE₁ = 13.605693 eV = Ry and p₁·a₀ = ħ; r₂ = 2.116709e-10 m.
 * Constants: h = 6.62607015 × 10⁻³⁴ J·s, ħ = 1.0545718176 × 10⁻³⁴ J·s,
 * me = 9.1093837015 × 10⁻³¹ kg, mp = 1.67262192369 × 10⁻²⁷ kg, e =
 * 1.602176634 × 10⁻¹⁹ C, c = 2.99792458 × 10⁸ m/s, a₀ = 5.29177210903e-11 m,
 * α = 7.2973525693e-3, hc = 1239.841984 eV·nm.
 *
 * Quiz key [2,4,1,3,3] (probed FREE against the live shipped library;
 * pairwise Hamming ≥ 3 book-wide). Prerequisites: mod-photons-have-momentum,
 * mod-bohrs-rescue. Sources: codata-2018, de-broglie-1926-nobel,
 * openstax-up3-matter-waves, jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * de Broglie's 1924 thesis are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m5Apal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / warning / the too-small-to-see marks
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m5Afont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m5Ar = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m5A SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m5Asvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m5Atxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m5Apal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m5Apal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m5Ar(x)}" y="${m5Ar(y)}" font-family="${m5Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m5Ar(x)}" y="${m5Ar(y)}" font-family="${m5Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m5Aline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m5Apal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m5Ar(x1)}" y1="${m5Ar(y1)}" x2="${m5Ar(x2)}" y2="${m5Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m5Adot = (x: number, y: number, color = m5Apal.ink, r = 3.5): string =>
  `<circle cx="${m5Ar(x)}" cy="${m5Ar(y)}" r="${r}" fill="${color}"/>`

const m5Acircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m5Ar(cx)}" cy="${m5Ar(cy)}" r="${m5Ar(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m5Arect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m5Ar(x)}" y="${m5Ar(y)}" width="${m5Ar(w)}" height="${m5Ar(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m5Apoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m5Aarrow = (x1: number, y1: number, x2: number, y2: number, color = m5Apal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m5Aline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m5Ar(x2)},${m5Ar(y2)} ${m5Ar(bx + px * 4.5)},${m5Ar(by + py * 4.5)} ${m5Ar(bx - px * 4.5)},${m5Ar(by - py * 4.5)}" fill="${color}"/>`
}

/* a wave trail along an ARBITRARY segment (the rhythm riding a mover) */
const m5Awave = (x1: number, y1: number, x2: number, y2: number, amp: number, cycles: number, color: string, w = 2.2): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const px = -dy / len, py = dx / len
  const n = Math.max(24, Math.round(cycles * 12))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const off = amp * Math.sin((2 * Math.PI * cycles * i) / n)
    pts.push(`${m5Ar(x1 + dx * t + px * off)},${m5Ar(y1 + dy * t + py * off)}`)
  }
  return m5Apoly(pts, color, w)
}

/* a sine wave WRAPPED on a circle: radial offset amp·sin(nθ), closes at 2π */
const m5AorbitWave = (cx: number, cy: number, r: number, amp: number, n: number, color: string, w = 2.2): string => {
  const N = 144
  const pts: string[] = []
  for (let i = 0; i <= N; i++) {
    const th = (2 * Math.PI * i) / N
    const rr = r + amp * Math.sin(n * th)
    pts.push(`${m5Ar(cx + rr * Math.cos(th))},${m5Ar(cy + rr * Math.sin(th))}`)
  }
  return m5Apoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* m5A body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the marching band: the rhythm rides with the band */
const m5AFigBand = (): string => {
  const p: string[] = []
  p.push(m5Atxt(430, 30, 'THE FLIP: EVERY MOVER CARRIES ITS OWN RHYTHM', 13, m5Apal.tealInk, 'middle', '700'))
  // LEFT: the marching band
  p.push(m5Aline(60, 310, 400, 310, m5Apal.ink, 2.4))
  p.push(m5Atxt(230, 340, 'the marching band', 11.5, m5Apal.ink, 'middle', '700'))
  for (const bx of [110, 170, 230]) {
    p.push(m5Acircle(bx, 285, 14, m5Apal.greenInk, 2.2, m5Apal.panel2))
    p.push(m5Aline(bx, 299, bx, 310, m5Apal.greenInk, 2.2))
    p.push(m5Adot(bx + 9, 273, m5Apal.amber, 3))
  }
  p.push(m5Aarrow(254, 285, 320, 285, m5Apal.green, 2.4))
  p.push(m5Atxt(287, 270, 'they march', 11, m5Apal.greenInk, 'middle'))
  p.push(m5Awave(60, 240, 400, 240, 10, 5, m5Apal.teal, 2.4))
  p.push(m5Atxt(230, 218, 'the rhythm rides with the band', 11.5, m5Apal.tealInk, 'middle', '700'))
  p.push(m5Atxt(230, 200, 'a wave of beat, not of stuff', 10.5, m5Apal.teal, 'middle'))
  // divider
  p.push(m5Aline(440, 60, 440, 350, m5Apal.sep, 2, '6 6'))
  // RIGHT: the particle and its matter wave
  p.push(m5Aline(470, 310, 820, 310, m5Apal.ink, 2.4))
  p.push(m5Acircle(620, 285, 16, m5Apal.greenInk, 2.4, m5Apal.green))
  p.push(m5Aarrow(644, 285, 770, 285, m5Apal.orange, 2.6))
  p.push(m5Atxt(707, 266, 'momentum p', 11.5, m5Apal.orange, 'middle', '700'))
  p.push(m5Atxt(645, 340, 'a particle with momentum p', 11.5, m5Apal.ink, 'middle', '700'))
  p.push(m5Awave(470, 240, 800, 240, 10, 6, m5Apal.amber, 2.4))
  p.push(m5Atxt(635, 218, 'its matter wave rides along', 11.5, m5Apal.tealInk, 'middle', '700'))
  p.push(m5Atxt(635, 200, 'the law prices its stretch: λ = h/p', 10.5, m5Apal.amber, 'middle'))
  // law chip
  p.push(m5Arect(190, 362, 480, 30, m5Apal.panel, m5Apal.sep, 1.6))
  p.push(m5Atxt(430, 382, 'de Broglie, 1924: light gave particles momentum; now particles give rhythm to matter', 11, m5Apal.tealInk, 'middle', '700'))
  return m5Asvg(860, 400, 'The flip drawn as a marching band: three players march with their rhythm riding above them as a wave, and beside them a particle moves with its own matter wave riding along, priced by lambda equals h over p', p)
}

/* body figure 2 — the λ vs V decay curve (semi-log V axis, honest ticks) */
const m5AFigCurve = (): string => {
  const p: string[] = []
  const X = (V: number): number => 90 + ((Math.log10(V) + 0.1) / 3.35) * 730
  const Y = (lam: number): number => 350 - (lam / 13.5) * 290
  // axes
  p.push(m5Aarrow(90, 350, 830, 350, m5Apal.ink, 2.2))
  p.push(m5Aarrow(90, 350, 90, 50, m5Apal.ink, 2.2))
  p.push(m5Atxt(104, 64, 'electron wavelength λ (Å)', 11.5, m5Apal.ink, 'start', '700'))
  p.push(m5Atxt(826, 378, 'accelerating voltage V (volts, log scale)', 11.5, m5Apal.ink, 'end', '700'))
  // faint y grid at 5 and 10 Å
  for (const g of [5, 10]) {
    p.push(m5Aline(90, Y(g), 820, Y(g), m5Apal.grid, 1.2, '4 5'))
    p.push(m5Atxt(80, Y(g) + 4, `${g}`, 11, m5Apal.teal, 'end'))
  }
  p.push(m5Atxt(80, 354, '0', 11, m5Apal.teal, 'end'))
  // x ticks at 1, 10, 100, 1000 V
  for (const [V, lab] of [[1, '1'], [10, '10'], [100, '100'], [1000, '1000']] as [number, string][]) {
    p.push(m5Aline(X(V), 350, X(V), 356, m5Apal.amber, 2))
    p.push(m5Atxt(X(V), 370, lab, 11, m5Apal.amber, 'middle', '700'))
  }
  // the 1 Å working line
  p.push(m5Aline(90, Y(1), 820, Y(1), m5Apal.mid, 1.6, '6 4'))
  p.push(m5Atxt(700, Y(1) - 10, 'λ = 1.000 Å at V = 150.412 V', 11, m5Apal.mid, 'middle', '700'))
  // the curve λ = 12.264260/√V
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const lg = -0.08 + (3.17 * i) / 40
    const V = Math.pow(10, lg)
    pts.push(`${m5Ar(X(V))},${m5Ar(Y(12.264259661581493 / Math.sqrt(V)))}`)
  }
  p.push(m5Apoly(pts, m5Apal.tealInk, 2.8))
  // marked points with labels
  const marks: [number, string][] = [[1, '1 V → 12.264260 Å'], [10, '10 V → 3.878299 Å'], [50, '50 V → 1.734428 Å'], [100, '100 V → 1.226426 Å'], [500, '500 V → 0.548473 Å']]
  const labPos: [number, number, string][] = [
    [140, 84, 'start'], [345, 250, 'start'], [468, 296, 'end'], [562, 306, 'start'], [712, 336, 'start'],
  ]
  marks.forEach(([V, lab], i) => {
    const x = X(V), y = Y(12.264259661581493 / Math.sqrt(V))
    p.push(m5Adot(x, y, m5Apal.orange, 5))
    p.push(m5Acircle(x, y, 9, m5Apal.orange, 1.6))
    const [lx, ly, anch] = labPos[i]
    p.push(m5Atxt(lx, ly, lab, 11, m5Apal.orange, anch, '700'))
  })
  p.push(m5Atxt(430, 400, 'λ = 12.264260/√V: four times the push, half the wave — the curve that feeds a trillion screens', 11, m5Apal.tealInk, 'middle'))
  return m5Asvg(860, 420, 'The electron wavelength against accelerating voltage on a log scale: the curve lambda equals 12.264260 over root V falls from 12.264260 Å at 1 V through 3.878299, 1.734428, 1.226426 and 0.548473 Å at 10, 50, 100 and 500 V, crossing the 1 Å line at 150.412 V', p)
}

/* body figure 3 — the mass ladder: same push vs thermal jiggle */
const m5AFigLadder = (): string => {
  const p: string[] = []
  p.push(m5Atxt(430, 28, 'THE MASS LADDER: SAME PUSH, HEAVIER THING, SHORTER WAVE', 13, m5Apal.tealInk, 'middle', '700'))
  // LEFT panel: same 1 V push
  p.push(m5Atxt(235, 56, 'SAME 1 V PUSH', 12, m5Apal.greenInk, 'middle', '700'))
  p.push(m5Arect(60, 72, 350, 250, m5Apal.paper, m5Apal.grid, 1.4, 8))
  p.push(m5Arect(90, 92, 300, 34, m5Apal.teal, m5Apal.teal, 1.4))
  p.push(m5Atxt(240, 114, 'electron: 12.264260 Å', 12, m5Apal.white, 'middle', '700', false))
  p.push(m5Arect(90, 144, 7, 34, m5Apal.orange, m5Apal.orange, 1.2))
  p.push(m5Aline(97, 161, 150, 161, m5Apal.amber, 1.4))
  p.push(m5Atxt(156, 165, 'proton: 0.286211 Å', 11.5, m5Apal.orange, 'start', '700'))
  p.push(m5Arect(90, 196, 3.5, 34, m5Apal.amber, m5Apal.amber, 1.2))
  p.push(m5Aline(94, 213, 150, 213, m5Apal.amber, 1.4))
  p.push(m5Atxt(156, 217, 'alpha particle: 0.143598 Å', 11.5, m5Apal.amber, 'start', '700'))
  p.push(m5Atxt(235, 262, '√(mp/me) = 42.850352', 11.5, m5Apal.mid, 'middle', '700'))
  p.push(m5Atxt(235, 280, 'mp/me = 1836.15267', 11, m5Apal.teal, 'middle'))
  p.push(m5Atxt(235, 306, 'the bars are to scale — the proton sliver is real', 10.5, m5Apal.tealInk, 'middle'))
  // RIGHT panel: thermal register at 300 K
  p.push(m5Atxt(640, 56, 'AT ROOM TEMPERATURE: 300 K', 12, m5Apal.greenInk, 'middle', '700'))
  p.push(m5Arect(465, 72, 350, 250, m5Apal.paper, m5Apal.grid, 1.4, 8))
  p.push(m5Arect(495, 92, 300, 34, m5Apal.teal, m5Apal.teal, 1.4))
  p.push(m5Atxt(645, 114, 'electron: 76.2765 Å', 12, m5Apal.white, 'middle', '700', false))
  p.push(m5Arect(495, 144, 7, 34, m5Apal.orange, m5Apal.orange, 1.2))
  p.push(m5Aline(502, 161, 560, 161, m5Apal.amber, 1.4))
  p.push(m5Atxt(566, 165, 'neutron: 1.778856 Å', 11.5, m5Apal.orange, 'start', '700'))
  p.push(m5Arect(495, 196, 3.5, 34, m5Apal.amber, m5Apal.amber, 1.2))
  p.push(m5Aline(499, 213, 560, 213, m5Apal.amber, 1.4))
  p.push(m5Atxt(566, 217, 'helium atom: 0.892977 Å', 11.5, m5Apal.amber, 'start', '700'))
  p.push(m5Atxt(640, 262, 'the shared jiggle: kT = 0.025852 eV', 11.5, m5Apal.mid, 'middle', '700'))
  p.push(m5Atxt(640, 280, 'every mover gets the same heat allowance', 11, m5Apal.teal, 'middle'))
  p.push(m5Atxt(640, 306, 'to scale again — the neutron sliver sees lattices', 10.5, m5Apal.tealInk, 'middle'))
  // shared bottom law
  p.push(m5Arect(210, 344, 440, 32, m5Apal.panel, m5Apal.sep, 1.6))
  p.push(m5Atxt(430, 365, 'the exam law: λ ∝ 1/√m — 42.850352 times heavier per square root, 42.850352 times shorter', 11, m5Apal.tealInk, 'middle', '700'))
  return m5Asvg(860, 400, 'The mass ladder in two to-scale panels: at the same 1 V push the electron bar of 12.264260 Å dwarfs the proton bar of 0.286211 Å and the alpha bar of 0.143598 Å, and at room temperature 300 K the thermal electron bar of 76.2765 Å dwarfs the neutron bar of 1.778856 Å and the helium atom bar of 0.892977 Å', p)
}

/* body figure 4 — the Bohr wave count: n = 1 and n = 2 orbits */
const m5AFigBohr = (): string => {
  const p: string[] = []
  p.push(m5Atxt(430, 26, 'THE BOHR WAVE COUNT: FIT THE WAVES ON THE LAP', 13, m5Apal.tealInk, 'middle', '700'))
  // n = 1 orbit
  p.push(m5Acircle(230, 235, 78, m5Apal.grid, 1.4, 'none', '5 5'))
  p.push(m5AorbitWave(230, 235, 78, 18, 1, m5Apal.teal, 2.4))
  p.push(m5Adot(230, 235, m5Apal.amber, 7))
  p.push(m5Adot(308, 235, m5Apal.orange, 6))
  p.push(m5Aline(230, 235, 175, 180, m5Apal.amber, 1.6, '4 3'))
  p.push(m5Atxt(196, 186, 'a₀', 12, m5Apal.amber, 'middle', '700'))
  p.push(m5Atxt(230, 118, 'n = 1: one full wavelength per lap', 12, m5Apal.ink, 'middle', '700'))
  p.push(m5Atxt(230, 355, 'λ₁ = 3.324918 Å = 2πa₀', 12, m5Apal.tealInk, 'middle', '700'))
  // n = 2 orbit
  p.push(m5Acircle(600, 235, 135, m5Apal.grid, 1.4, 'none', '5 5'))
  p.push(m5AorbitWave(600, 235, 135, 16, 2, m5Apal.teal, 2.4))
  p.push(m5Adot(600, 235, m5Apal.amber, 7))
  p.push(m5Adot(735, 235, m5Apal.orange, 6))
  p.push(m5Aline(600, 235, 505, 140, m5Apal.amber, 1.6, '4 3'))
  p.push(m5Atxt(522, 128, 'r₂ = 4a₀', 12, m5Apal.amber, 'middle', '700'))
  p.push(m5Atxt(600, 74, 'n = 2: two wavelengths per lap', 12, m5Apal.ink, 'middle', '700'))
  p.push(m5Atxt(600, 402, 'λ₂ = 2λ₁ = 6.649836 Å', 12, m5Apal.tealInk, 'middle', '700'))
  // shared law chip
  p.push(m5Atxt(430, 428, 'fit the waves on the lap: nλ = 2πr  →  mvr = nh/2π', 11.5, m5Apal.greenInk, 'middle', '700'))
  return m5Asvg(860, 440, 'The Bohr wave count: on the inner orbit of radius a0 one full wrapped wavelength of 3.324918 Å fits the lap, and on the outer orbit of radius 4a0 two wrapped wavelengths of 6.649836 Å fit, each drawn as a sine wave wound round its circle', p)
}

/* ------------------------------------------------------------------ */
/* m5A solution figures (compact diagrams inside exercise solutions)   */
/* ------------------------------------------------------------------ */

/* solution figure — the 100 V read on the decay curve (exercise: 100 V) */
const m5ASolCurve = (): string => {
  const p: string[] = []
  const X = (V: number): number => 50 + ((Math.log10(V) + 0.1) / 3.35) * 380
  const Y = (lam: number): number => 170 - (lam / 13) * 130
  p.push(m5Aarrow(50, 170, 455, 170, m5Apal.ink, 2))
  p.push(m5Aarrow(50, 170, 50, 30, m5Apal.ink, 2))
  p.push(m5Atxt(62, 42, 'λ (Å)', 11, m5Apal.ink, 'start', '700'))
  p.push(m5Atxt(452, 188, 'V (log scale)', 11, m5Apal.ink, 'end', '700'))
  for (const [V, lab] of [[1, '1'], [10, '10'], [100, '100'], [1000, '1000']] as [number, string][]) {
    p.push(m5Aline(X(V), 170, X(V), 175, m5Apal.amber, 1.6))
    p.push(m5Atxt(X(V), 187, lab, 10.5, m5Apal.amber, 'middle', '700'))
  }
  const pts: string[] = []
  for (let i = 0; i <= 30; i++) {
    const lg = -0.08 + (3.17 * i) / 30
    const V = Math.pow(10, lg)
    pts.push(`${m5Ar(X(V))},${m5Ar(Y(12.264259661581493 / Math.sqrt(V)))}`)
  }
  p.push(m5Apoly(pts, m5Apal.tealInk, 2.4))
  for (const V of [1, 10, 50, 500]) p.push(m5Adot(X(V), Y(12.264259661581493 / Math.sqrt(V)), m5Apal.teal, 4))
  const x100 = X(100), y100 = Y(12.264259661581493 / Math.sqrt(100))
  p.push(m5Adot(x100, y100, m5Apal.orange, 5))
  p.push(m5Acircle(x100, y100, 10, m5Apal.orange, 1.8))
  p.push(m5Aline(x100, y100, x100 + 46, y100 - 44, m5Apal.amber, 1.4))
  p.push(m5Atxt(x100 + 52, y100 - 46, '100 V → 1.226426 Å', 11, m5Apal.orange, 'start', '700'))
  return m5Asvg(480, 210, 'The solution read on the decay curve: the 100 volt point ringed at 1.226426 Å on the curve lambda equals 12.264260 over root V, with the 1, 10, 50 and 500 volt dots for company', p)
}

/* solution figure — electron vs proton at the same 100 V (exercise: proton) */
const m5ASolLadder = (): string => {
  const p: string[] = []
  p.push(m5Arect(40, 34, 380, 36, m5Apal.teal, m5Apal.teal, 1.4))
  p.push(m5Atxt(230, 57, 'electron: 122.6426 pm', 12, m5Apal.white, 'middle', '700', false))
  p.push(m5Arect(40, 100, 8.9, 36, m5Apal.orange, m5Apal.orange, 1.2))
  p.push(m5Aline(49, 118, 130, 118, m5Apal.amber, 1.4))
  p.push(m5Atxt(136, 122, 'proton: 2.862114 pm', 11.5, m5Apal.orange, 'start', '700'))
  p.push(m5Atxt(230, 166, 'same 100 V push; ratio = √(mp/me) = 42.850352', 11, m5Apal.mid, 'middle', '700'))
  p.push(m5Atxt(230, 186, 'one bar to scale, both bars labelled exactly', 10.5, m5Apal.teal, 'middle'))
  return m5Asvg(480, 210, 'The proton solution bar chart to scale: the electron at 100 V carries a wavelength of 122.6426 pm while the proton carries 2.862114 pm, a ratio of 42.850352', p)
}

/* solution figure — the n = 1 Bohr lap with its single wavelength (exercise: λ₁) */
const m5ASolBohr = (): string => {
  const p: string[] = []
  p.push(m5Acircle(240, 130, 70, m5Apal.grid, 1.4, 'none', '5 5'))
  p.push(m5AorbitWave(240, 130, 70, 14, 1, m5Apal.teal, 2.4))
  p.push(m5Adot(240, 130, m5Apal.amber, 6))
  p.push(m5Adot(310, 130, m5Apal.orange, 5.5))
  p.push(m5Atxt(240, 28, 'one λ wraps the n = 1 lap', 11.5, m5Apal.ink, 'middle', '700'))
  p.push(m5Atxt(240, 232, 'λ₁ = h/p₁ = 3.324918 Å = 2πa₀', 11.5, m5Apal.tealInk, 'middle', '700'))
  return m5Asvg(480, 250, 'The Bohr solution orbit: a single wrapped wavelength drawn round the n equals 1 lap, labelled lambda one equals h over p one equals 3.324918 Å, the circumference 2πa0', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonMod5A: Lesson = {
  id: 'mod-de-broglie-matter-waves',
  number: '5.1',
  title: "de Broglie's Matter Waves",
  concepts: [
    'the de Broglie relation λ = h/p',
    'matter waves',
    'the electron law λ = 12.27/√V (Å)',
    'the mass ladder λ ∝ 1/√m',
    'thermal de Broglie wavelengths',
    'the Bohr wave count nλ = 2πr',
    'phase velocity versus group velocity',
    'the photon contrast kick ledger',
  ],
  objectives: [
    'state the flip — if light waves carry momentum p = h/λ, a particle of momentum p carries λ = h/p — and price it at the pinned energies (2 eV → 8.672141 Å)',
    'run the electron wavelength law λ(Å) = 12.27/√V with the engine constant 12.264260: read 100 V → 1.226426 Å, 500 V → 0.548473 Å, and find V = 150.412 V for λ = 1.000 Å',
    'climb the mass ladder with λ ∝ 1/√m: proton at 100 V → 2.862114 pm via √(mp/me) = 42.850352, and place the thermal trio — neutron 1.778856 Å, electron 76.2765 Å, helium atom 0.892977 Å at 300 K',
    'explain why the everyday world hides its waves, with the pinned ledger: dust 6.62607015 × 10⁻²⁵ m, bullet 1.104345 × 10⁻³⁴ m, tennis ball 3.808086 × 10⁻³⁴ m, car 6.62607015 × 10⁻³⁸ m',
    "re-derive Bohr's quantization from the wave count nλ = 2πr and check the identity λ₁ = 3.324918 Å = 2πa₀ on the n = 1 orbit",
    'separate the two wave speeds — phase u = c²/v = 4.108236e10 m/s (u/c = 137.03599 = 1/α, no information) versus group velocity = particle speed — and read the internal clock f = 1.235589e20 Hz',
  ],
  prerequisites: ['mod-photons-have-momentum', 'mod-bohrs-rescue'],
  sources: ['codata-2018', 'de-broglie-1926-nobel', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Here is a riddle to open the lesson. You know light as a wave — ripples on a pond, if the pond were made of fields. Yet chapter 4 gave light a punch. Momentum, the thing you thought only moving balls carry, rode away on the photon with p = h/λ. So light can act like a particle. Fine. Now flip it. If a wave can wear particle clothes, can a particle wear wave clothes? Can the ball sitting in your hand be a ripple too? In 1924 a French prince said yes. He wrote down one small formula, and this lesson spends its whole length pricing that formula." },
    { kind: 'para', text: "The prince was Louis de Broglie. The formula was a wavelength for matter: every moving particle carries a wave, and its length is λ = h/p. One division. Planck's constant on top, the particle's momentum underneath. Nothing else. This lesson runs that division everywhere — electrons pushed by batteries, protons pushed by the same battery, dust motes, bullets, tennis balls, cars. It ends inside the hydrogen atom, where the wave count rebuilds Bohr's orbits as a bonus. Every number you will meet is engine-checked; the register lives in GROUND.md, and the engine file v-mod5A.ts recomputes each one." },

    { kind: 'heading', text: 'The Flip: Momentum Becomes Rhythm' },
    { kind: 'para', text: "Hold the symmetry in one breath. Chapter 4's line read p = h/λ: tell me the wave's wavelength, and it hands you the punch. De Broglie's line reads λ = h/p: tell me the particle's punch, and it hands you the wave. Same constant h. Same division, read backwards. The two lines are one line seen from two sides — that is the whole trick, and it deserves a careful name before we compute anything." },
    { kind: 'para', text: "The wave it gives a particle is called a matter wave. The name is worth saying slowly, because nothing material sloshes in it. It is not a little ball of stuff, and it is not made of anything you could weigh. It is a wave of rhythm — of phase — that travels with the particle, and its stretch sets what the particle can and cannot do to itself. Figure 1 draws the picture first, in a world a five-year-old already owns." },
    { kind: 'callout', tone: 'definition', title: 'Matter wave — the formal definition', text: "A particle of momentum p is said to carry a matter wave if its motion propagates as a wave of wavelength λ = h/p, where h is Planck's constant, 6.62607015 × 10⁻³⁴ J·s. The relation λ = h/p is the de Broglie relation. In five-year-old words: every moving thing — an electron, a dust speck, you — walks along with an invisible rhythm attached, and the faster or heavier the mover, the tighter that rhythm gets squeezed." },
    { kind: 'figure', caption: 'The flip, drawn home-first: a marching band moves, and its rhythm rides with it — a wave of beat, not of stuff. A particle with momentum p is the same bargain: its matter wave rides along, and λ = h/p prices the stretch. Read chapter 4 backwards and this picture is chapter 4 itself.', svg: m5AFigBand() },
    { kind: 'para', text: "Read Figure 1 with the band. The players move; the beat moves with them. You cannot leave the rhythm behind — it is not luggage, it is part of what the band is. A particle is that band. Its momentum is how hard it marches. Its matter wave is the rhythm riding along, and the law λ = h/p sets how stretched the rhythm is. A slow, heavy band marches gently, with its wave squeezed tight. A light, fast sprinter runs with a long, lazy wave. Keep this picture. Every number below just measures it." },
    { kind: 'para', text: "One warning before the arithmetic. A faster mover has a shorter wavelength — not a longer one. The p sits underneath the fraction, so more punch means less stretch. It is the same upside-down feel as chapter 4, where brighter photons carried shorter waves. The upside-down-ness is the constant h doing its quiet work, and it will organise every register in this lesson: voltage up, wavelength down; mass up, wavelength down; heat up, wavelength down. Three ladders, one law." },
    { kind: 'callout', tone: 'historical', title: 'The 1924 thesis and the 1929 Nobel', text: "Louis de Broglie defended the idea in his 1924 doctoral thesis: a wave for every particle, graded by λ = h/p. His examiners famously asked whether anything could ever test it. Within three years, electrons were diffracting off nickel crystals like waves off a grating — lesson 5.2 tells that story, and its predicted wavelength comes from the very register this lesson builds. In 1929 de Broglie collected the Nobel Prize in Physics for the one-division idea." },

    { kind: 'heading', text: 'Pricing the Electron Wave' },
    { kind: 'para', text: "Now put a price tag on the rhythm. The easiest way to hand an electron a known momentum is a battery. Push the electron through a voltage V and it arrives with kinetic energy eV — one electron-volt per volt. Can you guess the next move? Energy and momentum are linked by the old schoolbook pair KE = p²/2m. So the arriving momentum is p = √(2·me·eV), and the de Broglie relation turns that momentum straight into a wavelength." },
    { kind: 'para', text: "Collapse the algebra once and it stays collapsed forever. For an electron pushed through V volts, the full formula λ = h/√(2·me·eV) folds into a one-line law: λ(Å) = 12.27/√V. That is the textbook form, and exams love it. The engine constant behind it, computed from CODATA-2018 digits, is 12.264260 Å at one volt — the printed 12.27 is that number rounded up by less than 0.05 percent. One rounding, named once; the tables below carry the engine digits." },
    { kind: 'equation', latex: '\\lambda = \\frac{h}{\\sqrt{2\\, m_e\\, eV}} = \\frac{12.264260}{\\sqrt{V}}\\ \\text{Å}', note: 'the electron wavelength law, non-relativistic: an electron accelerated through V volts arrives with kinetic energy eV and momentum √(2·me·eV). The textbook prints 12.27/√V; the engine constant is 12.264260 (the rounding is under 0.05%). Run it: 100 V → 1.226426 Å; 500 V → 0.548473 Å.' },
    { kind: 'figure', caption: 'The electron wavelength against the push, drawn on a log voltage axis with honest ticks: the curve λ = 12.264260/√V dives from 12.264260 Å at 1 V through 3.878299 (10 V), 1.734428 (50 V), 1.226426 (100 V) and 0.548473 Å (500 V), crossing the working 1 Å line at V = 150.412 V. Four times the push buys half the wave.', svg: m5AFigCurve() },
    { kind: 'para', text: "Figure 2 is this lesson's dial. Slide right along the voltage axis and the wave shrinks — fast at first, then more gently, because the square root softens every step. The five ringed points are pinned engine reads, and the dashed working line marks the crossing every experimenter cares about: a 1 Å electron needs 150.412 volts. Lattice spacings in crystals live near 1 Å, so that crossing is the door into lesson 5.2." },
    { kind: 'example', title: 'Pricing the 54 V prediction that lesson 5.2 will test', steps: [
      'Sol. Split the push from the read.',
      'Take the push: 54 volts, so the arriving electron carries KE = 54 eV, and the law to run is λ(Å) = 12.264260/√V.',
      'Now, the division: λ = 12.264260/√54 = 1.668954 Å.',
      'Now, the size: 1.668954 Å is lattice-sized — exactly the class of length a nickel crystal offers between its planes.',
      'Check the placement: 54 V sits between the table rows 50 V (1.734428 Å) and 100 V (1.226426 Å), and so does the read ✓.',
      'Hence λ(54 V) = 1.668954 Å — the prediction lesson 5.2 carries to the nickel crystal, where the wave either diffracts or the whole idea dies.',
    ], answer: 'λ(54 V) = 12.264260/√54 = 1.668954 Å' },
    { kind: 'table', caption: 'The V-scan register: the electron wavelength at nine stations of the push, every one from λ = 12.264260/√V (the textbook prints 12.27/√V — same law, rounded once)', head: ['push V (volts)', 'engine λ (Å)', 'where you meet it'], rows: [
      ['1 V', '12.264260', 'the engine constant itself — one volt, one wavelength'],
      ['10 V', '3.878299', 'gentle, slow-electron beams'],
      ['50 V', '1.734428', 'where crystals begin to notice the wave'],
      ['54 V', '1.668954', 'the Davisson-Germer anchor (lesson 5.2)'],
      ['100 V', '1.226426', 'the classroom workhorse'],
      ['150 V', '1.001373', 'a whisker above the 1 Å line (exact: 150.412 V)'],
      ['200 V', '0.867214', 'atomic-scale probing begins'],
      ['500 V', '0.548473', 'deep atomic-scale probing'],
      ['1000 V', '0.387830', 'kilovolt electron guns'],
    ] },
    { kind: 'para', text: "The same law works in energy language, and sometimes energy is what you know. One volt buys one electron-volt, so the register just re-labels: an electron of KE 1 eV carries 12.264260 Å. Nudge the energy and the wave shortens by the square root — 1.5 eV gives 10.013726 Å, and 2 eV gives 8.672141 Å. Those two reads will come back with a vengeance in the photon contrast at the end of this lesson." },
    { kind: 'para', text: "One honesty stop. Is relativity needed here? At 100 V the electron runs at 5.930965 × 10⁶ m/s — about two percent of light speed. The relativity margin, eV against the electron's rest energy me·c² = 510998.950 eV, is 1.957 × 10⁻⁴ — two hundredths of one percent. So the non-relativistic law above is not an approximation you will catch; it holds to four honest decimals across this whole register. Heavier voltages eventually do need corrections, but that is another lesson's luggage." },
    { kind: 'callout', tone: 'warn', title: 'The two-constants trap', text: "There are two constants on the street: the textbook's 12.27 and the engine's 12.264260. The gap is under 0.05 percent, so either is defensible alone — but never mix them inside one line of working. Exam answer banks are built on 12.27, so quote 12.27 when the exam does. Quote 12.264260 when a register is being quoted, as this book's tables do. The classic self-inflicted wound is λ = 12.27/√V in one step and a 12.264260-sourced table value in the next, then wondering where the third decimal went." },

    { kind: 'heading', text: 'The Mass Ladder: Same Push, Heavier Thing, Shorter Wave' },
    { kind: 'para', text: "Swap the electron for something heavier and watch the wave squeeze. Picture the same gentle shove given to a skateboard and then to a shopping trolley. The trolley ends up with the more impressive momentum — mass rides inside momentum — so h/p shrinks and its rhythm tightens. The law is λ ∝ 1/√m at fixed kinetic energy. Note the square root: doubling the mass shortens the wave by √2, not by 2. Root behaviour keeps the ladder climbable." },
    { kind: 'para', text: "Climb it at the same 1-volt push. The proton is 1836.15267 times the electron's mass, but the wavelength only cares about the square root: √(mp/me) = 42.850352. So the proton's wave at 1 V is 12.264260/42.850352 = 0.286211 Å — forty-two times shorter than the electron's, not eighteen hundred times. Climb one rung more: the alpha particle carries 0.143598 Å. Figure 3 draws both panels of the ladder to a single scale, and the slivers are the honest part of the picture." },
    { kind: 'figure', caption: 'The mass ladder, drawn to scale in two panels. Same 1 V push (left): the electron bar of 12.264260 Å dwarfs the proton bar of 0.286211 Å and the alpha bar of 0.143598 Å, with √(mp/me) = 42.850352 the shrink factor. Room-temperature jiggle (right): all three share the same thermal energy kT = 0.025852 eV at 300 K, and the neutron emerges at 1.778856 Å — lattice-sized, which is why neutron diffraction works.', svg: m5AFigLadder() },
    { kind: 'para', text: "Voltage turns the same crank on the ladder. At 100 V the electron rides 1.226426 Å, so the proton rides 42.850352 times less: 122.6426 pm/42.850352 = 2.862114 pm. That one line is a favourite exam move — run the electron law, then divide by 42.850352. The alpha particle at 1 V, 0.143598 Å, is exactly half the proton's read there, because its mass sits almost exactly four proton masses up the ladder." },
    { kind: 'para', text: "Now trade the battery for warmth. Hot things jiggle, and at room temperature — 300 K — every particle carries the same average jiggle energy: kT = 0.025852 eV. Feed that energy into the one law and read the thermal register: a neutron jiggles with λ = 1.778856 Å, an electron with 76.2765 Å, a helium atom with 0.892977 Å. The neutron's number is the star. Crystal planes sit about an angstrom apart, so a room-temperature neutron is exactly the right size to diffract off a crystal lattice — and neutron diffraction is a working tool precisely because of this one row." },

    { kind: 'heading', text: 'Why the Everyday World Hides Its Waves' },
    { kind: 'para', text: "So why did it take until 1924 for anyone to meet a matter wave? Why does no one see a tennis ball diffract? Run the law honestly on the objects around you. Take a tennis ball, 58 grams, thrown at 30 m/s. Its momentum is 0.058 × 30 = 1.74 kg·m/s, and λ = h/p does the rest: 3.808086 × 10⁻³⁴ m. That number is not small in the everyday sense. It is small in the sense that nothing in the universe offers a ruler that fine." },
    { kind: 'para', text: "Once you see the pattern, you can price anything on two wheels and two legs. A dust mote, a bullet, a family car — the same one division, over and over. Here is the everyday ledger, computed once so nobody has to wonder. Four movers, four wavelengths, one law." },
    { kind: 'list', marker: 'roman', items: [
      'dust mote, 10⁻⁹ kg drifting at 1 m/s → λ = 6.62607015 × 10⁻²⁵ m — invisible to every instrument ever built',
      'bullet, 20 g at 300 m/s → λ = 1.104345 × 10⁻³⁴ m — the gun fires waves nobody will ever see',
      'tennis ball, 58 g at 30 m/s → λ = 3.808086 × 10⁻³⁴ m — the serve is a wave, a hopeless-to-see one',
      'car, 1000 kg at 10 m/s → λ = 6.62607015 × 10⁻³⁸ m — you are riding a wave right now, and it hides',
    ] },
    { kind: 'para', text: "Read the list and the honesty lands. The law is universal — the car carries a wave exactly as the electron does, no exemptions. What is not universal is the size. Each everyday wavelength on that list sits absurdly below any length an instrument can resolve, and the car sits lowest of all. Diffraction needs an obstacle about one wavelength wide to show itself, and no gap, grating or crystal in the universe comes anywhere near these lengths. The everyday world does not break the quantum law. It is simply too big for the law to show its face." },
    { kind: 'example', title: 'The tennis serve, priced end to end', steps: [
      'Sol. Split the momentum from the division.',
      'Take the serve: m = 0.058 kg and v = 30 m/s, so p = mv = 1.74 kg·m/s.',
      'Now, the division: λ = h/p = 6.62607015 × 10⁻³⁴/1.74 = 3.808086 × 10⁻³⁴ m.',
      'Now, the size check: no ruler, gap or grating in physics reaches 10⁻³⁴ m — the ball is a wave without a stage.',
      'Check the electron contrast: a 100 V electron rides 1.226426 Å; the serve is about 3.22 × 10²³ times shorter still.',
      'Hence the serve carries λ = 3.808086 × 10⁻³⁴ m: diffracted in principle, hidden forever in practice.',
    ], answer: 'λ = h/p = 6.62607015 × 10⁻³⁴/1.74 = 3.808086 × 10⁻³⁴ m' },
    { kind: 'para', text: "That is why this chapter is an electron-and-atom story. Electrons are light, batteries are convenient, and crystals hand you atom-sized obstacles for free. Lesson 5.2 will catch an electron's wave in the act — with the 54-volt read from the table above — and lessons 5.3 and 5.4 will show what the wave costs when you try to pin a particle down. The cricket balls stay classical, and now you can say exactly why: their wavelengths are pinned numbers, and the pins are absurd." },

    { kind: 'heading', text: 'The Bohr Wave Count: One Wavelength per Lap' },
    { kind: 'para', text: "Time for de Broglie's own masterpiece move. Lesson mod-bohrs-rescue gave you Bohr's stationary orbits — special circles where the electron is mysteriously allowed to live. Bohr postulated them. De Broglie asked the better question: WHY those circles? His answer is a jump-rope answer. Swing a rope round and round; only certain wiggle patterns survive — the ones that join smoothly onto themselves. A wave on a circle must be a standing wave, and a standing wave (gloss: a wave pinned in place, wiggling in a fixed pattern) needs a whole number of wavelengths around the loop." },
    { kind: 'para', text: "The setup is tiny and worth savouring before the algebra. An orbit is a loop. A wave on a loop must join itself or die. Joining itself means a whole number of wavelengths per lap. That is the entire physics. Everything else is bookkeeping, and the bookkeeping lands on Bohr's own rule — the one he had to postulate by hand in 1913." },
    { kind: 'derivation', title: 'Quantization from the wave count', statement: "Fit n whole wavelengths around a circular orbit of radius r and show that Bohr's angular-momentum rule mvr = nh/2π follows; then read the n = 1 orbit of hydrogen.", steps: [
      { label: 'A wave on a circle must join itself', formula: 'n\\lambda = 2\\pi r', explanation: "A wave wrapped round a loop must meet its own tail in step, or the seam shakes itself apart. Only whole wavelengths survive the lap: n of them around a circle of radius r says nλ = 2πr." },
      { label: 'The wavelength is the de Broglie one', formula: '\\lambda = \\frac{h}{mv}', explanation: 'A particle of mass m and speed v carries momentum mv, so its wave is h/mv. Substitute that wave into the seam condition.' },
      { label: 'Rearrange for the angular momentum', formula: 'mvr = \\frac{nh}{2\\pi}', explanation: 'Solve n·h/mv = 2πr for mvr and Bohr postulated rule falls out as a consequence: the angular momentum can only take the values nh/2π. The stationary states are the standing-wave states — the mystery is now geometry.' },
      { label: 'Evaluate on hydrogen, n = 1', formula: 'v_1 = \\alpha c = 2.1876913 \\times 10^{6}\\ \\text{m/s}, \\quad p_1 = m_e v_1 = 1.992852 \\times 10^{-24}\\ \\text{kg·m/s}', explanation: 'The Bohr ground-state speed is αc (α the fine-structure constant), so the ground-state momentum is me·v₁ = 1.992852e-24 kg·m/s. Every ingredient here is engine-checked.' },
      { label: 'The wavelength that fits the lap', formula: '\\lambda_1 = \\frac{h}{p_1} = 3.324918\\ \\text{Å}', explanation: 'And the orbit circumference 2πa₀ = 3.324918 Å — the same number to one part in a hundred million. Exactly one wavelength fits the first lap. Two tidy routes, one wave.' },
    ], result: 'nλ = 2πr → mvr = nh/2π: Bohr orbits are standing waves. Hydrogen n = 1: v₁ = 2.1876913 × 10⁶ m/s, p₁ = 1.992852 × 10⁻²⁴ kg·m/s, λ₁ = 3.324918 Å = 2πa₀ — one wave per lap, identity to 1e-8.' },
    { kind: 'para', text: "Cross-check the arithmetic from the energy side and watch the two routes kiss. The n = 1 kinetic energy works out at 13.605693 eV — the Rydberg energy itself, the very number chapter 2's hydrogen spectrum is built on. Feed 13.6057 eV into the wavelength law and it returns 3.324919 Å. The momentum route said 3.324918 Å. Agreement to the last quoted digit, from two independent doors. When two doors open onto the same room, the room is real." },
    { kind: 'figure', caption: 'The wave count, drawn: on the n = 1 orbit of radius a₀ exactly one wrapped wavelength fits the lap — λ₁ = 3.324918 Å = 2πa₀. On the n = 2 orbit, radius r₂ = 4a₀, two longer waves fit, each λ₂ = 2λ₁ = 6.649836 Å. The wave is wound round each circle as a standing pattern that joins itself smoothly.', svg: m5AFigBohr() },
    { kind: 'para', text: "Figure 4 shows the next lap too, because the pattern is the point. Climb to n = 2: the radius grows to r₂ = 4a₀ = 2.116709e-10 m, the circumference grows four-fold, and TWO wavelengths fit — each one twice as long as the ground-state wave, λ₂ = 2λ₁ = 6.649836 Å. Climb to n = 3: radius 9a₀ = 4.762595e-10 m, three waves of 9.974754 Å. The ladder of Bohr's circles is a ladder of standing waves, and each rung now has a reason to exist." },

    { kind: 'heading', text: 'The Wave Package: Two Speeds and a Clock' },
    { kind: 'para', text: "One loose thread needs tying. A single perfect sine wave fills all space, forever and everywhere. That cannot be a particle — a particle is SOMEWHERE. To carry a particle, matter waves must travel as a wave packet: a short bundle of waves, many wavelengths bundled together so the wave lives where the particle lives. And a bundle has not one speed but two, and they disagree — gloriously." },
    { kind: 'para', text: "Can you guess why one pure wave cannot do the job? Because a pure wave never starts and never stops — it has no front edge to bump into anything. A packet has an edge. The edge is what lands on your detector, and the edge travels at its own speed, which is not the speed of the wiggles inside. Two speeds, one bundle. Time to meet them both." },
    { kind: 'equation', latex: 'u = \\frac{c^2}{v}, \\qquad v_{\\text{group}} = \\frac{dE}{dp} = v', note: 'the two speeds of a matter-wave packet: the phase velocity u (the crests inside the bundle) runs at c²/v, while the group velocity (the bundle itself, and the particle) runs at plain v. For any moving particle, u·v = c².' },
    { kind: 'para', text: "Put hydrogen's ground-state numbers into the dial. The phase velocity is u = c²/v₁ = 4.108236e10 m/s. Divide by light speed and you get 137.03599 — exactly 1/α, the fine-structure constant upside down. Divide by the electron's own speed and you get 18778.86. The crests of the matter wave outrun light by a factor of one hundred and thirty-seven. Faster than light! And yet nothing is broken, and the reason is worth memorising: no information rides the crests. A crest is a feature of a pattern, like the stadium wave's ripple — the ripple laps the stadium faster than any runner, but it carries no runner inside it." },
    { kind: 'para', text: "What carries the electron — its energy, its arrival news, its everything — is the packet. The packet's speed is the group velocity, and the honest calculus gives v_group = dE/dp = p/m = v, exactly the particle speed. Crests sweep through the packet like wind through wheat; the packet itself ambles along at the electron's own pace. Nature enforces the speed limit on the packet, and the packet is the only thing that answers when you knock." },
    { kind: 'para', text: "The bundle hides one more clock. The wave inside the packet ticks with a frequency set by the electron's rest energy: f = me·c²/h = 1.235589e20 Hz. Say it slowly: a hundred and twenty-three million billion billion ticks per second, riding along inside every electron you own. You will not measure it — no instrument survives that tempo — but it is the heartbeat the whole wave picture beats against." },
    { kind: 'callout', tone: 'insight', title: 'Two speeds, one honest story', text: "Keep the two speeds in separate pockets. Phase velocity u = c²/v: superluminal (137.03599 times light for the n = 1 electron), and empty — a pattern speed with no cargo. Group velocity: v itself, the speed of the packet, the energy and the news. Every superluminal scare story about matter waves dissolves the moment you ask which speed was measured — it is always the group. De Broglie's packet picture bought quantum mechanics its wave mechanics a few years later, and this lesson's two speeds are its founding ledger." },

    { kind: 'heading', text: 'Same Energy, Different Wave: The Photon Contrast' },
    { kind: 'para', text: "One last comparison, and it is the comparison examiners reach for. Give a photon and an electron the SAME energy — 2 eV each. The photon, chapter 4's alumnus, rides 619.920992 nm. The electron rides 8.672141 Å. Same energy budget, wildly different ripples: the ratio is 714.8419. The electron's wave is seven hundred times shorter, because at equal energy the featherweight electron carries hundreds of times more momentum — and λ = h/p always collects on momentum." },
    { kind: 'para', text: "Now weigh the punches, because 5.4 will need the weights. A photon of 500 nm carries momentum 1.3252140e-27 kg·m/s. An X-ray photon of 10 pm carries 6.6260701e-23 kg·m/s — fifty thousand times more punch in the same little package. A 1 eV electron carries 5.402748e-25 kg·m/s. Divide and get the kick ratios: visible light delivers only 0.0024533 of the electron's momentum — a 0.2453 percent nudge, a feather's touch. The 10 pm X-ray delivers 122.656 times the electron's momentum — a hammer blow. Soft light pats; short waves kick." },
    { kind: 'para', text: "Why does this ledger matter already? Because to SEE where an electron is, you must bounce something off it, and whatever you bounce carries the kick you just priced. Gentle light cannot resolve an electron-sized target. Resolving light kicks too hard. That trade — see sharply versus nudge gently — is the cliff-edge lesson 5.4 prices, and the whole of 5.3's uncertainty principle lives on the same cliff. For now, pin the numbers: the kick ledger is short, and every ratio on it is engine-checked." },
    { kind: 'formula', name: 'The de Broglie relation', latex: '\\lambda = \\frac{h}{p}', note: 'every mover carries a wave; h = 6.62607015 × 10⁻³⁴ J·s. The flip of chapter 4 photon line p = h/λ — same constant, read backwards.' },
    { kind: 'formula', name: 'The electron wavelength law', latex: '\\lambda(\\text{Å}) = \\frac{12.264260}{\\sqrt{V}} \\quad (\\text{textbook prints } 12.27)', note: 'V in volts, non-relativistic. Scan: 10 V → 3.878299; 54 V → 1.668954; 100 V → 1.226426; 500 V → 0.548473; λ = 1.000 Å at V = 150.412 V.' },
    { kind: 'formula', name: 'The mass-ladder law', latex: '\\lambda \\propto \\frac{1}{\\sqrt{m}} \\quad (\\text{fixed KE})', note: 'same push, heavier thing, shorter wave: √(mp/me) = 42.850352 → proton at 100 V = 2.862114 pm, alpha at 1 V = 0.143598 Å. Thermal 300 K (kT = 0.025852 eV): neutron 1.778856 Å, electron 76.2765 Å, He 0.892977 Å.' },
    { kind: 'formula', name: 'The Bohr wave count', latex: 'n\\lambda = 2\\pi r \\;\\Rightarrow\\; mvr = \\frac{nh}{2\\pi}', note: 'hydrogen n = 1: λ₁ = 3.324918 Å = 2πa₀ exactly; n = 2: r₂ = 4a₀ = 2.116709e-10 m with λ₂ = 2λ₁ = 6.649836 Å; n = 3: r₃ = 9a₀ = 4.762595e-10 m, λ₃ = 3λ₁ = 9.974754 Å.' },
    { kind: 'formula', name: 'The two speeds of a packet', latex: 'u = \\frac{c^2}{v} = 137.03599\\, c, \\qquad v_{\\text{group}} = v', note: 'n = 1 ledger: u = 4.108236e10 m/s, u/v = 18778.86; only the group carries information or energy. Internal clock f = me·c²/h = 1.235589e20 Hz.' },
    { kind: 'terms', items: [
      { term: 'Matter wave', def: 'The wave of rhythm travelling with any moving particle, of wavelength λ = h/p. Nothing material sloshes in it; its stretch sets what the particle can do to itself. Priced for electrons by λ(Å) = 12.264260/√V.' },
      { term: 'De Broglie relation', def: 'The one-division law λ = h/p (h Planck constant), the flip of the photon momentum law p = h/λ. Defended in the 1924 thesis; Nobel 1929.' },
      { term: 'Wave packet', def: 'A short bundle of waves that lives where the particle lives. One pure sine wave fills all space; a packet is the particle-shaped compromise, built from many wavelengths.' },
      { term: 'Phase velocity', def: 'The speed of the crests inside a wave pattern, u = c²/v. Superluminal for matter (u/c = 137.03599 on the n = 1 orbit) and empty — it carries no information.' },
      { term: 'Group velocity', def: "The speed of a wave packet's envelope, v_group = dE/dp = v — exactly the particle speed. The only matter-wave speed that carries energy or news." },
      { term: 'Standing wave', def: 'A wave pinned in a fixed pattern because it joins itself smoothly around a loop or between walls. Bohr stationary states are standing waves: n whole wavelengths around one lap.' },
      { term: 'Thermal de Broglie wavelength', def: 'The wavelength a particle carries at the jiggle energy kT — 0.025852 eV at 300 K. Neutron: 1.778856 Å (lattice-sized, hence neutron diffraction); electron: 76.2765 Å; He atom: 0.892977 Å.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson pays', text: 'JEE Main prices the Dual Nature unit exactly as this lesson runs it: one-liners on λ = h/p; 12.27/√V scans (54 V → 1.67 Å class answers); λ ∝ 1/√m ladder moves with √(mp/me) = 42.850352; the wave count nλ = 2πr turning into mvr = nh/2π; and thermal wavelengths near kT = 0.025852 eV. NEET asks the same register more gently — the dust ledger (6.62607015e-25 m) and why crystals, not cricket balls, show the wave. Every numerical below is exam-style unless stated; none is from an official paper.' },
    { kind: 'para', text: "The wave is priced, every rung of it: electrons at ten stations, protons and alphas, room-temperature jiggles, the orbits of hydrogen, the two speeds, the kick ledger. What remains is to catch the wave in the open — to watch an electron diffract where a ray of light was expected. That is lesson 5.2's experiment, and its prediction is one number you already own: 1.668954 Å at 54 volts." },

    { kind: 'quiz', title: 'Self-check — the wavelength register', items: [
      {
        q: 'An electron is accelerated through 400 volts instead of 100 volts. What happens to its de Broglie wavelength?',
        options: [
          'it doubles — wavelength grows with voltage',
          'it is quartered — wavelength goes as 1/V',
          'it is halved — wavelength goes as 1/√V (1.226426 Å → 0.613213 Å)',
          'it is unchanged — voltage cannot touch a wavelength',
          'it doubles at first and halves again inside the register',
        ],
        answer: 2,
        explain: 'The law is λ = 12.264260/√V, so four times the push shortens the wave by √4 = 2: 1.226426/2 = 0.613213 Å. Option 0 inverts the law (voltage up, wavelength DOWN — the p sits underneath); option 1 squares the root, the classic 1/V trap; option 3 forgets the lesson entirely; option 4 is noise. The 1/√V shape runs the whole register — it is also why 500 V lands at 0.548473 Å.',
      },
      {
        q: 'A 2 eV photon and a 2 eV electron meet at the same energy. Which statement is exactly right?',
        options: [
          'same energy, same wavelength — energy alone fixes the wave',
          'the photon carries the far shorter wave: 619.920992 nm against 8.672141 Å',
          'they nearly agree — both sit near 620 nm',
          'the electron carries the longer wave because it is heavier',
          'the electron carries the far shorter wave: 8.672141 Å against 619.920992 nm, a 714.8419 gap',
        ],
        answer: 4,
        explain: 'At equal energy the featherweight electron carries hundreds of times more momentum than the photon, and λ = h/p collects on momentum: the electron squeezes to 8.672141 Å while the photon strolls at 619.920992 nm — a ratio of 714.8419. Options 0 and 2 deny the momentum gap; option 1 inverts it; option 3 gets the direction backwards (heavier at fixed energy here means MORE momentum, hence a SHORTER wave).',
      },
      {
        q: 'Why does no experiment ever see the matter wave of a dust mote drifting at 1 m/s?',
        options: [
          'because dust is too hot — heat destroys matter waves',
          'because its wavelength is absurdly small — 6.62607015 × 10⁻²⁵ m — and nothing in the universe can resolve it',
          'because the law λ = h/p stops working above the atomic scale',
          'because dust is neutral, and matter waves need charge',
          'because dust moves too slowly to sustain any wave',
        ],
        answer: 1,
        explain: 'The law is universal; the wavelength is not. h is tiny and the mote momentum is huge by quantum standards, so λ = 6.62607015 × 10⁻²⁵ m — no grating, gap or crystal comes anywhere near. Option 2 breaks the universality that is the whole lesson; option 3 invents a charge rule (neutrons diffract at 1.778856 Å carrying no charge at all); options 0 and 4 confuse changing the VALUE of the wavelength with erasing the wave — heat and speed just re-price λ = h/p.',
      },
      {
        q: "On de Broglie's reading of Bohr's first orbit, how many wavelengths fit around one lap of the hydrogen n = 1 orbit?",
        options: [
          'none — the wave rides outside the orbit',
          'two — one going out, one coming back',
          'as many as fit — 1836.15267 of them',
          'exactly one — λ₁ = 3.324918 Å and the circumference 2πa₀ = 3.324918 Å',
          'three — the ground state carries a trefoil wave',
        ],
        answer: 3,
        explain: 'The standing-wave condition nλ = 2πr with n = 1: the momentum route gives λ₁ = h/p₁ = 3.324918 Å and the geometry route gives 2πa₀ = 3.324918 Å — the same number to 1e-8, one wave per lap. Option 1 counts the n = 2 orbit (which needs r₂ = 4a₀ and λ₂ = 6.649836 Å); option 2 confuses the mass ratio 1836.15267 with a wave count; option 4 invents a trefoil — three waves belong to the n = 3 orbit on 9a₀, not to the ground state.',
      },
      {
        q: 'The phase velocity of the n = 1 hydrogen matter wave is u = c²/v = 4.108236e10 m/s, about 137.03599 times light speed. What is the honest reading?',
        options: [
          'relativity is broken — matter waves are superluminal messengers',
          'the electron itself moves at 4.108236e10 m/s inside the atom',
          'the reading is wrong — u and v should agree, not differ by 18778.86',
          'no speed limit is touched — the crests carry no information; the packet and the particle travel at the group velocity v',
          'both speeds are separately measurable on the same electron at once',
        ],
        answer: 3,
        explain: 'A phase velocity is the speed of crests inside a pattern, not of anything that carries energy or news — the stadium-wave ripple laps the runners while carrying none of them. The packet (the group) moves at v_group = dE/dp = v, and the electron moves with it. Option 1 promotes the crest to a particle speed; option 0 hands the crest a mailbag it cannot carry; option 2 misreads u = c²/v; option 4 confuses a pattern speed with a second motion — only the group is catchable.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the wavelength register', sets: [
      { level: 'L1', questions: [
        {
          q: "State what λ = h/p says in plain words, and show how it is the same line as chapter 4's photon law p = h/λ read backwards.",
          solution: [
            'Sol. Split the claim from the symmetry.',
            'Take the claim: every moving particle — electron, proton, dust, car — carries a wave that travels with it, and the wave length is the Planck constant h divided by the particle momentum p. One division, nothing more.',
            "Now, the names: the wave is called a matter wave and the law is called the de Broglie relation, defended in the 1924 thesis and crowned with the 1929 Nobel.",
            'Now, the symmetry: chapter 4 read p = h/λ — wavelength in, momentum out. De Broglie reads λ = h/p — momentum in, wavelength out.',
            'Check the flip: same constant h, same two symbols, one division read backwards — the wave gives the punch, the punch gives the wave.',
            'Hence every mover carries a wave of λ = h/p, and the photon law read backwards is the whole new chapter.',
          ],
          answer: "every mover carries a matter wave of λ = h/p; it is chapter 4's p = h/λ read backwards — same h, one division each way",
        },
        {
          q: 'A dust mote of mass 10⁻⁹ kg drifts at 1 m/s. Compute its de Broglie wavelength, and explain in two sentences why no experiment ever sees it.',
          solution: [
            'Sol. Split the computation from the hiding argument.',
            'Take the momentum: p = mv = 10⁻⁹ × 1 = 10⁻⁹ kg·m/s.',
            'Now, the division: λ = h/p = 6.62607015 × 10⁻³⁴/10⁻⁹ = 6.62607015 × 10⁻²⁵ m.',
            'Now, the hiding argument: diffraction only shows a wave when an obstacle about one wavelength wide stands in its path.',
            'Check the scale: no gap, grating or crystal in the universe approaches 10⁻²⁵ m — the wave is universal but unresolvable.',
            'Hence λ = 6.62607015 × 10⁻²⁵ m: the wave exists everywhere and is visible nowhere.',
          ],
          answer: 'λ = 6.62607015 × 10⁻²⁵ m — the law is universal, but no obstacle in the universe is anywhere near one wavelength wide',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'An electron gun accelerates electrons through 100 V. Compute the de Broglie wavelength, quoting the engine value.',
          solution: [
            'Sol. Split the law from the read.',
            'Take the law: λ(Å) = 12.264260/√V for an electron with KE = eV (non-relativistic).',
            'Now, the read: λ = 12.264260/√100 = 12.264260/10 = 1.226426 Å.',
            'Now, the honesty stop: at 100 V the electron runs 5.930965 × 10⁶ m/s, about two percent of light speed, so the non-relativistic law holds (margin 1.957 × 10⁻⁴ against me·c²).',
            'Check the placement on the curve: 100 V sits between 50 V (1.734428 Å) and 500 V (0.548473 Å), and 1.226426 Å sits between those reads ✓.',
            'Hence the 100 V electron carries λ = 1.226426 Å — the classroom workhorse read.',
          ],
          answer: 'λ = 12.264260/√100 = 1.226426 Å',
          figures: [{ svg: m5ASolCurve(), caption: 'The read placed on the decay curve: the 100 volt point ringed at 1.226426 Å, between the 50 V and 500 V dots.' }],
        },
        {
          q: 'An electron in a wire carries kinetic energy 2 eV. Compute its de Broglie wavelength, and say in one clause why the energy route matches the voltage route.',
          solution: [
            'Sol. Split the energy read from the match.',
            'Take the route: KE = 2 eV = 2 × 1.602176634 × 10⁻¹⁹ J, so λ = h/√(2·me·KE).',
            'Now, the division: λ = 6.62607015 × 10⁻³⁴/√(2 × 9.1093837015 × 10⁻³¹ × 3.204353268 × 10⁻¹⁹) = 8.672141 Å.',
            'Now, the match: 2 eV IS a 2-volt push (one volt buys one electron-volt), so the voltage law gives 12.264260/√2 = 8.672141 Å ✓.',
            'Hence the 2 eV electron rides λ = 8.672141 Å — both doors open onto the same wave.',
          ],
          answer: 'λ = 8.672141 Å (the energy route and 12.264260/√2 agree — one volt is one electron-volt)',
        },
        {
          q: 'Find the accelerating voltage that hands an electron a wavelength of exactly 1.000 Å, and say why that voltage class is the door into lesson 5.2.',
          solution: [
            'Sol. Split the inversion from the door.',
            'Take the law inverted: λ = 12.264260/√V gives V = (12.264260/λ)².',
            'Now, the substitution: V = 12.264260² = 150.412 volts for λ = 1.000 Å.',
            'Now, the check: the table reads 150 V → 1.001373 Å, a whisker above 1 Å — consistent ✓.',
            'Check the door: crystal lattice spacings sit near 1 Å, so a 150.412 V electron is the right size to diffract off a crystal.',
            'Hence V = 150.412 V buys a 1 Å electron — the voltage class where crystals begin to talk.',
          ],
          answer: 'V = 12.264260² = 150.412 V for λ = 1.000 Å — the lattice-sized electron that lesson 5.2 will diffract',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (JEE Main register): A proton is accelerated through the same 100 V as an electron. Using √(mp/me) = 42.850352, compute the proton wavelength in picometres and state the mass-ladder law it rides.',
          solution: [
            'Sol. Split the ladder law from the division.',
            'Take the law: at fixed kinetic energy λ ∝ 1/√m — same push, heavier thing, shorter wave, by the square root.',
            'Now, the electron read: λ_e(100 V) = 1.226426 Å = 122.6426 pm.',
            'Now, the ladder division: λ_p = 122.6426/42.850352 = 2.862114 pm.',
            'Check the root discipline: mp/me = 1836.15267, but only the square root enters — 42.850352, not 1836.',
            'Hence the 100 V proton carries λ = 2.862114 pm, 42.850352 times shorter than the electron at the same push.',
          ],
          answer: 'λ_p = 122.6426 pm/42.850352 = 2.862114 pm (law: λ ∝ 1/√m at fixed KE)',
          figures: [{ svg: m5ASolLadder(), caption: 'The ladder read: the electron bar of 122.6426 pm against the proton sliver of 2.862114 pm at the same 100 V push, ratio 42.850352.' }],
        },
        {
          q: 'exam-style (NEET register): A neutron leaves a reactor moderator at room temperature, 300 K, carrying the thermal jiggle energy kT = 0.025852 eV. Compute its de Broglie wavelength, and say in one clause why neutron diffraction works.',
          solution: [
            'Sol. Split the thermal energy from the wavelength.',
            'Take the energy: kT = 1.380649 × 10⁻²³ × 300 = 4.141947 × 10⁻²¹ J = 0.025852 eV.',
            'Now, the law: λ = h/√(2·mn·kT) with mn = 1.67492749804 × 10⁻²⁷ kg.',
            'Now, the division: λ = 6.62607015 × 10⁻³⁴/√(2 × 1.67492749804 × 10⁻²⁷ × 4.141947 × 10⁻²¹) = 1.778856 Å.',
            'Check the size: crystal plane spacings sit near 1 Å, and 1.778856 Å is exactly that class of length.',
            'Hence the room-temperature neutron rides λ = 1.778856 Å — lattice-sized, which is why crystals diffract it.',
          ],
          answer: 'λ = 1.778856 Å at kT = 0.025852 eV (300 K) — lattice-sized, so neutron diffraction sees crystals',
        },
        {
          q: 'Give a photon and an electron the same 2 eV of energy. Compute both wavelengths and the ratio between them, and state which one wins the short wave.',
          solution: [
            'Sol. Split the two reads from the ratio.',
            'Take the photon: λ = hc/E = 1239.841984/2 = 619.920992 nm.',
            'Now, the electron: λ = h/√(2·me·KE) at 2 eV gives 8.672141 Å.',
            'Now, the common unit: 619.920992 nm = 6199.20992 Å.',
            'Now, the ratio: 6199.20992/8.672141 = 714.8419.',
            'Check the why: at equal energy the featherweight electron carries hundreds of times more momentum, and λ = h/p collects on momentum.',
            'Hence the electron wins the short wave: 8.672141 Å against 619.920992 nm, a 714.8419 gap.',
          ],
          answer: 'photon 619.920992 nm vs electron 8.672141 Å — ratio 714.8419, the electron far shorter',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: "Compute the de Broglie wavelength of the electron in hydrogen's n = 1 orbit (v₁ = 2.1876913 × 10⁶ m/s) and compare it with the orbit circumference.",
          solution: [
            'Sol. Split the momentum route from the comparison.',
            'Take the momentum: p₁ = me·v₁ = 9.1093837015 × 10⁻³¹ × 2.1876913 × 10⁶ = 1.992852 × 10⁻²⁴ kg·m/s.',
            'Now, the wavelength: λ₁ = h/p₁ = 6.62607015 × 10⁻³⁴/1.992852 × 10⁻²⁴ = 3.324918 Å.',
            'Now, the geometry: the orbit circumference is 2πa₀ = 2π × 5.29177210903 × 10⁻¹¹ m = 3.324918 Å.',
            'Check the match: 3.324918 against 3.324918 — identity to 1e-8, exactly one wavelength per lap ✓.',
            'Hence λ₁ = 3.324918 Å = 2πa₀: the ground state is a one-wave standing pattern.',
          ],
          answer: 'λ₁ = h/p₁ = 3.324918 Å, and 2πa₀ = 3.324918 Å — one full wavelength wraps the n = 1 lap (identity to 1e-8)',
          figures: [{ svg: m5ASolBohr(), caption: 'The solution picture: one wrapped wavelength round the n = 1 lap, λ₁ = h/p₁ = 3.324918 Å = 2πa₀.' }],
        },
        {
          q: 'Use the identity λ₁ = 2πa₀ to show that the ground-state electron wave joins itself smoothly, and state what becomes of a wave with one and a half wavelengths on the lap.',
          solution: [
            'Sol. Split the identity from the seam argument.',
            'Take the two routes: the momentum route gives λ₁ = 3.324918 Å; the geometry route gives 2πa₀ = 3.324918 Å.',
            'Now, the ratio: λ₁/2πa₀ = 1.0000000 — one whole wavelength on the lap, no seam.',
            'Now, the counter-case: one and a half wavelengths would meet the seam out of step — crest against trough.',
            'Check the consequence: the mismatched wave interferes with itself and cancels, so such an orbit cannot exist.',
            'Hence the identity proves the ground state is a standing wave, and half-integer laps cancel themselves.',
          ],
          answer: 'λ₁/2πa₀ = 1 to 1e-8 — the wave joins itself smoothly; 1.5 wavelengths would cancel at the seam and that orbit cannot exist',
        },
        {
          q: 'For the n = 3 Bohr orbit, compute the radius, the wavelength of the wave that fits, and the wave count on the lap.',
          solution: [
            'Sol. Split the radius from the wave count.',
            'Take the radius rule: r_n = n²a₀, so r₃ = 9a₀ = 9 × 5.29177210903 × 10⁻¹¹ = 4.762595 × 10⁻¹⁰ m.',
            'Now, the wave: the outer lap runs slower (v₃ = v₁/3), so the momentum is p₃ = p₁/3 and λ₃ = 3λ₁ = 3 × 3.324918 = 9.974754 Å.',
            'Now, the count: the circumference is 2πr₃ = 18πa₀, and the wave is 6πa₀, so 18πa₀/6πa₀ = 3 wavelengths fit ✓.',
            'Check the ladder: n = 1 carried one wave, n = 2 carried two (λ₂ = 2λ₁ = 6.649836 Å on r₂ = 4a₀) — the pattern holds.',
            'Hence r₃ = 4.762595 × 10⁻¹⁰ m with three waves of 9.974754 Å on the lap.',
          ],
          answer: 'r₃ = 9a₀ = 4.762595 × 10⁻¹⁰ m; λ₃ = 3λ₁ = 9.974754 Å; exactly 3 wavelengths fit the lap',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main register): For the hydrogen n = 1 orbit, compute the phase velocity of the matter wave, the ratios u/c and u/v, and state in one sentence why relativity survives.',
          solution: [
            'Sol. Split the phase ledger from the survival clause.',
            'Take the speed: v₁ = 2.1876913 × 10⁶ m/s, and the phase law u = c²/v.',
            'Now, the phase velocity: u = (2.99792458 × 10⁸)²/(2.1876913 × 10⁶) = 4.108236 × 10¹⁰ m/s.',
            'Now, the ratios: u/c = 137.03599 — exactly 1/α, the fine-structure constant inverted — and u/v = 18778.86.',
            'Check the scare: 137.03599 times light speed, yet the crests are a pattern speed carrying no information and no energy.',
            'Now, the survival clause: the packet travels at the group velocity v_group = dE/dp = v, and relativity limits the packet, not the pattern.',
            'Hence u = 4.108236 × 10¹⁰ m/s with u/c = 137.03599 and u/v = 18778.86 — superluminal pattern, sub-light packet, no violation.',
          ],
          answer: 'u = c²/v₁ = 4.108236 × 10¹⁰ m/s; u/c = 137.03599 = 1/α; u/v = 18778.86 — no violation: information rides the group velocity v',
        },
        {
          q: 'exam-style (JEE Main register): Compute the photon momentum at 500 nm and at 10 pm, and express each as a ratio of the momentum of a 1 eV electron. Which light nudges the electron gently, and which kicks hard?',
          solution: [
            'Sol. Split the two photon punches from the electron baseline.',
            'Take the baseline: p_e = √(2·me·KE) at 1 eV = 5.402748 × 10⁻²⁵ kg·m/s.',
            'Now, the soft photon: p(500 nm) = 6.62607015 × 10⁻³⁴/(5 × 10⁻⁷) = 1.3252140 × 10⁻²⁷ kg·m/s.',
            'Now, the hard photon: p(10 pm) = 6.62607015 × 10⁻³⁴/(1 × 10⁻¹¹) = 6.6260701 × 10⁻²³ kg·m/s.',
            'Now, the ratios: 1.3252140 × 10⁻²⁷/5.402748 × 10⁻²⁵ = 0.0024533 (a 0.2453 percent nudge), while 6.6260701 × 10⁻²³/5.402748 × 10⁻²⁵ = 122.656.',
            'Check the reading: visible light pats with a quarter of a percent of the electron momentum; the X-ray hits 122.656 times harder than the electron pushes back.',
            'Hence 500 nm nudges (ratio 0.0024533) and 10 pm kicks (ratio 122.656) — the trade lesson 5.4 will price.',
          ],
          answer: 'p(500 nm) = 1.3252140 × 10⁻²⁷ kg·m/s (0.0024533 of the electron) versus p(10 pm) = 6.6260701 × 10⁻²³ kg·m/s (122.656 of it) — gentle nudge versus hammer kick',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive λ = h/√(2mK) from KE = p²/2m, then show how it becomes λ(Å) = 12.27/√V for an electron pushed through V volts, and quote the engine constant.',
          solution: [
            'Sol. Split the energy chain from the voltage form.',
            'Take the energy link: KE = p²/2m rearranges to p = √(2mK) — pure schoolbook algebra.',
            'Now, the de Broglie step: λ = h/p = h/√(2mK) — wavelength from energy in one substitution.',
            'Now, the electron case: K = eV, so λ = h/√(2·me·eV); substitute the SI constants h, me, e and convert to Å, and the whole expression collapses to λ(Å) = 12.264260/√V.',
            'Check the textbook form: 12.27/√V is the same constant rounded up by under 0.05 percent — quote 12.27 when the exam does, 12.264260 when the register is quoted.',
            'Hence λ = h/√(2mK) in general, and for electrons λ(Å) = 12.27/√V (engine: 12.264260/√V).',
          ],
          answer: 'λ = h/√(2mK) from p = √(2mK); for electrons K = eV collapses it to λ(Å) = 12.27/√V, engine constant 12.264260',
        },
        {
          q: 'Explain, with the two-speed ledger, why the phase velocity u = c²/v breaks no speed limit. Include the group-velocity derivation v_group = dE/dp.',
          solution: [
            'Sol. Split the two speeds from the derivation.',
            'Take the ledger: the packet owns two speeds — crest speed u = c²/v (superluminal: 4.108236 × 10¹⁰ m/s, u/c = 137.03599 on the n = 1 orbit) and packet speed v_group.',
            'Now, the derivation: a non-relativistic particle carries E = p²/2m, so the packet speed is dE/dp = p/m — which is exactly v, the particle speed.',
            'Now, the honesty: u is the speed of crests inside a pattern, like the stadium ripple — it carries no energy, no news, no particle.',
            'Check the claim: everything measurable — arrival times, energy, detection — rides the packet, and the packet obeys v ≤ c.',
            'Hence no limit is broken: the pattern may outrun light, but the group velocity dE/dp = v is the only speed that answers a knock.',
          ],
          answer: 'u = c²/v carries nothing (u/c = 137.03599, a pure pattern speed); the packet moves at v_group = dE/dp = p/m = v ≤ c — no violation',
        },
      ] },
    ] },
  ],
}
