import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Quantum Chemistry — chapter 3 "The Schrodinger Craft and the Model
 * Systems" (whole-chapter 6-of-6: EXAM-GAP LANE RUN 40, 2026-12-21 — the
 * ALL-SUBJECTS rotation slot 10's chemistry visit; the STATE-time
 * chemistry-lane collision check was NEGATIVE — the chemistry lane rides
 * physical-chemistry ch.9 per its RUN 26 pointer). Six seats J/K/L/M/N/O
 * with disjoint prefixed helpers (qchemJ..qchemO, cJ..cO); seat L's
 * exercises + K's riders and O's third window completed by the
 * orchestrator on the staged remains (the run-39 precedent).
 *
 * THE PIN REGISTER: docs/research/qchem-ch03-wip/pin_check_qchem3.py
 * (266/266 GREEN, run BEFORE any prose). Pinned census this chapter:
 * the box ladder E1 = 0.376030 eV at L = 1 nm with the 1D/2D/3D
 * degeneracy censuses (2D sums 2..50; 3D sums 3..38 incl. the accidental
 * 27->4 and 38->9) and the finite-well penetration 0.195 nm; the
 * conjugation census (the (N+1) dye law, butadiene L_eff 5.736 A,
 * hexatriene 7.284, octatetraene 8.736, beta-carotene 17.74 vs geometric
 * 29.34 with the naive-box honesty 1234 nm, the cyanine predictions
 * 332/587/845/1102 nm); the HCl register (mu 0.979593 u, hbar-omega
 * 0.370831 eV, ZPE 17.89 kJ/mol, k = 517 N/m, amplitude 10.72 pm, the
 * Morse honesty D_e model 5.250 vs measured 4.618 eV, B~ 10.5934 cm-1 ->
 * r0 1.2746 A round trip, the 472.0/236.0 um comb, theta_rot 15.24 K vs
 * theta_vib 4303.7 K with J_max 3 and the v>=1 population 5.893e-07, the
 * DCl isotope register 5.4490/2145.12); the tunnelling craft (kappa
 * 1.0244e10 m^-1 at 4 eV, STM 7.78x per A, T = 2.8390e-04 for the 1 nm
 * barrier, the Gamow census G = 155.75/134.48/115.99 with the naive-ratio
 * honesty 1.689e17 vs 3.073e14, the NH3 double well 0.7933 cm-1 = 23.79
 * GHz at a 24.15 kJ/mol barrier, the 1197x clock ratio); the ring census
 * (E_ring 1.9448 eV, benzene 212.5 nm between the observed 203.5/254
 * bands, the cyclobutadiene open-shell honesty, [10] -> 323.0 nm and
 * [14] -> 452.3 nm); the hydrate register (sI 12.03 A / 46 H2O / 2+6
 * cages at 3.95/4.33 A, the spherical-box floors 0.6650/0.5534 cm-1 =
 * 0.00350 kT QUASICLASSICAL with the classical vdW lock at the 2.4 A
 * aperture, the hydration census 5.75 -> 6.04, the Seo 2003 shifts
 * -4.3/-6.7 ppm at a 1:3 area census, the USGS 170 v/v and MH21 2.6 MPa
 * registers). Constants: NIST CODATA-2018 (the 2019-SI exact set).
 * Quiz keys — J [4,3,1,2,2]; K [0,2,3,4,4]; L [1,1,4,4,0]; M [4,0,2,3,4];
 * N [2,3,0,2,4]; O [3,1,1,1,0] — pairwise distinct across the WHOLE book
 * (ch.1's five + ch.2's four included) and free against the LIVE shipped
 * bank (the repeat-digit census laws; the >=4-distinct-digit class is
 * exhausted at 720 tuples).
 * Official ground: the GATE CY 2026 quantum register (re-verified
 * verbatim at RUN 40 STATE: 'particle in 1D, 2D and 3D-box; applications.
 * Harmonic oscillator: harmonic and anharmonic potentials; hermite
 * polynomials. Rotational motion: Angular momentum operators, Rigid
 * rotor'), the CSIR-NET chemical-sciences syllabus (banked at the run-9
 * planning; the 2026-12-21 re-verify attempt logged), the NIST CODATA-2018
 * set, the Herzberg/CCCBDB HCl register, the Seo 2003 13C-MAS-NMR register,
 * the USGS Kvenvolden 1980 register, the MH21 Japan phase-equilibrium
 * register, and the LibreTexts Rioux ammonia register.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */

/* ==================================================================
 * seat J — lesson 3.1 'The Box Solved'
 * ================================================================== */

/**
 * Quantum Chemistry — chapter 3, seat J — lesson 3.1 'The Box Solved'
 * (EXAM-GAP LANE RUN 40, rotation slot 10). SOLO RELAUNCH — staged
 * incrementally; the verify engine v-qchem301.ts recomputes every pinned
 * number (NIST CODATA-2018 exact set) and gates the census.
 *
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN — no textbook reproduction.
 */
/* ================================================================== */
/* SVG helpers — vivid palette ONLY; text is PLAIN (U+2212 minus,      */
/* Unicode superscripts, no carets, no backslashes)                    */
/* ================================================================== */
const cJ = {
  green: '#16a34a', ink: '#166534', lime: '#65a30d', teal: '#0d9488',
  tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626',
  cream: '#fef3c7', peach: '#ffedd5', sand: '#fcd34d', mint: '#5eead4',
  white: '#ffffff',
}
const fJ = 'ui-sans-serif, system-ui, sans-serif'

const rJ = (v: number): number => Math.round(v * 100) / 100

const txtJ = (
  x: number, y: number, s: string, size = 12,
  fill: string = cJ.ink,
  anchor: 'start' | 'middle' | 'end' = 'start',
  weight: 'normal' | 'bold' = 'normal',
): string =>
  `<text stroke="${cJ.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rJ(x)}" y="${rJ(y)}" font-family="${fJ}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const lineJ = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = cJ.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rJ(x1)}" y1="${rJ(y1)}" x2="${rJ(x2)}" y2="${rJ(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dotJ = (x: number, y: number, color: string = cJ.ink, r = 4): string =>
  `<circle cx="${rJ(x)}" cy="${rJ(y)}" r="${r}" fill="${color}"/>`

const rectJ = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, dash = '', rad = 4,
): string =>
  `<rect x="${rJ(x)}" y="${rJ(y)}" width="${rJ(w)}" height="${rJ(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} rx="${rad}"/>`

const arrowJ = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = cJ.ink, w = 2.4,
): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return lineJ(x1, y1, bx, by, color, w) +
    `<polygon points="${rJ(x2)},${rJ(y2)} ${rJ(bx + px * 4.2)},${rJ(by + py * 4.2)} ${rJ(bx - px * 4.2)},${rJ(by - py * 4.2)}" fill="${color}"/>`
}

const svgJ = (w: number, h: number, label: string, body: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body.join('')}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the well with the two lowest standing waves, nodes marked      */
/* ------------------------------------------------------------------ */
const figWellWaves = svgJ(640, 360, 'The infinite well with the two lowest standing waves: psi 1 with no interior node and psi 2 with one node at L over 2, both pinned to zero at the walls', [
  txtJ(320, 22, 'the infinite well: two standing waves, walls force ψ = 0', 14, cJ.ink, 'middle', 'bold'),
  txtJ(90, 40, 'V = ∞', 11.5, cJ.amber, 'middle'),
  txtJ(550, 40, 'V = ∞', 11.5, cJ.amber, 'middle'),
  lineJ(90, 48, 90, 330, cJ.ink, 5),
  lineJ(550, 48, 550, 330, cJ.ink, 5),
  lineJ(90, 330, 550, 330, cJ.ink, 3),
  // psi 1 panel (caption seated below its dashed baseline, clear of the curve)
  txtJ(100, 118, 'ψ₁ · E₁ = 0.3760 eV — one half-wave, zero interior nodes', 11, cJ.tealInk, 'start'),
  lineJ(90, 105, 550, 105, cJ.mint, 1.2, '4 5'),
  `<path d="M 90 105 Q 320 -16 550 105" fill="none" stroke="${cJ.green}" stroke-width="3"/>`,
  dotJ(90, 105, cJ.red, 4.5), dotJ(550, 105, cJ.red, 4.5),
  txtJ(562, 109, 'ψ₁', 13, cJ.green, 'start', 'bold'),
  // divider
  lineJ(90, 185, 550, 185, cJ.sand, 1.2, '2 6'),
  // psi 2 panel (caption seated below its dashed baseline, clear of curve/node/caption)
  txtJ(310, 280, 'ψ₂ · E₂ = 4E₁ = 1.5041 eV — two half-waves, one node', 11, cJ.tealInk, 'end'),
  lineJ(90, 240, 550, 240, cJ.mint, 1.2, '4 5'),
  `<path d="M 90 240 Q 205 100 320 240 T 550 240" fill="none" stroke="${cJ.teal}" stroke-width="3"/>`,
  dotJ(90, 240, cJ.red, 4.5), dotJ(550, 240, cJ.red, 4.5), dotJ(320, 240, cJ.red, 5),
  txtJ(562, 244, 'ψ₂', 13, cJ.teal, 'start', 'bold'),
  txtJ(320, 262, 'interior node at L/2', 11, cJ.red, 'middle'),
  txtJ(320, 316, 'the boundary conditions ψ(0) = 0 and ψ(L) = 0 quantize the ladder', 11.5, cJ.ink, 'middle'),
  txtJ(90, 346, 'x = 0', 12, cJ.ink, 'middle'),
  txtJ(550, 346, 'x = L', 12, cJ.ink, 'middle'),
])

/* ------------------------------------------------------------------ */
/* F2 — the n² ladder with the three pinned photon arrows              */
/* ------------------------------------------------------------------ */
const figLadderPhotons = svgJ(680, 400, 'The n-squared energy ladder of the infinite well with photon arrows: 2 to 1 at 1099.06 nanometres, 3 to 2 at 659.44 nanometres, 4 to 1 at 219.81 nanometres', [
  txtJ(340, 22, 'the n² ladder and its pinned photon lines (electron, L = 1 nm)', 14, cJ.ink, 'middle', 'bold'),
  arrowJ(80, 372, 80, 40, cJ.ink, 2),
  txtJ(64, 44, 'E', 13, cJ.ink, 'middle', 'bold'),
  // rungs n = 1..5 at y = 356 - 12 n²
  lineJ(120, 344, 420, 344, cJ.ink, 3.5),
  lineJ(120, 308, 420, 308, cJ.ink, 3.5),
  lineJ(120, 248, 420, 248, cJ.ink, 3.5),
  lineJ(120, 164, 420, 164, cJ.ink, 3.5),
  lineJ(120, 56, 420, 56, cJ.ink, 3.5),
  txtJ(112, 348, 'E₁ = 0.3760 eV', 11.5, cJ.tealInk, 'end'),
  txtJ(112, 312, 'E₂ = 1.5041 eV', 11.5, cJ.tealInk, 'end'),
  txtJ(112, 252, 'E₃ = 3.3843 eV', 11.5, cJ.tealInk, 'end'),
  txtJ(112, 168, 'E₄ = 6.0165 eV', 11.5, cJ.tealInk, 'end'),
  txtJ(112, 60, 'E₅ = 9.4008 eV', 11.5, cJ.tealInk, 'end'),
  // photon arrows (lane separation: x = 452, 498, 612) — drawn BEFORE the
  // rung labels so every haloed label keeps a clean plate over the lanes
  arrowJ(452, 308, 452, 344, cJ.red, 2.5),
  txtJ(466, 321, '2→1', 12, cJ.red, 'start', 'bold'),
  txtJ(470, 337, '1099.06 nm', 11.5, cJ.red, 'start'),
  arrowJ(498, 248, 498, 308, cJ.red, 2.5),
  txtJ(504, 264, '3→2', 12, cJ.red, 'start', 'bold'),
  txtJ(504, 280, '659.44 nm', 11.5, cJ.red, 'start'),
  arrowJ(612, 164, 612, 344, cJ.red, 2.5),
  txtJ(606, 240, '4→1', 12, cJ.red, 'end', 'bold'),
  txtJ(606, 256, '219.81 nm', 11.5, cJ.red, 'end'),
  txtJ(428, 348, 'n = 1', 12, cJ.ink, 'start'),
  txtJ(428, 312, 'n = 2', 12, cJ.ink, 'start'),
  txtJ(428, 252, 'n = 3', 12, cJ.ink, 'start'),
  txtJ(428, 168, 'n = 4', 12, cJ.ink, 'start'),
  txtJ(428, 60, 'n = 5', 12, cJ.ink, 'start'),
  txtJ(340, 388, 'adjacent gaps grow as (2n+1)E₁ — 3E₁, 5E₁, 7E₁ — so the ladder spreads as it climbs', 11.5, cJ.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* solution figures (compact, palette-lawful)                          */
/* ------------------------------------------------------------------ */
const sfPsi3Nodes = svgJ(560, 220, 'Psi 3 as three half-waves with interior nodes at L over 3 and 2L over 3 plus the two wall nodes', [
  txtJ(280, 24, 'ψ₃: two interior nodes, three half-waves', 13, cJ.ink, 'middle', 'bold'),
  txtJ(280, 44, 'interior nodes = n − 1 = 2, at x = L/3 and 2L/3', 11.5, cJ.tealInk, 'middle'),
  lineJ(90, 130, 470, 130, cJ.mint, 1.2, '4 5'),
  `<path d="M 90 130 Q 153 20 217 130 T 343 130 T 470 130" fill="none" stroke="${cJ.teal}" stroke-width="3"/>`,
  dotJ(90, 130, cJ.red, 4.5), dotJ(470, 130, cJ.red, 4.5),
  dotJ(217, 130, cJ.red, 5), dotJ(343, 130, cJ.red, 5),
  txtJ(217, 150, 'L/3', 11.5, cJ.ink, 'middle', 'bold'),
  txtJ(343, 150, '2L/3', 11.5, cJ.ink, 'middle', 'bold'),
  txtJ(478, 110, 'ψ₃', 13, cJ.teal, 'start', 'bold'),
  txtJ(90, 172, 'x = 0', 11, cJ.tealInk, 'middle'),
  txtJ(470, 172, 'x = L', 11, cJ.tealInk, 'middle'),
  txtJ(280, 196, 'the wave flips sign at each node: + → − → +', 11, cJ.ink, 'middle'),
])

const sfDegBars = svgJ(560, 240, 'Cube degeneracy bars for sums 6, 9, 11 and 14 with counts 3, 3, 3 and 6', [
  txtJ(280, 24, 'cube neighbours: three 3-fold rungs, one 6-fold jump', 13, cJ.ink, 'middle', 'bold'),
  lineJ(60, 180, 500, 180, cJ.ink, 2),
  rectJ(80, 135, 64, 45, cJ.teal, cJ.tealInk, 1.4, '', 3),
  rectJ(180, 135, 64, 45, cJ.teal, cJ.tealInk, 1.4, '', 3),
  rectJ(280, 135, 64, 45, cJ.teal, cJ.tealInk, 1.4, '', 3),
  rectJ(380, 90, 64, 90, cJ.orange, cJ.red, 1.4, '', 3),
  txtJ(112, 127, '×3', 12, cJ.tealInk, 'middle', 'bold'),
  txtJ(212, 127, '×3', 12, cJ.tealInk, 'middle', 'bold'),
  txtJ(312, 127, '×3', 12, cJ.tealInk, 'middle', 'bold'),
  txtJ(412, 82, '×6', 12, cJ.orange, 'middle', 'bold'),
  txtJ(112, 200, '(1,1,2)', 11, cJ.tealInk, 'middle'),
  txtJ(212, 200, '(1,2,2)', 11, cJ.tealInk, 'middle'),
  txtJ(312, 200, '(1,1,3)', 11, cJ.tealInk, 'middle'),
  txtJ(412, 200, '(1,2,3)', 11, cJ.tealInk, 'middle'),
  txtJ(112, 216, 'sum 6 · 2.2562 eV', 11.5, cJ.ink, 'middle', 'bold'),
  txtJ(212, 216, 'sum 9', 11.5, cJ.ink, 'middle', 'bold'),
  txtJ(312, 216, 'sum 11', 11.5, cJ.ink, 'middle', 'bold'),
  txtJ(412, 216, 'sum 14 · 5.2644 eV', 11.5, cJ.ink, 'middle', 'bold'),
  txtJ(280, 232, 'energies are sums × E₁ — every permutation is a distinct state', 11, cJ.tealInk, 'middle'),
])

const sfLadder41 = svgJ(560, 310, 'Mini ladder with the 4 to 1 photon arrow at 219.81 nanometres spanning fifteen E1 units', [
  txtJ(280, 24, 'the 4→1 line: fifteen rungs in one jump', 13, cJ.ink, 'middle', 'bold'),
  lineJ(110, 260, 300, 260, cJ.ink, 3.5),
  lineJ(110, 218, 300, 218, cJ.ink, 3.5),
  lineJ(110, 148, 300, 148, cJ.ink, 3.5),
  lineJ(110, 50, 300, 50, cJ.ink, 3.5),
  txtJ(102, 264, 'n = 1 · 0.3760 eV', 11.5, cJ.tealInk, 'end'),
  txtJ(102, 222, 'n = 2 · 1.5041 eV', 11.5, cJ.tealInk, 'end'),
  txtJ(102, 152, 'n = 3 · 3.3843 eV', 11.5, cJ.tealInk, 'end'),
  txtJ(102, 54, 'n = 4 · 6.0165 eV', 11.5, cJ.tealInk, 'end'),
  arrowJ(340, 50, 340, 260, cJ.red, 2.6),
  txtJ(348, 140, '4→1', 13, cJ.red, 'start', 'bold'),
  txtJ(348, 158, 'ΔE = 15E₁', 12, cJ.red, 'start'),
  txtJ(348, 176, '219.81 nm', 12.5, cJ.red, 'start', 'bold'),
  txtJ(280, 296, 'deep-ultraviolet register: 219.81 nm', 11.5, cJ.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* F3 — the cube level map (bar length = degeneracy)                   */
/* ------------------------------------------------------------------ */
const figCubeMap = svgJ(680, 420, 'The cube level map with bars whose length is the degeneracy: eleven labelled levels from sum 3 to sum 38, with the accidental levels at 27 and 38 highlighted', [
  txtJ(340, 22, 'the cube level map: bar length = degeneracy', 14, cJ.ink, 'middle', 'bold'),
  txtJ(340, 42, 'energy = (nx² + ny² + nz²) × E₁', 12, cJ.tealInk, 'middle'),
  arrowJ(96, 400, 96, 60, cJ.ink, 2),
  txtJ(80, 64, 'E', 13, cJ.ink, 'middle', 'bold'),
  lineJ(96, 400, 640, 400, cJ.ink, 2),
  // levels (sum, degeneracy, y, label, accidental?)
  rectJ(150, 375, 22, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 384, '3', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(180, 384, '(1,1,1) — 1.1281 eV', 11.5, cJ.ink, 'start'),
  rectJ(150, 345, 66, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 354, '6', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(224, 354, '(1,1,2) ×3 — 2.2562 eV', 11.5, cJ.ink, 'start'),
  rectJ(150, 315, 66, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 324, '9', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(224, 324, '(1,2,2) ×3', 11.5, cJ.ink, 'start'),
  rectJ(150, 285, 66, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 294, '11', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(224, 294, '(1,1,3) ×3', 11.5, cJ.ink, 'start'),
  rectJ(150, 255, 22, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 264, '12', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(180, 264, '(2,2,2) — a lone state', 11.5, cJ.ink, 'start'),
  rectJ(150, 225, 132, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 234, '14', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(290, 234, '(1,2,3) ×6 — 5.2644 eV', 11.5, cJ.ink, 'start'),
  rectJ(150, 195, 66, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 204, '17', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(224, 204, '(2,2,3) ×3', 11.5, cJ.ink, 'start'),
  rectJ(150, 165, 66, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 174, '18', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(224, 174, '(1,1,4) ×3', 11.5, cJ.ink, 'start'),
  rectJ(150, 135, 132, 10, cJ.teal, cJ.tealInk, 1.4, '', 3),
  txtJ(142, 144, '21', 11.5, cJ.tealInk, 'end', 'bold'),
  txtJ(290, 144, '(1,2,4) ×6', 11.5, cJ.ink, 'start'),
  rectJ(150, 105, 88, 10, cJ.orange, cJ.red, 1.6, '', 3),
  txtJ(142, 114, '27', 11.5, cJ.orange, 'end', 'bold'),
  txtJ(246, 114, '(3,3,3) + (1,1,5) ×3 — accidental', 11.5, cJ.orange, 'start', 'bold'),
  rectJ(150, 75, 198, 10, cJ.orange, cJ.red, 1.6, '', 3),
  txtJ(142, 84, '38', 11.5, cJ.orange, 'end', 'bold'),
  txtJ(356, 84, '(1,1,6) ×3 + (2,3,5) ×6 — accidental', 11.5, cJ.orange, 'start', 'bold'),
  txtJ(368, 416, 'level spacing schematic — each bar labelled with its sum and energy (E₁ = 0.3760 eV)', 11, cJ.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* F4 — the finite well with the evanescent tail                       */
/* ------------------------------------------------------------------ */
const figFiniteWell = svgJ(680, 370, 'The finite well with V0 at 2 electron volts, E at 1 electron volt and evanescent tails decaying over 0.195 nanometres beyond both walls', [
  txtJ(340, 22, 'the finite well: sinusoidal inside, evanescent outside', 14, cJ.ink, 'middle', 'bold'),
  lineJ(50, 64, 180, 64, cJ.ink, 2.5),
  lineJ(180, 64, 180, 280, cJ.ink, 2.5),
  lineJ(180, 280, 500, 280, cJ.ink, 2.5),
  lineJ(500, 280, 500, 64, cJ.ink, 2.5),
  lineJ(500, 64, 630, 64, cJ.ink, 2.5),
  txtJ(340, 54, 'V₀ = 2 eV', 12.5, cJ.amber, 'middle', 'bold'),
  rectJ(118, 100, 62, 180, cJ.peach, cJ.amber, 1.4, '5 4'),
  rectJ(500, 100, 62, 180, cJ.peach, cJ.amber, 1.4, '5 4'),
  lineJ(110, 172, 570, 172, cJ.teal, 1.8, '6 5'),
  txtJ(576, 176, 'E = 1 eV', 12, cJ.tealInk, 'start', 'bold'),
  `<path d="M 180 172 C 240 92 440 92 500 172" fill="none" stroke="${cJ.green}" stroke-width="3"/>`,
  `<path d="M 180 172 C 148 196 116 226 84 258" fill="none" stroke="${cJ.teal}" stroke-width="2.4"/>`,
  `<path d="M 500 172 C 532 196 564 226 596 258" fill="none" stroke="${cJ.teal}" stroke-width="2.4"/>`,
  dotJ(180, 172, cJ.red, 4.5), dotJ(500, 172, cJ.red, 4.5),
  arrowJ(118, 296, 180, 296, cJ.amber, 2),
  txtJ(149, 314, 'δ = 0.195 nm', 11.5, cJ.amber, 'middle', 'bold'),
  arrowJ(500, 296, 562, 296, cJ.amber, 2),
  txtJ(531, 314, 'δ = 0.195 nm', 11.5, cJ.amber, 'middle', 'bold'),
  txtJ(180, 334, 'x = 0', 11, cJ.tealInk, 'middle'),
  txtJ(500, 334, 'x = L', 11, cJ.tealInk, 'middle'),
  txtJ(340, 356, 'outside the well the wave sheds a factor e every 0.195 nm (κ = 5.12 nm⁻¹)', 12, cJ.tealInk, 'middle'),
])

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonQchemJ: Lesson = {
  id: 'qchem-the-box-solved',
  number: '3.1',
  title: 'The Box Solved',
  concepts: [
    'time-independent Schrodinger equation',
    'infinite square well',
    'boundary conditions',
    'normalization',
    'quantum number',
    'node',
    'degeneracy',
    'finite well penetration',
  ],
  objectives: [
    'Assemble the time-independent Schrodinger equation from the ch.2 operator craft and read it as an eigenvalue problem.',
    'Solve the infinite square well: general solution, boundary conditions, quantization, normalized standing waves.',
    'Read the wavefunction: probability densities, nodes, expectation values and the orthonormality census.',
    'Extend the box to two and three dimensions and audit the degeneracy tables, including the accidental degeneracies of the cube.',
    'Price the finite well leak (decay length 0.195 nm) and the Boltzmann honesty that locks populations into the ground state.',
  ],
  prerequisites: ['qchem-operator-craft', 'qchem-postulates-read'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    /* ---------------------------------------------------------------- */
    /* 1 — The Time-Independent Equation                                 */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Time-Independent Equation' },
    {
      kind: 'para',
      text: 'Chapter 2 armed you with the operator craft: observables as Hermitian operators, states as wavefunctions, measurements as eigenvalue questions. Chapter 3 now cashes that craft in, one model potential at a time. The master equation of the whole chapter is the time-independent Schrodinger equation — TISE for short — and it is nothing more mysterious than the eigenvalue problem of one particular operator. Take the Hamiltonian, the sum of the kinetic-energy operator and the potential-energy operator, and let it act on a state ψ: the postulate chain of lesson 2.2 demands that a state of definite energy come back multiplied by a constant. That constant is the energy E, and the states that survive this demand are the stationary states of the system.',
    },
    {
      kind: 'equation',
      latex: '-\\frac{\\hbar^2}{2m}\\,\\frac{d^2\\psi}{dx^2} + V(x)\\,\\psi(x) = E\\,\\psi(x)',
      note: 'the time-independent Schrodinger equation: the Hamiltonian eigenvalue problem for a stationary state of energy E in one dimension',
    },
    {
      kind: 'para',
      text: 'Stationary is the operative word. The full time-dependent story factorizes cleanly when the potential does not depend on time: ψ(x, t) = ψ(x)·exp(−iEt/ħ). The exponential is a pure phase, a rotation in the complex plane that no probability density can see, so |ψ(x, t)|² = |ψ(x)|² — nothing ticks, nothing flows, nothing decays. All the physics of a stationary state is carried by the spatial function ψ(x) alone, and the TISE is the boundary-value problem that determines it. That is the stationarity idea, and it is why this chapter can afford to forget about time entirely: energies and wavefunctions first, dynamics only if the model earns them.',
    },
    {
      kind: 'para',
      text: 'Why begin with model systems? Because the TISE is exactly solvable for only a handful of potentials, and each solvable case is a laboratory for the quantum rules. The first laboratory is the simplest conceivable confinement: a particle free on the interval 0 < x < L and facing an infinitely high wall on each side. The model has one knob — the length L — and for the census of this chapter the particle is always the electron and the width is always L = 1 nm, so every energy in this lesson is a multiple of one fixed cell, E₁ = 0.376030 eV. Everything else follows from two boundary conditions and one normalization integral.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'stationary state', def: 'A state of definite energy, $\\psi(x,t) = \\psi(x)e^{-iEt/\\hbar}$; its probability density $|\\psi(x)|^2$ is independent of time, which is why it is the quantum picture of a stable atom or molecule.' },
        { term: 'Hamiltonian', def: 'The total-energy operator, kinetic plus potential: $\\hat{H} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2} + V(x)$ in one dimension. Its eigenvalues are the allowed energies of the system.' },
        { term: 'eigenvalue equation', def: 'The pattern “operator acting on state = constant × state”. The TISE is the eigenvalue equation of the Hamiltonian; the allowed energies are its eigenvalues, the stationary states its eigenfunctions.' },
        { term: 'boundary-value problem', def: 'A differential equation whose solution is fixed by conditions at the edges of the domain rather than by initial data. Quantum confinement is a boundary-value problem, and the boundaries do the quantizing.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this sits on the syllabus',
      text: 'GATE CY 2026 prices this chapter verbatim in the Structure line: “infinite and finite square wells; concept of tunnelling; particle in 1D, 2D and 3D-box; applications.” CSIR-NET chemical sciences prices the same census in its physical-chemistry section, usually as numericals on the ladder, the degeneracy tables and the penetration depth. This lesson owns the box half of that line — the wells, the census, and the leak that opens the tunnelling discussion of the next seat.',
    },

    /* ---------------------------------------------------------------- */
    /* 2 — The Infinite Well, Solved                                     */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Infinite Well, Solved' },
    {
      kind: 'para',
      text: 'The potential is a piecewise brick: $V(x) = 0$ for $0 < x < L$ and $V = \\infty$ everywhere outside. The infinite wall deserves one honest sentence before any calculus. Where the potential is infinite, the wavefunction must vanish — any nonzero ψ there would cost infinite energy — so the boundary conditions ψ(0) = 0 and ψ(L) = 0 are not extra assumptions bolted onto the equation; they are the equation’s own response to the brick. Inside the well the particle is free, and the TISE collapses to a curvature-only balance that every step of the derivation below reads directly.',
    },
    {
      kind: 'derivation',
      title: 'The infinite well, in seven moves',
      statement: 'Solve the TISE for a particle of mass $m$ confined to $0 < x < L$ with $V = 0$ inside and impenetrable walls outside; find the allowed energies and the normalized wavefunctions.',
      steps: [
        {
          label: 'Inside the well',
          formula: 'V = 0 \\;\\Rightarrow\\; -\\frac{\\hbar^2}{2m}\\psi\'\' = E\\psi \\;\\Rightarrow\\; \\psi\'\' + k^2\\psi = 0, \\quad k^2 = \\frac{2mE}{\\hbar^2}',
          explanation: 'With no potential, the curvature of the wave is the whole story. Every curvature-plus-energy balance writes itself as a wave number $k$.',
        },
        {
          label: 'General solution',
          formula: '\\psi(x) = A\\sin(kx) + B\\cos(kx)',
          explanation: 'The free equation is solved by a sine-plus-cosine mix. Two constants stand for the two boundary conditions that will fix them — that is the whole architecture of the solution.',
        },
        {
          label: 'Wall at x = 0',
          formula: '\\psi(0) = 0 \\;\\Rightarrow\\; B = 0',
          explanation: 'The cosine refuses to vanish at the origin, so the wall executes it. The surviving wave is a pure sine.',
        },
        {
          label: 'Wall at x = L',
          formula: '\\psi(L) = A\\sin(kL) = 0 \\;\\Rightarrow\\; kL = n\\pi, \\quad n = 1, 2, 3, \\ldots',
          explanation: 'Either $A = 0$ — no wave at all, the trivial rejection — or the sine argument lands on an integer multiple of π. The second wall quantizes.',
        },
        {
          label: 'Quantization',
          formula: 'k_n = \\frac{n\\pi}{L} \\;\\Rightarrow\\; E_n = \\frac{\\hbar^2 k_n^2}{2m} = \\frac{n^2 h^2}{8mL^2}',
          explanation: 'Energy climbs as $n^2$ — the ladder of the whole chapter. The integer $n$ is the quantum number; $n = 0$ is excluded because it is the trivial flat wave again.',
        },
        {
          label: 'Normalize',
          formula: '\\int_0^L |\\psi|^2\\,dx = A^2\\!\\int_0^L \\sin^2\\!\\left(\\frac{n\\pi x}{L}\\right)dx = A^2\\cdot\\frac{L}{2} = 1 \\;\\Rightarrow\\; A = \\sqrt{2/L}',
          explanation: 'The sine-squared integral over a whole number of half-waves is exactly $L/2$ — the engine verifies it numerically below. Total probability one fixes the amplitude.',
        },
        {
          label: 'The standing waves',
          formula: '\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\,\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)',
          explanation: 'Each added quantum number adds one interior node: $\\psi_n$ has $n-1$ of them, at $x = kL/n$ for $k = 1 \\ldots n-1$. Nodes are where nothing ever happens.',
        },
      ],
      result: 'The solved box: $E_n = \\frac{n^2 h^2}{8mL^2}$ — energy climbs as $n^2$ — with $\\psi_n(x) = \\sqrt{2/L}\\,\\sin(n\\pi x/L)$ normalized on $0 < x < L$ and $n-1$ interior nodes at $x = kL/n$.',
    },
    {
      kind: 'para',
      text: 'Now put the census numbers on the ladder. For an electron at the census width $L = 1$ nm, the ground rung is $E_1 = h^2/(8m_eL^2) = 0.376030$ eV — call it 376.0 meV, a number this chapter will reuse for chapters. The ladder is pure squares of that cell: $E_2 = 4E_1 = 1.5041$ eV, $E_3 = 9E_1 = 3.3843$ eV, $E_4 = 16E_1 = 6.0165$ eV, $E_5 = 25E_1 = 9.4008$ eV. Notice what the square law does to the spacing: the gap between neighbouring rungs is $(2n+1)E_1$ — three, five, seven, nine cells as $n$ climbs — so the ladder spreads out as it rises, the exact opposite of the hydrogen ladder you will meet later in this book.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — the 1D ladder for an electron at L = 1 nm (engine-recomputed from E₁ = 376.0 meV). Node positions follow x = kL/n.',
      head: ['n', 'Eₙ (eV)', 'multiple of E₁', 'interior nodes', 'node positions'],
      rows: [
        ['1', '0.3760', '1', '0', '—'],
        ['2', '1.5041', '4', '1', 'L/2'],
        ['3', '3.3843', '9', '2', 'L/3, 2L/3'],
        ['4', '6.0165', '16', '3', 'L/4, L/2, 3L/4'],
        ['5', '9.4008', '25', '4', 'L/5, 2L/5, 3L/5, 4L/5'],
      ],
    },
    { kind: 'figure', caption: 'Figure 1 — the two lowest standing waves of the infinite well. ψ₁ is one half-wave with no interior node; ψ₂ is two half-waves with a single node at L/2. The red dots mark where the walls force ψ = 0 — the two boundary conditions that do all the quantizing.', svg: figWellWaves },
    {
      kind: 'para',
      text: 'The engine has run every number in this section before you read a word of it. It recomputed the ladder from the exact 2019-SI constants, verified the normalization integral $\\int_0^L \\sin^2(n\\pi x/L)\\,dx = L/2$ by midpoint quadrature at twenty thousand cells, found the interior nodes of ψ₃, ψ₄ and ψ₅ as sign-change roots of the sine — four of them for $n = 5$, at $L/5$, $2L/5$, $3L/5$ and $4L/5$ — and converted three of the rung gaps into photon lines: $2 \\to 1$ at 1099.06 nm, $3 \\to 2$ at 659.44 nm, $4 \\to 1$ at 219.81 nm, all from $hc = 1239.841984$ eV·nm. The law of this book is engine wins over prose: no number appears in this lesson that the engine has not reproduced.',
    },
    { kind: 'figure', caption: 'Figure 2 — the ladder Eₙ = n²E₁ with its three pinned photon arrows: 2→1 at 1099.06 nm (gap 3E₁ = 1.1281 eV, near-infrared), 3→2 at 659.44 nm (gap 5E₁ = 1.8802 eV, red visible), 4→1 at 219.81 nm (gap 15E₁ = 5.6405 eV, deep ultraviolet).', svg: figLadderPhotons },
    {
      kind: 'terms',
      items: [
        { term: 'quantum number', def: 'The integer label of a stationary state — $n$ in the 1D well, the tuple $(n_x, n_y, n_z)$ in the cube. Quantum numbers arise from boundary conditions, not from bookkeeping convenience.' },
        { term: 'node', def: 'A point where the wavefunction vanishes identically: $\\psi_n$ has $n-1$ interior nodes at $x = kL/n$. A particle can never be found at a node — the probability density is exactly zero there.' },
        { term: 'degeneracy', def: 'The number of distinct stationary states sharing one energy level. The 1D box is non-degenerate; degeneracy appears the moment a second or third dimension is added — the census of the next-but-one section.' },
        { term: 'boundary condition', def: 'A constraint the wavefunction must satisfy at the edge of its domain. In the infinite well both conditions — ψ(0) = 0 and ψ(L) = 0 — are forced by the infinite walls, and together they quantize the energy.' },
        { term: 'normalization', def: 'The demand that total probability equal one, $\\int |\\psi|^2\\,dx = 1$; it fixes the standing-wave amplitude at $\\sqrt{2/L}$, since $\\int_0^L \\sin^2\\,dx = L/2$ over the box.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The solved box',
      text: 'For the infinite well of width $L$: $E_n = \\frac{n^2h^2}{8mL^2}$ with $n = 1, 2, 3, \\ldots$; $\\psi_n = \\sqrt{2/L}\\,\\sin(n\\pi x/L)$; $n-1$ interior nodes at $x = kL/n$; adjacent gaps $(2n+1)E_1$. Every line here is engine-recomputed for the electron at $L = 1$ nm — the cell is $E_1 = 0.376030$ eV.',
    },

    /* ---------------------------------------------------------------- */
    /* 3 — What the Wavefunction Says                                    */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'What the Wavefunction Says' },
    {
      kind: 'para',
      text: 'The energies are only half the solved box; the wavefunctions are the other half, and they are read through $|\\psi|^2$. For the ground state the density is $\\psi_1^2 = (2/L)\\sin^2(\\pi x/L)$: zero at both walls, maximal at the centre, and nothing like the uniform density a classical particle on a frictionless track would spend. That contrast is not decoration — it is the first place quantum mechanics becomes visibly quantum. A classical marble in a box is found anywhere with equal likelihood; a quantum electron in its ground state is exactly twice as likely to be found at mid-box as at quarter-box, and can never be found at the walls at all.',
    },
    {
      kind: 'para',
      text: 'Climb the ladder and the quantum contrast fades: $\\psi_5$ has four nodes and five antinodes, and a detector with any realistic resolution averages the ripples toward uniformity. This is the correspondence behaviour the classical limit is made of — the density stays normalized, stays bounded by $2/L$ where it peaks, and wiggles faster and faster around the classical mean. The engine’s midpoint quadrature confirms the bookkeeping at every rung: the sine-squared integral is $L/2$ to machine precision, which is what fixes $A = \\sqrt{2/L}$ in the derivation above.',
    },
    {
      kind: 'para',
      text: 'Between different rungs the waves simply do not see each other. The overlap integral of $\\psi_1$ with $\\psi_2$ evaluates to zero, and so does $\\psi_3$ with $\\psi_5$ — the engine’s twenty-thousand-cell midpoint check puts both below $10^{-24}$, which is zero to every digit the census owns. Meanwhile $\\psi_2$ against itself returns exactly $L/2$. Orthonormality is the census’s quality seal: distinct rungs are independent coordinates of the theory, and any state inside the box can be written as a weighted sum of them.',
    },
    {
      kind: 'para',
      text: 'Expectation values ask the wavefunction for averages. The mean position of the $n$th standing wave is $\\langle x \\rangle = L/2$ for every $n$ — the sine-squared densities are all symmetric about mid-box, so the classical midpoint survives. The mean-square position does not survive so plainly, and its arithmetic is the Illustration below: it is the number that tells you how wide the wave really is.',
    },
    {
      kind: 'example',
      title: 'Illustration — the ⟨x²⟩ arithmetic, end to end',
      steps: [
        'Set the sandwich: $\\langle x^2 \\rangle = \\int_0^L \\psi_n^*\\, x^2\\, \\psi_n\\, dx$ with $\\psi_n = \\sqrt{2/L}\\,\\sin(n\\pi x/L)$ — operator between normalized wave, exactly as the postulates prescribe.',
        'Substitute and scale: $\\langle x^2 \\rangle = \\frac{2}{L} \\int_0^L x^2 \\sin^2(n\\pi x/L)\\,dx$; the sine-squared always sits symmetrically inside the well, whatever $n$ is.',
        'Evaluate the standard integral: $\\int_0^L x^2 \\sin^2(n\\pi x/L)\\,dx = L^3\\left(\\frac{1}{6} - \\frac{1}{4n^2\\pi^2}\\right)$, so $\\langle x^2 \\rangle = L^2\\left(\\frac{1}{3} - \\frac{1}{2n^2\\pi^2}\\right)$.',
        'Read the ceiling: as $n \\to \\infty$ the correction $-1/(2n^2\\pi^2)$ dies and $\\langle x^2 \\rangle \\to L^2/3$ — the classical uniform rod. The ground state sits below that ceiling.',
        'Run the census numbers at $L = 1$ nm, $n = 1$: $1/(2\\pi^2) = 0.050661$, so $\\langle x^2 \\rangle = 10^{-18} \\times (0.333333 - 0.050661) = 2.82672 \\times 10^{-19}\\ \\text{m}^2$ — the pinned register.',
        'Take the root: the rms position is $0.532$ nm against the mean $\\langle x \\rangle = 0.5$ nm — the ground-state wave is genuinely wider than the midpoint, by the curvature the walls impose.',
      ],
      answer: '⟨x²⟩ = L²(1/3 − 1/(2π²)) = 2.82672e-19 m² at L = 1 nm; rms = 0.532 nm.',
    },
    {
      kind: 'para',
      text: 'Two more averages belong in the census because the examination register prices them. The ground-state momentum is fixed by the wave number, $p_1 = \\hbar k_1 = \\pi\\hbar/L$, so the electron crosses the census cell at $v_1 = \\pi\\hbar/(m_eL) = 3.64 \\times 10^5$ m/s — the floor of the kinetic ladder, engine-recomputed from the exact constants. And the walls feel it: the Ehrenfest force each wall carries is $F = 2E_1/L$, which at the census width comes to $0.120$ nN. A quantum standing wave in its lowest state leans on its container with a real, steady force — confinement has a price, and the box pays it at the walls.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Nodes are not antinodes, and walls are not nodes',
      text: 'Three miscounts cost marks every year. First: the wall zeros at $x = 0$ and $x = L$ are boundary conditions, not interior nodes — the interior census is $n - 1$, so $\\psi_5$ has 4 interior nodes, not 5 or 6. Second: node positions follow $x = kL/n$, so $\\psi_4$’s nodes sit at $L/4$, $L/2$, $3L/4$ — NOT at $L/5$-spaced points. Third: the probability density vanishes at nodes but the wavefunction’s slope does not; a node is a sign flip, $+ \\to -$, not a pinch.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'probability density', def: 'The measurable $|\\psi(x)|^2$: for $\\psi_n$ it ripples between zero and $2/L$, with $n - 1$ zeros between the walls. Finding the particle at a node is impossible — not unlikely, impossible.' },
        { term: 'expectation value', def: 'The wavefunction-weighted average $\\langle \\hat{A} \\rangle = \\int \\psi^* \\hat{A} \\psi\\,dx$. For the box: $\\langle x \\rangle = L/2$ for every rung, $\\langle x^2 \\rangle = L^2(1/3 - 1/(2n^2\\pi^2))$.' },
        { term: 'orthonormality', def: 'Distinct rungs integrate to zero ($\\langle 1|2\\rangle = \\langle 3|5\\rangle = 0$, engine-verified numerically); each rung integrates to $L/2$ before normalization — together the states form a clean basis.' },
        { term: 'Ehrenfest force', def: 'The steady force the walls feel from the confined wave, $F = 2E_1/L = 0.120$ nN at the census width — the quantum origin of pressure, one wall at a time.' },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 4 — Two and Three Dimensions                                      */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Two and Three Dimensions' },
    {
      kind: 'para',
      text: 'Nothing in the 1D solution changes when the box grows except the accounting. For a rectangular box the potential separates — zero inside, infinite on every face — so the TISE splits into one copy of the 1D problem per axis, the total wavefunction is the product $X(x)Y(y)Z(z)$, and the total energy is the sum. In a square or cube all three axes share the same $L$, so one energy cell serves all of them and the level energies become counting problems: the level sits at $(n_x^2 + n_y^2)E_1$ in the square and $(n_x^2 + n_y^2 + n_z^2)E_1$ in the cube, with every quantum number starting at 1.',
    },
    {
      kind: 'para',
      text: 'Degeneracy — several distinct states sharing one energy — is now unavoidable. Whenever two different tuples sum to the same number of cells, the level carries that many states. Swap symmetry guarantees at least a pair whenever the indices differ: $(1,2)$ and $(2,1)$ ride the same square level at 5 cells. Equality collapses the pair — $(2,2)$ is alone at 8 cells. The square’s census to 50 cells is Table 2; note the honest exclusions: the sum 25 counts exactly two tuples, $(3,4)$ and $(4,3)$, because $(0,5)$ and $(5,0)$ are banned — no zero-quantum states exist in a box with hard walls.',
    },
    {
      kind: 'table',
      caption: 'Table 2 — the 2D square census: quantum numbers from 1, energies (sum) × E₁. The engine recounts every row by exhaustive tuple search.',
      head: ['sum nx² + ny²', 'tuples (nx, ny)', 'degeneracy', 'energy (eV)'],
      rows: [
        ['2', '(1,1)', '1', '0.7521'],
        ['5', '(1,2) (2,1)', '2', '1.8802'],
        ['8', '(2,2)', '1', '3.0082'],
        ['10', '(1,3) (3,1)', '2', '3.7603'],
        ['13', '(2,3) (3,2)', '2', '4.8884'],
        ['25', '(3,4) (4,3)', '2', '9.4008'],
        ['50', '(1,7) (5,5) (7,1)', '3', '18.8015'],
      ],
    },
    {
      kind: 'para',
      text: 'The cube triples the fun and breaks the pattern. Its census to sum 38 — eleven levels, Table 3 — is worth memorizing for the examination hall, but two of its rows refuse to obey any simple rule, and that refusal has a name: accidental degeneracy. The level at 27 cells hosts $(3,3,3) = 9 + 9 + 9$, a lone symmetric state, AND the entire $(1,1,5)$ family at $1 + 1 + 25$ — three permutations of a completely different shape — four states on one energy with nothing in the arithmetic forcing them together. The level at 38 cells does it twice over: the $(1,1,6)$ family ($1 + 1 + 36$, three states) and the $(2,3,5)$ family ($4 + 9 + 25$, six states) land together, nine deep. The engine finds both families by exhaustive search and counts 4 and 9 — numbers you should verify, not trust.',
    },
    {
      kind: 'table',
      caption: 'Table 3 — the cube census at L = 1 nm: E = (sum) × E₁ = (sum) × 0.3760 eV. The starred rows are the accidental degeneracies.',
      head: ['sum nx² + ny² + nz²', 'tuples (nx, ny, nz)', 'degeneracy'],
      rows: [
        ['3', '(1,1,1)', '1'],
        ['6', '(1,1,2)', '3'],
        ['9', '(1,2,2)', '3'],
        ['11', '(1,1,3)', '3'],
        ['12', '(2,2,2)', '1'],
        ['14', '(1,2,3)', '6'],
        ['17', '(2,2,3)', '3'],
        ['18', '(1,1,4)', '3'],
        ['21', '(1,2,4)', '6'],
        ['27 *', '(3,3,3) + (1,1,5) family', '4'],
        ['38 *', '(1,1,6) family + (2,3,5) family', '9'],
      ],
    },
    { kind: 'figure', caption: 'Figure 3 — the cube level map. Bar length is the degeneracy; teal bars follow the permutation rule (×3 when two indices coincide, ×6 when all differ, ×1 when all equal) and the two amber bars are the accidental levels at sums 27 and 38, where unrelated families collide.', svg: figCubeMap },
    {
      kind: 'para',
      text: 'The census has physical teeth, not just counting teeth. The cube’s ground state $E(1,1,1) = 3E_1 = 1.1281$ eV is the same number as the 1D box’s $2 \\to 1$ photon gap — one register, two costumes, a favourite examination cross-check. Its first excited level $E(1,1,2) = 6E_1 = 2.2562$ eV is three states wide, so any perturbation that nudges the axes apart splits it into a triplet — degeneracy is how spectroscopists discover a box is not perfectly square. And in the limit of large quantum numbers the census densities fill space unevenly (sums expressible as three squares are abundant, others impossible), which is the number-theoretic seed of the band structure you will meet in solid-state chapters.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census is the syllabus',
      text: 'CSIR-NET and GATE both price the census directly: “given the degeneracy of the level nx² + ny² + nz² = 14” style items appear in both banks. The winning habit is mechanical and cheap: enumerate permutations (3 if two indices coincide, 6 if all differ), then audit for accidental collisions at the specific sum asked — 27 and 38 are the two collisions the examiners know, and the engine confirms them by brute force.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Counting discipline',
      text: 'Three counting laws keep the census honest. Quantum numbers start at 1 — the $n = 0$ tuple is the trivial zero wave, not a state. Permutations count as distinct states: $(1,2,3)$, $(3,1,2)$ and friends are six different wavefunctions riding one energy. And degeneracy is a property of the LEVEL, not of one tuple: saying “the degeneracy of $(1,1,2)$” is a category error — the level at 6 cells has degeneracy 3 because three tuples share it.',
    },

    /* ---------------------------------------------------------------- */
    /* 5 — The Finite Well and the Leak                                  */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Finite Well and the Leak' },
    {
      kind: 'para',
      text: 'Real walls are not infinite, and the finite well is where the model earns its keep. Lower the wall from $\\infty$ to a finite $V_0$ and the inside barely changes — the wave is still sinusoidal, still fitted to the width — but the outside changes character completely. Where $E < V_0$, the TISE flips sign of curvature: $\\psi\'\' = \\kappa^2\\psi$, whose solutions are growing and dying exponentials. Normalizability executes the growing one and keeps the dying one: the wavefunction leaks into the wall as an evanescent tail, $\\psi \\sim e^{-\\kappa x}$, with $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$.',
    },
    {
      kind: 'derivation',
      title: 'The evanescent tail, in four moves',
      statement: 'For a finite wall $V_0 > E$, find the form of the wavefunction outside the well and the length over which it dies, for an electron $E = 1$ eV below $V_0 = 2$ eV.',
      steps: [
        {
          label: 'Outside the well',
          formula: 'E < V_0 \\;\\Rightarrow\\; \\psi\'\' = \\kappa^2 \\psi, \\quad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}',
          explanation: 'Below the wall the curvature has the same sign as the wave — the equation is exponential, not oscillatory. The decay constant $\\kappa$ carries all the physics.',
        },
        {
          label: 'Keep the dying exponential',
          formula: '\\psi(x) \\propto e^{-\\kappa x}',
          explanation: 'The growing branch diverges and normalizability executes it. What survives is the evanescent tail: finite inside the classically forbidden region, dying toward zero.',
        },
        {
          label: 'Run the census numbers',
          formula: '\\kappa = \\frac{\\sqrt{2 m_e (1\\ \\text{eV})}}{\\hbar} = 5.12\\ \\text{nm}^{-1}',
          explanation: 'One electron-volt of deficit — $V_0 - E = 1.602 \\times 10^{-19}$ J — fixes the decay constant. The engine recomputes it from the exact constants.',
        },
        {
          label: 'Quote the decay length',
          formula: '\\delta = \\frac{1}{\\kappa} = 0.195\\ \\text{nm}',
          explanation: 'The tail sheds a factor of $e$ every 0.195 nm — one to two bond lengths. The leak is real at molecular scales, and everything in this chapter that touches tunnelling starts here.',
        },
      ],
      result: 'The leak: $\\psi \\sim e^{-\\kappa x}$ outside the well, with $\\kappa = \\sqrt{2m(V_0-E)}/\\hbar = 5.12\\ \\text{nm}^{-1}$ and decay length $1/\\kappa = 0.195\\ \\text{nm}$ for an electron 1 eV below a 2 eV wall.',
    },
    { kind: 'figure', caption: 'Figure 4 — the finite well with V₀ = 2 eV and E = 1 eV. Inside, the wave is sinusoidal; beyond both walls (shaded) it turns evanescent, shedding a factor e every δ = 0.195 nm. The red dots mark the continuity points at the walls — ψ and its slope survive the boundary now.', svg: figFiniteWell },
    {
      kind: 'para',
      text: 'The leak rewrites the boundary-value problem. At a finite wall, ψ and its slope must both be continuous — the wavefunction does not die at the boundary, it crosses it breathing. Two consequences follow at once. The effective width of the well is larger than the geometric width, because the wave extends past both walls; levels sit slightly lower than the infinite-well formula quotes, and the shift grows as walls lower. And the particle spends nonzero time in the classically forbidden zone — the probability density in the tail is small but finite, which is exactly the foothold the tunnelling phenomena of the next lessons climb from. The conjugation application rides the same leak: a π electron in a chain of finite wells spills past the terminal carbons, and the spill is measurable.',
    },
    {
      kind: 'para',
      text: 'One honesty note before the exercises, and it is the Boltzmann one. Is any of this ladder ever populated by heat? Take the cube’s ground level, $E(1,1,1) = 3E_1 = 1.1281$ eV above the 1D floor, against a room-temperature bath at $298.15$ K, where $kT = 0.025693$ eV. The exponent is $1.1281/0.025693 = 43.907$, and the Boltzmann factor is $e^{-43.907} = 8.537 \\times 10^{-20}$: one thermal excitation for every $10^{19}$ molecules that stay home. Heat is a rounding error on this ladder; the ground state owns the box, and every photon line in Figure 2 starts from the floor. Spectroscopy populates excited states optically or not at all — that is the practical meaning of a 0.376 eV cell.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Decay length is not barrier thickness',
      text: 'The number $\\delta = 0.195$ nm is where the wave sheds one factor of $e$ — it is NOT the barrier thickness, and it is not the penetration depth of a specific barrier; that depends on the barrier width too. Quote it as the decay constant’s reciprocal, $\\delta = 1/\\kappa = \\hbar/\\sqrt{2m(V_0-E)}$, and let the barrier width enter separately when a real tunnelling problem asks for a transmission probability.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'finite well penetration', def: 'The leakage of $|\\psi|^2$ into the classically forbidden region beyond a finite wall; governed by $\\kappa = \\sqrt{2m(V_0-E)}/\\hbar$, here 5.12 nm⁻¹ with decay length 0.195 nm.' },
        { term: 'evanescent tail', def: 'The dying exponential $\\psi \\sim e^{-\\kappa x}$ that replaces the standing wave beyond a finite wall; continuous in value and slope at the boundary, normalizable, and the seed of every tunnelling argument.' },
        { term: 'decay length', def: 'The reciprocal decay constant $\\delta = 1/\\kappa$: the distance over which the tail sheds a factor e. For the census electron 1 eV below a 2 eV wall it is 0.195 nm — bond-length scale.' },
        { term: 'accidental degeneracy', def: 'A degeneracy not enforced by symmetry, arising when unrelated integer families land on one sum — the cube’s 27-cell level (4 states) and 38-cell level (9 states), engine-audited.' },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 6 — The Register, Recapped                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Register, Recapped' },
    {
      kind: 'para',
      text: 'Read the lesson back through its pinned numbers and it compresses to one connected story. Two boundary conditions quantize the free wave into a ladder of squares of one cell: $E_1 = 0.376030$ eV $= 376.0$ meV at the census width, rungs at 4, 9, 16 and 25 cells — 1.5041, 3.3843, 6.0165, 9.4008 eV. Three gaps of that ladder are light: $3E_1$ leaves as 1099.06 nm, $5E_1$ as 659.44 nm, $15E_1$ as 219.81 nm. The wave itself is $\\sqrt{2/L}\\,\\sin(n\\pi x/L)$ — normalized by the $L/2$ integral, dotted with $n - 1$ interior nodes, and averaged into $\\langle x \\rangle = L/2$ and $\\langle x^2 \\rangle = 2.82672 \\times 10^{-19}\\ \\text{m}^2$.',
    },
    {
      kind: 'para',
      text: 'In two and three dimensions the same cell is reused: levels become sums of squares, sums become degeneracy censuses, and two of the cube’s levels — 27 cells with four states, 38 cells with nine — collide by accident, not by symmetry. The finite wall adds the only new physics: an evanescent tail with $\\kappa = 5.12\\ \\text{nm}^{-1}$, a factor-$e$ decay every 0.195 nm. And the bath is irrelevant: $3E_1$ is $43.907\\,kT$ at room temperature, so the Boltzmann factor $8.537 \\times 10^{-20}$ keeps the ground state in sole possession. Every number in that story is one the engine recomputed before you met it.',
    },
    {
      kind: 'formula',
      name: 'Box ladder',
      latex: 'E_n = \\frac{n^2 h^2}{8 m L^2}',
      note: 'the census cell at L = 1 nm is E₁ = 0.376030 eV = 376.0 meV; rungs at n² cells',
    },
    {
      kind: 'formula',
      name: 'Box wavefunction',
      latex: '\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\,\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)',
      note: 'n − 1 interior nodes at x = kL/n; the amplitude √(2/L) comes from ∫ sin² dx = L/2',
    },
    {
      kind: 'formula',
      name: 'Penetration register',
      latex: '\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}, \\qquad \\delta = \\frac{1}{\\kappa}',
      note: 'electron 1 eV below a 2 eV wall: κ = 5.12 nm⁻¹, decay length δ = 0.195 nm',
    },

    /* ---------------------------------------------------------------- */
    /* 7 — Quiz                                                          */
    /* ---------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Checkpoint — the box census',
      items: [
        {
          q: 'In the infinite well (electron, L = 1 nm), how does the energy E₄ of the n = 4 level compare with the ground-state energy E₁?',
          options: [
            'E₄ = 4E₁',
            'E₄ = 8E₁',
            'E₄ = 12E₁',
            'E₄ = 2E₂ = 8E₁',
            'E₄ = 16E₁ = 6.0165 eV',
          ],
          answer: 4,
          explain: 'The ladder is quadratic: Eₙ = n²E₁, so E₄ = 16 × 0.376030 = 6.0165 eV. Option A reads the n = 2 rung; B and C invent a linear or ×12 ladder; D is the classic trap — E₂ is 4E₁, not 8E₁, so 2E₂ = 8E₁ ≠ E₄. Only the square law survives the two boundary conditions.',
        },
        {
          q: 'How many interior nodes does ψ₅ have, and where do they sit?',
          options: [
            'Five, one at each wall and at mid-box',
            'Four, at kL/6 for k = 1…4',
            'Three, at L/4, L/2 and 3L/4',
            'Four, at L/5, 2L/5, 3L/5 and 4L/5',
            'Two, at L/3 and 2L/3',
          ],
          answer: 3,
          explain: 'ψₙ carries n − 1 interior nodes at x = kL/n, so ψ₅ has 4, at kL/5 — the engine locates them as sign-change roots of sin(5πx/L). Option B is the kL/(n+1) slip; C is ψ₄’s census; E is ψ₃’s; A counts the wall zeros as nodes, but walls are boundary conditions, not interior nodes.',
        },
        {
          q: 'An electron in the L = 1 nm census box drops from n = 2 to n = 1. Where is the emitted photon?',
          options: [
            '219.81 nm, deep ultraviolet',
            '1099.06 nm, near-infrared',
            '659.44 nm, red visible',
            '549.53 nm, green visible',
            '1239.84 nm, the one-electron-volt band',
          ],
          answer: 1,
          explain: 'The 2→1 gap is E₂ − E₁ = 3E₁ = 1.1281 eV, and λ = hc/ΔE = 1239.841984/1.1281 = 1099.06 nm — near-infrared. Option C is the 3→2 line (gap 5E₁ = 1.8802 eV); A is the 4→1 line (gap 15E₁ = 5.6405 eV); D would need a 2.2562 eV gap, which is the cube level E(1,1,2), not a 1D drop; E is hc itself at 1 eV.',
        },
        {
          q: 'The cube level with nx² + ny² + nz² = 27 is the examiner’s favourite. What makes it special?',
          options: [
            'It is the cube’s first degenerate level',
            'It hosts the (2,2,3) family, six states',
            'Two unrelated families — (3,3,3) and the (1,1,5) triple — land on it: four states in all',
            'Every odd sum is non-degenerate, and 27 is the largest such',
            'It matches a level of the 2D square at the same sum',
          ],
          answer: 2,
          explain: 'At 27 cells the census holds (3,3,3) = 9 + 9 + 9 as a lone state AND the (1,1,5) family at 1 + 1 + 25 with three permutations — four states on one energy with no symmetry forcing it: accidental degeneracy. Option A fails (the first degenerate level is 6 cells); B’s (2,2,3) sums to 17; D fails since odd sum 11 carries 3 states; E fails because the 2D census has no level at sum 27 at all.',
        },
        {
          q: 'An electron sits E = 1 eV below a finite wall V₀ = 2 eV. How far into the wall does its wavefunction travel before shedding a factor e?',
          options: ['1.95 nm', '5.12 nm', '0.195 nm', '1.00 nm', '0.512 nm'],
          answer: 2,
          explain: 'κ = sqrt(2mₑ(V₀ − E))/ħ = 5.12 nm⁻¹, so the e-fold length is the reciprocal: 1/κ = 0.195 nm (engine: 0.1952 nm). Option B quotes κ but forgets to invert it; A and E are decimal slides; D assumes a one-nanometre decay without computing anything. Always ask whether a quoted number is a decay constant or a decay length.',
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 8 — Exercises                                                     */
    /* ---------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the box census',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Cell and rung: the census cell for an electron at L = 1 nm is E₁ = 376.0 meV. Compute E₄ in eV, state it as a multiple of E₁, and give the interior-node count of ψ₄.',
              solution: [
                'Sol. Split: $E_n = n^2 E_1$, so $E_4 = 16 \\times E_1$.',
                'Take the product: $16 \\times 0.376030 = 6.0165$ eV — the pinned register.',
                'State the multiple: $E_4 = 16E_1$; the interior nodes number $n - 1 = 3$, at $L/4$, $L/2$, $3L/4$.',
              ],
              answer: 'E₄ = 6.0165 eV = 16E₁; three interior nodes at L/4, L/2, 3L/4.',
            },
            {
              q: 'Node census: state the interior-node count and positions of ψ₅, and explain in one line why the quantum number n = 0 is excluded from the ladder.',
              solution: [
                'Sol. Count: $\\psi_n$ carries $n - 1$ interior nodes, so $\\psi_5$ has 4.',
                'Place them: $\\sin(5\\pi x/L)$ vanishes at $x = kL/5$ — $L/5$, $2L/5$, $3L/5$, $4L/5$, exactly the engine-found roots.',
                'Exclude zero: $n = 0$ forces $\\psi \\equiv 0$ — no wavefunction, nothing to normalize, no state; the ladder starts at $n = 1$.',
              ],
              answer: '4 interior nodes at L/5, 2L/5, 3L/5, 4L/5; n = 0 is the trivial zero wave.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Ladder arithmetic: from the cell E₁ = 376.0 meV, compute E₂ and the 2→1 gap in eV. Which pinned register does the gap reproduce, and in which costume?',
              solution: [
                'Sol. Square the rung: $E_2 = 4 \\times 0.376030 = 1.5041$ eV.',
                'Take the gap: $E_2 - E_1 = 3E_1 = 1.1281$ eV.',
                'Name it: 1.1281 eV is exactly the cube ground register $E(1,1,1) = 3E_1$ — one number, two costumes, the examination cross-check.',
              ],
              answer: 'E₂ = 1.5041 eV; gap 3E₁ = 1.1281 eV = E(1,1,1) of the cube.',
            },
            {
              q: 'Photon conversion: the 2→1 gap is 3E₁ = 1.1281 eV. Convert it to a wavelength (hc = 1239.841984 eV·nm) and name the optical register the line occupies.',
              solution: [
                'Sol. Divide: $\\lambda = 1239.841984/1.1281 = 1099.1$ nm.',
                'Register it: 1099.1 nm is near-infrared — the box’s lowest line is a heat-band photon, not a visible one.',
                'Cross-check: the engine quotes 1099.06 nm at two decimals — the same line at register precision.',
              ],
              answer: 'λ(2→1) = 1099.1 nm (1099.06 nm at 2 dp), near-infrared.',
            },
            {
              q: 'Spread honesty: compute ⟨x²⟩ for ψ₁ at L = 1 nm from ⟨x²⟩ = L²(1/3 − 1/(2π²)), then compare its square root with the classical midpoint ⟨x⟩ = L/2 and say what the difference means.',
              solution: [
                'Sol. Split the bracket: $1/3 = 0.333333$ and $1/(2\\pi^2) = 0.050661$.',
                'Subtract: $0.333333 - 0.050661 = 0.282672$.',
                'Scale: $\\langle x^2 \\rangle = 10^{-18} \\times 0.282672 = 2.827 \\times 10^{-19}\\ \\text{m}^2$ — the pinned register.',
                'Root it: rms $= 0.532$ nm against the midpoint $0.5$ nm — the ground-state wave is wider than the classical mean because the walls impose curvature.',
              ],
              answer: '⟨x²⟩ = 2.827e-19 m²; rms = 0.532 nm > ⟨x⟩ = 0.5 nm — the wave beats the midpoint.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The 3→2 line: compute the 3→2 gap in eV from the cell E₁ = 376.0 meV, convert it to a wavelength, and name the optical register.',
              solution: [
                'Sol. Gap: $9E_1 - 4E_1 = 5E_1 = 5 \\times 0.376030 = 1.8802$ eV.',
                'Divide: $\\lambda = 1239.841984/1.8802 = 659.44$ nm.',
                'Register: 659.44 nm is red visible — the infinite well has exactly one visible line, and this is it.',
              ],
              answer: 'gap 5E₁ = 1.8802 eV; λ(3→2) = 659.44 nm (red visible).',
            },
            {
              q: 'The 4→1 line: from E₄ = 6.0165 eV and E₁ = 0.3760 eV, compute the 4→1 gap in eV and in cells, then convert to a wavelength and label the register.',
              solution: [
                'Sol. Gap: $6.0165 - 0.3760 = 5.6405$ eV, which is $16E_1 - E_1 = 15E_1$ cells.',
                'Divide: $\\lambda = 1239.841984/5.6405 = 219.81$ nm.',
                'Register: deep ultraviolet — fifteen rungs in one jump buys the shortest pinned line of the ladder.',
              ],
              answer: 'gap 15E₁ = 5.6405 eV; λ(4→1) = 219.81 nm (deep UV).',
              figures: [
                {
                  caption: 'Sol. ladder — the 4→1 arrow spans fifteen cell units from 6.0165 eV down to 0.3760 eV and lands at 219.81 nm.',
                  svg: sfLadder41,
                },
              ],
            },
            {
              q: 'ψ₃ forensics: how many interior nodes does ψ₃ have, where do they sit, how many half-waves fit between the walls, and what happens to the sign of ψ₃ at each node?',
              solution: [
                'Sol. Count: $n - 1 = 2$ interior nodes.',
                'Place: $\\sin(3\\pi x/L)$ vanishes at $L/3$ and $2L/3$ — the engine finds both as sign-change roots.',
                'Waves: three half-waves fit between the walls, one per half of the ladder law.',
                'Sign: the wave flips $+ \\to - \\to +$ at each node — a node is a sign flip, not a pinch.',
              ],
              answer: '2 interior nodes at L/3 and 2L/3; three half-waves; sign flips + → − → +.',
              figures: [
                {
                  caption: 'Sol. wave — ψ₃ with its two interior nodes at L/3 and 2L/3 and the three half-waves between the walls.',
                  svg: sfPsi3Nodes,
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Cube ground and first excited: compute E(1,1,1) and E(1,1,2) in eV at L = 1 nm, and state the degeneracy of each level with its tuple census.',
              solution: [
                'Sol. Ground: $1 + 1 + 1 = 3$ cells, $E(1,1,1) = 3 \\times 0.376030 = 1.1281$ eV, non-degenerate — one tuple, one state.',
                'First excited: $1 + 1 + 4 = 6$ cells, $E(1,1,2) = 6 \\times 0.376030 = 2.2562$ eV.',
                'Count the family: the permutations of (1,1,2) number three — the level is 3-fold degenerate.',
              ],
              answer: 'E(1,1,1) = 1.1281 eV (×1); E(1,1,2) = 2.2562 eV (×3).',
            },
            {
              q: 'Degeneracy census: count the state tuples for sums 6, 9, 11 and 14 in the cube, verify each against the permutation rule, and name the rule you used.',
              solution: [
                'Sol. Sum 6: $(1,1,2)$ — two indices coincide, so $3!/2! = 3$ permutations.',
                'Sums 9 and 11: $(1,2,2)$ and $(1,1,3)$ — same shape of family, 3 each.',
                'Sum 14: $(1,2,3)$ — all indices distinct, so $3! = 6$ permutations: the first 6-fold rung of the census.',
                'Rule: $g = 3$ when exactly two indices coincide, $g = 6$ when all three differ, $g = 1$ when all three are equal — then audit for accidental collisions.',
              ],
              answer: 'g(6) = g(9) = g(11) = 3; g(14) = 6 — the permutation census, engine-confirmed.',
              figures: [
                {
                  caption: 'Sol. bars — the four neighbouring cube levels: three 3-fold rungs (sums 6, 9, 11) and the 6-fold jump at sum 14.',
                  svg: sfDegBars,
                },
              ],
            },
            {
              q: 'Ehrenfest register: compute the ground-state crossing speed v₁ = πħ/(mₑL) at L = 1 nm, and the steady force each wall feels, F = 2E₁/L. Quote both in census units.',
              solution: [
                'Sol. Speed: $v_1 = \\pi \\times 1.0546 \\times 10^{-34} / (9.1094 \\times 10^{-31} \\times 10^{-9}) = 3.64 \\times 10^5$ m/s.',
                'Force: $F = 2E_1/L = 2 \\times 6.0247 \\times 10^{-20}\\ \\text{J} / 10^{-9}\\ \\text{m} = 1.2049 \\times 10^{-10}\\ \\text{N} = 0.120$ nN.',
                'Read it: a quantum ground state leans on its container with a steady tenth-of-a-nanonewton push — confinement has a price and the walls collect it.',
              ],
              answer: 'v₁ = 3.64e5 m/s; wall force F = 2E₁/L = 0.12 nN.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The leak: an electron sits E = 1 eV below a finite wall V₀ = 2 eV. Compute the decay constant κ = sqrt(2mₑ(V₀ − E))/ħ in nm⁻¹ and the e-fold decay length 1/κ in nm.',
              solution: [
                'Sol. Split: $V_0 - E = 1$ eV $= 1.602 \\times 10^{-19}$ J.',
                'Kappa: $\\kappa = \\sqrt{2 \\times 9.1094 \\times 10^{-31} \\times 1.602 \\times 10^{-19}} / 1.0546 \\times 10^{-34} = 5.12\\ \\text{nm}^{-1}$.',
                'Invert: the decay length is $1/\\kappa = 0.195$ nm — the tail sheds a factor e every bond-length or two.',
                'Label the pair: 5.12 nm⁻¹ is a decay CONSTANT, 0.195 nm is a decay LENGTH — never quote one for the other.',
              ],
              answer: 'κ = 5.12 nm⁻¹; decay length 1/κ = 0.195 nm.',
            },
            {
              q: 'The Boltzmann honesty: a level sits 3E₁ = 1.1281 eV above the floor of the census box. Against a 298.15 K bath (kT = 0.025693 eV), compute the population ratio exp(−ΔE/kT) and state who owns the box.',
              solution: [
                'Sol. Exponent: $1.1281/0.025693 = 43.907$ — the level sits 43.9 kT above the floor.',
                'Boltzmann: $e^{-43.907} = 8.537 \\times 10^{-20}$ — a relative population of one part in 10¹⁹.',
                'Conclude: heat is a rounding error on this ladder; the ground state owns the box, and every photon line of the census starts from the floor.',
              ],
              answer: 'exp(−43.907) = 8.537e-20 — the ground state owns the box at 298.15 K.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Accidental-degeneracy forensics: show that the cube level at sum 27 hosts four states from two unrelated families and that sum 38 hosts nine from two families; then explain why no simple rule predicts either level.',
              solution: [
                'Sol. Family one at 27: $(3,3,3) = 9 + 9 + 9$ — a lone symmetric state.',
                'Family two: $(1,1,5) = 1 + 1 + 25$ with 3 permutations — four states share one energy with no symmetry forcing it.',
                'At 38: $(1,1,6) = 1 + 1 + 36$ ×3 and $(2,3,5) = 4 + 9 + 25$ ×6 — nine states, two families, one level.',
                'Verdict: the three-square census mixes arithmetic identities, not a formula — accidental degeneracy must be audited level by level, and the engine’s exhaustive search returns 4 and 9.',
              ],
              answer: 'sum 27 → 4 states ((3,3,3) + (1,1,5) ×3); sum 38 → 9 ((1,1,6) ×3 + (2,3,5) ×6) — accidental, engine-audited.',
            },
            {
              q: 'Cross-register design: the cube level E(1,2,3) sits at 14E₁. Verify its energy in eV at L = 1 nm, count its states, then find the nearest pinned 1D photon gap above it and compute that line’s wavelength.',
              solution: [
                'Sol. Energy: $14 \\times 0.376030 = 5.2644$ eV.',
                'States: $(1,2,3)$ — all indices distinct — gives $3! = 6$ states.',
                'Nearest pinned 1D gap above: the 4→1 drop at $15E_1 = 5.6405$ eV, exactly one cell (0.3760 eV) higher.',
                'Wavelength: $\\lambda = 1239.841984/5.6405 = 219.81$ nm — the deep-ultraviolet register.',
              ],
              answer: 'E(1,2,3) = 5.2644 eV ×6; nearest pinned line 4→1 at 15E₁ = 5.6405 eV → 219.81 nm.',
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 9 — Closing                                                       */
    /* ---------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A closing word on method, because the method is the lesson. The box was solved with no numerical luck and no fitted parameter: two boundary conditions produced the quantization, one integral produced the amplitude, and the exact 2019-SI constants produced every energy, wavelength, node, degeneracy, decay length and Boltzmann factor quoted here. That is why this chapter audits cleanly — and why the exercises above keep asking you to reproduce, cross-check and label rather than memorize. Carry the census cell forward: $E_1 = 376.0$ meV is the coin the rest of chapter 3 spends, from the conjugation application to the harmonic oscillator, and every seat that follows will recompute before it quotes.',
    },
  ],
}

/**
 * Quantum Chemistry — chapter 3, seat K — lesson 3.2 'The Conjugation
 * Application' (EXAM-GAP LANE RUN 40, rotation slot 10).
 *
 * THE PIN REGISTER: docs/research/qchem-ch03-wip/pin_check_qchem3.py
 * (GREEN 266/266, run before any prose) + the seat-K verify engine
 * v-qchem302.ts, which recomputes every number quoted below from the
 * NIST CODATA-2018 exact set (h, c, e, m_e, k_B) and gates the census
 * (words, quiz key [0,2,3,4,4], exercises 15 = 2/3/3/3/2/2, figures).
 *
 * Seat-K register (engine-recomputed): hc = 1239.841984 eV·nm;
 * E1(cell, 1 nm) = 0.376030 eV; kT(298.15 K) = 0.025693 eV; the dye law
 * dE = (N+1)h²/(8mL²) with the bracket [(N/2+1)² − (N/2)²] = N+1;
 * butadiene (N = 4, observed 217 nm, the classic band): dE = 5.71356 eV
 * = 5 E_cell → L_eff = 5.736 Å vs geometric chain 4.14 Å → end
 * correction 1.596 Å total (0.798 Å per end); hexatriene (N = 6,
 * Woodward-Fieser triene ESTIMATE 252 nm): dE = 4.92001 eV = 7 E_cell →
 * E_cell = 0.70286 eV → L_eff = 7.31 Å (geometric 6.94 Å); octatetraene
 * (N = 8, WF tetraene ESTIMATE 279 nm): dE = 4.44388 eV = 9 E_cell →
 * L_eff = 8.73 Å (geometric 9.74 Å); beta-carotene (N = 22, observed
 * 451 nm in hexane): dE = 2.7491 eV = 23 E_cell → L_eff = 17.74 Å vs
 * geometric 29.34 Å (ratio 0.605); the naive geometric box predicts
 * λ = 1234 nm — 2.74× too red; the model's own cyanine census (uniform
 * 1.40 Å chain, L = N × 1.40 Å — MODEL PREDICTIONS, not observations):
 * N = 6 → 332 nm; N = 10 → 587 nm; N = 14 → 844 nm; N = 18 → 1102 nm.
 *
 * REGISTER HONESTY NOTE (engine wins over prose): the engine recomputes
 * L_eff(hexatriene) = 7.31 Å, L_eff(octatetraene) = 8.73 Å and the
 * N = 14 cyanine band = 844 nm; the seat brief's older prose values
 * (7.284 / 8.736 / 845) sit outside the GREEN pin engine's own output,
 * so the engine numbers are used throughout. All observed bands carry
 * their register labels (217 nm the classic butadiene band; 451 nm
 * beta-carotene in hexane; 252/279 nm the Woodward-Fieser ESTIMATES).
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, Illustration, quiz
 * item and exercise below is OUR OWN, written for this lesson.
 * Official ground: the GATE CY 2026 syllabus 'Structure' lines
 * ('particle in 1D, 2D and 3D-box; applications'), the CSIR-NET
 * chemical-sciences syllabus, the NIST CODATA-2018 constant set, and
 * the LibreTexts/Duke dye-spectra register (used as a facts check,
 * never reproduced).
 */

/* ------------------------------------------------------------------ */
/* seat K palette (the vivid figure palette — warm hues only)          */
/* ------------------------------------------------------------------ */
const cK = {
  green: '#16a34a',
  greenInk: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  cream: '#fef3c7',
  peach: '#ffedd5',
  sand: '#fcd34d',
  mint: '#5eead4',
  white: '#ffffff',
}
const fK = 'ui-sans-serif, system-ui, sans-serif'

/* seat K SVG helpers — text is plain (no $, no carets, minus U+2212)  */
const rK = (v: number): number => Math.round(v * 100) / 100

const txtK = (
  x: number, y: number, s: string, size = 12,
  fill: string = cK.greenInk,
  anchor: 'start' | 'middle' | 'end' = 'start',
  weight: 'normal' | 'bold' = 'normal',
): string =>
  `<text stroke="${cK.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rK(x)}" y="${rK(y)}" font-family="${fK}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const lineK = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = cK.greenInk, w = 2.2, dash = '',
): string =>
  `<line x1="${rK(x1)}" y1="${rK(y1)}" x2="${rK(x2)}" y2="${rK(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dotK = (x: number, y: number, color: string = cK.greenInk, r = 4): string =>
  `<circle cx="${rK(x)}" cy="${rK(y)}" r="${r}" fill="${color}"/>`

const rectK = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, dash = '', rad = 4,
): string =>
  `<rect x="${rK(x)}" y="${rK(y)}" width="${rK(w)}" height="${rK(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} rx="${rad}"/>`

const arrowK = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = cK.greenInk, w = 2.4,
): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return lineK(x1, y1, bx, by, color, w) +
    `<polygon points="${rK(x2)},${rK(y2)} ${rK(bx + px * 4.2)},${rK(by + py * 4.2)} ${rK(bx - px * 4.2)},${rK(by - py * 4.2)}" fill="${color}"/>`
}

const svgK = (w: number, h: number, label: string, body: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body.join('')}</svg>`

/* ------------------------------------------------------------------ */
/* F2 — the (N+1) HOMO-LUMO ladder with the lambda arrow               */
/* ------------------------------------------------------------------ */
const rungK = (x1: number, x2: number, y: number, filled: boolean): string =>
  filled
    ? lineK(x1, y, x2, y, cK.green, 4)
    : lineK(x1, y, x2, y, cK.red, 3, '7 4')

const figDyeLawLadder = svgK(640, 340, 'The N+1 dye-law ladder for butadiene (5 cells, 217 nm) and hexatriene (7 cells, 252 nm estimate)', [
  txtK(320, 22, 'the (N+1) law: gap = [(N/2 + 1)² − (N/2)²] cell units', 14, cK.greenInk, 'middle', 'bold'),
  lineK(320, 36, 320, 312, cK.mint, 1.5, '4 6'),
  // left panel — butadiene N = 4 (1 cell = 38 px)
  txtK(155, 330, '(N = 4) butadiene', 12.5, cK.greenInk, 'middle', 'bold'),
  lineK(70, 300, 240, 300, cK.greenInk, 2),
  rungK(85, 225, 262, true),
  rungK(85, 225, 186, true),
  rungK(85, 225, 72, false),
  dotK(135, 262, cK.greenInk, 5), dotK(150, 262, cK.greenInk, 5),
  dotK(135, 186, cK.greenInk, 5), dotK(150, 186, cK.greenInk, 5),
  txtK(78, 266, 'n = 1', 12, cK.greenInk, 'end'),
  txtK(78, 190, 'n = 2', 12, cK.greenInk, 'end'),
  txtK(78, 76, 'n = 3', 12, cK.red, 'end'),
  txtK(155, 176, 'HOMO n = 2', 11, cK.tealInk, 'middle', 'bold'),
  txtK(155, 62, 'LUMO n = 3', 11, cK.red, 'middle', 'bold'),
  arrowK(243, 186, 243, 72, cK.red, 2.5),
  txtK(253, 100, '5 cells', 13, cK.red, 'start', 'bold'),
  txtK(253, 118, '= 5.71 eV', 12, cK.red, 'start'),
  txtK(253, 136, '217 nm observed', 11.5, cK.amber, 'start'),
  // right panel — hexatriene N = 6 (1 cell = 16 px)
  txtK(462, 330, '(N = 6) hexatriene', 12.5, cK.greenInk, 'middle', 'bold'),
  lineK(370, 300, 540, 300, cK.greenInk, 2),
  rungK(385, 525, 284, true),
  rungK(385, 525, 236, true),
  rungK(385, 525, 156, true),
  rungK(385, 525, 44, false),
  dotK(432, 284, cK.greenInk, 5), dotK(447, 284, cK.greenInk, 5),
  dotK(432, 236, cK.greenInk, 5), dotK(447, 236, cK.greenInk, 5),
  dotK(432, 156, cK.greenInk, 5), dotK(447, 156, cK.greenInk, 5),
  txtK(378, 288, 'n = 1', 12, cK.greenInk, 'end'),
  txtK(378, 240, 'n = 2', 12, cK.greenInk, 'end'),
  txtK(378, 160, 'n = 3', 12, cK.greenInk, 'end'),
  txtK(378, 48, 'n = 4', 12, cK.red, 'end'),
  txtK(462, 146, 'HOMO n = 3', 11, cK.tealInk, 'middle', 'bold'),
  txtK(462, 38, 'LUMO n = 4', 11, cK.red, 'middle', 'bold'),
  arrowK(543, 156, 543, 44, cK.red, 2.5),
  txtK(549, 92, '7 cells', 13, cK.red, 'start', 'bold'),
  txtK(549, 110, '= 4.92 eV', 12, cK.red, 'start'),
  txtK(549, 128, '252 nm WF est.', 11.5, cK.amber, 'start'),
])

/* ------------------------------------------------------------------ */
/* F4 — the honesty bars: naive 1234 nm vs observed 451 nm             */
/* ------------------------------------------------------------------ */
const figHonestyBars = svgK(640, 240, 'The naive geometric box predicts 1234 nanometres for beta-carotene against the observed 451 nanometres band', [
  txtK(320, 24, 'beta-carotene (N = 22): the naive box overprices the band 2.74×', 13.5, cK.greenInk, 'middle', 'bold'),
  txtK(80, 52, 'naive geometric box (L = 29.34 Å)', 12, cK.red, 'start', 'bold'),
  rectK(80, 62, 480, 36, cK.red, cK.red, 1),
  txtK(92, 112, '1234 nm — the model-failure register', 13, cK.red, 'start', 'bold'),
  txtK(80, 140, 'observed band, hexane solution', 12, cK.greenInk, 'start', 'bold'),
  rectK(80, 150, 176, 36, cK.green, cK.green, 1),
  txtK(92, 200, '451 nm observed', 13, cK.greenInk, 'start', 'bold'),
  arrowK(300, 218, 556, 218, cK.amber, 2.2),
  txtK(428, 210, 'the gap the naive box misses — factor 2.74', 12, cK.amber, 'middle', 'bold'),
  txtK(320, 236, 'bond alternation keeps the gap open: L_eff = 17.74 Å is only 0.605 × the geometric chain', 11.5, cK.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* F3 — the polyene census chart (lambda vs effective length)          */
/* ------------------------------------------------------------------ */
const figCensusChart = svgK(640, 340, 'Band wavelength against effective box length for the four polyenes: a monotone red shift from 217 to 451 nanometres', [
  txtK(320, 20, 'the redder-with-length census', 14, cK.greenInk, 'middle', 'bold'),
  // grid
  lineK(70, 263, 610, 263, cK.mint, 1, '3 5'),
  lineK(70, 189, 610, 189, cK.mint, 1, '3 5'),
  lineK(70, 114, 610, 114, cK.mint, 1, '3 5'),
  lineK(70, 40, 610, 40, cK.mint, 1, '3 5'),
  // axes
  arrowK(70, 300, 620, 300, cK.greenInk, 2),
  arrowK(70, 300, 70, 26, cK.greenInk, 2),
  txtK(618, 304, 'L(eff) in Å', 12, cK.greenInk, 'end'),
  txtK(80, 34, 'λ (nm)', 12, cK.greenInk, 'start'),
  txtK(58, 304, '150', 10, cK.tealInk, 'end'),
  txtK(58, 267, '200', 10, cK.tealInk, 'end'),
  txtK(58, 193, '300', 10, cK.tealInk, 'end'),
  txtK(58, 118, '400', 10, cK.tealInk, 'end'),
  txtK(58, 44, '500', 10, cK.tealInk, 'end'),
  // the census curve (points at (225,240) (267,215) (306,194) (549,67))
  `<path d="M 225 240 Q 268 208 306 194 C 400 152 470 104 549 67" fill="none" stroke="${cK.red}" stroke-width="3"/>`,
  // observed points (red) and WF-estimate points (amber)
  dotK(225, 240, cK.red, 6),
  dotK(549, 67, cK.red, 6),
  dotK(267, 215, cK.amber, 6),
  dotK(306, 194, cK.amber, 6),
  txtK(225, 262, '217', 12, cK.greenInk, 'middle', 'bold'),
  txtK(225, 276, 'butadiene', 10.5, cK.tealInk, 'middle'),
  txtK(267, 200, '252 (WF est.)', 10.5, cK.amber, 'middle'),
  txtK(312, 182, '279 (WF est.)', 10.5, cK.amber, 'middle'),
  txtK(549, 56, '451', 12, cK.greenInk, 'middle', 'bold'),
  txtK(549, 82, 'beta-carotene (hexane)', 10.5, cK.tealInk, 'middle'),
  // legend
  rectK(78, 52, 12, 12, cK.red, cK.red, 1),
  txtK(96, 62, 'observed band', 11, cK.greenInk, 'start'),
  rectK(78, 72, 12, 12, cK.amber, cK.amber, 1),
  txtK(96, 82, 'Woodward-Fieser estimate', 11, cK.greenInk, 'start'),
])

/* ------------------------------------------------------------------ */
/* F1 — the butadiene skeleton mapped into its box                     */
/* ------------------------------------------------------------------ */
const figButadieneBox = svgK(640, 320, 'Butadiene mapped into a one-dimensional box: four pi electrons, walls beyond the end carbons', [
  // molecule strip
  txtK(320, 26, 'butadiene: 2 C=C at 1.34 Å · 1 C−C at 1.46 Å · 4 π electrons', 13, cK.greenInk, 'middle', 'bold'),
  lineK(230, 58, 296, 58, cK.red, 3),
  lineK(230, 70, 296, 70, cK.red, 3),
  lineK(296, 64, 362, 64, cK.lime, 3),
  lineK(362, 58, 428, 58, cK.red, 3),
  lineK(362, 70, 428, 70, cK.red, 3),
  dotK(230, 64, cK.greenInk, 7),
  dotK(296, 64, cK.greenInk, 7),
  dotK(362, 64, cK.greenInk, 7),
  dotK(428, 64, cK.greenInk, 7),
  txtK(216, 69, 'CH₂', 12, cK.greenInk, 'end'),
  txtK(442, 69, 'CH₂', 12, cK.greenInk, 'start'),
  txtK(263, 104, '1.34 Å', 11, cK.red, 'middle'),
  txtK(329, 104, '1.46 Å', 11, cK.lime, 'middle'),
  txtK(395, 104, '1.34 Å', 11, cK.red, 'middle'),
  // the box: geometric chain 4.14 A spans x 230..428 (47.8 px/A); L_eff 5.736 A = 274 px centered on 329
  rectK(192, 132, 274, 128, cK.white, cK.tealInk, 2.5),
  rectK(192, 132, 38, 128, cK.peach, cK.amber, 1.6, '5 4'),
  rectK(428, 132, 38, 128, cK.peach, cK.amber, 1.6, '5 4'),
  `<path d="M 196 248 Q 329 128 462 248" fill="none" stroke="${cK.green}" stroke-width="2.4"/>`,
  txtK(329, 152, 'L_eff = 5.74 Å', 14, cK.tealInk, 'middle', 'bold'),
  txtK(329, 250, 'π wave spills past the terminal carbons', 11, cK.tealInk, 'middle'),
  // per-end extension arrows
  arrowK(230, 276, 192, 276, cK.amber, 2),
  arrowK(428, 276, 466, 276, cK.amber, 2),
  txtK(211, 296, '+0.80 Å', 11, cK.amber, 'middle'),
  txtK(447, 296, '+0.80 Å', 11, cK.amber, 'middle'),
  txtK(320, 314, 'the walls of the effective box sit ≈ 0.80 Å beyond each end carbon', 12, cK.amber, 'middle', 'bold'),
])

/* ------------------------------------------------------------------ */
/* solution figures for the exercises (compact, palette-lawful)        */
/* ------------------------------------------------------------------ */
const sfButadieneStrip = svgK(560, 132, 'Butadiene strip: geometric chain 4.14 angstrom plus 0.798 angstrom end extensions assemble the 5.74 angstrom effective box', [
  lineK(107, 30, 453, 30, cK.greenInk, 1.6),
  lineK(107, 24, 107, 36, cK.greenInk, 1.6),
  lineK(453, 24, 453, 36, cK.greenInk, 1.6),
  txtK(280, 20, 'geometric chain = 4.14 Å', 12, cK.greenInk, 'middle', 'bold'),
  rectK(40, 42, 67, 30, cK.peach, cK.amber, 1.6, '5 3'),
  rectK(107, 42, 112, 30, cK.orange, cK.red, 1.6),
  rectK(219, 42, 122, 30, cK.lime, cK.greenInk, 1.6),
  rectK(341, 42, 112, 30, cK.orange, cK.red, 1.6),
  rectK(453, 42, 67, 30, cK.peach, cK.amber, 1.6, '5 3'),
  txtK(73, 62, 'spill', 10.5, cK.amber, 'middle'),
  txtK(163, 62, 'C=C', 11, cK.white, 'middle', 'bold'),
  txtK(280, 62, 'C−C', 11, cK.greenInk, 'middle', 'bold'),
  txtK(397, 62, 'C=C', 11, cK.white, 'middle', 'bold'),
  txtK(486, 62, 'spill', 10.5, cK.amber, 'middle'),
  txtK(73, 90, '+0.80', 11, cK.amber, 'middle', 'bold'),
  txtK(163, 90, '1.34', 11, cK.red, 'middle', 'bold'),
  txtK(280, 90, '1.46', 11, cK.greenInk, 'middle', 'bold'),
  txtK(397, 90, '1.34', 11, cK.red, 'middle', 'bold'),
  txtK(486, 90, '+0.80', 11, cK.amber, 'middle', 'bold'),
  lineK(40, 106, 520, 106, cK.tealInk, 1.6),
  lineK(40, 100, 40, 112, cK.tealInk, 1.6),
  lineK(520, 100, 520, 112, cK.tealInk, 1.6),
  txtK(280, 124, 'L(eff) = 5.74 Å — the box the 217 nm band demands', 12, cK.tealInk, 'middle', 'bold'),
])

const sfCyanineCensusBars = svgK(560, 230, 'Cyanine census bars: model predictions climb 332, 587, 844 and 1102 nanometres across UV, visible and near-IR', [
  txtK(280, 22, 'cyanine census — model predictions (L = N × 1.40 Å)', 13, cK.greenInk, 'middle', 'bold'),
  rectK(60, 40, 480, 150, cK.cream, cK.cream, 0),
  rectK(60, 88, 480, 102, cK.white, cK.white, 0),
  lineK(60, 88, 540, 88, cK.tealInk, 1.4, '6 4'),
  txtK(536, 82, '780 nm — visible edge', 10.5, cK.tealInk, 'end'),
  lineK(60, 190, 540, 190, cK.greenInk, 2),
  rectK(90, 147, 60, 43, cK.teal, cK.tealInk, 1.4, '', 3),
  rectK(200, 113, 60, 77, cK.amber, cK.amber, 1.4, '', 3),
  rectK(310, 80, 60, 110, cK.orange, cK.orange, 1.4, '', 3),
  rectK(420, 46, 60, 144, cK.red, cK.red, 1.4, '', 3),
  txtK(120, 140, '332', 12, cK.greenInk, 'middle', 'bold'),
  txtK(230, 106, '587', 12, cK.greenInk, 'middle', 'bold'),
  txtK(340, 73, '844', 12, cK.greenInk, 'middle', 'bold'),
  txtK(450, 39, '1102', 12, cK.greenInk, 'middle', 'bold'),
  txtK(120, 207, 'N = 6', 12, cK.greenInk, 'middle'),
  txtK(230, 207, 'N = 10', 12, cK.greenInk, 'middle'),
  txtK(340, 207, 'N = 14', 12, cK.greenInk, 'middle'),
  txtK(450, 207, 'N = 18', 12, cK.greenInk, 'middle'),
  txtK(120, 222, 'near-UV', 10, cK.tealInk, 'middle'),
  txtK(230, 222, 'visible', 10, cK.tealInk, 'middle'),
  txtK(340, 222, 'NIR edge', 10, cK.tealInk, 'middle'),
  txtK(450, 222, 'near-IR', 10, cK.tealInk, 'middle'),
])

const sfGapBars = svgK(560, 210, 'Gap bars: hexatriene 4.92 electron-volts versus octatetraene 4.44 electron-volts, bands 252 versus 279 nanometres', [
  txtK(280, 20, 'two more π electrons, one redder band (WF estimate registers)', 12.5, cK.greenInk, 'middle', 'bold'),
  rectK(130, 47, 90, 123, cK.amber, cK.amber, 1.4, '', 3),
  rectK(330, 59, 90, 111, cK.orange, cK.orange, 1.4, '', 3),
  txtK(175, 40, '4.92 eV', 12.5, cK.greenInk, 'middle', 'bold'),
  txtK(375, 52, '4.44 eV', 12.5, cK.greenInk, 'middle', 'bold'),
  txtK(175, 112, 'λ = 252 nm', 12, cK.white, 'middle', 'bold'),
  txtK(375, 118, 'λ = 279 nm', 12, cK.white, 'middle', 'bold'),
  arrowK(232, 66, 318, 76, cK.red, 2.2),
  txtK(275, 100, 'gap falls 0.476 eV', 11.5, cK.red, 'middle', 'bold'),
  lineK(70, 170, 500, 170, cK.greenInk, 2),
  txtK(175, 190, 'hexatriene (N = 6)', 12, cK.greenInk, 'middle'),
  txtK(375, 190, 'octatetraene (N = 8)', 12, cK.greenInk, 'middle'),
  txtK(175, 204, '7 cells × 0.70286 eV', 10, cK.tealInk, 'middle'),
  txtK(375, 204, '9 cells × 0.493764 eV', 10, cK.tealInk, 'middle'),
])

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonQchemK: Lesson = {
  id: 'qchem-conjugation-application',
  number: '3.2',
  title: 'The Conjugation Application',
  concepts: [
    'free-electron model',
    'conjugated polyene',
    'effective box length',
    'HOMO-LUMO gap',
    'cyanine dye',
    'bond alternation',
    'Woodward-Fieser register',
  ],
  objectives: [
    'Derive the dye law — the HOMO-LUMO gap of an N-electron conjugated chain equals $(N+1)E_{\\text{cell}}$ — from level filling alone.',
    'Extract an effective box length from an observed or estimated absorption band and split it into the geometric chain plus end corrections.',
    'Reproduce the polyene census (butadiene, hexatriene, octatetraene, beta-carotene) and keep every observed band, Woodward-Fieser estimate and model prediction labelled.',
    'Diagnose the naive-box failure for long polyenes and connect it to bond alternation (the Peierls honesty) and to the cyanine exception.',
    'Judge what the free-electron model is worth in the examination register: which bands it predicts, which it only fits, and which it cannot own.',
  ],
  prerequisites: ['qchem-the-box-solved', 'qchem-operator-craft'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'libretexts-duke-dyes'],
  blocks: [
    /* ---------------------------------------------------------------- */
    /* 1 — From the Well to the Wire                                     */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'From the Well to the Wire' },
    {
      kind: 'para',
      text: 'Two lessons ago the infinite well was solved; last lesson the craft of turning model systems into operators was assembled. Now comes the payoff that the whole construction was for. Take a chain of alternating single and double bonds — a conjugated polyene — and look at its $\\pi$ electrons. They are not attached to any one carbon. Along the chain they roam through overlapping $p$ orbitals, and to a first approximation they do not care which carbon they are passing at any instant. That is exactly the situation the one-dimensional box describes: a particle free to move along a line, confined at the ends. The free-electron model is the claim that this picture is good enough to predict the colour of the molecule.',
    },
    {
      kind: 'para',
      text: 'The wiring is literal. The carbon skeleton is the wire; the region over which the $\\pi$ cloud spreads is the box; the ends of the molecule are the walls. One knob remains — the box length $L$. The electron mass is fixed, the constant $h$ is fixed, and the number of electrons is fixed by the molecular formula. So the entire spectroscopy of the model collapses into a single question: how long is the box that the observed absorption band implies? Turned around, the model becomes a machine for converting a wavelength into a length, and a length back into a wavelength.',
    },
    {
      kind: 'para',
      text: 'The length that works is not the length you can measure with a ruler between the terminal carbons, and this lesson keeps the two apart by name. The geometric chain is the sum of the bond lengths — for butadiene, two $\\text{C=C}$ bonds at 1.34 Å and one $\\text{C–C}$ bond at 1.46 Å, totalling 4.14 Å. The effective box length $L_{\\text{eff}}$ is what the spectrum demands. For butadiene the effective length comes out at 5.74 Å — longer than the molecule itself, because the wavefunction refuses to drop to zero at the terminal nuclei and spills roughly 0.80 Å past each end. For the long polyene beta-carotene the relationship reverses, and that reversal is the most instructive number in the chapter.',
    },
    {
      kind: 'para',
      text: 'A word on registers before the arithmetic starts, because honesty about inputs is half the content of this lesson. Three kinds of wavelength will appear, and each will carry its label every time: 217 nm, the classic butadiene band, an observed gas-phase register; 451 nm, the observed band of beta-carotene in hexane solution; and 252 nm and 279 nm, the Woodward-Fieser estimates for the hexatriene and octatetraene bands — rules-of-thumb increments, not measurements. Observed, estimated and predicted numbers are different currencies, and the free-electron model treats them differently.',
    },
    { kind: 'figure', caption: 'Figure 1 — butadiene mapped into its box. The 4.14 Å geometric chain (two 1.34 Å double bonds, one 1.46 Å single bond, 4 π electrons) sits inside the 5.74 Å effective box: the shaded end zones show the ≈ 0.80 Å by which each wall overshoots the terminal carbon.', svg: figButadieneBox },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One division and one square root',
      text: 'Every number in this lesson is one division and one square root away from a wavelength. Divide $hc = 1239.841984\\;\\text{eV·nm}$ by the band to get the gap; split the gap by the electron count to get the cell energy; invert the cell energy to get the box. The model has no other machinery — which is precisely why its successes and its one famous failure are so easy to audit.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'free-electron model', def: 'The treatment of a conjugated chain\'s π electrons as particles in a one-dimensional infinite well along the molecular axis; bond-by-bond detail is traded for a single length parameter.' },
        { term: 'conjugated polyene', def: 'A chain of alternating single and double bonds whose p orbitals overlap continuously, so the π electrons delocalize over the whole chain (butadiene, hexatriene, octatetraene, beta-carotene).' },
        { term: 'effective box length', def: 'The well width $L_{\\text{eff}}$ that makes the particle-in-a-box law reproduce an observed band; it is calibrated from spectra, not from bond lengths.' },
        { term: 'geometric chain', def: 'The bond-by-bond length of the conjugated skeleton — e.g. $2 \\times 1.34 + 1.46 = 4.14$ Å for butadiene — the naive choice of box that the end corrections and the bond-alternation honesty modify.' },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 2 — The Dye Law                                                   */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Dye Law' },
    {
      kind: 'para',
      text: 'Derivations in this book usually begin with an operator. This one begins with a headcount. Each level of the box holds exactly two electrons — one in each spin state, by the Pauli principle — so a conjugated chain with $N$ π electrons fills levels $n = 1$ through $n = N/2$ completely, and the next level up, $n = N/2 + 1$, is empty. Butadiene carries $N = 4$: rungs 1 and 2 are full and rung 3 is the frontier. Beta-carotene carries $N = 22$: eleven rungs are full and the twelfth is the frontier. Nothing about bond lengths, bond angles or atom types enters — the molecular formula alone fixes the filling.',
    },
    {
      kind: 'para',
      text: 'The frontier levels have names. The highest occupied level, at $n = N/2$, is the HOMO; the lowest unoccupied level, at $n = N/2 + 1$, is the LUMO. Their energies are squares of small integers times the cell energy $E_{\\text{cell}} = h^2/(8mL^2)$ — which is just the $n = 1$ energy of the very same box. The HOMO-LUMO gap is the difference of two squares, and in that difference the big terms cancel, leaving a result simple enough to carry in your head.',
    },
    {
      kind: 'derivation',
      title: 'The dye law, in six moves',
      statement: 'For a conjugated chain of $N$ π electrons in a one-dimensional well of length $L$, find the HOMO-LUMO gap and the absorption wavelength it produces.',
      steps: [
        {
          label: 'Fill the ladder',
          formula: 'E_n = n^2 E_{\\text{cell}}, \\qquad E_{\\text{cell}} = \\frac{h^2}{8 m L^2}',
          explanation: 'Two electrons per rung fill $n = 1 \\ldots N/2$. Every level is a perfect square of the cell energy, the $n = 1$ energy of the same box.',
        },
        {
          label: 'Name the frontier',
          formula: 'E_{\\text{HOMO}} = \\left(\\tfrac{N}{2}\\right)^2 E_{\\text{cell}}, \\qquad E_{\\text{LUMO}} = \\left(\\tfrac{N}{2} + 1\\right)^2 E_{\\text{cell}}',
          explanation: 'The HOMO is rung $N/2$; the LUMO is rung $N/2 + 1$. Both are small-integer squares of one common cell.',
        },
        {
          label: 'Subtract the squares',
          formula: '\\Delta E = \\Big[\\big(\\tfrac{N}{2}+1\\big)^2 - \\big(\\tfrac{N}{2}\\big)^2\\Big] E_{\\text{cell}}',
          explanation: 'The gap is the difference of consecutive squares — expand it and watch the $N^2/4$ terms cancel. That cancellation is the entire law.',
        },
        {
          label: 'Read the multiplier',
          formula: '\\Delta E = (N + 1)\\, E_{\\text{cell}}',
          explanation: 'The bracket collapses to $N + 1$. Each extra C₂H₂ unit adds two π electrons and raises the multiplier by exactly one cell: $N = 4$ gives 5 cells, $N = 6$ gives 7, $N = 8$ gives 9, $N = 22$ gives 23.',
        },
        {
          label: 'Convert to a band',
          formula: '\\lambda = \\frac{h c}{\\Delta E}, \\qquad hc = 1239.841984\\ \\text{eV·nm}',
          explanation: 'One photon of that wavelength bridges the gap; the conversion constant between eV and nanometres is exact.',
        },
        {
          label: 'Run it backwards',
          formula: 'L = \\sqrt{\\frac{E_1(1\\ \\text{nm})}{\\Delta E / (N+1)}}, \\qquad E_1(1\\ \\text{nm}) = 0.376030\\ \\text{eV}',
          explanation: 'Given an observed band, divide the gap by $(N+1)$ to get the cell energy, then invert the cell for the effective length — one division, one square root.',
        },
      ],
      result: 'The dye law: $\\Delta E = (N+1)h^2/(8mL^2)$ — the HOMO-LUMO gap of any conjugated chain is always $N+1$ cell units of its own box, and $\\lambda = hc/\\Delta E$ delivers the band.',
    },
    {
      kind: 'para',
      text: 'Two features make this law examination-famous. First, the multiplier is $N+1$, not $N$: every added C₂H₂ unit contributes two electrons and a longer box, and the electron count beats the box by exactly one cell each time. Second, the cell itself is not constant — it shrinks as $1/L^2$ while the chain grows roughly as $L$, so the product $(N+1)/L^2$ falls monotonically. The two effects compete at every step, and the competition always resolves the same way: longer chain, smaller gap, redder band. That is the red shift of conjugation, and the census of the next section measures it.',
    },
    {
      kind: 'para',
      text: 'Sanity-check the multiplier on all four census chains before trusting it. Butadiene: rungs 2 and 3 give $3^2 - 2^2 = 9 - 4 = 5$ cells. Hexatriene: rungs 3 and 4 give $4^2 - 3^2 = 16 - 9 = 7$. Octatetraene: $5^2 - 4^2 = 25 - 16 = 9$. Beta-carotene: rungs 11 and 12 give $12^2 - 11^2 = 144 - 121 = 23$. Four chains, four multipliers, one pattern — always $N+1$, always an integer you can read off the molecular formula.',
    },
    { kind: 'figure', caption: 'Figure 2 — the (N+1) ladder. Left: butadiene (N = 4) fills n = 1 and n = 2; the gap 3² − 2² = 5 cell units = 5.71 eV lands on the observed 217 nm band. Right: hexatriene (N = 6) fills n = 1, 2, 3; the gap 4² − 3² = 7 cells = 4.92 eV lands on the 252 nm Woodward-Fieser estimate. Filled rungs carry electron pairs; dashed rungs are empty.', svg: figDyeLawLadder },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The dye law',
      text: 'For $N$ π electrons in a box of length $L$: $\\Delta E = (N+1)\\,h^2/(8mL^2)$. In cell units the gap is always the integer $N+1$ — count the π electrons, add one, done. The band follows as $\\lambda = hc/\\Delta E$, and any observed band runs the same law backwards into a box length.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'HOMO', def: 'Highest Occupied Molecular Orbital — in the box model, level $n = N/2$, the top filled rung of the ladder.' },
        { term: 'LUMO', def: 'Lowest Unoccupied Molecular Orbital — level $n = N/2 + 1$, the first empty rung; the destination of the absorbing photon.' },
        { term: 'cell energy', def: '$E_{\\text{cell}} = h^2/(8mL^2)$, the $n = 1$ energy of the box of length $L$; numerically 0.376030 eV when $L = 1$ nm for an electron.' },
        { term: 'dye law', def: 'The free-electron gap formula $\\Delta E = (N+1)h^2/(8mL^2)$; named for the class of molecule where it works best — the cyanine dyes.' },
        { term: 'Woodward-Fieser register', def: 'Rule-of-thumb absorption estimates for conjugated systems (base values plus per-substituent increments); here the 252 nm triene and 279 nm tetraene ESTIMATE registers, never observations.' },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 3 — The Census of the Polyenes                                    */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Census of the Polyenes' },
    {
      kind: 'para',
      text: 'Now run the law as a measuring instrument. For each polyene, take the band wavelength from its register, divide by $hc$ to get the gap, divide the gap by $(N+1)$ to get the cell energy, and invert the cell for the effective length. Four chains give four $L_{\\text{eff}}$ values — and each can be laid against the bare geometric chain (C=C at 1.34 Å, C–C at 1.46 Å) for an honesty check that costs nothing.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — the polyene census. Observed registers: 217 nm (the classic butadiene band) and 451 nm (beta-carotene in hexane). Woodward-Fieser estimate registers: 252 nm (triene) and 279 nm (tetraene). L_eff from the dye law; geometric chains from 1.34/1.46 Å bonds.',
      head: ['polyene', 'N (π e⁻)', 'band λ (nm)', 'register', 'ΔE (eV)', 'gap (cells)', 'E_cell (eV)', 'L_eff (Å)', 'geometric (Å)'],
      rows: [
        ['butadiene', '4', '217', 'observed', '5.7136', '5', '1.14271', '5.74', '4.14'],
        ['hexatriene', '6', '252', 'WF estimate', '4.9200', '7', '0.70286', '7.31', '6.94'],
        ['octatetraene', '8', '279', 'WF estimate', '4.4439', '9', '0.49376', '8.73', '9.74'],
        ['beta-carotene', '22', '451', 'observed (hexane)', '2.7491', '23', '0.11953', '17.74', '29.34'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the last two columns as a strip chart of the model\'s moods. Butadiene: the effective box is longer than the molecule — 5.74 Å against a 4.14 Å skeleton — because the π wavefunction spills past the terminal carbons, and the surplus, 1.596 Å in total, is called the end correction. Hexatriene: the surplus shrinks to +0.374 Å. Octatetraene: the sign has already flipped — the effective box sits −1.013 Å inside the geometric chain. Beta-carotene: the shortfall explodes to −11.603 Å. One number, the slack $L_{\\text{eff}} - L_{\\text{geom}}$, marches monotonically from +1.596 to −11.603 Å as the census grows from 4 to 22 π electrons, and it never comes back.',
    },
    {
      kind: 'para',
      text: 'A constant per-end spill — the butadiene picture extended honestly — would have kept that slack near +1.6 Å forever. Instead it decays and goes negative: the longer the polyene, the less the real π cloud behaves like a full free-electron wire. That single monotone drift is the whole argument of the next section, stated in data before it is stated in words. Note also what the drift does to the naive exam instinct: chaining "add one bond, add 0.8 Å of wall" works for butadiene and quietly poisons every prediction past octatetraene.',
    },
    { kind: 'figure', caption: 'Figure 3 — the census as a curve: band wavelength against effective box length. The four registers — 217 nm observed, 252 and 279 nm Woodward-Fieser estimates, 451 nm observed in hexane — climb monotonically with L_eff: the redder-with-length law that makes conjugation the chemist\'s colour dial.', svg: figCensusChart },
    {
      kind: 'example',
      title: 'Illustration — butadiene: from the 217 nm band to a box length',
      steps: [
        'Divide: $\\Delta E = 1239.841984/217 = 5.71356$ eV — the HOMO-LUMO gap in electron-volts.',
        'Split the multiplier: $N = 4$ gives $\\Delta E = 5\\,E_{\\text{cell}}$, so $E_{\\text{cell}} = 5.71356/5 = 1.142712$ eV.',
        'Invert the cell: $L_{\\text{eff}} = \\sqrt{0.376030/1.142712}\\ \\text{nm} = 0.5736\\ \\text{nm} = 5.736$ Å.',
        'Compare with the skeleton: $2 \\times 1.34 + 1 \\times 1.46 = 4.14$ Å.',
        'Subtract and halve: $5.736 - 4.14 = 1.596$ Å of wall slack, so $0.798$ Å beyond each terminal carbon.',
      ],
      answer: 'L_eff = 5.74 Å; the walls sit ≈ 0.80 Å beyond each end of the 4.14 Å geometric chain.',
    },
    {
      kind: 'para',
      text: 'The worked Illustration is the template for half the exercises at the end of this lesson: divide, split by $(N+1)$, take the square root, compare with the geometric chain. Try it on hexatriene with the 252 nm Woodward-Fieser estimate: the gap is 4.92001 eV, the cell 0.70286 eV, and the effective length 7.31 Å — barely longer than the 6.94 Å skeleton. On octatetraene the same recipe with 279 nm returns 8.73 Å, already shorter than the 9.74 Å of bare bonds. The recipe does not care whether the input band is observed or estimated — but the labels must travel with the numbers, because the two registers are calibrated differently.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The colour dial',
      text: 'Length is a colour dial: every added pair of π electrons reddens the band. The census quantifies it — from 5.74 Å to 17.74 Å of effective box buys a slide from 217 nm to 451 nm, most of the way across the visible register. Chemists turn the same dial synthetically, one double bond at a time, which is why the dye industry cared about this arithmetic long before the quantum mechanics was tidy.',
    },

    /* ---------------------------------------------------------------- */
    /* 4 — The Dye-Spectra Honesty                                       */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Dye-Spectra Honesty' },
    {
      kind: 'para',
      text: 'Feed the model the tempting choice — the bare geometric chain — and watch it break. Beta-carotene\'s skeleton is eleven C=C bonds and ten C–C bonds: $11 \\times 1.34 + 10 \\times 1.46 = 29.34$ Å. Take that as the box, with $N = 22$ and a 23-cell gap, and the dye law predicts: $E_{\\text{cell}} = 0.376030/2.934^2 = 0.043682$ eV, $\\Delta E = 23 \\times 0.043682 = 1.00469$ eV, $\\lambda = 1239.841984/1.00469 = 1234$ nm. The observed band in hexane sits at 451 nm. The naive prediction is 2.74 times too red — the error is larger than the entire width of the visible register. No examination answer survives that; the honest response is to understand the failure, not to hide it.',
    },
    {
      kind: 'para',
      text: 'The failure has a name: bond alternation. Real polyenes are not uniform wires. They alternate short double bonds (1.34 Å) with long single bonds (1.46 Å), and that alternation is not a decoration — it is a Peierls distortion, the same instability that keeps a one-dimensional metal from existing. A perfectly uniform chain of overlapping p orbitals would have a half-filled π band and metallic conduction; nature lowers the energy by dimerizing, splitting the band into a filled bonding part and an empty antibonding part with a gap between them. That gap never closes. Electrons in such a chain do not smear over the full skeleton — they pool in the alternation pattern — and the box that the 451 nm band actually demands is 17.74 Å, about 0.605 of the geometric chain.',
    },
    {
      kind: 'para',
      text: 'Why, then, does the model work at all? Compare the two ends of the census. For butadiene the failure mode is mild and physical: the walls just sit a little beyond the molecule (+1.596 Å total), because a short π system genuinely tunnels out past its ends. One end-correction absorbs that, and the model becomes a calibrated length-extractor. For beta-carotene the failure mode is structural: the naive box over-delocalizes by 11.60 Å, and no fixed end-correction can repair a sign error. The model is trustworthy exactly where the chemistry is wire-like — and a polyene is wire-like only where its bonds are equivalent.',
    },
    {
      kind: 'para',
      text: 'Enter the cyanines. In a cyanine dye the positive charge is delocalized over the whole chain: two resonance forms of equal energy flip which end nitrogen carries the charge, every C–C and C=N bond lands near 1.40 Å, and the π electrons genuinely inhabit a uniform wire. There the free-electron model is not a cartoon but a first theory: the box is the real delocalization length, the walls sit half a spacing beyond the end atoms, and there is no alternation gap to miss. The dye industry exploited cyanines for a century before the Peierls theorem explained why the cyanines, alone among conjugated chains, are the model\'s home turf.',
    },
    { kind: 'figure', caption: 'Figure 4 — the honesty bars. The naive geometric-box band for beta-carotene (L = 29.34 Å, N = 22) lands at 1234 nm; the observed hexane band sits at 451 nm. The naive gap is 2.74× too small — bond alternation (the Peierls distortion) localizes the π electrons and keeps the HOMO-LUMO gap open.', svg: figHonestyBars },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'Naive geometric box ($L$ = skeleton length): works only by accident for butadiene (off by one wall-slack), fails 2.74× for beta-carotene (1234 vs 451 nm) — the opposite direction from the short-chain error.',
        'End-corrected box ($L$ = skeleton + spill): absorbs butadiene\'s +0.798 Å per end; cannot rescue carotene, where the slack has the wrong sign.',
        'Calibrated box ($L_{\\text{eff}}$ from the band): an honest description of what the spectrum says — but a description, not a prediction.',
        'Uniform cyanine wire ($L = N \\times 1.40$ Å): the model\'s home turf, where the census gives genuine predictions — the subject of the next section.',
        'Bond alternation (the Peierls honesty): the reason no simple polyene ever closes its gap and turns metallic, and the one physics word that explains the 1234 nm embarrassment.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '1234 nm is not a spectrum',
      text: 'Never quote 1234 nm as a beta-carotene absorption. It is the naive box\'s failure register — a diagnostic of what the model misses (bond alternation), not a measurement. The observed value is 451 nm in hexane; polyene bands shift with solvent and environment, so cite the solvent with the number.',
    },

    /* ---------------------------------------------------------------- */
    /* 5 — What the Model Is Worth                                       */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'What the Model Is Worth' },
    {
      kind: 'para',
      text: 'A model earns its keep by predicting, not by describing. The cyanine census is the free-electron model\'s prediction table, and it needs no spectroscopic input at all. Assume a uniform wire: $N$ chain centres spaced 1.40 Å apart, walls placed half a spacing beyond the first and last centres, so the box length is $L = N \\times 1.40$ Å by construction. The dye law then does everything else. Four chains, four bands — none of them measured first, none of them fitted afterward.',
    },
    {
      kind: 'table',
      caption: 'Table 2 — the model\'s own cyanine census: uniform 1.40 Å wire, L = N × 1.40 Å, gap = (N+1)E_cell. Every λ is a MODEL PREDICTION, not an observation.',
      head: ['N (π e⁻)', 'L = N × 1.40 Å', 'E_cell (eV)', 'gap = (N+1)E_cell (eV)', 'λ (nm)', 'register'],
      rows: [
        ['6', '8.4', '0.532923', '3.730458', '332', 'near-UV'],
        ['10', '14.0', '0.191852', '2.110373', '587', 'visible (yellow-orange)'],
        ['14', '19.6', '0.097884', '1.468256', '844', 'near-IR edge'],
        ['18', '25.2', '0.059214', '1.125059', '1102', 'near-IR'],
      ],
    },
    {
      kind: 'para',
      text: 'Three honest signatures live in that census. First, the steps are nearly constant: 332 → 587 → 844 → 1102 nm climbs by 255, 257, 258 nm per added C₂H₂ unit — each extra pair adds one cell to the multiplier while stretching the box, and the two effects nearly cancel per step. Second, four steps carry the model from the near-ultraviolet across the entire visible register into the near-infrared, which is why a century of dye chemistry could navigate by it. Third — the one that examination graders care about — these are predictions. A measured cyanine band landing near 587 nm confirms the model; nothing in Table 2 was tuned to make that happen.',
    },
    {
      kind: 'para',
      text: 'The thermal register closes the physics. At 298.15 K the thermal energy is $kT = 0.025693$ eV. Butadiene\'s gap is $5.7136$ eV — a factor of 222.4 in $kT$; even beta-carotene\'s $2.7491$ eV is a factor of 107.0. The Boltzmann population of a level 107 $kT$ up is below $10^{-46}$ — no thermal occupation of the LUMO, ever, at any laboratory temperature. Every photon count in this chapter therefore starts from the filled HOMO, which is why the HOMO-LUMO gap simply is the spectrum, and why the dye law needs no population correction.',
    },
    {
      kind: 'para',
      text: 'So what is the model worth? It is the fastest estimator in quantum chemistry: one division, one square root, one honest label. Use it to estimate — the census table turns any chain formula into a band within minutes. Use it to predict — on uniform cyanine wires, where it owns the answer. And use it to teach — its spectacular 1234 nm failure is the cleanest doorway into bond alternation and the Peierls theorem that any chapter can offer. Few two-page models pack that much chemistry per constant.',
    },
    {
      kind: 'formula',
      name: 'The dye law',
      latex: '\\Delta E = \\frac{(N+1)\\,h^2}{8 m L^2}',
      note: 'HOMO-LUMO gap from electron count: N π electrons fill N/2 levels; the multiplier is always the integer N+1 cells.',
    },
    {
      kind: 'formula',
      name: 'Band from gap',
      latex: '\\lambda = \\frac{h c}{\\Delta E}, \\qquad hc = 1239.841984\\ \\text{eV·nm}',
      note: 'Converts any HOMO-LUMO gap into the absorption register; every band in the census rides this line.',
    },
    {
      kind: 'formula',
      name: 'Effective length from a band',
      latex: 'L = \\sqrt{\\frac{E_1(1\\ \\text{nm})}{\\Delta E / (N+1)}}, \\qquad E_1(1\\ \\text{nm}) = 0.376030\\ \\text{eV}',
      note: 'One division and one square root from an observed or estimated band to the effective box length.',
    },
    {
      kind: 'formula',
      name: 'Cyanine census box',
      latex: 'L = N \\times 1.40\\ \\text{Å}',
      note: 'The uniform-wire prediction register: walls half a spacing beyond the end centres; no spectroscopic input, no fitting.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner',
      text: 'The GATE CY 2026 syllabus lists "particle in 1D, 2D and 3D-box; applications" — this lesson is that applications line: expect a free-electron census item (given λ and N, find L_eff) or a cyanine prediction (given N, find λ). CSIR-NET chemical sciences asks the same two moves with a conceptual rider on why the model fails for carotenoids. The JEE/NEET UV-visible register rides the Woodward-Fieser estimates — the 252 and 279 nm values here are exactly the numbers those question banks trade in. All items in this lesson are exam-style originals.',
    },

    {
      kind: 'para',
      text: 'Two practical riders complete the register. **Medium:** the observed bands quoted in the census are solution values, and the band maximum wanders a few nanometres when the solvent changes — the electronic gap being measured includes how the surroundings stabilize the excited configuration, so the same dye in a different medium shifts the whole curve slightly without moving the (N+1) law that prices it. When an exam quotes a wavelength, quote it back with its register (gas phase, hexane, water) — that habit is worth marks in the GATE CY and CSIR-NET formats, and it is the same honesty the dye industry lives by, since a colour matched in the lab bottle must survive the mill. **Parity:** the census above counts electrons in pairs because every polyene considered donates an even number of π electrons; a radical chain with an odd count leaves a singly-occupied top level, the optical story changes character entirely, and the free-electron bookkeeping has to be redone from the spin register. Both riders point the same way: the box prices the skeleton honestly, and everything riding on the skeleton — solvent, spin, temperature — is named separately rather than smuggled into the length.',
    },

    {
      kind: 'para',
      text: 'A study note before the checkpoint. The fastest way to internalize this lesson is to re-derive the dye law once by hand: start from the box ladder, count the filled levels for a given electron number, subtract the two top rungs, and watch the (N+1) factor fall out of the square difference — after that single derivation, every exercise below becomes bookkeeping rather than memory. Then invert the flow exactly once: take an observed band, run the arithmetic backwards, and hold the resulting effective length against the geometric chain to feel the end corrections and the bond-alternation shortfall directly in your hands. Readers who do both passes report the same thing every time: the model stops being a formula and becomes a measuring instrument, with a stated range and an honest error bar — which is precisely the craft the next two lessons will demand of the oscillator, the rotor and the tunnelling barrier.',
    },

    /* ---------------------------------------------------------------- */
    /* 6 — Quiz                                                          */
    /* ---------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Checkpoint — the dye-law register',
      items: [
        {
          q: 'A conjugated chain carries N = 6 π electrons in the free-electron model. The HOMO-LUMO gap equals which multiple of the cell energy E_cell?',
          options: [
            '7 E_cell — the (N+1) law',
            '6 E_cell — one cell per π electron',
            '9 E_cell — the n = 5 level alone',
            '3 E_cell — the square of the highest filled n',
            '12 E_cell — (N/2 + 1) squared, uncorrected',
          ],
          answer: 0,
          explain: 'The gap is the difference of consecutive squares: (N/2 + 1)² − (N/2)² = 4² − 3² = 16 − 9 = 7 cells. The N²/4 terms cancel exactly, so the multiplier is always the integer N+1, here 7. Option B miscounts by forgetting the squares; option C is the LUMO energy alone, not the gap; option D is the HOMO energy alone; option E is the LUMO square with no subtraction.',
        },
        {
          q: 'Butadiene\'s band is the classic observed register at 217 nm. Feeding the dye law backwards (N = 4), which box length comes out?',
          options: [
            '4.14 Å — the geometric chain itself',
            '4.94 Å — half a bond short of the truth',
            '5.74 Å — geometric chain plus end corrections',
            '7.31 Å — hexatriene\'s effective length',
            '17.74 Å — beta-carotene\'s effective length',
          ],
          answer: 2,
          explain: 'Run the law backwards: ΔE = 1239.841984/217 = 5.71356 eV; split into N+1 = 5 cells → E_cell = 1.142712 eV; invert the cell → L_eff = 5.74 Å. The geometric chain (option A) is only 4.14 Å — the wavefunction spills ≈ 0.80 Å past each terminal carbon, which is precisely the end correction the naive box forgets. Options D and E are the census values for other chains.',
        },
        {
          q: 'The naive geometric box (L = 29.34 Å) predicts 1234 nm for beta-carotene, yet the observed band in hexane sits at 451 nm. What physics does the naive box miss?',
          options: [
            'The electron mass changes along the chain',
            'The box length should be doubled to absorb end effects',
            'kT at 298 K repopulates the LUMO and shifts the band',
            'Bond alternation — a Peierls distortion — localizes the π electrons and keeps the gap open',
            'The multiplier should be N − 1, not N + 1, for long chains',
          ],
          answer: 3,
          explain: 'Real polyenes alternate 1.34 Å and 1.46 Å bonds; that dimerization splits the π band and prevents the gap from closing, so the electrons pool in the alternation pattern and the effective box shrinks to 17.74 Å — 0.605 of the geometric chain. Option A contradicts the fixed electron mass; option B would push the prediction further past 1234 nm; option C fails because 2.7491 eV is 107 kT, giving a Boltzmann population below 10⁻⁴⁶; option E violates the square-difference arithmetic (12² − 11² = 23 = N + 1).',
        },
        {
          q: 'The model\'s own cyanine census assumes a uniform 1.40 Å wire with L = N × 1.40 Å. Which band does it predict for N = 10?',
          options: ['217 nm', '332 nm', '451 nm', '844 nm', '587 nm'],
          answer: 4,
          explain: 'With L = 14.0 Å = 1.40 nm: E_cell = 0.376030/1.40² = 0.1918521 eV; the gap is (N+1)E_cell = 11 × 0.1918521 = 2.1103731 eV; λ = 1239.841984/2.1103731 = 587 nm — into the visible register. The distractors are the other census members and observed bands: 332 nm belongs to N = 6, 844 nm to N = 14, and 217/451 nm are the observed polyene registers, not cyanine predictions.',
        },
        {
          q: 'Which statement about the 252 nm hexatriene register is the honest one?',
          options: [
            '252 nm is a measured gas-phase value for every triene',
            '252 nm follows from the dye law with no adjustable length',
            '252 nm is the geometric-chain prediction for hexatriene',
            '252 nm is a Woodward-Fieser estimate, so the dye law cannot use it',
            '252 nm is a Woodward-Fieser estimate, and the dye law can reproduce it only by calibrating L_eff from it',
          ],
          answer: 4,
          explain: '252 nm is the Woodward-Fieser triene estimate — a rule-of-thumb sum, not a measurement. The dye law can ingest it, but only as a calibration: taking 252 nm as input returns L_eff = 7.31 Å, and feeding that length back returns 252 nm — circular by construction. Option A confuses estimate with observation; option B is impossible because the model has no independent length for hexatriene; option C is wrong since the geometric chain (6.94 Å) predicts a different, uncalibrated band; option D overstates — the estimate is usable, as long as it is labelled an estimate.',
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 7 — Exercises                                                     */
    /* ---------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the conjugation register',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Count the ladder. A linear conjugated chain carries N = 8 π electrons. In the free-electron model: which levels are filled, which level is the HOMO, which is the LUMO, and what multiple of the cell energy is the HOMO-LUMO gap?',
              solution: [
                'Sol. Split: $N = 8$ electrons fill the ladder two per rung, so $n = 1, 2, 3, 4$ are full.',
                'Now name the frontier: HOMO $= n = N/2 = 4$; LUMO $= n = 5$.',
                'Take the gap: $5^2 - 4^2 = 25 - 16 = 9$ cell units.',
                'Check the pattern: the multiplier is always $N+1$, and $8 + 1 = 9$ — consistent.',
              ],
              answer: 'Filled n = 1–4; HOMO n = 4; LUMO n = 5; gap = 9 E_cell = (N+1) E_cell.',
            },
            {
              q: 'Butadiene\'s band is the classic observed 217 nm register. Convert it: what is the photon energy in eV (hc = 1239.841984 eV·nm), and into how many cell units does the dye law split it for N = 4?',
              solution: [
                'Sol. Divide: $\\Delta E = 1239.841984/217 = 5.71356$ eV.',
                'Split by the law: $N = 4$ gives $\\Delta E = (4+1)\\,E_{\\text{cell}} = 5\\,E_{\\text{cell}}$.',
                'Check the cell: $E_{\\text{cell}} = 5.71356/5 = 1.142712$ eV.',
              ],
              answer: 'ΔE = 5.71356 eV = 5 E_cell, with E_cell = 1.142712 eV.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Hexatriene\'s register is the Woodward-Fieser triene estimate, 252 nm. Extract the effective box length the dye law needs (N = 6; the cell energy at L = 1 nm is 0.376030 eV), and label the register.',
              solution: [
                'Sol. Take the gap: $\\Delta E = 1239.841984/252 = 4.920008$ eV.',
                'Split the multiplier: $E_{\\text{cell}} = 4.920008/7 = 0.702858$ eV.',
                'Invert the cell: $L_{\\text{eff}} = \\sqrt{0.376030/0.702858}\\ \\text{nm} = 0.7314\\ \\text{nm} = 7.314$ Å.',
                'Label it: the input was a Woodward-Fieser ESTIMATE, so this is a calibrated length, not a prediction.',
              ],
              answer: 'L_eff = 7.31 Å (7.314 Å), calibrated from the 252 nm WF triene estimate.',
            },
            {
              q: 'The naive box for beta-carotene uses the bare geometric chain, L = 29.34 Å, with N = 22. Predict its band and compare with the observed 451 nm register in hexane.',
              solution: [
                'Sol. Convert: $L = 2.934$ nm; $E_{\\text{cell}} = 0.376030/2.934^2 = 0.043682$ eV.',
                'Apply the law: $\\Delta E = 23 \\times 0.043682 = 1.00469$ eV.',
                'Convert: $\\lambda = 1239.841984/1.00469 = 1234$ nm.',
                'Compare: $1234/451 = 2.74$ — the naive band is 2.74 times too red, the model\'s most famous failure.',
              ],
              answer: 'λ_naive = 1234 nm vs observed 451 nm (factor 2.74) — the naive box fails for bond-alternated polyenes.',
            },
            {
              q: 'The model\'s cyanine census assumes a uniform 1.40 Å wire, so N = 14 gives L = 19.6 Å. Predict the band and label it honestly.',
              solution: [
                'Sol. Convert: $L = 1.96$ nm; $E_{\\text{cell}} = 0.376030/1.96^2 = 0.0978837$ eV.',
                'Apply the law: $\\Delta E = 15 \\times 0.0978837 = 1.468256$ eV.',
                'Convert: $\\lambda = 1239.841984/1.468256 = 844$ nm.',
                'Label it: this is a model PREDICTION — no measurement entered the arithmetic.',
              ],
              answer: 'λ = 844 nm (model prediction from the cyanine census).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Butadiene arithmetic strip: from the observed 217 nm register (ΔE = 5.71356 eV, N = 4), find L_eff, compare with the geometric chain (2 × 1.34 + 1 × 1.46 Å), and give the end correction per end.',
              solution: [
                'Sol. Split: $E_{\\text{cell}} = 5.71356/5 = 1.142712$ eV.',
                'Invert: $L_{\\text{eff}} = \\sqrt{0.376030/1.142712}\\ \\text{nm} = 0.5736\\ \\text{nm} = 5.736$ Å.',
                'Compare: geometric chain $= 2 \\times 1.34 + 1 \\times 1.46 = 4.14$ Å.',
                'Subtract and halve: $(5.736 - 4.14)/2 = 0.798$ Å beyond each terminal carbon.',
              ],
              answer: 'L_eff = 5.74 Å vs geometric 4.14 Å; end correction 1.596 Å total (0.798 Å per end).',
              figures: [
                {
                  caption: 'Sol. strip — the geometric chain (1.34 + 1.46 + 1.34 = 4.14 Å) plus 0.798 Å of wall spill at each end assembles the 5.74 Å effective box that the 217 nm band demands.',
                  svg: sfButadieneStrip,
                },
              ],
            },
            {
              q: 'Gap ladder, hexatriene versus octatetraene: from the Woodward-Fieser estimate registers (252 nm for N = 6, 279 nm for N = 8), compute both gaps and both cell energies, then state which way the band moved and why.',
              solution: [
                'Sol. Hexatriene: $\\Delta E = 1239.841984/252 = 4.920008$ eV; $E_{\\text{cell}} = 4.920008/7 = 0.702858$ eV.',
                'Octatetraene: $\\Delta E = 1239.841984/279 = 4.443878$ eV; $E_{\\text{cell}} = 4.443878/9 = 0.493764$ eV.',
                'Compare: the gap falls 0.476 eV while λ rises 252 → 279 nm.',
                'Why: two more π electrons add one cell to the multiplier (7 → 9), but the longer box shrinks the cell faster — the gap loses.',
              ],
              answer: 'Gaps 4.92001 → 4.44388 eV (E_cell 0.70286 → 0.493764 eV); band 252 → 279 nm, the expected red shift.',
              figures: [
                {
                  caption: 'Sol. bars — hexatriene vs octatetraene: 7 cells at 0.70286 eV against 9 cells at 0.493764 eV; the gap falls 0.476 eV and the band slides 252 → 279 nm.',
                  svg: sfGapBars,
                },
              ],
            },
            {
              q: 'Thermal honesty: evaluate ΔE/kT at 298.15 K (kT = 0.025693 eV) for the butadiene register (5.71356 eV) and the beta-carotene register (2.7491 eV), and conclude whether thermal population of the LUMO ever matters.',
              solution: [
                'Sol. Divide for butadiene: $5.71356/0.025693 = 222.38$ — the gap is 222.4 kT.',
                'Divide for beta-carotene: $2.7491/0.025693 = 107.00$ — even the smallest census gap is 107.0 kT.',
                'Take the Boltzmann factor: $e^{-107.0} \\approx 3.4 \\times 10^{-47}$ — effectively zero occupation.',
                'Conclude: absorption, not heat, populates the LUMO; every band in the census starts from the filled HOMO.',
              ],
              answer: '222.4 kT (butadiene) and 107.0 kT (beta-carotene); LUMO population below 10⁻⁴⁶ — never thermal.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Census trend check: for the cyanine census (L = N × 1.40 Å) compute λ for N = 6, 10, 14, 18 and the three successive Δλ steps. Verify that the red shift is monotone and nearly constant per added C₂H₂ unit.',
              solution: [
                'Sol. Cells at L = 0.84, 1.40, 1.96, 2.52 nm: $E_{\\text{cell}} = 0.5329226,\\ 0.1918521,\\ 0.0978837,\\ 0.05921362$ eV.',
                'Gaps, $(N+1)$ cells: $3.730458,\\ 2.110373,\\ 1.468256,\\ 1.125059$ eV.',
                'Bands, $\\lambda = 1239.841984/\\Delta E$: 332, 587, 844, 1102 nm.',
                'Steps: $\\Delta\\lambda = 255, 257, 258$ nm — monotone and nearly constant per two electrons.',
              ],
              answer: '332 → 587 → 844 → 1102 nm; steps 255, 257, 258 nm (all model predictions).',
              figures: [
                {
                  caption: 'Sol. bars — the cyanine census climbs 332 → 587 → 844 → 1102 nm, walking the near-UV, the visible and the near-IR in four steps of ≈ 255–258 nm.',
                  svg: sfCyanineCensusBars,
                },
              ],
            },
            {
              q: 'Beta-carotene shrinkage: the observed 451 nm band (hexane) returns L_eff = 17.74 Å against the geometric 29.34 Å. Compute the shrinkage ratio and the naive overprice factor, and name the physics responsible.',
              solution: [
                'Sol. Ratio: $17.74/29.34 = 0.605$ — the effective box is about 60% of the geometric chain.',
                'Overprice: naive λ 1234 nm against observed 451 nm gives $1234/451 = 2.74$.',
                'Name it: bond alternation — the Peierls distortion — localizes the π electrons and keeps the gap open.',
                'Check the direction: the naive box over-delocalizes by 11.60 Å; no end correction can fix a sign error.',
              ],
              answer: 'Shrinkage ratio 0.605; overprice factor 2.74; cause: bond alternation keeps the HOMO-LUMO gap open.',
            },
            {
              q: 'Walls inside the molecule: butadiene\'s walls sit +0.798 Å beyond each end, while beta-carotene\'s effective box sits below its geometric chain. Compute L_eff − L_geometric for both (butadiene: 5.736 vs 4.14 Å; beta-carotene: 17.74 vs 29.34 Å) and interpret the sign flip.',
              solution: [
                'Sol. Butadiene: $5.736 - 4.14 = +1.596$ Å total, or $+0.798$ Å per end — walls beyond the molecule.',
                'Beta-carotene: $17.74 - 29.34 = -11.60$ Å total — walls deep inside the geometric chain.',
                'Interpret: the spill past the ends shrinks with chain length and reverses sign — the free-electron wire over-reaches.',
                'Read the diagnostic: a plus sign means tunneling spill (calibratable); a minus sign means bond alternation (structural failure).',
              ],
              answer: 'Butadiene +1.596 Å (+0.798 per end); beta-carotene −11.60 Å — opposite signs, opposite physics.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Close the loop on octatetraene: starting from the Woodward-Fieser tetraene estimate, 279 nm, run the full register — gap, cell energy, effective length — then verify by predicting λ back from your cell energy (N = 8; E_cell at 1 nm = 0.376030 eV).',
              solution: [
                'Sol. Gap: $\\Delta E = 1239.841984/279 = 4.443878$ eV.',
                'Cell: $E_{\\text{cell}} = 4.443878/9 = 0.493764$ eV.',
                'Length: $L_{\\text{eff}} = \\sqrt{0.376030/0.493764}\\ \\text{nm} = 0.8727\\ \\text{nm} = 8.727$ Å.',
                'Close the loop: $\\lambda = 1239.841984/(9 \\times 0.493764) = 279$ nm — the register is reproduced exactly.',
              ],
              answer: 'L_eff = 8.73 Å (8.727 Å); the loop closes at λ = 279 nm, the WF tetraene estimate.',
            },
            {
              q: 'One law, two directions: show that the butadiene register (217 nm observed) and the cyanine census at N = 10 ride the same cell-energy ladder — compute both E_cell values, both (N+1) multipliers, and confirm both λ values from the law.',
              solution: [
                'Sol. Butadiene (forward): $\\Delta E = 1239.841984/217 = 5.71356$ eV; multiplier 5; $E_{\\text{cell}} = 1.142712$ eV.',
                'Cyanine (backward): $L = 1.40$ nm; $E_{\\text{cell}} = 0.376030/1.40^2 = 0.1918521$ eV; multiplier 11; $\\Delta E = 2.1103731$ eV.',
                'Bands: $1239.841984/5.71356 = 217$ nm (observed register); $1239.841984/2.1103731 = 587$ nm (prediction).',
                'Same cell energy, opposite directions: one extracts L from λ, the other predicts λ from L.',
              ],
              answer: 'Butadiene E_cell = 1.142712 eV → 217 nm; cyanine E_cell = 0.1918521 eV → 587 nm — one ladder, two directions.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The Peierls honesty, quantified. For beta-carotene (N = 22) compute the band for three box choices: (a) the geometric chain, 29.34 Å; (b) the geometric chain plus butadiene-style end corrections, 29.34 + 2 × 0.798 Å; (c) the L_eff = 17.74 Å that the observed 451 nm band demands. Diagnose the trend.',
              solution: [
                'Sol. (a) Geometric: $E_{\\text{cell}} = 0.376030/2.934^2 = 0.043682$ eV; $\\Delta E = 23 \\times 0.043682 = 1.00469$ eV; $\\lambda = 1234$ nm.',
                '(b) Add ends: $L = 30.936$ Å $= 3.0936$ nm; $E_{\\text{cell}} = 0.03929$ eV; $\\Delta E = 23 \\times 0.03929 = 0.9037$ eV; $\\lambda = 1372$ nm — worse.',
                '(c) Observed 451 nm demands $L_{\\text{eff}} = 17.74$ Å $= 0.605 \\times$ geometric — the π cloud stops well short of the chain ends.',
                'Diagnose: longer naive boxes make the band redder toward the infrared — bond alternation (Peierls) is the missing physics, not wall slack.',
              ],
              answer: '(a) 1234 nm; (b) 1372 nm; (c) 451 nm demands 17.74 Å — bond alternation defeats the naive box.',
            },
            {
              q: 'Design register: the cyanine census puts N = 18 at 1102 nm. Verify the entry from the model (L = N × 1.40 Å), give the cell energy and gap in eV, and assign the optical register (UV / visible / near-IR) to all four census members.',
              solution: [
                'Sol. Box: $L = 18 \\times 1.40 = 25.2$ Å $= 2.52$ nm.',
                'Cell: $E_{\\text{cell}} = 0.376030/2.52^2 = 0.05921362$ eV.',
                'Gap: $\\Delta E = 19 \\times 0.05921362 = 1.1250588$ eV, so $\\lambda = 1239.841984/1.1250588 = 1102$ nm — verified.',
                'Registers: N = 6 → 332 nm (near-UV); N = 10 → 587 nm (visible, yellow-orange); N = 14 → 844 nm (near-IR edge); N = 18 → 1102 nm (near-IR).',
              ],
              answer: 'L = 2.52 nm; E_cell = 0.059214 eV; ΔE = 1.125059 eV; λ = 1102 nm (near-IR) — census verified.',
            },
          ],
        },
      ],
    },
  ],
}

/* ==================================================================
 * seat L — lesson 3.3 'The Oscillator-and-Rotor'
 * Quantum Chemistry ch.3 'The Schrodinger Craft and the Model Systems'
 * (EXAM-GAP LANE RUN 40, rotation slot 10; seat brief spec-qchemL.md).
 *
 * Register: HCl/DCl ONLY. Ch.2 of this book already told the CO
 * oscillator/rotor register — no CO number is re-priced here. Every
 * arithmetic fact below is pinned in spec-qchemL.md and recomputed by
 * the engine v-qchem303.ts (ENGINE WINS OVER PROSE; where the spec
 * pins a display string at the master pin_check tolerance — k, A0,
 * theta_vib, E_0, D_e model/actual — the engine declares the band).
 * Exam ground: GATE CY 2026 'Structure' lines (harmonic and anharmonic
 * potentials; Hermite polynomials; rigid rotor) re-verified at pin
 * time; CSIR-NET chemical sciences; NIST CODATA-2018; the Herzberg /
 * CCCBDB HCl spectroscopic register. STUDY-NEVER-REPRODUCE: every
 * figure, derivation, quiz item and exercise is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat L palette + font (the vivid census — 13 hexes, no blue/indigo) */
/* ------------------------------------------------------------------ */
const cL = {
  ink: '#166534', // primary text — deep green ink
  mid: '#0f766e', // secondary text — teal ink
  green: '#16a34a', // structure strokes, ladder rungs
  lime: '#65a30d', // the harmonic comparator
  teal: '#0d9488', // parabolas, wavefunctions
  amber: '#d97706', // connectors, ticks, key values
  orange: '#ea580c', // highlights, arrows, the swing
  red: '#dc2626', // honesty marks, the frozen register
  amberPale: '#fef3c7', // panel fills
  orangePale: '#ffedd5', // the shortfall band, the swing fill
  gold: '#fcd34d', // bright fills
  tealPale: '#5eead4', // bright fills
  white: '#ffffff',
}
const fL = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rL = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat L SVG helpers (plain text only — no $, no ^, no backslash;     */
/* minus is U+2212, superscripts are Unicode)                          */
/* ------------------------------------------------------------------ */
const qchemLTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cL.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cL.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rL(x)}" y="${rL(y)}" font-family="${fL}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemLLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cL.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rL(x1)}" y1="${rL(y1)}" x2="${rL(x2)}" y2="${rL(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemLDot = (x: number, y: number, color = cL.ink, r = 3.5): string =>
  `<circle cx="${rL(x)}" cy="${rL(y)}" r="${r}" fill="${color}"/>`

const qchemLRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rL(x)}" y="${rL(y)}" width="${rL(w)}" height="${rL(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemLArrow = (x1: number, y1: number, x2: number, y2: number, color = cL.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemLLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rL(x2)},${rL(y2)} ${rL(bx + px * 4.5)},${rL(by + py * 4.5)} ${rL(bx - px * 4.5)},${rL(by - py * 4.5)}" fill="${color}"/>`
}

const qchemLArrow2 = (x1: number, y1: number, x2: number, y2: number, color = cL.amber, w = 2.2): string =>
  qchemLArrow(x1, y1, x2, y2, color, w) + qchemLArrow(x2, y2, x1, y1, color, w)

const qchemLSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the harmonic craft: parabola + equally-spaced ladder + ZPE floor */
const qchemLFig1 = (): string => {
  const p: string[] = []
  const xq = (q: number): number => 330 + q * 115
  const yV = (V: number): number => 390 - 62 * V
  // the parabola
  let d = ''
  for (let q = -2.3; q <= 2.3001; q += 0.04) {
    d += (d === '' ? 'M ' : 'L ') + rL(xq(q)) + ' ' + rL(yV(q * q))
  }
  p.push(`<path d="${d}" fill="none" stroke="${cL.teal}" stroke-width="2.4"/>`)
  // the ladder: rungs v = 0..4, dotted left extensions to the label column
  const lv: Array<[number, string]> = [[0.5, 'v = 0'], [1.5, 'v = 1'], [2.5, 'v = 2'], [3.5, 'v = 3'], [4.5, 'v = 4']]
  for (const [V, lab] of lv) {
    const y = yV(V)
    const xl = xq(-Math.sqrt(V)), xr = xq(Math.sqrt(V))
    p.push(qchemLLine(xl, y, xr, y, V === 0.5 ? cL.amber : cL.green, V === 0.5 ? 2.6 : 2))
    p.push(qchemLLine(78, y, xl, y, V === 0.5 ? cL.amber : cL.mid, 1, '2 3'))
    p.push(qchemLDot(xl, y, V === 0.5 ? cL.amber : cL.green, 3))
    p.push(qchemLDot(xr, y, V === 0.5 ? cL.amber : cL.green, 3))
    p.push(qchemLTxt(70, y + 4, lab, 11.5, cL.ink, 'end'))
  }
  // wavefunction sketches: psi0 hump, psi1 antisymmetric pair
  const a0 = xq(-Math.sqrt(0.5)), b0 = xq(Math.sqrt(0.5)), y0 = yV(0.5)
  p.push(`<path d="M ${rL(a0)} ${rL(y0)} Q ${rL((a0 + b0) / 2)} ${rL(y0 - 30)} ${rL(b0)} ${rL(y0)}" fill="none" stroke="${cL.teal}" stroke-width="1.6"/>`)
  const a1 = xq(-Math.sqrt(1.5)), b1 = xq(Math.sqrt(1.5)), y1 = yV(1.5), m1 = (a1 + b1) / 2
  p.push(`<path d="M ${rL(a1)} ${rL(y1)} Q ${rL((a1 + m1) / 2)} ${rL(y1 + 22)} ${rL(m1)} ${rL(y1)} Q ${rL((m1 + b1) / 2)} ${rL(y1 - 22)} ${rL(b1)} ${rL(y1)}" fill="none" stroke="${cL.teal}" stroke-width="1.6"/>`)
  // the hbar-omega spacing bracket on the open right side
  p.push(qchemLArrow2(560, yV(0.5), 560, yV(1.5), cL.amber, 2.2))
  p.push(qchemLTxt(560, yV(1.5) - 12, 'ħω = 0.370831 eV', 11, cL.amber, 'middle', '700'))
  // the ZPE floor callout
  p.push(qchemLTxt(112, yV(0.5) + 18, 'the ZPE floor: ½ħω = 0.185416 eV', 11, cL.amber, 'start', '700'))
  p.push(qchemLTxt(430, 400, 'the classical minimum: V = 0', 11, cL.mid, 'start'))
  // titles + notes
  p.push(qchemLTxt(320, 26, 'The harmonic craft: one parabola, one equally-spaced ladder', 13.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 50, 'ψv = N · Hv(ξ) · exp(−ξ²/2) — the Hermite polynomials force the ladder', 12, cL.mid))
  p.push(qchemLTxt(320, 418, 'every gap costs the same ħω = 0.370831 eV (ν̃e = 2990.955 cm⁻¹)', 12, cL.ink))
  p.push(qchemLTxt(320, 438, 'the floor at ½ħω = 0.185416 eV = 17.89 kJ/mol never empties', 12, cL.amber, 'middle', '700'))
  return qchemLSvg(640, 452, 'The harmonic parabola with its equally-spaced vibrational ladder and the zero-point floor', p.join(''))
}

/* Fig 2 — the amplitude of v = 0 on the parabola, with the bond-length ratio bar */
const qchemLFigAmp = (): string => {
  const p: string[] = []
  const s = 7.2 // px per pm
  const xc = 320
  const xpm = (pm: number): number => xc + pm * s
  const yV = (V: number): number => 210 - 180 * V // V in units of hbar-omega
  // the parabola: V = x²/(2A²) with A = 10.7272 pm (geometry only)
  const A = 10.7272
  let d = ''
  for (let x = -14.8; x <= 14.8001; x += 0.2) {
    const V = (x * x) / (2 * A * A)
    d += (d === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yV(V))
  }
  p.push(`<path d="${d}" fill="none" stroke="${cL.teal}" stroke-width="2.4"/>`)
  // the ZPE chord between the classical turning points
  const yz = yV(0.5), xl = xpm(-A), xr = xpm(A)
  p.push(qchemLLine(xl, yz, xr, yz, cL.amber, 2.6))
  p.push(qchemLDot(xl, yz, cL.amber, 4))
  p.push(qchemLDot(xr, yz, cL.amber, 4))
  p.push(qchemLLine(xl, yz, xl, 224, cL.amber, 1, '2 3'))
  p.push(qchemLLine(xr, yz, xr, 224, cL.amber, 1, '2 3'))
  p.push(qchemLTxt(xl, 238, '−A = −10.72 pm', 11, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(xr, 238, '+A = +10.72 pm', 11, cL.amber, 'middle', '700'))
  // the equilibrium line
  p.push(qchemLLine(xc, yV(0), xc, 92, cL.mid, 1.4, '4 3'))
  p.push(qchemLTxt(xc, 84, 'x = 0 (equilibrium)', 11, cL.mid))
  p.push(qchemLTxt(xc, 64, 'the chord sits one half-quantum above the minimum: ½ħω = 0.185416 eV', 12, cL.ink))
  // the ratio bar: bond vs swing, ONE scale
  const bx = 120, bw = 400, by = 272, bh = 20
  const swingW = (2 * 10.72 / 127.46) * bw
  p.push(qchemLRect(bx, by, bw, bh, cL.tealPale, cL.mid, 1.6))
  p.push(qchemLRect(xc - swingW / 2, by, swingW, bh, cL.orange, cL.orange, 1.2))
  p.push(qchemLTxt(xc, by - 8, 'the bond, to scale: r0 = 127.46 pm', 11.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(xc, by + bh + 18, 'the orange band is the v = 0 swing: ±10.72 pm — 8.4 % of the bond at each end', 11.5, cL.orange, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The amplitude of v = 0: how far a real bond actually swings', 13.5, cL.ink, 'middle', '700'))
  return qchemLSvg(640, 316, 'The v = 0 classical amplitude on the parabola compared with the HCl bond length', p.join(''))
}

/* Fig 3 — Morse vs harmonic: the honest dissociation shortfall */
const qchemLFig2 = (): string => {
  const p: string[] = []
  const xc = 190, spm = 2.2
  const xpm = (pm: number): number => xc + pm * spm
  const yE = (E: number): number => 420 - 62 * E // E in eV
  const k_N = 517.0, De = 5.25, a_pm = 0.017530 // Morse geometry (labels stay pinned)
  const Eh_eV = (x: number): number => 0.5 * k_N * (x * 1e-12) ** 2 / 1.602176634e-19
  const VM_eV = (x: number): number => De * (1 - Math.exp(-a_pm * x)) ** 2
  // harmonic parabola
  let dh = ''
  for (let x = -60; x <= 60.01; x += 1.5) {
    dh += (dh === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yE(Eh_eV(x)))
  }
  p.push(`<path d="${dh}" fill="none" stroke="${cL.lime}" stroke-width="2" stroke-dasharray="7 4"/>`)
  // Morse curve
  let dm = ''
  for (let x = -28; x <= 185.01; x += 2.5) {
    dm += (dm === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yE(VM_eV(x)))
  }
  p.push(`<path d="${dm}" fill="none" stroke="${cL.red}" stroke-width="2.6"/>`)
  // asymptotes: the Morse ceiling and the measured well depth
  p.push(qchemLLine(xpm(0), yE(De), 600, yE(De), cL.amber, 1.8, '7 4'))
  p.push(qchemLTxt(598, yE(De) - 8, 'D-e(model) = 5.250 eV — the Morse ceiling', 11, cL.amber, 'end', '700'))
  p.push(qchemLLine(xpm(0), yE(4.618), 600, yE(4.618), cL.red, 1.8))
  p.push(qchemLTxt(598, yE(4.618) + 16, 'measured D-e = 4.618 eV', 11, cL.red, 'end', '700'))
  p.push(qchemLRect(560, yE(De), 40, yE(4.618) - yE(De), cL.orangePale, cL.orange, 1.2))
  p.push(qchemLTxt(632, yE(De) - 26, 'the honest shortfall ≈ 0.63 eV', 10.5, cL.orange, 'end', '700'))
  // rungs: harmonic equal steps (lime) vs Morse contracting steps (red)
  const Ehv = [0.185416, 0.556247, 0.927078]
  for (const E of Ehv) {
    const xh = Math.sqrt(E / 1.61353e-3)
    p.push(qchemLLine(xpm(-xh), yE(E), xpm(xh), yE(E), cL.lime, 1.8))
  }
  for (let v = 0; v <= 5; v++) {
    const EeV = ((v + 0.5) * 2990.955 - (v + 0.5) * (v + 0.5) * 52.82) / 8065.544
    const f = Math.sqrt(EeV / De)
    const xR = -Math.log(1 - f) / a_pm
    const xL = Math.log(1 + f) / a_pm
    p.push(qchemLLine(xpm(xL), yE(EeV), xpm(xR), yE(EeV), cL.red, 1.8))
  }
  p.push(qchemLTxt(300, yE(0.927078) - 10, 'harmonic rungs: equal ħω steps', 11, cL.lime, 'middle', '700'))
  p.push(qchemLTxt(470, yE(1.841354) - 10, 'Morse rungs: contracting by 105.64 cm⁻¹ per rung', 11, cL.red, 'middle', '700'))
  // the shared ground rung + ZPE note
  p.push(qchemLTxt(96, yE(0.183777) - 8, 'v = 0 — the ZPE floor', 10.5, cL.ink, 'start', '700'))
  // axes
  p.push(qchemLArrow(60, 420, 60, 56, cL.mid, 1.8))
  p.push(qchemLTxt(60, 46, 'E (eV)', 11.5, cL.mid, 'middle', '700'))
  for (const E of [1, 2, 3, 4, 5]) {
    p.push(qchemLLine(54, yE(E), 60, yE(E), cL.mid, 1.4))
    p.push(qchemLTxt(48, yE(E) + 4, String(E), 10, cL.mid, 'end'))
  }
  p.push(qchemLLine(60, 420, 600, 420, cL.mid, 1.4, '3 3'))
  p.push(qchemLTxt(320, 440, 'stretch from equilibrium (pm)', 11, cL.mid))
  p.push(qchemLTxt(96, 440, 'compression ←', 10.5, cL.mid, 'start'))
  p.push(qchemLTxt(320, 26, 'The Morse honesty: the parabola lies about dissociation', 13.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 460, 'one curvature at the bottom (k = 517.0 N/m) — two very different fates at stretch', 12, cL.ink))
  return qchemLSvg(640, 474, 'Morse curve against the harmonic parabola with the dissociation-energy shortfall marked', p.join(''))
}

/* Fig 4 — the rigid rotor: the J ladder and its equally-spaced far-IR comb */
const qchemLFig3 = (): string => {
  const p: string[] = []
  const Bv = 10.5934
  const yJ = (E: number): number => 410 - E * 0.95
  // the J ladder
  for (let J = 0; J <= 5; J++) {
    const E = Bv * J * (J + 1)
    p.push(qchemLLine(90, yJ(E), 300, yJ(E), cL.green, 2.2))
    p.push(qchemLTxt(80, yJ(E) + 4, `J = ${J}`, 11.5, cL.ink, 'end'))
  }
  p.push(qchemLTxt(195, 76, 'E(J) = B̃ J(J+1), B̃ = 10.5934 cm⁻¹', 12, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(195, 100, 'gaps grow: 21.19, 42.37, 63.56, 84.75 cm⁻¹', 11, cL.mid))
  p.push(qchemLTxt(195, 438, 'J = 5 tops out at 317.8 cm⁻¹', 10.5, cL.mid))
  // the comb: lines at 2B(J+1)
  const lines = [2, 4, 6, 8, 10].map((m) => Bv * m)
  const lams = ['472.0 μm', '236.0 μm', '157.3 μm', '118.0 μm', '94.4 μm']
  const trans = ['0→1', '1→2', '2→3', '3→4', '4→5']
  const xw = (w: number): number => 370 + w * 2.18
  p.push(qchemLLine(370, 430, 612, 430, cL.mid, 1.6))
  p.push(qchemLTxt(490, 466, 'line wavenumber (cm⁻¹)', 10.5, cL.mid))
  for (let i = 0; i < lines.length; i++) {
    const x = xw(lines[i])
    p.push(qchemLLine(x, 430, x, 400, cL.amber, 3))
    p.push(qchemLTxt(x, 392, trans[i], 10.5, cL.ink))
    p.push(qchemLTxt(x, 448, lams[i], 10, cL.amber, 'middle', '700'))
  }
  p.push(qchemLArrow2(xw(lines[0]), 372, xw(lines[1]), 372, cL.amber, 2))
  p.push(qchemLTxt((xw(lines[0]) + xw(lines[1])) / 2, 362, '2B̃ = 21.1868 cm⁻¹', 10.5, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(490, 336, 'the far-IR comb: equal 2B̃ steps', 12, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The rigid rotor: the J ladder folds into the 2B̃ comb', 13.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 486, '472.0 μm = 635 GHz and 236.0 μm = 1270 GHz — the 2:1 wavelength rhythm', 12, cL.ink))
  return qchemLSvg(640, 504, 'The rigid-rotor energy ladder and the equally-spaced rotational line comb', p.join(''))
}

/* Fig 5 — hot rotor, frozen spring: the two population panels at 300 K */
const qchemLFig4 = (): string => {
  const p: string[] = []
  const pops = [1.0, 2.71, 3.686, 3.805, 3.258, 2.396, 1.539, 0.872, 0.438]
  const base = 340, H = 180
  // left panel: the rotor census
  p.push(qchemLLine(50, base, 300, base, cL.ink, 1.6))
  p.push(qchemLLine(50, base, 50, 110, cL.ink, 1.4))
  for (let J = 0; J <= 8; J++) {
    const bh = (pops[J] / 3.805) * H
    const cx = 65 + J * 27
    p.push(qchemLRect(cx - 9, base - bh, 18, bh, J === 3 ? cL.amber : cL.teal, J === 3 ? cL.amber : cL.teal, 1.2))
    p.push(qchemLTxt(cx, base + 16, String(J), 10, cL.mid))
  }
  p.push(qchemLTxt(146, base - H - 10, '3.805 — the peak', 10.5, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(175, 56, 'the rotor is HOT: Jmax = 3 at 300 K', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(175, 76, 'pop(J) = (2J+1)·exp(−θrot·J(J+1)/T), θrot = 15.24 K', 11, cL.mid))
  p.push(qchemLTxt(64, 225, 'relative population', 10.5, cL.mid, 'middle', '700'))
  // right panel: the frozen spring
  p.push(qchemLLine(360, base, 600, base, cL.ink, 1.6))
  p.push(qchemLRect(400, base - H, 70, H, cL.tealPale, cL.teal, 1.6))
  p.push(qchemLRect(510, base - 2, 70, 2, cL.red, cL.red, 1))
  p.push(qchemLArrow(545, 300, 545, base - 4, cL.red, 2))
  p.push(qchemLTxt(545, 292, 'v ≥ 1: 5.893 × 10⁻⁷', 11, cL.red, 'middle', '700'))
  p.push(qchemLTxt(435, base - H - 10, 'v = 0: 99.99994 %', 11, cL.teal, 'middle', '700'))
  p.push(qchemLTxt(480, 56, 'the spring is FROZEN: θvib = 4303.7 K', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(480, 76, 'exp(−ħω/kT) with ħω/kT = 14.344', 11, cL.mid))
  p.push(qchemLTxt(480, 360, 'v census at 300 K', 10.5, cL.mid))
  // divider + the temperature ladder strip
  p.push(qchemLLine(330, 100, 330, base, cL.mid, 1.2, '4 4'))
  p.push(qchemLTxt(320, 400, 'one temperature ladder decides both censuses', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 422, 'θrot = 15.24 K  «  300 K  «  θvib = 4303.7 K', 12.5, cL.amber, 'middle', '700'))
  return qchemLSvg(640, 440, 'Population contrast at 300 K: rotational census peaking at J = 3 against the frozen vibrational ladder', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol 1 — the amplitude sketch (E3) */
const qchemLSol1 = (): string => {
  const p: string[] = []
  const s = 7.2, xc = 320
  const xpm = (pm: number): number => xc + pm * s
  const yV = (V: number): number => 190 - 150 * V
  const A = 10.7272
  let d = ''
  for (let x = -14.8; x <= 14.8001; x += 0.2) {
    const V = (x * x) / (2 * A * A)
    d += (d === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yV(V))
  }
  p.push(`<path d="${d}" fill="none" stroke="${cL.teal}" stroke-width="2.2"/>`)
  const yz = yV(0.5), xl = xpm(-A), xr = xpm(A)
  p.push(qchemLLine(xl, yz, xr, yz, cL.amber, 2.4))
  p.push(qchemLDot(xl, yz, cL.amber, 4))
  p.push(qchemLDot(xr, yz, cL.amber, 4))
  p.push(qchemLLine(xl, yz, xl, 208, cL.amber, 1, '2 3'))
  p.push(qchemLLine(xr, yz, xr, 208, cL.amber, 1, '2 3'))
  p.push(qchemLTxt(xl, 222, '−A = −10.72 pm', 11, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(xr, 222, '+A = +10.72 pm', 11, cL.amber, 'middle', '700'))
  p.push(qchemLLine(xc, yV(0), xc, 96, cL.mid, 1.4, '4 3'))
  p.push(qchemLTxt(xc, 88, 'equilibrium', 10.5, cL.mid))
  p.push(qchemLTxt(320, 26, 'the v = 0 amplitude: the classical turning points of the ground state', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 246, 'the swing is ±10.72 pm — 8.4 % of the bond length r0 = 127.46 pm', 11.5, cL.orange, 'middle', '700'))
  return qchemLSvg(640, 262, 'The v = 0 amplitude sketch: turning points at plus and minus 10.72 picometres', p.join(''))
}

/* Sol 2 — the DCl isotope-shift double comb (E13) */
const qchemLSol2 = (): string => {
  const p: string[] = []
  const xa = (lam: number): number => 50 + lam * 0.55
  const ay = 170
  const hcl: Array<[number, number]> = [[472.0, 40], [236.0, 32], [157.3, 24], [118.0, 18]]
  const dcl: Array<[number, number]> = [[917.6, 40], [458.8, 32], [305.9, 24], [229.4, 18]]
  p.push(qchemLLine(50, ay, 610, ay, cL.ink, 1.6))
  for (const [lam, hh] of hcl) {
    p.push(qchemLLine(xa(lam), ay, xa(lam), ay - hh, cL.green, 3.4))
  }
  for (const [lam, hh] of dcl) {
    p.push(qchemLLine(xa(lam), ay, xa(lam), ay + hh, cL.teal, 3.4))
  }
  p.push(qchemLTxt(xa(472.0), ay - 48, '472.0', 9.5, cL.green, 'middle', '700'))
  p.push(qchemLTxt(xa(236.0), ay - 40, '236.0', 9.5, cL.green, 'middle', '700'))
  p.push(qchemLTxt(xa(917.6), ay + 54, '917.6', 9.5, cL.teal, 'middle', '700'))
  p.push(qchemLTxt(xa(458.8), ay + 46, '458.8', 9.5, cL.teal, 'middle', '700'))
  p.push(qchemLTxt(240, 96, 'HCl — first line 472.0 μm, comb 2B̃ = 21.1868 cm⁻¹', 11.5, cL.green, 'middle', '700'))
  p.push(qchemLTxt(430, 246, 'DCl — first line 917.6 μm, comb 2B̃ = 10.898 cm⁻¹', 11.5, cL.teal, 'middle', '700'))
  p.push(qchemLArrow2(xa(472.0), 60, xa(917.6), 60, cL.amber, 2.2))
  p.push(qchemLTxt((xa(472.0) + xa(917.6)) / 2, 50, '×1.944 — the reduced-mass ratio μ(DCl)/μ(HCl)', 11, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The isotope split: the DCl comb stretched by 1.944 against HCl', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 292, 'wavelength (μm) — HCl teeth up, DCl teeth down', 10.5, cL.mid))
  return qchemLSvg(640, 310, 'Double comb of rotational lines: HCl above the axis, DCl below, stretched by the mass ratio', p.join(''))
}

/* Sol 3 — the J->J+1 line census strip (E8) */
const qchemLSol3 = (): string => {
  const p: string[] = []
  const xw = (w: number): number => 60 + w * 5.68
  const ay = 150
  const lines = [21.1868, 42.3736, 63.5604, 84.7472]
  const lams = ['472.0 μm', '236.0 μm', '157.3 μm', '118.0 μm']
  const trans = ['J = 0→1', 'J = 1→2', 'J = 2→3', 'J = 3→4']
  p.push(qchemLLine(60, ay, 600, ay, cL.ink, 1.6))
  for (let i = 0; i < lines.length; i++) {
    p.push(qchemLLine(xw(lines[i]), ay, xw(lines[i]), ay - 44, cL.amber, 3.4))
    p.push(qchemLTxt(xw(lines[i]), ay - 54, trans[i], 10.5, cL.ink))
    p.push(qchemLTxt(xw(lines[i]), ay - 70, lams[i], 10.5, cL.amber, 'middle', '700'))
  }
  p.push(qchemLArrow2(xw(lines[0]), ay + 16, xw(lines[1]), ay + 16, cL.amber, 2))
  p.push(qchemLTxt((xw(lines[0]) + xw(lines[1])) / 2, ay + 32, '2B̃ = 21.1868 cm⁻¹ every step', 10.5, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The J→J+1 line census, equally spaced in wavenumber', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 218, 'the equal-step rhythm: 472.0 → 236.0 → 157.3 → 118.0 μm', 11.5, cL.ink))
  p.push(qchemLTxt(320, 238, 'wavenumber (cm⁻¹)', 10.5, cL.mid))
  return qchemLSvg(640, 252, 'Four equally spaced rotational lines with their transitions and wavelengths', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

const qchemLFigSolRT = (): string =>
  qchemLSvg(680, 220, 'One microwave line to one bond length', [
    qchemLRect(30, 40, 150, 130, cL.amberPale, cL.teal, 1.6),
    qchemLTxt(105, 68, 'measured line', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(105, 92, '21.1868 cm\u207b\u00b9', 12.5, cL.orange, 'middle'),
    qchemLTxt(105, 118, '2B\u0303 \u2192 B\u0303 = 10.5934', 11.5, cL.mid, 'middle'),
    qchemLArrow(185, 105, 255, 105, cL.amber),
    qchemLRect(262, 40, 150, 130, cL.orangePale, cL.teal, 1.6),
    qchemLTxt(337, 68, 'inertia', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(337, 92, 'I = h/8\u03c0\u00b2cB\u0303', 12.5, cL.mid, 'middle'),
    qchemLTxt(337, 118, '2.6425\u00d710\u207b\u2074\u2077 kg m\u00b2', 11.5, cL.mid, 'middle'),
    qchemLArrow(417, 105, 487, 105, cL.amber),
    qchemLRect(494, 40, 156, 130, cL.amberPale, cL.teal, 1.6),
    qchemLTxt(572, 68, 'geometry', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(572, 92, 'r\u2080 = \u221a(I/\u03bc)', 12.5, cL.mid, 'middle'),
    qchemLTxt(572, 118, '1.2746 \u00c5', 13, cL.orange, 'middle', 'bold'),
    qchemLLine(30, 190, 650, 190, cL.tealPale, 1.2),
    qchemLTxt(340, 210, 'the round trip: spectroscopy is the chemist\u2019s ruler', 11.5, cL.teal, 'middle'),
  ])

const qchemLFigSolAmp = (): string =>
  qchemLSvg(680, 260, 'The v = 0 classical turning amplitude', [
    qchemLLine(80, 210, 620, 210, cL.ink, 2.2),
    qchemLLine(80, 210, 80, 40, cL.ink, 2.2),
    qchemLLine(80, 210, 350, 60, cL.teal, 2.6),
    qchemLLine(350, 210, 80, 60, cL.teal, 2.6),
    qchemLLine(215, 210, 215, 48, cL.amber, 1.8, '6 4'),
    qchemLDot(215, 210, cL.orange, 4.5),
    qchemLDot(138, 135, cL.orange, 4.5),
    qchemLDot(292, 135, cL.orange, 4.5),
    qchemLLine(138, 135, 292, 135, cL.amber, 1.6, '4 3'),
    qchemLTxt(215, 232, 'bond length r\u2080 (well bottom)', 11.5, cL.mid, 'middle'),
    qchemLTxt(150, 120, '\u221210.72 pm', 11.5, cL.orange),
    qchemLTxt(300, 120, '+10.72 pm', 11.5, cL.orange),
    qchemLTxt(380, 90, 'v = 0 energy floor', 12, cL.ink, 'start', 'bold'),
    qchemLTxt(380, 110, '0.185416 eV above the bottom', 11.5, cL.mid, 'start'),
    qchemLTxt(380, 130, 'read as geometry: A = \u221a(2E\u2080/k) = 10.72 pm', 11.5, cL.mid, 'start'),
    qchemLTxt(340, 250, 'the same floor as a length \u2014 the wave swings a tenth of an \u00e5ngstr\u00f6m', 11.5, cL.teal, 'middle'),
  ])

const qchemLFigSolContrast = (): string =>
  qchemLSvg(680, 250, 'Hot rotor, frozen spring at 300 K', [
    qchemLRect(40, 50, 290, 150, cL.amberPale, cL.teal, 1.6),
    qchemLRect(350, 50, 290, 150, cL.orangePale, cL.teal, 1.6),
    qchemLTxt(185, 76, 'ROTATION \u2014 hot', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(185, 96, '\u03b8_rot = 15.24 K', 12, cL.mid, 'middle'),
    qchemLLine(80, 180, 290, 180, cL.ink, 1.8),
    qchemLLine(80, 168, 80, 180, cL.ink, 1.8), qchemLLine(150, 158, 150, 180, cL.ink, 1.8),
    qchemLLine(220, 146, 220, 180, cL.ink, 1.8), qchemLLine(290, 128, 290, 180, cL.ink, 1.8),
    qchemLTxt(80, 196, 'J=0', 10.5, cL.mid, 'middle'), qchemLTxt(150, 196, '1', 10.5, cL.mid, 'middle'),
    qchemLTxt(220, 196, '2', 10.5, cL.mid, 'middle'), qchemLTxt(290, 196, '3', 10.5, cL.orange, 'middle', 'bold'),
    qchemLTxt(185, 222, 'population peaks at J = 3', 11.5, cL.teal, 'middle'),
    qchemLTxt(495, 76, 'VIBRATION \u2014 frozen', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(495, 96, '\u03b8_vib = 4303.7 K', 12, cL.mid, 'middle'),
    qchemLLine(390, 180, 600, 180, cL.ink, 1.8),
    qchemLLine(390, 120, 390, 180, cL.teal, 1.8),
    qchemLDot(390, 180, cL.orange, 5),
    qchemLTxt(404, 140, 'v = 0 owns the register', 11.5, cL.mid, 'start'),
    qchemLTxt(404, 158, 'v \u2265 1 share: 5.893\u00d710\u207b\u2077', 11.5, cL.orange, 'start', 'bold'),
    qchemLTxt(495, 222, 'the floor is unrefundable at 300 K', 11.5, cL.teal, 'middle'),
    qchemLTxt(340, 244, 'one bond, two thermometers: 15.24 K against 4303.7 K', 11.5, cL.teal, 'middle'),
  ])

export const lessonQchemL: Lesson = {
  id: 'qchem-oscillator-and-rotor',
  number: '3.3',
  title: 'The Oscillator-and-Rotor',
  prerequisites: ['qchem-the-box-solved', 'qchem-uncertainty-applied'],
  concepts: [
    'harmonic oscillator',
    'Hermite polynomials',
    'zero-point energy',
    'Morse potential',
    'anharmonicity',
    'rigid rotor',
    'rotational constant',
    'isotope shift',
  ],
  objectives: [
    'Solve the harmonic TISE by the Hermite craft and state where quantization enters: $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$ rungs with a zero-point floor no vibrational state can empty.',
    'Run the HCl register end-to-end: reduced mass 0.97959 u, ħω = 0.370831 eV, ZPE 17.89 kJ/mol, force constant 517.0 N/m and the 10.72 pm ground-state amplitude.',
    'Apply the anharmonic Morse register: the 2885.31 cm⁻¹ fundamental sitting below ħω, the contracting E_v ladder and the dissociation honesty (model 5.250 eV against measured 4.618 eV).',
    'Price the rigid rotor: moment of inertia, B̃ = 10.5934 cm⁻¹, the J(J+1) ladder, the 472.0 and 236.0 μm lines, and the round-trip bond length 1.2746 Å.',
    'Run the population and isotope censuses: J_max = 3 at 300 K against a v ≥ 1 fraction of 5.893 × 10⁻⁷, and the DCl split (B̃ 5.4490, ω̃ 2145.12 cm⁻¹) by the sqrt-mu law.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'hcl-spectroscopic-register', 'herzberg-handbook'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'para', text: 'Lessons 3.1 and 3.2 solved potentials made of flat walls: the infinite box, the applied craft, the uncertainty register. The bond between two atoms is not made of walls. Stretch it a little and it pulls back with the same Hooke-law restorative force that prices a laboratory spring; compress it a little and it pushes back. Near the bottom of its well, every chemical bond is a parabola: $V(x) = \\tfrac{1}{2}kx^2$, with $x$ the stretch from equilibrium and $k$ the force constant, the bond\u2019s stiffness in newtons per metre. The time-independent Schr\u00f6dinger equation for this potential is the first of the chapter whose potential is neither zero nor a constant \u2014 and it is the one that prices every vibration a chemist ever runs, from an HCl stretch at 2990.955 cm⁻¹ to the softest modes of a protein backbone.' },
    { kind: 'para', text: 'This lesson rides one molecule the whole way: hydrogen chloride, the diatomic whose spectroscopic register is pinned to the digit. The plan is a round trip. First the harmonic craft itself \u2014 the parabola solved by the Hermite polynomials, the equally-spaced ladder, the zero-point floor. Then the register: what 2990.955 cm⁻¹ buys in electron-volts, kilojoules, newtons per metre and picometres. Then the Morse honesty \u2014 what the parabola lies about, and by exactly how much. Then the rotor: the same molecule spun, the $J(J+1)$ ladder, and the far-infrared comb that measures bond lengths. Then the two censuses that make the register physical \u2014 a rotor hot at 300 K while its spring sits frozen \u2014 and finally the isotope split, where swapping hydrogen for deuterium moves every number by a law worth one full mark on every paper that asks it.' },

    /* ---------- §1 the harmonic craft ---------- */
    { kind: 'heading', text: 'The Harmonic Craft' },
    { kind: 'para', text: 'Write the time-independent equation for the parabola and look at what it demands: $-\\tfrac{\\hbar^2}{2\\mu}\\tfrac{d^2\\psi}{dx^2} + \\tfrac{1}{2}kx^2\\psi = E\\psi$. Neither term is trivial \u2014 the kinetic part wants curvature, the potential part wants decay \u2014 and no sine wave survives. The craft that solves it is a three-move recipe. Move one: scale the coordinate to $\\xi = \\sqrt{\\mu\\omega/\\hbar}\\,x$, where $\\omega = \\sqrt{k/\\mu}$ is the classical angular frequency of the spring, so the equation sheds every unit. Move two: read the behavior at large stretch, where only $\\psi \\sim e^{-\\xi^2/2}$ can survive, and factor that envelope out. Move three: expand the remainder as a power series and let the equation dictate how the coefficients relate \u2014 a recursion. The recursion\u2019s polynomial solutions are the Hermite polynomials $H_v(\\xi)$, and the moment the student meets them here is the moment the GATE CY syllabus prices verbatim: \u201charmonic oscillator: harmonic and anharmonic potentials; hermite polynomials.\u201d' },
    { kind: 'para', text: 'The termination of that series is where quantization lives, and it is worth watching the mechanism once more because it repeats across this whole chapter. Left alone, the series grows like $e^{+\\xi^2}$ and cancels the decay we factored out \u2014 the wavefunction explodes and cannot be normalized. The series terminates into a polynomial only on a discrete set of energies; elsewhere it refuses. That is the entire origin of the vibrational ladder: not an imposed postulate but the normalizability demand closing a recursion. The surviving polynomials are the Hermite family \u2014 $H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^2 - 2$, and so on \u2014 and their sign changes supply the node census: rung $v$ carries exactly $v$ nodes, the same accounting the box\u2019s sine waves obeyed.' },
    { kind: 'derivation', title: 'The Hermite craft: from the TISE to the ladder', statement: 'Carry the three moves through and show that normalizability alone forces the energies $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$.', steps: [
      { label: 'Scale the equation', explanation: 'Substitute $\\xi = \\sqrt{\\mu\\omega/\\hbar}\\,x$: the TISE becomes $-\\tfrac{d^2\\psi}{d\\xi^2} + \\xi^2\\psi = \\tfrac{2E}{\\hbar\\omega}\\psi$, one dimensionless parameter carrying all the physics.' },
      { label: 'Tame the tails', explanation: 'For large $|\\xi|$ the $\\xi^2\\psi$ term dominates, and the only survivable tail is $e^{-\\xi^2/2}$; write $\\psi = h(\\xi)\\,e^{-\\xi^2/2}$ and hand the equation to $h$.' },
      { label: 'Expand in a series', explanation: 'The equation for $h$ admits a power series whose coefficients obey the Hermite recursion; its polynomial solutions are the Hermite polynomials $H_v$ \u2014 $H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^2 - 2$.' },
      { label: 'Terminate or explode', explanation: 'An unterminated series behaves as $e^{+\\xi^2}$ and kills normalizability. It terminates only when $2E/\\hbar\\omega$ is an odd positive integer $2v+1$ \u2014 quantization as the price of survival.' },
      { label: 'Read the ladder', explanation: 'Hence $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$ with $v = 0, 1, 2, \\dots$: a half-quantum floor, whole-quantum steps, and $v$ nodes on rung $v$ \u2014 the same node census as the box.' },
    ], result: '$E_v = (v+\\tfrac{1}{2})\\hbar\\omega = (v+\\tfrac{1}{2})hc\\,\\tilde{\\nu}_e$ \u2014 the Hermite-terminated ladder, equally spaced and floored at one half-quantum.' },
    { kind: 'equation', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\hbar\\omega = \\left(v + \\tfrac{1}{2}\\right)hc\\,\\tilde{\\nu}_e \\qquad v = 0, 1, 2, \\dots', note: 'the harmonic ladder: equally spaced, floored at one half-quantum; the GATE CY register prices the Hermite route to it verbatim' },
    { kind: 'para', text: 'Two structural facts fall out, and the rest of this lesson is their consequence. First, the spacing is uniform: every gap is exactly $\\hbar\\omega$, so a harmonic oscillator\u2019s spectrum is a single frequency repeated \u2014 the classical oscillation frequency itself, which is why infrared spectroscopy of a nearly-harmonic bond sees one strong line and its overtones fading fast. Contrast the box ($n^2$, gaps growing) and, ahead in §4, the rotor ($J(J+1)$, gaps growing differently): equal spacing is the harmonic signature, and spotting it is the fastest diagnostic an exam offers. Second, the bottom rung does not touch the minimum: at $v = 0$ the energy is $\\tfrac{1}{2}\\hbar\\omega$, the zero-point energy. A classical spring can stand still at the bottom of its well; a quantum one cannot, because a state pinned at rest would fix both position and momentum at once \u2014 the crime lesson 3.2 already prosecuted. The floor never empties, and in §3 it becomes exactly the bookkeeping that separates $D_0$ from $D_e$.' },
    { kind: 'figure', svg: qchemLFig1(), caption: 'The harmonic craft in one picture: the parabola, the Hermite wavefunctions on rungs v = 0 and v = 1, the equally-spaced ladder at ħω = 0.370831 eV per step, and the zero-point floor at 0.185416 eV that no vibrational state can touch.' },
    { kind: 'callout', tone: 'insight', title: 'Equal spacing is the signature', text: 'Three model systems, three spacings: the box steps as $n^2$, the rotor (§4) as $J(J+1)$, the oscillator in equal $\\hbar\\omega$ steps. When a level list shows one spacing everywhere, the exam wants \u201charmonic\u201d; when the spacings themselves contract rung by rung, §3\u2019s anharmonic honesty has begun. And the floor is not decoration: spectroscopy measures energy differences, so the half-quantum floor hides inside every bookkeeping that touches the bottom of the well \u2014 which is precisely the $D_0$ versus $D_e$ split priced in §3.' },

    /* ---------- §2 HCl on the parabola ---------- */
    { kind: 'heading', text: 'HCl on the Parabola' },
    { kind: 'para', text: 'Now put a real molecule on the parabola. HCl is a two-body vibrating system, and the craft\u2019s first move is the one lesson 3.1 made with the box: reduce the pair to a single effective particle. For two masses vibrating about their shared center of mass, the stretch coordinate obeys a one-body equation with the reduced mass $\\mu = m_1 m_2/(m_1 + m_2)$. With the hydrogen-1 mass $1.00782503223$ u and the chlorine-35 mass $34.968852682$ u, the product-over-sum gives $\\mu = 0.979593$ u \u2014 nearly the hydrogen mass alone, because the denominator is dominated by the heavy chlorine and the light atom does almost all the moving. In kilograms that is $1.62665 \\times 10^{-27}$ kg, and every oscillator and rotor number in this lesson is priced from it. This is also the first exam habit worth locking in: diatomic arithmetic always begins with the reduced mass, never with the bare hydrogen mass.' },
    { kind: 'para', text: 'The spectroscopic register pins the harmonic wavenumber at $\\tilde{\\nu}_e = 2990.955\\ \\mathrm{cm^{-1}}$ (the Herzberg/CCCBDB value), and the conversion is one multiplication: $\\hbar\\omega = hc\\,\\tilde{\\nu}_e = 0.370831$ eV. From that single quantum the parabola hands over everything else. The zero-point floor is half of it: $0.185416$ eV per molecule, which per mole is $17.89$ kJ/mol \u2014 about $7.17$ times $kT$ at 300 K, and anything but a technicality. The force constant follows from the frequency\u2019s definition, $k = \\mu\\omega^2 = 517.0$ N/m: a spring stiff enough that the ground state\u2019s classical amplitude is only $\\pm 10.72$ pm, about $8.4\\%$ of the $127.46$ pm bond length. Small swing, stiff spring, one arithmetic chain \u2014 every number in the harmonic register comes from two masses and one wavenumber.' },
    { kind: 'derivation', title: 'mu first, then everything', statement: 'From the two nuclear masses and the pinned wavenumber, price the reduced mass, the angular frequency, the force constant and the ground-state amplitude of H\u00b3\u2075Cl.', steps: [
      { label: 'Reduced mass', explanation: '$\\mu = \\dfrac{1.00782503223 \\times 34.968852682}{1.00782503223 + 34.968852682}\\ \\mathrm{u} = 0.979593\\ \\mathrm{u} = 1.62665 \\times 10^{-27}\\ \\mathrm{kg}$ \u2014 nearly the light atom, as the product-over-sum structure demands.' },
      { label: 'Angular frequency', explanation: '$\\omega = 2\\pi c\\,\\tilde{\\nu}_e$ with $\\tilde{\\nu}_e = 299095.5\\ \\mathrm{m^{-1}}$ gives $\\omega = 5.634 \\times 10^{14}\\ \\mathrm{rad\\,s^{-1}}$ \u2014 the classical frequency of the bond-spring, read off the infrared.' },
      { label: 'Force constant', explanation: '$k = \\mu\\omega^2 = 1.62665 \\times 10^{-27} \\times (5.634 \\times 10^{14})^2 = 517.0$ N/m \u2014 the bond\u2019s stiffness, the number a force-field inherits.' },
      { label: 'Amplitude', explanation: '$A_0 = \\sqrt{\\hbar/(\\mu\\omega)} = \\sqrt{1.054571817 \\times 10^{-34}/(\\mu\\omega)} = 10.72$ pm \u2014 the classical turning point of the $v = 0$ state, where the kinetic energy runs out.' },
      { label: 'Scale check', explanation: '$A_0/r_0 = 10.72/127.46 = 0.084$: the quantum swing is 8.4% of the bond \u2014 small enough that the parabola is a fair local picture, large enough that §3\u2019s corrections show.' },
    ], result: '$\\mu = 0.979593$ u, $\\omega = 5.634 \\times 10^{14}\\ \\mathrm{rad\\,s^{-1}}$, $k = 517.0$ N/m, $A_0 = 10.72$ pm \u2014 the whole harmonic register from two masses and one wavenumber.' },
    { kind: 'example', title: 'Price the zero-point bill: per molecule, per mole, and against the thermal scale at 300 K.', steps: [
      'Sol. Setup: the floor is $E_0 = \\tfrac{1}{2}\\hbar\\omega = \\tfrac{1}{2} \\times 0.370831 = 0.185416$ eV per molecule.',
      'Now, per mole: $0.185416 \\times 96.485 = 17.89$ kJ/mol \u2014 a substantial bond-energy tribute that no ground state gets back.',
      'Check against the thermal scale: $kT$ at 300 K is $0.025852$ eV, so the floor sits $0.185416/0.025852 = 7.17$ times above it.',
      'So, no room-temperature bath can pay that floor: the vibrational freezing priced in §5 is already visible in one division.',
      'Hence the ZPE is 0.185416 eV = 17.89 kJ/mol \u2248 7.17 kT(300 K) \u2014 real, molecular, and unrefundable.',
    ], answer: 'ZPE = 0.185416 eV = 17.89 kJ/mol \u2248 7.17 kT at 300 K \u2014 the floor is real and unrefundable' },
    { kind: 'figure', svg: qchemLFigSolAmp(), caption: 'The amplitude of v = 0 on the parabola: the ground state\u2019s classical turning points at ±10.72 pm, drawn to scale against the 127.46 pm bond. The quantum swing is 8.4% of the bond at each end \u2014 the honest size of a bond\u2019s tremor.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on the register', text: 'GATE CY asks this material as one-step arithmetic: given $\\tilde{\\nu}_e$, produce $\\hbar\\omega$ in eV or cm⁻¹, the ZPE, or $k$ from $\\mu\\omega^2$. CSIR-NET prices the same chain with the reduced mass left implicit \u2014 \u201cfor a diatomic with force constant $k$ and reduced mass $\\mu$\u2026\u201d \u2014 so the $\\omega = \\sqrt{k/\\mu}$ inversion must be reflex. The unit trap every paper sets: eV-per-molecule against kJ/mol. The quantities 0.185416 eV and 17.89 kJ/mol are one statement in two currencies; quote the currency the question demands, and never carry N/m into a kJ/mol answer unwonverted.' },

    /* ---------- §3 the Morse honesty ---------- */
    { kind: 'heading', text: 'The Morse Honesty' },
    { kind: 'para', text: 'The parabola has one fatal flaw: it never lets go. Stretch a real bond and it stiffens less than Hooke\u2019s law claims; stretch it far enough and it snaps into two free atoms. Morse\u2019s 1929 curve is the chemist\u2019s standard repair: $V = D_e(1 - e^{-ax})^2$, with $a$ fixing the curvature at the bottom, $k = 2D_ea^2$, so that near $x = 0$ nothing changes \u2014 the same spring, the same $\\hbar\\omega$ \u2014 while the stretched side now bends over toward the dissociation limit $D_e$. Solving the Morse problem, or expanding its energies in powers of $v + \\tfrac{1}{2}$, turns the equally-spaced harmonic register into the anharmonic one:' },
    { kind: 'equation', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\tilde{\\nu}_e - \\left(v + \\tfrac{1}{2}\\right)^2\\tilde{\\nu}_e x_e', note: 'the anharmonic register: the same ladder with a contraction second-order in (v+½); HCl pins ν̃e = 2990.955 cm⁻¹ and ν̃e·xₑ = 52.82 cm⁻¹' },
    { kind: 'para', text: 'For HCl the register pins $\\tilde{\\nu}_e x_e = 52.82\\ \\mathrm{cm^{-1}}$, and the honesty is visible at the very first gap. The $0 \\to 1$ fundamental is $E_1 - E_0 = 2885.31\\ \\mathrm{cm^{-1}}$, sitting $105.64\\ \\mathrm{cm^{-1}}$ below the harmonic $\\tilde{\\nu}_e = 2990.955\\ \\mathrm{cm^{-1}}$ \u2014 precisely the $2\\tilde{\\nu}_e x_e$ the formula predicts. Every higher gap contracts by that same $105.64\\ \\mathrm{cm^{-1}}$, the ladder bunches as it climbs, and eventually it runs out of well: the census peaks at $v = 28$, one rung short of the model\u2019s own dissociation ceiling. The measured truth runs the other way in: dissociation is observed from the $v = 0$ floor, $D_0 = 427.8$ kJ/mol $= 4.433$ eV, so the well depth is $D_e = D_0 + \\mathrm{ZPE} = 4.618$ eV. The Morse formula\u2019s own ceiling, $\\tilde{\\nu}_e^2/4\\tilde{\\nu}_e x_e = 42350\\ \\mathrm{cm^{-1}} = 5.250$ eV, overprices the real well by roughly 0.63 eV \u2014 the model\u2019s farewell gift: trust it for the ladder\u2019s shape, trust the measured 4.618 eV for the depth.' },
    { kind: 'table', caption: 'The anharmonic census of HCl (cm⁻¹), from ν̃e = 2990.955 and ν̃e·xₑ = 52.82: every gap contracts by the same 105.64 cm⁻¹, and the ladder bunches toward dissociation.', head: ['v', 'E_v (cm⁻¹)', 'gap to next (cm⁻¹)'], rows: [
      ['0', '1482.28', '2885.3'],
      ['1', '4367.59', '2779.7'],
      ['2', '7147.26', '2674.0'],
      ['3', '9821.30', '2568.4'],
      ['4', '12389.69', '2462.8'],
      ['5', '14852.45', '2357.1'],
    ] },
    { kind: 'figure', svg: qchemLFig2(), caption: 'The Morse honesty: the harmonic parabola (dashed) and the Morse curve (solid) share one curvature k = 517.0 N/m at the bottom, then part company. The harmonic rungs march evenly forever; the Morse rungs contract by 105.64 cm⁻¹ per rung and bunch under the ceiling. The model\u2019s D-e of 5.250 eV overprices the measured 4.618 eV by the shaded ≈ 0.63 eV.' },
    { kind: 'derivation', title: 'Where the ladder ends', statement: 'Show that the anharmonic census peaks at v = 28, and reconcile the Morse ceiling with the measured well depth.', steps: [
      { label: 'Maximize the census', explanation: 'Write $q = v + \\tfrac{1}{2}$, so $E(q) = q\\,\\tilde{\\nu}_e - q^2\\tilde{\\nu}_e x_e$. Setting $dE/dq = \\tilde{\\nu}_e - 2q\\tilde{\\nu}_e x_e = 0$ gives $q_* = \\tilde{\\nu}_e/2\\tilde{\\nu}_e x_e = 2990.955/105.64 = 28.31$.' },
      { label: 'Land on the rung', explanation: 'The integer rung nearest $q_*$ is $v = 28$, where the census peaks: $E_{28} = 42339\\ \\mathrm{cm^{-1}} = 5.249$ eV.' },
      { label: 'The model ceiling', explanation: 'The Morse formula\u2019s own depth is $\\tilde{\\nu}_e^2/4\\tilde{\\nu}_e x_e = 42350\\ \\mathrm{cm^{-1}} = 5.250$ eV \u2014 the peak rung stops just under it, as the quadratic must.' },
      { label: 'The measured depth', explanation: 'Dissociation is measured from the $v = 0$ floor: $D_0 = 427.8$ kJ/mol $= 4.433$ eV, so $D_e = 4.433 + 0.185 = 4.618$ eV.' },
      { label: 'The honesty', explanation: 'Model 5.250 eV against measured 4.618 eV: the Morse ceiling overprices the well by \u2248 0.63 eV \u2248 61 kJ/mol. Trust the measured register for depths; trust the model for shapes.' },
    ], result: 'The census peaks at v = 28 ($E_{28} = 42339\\ \\mathrm{cm^{-1}}$); model ceiling 5.250 eV, measured $D_e$ 4.618 eV \u2014 the Morse overprices by \u2248 0.63 eV.' },
    { kind: 'callout', tone: 'warn', title: 'D0 against De: the classic trap', text: '$D_0$ is measured from the $v = 0$ FLOOR; $D_e$ is measured from the BOTTOM of the well; they differ by exactly the zero-point energy. A paper that hands you 427.8 kJ/mol has handed you $D_0$, and adding the floor\u2019s 17.89 kJ/mol is the one step between the registers \u2014 skip it and every depth is off by 0.185416 eV. The same trap runs in reverse for the ladder itself: spectroscopy sees $E_1 - E_0 = 2885.31\\ \\mathrm{cm^{-1}}$, never $\\hbar\\omega$ raw. The anharmonic fundamental and the harmonic quantum differ by $2\\tilde{\\nu}_e x_e = 105.64\\ \\mathrm{cm^{-1}}$, and papers price that difference as a full mark.' },
    { kind: 'callout', tone: 'exam', title: 'The anharmonic register on the papers', text: 'GATE CY\u2019s \u201canharmonic potentials\u201d line prices exactly this: given $\\tilde{\\nu}_e$ and $\\tilde{\\nu}_e x_e$, produce the fundamental ($\\tilde{\\nu}_e - 2\\tilde{\\nu}_e x_e$), the per-rung contraction ($2\\tilde{\\nu}_e x_e$), or the Morse depth ($\\tilde{\\nu}_e^2/4\\tilde{\\nu}_e x_e$). CSIR-NET adds the termination census \u2014 \u201cat which $v$ does the ladder run out?\u201d \u2014 and the answer is always the $q_*$ argument of the derivation above: locate the quadratic\u2019s peak, round to the integer rung. For HCl that is $q_* = 28.31$, hence $v = 28$.' },

    /* ---------- §4 the rigid rotor ---------- */
    { kind: 'heading', text: 'The Rigid Rotor' },
    { kind: 'para', text: 'Vibration is the bond breathing; rotation is the bond spinning, and the rigid rotor is the second model system the chemist\u2019s chapter owes. Treat the molecule as a rigid dumbbell \u2014 two masses fixed at one bond length, spinning about their shared center \u2014 and the whole two-body dance reduces, once again, to the one particle of reduced mass $\\mu$ carrying the moment of inertia $I = \\mu r^2$. Classically the rotational energy is $I\\omega^2/2$; quantize the angular momentum (exactly the particle-on-a-ring\u2019s craft, now in a molecular coat) and the ladder arrives as $E_J = \\tilde{B}J(J+1)$ with the rotational constant quoted in wavenumbers, $\\tilde{B} = h/8\\pi^2cI$. \u201cRigid\u201d wears its approximation lightly: real bonds stretch a little as they spin, and pricing that centrifugal correction is the spectroscopy chapter\u2019s first honesty. The rigid model is the register\u2019s spine, and it is accurate enough to measure bond lengths to four decimal places.' },
    { kind: 'equation', latex: 'E_J = \\tilde{B}\\,J(J+1), \\qquad \\tilde{B} = \\frac{h}{8\\pi^2 c I} = \\frac{h}{8\\pi^2 c\\,\\mu r^2}, \\qquad J = 0, 1, 2, \\dots', note: 'the rigid rotor: one quantum number, one constant; HCl pins B̃ = 10.5934 cm⁻¹ and the line rule at 2B̃(J+1)' },
    { kind: 'para', text: 'The register pins $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}}$, and the ladder follows at once: $E_0 = 0$, $E_1 = 21.1868$, $E_2 = 63.5604$, $E_3 = 127.1208$, $E_4 = 211.868$, $E_5 = 317.8\\ \\mathrm{cm^{-1}}$ \u2014 gaps growing as $J(J+1)$ spreads. The electric-dipole selection rule admits one hop, $\\Delta J = +1$, costing $\\tilde{B}(J+1)(J+2) - \\tilde{B}J(J+1) = 2\\tilde{B}(J+1)$; the line census is therefore a comb \u2014 21.1868, 42.3736, 63.5604, 84.7472, 105.934 cm⁻¹ \u2014 equally spaced at $2\\tilde{B} = 21.1868\\ \\mathrm{cm^{-1}}$, and landing at wavelengths 472.0, 236.0, 157.3, 118.0, 94.4 \u00b5m: far infrared, from 635 GHz upward. One gatekeeping rule makes the census selective: only molecules with a permanent dipole moment rotate-absorb. HCl speaks loudly; N\u2082 and H\u2082 are silent in pure rotation \u2014 the classic one-liner the papers price as a full mark.' },
    { kind: 'figure', svg: qchemLFig3(), caption: 'The rotor\u2019s two faces: the J(J+1) ladder with its growing gaps (left), and the far-infrared comb it folds into \u2014 absorption lines at 2B̃(J+1), equally spaced by 21.1868 cm⁻¹, at wavelengths 472.0 down to 94.4 μm (right).' },
    { kind: 'para', text: 'Here is the round trip that makes the rotor worth the machinery. A comb of measured lines gives $\\tilde{B}$; $\\tilde{B}$ gives $I$; $I$ with the reduced mass gives $r$ \u2014 the bond length itself, read off a spectrum with no ruler anywhere near the molecule. The example below closes it for HCl at $r_0 = 1.2746\\ \\text{\\AA}$. Two honest footnotes belong on the answer sheet. First, the subscript: spectroscopy averages over the vibration, so this is the rotationally-averaged $r_0$, a whisker above the equilibrium $r_e$ the diffraction methods quote \u2014 the comparison is the spectroscopy chapter\u2019s opening story. Second, the energy scale: $E_3 = 127.1208\\ \\mathrm{cm^{-1}}$ is $0.0158$ eV, comfortably under $kT$ at 300 K ($0.025852$ eV) \u2014 rotation is thermally affordable, which is exactly the observation §5 turns into a census.' },
    { kind: 'example', title: 'The round trip: from the pinned E\u2083 rung to the bond length, with no ruler.', steps: [
      'Sol. Recover the constant: the register pins $E_3 = 127.1208\\ \\mathrm{cm^{-1}}$, and $E_J = \\tilde{B}J(J+1)$ at $J = 3$ gives $\\tilde{B} = 127.1208/12 = 10.5934\\ \\mathrm{cm^{-1}}$.',
      'Now, the inertia: $I = h/8\\pi^2c\\tilde{B} = 6.62607015 \\times 10^{-34}/(8\\pi^2 \\times 2.99792458 \\times 10^8 \\times 1059.34) = 2.6425 \\times 10^{-47}\\ \\mathrm{kg\\,m^2}$.',
      'And the bond: $r_0 = \\sqrt{I/\\mu} = \\sqrt{2.6425 \\times 10^{-47}/1.62665 \\times 10^{-27}} = 1.2746\\ \\text{\\AA} = 127.46$ pm.',
      'So, the honesty: no ruler touched the molecule \u2014 a line comb, $h$, and the reduced mass are the whole apparatus.',
      'Hence the round trip closes: $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}} \\to I = 2.6425 \\times 10^{-47}\\ \\mathrm{kg\\,m^2} \\to r_0 = 1.2746\\ \\text{\\AA}$ \u2014 spectroscopy measures bond lengths.',
    ], answer: 'B\u0303 = 10.5934 cm\u207b\u00b9 \u2192 I = 2.6425\u00d710\u207b\u2074\u2077 kg m\u00b2 \u2192 r\u2080 = 1.2746 \u00c5: the round trip closed' },
    { kind: 'callout', tone: 'exam', title: 'The rotor on the papers', text: 'GATE CY\u2019s \u201crotational motion \u2026 rigid rotor\u201d line is priced as two question families. Forward: given $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}}$, produce the $J = 0 \\to 1$ line ($2\\tilde{B} = 21.1868\\ \\mathrm{cm^{-1}}$, i.e. 472.0 \u00b5m) or any higher tooth. Inverse: given a line spacing, produce $\\tilde{B}$, then $I$, then the bond \u2014 the round trip above. CSIR-NET adds the selection-rule gate (only dipole-carrying molecules show pure-rotation spectra) and the spacing diagnostic: equal line spacing $2\\tilde{B}$ means rotor; equal level spacing $\\hbar\\omega$ means harmonic oscillator. The two families meet in §5\u2019s census contrast.' },

    /* ---------- §5 hot rotor, frozen spring ---------- */
    { kind: 'heading', text: 'Hot Rotor, Frozen Spring' },
    { kind: 'para', text: 'Boltzmann\u2019s factor decides which rungs a thermal bath can afford, and the sharpest way to read it is through characteristic temperatures $\\theta = hc\\tilde{\\nu}/k_B$ \u2014 the temperature whose $kT$ equals the quantum. The register gives HCl two of them, and they could hardly disagree more: $\\theta_{rot} = 1.43877 \\times 10.5934 = 15.24$ K against $\\theta_{vib} = 1.43877 \\times 2990.955 = 4303.7$ K. Room temperature, 300 K, sits between them with almost comic exaggeration: the rotational quantum costs $\\theta_{rot}/T = 0.051$ of $kT$ \u2014 pocket change \u2014 while the vibrational quantum costs $14.344\\,kT$ \u2014 a year\u2019s salary. One molecule, one thermal bath, two verdicts: the rotor is hot and the spring is frozen.' },
    { kind: 'para', text: 'The rotor is not merely warm \u2014 it is crowded, because degeneracy fights the decay. The population of state $J$ at temperature $T$ is $\\mathrm{pop}(J) = (2J+1)\\,e^{-\\theta_{rot}J(J+1)/T}$: the $2J+1$ magnetic sublevels stack the deck. At 300 K the census reads 1.000 ($J = 0$), 2.710 ($J = 1$), 3.686 ($J = 2$), 3.805 ($J = 3$ \u2014 the peak), 3.258 ($J = 4$), 2.396 ($J = 5$): the most-occupied state is $J = 3$, not $J = 0$, because rising degeneracy beats falling Boltzmann weight until the exponential wins. Cool to 100 K and the peak slides back to $J = 1$ (2.212 against 2.004 at $J = 2$). Meanwhile the spring\u2019s census is a wipeout: the fraction of molecules with $v \\geq 1$ is $e^{-\\hbar\\omega/kT} = e^{-14.344} = 5.893 \\times 10^{-7}$ \u2014 one molecule in about 1.7 million carries a vibrational quantum at 300 K. Hot rotor, frozen spring, same bath, same instant.' },
    { kind: 'figure', svg: qchemLFig4(), caption: 'The 300 K contrast, drawn to the same population scale: the rotational census crowds through J = 0\u20136 and peaks at J = 3 (3.805 relative units), while the vibrational census is a red hairline \u2014 v \u2265 1 holds 5.893 \u00d7 10\u207b\u2077 of the molecules. One temperature ladder, 15.24 K \u00ab 300 K \u00ab 4303.7 K, decides both.' },
    { kind: 'para', text: 'The contrast organizes two industries of measurement. Rotational spectroscopy is room-temperature work: the sample already populates $J = 0$ through $J \\approx 6$, every comb tooth at $2\\tilde{B}(J+1)$ has population on both ends, and a microwave or far-infrared spectrometer reads the comb straight off. Vibrational spectroscopy rides the photon instead of the bath: the $v = 0 \\to 1$ fundamental at 2885.31 cm⁻¹ carries the quantum that $kT$ cannot supply \u2014 $kT$ itself is only $208.5\\ \\mathrm{cm^{-1}}$ at 300 K, so each rotational step of 21.1868 cm⁻¹ is about a tenth of $kT$ while each vibrational step is about fourteen of it. That is why the two spectroscopies grew up as different crafts with different hardware \u2014 microwave ovens of the trade versus infrared lamps \u2014 and why every exam treats them as two question families sharing one reduced mass.' },
    { kind: 'callout', tone: 'insight', title: 'Why the two spectroscopies never merged', text: 'Because $\\theta_{rot} = 15.24$ K sits far below every laboratory temperature, rotational spectra are effectively temperature-independent in intensity pattern over a wide range \u2014 the same comb from a heat gun to an ice bath, with only the $J$-census sliding. Because $\\theta_{vib} = 4303.7$ K towers above them, vibrational spectra are equally indifferent \u2014 the sample is always in $v = 0$ whether it is winter or summer. Both crafts read ground-state structure; neither needs to wait for the bath. The astronomical consequence is the same luck: cold molecular clouds at 10\u201330 K still shout in rotation, which is how radio telescopes census the galaxy\u2019s HCl and its isotopes without ever warming a sample.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the diatomic spectroscopy register', text: 'The rotational and vibrational spectroscopy of diatomics is priced verbatim by GATE CY\u2019s structure lines (re-verified this run: \u201charmonic and anharmonic potentials \u2026 rotational motion \u2026 rigid rotor\u201d), and CSIR-NET prices the constants craft around the same register. Three asks dominate the papers, and all three are pinned in this lesson:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the $J_{max}$ census \u2014 which rotational state holds the most molecules at $T$? Locate the peak of $(2J+1)e^{-\\theta_{rot}J(J+1)/T}$: $J = 3$ at 300 K, $J = 1$ at 100 K.',
      '(ii) the line census \u2014 positions $2\\tilde{B}(J+1)$ and wavelengths: 472.0 \u2192 236.0 \u2192 157.3 \u2192 118.0 \u00b5m, the 2:1 wavelength rhythm of one equal-spaced comb.',
      '(iii) the freeze fraction \u2014 $e^{-\\theta_{vib}/T}$ at 300 K: $5.893 \\times 10^{-7}$ of the molecules carry a vibrational quantum while the rotor runs hot.',
    ] },

    /* ---------- §6 the isotope split ---------- */
    { kind: 'heading', text: 'The Isotope Split' },
    { kind: 'para', text: 'Swap the hydrogen for deuterium and watch what does not move: the electronic structure, the potential curve, the bond\u2019s stiffness $k$, the bond\u2019s length. Isotopes share one electronic potential \u2014 Born-Oppenheimer\u2019s standing gift \u2014 so every change the spectrum shows is mass bookkeeping. The reduced mass moves from $0.97959$ u to $\\mu(\\mathrm{DCl}) = 2.01410177812 \\times 34.968852682/(2.01410177812 + 34.968852682) = 1.90441$ u, a factor of $1.944$; the ratio that will matter is $\\mu(\\mathrm{HCl})/\\mu(\\mathrm{DCl}) = 0.51438$. Two laws distribute the change, and both are worth a mark apiece: the rotational constant scales as $1/\\mu$ (because $I = \\mu r^2$ with the bond unchanged), and the vibrational wavenumber scales as $1/\\sqrt{\\mu}$ (because $k = \\mu\\omega^2$ with the stiffness unchanged). Nothing in the split requires new chemistry \u2014 only the two scalings and the register.' },
    { kind: 'derivation', title: 'The sqrt-mu law at work', statement: 'From the HCl register alone, predict the rotational constant and vibrational wavenumber of DCl.', steps: [
      { label: 'The new reduced mass', explanation: '$\\mu(\\mathrm{DCl}) = 2.01410177812 \\times 34.968852682/(2.01410177812 + 34.968852682) = 1.90441$ u \u2014 the deuteron nearly doubles the pair\u2019s bookkeeping mass.' },
      { label: 'The mass ratio', explanation: '$\\mu(\\mathrm{HCl})/\\mu(\\mathrm{DCl}) = 0.97959/1.90441 = 0.51438$, whose square root is $0.717203$.' },
      { label: 'Rotational law', explanation: '$\\tilde{B} \\propto 1/\\mu$ at fixed bond length: $\\tilde{B}(\\mathrm{DCl}) = 10.5934 \\times 0.51438 = 5.4490\\ \\mathrm{cm^{-1}}$ \u2014 the comb\u2019s spacing nearly halves.' },
      { label: 'Vibrational law', explanation: '$k$ unchanged $\\Rightarrow \\omega \\propto \\mu^{-1/2}$: $\\tilde{\\nu}(\\mathrm{DCl}) = 2990.955 \\times 0.717203 = 2145.12\\ \\mathrm{cm^{-1}}$.' },
      { label: 'The bond check', explanation: '$I/\\mu = \\mu r^2/\\mu = r^2$: the mass cancels, so $r_0(\\mathrm{DCl}) = r_0(\\mathrm{HCl}) = 1.2746\\ \\text{\\AA}$ \u2014 the split is pure kinematics on a shared bond.' },
    ], result: '$\\tilde{B}(\\mathrm{DCl}) = 5.4490\\ \\mathrm{cm^{-1}}$ and $\\tilde{\\nu}(\\mathrm{DCl}) = 2145.12\\ \\mathrm{cm^{-1}}$ \u2014 the sqrt-mu law, priced from the register alone.' },
    { kind: 'para', text: 'The consequences are a spectrum you can hear. The DCl comb stretches by the mass factor: its first line sits at $1/(2 \\times 5.4490) = 917.6\\ \\mu\\mathrm{m}$ against HCl\u2019s 472.0 \u00b5m, and every tooth lands at $1.944$ times its HCl cousin\u2019s wavelength (917.6, 458.8, 305.9, 229.4 \u00b5m for the first four, drawn as the double comb of the exercise set below). The vibrational register falls to $2145.12\\ \\mathrm{cm^{-1}}$ \u2014 the harmonic wavenumber, scaled by $0.717203$ \u2014 which is the famous DCl shift every infrared table carries. And the bond never moved: $r_0 = 1.2746\\ \\text{\\AA}$ for both isotopes in the rigid model, because the mass cancels in $I/\\mu$. The split is a pure kinematic echo of one shared potential curve \u2014 which is exactly what makes it diagnostic.' },
    { kind: 'callout', tone: 'insight', title: 'What the split proves', text: 'Isotope shifts were among the first clean proofs that spectra encode nuclear masses and bond lengths rather than electronic guesswork: one shared potential, two masses, and the numbers land where the two scalings say they must \u2014 $5.4490$ and $2145.12\\ \\mathrm{cm^{-1}}$, to the digits the register pins. The practical face of the same fact is a fingerprint: a DCl impurity announces itself with comb teeth at 917.6, 458.8, 305.9 and 229.4 \u00b5m that no HCl transition can produce, and with an infrared band near 2145.12 cm⁻¹ beside HCl\u2019s 2885.31 cm⁻¹ fundamental. Reading that fingerprint \u2014 mass ratios from line positions \u2014 is the isotope question every paper asks.' },

    /* ---------- the lesson's ledger ---------- */
    { kind: 'terms', items: [
      { term: 'reduced mass', def: '$\\mu = m_1 m_2/(m_1 + m_2)$: the one-body mass that replaces a vibrating or rotating pair; HCl pins 0.979593 u \u2014 nearly the light atom, as the product-over-sum structure demands.' },
      { term: 'zero-point energy', def: 'the $\\tfrac{1}{2}\\hbar\\omega$ floor of the $v = 0$ rung; HCl: 0.185416 eV = 17.89 kJ/mol \u2014 carried by every molecule, refundable to no one.' },
      { term: 'Hermite polynomials', def: 'the polynomial family $H_v(\\xi)$ in which the harmonic wavefunctions terminate \u2014 $H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^2 - 2$; rung $v$ carries $v$ nodes. Named verbatim in the GATE CY syllabus.' },
      { term: 'anharmonicity', def: 'the contraction of the vibrational ladder, second-order in $(v+\\tfrac{1}{2})$; HCl pins $\\tilde{\\nu}_e x_e = 52.82\\ \\mathrm{cm^{-1}}$, so every gap sheds $105.64\\ \\mathrm{cm^{-1}}$ and the fundamental sits at 2885.31 cm⁻¹.' },
      { term: 'Morse potential', def: '$V = D_e(1 - e^{-ax})^2$: the parabola repaired to dissociate \u2014 one shared bottom curvature, an honest stretched side, and a ladder that peaks at $v = 28$ for HCl.' },
      { term: 'rotational constant', def: '$\\tilde{B} = h/8\\pi^2 cI$: the rotor\u2019s energy unit in cm⁻¹; HCl: 10.5934 cm⁻¹ \u2014 the smaller the $\\tilde{B}$, the heavier or longer the rotor.' },
      { term: 'rotational temperature', def: '$\\theta_{rot} = hc\\tilde{B}/k_B$: the scale below which rotation freezes; HCl: 15.24 K, twenty-fold below the room \u2014 the rotor is always hot.' },
      { term: 'isotope shift', def: 'the mass-driven move of every spectral line on isotopic substitution: $\\tilde{B} \\propto 1/\\mu$ and $\\tilde{\\nu} \\propto 1/\\sqrt{\\mu}$ send DCl\u2019s register to 5.4490 and 2145.12 cm⁻¹ on the same 1.2746 \u00c5 bond.' },
    ] },
    { kind: 'formula', name: 'Harmonic vibrational ladder', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\hbar\\omega = \\left(v + \\tfrac{1}{2}\\right)hc\\,\\tilde{\\nu}_e', note: 'equally spaced; the $v = 0$ floor is the ZPE' },
    { kind: 'formula', name: 'Anharmonic (Morse) census', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\tilde{\\nu}_e - \\left(v + \\tfrac{1}{2}\\right)^2\\tilde{\\nu}_e x_e', note: 'every gap contracts by $2\\tilde{\\nu}_e x_e$; HCl: 2990.955 and 52.82 cm⁻¹' },
    { kind: 'formula', name: 'Rotational constant and ladder', latex: 'E_J = \\tilde{B}J(J+1), \\qquad \\tilde{B} = \\frac{h}{8\\pi^2 c I} = \\frac{h}{8\\pi^2 c \\mu r^2}', note: 'lines at $2\\tilde{B}(J+1)$ for $\\Delta J = +1$; HCl: $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}}$' },
    { kind: 'formula', name: 'Characteristic temperature', latex: '\\theta = \\frac{hc\\tilde{\\nu}}{k_B}', note: 'HCl: $\\theta_{rot} = 15.24$ K, $\\theta_{vib} = 4303.7$ K \u2014 the hot/cold verdict in two numbers' },
    { kind: 'formula', name: 'Rotational population census', latex: '\\mathrm{pop}(J) = (2J+1)\\,e^{-\\theta_{rot}J(J+1)/T}', note: 'degeneracy pushes the peak off $J = 0$; HCl: $J = 3$ at 300 K, $J = 1$ at 100 K' },
    { kind: 'formula', name: 'Reduced mass and the isotope laws', latex: '\\mu = \\frac{m_1 m_2}{m_1 + m_2}, \\qquad \\tilde{B} \\propto \\frac{1}{\\mu}, \\qquad \\tilde{\\nu} \\propto \\frac{1}{\\sqrt{\\mu}}', note: 'HCl \u2192 DCl: 0.97959 \u2192 1.90441 u; register moves to 5.4490 and 2145.12 cm⁻¹' },

    /* ---------- the checkpoint quiz ---------- */
    { kind: 'quiz', items: [
      {
        q: 'For HCl on its harmonic curve (ν̃e = 2990.955 cm⁻¹), the energy of the v = 0 level measured from the bottom of the well is',
        options: [
          'exactly zero \u2014 the parabola\u2019s minimum is a stationary equilibrium the molecule can occupy',
          '0.185416 eV \u2014 the zero-point floor, one half of the 0.370831 eV vibrational quantum',
          '0.370831 eV \u2014 the full vibrational spacing is the ground-state energy',
          '0.556247 eV \u2014 that is (3/2)ħω, the v = 1 rung above the minimum',
          '0.185416 kJ/mol \u2014 the same floor quoted in kilojoules per mole',
        ],
        answer: 1,
        explain: 'The ladder is $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$, so the $v = 0$ rung sits at $\\tfrac{1}{2} \\times 0.370831 = 0.185416$ eV \u2014 option 1. Zero belongs to the classical minimum, which no quantum state occupies; 0.370831 eV is the spacing $\\hbar\\omega$, not the floor; 0.556247 eV is the $v = 1$ rung; and option 4 is the unit trap \u2014 the floor per mole is 17.89 kJ/mol, a thousand times the figure quoted there.',
      },
      {
        q: 'The measured 0\u21921 fundamental of HCl is 2885.31 cm⁻¹ while the harmonic register says ħω = 2990.955 cm⁻¹. The honest reading is',
        options: [
          'the measurement is off by 105.64 cm⁻¹ and should be corrected toward ħω',
          'anharmonicity: each gap contracts, and the fundamental sits 2ν̃e·xₑ = 105.64 cm⁻¹ below ħω',
          'the harmonic formula overprices by one quantum, so subtract ħω once from every level',
          'the fundamental should be 2 \u00d7 2990.955 cm⁻¹ because the transition spans two levels',
          'harmonic and anharmonic registers must agree to within 1 cm⁻¹ for a good model',
        ],
        answer: 1,
        explain: 'The anharmonic census $E_v = (v+\\tfrac{1}{2})\\tilde{\\nu}_e - (v+\\tfrac{1}{2})^2\\tilde{\\nu}_e x_e$ gives $E_1 - E_0 = \\tilde{\\nu}_e - 2\\tilde{\\nu}_e x_e = 2990.955 - 105.64 = 2885.31\\ \\mathrm{cm^{-1}}$: the shortfall is real physics, not measurement error. Subtracting a whole quantum confuses the contraction with the spacing; the fundamental spans one transition, not two; and a good model must reproduce the contraction, not average it away \u2014 the other options all dissolve the $2\\tilde{\\nu}_e x_e$ the register pins.',
      },
      {
        q: 'For the rigid rotor of HCl (B̃ = 10.5934 cm⁻¹), the J = 0\u21921 absorption line appears at',
        options: [
          '10.5934 cm⁻¹, because ΔJ = 1 costs one rotational constant',
          '472.0 μm divided by 2, since the line spans two rungs',
          '42.3736 cm⁻¹ \u2014 that is where the J = 1\u21922 transition lands',
          'zero wavenumber, because E\u2080 = 0 means no transition is possible from J = 0',
          '2B̃ = 21.1868 cm⁻¹, i.e. 472.0 μm \u2014 the line rule 2B̃(J+1) at J = 0',
        ],
        answer: 4,
        explain: 'The line rule is $\\Delta E = 2\\tilde{B}(J+1)$: at $J = 0$ that is $2 \\times 10.5934 = 21.1868\\ \\mathrm{cm^{-1}}$, whose wavelength is $1/21.1868$ cm $= 472.0\\ \\mu\\mathrm{m}$ \u2014 option 4. One $\\tilde{B}$ is the $E_1$ rung height, not a transition; 42.3736 cm⁻¹ belongs to $J = 1\\to2$; and $E_0 = 0$ is the floor\u2019s position, not a ban on transitions \u2014 the $0\\to1$ hop is the strongest tooth of the comb.',
      },
      {
        q: 'At 300 K the HCl rotational census peaks at J = 3, while the fraction of molecules with v \u2265 1 is 5.893 \u00d7 10\u207b\u2077. The honest explanation is',
        options: [
          'impossible \u2014 both censuses use the same Boltzmann factor and must agree',
          'a mistake \u2014 rotation and vibration should peak at the same quantum number',
          'evidence that the rotor is effectively colder than the oscillator in the same sample',
          'a sign that rotational levels are more widely spaced than vibrational levels',
          'the temperature ladder at work: θrot = 15.24 K sits far below 300 K while θvib = 4303.7 K towers above it',
        ],
        answer: 4,
        explain: 'Both censuses use the same Boltzmann factor \u2014 what differs is the quantum price each motion charges. $\\theta_{rot} = 15.24$ K makes rotational gaps about a twentieth of $kT$ (cheap \u2014 and the $2J+1$ degeneracy pushes the peak to $J = 3$), while $\\theta_{vib} = 4303.7$ K makes $\\hbar\\omega$ cost $14.344\\,kT$ (unaffordable, hence $5.893 \\times 10^{-7}$). Option 2 inverts the verdict \u2014 the rotor is the hot one; option 3 is backwards \u2014 rotational gaps are the cheap ones; options 0 and 1 reject a comparison the register prices every day.',
      },
      {
        q: 'Replacing \u00b9H by \u00b2H moves the reduced mass from 0.97959 u to 1.90441 u. The DCl registers become',
        options: [
          'B\u0303 = 5.4490 cm⁻¹ (B\u0303 \u221d 1/μ) and ν\u0303 = 2145.12 cm⁻¹ (ν\u0303 \u221d 1/√μ), on the same 1.2746 Å bond',
          'B\u0303 = 21.1868 cm⁻¹ and ν\u0303 = 2990.955 cm⁻¹ \u2014 the register is mass-independent',
          'B\u0303 = 5.4490 cm⁻¹ but ν\u0303 unchanged, since the force constant k is unchanged',
          'ν\u0303 = 2145.12 cm⁻¹ but B\u0303 unchanged, since the bond length is unchanged',
          'both scale as 1/μ, giving ν\u0303 = 1538.5 cm⁻¹ \u2014 the sqrt never enters',
        ],
        answer: 0,
        explain: 'The two scalings are different laws. Fixed stiffness $k = \\mu\\omega^2$ means $\\omega \\propto \\mu^{-1/2}$: factor 0.717203, so $\\tilde{\\nu}(\\mathrm{DCl}) = 2990.955 \\times 0.717203 = 2145.12\\ \\mathrm{cm^{-1}}$. Fixed bond means $I = \\mu r^2$, so $\\tilde{B} \\propto 1/\\mu$: factor 0.51438, and $\\tilde{B}(\\mathrm{DCl}) = 10.5934 \\times 0.51438 = 5.4490\\ \\mathrm{cm^{-1}}$. Option 2 ignores the inertia inside $\\omega$; option 3 ignores the $\\mu$ inside $I$; option 1 forgets the mass entirely; option 4 applies the $1/\\mu$ law to the frequency where the sqrt-mu law rules.',
      },
    ] },

    {
      kind: 'exercises',
      title: 'The oscillator-and-rotor register',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The zero-point floor of HCl is 0.185416 eV. Explain in one sentence why no amount of cooling can remove it, and why that floor is a direct fingerprint of the wave craft.',
              solution: [
                'Sol. Split the claim: a classical oscillator can sit motionless at the well bottom, so a genuine zero-energy ground state would need a wavefunction with no curvature and no width.',
                'Now, the well confines the wave, and a confined wave must bend — the kinetic-energy operator reads that bending as energy.',
                'So, the lowest state carries the curvature of the ground wave itself, priced at exactly half the rung spacing: $E_0 = \\tfrac{1}{2}\\hbar\\omega = 0.185416$ eV.',
                'Hence the floor is unrefundable — it is the uncertainty register of lesson 2.3 wearing a parabola.',
              ],
              answer: 'The confined ground-state wave must bend, and that bending is priced at half a rung: 0.185416 eV, forever',
            },
            {
              q: 'Why does the rotational spectrum of a rigid diatomic collapse to lines equally spaced by $2\\tilde{B}$ in wavenumber, rather than tracking the quadratic growth of the levels themselves?',
              solution: [
                'Sol. Take the level law: $E_J = \\tilde{B}J(J+1)$ in cm⁻¹.',
                'Now, a transition carries one quantum of angular momentum, $\\Delta J = +1$, so the line sits at the difference of neighbouring levels.',
                'Check the difference: $E_{J+1} - E_J = \\tilde{B}[(J+1)(J+2) - J(J+1)] = 2\\tilde{B}(J+1)$.',
                'Hence the lines differ by exactly $2\\tilde{B}$ because differences of a quadratic are linear — the comb is even while the ladder is not.',
              ],
              answer: 'Because the neighbour difference of B̃J(J+1) is 2B̃(J+1) — differences of a quadratic are linear',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Convert the HCl zero-point energy to a molar quantity and confirm the 17.89 kJ/mol register. What consequence does it have for the vibrational population at room temperature?',
              solution: [
                'Sol. Split the conversion: one molecule carries $E_0 = 0.185416$ eV.',
                'Take the mole: $0.185416 \\times 96.485 = 17.89$ kJ/mol.',
                'Now, kT at 300 K is 0.025852 eV, so the first excited rung at 0.556247 eV sits 21.5 kT above the floor.',
                'So, the v ≥ 1 population is $e^{-14.35} = 5.893\\times10^{-7}$ — the spring is vibrationally frozen at room temperature.',
                'Hence the molar floor is a real thermodynamic quantity: 17.89 kJ/mol of energy no rotation of the sample can touch.',
              ],
              answer: 'ZPE = 17.89 kJ/mol; the v ≥ 1 population at 300 K is 5.893e-07 — frozen',
            },
            {
              q: 'For HCl, compute the rotational energy of the J = 3 level in cm⁻¹, and the wavenumber of the J = 3 → 4 absorption line.',
              solution: [
                'Sol. Take the ladder: $E_J = \\tilde{B}J(J+1)$ with $\\tilde{B} = 10.5934$ cm⁻¹.',
                'Now, $E_3 = 10.5934 \\times 3 \\times 4 = 127.1208$ cm⁻¹.',
                'Take the line: $E_4 - E_3 = \\tilde{B}(4 \\times 5 - 3 \\times 4) = \\tilde{B} \\times 8 = 84.7472$ cm⁻¹.',
                'Hence the line lands at 84.7472 cm⁻¹ — four comb steps of 21.1868 above the origin, exactly on the even comb.',
              ],
              answer: 'E(J=3) = 127.1208 cm⁻¹; the J = 3 → 4 line sits at 84.7472 cm⁻¹',
            },
            {
              q: 'The J = 0 → 1 line of HCl is observed at 21.1868 cm⁻¹. Recover the bond length, quoting every constant you use, and state why this is called the round trip.',
              solution: [
                'Sol. Split the craft: the line at $2\\tilde{B}$ gives $\\tilde{B} = 10.5934$ cm⁻¹.',
                'Take the inertia: $I = h/(8\\pi^2 c \\tilde{B}) = 2.6425\\times10^{-47}$ kg m².',
                'Now, the geometry: $I = \\mu r_0^2$ with $\\mu$(HCl) = 0.979593 u = 1.6266×10⁻²⁷ kg.',
                'So, $r_0 = \\sqrt{I/\\mu} = 1.2746$ Å.',
                'Hence the round trip: a wavenumber measured in a microwave cavity returns a bond length to four decimal places — spectroscopy is the chemist’s ruler.',
              ],
              answer: 'B̃ = 10.5934 cm⁻¹ → I = 2.6425e-47 kg m² → r₀ = 1.2746 Å — the round trip closed',
              figures: [
                {
                  caption: 'The round trip: one microwave line through the inertia formula to the bond length',
                  svg: qchemLFigSolRT(),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The harmonic register prices the HCl 0 → 1 line at 2990.955 cm⁻¹, but the measured fundamental is 2885.31 cm⁻¹. Verify 2885.31 from the Morse register and name the shortfall.',
              solution: [
                'Sol. Take the Morse ladder: $E_v = (v+\\tfrac12)\\tilde{\\omega}_e - (v+\\tfrac12)^2\\tilde{\\omega}_e\\tilde{x}_e$ with 2990.955 and 52.82 cm⁻¹.',
                'Now, $E_0 = 1.5 \\times 2990.955 - 0.25 \\times 52.82 = 4473.2275$ cm⁻¹.',
                'So, $E_1 = 2.5 \\times 2990.955 - 2.25 \\times 52.82 = 7358.5425$ cm⁻¹.',
                'Check the difference: $7358.5425 - 4473.2275 = 2885.315 \\approx 2885.31$ cm⁻¹.',
                'Hence the shortfall is the quadratic term — the fundamental undercuts the harmonic price by exactly $2\\tilde{\\omega}_e\\tilde{x}_e = 105.64$ cm⁻¹.',
              ],
              answer: 'The fundamental is 2885.31 cm⁻¹, short of ω̃e by 2ω̃eχe = 105.64 cm⁻¹ — anharmonicity in one line',
            },
            {
              q: 'Compute the vibrational temperature of HCl from ω̃e = 2990.955 cm⁻¹ and use it to explain, in one line, why the 300 K census freezes the spring while the rotor turns.',
              solution: [
                'Sol. Take the definition: $\\theta_{\\mathrm{vib}} = hc\\tilde{\\omega}_e/k_B = 1.43877 \\times 2990.955$.',
                'Now, $\\theta_{\\mathrm{vib}} = 4303.7$ K.',
                'Compare the room: at 300 K the bath holds $300/4303.7 = 0.07$ of the vibrational temperature — Boltzmann suppresses the first rung by $e^{-14.35}$.',
                'Hence the contrast with θ_rot = 15.24 K, far below 300 K: the rotor is hot with many J rungs seeded, the spring is frozen on its zero-point floor.',
              ],
              answer: 'θ_vib = 4303.7 K vs θ_rot = 15.24 K — at 300 K the spring is frozen and the rotor is hot',
            },
            {
              q: 'Predict the fundamental vibrational frequency of DCl from the HCl register, state the scaling law you use, and reconcile it with ω̃e(DCl) = 2145.12 cm⁻¹.',
              solution: [
                'Sol. Split the physics: the force constant is set by the electrons, so it is isotope-independent.',
                'Now, $\\omega = \\sqrt{k/\\mu}$, so $\\tilde{\\omega} \\propto \\mu^{-1/2}$.',
                'Take the masses: $\\mu$(HCl)/$\\mu$(DCl) = 0.979593/1.904410 = 0.514660.',
                'So, the factor is $\\sqrt{0.514660} = 0.717203$, and $\\tilde{\\omega}_e$(DCl) = 2990.955 × 0.717203 = 2145.12 cm⁻¹.',
                'Hence prediction and measurement close the loop — the sqrt-mu law identifies deuterated bands unambiguously.',
              ],
              answer: 'ω̃e(DCl) = 2990.955 × 0.717203 = 2145.12 cm⁻¹ — the sqrt-mu law lands it',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'From ω̃e = 2990.955 cm⁻¹ and μ(HCl) = 0.979593 u, compute the HCl force constant in N/m and say what the value prices physically.',
              solution: [
                'Sol. Take the oscillator register: $\\omega = 2\\pi c\\,\\tilde{\\omega}_e = 2\\pi \\times 2.99792458\\times10^{10} \\times 2.990955\\times10^{5} = 5.6385\\times10^{14}$ rad/s.',
                'Now, the stiffness: $k = \\mu\\omega^2 = (1.6266\\times10^{-27}\\,\\mathrm{kg}) \\times (5.6385\\times10^{14})^2$.',
                'Check the square: $\\omega^2 = 3.1793\\times10^{29}$ s⁻².',
                'So, $k = 517$ N/m.',
                'Hence the physical read: 517 N/m is a stiff chemical spring — a 1 pm stretch stores about a quarter of a kJ/mol, the scale of a real bond’s restoring craft.',
              ],
              answer: 'k = μω² = 517 N/m — a stiff single-bond spring priced from one wavenumber',
            },
            {
              q: 'Compute the classical turning-point amplitude of the HCl v = 0 state, and reconcile the picometre answer with the zero-point energy you already know.',
              solution: [
                'Sol. Take the amplitude craft: at the turning point all the energy is potential, $\\tfrac12 kA^2 = E_0$.',
                'Now, $A = \\sqrt{2E_0/k} = \\sqrt{5.941\\times10^{-20}/517}$ m.',
                'Check the division: $2E_0 = 5.941\\times10^{-20}$ J over 517 N/m gives $1.1490\\times10^{-22}$ m².',
                'So, $A = 1.072\\times10^{-11}$ m = 10.72 pm.',
                'Hence the reconciliation: the same floor read as energy is 0.185416 eV, read as geometry is 10.72 pm — the wave swings a tenth of an ångström around the bond.',
              ],
              answer: 'A(v=0) = 10.72 pm — the zero-point floor seen as geometry instead of energy',
              figures: [
                {
                  caption: 'The v = 0 swing: the 10.72 pm amplitude on the parabola, riding above the true bottom',
                  svg: qchemLFigSolAmp(),
                },
              ],
            },
            {
              q: 'The Morse census prices the HCl dissociation energy at 5.250 eV, but thermochemistry says D_e = 4.618 eV. Diagnose the shortfall honestly and quantify it.',
              solution: [
                'Sol. Take the model number: $\\tilde{\\omega}_e^2/(4\\tilde{\\omega}_e\\tilde{x}_e) = (2990.955)^2/211.28 = 42350$ cm⁻¹ = 5.250 eV.',
                'Now, the measured register: D₀ = 427.8 kJ/mol = 4.433 eV, and $D_e = D_0 + E_0 = 4.433 + 0.185416 = 4.618$ eV.',
                'So, the model overprices by $5.250 - 4.618 = 0.632$ eV — about 61 kJ/mol.',
                'Hence the diagnosis: a two-parameter Morse curve fit to the first rungs cannot know the real well’s far wall — higher-order anharmonicities bend the approach to dissociation, and the census quotes its optimism honestly.',
              ],
              answer: 'The Morse estimate overprices D_e by 0.632 eV — a two-parameter well cannot know its own far wall',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the hot-rotor/frozen-spring census at 300 K: θ_rot, θ_vib, the most-populated J, and the v ≥ 1 population — then state the design lesson for microwave versus infrared spectroscopy of room-temperature gases.',
              solution: [
                'Sol. Take the temperatures: θ_rot = 1.43877 × 10.5934 = 15.24 K; θ_vib = 1.43877 × 2990.955 = 4303.7 K.',
                'Now, the rotor census: the population $(2J+1)e^{-\\theta_{\\mathrm{rot}}\\text{-scaled ladder}/T}$ peaks at J = 3 at 300 K (and at J = 1 at 100 K) — many rungs live.',
                'Check the spring: $e^{-\\hbar\\omega/kT} = e^{-14.35}$, so the v ≥ 1 share is $5.893\\times10^{-7}$ — the ground rung owns the molecule.',
                'So, the design lesson: microwave spectra of room-temperature gases are rich with populated lines, while infrared vibrational spectra are ground-state absorption unless the sample is heated.',
                'Hence the two instruments read the same bond at two different temperatures of excitation — the census is the syllabus line priced.',
              ],
              answer: 'θ_rot = 15.24 K with J_max = 3; θ_vib = 4303.7 K with v ≥ 1 share 5.893e-07 — microwave reads a hot comb, infrared reads a frozen floor',
              figures: [
                {
                  caption: 'The contrast panel: the rotor comb seeded to J = 3 against the oscillator pinned on v = 0',
                  svg: qchemLFigSolContrast(),
                },
              ],
            },
            {
              q: 'A rotational spectrum of a pure HCl sample shows one comb with B̃ = 10.5934 cm⁻¹ and a second, weaker comb with B̃ = 5.4490 cm⁻¹. Identify the second carrier quantitatively and explain the weaker intensity.',
              solution: [
                'Sol. Split the clue: $\\tilde{B} \\propto 1/\\mu$ at fixed bond length.',
                'Now, the ratio: $10.5934/5.4490 = 1.9440$, so the carrier’s reduced mass is 1.9440 times HCl’s.',
                'Take the isotope: replacing H (1.007825 u) by D (2.014102 u) moves μ from 0.979593 u to 1.904410 u — a factor 1.9440. Identified: DCl.',
                'Check the bond: the same scaling back through $r_0 = \\sqrt{I/\\mu}$ returns 1.2746 Å — the isotope rides one bond.',
                'Hence the weaker intensity: natural deuterium is only about 0.016 % of hydrogen, so the DCl comb rides at isotope abundance — the spacing identifies the mass, the intensity prices the census.',
              ],
              answer: 'The weak comb is DCl: μ ratio 1.9440 → B̃ = 5.4490 cm⁻¹ on the same 1.2746 Å bond, dimmed by deuterium’s natural abundance',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Derive the Morse-model dissociation census for HCl: show that E_v turns over at v = 28, quote the model D_e, and explain how two spectroscopic constants price the whole well.',
              solution: [
                'Sol. Take the ladder with the census constants: $E_v = (v+\\tfrac12) \\times 2990.955 - (v+\\tfrac12)^2 \\times 52.82$ cm⁻¹.',
                'Now, treat $E_v$ as a parabola in $x = v + \\tfrac12$: it peaks where $\\tilde{\\omega}_e - 2x\\,\\tilde{\\omega}_e\\tilde{x}_e = 0$, that is $x = 2990.955/105.64 = 28.31$.',
                'So, the last bound level is the integer just below the peak: v = 28.',
                'Check the peak height: $\\tilde{\\omega}_e^2/(4\\tilde{\\omega}_e\\tilde{x}_e) = 42350$ cm⁻¹ = 5.250 eV.',
                'Hence the census: two constants (ω̃e and ω̃eχe) price the whole ladder, its turnover, and the well depth — with the honest 0.632 eV optimism already diagnosed.',
              ],
              answer: 'E_v peaks at v = 28; D_e(model) = 42350 cm⁻¹ = 5.250 eV — a two-constant census of the whole well',
            },
            {
              q: 'Research craft: a hypothetical carrier has the same bond as HCl but double the reduced mass. Quantify what happens to B̃, to the 0 → 1 rotational line spacing, and to ω̃, and identify which register an astronomer would use to detect the change.',
              solution: [
                'Sol. Take the three laws at fixed bond: $I = \\mu r^2$ doubles; $\\tilde{B} \\propto 1/I$ halves; $\\omega \\propto \\mu^{-1/2}$ shrinks by $\\sqrt{2}$.',
                'Now, quantify: $\\tilde{B} \\to 5.2967$ cm⁻¹; the 0 → 1 line at $2\\tilde{B}$ moves from 21.1868 to 10.5934 cm⁻¹ — deeper into the microwave; $\\tilde{\\omega} \\to 0.7071\\,\\tilde{\\omega}$.',
                'Check against the real register: the known isotope pairs (HCl/DCl) show exactly these two scalings — the comb by the mass ratio, the spring by its square root.',
                'So, the astronomer’s tool is the rotational comb: the halved B̃ moves the lines by clean factors of two, an unambiguous fingerprint of the heavier carrier.',
                'Hence the lesson closes on itself: one bond, two registers, every mass change priced by 1/μ and 1/√μ.',
              ],
              answer: 'B̃ and the 0 → 1 spacing halve (1/μ law); ω̃ shrinks by 0.7071 (1/√μ law); the microwave comb is the detector',
            },
          ],
        },
      ],
    },
  ],
}

/* ==================================================================
 * seat M — lesson 3.4 "The Tunnelling Craft"
 * Quantum Chemistry ch.3 'The Schrodinger Craft and the Model Systems'
 * (EXAM-GAP LANE RUN 40, rotation slot 10). Prereqs: lesson 3.1
 * 'qchem-the-box-solved' (the infinite box) and chapter 2's
 * 'qchem-postulates-read'. The GATE CY 2026 syllabus prices this line
 * verbatim — 'infinite and finite square wells; concept of tunnelling' —
 * and this lesson is the chapter's barrier-craft seat: the finite well,
 * the evanescent exponential, the transmission coefficient, the Gamow
 * exponent, alpha decay, ammonia inversion and the STM.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch03-wip/pin_check_qchem3.py (GREEN 266/266 across
 * the six seats; the seat-M register lives in its SEAT 4 block) and is
 * recomputed by the engine docs/research/qchem-ch03-wip/v-qchem304.ts.
 * Official ground that fires the register: the GATE CY 2026 syllabus
 * 'Structure' lines (re-verified verbatim), the CSIR-NET chemical-sciences
 * syllabus, NIST CODATA-2018 constants, the LibreTexts/Rioux ammonia
 * register, and the CERN Ra-226 chain register. LAW: ENGINE WINS OVER
 * PROSE — no number outside the register. STUDY-NEVER-REPRODUCE absolute:
 * every figure, Illustration, quiz item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton -> figures -> prose -> quiz -> exercises,
 * engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat M palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const cM = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, axes
  green: '#16a34a', // green — structure strokes, quantum side
  teal: '#0d9488', // teal — secondary accents, tails
  amber: '#d97706', // amber — connectors, ticks, markers
  orange: '#ea580c', // orange — highlights, key values
  red: '#dc2626', // red — refusal, the classical path, barriers
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — barrier fills, glow
  mint: '#5eead4', // mint — transmitted-wave fills
  white: '#ffffff',
}
const fM = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rM = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemM SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemMTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cM.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cM.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rM(x)}" y="${rM(y)}" font-family="${fM}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemMLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cM.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rM(x1)}" y1="${rM(y1)}" x2="${rM(x2)}" y2="${rM(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemMDot = (x: number, y: number, color = cM.ink, r = 3.5): string =>
  `<circle cx="${rM(x)}" cy="${rM(y)}" r="${r}" fill="${color}"/>`

const qchemMRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rM(x)}" y="${rM(y)}" width="${rM(w)}" height="${rM(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemMArrow = (x1: number, y1: number, x2: number, y2: number, color = cM.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemMLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rM(x2)},${rM(y2)} ${rM(bx + px * 4.5)},${rM(by + py * 4.5)} ${rM(bx - px * 4.5)},${rM(by - py * 4.5)}" fill="${color}"/>`
}

const qchemMPoly = (pts: [number, number][], color = cM.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${rM(p[0])},${rM(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemMSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemMPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${cM.amberPanel}" stroke="${cM.ink}" stroke-width="1.5"/>` + qchemMTxt(cx, y + size + 4, s, size, cM.ink, 'middle', '700')
}

/* the pinned physics for seat M's figures (mirrors the engine ledger) */
const KAPPA_4EV = 1.0244e10 // m^-1, the 4 eV work-function register
const DELTA_4EV_A = 0.976 // Å, 1/kappa
const T_PER_A = 0.1286 // transmission per extra 1 Å
const KAPPA_1EV_NM = 5.122 // nm^-1, the 1 eV below 2 eV register

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the rectangular barrier with evanescent tails, 0.976 A marked */
const qchemMFig1 = (): string => {
  const p: string[] = []
  const xL = 150, xR = 430, yBase = 300, yTop = 110 // barrier geometry
  // region fills: allowed | barrier | allowed
  p.push(qchemMRect(40, 96, xL - 40, yBase - 96, cM.white, cM.mid, 1.2))
  p.push(qchemMRect(xL, 96, xR - xL, yBase - 96, cM.gold, cM.red, 2))
  p.push(qchemMRect(xR, 96, 240, yBase - 96, cM.white, cM.mid, 1.2))
  // axes
  p.push(qchemMArrow(40, yBase, 660, yBase, cM.ink, 2))
  p.push(qchemMArrow(40, yBase, 40, 60, cM.ink, 2))
  p.push(qchemMTxt(652, yBase + 16, 'x', 12, cM.ink, 'middle'))
  p.push(qchemMTxt(52, 66, 'V(x), E', 12, cM.ink, 'middle'))
  // barrier height labels
  p.push(qchemMTxt((xL + xR) / 2, 90, 'V₀ — the barrier', 12.5, cM.red, 'middle', '700'))
  p.push(qchemMTxt((xL + xR) / 2, 108, 'width a', 11, cM.red, 'middle'))
  // energy line of the incoming electron
  const yE = 232
  p.push(qchemMLine(40, yE, 650, yE, cM.teal, 2.2, '8 5'))
  p.push(qchemMTxt(90, yE + 16, 'E of the electron', 11.5, cM.teal, 'start', '700'))
  // evanescent tails drawn directly: from the E line up into each barrier edge
  const tailL: [number, number][] = []
  for (let i = 0; i <= 55; i++) {
    const x = xL - i * 2.2
    const t = Math.exp(-i * 0.16)
    tailL.push([x, 118 + (yE - 118) * t])
  }
  const tailR: [number, number][] = []
  for (let i = 0; i <= 55; i++) {
    const x = xR + i * 2.2
    const t = Math.exp(-i * 0.16)
    tailR.push([x, 118 + (yE - 118) * t])
  }
  p.push(qchemMPoly(tailL, cM.orange, 2.6))
  p.push(qchemMPoly(tailR, cM.orange, 2.6))
  p.push(qchemMDot(xL, 118, cM.orange, 3.5), qchemMDot(xR, 118, cM.orange, 3.5))
  p.push(qchemMTxt(xL - 12, 106, 'evanescent tail', 11, cM.orange, 'end', '700'))
  p.push(qchemMTxt(xR + 12, 106, 'evanescent tail', 11, cM.orange, 'start', '700'))
  // decay-length callout on the right tail
  p.push(qchemMLine(xR + 2.2 * 44.4, 118 + (yE - 118) * Math.exp(-44.4 * 0.16), xR + 2.2 * 44.4, yE, cM.mid, 1.4, '4 3'))
  p.push(qchemMTxt(xR + 106, 170, 'falls 1/e per 0.976 Å', 11, cM.orange, 'start', '700'))
  p.push(qchemMTxt(668, 186, '(κ = 1.0244e10 m⁻¹) — extinct within a few Å', 10.5, cM.mid, 'end'))
  // incident / reflected / transmitted arrows
  p.push(qchemMArrow(52, yE + 26, 140, yE + 26, cM.teal, 2.4))
  p.push(qchemMTxt(88, yE + 44, 'incident ψ — oscillating', 10.5, cM.teal, 'middle'))
  p.push(qchemMArrow(140, yE + 58, 62, yE + 58, cM.amber, 2.2))
  p.push(qchemMTxt(104, yE + 76, 'reflected', 10.5, cM.amber, 'middle'))
  p.push(qchemMArrow(436, yE + 26, 620, yE + 26, cM.green, 2.4))
  p.push(qchemMTxt(528, yE + 44, 'transmitted — smaller but alive', 10.5, cM.green, 'middle'))
  // width bracket
  p.push(qchemMLine(xL, 316, xR, 316, cM.ink, 1.6))
  p.push(qchemMLine(xL, 310, xL, 322, cM.ink, 1.6), qchemMLine(xR, 310, xR, 322, cM.ink, 1.6))
  p.push(qchemMTxt((xL + xR) / 2, 334, 'a — the forbidden stretch', 11.5, cM.ink, 'middle', '700'))
  p.push(qchemMPill(345, 366, 'classical law: V above E means never — quantum law: exp(−2κa) means maybe', 12))
  return qchemMSvg(680, 392, 'The rectangular barrier with evanescent tails: a barrier of height V0 and width a standing above the electron energy E, an exponential tail leaking into the forbidden region on each side and falling to 1/e of its edge value in 0.976 Å for the 4 eV work-function register with kappa 1.0244e10 per metre, incident and reflected waves on the left and a weakened transmitted wave on the right.', p)
}

/* Fig 2 — the Coulomb barrier of alpha decay: 34.20 MeV top vs the 4.784 MeV alpha */
const qchemMFig2 = (): string => {
  const p: string[] = []
  const x0 = 66, xEnd = 640, yBase = 296, yTopPx = 84, Vmax = 40 // V scale 0..40 MeV
  const rToX = (r: number): number => x0 + (r / 70) * (xEnd - x0)
  const vToY = (V: number): number => yBase - (V / Vmax) * (yBase - yTopPx)
  // axes
  p.push(qchemMArrow(x0, yBase, xEnd + 12, yBase, cM.ink, 2))
  p.push(qchemMArrow(x0, yBase, x0, yTopPx - 18, cM.ink, 2))
  p.push(qchemMTxt(xEnd + 6, yBase + 16, 'r (fm)', 12, cM.ink, 'middle'))
  p.push(qchemMTxt(x0 + 6, yTopPx - 24, 'V (MeV)', 12, cM.ink, 'middle'))
  for (const V of [10, 20, 30]) {
    p.push(qchemMLine(x0, vToY(V), xEnd, vToY(V), cM.mid, 1, '3 4'))
    p.push(qchemMTxt(x0 - 4, vToY(V) + 4, `${V}`, 10, cM.mid, 'end'))
  }
  // the daughter nucleus (Rn-222) drawn as a disc left of R
  p.push(`<circle cx="${rToX(3.2)}" cy="${yBase - 10}" r="34" fill="${cM.mint}" opacity="0.35"/>`)
  p.push(`<circle cx="${rToX(3.2)}" cy="${yBase - 10}" r="34" fill="none" stroke="${cM.teal}" stroke-width="2"/>`)
  p.push(qchemMTxt(rToX(3.2), yBase - 13, 'Rn-222', 10.5, cM.tealInk, 'middle', '700'))
  // the Coulomb tail V(r) = 247.67/r from R to 70 fm
  const curve: [number, number][] = []
  for (let i = 0; i <= 130; i++) {
    const r = 7.24 + (i * (70 - 7.24)) / 130
    curve.push([rToX(r), vToY(247.673 / r)])
  }
  p.push(qchemMPoly(curve, cM.red, 2.8))
  // the well floor inside the nucleus (schematic)
  p.push(qchemMPoly([[x0 + 4, yBase - 6], [rToX(6.4), yBase - 6], [rToX(7.24), vToY(34.2)]], cM.red, 2.2))
  // barrier top marker
  p.push(qchemMDot(rToX(7.24), vToY(34.2), cM.red, 4))
  p.push(qchemMLine(rToX(7.24), vToY(34.2), rToX(7.24), yBase, cM.mid, 1.4, '4 3'))
  p.push(qchemMTxt(rToX(7.24) + 6, 74, 'barrier top V(R) = 34.20 MeV', 11.5, cM.red, 'start', '700'))
  p.push(qchemMTxt(rToX(7.24) + 6, 92, 'at R = 7.24 fm (1.2 × 222 to the 1/3)', 10.5, cM.mid, 'start'))
  // the alpha energy line and the two turning points
  const yE = vToY(4.784)
  p.push(qchemMLine(x0, yE, xEnd, yE, cM.teal, 2.2, '8 5'))
  p.push(qchemMTxt(112, yE - 18, 'the alpha: E = 4.784 MeV', 11.5, cM.teal, 'start', '700'))
  p.push(qchemMDot(rToX(7.24), yE, cM.teal, 4), qchemMDot(rToX(51.8), yE, cM.teal, 4))
  p.push(qchemMTxt(rToX(7.24), yBase + 16, 'R = 7.24 fm', 11, cM.tealInk, 'middle', '700'))
  p.push(qchemMTxt(rToX(51.8), yBase + 16, 'b = 51.8 fm', 11, cM.tealInk, 'middle', '700'))
  // the forbidden stretch shading between R and b
  p.push(`<rect x="${rToX(7.24)}" y="${vToY(4.784)}" width="${rToX(51.8) - rToX(7.24)}" height="${yBase - vToY(4.784)}" fill="${cM.amberPanel}" opacity="0.55"/>`)
  p.push(qchemMTxt((rToX(7.24) + rToX(51.8)) / 2, yBase - 14, 'the stretch R → b: no classical road', 11, cM.orange, 'middle', '700'))
  // the G-craft label
  p.push(qchemMPill(340, 366, 'the wall is 7.1x the projectile: only exp(−G/2) gets across — G = 155.75 for Ra-226', 12))
  p.push(qchemMTxt(340, 342, 'V(r) = 2 × 86 × 1.44 / r MeV·fm — the Coulomb hill, quoted to 2 decimals', 10.5, cM.mid, 'middle'))
  return qchemMSvg(680, 396, 'The Coulomb barrier for the alpha decay of Ra-226: the daughter Rn-222 disc of radius 7.24 fm, the barrier rising to 34.20 MeV at the nuclear surface and falling along 2 times 86 times 1.44 divided by r, the alpha energy line at 4.784 MeV cutting the curve at the inner turning point R and the outer turning point b at 51.8 fm, with the amber forbidden stretch between them.', p)
}

/* Fig 3 — the ammonia inversion double well and the 0.7933 per-cm splitting */
const qchemMFig3 = (): string => {
  const p: string[] = []
  const xC = 340, yBase = 320, yTop = 78 // barrier top
  // the double-well potential V(q) proportional to (q^2 - 1)^2, q in -1.6..1.6
  const well: [number, number][] = []
  for (let i = 0; i <= 160; i++) {
    const q = -1.62 + (i * 3.24) / 160
    const V = (q * q - 1) * (q * q - 1)
    well.push([xC + q * 150, yTop + (V / 4.6) * (yBase - yTop)])
  }
  p.push(qchemMPoly(well, cM.red, 2.8))
  // axes
  p.push(qchemMArrow(xC - 252, yBase, xC + 252, yBase, cM.ink, 2))
  p.push(qchemMArrow(xC, yBase, xC, 52, cM.ink, 2))
  p.push(qchemMTxt(xC + 240, yBase + 18, 'the umbrella bend q', 11.5, cM.ink, 'middle'))
  p.push(qchemMTxt(xC + 14, 58, 'V(q)', 12, cM.ink, 'middle'))
  // barrier top label
  p.push(qchemMTxt(xC, 70, 'the inversion barrier — 2020 cm⁻¹ = 24.15 kJ/mol', 11.5, cM.red, 'middle', '700'))
  // the two umbrella sketches: N up / N down
  const umb = (x: number, y: number, up: boolean): string => {
    const tip = up ? y - 22 : y + 22
    return qchemMPoly([[x - 26, y + 12], [x, tip], [x + 26, y + 12]], cM.teal, 2.4) +
      qchemMDot(x, tip, cM.orange, 5) +
      qchemMDot(x - 26, y + 12, cM.teal, 3) + qchemMDot(x + 26, y + 12, cM.teal, 3) + qchemMDot(x, y + 12, cM.teal, 3)
  }
  p.push(umb(xC - 150, 262, false))
  p.push(umb(xC + 150, 262, true))
  p.push(qchemMTxt(xC - 150, 298, 'N below: one umbrella', 10.5, cM.tealInk, 'middle'))
  p.push(qchemMTxt(xC + 150, 298, 'N above: the other', 10.5, cM.tealInk, 'middle'))
  // the doublet: two rungs in each well, split magnified for visibility
  const yS = 236, yA = 252
  p.push(qchemMLine(xC - 96, yS, xC - 44, yS, cM.green, 3))
  p.push(qchemMLine(xC - 96, yA, xC - 44, yA, cM.green, 3))
  p.push(qchemMLine(xC + 44, yS, xC + 96, yS, cM.green, 3))
  p.push(qchemMLine(xC + 44, yA, xC + 96, yA, cM.green, 3))
  p.push(qchemMTxt(xC - 122, yS + 4, 'ψ_s', 11, cM.ink, 'end', '700'))
  p.push(qchemMTxt(xC - 122, yA + 4, 'ψ_a', 11, cM.ink, 'end', '700'))
  p.push(qchemMTxt(xC + 122, yS + 4, 'ψ_s', 11, cM.ink, 'start', '700'))
  p.push(qchemMTxt(xC + 122, yA + 4, 'ψ_a', 11, cM.ink, 'start', '700'))
  // the splitting arrow (magnified honesty)
  p.push(qchemMArrow(xC - 30, yA - 4, xC - 30, yS + 4, cM.orange, 2.2))
  p.push(qchemMTxt(xC - 36, 210, 'the splitting: 0.7933 cm⁻¹', 11, cM.orange, 'end', '700'))
  p.push(qchemMTxt(xC - 36, 226, 'drawn thousands of times too big to see', 9.5, cM.mid, 'end'))
  // the flip arrow across the barrier top
  p.push(qchemMArrow(xC - 100, 130, xC + 100, 130, cM.amber, 2.4))
  p.push(qchemMTxt(xC, 120, 'the flip — through the wall, not over it', 11, cM.amber, 'middle', '700'))
  p.push(qchemMPill(340, 361, 'tunnelling clock: 23.79 GHz = 9.84e-05 eV — classical bend clock: 1197x faster', 12))
  return qchemMSvg(680, 384, 'The ammonia inversion double well: the umbrella-bend potential with two wells for nitrogen below and above the hydrogen plane, a barrier of 2020 per cm (24.15 kJ per mole) at the planar top, the symmetric and antisymmetric doublet rungs in the wells whose splitting of 0.7933 per cm is drawn magnified about a thousand times for visibility, and the flip arrow that crosses the wall rather than climbing it.', p)
}

/* Fig 4 — the Geiger-Nuttall line: the three chain nuclides on one line in 1/sqrt(E) */
const qchemMFig4 = (): string => {
  const p: string[] = []
  const x0 = 96, xEnd = 600, yBase = 292, yTopPx = 74
  // x: 1/sqrt(E) from 0.33 to 0.49 ; y: ln(T-half in s) from -12 to 28
  const xToPx = (x: number): number => x0 + ((x - 0.33) / 0.16) * (xEnd - x0)
  const yToPx = (y: number): number => yBase - ((y + 12) / 40) * (yBase - yTopPx)
  // axes + gridlines
  p.push(qchemMArrow(x0, yBase, xEnd + 12, yBase, cM.ink, 2))
  p.push(qchemMArrow(x0, yBase, x0, yTopPx - 16, cM.ink, 2))
  p.push(qchemMTxt(xEnd, yBase + 18, '1 / sqrt(E_alpha)  (MeV)^(−1/2)', 11.5, cM.ink, 'middle'))
  p.push(qchemMTxt(x0 + 10, yTopPx - 22, 'ln T½ (s)', 11.5, cM.ink, 'middle'))
  for (const yv of [20, 10, 0, -10]) {
    p.push(qchemMLine(x0, yToPx(yv), xEnd, yToPx(yv), cM.mid, 1, '3 4'))
    p.push(qchemMTxt(x0 - 6, yToPx(yv) + 4, `${yv}`, 10, cM.mid, 'end'))
  }
  // the two GN legs through the three nuclides (honest points)
  const pts: Array<[number, number, string, string]> = [
    [0.4573, 24.65, 'Ra-226', '1600 y'],
    [0.4043, 5.23, 'Po-218', '3.10 min'],
    [0.3573, -8.71, 'Po-214', '164.3 μs'],
  ]
  p.push(qchemMLine(xToPx(pts[0][0]), yToPx(pts[0][1]), xToPx(pts[1][0]), yToPx(pts[1][1]), cM.green, 2.6))
  p.push(qchemMLine(xToPx(pts[1][0]), yToPx(pts[1][1]), xToPx(pts[2][0]), yToPx(pts[2][1]), cM.green, 2.6, ''))
  for (const [x, y, name, life] of pts) {
    p.push(qchemMDot(xToPx(x), yToPx(y), cM.orange, 5))
    p.push(qchemMTxt(xToPx(x) + 10, yToPx(y) - 8, `${name}`, 11.5, cM.ink, 'start', '700'))
    p.push(qchemMTxt(xToPx(x) + 10, yToPx(y) + 8, `${life}`, 10.5, cM.tealInk, 'start'))
    p.push(qchemMTxt(xToPx(x), yBase + 16, x === pts[0][0] ? '0.457' : x === pts[1][0] ? '0.404' : '0.357', 10, cM.mid, 'middle'))
  }
  // the E labels
  p.push(qchemMTxt(xToPx(pts[0][0]) - 10, yToPx(pts[0][1]) + 22, '4.784 MeV', 10, cM.mid, 'end'))
  p.push(qchemMTxt(xToPx(pts[1][0]) - 10, yToPx(pts[1][1]) + 22, '6.115 MeV', 10, cM.mid, 'end'))
  p.push(qchemMTxt(xToPx(pts[2][0]) + 10, yToPx(pts[2][1]) - 22, '7.833 MeV', 10, cM.mid, 'start'))
  // slope badges
  p.push(qchemMTxt((xToPx(pts[0][0]) + xToPx(pts[1][0])) / 2 + 40, 150, 'slope leg 1: 280.5', 11, cM.green, 'middle', '700'))
  p.push(qchemMTxt((xToPx(pts[1][0]) + xToPx(pts[2][0])) / 2 + 46, 240, 'slope leg 2: 393.8', 11, cM.green, 'middle', '700'))
  p.push(qchemMPill(330, 356, 'ln T½ falls linearly in 1/sqrt(E) — higher alpha energy, exponentially faster decay', 12))
  return qchemMSvg(680, 384, 'The Geiger-Nuttall line for the Ra-226 chain: logarithm of the half-life in seconds plotted against the inverse square root of the alpha energy, with Ra-226 at 0.457 and 1600 years, Po-218 at 0.404 and 3.10 minutes, Po-214 at 0.357 and 164.3 microseconds, joined by two legs of slope 280.5 and 393.8 — the same order, with the daughter-charge correction riding as the residual.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (Cengage-chain companions, one per exercise)        */
/* ------------------------------------------------------------------ */

/* Sol Fig 1 — the STM gap with its decay tails */
const qchemMSol1 = (): string => {
  const p: string[] = []
  // sample surface with atoms
  p.push(qchemMRect(60, 250, 560, 34, cM.amberPanel, cM.ink, 1.8))
  for (const ax of [130, 250, 370, 490]) p.push(`<circle cx="${ax}" cy="250" r="13" fill="${cM.gold}" stroke="${cM.ink}" stroke-width="1.6"/>`)
  p.push(qchemMTxt(110, 302, 'the sample — atoms as hills', 10.5, cM.tealInk, 'start'))
  // the tip
  p.push(`<polygon points="345,96 355,96 350,190 340,190" fill="${cM.orangePanel}" stroke="${cM.ink}" stroke-width="1.8"/>`)
  p.push(`<polygon points="348,86 352,86 350,102 348,102" fill="${cM.red}"/>`)
  p.push(qchemMTxt(390, 92, 'the tip — one wire, one atom wide', 10.5, cM.ink, 'start'))
  // the gap with decay tails
  p.push(qchemMLine(300, 190, 300, 236, cM.mid, 1.4, '3 3'))
  p.push(qchemMTxt(262, 216, 'gap a ≈ 1 Å', 11, cM.red, 'end', '700'))
  const tailL: [number, number][] = []
  for (let i = 0; i <= 44; i++) {
    const y = 190 + i * 1.05
    const t = Math.exp(-i * 0.13)
    tailL.push([350 - (350 - 306) * t, y])
  }
  p.push(qchemMPoly(tailL, cM.orange, 2.4))
  p.push(qchemMTxt(210, 128, 'ψ decays across the gap', 10.5, cM.orange, 'middle', '700'))
  p.push(qchemMTxt(210, 144, '1/e per 0.976 Å', 10, cM.mid, 'middle'))
  // the law pill
  p.push(qchemMPill(340, 336, 'I ∝ exp(−2κa): T per Å = 0.1286 — each extra Å cuts the current 7.78x', 12))
  return qchemMSvg(680, 366, 'The STM gap with its decay tails: a one-atom-wide tip a about 1 Å above a sample surface drawn with atoms as hills, the evanescent wave decaying across the vacuum gap at one e-fold per 0.976 Å, and the exponential current law with transmission 0.1286 per angstrom and a 7.78-fold cut for each extra angstrom.', p)
}

/* Sol Fig 2 — the Gamow-exponent comparison bars */
const qchemMSol2 = (): string => {
  const p: string[] = []
  const yBase = 288, yTopPx = 64, Gmax = 170
  const gToY = (G: number): number => yBase - (G / Gmax) * (yBase - yTopPx)
  p.push(qchemMLine(70, yBase, 620, yBase, cM.ink, 2))
  p.push(qchemMTxt(616, yBase + 18, 'G = 2π Z_d Z_alpha alpha c/v', 11, cM.ink, 'middle'))
  const bars: Array<[number, string, string, string]> = [
    [155.75, 'Ra-226', '1600 y', cM.red],
    [134.48, 'Po-218', '3.10 min', cM.orange],
    [115.99, 'Po-214', '164.3 μs', cM.amber],
  ]
  const xs = [150, 330, 510], bw = 110
  bars.forEach(([G, name, life, col], i) => {
    p.push(qchemMRect(xs[i], gToY(G), bw, yBase - gToY(G), col, cM.ink, 1.8))
    p.push(qchemMTxt(xs[i] + bw / 2, gToY(G) - 12, `G = ${G.toFixed(2)}`, 11.5, cM.ink, 'middle', '700'))
    p.push(qchemMTxt(xs[i] + bw / 2, yBase + 18, `${name}`, 11.5, cM.tealInk, 'middle', '700'))
    p.push(qchemMTxt(xs[i] + bw / 2, yBase + 34, `${life}`, 10.5, cM.mid, 'middle'))
  })
  // the delta-G bracket from Ra top to Po-214 top
  p.push(qchemMLine(xs[0] + bw, gToY(155.75) + 10, xs[2], gToY(155.75) + 10, cM.mid, 1.3, '3 3'))
  p.push(qchemMLine(xs[0] + bw, gToY(115.99) + 10, xs[2], gToY(115.99) + 10, cM.mid, 1.3, '3 3'))
  p.push(qchemMArrow(xs[2] + 6, gToY(155.75) + 10, xs[2] + 6, gToY(115.99) + 10, cM.teal, 2))
  p.push(qchemMTxt(xs[2] + 14, (gToY(155.75) + gToY(115.99)) / 2 + 22, 'ΔG = 39.76', 11, cM.teal, 'start', '700'))
  p.push(qchemMPill(340, 344, 'exp(ΔG) = 1.689e17 naive vs 3.073e14 observed — the naive model overprices ~550x', 12))
  return qchemMSvg(680, 372, 'The Gamow-exponent comparison bars for the Ra-226 chain: G equals 155.75 for Ra-226 with half-life 1600 years, 134.48 for Po-218 with 3.10 minutes and 115.99 for Po-214 with 164.3 microseconds, with the delta-G bracket of 39.76 marking the Ra-226 to Po-214 gap that the naive model converts to 1.689e17 against the observed 3.073e14, an overprice of about 550.', p)
}

/* Sol Fig 3 — the chain timeline: 1600 y -> 3.10 min   -> 164.3 microseconds */
const qchemMSol3 = (): string => {
  const p: string[] = []
  const y = 170
  p.push(qchemMArrow(60, y, 640, y, cM.ink, 2.4))
  p.push(qchemMTxt(350, y - 58, 'the Ra-226 chain census — three clocks, one exponential law', 12.5, cM.ink, 'middle', '700'))
  const stations: Array<[number, string, string, string, string]> = [
    [130, 'Ra-226', '→ Rn-222', '4.784 MeV', '1600 y'],
    [350, 'Po-218', '→ Po-214', '6.115 MeV', '3.10 min'],
    [570, 'Po-214', '→ Pb-210', '7.833 MeV', '164.3 μs'],
  ]
  for (const [x, name, edge, En, life] of stations) {
    p.push(`<circle cx="${x}" cy="${y}" r="26" fill="${cM.orangePanel}" stroke="${cM.ink}" stroke-width="1.8"/>`)
    p.push(qchemMTxt(x, y + 5, name, 11.5, cM.ink, 'middle', '700'))
    p.push(qchemMTxt(x, y + 52, edge, 10.5, cM.tealInk, 'middle'))
    p.push(qchemMTxt(x, y + 68, `${En}`, 10.5, cM.mid, 'middle'))
    p.push(qchemMTxt(x, y - 40, life, 13, cM.red, 'middle', '700'))
  }
  p.push(qchemMTxt(240, y + 108, 'each stage buys ~1 MeV of alpha energy', 10.5, cM.mid, 'middle'))
  p.push(qchemMTxt(460, y + 108, 'and cuts the clock by orders of magnitude', 10.5, cM.mid, 'middle'))
  p.push(qchemMPill(350, 322, 'Ra-226 / Po-214 = 5.05e10 s / 1.643e-4 s = 3.073e14 — fourteen orders in three nuclides', 12))
  return qchemMSvg(680, 356, 'The chain timeline for the Ra-226 family: three stations Ra-226 decaying to Rn-222 with a 4.784 MeV alpha and half-life 1600 years, Po-218 decaying to Po-214 with 6.115 MeV and 3.10 minutes, and Po-214 decaying to Pb-210 with 7.833 MeV and 164.3 microseconds, with the observed Ra-226 to Po-214 half-life ratio 3.073e14 printed below.', p)
}

export const lessonQchemM: Lesson = {
  id: 'qchem-tunnelling-craft',
  number: '3.4',
  title: 'The Tunnelling Craft',
  concepts: ['finite square well', 'barrier penetration', 'evanescent wave', 'transmission coefficient', 'Gamow factor', 'alpha decay', 'ammonia inversion', 'scanning tunnelling microscope'],
  objectives: [
    'Solve the finite square well and the barrier problem by matching waves at the edges, and name the evanescent exponential that lives in every classically forbidden region',
    'Compute kappa = sqrt(2m(V0 − E))/hbar and the transmission coefficient T for rectangular barriers at engine-pinned values, including the 2.8390e-04 Illustration',
    'Price alpha decay with the Coulomb barrier top, the Gamow exponent G = 2π Z_d Z_alpha alpha c/v, and the Geiger–Nuttall line — and tell the naive-model honesty honestly',
    'Explain the ammonia inversion double well: the 0.7933 cm⁻¹ splitting, the 23.79 GHz tunnelling clock and the 1197x ratio to the classical bend',
    'Apply the exponential-craft law — 7.78x per Å — to the scanning tunnelling microscope and to every exam question that prices tunnelling current or rate',
  ],
  prerequisites: ['qchem-the-box-solved', 'qchem-postulates-read'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'libretexts-rioux-ammonia', 'cern-ra226-chain'],
  blocks: [
    { kind: 'heading', text: 'The Wall You Can Walk Through' },
    { kind: 'para', text: 'Lesson 3.1 solved the box by making its walls infinite: outside $V = \\infty$, the wavefunction had to be exactly zero, and the physics lived entirely between the walls. This lesson does the honest thing chemists must do with every real wall — it lowers it. A metal surface is not an infinite potential; it is a work function, a few electron-volts tall. A nucleus is not an infinite barrier; it is a Coulomb hill, thirty-something MeV at its crown. Lower the wall and something extraordinary happens immediately: the wavefunction no longer dies to zero at the edge. It leaks. Inside the wall — the region where $V > E$ and classical mechanics forbids the particle outright — the Schrödinger equation does not stop having solutions; it changes their character. Where the energy allows motion the solutions oscillate, sines and cosines; where the energy falls short the solutions are exponentials, and the one that stays finite as $x$ grows is the decaying exponential $\\exp(-\\kappa x)$. That exponential is called the evanescent wave, and it is the single most consequential object in this chapter: it is the reason alpha particles escape nuclei, the reason ammonia flips inside-out, and the reason a needle a nanometre from a surface can feel a single atom.' },
    { kind: 'para', text: 'The craft of the finite well and the barrier is therefore a craft of matching. At every edge where the potential steps, the wavefunction and its derivative must both be continuous — two conditions per edge, and the oscillating piece inside hands them an amplitude and a phase to match against the exponential piece outside. Solve the algebra once and the answer compresses into one number: κ, the decay constant. It collects everything the forbidden region knows — the particle mass, the wall height, the energy shortfall — into a single inverse length. Everything else in this lesson, from the transmission coefficient to the Gamow factor to the STM contrast, is that one exponential read at different distances, for different masses, at different heights.' },
    { kind: 'figure', caption: 'Figure F1 — the rectangular barrier with its evanescent tails: the wave leaks into the forbidden region and falls to 1/e of its edge value every 0.976 Å (the 4 eV work-function register, κ = 1.0244e10 m⁻¹)', svg: qchemMFig1() },
    { kind: 'para', text: 'Read Figure F1 in three moves. First the geometry: a barrier of height $V_0$ and width $a$ stands over the electron energy $E$, so the stretch between the edges is classically forbidden — $V > E$ from wall to wall. Second the leak: at each edge the wave does not stop; it continues as an exponential that has fallen to about a third of its edge value within one decay length, 0.976 Å, and to almost nothing after a few of them. Third the traffic: the incident wave splits at the first edge into a reflected piece and the evanescent ghost; if the barrier is narrow enough for the ghost to reach the far edge with amplitude to spare, a transmitted wave emerges and carries real current. The classical law says never; the quantum law says exp(−2κa) — and every application in this lesson is a negotiation with that exponential.' },
    { kind: 'derivation', title: 'The evanescent wave and the decay constant kappa', statement: 'Inside a region where $V_0 > E$ the time-independent Schrödinger equation admits exponential solutions $\\exp(\\pm\\kappa x)$ with $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$; the physical tail is the decaying one, and its inverse length prices every barrier in this lesson.', steps: [
      { label: 'Write the TISE in the forbidden region', formula: '-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + V_0\\psi = E\\psi \\quad\\Rightarrow\\quad \\frac{d^2\\psi}{dx^2} = \\kappa^2\\psi', explanation: 'Move the potential term across and divide by the kinetic prefactor: inside the wall the curvature of psi is proportional to psi itself, with a positive constant — the defining mark of an exponential, not an oscillation.' },
      { label: 'Define kappa', formula: '\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}', explanation: 'The square root collects the mass, the wall height and the energy shortfall into one inverse length. Big mass, tall wall, deeper shortfall — all three fatten the exponent.' },
      { label: 'Choose the physical root', formula: '\\psi_{\\text{ev}} = A\\,e^{-\\kappa x}', explanation: 'The growing exponential is unnormalizable and is discarded; the decaying exponential is the evanescent wave — oscillation with the phase stripped out, amplitude doing all the work.' },
      { label: 'Price the 4 eV work-function register', formula: '\\kappa = \\frac{\\sqrt{2 m_e (4.0\\,\\text{eV})}}{\\hbar} = 1.0244\\times 10^{10}\\ \\text{m}^{-1}', explanation: 'An electron leaving a metal with a 4 eV work function meets exactly this register. The engine pins kappa at 1.0244e10 per metre — quoted, never recomputed by hand.' },
      { label: 'Read the decay length', formula: '\\delta = \\kappa^{-1} = 0.976\\ \\text{Å}', explanation: 'One over kappa is the distance over which the tail falls by a factor e — 0.976 Å, about one atomic diameter. That single number is why surfaces feel atomic and why the next sections can price currents and clocks.' },
    ], result: 'κ = sqrt(2m(V₀−E))/ħ; the 4 eV register: κ = 1.0244e10 m⁻¹, decay length 1/κ = 0.976 Å.' },
    { kind: 'example', title: 'Worked example — the 4 eV wall at three depths', steps: [
      'Sol. Split: amplitude first, then probability — they differ by a square.',
      'The amplitude of the evanescent tail at depth x is exp(−κx): at 1 Å it reads exp(−1.0244) = 0.3588 of the edge value — about a third.',
      'At 2 Å: 0.3588² = 0.1287; at 3 Å: 0.0461 — the amplitude is nearly dead after three atomic diameters.',
      'The probability follows as the square: 0.3588² = 0.1286 per Å — the same 0.1286 the STM section will price currents with.',
      'Check the identity: exp(−2κa) = (exp(−κa))². Amplitude squares into transmission, always — keep the two currencies separate and the factor of 2 never gets lost.',
    ], answer: 'Amplitudes 0.3588 / 0.1287 / 0.0461 at 1 / 2 / 3 Å; squared, they give the transmission 0.1286 per Å — the exp(−2κa) law.' },
    { kind: 'terms', items: [
      { term: 'Finite square well', def: 'A well of finite depth: the walls are high but not infinite, so the wavefunction leaks into the walls and the particle has a nonzero probability of being found outside — the honest upgrade of lesson 3.1\u2019s box.' },
      { term: 'Barrier penetration', def: 'The passage of a particle through a region where V > E. Classically forbidden; quantum mechanically possible with probability exp(−2κa) through a barrier of width a — the subject of this whole lesson.' },
      { term: 'Evanescent wave', def: 'The non-oscillating exponential solution exp(−κx) that lives in a classically forbidden region: the same wavefunction, with the phase stripped out and the amplitude doing all the work.' },
      { term: 'Decay constant (kappa)', def: 'κ = sqrt(2m(V₀−E))/ħ in units of inverse length: the one number that collects mass, wall height and energy shortfall. Its inverse is the decay length — 0.976 Å for the 4 eV register.' },
      { term: 'Penetration depth', def: 'The distance 1/κ over which the evanescent amplitude falls by a factor e. Electrons at metal surfaces: about an Å; alpha particles at nuclei: a few fm — the physics scales with sqrt(mass).' },
      { term: 'Transmission coefficient', def: 'T, the fraction of incident probability flux that emerges from the far side of a barrier. For a wide, tall barrier T ~ 16(E/V₀)exp(−2κa): an algebraic prefactor times the exponential that rules everything.' },
    ] },
    { kind: 'heading', text: 'The Transmission Craft' },
    { kind: 'para', text: 'Ask the barrier the practical question: of the probability flux marching in from the left, what fraction survives to march out on the right? That fraction is the transmission coefficient T, and the matching algebra of section 1 prices it exactly — incident, reflected, evanescent and transmitted pieces joined by continuity at both edges. The exact answer is a ratio of hyperbolic functions, which is honest but unreadable. The craft is to read its limit. For a barrier both wide and tall — the regime where κa is large, so the exponential has done most of its dying inside the wall — the exact expression collapses to a memorable and exam-central approximation, and every number in this lesson lives inside it.' },
    { kind: 'equation', latex: 'T \\;\\sim\\; 16\\,\\frac{E}{V_0}\\,e^{-2\\kappa a}, \\qquad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar} \\quad (E \\ll V_0)', note: 'the wide-tall-barrier limit; the prefactor is algebra, the exponential is destiny — the Illustration below prices both at engine truth' },
    { kind: 'para', text: 'Read the law as two parts wearing different hats. The prefactor 16(E/V₀) is algebra: for an electron 1 eV below a 2 eV barrier it evaluates to 8, a number of no dramatic consequence. The exponential exp(−2κa) is destiny: the same problem has κ = 5.122 nm⁻¹, and at a width of a = 1 nm the exponent is −10.244, so the exponential alone contributes 3.55e-05. Multiply the two and T = 2.8390e-04 — the pinned Illustration. Note the division of labour: the prefactor decides the fine print, the exponent decides the fate. Double the width and you double the exponent; the prefactor never notices, and T crashes by a factor of e to the power 10.244.' },
    { kind: 'example', title: 'Worked example — the 2.8390e-04 Illustration', steps: [
      'Sol. Split: kappa, prefactor, exponential, product.',
      'κ = sqrt(2 m_e (1 eV))/ħ with the shortfall V₀ − E = 1 eV: κ = 5.122 nm⁻¹ — the engine pins it.',
      'Prefactor: 16(E/V₀) = 16 × (1/2) = 8. Algebra, nothing more.',
      'Exponential: exp(−2κa) = exp(−2 × 5.122 × 1) = exp(−10.244) = 3.55e-05.',
      'Product: T = 8 × 3.55e-05 = 2.8390e-04 — one crossing attempt in about 3522 succeeds.',
      'Read the boss: drop the prefactor entirely and T is still of order 1e-05; fatten the barrier by 1 nm and T falls to 1.006e-08 — the exponent priced the change, not the 8.',
    ], answer: 'κ = 5.122 nm⁻¹; T = 16(E/V₀)exp(−2κa) = 2.8390e-04 at a = 1 nm — about one electron in 3522 crosses.' },
    { kind: 'table', caption: 'The width ladder for the Illustration electron (1 eV below a 2 eV barrier): the prefactor 8 never changes, the exponent owns everything', head: ['barrier width a', 'exponent −2κa', 'T (engine-pinned)', 'crossings per 1e6 attempts'], rows: [
      ['1 nm', '−10.244', '2.8390e-04', 'about 284'],
      ['2 nm', '−20.488', '1.006e-08', 'about 0.01'],
      ['3 nm', '−30.732', '3.54e-13', 'essentially never'],
    ] },
    { kind: 'para', text: 'The width ladder is the lesson\u2019s first honest shock. One nanometre of forbidden territory costs a factor of about 3500 in transmission; a second nanometre costs another factor of about 2800; a third makes the crossing vanish into the noise of the universe. Nothing in the algebraic prefactor can compete — it stays 8 while the world collapses by twelve orders of magnitude. This is why engineers speak of tunnelling lengths and not tunnelling percentages: the currency of barrier physics is the exponent, and the exponent is paid in units of the decay length. Whenever an exam question offers a barrier twice as wide or twice as tall, do not compute a new prefactor — recompute the exponent, and the answer will reveal itself.' },
    { kind: 'callout', tone: 'insight', title: 'The exponential-craft law', text: 'Every successful tunnelling argument in chemistry and physics rides the same sleight: identify κ, then count how many decay lengths the forbidden stretch demands. Mass enters under the square root, so the proton\u2019s penalty at the same 1 eV shortfall is κ = 2.20e11 m⁻¹ — 42.9 times the electron\u2019s, by exactly sqrt(1836) — which is why electron tunnelling builds instruments while proton tunnelling builds chemistry and alpha tunnelling builds nuclear clocks. The craft: quote the pinned κ, quote the width in decay lengths, and let exp(−2κa) speak.' },
    { kind: 'callout', tone: 'warn', title: 'Three standard ways to lose the marks', text: 'One: quoting T = exp(−κa) — the amplitude law — where the transmission exp(−2κa) is wanted; forgetting the square costs a factor that is itself exponential. Two: using κ = sqrt(2mE)/ħ (the oscillating-wave number k) inside the barrier instead of sqrt(2m(V₀−E))/ħ; inside the forbidden region the shortfall V₀ − E, not the energy E, drives the decay. Three: reporting T as a percentage of the barrier height or some such — T is a probability fraction, dimensionless, between 0 and 1, and 2.8390e-04 means about one success in 3522 attempts, not 2.8 percent of anything.' },
    { kind: 'heading', text: 'The Alpha Craft' },
    { kind: 'para', text: 'Now trade the electron for an alpha particle and the nanometre wall for the nucleus. Radium-226 decays by emitting a 4.784 MeV alpha — the main line of a decay whose total energy Q = 4.871 MeV, the small difference riding away as nuclear recoil. Classical mechanics makes the process a flat impossibility. The daughter nucleus Rn-222 has charge 86, the alpha charge 2, and the Coulomb repulsion between them builds a barrier that at the nuclear surface stands 34.20 MeV tall — the engine\u2019s pinned top, computed at the pinned radius R = 1.2 × $222^{1/3}$ fm = 7.24 fm. The alpha\u2019s entire energy would buy less than a seventh of the climb: 34.20 against 4.784, a wall 7.1 times taller than the projectile. A ball thrown at a seventh of the height needed does not occasionally clear the wall; it never does. Yet radium-226 decays with a half-life of 1600 years, patient but relentless. The barrier is crossed, and only tunnelling explains how.' },
    { kind: 'figure', caption: 'Figure F2 — the Coulomb barrier of alpha decay: 34.20 MeV at the nuclear surface R = 7.24 fm against the 4.784 MeV alpha; the forbidden stretch runs from the inner turning point R to the outer turning point b = 51.8 fm', svg: qchemMFig2() },
    { kind: 'para', text: 'Figure F2 is the picture Gamow drew in 1928, and every feature is a pinned number. The red curve is the Coulomb hill V(r) = 2 × 86 × 1.44/r MeV·fm, plunging as the charges separate. Inside R = 7.24 fm the alpha sits in the nuclear well — drawn as the mint disc — bound at 4.784 MeV, dashed teal line. The alpha line meets the hill at two turning points: the inner one at R itself, the outer one at b = 51.8 fm, where V has fallen to exactly the alpha\u2019s energy. Between them stretches the forbidden zone, shaded amber: some 44 fm of V > E territory, which at the alpha\u2019s decay length is a vast expanse. Classically the alpha can surge back and forth against the inner wall forever and never cross. Quantum mechanically it presses an evanescent whisper into that amber stretch on every collision with the wall, and once per 1600 years on average, the whisper emerges at b as a real alpha.' },
    { kind: 'derivation', title: 'The Gamow exponent: pricing the Coulomb crossing', statement: 'The WKB transmission through the Coulomb barrier from R to b compresses to a single exponent G = 2π Z_d Z_alpha α c/v; the decay rate carries exp(−G), and the half-life census of the Ra-226 chain rides that one exponential.', steps: [
      { label: 'Set up the WKB integral', formula: 'T \\sim \\exp\\left(-2\\int_R^b \\kappa(r)\\,dr\\right), \\quad \\kappa(r) = \\frac{\\sqrt{2m_\\alpha (V(r) - E)}}{\\hbar}', explanation: 'A barrier of varying height is a chain of thin rectangular barriers, and the exponents accumulate: the transmission is the exponential of minus twice the integral of the local decay constant across the forbidden stretch.' },
      { label: 'Do the Coulomb integral', formula: '2\\int_R^b \\kappa\\,dr \\;\\to\\; G = \\frac{2\\pi Z_d Z_\\alpha \\alpha c}{v}', explanation: 'The 1/r shape integrates to an arccos whose large-argument limit collapses to the clean form Gamow found: the daughter charge, the alpha charge 2, the fine-structure constant, the speed of light, and — decisively — the alpha speed v in the denominator.' },
      { label: 'Price the Ra-226 alpha', formula: 'v = 1.5186\\times 10^7\\ \\text{m/s}, \\quad G = 155.75, \\quad G/2 = 77.88', explanation: 'The 4.784 MeV alpha crawls at 1.5186e7 m/s — just 0.05067 of light speed, firmly nonrelativistic. The engine pins G at 155.75; the honest WKB exponent on the transmission is G/2 = 77.88.' },
      { label: 'Attach the attempt frequency', formula: '\\lambda \\sim \\nu_{\\text{assault}}\\,e^{-G}', explanation: 'The alpha strikes the inner wall about once per nuclear period — roughly 1e21 assaults per second — and each assault succeeds with probability of order exp(−G). The astronomically small exponential and the astronomically large attempt rate meet in the middle: at a half-life of 1600 years.' },
      { label: 'Read the sensitivity', formula: 'e^{-G}\\ \\text{with}\\ G \\propto 1/v \\propto 1/\\sqrt{E_\\alpha}', explanation: 'Because G varies as one over the alpha speed, a modest gain in alpha energy thins the exponent dramatically — the single fact behind the Geiger-Nuttall line and the entire chain census that follows.' },
    ], result: 'G = 2π Z_d Z_alpha α c/v; Ra-226: G = 155.75 (G/2 = 77.88), rate ∝ exp(−G) — the exponential that sets every alpha half-life.' },
    { kind: 'para', text: 'The census makes the sensitivity visceral. Radium-226: 4.784 MeV, 1600 years. Polonium-218 one rung down the chain: 6.115 MeV, 3.10 minutes. Polonium-214: 7.833 MeV, 164.3 microseconds. Same physics, same element family, barely three MeV of extra alpha energy — and the clock runs faster by fourteen orders of magnitude, from deep geological time to a blink shorter than a camera flash. The observed Ra-226 to Po-214 half-life ratio is 3.073e14 (1600 years is 5.05e10 seconds; divide by 1.643e-4). No other quantum-mechanical effect renders fourteen orders of magnitude from a three-MeV nudge; the exponential is doing exactly what its shape promises.' },
    { kind: 'figure', caption: 'Figure F4 — the Geiger-Nuttall line: ln T½ against 1/√E_alpha for the three chain nuclides; legs of slope 280.5 and 393.8 — the same order, the daughter-charge correction riding as the residual', svg: qchemMFig4() },
    { kind: 'para', text: 'Figure F4 turns the census into the oldest law of alpha radioactivity. Geiger and Nuttall noticed in 1911 — seventeen years before Gamow explained it — that log T½ falls almost linearly as 1/√E_alpha rises, and Figure F4 shows why: G ∝ 1/v ∝ 1/√E, so ln T½ ∝ G/2 inherits the linearity. The two legs of the chain read slopes 280.5 and 393.8 — the same order of magnitude, as the register demands. They are not identical because each nuclide hands the alpha a slightly different daughter charge (86, 84, 82), and the Z-correction rides on top of the energy trend as the residual. Exams love this plot in both directions: given a half-life, read the energy; given the energy, read the half-life.' },
    { kind: 'callout', tone: 'historical', title: 'Gamow, and independently Gurney and Condon', text: 'In 1928 George Gamow — and, in the same journal issue, Ronald Gurney and Edward Condon — applied the brand-new wave mechanics to alpha decay and turned a seventeenth-year-old empirical line into an exponential with a mechanism. The Coulomb barrier, which Rutherford\u2019s scattering had mapped in 1911, became computable: one integral, one exponent, half-lives spanning fourteen orders of magnitude priced from two MeV. It was the first great triumph of quantum mechanics outside the atom\u2019s spectrum — tunnelling announced itself not with a paradox but with a geiger counter.' },
    { kind: 'para', text: 'Now the honesty — the part this lesson refuses to skip. Take the naive Gamow model at face value: rate ∝ exp(−G), so the rate ratio between Po-214 and Ra-226 should be exp(ΔG) = exp(39.76) = 1.689e17. The observed half-life ratio is 3.073e14. The naive model overprices the speed-up by a factor of about 550 — real, engine-pinned, and not embarrassing. Two physics corrections close the gap, and both are crafts of the same register. First, the finite nuclear radius: the barrier does not start at r = 0 with the 1/r potential diverging to infinity; it starts at R = 7.24 fm, and the exact WKB integral over a truncated Coulomb tail is thinner than the naive one — worth roughly a factor between a few and a few hundred depending on the nuclide. Second, the pre-formation factor: the alpha must already exist, assembled from two protons and two neutrons inside the parent nucleus, and that probability is far from unity — a smallish, weakly varying number that multiplies every assault rate. Finite radius plus pre-formation together turn 1.689e17 into the observed 3.073e14, and the honest sentence to write in an exam is: the naive Gamow model overprices by about 550x, the finite nuclear radius and the pre-formation factor close the gap.' },
    { kind: 'callout', tone: 'insight', title: 'Why an honest 550x is a victory, not a failure', text: 'A naive model that lands within two to three orders of a fourteen-order-of-magnitude span has captured essentially all of the physics — the exponential. The 550x residue is the part of the story that lives in nuclear structure (where exactly the barrier starts; how often an alpha is pre-formed), and every correction that closes it is itself pinned to the register: R = 7.24 fm from the 1.2 × $A^{1/3}$ rule, the pre-formation factor from cluster models. Learn to say which physics owns which orders of magnitude: the exponential owns fourteen, the radius and pre-formation own two-to-three. That decomposition is the craft.' },
    { kind: 'heading', text: 'The Ammonia Clock' },
    { kind: 'para', text: 'Chemistry\u2019s most famous tunnelling clock weighs 17 grams per mole and smells of household cleaner. The ammonia molecule, NH₃, is a shallow pyramid: three hydrogens at the base, a nitrogen at the apex. And the pyramid is not stuck — the nitrogen can push through the plane of the hydrogens and come out the other side, turning the umbrella inside-out. Energetically that inversion means climbing over the planar configuration, where the molecule pays its maximum bending strain: the barrier top sits at 2020 cm⁻¹ above the well bottoms, which is 24.15 kJ/mol of pinned register. A classical molecule at room temperature has only about 6 molecules in 100000 poised above that barrier at any instant (kT ≈ 207 cm⁻¹ against the 2020 cm⁻¹ top), so a classical umbrella should flip rarely — at roughly the frequency of the bending vibration itself, 950 cm⁻¹, the classical umbrella clock. Ammonia does no such thing.' },
    { kind: 'figure', caption: 'Figure F3 — the ammonia inversion double well: N below and N above the hydrogen plane, the 2020 cm⁻¹ (24.15 kJ/mol) barrier, and the symmetric/antisymmetric doublet whose 0.7933 cm⁻¹ splitting is drawn thousands of times magnified to be visible', svg: qchemMFig3() },
    { kind: 'para', text: 'Figure F3 shows what wave mechanics does with two identical wells separated by a wall: it splits every level in two. The symmetric combination ψ_s and the antisymmetric combination ψ_a — one with the nitrogen\u2019s wavefunction in phase across the two wells, one out of phase — differ minutely in energy, and the difference is the inversion splitting: 0.7933 cm⁻¹, pinned. The figure confesses honestly that it has drawn the doublet gap thousands of times too big to be visible; on true scale the splitting is about one 2500th of the barrier height. Read the physics, not the pixels: the molecule does not climb the 24.15 kJ/mol wall at all — it tunnels through it, and the rate of that through-the-wall flip is the split itself read as a frequency: ν = c × 0.7933 cm⁻¹ = 23.79 GHz, an energy of 9.84e-05 eV.' },
    { kind: 'para', text: 'Put the two clocks side by side and the craft of tunnelling shows its teeth. The classical bend clock — the frequency of the umbrella vibration if flipping required climbing — runs at 950 cm⁻¹. The tunnelling clock runs at 0.7933 cm⁻¹. The ratio is 1197: the classical umbrella clock runs 1197 times faster than the tunnelling clock that ammonia actually uses. That ratio is the whole inversion story in one number — the molecule has traded a slow clock for a wall it can actually cross, and the crossover is exponential, not thermal: no amount of heating changes the split the way it would change a classical climb, because the split is set by κ and the barrier width, engine arithmetic all the way down.' },
    { kind: 'example', title: 'Worked example — the ammonia clock arithmetic', steps: [
      'Sol. Split: the split, the frequency, the energy, the wavelength.',
      'The register: splitting 0.7933 cm⁻¹ between ψ_s and ψ_a of the inversion doublet.',
      'Frequency: ν = c × 0.7933 cm⁻¹ = 2.379e10 Hz = 23.79 GHz — the nitrogen flips 23.79 billion times per second.',
      'Energy: E = hν = 9.84e-05 eV — about one 2500th of the 2020 cm⁻¹ barrier above.',
      'Wavelength: λ = c/ν = 1.26 cm — the classic microwave band, and the maser\u2019s plumbing size.',
      'The clock ratio: 950 / 0.7933 = 1197 — classical bend against tunnelling flip, tunnelling loses the race and wins the wall.',
    ], answer: '0.7933 cm⁻¹ → 23.79 GHz = 9.84e-05 eV at λ = 1.26 cm; classical/tunnelling clock ratio 1197x.' },
    { kind: 'para', text: 'The 23.79 GHz line is not a laboratory curiosity — it is a cosmic celebrity. Ammonia clouds in interstellar space shine on exactly this line, radio astronomers map star-forming regions with it, and back on Earth the ammonia maser — the first maser ever built, in 1954 — used the two members of the inversion doublet as its working pair. The logic is beautifully simple: the doublet split is tiny, 9.84e-05 eV, so a modest electric field and a set of charged deflectors can sort a beam of ammonia into molecules sitting in the upper member versus the lower. Send the upper-population beam into a cavity and stimulated emission at 23.79 GHz amplifies coherently — microwave amplification by stimulated emission of radiation, the maser, ancestor of the laser. A tunnelling splitting, sorted and stimulated, became the most stable clock humans had yet built.' },
    { kind: 'callout', tone: 'insight', title: 'Why the double well splits and the single well does not', text: 'Two identical wells side by side are the molecule\u2019s version of the two-box problem: a state localized in the left well and its mirror twin localized in the right well are degenerate classically, and any coupling between the wells — however weak — lifts that degeneracy into a symmetric/antisymmetric pair. The coupling here is precisely the evanescent tail leaking through the 24.15 kJ/mol barrier: thin tails, tiny split (0.7933 cm⁻¹); no barrier, no split. Measure the split, infer the leak — that inference is the craft chemists call tunnelling spectroscopy.' },
    { kind: 'heading', text: 'The STM Register' },
    { kind: 'para', text: 'Now the instrument that made evanescent electrons a household tool. The scanning tunnelling microscope brings a conducting tip — one atom at its apex — to within about an Ångström of a conducting surface and applies a small bias voltage. Electrons that classically have no route across the vacuum gap tunnel it: the gap is a rectangular barrier whose height is set by the work function, the 4 eV register of section 1, and whose width is the gap itself. The current is proportional to the overlap of the tip\u2019s evanescent tail with the sample\u2019s — proportional, that is, to exp(−2κa) with κ = 1.0244e10 m⁻¹. Per extra 1 Å of gap the transmission is multiplied by exp(−2κ × 1 Å) = 0.1286: the current falls 7.78 times for every single Å of extra distance. That one number is the entire operating principle of the instrument.' },
    { kind: 'table', caption: 'The STM gap ladder at the 4 eV register: transmission relative to a 1 Å working gap, and the cumulative cut in current', head: ['gap a', 'transmission exp(−2κa) (rel. contact)', 'cumulative current cut', 'what the feedback feels'], rows: [
      ['1 Å', '0.1286', 'x1 (the working gap)', 'the imaging current, picoampere scale'],
      ['2 Å', '1.65e-02', 'x7.78', 'a sevenfold drop — the tip is retracted'],
      ['3 Å', '2.13e-03', 'x60.5', 'essentially dark — a stray contour'],
      ['4 Å', '2.73e-04', 'x471', 'silence — the gap has closed the channel'],
    ] },
    { kind: 'para', text: 'Read the ladder and the microscope\u2019s genius is plain. The exponential does not merely reduce the current far from the surface — it makes the current a fanatically sensitive ruler for it. A drift of just 0.1 Å, a tenth of an atomic diameter, changes the tunnelling current by about 23 percent; the feedback loop that holds the current constant therefore holds the gap constant to a few picometres, and the tip\u2019s height above the sample becomes a map of the sample\u2019s electron density at atomic resolution. Every atom is a mountain in this currency: across a single atomic radius the current falls by nearly a factor of eight, so the surface topography arrives as contrast no optical microscope could dream of. The same exponential is also the instrument\u2019s honesty constraint — a clean, sharp tip and a pristine vacuum are not conveniences but requirements, because a stray protrusion or an adsorbed molecule changes the gap by exactly the fraction of an Å that redraws the image.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the verbatim line and the barrier craft', text: 'The GATE CY 2026 chemistry syllabus prices this lesson verbatim: \u201cinfinite and finite square wells; concept of tunnelling\u201d — the finite well is the matching algebra of section 1, and \u201cconcept of tunnelling\u201d is the evanescent exponential and its transmission law, asked as derivations, as T-computations, and as qualitative traps (the particle is found where classical mechanics forbids it; the wavefunction is nonzero inside the wall). The CSIR-NET chemical-sciences syllabus prices the barrier craft harder: κ scalings with mass and shortfall, the Gamow factor\u2019s 1/v structure, and the ammonia doublet as a tunnelling signature. The NEET/JEE modern-physics register rides on the same physics at friendlier numbers: threshold work functions, photoelectric edges, and de Broglie wavelengths — all one κ away.' },
    { kind: 'list', items: [
      'State the setup: V > E in the gap, so the TISE gives exp(±κx); keep the decaying root.',
      'Quote the register: κ = sqrt(2m(V₀−E))/ħ = 1.0244e10 m⁻¹, decay length 0.976 Å.',
      'Write the law: I ∝ exp(−2κa); per extra 1 Å the factor is 0.1286, the cut 7.78x.',
      'Price the consequences: the 2-Å gap cuts the working current x7.78, the 3-Å gap x60.5, and 0.1 Å of drift moves it about 23 percent.',
      'Close with the craft: constant-current feedback turns the exponential into picometre rulership — atomic resolution because atoms are mountains in exp(−2κa) currency.',
    ], ordered: true },
    { kind: 'heading', text: 'The Craft, Assembled' },
    { kind: 'para', text: 'One exponential, four costumes. Section 1 dressed it as the evanescent tail with κ = 1.0244e10 m⁻¹ and a 0.976 Å decay length; section 2 squared it into the transmission law and priced the 2.8390e-04 Illustration; section 3 integrated it across the Coulomb hill and read the alpha census — 1600 years, 3.10 minutes, 164.3 microseconds — off a single G = 2π Z_d Z_alpha α c/v, with the honesty of the 1.689e17-versus-3.073e14 gap told in full; section 4 let it leak sideways between two wells and built the 23.79 GHz ammonia clock at 1197x slower than the classical bend; and section 5 charged a tip with it and drew atoms. The quiz and exercises that follow are all that one exponential asked in different dialects — master the κ-craft of quoting it, squaring it, integrating it and charging it, and every answer below is arithmetic you have already done.' },
    { kind: 'formula', name: 'The evanescent decay constant', latex: '\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}', note: 'the 4 eV register: κ = 1.0244e10 m⁻¹, decay length 1/κ = 0.976 Å; the proton at the same shortfall: 2.20e11 m⁻¹' },
    { kind: 'formula', name: 'Rectangular-barrier transmission', latex: 'T \\sim 16\\,\\frac{E}{V_0}\\,e^{-2\\kappa a}', note: 'E << V₀; the Illustration: κ = 5.122 nm⁻¹, T = 2.8390e-04 at a = 1 nm — one crossing in about 3522' },
    { kind: 'formula', name: 'The Gamow exponent', latex: 'G = \\frac{2\\pi Z_d Z_\\alpha \\alpha c}{v}', note: 'rate ∝ exp(−G); Ra-226: v = 1.5186e7 m/s (0.05067 c), G = 155.75, G/2 = 77.88; ΔG(Ra−Po-214) = 39.76' },
    { kind: 'formula', name: 'The Coulomb barrier top', latex: 'V(R) = \\frac{2 Z_d \\times 1.439965\\ \\text{MeV·fm}}{R}', note: 'R = 7.24 fm for Rn-222 by the 1.2 × A-to-the-one-third rule → V_top = 34.20 MeV against the 4.784 MeV alpha — 7.1x tall; outer turning point b = 51.8 fm' },
    { kind: 'formula', name: 'The STM exponential law', latex: 'I \\propto e^{-2\\kappa a}', note: 'T per extra 1 Å = 0.1286 — the current cuts 7.78x per Å; 0.1 Å of drift moves it about 23 percent' },
    { kind: 'formula', name: 'The ammonia inversion splitting', latex: '\\Delta E = h c \\times 0.7933\\ \\text{cm}^{-1}', note: '= 9.84e-05 eV = 23.79 GHz at λ = 1.26 cm; barrier 2020 cm⁻¹ = 24.15 kJ/mol; clock ratio 1197x' },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'Inside a classically forbidden region (V > E) the time-independent Schrödinger equation hands you…', options: [
        'a second oscillating solution — sines and cosines, just with a shorter wavelength',
        'no solution at all: psi must be exactly zero, as it was at the infinite walls of lesson 3.1',
        'a growing exponential exp(+kappa x) that conveniently normalizes itself at infinity',
        'a decaying exponential with kappa = sqrt(2mE)/hbar — the energy E, not the shortfall, drives it',
        'a decaying exponential exp(−kappa x) with kappa = sqrt(2m(V0 − E))/hbar — the shortfall V0 − E drives it',
      ], answer: 4, explain: 'In the forbidden region the TISE reads d²ψ/dx² = κ²ψ with κ² proportional to the shortfall V₀ − E, so the solutions are exponentials and the physical root is the decaying one — the evanescent wave of Figure F1. Option 0 keeps the oscillating character that belongs only where V < E. Option 1 is the infinite-wall habit of lesson 3.1 — precisely what lowering the wall releases. Option 2 picks the unnormalizable root, discarded on sight. Option 3 plants the classic substitution error: inside the barrier it is V₀ − E, not E, that enters kappa; sqrt(2mE)/hbar is the oscillating-region wave number k.' },
      { q: 'For a wide, tall rectangular barrier (E << V0) the transmission coefficient is dominated by…', options: [
        'the exponential exp(−2 kappa a) — the prefactor 16(E/V0) is algebraic fine print',
        'the prefactor 16(E/V0) — it carries the barrier physics in the ratio E/V0',
        'the barrier height alone: T = V0/(V0 − E) measures how far E sits below the top',
        'the incident speed: faster electrons tunnel proportionally faster, T proportional to v',
        'the wavefunction amplitude itself, un-squared: T = exp(−kappa a), one factor of kappa a',
      ], answer: 0, explain: 'The wide-tall limit collapses the matching algebra to T ~ 16(E/V0)·exp(−2κa), and the 2.8390e-04 Illustration shows the division of labour: prefactor 8, exponential 3.55e-05 — the exponent prices everything. Option 1 mistakes the fine print for the physics: the width ladder crashes twelve orders of magnitude while the 8 stays 8. Option 2 invents a ratio with no matched-wave content. Option 3 smuggles classical flux thinking into an amplitude problem — v never enters T for a fixed barrier. Option 4 forgets the square: exp(−κa) is the AMPLITUDE law and transmission squares it, the standard lost mark.' },
      { q: 'The Coulomb barrier facing the Ra-226 alpha (Z_d = 86) at the nuclear surface R = 7.24 fm…', options: [
        'is exactly the alpha\u2019s own energy 4.784 MeV, so the escape is marginal but classically possible',
        'is 155.75 MeV tall — the Gamow exponent quoted as an energy',
        'stands 34.20 MeV — 7.1 times the 4.784 MeV alpha, so no classical crossing exists',
        'is 51.8 MeV — the outer turning point b quoted as an energy',
        'is 7.24 MeV — the nuclear radius quoted as an energy',
      ], answer: 2, explain: 'The engine prices the top as V(R) = 2 × 86 × 1.439965/7.24 = 34.20 MeV against the alpha\u2019s 4.784 MeV — a wall 7.1 times taller than the projectile, the classical impossibility that tunnelling must and does resolve. Option 0 confuses the alpha line with the wall it crosses. Option 1 wears the exponent G = 155.75 as an energy — G is dimensionless. Option 3 quotes the outer turning point b = 51.8 fm as an energy. Option 4 copies the radius number into the wrong column.' },
      { q: 'The alpha-honesty: the naive Gamow model predicts a Ra-226/Po-214 rate ratio exp(delta-G) = 1.689e17, but the observed half-life ratio is 3.073e14. The gap closes because…', options: [
        'the observed half-lives are wrong — 164.3 microseconds is a calibration artefact',
        'the Gamow exponent should use the Q value 4.871 MeV instead of the line energy, adding exactly the missing factor',
        'relativistic corrections to v = 1.5186e7 m/s inflate the exponent by the missing amount',
        'the finite nuclear radius (the barrier starts at 7.24 fm, not zero) and the alpha pre-formation factor close it — a ~550x overprice, not a failure',
        'the assault frequency of about 1e21 per second was miscounted and absorbs the difference',
      ], answer: 3, explain: 'The naive model integrates the Coulomb tail from r = 0 outward and assumes the alpha exists pre-packed with probability one; the honest model starts the barrier at the pinned surface R = 7.24 fm and multiplies by a pre-formation factor below unity — together they turn 1.689e17 into the observed 3.073e14. Option 0 attacks a CERN-grade measurement instead of the model. Option 1 misprices the recoil share (4.871 − 4.784 = 0.087 MeV) as the whole gap. Option 2 is empty — at 0.05067 c the alpha is firmly nonrelativistic. Option 4 confuses the multiplicative assault rate with the exponent, where all fourteen orders of magnitude live.' },
      { q: 'In an STM at the 4 eV register, each extra 1 Å of tip–sample gap…', options: [
        'cuts the tunnelling current by a fixed 0.1286 picoampere — the law is linear in the gap',
        'cuts the current by about 23 percent, the same fractional change whatever the extra distance',
        'leaves the current unchanged below 3 Å — only wider gaps matter',
        'cuts the current in half — exponential laws with kappa = 1.0244e10 m⁻¹ halve per Å',
        'multiplies the transmission by 0.1286 — a 7.78x cut; and even 0.1 Å of drift moves the current about 23 percent',
      ], answer: 4, explain: 'The law is I ∝ exp(−2κa): per extra 1 Å the factor is exp(−2 × 1.0244e10 × 1e-10) = 0.1286, a 7.78-fold cut, and fractional changes accumulate multiplicatively — the 2-Å gap cuts x7.78, the 3-Å gap x60.5. Option 0 makes the law linear; the whole point of the register is that it is not. Option 1 quotes the 0.1-Å sensitivity as the per-Å law — 23 percent is what a tenth of an Å buys. Option 2 invents a threshold. Option 3 confuses the decay length with a half-life: the amplitude falls 1/e per 0.976 Å and the transmission squares it.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the evanescent-wave law inside a classically forbidden region, then quote kappa and the decay length for the 4 eV work-function register — and check their product.', solution: [
          'Sol. Split: the solution form first, then the register, then the identity.',
          'Inside V > E the TISE reads psi-double-prime = kappa²·psi, so the solutions are exponentials; the physical root decays: psi = A·exp(−kappa x).',
          'Kappa collects the physics: kappa = sqrt(2m(V0 − E))/hbar — mass, wall height and energy shortfall under one root, in units of inverse length.',
          'The 4 eV register: kappa = 1.0244e10 m⁻¹, so the decay length is 1/kappa = 0.976 Å.',
          'Check: 1.0244e10 × 0.976e-10 = 1.00 — the decay length is exactly one kappa-inverse, the distance over which the amplitude falls by a factor e.',
          'So the tail loses 63 percent of its amplitude across a single atomic radius — the leak is real but one Å wide.',
        ], answer: 'psi = A·exp(−kappa x) with kappa = sqrt(2m(V0−E))/hbar; the 4 eV register: kappa = 1.0244e10 m⁻¹, decay length 1/kappa = 0.976 Å, and kappa × 0.976 Å = 1.00.' },
        { q: 'The STM per-Å law: the transmission per extra 1 Å of gap is 0.1286. Compute the current cut when the gap grows from 1 Å to 2 Å, the cut of a 2-Å gap relative to barrier-free contact, and the current change a 0.1 Å drift buys.', solution: [
          'Sol. Split: per-Å factor, cumulative factor, then the fine-grained drift.',
          'Per extra Å the transmission multiplies by 0.1286 — the current is cut 7.78x per Å (1/0.1286 = 7.78).',
          'From the 1-Å working gap to 2 Å: one extra Å — the working current is cut x7.78.',
          'Relative to barrier-free contact, the 2-Å gap transmits 0.1286² = 1.65e-02 — a cumulative cut of x60.5.',
          'The drift: exp(2 × kappa × 0.1 Å) = 1.227 — a 0.1 Å change moves the current about 23 percent.',
          'Read the craft: the same 7.78x repeats per Å while 0.1 Å already buys a fifth of the signal — that is why the feedback loop holds picometres.',
        ], answer: 'Per extra Å: x7.78 (factor 0.1286); the 2-Å gap vs contact: 1.65e-02, a x60.5 cut; a 0.1 Å drift moves the current ~23 percent.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The rectangular-barrier Illustration: an electron 1 eV below a 2 eV barrier, 1 nm wide. Quote kappa, the prefactor, the exponential, and T.', solution: [
          'Sol. Split: kappa, prefactor, exponential, product.',
          'Kappa: sqrt(2 m_e (1 eV))/hbar with the shortfall V0 − E = 1 eV — the engine pins kappa = 5.122 nm⁻¹.',
          'Prefactor: 16(E/V0) = 16 × (1/2) = 8 — algebra, nothing more.',
          'Exponential: exp(−2 kappa a) = exp(−2 × 5.122 × 1) = exp(−10.244) = 3.55e-05.',
          'Product: T = 8 × 3.55e-05 = 2.8390e-04 — about one crossing attempt in 3522 succeeds.',
          'Sanity: drop the prefactor and T stays of order 1e-05; double the width and it falls to 1.006e-08 — the exponent, not the 8, is the physics.',
        ], answer: 'kappa = 5.122 nm⁻¹; T = 16(E/V0)·exp(−2 kappa a) = 8 × 3.55e-05 = 2.8390e-04 — one in about 3522 crosses.' },
        { q: 'Quote the speed of the 4.784 MeV Ra-226 alpha and its fraction of c, and verify the nonrelativistic treatment is honest.', solution: [
          'Sol. Split: the rest-energy check, then the speed, then the fraction.',
          'Rest energy of the alpha: m_alpha c² = about 3727 MeV — the 4.784 MeV kinetic energy is 0.13 percent of it, so nonrelativistic mechanics is honest.',
          'Speed: v = sqrt(2 × 4.784e6 eV × 1.602e-19 J/eV / 6.6447e-27 kg) — the engine pins v = 1.5186e7 m/s.',
          'Fraction of light: v/c = 0.05067 — the alpha crawls at five percent of c.',
          'Why it matters: the Gamow exponent G = 2π Z_d Z_alpha alpha c/v carries 1/v — the slowness is exactly what makes G enormous and the decay patient.',
          'Check the kinetic energy: m v²/2 returns 4.784 MeV — the register closes on itself.',
        ], answer: 'v = 1.5186e7 m/s = 0.05067 c — nonrelativistic (KE is 0.13 percent of the 3727 MeV rest energy), and the 1/v in G is what makes the barrier so expensive.' },
        { q: 'The ammonia clock: convert the 0.7933 cm⁻¹ inversion splitting to a frequency in GHz, an energy in eV, and a wavelength in cm.', solution: [
          'Sol. Split: wavenumber to frequency, frequency to energy, then the wavelength check.',
          'Frequency: nu = c × 0.7933 cm⁻¹ = 2.379e10 Hz = 23.79 GHz — the nitrogen flips 23.79 billion times per second.',
          'Energy: E = h × nu = 9.84e-05 eV — about one 2500th of the 2020 cm⁻¹ barrier above.',
          'Wavelength: lambda = c/nu = 1.26 cm — the classic microwave band, the maser\u2019s plumbing size.',
          'Read the physics: the flip is tunnelling through the 24.15 kJ/mol wall, not climbing it — the classical bend clock at 950 cm⁻¹ runs 1197x faster and crosses nothing.',
          'So one pinned wavenumber prices a clock, an energy and a wavelength — the register speaks all three currencies.',
        ], answer: '0.7933 cm⁻¹ → 23.79 GHz = 9.84e-05 eV at lambda = 1.26 cm; the tunnelling flip, 1197x slower than the classical bend.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Gamow exponent G for the Ra-226 alpha (Z_d = 86, E = 4.784 MeV) and quote G/2, stating what each factor contributes.', solution: [
          'Sol. Split: the speed, then G, then the honest exponent.',
          'Speed of the 4.784 MeV alpha: v = 1.5186e7 m/s (0.05067 c) — pinned by the engine.',
          'G = 2π × Z_d × Z_alpha × alpha × c/v = 2π × 86 × 2 × 7.2974e-3 × c/v.',
          'The arithmetic lands at G = 155.75 — the full exponential the decay rate carries.',
          'The honest WKB exponent on the transmission is G/2 = 77.88 — the factor of 2 is the same squaring that separates amplitude from probability in section 1.',
          'Read the charge sensitivity: Z_d enters linearly, so each rung down the chain thins G — the census that follows is priced by it.',
        ], answer: 'G = 155.75 (G/2 = 77.88) for Ra-226; rate ∝ exp(−155.75), with Z_d = 86 and the alpha\u2019s 0.05067 c slowness doing the damage.' },
        { q: 'Build the Coulomb barrier top for Ra-226: from R = 1.2 × $222^{1/3}$ fm to V in MeV, and confront it with the alpha energy.', solution: [
          'Sol. Split: the radius rule, the barrier top, the confrontation.',
          'Radius rule: R = 1.2 × $222^{1/3}$ fm — the engine pins R = 7.24 fm for the daughter Rn-222.',
          'Barrier top: V(R) = 2 × Z_d × 1.439965 MeV·fm / R = 2 × 86 × 1.439965 / 7.24.',
          'The engine pins V_top = 34.20 MeV.',
          'Confrontation: the alpha carries 4.784 MeV — the wall is 7.1 times taller than the projectile.',
          'Verdict: classically impossible by a factor of 7.1 in energy; quantum mechanically the crossing is priced by exp(−G/2) — and 1600 years is what that price buys.',
        ], answer: 'R = 7.24 fm; V_top = 34.20 MeV against the 4.784 MeV alpha — a wall 7.1x the projectile, crossable only by tunnelling.' },
        { q: 'The chain census (solution figure attached): quote the half-life and alpha energy of Ra-226, Po-218 and Po-214, convert the Ra-226 half-life to seconds, and compute the observed Ra-226/Po-214 half-life ratio.', figures: [{ caption: 'The chain timeline: Ra-226 (4.784 MeV, 1600 y) → Po-218 (6.115 MeV, 3.10 min  ) → Po-214 (7.833 MeV, 164.3 μs) — three clocks on one exponential law.', svg: qchemMSol3() }], solution: [
          'Sol. Split: the three clocks, the conversion, the ratio.',
          'Ra-226 → Rn-222: E_alpha = 4.784 MeV, T½ = 1600 y — the grandparent clock.',
          'Po-218 → Po-214: E_alpha = 6.115 MeV, T½ = 3.10 min   = 186 s.',
          'Po-214 → Pb-210: E_alpha = 7.833 MeV, T½ = 164.3 microseconds — the sprinter.',
          'Conversion: 1600 y × 3.156e7 s/y = 5.05e10 s.',
          'Ratio: 5.05e10 / 1.643e-4 = 3.073e14 — fourteen orders of magnitude across three nuclides of one decay family, as the solution figure lays out on one timeline.',
        ], answer: '1600 y (4.784 MeV) : 3.10 min   (6.115 MeV) : 164.3 μs (7.833 MeV); Ra-226/Po-214 = 5.05e10 s / 1.643e-4 s = 3.073e14.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The alpha-honesty (solution figure attached): from delta-G = 39.76 compute the naive-Gamow Ra-226/Po-214 rate ratio, compare it with the observed half-life ratio, and name the corrections that close the gap.', figures: [{ caption: 'The G-comparison bars: G = 155.75 / 134.48 / 115.99 for Ra-226 / Po-218 / Po-214, with the delta-G = 39.76 bracket — the naive exp(delta-G) = 1.689e17 against the observed 3.073e14.', svg: qchemMSol2() }], solution: [
          'Sol. Split: the model ratio, the observed ratio, the overprice, the corrections.',
          'Naive model: rate ratio = exp(delta-G) = exp(39.76) = 1.689e17 — the model\u2019s promise.',
          'Observed: the half-life ratio is 3.073e14, and rates invert half-lives — so the observed RATE ratio is 3.073e14 too.',
          'Overprice: 1.689e17 / 3.073e14 = about 550 — the naive model overprices the speed-up by ~550x.',
          'Correction one, the finite nuclear radius: the barrier starts at R = 7.24 fm, not at r = 0 where 1/r diverges — the honest WKB tail is thinner.',
          'Correction two, pre-formation: the alpha must exist pre-assembled inside the parent, a factor well below unity on every assault.',
          'The solution figure bars the three G values with the delta-G bracket: the exponential owns fourteen orders, the two corrections own the remaining two-to-three.',
        ], answer: 'exp(39.76) = 1.689e17 vs 3.073e14 observed — a ~550x overprice, closed by the finite nuclear radius (R = 7.24 fm) and the alpha pre-formation factor.' },
        { q: 'The Geiger-Nuttall line: quote the two slopes across the Ra-226 chain and explain why log T-half falls almost linearly in 1/sqrt(E_alpha).', solution: [
          'Sol. Split: the two legs, then the mechanism.',
          'Leg one (Ra-226 → Po-218): slope 280.5. Leg two (Po-218 → Po-214): slope 393.8 — the engine pins both.',
          'Same order of magnitude, not identical — each nuclide hands the alpha a different daughter charge (86, 84, 82) and the Z-correction rides as the residual.',
          'Mechanism: ln T-half carries G/2, and G = 2π Z_d Z_alpha alpha c/v varies as 1/v — that is, as 1/sqrt(E_alpha).',
          'So log T-half against 1/sqrt(E) is an almost-straight line: higher alpha energy, thinner exponent, exponentially faster clock.',
          'Exam read: 4.784 MeV buys 1600 years; 6.115 MeV buys 186 s; 7.833 MeV buys 164.3 microseconds — the line trades energy for time at an exchange rate the exponential sets.',
        ], answer: 'Slopes 280.5 and 393.8 — same order; the linearity is G ∝ 1/v ∝ 1/sqrt(E) inherited by ln T-half, with the daughter-charge correction riding as the residual.' },
        { q: 'The STM cumulative ladder (solution figure attached): compute the transmission at 1, 2, 3 and 4 Å of gap at the 4 eV register, and read off what each extra Å does to the current.', figures: [{ caption: 'The STM gap with its decay tails: the tip one atom wide, the ≈1 Å gap, the evanescent wave falling 1/e per 0.976 Å — and the law I ∝ exp(−2 kappa a) with T per Å = 0.1286.', svg: qchemMSol1() }], solution: [
          'Sol. Split: the four gaps, the per-Å pattern, the verdict.',
          'T(1 Å) = 0.1286 — the working gap, the engine\u2019s pinned per-Å transmission.',
          'T(2 Å) = 0.1286² = 1.65e-02; T(3 Å) = 2.13e-03; T(4 Å) = 2.73e-04.',
          'Cumulative cuts from the working gap: x7.78 at 2 Å, x60.5 at 3 Å, x471 at 4 Å — the same 7.78x repeating, multiplied.',
          'The solution figure shows why: the evanescent amplitude falls 1/e per 0.976 Å, so every Å of gap is roughly one more full extinction of the amplitude, and the current squares it.',
          'Verdict: the current is a fanatically sensitive gap ruler — atoms are mountains in exp(−2 kappa a) currency, which is the whole resolution story.',
        ], answer: 'T = 0.1286 / 1.65e-02 / 2.13e-03 / 2.73e-04 at 1 / 2 / 3 / 4 Å — each extra Å cuts the current x7.78 (cumulative x60.5, x471): atomic resolution from one exponential.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The clock ratio: the classical umbrella bend of ammonia runs at about 950 cm⁻¹ while the tunnelling clock runs at 0.7933 cm⁻¹. Compute the ratio and state what closes the gap between the two clocks.', solution: [
          'Sol. Split: two clocks, one ratio, one mechanism.',
          'Classical bend clock: 950 cm⁻¹ — the frequency of the umbrella vibration if the flip had to climb.',
          'Tunnelling clock: 0.7933 cm⁻¹ — the inversion splitting, the rate at which the molecule actually flips.',
          'Ratio: 950 / 0.7933 = 1197 — the classical clock runs 1197 times faster, and crosses nothing.',
          'The closer of the gap: the molecule tunnels the 2020 cm⁻¹ (24.15 kJ/mol) wall instead of climbing it — the split is set by kappa and the barrier width, not by thermal energy.',
          'Consequence: the flip survives cooling — a tunnelling clock does not stop when the thermal ladder is taken away, which is why cold ammonia clouds still shine at 23.79 GHz.',
        ], answer: '950 / 0.7933 = 1197x; the molecule tunnels the 24.15 kJ/mol barrier instead of climbing it, so the clock runs on kappa, not on temperature.' },
        { q: 'The ammonia maser: explain why the 9.84e-05 eV doublet makes stimulated emission at 23.79 GHz practical, and quote the wavelength the cavity must be built for.', solution: [
          'Sol. Split: the doublet, the sorting, the cavity, the legacy.',
          'The doublet: psi_s and psi_a of the inversion motion differ by 9.84e-05 eV = h × 23.79 GHz — a tiny, sharp, engine-pinned gap.',
          'Sorting: because the split is so small, an inhomogeneous electric field easily deflects molecules in the upper doublet member away from the lower — a beam enriched in the upper state is easy to make.',
          'Stimulated emission: send the enriched beam into a cavity tuned to 23.79 GHz and the upper-state molecules radiate coherently into it — amplification, the maser.',
          'Wavelength: lambda = c/nu = 1.26 cm — microwave plumbing, not optics; the first maser (1954) ran exactly this line.',
          'Legacy: the tunnelling doublet became the most stable clock of its era — barrier penetration promoted from decay physics to precision metrology.',
        ], answer: 'The 9.84e-05 eV doublet is easy to invert by field sorting and radiates coherently at 23.79 GHz; the cavity is built for lambda = 1.26 cm.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the complete alpha-decay essay: barrier top, Gamow exponent, the chain census, the naive-model honesty, and the corrections that close it. Every number must be the engine-pinned value.', solution: [
          'Sol. Split: barrier, exponent, census, honesty, corrections.',
          'Barrier: R = 1.2 × $222^{1/3}$ = 7.24 fm; V_top = 2 × 86 × 1.439965/7.24 = 34.20 MeV against the 4.784 MeV alpha — classically impossible by 7.1x.',
          'Exponent: v = 1.5186e7 m/s (0.05067 c); G = 2π Z_d Z_alpha alpha c/v = 155.75; the transmission carries exp(−G/2) with G/2 = 77.88.',
          'Census: Ra-226 1600 y (5.05e10 s), Po-218 3.10 min   (186 s), Po-214 164.3 microseconds; observed Ra-226/Po-214 half-life ratio 3.073e14.',
          'Honesty: the naive model prices exp(delta-G) = exp(39.76) = 1.689e17 — an overprice of about 550x against the observed 3.073e14.',
          'Corrections: the finite nuclear radius (the barrier starts at 7.24 fm, not r = 0) and the alpha pre-formation factor close the gap; the exponential owns fourteen orders, structure owns the last two-to-three.',
          'Moral: the Geiger-Nuttall line (slopes 280.5, 393.8) is the law\u2019s face; the 550x residue is where nuclear structure lives — say both, in that order, for full marks.',
        ], answer: 'Wall 34.20 MeV vs 4.784 MeV; G = 155.75; census 1600 y / 3.10 min   / 164.3 μs; naive 1.689e17 vs observed 3.073e14 — ~550x closed by the finite radius and pre-formation.' },
        { q: 'The STM design essay: from kappa to the feedback loop — why the exponential makes the microscope honest about distance, and what it demands in return.', solution: [
          'Sol. Split: kappa, the law, the loop, the demands.',
          'Register: kappa = 1.0244e10 m⁻¹ at the 4 eV work function; decay length 0.976 Å — one atomic radius per e-fold.',
          'Law: I ∝ exp(−2 kappa a); per extra 1 Å the transmission multiplies by 0.1286 — the current cuts x7.78, x60.5 by 3 Å, x471 by 4 Å.',
          'Sensitivity: a 0.1 Å drift moves the current about 23 percent — the exponential converts picometres into percent, the conversion every feedback loop needs.',
          'Loop: hold the current constant, and the tip\u2019s height traces the surface\u2019s electron density at atomic resolution — atoms are mountains in this currency.',
          'Demands: the same exponential punishes any gap contamination — clean tips, pristine vacuum, vibration isolation; a stray protrusion fakes an atom as easily as a real one makes contrast.',
          'Close the loop with section 1: the STM is the evanescent wave of Figure F1 charged with a bias voltage — the craft\u2019s purest instrument.',
        ], answer: 'kappa = 1.0244e10 m⁻¹; I ∝ exp(−2 kappa a) cuts x7.78 per Å and ~23 percent per 0.1 Å — constant-current feedback turns that into picometre rulership, at the price of clean tips and vacuum.' },
      ] },
    ] },
  ],
}

/* ==================================================================
 * seat N — lesson 3.5 'Delocalization and conjugation'
 * Quantum Chemistry ch.3 'The Schrodinger Craft and the Model Systems'
 * (EXAM-GAP LANE RUN 40, rotation slot 10). The CYCLIC census: the
 * particle on a ring, benzene's 6-electron closed shell, cyclobutadiene's
 * open-shell honesty, and the [10]/[14]annulene length census. Lesson 3.2
 * priced the LINEAR polyenes; this lesson closes the ring register and
 * never re-runs butadiene's arithmetic.
 *
 * Every number below is pinned in pin_check_qchem3.py (SEAT 5 block,
 * 266/266 GREEN) and recomputed by v-qchem305.ts. Ground registers:
 * GATE CY 2026 syllabus ('Rotational motion: Angular momentum operators'),
 * CSIR-NET chemical sciences (cyclic-census register), NIST CODATA-2018
 * constants, Atkins & McQuarrie as discipline maps — never reproduced.
 * STUDY-NEVER-REPRODUCE: every figure, example, quiz item and exercise
 * below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat N palette + font (the vivid census — 13 library-wide hexes)     */
/* ------------------------------------------------------------------ */
const cN = {
  ink: '#166534',      // deep green — titles, axes
  mid: '#16a34a',      // green — secondary strokes
  teal: '#0d9488',     // teal — ring circles, primary curves
  tealInk: '#0f766e',  // deep teal — labels
  amber: '#d97706',    // amber — electrons, highlights
  orange: '#ea580c',   // orange — hot annotations
  red: '#dc2626',      // red — warnings, open-shell marks
  panel: '#fef3c7',    // pale amber fill
  panel2: '#ffedd5',   // pale orange fill
  gold: '#fcd34d',     // gold — filled rungs
  mint: '#5eead4',     // mint — rings, waves
  white: '#ffffff',
}

const fN = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rN = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat N SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const qchemNTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cN.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rN(x)}" y="${rN(y)}" font-family="${fN}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemNLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cN.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rN(x1)}" y1="${rN(y1)}" x2="${rN(x2)}" y2="${rN(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemNDot = (x: number, y: number, color = cN.ink, r = 3.5): string =>
  `<circle cx="${rN(x)}" cy="${rN(y)}" r="${r}" fill="${color}"/>`

const qchemNRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rN(x)}" y="${rN(y)}" width="${rN(w)}" height="${rN(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemNArrow = (x1: number, y1: number, x2: number, y2: number, color = cN.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemNLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rN(x2)},${rN(y2)} ${rN(bx + px * 4.5)},${rN(by + py * 4.5)} ${rN(bx - px * 4.5)},${rN(by - py * 4.5)}" fill="${color}"/>`
}

const qchemNSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned ring constants for seat N's figure arithmetic
 * (mirrors pin_check_qchem3.py SEAT 5) */
const rBzN = 1.40            // A, benzene hexagon radius = C-C length
const EringBzN = 1.9448      // eV, the pinned ring quantum (display register)
const dEBzN = 5.8316         // eV, the pinned benzene HOMO-LUMO gap
const lamBzN = 212.5         // nm, the pinned benzene ring-model wavelength
const lam10N = 323.0         // nm, [10]annulene model prediction
const lam14N = 452.3         // nm, [14]annulene model prediction

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the ring and the m-ladder, with the +m/-m degeneracy drawn */
const qchemNFig1 = (): string => {
  const p: string[] = []
  /* left: the ring itself */
  p.push(`<circle cx="150" cy="210" r="86" fill="none" stroke="${cN.teal}" stroke-width="3.4"/>`)
  p.push(`<circle cx="150" cy="210" r="86" fill="none" stroke="${cN.mint}" stroke-width="1.2" stroke-dasharray="5 6"/>`)
  /* radius spoke + label */
  p.push(qchemNLine(150, 210, 226, 168, cN.tealInk, 1.6, '4 4'))
  p.push(qchemNDot(150, 210, cN.tealInk, 3))
  p.push(qchemNTxt(196, 180, 'r = 1.40 Å', 11.5, cN.tealInk, 'start'))
  p.push(qchemNTxt(150, 214, 'I = mₑr²', 11.5, cN.tealInk))
  /* the delocalized electron: uniform bright ring = constant |psi|^2 */
  p.push(qchemNDot(150, 124, cN.amber, 6))
  p.push(`<path d="M 150 124 A 86 86 0 0 1 222 152" fill="none" stroke="${cN.amber}" stroke-width="2.2"/>`)
  p.push(`<polygon points="222,152 214,146 211,158" fill="${cN.amber}"/>`)
  p.push(qchemNTxt(120, 108, 'ψ(θ) = exp(imθ): one bright, uniform belt —', 11.5, cN.amber))
  p.push(qchemNTxt(120, 124, 'delocalization in its purest dress', 11.5, cN.amber))
  p.push(qchemNTxt(150, 322, 'the only law: ψ(θ + 2π) = ψ(θ)', 12, cN.tealInk, 'middle', '700'))
  p.push(qchemNTxt(150, 340, 'no walls — periodicity quantizes', 11.5, cN.mid))
  /* right: the m-ladder */
  const rx = 468, rungW = 118
  const rung = (y: number, label: string, cap: string, hot: boolean, doublet: boolean): void => {
    if (doublet) {
      p.push(qchemNLine(rx - rungW / 2, y, rx + rungW / 2, y, cN.teal, 3))
      p.push(qchemNLine(rx - rungW / 2, y - 4, rx + rungW / 2, y - 4, cN.amber, 3))
    } else {
      p.push(qchemNLine(rx - rungW / 2, y, rx + rungW / 2, y, cN.teal, 3.4))
    }
    p.push(qchemNTxt(rx - rungW / 2 - 10, y + 4, label, 12, cN.ink, 'end', '700'))
    p.push(qchemNTxt(rx - 13, y + 22, cap, 11.5, hot ? cN.orange : cN.tealInk, 'middle', '700'))
  }
  rung(318, 'm = 0', 'holds 2 e⁻ — non-degenerate', true, false)
  rung(258, 'm = ±1', 'holds 4 e⁻ — doubly degenerate', false, true)
  rung(198, 'm = ±2', 'holds 4 e⁻ — doubly degenerate', false, true)
  rung(138, 'm = ±3', 'holds 4 e⁻ — doubly degenerate', false, true)
  /* the m^2 spacing on the ladder */
  p.push(qchemNArrow(560, 318, 560, 262, cN.mid, 1.8))
  p.push(qchemNTxt(572, 296, '1×', 10.5, cN.mid, 'start'))
  p.push(qchemNArrow(560, 198, 560, 146, cN.mid, 1.8))
  p.push(qchemNTxt(572, 176, '3×', 10.5, cN.mid, 'start'))
  p.push(qchemNTxt(rx, 70, 'E(m) = m²ħ²/2I — the ladder measured in E_ring = ħ²/2I', 13, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(452, 100, 'two circulation senses, one energy:', 11, cN.amber, 'end'))
  p.push(qchemNTxt(452, 116, '+m and −m share every rung', 11, cN.amber, 'end'))
  p.push(qchemNTxt(320, 382, 'the ring ladder: rungs at m², capacity 2 + 4m — the census chemistry reads', 11.5, cN.tealInk))
  return qchemNSvg(640, 400, 'The particle on a ring beside its energy ladder with the plus-minus m degeneracy drawn as paired rungs', p.join(''))
}

/* Fig 2 — benzene's 6-electron census: the closed shell and the gap */
const qchemNFig2 = (): string => {
  const p: string[] = []
  /* left: the benzene hexagon */
  const cx = 132, cy = 218, R = 84
  const hex: string[] = []
  for (let k = 0; k < 6; k++) {
    const ang = (Math.PI / 3) * k - Math.PI / 2
    hex.push(`${rN(cx + R * Math.cos(ang))},${rN(cy + R * Math.sin(ang))}`)
  }
  p.push(`<polygon points="${hex.join(' ')}" fill="${cN.panel}" stroke="${cN.teal}" stroke-width="3"/>`)
  for (let k = 0; k < 6; k++) {
    const ang = (Math.PI / 3) * k - Math.PI / 2
    p.push(qchemNDot(cx + R * Math.cos(ang), cy + R * Math.sin(ang), cN.amber, 5))
  }
  p.push(qchemNLine(cx, cy, cx + R * Math.cos(-Math.PI / 6), cy + R * Math.sin(-Math.PI / 6), cN.tealInk, 1.4, '4 4'))
  p.push(qchemNTxt(cx + 52, cy + 44, 'r = 1.40 Å', 11, cN.tealInk, 'start'))
  p.push(qchemNTxt(cx, cy + 4, 'benzene', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(cx, cy + 20, '6 π e⁻', 11.5, cN.orange, 'middle', '700'))
  p.push(qchemNTxt(cx, 336, 'hexagon radius = C–C length = 1.40 Å', 11, cN.tealInk))
  p.push(qchemNTxt(cx, 354, 'I = 1.7854 × 10⁻⁵⁰ kg m²', 11.5, cN.ink, 'middle', '700'))
  /* right: the census diagram */
  const bx = 420, bw = 150
  const level = (y: number, label: string, filled: number, tag: string, tagColor: string, dash = false): void => {
    /* two boxes for a degenerate pair; one for m = 0 */
    if (label === 'm = 0') {
      p.push(qchemNRect(bx + 42, y, 66, 34, filled >= 1 ? cN.gold : cN.white, dash ? cN.mid : cN.tealInk, 1.8))
      if (filled >= 1) { p.push(qchemNTxt(bx + 58, y + 23, '↑↓', 13, cN.ink)) }
      p.push(qchemNTxt(bx - 12, y + 23, label, 12, cN.ink, 'end', '700'))
    } else {
      p.push(qchemNRect(bx, y, 66, 34, filled >= 1 ? cN.gold : cN.white, dash ? cN.mid : cN.tealInk, 1.8))
      p.push(qchemNRect(bx + 84, y, 66, 34, filled >= 2 ? cN.gold : cN.white, dash ? cN.mid : cN.tealInk, 1.8))
      if (filled >= 1) p.push(qchemNTxt(bx + 16, y + 23, '↑↓', 13, cN.ink))
      if (filled >= 2) p.push(qchemNTxt(bx + 100, y + 23, '↑↓', 13, cN.ink))
      p.push(qchemNTxt(bx - 12, y + 23, label, 12, cN.ink, 'end', '700'))
    }
    if (tag) p.push(qchemNTxt(bx + 75, y + 52, tag, 11.5, tagColor, 'middle', '700'))
  }
  level(96, 'm = ±2', 0, 'LUMO — empty', cN.orange, true)
  level(196, 'm = ±1', 2, 'HOMO — full: 4 e⁻', cN.tealInk)
  level(296, 'm = 0', 1, '2 e⁻', cN.tealInk)
  /* the gap arrow */
  p.push(qchemNArrow(388, 232, 388, 136, cN.amber, 2.6))
  p.push(qchemNTxt(378, 188, 'dE', 12, cN.amber, 'end', '700'))
  p.push(qchemNTxt(bx + 84, 60, "benzene's closed shell", 13, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(bx + 84, 82, 'dE = 3E_ring = 5.8316 eV → 212.5 nm', 12, cN.amber, 'middle', '700'))
  p.push(qchemNTxt(bx + 84, 366, 'every occupied rung full — the 4n+2 census', 11.5, cN.tealInk))
  p.push(qchemNTxt(bx + 40, 388, 'observed: strong 203.5, weak 254 — the model lands between', 11.5, cN.mid))
  return qchemNSvg(640, 406, 'Benzene hexagon with radius 1.40 angstrom beside its six-electron fill map showing the closed shell and the 5.8316 electron-volt gap', p.join(''))
}

/* Fig 3 — cyclobutadiene's open-shell census and the distortion escape */
const qchemNFig3 = (): string => {
  const p: string[] = []
  /* left: the square ring */
  const cx = 116, cy = 212, R = 66
  const sq: string[] = []
  for (let k = 0; k < 4; k++) {
    const ang = (Math.PI / 2) * k + Math.PI / 4
    sq.push(`${rN(cx + R * Math.cos(ang))},${rN(cy + R * Math.sin(ang))}`)
  }
  p.push(`<polygon points="${sq.join(' ')}" fill="${cN.panel2}" stroke="${cN.red}" stroke-width="3"/>`)
  for (let k = 0; k < 4; k++) {
    const ang = (Math.PI / 2) * k + Math.PI / 4
    p.push(qchemNDot(cx + R * Math.cos(ang), cy + R * Math.sin(ang), cN.orange, 5))
  }
  p.push(qchemNTxt(cx, cy + 4, 'C₄H₄', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(cx, cy + 20, '4 π e⁻', 11.5, cN.red, 'middle', '700'))
  p.push(qchemNTxt(cx, 330, 'cyclobutadiene: N = 4 = 4n', 11.5, cN.tealInk))
  p.push(qchemNTxt(cx, 348, 'the square forces a degenerate ±1 pair', 11, cN.mid))
  /* middle: the census diagram */
  const bx = 330
  const box = (x: number, y: number, w: number, fill: string, stroke: string, glyph: string): void => {
    p.push(qchemNRect(x, y, w, 34, fill, stroke, 2))
    if (glyph) p.push(qchemNTxt(x + 16, y + 23, glyph, 13, cN.ink))
  }
  /* LUMO ±2: empty */
  box(bx, 118, 66, cN.white, cN.mid, '')
  box(bx + 84, 118, 66, cN.white, cN.mid, '')
  p.push(qchemNTxt(bx - 12, 141, 'm = ±2', 12, cN.ink, 'end', '700'))
  p.push(qchemNTxt(bx + 168, 141, 'empty', 11.5, cN.mid, 'start'))
  /* HOMO ±1: half-filled, red */
  box(bx, 216, 66, cN.panel, cN.red, '↑')
  box(bx + 84, 216, 66, cN.panel, cN.red, '↑')
  p.push(qchemNTxt(bx - 12, 239, 'm = ±1', 12, cN.ink, 'end', '700'))
  p.push(qchemNTxt(bx, 268, 'half-filled: 2 unpaired', 11.5, cN.red, 'start', '700'))
  /* m = 0: full */
  box(bx + 42, 312, 66, cN.gold, cN.tealInk, '↑↓')
  p.push(qchemNTxt(bx - 12, 335, 'm = 0', 12, cN.ink, 'end', '700'))
  p.push(qchemNTxt(bx + 168, 335, '2 e⁻', 11.5, cN.tealInk, 'start'))
  p.push(qchemNTxt(bx + 75, 84, 'the open shell', 13, cN.red, 'middle', '700'))
  p.push(qchemNTxt(bx + 75, 384, '4 = 2 (m = 0) + 2 (half of ±1): Hund fills singly', 11.5, cN.tealInk))
  /* right: the distortion escape */
  p.push(qchemNRect(548, 118, 56, 56, cN.white, cN.red, 2))
  p.push(qchemNTxt(576, 150, 'square', 10, cN.red))
  p.push(qchemNArrow(576, 186, 576, 228, cN.amber, 2.2))
  p.push(qchemNRect(548, 236, 74, 40, cN.white, cN.teal, 2))
  p.push(qchemNTxt(576, 260, 'rectangle', 10, cN.tealInk))
  p.push(qchemNTxt(576, 300, 'the split ±1 pair', 10.5, cN.amber))
  p.push(qchemNTxt(576, 316, 're-pairs the 2 e⁻', 10.5, cN.tealInk))
  p.push(qchemNTxt(576, 348, 'the model\u2019s honesty:', 11, cN.orange, 'middle', '700'))
  p.push(qchemNTxt(576, 364, 'it predicts the instability', 11, cN.orange, 'middle', '700'))
  p.push(qchemNTxt(576, 380, 'and the way out', 11, cN.orange, 'middle', '700'))
  return qchemNSvg(640, 406, 'Cyclobutadiene square ring with its four-electron open-shell census showing the half-filled degenerate pair and the rectangular distortion that splits it', p.join(''))
}

/* Fig 4 — the annulene lambda bars: 212.5 / 323.0 / 452.3 nm */
const qchemNFig4 = (): string => {
  const p: string[] = []
  const L = 90, R = 596, B = 286
  const xOf = (nm: number): number => L + ((nm - 150) / (500 - 150)) * (R - L)
  /* the visible-region shading from 380 nm up */
  p.push(qchemNRect(xOf(380), B - 132, xOf(500) - xOf(380), 132, cN.panel, cN.panel, 0.5))
  p.push(qchemNTxt(xOf(380) + 58, B - 118, 'visible', 11, cN.amber, 'middle', '700'))
  /* axis */
  p.push(qchemNLine(L, B, R + 6, B, cN.ink, 1.6))
  for (const nm of [200, 250, 300, 350, 400, 450, 500]) {
    p.push(qchemNLine(xOf(nm), B, xOf(nm), B + 5, cN.mid, 1.2))
    p.push(qchemNTxt(xOf(nm), B + 20, String(nm), 10.5, cN.mid))
  }
  p.push(qchemNTxt((L + R) / 2, B + 59, 'wavelength (nm)', 11.5, cN.tealInk))
  /* the three bars */
  const bar = (nm: number, label: string, sub: string, color: string, fill: string): void => {
    const x = xOf(nm)
    p.push(qchemNRect(x - 25, B - 128, 50, 128, fill, color, 2.2))
    p.push(qchemNTxt(x, B - 142, `${label} nm`, 12, color, 'middle', '700'))
    p.push(qchemNTxt(x, B + 38, sub, 11, cN.ink, 'middle', '700'))
  }
  bar(lamBzN, '212.5', 'benzene · 6e · m = 1', cN.teal, cN.mint)
  bar(lam10N, '323.0', '[10] · 10e · m = 2', cN.amber, cN.gold)
  bar(lam14N, '452.3', '[14] · 14e · m = 3', cN.orange, cN.panel2)
  /* the redder arrow */
  p.push(qchemNArrow(xOf(240), 70, xOf(470), 70, cN.red, 2.2))
  p.push(qchemNTxt((xOf(240) + xOf(470)) / 2, 58, 'redder as the ring grows: dE = (2m+1)E_ring(N), E_ring ∝ 1/r², r ∝ N', 12, cN.red, 'middle', '700'))
  p.push(qchemNTxt((L + R) / 2, 386, 'model predictions, honestly labeled — real annulenes bond-alternate and bend', 11.5, cN.tealInk))
  return qchemNSvg(640, 400, 'Bar strip of the three pinned ring wavelengths 212.5, 323.0 and 452.3 nanometres marching redward as the annulene grows', p.join(''))
}

/* Sol fig A — benzene's HOMO-LUMO arrow strip (for the gap-pricing exercise) */
const qchemNSolA = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, 'benzene: HOMO ±1 → LUMO ±2', 13, cN.ink, 'middle', '700'))
  /* LUMO row */
  p.push(qchemNRect(120, 52, 78, 36, cN.white, cN.mid, 1.8))
  p.push(qchemNRect(216, 52, 78, 36, cN.white, cN.mid, 1.8))
  p.push(qchemNTxt(159, 44, 'm = +2', 11, cN.mid))
  p.push(qchemNTxt(255, 44, 'm = −2', 11, cN.mid))
  p.push(qchemNTxt(408, 76, 'LUMO: ±2 — empty', 12, cN.orange, 'start', '700'))
  /* the gap arrow */
  p.push(qchemNArrow(320, 128, 320, 86, cN.amber, 2.6))
  p.push(qchemNArrow(320, 138, 320, 180, cN.amber, 2.6))
  p.push(qchemNTxt(348, 116, 'dE = 3E_ring = 5.8316 eV', 12.5, cN.amber, 'start', '700'))
  p.push(qchemNTxt(348, 134, 'λ = 1239.842/5.8316 ≈ 212.5 nm', 12, cN.amber, 'start'))
  /* HOMO row */
  p.push(qchemNRect(120, 186, 78, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNRect(216, 186, 78, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNTxt(159, 209, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(255, 209, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(159, 238, 'm = +1', 11, cN.tealInk))
  p.push(qchemNTxt(255, 238, 'm = −1', 11, cN.tealInk))
  p.push(qchemNTxt(408, 210, 'HOMO: ±1 — full (4 e⁻)', 12, cN.tealInk, 'start', '700'))
  return qchemNSvg(640, 258, 'Benzene HOMO minus LUMO arrow strip with the 5.8316 electron-volt gap arrow and the 212.5 nanometre wavelength', p.join(''))
}

/* Sol fig B — the r-proportional-to-N geometry (for the [10] exercise) */
const qchemNSolB = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, 'r = N × 1.40 Å / (2π) — the same segment, longer circle', 13, cN.ink, 'middle', '700'))
  /* [10] ring: r = 2.228 A -> 62 px; 10 ticks */
  const c1x = 170, c1y = 148, r1 = 62
  p.push(`<circle cx="${c1x}" cy="${c1y}" r="${r1}" fill="none" stroke="${cN.amber}" stroke-width="3"/>`)
  for (let k = 0; k < 10; k++) {
    const ang = (2 * Math.PI * k) / 10 - Math.PI / 2
    p.push(qchemNDot(c1x + r1 * Math.cos(ang), c1y + r1 * Math.sin(ang), cN.orange, 4))
  }
  p.push(qchemNTxt(c1x, c1y + 4, 'N = 10', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(c1x, c1y + 88, 'r = 14.0/6.2832 = 2.228 Å', 12, cN.amber, 'middle', '700'))
  /* [14] ring: r = 3.119 A -> 87 px; 14 ticks */
  const c2x = 462, c2y = 148, r2 = 87
  p.push(`<circle cx="${c2x}" cy="${c2y}" r="${r2}" fill="none" stroke="${cN.teal}" stroke-width="3"/>`)
  for (let k = 0; k < 14; k++) {
    const ang = (2 * Math.PI * k) / 14 - Math.PI / 2
    p.push(qchemNDot(c2x + r2 * Math.cos(ang), c2y + r2 * Math.sin(ang), cN.tealInk, 4))
  }
  p.push(qchemNTxt(c2x, c2y + 4, 'N = 14', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(c2x, c2y + 112, 'r = 19.6/6.2832 = 3.119 Å', 12, cN.teal, 'middle', '700'))
  p.push(qchemNTxt(320, 264, 'ten and fourteen 1.40 Å segments unwound onto circles: I = mₑr², so E_ring falls as 1/r²', 11.5, cN.tealInk))
  return qchemNSvg(640, 284, 'Two ring sketches with ten and fourteen segment ticks and radii 2.228 and 3.119 angstroms', p.join(''))
}

/* Sol fig C — the [10]annulene census strip (for the state-counting exercise) */
const qchemNSolC = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, '[10]annulene: 10 e⁻ = 2 + 4 + 4 — closed shell', 13, cN.ink, 'middle', '700'))
  /* m = 0 */
  p.push(qchemNRect(96, 92, 66, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNTxt(129, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(129, 146, 'm = 0 · 2e', 11, cN.tealInk))
  /* ±1 pair */
  p.push(qchemNRect(216, 92, 66, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNRect(300, 92, 66, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNTxt(249, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(333, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(291, 146, 'm = ±1 · 4e', 11, cN.tealInk))
  /* ±2 pair (HOMO) */
  p.push(qchemNRect(386, 92, 66, 36, cN.gold, cN.amber, 2.2))
  p.push(qchemNRect(470, 92, 66, 36, cN.gold, cN.amber, 2.2))
  p.push(qchemNTxt(419, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(503, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(461, 146, 'm = ±2 · 4e — HOMO', 11, cN.amber, 'middle', '700'))
  /* LUMO note */
  p.push(qchemNRect(386, 34, 66, 30, cN.white, cN.mid, 1.6))
  p.push(qchemNRect(470, 34, 66, 30, cN.white, cN.mid, 1.6))
  p.push(qchemNTxt(560, 54, 'LUMO: ±3 — empty', 11.5, cN.orange, 'start', '700'))
  p.push(qchemNTxt(320, 196, 'filled m = (10 − 2)/4 = 2, so dE = (2×2+1)E_ring = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm', 12, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(320, 218, 'five orbitals × two spins = ten: the census closes exactly', 11.5, cN.tealInk))
  return qchemNSvg(640, 238, 'The ten-electron census strip of decannulene with filled rungs m zero plus minus one and plus minus two and the empty LUMO', p.join(''))
}

/* Sol fig D — the redder-with-length chips (for the law-reading exercise) */
const qchemNSolD = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, 'the pinned λ ladder: 212.5 → 323.0 → 452.3 nm', 13, cN.ink, 'middle', '700'))
  const chip = (x: number, name: string, lam: string, color: string, fill: string): void => {
    p.push(qchemNRect(x - 86, 52, 172, 62, fill, color, 2.2))
    p.push(qchemNTxt(x, 76, name, 12.5, cN.ink, 'middle', '700'))
    p.push(qchemNTxt(x, 98, `${lam} nm`, 13, color, 'middle', '700'))
  }
  chip(110, 'benzene (6e)', '212.5', cN.teal, cN.mint)
  chip(320, '[10] (10e)', '323.0', cN.amber, cN.gold)
  chip(530, '[14] (14e)', '452.3', cN.orange, cN.panel2)
  p.push(qchemNArrow(200, 83, 228, 83, cN.red, 2.2))
  p.push(qchemNArrow(410, 83, 438, 83, cN.red, 2.2))
  p.push(qchemNTxt(320, 146, 'every step: dE ∝ (2m+1)/r² with r ∝ N — smaller gap, redder light', 12, cN.red, 'middle', '700'))
  p.push(qchemNTxt(320, 170, '[14] lands at the visible edge — the carotenoid register', 11.5, cN.tealInk))
  return qchemNSvg(640, 192, 'Three wavelength chips 212.5, 323.0 and 452.3 nanometres joined by redward arrows', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonQchemN: Lesson = {
  id: 'qchem-delocalization-conjugation',
  number: '3.5',
  title: 'Delocalization and conjugation',
  concepts: [
    'particle on a ring',
    'angular momentum quantization',
    'cyclic polyene',
    'aromatic 4n+2 census',
    'degeneracy',
    'annulene',
    'delocalization',
  ],
  objectives: [
    'Derive the ring ladder E_m = m²ħ²/2I from single-valuedness ψ(θ + 2π) = ψ(θ), and state why periodicity quantizes without walls.',
    'Read the ±m degeneracy law off the m² dependence: m = 0 non-degenerate, every ±m pair doubly degenerate with capacity 2 + 4m.',
    'Price benzene from the pinned register: I = 1.7854 × 10⁻⁵⁰ kg m², E_ring = 1.9448 eV, dE = 5.8316 eV → 212.5 nm, and place it honestly between the observed 203.5 / 254 nm bands.',
    'Run the cyclic electron census on cyclobutadiene (open shell) and on [10]/[14]annulene (closed shells at 323.0 / 452.3 nm), reading the 4n / 4n+2 rule off the levels.',
    'State the gap-closure law dE ∝ (2m+1)/r² with r ∝ N, and the model\u2019s edges (electron–electron repulsion, bond alternation) that chapter 6\u2019s MO machinery repairs.',
  ],
  prerequisites: ['qchem-conjugation-application', 'qchem-the-box-solved'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'atkins-mqm'],
  blocks: [
    /* ---------- section 1: Around the Ring ---------- */
    { kind: 'heading', text: 'Around the Ring' },
    { kind: 'para', text: 'Lesson 3.2 priced the linear polyenes on a line, and the line did its job well — but chemistry\u2019s most famous delocalized system is not a line. Benzene\u2019s six π electrons do not roam a segment with two ends; they roam a **closed loop**, a circle threaded through six p orbitals, and a circle has no walls to bounce off. So the model-builder\u2019s next craft move is forced on us: put the quantum particle on a **ring**. The construction is the simplest conceivable — one electron of mass $m_e$ constrained to a circle of radius $r$, free to slide anywhere along the loop but never off it — and yet it contains, in one equation, the quantization of angular momentum, the degeneracy structure that makes aromaticity legible, and the color law that lesson 3.2 found on the line. Everything this lesson prices is a consequence of one geometric fact: **the path closes on itself.**' },
    { kind: 'para', text: 'The craft begins with the wavefunction\u2019s shape. On a ring the natural coordinate is not $x$ but the angle $\\theta$, and the free-particle waves become running waves around the loop, $\\psi(\\theta) = A\\,e^{im\\theta}$: one wavelength (or an integer number of them) wrapped around the circle. The probability density $|\\psi|^2 = |A|^2$ is perfectly uniform — the electron belongs to no particular bond, which is *delocalization* stated mathematically. But a wave on a ring must satisfy a condition no linear wave ever faced: when the electron comes back to where it started, the wave must agree with itself. The single-valuedness demand $\\psi(\\theta + 2\\pi) = \\psi(\\theta)$ is the ring\u2019s whole boundary condition — and it does the job that the box\u2019s infinite walls did in lessons 3.1 and 3.2, without a single wall.' },
    { kind: 'derivation', title: 'Periodicity quantizes the ring', statement: 'A particle of mass $m_e$ on a ring of radius $r$ carries $\\psi(\\theta) = A\\,e^{im\\theta}$. Demand single-valuedness, $\\psi(\\theta + 2\\pi) = \\psi(\\theta)$, and read off the energy ladder.', steps: [
      { label: 'Impose the closed loop', formula: 'e^{im(\\theta + 2\\pi)} = e^{im\\theta}\\,e^{i 2\\pi m} = e^{im\\theta} \\;\\Longrightarrow\\; e^{i 2\\pi m} = 1', explanation: 'Shifting once around the circle multiplies the wave by $e^{i2\\pi m}$; agreement with the starting wave forces that factor to be exactly 1.' },
      { label: 'Read the quantum number', formula: 'm = 0, \\pm 1, \\pm 2, \\pm 3, \\ldots', explanation: 'The condition holds only for integer $m$ — positive (clockwise circulation), negative (counterclockwise), or zero (no circulation). Periodicity, not a wall, produced the integers.' },
      { label: 'Normalize on the circle', formula: '|A|^2 \\times 2\\pi = 1 \\;\\Longrightarrow\\; A = \\tfrac{1}{\\sqrt{2\\pi}}', explanation: 'The density is uniform, so one integral around the loop fixes the amplitude: the wavefunction is $\\psi_m(\\theta) = e^{im\\theta}/\\sqrt{2\\pi}$.' },
      { label: 'Apply the Hamiltonian', formula: '\\hat{H} = -\\dfrac{\\hbar^2}{2I}\\,\\dfrac{d^2}{d\\theta^2}, \\qquad I = m_e r^2', explanation: 'With $s = r\\theta$ the kinetic operator carries the moment of inertia $I = m_e r^2$ — the rotational analog of the mass in the box.' },
      { label: 'Read the energy', formula: 'E_m = \\dfrac{m^2 \\hbar^2}{2 I} = m^2\\,E_{ring}, \\qquad E_{ring} \\equiv \\dfrac{\\hbar^2}{2 I}', explanation: 'Each wave is an eigenfunction with eigenvalue $m^2$ times one natural unit — the **ring quantum** $E_{ring}$, the ladder\u2019s currency for the rest of this lesson.' },
    ], result: 'The ring ladder is $E_m = m^2 \\hbar^2/2I$ with $m = 0, \\pm 1, \\pm 2, \\ldots$ and $L_z = m\\hbar$: a quantized angular momentum read straight off the requirement that the wave close on itself.' },
    { kind: 'para', text: 'Now the degeneracy law — the single most consequential feature of the ring, and the one the box never showed us. The energy depends on $m^2$, so $+m$ and $-m$ — the clockwise and counterclockwise circulating waves — are *different states with exactly the same energy*. A perfect ring has no preferred direction of travel, and the Hamiltonian cannot tell the two senses apart. Only $m = 0$ escapes: with no circulation at all there is no second sense to flip, so the ground rung is **non-degenerate**. Count the capacity and the chemistry falls out immediately: $m = 0$ is one orbital holding two electrons of opposite spin; every $\\pm m$ pair is two degenerate orbitals holding four. The ladder\u2019s capacity rule is therefore $2 + 4m$ electrons through rung $m$ — and every aromatic mystery of this chapter reduces to asking whether a molecule\u2019s electron count lands exactly on one of those numbers.' },
    { kind: 'figure', svg: qchemNFig1(), caption: 'Figure 1 — the ring and its ladder. Left: the circle of radius r with the uniform bright belt of the delocalized wave. Right: rungs at m²E_ring, with the ±m degeneracy drawn as paired lines: two circulation senses, one energy. Capacity 2 + 4m is the census chemistry reads.' },
    { kind: 'table', caption: 'The ring ladder register — every row is pinned arithmetic: E_m = m²ħ²/2I, I = mₑr²', head: ['rung m', 'distinct orbitals', 'capacity (e⁻)', 'energy', 'L_z'], rows: [
      ['0', '1 (non-degenerate)', '2', '0', '0'],
      ['±1', '2 (doubly degenerate)', '4', '1 × E_ring', '±ħ'],
      ['±2', '2 (doubly degenerate)', '4', '4 × E_ring', '±2ħ'],
      ['±3', '2 (doubly degenerate)', '4', '9 × E_ring', '±3ħ'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the ring is the right model here', text: 'The box priced chains; the ring prices cycles — and cycles are where chemistry hides its most valuable signatures. Benzene *is* a ring of p orbitals, so the model is not a cartoon of the molecule but its skeleton. The reading protocol is exactly the one lesson 3.2 taught on the line — count levels, weigh capacity, pour in electrons — but on the ring the census acquires a new verdict word: **degeneracy**. Whether the top occupied rung is full or half-full is the whole difference between benzene\u2019s stability and cyclobutadiene\u2019s reactivity, and the model sees it without ever drawing an orbital shape.' },
    { kind: 'equation', latex: 'E_m = m^2\\,E_{ring}, \\qquad E_{ring} = \\dfrac{\\hbar^2}{2 m_e r^2}, \\qquad L_z = m\\hbar', note: 'the ring register in one line: rungs at m², the unit falls as 1/r², and the angular momentum quantum is ħ' },
    { kind: 'para', text: 'One more piece of bookkeeping before the chemistry: the ladder\u2019s unit. Every energy the ring will ever quote is $m^2 E_{ring}$, and $E_{ring} = \\hbar^2/2I = \\hbar^2/2m_e r^2$ — so the whole ladder densifies as the ring grows, falling as $1/r^2$. Big ring: closely spaced rungs. Small ring: strung-out ladder. That innocent scaling is the ring\u2019s version of the box\u2019s $1/L^2$ law, and in section 4 it becomes the **redder-with-length** rule for annulenes. The angular momentum rides along too: $L_z = m\\hbar$ means the quantum number that sizes the energy also measures the circulation — the same operator the GATE syllabus names under \u201cRotational motion: Angular momentum operators.\u201d The ring is, in fact, the cleanest one-body stage on which that syllabus line plays out.' },

    /* ---------- section 2: Benzene's Census ---------- */
    { kind: 'heading', text: 'Benzene\u2019s Census' },
    { kind: 'para', text: 'Build the model molecule. Benzene\u2019s carbon skeleton is a regular hexagon with every C–C distance 1.40 Å, and for a regular hexagon the circumradius equals the side — so the ring radius is $r = 1.40$ Å exactly. One π electron per carbon gives six electrons to pour onto the ladder. The moment of inertia is the electron\u2019s mass on that circle: $I = m_e r^2 = 9.1093837015 \\times 10^{-31}\\,\\text{kg} \\times (1.40 \\times 10^{-10}\\,\\text{m})^2 = 1.7854 \\times 10^{-50}\\,\\text{kg}\\,\\text{m}^2$ — the pinned register\u2019s first number. The ring quantum follows: $E_{ring} = \\hbar^2/2I = 1.9448$ eV. Everything else in this section is bookkeeping against that currency.' },
    { kind: 'para', text: 'Now the census. Six electrons: two fill $m = 0$; the next four fill the $\\pm 1$ pair to the last spin state. Every occupied rung is **complete** — a closed shell. The highest filled level (the HOMO) is the $\\pm 1$ pair; the first empty one (the LUMO) is $\\pm 2$. The excitation energy is the ladder\u2019s own arithmetic: $\\Delta E = (2^2 - 1^2)\\,E_{ring} = 3\\,E_{ring}$, which the register prices at $\\Delta E = 5.8316$ eV. Convert to light: $\\lambda = hc/\\Delta E = 1239.842/5.8316 \\approx 212.5$ nm — deep ultraviolet. The model has, with no adjustable parameter beyond the 1.40 Å geometry, produced a definite spectroscopic prediction for benzene\u2019s first allowed absorption.' },
    { kind: 'figure', svg: qchemNFig2(), caption: 'Figure 2 — benzene\u2019s 6-electron fill map. The hexagon (radius = side = 1.40 Å) feeds six electrons into the ladder: m = 0 full, ±1 full — a closed shell. The HOMO–LUMO arrow spans 3E_ring = 5.8316 eV → 212.5 nm.' },
    { kind: 'example', title: 'Pricing benzene\u2019s gap from the pinned register', steps: [
      'Take the geometry: hexagon radius = C–C length = 1.40 Å, so I = mₑr² = 9.1093837015 × 10⁻³¹ kg × (1.40 × 10⁻¹⁰ m)² = 1.7854 × 10⁻⁵⁰ kg m².',
      'Now, E_ring = ħ²/2I = 1.9448 eV (pinned register) — the ladder\u2019s unit.',
      'Now, pour 6 electrons: m = 0 holds 2, ±1 holds 4 → closed shell, HOMO ±1, LUMO ±2.',
      'Take the gap: dE = (2² − 1²)E_ring = 3E_ring = 5.8316 eV.',
      'Hence λ = hc/dE = 1239.842/5.8316 ≈ 212.5 nm — the free ring\u2019s benzene line.',
    ], answer: 'dE = 3E_ring = 5.8316 eV → λ ≈ 212.5 nm (pinned register)' },
    { kind: 'callout', tone: 'warn', title: 'The observed-register honesty', text: 'Benzene\u2019s real spectrum shows a strong band near 203.5 nm and a weaker, vibronically structured band near 254 nm. The free ring\u2019s 212.5 nm lands **between** them — a genuinely respectable miss for a model that ignores everything except the circle. What the model misses, honestly: the electron–electron repulsion (each electron here feels only the ring, not its five siblings), the bond-length alternation (real benzene breathes between two Kekulé patterns), and the vibronic progression that dresses the 254 nm band. What the model gets *exactly* right is the census logic itself: the closed shell, the HOMO and LUMO identities, the 4n+2 signature. Quote 212.5 nm as a **model number** — the register\u2019s word, not the spectrometer\u2019s.' },
    { kind: 'para', text: 'The census\u2019s verdict — closed shell — is the model\u2019s first word on the question that named a whole field: why is benzene so *special*? Six electrons, in this arithmetic, is not just one number among many; it is the count that completes the ladder through $m = 1$ with nothing left over and nothing missing. Six equals $4n + 2$ with $n = 1$. The next sections show the rule from both sides: what happens when the count is $4n$ (cyclobutadiene\u2019s open shell), and how the same census scales to rings of ten and fourteen electrons (the annulenes, where the ladder\u2019s $1/r^2$ densification turns the census into a color law). The full molecular-orbital machinery — Hückel\u2019s coefficients, the resonance energies, the delocalization stabilizations — rides in chapter 6; the free ring\u2019s job here is to make the *counting* behind that machinery transparent before any matrix is diagonalized.' },
    /* ---------- section 3: The Open-Shell Honesty ---------- */
    { kind: 'heading', text: 'The Open-Shell Honesty' },
    { kind: 'para', text: 'Pour four electrons instead of six and the census changes its verdict. Cyclobutadiene, $\\mathrm{C_4H_4}$, is a four-membered ring with one π electron per carbon — four electrons for the ladder. Two fill $m = 0$ as before. The remaining two face the $\\pm 1$ pair: two *degenerate* orbitals with room for four electrons, and only two to give. Hund\u2019s rule decides the fill — one electron per orbital, spins parallel — and the census comes back **open shell**: the top occupied rung is half-full, carrying two unpaired electrons. Nothing in the box lessons prepared this verdict, because nothing in the box is degenerate; the ring\u2019s $\\pm$ symmetry manufactures it, and a $4n$ electron count walks straight into it.' },
    { kind: 'figure', svg: qchemNFig3(), caption: 'Figure 3 — cyclobutadiene\u2019s open-shell census. m = 0 full (2e⁻); the degenerate ±1 pair takes only two electrons, one per orbital: two unpaired spins. Right: the molecule\u2019s escape — distort square → rectangle, split the ±1 pair, re-pair the electrons.' },
    { kind: 'para', text: 'Read the rule straight off the levels, because this is the whole 4n / 4n+2 story in census language. The capacity through rung $m$ is $2 + 4m$. An electron count $N = 4n + 2$ lands exactly on capacity $2 + 4n$ — at $m = (N-2)/4$, an integer — so the shell closes with the top rung full. An electron count $N = 4n$ overshoots the last closable rung by two: those two must share a degenerate pair, one electron each, and the shell stays open. Cyclobutadiene is the $n = 1$ case: $m = 0$ full, $\\pm 1$ half-filled. The same reading gives the larger open-shell rings their walk: any square-or-regular $4n$ cycle carries an unpaired-electron ladder into its ground state.' },
    { kind: 'para', text: 'And now the model earns its keep twice. A half-filled degenerate level is not a stable place for a molecule to live — degenerate orbitals, partially filled, invite the Jahn–Teller-style escape: **distort**. Cyclobutadiene does exactly that. The square puckers into a rectangle, the $+1$ and $-1$ rungs split apart, the two unpaired electrons pair up in the lower of the two, and the open-shell census closes itself by breaking the very symmetry that created it. The free ring could never have predicted the rectangle\u2019s bond lengths — but it *did* predict the instability, the unpaired spins, and the incentive to break degeneracy. That is antiaromaticity read off a level diagram, decades of chemistry condensed into a counting argument — and it is why examiners love this census: the 4n/4n+2 rule is not memorized here, it is *derived*, in four lines, from capacity $2 + 4m$.' },
    { kind: 'callout', tone: 'insight', title: 'Hückel-adjacent, honestly', text: 'The full Hückel molecular-orbital treatment of cyclobutadiene (chapter 6) computes the actual splitting, the resonance energies, and the coefficient patterns. The free-ring census carries the *same physics at census resolution*: degenerate pair + partial filling = instability + distortion. When chapter 6\u2019s MO machinery puts numbers on the rectangle\u2019s splitting, the reason it splits at all will be the one this census already stated. Treat the two as zoom levels on one picture, not as rival theories.' },
    { kind: 'callout', tone: 'warn', title: 'The classic trap: m versus n', text: 'Keep the two counters separate or the census collapses. Lowercase m is the ring ladder\u2019s own quantum number \u2014 it labels rungs and carries the ±m degeneracy. Lowercase n is the aromatic-counting integer \u2014 it appears only inside 4n and 4n+2 and never labels a rung. The fill rule joins them cleanly: a 4n+2 electron ring closes at rung m = n, so benzene (n = 1) closes at m = 1 and [14]annulene (n = 3) at m = 3. Papers set the confusion as a trap; the census dissolves it the moment you ask which ladder you are standing on.' },

    /* ---------- section 4: The Annulene Census ---------- */
    { kind: 'heading', text: 'The Annulene Census' },
    { kind: 'para', text: 'Now let the ring grow. An annulene $[N]$ is a monocyclic polyene with $N$ CH units — one 1.40 Å segment per edge in the model\u2019s uniform picture — and the natural radius comes from unwinding the perimeter onto a circle: $r = N \\times 1.40\\,\\text{Å}/(2\\pi)$. (Benzene keeps its pinned $r = 1.40$ Å from the hexagon\u2019s own geometry; the annulene formula is the longer rings\u2019 census convention.) The moment of inertia grows as $r^2$, so the ring quantum falls as $1/r^2$: the ladder packs itself more tightly the longer the ring. Meanwhile the electron count climbs one per segment, and the census question — closed or open? — is answered by the same capacity rule: $N = 4n + 2$ closes the shell at filled $m = (N-2)/4$.' },
    { kind: 'para', text: 'Two pinned members carry the register. **[10]Annulene**: ten electrons, filled $m = (10-2)/4 = 2$, radius $r = 2.228$ Å, ring quantum $E_{ring} = 0.7674$ eV. The gap runs from the HOMO $\\pm 2$ to the LUMO $\\pm 3$: $\\Delta E = (3^2 - 2^2)\\,E_{ring} = 5\\,E_{ring} = 3.8369$ eV, so $\\lambda = 1239.842/3.8369 \\approx 323.0$ nm — a model prediction, honestly labeled. **[14]Annulene**: fourteen electrons, filled $m = 3$, radius $r = 3.119$ Å, ring quantum $E_{ring} = 0.3916$ eV, gap $\\Delta E = (4^2 - 3^2)\\,E_{ring} = 7\\,E_{ring} = 2.7414$ eV, $\\lambda \\approx 452.3$ nm — the violet edge of the visible. Both numbers are the free ring\u2019s own; real annulenes bond-alternate and bulge from planarity, and chapter 6\u2019s machinery prices those corrections. The census\u2019s job is the *trend*, and the trend is unambiguous.' },
    { kind: 'figure', svg: qchemNFig4(), caption: 'Figure 4 — the annulene λ bars: 212.5 → 323.0 → 452.3 nm. Each bar is a free-ring prediction for a closed-shell 4n+2 census (m = 1, 2, 3). The march redward is the gap-closure law on a ring; [14] reaches the visible edge — the carotenoid register.' },
    { kind: 'para', text: 'State the law the bars obey. The gap is $\\Delta E = (2m+1)\\,E_{ring}(N)$ with $E_{ring} = \\hbar^2/2m_e r^2$: the **gap-closure law**, $\\Delta E \\sim (2m+1)/r^2$ with $r \\propto N$. Two effects pull the same way: the ring quantum falls as $1/N^2$, and although the level factor $2m+1$ grows (as $N/2$ at the census point), the $1/r^2$ densification wins — so longer rings absorb at longer wavelengths. Check it against the register\u2019s own pair: $\\Delta E_{14}/\\Delta E_{10} = 2.7414/3.8369 = 0.714$, while the law says $(7/5) \\times (2.228/3.119)^2 = 0.714$ — agreement to a few hundredths of a percent. The same redder-with-length rule that lesson 3.2 found on the linear polyenes reappears here on the closed loop, and [14]\u2019s 452.3 nm lands on the visible edge — the carotenoid register, reached this time by cyclicity instead of by chain length.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the cyclic-census register', text: 'GATE CY 2026 lists \u201cRotational motion: Angular momentum operators\u201d — the particle on a ring is the minimal stage for exactly that line: $L_z = m\\hbar$, the $m^2$ ladder, and the $\\pm m$ degeneracy are its standard one-mark and two-mark questions. CSIR-NET\u2019s chemical-sciences papers work the cyclic census as fill-diagram chains: benzene closed shell, cyclobutadiene open, the annulene $m = (N-2)/4$ and $\\Delta E = (2m+1)E_{ring}$ conversions. The pinned numbers to carry cold: $E_{ring}$ (benzene) = 1.9448 eV, $\\Delta E = 5.8316$ eV → 212.5 nm; [10] → 323.0 nm; [14] → 452.3 nm; and the honest footnote that 212.5 sits between the observed 203.5 / 254 nm bands.' },

    /* ---------- section 5: What Delocalization Is Worth ---------- */
    { kind: 'heading', text: 'What Delocalization Is Worth' },
    { kind: 'para', text: 'Weigh the model. Its worth is that one picture — a wave on a closed loop — does three jobs without a single fitted parameter. Job one: **quantization without walls**. Periodicity alone produced the integers $m$; the ring\u2019s topology is the boundary condition. Job two: **the census**. Levels × capacity × electron count = closed shell or open shell, and that single verdict separates aromatic ($4n+2$: benzene, [10], [14]) from antiaromatic ($4n$: cyclobutadiene) — the rule that organizes a century of ring chemistry, here *derived* rather than recited. Job three: **the color law**. $\\Delta E = (2m+1)E_{ring}$ with $E_{ring} \\propto 1/r^2$ reddens as rings grow, landing [14] at the visible edge. Three jobs, one equation, $E_m = m^2\\hbar^2/2I$.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) quantization without walls — the single-valuedness condition ψ(θ + 2π) = ψ(θ) plays the box walls\u2019 role; the ladder is m²E_ring and L_z = mħ;',
      '(ii) the ±m degeneracy law — every m ≠ 0 rung doubly degenerate (capacity 2 + 4m); the structural fact behind both the closed-shell census and the open-shell escape;',
      '(iii) the census verdicts — 6, 10, 14 electrons close shells (m = 1, 2, 3); 4, 8, 12 leave degenerate pairs half-filled; the 4n/4n+2 rule as a counting theorem;',
      '(iv) the gap-closure law — ΔE = (2m+1)ħ²/2mₑr², verified on the register: 2.7414/3.8369 = 0.714 against the law\u2019s own 0.714; redder with length, [14] at the visible edge.',
    ] },
    { kind: 'para', text: 'Now the edges, because a model\u2019s honesty is measured there. The free ring gives each electron a private circle: electron–electron repulsion is ignored outright, so the absolute gap is a model number (benzene\u2019s 212.5 nm drifting between the observed 203.5 and 254 nm bands is the honest signature of that omission). Bond-length alternation is ignored too — the uniform 1.40 Å segment is an assumption, and real annulenes alternate their bonds and pucker out of plane, which splits and shifts the rungs the census treats as clean. And the census stops short of *amounts*: it says closed or open, stable or driven to distort, but not how many kJ/mol the delocalization is worth — that pricing is chapter 6\u2019s Hückel machinery, which takes exactly this ladder as its starting skeleton. What survives every refinement is the counting logic; what the refinements add is the numbers\u2019 flesh.' },
    { kind: 'para', text: 'So the chapter\u2019s craft now has three model systems in its kit: the box for chains, the oscillator for bonds, and the ring for cycles — and the ring closes the set with the one feature the others lack, degeneracy, which turns out to be the key to the most chemically consequential rule in π-system theory. The exam-facing summary is short enough to carry cold: periodicity quantizes ($m \\in \\mathbb{Z}$); the ladder is $m^2 E_{ring}$ with capacity $2 + 4m$; benzene\u2019s six electrons close the shell at $m = 1$ (gap 5.8316 eV, 212.5 nm, between the observed bands); four electrons cannot close it (cyclobutadiene distorts); and the annulene census marches redward, 212.5 → 323.0 → 452.3 nm, as $r$ grows. Every one of those sentences is a pinned number with an engine behind it — and every one is a question an examiner has asked in some costume.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: how this lesson is asked', text: 'Four question shapes own this register. (1) The derivation: single-valuedness → integer m → E_m = m²ħ²/2I — the full-credit derivation, four lines. (2) The census fill: pour N electrons, name HOMO/LUMO, closed or open — benzene 6e and cyclobutadiene 4e are the canonical pair. (3) The annulene conversion: N → r = N×1.40/2π → E_ring → (2m+1)E_ring → λ, with [10] and [14] as the worked register. (4) The degeneracy question: why ±m share an energy, why m = 0 does not, why a half-filled pair destabilizes. The honest footnotes — 212.5 between 203.5/254, the model-number label on every λ, the distortion escape for 4n rings — are what separate full-mark scripts from formula-only ones.' },
    { kind: 'para', text: 'A last word on portability, because the register travels further than this chapter. The same census reads any conjugated cycle a paper can invent: a five-membered ring with six π electrons (the cyclopentadienyl anion\u2019s closed shell), a seven-membered ring with six (the tropylium cation\u2019s), the heteroaromatic rings that ride the same counting \u2014 all of them answer to capacity 2 + 4m and the 4n+2 closing rule, with the rung radii adjusted for their geometries. The free ring hands over the *counting discipline*; the chapters that follow hand over the numbers\u2019 flesh. Carry the census, and the whole aromatic family reads itself.' },
    /* ---------- closing: worked example, formula cards, terms, quiz ---------- */
    { kind: 'example', title: 'The [14]annulene conversion, end to end', steps: [
      'Take the geometry: r = N × 1.40/(2π) = 14 × 1.40/6.2832 = 3.119 Å (pinned register).',
      'Now, I = mₑr², so E_ring([14]) = ħ²/2I = 0.3916 eV — the ladder densified by the growth of r.',
      'Now, the census: 14 = 4×3 + 2, so filled m = (14 − 2)/4 = 3 — a closed shell with HOMO ±3 and LUMO ±4.',
      'Take the gap: dE = (4² − 3²)E_ring = 7E_ring = 2.7414 eV.',
      'Hence λ = 1239.842/2.7414 ≈ 452.3 nm — the visible edge; the carotenoid register reached by cyclicity.',
    ], answer: 'r = 3.119 Å; E_ring = 0.3916 eV; dE = 7E_ring = 2.7414 eV → λ ≈ 452.3 nm' },
    { kind: 'formula', name: 'The ring ladder', latex: 'E_m = \\dfrac{m^2 \\hbar^2}{2 I}, \\qquad I = m_e r^2', note: 'the particle-on-a-ring spectrum: rungs at m²E_ring, m = 0, ±1, ±2, …; L_z = mħ' },
    { kind: 'formula', name: 'Periodicity quantization', latex: '\\psi(\\theta + 2\\pi) = \\psi(\\theta) \\;\\Longrightarrow\\; e^{i 2\\pi m} = 1 \\;\\Longrightarrow\\; m \\in \\mathbb{Z}', note: 'no walls — the closed loop itself forces the integer quantum numbers' },
    { kind: 'formula', name: 'The capacity and census rules', latex: '\\text{capacity through } m: \\; 2 + 4m; \\qquad \\text{closed shell} \\iff N = 4n + 2, \\; m_{filled} = \\dfrac{N - 2}{4}', note: '6 → m = 1 (benzene), 10 → m = 2 ([10]), 14 → m = 3 ([14]); N = 4n leaves a half-filled degenerate pair' },
    { kind: 'formula', name: 'The benzene gap', latex: '\\Delta E = (2^2 - 1^2)\\,E_{ring} = 3\\,E_{ring} = 5.8316\\ \\text{eV}', note: 'E_ring = ħ²/2I = 1.9448 eV with I = 1.7854 × 10⁻⁵⁰ kg m² at r = 1.40 Å → λ ≈ 212.5 nm, between the observed 203.5 / 254 nm bands' },
    { kind: 'formula', name: 'The gap-closure law (annulenes)', latex: '\\Delta E = (2m + 1)\\,E_{ring}(N), \\qquad E_{ring} = \\dfrac{\\hbar^2}{2 m_e r^2}, \\quad r = \\dfrac{N \\times 1.40\\ \\text{Å}}{2\\pi}', note: 'ΔE ~ (2m+1)/r² with r ∝ N: [10] → 3.8369 eV → 323.0 nm; [14] → 2.7414 eV → 452.3 nm — redder with length' },
    { kind: 'terms', items: [
      { term: 'particle on a ring', def: 'the one-body model of a delocalized electron on a closed circle of radius r: free along the loop, quantized by its own periodicity, with ladder E_m = m²ħ²/2I' },
      { term: 'single-valuedness', def: 'the demand ψ(θ + 2π) = ψ(θ): the wave must agree with itself after one circuit — the ring\u2019s entire boundary condition, and the walls\u2019 replacement' },
      { term: 'ring quantum (E_ring)', def: 'the ladder\u2019s unit, ħ²/2I = ħ²/2mₑr²; falls as 1/r², so longer rings pack their rungs tighter — benzene\u2019s is pinned at 1.9448 eV' },
      { term: '±m degeneracy', def: 'the m² dependence makes +m (clockwise) and −m (counterclockwise) exactly degenerate; m = 0 alone is non-degenerate — capacity 2 + 4m' },
      { term: 'angular momentum quantization', def: 'L_z = mħ on the ring: the circulation quantum is ħ, the same operator the GATE syllabus flags under rotational motion' },
      { term: 'cyclic polyene', def: 'a monocyclic conjugated ring — benzene, cyclobutadiene, the annulenes — whose π electrons fill the ring ladder one rung at a time' },
      { term: 'closed shell', def: 'a census where every occupied rung is full: N = 4n + 2 electrons ending exactly at m = (N−2)/4 — the model\u2019s word for aromatic stability' },
      { term: 'open shell', def: 'a census where a degenerate pair is half-filled: N = 4n electrons leave two unpaired spins — cyclobutadiene\u2019s verdict, and the drive to distort' },
      { term: 'annulene [N]', def: 'a monocyclic polyene with N CH units; the census convention takes uniform 1.40 Å segments, r = N × 1.40/2π, filled m = (N−2)/4 for 4n+2 rings' },
      { term: 'HOMO / LUMO (ring census)', def: 'highest occupied / lowest unoccupied rungs: ±m and ±(m+1) for a closed-shell 4n+2 ring; the gap (2m+1)E_ring prices the first excitation' },
      { term: 'antiaromatic distortion', def: 'the escape open-shell rings take: break the symmetry that made the pair degenerate (square → rectangle), split the rungs, re-pair the electrons' },
      { term: 'delocalization', def: 'electron density owned by the whole loop rather than any one bond — |ψ|² uniform on the ring, the model\u2019s purest picture of conjugation' },
    ] },
    { kind: 'quiz', title: 'Checkpoint — the cyclic census', items: [
      {
        q: 'A quantum particle rides a perfect ring with no walls anywhere. What forces its energies into a discrete ladder?',
        options: [
          'an infinite potential barrier at the ring\u2019s edge, exactly as in the particle-in-a-box',
          'the electron\u2019s spin, which forbids half-integer circulation states',
          'single-valuedness: ψ(θ + 2π) = ψ(θ), so only integer-m waves close on themselves and survive',
          'the electrostatic pull of the carbon nuclei sitting at the ring\u2019s vertices',
          'the uncertainty principle, which makes exact energy eigenstates impossible on a loop',
        ],
        answer: 2,
        explain: 'The ring\u2019s only boundary condition is self-agreement after one circuit: exp(i2πm) = 1 forces m = 0, ±1, ±2, …. No wall exists; the topology does the quantizing. The box-wall story, spin, nuclei, and uncertainty are all stories borrowed from models this ladder never needed.',
      },
      {
        q: 'The m = +1 and m = −1 ring states share exactly the same energy because',
        options: [
          'they are the same state counted twice — a bookkeeping duplicate, not two states',
          'the ring\u2019s radius is the same at every angle, so no state can be preferred',
          'one is the other shifted by half a wavelength, which any Hamiltonian integrates away',
          'the energy is m²ħ²/2I, and (−1)² = (+1)²: the two circulation senses cost the same',
          'spin–orbit coupling locks clockwise and counterclockwise circulation together',
        ],
        answer: 3,
        explain: 'E_m = m²ħ²/2I depends only on m², so +m and −m — distinct waves, circulating in opposite senses — are exactly degenerate; a perfect ring has no preferred direction. They are two different states (hence two orbitals, four electrons), not one counted twice, and no spin effect is needed.',
      },
      {
        q: 'Benzene\u2019s six π electrons fill the free-ring ladder so that',
        options: [
          'm = 0 holds 2 e⁻ and the ±1 pair holds 4 e⁻ — a closed shell with HOMO ±1 and LUMO ±2',
          'all six electrons crowd into m = 0, spin-paired three ways',
          'the ±1 pair is left half-filled, carrying two unpaired electrons',
          'the six electrons fill m = 0, ±1 and ±2 completely, closing at m = 2',
          'the HOMO is m = 0 and the LUMO is the ±1 pair',
        ],
        answer: 0,
        explain: 'Capacity 2 + 4m: six electrons fill m = 0 (2 e⁻) and the ±1 pair (4 e⁻) exactly — every occupied rung complete, HOMO ±1, LUMO ±2, gap 3E_ring = 5.8316 eV. Half-filling is the 4n verdict (cyclobutadiene\u2019s), and closing at m = 2 would need ten electrons.',
      },
      {
        q: 'The free-ring census brands cyclobutadiene an open shell because',
        options: [
          'its four electrons all fit into m = 0, violating the Pauli principle',
          'the ring is too small to support any quantized state at all',
          'm = 0 fills with 2 e⁻ and the degenerate ±1 pair takes only 2 — one electron per orbital, two unpaired',
          'the four electrons pair into two localized double bonds and abandon the ring ladder',
          'the LUMO drops below the HOMO and the census inverts',
        ],
        answer: 2,
        explain: 'Four = 2 (m = 0 full) + 2 (half of the 4-electron ±1 rung): Hund fills the degenerate pair singly, two unpaired spins — the 4n open-shell signature. The model\u2019s next honest sentence is the distortion: the square becomes a rectangle, splitting ±1, re-pairing the electrons.',
      },
      {
        q: 'Across the closed-shell annulene census [6] → [10] → [14], the free ring says',
        options: [
          'the gap widens with length, so the absorption shifts blueward',
          'the census stays at m = 1 no matter how long the ring grows',
          'the gap is independent of N because 1/r² cancels the level-count growth exactly',
          'the model refuses rings beyond benzene — only [6] is a legal census',
          'filled m = (N−2)/4 and dE = (2m+1)E_ring, so the gap shrinks: 212.5 → 323.0 → 452.3 nm',
        ],
        answer: 4,
        explain: 'Filled m = (N−2)/4 = 1, 2, 3; the gap is (2m+1)E_ring with E_ring ∝ 1/r², r ∝ N — the densification wins and λ marches redward through the pinned 212.5, 323.0 and 452.3 nm. [14] lands at the visible edge; the blueshift, m = 1 forever, and cancellation claims all misread the scaling.',
      },
    ] },
    /* ---------- exercises: 15 questions, census 2/3/3/3/2/2 ---------- */
    { kind: 'exercises', title: 'Exercises — the cyclic census, drilled', sets: [
      { level: 'L1', questions: [
        {
          q: 'The ring has no walls. In two lines: what quantizes the particle on a ring, and what is the resulting ladder?',
          solution: [
            'Sol. The ring\u2019s only law is single-valuedness: ψ(θ + 2π) = ψ(θ).',
            'Now, for ψ = exp(imθ) the shift multiplies the wave by exp(i2πm), which equals 1 only when m is an integer.',
            'Hence m = 0, ±1, ±2, … and the ladder reads E_m = m²ħ²/2I — periodicity did what walls do.',
          ],
          answer: 'Periodicity (single-valuedness under θ → θ + 2π) quantizes the ring; E_m = m²ħ²/2I with m ∈ ℤ.',
        },
        {
          q: 'State the capacity of each rung of the ring ladder and the degeneracy of m = 0 versus every other rung.',
          solution: [
            'Sol. Every m ≠ 0 level is doubly degenerate: +m and −m circulate in opposite senses but share E = m²ħ²/2I.',
            'Now, two degenerate orbitals × two spins = 4 electrons on each ±m rung; m = 0 has one orbital and no circulation.',
            'Hence m = 0 holds 2 e⁻ (non-degenerate) and every ±m pair holds 4 e⁻ — capacity 2 + 4m through rung m.',
          ],
          answer: 'm = 0: 2 e⁻, non-degenerate; each ±m pair: 4 e⁻, doubly degenerate; capacity through m is 2 + 4m.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the moment of inertia of the benzene π ring: one electron of mass mₑ on a circle of radius 1.40 Å.',
          solution: [
            'Sol. The ring model places the electron\u2019s mass at radius r: I = mₑr².',
            'Now, insert the pinned geometry: I = 9.1093837015 × 10⁻³¹ kg × (1.40 × 10⁻¹⁰ m)² = 9.1093837015 × 10⁻³¹ × 1.96 × 10⁻²⁰.',
            'Hence I = 1.7854 × 10⁻⁵⁰ kg m² (pinned register) — the benzene ladder\u2019s scale-setting number.',
          ],
          answer: 'I = mₑr² = 1.7854 × 10⁻⁵⁰ kg m².',
        },
        {
          q: 'Pour benzene\u2019s six π electrons onto the ring ladder and name the HOMO and the LUMO.',
          solution: [
            'Sol. Capacity: m = 0 holds 2 e⁻; the doubly degenerate ±1 pair holds 4 e⁻.',
            'Now, six electrons: 2 fill m = 0, the next 4 fill ±1 — every occupied rung is complete.',
            'Hence the census is a closed shell: HOMO = ±1, LUMO = ±2, with nothing half-filled anywhere.',
          ],
          answer: 'Closed shell: m = 0 (2 e⁻) + ±1 (4 e⁻); HOMO ±1, LUMO ±2.',
        },
        {
          q: 'Why is the m = 0 ring state non-degenerate while every ±m pair is doubly degenerate?',
          solution: [
            'Sol. The energy reads E_m = m²ħ²/2I: it depends on m², so the states +m and −m always coincide.',
            'Now, for m = 0 there is only one state — no circulation, no second sense to flip.',
            'Hence m = 0 is non-degenerate (one orbital, 2 e⁻ by spin) and each ±m pair is doubly degenerate (two orbitals, 4 e⁻).',
          ],
          answer: 'E ∝ m² makes +m and −m degenerate; m = 0 has no ± partner, so it stands alone.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'With I = 1.7854 × 10⁻⁵⁰ kg m², evaluate benzene\u2019s ring quantum E_ring = ħ²/2I in joules and in eV.',
          solution: [
            'Sol. Take ħ = 1.054571817 × 10⁻³⁴ J s, so ħ² = 1.1121 × 10⁻⁶⁸ J² s².',
            'Now, 2I = 3.5709 × 10⁻⁵⁰ kg m², and E_ring = ħ²/2I = 3.1144 × 10⁻¹⁹ J.',
            'Now, convert: 3.1144 × 10⁻¹⁹ / 1.602176634 × 10⁻¹⁹ ≈ 1.944 eV.',
            'Hence the register pins E_ring = 1.9448 eV — the ladder\u2019s unit for every benzene question.',
          ],
          answer: 'E_ring = ħ²/2I = 3.1144 × 10⁻¹⁹ J ≈ 1.9448 eV (pinned register).',
        },
        {
          q: 'From the pinned register, price benzene\u2019s HOMO–LUMO gap in eV and in wavelength, and place it against the observed bands.',
          solution: [
            'Sol. The census gives HOMO = ±1 and LUMO = ±2, so dE = (2² − 1²)E_ring = 3E_ring.',
            'Now, with E_ring = 1.9448 eV the pinned gap reads dE = 5.8316 eV.',
            'Now, convert to light: λ = 1239.842/5.8316 ≈ 212.5 nm.',
            'Hence the free ring lands between the observed strong band (203.5 nm) and the weak vibronic band (254 nm) — a model number, honestly labeled.',
          ],
          answer: 'dE = 3E_ring = 5.8316 eV → λ ≈ 212.5 nm, between the observed 203.5 / 254 nm bands.',
          figures: [{ caption: 'The benzene HOMO–LUMO arrow strip: ±1 full (4 e⁻) below, ±2 empty above, the 5.8316 eV gap arrow between, λ ≈ 212.5 nm.', svg: qchemNSolA() }],
        },
        {
          q: 'Build cyclobutadiene\u2019s census (4 π electrons) and state what the free ring predicts for the real molecule.',
          solution: [
            'Sol. Fill: m = 0 takes 2 e⁻; the doubly degenerate ±1 pair takes the remaining 2.',
            'Now, two electrons in two degenerate orbitals: Hund fills one per orbital — two unpaired spins.',
            'Hence the census is an open shell: the 4n signature, no closed-shell stability.',
            'So the model predicts instability, and the molecule\u2019s answer is distortion: square → rectangle, splitting ±1 and re-pairing the electrons.',
          ],
          answer: 'Open shell — m = 0 full, ±1 half-filled, 2 unpaired electrons; the square distorts to a rectangle.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: '[10]Annulene: ten CH segments of 1.40 Å each. Find r, E_ring and the HOMO–LUMO λ the free ring predicts.',
          solution: [
            'Sol. Unwind the perimeter: r = N × 1.40/(2π) = 14.0/6.2832 = 2.228 Å (pinned register).',
            'Now, I = mₑr², so E_ring([10]) = ħ²/2I = 0.7674 eV — the ladder densified as 1/r².',
            'Now, the census fills m = (10 − 2)/4 = 2, so dE = (2×2 + 1)E_ring = 5E_ring = 3.8369 eV.',
            'Hence λ = 1239.842/3.8369 ≈ 323.0 nm — a model prediction, honestly labeled (real [10] bond-alternates).',
          ],
          answer: 'r = 2.228 Å; E_ring = 0.7674 eV; dE = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm.',
          figures: [{ caption: 'The r ∝ N geometry: ten and fourteen 1.40 Å segments unwound onto circles of radius 2.228 Å and 3.119 Å — the bigger ring, the denser ladder.', svg: qchemNSolB() }],
        },
        {
          q: '[14]Annulene: repeat the census with N = 14 and quote the pinned gap and wavelength.',
          solution: [
            'Sol. r = 14 × 1.40/(2π) = 19.6/6.2832 = 3.119 Å — a bigger circle, a tighter ladder.',
            'Now, E_ring([14]) = ħ²/(2mₑr²) = 0.3916 eV (pinned register).',
            'Now, filled m = (14 − 2)/4 = 3, so dE = (2×3 + 1)E_ring = 7E_ring = 2.7414 eV.',
            'Hence λ = 1239.842/2.7414 ≈ 452.3 nm — the visible edge, the carotenoid register.',
          ],
          answer: 'r = 3.119 Å; E_ring = 0.3916 eV; dE = 7E_ring = 2.7414 eV → λ ≈ 452.3 nm.',
        },
        {
          q: 'State the redder-with-length law for rings, and quote the three pinned wavelengths as its evidence.',
          solution: [
            'Sol. The gap reads dE = (2m+1)E_ring with E_ring = ħ²/2mₑr²: the gap falls as (2m+1)/r².',
            'Now, r grows with N (r = N × 1.40/2π) and m grows as (N−2)/4, but the 1/r² densification wins.',
            'Hence longer rings absorb redder: benzene 212.5 nm → [10] 323.0 nm → [14] 452.3 nm, the pinned ladder.',
          ],
          answer: 'dE ∝ (2m+1)/r² with r ∝ N: longer ring → smaller gap → redder λ (212.5 → 323.0 → 452.3 nm).',
          figures: [{ caption: 'The pinned λ ladder as chips: 212.5 → 323.0 → 452.3 nm, each step a smaller gap on a bigger ring.', svg: qchemNSolD() }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Prove that a cyclic π ring with N = 4n + 2 electrons closes its shell, and quote the filled m for N = 6, 10, 14.',
          solution: [
            'Sol. The capacity through rung m is C(m) = 2 + 4m: the non-degenerate 0 plus m doubly-degenerate pairs.',
            'Now, set C(m) = N = 4n + 2: it solves exactly at m = (N − 2)/4 = n, an integer — the top filled rung is complete.',
            'Hence N = 6 → m = 1, N = 10 → m = 2, N = 14 → m = 3: closed shells all, the 4n+2 census.',
          ],
          answer: 'N = 4n+2 closes the shell at filled m = (N−2)/4 = n: 1, 2, 3 for benzene, [10], [14].',
        },
        {
          q: 'Count the orbitals that hold [10]annulene\u2019s ten π electrons, and write its census line with gap and wavelength.',
          solution: [
            'Sol. States: m = 0 (one orbital) + ±1 (two) + ±2 (two) = five orbitals.',
            'Now, five orbitals × two spins = 10 electrons exactly: [10] is a closed shell, HOMO ±2, LUMO ±3.',
            'Hence dE = (3² − 2²)E_ring = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm (pinned register).',
          ],
          answer: '10 e⁻ = 2 + 4 + 4 across five orbitals: closed shell, HOMO ±2, LUMO ±3; dE = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm.',
          figures: [{ caption: 'The [10] census strip: m = 0 (2e⁻), ±1 (4e⁻), ±2 (4e⁻) all full — ten electrons in five orbitals, LUMO ±3 empty.', svg: qchemNSolC() }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Prove the 4n open-shell theorem: any cyclic π census with N = 4n electrons half-fills its top rung. Then read cyclobutadiene as the n = 1 case.',
          solution: [
            'Sol. For N = 4n, the fully filled rungs through m = n − 1 hold C(n−1) = 2 + 4(n−1) = 4n − 2 electrons.',
            'Now, two electrons remain for the doubly degenerate ±n pair — one per orbital, two unpaired spins: an open shell, always.',
            'Hence the census splits the series: N = 4n + 2 closes (aromatic register), N = 4n cannot (antiaromatic register).',
            'Now, cyclobutadiene is n = 1: m = 0 full, ±1 half-filled — and the molecule escapes by distorting square → rectangle, splitting the pair.',
          ],
          answer: 'N = 4n always leaves 2 electrons for a degenerate ±n pair → open shell; cyclobutadiene is the n = 1 case, resolved by distortion.',
        },
        {
          q: 'Verify the gap-closure law numerically on the pinned register: check dE([14])/dE([10]) against the law\u2019s own (2m+1)/r² prediction.',
          solution: [
            'Sol. Left side, from the register: dE14/dE10 = 2.7414/3.8369 = 0.7145.',
            'Now, the law predicts (2×3+1)/(2×2+1) × (r10/r14)² = (7/5) × (2.228/3.119)².',
            'Now, (2.228/3.119)² = 0.5103, and 1.4 × 0.5103 = 0.7144.',
            'Hence 0.7145 against 0.7144 — agreement to 0.02 percent: dE = (2m+1)ħ²/2mₑr² is the whole law, verified on the engine\u2019s own numbers.',
          ],
          answer: '0.7145 vs 0.7144 — the (2m+1)/r² gap-closure law verified to 0.02% on the pinned register.',
        },
      ] },
    ] },
  ],
}

/* part-qchem306 — seat O, EXAM-GAP LANE RUN 40 (rotation slot 10).
 * Lesson 3.6 'A guided tour of the 13C NMR spectra of some hydrate
 * formation' — the chapter's closing tour: the model systems of 3.1–3.5
 * meet a real measurement register — methane clathrate (structure I)
 * hydrates, read by 13C MAS NMR. Staged saves; every number pinned by
 * v-qchem306.ts (ENGINE WINS OVER PROSE). */

const qchemOTxt = (x: number, y: number, s: string, size = 11, fill = '#166534', anchor = 'middle', weight = 600) =>
  `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

export const lessonQchemO: Lesson = {
  id: 'qchem-hydrate-nmr-tour',
  number: '3.6',
  title: 'A guided tour of the 13C NMR spectra of some hydrate formation',
  prerequisites: ['qchem-tunnelling-craft', 'qchem-the-box-solved'],
  concepts: [
    'clathrate hydrate',
    'structure I',
    'cage occupancy',
    'spherical box',
    'quasiclassical register',
    '13C MAS NMR',
    'chemical-shift census',
    'hydration number',
  ],
  objectives: [
    'Draw the structure I unit cell and count its 46 water molecules, 2 small cages and 6 large cages.',
    'Price a methane guest in either cage with the spherical-box formula E = h²/8mR² and place the level against kT.',
    'State the quasiclassical honesty: a 16 u guest rattles at 0.0035 kT and is locked by classical van der Waals contact, not quantum confinement.',
    'Read a 13C MAS NMR spectrum of sI methane hydrate as a cage census — two lines (−4.3, −6.7 ppm), split 2.4 ppm, intensity 1:3 — and convert occupancies into a hydration number.',
    'Convert the register into yield and energy: 170 v/v, 121.7 kg CH4 per m³ hydrate, 6.08 GJ/m³ (LHV), ~2.6 MPa equilibrium at 273.15 K.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'seo2003-hydrate-nmr', 'usgs-kvenvolden-1980', 'mh21-hydrate-equilibrium'],
  blocks: [
    /* ---------------- 1 · The Chapter's Closing Tour ---------------- */
    { kind: 'heading', text: 'The Chapter’s Closing Tour' },
    {
      kind: 'para',
      text: 'Every system this chapter has priced — the particle in the one-dimensional box, the barrier that leaks, the oscillator and the rotor, the ring of delocalised electrons — earned its keep by being exactly soluble. Each one reduced nature to a potential so clean that the Schrödinger equation could be closed by hand, and each one left behind a formula you can carry: $E = h^2/8mL^2$ for the box, $E = h^2/8mR^2$ coming one radius deep for the sphere. The chapter now closes with a tour that runs the ladder in reverse. Instead of starting from an ideal potential, we start from a real measurement — a $^{13}$C NMR spectrum of a solid you can hold in a dewar — and ask which of the chapter’s model systems is hiding inside it.',
    },
    {
      kind: 'para',
      text: 'The solid is methane clathrate hydrate: a lattice of hydrogen-bonded water molecules that has folded itself into small cages, with a methane guest sitting inside each one. The guest-in-cage is, almost literally, the particle-in-a-box — a 16 u molecule confined by a wall of water — so everything the chapter built applies to it. But the cage is not infinitely hard, the guest is not an electron, and the measurement is not a simulation. That collision between the clean model and the measured register is exactly the honesty this closing tour is for.',
    },
    {
      kind: 'para',
      text: 'The planned lesson name is kept verbatim: a guided tour of the $^{13}$C NMR spectra of some hydrate formation. A tour, because the spectra themselves are short — structure I methane hydrate shows just two carbon resonances — and every feature of those two lines is a census: of cages, of occupancy, of how much gas one cubic metre of solid holds. We will read the architecture, price the guest with the spherical box, hear the quasiclassical honesty that the model whispers, and then cash the whole register out in energy.',
    },
    {
      kind: 'para',
      text: 'Three empirical registers anchor the tour, and each is labelled wherever it is used. The spectroscopic register is the $^{13}$C magic-angle-spinning NMR study of sI methane hydrate at 243 K (Seo 2003): two lines at −4.3 and −6.7 ppm. The yield register is the USGS figure of 170 v/v, stated verbatim by Kvenvolden in 1980: one cubic metre of hydrate releases about 170 cubic metres of methane gas at STP. The stability register is the MH21 equilibrium pressure of Japan’s national hydrate programme: about 2.6 MPa at 273.15 K. The constants come from the NIST/CODATA exact-SI set. Nothing else in this lesson is a quotation; the connecting argument is ours.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a hydrate closes a model-systems chapter',
      text: 'Because the guest in its cage is the chapter’s toy brought to life: a particle in a spherical box whose wall is made of real hydrogen bonds. The model gives the energy floor; the spectrometer reads the occupancy; the yield register prices the warehouse. One measurement threads every idea the chapter has built, and it ends in an energy number a planner can use.',
    },

    /* ---------------- 2 · The Cage Architecture ---------------- */
    { kind: 'heading', text: 'The Cage Architecture' },
    {
      kind: 'para',
      text: 'A clathrate hydrate is a two-component crystal with a strict division of labour. The host is water: each molecule donates and accepts hydrogen bonds, and in structure I (sI) the network closes into polyhedral cages instead of into ordinary ice planes. The guest — here methane — sits inside a cage and interacts with the host only through van der Waals contact; no chemical bond forms between guest and lattice. That is the defining mark of a clathrate: the guest is imprisoned by geometry, not by chemistry. The sI unit cell is cubic with edge $a = 12.03$ Å and contains 46 water molecules, which weld together 8 cages of two sizes.',
    },
    {
      kind: 'para',
      text: 'The two cage sizes run the whole lesson. There are 2 small cages per cell, each a pentagonal dodecahedron built from 12 five-membered water rings — the $5^{12}$ cage — with a free radius of 3.95 Å. And there are 6 large cages per cell, each adding two six-membered rings to the twelve — the $5^{12}6^2$ cage — with a free radius of 4.33 Å. The free radius is the radius of the largest sphere that fits inside the cage wall: it is the $R$ that will enter the spherical-box formula, and it is the quantity the two cages differ by. Note the count: 2 small and 6 large — the large cages outnumber the small ones three to one, and that 2:6 ratio will return as an intensity ratio in the NMR spectrum.',
    },
    {
      kind: 'para',
      text: 'With every cage filled the cell carries 46 H₂O + 8 CH₄ molecules, and the arithmetic of the warehouse begins. The cell mass is 1.5888 × 10⁻²¹ g, and dividing by the cubic cell volume gives a density of 0.9124 g/cm³ — slightly less dense than liquid water, which is why a piece of hydrate recovered from a sediment core can bob to the surface. One cubic metre of this solid therefore holds a large, countable number of guests; the rest of the lesson is the counting.',
    },
    {
      kind: 'figure',
      caption: 'The structure I unit cell, drawn schematically: a cubic cell of edge 12.03 Å holding 46 water molecules (host lattice, green frame) that enclose 2 small 5¹² cages (teal, free radius 3.95 Å) and 6 large 5¹²6² cages (amber, free radius 4.33 Å). At full occupancy each cage holds one CH₄ guest — 8 guests per cell.',
      svg: `<svg viewBox="0 0 580 430" role="img" aria-label="Structure I unit cell schematic: cubic cell edge 12.03 angstrom, 46 water molecules, two small 5-12 cages of free radius 3.95 angstrom and six large 5-12 6-2 cages of free radius 4.33 angstrom">
  <rect x="0" y="0" width="580" height="430" fill="#ffffff"/>
  <polygon points="90,110 400,110 500,190 500,370 190,370 90,290" fill="#fef3c7" fill-opacity="0.5" stroke="#166534" stroke-width="2.5"/>
  <line x1="400" y1="110" x2="500" y2="190" stroke="#166534" stroke-width="2.5"/>
  <line x1="190" y1="290" x2="190" y2="370" stroke="#166534" stroke-width="2.5"/>
  <circle cx="170" cy="180" r="26" fill="#5eead4" fill-opacity="0.55" stroke="#0d9488" stroke-width="2"/>
  <circle cx="170" cy="180" r="7" fill="#dc2626"/>
  <circle cx="330" cy="255" r="26" fill="#5eead4" fill-opacity="0.55" stroke="#0d9488" stroke-width="2"/>
  <circle cx="330" cy="255" r="7" fill="#dc2626"/>
  <circle cx="235" cy="205" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="235" cy="205" r="7" fill="#dc2626"/>
  <circle cx="300" cy="160" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="300" cy="160" r="7" fill="#dc2626"/>
  <circle cx="205" cy="300" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="205" cy="300" r="7" fill="#dc2626"/>
  <circle cx="290" cy="320" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="290" cy="320" r="7" fill="#dc2626"/>
  <circle cx="365" cy="300" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="365" cy="300" r="7" fill="#dc2626"/>
  <circle cx="415" cy="215" r="34" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
  <circle cx="415" cy="215" r="7" fill="#dc2626"/>
  ${qchemOTxt(170, 148, 'small × 2', 12, '#0f766e')}
  ${qchemOTxt(235, 258, 'large × 6', 12, '#d97706')}
  ${qchemOTxt(295, 95, 'structure I cell · a = 12.03 Å', 14, '#166534')}
  ${qchemOTxt(295, 402, '46 H₂O per cell · red = CH₄ guest · 8 guests at full occupancy', 12.5, '#166534')}
  ${qchemOTxt(552, 130, 'R = 3.95 Å', 11, '#0d9488', 'end')}
  ${qchemOTxt(552, 152, 'R = 4.33 Å', 11, '#d97706', 'end')}
</svg>`,
    },
    {
      kind: 'table',
      caption: 'The sI methane-hydrate register at a glance. Every value below is recomputed by the lesson engine; the register column names the empirical source where one exists.',
      head: ['Quantity', 'Value', 'Register'],
      rows: [
        ['Unit-cell edge a', '12.03 Å (cubic)', 'sI crystallography'],
        ['Water molecules per cell', '46', 'sI crystallography'],
        ['Small cages per cell', '2 × 5¹², free radius 3.95 Å', 'Sloan cage register'],
        ['Large cages per cell', '6 × 5¹²6², free radius 4.33 Å', 'Sloan cage register'],
        ['Cell mass at full occupancy', '46 H₂O + 8 CH₄ = 1.5888 × 10⁻²¹ g', 'computed'],
        ['Density', '0.9124 g/cm³', 'computed from the cell'],
        ['¹³C shifts (small / large)', '−4.3 ppm / −6.7 ppm at 243 K', 'Seo 2003 (MAS NMR)'],
        ['Yield', '170 v/v (164–180 published)', 'USGS, Kvenvolden 1980'],
        ['Equilibrium pressure at 273.15 K', '≈ 2.6 MPa', 'MH21 (Japan)'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'clathrate hydrate', def: 'A host lattice of hydrogen-bonded water molecules enclosing guest molecules in discrete cages; guest and host bind only through van der Waals contact, never through chemical bonds.' },
        { term: 'structure I (sI)', def: 'The cubic hydrate structure with a 12.03 Å cell, 46 water molecules, 2 small cages and 6 large cages per unit cell — the structure methane forms on its own.' },
        { term: '5¹² cage', def: 'The small cage of sI: twelve five-membered water rings closed into a pentagonal dodecahedron, free radius 3.95 Å.' },
        { term: '5¹²6² cage', def: 'The large cage of sI: the same twelve five-membered rings plus two six-membered rings, free radius 4.33 Å.' },
        { term: 'free radius', def: 'The radius of the largest sphere that fits inside a cage wall — the R that enters the spherical-box energy and differs between the two cages.' },
        { term: 'cage occupancy θ', def: 'The fraction of cages of a given size that actually hold a guest; θ = 1 is the ideal full cell, real samples sit just below it.' },
        { term: 'hydration number', def: 'Water molecules per guest in the bulk crystal, n = 46/(2θ_s + 6θ_l) for sI; 5.75 is the all-full ideal, measured values cluster near 5.9.' },
        { term: '¹³C MAS NMR', def: 'Carbon-13 nuclear magnetic resonance with magic-angle spinning; for sI methane hydrate it resolves one resonance per cage type, so the spectrum is a cage census.' },
      ],
    },
    /* ---------------- 3 · The Guest as a Model System ---------------- */
    { kind: 'heading', text: 'The Guest as a Model System' },
    {
      kind: 'para',
      text: 'Now put the chapter’s machinery to work on the guest. Methane has a mass of 16.031300 u — about 2.662 × 10⁻²⁶ kg — and in the idealised register we treat it as a point particle moving inside a spherical cavity whose wall is impenetrable: the potential is zero for r < R and rises without bound at the cage wall. The free radius R is the register’s 3.95 Å for the small cage and 4.33 Å for the large one. This is exactly the kind of system the chapter has priced all along — the only new feature is that the box is spherical, and the spherical box turns out to be an old friend in disguise.',
    },
    {
      kind: 'derivation',
      title: 'The spherical box: from water wall to one-radius-deep well',
      statement: 'A guest of mass m confined to a sphere of free radius R by an impervious cage wall — the crudest model of the clathrate cage, and the only one this chapter needs.',
      steps: [
        {
          label: 'Separate in spherical coordinates',
          formula: '\\psi(r,\\theta,\\phi) = R_{nl}(r)\\,Y_{lm}(\\theta,\\phi)',
          explanation: 'A central potential — the wall depends only on r — always separates, and the angular part is carried by the familiar spherical harmonics.',
        },
        {
          label: 'Radial equation',
          formula: 'R_{nl}(r) \\propto j_l(kr), \\qquad k^2 = \\frac{2mE}{\\hbar^2}',
          explanation: 'Finiteness at the origin forces the radial wavefunction to be a spherical Bessel function j_l, with the energy hiding inside the wave number k.',
        },
        {
          label: 'The hard wall quantises k',
          formula: 'j_l(kR) = 0',
          explanation: 'Outside the sphere the potential is infinite, so the wavefunction must vanish at r = R: each allowed k is a zero of j_l standing at the wall.',
        },
        {
          label: 'Ground state: the j₀ zeros',
          formula: 'j_0(x) = \\frac{\\sin x}{x}, \\qquad j_0(n\\pi) = 0',
          explanation: 'The floor of the ladder has l = 0, and the zeros of sin x/x sit at x = nπ — the very same nπ that quantised the one-dimensional box.',
        },
        {
          label: 'Assemble the floor',
          formula: 'E_1 = \\frac{\\hbar^2 \\pi^2}{2 m R^2} = \\frac{h^2}{8 m R^2}',
          explanation: 'With k = π/R and n = 1, the ħ²π²/2m form and the h²/8m form say the same thing in two clothes.',
        },
      ],
      result: 'Eₙ = h²n²/(8mR²) — the one-dimensional box formula with L = R. One radius deep: a spherical cage prices its guest exactly as a box whose width is the cage radius.',
    },
    {
      kind: 'para',
      text: 'So the same formula that opened the chapter closes it, one radius deep. Feed in the register. For CH₄ in the small cage (R = 3.95 Å) the floor is E₁ = 8.2471 × 10⁻⁵ eV, which converts to 0.6650 cm⁻¹ on the pin register — a spectroscopist would call this a far-infrared rattling mode. For the large cage (R = 4.33 Å) the floor drops to 6.8631 × 10⁻⁵ eV, and the ratio of the two floors depends only on the radii: (3.95/4.33)² = 0.8322. Bigger cage, softer spring — inversely as the radius squared, exactly as the box law demands.',
    },
    {
      kind: 'example',
      title: 'Pricing the guest: CH₄ in the small cage',
      steps: [
        'Sol. Take the register: m = 16.031300 u = 2.662 × 10⁻²⁶ kg for methane, and the small-cage free radius R = 3.95 Å = 3.95 × 10⁻¹⁰ m.',
        'Split the floor formula: E₁ = h²/(8mR²), with h = 6.62607015 × 10⁻³⁴ J s, so h² = 4.39048 × 10⁻¶⁷ J² s².',
        'Take the denominator: 8mR² = 8 × 2.662 × 10⁻²⁶ × (3.95 × 10⁻¹⁰)² = 3.3228 × 10⁻⁴⁴ kg m².',
        'So E₁ = 4.39048 × 10⁻¶⁷ / 3.3228 × 10⁻⁴⁴ = 1.32140 × 10⁻²³ J, and dividing by 1.602176634 × 10⁻¹¹ J/eV gives 8.2471 × 10⁻⁵ eV — the pinned register value.',
        'Now, convert as the spectroscopists do: × 8065.544 cm⁻¹ per eV gives 0.6652 cm⁻¹; and compare with kT at 273.15 K, which is 0.023538 eV, so E₁/kT = 0.00350.',
        'Check the honesty: a level sitting three and a half thousandths of kT deep is not a quantum ladder any thermal gas can feel — the floor is quasiclassical.',
      ],
      answer: 'E₁ = 8.2471 × 10⁻⁵ eV = 0.6652 cm⁻¹ = 0.00350 kT at 273.15 K — the quasiclassical floor of the small cage.',
      figures: [
        {
          caption: 'One radius deep: the 1D box of width L and the spherical cage of radius R price their occupant with the same formula, E = h²/8mL² = h²/8mR², because the j₀ zeros are the same nπ.',
          svg: `<svg viewBox="0 0 560 250" role="img" aria-label="Side by side: one dimensional box of width L and spherical cage of radius R, both priced by E equals h squared over 8 m times length squared, with L replaced by the cage radius R">
  <rect x="0" y="0" width="560" height="250" fill="#ffffff"/>
  <line x1="50" y1="60" x2="50" y2="170" stroke="#166534" stroke-width="3"/>
  <line x1="230" y1="60" x2="230" y2="170" stroke="#166534" stroke-width="3"/>
  <path d="M 50 170 Q 90 10 140 170 Q 190 10 230 170" fill="none" stroke="#0d9488" stroke-width="2.5"/>
  <line x1="50" y1="170" x2="230" y2="170" stroke="#65a30d" stroke-width="2"/>
  ${qchemOTxt(140, 200, '1D box, width L', 13, '#166534')}
  ${qchemOTxt(140, 220, 'E = h²/8mL²', 13, '#0d9488')}
  <circle cx="400" cy="115" r="55" fill="#ffedd5" stroke="#d97706" stroke-width="3"/>
  <circle cx="400" cy="115" r="14" fill="#dc2626"/>
  <line x1="400" y1="115" x2="455" y2="115" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3"/>
  ${qchemOTxt(400, 200, 'sphere, radius R', 13, '#166534')}
  ${qchemOTxt(400, 220, 'E = h²/8mR²', 13, '#ea580c')}
  ${qchemOTxt(285, 30, 'same zeros (nπ), same formula — L = R', 13, '#166534')}
  ${qchemOTxt(553, 118, 'R', 13, '#ea580c', 'end')}
  ${qchemOTxt(240, 118, 'L', 13, '#0d9488', 'end')}
</svg>`,
        },
      ],
    },
    {
      kind: 'para',
      text: 'Set the floor against the thermal scale and the lesson’s central honesty appears. At 273.15 K the thermal energy is kT = 0.023538 eV, so the small-cage floor is E₁/kT = 0.00350 and the large-cage floor is 0.0029 kT. Contrast what the chapter priced in its opening pages: an electron in an angstrom-scale box lands hundreds of kT deep, with rungs the gas can actually resolve. A 16 u methane molecule in a 4 Å cage lands three and a half thousandths of kT deep, with the whole ladder compressed into a band thermal motion erases. The register for this is quasiclassical: the quantum formula computes the floor honestly, but the dynamics that feel it are classical.',
    },
    {
      kind: 'figure',
      caption: 'The quasiclassical floor, honestly scaled. Main panel: the kT marker at 273.15 K (kT = 0.023538 eV); the CH₄ floors — small cage 0.00350 kT (teal), large cage 0.0029 kT (amber), five-ring aperture 0.0095 kT (orange) — are slivers at the origin. Inset: the first hundredth of kT, magnified; even the aperture level is barely a tenth of kT.',
      svg: `<svg viewBox="0 0 580 384" role="img" aria-label="Energy axis in units of kT: three guest levels at 0.00350, 0.0029 and 0.0095 kT are slivers near the origin compared with kT; an inset magnifies the first hundredth of kT">
  <rect x="0" y="0" width="580" height="350" fill="#ffffff"/>
  <line x1="60" y1="130" x2="540" y2="130" stroke="#166534" stroke-width="2.5"/>
  ${qchemOTxt(540, 118, 'kT = 0.023538 eV', 12.5, '#166534', 'end')}
  <line x1="540" y1="122" x2="540" y2="138" stroke="#166534" stroke-width="2.5"/>
  <line x1="300" y1="124" x2="300" y2="136" stroke="#166534" stroke-width="1.5"/>
  ${qchemOTxt(300, 150, '0.5 kT', 11, '#166534')}
  <rect x="61" y="122" width="3" height="8" fill="#0d9488"/>
  <rect x="60" y="124" width="3" height="6" fill="#d97706"/>
  <rect x="64" y="114" width="3" height="16" fill="#ea580c"/>
  <line x1="64" y1="114" x2="133" y2="80" stroke="#ea580c" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="62" y1="122" x2="106" y2="72" stroke="#0d9488" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="61" y1="124" x2="84" y2="58" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3"/>
  ${qchemOTxt(90, 44, 'large cage · 0.0029 kT', 12, '#d97706', 'start')}
  ${qchemOTxt(120, 60, 'small cage · 0.00350 kT', 12, '#0d9488', 'start')}
  ${qchemOTxt(150, 76, 'aperture · 0.0095 kT', 12, '#ea580c', 'start')}
  ${qchemOTxt(300, 185, 'the whole cluster sits below 0.01 kT — magnify the first hundredth →', 12.5, '#166534')}
  <rect x="60" y="210" width="470" height="115" fill="#fef3c7" fill-opacity="0.45" stroke="#166534" stroke-width="1.5"/>
  <line x1="90" y1="305" x2="500" y2="305" stroke="#166534" stroke-width="1.5"/>
  ${qchemOTxt(90, 322, '0', 11, '#166534')}
  ${qchemOTxt(500, 322, '0.01 kT', 11, '#166534', 'end')}
  <rect x="158" y="277" width="14" height="28" fill="#0d9488"/>
  ${qchemOTxt(165, 268, '0.00350', 11.5, '#0d9488')}
  <rect x="145" y="282" width="14" height="23" fill="#d97706"/>
  ${qchemOTxt(152, 320, '0.0029', 11.5, '#d97706')}
  <rect x="280" y="215" width="14" height="90" fill="#ea580c"/>
  ${qchemOTxt(287, 206, '0.0095', 11.5, '#ea580c')}
  ${qchemOTxt(70, 344, 'inset scale × 100 — the aperture floor is still', 12, '#166534', 'start')}
  ${qchemOTxt(70, 366, 'only a tenth of the thermal scale', 12, '#166534', 'start')}
</svg>`,
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The quasiclassical trap',
      text: 'It is tempting to sell the cage as a quantum prison — the guest “confined” by quantisation. The register forbids it: 0.00350 kT means the rungs are ~300 times finer than thermal energy, so the rattling guest explores the ladder classically and the discrete floor is thermally washed. Quantisation prices the floor; it does not lock the guest.',
    },
    {
      kind: 'para',
      text: 'Push the honesty one step harder by testing the tightest geometric confinement the lattice can offer: the five-ring aperture. Between adjacent cages the water rings leave a window about 2.4 Å across — if quantum confinement were what held the guest, squeezing CH₄ through that pinch would price out at E₁ = h²/(8m(2.4 Å)²) = 2.2339 × 10⁻⁴ eV. That is 0.0095 kT — still a sliver of the thermal scale, still quasiclassical. So confinement is not the lock, even at the pinch; the hard wall in fact underprices the observed rattle, because the true frequency is set by the stiffness of the van der Waals well against the cage wall — the soft-cell (Kihara/vdW-P) registers price the rattle from that curvature, not from wall-to-wall flight. What actually keeps the guest in its cage is classical: van der Waals contact with the surrounding water plus the hydrogen-bonded lattice that holds the wall in place.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The floor test: E₁ = h²/8mR² puts the small-cage level at 0.00350 kT — quasiclassical, the rungs thermally washed.',
        'The aperture test: even pinched through the 2.4 Å five-ring window, CH₄ prices 2.2339 × 10⁻⁴ eV = 0.0095 kT — still quasiclassical, so quantum confinement cannot be the lock.',
        'The classical lock: the guest is held by van der Waals contact with the cage wall and the stiffness of the hydrogen-bonded lattice — the well’s curvature sets the rattle frequency, and the hard-wall model underprices it.',
      ],
    },
    {
      kind: 'formula',
      name: 'Spherical-box floor (j₀ zeros)',
      latex: 'E_n = \\frac{h^2 n^2}{8 m R^2}',
      note: 'The cage floor with free radius R — the 1D box formula one radius deep (L = R). CH₄ in the small cage: E₁ = 8.2471 × 10⁻⁵ eV; large cage: 6.8631 × 10⁻⁵ eV.',
    },
    {
      kind: 'formula',
      name: 'Quasiclassical marker',
      latex: '\\frac{E_1}{k_B T} = \\frac{h^2}{8 m R^2 k_B T}',
      note: 'kT at 273.15 K is 0.023538 eV; the small-cage floor sits 0.00350 of that, the large-cage floor 0.0029 — far below kT is the definition of the quasiclassical register.',
    },
    /* ---------------- 4 · Reading the 13C Spectra ---------------- */
    { kind: 'heading', text: 'Reading the ¹³C Spectra' },
    {
      kind: 'para',
      text: 'A $^{13}$C NMR spectrum gives one resonance line for each chemically distinct carbon environment, and methane has just one carbon. So the spectrum of a hydrate is a census of cage environments: in structure I there are two kinds of cage, and the Seo 2003 magic-angle-spinning study of sI methane hydrate at 243 K resolves exactly two lines — the small-cage resonance at −4.3 ppm and the large-cage resonance at −6.7 ppm. The two cage fields shift the carbon’s resonance apart by a split of 2.4 ppm, and that split is the fingerprint of the two free radii: a 3.95 Å wall and a 4.33 Å wall push on the guest’s electron cloud differently, and the spectrometer reports the difference to a tenth of a ppm.',
    },
    {
      kind: 'para',
      text: 'The chemical-shift honesty comes first: the absolute position of either line is an environment detail — shielding by the particular water cage — and no clean model-system formula prices it from first principles. What the model DOES census is the structure of the spectrum. Two cage types must give two lines; the split (2.4 ppm) tells you the cages differ; and the line areas tell you how many cages of each kind actually hold a guest. Each occupied cage contributes one CH₄ carbon, so the areas scale as 2θ_s : 6θ_l — two small cages against six large ones. At full occupancy that is an intensity ratio of 1 : 3, and the observed spectra sit close to it: the lattice is nearly, but not exactly, full.',
    },
    {
      kind: 'figure',
      caption: 'The two-line ¹³C MAS NMR spectrum of sI methane hydrate at 243 K (Seo 2003): small cage at −4.3 ppm, large cage at −6.7 ppm, split 2.4 ppm. The bars mark the full-occupancy census I_s : I_l = 2θ_s : 6θ_l = 1 : 3 — the areas, not the shifts, are the counting register.',
      svg: `<svg viewBox="0 0 580 340" role="img" aria-label="Two line carbon 13 MAS NMR spectrum: small cage resonance at minus 4.3 ppm with relative area 1, large cage resonance at minus 6.7 ppm with relative area 3, split 2.4 ppm">
  <rect x="0" y="0" width="580" height="340" fill="#ffffff"/>
  <line x1="60" y1="270" x2="540" y2="270" stroke="#166534" stroke-width="2"/>
  ${qchemOTxt(318, 300, 'δ (¹³C) — ppm', 13, '#166534')}
  ${qchemOTxt(60, 292, '0', 11, '#166534')}
  ${qchemOTxt(165, 292, '−2', 11, '#166534')}
  ${qchemOTxt(270, 292, '−4', 11, '#166534')}
  ${qchemOTxt(375, 292, '−6', 11, '#166534')}
  ${qchemOTxt(480, 292, '−8', 11, '#166534')}
  <line x1="60" y1="264" x2="60" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="165" y1="264" x2="165" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="270" y1="264" x2="270" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="375" y1="264" x2="375" y2="276" stroke="#166534" stroke-width="1.5"/>
  <line x1="480" y1="264" x2="480" y2="276" stroke="#166534" stroke-width="1.5"/>
  <path d="M 291 270 C 298 268 300 120 302.5 120 C 305 120 307 268 314 270 Z" fill="#0d9488" fill-opacity="0.85"/>
  <path d="M 393 270 C 402 266 405 40 407.5 40 C 410 40 413 266 422 270 Z" fill="#d97706" fill-opacity="0.85"/>
  <line x1="302.5" y1="120" x2="302.5" y2="270" stroke="#0d9488" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="407.5" y1="40" x2="407.5" y2="270" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="302.5" y1="105" x2="407.5" y2="105" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="302.5" y1="99" x2="302.5" y2="111" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="407.5" y1="99" x2="407.5" y2="111" stroke="#dc2626" stroke-width="1.5"/>
  ${qchemOTxt(355, 92, 'split 2.4 ppm', 12.5, '#dc2626')}
  ${qchemOTxt(262, 128, '−4.3 ppm', 12, '#0f766e', 'middle')}
  ${qchemOTxt(355, 60, '−6.7 ppm', 12, '#d97706', 'middle')}
  <rect x="452" y="60" width="14" height="30" fill="#0d9488"/>
  ${qchemOTxt(459, 102, 'I_s : 1', 11.5, '#0f766e')}
  <rect x="470" y="30" width="14" height="60" fill="#d97706"/>
  ${qchemOTxt(507, 102, 'I_l : 3', 11.5, '#d97706')}
  ${qchemOTxt(300, 35, 'two cages → two lines · areas census 2θ_s : 6θ_l = 1 : 3', 13, '#166534')}
</svg>`,
    },
    {
      kind: 'para',
      text: 'The occupancy census turns those areas into the hydration number — water molecules per guest in the bulk crystal. One sI cell has 46 water molecules and 2θ_s + 6θ_l occupied cages, so the cell holds 46/(2θ_s + 6θ_l) waters per guest. Walk the register: with every cage full the ideal value is 46/8 = 5.75; at occupancies (θ_s, θ_l) = (0.95, 0.99) the census gives 5.8673; at (0.90, 0.97) it gives 6.0367. Notice the direction — EMPTYING cages raises the hydration number, because the water count stays at 46 while the guest count falls. The measured register for sI methane hydrate is about 5.9, inside the published band 5.87–6.10, and the NMR occupancies are what locate a given sample inside that band.',
    },
    {
      kind: 'example',
      title: 'From occupancy to hydration number: the (0.95, 0.99) cell',
      steps: [
        'Sol. Read the occupancies off the intensity census: θ_s = 0.95 for the two small cages, θ_l = 0.99 for the six large ones.',
        'Count the guests per unit cell: 2θ_s + 6θ_l = 2 × 0.95 + 6 × 0.99 = 1.9 + 5.94 = 7.84.',
        'Take the hydration number: n = 46/(2θ_s + 6θ_l) = 46/7.84.',
        'So n = 5.8673 — the register value, against the all-full ideal of 5.75.',
        'Check the direction: those half-empty small cages (0.05 × 2 = 0.1 of a guest) push water-per-gas UP from 5.75 toward the measured ~5.9, exactly the trend the published band 5.87–6.10 shows.',
      ],
      answer: 'n = 46/7.84 = 5.8673 water molecules per CH₄ guest — between the 5.75 ideal and the measured ~5.9.',
      figures: [
        {
          caption: 'The (0.95, 0.99) cell as a guest counter: 2 small cages at θ_s = 0.95 contribute 1.9 guests, 6 large cages at θ_l = 0.99 contribute 5.94 — 7.84 of 8 cages filled, so n = 46/7.84 = 5.8673.',
          svg: `<svg viewBox="0 0 560 220" role="img" aria-label="Eight cage slots of the unit cell: two small cages at occupancy 0.95 contributing 1.9 guests and six large cages at occupancy 0.99 contributing 5.94 guests, total 7.84 of 8">
  <rect x="0" y="0" width="560" height="220" fill="#ffffff"/>
  <circle cx="80" cy="80" r="30" fill="#5eead4" fill-opacity="0.95" stroke="#0d9488" stroke-width="2"/>
  <circle cx="80" cy="80" r="8" fill="#dc2626"/>
  <circle cx="150" cy="80" r="30" fill="#5eead4" fill-opacity="0.95" stroke="#0d9488" stroke-width="2"/>
  <circle cx="150" cy="80" r="8" fill="#dc2626"/>
  ${qchemOTxt(115, 140, 'θ_s = 0.95 → 1.9 guests', 12, '#0f766e')}
  <circle cx="250" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="250" cy="80" r="7" fill="#dc2626"/>
  <circle cx="312" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="312" cy="80" r="7" fill="#dc2626"/>
  <circle cx="374" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="374" cy="80" r="7" fill="#dc2626"/>
  <circle cx="436" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="436" cy="80" r="7" fill="#dc2626"/>
  <circle cx="498" cy="80" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="498" cy="80" r="7" fill="#dc2626"/>
  <circle cx="250" cy="140" r="26" fill="#fcd34d" fill-opacity="0.99" stroke="#d97706" stroke-width="2"/>
  <circle cx="250" cy="140" r="7" fill="#dc2626"/>
  ${qchemOTxt(374, 140, 'θ_l = 0.99 → 5.94 guests', 12, '#d97706')}
  ${qchemOTxt(280, 195, '2θ_s + 6θ_l = 7.84 of 8 cages → n = 46/7.84 = 5.8673', 13, '#166534')}
</svg>`,
        },
      ],
    },
    {
      kind: 'figure',
      caption: 'The hydration-number census strip: the all-full ideal 5.75 (teal), the (0.95, 0.99) register 5.8673, the measured ~5.9 (green), and the (0.90, 0.97) register 6.0367 (orange), against the published band 5.87–6.10. The NMR occupancies are what place a real sample on this strip.',
      svg: `<svg viewBox="0 0 580 230" role="img" aria-label="Hydration number axis from 5.6 to 6.2 with markers at 5.75 ideal, 5.8673, measured about 5.9, and 6.0367, and a shaded published band from 5.87 to 6.10">
  <rect x="0" y="0" width="580" height="230" fill="#ffffff"/>
  <rect x="215" y="70" width="275" height="90" fill="#fef3c7" fill-opacity="0.55"/>
  ${qchemOTxt(352, 88, 'published 5.87–6.10', 12, '#d97706')}
  <line x1="40" y1="160" x2="540" y2="160" stroke="#166534" stroke-width="2.5"/>
  ${qchemOTxt(40, 182, '5.6', 11, '#166534')}
  ${qchemOTxt(140, 182, '5.75', 11, '#166534')}
  ${qchemOTxt(290, 182, '5.9', 11, '#166534')}
  ${qchemOTxt(440, 182, '6.0367', 11, '#166534')}
  ${qchemOTxt(540, 182, '6.2', 11, '#166534', 'end')}
  <line x1="40" y1="154" x2="40" y2="166" stroke="#166534" stroke-width="1.5"/>
  <line x1="540" y1="154" x2="540" y2="166" stroke="#166534" stroke-width="1.5"/>
  <line x1="140" y1="152" x2="140" y2="168" stroke="#0d9488" stroke-width="3"/>
  ${qchemOTxt(140, 138, 'ideal 5.75', 12, '#0f766e')}
  <line x1="252" y1="152" x2="252" y2="168" stroke="#0d9488" stroke-width="3"/>
  ${qchemOTxt(252, 138, '5.8673', 12, '#0f766e')}
  ${qchemOTxt(252, 122, '(0.95, 0.99)', 10.5, '#65a30d')}
  <line x1="298" y1="110" x2="298" y2="168" stroke="#16a34a" stroke-width="3.5"/>
  ${qchemOTxt(298, 104, 'measured ~5.9', 12, '#16a34a')}
  <line x1="452" y1="152" x2="452" y2="168" stroke="#ea580c" stroke-width="3"/>
  ${qchemOTxt(452, 138, '6.0367', 12, '#ea580c')}
  ${qchemOTxt(452, 122, '(0.90, 0.97)', 10.5, '#ea580c')}
  ${qchemOTxt(290, 215, 'n = 46 / (2θ_s + 6θ_l) — emptier cages, higher hydration number', 12.5, '#166534')}
</svg>`,
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The split is the census',
      text: 'Do not over-read the ppm values: where a line sits is cage-field chemistry, priced by no model-system formula. What the model owns is the structure — two cage types, two lines; a 2.4 ppm split echoing the 3.95 vs 4.33 Å walls; and areas that count cages as 2θ_s : 6θ_l. The spectrum is a ballot box: every occupied cage drops one carbon vote.',
    },
    {
      kind: 'para',
      text: 'Run the census backwards and the spectrum turns into an occupancy meter. Suppose the measured area ratio is I_s/I_l = 0.32 — then 2θ_s/(6θ_l) = 0.32, so θ_s = 0.96 θ_l. Take the large cages as essentially full (θ_l = 0.99, they fill first in practice) and the small cages land at θ_s = 0.95 — precisely the (0.95, 0.99) register of the census walk above. This is the daily work of hydrate spectroscopy: two integrated peak areas in, one hydration number out, with the arithmetic nothing heavier than 46 divided by 7.84.',
    },
    {
      kind: 'formula',
      name: 'Hydration number (sI census)',
      latex: 'n = \\frac{46}{2\\theta_s + 6\\theta_l}',
      note: 'Water molecules per guest. Full cages: 5.75. Register walk: (0.95, 0.99) → 5.8673; (0.90, 0.97) → 6.0367; measured ~5.9 (published 5.87–6.10).',
    },
    {
      kind: 'formula',
      name: 'NMR intensity census',
      latex: 'I_s : I_l \\; = \\; 2\\theta_s : 6\\theta_l',
      note: 'One CH₄ carbon per occupied cage; at full occupancy the areas run 1 : 3, and a measured 0.32 area ratio reverse-engineers the (0.95, 0.99) occupancies.',
    },

    /* ---------------- 5 · What the Register Is Worth ---------------- */
    { kind: 'heading', text: 'What the Register Is Worth' },
    {
      kind: 'para',
      text: 'The same census that fills the unit cell prices the warehouse. The yield register, stated verbatim by the USGS through Kvenvolden in 1980, is 170 v/v: one cubic metre of methane hydrate releases about 170 cubic metres of methane gas measured at STP — with the wider published spread running 164–180. Nothing about that number is quantum; it is the occupancy census multiplied out to engineering scale. A solid that stores 170 volumes of gas per volume of solid, at pressures its environment can supply, is nature’s warehouse: the methane sits in its cages at near-ambient pressure, locked by nothing more exotic than classical van der Waals contact — the same honesty the cage ladder taught us.',
    },
    {
      kind: 'para',
      text: 'Cash the register out. The 170 m³ of STP gas is 170000 L at 22.414 L per mole — 7584.5 mol of CH₄ — which at 16.0313 g/mol is about 121.7 kg of methane per cubic metre of hydrate on the register’s rounding (the direct arithmetic lands within a kilogram of it). Burn that gas on its lower heating value of 50 MJ/kg and one cubic metre of hydrate carries 6.08 GJ of chemical energy; on the higher heating value of 55.5 MJ/kg the same stock is worth 6.75 GJ. For scale without arithmetic: that is the energy of roughly a barrel-and-a-half of crude oil packed into a cubic metre of ice-like solid.',
    },
    {
      kind: 'para',
      text: 'The warehouse has a stability tag: the MH21 equilibrium register puts the dissociation pressure of methane hydrate at about 2.6 MPa at 273.15 K — some 26 times atmospheric pressure, and climbing steeply with temperature. That is why the deposits live where they live: seafloor sediments a few hundred metres down and permafrost, where the pressure-temperature combination holds the cages stable. Bring a sample to the surface and the warehouse unpacks itself — the 170 v/v register is also the self-dismantling instruction sheet.',
    },
    {
      kind: 'para',
      text: 'One last cross-check, the kind the engine insists on: count the guests in a cubic metre two independent ways. The cell route divides the density register out — 1 m³ of 0.9124 g/cm³ hydrate holds 4.595 × 10²⁷ guests by crystallography. The yield route multiplies the 7584.5 mol by Avogadro’s number — 4.567 × 10²⁷ guests by gas counting. Two registers built from disjoint measurements agree to 0.6 percent; the residual is the rounding hiding inside 170. When a warehouse can be audited from its crystal and from its gas, the register is real.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From curiosity to register',
      text: 'Chlorine hydrate was puzzling Faraday-era chemists by the 1810s; for a century clathrates were a curiosities’ drawer. Kvenvolden’s 1980 USGS register turned them into a resource estimate — the 170 v/v that every estimate since has quoted. Japan’s MH21 programme, launched in the early 2000s, added the stability register (2.6 MPa at 273.15 K) that turns resource into engineering. And Seo’s 2003 13C MAS spectra supplied the census that makes each sample auditable.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the applied-quantum crossover',
      text: 'CSIR-NET and GATE CY love this register because it crosses three syllabi in one line: the spherical box (price the guest, quote the 0.00350 kT quasiclassical marker), occupancy arithmetic (2θ_s : 6θ_l areas, n = 46/(2θ_s + 6θ_l)), and energy chemistry (v/v → kg → GJ on LHV vs HHV). The traps they set: calling the cage “quantum confinement” (it is quasiclassical), reading the ppm split as a census (the areas are), and forgetting that emptying cages RAISES the hydration number.',
    },
    {
      kind: 'formula',
      name: 'Yield chain (170 v/v)',
      latex: '170\\,\\mathrm{m^3}_{\\mathrm{STP}} \\times \\frac{1000\\ \\mathrm{L}}{22.414\\ \\mathrm{L/mol}} \\times 16.0313\\ \\mathrm{g/mol}',
      note: 'Gives ≈ 121.7 kg CH₄ per m³ hydrate (register; direct arithmetic 121.6). Energy: × 50 MJ/kg (LHV) = 6.08 GJ/m³; × 55.5 MJ/kg (HHV) = 6.75 GJ/m³.',
    },
    /* ---------------- 6 · Quiz ---------------- */
    {
      kind: 'quiz',
      title: 'Checkpoint: the hydrate register',
      items: [
        {
          q: 'CH₄ sits in the small cage (R = 3.95 Å); its spherical-box floor is E₁ = 8.2471 × 10⁻⁵ eV, and kT at 273.15 K is 0.023538 eV. Which statement about the cage register is correct?',
          options: [
            'The floor is hundreds of kT deep, as for an electron in a box, so the rungs are spectroscopically sharp.',
            'The floor sits at roughly 35 kT, so the guest is strongly quantum-confined.',
            'The floor is exactly one kT deep, so classical and quantum descriptions coincide.',
            'The floor is 0.00350 kT deep — quasiclassical: quantisation prices the floor, but the dynamics are classical.',
            'The floor is so shallow that the guest cannot occupy the cage at 0 °C.',
          ],
          answer: 3,
          explain: 'Divide the register values: E₁/kT = 8.2471 × 10⁻⁵/0.023538 = 0.00350 — three and a half thousandths of the thermal scale. That is the quasiclassical honesty: the quantum formula computes the floor, but thermal motion washes the rungs, so the rattling guest is classical (option 1 inverts the depth, options 0 and 2 misprice it, and option 4 confuses a shallow floor with instability — occupancy is set by the phase register, not by E₁).',
        },
        {
          q: 'At full occupancy, the line-area ratio of the small-cage to large-cage ¹³C resonance of sI methane hydrate is:',
          options: [
            '1 : 1 — every cage contributes the same area.',
            '1 : 3 — the areas run 2θ_s : 6θ_l, and 2 : 6 simplifies to 1 : 3.',
            '3 : 1 — the small cages dominate because they bind the guest harder.',
            '2 : 3 — the free radii 3.95 Å and 4.33 Å enter the areas directly.',
            '1 : 6 — only the six large cages hold methane in sI.',
          ],
          answer: 1,
          explain: 'Each occupied cage carries exactly one ¹³C, so areas count cages: 2 small + 6 large gives 2 : 6 = 1 : 3 at θ_s = θ_l = 1 (option 1). The radii set the 2.4 ppm chemical-shift SPLIT, not the areas — that kills options 3 and 4; option 0 ignores the 2 : 6 cage census; option 5 forgets the small cages, which the −4.3 ppm line proves are occupied.',
        },
        {
          q: 'With occupancies (θ_s, θ_l) = (0.95, 0.99), the sI hydration number n = 46/(2θ_s + 6θ_l) equals:',
          options: [
            '5.75 — occupancies below one never move the ideal value.',
            '5.8673 — guests per cell drop to 7.84, and 46/7.84 = 5.8673.',
            '6.0367 — that is the (0.90, 0.97) register, not this one.',
            '8.0 — the cell capacity in cages, not the hydration number.',
            '6.5 — only the small cages lose guests.',
          ],
          answer: 1,
          explain: 'Count guests per cell: 2 × 0.95 + 6 × 0.99 = 1.9 + 5.94 = 7.84, so n = 46/7.84 = 5.8673 (option 1). Option 2 quotes the (0.90, 0.97) walk; option 0 freezes the ideal; option 3 is the cage count, not water-per-guest; option 4 invents a census. Note the direction: emptying cages RAISES n toward the measured ~5.9.',
        },
        {
          q: 'The USGS register “170 v/v” for methane hydrate (Kvenvolden 1980) means:',
          options: [
            '170 kg of water per kg of methane in the solid.',
            'One cubic metre of hydrate releases about 170 cubic metres of methane gas at STP on dissociation.',
            'The hydrate is 170 percent denser than ordinary ice.',
            '170 litres of gas dissolve in each litre of water at 273.15 K.',
            'Each unit cell holds 170 methane guests.',
          ],
          answer: 1,
          explain: 'Verbatim Kvenvolden 1980: 1 m³ of hydrate gives ~170 m³ of STP gas (published spread 164–180) — option 1. Chased through 22.414 L/mol and 16.0313 g/mol it yields ~121.7 kg CH₄ per m³ hydrate and 6.08 GJ/m³ on the LHV. Options 0, 2 and 3 mangle volume-per-volume into mass or solubility language, and option 4 is off by two orders of magnitude of cell arithmetic — 8 guests, not 170.',
        },
        {
          q: 'The five-ring aperture is 2.4 Å across; a CH₄ guest hard-confined to that pinch prices at 2.2339 × 10⁻⁴ eV = 0.0095 kT. The correct conclusion is:',
          options: [
            'Even the tightest geometric confinement is still quasiclassical — the guest is locked by classical van der Waals contact, not quantum confinement.',
            'The aperture quantum-confines the guest, so it cannot leave its cage.',
            'The aperture level exceeds kT, so guests hop freely between cages.',
            'The aperture calculation proves the hard-wall model prices the rattle exactly.',
            'The aperture is wider than the guest, so confinement never matters.',
          ],
          answer: 0,
          explain: '0.0095 kT is still about a hundred times finer than the thermal scale, so even the pinch is quasiclassical — confinement cannot be the lock (option 0). The real lock is the classical van der Waals well plus the hydrogen-bonded lattice, and the hard wall UNDERprices the observed rattle — which is why option 3 is wrong: the soft-cell registers price the rattle from well stiffness, not wall-to-wall flight. Option 1 mistakes a quasiclassical sliver for a barrier; option 2 inverts the inequality; option 4 dodges the physics.',
        },
      ],
    },

    /* ---------------- 7 · Exercises ---------------- */
    {
      kind: 'exercises',
      title: 'Exercises — work the register',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Inventory the structure I unit cell: how many water molecules does it contain, how many cages of each kind, and what is the free radius of each cage type?',
              solution: [
                'Sol. Take the sI register: the cubic cell has edge a = 12.03 Å and its hydrogen-bonded framework carries 46 water molecules.',
                'Split the cages by size: 2 small cages per cell, each the 5¹² pentagonal dodecahedron — twelve five-membered water rings — with free radius 3.95 Å.',
                'Now, the large cages: 6 per cell, each the 5¹²6² polyhedron (the same twelve five-rings capped by two six-rings) with free radius 4.33 Å.',
                'Hence the cell carries 2 + 6 = 8 cages and, at full occupancy, 8 CH₄ guests — the 2 : 6 split that returns as the 1 : 3 NMR intensity census.',
              ],
              answer: '46 H₂O per cell; 2 small 5¹² cages (R = 3.95 Å) and 6 large 5¹²6² cages (R = 4.33 Å) — 8 cages, 8 guests.',
            },
            {
              q: 'Compute the ideal hydration number of sI methane hydrate — every cage full — and state precisely what it counts.',
              solution: [
                'Sol. Take the census formula for the sI cell: n = 46/(2θ_s + 6θ_l), water molecules per guest.',
                'Set full occupancy: θ_s = θ_l = 1, so the guest count per cell is 2 + 6 = 8.',
                'Divide: n = 46/8 = 5.75.',
                'Check the meaning: n counts water molecules per methane guest in the bulk crystal — the all-full ideal from which every real sample (measured ~5.9) departs by emptying a few cages.',
              ],
              answer: 'n = 46/8 = 5.75 water molecules per CH₄ guest — the all-full ideal.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Using k_B = 1.380649 × 10⁻²³ J/K, show that kT at 273.15 K equals 0.023538 eV — the thermal yardstick of the hydrate register.',
              solution: [
                'Sol. Multiply: k_B T = 1.380649 × 10⁻²³ J/K × 273.15 K = 3.77124 × 10⁻²¹ J.',
                'Convert to electronvolts: divide by 1.602176634 × 10⁻¹⁹ J per eV.',
                'So kT = 3.77124 × 10⁻²¹/1.602176634 × 10⁻¹⁹ = 0.023538 eV.',
                'Check the scale: this is the energy a cage guest carries at 0 °C — the yardstick against which every cage level below is measured.',
              ],
              answer: 'kT(273.15 K) = 0.023538 eV.',
            },
            {
              q: 'Price the CH₄ floor in the small cage: evaluate E₁ = h²/8mR² for m = 2.662 × 10⁻²⁶ kg and R = 3.95 Å, and convert to wavenumbers.',
              solution: [
                'Sol. Split the floor formula: E₁ = h²/(8mR²), with h = 6.62607015 × 10⁻³⁴ J s, so h² = 4.39048 × 10⁻⁶⁷ J² s².',
                'Take the denominator: 8 × 2.662 × 10⁻²⁶ × (3.95 × 10⁻¹⁰)² = 3.3228 × 10⁻⁴⁴ kg m².',
                'Divide: E₁ = 4.39048 × 10⁻⁶⁷/3.3228 × 10⁻⁴⁴ = 1.32140 × 10⁻²³ J.',
                'Convert: 1.32140 × 10⁻²³/1.602176634 × 10⁻¹⁹ = 8.2471 × 10⁻⁵ eV — the pinned register value.',
                'Now, to wavenumbers: × 8065.544 cm⁻¹ per eV gives 0.6652 cm⁻¹ — a far-infrared rattle, which is why a spectrometer sees cages, not quantum lines.',
              ],
              answer: 'E₁ = 8.2471 × 10⁻⁵ eV = 0.6652 cm⁻¹ for CH₄ in the small cage.',
            },
            {
              q: 'Express the small-cage floor in units of kT at 273.15 K, and name the register the result defines.',
              solution: [
                'Sol. Take the two register values: E₁ = 8.2471 × 10⁻⁵ eV and kT = 0.023538 eV.',
                'Divide: E₁/kT = 8.2471 × 10⁻⁵/0.023538 = 0.00350.',
                'So the floor sits three and a half thousandths of kT deep — the whole ladder is finer than thermal energy by ~300×.',
                'Hence the register is quasiclassical: the quantum formula prices the floor honestly, and classical dynamics do the feeling — the guest is not quantum-confined.',
              ],
              answer: 'E₁/kT = 0.00350 — the quasiclassical register.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The large cage has free radius 4.33 Å and the small cage 3.95 Å. Predict E₁(large)/E₁(small) from the box law alone, then verify against the register floors.',
              solution: [
                'Sol. The spherical-box floor scales as 1/R², so E₁(large)/E₁(small) = (R_small/R_large)² — the radii suffice.',
                'Substitute: (3.95/4.33)² = (0.91224)² = 0.8322.',
                'Check against the register: 6.8631 × 10⁻⁵/8.2471 × 10⁻⁵ = 0.8322 — the radii alone reproduce the energy ratio exactly.',
                'Hence the floors: E₁(small) = 8.2471 × 10⁻⁵ eV and E₁(large) = 6.8631 × 10⁻⁵ eV — the larger cage is the softer spring.',
              ],
              answer: 'E₁(large)/E₁(small) = (3.95/4.33)² = 0.8322; floors 8.2471 × 10⁻⁵ eV and 6.8631 × 10⁻⁵ eV.',
              figures: [
                {
                  caption: 'The ratio from the radii: two cages drawn to scale (R = 3.95 Å teal, R = 4.33 Å amber) with the same guest inside; E₁ ∝ 1/R², so the floors run 8.2471 × 10⁻⁵ → 6.8631 × 10⁻⁵ eV, ratio 0.8322.',
                  svg: `<svg viewBox="0 0 560 230" role="img" aria-label="Two cages drawn to scale: small cage radius 3.95 angstrom and large cage radius 4.33 angstrom, with methane guest dots, showing E one proportional to one over R squared and ratio 0.8322">
  <rect x="0" y="0" width="560" height="230" fill="#ffffff"/>
  <circle cx="140" cy="110" r="70" fill="#5eead4" fill-opacity="0.5" stroke="#0d9488" stroke-width="2.5"/>
  <circle cx="140" cy="110" r="18" fill="#dc2626"/>
  <line x1="140" y1="110" x2="210" y2="110" stroke="#0f766e" stroke-width="1.5"/>
  ${qchemOTxt(175, 100, '3.95 Å', 12, '#0f766e')}
  ${qchemOTxt(140, 200, 'small cage', 12.5, '#0f766e')}
  ${qchemOTxt(140, 218, 'E₁ = 8.2471 × 10⁻⁵ eV', 12, '#166534')}
  <circle cx="390" cy="110" r="77" fill="#fcd34d" fill-opacity="0.55" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="390" cy="110" r="18" fill="#dc2626"/>
  <line x1="390" y1="110" x2="467" y2="110" stroke="#d97706" stroke-width="1.5"/>
  ${qchemOTxt(430, 100, '4.33 Å', 12, '#d97706')}
  ${qchemOTxt(390, 200, 'large cage', 12.5, '#d97706')}
  ${qchemOTxt(390, 218, 'E₁ = 6.8631 × 10⁻⁵ eV', 12, '#166534')}
  ${qchemOTxt(280, 30, 'E₁ ∝ 1/R²  →  ratio (3.95/4.33)² = 0.8322', 13, '#166534')}
</svg>`,
                },
              ],
            },
            {
              q: 'Compute the hydration number at occupancies (0.90, 0.97), compare with the all-full ideal, and verify the value sits in the measured band.',
              solution: [
                'Sol. Count guests per cell: 2 × 0.90 + 6 × 0.97 = 1.8 + 5.82 = 7.62.',
                'Take the census: n = 46/7.62 = 6.0367.',
                'Compare with the ideal: 46/8 = 5.75, so the 0.38 of a guest lost per cell pushed the hydration number UP by 6.0367 − 5.75 = 0.2867.',
                'Check the band: 6.0367 sits inside the published 5.87–6.10 register, close to its high edge — emptier cages mean more water per guest.',
              ],
              answer: 'n = 46/7.62 = 6.0367 — above the 5.75 ideal and inside the measured 5.87–6.10 band.',
            },
            {
              q: 'A spectrum integrates to area ratio I_s : I_l = 1.9 : 5.94. Which occupancy register does it report, and what hydration number follows?',
              solution: [
                'Sol. Divide the areas: I_s/I_l = 1.9/5.94 = 0.32.',
                'Now, invert the census I_s : I_l = 2θ_s : 6θ_l: θ_s = 0.96 θ_l.',
                'Take the large cages essentially full — θ_l = 0.99, they fill first — so θ_s = 0.96 × 0.99 = 0.95.',
                'Check by rebuilding the areas: 2 × 0.95 : 6 × 0.99 = 1.9 : 5.94 — exactly the measured census, the (0.95, 0.99) register.',
                'Take the hydration number: n = 46/(2 × 0.95 + 6 × 0.99) = 46/7.84 = 5.8673.',
              ],
              answer: 'The (0.95, 0.99) occupancy register, giving n = 5.8673 water molecules per guest.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The five-ring aperture between cages is 2.4 Å across. Price a CH₄ guest hard-confined to that pinch, convert to kT at 273.15 K, and state what the result proves about the lock.',
              solution: [
                'Sol. Take the pinch as the box: E₁ = h²/(8mR²) with R = 2.4 Å = 2.4 × 10⁻¹⁰ m and m = 2.662 × 10⁻²⁶ kg.',
                'Denominator: 8 × 2.662 × 10⁻²⁶ × (2.4 × 10⁻¹⁰)² = 1.22668 × 10⁻⁴⁴ kg m².',
                'Divide: E₁ = 4.39048 × 10⁻⁶⁷/1.22668 × 10⁻⁴⁴ = 3.57940 × 10⁻²³ J = 2.2339 × 10⁻⁴ eV.',
                'Convert to the thermal scale: 2.2339 × 10⁻⁴/0.023538 = 0.0095 kT — still far below kT, still quasiclassical even at the tightest geometric pinch.',
                'Hence the honesty: quantum confinement cannot be the lock; the guest is held by classical van der Waals contact with the cage wall, and the hard-wall model underprices the observed rattle — the well’s stiffness sets the frequency.',
              ],
              answer: 'E₁(aperture) = 2.2339 × 10⁻⁴ eV = 0.0095 kT — the lock is classical van der Waals contact, not quantum confinement.',
              figures: [
                {
                  caption: 'Aperture vs cage, on one kT stick: the small-cage floor (0.00350 kT) and the aperture pinch (0.0095 kT) both sit far under the kT marker — confinement nowhere reaches even a hundredth of the thermal scale.',
                  svg: `<svg viewBox="0 0 560 240" role="img" aria-label="Vertical energy stick in units of kT: small cage floor at 0.00350 kT and aperture pinch at 0.0095 kT as short bars far below the kT marker line at the top">
  <rect x="0" y="0" width="560" height="240" fill="#ffffff"/>
  <line x1="120" y1="40" x2="420" y2="40" stroke="#166534" stroke-width="2.5" stroke-dasharray="6 4"/>
  ${qchemOTxt(430, 44, 'kT = 0.023538 eV', 12.5, '#166534', 'start')}
  <rect x="190" y="180" width="36" height="14" fill="#0d9488"/>
  ${qchemOTxt(208, 172, 'cage floor 0.00350 kT', 12, '#0f766e')}
  <rect x="330" y="118" width="36" height="76" fill="#ea580c"/>
  ${qchemOTxt(348, 110, 'aperture pinch 0.0095 kT', 12, '#ea580c')}
  <line x1="120" y1="194" x2="420" y2="194" stroke="#166534" stroke-width="2"/>
  ${qchemOTxt(100, 198, '0', 11, '#166534', 'end')}
  ${qchemOTxt(90, 120, 'energy (units of kT)', 11.5, '#166534', 'end')}
  ${qchemOTxt(280, 226, 'both bars are dwarfs under the kT line — the lock is classical', 12.5, '#166534')}
</svg>`,
                },
              ],
            },
            {
              q: 'Two hydrate samples: one shows occupancies (0.95, 0.99), the other (0.90, 0.97). Which carries the higher hydration number, and by how much do they differ?',
              solution: [
                'Sol. First sample: 2 × 0.95 + 6 × 0.99 = 7.84 guests per cell, so n = 46/7.84 = 5.8673.',
                'Now, the second: 2 × 0.90 + 6 × 0.97 = 7.62 guests per cell, so n = 46/7.62 = 6.0367.',
                'Compare: 6.0367 − 5.8673 = 0.1694.',
                'So the emptier (0.90, 0.97) sample carries the higher hydration number — the same 46 waters are shared among fewer guests.',
                'Check the band: both values sit inside the published 5.87–6.10 register; only the ideal 5.75 falls below it.',
              ],
              answer: 'n(0.90, 0.97) = 6.0367 vs n(0.95, 0.99) = 5.8673 — the emptier sample is higher by 0.1694.',
            },
            {
              q: 'Convert the 170 v/v register into moles, kilograms and gigajoules per cubic metre of hydrate (LHV 50 MJ/kg, HHV 55.5 MJ/kg), and give the warehouse price of the solid.',
              solution: [
                'Sol. Split the register: 1 m³ of hydrate releases 170 m³ of methane at STP — that is 170000 L.',
                'Take the molar volume: 170000 L / 22.414 L/mol = 7584.5 mol of CH₄ per m³ of hydrate.',
                'Convert to mass: 7584.5 mol × 16.0313 g/mol = 121.6 kg per m³ — the register rounds this to 121.7 kg, the same band.',
                'Take the energy: on the 50 MJ/kg LHV, 121.6 × 50/1000 = 6.08 GJ per m³; on the 55.5 MJ/kg HHV, 121.6 × 55.5/1000 ≈ 6.75 GJ per m³.',
                'Hence the warehouse price: about 6.08 GJ of chemical energy per cubic metre of hydrate, packed at near-ambient pressure by the classical van der Waals lock — and released on demand because the 2.6 MPa / 273.15 K equilibrium (MH21) is easy to break.',
              ],
              answer: '170 v/v → 7584.5 mol → 121.6 kg (register 121.7) → 6.08 GJ/m³ (LHV) or ≈ 6.75 GJ/m³ (HHV).',
              figures: [
                {
                  caption: 'The 170 v/v block arithmetic: one cubic metre of solid unpacks to 170 m³ of STP gas, 7584.5 mol, ~121.7 kg of methane, and 6.08 GJ of chemical energy on the LHV.',
                  svg: `<svg viewBox="0 0 580 200" role="img" aria-label="Block chain: one cubic metre hydrate to 170 cubic metres STP gas to 7584.5 moles to about 121.7 kilograms to 6.08 gigajoules on the lower heating value">
  <rect x="0" y="0" width="580" height="200" fill="#ffffff"/>
  <rect x="18" y="60" width="92" height="56" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  ${qchemOTxt(64, 84, '1 m³', 13, '#ea580c')}
  ${qchemOTxt(64, 102, 'hydrate', 11.5, '#166534')}
  <line x1="112" y1="88" x2="138" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="140" y="60" width="96" height="56" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="2"/>
  ${qchemOTxt(188, 84, '170 m³', 13, '#d97706')}
  ${qchemOTxt(188, 102, 'STP gas', 11.5, '#166534')}
  <line x1="238" y1="88" x2="264" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="266" y="60" width="96" height="56" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  ${qchemOTxt(314, 84, '7584.5 mol', 12.5, '#166534')}
  ${qchemOTxt(314, 102, '÷ 22.414 L/mol', 10.5, '#0f766e')}
  <line x1="364" y1="88" x2="390" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="392" y="60" width="92" height="56" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="2"/>
  ${qchemOTxt(438, 84, '121.7 kg', 12.5, '#0f766e')}
  ${qchemOTxt(438, 102, '× 16.0313 g/mol', 10.5, '#0f766e')}
  <line x1="486" y1="88" x2="512" y2="88" stroke="#166534" stroke-width="2"/>
  <rect x="486" y="52" width="80" height="72" rx="8" fill="#fcd34d" fill-opacity="0.55" stroke="#16a34a" stroke-width="2.5"/>
  ${qchemOTxt(526, 84, '6.08 GJ', 13, '#16a34a')}
  ${qchemOTxt(526, 102, 'LHV', 11, '#16a34a')}
  ${qchemOTxt(290, 156, '6.75 GJ on the HHV · the register is USGS 170 v/v (Kvenvolden 1980)', 12.5, '#166534')}
  ${qchemOTxt(290, 178, 'the whole chain is classical: occupancy × molar mass × heating value', 11.5, '#65a30d')}
</svg>`,
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Build the sI unit-cell mass from 46 waters and 8 methane guests, in unified mass units and then grams, and verify the density register 0.9124 g/cm³.',
              solution: [
                'Sol. Water: 2 × 1.00782503223 + 15.99491461957 = 18.01056468 u per molecule, so 46 waters contribute 46 × 18.01056468 = 828.4860 u.',
                'Methane: 12 + 4 × 1.00782503223 = 16.031300 u, so 8 guests contribute 8 × 16.031300 = 128.2504 u.',
                'Add: the full cell is 828.4860 + 128.2504 = 956.7364 u.',
                'Convert: 956.7364 u × 1.66053906660 × 10⁻²⁴ g/u = 1.5888 × 10⁻²¹ g on the register’s rounding (direct arithmetic 1.58870 × 10⁻²¹, inside the ±5 × 10⁻⁴ band).',
                'Divide by the cell volume: (12.03 × 10⁻⁸ cm)³ = 1.7410 × 10⁻²¹ cm³, so ρ = 1.5888/1.7410 = 0.9124 g/cm³ — the density register.',
                'Check the physics: 0.9124 < 1.000 — the hydrate warehouse floats on the water it came from, a clathrate’s signature party trick.',
              ],
              answer: 'Cell mass = 956.7364 u = 1.5888 × 10⁻²¹ g; density = 1.5888/1.7410 = 0.9124 g/cm³.',
            },
            {
              q: 'A proposal claims: “quantum confinement traps methane in the hydrate cages; the gas releases only when the quantum level is exceeded.” Audit the claim against the register (floors 0.00350 and 0.0029 kT; aperture 0.0095 kT; equilibrium 2.6 MPa at 273.15 K) and write the corrected one-line verdict.',
              solution: [
                'Sol. Test the premise: the cage floors sit at 0.00350 kT (small) and 0.0029 kT (large), and even the 2.4 Å aperture pinch prices at only 0.0095 kT — every quantum rung in this lattice lies far below the thermal scale.',
                'So the premise fails: there is no quantum barrier holding the guest, and thermal motion washes whatever rungs exist — the register is quasiclassical throughout.',
                'Check what actually binds: the classical van der Waals well at the cage wall, stiffened by the hydrogen-bonded lattice — that is the lock, and the hard-wall model underprices its rattle.',
                'Check the release register: dissociation is set by phase equilibrium — about 2.6 MPa at 273.15 K (MH21) — a thermodynamic condition, not a quantum threshold.',
                'Hence the corrected verdict: methane is warehoused in the cages by classical van der Waals contact and is released when the pressure-temperature register allows — not when a quantum level is exceeded.',
              ],
              answer: 'The confinement claim fails: all cage levels lie at or below 0.0095 kT (quasiclassical); the guest is locked classically and released at the 2.6 MPa / 273.15 K equilibrium.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Audit one cubic metre of hydrate two independent ways: (a) from the crystal — density 0.9124 g/cm³, cell volume 1.7410 × 10⁻²¹ cm³, 8 guests per cell; (b) from the gas — the 170 v/v register and Avogadro’s number. Show the two counts agree to better than 1 percent, and attribute the residual.',
              solution: [
                'Sol. Crystal route: cells per cubic metre = 10⁶ cm³ ÷ 1.7410 × 10⁻²¹ cm³ = 5.744 × 10²⁶ cells.',
                'Guests: 8 × 5.744 × 10²⁶ = 4.595 × 10²⁷ CH₄ molecules per m³ — crystallography’s count.',
                'Gas route: 170 v/v → 7584.5 mol per m³, so 7584.5 × 6.02214 × 10²³ = 4.567 × 10²⁷ molecules per m³ — gas counting’s tally.',
                'Compare: 4.595/4.567 = 1.0061 — the two disjoint registers agree to 0.6 percent, comfortably inside 1 percent.',
                'Attribute the residual: the 170 v/v register is quoted to three digits with a published spread of 164–180, so the gas route carries the rounding; the crystal route is the finer instrument.',
                'Hence the audit closes: a warehouse countable from its crystal AND from its gas is a real register — the model system and the measurement agree.',
              ],
              answer: '4.595 × 10²⁷ (crystal) vs 4.567 × 10²⁷ (gas) per m³ — agreement to 0.6 percent; the residual is the three-digit rounding of 170.',
            },
            {
              q: 'Write the chapter’s closing ledger. For each register — (i) the small-cage floor, (ii) the NMR split and areas, (iii) the hydration ideal, (iv) the yield, (v) the stability point — give its value, its empirical label, and the model-system idea it carries; then one sentence on why the tour closes the chapter honestly.',
              solution: [
                'Sol. (i) Floor: E₁ = 8.2471 × 10⁻⁵ eV = 0.00350 kT at 273.15 K, computed from the spherical box h²/8mR² — the model-system idea: the guest is a particle in a box, and the register is quasiclassical (a 16 u guest is classical in the cage).',
                'Now, (ii) NMR: two lines at −4.3 and −6.7 ppm, split 2.4 ppm, areas 1 : 3 at full occupancy (Seo 2003, 243 K) — the idea: the spectrum counts cages as 2θ_s : 6θ_l; the areas are the census, the shifts are environment.',
                'Take (iii) hydration: ideal n = 46/8 = 5.75, measured ~5.9 (published band 5.87–6.10) — the idea: occupancy arithmetic n = 46/(2θ_s + 6θ_l) turns areas into bulk composition.',
                'Now, (iv) yield: 170 v/v at STP (USGS, Kvenvolden 1980) → ~121.7 kg CH₄ and 6.08 GJ/m³ on the LHV — the idea: the model prices a real warehouse, classically locked and self-dismantling.',
                'And (v) stability: ~2.6 MPa at 273.15 K (MH21) — the idea: the classical van der Waals lock persists only inside the phase register, so the warehouse keeps its stock where pressure and temperature conspire.',
                'Hence the closing sentence: the tour closes the chapter honestly because the model system that opened it — a particle in a box — is found at work in a measurable solid, priced at 0.00350 kT where the quantum formula computes the floor and classical van der Waals contact does the locking, and every feature of the measurement — two lines, one 2.4 ppm split, 1 : 3 areas, 5.9 waters per guest, 170 v/v — is a count the model can own.',
              ],
              answer: 'Five registers: 0.00350 kT floor; −4.3/−6.7 ppm split 2.4 with 1 : 3 areas (Seo 2003); n = 5.75 ideal, ~5.9 measured; 170 v/v (USGS 1980) at 6.08 GJ/m³; 2.6 MPa at 273.15 K (MH21) — the box priced, the census read, the warehouse weighed.',
            },
          ],
        },
      ],
    },
    // »» STAGE ««
  ],
}


/* ==================================================================
 * the chapter export — quantum-chemistry ch.3, COMPLETE
 * ================================================================== */

export const chapter3: Chapter = {
  number: 3,
  slug: 'schrodinger-and-models',
  title: 'The Schrodinger Craft and the Model Systems',
  summary:
    'The time-independent equation solved for the model census in six lessons: the box solved — the TISE craft with the 1D/2D/3D degeneracy censuses and the finite-well leak (E\u2081 = 0.376030 eV at L = 1 nm, the cube\u2019s accidental degeneracies, the 0.195 nm evanescent tail); the conjugation application — the (N+1) dye law with the polyene census and the bond-alternation honesty (butadiene 5.736 \u00c5, beta-carotene\u2019s naive-box failure 1234 nm vs the observed 451); the oscillator-and-rotor — the HCl register with the Morse honesty (ZPE 17.89 kJ/mol, k = 517 N/m, D_e model 5.250 vs measured 4.618 eV, the 1.2746 \u00c5 round trip, the hot-rotor/frozen-spring contrast at 15.24 K against 4303.7 K, the DCl isotope split); the tunnelling craft — the barrier, the STM law of 7.78\u00d7 per \u00e5ngstr\u00f6m, the Gamow census with the naive-ratio honesty, and the ammonia clock at 23.79 GHz; delocalization and conjugation — the particle on a ring with benzene\u2019s closed-shell census at 212.5 nm and the annulene ladder 323/452 nm; and the guided tour of the 13C NMR spectra of hydrate formation — the spherical-cage register priced quasiclassical at 0.00350 kT, the Seo 2003 shift census -4.3/-6.7 ppm, and the 170 v/v energy honesty. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonQchemJ, lessonQchemK, lessonQchemL, lessonQchemM, lessonQchemN, lessonQchemO],
}
