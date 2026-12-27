import type { Chapter, Lesson } from '../../../types'

/**
 * Quantum Chemistry — chapter 4 "The Hydrogen Atom's Orbitals" — COMPLETE
 * 6-of-6 (EXAM-GAP LANE RUN 54, 2026-12-27 — the RUN 53 debt paid in full;
 * the ALL-SUBJECTS rotation slot 10's chemistry visit closes whole; the
 * STATE-time chemistry-lane collision check was NEGATIVE — the chemistry
 * lane rides physical-chemistry ch.9 per its RUN 26 pointer). Seats
 * A/D/E/F landed green in RUN 53 (engines v-qchem401 1040/0, v-qchem404
 * 80/0, v-qchem405 66/0, v-qchem406 79/0); seats B 'The Orbital Census'
 * (6,901 words, engine 1324/0) and C 'The Node Arithmetic' (8,091 words,
 * engine 79/0) landed green in RUN 54 — B first-try, C via the run-2
 * relaunch (part-only agent + orchestrator-built engine v-qchem403). The
 * RUN 53 prereq prunes are restored: 4.4 -> [qchem-orbital-census,
 * qchem-commutator-pair]; 4.5 -> [qchem-node-arithmetic]; 4.6 ->
 * [qchem-node-arithmetic, qchem-spherical-separation]. Helpers are
 * letter-disjoint per seat (cA..., qchemB..., qchemC..., qchemD...,
 * qchemE..., qchemF...).
 *
 * THE PIN REGISTER: docs/research/qchem-ch04-wip/pin_check_qchem4.py
 * (273/273 GREEN, run BEFORE any prose, from the NIST CODATA-2018 spine).
 * Pinned census this chapter: the reduced-mass craft (mu/m_e 0.999456,
 * R_H 10967758.34 m-1, E_H 13.598287 eV vs the bare 13.605693, the
 * positronium 6.802847 eV, the H-D Balmer-alpha shift 1.786 A, the muonic
 * atom 2528.5 eV at a = 0.285 pm); the orbital census (n^2 = 1/4/9/16,
 * 2n^2 = 2/8/18/32, 2l+1 = 1/3/5/7, the photon lines Lyman-alpha
 * 121.5684 nm and H-alpha 656.4696 nm, the four series limits
 * 91.176/364.705/820.6/1458.8 nm, He+ 54.422772 eV at 30.376 nm, Li2+
 * 122.4512 eV, the Boltzmann 4.037e-173 at 298.15 K, the selection
 * witnesses 1/sqrt(3) = 0.57735027 vs 0); the node arithmetic (the
 * ten-row node census, the 3s roots (9 -/+ 3 sqrt(3))/2 = 1.901924a and
 * 7.098076a, the <r> ladder 1.5..24a, the virial split
 * -27.211386/+13.605693 eV, the spherical-cap probabilities
 * 0.32332358/0.23810331/0.43857311/0.08030140, the 2p sphere integral
 * 0.371163, the rms 1.732051a/5.477226a); the spin register (|S| =
 * 0.86602540 hbar at 54.7356 deg, mu_B = 5.788382e-05 eV/T, the Larmor
 * 28.024951 GHz, the Boltzmann 0.995499 at 1 T, the normal Zeeman spacing
 * 5.788382e-05 eV, the 2p fine-structure split 45.283 ueV = 10.949 GHz
 * against the measured 10.97); the radial-function census (six explicit
 * R_nl functions Simpson-normalized to 1, nucleus amplitudes
 * 2/0.70710678/0.38490018 with ratios 0.35355339/0.19245009, the 2s twin
 * peaks 3 -/+ sqrt(5) = 0.763932/5.236068, the circular law 4/9/16, the
 * 3s triple 0.74/4.1859/13.074, the decay witnesses e^-1/e^-2, the
 * penetration contrast 6a/5a); the angular shelf (the prefactors
 * 0.28209479/0.48860251/0.34549415/0.31539157/0.54627422, the d_z2 cones
 * 54.7356/125.2644 deg, the lobe 0.63078313 and belt -0.31539157 with the
 * ratio -0.5, the Simpson orthonormality census, the l = 2 vector fan
 * 35.2644/65.9052/90 deg, the l = 3 echo 54.7356 at m = ±2 with the
 * ceiling 3/sqrt(12) = 0.866025, the methane shortfall 109.4712 - 90 =
 * 19.4712 deg priced to ch.6's hybridization door).
 * Quiz keys pairwise distinct across the whole book and library-fresh
 * (probed FREE vs the LIVE 800-key bank). STUDY-NEVER-REPRODUCE:
 * everything below is OUR OWN arithmetic on the pinned registers.
 * ================================================================== */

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

/* ==================================================================
 * seat B — lesson 4.2 "The Orbital Census"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). Prereqs: lesson 4.1
 * 'qchem-spherical-separation' (the separated R/Theta/Phi equations)
 * and the lane's Bohr seed 'qchem-bohrs-chemical-seed'. The GATE CY
 * 2026 syllabus prices this seat's lines verbatim — 'Hydrogen and
 * hydrogen-like atoms: atomic orbitals; radial distribution function'
 * — and CSIR-NET prices 'including shapes of atomic orbitals'. This
 * lesson is the chapter's census seat: the three quantum numbers read
 * off the separated solution, the n-squared orbital census, the
 * reduced energy ladder, the photon lines and the four series limits,
 * the Z-squared hydrogenic-ion law, the delta-l selection rule priced
 * from the cos-theta matrix elements, and the thermal honesty of the
 * Boltzmann population at room temperature.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch04-wip/pin_check_qchem4.py (the SEAT-B R42
 * register) and is recomputed by the engine
 * docs/research/qchem-ch04-wip/v-qchem402.ts. Official ground that
 * fires the register: the GATE CY 2026 syllabus 'Structure' lines
 * (re-verified verbatim), the CSIR-NET chemical-sciences syllabus, the
 * NIST CODATA-2018 constants spine, and OpenStax University Physics
 * vol. 3 sec. 8.2/8.3. LAW: ENGINE WINS OVER PROSE — no number outside
 * the register and the engine's own recomputed witnesses.
 * STUDY-NEVER-REPRODUCE absolute: every figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 *
 * STAGED SAVES: identity + section 1 -> figures -> sections 2-4 ->
 * sections 5-7 -> quiz -> exercises, engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* the forbidden hues, never the retired set) + font                   */
/* ------------------------------------------------------------------ */
const qchemBC = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, axes, ghost lines
  green: '#16a34a', // green — structure strokes, shell rows
  teal: '#0d9488', // teal — secondary accents, ion columns
  amber: '#d97706', // amber — connectors, ticks, markers
  orange: '#ea580c', // orange — highlights, key values
  red: '#dc2626', // red — forbidden channels, dead lines
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — separators, glow fills
  mint: '#5eead4', // mint — faint grids, guide lines
  white: '#ffffff',
}
const qchemBF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const qchemBR = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemB SVG helpers (plain text only — no dollar signs, no TeX,      */
/* minus is U+2212, superscripts are Unicode, no carets, no backslash) */
/* ------------------------------------------------------------------ */
const qchemBTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = qchemBC.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${qchemBC.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${qchemBR(x)}" y="${qchemBR(y)}" font-family="${qchemBF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemBLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = qchemBC.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${qchemBR(x1)}" y1="${qchemBR(y1)}" x2="${qchemBR(x2)}" y2="${qchemBR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemBDot = (x: number, y: number, color = qchemBC.ink, r = 3.5): string =>
  `<circle cx="${qchemBR(x)}" cy="${qchemBR(y)}" r="${r}" fill="${color}"/>`

const qchemBRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${qchemBR(x)}" y="${qchemBR(y)}" width="${qchemBR(w)}" height="${qchemBR(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemBEll = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, sw = 1.8, dash = ''): string =>
  `<ellipse cx="${qchemBR(cx)}" cy="${qchemBR(cy)}" rx="${qchemBR(rx)}" ry="${qchemBR(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemBArrow = (x1: number, y1: number, x2: number, y2: number, color = qchemBC.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemBLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${qchemBR(x2)},${qchemBR(y2)} ${qchemBR(bx + px * 4.5)},${qchemBR(by + py * 4.5)} ${qchemBR(bx - px * 4.5)},${qchemBR(by - py * 4.5)}" fill="${color}"/>`
}

const qchemBPoly = (pts: [number, number][], color = qchemBC.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${qchemBR(p[0])},${qchemBR(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemBPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${qchemBR(x)}" y="${qchemBR(y)}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${qchemBC.amberPanel}" stroke="${qchemBC.ink}" stroke-width="1.5"/>` + qchemBTxt(cx, y + size + 4, s, size, qchemBC.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the orbital census tree: n rows, subshell chips, counts */
const qchemBFig1 = (): string => {
  const p: string[] = []
  const rows: { n: number; y: number; chips: { label: string; mult: number }[] }[] = [
    { n: 1, y: 104, chips: [{ label: '1s', mult: 1 }] },
    { n: 2, y: 190, chips: [{ label: '2s', mult: 1 }, { label: '2p', mult: 3 }] },
    { n: 3, y: 276, chips: [{ label: '3s', mult: 1 }, { label: '3p', mult: 3 }, { label: '3d', mult: 5 }] },
    { n: 4, y: 362, chips: [{ label: '4s', mult: 1 }, { label: '4p', mult: 3 }, { label: '4d', mult: 5 }, { label: '4f', mult: 7 }] },
  ]
  for (const row of rows) {
    // faint row separator
    p.push(qchemBLine(30, row.y + 42, 650, row.y + 42, qchemBC.mint, 1.2, '4 5'))
    // the shell chip
    p.push(qchemBRect(40, row.y - 20, 78, 40, qchemBC.orangePanel, qchemBC.amber, 2))
    p.push(qchemBTxt(79, row.y + 5, `n = ${row.n}`, 14, qchemBC.ink, 'middle', '700'))
    // spine to the subshell chips
    p.push(qchemBLine(118, row.y, 138, row.y, qchemBC.mid, 1.8))
    // subshell chips
    let cx = 146
    for (const chip of row.chips) {
      const w = 76
      p.push(qchemBRect(cx, row.y - 19, w, 38, qchemBC.amberPanel, qchemBC.ink, 1.8))
      p.push(qchemBTxt(cx + w / 2, row.y - 2, chip.label, 14, qchemBC.ink, 'middle', '700'))
      p.push(qchemBTxt(cx + w / 2, row.y + 14, `${chip.mult} orbital${chip.mult > 1 ? 's' : ''}`, 9.5, qchemBC.tealInk, 'middle', '600'))
      cx += w + 14
    }
    // the shell census at the right
    const orb = row.chips.reduce((a, b) => a + b.mult, 0)
    p.push(qchemBLine(cx + 4, row.y, 556, row.y, qchemBC.mid, 1.4, '3 4'))
    p.push(qchemBTxt(560, row.y - 4, `n² = ${orb} orbitals`, 12.5, qchemBC.orange, 'start', '700'))
    p.push(qchemBTxt(560, row.y + 14, `2n² = ${2 * orb} with spin`, 11, qchemBC.tealInk, 'start', '700'))
  }
  p.push(qchemBTxt(79, 58, 'shell', 11, qchemBC.mid, 'middle', '700'))
  p.push(qchemBTxt(300, 58, 'the subshells, named by the letters s p d f', 11, qchemBC.mid, 'middle', '700'))
  p.push(qchemBTxt(598, 58, 'the census', 11, qchemBC.mid, 'middle', '700'))
  p.push(qchemBPill(340, 420, 'the census: n² orbitals per shell — 1, 4, 9, 16 — and 2n² electron states with spin', 12))
  return qchemBSvg(680, 444, 'The orbital census tree: four shell rows for n equal to 1, 2, 3 and 4, each listing its subshell chips 1s; 2s and 2p; 3s, 3p and 3d; 4s, 4p, 4d and 4f, with per-subshell orbital counts 1, 3, 5 and 7 and the shell totals n-squared equal to 1, 4, 9 and 16 orbitals, doubled to 2, 8, 18 and 32 electron states when spin is counted.', p)
}

/* Fig F2 — the energy ladder with the four rungs and the two lines */
const qchemBFig2 = (): string => {
  const p: string[] = []
  const y0 = 56 // E = 0
  const depth1 = 320 // px for 13.598287 eV of binding
  const yE = (ev: number): number => y0 + (depth1 * ev) / 13.598287
  const y1 = yE(13.598287), y2 = yE(3.399572), y3 = yE(1.510921), y4 = yE(0.849893)
  // continuum
  p.push(qchemBLine(56, y0, 640, y0, qchemBC.mid, 1.8, '7 5'))
  p.push(qchemBTxt(640, y0 - 10, 'E = 0 — the continuum (n → ∞)', 11.5, qchemBC.mid, 'end', '700'))
  // rungs
  const rung = (y: number, w: number, color: string): string =>
    qchemBLine(80, y, 80 + w, y, color, 3.2)
  p.push(rung(y1, 250, qchemBC.green))
  p.push(rung(y2, 250, qchemBC.green))
  p.push(rung(y3, 250, qchemBC.green))
  p.push(rung(y4, 250, qchemBC.green))
  // shell tags at the left of each rung
  p.push(qchemBTxt(72, y1 + 4, 'n = 1', 12.5, qchemBC.ink, 'end', '700'))
  p.push(qchemBTxt(72, y2 + 4, 'n = 2', 12.5, qchemBC.ink, 'end', '700'))
  p.push(qchemBTxt(72, y3 + 4, 'n = 3', 12.5, qchemBC.ink, 'end', '700'))
  p.push(qchemBTxt(72, y4 + 4, 'n = 4', 12.5, qchemBC.ink, 'end', '700'))
  // energy labels at the right of each rung (staggered for the crowded top)
  p.push(qchemBTxt(342, y1 + 4, 'E_1 = −13.598287 eV', 12.5, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(342, y1 + 20, 'the ground state', 10.5, qchemBC.mid, 'start'))
  p.push(qchemBTxt(342, y2 - 8, 'E_2 = −3.399572 eV', 12.5, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(342, y4 - 2, 'E_4 = −0.849893 eV', 12, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(342, y3 + 16, 'E_3 = −1.510921 eV', 12, qchemBC.orange, 'start', '700'))
  // transition arrows
  p.push(qchemBArrow(486, y2, 486, y1 - 4, qchemBC.teal, 2.6))
  p.push(qchemBTxt(500, (y1 + y2) / 2 - 6, 'Lyman-α', 12.5, qchemBC.tealInk, 'start', '700'))
  p.push(qchemBTxt(500, (y1 + y2) / 2 + 12, '121.5684 nm', 12, qchemBC.teal, 'start', '700'))
  p.push(qchemBArrow(520, y3, 520, y2 - 4, qchemBC.amber, 2.6))
  p.push(qchemBTxt(534, (y2 + y3) / 2 - 8, 'H-α', 12.5, qchemBC.amber, 'start', '700'))
  p.push(qchemBTxt(534, (y2 + y3) / 2 + 10, '656.4696 nm', 12, qchemBC.amber, 'start', '700'))
  p.push(qchemBTxt(360, 422, 'the ladder: E_n = −13.598287/n² eV on the reduced register', 11.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBPill(340, 446, 'every rung of hydrogen is n²-fold degenerate — a luxury chapter 5 will revoke', 12))
  return qchemBSvg(680, 470, 'The hydrogen energy ladder: the continuum at E = 0 and four bound rungs at n = 1, 2, 3, 4 with binding energies 13.598287, 3.399572, 1.510921 and 0.849893 electron-volts, with the Lyman-alpha transition from n = 2 to n = 1 at 121.5684 nanometers and the H-alpha transition from n = 3 to n = 2 at 656.4696 nanometers drawn as downward arrows.', p)
}

/* Fig F3 — the series-limit map on a log-wavelength ruler */
const qchemBFig3 = (): string => {
  const p: string[] = []
  const xOf = (lam: number): number => 80 + (Math.log10(lam) - 1.85) * 385.7
  const ry = 170
  // the visible band first (background)
  p.push(qchemBRect(xOf(380), ry - 12, xOf(760) - xOf(380), 24, qchemBC.amberPanel, qchemBC.gold, 1.4))
  p.push(qchemBTxt((xOf(380) + xOf(760)) / 2, ry + 30, 'visible band', 11, qchemBC.amber, 'middle', '700'))
  // the ruler
  p.push(qchemBArrow(70, ry, 636, ry, qchemBC.ink, 2.2))
  p.push(qchemBTxt(660, ry - 12, 'λ (nm, log)', 11, qchemBC.ink, 'end', '700'))
  // region labels
  p.push(qchemBTxt(240, 120, 'ultraviolet', 12, qchemBC.tealInk, 'middle', '700'))
  p.push(qchemBTxt(500, 120, 'infrared', 12, qchemBC.tealInk, 'middle', '700'))
  // the four series limits (diamonds)
  const diamond = (x: number, y: number, color: string): string =>
    `<polygon points="${qchemBR(x)},${qchemBR(y - 7)} ${qchemBR(x + 7)},${qchemBR(y)} ${qchemBR(x)},${qchemBR(y + 7)} ${qchemBR(x - 7)},${qchemBR(y)}" fill="${color}"/>`
  const lim = (n1: number): number => (n1 * n1 * 1e9) / 10967758.34
  const marks: { lam: number; above: boolean; l1: string; l2: string; color: string }[] = [
    { lam: lim(1), above: true, l1: 'Lyman limit', l2: '91.176 nm', color: qchemBC.red },
    { lam: lim(2), above: true, l1: 'Balmer limit', l2: '364.705 nm', color: qchemBC.orange },
    { lam: lim(3), above: false, l1: 'Paschen limit', l2: '820.6 nm', color: qchemBC.amber },
    { lam: lim(4), above: true, l1: 'Brackett limit', l2: '1458.8 nm', color: qchemBC.green },
  ]
  for (const m of marks) {
    const x = xOf(m.lam)
    p.push(qchemBLine(x, ry, x, m.above ? ry - 26 : ry + 26, m.color, 1.6, '3 3'))
    p.push(diamond(x, ry, m.color))
    if (m.above) {
      p.push(qchemBTxt(x, ry - 44, m.l1, 11.5, m.color, 'middle', '700'))
      p.push(qchemBTxt(x, ry - 30, m.l2, 11.5, qchemBC.ink, 'middle', '700'))
    } else {
      p.push(qchemBTxt(x, ry + 46, m.l1, 11.5, m.color, 'middle', '700'))
      p.push(qchemBTxt(x, ry + 60, m.l2, 11.5, qchemBC.ink, 'middle', '700'))
    }
  }
  // the two bright lines (dots)
  p.push(qchemBDot(xOf(121.5684), ry, qchemBC.teal, 4.5))
  p.push(qchemBTxt(xOf(121.5684), ry + 46, 'Lyman-α 121.5684 nm', 11, qchemBC.teal, 'middle', '700'))
  p.push(qchemBDot(xOf(656.4696), ry, qchemBC.orange, 4.5))
  p.push(qchemBTxt(xOf(656.4696), ry - 14, 'H-α 656.4696 nm', 11, qchemBC.orange, 'middle', '700'))
  p.push(qchemBTxt(340, 248, 'each series crowds toward its own limit n1²/R_H as the upper level climbs', 11.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBPill(340, 274, 'one ruler, four astronomers — Lyman, Balmer, Paschen, Brackett', 12))
  return qchemBSvg(680, 298, 'The series-limit map: a logarithmic wavelength ruler in nanometers carrying the four series limits as diamonds — Lyman at 91.176, Balmer at 364.705, Paschen at 820.6 and Brackett at 1458.8 nanometers — with the bright lines Lyman-alpha at 121.5684 nanometers in the ultraviolet and H-alpha at 656.4696 nanometers inside the shaded visible band, and the limit wavelength equal to n1-squared over the Rydberg constant.', p)
}

/* Fig F4 — the Z-squared scaling: H, He+ and Li2+ ladders side by side */
const qchemBFig4 = (): string => {
  const p: string[] = []
  const y0 = 66 // continuum
  const depth1 = 280 // px depth of E1 on every column (same shape, deeper labels)
  const yE = (ev: number): number => y0 + (depth1 * ev) / 13.605693
  const cols: { x: number; Z: number; label: string; color: string; E1: number; lam: string }[] = [
    { x: 150, Z: 1, label: 'H (Z = 1)', color: qchemBC.green, E1: 13.605693, lam: '121.5023 nm' },
    { x: 340, Z: 2, label: 'He+ (Z = 2)', color: qchemBC.teal, E1: 54.422772, lam: '30.376 nm' },
    { x: 530, Z: 3, label: 'Li2+ (Z = 3)', color: qchemBC.orange, E1: 122.4512, lam: '13.5003 nm' },
  ]
  for (const col of cols) {
    // continuum stub
    p.push(qchemBLine(col.x - 70, y0, col.x + 70, y0, qchemBC.mid, 1.6, '6 4'))
    // rungs n = 1, 2, 3
    const y1 = y0 + depth1, y2 = yE(13.605693 / 4), y3 = yE(13.605693 / 9)
    p.push(qchemBLine(col.x - 62, y1, col.x + 62, y1, col.color, 3.4))
    p.push(qchemBLine(col.x - 62, y2, col.x + 62, y2, col.color, 2.6))
    p.push(qchemBLine(col.x - 62, y3, col.x + 62, y3, col.color, 2.6))
    p.push(qchemBTxt(col.x, y1 + 20, col.label, 12.5, col.color, 'middle', '700'))
    p.push(qchemBTxt(col.x, y1 + 36, `E_1 = ${col.E1} eV`, 11.5, qchemBC.ink, 'middle', '700'))
    // the 2->1 arrow
    p.push(qchemBArrow(col.x + 84, y2, col.x + 84, y1 - 4, col.color, 2.4))
    p.push(qchemBTxt(col.x + 84, (y1 + y2) / 2 - 4, '2→1', 10.5, col.color, 'middle', '700'))
    p.push(qchemBTxt(col.x + 84, y1 + 52, col.lam, 10.5, col.color, 'middle', '700'))
    // n = 2 energy tag
    p.push(qchemBTxt(col.x, y2 - 8, `E_2 = ${qchemBCF4Tag(col.Z)} eV`, 10.5, qchemBC.mid, 'middle'))
  }
  p.push(qchemBTxt(340, 36, 'same shape — the Z² law multiplies every energy by Z²', 12.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBTxt(340, 424, 'and divides every wavelength by Z²: one electron, any nucleus', 11.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBPill(340, 450, 'the isoelectronic ladder: E_1 = Z² × 13.605693 eV for Z = 1, 2, 3', 12))
  return qchemBSvg(680, 472, 'The Z-squared scaling of hydrogen-like ions: three ladders for H, He+ and Li2+ with identical shapes and continuum at E = 0, ground-state depths labeled 13.605693, 54.422772 and 122.4512 electron-volts, and the 2 to 1 lines at 121.5023, 30.376 and 13.5003 nanometers, showing that every energy scales as Z squared and every wavelength as one over Z squared.', p)
}
/* helper tag for the F4 n = 2 labels: E_2 = Z-squared x 13.605693/4 eV */
const qchemBCF4Tag = (Z: number): string => {
  const v = (Z * Z * 13.605693) / 4
  return v.toFixed(6)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol S1 — the 2→1 arrow on the ladder: Lyman-alpha arithmetic */
const qchemBSolFig1 = (): string => {
  const p: string[] = []
  p.push(qchemBLine(70, 70, 320, 70, qchemBC.green, 3))
  p.push(qchemBTxt(60, 74, 'n = 2', 12, qchemBC.ink, 'end', '700'))
  p.push(qchemBLine(70, 200, 320, 200, qchemBC.green, 3))
  p.push(qchemBTxt(60, 204, 'n = 1', 12, qchemBC.ink, 'end', '700'))
  p.push(qchemBArrow(370, 70, 370, 196, qchemBC.teal, 2.6))
  p.push(qchemBTxt(384, 130, 'ΔE = 13.598287 × 0.75', 11.5, qchemBC.tealInk, 'start', '700'))
  p.push(qchemBTxt(384, 148, 'ΔE = 10.198715 eV', 12, qchemBC.teal, 'start', '700'))
  p.push(qchemBRect(510, 78, 150, 84, qchemBC.amberPanel, qchemBC.ink, 1.8))
  p.push(qchemBTxt(585, 106, 'λ = h c / ΔE', 11.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBTxt(585, 128, '1239.841984 / 10.198715', 10.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBTxt(585, 148, '= 121.5684 nm', 12.5, qchemBC.orange, 'middle', '700'))
  p.push(qchemBTxt(340, 226, 'the ladder route and the Rydberg route price the same photon', 11, qchemBC.tealInk, 'middle'))
  return qchemBSvg(680, 248, 'The Lyman-alpha arithmetic strip: the n = 2 and n = 1 rungs of the hydrogen ladder with the transition arrow carrying the gap 13.598287 times 0.75 equal to 10.198715 electron-volts, and the conversion box dividing 1239.841984 by 10.198715 to give the wavelength 121.5684 nanometers.', p)
}

/* Sol S2 — the series-limit zoom: lambda_limit = n1-squared over R_H */
const qchemBSolFig2 = (): string => {
  const p: string[] = []
  const xOf2 = (lam: number): number => 300 + (Math.log10(lam) - 1.9) * (320 / 0.7)
  p.push(qchemBRect(40, 60, 210, 76, qchemBC.amberPanel, qchemBC.ink, 1.8))
  p.push(qchemBTxt(145, 90, 'set n2 → ∞ in', 10.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBTxt(145, 112, '1/λ = R_H(1/n1² − 1/n2²)', 11, qchemBC.ink, 'middle', '700'))
  p.push(qchemBArrow(262, 98, 292, 98, qchemBC.amber, 2.4))
  p.push(qchemBArrow(300, 130, 640, 130, qchemBC.ink, 2))
  p.push(qchemBTxt(650, 134, 'λ, nm', 10.5, qchemBC.ink, 'start', '700'))
  p.push(qchemBLine(xOf2(91.176), 130, xOf2(91.176), 92, qchemBC.red, 1.6, '3 3'))
  p.push(qchemBDot(xOf2(91.176), 130, qchemBC.red, 5))
  p.push(qchemBTxt(xOf2(91.176), 80, 'Lyman limit (n1 = 1)', 10.5, qchemBC.red, 'middle', '700'))
  p.push(qchemBTxt(xOf2(91.176), 150, '91.176 nm', 11, qchemBC.ink, 'middle', '700'))
  p.push(qchemBLine(xOf2(364.705), 130, xOf2(364.705), 92, qchemBC.orange, 1.6, '3 3'))
  p.push(qchemBDot(xOf2(364.705), 130, qchemBC.orange, 5))
  p.push(qchemBTxt(xOf2(364.705), 80, 'Balmer limit (n1 = 2)', 10.5, qchemBC.orange, 'middle', '700'))
  p.push(qchemBTxt(xOf2(364.705), 150, '364.705 nm', 11, qchemBC.ink, 'middle', '700'))
  p.push(qchemBTxt(340, 196, 'the limit of each series is n1²/R_H — exactly 4× between the first two', 11, qchemBC.tealInk, 'middle'))
  p.push(qchemBTxt(340, 222, 'lines pile up on the short-wavelength side of their own limit', 10.5, qchemBC.mid, 'middle'))
  return qchemBSvg(680, 246, 'The series-limit zoom: sending the upper level to infinity in the Rydberg formula leaves the limit wavelength n1-squared over the Rydberg constant, shown on a mini ruler with the Lyman limit at 91.176 nanometers and the Balmer limit at 364.705 nanometers, exactly a factor of four apart.', p)
}

/* Sol S3 — the isoelectronic comparison: H vs He+ under the Z-squared law */
const qchemBSolFig3 = (): string => {
  const p: string[] = []
  // H column
  p.push(qchemBLine(140, 60, 260, 60, qchemBC.mid, 1.6, '6 4'))
  p.push(qchemBLine(150, 110, 250, 110, qchemBC.green, 2.6))
  p.push(qchemBLine(150, 190, 250, 190, qchemBC.green, 3.2))
  p.push(qchemBTxt(200, 214, 'H (Z = 1)', 12, qchemBC.green, 'middle', '700'))
  p.push(qchemBTxt(200, 230, 'E_1 = 13.605693 eV', 10.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBArrow(288, 110, 288, 186, qchemBC.teal, 2.2))
  p.push(qchemBTxt(300, 144, '121.5023 nm', 10.5, qchemBC.teal, 'start', '700'))
  // the Z-squared arrow
  p.push(qchemBArrow(352, 130, 416, 130, qchemBC.amber, 2.6))
  p.push(qchemBTxt(384, 118, '× Z²', 12.5, qchemBC.amber, 'middle', '700'))
  p.push(qchemBTxt(384, 148, '× 4 for He+', 10.5, qchemBC.mid, 'middle'))
  // He+ column
  p.push(qchemBLine(456, 60, 576, 60, qchemBC.mid, 1.6, '6 4'))
  p.push(qchemBLine(466, 110, 566, 110, qchemBC.teal, 2.6))
  p.push(qchemBLine(466, 190, 566, 190, qchemBC.teal, 3.2))
  p.push(qchemBTxt(516, 214, 'He+ (Z = 2)', 12, qchemBC.teal, 'middle', '700'))
  p.push(qchemBTxt(516, 230, 'E_1 = 54.422772 eV', 10.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBArrow(604, 110, 604, 186, qchemBC.orange, 2.2))
  p.push(qchemBTxt(614, 144, '30.376 nm', 10.5, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(340, 36, 'one electron, any nucleus: same shape, Z²-deeper rungs, 1/Z²-shorter lines', 11.5, qchemBC.ink, 'middle', '700'))
  return qchemBSvg(680, 250, 'The isoelectronic comparison: the hydrogen ladder and the He+ ladder drawn with identical shapes, joined by a times Z-squared arrow labeled times four for helium, with ground energies 13.605693 and 54.422772 electron-volts and the 2 to 1 lines at 121.5023 and 30.376 nanometers.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemB: Lesson = {
  id: 'qchem-orbital-census',
  number: '4.2',
  title: 'The Orbital Census',
  concepts: ['principal quantum number', 'azimuthal quantum number', 'magnetic quantum number', 'degeneracy', 'subshell', 'selection rule', 'hydrogenic ion', 'Bohr ladder'],
  objectives: [
    'Read the three quantum numbers off the separated solution of lesson 4.1 and state their allowed ranges — n = 1, 2, 3, …, l = 0 … n − 1, m_l = −l … +l',
    'Name the orbitals 1s through 4f and count the census: n² orbitals per shell (1, 4, 9, 16) and 2n² electron states with spin (2, 8, 18, 32)',
    'Compute the hydrogen energy ladder E_n = −13.598287/n² eV and its photon lines — Lyman-alpha at 121.5684 nm and H-alpha at 656.4696 nm — from the reduced Rydberg constant',
    'Price the hydrogen-like ion ladder by the Z² law: He+ bound at 54.422772 eV with its 30.376 nm line, Li2+ at 122.4512 eV',
    'Verify the Δl = ±1 selection rule from the cos θ matrix elements — 0.57735027 for the 0→1 channel and exactly zero for the 0→2 channel',
  ],
  prerequisites: ['qchem-spherical-separation', 'qchem-bohrs-chemical-seed'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    { kind: 'heading', text: 'Three Numbers Name Everything' },
    { kind: 'para', text: 'Lesson 4.1 separated the hydrogen wavefunction into three ordinary equations — the R-equation for the radius, the Theta-equation for the colatitude, and the Phi-equation for the azimuth — and solved each one in turn. The separation was never merely a computational trick; it was a census in disguise. Each ordinary equation refused whole families of solutions unless a parameter inside it took one value from a discrete list, and those three lists are the three quantum numbers of the hydrogen atom. This lesson reads the numbers off the solutions, counts the structures they build, and prices the energy the structures carry.' },
    { kind: 'para', text: 'The order of minting matters, because each number is born from a different boundary condition. The Phi-equation, the easiest of the three, demands that the azimuthal factor return to itself after one full turn; single-valuedness admits only integer indices, and the integer it admits is the magnetic quantum number m. The Theta-equation demands regularity of the polar factor at the poles, where the coordinates pinch; that demand quantizes the angular momentum and its index l, and locks l to whole steps. The R-equation, last and hardest, demands that the radial factor fade to zero at infinity instead of exploding, and only a negative energy from a geometric ladder permits it; the ladder index is the principal quantum number n.' },
    { kind: 'callout', tone: 'definition', title: 'The principal quantum number n', text: 'A bound stationary state of the hydrogen atom is said to be labeled by the principal quantum number n if its energy is one of the ladder values $E_n = -\\tfrac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\cdot\\tfrac{1}{n^2}$, where μ is the electron–nucleus reduced mass and n is a positive integer. In symbols: $n = 1,\\, 2,\\, 3,\\, \\ldots$, and the state is bound for every such n.' },
    { kind: 'para', text: 'The principal quantum number prices the state. Everything energetic about a hydrogen orbital — its binding energy, and through the energy every spectral line it can produce — is fixed by n alone; the other two numbers steer the electron inside the shell without touching that energy. This energy-only governance is why the hydrogen spectrum collapses into one tidy ladder, and it is also, as chapter 5 will show, a luxury unique to one-electron atoms. For the moment it is the fact that makes the census worth taking: count the orbitals, and you have counted the whole energy bookkeeping of the atom.' },
    { kind: 'callout', tone: 'definition', title: 'The azimuthal quantum number l', text: 'The azimuthal (orbital angular momentum) quantum number is said to be associated with a state if the state’s angular momentum magnitude is fixed by it through $|\\mathbf{L}| = \\sqrt{l(l+1)}\\,\\hbar$, with l a non-negative integer bounded by the shell. In symbols: $l = 0,\\, 1,\\, \\ldots,\\, n-1$ — exactly n allowed values in the n-th shell.' },
    { kind: 'callout', tone: 'definition', title: 'The magnetic quantum number m', text: 'The magnetic quantum number is said to be associated with a state if the state’s angular momentum projection on a chosen axis is $L_z = m\\,\\hbar$, with m an integer between −l and +l. In symbols: $m = -l,\\, -l+1,\\, \\ldots,\\, +l$ — exactly $2l+1$ projections for each l. The name is a relic of the Zeeman experiment that first sorted them: a field lifts the projection degeneracy and the lines split along m.' },
    { kind: 'para', text: 'Together the three numbers write a complete address. A hydrogen orbital is a triple $(n, l, m)$, and the range rules of the three definitions are not three independent postulates — they are three audits of the same separated solution, each boundary condition pruning the one below it. For example, walk the audit up the first three shells and watch the census assemble itself.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the first shell: $n = 1$ allows $l = 0$ alone, and $l = 0$ allows $m = 0$ alone — one address, the 1s orbital, the ground state with 13.598287 eV of binding energy;',
      '(ii) the second shell: $n = 2$ allows $l = 0$ or $l = 1$; the s choice carries one projection, the p choice three — four addresses, 2s and the three 2p orbitals;',
      '(iii) the third shell: $n = 3$ allows $l = 0, 1, 2$, carrying 1, 3 and 5 projections respectively — nine addresses, the pattern $n^2$ already visible.',
    ] },
    { kind: 'para', text: 'The counts 1, 4, 9 are the opening of a census the next section takes in full. Notice what the range rules did on the way: the shell width in l was set from above by n, and the projection count from below by l. Neither rule consults the energy. The ladder of energies and the comb of orientations are independent pieces of structure, joined only through the shared index n — and that independence is precisely what lets the census factor into clean closed counts.' },
    { kind: 'equation', latex: 'n = 1,\\, 2,\\, 3,\\, \\ldots; \\qquad l = 0,\\, 1,\\, \\ldots,\\, n-1; \\qquad m = -l,\\, \\ldots,\\, +l', note: 'the complete range rule — three boundary-condition audits reading n off the R-equation, l off the Theta-equation and m off the Phi-equation of lesson 4.1.' },
    { kind: 'terms', items: [
      { term: 'principal quantum number (n)', def: 'the energy ladder index of the hydrogen atom: n = 1, 2, 3, …; it fixes the binding energy E_n = 13.598287/n² eV on the reduced register and caps the azimuthal quantum number at l = n − 1.' },
      { term: 'azimuthal quantum number (l)', def: 'the orbital angular momentum index: l = 0, 1, …, n − 1, fixing |L| = √(l(l+1)) ℏ. The spectroscopic letters s, p, d, f attach to l = 0, 1, 2, 3.' },
      { term: 'magnetic quantum number (m)', def: 'the projection index: m = −l, …, +l, fixing L_z = m ℏ. It counts 2l + 1 projections per subshell and is the quantum number the Zeeman effect sorts.' },
      { term: 'subshell', def: 'the set of orbitals sharing one (n, l) pair — for example the five 3d orbitals. A subshell holds 2l + 1 orbitals, one per projection m.' },
      { term: 'orbital', def: 'one complete (n, l, m) address: a single stationary state of the one-electron atom, drawn as the region where the wavefunction has its amplitude.' },
      { term: 'degeneracy', def: 'the number of distinct states sharing one energy. The hydrogen shell n carries n² orbital states (times two with spin); any energy that depends on n alone makes the whole shell degenerate.' },
    ] },
    { kind: 'callout', tone: 'insight', title: 'Three verdicts, not three postulates', text: 'Nothing in this section was assumed. The integer m came from demanding one wavefunction, one value of φ; the capped ladder of l came from demanding finiteness at the poles; the ladder of n came from demanding decay at infinity. Every quantum number is a boundary condition wearing a name — which is why the same numbers reappear, unchanged, in every exactly-solvable problem the syllabus lists, from the particle in a box to the rotor to the hydrogen atom.' },
    { kind: 'para', text: 'With the numbers named and ranged, the census question writes itself: how many orbitals does each shell hold, what are their names, and how does the count grow with n? The answer is one short table — and one historical accident of alphabet.' },
    { kind: 'heading', text: 'The Orbital Census' },
    { kind: 'para', text: 'Take the census formally. For a given shell n, the azimuthal range rule admits l = 0 through l = n − 1, and each admitted l admits 2l + 1 projections m. The count is therefore a sum over subshells, and the sum closes exactly: $1 + 3 + 5 + \\cdots + (2n-1) = n^2$. Each integer l carries a spectroscopic letter — s for l = 0, p for l = 1, d for l = 2, f for l = 3 — so the census has names as well as numbers, and the names are the vocabulary every later chapter will use.' },
    { kind: 'callout', tone: 'historical', title: 'Where the letters s, p, d, f came from', text: 'The letters are fossils of pre-quantum spectroscopy. Observers of the alkali atoms sorted their many emission lines into series they described as sharp, principal, diffuse and fundamental, and the initials survived into the quantum theory that explained the sorting: each alkali series was built on transitions to or from orbitals of one fixed l. The letters outlived the theory that coined them, which is why a twenty-first-century spectroscopist still writes 3d and means l = 2.' },
    { kind: 'para', text: 'The census table assembles the whole structure for the first four shells. Read each row twice: once across the subshells, where the letters grow one per shell, and once down the last column, where the with-spin counts 2, 8, 18, 32 will become the shell capacities of the periodic table in chapter 5.' },
    { kind: 'table', caption: 'The orbital census for the first four shells', head: ['shell n', 'subshells present', 'orbitals (n²)', 'states with spin (2n²)'], rows: [
      ['n = 1', '1s', '1', '2'],
      ['n = 2', '2s, 2p', '4', '8'],
      ['n = 3', '3s, 3p, 3d', '9', '18'],
      ['n = 4', '4s, 4p, 4d, 4f', '16', '32'],
    ] },
    { kind: 'figure', caption: 'Figure F1 — the orbital census tree: each shell row lists its subshell chips with their 2l + 1 orbital counts, and the shell totals close on n² = 1, 4, 9, 16 orbitals — 2, 8, 18, 32 states once spin is counted.', svg: qchemBFig1() },
    { kind: 'para', text: 'Figure F1 draws the census as a tree, and the tree carries two lessons the table hides. First, the letters arrive one per shell: d appears for the first time at n = 3 and f at n = 4, because the range rule caps l at n − 1. Second, the branching is exactly the 2l + 1 comb, so the totals 1, 4, 9, 16 are not numerology — they are the closed sum of odd integers. A shell of n holds n² orbitals because n² is what the comb sums to, and nothing more mysterious than that.' },
    { kind: 'callout', tone: 'warn', title: 'There is no 2d orbital', text: 'The most common census error is inventing subshells the range rule forbids. A 2d orbital would demand l = 2 inside the n = 2 shell, where l can only be 0 or 1 — it does not exist, and any count that includes it overshoots the census. Check every list against the cap l = n − 1 before counting: d first appears at n = 3, f at n = 4, and the next letter (g, for l = 4) would first appear at n = 5.' },
    { kind: 'para', text: 'The census also fixes the degeneracy of the ladder before any energy is computed. Because the hydrogen energy will turn out to depend on n alone, all n² orbital states of a shell share one energy, and the degeneracy of the n-th rung is exactly the census count. That degeneracy is the hinge between this section and the next: the ladder is not a ladder of single states but a ladder of shells, and the multiplicity of each rung is n² — or 2n² once the electron’s spin is folded in.' },
    { kind: 'formula', name: 'Subshell size', latex: 'N_{\\text{orb}}(l) = 2l + 1', note: 'each subshell l carries 2l + 1 orbitals, one per projection m = −l … +l: 1, 3, 5, 7 for s, p, d, f.' },
    { kind: 'formula', name: 'Shell census', latex: '\\sum_{l=0}^{n-1} (2l+1) = n^2', note: 'the closed sum of the first n odd integers: the shell holds exactly n² orbitals — 1, 4, 9, 16 for n = 1 … 4.' },
    { kind: 'formula', name: 'Shell census with spin', latex: 'N = 2n^2', note: 'two spin projections per orbital double the census: 2, 8, 18, 32 — the periodic table’s shell capacities.' },
    { kind: 'heading', text: 'The Energy Ladder' },
    { kind: 'para', text: 'The census counted the states; now price them. Lesson 4.1 assembled the machinery — the reduced mass μ for the electron–proton pair, the Coulomb potential, and the boundary condition at infinity. Applied to the R-equation, that machinery produces the ladder in one closed form, and every number the ladder quotes follows from two measured constants: the Rydberg wave number R_H and the product h c.' },
    { kind: 'derivation', title: 'The ladder from the reduced Coulomb problem', statement: 'Derive the bound-state energy ladder of hydrogen and price its first four rungs in electron-volts.', steps: [
      { label: 'The reduced Coulomb potential', formula: 'V(r) = -\\frac{e^2}{4\\pi\\varepsilon_0\\, r}', explanation: 'the electron and the proton orbit their common center of mass, so the electron mass is replaced by the reduced mass μ = 0.999456 m_e — lesson 4.1’s correction, a shift of 544 parts per million.' },
      { label: 'The ladder energies', formula: 'E_n = -\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\cdot\\frac{1}{n^2}', explanation: 'the boundary condition at infinity (decay, not explosion) admits exactly one negative energy per positive integer n; the n² in the denominator is the whole ladder law.' },
      { label: 'Read through the Rydberg constant', formula: 'E_n = -\\,h c R_H \\cdot \\frac{1}{n^2}, \\qquad R_H = 10967758.34\\ \\text{m}^{-1}', explanation: 'the prefactor is exactly h c times the reduced Rydberg constant — the wave number of the series limits, pinned by lesson 4.1’s register to extraordinary precision.' },
      { label: 'Convert to electron-volts', formula: 'E_1 = -\\frac{h c R_H}{e} = -13.598287\\ \\text{eV}', explanation: 'h c = 1.239841984e-6 eV·m times R_H gives the ionization energy: 13.598287 eV on the reduced register, a hair below the bare 13.605693 eV an infinitely heavy nucleus would give.' },
    ], result: 'The ladder reads $E_n = -\\tfrac{13.598287\\ \\text{eV}}{n^2}$: the four lowest rungs bind at 13.598287, 3.399572, 1.510921 and 0.849893 eV, and every gap in the spectrum is a difference of two such rungs.' },
    { kind: 'para', text: 'Read the ladder’s shape before its numbers. Because the energy goes as 1/n², the second rung sits at exactly one quarter of the ground-state depth, the third at one ninth, the fourth at one sixteenth — and the rungs crowd together as they rise, piling toward zero from below. The spacing between adjacent rungs collapses geometrically, which is why the spectrum’s lines crowd toward series limits and why the upper ladder is effectively a continuum for any real instrument. A ladder built this way is called a Bohr ladder, after the model that first wrote the 1/n² law down.' },
    { kind: 'table', caption: 'The reduced-mass ladder of hydrogen', head: ['rung', 'binding energy (eV)', 'fraction of E_1', 'orbital degeneracy n²'], rows: [
      ['n = 1', '13.598287', '1', '1'],
      ['n = 2', '3.399572', '1/4', '4'],
      ['n = 3', '1.510921', '1/9', '9'],
      ['n = 4', '0.849893', '1/16', '16'],
    ] },
    { kind: 'figure', caption: 'Figure F2 — the energy ladder: four rungs at 13.598287, 3.399572, 1.510921 and 0.849893 eV below the continuum, with the Lyman-alpha (2→1) and H-alpha (3→2) photon arrows drawn to scale against the rung depths.', svg: qchemBFig2() },
    { kind: 'para', text: 'Figure F2 shows the ladder to scale, and the scale is the teaching: the n = 3 and n = 4 rungs are already within a hair of the continuum, while the ground state lies more than ten times deeper than the fourth rung. The two arrows price the first photon lines — the 2→1 drop at 121.5684 nm and the 3→2 drop at 656.4696 nm — and the next section derives both from the ladder arithmetic rather than quoting them.' },
    { kind: 'para', text: 'One honesty note belongs on the ladder itself. The n²-fold degeneracy just counted is a property of the pure Coulomb problem, and hydrogen is the only neutral atom that solves it exactly: every other atom’s inner electrons screen the nucleus, the energy stops depending on n alone, and the shell splits. The census of section 2 and the ladder of this section therefore describe one electron and one nucleus — the exact hydrogenic register. What multi-electron atoms do to this tidy structure is chapter 5’s opening door, and the tidy structure is what makes that chapter intelligible.' },
    { kind: 'callout', tone: 'warn', title: 'Degeneracy is a hydrogen luxury', text: 'It is tempting to quote “the n = 2 level holds 4 states” as if it were a general truth about atoms. It is not: it is true of hydrogen and the hydrogen-like ions of section 5, where one electron sees an unscreened nucleus. In sodium the 3s and 3p levels already sit at visibly different energies, because the inner electrons screen the nucleus. Quote the n² degeneracy only where the Coulomb problem is exact — exams reward the honesty.' },
    { kind: 'formula', name: 'Bohr ladder (hydrogen)', latex: 'E_n = -\\frac{h c R_H}{n^2} = -\\frac{13.598287\\ \\text{eV}}{n^2}', note: 'the reduced-mass ladder: rungs at 13.598287, 3.399572, 1.510921, 0.849893 eV — exact 1/n² fractions of the ground state.' },
    { kind: 'formula', name: 'Bare ladder (infinite nucleus)', latex: 'E_n = -\\frac{h c R_\\infty}{n^2} = -\\frac{13.605693\\ \\text{eV}}{n^2}', note: 'the same ladder with the nuclear mass taken infinite: 13.605693 and 3.401423 eV for n = 1, 2 — the register the hydrogen-like ions are priced on.' },
    { kind: 'heading', text: 'The Photon Lines' },
    { kind: 'para', text: 'A bound electron that drops from rung n₂ to a lower rung n₁ must dispose of the energy difference, and in an isolated atom the currency is one photon: h ν = E_{n₂} − E_{n₁}. Every line of the hydrogen spectrum is therefore a subtraction between two ladder entries, and the whole visible and ultraviolet spectrum compresses into one compact formula — the Rydberg formula — that Balmer fitted empirically a generation before anyone knew why it worked.' },
    { kind: 'derivation', title: 'From the ladder to the Rydberg formula', statement: 'Convert the ladder law into a formula for the wavelength of the photon emitted in a transition n₂ → n₁.', steps: [
      { label: 'The photon carries the gap', formula: 'h\\nu = E_{n_2} - E_{n_1} = h c R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)', explanation: 'both rungs are negative; the difference is positive and factors cleanly because both share the same 1/n² shape — this is where the ladder law pays for its tidiness.' },
      { label: 'Convert frequency to wavelength', formula: '\\nu = c/\\lambda \\;\\Rightarrow\\; \\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)', explanation: 'divide through by h c: the wave number of any hydrogen line is the Rydberg constant times a difference of two inverse squares — Balmer’s 1885 fit, now derived.' },
      { label: 'Fix a series by its lower rung', formula: 'n_1 = 1,\\, 2,\\, 3,\\, 4 \\;\\Rightarrow\\; \\text{Lyman, Balmer, Paschen, Brackett}', explanation: 'holding n₁ fixed and running n₂ upward generates one series per lower rung; each series is named for the astronomer who mapped it.' },
    ], result: 'Every hydrogen line obeys $\\tfrac{1}{\\lambda} = R_H\\left(\\tfrac{1}{n_1^2} - \\tfrac{1}{n_2^2}\\right)$ with $R_H = 10967758.34\\ \\text{m}^{-1}$ — one constant, two integers, the whole spectrum.' },
    { kind: 'example', title: 'Illustration: Lyman-alpha recomputed from the ladder', steps: [
      'Sol. Split: the gap from the ladder, then the wavelength from the gap.',
      'The 2→1 gap: ΔE = 13.598287 × (1 − 1/4) = 13.598287 × 0.75 = 10.198715 eV.',
      'Convert with h c = 1239.841984 eV·nm: λ = 1239.841984/10.198715 = 121.5684 nm.',
      'Check by the Rydberg route: 1/λ = R_H(1/1² − 1/2²) = R_H × 3/4 gives the same 121.5684 nm — the ladder route and the wave-number route are one arithmetic wearing two coats.',
    ], answer: 'λ(Lyman-α) = 121.5684 nm — the far-ultraviolet photon that empties the n = 2 room.' },
    { kind: 'para', text: 'The same arithmetic prices every other line. The 3→2 drop releases 13.598287 × 5/36 = 1.888651 eV, which converts to 656.4696 nm — H-alpha, the deep red line that dominates emission nebulae and gave Balmer’s series its name. The two Illustrations bracket the register: one line in the far ultraviolet, one in the visible, both from the same two constants. When an exam asks for a hydrogen wavelength, it is asking for exactly this subtraction.' },
    { kind: 'para', text: 'Each series crowds toward a limit because the upper rungs crowd toward zero. As n₂ grows, the gap E_{n₂} − E_{n₁} rises toward the full binding energy of the lower rung, and never past it: the limiting wavelength is exactly λ_limit = n₁²/R_H. Four series matter by name — Lyman (n₁ = 1, ultraviolet), Balmer (n₁ = 2, visible and near ultraviolet), Paschen (n₁ = 3) and Brackett (n₁ = 4) in the infrared — and their four limits are four direct readings of the same constant.' },
    { kind: 'figure', caption: 'Figure F3 — the series-limit map: the four series limits 91.176, 364.705, 820.6 and 1458.8 nm placed on a logarithmic wavelength ruler, with Lyman-alpha and H-alpha marked as the brightest members of the first two series and the visible band shaded.', svg: qchemBFig3() },
    { kind: 'para', text: 'Figure F3 lays the four limits on one logarithmic ruler, and the log scale earns its keep: on it, each series occupies a comfortable span, the limits sit at exact factors of 4, 9 and 16 of the Lyman limit, and the visible band catches H-alpha like a fly in amber. The map is also a reading guide for real spectra — lines from one series pile up on the short-wavelength side of their limit, which is how astronomers assign an unmarked line to its family.' },
    { kind: 'table', caption: 'The four named series of hydrogen', head: ['series', 'lower rung n₁', 'series limit (nm)', 'region'], rows: [
      ['Lyman', '1', '91.176', 'far ultraviolet'],
      ['Balmer', '2', '364.705', 'near ultraviolet / visible'],
      ['Paschen', '3', '820.6', 'infrared'],
      ['Brackett', '4', '1458.8', 'infrared'],
    ] },
    { kind: 'para', text: 'The limits close the ladder’s story: the same Rydberg constant that prices every rung prices every limit, and the four astronomers’ names label four windows into one arithmetic. Everything so far has described one proton and one electron. The next section keeps the electron and swaps the nucleus — and the entire structure survives, priced by one new integer.' },
    { kind: 'heading', text: 'Hydrogen-Like Ions' },
    { kind: 'para', text: 'Strip the atom down to one electron and any nucleus — He+ with charge Z = 2, Li2+ with Z = 3, all the way up the periodic table — and the lesson’s whole machinery survives intact. These hydrogen-like ions solve the same Schrödinger equation with one symbol changed: the Coulomb potential carries the nuclear charge Z, so the prefactor of the ladder squares it. The isoelectronic honesty is the section’s spine: one electron, any nucleus, one law — and the law is the simplest scaling in atomic physics.' },
    { kind: 'derivation', title: 'The Z-squared scaling law', statement: 'Show how the hydrogen ladder rescales when the proton is replaced by a nucleus of charge Z, and price He+ and Li2+.', steps: [
      { label: 'The potential gains Z', formula: 'V(r) = -\\frac{Z e^2}{4\\pi\\varepsilon_0\\, r}', explanation: 'every derivation of section 3 goes through unchanged except that e² is replaced by Z e² wherever the nucleus appears — one substitution, nothing else moves.' },
      { label: 'The ladder gains Z squared', formula: 'E_n(Z) = -\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\cdot\\frac{Z^2}{n^2}', explanation: 'the Z enters the prefactor squared, because the prefactor carries e⁴: the ladder law E_n = −Z² × 13.605693/n² eV holds on the bare register.' },
      { label: 'Price the ions', formula: 'E_1(\\text{He}^{+}) = 4 \\times 13.605693 = 54.422772\\ \\text{eV}, \\quad E_1(\\text{Li}^{2+}) = 9 \\times 13.605693 = 122.4512\\ \\text{eV}', explanation: 'helium’s remaining electron binds four times harder than hydrogen’s, lithium’s once-ionized electron nine times harder — the electron is the same, the well is Z² deeper.' },
      { label: 'The wavelengths shrink by Z squared', formula: '\\lambda \\propto \\frac{1}{Z^2} \\;\\Rightarrow\\; \\lambda(\\text{He}^{+},\\, 2 \\to 1) = 30.376\\ \\text{nm}', explanation: 'each photon energy is Z² times the hydrogen gap, and λ = h c/ΔE divides by Z² — the He+ 2→1 line sits at one quarter of hydrogen’s bare Lyman-alpha wavelength, 121.5023 nm.' },
    ], result: 'The isoelectronic ladder reads $E_1 = Z^2 \\times 13.605693\\ \\text{eV}$ — 13.605693, 54.422772, 122.4512 eV for Z = 1, 2, 3 — and every line shortens by $1/Z^2$.' },
    { kind: 'figure', caption: 'Figure F4 — the Z² scaling: the H, He+ and Li2+ ladders drawn with identical shapes and Z²-deeper labels, E1 = 13.605693, 54.422772 and 122.4512 eV, with the 2→1 lines at 121.5023, 30.376 and 13.5003 nm.', svg: qchemBFig4() },
    { kind: 'para', text: 'Figure F4 draws the three ladders side by side, and the drawing’s trick is the teaching: the shapes are identical, because Z² multiplies every energy by the same factor and the ladder’s 1/n² skeleton never changes. What the eye reads as three copies of one ladder, the labels price as three different atoms — and the 2→1 arrows show the photon families marching into the ultraviolet as Z grows: 121.5023, 30.376, 13.5003 nm, each a clean division by Z².' },
    { kind: 'table', caption: 'The isoelectronic register: one electron, any nucleus', head: ['ion', 'Z', 'E_1 (eV)', '2→1 line (nm)'], rows: [
      ['H', '1', '13.605693', '121.5023'],
      ['He+', '2', '54.422772', '30.376'],
      ['Li2+', '3', '122.4512', '13.5003'],
    ] },
    { kind: 'para', text: 'The He+ line in the table has an astronomer’s name. Stellar spectra show a strong ultraviolet recombination feature near 30.38 nm, quoted in the literature as the HeII 303.8 Å line: ionized helium capturing an electron, then cascading down the same ladder this lesson prices. The register’s 30.376 nm is that line computed from first principles — one more proof that the hydrogen-like machinery is not a classroom abstraction but the working tool of stellar spectroscopy.' },
    { kind: 'para', text: 'The Z² law also contracts the geometry. The Bohr radius of a hydrogen-like ion scales as a_n(Z) = a₀ n²/Z, so the He+ ground orbit has radius a₀/2 = 0.2645886 Å and the Li2+ ground orbit a₀/3 = 0.1763924 Å — the Z²-deeper well is also a 1/Z-tighter well, the same Coulomb mathematics read through length instead of energy. Deep and tight are two views of one fact: the electron is held closer, so it takes more energy to free it.' },
    { kind: 'callout', tone: 'insight', title: 'Why the same ladder survives', text: 'Nothing about the Z² law is new machinery. The separation of lesson 4.1 never used the value of the nuclear charge; the quantum numbers of section 1 mint unchanged; the census of section 2 counts identically; and the ladder of section 3 rescales by one squared factor. One electron, any nucleus — the exactly-solvable family is one family, and the syllabus lines that list the hydrogen atom alongside the box and the oscillator are listing its membership card.' },
    { kind: 'heading', text: 'The Selection Rule, Priced' },
    { kind: 'para', text: 'Not every downward drop radiates. The full quantum story says a transition emits light in proportion to its dipole matrix element — the overlap of the initial state, the dipole operator, and the final state. If that integral vanishes, the line is forbidden, whatever the energy ladder would like: selection rules are the ladder’s traffic laws, and this section prices the most important one from scratch rather than postulating it.' },
    { kind: 'para', text: 'The angular part of the story is surprisingly small. For the dipole operator’s angular factor cos θ, the whole question reduces to integrals of the form ⟨Y_lm|cos θ|Y_l′m′⟩ over the sphere — how strongly the spherical harmonic of the final state couples to the initial one. Two witnesses decide the rule: one channel that lives, one that dies, both computed exactly.' },
    { kind: 'derivation', title: 'Pricing the cos-theta matrix elements', statement: 'Compute ⟨Y00|cos θ|Y10⟩ and ⟨Y00|cos θ|Y20⟩ over the full sphere, and read off the fate of the s→p and s→d channels.', steps: [
      { label: 'The living channel', formula: '\\langle Y_{00} | \\cos\\theta | Y_{10} \\rangle = \\tfrac{1}{\\sqrt{3}} = 0.57735027', explanation: 'Y00 is isotropic and Y10 carries cos θ, so the integrand is cos²θ; its polar integral is 2/3 and the azimuthal loop gives 2π, leaving exactly 1/√3 — the 0→1 channel lives with strength 0.57735027.' },
      { label: 'The dead channel', formula: '\\langle Y_{00} | \\cos\\theta | Y_{20} \\rangle = 0', explanation: 'Y20 carries (3cos²θ − 1), so the integrand is an odd function of u = cos θ: positive and negative lobes cancel in exact symmetry, and the integral is zero — not small, zero.' },
      { label: 'The rule, priced', formula: '\\Delta l = \\pm 1', explanation: 'cos θ couples l to l ± 1 and nothing else: the s→p line (Δl = +1) carries the 0.57735027 witness, the s→d line (Δl = +2) carries the zero witness. The selection rule is the matrix element, computed.' },
    ], result: 'The dipole rule $\\Delta l = \\pm 1$ is not a decree: it is $\\langle Y_{00}|\\cos\\theta|Y_{10}\\rangle = 0.57735027$ against $\\langle Y_{00}|\\cos\\theta|Y_{20}\\rangle = 0$ — one live channel, one dead channel, both priced.' },
    { kind: 'para', text: 'The dead channel deserves a second look, because exam questions love it. Why does the s→d line die? Because cos θ can turn a spherical harmonic over by exactly one rung of l and no more: the three-powers integrand (3cos²θ − 1)·cos²θ is odd about the equator, its lobes cancel pairwise, and no numerical fuzz can revive it. One matrix element, honestly computed, forbids a whole family of spectral lines — the 1s→3d jump is energetically available and optically silent.' },
    { kind: 'callout', tone: 'insight', title: 'Selection rules are symmetry wearing arithmetic', text: 'The zero in the dead channel comes from parity — the integrand changes sign under reflection about the equatorial plane, so the integral cancels itself. Every selection rule in quantum mechanics works this way: an operator with definite symmetry cannot connect states of the wrong symmetry, and the matrix element does the bookkeeping. When a rule seems arbitrary, ask which symmetry produces it — the answer is always an integral like this one, waiting to be computed.' },
    { kind: 'para', text: 'Exam-style, this lesson is priced at exactly two syllabus altitudes. The GATE 2026 CY syllabus lists, under hydrogen and hydrogen-like atoms, “atomic orbitals; radial distribution function” — the census vocabulary of sections 1 and 2 plus the radial bookkeeping lesson 4.3 will develop. The CSIR-NET chemical-sciences syllabus lists the “exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals” — the census, the shapes, and the ladder of this lesson inside one family. Both lines reward the same three skills: range rules recited cold, the census counted without inventing subshells, and one ladder arithmetic done from constants rather than memory.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the verbatim lines', text: 'GATE 2026 CY (official syllabus, Section “Structure”): “Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function.” CSIR-NET Chemical Sciences (official syllabus): “exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.” This lesson delivers the orbital census and the shapes’ quantum-number scaffold; lesson 4.3 adds the radial distribution function; lesson 4.4 adds the spin angular momenta. Exam-style questions here ask for counts, ladder prices and the Δl = ±1 verdict — all three are arithmetic, not memory.' },
    { kind: 'formula', name: 'Dipole selection rule', latex: '\\Delta l = \\pm 1, \\qquad \\Delta m = 0, \\, \\pm 1', note: 'priced by ⟨Y00|cos θ|Y10⟩ = 0.57735027 (lives) and ⟨Y00|cos θ|Y20⟩ = 0 (dies); Δm comes from the azimuthal factor of the dipole operator.' },
    { kind: 'heading', text: 'The Thermal Honesty' },
    { kind: 'para', text: 'One register number remains, and it is the strangest: at room temperature, how many hydrogen atoms sit in the n = 2 room, ready to absorb or emit Lyman light? The Boltzmann distribution answers for any thermal bath: the population of a state of energy E above the ground state carries the factor exp(−E/kT), with kT the thermal energy scale. Everything in this lesson — the 10.198715 eV gap, the 0.025693 eV thermal scale — meets in one exponent.' },
    { kind: 'derivation', title: 'The Boltzmann population of the n = 2 room', statement: 'Compute the equilibrium population ratio N₂/N₁ for hydrogen at 298.15 K, and convert it to an order of magnitude.', steps: [
      { label: 'The thermal scale', formula: 'kT = \\frac{1.380649 \\times 10^{-23} \\times 298.15}{1.602176634 \\times 10^{-19}} = 0.025693\\ \\text{eV}', explanation: 'Boltzmann’s constant times room temperature, converted to electron-volts: the whole thermal budget of a 298.15 K bath is one fortieth of an electron-volt.' },
      { label: 'The gap in thermal units', formula: '\\frac{\\Delta E}{kT} = \\frac{10.198715}{0.025693} = 396.95', explanation: 'the 2→1 gap is nearly four hundred thermal units deep — the exponent that will decide everything.' },
      { label: 'The Boltzmann factor', formula: '\\frac{N_2}{N_1} = e^{-396.95} = 4.037 \\times 10^{-173}', explanation: 'exp of minus 396.95: the population of the n = 2 room is 4.037e-173 of the ground-state population — a number with 172 zeros after its decimal point.' },
      { label: 'In base ten', formula: '\\log_{10}\\left(\\frac{N_2}{N_1}\\right) = -172.39', explanation: 'the honest way to quote such a number: its logarithm. Minus 172.39 means not one atom in 10¹⁷² sits in the n = 2 room at 298.15 K.' },
    ], result: 'At 298.15 K, $N_2/N_1 = 4.037 \\times 10^{-173}$ (log₁₀ = −172.39): the ladder is astronomically steep at room temperature, and the atom’s excited rooms are empty.' },
    { kind: 'para', text: 'Read that number slowly, because no other register entry teaches scale the way it does. A laboratory flask holds perhaps 10²³ hydrogen atoms; the Boltzmann census says its n = 2 population is 4.037 × 10⁻¹⁷³ of the ground population — not one excited atom, not in the age of the universe. Room-temperature hydrogen is ground-state hydrogen, full stop. Any absorption experiment at the Lyman wavelengths must first pump the atoms by other means, because the thermal bath will never do it.' },
    { kind: 'para', text: 'The stellar honesty completes the picture. A stellar atmosphere at 10⁴ K carries a thermal scale of about 0.861733 eV — about thirty-three times the room-temperature budget — and its Boltzmann census for the same 10.198715 eV gap is about seven excited atoms per million: a factor of roughly 10¹⁶⁷ richer than the laboratory. Those few per-million atoms are exactly the audience the Lyman lines need, which is why stellar ultraviolet spectra blaze with hydrogen while the laboratory bottle stays dark. Same ladder, same arithmetic, different thermal bath.' },
    { kind: 'callout', tone: 'insight', title: 'Why the ladder’s steepness is a gift', text: 'The 4.037e-173 emptiness looks like bad news for spectroscopy, and in the laboratory it is. But it is also the reason the ground state is a reliable starting point: every atom a measurement meets is in the same known state, and every laser transition begins from a population that the thermal bath cannot scramble. The steepness that starves laboratory spectroscopy feeds atomic certainty — and stellar atmospheres, running hotter, reopen the ladder room by room.' },
    { kind: 'para', text: 'The lesson’s register is now complete. Three quantum numbers name every orbital; the census counts 1, 4, 9, 16 orbitals and 2, 8, 18, 32 states; the ladder prices 13.598287, 3.399572, 1.510921, 0.849893 eV; the lines fall at 121.5684 and 656.4696 nm, crowding into limits at 91.176, 364.705, 820.6 and 1458.8 nm; the ions rescale everything by Z² — 54.422772 and 122.4512 eV for He+ and Li2+; the Δl = ±1 rule prices at 0.57735027 against an exact zero; and the thermal bath empties the ladder with 4.037 × 10⁻¹⁷³. Every number is one arithmetic, from one constants spine — and the exercises that follow run the arithmetic until it is yours.' },
    { kind: 'quiz', title: 'Checkpoint: the census, the ladder, the lines', items: [
      { q: 'How many orbitals does the n = 3 shell contain, and how many electron states once spin is counted?', options: ['9 orbitals and 18 states', '3 orbitals and 6 states', '6 orbitals and 12 states', '9 orbitals and 9 states', '18 orbitals and 36 states'], answer: 0, explain: 'The census is n² = 9 orbitals — one 3s, three 3p, five 3d — and each orbital doubles under the two spin projections, giving 2n² = 18 states. Counting only subshells (3) or only m projections (6) misses the multiplication; 18 orbitals doubles the wrong quantity.' },
      { q: 'Which list names every orbital of the n = 2 shell?', options: ['2s only', '2s and 2p', '2s, 2p and 2d', '2p only', '1s and 2s'], answer: 1, explain: 'The azimuthal range l = 0 … n − 1 gives l = 0 (the 2s orbital) and l = 1 (the three 2p orbitals) and nothing else. The letter d belongs to l = 2, which the cap l = n − 1 = 1 forbids in this shell — a 2d orbital does not exist.' },
      { q: 'The binding energy of the n = 4 level of hydrogen (reduced register) is', options: ['13.598287 eV', '3.399572 eV', '1.510921 eV', '0.849893 eV', '13.605693 eV'], answer: 3, explain: 'The ladder divides the reduced ground-state binding by n²: 13.598287/16 = 0.849893 eV. The 13.598287 value is the n = 1 rung, 3.399572 is n = 2 and 1.510921 is n = 3; 13.605693 eV is the bare infinite-mass ground energy, not any rung of the reduced ladder.' },
      { q: 'A hydrogen-like ion of nuclear charge Z: how do its energies and wavelengths compare with the bare Z = 1 ladder?', options: ['energies scale as Z and wavelengths as Z', 'energies scale as Z² and wavelengths as Z²', 'energies scale as Z and wavelengths as 1/Z', 'energies scale as Z² and wavelengths as 1/Z²', 'neither changes — only the nuclear mass shifts'], answer: 3, explain: 'The Coulomb prefactor carries Z², so E_1 = Z² × 13.605693 eV — He+ binds at 54.422772 eV. Wavelengths are h c divided by the gap, so they shrink as 1/Z²: the He+ 2→1 line sits at 30.376 nm, one quarter of the bare Lyman-alpha wavelength.' },
      { q: 'The dipole matrix element ⟨Y00|cos θ|Ylm⟩ couples l only to l ± 1. Which line therefore dies?', options: ['2p → 1s (Δl = −1)', '3p → 1s (Δl = −1)', '3s → 2p (Δl = +1)', '2p → 2s (Δl = −1, Δn = 0)', '1s → 3d (Δl = +2)'], answer: 4, explain: 'The s→d channel asks cos θ to cross two rungs of l; the witness integral ⟨Y00|cos θ|Y20⟩ = 0 exactly — odd symmetry cancels it. The p→s channels carry Δl = −1 and live (witness 0.57735027), and Δn = 0 is not an angular-momentum crime: 2p → 2s fails only if the energies forbid it, not the dipole rule.' },
    ] },
    { kind: 'exercises', title: 'Exercises: run the census arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'List every subshell of the n = 3 shell, give the orbital count of each, and show that the total equals n².',
          solution: [
            'Sol. Split: the l range, the per-subshell counts, then the total.',
            'The azimuthal range rule gives l = 0, 1, 2 for n = 3 — the 3s, 3p and 3d subshells.',
            'Each subshell holds 2l + 1 orbitals: 1 for 3s, 3 for 3p, 5 for 3d.',
            'Sum: 1 + 3 + 5 = 9 = 3² — the shell census of section 2, closed exactly.',
          ],
          answer: 'n = 3 carries 3s, 3p and 3d with 1 + 3 + 5 = 9 orbitals — the n² = 9 census (18 states with spin).' },
        { q: 'How many magnetic projections m does an l = 2 (d) orbital admit, and what are their values?',
          solution: [
            'Sol. Read the projection range rule directly.',
            'The magnetic range is m = −l, …, +l, so l = 2 admits five integers.',
            'They are m = −2, −1, 0, +1, +2 — the count 2l + 1 = 5 that the census sums.',
          ],
          answer: 'Five projections: m = −2, −1, 0, +1, +2 (2l + 1 = 5 for the d subshell).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the binding energy of the n = 2 rung of hydrogen from the reduced ground-state energy.',
          solution: [
            'Sol. Divide the ground binding by n².',
            'The ladder law: E_n = E_1/n² with E_1 = 13.598287 eV on the reduced register.',
            'E_2 = 13.598287/4 = 3.399572 eV — exactly one quarter of the ground depth.',
          ],
          answer: 'E_2 = 3.399572 eV, one quarter of the 13.598287 eV ground-state binding.' },
        { q: 'Compute the binding energy of the n = 3 rung of hydrogen and its ratio to the ground state.',
          solution: [
            'Sol. Apply the 1/n² law and form the ratio.',
            'E_3 = 13.598287/9 = 1.510921 eV.',
            'The ratio to the ground state is 1/9: the ladder compresses as n grows.',
          ],
          answer: 'E_3 = 1.510921 eV — one ninth of the ground-state binding.' },
        { q: 'Give the with-spin census of the first four shells and name the shell capacities it produces.',
          solution: [
            'Sol. Double the n² census, shell by shell.',
            'The orbital census is n² = 1, 4, 9, 16; each orbital carries two spin projections.',
            'With spin: 2n² = 2, 8, 18, 32 — the periodic table’s shell capacities.',
          ],
          answer: '2n² = 2, 8, 18, 32 for n = 1, 2, 3, 4 — the electron capacities of the first four shells.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Recompute the Lyman-alpha wavelength of hydrogen from the energy ladder, using h c = 1239.841984 eV·nm.',
          solution: [
            'Sol. Split: the gap from the ladder, then the wavelength from the gap.',
            'The 2→1 gap: ΔE = 13.598287 × (1 − 1/4) = 10.198715 eV.',
            'Convert: λ = h c/ΔE = 1239.841984/10.198715 = 121.5684 nm.',
            'Check: the Rydberg route 1/λ = R_H × 3/4 returns the same 121.5684 nm.',
          ],
          answer: 'λ(Lyman-α) = 121.5684 nm from ΔE = 10.198715 eV.',
          figures: [{ caption: 'the 2→1 arrow on the ladder with the gap and conversion that price Lyman-alpha', svg: qchemBSolFig1() }] },
        { q: 'Recompute the H-alpha wavelength of hydrogen (the 3→2 Balmer-alpha line) from the ladder.',
          solution: [
            'Sol. Take the 3→2 gap and convert.',
            'ΔE = 13.598287 × (1/4 − 1/9) = 13.598287 × 5/36 = 1.888651 eV.',
            'λ = 1239.841984/1.888651 = 656.4696 nm — the red line that named the Balmer series.',
          ],
          answer: 'λ(H-α) = 656.4696 nm from ΔE = 1.888651 eV.' },
        { q: 'Compute the thermal energy kT at 298.15 K in electron-volts.',
          solution: [
            'Sol. Multiply Boltzmann’s constant by the temperature, then convert.',
            'kT = 1.380649e-23 × 298.15 = 4.116405e-21 J.',
            'Divide by the electron charge: 4.116405e-21/1.602176634e-19 = 0.025693 eV.',
          ],
          answer: 'kT(298.15 K) = 0.025693 eV — one fortieth of an electron-volt.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the Boltzmann population ratio N₂/N₁ for hydrogen at 298.15 K and quote it in base ten.',
          solution: [
            'Sol. Split: the gap in thermal units, then the exponential.',
            'ΔE/kT = 10.198715/0.025693 = 396.95 thermal units deep.',
            'N₂/N₁ = exp(−396.95) = 4.037 × 10⁻¹⁷³.',
            'In base ten: log₁₀(N₂/N₁) = −172.39 — the honest quotation of a number this small.',
          ],
          answer: 'N₂/N₁ = 4.037 × 10⁻¹⁷³, log₁₀ = −172.39: the n = 2 room is empty at 298.15 K.' },
        { q: 'Compute the Lyman and Balmer series limits of hydrogen and explain why every series converges to one.',
          solution: [
            'Sol. Send the upper level to infinity in the Rydberg formula.',
            'The limit wavelength is λ_limit = n1²/R_H with R_H = 10967758.34 m⁻¹.',
            'Lyman (n1 = 1): 1/R_H = 91.176 nm; Balmer (n1 = 2): 4/R_H = 364.705 nm — exactly four times.',
            'Each series converges because the upper rungs crowd toward zero energy: the photon energy approaches the lower rung’s full binding and cannot exceed it.',
          ],
          answer: 'Lyman limit 91.176 nm; Balmer limit 364.705 nm — each series piles up against n1²/R_H.',
          figures: [{ caption: 'the series-limit zoom: n1²/R_H with the first two limits marked on the ruler', svg: qchemBSolFig2() }] },
        { q: 'Compute ⟨Y00|cos θ|Y10⟩ and ⟨Y00|cos θ|Y20⟩ and decide which dipole channel survives.',
          solution: [
            'Sol. Split: the living integral, then the dead one.',
            '⟨Y00|cos θ|Y10⟩: the integrand is cos²θ, whose polar integral is 2/3 and azimuthal loop 2π, leaving 1/√3 = 0.57735027 — the 0→1 channel lives.',
            '⟨Y00|cos θ|Y20⟩: the integrand is odd in u = cos θ, so the lobes cancel exactly and the integral is 0 — the 0→2 channel dies.',
            'Verdict: s→p lines carry Δl = +1 and radiate; s→d lines are forbidden by an exact zero, not a small number.',
          ],
          answer: '⟨Y00|cos θ|Y10⟩ = 0.57735027 (lives); ⟨Y00|cos θ|Y20⟩ = 0 (dies) — the Δl = ±1 rule, priced.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the He+ ladder: the ground-state binding energy and the 2→1 photon wavelength, on the bare register.',
          solution: [
            'Sol. Apply the Z² law with Z = 2.',
            'E_1(He+) = 4 × 13.605693 = 54.422772 eV.',
            'The 2→1 gap: 54.422772 × 0.75 = 40.817079 eV, so λ = 1239.841984/40.817079 = 30.376 nm.',
            'This is the line astronomers quote as HeII 303.8 Å — the register’s recombination honesty.',
          ],
          answer: 'E_1(He+) = 54.422772 eV; λ(2→1) = 30.376 nm (the HeII 303.8 Å line).',
          figures: [{ caption: 'the isoelectronic comparison: H beside He+ under the × Z² arrow', svg: qchemBSolFig3() }] },
        { q: 'Compute the Paschen and Brackett series limits of hydrogen.',
          solution: [
            'Sol. Continue the n1²/R_H pattern into the infrared.',
            'Paschen (n1 = 3): 9/R_H = 820.6 nm — rounding to one decimal per the register.',
            'Brackett (n1 = 4): 16/R_H = 1458.8 nm.',
            'Both limits sit far red of Balmer’s 364.705 nm: the ladder’s upper rungs price infrared photons.',
          ],
          answer: 'Paschen limit 820.6 nm; Brackett limit 1458.8 nm.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Price the Li2+ ladder: ground-state binding, the 2→1 wavelength, and the compression factor relative to the bare hydrogen line.',
          solution: [
            'Sol. Apply the Z² law with Z = 3.',
            'E_1(Li2+) = 9 × 13.605693 = 122.4512 eV.',
            'The 2→1 gap: 122.4512 × 0.75 = 91.838429 eV, so λ = 1239.841984/91.838429 = 13.5003 nm.',
            'Compression: the bare hydrogen 2→1 line is 121.5023 nm, and 121.5023/9 = 13.5003 nm — every wavelength divides by Z² exactly.',
          ],
          answer: 'E_1(Li2+) = 122.4512 eV; λ(2→1) = 13.5003 nm — one ninth of the bare Lyman-alpha 121.5023 nm.' },
        { q: 'Assemble the isoelectronic register: E_1 and the 2→1 wavelength for Z = 1, 2, 3, then name the one correction the bare register ignores.',
          solution: [
            'Sol. Build the Z-table from the bare spine, one row per nucleus.',
            'Z = 1: E_1 = 13.605693 eV, line 121.5023 nm; Z = 2: 54.422772 eV, line 30.376 nm; Z = 3: 122.4512 eV, line 13.5003 nm.',
            'The pattern is E_1 ∝ Z² and λ ∝ 1/Z² — the Coulomb prefactor carries Z² and nothing else in the equation knows the nucleus exists.',
            'The ignored correction: the finite nuclear mass (the reduced-mass replacement μ for m_e of lesson 4.1) — it shifts each ion’s ladder by a few parts in ten thousand, largest for the lightest nucleus, and lesson 4.1’s register prices it for hydrogen.',
          ],
          answer: 'E_1 = 13.605693, 54.422772, 122.4512 eV and λ(2→1) = 121.5023, 30.376, 13.5003 nm for Z = 1, 2, 3; the bare register ignores the finite-mass (reduced-mass) correction.' },
      ] },
    ] },
  ],
}

/* ==================================================================
 * seat C — lesson 4.3 "The Node Arithmetic"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE, rotation slot 10 chemistry). Prereqs: lesson 4.2
 * 'qchem-spherical-separation' (the radial/angular factorization)
 * and lesson 4.1's 'qchem-orbital-census' (the quantum numbers).
 * The GATE CY 2026 syllabus prices this seat's lines verbatim —
 * 'Hydrogen and hydrogen-like atoms: atomic orbitals; radial
 * distribution function' — and CSIR-NET prices 'the hydrogen atom,
 * including shapes of atomic orbitals'. This lesson is the chapter's
 * node seat: the node families, the ten-row census, the exact node
 * radii of 2s and 3s, the mean-radius ladder, the virial split, the
 * spherical-cap witnesses and the rms spread.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch04-wip/pin_check_qchem4.py (GREEN across the
 * six seats; the seat-C register lives in its SEAT 3 block). LAW:
 * ENGINE WINS OVER PROSE — no number outside the register.
 * STUDY-NEVER-REPRODUCE absolute: every figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton -> sections 1-3 + quiz + exercises ->
 * sections 4-7, self-check re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const qchemCPal = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — axes, ghost lines, dashes
  green: '#16a34a', // green — structure, s-family, main curves
  teal: '#0d9488', // teal — p-family, potential ledger
  amber: '#d97706', // amber — node markers, connectors
  orange: '#ea580c', // orange — totals, key values
  red: '#dc2626', // red — refusal accents (unused reserve)
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — separators
  mint: '#5eead4', // mint — faint grids
  white: '#ffffff',
}
const qchemCFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const qchemCR = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemC SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemCTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = qchemCPal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${qchemCPal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${qchemCR(x)}" y="${qchemCR(y)}" font-family="${qchemCFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = qchemCPal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${qchemCR(x1)}" y1="${qchemCR(y1)}" x2="${qchemCR(x2)}" y2="${qchemCR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemCDot = (x: number, y: number, color = qchemCPal.ink, r = 3.5): string =>
  `<circle cx="${qchemCR(x)}" cy="${qchemCR(y)}" r="${r}" fill="${color}"/>`

const qchemCRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${qchemCR(x)}" y="${qchemCR(y)}" width="${qchemCR(w)}" height="${qchemCR(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemCPoly = (pts: [number, number][], color = qchemCPal.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${qchemCR(p[0])},${qchemCR(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the node census grid: ten orbitals, stacked node squares */
const qchemCFig1 = (): string => {
  const p: string[] = []
  const rows: [string, number, number][] = [
    ['1s', 0, 0], ['2s', 1, 0], ['2p', 0, 1], ['3s', 2, 0], ['3p', 1, 1],
    ['3d', 0, 2], ['4s', 3, 0], ['4p', 2, 1], ['4d', 1, 2], ['4f', 0, 3],
  ]
  p.push(qchemCTxt(340, 30, 'the node census: radial + angular = n − 1', 14, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCTxt(97, 58, 'radial', 11, qchemCPal.green, 'middle', '700'))
  p.push(qchemCTxt(181, 58, 'angular', 11, qchemCPal.teal, 'middle', '700'))
  p.push(qchemCTxt(262, 58, 'total', 11, qchemCPal.orange, 'middle', '700'))
  rows.forEach(([name, rad, ang], i) => {
    const y = 84 + i * 36
    p.push(qchemCTxt(58, y + 6, name, 13, qchemCPal.ink, 'middle', '700'))
    if (rad === 0) {
      p.push(qchemCLine(86, y, 104, y, qchemCPal.mid, 1.6, '3 3'))
    } else {
      for (let k = 0; k < rad; k++) p.push(qchemCRect(84 + k * 26, y - 11, 22, 22, qchemCPal.green, qchemCPal.ink, 1.4))
    }
    if (ang === 0) {
      p.push(qchemCLine(86 + rad * 26, y, 104 + rad * 26, y, qchemCPal.mid, 1.6, '3 3'))
    } else {
      for (let k = 0; k < ang; k++) p.push(qchemCRect(84 + rad * 26 + k * 26, y - 11, 22, 22, qchemCPal.teal, qchemCPal.ink, 1.4))
    }
    p.push(qchemCTxt(262, y + 6, `= ${rad + ang}`, 13.5, qchemCPal.orange, 'middle', '700'))
  })
  p.push(qchemCRect(96, 452, 16, 16, qchemCPal.green, qchemCPal.ink, 1.2))
  p.push(qchemCTxt(120, 465, 'radial node — a sphere r = const about the nucleus', 11, qchemCPal.ink, 'start'))
  p.push(qchemCRect(400, 452, 16, 16, qchemCPal.teal, qchemCPal.ink, 1.2))
  p.push(qchemCTxt(424, 465, 'angular node — a plane or cone', 11, qchemCPal.ink, 'start'))
  return qchemCSvg(680, 484, 'The node census grid: ten hydrogen orbitals from 1s to 4f, each row stacking green squares for radial nodes and teal squares for angular nodes, totals 0, 1, 1, 2, 2, 2, 3, 3, 3, 3 — always n minus 1.', p)
}

/* Fig F2 — the 2s and 3s radial wavefunctions to scale with nodes */
const qchemCFig2 = (): string => {
  const p: string[] = []
  const X0 = 70
  const XS = 570 / 22 // px per unit of rho = r/a
  const xx = (rho: number): number => X0 + rho * XS
  // panel A: 2s, f = (2 - rho) exp(-rho/2), zero line y=130, 30 px per unit
  const yA = 130
  p.push(qchemCTxt(355, 44, '2s: R₂₀ ∝ (2 − ρ) exp(−ρ/2) — one radial node', 12.5, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(X0, yA, 640, yA, qchemCPal.mid, 1.6, '5 4'))
  const ptsA: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const rho = (i * 22) / 220
    ptsA.push([xx(rho), yA - (2 - rho) * Math.exp(-rho / 2) * 30])
  }
  p.push(qchemCPoly(ptsA, qchemCPal.green, 2.4))
  p.push(qchemCLine(xx(2), yA - 54, xx(2), yA + 24, qchemCPal.amber, 1.8, '4 3'))
  p.push(qchemCDot(xx(2), yA, qchemCPal.amber, 4))
  p.push(qchemCTxt(xx(2), yA + 40, 'node at 2a', 11, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCTxt(600, 78, 'inner lobe', 11, qchemCPal.green, 'middle', '700'))
  p.push(qchemCTxt(600, 94, 'then sign flip', 11, qchemCPal.green, 'middle'))
  // panel B: 3s, g = (27 - 18 rho + 2 rho²) exp(-rho/3), zero line y=350, 4 px per unit
  const yB = 350
  p.push(qchemCTxt(355, 214, '3s: R₃₀ ∝ (27 − 18ρ + 2ρ²) exp(−ρ/3) — two radial nodes', 12.5, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(X0, yB, 640, yB, qchemCPal.mid, 1.6, '5 4'))
  const ptsB: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const rho = (i * 22) / 220
    ptsB.push([xx(rho), yB - (27 - 18 * rho + 2 * rho * rho) * Math.exp(-rho / 3) * 4])
  }
  p.push(qchemCPoly(ptsB, qchemCPal.orange, 2.4))
  for (const [rho, lab] of [[1.901924, 'node 1.901924a'], [7.098076, 'node 7.098076a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), yB - 96, xx(rho), yB + 26, qchemCPal.amber, 1.8, '4 3'))
    p.push(qchemCDot(xx(rho), yB, qchemCPal.amber, 4))
    p.push(qchemCTxt(xx(rho), yB + 42, lab, 11, qchemCPal.amber, 'middle', '700'))
  }
  p.push(qchemCTxt(100, 250, 'core peak 27', 11, qchemCPal.orange, 'middle', '700'))
  p.push(qchemCTxt((xx(1.901924) + xx(7.098076)) / 2, 410, 'middle lobe dips negative', 11, qchemCPal.orange, 'middle'))
  p.push(qchemCTxt(480, 330, 'outer lobe: small, positive, long', 11, qchemCPal.orange, 'middle'))
  // shared axis
  p.push(qchemCLine(X0, 420, 640, 420, qchemCPal.ink, 1.8))
  for (const [rho, lab] of [[0, '0'], [5, '5a'], [10, '10a'], [15, '15a'], [20, '20a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), 420, xx(rho), 426, qchemCPal.ink, 1.6))
    p.push(qchemCTxt(xx(rho), 440, lab, 11, qchemCPal.ink, 'middle'))
  }
  p.push(qchemCTxt(638, 408, 'r in units of a (ρ = r/a)', 11, qchemCPal.tealInk, 'end'))
  return qchemCSvg(680, 470, 'Radial wavefunctions to scale: the 2s curve dies once at r = 2a; the 3s curve dies twice, at 1.901924a and 7.098076a, with a tall core peak, a negative middle lobe and a small positive outer lobe.', p)
}

/* Fig F3 — the mean-radius ladder: ten bars 1.5a .. 24a */
const qchemCFig3 = (): string => {
  const p: string[] = []
  const vals = [1.5, 6, 5, 13.5, 12.5, 10.5, 24, 23, 21, 18]
  const names = ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p', '4d', '4f']
  const cols = [qchemCPal.green, qchemCPal.green, qchemCPal.teal, qchemCPal.green, qchemCPal.teal, qchemCPal.amber, qchemCPal.green, qchemCPal.teal, qchemCPal.amber, qchemCPal.orange]
  const base = 370
  const S = 13 // px per a
  p.push(qchemCTxt(340, 30, 'the mean-radius ladder: ⟨r⟩ = (a/2)(3n² − l(l+1))', 14, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(60, base, 640, base, qchemCPal.ink, 1.8))
  vals.forEach((v, i) => {
    const x = 84 + i * 56
    const h = v * S
    p.push(qchemCRect(x, base - h, 34, h, cols[i], qchemCPal.ink, 1.4))
    p.push(qchemCTxt(x + 17, base - h - 8, `${v}a`, 12, qchemCPal.ink, 'middle', '700'))
    p.push(qchemCTxt(x + 17, base + 18, names[i], 12.5, qchemCPal.ink, 'middle', '700'))
  })
  p.push(qchemCTxt(340, 414, 'same shell: s above p above d above f — the larger l, the less the electron penetrates, the smaller its mean radius', 11.5, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(680, 430, 'Bar chart of the mean-radius ladder: 1.5a for 1s, 6a for 2s, 5a for 2p, 13.5a for 3s, 12.5a for 3p, 10.5a for 3d, 24a for 4s, 23a for 4p, 21a for 4d and 18a for 4f.', p)
}

/* Fig F4 — the 1s cumulative probability with the witnesses marked */
const qchemCFig4 = (): string => {
  const p: string[] = []
  const X0 = 90, XS = 180, Y0 = 380, YS = 320
  const xx = (rho: number): number => X0 + rho * XS
  const yy = (P: number): number => Y0 - P * YS
  const cap = (rho: number): number => 1 - Math.exp(-2 * rho) * (1 + 2 * rho + 2 * rho * rho)
  p.push(qchemCTxt(370, 26, 'the 1s cumulative probability P(r ≤ ρa)', 14, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCTxt(370, 45, 'P = 1 − exp(−2ρ)(1 + 2ρ + 2ρ²)', 11, qchemCPal.tealInk, 'middle'))
  for (const g of [0, 0.25, 0.5, 0.75, 1]) {
    p.push(qchemCLine(X0, yy(g), 650, yy(g), g === 0 ? qchemCPal.ink : qchemCPal.mint, g === 0 ? 1.8 : 1.2, g === 0 ? '' : '4 4'))
    p.push(qchemCTxt(80, yy(g) + 4, `${g}`, 10.5, qchemCPal.tealInk, 'end'))
  }
  for (const [rho, lab] of [[1, 'a'], [2, '2a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), Y0, xx(rho), 60, qchemCPal.mid, 1.4, '5 4'))
    p.push(qchemCTxt(xx(rho), 398, lab, 11.5, qchemCPal.ink, 'middle', '700'))
  }
  p.push(`<rect x="${qchemCR(xx(1))}" y="${qchemCR(yy(cap(2)))}" width="${qchemCR(xx(2) - xx(1))}" height="${qchemCR(yy(cap(1)) - yy(cap(2)))}" fill="${qchemCPal.amberPanel}" fill-opacity="0.6" stroke="none"/>`)
  const pts: [number, number][] = []
  for (let i = 0; i <= 180; i++) {
    const rho = (i * 3) / 180
    pts.push([xx(rho), yy(cap(rho))])
  }
  p.push(qchemCPoly(pts, qchemCPal.green, 2.6))
  p.push(qchemCLine(xx(1), yy(cap(1)), 310, 318, qchemCPal.mid, 1.4, '3 3'))
  p.push(qchemCDot(xx(1), yy(cap(1)), qchemCPal.amber, 4.5))
  p.push(qchemCTxt(314, 323, 'inside a: 0.32332358', 11.5, qchemCPal.amber, 'start', '700'))
  p.push(qchemCTxt(360, 216, 'annulus a → 2a: 0.43857311', 11.5, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCLine(xx(2), yy(cap(2)), 500, 162, qchemCPal.mid, 1.4, '3 3'))
  p.push(qchemCDot(xx(2), yy(cap(2)), qchemCPal.orange, 4.5))
  p.push(qchemCTxt(504, 168, 'beyond 2a: 0.23810331', 11, qchemCPal.orange, 'start', '700'))
  p.push(qchemCDot(xx(0.5), yy(cap(0.5)), qchemCPal.teal, 4.5))
  p.push(qchemCTxt(190, 374, 'inside a/2: 0.08030140', 11, qchemCPal.teal, 'start', '700'))
  p.push(qchemCLine(X0, Y0, 650, Y0, qchemCPal.ink, 1.8))
  p.push(qchemCTxt(370, 424, 'r in units of a (ρ = r/a)', 11.5, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(680, 440, 'The 1s cumulative probability curve rising from 0 to 1: 0.32332358 has accumulated inside one Bohr radius, 0.43857311 more arrives in the annulus to 2a, 0.23810331 remains beyond, 0.08030140 inside half a Bohr radius.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol 1 — the 3s node quadratic factored, roots marked */
const qchemCSol1 = (): string => {
  const p: string[] = []
  const X0 = 60, XS = 51, Z = 120, S = 3.0
  const xx = (rho: number): number => X0 + rho * XS
  const yy = (q: number): number => Z - q * S
  const q = (rho: number): number => 27 - 18 * rho + 2 * rho * rho
  p.push(qchemCTxt(280, 26, 'the 3s node quadratic q(ρ) = 27 − 18ρ + 2ρ²', 13, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(40, Z, 530, Z, qchemCPal.mid, 1.6, '5 4'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 180; i++) {
    const rho = (i * 9) / 180
    pts.push([xx(rho), yy(q(rho))])
  }
  p.push(qchemCPoly(pts, qchemCPal.orange, 2.4))
  for (const [rho, lab] of [[1.901924, '1.901924a'], [7.098076, '7.098076a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), Z - 10, xx(rho), Z + 26, qchemCPal.amber, 1.8, '4 3'))
    p.push(qchemCDot(xx(rho), Z, qchemCPal.amber, 4))
    p.push(qchemCTxt(xx(rho), Z + 42, lab, 11.5, qchemCPal.amber, 'middle', '700'))
  }
  p.push(qchemCLine(40, 210, 530, 210, qchemCPal.ink, 1.6))
  for (const [rho, lab] of [[0, '0'], [3, '3a'], [6, '6a'], [9, '9a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), 210, xx(rho), 215, qchemCPal.ink, 1.5))
    p.push(qchemCTxt(xx(rho), 230, lab, 10.5, qchemCPal.ink, 'middle'))
  }
  p.push(qchemCTxt(280, 250, 'R₃₀ flips sign at each root: +, −, + across the three lobes — two radial nodes', 10.5, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(560, 260, 'The 3s node quadratic drawn to scale, crossing zero at 1.901924 and 7.098076 Bohr radii, the two node radii of the 3s orbital.', p)
}

/* Sol 2 — the virial ledger bar of the 1s ground state */
const qchemCSol2 = (): string => {
  const p: string[] = []
  const Z = 100, S = 4.3 // px per eV
  const tH = 13.605693 * S, vH = 27.211386 * S
  p.push(qchemCTxt(280, 24, 'the virial ledger of the 1s ground state', 13, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(50, Z + 13.605693 * 4.3, 510, Z + 13.605693 * 4.3, qchemCPal.mid, 1.6, '6 4'))
  p.push(qchemCTxt(510, Z + 13.605693 * 4.3 - 8, 'E₁ = −13.605693 eV', 11.5, qchemCPal.tealInk, 'end', '700'))
  p.push(qchemCLine(50, Z, 510, Z, qchemCPal.ink, 1.8))
  p.push(qchemCTxt(46, Z + 4, '0', 10.5, qchemCPal.ink, 'end'))
  p.push(qchemCRect(110, Z - tH, 64, tH, qchemCPal.green, qchemCPal.ink, 1.6))
  p.push(qchemCTxt(184, Z - tH / 2 + 4, '⟨T⟩ = +13.605693 eV', 12, qchemCPal.green, 'start', '700'))
  p.push(qchemCRect(110, Z, 64, vH, qchemCPal.teal, qchemCPal.ink, 1.6))
  p.push(qchemCTxt(184, Z + 92, '⟨V⟩ = −27.211386 eV', 12, qchemCPal.teal, 'start', '700'))
  p.push(qchemCTxt(280, 236, 'twice as deep as high: ⟨V⟩ = 2E₁, ⟨T⟩ = −E₁, and the two bars sum to E₁', 11, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(560, 250, 'The virial ledger: the kinetic bar rises 13.605693 electronvolts above zero, the potential bar falls 27.211386 below it at exactly twice the height, and their sum is the dashed energy line.', p)
}

/* Sol 3 — the 2p probability budget at its most-probable sphere 4a */
const qchemCSol3 = (): string => {
  const p: string[] = []
  const CX = 165, CY = 135, R = 92
  const Ri = R * Math.sqrt(0.371163)
  p.push(qchemCTxt(280, 24, 'the 2p probability budget at its most-probable sphere r = 4a', 13, qchemCPal.ink, 'middle', '700'))
  p.push(`<circle cx="${CX}" cy="${CY}" r="${R}" fill="${qchemCPal.white}" stroke="${qchemCPal.ink}" stroke-width="2"/>`)
  p.push(`<circle cx="${CX}" cy="${CY}" r="${qchemCR(Ri)}" fill="${qchemCPal.amberPanel}" stroke="${qchemCPal.amber}" stroke-width="2"/>`)
  p.push(qchemCDot(CX, CY, qchemCPal.ink, 3))
  p.push(qchemCTxt(CX, CY - 10, 'inside 4a', 11.5, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCTxt(CX, CY + 10, '0.371163', 12.5, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCLine(CX + R, CY - 20, 330, CY - 22, qchemCPal.mid, 1.5, '3 3'))
  p.push(qchemCTxt(338, CY - 25, 'beyond 4a:', 12, qchemCPal.ink, 'start', '700'))
  p.push(qchemCTxt(338, CY - 6, '0.628837', 13, qchemCPal.orange, 'start', '700'))
  p.push(qchemCTxt(338, CY + 18, 'the mean ⟨r⟩ = 5a', 11, qchemCPal.tealInk, 'start'))
  p.push(qchemCTxt(338, CY + 36, 'lives out here', 11, qchemCPal.tealInk, 'start'))
  p.push(qchemCTxt(280, 248, '0.371163 inside the peak sphere, 0.628837 beyond — the tail owns the majority', 11, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(560, 260, 'The 2p probability budget: an inner disc holding 0.371163 of the probability inside the most-probable sphere of radius 4a, the remaining 0.628837 in the outer region where the mean radius 5a sits.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemC: Lesson = {
  id: 'qchem-node-arithmetic',
  number: '4.3',
  title: 'The Node Arithmetic',
  concepts: ['radial node', 'angular node', 'radial distribution function', 'expectation value', 'virial theorem', 'most probable radius', 'penetration'],
  objectives: [
    'Count radial nodes as n − l − 1, angular nodes as l, total nodes as n − 1, and fill the whole census table for the n = 1 through n = 4 shells',
    'Locate the radial nodes exactly: the 2s node at 2a and the 3s nodes at 1.901924a and 7.098076a',
    'Compute the mean-radius ladder from ⟨r⟩ = (a/2)(3n² − l(l+1)) — 1.5a through 24a — and contrast it with the most-probable radii',
    'Verify the virial split ⟨V⟩ = 2E, ⟨T⟩ = −E on the ground state: −27.211386 eV and +13.605693 eV against the hartree 27.211386 eV',
    'Compute spherical-cap probabilities for the 1s state — including the famous 0.32332358 inside one Bohr radius — and the rms spread 1.732051a',
  ],
  prerequisites: ['qchem-spherical-separation', 'qchem-orbital-census'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    /* ================= section 1 ================= */
    { kind: 'heading', text: 'Nodes: Where the Wave Dies' },
    { kind: 'para', text: 'Lesson 4.2 split every hydrogen wavefunction into a radial factor and an angular factor, and the census lesson handed each orbital its quantum numbers $n$, $l$, $m_l$. This lesson watches what those factors do with their ZEROS. A wavefunction that dies on a surface is as informative as one that lives: the surfaces where $\\psi = 0$ exactly carve the orbital into lobes, fix its symmetry, and decide how closely the electron may press toward the nucleus. The GATE 2026 CY syllabus asks for atomic orbitals and the radial distribution function in one breath — and the node arithmetic is the grammar of both.' },
    { kind: 'para', text: 'A zero of the wavefunction is not merely a small value. On a node the probability density is exactly zero: the electron is never found there — not rarely, NEVER. Between two adjacent nodes the wavefunction changes sign, and that sign structure is what later decides which orbital combinations bond and which cancel. Node counting is therefore not bookkeeping trivia; it is the first thing a chemist should ask of any new orbital. Get the nodes right and the shape, the peaks and the chemistry follow.' },
    { kind: 'callout', tone: 'definition', title: 'Node — the surface of exactly zero probability density', text: 'An orbital is said to possess a node if the wavefunction vanishes identically on a surface — $\\psi = 0$ at every point of the surface — so that the probability density is exactly zero there and the electron is never detected on it. A node that is a sphere of radius $r_0$ about the nucleus is radial; a node that is a plane or a cone through the nucleus is angular. In symbols: radial nodes satisfy $R_{nl}(r_0) = 0$, angular nodes satisfy $Y_l^{m_l} = 0$ on the surface.' },
    { kind: 'para', text: 'The two families partition the node budget, and the partition is exact. The radial family lives in the factor $R_{nl}$: each member is a sphere $r = r_0$, invisible from any single direction but fatal on its shell. The angular family lives in the spherical harmonic $Y_l^{m_l}$: each member is a plane or cone of directions, present at every radius but only along certain angles. One family owns the radii, the other owns the directions, and neither can borrow from the other.' },
    { kind: 'para', text: 'For example, the n = 3 shell already shows the partition at work in all three of its shapes. The 3s orbital, with l = 0, hides both its nodes in the radial factor — two spheres, no angular surfaces at all. The 3p orbital, with l = 1, splits the budget: one angular plane through the nucleus plus one radial sphere. The 3d orbital, with l = 2, spends everything on shape — two angular surfaces, no radial sphere anywhere. Three orbitals, three splits, one constant total: two nodes each.' },
    { kind: 'terms', items: [
      { term: 'radial node', def: 'A radial node is said to be a sphere of radius r₀ on which the radial factor R_nl vanishes identically, so the whole wavefunction dies there. The count is n − l − 1; the 2s node at 2a and the 3s pair at 1.901924a and 7.098076a are the canonical examples.' },
      { term: 'angular node', def: 'An angular node is said to be a surface through the nucleus — a plane or a cone — on which the angular factor Y vanishes identically. The count equals l, and an angular node never costs a radius: planes and cones are direction-blind to distance.' },
      { term: 'radial distribution function', def: 'The radial distribution function is said to be the probability of finding the electron between r and r + dr regardless of direction: P(r) dr = r²|R_nl(r)|² dr. Nodes of R_nl are zeros of P(r); peaks of P(r) are the most-probable radii of the lesson’s second half.' },
      { term: 'annulus probability', def: 'An annulus probability is said to be the probability of lying between two radii, P(r₁ ≤ r ≤ r₂) — the difference of two cumulative cap probabilities, and the natural budget unit for shells of space in this lesson’s sixth section.' },
    ] },
    { kind: 'para', text: 'Every row of the n = 3 reading obeys one law, and the law is worth deriving before any table confirms it. The radial factor of a hydrogen orbital contains the associated Laguerre polynomial of order n − l − 1, a polynomial with exactly n − l − 1 real positive roots; each root is a sphere where the function dies. The angular factor contains l nodal surfaces — l cones when m_l = ±l, planes otherwise. Add the counts and the l cancels: (n − l − 1) + l = n − 1. Every hydrogen orbital of shell n carries exactly n − 1 nodes, whatever its shape, whatever its orientation, whatever the nuclear charge.' },
    { kind: 'equation', latex: 'N_{\\text{radial}} + N_{\\text{angular}} = (n - l - 1) + l = n - 1', note: 'the total-node law: add the two families and l cancels — every orbital of shell n carries exactly n − 1 nodes, independent of shape and of Z. The law is the audit key for the whole census table of section 2.' },

    /* ================= section 2 ================= */
    { kind: 'heading', text: 'The Census Table' },
    { kind: 'para', text: 'Arithmetic you can carry into an exam hall should be arranged so the eye can audit it. The table below lists all ten orbitals of the n = 1 through n = 4 shells with their radial, angular and total node counts. No entry is independent: every row re-derives itself from n and l in two subtractions and one addition. What the table buys is not information but confidence — ten rows, one law, zero exceptions.' },
    { kind: 'table', caption: 'The full node census of the n = 1 through n = 4 shells — ten orbitals, one law: radial (n − l − 1) + angular (l) = total (n − 1).', head: ['orbital', 'radial nodes (n − l − 1)', 'angular nodes (l)', 'total nodes (n − 1)'], rows: [
      ['1s', '0', '0', '0'],
      ['2s', '1', '0', '1'],
      ['2p', '0', '1', '1'],
      ['3s', '2', '0', '2'],
      ['3p', '1', '1', '2'],
      ['3d', '0', '2', '2'],
      ['4s', '3', '0', '3'],
      ['4p', '2', '1', '3'],
      ['4d', '1', '2', '3'],
      ['4f', '0', '3', '3'],
    ] },
    { kind: 'para', text: 'Figure F1 lays the same census out as a grid, because eyes audit pictures faster than tables. Each orbital is a row: green squares count radial nodes, teal squares count angular nodes, and the orange total at the right never budges from n − 1. Read the picture twice, once down and once across, and the law becomes muscle memory.' },
    { kind: 'figure', caption: 'Figure F1 — the census as a grid: every orbital of the n = 1 to n = 4 shells stacks its radial nodes (green squares) and angular nodes (teal squares) into the same total n − 1 (orange). Down the s column the radial count climbs 0, 1, 2, 3; across each shell the total never moves.', svg: qchemCFig1() },
    { kind: 'para', text: 'Now the reading drill, which is the actual exam skill. Down the s column the radial count climbs 0, 1, 2, 3: an s orbital of shell n owns n − 1 concentric spheres, nested like the layers of an onion with the nucleus at the core. Across any row the total is frozen — 1s at zero, the n = 2 pair at one, the n = 3 trio at two, the n = 4 quartet at three. And within a shell, radial and angular counts trade places exactly: whatever the angular family gains, the radial family surrenders.' },
    { kind: 'callout', tone: 'warn', title: 'm_l never multiplies nodes', text: 'The magnetic number m_l rotates nodes but never creates them: the 2p orbital has one angular node whether m_l = 0 (the xy plane) or m_l = ±1 (a cone). Counting nodes per m_l is the classic census slip — the node budget is set by n and l alone. Orientation is free; count is not.' },
    { kind: 'example', title: 'Illustration: reading one census row', steps: [
      'Sol. The problem: audit the 4p row of the census against the total-node law — radial n − l − 1, angular l, total n − 1.',
      'For example, take n = 4, l = 1: the radial count reads 4 − 1 − 1 = 2 spheres; the angular count is l = 1, a single plane; the total is 3.',
      'Cross-check against the table: the 4p row reads 2, 1, 3 — audit passed.',
      'The same audit on 4f: 4 − 3 − 1 = 0 radial, l = 3 angular, total 3 — the f orbital spends its entire budget on shape and keeps no radial sphere at all.',
    ], answer: '4p: 2 radial + 1 angular = 3 total nodes = n − 1; the law audits every row in two subtractions.' },

    /* ================= section 3 ================= */
    { kind: 'heading', text: 'Locating the Radial Nodes' },
    { kind: 'para', text: 'Counting nodes is bookkeeping; locating them is physics. The census grants the 2s orbital one radial sphere and the 3s two, but it is silent about where those spheres sit — and the radii are examinable to six decimals. The strategy is uniform for every case: write the radial factor, discard every factor that cannot vanish, and solve what remains. For hydrogen the polynomial factor does all the dying; the exponential does none.' },
    { kind: 'para', text: 'Work in the dimensionless radius ρ = r/a throughout this section, with a = a₀ = 5.2917721e-11 m = 0.5291772 Å, the Bohr radius of the NIST CODATA constants spine. In this variable the 1s exponential reads exp(−ρ), the 2s reads exp(−ρ/2), and the 3s reads exp(−ρ/3) — the decay slows as n climbs, and that slowing is precisely the tail that later inflates every mean radius in the ladder of section 4.' },
    { kind: 'derivation', title: 'The node of the 2s radial factor', statement: 'Show that the 2s orbital dies on exactly one sphere and locate that sphere exactly.', steps: [
      { label: 'Assemble the radial factor', formula: 'R_{20}(r) = \\frac{1}{2\\sqrt{2}\\,a^{3/2}}\\,(2 - \\rho)\\,e^{-\\rho/2}, \\quad \\rho = r/a', explanation: 'The 2s solution of the radial equation carries a normalization constant, a linear polynomial and an exponential — the three pieces the associated Laguerre machinery produces at n = 2, l = 0.' },
      { label: 'Kill the harmless factors', explanation: 'The normalization constant, 1 over 2√2 times a to the minus 3/2, never vanishes, and the exponential exp(−ρ/2) is positive for every finite radius — neither can kill the function. A node can only come from the polynomial factor.' },
      { label: 'Solve and convert', formula: '2 - \\rho = 0 \\;\\Rightarrow\\; \\rho = 2 \\;\\Rightarrow\\; r = 2a', explanation: 'One root, one sphere: the single radial node of the 2s orbital is the surface r = 2a — inside it the radial factor is positive, outside it negative, and the sign flip is exactly what a radial node means.' },
    ], result: 'the 2s node is the sphere $r = 2a$ — one sign flip, one lobe inside, one lobe outside, exactly as the census promised.' },
    { kind: 'para', text: 'The node at 2a is worth a pause, because it is chemistry, not decoration. An inner lobe hugs the nucleus inside 2a; an outer lobe carries the wavefunction’s sign out into bonding territory. Two s orbitals on neighboring atoms can add constructively or destructively depending on how their lobes meet — the whole vocabulary of sigma bonding and antibonding is the node arithmetic of this section wearing chemist’s clothes. And the node itself is forbidden ground: a 2s electron is never detected ON the sphere r = 2a, though it passes through it in every radial story told about it.' },
    { kind: 'derivation', title: 'The two nodes of the 3s radial factor', statement: 'Solve the 3s radial factor for its zeros and locate both spheres to six decimal places.', steps: [
      { label: 'Write the radial factor', formula: 'R_{30}(r) \\propto \\left(27 - 18\\rho + 2\\rho^2\\right)e^{-\\rho/3}, \\quad \\rho = r/a', explanation: 'At n = 3, l = 0 the Laguerre polynomial is quadratic — the census promised two radial nodes, and a quadratic carries exactly two roots.' },
      { label: 'Kill the exponential', explanation: 'exp(−ρ/3) never vanishes for finite r, so the nodes are the roots of the quadratic alone: 27 − 18ρ + 2ρ² = 0.' },
      { label: 'Solve the quadratic', formula: '\\rho = \\frac{18 \\pm \\sqrt{324 - 216}}{4} = \\frac{18 \\pm \\sqrt{108}}{4} = \\frac{9 \\pm 3\\sqrt{3}}{2}', explanation: 'The discriminant 324 − 216 = 108 = 36 × 3 keeps √3 in the answer — the exact form survives, irrational and proud.' },
      { label: 'Convert both roots to radii', formula: '\\sqrt{3} = 1.732051: \\quad r_1 = 1.901924\\,a, \\quad r_2 = 7.098076\\,a', explanation: 'The minus root is the inner node, the plus root the outer; both spheres sit exactly where the 3s curve crosses zero in Figure F2 below.' },
    ], result: 'the 3s orbital dies twice: $r = 1.901924\\,a$ and $r = 7.098076\\,a$ — two sign-flip spheres, +, −, + across the three lobes.' },
    { kind: 'para', text: 'The pair of roots is not symmetric, and the asymmetry is physics again. The inner node sits close to the core at 1.901924a, where the density is enormous; the outer node floats at 7.098076a, out where the distribution is thin. Between them the middle lobe runs negative — its deepest excursion barely a seventh of the core peak’s height — and beyond the outer node a small positive lobe stretches the tail past 15a. Figure F2 shows both s curves to scale, and the scale is the honest teacher: the 3s core towers, the lobes whisper.' },
    { kind: 'figure', caption: 'Figure F2 — the 2s and 3s radial wavefunctions drawn to scale against r in units of a: the 2s dies once, at r = 2a; the 3s dies twice, at r = 1.901924a and r = 7.098076a, with a tall core peak, a negative middle lobe and a small positive outer lobe. The exponential factor never reaches zero — every node is a zero of the polynomial factor.', svg: qchemCFig2() },
    { kind: 'para', text: 'The census hides one more structural fact: why 2p, 3d and 4f carry no radial nodes at all. Every radial factor opens with $\\rho^l$ — the wavefunction is pinned to zero at the nucleus for any l above zero, pinned so hard that the polynomial that follows starts from that pin. For the circular states, l = n − 1, the Laguerre polynomial degenerates to a constant: nothing is left to change sign, so the radial factor never dies at any finite radius. The radial distribution of a circular state rises once from zero, peaks once at n²a, and decays once to infinity — one clean hump. That is precisely why 2p at 4a, 3d at 9a and 4f at 16a are the cleanest peaks in the chapter and lesson 4.5’s favorite witnesses.' },

    /* ================= section 4 ================= */
    { kind: 'heading', text: 'Where the Electron Lives: Mean versus Most Probable' },
    { kind: 'para', text: 'Two radii compete for the title of where the electron lives, and they are not the same number. The most probable radius is where the radial distribution P(r) peaks — the likeliest single shell for one detection. The mean radius ⟨r⟩ is the centroid — the average distance over every possible detection, each weighted by its probability. The two coincide only for symmetric distributions, and hydrogen’s exponential tail is pure asymmetry: every mean in this lesson sits beyond its peak.' },
    { kind: 'derivation', title: 'The mean-radius ladder', statement: 'Carry out the expectation-value integral of r for a general hydrogen orbital, and price the whole ten-orbital ladder from the result.', steps: [
      { label: 'State the integral', formula: '\\langle r \\rangle_{nl} = \\int_0^{\\infty} r\\,|R_{nl}(r)|^2\\,r^2\\,dr', explanation: 'The spherical separation of lesson 4.2 contributes the measure r²; the extra factor r is what an average of distance demands. The angular part integrates to one — the mean is blind to m_l and to orientation.' },
      { label: 'Insert the Laguerre machinery', formula: '\\langle r \\rangle_{nl} = \\frac{a}{2}\\left(3n^2 - l(l+1)\\right)', explanation: 'Three standard Laguerre integrals collapse into one line: the mean depends on n and l and on nothing else — not on m_l, not on the orientation, not separately on Z (the Bohr radius a already carries the Z scaling).' },
      { label: 'Run the ladder', explanation: '1s 1.5a; 2s 6a; 2p 5a; 3s 13.5a; 3p 12.5a; 3d 10.5a; 4s 24a; 4p 23a; 4d 21a; 4f 18a. Ten orbitals, two rules visible at once: down the s column the mean runs as 1.5n²a, and within each shell it falls as l(l+1) grows.' },
    ], result: '$\\langle r \\rangle = \\frac{a}{2}(3n^2 - l(l+1))$ — at fixed n the mean shrinks as l climbs: the 4s electron averages 24a, its 4f partner only 18a.' },
    { kind: 'equation', latex: '\\langle r \\rangle = \\frac{a}{2}\\left(3n^2 - l(l+1)\\right)', note: 'the mean-radius rule: 2s 6a against 2p 5a, 3s 13.5a against 3d 10.5a — at fixed n, the larger the l(l+1) subtracted, the smaller the centroid. Penetration is this subtraction made physical.' },
    { kind: 'para', text: 'The ladder rewards a slow read. Climb the shells at l = 0 and the means run 1.5a, 6a, 13.5a, 24a — near enough to 1.5n²a that the eye can extrapolate any s orbital without the formula. Hold the shell fixed and raise l instead: each step subtracts l(l+1) from 3n² and pulls the mean inward, because the centrifugal barrier of lesson 4.2 pushes amplitude away from the nucleus as angular momentum grows. The s electron penetrates to the very core; the f electron barely gets past the fence. The centroid remembers both tendencies in one number.' },
    { kind: 'para', text: 'For example, the circular states — the l = n − 1 orbitals — make the mean-versus-peak contrast crisp, because their radial distributions have a single clean hump and no node to blur the story. Three of them anchor the bridge to lesson 4.5, where the peaks become the star of the show:' },
    { kind: 'list', marker: 'roman', items: [
      'the 2p electron (n = 2, l = 1): mean 5a, most-probable radius 4a — the peak of its r⁴ exp(−r/a) distribution, and the sphere whose interior holds only 0.371163 of its probability;',
      'the 3d electron (n = 3, l = 2): mean 10.5a against a peak at 9a = n²a — no radial node anywhere, one clean hump, and still a full 1.5a of tail tax;',
      'the 4f electron (n = 4, l = 3): mean 18a against a peak at 16a = n²a — the least penetrating orbital of its shell, yet two whole Bohr radii of skirt beyond its crest.',
    ] },
    { kind: 'para', text: 'Figure F3 draws the whole ladder as ten bars — s states in green, p in teal, d in amber, f in orange. The staircase rises across each shell and drops within it, and the drop is the penetration effect drawn to scale: the 4f bar stands a full six Bohr radii shorter than the 4s bar of its own shell. No diagram in this chapter compresses more examinable arithmetic into one frame.' },
    { kind: 'figure', caption: 'Figure F3 — the mean-radius ladder ⟨r⟩ = (a/2)(3n² − l(l+1)) for all ten orbitals: 1.5a, 6a, 5a, 13.5a, 12.5a, 10.5a, 24a, 23a, 21a, 18a. Within one shell the bars fall as l climbs — penetration in one picture.', svg: qchemCFig3() },
    { kind: 'callout', tone: 'insight', title: 'One formula, two physics lessons', text: 'The ladder’s two behaviors are one physics: the nuclear pull writes the n² growth into every mean (the 1.5n²a climb of the s column), and the centrifugal barrier writes the l(l+1) subtraction (the fall within each shell). Penetration is not a vague metaphor — it is the term l(l+1), priced in Bohr radii. When an exam asks why 4s dwarfs 4f, the answer is one subtraction: 48a/2 against 36a/2.' },
    { kind: 'para', text: 'For the ground state the contrast is starkest of all: mean 1.5a, most probable radius a. The 1s electron is more likely to be detected at r = a than at any other single radius, yet its average distance is half a Bohr radius farther out. Nothing is contradictory in the pair: the crest is where the population is densest, the centroid is where it balances, and the exponential skirt — nearly a quarter of the probability beyond 2a, as section 6 will price — tips the balance outward. Every entry of the ladder carries the same tail tax, which is why mean stands above peak throughout.' },

    /* ================= section 5 ================= */
    { kind: 'heading', text: 'The Virial Split' },
    { kind: 'para', text: 'The energy ledger of a bound electron carries two entries — kinetic and potential — and most of quantum mechanics prices them by separate, painful integrals. For the Coulomb field it never has to: the virial theorem welds the two entries together, so one computed energy prices both. The weld is exact, it is stationary-state, and it is one of the few places where a quantum answer can be audited with nothing more than arithmetic.' },
    { kind: 'equation', latex: '\\langle 1/r \\rangle = \\frac{1}{n^2 a}', note: 'the Coulomb ledger: the mean inverse radius depends on n alone. Combined with ⟨V⟩ = −(e²/4πε₀)⟨1/r⟩ it rebuilds the ladder E_n = −13.605693/n² eV without ever pricing ⟨T⟩ separately — on the ground state ⟨1/r⟩ = 1/a and the potential debt is exactly one hartree.' },
    { kind: 'derivation', title: 'The virial split of the Coulomb energy', statement: 'Derive ⟨V⟩ = 2E_n and ⟨T⟩ = −E_n for any stationary state of the hydrogen atom, then price the ground-state ledger.', steps: [
      { label: 'State the theorem for the 1/r field', formula: '2\\langle T \\rangle + \\langle V \\rangle = 0', explanation: 'For a potential that grows as r to the power k, the virial relation reads 2⟨T⟩ = k⟨V⟩. The Coulomb field has k = −1, so 2⟨T⟩ = −⟨V⟩ — the kinetic and potential entries are locked in a fixed 2 : 1 opposition.' },
      { label: 'Add the definition of total energy', formula: '\\langle T \\rangle + \\langle V \\rangle = E_n', explanation: 'The total energy is the sum of its two stationary-state entries, and the spectrum already prices it: E_n = −13.605693/n² eV from the measured ladder of lesson 4.1.' },
      { label: 'Solve the pair', formula: '\\langle V \\rangle = 2E_n, \\qquad \\langle T \\rangle = -E_n', explanation: 'Two linear equations, two entries: the potential carries twice the total, negatively; the kinetic carries the total, positively. No wavefunction integral was harmed in the making of this result.' },
      { label: 'Price the ground state', formula: '\\langle V \\rangle = -27.211386\\ \\text{eV}, \\qquad \\langle T \\rangle = +13.605693\\ \\text{eV}', explanation: 'E₁ = −13.605693 eV, so the potential debt is −27.211386 eV and the kinetic credit +13.605693 eV. The debt’s size, 27.211386 eV, is the hartree — the atomic unit in which the rest of this book’s energies are quoted.' },
    ], result: '$\\langle V \\rangle = 2E_n$ and $\\langle T \\rangle = -E_n$: the ground state runs −27.211386 eV of potential against +13.605693 eV of kinetic, net −13.605693 eV — a 2 : 1 split, exact.' },
    { kind: 'para', text: 'The hartree deserves a sentence of dignity. One hartree is 27.211386 eV — twice the ground-state binding energy, the natural energy unit of the NIST CODATA atomic scale, the bracket in which ionizations and bond energies are denominated. On the ground state of hydrogen the books read cleanly: ⟨V⟩ = −1 hartree exactly, ⟨T⟩ = +0.5 hartree, E₁ = −0.5 hartree. Any table of atomic energies you will ever consult is written in this split’s currency.' },
    { kind: 'callout', tone: 'theorem', title: 'The virial theorem holds for every stationary Coulomb state', text: 'The split ⟨V⟩ = 2E_n, ⟨T⟩ = −E_n is not a ground-state accident. It holds for every stationary state of a 1/r potential — every n, every l, every m_l — and equally for every hydrogen-like ion, where rescaling by Z² moves the energies but never the ratio. What it refuses is anything non-stationary or non-Coulomb: a superposition of two shells keeps no such ledger, and a harmonic-oscillator field, with k = +2, splits 1 : 1 instead. The 2 : 1 ratio is the fingerprint of the inverse-square force itself.' },
    { kind: 'callout', tone: 'warn', title: 'The classic slip: doubling the wrong entry', text: 'The split is 2 : 1 with signs attached: ⟨V⟩ = 2E_n is negative, ⟨T⟩ = −E_n is positive. The common exam error prices the kinetic share as +27.211386 eV by doubling the magnitude on the wrong side — the kinetic entry is the SMALLER one, always. And the theorem audits stationary states only: a wave packet mid-collapse owes no virial ledger until it settles into an eigenstate.' },
    /* ================= section 6 ================= */
    { kind: 'heading', text: 'Spherical Cap Probabilities' },
    { kind: 'para', text: 'Nodes counted, averages priced — one ancient question remains. Draw a sphere of radius R about the nucleus: what is the chance of catching a ground-state electron inside it? The answer is a spherical cap probability, a single integral with a closed form, and its witnesses are among the most-quoted numbers in atomic physics. This section derives the form and then audits every witness against it.' },
    { kind: 'derivation', title: 'The spherical cap probability of the 1s state', statement: 'Integrate the 1s probability density over the ball r ≤ R and obtain the cumulative closed form behind every witness of this lesson.', steps: [
      { label: 'Set up the ball integral', formula: 'P(r \\le R) = \\int_0^R \\frac{1}{\\pi a^3}\\,e^{-2r/a}\\,4\\pi r^2\\,dr', explanation: 'The normalized 1s density is 1/(πa³) times the exponential of −2r/a; the 4πr² dr is the shell volume of the radial distribution, direction already averaged away by the spherical symmetry.' },
      { label: 'Swap to the dimensionless variable', formula: '\\rho = r/a: \\quad P = 4\\int_0^{\\rho_0} \\rho^2 e^{-2\\rho}\\,d\\rho', explanation: 'With ρ = r/a and ρ₀ = R/a the a³ factors cancel and the integral is pure dimensionless mathematics — the Bohr radius never appears inside the working, only in the final translation back to radii.' },
      { label: 'Integrate by parts, twice', formula: '\\int \\rho^2 e^{-2\\rho}\\,d\\rho = -\\tfrac{1}{2}\\rho^2 e^{-2\\rho} - \\tfrac{1}{2}\\rho e^{-2\\rho} - \\tfrac{1}{4}e^{-2\\rho}', explanation: 'Each integration by parts peels one power of ρ into the exponential; the boundary term at infinity dies because the exponential out-decays any polynomial.' },
      { label: 'Assemble and normalize', formula: 'P(r \\le \\rho_0 a) = 1 - e^{-2\\rho_0}\\left(1 + 2\\rho_0 + 2\\rho_0^2\\right)', explanation: 'As ρ₀ runs to infinity the bracket vanishes under the exponential and P runs to 1 — the normalization check; at ρ₀ = 0 the probability is 0. The cumulative curve is the one drawn in Figure F4 below.' },
      { label: 'Run the witnesses', explanation: 'ρ₀ = 1: 1 − 5e⁻² = 0.32332358. ρ₀ = 2: 1 − 13e⁻⁴ = 0.76189669. ρ₀ = 1/2: 1 − 2.5e⁻¹ = 0.08030140. Three radii, three closed-form decimals, zero numerics needed.' },
    ], result: '$P(r \\le \\rho a) = 1 - e^{-2\\rho}(1 + 2\\rho + 2\\rho^2)$ — the famous 0.32332358 inside one Bohr radius, 0.76189669 inside two, 0.08030140 inside half of one.' },
    { kind: 'para', text: 'Figure F4 plots the cumulative curve from 0 to 3 Bohr radii and marks its witnesses on the climb. Every decimal the lesson quotes about the 1s electron is one height on this curve, and the three marked heights — a third of the way up at a, three-quarters at 2a, a tenth at a/2 — are worth memorizing as a shape, not just as strings of digits.' },
    { kind: 'figure', caption: 'Figure F4 — the 1s cumulative probability P(r ≤ ρa) = 1 − exp(−2ρ)(1 + 2ρ + 2ρ²): 0.32332358 has accumulated inside one Bohr radius, 0.43857311 more arrives in the annulus out to 2a, 0.23810331 remains beyond, and only 0.08030140 lives inside a/2.', svg: qchemCFig4() },
    { kind: 'para', text: 'Read the witnesses off Figure F4 one at a time, because each teaches a different lesson about volume versus density. Inside one Bohr radius the answer is 0.32332358: the density is largest exactly at the nucleus, yet only 32.33 percent of the probability fits inside the first Bohr shell — the sphere is too small a stage for its own star. Push the boundary to 2a and the cumulative climbs to 0.76189669; the annulus between a and 2a contributed 0.43857311 all by itself, the single richest shell of space the ground state owns.' },
    { kind: 'para', text: 'At the other extreme, shrink the boundary to a/2: the inner core holds only 0.08030140. The paradox is instructive — the density near the nucleus dwarfs everything farther out, but a sphere of radius a/2 carries one-eighth the volume of the a-sphere, and volume is the multiplier that turns density into probability. Probability is a census of space, not a census of density; every mispriced cap answer on every exam is a casualty of forgetting which one integrates.' },
    { kind: 'para', text: 'Aim the same spherical question at the 2p electron and the point sharpens. Its radial distribution climbs as r⁴ and peaks at 4a, yet the sphere r ≤ 4a holds only 0.371163 of its probability — the closed form 1 − (103/3)e⁻⁴, confirmed by direct numeric summation of the dimensionless integral. Nearly 63 percent of the 2p electron lives beyond its own most-probable sphere, out where its mean radius of 5a sits. Peaks advertise; tails decide.' },
    { kind: 'example', title: 'Illustration: the annulus arithmetic', steps: [
      'Sol. The problem: using the two cap witnesses alone, build the full probability budget of the ground state over the three regions — inside a, the annulus a to 2a, and beyond 2a.',
      'For example, start from the caps: P(r ≤ a) = 0.32332358 and P(r ≤ 2a) = 0.76189669, both closed forms of the cumulative law.',
      'The annulus is a subtraction: 0.76189669 − 0.32332358 = 0.43857311 — no new integral needed, budgets inherit.',
      'The tail closes the books: 1 − 0.76189669 = 0.23810331, and indeed 0.32332358 + 0.43857311 + 0.23810331 = 1.00000000.',
      'The ranking — annulus first, core second, tail third — is the volume-versus-density contest of this section in its purest form.',
    ], answer: 'core 0.32332358 + annulus 0.43857311 + tail 0.23810331 = 1.00000000 — the annulus owns the largest share.' },

    /* ================= section 7 ================= */
    { kind: 'heading', text: 'The rms Radii and the Spread' },
    { kind: 'para', text: 'A centroid without a spread describes a crowd poorly, and a mean radius without a second moment describes an orbital just as poorly. The mean square ⟨r²⟩ is the natural next rung: it weights the far tail even more brutally than the mean does, and its square root — the rms radius — is the single number that measures how far the electron’s probability mass truly reaches.' },
    { kind: 'derivation', title: 'The rms radius and the spread', statement: 'Compute the second moment ⟨r²⟩ for a general hydrogen orbital, run its ten-row ladder, and set the rms radii against the means of section 4.', steps: [
      { label: 'Define the second moment', formula: '\\langle r^2 \\rangle_{nl} = \\int_0^{\\infty} r^2\\,|R_{nl}(r)|^2\\,r^2\\,dr = \\frac{a^2 n^2}{2}\\left(5n^2 + 1 - 3l(l+1)\\right)', explanation: 'The same measure as before with one more power of r, and the Laguerre machinery again collapses the integral into a polynomial rule in n and l — no m_l, no orientation.' },
      { label: 'Run the ladder', explanation: '1s 3a²; 2s 42a²; 2p 30a²; 3s 207a²; 3p 180a²; 3d 126a²; 4s 648a²; 4p 600a²; 4d 504a²; 4f 360a². The mean squares run as n⁴ — the tail’s leverage grows fast with size.' },
      { label: 'Take the root and compare', formula: '\\text{rms}_{1s} = \\sqrt{3}\\,a = 1.732051\\,a, \\qquad \\text{rms}_{2p} = \\sqrt{30}\\,a = 5.477226\\,a', explanation: 'The 1s rms of 1.732051a stands against a mean of 1.5a; the 2p rms of 5.477226a against a mean of 5a. In both cases the rms beats the mean, and the gap is the variance made visible.' },
    ], result: '$\\sqrt{\\langle r^2 \\rangle}$ exceeds $\\langle r \\rangle$ on every rung — 1.732051a against 1.5a for 1s, 5.477226a against 5a for 2p — because the exponential tail skews every hydrogen radial distribution outward.' },
    { kind: 'table', caption: 'The second moment ⟨r²⟩ and the mean radius ⟨r⟩ for the ten orbitals of the census — the raw material of the rms comparison.', head: ['orbital', '⟨r²⟩', 'mean radius ⟨r⟩'], rows: [
      ['1s', '3a²', '1.5a'],
      ['2s', '42a²', '6a'],
      ['2p', '30a²', '5a'],
      ['3s', '207a²', '13.5a'],
      ['3p', '180a²', '12.5a'],
      ['3d', '126a²', '10.5a'],
      ['4s', '648a²', '24a'],
      ['4p', '600a²', '23a'],
      ['4d', '504a²', '21a'],
      ['4f', '360a²', '18a'],
    ] },
    { kind: 'para', text: 'The rms-versus-mean honesty first: the rms always wins, on every rung of the ladder. A mean is a centroid; the rms, built from squares, hands the far tail a louder vote — and hydrogen’s tail always votes. The two pinned witnesses fix the pattern: 1.732051a against 1.5a for the ground state, 5.477226a against 5a for the 2p. Read the ratio instead of the gap and a subtler fact surfaces: the relative spread rms/mean actually falls along the ladder, from about 1.155 on 1s to about 1.054 on 4f. Absolute wobble grows with size; relative wobble shrinks — big orbitals are loose in Bohr radii but disciplined in percent.' },
    { kind: 'formula', name: 'Node census', latex: 'N_{\\text{radial}} = n - l - 1, \\quad N_{\\text{angular}} = l, \\quad N_{\\text{total}} = n - 1', note: 'the audit key of the whole lesson — fill any census row from two subtractions and one addition.' },
    { kind: 'formula', name: 'Mean radius', latex: '\\langle r \\rangle = \\frac{a}{2}\\left(3n^2 - l(l+1)\\right)', note: 'the centroid ladder 1.5a through 24a; at fixed n it falls as l(l+1) grows — penetration priced.' },
    { kind: 'formula', name: '1s cap probability', latex: 'P(r \\le \\rho a) = 1 - e^{-2\\rho}\\left(1 + 2\\rho + 2\\rho^2\\right)', note: 'witnesses 0.32332358 at ρ = 1, 0.76189669 at ρ = 2, 0.08030140 at ρ = 1/2; the annulus 0.43857311 and the tail 0.23810331 follow by subtraction.' },
    { kind: 'formula', name: 'Second moment', latex: '\\langle r^2 \\rangle = \\frac{a^2 n^2}{2}\\left(5n^2 + 1 - 3l(l+1)\\right)', note: 'rms 1.732051a for 1s and 5.477226a for 2p — the rms always exceeds the mean.' },
    { kind: 'callout', tone: 'exam', title: 'Priced here, verbatim', text: 'GATE CY 2026, Section-1 Structure, lists: ‘Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function.’ — this lesson is where that line is paid: the census table, the node radii, the mean-radius ladder and the radial-distribution witnesses all live above. CSIR-NET chemical sciences lists: ‘exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.’ — the hydrogen-atom clause is this chapter’s ground and the shapes clause is the census itself. NEET-UG and JEE Main drill the node counts n − l − 1, l and n − 1 as one-liners; CUET has asked the 32.33 percent witness directly. Exam-style: know 1.901924a, 7.098076a, the ladder 1.5a through 24a, and 0.32332358 cold.' },
    { kind: 'para', text: 'One bridge closes the lesson. The node arithmetic, the ladders and the ledger above are properties of the orbital alone — the wavefunction knows nothing yet of the electron’s private spin. Lesson 4.4 adds that spin and doubles every census this lesson built; lesson 4.5 will revisit the peaks first met here at 4a, 9a and 16a. The numbers will survive both additions — that is what makes them arithmetic.' },

    /* ================= quiz ================= */
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'A hydrogen orbital has quantum numbers n and l. Its TOTAL number of nodes (radial plus angular) is:',
        options: ['n − 1, independent of l', 'n − l − 1', 'l', 'n² − 1', '2n²'],
        answer: 0,
        explain: 'Radial nodes contribute n − l − 1 and angular nodes contribute l; added, the l cancels and the total is n − 1 for every orbital of shell n. The distractors are the radial count alone, the angular count alone, and shell-capacity formulas — none is the node total. Z never enters: the node arithmetic is pure hydrogen topology.' },
      { q: 'The two radial nodes of the 3s orbital sit at radii:',
        options: ['a and 2a', '1.901924a and 7.098076a', '1.5a and 13.5a', '3a and 6a', 'nowhere — 3s has no radial nodes'],
        answer: 1,
        explain: 'The 3s radial factor is proportional to (27 − 18ρ + 2ρ²) exp(−ρ/3); the exponential never vanishes, and the quadratic’s roots are (9 ± 3√3)/2, giving 1.901924a and 7.098076a. The 1.5a and 13.5a pair quotes mean radii, not nodes, and the census guarantees 3s exactly two radial spheres (n − l − 1 = 2).' },
      { q: 'Within the n = 4 shell, which orbital has the SMALLEST mean radius?',
        options: ['4s, at 24a', '4p, at 23a', '4d, at 21a', 'they all share one mean radius', '4f, at 18a'],
        answer: 4,
        explain: '⟨r⟩ = (a/2)(3n² − l(l+1)) falls as l(l+1) grows: 4s subtracts 0, 4p subtracts 2, 4d subtracts 6, 4f subtracts 12, so the ladder runs 24a, 23a, 21a, 18a and 4f sits lowest. The equal-radius option confuses the shell with its orbitals — penetration, not n alone, separates the means within one shell.' },
      { q: 'For the hydrogen ground state, the virial theorem splits the total energy E₁ = −13.605693 eV as:',
        options: ['⟨V⟩ = −27.211386 eV and ⟨T⟩ = +13.605693 eV', '⟨V⟩ = −13.605693 eV and ⟨T⟩ = −13.605693 eV', '⟨V⟩ = +13.605693 eV and ⟨T⟩ = −27.211386 eV', '⟨V⟩ = 0 and ⟨T⟩ = E₁', 'the split cannot be fixed without numerics'],
        answer: 0,
        explain: 'For the Coulomb field 2⟨T⟩ + ⟨V⟩ = 0, and with ⟨T⟩ + ⟨V⟩ = E₁ the pair solves to ⟨V⟩ = 2E₁ = −27.211386 eV and ⟨T⟩ = −E₁ = +13.605693 eV. Kinetic energy is positive by construction — a negative-kinetic option betrays the uncertainty principle — and the split follows from the theorem, not from numerics.' },
      { q: 'The probability that a ground-state hydrogen electron lies within ONE Bohr radius of the nucleus is:',
        options: ['exactly 0.5', '0.67667642', '0.91969860', '0.32332358', '0.08030140'],
        answer: 3,
        explain: 'P(r ≤ a) = 1 − 5e⁻² = 0.32332358 — the famous witness of the cap formula. 0.67667642 is the complement 5e⁻², the probability OUTSIDE a; 0.91969860 is 2.5e⁻¹, the complement of the inner core; 0.08030140 is the probability inside a/2. With continuous densities, volume — not density alone — is the arbiter.' },
    ] },

    /* ================= exercises ================= */
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the mean radius ⟨r⟩ of the 2p orbital from the ladder formula, then explain in one sentence why the answer exceeds the 2p most-probable radius of 4a.', solution: [
          'Sol. Split: the formula, the plug-in, the tail that pulls.',
          'The formula from the lesson: ⟨r⟩ = (a/2)(3n² − l(l+1)) — the centroid of the radial distribution.',
          'Plug in n = 2, l = 1: 3n² = 12 and l(l+1) = 2, so ⟨r⟩ = (a/2)(12 − 2) = (a/2)(10) = 5a.',
          'The contrast: the 2p radial distribution peaks at r = 4a, yet the mean sits at 5a — the exponential tail beyond the peak drags the average outward, and a mean is a centroid, never a crest.',
        ], answer: '⟨r⟩(2p) = 5a — larger than the 4a peak because the radial tail outweighs the inner deficit: the mean is a centroid, not a crest.' },
        { q: 'Compute the mean radius of the 3d orbital and state both its node count and its most-probable radius. Which of the three numbers would you quote for how far away the 3d electron lives, and why is the question honestly ambiguous?', solution: [
          'Sol. Split: the plug-in, the census, the honesty.',
          'Plug in n = 3, l = 2: 3n² = 27 and l(l+1) = 6, so ⟨r⟩ = (a/2)(27 − 6) = (a/2)(21) = 10.5a.',
          'The census: radial nodes n − l − 1 = 0 and angular nodes l = 2 — the 3d spends its whole node budget on shape, two cones, and keeps no radial sphere.',
          'Most probable: the circular-state rule puts the 3d radial peak at n²a = 9a.',
          'The honesty: mean 10.5a and peak 9a answer different questions — the mean is the centroid of the whole distribution, the peak is where a single detection is most likely, and neither is the distance.',
        ], answer: '⟨r⟩(3d) = 10.5a; nodes 0 radial + 2 angular; most-probable radius 9a — mean and peak differ, so how far needs a convention.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute ⟨r⟩ for the 3s orbital and for the 3d orbital, and use the two node counts to explain why the s electron’s mean radius is the largest in the n = 3 shell.', solution: [
          'Sol. Split: two plug-ins, then the census as the why.',
          'For 3s: n = 3, l = 0 gives ⟨r⟩ = (a/2)(27 − 0) = 13.5a.',
          'For 3d: the same shell with l = 2 gives (a/2)(27 − 6) = 10.5a — the ladder falls as l climbs.',
          'The census why: the 3s orbital carries two radial nodes at 1.901924a and 7.098076a, and beyond the outer node sits a live outer lobe whose tail reaches past 15a; the 3d has no radial nodes and no such far skirt.',
          'So the s electron both penetrates the core and haunts the outskirts — and both ends of that reach inflate its centroid to 13.5a, the shell maximum.',
        ], answer: '⟨r⟩(3s) = 13.5a against ⟨r⟩(3d) = 10.5a — the s orbital’s two radial nodes open an outer lobe whose tail inflates the mean.' },
        { q: 'The 4f electron is a circular-state electron. Compute its mean radius and its most-probable radius from the two rules of this lesson, and verify that the gap between them is exactly 2a.', solution: [
          'Sol. Split: the mean rule, the peak rule, the gap.',
          'Mean: ⟨r⟩ = (a/2)(3n² − l(l+1)) with n = 4, l = 3 — 3n² = 48, l(l+1) = 12, so ⟨r⟩ = (a/2)(48 − 12) = (a/2)(36) = 18a.',
          'Peak: the circular rule puts the radial maximum of any l = n − 1 state at n²a = 16a — the same rule that parked 2p at 4a and 3d at 9a.',
          'The gap: 18a − 16a = 2a, and it is the familiar tail tax — even the least-penetrating orbital of the shell carries an exponential skirt that lifts its centroid two Bohr radii beyond its crest.',
        ], answer: '⟨r⟩(4f) = 18a and peak 16a = n²a — the circular-state gap is exactly 2a, pure tail.' },
        { q: 'For the ground state of hydrogen, derive the probability that the electron lies within one Bohr radius of the nucleus, and interpret the result against the half-and-half intuition a classical shell model would suggest.', solution: [
          'Sol. Split: the cap formula, the witness, the interpretation.',
          'The cap formula of the lesson: P(r ≤ ρa) = 1 − exp(−2ρ)(1 + 2ρ + 2ρ²); at ρ = 1 it reads P(r ≤ a) = 1 − exp(−2)(1 + 2 + 2) = 1 − 5e⁻².',
          'Evaluate: e⁻² = 0.13533528, so 5e⁻² = 0.67667642 and P = 1 − 0.67667642 = 0.32332358.',
          'The interpretation: barely 32.33 percent inside a — the classical picture of a compact electron shell half-in and half-out is refuted; the density concentrates near the nucleus, but the volume of the outer shells of space wins the census.',
        ], answer: 'P(r ≤ a) = 1 − 5e⁻² = 0.32332358 — under one-third, not one-half: a nucleus-hugger with a long skirt.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive the INNER radial node of the 3s orbital: write the radial factor, discard the harmless terms, solve the quadratic, and quote the radius to six decimal places.', solution: [
          'Sol. Split: the factor, the exponential, the quadratic, the number.',
          'The 3s radial factor: R₃₀ ∝ (27 − 18ρ + 2ρ²) exp(−ρ/3) with ρ = r/a — a quadratic times an exponential.',
          'Discard the harmless: exp(−ρ/3) is positive for every finite r, so nodes come only from the quadratic.',
          'Solve 2ρ² − 18ρ + 27 = 0: ρ = (18 ± √(324 − 216))/4 = (18 ± √108)/4 = (9 ± 3√3)/2.',
          'The inner root: (9 − 3√3)/2 = (9 − 5.196152)/2 = 1.901924, and since ρ = r/a the inner node is the sphere r = 1.901924a.',
        ], answer: 'inner 3s node: r = 1.901924a — the smaller root of 27 − 18ρ + 2ρ² = 0.',
        figures: [{ caption: 'the 3s node quadratic q(ρ) = 27 − 18ρ + 2ρ² drawn to scale, its two roots crossing zero at ρ = 1.901924 and ρ = 7.098076 — the inner and outer node radii in units of a.', svg: qchemCSol1() }] },
        { q: 'Continue the same quadratic to the OUTER 3s node, then map the sign of R₃₀ in the three regions it cuts: inside the inner node, between the nodes, and beyond the outer node.', solution: [
          'Sol. Split: the outer root, then the sign map.',
          'The outer root: (9 + 3√3)/2 = (9 + 5.196152)/2 = 7.098076, so the outer node is the sphere r = 7.098076a.',
          'The sign map: at ρ = 0 the quadratic reads 27, positive — so R₃₀ is positive inside 1.901924a.',
          'Between the nodes the quadratic dips negative (its vertex sits at ρ = 4.5 with value −13.5), so R₃₀ is negative on 1.901924a below r below 7.098076a.',
          'Beyond 7.098076a the quadratic is positive again and only the exponential tames it: R₃₀ positive — the far outer lobe where the 3s tail lives and where the mean radius gathers its excess.',
        ], answer: 'outer 3s node: r = 7.098076a; sign pattern +, −, + across the three regions — the two sign flips ARE the two radial nodes.' },
        { q: 'How likely is a ground-state electron to be found beyond TWO Bohr radii? Derive the tail probability from the cap formula and quote it to eight decimal places.', solution: [
          'Sol. Split: the cap at ρ = 2, then the tail.',
          'Cap formula at ρ = 2: P(r ≤ 2a) = 1 − exp(−4)(1 + 4 + 8) = 1 − 13e⁻⁴.',
          'Evaluate: e⁻⁴ = 0.01831564, so 13e⁻⁴ = 0.23810331 and P(r ≤ 2a) = 0.76189669.',
          'The tail: P(r above 2a) = 1 − 0.76189669 = 0.23810331 — nearly a quarter of the ground-state probability lives beyond two Bohr radii.',
          'Check: the same 13e⁻⁴ is the lesson’s pinned witness, and the annulus exercise turns the two caps into a full budget of space.',
        ], answer: 'P(r above 2a) = 13e⁻⁴ = 0.23810331 — 23.81 percent of the 1s probability lies beyond 2a.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Build the probability budget of the ground state for the annulus a to 2a: combine the two cap witnesses of this lesson, quote the annulus probability, and say which of the three regions — core, annulus, tail — owns the largest share.', solution: [
          'Sol. Split: cap minus cap, then the budget.',
          'Inside a: P(r ≤ a) = 1 − 5e⁻² = 0.32332358. Within 2a: P(r ≤ 2a) = 1 − 13e⁻⁴ = 0.76189669.',
          'The annulus is the difference: P(a ≤ r ≤ 2a) = 0.76189669 − 0.32332358 = 0.43857311.',
          'The budget: core 0.32332358, annulus 0.43857311, tail 0.23810331 — they sum to 1.00000000, as any honest budget must.',
          'The verdict: the annulus owns the largest share, 43.86 percent, even though the density is largest at the center — volume beats density in the middle shells of space.',
        ], answer: 'P(a ≤ r ≤ 2a) = 0.43857311 — the annulus is the richest region, ahead of the core 0.32332358 and the tail 0.23810331.' },
        { q: 'Apply the virial theorem to the hydrogen ground state: price the mean potential energy ⟨V⟩ through the mean inverse radius ⟨1/r⟩ = 1/(n²a), and reconcile the result with 2E₁.', solution: [
          'Sol. Split: the ledger identity, the price, the reconciliation.',
          'The identity: ⟨V⟩ = −(e²/4πε₀)⟨1/r⟩, and the lesson’s ledger gives ⟨1/r⟩ = 1/(n²a) — on the ground state, ⟨1/r⟩ = 1/a.',
          'Price it: ⟨V⟩ = −(e²/4πε₀a) = −27.211386 eV — exactly one hartree of Coulomb debt.',
          'The reconciliation: E₁ = −13.605693 eV, and the virial theorem for the Coulomb field demands ⟨V⟩ = 2E₁ = −27.211386 eV — the two routes agree to every quoted digit.',
        ], answer: '⟨V⟩ = −27.211386 eV = 2E₁ — the full ground-state potential debt, one hartree.',
        figures: [{ caption: 'the virial ledger of the 1s ground state: the kinetic bar +13.605693 eV above the zero line, the potential bar −27.211386 eV below it at exactly twice the height, and the dashed energy line E₁ = −13.605693 eV where the two balance.', svg: qchemCSol2() }] },
        { q: 'Price the mean kinetic energy ⟨T⟩ of the hydrogen ground state from the virial split, verify the ledger ⟨T⟩ + ⟨V⟩ = E₁, and explain why the kinetic energy of a bound Coulomb system is POSITIVE even though the total energy is negative.', solution: [
          'Sol. Split: the split, the ledger, the sign honesty.',
          'The virial split: ⟨T⟩ = −E_n for the Coulomb field, so on the ground state ⟨T⟩ = −E₁ = +13.605693 eV.',
          'The ledger: ⟨T⟩ + ⟨V⟩ = 13.605693 − 27.211386 = −13.605693 eV, which is E₁ exactly — the books close.',
          'The sign honesty: kinetic energy is a sum of squared contributions, positive by construction; zero kinetic energy would put the electron at rest at the bottom of the well, and the uncertainty principle forbids exactly that.',
          'The balance: binding is the bookkeeping of signs — the potential debt, 2⟨T⟩ in magnitude, outweighs the kinetic credit ⟨T⟩, and the net −⟨T⟩ = −13.605693 eV is what holds the atom together.',
        ], answer: '⟨T⟩ = +13.605693 eV = −E₁; the ledger closes (⟨T⟩ + ⟨V⟩ = E₁) and the positivity is the uncertainty principle at work.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Compute the mean square radius ⟨r²⟩ and the rms radius of the 1s orbital, then quantify the spread: how many Bohr radii separate the rms radius from the mean radius of 1.5a, and what does the excess measure?', solution: [
          'Sol. Split: the second-moment formula, the root, the spread.',
          'The formula: ⟨r²⟩ = (a²n²/2)(5n² + 1 − 3l(l+1)); for 1s, n = 1 and l = 0 give ⟨r²⟩ = (a²/2)(5 + 1) = 3a².',
          'The root: rms = √(3a²) = √3 a = 1.732051a.',
          'The spread: the mean is 1.5a, so the rms exceeds it by 0.232051a — about 15 percent.',
          'What the excess measures: the variance ⟨r²⟩ − ⟨r⟩² = 3a² − 2.25a² = 0.75a² — the radial distribution is not a spike at 1.5a but a skew shape with a long exponential tail, and the rms, being tail-sensitive, sits above the centroid.',
        ], answer: '⟨r²⟩ = 3a², rms = 1.732051a against ⟨r⟩ = 1.5a — the 0.232051a excess is the tail-skew of the 1s distribution.' },
        { q: 'Compute ⟨r²⟩ and the rms radius of the 2p orbital, and compare with its mean radius of 5a. Then compare the ratio rms/mean for 2p against the ratio for 1s and say which orbital is relatively more spread.', solution: [
          'Sol. Split: the plug-in, the root, the ratio.',
          'Plug in n = 2, l = 1: ⟨r²⟩ = (a²·4/2)(5·4 + 1 − 3·2) = 2a²(20 + 1 − 6) = 2a²(15) = 30a².',
          'The root: rms = √30 a = 5.477226a.',
          'The ratios: for 2p, rms/mean = 5.477226/5 = 1.0954; for 1s, 1.732051/1.5 = 1.1547.',
          'The verdict: 1s is the relatively wider orbital — its 15.5 percent rms excess over the mean beats 2p’s 9.5 percent, because the 1s shape is stretched by BOTH the inner penetration lobe and the far tail.',
        ], answer: '⟨r²⟩(2p) = 30a², rms = 5.477226a vs mean 5a (ratio 1.0954); 1s’s ratio 1.1547 wins — the 1s distribution is relatively more spread.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Translate, then integrate: find the probability that a ground-state electron lies within HALF a Bohr radius, r below a/2. Be explicit about the change of variable before you apply the cap formula.', solution: [
          'Sol. Split: the variable change, the cap, the number.',
          'The cap formula is written in ρ = r/a, so the bound r below a/2 becomes ρ below 1/2 — halve the radius, halve the dimensionless variable.',
          'Apply the formula at ρ₀ = 1/2: P = 1 − exp(−1)(1 + 1 + 2 × 1/4) = 1 − 2.5e⁻¹.',
          'Evaluate: e⁻¹ = 0.36787944, so 2.5e⁻¹ = 0.91969860 and P = 0.08030140.',
          'The reading: only 8.03 percent inside half a Bohr radius — the density is enormous there, but a sphere of radius a/2 carries only one-eighth the volume of the a-sphere, and volume wins.',
        ], answer: 'P(r ≤ a/2) = 1 − 2.5e⁻¹ = 0.08030140 — 8.03 percent: tiny volume beats huge density.' },
        { q: 'The 2p electron’s radial distribution peaks at 4a. Set up the dimensionless integral for the probability of finding the 2p electron inside its own most-probable sphere, quote the numerically integrated value, and reconcile it with the mean radius ⟨r⟩ = 5a.', solution: [
          'Sol. Split: the density, the integral, the reconciliation.',
          'The 2p radial density: from R₂₁ ∝ (r/a) exp(−r/2a), the radial probability density is proportional to r⁴ exp(−r/a) — a ρ⁴ rise against an exponential fall, peaking exactly at r = 4a.',
          'The integral: with x = r/a, the wanted probability is the ratio of the integral of x⁴ exp(−x) from 0 to 4 to the same integral from 0 to infinity.',
          'Carried out: the closed form is 1 − (103/3)e⁻⁴, and direct numeric summation gives 0.371163 — barely 37 percent inside the peak sphere.',
          'The reconciliation: the mean ⟨r⟩ = 5a lies OUTSIDE the 4a sphere — the region beyond 4a carries 62.88 percent of the probability and drags the centroid outward, the mean-versus-peak honesty of the whole lesson in one number.',
        ], answer: 'P(2p inside 4a) = 0.371163 — the peak sphere owns only 37 percent; the mean 5a lives in the outer region.',
        figures: [{ caption: 'the 2p probability budget at its most-probable sphere: 0.371163 of the probability inside r = 4a (shaded core) against 0.628837 beyond it — the mean radius 5a falls in the outer region.', svg: qchemCSol3() }] },
      ] },
    ] },
  ],
}

/* ==================================================================
 * seat D — lesson 4.4 "The Spin Added"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). Prereqs: lesson 4.3
 * 'qchem-orbital-census' (the radial census) and lesson 4.2's
 * 'qchem-commutator-pair' (the angular-momentum ladder). The GATE CY
 * 2026 syllabus prices this seat's lines verbatim — 'electron spin;
 * Pauli exclusion principle' — and CSIR-NET prices 'orbital and spin
 * angular momenta'. This lesson is the chapter's spin seat: the
 * Stern-Gerlach verdict, the spin postulate, the s(s+1) algebra, the
 * magnetic energy ledger, the Zeeman triplet, the alpha^2 fine-structure
 * census and the 2n^2 spin-doubling that opens chapter 5.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch04-wip/pin_check_qchem4.py (GREEN 273/273 across
 * the six seats; the seat-D register lives in its SEAT 4 block) and is
 * recomputed by the engine docs/research/qchem-ch04-wip/v-qchem404.ts.
 * Official ground that fires the register: the GATE CY 2026 syllabus
 * 'Structure' lines (re-verified verbatim), the CSIR-NET chemical-sciences
 * syllabus, the NIST CODATA-2018 constants spine, and OpenStax University
 * Physics vol. 3 sec. 8.3/8.4. LAW: ENGINE WINS OVER PROSE — no number
 * outside the register. STUDY-NEVER-REPRODUCE absolute: every figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton -> figures -> prose -> quiz -> exercises,
 * engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const cD = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, axes, ghost lines
  green: '#16a34a', // green — structure strokes, spin-up side
  teal: '#0d9488', // teal — secondary accents, spin-down side
  amber: '#d97706', // amber — connectors, ticks, markers
  orange: '#ea580c', // orange — highlights, key values
  red: '#dc2626', // red — refuted predictions, classical failure
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — glow fills
  mint: '#5eead4', // mint — faint grids, field arrows
  white: '#ffffff',
}
const fD = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rD = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemD SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemDTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cD.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cD.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rD(x)}" y="${rD(y)}" font-family="${fD}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemDLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cD.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rD(x1)}" y1="${rD(y1)}" x2="${rD(x2)}" y2="${rD(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemDDot = (x: number, y: number, color = cD.ink, r = 3.5): string =>
  `<circle cx="${rD(x)}" cy="${rD(y)}" r="${r}" fill="${color}"/>`

const qchemDRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rD(x)}" y="${rD(y)}" width="${rD(w)}" height="${rD(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemDArrow = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemDLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rD(x2)},${rD(y2)} ${rD(bx + px * 4.5)},${rD(by + py * 4.5)} ${rD(bx - px * 4.5)},${rD(by - py * 4.5)}" fill="${color}"/>`
}

const qchemDPoly = (pts: [number, number][], color = cD.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${rD(p[0])},${rD(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemDPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${cD.amberPanel}" stroke="${cD.ink}" stroke-width="1.5"/>` + qchemDTxt(cx, y + size + 4, s, size, cD.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the spin cone: |S| = 0.86602540 hbar precessing at 54.7356 deg */
const qchemDFig1 = (): string => {
  const p: string[] = []
  const OX = 300, OY = 260, K = 150 // px per hbar
  const zTop = OY - K * 0.5 // S_z = +0.5 hbar
  const zBot = OY + K * 0.5
  const rx = Math.sqrt(0.5) * K, ry = 26 // cone mouth (perspective-squashed)
  // field axis through both cones
  p.push(qchemDLine(OX, OY, OX, 78, cD.mid, 1.6, '6 4'))
  p.push(qchemDArrow(OX, 96, OX, 58, cD.ink, 2.2))
  p.push(qchemDTxt(OX + 12, 64, 'B along +z', 12, cD.ink, 'start', '700'))
  // upper cone (m_s = +1/2): mouth ellipse, back arc dashed, slant walls
  p.push(`<ellipse cx="${OX}" cy="${zTop}" rx="${rD(rx)}" ry="${ry}" fill="none" stroke="${cD.mid}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  p.push(`<path d="M ${OX - rx} ${zTop} A ${rD(rx)} ${ry} 0 0 0 ${OX + rx} ${zTop}" fill="${cD.amberPanel}" fill-opacity="0.35" stroke="none"/>`)
  p.push(qchemDLine(OX, OY, OX - rx, zTop, cD.green, 1.8))
  p.push(qchemDLine(OX, OY, OX + rx, zTop, cD.green, 1.8))
  // the spin vector on the front of the upper cone
  const vx = OX + rx * 0.82, vy = zTop + ry * 0.57
  p.push(qchemDArrow(OX, OY, vx, vy, cD.green, 3))
  p.push(qchemDDot(OX, OY, cD.ink, 4))
  // the projection tick and drop line
  p.push(qchemDLine(vx, vy, OX, vy, cD.mid, 1.4, '3 3'))
  p.push(qchemDLine(OX, OY, OX, zTop, cD.teal, 3))
  p.push(qchemDTxt(OX - 16, (OY + zTop) / 2 + 4, 'S_z = +0.5 ħ', 12, cD.teal, 'end', '700'))
  p.push(qchemDTxt(vx + 10, vy - 8, '|S| = 0.86602540 ħ', 12.5, cD.green, 'start', '700'))
  // the tilt arc with the magic angle
  p.push(`<path d="M ${OX} ${OY - 62} A 62 62 0 0 1 ${rD(OX + 43)} ${rD(OY - 43)}" fill="none" stroke="${cD.orange}" stroke-width="2"/>`)
  p.push(qchemDTxt(OX + 14, OY - 72, '54.7356°', 12.5, cD.orange, 'start', '700'))
  p.push(qchemDTxt(OX + 14, OY - 56, 'cos θ = 0.5/0.86602540 = 0.57735', 10.5, cD.mid, 'start'))
  // precession arrow on the cone mouth
  p.push(`<path d="M ${OX + rx * 0.9} ${zTop - ry * 0.8} A ${rD(rx * 0.92)} ${rD(ry * 0.9)} 0 0 0 ${OX - rx * 0.9} ${zTop - ry * 0.8}" fill="none" stroke="${cD.amber}" stroke-width="2"/>`)
  p.push(qchemDTxt(OX + rx + 14, zTop - 18, 'the vector precesses on the cone', 11, cD.amber, 'start', '700'))
  // lower cone (m_s = -1/2): mirrored, teal
  p.push(`<ellipse cx="${OX}" cy="${zBot}" rx="${rD(rx)}" ry="${ry}" fill="none" stroke="${cD.mid}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  p.push(qchemDLine(OX, OY, OX - rx, zBot, cD.teal, 1.8))
  p.push(qchemDLine(OX, OY, OX + rx, zBot, cD.teal, 1.8))
  const vx2 = OX + rx * 0.82, vy2 = zBot - ry * 0.57
  p.push(qchemDArrow(OX, OY, vx2, vy2, cD.teal, 3))
  p.push(qchemDLine(OX, OY, OX, zBot, cD.teal, 3, '6 4'))
  p.push(qchemDTxt(OX - 16, (OY + zBot) / 2 + 4, 'S_z = −0.5 ħ', 12, cD.teal, 'end', '700'))
  p.push(qchemDTxt(vx2 + 10, vy2 + 14, 'm_s = −1/2 member', 11, cD.teal, 'start', '700'))
  p.push(qchemDTxt(vx + 10, vy + 16, 'm_s = +1/2 member', 11, cD.green, 'start', '700'))
  p.push(qchemDPill(340, 396, 'two projections only: m_s = ±1/2 — the census that doubles every orbital', 12))
  return qchemDSvg(680, 420, 'The spin cone: the spin vector of magnitude 0.86602540 hbar precessing on a cone tilted 54.7356 degrees from the field axis, with projection S_z of plus or minus 0.5 hbar marked for the two members, the cosine of the tilt 0.5 divided by 0.86602540 equal to 0.57735, and the two cones drawn about one field axis B along +z.', p)
}

/* Fig F2 — the Stern-Gerlach verdict: the Ag beam splits into two spots */
const qchemDFig2 = (): string => {
  const p: string[] = []
  const beamY = 190
  // oven
  p.push(qchemDRect(36, 160, 74, 60, cD.orangePanel, cD.amber, 2))
  p.push(qchemDTxt(73, 186, 'Ag oven', 12, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(73, 204, '5s¹ outer electron', 10, cD.amber, 'middle'))
  // collimator
  p.push(qchemDRect(146, 138, 14, 26, cD.amberPanel, cD.ink, 1.6))
  p.push(qchemDRect(146, 216, 14, 26, cD.amberPanel, cD.ink, 1.6))
  p.push(qchemDTxt(153, 262, 'collimator', 10.5, cD.tealInk, 'middle'))
  // incoming beam
  p.push(qchemDArrow(112, beamY, 148, beamY, cD.teal, 2.4))
  p.push(qchemDArrow(162, beamY, 240, beamY, cD.teal, 2.4, '7 4'))
  // magnet poles: sharp wedge above (N), grooved plate below (S)
  p.push(qchemDPoly([[250, 96], [396, 96], [323, 148]], cD.red, 2.2, cD.orangePanel))
  p.push(qchemDTxt(323, 88, 'sharp wedge (N)', 11, cD.red, 'middle', '700'))
  p.push(qchemDRect(250, 232, 146, 26, cD.amberPanel, cD.red, 2))
  p.push(qchemDTxt(323, 250, 'grooved plate (S)', 11, cD.red, 'middle', '700'))
  p.push(qchemDTxt(323, 274, 'field gradient ∂B/∂z — the wedge makes the force', 10.5, cD.mid, 'middle'))
  // field arrows between poles
  for (const [fx1, fy1, fy2] of [[286, 226, 152], [323, 226, 152], [360, 226, 152]] as [number, number, number][]) {
    p.push(qchemDArrow(fx1, fy1, fx1, fy2, cD.mint, 1.8))
  }
  p.push(qchemDTxt(408, 196, 'B', 13, cD.tealInk, 'start', '700'))
  // the split tracks to the screen
  p.push(qchemDLine(398, beamY, 556, 128, cD.green, 2.4, '7 4'))
  p.push(qchemDLine(398, beamY, 556, 252, cD.teal, 2.4, '7 4'))
  // the refuted classical/orbital prediction: one straight-through spot
  p.push(qchemDLine(398, beamY, 556, beamY, cD.mid, 1.6, '3 4'))
  p.push(`<circle cx="566" cy="${beamY}" r="12" fill="none" stroke="${cD.mid}" stroke-width="1.6" stroke-dasharray="4 3"/>`)
  p.push(qchemDLine(557, beamY - 9, 575, beamY + 9, cD.red, 2.6))
  p.push(qchemDLine(557, beamY + 9, 575, beamY - 9, cD.red, 2.6))
  p.push(qchemDTxt(566, 172, 'an orbital l = 0 story leaves', 10.5, cD.red, 'middle', '700'))
  p.push(qchemDTxt(566, 216, 'ONE spot here — refuted', 10.5, cD.red, 'middle', '700'))
  // the screen and the two real spots
  p.push(qchemDRect(556, 78, 16, 200, cD.amberPanel, cD.ink, 1.8))
  p.push(`<ellipse cx="570" cy="128" rx="11" ry="6.5" fill="${cD.green}"/>`)
  p.push(`<ellipse cx="570" cy="252" rx="11" ry="6.5" fill="${cD.orange}"/>`)
  p.push(qchemDTxt(588, 124, 'm_s = +1/2', 12, cD.green, 'start', '700'))
  p.push(qchemDTxt(588, 140, 'deflected up', 10, cD.mid, 'start'))
  p.push(qchemDTxt(588, 248, 'm_s = −1/2', 12, cD.orange, 'start', '700'))
  p.push(qchemDTxt(588, 264, 'deflected down', 10, cD.mid, 'start'))
  p.push(qchemDTxt(588, 190, 'glass plate', 10.5, cD.tealInk, 'start'))
  p.push(qchemDPill(320, 396, 'the verdict: TWO spots, no smear — the silver moment is not orbital', 12))
  return qchemDSvg(680, 420, 'The Stern-Gerlach experiment: a silver oven feeds a collimated beam through an inhomogeneous field made by a sharp wedge pole and a grooved pole, and the beam lands on a glass plate as exactly two spots labelled m_s = +1/2 and m_s = -1/2, while a crossed ghost circle on the plate marks the single spot a pure orbital l = 0 story would have left and the refutation of that story.', p)
}

/* Fig F3 — the n=2 Zeeman composite: orbital triplet, each member spin-split */
const qchemDFig3 = (): string => {
  const p: string[] = []
  const yBare = 190, xBare = 80, xBareEnd = 250
  // bare level
  p.push(qchemDLine(xBare, yBare, xBareEnd, yBare, cD.green, 3))
  p.push(qchemDTxt((xBare + xBareEnd) / 2, yBare - 26, 'n = 2, l = 1 — bare', 12, cD.ink, 'middle', '700'))
  p.push(qchemDTxt((xBare + xBareEnd) / 2, yBare - 10, '3.401423 eV above 1s', 10.5, cD.mid, 'middle'))
  // the field-on arrow
  p.push(qchemDArrow(xBareEnd + 16, yBare, xBareEnd + 92, yBare, cD.amber, 2.4))
  p.push(qchemDTxt(xBareEnd + 54, yBare - 12, 'field on', 11, cD.amber, 'middle', '700'))
  p.push(qchemDTxt(xBareEnd + 54, yBare + 20, '(1 tesla)', 10.5, cD.mid, 'middle'))
  // the orbital triplet at x 380..560
  const xT0 = 400, xT1 = 560
  const yP = 112, y0 = 190, yM = 268
  p.push(qchemDLine(xT0, y0, xT1, y0, cD.green, 3))
  p.push(qchemDLine(xT0, yP, xT1, yP, cD.green, 3))
  p.push(qchemDLine(xT0, yM, xT1, yM, cD.green, 3))
  // m_l labels at right
  p.push(qchemDTxt(xT1 + 10, yP + 4, 'm_l = +1', 12, cD.tealInk, 'start', '700'))
  p.push(qchemDTxt(xT1 + 10, y0 + 4, 'm_l = 0', 12, cD.tealInk, 'start', '700'))
  p.push(qchemDTxt(xT1 + 10, yM + 4, 'm_l = −1', 12, cD.tealInk, 'start', '700'))
  // spacing brackets between the triplet members
  p.push(qchemDArrow(xT0 - 22, y0 - 6, xT0 - 22, yP + 6, cD.orange, 2))
  p.push(qchemDArrow(xT0 - 22, y0 + 6, xT0 - 22, yM - 6, cD.orange, 2))
  p.push(qchemDTxt(xT0 - 30, (y0 + yP) / 2 - 4, '5.788382e-5 eV', 11, cD.orange, 'end', '700'))
  p.push(qchemDTxt(xT0 - 30, (y0 + yM) / 2 + 12, '5.788382e-5 eV', 11, cD.orange, 'end', '700'))
  p.push(qchemDTxt(xT0 - 30, (y0 + yM) / 2 - 4, 'per m_l step', 10, cD.mid, 'end'))
  p.push(qchemDTxt(xT0 - 30, (y0 + yP) / 2 + 12, 'per m_l step', 10, cD.mid, 'end'))
  // the spin doublets on each member (tiny orange pairs, magnified honesty)
  for (const yy of [yP, y0, yM]) {
    p.push(qchemDLine(xT0 + 40, yy - 5, xT0 + 90, yy - 5, cD.orange, 2))
    p.push(qchemDLine(xT0 + 40, yy + 5, xT0 + 90, yy + 5, cD.orange, 2))
    p.push(qchemDLine(xT0 + 110, yy - 5, xT0 + 140, yy - 5, cD.orange, 2))
    p.push(qchemDLine(xT0 + 110, yy + 5, xT0 + 140, yy + 5, cD.orange, 2))
  }
  p.push(qchemDTxt(xT0 + 65, yP - 14, 'm_s = ±1/2 on every member', 10.5, cD.orange, 'middle', '700'))
  p.push(qchemDTxt((xT0 + xT1) / 2 + 30, 306, 'spin gap 1.159e-4 eV — drawn magnified to be visible at all', 10.5, cD.orange, 'middle'))
  p.push(qchemDTxt(320, 346, 'the NORMAL Zeeman triplet: three components at m = +1, 0, −1', 12, cD.ink, 'middle', '700'))
  p.push(qchemDPill(340, 396, 'an orbital triplet, every member doubled by spin — the honest composite', 12))
  return qchemDSvg(680, 420, 'The Zeeman composite of the n=2 level: on the left the bare 2p level at 3.401423 eV above 1s, and under a 1 tesla field the normal Zeeman triplet with components at m_l = +1, 0 and -1 separated by 5.788382e-5 eV per m_l step, each component drawn with a small spin doublet of gap 1.159e-4 eV noted as magnified to be visible.', p)
}

/* Fig F4 — the 2p fine-structure doublet: the alpha^2 census in µeV */
const qchemDFig4 = (): string => {
  const p: string[] = []
  const x0 = 120, xL = 470, y0 = 96, scale = 3.3 // px per µeV below bare
  // µeV scale axis
  p.push(qchemDArrow(x0 - 34, y0 + 10, x0 - 34, 316, cD.ink, 2))
  p.push(qchemDTxt(x0 - 44, 66, 'shift (µeV)', 11.5, cD.ink, 'middle'))
  for (const g of [0, -20, -40, -60]) {
    const gy = y0 - g * scale
    p.push(qchemDLine(x0, gy, xL, gy, cD.mint, 1, '3 5'))
    p.push(qchemDTxt(x0 - 40, gy + 4, `${g === 0 ? '0' : '−' + Math.abs(g)}`, 10.5, cD.mid, 'end'))
  }
  // bare 2p reference line
  p.push(qchemDLine(x0, y0, xL, y0, cD.mid, 2.2, '8 5'))
  p.push(qchemDTxt((x0 + xL) / 2, y0 - 12, 'bare 2p — 3.401423 eV above 1s, before the α² census', 11, cD.mid, 'middle'))
  // j = 3/2 level
  const y32 = y0 - (-11.321) * scale
  p.push(qchemDLine(x0 + 40, y32, xL - 60, y32, cD.green, 3.4))
  p.push(qchemDTxt(xL + 10, y32 + 4, 'j = 3/2', 12.5, cD.green, 'start', '700'))
  p.push(qchemDTxt(xL + 10, y32 + 20, '−11.321 µeV', 11.5, cD.green, 'start'))
  // j = 1/2 level
  const y12 = y0 - (-56.603) * scale
  p.push(qchemDLine(x0 + 40, y12, xL - 60, y12, cD.teal, 3.4))
  p.push(qchemDTxt(xL + 10, y12 + 4, 'j = 1/2', 12.5, cD.teal, 'start', '700'))
  p.push(qchemDTxt(xL + 10, y12 + 20, '−56.603 µeV', 11.5, cD.teal, 'start'))
  // the gap bracket
  const bx = x0 + 30
  p.push(qchemDArrow(bx, y12 - 3, bx, y32 + 3, cD.orange, 2.2))
  p.push(qchemDArrow(bx, y32 + 3, bx, y12 - 3, cD.orange, 2.2))
  p.push(qchemDTxt(bx + 8, (y12 + y32) / 2 - 6, '45.283 µeV', 12, cD.orange, 'start', '700'))
  p.push(qchemDTxt(bx + 8, (y12 + y32) / 2 + 10, '= 10.949 GHz', 11, cD.orange, 'start'))
  p.push(qchemDTxt(bx + 8, (y12 + y32) / 2 + 26, 'measured: 10.97 GHz', 10.5, cD.amber, 'start'))
  // the census note
  p.push(qchemDTxt(340, 356, 'the two shifts price the Dirac ladder: α² = 5.325135e-5 of the bare level, split 5/4 vs 1/4', 11, cD.tealInk, 'middle'))
  p.push(qchemDPill(340, 392, 'the spin’s first spectroscopic fingerprint — a µeV doublet on an eV ladder', 12))
  return qchemDSvg(680, 416, 'The fine-structure doublet of the 2p level drawn on a micro-electron-volt scale under the bare 2p line: the j = 3/2 member shifted -11.321 µeV and the j = 1/2 member shifted -56.603 µeV, with the 45.283 µeV gap between them equal to 10.949 GHz and the measured 10.97 GHz marked beside it.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol S1 — the Larmor arithmetic strip: mu_B to 28.024951 GHz */
const qchemDSol1 = (): string => {
  const p: string[] = []
  const y0 = 56, yh = 78
  p.push(qchemDRect(28, y0, 200, yh, cD.amberPanel, cD.ink, 1.8))
  p.push(qchemDTxt(128, y0 + 26, 'μ_B = 9.2740100783e-24 J/T', 11.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(128, y0 + 52, '= 5.788382e-05 eV/T', 12, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(234, y0 + yh / 2, 276, y0 + yh / 2, cD.amber, 2.4))
  p.push(qchemDTxt(255, y0 + 22, '× g_e', 11, cD.amber, 'middle', '700'))
  p.push(qchemDTxt(255, y0 + 40, '× B = 1 T', 10.5, cD.mid, 'middle'))
  p.push(qchemDRect(282, y0, 190, yh, cD.orangePanel, cD.ink, 1.8))
  p.push(qchemDTxt(377, y0 + 26, 'dE = 1.159e-4 eV', 12, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(377, y0 + 52, 'g_e = 2.00231930436256', 10.5, cD.tealInk, 'middle'))
  p.push(qchemDArrow(478, y0 + yh / 2, 520, y0 + yh / 2, cD.amber, 2.4))
  p.push(qchemDTxt(499, y0 + 24, '÷ h', 11, cD.amber, 'middle', '700'))
  p.push(qchemDRect(526, y0, 140, yh, cD.amberPanel, cD.ink, 1.8))
  p.push(qchemDTxt(596, y0 + 26, 'f = 28.024951 GHz', 12, cD.green, 'middle', '700'))
  p.push(qchemDTxt(596, y0 + 52, 'per tesla — microwave', 10, cD.tealInk, 'middle'))
  p.push(qchemDTxt(340, 160, 'the EPR engineer’s constant: one tesla of field trades for 28.024951 billion flips per second', 11, cD.ink, 'middle'))
  return qchemDSvg(680, 178, 'The Larmor arithmetic strip: the Bohr magneton converted from 9.2740100783e-24 joules per tesla to 5.788382e-05 electron-volts per tesla, multiplied by the g factor 2.00231930436256 and one tesla to give the split 1.159e-4 eV, then divided by h to give the Larmor frequency 28.024951 GHz per tesla, the microwave constant of EPR spectroscopy.', p)
}

/* Sol S2 — the Boltzmann near-equality bars: 0.995499 vs 1 */
const qchemDSol2 = (): string => {
  const p: string[] = []
  const base = 236, H = 150
  const x1 = 170, x2 = 380, wBar = 96
  // axes
  p.push(qchemDArrow(90, base, 600, base, cD.ink, 2))
  p.push(qchemDArrow(90, base, 90, 56, cD.ink, 2))
  p.push(qchemDTxt(102, 64, 'relative population', 11, cD.ink, 'start'))
  // lower-state bar (1.000000)
  p.push(qchemDRect(x1, base - H, wBar, H, cD.amberPanel, cD.green, 2))
  p.push(qchemDTxt(x1 + wBar / 2, base - H + 22, '1.000000', 12, cD.green, 'middle', '700'))
  p.push(qchemDTxt(x1 + wBar / 2, base + 20, 'm_s = −1/2 (lower)', 11, cD.ink, 'middle', '700'))
  // upper-state bar (0.995499) — visually a whisker shorter, honestly
  const hUp = H * 0.995499
  p.push(qchemDRect(x2, base - hUp, wBar, hUp, cD.orangePanel, cD.orange, 2))
  p.push(qchemDTxt(x2 + wBar / 2, base - hUp + 22, '0.995499', 12, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(x2 + wBar / 2, base + 20, 'm_s = +1/2 (upper)', 11, cD.ink, 'middle', '700'))
  // the excess bracket
  p.push(qchemDLine(x1, base - H, x2, base - H, cD.mid, 1.4, '4 3'))
  p.push(qchemDArrow(x2 + wBar + 26, base - H, x2 + wBar + 26, base - hUp, cD.amber, 2))
  p.push(qchemDTxt(x2 + wBar + 34, base - H + 8, 'the excess:', 10.5, cD.amber, 'start', '700'))
  p.push(qchemDTxt(x2 + wBar + 34, base - H + 24, '1 − 0.995499 = 0.004501', 10.5, cD.amber, 'start'))
  p.push(qchemDTxt(x2 + wBar + 34, base - H + 40, 'about 0.45 percent', 10.5, cD.mid, 'start'))
  p.push(qchemDTxt(340, 286, 'at 298.15 K and 1 T the two spin rooms are nearly equally full — EPR sees the whisker', 11, cD.ink, 'middle'))
  return qchemDSvg(680, 306, 'The Boltzmann near-equality bars at 298.15 kelvin and 1 tesla: the lower spin state m_s = -1/2 normalized to 1.000000 and the upper state m_s = +1/2 at 0.995499 of that height, with the excess 1 minus 0.995499 equal to 0.004501, about 0.45 percent, marked between the nearly equal bars.', p)
}

/* Sol S3 — the 2n^2 census ladder: 2, 8, 18, 32 */
const qchemDSol3 = (): string => {
  const p: string[] = []
  const rows: [number, number, string, string, string][] = [
    [4, 96, 'n = 4', '2n² = 32', '16 orbitals × 2 spin states'],
    [3, 178, 'n = 3', '2n² = 18', '9 orbitals × 2 spin states'],
    [2, 260, 'n = 2', '2n² = 8', '4 orbitals × 2 spin states'],
    [1, 342, 'n = 1', '2n² = 2', '1 orbital × 2 spin states'],
  ]
  for (const [n, y, lab, census, detail] of rows) {
    const highlight = n === 3
    if (highlight) p.push(qchemDRect(150, y - 26, 400, 44, cD.amberPanel, cD.amber, 1.6))
    p.push(qchemDLine(170, y, 470, y, highlight ? cD.amber : cD.green, highlight ? 3.4 : 3))
    p.push(qchemDTxt(150, y + 4, lab, 12, cD.ink, 'end', '700'))
    p.push(qchemDTxt(486, y + 4, census, 12.5, highlight ? cD.amber : cD.green, 'start', '700'))
    p.push(qchemDTxt(486, y + 22, detail, 10.5, cD.tealInk, 'start'))
  }
  p.push(qchemDArrow(560, 348, 560, 100, cD.mid, 1.8))
  p.push(qchemDTxt(574, 88, 'energy', 10.5, cD.mid, 'start'))
  p.push(qchemDTxt(340, 388, 'the n = 3 shell holds 18 electrons — the census Pauli’s rule completes', 11.5, cD.ink, 'middle'))
  return qchemDSvg(680, 404, 'The spin-doubling census ladder: the first four shells n = 1 to 4 drawn as rungs carrying 2, 8, 18 and 32 electron states, each labelled as orbitals times two spin states, with the n = 3 rung highlighted as the shell that holds 18 electrons.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemD: Lesson = {
  id: 'qchem-spin-added',
  number: '4.4',
  title: 'The Spin Added',
  concepts: ['electron spin', 'spin quantum number', 'magnetic moment', 'Stern-Gerlach experiment', 'Zeeman effect', 'fine structure', 'Pauli preview', 'spin doubling'],
  objectives: [
    'State the spin postulate — a fourth quantum number s = 1/2 with m_s = ±1/2 — and compute |S| = (√3/2)ħ = 0.86602540 ħ',
    'Explain why the Stern-Gerlach beam splits into exactly two spots, and why that verdict cannot be an orbital story',
    'Compute the Zeeman splitting of the n = 2 level at 1 tesla (5.788382e-05 eV per m_l step) and the Larmor frequency 28.024951 GHz',
    'Price the fine-structure doublet of the 2p level: shifts −56.603 and −11.321 µeV, a 45.283 µeV = 10.949 GHz split against the measured 10.97 GHz',
    'State the spin-doubling census 2n² = 2, 8, 18, 32 and the Pauli preview that opens chapter 5',
  ],
  prerequisites: ['qchem-orbital-census', 'qchem-commutator-pair'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    { kind: 'heading', text: 'The Quantum Number That Nothing Orbital Predicts' },
    { kind: 'para', text: 'Lesson 4.3 completed the census of the hydrogen orbitals, and every quantum number it counted was minted by the orbital solutions themselves: $n$ from the energy ladder, $l$ from the angular momentum, $m_l$ from one chosen projection. This lesson begins from a fact that census cannot explain. An atom sitting in an s state — $l = 0$, zero orbital angular momentum, no circulating charge anywhere in its wavefunction — still behaves like a small magnet. A magnetic moment where the orbital story says there must be none is an anomaly, and the anomaly is the doorway: something about the electron is not orbital at all.' },
    { kind: 'para', text: 'Unpack the anomaly for a moment. Classical physics builds magnetism out of circulating charge: a current loop makes a moment, and a spherical stationary charge cloud makes nothing. Yet the spectra of the alkali atoms showed doublet lines their orbital levels could not price, and the beam experiment of section 3 will show atoms of exactly this $l = 0$ kind splitting in two. The evidence keeps pointing the same way: the electron carries a second, private angular momentum that belongs to the particle rather than to its orbital wavefunction.' },
    { kind: 'callout', tone: 'historical', title: 'Uhlenbeck, Goudsmit and the half-quantum of 1925', text: 'In 1925 two graduate students in Leiden, Samuel Goudsmit and George Uhlenbeck, proposed that the electron carries an intrinsic angular momentum of one-half unit of ħ, with a magnetic moment attached — the spin. Even they worried that a literally spinning ball of electron size made no classical sense, and the doubling of the moment’s gyromagnetic ratio needed Thomas precession to settle. The idea survived for one reason only: it priced measurements that nothing else could. That is the only survival test physics offers.' },
    { kind: 'callout', tone: 'definition', title: 'The spin postulate', text: 'The electron is said to possess spin if it carries an intrinsic angular momentum S, independent of every orbital quantum number, whose magnitude obeys the same ladder algebra as orbital angular momentum, with spin quantum number s = 1/2 and exactly two projections m_s = ±1/2 along any chosen axis. In symbols: $s = \\tfrac{1}{2}$, $m_s = \\pm\\tfrac{1}{2}$, $|\\mathbf{S}| = \\sqrt{s(s+1)}\\,\\hbar$.' },
    { kind: 'para', text: 'The postulate adds a fourth quantum number, and an electron’s address becomes the four-entry list $(n, l, m_l, m_s)$. For example, count what the fourth entry does to the census of chapter 4 so far.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the 1s electron: $n = 1$, $l = 0$, $m_l = 0$, and $m_s = \\pm 1/2$ — two complete addresses where the orbital census had one, so the innermost shell holds two electrons;',
      '(ii) the 2p subshell: three $m_l$ values multiplied by two $m_s$ values — six addresses on the same three orbitals;',
      '(iii) the whole $n = 2$ shell: one 2s orbital plus three 2p orbitals, every orbital doubled — eight addresses, the number $2n^2$ in miniature.',
    ] },
    { kind: 'para', text: 'Each of those counts is the same move applied at different altitudes: the spin doubles whatever the orbital census provides. The doubling is not decoration. It decides how many electrons a shell can hold, it splits spectral lines that the orbital ladder leaves single, and it is the raw material of every configuration chapter 5 will build. This lesson prices the doubling honestly, from the algebra through the energy ledger to the doubled census itself.' },
    { kind: 'terms', items: [
      { term: 'spin quantum number (s)', def: 'the intrinsic angular-momentum quantum number of the electron: s = 1/2, fixed once and for all, independent of n, l and m_l. It replaces l in the ladder formula for the magnitude of S.' },
      { term: 'spin projection (m_s)', def: 'the projection of the spin on a chosen axis, in units of ħ: exactly two values, m_s = +1/2 (spin up) and m_s = −1/2 (spin down). No third value exists, and no larger projection exists.' },
      { term: 'magnetic moment (μ)', def: 'the measure of a particle’s magnetic strength. The electron’s spin moment points opposite its spin because its charge is negative: μ_z = −g_e μ_B m_s.' },
      { term: 'Bohr magneton (μ_B)', def: 'the natural unit of atomic magnetism: μ_B = 9.2740100783e-24 J/T = 5.788382e-05 eV/T. Every magnetic energy in this lesson is priced in multiples of it.' },
      { term: 'g factor (g_e)', def: 'the multiplier connecting spin and moment: g_e = 2.00231930436256. Dirac’s theory predicts exactly 2; quantum electrodynamics dresses the value with the small 0.002319… excess.' },
      { term: 'spin doubling', def: 'the multiplication of every orbital state into two spin states, m_s = ±1/2. It turns the shell census n² into 2n² and single spectral lines into close pairs.' },
    ] },
    { kind: 'callout', tone: 'warn', title: 'Spin is not a spinning ball', text: 'The word spin is a gift of history, not a mechanical description. If the electron were a charged ball spinning fast enough to make its moment, its surface would have to move in violation of relativity — the classical picture fails outright. Spin is intrinsic angular momentum, as fundamental a property as mass and charge, and Dirac’s relativistic quantum mechanics produces it automatically rather than postulating it. Treat the ball picture as scaffolding and take it down.' },
    { kind: 'para', text: 'One sign convention before the algebra. Because the electron’s charge is negative, its spin magnetic moment points opposite its spin vector: $\\boldsymbol{\\mu} = -g_e \\mu_B \\mathbf{S}/\\hbar$, so that the measurable projection is $\\mu_z = -g_e \\mu_B m_s$. The minus sign will place the $m_s = -1/2$ state at the bottom of the energy ledger in section 4, and it is worth fixing now, once, before any arithmetic starts.' },
    { kind: 'heading', text: 'The Spin Algebra' },
    { kind: 'para', text: 'The angular-momentum algebra of lesson 4.2 never asked whether the angular momentum it processed was orbital. The ladder operators only demanded the commutation relations, and the spin components obey them exactly as the orbital ones do. So the algebra applies verbatim, with $s$ in place of $l$: the magnitude of the spin comes out $\\sqrt{s(s+1)}\\,\\hbar$, not $s\\,\\hbar$. With $s = 1/2$ the magnitude is $\\sqrt{3/4}\\,\\hbar = (\\sqrt{3}/2)\\,\\hbar = 0.86602540\\,\\hbar$.' },
    { kind: 'equation', latex: '|\\mathbf{S}| = \\sqrt{s(s+1)}\\,\\hbar = \\frac{\\sqrt{3}}{2}\\,\\hbar = 0.86602540\\,\\hbar', note: 'the magnitude follows from the s(s+1) ladder rule, not from the projection quantum number itself — a half-integer s does not mean a half-integer ħ magnitude.' },
    { kind: 'para', text: 'Now the projection. The algebra allows $2s + 1 = 2$ values of $m_s$, and no more: $S_z = m_s \\hbar = \\pm 0.5\\,\\hbar$. Here is the geometry that surprises every newcomer: a vector of magnitude $0.86602540\\,\\hbar$ that never shows a projection larger than $0.5\\,\\hbar$ can never point along the axis. It is permanently tilted, and the tilt angle is compulsory arithmetic, not a choice.' },
    { kind: 'para', text: 'Compute the tilt. The cosine of the angle $\\theta$ between the spin vector and the field axis is $\\cos\\theta = S_z/|\\mathbf{S}| = 0.5/0.86602540 = 0.57735$ — which is exactly $1/\\sqrt{3}$ — so $\\theta = 54.7356°$. Every electron spin, always, sits at 54.7356° from whatever axis you choose to measure. The angle is a piece of furniture of the quantum world: you cannot tidy it away, and no experiment has ever found a spin standing upright.' },
    { kind: 'para', text: 'The number deserves a second look, because you have met it before and will meet it again. Lesson 4.6 opens the d_z² nodal cones at exactly the same 54.7356°, for the same reason: $\\arccos(1/\\sqrt{3})$ is one number wearing two coats. Here it tilts the spin vector out of the field axis; there it opens the cones of the d_z² angular function. When the cones return later in the chapter, you can greet the angle by name.' },
    { kind: 'figure', caption: 'Figure F1 — the spin cone: |S| = 0.86602540 ħ precessing at 54.7356° from the field axis, its projection S_z = ±0.5 ħ fixed, the cosine 0.5/0.86602540 = 0.57735 marked, and the two members m_s = +1/2 and −1/2 drawn about one axis.', svg: qchemDFig1() },
    { kind: 'para', text: 'Figure F1 draws the honest picture: the vector sharp in magnitude and in one projection only, riding a cone about the field axis and precessing around it — the precession whose clock speed section 4 will pin at 28.024951 GHz per tesla. The cone is not a hedge; it is what the non-commutation of lesson 4.2 leaves visible when $S_z$ is measured.' },
    { kind: 'callout', tone: 'insight', title: 'Why only one projection is sharp', text: 'Measure S_z and you destroy all knowledge of S_x and S_y — the components fail to commute, exactly as lesson 4.2 showed for L. The vector therefore keeps its magnitude and one projection sharp, and the transverse directions stay open: the cone. A spin standing perfectly still along z would claim sharp values for all three components at once, which the algebra forbids. The tilt of 54.7356° is the uncertainty principle drawn as geometry.' },
    { kind: 'para', text: 'The census consequence is immediate and needs no new machinery: with two projections allowed, every orbital of chapter 4 — every $(n, l, m_l)$ triple — becomes two states once spin is counted. The 2s orbital is two states; each of the three 2p orbitals is two states; the pattern repeats at every altitude of the ladder. What the two states cost energetically in a magnetic field is the business of the rest of this lesson.' },
    { kind: 'heading', text: 'Stern-Gerlach: The Verdict' },
    { kind: 'para', text: 'Postulates are cheap; verdicts are not. In 1922 in Frankfurt, Otto Stern and Walther Gerlach sent a beam of neutral silver atoms through an inhomogeneous magnetic field — a sharp wedge pole facing a grooved plate — and let the beam land on a glass plate. The design is the whole cleverness: a uniform field would only torque each moment, but a field with a gradient converts the moment’s projection into a force, $\\mathbf{F} = \\nabla(\\boldsymbol{\\mu}\\cdot\\mathbf{B})$, and sorts the atoms along the gradient direction by that projection. Deflection becomes measurement.' },
    { kind: 'para', text: 'Ask the orbital census what should land on the plate. Silver’s outer electron is a 5s electron — the configuration is [Kr]4d¹⁰5s¹ — so $l = 0$ and the orbital angular momentum is zero. A pure orbital story predicts a single undeflected spot: no moment, no force, no sorting. The classical picture does worse: with moments allowed to point any which way, it predicts a continuous smear along the plate. Both stories make their promise before the experiment speaks.' },
    { kind: 'para', text: 'What landed was exactly two spots — sharp, separated, with nothing between. No smear, and certainly not one spot. The counting honesty is the heart of the lesson: two spots from an $l = 0$ atom is a number the orbital census cannot produce under any reading. The moment that split the beam does not belong to the orbital wavefunction at all. It belongs to the electron itself, and it has exactly two projections — the spin postulate of section 1, written backwards from the evidence.' },
    { kind: 'figure', caption: 'Figure F2 — the Stern-Gerlach verdict: an Ag beam through the wedge-and-plate gradient lands as two spots labelled m_s = +1/2 and m_s = −1/2; the crossed ghost circle marks the single spot a pure orbital story would have left, refuted on the glass.', svg: qchemDFig2() },
    { kind: 'para', text: 'Figure F2 records the layout and the verdict: the oven and collimator feed the beam through the gradient, the wedge and the grooved plate do the sorting, and the plate shows the pair of spots with the refuted one-spot prediction crossed out between them. Read the figure as an argument, not an illustration: the two spots are the premises, the fourth quantum number is the conclusion, and nothing in between is assumed.' },
    { kind: 'callout', tone: 'historical', title: 'The verdict came before the postulate', text: 'Stern and Gerlach did not set out to discover spin — they meant to test space quantization of orbital angular momentum, and their own theory predicted something other than what they saw. The two spots sat on the plate unexplained for three years, until Goudsmit and Uhlenbeck read them in 1925 as the signature of an intrinsic half-quantum. Evidence first, law second: the order in which physics actually happens, however untidy it looks in textbooks.' },
    { kind: 'para', text: 'Why is this the postulate’s cleanest evidence? Because the atoms are neutral, so no electric force competes; because the outer electron is $l = 0$, so no orbital moment can borrow the credit; and because the count is exactly two, which matches $2s + 1 = 2$ with nothing to spare. A fully modern treatment tracks which projection survives along the local field direction and adds nuance — but it changes no census. The verdict is two, and two is what the spin postulate says.' },
    { kind: 'para', text: 'The verdict hands the lesson its objects: two projections, $m_s = \\pm 1/2$, carried by a moment of a measurable size. What remains is to attach numbers — the magnitude 0.86602540 ħ already computed, and next the energy that a field charges for holding each projection. That ledger is the bridge from beam-deflection evidence to spectroscopy, and it is where every exam calculation in this lesson lives.' },
    { kind: 'heading', text: 'The Magnetic Energy Ledger' },
    { kind: 'para', text: 'A magnetic moment in a uniform field carries an energy, and the form of that energy is classical before it is quantum: $U = -\\boldsymbol{\\mu}\\cdot\\mathbf{B}$. Insert the electron’s spin moment from section 1 — $\\mu_z = -g_e \\mu_B m_s$ — and the ledger falls out in one line. Because $m_s$ takes exactly two values, the ledger has exactly two entries, equally spaced about the field-free energy; every magnetic energy in this lesson is a multiple of one spacing.' },
    { kind: 'derivation', title: 'The magnetic energy ledger', statement: 'Price the energies of the two spin states of one electron in a uniform field B directed along +z, and quote the split at 1 tesla.', steps: [
      { label: 'Spin projection', formula: 'S_z = m_s \\hbar', explanation: 'the only sharp component; m_s = ±1/2 by the postulate of section 1.' },
      { label: 'Moment projection', formula: '\\mu_z = -g_e \\mu_B m_s', explanation: 'the electron’s charge is negative, so its moment opposes its spin; g_e = 2.00231930436256.' },
      { label: 'Energy of a moment in a field', formula: 'U = -\\mu_z B', explanation: 'a moment aligned with the field sits lower; the field does work against the anti-aligned case.' },
      { label: 'Collect the ledger', formula: 'U = g_e \\mu_B m_s B', explanation: 'substituting the moment into the energy: linear in m_s, two equally spaced states, no higher-order terms in the uniform field.' },
      { label: 'Size the split at 1 tesla', formula: '\\Delta E = g_e \\mu_B B = 1.159019\\times 10^{-4}\\ \\text{eV}', explanation: 'g_e μ_B = 1.85695e-23 J per tesla; dividing by the charge converts to 1.159e-4 eV — quoted to three decimals from now on.' },
    ], result: 'The two spin states at 1 T sit $1.159\\times 10^{-4}\\ \\text{eV}$ apart: $U = \\pm\\tfrac{1}{2} g_e \\mu_B B$ for $m_s = \\pm\\tfrac{1}{2}$, with the $m_s = -1/2$ member the lower — its moment, not its spin, aligns with B.' },
    { kind: 'para', text: 'Read the ledger. The m_s = −1/2 entry sits half the split below the field-free level and the m_s = +1/2 entry half the split above it, so the pair straddles the origin symmetrically. The split itself — 1.159e-4 eV per tesla — is minuscule on the thermal scale: kT at room temperature is about one fortieth of an electron-volt, two orders of magnitude larger. Magnetic energies are honest but small, and that smallness has consequences the tables below make exact.' },
    { kind: 'example', title: 'Illustration: the Larmor arithmetic', steps: [
      'Sol. Split: the magneton, the field leg, then the frequency.',
      'The Bohr magneton in SI units: μ_B = 9.2740100783e-24 J/T. In energy-per-field units, divide by the electron charge: μ_B = 5.788382e-05 eV/T.',
      'One tesla through the g factor: dE = g_e μ_B B = 2.00231930436256 × 5.788382e-05 eV = 1.159019e-04 eV — quoted as 1.159e-4 eV.',
      'Divide by h, using h/e = 4.13566770e-15 eV·s: f = 1.159019e-04 / 4.13566770e-15 = 28.024951 GHz — the flip rate of one unpaired electron at one tesla.',
      'Read the result: every tesla of field buys 28.024951 GHz of resonance. EPR spectrometers are microwave instruments because this constant puts one-tesla electron flips squarely in the microwave band.',
    ], answer: 'μ_B = 5.788382e-05 eV/T; dE at 1 T = 1.159019e-04 eV; f = 28.024951 GHz per tesla — the EPR engineer’s constant.' },
    { kind: 'para', text: 'The frequency deserves its own sentence, because it is the clock hidden inside Figure F1’s cone. The tilted spin vector precesses about the field axis, and the precession frequency is $f = g_e \\mu_B B / h$ — 28.024951 GHz at one tesla, the value the Illustration just priced. Electron paramagnetic resonance lives on this line: an instrument sweeps the field until the flip energy matches its microwave photon, and the resonance pins the product $g_e \\mu_B B$. Trade field for frequency along the same line and the constant never changes.' },
    { kind: 'table', caption: 'The 1 T ledger: every magnetic number of this lesson at one tesla', head: ['quantity', 'value at 1 T'], rows: [
      ['|S| in units of ħ', '0.86602540'],
      ['S_z (the two projections)', '±0.5 ħ'],
      ['tilt of S from the field axis', '54.7356°'],
      ['μ_B', '9.2740100783e-24 J/T = 5.788382e-05 eV/T'],
      ['g_e', '2.00231930436256'],
      ['spin split g_e μ_B B', '1.159e-4 eV'],
      ['Larmor frequency g_e μ_B B / h', '28.024951 GHz'],
      ['population ratio N(upper)/N(lower) at 298.15 K', '0.995499'],
    ] },
    { kind: 'para', text: 'The last row of the table is the thermal honesty, and it closes the ledger. Boltzmann distributes the two spin states by $\\exp(-\\Delta E/kT)$: at 298.15 K and 1 T the ratio is 0.995499. The upper room holds almost as many electrons as the lower — an excess of only 0.004501, about half a percent. This is why resonance spectroscopy fights for every advantage: stronger fields stretch the split, cryogenic temperatures shrink kT, and both multiply the exponent that the half-percent rides on. Even ten tesla leaves the ratio above 0.95.' },
    { kind: 'callout', tone: 'warn', title: 'Which state is lower?', text: 'With E = g_e μ_B m_s B and B along +z, the m_s = −1/2 state is the lower one, at −g_e μ_B B/2 — because the electron’s magnetic moment, which points opposite its spin, is what aligns with the field. Textbooks differ in sign conventions; the physically quoted quantity is convention-free: the SPLIT g_e μ_B B = 1.159e-4 eV per tesla. Quote the split and you can never be caught on the wrong side of a sign.' },
    { kind: 'formula', name: 'Spin magnitude', latex: '|\\mathbf{S}| = \\sqrt{s(s+1)}\\,\\hbar', note: 'for s = 1/2: |S| = (√3/2)ħ = 0.86602540 ħ — bigger than the projection 0.5 ħ, hence the tilt.' },
    { kind: 'formula', name: 'Spin energy in a field', latex: 'E = g_e \\mu_B m_s B', note: 'the split between the m_s = ±1/2 pair is g_e μ_B B = 1.159e-4 eV per tesla.' },
    { kind: 'formula', name: 'Larmor frequency', latex: 'f = \\frac{g_e \\mu_B B}{h}', note: '28.024951 GHz per tesla — the EPR resonance clock of one unpaired electron.' },
    { kind: 'formula', name: 'Orbital Zeeman step', latex: '\\Delta E = \\mu_B B\\, m_l', note: 'spacing 5.788382e-05 eV per m_l step at 1 T — the triplet pricing of section 5.' },
    { kind: 'formula', name: 'Shell capacity with spin', latex: 'N = 2n^2', note: '2, 8, 18, 32 for n = 1, 2, 3, 4 — the n² orbitals of chapter 4, each doubled by spin.' },
    { kind: 'heading', text: 'The Zeeman Effect on the n=2 Level' },
    { kind: 'para', text: 'Apply the same field thinking to the orbital projections. In a uniform field each $m_l$ member of a level shifts by $\\Delta E = \\mu_B B\\, m_l$, so the members separate by $\\mu_B B$ per step — $5.788382\\times 10^{-5}$ eV at one tesla. The $n = 2$ level’s $l = 1$ sublevel carries three projections, $m_l = +1, 0, -1$, and the field pulls the level into exactly three components: the normal Zeeman triplet, named and counted.' },
    { kind: 'figure', caption: 'Figure F3 — the n = 2 Zeeman composite: the bare 2p level at 3.401423 eV above 1s splits into the orbital triplet m_l = +1, 0, −1 with spacing 5.788382e-5 eV per step at 1 T, and each member carries its own spin doublet of gap 1.159e-4 eV — both magnifications drawn honestly.', svg: qchemDFig3() },
    { kind: 'para', text: 'Figure F3 draws the composite, and its honesty is the teaching. The triplet spacing — tens of µeV against the 3.401423 eV the level energy carries — is stretched to be visible, and the spin gap on each member is stretched much further still. The real ladder is an eV skeleton with µeV furniture; the diagram labels which magnification is which so the picture never lies about its own scale.' },
    { kind: 'para', text: 'Why does each triplet member carry a doublet? Because the ledger of section 4 rides on every state: the spin projections $m_s = \\pm 1/2$ split each $m_l$ member by the full spin gap of 1.159e-4 eV, independent of the orbital projection. The honest hydrogen picture under a field is therefore a triplet of doublets — nine states where the bare ladder drew three — and a high-resolution instrument begins to resolve exactly that.' },
    { kind: 'para', text: 'The emission lines follow selection rules learned in lesson 4.2: $\\Delta l = \\pm 1$ and $\\Delta m_l = 0, \\pm 1$. Transitions from the triplet down to the 1s ground level are therefore priced at three frequencies — one per allowed $\\Delta m_l$ — spaced equally by $\\mu_B B$. The three-line pattern is the classic spectroscopic fingerprint of a field, and the per-line spacing is the same 5.788382e-05 eV per tesla the level diagram carries.' },
    { kind: 'para', text: 'Exam-style pricing questions live at exactly this altitude: give a field, ask for the triplet count and the per-step spacing. The count comes from $2l + 1$, the spacing from $\\mu_B B$ — and the spin doubling on each member comes from the ledger. Keep the three magnitudes separate in your head (orbital step, spin split, level energy) and no Zeeman question can ambush you.' },
    { kind: 'equation', latex: '\\Delta E = \\mu_B B\\, m_l, \\qquad m_l = +1,\\, 0,\\, -1', note: 'the normal Zeeman triplet of the 2p sublevel at B = 1 T: spacing 5.788382e-05 eV, each member further split by the spin ledger of section 4.' },
    { kind: 'heading', text: 'The Fine Structure' },
    { kind: 'para', text: 'Now switch the external field off. Even at zero field the 2p level is not the single rung the Coulomb ladder drew. Dirac’s relativistic electron carries two corrections of the same small size: the kinetic-energy shift that relativity charges for speed, and the spin-orbit coupling — the spin moment riding, in the electron’s frame, through the electric field of its own orbital motion. The second correction exists only because the electron spins; both scale as the square of the fine-structure constant relative to the bare energy.' },
    { kind: 'derivation', title: 'The alpha-squared census of 2p', statement: 'Price the Dirac fine-structure shifts of the bare 2p level and the doublet they leave behind.', steps: [
      { label: 'The bare ladder', formula: 'E_2 = \\tfrac{1}{4}(13.605693\\ \\text{eV}) = 3.401423\\ \\text{eV}', explanation: 'the Coulomb ladder of lesson 4.2: the bare 2p rung sits one quarter of the ground-state energy above it.' },
      { label: 'The dressing scale', formula: '\\alpha^2 = (7.2973525693\\times 10^{-3})^2 = 5.325135\\times 10^{-5}', explanation: 'the fine-structure constant squared — the relative size of every Dirac correction on the ladder.' },
      { label: 'The census weights', formula: 'c_j = \\frac{2}{j + 1/2} - \\frac{3}{4}', explanation: 'Dirac’s coefficient at n = 2: j = 1/2 gives 5/4, j = 3/2 gives 1/4. Both members share the scale; they differ in the weight.' },
      { label: 'Shift of j = 1/2', formula: '\\Delta E_{1/2} = -\\frac{E_2 \\alpha^2}{4}\\cdot\\frac{5}{4} = -56.603\\ \\mu\\text{eV}', explanation: 'the heavier weight gives the deeper shift; the minus sign places the member below the bare rung.' },
      { label: 'Shift of j = 3/2', formula: '\\Delta E_{3/2} = -\\frac{E_2 \\alpha^2}{4}\\cdot\\frac{1}{4} = -11.321\\ \\mu\\text{eV}', explanation: 'the lighter weight, the shallower shift — the second member of the doublet.' },
      { label: 'The doublet gap', formula: '\\Delta E_{1/2} - \\Delta E_{3/2} = 45.283\\ \\mu\\text{eV}', explanation: 'divide by h/e = 4.13566770e-15 eV·s to speak spectroscopy: 10.949 GHz.' },
    ], result: 'The 2p level is a doublet: $-56.603$ and $-11.321\\ \\mu\\text{eV}$ below the bare ladder, $45.283\\ \\mu\\text{eV} = 10.949\\ \\text{GHz}$ apart — measured: 10.97 GHz.' },
    { kind: 'para', text: 'The honesty clause comes next, and it is the best part of the story. Dirac’s census lands at 10.949 GHz; the measured doublet is 10.97 GHz. The gap between those numbers is real physics, not error: it is the Lamb shift, the quantum-electrodynamic correction that lifts the 2s level and nudges 2p, living outside the α² census of this derivation. Flag it, respect it, and do not try to price it with the tools of this lesson — that is a story quantum electrodynamics tells.' },
    { kind: 'figure', caption: 'Figure F4 — the 2p fine-structure doublet: the j = 1/2 member at −56.603 µeV and the j = 3/2 member at −11.321 µeV under the bare 2p line, the 45.283 µeV gap between them equal to 10.949 GHz, the measured 10.97 GHz marked beside it.', svg: qchemDFig4() },
    { kind: 'para', text: 'Figure F4 prices the census on a micro-electron-volt scale: two levels hanging below the dashed bare rung, the deeper one the j = 1/2 member, the bracket between them carrying both currencies — 45.283 µeV and 10.949 GHz — with the measured 10.97 GHz sitting a whisker away. The figure is drawn in µeV against a bare ladder counted in eV, and the caption keeps the two scales honest.' },
    { kind: 'callout', tone: 'insight', title: 'The spin’s first spectroscopic fingerprint', text: 'Nothing in the Coulomb ladder doubles the 2p level: the orbital solutions of chapter 4 know nothing of j. Only the spin-orbit term — which exists because the electron spins — pulls one member down 56.603 µeV and the other 11.321 µeV. The fine-structure doublet is the spin’s first fingerprint inside hydrogen’s own spectrum: no beams, no magnets, just the electron confessing in line positions. Section 3 gave the verdict by deflection; this section gives it by spectroscopy.' },
    { kind: 'para', text: 'One nuance deserves its sentence. In Dirac’s exact ladder the j = 1/2 members of n = 2 — the 2s and the 2p — share their shift exactly, a degeneracy the Lamb shift famously breaks. This lesson keeps to the 2p doublet and its two weights, which is the part the α² census prices cleanly. The degeneracy, the Lamb shift and the QED ledger are flagged honestly and left for a course with more machinery.' },
    { kind: 'heading', text: 'The Census Doubled and the Pauli Preview' },
    { kind: 'para', text: 'Assemble the census. Every orbital — every $(n, l, m_l)$ triple the chapter counted in lesson 4.3 — now holds two addresses, $m_s = \\pm 1/2$. A shell with principal number $n$ offers $n^2$ orbitals, so the shell offers $2n^2$ states: 2, 8, 18, 32 for $n = 1, 2, 3, 4$. The $n = 3$ shell holds 18 electrons — nine orbitals, two spin states each — and the pattern is the doubling this lesson priced, written as capacity.' },
    { kind: 'para', text: 'The census is a ceiling, not a wish, and the rule that makes it a ceiling is previewed here and built in chapter 5: no two electrons in an atom may share all four quantum numbers $(n, l, m_l, m_s)$. Wolfgang Pauli’s exclusion principle needs the fourth number to say — and this lesson supplied the fourth number. Every aufbau ordering, every configuration, every block of the periodic table is the 2n² census enforced by Pauli’s rule; the two lines of the GATE syllabus belong together for exactly this reason.' },
    { kind: 'callout', tone: 'exam', title: 'Priced here, verbatim', text: 'GATE CY 2026, Section-1 ‘Structure’, lists in one breath: ‘Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.’ This lesson priced the first half of that breath — the spin postulate, the two-spot verdict, the ledger and the doubled census — and hands the second half to chapter 5. CSIR-NET chemical sciences lists ‘orbital and spin angular momenta’ — sections 2 and 4. NEET-UG, JEE Main and CUET atomic-structure questions ask the census 2n² and the two-spot verdict as one-liners. Exam-style: know 0.86602540 ħ, 54.7356°, 28.024951 GHz per tesla and 2, 8, 18, 32 cold.' },
    { kind: 'para', text: 'One thread, followed end to end, is the whole lesson. The Stern-Gerlach verdict said two; the postulate said $s = 1/2$ with two projections; the algebra said $0.86602540\\,\\hbar$ tilted at $54.7356°$; the ledger said 1.159e-4 eV per tesla and $28.024951$ GHz; the field tripled the 2p level in $5.788382\\times 10^{-5}$ eV steps and doubled every member; the Dirac census doubled the 2p level again, by $45.283\\ \\mu\\text{eV} = 10.949$ GHz; and the census closed at $2, 8, 18, 32$ with Pauli holding the door. The electron does more than orbit — and every chemistry that follows leans on the difference.' },
    { kind: 'example', title: 'Illustration: the spin-doubling census', steps: [
      'Sol. Split: the orbital census, the doubling, the ladder, the shell.',
      'The orbital census: a shell of principal number n offers n² orbitals — 1, 4, 9, 16 for n = 1, 2, 3, 4, the count lesson 4.3 drew.',
      'The doubling: two m_s values ride every orbital, so the state census is 2n².',
      'The ladder: 2 × 1 = 2; 2 × 4 = 8; 2 × 9 = 18; 2 × 16 = 32 — the shells fill 2, 8, 18, 32.',
      'The shell: n = 3 carries 9 orbitals × 2 = 18 electrons — the census chapter 5 turns into capacity through Pauli’s rule.',
    ], answer: '2n² = 2, 8, 18, 32 for n = 1, 2, 3, 4; the n = 3 shell holds 18 electrons.' },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'The magnitude |S| of the electron’s spin angular momentum is:',
        options: ['(√3/2)ħ = 0.86602540 ħ', 'ħ/2', 'ħ', '√2 ħ', '2 ħ'],
        answer: 0,
        explain: 'The ladder rule |S| = √(s(s+1))ħ with s = 1/2 gives √(3/4)ħ = (√3/2)ħ = 0.86602540 ħ. ħ/2 is only the projection S_z; the magnitude exceeds the projection — that mismatch is what forces the permanent tilt of 54.7356°.' },
      { q: 'The angle between the spin vector S and the field axis, for either projection, is:',
        options: ['0° — the spin aligns with the field', '45°', '54.7356°', '90°', 'it depends on the field strength'],
        answer: 2,
        explain: 'cos θ = S_z/|S| = 0.5/0.86602540 = 0.57735 = 1/√3, so θ = 54.7356° for both members. Field strength changes the precession rate and the energy split, never the geometry: the tilt is compulsory arithmetic, and the same angle reappears as the d_z² cone angle in lesson 4.6.' },
      { q: 'The Stern-Gerlach beam of silver atoms splits into exactly two spots because:',
        options: ['the single 5s electron carries an intrinsic spin moment with m_s = ±1/2', 'the orbital angular momentum l = 1 splits into three projections', 'the field gradient polarizes the nuclear moments of the Ag atoms', 'thermal collisions split the beam statistically in two', 'the beam carries two isotopes bent differently'],
        answer: 0,
        explain: 'Silver’s outer electron is 5s¹: l = 0 means no orbital moment and no orbital splitting, so an orbital story predicts one spot. Thermal or isotope effects would smear or multiply the beam, not double it cleanly. Two spots = two spin projections = the spin postulate’s cleanest evidence.' },
      { q: 'At B = 1 T, the spacing between adjacent m_l components of the 2p level — the orbital Zeeman step — is:',
        options: ['1.159e-4 eV, the spin split', '5.788382e-05 eV, one μ_B B', '2.894e-05 eV, half a μ_B B', '3.401423 eV, the bare level energy', 'zero — the level does not split'],
        answer: 1,
        explain: 'The orbital step is ΔE = μ_B B = 5.788382e-05 eV per tesla. The 1.159e-4 eV figure is the SPIN split g_e μ_B B — about 0.1 percent more than twice the orbital step, because g_e = 2.00231930436256 exceeds 2 by that whisker. The bare energy sets the ladder’s altitude, not its spacing.' },
      { q: 'With spin counted, the capacity of the shell with principal number n is:',
        options: ['n²', '2n', 'n(2l + 1)', '2(2l + 1)', '2n²'],
        answer: 4,
        explain: 'The shell offers n² orbitals (lesson 4.3) and spin doubles every orbital, giving 2n² states: 2, 8, 18, 32 for n = 1 to 4. The other forms count orbitals or single-subshell states but miss the doubling that the fourth quantum number supplies.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the spin postulate for the electron and compute |S| in units of ħ. Check the result against the projection S_z = ±0.5 ħ and say what the mismatch forces.', solution: [
          'Sol. Split: the postulate, the ladder rule, the comparison.',
          'The postulate: s = 1/2 with m_s = ±1/2 — a fourth quantum number that no orbital solution mints.',
          'The ladder rule applies verbatim with s in place of l: |S| = √(s(s+1)) ħ = √(3/4) ħ = (√3/2) ħ = 0.8660254 ħ.',
          'Compare: the projection is only S_z = ±0.5 ħ — the magnitude exceeds it by a wide margin, so no spin ever stands along the axis.',
          'The mismatch forces the tilt: cos θ = 0.5/0.86602540 = 0.57735, which the next exercise turns into the angle.',
        ], answer: 's = 1/2, m_s = ±1/2; |S| = √(s(s+1)) ħ = 0.8660254 ħ versus S_z = ±0.5 ħ — the projection gap forces the permanent tilt.' },
        { q: 'From |S| = 0.86602540 ħ and S_z = ±0.5 ħ, compute the angle the spin vector makes with the field axis, and name where else in this chapter the same angle appears.', solution: [
          'Sol. Split: the cosine, the angle, the echo.',
          'The cosine: cos θ = S_z/|S| = 0.5/0.86602540 = 0.57735 — exactly 1/√3.',
          'The angle: θ = arccos(0.57735) = 54.7356° — the same for both projections, since flipping the sign of S_z changes the side of the axis, not the size of the tilt.',
          'The echo: lesson 4.6 opens the d_z² nodal cones at the same 54.7356° — arccos(1/√3) is one number wearing two coats: the spin tilt here, the cone geometry there.',
        ], answer: 'θ = 54.7356°, with cos θ = 1/√3 — the same magic angle that opens the d_z² cones of lesson 4.6.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Convert the Bohr magneton from SI to energy-per-field units — μ_B = 9.2740100783e-24 J/T in eV/T — then price the spin split that one tesla charges through the g factor.', solution: [
          'Sol. Split: the conversion, then the g-factor leg.',
          'One electron-volt is 1.602176634e-19 J: divide the magneton by the charge to speak energy per field.',
          'μ_B = 9.2740100783e-24 / 1.602176634e-19 = 5.788382e-05 eV/T.',
          'The g-factor leg at 1 T: g_e μ_B = 2.00231930436256 × 5.788382e-05 = 1.159019e-04 eV — the full spin split.',
          'Note the whisker: because g_e exceeds 2 by 0.00231930436256, the spin split edges out the orbital step 5.788382e-05 eV by just over twice itself.',
        ], answer: 'μ_B = 5.788382e-05 eV/T; one tesla through g_e = 2.00231930436256 prices the spin split at 1.159019e-04 eV — quoted 1.159e-4 eV.' },
        { q: 'Compute the energy separation of the two spin states of a free electron at B = 1 T, quote it as the ledger asks, and say which state sits lower.', solution: [
          'Sol. Split: the ledger, the joules, the electron-volts, the ordering.',
          'The ledger: E = g_e μ_B m_s B with m_s = ±1/2 — two entries half the split above and below the field-free level.',
          'In joules: ΔE = g_e μ_B B = 2.00231930436256 × 9.2740100783e-24 J/T × 1 T = 1.85695e-23 J.',
          'In electron-volts: divide by 1.602176634e-19 → ΔE = 1.159019e-04 eV, quoted 1.159e-4 eV.',
          'The ordering: the m_s = −1/2 state sits lower, because the electron’s moment — which points opposite its spin — is what aligns with the field.',
        ], answer: 'ΔE = 1.159e-4 eV at 1 T (1.85695e-23 J); the m_s = −1/2 state is the lower one.' },
        { q: 'The 2p sublevel sits in a 1 T field. Compute the orbital Zeeman step, list the three components with their shifts, and name the pattern — then say what rides on each component.', solution: [
          'Sol. Split: the step, the components, the name, the riders.',
          'The step: ΔE = μ_B B per m_l — 5.788382e-05 eV at 1 T.',
          'The components: m_l = +1 shifts up 5.788382e-05 eV; m_l = 0 stays put; m_l = −1 shifts down 5.788382e-05 eV.',
          'The name: the normal Zeeman triplet — three equally spaced components from the 2l + 1 = 3 orbital projections.',
          'The riders: each member carries its own spin doublet of gap 1.159e-4 eV — the honest composite of Figure F3, a triplet of doublets.',
        ], answer: 'step = 5.788382e-05 eV per m_l at 1 T; components at +step, 0, −step; the normal Zeeman triplet, every member spin-doubled.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Larmor arithmetic (solution figure attached): from μ_B in J/T to the flip frequency of one unpaired electron at B = 1 T. Show every conversion, and name the instrument class that lives on this constant.', figures: [{ caption: 'The Larmor arithmetic strip: μ_B = 9.2740100783e-24 J/T = 5.788382e-05 eV/T, through g_e and one tesla to dE = 1.159e-4 eV, divided by h to f = 28.024951 GHz — the EPR engineer’s constant.', svg: qchemDSol1() }], solution: [
          'Sol. Split: the unit conversion, the field leg, the frequency, the instrument.',
          'μ_B = 9.2740100783e-24 J/T; divide by the electron charge to speak energy: μ_B = 5.788382e-05 eV/T.',
          'The field leg: ΔE = g_e μ_B B = 2.00231930436256 × 5.788382e-05 eV × 1 T = 1.159019e-04 eV.',
          'The frequency: f = ΔE/h with h/e = 4.13566770e-15 eV·s — f = 1.159019e-04 / 4.13566770e-15 = 28.024951 GHz, as the solution figure’s strip runs start to finish.',
          'The instrument: EPR — electron paramagnetic resonance — sweeps the field until the flip energy matches its microwave photon; the constant 28.024951 GHz per tesla is why the plumbing is microwave.',
        ], answer: 'f = g_e μ_B B / h = 28.024951 GHz at 1 T — the EPR resonance clock, microwave-native.' },
        { q: 'The fine-structure census: quote the bare 2p energy, compute α², then price the two Dirac shifts and the doublet gap in both µeV and GHz — and confront the measured value honestly.', solution: [
          'Sol. Split: the bare rung, the dressing scale, the two weights, the gap, the honesty.',
          'The bare rung: E₂ = 13.605693 / 4 = 3.401423 eV above the ground state.',
          'The dressing scale: α = 7.2973525693e-3, so α² = 5.325135e-5 — the fine-structure fraction of the bare energy.',
          'The two weights at n = 2: Dirac’s coefficient 2/(j + 1/2) − 3/4 gives 5/4 for j = 1/2 and 1/4 for j = 3/2.',
          'The shifts: ΔE(j = 1/2) = −(3.401423 × 5.325135e-5 / 4) × 5/4 = −56.603 µeV; ΔE(j = 3/2) = −11.321 µeV.',
          'The gap: 45.283 µeV, and dividing by h/e = 4.13566770e-15 eV·s makes it 10.949 GHz — measured: 10.97 GHz; the whisker is the Lamb shift, outside this census.',
        ], answer: 'bare 3.401423 eV; α² = 5.325135e-5; shifts −56.603 and −11.321 µeV; doublet 45.283 µeV = 10.949 GHz against a measured 10.97 GHz.' },
        { q: 'The spin-doubling census (solution figure attached): build 2n² for n = 1 through 4 from the orbital census, and state how many electrons the n = 3 shell holds.', figures: [{ caption: 'The 2n² census ladder: the shells n = 1 to 4 carrying 2, 8, 18 and 32 states — n² orbitals each doubled by spin — with the n = 3 rung highlighted at 18 electrons.', svg: qchemDSol3() }], solution: [
          'Sol. Split: the orbital census, the doubling, the ladder, the shell.',
          'The orbital census: n² orbitals per shell — 1, 4, 9, 16 for n = 1, 2, 3, 4, the count lesson 4.3 drew.',
          'The doubling: two m_s values ride every orbital, so the state census is 2n².',
          'The ladder: 2, 8, 18, 32 — the solution figure draws it rung by rung with the orbital arithmetic labelled.',
          'The shell: n = 3 carries 9 orbitals × 2 = 18 electrons — the number Pauli’s rule will enforce as capacity in chapter 5.',
        ], answer: '2n² = 2, 8, 18, 32; the n = 3 shell holds 18 electrons (9 orbitals × 2 spin states).' },
      ] },
      { level: 'L4', questions: [
        { q: 'The Boltzmann honesty (solution figure attached): compute the population ratio N(upper)/N(lower) for the two spin states at 298.15 K and B = 1 T, quantify the excess, and state what spectroscopy does about it.', figures: [{ caption: 'The Boltzmann near-equality bars: the lower state normalized to 1.000000, the upper at 0.995499 — the excess 0.004501, about 0.45 percent, marked between the two nearly equal rooms.', svg: qchemDSol2() }], solution: [
          'Sol. Split: the split, the yardstick, the ratio, the fight.',
          'The split at 1 T: ΔE = g_e μ_B B = 1.159019e-04 eV — the ledger’s price for flipping one electron.',
          'The yardstick: kT at 298.15 K is about 1/40 of an electron-volt — two orders of magnitude larger than the split.',
          'Boltzmann: N(upper)/N(lower) = exp(−ΔE/kT) ≈ 0.995499 at 298.15 K and 1 T.',
          'The excess: 1 − 0.995499 = 0.004501 — about 0.45 percent, the near-equality the solution figure’s bars show.',
          'The fight: raise the field (the split grows linearly) and drop the temperature (kT shrinks) — both amplify the exponent the half-percent rides on.',
        ], answer: 'N(upper)/N(lower) = 0.995499 at 298.15 K, 1 T — an excess of 0.004501; EPR answers with high fields and cryogenic temperatures.' },
        { q: 'The Stern-Gerlach counting essay: set up the experiment, state what the orbital story and the classical story each promise, give the verdict, and read it as the spin postulate written backwards.', solution: [
          'Sol. Split: the setup, the two promises, the verdict, the reading.',
          'The setup: a beam of neutral silver atoms — outer electron 5s¹ — through an inhomogeneous field; the gradient turns moment projections into forces and sorts the beam on a glass plate.',
          'The orbital promise: l = 0 means no orbital moment, so ONE undeflected spot — the ghost prediction Figure F2 crosses out.',
          'The classical promise: continuously many moment orientations smear into one broad band, not two sharp lines.',
          'The verdict: exactly two spots, sharp, with nothing between — a census neither rival story can produce.',
          'The reading: the moment belongs to the electron itself and takes exactly two projections, m_s = ±1/2 — the spin postulate, inferred from the glass.',
        ], answer: 'Two spots from an l = 0 atom: orbital stories predict one spot, classical stories a smear — the verdict is an intrinsic, two-valued moment, the spin postulate’s evidence.' },
        { q: 'Exam-style Zeeman pricing: a 2p sublevel sits in a 1 T field. Price the three orbital components, state the selection rules for emission down to 1s, and count the lines the triplet can emit.', solution: [
          'Sol. Split: the components, the rules, the count.',
          'The components: m_l = +1, 0, −1 at shifts +5.788382e-05 eV, 0 and −5.788382e-05 eV — spacing μ_B B per step at 1 T.',
          'The rules: Δl = ±1 (2p → 1s qualifies) and Δm_l = 0, ±1 — the chapter 4 selection arithmetic.',
          'The count: three allowed m-changes → three emission lines at three frequencies, equally spaced by μ_B B.',
          'The resolution note: each line is itself a close spin pair with gap 1.159e-4 eV — the fine structure waiting behind the triplet.',
        ], answer: 'shifts +5.788382e-05, 0, −5.788382e-05 eV; rules Δl = ±1, Δm_l = 0, ±1; three equally spaced lines, each spin-doubled.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The EPR instrument essay: why does the Larmor constant make EPR a microwave technique, and how do the near-equal room-temperature populations shape the instrument’s design? Quote every number at its engine-pinned value.', solution: [
          'Sol. Split: the constant, the band, the populations, the design.',
          'The constant: f = g_e μ_B B / h = 28.024951 GHz per tesla — one tesla of field trades for 28.024951 billion flips per second.',
          'The band: that frequency is microwave, so an EPR spectrometer is cavities, waveguides and swept-field electromagnets — not optics.',
          'The populations: N(upper)/N(lower) = 0.995499 at 298.15 K and 1 T — absorption is weak because the two rooms are nearly equally full.',
          'The design: sweep B until the resonance condition g_e μ_B B = h·f is met, and push the ratio away from 0.995499 with larger fields and colder samples — every improvement multiplies the small exponent ΔE/kT.',
        ], answer: '28.024951 GHz per tesla puts the resonance in the microwave band; the 0.995499 near-equality forces high fields and cryogenics to sharpen the absorption.' },
        { q: 'The fine-structure honesty essay: name the two Dirac corrections, state the α² scaling, price the predicted doublet, quote the measured value, and say what closes the residual — and why this lesson leaves it unpriced.', solution: [
          'Sol. Split: the corrections, the scale, the census, the residual.',
          'The corrections: the relativistic kinetic shift and the spin-orbit coupling — the second exists only because the electron spins.',
          'The scale: both ride α² = 5.325135e-5 of the bare energy; the bare 2p rung is E₂ = 3.401423 eV.',
          'The census: the weights 5/4 and 1/4 give shifts −56.603 and −11.321 µeV — a doublet of 45.283 µeV = 10.949 GHz.',
          'The measured value: 10.97 GHz — Dirac lands close and slightly short.',
          'The residual: the Lamb shift, a quantum-electrodynamic correction outside the α² census — flagged honestly here, priced only with QED machinery.',
        ], answer: 'relativistic + spin-orbit terms at α² of the bare 3.401423 eV; doublet −56.603/−11.321 µeV, 45.283 µeV = 10.949 GHz vs measured 10.97 GHz — the Lamb residue closes the rest.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full spin ledger essay: assemble the entire lesson in one chain — postulate, algebra, verdict, ledger, triplet, doublet, census — quoting every pinned number at its pinned rounding.', solution: [
          'Sol. Split: the seven stations, in order.',
          'Postulate: s = 1/2 with m_s = ±1/2 — a fourth quantum number nothing orbital mints.',
          'Algebra: |S| = 0.86602540 ħ, S_z = ±0.5 ħ, tilt 54.7356° with cos θ = 0.57735 = 1/√3 — the angle that returns as the d_z² cone angle of lesson 4.6.',
          'Verdict: the Ag beam (5s¹, l = 0) lands as two sharp spots — the moment is not orbital.',
          'Ledger: E = g_e μ_B m_s B; split 1.159e-4 eV per tesla; Larmor clock 28.024951 GHz per tesla; Boltzmann ratio 0.995499 at 298.15 K.',
          'Triplet: the 2p level splits in 5.788382e-05 eV steps at 1 T — the normal Zeeman triplet, each member spin-doubled.',
          'Doublet: Dirac’s α² census (α² = 5.325135e-5 on the bare 3.401423 eV) shifts −56.603 and −11.321 µeV — 45.283 µeV = 10.949 GHz against a measured 10.97 GHz.',
          'Census: 2n² = 2, 8, 18, 32; the n = 3 shell holds 18 electrons; Pauli’s rule in chapter 5 turns the census into capacity.',
        ], answer: 'postulate → |S| = 0.86602540 ħ at 54.7356° → two-spot verdict → 1.159e-4 eV and 28.024951 GHz per tesla → 5.788382e-05 eV triplet steps → −56.603/−11.321 µeV doublet (45.283 µeV = 10.949 GHz vs 10.97) → census 2, 8, 18, 32.' },
        { q: 'The Pauli preview essay: state the exclusion principle with all four quantum numbers, show that the 2n² census is its shadow, and explain why chapter 5’s aufbau opens on the fourth number this lesson supplied.', solution: [
          'Sol. Split: the rule, the shadow, the architecture, the handoff.',
          'The rule: no two electrons in an atom may share all four quantum numbers (n, l, m_l, m_s) — Pauli exclusion, quoted by GATE CY 2026 in the same breath as electron spin.',
          'The shadow: n² orbital addresses (lesson 4.3) times two spin projections (this lesson) gives 2n² states per shell — 2, 8, 18, 32 — but only the rule makes those states exclusive, turning a census into a capacity.',
          'The architecture: with exclusivity granted, each orbital holds exactly two electrons of opposite spin; subshells 1, 3, 5, 7 orbitals wide fill in sequence — configurations, blocks, the periodic table’s shape.',
          'The handoff: chapter 5 builds the aufbau on the fourth number this lesson supplied — spin doubles the world; Pauli decides who may live in it.',
        ], answer: 'no two electrons share all of (n, l, m_l, m_s); the 2n² census (2, 8, 18, 32) is the rule’s shadow; chapter 5’s aufbau is this census enforced.' },
      ] },
    ] },
  ],
}

/* ==================================================================
 * seat E — lesson 4.5 'Variations of Radial Wave Function R'
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). The RADIAL register: the
 * six explicit functions R10..R32, the Simpson normalization census,
 * the nucleus-amplitude ladder, the radial-distribution peaks (the 2s
 * twins, the circular law 4/9/16, the 3s numeric triple), the e^(-x/n)
 * decay scale, and the 2s-vs-2p penetration contrast that opens ch.5's
 * shielding door. Lesson 4.3 priced the node arithmetic; lesson 4.6
 * owns the ANGULAR Y functions — this seat never touches them.
 *
 * Every number below is pinned in pin_check_qchem4.py (R45 + EX-45
 * block, GREEN) and recomputed by v-qchem405.ts. Ground registers:
 * GATE CY 2026 syllabus ('Hydrogen and hydrogen-like atoms: atomic
 * orbitals; radial distribution function'), CSIR-NET chemical sciences
 * ('shapes of atomic orbitals'), NIST CODATA-2018 (a0 = 0.5291772 A),
 * OpenStax University Physics 3 §8.1 as discipline map — never
 * reproduced. STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the vivid census — 13 library-wide hexes)     */
/* ------------------------------------------------------------------ */
const cE = {
  ink: '#166534',      // deep green — titles, axes
  mid: '#16a34a',      // green — secondary strokes
  teal: '#0d9488',     // teal — primary curves
  tealInk: '#0f766e',  // deep teal — labels
  amber: '#d97706',    // amber — the 2s curve, highlights
  orange: '#ea580c',   // orange — the 3d curve, hot marks
  red: '#dc2626',      // red — zeros, warnings
  panel: '#fef3c7',    // pale amber fill
  panel2: '#ffedd5',   // pale orange fill
  gold: '#fcd34d',     // gold — fills, chips
  mint: '#5eead4',     // mint — faint grid
  white: '#ffffff',
}

const fE = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rE = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat E SVG helpers (plain text only — no $, no ^, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const qchemETxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cE.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rE(x)}" y="${rE(y)}" font-family="${fE}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemELine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cE.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rE(x1)}" y1="${rE(y1)}" x2="${rE(x2)}" y2="${rE(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemEDot = (x: number, y: number, color = cE.ink, r = 3.5): string =>
  `<circle cx="${rE(x)}" cy="${rE(y)}" r="${r}" fill="${color}"/>`

const qchemERect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rE(x)}" y="${rE(y)}" width="${rE(w)}" height="${rE(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemEArrow = (x1: number, y1: number, x2: number, y2: number, color = cE.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemELine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rE(x2)},${rE(y2)} ${rE(bx + px * 4.5)},${rE(by + py * 4.5)} ${rE(bx - px * 4.5)},${rE(by - py * 4.5)}" fill="${color}"/>`
}

const qchemESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemECurve = (pts: [number, number][], color: string, w = 2.6, dash = ''): string =>
  `<polyline points="${pts.map(([x, y]) => `${rE(x)},${rE(y)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/* ------------------------------------------------------------------ */
/* the six radial functions, evaluated for the figure arithmetic        */
/* (x = r/a; mirrors pin_check_qchem4.py R45 exactly)                   */
/* ------------------------------------------------------------------ */
const R10f = (x: number): number => 2 * Math.exp(-x)
const R20f = (x: number): number => (1 / (2 * Math.sqrt(2))) * (2 - x) * Math.exp(-x / 2)
const R21f = (x: number): number => (1 / (2 * Math.sqrt(6))) * x * Math.exp(-x / 2)
const R30f = (x: number): number => (2 / (81 * Math.sqrt(3))) * (27 - 18 * x + 2 * x * x) * Math.exp(-x / 3)
const R31f = (x: number): number => (8 / (27 * Math.sqrt(6))) * (1 - x / 6) * x * Math.exp(-x / 3)
const R32f = (x: number): number => (4 / (81 * Math.sqrt(30))) * x * x * Math.exp(-x / 3)

/* shell census P = x^2 R^2 for the RDF curves */
const P10f = (x: number): number => x * x * R10f(x) ** 2
const P20f = (x: number): number => x * x * R20f(x) ** 2
const P21f = (x: number): number => x * x * R21f(x) ** 2
const P30f = (x: number): number => x * x * R30f(x) ** 2
const P32f = (x: number): number => x * x * R32f(x) ** 2

/* sample a function on a grid and scale it to its own maximum */
const eSample = (f: (x: number) => number, x0: number, x1: number, n = 560): [number, number][] => {
  const pts: [number, number][] = []
  let m = 0
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    const v = f(x)
    if (v > m) m = v
    pts.push([x, v])
  }
  if (m <= 0) m = 1
  return pts.map(([x, v]) => [x, v / m])
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the nucleus-amplitude ladder: 2 / 0.7071 / 0.3849 and the p/d zero */
const qchemEFig1 = (): string => {
  const p: string[] = []
  const a1s = R10f(0)                       // 2
  const a2s = R20f(0)                       // 0.70710678
  const a3s = R30f(0)                       // 0.38490018
  const TOP = 64, BASE = 316, L = 76
  const yOf = (v: number): number => BASE - (v / 2.2) * (BASE - TOP)
  /* axis + ticks */
  p.push(qchemELine(L, TOP - 14, L, BASE, cE.ink, 1.8))
  for (const v of [0, 0.5, 1, 1.5, 2]) {
    p.push(qchemELine(L, yOf(v), L - 6, yOf(v), cE.mid, 1.4))
    p.push(qchemETxt(L - 12, yOf(v) + 4, `${v}`, 10.5, cE.mid, 'end'))
  }
  p.push(qchemETxt(L - 12, TOP - 20, 'R(0)', 11.5, cE.tealInk, 'end', '700'))
  /* the three s bars */
  const bar = (cx: number, v: number, fill: string, stroke: string, name: string, val: string): void => {
    const yTop = yOf(v)
    p.push(qchemERect(cx - 23, yTop, 46, BASE - yTop, fill, stroke, 2))
    p.push(qchemETxt(cx, yTop - 10, val, 12.5, stroke, 'middle', '700'))
    p.push(qchemETxt(cx, BASE + 22, name, 12.5, cE.ink, 'middle', '700'))
  }
  bar(134, a1s, cE.gold, cE.teal, '1s', '2')
  bar(222, a2s, cE.panel, cE.amber, '2s', '0.7071')
  bar(310, a3s, cE.panel2, cE.orange, '3s', '0.3849')
  /* ratio arrows from the 1s top down to the 2s / 3s tops */
  p.push(qchemEArrow(166, yOf(a1s) + 6, 196, yOf(a2s) - 4, cE.amber, 2))
  p.push(qchemETxt(232, yOf(a1s) + 58, '×0.35355339', 11.5, cE.amber, 'start', '700'))
  p.push(qchemEArrow(170, yOf(a1s) + 10, 288, yOf(a3s) - 4, cE.orange, 2, '4 3'))
  p.push(qchemETxt(244, yOf(a1s) + 106, '×0.19245009', 11.5, cE.orange, 'start', '700'))
  /* right panel: the p/d zero row */
  p.push(qchemELine(400, BASE, 612, BASE, cE.red, 2.2, '6 4'))
  const zdot = (x: number, name: string): void => {
    p.push(qchemEDot(x, BASE, cE.red, 5))
    p.push(qchemETxt(x, BASE + 22, name, 12, cE.red, 'middle', '700'))
    p.push(qchemETxt(x, BASE - 12, '0', 12, cE.red, 'middle', '700'))
  }
  zdot(436, '2p')
  zdot(506, '3p')
  zdot(576, '3d')
  p.push(qchemETxt(506, BASE - 34, 'the angular-momentum zero:', 11.5, cE.red, 'middle', '700'))
  p.push(qchemETxt(506, BASE - 18, 'p and d vanish at the nucleus', 11.5, cE.red, 'middle', '700'))
  p.push(qchemETxt(320, 32, 'the nucleus-amplitude ladder — only s functions reach r = 0', 13.5, cE.ink, 'middle', '700'))
  p.push(qchemETxt(320, 356, 'heights in a-units: each step up n divides the 1s amplitude by n·√n', 11.5, cE.tealInk))
  p.push(qchemETxt(320, 374, 'a nuclear probe feels s density only — the contact register', 11.5, cE.mid))
  return qchemESvg(640, 392, 'Bar ladder of the nuclear amplitudes: 1s at 2, 2s at 0.7071, 3s at 0.3849, with ratio arrows and a dashed zero row for 2p, 3p and 3d', p.join(''))
}

/* Fig 2 — the RDF curves to scale: 2s twins, 2p at 4, 3d at 9 */
const qchemEFig2 = (): string => {
  const p: string[] = []
  const L = 84, R = 604, T = 60, B = 306
  const xOf = (x: number): number => L + (x / 14) * (R - L)
  const yOf = (v: number): number => B - v * (B - T)
  for (const gx of [2, 4, 6, 8, 10, 12]) p.push(qchemELine(xOf(gx), T, xOf(gx), B, cE.mint, 1))
  p.push(qchemELine(L, B, R + 6, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8, 10, 12, 14]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 20, `${t}`, 10.5, cE.mid))
  }
  p.push(qchemETxt((L + R) / 2, B + 42, 'x = r/a', 11.5, cE.tealInk))
  p.push(qchemECurve(eSample(P20f, 0, 14).map(([x, v]) => [xOf(x), yOf(v)]), cE.amber, 2.8))
  p.push(qchemECurve(eSample(P21f, 0, 14).map(([x, v]) => [xOf(x), yOf(v)]), cE.teal, 2.8))
  p.push(qchemECurve(eSample(P32f, 0, 14).map(([x, v]) => [xOf(x), yOf(v)]), cE.orange, 2.8))
  /* peak markers */
  p.push(qchemELine(xOf(0.763932), T, xOf(0.763932), B, cE.amber, 1.4, '4 3'))
  p.push(qchemELine(xOf(5.236068), T, xOf(5.236068), B, cE.amber, 1.4, '4 3'))
  p.push(qchemELine(xOf(4), T, xOf(4), B, cE.teal, 1.4, '4 3'))
  p.push(qchemELine(xOf(9), T, xOf(9), B, cE.orange, 1.4, '4 3'))
  p.push(qchemEDot(xOf(0.763932), T, cE.amber, 4))
  p.push(qchemEDot(xOf(5.236068), T, cE.amber, 4))
  p.push(qchemEDot(xOf(4), T, cE.teal, 4))
  p.push(qchemEDot(xOf(9), T, cE.orange, 4))
  p.push(qchemETxt(xOf(0.763932), T - 10, '0.764', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(5.236068), T - 10, '5.236', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(4), T + 16, '4', 10.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(xOf(9), T + 16, '9', 10.5, cE.orange, 'middle', '700'))
  /* the 2s node on the axis */
  p.push(qchemEDot(xOf(2), B, cE.red, 4))
  p.push(qchemETxt(xOf(2), B + 34, '2s node at 2a', 10.5, cE.red, 'middle', '700'))
  /* curve name labels */
  p.push(qchemETxt(xOf(6.6), B - 118, '2s', 12.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(5.0), B - 148, '2p', 12.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(xOf(10.2), B - 118, '3d', 12.5, cE.orange, 'middle', '700'))
  p.push(qchemETxt(320, 28, 'shell census P(x) = x²·R² — each curve scaled to its own peak', 13, cE.ink, 'middle', '700'))
  p.push(qchemETxt(320, 374, '2s twins at 3 − √5 = 0.763932 and 3 + √5 = 5.236068; the circular law puts 2p at 4a and 3d at 9a', 11.5, cE.tealInk))
  return qchemESvg(640, 392, 'Radial distribution curves for 2s, 2p and 3d against x equals r over a, each scaled to its own peak, with the 2s twin peaks at 0.764 and 5.236, the 2p peak at 4 and the 3d peak at 9 marked', p.join(''))
}

/* Fig 3 — the decay family on one log plot: slopes -1, -1/2, -1/3 */
const qchemEFig3 = (): string => {
  const p: string[] = []
  const L = 86, R = 600, T = 62, B = 308
  const xOf = (x: number): number => L + (x / 9) * (R - L)
  const yOf = (v: number): number => T + (-v / 3.5) * (B - T)
  for (const gy of [-1, -2, -3]) p.push(qchemELine(L, yOf(gy), R, yOf(gy), cE.mint, 1))
  p.push(qchemELine(L, B, R + 6, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 20, `${t}`, 10.5, cE.mid))
  }
  for (const g of [0, -1, -2, -3]) {
    p.push(qchemELine(L - 6, yOf(g), L, yOf(g), cE.mid, 1.2))
    p.push(qchemETxt(L - 12, yOf(g) + 4, `${g}`.replace('-', '−'), 10.5, cE.mid, 'end'))
  }
  p.push(qchemETxt(L - 12, T - 20, 'ln(R / R(0))', 11.5, cE.tealInk, 'end', '700'))
  p.push(qchemETxt((L + R) / 2, B + 42, 'x = r/a', 11.5, cE.tealInk))
  /* the three straight tails: ln(R/R(0)) = -x/n */
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(3.5), yOf(-3.5)]], cE.teal, 2.8))
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(7), yOf(-3.5)]], cE.amber, 2.8))
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(9), yOf(-3)]], cE.orange, 2.8))
  p.push(qchemETxt(xOf(3.5), yOf(-3.5) - 12, '1s · slope −1', 11.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(xOf(7), yOf(-3.5) - 12, '2s · slope −1/2', 11.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(8.55), yOf(-3) - 30, '3s · slope −1/3', 11.5, cE.orange, 'middle', '700'))
  /* the witnesses on the 1s line */
  p.push(qchemEDot(xOf(1), yOf(-1), cE.tealInk, 4.5))
  p.push(qchemEDot(xOf(2), yOf(-2), cE.tealInk, 4.5))
  p.push(qchemETxt(xOf(1) - 12, yOf(-1) + 4, 'e⁻¹', 11.5, cE.tealInk, 'end', '700'))
  p.push(qchemETxt(xOf(2) - 12, yOf(-2) + 4, 'e⁻²', 11.5, cE.tealInk, 'end', '700'))
  p.push(qchemETxt(343, 28, 'the decay family on one log plot: straight lines of slope −1/n', 13, cE.ink, 'middle', '700'))
  p.push(qchemETxt(343, 374, 'witnesses on the 1s line: at x = 1 the amplitude stands at e⁻¹ = 0.36787944; at x = 2, at e⁻² = 0.13533528', 11.5, cE.tealInk))
  return qchemESvg(640, 392, 'Log plot of the 1s, 2s and 3s amplitude tails as straight lines of slope minus 1, minus one half and minus one third, with the e to the minus 1 and e to the minus 2 witnesses dotted on the 1s line', p.join(''))
}

/* Fig 4 — 2s versus 2p: the inner lobe under the 1s core, means at 6a / 5a */
const qchemEFig4 = (): string => {
  const p: string[] = []
  const L = 80, R = 600, T = 60, B = 302
  const xOf = (x: number): number => L + (x / 12) * (R - L)
  const yOf = (v: number): number => B - v * (B - T)
  for (const gx of [2, 4, 6, 8, 10]) p.push(qchemELine(xOf(gx), T, xOf(gx), B, cE.mint, 1))
  p.push(qchemELine(L, B, R + 6, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8, 10, 12]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 20, `${t}`, 10.5, cE.mid))
  }
  p.push(qchemETxt((L + R) / 2, B + 42, 'x = r/a', 11.5, cE.tealInk))
  p.push(qchemECurve(eSample(P10f, 0, 12).map(([x, v]) => [xOf(x), yOf(v)]), cE.mid, 2, '6 4'))
  p.push(qchemECurve(eSample(P20f, 0, 12).map(([x, v]) => [xOf(x), yOf(v)]), cE.amber, 2.8))
  p.push(qchemECurve(eSample(P21f, 0, 12).map(([x, v]) => [xOf(x), yOf(v)]), cE.teal, 2.8))
  /* the means */
  p.push(qchemELine(xOf(5), T, xOf(5), B, cE.tealInk, 1.6, '5 4'))
  p.push(qchemELine(xOf(6), T, xOf(6), B, cE.amber, 1.6, '5 4'))
  p.push(qchemETxt(xOf(5) - 6, 50, 'mean 2p = 5a', 11, cE.tealInk, 'end', '700'))
  p.push(qchemETxt(xOf(6) + 6, 50, 'mean 2s = 6a', 11, cE.amber, 'start', '700'))
  /* the 1s core peak and the 2s inner peak */
  p.push(qchemEDot(xOf(1), T, cE.mid, 4))
  p.push(qchemETxt(xOf(1) - 10, 50, '1s core peak at a', 11, cE.mid, 'end', '700'))
  const innerY = yOf(P20f(0.763932) / (27.42 * (2 - 5.236068) ** 2 * Math.exp(-5.236068)))
  p.push(qchemEDot(xOf(0.763932), innerY, cE.amber, 4.5))
  p.push(qchemEArrow(xOf(0.763932) + 4, innerY + 6, xOf(0.763932) + 34, 314, cE.amber, 1.8))
  p.push(qchemETxt(xOf(5.236068), 50, '2s outer peak', 11, cE.amber, 'middle', '700'))
  /* curve name labels */
  p.push(qchemETxt(xOf(6.5), B - 208, '2s', 12.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(3.2), B - 224, '2p', 12.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(340, 28, 'penetration: the 2s census carries an inner lobe the 2p census cannot own', 13, cE.ink, 'middle', '700'))
  p.push(qchemETxt(340, 338, 'the 2s inner peak sits at 0.764a, under the 1s core peak at a — the reaching tail', 11.5, cE.tealInk))
  p.push(qchemETxt(340, 356, 'means marked at 5a and 6a; only the s curve owns the inner lobe', 11.5, cE.mid))
  return qchemESvg(640, 374, 'Radial distribution curves for 1s dashed, 2s and 2p against x equals r over a, with the 1s core peak at a, the 2s inner peak at 0.764a under it, the outer 2s peak and the mean radii marked at 5a and 6a', p.join(''))
}

/* Sol fig A — the 2s peak quadratic solved (for the twin-peak exercise) */
const qchemESolA = (): string => {
  const p: string[] = []
  const L = 70, R = 570, T = 70, B = 180
  const xOf = (x: number): number => L + (x / 8) * (R - L)
  const yOf = (v: number): number => B - v * (B - T)
  p.push(qchemETxt(320, 26, 'the 2s quadratic: x² − 6x + 4 = 0 → x = 3 ± √5', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(L, B, R, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 18, `${t}`, 10, cE.mid))
  }
  p.push(qchemECurve(eSample(P20f, 0, 8).map(([x, v]) => [xOf(x), yOf(v)]), cE.amber, 2.8))
  p.push(qchemELine(xOf(2), T - 4, xOf(2), B, cE.red, 1.4, '4 3'))
  p.push(qchemEDot(xOf(0.763932), yOf(P20f(0.763932) / 1.526), cE.amber, 4.5))
  p.push(qchemEDot(xOf(5.236068), yOf(1), cE.amber, 4.5))
  p.push(qchemETxt(xOf(0.763932), B + 32, '0.763932a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(2), B + 32, 'node 2a', 10.5, cE.red, 'middle', '700'))
  p.push(qchemETxt(xOf(5.236068), B + 32, '5.236068a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(6.6), yOf(P20f(6.6) / 1.526) - 10, '2s census', 11, cE.amber, 'middle', '700'))
  p.push(qchemETxt(320, 226, 'both roots real: the inner peak sits under the 1s shell (which peaks at a); the outer lies beyond it', 11.5, cE.tealInk))
  return qchemESvg(640, 244, 'The 2s shell census curve with the two quadratic roots marked at 0.763932a and 5.236068a and the red node dashed line at 2a between them', p.join(''))
}

/* Sol fig B — the circular-law ladder 4 / 9 / 16 (for the circular-law exercise) */
const qchemESolB = (): string => {
  const p: string[] = []
  const yOf = (v: number): number => 190 - (v / 16) * 150
  p.push(qchemETxt(320, 26, 'the circular law: the peak sits at x = n²a', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(110, 40, 110, 192, cE.ink, 1.8))
  const rung = (v: number, color: string, name: string): void => {
    p.push(qchemELine(110, yOf(v), 300, yOf(v), color, 3))
    p.push(qchemEDot(110, yOf(v), color, 4))
    p.push(qchemETxt(312, yOf(v) + 4, name, 12, color, 'start', '700'))
  }
  rung(16, cE.orange, '4f · 16a (n = 4)')
  rung(9, cE.amber, '3d · 9a (n = 3)')
  rung(4, cE.teal, '2p · 4a (n = 2)')
  p.push(qchemETxt(110, 34, 'x = n²a', 10.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(468, 88, 'from 2n/x − 2/n = 0', 11.5, cE.tealInk, 'middle'))
  p.push(qchemETxt(468, 110, 'x = n² exactly', 12, cE.ink, 'middle', '700'))
  p.push(qchemETxt(468, 132, 'the ladder: 4 · 9 · 16', 11.5, cE.amber, 'middle'))
  p.push(qchemETxt(320, 226, 'one rung per circular state: the peak marches out as the square of the principal quantum number', 11.5, cE.tealInk))
  return qchemESvg(640, 244, 'Ladder of circular-state peaks at 4a, 9a and 16a for 2p, 3d and 4f, derived from the one-line circular law', p.join(''))
}

/* Sol fig C — the 2s census address strip (for the peak-vs-mean-vs-rms exercise) */
const qchemESolC = (): string => {
  const p: string[] = []
  const xOf = (x: number): number => 70 + (x / 8) * 500
  p.push(qchemETxt(320, 26, 'the 2s census addresses on one axis', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(70, 120, 600, 120, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8]) {
    p.push(qchemELine(xOf(t), 120, xOf(t), 125, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), 141, `${t}`, 10, cE.mid))
  }
  p.push(qchemEDot(xOf(0.763932), 120, cE.amber, 5))
  p.push(qchemETxt(xOf(0.763932), 106, 'inner 0.764a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemEDot(xOf(5.236068), 120, cE.amber, 5))
  p.push(qchemETxt(xOf(5.236068), 106, 'outer 5.236068a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemELine(xOf(6), 60, xOf(6), 120, cE.tealInk, 1.8, '5 4'))
  p.push(qchemETxt(xOf(6) - 6, 88, 'mean 6a', 11, cE.tealInk, 'end', '700'))
  p.push(qchemELine(xOf(6.480741), 60, xOf(6.480741), 120, cE.orange, 1.8, '5 4'))
  p.push(qchemETxt(xOf(6.480741) + 6, 104, 'rms 6.480741a', 11, cE.orange, 'start', '700'))
  p.push(qchemETxt(320, 174, 'the outer peak leads the mean leads the rms: 5.236068 < 6 < 6.480741 — the census leans right', 11.5, cE.tealInk))
  p.push(qchemETxt(320, 192, 'the inner peak at the left edge is the penetration lobe the averages never see', 11.5, cE.mid))
  return qchemESvg(640, 210, 'Axis strip of the 2s census addresses: inner peak 0.764a, outer peak 5.236068a, mean 6a and rms 6.480741a in order', p.join(''))
}

/* Sol fig D — the 1s log-line witnesses (for the decay exercise) */
const qchemESolD = (): string => {
  const p: string[] = []
  const xOf = (x: number): number => 80 + (x / 3.5) * 250
  const yOf = (v: number): number => 50 + (-v / 3.5) * 140
  p.push(qchemETxt(320, 26, 'the 1s tail: two witnesses on one log line', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(80, 190, 360, 190, cE.ink, 1.6))
  p.push(qchemELine(80, 44, 80, 190, cE.ink, 1.6))
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(3.5), yOf(-3.5)]], cE.teal, 2.8))
  p.push(qchemETxt(80, 38, 'ln(R / R(0))', 10.5, cE.tealInk, 'start', '700'))
  p.push(qchemETxt(220, 208, 'x = r/a', 10.5, cE.tealInk))
  p.push(qchemETxt(xOf(1), 206, '1', 10, cE.mid))
  p.push(qchemETxt(xOf(2), 206, '2', 10, cE.mid))
  p.push(qchemEDot(xOf(1), yOf(-1), cE.tealInk, 4.5))
  p.push(qchemEDot(xOf(2), yOf(-2), cE.tealInk, 4.5))
  p.push(qchemETxt(xOf(1) + 10, yOf(-1) - 8, 'e⁻¹ = 0.36787944', 11, cE.tealInk, 'start', '700'))
  p.push(qchemETxt(xOf(2) + 10, yOf(-2) - 8, 'e⁻² = 0.13533528', 11, cE.tealInk, 'start', '700'))
  p.push(qchemETxt(470, 100, 'one factor of e per a-unit:', 11.5, cE.mid, 'middle'))
  p.push(qchemETxt(470, 122, '0.0498 at 3a, 0.0183 at 4a', 11.5, cE.mid, 'middle'))
  return qchemESvg(640, 230, 'Log line of the 1s amplitude tail with the two witnesses e to the minus 1 and e to the minus 2 dotted at one and two Bohr radii', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonQchemE: Lesson = {
  id: 'qchem-radial-variations',
  number: '4.5',
  title: 'Variations of Radial Wave Function R',
  concepts: [
    'radial wavefunction',
    'normalization',
    'amplitude at the nucleus',
    'radial distribution peak',
    'exponential decay scale',
    'penetration',
    'shielding preview',
  ],
  objectives: [
    'Write the six explicit radial functions R₁₀ through R₃₂ in the x = r/a register and verify each normalizes to 1 at the 10⁻⁶ Simpson census.',
    'Compute the nucleus amplitudes 2, 0.70710678 and 0.38490018 with ratios 0.35355339 and 0.19245009, and state why only s functions reach r = 0.',
    'Locate the radial-distribution peaks exactly: the 2s twins 3 − √5 = 0.763932a and 3 + √5 = 5.236068a, the circular law 4/9/16 for 2p/3d/4f, and the 3s numeric triple 0.74, 4.1859, 13.074.',
    'Read the exponential decay law off the functions — each amplitude falls by a factor e for every a-units of x = r/a divided by n — and price the 1s witnesses 0.36787944 at a and 0.13533528 at 2a.',
    'Contrast 2s and 2p penetration (mean radii 6a against 5a, yet an s-tail that reaches the nucleus) and name the shielding doorway this opens into chapter 5.',
  ],
  prerequisites: ['qchem-node-arithmetic'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    /* ---------- section 1: Six Functions Carry the Story ---------- */
    { kind: 'heading', text: 'Six Functions Carry the Story' },
    { kind: 'para', text: 'Every picture of the hydrogen atom that chemistry ever draws — a 1s sphere, a 2p dumbbell, a 3d clover — stands on a radial foundation that this lesson now writes out in full. Lesson 4.3 found the nodes; lesson 4.4 added the spin; lesson 4.6 will dress the angular scaffolding. What remains between them is the atom\u2019s load-bearing wall: the **radial wave function** R, the part of the full wave function Ψ = R·Y that handles distance. Six explicit functions carry the whole story for n = 1, 2 and 3 — R₁₀ through R₃₂ — and every one of the chapter\u2019s later claims (orbital sizes, shapes, shieldings, spectroscopies) is a sentence about one of these six formulas. They are worth writing out, worth normalizing, and worth knowing line by line: not because anyone memorizes coefficients, but because each formula is a small machine whose parts — a prefactor, a polynomial, an exponential — each do one measurable job.' },
    { kind: 'para', text: 'Set the register first. Throughout this lesson the distance variable is $x = r/a$, where $a = a_0 = 0.5291772$ Å is the Bohr radius for nuclear charge $Z = 1$ (the NIST CODATA-2018 value, quoted at the register\u2019s rounding). Measuring distance in units of a makes every formula clean: the polynomials count their nodes at small integers, and the exponentials carry slopes that are simple fractions. Each function below is quoted in the standard units $a^{-3/2}$ — the units R must carry so that $|\\Psi|^2$ integrates to a pure probability — and each is the product of exactly three factors: a **prefactor** (pure bookkeeping that fixes the normalization), a **polynomial** (which owns the radial nodes and the value at the nucleus), and an **exponential** (which owns the reach). Keep those three jobs separate and every puzzle this lesson poses will solve itself.' },
    { kind: 'equation', latex: 'R_{10}(r) = 2\\,a^{-3/2}\\,e^{-r/a}', note: 'R₁₀, the 1s function: a pure exponential, nuclear amplitude $2\\,a^{-3/2}$, no radial node — the atom\u2019s ground-state floor' },
    { kind: 'equation', latex: 'R_{20}(r) = \\dfrac{1}{2\\sqrt{2}}\\,a^{-3/2}\\,(2 - x)\\,e^{-x/2}, \\qquad x = \\dfrac{r}{a}', note: 'R₂₀, the 2s function: one radial node at x = 2, nuclear amplitude $0.70710678\\,a^{-3/2}$ — the polynomial flips sign through the node' },
    { kind: 'equation', latex: 'R_{21}(r) = \\dfrac{1}{2\\sqrt{6}}\\,a^{-3/2}\\,x\\,e^{-x/2}', note: 'R₂₁, the 2p function: rises linearly from the nuclear zero, no radial node — angular momentum in its simplest dress' },
    { kind: 'equation', latex: 'R_{30}(r) = \\dfrac{2}{81\\sqrt{3}}\\,a^{-3/2}\\,(27 - 18x + 2x^2)\\,e^{-x/3}', note: 'R₃₀, the 3s function: two radial nodes inside the same envelope, nuclear amplitude $0.38490018\\,a^{-3/2}$' },
    { kind: 'equation', latex: 'R_{31}(r) = \\dfrac{8}{27\\sqrt{6}}\\,a^{-3/2}\\,\\left(1 - \\dfrac{x}{6}\\right)x\\,e^{-x/3}', note: 'R₃₁, the 3p function: one radial node at x = 6, and the x factor that keeps it out of the nucleus' },
    { kind: 'equation', latex: 'R_{32}(r) = \\dfrac{4}{81\\sqrt{30}}\\,a^{-3/2}\\,x^2\\,e^{-x/3}', note: 'R₃₂, the 3d function: the circular state of n = 3 — no polynomial beyond x², no radial node, the cleanest exponential of the six' },
    { kind: 'para', text: 'Read the six like a family portrait. The three s functions (R₁₀, R₂₀, R₃₀) are the only ones with a nonzero polynomial at x = 0, so they are the only ones that reach the nucleus — a fact this lesson will price numerically in section 3. The polynomial of each non-s function carries the factor $x^l$ (x for p, x² for d), the angular-momentum suppression that keeps those electrons away from r = 0. The exponential\u2019s slope tightens as n grows — $e^{-x}$ for the n = 1 row, $e^{-x/2}$ for n = 2, $e^{-x/3}$ for n = 3 — which is the whole story of orbital reach, made quantitative in section 5. And the prefactors, forbidding as they look ($2/(81\\sqrt{3})$, $4/(81\\sqrt{30})$), are not decoration: each is exactly the constant that makes its function normalize to 1. That claim is the next section\u2019s business, and it can be checked to six decimal places.' },
    { kind: 'callout', tone: 'warn', title: 'Three factors, three jobs — never mix them', text: 'The commonest reading error is to blame the wrong factor for a feature. A **node** lives in the polynomial: no exponential ever crosses zero, so a radial node can only appear where the polynomial does. The **reach** lives in the exponential alone: the prefactor cannot stretch or shrink the tail, it only scales heights. The **absolute scale** — including the nucleus amplitudes of section 3 — lives in the prefactor together with the polynomial\u2019s value at the origin. When an exam sketch shows a 2s function that dips to zero anywhere but x = 2, or a 2p function that starts above the axis at r = 0, the error is a mixed-up factor assignment, and the register table in this section is the fastest diagnosis.' },
    { kind: 'terms', items: [
      { term: 'radial wave function', def: 'the distance part R(r) of the hydrogen wave function Ψ = R·Y: it owns the nodes, the nuclear amplitude, and the exponential reach, while the angular part Y owns the shape' },
      { term: 'normalization', def: 'the contract that total probability is 1: the integral of |R|² times the shell weight r² over all r must equal exactly 1 for every bound-state function' },
      { term: 'amplitude at the nucleus', def: 'the value R(0) read at r = 0: nonzero only for s functions (2, 0.70710678, 0.38490018 in the standard units) — the ladder a nuclear probe actually feels' },
      { term: 'radial distribution', def: 'the shell census P(r) = r²·R²: the probability of finding the electron between r and r + dr, whose peaks locate the orbitals\u2019 most probable radii' },
      { term: 'the x = r/a register', def: 'distance measured in Bohr radii (a = 0.5291772 Å at Z = 1): the unit in which every node, peak and slope of this lesson is a small exact number' },
    ] },
    { kind: 'table', caption: 'The radial register — six functions, one census: nucleus amplitudes, RDF peaks, radial nodes and tail slopes, all engine-recomputed', head: ['function', 'amplitude at nucleus', 'RDF peaks (a units)', 'radial nodes', 'tail slope per a'], rows: [
      ['R₁₀ (1s)', '2', '1 (at a)', 'none', '−1'],
      ['R₂₀ (2s)', '0.70710678', '0.763932 and 5.236068', 'one (at 2a)', '−1/2'],
      ['R₂₁ (2p)', '0', '4', 'none', '−1/2'],
      ['R₃₀ (3s)', '0.38490018', '0.74, 4.1859, 13.074', 'two (near 1.90a and 7.10a)', '−1/3'],
      ['R₃₁ (3p)', '0', '3 and 12', 'one (at 6a)', '−1/3'],
      ['R₃₂ (3d)', '0', '9', 'none', '−1/3'],
    ] },
    { kind: 'para', text: 'Keep this table within reach — it is the lesson\u2019s whole delivery, compressed. Two of its columns are quoted from other lessons\u2019 ground and are re-derived here only where the function itself hands them over: the 2s node at 2a and the 3p node at 6a are read directly off the polynomials (set 2 − x and 1 − x/6 to zero), while the 3s node pair near 1.90a and 7.10a is lesson 4.3\u2019s arithmetic, recomputed here for completeness. The two columns this lesson newly earns are the nucleus amplitudes (section 3) and the RDF peaks (section 4). The tail-slope column is section 5\u2019s whole content in one glance: the reach doubles from 1s to 2s and triples from 1s to 3s, because the exponential\u2019s denominator is n itself.' },
    { kind: 'para', text: 'One habit before the sections turn: whenever a claim below quotes a number — an amplitude, a peak, a ratio — the engine behind this lesson has recomputed it from the six formulas above, not copied it. That is the same discipline you should carry: every figure in the register is two lines of arithmetic away from the formulas, and the sections that follow walk those two lines in full.' },

    /* ---------- section 2: The Normalization Census ---------- */
    { kind: 'heading', text: 'The Normalization Census' },
    { kind: 'para', text: 'A wave function is a promise before it is a prediction: whatever $\\Psi$ may be, the theory stakes its meaning on the claim that the electron is found *somewhere* with probability 1. For a radial function the geometry sharpens the promise. The volume element in spherical coordinates carries $r^2$, so the probability the electron sits between r and r + dr is proportional to $[R(r)]^2 r^2\\,dr$ — the shell weight $r^2$ is not a choice but the price of living in three dimensions. Normalization is the demand that this integrand, gathered over all distances, sums to exactly 1.' },
    { kind: 'equation', latex: '\\int_0^{\\infty} \\left[R_{nl}(r)\\right]^2 r^2\\,dr = 1 \\qquad \\text{for every } n, l', note: 'the orthonormality contract: in the x register the same statement reads as the integral of R² x² dx over x from 0 to infinity' },
    { kind: 'para', text: 'Each prefactor in section 1 is engineered to satisfy that equation exactly — but the claim is checkable, not magical, and checking it is a habit worth building. The engine\u2019s census does it numerically: it samples $[R(x)]^2 x^2$ on a Simpson grid out to x = 200 (beyond which every exponential has decayed below $10^{-28}$) and demands the integral land within $10^{-6}$ of 1. All six pass. The same census, run by hand on the simplest member, is worth one full walk-through, because it shows the machinery with nothing hidden: prefactor, shell weight, exponential, and the factorial integral that closes the deal.' },
    { kind: 'example', title: 'The R₁₀ normalization, by hand', steps: [
      'Take the function: in the x register the a-units cancel against the shell weight, so the 1s census to run is the integral $\\int 4x^2 e^{-2x}\\,dx$.',
      'Now, split the product: the census equals 4 times the factorial integral $\\int x^2 e^{-2x}\\,dx$.',
      'Now, quote the factorial integral: $\\int_0^{\\infty} x^2 e^{-2x}\\,dx = 2!/2^3 = 2/8 = 1/4$ — factorial over the cube of the decay constant.',
      'Take the product: $4 \\times 1/4 = 1$ exactly — the census closes with no rounding at all.',
      'Hence the 1s function keeps the normalization promise identically; the other five keep it the same way, with uglier factorials that the Simpson census verifies to $10^{-6}$.',
    ], answer: 'The integral of R₁₀² x² dx equals 4 × (2/8) = 1 — the ground state keeps its promise exactly.' },
    { kind: 'callout', tone: 'insight', title: 'Normalization is a checkable promise, not a decoration', text: 'Treat every prefactor you will ever meet as a falsifiable claim. If a source hands you a radial function whose integral of R²x² misses 1, the function is wrong — no interpretation can rescue it. The engine\u2019s census (Simpson, all six within 10⁻⁶) is the same reflex a working computational chemist applies before trusting any trial orbital: normalize first, interpret second. The habit costs one integral and catches every slip of a lost factor of 2, a mis-copied square root, or an exponent off by a sign.' },
    { kind: 'para', text: 'The census also closes the units question that the prefactors raise. R carries the units $a^{-3/2}$ because $|\\Psi|^2$ must carry $a^{-3}$ (one over a volume) and the angular part is dimensionless; the shell weight $r^2\\,dr$ then carries $a^3$, and the two cancel to a pure number — which is why the x-register integrand $x^2[R(x)]^2$ is dimensionless and why the same census runs unchanged for any atom scaled by $Z$: for a hydrogen-like ion of nuclear charge $Z$ the radius register simply becomes $x = Zr/a$, the amplitudes grow as $Z^{3/2}$, and the normalization promise is unchanged. Everything priced in this lesson is therefore already in the form the multi-electron chapters will reuse.' },
    { kind: 'para', text: 'Notice what the shell weight did along the way. R₁₀ itself is largest at the nucleus and simply decays; yet the electron is *not* most likely at r = 0, because the census weights by $x^2$ — there are vastly more places to be in a shell of radius x than at the point x = 0. The product $x^2[R(x)]^2$ starts at zero, climbs, and falls: it is a different animal from R, with different peaks, and it is the quantity experiments actually sample. Section 4 gives that product a name, a graph, and a set of exact peak locations; the normalization census has already taught us to integrate it, which is the only skill the peaks will demand.' },

    /* ---------- section 3: At the Nucleus ---------- */
    { kind: 'heading', text: 'At the Nucleus' },
    { kind: 'para', text: 'Walk the six functions to r = 0 and the family splits. The s row walks in with its full amplitude: R₁₀(0) = 2, R₂₀(0) = 0.70710678 (that is, $2 \\times 1/(2\\sqrt{2}) = 1/\\sqrt{2}$), R₃₀(0) = 0.38490018 ($2/(3\\sqrt{3})$). Every non-s function walks in at exactly zero — R₂₁(0) = R₃₁(0) = R₃₂(0) = 0 — because each carries the factor $x^l$, and a positive power of x kills the value at the origin. The split is not an accident of the coefficients; it is structural, and it deserves its derivation before its numbers.' },
    { kind: 'derivation', title: 'Why p and d vanish at the nucleus', statement: 'Insert $r = 0$ into the six functions and only the s row survives. The reason is structural: near the origin, the regular solution of the radial equation behaves as $x^l$, so angular momentum itself — not any choice of coefficients — keeps p and d density away from $r = 0$.', steps: [
      { label: 'Read the small-x behavior', formula: 'R_{nl} \\sim x^{l} \\qquad (x \\to 0)', explanation: 'The radial equation\u2019s regular solution must vanish as x to the l at the origin; any gentler behavior makes the kinetic term diverge and the wave function physically unacceptable.' },
      { label: 'Find the factor in each family', formula: 'R_{21} \\propto x, \\qquad R_{31} \\propto x\\left(1 - \\tfrac{x}{6}\\right), \\qquad R_{32} \\propto x^2', explanation: 'The monomial sits visibly in every non-s formula of section 1: once for p, twice for d — the centrifugal barrier written as algebra.' },
      { label: 'Evaluate at the nucleus', formula: 'R_{21}(0) = R_{31}(0) = R_{32}(0) = 0', explanation: 'A positive power of x is zero at x = 0, exactly and forever — no numerical fine print, no exception for excited states.' },
    ], result: 'Only s functions reach the nucleus, with the ladder $R_{n0}(0) = 2/n^{3/2}$ in $a^{-3/2}$: the values $2$, $0.70710678$, $0.38490018$ for n = 1, 2, 3, and every p and d entry exactly zero.' },
    { kind: 'para', text: 'Now price the s ladder. The values fall as $2/n^{3/2}$ — from 2 to 0.70710678 to 0.38490018 — so the ratios to the ground state are $0.35355339$ (2s over 1s) and $0.19245009$ (3s over 1s). Higher s states still touch the nucleus, but ever more lightly: the n = 3 electron spends its normalization budget mostly farther out, and the register says so exactly — the ratios 0.35355339 and 0.19245009 are the whole hierarchy, quoted at full precision. The physics word for this hierarchy is **penetration**, and its full chemistry is section 6\u2019s destination; here the point is the clean arithmetic — one law, two ratios, no exceptions.' },
    { kind: 'para', text: 'A caution about reading those ratios, because the ladder invites over-interpretation. The falling nucleus amplitudes do **not** say that a 3s electron is somehow fainter or less real than a 1s electron — every function here is normalized to exactly 1 by the last section\u2019s census. What they say is about *distribution*: a higher-n function has agreed to spread its fixed unit of probability over a larger and more distant territory, so less of it remains near the origin. The 3s value 0.38490018 is the 1s value 2 diluted by geometry, not by importance. Keep the distinction in view and the penetration contrast of section 6 — where the 2s tail\u2019s inner reach matters precisely because it is exceptional among n = 2 states — will read as the natural continuation of this ladder rather than a paradox.' },
    { kind: 'figure', svg: qchemEFig1(), caption: 'Figure 1 — the nucleus-amplitude ladder. Bars at 2, 0.7071 and 0.3849 for the three s functions (heights in the standard a-units of R); the ratio arrows mark ×0.35355339 and ×0.19245009 against the 1s bar. The dashed row at zero is the p and d entry: angular momentum keeps every l greater than 0 out of the nucleus.' },
    { kind: 'para', text: 'The split has a laboratory signature, and it is the first place this lesson earns its chemistry keep. A nucleus is a probe of local electron density: hyperfine contact interactions, and the isomer-shift register of Mössbauer-type spectroscopy, read the electron density *at the nucleus* — and by the ladder just derived, they feel s electrons only. When a chemist says an s electron “sees the nucleus” or that spin density at a nucleus reports an unpaired s character, the sentence is this section\u2019s arithmetic wearing laboratory clothes: no s factor, no signal; some s factor, signal proportional to $|R(0)|^2$. The same selectivity will decide, in chapter 5, which electrons hide behind which: an inner shell shields an outer s electron less than an outer p electron, precisely because the s function\u2019s tail walks under the core while p and d stay outside.' },
    { kind: 'formula', name: 'The nucleus-amplitude law', latex: 'R_{n0}(0) = \\dfrac{2}{n^{3/2}\\,a^{3/2}} \\;\\Longrightarrow\\; \\dfrac{R_{n0}(0)}{R_{10}(0)} = n^{-3/2}', note: '2, 0.70710678, 0.38490018 for n = 1, 2, 3 — ratios 0.35355339 and 0.19245009; every l greater than 0 contributes exactly 0' },
    /* ---------- section 4: The Radial Distribution Function ---------- */
    { kind: 'heading', text: 'The Radial Distribution Function' },
    { kind: 'para', text: 'Section 2 built the integrand; this section names it and reads its peaks. The **radial distribution function** — the RDF, and the exact phrase the GATE syllabus uses — is $P(r) = r^2 [R(r)]^2$: the probability per unit dr of finding the electron anywhere in the thin spherical shell between r and r + dr. The distinction from R itself is worth hammering: R measures density *at a point*, P measures census *in a shell*, and the factor r² that separates them is the geometry of three dimensions. A 1s electron has its largest amplitude at the nucleus, yet its RDF is zero there and peaks at a — because near the origin there is almost no shell to live in. When textbooks sketch “the size of an orbital,” they are sketching P, not R; when experiments locate an electron, they sample P. Every peak quoted from here on is a peak of the shell census.' },
    { kind: 'equation', latex: 'P_{nl}(r) = r^2\\,\\left[R_{nl}(r)\\right]^2, \\qquad \\int_0^{\\infty} P_{nl}(r)\\,dr = 1', note: 'the shell census: in the x register, P behaves as x²R², and the peaks are where its logarithmic derivative vanishes' },
    { kind: 'para', text: 'The peaks surrender to one move: take the logarithmic derivative of P, set it to zero, and solve. The logarithm turns products into sums, so each factor of the census — the shell weight $x^2$, the polynomial, the exponential — contributes one clean term, and the polynomial’s zeros are automatically excluded (there the census itself is zero, a node, not a peak). For the six-function register the move produces three kinds of answers: a quadratic for 2s, a one-liner for 2p, and a law for the circular states. Each deserves its derivation.' },
    { kind: 'derivation', title: 'The 2s twin peaks', statement: 'The 2s shell census is $x^2 (2 - x)^2 e^{-x}$ on $x = r/a$ (up to a constant). Two maxima are visible already — an inner lobe and an outer lobe, separated by the node at x = 2. Find both exactly.', steps: [
      { label: 'Take the logarithmic derivative', formula: '\\frac{d}{dx}\\ln P = \\frac{2}{x} - \\frac{2}{2 - x} - 1 = 0', explanation: 'The shell weight contributes 2/x, the squared polynomial 2/(2 − x) with a sign, the exponential the constant −1.' },
      { label: 'Clear the denominators', formula: '2(2 - x) - 2x - x(2 - x) = 0 \\;\\Longrightarrow\\; x^2 - 6x + 4 = 0', explanation: 'Multiplying through by x(2 − x) folds the census into one quadratic; the factors x and 2 − x are the boundary zeros, not stationary points.' },
      { label: 'Solve the quadratic', formula: 'x = \\frac{6 \\pm \\sqrt{36 - 16}}{2} = 3 \\pm \\sqrt{5}', explanation: 'The discriminant 20 keeps both roots real and positive — an inner and an outer maximum, twins separated by the node.' },
      { label: 'Quote the register', formula: '3 - \\sqrt{5} = 0.763932, \\qquad 3 + \\sqrt{5} = 5.236068', explanation: 'Engine-bisected on the log derivative and agreeing with the quadratic to every quoted digit.' },
    ], result: 'The 2s radial distribution peaks at $0.763932\\,a$ and $5.236068\\,a$ — an inner lobe buried inside the 1s shell (which peaks at $a$) and an outer lobe beyond it.' },
    { kind: 'para', text: 'The twin structure is the 2s function’s signature, and it is worth reading slowly. The inner peak at 0.763932a sits *inside* the 1s most-probable radius: when the 2s electron dips toward the nucleus, it genuinely passes under the 1s shell, which is the fact that will make s electrons hard to shield in chapter 5. The outer peak at 5.236068a is where the 2s electron usually lives, farther out than the 2p peak at 4a — so by its outer lobe the 2s electron looks *bigger* than 2p, while by its inner lobe it looks *closer in*. Both statements are true simultaneously, and the RDF carries both honestly. Every sketch of “2s” that shows only one lobe has quietly erased half the physics.' },
    { kind: 'figure', svg: qchemEFig2(), caption: 'Figure 2 — the shell census P(x) = x²R² for 2s, 2p and 3d, each curve scaled to its own peak for shape comparison. The 2s twins stand at 3 − √5 = 0.763932 and 3 + √5 = 5.236068, split by the node at 2a; 2p peaks at 4; 3d at 9. The exponential tails all march to the right, longer for larger n.' },
    { kind: 'para', text: 'Now the one-liner and the law. For 2p the census is $x^4 e^{-x}$ (shell weight plus the squared monomial), and its logarithmic derivative $4/x - 1 = 0$ gives the peak at x = 4 — one line, no quadratic, because a pure monomial times a pure exponential has no interior structure beyond its single maximum. The 3d census is $x^6 e^{-2x/3}$, and $6/x - 2/3 = 0$ gives x = 9. Look at the sequence 4, 9 for 2p, 3d: these are n² for n = 2, 3. That is not a coincidence — it is the circular-state law, and 4f completes it at 16.' },
    { kind: 'derivation', title: 'The circular-state peak law', statement: 'For a circular state, $l = n - 1$, the radial function is one monomial times one exponential: $R \\propto x^{n-1} e^{-x/n}$. The shell census then has a single maximum, at a memorable address.', steps: [
      { label: 'Build the census', formula: 'P \\propto x^2 [R]^2 \\propto x^{2n} e^{-2x/n}', explanation: 'The shell weight adds two powers to the monomial: 2(n − 1) + 2 = 2n — the whole polynomial melts into one exponent.' },
      { label: 'Set the logarithmic derivative to zero', formula: '\\frac{d \\ln P}{dx} = \\frac{2n}{x} - \\frac{2}{n} = 0', explanation: 'One maximum only — no polynomial wiggles remain for circular states, so the census has no inner lobes to find.' },
      { label: 'Solve and check the register', formula: 'x = n^2: \\quad 2p \\to 4, \\qquad 3d \\to 9, \\qquad 4f \\to 16', explanation: 'The peak marches out as the square of the principal quantum number — and every circular member of the six-function register lands on the law.' },
    ], result: 'Circular states (l = n − 1) peak at $n^2 a$: the law behind 2p at $4a$, 3d at $9a$ and 4f at $16a$, and the anchor every radial-distribution sketch is graded against.' },
    { kind: 'para', text: 'The 3s row shows what the census does when the polynomial keeps its wiggles. With two nodes inside the envelope, the 3s census has **three** peaks — and the outer two flank the nodes while the innermost huddles near the nucleus. The logarithmic derivative $2/x + 2(4x - 18)/(27 - 18x + 2x^2) - 2/3 = 0$ mixes a rational term with the quadratic, so the roots no longer come out of a school quadratic; the engine finds them by bisection and pins them at 0.74, 4.1859 and 13.074. The middle value is fascinating: the 3s census has a peak at 4.1859a, almost exactly where the 2p census peaks (4a) — three shells, one neighborhood. And note the honest asymmetry of the outermost: the 3s census leans far out to 13.074a, well past the 3d peak at 9a, because the s envelope keeps a long quiet tail.' },
    { kind: 'algorithm', title: 'The bisection census for the 3s peaks', lines: [
      { code: 'form the log derivative: dlnP(x) = 2/x + 2·dQ/Q − 2/3, with Q = 27 − 18x + 2x², dQ = 4x − 18', note: 'the derivative of ln of the census; Q is the 3s polynomial' },
      { code: 'bracket the sign changes: (0.3, 1.5), (2.2, 5.5), (7.5, 16.0)', note: 'one bracket per peak; the census is zero at the two nodes inside these windows' },
      { code: 'bisect each bracket 80 rounds, keeping the half where dlnP changes sign', note: 'the window shrinks below any display rounding long before the last round' },
      { code: 'report to 4 decimals: 0.74, 4.1859, 13.074', note: 'the pinned triple, engine-recomputed and ordered inner to outer' },
    ], note: 'Pure arithmetic, no imports beyond mathematics: the same census the lesson engine runs on every reload.' },
    { kind: 'para', text: 'One honesty note before the tail: the peak is the *most probable* radius, not the mean. For 2s the two disagree loudly — the outer peak sits at 5.236068a while the mean radius (section 6’s ledger) is 6a, because the census leans right: its long tail drags the average beyond the most-likely address. For the circular states the gap is smaller but real (2p peaks at 4a, mean 5a). Nothing is wrong when peak and mean differ; they answer different questions, and exams love to set the confusion as a trap. Quote the peak for “most probable radius,” the mean for “average radius,” and never swap the labels.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: GATE CY on the radial distribution function', text: 'The GATE 2026 CY syllabus, Section-1 “Structure”, reads verbatim: “Rotational motion: Angular momentum operators, Rigid rotor. Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function. Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.” The phrase “radial distribution function” is this section’s exact ground: expect one-mark peak locations (2p at 4a; the circular law n²a), two-mark derivations (the 2s quadratic x² − 6x + 4 = 0), and sketch questions where the twins and the node must all appear. Every number quoted here is engine-recomputed from the six functions — safe to cite.' },

    /* ---------- section 5: The Exponential Tail ---------- */
    { kind: 'heading', text: 'The Exponential Tail' },
    { kind: 'para', text: 'Every one of the six functions ends its formula with an exponential, and the denominators follow a pattern too clean to be decoration: $e^{-x}$ for the n = 1 row, $e^{-x/2}$ for n = 2, $e^{-x/3}$ for n = 3. The tail law is $e^{-x/n}$ — read it directly off the register, no derivation needed, because the exponential factor of $R_{nl}$ is $e^{-\\rho/2}$ with $\\rho = 2x/n$, and $\\rho/2$ is just $x/n$. In plain language: **the amplitude falls by a factor e for every n Bohr radii of distance**. The 1s amplitude thins by e each a-units; the 2s by e every 2a; the 3s by e every 3a. Angular momentum does not enter the tail at all — the register table’s slope column reads −1, −1/2, −1/3, −1/3 by n alone, which is why 2s and 2p share one slope and 3s, 3p, 3d share another.' },
    { kind: 'equation', latex: 'R_{nl}(x) \\sim e^{-x/n} \\qquad \\text{with } x = r/a', note: 'the decay scale law: the e-folding length is n·a, set by the principal quantum number alone — l plays no role in the tail' },
    { kind: 'para', text: 'Price the law with the 1s witnesses, because they are the numbers every subsequent chapter silently assumes. One Bohr radius out, the 1s amplitude has fallen to $e^{-1} = 0.36787944$ of its nuclear value — a little over a third. Two Bohr radii out, $e^{-2} = 0.13533528$ — about one-seventh, and every further a-units takes another full factor of e: 0.0498 at 3a, 0.0183 at 4a. That cascade is why the 1s electron is a point-dweller by orbital standards and why chemistry happens where orbitals overlap: by 3a-units the 1s function is effectively gone. The same witnesses, shifted by the law, locate the 2s and 3s tails: the 2s amplitude stands at e⁻¹ of its own nuclear value at 2a, the 3s at 3a — the tail family on the log plot is three straight lines of slope −1/n, and the slopes are the whole story.' },
    { kind: 'figure', svg: qchemEFig3(), caption: 'Figure 3 — the decay family on one log plot. The logarithm of each amplitude (scaled to its own nuclear value) is a straight line of slope −1/n: −1 for 1s, −1/2 for 2s, −1/3 for 3s. The witnesses sit on the 1s line: e⁻¹ = 0.36787944 at x = 1 and e⁻² = 0.13533528 at x = 2. Straightness is the exponential’s fingerprint.' },
    { kind: 'para', text: 'Why should bigger n mean a longer reach? The energy ledger behind the register says the n-th shell sits higher by $1/n^2$ (lesson 4.1’s ladder), and a loosely bound electron has every reason to wander: the exponential’s e-folding length is n·a precisely because the tail must reach far enough to carry its normalization budget over a larger territory. The consequence for chemistry is immediate. Valence electrons — the outer shells chemistry bonds with — have tails that overlap neighbors many a-units away, while core electrons are locked in by tails that die within one or two. When chapter 7 builds molecular orbitals from atomic ones, the overlap integrals that decide bonding strengths are, at heart, products of these tails evaluated at neighboring distances.' },
    { kind: 'callout', tone: 'warn', title: 'The tail is set by n, not by l', text: 'A persistent misconception reads the tail off the orbital label: “d orbitals are more compact than s orbitals.” The register says otherwise. Within one shell the exponential is shared — 3s, 3p and 3d all decay as e to the −x/3 — so all three reach equally far in principle. What differs is the *interior*: the x-to-the-l factor pushes the onset of density outward, and the polynomials scatter nodes and inner lobes. Compactness is an interior statement (where the census concentrates), reach is an n statement. Keep the two axes separate: n owns the tail, l owns the interior.' },

    /* ---------- section 6: Penetration and the Doorway ---------- */
    { kind: 'heading', text: 'Penetration and the Doorway to Many Electrons' },
    { kind: 'para', text: 'Set the two n = 2 census curves side by side and the picture seems contradictory. By the outer lobe, 2s is the bigger orbital: its census peaks at 5.236068a against 2p’s 4a, and its mean radius is 6a against 2p’s 5a — so the average 2s electron is *farther* out than the average 2p electron. Yet by the inner lobe, 2s is the closer-in orbital: its census rises again at 0.763932a, under the 1s core shell, while the 2p census — pinned by the x factor — stays essentially shut out of the core. Both readings are correct, and the pair of them is exactly what **penetration** means: not a smaller mean radius, but inner weight — density delivered to regions the other electron never visits. The rms radii make the outer reading quantitative: the 2s census spreads to $\\sqrt{42}\\,a = 6.480741a$ against 2p’s $\\sqrt{30}\\,a = 5.477226a$.' },
    { kind: 'figure', svg: qchemEFig4(), caption: 'Figure 4 — the penetration picture. The 1s core census (dashed) peaks at a; the 2s census (amber) carries twin lobes — an inner peak at 0.764a under the core, an outer peak beyond it; the 2p census (teal) peaks at 4a with no inner lobe at all. The mean radii are marked at 6a (2s) and 5a (2p): penetration is the inner lobe, not a smaller mean.' },
    { kind: 'para', text: 'In a one-electron atom the contradiction costs nothing, because nothing competes with the nucleus for the electron’s attention: hydrogen’s energies depend on n alone, and $E_{2s} = E_{2p}$ exactly — the degeneracy that lesson 4.1’s ladder displays and that this lesson’s two functions still share. The accident is the pure Coulomb potential’s own symmetry; it is hydrogen’s signature and it will not survive company. Put other electrons around the nucleus and each outer electron now feels the nucleus partly hidden behind the inner shells — shielded, in proportion to how much of its density sits *inside* the core. The 2s electron, with its 0.764a lobe and its nonzero nuclear amplitude, spends some of its probability where the 1s electrons cannot hide the nucleus; the 2p electron, locked outside by its x factor, never does. Less shielding means a lower, tighter energy: in any multi-electron atom $E_{2s}$ falls below $E_{2p}$, and the n-degeneracy of the hydrogen ladder is lifted shell by shell.' },
    { kind: 'para', text: 'This is the lesson’s doorway, and it is priced deliberately as chapter 5’s opening argument. Everything the shielding rules of multi-electron atoms need is already on the table: the s-only nuclear amplitudes (section 3), the inner-lobe geography (this section), the mean-and-rms radii that quantify which census leans outward. Chapter 5 will convert the geography into numbers — effective nuclear charges, shielding constants, the rebuilt ladder of multi-electron atoms — but the *direction* of every one of those numbers is fixed here. When an exam asks why 4s fills before 3d, the honest first line of the answer is the one this lesson earned: penetrate the core, and the core shields you less.' },
    { kind: 'example', title: 'The penetration ledger for n = 2', steps: [
      'Take the outer reading: the 2s census peaks at 5.236068a and averages 6a; the 2p census peaks at 4a and averages 5a — by mean radius the 2s electron is farther out, by the ratio 6/5 = 1.2.',
      'Now, take the inner reading: the 2s census rises again at 0.763932a, under the 1s shell, and its amplitude at the nucleus is 0.70710678 in the standard units; the 2p amplitude there is exactly 0.',
      'Now, weigh the spread: the rms radii are 6.480741a (2s) against 5.477226a (2p) — the 2s census is the wider one, confirming that its outer lobe dominates its average.',
      'Hence penetration is inner weight, not a smaller mean: the s electron pays for its far-reaching envelope with a tail that visits the core, and the p electron pays nothing because it never enters.',
    ], answer: 'By mean radius 2s is outer (6a vs 5a, ratio 1.2); by inner lobe 2s alone reaches the core (0.763932a under the 1s shell) — and that inner weight is the shielding door chapter 5 walks through.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: CSIR-NET on shapes of atomic orbitals', text: 'The CSIR-NET Chemical Sciences syllabus reads verbatim: “exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.” The phrase “shapes of atomic orbitals” rides this lesson’s ground: every shape question — which orbital reaches the nucleus, which carries an inner lobe, where each census peaks — is answered by the radial register of this lesson before any angular drawing is made. Expect paired questions: the peak law (n²a for circular states) beside the penetration contrast (2s inner lobe, 2p none), and NEET/JEE drills that ask the same two facts in one line each.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the normalization census — all six functions pass the Simpson census to 10⁻⁶; normalization is a checkable promise, and the hand census for R₁₀ closes at 4 × (2/8) = 1;',
      '(ii) the nucleus ladder — only s functions reach r = 0, at 2, 0.70710678, 0.38490018 with ratios 0.35355339 and 0.19245009; every p and d entry is exactly zero;',
      '(iii) the peak register — 2s twins at 0.763932a and 5.236068a from x² − 6x + 4 = 0; 2p at 4a; the circular law 9a (3d) and 16a (4f); the 3s numeric triple 0.74, 4.1859, 13.074;',
      '(iv) the decay and the door — tails fall as e per n·a (witnesses 0.36787944 and 0.13533528), and the 2s inner lobe against the 2p void opens chapter 5’s shielding argument.',
    ] },
    /* ---------- closing: formula cards, quiz, exercises ---------- */
    { kind: 'formula', name: 'The radial distribution function', latex: 'P_{nl}(r) = r^2\\,[R_{nl}(r)]^2, \\qquad \\int_0^{\\infty} P_{nl}(r)\\,dr = 1', note: 'the shell census — the GATE CY syllabus\u2019s exact phrase; its peaks are the most probable radii, its total is 1' },
    { kind: 'formula', name: 'The normalization contract', latex: '\\int_0^{\\infty} \\left[R_{nl}(r)\\right]^2 r^2\\,dr = 1', note: 'the Simpson census passes for all six functions to 10⁻⁶; the hand check for R₁₀ closes at 4 × (2/8) = 1' },
    { kind: 'formula', name: 'The nucleus-amplitude law', latex: 'R_{n0}(0) = \\dfrac{2}{n^{3/2}\\,a^{3/2}}, \\qquad R_{nl}(0) = 0 \\quad (l > 0)', note: '2, 0.70710678, 0.38490018 for n = 1, 2, 3; ratios 0.35355339 and 0.19245009 — a nuclear probe feels s density only' },
    { kind: 'formula', name: 'The circular-state peak law', latex: 'P \\propto x^{2n} e^{-2x/n} \\;\\Longrightarrow\\; \\text{peak at } x = n^2', note: '2p at 4a, 3d at 9a, 4f at 16a; the 2s twins 0.763932a and 5.236068a come from the polynomial census instead' },
    { kind: 'formula', name: 'The decay scale law', latex: 'R_{nl}(x) \\sim e^{-x/n}, \\qquad x = r/a', note: 'the e-folding length is n·a — witnesses 0.36787944 at a and 0.13533528 at 2a on the 1s tail' },
    { kind: 'formula', name: 'Mean and rms radii of the n = 2 shell', latex: '\\text{mean: } 6a\\ (2s),\\ 5a\\ (2p); \\qquad \\text{rms: } \\sqrt{42}\\,a = 6.480741a\\ (2s),\\ \\sqrt{30}\\,a = 5.477226a\\ (2p)', note: 'the mean ratio 6/5 = 1.2 says outer; the inner lobe at 0.763932a says penetration — chapter 5\u2019s door' },
    { kind: 'quiz', title: 'Checkpoint — the radial register', items: [
      {
        q: 'A hyperfine-type nuclear probe sits at r = 0 and reads local electron density. Which radial amplitudes can it feel?',
        options: [
          'R₁₀, R₂₀ and R₃₀ — every s function, with values 2, 0.70710678 and 0.38490018 in the standard units',
          'all six equally — normalization forces every function onto the nucleus',
          'R₂₁, R₃₁ and R₃₂ — angular momentum piles p and d density onto the nucleus',
          'only R₁₀ — no excited-state function reaches r = 0',
          'none of them — the nucleus is unreachable by any bound electron',
        ],
        answer: 0,
        explain: 'Near the origin every radial function behaves as $x^l$, so only $l = 0$ survives there: the s row walks in at $2$, $0.70710678$ and $0.38490018$ while $R_{21}(0) = R_{31}(0) = R_{32}(0) = 0$ exactly. Normalization says nothing about the origin (option 1 confuses total probability with local density), excited s states do reach it (option 3 is wrong), and the probe reads exactly the s density — the contact register.',
      },
      {
        q: 'The outer radial-distribution peak of the 2s electron sits at',
        options: [
          '2a — right at the radial node, where the census vanishes',
          '4a — the same address as the 2p peak, since both states belong to n = 2',
          '3 + √5 = 5.236068a, the outer root of the quadratic x² − 6x + 4 = 0',
          '6a — at the mean radius of the 2s census',
          '9a — by the circular-state law n²a with n = 3',
        ],
        answer: 2,
        explain: 'The 2s census $x^2(2 - x)^2 e^{-x}$ has logarithmic derivative $2/x - 2/(2 - x) - 1$, which folds to $x^2 - 6x + 4 = 0$ with roots $3 \\pm \\sqrt{5}$: 0.763932 and 5.236068. The node at 2a is a zero, not a peak (option 0); 4a is 2p\u2019s address (option 1); the mean 6a exceeds the outer peak because the census leans right (option 3); and the circular law needs a pure monomial census, which 2s is not (option 4).',
      },
      {
        q: 'For a circular state (l = n − 1) the radial-distribution peak obeys a one-line law. Where does the 3d census peak?',
        options: [
          'at 3a — one Bohr radius per quantum number',
          'at 9a — the circular law puts the peak at n²a with n = 3',
          'at 6a — the same address as the 3p radial node',
          'at 12a — twice the 3p peak',
          'at 4a — shared with the 2p census',
        ],
        answer: 1,
        explain: 'For $l = n - 1$ the census melts to $x^{2n} e^{-2x/n}$, and $2n/x - 2/n = 0$ gives $x = n^2$. The 3d rung of the law is 9 (n = 3), with 4 = 2p and 16 = 4f beside it. The direct check $6/x - 2/3 = 0$ on the 3d census $x^6 e^{-2x/3}$ confirms 9; options 0, 2, 3 and 4 confuse the peak with node addresses, neighbor states, or the wrong rung of the law.',
      },
      {
        q: 'The tail law says every radial amplitude falls by a factor e for every n a-units of distance. Where does the 3s amplitude stand at e⁻¹ of its own nuclear value?',
        options: [
          'at r = a — the e-folding length never moves',
          'at r = 2a — the same address as the 1s tail\u2019s second witness',
          'at r = 4a — the tail scales with n²',
          'at r = 6a — three times the 2s e-folding length',
          'at r = 3a — the e-folding length is n·a, and n = 3',
        ],
        answer: 4,
        explain: 'The exponential of every n-row reads $e^{-x/n}$, so one full factor of e costs n a-units: 1a for 1s, 2a for 2s, 3a for 3s. The 1s witnesses 0.36787944 (at a) and 0.13533528 (at 2a) shift their addresses with n but keep their sizes. Options 0, 1, 2 and 3 misread the scale: at 4a the 3s amplitude stands at $e^{-4/3}$, not $e^{-1}$.',
      },
      {
        q: 'In a multi-electron atom the 2s level drops below the 2p level, even though the 2s mean radius (6a) exceeds the 2p mean (5a). Why?',
        options: [
          'the 2s census carries an inner peak at 0.763932a and a nonzero nuclear amplitude, so part of its density sits under the 1s core and is shielded less',
          'the 2s electron is lighter, so it sinks deeper in the atom\u2019s potential well',
          'the 2p census peaks farther in, at 4a, so p electrons are closer to the core on average',
          'the 2s tail decays faster, keeping its electron nearer the nucleus everywhere',
          'the Pauli principle forbids 2p electrons from the core region entirely',
        ],
        answer: 0,
        explain: 'Penetration is inner weight, not a smaller mean. The 2s census alone rises again at 0.763932a under the 1s shell and touches the nucleus at 0.70710678 (standard units), while the 2p census is x-suppressed to exactly 0 there — so the 1s electrons hide the nucleus more completely from 2p, and $E_{2s}$ falls below $E_{2p}$. Mass never enters (option 1); the 2p peak at 4a is outside the core (option 2); both n = 2 tails share one slope (option 3); and Pauli caps occupancy, it does not carve core holes (option 4).',
      },
    ] },
    /* pinned exercise keys (pin_check_qchem4.py EX-45): e45_R10_0, e45_R20_0,
     * e45_R20_ratio, e45_R30_ratio, e45_peak2p, e45_peak2s_in, e45_peak2s_out,
     * e45_peak3d, e45_peak4f, e45_peaks3s, e45_decay, e45_psi2a, e45_pen_ratio,
     * e45_rms2s, e45_rms2p — answers quote ONLY these keys\u2019 register values */
    { kind: 'exercises', title: 'Exercises — the radial register, drilled', sets: [
      { level: 'L1', questions: [
        {
          q: 'Read the nuclear amplitude of the 1s function off its formula, and state the corresponding value for 2p with the structural reason for the difference.',
          solution: [
            'Sol. The 1s formula reads $R_{10} = 2\\,a^{-3/2} e^{-x}$ in the x register; at x = 0 the exponential is 1 and the prefactor stands alone.',
            'Now, the nucleus value: $R_{10}(0) = 2\\,a^{-3/2}$ — the register quotes it as 2.',
            'Now, the 2p formula carries the monomial $x$: $R_{21} = (1/2\\sqrt{6})\\,x\\,e^{-x/2}$, so $R_{21}(0) = 0$ exactly.',
            'Hence the nuclear ladder opens at 2 for 1s and 0 for 2p — the x factor, not any choice of prefactor, keeps p density out of the nucleus.',
          ],
          answer: 'R₁₀(0) = 2 (standard units); R₂₁(0) = 0 — the angular-momentum zero.',
        },
        {
          q: 'Compute the ratio of the 2s nuclear amplitude to the 1s nuclear amplitude, and read it as a dilution law in n.',
          solution: [
            'Sol. Read the two amplitudes: $R_{10}(0) = 2\\,a^{-3/2}$ and $R_{20}(0) = 2 \\times \\tfrac{1}{2\\sqrt{2}}\\,a^{-3/2} = \\tfrac{1}{\\sqrt{2}}\\,a^{-3/2}$.',
            'Now, divide: $R_{20}(0)/R_{10}(0) = \\tfrac{1}{2\\sqrt{2}} = 0.35355339$.',
            'Now, read the law: the nucleus-amplitude ladder falls as $n^{-3/2}$, and $2^{-3/2} = 0.35355339$ confirms it on the n = 2 rung.',
            'Hence normalization dilutes the 2s nuclear presence to about thirty-five hundredths of the ground state\u2019s — the ratio is the exact fraction 1/(2√2), the n = 2 rung of the ladder n to the −3/2.',
          ],
          answer: 'R₂₀(0)/R₁₀(0) = 0.35355339 = 2 to the power −3/2.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'State the 2s nuclear amplitude as an exact expression and as the register\u2019s decimal, verifying it straight from the formula.',
          solution: [
            'Sol. Set x = 0 in the 2s formula: the exponential is 1 and the polynomial (2 − x) equals 2, so $R_{20}(0) = 2 \\times \\tfrac{1}{2\\sqrt{2}}\\,a^{-3/2}$.',
            'Now, simplify: $2/(2\\sqrt{2}) = 1/\\sqrt{2}$.',
            'Now, quote the register: $1/\\sqrt{2} = 0.70710678\\,a^{-3/2}$.',
            'Hence the 2s function reaches the nucleus at 0.70710678 in the standard units — light but real, unlike any p or d state of the register.',
          ],
          answer: 'R₂₀(0) = 1/√2 = 0.70710678 (standard units).',
        },
        {
          q: 'The 3s nuclear amplitude is 0.38490018 in the standard units. Verify it from the formula and express its ratio to the 1s value as both a decimal and a power of 3.',
          solution: [
            'Sol. From the 3s formula at x = 0: $R_{30}(0) = \\tfrac{2}{81\\sqrt{3}} \\times 27\\,a^{-3/2} = \\tfrac{54}{81\\sqrt{3}}\\,a^{-3/2}$.',
            'Now, simplify: $54/81 = 2/3$, so $R_{30}(0) = \\tfrac{2}{3\\sqrt{3}}\\,a^{-3/2} = 0.38490018\\,a^{-3/2}$.',
            'Now, the ratio to 1s: $0.38490018/2 = 0.19245009 = 3^{-3/2}$.',
            'Hence the nucleus-amplitude law $2/n^{3/2}$ is verified on the n = 3 rung, and the ladder 2, 0.70710678, 0.38490018 is complete.',
          ],
          answer: 'R₃₀(0) = 2/(3√3) = 0.38490018; the ratio to 1s is 0.19245009 = 3 to the power −3/2.',
        },
        {
          q: 'Find the radial-distribution peak of the 2p electron exactly, in a units.',
          solution: [
            'Sol. The 2p shell census behaves as $x^4 e^{-x}$: the shell weight x² doubles the monomial\u2019s two powers.',
            'Now, set the logarithmic derivative to zero: $4/x - 1 = 0$.',
            'Now, solve: x = 4.',
            'Hence the 2p census peaks at 4a — and 4 is 2²: the circular-state law already at work on the simplest non-s shell.',
          ],
          answer: 'The 2p radial distribution peaks at 4a, from 4/x − 1 = 0.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Derive both radial-distribution peaks of the 2s electron exactly, and state which twin sits inside the 1s shell.',
          solution: [
            'Sol. The 2s census is $x^2 (2 - x)^2 e^{-x}$; its logarithmic derivative is $2/x - 2/(2 - x) - 1$.',
            'Now, clear the denominators by multiplying through by x(2 − x): the result is the quadratic $x^2 - 6x + 4 = 0$.',
            'Now, solve: $x = 3 \\pm \\sqrt{5}$, that is $3 - \\sqrt{5} = 0.763932$ and $3 + \\sqrt{5} = 5.236068$.',
            'Check: both roots are positive and the node at x = 2 separates the twins — the census is zero between them.',
            'Hence the inner peak at 0.763932a sits under the 1s shell (which peaks at a) and the outer peak at 5.236068a lies beyond it.',
          ],
          answer: 'The 2s census peaks at 0.763932a and 5.236068a; the inner twin is the one inside the 1s shell.',
          figures: [
            { caption: 'the 2s twin peaks solved from x² − 6x + 4 = 0 — roots at 0.763932a and 5.236068a, split by the node at 2a', svg: qchemESolA() },
          ],
        },
        {
          q: 'State the circular-state peak law and use it to locate the 3d and 4f radial-distribution peaks; confirm one of them from its own logarithmic derivative.',
          solution: [
            'Sol. A circular state has l = n − 1, so its radial function is one monomial times one exponential: $R \\propto x^{n-1} e^{-x/n}$.',
            'Now, the census gains the shell weight: $P \\propto x^{2n} e^{-2x/n}$, whose logarithmic derivative $2n/x - 2/n = 0$ gives x = n².',
            'Now, apply the law: 3d is the circular state of n = 3, so its census peaks at 9a; 4f is circular for n = 4, so its peak is 16a.',
            'Check the 3d rung directly: the 3d census behaves as $x^6 e^{-2x/3}$, and $6/x - 2/3 = 0$ gives x = 9 — the law confirmed from the function itself.',
            'Hence the circular ladder reads 4, 9, 16 for 2p, 3d, 4f: the anchor of every radial-distribution sketch.',
          ],
          answer: 'Circular states peak at n²a: 3d at 9a and 4f at 16a, with 2p completing the ladder at 4a.',
          figures: [
            { caption: 'the circular-law ladder — peaks at 4a, 9a, 16a for 2p, 3d, 4f: x = n² exactly', svg: qchemESolB() },
          ],
        },
        {
          q: 'The 3s shell census has three peaks. Explain why no single quadratic catches them, describe the bisection census, and quote the pinned triple.',
          solution: [
            'Sol. The 3s census carries the full polynomial: $P \\propto x^2 (27 - 18x + 2x^2)^2 e^{-2x/3}$.',
            'Now, its logarithmic derivative $2/x + 2(4x - 18)/(27 - 18x + 2x^2) - 2/3 = 0$ mixes a rational term with the quadratic — no school-quadratic root survives.',
            'Now, bisect: bracket each sign change of the log derivative — (0.3, 1.5), (2.2, 5.5), (7.5, 16.0) — and halve each window eighty times, keeping the half where the sign flips.',
            'Hence the triple, to the register\u2019s four decimals: 0.74, 4.1859 and 13.074 — inner, middle and outer peaks, the middle almost coinciding with the 2p peak at 4a.',
          ],
          answer: 'The 3s census peaks at 0.74a, 4.1859a and 13.074a, found by bisection on its logarithmic derivative.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'The 1s amplitude falls by a factor e per a-unit. What fraction of its nuclear value survives at r = a, and at r = 2a? Quote both witnesses.',
          solution: [
            'Sol. The 1s tail reads $e^{-x}$ in the x register, so the surviving fraction at distance x is $e^{-x}$.',
            'Now, at one Bohr radius: $e^{-1} = 0.36787944$ — a little over a third of the nuclear amplitude.',
            'Now, at two Bohr radii: $e^{-2} = 0.13533528$ — about one-seventh, and every further a-unit costs another full factor of e.',
            'Hence the two witnesses 0.36787944 and 0.13533528: the 1s function is effectively gone by three a-units, where 0.0498 survives.',
          ],
          answer: 'At r = a the 1s amplitude stands at e⁻¹ = 0.36787944 of its nuclear value; at r = 2a, at e⁻² = 0.13533528.',
          figures: [
            { caption: 'the 1s tail on one log line — the witnesses e⁻¹ at one a-unit and e⁻² at two', svg: qchemESolD() },
          ],
        },
        {
          q: 'The tail law gives every amplitude an e-folding length of n a-units. At what distance does the 3s amplitude first stand at e⁻¹ of its own nuclear value, and which 1s witness marks the same fractional fall?',
          solution: [
            'Sol. The exponential of every n-row reads $e^{-x/n}$, so one full factor of e costs n a-units.',
            'Now, for n = 3: the e-folding length is 3a, so the 3s amplitude stands at e⁻¹ of its nuclear value at x = 3 — that is, r = 3a.',
            'Now, the same fractional fall for the 1s happens at x = 1, where the register quotes the witness $e^{-1} = 0.36787944$.',
            'Hence the law shifts the witness\u2019s address, never its size: 3a for the 3s electron against one a-unit for the 1s — and at 2a the 1s witness reads 0.13533528 for comparison.',
          ],
          answer: 'The 3s amplitude stands at e⁻¹ of its nuclear value at r = 3a; the matching 1s witness is 0.36787944 (0.13533528 at 2a).',
        },
        {
          q: 'Compute the ratio of the 2s mean radius to the 2p mean radius, and state the penetration fact that the ratio alone hides.',
          solution: [
            'Sol. The mean radii of the n = 2 shell are 6a for 2s and 5a for 2p — the engine census integrates $x^2 R^2$ weighted by x to exactly these.',
            'Now, divide: 6/5 = 1.2 — the average 2s electron is twenty percent farther out than the average 2p electron.',
            'Now, the hidden fact: the 2s census also rises at 0.763932a under the 1s shell, and its nuclear amplitude is 0.70710678, while the 2p value there is exactly 0.',
            'Hence the ratio 1.2 says outer, the inner lobe says inner: penetration is the inner weight, and that is the fact the mean alone hides.',
          ],
          answer: 'The mean-radius ratio is 6/5 = 1.2; the hidden fact is the 2s inner lobe at 0.763932a (nuclear amplitude 0.70710678 against exactly 0 for 2p).',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Compute the rms radii of the 2s and 2p censuses from their second moments, and state which orbital is wider by this measure.',
          solution: [
            'Sol. The rms radius is the square root of the second moment $\\langle x^2 \\rangle$ of the census.',
            'Now, the moments: integrating $x^4 R^2$ for the two n = 2 functions gives 42a² for 2s and 30a² for 2p.',
            'Now, take the square roots: $\\sqrt{42}\\,a = 6.480741a$ for 2s and $\\sqrt{30}\\,a = 5.477226a$ for 2p.',
            'Hence the 2s census is the wider one by the rms measure too (6.480741a against 5.477226a) — its outer lobe dominates the spread while its inner lobe supplies the penetration.',
          ],
          answer: 'rms(2s) = √42 a = 6.480741a and rms(2p) = √30 a = 5.477226a — the 2s census is wider.',
        },
        {
          q: 'Locate the 2s census\u2019s outer peak, mean radius and rms radius, and order the three addresses. Why do they disagree?',
          solution: [
            'Sol. Read the three addresses off the register: the outer peak at 5.236068a (the quadratic\u2019s outer root), the mean at 6a, the rms at $\\sqrt{42}\\,a = 6.480741a$.',
            'Now, order them: 5.236068 < 6 < 6.480741 — the outer peak leads the mean leads the rms.',
            'Now, explain the drift: the census leans right — its long exponential tail drags the average beyond the most-likely address, and the squared moment is dragged further still.',
            'Hence the three addresses answer three different questions: most probable radius, average radius, spread — and the inner peak at 0.763932a, invisible to all three, is the penetration lobe.',
          ],
          answer: 'Outer peak 5.236068a < mean 6a < rms 6.480741a — the census leans right, and the inner lobe at 0.763932a stays invisible to all three averages.',
          figures: [
            { caption: 'the 2s census addresses in order — outer peak 5.236068a, mean 6a, rms 6.480741a, with the inner peak at the left edge', svg: qchemESolC() },
          ],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Essay, exam-style: in a multi-electron atom E₂ₛ falls below E₂ₚ even though the 2s mean radius exceeds the 2p mean. Build the full argument from the radial register, quoting the register\u2019s numbers.',
          solution: [
            'Sol. Open with the hydrogen accident: with only the Coulomb potential at work, energies depend on n alone and $E_{2s} = E_{2p}$ — nothing in the one-electron ladder separates them.',
            'Now, add company: inner-shell electrons hide the nucleus from an outer electron in proportion to how much of that electron\u2019s density sits inside the core.',
            'Now, read the geography: the 2s census rises again at 0.763932a, under the 1s shell, and its nuclear amplitude is 0.70710678; the 2p census is x-suppressed to exactly 0 at the nucleus and carries no inner lobe.',
            'Now, face the honesty check: by the outer measures the 2s electron is farther out — mean 6a against 5a, ratio 1.2, rms 6.480741a against 5.477226a — so penetration is not a smaller mean but inner weight.',
            'Hence the 2s electron is shielded less where it counts, its level falls below E₂ₚ, and the hydrogen degeneracy is lifted — chapter 5\u2019s shielding argument, priced here as a doorway.',
          ],
          answer: 'The 2s inner lobe at 0.763932a (nuclear amplitude 0.70710678) buys less shielding and a lower level, despite mean 6a vs 5a (ratio 1.2) and rms 6.480741a vs 5.477226a — penetration is inner weight.',
        },
        {
          q: 'Synthesis drill: from the six functions alone, assemble the complete n = 2 radial dossier — nuclear amplitudes, census peaks, mean radii and tail slopes for 2s and 2p — with one honesty note.',
          solution: [
            'Sol. Nuclear amplitudes first: $R_{20}(0) = 0.70710678$ and $R_{21}(0) = 0$ — the s function reaches the nucleus, the p function is x-suppressed to zero.',
            'Now, the census peaks: 2s at 0.763932a and 5.236068a (the quadratic twins), 2p at 4a (the one-liner 4/x − 1 = 0).',
            'Now, the means: 6a for 2s against 5a for 2p — ratio 1.2, the outer reading.',
            'Now, the tails: both rows decay as $e^{-x/2}$ — slope −1/2 each, set by n alone, untouched by l.',
            'Hence the honesty note: the same pair of functions is simultaneously farther out (means 6a vs 5a) and closer in (inner peak under the 1s core) — and only the full dossier keeps both truths alive.',
          ],
          answer: '2s: 0.70710678 at the nucleus, peaks 0.763932a and 5.236068a, mean 6a, slope −1/2; 2p: exactly 0 at the nucleus, peak 4a, mean 5a, slope −1/2 — one dossier, two honest readings.',
        },
      ] },
    ] },
  ],
}

/* ==================================================================
 * seat F — lesson 4.6 "Plots of Angular Wave Function 'ΘΦ'"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). Prereqs: lesson 4.3
 * 'qchem-node-arithmetic' (the node bookkeeping) and lesson 4.1
 * 'qchem-spherical-separation' (the R × Θ × Φ split). The GATE CY
 * 2026 syllabus prices this seat's lines verbatim — 'atomic orbitals;
 * radial distribution function' — and CSIR-NET prices 'including
 * shapes of atomic orbitals'. This lesson is the chapter's shape seat:
 * the spherical harmonics named, the s/p/d families drawn as polar
 * plots from zero, the d_z² anatomy (lobes 0.63078313, belt
 * −0.31539157, cones at 54.7356°/125.2644°), the node law, the phase
 * honesty, the Simpson orthonormality census, the l = 2 vector fan,
 * the selection witnesses and the methane doorway to hybridization.
 *
 * Every arithmetic fact below is recomputed by the engine
 * docs/research/qchem-ch04-wip/v-qchem406.ts (LAW: ENGINE WINS OVER
 * PROSE — no number outside the recomputed register). Official ground:
 * GATE CY 2026 syllabus 'Structure' lines (verbatim), CSIR-NET
 * chemical-sciences syllabus, the NIST CODATA-2018 constants spine,
 * OpenStax University Physics vol. 3 sec. 8.1/8.3.
 * STUDY-NEVER-REPRODUCE absolute: every figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton + blocks 1-3 -> blocks 4-6 -> quiz +
 * exercises, engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat F palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const cF = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, ticks, ghost guides
  green: '#16a34a', // green — structure strokes, POSITIVE phase
  teal: '#0d9488', // teal — secondary accents, cool members
  amber: '#d97706', // amber — connectors, ticks, overlays
  orange: '#ea580c', // orange — highlights, NEGATIVE phase
  red: '#dc2626', // red — nodes, refuted stories
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — panel strokes
  mint: '#5eead4', // mint — faint grids
  white: '#ffffff',
}
const fF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rF = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* qchemF SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemFTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cF.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cF.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rF(x)}" y="${rF(y)}" font-family="${fF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemFLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cF.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rF(x1)}" y1="${rF(y1)}" x2="${rF(x2)}" y2="${rF(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemFDot = (x: number, y: number, color = cF.ink, r = 3.5): string =>
  `<circle cx="${rF(x)}" cy="${rF(y)}" r="${r}" fill="${color}"/>`

const qchemFCir = (cx: number, cy: number, r: number, color = cF.ink, w = 1.4, dash = '', fill = 'none'): string =>
  `<circle cx="${rF(cx)}" cy="${rF(cy)}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemFEll = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, sw = 1.8, rot = 0, op = 1): string =>
  `<ellipse cx="${rF(cx)}" cy="${rF(cy)}" rx="${rF(rx)}" ry="${rF(ry)}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${sw}"${rot ? ` transform="rotate(${rot} ${rF(cx)} ${rF(cy)})"` : ''}/>`

const qchemFRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, rad = 8): string =>
  `<rect x="${rF(x)}" y="${rF(y)}" width="${rF(w)}" height="${rF(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemFArrow = (x1: number, y1: number, x2: number, y2: number, color = cF.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemFLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rF(x2)},${rF(y2)} ${rF(bx + px * 4.5)},${rF(by + py * 4.5)} ${rF(bx - px * 4.5)},${rF(by - py * 4.5)}" fill="${color}"/>`
}

/* polar helpers: angle t measured from +z (screen up) toward +x (screen right) */
const qchemFPt = (cx: number, cy: number, r: number, tDeg: number): [number, number] => {
  const t = (tDeg * Math.PI) / 180
  return [cx + r * Math.sin(t), cy - r * Math.cos(t)]
}

const qchemFArcP = (cx: number, cy: number, r: number, t1: number, t2: number, color = cF.amber, w = 2, dash = ''): string => {
  const [x1, y1] = qchemFPt(cx, cy, r, t1)
  const [x2, y2] = qchemFPt(cx, cy, r, t2)
  const large = Math.abs(t2 - t1) > 180 ? 1 : 0
  const sweep = t2 > t1 ? 1 : 0
  return `<path d="M ${rF(x1)} ${rF(y1)} A ${rF(r)} ${rF(r)} 0 ${large} ${sweep} ${rF(x2)} ${rF(y2)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/* closed polar sector: curve samples closed back through the nucleus */
const qchemFPolarPath = (
  cx: number, cy: number, Rof: (tDeg: number) => number,
  t1: number, t2: number, n: number,
  fill: string, fillOp: number, stroke: string, sw = 2,
): string => {
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = t1 + ((t2 - t1) * i) / n
    const [x, y] = qchemFPt(cx, cy, Rof(t), t)
    pts.push(`${rF(x)} ${rF(y)}`)
  }
  return `<path d="M ${cx} ${cy} L ${pts.join(' L ')} Z" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
}

const qchemFPoly = (pts: [number, number][], color = cF.ink, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.map((p) => `${rF(p[0])},${rF(p[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemFSvg = (w: number, h: number, label: string, body: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body.join('')}</svg>`

const qchemFPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${rF(x)}" y="${rF(y)}" width="${wpx}" height="${size * 2 + 6}" rx="7" fill="${cF.amberPanel}" stroke="${cF.ink}" stroke-width="1.5"/>` +
    qchemFTxt(cx, y + size + 4, s, size, cF.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the p_z polar plot, read from zero */
const qchemFFig1 = (): string => {
  const p: string[] = []
  const CX = 250, CY = 235, RMAX = 180
  p.push(qchemFRect(0, 0, 680, 470, cF.white, 'none', 0))
  // faint range rings
  for (const rr of [45, 90, 135, 180]) p.push(qchemFCir(CX, CY, rr, cF.mint, 1.1, '4 5'))
  p.push(qchemFTxt(CX + 8, CY - RMAX - 10, 'the outer ring: |Y| = 0.48860251', 10.8, cF.mid, 'start'))
  // meridian guides at 30 and 60 deg + angle labels
  for (const t of [30, 60]) {
    const [gx, gy] = qchemFPt(CX, CY, 212, t)
    p.push(qchemFLine(CX, CY, gx, gy, cF.mint, 1.2, '3 4'))
    p.push(qchemFTxt(gx + 8, gy + 4, `${t}°`, 10.8, cF.mid, 'start'))
  }
  // axes: z vertical, nodal line horizontal
  p.push(qchemFArrow(CX, CY, CX, 40, cF.ink, 2.2))
  p.push(qchemFTxt(CX - 10, 46, 'z', 13, cF.ink, 'end', '700'))
  p.push(qchemFLine(CX - RMAX - 22, CY, CX + RMAX + 22, CY, cF.amber, 2.4))
  p.push(qchemFTxt(CX + RMAX + 26, CY + 4, 'the nodal line: θ = 90° — the whole xy-plane', 10.8, cF.amber, 'start', '700'))
  // the two lobes (amplitude |Y10|) with opposite phase colors
  p.push(qchemFPolarPath(CX, CY, (t) => RMAX * Math.abs(Math.cos((t * Math.PI) / 180)), -90, 90, 72, cF.green, 0.4, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, (t) => RMAX * Math.abs(Math.cos((t * Math.PI) / 180)), 90, 270, 72, cF.orange, 0.35, cF.orange, 2))
  // the |Y|^2 dashed overlay (narrower lobes)
  const up: [number, number][] = []
  const dn: [number, number][] = []
  for (let t = -90; t <= 90; t += 5) up.push(qchemFPt(CX, CY, RMAX * Math.cos((t * Math.PI) / 180) ** 2, t))
  for (let t = 95; t <= 265; t += 5) dn.push(qchemFPt(CX, CY, RMAX * Math.cos((t * Math.PI) / 180) ** 2, t))
  p.push(qchemFPoly(up, cF.amber, 2, '6 4'))
  p.push(qchemFPoly(dn, cF.amber, 2, '6 4'))
  // amplitude marks
  p.push(qchemFDot(CX, CY - RMAX, cF.green, 4))
  p.push(qchemFTxt(CX + 12, CY - RMAX + 5, '|Y₁₀| = 0.48860251 at θ = 0°', 11, cF.green, 'start', '700'))
  p.push(qchemFDot(CX, CY + RMAX, cF.orange, 4))
  p.push(qchemFTxt(CX + 12, CY + RMAX + 5, '−0.48860251 at θ = 180° (negative phase)', 11, cF.orange, 'start', '700'))
  // the 60-degree tick on the curve
  const [tx, ty] = qchemFPt(CX, CY, RMAX * 0.5, 60)
  p.push(qchemFDot(tx, ty, cF.amber, 3.5))
  p.push(qchemFTxt(tx - 12, ty - 10, 'θ = 60°: r = 0.24430126 (half the max)', 10.8, cF.amber, 'end', '600'))
  // phase signs
  p.push(qchemFTxt(CX, CY - 85, '+', 16, cF.green, 'middle', '700'))
  p.push(qchemFTxt(CX, CY + 100, '−', 16, cF.orange, 'middle', '700'))
  // the teaching panel: how to read a polar plot
  p.push(qchemFRect(470, 60, 196, 212, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(480, 86, 'how to read a polar plot', 12.5, cF.ink, 'start', '700'))
  p.push(qchemFTxt(480, 112, '(1) pick a direction θ', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 132, '(2) compute |Y| in it', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 152, '(3) walk out r = |Y|', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 178, 'the curve swept over all θ', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 196, 'is the lobe outline', 10.8, cF.tealInk, 'start'))
  p.push(qchemFLine(478, 210, 658, 210, cF.gold, 1.4))
  p.push(qchemFTxt(480, 232, 'solid: |Y₁₀| (amplitude)', 10.8, cF.green, 'start', '600'))
  p.push(qchemFTxt(480, 252, 'dashed: |Y₁₀|² — squaring', 10.8, cF.amber, 'start', '600'))
  p.push(qchemFTxt(480, 268, 'narrows the lobes', 10.8, cF.amber, 'start', '600'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the p_z polar plot — the x–z meridian plane', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'radius = angular amplitude; the lobes carry opposite phases', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 452, 'Y₁₀ = 0.48860251 cos θ — node at θ = 90°, max on the ±z axis', 12))
  return qchemFSvg(680, 470, 'The p_z polar plot in the meridian plane: two amplitude lobes along the vertical z axis reaching 0.48860251 at theta 0 and 180 degrees, a dashed squared-density overlay that narrows the lobes, a tick at theta 60 degrees at half the maximum 0.24430126, and the horizontal nodal line at theta 90 degrees where the wave flips sign from green positive to orange negative. A side panel teaches how to read a polar plot in three steps.', p)
}

/* Fig F2 — the three real p orientations on one frame */
const qchemFFig2 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 340, cF.white, 'none', 0))
  // panel 1: p_z vertical
  p.push(qchemFEll(120, 138, 24, 34, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(120, 212, 24, 34, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFLine(74, 175, 166, 175, cF.red, 1.8, '5 4'))
  p.push(qchemFDot(120, 175, cF.ink, 3))
  p.push(qchemFTxt(120, 134, '+', 14, cF.green, 'middle', '700'))
  p.push(qchemFTxt(120, 224, '−', 14, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(120, 292, 'p_z — along z', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(120, 310, 'node: the xy-plane', 10.8, cF.tealInk, 'middle'))
  // panel 2: p_x horizontal
  p.push(qchemFEll(388, 175, 34, 24, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(292, 175, 34, 24, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFLine(340, 129, 340, 221, cF.red, 1.8, '5 4'))
  p.push(qchemFDot(340, 175, cF.ink, 3))
  p.push(qchemFTxt(388, 171, '+', 14, cF.green, 'middle', '700'))
  p.push(qchemFTxt(292, 224, '−', 14, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(340, 292, 'p_x — along x', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 310, 'node: the yz-plane', 10.8, cF.tealInk, 'middle'))
  // panel 3: p_y oblique (y drawn toward the lower left, out of the plane)
  p.push(qchemFEll(521, 212, 24, 34, cF.green, cF.green, 2, 210, 0.4))
  p.push(qchemFEll(559, 138, 24, 34, cF.orange, cF.orange, 2, 210, 0.35))
  p.push(qchemFLine(512, 184, 568, 166, cF.red, 1.8, '5 4'))
  p.push(qchemFDot(540, 175, cF.ink, 3))
  p.push(qchemFTxt(516, 226, '+', 14, cF.green, 'middle', '700'))
  p.push(qchemFTxt(564, 132, '−', 14, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(540, 292, 'p_y — along y', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(540, 310, 'node: the xz-plane (y is oblique here)', 10.8, cF.tealInk, 'middle'))
  p.push(qchemFTxt(340, 22, 'the three real p orbitals — one dumbbell, three axes', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'same 0.48860251 prefactor, rotated; each node is the plane of the other two axes', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 322, 'a lobe is a direction: three p orbitals offer three perpendicular bonding axes at 90.00°', 12))
  return qchemFSvg(680, 340, 'The three real p orbitals side by side: p_z as a vertical dumbbell with a horizontal red dashed node, p_x as a horizontal dumbbell with a vertical node, and p_y as an oblique dumbbell, each with positive green and negative orange lobes and its nodal plane named beneath.', p)
}

/* Fig F3 — the d_z^2 cross-section: lobes, belt, two nodal cones */
const qchemFFig3 = (): string => {
  const p: string[] = []
  const CX = 300, CY = 240, K = 150
  const lobe = (t: number): number => (K * (3 * Math.cos((t * Math.PI) / 180) ** 2 - 1)) / 2
  const belt = (t: number): number => (K * (1 - 3 * Math.cos((t * Math.PI) / 180) ** 2)) / 2
  const c1 = 54.7356, c2 = 125.2644
  p.push(qchemFRect(0, 0, 680, 470, cF.white, 'none', 0))
  // equator reference + z axis
  p.push(qchemFLine(CX - 160, CY, CX + 160, CY, cF.mid, 1.4, '4 4'))
  p.push(qchemFTxt(CX + 156, CY + 18, 'θ = 90°', 10.8, cF.mid, 'end'))
  p.push(qchemFArrow(CX, CY, CX, 45, cF.ink, 2.2))
  p.push(qchemFTxt(CX - 10, 50, 'z', 13, cF.ink, 'end', '700'))
  // the four cone rays (dashed red, beyond the fills)
  for (const t of [c1, c2, 180 + c1, 360 - c1]) {
    const [rx, ry] = qchemFPt(CX, CY, 225, t)
    p.push(qchemFLine(CX, CY, rx, ry, cF.red, 1.7, '6 4'))
  }
  // fills: upper lobe, lower lobe, belt
  p.push(qchemFPolarPath(CX, CY, lobe, 0, c1, 48, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, lobe, c2, 180, 48, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, belt, c1, c2, 60, cF.orange, 0.4, cF.orange, 2))
  // phase marks
  p.push(qchemFTxt(CX, CY - 92, '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(CX, CY + 102, '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(CX - 34, CY - 12, '−', 15, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(CX + 38, CY - 12, '−', 15, cF.orange, 'middle', '700'))
  // cone labels
  p.push(qchemFTxt(492, 106, 'nodal cone θ = 54.7356°', 11, cF.red, 'start', '700'))
  p.push(qchemFTxt(492, 375, 'nodal cone θ = 125.2644°', 11, cF.red, 'start', '700'))
  // lobe + belt value labels
  p.push(qchemFTxt(CX + 12, 96, 'lobe max 0.63078313 (θ = 0°)', 11, cF.green, 'start', '700'))
  p.push(qchemFTxt(CX - 14, 226, 'belt: −0.31539157', 11, cF.orange, 'end', '700'))
  // the anatomy panel
  p.push(qchemFRect(495, 170, 172, 130, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(505, 192, 'the anatomy', 12, cF.ink, 'start', '700'))
  p.push(qchemFTxt(505, 214, 'lobes: +0.63078313', 11, cF.green, 'start'))
  p.push(qchemFTxt(505, 234, 'belt: −0.31539157', 11, cF.orange, 'start'))
  p.push(qchemFTxt(505, 254, 'nodes: two cones', 11, cF.red, 'start'))
  p.push(qchemFTxt(505, 276, 'cos θ = ±0.57735', 11, cF.ink, 'start'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the d_z² cross-section — lobes, belt and the two nodal cones', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'meridian plane; the cones sit where cos θ = ±1/√3', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 445, 'd_z² ∝ 3cos²θ − 1 — the only d wave with cones; the other four wear petals', 12))
  return qchemFSvg(680, 470, 'The d z-squared cross-section in the meridian plane: two positive green lobes along the z axis reaching 0.63078313, an orange negative belt at the equator of depth minus 0.31539157, and four red dashed cone rays marking the nodal cones at theta 54.7356 degrees and 125.2644 degrees where cos theta equals plus or minus 0.57735.', p)
}

/* Fig F4 — the d_xy four-leaf clover, top view */
const qchemFFig4 = (): string => {
  const p: string[] = []
  const CX = 260, CY = 235
  const leaf = (t: number): number => 350 * Math.abs(Math.sin((t * Math.PI) / 180) * Math.cos((t * Math.PI) / 180))
  p.push(qchemFRect(0, 0, 680, 470, cF.white, 'none', 0))
  // nodal axes (the x and y axes ARE the nodes here)
  p.push(qchemFLine(60, CY, 460, CY, cF.red, 1.8, '6 4'))
  p.push(qchemFLine(CX, 440, CX, 30, cF.red, 1.8, '6 4'))
  p.push(qchemFArrow(460, CY, 500, CY, cF.ink, 2.2))
  p.push(qchemFArrow(CX, 30, CX, 52, cF.ink, 2.2))
  p.push(qchemFTxt(504, 232, 'x — yz-plane node', 10.8, cF.ink, 'start', '700'))
  p.push(qchemFTxt(504, 248, '(φ = 0°, 180°)', 10.5, cF.tealInk, 'start'))
  p.push(qchemFTxt(CX - 10, 48, 'y — xz-plane node', 10.8, cF.ink, 'end', '700'))
  p.push(qchemFTxt(CX - 10, 64, '(φ = 90°, 270°)', 10.5, cF.tealInk, 'end'))
  // four petals with alternating phase
  p.push(qchemFPolarPath(CX, CY, leaf, 0, 90, 60, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, leaf, 90, 180, 60, cF.orange, 0.4, cF.orange, 2))
  p.push(qchemFPolarPath(CX, CY, leaf, 180, 270, 60, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, leaf, 270, 360, 60, cF.orange, 0.4, cF.orange, 2))
  // phase signs at the petal tips
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 45), '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 135), '−', 15, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 225), '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 315), '−', 15, cF.orange, 'middle', '700'))
  // petal-max tick on the 45-degree petal
  const [mx, my] = qchemFPt(CX, CY, 175, 45)
  p.push(qchemFDot(mx, my, cF.amber, 3.5))
  p.push(qchemFTxt(mx + 10, my - 8, 'petal max at φ = 45°', 10.8, cF.amber, 'start', '600'))
  // the reading panel
  p.push(qchemFRect(495, 120, 172, 200, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(505, 144, 'reading the leaves', 12, cF.ink, 'start', '700'))
  p.push(qchemFTxt(505, 168, 'looking down +z', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(505, 190, 'max at φ = 45° + k·90°', 10.8, cF.ink, 'start'))
  p.push(qchemFTxt(505, 212, 'max |d_xy| at θ = 90°:', 10.8, cF.ink, 'start'))
  p.push(qchemFTxt(505, 232, '0.54627422 × ½', 10.8, cF.orange, 'start', '700'))
  p.push(qchemFTxt(505, 252, '= 0.27313711', 10.8, cF.orange, 'start', '700'))
  p.push(qchemFTxt(505, 274, 'nodes: x and y axes', 10.8, cF.red, 'start'))
  p.push(qchemFTxt(505, 294, '(the xz, yz planes)', 10.5, cF.red, 'start'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the d_xy four-leaf clover — top view', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'petals live BETWEEN the axes; the axes themselves are the nodes', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 445, 'd_xy = 0.54627422 sin²θ sin φ cos φ — four leaves, two planar nodes', 12))
  return qchemFSvg(680, 470, 'The d xy four-leaf clover seen from above: four petals of alternating green and orange phase pointing diagonally at phi 45, 135, 225 and 315 degrees, with the x and y axes drawn as red dashed nodal lines where the wave vanishes, and a panel quoting the maximum petal amplitude 0.54627422 times one half equal to 0.27313711 at theta 90 degrees.', p)
}

/* Fig F5 — the honest shape of Y_1±1: the equatorial ring (torus) */
const qchemFFig5 = (): string => {
  const p: string[] = []
  const CX = 230, CY = 200
  const ring = (t: number): number => 160 * Math.sin((t * Math.PI) / 180) ** 2
  p.push(qchemFRect(0, 0, 680, 400, cF.white, 'none', 0))
  // axes
  p.push(qchemFLine(CX, 58, CX, 342, cF.mid, 1.6, '5 4'))
  p.push(qchemFTxt(CX - 10, 66, 'z', 12.5, cF.mid, 'end', '700'))
  p.push(qchemFLine(CX - 150, CY, CX + 150, CY, cF.mint, 1.3, '4 4'))
  // the two density blobs (right and left), phase-free (a density)
  p.push(qchemFPolarPath(CX, CY, ring, 0, 180, 90, cF.orangePanel, 0.85, cF.orange, 2))
  p.push(qchemFPolarPath(CX, CY, ring, 180, 360, 90, cF.orangePanel, 0.85, cF.orange, 2))
  // labels
  p.push(qchemFTxt(CX, 84, 'poles empty: θ = 0°, 180° → 0', 10.8, cF.amber, 'middle', '600'))
  p.push(qchemFTxt(CX + 158, CY + 4, 'max at θ = 90° — the ring', 11, cF.orange, 'start', '700'))
  // top-view inset: the donut
  p.push(qchemFCir(545, 200, 85, cF.orange, 2.2, '', cF.orangePanel))
  p.push(qchemFCir(545, 200, 32, cF.orange, 1.6, '5 4', cF.white))
  p.push(qchemFDot(545, 200, cF.ink, 3))
  p.push(qchemFTxt(545, 130, '|Y₁±1|² = 0.119366 sin²θ', 11.5, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(545, 312, 'top view: the donut', 11.5, cF.tealInk, 'middle', '600'))
  p.push(qchemFTxt(545, 330, 'the m = ±1 density is a ring', 10.5, cF.mid, 'middle'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the honest shape of Y₁±1: a ring, not a dumbbell', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'the complex m = ±1 members pile their density on the equator', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 375, '|Y₁±1|² peaks at θ = 90° — the torus honesty of the m = ±1 pair', 12))
  return qchemFSvg(680, 400, 'The meridian cross-section of the squared density of the complex m equals plus-minus-one harmonics: two orange blobs at the equator touching in empty poles, maximal at theta 90 degrees with prefactor 0.119366, beside a top-view donut inset showing the density as a ring about the z axis.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol fig S1 — the l = 2 vector-angle fan */
const qchemFSf1 = (): string => {
  const p: string[] = []
  const OX = 150, OY = 320, L = 200
  p.push(qchemFRect(0, 0, 680, 400, cF.white, 'none', 0))
  p.push(qchemFArrow(OX, OY, OX, 70, cF.ink, 2.4))
  p.push(qchemFTxt(OX - 10, 76, 'z', 13, cF.ink, 'end', '700'))
  // the three rungs (m = +2, +1, 0)
  const v2 = qchemFPt(OX, OY, L, 35.2644)
  const v1 = qchemFPt(OX, OY, L, 65.9052)
  const v0 = qchemFPt(OX, OY, L, 90)
  p.push(qchemFArrow(OX, OY, v2[0], v2[1], cF.green, 3))
  p.push(qchemFArrow(OX, OY, v1[0], v1[1], cF.teal, 3))
  p.push(qchemFArrow(OX, OY, v0[0], v0[1], cF.amber, 3))
  p.push(qchemFDot(OX, OY, cF.ink, 4.5))
  // tilt arcs at three radii
  p.push(qchemFArcP(OX, OY, 62, 0, 35.2644, cF.green, 2))
  p.push(qchemFArcP(OX, OY, 96, 0, 65.9052, cF.teal, 2))
  p.push(qchemFArcP(OX, OY, 130, 0, 90, cF.amber, 2))
  // labels
  p.push(qchemFTxt(v2[0] + 10, v2[1] - 6, 'm = ±2 → 35.2644°', 11.5, cF.green, 'start', '700'))
  p.push(qchemFTxt(v1[0] + 10, v1[1] + 14, 'm = ±1 → 65.9052°', 11.5, cF.teal, 'start', '700'))
  p.push(qchemFTxt(v0[0] + 12, v0[1] + 4, 'm = 0 → 90.00°', 11.5, cF.amber, 'start', '700'))
  p.push(qchemFTxt(OX, 355, 'm < 0 mirrors all three below the xy-plane — five cones in all', 10.8, cF.mid, 'middle'))
  // the audit panel
  p.push(qchemFRect(430, 80, 236, 190, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(445, 106, 'the l = 2 fan, audited', 12.5, cF.ink, 'start', '700'))
  p.push(qchemFTxt(445, 132, 'cos α = m / √6', 12, cF.ink, 'start'))
  p.push(qchemFTxt(445, 156, 'm = ±2: 2/√6 = 0.8165', 11, cF.green, 'start', '600'))
  p.push(qchemFTxt(445, 178, 'm = ±1: 1/√6 = 0.4082', 11, cF.teal, 'start', '600'))
  p.push(qchemFTxt(445, 200, 'm = 0: equatorial, 90.00°', 11, cF.amber, 'start', '600'))
  p.push(qchemFTxt(445, 224, '|L| = √6 ħ = 2.449490 ħ', 11, cF.ink, 'start'))
  p.push(qchemFTxt(445, 248, 'never vertical: 0.8165 < 1', 11, cF.red, 'start', '600'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the l = 2 vector-angle fan', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'three tilts drawn, two mirrored — cos α = m/√(l(l+1))', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 378, 'the projection m ħ never reaches the length √(l(l+1)) ħ — the cones stay open', 12))
  return qchemFSvg(680, 400, 'The l equals 2 vector-angle fan: three arrows from one origin tilted 35.2644, 65.9052 and 90 degrees from the z axis for m equals plus or minus 2, plus or minus 1 and 0, with tilt arcs, an audit panel listing cos alpha equals m over root six for each rung, the length 2.449490 hbar, and the never-vertical honesty 0.8165 less than 1.', p)
}

/* Sol fig S2 — the cone-arithmetic strip */
const qchemFSf2 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 300, cF.white, 'none', 0))
  p.push(qchemFRect(30, 70, 195, 150, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(127, 96, 'the node condition', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(127, 126, '3cos²θ − 1 = 0', 12.5, cF.ink, 'middle'))
  p.push(qchemFTxt(127, 152, 'cos²θ = 1/3', 12.5, cF.ink, 'middle'))
  p.push(qchemFTxt(127, 178, 'cos θ = ±1/√3', 12.5, cF.orange, 'middle', '700'))
  p.push(qchemFRect(245, 70, 195, 150, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(342, 96, 'cone 1', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(342, 124, 'cos θ = +0.57735', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(342, 150, 'θ = arccos(0.57735)', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(342, 178, 'θ = 54.7356°', 13, cF.green, 'middle', '700'))
  p.push(qchemFRect(460, 70, 195, 150, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(557, 96, 'cone 2', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(557, 124, 'cos θ = −0.57735', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(557, 150, 'θ = arccos(−0.57735)', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(557, 178, 'θ = 125.2644°', 13, cF.teal, 'middle', '700'))
  p.push(qchemFTxt(340, 24, 'the d_z² cone arithmetic — three moves', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 44, 'every step engine-recomputed', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 262, 'two cones, mirror-symmetric about the equator — the l = 2 node count kept', 12))
  return qchemFSvg(680, 300, 'A three-panel strip of the cone arithmetic: the node condition 3 cos squared theta minus 1 equals 0 giving cos theta plus or minus 1 over root 3, then the upper cone inverted from 0.57735 to 54.7356 degrees, then the lower cone inverted from minus 0.57735 to 125.2644 degrees.', p)
}

/* Sol fig S3 — the selection-rule matrix */
const qchemFSf3 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 360, cF.white, 'none', 0))
  p.push(qchemFRect(40, 70, 600, 100, cF.amberPanel, cF.green, 2))
  p.push(qchemFTxt(60, 108, '∫ Y00 · cos θ · Y10 dΩ = 1/√3 = 0.57735027', 13, cF.ink, 'start', '700'))
  p.push(qchemFTxt(60, 140, 's → p transition: ALIVE', 12.5, cF.green, 'start', '700'))
  p.push(qchemFRect(40, 190, 600, 100, cF.orangePanel, cF.red, 2))
  p.push(qchemFTxt(60, 228, '∫ Y00 · cos θ · Y20 dΩ = 0', 13, cF.ink, 'start', '700'))
  p.push(qchemFTxt(60, 260, 's → d transition: DEAD (two units of angular momentum demanded)', 12.5, cF.red, 'start', '700'))
  p.push(qchemFTxt(340, 24, 'the selection-rule matrix — s to p lives, s to d dies', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 44, 'the dipole operator cos θ carries one unit of angular momentum, never two', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 322, 'Δl = ±1 — the angular face of the selection rule, priced at 0.57735027', 12))
  return qchemFSvg(680, 360, 'The selection-rule matrix as two panels: a green-framed panel where the overlap integral of Y00, cos theta and Y10 equals 1 over root 3, that is 0.57735027, so the s to p transition lives; and a red-framed panel where the overlap with Y20 is zero, so the s to d transition dies.', p)
}

/* Sol fig S4 — 90 degrees of pure p lobes vs the 109.5 degrees methane demand */
const qchemFSf4 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 360, cF.white, 'none', 0))
  // left: crossed p lobes at 90 degrees
  p.push(qchemFEll(165, 155, 22, 32, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(165, 245, 22, 32, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFEll(210, 200, 32, 22, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(120, 200, 32, 22, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFDot(165, 200, cF.ink, 4))
  p.push(qchemFArcP(165, 200, 75, 0, 90, cF.amber, 2.2))
  p.push(qchemFTxt(232, 148, '90.00°', 12, cF.amber, 'start', '700'))
  p.push(qchemFTxt(165, 320, 'three pure p lobes: 90.00° apart', 12, cF.ink, 'middle', '700'))
  // right: the tetrahedral demand
  const TX = 515, TY = 200, L = 85
  const b1 = qchemFPt(TX, TY, L, -54.7356)
  const b2 = qchemFPt(TX, TY, L, 54.7356)
  const b3 = qchemFPt(TX, TY, L, 125.2644)
  const b4 = qchemFPt(TX, TY, L, 234.7356)
  p.push(qchemFArrow(TX, TY, b1[0], b1[1], cF.green, 2.6))
  p.push(qchemFArrow(TX, TY, b2[0], b2[1], cF.green, 2.6))
  p.push(qchemFLine(TX, TY, b3[0], b3[1], cF.teal, 2.4, '6 4'))
  p.push(qchemFLine(TX, TY, b4[0], b4[1], cF.teal, 2.4, '6 4'))
  p.push(qchemFDot(TX, TY, cF.ink, 5))
  p.push(qchemFArcP(TX, TY, 60, -54.7356, 54.7356, cF.amber, 2.2))
  p.push(qchemFTxt(TX, 122, '109.5°', 12.5, cF.amber, 'middle', '700'))
  p.push(qchemFTxt(TX, 320, 'methane demands 109.4712° ≈ 109.5°', 12, cF.ink, 'middle', '700'))
  // titles + pill
  p.push(qchemFTxt(340, 24, 'the pre-hybridization problem: 90.00° vs 109.5°', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 44, 'three pure p lobes cannot feed a tetrahedral carbon', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 345, 'the shortfall 109.4712 − 90 = 19.4712 ≈ 19.5° — the door sp³ opens (ch. 6)', 12))
  return qchemFSvg(680, 360, 'Two panels: on the left crossed p orbital dumbbells at 90 degrees to each other; on the right the tetrahedral bond fan of methane at 109.4712 degrees, quoted as 109.5, with the shortfall of about 19.5 degrees named as the gap hybridization closes.', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonQchemF: Lesson = {
  id: 'qchem-angular-plots',
  number: '4.6',
  title: "Plots of Angular Wave Function 'ΘΦ'",
  prerequisites: ['qchem-node-arithmetic', 'qchem-spherical-separation'],
  concepts: [
    'angular wavefunction',
    'spherical harmonic',
    'polar plot',
    'nodal surfaces',
    'orbital shape',
    'phase',
    'real orbital',
    'hybridization preview',
  ],
  objectives: [
    'Write the explicit Y₀₀, Y₁₀, Y₁±1, Y₂₀ and the real d forms with their prefactors.',
    'Draw and interpret the polar plots of |Y|² for s, p and d orbitals.',
    'Locate every nodal plane and cone, including the d_z² cones at 54.7356°.',
    'Compute the angular-momentum vector angles for the l = 2 family.',
    'Connect the shapes to bonding directions and the hybridization preview.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    /* ---------------------------------------------------------------- */
    /* 1 — The Angular Half of the Atom                                  */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angular Half of the Atom' },
    {
      kind: 'para',
      text: 'Lesson 4.1 split the hydrogen wavefunction into radial and angular factors; lesson 4.2 promoted the separation constants to the quantum numbers of rotation; lesson 4.3 walked the radius. What was never drawn is the angular half itself — the product ΘΦ that survives when the radius is stripped away. This lesson draws it, and the drawing matters, because the angular factor is the whole of what a chemist’s eye recognizes as orbital shape: the lobes, the nodes, the phases, the directions. The radial factor sets sizes and energies; the angular factor sets everything directional — and everything directional is what bonds are made of.',
    },
    {
      kind: 'para',
      text: 'A spherical harmonic is said to be the normalized angular eigenfunction $Y_{lm}(\\theta, \\varphi)$ of the orbital angular momentum operators — the function on the sphere that satisfies both eigenvalue equations of lesson 4.2 at once. In symbols: $\\hat{L}^2 Y_{lm} = l(l+1)\\hbar^2 Y_{lm}$ and $\\hat{L}_z Y_{lm} = m\\hbar Y_{lm}$, with $l = 0, 1, 2, \\ldots$ and $-l \\le m \\le l$. Every eigenvalue pair $(l, m)$ owns exactly one harmonic, so the angular waves form a countable shelf: one member for s, three for p, five for d, seven for f — the census $2l + 1$ the engine recomputes below. Drawing that shelf, member by member, is the whole program of this lesson.',
    },
    {
      kind: 'para',
      text: 'The harmonics live on the surface of a sphere, and the honest way to draw a function on a sphere is the polar plot. The recipe is worth stating slowly, because every figure in this lesson is read with it. Cut the sphere with any plane through the nucleus — a meridian plane — and pick a direction in that plane, labelled by the polar angle θ measured from the +z axis. At that direction evaluate the amplitude |Y|; walk outward from the nucleus by exactly that distance and make a mark. Sweeping θ through the full circle traces a closed curve: the lobe outline. Letting the meridian itself sweep in φ spins that outline into the three-dimensional surface — the orbital shape proper.',
    },
    {
      kind: 'para',
      text: 'One contract fixes the rest of the lesson. Density plots draw |Y|²; amplitude plots draw |Y|; both appear below, because the squaring matters — it narrows lobes and it erases signs. The sign of Y, called the phase, is invisible to |Y|² yet decisive for bonding, since overlap adds where phases agree and cancels where they oppose. Our figures therefore draw amplitude for shape and carry phase as color: green for positive, orange for negative. Wherever a plot shows |Y|² explicitly, the caption says so.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the angles earn their own lesson',
      text: 'Every direction a bond can point is an angular claim, and every angular claim is a spherical harmonic wearing chemistry’s clothes. The 90.00° between two p lobes, the 109.5° of methane, the block structure of the periodic table — all are statements about ΘΦ, not about radii. This lesson builds the shape vocabulary that the bonding chapters will spend; the radial lessons built the sizes, this one builds the directions.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'spherical harmonic', def: 'The normalized angular eigenfunction Y_lm(θ, φ) of L² and L_z — the angular half of every central-field wavefunction. The label l fixes its shape family; m fixes its orientation.' },
        { term: 'polar plot', def: 'A drawing in which the radius along each direction equals the function’s value there. For angular waves: pick θ, evaluate |Y| or |Y|², walk out that far; the swept curve is the lobe outline.' },
        { term: 'nodal plane', def: 'A plane through the nucleus on which the angular wave vanishes exactly and the phase flips. p_z carries one (the xy-plane); d_xy carries two (the xz and yz planes).' },
        { term: 'nodal cone', def: 'A cone of directions about the z-axis on which the angular wave vanishes. d_z² owns two, at θ = 54.7356° and 125.2644°, where cos θ = ±1/√3.' },
        { term: 'phase', def: 'The sign of the angular wave — positive or negative — which |Y|² erases but bonding feels. This book’s figures color phase green for positive and orange for negative.' },
        { term: 'real orbital', def: 'A real-valued standing wave built by mixing the complex m = ±1 members of one l family — the px, py, pz, d_xy and friends that chemists actually draw. Same shapes, real arithmetic.' },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 2 — The s and p Families                                          */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The s and p Families' },
    {
      kind: 'para',
      text: 'The shelf begins at l = 0. Its only member is Y₀₀ = 1/√(4π), which the engine evaluates as 0.28209479 — the same number in every direction. Squared, it is 1/4π; multiplied by the sphere’s 4π of solid angle it integrates to one, so the normalization is already paid. No direction is favored and none is zero: the polar plot of Y₀₀ is a circle of radius 0.28209479, spun into the sphere chemists call the s orbital. It carries no angular node at all — l = 0, zero nodes, the first case of the node law that section 4 states and the exercises verify.',
    },
    {
      kind: 'para',
      text: 'One rung up, l = 1 owns three harmonics, and the m = 0 member is the friendliest: Y₁₀ = √(3/4π) cos θ, with prefactor 0.48860251. Read it like a polar plot directly. Along +z (θ = 0°) the amplitude is 0.48860251; at θ = 60° it is half that, 0.24430126, because cos 60° = 1/2; at θ = 90° it is exactly zero; below the equator it turns negative. Two lobes of opposite phase, pinched to nothing on the equatorial plane — and that plane is the harmonic’s single nodal plane, the sign flip that |Y|² hides but bonding feels.',
    },
    {
      kind: 'derivation',
      title: 'Normalizing the p_z angular wave',
      statement: 'Fix the prefactor of Y₁₀ = pref × cos θ by demanding unit normalization over the full sphere, and quote the result to eight decimals.',
      steps: [
        {
          label: 'The normalization demand',
          formula: '\\int_0^{2\\pi}\\!\\!\\int_0^{\\pi} |Y_{10}|^2 \\sin\\theta\\, d\\theta\\, d\\varphi = 1',
          explanation: 'The angular measure dΩ = sin θ dθ dφ weights the poles correctly; the prefactor must make the total come to one.',
        },
        {
          label: 'The azimuth factors out',
          formula: '\\int_0^{2\\pi} d\\varphi = 2\\pi',
          explanation: 'cos θ does not care about the azimuth, so the φ integral contributes its bare length 2π.',
        },
        {
          label: 'The polar integral',
          formula: '\\int_0^{\\pi} \\cos^2\\theta\\, \\sin\\theta\\, d\\theta = \\tfrac{2}{3}',
          explanation: 'Substitute u = cos θ: the integral becomes the integral of u² from −1 to 1, which is 2/3 — the Simpson census confirms it numerically.',
        },
        {
          label: 'Assemble the prefactor',
          formula: 'pref^2 \\cdot 2\\pi \\cdot \\tfrac{2}{3} = 1 \\;\\Rightarrow\\; pref = \\sqrt{\\tfrac{3}{4\\pi}} = 0.48860251',
          explanation: 'One constant, engine-recomputed to eight decimals — the same normalization craft lesson 4.1 spent on the azimuthal 1/√(2π).',
        },
      ],
      result: 'Y₁₀ = 0.48860251 cos θ — normalized, one nodal plane at θ = 90°, maximum 0.48860251 on the ±z axis.',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws the plot and teaches the reading. Solid: the amplitude |Y₁₀| — two teardrop lobes touching at the nucleus. Dashed: |Y₁₀|², visibly narrower, because squaring suppresses mid-range angles more than the axis. The tick at θ = 60° walks out r = 0.24430126, exactly half the maximum; the marks at θ = 0° and 180° sit at the full 0.48860251. The horizontal amber line is the node: the entire xy-plane, where the wave vanishes and the phase flips from green to orange.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the p_z polar plot, read from zero. Solid: the amplitude |Y₁₀| = 0.48860251 |cos θ|; dashed: the squared density |Y₁₀|², narrower. The tick at θ = 60° sits at half the maximum (r = 0.24430126); the horizontal line is the nodal plane θ = 90°, green above (positive phase), orange below (negative).',
      svg: qchemFFig1(),
    },
    {
      kind: 'para',
      text: 'The other two l = 1 members are the complex pair Y₁±1 = ∓√(3/8π) sin θ e±iφ — prefactor 0.34549415, with a sign that only distributes phase. Their moduli square to 0.119366 sin²θ: no φ dependence at all, and a maximum at θ = 90°. Figure F5 shows what that means honestly: the m = ±1 density is a ring around the z-axis, a donut with empty poles — not a dumbbell at all. The dumbbells chemists draw as p_x and p_y are real standing waves built by mixing the pair: p_x = 0.48860251 sin θ cos φ and p_y = 0.48860251 sin θ sin φ, each the same dumbbell rotated onto its own axis with the same prefactor.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the torus honesty of the complex pair. Meridian cross-section of |Y₁±1|² = 0.119366 sin²θ: two orange blobs meeting at empty poles, maximal at θ = 90°; the top-view inset shows the three-dimensional truth — a ring about the z-axis, not a dumbbell.',
      svg: qchemFFig5(),
    },
    {
      kind: 'para',
      text: 'For example, the three real p orbitals are one shape in three costumes, and each costume fixes its own nodal plane:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) p_z = 0.48860251 cos θ — the dumbbell along z; the xy-plane is its node.',
        '(ii) p_x = 0.48860251 sin θ cos φ — the dumbbell along x; the yz-plane is its node.',
        '(iii) p_y = 0.48860251 sin θ sin φ — the dumbbell along y; the xz-plane is its node.',
      ],
    },
    {
      kind: 'para',
      text: 'Figure F2 lines the three up on one frame. The geometry is the chemistry: a lobe is a direction. Two lobes of one p orbital point opposite each other along one axis, and three p orbitals fill three perpendicular axes at 90.00°. That 90° census is exact quantum mechanics of the free atom — and section 6 will meet it again as the number that methane cannot live with.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the three real p orbitals on one frame. Each is the 0.48860251-dumbbell rotated onto its own axis, with its nodal plane named: p_z node xy-plane, p_x node yz-plane, p_y node xz-plane (drawn oblique, since y exits the drawing plane).',
      svg: qchemFFig2(),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The density plot lies about sign',
      text: '|Y|² cannot tell +z from −z: the density of p_z is symmetric, and every rotated copy shares the identical pattern. A figure that colors the two lobes of a density plot differently is quietly drawing phase, not density. Keep the claims separate: density says where the electron lives; phase — the sign of Y — says how neighboring lobes shake hands. Only the second builds bonds.',
    },

    /* ---------------------------------------------------------------- */
    /* 3 — The d Family                                                  */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The d Family' },
    {
      kind: 'para',
      text: 'Five harmonics live at l = 2, and chemistry draws them as five real orbitals: d_z², d_xy, d_xz, d_yz and d_x²−y². Four share one prefactor, √(15/16π) = 0.54627422; d_z² carries its own smaller one, √(5/16π) = 0.31539157. Their angular forms: d_z² ∝ 3cos²θ − 1; d_xz = 0.54627422 sin θ cos θ cos φ; d_yz = 0.54627422 sin θ cos θ sin φ; d_xy = 0.54627422 sin²θ sin φ cos φ; d_x²−y² = 0.54627422 sin²θ cos 2φ. The census is five — 2l + 1 with l = 2 — and every node count below honors it.',
    },
    {
      kind: 'para',
      text: 'd_z² is the odd one out — two lobes plus a belt, no petals — and it deserves a derivation rather than a diagram alone. Its angular form 3cos²θ − 1 vanishes at two cones of directions, saturates positively on the axis and dips negatively at the equator. Everything the eye sees in the classic drawing follows from those three facts, and the engine prices each of them.',
    },
    {
      kind: 'derivation',
      title: 'The d_z² anatomy: lobes, belt and the two cones',
      statement: 'From Y₂₀ = 0.31539157 (3cos²θ − 1), derive the lobe maximum, the belt minimum and the two nodal cones of the d_z² angular wave.',
      steps: [
        {
          label: 'Value on the axis',
          formula: 'Y_{20}(0°) = 0.31539157\\,(3 - 1) = 0.63078313',
          explanation: 'At θ = 0 the cosine is 1, so the bracket reads 3 − 1 = 2: the lobe maximum is exactly twice the prefactor, with positive phase.',
        },
        {
          label: 'Value at the equator',
          formula: 'Y_{20}(90°) = 0.31539157\\,(0 - 1) = -0.31539157',
          explanation: 'cos 90° = 0 leaves −1: the belt is negative, and exactly half the lobe maximum in size — the ratio −0.5 the engine verifies.',
        },
        {
          label: 'The node condition',
          formula: '3\\cos^2\\theta - 1 = 0 \\;\\Rightarrow\\; \\cos\\theta = \\pm\\tfrac{1}{\\sqrt{3}} = \\pm 0.57735',
          explanation: 'The wave vanishes where the cosine squares to 1/3 — two cones of directions about the z-axis, symmetric about the equator.',
        },
        {
          label: 'Invert the cosines',
          formula: '\\theta = \\arccos(0.57735) = 54.7356°, \\qquad \\theta = \\arccos(-0.57735) = 125.2644°',
          explanation: 'Both inversions engine-recomputed to four decimals: two cones, so the l = 2 node count is kept in exactly the form m = 0 demands.',
        },
        {
          label: 'The echo',
          explanation: 'Lesson 4.4 met 54.7356° as the tilt of the spin vector; here the same number returns as the d_z² nodal cone. One number, two quantum homes — the magic angle of the √3 family.',
        },
      ],
      result: 'd_z²: two positive lobes of height 0.63078313 along ±z, a negative belt of depth −0.31539157 at θ = 90°, nodal cones at 54.7356° and 125.2644°.',
    },
    {
      kind: 'para',
      text: 'Figure F3 draws the cross-section with the cones marked. The lobes hug the ±z axis and die exactly on the cone rays; the belt spreads around the equator at half the lobe reach, orange because its phase is negative. Read the numbers straight off the drawing: the axis tick at 0.63078313, the belt tick at −0.31539157, the cone rays at 54.7356° and 125.2644°. Between the cones and the axis the wave is positive; between the cones and the equator it is negative — the phase map that bonding will consume.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the d_z² cross-section with cones marked. Green lobes along ±z to 0.63078313 (twice the prefactor 0.31539157); orange belt of depth −0.31539157 at the equator; red dashed rays are the nodal cones at 54.7356° and 125.2644°, where cos θ = ±1/√3.',
      svg: qchemFFig3(),
    },
    {
      kind: 'para',
      text: 'The petal carrier is d_xy = 0.54627422 sin²θ sin φ cos φ. On the xy-plane (θ = 90°) it reduces to 0.54627422 sin φ cos φ, which vanishes whenever sin φ or cos φ does — on the x and y axes, that is, on the xz and yz planes. Between the axes it swells: the maximum of sin φ cos φ is 1/2 at φ = 45°, so the lobes point diagonally, at φ = 45°, 135°, 225° and 315°, with peak amplitude 0.54627422 × ½ = 0.27313711. Figure F4 draws the four-leaf clover from above: petals between the axes, the axes themselves the nodes.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the d_xy four-leaf clover, top view. Four petals of alternating phase at φ = 45° + k·90°, peak amplitude 0.54627422 × ½ = 0.27313711 at θ = 90°; the x and y axes (the xz and yz planes edge-on) are the red dashed nodes.',
      svg: qchemFFig4(),
    },
    {
      kind: 'para',
      text: 'The remaining petal forms rotate the same idea. d_x²−y² = 0.54627422 sin²θ cos 2φ puts its petals ON the x and y axes and its nodes at 45° — the mirror image of d_xy. d_xz and d_yz are four-leaf forms tilted between z and x, and between z and y, each carrying the z-axis among its nodes. Table 1 assembles the full angular register — five prefactors, every node, every lobe count: the shape vocabulary this lesson exists to fix.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — the angular register at a glance, every value engine-recomputed. The node column is the l-node law made visible: l = 0 gives none, l = 1 gives one, l = 2 gives two.',
      head: ['wave', 'angular form', 'prefactor', 'angular nodes', 'shape'],
      rows: [
        ['Y₀₀ (s)', '1', '0.28209479', 'none (l = 0)', 'the sphere'],
        ['Y₁₀ (p_z)', '0.48860251 cos θ', '0.48860251', '1 plane: θ = 90°', 'two lobes on z'],
        ['Y₁±1', '∓0.34549415 sin θ e±iφ', '0.34549415', 'the poles (θ = 0°, 180°)', 'equatorial ring'],
        ['p_x, p_y', '0.48860251 sin θ (cos φ, sin φ)', '0.48860251', '1 plane each', 'two lobes on x, y'],
        ['Y₂₀ (d_z²)', '0.31539157 (3cos²θ − 1)', '0.31539157', '2 cones: 54.7356°, 125.2644°', 'two lobes + belt'],
        ['d_xy', '0.54627422 sin²θ sin φ cos φ', '0.54627422', '2 planes: xz, yz', 'four petals at 45°'],
        ['d_x²−y²', '0.54627422 sin²θ cos 2φ', '0.54627422', '2 planes at 45°', 'four petals on the axes'],
        ['d_xz, d_yz', '0.54627422 sin θ cos θ (cos φ, sin φ)', '0.54627422', 'z-axis + 1 plane', 'four petals, tilted'],
        ['f family', 'seven members (l = 3)', '—', 'l = 3 nodes', 'seven-lobed forms'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why d_z² breaks the petal pattern',
      text: 'd_z² is the m = 0 member of the five; the four petal orbitals are real mixtures of the m = ±1 and m = ±2 members. Rotationally, m = 0 is the only member symmetric about the z-axis by itself — so it alone wears cones and a belt instead of petals. The zoo is not arbitrary: it is the m-census dressed in real clothes, and the cone angles carry the √3 signature of the m = 0 algebra.',

    },

    /* ---------------------------------------------------------------- */
    /* 4 — Nodes and Phases                                              */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Nodes and Phases' },
    {
      kind: 'para',
      text: 'Count the nodes of every harmonic drawn so far. Y₀₀ has none; Y₁₀ has one plane; Y₂₀ has two cones; d_xy has two planes. The pattern is exact, and it is worth stating as a law before the exercises exploit it: a spherical harmonic of orbital l owns exactly l angular nodes — surfaces through the nucleus on which the wave vanishes and the phase flips. The count is fixed by l alone. The magnetic number m chooses whether those nodes arrive as planes or cones, but never how many: the three p orbitals each spend their single node on a different plane, and the five d orbitals spend their two on cones or planes as m dictates.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The angular-node law: l nodes per harmonic',
      text: 'For every l and every allowed m, the harmonic Y_lm vanishes on exactly l distinct surfaces through the nucleus. The count was fixed the moment lesson 4.2 fixed the separation constant as l(l+1): the polar factor is a polynomial of degree l in cos θ, and a degree-l polynomial carries l sign changes and no more. The census: s gives 0, p gives 1, d gives 2, f gives 3 — displayed by the shapes of Table 1 and verified by the exercises.',
    },
    {
      kind: 'para',
      text: 'Phase is the lesson’s second bookkeeping. Across every node the wave changes sign — green to orange in our figures — and nothing in |Y|² records the crossing. Yet the sign is physical: two overlapping lobes of like phase reinforce, of opposite phase cancel, and every bond this book will draw is that arithmetic wearing chemistry’s clothes. The phase map of Figure F3 — positive inside the polar cones, negative in the equatorial band — is as much a fact of the d_z² wave as its lobe heights, and it is the fact the drawing exists to carry.',
    },
    {
      kind: 'para',
      text: 'Distinct harmonics do not merely look different — they are orthogonal: the overlap integral of any two different members vanishes, while each integrates against itself to one. The warranty can be computed, not just asserted, and the Simpson census computes it. Over the polar angle, with the azimuth contributing its bare 2π, the engine returns 0, 1 and 0 for the three census witnesses — each within fifteen decimal places of its ideal.',
    },
    {
      kind: 'derivation',
      title: 'The orthonormality census, computed by Simpson',
      statement: 'Compute the three census overlaps by 2000-strip Simpson integration over θ, with the azimuth contributing its exact 2π, and quote the witnesses.',
      steps: [
        {
          label: 'The overlap integral',
          formula: '\\langle Y_a | Y_b \\rangle = \\int_0^{2\\pi}\\!\\!\\int_0^{\\pi} Y_a\\, Y_b\\, \\sin\\theta\\, d\\theta\\, d\\varphi',
          explanation: 'Real harmonics, plain product, unit weight sin θ: orthogonality says different members integrate to zero, normalization says each member integrates to one.',
        },
        {
          label: 'Witness 1: the self-overlap',
          formula: '2\\pi \\cdot \\tfrac{3}{4\\pi} \\cdot \\tfrac{2}{3} = 1',
          explanation: 'The normalization integral of the derivation in section 2, now read as an orthogonality witness: Simpson returns 1 to fifteen digits.',
        },
        {
          label: 'Witness 2: s against p',
          formula: '2\\pi\\, C_{00}\\, C_{10} \\int_0^{\\pi} \\cos\\theta\\, \\sin\\theta\\, d\\theta = 0',
          explanation: 'With u = cos θ the polar integral is the integral of u over a symmetric interval — odd, so it cancels itself; the Simpson witness sits below 1e-15.',
        },
        {
          label: 'Witness 3: p against d',
          formula: '\\int_{-1}^{1} u\\,(3u^2 - 1)\\, du = 0',
          explanation: 'Again odd: u times an even polynomial changes sign under u → −u. Every pair of directions cancels; the Simpson witness confirms 0.',
        },
      ],
      result: 'The census: 0, 1, 0 — the angular coordinates form a proper orthogonal set, warranty computed rather than assumed.',
    },
    {
      kind: 'para',
      text: 'Orthogonality is why the harmonics make a coordinate system. Any angular pattern on the sphere can be expanded as a sum over Y_lm with coefficients that read off cleanly, precisely because the members do not talk to each other; the quantum numbers (l, m) label independent directions in the space of angular patterns. The census 0, 1, 0 is the sound of three members not interfering — and the same arithmetic with the operator cos θ slipped between the harmonics becomes the selection rule of the next section.',
    },

    /* ---------------------------------------------------------------- */
    /* 5 — The Vector Geometry, Again                                    */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vector Geometry, Again' },
    {
      kind: 'para',
      text: 'Lesson 4.2 built the vector geometry of orbital angular momentum; this lesson finally owns its angles. The vector has length |L| = √(l(l+1)) ħ and projection m ħ along the z-axis, so its tilt obeys cos α = m/√(l(l+1)) — never a free parameter, always a quotient of census numbers. For l = 2 the length is √6 ħ = 2.449490 ħ, and the five allowed projections sit at five fixed tilts: the geometry of Figure F1’s lobes and the geometry of the vector fan are the same census read two ways.',
    },
    {
      kind: 'equation',
      latex: '\\cos\\alpha = \\frac{m}{\\sqrt{l(l+1)}}',
      note: 'the tilt law: projection over length. For l = 2 it returns 35.2644°, 65.9052° and 90.00° plus their mirrors — five cones, none vertical.',
    },
    {
      kind: 'para',
      text: 'Work the quotient rung by rung. The m = ±2 rung leans at arccos(2/√6): 2/√6 = 0.8165, so α = 35.2644°. The m = ±1 rung: 1/√6 = 0.40824829, so α = 65.9052°. The m = 0 rung lies in the equatorial plane at 90.00°. Mirrored below the xy-plane, the family is five cones — and none of them is vertical. The top rung reaches only 0.8165 of the full length; even at l = 3 the ratio m_max/|L| = 3/√12 = 0.866025, still short of one. The vector never stands parallel to the axis: the uncertainty honesty of lesson 4.2, drawn as geometry that never closes.',
    },
    {
      kind: 'para',
      text: 'The same overlap arithmetic prices transitions between shelves. The dipole interaction that light’s electric field hands the electron is, angularly, cos θ — and cos θ is itself proportional to Y₁₀: it carries one unit of angular momentum and no more. Sandwiching it between harmonics therefore bridges only adjacent shelves. The engine computes both witnesses: the s-to-p channel at 1/√3 = 0.57735027, alive with a computable strength; the s-to-d channel at exactly 0, dead on arrival. That contrast is the angular face of the Δl = ±1 selection rule, and the derivation below prices it from zero.',
    },
    {
      kind: 'derivation',
      title: 'The selection witness: why s to p lives and s to d dies',
      statement: 'Evaluate the two dipole angular integrals — Y00 against cos θ against Y10, and Y00 against cos θ against Y20 — and read off which transition each licenses.',
      steps: [
        {
          label: 'The operator is itself a harmonic',
          formula: '\\cos\\theta = \\sqrt{\\tfrac{4\\pi}{3}}\\, Y_{10}',
          explanation: 'The dipole factor carries exactly one unit of angular momentum in the m = 0 channel — the whole selection rule in disguise.',
        },
        {
          label: 'The s-to-p sandwich',
          formula: '\\sqrt{\\tfrac{4\\pi}{3}} \\cdot \\tfrac{1}{\\sqrt{4\\pi}} \\cdot \\sqrt{\\tfrac{3}{4\\pi}} \\cdot 2\\pi \\cdot \\tfrac{2}{3} = \\tfrac{1}{\\sqrt{3}} = 0.57735027',
          explanation: 'Every prefactor cancels until only 1/√3 survives; the Simpson census confirms 0.57735027. The s-to-p channel is alive with computable strength.',
        },
        {
          label: 'The s-to-d sandwich',
          formula: '\\int_{-1}^{1} u\\,(3u^2 - 1)\\, du = 0 \\;\\Rightarrow\\; \\langle Y_{00}|\\cos\\theta|Y_{20}\\rangle = 0',
          explanation: 'The same odd cubic that killed the p-against-d witness kills s-to-d: the operator moves l by one rung, and s to d asks it to jump two.',
        },
        {
          label: 'The rule',
          explanation: 'A transition lives only where the sandwich is nonzero: Δl = ±1 exactly. The engine’s Simpson witnesses — 0.57735027 and 0 — are the pinned selection register.',
        },
      ],
      result: 's→p alive at 1/√3 = 0.57735027; s→d dead at 0 — the angular face of the Δl = ±1 selection rule, computed from zero.',
    },
    {
      kind: 'equation',
      latex: '\\langle Y_{00}|\\cos\\theta|Y_{10}\\rangle = \\frac{1}{\\sqrt{3}}, \\qquad \\langle Y_{00}|\\cos\\theta|Y_{20}\\rangle = 0',
      note: 'the selection witnesses: s → p alive at 0.57735027, s → d dead at 0 — Δl = ±1.',
    },
    {
      kind: 'example',
      title: 'Illustration: the 54.7356° cone arithmetic',
      steps: [
        'Sol. Split: the condition, the cosine, the angle, the echo.',
        'The condition: the d_z² wave vanishes where 3cos²θ − 1 = 0, so cos θ = ±1/√3 = ±0.57735.',
        'Take the positive root: θ = arccos(0.57735) = 54.7356° — one cone of directions, 54.7356° from +z, girdling the north lobe.',
        'Take the negative root: θ = arccos(−0.57735) = 125.2644° — the mirror cone, 54.7356° from −z, girdling the south lobe.',
        'The echo: lesson 4.4 met the same number as the spin tilt, where cos α = 0.5/0.86602540 = 0.57735; here it returns as the cone half-angle of d_z². One 1/√3, two jobs.',
      ],
      answer: 'cones at θ = 54.7356° and 125.2644° — cos θ = ±1/√3 = ±0.57735, the magic angle twice over.',
    },

    /* ---------------------------------------------------------------- */
    /* 6 — Shapes to Bonds: The Doorway                                  */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Shapes to Bonds: The Doorway' },
    {
      kind: 'para',
      text: 'Now cash the shapes in. A lobe is a direction, so an atom wearing three p orbitals offers three bonding directions along three perpendicular axes — bonds at 90.00° to one another. Chemistry’s most famous molecule disagrees. Methane bonds four hydrogens to one carbon at the tetrahedral angle: arccos(−1/3) = 109.4712°, quoted 109.5°. Between the p-lobe census and the methane register stands a shortfall of 109.4712° − 90.00° = 19.4712°, quoted 19.5° — and no arrangement of pure p lobes can close it. That number is the pre-hybridization problem, stated honestly with the register’s own figures.',
    },
    {
      kind: 'para',
      text: 'The repair is chapter 6’s business, and its raw material is this lesson’s shelf. Linear combinations of atomic orbitals — LCAO — mix the round s wave with the three p dumbbells to build four equivalent sp³ lobes reopened to 109.5°; mix s with two p for sp² at 120°; s with one p for sp at 180°. Every hybrid is a recipe whose ingredients are Y₀₀ and the p family of Figure F2 — the angular waves are not decoration but the stock from which directional bonds are cooked.',
    },
    {
      kind: 'para',
      text: 'The d shapes buy the transition-metal geometries: four petals at 45° between the axes (d_xy) or on the axes (d_x²−y²) is the raw geometry of square-planar and octahedral fields, and the d_z² lobes-plus-belt supplies the axial reach those complexes use. Above them, the f family — seven members, 2 × 3 + 1 — is named for the lanthanides, the row where f orbitals take their turn filling; seven is the deepest angular census chemistry routinely touches. The shape vocabulary in one breath: s a sphere; p two lobes and a plane; d four petals or lobes-plus-belt; f seven.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Priced here, verbatim',
      text: 'GATE CY 2026, Section-1 ‘Structure’, prices: ‘Rotational motion: Angular momentum operators, Rigid rotor. Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function. Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.’ The ‘atomic orbitals’ clause is this lesson — shapes, nodes and phases are its daily bread. CSIR-NET chemical sciences prices: ‘exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.’ — ‘shapes of atomic orbitals’ is priced HERE, in the node counts and cone angles above. NEET-UG and JEE Main atomic-structure items drill shape-and-node one-liners: given (l, m), name the shape and count the nodes. Exam-style, never past-paper: know 0.48860251, 0.31539157, 54.7356° and 2/√6 = 0.8165 cold.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The shapes are the periodic table',
      text: 'The s, p, d, f blocks of the periodic table are this lesson’s census drawn in cells. An element’s block names which angular wave its outer electron occupies: the s block two columns wide because one sphere holds two spins; the p block six wide because three dumbbells hold six; the d block ten for five petals; the f block fourteen for seven. The angular census 1, 3, 5, 7 — doubled by lesson 4.4’s spin — is the floor plan of chemistry itself. That is why this lesson, not the radial one, is the doorway.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Where the letters s, p, d, f came from',
      text: 'The letters are fossils of nineteenth-century spectroscopy: lines were classed sharp, principal, diffuse and fundamental long before quantum mechanics, and each series turned out to be fed by transitions from l = 0, 1, 2, 3 orbitals respectively. The labels outlived their theory. The g family (l = 4, nine members) exists too and even appears in superheavy elements — the alphabet simply stopped being needed for the visible periodic table.',
    },
    {
      kind: 'formula',
      name: 'Y₀₀ — the constant sphere',
      latex: 'Y_{00} = \\frac{1}{\\sqrt{4\\pi}}',
      note: '0.28209479 in every direction; no nodes, no phases to color.',
    },
    {
      kind: 'formula',
      name: 'Y₁₀ — the p_z angular wave',
      latex: 'Y_{10} = \\sqrt{\\frac{3}{4\\pi}}\\,\\cos\\theta',
      note: 'prefactor 0.48860251; maximum on the ±z axis, single nodal plane at θ = 90°.',
    },
    {
      kind: 'formula',
      name: 'The real-d prefactor',
      latex: '\\sqrt{\\frac{15}{16\\pi}} = 0.54627422',
      note: 'fronts d_xy, d_xz, d_yz and d_x²−y²; d_z² carries the smaller √(5/16π) = 0.31539157.',
    },
    {
      kind: 'formula',
      name: 'The d_z² cone condition',
      latex: '3\\cos^2\\theta - 1 = 0',
      note: 'cos θ = ±1/√3 gives the nodal cones at 54.7356° and 125.2644° — the magic-angle pair.',
    },
    {
      kind: 'formula',
      name: 'The vector tilt law',
      latex: '\\cos\\alpha = \\frac{m}{\\sqrt{l(l+1)}}',
      note: 'l = 2: 35.2644°, 65.9052°, 90.00° — and never vertical, since 2/√6 = 0.8165 < 1.',
    },
    {
      kind: 'formula',
      name: 'The s → p selection witness',
      latex: '\\langle Y_{00}|\\cos\\theta|Y_{10}\\rangle = \\frac{1}{\\sqrt{3}}',
      note: '0.57735027 — the transition lives; the s → d witness is 0 and the transition dies.',
    },
    {
      kind: 'para',
      text: 'One shelf, drawn end to end. The angular half of the atom is a countable zoo — 1, 3, 5, 7 harmonics — whose members carry exact prefactors (0.28209479, 0.48860251, 0.34549415, 0.31539157, 0.54627422), exact nodes under the l-node law, and exact phases that density plots erase but bonds consume. The polar plot turned each member into a picture; the Simpson census turned the pictures back into numbers; the vector fan and the selection witnesses tied the pictures to what light and magnets actually do. Chapter 6 will cook these shapes into hybrids; the periodic table has been wearing them all along. Every number in this lesson was recomputed by the engine before you read it — the register is the lesson’s warranty.',

    },

    
    {
      kind: 'para',
      text: 'One more illustration ties the geometry back to the algebra, and then the shelf faces its readers: a quiz for the pace check and fifteen graded exercises for the grind. Both quote only numbers the engine recomputed — the register is the warranty, and every distractor is priced honestly against it.',
    },
    {
      kind: 'example',
      title: 'Illustration: the vector fan of the l = 2 family',
      steps: [
        'Sol. Split: the magnitude, the three projections, the never-vertical verdict.',
        'The magnitude: |L| = √(l(l+1)) ħ = √6 ħ = 2.449490 ħ — the fan fixes five m values against one length.',
        'Take m = ±2: cos α = 2/√6 = 0.81649658, so α = arccos(0.81649658) = 35.2644°.',
        'Take m = ±1: cos α = 1/√6 = 0.40824829, so α = 65.9052°; take m = 0: cos α = 0, so α = 90.00° — the vector lies in the equatorial plane.',
        'Hence the never-vertical honesty: the steepest tilt is 35.2644°, since 2/√6 = 0.8165 < 1 — the vector can never point along +z, and the same arithmetic echoes at l = 3, where m_max/|L| = 3/√12 = 0.866025.',
      ],
      answer: 'tilts 35.2644°, 65.9052°, 90.00° for m = ±2, ±1, 0 — none vertical, because m/√(l(l+1)) = 0.8165 < 1.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself on the angular shelf',
      items: [
        {
          q: 'How many distinct members does the d shelf of spherical harmonics carry?',
          options: ['5 — the census 2l + 1 at l = 2', '3 — one per Cartesian axis', '7 — seven for the f block', '2 — the two lobes of one dumbbell', '1 — the sphere itself'],
          answer: 0,
          explain: 'The angular census is 2l + 1 members per l: l = 2 gives 5 (d_z² plus the four real four-leaf forms). 3 belongs to p, 7 to f, and counting lobes confuses a shape detail with the harmonic count.',
        },
        {
          q: 'Where do the nodal cones of d_z² sit?',
          options: ['at θ = 45.00° only', 'at θ = 90.00°, the xy-plane', 'at θ = 54.7356° and 125.2644°, since cos θ = ±1/√3', 'nowhere — d_z² has no angular nodes', 'at 109.4712° — the tetrahedral angle'],
          answer: 2,
          explain: 'The cone condition 3cos²θ − 1 = 0 gives cos θ = ±0.57735, hence 54.7356° and its mirror 125.2644°. 45° is the l = 1, m = 1 tilt; 90° is the p_z nodal plane; two cones DO exist here.',
        },
        {
          q: 'The amplitude |Y₁₀| reaches its maximum 0.48860251 at which directions?',
          options: ['θ = 90° — the equator', 'θ = 45° — halfway up', 'uniformly — |Y₁₀| is constant on the sphere', 'the amplitude carries no maximum at all', 'θ = 0° and 180° — straight along ±z'],
          answer: 4,
          explain: 'Y₁₀ = 0.48860251 cos θ peaks in magnitude on the ±z axis and dies on the equator. The constant-on-the-sphere member is Y₀₀ = 0.28209479, and θ = 45° gives cos 45° = 0.7071 of the maximum.',
        },
        {
          q: 'The selection witness ⟨Y₀₀|cos θ|Y₁₀⟩ equals 1/√3 = 0.57735027. What is ⟨Y₀₀|cos θ|Y₂₀⟩, and what does it price?',
          options: ['also 0.57735027 — every s → higher transition lives', '1/√6 = 0.40824829 — the d channel is weaker but open', '−0.57735027 — the sign flips for d', '0 — the s → d channel dies, pricing the Δl = ±1 rule', '2/√6 = 0.81649658 — a partial channel'],
          answer: 3,
          explain: 'The integral carries cos θ times Y₂₀ ∝ 3cos²θ − 1 against the constant Y₀₀: an odd integrand over a symmetric sphere, exactly zero (the Simpson census confirms −1e-16). The Δl = ±1 rule is the dipole selection rule; the s → d line does not exist.',
        },
        {
          q: 'For l = 2, the m = ±2 member of the vector fan tilts by what angle from +z?',
          options: ['90.00°', '54.7356°', '35.2644°', '65.9052°', '0.00° — the vector lies on +z'],
          answer: 2,
          explain: 'cos α = m/√(l(l+1)) = 2/√6 = 0.81649658 → α = 35.2644°. The 54.7356° value belongs to the d_z² cones and to the m = ±2 member of the l = 3 fan (2/√12); 65.9052° is the m = ±1 tilt here.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises on the angular wave function',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Count the angular nodes of the p_z harmonic Y₁₀ and name the surface where they sit.',
              solution: [
                'Sol. Count first, then locate.',
                'The angular-node law gives l nodes per harmonic; l = 1 here, so exactly one.',
                'Locate: Y₁₀ ∝ cos θ vanishes where cos θ = 0, i.e. θ = 90° — the whole xy-plane.',
                'Hence the node is one plane through the nucleus, and the phase flips across it.',
              ],
              answer: '1 angular node — the xy-plane at θ = 90°.',
            },
            {
              q: 'How many distinct s harmonics exist across all shells, and what is its value?',
              solution: [
                'Sol. The census answers instantly.',
                'For l = 0 the census 2l + 1 = 1 — exactly one s harmonic per shell, always the same angular shape.',
                'That member is Y₀₀ = 1/√(4π) = 0.28209479, a constant on the sphere.',
                'Hence every s orbital is spherical; only the radial part changes from shell to shell.',
              ],
              answer: 'exactly one per shell — Y₀₀ = 0.28209479, constant on the sphere.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Evaluate the amplitude |Y₁₀(45°)| and compare it with the maximum.',
              solution: [
                'Sol. Multiply the prefactor by the cosine.',
                'Y₁₀ = 0.48860251 cos θ; at θ = 45°, cos 45° = 0.70710678.',
                'So |Y₁₀(45°)| = 0.48860251 × 0.70710678 = 0.34549415.',
                'Hence the halfway angle carries 70.71% of the polar maximum — the density carries 50%.',
              ],
              answer: '0.34549415 — exactly the Y₁±1 prefactor, at 70.71% of the maximum amplitude.',
            },
            {
              q: 'Where does |Y₁±1|² peak, and what is the peak value of the density prefactor?',
              solution: [
                'Sol. Square the pair, then maximise.',
                '|Y₁±1|² = (3/8π) sin²θ = 0.119366 sin²θ.',
                'sin²θ is maximal at θ = 90°, the equator.',
                'Hence the m = ±1 density is a torus about z, peaking at 0.119366 on the equator and empty at the poles.',
              ],
              answer: 'peak at θ = 90° with prefactor 0.119366 — the donut, not a dumbbell.',
            },
            {
              q: 'At which azimuth φ do the d_xy lobes reach their maximum, and why?',
              solution: [
                'Sol. Read the φ factor alone.',
                'd_xy ∝ sin²θ sin φ cos φ = ½ sin²θ sin 2φ; the θ factor is fixed away from the axes.',
                'sin 2φ is maximal at 2φ = 90°, i.e. φ = 45° (and again at 135°, 225°, 315°).',
                'Hence the four lobes point along the diagonals between the x and y axes, and the xz/yz planes are the nodes.',
              ],
              answer: 'φ = 45° (and the three diagonal repeats) — the lobes sit between the axes, never on them.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Derive the d_z² nodal cones from the wave and quote both angles.',
              solution: [
                'Sol. Set the wave to zero and solve.',
                'Y₂₀ ∝ 3cos²θ − 1; the node condition is 3cos²θ − 1 = 0.',
                'So cos θ = ±1/√3 = ±0.57735.',
                'Hence θ = arccos(0.57735) = 54.7356° and θ = arccos(−0.57735) = 125.2644° — two cones girdling the two lobes.',
              ],
              answer: 'cones at 54.7356° and 125.2644° — the cos θ = ±1/√3 pair.',
            },
            {
              q: 'Compute Y₂₀ at the pole (θ = 0) and on the belt (θ = 90°), then their ratio.',
              solution: [
                'Sol. Evaluate the polynomial at the two stations.',
                'At θ = 0: 3cos²θ − 1 = 2, so Y₂₀ = 2 × 0.31539157 = 0.63078313.',
                'At θ = 90°: 3cos²θ − 1 = −1, so Y₂₀ = −0.31539157.',
                'Hence the belt-to-lobe ratio is −0.31539157/0.63078313 = −0.5 exactly — the belt carries half the lobe amplitude in the opposite phase.',
              ],
              answer: 'lobe 0.63078313, belt −0.31539157, ratio −0.5 exactly.',
              figures: [
                {
                  caption: 'The d_z² ledger: the polar lobe at 0.63078313, the equatorial belt at −0.31539157, the ratio −0.5 exact.',
                  svg: `<svg viewBox="0 0 560 250" width="100%" role="img" aria-label="The d z-squared lobe and belt amplitude ledger with ratio minus one half" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="250" fill="#ffffff"/><line x1="70" y1="125" x2="500" y2="125" stroke="#65a30d" stroke-width="1.4"/><rect x="120" y="35" width="90" height="90" fill="#16a34a" fill-opacity="0.85"/><text x="165" y="27" font-size="12" fill="#166534" text-anchor="middle">lobe 0.63078313</text><rect x="330" y="125" width="90" height="45" fill="#ea580c" fill-opacity="0.85"/><text x="375" y="188" font-size="12" fill="#0f766e" text-anchor="middle">belt −0.31539157</text><line x1="210" y1="80" x2="330" y2="140" stroke="#d97706" stroke-width="2"/><text x="270" y="98" font-size="12.5" fill="#d97706">ratio −0.5 exactly</text><text x="24" y="232" font-size="11.5" fill="#65a30d">Y₂₀ reads 3cos²θ − 1: +2·pref at the poles, −pref at the equator; pref = 0.31539157</text></svg>`,
                },
              ],
            },
            {
              q: 'For l = 2 compute all three distinct tilt angles of the angular-momentum vector.',
              solution: [
                'Sol. Apply the tilt law m over the square root.',
                '|L| = √6 ħ = 2.449490 ħ; cos α = m/√6.',
                'm = ±2: α = arccos(0.81649658) = 35.2644°; m = ±1: α = arccos(0.40824829) = 65.9052°; m = 0: α = 90.00°.',
                'Hence the fan has three tilts and none is vertical.',
              ],
              answer: '35.2644°, 65.9052°, 90.00° — the l = 2 fan.',
              figures: [
                {
                  caption: 'The l = 2 tilt fan drawn to scale: three mirrored cone pairs at 35.2644°, 65.9052° and 90.00° from +z.',
                  svg: `<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="The l equals 2 vector tilt fan at 35.2644, 65.9052 and 90 degrees" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="300" fill="#ffffff"/><line x1="280" y1="270" x2="280" y2="30" stroke="#16a34a" stroke-width="2.2"/><text x="288" y="42" font-size="12" fill="#166534">+z</text><line x1="280" y1="270" x2="378.1" y2="131.2" stroke="#16a34a" stroke-width="2.4"/><line x1="280" y1="270" x2="181.9" y2="131.2" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.65"/><text x="384.1" y="135.2" font-size="11.5" fill="#16a34a">m = ±2 → 35.2644°</text><line x1="280" y1="270" x2="435.2" y2="200.6" stroke="#0d9488" stroke-width="2.4"/><line x1="280" y1="270" x2="124.8" y2="200.6" stroke="#0d9488" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.65"/><text x="441.2" y="204.6" font-size="11.5" fill="#0d9488">m = ±1 → 65.9052°</text><line x1="280" y1="270" x2="450.0" y2="270.0" stroke="#d97706" stroke-width="2.4"/><line x1="280" y1="270" x2="110.0" y2="270.0" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.65"/><text x="456.0" y="274.0" font-size="11.5" fill="#d97706">m = 0 → 90.00°</text><text x="24" y="284" font-size="11.5" fill="#65a30d">|L| = √6 ħ = 2.449490 ħ; dashed: the mirrored cone of each tilt</text></svg>`,
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Verify numerically that ⟨Y₁₀|Y₂₀⟩ = 0, and say which polynomial property makes it so.',
              solution: [
                'Sol. Set up the overlap and weigh the symmetry.',
                'The overlap carries Y₁₀Y₂₀ ∝ cos θ (3cos²θ − 1) against sin θ dθ from 0 to π.',
                'Substitute u = cos θ: the integral becomes ∫₋₁¹ u(3u² − 1) du — an odd polynomial over a symmetric interval.',
                'Every term integrates to zero (the Simpson census gives −9.0e−17), and the property is general: Legendre polynomials of different degree are orthogonal.',
                'Hence the p and d harmonics never mix under L² — the quantum numbers label disjoint shelves.',
              ],
              answer: '0 to machine precision — P₁ and P₂ are orthogonal on [−1, 1].',
            },
            {
              q: 'Prove the belt-to-lobe ratio of d_z² is −1/2 without any prefactor arithmetic.',
              solution: [
                'Sol. The prefactor cancels by construction.',
                'The shape factor is f(θ) = 3cos²θ − 1, shared by lobe and belt.',
                'At the pole f = 3 − 1 = 2; on the belt f = 0 − 1 = −1.',
                'Hence the ratio is −1/2 regardless of the prefactor √(5/16π) = 0.31539157 — the shape alone fixes it.',
              ],
              answer: '−1/2 — prefactor-free, from 3cos²θ − 1 alone.',
              figures: [
                {
                  caption: 'The same ledger, prefactor-free: f = 2 at the pole against f = −1 on the belt, ratio −1/2.',
                  svg: `<svg viewBox="0 0 560 250" width="100%" role="img" aria-label="The d z-squared lobe and belt amplitude ledger with ratio minus one half" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="250" fill="#ffffff"/><line x1="70" y1="125" x2="500" y2="125" stroke="#65a30d" stroke-width="1.4"/><rect x="120" y="35" width="90" height="90" fill="#16a34a" fill-opacity="0.85"/><text x="165" y="27" font-size="12" fill="#166534" text-anchor="middle">lobe 0.63078313</text><rect x="330" y="125" width="90" height="45" fill="#ea580c" fill-opacity="0.85"/><text x="375" y="188" font-size="12" fill="#0f766e" text-anchor="middle">belt −0.31539157</text><line x1="210" y1="80" x2="330" y2="140" stroke="#d97706" stroke-width="2"/><text x="270" y="98" font-size="12.5" fill="#d97706">ratio −0.5 exactly</text><text x="24" y="232" font-size="11.5" fill="#65a30d">Y₂₀ reads 3cos²θ − 1: +2·pref at the poles, −pref at the equator; pref = 0.31539157</text></svg>`,
                },
              ],
            },
            {
              q: 'The dipole operator carries one factor of cos θ. Explain, with the computed witnesses, why the s → p line lives and the s → d line dies.',
              solution: [
                'Sol. One angular power changes the Legendre degree by exactly one.',
                'The witness ⟨Y₀₀|cos θ|Y₁₀⟩ = 1/√3 = 0.57735027 survives: cos θ × P₁ has a P₀ component.',
                'The witness ⟨Y₀₀|cos θ|Y₂₀⟩ = 0 dies: cos θ × P₂ contains only P₁ and P₃, no P₀.',
                'Hence Δl = ±1 — the selection rule the emission ladder of lesson 4.2 already obeyed.',
              ],
              answer: '0.57735027 vs 0 — Δl = ±1, priced by two integrals.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Methane bonds at 109.4712°. Two p lobes at 90° cannot deliver that. Price the shortfall and name the remedy the chapter arc is building.',
              solution: [
                'Sol. Measure the gap, then name the fix.',
                'The tetrahedral angle is arccos(−1/3) = 109.4712°; the raw p-lobe angle is 90.00°.',
                'The shortfall is 109.4712° − 90.00° = 19.4712° — nearly twenty degrees of geometry no unmodified p set can supply.',
                'The remedy is mixing: s + p hybrids point four ways at once (ch.6 builds the LCAO machinery; ch.7 the symmetry that organises it).',
                'Hence the shapes of this lesson are the raw stock, not the final bonds.',
              ],
              answer: '19.4712° short — the hybridization doorway ch.6 opens.',
            },
            {
              q: 'For l = 3 list the distinct vector tilts and locate the magic-angle echo.',
              solution: [
                'Sol. Walk m from 3 down to 0 against |L| = √12.',
                'cos α = m/√12 = m/3.464102; m = ±3: α = 29.9264°; m = ±2: α = arccos(0.57735) = 54.7356°; m = ±1: α = 73.2243°; m = 0: α = 90.00°.',
                'The m = ±2 member lands exactly on 1/√3 — the same 54.7356° the d_z² cones and the spin tilt already returned.',
                'Hence four distinct tilts, the steepest ratio 3/√12 = 0.866025 — never vertical.',
              ],
              answer: '29.9264°, 54.7356°, 73.2243°, 90.00° — the echo lives at m = ±2.',
              figures: [
                {
                  caption: 'The l = 3 fan: four tilt pairs, with the m = ±2 member echoing 54.7356° and the ceiling ratio 3/√12 = 0.866025.',
                  svg: `<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="The l equals 3 tilt fan with the m equals 2 member echoing 54.7356 degrees" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="300" fill="#ffffff"/><line x1="280" y1="270" x2="280" y2="30" stroke="#16a34a" stroke-width="2.2"/><text x="288" y="42" font-size="12" fill="#166534">+z</text><line x1="280" y1="270" x2="364.8" y2="122.7" stroke="#16a34a" stroke-width="2.4"/><text x="370.8" y="126.7" font-size="11.5" fill="#16a34a">m = ±3 → 29.9264°</text><line x1="280" y1="270" x2="418.8" y2="171.9" stroke="#ea580c" stroke-width="2.4"/><text x="424.8" y="175.9" font-size="11.5" fill="#ea580c">m = ±2 → 54.7356°</text><line x1="280" y1="270" x2="442.8" y2="220.9" stroke="#0d9488" stroke-width="2.4"/><text x="448.8" y="224.9" font-size="11.5" fill="#0d9488">m = ±1 → 73.2243°</text><line x1="280" y1="270" x2="450.0" y2="270.0" stroke="#d97706" stroke-width="2.4"/><text x="456.0" y="274.0" font-size="11.5" fill="#d97706">m = 0 → 90.00°</text><text x="24" y="284" font-size="11.5" fill="#65a30d">cos α = m/√12; the m = ±2 member echoes the magic angle 54.7356°; 3/√12 = 0.866025</text></svg>`,
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Show that ⟨Y_lm|cos θ|Y_l′m⟩ vanishes unless l′ = l ± 1, using the Legendre recurrence, and verify the two witnesses numerically.',
              solution: [
                'Sol. The recurrence is the whole proof.',
                'cos θ P_l(u) obeys (l + 1)P_{l+1}(u) + l P_{l−1}(u) = (2l + 1) u P_l(u) — one factor of cos θ moves the degree by exactly one.',
                'So ⟨P_l|cos θ|P_{l′}⟩ = 0 unless l′ = l ± 1; orthogonality kills every other pair.',
                'Witness 1: ⟨Y₀₀|cos θ|Y₁₀⟩ = 1/√3 = 0.57735027 — the l′ = l + 1 channel, alive.',
                'Witness 2: ⟨Y₀₀|cos θ|Y₂₀⟩ = 0 to 1e−16 — two steps away, dead.',
                'Hence the dipole ladder climbs one rung at a time, and the emission lines of lesson 4.2 are exactly the allowed rungs.',
              ],
              answer: 'the recurrence allows only Δl = ±1: 0.57735027 lives, 0 dies.',
            },
            {
              q: 'Build the five real d functions from the complex Y₂m shelf and give the nodal surfaces of each member.',
              solution: [
                'Sol. Mix pairs, then read the zeros.',
                'The complex shelf carries m = −2..2; the real basis mixes ± pairs: cos 2φ and sin 2φ from m = ±2, cos φ and sin φ from m = ±1, and Y₂₀ alone.',
                'The five members: d_z² (lobes + belt), d_xz, d_yz, d_xy, d_x²−y², all with prefactor 0.54627422 except d_z² at 0.31539157.',
                'Nodes: d_z² has the two cones at 54.7356°/125.2644°; d_xz has the xy and yz planes; d_yz the xy and xz planes; d_xy the xz and yz planes; d_x²−y² the two diagonal planes at 45° to x.',
                'Hence every d member carries exactly l = 2 angular nodes — the node law closes the shelf.',
              ],
              answer: 'five real members, two nodes each — cones for d_z², plane pairs for the rest.',
            },
          ],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The register, named',
      text: 'Every number this lesson quotes is pinned in the engine as e46_Y00 = 0.28209479, e46_Y10 = 0.48860251, e46_Y1pm = 0.34549415, e46_Y20 = 0.31539157, e46_Y2pref = 0.54627422, e46_dz2_cone = 54.7356, e46_dz2_cone2 = 125.2644, e46_dz2_max = 0.63078313, e46_dz2_belt = −0.31539157, e46_ang_l2m2 = 35.2644, e46_ang_l2m1 = 65.9052, e46_mmax_l3 = 0.866025 and e46_sel_00_10 = 0.57735027 — recomputed before the prose was written, and quoted nowhere the engine has not certified.',
    },
    {
      kind: 'para',
      text: 'The shelf is closed, and the chapter with it: six lessons that walked the hydrogen atom from the separation ansatz to the shapes chemists draw on every whiteboard. The angular half contributed the vocabulary — s sphere, p dumbbell, d zoo — but every vocabulary word arrived with a number attached: prefactors 0.28209479 to 0.54627422, cones at 54.7356°, fans at 35.2644° and 65.9052°, a selection witness at 0.57735027 against a dead channel at 0. What the atom looks like is now a solved census; what many atoms do with it is the next chapter\'s business, and the doorway — the 19.4712° methane shortfall — is already framed.',
    },

/* --- BLOCKS GROWTH MARKER: content grows above this line --- */
  ],
}

/* ==================================================================
 * the chapter export — quantum-chemistry ch.4, COMPLETE 6-of-6
 * ================================================================== */

export const chapter4: Chapter = {
  number: 4,
  slug: 'hydrogen-orbitals',
  title: 'The Hydrogen Atom\u2019s Orbitals',
  summary:
    'The spherical separation solved for the atom, complete in six seats: the reduced-mass craft with the exotic two-body ladders (positronium 6.802847 eV, the H\u2013D doublet at 1.786 \u00c5, the muonic atom at 2528.5 eV); the orbital census \u2014 the three quantum numbers, the n\u00b2/2n\u00b2 state counts, the reduced energy ladder 13.598287/3.399572/1.510921/0.849893 eV, the photon lines Lyman-\u03b1 121.5684 nm and H-\u03b1 656.4696 nm, the Z\u00b2 hydrogen-like ladder (He\u207a 54.422772 eV at 30.376 nm), the \u0394l = \u00b1 selection rule priced at 0.57735027 versus 0, and the Boltzmann honesty 4.037\u00d710\u207b\u00b9\u2077\u00b3; the node arithmetic \u2014 the ten-row census, the 3s roots 1.901924a/7.098076a, the \u27e8r\u27e9 ladder, the virial split \u221227.211386/+13.605693 eV, and the spherical-cap witnesses 0.32332358/0.43857311/0.23810331; the spin register \u2014 Stern-Gerlach\u2019s two spots, the Larmor 28.024951 GHz, the Zeeman triplet and the fine-structure 45.283 \u00b5eV doublet; the radial functions normalized and read; and the angular plots \u2014 the s/p/d shapes with their exact prefactors, the d_z\u00b2 cones at 54.7356\u00b0, and the 19.4712\u00b0 methane shortfall priced to the hybridization door. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonQchemA, lessonQchemB, lessonQchemC, lessonQchemD, lessonQchemE, lessonQchemF],
}
