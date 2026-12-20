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
  // the vertical energy scale: E = 0 at y=70, E = -13.6 at y=390 (23.5 px per eV)
  const yOf = (e: number) => 70 + (0 - e) * 23.5
  parts.push(m3Bln(90, 55, 90, 400, m3Bpal.mid, 1.4))
  parts.push(m3Btxt(84, 48, 'E (eV)', 13, m3Bpal.mid, 'end'))
  for (const tick of [-4, -8, -12]) {
    parts.push(m3Bln(86, yOf(tick), 94, yOf(tick), m3Bpal.mid, 1.2))
    parts.push(m3Btxt(82, yOf(tick) + 4, `${tick}`, 11, m3Bpal.mid, 'end'))
  }
  // the continuum at E = 0
  parts.push(m3Bln(100, yOf(0), 770, yOf(0), m3Bpal.red, 1.8, '7 5'))
  parts.push(m3Btxt(778, yOf(0) + 4, 'E = 0 — the continuum (free electron)', 12.5, m3Bpal.red, 'start'))
  const levels: Array<{ n: number; e: number }> = [
    { n: 1, e: -13.6 }, { n: 2, e: -3.40 }, { n: 3, e: -1.51 }, { n: 4, e: -0.85 }, { n: 5, e: -0.544 }, { n: 6, e: -0.378 },
  ]
  for (const L of levels) {
    const y = yOf(L.e)
    const isGround = L.n === 1
    parts.push(m3Brect(120, y - 7, isGround ? 300 : 230, 14, isGround ? m3Bpal.panel : m3Bpal.panel2, isGround ? m3Bpal.green : m3Bpal.grid, isGround ? 2 : 1.2, 3))
    parts.push(m3Btxt(132, y + 4, `n = ${L.n}`, 13, m3Bpal.greenInk, 'start', isGround ? 'bold' : 'normal'))
    parts.push(m3Btxt(isGround ? 412 : 358, y + 4, `${L.e.toFixed(L.n === 1 ? 1 : 2)} eV`, 13, m3Bpal.orange, 'start', isGround ? 'bold' : 'normal'))
  }
  // the ionization arrow from n = 1 up to the continuum
  parts.push(m3Bln(480, yOf(-13.6) - 12, 480, yOf(0) + 8, m3Bpal.orange, 2))
  parts.push(`<polygon points="480,${yOf(0) + 2} 475,${yOf(0) + 14} 485,${yOf(0) + 14}" fill="${m3Bpal.orange}"/>`)
  parts.push(m3Btxt(492, (yOf(-13.6) + yOf(0)) / 2, 'ionization', 13, m3Bpal.orange, 'start'))
  parts.push(m3Btxt(492, (yOf(-13.6) + yOf(0)) / 2 + 17, '13.6 eV', 13.5, m3Bpal.orange, 'start', 'bold'))
  // the shrinking-gaps annotation
  parts.push(m3Bln(620, yOf(-3.40) + 10, 620, yOf(-1.51) - 10, m3Bpal.tealInk, 1.4, '4 4'))
  parts.push(m3Bln(660, yOf(-1.51) + 10, 660, yOf(-0.85) - 10, m3Bpal.tealInk, 1.4, '4 4'))
  parts.push(m3Btxt(700, 128, 'the gaps shrink', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(700, 146, 'upward — the ladder', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(700, 164, 'crowds toward E = 0', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(120, 418, 'The hydrogen energy ladder Eₙ = −13.6/n² eV: every level, its energy, and the shrinking climb to freedom.', 12.5, m3Bpal.teal, 'start'))
  return m3Bsvg(W, H, 'The hydrogen energy-level ladder to scale with the ionization arrow and the shrinking gaps', parts)
}

/* ------------------------------------------------------------------ */
/* figure 2 — the orbital ladder r_n = n^2 a0                          */
/* ------------------------------------------------------------------ */
const m3BFigOrbits = (): string => {
  const W = 800, H = 400
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  const cx = 330, cy = 205
  // radii scaled 1 : 4 : 9 with 9a0 -> 140 px
  parts.push(m3Bcirc(cx, cy, 140, 'none', m3Bpal.grid, 1.6))
  parts.push(m3Bcirc(cx, cy, 93, 'none', m3Bpal.sep, 1.8))
  parts.push(m3Bcirc(cx, cy, 47, 'none', m3Bpal.green, 2))
  parts.push(m3Bcirc(cx, cy, 5, m3Bpal.orange))
  parts.push(m3Btxt(cx + 10, cy - 12, 'nucleus', 11.5, m3Bpal.mid, 'start'))
  // radius chips along the horizontal
  parts.push(m3Bln(cx, cy, cx + 47, cy, m3Bpal.amber, 1.4, '3 3'))
  parts.push(m3Btxt(cx + 52, cy + 4, 'r₁ = a₀ = 0.529 Å', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(cx - 4, cy - 100, 'r₂ = 4a₀ = 2.117 Å', 12.5, m3Bpal.tealInk, 'end'))
  parts.push(m3Btxt(cx - 8, cy - 146, 'r₃ = 9a₀ = 4.763 Å', 12.5, m3Bpal.tealInk, 'end'))
  // speed chips on each orbit
  parts.push(m3Btxt(cx + 100, cy - 34, 'v₁ = 2.19×10⁶ m/s', 12, m3Bpal.lime, 'start'))
  parts.push(m3Btxt(cx + 100, cy + 52, 'v₂ = 1.09×10⁶ m/s', 12, m3Bpal.lime, 'start'))
  parts.push(m3Btxt(cx + 148, cy + 104, 'v₃ = 7.29×10⁵ m/s', 12, m3Bpal.lime, 'start'))
  // the n labels
  parts.push(m3Btxt(cx + 40, cy + 62, 'n = 1', 12.5, m3Bpal.greenInk, 'start', 'bold'))
  parts.push(m3Btxt(cx + 86, cy + 110, 'n = 2', 12.5, m3Bpal.greenInk, 'start'))
  parts.push(m3Btxt(cx + 132, cy + 156, 'n = 3', 12.5, m3Bpal.greenInk, 'start'))
  // the side ledger
  parts.push(m3Brect(560, 60, 216, 250, m3Bpal.panel, m3Bpal.sep, 1.4, 6))
  parts.push(m3Btxt(572, 86, 'the orbital ladder', 13.5, m3Bpal.greenInk, 'start', 'bold'))
  parts.push(m3Btxt(572, 112, 'rₙ = n²·a₀', 14, m3Bpal.orange, 'start'))
  parts.push(m3Btxt(572, 136, 'vₙ = v₁/n  (v₁ = c/137)', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(572, 162, 'Tₙ = T₁·n³', 12.5, m3Bpal.tealInk, 'start'))
  parts.push(m3Btxt(572, 192, 'T₁ = 1.52×10⁻¹⁶ s', 12.5, m3Bpal.ink, 'start'))
  parts.push(m3Btxt(572, 216, 'f_rev,1 = 2|E₁|/h', 12.5, m3Bpal.ink, 'start'))
  parts.push(m3Btxt(572, 240, '= 6.58×10¹⁵ Hz', 12.5, m3Bpal.orange, 'start'))
  parts.push(m3Btxt(572, 272, 'the ground orbit: one lap in', 11.5, m3Bpal.mid, 'start'))
  parts.push(m3Btxt(572, 290, '1.52×10⁻¹⁶ s — 6.6 million', 11.5, m3Bpal.mid, 'start'))
  parts.push(m3Btxt(572, 308, 'million laps per second', 11.5, m3Bpal.mid, 'start'))
  parts.push(m3Btxt(30, 384, 'The orbital ladder rₙ = n²·a₀ with the speed chips vₙ = v₁/n: bigger orbits, slower electrons.', 12.5, m3Bpal.teal, 'start'))
  return m3Bsvg(W, H, 'The orbital ladder of concentric Bohr orbits with radius and speed chips', parts)
}

/* ------------------------------------------------------------------ */
/* figure 3 — the Z-squared scaled ladders (H / He+ / Li2+)            */
/* ------------------------------------------------------------------ */
const m3BFigZ = (): string => {
  const W = 860, H = 380
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  const ladders: Array<{ label: string; z: number; ion: string; x: number }> = [
    { label: 'H  (Z = 1)', z: 1, ion: '13.6 eV', x: 110 },
    { label: 'He⁺  (Z = 2)', z: 2, ion: '54.4 eV', x: 390 },
    { label: 'Li²⁺  (Z = 3)', z: 3, ion: '122.4 eV', x: 670 },
  ]
  // each ladder: E = 0 top at y=70; ground level depth 34·z² px (H ground at y 70+34)
  for (const L of ladders) {
    const y1 = 70 + 34 * L.z * L.z
    parts.push(m3Bln(L.x - 30, 70, L.x + 110, 70, m3Bpal.red, 1.6, '6 4'))
    for (const n of [1, 2, 3]) {
      const y = 70 + (34 * L.z * L.z) / (n * n)
      const w = n === 1 ? 130 : 100
      parts.push(m3Brect(L.x - 15, y - 5, w, 10, n === 1 ? m3Bpal.panel : m3Bpal.panel2, n === 1 ? m3Bpal.green : m3Bpal.grid, n === 1 ? 1.8 : 1.1, 3))
      parts.push(m3Btxt(L.x + w - 8, y + 3.5, `${(-13.6 * L.z * L.z / (n * n)).toFixed(n === 1 ? 1 : 2)}`, 11, m3Bpal.orange, 'end'))
    }
    parts.push(m3Bln(L.x + 45, 74, L.x + 45, y1 + 6, m3Bpal.orange, 1.8))
    parts.push(`<polygon points="${L.x + 45},${y1 + 2} ${L.x + 40},${y1 - 8} ${L.x + 50},${y1 - 8}" fill="${m3Bpal.orange}"/>`)
    parts.push(m3Btxt(L.x + 55, y1 + 24, L.ion, 13, m3Bpal.orange, 'start', 'bold'))
    parts.push(m3Btxt(L.x + 50, 48, L.label, 13.5, m3Bpal.greenInk, 'middle', 'bold'))
    parts.push(m3Btxt(L.x + 45, y1 + 46, `×${L.z * L.z} the ground depth`, 11.5, m3Bpal.mid, 'middle'))
  }
  parts.push(m3Btxt(430, 330, 'Eₙ(Z) = −13.6·Z²/n²  eV — the whole ionic ladder scales as Z²:', 14, m3Bpal.greenInk, 'middle', 'bold'))
  parts.push(m3Btxt(430, 354, 'ionization 13.6 : 54.4 : 122.4 eV = 1 : 4 : 9 exactly.', 13, m3Bpal.tealInk, 'middle'))
  return m3Bsvg(W, H, 'The Z-squared scaling of hydrogenic ladders for H, He+ and Li2+', parts)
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
  for (let i = 1; i <= 60; i++) {
    const n = i * 8 / 60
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
  parts.push(m3Btxt(x0 + 300, y0 + 46, 'vₙ = v₁/n — by n = 8 the electron crawls at 2.7×10⁵ m/s', 12.5, m3Bpal.tealInk, 'middle'))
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
  const W = 560, H = 230
  const parts: string[] = []
  parts.push(m3Brect(0, 0, W, H, m3Bpal.paper))
  parts.push(m3Btxt(24, 38, 'the virial split at n = 2: E₂ = −3.40 eV', 13.5, m3Bpal.greenInk, 'start', 'bold'))
  // a two-bar split: KE up, PE down
  parts.push(m3Brect(90, 60, 150, 34, m3Bpal.panel2, m3Bpal.amber, 1.6, 4))
  parts.push(m3Btxt(165, 82, 'KE = +3.40 eV', 12.5, m3Bpal.ink, 'middle', 'bold'))
  parts.push(m3Btxt(254, 82, '(half the binding, positive — the motion)', 11.5, m3Bpal.mid, 'start'))
  parts.push(m3Brect(90, 120, 300, 34, m3Bpal.panel, m3Bpal.green, 1.6, 4))
  parts.push(m3Btxt(240, 142, 'PE = −6.80 eV', 12.5, m3Bpal.ink, 'middle', 'bold'))
  parts.push(m3Btxt(254, 142, '(double the binding, negative — the pull)', 11.5, m3Bpal.mid, 'start'))
  parts.push(m3Btxt(90, 185, 'KE + PE = +3.40 − 6.80 = −3.40 eV = E₂  ✓', 13, m3Bpal.tealInk, 'start', 'bold'))
  parts.push(m3Btxt(24, 212, 'The virial split: the kinetic energy holds half the binding energy; the potential holds twice, negative.', 12, m3Bpal.teal, 'start'))
  return m3Bsvg(W, H, 'The virial split of the n=2 energy into kinetic and potential halves', parts)
}
