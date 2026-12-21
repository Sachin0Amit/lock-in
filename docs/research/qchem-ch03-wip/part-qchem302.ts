import type { Lesson } from '../../../src/data/library/types'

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
  txtK(253, 116, '5 cells', 13, cK.red, 'start', 'bold'),
  txtK(253, 134, '= 5.71 eV', 12, cK.red, 'start'),
  txtK(253, 152, '217 nm observed', 11.5, cK.amber, 'start'),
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
  txtK(462, 34, 'LUMO n = 4', 11, cK.red, 'middle', 'bold'),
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
  txtK(30, 40, 'λ (nm)', 12, cK.greenInk, 'start'),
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
