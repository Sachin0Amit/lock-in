import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT A — lesson 3.1 "Bohr's Rescue" (id mod-bohrs-rescue, export
 * lessonMod3A). EXAM-GAP LANE RUN 39 whole-chapter swarm, modern-physics
 * ch.3, part file for the orchestrator to assemble into ch-03.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch03-wip/
 * pin_check_mod3.py (148/148 GREEN, run BEFORE any prose): the Coulomb
 * register e²/(4πε₀) = 1.439965 MeV·fm and the head-on closest-approach
 * law d = Z₁Z₂·(1.439965 MeV·fm)/K; on gold (Z₁Z₂ = 158, numerator
 * 227.51 MeV·fm): d(5.5 MeV) = 41.37 fm, d(7.7 MeV) = 29.55 fm,
 * d(11.0 MeV) = 20.68 fm, D(5.5) = 2d = 82.73 fm; the NCERT leph204
 * honest cross-check (printed K = 1.2×10⁻¹² J, the rounding of
 * 1.2334×10⁻¹² J = 7.7 MeV, printed d = 3.0×10⁻¹⁴ m = 30 fm; ours
 * 29.55 fm) and the printed nuclear radius bound r < 30 fm; the
 * deflection law b(θ) = (D/2)·cot(θ/2) with b(90°) = 41.37 fm = d
 * (cot 45° = 1) and b(150°) = 11.09 fm; the large-angle rarity
 * (b90/1.5×10⁻¹⁰ m)² ≈ 7.6×10⁻⁸ — most alphas sail through undeviated;
 * d falls as 1/K. The classical spiral: closed-form collapse time
 * t = π·ε₀·c³·m_e²·a₀³/(k_e·e⁴) = 1.56×10⁻¹¹ s; a₀/v₁ = T₁/2π =
 * 2.41888×10⁻¹⁷ s (one radian of the ground orbit); t/T₁ = 1.02×10⁵
 * orbits; the collapsing orbit radiates at the revolution frequency —
 * a continuous sweep against the observed DISCRETE lines, the fatal
 * mismatch. Bohr's three postulates (1913): stable orbits; the ladder
 * L_n = n·ħ (m_e·r₃·v₃ = 3·ħ exactly); the frequency condition
 * h·ν = E_i − E_f. Thomson's plum-pudding named (1904); Rutherford 1911
 * (Geiger-Marsden 1909); Bohr in Rutherford's Manchester lab 1912.
 * Constants: a₀ = 5.29×10⁻¹¹ m, ħ = 1.054571817×10⁻³⁴ J·s,
 * m_e = 9.1093837015×10⁻³¹ kg, e = 1.602176634×10⁻¹⁹ C.
 *
 * Quiz key [4,1,2,0,4] (probed FREE against the live shipped library).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the NCERT/Rutherford ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the BOOK_FORMAT vivid table)          */
/* ------------------------------------------------------------------ */
const m3Apal = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — secondary labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // primary green ink — titles, emphasised labels
  lime: '#65a30d', // bright lime — formulas, values
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / negative verdict / the doomed classical path
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m3Afont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m3Ar = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m3A SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m3Asvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m3Atxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m3Apal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m3Apal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m3Ar(x)}" y="${m3Ar(y)}" font-family="${m3Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m3Aline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m3Apal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m3Ar(x1)}" y1="${m3Ar(y1)}" x2="${m3Ar(x2)}" y2="${m3Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m3Adot = (x: number, y: number, color = m3Apal.ink, r = 3.5): string =>
  `<circle cx="${m3Ar(x)}" cy="${m3Ar(y)}" r="${r}" fill="${color}"/>`

const m3Acircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m3Ar(cx)}" cy="${m3Ar(cy)}" r="${m3Ar(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m3Arect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${m3Ar(x)}" y="${m3Ar(y)}" width="${m3Ar(w)}" height="${m3Ar(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const m3Apoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m3Aarrow = (x1: number, y1: number, x2: number, y2: number, color = m3Apal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m3Aline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m3Ar(x2)},${m3Ar(y2)} ${m3Ar(bx + px * 4.5)},${m3Ar(by + py * 4.5)} ${m3Ar(bx - px * 4.5)},${m3Ar(by - py * 4.5)}" fill="${color}"/>`
}

/* a sine-wave photon trail (the wave packet that carries ONE quantum) */
const m3Awave = (x1: number, y: number, x2: number, amp: number, cycles: number, color: string, w = 2.2): string => {
  const pts: string[] = []
  const n = Math.max(24, Math.round(cycles * 12))
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y - amp * Math.sin((2 * Math.PI * cycles * i) / n)
    pts.push(`${m3Ar(x)},${m3Ar(yy)}`)
  }
  return m3Apoly(pts, color, w)
}

/* an inward exponential spiral r = r0·e^(−kφ) — the doomed classical orbit */
const m3Aspiral = (
  cx: number, cy: number, r0: number, k: number, turns: number, color: string, w = 2.4,
): string => {
  const A = turns * 2 * Math.PI
  const N = 300
  const pts: string[] = []
  for (let i = 0; i <= N; i++) {
    const phi = (i / N) * A
    const r = r0 * Math.exp(-k * phi)
    pts.push(`${m3Ar(cx + r * Math.cos(phi))},${m3Ar(cy - r * Math.sin(phi))}`)
  }
  return m3Apoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* m3A body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the two-model contrast: pudding vs nucleus */
const m3AFig1 = (): string => {
  const p: string[] = []
  // left panel: Thomson's plum pudding (1904)
  p.push(m3Atxt(215, 26, 'THOMSON, 1904: THE PLUM-PUDDING MODEL', 12.5, m3Apal.tealInk, 'middle', '700'))
  p.push(m3Acircle(215, 148, 86, m3Apal.green, 2.4, m3Apal.panel))
  p.push(m3Atxt(215, 88, 'electrons embedded like plums', 10.5, m3Apal.teal, 'middle'))
  for (const [ex, ey] of [[172, 118], [248, 132], [196, 186], [246, 178], [158, 158], [232, 108]] as Array<[number, number]>) {
    p.push(m3Adot(ex, ey, m3Apal.teal, 5))
  }
  p.push(m3Atxt(215, 252, 'positive charge fills the whole sphere', 11, m3Apal.mid, 'middle'))
  p.push(m3Atxt(215, 268, 'no point is special, no force is large', 10.5, m3Apal.mid, 'middle'))
  p.push(m3Aarrow(306, 132, 352, 122, m3Apal.amber, 1.8))
  p.push(m3Aarrow(306, 148, 356, 148, m3Apal.amber, 1.8))
  p.push(m3Aarrow(306, 164, 352, 174, m3Apal.amber, 1.8))
  p.push(m3Atxt(215, 292, 'prediction: many tiny nudges', 11.5, m3Apal.amber, 'middle', '700'))
  p.push(m3Atxt(215, 308, 'angles pile up small and fade smoothly', 10.5, m3Apal.mid, 'middle'))
  // right panel: Rutherford's nuclear model (1911)
  p.push(m3Atxt(645, 26, 'RUTHERFORD, 1911: THE NUCLEAR MODEL', 12.5, m3Apal.tealInk, 'middle', '700'))
  p.push(m3Acircle(645, 148, 92, m3Apal.grid, 1.6, 'none', '4 5'))
  p.push(m3Acircle(645, 148, 58, m3Apal.grid, 1.6, 'none', '4 5'))
  p.push(m3Adot(689, 111, m3Apal.teal, 5))
  p.push(m3Adot(562, 187, m3Apal.teal, 5))
  p.push(m3Adot(645, 148, m3Apal.orange, 7))
  p.push(m3Atxt(470, 190, 'electrons far outside', 10.5, m3Apal.teal, 'end'))
  p.push(m3Apoly(['498,200', '600,186', '612,170', '636,155'], m3Apal.amber, 2.2))
  p.push(m3Aarrow(640, 144, 556, 84, m3Apal.red, 2.2))
  p.push(m3Atxt(548, 72, 'a rare rebound', 10, m3Apal.red, 'middle'))
  p.push(m3Atxt(672, 90, 'nucleus: the whole + charge', 10.5, m3Apal.orange, 'start'))
  p.push(m3Atxt(672, 106, 'packed inside ~10⁻¹⁴ m', 10.5, m3Apal.orange, 'start'))
  p.push(m3Atxt(645, 252, 'the atom: ~10⁻¹⁰ m across — mostly empty', 10.5, m3Apal.mid, 'middle'))
  p.push(m3Atxt(645, 268, 'prediction: rare huge kicks', 11.5, m3Apal.amber, 'middle', '700'))
  p.push(m3Atxt(645, 284, 'one close aim does it all', 10.5, m3Apal.mid, 'middle'))
  return m3Asvg(860, 330, 'Two rival atoms: Thomson 1904 diffuse plum pudding versus Rutherford 1911 concentrated nucleus, with their alpha-scattering predictions', p)
}

/* body figure 2 — the alpha-trajectory map by impact parameter */
const m3AFig2 = (): string => {
  const p: string[] = []
  // the head-on axis (light) and the beams
  p.push(m3Aline(100, 190, 830, 190, m3Apal.grid, 1.2, '2 6'))
  // head-on: b -> 0, 180-degree U-turn at d
  p.push(m3Aarrow(60, 190, 632, 190, m3Apal.red, 2.4))
  p.push(m3Apoly(['632,190', '640,187'], m3Apal.red, 2.4))
  p.push(m3Aarrow(636, 184, 120, 184, m3Apal.red, 2.2, '6 5'))
  p.push(m3Atxt(330, 208, 'b → 0: head-on — 180° U-turn at d = 41.37 fm', 11.5, m3Apal.red, 'middle', '700'))
  // 150-degree rebound: b = 11.09 fm (16 px above the axis — to scale against d)
  p.push(m3Apoly(['60,174', '600,172', '642,158'], m3Apal.amber, 2.2))
  p.push(m3Aarrow(642, 158, 532, 94, m3Apal.amber, 2.2))
  p.push(m3Atxt(520, 76, 'b = 11.09 fm: 150° rebound', 11, m3Apal.amber, 'end', '700'))
  // 90-degree bend: b = 41.37 fm (60 px above the axis — to scale against d)
  p.push(m3Apoly(['60,130', '590,126', '640,100'], m3Apal.orange, 2.2))
  p.push(m3Aarrow(640, 100, 656, 36, m3Apal.orange, 2.2))
  p.push(m3Atxt(668, 40, 'b = 41.37 fm: 90° bend', 11, m3Apal.orange, 'start', '700'))
  // large b: undeviated
  p.push(m3Aarrow(60, 108, 838, 108, m3Apal.teal, 2.2))
  p.push(m3Atxt(430, 96, 'b ≫ d: sails through, undeviated', 11, m3Apal.teal, 'middle', '700'))
  // one wider beam below the axis, small downward bend
  p.push(m3Apoly(['60,224', '560,228', '620,244'], m3Apal.mid, 1.8))
  p.push(m3Aarrow(620, 244, 638, 252, m3Apal.mid, 1.8))
  p.push(m3Atxt(300, 248, 'wider aim: smaller bend', 10.5, m3Apal.mid, 'middle'))
  // the nucleus, the dashed turnaround circle (radius d — no trajectory crosses it) and the d bracket
  p.push(m3Acircle(700, 190, 60, m3Apal.grid, 1.4, 'none', '5 5'))
  p.push(m3Adot(700, 190, m3Apal.orange, 7))
  p.push(m3Atxt(700, 170, 'gold nucleus (Z = 79)', 11.5, m3Apal.tealInk, 'middle', '700'))
  p.push(m3Aline(640, 196, 640, 290, m3Apal.amber, 1.4, '4 4'))
  p.push(m3Aline(640, 296, 700, 296, m3Apal.amber, 1.6))
  p.push(m3Aline(640, 292, 640, 300, m3Apal.amber, 1.6))
  p.push(m3Aline(700, 292, 700, 300, m3Apal.amber, 1.6))
  p.push(m3Atxt(670, 314, 'd(5.5 MeV) = 41.37 fm (the dashed circle)', 11, m3Apal.amber, 'middle', '700'))
  // scale note
  p.push(m3Atxt(430, 356, 'schematic, not to scale: atomic scale ~10⁻¹⁰ m, nuclear neighbourhood ~10⁻¹⁴ m — about a 5000× zoom', 10.5, m3Apal.mid, 'middle'))
  return m3Asvg(860, 380, 'Alpha trajectories by impact parameter: head-on U-turn at 41.37 fm, 41.37 fm offset bends 90 degrees, 11.09 fm offset rebounds 150 degrees, wide offsets sail through', p)
}

/* body figure 3 — the classical spiral collapse */
const m3AFig3 = (): string => {
  const p: string[] = []
  // the spiral: each turn shrinks by a factor e^(−0.066·2π) ≈ 0.66
  p.push(m3Aspiral(250, 185, 118, 0.066, 6.5, m3Apal.red, 2.4))
  p.push(m3Adot(368, 185, m3Apal.red, 5))
  p.push(m3Adot(250, 185, m3Apal.teal, 4))
  p.push(m3Atxt(380, 178, 'the electron spirals in', 11, m3Apal.red, 'start', '700'))
  // radiated light leaving the orbit
  p.push(m3Aarrow(300, 110, 390, 58, m3Apal.amber, 1.8, '4 4'))
  p.push(m3Atxt(398, 52, 'radiated light', 10.5, m3Apal.amber, 'start'))
  p.push(m3Aarrow(200, 262, 118, 308, m3Apal.amber, 1.8, '4 4'))
  p.push(m3Aarrow(330, 250, 415, 296, m3Apal.amber, 1.8, '4 4'))
  // the right-hand annotations
  p.push(m3Atxt(560, 96, 'radius shrinks every lap', 11.5, m3Apal.red, 'start', '700'))
  p.push(m3Atxt(560, 116, 'the orbit radiates at its revolution', 11, m3Apal.mid, 'start'))
  p.push(m3Atxt(560, 132, 'frequency — which sweeps continuously', 11, m3Apal.mid, 'start'))
  p.push(m3Atxt(560, 148, '→ the light is a smooth smear', 11, m3Apal.orange, 'start', '700'))
  p.push(m3Atxt(560, 176, 'the collapse clock', 11.5, m3Apal.tealInk, 'start', '700'))
  p.push(m3Atxt(560, 196, 't = 1.56×10⁻¹¹ s', 12, m3Apal.greenInk, 'start', '700'))
  p.push(m3Atxt(560, 214, '≈ 1.02×10⁵ orbits at T₁ = 1.52×10⁻¹⁶ s', 11, m3Apal.mid, 'start'))
  p.push(m3Atxt(560, 232, 'the classical atom: gone in ~15 ps', 11, m3Apal.red, 'start'))
  // the verdict line
  p.push(m3Atxt(400, 340, 'classical verdict: a continuous smear — but gases print discrete lines', 11.5, m3Apal.tealInk, 'middle', '700'))
  return m3Asvg(800, 360, 'The classical spiral collapse: an orbiting electron radiates, loses energy and winds into the nucleus in 1.56×10⁻¹¹ seconds, about 1.02×10⁵ orbits', p)
}

/* body figure 4 — Bohr's rescue: the ladder and one photon on a jump */
const m3AFig4 = (): string => {
  const p: string[] = []
  // the three ladder orbits
  p.push(m3Acircle(300, 195, 52, m3Apal.teal, 2.2))
  p.push(m3Acircle(300, 195, 92, m3Apal.teal, 2.2))
  p.push(m3Acircle(300, 195, 132, m3Apal.teal, 2.2))
  p.push(m3Adot(300, 195, m3Apal.orange, 7))
  p.push(m3Atxt(300, 180, 'nucleus', 11, m3Apal.mid, 'middle'))
  // orbit labels on the left
  p.push(m3Atxt(228, 199, 'n = 1', 10.5, m3Apal.tealInk, 'middle'))
  p.push(m3Atxt(188, 199, 'n = 2', 10.5, m3Apal.tealInk, 'middle'))
  p.push(m3Atxt(148, 199, 'n = 3', 10.5, m3Apal.tealInk, 'middle'))
  // the L = n·hbar chips with leader ticks
  p.push(m3Arect(58, 46, 84, 24, m3Apal.panel, m3Apal.sep, 1.6))
  p.push(m3Atxt(100, 62, 'L₃ = 3·ħ', 11, m3Apal.tealInk, 'middle', '700'))
  p.push(m3Aline(142, 58, 243, 77, m3Apal.amber, 1.4))
  p.push(m3Arect(58, 78, 84, 24, m3Apal.panel, m3Apal.sep, 1.6))
  p.push(m3Atxt(100, 94, 'L₂ = 2·ħ', 11, m3Apal.tealInk, 'middle', '700'))
  p.push(m3Aline(142, 90, 263, 110, m3Apal.amber, 1.4))
  p.push(m3Arect(58, 110, 84, 24, m3Apal.panel, m3Apal.sep, 1.6))
  p.push(m3Atxt(100, 126, 'L₁ = 1·ħ', 11, m3Apal.tealInk, 'middle', '700'))
  p.push(m3Aline(142, 122, 272, 150, m3Apal.amber, 1.4))
  // the electron on rung 3 and the jump to rung 2
  p.push(m3Adot(424, 150, m3Apal.teal, 6))
  p.push(m3Atxt(436, 146, 'electron', 10.5, m3Apal.teal, 'start'))
  p.push(m3Aarrow(424, 150, 388, 162, m3Apal.teal, 2.2, '5 4'))
  p.push(m3Atxt(438, 166, 'the jump', 10.5, m3Apal.tealInk, 'start'))
  // the photon wave leaving with the gap energy
  p.push(m3Awave(460, 108, 606, 9, 5, m3Apal.orange, 2.2))
  p.push(m3Aarrow(606, 108, 642, 108, m3Apal.orange, 2.2))
  p.push(m3Atxt(550, 84, 'one photon out', 11, m3Apal.orange, 'middle', '700'))
  p.push(m3Atxt(550, 132, 'h·ν = E₃ − E₂', 11.5, m3Apal.greenInk, 'middle', '700'))
  // the three postulates, one line each
  p.push(m3Atxt(490, 224, '(i) ride an orbit: no radiation — stability', 11, m3Apal.mid, 'start'))
  p.push(m3Atxt(490, 242, '(ii) the ladder L = n·ħ picks the orbits', 11, m3Apal.mid, 'start'))
  p.push(m3Atxt(490, 260, '(iii) light only on a jump: h·ν = E_i − E_f', 11, m3Apal.mid, 'start'))
  p.push(m3Atxt(490, 284, 'the jump lands on a rung — one sharp ν,', 11, m3Apal.greenInk, 'start'))
  p.push(m3Atxt(490, 300, 'one sharp colour: the discrete spectrum', 11, m3Apal.greenInk, 'start'))
  p.push(m3Atxt(300, 352, 'riding an orbit: no light — jumping: one photon', 11, m3Apal.mid, 'middle'))
  return m3Asvg(820, 380, "Bohr's rescue: allowed ladder orbits L = n·hbar, no radiation while riding, one photon h·nu = E3 − E2 emitted on a jump", p)
}

/* ------------------------------------------------------------------ */
/* m3A solution figures (compact diagrams inside exercise solutions)   */
/* ------------------------------------------------------------------ */

/* solution figure — the b-geometry for the 90-degree companion */
const m3ASolB = (): string => {
  const p: string[] = []
  p.push(m3Apoly(['30,55', '280,52'], m3Apal.amber, 2.2))
  p.push(m3Aarrow(280, 52, 324, 26, m3Apal.amber, 2.2))
  p.push(m3Aline(280, 52, 330, 53, m3Apal.grid, 1.4, '3 4'))
  p.push(m3Adot(330, 95, m3Apal.orange, 6))
  p.push(m3Aline(330, 95, 330, 55, m3Apal.teal, 1.6, '4 4'))
  p.push(m3Atxt(338, 80, 'b = 41.37 fm', 10.5, m3Apal.amber, 'start', '700'))
  p.push(m3Atxt(332, 22, '90° out', 10.5, m3Apal.tealInk, 'start'))
  p.push(m3Atxt(34, 42, '5.5 MeV alpha in', 10.5, m3Apal.mid, 'start'))
  return m3Asvg(420, 170, 'The impact-parameter geometry: the incoming line misses the nucleus by 41.37 fm and the alpha leaves at 90 degrees', p)
}

/* solution figure — the collapse clock for the orbit census */
const m3ASolClock = (): string => {
  const p: string[] = []
  p.push(m3Aspiral(110, 88, 55, 0.0745, 5, m3Apal.red, 2.2))
  p.push(m3Aline(230, 120, 380, 120, m3Apal.amber, 1.6))
  p.push(m3Aline(230, 114, 230, 126, m3Apal.amber, 1.6))
  p.push(m3Aline(380, 114, 380, 126, m3Apal.amber, 1.6))
  p.push(m3Atxt(305, 106, 'T₁ = 1.52×10⁻¹⁶ s per orbit', 10, m3Apal.mid, 'middle'))
  p.push(m3Atxt(305, 140, '× 1.02×10⁵ orbits', 11, m3Apal.greenInk, 'middle', '700'))
  p.push(m3Atxt(305, 158, '= collapse at 1.56×10⁻¹¹ s', 10.5, m3Apal.red, 'middle'))
  return m3Asvg(420, 170, 'The collapse clock: 1.02×10⁵ orbits of period 1.52×10⁻¹⁶ s end at 1.56×10⁻¹¹ s', p)
}

/* solution figure — the 150-degree rebound trajectory */
const m3ASol150 = (): string => {
  const p: string[] = []
  p.push(m3Apoly(['30,112', '270,110', '306,94'], m3Apal.amber, 2.2))
  p.push(m3Aarrow(306, 94, 204, 38, m3Apal.amber, 2.2))
  p.push(m3Adot(320, 100, m3Apal.orange, 6))
  p.push(m3Aline(320, 100, 320, 112, m3Apal.teal, 1.6, '4 4'))
  p.push(m3Atxt(328, 118, 'b = 11.09 fm', 10, m3Apal.amber, 'start', '700'))
  p.push(m3Atxt(256, 26, '150° rebound', 10.5, m3Apal.amber, 'middle', '700'))
  p.push(m3Atxt(34, 100, 'alpha in (5.5 MeV)', 10.5, m3Apal.mid, 'start'))
  return m3Asvg(420, 180, 'The 150-degree rebound: an impact parameter of 11.09 fm produces the extreme back-bend', p)
}

/* solution figure — the two area discs for the rarity refinement (drawn
   to scale against each other: 41.37/11.09 = 3.73)                    */
const m3ASolDiscs = (): string => {
  const p: string[] = []
  p.push(m3Acircle(210, 108, 62, m3Apal.orange, 2.2, m3Apal.panel2))
  p.push(m3Acircle(210, 108, 17, m3Apal.red, 2.2, m3Apal.panel))
  p.push(m3Adot(210, 108, m3Apal.orange, 4))
  p.push(m3Atxt(210, 30, 'the beyond-90° disc: b = 41.37 fm', 11, m3Apal.orange, 'middle', '700'))
  p.push(m3Aline(224, 119, 254, 146, m3Apal.red, 1.4))
  p.push(m3Atxt(258, 146, 'beyond 150°:', 10.5, m3Apal.red, 'start', '700'))
  p.push(m3Atxt(258, 162, 'b = 11.09 fm', 10.5, m3Apal.red, 'start'))
  p.push(m3Atxt(210, 186, 'drawn to scale: the 150° core is 13.9× emptier than the 90° disc', 10.5, m3Apal.mid, 'middle'))
  return m3Asvg(420, 200, 'Two nested area discs drawn to scale: the beyond-150-degree core of radius 11.09 fm inside the beyond-90-degree disc of radius 41.37 fm', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonMod3A: Lesson = {
  id: 'mod-bohrs-rescue',
  number: '3.1',
  title: "Bohr's Rescue",
  concepts: [
    'distance of closest approach',
    'impact parameter',
    'Rutherford scattering',
    'the classical spiral collapse',
    "Bohr's three postulates",
    'the angular-momentum ladder L = n·ħ',
    'the frequency condition h·ν = E_i − E_f',
  ],
  objectives: [
    'reproduce the head-on distance of closest approach d = Z₁Z₂·(1.439965 MeV·fm)/K and evaluate it for any alpha energy on gold',
    'read the Rutherford deflection law b(θ) = (D/2)·cot(θ/2) and find the impact parameter that buys a demanded deflection angle',
    'quantify the large-angle rarity: show why most alphas sail through undeviated while a few in 100 million rebound',
    'run the classical collapse ledger t = 1.56×10⁻¹¹ s ≈ 1.02×10⁵ orbits and state the continuous-versus-discrete mismatch',
    "state Bohr's three postulates, verify the angular-momentum identity on rung n = 3, and say what each postulate buys",
    'name what the rescue defers — the why of the ladder — and where the story goes next',
  ],
  prerequisites: ['mod-the-classical-failure', 'mod-einsteins-equation', 'mod-photons-have-momentum'],
  sources: ['ncert-class12-atoms', 'rutherford-1911', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Chapter 1 broke the classical theory of light, and chapter 2 armed the repair with the photon: light delivers energy in quanta, and it carries momentum besides. This lesson turns the crisis from light to matter. By 1910 alpha particles had been fired at thin metal foils, and the way they scattered said something outrageous: the atom's positive charge is not spread through its volume but packed into a core thousands of times smaller than the atom itself. Yet classical physics, applied honestly to that core, destroys the atom in a picosecond-scale flash and paints the spectrum the wrong kind of light entirely — so the nuclear discovery demands a rescue, and the rescue is this lesson's subject." },
    { kind: 'para', text: "The road runs in four stages. First, the two rival models of the atom — Thomson's diffuse pudding and Rutherford's point-like nucleus — and the scattering experiment that chose between them. Second, the distance of closest approach: our own arithmetic of how deep an alpha can dig toward a gold nucleus, at three energies, with the impact-parameter law that converts offsets into angles. Third, the two classical failures: the spiral collapse, with its 1.56×10⁻¹¹ s death clock, and the continuous-versus-discrete mismatch that no orbital frequency can paper over. Fourth, Bohr's three postulates of 1913 — stability, the angular-momentum ladder L = n·ħ, and the frequency condition — and an honest account of what they buy and what they defer." },

    { kind: 'heading', text: 'Two Rival Models of the Atom' },
    { kind: 'para', text: "A model of the atom must first say where the positive charge lives, because the alpha particles that probe atoms are themselves positively charged and will be pushed by whatever positive charge they meet. The first serious model is said to be the plum-pudding model, proposed by J. J. Thomson in 1904: the atom is a sphere of positive charge with the electrons embedded in it like plums in a pudding, electrically neutral overall and roughly the size chemistry demands — an atomic radius of order 1.5×10⁻¹⁰ m. In Thomson's picture the positive charge is everywhere and nowhere in particular; there is no special centre to aim at, and no place where the force on a passing alpha could grow large." },
    { kind: 'para', text: "What does this model predict when an alpha passes through such a sphere? The repulsive force on the alpha grows as it enters, peaks somewhere inside, and fades as it leaves — a gentle, nearly symmetric push. For example, a single traversal might bend an alpha by a fraction of a degree, and only a rare conspiracy of many atoms in a row could accumulate a large angle. The predicted scattering is therefore a smooth avalanche of small deflections: most alphas nearly straight, the counts falling steadily as the angle grows, and deflections beyond 90° essentially impossible in a thin foil. Figure 1 shows both models and their predictions side by side." },
    { kind: 'figure', caption: "The two rivals: Thomson's 1904 plum pudding spreads the positive charge through the whole atomic sphere, so every pass delivers only a tiny nudge; Rutherford's 1911 nuclear model concentrates it in a point-like core, so one rare close aim delivers a huge kick. The nucleus dot is drawn enormously enlarged — the real atom is thousands of times wider than the core.", svg: m3AFig1() },
    { kind: 'para', text: "Notice what the electrons are doing in this contest: almost nothing. The alpha is far heavier than any electron it meets, so electron collisions barely change its heading; the deflections that matter are forced by the positive charge alone. In the pudding the positive charge is diffuse — the alpha never meets more than a gentle gradient of it — so the model's ceiling on any single-event deflection is low. That ceiling is precisely what the experiment tested, and precisely what failed: the large angles observed in 1909 cannot be accumulated small nudges, because the counts at large angles were far too many for any conspiracy of tiny ones." },
    { kind: 'para', text: "Geiger and Marsden, working in Rutherford's Manchester laboratory in 1909, counted scattered alphas from thin gold foil by the flashes each one made on a zinc-sulphide screen. Most alphas passed through with barely a scratch, as a smooth-avalanche picture would want; but a small fraction came out at angles beyond 90°, and a few nearly reversed course. Rutherford's reaction, recalled in his famous remark, was that it was as absurd as if you fired a shell at tissue paper and it came back and hit you. In 1911 he drew the only conclusion the data allow: the positive charge and nearly all the mass sit in a nucleus so small that an alpha can approach to within a few tens of fermi of it and feel the full concentrated force at once." },
    { kind: 'para', text: "The nuclear model of the atom is said to be the picture in which all the positive charge and essentially all the mass of the atom are concentrated in a minute central nucleus, with the electrons occupying the vast empty space around it at the atomic scale. The scattering data even set the nucleus's size directly. An alpha that rebounds must have run head-on into the concentrated charge, stopped at its distance of closest approach, and returned under pure Coulomb repulsion — and since 7.7 MeV alphas do rebound, the positive charge must be packed inside a radius smaller than that turnaround distance, about 30 fm. The nucleus is thus some 5000 times smaller than the atom it anchors, and the emptiness census of the next section shows what that means for the alpha counts." },
    { kind: 'callout', tone: 'historical', title: 'From pudding to rescue, 1904-1913', text: "Thomson named his diffuse model in 1904; Geiger and Marsden counted the large-angle alphas in 1909; Rutherford drew the nuclear conclusion in 1911. The rescue's author arrived by way of Manchester: Niels Bohr studied in Rutherford's laboratory in 1912, wrestled with the instability of the new nuclear atom, and published the three postulates in 1913. Every element of this lesson's drama — the model named, the data counted, the conclusion drawn, the repair proposed — is on the NCERT class-12 'Atoms' ground and the original papers; the arithmetic below is our own." },
    { kind: 'terms', items: [
      { term: 'Plum-pudding model', def: "Thomson's 1904 picture of the atom: a sphere of positive charge with electrons embedded through its volume. Predicts only small-angle alpha scattering — the model the 1909 counting experiment destroyed." },
      { term: 'Nuclear model', def: "Rutherford's 1911 picture: all positive charge and nearly all mass in a tiny nucleus (for gold, smaller than about 30 fm), electrons far outside. Classically unstable — the gap this lesson's rescue fills." },
      { term: 'Impact parameter', def: "The perpendicular offset b between an alpha's incoming line of flight and the nucleus's centre. Small b means a close approach and a large deflection; the head-on shot has b = 0." },
      { term: 'Distance of closest approach', def: "For the head-on shot, the separation d at which the alpha's kinetic energy has been entirely converted into electrical potential energy and the alpha momentarily stops. On gold, d = 227.51 MeV·fm divided by the kinetic energy." },
    ] },

    { kind: 'heading', text: 'The Distance of Closest Approach' },
    { kind: 'para', text: "Take the most violent encounter the foil can offer: an alpha aimed dead at the centre of a gold nucleus, impact parameter zero. The Coulomb repulsion decelerates it, the speed falls to zero at some separation, and the alpha returns along its own path — the 180° backscatter of the counting experiment. Energy conservation pins that turning point exactly: the alpha arrives with kinetic energy K and leaves with the same K, so at the turnaround the whole of K is stored as electrical potential energy of the two charges. The derivation below turns that bookkeeping into a one-division formula, and everything else in the scattering register is that formula applied." },
    { kind: 'derivation', title: 'The head-on distance of closest approach', statement: 'An alpha of charge +2e and kinetic energy K is fired straight at a gold nucleus of charge +79e. Find the separation d at which it momentarily stops, using energy conservation alone.', steps: [
      { label: 'Energy conservation at the turnaround', formula: 'K = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{(2e)(79e)}{d}', explanation: 'At the turning point the speed is zero, so the entire kinetic energy has been converted into Coulomb potential energy of the alpha charge 2e and the nuclear charge 79e, separated by d.' },
      { label: 'Insert the pinned Coulomb register', formula: 'K = \\frac{(2 \\times 79) \\times 1.439965\\ \\text{MeV}\\cdot\\text{fm}}{d}', explanation: 'The constant e²/(4πε₀) = 1.439965 MeV·fm carries the units, and the charge product is Z₁Z₂ = 2 × 79 = 158, so the numerator is 158 × 1.439965 = 227.51 MeV·fm.' },
      { label: 'Solve for d', formula: 'd = \\frac{Z_1 Z_2 \\times 1.439965\\ \\text{MeV}\\cdot\\text{fm}}{K}', explanation: 'One division: the deeper the alpha digs, the larger the potential energy it must bank, so the turnaround separation falls in direct inverse proportion to K — the 1/K law, read straight off the algebra.' },
    ], result: 'd = Z₁Z₂ × 1.439965 MeV·fm / K — on gold the numerator is 227.51 MeV·fm, and d comes out in fm when K is in MeV.' },
    { kind: 'para', text: "The formula is a machine for turning energies into distances, and this lesson runs it in two worlds. World A is the classic 5.5 MeV alpha: d = 227.51/5.5 = 41.37 fm. World B is the 7.7 MeV alpha of the standard worked example: d = 227.51/7.7 = 29.55 fm. Because the turnaround separation is inversely proportional to K, the faster alpha always digs deeper — double the energy, half the distance — and the full turnaround span of the head-on symmetry is D = 2d, which is 82.73 fm in world A. Illustration 1 runs the complete ledger for the 5.5 MeV world, including the angular companion that the 90° counting window needs." },
    { kind: 'para', text: "Why these two worlds? The 5.5 MeV alpha is the natural teaching energy — a round number that the counting experiments worked with and every examination paper recycles — while the 7.7 MeV alpha is the energy of the standard textbook worked example, where the arithmetic is printed rounded and our register can sharpen it. Holding both worlds side by side keeps the honesty visible: same nucleus, same Coulomb register, one division each, and the ratio of the answers is forced to be the ratio of the energies inverted. When a table below adds a third world at 11.0 MeV, nothing new is invoked — the same numerator divided by a bigger number, and the 1/K law does the rest." },
    { kind: 'example', title: 'Closest approach and the 90° companion: a 5.5 MeV alpha on gold (Z = 79)', steps: [
      'Sol. Split the head-on turnaround from its angular companion.',
      'Take the numerator: Z₁·Z₂ = 2 × 79 = 158, and 158 × 1.439965 MeV·fm = 227.51 MeV·fm.',
      'Now, the head-on turnaround: d = 227.51/5.5 = 41.37 fm — the alpha stops 41.37 fm from the centre and returns.',
      'Now, the companion: D = 2d = 82.73 fm, and the deflection law is b(θ) = (D/2)·cot(θ/2) = 41.37·cot(θ/2) fm.',
      'Check the 90° case: cot(45°) = 1, so b(90°) = 41.37 fm — an alpha that misses by exactly the head-on distance leaves at a right angle.',
      'Hence d = 41.37 fm and b(90°) = 41.37 fm: one number doing two jobs — the depth of the U-turn and the offset that buys a 90° bend.',
    ], answer: 'd = 41.37 fm; D = 2d = 82.73 fm; b(90°) = 41.37 fm' },
    { kind: 'para', text: "Not every alpha runs head-on: most are aimed with some offset, and that offset — the impact parameter b — decides the deflection angle θ. For a repulsive inverse-square force the two are locked together by the deflection law of the equation below: b(θ) = (D/2)·cot(θ/2), where D = 2d is the head-on turnaround span at the same energy. Check the law against its extremes: b → 0 forces cot(θ/2) → 0, so θ → 180° — the head-on U-turn, as required; and b → ∞ gives cot(θ/2) → ∞, so θ → 0 — the untouched pass. In the 5.5 MeV world, an alpha aimed b = 41.37 fm from the centre — exactly d — bends by 90°, and one aimed b = 11.09 fm bends by 150°, since cot(75°) = 0.2679 and 41.37 × 0.2679 = 11.09." },
    { kind: 'equation', latex: 'b(\\theta) = \\frac{D}{2}\\,\\cot\\frac{\\theta}{2}, \\qquad D = 2d', note: 'the Rutherford deflection law for a repulsive inverse-square force: b is the impact parameter, θ the deflection angle, D = 2d the head-on turnaround span; b(90°) = d because cot 45° = 1.' },
    { kind: 'para', text: "Now the emptiness census — our own arithmetic, and the quantitative heart of the scattering story. An alpha is deflected beyond 90° only if it is aimed within b(90°) = 41.37 fm = 4.137×10⁻¹⁴ m of the head-on line. The foil presents one atom per area of order (1.5×10⁻¹⁰ m)², so the fraction of alphas in the beyond-90° window is at most the ratio of the two disc areas, (4.137×10⁻¹⁴/1.5×10⁻¹⁰)² = (2.758×10⁻⁴)² ≈ 7.6×10⁻⁸ — about 8 alphas in every 100 million. That is precisely the observed pattern: most alphas sail through undeviated while a vanishing minority rebound. And it is impossible in Thomson's diffuse pudding, where no single encounter can deliver more than a nudge. Figure 2 maps all four aims on one diagram." },
    { kind: 'figure', caption: 'The scatter map at 5.5 MeV on gold: the head-on aim (b → 0) returns along a 180° U-turn from d = 41.37 fm; an offset of b = 41.37 fm grazes the turnaround circle and exits at 90°; b = 11.09 fm still rebounds at 150°; every wider aim sails through. Impact-parameter offsets are drawn to scale against d.', svg: m3AFig2() },
    { kind: 'table', caption: 'Our own scattering register on gold (Z₁Z₂ = 158, numerator 227.51 MeV·fm): the head-on turnaround depth and the 90° offset at three energies', head: ['alpha energy K', 'd (fm)', 'b(90°) (fm)', 'verdict'], rows: [
      ['5.5 MeV', '41.37', '41.37', 'the U-turn happens well outside the r < 30 fm nuclear bound — pure Coulomb physics, no nuclear force needed'],
      ['7.7 MeV', '29.55', '29.55', 'grazes the printed 30 fm scale — still pure Coulomb; the NCERT rounding of this same world prints 30 fm'],
      ['11.0 MeV', '20.68', '20.68', 'digs inside the bound — doubling 5.5 MeV halves d, the 1/K law at work'],
    ] },
    { kind: 'para', text: "Read the table down its columns and the physics falls out in rows. The two numeric columns are identical in every row because b(90°) = d at any energy — the cotangent of 45° is 1, so the right-angle window always sits at the head-on turnaround depth. The verdict column hardens as K grows: at 5.5 MeV the probe never comes within the nuclear bound, at 7.7 MeV it just grazes the printed scale, and at 11.0 MeV it digs a third of the way inside — yet in all three rows the return is accounted for by Coulomb repulsion alone. Large-angle scattering, in other words, is Coulomb physics right up to the edge of the register, which is exactly why Rutherford could use it to measure the nucleus instead of merely complaining about it." },
    { kind: 'callout', tone: 'insight', title: 'The honest cross-check: 29.55 fm and the printed 30 fm', text: "The standard class-12 worked example converts the 7.7 MeV alpha to K = 1.2×10⁻¹² J and prints d = 3.0×10⁻¹⁴ m = 30 fm. That printed energy is a two-figure rounding of 1.2334×10⁻¹² J — exactly our 7.7 MeV world — and our unrounded register gives d = 29.55 fm, which rounds to the same 30 fm. Cross-checks like this are how a self-contained register stays honest: same physics, sharper digits. The same counting sets the nuclear size: since 7.7 MeV alphas return under pure Coulomb repulsion, the gold nucleus's positive charge lies inside r < 30 fm — the printed bound — and the nucleus is at least 5000 times smaller than the atom it anchors." },
    { kind: 'para', text: "So the nucleus earned its keep: it explained the counts, set a size bound, and survived the cross-checks. And then, applied honestly, classical physics destroyed it. The electron orbiting the nucleus is an accelerating charge, and nineteenth-century electrodynamics is merciless about accelerating charges: they radiate. Two failures follow, and both are matters of arithmetic — one kills the atom's lifetime, the other kills its spectrum." },

    { kind: 'heading', text: 'The Two Classical Failures' },
    { kind: 'para', text: "Failure one is a bookkeeping death. The classical spiral collapse is said to be the process in which an orbiting electron, forced by electrodynamics to radiate at every turn, loses energy continuously, so the orbit radius shrinks lap after lap and the electron spirals into the nucleus. Nothing in the classical rules halts the leak: radiation is demanded at every instant of the motion, the energy that leaves has to come from somewhere, and the only reservoir available is the orbit itself. The illustration below states the closed-form collapse time and verifies the numbers — no integration is taught here, the whole integral having been pre-collapsed into one expression that we simply check." },
    { kind: 'example', title: 'The collapse clock: how long does the classical atom survive?', steps: [
      'Sol. Split the closed form from the numbers.',
      "Take the closed form: combining the radiation ledger of an accelerated charge with the circular-orbit mechanics gives the collapse time in one line, t = π·ε₀·c³·m_e²·a₀³/(k_e·e⁴) — the full spiral integral already evaluated, quoted here and verified numerically below.",
      'Now, insert the pinned constants: m_e = 9.1093837015×10⁻³¹ kg, e = 1.602176634×10⁻¹⁹ C and a₀ = 5.29×10⁻¹¹ m, with the SI constants of electrostatics and light — the expression evaluates to 1.56×10⁻¹¹ s.',
      'Now, the orbit census: one radian of the ground orbit costs a₀/v₁ = T₁/(2π) = 2.41888×10⁻¹⁷ s, so the full period is T₁ = 2π × 2.41888×10⁻¹⁷ = 1.52×10⁻¹⁶ s.',
      'Check: t/T₁ = 1.56×10⁻¹¹/1.52×10⁻¹⁶ = 1.02×10⁵ orbits — a hundred thousand laps and the electron is gone.',
      'Hence the classical atom collapses in 1.56×10⁻¹¹ s ≈ 1.02×10⁵ orbits: matter is impossible without a rescue.',
    ], answer: 't = 1.56×10⁻¹¹ s ≈ 1.02×10⁵ orbits of period T₁ = 1.52×10⁻¹⁶ s — collapse in about 15 picoseconds' },
    { kind: 'figure', caption: 'The classical spiral: the orbit radius shrinks every lap as the radiating electron bleeds energy, and the whole collapse is over in t = 1.56×10⁻¹¹ s — about 1.02×10⁵ orbits. While it dies, the orbit radiates at its revolution frequency, so the emitted light sweeps continuously — never the sharp lines spectra actually show.', svg: m3AFig3() },
    { kind: 'para', text: "Failure two is the mismatch that survives even a generous reading of the ledger, and Figure 3 already shows it in its verdict line. As the spiral tightens, the electron's revolution frequency rises continuously, and the collapsing orbit radiates at that instantaneous revolution frequency — so the emitted light sweeps smoothly through every frequency between the start and the end of the collapse. A continuous smear is what classical physics predicts. A collection of sharp discrete lines, each at its own fixed frequency with nothing between them, is what every laboratory spectrometer shows when the light comes from a gas discharge. No tuning of the classical picture removes the clash: the radiated frequency is welded to a mechanical motion, and the mechanical motions of a collapsing orbit simply are not discrete." },
    { kind: 'para', text: "The mismatch is quantitative, not cosmetic. A smear has intensity at every frequency; a line spectrum has intensity at almost none, concentrated into features narrower than the spacing between them. No widening, no averaging over many atoms, no superposition of many collapsing electrons converts one distribution into the other — the two pictures differ in kind, not in calibration. So the nuclear atom fails twice at once: matter evaporates on a 10⁻¹¹ s clock, and even the dying light is the wrong kind. Any rescue must therefore do two jobs simultaneously — forbid the energy leak, and make the emitted frequencies discrete — and it must do both without giving up the nucleus that the scattering data had just earned." },
    { kind: 'callout', tone: 'warn', title: 'The revolution frequency is not the spectral frequency', text: "It is tempting to hope the observed lines are the electron's orbital frequencies. They cannot be: the classical orbital frequency changes continuously as the orbit decays, so it paints a smear, never lines. Bohr's third postulate deliberately abandons the tie between radiated frequency and orbital motion — the light's frequency is set by an energy difference h·ν = E_i − E_f, not by any revolution rate. Keep the two frequencies apart in your head; examination questions in this chapter test precisely this distinction." },

    { kind: 'heading', text: "Bohr's Rescue: the Three Postulates" },
    { kind: 'para', text: "In 1912 Niels Bohr — a visitor in Rutherford's own Manchester laboratory, wrestling daily with the impossible nucleus — decided the failures were not details but a verdict: the classical radiation rule must not apply inside the atom. His 1913 paper rebuilds the atom on three postulates, stated plainly and used without apology. Each postulate is a rule the classical theory refuses; together they are the minimum machinery that buys stability and a discrete spectrum at the same time. Learn them verbatim: everything in the next three lessons is arithmetic performed on these three sentences." },
    { kind: 'list', marker: 'roman', items: [
      "the stationary-orbit postulate: the electron is allowed to move in certain orbits without radiating, although classical electrodynamics demands radiation from any accelerating charge. Stability is postulated, not derived.",
      "the angular-momentum ladder: the allowed orbits are exactly those for which the orbital angular momentum L = m_e·r·v is a whole number of ħ — L = n·ħ with n = 1, 2, 3, … — and no orbit exists between the rungs.",
      "the frequency condition: light is emitted (or absorbed) only when the electron jumps between two allowed orbits, and the photon obeys h·ν = E_i − E_f — the energy gap of the jump, in one lump.",
    ] },
    { kind: 'para', text: "The ladder's arithmetic is worth doing once, slowly, because the examiner's favourite question is a direct rung check. For example, the rungs carry angular momentum in exact whole units of ħ:" },
    { kind: 'list', marker: 'roman', items: [
      'the first rung, n = 1: L₁ = 1·ħ = 1.054571817×10⁻³⁴ J·s — one unit, no more;',
      'the second rung, n = 2: L₂ = 2·ħ = 2.109143634×10⁻³⁴ J·s — exactly double the first;',
      'the third rung, n = 3: the identity m_e·r₃·v₃ = 3·ħ exactly — the third orbit carries precisely three units of ħ, and the machine m_e·r·v has no freedom left over.',
    ] },
    { kind: 'para', text: "No rung 2.5 exists, no orbit carries L = 0, and no slow spiral connects rung to rung: the ladder is discrete all the way down, and that discreteness is the raw material of the discrete spectrum. Figure 4 draws the rescue — the first three rungs with their angular-momentum chips, and one electron dropping from the third rung to the second, shipping the difference as a single photon." },
    { kind: 'equation', latex: 'L = m_e\\, r\\, v = n\\hbar, \\qquad n = 1,\\ 2,\\ 3,\\ \\ldots', note: "Bohr's second postulate in symbols: the orbital angular momentum is a whole multiple of the reduced Planck constant ħ = h/2π = 1.054571817×10⁻³⁴ J·s, and nothing between the rungs is allowed." },
    { kind: 'figure', caption: "Bohr's rescue in one picture: three allowed orbits carrying L = n·ħ (the chips give the first three rungs), an electron on the third rung jumping down to the second, and the single photon it emits with h·ν = E₃ − E₂. No light while the electron rides a rung; light only at the jump.", svg: m3AFig4() },
    { kind: 'para', text: "Read the purchase order honestly. Postulate (i) buys stability: on a stationary orbit the electron does not radiate, the energy ledger stays balanced, and the 1.56×10⁻¹¹ s collapse clock never starts. Postulates (i) and (ii) together buy the ladder: since only whole-ħ orbits exist, there is no continuum of radii left to spiral through — the classical failure has no road to travel. Postulate (iii) buys the spectrum: jumps between discrete rungs emit photons of discrete energies, one sharp frequency per jump pair, exactly the line structure the spectrometers record. The two classical failures are repaired at a single stroke, which is why the 1913 paper was a turning point and not merely one more proposal." },
    { kind: 'para', text: "It is equally worth noticing what the postulates do not say. They do not yet fix the energies, radii or speeds of the allowed orbits — the ladder constrains angular momentum only, and turning that constraint into numbers is exactly the business of lesson 3.2. They do not say why the quantum of angular momentum should be ħ; the ladder is a rule that works, not a theorem proved. And they do not describe the jump mechanism — the frequency condition books the photon's energy without telling a story about how the electron crosses the gap. Bohr's rescue is deliberately a contract, not a mechanism; the contract's terms are what this lesson states, and the following lessons are where the contract is honoured." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson pays', text: "JEE Main 2026 lists 'Atoms and Nuclei' as a syllabus unit, and this lesson is its opening act: expect exam-style one-liners on the distance of closest approach (d = Z₁Z₂·1.439965 MeV·fm/K), the impact-parameter law b = (D/2)·cot(θ/2), and statement-matching on Bohr's three postulates. NEET physics prices the same unit more gently — definitions and the postulates, with the occasional 41.37 fm-style division. Every numerical below is exam-style unless stated otherwise; none is from an official paper." },
    { kind: 'terms', items: [
      { term: 'Stationary orbit', def: "An orbit on which the electron may persist without radiating, by postulate (i). 'Stationary' refers to the orbit's survival, not to the electron's motion, which continues at full speed." },
      { term: 'Angular-momentum ladder', def: "The quantisation rule L = n·ħ (n = 1, 2, 3, …) that selects the allowed orbits. Angular momentum is said to be quantised when it can take only whole multiples of ħ = 1.054571817×10⁻³⁴ J·s." },
      { term: 'Frequency condition', def: "Bohr's rule for light: a photon of frequency ν is emitted or absorbed only on a jump between allowed orbits, with h·ν = E_i − E_f. One jump pair gives one sharp frequency — the discrete spectrum." },
      { term: 'Quantisation', def: "The restriction of a classically continuous quantity to a discrete set of allowed values. The ladder quantises angular momentum; the frequency condition quantises the light exchanged between rungs." },
    ] },
    { kind: 'formula', name: 'Head-on distance of closest approach', latex: 'd = \\frac{Z_1 Z_2 \\times 1.439965\\ \\text{MeV}\\cdot\\text{fm}}{K}', note: 'one division: on gold the charge product 158 gives numerator 227.51 MeV·fm; d(5.5 MeV) = 41.37 fm, d(7.7 MeV) = 29.55 fm, d(11.0 MeV) = 20.68 fm' },
    { kind: 'formula', name: 'Rutherford deflection law', latex: 'b(\\theta) = \\frac{D}{2}\\,\\cot\\frac{\\theta}{2}, \\qquad D = 2d', note: 'impact parameter from deflection angle; b(90°) = d because cot 45° = 1, and b(150°) = 11.09 fm in the 5.5 MeV gold world' },
    { kind: 'formula', name: "Bohr's angular-momentum ladder", latex: 'L = m_e\\, r\\, v = n\\hbar, \\qquad n = 1, 2, 3, \\ldots', note: 'allowed orbits only at whole units of ħ = 1.054571817×10⁻³⁴ J·s; rung n carries exactly n units' },
    { kind: 'formula', name: 'The frequency condition', latex: 'h\\nu = E_i - E_f', note: 'photon energy equals the gap between the two rungs — emitted on falls, absorbed on climbs; the discrete-spectrum mechanism' },
    { kind: 'para', text: "One sentence closes the lesson that the whole construction serves: the nucleus made the atom interesting, and Bohr made it possible. The scattering register fixed where the positive charge lives and how small it must be; the two classical failures fixed what any working atom must forbid; the three postulates forbade exactly that, no more and no less. What remains is arithmetic — rungs, levels, series — and arithmetic is the business of the next three lessons." },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'In the head-on encounter, the distance of closest approach d is the separation at which',
        options: [
          'the alpha is absorbed by the nucleus',
          'the kinetic energy of the alpha has doubled',
          'the nuclear force takes over and binds the alpha',
          'the alpha moves fastest, since the repulsion is strongest there',
          'the kinetic energy is momentarily zero — all of it is stored as electrical potential energy',
        ],
        answer: 4,
        explain: 'The head-on turnaround is an energy-bookkeeping event: K arrives and is entirely converted into Coulomb potential energy at separation d, so the speed is exactly zero there. No absorption is involved — Coulomb repulsion alone turns the alpha around; the kinetic energy cannot double (energy is conserved, not multiplied); the nuclear force is never invoked at these separations, which sit at or beyond the r < 30 fm bound; and the alpha is slowest at d, not fastest, since it has just climbed the full repulsive hill.',
      },
      {
        q: 'The impact parameter b of an alpha aimed at a gold nucleus is',
        options: [
          'the distance the alpha travels inside the atom',
          'the perpendicular offset between the incoming line and the centre of the nucleus',
          'the radius of the gold nucleus',
          'the distance of closest approach for every trajectory',
          'the angle through which the alpha is finally deflected',
        ],
        answer: 1,
        explain: 'By definition b measures how far the aim misses the centre, perpendicular to the incoming direction — an input you control, not a property of the nucleus or an outcome of the flight. It is not a path length through the atom; it is not the nuclear radius (r < 30 fm belongs to the nucleus, b to the aim); the closest approach varies with b and equals d only in special cases; and the deflection angle θ is the output, related to b through b(θ) = (D/2)·cot(θ/2), not the same quantity.',
      },
      {
        q: 'A classical planetary electron radiates continuously, so its collapse produces',
        options: [
          'the sharp line spectrum actually observed in gases',
          'no radiation at all, since a circular orbit has constant speed',
          'a continuous smear of light sweeping down in frequency, with collapse inside about 10⁻¹¹ s',
          'radiation only at the moment the electron escapes the atom',
          'a steady growth of the orbit radius with time',
        ],
        answer: 2,
        explain: 'The collapsing orbit radiates at its instantaneous revolution frequency, and that frequency changes continuously as the radius shrinks — hence a smooth smear, which is precisely what observed discrete lines are not. Circular motion is accelerated motion (the velocity direction turns every instant), so radiation is mandatory; escape requires an energy input, not a loss; and the radius must SHRINK as energy drains, so the growth option reverses the physics. The clock says the whole spiral is over in 1.56×10⁻¹¹ s.',
      },
      {
        q: "Bohr's second postulate replaces the classical freedom of orbit size with",
        options: [
          'the angular-momentum ladder L = n·ħ, n = 1, 2, 3, …',
          'a requirement that every orbit have the same radius',
          'the condition that the electron never radiate',
          'a fixed orbital speed common to all orbits',
          'a rule that the orbital period double from one orbit to the next',
        ],
        answer: 0,
        explain: 'The second postulate is the quantisation rule: allowed orbits are exactly those with L = m_e·r·v equal to a whole number of ħ, and nothing exists between the rungs. Never radiating is the FIRST postulate, not the second; no statement fixes a single common radius or a single common speed — the ladder constrains the product m_e·r·v only; and the postulate says nothing about periods doubling, which is an invented pattern with no basis in the rule.',
      },
      {
        q: 'The frequency condition h·ν = E_i − E_f means that the light from a single atomic jump',
        options: [
          'sweeps continuously through all frequencies',
          'carries any energy whatever, provided the jump is a large one',
          'is emitted only when the electron falls all the way to the lowest orbit',
          'has a frequency fixed by the revolution frequency of the orbit',
          'carries one sharp frequency, fixed by the energy gap between the two levels',
        ],
        answer: 4,
        explain: "The condition ties the photon energy to the DIFFERENCE of two discrete rung energies, so each jump pair emits one sharp frequency — the discrete-spectrum rescue. The continuous sweep is the classical prediction this postulate kills; the photon carries the gap exactly, not an arbitrary amount; absorption climbs obey the same condition, so falling to the lowest orbit is only one possible jump; and the revolution frequency was the classical radiator's frequency — the postulate deliberately severs that weld.",
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: "Bohr announced three postulates in 1913. State each in one sentence, in order, and say in one clause what each one buys.",
          solution: [
            'Sol. Split the three postulates and their purchases.',
            'Take postulate (i): the electron is allowed to move in certain stable orbits — the stationary orbits — without radiating, although classical electrodynamics forbids exactly this.',
            'Now, postulate (ii): the allowed orbits are labelled by the angular-momentum ladder L = n·ħ with n = 1, 2, 3, …, and nothing between the rungs exists.',
            'Now, postulate (iii): light is emitted only on a jump between two allowed orbits, with the photon energy h·ν = E_i − E_f.',
            'Hence (i) buys stability, (ii) buys a discrete ladder of orbits, and (iii) buys a discrete spectrum — both classical failures repaired in one stroke.',
          ],
          answer: '(i) stable orbits without radiation; (ii) L = n·ħ, n = 1, 2, 3, …; (iii) h·ν = E_i − E_f on jumps',
        },
        {
          q: 'Compute the head-on distance of closest approach for a 7.7 MeV alpha on a gold nucleus (Z = 79), and convert the answer to metres.',
          solution: [
            'Sol. Split the pinned division from the unit conversion.',
            'Take the numerator: Z₁·Z₂ = 2 × 79 = 158 and 158 × 1.439965 MeV·fm = 227.51 MeV·fm.',
            'Now, divide by the kinetic energy: d = 227.51/7.7 = 29.55 fm.',
            'Check: this is the standard worked-example world, printed there as K = 1.2×10⁻¹² J with d = 3.0×10⁻¹⁴ m = 30 fm — our unrounded 29.55 fm rounds to the same 30 fm.',
            'Hence d = 29.55 fm = 2.955×10⁻¹⁴ m — the alpha turns around just inside the printed 30 fm bound.',
          ],
          answer: 'd = 29.55 fm = 2.955×10⁻¹⁴ m',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'For a 5.5 MeV alpha on gold, show that an impact parameter b = 41.37 fm produces a 90° deflection.',
          solution: [
            'Sol. Split the deflection law from the 90° case.',
            'Take the pinned numbers of this world: d = 227.51/5.5 = 41.37 fm, so D = 2d = 82.73 fm and b(θ) = (D/2)·cot(θ/2) = 41.37·cot(θ/2) fm.',
            'Now, insert θ = 90°: cot(45°) = 1, so b(90°) = 41.37 fm — numerically the head-on distance itself.',
            'Check the reading: an alpha that misses the centre by exactly d bends through a right angle, while the head-on shot (b → 0) is the 180° U-turn.',
            'Hence b = 41.37 fm produces exactly the 90° bend — the angular companion of the 41.37 fm turnaround depth.',
          ],
          answer: 'b(90°) = (D/2)·cot(45°) = d = 41.37 fm',
          figures: [{ svg: m3ASolB(), caption: 'The b-geometry for THIS solution: the incoming line misses the nucleus by b = 41.37 fm (the dashed offset) and the alpha leaves along the 90° direction.' }],
        },
        {
          q: 'The head-on distance of closest approach d falls as 1/K. Verify this on gold with the 5.5 MeV and 11.0 MeV values, and state the physical reason for the law.',
          solution: [
            'Sol. Split the two evaluations from the reason.',
            'Take the register: d(5.5 MeV) = 227.51/5.5 = 41.37 fm and d(11.0 MeV) = 227.51/11.0 = 20.68 fm.',
            'Check the ratio: 41.37/20.68 = 2.000 — doubling the energy halves d, exactly the 1/K law.',
            'Now, the reason: at the turnaround the whole kinetic energy K is stored as Coulomb potential energy, which grows as 1/r, so the turnaround separation must shrink in direct proportion as K grows.',
            'Hence d(11.0 MeV) = 20.68 fm, half of 41.37 fm — the faster alpha digs exactly twice as deep.',
          ],
          answer: 'd(11.0 MeV) = 20.68 fm = d(5.5 MeV)/2 — d ∝ 1/K because the Coulomb potential energy varies as 1/r',
        },
        {
          q: 'On the angular-momentum ladder L = n·ħ, compute the first and fifth rungs in SI units (ħ = 1.054571817×10⁻³⁴ J·s).',
          solution: [
            'Sol. Split: two multiplications of ħ.',
            'Take the first rung: L₁ = 1·ħ = 1.054571817×10⁻³⁴ J·s.',
            'Now, the fifth rung: L₅ = 5·ħ = 5.272859085×10⁻³⁴ J·s.',
            'Check: the ladder is exactly linear in n — rung five is five times rung one, and no rung in between is allowed to exist.',
            'Hence L₁ = 1.054571817×10⁻³⁴ J·s and L₅ = 5.272859085×10⁻³⁴ J·s.',
          ],
          answer: 'L₁ = 1.054571817×10⁻³⁴ J·s; L₅ = 5.272859085×10⁻³⁴ J·s',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Estimate the fraction of 5.5 MeV alphas on a thin gold foil that are deflected by more than 90°, using the atomic-area census (atomic radius scale 1.5×10⁻¹⁰ m).',
          solution: [
            'Sol. Split: the b(90°) disc area against the atomic area.',
            'Take the areas: the beyond-90° window is a disc of radius b(90°) = 41.37 fm = 4.137×10⁻¹⁴ m; the atomic scale is 1.5×10⁻¹⁰ m.',
            'Now, the ratio (the factor π cancels): (4.137×10⁻¹⁴/1.5×10⁻¹⁰)² = (2.758×10⁻⁴)² = 7.6×10⁻⁸.',
            'Check the reading: 7.6×10⁻⁸ × 10⁸ = 7.6 — about 8 alphas in every 100 million are bent beyond a right angle.',
            'Hence large-angle scattering is rare at the 7.6×10⁻⁸ level while most alphas sail through undeviated — exactly the Geiger-Marsden pattern that convicted the plum pudding.',
          ],
          answer: '≈ 7.6×10⁻⁸ — about 8 alphas in 100 million deflected beyond 90°',
          figures: [{ svg: m3ASolDiscs(), caption: 'The area census for THIS solution: the beyond-90° disc of radius b = 41.37 fm; the atomic disc (1.5×10⁻¹⁰ m across) is thousands of times larger still and is not drawn here.' }],
        },
        {
          q: 'Verify the classical collapse census t/T₁ ≈ 1.02×10⁵ orbits, using t = 1.56×10⁻¹¹ s and the one-radian ground-orbit time 2.41888×10⁻¹⁷ s, and state what the number means.',
          solution: [
            'Sol. Split: build the period from the one-radian time, then divide.',
            'Take the period: one radian of the ground orbit costs 2.41888×10⁻¹⁷ s, so T₁ = 2π × 2.41888×10⁻¹⁷ = 1.52×10⁻¹⁶ s.',
            'Now, divide: t/T₁ = 1.56×10⁻¹¹/1.52×10⁻¹⁶ = 1.02×10⁵ revolutions.',
            'Check the meaning: a hundred thousand orbits sounds long, but at 10⁻¹⁶ s per lap the whole spiral is over in about 15 picoseconds — far faster than any observation could ever track.',
            'Hence the classical atom dies in 1.02×10⁵ orbits ≈ 1.56×10⁻¹¹ s: no stable matter is possible without a rescue.',
          ],
          answer: 'T₁ = 1.52×10⁻¹⁶ s and t/T₁ = 1.02×10⁵ orbits — collapse in about 15 picoseconds',
          figures: [{ svg: m3ASolClock(), caption: 'The collapse clock for THIS solution: 1.02×10⁵ laps of period 1.52×10⁻¹⁶ s each, ending at t = 1.56×10⁻¹¹ s.' }],
        },
        {
          q: "Name the two classical failures of Rutherford's nuclear model and state which Bohr postulate repairs each.",
          solution: [
            'Sol. Split the failures, then match the repairs.',
            'Take failure one: the orbiting electron accelerates, classical electrodynamics demands continuous radiation, the orbit spirals inward, and the atom collapses in t = 1.56×10⁻¹¹ s ≈ 1.02×10⁵ orbits.',
            'Now, the repair: postulate (i) declares the stationary orbits and postulate (ii) forbids every between-rung path, so the slow spiral has no road left to travel.',
            'Take failure two: the collapsing orbit radiates at its revolution frequency — a continuous smear of light — while gases are observed to emit sharp discrete lines.',
            'Now, the repair: postulate (iii) ties every emission to a jump, h·ν = E_i − E_f between two discrete rungs — one sharp frequency per jump pair.',
            'Hence postulates (i) and (ii) repair stability and postulate (iii) repairs the spectrum.',
          ],
          answer: 'failure 1 — the spiral collapse in 1.56×10⁻¹¹ s — repaired by postulates (i) and (ii); failure 2 — the continuous-versus-discrete mismatch — repaired by postulate (iii)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: "exam-style — Rutherford's 1911 argument in one line: 7.7 MeV alphas return from gold under pure Coulomb physics. What radius bound does this set on the gold nucleus, and how much smaller is it than the atom?",
          solution: [
            'Sol. Split: the deepest probe, then the bound it sets.',
            'Take the probe: a head-on 7.7 MeV alpha penetrates to d = 227.51/7.7 = 29.55 fm before the Coulomb repulsion alone turns it around.',
            'Now, the inference: since pure Coulomb physics accounts for the return, the nuclear force is never reached — the positive charge sits inside a radius smaller than the deepest approach, r < 30 fm (the printed bound).',
            'Check the arithmetic sense: 29.55 fm rounds to the printed 3.0×10⁻¹⁴ m, and both are some 5000 times smaller than the 1.5×10⁻¹⁰ m atom.',
            'Hence r < 30 fm: the nucleus occupies at most a 5000-times-smaller span than the atom it anchors — the empty-atom picture Rutherford drew.',
          ],
          answer: 'r < 30 fm — the deepest 7.7 MeV approach is 29.55 fm, pure Coulomb explains the return, so the positive charge lies inside that bound',
        },
        {
          q: 'exam-style — For a 5.5 MeV alpha on gold, find the impact parameter that produces a 150° deflection.',
          solution: [
            'Sol. Split the deflection law from the cotangent.',
            'Take the law in this world: b(θ) = d·cot(θ/2) with d = 41.37 fm.',
            'Now, θ = 150° gives θ/2 = 75° and cot(75°) = 0.2679.',
            'Now, multiply: b(150°) = 41.37 × 0.2679 = 11.09 fm.',
            'Hence an alpha aimed within 11.09 fm of the head-on line leaves beyond 150° — the extreme large-angle tail of the census.',
          ],
          answer: 'b(150°) = 41.37 × cot(75°) = 11.09 fm',
          figures: [{ svg: m3ASol150(), caption: 'The trajectory for THIS solution: an impact parameter of b = 11.09 fm produces the 150° rebound off the gold nucleus.' }],
        },
        {
          q: 'exam-style — Find the alpha kinetic energy for which the head-on closest approach on gold is exactly 30.0 fm, and compare with the 7.7 MeV historical world.',
          solution: [
            'Sol. Split: invert the pinned formula, then compare.',
            'Take the inversion: d = 227.51/K rearranges to K = 227.51/d.',
            'Now, insert d = 30.0 fm: K = 227.51/30.0 = 7.58 MeV.',
            'Check: the historical 7.7 MeV world gives d = 29.55 fm ≈ 30 fm — the two answers agree within the rounding of the printed register.',
            'Hence K ≈ 7.58 MeV; the famous 30 fm figure of the printed worked example is this same physics at 7.7 MeV, rounded.',
          ],
          answer: 'K = 227.51/30.0 = 7.58 MeV — the unrounded companion of the 7.7 MeV world, whose d = 29.55 fm prints as 30 fm',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Assemble the full classical collapse ledger: state the closed-form collapse time, verify its orbit census, and explain why the emitted light is a continuous smear rather than a line spectrum.',
          solution: [
            'Sol. Split: the closed form, the orbit census, the spectrum verdict.',
            "Take the closed form: the radiation ledger of an accelerated charge plus circular-orbit mechanics gives t = π·ε₀·c³·m_e²·a₀³/(k_e·e⁴), which evaluates to 1.56×10⁻¹¹ s with the pinned constants — no integration needed at this depth.",
            'Now, the census: T₁ = 2π × 2.41888×10⁻¹⁷ s = 1.52×10⁻¹⁶ s, so t/T₁ = 1.02×10⁵ orbits — collapse in about 15 picoseconds.',
            'Now, the spectrum: at every instant the collapsing orbit radiates at its instantaneous revolution frequency, and that frequency changes continuously as the radius shrinks — the light sweeps smoothly through every colour.',
            'Check against observation: atomic spectra are sharp discrete lines with nothing between them — the smear is simply not there.',
            'Hence the classical ledger fails twice at once: matter evaporates in 1.56×10⁻¹¹ s, and even the dying light is continuous where nature is discrete.',
          ],
          answer: 't = 1.56×10⁻¹¹ s ≈ 1.02×10⁵ orbits of T₁ = 1.52×10⁻¹⁶ s; the light sweeps continuously (radiating at the instantaneous revolution frequency) instead of forming the observed discrete lines',
        },
        {
          q: "Contrast the two models' scattering predictions: why does Thomson's plum pudding expect only small-angle accumulations while Rutherford's nucleus permits the rare 150° rebound?",
          solution: [
            'Sol. Split: the diffuse charge, the concentrated charge, and the census.',
            "Take Thomson's picture: the positive charge is spread through the whole atomic sphere, so any single encounter exerts only a weak force — each pass delivers a tiny nudge, and a large deflection would need many nudges to conspire in one direction, which is overwhelmingly improbable.",
            "Now, Rutherford's picture: the whole charge sits in a point-like core, so a rare close aim (b = 41.37 fm for 90°, b = 11.09 fm for 150°) meets an enormous force concentrated in one act.",
            'Check the census: the beyond-90° disc is only 7.6×10⁻⁸ of the atomic area — about 8 alphas in 100 million — so the large angles exist but are rare, exactly the Geiger-Marsden counts.',
            'Hence diffuse charge predicts an avalanche of small angles; concentrated charge predicts rare large kicks — and the data chose concentration.',
          ],
          answer: 'Thomson: many tiny nudges from diffuse charge, large angles need improbable conspiracies; Rutherford: rare close aims (b = 41.37 fm for 90°, 11.09 fm for 150°) meet the full concentrated charge — and the 7.6×10⁻⁸ rarity matches the observed counts',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Two worlds, one law: for gold, compute d(5.5 MeV) and d(7.7 MeV), verify their ratio against the energy ratio, and state the scaling this certifies.',
          solution: [
            'Sol. Split: two evaluations, one ratio check.',
            'Take the numerator once: 158 × 1.439965 MeV·fm = 227.51 MeV·fm.',
            'Now, world A: d(5.5 MeV) = 227.51/5.5 = 41.37 fm; and world B: d(7.7 MeV) = 227.51/7.7 = 29.55 fm.',
            'Check the ratio: 41.37/29.55 = 1.400 = 7.7/5.5 — the ratio of the distances is the inverse ratio of the energies, exactly the 1/K law.',
            'Hence d ∝ 1/K on gold across both worlds: the 1.40-times-faster alpha turns around 1.40 times closer to the centre.',
          ],
          answer: 'd(5.5 MeV) = 41.37 fm and d(7.7 MeV) = 29.55 fm, with 41.37/29.55 = 7.7/5.5 = 1.40 — d ∝ 1/K',
        },
        {
          q: 'Refine the rarity census: estimate the fraction of 5.5 MeV alphas deflected beyond 150°, using b(150°) = 11.09 fm, and compare with the beyond-90° figure.',
          solution: [
            'Sol. Split: the beyond-150° disc, then the comparison.',
            'Take the areas: the beyond-150° window is a disc of radius 11.09 fm = 1.109×10⁻¹⁴ m, against the 1.5×10⁻¹⁰ m atomic scale.',
            'Now, the ratio: (1.109×10⁻¹⁴/1.5×10⁻¹⁰)² = (7.393×10⁻⁵)² = 5.5×10⁻⁹.',
            'Check: the two windows must stand in the area ratio (41.37/11.09)² = 13.9, and 7.6×10⁻⁸/5.5×10⁻⁹ gives the same 13.9 within rounding — the census is internally consistent.',
            "Hence beyond-150° rebounds are 5.5×10⁻⁹ of all alphas — about 5 or 6 in a billion, some 14 times rarer than the beyond-90° bends: the extreme tail Rutherford's theory mapped before it was measured.",
          ],
          answer: '5.5×10⁻⁹ of all alphas — about 5 or 6 in a billion, 13.9× (call it 14×) rarer than the beyond-90° window',
          figures: [{ svg: m3ASolDiscs(), caption: 'The two nested discs for THIS solution: the beyond-150° core of radius b = 11.09 fm inside the beyond-90° disc of radius b = 41.37 fm, in area ratio 13.9.' }],
        },
      ] },
    ] },
  ],
}
