import type { Lesson } from '../../../src/data/library/types'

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
