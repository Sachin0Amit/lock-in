import type { Lesson } from '../../../src/data/library/types'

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
