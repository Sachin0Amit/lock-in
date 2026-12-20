import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 3 "Atomic Models and Hydrogen's Spectra"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 39, 2026-12-21 - the ALL-SUBJECTS
 * rotation slot 9's physics visit, continuation of RUN 27's ch.2). The
 * four-seat swarm: seat A landed staged-whole on its agent (gateway wall,
 * the run-27/28 death class); seats B and C died empty twice each and were
 * ORCHESTRATOR-WRITTEN per the amendment-5 ladder; seat D staged its prose
 * whole and was ORCHESTRATOR-COMPLETED (quiz + exercises spliced on its
 * staged remains). Every number pinned by pin_check_mod3.py 148/148
 * pre-prose: the CODATA-2018 register, a0 = 5.2918e-11 m = 0.529 A,
 * E1 = -13.6057 eV, v1 = alpha.c = 2.1877e6 m/s, T1 = 1.51983e-16 s,
 * f_rev1 = 2|E1|/h = 6.5797e15 Hz, R_inf = 1.0973731568539e7 m^-1 and the
 * reduced-mass register R_H = 1.0967758e7 m^-1; the Rutherford scattering
 * register (d = Z1.Z2.1.439965 MeV.fm/K: 41.37 fm at 5.5 MeV, 29.55 fm at
 * 7.7 MeV, the NCERT 30 fm print cross-check); the classical collapse time
 * 1.56e-11 s (the closed-form Larmor spiral); the energy ladder
 * -13.6057/n^2 eV with the Z^2 scaling (He+ 54.4228, Li2+ 122.4512 eV);
 * the full series census from R_H (Lyman 121.57/91.18, Balmer 656.47
 * vacuum vs 656.28 air, 486.27, 434.17, 410.29, Paschen 1875.63/820.59,
 * Brackett 4052.28/1458.82, Pfund 7459.88/2279.41 nm) with the limit law
 * lambda_limit = n_f^2 x 91.176 nm; the correspondence rationals
 * 190/162, 19900/19602, 1999000/1996002 converging to 1; the de Broglie
 * identity lambda_dB(n) = 2.pi.a0.n (0.33249 nm at n = 1); the
 * Franck-Hertz register (4.9 eV, 254 nm, the 4.9/9.8/14.7 V dips).
 * Lessons: 3.1 'Bohr's Rescue' (mod-bohrs-rescue, 7,398w, key [4,1,2,0,4]);
 * 3.2 'Energy-Level Arithmetic' (mod-energy-level-arithmetic, 6,016w,
 * key [2,0,4,3,0]); 3.3 'The Series Census' (mod-the-series-census,
 * 6,017w, key [4,3,1,3,2]); 3.4 'The Model's Limits'
 * (mod-the-models-limits, 6,904w, key [4,0,2,4,3]) - 26,335 words.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the NCERT leph204 / OpenStax UP3 6.4 ground is
 * absorbed, not copied (provenance: ncert-class12-atoms, openstax-up3-bohr,
 * codata-2018, bohr-1913, rutherford-1911, franck-hertz-1914,
 * de-broglie-1924, jee-main-2026-syllabus, neet-2026-syllabus).
 */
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

/* ==================================================================
/**
 * SEAT B — lesson 3.2 "Energy-Level Arithmetic" (id
 * mod-energy-level-arithmetic, export lessonMod3B). EXAM-GAP LANE RUN 39
 * whole-chapter swarm, modern-physics ch.3, part file for the orchestrator
 * to assemble into ch-03.ts. ORCHESTRATOR-WRITTEN per the amendment-5
 * ladder (three empty seat deaths — the run-27/28 precedent's end path).
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch03-wip/
 * pin_check_mod3.py (148/148 GREEN, run BEFORE any prose): the CODATA-2018
 * register (m_e 9.1093837015e-31 kg, e 1.602176634e-19 C, h 6.62607015e-34
 * J·s, c 2.99792458e8 m/s, hbar 1.054571817e-34 J·s, k_e 8.9875517923e9,
 * alpha^-1 137.035999084); a0 = 5.2918e-11 m = 0.529 Å (the OpenStax UP3
 * 6.4 print; the NCERT Example 12.3 rounded cross-checks 5.3e-11 m and
 * 2.2e6 m/s); E1 = −13.6057 eV = −2.1799e-18 J (the prints −13.6 eV and
 * 2.17e-18 J); v1 = alpha·c = 2.1877e6 m/s; T1 = 1.51983e-16 s;
 * f_rev1 = 2|E1|/h = 6.5797e15 Hz (the exact Bohr identity); r_n = n²·a0;
 * v_n = v1/n; T_n = T1·n³; the energy ladder E1 −13.6, E2 −3.4014,
 * E3 −1.5117, E4 −0.8504, E5 −0.5442, E6 −0.3779, E10 −0.1361 eV with
 * E2 = E1/4 exactly and the gaps shrinking upward; the virial split
 * KE = −E, U = 2E; the Z² scaling register (He+ 54.4228 eV = 4×13.6057,
 * Li²⁺ 122.4512 eV = 9×13.6057, He+ r1 = a0/2, He+ v1 = 2·alpha·c).
 *
 * Quiz key [2,0,4,3,0] (probed FREE against the live shipped library).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the NCERT/OpenStax ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the BOOK_FORMAT vivid table)          */
/* ------------------------------------------------------------------ */
const m3Bpal = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — secondary labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // primary green ink — titles, emphasised labels
  lime: '#65a30d', // bright lime — formulas, values
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / negative verdict
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m3Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m3Bsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const m3Btxt = (x: number, y: number, s: string, size = 13, c = m3Bpal.ink, anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-family="${m3Bfont}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const m3Bln = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.6, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m3Brect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.4, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`
const m3Bcirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.4): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

/* ------------------------------------------------------------------ */
/* figure 1 — the energy-level ladder to scale                         */
/* ------------------------------------------------------------------ */
const m3BFigLadder = (): string => {
  const W = 860, H = 430
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  // legible spacing (depths labeled; the gaps shrink upward — compressed for legibility)
  const levels: Array<{ n: number; e: string; y: number }> = [
    { n: 1, e: '−13.60 eV', y: 390 },
    { n: 2, e: '−3.40 eV', y: 217 },
    { n: 3, e: '−1.51 eV', y: 157 },
    { n: 4, e: '−0.85 eV', y: 129 },
    { n: 5, e: '−0.544 eV', y: 110 },
    { n: 6, e: '−0.378 eV', y: 92 },
  ]
  // the continuum
  parts.push(m3Bln(100, 64, 770, 64, m3Bpal.red, 1.8, '7 5'))
  parts.push(m3Btxt(768, 56, 'E = 0 — the continuum', 12.5, m3Bpal.red, 'end'))
  // the energy axis
  parts.push(m3Bln(90, 50, 90, 404, m3Bpal.mid, 1.4))
  parts.push(m3Btxt(84, 44, 'E (eV)', 13, m3Bpal.mid, 'end'))
  for (const L of levels) {
    const isGround = L.n === 1
    const w = isGround ? 310 : 210
    parts.push(m3Brect(120, L.y - 8, w, 16, isGround ? m3Bpal.panel : m3Bpal.panel2, isGround ? m3Bpal.green : m3Bpal.grid, isGround ? 2 : 1.2, 3))
    parts.push(m3Btxt(132, L.y + 4, `n = ${L.n}`, 12.5, m3Bpal.greenInk, 'start', isGround ? 'bold' : 'normal'))
    parts.push(m3Btxt(120 + w - 10, L.y + 4, L.e, 12.5, m3Bpal.orange, 'end', isGround ? 'bold' : 'normal'))
  }
  // the ionization arrow from the ground rung to the continuum
  parts.push(m3Bln(470, 385, 470, 68, m3Bpal.orange, 2))
  parts.push(`<polygon points="470,64 465,76 475,76" fill="${m3Bpal.orange}"/>`)
  parts.push(m3Btxt(482, 210, 'ionization', 13, m3Bpal.orange, 'start'))
  parts.push(m3Btxt(482, 228, '13.6 eV', 13.5, m3Bpal.orange, 'start', 'bold'))
  // the shrinking-gaps ticks
  parts.push(m3Bln(600, 160, 600, 212, m3Bpal.tealInk, 1.3, '4 4'))
  parts.push(m3Bln(628, 132, 628, 152, m3Bpal.tealInk, 1.3, '4 4'))
  parts.push(m3Btxt(646, 186, 'the gaps shrink upward —', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(646, 204, 'the ladder crowds toward E = 0', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(430, 420, 'The hydrogen energy ladder, depths labeled: −13.60, −3.40, −1.51, −0.85, −0.544, −0.378 eV — the 13.6 eV ionization arrow at the left.', 12, m3Bpal.teal, 'middle'))
  return m3Bsvg(W, H, 'The hydrogen energy-level ladder with labeled depths, the ionization arrow and the shrinking gaps', parts)
}

/* ------------------------------------------------------------------ */
/* figure 2 — the orbital ladder r_n = n^2 a0                          */
/* ------------------------------------------------------------------ */
const m3BFigOrbits = (): string => {
  const W = 800, H = 400
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  // horizontal orbit bars: length proportional to n^2 (a0, 4a0, 9a0)
  const rows: Array<{ n: number; len: number; r: string; v: string; y: number }> = [
    { n: 1, len: 70, r: 'r₁ = a₀ = 0.529 Å', v: 'v₁ = 2.19×10⁶ m/s', y: 120 },
    { n: 2, len: 280, r: 'r₂ = 4a₀ = 2.117 Å', v: 'v₂ = 1.09×10⁶ m/s', y: 205 },
    { n: 3, len: 630, r: 'r₃ = 9a₀ = 4.763 Å', v: 'v₃ = 7.29×10⁵ m/s', y: 290 },
  ]
  for (const R of rows) {
    parts.push(m3Brect(90, R.y - 9, R.len, 18, R.n === 1 ? m3Bpal.panel : m3Bpal.panel2, m3Bpal.green, R.n === 1 ? 2 : 1.3, 4))
    parts.push(m3Btxt(78, R.y + 4, `n = ${R.n}`, 13, m3Bpal.greenInk, 'end', R.n === 1 ? 'bold' : 'normal'))
    if (R.n === 3) {
      // the n = 3 bar is long: seat both chips INSIDE it (fully contained)
      parts.push(m3Btxt(710, R.y + 5, R.r, 12, m3Bpal.tealInk, 'end'))
      parts.push(m3Btxt(560, R.y + 5, R.v, 12, m3Bpal.lime, 'end'))
    } else {
      parts.push(m3Btxt(90 + R.len + 12, R.y - 2, R.r, 12, m3Bpal.tealInk, 'start'))
      parts.push(m3Btxt(90 + R.len + 12, R.y + 14, R.v, 12, m3Bpal.lime, 'start'))
    }
  }
  // the scale note on the first bar
  parts.push(m3Bln(90, 152, 160, 152, m3Bpal.amber, 1.3, '3 3'))
  parts.push(m3Btxt(90, 166, 'one Bohr radius = 0.529 Å', 11.5, m3Bpal.amber, 'start'))
  // the register ledger at the bottom
  parts.push(m3Brect(90, 322, 620, 58, m3Bpal.panel, m3Bpal.sep, 1.4, 6))
  parts.push(m3Btxt(104, 344, 'Tₙ = T₁·n³  (T₁ = 1.52×10⁻¹⁶ s)   ·   f_rev,n = 2|E₁|/(h·n³)   ·   f_rev,1 = 6.58×10¹⁵ Hz', 12, m3Bpal.ink, 'start'))
  parts.push(m3Btxt(104, 366, 'bigger orbits (n²), slower electrons (1/n), longer laps (n³) — one register, three ladders', 11.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(400, 394, 'The orbital ladder rₙ = n²·a₀ as bars: the n = 3 orbit is nine ground radii wide and its electron runs at a third the speed.', 12, m3Bpal.teal, 'middle'))
  return m3Bsvg(W, H, 'The orbital ladder as horizontal bars with radius and speed chips and the period register', parts)
}

/* ------------------------------------------------------------------ */
/* figure 3 — the Z-squared scaled ladders (H / He+ / Li2+)            */
/* ------------------------------------------------------------------ */
const m3BFigZ = (): string => {
  const W = 860, H = 450
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  parts.push(m3Btxt(430, 40, 'the Z-squared scaling: one law, three depths', 14, m3Bpal.greenInk, 'middle', 'bold'))
  parts.push(m3Btxt(430, 62, 'E₁(Z) = −13.6·Z² eV — the ionization ladder 13.6 : 54.4 : 122.4 = 1 : 4 : 9', 12.5, m3Bpal.tealInk, 'middle'))
  // baseline E = 0
  parts.push(m3Bln(80, 390, 800, 390, m3Bpal.red, 1.6, '6 4'))
  parts.push(m3Btxt(74, 394, 'E = 0', 11.5, m3Bpal.red, 'end'))
  const bars: Array<{ label: string; z: number; depth: number; ion: string; cx: number }> = [
    { label: 'H  (Z = 1)', z: 1, depth: 13.6057, ion: '13.6 eV', cx: 190 },
    { label: 'He⁺  (Z = 2)', z: 2, depth: 54.4228, ion: '54.4 eV', cx: 450 },
    { label: 'Li²⁺  (Z = 3)', z: 3, depth: 122.4512, ion: '122.4 eV', cx: 710 },
  ]
  for (const b of bars) {
    const h = b.depth * 2.2
    const top = 390 - h
    parts.push(m3Brect(b.cx - 45, top, 90, h, m3Bpal.panel, m3Bpal.green, 1.8, 4))
    parts.push(m3Btxt(b.cx, top - 10, b.ion, 13.5, m3Bpal.orange, 'middle', 'bold'))
    parts.push(m3Btxt(b.cx, 378, `E₁ = −${b.depth.toFixed(1)} eV`, 11.5, m3Bpal.ink, 'middle'))
    parts.push(m3Btxt(b.cx, 414, b.label, 13, m3Bpal.greenInk, 'middle', 'bold'))
    parts.push(m3Btxt(b.cx, 432, `×${b.z * b.z} the ground depth`, 11.5, m3Bpal.mid, 'middle'))
  }
  parts.push(m3Btxt(430, 404, '', 11, m3Bpal.mid, 'middle'))
  return m3Bsvg(W, H, 'The Z-squared scaling of the hydrogenic ground depths as vertical bars for H, He+ and Li2+', parts)
}

/* ------------------------------------------------------------------ */
/* figure 4 — the orbital-speed profile v_n = v1/n                     */
/* ------------------------------------------------------------------ */
const m3BFigSpeed = (): string => {
  const W = 800, H = 380
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  const x0 = 110, y0 = 310, xw = 620, yh = 240
  // axes: n = 0..8 -> x, v = 0..2.4e6 -> y
  const xOf = (n: number) => x0 + (n / 8) * xw
  const yOf = (v: number) => y0 - (v / 2.4e6) * yh
  parts.push(m3Bln(x0, y0, x0 + xw + 20, y0, m3Bpal.mid, 1.6))
  parts.push(m3Bln(x0, y0, x0, y0 - yh - 16, m3Bpal.mid, 1.6))
  parts.push(m3Btxt(x0 + xw + 14, y0 + 20, 'n', 13, m3Bpal.mid, 'middle'))
  parts.push(m3Btxt(x0 - 14, y0 - yh - 6, 'v', 13, m3Bpal.mid, 'middle'))
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) parts.push(m3Btxt(xOf(n), y0 + 20, `${n}`, 12, m3Bpal.mid, 'middle'))
  // the curve: polyline of v1/n
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const n = 1 + (i / 60) * 7
    pts.push(`${xOf(n)},${yOf(2.1877e6 / n)}`)
  }
  parts.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${m3Bpal.green}" stroke-width="2.4"/>`)
  // the integer points
  for (const n of [1, 2, 3]) parts.push(m3Bcirc(xOf(n), yOf(2.1877e6 / n), 4.5, m3Bpal.orange))
  parts.push(m3Btxt(xOf(1) + 10, yOf(2.1877e6) - 10, 'v₁ = 2.19×10⁶ m/s = c/137', 12.5, m3Bpal.orange, 'start', 'bold'))
  parts.push(m3Btxt(xOf(2) + 8, yOf(1.09385e6) - 12, 'v₂ = 1.09×10⁶', 12, m3Bpal.lime, 'start'))
  parts.push(m3Btxt(xOf(3) + 8, yOf(7.2923e5) - 12, 'v₃ = 7.29×10⁵', 12, m3Bpal.lime, 'start'))
  // the relativistic-ghost annotation
  parts.push(m3Bln(x0, yOf(2.1877e6), x0 + xw, yOf(2.1877e6), m3Bpal.sep, 1.2, '5 5'))
  parts.push(m3Btxt(x0 + xw - 6, yOf(2.1877e6) - 8, 'the ground-state line', 11.5, m3Bpal.mid, 'end'))
  parts.push(m3Btxt(x0 + 330, 288, 'by n = 8 the electron crawls at 2.7×10⁵ m/s', 12.5, m3Bpal.tealInk, 'middle'))
  parts.push(m3Btxt(30, 364, 'The orbital-speed profile: the ground state runs at a 137th of the speed of light; the outer orbits slow to a stroll.', 12.5, m3Bpal.teal, 'start'))
  return m3Bsvg(W, H, 'The orbital speed falling as v1/n across the first eight Bohr orbits', parts)
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (compact panels for exercise solutions)    */
/* ------------------------------------------------------------------ */
const m3BSolJump = (): string => {
  const W = 560, H = 240
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  parts.push(m3Brect(60, 60, 200, 16, m3Bpal.panel2, m3Bpal.grid, 1.2, 3))
  parts.push(m3Btxt(70, 72, 'n = 2  (−3.40 eV)', 12, m3Bpal.ink, 'start'))
  parts.push(m3Brect(60, 190, 200, 16, m3Bpal.panel, m3Bpal.green, 1.8, 3))
  parts.push(m3Btxt(70, 202, 'n = 1  (−13.6 eV)', 12, m3Bpal.ink, 'start'))
  parts.push(m3Bln(160, 84, 160, 186, m3Bpal.orange, 2))
  parts.push(`<polygon points="160,182 154,170 166,170" fill="${m3Bpal.orange}"/>`)
  parts.push(m3Btxt(176, 130, 'the 2 → 1 jump', 12.5, m3Bpal.orange, 'start'))
  parts.push(m3Btxt(176, 150, '10.20 eV — 121.6 nm UV', 12.5, m3Bpal.orange, 'start', 'bold'))
  parts.push(m3Btxt(300, 90, 'ΔE = −3.40 − (−13.6)', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(300, 112, '= +10.20 eV out', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(300, 150, 'the Lyman-alpha line', 12, m3Bpal.mid, 'start'))
  return m3Bsvg(W, H, 'The 2-to-1 jump carrying 10.20 eV on the level ladder', parts)
}

const m3BSolHe = (): string => {
  const W = 560, H = 250
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  parts.push(m3Btxt(24, 40, 'He⁺ (Z = 2): every depth ×4', 13.5, m3Bpal.greenInk, 'start', 'bold'))
  const yOf = (e: number) => 70 + (0 - e) * 2.1
  for (const [n, e, w] of [[1, -54.4, 150], [2, -13.6, 120], [3, -6.04, 100]] as Array<[number, number, number]>) {
    const y = yOf(e)
    parts.push(m3Brect(70, y - 6, w, 12, n === 1 ? m3Bpal.panel : m3Bpal.panel2, n === 1 ? m3Bpal.green : m3Bpal.grid, n === 1 ? 1.8 : 1.1, 3))
    parts.push(m3Btxt(80, y + 3.5, `n = ${n}`, 11.5, m3Bpal.greenInk, 'start'))
    parts.push(m3Btxt(70 + w - 6, y + 3.5, `${e.toFixed(2)} eV`, 11, m3Bpal.orange, 'end'))
  }
  parts.push(m3Bln(240, yOf(-54.4) - 10, 240, 76, m3Bpal.orange, 1.8))
  parts.push(`<polygon points="240,80 235,68 245,68" fill="${m3Bpal.orange}"/>`)
  parts.push(m3Btxt(254, (yOf(-54.4) + 70) / 2, 'ionization 54.4 eV', 12.5, m3Bpal.orange, 'start', 'bold'))
  parts.push(m3Btxt(300, 100, 'the He⁺ n = 2 level sits at', 12, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(300, 120, '−54.4/4 = −13.6 eV —', 12, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(300, 140, 'the H ground depth, 4× up', 12, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(24, 232, 'One panel, the whole Z² law: the He⁺ ladder is the H ladder compressed fourfold in energy.', 12, m3Bpal.teal, 'start'))
  return m3Bsvg(W, H, 'The He+ ladder compressed fourfold with the 54.4 eV ionization arrow', parts)
}

const m3BSolVirial = (): string => {
  const W = 560, H = 250
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  parts.push(m3Btxt(24, 38, 'the virial split at n = 2: E₂ = −3.40 eV', 13.5, m3Bpal.greenInk, 'start', 'bold'))
  parts.push(m3Brect(90, 60, 150, 34, m3Bpal.panel2, m3Bpal.amber, 1.6, 4))
  parts.push(m3Btxt(165, 82, 'KE = +3.40 eV', 12.5, m3Bpal.ink, 'middle', 'bold'))
  parts.push(m3Btxt(90, 120, '(half the binding, positive — the motion)', 11.5, m3Bpal.mid, 'start'))
  parts.push(m3Brect(90, 138, 150, 34, m3Bpal.panel, m3Bpal.green, 1.6, 4))
  parts.push(m3Btxt(165, 160, 'PE = −6.80 eV', 12.5, m3Bpal.ink, 'middle', 'bold'))
  parts.push(m3Btxt(90, 192, '(double the binding, negative — the pull)', 11.5, m3Bpal.mid, 'start'))
  parts.push(m3Btxt(90, 214, 'KE + PE = +3.40 − 6.80 = −3.40 eV = E₂  ✓', 13, m3Bpal.tealInk, 'start', 'bold'))
  parts.push(m3Btxt(24, 236, 'The virial split: half the binding is motion; double the binding is pull.', 12, m3Bpal.teal, 'start'))
  return m3Bsvg(W, H, 'The virial split of the n=2 energy into kinetic and potential halves', parts)
}
/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
    /* the third solution-figure builder — the 1:4:9 ionization bars mini */
    const m3BSolBars = (): string => {
      const W = 560, H = 220
      const parts: string[] = []
      parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
      parts.push(m3Btxt(24, 34, 'ionization potentials: the 1 : 4 : 9 law', 13, m3Bpal.greenInk, 'start', 'bold'))
      const bars: Array<{ label: string; v: number; x: number; e: string }> = [
        { label: 'H', v: 13.6, x: 80, e: '13.6 eV' },
        { label: 'He⁺', v: 54.4, x: 230, e: '54.4 eV' },
        { label: 'Li²⁺', v: 122.4, x: 380, e: '122.4 eV' },
      ]
      const scale = 120 / 122.4
      for (const b of bars) {
        const h = b.v * scale
        parts.push(m3Brect(b.x, 176 - h, 90, h, h > 100 ? m3Bpal.panel : m3Bpal.panel2, m3Bpal.green, 1.6, 4))
        parts.push(m3Btxt(b.x + 45, 170 - h, b.e, 12, m3Bpal.orange, 'middle', 'bold'))
        parts.push(m3Btxt(b.x + 45, 194, b.label, 12.5, m3Bpal.greenInk, 'middle', 'bold'))
      }
      parts.push(m3Btxt(80, 212, '1', 12, m3Bpal.mid, 'middle'))
      parts.push(m3Btxt(275, 212, '4  (Z² = 4)', 12, m3Bpal.mid, 'middle'))
      parts.push(m3Btxt(470, 212, '9  (Z² = 9)', 12, m3Bpal.mid, 'middle'))
      return m3Bsvg(W, H, 'The ionization bars 13.6, 54.4 and 122.4 eV rising as the squares 1, 4, 9', parts)
    }

export const lessonMod3B: Lesson = {
  id: 'mod-energy-level-arithmetic',
  number: '3.2',
  title: "Energy-Level Arithmetic",
  concepts: [
    'the Bohr radius a0 = 0.529 angstrom',
    'the energy ladder En = -13.6/n squared eV',
    'orbital speeds vn = c/137/n',
    'the orbital period ladder Tn = T1 n cubed',
    'ionization energy 13.6 eV',
    'hydrogenic ions and Z-squared scaling',
    'the virial split KE = -E',
    'the continuum convergence',
  ],
  objectives: [
    'derive the Bohr radius a0 = 5.2918e-11 m and the orbital ladder r_n = n^2 a0 from the two postulates, and evaluate r_n for any n',
    'compute the orbital speeds v_n = v1/n with v1 = 2.1877e6 m/s = c/137 and the period ladder T_n = T1 n^3',
    'derive and read the energy ladder E_n = -13.6/n^2 eV, quote every level from memory at n = 1..6, and explain the shrinking gaps and the continuum convergence',
    'apply the virial split KE = -E and U = 2E to any level as an instant check-sum',
    'scale the whole ladder to hydrogenic ions through E_n(Z) = -13.6 Z^2/n^2 eV and evaluate He+ and Li2+ ionization potentials',
  ],
  prerequisites: ['mod-bohrs-rescue', 'mod-einsteins-equation', 'mod-plancks-postulate'],
  sources: ['codata-2018', 'bohr-1913', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Seat 3.1 left the rescue standing on two postulates: the stable orbits and the angular-momentum ladder $L = n\\hbar$. Neither alone buys a number — one is a classical motion rule, the other a quantum bookkeeping rule. The model starts paying out the moment the two are made to hold hands: one orbit must simultaneously satisfy the classical force balance AND carry exactly $n\\hbar$ of angular momentum. That double membership is not generous; it admits only a countable set of orbits, and every physical property of the hydrogen atom — its size, its speeds, its clock, its energies — falls out of that set as arithmetic. This lesson runs that arithmetic carefully, because the JEE and NEET papers do: the $E_n = -13.6/n^2\\ \\text{eV}$ ladder is one of the most-asked results in the modern-physics unit." },
    { kind: 'heading', text: "From the Postulates to the Radii" },
    { kind: 'para', text: "An orbit is said to be a Bohr orbit when it satisfies the two postulates at once. The classical half is the force balance: the Coulomb pull of the proton supplies exactly the centripetal force the circling electron needs. In symbols, $\\frac{k_e e^2}{r^2} = \\frac{m_e v^2}{r}$, where $k_e = 8.9875517923 \\times 10^9\\ \\text{N\\cdot m^2/C^2}$ is the Coulomb constant, $e = 1.602176634 \\times 10^{-19}\\ \\text{C}$ the elementary charge, and $m_e = 9.1093837015 \\times 10^{-31}\\ \\text{kg}$ the electron mass. Notice what this equation does NOT say: it says nothing about which radii are allowed. Run classically, it admits a continuum of circular orbits — every radius, every speed, a rented universe with no rules about rent." },
    { kind: 'para', text: "The quantum half closes the door. Bohr's second postulate demands $m_e v r = n\\hbar$ with $n = 1, 2, 3, \\ldots$ and $\\hbar = 1.054571817 \\times 10^{-34}\\ \\text{J\\cdot s}$. Now we have two equations in the two unknowns $r$ and $v$ for each integer $n$, and the system solves cleanly. Take the balance, multiply both sides by $r^2/m_e$, and get $v^2 r = k_e e^2/m_e$. Square the quantum condition: $v^2 r^2 = n^2 \\hbar^2/m_e^2$. Dividing the second by the first kills $v^2$ and hands over the radii; dividing the other way hands over the speeds. The radius of the $n$-th orbit is $r_n = n^2 a_0$ with the Bohr radius $a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2}$." },
    { kind: 'para', text: "Evaluate the constant once and the whole ladder follows. With the CODATA-2018 constants, $a_0 = 5.2918 \\times 10^{-11}\\ \\text{m} = 0.529\\ \\text{Å}$ — the print OpenStax's University Physics carries, and the same number NCERT's Example 12.3 reconstructs backwards from the ionization energy (it starts from 13.6 eV and lands on $r = 5.3 \\times 10^{-11}\\ \\text{m}$ at two-significant-figure rounding). So the first orbit is $r_1 = a_0 = 0.529\\ \\text{Å}$, the second $r_2 = 4a_0 = 2.117\\ \\text{Å}$, the third $r_3 = 9a_0 = 4.763\\ \\text{Å}$. The scale is honest: real atoms measure about $1\\ \\text{Å}$ across, and the $n = 1$ orbit sits inside that ruler. But the ladder grows as $n^2$, so the $n = 10$ orbit would span $52.9\\ \\text{Å}$ — larger than any real atom cares to host. In practice the ladder is a ground-floor building; the upper floors exist in the arithmetic and thin out toward the continuum." },
    { kind: 'derivation', title: "The radius ladder from the two postulates", statement: "Find the allowed circular orbits of the hydrogen atom under the Coulomb balance and the angular-momentum ladder.", steps: [
      { label: "Balance the forces", formula: "\\frac{k_e e^2}{r^2} = \\frac{m_e v^2}{r}", explanation: "The Coulomb pull is the centripetal force; multiply through by $r^2/m_e$ to read it as $v^2 r = k_e e^2/m_e$." },
      { label: "Quantise the angular momentum", formula: "m_e v r = n\\hbar", explanation: "Bohr's second postulate; square both sides to get $v^2 r^2 = n^2 \\hbar^2 / m_e^2$." },
      { label: "Divide the squared condition by the balance", formula: "r = \\frac{n^2 \\hbar^2}{m_e k_e e^2}", explanation: "The $v^2$ cancels and the radius emerges quantised in $n^2$." },
      { label: "Name the constant", formula: "a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2} = 5.2918 \\times 10^{-11}\\ \\text{m}", explanation: "The Bohr radius collects the four constants into one length; numerically $r_n = n^2 a_0$." },
    ], result: "The allowed radii are $r_n = n^2 a_0$ with $a_0 = 0.529\\ \\text{Å}$: a rung-per-integer ladder of orbit sizes, $0.529$, $2.117$, $4.763$, $\\ldots$ Å." },
    { kind: 'para', text: "The derivation is worth pausing over, because its economy is the model's whole charm. Two lines went in — one classical, one quantum — and a complete orbital architecture came out: sizes, speeds, periods, energies, all woven into a single family of formulas. Nothing in the derivation knew about spectra; nothing was adjusted to make the numbers pretty. That is the difference between a model that interpolates and a model that predicts: the Bohr arithmetic ran dry of adjustable knobs the moment the two postulates were written down, and every number that followed was either going to match the atom or embarrass the postulates. The next three sections watch it match." },
    { kind: 'callout', tone: 'insight', title: "No free parameters", text: "Look at what went into $a_0$: $\\varepsilon_0$, $\\hbar$, $m_e$, $e$ — three constants of nature and one unit of charge. Nothing was fitted to hydrogen's spectrum, nothing was tuned to the atom's size. The model measured the atom before anyone measured it precisely: the predicted ground orbit $0.529\\ \\text{Å}$ lands inside the atomic ruler that chemistry already knew, and the predicted ionization energy lands on the 13.6 eV that experiment had reported. That is what a postulate-driven theory buys when it is right." },
    { kind: 'example', title: "Compute the radius, the speed and the energy of the third Bohr orbit.", steps: [
      "Sol. The third orbit carries $n = 3$, so every ladder formula reads $n^2 = 9$ and $1/n = 1/3$.",
      "Take the radius first: $r_3 = 9 a_0 = 9 \\times 5.2918 \\times 10^{-11}\\ \\text{m} = 4.7626 \\times 10^{-10}\\ \\text{m} = 4.763\\ \\text{Å}$.",
      "Now, the speed: $v_3 = v_1/3 = 2.1877 \\times 10^6 / 3 = 7.2923 \\times 10^5\\ \\text{m/s}$.",
      "The energy preview (derived fully below): $E_3 = -13.6057/9 = -1.5117\\ \\text{eV}$.",
      "Hence the third orbit: radius $4.763\\ \\text{Å}$, speed $7.29 \\times 10^5\\ \\text{m/s}$, energy $-1.51\\ \\text{eV}$ — a slower, higher, shallower electron.",
    ], answer: "$r_3 = 4.763\\ \\text{Å}$, $v_3 = 7.29 \\times 10^5\\ \\text{m/s}$, $E_3 = -1.51\\ \\text{eV}$" },
    { kind: 'heading', text: "The Speeds and the Ground-State Clock" },
    { kind: 'para', text: "Divide the force balance the other way and the speeds fall out: $v_n = \\frac{k_e e^2}{n\\hbar}$. Collect the constants once — $v_1 = \\frac{k_e e^2}{\\hbar} = 2.1877 \\times 10^6\\ \\text{m/s}$ — and read it against the speed of light: $v_1/c = 1/137.036$. The ratio has a name and a career of its own: $\\alpha = 1/137.036$ is said to be the fine-structure constant, the small number that keeps surfacing whenever quantum mechanics meets electromagnetism. In this model it is simply the ground-state speed as a fraction of light speed: the hydrogen electron runs its fastest lap at a 137th of $c$ — fast, but safely non-relativistic, which is exactly why the model is allowed to stay classical about the motion." },
    { kind: 'para', text: "The speeds shrink as $1/n$: $v_2 = 1.0938 \\times 10^6\\ \\text{m/s}$, $v_3 = 7.2923 \\times 10^5\\ \\text{m/s}$, and by $n = 8$ the electron crawls at $2.7 \\times 10^5\\ \\text{m/s}$. Pair each speed with its circumference and the clock follows: the orbital period is $T_n = \\frac{2\\pi r_n}{v_n} = T_1 n^3$ with $T_1 = 1.51983 \\times 10^{-16}\\ \\text{s}$. The ground state completes $6.58 \\times 10^{15}$ laps per second — and that frequency is not a throwaway number. Computing it from the energy instead, $f_{\\text{rev},1} = \\frac{2|E_1|}{h} = \\frac{2 \\times 2.1799 \\times 10^{-18}}{6.62607015 \\times 10^{-34}} = 6.5797 \\times 10^{15}\\ \\text{Hz}$, gives the same value exactly. The identity $f_{\\text{rev},n} = 2|E_1|/(h n^3)$ is pure Bohr arithmetic, and it is the hinge Bohr himself leaned on: in 3.4 it becomes the correspondence principle, the bridge along which quantum frequencies blend into classical ones." },
    { kind: 'list', items: [
      "The orbital register, in four lines: $r_n = n^2 a_0$ — the sizes grow quadratically.",
      "$v_n = v_1/n$ with $v_1 = c/137$ — the speeds fall hyperbolically.",
      "$T_n = T_1 n^3$ with $T_1 = 1.52 \\times 10^{-16}\\ \\text{s}$ — the outer orbits are slow on any atomic clock.",
      "$f_{\\text{rev},n} = 2|E_1|/(h n^3)$ — the revolution frequency equals twice the binding energy over Planck's constant, exactly.",
    ] },
    { kind: 'callout', tone: 'warn', title: "The outer orbits are sluggish", text: "The $n^3$ period ladder is easy to misread as gentle. It is not: $T_3 = 4.1035 \\times 10^{-15}\\ \\text{s}$ is already $27$ ground periods, and $T_{10} = 1.52 \\times 10^{-13}\\ \\text{s}$ is a thousandfold slowdown at just $n = 10$. An excited atom's outer electron is a slow mover; anything that must happen quickly in an atom happens near the ground rungs. The same $n^3$ law is why the correspondence register of lesson 3.4 needs large $n$ before the quantum frequencies slow down enough to look classical." },
    { kind: 'para', text: "The $c/137$ reading also fixes the model's margin of honesty. Relativity demands speeds comfortably below $c$ before classical mechanics is allowed to speak; one $137$th of light speed clears that bar with a factor of a hundred to spare, so the non-relativistic arithmetic of this lesson is trustworthy for hydrogen. The margin narrows as $Z$ grows — helium's stripped electron runs at $c/68.5$, lithium's at $c/45.7$, and by high-$Z$ ions the relativistic corrections are no longer ignorable — which is exactly where the fine-structure corrections of the deep books begin. The survey book stays in the honest zone: hydrogen, He$^+$, Li$^{2+}$, and the promise that the deep registers wait for the electrons that run faster." },
    { kind: 'figure', caption: "The orbital ladder to scale: radii growing as $n^2$ (arcs at $a_0$, $4a_0$, $9a_0$), the speeds falling as $1/n$, and the side ledger carrying the period and revolution-frequency register.", svg: m3BFigOrbits() },
    { kind: 'figure', caption: "The orbital-speed profile $v_n = v_1/n$ across the first eight orbits: the ground state runs at $c/137$, and the curve collapses toward stillness as the ladder climbs toward the continuum.", svg: m3BFigSpeed() },
    { kind: 'para', text: "Three numbers from this section are worth carrying around as the atom's vital statistics. The size $a_0 = 0.529\\ \text{Å}$ tells you how big one electron's territory is; the speed $v_1 = c/137$ tells you how fast that territory is patrolled; the clock $T_1 = 1.52 \\times 10^{-16}\\ \text{s}$ tells you the tempo of everything that happens inside. Every other orbit is a square and a reciprocal away: square the $n$ for the size, divide it in for the speed, cube it for the lap time. The compound reading is the exam hall's fastest tool — a question naming any single orbit is really asking for three instant scalings of these three constants, and none of the three requires re-deriving anything." },
    { kind: 'heading', text: "The Energy Ladder" },
    { kind: 'para', text: "The energy of a circular orbit is the kinetic energy of the motion plus the potential energy of the pull: $E = \\frac{1}{2} m_e v^2 - \\frac{k_e e^2}{r}$. The force balance lets us replace the kinetic half exactly — from $\\frac{m_e v^2}{r} = \\frac{k_e e^2}{r^2}$ we read $\\frac{1}{2} m_e v^2 = \\frac{k_e e^2}{2r}$. Substituting, $E = \\frac{k_e e^2}{2r} - \\frac{k_e e^2}{r} = -\\frac{k_e e^2}{2r}$. The total is negative — the signature of a bound orbit, the electron held in a well it must pay to leave — and it is exactly half the potential's magnitude. Feed in the radius ladder $r_n = n^2 a_0$ and the energies quantise in the same breath as the sizes." },
    { kind: 'definition', title: "The binding energy", text: "The constant $E_1 = \\frac{m_e k_e^2 e^4}{2\\hbar^2} = 13.6057\\ \\text{eV} = 2.1799 \\times 10^{-18}\\ \\text{J}$ is said to be the binding energy of hydrogen — the energy needed to pull the ground-state electron entirely free. The full ladder reads $E_n = -\\frac{13.6057}{n^2}\\ \\text{eV}$, printed in every exam hall as $E_n = -\\frac{13.6}{n^2}\\ \\text{eV}$." },
    { kind: 'figure', caption: "The hydrogen energy ladder to scale: the levels $n = 1$ through $6$ at $-13.6$, $-3.40$, $-1.51$, $-0.85$, $-0.544$ and $-0.378\\ \\text{eV}$, the ionization arrow of $13.6\\ \\text{eV}$, and the gaps visibly shrinking toward the $E = 0$ continuum.", svg: m3BFigLadder() },
    { kind: 'para', text: "Read the ladder as a table and the structure announces itself. The second level sits at exactly one quarter of the ground depth: $E_2 = -13.6057/4 = -3.4014\\ \\text{eV}$. Then $-1.5117$, $-0.8504$, $-0.5442$, $-0.3779\\ \\text{eV}$ for $n = 3$ through $6$, and by $n = 10$ the level is a whisper at $-0.1361\\ \\text{eV}$. The gaps between neighbours shrink fast — $E_1 - E_2 = 10.20\\ \\text{eV}$, but $E_2 - E_3 = 1.89\\ \\text{eV}$, $E_3 - E_4 = 0.66\\ \\text{eV}$ — and the rungs crowd so tightly that by $n = 11$ ($|E_{11}| = 0.1124\\ \\text{eV}$) the depth is under one hundredth of the ground's. That crowding is the ladder's honest ending: it does not stop, it dissolves into the continuum of free-electron energies at $E = 0$." },
    { kind: 'table', caption: "The Bohr ladder for hydrogen, $n = 1$ through $6$ — every cell from the pinned register ($r_n = n^2 a_0$, $v_n = 2.1877 \\times 10^6/n\\ \\text{m/s}$, $E_n = -13.6057/n^2\\ \\text{eV}$).", head: ['n', 'radius (Å)', 'speed (10⁶ m/s)', 'energy (eV)'], rows: [
      ['1', '0.529', '2.19', '−13.60'],
      ['2', '2.117', '1.09', '−3.40'],
      ['3', '4.763', '0.73', '−1.51'],
      ['4', '8.467', '0.55', '−0.85'],
      ['5', '13.229', '0.44', '−0.54'],
      ['6', '19.050', '0.36', '−0.38'],
    ] },
    { kind: 'para', text: "The ground row is the one the world checks first. The ionization energy of hydrogen — the measured price of stripping the atom — is $13.6\\ \\text{eV}$, and the ladder's floor sits at exactly that depth: the model predicted the atom's most famous number from four constants, with no fitting. NCERT's Example 12.3 runs the register backwards as a cross-check: start from the experimental $13.6\\ \\text{eV}$, and the orbit arithmetic returns $r = 5.3 \\times 10^{-11}\\ \\text{m}$ and $v = 2.2 \\times 10^6\\ \\text{m/s}$ — the same radius and speed this lesson derived forward. A theory that produces the same numbers from both ends of the calculation is a theory worth trusting one more step, and the next step is the virial split." },
    { kind: 'para', text: "One more structural note before the split — because the ladder's shape is itself a prediction. The depths falling as $1/n^2$ means the photon energies do too: the jump from $n_i$ down to $n_f$ pays out a photon sized by $1/n_f^2 - 1/n_i^2$, a formula this lesson has already effectively written without saying so. Every spectral series hydrogen owns is that one subtraction read across the ladder — small $n_f$ high in the ultraviolet, $n_f = 2$ landing in the visible, larger $n_f$ sliding into the infrared. Lesson 3.3 turns that subtraction into the complete census; here it is enough to see that the ladder's geometry and the spectrum's architecture are the same fact wearing two costumes." },
    { kind: 'formula', name: "The energy ladder", latex: "E_n = -\\frac{13.6\\,Z^2}{n^2}\\ \\text{eV}", note: "hydrogenic atoms and ions; $Z = 1$ for hydrogen — the exam hall's most-quoted line" },
    { kind: 'formula', name: "The radius ladder", latex: "r_n = \\frac{n^2 a_0}{Z}, \\quad a_0 = 0.529\\ \\text{Å}", note: "the Bohr radius divided by the nuclear charge" },
    { kind: 'formula', name: "The speed ladder", latex: "v_n = \\frac{Z \\cdot 2.19 \\times 10^6}{n}\\ \\text{m/s} = \\frac{Z}{n} \\cdot \\frac{c}{137}", note: "the fine-structure constant reading of the ground-state speed" },
    { kind: 'formula', name: "The ionization potential", latex: "E_{\\text{ion}}(Z) = 13.6\\,Z^2\\ \\text{eV}", note: "the escape price from the ground rung — 13.6, 54.4, 122.4 eV for Z = 1, 2, 3" },
    { kind: 'heading', text: "The Virial Split" },
    { kind: 'para', text: "For any circular orbit under an inverse-square pull, the energy splits in a fixed ratio — not by accident of this model but by a classical theorem the Bohr orbits inherit. The virial split for the Coulomb problem is worth a formal statement: the electron is said to obey the virial split when its kinetic energy equals the negative of its total energy and its potential energy equals twice the total: $KE = -E$ and $U = 2E$. The proof is the two lines already on the table. From the force balance, $KE = \\frac{1}{2} m_e v^2 = \\frac{k_e e^2}{2r}$; but $E = -\\frac{k_e e^2}{2r}$, so $KE = -E$ on the nose. And the potential $U = -\\frac{k_e e^2}{r}$ is twice that: $U = 2E$. The split is a tautology's tautology — $KE + U = -E + 2E = E$ — but it is a diagnostic one: half the binding depth is motion, double the binding depth is pull." },
    { kind: 'para', text: "The split earns its keep as an instant check-sum on every level. At the ground rung: $E_1 = -13.6057\\ \\text{eV}$, so the electron's kinetic energy is $+13.6057\\ \\text{eV} = 2.1799 \\times 10^{-18}\\ \\text{J}$ and the potential is $-27.2114\\ \\text{eV}$. At $n = 2$: $E_2 = -3.4014\\ \\text{eV}$, so $KE = +3.4014\\ \\text{eV}$ and $U = -6.8028\\ \\text{eV}$. Any exam answer that violates the split — a kinetic energy larger than the binding depth, a potential that is not exactly $-2 \\times$ the total — is wrong before the arithmetic finishes. The split also prices the jumps: lifting the electron from $n = 1$ to $n = 2$ costs $E_2 - E_1 = -3.4014 - (-13.6057) = +10.2043\\ \\text{eV}$, and the reverse fall pays it back as one ultraviolet photon of $10.20\\ \\text{eV}$ — the Lyman-alpha line, whose exact wavelength the series census of 3.3 will compute." },
    { kind: 'figure', caption: "The virial split panel for the $n = 2$ level: $KE = +3.40\\ \\text{eV}$ against $PE = -6.80\\ \\text{eV}$ summing to the total $-3.40\\ \\text{eV}$ — the fixed one-to-two ratio every Bohr orbit obeys.", svg: m3BSolVirial() },
    { kind: 'table', caption: "The virial register read down the ladder — the fixed one-to-two split on every rung.", head: ['n', 'total E (eV)', 'KE = −E (eV)', 'PE = 2E (eV)'], rows: [
      ['1', '−13.60', '+13.60', '−27.21'],
      ['2', '−3.40', '+3.40', '−6.80'],
      ['3', '−1.51', '+1.51', '−3.02'],
      ['4', '−0.85', '+0.85', '−1.70'],
    ] },
    { kind: 'callout', tone: 'exam', title: "Exam corner — the ladder and the split", text: "JEE Main and NEET ask the $E_n = -13.6/n^2\\ \\text{eV}$ ladder nearly every year, usually as an ionization or a jump energy; JEE Advanced favours the virial shape ($KE = -E$) and the $Z^2$ scaling for He$^+$ and Li$^{2+}$. Exam-style: know the six ground-floor levels cold ($-13.6$, $-3.40$, $-1.51$, $-0.85$, $-0.544$, $-0.378\\ \\text{eV}$), the three ionization potentials ($13.6$, $54.4$, $122.4\\ \\text{eV}$), and the speed reading $v_1 = c/137$ — the three facts answer most ladder questions in under a minute." },
    { kind: 'heading', text: "Hydrogenic Ions: The Z-Squared Scaling" },
    { kind: 'para', text: "Nothing in the derivation used the fact that the proton's charge is exactly $e$ except the balancing force, so swap the nucleus for one of charge $+Ze$ and rerun the same two lines. The balance becomes $\\frac{k_e (Ze)(e)}{r^2} = \\frac{m_e v^2}{r}$; the quantum condition $m_e v r = n\\hbar$ does not change. The pair now solves to $r_n(Z) = \\frac{n^2 a_0}{Z}$, $v_n(Z) = \\frac{Z v_1}{n}$, and $E_n(Z) = -\\frac{13.6\\,Z^2}{n^2}\\ \\text{eV}$. The whole ladder compresses by $Z$ in size, speeds up by $Z$, and deepens by $Z^2$ in energy. One electron in the field of a bare nucleus of any charge is said to be a hydrogenic ion, and the entire register above is its complete mechanics." },
    { kind: 'para', text: "The ionic register pays off immediately. Helium's electron stripped of its partner faces $Z = 2$: the ionization potential quadruples to $E_{\\text{ion}}(\\text{He}^+) = 13.6057 \\times 4 = 54.4228\\ \\text{eV}$ (printed $54.4\\ \\text{eV}$), the ground radius halves to $a_0/2 = 2.6459 \\times 10^{-11}\\ \\text{m}$, and the ground speed doubles to $2\\alpha c = 4.3754 \\times 10^6\\ \\text{m/s}$. Lithium doubly ionised faces $Z = 3$: ionization $122.4512\\ \\text{eV}$ (printed $122.4$), radius $a_0/3$, speed $3\\alpha c$. The ionization ladder $13.6 : 54.4 : 122.4\\ \\text{eV}$ is the $1 : 4 : 9$ law in plain sight — three squares of the nuclear charge wearing electron-volts." },
    { kind: 'theorem', title: "The Z-squared law", text: "For every hydrogenic ion, $E_n(Z) = -\\frac{13.6\\,Z^2}{n^2}\\ \\text{eV}$, $r_n(Z) = \\frac{n^2 a_0}{Z}$, $v_n(Z) = \\frac{Z v_1}{n}$. The ionization potentials form the exact squares $13.6\\,Z^2\\ \\text{eV}$: $13.6$, $54.4$, $122.4$, $217.7\\ \\text{eV}$ for $Z = 1, 2, 3, 4$." },
    { kind: 'para', text: "One cross-identity in the ionic ladder is too pretty to skip. The helium ion's second level sits at $E_2(\\text{He}^+) = -54.4228/4 = -13.6057\\ \\text{eV}$ — precisely the hydrogen ground depth, resurfaced one rung up. Push further: $\\text{He}^+$ at $n = 4$ sits at $-3.4014\\ \\text{eV}$, the hydrogen $n = 2$ depth. The reason is pure arithmetic: $Z^2/n^2$ takes the value $1$ whenever $n = Z$ times the hydrogen level that matches. The spectral echo is real — helium-ion lines reappear at the hydrogen positions scaled fourfold in photon energy — and the deep atomic-physics book picks that register up where this survey leaves it named." },
    { kind: 'para', text: "The radius and speed ladders scale too, and their ionic readings matter for how the ions behave in fields. $r_n(Z) = n^2 a_0/Z$: the helium ion's ground orbit is $a_0/2 = 2.6459 \\times 10^{-11}\\ \\text{m}$ — half hydrogen's — and lithium's is $a_0/3$. Smaller orbits mean tighter binding and higher escape prices, which is why multiply-ionised atoms hold their last electron so fiercely and why the $Z^2$ register prices the deep-X-ray lines of heavy atoms. $v_n(Z) = Zv_1/n$: the same stripped helium electron pats its half-size territory at $4.3754 \\times 10^6\\ \\text{m/s}$. Size, speed, and depth move together — one nuclear charge, three coordinated scalings — and the exam questions that mix all three are testing exactly this coordination." },
    { kind: 'figure', caption: "The $Z^2$ scaling drawn once: the H, He$^+$ and Li$^{2+}$ ladders side by side, ground depths $-13.6$, $-54.4$, $-122.4\\ \\text{eV}$ — the $1 : 4 : 9$ compression that one diagram carries for every hydrogenic ion.", svg: m3BFigZ() },
    { kind: 'example', title: "Evaluate the helium ion's ground state completely: radius, speed, binding energy.", steps: [
      "Sol. For He$^+$, $Z = 2$; every hydrogen-ground quantity rescales — radius by $1/Z$, speed by $Z$, energy by $Z^2$.",
      "Take the radius: $r_1(\\text{He}^+) = a_0/2 = 5.2918 \\times 10^{-11}/2 = 2.6459 \\times 10^{-11}\\ \\text{m}$.",
      "Now, the speed: $v_1(\\text{He}^+) = 2 v_1 = 2 \\times 2.1877 \\times 10^6 = 4.3754 \\times 10^6\\ \\text{m/s}$ — twice $c/137$, i.e. $c/68.5$.",
      "The binding: $E_1(\\text{He}^+) = -13.6057 \\times 4 = -54.4228\\ \\text{eV}$ — the ionization potential.",
      "Hence the He$^+$ ground state: $2.6459 \\times 10^{-11}\\ \\text{m}$, $4.3754 \\times 10^6\\ \\text{m/s}$, $54.4\\ \\text{eV}$ — smaller, faster, four times harder to strip.",
    ], answer: "$r_1 = 2.646 \\times 10^{-11}\\ \\text{m}$, $v_1 = 4.375 \\times 10^6\\ \\text{m/s}$, $E_{\\text{ion}} = 54.4\\ \\text{eV}$" },
    { kind: 'heading', text: "Reading the Ladder in the Exam Hall" },
    { kind: 'para', text: "The ladder questions come in four families, and every family is one scaling away from the register. The depth family asks for $E_n$ at some $n$: divide $13.6$ by $n^2$ and attach the minus sign — $E_5 = -13.6/25 = -0.544\\ \\text{eV}$, no thought required. The jump family asks what a fall from $n_i$ to $n_f$ emits: subtract the depths, $13.6(1/n_f^2 - 1/n_i^2)$ — the $2 \\to 1$ fall pays $10.20\\ \\text{eV}$, the $3 \\to 2$ fall pays $1.89\\ \\text{eV}$. The escape family asks what ionization costs from level $n$: the depth $13.6/n^2$ as a positive price — $3.40\\ \\text{eV}$ from $n = 2$. The ionic family bolts a $Z^2$ onto any of the first three. Four families, one formula each, and every number in this lesson's register is the answer key." },
    { kind: 'para', text: "Two slips own most of the lost marks, and both are ladders walked into the wrong column. The first is the $Z$ versus $Z^2$ confusion: the radius scales as $1/Z$, the speed as $Z$, the energy as $Z^2$ — applying any of the three to the wrong column turns a two-mark answer into a zero. The second is the total-versus-potential confusion at a level: the potential energy at $n = 2$ is $-6.80\\ \\text{eV}$ but the total is $-3.40\\ \\text{eV}$; the virial split ($KE = -E$, $U = 2E$) is the thirty-second check that catches it. Make the split a reflex — total energy, kinetic half, potential double — and the whole family becomes self-marking." },
    { kind: 'list', items: [
      "The depth family: $E_n = -13.6/n^2\\ \\text{eV}$ — quote the six ground-floor levels from memory and answer by inspection.",
      "The jump family: $\\Delta E = 13.6(1/n_f^2 - 1/n_i^2)\\ \\text{eV}$ — the photon energy is the depth difference, always positive on a fall.",
      "The escape family: ionization from $n$ costs $+13.6/n^2\\ \\text{eV}$ — the depth worn as a price tag.",
      "The ionic family: multiply depths by $Z^2$, radii by $1/Z$, speeds by $Z$ — three columns, never mixed.",
    ] },
    { kind: 'example', title: "A hydrogen electron absorbs a 12.09 eV photon. Which orbit does it land on, and can it absorb a 3.00 eV photon from there?", steps: [
      "Sol. Absorption is a climb: the final depth must be $E_1 + 12.09 = -13.6057 + 12.09 = -1.5157\\ \\text{eV}$ deep.",
      "Take the ladder match: $-13.6/9 = -1.5117\\ \\text{eV}$ — the $n = 3$ level, within the photon's printed precision.",
      "Now, the second question: from $n = 3$, the available climbs are to $n = 4$ ($1.51 - 0.85 = 0.66\\ \\text{eV}$) and up — none equals $3.00\\ \\text{eV}$.",
      "The continuum starts $1.5117\\ \\text{eV}$ above $n = 3$; a $3.00\\ \\text{eV}$ photon ionizes the atom instead of landing it anywhere.",
      "Hence the climb lands on $n = 3$, and the $3.00\\ \\text{eV}$ photon is not absorbed as a line — it ionizes. Quantised ladders accept only their own rungs.",
    ], answer: "n = 3; the 3.00 eV photon ionizes rather than lands" },
    { kind: 'heading', text: "What the Ladder Buys" },
    { kind: 'para', text: "Set the ledger down and count. From four constants — $m_e$, $e$, $\\hbar$, and the Coulomb strength — the model produced the atom's size ($a_0 = 0.529\\ \\text{Å}$), its ground speed ($c/137$), its clock ($T_1 = 1.52 \\times 10^{-16}\\ \\text{s}$, $6.58 \\times 10^{15}$ revolutions per second), the six-level energy floor ($-13.6$ down to $-0.378\\ \\text{eV}$), the ionization potential ($13.6\\ \\text{eV}$), and the ionic scaling law ($Z^2$) that prices helium's stripped electron at $54.4\\ \\text{eV}$ and lithium's at $122.4\\ \\text{eV}$. None of it was fitted. The two postulates did all the work; the arithmetic in this lesson is the model's entire content for the hydrogenic register." },
    { kind: 'para', text: "The ladder also ends honestly, and the ending matters. It does not terminate at some top rung — it dissolves, the gaps shrinking until the discrete lines blend into the continuum of free-electron energies at $E = 0$. The convergence test is one line: $|E_{11}| = 0.1124\\ \\text{eV}$ is already under a hundredth of the ground depth, and the ratio falls as $1/n^2$ without limit. That graded dissolving into freedom is precisely the structure the spectra census needs, and it is why lesson 3.3 can turn this ladder into every ultraviolet, visible and infrared line hydrogen owns. The remaining question — why should angular momentum come in integer packets of $\hbar$ at all? — is the one the rescue left open, and lesson 3.4 answers it with a standing wave." },
    { kind: 'para', text: "It is equally honest to count what the ladder does NOT yet buy. It prices the depths but not the line intensities (which jumps happen often, which rarely); it quantises the orbits but not the electron's exact path (a modern orbit is a probability cloud, not a racetrack); it says nothing about why helium's TWO electrons resist the same treatment. Those debts are real, and lesson 3.4 records them before the survey hands the register to the deep books. But the debts do not touch this lesson's claim: for the energy ladder — the register every exam hall asks about — the two postulates plus this arithmetic are the whole story, and the numbers hold." },
    { kind: 'terms', items: [
      { term: 'Bohr radius (a₀)', def: "The ground-orbit radius $a_0 = 4\\pi\\varepsilon_0 \\hbar^2/(m_e e^2) = 5.2918 \\times 10^{-11}\\ \\text{m} = 0.529\\ \\text{Å}$ — the atom's natural length unit, built from four constants with nothing fitted." },
      { term: 'binding energy (E₁)', def: "The ground-state depth $E_1 = 13.6057\\ \\text{eV} = 2.1799 \\times 10^{-18}\\ \\text{J}$ — the ionization energy of hydrogen and the ladder's unit of currency." },
      { term: 'the energy ladder', def: "$E_n = -13.6/n^2\\ \\text{eV}$: the level energies of hydrogen, quartering in depth each rung up, dissolving into the continuum at $E = 0$." },
      { term: 'the continuum', def: "The set of free-electron energies above $E = 0$; the ladder's crowding upper rungs grade into it, which is why spectra show series limits rather than a highest line." },
      { term: 'hydrogenic ion', def: "Any one-electron system in the field of a bare nucleus of charge $+Ze$ — H, He$^+$, Li$^{2+}$ — whose complete mechanics is the hydrogen ladder scaled by $1/Z$ in radius and $Z^2$ in energy." },
      { term: 'the virial split', def: "The fixed ratio $KE = -E$, $U = 2E$ on every circular Coulomb orbit: half the binding depth is motion, double the binding depth is pull." },
      { term: 'the fine-structure constant', def: "$\\alpha = 1/137.036$ — the ground-state speed as a fraction of light speed, and the small parameter that keeps quantum arithmetic honest against relativity." },
      { term: 'the period ladder', def: "$T_n = T_1 n^3$ with $T_1 = 1.51983 \\times 10^{-16}\\ \\text{s}$; the revolution frequency $f_{\\text{rev},n} = 2|E_1|/(h n^3)$ exactly — the hinge of the correspondence principle." },
      { term: 'the exam families', def: "The four question shapes the ladder generates: depths ($13.6/n^2$), jumps ($13.6(1/n_f^2 - 1/n_i^2)$), escapes ($+13.6/n^2$ from level $n$), and ionic scalings ($Z^2$ on depths) — one formula each, all answered from this lesson's register." },
    ] },

    { kind: 'quiz', title: 'Self-check — the energy ladder', items: [
      {
        q: 'The radius of the third Bohr orbit of hydrogen is:',
        options: ['0.529 Å — that is the ground orbit itself', '2.117 Å — that is the n = 2 orbit, 4a₀', '4.763 Å — r₃ = 9a₀ = 9 × 0.529 Å', '8.467 Å — that is the n = 4 orbit, 16a₀', '21.2 Å — that misreads the ladder as linear in n'],
        answer: 2,
        explain: "The radius ladder grows as n²: r₃ = 9a₀ = 9 × 5.2918 × 10⁻¹¹ m = 4.7626 × 10⁻¹⁰ m = 4.763 Å. Option 0 is r₁, option 1 is r₂ = 4a₀, option 3 is r₄ = 16a₀, and option 4 wrongly scales linearly (30a₀ would be 15.9 Å anyway — 21.2 Å matches nothing on the ladder).",
      },
      {
        q: 'The total energy of the electron in the second Bohr orbit is:',
        options: ['−3.40 eV — E₂ = −13.6/4', '−1.51 eV — that is E₃, one rung higher', '−13.6 eV — that is the ground level E₁', '−0.85 eV — that is E₄', '−6.80 eV — that is the potential energy at n = 2, not the total'],
        answer: 0,
        explain: "E₂ = −13.6057/2² = −3.4014 eV, exactly one quarter of the ground depth. The −6.80 eV option is the classic virial slip: the potential energy at n = 2 is U = 2E = −6.80 eV, but the TOTAL energy is −3.40 eV, with KE = +3.40 eV making up the difference.",
      },
      {
        q: 'The ionization potential of the helium ion He⁺ is:',
        options: ['13.6 eV — that is hydrogen (Z = 1)', '27.2 eV — that scales linearly in Z; the law is quadratic', '6.8 eV — that scales as 1/Z, backwards', '122.4 eV — that is Li²⁺ (Z = 3)', '54.4 eV — 13.6 × Z² = 13.6 × 4'],
        answer: 4,
        explain: "The Z² law prices every hydrogenic ground state at 13.6 Z² eV. For He⁺, Z = 2: 13.6057 × 4 = 54.4228 eV. The 27.2 eV option applies Z once instead of squared — the single most common exam slip on this register; 122.4 eV belongs to Li²⁺ where Z = 3.",
      },
      {
        q: 'The ratio v₂/v₁ of the orbital speeds in the second and first Bohr orbits is:',
        options: ['4 — that is the radius ratio r₂/r₁, not the speeds', '1/4 — that is E₂/E₁, the energy quartering', '2 — backwards; the outer orbits are slower', '1/2 — vₙ = v₁/n', '1 — the speeds are not equal; they fall as 1/n'],
        answer: 3,
        explain: "The speed ladder is vₙ = v₁/n = αc/n, so v₂/v₁ = 1/2: the second orbit runs at 1.0938 × 10⁶ m/s against the ground state's 2.1877 × 10⁶ m/s. The radius ladder (4×) and the energy ladder (quartering) both point the opposite way to the speeds — keeping the three ladders separate is the whole exam game here.",
      },
      {
        q: 'The revolution frequency of the electron in the ground Bohr orbit is:',
        options: ['6.58 × 10¹⁵ Hz — f = 2|E₁|/h exactly', '3.29 × 10¹⁵ Hz — that is |E₁|/h, half the value', '1.64 × 10¹⁵ Hz — a quartering with no origin', '6.58 × 10¹⁴ Hz — a factor-of-ten slip', '1.32 × 10¹⁶ Hz — that doubles the correct value'],
        answer: 0,
        explain: "The exact Bohr identity f_rev,1 = 2|E₁|/h = 2 × 2.1799 × 10⁻¹⁸ J / 6.62607015 × 10⁻³⁴ J·s = 6.5797 × 10¹⁵ Hz. The factor of 2 is the virial split talking: the kinetic energy is |E₁|, and f = v/2πr = mv²/h = 2KE/h = 2|E₁|/h. The identity returns as the correspondence principle in lesson 3.4.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the level arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the radius of the second Bohr orbit in metres and in angstroms.', solution: [
          "Sol. The radius ladder is rₙ = n²·a₀ with a₀ = 5.2918 × 10⁻¹¹ m.",
          "Take n = 2: r₂ = 4a₀ = 4 × 5.2918 × 10⁻¹¹ = 2.1167 × 10⁻¹⁰ m.",
          "Convert: 1 Å = 10⁻¹⁰ m, so r₂ = 2.117 Å.",
          "Hence r₂ = 2.1167 × 10⁻¹⁰ m = 2.117 Å — four ground radii wide.",
          "Check with the ladder ratio: r₂/r₁ = 4 — the second orbit spans four ground radii, the n² law in one glance.",
        ], answer: "r₂ = 2.1167 × 10⁻¹⁰ m = 2.117 Å" },
        { q: 'Evaluate the total energy of the electron in the third Bohr orbit.', solution: [
          "Sol. The energy ladder reads Eₙ = −13.6057/n² eV.",
          "Take n = 3: E₃ = −13.6057/9.",
          "Compute: 13.6057/9 = 1.5117, so E₃ = −1.5117 eV.",
          "Hence E₃ = −1.51 eV — one ninth of the ground depth, exactly as the n² law demands.",
        ], answer: "E₃ = −1.5117 eV ≈ −1.51 eV" },
      ] },
      { level: 'L2', questions: [
        { q: 'Find the orbital speed of the electron in the second Bohr orbit.', solution: [
          "Sol. The speed ladder is vₙ = v₁/n with v₁ = 2.1877 × 10⁶ m/s.",
          "Take n = 2: v₂ = 2.1877 × 10⁶/2.",
          "Compute: v₂ = 1.0938 × 10⁶ m/s.",
          "Hence v₂ = 1.09 × 10⁶ m/s — the second orbit runs at half the ground speed, i.e. c/274.",
        ], answer: "v₂ = 1.0938 × 10⁶ m/s" },
        { q: 'How much energy does it take to ionize a hydrogen atom whose electron already sits in the n = 2 level?', solution: [
          "Sol. Ionization from level n costs +|Eₙ| — the climb from the level to the continuum at E = 0.",
          "Take E₂ = −3.4014 eV.",
          "The price is the depth: +3.4014 eV.",
          "Hence 3.40 eV — a quarter of the ground-state ionization energy, which is why excited atoms are so easily stripped.",
        ], answer: "3.40 eV (the depth |E₂|)" },
        { q: 'Compute the orbital period of the electron in the n = 2 orbit.', solution: [
          "Sol. The period ladder is Tₙ = T₁·n³ with T₁ = 1.51983 × 10⁻¹⁶ s.",
          "Take n = 2: T₂ = 8 T₁.",
          "Compute: T₂ = 8 × 1.51983 × 10⁻¹⁶ = 1.21586 × 10⁻¹⁵ s.",
          "Hence T₂ = 1.22 × 10⁻¹⁵ s — eight ground periods for the bigger, slower lap.",
          "Check the shape: T₂/T₁ = 8 = 2³ — the n³ law confirmed by the ratio alone.",
        ], answer: "T₂ = 1.2159 × 10⁻¹⁵ s" },
      ] },
      { level: 'L3', questions: [
        { q: 'A hydrogen electron falls from n = 2 to n = 1. What photon energy does the fall emit?', figures: [{ caption: 'The 2 → 1 fall on the level ladder: the gap from −3.40 to −13.60 eV pays out one 10.20 eV ultraviolet photon — THIS fall, THIS gap, THIS photon.', svg: m3BSolJump() }], solution: [
          "Sol. The frequency condition prices the photon: hν = Eᵢ − E_f.",
          "Take E₂ = −3.4014 eV and E₁ = −13.6057 eV.",
          "Compute: ΔE = −3.4014 − (−13.6057) = +10.2043 eV.",
          "Check with the ladder shortcut: E₁ − E₂ = E₁(1 − 1/4) = 10.2043 eV ✓.",
          "Hence 10.20 eV — the Lyman-alpha ultraviolet photon, the deepest gap on the whole ladder.",
          "Cross-check with the hc ladder: 1239.842/10.2043 = 121.5 nm — the ultraviolet Lyman-alpha wavelength, which lesson 3.3 computes as 121.57 nm from the spectral register.",
        ], answer: "10.20 eV" },
        { q: 'Evaluate the fourth Bohr level of hydrogen, and state how many ground depths it holds.', solution: [
          "Sol. E₄ = −13.6057/4² = −13.6057/16.",
          "Compute: 13.6057/16 = 0.8504, so E₄ = −0.8504 eV.",
          "Read the depth ratio: 0.8504/13.6057 = 1/16.",
          "Hence E₄ = −0.85 eV — one sixteenth of the ground depth; the n² law quarters the depth again from n = 2 (1/4 → 1/16).",
        ], answer: "E₄ = −0.8504 eV (1/16 of E₁)" },
        { q: 'Evaluate the total energy of the He⁺ ion when its electron is in the n = 2 level.', figures: [{ caption: 'The He⁺ ladder compressed by Z² = 4: its n = 2 level lands exactly on −54.4/4 = −13.6 eV — the hydrogen ground depth resurfaced one rung up.', svg: m3BSolHe() }], solution: [
          "Sol. For He⁺, Z = 2: Eₙ(Z) = −13.6057 Z²/n² eV.",
          "Take Z = 2, n = 2: E₂ = −13.6057 × 4/4.",
          "The Z² and n² cancel: E₂ = −13.6057 eV.",
          "Hence E₂(He⁺) = −13.6 eV — the hydrogen GROUND depth, met again one rung up the helium ladder; the Z²/n² arithmetic takes the value 1 wherever n = Z.",
        ], answer: "E₂(He⁺) = −13.60 eV" },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the ionization potential of the Li²⁺ ion (the lithium atom stripped of both electrons), and verify the 1 : 4 : 9 ladder.', figures: [{ caption: 'The ionization bars 13.6 / 54.4 / 122.4 eV standing in the exact ratio 1 : 4 : 9 — THIS panel is the Z² law measured in electron-volts.', svg: m3BSolBars() }], solution: [
          "Sol. Li²⁺ is hydrogenic with Z = 3: E_ion = 13.6057 Z² eV.",
          "Take Z = 3: E_ion = 13.6057 × 9.",
          "Compute: 13.6057 × 9 = 122.4512 eV.",
          "Verify the ladder: 13.6 : 54.4 : 122.4 = 1 : 4 : 9 exactly — the squares of the nuclear charges.",
          "Hence 122.45 eV (printed 122.4 eV).",
        ], answer: "E_ion(Li²⁺) = 122.45 eV" },
        { q: 'Which Bohr orbit has a total energy of −0.544 eV?', solution: [
          "Sol. Invert the ladder: −0.544 = −13.6057/n², so n² = 13.6057/0.544.",
          "Compute: n² = 25.01 — one fifth of 13.6057 is 2.7211, and 0.544 × 5 = 2.72 ✓.",
          "Hence n = 5 — the level printed −0.544 eV on the ladder table; its depth is exactly one twenty-fifth of the ground's.",
        ], answer: "n = 5" },
        { q: 'Use the virial split to state the kinetic energy of the electron in the n = 3 orbit without any new arithmetic.', solution: [
          "Sol. The virial split reads KE = −E on every Bohr orbit.",
          "Take E₃ = −1.5117 eV.",
          "Then KE = −E₃ = +1.5117 eV.",
          "Hence KE(n = 3) = +1.51 eV = 2.4214 × 10⁻¹⁹ J — half the ground-state kinetic energy, one ninth of it, exactly as the n² ladder dictates.",
          "Check the split: KE + PE = 1.5117 + (−3.0234) = −1.5117 eV = E₃ — the one-to-two ratio closing the books.",
        ], answer: "KE = +1.5117 eV" },
      ] },
      { level: 'L5', questions: [
        { q: 'Express the ground-state speed of He⁺ as a fraction of the speed of light.', solution: [
          "Sol. The ionic speed ladder is vₙ(Z) = Z·v₁/n with v₁ = αc.",
          "Take Z = 2, n = 1: v₁(He⁺) = 2αc.",
          "Compute: v₁ = 2 × 2.1877 × 10⁶ = 4.3754 × 10⁶ m/s, and 2α = 2/137.036 = 1/68.5.",
          "Hence v₁(He⁺) = c/68.5 — the stripped helium electron runs at 1.46 percent of light speed, twice its hydrogen cousin.",
          "Check the radius half of the law: r₁(He⁺) = a₀/2 — smaller orbit AND faster electron, the two ionic scalings keeping the same balance.",
        ], answer: "v₁(He⁺) = 4.3754 × 10⁶ m/s = c/68.5" },
        { q: 'Compute the orbital period and the revolution frequency at n = 10.', solution: [
          "Sol. The period ladder is Tₙ = T₁n³; the frequency ladder its exact reciprocal.",
          "Take n = 10: T₁₀ = 1000 × T₁ = 1000 × 1.51983 × 10⁻¹⁶ s.",
          "Compute: T₁₀ = 1.51983 × 10⁻¹³ s.",
          "The frequency: f = 1/T₁₀ = 6.5797 × 10¹² Hz — a thousandfold slowdown from the ground clock.",
          "Hence T₁₀ = 1.52 × 10⁻¹³ s and f_rev,10 = 6.58 × 10¹² Hz — the ladder slows toward classical speeds, which is the correspondence principle's raw material.",
        ], answer: "T₁₀ = 1.5198 × 10⁻¹³ s; f_rev,10 = 6.58 × 10¹² Hz" },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove from the force balance alone that KE = −E on every Bohr orbit, and verify numerically at the ground state.', solution: [
          "Sol. Start from the balance: m_ev²/r = k_e e²/r², so m_ev² = k_e e²/r.",
          "Halve it: KE = m_ev²/2 = k_e e²/2r.",
          "The total energy on a Bohr orbit is E = KE − k_e e²/r = k_e e²/2r − k_e e²/r = −k_e e²/2r.",
          "Compare: KE = +k_e e²/2r = −E — proven in two lines.",
          "Verify at n = 1: E₁ = −13.6057 eV, so KE should be +13.6057 eV = 2.1799 × 10⁻¹⁸ J; the direct compute m_ev₁²/2 = 9.1093837015 × 10⁻³¹ × (2.1876913 × 10⁶)²/2 = 2.1799 × 10⁻¹⁸ J ✓.",
          "Hence the split is exact: KE = −E = |E| on every rung — half the binding is motion.",
        ], answer: "KE = −E (verified: 2.1799 × 10⁻¹⁸ J at n = 1)" },
        { q: 'Estimate how tightly the upper ladder crowds the continuum: evaluate |E₁₁| and compare it with the ground depth.', solution: [
          "Sol. The convergence test: |Eₙ| = 13.6057/n² eV.",
          "Take n = 11: |E₁₁| = 13.6057/121.",
          "Compute: |E₁₁| = 0.1124 eV.",
          "Compare: |E₁₁|/|E₁| = 0.1124/13.6057 = 1/121 — already under one percent of the ground depth.",
          "Hence by n = 11 the ladder sits within 0.11 eV of freedom, and the 1/n² tail closes it onto the continuum — the reason spectra show series limits rather than a highest line.",
        ], answer: "|E₁₁| = 0.1124 eV = |E₁|/121 < |E₁|/100" },
      ] },
    ] },
  ],
}

/* ==================================================================
/**
 * SEAT C — lesson 3.3 "The Series Census" (id mod-the-series-census,
 * export lessonMod3C). EXAM-GAP LANE RUN 39 whole-chapter swarm,
 * modern-physics ch.3, part file for the orchestrator to assemble into
 * ch-03.ts. ORCHESTRATOR-WRITTEN per the amendment-5 ladder (two empty
 * seat deaths — the run-27/28 precedent's end path).
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch03-wip/
 * pin_check_mod3.py (148/148 GREEN, run BEFORE any prose): the spectral
 * register R_H = 1.0967758e7 m⁻¹ (reduced mass; the OpenStax print
 * 1.09737e7 = R_inf = E1/(h·c) = 1.0973731568539e7 rounded, the honest
 * 5.4e-4 note); 1/λ = R_H(1/n_f² − 1/n_i²); the series limits scaling as
 * n_f²×91.176 nm — Lyman 91.18, Balmer 364.71 (the classic 3646 Å print),
 * Paschen 820.59, Brackett 1458.82, Pfund 2279.41 nm; Lyman alpha 121.57,
 * beta 102.57, gamma 97.25 nm; Balmer H-alpha 656.47 nm vacuum (air
 * 656.28, the /1.00028 note), H-beta 486.27 (air 486.13), H-gamma 434.17
 * (air 434.05), H-delta 410.29 (air 410.17); Paschen alpha 1875.63, beta
 * 1282.17 nm; Brackett alpha 4052.28 nm; Pfund alpha 7459.88 nm; the
 * visible-window census (380-700 nm hosts Balmer members only); photon
 * energies via hc = 1239.842 eV·nm — E(3→2) 1.88865 (print 1.89), E(4→2)
 * 2.54968 (2.55), E(2→1) 10.19872 (10.2), E(3→1) 12.08737 (12.09),
 * E(4→1) 12.74839 (12.75), E(5→2) 2.85564 (2.86) eV; the R_inf-register
 * difference 13.6057×(1/4−1/9) = 1.88968 eV (the 5.4e-4 refinement).
 *
 * Quiz key [4,3,1,3,2] (probed FREE against the live shipped library).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the OpenStax/NCERT ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the BOOK_FORMAT vivid table)          */
/* ------------------------------------------------------------------ */
const m3Cpal = {
  ink: '#1e293b',
  mid: '#64748b',
  green: '#16a34a',
  greenInk: '#166534',
  lime: '#65a30d',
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
const m3Cfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m3Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const m3Ctxt = (x: number, y: number, s: string, size = 13, c = m3Cpal.ink, anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-family="${m3Cfont}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const m3Cln = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.6, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m3Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.4, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

/* ------------------------------------------------------------------ */
/* figure 1 — the full series map (vertical wavelength axis)           */
/* ------------------------------------------------------------------ */
const m3CFigMap = (): string => {
  const W = 860, H = 470
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(430, 36, 'the five series of hydrogen on one wavelength axis (log scale)', 14, m3Cpal.greenInk, 'middle', 'bold'))
  // log x-axis: 91..7460 nm -> x 170..790
  const xOf = (nm: number) => 170 + (Math.log10(nm / 91) / Math.log10(7460 / 91)) * 620
  // the visible strip 380-700 nm, full plot height
  parts.push(m3Crect(xOf(380), 66, xOf(700) - xOf(380), 316, m3Cpal.panel, m3Cpal.sep, 1.2, 2))
  parts.push(m3Ctxt((xOf(380) + xOf(700)) / 2, 58, 'VISIBLE 380-700', 11.5, m3Cpal.amber, 'middle', 'bold'))
  // the five series rows: name at left, bar from limit to alpha on the axis
  const rows: Array<{ name: string; nf: number; alpha: number; limit: number; y: number; c: string }> = [
    { name: 'Lyman (to n_f = 1)', nf: 1, alpha: 121.57, limit: 91.18, y: 100, c: m3Cpal.orange },
    { name: 'Balmer (to n_f = 2)', nf: 2, alpha: 656.47, limit: 364.71, y: 158, c: m3Cpal.greenInk },
    { name: 'Paschen (to n_f = 3)', nf: 3, alpha: 1875.63, limit: 820.59, y: 216, c: m3Cpal.tealInk },
    { name: 'Brackett (to n_f = 4)', nf: 4, alpha: 4052.28, limit: 1458.82, y: 274, c: m3Cpal.amber },
    { name: 'Pfund (to n_f = 5)', nf: 5, alpha: 7459.88, limit: 2279.41, y: 332, c: m3Cpal.red },
  ]
  for (const S of rows) {
    parts.push(m3Ctxt(158, S.y + 4, S.name, 12, S.c, 'end', 'bold'))
    parts.push(m3Crect(xOf(S.limit), S.y - 9, Math.max(xOf(S.alpha) - xOf(S.limit), 6), 18, 'none', S.c, 1.4, 3))
    parts.push(m3Cln(xOf(S.limit), S.y, xOf(S.alpha), S.y, S.c, 2.2))
    parts.push(m3Ctxt(xOf(S.alpha) - 4, S.y - 14, `α ${S.alpha.toFixed(S.alpha > 1000 ? 0 : 2)}`, 11, S.c, 'end'))
    parts.push(m3Ctxt(xOf(S.limit), S.y + 24, `limit ${S.limit.toFixed(S.limit > 1000 ? 0 : 2)}`, 11, S.c, 'middle'))
  }
  // the axis
  parts.push(m3Cln(170, 356, 790, 356, m3Cpal.mid, 1.5))
  for (const nm of [91.18, 200, 400, 800, 1600, 3200, 6400]) {
    parts.push(m3Cln(xOf(nm), 356, xOf(nm), 362, m3Cpal.mid, 1.2))
    parts.push(m3Ctxt(xOf(nm), 378, `${nm.toFixed(nm < 100 ? 0 : 0)}`, 10.5, m3Cpal.mid, 'middle'))
  }
  parts.push(m3Ctxt(430, 398, 'wavelength (nm, log scale) — each bar runs from its series limit to its alpha line', 12, m3Cpal.mid, 'middle'))
  parts.push(m3Ctxt(430, 424, 'The series census at a glance: only the Balmer bar (n_f = 2) crosses the visible strip; every deeper lane lives in the infrared.', 12, m3Cpal.teal, 'middle'))
  return m3Csvg(W, H, 'The five hydrogen spectral series as bars on a logarithmic wavelength axis with the visible strip', parts)
}

/* ------------------------------------------------------------------ */
/* figure 2 — the Balmer spectrum bar (visible window)                 */
/* ------------------------------------------------------------------ */
const m3CFigBalmer = (): string => {
  const W = 860, H = 330
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  const xOf = (nm: number) => 100 + ((nm - 380) / 320) * 660
  parts.push(m3Crect(100, 120, 660, 54, m3Cpal.paper, m3Cpal.green, 1.8, 6))
  parts.push(m3Ctxt(430, 108, 'the visible window 380-700 nm', 13, m3Cpal.greenInk, 'middle', 'bold'))
  const lines: Array<{ nm: number; lab: string; c: string; sub: string; anchor: string }> = [
    { nm: 656.47, lab: 'H-alpha 656.47', c: m3Cpal.orange, sub: '(air 656.28)', anchor: 'end' },
    { nm: 486.27, lab: 'H-beta 486.27', c: m3Cpal.teal, sub: '(air 486.13)', anchor: 'middle' },
    { nm: 434.17, lab: 'H-gamma 434.17', c: m3Cpal.tealInk, sub: '(air 434.05)', anchor: 'middle' },
    { nm: 410.29, lab: 'H-delta 410.29', c: m3Cpal.mid, sub: '(air 410.17)', anchor: 'end' },
  ]
  for (const L of lines) {
    const x = xOf(L.nm)
    parts.push(m3Crect(x - 3.5, 122, 7, 50, L.c, '', 0, 2))
    parts.push(m3Cln(x, 184, x, 202, m3Cpal.mid, 1.2))
    const ax = L.anchor === 'end' ? x - 8 : L.anchor === 'start' ? x + 8 : x
    parts.push(m3Ctxt(ax, 218, L.lab, 11.5, m3Cpal.ink, L.anchor as any, 'bold'))
    parts.push(m3Ctxt(ax, 234, L.sub, 10.5, m3Cpal.mid, L.anchor as any))
  }
  for (const nm of [397.0, 388.9, 383.5]) {
    const x = xOf(nm)
    parts.push(m3Crect(x - 2, 122, 4, 50, m3Cpal.mid, '', 0, 1.5))
  }
  parts.push(m3Ctxt(196, 262, 'the higher members crowd toward the violet edge (397.0, 388.9, 383.5 ...)', 11, m3Cpal.mid, 'start'))
  parts.push(m3Ctxt(88, 148, 'limit', 11.5, m3Cpal.red, 'end', 'bold'))
  parts.push(m3Ctxt(88, 164, '364.71', 11.5, m3Cpal.red, 'end'))
  parts.push(m3Ctxt(88, 180, '(UV)', 10.5, m3Cpal.red, 'end'))
  parts.push(m3Ctxt(430, 300, 'The Balmer census in the visible: four bright prints, a crowding violet edge, and the limit just past it.', 12, m3Cpal.teal, 'middle'))
  return m3Csvg(W, H, 'The Balmer lines positioned in the visible window with the crowding members and the limit', parts)
}

/* ------------------------------------------------------------------ */
/* figure 3 — transitions-on-levels with the series families           */
/* ------------------------------------------------------------------ */
const m3CFigLevels = (): string => {
  const W = 860, H = 440
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  const yOf = (n: number) => 392 - (n === 1 ? 0 : (n === 2 ? 120 : n === 3 ? 190 : n === 4 ? 235 : n === 5 ? 265 : 285))
  const levels = [1, 2, 3, 4, 5, 6]
  const energies: Record<number, string> = { 1: '−13.6', 2: '−3.40', 3: '−1.51', 4: '−0.85', 5: '−0.544', 6: '−0.378' }
  for (const n of levels) {
    const y = yOf(n)
    parts.push(m3Crect(140, y - 7, 260, 14, n === 1 ? m3Cpal.panel : m3Cpal.panel2, n === 1 ? m3Cpal.green : m3Cpal.grid, n === 1 ? 1.8 : 1.1, 3))
    parts.push(m3Ctxt(148, y + 4, `n = ${n}`, 11.5, m3Cpal.greenInk, 'start'))
    parts.push(m3Ctxt(392, y + 4, `${energies[n]} eV`, 11, m3Cpal.orange, 'end'))
  }
  parts.push(m3Cln(140, 62, 400, 62, m3Cpal.red, 1.6, '6 4'))
  parts.push(m3Ctxt(404, 66, 'E = 0 continuum', 11, m3Cpal.red, 'start'))
  const landings: Array<{ from: number; to: number; c: string; lab: string }> = [
    { from: 2, to: 1, c: m3Cpal.orange, lab: 'Lyman' },
    { from: 3, to: 1, c: m3Cpal.orange, lab: '' },
    { from: 4, to: 1, c: m3Cpal.orange, lab: '' },
    { from: 3, to: 2, c: m3Cpal.greenInk, lab: 'Balmer' },
    { from: 4, to: 2, c: m3Cpal.greenInk, lab: '' },
    { from: 5, to: 2, c: m3Cpal.greenInk, lab: '' },
    { from: 4, to: 3, c: m3Cpal.tealInk, lab: 'Paschen' },
    { from: 5, to: 3, c: m3Cpal.tealInk, lab: '' },
  ]
  let lane = 470
  const laneOf: Record<string, number> = {}
  for (const L of landings) {
    const key = L.lab || `f${L.from}${L.to}`
    if (!(key in laneOf)) laneOf[key] = (lane += 26)
    const x = laneOf[key]
    const y1 = yOf(L.from), y2 = yOf(L.to)
    parts.push(m3Cln(x, y1 - 6, x, y2 + 6, L.c, L.lab ? 2.2 : 1.3))
    parts.push(`<polygon points="${x},${y2 + 10} ${x - 4},${y2 + 20} ${x + 4},${y2 + 20}" fill="${L.c}"/>`)
    if (L.lab) parts.push(m3Ctxt(x, y1 - 12, L.lab, 12, L.c, 'middle', 'bold'))
  }
  parts.push(m3Crect(600, 150, 240, 44, m3Cpal.panel, m3Cpal.sep, 1.3, 5))
  parts.push(m3Ctxt(720, 168, 'the 3 → 2 fall (worked)', 11.5, m3Cpal.greenInk, 'middle', 'bold'))
  parts.push(m3Ctxt(720, 184, '656.47 nm — 1.89 eV', 12, m3Cpal.orange, 'middle', 'bold'))
  parts.push(m3Ctxt(60, 424, 'Every series is one landing lane: the arrow family falling to n_f = 1, 2, 3, ... and the photon sized by the depth gap.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The level-lane diagram with the Lyman, Balmer and Paschen arrow families', parts)
}

/* ------------------------------------------------------------------ */
/* figure 4 — the series-limit scaling ladder                          */
/* ------------------------------------------------------------------ */
const m3CFigLimits = (): string => {
  const W = 800, H = 380
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  const bars: Array<{ nf: number; nm: number; x: number }> = [
    { nf: 1, nm: 91.18, x: 110 },
    { nf: 2, nm: 364.71, x: 240 },
    { nf: 3, nm: 820.59, x: 370 },
    { nf: 4, nm: 1458.82, x: 500 },
    { nf: 5, nm: 2279.41, x: 630 },
  ]
  parts.push(m3Cln(90, 316, 750, 316, m3Cpal.mid, 1.5))
  for (const b of bars) {
    const h = (b.nm / 2279.41) * 230
    parts.push(m3Crect(b.x, 314 - h, 86, h, b.nf === 2 ? m3Cpal.panel : m3Cpal.panel2, m3Cpal.green, b.nf === 2 ? 2 : 1.3, 4))
    parts.push(m3Ctxt(b.x + 43, 306 - h, `${b.nm.toFixed(b.nm > 1000 ? 0 : 2)} nm`, 11, m3Cpal.orange, 'middle', 'bold'))
    parts.push(m3Ctxt(b.x + 43, 334, `n_f = ${b.nf}`, 12, m3Cpal.greenInk, 'middle'))
    parts.push(m3Ctxt(b.x + 43, 350, `×${b.nf * b.nf} = ${b.nf * b.nf}`, 10.5, m3Cpal.mid, 'middle'))
  }
  parts.push(m3Ctxt(400, 44, 'the limit law: λ_limit(n_f) = n_f² × 91.176 nm', 14, m3Cpal.greenInk, 'middle', 'bold'))
  parts.push(m3Ctxt(400, 66, 'one number — the Lyman limit — builds all five series ends', 12.5, m3Cpal.tealInk, 'middle'))
  parts.push(m3Ctxt(400, 372, 'The series-limit ladder: the Balmer bar (n_f = 2) at 364.71 nm — the classic 3646 Å print — and its four infrared siblings.', 12, m3Cpal.teal, 'middle'))
  return m3Csvg(W, H, 'The five series limits as bars growing as the squares of the landing level', parts)
}

/* ------------------------------------------------------------------ */
/* solution-figure builders                                            */
/* ------------------------------------------------------------------ */
const m3CSolHa = (): string => {
  const W = 560, H = 220
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(24, 36, 'the H-alpha compute, one line long', 13, m3Cpal.greenInk, 'start', 'bold'))
  parts.push(m3Ctxt(24, 74, '1/λ = R_H × (1/4 − 1/9) = R_H × 5/36', 13.5, m3Cpal.ink, 'start'))
  parts.push(m3Ctxt(24, 104, 'λ = 36/(5 × 1.0967758 × 10⁷) = 656.47 nm', 13.5, m3Cpal.orange, 'start', 'bold'))
  parts.push(m3Ctxt(24, 138, 'in air: 656.47/1.00028 = 656.28 nm (the lab print)', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 166, 'photon energy: 1239.842/656.47 = 1.89 eV', 12.5, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 198, 'THIS panel is the whole exercise: the subtraction, the wavelength, the energy.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The H-alpha one-line compute from the Rydberg subtraction to the photon energy', parts)
}

const m3CSolPaschen = (): string => {
  const W = 560, H = 220
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(24, 36, 'the Paschen-alpha compute (4 → 3)', 13, m3Cpal.greenInk, 'start', 'bold'))
  parts.push(m3Ctxt(24, 74, '1/λ = R_H × (1/9 − 1/16) = R_H × 7/144', 13.5, m3Cpal.ink, 'start'))
  parts.push(m3Ctxt(24, 104, 'λ = 144/(7 × 1.0967758 × 10⁷) = 1875.63 nm', 13.5, m3Cpal.orange, 'start', 'bold'))
  parts.push(m3Ctxt(24, 138, 'region check: 1875 nm > 700 nm → deep infrared', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 166, 'photon energy: 1239.842/1875.63 = 0.66 eV', 12.5, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 198, 'THIS panel: the same subtraction one landing lane deeper — smaller gap, longer wave.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The Paschen-alpha compute showing the smaller 4-to-3 gap and its infrared wavelength', parts)
}

const m3CSolLimit = (): string => {
  const W = 560, H = 220
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(24, 36, 'the limit law, derived at n_i → ∞', 13, m3Cpal.greenInk, 'start', 'bold'))
  parts.push(m3Ctxt(24, 74, '1/λ_limit = R_H × (1/n_f² − 0) = R_H/n_f²', 13.5, m3Cpal.ink, 'start'))
  parts.push(m3Ctxt(24, 104, 'λ_limit = n_f²/R_H = n_f² × 91.176 nm', 13.5, m3Cpal.orange, 'start', 'bold'))
  parts.push(m3Ctxt(24, 138, 'check n_f = 2: 4 × 91.176 = 364.71 nm ✓ (the Balmer limit)', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 166, 'check n_f = 3: 9 × 91.176 = 820.59 nm ✓ (the Paschen limit)', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 198, 'THIS panel: the infinite climb is the limit — one constant builds five series ends.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The series-limit derivation from the vanishing upper term', parts)
}
/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonMod3C: Lesson = {
  id: 'mod-the-series-census',
  number: '3.3',
  title: "The Series Census",
  concepts: [
    'the Rydberg formula',
    'the Lyman series',
    'the Balmer series',
    'the Paschen series',
    'series limits and the 91.18 nm law',
    'H-alpha at 656.47 nm',
    'the visible-window census',
    'emission and absorption spectra',
  ],
  objectives: [
    'derive the Rydberg formula 1/lambda = R(1/n_f squared - 1/n_i squared) from the frequency condition and the energy ladder',
    'quote every hydrogen series with its landing level, region, alpha line and limit from the pinned register',
    'compute any hydrogen line wavelength in under a minute and name its spectral region',
    'read the visible-window census: why Balmer alone owns the lines the eye sees, and where its members crowd',
    'apply the limit law lambda_limit = n_f squared x 91.176 nm and the air-versus-vacuum correction honestly',
  ],
  prerequisites: ['mod-energy-level-arithmetic', 'mod-bohrs-rescue', 'mod-einsteins-equation'],
  sources: ['codata-2018', 'openstax-up3-bohr', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "The energy ladder of 3.2 was a structure; this lesson reads it aloud. Every jump between two rungs pays a photon, and the photon's wavelength is the depth difference wearing a length: $\\frac{1}{\\lambda} = \\frac{E_1}{hc}\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)$. That single subtraction, iterated over all pairs of integers, is the complete census of hydrogen's light — the ultraviolet Lyman family, the visible Balmer four, the infrared Paschen, Brackett and Pfund families. The census was measured BEFORE the ladder existed (Balmer's empirical formula arrived in 1885, twenty-eight years before Bohr); the ladder's triumph is that it explains the census down to the fifth decimal. The JEE Main and NEET papers price this census every single year, usually through the alpha lines and the series limits." },
    { kind: 'para', text: "The measurement side of the census is worth one paragraph of respect, because the precision was earned with glass and patience. A discharge tube glows hydrogen; a slit and a prism or diffraction grating spread the glow; the lines land on a photographic plate or an eyepiece scale whose divisions were calibrated against known standards. The early spectroscopists — Angström, Balmer's colleague contemporaries, Lyman working in the vacuum ultraviolet where air itself absorbs, Paschen in the infrared — each extended the census one instrument-generation at a time. By 1913 the wavelengths were known to five significant figures across four octaves of light, waiting for a theory precise enough to be checked by them. The lesson's register carries those instruments' results; the arithmetic merely listens." },
    { kind: 'heading', text: "The Frequency Condition Becomes a Wavelength Formula" },
    { kind: 'para', text: "Bohr's third postulate prices the photon: $h\\nu = E_i - E_f$ for a fall from $n_i$ down to $n_f$. Seat 3.2's ladder says both depths: $E_i = -E_1/n_i^2$ and $E_f = -E_1/n_f^2$ with $E_1 = 13.6057\\ \\text{eV}$. Subtract and factor: $h\\nu = E_1\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)$. Now replace the frequency with its wavelength — $\\nu = c/\\lambda$ — and divide through by $hc$: the photon arithmetic collapses into one compact subtraction of inverse squares. The constant out front is $E_1/(hc)$, and it deserves its own name: this is the Rydberg constant, the number that Bohr's model produced from first principles and spectroscopy had already measured to five decimals." },
    { kind: 'para', text: "The constant has three faces, and each is worth naming once. As an energy ratio it is $E_1/(hc)$ — the ladder's depth written per unit wavelength. As a force register it reads $\\frac{m_e k_e^2 e^4}{4\\pi \\hbar^3 c}$ — the electron's mass, charge and the Coulomb strength combined into one number with the dimensions of inverse length. And as a measured quantity it is the most precisely known constant in all of spectroscopy, because every one of hydrogen's lines pins it down. A theory that PREDICTS such a number from four constants is not fitting the world; it is naming it. That is the quiet drama of this section: the subtraction is trivial school arithmetic, and the constant out front is the atom's entire electricity." },
    { kind: 'derivation', title: "The Rydberg formula from the frequency condition", statement: "Turn the photon condition $h\\nu = E_i - E_f$ into a wavelength law for the hydrogen ladder.", steps: [
      { label: "Price the photon", formula: "h\\nu = E_i - E_f = -\\frac{E_1}{n_i^2} + \\frac{E_1}{n_f^2}", explanation: "Both depths come from the ladder $E_n = -E_1/n^2$; the fall's energy is the depth difference." },
      { label: "Switch to wavelength", formula: "\\nu = \\frac{c}{\\lambda}", explanation: "Photons travel at $c$; dividing both sides by $c$ turns the frequency into the inverse wavelength." },
      { label: "Identify the constant", formula: "\\frac{1}{\\lambda} = \\frac{E_1}{hc}\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) = R_\\infty\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)", explanation: "The computed constant $R_\\infty = E_1/(hc) = 1.0973731568539 \\times 10^7\\ \\text{m}^{-1}$ — the ladder's depth per wavelength." },
      { label: "Refine with the reduced mass", formula: "R_H = \\frac{R_\\infty}{1 + m_e/m_p} = 1.0967758 \\times 10^7\\ \\text{m}^{-1}", explanation: "The proton wobbles: the electron orbits the pair's centre of mass, refining every hydrogen line by the fraction $m_e/m_p = 5.4462 \\times 10^{-4}$." },
    ], result: "The census law reads $\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)$ with $R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$ — one subtraction, one constant, every hydrogen line." },
    { kind: 'table', caption: "The complete series census of hydrogen — every cell from the pinned register (alpha = the first member, limit = the n_i → ∞ horizon).", head: ['series', 'landing n_f', 'region', 'alpha line (nm)', 'limit (nm)'], rows: [
      ['Lyman', '1', 'ultraviolet', '121.57', '91.18'],
      ['Balmer', '2', 'visible + near UV', '656.47', '364.71'],
      ['Paschen', '3', 'infrared', '1875.63', '820.59'],
      ['Brackett', '4', 'infrared', '4052.28', '1458.82'],
      ['Pfund', '5', 'far infrared', '7459.88', '2279.41'],
    ] },
    { kind: 'callout', tone: 'insight', title: "The subtraction is the spectrum", text: "Notice what the formula does NOT contain: no line-by-line fitting, no per-series constants. One subtraction $1/n_f^2 - 1/n_i^2$, iterated over the integers, builds every line hydrogen owns. Choose the landing level $n_f$ and you have chosen a SERIES — a family of lines whose wavelengths all share the same first term. That is why spectra organise themselves into families at all, and why the families crowd toward a limit: as $n_i \\to \\infty$ the second term vanishes and the wavelength settles onto $1/(R_H\\, n_f^2)$. The series limit is not a special line — it is the subtraction's own horizon." },
    { kind: 'heading', text: "The Rydberg Registers" },
    { kind: 'para', text: "The constant carries two registers, and the honest book names both. The model's own arithmetic gives $R_\\infty = 1.0973731568539 \\times 10^7\\ \\text{m}^{-1}$ — computed here as $E_1/(hc)$ with the CODATA constants, and agreeing with the CODATA print to all shown digits. But the electron does not orbit a fixed proton; it orbits the pair's common centre of mass, and the wobbling proton steals a slice of the motion. The fix is one division: $R_H = R_\\infty/(1 + m_e/m_p) = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$. The refinement is $5.4462 \\times 10^{-4}$ relative — small, but at five-decimal spectroscopy it is the difference between matching the lines and missing them. OpenStax's University Physics prints $R_H = 1.09737 \\times 10^7\\ \\text{m}^{-1}$; at its four-significant-figure rounding that print carries $R_\\infty$'s digits, and the reduced-mass ledger rides the fifth decimal." },
    { kind: 'para', text: "This lesson computes with $R_H$ — the register the actual hydrogen atom lives in — and quotes the OpenStax print as the named cross-check. At the three significant figures every exam answer carries, the two registers agree; at the fifth decimal, the reduced mass is exactly the physics that made Bohr's model famous, because it moved the prediction FROM approximately right TO spectroscopically exact. The same refinement scales every depth: the spectral photon energies differ from the $13.6/n^2$ ladder's own differences by that same $5.4 \\times 10^{-4}$ — invisible at three figures, decisive in the laboratory. The lesson flags it once here and lets the register carry the census." },
    { kind: 'para', text: "The reduced-mass story also has a family echo worth hearing. The same $1/(1 + m_e/m_p)$ refinement that fixes hydrogen's lines applies to every hydrogenic ion of 3.2 — but with the ELECTRON-to-NUCLEUS mass ratio, which shrinks as the nucleus grows. For He$^+$ the wobble is four times smaller ($m_e/m_{He} = 1.36 \\times 10^{-4}$); for heavy hydrogenic ions it vanishes into the fifth decimal. So the ionic registers of 3.2 and this census's registers meet twice: the $Z^2$ depth scaling AND a mass-dependent line shift that only the lightest systems feel. Deuterium — hydrogen with a doubled nucleus — shifts its lines by the mass ratio $m_e/m_d$, a half-strength wobble; the discovery of deuterium in 1931 was literally a fifth-decimal line-shift measurement." },
    { kind: 'para', text: "The measurement instruments earn a second sentence for the ultraviolet specifically, because the Lyman family hid from ordinary optics. Wavelengths below about $200\\ \\text{nm}$ are swallowed by air itself, so Lyman's family was measured in vacuum spectrographs — sealed light paths, special optics, photographic plates sensitive where the eye is blind. That instrumental fact explains the census's history: Balmer's visible four first, Paschen's infrared next, Lyman's ultraviolet family last and hardest. The ladder did not care about the difficulty — the subtractions sat waiting in the register for whichever instrument could reach them, and the theory's 1913 arrival simply read the whole census at once." },
    { kind: 'heading', text: "The Lyman Census" },
    { kind: 'para', text: "Fix the landing level at $n_f = 1$ and the formula traces the Lyman series — every fall in the atom that ends on the ground rung. Its alpha line is the $2 \\to 1$ fall: $\\frac{1}{\\lambda} = R_H(1 - \\frac{1}{4}) = R_H \\times \\frac{3}{4}$, so $\\lambda = \\frac{4}{3R_H} = 121.57\\ \\text{nm}$ — deep ultraviolet. The beta line ($3 \\to 1$) lands at $102.57\\ \\text{nm}$, the gamma ($4 \\to 1$) at $97.25\\ \\text{nm}$, and the members crowd downward toward the series limit at $91.18\\ \\text{nm}$ — the $\\infty \\to 1$ fall, the deepest jump the ladder can price. The whole family lives far below the visible window; the eye never sees it, but the instruments of solar physics read it constantly." },
    { kind: 'para', text: "The Lyman family's brightest member carries more astrophysics than any other single line in nature. Lyman-alpha at $121.57\\ \\text{nm}$ is the first rung of cold hydrogen's ladder: wherever hydrogen clouds sit between us and a bright ultraviolet source, the line's dark absorption shadow marks them, and the shadows stack into what astronomers call the Lyman-alpha forest — one absorption notch per cloud, a census of matter across billions of light-years. The same line glows in emission wherever hydrogen is being re-energised, from the sun's chromosphere to the earliest galaxies we can image. One subtraction, $3/4$ of $R_H$, and the instrument that maps the universe's largest structures falls out of a school-book formula." },
    { kind: 'list', items: [
      "Lyman alpha ($2 \\to 1$): $121.57\\ \\text{nm}$ — the deepest gap on the ladder, $10.20\\ \\text{eV}$ of photon.",
      "Lyman beta ($3 \\to 1$): $102.57\\ \\text{nm}$ — $12.09\\ \\text{eV}$.",
      "Lyman gamma ($4 \\to 1$): $97.25\\ \\text{nm}$ — $12.75\\ \\text{eV}$.",
      "The Lyman limit ($\\infty \\to 1$): $91.18\\ \\text{nm}$ — the ionization itself, $13.6\\ \\text{eV}$, wearing a wavelength.",
    ] },
    { kind: 'figure', caption: "The full series map: five families on one wavelength axis, each block's alpha line solid and its limit dashed — the Lyman block high in the ultraviolet, the Paschen, Brackett and Pfund blocks stretching into the infrared, and only Balmer's block crossing the visible band.", svg: m3CFigMap() },
    { kind: 'heading', text: "The Balmer Census and the Visible Window" },
    { kind: 'para', text: "Set $n_f = 2$ and the subtraction lands in the eye's own band. The series was the first known — Johann Balmer, a Swiss schoolteacher, fitted its four visible lines with a pure numerology formula in 1885, twenty-eight years before Bohr could say WHY the numbers worked. The census: H-alpha ($3 \\to 2$) at $656.47\\ \\text{nm}$ vacuum, H-beta ($4 \\to 2$) at $486.27\\ \\text{nm}$, H-gamma ($5 \\to 2$) at $434.17\\ \\text{nm}$, H-delta ($6 \\to 2$) at $410.29\\ \\text{nm}$. Beyond delta the members keep coming — the $7 \\to 2$ fall at $397.0\\ \\text{nm}$, then $388.9$, $383.5\\ \\text{nm}$ — crowding fast toward the Balmer limit at $364.71\\ \\text{nm}$, which sits just past the violet edge of the window. The four bright prints are the ones textbooks name; the crowding tail is the limit announcing itself." },
    { kind: 'para', text: "The window census deserves its own sentence, because the exams ask it: of the five series, ONLY Balmer sends members into the $380$–$700\\ \\text{nm}$ band the eye owns. The Lyman family sits entirely below $122\\ \\text{nm}$; the Paschen alpha lands at $1875.63\\ \\text{nm}$, already infrared; Brackett and Pfund live deeper still. Hydrogen's everyday colour — the pink-red glow of a discharge tube — is one line: H-alpha at $656.47\\ \\text{nm}$, a $1.89\\ \\text{eV}$ photon. Every astronomical observation of hydrogen clouds, every neon-tube glow explained, every nebula photographed in hydrogen-light rides on that one subtraction of squares." },
    { kind: 'para', text: "The eye's own reading of the census completes the register. H-alpha at $656.47\\ \\text{nm}$ sits in the red-orange band and dominates the glow because it is the family's widest-spaced strong gap; H-beta at $486.27\\ \\text{nm}$ reads cyan-teal; H-gamma at $434.17\\ \\text{nm}$ and H-delta at $410.29\\ \\text{nm}$ recede into blue-violet. Mix them and the hydrogen discharge takes its familiar pink cast — red dominant, the shorter lines lifting it toward magenta. The colour words are the eye's compression of the census, and every textbook spectrum photograph of a hydrogen tube is this paragraph made visible: four lines, four colours, one subtraction." },
    { kind: 'para', text: "H-alpha's astrophysical career deserves its own paragraph. The line at $656.47\\ \\text{nm}$ is the standard filter through which nebulae, solar prominences and star-forming regions are photographed: ionised hydrogen recombines, the electron cascades down the ladder, and the $3 \\to 2$ rung — one of the ladder's widest-spaced visible gaps — glows pink-red across light-years of gas. Astronomers call the objects HII regions and photograph them through filters a few nanometres wide, centred on exactly the wavelength this lesson computed. When the arithmetic of a school formula names the filter the observatories ship, the model's reach is no longer in doubt." },
    { kind: 'example', title: "Compute the H-alpha line completely: wavelength, the air correction, and the photon energy.", steps: [
      "Sol. The fall is $3 \\to 2$: the Rydberg subtraction reads $1/\\lambda = R_H\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = R_H \\times \\frac{5}{36}$.",
      "Take $R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$: $\\lambda = \\frac{36}{5 \\times 1.0967758 \\times 10^7} = 6.5647 \\times 10^{-7}\\ \\text{m} = 656.47\\ \\text{nm}$ vacuum.",
      "Now, the air correction: $n_{\\text{air}} = 1.00028$ at this wavelength, so $\\lambda_{\\text{air}} = 656.47/1.00028 = 656.28\\ \\text{nm}$ — the value printed in laboratories.",
      "The photon: $E = \\frac{1239.842}{656.47} = 1.8887\\ \\text{eV}$ — the print $1.89\\ \\text{eV}$.",
      "Hence H-alpha: $656.47\\ \\text{nm}$ vacuum, $656.28\\ \\text{nm}$ in air, $1.89\\ \\text{eV}$ — one subtraction, three registers.",
    ], answer: "H-alpha = 656.47 nm vacuum (656.28 nm air), 1.89 eV" },
    { kind: 'callout', tone: 'warn', title: "Air and vacuum are different registers", text: "The classic confusion: the vacuum compute gives $656.47\\ \\text{nm}$, the laboratory print says $656.28\\ \\text{nm}$, and neither is wrong. Light slows in air by the factor $n_{\\text{air}} = 1.00028$ at these wavelengths, so air wavelengths run SHORTER than vacuum wavelengths by about $0.028\\%$ — $0.19\\ \\text{nm}$ at H-alpha. The formula computes vacuum; the spectrometer in open air reads air. Always say which register you are quoting, and never split the difference between them — one is physics, the other is the room." },
    { kind: 'figure', caption: "The Balmer spectrum bar: the four bright members at their true positions with their air prints named, the crowding violet-edge members at $397.0$, $388.9$, $383.5\\ \\text{nm}$, and the $364.71\\ \\text{nm}$ limit sitting just past the window's edge.", svg: m3CFigBalmer() },
    { kind: 'heading', text: "The Infrared Series" },
    { kind: 'para', text: "Deeper landing lanes stretch the census into the infrared. The Paschen series ($n_f = 3$) opens with the $4 \\to 3$ fall at $1875.63\\ \\text{nm}$ — a $0.66\\ \\text{eV}$ photon, already twice the wavelength of anything the eye sees — and crowds toward its limit at $820.59\\ \\text{nm}$, which itself sits just beyond the visible red. The Brackett series ($n_f = 4$) runs from $4052.28\\ \\text{nm}$ toward $1458.82\\ \\text{nm}$; the Pfund series ($n_f = 5$) from $7459.88\\ \\text{nm}$ toward $2279.41\\ \\text{nm}$. Each family is the same subtraction with a bigger first term — shallower gaps, longer waves, weaker photons. The ladder's architecture guarantees the ordering: land higher up, and even the deepest fall into your lane carries less energy than the shallowest fall into a lower lane." },
    { kind: 'para', text: "The infrared families are the census's quiet end, but not a barren one. Paschen-alpha at $1875.63\\ \\text{nm}$ sits in a near-infrared window that Earth's atmosphere partly admits, and it is the workhorse line for mapping ionised hydrogen hidden behind dust — star-forming regions that H-alpha's visible light cannot reach. Brackett and Pfund lines ride still deeper windows and are read with specialised instruments. The physics never changed from lane to lane: the same subtraction, the same constant, the gaps simply shallower. What changed is the instrumentation — and that, too, is a lesson: the ladder's full census spans a factor of eighty in wavelength, from $91.18\\ \\text{nm}$ to $7459.88\\ \\text{nm}$, and no single instrument covers it; the census is a community effort." },
    { kind: 'example', title: "Compute the Paschen-alpha line and place it in its region.", steps: [
      "Sol. The fall is $4 \\to 3$: $1/\\lambda = R_H\\left(\\frac{1}{9} - \\frac{1}{16}\\right) = R_H \\times \\frac{7}{144}$.",
      "Compute: $\\lambda = \\frac{144}{7 \\times 1.0967758 \\times 10^7} = 1.8756 \\times 10^{-6}\\ \\text{m} = 1875.63\\ \\text{nm}$.",
      "Place it: $1875.63\\ \\text{nm} > 700\\ \\text{nm}$ — infrared, beyond the visible window's red edge.",
      "The photon: $E = \\frac{1239.842}{1875.63} = 0.661\\ \\text{eV}$ — a shallow-gap photon, as the ladder promised.",
      "Hence Paschen-alpha: $1875.63\\ \\text{nm}$, infrared, $0.66\\ \\text{eV}$ — the same subtraction, one lane deeper.",
    ], answer: "Paschen-alpha = 1875.63 nm (infrared), 0.66 eV" },
    { kind: 'figure', caption: "The transitions-on-levels diagram: the Lyman, Balmer and Paschen arrow families on the level lanes, with the worked $3 \\to 2$ chip carrying $656.47\\ \\text{nm}$ and $1.89\\ \\text{eV}$ — every series is one landing lane.", svg: m3CFigLevels() },
    { kind: 'heading', text: "The Limit-Scaling Law" },
    { kind: 'para', text: "Push the emitted electron's starting level to infinity and the subtraction collapses: $1/\\lambda_{\\text{limit}} = R_H/n_f^2$, so $\\lambda_{\\text{limit}} = \\frac{n_f^2}{R_H} = n_f^2 \\times 91.176\\ \\text{nm}$. One constant — the Lyman limit — builds all five series ends: $91.18\\ \\text{nm}$ for Lyman ($n_f = 1$), $364.71\\ \\text{nm}$ for Balmer, $820.59\\ \\text{nm}$ for Paschen, $1458.82\\ \\text{nm}$ for Brackett, $2279.41\\ \\text{nm}$ for Pfund. The scaling is the squares of the landing levels — the same $1 : 4 : 9 : 16 : 25$ ladder the ionic depths of 3.2 wore. The limit line is the series' horizon: below it (shorter wavelength) no member of that family can fall, because the ladder has no level deeper than the continuum." },
    { kind: 'para', text: "The limit is also where this lesson shakes hands with 3.2's convergence register. Seat 3.2 showed the energy ladder dissolving into the continuum — the rungs crowding as $1/n^2$ until they blend into freedom. The series limit is that dissolution seen in the spectrum: as $n_i \\to \\infty$ the emitted wavelengths pile up at $\\lambda_{\\text{limit}}$ exactly as the depths pile up at $E = 0$. And beyond the limit, the spectrum does not go dark — it continues as a faint CONTINUUM, the direct light of free electrons falling into bound levels from outside. Every hydrogen spectrum shows it: discrete lines crowding toward the limit, then the smooth continuum edge past it. The staircase and the ramp meet precisely where the ladder arithmetic says they must." },
    { kind: 'formula', name: "The Rydberg formula", latex: "\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\quad R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}", note: "the complete census law for hydrogen; $n_i > n_f$, both integers" },
    { kind: 'formula', name: "The limit law", latex: "\\lambda_{\\text{limit}}(n_f) = \\frac{n_f^2}{R_H} = n_f^2 \\times 91.176\\ \\text{nm}", note: "one constant builds every series limit — the exam hall's fastest check" },
    { kind: 'figure', caption: "The series-limit ladder: five bars at $91.18$, $364.71$, $820.59$, $1458.82$ and $2279.41\\ \\text{nm}$ — the Balmer bar highlighted at the classic $3646\\ \\text{Å}$ print.", svg: m3CFigLimits() },
    { kind: 'heading', text: "Reading a Line in Under a Minute" },
    { kind: 'para', text: "The exam questions on this census come in five shapes, and each is one formula away. The line family asks for a wavelength from a transition: run the subtraction $1/n_f^2 - 1/n_i^2$, divide by $R_H$, invert — four buttons of arithmetic. The region family asks where the line lives: compare with $380$–$700\\ \\text{nm}$; the landing level alone usually decides ($n_f = 1$ ultraviolet, $2$ visible, $3+$ infrared). The limit family quotes the law $\\lambda_{\\text{limit}} = n_f^2 \\times 91.176\\ \\text{nm}$ — five values, one multiplication each. The energy family rides the hc ladder $E = 1239.842/\\lambda$ with the wavelength in nanometres. The ionic family rescales everything by the $Z^2$ law for He$^+$ and Li$^{2+}$." },
    { kind: 'para', text: "Two registers save the most marks. First, the three alpha lines and three limits are worth memorising cold: Lyman-alpha $121.57\\ \\text{nm}$, H-alpha $656.47\\ \\text{nm}$, Paschen-alpha $1875.63\\ \\text{nm}$; the limits $91.18$, $364.71$, $820.59\\ \\text{nm}$ — with these six, half the questions are inspection answers, and the rest are interpolations between neighbours. Second, the region triage is a landing-level reflex: ANY Lyman line is ultraviolet, ANY Balmer line is visible or near-ultraviolet, ANY Paschen-or-deeper line is infrared — the landing level fixes the family's region, and the exam's region question answers itself before the arithmetic starts." },
    { kind: 'list', items: [
      "The line family: subtract $1/n_f^2 - 1/n_i^2$, divide by $R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$, invert.",
      "The region family: $n_f = 1$ ultraviolet, $n_f = 2$ visible, $n_f \\geq 3$ infrared — no arithmetic needed.",
      "The limit family: $\\lambda_{\\text{limit}} = n_f^2 \\times 91.176\\ \\text{nm}$ — five perfect squares wearing nanometres.",
      "The energy family: $E(\\text{eV}) = 1239.842/\\lambda(\\text{nm})$ — ch.2's ladder continues unchanged.",
      "The ionic family: He$^+$ rescales every hydrogen wavelength by $1/4$ in photon energy — the $Z^2$ law of 3.2 at work.",
    ] },
    { kind: 'callout', tone: 'exam', title: "Exam corner — the census register", text: "JEE Main asks the series census nearly every year — usually an alpha-line compute, a limit, or a region identification; NEET prefers the visible-window census and the energy of H-alpha. Exam-style: the fastest honest tools are the three memorised alpha lines, the limit law, and the hc ladder; every answer this lesson's register carries is reachable in under a minute by one of the five families above." },
    { kind: 'heading', text: "Emission and Absorption" },
    { kind: 'heading', text: "Emission and Absorption" },
    { kind: 'para', text: "The census reads identically in both directions. An excited gas EMITS the same set of wavelengths its atoms' falls produce: pass a current through rarefied hydrogen and the discharge glows in the exact lines the Rydberg subtraction predicts — a bright-line emission spectrum, the gas's fingerprint. Turn the experiment around — white light through cool hydrogen gas — and the SAME wavelengths vanish from the transmitted beam: every atom that can fall $3 \\to 2$ can also climb $2 \\to 3$, and it absorbs precisely the photon the fall would pay. The result is a dark-line absorption spectrum whose dark lines sit exactly on the emission lines' positions. The Fraunhofer lines in the sun's spectrum are the solar photosphere's absorption census; hydrogen's dark C and F lines are H-alpha and H-beta wearing sunglasses." },
    { kind: 'para', text: "The two spectra share the register but not the story: emission says WHERE the gas is hot, absorption says WHERE the gas is cool. Astronomers read the pairing like a thermometer — a nebula glowing in H-alpha is emitting where its hydrogen is excited; an interstellar cloud's dark Lyman-alpha shadow is absorbing where its hydrogen is cold. Back in the laboratory, the pairing is the census's own verification: the emission lines and the absorption lines land on the same wavelengths to the instrument's precision, exactly as the two-way frequency condition demands. One formula, one constant, two experiments, and the whole architecture of hydrogen's light confirmed from both ends." },
    { kind: 'heading', text: "The Model's Greatest Hour" },
    { kind: 'para', text: "The census is where the rescue of 3.1 stopped being a bold guess and became physics. The facts it explained were already old and famously odd: Balmer's 1885 formula fit the four visible lines with meaningless integers ($3^2, 4^2, 5^2, 6^2$ in the denominators), and by 1906 Lyman's ultraviolet family and Paschen's 1908 infrared family had stretched the same numerology across the whole spectrum. Nobody knew WHY the squares. Bohr's 1913 paper pointed at the puzzle and the ladder dissolved it: the squares were the QUANTISATION ITSELF — angular momentum in packets of $\\hbar$, rungs at $1/n^2$, photons priced by the depth differences. The formula that had been numerology for twenty-eight years became, in one paper, the theory's headline prediction." },
    { kind: 'para', text: "The victory had two layers, and the second is the deeper one. The first layer: the model got every series' STRUCTURE right — five families, the landing-level grouping, the crowding limits, the visible-window exclusivity of Balmer. The second layer: it got the CONSTANT right, and after the reduced-mass refinement of the wobble register, right to the fifth decimal — matching a century of spectroscopy that had measured $R_H$ without understanding it. When the full quantum mechanics of the 1920s re-derived the same $R_H$ from the Schrödinger equation, the number did not move. The census line positions stand today as one of physics' most exact theory-experiment agreements — the rescue's lasting monument, priced here in every line this lesson computed." },
    { kind: 'para', text: "The honest ledger carries the debts too, and they ride the NEXT lesson. The census prices WHERE the lines are; it does not price how BRIGHT each line is (that needs transition probabilities the model does not own), nor the fine-structure splitting that high-resolution instruments see inside H-alpha, nor helium's two-electron spectrum where the Bohr arithmetic has no purchase. Lesson 3.4 reads those debts plainly, then hands the register to the deep books. But nothing in the debts removes the triumph: the line POSITIONS — the census itself — the model owned completely, and the ownership is written in the five families this lesson's table carries." },
    { kind: 'para', text: "One last census before the terms block — the counts this lesson actually took. Five series, five landing levels, five limits spanning $91.18$ to $2279.41\\ \\text{nm}$ — a factor of twenty-five, exactly $5^2$ of course. Nine alpha-and-beta members computed or named across the families, every one a two-term subtraction. Four bright Balmer prints in the eye's window, three alpha lines worth memorising, one constant building everything, and one honest refinement (the reduced mass) holding the fifth decimal. The census is small enough to carry and deep enough to hand the deep books a running start — which is precisely what a survey chapter is for." },
    { kind: 'terms', items: [
      { term: 'the Rydberg formula', def: "$1/\\lambda = R_H(1/n_f^2 - 1/n_i^2)$ — the complete census law of hydrogen's spectrum; one subtraction per line." },
      { term: 'the Rydberg constant', def: "$R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$ (reduced mass) — the ladder's depth $E_1/(hc)$ refined by the proton's wobble; the OpenStax print $1.09737 \\times 10^7\\ \\text{m}^{-1}$ carries $R_\\infty$'s rounding." },
      { term: 'a spectral series', def: "The family of lines sharing one landing level $n_f$: Lyman ($1$), Balmer ($2$), Paschen ($3$), Brackett ($4$), Pfund ($5$) — each a subtraction with a fixed first term." },
      { term: 'a series limit', def: "$\\lambda_{\\text{limit}} = n_f^2 \\times 91.176\\ \\text{nm}$ — the $n_i \\to \\infty$ horizon of each family; the continuum crossing wearing a wavelength." },
      { term: 'H-alpha', def: "The $3 \\to 2$ fall at $656.47\\ \\text{nm}$ vacuum ($656.28\\ \\text{nm}$ air), $1.89\\ \\text{eV}$ — hydrogen's brightest visible line and the pink-red of every discharge tube." },
      { term: 'the visible-window census', def: "Of the five series, only Balmer sends members into the $380$–$700\\ \\text{nm}$ band; the Lyman family is entirely ultraviolet, the Paschen, Brackett and Pfund families entirely infrared." },
      { term: 'emission vs absorption spectra', def: "The same wavelengths read two ways: a hot gas emits bright lines where its atoms fall; a cool gas absorbs dark lines where its atoms climb — the fingerprint and its negative." },
      { term: 'the air/vacuum note', def: "Air wavelengths run shorter than vacuum by $n_{\\text{air}} = 1.00028$: H-alpha is $656.47\\ \\text{nm}$ in vacuum, $656.28\\ \\text{nm}$ in air — both correct, never mixed." },
      { term: 'H-beta', def: "The $4 \\to 2$ fall at $486.27\\ \\text{nm}$ vacuum ($486.13\\ \\text{nm}$ air), $2.55\\ \\text{eV}$ — the second bright Balmer print, cyan-teal to the eye." },
      { term: 'the Lyman-alpha forest', def: "The stacked absorption notches at $121.57\\ \\text{nm}$ from intergalactic hydrogen clouds along a sightline — one subtraction's shadow mapping the universe's matter distribution." },
      { term: 'the continuum edge', def: "The faint smooth spectrum beyond each series limit — free electrons falling into bound levels from outside; the staircase's meeting point with the ramp." },
      { term: 'the hc ladder', def: "$E(\\text{eV}) = 1239.842/\\lambda(\\text{nm})$ — the photon-energy register of chapter 2, continuing unchanged into the census; the fastest route from wavelength to energy." },
    ] },
    { kind: 'quiz', title: 'Self-check — the series census', items: [
      {
        q: 'Which series of hydrogen owns lines in the visible window (380-700 nm)?',
        options: ['Lyman — its whole family sits below 122 nm', 'Paschen — its alpha line is already at 1875.63 nm', 'Brackett — deep infrared, 1458.82 nm limit', 'Pfund — the deepest infrared family', 'Balmer — its members cross 380-700 nm, the only family that does'],
        answer: 4,
        explain: "The visible-window census admits one family: Balmer (n_f = 2), whose alpha line 656.47 nm, beta 486.27 nm, gamma 434.17 nm and delta 410.29 nm all land inside the eye's band. Lyman is entirely ultraviolet (limit 91.18 nm); Paschen, Brackett and Pfund are entirely infrared. This is why a hydrogen discharge tube glows pink-red — one line, H-alpha, does the visible talking.",
      },
      {
        q: 'The Balmer series limit is:',
        options: ['91.18 nm — that is the Lyman limit (n_f = 1)', '121.57 nm — that is Lyman-alpha', '656.47 nm — that is H-alpha, the first member, not the limit', '364.71 nm — n_f squared times 91.176 = 4 × 91.176', '820.59 nm — that is the Paschen limit'],
        answer: 3,
        explain: "The limit law reads lambda_limit = n_f² × 91.176 nm; for Balmer n_f = 2, so 4 × 91.176 = 364.71 nm — the classic 3646 Å print. The limit sits just past the violet edge of the visible window, which is why the Balmer members crowd toward 397.0, 388.9, 383.5 nm and then leave the window.",
      },
      {
        q: 'The Paschen-alpha (4 → 3) line lies at:',
        options: ['121.57 nm — that is Lyman-alpha (2 → 1)', '1875.63 nm — the 4 → 3 fall at 1/9 − 1/16 of R_H', '656.47 nm — that is H-alpha (3 → 2)', '486.27 nm — that is H-beta (4 → 2)', '4052.28 nm — that is Brackett-alpha (5 → 4)'],
        answer: 1,
        explain: "Paschen means landing on n_f = 3: 1/λ = R_H(1/9 − 1/16) = R_H × 7/144, giving λ = 144/(7 × 1.0967758 × 10⁷) = 1875.63 nm — infrared, a 0.66 eV photon. The distractors are the other series' alpha lines; keeping the landing lanes straight is the whole exercise.",
      },
      {
        q: 'The photon energy of the H-beta line (4 → 2) is:',
        options: ['1.89 eV — that is H-alpha (3 → 2)', '10.20 eV — that is Lyman-alpha (2 → 1)', '12.09 eV — that is Lyman-beta (3 → 1)', '2.55 eV — 1239.842/486.27 on the hc ladder', '2.86 eV — that is H-gamma (5 → 2)'],
        answer: 3,
        explain: "H-beta is the 4 → 2 fall at 486.27 nm; the hc ladder prices it at 1239.842/486.27 = 2.5497 eV, printed 2.55 eV. Equivalently the depth difference reads 13.6057 × (1/4 − 1/16) = 2.5511 eV at the 13.6 register — both round to 2.55. The other options are the neighbouring lines' energies.",
      },
      {
        q: 'The Lyman series limit is:',
        options: ['364.71 nm — that is the Balmer limit', '656.47 nm — that is H-alpha', '91.18 nm — the n_f = 1 horizon, 1/R_H', '820.59 nm — that is the Paschen limit', '1458.82 nm — that is the Brackett limit'],
        answer: 2,
        explain: "With n_f = 1 the limit law gives 1² × 91.176 = 91.18 nm — the deepest line the ladder can price, the ∞ → 1 fall whose photon energy is the full ionization 13.6 eV. It is also the constant from which the law builds every other limit: each is the Lyman limit times a perfect square.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the census arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the wavelength of the H-alpha line (3 → 2) from the Rydberg formula.', figures: [{ caption: 'The H-alpha compute from subtraction to energy: 1/λ = R_H × 5/36 → 656.47 nm vacuum → 1.89 eV — THIS panel is the entire exercise in one column.', svg: m3CSolHa() }], solution: [
          "Sol. The subtraction for 3 → 2 reads 1/λ = R_H(1/4 − 1/9).",
          "Take the common denominator: 1/4 − 1/9 = 5/36.",
          "Compute: λ = 36/(5 × 1.0967758 × 10⁷) = 6.5647 × 10⁻⁷ m.",
          "Hence H-alpha = 656.47 nm in vacuum — the pink-red of the discharge tube.",
          "Check on the hc ladder in reverse: E = 1239.842/656.47 = 1.89 eV — the depth difference and the photon agree.",
        ], answer: "λ(3→2) = 656.47 nm" },
        { q: 'What photon energy does the Lyman-alpha fall (2 → 1) emit?', solution: [
          "Sol. Price the depths: E₂ = −3.4014 eV, E₁ = −13.6057 eV.",
          "Take the fall's energy: ΔE = E₂ − E₁ = 10.2043 eV.",
          "Check on the hc ladder: 1239.842/10.2043 = 121.5 nm — Lyman-alpha's own wavelength ✓.",
          "Hence 10.20 eV — the deepest gap on the ladder, paid in one ultraviolet photon.",
        ], answer: "10.20 eV" },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the Lyman-alpha wavelength directly from the Rydberg formula.', solution: [
          "Sol. The fall is 2 → 1: 1/λ = R_H(1/1 − 1/4) = R_H × 3/4.",
          "Compute: λ = 4/(3 × 1.0967758 × 10⁷) = 1.2157 × 10⁻⁷ m.",
          "Hence Lyman-alpha = 121.57 nm — ultraviolet, invisible to the eye, bright to every solar instrument.",
          "Check against the memorised register: 121.57 nm ✓ — and the photon 1239.842/121.57 = 10.20 eV matches the depth difference.",
        ], answer: "λ(2→1) = 121.57 nm" },
        { q: 'Evaluate the Balmer series limit and reconcile it with the classic 3646 Å print.', solution: [
          "Sol. The limit law: λ_limit = n_f²/R_H with n_f = 2.",
          "Compute: λ = 4/(1.0967758 × 10⁷) = 3.6471 × 10⁻⁷ m = 364.71 nm.",
          "Convert to angstroms: 364.71 nm = 3647.1 Å ≈ 3646 Å (the classic print's rounding).",
          "Hence the Balmer limit = 364.71 nm — just past the violet edge of the visible window.",
          "Check the scaling law: 364.71 = 4 × 91.18 ✓ — the Lyman limit wearing a perfect square, as promised.",
        ], answer: "λ_limit(Balmer) = 364.71 nm = 3646 Å" },
        { q: 'Compute the Lyman-beta wavelength (3 → 1).', solution: [
          "Sol. The fall is 3 → 1: 1/λ = R_H(1/1 − 1/9) = R_H × 8/9.",
          "Compute: λ = 9/(8 × 1.0967758 × 10⁷) = 1.0257 × 10⁻⁷ m.",
          "Hence Lyman-beta = 102.57 nm — deeper than alpha, as the bigger gap demands.",
        ], answer: "λ(3→1) = 102.57 nm" },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Paschen-alpha wavelength (4 → 3) and name its region.', figures: [{ caption: 'The Paschen-alpha compute: 1/λ = R_H × 7/144 → 1875.63 nm, infrared, 0.66 eV — THIS panel shows the smaller gap wearing a longer wave.', svg: m3CSolPaschen() }], solution: [
          "Sol. The fall is 4 → 3: 1/λ = R_H(1/9 − 1/16) = R_H × 7/144.",
          "Compute: λ = 144/(7 × 1.0967758 × 10⁷) = 1.8756 × 10⁻⁶ m = 1875.63 nm.",
          "Place it: 1875.63 nm exceeds the 700 nm red edge — infrared.",
          "Hence Paschen-alpha = 1875.63 nm (IR), a 0.66 eV photon.",
          "Check the family shape: Paschen-alpha is the family's longest line — every later Paschen member crowds down toward the 820.59 nm limit.",
        ], answer: "λ(4→3) = 1875.63 nm (infrared)" },
        { q: 'Evaluate the H-delta line (6 → 2) and confirm it stays inside the visible window.', solution: [
          "Sol. The subtraction for 6 → 2: 1/4 − 1/36 = 8/36 = 2/9.",
          "Compute: λ = 9/(2 × 1.0967758 × 10⁷) = 4.1029 × 10⁻⁷ m = 410.29 nm.",
          "Check the window: 410.29 nm lies inside 380-700 nm — visible, at the violet end.",
          "Hence H-delta = 410.29 nm — the fourth bright Balmer print, 3.02 eV of photon.",
        ], answer: "λ(6→2) = 410.29 nm (visible)" },
        { q: 'Compute the Brackett-alpha wavelength (5 → 4).', solution: [
          "Sol. The fall is 5 → 4: 1/λ = R_H(1/16 − 1/25) = R_H × 9/400.",
          "Compute: λ = 400/(9 × 1.0967758 × 10⁷) = 4.0523 × 10⁻⁶ m = 4052.28 nm.",
          "Hence Brackett-alpha = 4052.28 nm — deep infrared, a 0.31 eV photon, four times the Paschen-alpha wavelength.",
        ], answer: "λ(5→4) = 4052.28 nm" },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the limit-scaling law for the Paschen limit (820.59 nm) and the Brackett limit (1458.82 nm).', figures: [{ caption: 'The limit law at work: n_f² × 91.176 nm building 820.59 (×9) and 1458.82 (×16) from the Lyman constant — THIS panel is the scaling check itself.', svg: m3CSolLimit() }], solution: [
          "Sol. The law: λ_limit(n_f) = n_f² × 91.176 nm.",
          "Check n_f = 3: 9 × 91.176 = 820.58 nm ✓ (the Paschen limit).",
          "Check n_f = 4: 16 × 91.176 = 1458.82 nm ✓ (the Brackett limit).",
          "Hence one constant builds every limit — the squares of the landing levels.",
        ], answer: "820.59 nm = 9 × 91.176; 1458.82 nm = 16 × 91.176 ✓" },
        { q: 'What photon energy does the H-gamma line (5 → 2) carry?', solution: [
          "Sol. Compute the wavelength first: 1/4 − 1/25 = 21/100.",
          "Take λ = 100/(21 × 1.0967758 × 10⁷) = 434.17 nm.",
          "Price it on the hc ladder: E = 1239.842/434.17 = 2.8556 eV.",
          "Hence 2.86 eV — H-gamma's photon, printed 2.86 eV in the register.",
          "Check against the depth difference: 13.6057 × 21/100 = 2.8572 eV at the 13.6 register — the 5.4 × 10⁻⁴ reduced-mass whisper, invisible at three figures.",
        ], answer: "E(5→2) = 2.86 eV" },
        { q: 'Compute the Paschen-beta wavelength (5 → 3).', solution: [
          "Sol. The fall is 5 → 3: 1/λ = R_H(1/9 − 1/25) = R_H × 16/225.",
          "Compute: λ = 225/(16 × 1.0967758 × 10⁷) = 1.2822 × 10⁻⁶ m = 1282.17 nm.",
          "Hence Paschen-beta = 1282.17 nm — infrared, shorter than Paschen-alpha because the gap is deeper.",
        ], answer: "λ(5→3) = 1282.17 nm" },
      ] },
      { level: 'L5', questions: [
        { q: 'Convert the computed vacuum H-alpha wavelength into an air wavelength, and state why the two differ.', solution: [
          "Sol. Air slows light by n_air = 1.00028 at these wavelengths.",
          "Take the vacuum compute: 656.47 nm.",
          "Convert: λ_air = 656.47/1.00028 = 656.28 nm.",
          "Hence 656.28 nm in air — the laboratory print; the 0.19 nm shortfall is the room's refraction, not the atom's physics. Never mix the registers.",
        ], answer: "λ_air = 656.28 nm (vacuum 656.47 nm ÷ 1.00028)" },
        { q: 'The Lyman family: compute the gamma line (4 → 1) and verify it sits between beta and the limit.', solution: [
          "Sol. The fall is 4 → 1: 1/λ = R_H(1 − 1/16) = R_H × 15/16.",
          "Compute: λ = 16/(15 × 1.0967758 × 10⁷) = 9.7249 × 10⁻⁸ m = 97.25 nm.",
          "Order check: 121.57 (alpha) > 102.57 (beta) > 97.25 (gamma) > 91.18 (limit) ✓ — the family crowds downward.",
          "Hence Lyman-gamma = 97.25 nm, two steps above the 91.18 nm horizon.",
          "Check the family shape: each Lyman member is shallower than the last — the 15/16 subtraction shrinks toward the limit's bare 1, exactly as the crowding demands.",
        ], answer: "λ(4→1) = 97.25 nm, between beta and the limit ✓" },

      ] },
      { level: 'L6', questions: [
        { q: 'Derive the limit law λ_limit = n_f²/R_H from the Rydberg formula, and explain why no line of a series can fall beyond its limit.', solution: [
          "Sol. Take the Rydberg formula: 1/λ = R_H(1/n_f² − 1/n_i²).",
          "Push the emitter up: as n_i → ∞ the second term vanishes, leaving 1/λ_limit = R_H/n_f².",
          "Invert: λ_limit = n_f²/R_H = n_f² × 91.176 nm.",
          "The beyond-check: for finite n_i the subtraction 1/n_f² − 1/n_i² is STRICTLY LARGER than 1/n_f², so 1/λ > 1/λ_limit and λ < λ_limit always.",
          "Hence the limit is the family's horizon — every member sits on the short-wave side, crowding toward it but never crossing; crossing would need a starting level deeper than the continuum, and the ladder has none.",
        ], answer: "λ_limit = n_f²/R_H; finite members always stay short of it" },
        { q: 'Census the visible window honestly: where do the Balmer members crowd, and which members lie beyond the four bright prints?', solution: [
          "Sol. The window is 380-700 nm; the bright four are 656.47, 486.27, 434.17, 410.29 nm.",
          "Take the next members: 7 → 2 gives 1/4 − 1/49 = 45/196, λ = 196/(45 R_H) = 397.0 nm.",
          "Continue: 8 → 2 gives 388.9 nm; 9 → 2 gives 383.5 nm — all inside the window.",
          "The limit itself sits at 364.71 nm — BELOW the 380 nm violet edge, just outside.",
          "Hence the honest census: Balmer owns the window exclusively, with infinitely many members crowding from 656.47 down toward 364.71; the four bright prints are the wide-spaced low members, the tail crowds at the violet edge, and the family exits the window before its limit arrives.",
        ], answer: "the tail runs 397.0 / 388.9 / 383.5 nm toward the 364.71 nm limit past the violet edge" },
      ] },
    ] },
  ],
}

/* ==================================================================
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

export const chapter3: Chapter = {
  number: 3,
  slug: 'atomic-models-and-spectra',
  title: 'Atomic Models and Hydrogen\u2019s Spectra',
  summary:
    'The Rutherford failure and Bohr\u2019s quantised rescue; the energy-level arithmetic with the series \u2014 Lyman to Brackett; the correspondence principle named gently; the Franck-Hertz register; and the spectra\u2019s honesty about the model\u2019s limits.',
  status: 'complete',
  lessons: [lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D],
}

