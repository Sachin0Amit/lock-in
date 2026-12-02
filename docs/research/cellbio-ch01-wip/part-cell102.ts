import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell102.ts — part file for CELL-BIOLOGY lesson 1.2
 * "Resolution against Magnification" (EXAM-GAP LANE RUN 3, seat cell102,
 * task 3-b, third attempt).
 *
 * The lesson: the compound microscope's anatomy, the magnification product,
 * why magnification alone is empty, the diffraction limit (Abbe + Rayleigh,
 * the ~200 nm wall), the staining/contrast register (H&E, Gram 1884, Giemsa,
 * phase contrast 1953, DIC, fluorescence + GFP 2008, confocal), and how
 * SIM/STED/PALM/STORM broke the wall (Nobel 2014) to 20–100 nm.
 *
 * Pinned numbers re-checked by seat census; palette vivid warm table only;
 * helpers prefixed cell1B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c12 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / merged verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators, discs
  faint: '#5eead4', // faint dots, secondary fills
  white: '#ffffff',
  paper: '#fffdf5',
}
const f12 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell1B SVG helpers (plain text only inside <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"> — no $, no TeX;   */
/* ranges use en dash, minus would be U+2212, strokes >= 1.2)          */
/* ------------------------------------------------------------------ */
const r1B = (v: number): number => Math.round(v * 10) / 10

const cell1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c12.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f12}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c12.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1BDot = (x: number, y: number, color = c12.ink, r = 3.4): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${color}"/>`

const cell1BRing = (x: number, y: number, r: number, stroke: string, w = 1.6, fill = 'none'): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1BBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1BPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1B(x)},${r1B(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell1BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c12.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell1BLine(x1, y1, x2, y2, color, w, dash) + cell1BHead(x2, y2, a, color, 8.5)
}

const cell1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — compound microscope anatomy with the ray path                  */
/* ------------------------------------------------------------------ */
const cell1BFig1 = (): string => {
  const parts: string[] = []
  /* light path, bottom to top (amber rays) */
  parts.push(cell1BLine(455, 540, 430, 398, c12.amber, 2.2))
  parts.push(cell1BLine(525, 540, 550, 398, c12.amber, 2.2))
  parts.push(cell1BLine(490, 540, 490, 400, c12.amber, 2.2))
  parts.push(cell1BLine(430, 392, 484, 424, c12.amber, 2.2))
  parts.push(cell1BLine(550, 392, 496, 424, c12.amber, 2.2))
  parts.push(cell1BLine(490, 422, 434, 338, c12.amber, 2.2))
  parts.push(cell1BLine(490, 422, 546, 338, c12.amber, 2.2))
  parts.push(cell1BLine(434, 334, 466, 164, c12.amber, 2.2))
  parts.push(cell1BLine(546, 334, 514, 164, c12.amber, 2.2))
  parts.push(cell1BLine(466, 160, 482, 88, c12.amber, 2.2))
  parts.push(cell1BLine(514, 160, 498, 88, c12.amber, 2.2))
  parts.push(cell1BArrow(490, 78, 490, 38, c12.orange, 2.6))
  parts.push(cell1BTxt(503, 44, 'to the eye', 11.5, c12.orange, 'start', '700'))
  /* eyepiece */
  parts.push(cell1BRect(455, 80, 70, 78, c12.white, c12.ink, 2.4))
  parts.push(cell1BLine(467, 104, 513, 104, c12.teal, 2.2))
  parts.push(cell1BLine(472, 138, 508, 138, c12.teal, 2.2))
  parts.push(cell1BTxt(545, 96, 'eyepiece — 10× magnification', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(545, 116, 'the lens you look through', 11, c12.tealInk, 'start', '600'))
  /* body tube */
  parts.push(cell1BLine(462, 162, 462, 298, c12.amber, 2.2))
  parts.push(cell1BLine(518, 162, 518, 298, c12.amber, 2.2))
  parts.push(cell1BTxt(430, 232, 'body tube', 12, c12.ink, 'end', '700'))
  /* nosepiece + objective */
  parts.push(cell1BRect(452, 300, 76, 26, c12.panel, c12.orange, 2))
  parts.push(cell1BEll())
  parts.push(cell1BTxt(560, 314, 'objectives: 4× · 10× · 40× · 100×', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(560, 334, '(the 100× works through oil)', 11, c12.tealInk, 'start', '600'))
  /* stage + specimen */
  parts.push(cell1BBlock(310, 436, 360, 14, c12.paper, c12.ink, 2))
  parts.push(cell1BBlock(474, 424, 32, 9, c12.orange, c12.orange, 1.4))
  parts.push(cell1BTxt(296, 450, 'stage', 12, c12.ink, 'end', '700'))
  parts.push(cell1BTxt(600, 430, 'specimen', 12, c12.orange, 'start', '700'))
  /* condenser */
  parts.push(cell1BTxt(398, 396, 'condenser — focuses the light cone', 12, c12.tealInk, 'end', '700'))
  /* illuminator */
  parts.push(cell1BRect(420, 540, 140, 50, c12.panel2, c12.amber, 2.2))
  parts.push(cell1BTxt(490, 570, 'illuminator', 12.5, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(490, 624, 'light path: illuminator → condenser → specimen → objective → eyepiece', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(980, 640, 'Compound microscope anatomy: illuminator, condenser, stage with specimen, objective turret, body tube and eyepiece, with the amber ray path climbing the optical axis', parts)
}

/* ellipse used only by F1 (condenser + objective lenses) */
function cell1BEll(): string {
  const a = `<ellipse cx="490" cy="392" rx="64" ry="12" fill="${'#ffffff'}" stroke="${'#0d9488'}" stroke-width="2"/>`
  const b = `<ellipse cx="490" cy="340" rx="60" ry="13" fill="${'#ffffff'}" stroke="${'#ea580c'}" stroke-width="2"/>`
  return a + b
}

/* ------------------------------------------------------------------ */
/* F2 — Airy discs: resolved pair versus merged pair                   */
/* ------------------------------------------------------------------ */
const cell1BFig2 = (): string => {
  const parts: string[] = []
  /* left panel: resolved */
  parts.push(cell1BTxt(255, 56, 'resolved — two Airy discs, a dip between them', 12.5, c12.tealInk, 'middle', '700'))
  for (const cx of [210, 300]) {
    parts.push(cell1BRing(cx, 200, 44, c12.sep, 1.6))
    parts.push(cell1BRing(cx, 200, 34, c12.amber, 1.6))
    parts.push(cell1BRing(cx, 200, 24, c12.orange, 2, c12.sep))
    parts.push(cell1BDot(cx, 200, c12.orange, 4))
  }
  parts.push(cell1BTxt(210, 272, 'point A', 11.5, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(300, 272, 'point B', 11.5, c12.ink, 'middle', '700'))
  parts.push(cell1BLine(120, 400, 400, 400, c12.ink, 1.8))
  parts.push(cell1BLine(120, 400, 120, 340, c12.ink, 1.8))
  parts.push(cell1BPath('M 130 395 C 170 395 185 350 210 350 C 235 350 243 384 255 384 C 267 384 275 350 300 350 C 325 350 340 395 380 395', c12.teal, 2.4))
  parts.push(cell1BTxt(260, 430, 'two peaks — the eye reads two objects', 11.5, c12.ink, 'middle', '600'))
  /* right panel: merged */
  parts.push(cell1BTxt(688, 56, 'merged — the discs overlap into one blob', 12.5, c12.red, 'middle', '700'))
  for (const cx of [670, 706]) {
    parts.push(cell1BRing(cx, 200, 34, c12.sep, 1.6))
    parts.push(cell1BRing(cx, 200, 24, c12.orange, 2, c12.sep))
    parts.push(cell1BDot(cx, 200, c12.orange, 4))
  }
  parts.push(cell1BTxt(688, 272, 'the two points print as one', 11.5, c12.red, 'middle', '700'))
  parts.push(cell1BLine(600, 400, 776, 400, c12.ink, 1.8))
  parts.push(cell1BLine(600, 400, 600, 340, c12.ink, 1.8))
  parts.push(cell1BPath('M 610 395 C 650 395 652 352 688 352 C 724 352 726 395 766 395', c12.teal, 2.4))
  parts.push(cell1BTxt(688, 430, 'one peak — one object perceived', 11.5, c12.ink, 'middle', '600'))
  parts.push(cell1BTxt(490, 462, 'Rayleigh: two points are just resolved when one peak sits on the first ring of the other', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(980, 470, 'Two Airy disc pairs: a resolved pair with two separated peaks and a dip, and a merged pair whose intensity profile shows a single hump', parts)
}

/* ------------------------------------------------------------------ */
/* F3 — numerical aperture cones: air versus oil                       */
/* ------------------------------------------------------------------ */
const cell1BFig3 = (): string => {
  const parts: string[] = []
  parts.push(cell1BTxt(480, 46, 'NA = n sin θ', 15, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(480, 72, 'the cone of light the lens can still catch grows with the refractive index n', 11.5, c12.teal, 'middle', '600'))
  /* left: dry objective in air */
  parts.push(cell1BPath('M 240 380 L 168 144 L 312 144 Z', c12.green, 2, '', c12.panel))
  parts.push(cell1BRect(150, 120, 180, 24, c12.white, c12.green, 2.4))
  parts.push(cell1BDot(240, 380, c12.orange, 5))
  parts.push(cell1BPath('M 268 348 Q 262 332 252 324', c12.amber, 1.6))
  parts.push(cell1BTxt(276, 352, 'θ', 13, c12.amber, 'start', '700'))
  parts.push(cell1BTxt(240, 430, 'air, n = 1.00 — narrow cone, NA up to about 0.95', 12, c12.ink, 'middle', '700'))
  /* right: oil immersion objective */
  parts.push(cell1BPath('M 720 380 L 510 144 L 930 144 Z', c12.orange, 2, '', c12.panel2))
  parts.push(cell1BRect(500, 120, 440, 24, c12.white, c12.orange, 2.4))
  parts.push(cell1BDot(720, 380, c12.orange, 5))
  parts.push(cell1BPath('M 762 344 Q 752 322 736 308', c12.amber, 1.6))
  parts.push(cell1BTxt(770, 350, 'θ', 13, c12.amber, 'start', '700'))
  parts.push(cell1BEll2())
  parts.push(cell1BTxt(778, 362, 'oil drop', 11, c12.tealInk, 'start', '700'))
  parts.push(cell1BTxt(720, 430, 'oil, n = 1.515 — wide cone, NA up to about 1.4', 12, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(490, 462, 'sin θ never exceeds 1, so NA can never exceed n — that is why oil exists at all', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(980, 470, 'Two acceptance cones drawn from the specimen to the objective: a narrow green cone in air and a wide orange cone through an oil drop, labelled with refractive indices', parts)
}

/* oil drop ellipse used only by F3 */
function cell1BEll2(): string {
  return `<ellipse cx="720" cy="362" rx="42" ry="10" fill="${'#5eead4'}" stroke="${'#0f766e'}" stroke-width="1.8"/>`
}

/* ------------------------------------------------------------------ */
/* F4 — the resolution ladder: eye to LM to super-res to TEM           */
/* ------------------------------------------------------------------ */
const cell1BFig4 = (): string => {
  const parts: string[] = []
  const x = (v: number): number => 150 + 130 * (v + 1) // log10 nanometres → x
  parts.push(cell1BTxt(490, 46, 'smallest detail each instrument can separate', 13, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(490, 72, 'log scale — each tenfold step finer slides the bar end this far left', 11.5, c12.teal, 'middle', '600'))
  /* row 1: eye */
  parts.push(cell1BBlock(150, 110, x(5) - 150, 26, c12.panel, c12.amber, 2))
  parts.push(cell1BTxt(168, 128, 'naked eye — 0.1 mm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(540, 172, '500× finer (100,000 ÷ 200)', 11.5, c12.orange, 'middle', '700'))
  /* row 2: light microscope */
  parts.push(cell1BBlock(150, 210, x(2.301) - 150, 26, c12.panel2, c12.orange, 2))
  parts.push(cell1BTxt(168, 228, 'light microscope — 200 nm (the wall)', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(540, 272, '2 to 10× finer', 11.5, c12.orange, 'middle', '700'))
  /* row 3: super-resolution */
  parts.push(cell1BBlock(150, 310, x(2) - 150, 26, c12.paper, c12.amber, 2))
  parts.push(cell1BBlock(x(1.301), 310, x(2) - x(1.301), 26, c12.sep, c12.amber, 2))
  parts.push(cell1BTxt(168, 328, 'super-resolution — 20 to 100 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(540, 372, '20 to 100× finer', 11.5, c12.orange, 'middle', '700'))
  /* row 4: TEM */
  parts.push(cell1BBlock(150, 410, x(-0.699) - 150, 26, c12.white, c12.red, 2.4))
  parts.push(cell1BTxt(212, 428, 'transmission electron microscope — 0.2 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(490, 466, 'LM → TEM = 200 ÷ 0.2 = 1,000× · eye → TEM = 100,000 ÷ 0.2 = 500,000×', 12, c12.tealInk, 'middle', '700'))
  return cell1BSvg(980, 480, 'Resolution ladder of four horizontal bars on a log scale: naked eye at 0.1 millimetres, light microscope at 200 nanometres, super-resolution at 20 to 100 nanometres, and transmission electron microscope at 0.2 nanometres', parts)
}

/* ------------------------------------------------------------------ */
/* S1 — magnification product bars (solution figure)                   */
/* ------------------------------------------------------------------ */
const cell1BSol1 = (): string => {
  const parts: string[] = []
  const bars: [number, number, string, string][] = [
    [90, 40, '40×', '4× objective'],
    [255, 100, '100×', '10× objective'],
    [420, 400, '400×', '40× objective'],
    [585, 1000, '1000×', '100× oil objective'],
  ]
  parts.push(cell1BTxt(380, 40, 'total magnification with the 10× eyepiece (objective × 10)', 13, c12.ink, 'middle', '700'))
  parts.push(cell1BLine(60, 340, 700, 340, c12.ink, 2))
  for (const [bx, mag, top, under] of bars) {
    const h = 90 * Math.log10(mag)
    const fill = mag === 1000 ? c12.panel2 : c12.panel
    const stroke = mag === 1000 ? c12.orange : c12.amber
    parts.push(cell1BBlock(bx, 340 - h, 120, h, fill, stroke, 2))
    parts.push(cell1BTxt(bx + 60, 340 - h - 10, top, 12.5, c12.ink, 'middle', '700'))
    parts.push(cell1BTxt(bx + 60, 360, under, 11, c12.tealInk, 'middle', '600'))
  }
  return cell1BSvg(760, 400, 'Four rising bars showing total magnification of 40, 100, 400 and 1000 for the 4, 10, 40 and 100 times objectives with a 10 times eyepiece', parts)
}

/* ------------------------------------------------------------------ */
/* S2 — NA as a right triangle (solution figure)                       */
/* ------------------------------------------------------------------ */
const cell1BSol2 = (): string => {
  const parts: string[] = []
  parts.push(cell1BTxt(380, 48, 'NA = n sin θ, drawn as a right triangle', 13.5, c12.ink, 'middle', '700'))
  parts.push(cell1BLine(260, 350, 260, 130, c12.orange, 2.6)) // vertical leg: NA
  parts.push(cell1BLine(260, 350, 620, 350, c12.ink, 2.6)) // base
  parts.push(cell1BLine(260, 130, 620, 350, c12.green, 2.6)) // hypotenuse: n
  parts.push(cell1BTxt(248, 240, 'NA = n sin θ', 12.5, c12.orange, 'end', '700'))
  parts.push(cell1BTxt(470, 222, 'hypotenuse = n (1.00 air · 1.33 water · 1.515 oil)', 12, c12.tealInk, 'start', '700'))
  parts.push(cell1BPath('M 580 350 Q 585 331 586 329', c12.amber, 1.8))
  parts.push(cell1BTxt(566, 336, 'θ', 13, c12.amber, 'end', '700'))
  parts.push(cell1BTxt(440, 376, 'the base is the lens axis; θ is the half angle of the widest cone the lens accepts', 11.5, c12.ink, 'middle', '600'))
  parts.push(cell1BTxt(380, 406, 'sin θ ≤ 1 always, so NA ≤ n — oil at 1.515 is why 1.4 sits close to the ceiling', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(760, 430, 'Right triangle relating numerical aperture to refractive index: the vertical leg is NA, the hypotenuse is n, and the angle theta sits at the base corner', parts)
}

/* ------------------------------------------------------------------ */
/* S3 — Rayleigh limit at 400 versus 550 nm (solution figure)          */
/* ------------------------------------------------------------------ */
const cell1BSol3 = (): string => {
  const parts: string[] = []
  parts.push(cell1BTxt(390, 46, 'same objective (NA 1.4), two wavelengths', 13, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(390, 72, 'd = 0.61 × λ ÷ NA', 12, c12.teal, 'middle', '600'))
  parts.push(cell1BBlock(70, 110, 239.6 * 2.4, 34, c12.panel, c12.amber, 2))
  parts.push(cell1BTxt(84, 132, 'Rayleigh limit at 550 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(70 + 239.6 * 2.4 + 10, 132, '239.6 nm', 12.5, c12.orange, 'start', '700'))
  parts.push(cell1BBlock(70, 210, 174.3 * 2.4, 34, c12.panel2, c12.orange, 2))
  parts.push(cell1BTxt(84, 232, 'Rayleigh limit at 400 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(70 + 174.3 * 2.4 + 10, 232, '174.3 nm', 12.5, c12.orange, 'start', '700'))
  parts.push(cell1BTxt(390, 312, 'violet light sharpens the very same lens by 1.375×', 12.5, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(390, 338, 'the gain is exactly the wavelength ratio, 550 ÷ 400', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(780, 370, 'Two horizontal bars comparing the Rayleigh limit of 239.6 nanometres at 550 nanometre light against 174.3 nanometres at 400 nanometre light through the same lens', parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonCell102: Lesson = {
  id: 'cell-resolution-against-magnification',
  number: '1.2',
  title: 'Resolution against Magnification',
  concepts: [
    'compound microscope anatomy',
    'total magnification product',
    'numerical aperture',
    'diffraction limit and Airy discs',
    'oil immersion',
    'phase contrast',
    'fluorescence and GFP',
    'super-resolution microscopy',
  ],
  objectives: [
    'Name every optical element of the compound microscope and trace the light path from illuminator to eye',
    'Compute total magnification as objective times eyepiece and judge each pairing against the useful band',
    'Calculate the Abbe and Rayleigh limits from wavelength and numerical aperture, and explain the ~200 nm wall',
    'Match each contrast technique — staining, phase contrast, DIC, fluorescence, confocal — to the specimen it suits',
    'Describe how SIM, STED, PALM and STORM push past the diffraction limit to 20–100 nm',
  ],
  prerequisites: ['cell-the-doctrines-arc'],
  sources: ['microscopyu-diffraction', 'utah-em-tutorial', 'nobel-1953-zernike', 'nobel-2008-gfp', 'nobel-2014-superresolution'],
  blocks: [
    /* ---------------------------------------------------------------- */
    /* opening                                                          */
    /* ---------------------------------------------------------------- */
    { kind: 'para', text: 'Lesson 1.1 left you with Hooke’s cork and the cell doctrine; this lesson hands you the instrument itself. Almost every cell biology laboratory, teaching hospital and exam hall still leans on the compound light microscope, so its vocabulary — objective, eyepiece, numerical aperture, resolution — is vocabulary you will use for the rest of the subject. Yet the single most common exam blunder in this chapter is also the simplest: treating magnification and resolution as the same thing. They are not, and the gap between them organises everything in this lesson.' },
    { kind: 'para', text: 'Here is the plan. We first dissect the microscope into its optical elements and learn the magnification product. We then define resolution properly and meet empty magnification — enlargement that adds no information. Next comes the physics: diffraction, Airy discs, and the Abbe and Rayleigh limits that set a hard wall near 200 nm for even the best glass. The fourth section builds the staining and contrast register that lets transparent cells surrender their detail, and the final section shows how the Nobel-winning super-resolution methods of 2014 finally broke that wall.' },

    /* ---------------------------------------------------------------- */
    /* section 1                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Compound Microscope’s Anatomy' },
    { kind: 'para', text: 'A compound microscope earns its name by compounding two magnifying stages: an objective close to the specimen forms a real, enlarged image inside the body tube, and an eyepiece (or ocular) magnifies that intermediate image again for your eye. Start at the bottom. The illuminator — a lamp, historically a mirror — sits in the base and throws light upward. Directly above it, the condenser (with its iris diaphragm) collects those scattered rays and concentrates them into a bright, even cone that floods the specimen on the stage. Skip the condenser discipline and even a superb objective will deliver a dim, murky field.' },
    { kind: 'para', text: 'The specimen sits on the stage, held by clips or a mechanical stage that moves the slide in calibrated increments. Above the stage, a revolving nosepiece carries three or four objectives of different powers: typically the 4× scanning lens, the 10× low-power lens, the 40× high-dry lens, and the 100× oil-immersion lens. Good objectives are parfocal — when you swing from one to the next the image stays roughly in focus — and parcentered, so an object at the centre remains at the centre. These conveniences exist because you are expected to climb the ladder: find with 4×, frame with 10×, resolve with 40×, then commit to oil at 100×.' },
    { kind: 'para', text: 'Each magnification stage contributes its own factor, and the total is simply their product.' },
    { kind: 'callout', tone: 'definition', title: 'Total magnification', text: 'The total magnification of a compound microscope is the objective magnification multiplied by the eyepiece magnification: $M_{total} = M_{obj} \\times M_{eye}$. With the standard $10\\times$ eyepiece, the 4×, 10×, 40× and 100× objectives therefore deliver 40, 100, 400 and 1000 diameters respectively.' },
    { kind: 'para', text: 'Notice the ladder in numbers: 40/100/400/1000. A “total magnification of 400×” tells you the image is four hundred times wider and taller than the object, but it says nothing about whether the enlarged image carries genuine fine detail — that question belongs to resolution and to numerical aperture. Keep the two ideas in separate mental drawers until Section 2 fuses them.' },
    { kind: 'table', caption: 'The standard objective ladder with the 10× eyepiece', head: ['Objective', 'Type', 'Total with 10× eyepiece', 'Typical NA', 'Best for'], rows: [
      ['4×', 'scanning (dry)', '40×', '0.10', 'finding and framing the field'],
      ['10×', 'low power (dry)', '100×', '0.25', 'overall tissue layout'],
      ['40×', 'high dry', '400×', '0.65', 'cell groups, mitotic figures'],
      ['100×', 'oil immersion', '1000×', '1.25–1.40', 'bacteria, fine intracellular detail'],
    ] },
    { kind: 'para', text: 'The 100× lens deserves its own paragraph because it breaks the rules the others follow. Light leaving glass and entering air bends sharply; rays leaving glass and entering oil (refractive index 1.515, essentially the glass’s twin) barely bend at all. So the immersion oil — a drop placed on the coverslip, into which the lens tip is lowered — lets steeply angled rays that air would have lost reach the objective instead. That is why the same geometry yields NA near 1.4 in oil but only about 0.95 in air. The oil is not a lubricant; it is an optical bridge, and it registers the jump from “good” to “best” resolution available to glass optics.' },
    { kind: 'callout', tone: 'warn', title: 'Oil is for the 100× lens only', text: 'Oil must never touch a dry objective. The front lens of a 40× objective is not sealed for oil, and oil in its light path wrecks contrast so badly the image may become unrecognisable. If oil strays onto a dry lens, clean it immediately with lens paper — never a laboratory tissue, which scratches the coating. Examiners love this practical point in protocol questions.' },
    { kind: 'figure', caption: 'Figure 1 — The compound light microscope in section: amber rays climb from the illuminator through the condenser cone to the specimen on the stage, are gathered by the objective, travel the body tube, and leave the eyepiece toward the eye.', svg: cell1BFig1() },

    /* ---------------------------------------------------------------- */
    /* section 2                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Magnification Is Not Resolution' },
    { kind: 'para', text: 'Magnification is a statement about size: it tells you how many times larger the image is than the object. Resolution is a statement about information: it is the smallest separation between two points at which the instrument still shows you two points rather than one fused blob. The two quantities are related — resolution sets a ceiling on useful magnification — but they are produced by different physics. Magnification is a geometric trick of lens curvature; resolution is imposed by the wave nature of light itself, which no amount of lens polishing can repeal.' },
    { kind: 'callout', tone: 'definition', title: 'The two quantities, formally', text: 'Magnification: the ratio of image size to object size, a pure number such as $400\\times$. Resolution (resolving power): the minimum distance $d$ between two points that the instrument can render as distinguishably separate. Smaller $d$ means better resolution. An instrument may magnify enormously while its resolution stays poor — the enlargement then simply spreads the blur over a bigger canvas.' },
    { kind: 'para', text: 'Push magnification beyond what the resolution supports and you commit the classic error called empty magnification. The image keeps growing, but no new detail appears; you are enlarging the diffraction blur, not the specimen. Photographers call it “blowing up” a picture past the pixel limit — the pixels get bigger, the content does not. Microscopists quantify the honest zone with a rule of thumb: the useful total magnification lies between about 500 and 1000 times the numerical aperture of the objective.' },
    { kind: 'callout', tone: 'warn', title: 'Empty magnification wastes effort and marks wrong answers', text: 'For an NA 1.4 oil lens the useful band is roughly 700–1400×. A 2000× “zoom” adds nothing but blur: detail is fixed at the diffraction limit. In data interpretation questions, treat any magnification far above $1000 \\times NA$ as a red flag the question setter planted on purpose.' },
    { kind: 'terms', items: [
      { term: 'resolution', def: 'The smallest separation between two points that an instrument can display as two distinct points rather than one; for the best light microscope about 200 nm, for the naked eye about 0.1 mm.' },
      { term: 'numerical aperture', def: 'A dimensionless rating of an objective’s light-gathering angle, defined as NA = n sin θ, where n is the refractive index of the medium between lens and specimen and θ the half-angle of the widest accepted light cone.' },
      { term: 'empty magnification', def: 'Enlargement beyond the resolution-supported band (~500–1000 × NA); the image grows but no new detail appears, because the blur, not the specimen, is being magnified.' },
      { term: 'phase contrast', def: 'Zernike’s contrast method (Nobel Prize 1953) that converts invisible phase differences, produced as light passes through transparent structures of different refractive index, into visible brightness differences — no stain required.' },
      { term: 'fluorochrome', def: 'A fluorescent dye or protein (for example fluorescein, DAPI, or GFP-derived tags) that absorbs light at one wavelength and re-emits it at a longer one, letting specific molecules glow against a dark field.' },
    ] },
    { kind: 'example', title: 'Illustration — judging a magnification against the useful band', steps: [
      'Now, list the totals the standard ladder gives with the 10× eyepiece: 40×, 100×, 400× and 1000×.',
      'So, for the NA 1.4 oil lens the useful band runs from about 500 × 1.4 = 700× up to 1000 × 1.4 = 1400×.',
      'Now, test each pairing against that band: 40×, 100× and 400× sit below it, and only 1000× lands inside.',
      'Hence the 100× oil objective plus 10× eyepiece (1000×) is the one honest pairing at full resolving power; the lower objectives are finders and framers that never exhaust their own numerical aperture.',
    ], answer: 'Only 1000× (100× oil with the 10× eyepiece) falls inside the 700–1400× band for NA 1.4.' },

    /* ---------------------------------------------------------------- */
    /* section 3                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Diffraction Limit' },
    { kind: 'para', text: 'Why can glass not resolve two atoms side by side? Because light travels as a wave, and a wave passing through any aperture — including the circular mouth of an objective — spreads at its edges. Diffraction is not an engineering defect; it is the same wave behaviour that bends ocean swell around a harbour wall. A point of light, imaged through a perfect lens, therefore never prints as a point: it prints as a tiny bullseye called an Airy disc, a bright core ringed by concentric fringes. Two nearby points in the specimen print as two Airy discs, and whether you see two objects or one depends entirely on how much the discs overlap.' },
    { kind: 'figure', caption: 'Figure 2 — Airy discs at the limits. Left: a resolved pair — the discs are separated far enough that the intensity trace shows two peaks with a dip between them. Right: a merged pair — the discs overlap and the trace collapses to a single hump.', svg: cell1BFig2() },
    { kind: 'para', text: 'How far apart must the discs be? That question forced microscopists to invent a number that rates how much of the diffraction pattern a lens can actually collect: the numerical aperture, NA = n sin θ. Here n is the refractive index of the medium between lens and specimen (air 1.00, water 1.33, oil 1.515) and θ is the half-angle of the widest light cone the objective accepts. A wide cone means the lens harvests the steep, detail-carrying diffracted rays; a narrow cone means it samples only the blurry core. Since sin θ can never exceed 1, NA can never exceed n — the physical ceiling of glass optics.' },
    { kind: 'figure', caption: 'Figure 3 — The acceptance cones. In air (n = 1.00) total internal reflection strangles the steep rays and the cone stays narrow; immersion oil (n = 1.515) optically welds slide to lens, preserving the wide cone and pushing NA toward its ~1.4 practical cap.', svg: cell1BFig3() },
    { kind: 'table', caption: 'Refractive index and the practical NA it permits', head: ['Medium at the lens tip', 'Refractive index n', 'Practical NA', 'Why it stops there'], rows: [
      ['Air (dry objectives)', '1.00', '~0.95', 'rays steeper than the critical angle reflect off the glass–air interface and never enter the lens'],
      ['Water (wet mounts)', '1.33', '~1.2', 'better optical match to glass, but living specimens limit geometry'],
      ['Immersion oil', '1.515', '~1.25–1.4', 'glass-and-oil continuity preserves steep rays; lens design caps NA near 1.4'],
    ] },
    { kind: 'para', text: 'Ernst Abbe turned these ideas into the most quoted inequality in microscopy. Working in Jena in the 1870s, he showed that an objective can only distinguish details whose spacing exceeds roughly half the wavelength of the light used, divided down by the aperture. In modern notation, the Abbe limit is $d = \\lambda/(2\\,NA)$. The Rayleigh criterion — a slightly different, wave-optics way of saying “just resolvable” when one Airy peak falls on the first ring of its neighbour — gives $d = 0.61\\,\\lambda/NA$. The two formulas differ only in their numerical constant because they ask subtly different questions, but they paint the same picture: shorter wavelengths and wider apertures resolve finer detail.' },
    { kind: 'derivation', title: 'Derivation — the Rayleigh limit at 550 nm, NA 1.4', statement: 'Compute the smallest separation two points can have and still be resolved by the best oil-immersion objective in green light.', steps: [
      { label: 'State the criterion', formula: 'd = \\frac{0.61\\,\\lambda}{NA}', explanation: 'Two points are just resolved when one Airy peak sits on the first dark ring of the other; 0.61 is the geometric constant for a circular aperture.' },
      { label: 'Substitute the wavelength', formula: 'd = \\frac{0.61 \\times 550\\ \\text{nm}}{1.4}', explanation: 'Green light near the middle of the visible band (400–700 nm) is what most transmitted-light work uses, and NA 1.4 is the practical best for oil.' },
      { label: 'Multiply the numerator', formula: '0.61 \\times 550 = 335.5\\ \\text{nm}', explanation: 'This is the blur radius before aperture is taken into account.' },
      { label: 'Divide by the aperture', formula: 'd = \\frac{335.5}{1.4} \\approx 239.6\\ \\text{nm}', explanation: 'The wider the cone the lens accepts, the smaller this number — and NA 1.4 is close to the physical ceiling.' },
    ], result: 'd ≈ 239.6 nm — and the Abbe form gives 550 ÷ (2 × 1.4) = 196.4 nm; either way, the wall stands near 200 nm.' },
    { kind: 'para', text: 'There, in one line of arithmetic, is the famous ~200 nm wall. With green 550 nm light at NA 1.4 the Abbe limit is 196.4 nm and the Rayleigh limit 239.6 nm — both conventionally rounded to “the light microscope resolves to about 0.2 micrometres.” Everything smaller — ribosomes at 25 nm, a cell membrane at 7 nm, DNA’s double helix at 2 nm — is invisible to direct light microscopy not because the image is too small but because the detail is hopelessly blurred. Can we at least choose a bluer light? Yes: violet 400 nm light through the same NA 1.4 lens lowers the Rayleigh limit to 0.61 × 400 ÷ 1.4 = 174.3 nm, a 1.375× sharpening — real, but only the wavelength ratio, and ultraviolet past 400 nm is invisible and damaging. The wall bends; it does not fall.' },
    { kind: 'example', title: 'Illustration — can this pair be resolved?', steps: [
      'Now, compute the limit: Abbe at 550 nm and NA 1.4 gives d = 550 ÷ (2 × 1.4) = 196.4 nm.',
      'So, any pair of points separated by more than 196.4 nm should print as two objects; any pair closer should fuse.',
      'Now, test the candidates: a 250 nm gap clears 196.4 nm comfortably — resolved. A 150 nm gap hides below it — merged into one blob.',
      'Hence resolution questions are threshold questions: compute the limit once, then simply compare each separation against it.',
    ], answer: '250 nm — resolved; 150 nm — not resolved (below the 196.4 nm limit).' },
    { kind: 'para', text: 'The wall also explains the instrument hierarchy you met in Lesson 1.1. Your naked eye resolves about 0.1 mm — 100,000 nm. The light microscope at 200 nm is therefore 500× finer (100,000 ÷ 200), and the transmission electron microscope, whose electrons behave as waves of effective wavelength far shorter than light, resolves 0.2 nm — another 1000× finer (200 ÷ 0.2), and a full 500,000× finer than your eye. Notice that magnification never enters these ratios; they are pure resolution quotients. The ladder below places super-resolution — Section 5’s subject — in its honest position between the light microscope and the electron beam.' },
    { kind: 'figure', caption: 'Figure 4 — The resolution ladder on a log scale: naked eye 0.1 mm → light microscope 200 nm → super-resolution 20–100 nm → transmission electron microscope 0.2 nm, with the ratios 500×, 1000× and 500,000× marked.', svg: cell1BFig4() },
    { kind: 'derivation', title: 'Derivation — the useful magnification band 700–1400×', statement: 'Show why an NA 1.4 objective is used at 700–1400× and no further.', steps: [
      { label: 'Fix the eye’s floor', formula: 'd_{eye} \\approx 0.1\\ \\text{mm} = 100{,}000\\ \\text{nm}', explanation: 'At a comfortable viewing distance the unaided eye cannot separate points closer than about a tenth of a millimetre.' },
      { label: 'Magnify the microscope’s best detail to that floor', formula: 'M_{min} = \\frac{100{,}000}{200} = 500\\times', explanation: 'Once the 200 nm finest detail is blown up to 100,000 nm, the eye can see it; less magnification wastes resolution the eye cannot yet read.' },
      { label: 'Allow a comfort factor of two', formula: 'M_{max} = 2 \\times M_{min} = 1000\\times', explanation: 'Pushing twice past the floor keeps the image easy to view; beyond that only the blur grows — empty magnification begins.' },
      { label: 'Scale the band by NA', formula: 'M_{useful} = (500\\ \\text{to}\\ 1000) \\times NA', explanation: 'Because d ∝ 1/NA, both bounds scale with aperture: a narrower lens has a proportionally lower honest ceiling.' },
      { label: 'Insert NA = 1.4', formula: '700\\times \\leq M_{useful} \\leq 1400\\times', explanation: 'Multiplying the bounds 500 and 1000 by 1.4 gives the working band for the best oil-immersion objectives.' },
    ], result: 'For NA 1.4 the useful band is 700–1400× — and the 100× objective with the 10× eyepiece (1000×) sits squarely inside it.' },
    { kind: 'callout', tone: 'insight', title: 'The wall is physics, not craft', text: 'No 19th-century lens grinder ever ground his way past 200 nm, and none ever will: the limit is written into the wave nature of light. When you later meet electron microscopes (shorter de Broglie wavelength) and fluorescent super-resolution (physical trickery around the blur), you will recognise both as changes to the physics, not to the grinding wheel. This is the deepest “why” in the whole chapter — resolution is diffraction management.' },
    { kind: 'formula', name: 'Total magnification', latex: 'M_{\\text{total}} = M_{\\text{obj}} \\times M_{\\text{eye}}', note: 'With the standard 10× eyepiece the ladder reads 40/100/400/1000.' },
    { kind: 'formula', name: 'Numerical aperture', latex: 'NA = n\\sin\\theta', note: 'n = 1.00 in air, 1.33 in water, 1.515 in oil; sin θ ≤ 1, so NA ≤ n.' },
    { kind: 'formula', name: 'Abbe diffraction limit', latex: 'd = \\frac{\\lambda}{2\\,NA}', note: 'At 550 nm and NA 1.4 this gives 196.4 nm — the classic ~200 nm wall.' },
    { kind: 'formula', name: 'Rayleigh criterion', latex: 'd = \\frac{0.61\\,\\lambda}{NA}', note: 'At 550 nm and NA 1.4 this gives 239.6 nm; at 400 nm, 174.3 nm.' },

    /* ---------------------------------------------------------------- */
    /* section 4                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Staining and Contrast Register' },
    { kind: 'para', text: 'Diffraction sets the floor of detail, but a second problem comes first: most cell contents are transparent. A living cell in water is a bag of watery solutions whose parts differ only slightly in refractive index, so an unstained image is pale grey soup — resolved in principle, invisible in practice. Contrast techniques manufacture visibility. The classical register stains the chemistry; the optical register (phase contrast, DIC) converts invisible phase shifts into visible brightness; the fluorescence register lights up chosen molecules against the dark. Each tool in the register answers a different examination question, and you should be able to name the tool from the question.' },
    { kind: 'para', text: 'The classical workhorse of histology is the H&E stain — haematoxylin and eosin. Haematoxylin, a dye with a chemical appetite for nucleic acids, paints nuclei blue-purple; eosin, an acid dye, paints cytoplasmic proteins and extracellular matrix shades of pink and red. Every pathology report that reads “nuclei enlarged, mitoses frequent” was written from H&E sections, so the colour code — basophilic blue nuclei, eosinophilic pink cytoplasm — is worth memorising as a pair. It works because stained structures now absorb light strongly, and absorption is contrast the eye reads instantly.' },
    { kind: 'para', text: 'For bacteria, the register’s most famous entry dates to 1884, when the Danish physician Hans Christian Gram noticed that some cells keep a crystal-violet complex through alcohol and others surrender it. The sequence runs: crystal violet (the primary stain, all cells go purple), iodine (the mordant, which fixes the dye into large complexes), alcohol (the decolouriser, the decisive step), then safranin (the counterstain, which recolours whatever lost the complex). Gram-positive cells, with their thick peptidoglycan walls, retain the violet complex and finish purple; Gram-negative cells, whose thin walls and outer membrane let alcohol wash the complex out, take the pink safranin instead. The reaction splits the bacterial kingdom in two and, for over a century, has been the first diagnostic fork in clinical microbiology.' },
    { kind: 'para', text: 'A third classical stain, Giemsa, mixes azure and eosin dyes to reveal blood parasites and the striped banding of chromosomes. It is the standard stain for malaria parasites inside red cells, for trypanosomes, and for the leishmanias; in genetics laboratories it paints the G-bands along metaphase chromosomes that karyotyping reads like a barcode. Notice the pattern across H&E, Gram and Giemsa: each is a chemistry lesson encoded in colour, and each predates the electron microscope by decades.' },
    { kind: 'callout', tone: 'historical', title: 'Two Nobels in one register', text: 'Frits Zernike invented phase contrast in the 1930s while perfecting telescope mirrors, and received the 1953 Nobel Prize in Physics for it — the first Nobel awarded for microscope design. Decades later the chemistry of glowing proteins earned Shimomura, Chalfie and Tsien the 2008 Nobel Prize in Chemistry for GFP. Contrast, it turns out, is Nobel territory twice over.' },
    { kind: 'para', text: 'Phase contrast answers the transparency problem without killing the cell. Light passing through a structure of slightly different refractive index emerges with its phase shifted — crests displaced by a fraction of a wavelength — but the eye is blind to phase. Zernike’s optical trick uses a phase plate in the objective to amplify those shifts into amplitude differences, so transparent organelles appear as light and dark structure in a fully hydrated, living cell. Differential interference contrast (DIC), developed later with Nomarski’s prism work, achieves a similar feat by interference of two split beams, giving an attractive pseudo-three-dimensional relief and optical sectioning. Both let you watch mitosis happen in real time, which no stain permits.' },
    { kind: 'para', text: 'Fluorescence changes the game from “make everything visible” to “make one chosen molecule visible.” A fluorochrome absorbs excitation light at one wavelength and emits it at a longer wavelength; filters block the excitation light, so labelled structures glow on a black field with near-perfect specificity. Antibodies conjugated to fluorescein tag a chosen protein; DNA probes paint whole chromosomes in spectral colours. The register’s Nobel moment came when the green fluorescent protein — GFP, naturally glowing in a Pacific jellyfish — was cloned as a genetic tag: Shimomura isolated the protein, Chalfie expressed it as a marker in living cells, and Tsien engineered its colour palette. The 2008 Nobel Prize in Chemistry honoured all three, and molecular cell biology has glowed green ever since.' },
    { kind: 'callout', tone: 'definition', title: 'Fluorescence microscopy, in one sentence', text: 'Fluorescence microscopy images only those molecules that a fluorochrome has labelled, by exciting them at one wavelength and collecting their longer-wavelength emission through filters that reject the excitation light — specificity comes from the chemistry of the label, not from the optics of the lens.' },
    { kind: 'para', text: 'One register entry sits between fluorescence and the super-resolution section: the confocal microscope. A confocal instrument illuminates the specimen point by point with a focused laser and places a pinhole in front of the detector at exactly the conjugate focal plane, so light from above or below the focal plane is physically blocked. The result is a razor-thin optical section; scan the specimen in depth and a computer stacks the sections into a three-dimensional image. Every glossy three-dimensional cell image in a modern textbook almost certainly passed through a confocal pinhole.' },

    /* ---------------------------------------------------------------- */
    /* section 5                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Breaking the Wall' },
    { kind: 'para', text: 'For a century the ~200 nm wall stood as a fact of nature, and textbooks said so — including older editions that confidently informed students “nothing smaller than about half a wavelength of light can ever be seen with light.” The statement was true of ordinary lenses and wrong about light itself. The diffraction limit is a limit on patterns of light; if you re-pattern the light, or re-pattern the sample’s response to light, the blur can be circumvented. The 2014 Nobel Prize in Chemistry — Eric Betzig, Stefan Hell and William Moerner — honoured exactly that discovery, and the methods now deliver 20–100 nm in biological specimens.' },
    { kind: 'para', text: 'Structured illumination microscopy (SIM) is the gentlest of the family. It illuminates the specimen with a fine striped grid pattern; the moiré interference between grid and specimen shifts normally invisible high-frequency detail down into the lens’s visible range, and several grid orientations plus computational reconstruction double the effective resolution to roughly 100 nm. SIM’s virtue is speed and gentle light, which makes it the super-resolution method of choice for living cells.' },
    { kind: 'para', text: 'STED, Stefan Hell’s brainchild, is the boldest. A laser spot excites fluorescent molecules as usual, but a second doughnut-shaped beam circles the spot and knocks every molecule at its rim back to the ground state before it can emit. Only a tiny central sub-disk is left glowing, and scanning that shrunk spot builds an image at 20–100 nm. The trick does not violate Abbe — the doughnut is itself a diffraction-limited pattern — because the extra resolution is bought with molecular physics: the sample is switched, not the lens enlarged.' },
    { kind: 'para', text: 'PALM and STORM take a third route: single-molecule localisation. By chemical trickery only a sparse random subset of fluorochromes is switched on per frame, each appearing as an isolated diffraction-limited blob whose centre can be computed to a few nanometres. Repeat over thousands of frames, stack the localisations, and a pointillist image emerges — Seurat painted with dots, and so does PALM/STORM, resolving structures down to about 20 nm. Betzig’s PALM and Moerner’s single-molecule groundwork share the 2014 prize with Hell’s STED; Zhuang Xiaowei’s STORM soon made the method routine.' },
    { kind: 'callout', tone: 'insight', title: 'Honest edges of the super-resolution claim', text: '“Breaking the diffraction limit” has fine print. STED needs intense beams that can photobleach or phototoxic-burn live cells; PALM/STORM need thousands of frames, so dynamics are lost; SIM caps near 100 nm. Labels must reach the target — antibodies are bulky, and tagged proteins can perturb the very structure being studied. Super-resolution is a triumph of physical chemistry, and each method trades something: speed, light dose, depth, or label fidelity.' },
    { kind: 'para', text: 'Where does this leave the ladder of Lesson 1.1? Alive and well, with a new rung. The eye still reads 0.1 mm; the light microscope still stops at the 200 nm wall; super-resolution now threads 20–100 nm into living, labelled cells; and the electron microscope still owns 0.2 nm on dead, fixed material. Lesson 1.3 builds on exactly this ladder: before you can interpret the images of organelles that fill the rest of this book, you must know which instrument drew each line — and what its blur did to the truth. Treat every micrograph you meet from here on as an instrument statement first and a picture second. The exam mapping below tells you where each piece of this lesson is asked.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined (exam-style mapping only)', text: 'NEET (Unit III, Cell Structure and Function): microscope parts, magnification arithmetic, Gram stain colours. AP Biology (Unit 2): magnification-versus-resolution reasoning and membrane-scale interpretation. IB/A-Level: magnification and scale-bar calculations from light and electron micrographs. MCAT (Chemical/Physical Foundations): wave optics — diffraction, the 0.61 λ/NA form, and refractive-index effects. IBO: instrument physics (NA, Abbe) plus super-resolution mechanisms as application questions. Every figure and number above is exam-style illustrative content, not a verbatim past paper.' },

    /* ---------------------------------------------------------------- */
    /* quiz                                                             */
    /* ---------------------------------------------------------------- */
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'With the standard 10× eyepiece in place, the 40× objective delivers a total magnification of:', options: ['100×', '1000×', '40×', '250×', '400×'], answer: 4, explain: 'Total magnification is the product of objective and eyepiece: 40 × 10 = 400×. The 100× belongs to the 10× objective, the 1000× to the 100× oil lens, and the remaining distractors ignore the eyepiece product entirely.' },
      { q: 'Green light (λ = 550 nm) through an NA 1.4 oil lens gives an Abbe limit closest to:', options: ['550 nm', '275 nm', '196.4 nm', '239.6 nm', '98 nm'], answer: 2, explain: 'Abbe: d = λ/(2 NA) = 550 ÷ 2.8 = 196.4 nm. The 239.6 nm option is the Rayleigh figure for the same lens — a deliberate criterion trap; 275 nm divides λ by only one 2, and 98 nm divides it twice more.' },
      { q: 'In the Gram stain, the step that actually decides whether a cell finishes purple or pink is:', options: ['crystal violet staining', 'the alcohol decolourising step', 'heat fixation', 'iodine mordanting', 'safranin counterstaining'], answer: 1, explain: 'All cells stain purple until alcohol is applied: Gram-positive walls retain the crystal violet–iodine complex, Gram-negative ones lose it and must take the pink safranin. Every other step happens to both cell types alike — the alcohol is the fork in the road.' },
      { q: 'Zernike won the 1953 Nobel Prize in Physics for phase contrast, a technique that:', options: ['turns invisible phase shifts into visible brightness differences without staining', 'pushes magnification past 1000×', 'beats the diffraction limit with patterned light', 'labels proteins with a glowing green protein', 'replaces glass optics with electron beams'], answer: 0, explain: 'Phase contrast converts phase differences between light rays into amplitude (brightness) differences, revealing transparent living cells unstained. Beating the diffraction limit is super-resolution (Nobel 2014), the green protein is GFP (2008), and magnification is irrelevant to the prize.' },
      { q: 'For an NA 1.4 objective, the band of useful total magnifications is about:', options: ['40× to 1000×', '100× to 400×', '2000× to 5000×', '700× to 1400×', 'any value above 1000×'], answer: 3, explain: 'The rule is 500–1000 × NA, and 1.4 turns that into roughly 700–1400×. Above the ceiling sits empty magnification — larger images, no new detail — and the objective ladder’s 1000× pairing sits comfortably inside the band.' },
    ] },

    /* ---------------------------------------------------------------- */
    /* exercises                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A student swings the 40× objective into place while looking through the standard 10× eyepiece. What total magnification results, and is it inside the useful band for an NA 1.4 objective?',
          solution: [
            'Now, total magnification is the objective magnification times the eyepiece magnification.',
            'So, $M = 40 \\times 10 = 400\\times$.',
            'Now, check the band: for NA 1.4 the useful band runs 700–1400×, and 400× sits below it.',
            'Hence the image is honest but under-magnified — the 40× lens is a framer, and its resolution is never the bottleneck at this pairing.',
          ], answer: '400× — below the 700–1400× band, so fine detail remains unused at this setting.',
          figures: [{ caption: 'The objective ladder at a fixed 10× eyepiece: totals of 40×, 100×, 400× and 1000×.', svg: cell1BSol1() }] },
        { q: 'State the function of the condenser, and describe what happens to the image when it is badly mis-centred.',
          solution: [
            'Now, the condenser sits beneath the stage, above the illuminator.',
            'So, its job is to collect the lamp’s rays and concentrate them into a bright, even cone that fills the objective’s aperture.',
            'Now, if it is mis-centred or racked too low, the cone misses part of that aperture.',
            'Hence illumination falls unevenly, contrast drops, and even a perfect objective resolves less — the specimen, not the lens, is being starved.',
          ], answer: 'The condenser concentrates illuminator light into an even cone; mis-centred, it starves the objective aperture — dim, low-contrast, poorly resolved images.' },
      ] },
      { level: 'L2', questions: [
        { q: 'An objective tip is immersed in water (n = 1.33) and accepts a light cone of half-angle 60°. Compute its numerical aperture.',
          solution: [
            'Now, use the definition: NA = n sin θ.',
            'So, sin 60° = 0.866.',
            'Hence NA = 1.33 × 0.866 ≈ 1.15.',
            'Check: this beats any dry lens (NA ≤ ~0.95) yet stays under the oil cap of ~1.4 — exactly as the n value predicts.',
          ], answer: 'NA ≈ 1.15.' },
        { q: 'Using the Abbe limit, find the smallest resolvable separation for a dry objective of NA 0.95 with 550 nm light.',
          solution: [
            'Now, the Abbe limit reads d = λ/(2 NA).',
            'So, substitute: d = 550 ÷ (2 × 0.95) = 550 ÷ 1.9.',
            'Hence d = 289.5 nm.',
            'Now, compare with the oil lens: at NA 1.4 the same light gives 196.4 nm — the oil immersion register buys a full third of the detail.',
          ], answer: 'd ≈ 289.5 nm; the NA 1.4 oil lens improves this to 196.4 nm.' },
        { q: 'Two bacterial structures sit 250 nm apart; a second pair sits 150 nm apart. Using 550 nm light through an NA 1.4 lens, judge each pair.',
          solution: [
            'Now, compute the threshold once: Abbe gives d = 550 ÷ (2 × 1.4) = 196.4 nm.',
            'So, the 250 nm pair exceeds 196.4 nm — its Airy discs separate enough to print as two objects.',
            'Now, the 150 nm pair hides below 196.4 nm — the discs fuse and the pair prints as one blob.',
            'Hence resolution judgements are threshold comparisons, never magnification judgements.',
          ], answer: '250 nm pair — resolved; 150 nm pair — merged.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Rayleigh limit at 550 nm and at 400 nm for an NA 1.4 objective, and state exactly how much violet light buys.',
          solution: [
            'Now, apply the Rayleigh form: d = 0.61 λ ÷ NA.',
            'So, at 550 nm: 0.61 × 550 = 335.5, and 335.5 ÷ 1.4 = 239.6 nm.',
            'Now, at 400 nm: 0.61 × 400 = 244, and 244 ÷ 1.4 = 174.3 nm.',
            'Hence the ratio 239.6 ÷ 174.3 ≈ 1.375 — violet buys exactly the wavelength ratio, 550 ÷ 400.',
            'So, the wall bends with bluer light but never falls below half the wavelength: at 400 nm the Abbe form still gives 142.9 nm.',
          ], answer: '239.6 nm at 550 nm; 174.3 nm at 400 nm — a 1.375× sharpening.',
          figures: [{ caption: 'Same NA 1.4 lens, two wavelengths: the Rayleigh bar shrinks from 239.6 nm to 174.3 nm.', svg: cell1BSol3() }] },
        { q: 'A catalogue advertises a dry objective (NA 0.95) sold with strong eyepieces that reach 1900× total magnification. Judge the claim using the useful-band rule.',
          solution: [
            'Now, the useful band is 500–1000 × NA.',
            'So, for NA 0.95 the honest ceiling is 1000 × 0.95 = 950×, and the floor is 475×.',
            'Now, 1900× is double even the ceiling — every enlargement past ~950× magnifies the diffraction blur, not the specimen.',
            'Hence the claim is classic empty magnification: impressive number, no added information.',
          ], answer: 'Empty magnification — the NA 0.95 band tops out near 950×, so 1900× magnifies blur.' },
        { q: 'Verify the resolution ratios along the instrument chain: naked eye (0.1 mm) → light microscope (200 nm) → TEM (0.2 nm).',
          solution: [
            'Now, convert the eye’s floor: 0.1 mm = 100,000 nm.',
            'So, eye → light microscope: 100,000 ÷ 200 = 500× finer.',
            'Now, light microscope → TEM: 200 ÷ 0.2 = 1000× finer.',
            'Hence eye → TEM overall: 100,000 ÷ 0.2 = 500,000× finer.',
            'So, the whole hierarchy hangs on three divisions — and magnification never entered the argument.',
          ], answer: '500× · 1000× · 500,000×.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style (NEET pattern, Unit III): with an NA 1.2 objective and 600 nm light, the smallest resolvable separation is closest to — (a) 600 nm (b) 300 nm (c) 250 nm (d) 500 nm.',
          solution: [
            'Now, the NEET-favoured form is the Abbe limit, d = λ/(2 NA).',
            'So, d = 600 ÷ (2 × 1.2) = 600 ÷ 2.4.',
            'Hence d = 250 nm — option (c).',
            'Now, eliminate the rest: 600 nm forgets the aperture, 300 nm divides by only one 2, and 500 nm is the wavelength rounded down.',
          ], answer: '250 nm — option (c).' },
        { q: 'Exam-style: arrange the Gram stain steps — safranin, iodine, crystal violet, alcohol — in order, and give the final colour of a Gram-negative cell.',
          solution: [
            'Now, recall the 1884 sequence: primary stain, mordant, decolouriser, counterstain.',
            'So, the order is crystal violet → iodine → alcohol → safranin.',
            'Now, Gram-negative cells lose the crystal violet–iodine complex when alcohol strips their thin walls, then take the safranin.',
            'Hence a Gram-negative cell finishes pink; a Gram-positive cell keeps the complex and finishes purple.',
          ], answer: 'crystal violet → iodine → alcohol → safranin; Gram-negative = pink.' },
        { q: 'Exam-style (MCAT Chemical/Physical Foundations): a 0.61 λ/NA objective images 500 nm light at NA 1.3 — what is its Rayleigh limit, and are two points 240 nm apart resolved?',
          solution: [
            'Now, multiply the numerator: 0.61 × 500 = 305.',
            'So, divide by the aperture: 305 ÷ 1.3 = 234.6.',
            'Now, compare the pair: 240 nm exceeds 234.6 nm, so the Airy discs separate enough to read as two.',
            'Hence the limit is about 234.6 nm, and the 240 nm pair is (just) resolved.',
          ], answer: '≈ 234.6 nm; yes — 240 nm clears the limit narrowly.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why NA can never exceed the refractive index n, and why immersion oil lifts the practical ceiling to about 1.4.',
          solution: [
            'Now, write the definition: NA = n sin θ.',
            'So, since sin θ ≤ 1 for any real angle, NA ≤ n follows immediately — no medium, no aperture beyond its index.',
            'Now, in air (n = 1.00) steep rays crossing the glass–air boundary reflect totally, so the widest usable cone is strangled and dry objectives stop near NA 0.95.',
            'So, oil (n = 1.515) optically welds slide to lens: no refraction jump survives, the steep rays reach the objective, and lens geometry caps the result near NA 1.4.',
            'Hence the ceiling ~1.4 is a collaboration — sin θ supplies the headroom, oil delivers it.',
          ], answer: 'NA ≤ n because sin θ ≤ 1; oil preserves the steep rays, letting real objectives reach NA ≈ 1.4.',
          figures: [{ caption: 'NA = n sin θ as a right triangle: the hypotenuse is the medium’s index, the vertical leg is the aperture.', svg: cell1BSol2() }] },
        { q: 'Your eyepiece is fixed at 10×. Which objective pairings land inside the 700–1400× band of an NA 1.4 lens, and what does that reveal about the 4× objective’s purpose?',
          solution: [
            'Now, the ladder with the 10× eyepiece reads 40×, 100×, 400× and 1000×.',
            'So, only 1000× (the 100× oil lens) falls inside 700–1400×; 400× falls below the floor.',
            'Now, the 4× lens gives 40× total — far under even its own modest band (500–1000 × 0.10 = 50–100×).',
            'Hence the low powers are finders and framers by design: they trade resolving power for field of view, and no eyepiece choice can make 40× exhaust an NA 1.4 aperture.',
          ], answer: 'Only 100× oil (1000× total) sits inside the band; the 4× lens is a finder that never approaches its own ceiling.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Explain the physical trick by which STED beats the ~200 nm wall, and defend the claim that it does not violate Abbe’s law.',
          solution: [
            'Now, STED scans a laser spot that excites fluorescent molecules, as any microscope does.',
            'So, a second doughnut-shaped beam rings the spot and de-excites every molecule at its rim before it can emit.',
            'Now, only the tiny central sub-disk stays allowed to fluoresce — the effective spot shrinks to 20–100 nm, and scanning it paints a super-resolved image.',
            'Hence Abbe stands untouched: the doughnut is itself a diffraction-limited pattern, and the resolution gain comes from switching the sample’s molecules, not from widening the lens cone.',
          ], answer: 'STED de-excites the ring around the spot, shrinking the emitting region to 20–100 nm; Abbe still governs each beam, but patterned molecular switching buys the extra detail.' },
        { q: 'Compare SIM with PALM/STORM in operating principle, resolution ceiling and speed, and assign each its home turf.',
          solution: [
            'Now, SIM floods the specimen with a fine striped grid; the moiré between grid and specimen folds invisible high-frequency detail into the lens’s range, and reconstruction doubles the resolution.',
            'So, SIM reaches about 100 nm and runs fast on gentle light — its turf is living, dynamic cells.',
            'Now, PALM/STORM instead switch sparse single molecules on, localise each blob’s centre to a few nanometres, and stack thousands of frames into a pointillist map.',
            'So, PALM/STORM reach about 20 nm but slowly, and on fixed or slowly-moving structure.',
            'Hence the trade is clean: SIM owns dynamics at 100 nm, PALM/STORM own architecture at 20 nm — both walk through the door the 2014 Nobel work opened.',
          ], answer: 'SIM — patterned illumination, ~100 nm, fast, live-cell friendly; PALM/STORM — single-molecule localisation, ~20 nm, best on fixed structure.' },
      ] },
    ] },
  ],
}


