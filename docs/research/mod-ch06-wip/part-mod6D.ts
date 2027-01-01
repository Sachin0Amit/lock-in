import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT D — lesson 6.4 "Fission and Fusion Previewed" (id mod-fission-fusion-previewed,
 * export lessonMod6D). EXAM-GAP LANE RUN 66 whole-chapter swarm, modern-physics
 * ch.6 'The Nucleus at First Pass', part file for the orchestrator to assemble
 * into ch-06.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch06-wip/GROUND.md
 * (the census of pin_check_mod6.py, 188/188 GREEN pre-prose) and recomputed by
 * docs/research/mod-ch06-wip/v-mod6D.ts (74/74 GREEN) — the engine wins over
 * prose. The SEAT D register: the fission channel n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n
 * with the ATOMIC-mass ledger 235.0439299 + 1.00866491595 − 140.914411 −
 * 91.9261562 − 3×1.00866491595 = 0.18603287 u → the PROMPT release 173.2927 MeV
 * (the WNA register for this channel ~170 MeV); the fragment β-cascades +
 * gammas + delayed neutrons carry ≈ 26.7 MeV more → the canonical ~200 MeV
 * total available (= 3.204353268e-11 J per fission; the prompt alone pays
 * 0.734293 MeV/nucleon of the 236-nucleon system); the gram register
 * 2.562123e21 fissions/g → 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg
 * of coal at 30 MJ/kg (2802.27 kg at 29.3 MJ/kg); the chain register ~2.43
 * prompt neutrons/fission, delayed fraction 0.66 percent = 0.016038/fission,
 * k = 1 criticality; the fusion ledger 4 ¹H → ⁴He + 2e⁺ + 2ν, Δm =
 * 0.0286968735 u → 26.7309 MeV (6.6827/n, positron book 2×0.511 = 1.022 MeV
 * named) and the D-T primed shot Δm = 0.01888289 u → 17.5886 MeV (3.5177/n);
 * the honesty ratio 9.1016× per nucleon over fission (D-T vs p-p 0.52644);
 * the Sun's ledger ṁ = L/c² = 4.27925e9 kg/s and lifetime (10 percent core,
 * 0.7 percent mass→energy) 3.25347e17 s = 10.309 Gyr; the barrier honesty
 * 3.24258 fm → 0.444126 MeV vs solar kT 1.35387 keV = 0.003049 of the wall
 * (tunneling carries the Sun); NIF 2022 gain 3.15/2.05 = 1.5366. 6.2
 * callbacks: the two arms 1.4261 (fusion, from ⁴He 7.0739) and 0.93 (fission,
 * from ²³⁸U 7.5701), the Ni-62 peak 8.7946 ahead of Fe-56 8.7904 by 0.0042.
 * Constants: 1 u = 931.49410242 MeV = 1.66053906660e-27 kg; NA = 6.02214076e23;
 * e = 1.602176634e-19 C; c = 2.99792458e8 m/s; e²/4πε₀ = 1.439964 MeV·fm;
 * kB = 1.380649e-23 J/K; L = 3.846e26 W; M = 1.989e30 kg; Julian year
 * 3.15576e7 s.
 *
 * Quiz key [3,2,1,4,1] (probed FREE against the live shipped library;
 * pairwise distinct book-wide). Prerequisites: mod-radioactivity-law,
 * mod-mass-defect. Sources: codata-2018, ame2020-atomic-masses,
 * wna-physics-of-nuclear-energy, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the WNA physics register
 * and the AME2020 mass tables are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m6Dpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / warning / the missing-mass marks
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m6Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m6Dr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m6D SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m6Dsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m6Dtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m6Dpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m6Dpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m6Dr(x)}" y="${m6Dr(y)}" font-family="${m6Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m6Dr(x)}" y="${m6Dr(y)}" font-family="${m6Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m6Dline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m6Dpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m6Dr(x1)}" y1="${m6Dr(y1)}" x2="${m6Dr(x2)}" y2="${m6Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Ddot = (x: number, y: number, color = m6Dpal.ink, r = 3.5): string =>
  `<circle cx="${m6Dr(x)}" cy="${m6Dr(y)}" r="${r}" fill="${color}"/>`

const m6Dcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m6Dr(cx)}" cy="${m6Dr(cy)}" r="${m6Dr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Drect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m6Dr(x)}" y="${m6Dr(y)}" width="${m6Dr(w)}" height="${m6Dr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m6Dpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Darrow = (x1: number, y1: number, x2: number, y2: number, color = m6Dpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m6Dline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m6Dr(x2)},${m6Dr(y2)} ${m6Dr(bx + px * 4.5)},${m6Dr(by + py * 4.5)} ${m6Dr(bx - px * 4.5)},${m6Dr(by - px * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m6D body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the curve as a slide: both ends roll toward Ni-62 */
const m6DFigSlide = (): string => {
  const p: string[] = []
  const X = (A: number): number => 90 + ((Math.log10(A) - Math.log10(3)) / (Math.log10(240) - Math.log10(3))) * 700
  const Y = (v: number): number => 370 - ((v - 6.9) / 2.1) * 300
  p.push(m6Dtxt(430, 28, 'THE BINDING CURVE AS A SLIDE: BOTH ENDS ROLL TOWARD THE MIDDLE', 13, m6Dpal.tealInk, 'middle', '700'))
  // axes
  p.push(m6Darrow(90, 370, 830, 370, m6Dpal.ink, 2.2))
  p.push(m6Darrow(90, 370, 90, 55, m6Dpal.ink, 2.2))
  p.push(m6Dtxt(102, 70, 'binding energy per nucleon (MeV)', 11.5, m6Dpal.ink, 'start', '700'))
  p.push(m6Dtxt(824, 396, 'mass number A (log scale)', 11.5, m6Dpal.ink, 'end', '700'))
  // grid at 7.5, 8.0, 8.5
  for (const g of [7.5, 8, 8.5]) {
    p.push(m6Dline(90, Y(g), 820, Y(g), m6Dpal.grid, 1.2, '4 5'))
    p.push(m6Dtxt(80, Y(g) + 4, `${g.toFixed(1)}`, 11, m6Dpal.teal, 'end'))
  }
  p.push(m6Dtxt(80, 374, '6.9', 11, m6Dpal.teal, 'end'))
  // the curve through the pinned per-nucleon registers
  const pts = [
    [4, 7.0739], [12, 7.6801], [16, 7.9762], [56, 8.7904], [62, 8.7946], [238, 7.5701],
  ].map(([A, v]) => `${m6Dr(X(A))},${m6Dr(Y(v))}`)
  p.push(m6Dpoly(pts, m6Dpal.tealInk, 2.8))
  // pinned dots + labels
  const marks: [number, number, string][] = [
    [4, 7.0739, '⁴He: 7.0739'], [16, 7.9762, '¹⁶O: 7.9762'], [56, 8.7904, '⁵⁶Fe: 8.7904'],
    [62, 8.7946, '⁶²Ni: 8.7946 — the true top'], [238, 7.5701, '²³⁸U: 7.5701'],
  ]
  for (const [A, v, lab] of marks) {
    const x = X(A), y = Y(v)
    p.push(m6Ddot(x, y, m6Dpal.orange, 5))
    p.push(m6Dcircle(x, y, 9, m6Dpal.orange, 1.6))
  }
  p.push(m6Dtxt(X(4) - 14, Y(7.0739) + 26, '⁴He: 7.0739', 11, m6Dpal.orange, 'start', '700'))
  p.push(m6Dtxt(X(16), Y(7.9762) + 26, '¹⁶O: 7.9762', 11, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dtxt(X(56) - 16, Y(8.7904) - 16, '⁵⁶Fe: 8.7904', 11, m6Dpal.orange, 'end', '700'))
  p.push(m6Dtxt(X(62) + 12, Y(8.7946) - 16, '⁶²Ni: 8.7946 — the true top', 11, m6Dpal.red, 'start', '700'))
  p.push(m6Dtxt(X(238) - 6, Y(7.5701) + 26, '²³⁸U: 7.5701', 11, m6Dpal.orange, 'end', '700'))
  // the two arms as slide arrows
  p.push(m6Darrow(170, 330, 520, 130, m6Dpal.green, 2.6))
  p.push(m6Dtxt(300, 200, 'fusion arm: climb 8.5 − 7.0739 = 1.4261 per nucleon', 11.5, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Darrow(740, 262, 610, 130, m6Dpal.amber, 2.6))
  p.push(m6Dtxt(710, 210, 'fission arm: climb 0.93', 11.5, m6Dpal.amber, 'middle', '700'))
  p.push(m6Dtxt(710, 228, '(8.5 − 7.5701 = 0.9299)', 11, m6Dpal.amber, 'middle'))
  // bottom chip
  p.push(m6Drect(190, 396, 480, 0.1, m6Dpal.paper, m6Dpal.paper, 0.1))
  p.push(m6Dtxt(430, 420, 'every move toward ⁶²Ni is downhill on energy — so BOTH ends pay out', 11.5, m6Dpal.tealInk, 'middle', '700'))
  return m6Dsvg(860, 432, 'The binding energy per nucleon against mass number: the curve rises from helium 4 at 7.0739 through oxygen 16 at 7.9762 to the nickel 62 peak at 8.7946, with iron 56 at 8.7904 just below, then falls to uranium 238 at 7.5701; a fusion arrow climbs 1.4261 from the light end and a fission arrow climbs 0.93 from the heavy end', p)
}

/* body figure 2 — the fission ledger bar: in vs out, the missing book */
const m6DFigLedger = (): string => {
  const p: string[] = []
  const x0 = 90, pxPerU = 2.953
  const W = (u: number): number => u * pxPerU
  p.push(m6Dtxt(430, 28, 'THE FISSION LEDGER, WEIGHED IN ATOMIC MASS UNITS', 13, m6Dpal.tealInk, 'middle', '700'))
  // IN bar: U-235 + n
  p.push(m6Dtxt(60, 76, 'in', 12, m6Dpal.ink, 'start', '700'))
  p.push(m6Drect(x0, 84, W(235.0439299), 38, m6Dpal.teal, m6Dpal.tealInk, 1.6))
  p.push(m6Drect(x0 + W(235.0439299), 84, W(1.00866491595), 38, m6Dpal.amber, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(x0 + W(235.0439299) / 2, 108, '²³⁵U: 235.0439299', 12, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(780, 134, '+ one neutron: 1.00866491595', 11, m6Dpal.amber, 'end', '700'))
  // OUT bar: Ba + Kr + 3n
  p.push(m6Dtxt(60, 166, 'out', 12, m6Dpal.ink, 'start', '700'))
  const bW = W(140.914411), kW = W(91.9261562), nW = W(3 * 1.00866491595)
  p.push(m6Drect(x0, 174, bW, 38, m6Dpal.green, m6Dpal.greenInk, 1.6))
  p.push(m6Drect(x0 + bW, 174, kW, 38, m6Dpal.mid, m6Dpal.greenInk, 1.6))
  p.push(m6Drect(x0 + bW + kW, 174, nW, 38, m6Dpal.amber, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(x0 + bW / 2, 198, '¹⁴¹Ba: 140.914411', 12, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(x0 + bW + kW / 2, 198, '⁹²Kr: 91.9261562', 12, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(x0 + bW + kW + nW / 2, 240, '3 neutrons', 11, m6Dpal.amber, 'middle', '700'))
  // the missing book: dashed guides + red gap marker
  const xIn = x0 + W(235.0439299 + 1.00866491595)
  const xOut = x0 + W(140.914411 + 91.9261562 + 3 * 1.00866491595)
  p.push(m6Dline(xOut, 166, xOut, 218, m6Dpal.red, 2))
  p.push(m6Dline(xIn, 78, xIn, 218, m6Dpal.red, 2, '5 4'))
  p.push(m6Dtxt(600, 156, 'the missing book: Δm = 0.18603287 u', 12, m6Dpal.red, 'middle', '700'))
  // electron bookkeeping chip
  p.push(m6Drect(x0, 248, 500, 34, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(x0 + 250, 270, 'ATOMIC masses: the 92 electron books balance 56 + 36 — nothing left over', 11.5, m6Dpal.tealInk, 'middle', '700'))
  // energy ladder chips
  p.push(m6Darrow(x0 + 60, 296, x0 + 60, 330, m6Dpal.orange, 2.4))
  p.push(m6Drect(x0, 334, 700, 36, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(x0 + 350, 357, 'Δm × 931.49410242 MeV per u → the PROMPT release: 173.2927 MeV', 12, m6Dpal.orange, 'middle', '700'))
  p.push(m6Darrow(x0 + 660, 374, x0 + 660, 402, m6Dpal.orange, 2.4))
  p.push(m6Drect(x0, 404, 700, 36, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(x0 + 350, 427, '+ ≈ 26.7 MeV the fragments carry → the canonical ~200 MeV total available', 12, m6Dpal.red, 'middle', '700'))
  return m6Dsvg(860, 448, 'The fission mass ledger: the bar of uranium 235 at 235.0439299 u plus one neutron at 1.00866491595 u sits a whisker above the bar of barium 141 at 140.914411 u, krypton 92 at 91.9261562 u and three neutrons; the missing book of 0.18603287 u converts through 931.49410242 MeV per u into the prompt 173.2927 MeV, and the fragments carry about 26.7 more toward the 200 MeV total', p)
}

/* body figure 3 — the chain scene: 3 neutrons out, one re-strikes, the delayed riders steer */
const m6DFigChain = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 28, 'THE CHAIN: 2.43 NEUTRONS OUT, ONE STRIKES AGAIN, 0.66 PERCENT STEER', 13, m6Dpal.tealInk, 'middle', '700'))
  // incoming neutron
  p.push(m6Ddot(70, 180, m6Dpal.amber, 5))
  p.push(m6Darrow(78, 180, 160, 180, m6Dpal.amber, 2.6))
  p.push(m6Dtxt(96, 162, 'one neutron in', 11, m6Dpal.amber, 'middle', '700'))
  // the fissioning nucleus + burst
  p.push(m6Dcircle(210, 180, 40, m6Dpal.tealInk, 2.4, m6Dpal.panel2))
  p.push(m6Dtxt(210, 176, '²³⁵U', 13, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Dtxt(210, 196, '+ n', 11, m6Dpal.teal, 'middle'))
  for (const a of [30, 90, 150, 210, 330]) {
    const rad = (a * Math.PI) / 180
    p.push(m6Dline(210 + 44 * Math.cos(rad), 180 - 44 * Math.sin(rad), 210 + 58 * Math.cos(rad), 180 - 58 * Math.sin(rad), m6Dpal.orange, 2))
  }
  // the two fragments
  p.push(m6Dcircle(330, 120, 26, m6Dpal.greenInk, 2.2, m6Dpal.panel))
  p.push(m6Dtxt(330, 124, '¹⁴¹Ba', 11.5, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Dcircle(330, 240, 22, m6Dpal.greenInk, 2.2, m6Dpal.panel))
  p.push(m6Dtxt(330, 244, '⁹²Kr', 11.5, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Darrow(252, 158, 302, 132, m6Dpal.green, 2.2))
  p.push(m6Darrow(252, 202, 306, 230, m6Dpal.green, 2.2))
  // three neutrons out: two fly free, one re-strikes
  p.push(m6Darrow(252, 176, 400, 176, m6Dpal.amber, 2.4))
  p.push(m6Ddot(430, 176, m6Dpal.amber, 5))
  p.push(m6Dtxt(435, 168, '2.43 prompt neutrons fly', 11, m6Dpal.amber, 'start', '700'))
  p.push(m6Darrow(430, 176, 560, 176, m6Dpal.orange, 2.6))
  p.push(m6Dcircle(610, 176, 40, m6Dpal.tealInk, 2.4, m6Dpal.panel2))
  p.push(m6Dtxt(610, 180, '²³⁵U', 13, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Dtxt(610, 60, 'one strikes again: k = 1', 12, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dline(610, 74, 610, 132, m6Dpal.orange, 1.6, '4 4'))
  // the k chips
  p.push(m6Drect(560, 246, 250, 60, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(685, 270, 'k = 1: the fire holds steady', 11.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Dtxt(685, 292, 'k above 1 runs away, k below 1 dies', 11, m6Dpal.teal, 'middle'))
  // the delayed riders chip
  p.push(m6Drect(90, 322, 700, 60, m6Dpal.panel2, m6Dpal.sep, 1.8))
  p.push(m6Dtxt(440, 348, 'the steering wheel: 0.66 percent of the 2.43 ride LATE = 0.016038 neutrons per fission', 12, m6Dpal.red, 'middle', '700'))
  p.push(m6Dtxt(440, 370, 'a few seconds of grace — exactly what control rods need to steer k back to 1', 11.5, m6Dpal.tealInk, 'middle'))
  return m6Dsvg(860, 400, 'The chain reaction scene: one neutron enters uranium 235, the nucleus bursts into barium 141 and krypton 92 plus 2.43 prompt neutrons, one of which re-strikes a second uranium nucleus holding k at 1, while 0.66 percent of the neutrons arrive late as the steering wheel', p)
}

/* body figure 4 — the Sun ledger: 4 H to He, the mass rate, the wall */
const m6DFigSun = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 28, 'THE SUN LEDGER: 4 ¹H → ⁴He, AND THE WALL IT TUNNELS', 13, m6Dpal.tealInk, 'middle', '700'))
  // LEFT panel: the net reaction
  p.push(m6Drect(60, 56, 250, 210, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
  p.push(m6Dtxt(185, 84, 'THE NET REACTION', 12, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Drect(80, 104, 90, 40, m6Dpal.teal, m6Dpal.tealInk, 1.6))
  p.push(m6Dtxt(125, 128, '4 ¹H', 12.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Darrow(174, 124, 216, 124, m6Dpal.orange, 2.6))
  p.push(m6Drect(220, 104, 70, 40, m6Dpal.green, m6Dpal.greenInk, 1.6))
  p.push(m6Dtxt(255, 128, '⁴He', 12.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(185, 168, '+ 2 e⁺ + 2 ν', 12, m6Dpal.teal, 'middle', '700'))
  p.push(m6Dtxt(185, 200, '26.7309 MeV out', 13, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dtxt(185, 224, '6.6827 per nucleon', 11.5, m6Dpal.mid, 'middle', '700'))
  p.push(m6Dtxt(185, 248, 'the positron book: 2 × 0.511 = 1.022 MeV', 11, m6Dpal.tealInk, 'middle'))
  // MIDDLE panel: the mass rate + lifetime
  p.push(m6Drect(340, 56, 250, 210, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
  p.push(m6Dtxt(465, 84, 'THE MASS RATE', 12, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Dtxt(465, 128, '4.27925e9 kg', 15, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dtxt(465, 152, 'of mass to energy, every second', 11.5, m6Dpal.ink, 'middle'))
  p.push(m6Dtxt(465, 176, 'ṁ = L ÷ c² = 4.27925e9 kg/s', 11.5, m6Dpal.mid, 'middle', '700'))
  p.push(m6Dline(370, 196, 560, 196, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(465, 220, '10 percent core, 0.7 percent to energy:', 11, m6Dpal.tealInk, 'middle'))
  p.push(m6Dtxt(465, 244, '3.25347e17 s = 10.309 Gyr of burn', 12, m6Dpal.orange, 'middle', '700'))
  // RIGHT panel: the wall vs kT
  p.push(m6Drect(620, 56, 210, 210, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
  p.push(m6Dtxt(725, 84, 'THE WALL, HONESTLY', 12, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Drect(650, 104, 160, 30, m6Dpal.red, m6Dpal.red, 1.6))
  p.push(m6Dtxt(730, 124, 'barrier 0.444126 MeV', 11.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Drect(650, 144, 0.6, 30, m6Dpal.amber, m6Dpal.amber, 1.2))
  p.push(m6Dline(650.6, 159, 700, 159, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(706, 163, 'kT: 1.35387 keV', 11, m6Dpal.amber, 'start', '700'))
  p.push(m6Dtxt(725, 208, 'kT is 0.003049 of the wall', 11.5, m6Dpal.red, 'middle', '700'))
  p.push(m6Dtxt(725, 232, 'tunneling — chapter 5 — carries the Sun', 11, m6Dpal.tealInk, 'middle'))
  // bottom chip
  p.push(m6Drect(190, 296, 480, 36, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 319, 'NIF, Dec 2022: 2.05 MJ in → 3.15 MJ out — gain 1.5366, the first lab ignition', 11.5, m6Dpal.tealInk, 'middle', '700'))
  return m6Dsvg(860, 352, 'The Sun ledger in three panels: four hydrogen atoms convert to helium 4 releasing 26.7309 MeV with the positron book of 1.022 MeV named; the Sun converts 4.27925e9 kg of mass to energy every second for 10.309 Gyr; and the Coulomb wall of 0.444126 MeV towers over the core kT of 1.35387 keV, just 0.003049 of the wall, so tunneling carries the burn', p)
}

/* ------------------------------------------------------------------ */
/* m6D solution figures (exactly 3, on 3 distinct questions)           */
/* ------------------------------------------------------------------ */

/* solution figure 1 — the fission channel ledger bars (L2) */
const m6DSolLedger = (): string => {
  const p: string[] = []
  const x0 = 80, pxPerU = 2.6
  p.push(m6Dtxt(430, 26, 'THE CHANNEL LEDGER: IN MINUS OUT, THEN × 931.49410242', 12.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Drect(x0, 44, (235.0439299 + 1.00866491595) * pxPerU, 30, m6Dpal.teal, m6Dpal.tealInk, 1.6))
  p.push(m6Dtxt(x0 + 8, 64, 'in: 235.0439299 + 1.00866491595 = 236.0525948 u', 11.5, m6Dpal.white, 'start', '700', false))
  p.push(m6Drect(x0, 92, (140.914411 + 91.9261562 + 3 * 1.00866491595) * pxPerU, 30, m6Dpal.mid, m6Dpal.greenInk, 1.6))
  p.push(m6Dtxt(x0 + 8, 112, 'out: 140.914411 + 91.9261562 + 3 × 1.00866491595 = 235.8665619 u', 11.5, m6Dpal.white, 'start', '700', false))
  const xOut = x0 + (140.914411 + 91.9261562 + 3 * 1.00866491595) * pxPerU
  const xIn = x0 + (235.0439299 + 1.00866491595) * pxPerU
  p.push(m6Dline(xOut, 86, xOut, 128, m6Dpal.red, 2))
  p.push(m6Dline(xIn, 40, xIn, 128, m6Dpal.red, 2, '5 4'))
  p.push(m6Dtxt(xIn - 12, 146, 'Δm = 0.18603287 u', 12, m6Dpal.red, 'end', '700'))
  p.push(m6Darrow(430, 158, 430, 186, m6Dpal.orange, 2.4))
  p.push(m6Drect(120, 190, 620, 34, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 212, '0.18603287 × 931.49410242 MeV per u = 173.2927 MeV prompt', 12, m6Dpal.orange, 'middle', '700'))
  return m6Dsvg(860, 236, 'Solution ledger bars: the in bar 236.0525948 u against the out bar 235.8665619 u, the missing book 0.18603287 u, converting through 931.49410242 MeV per u into 173.2927 MeV', p)
}

/* solution figure 2 — the 1 gram energy ladder (L4) */
const m6DSolGram = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 26, 'ONE GRAM OF ²³⁵U, LADDERED', 12.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Drect(80, 44, 700, 34, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 66, '2.562123e21 fissions × 3.204353268 × 10⁻¹¹ J = 8.21066e10 J', 12, m6Dpal.orange, 'middle', '700'))
  p.push(m6Darrow(430, 82, 430, 106, m6Dpal.orange, 2.4))
  const chips: [string, string][] = [
    ['82.1 TJ per kg', 'the WNA register reads 82'],
    ['22807.4 kWh', 'years of household electricity'],
    ['2736.89 kg of coal', 'at 30 MJ per kg (2802.27 at 29.3)'],
  ]
  chips.forEach(([big, small], i) => {
    const x = 80 + i * 240
    p.push(m6Drect(x, 110, 220, 70, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
    p.push(m6Dtxt(x + 110, 140, big, 12.5, m6Dpal.orange, 'middle', '700'))
    p.push(m6Dtxt(x + 110, 164, small, 11, m6Dpal.tealInk, 'middle'))
  })
  p.push(m6Dtxt(430, 214, 'one gram of metal quietly outburns a carload of coal', 11.5, m6Dpal.tealInk, 'middle'))
  return m6Dsvg(860, 230, 'Solution ladder for one gram of uranium 235: 2.562123e21 fissions times 3.204353268e-11 J gives 8.21066e10 J, read three ways as 82.1 TJ per kg, 22807.4 kWh, and 2736.89 kg of coal at 30 MJ per kg', p)
}

/* solution figure 3 — the wall against kT (L6) */
const m6DSolBarrier = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 26, 'THE WALL VERSUS THE JOGGLE, TO SCALE', 12.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Drect(120, 46, 560, 34, m6Dpal.red, m6Dpal.red, 1.6))
  p.push(m6Dtxt(400, 68, 'classical Coulomb barrier: 0.444126 MeV = 444.126 keV', 11.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Drect(120, 96, 1.8, 34, m6Dpal.amber, m6Dpal.amber, 1.2))
  p.push(m6Dline(121.8, 113, 180, 113, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(186, 117, 'solar core kT: 1.35387 keV (the sliver is honest)', 11, m6Dpal.amber, 'start', '700'))
  p.push(m6Darrow(430, 140, 430, 164, m6Dpal.orange, 2.4))
  p.push(m6Drect(150, 168, 560, 34, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 190, '1.35387 ÷ 444.126 = 0.003049 — tunneling carries the burn', 12, m6Dpal.orange, 'middle', '700'))
  return m6Dsvg(860, 214, 'Solution bars: the classical barrier of 444.126 keV against the solar core kT of 1.35387 keV, a ratio of 0.003049, so tunneling carries the burn', p)
}

const lessonMod6D: Lesson = {
  id: 'mod-fission-fusion-previewed',
  number: '6.4',
  title: 'Fission and Fusion Previewed',
  concepts: [
    'Fission: the heavy arm of the binding curve',
    'Fusion: the light arm of the curve',
    'The prompt ledger versus the 200 MeV total',
    'The chain reaction and delayed-neutron steering',
    'The p-p net reaction and the D-T shot',
    'The Coulomb barrier and tunneling',
  ],
  objectives: [
    'read the binding-energy curve as a slide and price both arms: 1.4261 MeV per nucleon up from helium, 0.93 down from uranium',
    'run the U-235 fission mass ledger and separate the prompt 173.2927 MeV from the ~200 MeV total available, without ever mixing them',
    'convert one gram of U-235 into joules, kilowatt-hours and kilograms of coal, and say why the gram beats the tonne',
    'run the p-p and D-T fusion ledgers and quote the 9.1016 per-nucleon honesty ratio over fission',
    'read the Sun lifetime ledger (10.309 Gyr) and the barrier honesty (kT is 0.003049 of the wall, so tunneling carries the burn)',
  ],
  prerequisites: ['mod-radioactivity-law', 'mod-mass-defect'],
  sources: ['codata-2018', 'ame2020-atomic-masses', 'wna-physics-of-nuclear-energy', 'neet-2026-syllabus'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* §1 the curve's two arms                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Curve You Already Own, Read as a Slide' },
    { kind: 'para', text: 'Picture a playground slide built like a wide hill, with its crest in the middle and low ends on both sides. Now picture a marble that can climb onto either end. Climb on at the light end and it rolls down toward the middle. Climb on at the heavy end and it also rolls down toward the middle. Nobody stands at the ends by choice — the middle is where the resting places are. Keep that hill in your head. This whole lesson is just that hill, told twice.' },
    { kind: 'para', text: 'Lesson 6.2 drew the real hill for you. It plotted binding energy per nucleon against mass number A, and the curve rose steeply, topped out near nickel, and fell away gently toward uranium. Lesson 6.2 also read the two gains in one breath each: a helium 4 nucleus sits at 7.0739 MeV per nucleon, so climbing to the terrace near 8.5 gains 8.5 − 7.0739 = 1.4261 MeV per nucleon; a uranium 238 nucleus sits at 7.5701, so climbing from the heavy side gains 8.5 − 7.5701 = 0.93. One climb is steep. One is gentle. Both are climbs.' },
    { kind: 'figure', caption: 'The binding curve drawn as the slide it is: ⁴He at 7.0739 and ²³⁸U at 7.5701 sit at the two low ends, ⁶²Ni at 8.7946 (with ⁵⁶Fe at 8.7904 just beneath) marks the true top, and the two arrows price the climbs — 1.4261 MeV per nucleon up from the light end, 0.93 up from the heavy end. Every arrow points toward the middle.', svg: m6DFigSlide() },
    { kind: 'para', text: 'Read the figure like a bus map. The light-end arrow is the fusion arm: small nuclei joining into bigger ones ride up the steep left slope. The heavy-end arrow is the fission arm: big nuclei splitting into mid-size pieces ride up the gentle right slope. Both arrows end at the same terrace near nickel, and that is the entire secret of this chapter. Energy is paid out whenever a nucleus moves UP the curve — and the curve has two ends, so there are two ways to climb.' },
    { kind: 'callout', tone: 'insight', title: 'Why both ends pay, in one sentence', text: 'A nucleus that climbs the binding-per-nucleon curve releases the difference as energy, and the curve is low at BOTH ends and high in the middle — so joining small nuclei pays, splitting big nuclei pays, and nothing about the two payouts needs two different explanations.' },

    /* -------------------------------------------------------------- */
    /* §2 the two names + history                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Names for One Slide' },
    { kind: 'para', text: 'Watch a water droplet before it splits. Shake the surface and it wobbles, stretches into a peanut shape, and then — if the wobble is big enough — pinches off into two smaller drops. Big nuclei do exactly this dance, because 6.5 will show they are droplets too: constant-density spheres that behave like liquid. Now imagine instead two tiny droplets drifting toward each other. If they touch, they can merge into one bigger drop. Splitting big and joining small: nature runs both movies, and we have a name for each.' },
    { kind: 'para', text: 'Both movies run for one deep reason, and it is worth saying before the names arrive. The nucleons inside any nucleus grip each other with the strong force, and how snugly they grip depends on the crowd size — too few and nobody has enough neighbours, too many and the grip is diluted across the crowd. That snugness per nucleon is exactly the curve 6.2 drew, and every nucleus quietly wants more of it. Splitting big and joining small are just the two ways to shop for snugness. The names arrive now — properly said first, then in five-year-old words.' },
    { kind: 'callout', tone: 'definition', title: 'Fission, said properly', text: 'A heavy nucleus is said to undergo fission if it splits into two or more mid-mass nuclei (plus a few neutrons), the pieces binding more tightly per nucleon than the parent, with the binding difference released as energy. In five-year-old words: a big water droplet wobbles, snaps into two smaller droplets, and the snap pays out energy because the two smaller ones hold their builders more snugly.' },
    { kind: 'callout', tone: 'definition', title: 'Fusion, said properly', text: 'Two light nuclei are said to undergo fusion if they merge into a heavier nucleus (positrons and neutrinos riding along when charge books must balance), the product binding more tightly per nucleon than either parent, with the binding difference released as energy. In five-year-old words: two tiny droplets touch, merge into one, and the merger pays out energy because the joined droplet holds its builders more snugly than the two lonely ones did.' },
    { kind: 'para', text: 'The words themselves carry history. In December 1938 the chemists Otto Hahn and Fritz Strassmann, boiling their irradiated uranium in a Berlin laboratory, kept finding barium — an element half the size of uranium, absurdly out of place. Lise Meitner, in exile, and her nephew Otto Frisch worked out over a Christmas walk that the uranium nucleus had split like a droplet, and in 1939 Frisch borrowed the word fission straight from biology, where it means a cell dividing in two. Frisch also did the first energy sums on that walk, on scraps of paper. The droplet picture was not decoration; it was the calculation.' },
    { kind: 'para', text: 'The rest of the timeline moves fast and then slow. In 1942 Enrico Fermi CP-1 pile under a Chicago stadium held the first self-sustaining chain — fission steered by hand, k pinned at 1. The fusion side had to wait for theory: Hans Bethe read the Sun in 1938, in his famous paper, as four hydrogens quietly cooking into one helium. And only in December 2022 did the National Ignition Facility finally push fusion past its own starting line in a lab, with more energy out of the fuel than laser energy in. Ninety-one years separate Chadwick\'s neutron from ignition — hold that patience in mind.' },
    { kind: 'callout', tone: 'historical', title: 'A name borrowed from biology', text: 'Frisch did not invent a physics word in 1939; he borrowed one. Fission already meant the clean division of one cell into two, so the borrowing said something sharp: the nucleus behaves like a living droplet, not like a shattered crystal. That borrowed word — and Meitner\'s droplet arithmetic from the same Christmas walk — is why every textbook since draws the heavy nucleus as a wobbling drop before it splits.' },

    /* -------------------------------------------------------------- */
    /* §3 the fission channel, weighed                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fission Channel, Weighed' },
    { kind: 'para', text: 'Time to weigh one real split. A neutron drifts into a uranium 235 nucleus, the compound wobbles like the droplet, and it snaps into barium 141, krypton 92, and three fresh neutrons. Write the channel in one line and read it the way 6.1 taught you to count: n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n. Check the arithmetic of the pieces: 1 + 235 nucleons in, 141 + 92 + 3 = 236 nucleons out; 92 protons in, 56 + 36 = 92 protons out. Nothing is lost — except, as you will now see, a whisper of mass.' },
    { kind: 'para', text: 'One bookkeeping note before the weighing, because exams love this note. We use ATOMIC masses all the way — the masses of the neutral atoms, electrons included. Is that honest? Yes, and here is the whole trick: the uranium atom carries 92 electrons, and the two fragments carry 56 + 36 = 92 electrons between them. The electron books balance exactly, so every electron cancels and no correction is ever needed. 6.2 ran the same trick; here it runs again, cleaner still.' },
    { kind: 'derivation', title: 'The fission channel: from masses to Q', statement: 'Take the channel n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n, weigh what goes in and what comes out with AME2020 atomic masses, and convert the missing book into mega-electron-volts.', steps: [
      { label: 'Write the ledger with atomic masses', formula: 'Q/c^2 = m(^{235}\\text{U}) + m_n - m(^{141}\\text{Ba}) - m(^{92}\\text{Kr}) - 3\\,m_n', explanation: 'The Q value is the mass that vanishes, times c squared. Atomic masses are honest here because the 92 electron books balance 56 + 36 — the electrons cancel in pairs and leave the ledger untouched.' },
      { label: 'Subtract the ledger', formula: '235.0439299 + 1.00866491595 - 140.914411 - 91.9261562 - 3 \\times 1.00866491595 = 0.18603287\\ \\text{u}', explanation: 'The out-basket is lighter than the in-basket by 0.18603287 u. That is the missing book — a whisper of mass, about 3.089 × 10⁻²⁸ kg per fission, that did not survive the split.' },
      { label: 'Convert with the u-to-MeV exchange rate', formula: '\\Delta m \\times 931.49410242 = 173.2927\\ \\text{MeV}', explanation: 'One unified mass unit is worth 931.49410242 MeV of energy (6.1 pinned that rate). So the channel pays 173.2927 MeV the instant the nucleus snaps — the PROMPT release. The working nuclear-energy register for this channel rounds the story to ~170 MeV.' },
    ], result: 'Δm = 0.18603287 u → the PROMPT release 173.2927 MeV. The fragments then carry ≈ 26.7 MeV more (β-cascades, gammas, delayed neutrons), so the channel\'s TOTAL available register is the canonical ~200 MeV. Quote both numbers; never conflate them.' },
    { kind: 'figure', caption: 'The fission ledger as two bars on one scale: the in-bar (²³⁵U 235.0439299 u plus one neutron 1.00866491595 u) sits a whisker above the out-bar (¹⁴¹Ba 140.914411 u, ⁹²Kr 91.9261562 u, three neutrons). The red gap is the missing book, 0.18603287 u, which the exchange rate 931.49410242 MeV per u converts into the prompt 173.2927 MeV — and the fragments carry ≈ 26.7 MeV more toward the ~200 MeV total.', svg: m6DFigLedger() },
    { kind: 'para', text: 'Now the honesty that exams quietly test. The 173.2927 MeV is the PROMPT ledger — the energy paid the instant of the split, from that channel\'s mass books alone. It is not the whole story. The barium and krypton fragments are born radioactive (6.3 taught you their law), and as they β-decay down their cascades, they keep paying: beta electrons, gamma photons, and the few delayed neutrons of the next section together carry ≈ 26.7 MeV more. Add the carry to the prompt and you reach the canonical register the whole nuclear world quotes: about 200 MeV of total available energy per fission.' },
    { kind: 'para', text: 'Put that 200 MeV in perspective nucleon by nucleon. The fissioning system holds 235 + 1 = 236 nucleons, and the prompt ledger alone pays 173.2927 ÷ 236 = 0.734293 MeV per nucleon. Compare 6.2\'s curve reads: helium 4 binds at 7.0739 per nucleon, uranium 238 at 7.5701. The fission payout looks tiny against those — but hold the two numbers side by side for the right reason. The curve\'s 0.93 climb prices what a MOVE toward the middle can pay in principle; the 0.734293 register prices what one real channel actually pays per nucleon, once, in cash. Both are honest; they answer different questions.' },
    { kind: 'callout', tone: 'warn', title: 'The conflation trap: 173.2927 is not 200', text: 'Two numbers live on this street and exams set traps between them. The channel\'s mass ledger pays 173.2927 MeV prompt (~170 in the working register); the TOTAL available — prompt plus the fragments\' β-cascade, gamma and delayed-neutron carry of ≈ 26.7 MeV — is the canonical ~200 MeV. If a question asks what one fission releases in total, answer with the 200 MeV register. If it asks what the mass difference of THIS channel pays, answer 173.2927. Never write "the mass ledger gives 200" — the ledger gives 173.2927, and the fragments carry the rest.' },

    /* -------------------------------------------------------------- */
    /* §4 the gram register                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One Gram of Uranium, Priced' },
    { kind: 'para', text: 'The per-fission story is done; now do what an engineer or an exam does — scale it to a gram. First ask how many nuclei live in one gram of uranium 235. 6.1 pinned that census for you: divide Avogadro by the molar mass, 6.02214076e23 ÷ 235.0439299, and you get 2.562123e21 nuclei. Each one is a loaded spring worth the 200 MeV register of total available energy. The whole pricing problem is now one multiplication.' },
    { kind: 'para', text: 'Two numbers run that multiplication, and both are already pinned. The census: 6.02214076e23 nuclei per mole, shared out across 235.0439299 grams — that division hands you the nuclei in any gram you like. The cash: the 200 MeV total register, converted once and for all into 3.204353268e-11 J per fission. Everything else in this section is multiplication done slowly and honestly, with the re-reads an engineer and an exam both want — joules for the physics, kilowatt-hours for the household, kilograms of coal for the gut feeling.' },
    { kind: 'example', title: 'The 1-gram ledger, worked end to end', steps: [
      'Sol. Split the census from the cash.',
      'Take the census: one gram of ²³⁵U holds 6.02214076e23 ÷ 235.0439299 = 2.562123e21 nuclei — the same count 6.1 pinned as atoms per gram.',
      'Now, the cash per split: the total-available register is 200 MeV, and 200 × 1e6 × 1.602176634e-19 = 3.204353268e-11 J per fission.',
      'Now, the product: 2.562123e21 × 3.204353268e-11 = 8.21066e10 J from one gram — which is 8.21066e13 J per kilogram, or 82.1 TJ/kg (the WNA register prints 82).',
      'Now, the household re-reads: 8.21066e10 ÷ 3.6e6 = 22807.4 kWh per gram, and against coal at 30 MJ/kg the same gram equals 8.21066e10 ÷ 3.0e7 = 2736.89 kg of coal (2802.27 kg at the 29.3 MJ/kg plant register).',
      'Check the scale: the uranium is a paperclip-sized sliver of metal; the coal is a pickup truck load of it. A factor of millions separates the two fuels, and the factor came from one division and one multiplication.',
      'Hence one gram of U-235, fully fissioned, pays 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh — the work of about 2.74 tonnes of coal.',
    ], answer: '2.562123e21 fissions × 3.204353268e-11 J = 8.21066e10 J per gram = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg of coal at 30 MJ/kg' },
    { kind: 'para', text: 'Sit with that number before moving on. Burning coal liberates chemical binding energy — the energy of electrons shuffling between atoms — and that ledger pays in electron-volts per reaction. Fission pays in hundreds of millions of electron-volts per event, because it is the NUCLEUS that rearranges, and 6.2 showed nuclear books run a million times deeper than chemical ones. The 2736.89 kg of coal against one gram of metal is not hype; it is the binding-energy curve of 6.2 wearing work clothes.' },
    { kind: 'table', caption: 'The gram register: every row from the two pinned inputs (2.562123e21 fissions per gram, 3.204353268e-11 J per fission) — the same six numbers an exam will ask you to rebuild', head: ['read', 'value', 'built from'], rows: [
      ['fissions per gram', '2.562123e21', '6.02214076e23 ÷ 235.0439299'],
      ['energy per gram', '8.21066e10 J', 'fissions × 3.204353268e-11 J (the 200 MeV total)'],
      ['energy per kilogram', '82.1 TJ/kg', 'the WNA register prints 82 TJ/kg'],
      ['household read', '22807.4 kWh', '8.21066e10 ÷ 3.6e6'],
      ['coal at 30 MJ/kg', '2736.89 kg', '8.21066e10 ÷ 3.0e7'],
      ['coal at 29.3 MJ/kg', '2802.27 kg', '8.21066e10 ÷ 2.93e7'],
    ] },

    /* -------------------------------------------------------------- */
    /* §5 the chain + the steering wheel                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chain and Its Steering Wheel' },
    { kind: 'para', text: 'Look again at the channel: three neutrons leave every split. Those neutrons are not exhaust; they are matches. Each one can drift into a neighbouring ²³⁵U nucleus and strike another split, which throws more neutrons, which strike more nuclei. A population of neutrons can grow, hold steady, or fade to nothing — and which of the three happens depends on one number, the multiplication factor k: the count of neutrons in one generation divided by the count in the generation before.' },
    { kind: 'para', text: 'Watch the geometry of one split with the matches picture. One neutron enters the uranium droplet, the droplet bursts, and the burst throws two fragments plus fresh neutrons — about 2.43 of them per split on the ²³⁵U register. Those newborn neutrons race away fast and loose. If the metal around them is thick enough, one of them finds a second droplet and strikes it; the population neither grows nor shrinks, and the fire holds. The figure below draws that one-generation story, then adds the quiet hero that makes the whole thing drivable.' },
    { kind: 'figure', caption: 'The chain scene: one neutron enters ²³⁵U, the droplet bursts into ¹⁴¹Ba + ⁹²Kr + 2.43 prompt neutrons, and one of those re-strikes a second ²³⁵U — that is k = 1, the fire holding steady. The bottom chip is the quiet hero: 0.66 percent of the neutrons arrive late (0.016038 per fission), and those delayed few are the steering wheel that lets control rods act in human seconds.', svg: m6DFigChain() },
    { kind: 'para', text: 'The average split of ²³⁵U throws about 2.43 prompt neutrons — born that instant, fast, plentiful. But not every neutron is prompt. A small fraction of the population arrives LATE, seconds after the split, riding out of the fragments\' β-decay cascades: the delayed-neutron fraction, 0.66 percent for ²³⁵U. In counts, 0.0066 × 2.43 = 0.016038 neutrons per fission arrive late. That is a tiny number doing an enormous job.' },
    { kind: 'para', text: 'Here is why the tiny number is the steering wheel. The prompt neutrons act in milliseconds — far too fast for any human or machine to steer a reactor through. But the delayed 0.016038 per fission act over seconds, and reactor control happens on exactly that timescale: rods slide, pumps adjust, and k is nudged back to 1 while the latecomers hold the fire steady. With k = 1 the chain is critical — self-sustaining, neither growing nor dying. Push k above 1 and the population grows without limit; drop it below 1 and the fire fades. The delayed few turn an explosion into a machine you can drive.' },
    { kind: 'callout', tone: 'insight', title: '0.66 percent is the whole reactor', text: 'Everything practical about nuclear power leans on that 0.66 percent. Prompt neutrons alone would leave the chain on a hair trigger, doubling in milliseconds — unsteerable. The delayed riders slow the effective response to seconds, exactly the pace of sliding control rods. When an exam asks why reactors are controllable at all, the answer is one number: 0.016038 delayed neutrons per fission, 0.66 percent of 2.43.' },

    /* -------------------------------------------------------------- */
    /* §6 the fusion ledger                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fusion Ledger' },
    { kind: 'para', text: 'Now cross to the light end of the slide. The Sun runs the proton-proton chain, and its NET reaction — after all the intermediates cancel — is beautifully short: 4 ¹H → ⁴He + 2e⁺ + 2ν. Four hydrogen nuclei merge into one helium, two positrons carry away the charge book (four protons in, two protons left — two charges must vanish), and two neutrinos carry away the lepton book. Weigh that net reaction in ATOMIC masses and the electron books cancel in the most elegant way: four hydrogen atoms carry four electrons, and the helium atom carries two — the two missing electrons are exactly the two positrons\' worth of charge being expelled.' },
    { kind: 'para', text: 'The ledger habit from 6.2 runs unchanged here: weigh the atoms that go in, weigh the atom that comes out, and multiply the missing book by the exchange rate. Only the books differ. Fusion must balance electric charge as it merges, so the net reaction carries positrons — the antimatter twins of electrons — and neutrinos ride along to balance the lepton count. Once the bookkeeping is named, the arithmetic is the same subtraction you have already run twice in this lesson.' },
    { kind: 'equation', latex: '4\\,{}^{1}\\text{H} \\rightarrow {}^{4}\\text{He} + 2\\,e^{+} + 2\\,\\nu + 26.7309\\ \\text{MeV}', note: 'the Sun\'s net register: the atomic ledger 4 × 1.007825031898 − 4.00260325413 = 0.0286968735 u converts at 931.49410242 MeV per u into 26.7309 MeV — 6.6827 MeV per nucleon, with the positron rest-mass book 2 × 0.511 = 1.022 MeV already paid inside the ledger.' },
    { kind: 'para', text: 'Run the numbers slowly, because every one is exam gold. The atomic ledger: 4 × 1.007825031898 = 4.031300127592 u in; 4.00260325413 u out; the missing book is 0.0286968735 u. Multiply by the exchange rate: 26.7309 MeV. Divide by four nucleons: 6.6827 MeV per nucleon. And one honesty note: of the energy, 2 × 0.511 = 1.022 MeV is spent manufacturing the two positrons\' rest mass — the ledger already accounts for it, but an exam may ask you to name the book.' },
    { kind: 'para', text: 'The Sun\'s channel is elegant, but labs prime the pump. The D-T shot fuses deuterium (²H) with tritium (³H): ²H + ³H → ⁴He + n. The ledger: 2.01410177812 + 3.01604928199 − 4.00260325413 − 1.00866491595 = 0.01888289 u, which converts to 17.5886 MeV — 3.5177 MeV per nucleon across the five nucleons. That is 0.52644 of the p-p per-nucleon payout — priming costs you — but D-T ignites at temperatures a laboratory can reach, which is why NIF chose it. Per nucleon, EVERY fusion register beats fission: 6.6827 ÷ 0.734293 = 9.1016 times the fission prompt payout. Read that ratio again. Nine times the cash, per nucleon, from the same curve.' },
    { kind: 'example', title: 'The D-T ledger, worked end to end', steps: [
      'Sol. Split the ledger from the payout.',
      'Take the ledger in atomic masses: 2.01410177812 (²H) + 3.01604928199 (³H) − 4.00260325413 (⁴He) − 1.00866491595 (n) = 0.01888289 u.',
      'Now, the bookkeeping check: two electrons ride in on the deuterium and tritium atoms, and the helium atom carries two — the books cancel with no correction.',
      'Now, the exchange: 0.01888289 × 931.49410242 = 17.5886 MeV for the shot.',
      'Now, the per-nucleon read: 17.5886 ÷ 5 = 3.5177 MeV per nucleon — about 4.79 times the fission prompt register of 0.734293.',
      'Check the honesty ratio: the p-p net reaction pays 6.6827 per nucleon, so fusion\'s best register beats fission by 9.1016× per nucleon, while the primed D-T shot pays 0.52644 of the p-p read.',
      'Hence the D-T shot pays 17.5886 MeV total — 3.5177 per nucleon — and every fusion register out-pays fission per nucleon.',
    ], answer: 'Δm = 0.01888289 u → 17.5886 MeV total, 3.5177 MeV per nucleon — fusion out-pays fission per nucleon by 9.1016× at the p-p register' },

    /* -------------------------------------------------------------- */
    /* §7 the Sun, the wall, the ignition register                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Sun, the Wall, and the Honest Payoff' },
    { kind: 'para', text: 'Aim the fusion ledger at the sky. The Sun radiates L = 3.846e26 watts — and by E = mc² that outgoing light CARRIES mass away. Divide the luminosity by c²: 3.846e26 ÷ (2.99792458e8)² = 4.27925e9 kg of mass converted to energy every second. Nearly four million tonnes per second, gone into light. Your first instinct says the Sun should vanish in a blink, and your instinct is wrong for two lovely reasons.' },
    { kind: 'para', text: 'The two reasons are fractions, and each one buys time. First, only the core burns — call it 10 percent of the Sun\'s mass. Second, the fusion ledger converts only 0.7 percent of that burning mass to energy (26.7309 MeV is a whisper next to the rest mass of four hydrogens). Multiply the two fractions into the lifetime ledger: 0.007 × 0.1 × 1.989e30 × c² ÷ 3.846e26 = 3.25347e17 s. Divide by the Julian year 3.15576e7 s and by a billion: 10.309 Gyr. Two small fractions — 10 percent and 0.7 percent — are why you have a warm morning tomorrow and ten billion mornings after.' },
    { kind: 'figure', caption: 'The Sun ledger in three panels: the net reaction 4 ¹H → ⁴He + 2e⁺ + 2ν paying 26.7309 MeV (positron book 2 × 0.511 = 1.022 MeV named); the mass rate 4.27925e9 kg per second with the lifetime ledger 3.25347e17 s = 10.309 Gyr; and the wall honestly drawn — the 0.444126 MeV Coulomb barrier against the core\'s kT of 1.35387 keV, a ratio of 0.003049, with the NIF 2022 register 2.05 MJ in → 3.15 MJ out (gain 1.5366) at the bottom.', svg: m6DFigSun() },
    { kind: 'para', text: 'But wait — how does fusion happen AT ALL in the Sun? Fusion needs two nuclei to touch, and touching means climbing the Coulomb wall: the electric repulsion of the two positive charges. Take the D-T pair as the measure. They touch when their centres stand 1.2 × (∛2 + ∛3) = 3.24258 fm apart (the touching distance from the radii of the two nuclei). The classical barrier is then e²/4πε₀ ÷ r — the register quotes 0.444126 MeV. Now price the Sun\'s core: at 1.57e7 K the thermal joggle is kT = 1.35387 keV. Compare wall to joggle: 1.35387 keV is 0.003049 of the barrier — three parts in a thousand.' },
    { kind: 'para', text: 'Three parts in a thousand should mean no fusion, ever — except chapter 5 already taught you the loophole. A particle with too little energy can TUNNEL through a wall it cannot climb; that is what quantum waves do. Every hydrogen joggle in the Sun has a small but real chance to tunnel the wall, and the Sun has 4.27925e9 kg of joggling hydrogens per second of chances. The few that tunnel keep the star lit. Classical physics says the sky should be dark; quantum tunneling says otherwise — and the sky is your witness.' },
    { kind: 'para', text: 'One last register, from December 2022. The National Ignition Facility fired 2.05 MJ of laser energy into a D-T capsule and got 3.15 MJ of fusion energy out — a gain of 3.15 ÷ 2.05 = 1.5366. For the first time in the lab, the fusion fire paid more than the ignition spark. The lesson of this section is the same in stars and in labs: the curve\'s light arm pays nine times per nucleon what the heavy arm pays — the wall is the only toll, and chapter 5\'s tunneling is the pass key.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson pays', text: 'NEET and JEE Main mine the Nuclei chapter here harder than anywhere else: the Q value from a mass ledger (weigh in, weigh out, multiply by 931.49410242 MeV per u — fission 0.18603287 u → 173.2927 MeV, D-T 0.01888289 u → 17.5886 MeV, p-p 0.0286968735 u → 26.7309 MeV); the 200 MeV total register and the 2.562123e21 fissions per gram that turns it into 8.21066e10 J; the delayed-neutron story of 0.66 percent; and the per-nucleon ladder (0.734293, 3.5177, 6.6827) with the 9.1016 honesty ratio. One discipline marks the topper: quote the PROMPT ledger and the TOTAL register separately, never blended. Every numerical below is exam-style in spirit; none is from an official paper.' },

    /* -------------------------------------------------------------- */
    /* §8 the register, recapped                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Register, Recapped' },
    { kind: 'para', text: 'One slide, two arms, and every number a ledger read. You can now climb onto either end of the binding curve and price the ride: the heavy arm pays 0.93 MeV per nucleon of curve-climb and delivers ~200 MeV per event; the light arm pays 1.4261 of climb and delivers 26.7309 MeV per helium built — nine times the per-nucleon cash. The recap cards below are the formulas an exam expects you to run cold, and the register list is the whole lesson in eight lines.' },
    { kind: 'para', text: 'Study the pattern in the cards rather than the cards alone. Every energy in this lesson is born the same way: weigh the ledger, find the missing book, multiply by 931.49410242. Whether the channel is uranium splitting or hydrogens joining, the machinery is one subtraction and one exchange rate. That is the quiet gift of 6.2\'s mass defect — it turned every nuclear question into bookkeeping you already know how to run.' },
    { kind: 'formula', name: 'The Q value from the mass ledger', latex: 'Q = \\Delta m\\, c^2 = \\Delta m \\times 931.49410242\\ \\text{MeV per u}', note: 'any channel, fission or fusion: weigh in, weigh out, convert. Fission channel 0.18603287 u → 173.2927 MeV prompt; D-T 0.01888289 u → 17.5886 MeV; p-p net 0.0286968735 u → 26.7309 MeV.' },
    { kind: 'formula', name: 'The gram register', latex: 'E_{\\text{gram}} = \\frac{N_A}{M}\\times 3.204353268 \\times 10^{-11}\\ \\text{J}', note: 'one gram of ²³⁵U: 2.562123e21 fissions → 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg of coal at 30 MJ/kg (2802.27 kg at 29.3).' },
    { kind: 'formula', name: 'The Sun mass rate and lifetime', latex: '\\dot{m} = \\frac{L}{c^2} = 4.27925 \\times 10^{9}\\ \\text{kg/s}, \\qquad t = \\frac{0.007 \\times 0.1\\, M c^2}{L} = 3.25347 \\times 10^{17}\\ \\text{s}', note: 'L = 3.846e26 W; M = 1.989e30 kg; the two fractions (10 percent core, 0.7 percent to energy) stretch the burn to 3.25347e17 s = 10.309 Gyr.' },
    { kind: 'formula', name: 'The classical Coulomb wall', latex: 'V = \\frac{1.439964\\ \\text{MeV·fm}}{r(\\text{fm})}', note: 'D-T touching distance 1.2 × (∛2 + ∛3) = 3.24258 fm → V = 0.444126 MeV; solar-core kT at 1.57e7 K is 1.35387 keV — 0.003049 of the wall, so tunneling carries the burn.' },
    { kind: 'list', marker: 'roman', items: [
      'the arms: ⁴He 7.0739 → fusion climb 1.4261; ²³⁸U 7.5701 → fission climb 0.93; the top is ⁶²Ni 8.7946 (⁵⁶Fe 8.7904, a 0.0042 gap)',
      'the fission channel: Δm 0.18603287 u → PROMPT 173.2927 MeV; fragments carry ≈ 26.7 → ~200 MeV total; 0.734293 per nucleon of the 236',
      'the gram: 2.562123e21 fissions → 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg of coal at 30 MJ/kg',
      'the chain: 2.43 prompt neutrons per fission; 0.66 percent delayed = 0.016038; k = 1 is critical',
      'the Sun net shot: 0.0286968735 u → 26.7309 MeV (6.6827 per nucleon); the positron book 2 × 0.511 = 1.022 MeV named',
      'the primed shot: D-T Δm 0.01888289 u → 17.5886 MeV (3.5177 per nucleon; 0.52644 of the p-p read)',
      'the honesty ratio: fusion pays 9.1016× fission per nucleon',
      'the sky: ṁ = 4.27925e9 kg/s; lifetime 3.25347e17 s = 10.309 Gyr; kT is 0.003049 of the wall; NIF gain 1.5366',
    ] },
    { kind: 'terms', items: [
      { term: 'Fission', def: 'The split of a heavy nucleus into mid-mass fragments plus neutrons, paying energy because the fragments bind more tightly per nucleon. Register: the ²³⁵U channel\'s ledger pays 173.2927 MeV prompt toward the ~200 MeV total.' },
      { term: 'Fusion', def: 'The merger of light nuclei into a heavier one (positrons and neutrinos balancing the books), paying energy because the product binds more tightly per nucleon. Register: the p-p net reaction pays 26.7309 MeV for 4 ¹H.' },
      { term: 'Prompt energy', def: 'The energy paid the instant of the split, from the channel\'s own mass ledger — 173.2927 MeV for the ¹⁴¹Ba/⁹²Kr channel (the working register rounds it to ~170).' },
      { term: 'Total available energy', def: 'Prompt plus the fragments\' carry (β-cascades, gammas, delayed neutrons ≈ 26.7 MeV): the canonical ~200 MeV register per fission — the number the gram register is built on.' },
      { term: 'Multiplication factor k', def: 'Neutrons in one generation divided by neutrons in the previous one. k = 1 is critical — the fire holds; above 1 it grows, below 1 it dies.' },
      { term: 'Delayed-neutron fraction', def: 'The 0.66 percent of fission neutrons that arrive seconds late from fragment decay — 0.016038 neutrons per fission on the 2.43 register. Tiny, but it is the steering wheel that makes reactors controllable.' },
      { term: 'Coulomb barrier', def: 'The electric wall two positive nuclei must climb to touch. D-T: 0.444126 MeV at the touching distance 3.24258 fm — while the Sun\'s core joggles at only 0.003049 of that, so tunneling carries the burn.' },
    ] },
    { kind: 'para', text: 'The slide has been climbed from both ends and every toll has been priced: 173.2927 prompt against ~200 total on the heavy arm, 26.7309 against a 0.444126 MeV wall on the light one. What remains is to drill the two moves every exam will ask — rebuild a Q value from a mass ledger, and scale one fission up to a gram — before 6.5 measures the droplet itself. Work the exercises with the ledger in your hand, and the register above within arm\'s reach.' },

    /* -------------------------------------------------------------- */
    /* quiz (pinned key [3,2,1,4,1]) — LAST content block before       */
    /* exercises                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'quiz', title: 'Self-check — the two arms, priced', items: [
      {
        q: 'The binding-energy curve sits low at BOTH ends and high in the middle. What follows for nuclear energy?',
        options: [
          'only fusion can release energy — fission merely stores it',
          'only fission can release energy — the light end is already settled',
          'neither releases energy — the curve is a catalogue, not a slope',
          'BOTH release energy — every move toward the ⁶²Ni top is a climb the ledger pays (1.4261 from ⁴He, 0.93 from ²³⁸U)',
          'the ends pay only when nuclei move AWAY from the middle',
        ],
        answer: 3,
        explain: 'Energy is paid when a nucleus climbs the binding-per-nucleon curve, and the curve climbs toward the middle from BOTH ends: 8.5 − 7.0739 = 1.4261 MeV per nucleon up the light arm, 8.5 − 7.5701 = 0.93 up the heavy arm. Option 0 and option 1 each amputate one arm; option 2 denies the slope the whole chapter reads; option 4 gets the direction backwards — moves AWAY from the middle cost energy, which is exactly why heavy nuclei do not split themselves for free.',
      },
      {
        q: 'The ¹⁴¹Ba/⁹²Kr channel pays 173.2927 MeV prompt. Why does the nuclear world quote about 200 MeV of TOTAL available per fission?',
        options: [
          'the 200 register quietly counts two fissions happening at once',
          'the incoming neutron arrives carrying the extra 26.7 MeV',
          'the radioactive fragments keep paying — β-cascades, gammas and delayed neutrons carry about 26.7 MeV more',
          'the 200 register is just the prompt energy rewritten in different units',
          'the extra energy is refunded by the electron books cancelling',
        ],
        answer: 2,
        explain: 'The split is not the end of the payment. The fragments are born radioactive, and as they β-decay down their cascades they emit betas, gammas and the delayed neutrons — together about 26.7 MeV — so 173.2927 + 26.7 ≈ 200. Option 0 invents a second fission; option 1 misprices a nearly massless neutron; option 3 conflates two honest registers that differ by 26.7 MeV; option 4 spends the electron bookkeeping, which cancels exactly and pays nothing.',
      },
      {
        q: 'A reactor holds k = 1, and prompt neutrons act in milliseconds. What makes the chain steerable at all?',
        options: [
          'the control rods physically move faster than prompt neutrons',
          '0.66 percent of the 2.43 neutrons arrive late — 0.016038 per fission — and those seconds-long riders give the rods their window',
          'k = 1 means no new neutrons appear, so there is nothing to steer',
          'the fragments swallow every prompt neutron before it can act',
          'the delayed fraction is actually 66 percent, a comfortable majority',
        ],
        answer: 1,
        explain: 'The steering wheel is the delayed-neutron fraction: 0.0066 × 2.43 = 0.016038 neutrons per fission arrive seconds after the split, and reactor control lives exactly on that human timescale. Option 0 is physically hopeless against milliseconds; option 2 misreads criticality — k = 1 means the population HOLDS, not that it vanishes; option 3 invents a swallow; option 4 inflates 0.66 percent sixty-fold. No delayed riders, no drivable fire.',
      },
      {
        q: 'Per nucleon, how does fusion pay compared with fission?',
        options: [
          'they pay the same per nucleon — only the per-event totals differ',
          'fission pays more per nucleon — 0.734293 beats everything on the curve',
          'fusion pays more, but only about twice over',
          'per-nucleon comparisons are meaningless — only totals are honest',
          'fusion pays 9.1016 times more per nucleon — 6.6827 against the fission prompt 0.734293',
        ],
        answer: 4,
        explain: 'The honesty ratio divides the per-nucleon payouts: the Sun net reaction pays 26.7309 ÷ 4 = 6.6827 MeV per nucleon, the fission prompt register pays 173.2927 ÷ 236 = 0.734293, and 6.6827 ÷ 0.734293 = 9.1016. Option 0 ignores that the two arms sit at different heights; option 1 crowns the smaller number; option 2 lowballs the ratio by more than four times; option 3 surrenders the comparison exams ask for. Even the primed D-T shot pays 3.5177 per nucleon, about 4.79 times fission.',
      },
      {
        q: 'The solar core joggles at kT = 1.35387 keV while the D-T Coulomb barrier stands at 0.444126 MeV. Why does the Sun shine anyway?',
        options: [
          'the core is actually hotter than the barrier — the quoted numbers are wrong',
          'the joggle is only 0.003049 of the wall, but quantum tunneling walks the few through — chapter 5 pays off',
          'the Coulomb wall does not apply to hydrogen — only to heavy nuclei',
          'the Sun fuses by splitting helium first, which climbs no wall',
          'gravity fuses the nuclei directly, so no electric wall is ever climbed',
        ],
        answer: 1,
        explain: 'The numbers are honest: 1.35387 ÷ 444.126 = 0.003049, three parts in a thousand — classically hopeless, quantumly fine. Tunneling gives each joggling proton a small chance to cross the wall without climbing it, and the Sun spends 4.27925e9 kg per second of chances. Option 0 calls the wall a mismeasurement; option 2 exempts hydrogen from physics it invented; option 3 invents a helium-first detour; option 4 forgets that gravity squeezes but the electric wall still stands at touching distance.',
      },
    ] },

    /* -------------------------------------------------------------- */
    /* exercises (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2) — LAST       */
    /* -------------------------------------------------------------- */
    { kind: 'exercises', title: 'Exercises — pricing both arms', sets: [
      { level: 'L1', questions: [
        {
          q: 'Explain in plain words why BOTH arms of the binding-energy curve release energy, and attach the two curve-climb numbers to your answer.',
          solution: [
            'Sol. Split the claim into the two arms.',
            'Take the curve: binding energy per nucleon sits low at ⁴He (7.0739) and at ²³⁸U (7.5701), and tops at ⁶²Ni (8.7946) — the slide has two ends and one middle.',
            'Now, the rule: any nucleus that climbs the curve pays out the climb, because the product binds its nucleons more snugly than the parents did.',
            'Now, the light arm: joining small nuclei gains 8.5 − 7.0739 = 1.4261 MeV per nucleon — that is fusion.',
            'Now, the heavy arm: splitting big nuclei gains 8.5 − 7.5701 = 0.93 MeV per nucleon — that is fission.',
            'Check the symmetry: one curve, two ends, so two paying directions — no separate explanation is needed for either arm.',
            'Hence both arms pay because both ends sit low on the same curve: fusion climbs 1.4261 per nucleon, fission climbs 0.93.',
          ],
          answer: 'both arms pay because both ends of the curve sit low: fusion gains 1.4261 MeV per nucleon from ⁴He, fission gains 0.93 from ²³⁸U, both climbing toward ⁶²Ni 8.7946',
        },
        {
          q: 'State what the PROMPT energy of a fission channel means, and why the nuclear world still quotes about 200 MeV of total available. Quote both registers for the ¹⁴¹Ba/⁹²Kr channel.',
          solution: [
            'Sol. Split the instant of the split from the afterglow.',
            'Take the prompt ledger: it is the energy paid from the channel\'s own mass books the instant the nucleus snaps — for n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n the ledger gives 0.18603287 u × 931.49410242 = 173.2927 MeV.',
            'Now, the afterglow: the fragments are born radioactive (6.3\'s law runs them), and their β-cascades, gammas and delayed neutrons carry about 26.7 MeV more over the following seconds.',
            'Now, the total register: 173.2927 + 26.7 ≈ 200 MeV of total available energy per fission — the canonical number the gram register is built on.',
            'Check the discipline: the prompt ledger is the channel\'s cash; the 200 register is prompt plus carry. They answer different questions and must never be blended.',
            'Hence prompt = 173.2927 MeV from the mass ledger; total available ≈ 200 MeV once the fragments have paid their 26.7.',
          ],
          answer: 'prompt = 173.2927 MeV (the channel\'s mass ledger, ~170 in the working register); total available ≈ 200 MeV after the fragments carry ≈ 26.7 more',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Run the atomic-mass ledger of n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n and find the mass difference the channel banks.',
          solution: [
            'Sol. Split the in-basket from the out-basket.',
            'Take the atomic masses (AME2020): ²³⁵U 235.0439299 u, the neutron 1.00866491595 u, ¹⁴¹Ba 140.914411 u, ⁹²Kr 91.9261562 u.',
            'Now, the in-basket: 235.0439299 + 1.00866491595 = 236.0525948 u.',
            'Now, the out-basket: 140.914411 + 91.9261562 + 3 × 1.00866491595 = 235.8665619 u.',
            'Now, the subtraction: 236.0525948 − 235.8665619 = 0.18603287 u of missing book.',
            'Check the books: 92 electrons ride in on the uranium atom and 56 + 36 = 92 ride out on the fragments, so the atomic masses need no electron correction.',
            'Hence the channel banks Δm = 0.18603287 u — the whisper of mass that leaves as the prompt 173.2927 MeV.',
          ],
          answer: 'Δm = 236.0525948 − 235.8665619 = 0.18603287 u',
          figures: [{ svg: m6DSolLedger(), caption: 'The channel ledger as two bars: 236.0525948 u in against 235.8665619 u out, the 0.18603287 u gap converting through 931.49410242 MeV per u into the prompt 173.2927 MeV.' }],
        },
        {
          q: 'exam-style (JEE Main register): Compute the Q value of the D-T shot ²H + ³H → ⁴He + n from AME2020 atomic masses, and give it per nucleon.',
          solution: [
            'Sol. Split the ledger from the exchange.',
            'Take the atomic masses: ²H 2.01410177812 u, ³H 3.01604928199 u, ⁴He 4.00260325413 u, n 1.00866491595 u.',
            'Now, the ledger: 2.01410177812 + 3.01604928199 − 4.00260325413 − 1.00866491595 = 0.01888289 u.',
            'Now, the exchange: 0.01888289 × 931.49410242 = 17.5886 MeV.',
            'Now, the per-nucleon read: the system holds 2 + 3 = 5 nucleons, so 17.5886 ÷ 5 = 3.5177 MeV per nucleon.',
            'Check the books: two electrons ride in on the D and T atoms and the helium atom carries two — the books cancel, no correction.',
            'Hence Q(D-T) = 17.5886 MeV, or 3.5177 MeV per nucleon.',
          ],
          answer: 'Δm = 0.01888289 u → Q = 17.5886 MeV = 3.5177 MeV per nucleon',
        },
        {
          q: 'Compute the net Q of the Sun\'s reaction 4 ¹H → ⁴He + 2e⁺ + 2ν in atomic masses, and name the positron book inside it.',
          solution: [
            'Sol. Split the net ledger from the internal spend.',
            'Take the atomic ledger: 4 × 1.007825031898 = 4.031300127592 u of hydrogen atoms in, 4.00260325413 u of helium atom out.',
            'Now, the missing book: 4.031300127592 − 4.00260325413 = 0.0286968735 u.',
            'Now, the exchange: 0.0286968735 × 931.49410242 = 26.7309 MeV.',
            'Now, the positron book: the reaction manufactures two positrons, and their rest mass costs 2 × 0.511 = 1.022 MeV — already paid inside the 26.7309 register, but name it when asked.',
            'Check the books: four hydrogen atoms carry four electrons and the helium atom carries two — the two surplus electron charges are exactly the two positrons\' business.',
            'Hence the net reaction pays 26.7309 MeV (6.6827 MeV per nucleon), with the 1.022 MeV positron book inside it.',
          ],
          answer: 'Δm = 0.0286968735 u → Q = 26.7309 MeV (6.6827 per nucleon); the positron book is 2 × 0.511 = 1.022 MeV',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'The prompt ledger of the fission channel pays 173.2927 MeV into the 236-nucleon compound system. Compute the per-nucleon payout and set it against the curve climb of 0.93.',
          solution: [
            'Sol. Split the per-event cash from the per-nucleon read.',
            'Take the census of the system: neutron in, so 235 + 1 = 236 nucleons share the payment.',
            'Now, the division: 173.2927 ÷ 236 = 0.734293 MeV per nucleon — the prompt register per nucleon.',
            'Now, the comparison: the curve says a MOVE from ²³⁸U toward the middle could gain up to 0.93 MeV per nucleon of binding.',
            'Check the honesty: 0.93 prices the whole climb in principle; 0.734293 prices what one real channel pays, once, from its own ledger — both are true, different questions.',
            'Hence the fission system pays 0.734293 MeV per nucleon prompt, against the curve\'s 0.93 climb.',
          ],
          answer: '173.2927 ÷ 236 = 0.734293 MeV per nucleon prompt, beside the curve climb of 0.93',
        },
        {
          q: 'exam-style (JEE Main register): The D-T shot pays 17.5886 MeV across its five nucleons. Compute its per-nucleon payout and the ratio it makes against the fission prompt per-nucleon register of 0.734293.',
          solution: [
            'Sol. Split the payout from the ratio.',
            'Take the five nucleons: ²H brings 2, ³H brings 3, so 17.5886 ÷ 5 is the per-nucleon read.',
            'Now, the division: 17.5886 ÷ 5 = 3.5177 MeV per nucleon.',
            'Now, the ratio: 3.5177 ÷ 0.734293 = about 4.79 — the primed shot pays nearly five times the fission prompt register.',
            'Check the ladder: the Sun net reaction does better still, 6.6827 per nucleon, 9.1016 times the fission register.',
            'Hence D-T pays 3.5177 MeV per nucleon — about 4.79 times the fission prompt 0.734293.',
          ],
          answer: '17.5886 ÷ 5 = 3.5177 MeV per nucleon; 3.5177 ÷ 0.734293 ≈ 4.79 times the fission prompt register',
        },
        {
          q: 'Compute the per-nucleon payout of the Sun net reaction (26.7309 MeV over four nucleons) and the honesty ratio it makes against fission\'s prompt register.',
          solution: [
            'Sol. Split the division from the ratio.',
            'Take the helium census: four nucleons share the 26.7309 MeV.',
            'Now, the division: 26.7309 ÷ 4 = 6.6827 MeV per nucleon.',
            'Now, the baseline: fission\'s prompt register pays 173.2927 ÷ 236 = 0.734293 MeV per nucleon.',
            'Now, the honesty ratio: 6.6827 ÷ 0.734293 = 9.1016 — fusion pays nine times the per-nucleon cash.',
            'Check the direction: both numbers come from the same 931.49410242 exchange rate, so the ratio is ledger-honest on both sides.',
            'Hence the Sun net reaction pays 6.6827 MeV per nucleon — a 9.1016× honesty ratio over fission.',
          ],
          answer: '26.7309 ÷ 4 = 6.6827 MeV per nucleon; 6.6827 ÷ 0.734293 = 9.1016 times the fission prompt register',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'One gram of U-235 fissions completely. Using the 200 MeV total register, compute the energy released in joules.',
          solution: [
            'Sol. Split the census from the cash.',
            'Take the census: one gram holds 6.02214076e23 ÷ 235.0439299 = 2.562123e21 nuclei.',
            'Now, the cash per event: 200 MeV = 200 × 1e6 × 1.602176634e-19 = 3.204353268e-11 J.',
            'Now, the product: 2.562123e21 × 3.204353268e-11 = 8.21066e10 J from one gram.',
            'Check the re-reads: that is 82.1 TJ per kilogram — the WNA register prints 82 — and 22807.4 kWh.',
            'Hence one gram of U-235 releases 8.21066e10 J.',
          ],
          answer: '2.562123e21 fissions × 3.204353268e-11 J = 8.21066e10 J (82.1 TJ/kg, the WNA register 82)',
          figures: [{ svg: m6DSolGram(), caption: 'The one-gram ladder: 2.562123e21 fissions times 3.204353268e-11 J per fission lands at 8.21066e10 J, re-read as 82.1 TJ per kg, 22807.4 kWh, and 2736.89 kg of coal.' }],
        },
        {
          q: 'Convert the one-gram register into kilowatt-hours, and say in one sentence what class of household demand that matches.',
          solution: [
            'Sol. Split the unit change from the read.',
            'Take the register: one gram pays 8.21066e10 J.',
            'Now, the unit: one kilowatt-hour is 1000 W for 3600 s = 3.6e6 J.',
            'Now, the division: 8.21066e10 ÷ 3.6e6 = 22807.4 kWh.',
            'Now, the class: a modest household burns a few thousand kilowatt-hours a year, so one gram runs one for several years.',
            'Check the other direction: 22807.4 × 3.6e6 = 8.21066e10 J ✓ — the round trip closes.',
            'Hence the one-gram register is 22807.4 kWh — years of household electricity from a paperclip of metal.',
          ],
          answer: '8.21066e10 ÷ 3.6e6 = 22807.4 kWh — several years of a modest household\'s electricity',
        },
        {
          q: 'exam-style (NEET register): A thermal plant burns coal at 29.3 MJ/kg. Compute the coal equivalent of one gram of U-235, and also give the value at the 30 MJ/kg register.',
          solution: [
            'Sol. Split the two plant registers.',
            'Take the cash: one gram of U-235 pays 8.21066e10 J.',
            'Now, the 29.3 MJ/kg register: 8.21066e10 ÷ 2.93e7 = 2802.27 kg of coal.',
            'Now, the 30 MJ/kg register: 8.21066e10 ÷ 3.0e7 = 2736.89 kg of coal.',
            'Check the direction: the softer the coal, the more kilograms needed — 2802.27 above 2736.89, as it must be.',
            'Hence one gram of U-235 matches 2802.27 kg of coal at 29.3 MJ/kg (2736.89 kg at 30 MJ/kg) — about 2.7 to 2.8 tonnes.',
          ],
          answer: '8.21066e10 ÷ 2.93e7 = 2802.27 kg of coal at 29.3 MJ/kg; 2736.89 kg at 30 MJ/kg',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main register): The ¹⁴¹Ba/⁹²Kr channel ledger pays 173.2927 MeV prompt. Show with the fragments\' carry why the total available register is about 200 MeV, and state the discipline the two numbers demand in an answer script.',
          solution: [
            'Sol. Split the prompt from the carry.',
            'Take the prompt: the channel\'s mass ledger banks 0.18603287 u → 173.2927 MeV at the instant of the split.',
            'Now, the carry: the radioactive fragments pay again as they decay — β-cascades, gammas and delayed neutrons together carry about 26.7 MeV more.',
            'Now, the sum: 173.2927 + 26.7 ≈ 200 MeV of total available energy per fission.',
            'Check the discipline: if the question asks the TOTAL per fission, quote ~200 MeV; if it asks what the mass difference pays, quote 173.2927 — never write one for the other.',
            'Hence 173.2927 prompt + 26.7 carry = about 200 MeV total available, with the two registers kept separate in the script.',
          ],
          answer: '173.2927 MeV prompt + about 26.7 MeV carried by the fragments = about 200 MeV total available; quote each register for its own question',
        },
        {
          q: 'exam-style (NEET register): Compute how many times more per nucleon the Sun net reaction pays than the fission prompt register, using 26.7309 MeV, 173.2927 MeV and the nucleon counts.',
          solution: [
            'Sol. Split the two per-nucleon reads from the ratio.',
            'Take the fusion read: 26.7309 MeV over 4 nucleons = 6.6827 MeV per nucleon.',
            'Now, the fission read: 173.2927 MeV over 236 nucleons = 0.734293 MeV per nucleon.',
            'Now, the ratio: 6.6827 ÷ 0.734293 = 9.1016.',
            'Check the sense: both ledgers used the same 931.49410242 exchange rate, so the ratio carries no unit and no rounding trap.',
            'Hence fusion pays 9.1016 times more per nucleon than fission\'s prompt register.',
          ],
          answer: '6.6827 ÷ 0.734293 = 9.1016 — fusion pays 9.1016× more per nucleon than the fission prompt register',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Build the Sun lifetime ledger from the two fractions (10 percent core, 0.7 percent to energy), the mass 1.989e30 kg and the luminosity 3.846e26 W, and give the burn time in seconds and in Gyr.',
          solution: [
            'Sol. Split the fuel census from the burn time.',
            'Take the fuel: only the core burns — 0.1 × 1.989e30 = 1.989e29 kg of it.',
            'Now, the convertible slice: the fusion ledger converts 0.7 percent of that mass to energy, so the convertible store is 0.007 × 1.989e29 = 1.3923e27 kg.',
            'Now, the energy in the store: E = mc² gives 1.3923e27 × (2.99792458e8)² = 1.25119e44 J.',
            'Now, the drain: the Sun pays it out at 3.846e26 W, so t = 1.25119e44 ÷ 3.846e26 = 3.25347e17 s.',
            'Check the years: 3.25347e17 ÷ 3.15576e7 = 1.031e10 years = 10.309 Gyr — ten billion mornings of burn.',
            'Hence the ledger gives 3.25347e17 s = 10.309 Gyr, built entirely from 10 percent, 0.7 percent, mc² and the luminosity.',
          ],
          answer: 't = 0.007 × 0.1 × 1.989e30 × c² ÷ 3.846e26 = 3.25347e17 s = 10.309 Gyr',
        },
        {
          q: 'Run the barrier-versus-kT honesty for the Sun: compute the classical D-T barrier at the touching distance, the solar-core kT, their ratio, and explain in two sentences why tunneling rescues the burn.',
          solution: [
            'Sol. Split the wall from the joggle.',
            'Take the touching distance: the two nuclei touch at 1.2 × (∛2 + ∛3) = 3.24258 fm.',
            'Now, the wall: the classical barrier e²/4πε₀ ÷ r — the register quotes 0.444126 MeV.',
            'Now, the joggle: at the core temperature 1.57e7 K, kT = 1.380649e-23 × 1.57e7 ÷ 1.602176634e-19 = 1.35387 keV.',
            'Now, the ratio: 1.35387 ÷ 444.126 = 0.003049 — the core joggles at three parts in a thousand of the wall.',
            'Check the rescue: chapter 5\'s tunneling lets a particle with too little energy pass THROUGH the wall with small but real probability, and the Sun spends 4.27925e9 kg of hydrogens per second buying those chances.',
            'Hence wall 0.444126 MeV, joggle 1.35387 keV, ratio 0.003049 — the Sun shines because tunneling carries the few over the wall that none can climb.',
          ],
          answer: 'touching 3.24258 fm → barrier 0.444126 MeV; kT = 1.35387 keV; ratio 0.003049 — quantum tunneling walks the few through, so the Sun burns',
          figures: [{ svg: m6DSolBarrier(), caption: 'The wall against the joggle, to scale: the 0.444126 MeV (444.126 keV) barrier bar beside the 1.35387 keV kT sliver — a ratio of 0.003049, which tunneling beats.' }],
        },
      ] },
    ] },
  ],
}

export { lessonMod6D }
