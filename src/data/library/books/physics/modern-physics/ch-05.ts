import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 5 "Matter Waves and Uncertainty"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 65, 2027-01-02 - the ALL-SUBJECTS
 * rotation slot 9's physics visit under the v9.11 whole-book cadence; the
 * lane's own book advances from ch.4, RUN 52). Seats A (5.1) and C (5.3)
 * landed whole; seats B (5.2) and D (5.4) died empty twice and the
 * orchestrator completed them on their staged engines (v-mod5B 68/0,
 * v-mod5D 40/0 GREEN) per the run-56..64 empty-twice ladder. Every number
 * pinned by pin_check_mod5.py (131/131 GREEN pre-prose): the CODATA-2018
 * register (hbar = 1.0545718176e-34 J.s, hbar/2 = h/4pi = 5.2728591e-35,
 * hc = 1239.841984 eV.nm, m_e c^2 = 510998.950 eV, a0 = 5.29177210903e-11 m,
 * Ry = 13.605693 eV); the de Broglie register (lambda(1 V) = 12.264260
 * Angstrom - the textbook 12.27 rounding named; 10 V 3.878299, 54 V
 * 1.668954, 100 V 1.226426, 150 V 1.001373, 1000 V 0.387830; lambda = 1 A
 * at 150.412 V; proton 0.286211 A at 1 V via sqrt(mp/me) = 42.850352;
 * thermal 300 K: neutron 1.778856, electron 76.2765, He 0.892977
 * Angstrom; dust 6.62607015e-25 m; the Bohr wave count lambda_1 =
 * 3.324918 A = 2 pi a0 identity 1e-8; u = c^2/v = 4.108236e10 m/s,
 * u/c = 137.03599 = 1/alpha; kick ratios 0.2453 percent at 500 nm and
 * 122.656x at 10 pm); the Davisson-Germer register (predicted 1.668954 vs
 * Bragg 2 x 0.91 x sin 65 = 1.649480 Angstrom, honest 1.16 percent; the
 * 44 V empty curve; onset 45.408 V; no second order sin = 1.833887 > 1;
 * the 47.050 vs 50 model-geometry gap NAMED; EM relativistic 3.70144 pm
 * at 100 kV via pc = 334.957 keV; Nobel 1937; Stern He-LiF 1930); the
 * uncertainty register (electron in an atom 0.952496 eV; nucleon in a
 * nucleus 51.875 keV; electron in a nucleus 95.250 MeV - the
 * impossibility; the hydrogen estimate 13.605693 eV = Ry EXACTLY, rel dev
 * 9.0436e-9; linewidth df = 7.957747e6 Hz at tau = 1e-8 s; slit
 * a.delta-p_x = h exactly); the thought-experiment register (the
 * gamma-ray microscope product h/2 = 3.3130351e-34 J.s EXACTLY at every
 * (lambda, alpha): 10 pm/60 deg -> d = 5.773503e-12 m, delta-p_x =
 * 5.738336e-23; the trade invariance at 1 pm; the alpha dial 30/90 deg;
 * Jönsson 1961, Tonomura 1989, Solvay 1927, Heisenberg age 25).
 * Lessons: 5.1 'de Broglie's Matter Waves' (mod-de-broglie-matter-waves,
 * 7,743w, key [2,4,1,3,3]); 5.2 'Davisson-Germer: The Electron Diffracts'
 * (mod-davisson-germer, 6,313w, key [2,1,2,4,0]); 5.3 'The Uncertainty
 * Pair' (mod-uncertainty-pair, 8,516w, key [4,4,0,2,3]); 5.4 'Thought
 * Experiments Priced' (mod-thought-experiments, 6,407w, key [1,3,2,0,0]).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the OpenStax UP3 matter-waves ground is absorbed,
 * not copied (provenance: codata-2018, de-broglie-1926-nobel,
 * davisson-germer-1927, heisenberg-1927, openstax-up3-matter-waves,
 * jee-main-2026-syllabus, neet-2026-syllabus, mod-ch05-ground).
 */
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
  p.push(m5Atxt(736, 386, 'accelerating voltage V (volts, log scale)', 11.5, m5Apal.ink, 'end', '700'))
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

/* ==================================================================
/**
 * SEAT B — lesson 5.2 "Davisson-Germer: The Electron Diffracts" (id
 * mod-davisson-germer, export lessonMod5B). EXAM-GAP LANE RUN 65
 * whole-chapter swarm, modern-physics ch.5 'Matter Waves and Uncertainty',
 * part file for the orchestrator to assemble into ch-05.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch05-wip/
 * pin_check_mod5.py (131/131 GREEN pre-prose) and recomputed by the seat
 * engine v-mod5B.ts (68/68 GREEN) — the engine wins over prose. The SEAT B
 * register: the de Broglie prediction lambda(54 V) = 12.264260/sqrt(54) =
 * 1.668954 A; the Bragg read 2 x 0.91 x sin(65 deg) = 1.649480 A with the
 * honest 1.16% gap; the detector-angle identity 180 - 2x65 = 50 deg; the
 * voltage scan 44 V -> 1.848907 A (NO first order, lambda > 2d = 1.82 A),
 * onset V = 45.408 V, 48 V -> 1.770193 A, 59 V -> 1.596671 A, 64 V ->
 * 1.533032 A; no second order at 54 V (sin phi2 = 1.833887 > 1); the model
 * -geometry honesty phi(54 V) = 66.475 deg -> detector 47.050 deg vs the
 * observed 50 deg (the inner-potential refraction correction, named); the
 * family register (G.P. Thomson's foil rings 1927, the shared 1937 Nobel,
 * Stern's He-on-LiF 1930, neutron diffraction at lambda = 1.778856 A); the
 * electron microscope (lambda 100 kV non-rel = 3.878299 pm, relativistic pc
 * = 334.957 keV -> lambda = 3.70144 pm, optical limit about 250 nm vs EM
 * about 0.1 nm, about 2500x better). History: the 1925 liquid-air accident,
 * the 1927 Physical Review paper, the 1937 Stockholm ceremony.
 *
 * Quiz key [2,1,2,4,0] (probed FREE against the live shipped library;
 * pairwise Hamming >= 3 book-wide). Prerequisites: mod-de-broglie-matter-waves
 * (assembles this run), mod-photons-have-momentum. Sources: codata-2018,
 * davisson-germer-1927, openstax-up3-matter-waves, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN engine-checked arithmetic on OUR OWN values; the
 * OpenStax ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the physics-shelf vivid table)        */
/* ------------------------------------------------------------------ */
const m5Bpal = {
  ink: '#1c1917',
  mid: '#65a30d',
  green: '#16a34a',
  greenInk: '#166534',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const m5Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/** halo text helper: every label carries the white halo so strokes never
 * bleed through (paint-order stroke fills the outline first) */
function m5Btxt(x: number, y: number, size: number, fill: string, s: string, anchor = 'middle'): string {
  return `<text x="${x}" y="${y}" font-family="${m5Bfont}" font-size="${size}" fill="${fill}" stroke="#ffffff" stroke-width="3" paint-order="stroke" text-anchor="${anchor}">${s}</text>`
}

/* ------------------------------------------------------------------ */
/* figure builders (each returns a full self-contained SVG string)     */
/* ------------------------------------------------------------------ */

/** F1 — the apparatus: gun, collimated beam, nickel crystal, the detector
 * riding its circular arc, the 50-degree spike marked */
function m5BFig1(): string {
  const w = 640, h = 360, cx = 300, cy = 250, r = 180
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The Davisson-Germer apparatus: an electron gun fires a beam at a nickel crystal and a detector walks a circular arc, spiking at fifty degrees" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  // the arc
  s += `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(Math.PI)} ${cy}" fill="none" stroke="${m5Bpal.grid}" stroke-width="2"/>`
  s += `<path d="M ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx + r * Math.cos((130 * Math.PI) / 180)} ${cy - r * Math.sin((130 * Math.PI) / 180)}" fill="none" stroke="${m5Bpal.grid}" stroke-width="2"/>`
  // detector position at 50 degrees from the incident direction (left side)
  const detAng = (50 * Math.PI) / 180
  const dx = cx - r * Math.cos(detAng), dy = cy - r * Math.sin(detAng)
  s += `<rect x="${dx - 16}" y="${dy - 16}" width="32" height="22" fill="${m5Bpal.orange}" rx="3"/>`
  s += m5Btxt(dx, dy - 22, 13, m5Bpal.ink, 'detector')
  // incident beam
  s += `<line x1="110" y1="${cy}" x2="${cx}" y2="${cy}" stroke="${m5Bpal.tealInk}" stroke-width="2.4"/>`
  s += `<polygon points="${cx},${cy} ${cx - 10},${cy - 4} ${cx - 10},${cy + 4}" fill="${m5Bpal.tealInk}"/>`
  s += m5Btxt(130, cy - 12, 12, m5Bpal.tealInk, '54 V beam', 'start')
  // gun
  s += `<rect x="70" y="${cy - 14}" width="44" height="28" fill="${m5Bpal.panel2}" stroke="${m5Bpal.amber}" stroke-width="1.6" rx="4"/>`
  s += m5Btxt(92, cy + 34, 12, m5Bpal.ink, 'electron gun')
  // crystal at the centre
  s += `<rect x="${cx - 26}" y="${cy - 20}" width="52" height="30" fill="${m5Bpal.panel}" stroke="${m5Bpal.greenInk}" stroke-width="1.8" rx="3"/>`
  s += m5Btxt(cx, cy - 15, 12, m5Bpal.greenInk, 'Ni crystal')
  // the scattered ray to the detector
  s += `<line x1="${cx}" y1="${cy}" x2="${dx - 4}" y2="${dy - 2}" stroke="${m5Bpal.orange}" stroke-width="2.2"/>`
  // the 50-degree angle mark
  s += `<path d="M ${cx - 46} ${cy} A 46 46 0 0 1 ${cx - 46 * Math.cos(detAng)} ${cy - 46 * Math.sin(detAng)}" fill="none" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(cx - 58, cy - 26, 13, m5Bpal.ink, '50°')
  // electron gun voltage tag + the collected current idea
  s += m5Btxt(dx + 2, dy + 36, 12, m5Bpal.red, 'current spikes here')
  s += `<line x1="${w - 190}" y1="${cy - 150}" x2="${w - 60}" y2="${cy - 150}" stroke="${m5Bpal.mid}" stroke-width="1.6"/>`
  s += m5Btxt(w - 125, cy - 158, 12, m5Bpal.ink, 'accelerating voltage 54 V')
  s += `</svg>`
  return s
}

/** F2 — the Bragg geometry: the crystal planes, the glancing angle 65
 * degrees, and the extra path 2d sin(phi) drawn honestly */
function m5BFig2(): string {
  const w = 640, h = 330
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bragg geometry at the crystal: two parallel planes spaced d, a beam striking at the glancing angle sixty-five degrees, and the path difference two d sine phi" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  // two parallel planes
  s += `<line x1="120" y1="120" x2="520" y2="120" stroke="${m5Bpal.greenInk}" stroke-width="2.4"/>`
  s += `<line x1="120" y1="200" x2="520" y2="200" stroke="${m5Bpal.greenInk}" stroke-width="2.4"/>`
  // plane spacing arrow
  s += `<line x1="545" y1="120" x2="545" y2="200" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(562, 164, 13, m5Bpal.ink, 'd = 0.91 Å', 'start')
  // incident ray striking the TOP plane at 65 deg glancing from the left
  // draw the ray hitting P1 = (300,120) coming from lower-left at 65 deg above the plane
  s += `<line x1="180" y1="268" x2="300" y2="120" stroke="${m5Bpal.tealInk}" stroke-width="2.4"/>`
  s += m5Btxt(176, 288, 12, m5Bpal.tealInk, 'incident beam', 'start')
  // scattered ray leaving to the lower-right (equal angle)
  s += `<line x1="300" y1="120" x2="420" y2="268" stroke="${m5Bpal.tealInk}" stroke-width="2.4"/>`
  s += m5Btxt(430, 288, 12, m5Bpal.tealInk, 'scattered beam', 'start')
  // angle marks phi = 65 deg at P1
  s += `<path d="M 360 120 A 60 60 0 0 1 325 174" fill="none" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(368, 112, 13, m5Bpal.ink, 'φ = 65°', 'start')
  // the deeper ray reflecting off the LOWER plane at (300,200)
  s += `<line x1="180" y1="322" x2="300" y2="200" stroke="${m5Bpal.mid}" stroke-width="2" stroke-dasharray="6 4"/>`
  s += `<line x1="300" y1="200" x2="420" y2="322" stroke="${m5Bpal.mid}" stroke-width="2" stroke-dasharray="6 4"/>`
  // the extra path segments (BC + CD idea simplified): vertical drop d sin(phi) twice
  s += `<line x1="300" y1="120" x2="300" y2="200" stroke="${m5Bpal.orange}" stroke-width="2"/>`
  s += `<line x1="247" y1="184" x2="247" y2="264" stroke="${m5Bpal.orange}" stroke-width="2"/>`
  s += m5Btxt(283, 150, 12, m5Bpal.red, 'd sinφ', 'end')
  s += m5Btxt(240, 258, 12, m5Bpal.red, 'd sinφ', 'end')
  // result label
  s += `<rect x="410" y="60" width="212" height="34" fill="${m5Bpal.panel}" rx="6"/>`
  s += m5Btxt(516, 82, 13, m5Bpal.greenInk, 'path difference = 2d sinφ')
  s += `</svg>`
  return s
}

/** F3 — the intensity curves: at 54 V the collected current spikes at 50
 * degrees; at 44 V the same walk shows nothing (lambda exceeds 2d) */
function m5BFig3(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Collected current versus detector angle: at fifty-four volts the curve spikes at fifty degrees, at forty-four volts it stays flat because no Bragg solution exists" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  // axes
  s += `<line x1="80" y1="290" x2="600" y2="290" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += `<line x1="80" y1="290" x2="80" y2="40" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += m5Btxt(340, 330, 12, m5Bpal.ink, 'detector angle (degrees)')
  s += m5Btxt(36, 60, 12, m5Bpal.ink, 'current', 'middle')
  // angle ticks 30..70
  const ax = (deg: number): number => 80 + (deg - 20) * 8.6
  for (const d of [30, 40, 50, 60, 70]) {
    s += `<line x1="${ax(d)}" y1="290" x2="${ax(d)}" y2="295" stroke="${m5Bpal.ink}" stroke-width="1.6"/>`
    s += m5Btxt(ax(d), 310, 11, m5Bpal.ink, String(d))
  }
  // the 54 V curve: broad low hump + the 50-degree spike
  s += `<path d="M ${ax(28)} 268 C ${ax(38)} 258, ${ax(46)} 254, ${ax(48)} 246 L ${ax(50)} 88 L ${ax(52)} 246 C ${ax(56)} 254, ${ax(66)} 262, ${ax(72)} 268" fill="none" stroke="${m5Bpal.orange}" stroke-width="2.6"/>`
  s += `<circle cx="${ax(50)}" cy="88" r="4.5" fill="${m5Bpal.orange}"/>`
  s += m5Btxt(ax(50) + 10, 46, 13, m5Bpal.red, 'the 50° spike at 54 V', 'start')
  // the 44 V flat curve
  s += `<path d="M ${ax(28)} 272 C ${ax(40)} 268, ${ax(55)} 268, ${ax(72)} 272" fill="none" stroke="${m5Bpal.teal}" stroke-width="2.2" stroke-dasharray="7 5"/>`
  s += m5Btxt(ax(62), 246, 12, m5Bpal.tealInk, '44 V: flat — no peak', 'start')
  // honesty note inside the plot
  s += `<rect x="330" y="52" width="252" height="46" fill="${m5Bpal.panel}" rx="6"/>`
  s += m5Btxt(456, 72, 12, m5Bpal.greenInk, 'at 44 V, λ = 1.848907 Å > 2d = 1.82 Å')
  s += m5Btxt(456, 90, 12, m5Bpal.greenInk, 'sin φ > 1 has no solution')
  s += `</svg>`
  return s
}

/** F4 — the wavelength-vs-voltage scan with the 45.408 V onset: below it
 * the shaded band marks the region where first-order Bragg fails */
function m5BFig4(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="De Broglie wavelength against accelerating voltage: the hyperbola crosses two d at forty-five point four volts; below that voltage first order cannot form" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Bpal.paper}"/>`
  s += `<line x1="70" y1="300" x2="610" y2="300" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += `<line x1="70" y1="300" x2="70" y2="36" stroke="${m5Bpal.ink}" stroke-width="2"/>`
  s += m5Btxt(340, 326, 12, m5Bpal.ink, 'accelerating voltage V (volts)')
  s += m5Btxt(34, 70, 12, m5Bpal.ink, 'λ (Å)', 'middle')
  // the no-solution band: lambda > 2d for V < 45.408
  const xOn = 70 + (45.408 / 70) * 480
  s += `<rect x="70" y="36" width="${xOn - 70}" height="264" fill="${m5Bpal.panel}" opacity="0.75"/>`
  s += m5Btxt((70 + xOn) / 2, 66, 12, m5Bpal.red, 'no first order: λ > 2d')
  // hyperbola lambda = 12.264260/sqrt(V), scaled: y = 300 - lambda*68
  const pts: string[] = []
  for (let v = 36; v <= 68; v += 2) {
    const lam = 12.26426 / Math.sqrt(v)
    const x = (70 + (v / 70) * 480).toFixed(1)
    const y = (300 - lam * 68).toFixed(1)
    pts.push(`${x} ${y}`)
  }
  s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${m5Bpal.orange}" stroke-width="2.6"/>`
  // the onset crossing lambda = 2d = 1.82 -> y = 300 - 1.82*68 = 176.2
  s += `<line x1="70" y1="${(300 - 1.82 * 68).toFixed(1)}" x2="610" y2="${(300 - 1.82 * 68).toFixed(1)}" stroke="${m5Bpal.greenInk}" stroke-width="1.8" stroke-dasharray="6 4"/>`
  s += m5Btxt(600, 300 - 1.82 * 68 - 10, 12, m5Bpal.greenInk, '2d = 1.82 Å', 'end')
  s += `<circle cx="${xOn.toFixed(1)}" cy="${(300 - 1.82 * 68).toFixed(1)}" r="4.5" fill="${m5Bpal.red}"/>`
  s += m5Btxt(xOn + 6, 300 - 1.82 * 68 + 26, 12, m5Bpal.red, 'onset 45.408 V', 'start')
  // marked scan points (labels staggered: 48 V left of its dot, the rest
  // right of theirs — 59 V and 64 V ride below the hyperbola)
  for (const [v, label, anchor, dy] of [
    [48, '48 V', 'end', -12],
    [54, '54 V', 'start', -12],
    [59, '59 V', 'start', 26],
    [64, '64 V', 'start', 44],
  ] as Array<[number, string, string, number]>) {
    const lam = 12.26426 / Math.sqrt(v)
    const x = 70 + (v / 70) * 480
    const y = 300 - lam * 68
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${m5Bpal.amber}"/>`
    if (anchor === 'end') {
      s += m5Btxt(x - 9, y + dy, 11, m5Bpal.ink, `${label}: ${lam.toFixed(6).slice(0, 8)} Å`, 'end')
    } else {
      s += m5Btxt(x + 9, y + dy, 11, m5Bpal.ink, `${label}: ${lam.toFixed(6).slice(0, 8)} Å`, 'start')
    }
  }
  s += `</svg>`
  return s
}

const lessonMod5B: Lesson = {
  id: 'mod-davisson-germer',
  number: '5.2',
  title: 'Davisson-Germer: The Electron Diffracts',
  concepts: [
    'the Davisson-Germer experiment as the electron-diffraction vindication',
    'the Bragg read versus the de Broglie prediction',
    'the detector-angle identity 180° − 2φ = 50°',
    'the voltage scan and the 45.408 V onset',
    'the no-second-order arithmetic at 54 V',
    'the electron microscope as the craft that followed',
  ],
  objectives: [
    'recompute the de Broglie prediction at any accelerating voltage with the 12.264260/√V law',
    'run the Bragg read 2d·sinφ and compare it with the prediction honestly',
    'explain why 44 V shows no peak while 54 V spikes at 50°',
    'find the onset voltage where first-order Bragg becomes possible',
    'price the electron microscope advantage against the optical limit',
  ],
  prerequisites: ['mod-de-broglie-matter-waves', 'mod-photons-have-momentum'],
  sources: ['codata-2018', 'davisson-germer-1927', 'openstax-up3-matter-waves', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: 'Here is the strangest bet in physics history. A man says every particle is secretly a wave. He cannot show you one. The wave is a claim, not a picture. Two engineers at Bell Labs were not even trying to test it. They were trying to make a better vacuum tube. Then their machine broke in a useful way. What they found next changed what an electron is. This lesson walks that bench with you. We will compute every number the experiment could compute. And we will see the wave claim survive the test.' },
    { kind: 'heading', text: 'The Accident That Polished a Crystal' },
    { kind: 'para', text: 'Set the stakes before the story. In 1924 a French prince turned physicist, Louis de Broglie, wrote a one-line thesis in his PhD book: a particle of momentum p rides a wave of wavelength h over p. The examiner asked what such a wave could ever be measured against. De Broglie answered: aim electrons at crystals. Three years later, on one bench in New Jersey, that exam question was answered in his favour. This lesson is that answer, told with every decimal the bench allows.' },
    { kind: 'para', text: 'Clinton Davisson and Lester Germer worked at Bell Labs in 1925. Their tube heated a nickel target. One day the liquid-air bottle burst. The nickel got hot, then cooled slowly. Slow cooling lets atoms settle into big, neat rows. The polycrystal became a single crystal. A polycrystal is millions of tiny grains, all tilted differently. A single crystal is one orderly lattice. Nobody in the lab thought this was a gift. It was the gift.' },
    { kind: 'para', text: 'Before the accident, electrons bounced off the target in every direction. The old detector read a smooth, dull pattern. After the accident, the pattern grew sharp features. At one special angle the collected current jumped. A dull bounce cannot do that. Only waves reflecting off ordered rows can do that. So the broken bottle had handed them a lens. The neat rows of nickel became a grating for electrons. You will meet the same trick in X-ray labs.' },
    { kind: 'para', text: 'Hold one idea firmly before we go further. What must a wave show before you believe in it? Two signatures only. It must bend around obstacles, which is diffraction. And it must add and cancel, which is interference. Both signatures need obstacles or slits spaced like the wavelength. Light shows both through slits a few hundred nanometres wide. For a 1.65 Å electron wave the slits must be atom rows themselves. That is why no bench before 1927 could settle the bet. The grid was too coarse. The crystal finally supplied a fine enough grid.' },
    { kind: 'callout', tone: 'historical', title: 'The useful accident', text: 'The 1925 liquid-air spill oxidized and then annealed the nickel target. Slow cooling grew large crystals, and the 1927 measurements became possible. Davisson later said the accident was the turning point. Bell Labs kept the broken tube. The lesson: broken equipment sometimes breaks open a field.' },
    { kind: 'para', text: 'They re-ran everything with the polished crystal. In 1927 the paper landed. Electrons accelerated through 54 volts hit the nickel face. A collector walked a circular arc around the target. At a detector angle of 50 degrees the current spiked hard. Below we price that spike. The price turns out to be exactly de Broglie\'s wavelength.' },
    { kind: 'para', text: 'Why 54 volts? The choice is not magic. It is arithmetic aimed at visibility. The wavelength must sit close to the row spacing of nickel, near an angstrom. The law $\\lambda = 12.264260/\\sqrt{V}$ Å turns that wish into a voltage: for $\\lambda$ near 1.7 Å you want V near 50. Fifty-four volts landed the wavelength at 1.668954 Å, right in the diffraction sweet spot. Lower voltages push the wavelength past what the rows can resolve. Higher voltages shrink it toward the X-ray range. The dial was set by the thesis, not by luck.' },
    { kind: 'heading', text: 'The Apparatus: A Gun, A Crystal, A Walking Detector' },
    { kind: 'para', text: 'The machine has four moving parts in your head. First, the electron gun: a hot filament boils electrons off, and a 54-volt pull accelerates them. Second, the collimated beam: narrow slits let only straight-moving electrons through. Third, the nickel crystal, cut with its face at a chosen angle. Fourth, the detector on the arc: a little box that catches electrons at any angle you like. The whole chamber is a vacuum, so nothing gets in the way.' },
    { kind: 'para', text: 'The apparatus figure below shows the layout. Notice the angle convention now. The detector angle runs from the incoming beam direction, not from the crystal face. That convention matters all lesson long. When the detector reads 50 degrees, the beam-plus-detector geometry forms a wide V. The crystal face sits inside that V. Keep the picture in mind and every later number will feel obvious.' },
    { kind: 'figure', caption: 'The Davisson-Germer apparatus: the gun, the collimated 54 V beam, the nickel crystal, and the detector riding its circular arc, with the 50° spike marked', svg: m5BFig1() },
    { kind: 'para', text: 'Read the apparatus figure once more, slowly. The beam enters flat from the left. The crystal sits at the centre like a tiny mirror maze. The detector walks the arc on the right side of the picture. At most angles it catches a trickle. At 50 degrees it catches a flood. A flood of particles arriving all at once, from one direction. That is what reflection looks like when it is coherent. Incoherent scattering never piles up like that.' },
    { kind: 'para', text: 'The arc matters as much as the cup. The detector does not wander the room; it slides along one circular track centred on the crystal. Every reading therefore shares the same sample spot and the same beam, so two angles can be compared without apology. That discipline is what turns a flicker into a curve. Modern student labs still build the same arc with a rotary stage. You could rebuild this 1927 experiment in a teaching lab this semester, and people do.' },
    { kind: 'para', text: 'How does a metal box measure electrons at all? The collector is a small cup behind a guarded slit, an idea you would recognise as a Faraday cup. Electrons that enter the cup stay in it; each arrival adds one charge. A sensitive meter reads the trickle as current. Walk the cup around the arc, angle by angle, and the meter traces the whole scattering pattern. The cup does not know about waves. It only counts arrivals. The shape of the count is what speaks.' },
    { kind: 'heading', text: 'The Prediction Meets the Bragg Read' },
    { kind: 'para', text: 'Now we do what Davisson did at his desk. Prediction first. Seat A\'s lesson gave you the law: an electron pulled through V volts carries a wavelength $\\lambda = 12.27/\\sqrt{V}$ Å in the textbook rounding. The engine constant is $12.264260/\\sqrt{V}$ Å, and we keep the engine values. At 54 volts, $\\sqrt{54} = 7.348469$, so the prediction reads $12.264260/7.348469 = 1.668954$ Å. Write that number down. It is the target.' },
    { kind: 'para', text: 'The measurement goes through Bragg\'s law, which you met in the X-ray chapter. Waves reflecting off parallel rows of atoms gain a path difference of $2d\\sin\\phi$. Here $d$ is the row spacing and $\\phi$ is the glancing angle measured from the rows, not from the beam. For the nickel planes doing the work, the effective spacing is $d = 0.91$ Å. The crystal was cut so the glancing angle came out at $\\phi = 65$ degrees. The Bragg-geometry figure below draws the whole triangle honestly.' },
    { kind: 'para', text: 'One word deserves care: effective. The nickel lattice holds many families of parallel rows, each family with its own spacing. The polish and the cut picked one family to lead: the rows whose spacing is 0.91 Å and whose tilt against the beam is 65 degrees. Other families contribute weakly and smear the background. The clean spike rides on the family that wins. When you quote d = 0.91 Å in an exam response you are quoting that winning family, nothing more.' },
    { kind: 'callout', tone: 'definition', title: 'The detector-angle identity', text: 'X is said to satisfy the detector-angle identity when the scattering angle and the glancing angle sum to a straight line: the detector angle equals 180° − 2φ. It holds because the incident and scattered rays make equal angles with the crystal rows, like any mirror. In five-year-old words: the beam goes down to the step and back up by the same slope, so the V it draws opens twice as wide as the step\'s tilt.' },
    { kind: 'derivation', title: 'From the 50° reading to the Bragg angle and back', statement: 'The detector reads 50° from the beam. The crystal rows sit tilted inside that V. Find the glancing angle, then the wavelength the Bragg read gives.', steps: [ { label: 'Equal angles at the rows', formula: '\\angle_{\\text{in}} = \\angle_{\\text{out}} = \\phi', explanation: 'A coherent reflection changes direction exactly like a mirror: the glancing angle in equals the glancing angle out.' }, { label: 'Sum the three turns', formula: '\\phi + \\phi + \\theta_{\\text{det}} = 180^{\\circ}', explanation: 'Walk the V: down to the rows at angle φ, across, and out at angle φ again; the three turns complete a straight line.' }, { label: 'The identity', formula: '\\theta_{\\text{det}} = 180^{\\circ} - 2\\phi = 180^{\\circ} - 130^{\\circ} = 50^{\\circ}', explanation: 'With the crystal cut so φ = 65°, the identity puts the peak exactly at the observed 50°.' }, { label: 'The Bragg read', formula: '\\lambda = 2d\\sin\\phi = 2(0.91\\text{ Å})\\sin 65° = 1.649480\\text{ Å}', explanation: 'The path difference between the top-row reflection and the row one step deeper is 2d sinφ; setting it to one wavelength gives the constructive angle.' } ], result: '$\\phi = 65°$, $\\lambda = 1.649480\\text{ Å}$' },
    { kind: 'figure', caption: 'The Bragg-geometry figure: two rows spaced d = 0.91 Å, the beam striking at the glancing angle φ = 65°, and the path difference 2d·sinφ carried by the deeper ray', svg: m5BFig2() },
    { kind: 'para', text: 'Where does each number come from, physically? The prediction 1.668954 Å is pure wave arithmetic: one constant, one voltage, one square root. The read 1.649480 Å is geometry: a row spacing measured by X-rays, an angle set by the crystal cut, and a sine from a pocket calculator. Desk versus bench, theory versus measurement, with nothing shared between them except nature itself. That independence is why the comparison carries weight. Two roads to one number, built from different stones.' },
    { kind: 'para', text: 'Compare the two numbers now. Prediction: 1.668954 Å. Bragg read: 1.649480 Å. The gap is $|1.668954 - 1.649480|/1.668954 = 0.0116$, about 1.16 percent. Textbooks sometimes call this perfect agreement. It is not perfect and does not need to be. Two percent-class agreement between a desk arithmetic and a bench measurement is a triumph. The honest statement: agreement within about one percent, with rounding and the model geometry both contributing.' },
    { kind: 'callout', tone: 'insight', title: 'Why the gap stays honest', text: 'Three roundings sit inside the 1.16 percent: the quoted plane spacing 0.91 Å, the exact crystal cut angle, and the wavelength constant itself. None of them hides the physics. The spike at 50 degrees cannot exist unless electrons carry a wave of about 1.65 Å. No particle-only account predicts it at all. When a result is this big, 1.16 percent is noise around a shout.' },
    { kind: 'para', text: 'A fair test needs a losing outcome written in advance. What result would have killed de Broglie\'s claim that morning? No spike anywhere on the arc, for one. A spike whose angle ignored the voltage, for another: a surface property, not a wave, would do that. A spike that walked the wrong way as V rose, for a third. The bench refused all three escapes. The spike sat exactly where the $1/\\sqrt{V}$ law told it to sit. That is what makes 1927 a verdict rather than a curiosity.' },
    { kind: 'para', text: 'One more caution before the scan. The identity θ = 180° − 2φ assumes the rays reflect like mirrors off the surface rows. The deeper truth adds a refraction wiggle: entering the crystal, electrons slow slightly in the metal\'s inner potential, bending the ray a touch. We name that wiggle in a warning box below, because exam papers love to ask where the missing three degrees went.' },
    { kind: 'heading', text: 'The Voltage Scan: The Peak That Walks' },
    { kind: 'para', text: 'One spike could be a fluke. So Davisson and Germer turned the voltage dial. The prediction says the wavelength shrinks as $1/\\sqrt{V}$. The Bragg condition says the constructive angle follows the wavelength. So as you raise the voltage, the peak must walk along the arc. And below some voltage, the peak must vanish entirely. Why vanish? Because Bragg needs $\\sin\\phi = \\lambda/2d \\le 1$. If the wavelength grows past $2d$, no angle can satisfy it.' },
    { kind: 'para', text: 'Before the algebra, hold the picture. A wave arriving with wavelength λ meets rows one step d apart. The ray that reflects one step deeper travels two extra slanted legs, together 2d times the sine of the glancing angle. If that extra distance equals one full wavelength, the two crests leave the crystal shoulder to shoulder and the detector feels a tug. If it equals one wavelength plus a fraction, the crests arrive torn and cancel into the background. The ceiling is simple: no extra distance can exceed two row-spacings, so no wavelength larger than 2d can ever fit. That single line is the whole 44-volt story.' },
    { kind: 'para', text: 'Set the vanishing point by hand. The onset voltage is where $\\lambda = 2d = 1.82$ Å exactly. Solve $12.264260/\\sqrt{V} = 1.82$: you get $\\sqrt{V} = 6.738604$ and $V = 45.408$ volts. Below 45.408 volts the first-order peak cannot exist. At 44 volts the wavelength is $1.848907$ Å, already past the limit. The engine pins every scan value; the table below reads like a race between the hyperbola and the limit line.' },
    { kind: 'para', text: 'The scan was patient work by hand. Each voltage meant a fresh run: set the gun, wait for stability, walk the collector across the arc, plot the points. The pair you saw in the intensity figure cost a full day of careful readings. The reward was a curve family no one had ever seen. As the voltage rose, the spike grew sharper too, because faster electrons penetrate a little deeper and sample more rows. The wave picture explains the sharpening as well as the walking. One idea, two behaviours.' },
    { kind: 'table', caption: 'The voltage scan: prediction versus what the detector sees', head: ['V (volts)', 'λ predicted (Å)', 'sinφ = λ/2d', 'what the detector sees'], rows: [ ['44', '1.848907', '1.016 > 1', 'no solution — flat curve'], ['48', '1.770193', '0.9726', 'peak near small angles'], ['54', '1.668954', '0.9169', 'the 50° spike (measured)'], ['59', '1.596671', '0.8771', 'peak walked further out'], ['64', '1.533032', '0.8423', 'peak still further'], ] },
    { kind: 'figure', caption: 'The intensity figure: collected current against detector angle at 54 V (the 50° spike) and at 44 V (flat — no Bragg solution)', svg: m5BFig3() },
    { kind: 'para', text: 'The intensity figure carries the whole story in one glance. The dashed 44-volt curve never lifts. The solid 54-volt curve jumps at exactly 50 degrees. Two curves, one dial turn apart. No particle model draws that pair of pictures. A wave model draws both without effort: one voltage has a Bragg solution, the other does not. When a theory predicts a curve going flat, and the curve goes flat, you are no longer guessing.' },
    { kind: 'figure', caption: 'The scan figure: the de Broglie hyperbola crossing the 2d = 1.82 Å line at the 45.408 V onset, with the no-solution band shaded and the scan points marked', svg: m5BFig4() },
    { kind: 'para', text: 'The scan figure shows the arithmetic as a picture. The orange hyperbola is the prediction $\\lambda = 12.264260/\\sqrt{V}$. The dashed green line is the Bragg ceiling $2d = 1.82$ Å. Where they cross, the shaded no-solution band ends. Every amber dot sits on the hyperbola at its scan voltage. The walk of the peak along the arc is the walk of those dots down the curve. Prediction and bench moved together, dial turn by dial turn.' },
    { kind: 'para', text: 'Why is the spike narrow rather than broad? Coherence sets the width. For a sharp Bragg peak the wave must stay in step across many rows, and the beam must leave the gun with one well-defined speed. The 1927 beam managed both just well enough. Better crystals and better guns sharpened the peaks year by year. Today the same geometry, polished by a century, is a standard surface probe. The width of that spike now carries information about surface layers, one atomic step at a time.' },
    { kind: 'para', text: 'Now the second-order question. Bragg\'s law allows $n = 2$: the path difference could hold two wavelengths. At 54 volts that needs $\\sin\\phi_2 = \\lambda/d = 1.668954/0.91 = 1.833887$, which is bigger than 1. No angle exists. So the experiment shows one clean peak, no echo of it further out. The absence is itself a checked prediction. When your theory says a thing cannot appear and it does not appear, that is evidence too.' },
    { kind: 'para', text: 'First order dominates this experiment for a plain reason. At these low energies the wave reflects near the surface, where the beam samples only the first few rows. The deeper the ray must reach for two extra wavelength steps, the more it scatters away on the way in and out. So higher orders fade quickly here. X-ray machines, with harder radiation, see many orders neatly. The electron bench sees one. Know which order you are reading before you invert any Bragg formula.' },
    { kind: 'callout', tone: 'warn', title: 'The missing three degrees', text: 'Run the naive mirror model with the engine numbers and you get φ = asin(1.668954/1.82) = 66.475°, so the identity puts the peak at 47.050°, not the measured 50°. The roughly three-degree gap is real: electrons refract slightly inside the nickel\'s inner potential, shifting the effective glancing angle. The textbook register quotes the measured 50° with φ = 65° and d = 0.91 Å as the working pair. Name the correction in an exam response and you stand out.' },
    { kind: 'para', text: 'That refraction wiggle grew into its own field. Modern low-energy electron diffraction, which every surface-science lab runs, embraces the inner potential fully: it fits the whole intensity pattern, wiggle included, to read out surface structures. Davisson and Germer walked so that instrument could run. When you see a LEED screen glowing with sharp spots in a vacuum chamber photo, you are looking at their arc detector, industrialised. The three missing degrees became a window.' },
    { kind: 'heading', text: 'The Family Portrait: Rings, Atoms, Neutrons' },
    { kind: 'para', text: 'The vindication did not wait politely in one lab. In Aberdeen the same year, G. P. Thomson fired much faster electrons through thin gold foils. A foil is millions of tiny crystals at random tilts. Instead of one peak, the detector film grew circles: every tilt gives its own cone of constructive angles, and cones of Revolution print rings. The maths is the same Bragg arithmetic, averaged over tilts. Rings where Davisson had a spike, same physics underneath.' },
    { kind: 'para', text: 'Stockholm noticed. The 1937 Nobel Prize went to Davisson and to G. P. Thomson together, one for reflection, one for transmission. A pleasing symmetry hides in that pairing: J. J. Thomson discovered the electron as a particle in 1897; his son shared the prize for showing it waves. Meanwhile Stern pushed the idea to whole atoms: in 1930 his beams of helium bounced off a lithium fluoride crystal and diffracted. Not just electrons. Matter, generally.' },
    { kind: 'para', text: 'Notice how fast the idea travelled. One year, two laboratories, two completely different geometries. Reflection off one big crystal in New Jersey. Transmission through many small crystals in Scotland. Neither team copied the other\'s setup, and both landed on the same wavelength arithmetic. That is the strongest shape of evidence: independent routes meeting at one number. The quantum grammar of lesson 5.1 stopped being a French thesis and became a shared tool of the trade.' },
    { kind: 'para', text: 'Neutron diffraction turned the trick into an industry. A thermal neutron at room temperature carries kinetic energy $kT = 0.025852$ eV at 300 K, and the engine gives its wavelength as 1.778856 Å. That is almost exactly the spacing between atoms in a crystal. So neutrons sail through matter and diffract off the lattice, mapping structures X-rays cannot see, like light hydrogen positions. One idea, four particles: electrons, atoms, neutrons, and the photon you already trust.' },
    { kind: 'para', text: 'A quiet convention rides through this family portrait. Diffraction experiments get named by their particle and their target, and the name sticks. Electron-nickel became the Davisson-Germer geometry. Electron-foil became the Thomson rings. Helium-on-lithium-fluoride became the Stern beam. When you meet an unfamiliar name in a question paper, decompose it the same way: which particle, which target, reflection or transmission. The physics inside never changes: a wave of the right size meets rows of the right spacing.' },
    { kind: 'para', text: 'The payoff list is long and worth a pause. Neutron maps located the hydrogen atoms in ice and in enzymes, places X-rays barely see. They read magnetic order too, because neutrons feel the tiny magnetic moments that light ignores. Half the structures behind modern batteries and superconductors leaned on neutron beams somewhere along the way. A wavelength of 1.778856 Å sounds like a small detail. It turned out to be a key that opens crystal interiors gently, without frying them.' },
    { kind: 'example', title: 'Reading the 59-volt peak', steps: [ 'Sol. Take the prediction law at 59 volts: λ = 12.264260/√59.', 'Now, √59 = 7.681146, so λ = 1.596671 Å.', 'So, the Bragg check: sinφ = 1.596671/1.82 = 0.8771, which has a solution.', 'Now, φ = asin(0.8771) = 61.30°, and the identity gives the detector angle 180 − 2×61.30 = 57.4°.', 'So, the peak has walked outward from 50° to about 57°, exactly as the shrinking wavelength demands.', 'Hence the 59 V peak sits near 57° with λ = 1.596671 Å.' ], answer: 'the peak walks to about 57° and the prediction is 1.596671 Å' },
    { kind: 'example', title: 'The electron microscope at 100 kV', steps: [ 'Sol. Take the non-relativistic read first: λ = 12.264260/√100000 Å.', 'Now, √100000 = 316.23, so λ = 0.03878299 Å = 3.878299 pm.', 'So, at 100 kV the electron is relativistic: compute pc = √(K² + 2K·mc²) = √(100² + 2×100×510.999) keV = 334.957 keV.', 'Now, the relativistic wavelength is λ = hc/pc = 1239.841984 eV·nm ÷ 334957 eV = 3.70144 pm.', 'So, the honest relativistic read is about five percent shorter than the naive one: 3.70144 pm against 3.878299 pm.', 'Hence the microscope design number is λ ≈ 3.70 pm at 100 kV.' ], answer: 'λ = 3.70144 pm (relativistic) at 100 kV, against 3.878299 pm naive' },
    { kind: 'heading', text: 'The Electron Microscope: The Craft That Followed' },
    { kind: 'para', text: 'Why does a five-picometre wavelength matter outside a lab notebook? Because resolution rides wavelength. The best optical microscopes stall near the diffraction limit, roughly a quarter of a micrometre for visible light, about 250 nm. An electron wave of 3.70 pm could in principle resolve thousands of times finer. Real instruments reach about 0.1 nm, limited by lens imperfections rather than by the wavelength itself. Still, that is about 2500 times better than the optical ceiling, and the picture is the point: matter waves are now a tool.' },
    { kind: 'para', text: 'What did NOT follow is worth naming too. The wave never became a picture you can draw like a water ripple. The amplitude lives in a space of possibilities, not in the room. Davisson and Germer found the wave by its footprints: the angles where it adds, the angles where it cancels. Every lesson in this chapter keeps that honesty. We price the footprints and refuse to overdraw the animal. It is the same discipline the next lesson sharpens into Heisenberg\'s pair.' },
    { kind: 'para', text: 'Two microscope families dominate the trade, and both ride this wavelength. The transmission kind fires electrons clean through a thin sample and reads the shadow, exactly the G. P. Thomson geometry refined. The scanning kind rasters a focused spot across a surface and reads the bounce, closer to Davisson\'s reflection bench. Biologists count ribosomes with the first. Chip engineers hunt defects with the second. Same wave, two crafts.' },
    { kind: 'para', text: 'The chain from bench to tool took one idea and thirty years of craft. Davisson\'s spike said electrons wave. The electron microscope says: then focus those waves like light, with electric and magnetic lenses instead of glass. Viruses, single atoms, crystal defects, the surfaces of catalysts — all became visible. Every time you see an atom-resolution image, you are looking at de Broglie\'s thesis holding a camera. The wave that two engineers chased by accident now works shifts in hospitals and fab plants.' },
    { kind: 'para', text: 'Be honest about the numbers, as always. The 250 nm optical figure is itself an about: the exact Abbe limit depends on the light used and the lens收集 aperture. The 0.1 nm electron figure is an about too: the best instruments now push a few times finer, while older ones stall coarser. What stays exact is the ratio logic. Wavelength sets the ceiling; lens craft sets the floor; the instrument lives between them. Quote the register with its abouts and you will never be caught wrong.' },
    { kind: 'list', marker: 'roman', items: [ 'Write the prediction: λ = 12.264260/√V Å (or the textbook 12.27/√V rounding).', 'Write the Bragg condition with the effective plane spacing: 2d·sinφ = nλ.', 'Convert with the detector-angle identity: θ = 180° − 2φ.', 'Compare prediction and read honestly, and name the second-order check sinφ₂ = λ/d ≤ 1.', ] },
    { kind: 'para', text: 'Run the recipe once at 64 volts as a dress rehearsal. The prediction: $\lambda = 12.264260/8 = 1.533032$ Å. The Bragg check: $1.533032/1.82 = 0.8423$, a legal sine. The angle: $\phi = 57.42°$, so the detector waits near $180° - 2 × 57.42° = 65.2°$. The whole forecast took three lines. In 1927 that forecast, checked against the bench, closed the case for the wave. In your exam it closes the case for full marks.' },
    { kind: 'formula', name: 'de Broglie at a voltage', latex: '\\lambda = \\frac{12.264260}{\\sqrt{V}}\\ \\text{Å}', note: 'engine constant; the textbook rounding 12.27/√V differs by under 0.05 percent' },
    { kind: 'formula', name: 'the Bragg read', latex: '2d\\sin\\phi = n\\lambda', note: 'with d = 0.91 Å for the Davisson-Germer nickel planes' },
    { kind: 'formula', name: 'the detector-angle identity', latex: '\\theta_{\\text{det}} = 180^{\\circ} - 2\\phi', note: 'equal mirror angles at the rows close the V' },
    { kind: 'equation', latex: '2d\\sin\\phi = n\\lambda = \\frac{nh}{\\sqrt{2meV}}', note: 'the combined law: plug the de Broglie wavelength straight into Bragg, first order below the onset fails' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'NEET and JEE Main ask this experiment three ways: the wavelength at a given voltage, the Bragg angle from the observed detector angle, and why the peak vanishes below the onset. Carry the three formula cards and the identity, and quote 1.668954 Å against 1.649480 Å with the 1.16 percent gap. Say "agreement within about one percent" — examiners reward the honesty. The onset arithmetic V = (12.264260/1.82)² = 45.408 V is a favourite L4 question.' },
    { kind: 'para', text: 'Watch the three classic traps. Trap one: swapping the prediction 1.668954 Å with the read 1.649480 Å because both sit in the same sentence. Trap two: quoting the naive detector angle 47.050° as if the model were exact, instead of naming the refraction correction. Trap three: forgetting the ceiling and predicting a peak at 44 V. Each trap has cost real marks in real halls. Each is dodged by the same habit: state which number is the desk forecast and which is the bench read.' },
    { kind: 'terms', items: [ { term: 'elastic scattering', def: 'bouncing off without losing kinetic energy — the incoming and outgoing electrons carry the same energy, so the wavelength stays the same.' }, { term: 'single crystal', def: 'a solid whose atoms sit in one continuous orderly lattice, grown slowly; the 1925 accident made one in the target.' }, { term: 'glancing angle', def: 'the angle between the incoming ray and the crystal rows, measured at the rows; φ = 65° in the working register.' }, { term: 'detector angle', def: 'the angle between the incoming beam direction and the detector, measured from the beam; 50° at the spike.' }, { term: 'Bragg ceiling 2d', def: 'the largest wavelength first-order reflection can diffract; λ beyond 2d = 1.82 Å gives sinφ > 1, no solution.' }, { term: 'inner potential', def: 'the slight electric potential inside the metal that refracts electron waves by a few degrees — the named source of the 47.050° versus 50° model gap.' }, ] },
    { kind: 'para', text: 'The five-minute recap, then the bridge. A polished crystal diffracted a 54-volt electron beam. The prediction 1.668954 Å met the read 1.649480 Å within about 1.16 percent. The peak walked with voltage exactly as $1/\\sqrt{V}$ requires, and vanished below 45.408 volts where the wave outruns the rows. Foils made rings, atoms made beams, neutrons made an industry, and the microscope made it all a craft. The particle that J. J. Thomson weighed in 1897 became a wave his son diffracted in 1927.' },
    { kind: 'para', text: 'Now the bridge to what comes next. The wave behaviour cost something. If the electron is a wave, then pinning its position must squeeze the wave, and squeezing must cost precision in speed. Heisenberg made that cost exact in 1927, the same year as this experiment. The next lesson prices his pair of inequalities and lands the hydrogen ground state from nothing but the squeeze. Bring the wavelength arithmetic with you. You will use it the whole way.' },
    { kind: 'quiz', title: 'Quick check — the spike, the scan, the family', items: [
      { q: 'What did the 1925 liquid-air accident actually do to the nickel target?', options: ['It melted the detector arc', 'It doubled the beam energy', 'It grew large single crystals by slow cooling', 'It broke the vacuum chamber for good', 'It repolished the glass window'], answer: 2, explain: 'The spill oxidized the target; slow cooling then annealed it into large crystals. The beam energy, the vacuum and the detector were untouched, and the original mirror-like surface had shown no spike.' },
      { q: 'At 54 V the de Broglie prediction for the wavelength is closest to which value?', options: ['1.649480 Å', '1.668954 Å', '1.848907 Å', '3.324918 Å', '0.91 Å'], answer: 1, explain: 'λ = 12.264260/√54 = 1.668954 Å. The 1.649480 Å value is the Bragg read — the tempting swap. The 1.848907 Å value belongs to 44 V, and 3.324918 Å is the Bohr-orbit wavelength from lesson 5.1.' },
      { q: 'Why does the 44 V curve show no peak anywhere on the arc?', options: ['The detector was misaligned that day', 'The crystal lost its orderly rows', 'λ = 1.848907 Å exceeds 2d = 1.82 Å, so sinφ > 1 has no solution', 'The beam was too weak to register', 'Second-order reflection took over'], answer: 2, explain: 'Below the 45.408 V onset the wavelength outruns the Bragg ceiling: sinφ = λ/2d = 1.016, impossible. The crystal kept its rows and second order is even further from solvable, so a flat curve is the honest expectation.' },
      { q: 'The Nobel year shared by Davisson and G. P. Thomson for electron diffraction is:', options: ['1925', '1927', '1930', '1932', '1937'], answer: 4, explain: '1937: Davisson for reflection off a single crystal, G. P. Thomson for transmission rings through foils. 1927 is the experiment year, 1930 the Stern helium year, and 1925 the accident year.' },
      { q: 'The identity linking the detector angle θ to the glancing angle φ reads:', options: ['θ = 180° − 2φ', 'θ = 90° − φ', 'θ = 2φ', 'θ = 180° − φ', 'θ = 45° + φ'], answer: 0, explain: 'The incident and reflected rays leave the rows at equal angles, so the three turns φ + φ + θ close a straight line: θ = 180° − 2φ. With φ = 65° this puts the peak at the measured 50°.' },
    ] },
    { kind: 'exercises', title: 'Practice set — 15 questions', sets: [
      { level: 'L1', questions: [
        { q: 'In one sentence of your own, what does the 50-degree spike prove about electrons?', solution: ['Sol. Take the claim first: the spike is a coherent Bragg peak.', 'Now, only waves reflecting off ordered rows pile up collected current at one angle.', 'So, a particle-only bounce spreads evenly and predicts no spike at all.', 'answer: electrons carry a wave of about 1.65 Å, and the nickel rows diffract it.'], answer: 'electrons carry a wave of about 1.65 Å, and the nickel rows diffract it' },
        { q: 'Why was the accidental crystal better than the original target for this experiment?', solution: ['Sol. Compare the two targets: a polycrystal against a single crystal.', 'Now, a polycrystal mixes millions of random tilts, so its Bragg angles wash each other out.', 'So, the slow-cooled single crystal presents one orderly set of rows instead.', 'answer: one orderly lattice gives sharp constructive angles instead of a washed-out blur.'], answer: 'one orderly lattice gives sharp constructive angles instead of a washed-out blur' },
      ] },
      { level: 'L2', questions: [
        { q: 'Exam-style (NEET pattern): The nickel planes have effective spacing 0.91 Å and the glancing angle is 65°. Compute the reflected wavelength.', solution: ['Sol. Write Bragg for first order: λ = 2d·sinφ.', 'Now, substitute the register values: λ = 2 × 0.91 × sin65°.', 'So, sin65° = 0.906308, so λ = 1.820 × 0.906308.', 'Now, multiply: λ = 1.649480 Å.', 'answer: λ = 1.649480 Å, the Bragg read against the 1.668954 Å prediction (gap 1.16%).'], answer: 'λ = 1.649480 Å', figures: [{ caption: 'The Bragg triangle for this solution: two rows spaced 0.91 Å, the ray at φ = 65°, and the 2d·sinφ path difference', svg: m5BSF1() }] },
        { q: 'A detector reads 50° from the beam. Using the detector-angle identity, what glancing angle are the rows working at?', solution: ['Sol. Write the identity: θ = 180° − 2φ.', 'Now, rearrange for the turn: 2φ = 180° − 50° = 130°.', 'So, φ = 65°, half of 130°.', 'answer: φ = 65°, the working glancing angle of the Davisson-Germer cut.'], answer: 'φ = 65°' },
        { q: 'Exam-style (board pattern): State the honest size of the gap between the de Broglie prediction at 54 V and the Bragg read, and give one reason it cannot be zero.', solution: ['Sol. Take the two register numbers: prediction 1.668954 Å, read 1.649480 Å.', 'Now, form the gap: |1.668954 − 1.649480| ÷ 1.668954 = 0.0116.', 'So, the gap is about 1.16 percent.', 'Now, it cannot be zero because d = 0.91 Å and the cut angle are roundings, and the inner potential refracts the ray a few degrees.', 'answer: about 1.16 percent; the roundings and the crystal\'s inner potential keep it above zero.'], answer: 'about 1.16 percent' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the predicted wavelength at 59 V and check that a first-order Bragg solution exists.', solution: ['Sol. Apply the prediction law: λ = 12.264260/√59.', 'Now, √59 = 7.681146, so λ = 1.596671 Å.', 'So, check the ceiling: 1.596671 < 2d = 1.82, so sinφ = 0.8771 ≤ 1.', 'answer: λ = 1.596671 Å with sinφ = 0.8771 — a solution exists, so the peak appears.'], answer: 'λ = 1.596671 Å with sinφ = 0.8771' },
        { q: 'Exam-style (JEE Main pattern): Find the onset voltage below which the first-order peak cannot exist, using 2d = 1.82 Å.', solution: ['Sol. Set the limiting condition: λ = 2d = 1.82 Å.', 'Now, write the prediction law at the limit: 12.264260/√V = 1.82.', 'So, √V = 12.264260/1.82 = 6.738604.', 'Now, square it: V = 45.408 volts.', 'So, below this voltage sinφ = λ/2d > 1 and no angle can work.', 'answer: the onset is 45.408 V; 44 V sits below it, which is why its curve is flat.'], answer: 'the onset is 45.408 V', figures: [{ caption: 'The onset for this solution: the prediction hyperbola crossing the 2d = 1.82 Å ceiling at 45.408 V', svg: m5BSF2() }] },
        { q: 'Show that second-order reflection is impossible at 54 V.', solution: ['Sol. Second order needs sinφ₂ = nλ/2d with n = 2, that is sinφ₂ = λ/d.', 'Now, evaluate: λ/d = 1.668954/0.91 = 1.833887.', 'So, sinφ₂ = 1.833887 > 1, which no angle can deliver.', 'answer: sinφ₂ = 1.833887 exceeds 1, so no second-order peak exists at 54 V.'], answer: 'no second-order peak exists at 54 V' },
      ] },
      { level: 'L4', questions: [
        { q: 'The voltage is raised from 54 V to 64 V. Does the peak walk toward smaller or larger detector angles? Support the claim with both wavelengths.', solution: ['Sol. Take the two predictions: λ(54) = 1.668954 Å and λ(64) = 12.264260/8 = 1.533032 Å.', 'Now, the smaller wavelength gives the smaller sine: 1.533032/1.82 = 0.8423 against 0.9169.', 'So, φ drops from 66.49° to asin(0.8423) = 57.42°.', 'Now, run the identity: the detector angle 180° − 2φ rises from about 47° to about 65°.', 'So, the peak walks outward, to larger detector angles.', 'answer: outward — larger detector angles as V grows, because λ shrinks and φ drops with it.'], answer: 'outward, to larger detector angles' },
        { q: 'Exam-style (NEET pattern): An electron microscope runs at 100 kV. Give the honest relativistic wavelength and compare it with the naive read.', solution: ['Sol. Naive read first: λ = 12.264260/√100000 = 3.878299 pm.', 'Now, at 100 keV the electron is relativistic: pc = √(K² + 2K·mc²) = √(100² + 2×100×510.999) keV = 334.957 keV.', 'So, λ = hc/pc = 1239.841984 ÷ 334957 nm = 3.70144 pm.', 'Now, compare: 3.70144 pm against 3.878299 pm, about five percent shorter.', 'answer: λ = 3.70144 pm relativistic, against 3.878299 pm naive.'], answer: 'λ = 3.70144 pm relativistic' },
        { q: 'Convert the microscope design wavelength 3.70144 pm into a fraction of the optical diffraction limit 250 nm, and state the resolution message.', solution: ['Sol. Put both on one scale: λ = 3.70144 pm = 0.00370144 nm.', 'Now, divide: 250 ÷ 0.00370144 = 67548.', 'So, the electron wavelength is about 67500 times smaller than the optical limit.', 'Now, real lenses cap the practical gain near 0.1 nm, about 2500 times better than optics.', 'answer: the wavelength ratio is about 67500; the practical resolution gain is about 2500×.'], answer: 'wavelength ratio about 67500; practical gain about 2500×' },
      ] },
      { level: 'L5', questions: [
        { q: 'Exam-style (JEE Main pattern): An optical microscope resolves about 250 nm and an electron microscope about 0.1 nm. Price the ratio and explain where the extra headroom went.', solution: ['Sol. Write the practical ratio: 250 ÷ 0.1 = 2500.', 'Now, the wavelength itself would allow about 67500×, since λ = 3.70144 pm.', 'So, the gap between 2500 and 67500 is lens error, not wavelength.', 'Now, electron lenses are weak and aberrated, so the instrument stalls near 0.1 nm.', 'answer: about 2500× in practice; the rest of the headroom is lost to lens imperfections.'], answer: 'about 2500× in practice', figures: [{ caption: 'The resolution ladder for this solution: the optical limit beside the electron-microscope reach', svg: m5BSF3() }] },
        { q: 'Thermal neutrons at 300 K carry λ = 1.778856 Å. Why is that size so useful for crystallography?', solution: ['Sol. Compare with a lattice: atomic row spacings sit near 1 to 2 Å.', 'Now, diffraction is sharp exactly when λ ≈ d, which is the neutron case here.', 'So, the neutron wave wraps the lattice cleanly and yields strong Bragg patterns.', 'answer: λ = 1.778856 Å matches lattice spacings, so neutrons diffract sharply and map crystal structures.'], answer: 'λ = 1.778856 Å matches lattice spacings' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the detector-angle identity 180° − 2φ from the mirror rule at the rows.', solution: ['Sol. Draw the V: the beam descends to the rows and reflects at equal angles φ.', 'Now, the incident direction, the rows, and the outgoing direction form the turns of one triangle.', 'So, walking from the incoming ray to the outgoing ray turns through φ, then φ, then θ.', 'Now, a straight line of directions totals 180°, so φ + φ + θ = 180°.', 'So, θ = 180° − 2φ, which is the identity the apparatus uses.', 'answer: the identity follows from equal mirror angles closing a straight line of directions.'], answer: 'θ = 180° − 2φ' },
        { q: 'Explain why the liquid-air accident sharpened the beam pattern, in terms of tilts and wash-out.', solution: ['Sol. Before the accident the target was a polycrystal with millions of random tilts.', 'Now, each tilt would place its Bragg peak at a different detector angle.', 'So, the observed pattern averages over tilts and lands nearly flat.', 'Now, slow cooling grew large grains until one tilt dominated the surface region.', 'So, the average collapsed to one sharp spike at 50°.', 'answer: the accident replaced a wash-out of many tilts with one ordered lattice, and averaging gave way to a spike.'], answer: 'one ordered lattice instead of a wash-out of many tilts' },
      ] },
    ] },
  ],
}

/* solution-figure builders (compact, palette-only, halo'd) */
function m5BSF1(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the Bragg triangle with rows spaced 0.91 angstrom and the ray at sixty-five degrees" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Bpal.paper}"/>`
  s += `<line x1="40" y1="70" x2="280" y2="70" stroke="${m5Bpal.greenInk}" stroke-width="2.2"/>`
  s += `<line x1="40" y1="130" x2="280" y2="130" stroke="${m5Bpal.greenInk}" stroke-width="2.2"/>`
  s += m5Btxt(290, 104, 11, m5Bpal.ink, '0.91 Å', 'start')
  s += `<line x1="70" y1="170" x2="160" y2="70" stroke="${m5Bpal.tealInk}" stroke-width="2.2"/>`
  s += `<line x1="160" y1="70" x2="250" y2="170" stroke="${m5Bpal.tealInk}" stroke-width="2.2"/>`
  s += `<path d="M 200 70 A 40 40 0 0 1 177 106" fill="none" stroke="${m5Bpal.amber}" stroke-width="1.8"/>`
  s += m5Btxt(212, 62, 12, m5Bpal.ink, 'φ = 65°', 'start')
  s += m5Btxt(160, 44, 12, m5Bpal.red, 'path difference 2d sinφ')
  s += `</svg>`
  return s
}
function m5BSF2(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the prediction hyperbola crossing the 2d ceiling at 45.408 volts" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Bpal.paper}"/>`
  s += `<line x1="36" y1="156" x2="300" y2="156" stroke="${m5Bpal.ink}" stroke-width="1.8"/>`
  s += `<line x1="36" y1="156" x2="36" y2="24" stroke="${m5Bpal.ink}" stroke-width="1.8"/>`
  const xOn = 36 + (45.408 / 70) * 264
  s += `<rect x="36" y="24" width="${(xOn - 36).toFixed(1)}" height="132" fill="${m5Bpal.panel}" opacity="0.8"/>`
  const pts: string[] = []
  for (let v = 40; v <= 68; v += 4) {
    const lam = 12.26426 / Math.sqrt(v)
    pts.push(`${(36 + (v / 70) * 264).toFixed(1)} ${(156 - lam * 34).toFixed(1)}`)
  }
  s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${m5Bpal.orange}" stroke-width="2.4"/>`
  s += `<line x1="36" y1="${(156 - 1.82 * 34).toFixed(1)}" x2="300" y2="${(156 - 1.82 * 34).toFixed(1)}" stroke="${m5Bpal.greenInk}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  s += m5Btxt(296, 156 - 1.82 * 34 - 8, 11, m5Bpal.greenInk, '2d = 1.82 Å', 'end')
  s += `<circle cx="${xOn.toFixed(1)}" cy="${(156 - 1.82 * 34).toFixed(1)}" r="4" fill="${m5Bpal.red}"/>`
  s += m5Btxt(xOn + 4, 156 - 1.82 * 34 + 22, 11, m5Bpal.red, 'onset 45.408 V', 'start')
  s += `</svg>`
  return s
}
function m5BSF3(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the resolution ladder from 250 nanometres to 0.1 nanometres" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Bpal.paper}"/>`
  s += `<rect x="50" y="60" width="220" height="26" fill="${m5Bpal.teal}" opacity="0.85"/>`
  s += m5Btxt(160, 78, 12, m5Bpal.white, 'optical limit: 250 nm')
  s += `<rect x="50" y="110" width="4" height="26" fill="${m5Bpal.orange}"/>`
  s += m5Btxt(70, 128, 12, m5Bpal.ink, 'electron microscope: 0.1 nm', 'start')
  s += m5Btxt(160, 165, 12, m5Bpal.greenInk, 'practical gain: about 2500×')
  s += `</svg>`
  return s
}

export { lessonMod5B }

/* ==================================================================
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
  p.push(m5Ctxt(SX + 16, 250, 'the bright', 11.5, m5Cpal.amber, 'start', '700'))
  p.push(m5Ctxt(SX + 16, 266, 'central band', 11.5, m5Cpal.amber, 'start', '700'))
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

/* ==================================================================
/**
 * SEAT D — lesson 5.4 "Thought Experiments Priced" (id mod-thought-experiments,
 * export lessonMod5D). EXAM-GAP LANE RUN 65 whole-chapter swarm, modern-physics
 * ch.5 'Matter Waves and Uncertainty', part file for the orchestrator to
 * assemble into ch-05.ts. Written by the ORCHESTRATOR on the seat\'s staged
 * remains (v-mod5D.ts 40/40 GREEN, check_mod5D.ts staged) per the run-56..64
 * empty-twice ladder.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch05-wip/
 * pin_check_mod5.py (131/131 GREEN pre-prose) and recomputed by the staged
 * engine v-mod5D.ts — the engine wins over prose. The SEAT D register: the
 * gamma-ray microscope (d = lambda/(2 sin alpha), delta-p-x = (h/lambda) sin
 * alpha) at lambda = 10 pm and alpha = 60 deg gives d = 5.773503e-12 m,
 * delta-p-x = 5.738336e-23 kg.m/s and the product 3.3130351e-34 J.s = h/2
 * EXACTLY; at lambda = 1 pm the same alpha gives d = 5.773503e-13 m and
 * delta-p-x = 5.738336e-22 with the product IDENTICAL (the trade invariance);
 * the alpha dial at 10 pm: 30 deg -> d = 1.0e-11 m, 90 deg -> d = 5.0e-12 m;
 * the which-path kick ledger: a 500-nm photon carries p = 1.3252140e-27
 * kg.m/s = 0.2453 percent of a 1-eV electron\'s momentum (5.402748e-25), a
 * 10-pm photon carries 6.6260701e-23 = 122.656 times that momentum; h/2 =
 * 3.3130351e-34 J.s, hbar/2 = 5.2728591e-35 J.s; the years: the 1927 paper
 * (age 25), Solvay 1927, Jonsson 1961, Tonomura 1989.
 *
 * Quiz key [1,3,2,0,0] (probed FREE against the live shipped library;
 * pairwise Hamming >= 3 book-wide). Prerequisites: mod-uncertainty-pair
 * (assembles this run), mod-compton-kinematics (WRITTEN ch.4). Sources:
 * codata-2018, heisenberg-1927, openstax-up3-matter-waves, jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN engine-checked arithmetic on OUR OWN values; the
 * OpenStax ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — the 15 allowed hexes)   */
/* ------------------------------------------------------------------ */
const m5Dpal = {
  ink: '#1c1917',
  mid: '#65a30d',
  green: '#16a34a',
  greenInk: '#166534',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const m5Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

function m5Dtxt(x: number, y: number, size: number, fill: string, s: string, anchor = 'middle'): string {
  return `<text x="${x}" y="${y}" font-family="${m5Dfont}" font-size="${size}" fill="${fill}" stroke="#ffffff" stroke-width="3" paint-order="stroke" text-anchor="${anchor}">${s}</text>`
}

/* ------------------------------------------------------------------ */
/* figure builders                                                     */
/* ------------------------------------------------------------------ */

/** F1 — the gamma-ray microscope geometry (the geometry figure) */
function m5DFig1(): string {
  const w = 640, h = 360
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The gamma-ray microscope: an electron under the lens, the scattered photon cone of half angle sixty degrees, and the resolved spot of width d" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Dpal.paper}"/>`
  // the electron dot
  s += `<circle cx="230" cy="240" r="8" fill="${m5Dpal.red}"/>`
  s += m5Dtxt(230, 266, 12, m5Dpal.ink, 'the electron')
  // the objective (a lens arc above)
  s += `<path d="M 110 70 A 160 160 0 0 1 350 70" fill="none" stroke="${m5Dpal.greenInk}" stroke-width="3"/>`
  s += m5Dtxt(230, 52, 12, m5Dpal.greenInk, 'the objective lens')
  // photon cone from electron up to lens edges (half-angle 60 deg from vertical)
  s += `<line x1="230" y1="240" x2="110" y2="70" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="230" y1="240" x2="350" y2="70" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="230" y1="240" x2="230" y2="66" stroke="${m5Dpal.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  // alpha marks
  s += `<path d="M 230 190 A 50 50 0 0 0 191 197" fill="none" stroke="${m5Dpal.orange}" stroke-width="1.8"/>`
  s += m5Dtxt(198, 186, 13, m5Dpal.ink, 'α = 60°')
  s += `<path d="M 230 190 A 50 50 0 0 1 269 197" fill="none" stroke="${m5Dpal.orange}" stroke-width="1.8"/>`
  s += m5Dtxt(258, 186, 13, m5Dpal.ink, 'α')
  // photon in from the left (the gamma ray)
  s += `<line x1="60" y1="300" x2="222" y2="248" stroke="${m5Dpal.tealInk}" stroke-width="2.4"/>`
  s += m5Dtxt(64, 316, 12, m5Dpal.tealInk, 'γ-ray photon in', 'start')
  // resolved spot d
  s += `<line x1="180" y1="120" x2="280" y2="120" stroke="${m5Dpal.red}" stroke-width="2"/>`
  s += m5Dtxt(230, 110, 12, m5Dpal.red, 'resolves d = 5.77 pm')
  // result box
  s += `<rect x="400" y="200" width="220" height="72" fill="${m5Dpal.panel}" rx="6"/>`
  s += m5Dtxt(510, 226, 12, m5Dpal.greenInk, 'd = λ / (2 sin α)')
  s += m5Dtxt(510, 248, 12, m5Dpal.greenInk, 'Δpₓ = (h / λ) sin α')
  s += m5Dtxt(510, 264, 12, m5Dpal.red, 'd · Δpₓ = h/2, exactly')
  s += `</svg>`
  return s
}

/** F2 — the trade-invariance panel (the trade figure) */
function m5DFig2(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The trade invariance: ten picometre light and one picometre light both give the product h over two, sharper sight and harder kick" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w} " height="${h}" fill="${m5Dpal.paper}"/>`
  // row 1: 10 pm
  s += `<rect x="40" y="50" width="560" height="120" fill="${m5Dpal.panel}" rx="8"/>`
  s += m5Dtxt(70, 82, 13, m5Dpal.ink, 'λ = 10 pm', 'start')
  s += m5Dtxt(240, 82, 12, m5Dpal.tealInk, 'd = 5.773503e-12 m (sharp sight)', 'start')
  s += m5Dtxt(240, 104, 12, m5Dpal.tealInk, 'Δpₓ = 5.738336e-23 kg·m/s (soft kick)', 'start')
  s += m5Dtxt(70, 140, 13, m5Dpal.red, 'product = h/2 = 3.3130351e-34 J·s', 'start')
  // row 2: 1 pm
  s += `<rect x="40" y="190" width="560" height="120" fill="${m5Dpal.panel2}" rx="8"/>`
  s += m5Dtxt(70, 222, 13, m5Dpal.ink, 'λ = 1 pm', 'start')
  s += m5Dtxt(240, 222, 12, m5Dpal.greenInk, 'd = 5.773503e-13 m (10× sharper)', 'start')
  s += m5Dtxt(240, 244, 12, m5Dpal.greenInk, 'Δpₓ = 5.738336e-22 kg·m/s (10× harder)', 'start')
  s += m5Dtxt(70, 280, 13, m5Dpal.red, 'product = h/2, IDENTICAL', 'start')
  // the ceiling line
  s += `<line x1="40" y1="316" x2="600" y2="316" stroke="${m5Dpal.mid}" stroke-width="2"/>`
  s += m5Dtxt(320, 306, 12, m5Dpal.ink, 'the ceiling h/2 never moves')
  s += `</svg>`
  return s
}

/** F3 — the which-path ledger (the ledger figure) */
function m5DFig3(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The which-path ledger: soft five hundred nanometre light leaves the fringes alive, hard ten picometre light erases them" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Dpal.paper}"/>`
  // top row: soft light, fringes alive
  s += `<rect x="36" y="40" width="270" height="120" fill="${m5Dpal.panel}" rx="8"/>`
  s += m5Dtxt(171, 66, 12, m5Dpal.ink, '500 nm light: kick 0.2453%')
  // fringe pattern (bars)
  for (let i = 0; i < 7; i++) {
    s += `<rect x="${64 + i * 22}" y="86" width="10" height="${i % 2 === 0 ? 52 : 20}" fill="${m5Dpal.teal}"/>`
  }
  s += m5Dtxt(171, 152, 12, m5Dpal.tealInk, 'fringes live — but you see nothing')
  // bottom row: hard light, fringes dead
  s += `<rect x="330" y="40" width="270" height="120" fill="${m5Dpal.panel2}" rx="8"/>`
  s += m5Dtxt(465, 66, 12, m5Dpal.ink, '10 pm light: kick 122.656×')
  for (let i = 0; i < 7; i++) {
    s += `<rect x="${358 + i * 22}" y="86" width="10" height="14" fill="${m5Dpal.orange}"/>`
  }
  s += m5Dtxt(465, 152, 12, m5Dpal.red, 'path learned — fringes erased')
  // the axis of kick size
  s += `<line x1="36" y1="220" x2="600" y2="220" stroke="${m5Dpal.ink}" stroke-width="2"/>`
  s += m5Dtxt(320, 244, 12, m5Dpal.ink, 'the kick grows 50000× from left to right')
  s += `<circle cx="171" cy="220" r="6" fill="${m5Dpal.teal}"/>`
  s += `<circle cx="465" cy="220" r="6" fill="${m5Dpal.orange}"/>`
  s += m5Dtxt(171, 240, 11, m5Dpal.tealInk, '1.3252140e-27', )
  s += m5Dtxt(465, 240, 11, m5Dpal.orange, '6.6260701e-23')
  // honesty box
  s += `<rect x="80" y="272" width="480" height="44" fill="${m5Dpal.panel}" rx="6"/>`
  s += m5Dtxt(320, 292, 12, m5Dpal.greenInk, 'a 1-eV electron carries 5.402748e-25 kg·m/s —')
  s += m5Dtxt(320, 308, 12, m5Dpal.greenInk, 'the two kicks sit 0.0025 and 122.7 on its scale')
  s += `</svg>`
  return s
}

/** F4 — the single-electron build-up (the build-up figure) */
function m5DFig4(): string {
  const w = 640, h = 340
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="The build-up register: dots land one at a time until the fringe pattern emerges" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m5Dpal.paper}"/>`
  // three frames: few dots, many dots, the fringes
  const frames = [ { x: 50, n: 7, t: 'a few dots' }, { x: 250, n: 18, t: 'many dots' }, { x: 450, n: 0, t: 'the fringes' } ]
  for (const f of frames) {
    s += `<rect x="${f.x}" y="60" width="150" height="180" fill="${m5Dpal.panel}" rx="8"/>`
    if (f.n > 0) {
      let seed = 1
      for (let i = 0; i < f.n; i++) {
        seed = (seed * 48271) % 2147483647
        const rx = f.x + 12 + (seed % 126)
        seed = (seed * 48271) % 2147483647
        const ry = 72 + (seed % 156)
        s += `<circle cx="${rx}" cy="${ry}" r="3.4" fill="${m5Dpal.ink}"/>`
      }
    } else {
      for (let i = 0; i < 9; i++) {
        const hgt = i % 2 === 0 ? 120 : 44
        s += `<rect x="${f.x + 10 + i * 15}" y="${240 - hgt}" width="9" height="${hgt}" fill="${m5Dpal.teal}"/>`
      }
    }
    s += m5Dtxt(f.x + 75, 262, 12, m5Dpal.ink, f.t)
  }
  s += m5Dtxt(320, 300, 12, m5Dpal.greenInk, 'Jönsson 1961: fringes with electron beams')
  s += m5Dtxt(320, 320, 12, m5Dpal.greenInk, 'Tonomura 1989: one electron at a time, the same fringes')
  s += `</svg>`
  return s
}

const lessonMod5D: Lesson = {
  id: 'mod-thought-experiments',
  number: '5.4',
  title: 'Thought Experiments Priced',
  concepts: [
    'the gamma-ray microscope and its exact ceiling',
    'the trade invariance: sharper sight buys a harder kick',
    'the which-path ledger priced in momentum ratios',
    'complementarity read as arithmetic, not poetry',
    'the build-up register from Jönsson to Tonomura',
    'the chapter carry-out: three formulas that answer the exam',
  ],
  objectives: [
    'compute the microscope resolution d = λ/(2 sin α) and the kick Δpₓ = (h/λ) sin α',
    'show the product d·Δpₓ = h/2 exactly, at every wavelength and aperture',
    'price the which-path trade with the 0.2453 percent and 122.656× kick ratios',
    'state what Jönsson 1961 and Tonomura 1989 each demonstrated',
    'carry out the chapter: λ = h/p, the uncertainty pair, and the microscope ceiling',
  ],
  prerequisites: ['mod-uncertainty-pair', 'mod-compton-kinematics'],
  sources: ['codata-2018', 'heisenberg-1927', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: 'Heisenberg had a formula and a problem. The formula said position times momentum has a floor. The problem was belief: nobody could see why a careful measurement could not sneak under it. So he built an experiment no laboratory could ever run. He imagined the best microscope physics allows, loaded it with gamma rays, and pointed it at one electron. Then he priced every step in numbers. The floor survived, and worse for sneaks, it survived EXACTLY. This lesson runs his machine with you at the desk.' },
    { kind: 'para', text: 'Why a microscope? Because a microscope is the friendliest machine that TURNSTILEs sight against disturbance. Astronomers watch without touching; biologists watch through glass; but an electron is small enough that the watching light itself rearranges the scene. The microscope makes the conflict visible in one picture: the same cone that gathers your evidence shakes the witness. Heisenberg chose the one instrument where the price of seeing cannot be hidden under the bench.' },
    { kind: 'para', text: 'And why gamma rays? Because the electron is tiny. Visible light at 500 nm is useless for an atom-scale target: its wavelength dwarfs the detail by thousands of times. To SEE an electron at all, the light must reach X-ray or gamma-ray scales, which is exactly the regime where a single photon carries a fistful of momentum. The instrument of thought had to be violent because the target is small. The violence is the lesson, not a flaw of the design.' },
    { kind: 'heading', text: 'The Microscope Problem' },
    { kind: 'para', text: 'Start with what seeing requires. To catch an electron you must bounce something off it, because eyes and detectors eat light, not matter-waves. To distinguish two nearby points you need light of short wavelength: long waves slide past detail like slow tides over pebbles. The optics register states it plainly: the best resolvable separation is about half a wavelength, refined by the lens aperture into $d = \\lambda/(2\\sin\\alpha)$. Here α is the half-angle of the cone of light the lens can accept. Wide lens, small d. Narrow lens, blurry picture.' },
    { kind: 'para', text: 'The geometry figure below draws the whole machine: the electron at the focus, the photon bouncing into the objective cone, the half-angle α marked on both sides, and the resolved spot d at the top. Take a moment with the cone. The photon that reaches the lens may leave the electron deflected anywhere inside that cone. That single fact is the seed of the whole uncertainty principle, as the next paragraph shows.' },
    { kind: 'figure', caption: 'The geometry figure: the gamma-ray microscope with the electron at the focus, the photon cone of half-angle α = 60°, and the resolved spot d = 5.77 pm', svg: m5DFig1() },
    { kind: 'para', text: 'Now price the kick. The photon entering the lens carries momentum h over λ. When it scatters into the cone, its x-component can be anything between plus and minus h times sin α, over λ. Conservation says the electron receives whatever the photon loses. So the electron\'s x-momentum is smeared by about $\\Delta p_x = (h/\\lambda)\\sin\\alpha$. Multiply the two costs and watch them feed each other: d gives a factor λ over 2 sin α, the kick gives h sin α over λ. The λ cancels. The sin α cancels. What survives is h over 2.' },
    { kind: 'callout', tone: 'definition', title: 'The microscope ceiling', text: 'X is said to sit on the microscope ceiling when the product of the best resolvable position and the unavoidable momentum kick equals h/2 = 3.3130351 × 10⁻³⁴ J·s, whatever λ and α you choose. The ceiling is the uncertainty principle worn as hardware. In five-year-old words: the sharper you squeeze the picture, the harder the flash that takes it shoves the thing you are photographing.' },
    { kind: 'para', text: 'Where does each factor live? The sight d = λ/(2 sin α) is pure receiving optics: it belongs to the lens, the cone and the wavelength you chose. The kick Δpₓ = (h/λ) sin α is pure collision physics: it belongs to the photon and the cone again. One number sits on both sides of the trade. The aperture is the hinge: the same cone that collects your evidence also collects your disturbance. That is why the product, not either factor alone, is the honest quantity.' },
    { kind: 'para', text: 'Keep the magnitudes in view before any algebra. At λ = 10 pm the photon momentum is 6.6260701e-23 kg·m/s. The sight comes out 5.773503e-12 m — under a hundredth of an angstrom, a scale no optical tool ever touched. The kick comes out 5.738336e-23 kg·m/s. Both numbers are engine-pinned, and the engine multiplies them to h/2 = 3.3130351e-34 J·s without rounding room. When a derivation closes that tightly, you are reading arithmetic, not anecdote.' },
    { kind: 'derivation', title: 'The product d·Δpₓ, priced once for all', statement: 'Light of wavelength λ enters an objective of half-angle α. Compute the best resolution d and the momentum kick Δpₓ, then multiply.', steps: [ { label: 'The resolution', formula: 'd = \\frac{\\lambda}{2\\sin\\alpha}', explanation: 'The Rayleigh register for a cone-limited lens: shorter wavelength and wider cone both sharpen the spot.' }, { label: 'The kick', formula: '\\Delta p_x = \\frac{h}{\\lambda}\\sin\\alpha', explanation: 'The scattered photon may carry away any x-momentum inside the cone, so the electron is left owing exactly that spread.' }, { label: 'Multiply', formula: 'd \\cdot \\Delta p_x = \\frac{\\lambda}{2\\sin\\alpha} \\times \\frac{h\\sin\\alpha}{\\lambda} = \\frac{h}{2}', explanation: 'The wavelength cancels against itself and the aperture cancels against itself; nothing you choose survives the product.' }, { label: 'Check at the register point', formula: '(5.773503\\times10^{-12})(5.738336\\times10^{-23}) = 3.3130351\\times10^{-34}\\ \\text{J·s} = \\frac{h}{2}', explanation: 'At λ = 10 pm and α = 60° the engine reproduces the ceiling to every pinned digit.' } ], result: '$d \\cdot \\Delta p_x = h/2$ = 3.3130351 × 10⁻³⁴ J·s, exactly' },
    { kind: 'para', text: 'Feel the size of that claim. The ceiling is not approximately h over 2. It is h over 2 EXACTLY, because the cancellation inside the product is algebra, not measurement luck. No instrument refinement can slip under a number that algebra itself fixes. And notice the direction of comfort: the principle says the product is at least ħ over 2, which is h over 4π. The microscope cannot even reach its own ceiling, since h over 2 is bigger. Reality leaves you margin, but never immunity.' },
    { kind: 'heading', text: 'The Trade Invariance' },
    { kind: 'para', text: 'A clever reader now asks: why not shrink λ tenfold and have both sharp sight and small kick? Run the numbers and watch the trick fail. At λ = 1 pm with the same α = 60°, the resolution improves tenfold to d = 5.773503 × 10⁻¹³ m. But the photon is ten times hotter, so the kick grows tenfold to Δpₓ = 5.738336 × 10⁻²² kg·m/s. The product sits at the same h over 2. The trade figure below lays the two rows side by side so you can see the swap with your own eyes.' },
    { kind: 'figure', caption: 'The trade figure: at 10 pm and at 1 pm the sight sharpens tenfold and the kick hardens tenfold, while the product stays h/2 on both rows', svg: m5DFig2() },
    { kind: 'para', text: 'The aperture dials the same trade from the other side. Hold λ at 10 pm and narrow the lens to α = 30°: the resolution worsens to d = 1.0 × 10⁻¹¹ m, but the kick softens, since the cone accepts less x-momentum. Open the lens fully to α = 90°, the mathematical limit: the resolution reaches its best possible d = 5.0 × 10⁻¹² m, with the hardest kick. Every dial position is a different deal with the same banker. The banker never loses.' },
    { kind: 'example', title: 'The α-dial at 10 pm, three settings', steps: [ 'Sol. Write the two formulas: d = λ/(2 sin α) and Δpₓ = (h/λ) sin α.', 'Now, at α = 30°: sin 30° = 0.5, so d = 1.0e-11 m — blurry, gentle.', 'So, at α = 60°: sin 60° = 0.866025, so d = 5.773503e-12 m — the working register.', 'Now, at α = 90°: sin 90° = 1, so d = 5.0e-12 m — the sharpest possible sight at 10 pm.', 'So, multiply each pair and the product returns h/2 = 3.3130351e-34 J·s every time.', 'Hence the dial trades blur for kick and never touches the ceiling.' ], answer: 'd runs 1.0e-11, 5.773503e-12, 5.0e-12 m while the product stays h/2' },
    { kind: 'para', text: 'One honesty note before we spend this on the double slit. A real microscope cannot actually run α = 90°: the lens would have to wrap the electron from all sides at once. The 90-degree row is the mathematical edge of the formula, useful for knowing how much room the design has left. Engineering microscopes live at modest apertures, a few tens of degrees. The physics ceiling does not care where you live under it.' },
    { kind: 'heading', text: 'The Which-Path Ledger' },
    { kind: 'para', text: 'Now spend the microscope on the most famous question in quantum mechanics. Send electrons at a double slit. A wave passes both slits and draws fringes. But suppose you want to KNOW which slit each electron used, by watching. Watching means light. The ledger figure below prices the two obvious currencies of watching light, and the result is a clean fork with no third road.' },
    { kind: 'figure', caption: 'The ledger figure: 500-nm light carries a kick of 0.2453 percent of the electron momentum and leaves fringes; 10-pm light carries 122.656 times that momentum and erases them', svg: m5DFig3() },
    { kind: 'para', text: 'Price the soft row first. Visible light of 500 nm carries momentum p = 1.3252140 × 10⁻²⁷ kg·m/s. A 1-electron-volt electron carries 5.402748 × 10⁻²⁵ kg·m/s. The photon kick is therefore 0.2453 percent of the electron\'s own momentum — a shove so gentle the fringes survive untouched. But the same softness caps the sight: 500 nm cannot localize anything smaller than about its own wavelength, hundreds of times coarser than the slit spacing. You watch, and you see only a blur. Fringes live, knowledge dies.' },
    { kind: 'para', text: 'Price the hard row next. To resolve which slit, the light must be short enough to see the slit gap, say 10 pm. That photon carries 6.6260701 × 10⁻²³ kg·m/s of momentum: 122.656 times the electron\'s own. One bounce and the electron is kicked clean out of its careful wave step. The which-path information arrives, and the fringes are gone from the record. Knowledge lives, fringes die. There is no setting in between that buys both, and the microscope ceiling is the reason in one line.' },
    { kind: 'callout', tone: 'insight', title: 'Complementarity, priced', text: 'Bohr named the trade complementarity: path knowledge and interference are mutually exclusive, not because instruments are clumsy but because the product d·Δpₓ = h/2 forbids both at once. The ledger turns the slogan into arithmetic: 0.2453 percent versus 122.656, with nothing between. In five-year-old words: you can know where the dance steps land, or you can see the whole dance, but the same flash of light cannot sell you both tickets.' },
    { kind: 'heading', text: 'The Real Experiments' },
    { kind: 'para', text: 'Thought experiments earn trust when real benches chase them. Jönsson in 1961 built true electron double slits and photographed fringes, the interference of matter with no photons in the story. Tonomura in 1989 went further: his team sent electrons toward the slits ONE at a time, so faint that two electrons never overlapped. Each arrival was a single dot on the screen. Dot by dot, over thousands of arrivals, the fringes built themselves. The build-up figure shows the register: chaos thinning into order.' },
    { kind: 'figure', caption: 'The build-up figure: a few dots, many dots, and the fringes they grow into — the 1961 and 1989 register of electron interference', svg: m5DFig4() },
    { kind: 'para', text: 'Read the build-up honestly. Each single electron lands as a point particle: that is the particle face. No single arrival reveals where it will land: that is the wave face, a probability spread. The fringes appear only in the statistics of many arrivals, exactly where the wave math says they should. Nobody ever watched an electron go through one slit and still got fringes afterward, and now you know the price table that forbids it. The 1989 film is the uncertainty principle, recorded one dot at a time.' },
    { kind: 'para', text: 'The benches also answered an older worry. If waves built the fringes, did each electron interfere with OTHER electrons passing beside it? The one-at-a-time run settles that: with no second electron anywhere in the machine, the fringes still form. Each electron interferes with ITSELF, or more precisely with the range of its own futures. The phrase sounds strange; the arithmetic is the wave grammar of lesson 5.1 applied without mercy.' },
    { kind: 'para', text: 'Notice how the dots distribute. Dense bands where the wave amplitude is large, empty bands where it cancels. No dot ever lands in a dark band over a fair run, and no rule tells one dot where to go. The pattern is made of certainties about crowds and uncertainties about individuals. That is the shape of the quantum world in one picture, and the 1989 film captured it frame by frame.' },
    { kind: 'para', text: 'The debate behind these benches is worth one paragraph of history. At the Solvay Congress of 1927, Bohr and Einstein fought the meaning of all this in a famous duel of thought experiments. Einstein kept proposing ways to cheat the pair; Bohr kept showing, night after night, that each cheat tripped on the same ceiling. Heisenberg, 25 years old that year, watched his inequality become the grammar of the argument. The benches of 1961 and 1989 settled what argument could not: the ceiling holds.' },
    { kind: 'callout', tone: 'historical', title: 'The year 1927, three times over', text: 'In one year: Davisson and Germer diffract electrons off nickel; Heisenberg, aged 25, writes the uncertainty paper; Bohr and Einstein argue complementarity at Solvay. The chapter you are reading sits inside that twelve-month storm. Every number you have computed this chapter was first priced by someone in that storm, with the same arithmetic and worse coffee.' },
    { kind: 'para', text: 'History adds a human coda worth one minute. Einstein kept crafting escapes because he believed the description was incomplete, and the discipline of the debate sharpened both sides. The 1935 paper with Podolsky and Rosen pushed the argument further, into territory this survey honestly leaves to the deep books. What matters here is narrower and firmer: every escape proposed before the real benches arrived tripped on the ceiling you can now compute in three lines. Bohr won the exchanges not by poetic authority but by pricing each proposal against the same product d times the kick, and the price never came back under h over 2. The debate is a fine model of how physics argues: propose a machine, price it, and let the arithmetic vote.' },
    { kind: 'heading', text: 'The Register Table' },
    { kind: 'para', text: 'Before the carry-out, assemble the whole run in one table. A register you can read at a glance is worth ten paragraphs of recall, because exam questions never announce which dial they used. Each row below is one microscope setting: the wavelength, the aperture, the sight it buys, the kick it charges, and the product that both rows owe. Two settings are the worked register points and two are the aperture extremes at 10 pm. Every product column reads the same. That repetition IS the law.' },
    { kind: 'para', text: 'Read the table twice, once down the product column and once across the rows. Down, you see the invariance: four different bargains, one identical price. Across, you see the trade: whichever row sharpens the sight hardens the kick by the same factor. No third reading is possible. The table is the microscope ceiling drawn as a spreadsheet, and it is the fastest revision tool this chapter owns.' },
    { kind: 'table', caption: 'The microscope register: every setting pays the same h/2', head: ['λ', 'α', 'sight d (m)', 'kick Δpₓ (kg·m/s)', 'product (J·s)'], rows: [ ['10 pm', '60°', '5.773503e-12', '5.738336e-23', 'h/2 = 3.3130351e-34'], ['1 pm', '60°', '5.773503e-13', '5.738336e-22', 'h/2 = 3.3130351e-34'], ['10 pm', '30°', '1.0e-11', '3.3130351e-23', 'h/2 = 3.3130351e-34'], ['10 pm', '90°', '5.0e-12', '6.6260701e-23', 'h/2 = 3.3130351e-34'], ] },
    { kind: 'para', text: 'Two entries deserve a second look. The 90-degree row charges the hardest kick of the table, 6.6260701e-23 kg·m/s, because the cone accepts everything. The 30-degree row softens the kick to 3.3130351e-23 but blurs the sight to a hundred angstroms. Between those extremes sits the working register at 60 degrees, where the sight is hundredths of an angstrom and the kick is about 106 times the momentum of a 1-eV electron. Every real design lives somewhere on this ladder and nowhere below it.' },
    { kind: 'para', text: 'The table also settles a question students raise every year: does the KICK vary with the aperture? Yes — that is the one dial that moves. The PRODUCT never moves, and only the product is law. Quote both facts separately and you will never confuse them: the kick is a dial reading, the product is a constant. The next worked example runs one full row the long way, the way an exam wants it written.' },
    { kind: 'example', title: 'One full row the long way: 10 pm at 60 degrees', steps: [ 'Sol. Write the sight formula with the register values: d = λ/(2 sin α).', 'Now, substitute: d = 1.0e-11/(2 × 0.866025) = 5.773503e-12 m.', 'So, write the kick formula: Δpₓ = (h/λ) sin α.', 'Now, substitute: Δpₓ = 6.6260701e-23 × 0.866025 = 5.738336e-23 kg·m/s.', 'So, multiply: 5.773503e-12 × 5.738336e-23 = 3.3130351e-34 J·s.', 'Now, compare with h/2 = 3.31303505e-34: agreement to every printed digit.', 'Hence the row closes: sight 5.773503e-12 m, kick 5.738336e-23 kg·m/s, product exactly h/2.' ], answer: 'sight 5.773503e-12 m, kick 5.738336e-23 kg·m/s, product h/2' },
    { kind: 'para', text: 'Carry the table into the next section, because the carry-out set quotes its extremes. When the exam corner below asks for the microscope-arithmetic chain, the table already holds the response for two of its favourite dial settings. The worked example shows the written form. Everything after this point is packaging.' },
    { kind: 'heading', text: 'The Carry-Out Set' },
    { kind: 'para', text: 'The chapter closes by packing its three load-bearing formulas. First, the wave side: $\\lambda = h/p$, with the voltage face $\\lambda = 12.264260/\\sqrt{V}$ Å for electrons. Second, the price side: $\\Delta x \\Delta p \\ge h/4\\pi$, with the energy-time twin $\\Delta E \\Delta t \\ge h/4\\pi$. Third, the hardware side: $d = \\lambda/(2\\sin\\alpha)$ with the kick $(h/\\lambda)\\sin\\alpha$, whose product is the exact ceiling h over 2. Almost every exam question in this unit is one formula plus one honest sentence.' },
    { kind: 'para', text: 'Where does the road go from here? The next chapter turns to the nucleus: size, binding energy, the mass-defect ledger. The uncertainty arithmetic you just learned is the key that opens it, because the nucleus is the smallest box in nature and its floor energy is priced by exactly the squeeze you computed in lesson 5.3. After the nucleus come the semiconductors, then the survey\'s map of the deep books. The wave grammar you now own is the dialect every one of those rooms speaks.' },
    { kind: 'para', text: 'A last word on what uncertainty is NOT. It is not a confession that instruments are clumsy. It is not a promise that a cleverer probe will someday beat it. The ceiling is written in the wave grammar itself: squeeze the wave and you widen its momentum spread, by algebra, always. Heisenberg\'s microscope fails as a better camera and succeeds as the clearest teacher the principle ever had. The failure is the lesson.' },
    { kind: 'para', text: 'Take the chapter spirit with you. Every lesson here chose one small machine and priced it exactly: the thesis arithmetic, the nickel bench, the squeeze of a box, and now the microscope that cannot win. None of them needed our faith. Each needed a pencil, a bench, and the honesty to compare the two. The next chapter hands the same pencil to the nucleus, where the boxes get smaller and the prices get bigger.' },
    { kind: 'list', marker: 'roman', items: [ 'Write the sight formula: d = λ/(2 sin α).', 'Write the kick formula: Δpₓ = (h/λ) sin α.', 'Multiply and cancel: the product is h/2, whatever you dial.', 'Compare the kick with the electron\'s own momentum before promising fringes.', ] },
    { kind: 'para', text: 'Carry the formulas as tools, not trophies. Each one earns its place by answering a question you actually meet. The sight formula answers: how fine can this lens see? The kick formula answers: how much did the seeing cost? The ceiling formula answers: why can no upgrade beat the pair? Learn them as a set and every exam item in this unit becomes a one-line lookup.' },
    { kind: 'para', text: 'A word on the Rayleigh register before the cards. The factor of two in the sight formula is a lens convention: it comes from counting the cone edge and the centre as the two points a lens must still separate. Different books quote 0.61λ/sinα or λ/sinα for other definitions of barely resolved. The microscope ceiling survives all three conventions, because the product only needs the reciprocal pair to cancel. Quote the register your course uses, and state the ceiling in the same breath.' },
    { kind: 'formula', name: 'the microscope sight', latex: 'd = \\frac{\\lambda}{2\\sin\\alpha}', note: 'the Rayleigh register for a cone-limited objective' },
    { kind: 'para', text: 'Now watch the kick card in slow motion. The photon enters carrying h/λ of momentum. It may leave anywhere inside the cone, and the extreme x-components differ by 2(h/λ) sin α. Half that swing is the spread the electron inherits, and half of 2 is where the formula\'s single factor comes from. Nothing in the argument used quantum theory twice; it is momentum bookkeeping on a cone. The strangeness is not in the bookkeeping. It is that the bookkeeping has a floor at all.' },
    { kind: 'para', text: 'Students often ask why the kick is quoted as a spread and not a definite shove. Because the photon\'s exit direction is not known until it lands in the lens. Each possible exit donates a different recoil, and the lens accepts all of them. The electron therefore finishes the measurement with a RANGE of momenta, not one. A spread is exactly what Δpₓ names. One photon, one electron, and already the future holds several branches.' },
    { kind: 'formula', name: 'the microscope kick', latex: '\\Delta p_x = \\frac{h}{\\lambda}\\sin\\alpha', note: 'the x-momentum spread the cone forces on the electron' },
    { kind: 'para', text: 'The ceiling card is the one to memorize cold. Its value 3.3130351e-34 J·s is just h divided by two, but its status is everything: it is exact, dial-independent, and unreachable from below by any arrangement of lenses. When an exam asks why better gear cannot beat the pair, the ceiling card IS the whole response. Write the product, show the cancellation, and stop. Examiners read that chain in seconds and award it fully.' },
    { kind: 'para', text: 'Notice what the ceiling is NOT. It is not the uncertainty pair\'s floor; the pair quotes h/4π, which is smaller by 2π. The microscope is one particular machinery, and its ceiling sits higher than the universal floor. That gap is honest engineering headroom: sloppy instruments live far above both numbers, and the best imaginable instrument still stops at h/2. The pair tells you where the law sits; the microscope tells you where one device must stop.' },
    { kind: 'formula', name: 'the exact ceiling', latex: 'd \\cdot \\Delta p_x = \\frac{h}{2}', note: '3.3130351e-34 J·s — algebra, not instrumentation' },
    { kind: 'para', text: 'The equation block packs the whole argument into one line, and it is worth reading once symbol by symbol. The first fraction is the sight; the second is the kick; the product lands on h/2; and the chain closes by comparing that ceiling with the pair floor h/4π. Every symbol earned its place in the paragraphs above. An equation you can narrate is an equation you own.' },
    { kind: 'para', text: 'If you retain one calculation habit from this chapter, make it this cancellation check. Any time a problem multiplies a resolution by a momentum spread, look for the reciprocal pair. When λ meets 1/λ, and sin α meets 1/sin α, you are holding a ceiling result. The habit pays off across physics: the same structure returns in diffraction limits, in line widths, and in the nuclear squeeze of the next chapter.' },
    { kind: 'equation', latex: '\\frac{\\lambda}{2\\sin\\alpha} \\cdot \\frac{h\\sin\\alpha}{\\lambda} = \\frac{h}{2} \\ge \\frac{h}{4\\pi}', note: 'the microscope chain: every dial choice lands above the pair floor' },
    { kind: 'para', text: 'Time your work on this unit honestly. A microscope-arithmetic item should cost ninety seconds: two formula substitutions and one multiplication. A which-path concept item should cost one minute: name the two kick ratios and the trade they force. The students who lose marks on this unit almost always spend three minutes recomputing what the ceiling already settles. Trust the cancellation; spend the saved time on the essay sentence.' },
    { kind: 'para', text: 'One more exam habit pays for itself: carry units through the cancellation. The sight carries metres, the kick carries kg·m/s, and the product carries J·s, the unit of action. If your final product does not read joule-seconds, a factor has gone missing. Unit checks catch more arithmetic slips in this unit than any other trick, because the ceiling\'s unit is distinctive and impossible to fake.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'JEE Main asks this unit in two shapes: a microscope-arithmetic item (find d or Δpₓ at a given λ and α) and a concept item on why watching kills fringes. For the first, carry the two formula cards and cancel cleanly to h/2. For the second, quote the kick ratios: 0.2453 percent at 500 nm, 122.656 at 10 pm, against the 1-eV electron momentum 5.402748e-25 kg·m/s. Name Jönsson 1961 and Tonomura 1989 when asked for experimental evidence, and say complementarity in one priced sentence.' },
    { kind: 'para', text: 'The glossary below is short on purpose. Each term names a piece of the machine you have already run: the imagined instrument, the cone that both sees and disturbs, the knowledge that costs fringes, the trade that forbids both goods at once, the bench that filmed it, and the invariance that makes it law. Read them as labels for rooms you have walked, not as new material.' },
    { kind: 'para', text: 'If any term still feels foggy, return to its paragraph rather than rereading the definition. The gamma-ray microscope lives in the opening section, the cone in the geometry figure, the ledger in the third section, the build-up in the fourth. Definitions are signage; the paragraphs are the rooms. The flashcards the site builds from this block work best after the walk, and poorly before it.' },
    { kind: 'terms', items: [ { term: 'gamma-ray microscope', def: 'Heisenberg\'s imagined best microscope using short-wavelength photons — the thought experiment that prices the uncertainty pair as hardware.' }, { term: 'objective cone', def: 'the cone of scattered light a lens can accept, of half-angle α; it sets both the sight and the kick.' }, { term: 'which-path information', def: 'knowledge of which slit a particle used; buying it costs a momentum kick that erases interference.' }, { term: 'complementarity', def: 'Bohr\'s name for the mutual exclusivity of path knowledge and fringes, enforced by the exact product h/2.' }, { term: 'build-up experiment', def: 'an interference run with particles so scarce they arrive one at a time; the fringes emerge dot by dot, as Tonomura filmed in 1989.' }, { term: 'trade invariance', def: 'the product d·Δpₓ staying h/2 under every change of wavelength or aperture — the reason no dial beats the pair.' }, ] },
    { kind: 'para', text: 'Attempt the quiz with the book closed and the three formula cards in mind. Each item has one best response, and every wrong option is a real mistake someone has made in a real hall: the engineering excuse, the wrong dial value, the swapped ratio, the soft-light misread, the beam-strength confusion. The explanations under each item say why the tempting wrong ones fail, so read them even after a correct choice.' },
    { kind: 'para', text: 'A self-check on pace: the five items should take four minutes together. If any item runs long, the gap is a formula, not a mood — return to the card, re-derive the value at the register point (10 pm, 60 degrees), and the option usually picks itself. The quiz is rehearsal for the exercise set below, which runs the same skills at exam weight.' },
    { kind: 'quiz', title: 'Quick check — the ceiling, the trade, the ledger', items: [
      { q: 'Why can a microscope never beat the uncertainty pair, in one line?', options: ['Because lenses are ground imperfectly', 'Because d·Δpₓ = h/2 exactly, whatever λ and α you dial', 'Because photons slow down in glass', 'Because electrons repel each other', 'Because detectors heat up and add noise'], answer: 1, explain: 'The product of the sight d = λ/(2sinα) and the kick Δpₓ = (h/λ)sinα cancels both dials and leaves h/2 exactly — algebra, not engineering. Lens quality and detector noise sit on top of a ceiling that algebra fixes.' },
      { q: 'At λ = 10 pm and α = 60°, the best resolution d is:', options: ['5.0e-12 m', '1.0e-11 m', '5.773503e-12 m', '3.3130351e-12 m', '5.773503e-13 m'], answer: 3, explain: 'd = λ/(2 sin 60°) = 1.0e-11/(2 × 0.866025) = 5.773503e-12 m. The 5.0e-12 value is the α = 90° limit, 1.0e-11 is the α = 30° blur, and 5.773503e-13 belongs to λ = 1 pm.' },
      { q: 'A 10-pm photon scatters off a 1-eV electron. The momentum kick compared with the electron\'s own momentum is:', options: ['0.2453 percent — a gentle nudge', 'About equal', '122.656 times larger', 'Exactly zero at 60 degrees', '122.656 times smaller'], answer: 2, explain: 'The 10-pm photon carries 6.6260701e-23 kg·m/s against the electron\'s 5.402748e-25 — a factor 122.656. That is why such light learns the path but erases the fringes: the kick scrambles the wave step.' },
      { q: 'In the which-path ledger, 500-nm light leaves the fringes alive because:', options: ['It carries too little momentum to localize the electron (kick 0.2453%)', 'It passes through both slits itself', 'The electron absorbs it fully', 'It changes the slit spacing', 'It doubles the electron momentum'], answer: 0, explain: 'The 500-nm photon carries 1.3252140e-27 kg·m/s, only 0.2453 percent of the 1-eV electron momentum — too soft to disturb the wave step, but also too coarse (λ too long) to resolve the slit gap. Fringes live, knowledge dies.' },
      { q: 'Tonomura\'s 1989 build-up experiment showed that:', options: ['Each electron lands as a dot, yet the dots build fringes one at a time', 'Electrons repel each other into fringes', 'Fringes need bright beams to exist', 'The fringes appear only with light watching', 'Single electrons carry no wave'], answer: 0, explain: 'One electron at a time still built the fringe pattern over thousands of arrivals: each dot is the particle face, the statistics are the wave face. Jönsson\'s 1961 beams showed the same fringes first, and no light watching was involved.' },
    ] },
    { kind: 'para', text: 'The exercise set below runs fifteen questions across six levels, from one-line recall to a two-line rebuttal. Every solution is a full worked chain in the Cengage style, and three of them carry their own small diagrams. Work them with pencil before you open any solution. The levels climb gently: the first rows warm up the two formulas, the middle rows price the trade and the ledger, and the last rows argue with the ceiling itself.' },
    { kind: 'para', text: 'Treat the exam-style items as timed drills. They quote the register values you have already pinned, so no arithmetic surprises wait inside; the difficulty is only in choosing the right formula and naming the right consequence. When you finish, check your final lines against the engine-pinned decimals. A right method with a slipped decimal still loses the mark, and the decimals here are all printed for you to keep honest.' },
    { kind: 'exercises', title: 'Practice set — 15 questions', sets: [
      { level: 'L1', questions: [
        { q: 'In your own words, what does the exact ceiling d·Δpₓ = h/2 say about better cameras?', solution: ['Sol. State the claim: the ceiling is algebra, not lens craft.', 'Now, the sight and the kick cancel each other\'s dials exactly.', 'So, no choice of wavelength or aperture moves the product below h/2.', 'Hence answer: better cameras trade sight against kick forever; the ceiling never moves.'], answer: 'better cameras trade sight against kick forever; the ceiling never moves' },
        { q: 'What two things does the objective cone fix at once?', solution: ['Sol. Look at the two formulas: d = λ/(2 sin α) and Δpₓ = (h/λ) sin α.', 'Now, both carry the same α on opposite sides.', 'So, the cone sets how sharply you can see AND how hard the photon kicks.', 'Hence answer: the cone fixes the resolution and the momentum spread together.'], answer: 'the resolution and the momentum spread together' },
      ] },
      { level: 'L2', questions: [
        { q: 'Exam-style (JEE Main pattern): Compute d and Δpₓ for λ = 10 pm and α = 60°, and verify the product.', solution: ['Sol. Write the sight: d = λ/(2 sin α).', 'Now, sin 60° = 0.866025, so d = 1.0e-11/(2 × 0.866025) = 5.773503e-12 m.', 'So, write the kick: Δpₓ = (h/λ) sin α = 6.6260701e-23 × 0.866025.', 'Now, multiply out: Δpₓ = 5.738336e-23 kg·m/s.', 'So, the product is 5.773503e-12 × 5.738336e-23 = 3.3130351e-34 = h/2.', 'Hence answer: d = 5.773503e-12 m, Δpₓ = 5.738336e-23 kg·m/s, product h/2 exactly.'], answer: 'd = 5.773503e-12 m, Δpₓ = 5.738336e-23 kg·m/s, product h/2', figures: [{ caption: 'The microscope triangle for this solution: the cone half-angle 60°, the spot d, and the product h/2', svg: m5DSF1() }] },
        { q: 'At λ = 1 pm and α = 60°, recompute d and Δpₓ and confirm the trade invariance.', solution: ['Sol. Halve the wavelength: λ = 1 pm = 1.0e-12 m.', 'Now, the sight improves tenfold: d = 1.0e-12/(2 × 0.866025) = 5.773503e-13 m.', 'So, the photon momentum grows tenfold: h/λ = 6.6260701e-22 kg·m/s.', 'Now, the kick grows tenfold too: Δpₓ = 5.738336e-22 kg·m/s.', 'So, the product is unchanged at 3.3130351e-34 = h/2.', 'Hence answer: d = 5.773503e-13 m, Δpₓ = 5.738336e-22 kg·m/s, product h/2 — the trade holds.'], answer: 'd = 5.773503e-13 m, Δpₓ = 5.738336e-22 kg·m/s' },
        { q: 'Exam-style (NEET pattern): Why does the microscope ceiling use h/2 while the uncertainty pair quotes h/4π?', solution: ['Sol. Compare the two numbers: h/2 = 3.3130351e-34 and h/4π = 5.2728591e-35 J·s.', 'Now, h/2 is bigger than h/4π by the factor 2π.', 'So, the microscope cannot reach the pair floor; it stalls higher, at h/2.', 'Now, the pair is the universal minimum; the microscope is one particular machinery with its own, higher, exact ceiling.', 'Hence answer: the pair floor is h/4π; the microscope stalls exactly at the higher h/2, still above the floor.'], answer: 'the microscope stalls at h/2, above the h/4π floor' },
      ] },
      { level: 'L3', questions: [
        { q: 'Hold λ = 10 pm and narrow the lens to α = 30°. Compute the new sight and state what improved instead.', solution: ['Sol. Write the sight: d = 1.0e-11/(2 × 0.5).', 'Now, sin 30° = 0.5, so d = 1.0e-11 m — the sight worsens by 1.73×.', 'So, the kick softens: Δpₓ = 6.6260701e-23 × 0.5 = 3.3130351e-23 kg·m/s.', 'Hence answer: d = 1.0e-11 m with a softer kick 3.3130351e-23 — the same old trade, the other dial.'], answer: 'd = 1.0e-11 m, softer kick 3.3130351e-23 kg·m/s' },
        { q: 'Exam-style (board pattern): Show that α = 90° gives the best possible sight at 10 pm, and explain why real lenses cannot deliver it.', solution: ['Sol. Take the limit: sin 90° = 1.', 'Now, d = 1.0e-11/(2 × 1) = 5.0e-12 m — the smallest d the formula allows at 10 pm.', 'So, any smaller d needs a shorter wavelength, which raises the kick instead.', 'Now, a real lens cannot wrap the electron from all sides; the cone would need to close overhead.', 'So, engineering lives at modest apertures, a few tens of degrees.', 'Hence answer: the 90° sight is 5.0e-12 m; real lenses cannot close the cone overhead.'], answer: 'the 90° limit gives d = 5.0e-12 m', figures: [{ caption: 'The α-dial for this solution: the three settings 30°, 60°, 90° and their sights at 10 pm', svg: m5DSF2() }] },
        { q: 'A photon of wavelength λ scatters into the cone. Explain, in momentum words, why the electron\'s x-momentum becomes uncertain by (h/λ)·sin α.', solution: ['Sol. Track one photon: it enters with momentum h/λ and leaves somewhere inside the cone.', 'Now, the x-component of the outgoing photon ranges over ±(h/λ) sin α.', 'So, conservation hands the electron whatever the photon sheds: the same spread, mirrored.', 'Hence answer: the cone\'s x-reach is (h/λ) sin α, so that is exactly the electron\'s new spread.'], answer: 'the cone\'s x-reach is (h/λ) sin α' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the momentum of a 500-nm photon and of a 1-eV electron, and form the kick ratio.', solution: ['Sol. Photon first: p = h/λ = 6.62607015e-34/5.0e-7.', 'Now, p = 1.3252140e-27 kg·m/s.', 'So, the electron: p = √(2meK) = √(2 × 9.1093837015e-31 × 1.602176634e-19).', 'Now, p = 5.402748e-25 kg·m/s.', 'So, the ratio: 1.3252140e-27/5.402748e-25 = 0.002453.', 'Hence answer: the 500-nm kick is 0.2453 percent of the electron momentum — gentle.'], answer: '0.2453 percent', figures: [{ caption: 'The kick ledger for this solution: the photon momentum beside the electron momentum on one scale', svg: m5DSF3() }] },
        { q: 'Exam-style (JEE Main pattern): The same comparison at 10 pm. Compute the ratio and state its consequence for the double slit.', solution: ['Sol. Photon momentum: p = h/λ = 6.62607015e-34/1.0e-11.', 'Now, p = 6.6260701e-23 kg·m/s.', 'So, the ratio: 6.6260701e-23/5.402748e-25 = 122.656.', 'Now, a kick 122.656 times the electron\'s own momentum scrambles its wave step.', 'So, the which-path information arrives and the fringes vanish from the record.', 'Hence answer: 122.656× — the kick erases the fringes the moment the path is learned.'], answer: '122.656×; the fringes vanish' },
        { q: 'Exam-style (NEET pattern): An ambitious student proposes γ = 0.1 pm light to read the slits AND keep fringes, arguing the kick is spread over many collisions. Use the ceiling to rebut in two lines.', solution: ['Sol. Price the proposal: d = 5.773503e-14 m at α = 60° — sight far beyond need.', 'Now, the kick: Δpₓ = 5.738336e-21 kg·m/s, about 10600 times the electron momentum.', 'So, each collision shoves harder, not softer; spreading collisions spreads the same ceiling.', 'Now, the product stays h/2 at every dial, so no schedule of collisions cheats it.', 'Hence answer: shorter λ buys sharper sight and proportionally harder kicks; the ceiling rebuts it exactly.'], answer: 'the ceiling h/2 rebuts it at every dial setting' },
      ] },
      { level: 'L5', questions: [
        { q: 'State what Jönsson 1961 demonstrated and what Tonomura 1989 added, in one sentence each.', solution: ['Sol. Take 1961 first: true double slits for electrons, and photographed fringes.', 'Now, that showed matter interference with beams, no photons in the story.', 'So, take 1989: electrons sent one at a time, never overlapping.', 'Now, the dots still built the same fringes over thousands of arrivals.', 'Hence answer: Jönsson showed electron fringes with beams; Tonomura showed the fringes build one electron at a time.'], answer: 'Jönsson 1961: fringes; Tonomura 1989: one electron at a time' },
        { q: 'Quote the carry-out set: the three formulas of this chapter and the one sentence each answers.', solution: ['Sol. The wave side: λ = h/p, with λ = 12.264260/√V Å for electrons — it sizes the wave.', 'Now, the price side: Δx·Δp ≥ h/4π — it floors what you can know together.', 'So, the hardware side: d·Δpₓ = h/2 — it shows the floor as a machine.', 'Now, together they answer how big, how sure, and why no instrument escapes.', 'Hence answer: λ = h/p; Δx·Δp ≥ h/4π; d·Δpₓ = h/2 — size, floor, and the machine that proves it.'], answer: 'λ = h/p; Δx·Δp ≥ h/4π; d·Δpₓ = h/2' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the exact ceiling from the two formulas, showing why no choice of λ or α can move the product.', solution: ['Sol. Write both: d = λ/(2 sin α) and Δpₓ = (h/λ) sin α.', 'Now, multiply: the λ in the denominator of d meets the λ in the kick\'s numerator.', 'So, the sin α in the denominator meets the sin α in the numerator the same way.', 'Now, every dial cancels against its twin, leaving the bare constant h/2.', 'So, the product is algebra\'s prisoner, not engineering\'s.', 'Hence answer: d·Δpₓ = (λ/2 sin α)(h sin α/λ) = h/2, independent of every dial.'], answer: 'the product is h/2 for every dial setting' },
        { q: 'Explain why complementarity is a theorem here and not a mood: use the priced ledger, not adjectives.', solution: ['Sol. List the two goods: fringe visibility needs the wave step unbroken; path knowledge needs a photon of λ at most the slit gap.', 'Now, the sight condition forces λ small, which forces the photon momentum h/λ large.', 'So, the required kick is 122.656 times the electron momentum at 10 pm — the wave step is destroyed.', 'Now, soften the photon and the kick falls to 0.2453 percent, but λ grows too long to see the slits.', 'So, no wavelength serves both goods: the ledger has no middle row.', 'Hence answer: the two goods demand opposite wavelengths, priced at 0.2453 percent and 122.656× — a theorem, not a mood.'], answer: 'opposite wavelengths for the two goods; no middle row exists' },
      ] },
    ] },
  ],
}

/* solution-figure builders (compact, palette-only, halo\'d) */
function m5DSF1(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the microscope cone with half angle sixty degrees and the spot d" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Dpal.paper}"/>`
  s += `<circle cx="160" cy="150" r="6" fill="${m5Dpal.red}"/>`
  s += `<line x1="160" y1="150" x2="80" y2="40" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="160" y1="150" x2="240" y2="40" stroke="${m5Dpal.amber}" stroke-width="2"/>`
  s += `<line x1="160" y1="150" x2="160" y2="36" stroke="${m5Dpal.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  s += `<path d="M 160 110 A 40 40 0 0 0 134 118" fill="none" stroke="${m5Dpal.orange}" stroke-width="1.8"/>`
  s += m5Dtxt(112, 112, 11, m5Dpal.ink, 'α = 60°')
  s += m5Dtxt(160, 28, 12, m5Dpal.red, 'd = 5.773503e-12 m')
  s += m5Dtxt(268, 120, 11, m5Dpal.tealInk, 'Δpₓ = 5.738336e-23', 'start')
  s += m5Dtxt(160, 176, 11, m5Dpal.greenInk, 'product = h/2')
  s += `</svg>`
  return s
}
function m5DSF2(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the alpha dial with the three settings thirty, sixty and ninety degrees" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Dpal.paper}"/>`
  const rows: Array<[string, string]> = [['30°', 'd = 1.0e-11 m'], ['60°', 'd = 5.773503e-12 m'], ['90°', 'd = 5.0e-12 m (best)']]
  for (let i = 0; i < 3; i++) {
    const y = 40 + i * 46
    s += `<rect x="40" y="${y}" width="240" height="34" fill="${i === 2 ? m5Dpal.panel2 : m5Dpal.panel}" rx="6"/>`
    s += m5Dtxt(70, y + 22, 12, m5Dpal.ink, rows[i][0], 'start')
    s += m5Dtxt(120, y + 22, 12, i === 2 ? m5Dpal.red : m5Dpal.tealInk, rows[i][1], 'start')
  }
  s += m5Dtxt(160, 178, 11, m5Dpal.greenInk, 'the product stays h/2 on all three rows')
  s += `</svg>`
  return s
}
function m5DSF3(): string {
  let s = `<svg viewBox="0 0 320 190" role="img" aria-label="Solution diagram: the photon kick beside the electron momentum on one scale" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="320" height="190" fill="${m5Dpal.paper}"/>`
  s += `<rect x="40" y="46" width="1.4" height="26" fill="${m5Dpal.teal}"/>`
  s += m5Dtxt(60, 64, 11, m5Dpal.tealInk, '500 nm photon: 1.3252140e-27', 'start')
  s += `<rect x="40" y="92" width="240" height="26" fill="${m5Dpal.orange}"/>`
  s += m5Dtxt(60, 110, 11, m5Dpal.white, '10 pm photon: 6.6260701e-23', 'start')
  s += `<rect x="40" y="138" width="1.96" height="26" fill="${m5Dpal.ink}"/>`
  s += m5Dtxt(60, 156, 11, m5Dpal.ink, '1-eV electron: 5.402748e-25', 'start')
  s += `</svg>`
  return s
}

export { lessonMod5D }

export const chapter5: Chapter = {
  number: 5,
  slug: 'matter-waves-and-uncertainty',
  title: 'Matter Waves and Uncertainty',
  summary:
    'de Broglie\u2019s hypothesis and the wavelength arithmetic; Davisson-Germer as the electron-diffraction vindication; the Heisenberg pair of uncertainty relations read honestly \u2014 not as measurement noise but as nature\u2019s grammar; and the thought-experiments priced.',
  status: 'complete',
  lessons: [lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D],
}

