import type { Lesson } from '../../../src/data/library/types'

/**
 * Quantum Chemistry — chapter 4, seat A — lesson 4.1 'The Spherical
 * Separation' (EXAM-GAP LANE RUN 53, rotation slot 10). STAGED
 * incrementally; the verify engine v-qchem401.ts recomputes every pinned
 * number (the NIST CODATA-2018 spine) and gates the census.
 *
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN — no textbook reproduction.
 */

/* ================================================================== */
/* SVG helpers — vivid palette ONLY; text is PLAIN (U+2212 minus,      */
/* Unicode superscripts, no carets, no backslashes)                    */
/* ================================================================== */
const cA = {
  green: '#16a34a', ink: '#166534', lime: '#65a30d', teal: '#0d9488',
  tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626',
  cream: '#fef3c7', peach: '#ffedd5', sand: '#fcd34d', mint: '#5eead4',
  white: '#ffffff',
}
const fA = 'ui-sans-serif, system-ui, sans-serif'

const rA = (v: number): number => Math.round(v * 100) / 100

const txtA = (
  x: number, y: number, s: string, size = 12,
  fill: string = cA.ink,
  anchor: 'start' | 'middle' | 'end' = 'start',
  weight: 'normal' | 'bold' = 'normal',
): string =>
  `<text stroke="${cA.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rA(x)}" y="${rA(y)}" font-family="${fA}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const lineA = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = cA.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rA(x1)}" y1="${rA(y1)}" x2="${rA(x2)}" y2="${rA(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dotA = (x: number, y: number, color: string = cA.ink, r = 4): string =>
  `<circle cx="${rA(x)}" cy="${rA(y)}" r="${r}" fill="${color}"/>`

const cirA = (cx: number, cy: number, r: number, color: string = cA.ink, w = 1.6, dash = ''): string =>
  `<circle cx="${rA(cx)}" cy="${rA(cy)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const ellA = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<ellipse cx="${rA(cx)}" cy="${rA(cy)}" rx="${rA(rx)}" ry="${rA(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const rectA = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.4, dash = '', rad = 6,
): string =>
  `<rect x="${rA(x)}" y="${rA(y)}" width="${rA(w)}" height="${rA(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} rx="${rad}"/>`

const arrowA = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = cA.ink, w = 2.4,
): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return lineA(x1, y1, bx, by, color, w) +
    `<polygon points="${rA(x2)},${rA(y2)} ${rA(bx + px * 4.2)},${rA(by + py * 4.2)} ${rA(bx - px * 4.2)},${rA(by - py * 4.2)}" fill="${color}"/>`
}

const arcA = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color: string = cA.amber, w = 2,
): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const sx = cx + r * Math.cos(rad(a1)), sy = cy + r * Math.sin(rad(a1))
  const ex = cx + r * Math.cos(rad(a2)), ey = cy + r * Math.sin(rad(a2))
  const large = Math.abs(a2 - a1) > 180 ? 1 : 0
  const sweep = a2 > a1 ? 1 : 0
  return `<path d="M ${rA(sx)} ${rA(sy)} A ${rA(r)} ${rA(r)} 0 ${large} ${sweep} ${rA(ex)} ${rA(ey)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

const svgA = (w: number, h: number, label: string, body: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body.join('')}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the spherical frame on the atom + the volume-element inset     */
/* ------------------------------------------------------------------ */
const figSphereFrame = svgA(640, 430, 'the spherical polar frame on the hydrogen atom: the nucleus at the origin, the radius r, the polar angle theta and the azimuth phi, with a zoomed inset of the volume element d tau equals r squared sine theta dr d theta d phi', [
  txtA(320, 22, 'the spherical frame on the hydrogen atom', 14, cA.ink, 'middle', 'bold'),
  txtA(320, 42, 'the Coulomb potential depends on r alone — the angles are free', 11.5, cA.tealInk, 'middle'),
  // the dashed sphere of radius r through P
  cirA(215, 255, 272, cA.lime, 1.3, '6 6'),
  // the shell arcs (volume element shell, thickness dr) — drawn before the inset panel
  arcA(215, 255, 258, -47, -18, cA.green, 2.2),
  arcA(215, 255, 288, -47, -18, cA.green, 2.2),
  arrowA(433, 118, 459, 102, cA.orange, 1.8),
  txtA(462, 97, 'dr', 12, cA.orange, 'start', 'bold'),
  // axes and the radial vector
  arrowA(215, 255, 215, 78, cA.ink, 2),
  txtA(203, 82, 'z', 13, cA.ink, 'end', 'bold'),
  arrowA(215, 255, 420, 335, cA.ink, 2),
  txtA(430, 341, 'x', 13, cA.ink, 'start', 'bold'),
  arrowA(215, 255, 100, 345, cA.ink, 2),
  txtA(90, 356, 'y', 13, cA.ink, 'middle', 'bold'),
  dotA(215, 255, cA.amber, 6),
  cirA(215, 255, 10, cA.amber, 1.5),
  txtA(180, 300, 'origin: the nucleus', 11, cA.ink, 'middle'),
  arrowA(215, 255, 445, 110, cA.green, 3),
  dotA(445, 110, cA.green, 4.5),
  txtA(330, 172, 'r', 14, cA.green, 'start', 'bold'),
  txtA(438, 132, 'P (r, θ, φ)', 11.5, cA.ink, 'end'),
  // the polar angle and the azimuth
  arcA(215, 255, 52, -90, -32.2, cA.amber, 2),
  txtA(246, 208, 'θ', 13, cA.amber, 'start', 'bold'),
  lineA(445, 110, 445, 300, cA.lime, 1.5, '4 4'),
  lineA(215, 255, 445, 300, cA.lime, 1.5, '4 4'),
  txtA(415, 312, 'foot of r', 10.5, cA.ink, 'middle'),
  arcA(215, 255, 62, 11.8, 21.3, cA.teal, 2),
  txtA(279, 281, 'φ', 13, cA.tealInk, 'start', 'bold'),
  // the zoomed inset: the volume-element patch
  rectA(452, 150, 186, 180, cA.cream, cA.sand, 1.6),
  txtA(545, 170, 'the volume element, zoomed', 12, cA.ink, 'middle', 'bold'),
  `<path d="M 509.7 208.2 A 54 54 0 0 1 553.9 239.2 L 541.3 245.1 A 40 40 0 0 0 508.5 222.1 Z" fill="${cA.peach}"/>`,
  arcA(505, 262, 54, -85, -25, cA.green, 2.2),
  arcA(505, 262, 40, -85, -25, cA.green, 2.2),
  lineA(508.5, 222.1, 509.7, 208.2, cA.ink, 1.3, '3 3'),
  lineA(541.3, 245.1, 553.9, 239.2, cA.ink, 1.3, '3 3'),
  `<ellipse cx="505" cy="262" rx="54" ry="13" fill="none" stroke="${cA.teal}" stroke-width="2" stroke-dasharray="5 4" transform="rotate(-33 505 262)"/>`,
  arrowA(528, 229, 536, 218, cA.orange, 1.8),
  txtA(539, 214, 'dr', 11.5, cA.orange, 'start', 'bold'),
  txtA(470, 206, 'r dθ', 11.5, cA.green, 'start', 'bold'),
  lineA(556, 278, 540, 268, cA.teal, 1.2),
  txtA(560, 282, 'r sinθ dφ', 11.5, cA.tealInk, 'start', 'bold'),
  txtA(545, 316, 'dτ = r² sinθ dr dθ dφ', 11.5, cA.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* F3 — the angular-momentum vector geometry for l = 1                 */
/* ------------------------------------------------------------------ */
const figConeGeometry = svgA(640, 430, 'the angular-momentum geometry for l equals 1: a vector of length 1.414214 hbar tilted 45 degrees from the z axis, with three rungs m equals 1, 0 and minus 1 at Lz equals hbar, 0 and minus hbar', [
  txtA(320, 22, 'the angular-momentum geometry for l = 1', 14, cA.ink, 'middle', 'bold'),
  txtA(320, 42, 'one length, three projections — space quantization', 11.5, cA.tealInk, 'middle'),
  // the cone silhouette and the three constant-Lz rungs
  lineA(250, 265, 195, 210, cA.green, 1.5, '5 5'),
  ellA(250, 210, 55, 13, 'none', cA.teal, 1.8, '6 5'),
  ellA(250, 265, 55, 13, 'none', cA.teal, 1.8, '6 5'),
  ellA(250, 320, 55, 13, 'none', cA.teal, 1.8, '6 5'),
  txtA(330, 206, 'm = +1 → Lz = ħ', 11.5, cA.ink, 'start'),
  txtA(330, 269, 'm = 0 → Lz = 0', 11.5, cA.ink, 'start'),
  txtA(330, 324, 'm = −1 → Lz = −ħ', 11.5, cA.ink, 'start'),
  // the z axis and the Lz projection
  arrowA(250, 265, 250, 75, cA.ink, 2),
  txtA(238, 80, 'z', 13, cA.ink, 'end', 'bold'),
  arrowA(250, 265, 250, 210, cA.amber, 2.8),
  txtA(168, 196, 'Lz = ħ', 12, cA.amber, 'end', 'bold'),
  // the full vector |L| and the 45 degree tilt
  arrowA(250, 265, 305, 210, cA.green, 3),
  txtA(312, 172, '|L| = 1.414214 ħ', 12.5, cA.green, 'start', 'bold'),
  arcA(250, 265, 38, -90, -45, cA.amber, 2),
  txtA(296, 244, '45°', 12.5, cA.amber, 'start', 'bold'),
  dotA(250, 265, cA.red, 4.5),
  txtA(320, 372, 'rung spacing = one ħ of Lz each', 11, cA.tealInk, 'middle'),
  txtA(320, 394, 'the vector never stands vertical: m = 1 stops at Lz = ħ, below |L| = 1.414214 ħ', 11.5, cA.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* F4 — the two-body reduced-mass cartoon                              */
/* ------------------------------------------------------------------ */
const figTwoBody = svgA(640, 360, 'the two-body honest picture: the electron and the proton orbit their common barycenter, replaced by one particle of mass mu on the separation r', [
  txtA(320, 22, 'the two-body honest picture: both masses move', 14, cA.ink, 'middle', 'bold'),
  txtA(320, 42, 'replace the pair by one particle of mass μ at the barycenter', 11.5, cA.tealInk, 'middle'),
  cirA(320, 190, 118.8, cA.amber, 1.6, '5 5'),
  cirA(320, 190, 135.7, cA.teal, 1.6, '5 5'),
  lineA(430, 120, 205, 262, cA.ink, 1.4, '6 5'),
  txtA(250, 178, 'r = rₑ + rₚ', 12, cA.ink, 'middle', 'bold'),
  `<circle cx="430" cy="120" r="34" fill="${cA.peach}" stroke="${cA.amber}" stroke-width="2"/>`,
  txtA(430, 126, 'mₚ', 13, cA.amber, 'middle', 'bold'),
  txtA(385, 148, 'rₚ', 12, cA.amber, 'start', 'bold'),
  `<circle cx="205" cy="262" r="13" fill="${cA.mint}" stroke="${cA.teal}" stroke-width="1.8"/>`,
  txtA(205, 266, 'mₑ', 11, cA.tealInk, 'middle', 'bold'),
  txtA(240, 238, 'rₑ', 12, cA.tealInk, 'start', 'bold'),
  lineA(313, 183, 327, 197, cA.red, 2.4),
  lineA(313, 197, 327, 183, cA.red, 2.4),
  txtA(320, 222, 'barycenter', 11, cA.red, 'middle', 'bold'),
  txtA(320, 330, 'μ = mₑmₚ/(mₑ + mₚ) — the one-body stand-in', 12.5, cA.ink, 'middle', 'bold'),
  txtA(320, 348, 'orbit radii not to scale: rₑ/rₚ = mₚ/mₑ = 1836.15', 11, cA.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* F2 — the Balmer-alpha doublet of hydrogen and deuterium             */
/* ------------------------------------------------------------------ */
const figBalmerDoublet = svgA(640, 380, 'the Balmer-alpha doublet: the hydrogen line at 656.4696 nanometres and the deuterium line at 656.2910 nanometres, 1.786 angstrom apart', [
  txtA(320, 22, 'the Balmer-alpha doublet: hydrogen vs deuterium', 14, cA.ink, 'middle', 'bold'),
  txtA(320, 42, 'same electron dance, heavier nucleus — the lines sit 1.786 Å apart', 11.5, cA.tealInk, 'middle'),
  arrowA(70, 300, 610, 300, cA.ink, 2),
  txtA(610, 344, 'wavelength (nm)', 11.5, cA.ink, 'end'),
  lineA(90, 300, 90, 306, cA.ink, 1.5),
  txtA(90, 320, '656.20', 10.5, cA.ink, 'middle'),
  lineA(237.1, 300, 237.1, 306, cA.ink, 1.5),
  txtA(237.1, 320, '656.30', 10.5, cA.ink, 'middle'),
  lineA(384.1, 300, 384.1, 306, cA.ink, 1.5),
  txtA(384.1, 320, '656.40', 10.5, cA.ink, 'middle'),
  lineA(531.2, 300, 531.2, 306, cA.ink, 1.5),
  txtA(531.2, 320, '656.50', 10.5, cA.ink, 'middle'),
  lineA(223.8, 90, 223.8, 300, cA.teal, 3),
  txtA(223.8, 78, 'D: 656.2910 nm', 12, cA.teal, 'middle', 'bold'),
  lineA(486.5, 90, 486.5, 300, cA.orange, 3),
  txtA(486.5, 78, 'H: 656.4696 nm', 12, cA.orange, 'middle', 'bold'),
  arrowA(223.8, 130, 486.5, 130, cA.red, 2),
  arrowA(486.5, 130, 223.8, 130, cA.red, 2),
  txtA(355, 118, 'Δλ = 1.786 Å', 12.5, cA.red, 'middle', 'bold'),
  txtA(320, 356, 'the shift is 1 part in 3676 of the wavelength — tiny, but the spectrograph sees it', 11.5, cA.tealInk, 'middle'),
])

/* ------------------------------------------------------------------ */
/* solution figures (compact, palette-lawful)                          */
/* ------------------------------------------------------------------ */
const sfConeLadder = svgA(560, 240, 'the Lz ladder for l equals 1: three rungs at Lz equals hbar, zero and minus hbar, with the vector of length 1.414214 hbar from the origin to the top rung', [
  txtA(280, 24, 'the Lz ladder for l = 1', 13, cA.ink, 'middle', 'bold'),
  arrowA(120, 210, 120, 40, cA.ink, 2),
  txtA(104, 46, 'Lz', 12, cA.ink, 'end', 'bold'),
  lineA(120, 60, 300, 60, cA.teal, 3),
  lineA(120, 125, 300, 125, cA.teal, 3),
  lineA(120, 190, 300, 190, cA.teal, 3),
  txtA(308, 64, 'm = +1 · Lz = ħ', 11.5, cA.tealInk, 'start'),
  txtA(308, 129, 'm = 0 · Lz = 0', 11.5, cA.tealInk, 'start'),
  txtA(308, 194, 'm = −1 · Lz = −ħ', 11.5, cA.tealInk, 'start'),
  arrowA(120, 125, 185, 60, cA.green, 2.6),
  txtA(192, 88, '|L| = 1.414214 ħ', 11.5, cA.green, 'start', 'bold'),
  txtA(280, 224, 'three orientations, one length — m counts rungs of ħ', 11, cA.tealInk, 'middle'),
])

const sfHdZoom = svgA(560, 220, 'the hydrogen deuterium isotope shift on Balmer-alpha: two lines 1.786 angstrom apart with the shift arrow between them', [
  txtA(280, 24, 'the H − D isotope shift on Balmer-alpha', 13, cA.ink, 'middle', 'bold'),
  lineA(200, 60, 200, 150, cA.teal, 3),
  txtA(200, 50, 'D 656.2910 nm', 11.5, cA.teal, 'middle', 'bold'),
  lineA(390, 60, 390, 150, cA.orange, 3),
  txtA(390, 50, 'H 656.4696 nm', 11.5, cA.orange, 'middle', 'bold'),
  arrowA(200, 170, 390, 170, cA.red, 2),
  arrowA(390, 170, 200, 170, cA.red, 2),
  txtA(295, 192, 'Δλ = 1.786 Å', 12, cA.red, 'middle', 'bold'),
  txtA(280, 208, 'Δλ = 0.1786 nm — deuterium was found in this gap', 10.5, cA.tealInk, 'middle'),
])

const sfMuonScale = svgA(560, 250, 'the muonic hydrogen orbit against the Bohr radius: a bar of 52.9177 picometres for hydrogen and a sliver of 0.285 picometres for the muon, with a magnifier showing the zoom factor of 185.8', [
  txtA(280, 24, 'the muonic hydrogen orbit vs the Bohr radius', 13, cA.ink, 'middle', 'bold'),
  txtA(90, 62, 'a₀ = 52.9177 pm (hydrogen)', 11.5, cA.tealInk, 'start', 'bold'),
  rectA(90, 70, 380, 26, cA.mint, cA.teal, 1.6),
  txtA(90, 142, 'a(μ⁻) = 0.285 pm (muonic hydrogen)', 11.5, cA.orange, 'start', 'bold'),
  rectA(90, 150, 2, 26, cA.orange, cA.orange, 1.2, '', 2),
  lineA(92, 163, 458, 163, cA.amber, 1.2, '3 3'),
  cirA(490, 163, 28, cA.amber, 1.6),
  rectA(462, 158, 56, 10, cA.orange, cA.orange, 1.2, '', 2),
  txtA(490, 205, 'zoom ×185.8', 10.5, cA.amber, 'middle', 'bold'),
  txtA(280, 235, 'the muon hugs the proton 185.8 times closer — E1 jumps to 2528.5 eV', 11, cA.tealInk, 'middle'),
])

/* --- SVG GROWTH MARKER: more figures join above this line --- */

export const lessonQchemA: Lesson = {
  id: 'qchem-spherical-separation',
  number: '4.1',
  title: 'The Spherical Separation',
  concepts: [
    'spherical polar coordinates',
    'separated wavefunction',
    'reduced mass',
    'radial equation',
    'angular equation',
    'spherical harmonic',
    'orbital angular momentum',
    'magnetic quantum number',
  ],
  objectives: [
    'Write the hydrogen time-independent Schrodinger equation in spherical polar coordinates and justify the product ansatz from the symmetry of the Coulomb potential.',
    'Separate the equation into the Phi, Theta and R ordinary differential equations and name the two separation constants that chain them.',
    'State and use the quantized eigenvalues of L squared and L z, including the square-root length law and the magnetic ladder.',
    'Correct the Bohr energy for the reduced mass and recompute hydrogenic ladders for exotic two-body atoms such as positronium and muonic hydrogen.',
    'Draw the angular-momentum vector geometry with the magic angles, honoring the rule that m never reaches the full length of L.',
  ],
  prerequisites: ['qchem-the-box-solved', 'qchem-oscillator-and-rotor'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 3 solved the box: a flat potential with hard walls, where the geometry did the quantizing. This chapter turns to the only atom quantum mechanics can solve with the same zero-fitting-parameters honesty — hydrogen, one electron bound to one proton by the Coulomb attraction. The center of the story is a single sentence: the potential $V(r) = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$ depends on the distance $r$ alone and is completely indifferent to direction. That indifference is not a small technicality; it is the reason the problem separates cleanly into three ordinary differential equations, and it is the reason the hydrogen spectrum comes out in closed form. CSIR-NET prices exactly this: its syllabus lists the hydrogen atom among the exactly-solvable systems, alongside shapes of atomic orbitals and orbital and spin angular momenta.',
    },
    {
      kind: 'para',
      text: 'The plan of the lesson follows the physics. First we let the symmetry of the potential choose our coordinates — spherical polar ones — and state the product ansatz. Then we substitute and watch the partial differential equation fall apart into three one-variable equations, meeting the two separation constants $m$ and $l(l+1)$ on the way. The constants turn out to be anything but bookkeeping: they are the eigenvalues of the angular-momentum operators, and their geometry produces the famous cone picture. Finally we pay the two-body debt: the proton moves too, the electron mass in every Bohr-era formula must be replaced by the reduced mass, and the whole hydrogenic ladder — including the exotic ladders of positronium and muonic hydrogen — rescales by one honest factor.',
    },

    /* ---------------------------------------------------------------- */
    /* 1 — Why Spherical Coordinates Win Here                            */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Spherical Coordinates Win Here' },
    {
      kind: 'para',
      text: 'The coordinate system is the first physical decision of the chapter, and the Coulomb potential makes it for us. A central force cares only about the distance between the two bodies: rotate the whole atom through any angle about the proton and nothing about the energy changes. A problem with that much spherical symmetry should be written in spherical language, for the same reason a round peg belongs in a round hole. In Cartesian coordinates the potential drags the square root of $x^2+y^2+z^2$ through every equation; in spherical polar coordinates it collapses to the single letter $r$, and every angular complication retires into the Laplacian, where it can be handled once and for all.',
    },
    {
      kind: 'equation',
      latex: '-\\frac{\\hbar^2}{2\\mu}\\nabla^2\\,\\psi + V(r)\\,\\psi = E\\,\\psi, \\qquad V(r) = -\\frac{e^2}{4\\pi\\varepsilon_0\\,r}',
      note: 'the hydrogen time-independent Schrodinger equation: kinetic energy written with the reduced mass μ (Section 4 derives it — until then read μ as the electron mass), the Coulomb attraction as the potential, ψ the stationary-state wavefunction.',
    },
    {
      kind: 'para',
      text: 'Spherical polar coordinates locate a point by three numbers instead of x, y and z. The radius $r$ is the straight-line distance from the origin; the polar angle $\\theta$ (theta) is measured down from the positive z-axis, running from 0 at the north pole to π at the south pole; and the azimuth $\\varphi$ (phi) is measured around the equator from a reference direction, sweeping a full 2π. Figure 1 sets this frame directly on the atom: the nucleus sits at the origin, the vector $r$ points to wherever the electron might be, θ is the tilt of that vector away from the axis, and φ is its sweep around it. Every point of space receives exactly one address, with the harmless exception of the poles, where φ is undefined because all meridians meet there.',
    },
    { kind: 'figure', caption: 'Figure 1 — the spherical polar frame set on the hydrogen atom. The nucleus sits at the origin; the green vector r points to the electron location P; the amber arc marks the polar angle θ measured from the z-axis and the teal arc marks the azimuth φ measured in the base plane from the x-axis. The inset zooms the shell patch of the volume element: edges r dθ and r sinθ dφ with thickness dr, so that dτ = r² sinθ dr dθ dφ.', svg: figSphereFrame },
    {
      kind: 'para',
      text: 'The frame earns its keep the moment we ask where the electron is likely to be found. Probability bookkeeping in these coordinates does not use the flat box dx dy dz; the spherical volume element is $d\\tau = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi$, and Figure 1 shows why: a shell between radii $r$ and $r + dr$ has an edge of length $r\\,d\\theta$ along the meridian and an edge of length $r\\sin\\theta\\,d\\varphi$ around the parallel, so a fixed angular sliver spans more room as $r$ grows. The factor $r^2\\sin\\theta$ is not decoration. Drop it from any integral and every normalization and every expectation value in this chapter comes out wrong.',
    },
    {
      kind: 'equation',
      latex: '\\nabla^2 = \\frac{1}{r^2}\\frac{\\partial}{\\partial r}\\left(r^2\\frac{\\partial}{\\partial r}\\right) + \\frac{1}{r^2\\sin\\theta}\\frac{\\partial}{\\partial \\theta}\\left(\\sin\\theta\\,\\frac{\\partial}{\\partial \\theta}\\right) + \\frac{1}{r^2\\sin^2\\theta}\\frac{\\partial^2}{\\partial \\varphi^2}',
      note: 'the spherical polar Laplacian: the kinetic-energy operator is −ħ²/2μ times this. Each coordinate owns exactly one term — the crack into which the separation wedge will be driven.',
    },
    {
      kind: 'para',
      text: 'The separation hypothesis is a guess, and the honesty of this chapter requires saying so out loud. We bet that the stationary wavefunction factorizes as $\\psi(r,\\theta,\\varphi) = R(r)\\,\\Theta(\\theta)\\,\\Phi(\\varphi)$ — one pure function of r, times one pure function of θ, times one pure function of φ. For a general potential the bet would lose immediately, because the product of three single-variable functions cannot represent an arbitrary three-dimensional wave. But the Coulomb potential is not general: its spherical symmetry guarantees that rotating the electron about the nucleus cannot mix radial, polar and azimuthal behavior, so the stationary states may be chosen with each behavior in its own factor. The ansatz is licensed by the symmetry, and the next section verifies the license by watching the substitution succeed.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The separated wavefunction',
      text: 'A wavefunction is said to be separated if it factorizes as $\\psi = R(r)\\,\\Theta(\\theta)\\,\\Phi(\\varphi)$ with each factor depending on one spherical coordinate alone. The factorization is exact for every Coulomb two-body problem: it converts one partial differential equation into three ordinary ones, lets each factor carry its own normalization, and makes the quantum numbers readable by inspection.',
    },
    {
      kind: 'para',
      text: 'What does winning look like? One equation in three variables becomes three equations in one variable each, and each carries its own physical demand: R must stay finite at the origin and die away at infinity, Θ must stay regular at the poles θ = 0 and θ = π, and Φ must return to itself after a full turn around the equator. The normalization integral factorizes the same way: $1 = \\int |\\psi|^2\\,d\\tau$ splits into a radial piece $\\int_0^\\infty |R|^2 r^2\\,dr$ times a polar piece $\\int_0^\\pi |\\Theta|^2\\sin\\theta\\,d\\theta$ times an azimuthal piece $\\int_0^{2\\pi} |\\Phi|^2\\,d\\varphi$, so each factor is normalized independently to one. Three small bookkeepings instead of one large one — that is the practical dividend of the spherical frame.',
    },

    /* ---------------------------------------------------------------- */
    /* 2 — The Three Equations, Separated                                */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Three Equations, Separated' },
    {
      kind: 'para',
      text: 'Substituting the product into the TISE is mechanical; the craft lies in what follows the substitution. Divide every term by $R\\Theta\\Phi$ — the product itself — and the equation rearranges until each term addresses only one coordinate at a time. The azimuthal coordinate separates first, because φ appears in the Laplacian through exactly one term and appears nowhere in the potential. That lone term must balance a constant on its own, and the constant is written $-m^2$ before anyone knows what m will turn out to be.',
    },
    {
      kind: 'derivation',
      title: 'The separation, in six moves',
      statement: 'Substitute the product ansatz into the hydrogen TISE in spherical polar coordinates and divide by the product; obtain the Φ, Θ and R equations and name the two separation constants that chain them.',
      steps: [
        {
          label: 'The product ansatz',
          formula: '\\psi(r,\\theta,\\varphi) = R(r)\\,\\Theta(\\theta)\\,\\Phi(\\varphi)',
          explanation: 'One factor per coordinate — the bet the symmetry licensed. Each factor will meet exactly one ordinary differential equation.',
        },
        {
          label: 'Substitute and divide',
          formula: '\\frac{1}{R\\Theta\\Phi}\\left[-\\frac{\\hbar^2}{2\\mu}\\nabla^2 - \\frac{e^2}{4\\pi\\varepsilon_0 r}\\right]\\left(R\\Theta\\Phi\\right) = E',
          explanation: 'Dividing by the product splits the Laplacian into three single-variable pieces; the potential depends on r alone and joins the radial piece.',
        },
        {
          label: 'The azimuthal equation',
          formula: '\\frac{d^2\\Phi}{d\\varphi^2} + m^2\\,\\Phi = 0',
          explanation: 'The φ term stands alone, so it must equal a constant; the constant is written −m². This is the harmonic-oscillator equation in the azimuth.',
        },
        {
          label: 'Single-valuedness quantizes m',
          formula: '\\Phi(\\varphi + 2\\pi) = \\Phi(\\varphi) \\;\\Rightarrow\\; e^{im\\cdot 2\\pi} = 1 \\;\\Rightarrow\\; m = 0, \\pm 1, \\pm 2, \\ldots',
          explanation: 'φ and φ + 2π are the same direction in space. The exponential returns to itself only for integer m — quantization with no walls in sight.',
        },
        {
          label: 'The polar equation',
          formula: '\\frac{1}{\\sin\\theta}\\frac{d}{d\\theta}\\left(\\sin\\theta\\,\\frac{d\\Theta}{d\\theta}\\right) + \\left[\\lambda - \\frac{m^2}{\\sin^2\\theta}\\right]\\Theta = 0',
          explanation: 'Everything angular that is not azimuthal lands here, carrying the second constant λ. Regularity at θ = 0 and θ = π will force λ = l(l+1) with integer l at least as large as the absolute value of m.',
        },
        {
          label: 'The radial equation',
          formula: '\\frac{1}{R}\\frac{d}{dr}\\left(r^2\\frac{dR}{dr}\\right) + \\frac{2\\mu r^2}{\\hbar^2}\\left[E + \\frac{e^2}{4\\pi\\varepsilon_0 r}\\right] = \\lambda',
          explanation: 'All leftover r-dependence plus the energy, pinned to the same λ. The radial problem is one-dimensional now — and λ is the hinge to the angular momentum.',
        },
      ],
      result: 'One PDE became three ODEs chained by two constants: an azimuthal equation quantized by single-valuedness to integer $m$, a polar equation quantized by pole-regularity to $\\lambda = l(l+1)$ with $l \\ge |m|$, and a radial equation carrying the energy — all three sharing the hinge $\\lambda = l(l+1)$.',
    },
    {
      kind: 'para',
      text: 'The azimuthal equation is the friendliest differential equation in the book — a harmonic oscillator in φ — but its physics lives in the boundary condition. Its solutions are $\\Phi(\\varphi) = e^{im\\varphi}$ up to normalization, and φ is an angle: φ and φ + 2π point at the same place in space, so the wavefunction may not notice the trip around. Demanding $\\Phi(\\varphi + 2\\pi) = \\Phi(\\varphi)$ forces $e^{im\\cdot 2\\pi} = 1$, which holds only for integer m — the engine confirms the witness numerically: m = 3 closes the loop exactly, while m = 0.5 misses by the full factor of 2. This single-valuedness argument is the first quantization of the atom: no wall forced it, no boundary value table was consulted; the geometry of going in circles did all the work.',
    },
    {
      kind: 'para',
      text: 'The integer m is called the magnetic quantum number, and the name is a promise the rest of the book will keep: m measures the projection of the orbital angular momentum along the z-axis, which is exactly the handle an external magnetic field tugs on. Normalizing the azimuthal factor is a one-line integral: with $\\Phi(\\varphi) = e^{im\\varphi}/\\sqrt{2\\pi}$ each factor carries the shared constant $1/\\sqrt{2\\pi} = 0.39894228$, engine-recomputed. Notice the economy: one function family, one normalization constant, integer labels, done. The polar and radial factors will be less cooperative, but the azimuthal tax has been paid in full.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'separation constant', def: 'The constant that a single-coordinate piece of a separated equation must equal on its own — $m^2$ for the azimuthal piece, $l(l+1)$ for the polar piece. The two constants chain all three one-variable equations together.' },
        { term: 'single-valuedness', def: 'The demand that a wavefunction return to itself when the coordinates describe the same physical point — here $\\Phi(\\varphi + 2\\pi) = \\Phi(\\varphi)$. It quantizes m to the integers without any wall or boundary condition.' },
        { term: 'magnetic quantum number', def: 'The integer $m$ (with $-l \\le m \\le l$): it measures the z-projection of the orbital angular momentum in units of ħ, and takes its name from the magnetic field that probes that projection.' },
        { term: 'orbital angular momentum', def: 'The rotational counterpart of linear momentum for the orbiting electron, with operators $\\hat{L}^2$ and $\\hat{L}_z$ whose eigenvalues the separation constants turn out to be. It is quantized both in length and in projection — never a classical vector of arbitrary tilt.' },
      ],
    },
    {
      kind: 'para',
      text: 'The polar equation inherits m and adds its own unknown constant λ. Its solutions are sine-and-polynomial functions of cosθ called associated Legendre functions, and they misbehave at the poles unless λ takes one precise family of values: λ = l(l+1) with l an integer at least as large as the absolute value of m. The demand is regularity, not a wall — the wavefunction must not blow up where all meridians meet, and that alone quantizes the polar motion. So the constants chain: single-valuedness fixed m first, pole-regularity then fixed l subject to l ≥ |m|. The pair (l, m) will label every angular standing wave the atom owns.',
    },
    {
      kind: 'para',
      text: 'The radial equation carries everything left over — including the energy E — with the same λ = l(l+1) bolted on. Its solution is the business of a later lesson; two facts matter already. First, the radial equation contains no φ and no θ: the energy of a Coulomb state will depend on the radial quantum number and on l, but never directly on m, which is why states that share n and l but differ in m share their energy too. Second, λ appears in both the polar and the radial equation — it is the hinge between angular and radial motion, and the next section shows the hinge has physical weight: λ ħ² is the squared length of the orbital angular momentum.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Separation is licensed, not guaranteed',
      text: 'The product ansatz works because the Coulomb field is central. In a multi-electron atom the electron–electron repulsion is not central for any single electron until an approximation is made, and the separated orbitals become approximate labels rather than exact solutions — GATE CY 2026 prices exactly this step in its syllabus line on the orbital approximation. Keep the two ideas distinct: the hydrogen separation is exact, and its reuse elsewhere is an approximation wearing the same clothes.',
    },

    /* ---------------------------------------------------------------- */
    /* 3 — What the Constants Mean                                       */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'What the Constants Mean' },
    {
      kind: 'para',
      text: 'The separation constants now graduate from algebra to physics. The angular part of the kinetic energy in spherical coordinates is precisely the orbital angular momentum: the operators $\\hat{L}^2$ and $\\hat{L}_z$ act only on the angular factors Θ and Φ, and the eigenvalue equations they generate are exactly the polar and azimuthal equations we just separated. Reading those two equations as operator statements gives the central results of this lesson, and both are worth their own boxed line.',
    },
    {
      kind: 'equation',
      latex: '\\hat{L}^2\\,\\psi = l(l+1)\\,\\hbar^2\\,\\psi',
      note: 'the squared length of the orbital angular momentum is quantized: the eigenvalue is λ ħ² = l(l+1) ħ² with l = 0, 1, 2, … — the hinge constant λ now wears physical clothes.',
    },
    {
      kind: 'equation',
      latex: '\\hat{L}_z\\,\\psi = m\\,\\hbar\\,\\psi',
      note: 'the z-projection is quantized in whole units of ħ: m runs from −l to +l, so each l carries 2l + 1 projections — the census Table 2 will tally.',
    },
    {
      kind: 'para',
      text: 'The length law follows at once: taking the square root of the eigenvalue gives $|L| = \\sqrt{l(l+1)}\\,\\hbar$ — a square-root ladder, not the linear ladder $L = n\\hbar$ that the Bohr model guessed. For l = 1 the length is $\\sqrt{2}\\,\\hbar = 1.414214\\,\\hbar$; for l = 2 it is $\\sqrt{6}\\,\\hbar = 2.449490\\,\\hbar$; for l = 3 it is $\\sqrt{12}\\,\\hbar = 3.464102\\,\\hbar$ — all three engine-recomputed. The square root is one of the great corrections of quantum mechanics: the angular momentum never equals a whole number of ħs, because a vector whose length and all three components were sharply fixed at once would violate the uncertainty principle that guards angular directions.',
    },
    { kind: 'figure', caption: 'Figure 2 — the angular-momentum geometry for l = 1. The vector of length 1.414214 ħ leans 45.00° away from the z-axis; its projection Lz = ħ is the amber arrow along the axis. The three dashed rungs mark the only allowed projections — m = +1, 0, −1 — so the vector lives on one of three cones, never between them.', svg: figConeGeometry },
    {
      kind: 'para',
      text: 'Figure 2 draws the geometry for l = 1. The vector of length 1.414214 ħ leans away from the z-axis; its projection L_z can take only the three values ħ, 0 and −ħ, drawn as rungs on a cone. For the m = 1 orientation the tilt is not a free parameter: $\\cos\\alpha = L_z/|L| = m/\\sqrt{l(l+1)} = 1/\\sqrt{2} = 0.707107$, so α = 45.00° — the first magic angle. The m = 0 orientation lies at 90° to the axis, and the m = −1 orientation is its mirror at 135.00°. Three rungs, one length — that is space quantization in one picture.',
    },
    {
      kind: 'example',
      title: 'Illustration — the magic-angle arithmetic',
      steps: [
        'State the rule: $\\cos\\alpha = m/\\sqrt{l(l+1)}$ — the projection divided by the full length fixes the tilt of the vector; nothing else enters.',
        'Load l = 1, m = 1: the length is $\\sqrt{2}\\,\\hbar = 1.414214\\,\\hbar$ and the projection is ħ.',
        'Divide: $1/\\sqrt{2} = 0.707107$ — the cosine of the tilt, engine-recomputed.',
        'Invert: α = arccos(0.707107) = 45.00° — the first magic angle, good to two decimals.',
        'Check the family: m = −1 gives the mirror tilt α = 135.00° measured from +z, and m = 0 gives the equatorial 90° — three rungs, no other tilts allowed.',
      ],
      answer: 'cos α = 0.707107 → α = 45.00° for l = 1, m = 1; the m = 0 and m = −1 orientations sit at 90° and 135.00°.',
    },
    {
      kind: 'para',
      text: 'For example, the l = 1 family owns exactly three orientations, and each is a complete description of where the vector may point:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the m = +1 rung: Lz = ħ, the vector tilted 45.00° up from the equator toward +z.',
        'the m = 0 rung: Lz = 0, the vector lying in the equatorial plane, 90.00° from the axis.',
        'the m = −1 rung: Lz = −ħ, the mirror tilt at 135.00°, the projection pointing down.',
      ],
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'm never reaches the full length of L',
      text: 'For every allowed state the projection m ħ is strictly smaller than the length $\\sqrt{l(l+1)}\\,\\hbar$: since $m \\le l < \\sqrt{l(l+1)}$, the vector can never stand parallel to the z-axis. If m ever equaled the full length, the length and all three components would be sharp simultaneously, violating the uncertainty principle that guards angular momentum — so the cone of Figure 2 always opens away from the axis. The magic-angle family has a second famous member: 54.7356°, the tilt that belongs to the d-z² nodal cones of lesson 4.6 and to the spin geometry of lesson 4.4. Preview only — this lesson owns the 45.00° member; the cones come later.',
    },
    {
      kind: 'para',
      text: 'The old quantum theory called this space quantization, and the name survives because the image is right even where its era was wrong. The three rungs of Figure 2 are not three compass needles in flight; they are three angular wavefunctions — three spherical harmonics, waiting for lesson 4.6 to draw their lobes. The magnetic quantum number counts them, the L² and L_z operators guarantee them, and every spectral line that splits in a magnetic field pays them respect. That is the full meaning of the two constants m and l(l+1): eigenvalues first, labels second, geometry always.',
    },

    /* ---------------------------------------------------------------- */
    /* 4 — The Reduced Mass                                              */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Reduced Mass' },
    {
      kind: 'para',
      text: 'Every result so far has quietly said the electron orbits a fixed proton, and the lie is now called. The proton is 1836.15 times heavier than the electron — engine-recomputed from the CODATA spine — but not infinitely heavier, and a two-body problem carries two kinetic energies. The honest Hamiltonian must let the proton move: the two bodies orbit their common center of mass, and only the relative coordinate feels the Coulomb spring. The reduction to one body is one change of variables, and it replaces the electron mass everywhere by a slightly lighter quantity called the reduced mass.',
    },
    {
      kind: 'derivation',
      title: 'The two-body honest reduction',
      statement: 'Reduce the electron–proton two-body problem to one particle of reduced mass μ moving in a fixed Coulomb field, and show that the whole hydrogenic spectrum keeps its form with mₑ replaced by μ.',
      steps: [
        {
          label: 'Two coordinates, two kinetics',
          formula: 'H = \\frac{p_e^2}{2m_e} + \\frac{p_p^2}{2m_p} - \\frac{e^2}{4\\pi\\varepsilon_0 |\\mathbf{r}_e - \\mathbf{r}_p|}',
          explanation: 'The proton is not a wall: it moves, and its kinetic energy joins the ledger. The attraction depends only on the separation of the two bodies.',
        },
        {
          label: 'The center-of-mass split',
          formula: 'H = \\frac{P^2}{2M} + \\left[\\frac{p^2}{2\\mu} - \\frac{e^2}{4\\pi\\varepsilon_0 r}\\right], \\qquad M = m_e + m_p',
          explanation: 'One change of variables — total momentum P and relative coordinate r — splits the Hamiltonian into a free-drifting center of mass plus an internal bracket. Only the bracket is atomic.',
        },
        {
          label: 'The reduced mass',
          formula: '\\mu = \\frac{m_e m_p}{m_e + m_p} = \\frac{m_e}{1 + m_e/m_p}',
          explanation: 'The effective inertia of the relative motion: the product over the sum. For very unequal masses it hugs the lighter body — the heavy partner barely responds.',
        },
        {
          label: 'The corrected Rydberg',
          formula: 'R_H = R_\\infty\\,\\frac{\\mu}{m_e} = R_\\infty\\,\\frac{m_p}{m_e + m_p} = 10967758.34\\ \\text{m}^{-1}',
          explanation: 'Every spectral formula inherits the one replacement. The bare R∞ assumes an infinite nuclear mass; R_H is the honest constant for hydrogen.',
        },
        {
          label: 'The corrected ladder',
          formula: 'E_n = -\\frac{hcR_\\infty}{n^2}\\cdot\\frac{\\mu}{m_e} \\;\\Rightarrow\\; E_1 = -13.598287\\ \\text{eV}',
          explanation: 'One factor rescales every rung. The ionization energy of hydrogen is the corrected ground energy — the number calorimeters actually measure.',
        },
      ],
      result: 'The two-body problem collapsed to one body of mass $\\mu$ in a fixed Coulomb field: the ladder scales by $\\mu/m_e = 0.999456$, moving the ionization energy from the bare 13.605693 eV to the true 13.598287 eV and the Bohr radius from 0.5291772 Å to 0.5294654 Å.',
    },
    {
      kind: 'para',
      text: 'The correction is a clean multiplicative haircut, and the register carries it to six decimals. The mass ratio μ/mₑ = mₚ/(mₑ+mₚ) = 0.999456 — the reduced mass sits 544 parts per million below the electron mass, because the proton absorbs its small share of the dance. Multiplied into the Rydberg, R_H = 10967758.34 m⁻¹ against the bare R_inf = 10973731.568160 m⁻¹. The ground energy follows: E_H = hcR_H = 13.598287 eV, against the bare 13.605693 eV — and E₂ = 3.399572 eV, E₃ = 1.510921 eV on the corrected ladder. The orbit radius swells the same way: a = a₀ mₑ/μ = 0.5294654 Å against a₀ = 0.5291772 Å. Five numbers, one factor — the whole register bends in unison.',
    },
    { kind: 'figure', caption: 'Figure 3 — the two-body honest picture. The electron mₑ and proton mₚ orbit their common barycenter on the line joining them, with separations rₑ and rₚ; the one-body stand-in is a particle of mass μ = mₑmₚ/(mₑ+mₚ) circling at the full separation r = rₑ + rₚ. Orbit radii are schematic, not to scale: the real ratio is rₑ/rₚ = mₚ/mₑ = 1836.15.', svg: figTwoBody },
    {
      kind: 'para',
      text: 'Figure 3 shows the dance. Both masses orbit their common barycenter — the proton close in and slow, the electron far out and fast — and the barycenter sits on the line joining them, dividing the separation as the masses divide: rₑ/rₚ = mₚ/mₑ = 1836.15. The one-body stand-in keeps only the relative motion: a particle of mass μ circling at the full separation r, feeling the full Coulomb pull. Because the stand-in has slightly less inertia than the electron alone, it binds a touch more weakly and orbits a touch farther out — exactly the 544-parts-per-million register shift quoted above. Nothing else about the solution changes: the separation, the quantum numbers and the angular-momentum geometry of the previous sections carry over verbatim.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — the reduced-mass register for two-body Coulomb atoms, engine-recomputed from the CODATA-2018 spine. Energies scale by μ/mₑ; radii scale by mₑ/μ.',
      head: ['atom', 'μ/mₑ', 'E₁ (eV)', 'a (Å)'],
      rows: [
        ['hydrogen (e, p)', '0.999456', '13.598287', '0.5294654'],
        ['deuterium (e, d)', '0.999728', '13.601987', '0.5293214'],
        ['positronium (e, e⁺)', '0.500000', '6.802847', '1.0583544'],
        ['muonic hydrogen (μ⁻, p)', '185.840835', '2528.5', '0.0028475'],
      ],
    },
    {
      kind: 'para',
      text: 'The same one-factor law runs the whole zoo of two-body Coulomb systems, and the zoo is stranger than a chemistry course admits. Deuterium — Table 1, row two — replaces the proton by the heavier deuteron and nudges the ratio up to 0.999728; the consequences for the spectral lines are the business of the next section. Positronium pairs the electron with its antiparticle, so μ = mₑ/2 exactly and every energy halves. Muonic hydrogen replaces the electron by a negative muon 206.77 times heavier, and the register explodes: μ/mₑ = 185.840835, E₁ = 2528.5 eV, and an orbit of a = 0.285 pm — 185.8 times tighter than the Bohr radius, tight enough that the muon probes the proton’s own size and drags nuclei close enough to touch. That last trick has a name: muon-catalyzed fusion.',
    },
    {
      kind: 'example',
      title: 'Illustration — the positronium halving',
      steps: [
        'Identify the pair: positronium is an electron and a positron, equal masses 9.1093837015e-31 kg, so μ = mₑmₑ/(2mₑ) = mₑ/2 exactly — no CODATA lookup needed.',
        'Scale the energy: E₁ = E_inf × (μ/mₑ) = 13.605693/2 = 6.802847 eV — half the bare Rydberg, engine-recomputed.',
        'Scale the radius: a = a₀ mₑ/μ = 2a₀ = 1.0583544 Å — the loosest bound Coulomb pair in the register.',
        'Contrast with hydrogen: hydrogen kept 99.9456 percent of the bare binding; positronium keeps only 50.0000 percent — the partner mass is everything.',
      ],
      answer: 'positronium: μ = mₑ/2, E₁ = 6.802847 eV, a = 1.0583544 Å — the halved ladder.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Reduced-mass slips that cost marks',
      text: 'Three recurring errors. First, μ is not the arithmetic mean of the masses: it is the product over the sum, $\\mu = m_e m_p/(m_e + m_p)$, and for very unequal masses it hugs the lighter one — 0.999456 mₑ for hydrogen, not half the proton mass. Second, the replacement runs in one direction only: energies scale by μ/mₑ (down for hydrogen), radii by mₑ/μ (up) — swap the directions and both corrections point the wrong way. Third, exotic does not mean approximate: positronium and muonic hydrogen obey the same Coulomb solution to the same precision, with only the mass in μ changed.',
    },

    /* ---------------------------------------------------------------- */
    /* 5 — The Hydrogen Ladder Corrected                                 */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Hydrogen Ladder Corrected' },
    {
      kind: 'para',
      text: 'The corrected constant is more than a decimal-point affair: it opens a spectroscopic window on the nucleus itself. Isotopes share the same electron-and-proton chemistry but not the same nuclear mass, so each isotope carries its own reduced mass and its own Rydberg constant. Deuterium, the heavy hydrogen whose deuteron weighs 1.999 times the proton, pushes μ/mₑ up to 0.999728 and R_D up with it — so every deuterium line sits at a slightly shorter wavelength than its hydrogen twin. The Illustration below recomputes the corrected register end to end from the CODATA spine, exactly the way the engine does it before this lesson ships.',
    },
    {
      kind: 'example',
      title: 'Illustration — recomputing R_H from the CODATA spine',
      steps: [
        'Start at the spine: R_inf = 10973731.568160 m⁻¹, the Rydberg constant for an infinitely heavy nucleus, straight from the CODATA-2018 tables.',
        'Form the mass ratio: mₚ/(mₑ + mₚ) = 0.99945568 — the proton drags the reduced mass 544 parts per million below the electron mass.',
        'Multiply: R_H = R_inf × mₚ/(mₑ + mₚ) = 10967758.34 m⁻¹ — the register value, recomputed to two decimals.',
        'Convert to energy: E_H = hcR_H = 13.598287 eV, against the bare 13.605693 eV — the true ionization energy of hydrogen.',
        'Run the ladder: E₂ = E_H/4 = 3.399572 eV and E₃ = E_H/9 = 1.510921 eV — every rung corrected by the same one factor.',
      ],
      answer: 'R_H = 10967758.34 m⁻¹; E_H = 13.598287 eV; E₂ = 3.399572 eV; E₃ = 1.510921 eV.',
    },
    {
      kind: 'equation',
      latex: '\\frac{1}{\\lambda} = R\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = \\frac{5\\,R}{36}',
      note: 'Balmer-alpha: the factor 5R/36 converts a Rydberg constant into the red n = 3 → 2 line. Put in R_H and you get hydrogen; put in R_D and you get deuterium — same formula, two masses.',
    },
    {
      kind: 'para',
      text: 'Put the numbers in. For hydrogen the corrected constant gives λ_Ha = 36/(5 R_H) = 656.4696 nm; for deuterium the heavier nucleus gives λ_Da = 656.2910 nm — a full 1.786 Å toward shorter wavelength, engine-recomputed through the deuteron mass on the CODATA spine. One ångström is a whisper: the shift is one part in 3676 of the wavelength, far below any resolving power the unaided eye owns, yet trivially visible to a grating spectrograph. Figure 4 lays the doublet out on a wavelength ruler — two red workhorse lines and the 1.786 Å gap that betrays the extra neutron.',
    },
    { kind: 'figure', caption: 'Figure 4 — the Balmer-alpha doublet on a wavelength ruler. The hydrogen line stands at 656.4696 nm and the deuterium line at 656.2910 nm; the red double arrow spans their separation of 1.786 Å, about one part in 3676 of the wavelength. Deuterium sits at the shorter wavelength because its heavier nucleus raises the reduced mass — the reduced-mass correction wearing its most famous clothes.', svg: figBalmerDoublet },
    {
      kind: 'para',
      text: 'The gap in Figure 4 is the astronomer’s deuterium fingerprint. Stars, nebulae and the interstellar medium all shine in Balmer-alpha, and any deuterium present puts a faint companion line exactly 1.786 Å toward shorter wavelength — no other isotope lands there, and nothing inside the hydrogen atom itself can mimic the offset. Measuring how much companion light exists is how the deuterium abundance of the early universe is weighed from quasar spectra, one of the sharpest checks primordial nucleosynthesis owns. All of it rides on the correction of the previous section: a number worth 544 parts per million in hydrogen becomes a decisive 1.786 Å the moment the nucleus doubles.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Deuterium was found in this gap',
      text: 'Harold Urey announced deuterium in 1932 after distilling liquid hydrogen and photographing its Balmer series: faint companion lines sat a fraction of an ångström from the hydrogen lines, at offsets the reduced-mass calculation predicted in advance. The isotope shift of this section is that same physics, and the Nobel committee agreed in 1934 that it was enough. The examination moral is older still: a two-body correction too small for most instruments can be the sharpest fingerprint a nucleus owns.',
    },

    /* ---------------------------------------------------------------- */
    /* 6 — The Angular Momentum Census So Far                            */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angular Momentum Census So Far' },
    {
      kind: 'para',
      text: 'The census is worth taking stock of, because everything the rest of the chapter does grows from it. We own the separated wavefunction R Θ Φ and the three one-variable equations that build it; we own the two separation constants, now understood as the eigenvalues m ħ and l(l+1) ħ² of the Lz and L² operators; we own the vector geometry — the square-root length, the cones, the magic angles; and we own the reduced-mass correction that makes every hydrogenic number honest. What we do not yet own are the radial functions and the orbital shapes — the business of lessons 4.3 through 4.6. Table 2 tallies the angular census the lesson can already compute.',
    },
    {
      kind: 'table',
      caption: 'Table 2 — the angular-momentum census: lengths, projection menus and state counts per l. Every entry is engine-recomputed from the eigenvalue laws of Section 3.',
      head: ['l', '|L| in ħ', 'm runs over', 'states 2l+1', 'the Lz ladder in ħ'],
      rows: [
        ['0', '0', '0', '1', '0'],
        ['1', '1.414214', '−1, 0, +1', '3', '−ħ, 0, ħ'],
        ['2', '2.449490', '−2, −1, 0, +1, +2', '5', '−2ħ, −ħ, 0, ħ, 2ħ'],
        ['3', '3.464102', '−3, −2, −1, 0, +1, +2, +3', '7', '−3ħ up to 3ħ in steps of ħ'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as a menu traded between length and direction. The length grows as the square root of l(l+1) — faster than l, slower than l + 1 — while the projection menu adds two rungs per row: an l of 1 buys three tilts, an l of 3 buys seven. But the largest projection always stays short of the full length: even the top rung m = l leaves the vector tilted at arccos(l/√(l(l+1))) from the axis — 30.00° for l = 3, engine-verified — never vertical. The no-polar-vertical law of the theorem callout never sleeps, whatever l you buy.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this sits on the syllabus',
      text: 'GATE CY 2026 writes its Structure line verbatim: “Rotational motion: Angular momentum operators, Rigid rotor. Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function. Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.” This lesson owns the separation machinery and the eigenvalues behind “angular momentum operators” and “atomic orbitals.” CSIR-NET chemical sciences prices the same census verbatim: “exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.” Expect numericals on the reduced-mass register — positronium and muonic atoms are standard fare — and on L² and Lz eigenvalue pairs.',
    },
    {
      kind: 'formula',
      name: 'The reduced mass',
      latex: '\\mu = \\frac{m_e\\,m_p}{m_e + m_p}',
      note: 'hydrogen: μ/mₑ = 0.999456; deuterium: 0.999728; positronium: μ = mₑ/2; muonic hydrogen: μ/mₑ = 185.840835.',
    },
    {
      kind: 'formula',
      name: 'The corrected Rydberg register',
      latex: 'R_H = R_\\infty\\,\\frac{\\mu}{m_e}, \\qquad E_H = h c\\,R_H',
      note: 'R_H = 10967758.34 m⁻¹ and E_H = 13.598287 eV — the hydrogen ionization energy, against the bare 10973731.568160 m⁻¹ and 13.605693 eV.',
    },
    {
      kind: 'formula',
      name: 'The angular-momentum eigenvalues',
      latex: '\\hat{L}^2\\psi = l(l+1)\\,\\hbar^2\\,\\psi, \\qquad \\hat{L}_z\\psi = m\\,\\hbar\\,\\psi',
      note: '|L| = √(l(l+1)) ħ: 1.414214, 2.449490, 3.464102 ħ for l = 1, 2, 3; Lz = m ħ with m from −l to +l.',
    },
    {
      kind: 'formula',
      name: 'The magic angle',
      latex: '\\cos\\alpha = \\frac{m}{\\sqrt{l(l+1)}}',
      note: 'l = 1, m = 1 gives α = 45.00°; the family gains its 54.7356° member in the cone geometry of lesson 4.6.',
    },

    /* ---------------------------------------------------------------- */
    /* 7 — Quiz                                                          */
    /* ---------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Checkpoint — the spherical separation',
      items: [
        {
          q: 'The product ansatz ψ = R(r)Θ(θ)Φ(φ) is legitimate for the hydrogen atom because:',
          options: [
            'the Coulomb potential is central, the symmetry licenses the guess, and the substitution verifies it',
            'any three-dimensional wavefunction factorizes into one-variable functions',
            'the singularity of the potential at the origin forces the factorization',
            'the electron moves slowly enough that the three coordinates decouple dynamically',
            'the boundary conditions at infinity impose the factorization',
          ],
          answer: 0,
          explain: 'Separation is licensed by the spherical symmetry of V(r) — the potential depends on r alone — and the substitution then verifies the license, which is exactly what option 0 states. Option 1 is false: a general three-dimensional wave does not factorize into one-variable pieces. Option 2 blames the origin singularity, a radial issue with no bearing on the ansatz; option 3 invents slow-motion dynamics that play no role; option 4 invents boundary pressure at infinity. Symmetry is the only honest license.',
        },
        {
          q: 'Single-valuedness of the azimuthal factor Φ(φ) = exp(imφ) under φ → φ + 2π forces:',
          options: [
            'm to be a half-integer',
            'm to be an integer: m = 0, ±1, ±2, …',
            'l to be an integer',
            'the azimuthal normalization constant to be 1/√(2π)',
            'm to equal l for every state',
          ],
          answer: 1,
          explain: 'The demand Φ(φ + 2π) = Φ(φ) reads exp(im·2π) = 1, which holds exactly when m is an integer — the engine witness: m = 3 closes the loop, m = 0.5 misses by the full factor 2. Option 1 states that result. Half-integers fail the loop (option 0); l is quantized by pole regularity, a separate argument (option 2); the 1/√(2π) constant is normalization, not quantization (option 3); and m = l holds only at the top rung (option 4).',
        },
        {
          q: 'For l = 2, the magnitude |L| of the orbital angular momentum is:',
          options: [
            '2ħ, the Bohr-model guess',
            '√2 ħ',
            '√6 ħ = 2.449490 ħ',
            '√12 ħ = 3.464102 ħ',
            '6ħ, the eigenvalue before rooting',
          ],
          answer: 2,
          explain: 'The length law is |L| = √(l(l+1)) ħ, so l = 2 gives √6 ħ = 2.449490 ħ — engine-recomputed. Option 0 quotes the linear ladder of the old quantum theory, which the separation constants corrected; option 1 is the l = 1 length (√2 ħ = 1.414214 ħ); option 3 is the l = 3 length (√12 ħ = 3.464102 ħ); and option 4 quotes l(l+1) itself — an eigenvalue of L², not a length. Square-rooting the eigenvalue is the move.',
        },
        {
          q: 'Positronium — an electron and a positron — has ground-state binding energy:',
          options: [
            '13.605693 eV, the same as the bare hydrogen value',
            '13.598287 eV, slightly below hydrogen',
            '27.211386 eV, twice the bare value',
            '3.401423 eV, a quarter of the bare value',
            '6.802847 eV, exactly half the bare value',
          ],
          answer: 4,
          explain: 'Equal masses give μ = mₑ/2 exactly, and the ladder scales by μ/mₑ: E₁ = 13.605693/2 = 6.802847 eV — engine-recomputed. Option 1 is hydrogen after the proton correction (μ/mₑ = 0.999456), not positronium; option 2 doubles where the rule halves; option 3 quarters as if μ/mₑ = 1/4; and option 0 ignores the partner mass entirely. The partner mass is everything: μ, not mₑ, enters the ladder.',
        },
        {
          q: 'For l = 1, m = 1, the angle between the L vector and the z-axis is:',
          options: [
            '0° — the vector stands parallel to the axis',
            '30.00° — the l = 3 top-rung tilt',
            '45.00°, from cos α = m/√(l(l+1)) = 0.707107',
            '54.7356°, the other magic angle',
            '90.00° — the vector lies in the equatorial plane',
          ],
          answer: 2,
          explain: 'cos α = Lz/|L| = 1/√2 = 0.707107, so α = 45.00° — engine-verified. Option 0 is forbidden physics: m never reaches |L|, so the vector can never stand parallel to the axis. Option 1 quotes the l = 3 top-rung tilt arccos(0.866025) = 30.00°; option 3 is the 54.7356° member of the magic-angle family, which belongs to the cones of lesson 4.6; and option 4 is the m = 0 rung, not m = 1.',
        },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 8 — Exercises                                                     */
    /* ---------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the spherical separation register',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Mass ratio: from the CODATA masses mₑ = 9.1093837015e-31 kg and mₚ = 1.67262192369e-27 kg, compute μ = mₑmₚ/(mₑ + mₚ), state μ/mₑ to six decimals, and say how far below the electron mass it sits in parts per million.',
              solution: [
                'Sol. Split: μ/mₑ = mₚ/(mₑ + mₚ) = 1.67262192369e-27/(1.67262192369e-27 + 9.1093837015e-31).',
                'Divide: the ratio is 0.99945568, quoted 0.999456 to six decimals — the pinned red_ratio.',
                'Read the deficit: 1 − 0.999456 = 0.000544, so the reduced mass sits 544 parts per million below the electron mass.',
              ],
              answer: 'μ/mₑ = 0.999456 — the reduced mass sits 544 ppm below mₑ.',
            },
            {
              q: 'Length law: compute the orbital angular momentum magnitude |L| for l = 1, 2 and 3 in units of ħ, and say by how much the l = 1 result exceeds the Bohr-model guess L = ħ.',
              solution: [
                'Sol. Root the eigenvalue: |L| = √(l(l+1)) ħ, from L²ψ = l(l+1) ħ² ψ.',
                'Evaluate: l = 1 gives √2 ħ = 1.414214 ħ; l = 2 gives √6 ħ = 2.449490 ħ; l = 3 gives √12 ħ = 3.464102 ħ.',
                'Exceed: 1.414214/1 − 1 = 0.414, so the l = 1 length exceeds the Bohr ħ by 41.4 percent — the square-root law is one of the great corrections of quantum mechanics.',
              ],
              answer: '1.414214 ħ, 2.449490 ħ, 3.464102 ħ; the l = 1 length beats the Bohr ħ by 41.4 percent.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Ionization energy: from R_H = 10967758.34 m⁻¹ compute E_H = hcR_H in eV (hc = 1.239841984e-6 eV·m), state it against the bare 13.605693 eV, and name what E_H is physically.',
              solution: [
                'Sol. Multiply: E_H = hcR_H = 1.239841984e-6 × 10967758.34 = 13.598287 eV.',
                'Compare: the bare hcR_inf = 13.605693 eV sits 0.007406 eV higher — the correction is worth 544 parts per million.',
                'Name it: E_H = 13.598287 eV is the ionization energy of hydrogen, the corrected ground-state binding that experiments actually measure.',
              ],
              answer: 'E_H = 13.598287 eV — the hydrogen ionization energy, 0.007406 eV below the bare 13.605693 eV.',
            },
            {
              q: 'Ladder rungs: compute E₂ and E₃ of the corrected hydrogen ladder from E_H = 13.598287 eV, then give the n = 2 → n = 1 emission gap in eV.',
              solution: [
                'Sol. Divide: E₂ = 13.598287/4 = 3.399572 eV and E₃ = 13.598287/9 = 1.510921 eV.',
                'Gap: the 2→1 emission carries E_H × (1 − 1/4) = 13.598287 × 0.75 = 10.198715 eV.',
                'Read: the rungs close upward as 1/n² — the hydrogen ladder contracts as it climbs, the opposite of the spreading n² box ladder of chapter 3.',
              ],
              answer: 'E₂ = 3.399572 eV; E₃ = 1.510921 eV; 2→1 gap = 10.198715 eV.',
            },
            {
              q: 'Round wave: state Y₀₀ to eight decimals, verify its normalization by squaring and integrating over the full sphere, and explain why it deserves the name perfectly round.',
              solution: [
                'Sol. Value: Y₀₀ = 1/√(4π) = 0.28209479, engine-recomputed.',
                'Normalize: |Y₀₀|² × 4π = (1/4π) × 4π = 1 — the integral over the sphere closes at unity.',
                'Read: Y₀₀ depends on neither θ nor φ, so the angular probability density is the same in every direction — the round wave on which every hydrogen expansion begins.',
              ],
              answer: 'Y₀₀ = 0.28209479; its square times 4π gives 1 — direction-independent, perfectly round.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Azimuthal normalization: show that Φ(φ) = exp(imφ)/√(2π) is normalized for every integer m, quote the constant to eight decimals, and connect the result to the single-valuedness argument.',
              solution: [
                'Sol. Integrate: |Φ|² integrated over 0 to 2π gives (1/2π) × 2π = 1, since |exp(imφ)|² = 1 for every φ.',
                'Quote: 1/√(2π) = 0.39894228 — one constant shared by every m, engine-recomputed.',
                'Connect: the same exponential whose single-valuedness forced m to be an integer now normalizes with one shared constant — quantization first, normalization a free ride.',
              ],
              answer: 'norm = 1 for every integer m; the shared constant is 1/√(2π) = 0.39894228.',
            },
            {
              q: 'Magic angles: compute the tilt angles of the L vector for l = 1 with m = 1, 0 and −1, from cos α = m/√(l(l+1)), and state which rung is the mirror of which.',
              solution: [
                'Sol. Load the length: |L| = √2 ħ = 1.414214 ħ, with Lz = m ħ per rung.',
                'm = 1: cos α = 1/√2 = 0.707107, so α = 45.00° — the magic angle, engine-verified.',
                'm = 0: cos α = 0, so α = 90.00° — the equatorial rung.',
                'm = −1: cos α = −0.707107, so α = 135.00° — the mirror of the m = 1 tilt about the equatorial plane.',
              ],
              answer: '45.00°, 90.00°, 135.00° for m = 1, 0, −1; the m = −1 rung mirrors m = +1.',
            },
            {
              q: 'Y₁₀ forensics: quote the prefactor of Y₁₀ = √(3/4π) × cos θ to eight decimals, evaluate Y₁₀ at θ = 0 and at θ = 90°, and say where its angular node sits.',
              solution: [
                'Sol. Prefactor: √(3/(4π)) = 0.48860251, engine-recomputed.',
                'Evaluate: at θ = 0 the cosine is 1, so Y₁₀ = 0.48860251 — the maximum along +z; at θ = 90° the cosine is 0, so Y₁₀ = 0.',
                'Node: the entire equatorial plane is a nodal plane — the wave flips sign through it, giving l = 1 its single angular node.',
              ],
              answer: 'prefactor 0.48860251; Y₁₀(0°) = 0.48860251, Y₁₀(90°) = 0; the equatorial plane is the node.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Lz census: for l = 1 list the allowed Lz rungs, compute Lz/|L| for the top rung, state all three tilt angles, and name the law that stops the vector from standing vertical.',
              solution: [
                'Sol. Rungs: Lz = ħ, 0, −ħ for m = 1, 0, −1 — three projections of one length |L| = 1.414214 ħ.',
                'Ratio: for the top rung, Lz/|L| = 1/√2 = 0.707107, so the tilt is 45.00° from the z-axis.',
                'Angles: the family is 45.00°, 90.00°, 135.00° — one length, three cones.',
                'Law: m ≤ l < √(l(l+1)) — the projection can never equal the length, so no rung is ever vertical.',
              ],
              answer: 'rungs ħ, 0, −ħ; ratio 0.707107; tilts 45.00°/90.00°/135.00°; the no-polar-vertical law.',
              figures: [
                {
                  caption: 'Sol. geometry — the l = 1 Lz ladder: |L| = 1.414214 ħ from the origin to the top rung, with the three m rungs one ħ apart.',
                  svg: sfConeLadder,
                },
              ],
            },
            {
              q: 'Positronium register: positronium has μ = mₑ/2 exactly. Compute its ground binding energy and its Bohr radius, and compare both with the corrected hydrogen values.',
              solution: [
                'Sol. Energy: E₁ = E_inf × (μ/mₑ) = 13.605693/2 = 6.802847 eV — engine-recomputed.',
                'Radius: a = a₀ × mₑ/μ = 2a₀ = 1.0583544 Å.',
                'Compare: hydrogen keeps 99.9456 percent of the bare binding at a = 0.5294654 Å; positronium keeps 50.0000 percent and doubles the orbit — the loosest bound Coulomb pair in the register.',
              ],
              answer: 'E₁ = 6.802847 eV and a = 1.0583544 Å — the halved ladder at the doubled radius.',
            },
            {
              q: 'Isotope shift: using λ_Ha = 656.4696 nm and λ_Da = 656.2910 nm, compute the H–D shift in Å, express it as one part in N of the wavelength, and name the nuclear property that causes it.',
              solution: [
                'Sol. Difference: 656.4696 − 656.2910 = 0.1786 nm = 1.786 Å.',
                'Ratio: 656.4696/0.178585 = 3676, so the shift is one part in 3676 of the wavelength — tiny, but grating-visible.',
                'Cause: deuterium carries a heavier nucleus — the deuteron, 1.999 times the proton — so μ/mₑ rises from 0.999456 to 0.999728, R rises with it, and the D line lands at the shorter wavelength.',
              ],
              answer: 'shift = 1.786 Å, one part in 3676; the heavier deuteron raises μ and R_D.',
              figures: [
                {
                  caption: 'Sol. doublet — the H and D Balmer-alpha lines with the 1.786 Å gap arrowed between them.',
                  svg: sfHdZoom,
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Muonic hydrogen: with m_mu = 1.883531627e-28 kg, compute μ/mₑ, the ground binding energy, and the radius of the muon orbit. State what the tiny orbit enables physically.',
              solution: [
                'Sol. Reduced mass: μ = m_mu mₚ/(m_mu + mₚ), so μ/mₑ = 185.840835 — engine-recomputed from the CODATA masses.',
                'Energy: E₁ = E_inf × 185.840835 = 13.605693 × 185.840835 = 2528.5 eV.',
                'Radius: a = a₀ × mₑ/μ = 52.9177 pm/185.840835 = 0.285 pm — 185.8 times tighter than the Bohr radius.',
                'Physics: the orbit sits deep inside the electron cloud, probes the proton’s own size, and drags nuclei close enough to touch — the seed of muon-catalyzed fusion.',
              ],
              answer: 'μ/mₑ = 185.840835; E₁ = 2528.5 eV; a = 0.285 pm — the muon-catalyzed fusion seed.',
              figures: [
                {
                  caption: 'Sol. scale — the muonic orbit a = 0.285 pm against the Bohr radius a₀ = 52.9177 pm, 185.8 times smaller.',
                  svg: sfMuonScale,
                },
              ],
            },
            {
              q: 'Top-rung honesty: for l = 2 list the m menu, compute |L|, compute the minimum tilt angle arccos(m_max/|L|), and state the mirror rung’s angle.',
              solution: [
                'Sol. Menu: m = −2, −1, 0, +1, +2 — five projections, 2l + 1 = 5.',
                'Length: |L| = √6 ħ = 2.449490 ħ, engine-recomputed.',
                'Ratio: m_max/|L| = 2/√6 = 0.816497, so the minimum tilt is arccos(0.816497) = 35.2644°.',
                'Mirror: the m = −2 rung sits at 180 − 35.2644 = 144.7356° — even the extremes never stand vertical.',
              ],
              answer: 'five rungs; |L| = 2.449490 ħ; minimum tilt 35.2644°, mirror at 144.7356°.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Register forensics: starting from the bare spine — R_inf = 10973731.568160 m⁻¹, mₑ and mₚ from CODATA — reproduce μ/mₑ, R_H, E_H and E₂, then derive the Balmer-alpha wavelength from the 3→2 gap.',
              solution: [
                'Sol. Ratio: μ/mₑ = mₚ/(mₑ + mₚ) = 0.99945568 — 544 parts per million below the electron.',
                'Rydberg: R_H = R_inf × mₚ/(mₑ + mₚ) = 10967758.34 m⁻¹.',
                'Energies: E_H = hcR_H = 13.598287 eV; E₂ = 3.399572 eV; E₃ = 1.510921 eV.',
                'Balmer-alpha: the 3→2 gap is E_H × (1/4 − 1/9) = 1.888651 eV, so λ = 1239.841984/1.888651 = 656.4696 nm — the register line, engine-cross-checked against 36/(5 R_H).',
              ],
              answer: 'μ/mₑ = 0.999456; R_H = 10967758.34 m⁻¹; E_H = 13.598287 eV; λ(3→2) = 656.4696 nm.',
            },
            {
              q: 'Exotic-atom design: rank hydrogen, deuterium, positronium and muonic hydrogen by ground binding energy, quote each E₁ from the register, and explain in one line why the ranking is not the mass ranking of the nuclei.',
              solution: [
                'Sol. Quote: hydrogen 13.598287 eV; deuterium 13.601987 eV; positronium 6.802847 eV; muonic hydrogen 2528.5 eV.',
                'Rank: muonic hydrogen ≫ deuterium > hydrogen ≫ positronium.',
                'Explain: binding scales with the reduced mass μ, not with the nuclear mass — μ hugs the lighter partner, so the proton and deuteron barely differ while equal-mass positronium halves and the muonic pair explodes.',
              ],
              answer: 'muonic H 2528.5 > D 13.601987 > H 13.598287 > Ps 6.802847 eV — μ, not the nuclear mass, sets the rung.',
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
      text: 'One bridge closes the lesson. The separation constants m and l(l+1) began as bookkeeping for a factorized guess; they end as the quantum numbers of rotation itself — the labels that every orbital, every spectral line and every selection rule of atomic physics will carry from here on. The reduced mass turned the same trick on the nucleus: one factor, 544 parts per million, and the whole hydrogenic register — energies, radii, wavelengths, exotic atoms — bends in unison. The exercises above made the register concrete, and every number in them was recomputed by the engine from the CODATA spine before you read it. Where the box of chapter 3 quantized by walls, the atom quantizes by symmetry; the next lesson turns that symmetry loose on the full orbital census.',
    },

    /* --- BLOCKS GROWTH MARKER: content grows above this line --- */
  ],
}
