import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell204.ts — the part file for CELL-BIOLOGY lesson 2.4
 * "The Plasmid and the Endospore" (EXAM-GAP LANE RUN 11, seat cell204,
 * task 11-d).
 *
 * The lesson: the prokaryote's two OPTIONAL extras — the small extra
 * circle that carries resistance (the plasmid: F, ColE1, pUC18, R, Ti;
 * copy number and the episome; the conjugation payoff of 2.3's sex
 * pilus) and survival's hardest form (the endospore: Bacillus and
 * Clostridium, Cohn 1876, the five-layer cross-section, calcium
 * dipicolinate, the heat ladder from boiling to the autoclave, the
 * one-in-one-out law, the position census).
 *
 * Every number printed here is pinned by docs/research/cellbio-ch02-wip/
 * pin_check_cell201.py (123/123 GREEN) and re-audited by v-cell204.ts.
 * Palette + helper discipline: vivid warm table only, prefixed helpers
 * cell2D so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c24 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f24 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell2D SVG helpers (plain text only — no $, no caret; NO ASCII      */
/* hyphen in <text> content: ranges use the en dash, minus U+2212)     */
/* ------------------------------------------------------------------ */
const r2D = (v: number): number => Math.round(v * 10) / 10

const cell2DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c24.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2D(x)}" y="${r2D(y)}" font-family="${f24}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c24.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(x2)}" y2="${r2D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2DRing = (cx: number, cy: number, r: number, fill: string, stroke: string, w = 1.8, dash = ''): string =>
  `<circle cx="${r2D(cx)}" cy="${r2D(cy)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2DEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r2D(cx)}" cy="${r2D(cy)}" rx="${r2D(rx)}" ry="${r2D(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2, rx = 0): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" ${rx ? `rx="${rx}"` : ''}fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2DPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r2D(x)},${r2D(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell2DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c24.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell2DLine(x1, y1, x2, y2, color, w, dash) + cell2DHead(x2, y2, a, color, 8.5)
}

const cell2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the plasmid gallery: the chromosome circle and its four        */
/* satellites drawn to one log scale (radii ∝ log10 of the length)     */
/* ------------------------------------------------------------------ */
const cell2DFig1 = (o: { aria: string }): string => {
  const W = 980, H = 460
  const parts: string[] = []
  parts.push(cell2DTxt(490, 28, 'the plasmid gallery: the chromosome and its four satellites, one logarithmic scale', 13, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(490, 58, 'radii grow with the logarithm of length; on a linear scale the four plasmids would be dots', 12, c24.tealInk, 'middle', '700'))
  /* the five circles, r = 22 x (log10 bp − 2.6) */
  parts.push(cell2DRing(280, 210, 89.5, c24.white, c24.green, 3))
  parts.push(cell2DRing(450, 210, 59.4, c24.panel2, c24.green, 2.4))
  parts.push(cell2DRing(590, 210, 52.8, c24.panel2, c24.green, 2.4))
  parts.push(cell2DRing(705, 210, 26.9, c24.panel2, c24.green, 2.4))
  parts.push(cell2DRing(800, 210, 18.2, c24.panel2, c24.green, 2.4))
  /* satellite gene dots, a few amber and orange */
  parts.push(`<circle cx="270" cy="196" r="3" fill="${c24.amber}"/>`)
  parts.push(`<circle cx="298" cy="222" r="3" fill="${c24.amber}"/>`)
  parts.push(`<circle cx="262" cy="228" r="2.6" fill="${c24.sep}"/>`)
  parts.push(`<circle cx="286" cy="184" r="2.6" fill="${c24.orange}"/>`)
  /* labels under each circle: name, length, role */
  parts.push(cell2DTxt(280, 330, 'chromosome', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(280, 352, '4,639,221 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(280, 372, 'the fertility register', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(450, 330, 'Ti plasmid', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(450, 352, '~200,000 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(450, 372, 'crown gall genes', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(590, 330, 'F plasmid', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(590, 352, '~100,000 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(590, 372, 'conjugation', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(705, 330, 'ColE1', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(705, 352, '6,646 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(705, 372, 'colicins', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(800, 330, 'pUC18', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(800, 352, '2,686 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(800, 372, 'cloning workhorse', 11.5, c24.tealInk, 'middle'))
  /* the verdict band */
  parts.push(cell2DRect(40, 398, 900, 50, c24.panel, c24.amber, 1.8, 10))
  parts.push(cell2DTxt(490, 416, 'F is 2.16% of the chromosome\u2019s bp; pUC18 at full copy number reaches 28.9% of the genome\u2019s bp', 12, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(490, 438, 'log scale honest: Ti is twice F; ColE1 is 2.5 times pUC18; the chromosome is 1,727 times pUC18', 11.5, c24.tealInk, 'middle'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the conjugation payoff: F+ donor, sex pilus bridge, one F      */
/* copy crossing, and the census law verdict                           */
/* ------------------------------------------------------------------ */
const cell2DFig2 = (o: { aria: string }): string => {
  const W = 980, H = 420
  const parts: string[] = []
  parts.push(cell2DTxt(490, 28, 'the conjugation payoff: one bridge, one copy, two donors', 13, c24.ink, 'middle', '700'))
  /* the two cells */
  parts.push(cell2DEllipse(240, 200, 110, 85, c24.panel2, c24.green, 2.6))
  parts.push(cell2DEllipse(740, 200, 110, 85, c24.white, c24.green, 2.6))
  parts.push(cell2DRing(240, 200, 16, c24.panel, c24.orange, 1.8))
  parts.push(cell2DTxt(240, 204, 'F', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(240, 88, 'F\u207a donor cell', 12.5, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(740, 88, 'F\u207b recipient cell', 12.5, c24.ink, 'middle', '700'))
  /* the sex pilus bridge + the travelling copy */
  parts.push(cell2DLine(350, 200, 630, 200, c24.amber, 3.5))
  parts.push(cell2DTxt(490, 150, 'the sex pilus bridge of 2.3', 12, c24.amber, 'middle', '700'))
  parts.push(cell2DRing(490, 200, 11, c24.white, c24.orange, 2.4))
  parts.push(cell2DTxt(490, 204, 'F', 11, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(490, 238, 'a copy of F crosses', 12, c24.orange, 'middle', '700'))
  /* sub labels */
  parts.push(cell2DTxt(240, 308, 'builds the sex pilus', 12, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(240, 330, 'hands a copy of F across', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(740, 308, 'receives one F copy', 12, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(740, 330, 'becomes F\u207a \u2014 a donor itself', 11.5, c24.tealInk, 'middle'))
  /* verdict band */
  parts.push(cell2DRect(140, 356, 700, 50, c24.panel, c24.amber, 1.8, 10))
  parts.push(cell2DTxt(490, 376, 'THE CENSUS LAW: F\u207a \u00d7 F\u207b \u2192 BOTH F\u207a', 13, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(490, 398, 'a copy of F alone transfers; the 4.64 Mb chromosome stays put', 11.5, c24.tealInk, 'middle'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the endospore cross-section: exosporium, coat, cortex, inner   */
/* membrane, core — every layer labelled, chemistry annotated          */
/* ------------------------------------------------------------------ */
const cell2DFig3 = (o: { aria: string }): string => {
  const W = 980, H = 470
  const parts: string[] = []
  parts.push(cell2DTxt(490, 28, 'the endospore in section: five layers around a dried core', 13, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(490, 54, 'the 2.2 craft revisited: the cortex is peptidoglycan, loosely cross linked', 11.5, c24.tealInk, 'middle'))
  /* nested layers, outermost first */
  parts.push(cell2DRing(300, 235, 150, 'none', c24.teal, 2, '6 5'))
  parts.push(cell2DRing(300, 235, 122, c24.panel2, c24.orange, 2.4))
  parts.push(cell2DRing(300, 235, 95, c24.panel, c24.amber, 2.4))
  parts.push(cell2DRing(300, 235, 70, c24.white, c24.green, 2.4))
  parts.push(cell2DRing(300, 235, 48, c24.green, c24.green, 1.6))
  /* the core's contents: a chromosome squiggle + dipicolinate dots */
  parts.push(cell2DPath('M 272 224 q 14 \u221212 28 0 q 14 12 28 0', c24.sep, 2.4))
  parts.push(`<circle cx="284" cy="246" r="2.6" fill="${c24.sep}"/>`)
  parts.push(`<circle cx="300" cy="250" r="2.6" fill="${c24.sep}"/>`)
  parts.push(`<circle cx="316" cy="246" r="2.6" fill="${c24.sep}"/>`)
  /* right-side layer labels with leaders */
  parts.push(cell2DLine(415, 139, 522, 108, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 105, 'exosporium (some species)', 11.5, c24.tealInk, 'start', '700'))
  parts.push(cell2DLine(411, 183, 522, 173, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 170, 'coat: protein layers', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DLine(395, 227, 522, 233, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 235, 'cortex: loose peptidoglycan', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DLine(366, 259, 522, 288, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 290, 'inner membrane', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DLine(334, 269, 522, 328, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 330, 'core: the dried cytoplasm', 11.5, c24.green, 'start', '700'))
  /* chemistry annotations, bottom left */
  parts.push(cell2DTxt(40, 408, 'calcium dipicolinate: 5\u201315% of the dry weight (pin 10%)', 11.5, c24.amber, 'start', '700'))
  parts.push(cell2DTxt(40, 428, 'core water: 10\u201325% of the vegetative level', 11.5, c24.tealInk, 'start'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the heat ladder: a temperature axis carrying the vegetative    */
/* kill band, the spore survival run through boiling, and the          */
/* autoclave marker at 121 °C                                          */
/* ------------------------------------------------------------------ */
const cell2DFig4 = (o: { aria: string }): string => {
  const W = 980, H = 430
  const parts: string[] = []
  const xT = (t: number): number => 80 + (t - 55) * 10.5
  parts.push(cell2DTxt(490, 28, 'the heat ladder: what each regime kills', 13, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(490, 52, 'vegetative cells die near 60\u201370 \u00b0C; spores ride through boiling; only the autoclave standard ends them', 11.5, c24.tealInk, 'middle'))
  /* the two surviving/killed bands */
  parts.push(cell2DRect(80, 130, 140, 16, c24.panel2, c24.red, 2))
  parts.push(cell2DTxt(80, 120, 'vegetative cells: killed near 60\u201370 \u00b0C', 11.5, c24.red, 'start', '700'))
  parts.push(cell2DRect(80, 180, 455, 16, c24.panel, c24.amber, 2))
  parts.push(cell2DTxt(80, 170, 'endospores: survive boiling for HOURS', 11.5, c24.amber, 'start', '700'))
  /* boiling line + autoclave marker */
  parts.push(cell2DLine(535, 90, 535, 292, c24.teal, 2, '5 4'))
  parts.push(cell2DTxt(535, 78, 'boiling point: 100 \u00b0C', 11.5, c24.tealInk, 'middle', '700'))
  parts.push(cell2DArrow(751.5, 90, 751.5, 292, c24.red, 3.5))
  parts.push(cell2DTxt(920, 78, 'autoclave: 121 \u00b0C, 15 psi, 15\u201320 min', 12, c24.red, 'end', '700'))
  /* the margin note between the two lines */
  parts.push(cell2DTxt(643, 228, 'the 21 \u00b0C margin: 121 \u2212 100', 11.5, c24.orange, 'middle', '700'))
  /* the temperature axis */
  parts.push(cell2DLine(80, 300, 920, 300, c24.ink, 2.4))
  const ticks: Array<[number, string]> = [[60, '60'], [70, '70'], [80, '80'], [90, '90'], [100, '100'], [110, '110'], [121, '121 \u00b0C']]
  for (const [t, lab] of ticks) {
    parts.push(cell2DLine(xT(t), 294, xT(t), 306, c24.ink, 1.8))
    parts.push(cell2DTxt(xT(t), 322, lab, 11.5, c24.amber, 'middle'))
  }
  parts.push(cell2DTxt(500, 348, 'temperature (\u00b0C)', 11.5, c24.ink, 'middle', '700'))
  /* verdicts */
  parts.push(cell2DTxt(490, 394, 'moist heat under pressure reaches 121 \u00b0C \u2014 the one standard that ends the spore\u2019s run', 11.5, c24.tealInk, 'middle', '700'))
  parts.push(cell2DTxt(490, 414, 'boiling is disinfection, not sterilization \u2014 Cohn\u2019s spores rode through it for hours', 11.5, c24.teal, 'middle'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the plasmid share ruler (F against the        */
/* chromosome, 2.16% slice marked)                                     */
/* ------------------------------------------------------------------ */
const cell2DS1 = (o: { aria: string }): string => {
  const W = 760, H = 175
  const parts: string[] = []
  parts.push(cell2DTxt(380, 40, 'the plasmid share ruler: 100 kb against the 4,639,221 bp chromosome', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DRect(40, 85, 680, 22, c24.white, c24.green, 2.4))
  parts.push(cell2DRect(40, 85, 14.7, 22, c24.orange, c24.orange, 1.6))
  parts.push(cell2DTxt(47, 74, 'F: 2.16%', 11, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(40, 130, 'the chromosome (100%)', 11.5, c24.ink, 'start'))
  parts.push(cell2DTxt(720, 130, '100%', 11.5, c24.ink, 'end'))
  parts.push(cell2DTxt(40, 150, 'F: 100,000 bp', 11.5, c24.orange, 'start'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the copy number bar (chromosome vs the        */
/* 500 copy pUC18 census vs one circle)                                */
/* ------------------------------------------------------------------ */
const cell2DS2 = (o: { aria: string }): string => {
  const W = 760, H = 230
  const parts: string[] = []
  parts.push(cell2DTxt(60, 50, 'chromosome: 4,639,221 bp', 11.5, c24.ink, 'start'))
  parts.push(cell2DRect(60, 58, 620, 18, c24.white, c24.green, 2.4))
  parts.push(cell2DTxt(60, 110, 'pUC18 at 500 copies: 1,343,000 bp = 28.9%', 11.5, c24.orange, 'start', '700'))
  parts.push(cell2DRect(60, 118, 179.5, 18, c24.panel2, c24.orange, 2))
  parts.push(cell2DTxt(60, 170, 'one pUC18 circle: 2,686 bp (0.058% \u2014 a hairline here)', 11.5, c24.amber, 'start'))
  parts.push(cell2DRect(60, 178, 2, 6, c24.amber, c24.amber, 1.2))
  parts.push(cell2DTxt(380, 210, 'the small circle is not small in census: 28.9% of the genome\u2019s bp', 11.5, c24.tealInk, 'middle', '700'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: boiling against the autoclave, the 21 °C      */
/* margin as two bars                                                  */
/* ------------------------------------------------------------------ */
const cell2DS3 = (o: { aria: string }): string => {
  const W = 760, H = 175
  const parts: string[] = []
  parts.push(cell2DRect(40, 60, 320, 30, c24.panel, c24.amber, 2))
  parts.push(cell2DTxt(200, 80, 'boiling: 100 \u00b0C', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DRect(400, 60, 320, 30, c24.red, c24.red, 2))
  parts.push(cell2DTxt(560, 80, 'autoclave: 121 \u00b0C, 15 psi', 12, c24.white, 'middle', '700'))
  parts.push(cell2DTxt(40, 110, 'spores survive for hours', 11.5, c24.tealInk, 'start'))
  parts.push(cell2DTxt(400, 110, '15\u201320 min ends the spore', 11.5, c24.tealInk, 'start'))
  parts.push(cell2DTxt(380, 150, 'the 21 \u00b0C margin separates hours of survival from a clean kill', 11.5, c24.orange, 'middle', '700'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the one in one out ledger (binary fission     */
/* doubling bars against sporulation's flat bar)                       */
/* ------------------------------------------------------------------ */
const cell2DS4 = (o: { aria: string }): string => {
  const W = 760, H = 240
  const parts: string[] = []
  parts.push(cell2DTxt(40, 50, 'binary fission: doubles each generation', 11.5, c24.ink, 'start', '700'))
  const hs = [6, 12, 24, 48, 96]
  const vs = ['1', '2', '4', '8', '16']
  for (let i = 0; i < 5; i++) {
    const h = hs[i]!
    parts.push(cell2DRect(50 + i * 54, 180 - h, 40, h, c24.green, c24.green, 1.4))
    parts.push(cell2DTxt(70 + i * 54, 180 - h - 8, vs[i]!, 11, c24.ink, 'middle'))
  }
  parts.push(cell2DTxt(70, 200, 'gen 1', 11, c24.amber, 'middle'))
  parts.push(cell2DTxt(286, 200, 'gen 5', 11, c24.amber, 'middle'))
  parts.push(cell2DTxt(40, 220, '\u00d71,024 after 10 generations', 11.5, c24.orange, 'start', '700'))
  parts.push(cell2DTxt(430, 50, 'sporulation: one in, one out', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DRect(560, 174, 60, 6, c24.teal, c24.teal, 1.4))
  parts.push(cell2DTxt(590, 165, '\u00d71', 11, c24.ink, 'middle'))
  parts.push(cell2DTxt(430, 220, 'one cell \u2192 one spore \u2192 one cell', 11.5, c24.tealInk, 'start', '700'))
  return cell2DSvg(W, H, o.aria, parts)
}

export const lessonCell204: Lesson = {
  id: 'cell-the-plasmid-and-the-endospore',
  number: '2.4',
  title: 'The Plasmid and the Endospore',
  concepts: [
    'plasmid',
    'episome',
    'R plasmid',
    'Ti plasmid',
    'copy number',
    'endospore',
    'dipicolinic acid',
    'cortex',
  ],
  objectives: [
    'Define the plasmid precisely — circular double-stranded DNA with its own replication origin — and price the plasmid census: F ~100 kb, ColE1 6,646 bp, pUC18 2,686 bp, Ti ~200 kb',
    'Recompute the copy-number arithmetic: 500 copies \u00d7 2,686 bp = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s base pairs, against the F plasmid\u2019s 2.16%',
    'State the conjugation census law — F\u207a \u00d7 F\u207b \u2192 both F\u207a — and connect it to 2.3\u2019s sex pilus and to the R-plasmid resistance register',
    'Describe the endospore\u2019s five-layer structure in order and explain the chemistry of survival: drying to 10\u201325% of vegetative water plus calcium dipicolinate at 5\u201315% of dry weight',
    'Order the heat ladder — boiling survivable for hours, killed only by the autoclave at 121 \u00b0C, 15 psi, 15\u201320 min — and defend the one-in-one-out law: an endospore is not reproduction',
  ],
  prerequisites: ['cell-attachment-and-motion'],
  sources: ['frost-f-plasmid', 'cohn-1876-spores', 'madigan-brock-spores', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* 1. opening motivation — the architecture priced                  */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Three lessons have now priced the prokaryote from the inside out. Lesson 2.1 opened the cell and censused its interior — the 4,639,221-bp chromosome folded into a nucleoid, the 70S ribosomes stacked in polysomes, the inclusion bodies warehoused in the cytoplasm. Lesson 2.2 priced the boundary — the peptidoglycan craft, the Gram divide, the outer membrane with its LPS. Lesson 2.3 priced the surface — the glycocalyx, the fimbriae, the pili, and the rotary flagellum engines. Every structure so far has been essential: lose the genome, the ribosomes, the wall or the membrane and the cell dies. This lesson prices the two extras that are NOT essential — and that is precisely why the examination boards love them.',
    },
    {
      kind: 'para',
      text: 'The first extra is a small circle of DNA that lives alongside the chromosome and replicates itself: the PLASMID. Strike it from the cell and the bacterium grows perfectly well in a clean flask; give it back and the same bacterium can conjugate, resist antibiotics, or make a plant swell into a tumour. The second extra is the opposite of a structure — it is the cell\u2019s own dismantling: the ENDOSPORE, survival\u2019s hardest form, in which a vegetative cell converts itself into a dried, armoured, almost inert seed that rides through boiling water for hours. One extra buys new genetics; the other buys geological time. Both fit the same theme of this chapter: what the prokaryote does with a genome, a wall and a membrane, given a few spare parts and a hard world.',
    },

    /* ================================================================ */
    /* 2. the plasmid                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'The Plasmid: The Small Extra Circle' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Plasmid — the formal statement',
      text: 'A plasmid is said to be a plasmid when it is a circular double-stranded DNA molecule that carries its OWN replication origin and replicates independently of the bacterial chromosome. Thus, plasmid $\u228a$ genome: it is an extra replicon, not a fragment of the chromosome, and not a piece that must wait for the cell\u2019s own division cycle to be copied.',
    },
    {
      kind: 'para',
      text: 'The word needs its honesty stated once, plainly. A plasmid is small, but it is a complete replicon: it carries an origin of replication, the landing site for the replication machinery, and so it makes its own copies on its own schedule. The chromosome does not need it; the NCERT line, which is a direct quotation target in examinations, prices what the cell gains by keeping it: plasmids confer unique phenotypic characters such as antibiotic resistance. Resistance is the flagship example, and the gallery below will name the others — fertility, colicins, cloning convenience, crown gall. The common design: one small circle, one set of genes, one new phenotype.',
    },
    {
      kind: 'para',
      text: 'Figure 1 draws the whole gallery to one honest scale. Because the sizes span three orders of magnitude — from the 4,639,221-bp chromosome down to the 2,686-bp pUC18 circle — the radii grow with the LOGARITHM of length; on a linear scale the four plasmids would be dots, which is honest too but useless for teaching. The census table beneath the figure is the chapter\u2019s second shared table: five circles, five registers, every number engine-verified. Learn the table as a unit — name, size, role — because the examination asks it in exactly that triple form.',
    },
    { kind: 'figure', caption: 'Figure 1 — the plasmid gallery: the E. coli chromosome (4,639,221 bp) beside its four satellite circles — Ti (~200,000 bp), F (~100,000 bp), ColE1 (6,646 bp) and pUC18 (2,686 bp) — drawn to one logarithmic scale with each circle\u2019s length and role labelled, and the two census headlines: F at 2.16% of the chromosome\u2019s bp, pUC18 at 28.9% of the genome\u2019s bp when at full copy number.', svg: cell2DFig1({ aria: 'Five circles on one logarithmic scale: the chromosome at 4,639,221 base pairs, the Ti plasmid at about 200,000 base pairs carrying crown gall genes, the F plasmid at about 100,000 base pairs for conjugation, ColE1 at 6,646 base pairs carrying colicins, and pUC18 at 2,686 base pairs the cloning workhorse, with a band stating that F is 2.16 percent of the chromosome and pUC18 at full copy number reaches 28.9 percent of the genome.' }) },
    {
      kind: 'derivation',
      title: 'The F plasmid\u2019s share of the chromosome',
      statement: 'The E. coli K-12 chromosome is 4,639,221 bp (the 2.1 census). The F plasmid is about 100 kb. What fraction of the chromosome\u2019s base pairs does the extra circle carry?',
      steps: [
        {
          label: 'Convert the kilobases',
          formula: '100\\ \\text{kb} = 100{,}000\\ \\text{bp}',
          explanation: 'One kilobase is a thousand base pairs, so the fertility factor is a 100,000-letter circle.',
        },
        {
          label: 'Form the ratio',
          formula: '\\frac{100{,}000}{4{,}639{,}221} = 0.0215553',
          explanation: 'Divide the plasmid\u2019s letters by the chromosome\u2019s letters: the circle is a fiftieth of the genome\u2019s length, since $4{,}639{,}221 / 100{,}000 \\approx 46$.',
        },
        {
          label: 'Convert to a percentage',
          formula: '0.0215553 \\times 100 = 2.15553\\%',
          explanation: 'Multiply by 100. To two decimals the share is 2.16%; rounded once, it reads \u201cabout 2.2%\u201d — the form the prose and the examinations print.',
        },
        {
          label: 'Check from the other side',
          formula: '\\frac{100}{46.39} \\approx 2.16\\%',
          explanation: 'The chromosome is about 46 times the circle, so the circle is one forty-sixth of it — and 100/46.39 returns the same 2.16%. Two routes, one verdict.',
        },
      ],
      result: '$100{,}000/4{,}639{,}221 \\times 100 = 2.15553\\%$ — the F plasmid is $2.16\\%$ of the chromosome\u2019s base pairs, \u201cabout 2.2%\u201d in the prose rounding.',
    },
    {
      kind: 'equation',
      latex: '\\frac{100{,}000}{4{,}639{,}221} \\times 100 = 2.1555\\% \\approx 2.16\\% \\tag{2.4}',
      note: 'The F plasmid\u2019s share of the K-12 chromosome\u2019s base pairs — worth memorising as the plasmid census\u2019s anchor percentage.',
    },
    {
      kind: 'table',
      caption: 'The plasmid census — the chapter\u2019s second shared table. Sizes are engine-verified; the copy column sets up the next section.',
      head: ['Plasmid', 'Size', 'Copy class', 'What it carries', 'The register'],
      rows: [
        ['F plasmid (E. coli)', '~100 kb = 100,000 bp', 'low — 1\u20132 per cell', 'the fertility factor: sex pilus, donor state, conjugation', '2.16% of the chromosome\u2019s bp'],
        ['R plasmids', 'varied', 'varied', 'antibiotic resistance — beta-lactamase and allies', 'the 1950s Japan Shigella register'],
        ['ColE1 (E. coli)', '6,646 bp (~6.6 kb)', 'naturally high-copy', 'colicins — antibacterial proteins', 'the classic copy-control register'],
        ['pUC18 (engineered)', '2,686 bp', 'very high — ~500 copies', 'the cloning workhorse', '28.9% of the genome\u2019s bp at full copy number'],
        ['Ti (Agrobacterium tumefaciens)', '~200 kb = 200,000 bp', 'low', 'crown gall genes — the T-DNA cargo', 'the plant biotechnology vector'],
      ],
    },
    {
      kind: 'para',
      text: 'The R in R plasmid stands for resistance, and the history deserves one careful paragraph because examinations price it. In the 1950s, Japanese hospitals watched Shigella dysentery isolates step across drugs: a strain treatable with sulfonamides one year returned the next resistant to sulfonamides AND tetracycline AND chloramphenicol together. The resistance travelled as packages — R plasmids — and moved between species of the Enterobacteriaceae, which is why the register mattered beyond one ward. The chemistry of the commonest resistance is named: beta-lactamase, an enzyme that hydrolyses the beta-lactam ring of penicillin and its relatives. One circle of DNA carrying one gene made the antibiotic era negotiable; the genetics of how the circle travels is this lesson\u2019s next section, and it rides the very pilus 2.3 built.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'plasmid', def: 'A circular double-stranded DNA molecule with its own replication origin, replicating independently of the chromosome; extra genetic cargo that confers phenotypic characters such as antibiotic resistance.' },
        { term: 'episome', def: 'A plasmid that can also integrate into the chromosome and replicate as part of it — the F plasmid is the named episome; integrated F is the Hfr state, the genetics book’s mapping tool.' },
        { term: 'R plasmid', def: 'A resistance plasmid carrying genes such as beta-lactamase; named from the 1950s Japan Shigella register, where multi-drug resistance moved between enteric bacteria as transferable packages.' },
        { term: 'beta-lactamase', def: 'The resistance enzyme that hydrolyses the beta-lactam ring of penicillins; the named chemistry behind the commonest R-plasmid phenotype.' },
        { term: 'Ti plasmid', def: 'The ~200 kb tumour-inducing plasmid of Agrobacterium tumefaciens; a segment (T-DNA) transfers into the plant genome, causing crown gall — and making Ti the vector of plant biotechnology.' },
        { term: 'colicin', def: 'An antibacterial protein secreted by E. coli strains carrying a Col plasmid such as ColE1 (6,646 bp); the classic register for studying plasmid copy control.' },
      ],
    },

    /* ================================================================ */
    /* 3. copy number and the episome                                   */
    /* ================================================================ */
    { kind: 'heading', text: 'Copy Number and the Episome' },
    {
      kind: 'para',
      text: 'Plasmids fall into two copy classes, and the classes matter more than the sizes. HIGH-COPY plasmids — pUC18 is the textbook member — ride at hundreds of copies per cell because their replication control is loose: the origin fires again and again during the cell\u2019s own cycle. LOW-COPY plasmids — the F plasmid holds 1\u20132 copies — run tight control, often with active partition systems that push one copy into each daughter at cell division. The trade is yield against stability: hundreds of circles give bulk DNA but tax the cell; one or two give faithful inheritance but little inventory. Figure 1\u2019s gallery plus the copy column of the census table now combine into one arithmetic, and the arithmetic is the section\u2019s whole point.',
    },
    {
      kind: 'derivation',
      title: 'The copy-number census: five hundred small circles',
      statement: 'pUC18 is 2,686 bp long and rides at about 500 copies per cell. How much DNA does the fleet carry, and what share of the genome\u2019s base pairs is that?',
      steps: [
        {
          label: 'Total the plasmid DNA',
          formula: '500 \\times 2{,}686 = 1{,}343{,}000\\ \\text{bp}',
          explanation: 'Copies multiply size: five hundred circles of 2,686 letters each make 1,343,000 letters of plasmid DNA in one cell.',
        },
        {
          label: 'Convert to megabases',
          formula: '1{,}343{,}000\\ \\text{bp} = 1.343\\ \\text{Mb} \\approx 1.34\\ \\text{Mb}',
          explanation: 'A megabase is a million bases; the pUC18 fleet is 1.34 Mb of DNA — a third of a chromosome\u2019s worth, inside the plasmid compartment.',
        },
        {
          label: 'Share of the genome',
          formula: '\\frac{1{,}343{,}000}{4{,}639{,}221} \\times 100 = 28.94883\\%',
          explanation: 'Divide by the chromosome\u2019s 4,639,221 bp and multiply by 100: 28.94883%, printed as 28.9% at one decimal.',
        },
        {
          label: 'Compare one copy',
          formula: '\\frac{2{,}686}{4{,}639{,}221} \\times 100 = 0.0579\\%',
          explanation: 'One circle alone is 0.058% of the genome\u2019s base pairs — the copy number, not the circle, makes the census.',
        },
        {
          label: 'State the inversion',
          formula: '1{,}343{,}000 > 200{,}000 > 100{,}000',
          explanation: 'The smallest circle at 500 copies carries more DNA than the Ti circle (200,000 bp) and the F circle (100,000 bp) at their single copies — the small circle is not small in census.',
        },
      ],
      result: '$500 \\times 2{,}686 = 1{,}343{,}000$ bp $= 1.34$ Mb $= 28.9\\%$ of the genome\u2019s base pairs — copy number, not size, sets the plasmid census.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The small circle is not small in census',
      text: 'Two percentages anchor this section: 2.16% and 28.9%. The first is the F plasmid\u2019s share by length; the second is pUC18\u2019s share by INVENTORY — length times copies. The lesson inside the lesson: what counts in a cell is total molecules, not the size of one. A 2,686-bp circle held 500 times is 1,343,000 bp of DNA — 28.9% of the genome\u2019s base pairs — while a circle 37 times larger, held once, is only 2.16%. Copy number is the multiplier that turns the smallest circle in the gallery into the biggest DNA compartment.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The copy-number trap',
      text: 'The standing examination trap: \u201cpUC18 is the smallest plasmid, so it contributes the least DNA.\u201d Exactly backwards. Size is per circle; contribution is per CELL. Compare honestly: one pUC18 circle is 0.058% of the genome\u2019s bp, but 500 copies lift the fleet to 28.9% — while the 37-times-bigger F plasmid, at 1\u20132 copies, never leaves the 2\u20134% range. Whenever a question prices plasmid DNA, ask for the copy number before you answer.',
    },
    {
      kind: 'para',
      text: 'One more word earns its place in the vocabulary: EPISOME. The F plasmid is called an episome because it can live two lives — as an independent circle, replicating in the cytoplasm like any plasmid, or INTEGRATED into the chromosome itself, replicating as part of it. Integration rewrites the conjugation arithmetic of the next section: an integrated F drags the whole chromosome into the transfer, producing the Hfr state (high frequency of recombination) that the genetics book uses to draw chromosome maps. The genetics book owns the mapping; here, name the state once — F integrated is Hfr — and keep the census clean.',
    },
    {
      kind: 'para',
      text: 'Copy control deserves its mechanism sentence, because \u201cloose\u201d and \u201ctight\u201d hide a real craft. A high-copy plasmid regulates itself with a small antisense RNA: the more copies accumulate, the more inhibitor the cell makes, and the fleet settles at its ceiling \u2014 pUC18\u2019s ~500 \u2014 without ever consulting the chromosome. A low-copy plasmid adds active partition: paired sites and motor proteins that push one copy into each daughter at cell division, the same discipline the chromosome\u2019s own segregation uses. The lesson generalises: copy number is not an accident of size but a maintained policy, and the two classes exist because evolution priced yield and stability differently in different niches. pUC18\u2019s policy is a laboratory\u2019s gain; F\u2019s is the cell\u2019s.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the F plasmid\u2019s share, every column shown',
      steps: [
        'Sol. Set the two census numbers side by side and let every column carry one move: size, ratio, percentage, rounding, check.',
        'Take the sizes: the F plasmid is about 100 kb, i.e. $100{,}000$ bp; the K-12 chromosome is $4{,}639{,}221$ bp (the 2.1 census).',
        'Now the ratio: $100{,}000 / 4{,}639{,}221 = 0.0215553$ — the circle is one forty-sixth of the genome\u2019s length, since $4{,}639{,}221 / 100{,}000 \\approx 46$.',
        'So the percentage: $0.0215553 \\times 100 = 2.15553\\%$, printed as 2.16% at two decimals.',
        'Check the rounding: to one decimal the share reads about 2.2% — the form the prose and the examination boards use; and $100/46.39 \\approx 2.16$ confirms it from the chromosome\u2019s side.',
        'Hence the F plasmid is 2.16% (about 2.2%) of the chromosome\u2019s base pairs: one small circle, one fiftieth of the genome.',
      ],
      answer: 'F = 100,000 bp = 2.15553% of 4,639,221 bp — 2.16% at two decimals, about 2.2% rounded once.',
    },

    /* ================================================================ */
    /* 4. the conjugation payoff                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The Conjugation Payoff' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The conjugation census law',
      text: 'In conjugation between an F\u207a donor and an F\u207b recipient, the F plasmid replicates and one copy transfers through the sex pilus bridge into the recipient. The census law: F\u207a \u00d7 F\u207b \u2192 BOTH F\u207a. Thus, the donor keeps its plasmid AND the recipient gains one — the F\u207a state is infectious, spreading without any dilution of the donor.',
    },
    {
      kind: 'para',
      text: 'Lesson 2.3 built the hardware and promised the payoff: sex pili, 1\u201310 per cell, pilin subunits assembled — and the register naming Lederberg and Tatum, 1946, deferred. The promise is paid here. The F\u207a donor extends a sex pilus to an F\u207b recipient; the cells are drawn into contact; a nuclease cuts one strand of the F circle at its origin of transfer; and a single-stranded copy threads across the bridge while the donor re-synthesizes its own strand and the recipient copies the complement. Figure 2 stages the whole event. The result is the census law at the heart of the diagram: the donor remains F\u207a, the recipient converts to F\u207a, and the culture\u2019s F\u207a fraction only grows.',
    },
    { kind: 'figure', caption: 'Figure 2 — the conjugation payoff: the F\u207a donor builds the sex pilus bridge of 2.3, one copy of the F plasmid crosses (the chromosome stays put), and the census law closes the diagram — F\u207a \u00d7 F\u207b \u2192 both F\u207a, the recipient converted into a donor itself.', svg: cell2DFig2({ aria: 'Two bacterial cells joined by a sex pilus bridge: the donor cell labelled F plus carries an F plasmid circle and hands a copy across the bridge to the recipient cell labelled F minus, which becomes F plus itself; a band states the census law that F plus times F minus gives both F plus.' }) },
    {
      kind: 'para',
      text: 'Two consequences carry the section\u2019s exam weight. First, the epidemiological one: an R plasmid that also carries transfer genes spreads through a population exactly like F — every conjugation converts another cell to donor state, which is why the 1950s Japan register escalated from one drug to several so fast. Resistance is not inherited slowly down a lineage; it is transferred horizontally, one pilus bridge at a time. Second, the completeness one: this lesson names the other two bacterial gene traffics — transformation, the uptake of naked DNA, and transduction, DNA moved inside a phage coat — and defers them to the genetics book. The no-duplication contract of this library holds: name, define in one line, cross-reference, and move on.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the copy-number arithmetic, staged as a census',
      steps: [
        'Sol. Census arithmetic: multiply copies by size, convert, divide by the genome, and state the share.',
        'Take the fleet: 500 copies \u00d7 2,686 bp = $1{,}343{,}000$ bp of plasmid DNA.',
        'So in megabases: $1{,}343{,}000$ bp $= 1.343$ Mb — call it 1.34 Mb of DNA inside one cell\u2019s plasmid compartment.',
        'Now the share: $1{,}343{,}000 / 4{,}639{,}221 \\times 100 = 28.94883\\%$ — 28.9% at one decimal.',
        'Compare one copy: $2{,}686 / 4{,}639{,}221 \\times 100 = 0.0579\\%$ — five hundred small percentages compound into the census.',
        'Hence the 2.7-kb circle at 500 copies carries 1,343,000 bp = 28.9% of the genome\u2019s base pairs — more than the Ti and F circles combined at their own copies.',
      ],
      answer: '500 \u00d7 2,686 = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp (one copy alone: 0.058%).',
    },

    /* ================================================================ */
    /* 5. the endospore                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Endospore: Survival\u2019s Hardest Form' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Endospore — the formal statement',
      text: 'An endospore is said to be an endospore when it is a dormant, non-reproductive structure formed INSIDE a vegetative bacterial cell: a dried cytoplasmic core carrying the chromosome, wrapped in an inner membrane, a peptidoglycan cortex, protein coats and (in some species) an exosporium. Thus, endospore $\u2260$ offspring: it is one cell become one spore, built to survive, not to multiply.',
    },
    {
      kind: 'para',
      text: 'The census of spore-formers is short, and examinations price the shortness: essentially two genera of Gram-positive bacteria, BACILLUS and CLOSTRIDIUM, both named in the Gram-positive register of 2.2. Bacillus is aerobic; Clostridium is anaerobic — and the anaerobe\u2019s spores are the clinical register: Clostridium tetani (tetanus), Clostridium botulinum (botulism), Clostridium perfringens (gas gangrene), with Bacillus anthracis (anthrax) holding the aerobic side. The medical logic follows directly from the chemistry to come: a structure that survives boiling for hours survives neglect, dust, and decades in soil, and re-enters a patient when the conditions ripen. The spore is why these names appear in sterilization chapters as often as in pathology ones.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Cohn 1876 — the discovery register, and Tyndall\u2019s answer',
      text: 'In 1876 the German botanist Ferdinand Cohn described heat-resistant bodies in Bacillus subtilis that rode through BOILING — the discovery of the endospore, and the first honest proof that boiling is not sterilization. His contemporary John Tyndall, fighting the same problem in his broth experiments, answered within the year (1876\u20131877) with intermittent boiling — boil, rest to let the survivors germinate into vulnerable vegetative cells, boil again — the procedure still taught as TYNDALLIZATION. The two registers belong together: Cohn found the survivor, Tyndall built the workaround, and both predate the autoclave that finally ended the argument.',
    },
    {
      kind: 'para',
      text: 'Figure 3 draws the cross-section, and the layers should be learned in order, from the inside out, because the examination asks for the order. The CORE is the prize: the dried cytoplasm with the folded chromosome and the calcium dipicolinate, the chemistry of survival itself. Around it the INNER MEMBRANE seals the core. Then the CORTEX — loosely cross-linked peptidoglycan, the 2.2 wall craft revisited with the cross-links deliberately loosened — which keeps the core dehydrated while the spore matures. Then the COAT, layers of tough protein, the spore\u2019s armour. And in some species an outermost flap, the EXOSPORIUM. One cell, five layers, and the water priced at the bottom of the figure.',
    },
    { kind: 'figure', caption: 'Figure 3 — the endospore in section: the green core (dried cytoplasm with the chromosome squiggle and calcium-dipicolinate dots), the inner membrane, the amber cortex of loose peptidoglycan, the orange protein coat and the dashed exosporium of some species — with the two chemistry pins: calcium dipicolinate at 5\u201315% of dry weight (pin about 10%) and core water at 10\u201325% of the vegetative level.', svg: cell2DFig3({ aria: 'Nested cross-section of an endospore: a green core containing a chromosome squiggle and dipicolinate dots, an inner membrane, an amber cortex labelled loose peptidoglycan, an orange protein coat and a dashed exosporium, each with leader labels, plus annotations giving calcium dipicolinate as 5 to 15 percent of dry weight and core water as 10 to 25 percent of the vegetative level.' }) },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'The core — the dried cytoplasm: chromosome folded around calcium dipicolinate, water cut to 10\u201325% of the vegetative level.',
        'The inner membrane — the core\u2019s gatekeeper, a phospholipid bilayer around the dried centre.',
        'The cortex — loosely cross-linked peptidoglycan, the 2.2 craft loosened to keep the core dry.',
        'The coat — layers of tough protein, the spore\u2019s armour against chemicals and lytic enzymes.',
        'The exosporium — an outermost flap present in some species only.',
      ],
    },
    {
      kind: 'derivation',
      title: 'The chemistry of survival: drying and dipicolinate',
      statement: 'Why does a spore ride through boiling? Combine the two pinned chemistry numbers — the core\u2019s water and its calcium dipicolinate — and watch the heat ladder fall out.',
      steps: [
        {
          label: 'The core is dried',
          formula: '10\\%\\text{--}25\\%\\ \\text{of the vegetative water}',
          explanation: 'Sporulation pumps water out: the core holds one tenth to one quarter of the water a growing cell keeps. Enzymes need water to work; a dried core is a paused cell, not a dead one.',
        },
        {
          label: 'The protectant loads in',
          formula: '5\\%\\text{--}15\\%\\ \\text{of spore dry weight} \\; (\\text{pin } 10\\%)',
          explanation: 'Calcium dipicolinate — a Ca\u00b2\u207a ion chelated by dipicolinic acid — is deposited to about 10% of the dry weight. No other cellular compartment carries the chelate at this density.',
        },
        {
          label: 'Why the pair protects',
          formula: '\\text{low water} + \\text{Ca-DPA} \\Rightarrow \\text{proteins and DNA stabilised}',
          explanation: 'The chelate replaces water around proteins and ties up free ions; with the chromosome folded against it, the wet chemistry that denatures at heat has nothing left to denature.',
        },
        {
          label: 'The consequence on the ladder',
          formula: '100\\,^\\circ\\text{C}: \\text{survivable hours} \\quad 121\\,^\\circ\\text{C}: \\text{killed in 15\\text{--}20 min}',
          explanation: 'Boiling cannot break the dried, chelated core; the autoclave\u2019s 121 \u00b0C at 15 psi finally can — 21 \u00b0C beyond boiling, with steam pressure wetting the spore so the heat conducts inward.',
        },
      ],
      result: 'Drying to 10\u201325% of vegetative water plus calcium dipicolinate at 5\u201315% of dry weight (pin about 10%) buys hours at 100 \u00b0C; only the autoclave standard — 121 \u00b0C, 15 psi, 15\u201320 minutes — closes the account.',
    },
    {
      kind: 'para',
      text: 'The heat ladder deserves its own figure because the examination prices its ORDER, not just its endpoints. Figure 4 lays the regimes on one temperature axis. The vegetative cell, plain wet chemistry, dies near 60\u201370 \u00b0C — the pasteurization range. Boiling at 100 \u00b0C kills every vegetative cell in minutes, and yet the spores ride through it for hours: this is Cohn\u2019s 1876 observation restated as a ladder rung. The autoclave runs at 121 \u00b0C — 21 \u00b0C beyond boiling — held for 15\u201320 minutes at 15 psi, and that combination finally denatures the dried core. The pressure is not decoration: steam at 15 psi both reaches 121 \u00b0C and wets the spore, delivering the heat into the core that dry heat alone would struggle to conduct.',
    },
    { kind: 'figure', caption: 'Figure 4 — the heat ladder on one temperature axis: the vegetative kill band near 60\u201370 \u00b0C, the endospores\u2019 survival run straight through the boiling point at 100 \u00b0C, and the autoclave marker at 121 \u00b0C with its settings (15 psi, 15\u201320 min) — the 21 \u00b0C margin between boiling and the autoclave is the ladder\u2019s final rung.', svg: cell2DFig4({ aria: 'A temperature axis from 60 to 121 degrees Celsius with a red band showing vegetative cells killed near 60 to 70 degrees, an amber band showing endospores surviving boiling for hours past the boiling point line at 100 degrees, and a red autoclave marker at 121 degrees with 15 psi for 15 to 20 minutes, the 21 degree margin annotated between the lines.' }) },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The sterilization ladder — the law',
      text: 'Disinfection and sterilization are different rungs, and the endospore draws the line. Boiling (100 \u00b0C) disinfects: it kills vegetative pathogens but leaves endospores alive for hours. Sterilization — the destruction of ALL viable forms including spores — requires the autoclave standard: 121 \u00b0C at 15 psi for 15\u201320 minutes. Pasteurization, boiling, tyndallization and autoclaving form an ordered ladder; a question that offers \u201cboiling sterilizes\u201d is wrong by exactly one rung.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the heat ladder: ordering the sterilization regimes',
      steps: [
        'Sol. Rank the regimes by the temperatures they reach and the targets they kill, then explain the top rung.',
        'Regime one: the vegetative cell — plain wet chemistry, proteins denaturing near 60\u201370 \u00b0C; boiling water (100 \u00b0C) kills every vegetative cell in minutes.',
        'Regime two: boiling against endospores — the dried, dipicolinate-loaded core rides out 100 \u00b0C for hours; Tyndall\u2019s intermittent boiling (1876\u20131877) works by letting survivors germinate, then boiling the vulnerable vegetative cells again.',
        'Regime three: the autoclave — 121 \u00b0C at 15 psi for 15\u201320 minutes; the 21 \u00b0C margin beyond boiling, with steam under pressure wetting the spore, finally denatures the dried core.',
        'So the ordering: pasteurization < boiling < tyndallization < autoclave — each rung bought by temperature, pressure and time, and only the last rung sterilizes.',
        'Hence the exam law: boiling disinfects, the autoclave sterilizes — 121 \u00b0C, 15 psi, 15\u201320 minutes is the standard that ends the spore\u2019s account.',
      ],
      answer: 'vegetative cells die near 60\u201370 \u00b0C; boiling (100 \u00b0C) kills vegetative cells but spores survive hours; the autoclave — 121 \u00b0C, 15 psi, 15\u201320 min — kills the spore.',
    },

    /* ================================================================ */
    /* 6. the one-in-one-out law                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The One-In-One-Out Law' },
    {
      kind: 'para',
      text: 'Now the law that separates the spore from every reproductive structure a student has met. Binary fission multiplies: one cell becomes two, and the arithmetic compounds. Sporulation does not: ONE vegetative cell converts itself into ONE endospore, and on germination that ONE spore returns exactly one vegetative cell. The population\u2019s count never grows — one in, one out. Compare honestly: ten rounds of binary fission multiply a culture by 2\u00b9\u2070 = 1,024, while ten rounds of sporulation leave it at \u00d71. The endospore is a survival state, a chrysalis, not a birth; the cell that sporulates is the same cell, paused and armoured.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The exam\u2019s trap: \u201cthe spore reproduces\u201d',
      text: 'The standing misconception the examinations recycle: \u201cbacteria reproduce by forming spores.\u201d No. Reproduction multiplies the count; sporulation keeps it at one-for-one — one vegetative cell \u2192 one endospore \u2192 one vegetative cell. The safe formulation for every marking scheme: the endospore is a survival and dormancy structure, NOT a reproductive structure; multiplication in bacteria happens by binary fission. A question offering \u201creproduction\u201d beside \u201cdormancy\u201d wants \u201cdormancy\u201d.',
    },
    {
      kind: 'derivation',
      title: 'The reproduction ledger: fission against sporulation',
      statement: 'Binary fission doubles a population each generation; sporulation does not. Score ten rounds of each and read the law off the ledger.',
      steps: [
        {
          label: 'Fission\u2019s compound interest',
          formula: '2^{10} = 1{,}024',
          explanation: 'Ten doublings multiply the population by 2 ten times over: 1,024 descendants from one cell.',
        },
        {
          label: 'Sporulation\u2019s flat line',
          formula: '1 \\times 1 \\times \\cdots \\times 1 = 1',
          explanation: 'One vegetative cell makes ONE endospore; germination returns one cell. Ten rounds still leave the count where it began.',
        },
        {
          label: 'Five generations, for scale',
          formula: '2^{5} = 32 \\quad \\text{against} \\quad 1',
          explanation: 'Even five doublings outnumber sporulation thirty-two to one — the gap is not marginal, it is exponential against constant.',
        },
        {
          label: 'Read the ledger',
          formula: '\\Delta N_{\\text{spore}} = 0 \\neq \\Delta N_{\\text{fission}}',
          explanation: 'Sporulation changes the cell\u2019s state, not the cell\u2019s count — which is exactly why it is not reproduction.',
        },
      ],
      result: 'Binary fission after 10 generations: $\u00d7\\,1{,}024$. Sporulation after the same ten: $\u00d7\\,1$. The one-in-one-out law is a survival ledger, not a birth register.',
    },
    {
      kind: 'para',
      text: 'Where the spore sits inside the mother cell is the last census, and microscopy reads it directly. The position is diagnostic — Figure 3\u2019s circle is drawn central, but the species place the circle differently — and Table 2 prices the three positions with their named examples. TERMINAL spores sit at the very end of the cell and swell it into a drumstick: Clostridium tetani is the examination\u2019s named case, the drumstick bacillus drawn in every textbook. SUBTERMINAL spores sit just off the end — Clostridium perfringens shows it — and CENTRAL spores occupy the middle, the Bacillus subtilis look. Position plus shape is often enough to put a name on an unstained genus, which is why the table is worth memorising as a triple.',
    },
    {
      kind: 'table',
      caption: 'The position census: where the endospore sits, and the named example each position carries.',
      head: ['Position', 'Where the spore sits', 'The look', 'The named example'],
      rows: [
        ['terminal', 'at the very end of the cell', 'the end swells: the drumstick bacillus', 'Clostridium tetani'],
        ['subterminal', 'just inside the end', 'a bulge off-centre, the end free', 'Clostridium perfringens'],
        ['central', 'the middle of the cell', 'a spindle, ends equal', 'Bacillus subtilis'],
      ],
    },

    /* ================================================================ */
    /* 7. the lesson's cards                                            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lesson\u2019s Recall Cards' },
    {
      kind: 'para',
      text: 'Two blocks of carry-out before the examination corner: the definitions the flashcards will harvest, and the formula cards the revision sheet will aggregate. The terms below finish the vocabulary this lesson opened; the cards compress the three arithmetics and the one law that every marking scheme prices.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'endospore', def: 'A dormant, non-reproductive, heat-resistant structure formed inside a vegetative cell of Bacillus or Clostridium: dried core, inner membrane, cortex, coat, exosporium; survives boiling for hours, killed by the autoclave.' },
        { term: 'cortex', def: 'The endospore\u2019s layer of loosely cross-linked peptidoglycan between the inner membrane and the coat; the 2.2 wall craft loosened so the core stays dehydrated.' },
        { term: 'dipicolinic acid', def: 'The chelating acid of the spore core, bound with a Ca\u00b2\u207a ion as calcium dipicolinate — 5\u201315% of the spore\u2019s dry weight (pin about 10%) and a cornerstone of heat resistance.' },
        { term: 'exosporium', def: 'The outermost flap-like layer of the endospore in some species, lying outside the protein coat.' },
        { term: 'tyndallization', def: 'Tyndall\u2019s intermittent boiling (1876\u20131877): boil, rest to let spores germinate into vegetative cells, boil again — repeated rounds that sterilize heat-labile broths without an autoclave.' },
        { term: 'germination', def: 'The return journey: the endospore takes up water, sheds its coat and cortex, and resumes vegetative life — one spore out, one cell back.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The plasmid share of the genome',
      latex: '\\text{share} = \\frac{\\text{plasmid bp}}{\\text{genome bp}} \\times 100, \\qquad \\text{F: } \\frac{100{,}000}{4{,}639{,}221} \\times 100 = 2.16\\%',
      note: 'The F plasmid\u2019s share of the chromosome\u2019s base pairs — 2.15553% exactly, \u201cabout 2.2%\u201d rounded once. The Ti plasmid\u2019s share: 4.3%; ColE1\u2019s: 0.14%.',
    },
    {
      kind: 'formula',
      name: 'The copy-number census',
      latex: '\\text{plasmid bp in cell} = \\text{copies} \\times \\text{bp per copy}, \\qquad 500 \\times 2{,}686 = 1{,}343{,}000\\ \\text{bp} = 28.9\\%',
      note: 'Length times copies gives the census: the smallest circle in the gallery carries 1.34 Mb — 28.9% of the genome\u2019s base pairs — while F, 37 times bigger, holds 2.16%.',
    },
    {
      kind: 'formula',
      name: 'The autoclave standard',
      latex: 'T = 121\\,^\\circ\\text{C}, \\quad P = 15\\ \\text{psi}, \\quad t = 15\\text{--}20\\ \\text{min}, \\quad 121 - 100 = 21\\,^\\circ\\text{C beyond boiling}',
      note: 'The one standard that sterilizes: moist heat under pressure reaches 121 \u00b0C and ends the spore that survives hours at 100 \u00b0C.',
    },
    {
      kind: 'formula',
      name: 'The one-in-one-out ledger',
      latex: '1\\ \\text{cell} \\rightarrow 1\\ \\text{spore} \\rightarrow 1\\ \\text{cell}, \\quad \\Delta N = 0 \\;\\; \\text{vs fission } 2^{10} = 1{,}024',
      note: 'Sporulation changes state, not count: an endospore is NOT reproduction; binary fission is.',
    },

    /* ================================================================ */
    /* 8. exam corner                                                   */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Germination closes the spore\u2019s account, and its timing is worth one paragraph. When water, warmth and a nutrient signal return, the spore commits in minutes: it takes up water, releases its dipicolinate, sheds coat and cortex, and the core swells back into a vegetative cell \u2014 the SAME cell, one out for one in, ready to divide by fission again. That timing is the clinical register: a sterilized dressing can meet a germinating spore within hours of storage, which is why the food and medical industries price spore COUNTS, not just vegetative counts. The endospore is the prokaryote\u2019s patience made structure: nothing in it multiplies, everything in it waits.',
    },
    { kind: 'heading', text: 'Where Examinations Meet This Lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — the two extras are the boards\u2019 favourite',
      text: 'NEET (Unit I, Cell: the Unit of Life) prices the NCERT line almost verbatim — \u201cplasmids confer unique phenotypic characters such as antibiotic resistance\u201d is a direct quotation target, and the episome/Hfr pairing is a one-mark classic. NEET PG and FMGE price the sterilization register hard: boiling versus the autoclave (121 \u00b0C, 15 psi, 15\u201320 min), tyndallization, and the spore position census with C. tetani\u2019s drumstick are recurring one-liners. CUET biology maps the whole lesson, and the Ti plasmid\u2019s crown-gall-to-vector story is the standard bridge question into biotechnology — where the engineering itself belongs to the biotechnology book, not here. This is an exam-style mapping of syllabus territory, not a quotation of any past paper.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards\u2019 manner, not a reproduction of any past paper. And one marking-scheme habit worth stealing now: when a question asks for the autoclave standard, write all three numbers — 121 \u00b0C, 15 psi, 15\u201320 minutes — because the pressure and the time are where the honest marks hide, exactly as the temperature is.',
    },

    /* ================================================================ */
    /* 9. the lesson in one frame                                       */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lesson In One Frame' },
    {
      kind: 'para',
      text: 'Close the loop, because both halves of this lesson priced OPTIONALITY. The plasmid: a circular double-stranded DNA replicon with its own origin — F (~100 kb, 2.16% of the chromosome, the fertility factor), ColE1 (6,646 bp, colicins), pUC18 (2,686 bp at ~500 copies, whose fleet is 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp), R plasmids (the 1950s Japan Shigella register, beta-lactamase at their head) and Ti (~200 kb, crown gall, the plant biotechnology vector). The episome F can integrate — Hfr, the genetics book\u2019s mapping tool. The conjugation payoff of 2.3\u2019s sex pilus: F\u207a \u00d7 F\u207b \u2192 both F\u207a (Lederberg and Tatum, 1946 — 70 years after Cohn\u2019s spores), which is also how resistance spreads. The endospore: Bacillus and Clostridium; Cohn 1876 and Tyndall\u2019s intermittent boiling 1876\u20131877; five layers from the dried core (chromosome plus calcium dipicolinate at 5\u201315% of dry weight, water at 10\u201325% of vegetative) through inner membrane, cortex and coat to the exosporium; the heat ladder — vegetative cells die near 60\u201370 \u00b0C, spores survive boiling for hours, only the autoclave (121 \u00b0C, 15 psi, 15\u201320 min) kills; and the one-in-one-out law — one cell, one spore, one cell — which is why an endospore is survival, never reproduction. Two extras, one theme: the prokaryote\u2019s genome, wall and membrane, plus a spare circle and a hard pause, cover every examination question this chapter\u2019s boards ask.',
    },

    /* ================================================================ */
    /* 10. quiz                                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Plasmid and the Endospore — five quick checks',
      items: [
        {
          q: 'A DNA molecule is said to be a plasmid — and not a fragment of the chromosome — because it is:',
          options: [
            'a fragment of the bacterial chromosome that copies only when the cell divides',
            'a circular double-stranded DNA molecule with its own replication origin, replicating independently of the chromosome',
            'a linear RNA molecule carrying a few genes for motility',
            'a protein coat assembled outside the membrane for storing toxins',
            'a membrane-bound vesicle that exchanges lipids with the envelope',
          ],
          answer: 1,
          explain: 'The second option is the definition: circular, double-stranded, its OWN replication origin, independent of the chromosome. Option A is the exact opposite — a chromosome fragment must wait for the cell\u2019s division cycle, and it is not a separate replicon. Option C invents a linear RNA plasmid: plasmids are DNA circles. Option D confuses the plasmid with a virus or a spore coat — it is nucleic acid, not protein. Option E invents a vesicle, which belongs to membranes, not to the cytoplasmic replicon census.',
        },
        {
          q: 'pUC18 is 2,686 bp long and rides at about 500 copies per cell in a 4,639,221-bp genome. The plasmid DNA census is:',
          options: [
            '500 \u00d7 2,686 = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s base pairs',
            '2,686 bp = 0.058% \u2014 the copy number does not change the census',
            '500 \u00d7 2,686 = 1,343,000 bp = 2.16% of the genome',
            'about 100% \u2014 the plasmid fleet equals the chromosome',
            '1,343,000 kb = 1,343 Mb, dwarfing the genome a thousandfold',
          ],
          answer: 0,
          explain: 'Census arithmetic is copies times size: 500 \u00d7 2,686 = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp — the first option. Option B prices ONE circle (0.058%) and ignores the 500-fold multiplier. Option C computes the fleet correctly but quotes the F plasmid\u2019s percentage (2.16%) \u2014 a cross-census error. Option D invents equality with the chromosome. Option E drops three orders of magnitude by calling the fleet kilobases: 1,343,000 bp is 1.34 Mb, not 1,343 Mb.',
        },
        {
          q: 'In a conjugation cross between an F\u207a donor and an F\u207b recipient, the census law says:',
          options: [
            'both cells remain as they were \u2014 the pilus is only an anchor',
            'the donor converts to F\u207b after giving up its plasmid',
            'both cells end F\u207b, the plasmid having been degraded',
            'only chromosomal genes transfer; the F plasmid never moves',
            'both cells end F\u207a \u2014 a copy of the F plasmid transfers through the bridge',
          ],
          answer: 4,
          explain: 'The census law: the F circle replicates and one copy crosses, so both cells end F\u207a — the fifth option. Option A treats the sex pilus as a mere anchor and misses the transfer entirely. Option B inverts the economics: the donor re-synthesizes its strand and keeps its plasmid. Option C invents degradation \u2014 nothing destroys the circle. Option D describes the Hfr exception as if it were the rule, and even in Hfr the F origin leads the transfer; the plasmid does move.',
        },
        {
          q: 'Endospores survive boiling for hours. The standard procedure that finally kills them is:',
          options: [
            '60 \u00b0C held for 30 minutes',
            '100 \u00b0C held for 10 minutes',
            '121 \u00b0C at 15 psi for 15\u201320 minutes',
            '80 \u00b0C held for 2 hours',
            'repeated freezing and thawing',
          ],
          answer: 2,
          explain: 'The autoclave standard — 121 \u00b0C, 15 psi, 15\u201320 minutes — is the third option, and its steam pressure is what wets the dried core so the extra 21 \u00b0C conducts inward. Options A, B and D are pasteurization-range temperatures: B is literally boiling, which the spore survives for hours (Cohn, 1876). Option E, freezing\u2013thawing, cannot denature the chelated, dried core at all \u2014 spores shrug off cold. Only moist heat beyond boiling, under pressure, closes the account.',
        },
        {
          q: 'Clostridium tetani takes its drumstick appearance from the position of its endospore. That position is:',
          options: [
            'central \u2014 the spore swells the middle of the cell',
            'subterminal \u2014 the spore sits just off the end',
            'terminal \u2014 the spore swells the end into a drumstick',
            'exosporial \u2014 the spore sits outside the cell',
            'none \u2014 C. tetani does not sporulate',
          ],
          answer: 2,
          explain: 'The drumstick look is the terminal position \u2014 the spore at the very end of the cell swells it \u2014 the third option. Option A describes the central position of Bacillus subtilis, which gives a spindle, not a drumstick. Option B is subterminal, the C. perfringens look, with the end left free. Option D invents a position: the endospore is always formed INSIDE the vegetative cell \u2014 that is what the endo- means. Option E is false: C. tetani is a classic spore-former of the Clostridium register.',
        },
      ],
    },

    /* ================================================================ */
    /* 11. exercises — 15 questions, L1..L6 = 2/3/3/3/2/2               */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The Plasmid and the Endospore — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The census match. Pair each circle with its size and its register: (a) F plasmid; (b) ColE1; (c) pUC18; (d) Ti plasmid; (e) R plasmids.',
              solution: [
                'Sol. Walk Figure 1\u2019s gallery in order, pairing each circle with its size and its claim to fame.',
                '(a) F plasmid: about 100 kb (100,000 bp), low copy at 1\u20132 per cell — the fertility factor; it builds the sex pilus and donates itself in conjugation.',
                '(b) ColE1: 6,646 bp (~6.6 kb) — the colicin plasmid of E. coli, the classic copy-control register.',
                '(c) pUC18: 2,686 bp at about 500 copies — the engineered cloning workhorse.',
                '(d) Ti plasmid of Agrobacterium tumefaciens: about 200 kb — crown gall; the plant biotechnology vector.',
                '(e) R plasmids: resistance circles of varied size — the antibiotic-resistance register, with beta-lactamase at their head.',
                'Hence: F ~100 kb, conjugation; ColE1 6,646 bp, colicins; pUC18 2,686 bp, cloning; Ti ~200 kb, crown gall; R varied, resistance.',
              ],
              answer: '(a) F ~100 kb; (b) ColE1 6,646 bp; (c) pUC18 2,686 bp; (d) Ti ~200 kb; (e) R plasmids \u2014 varied, resistance',
            },
            {
              q: 'The share audit. Compute the F plasmid\u2019s share of the E. coli K-12 chromosome (4,639,221 bp), to two decimals, and give the rounded form the prose prints.',
              solution: [
                'Sol. Convert, divide, multiply, round, check \u2014 five columns, one percentage.',
                'Take the sizes: F is about 100 kb, i.e. $100{,}000$ bp; the chromosome is $4{,}639{,}221$ bp.',
                'Now the ratio: $100{,}000 / 4{,}639{,}221 = 0.0215553$.',
                'So the percentage: $0.0215553 \\times 100 = 2.15553\\%$, printed as 2.16% at two decimals.',
                'Rounded once more the prose says about 2.2%; and the chromosome is about 46 times the circle, so $100 / 46.39 \\approx 2.16$ checks it from the other side.',
                'Hence the F plasmid is 2.16% (about 2.2%) of the chromosome\u2019s base pairs.',
              ],
              figures: [
                {
                  caption: 'The plasmid-share ruler: the chromosome bar (4,639,221 bp) with the F plasmid\u2019s 100,000-bp slice marked orange \u2014 2.16% of the length, drawn to scale.',
                  svg: cell2DS1({ aria: 'A horizontal bar representing the chromosome of 4,639,221 base pairs with a small orange slice at the left end representing the F plasmid at 100,000 base pairs, labelled 2.16 percent, with the chromosome labelled 100 percent.' }),
                },
              ],
              answer: '2.16% of the chromosome\u2019s bp (about 2.2% rounded once)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The copy census. pUC18 is 2,686 bp at about 500 copies per cell. Compute the total plasmid DNA in bp and Mb, and its share of the 4,639,221-bp genome\u2019s base pairs.',
              solution: [
                'Sol. Copies multiply size; the genome divides the total; the percentage states the census.',
                'Now the fleet: $500 \\times 2{,}686 = 1{,}343{,}000$ bp of plasmid DNA.',
                'So in megabases: $1{,}343{,}000$ bp $= 1.343$ Mb \u2014 call it 1.34 Mb.',
                'Now the share: $1{,}343{,}000 / 4{,}639{,}221 \\times 100 = 28.94883\\%$ \u2014 28.9% at one decimal.',
                'Check against one copy: $2{,}686 / 4{,}639{,}221 = 0.0579\\%$; five hundred such percentages compound into the census \u2014 the smallest circle outweighs the Ti and F circles combined.',
                'Hence 500 copies of pUC18 carry 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s base pairs.',
              ],
              figures: [
                {
                  caption: 'The copy-number bar: the chromosome (4,639,221 bp) full length, the 500-copy pUC18 fleet (1,343,000 bp = 28.9%) at about three-tenths of it, and one lone pUC18 circle a hairline wide.',
                  svg: cell2DS2({ aria: 'Three horizontal bars: the chromosome at 4,639,221 base pairs full width, the 500 copy pUC18 census at 1,343,000 base pairs about 28.9 percent of the width, and a single pUC18 circle of 2,686 base pairs a hairline wide, showing the small circle is not small in census.' }),
                },
              ],
              answer: '1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp',
            },
            {
              q: 'One circle alone. What share of the 4,639,221-bp genome is a single pUC18 molecule (2,686 bp)? Give three decimals, and compare with the 500-copy census.',
              solution: [
                'Sol. One division and one multiplication \u2014 then the contrast.',
                'Now the single circle: $2{,}686 / 4{,}639{,}221 = 0.000579$; times 100 is $0.0579\\%$ \u2014 about 0.058% at three decimals.',
                'So one circle is a two-thousandth of the genome\u2019s length: the chromosome is about 1,727 times one pUC18 molecule.',
                'Compare the fleet: $0.0579\\% \\times 500 \\approx 28.9\\%$ \u2014 copy number, not circle size, makes the census.',
                'Hence a single pUC18 is 0.058% of the genome\u2019s bp; 500 copies lift the fleet to 28.9%.',
              ],
              answer: 'a single circle: 0.058% (0.0579% exactly); 500 copies: 28.9%',
            },
            {
              q: 'The Ti audit. The Ti plasmid is about 200 kb. (a) Its share of the 4,639,221-bp chromosome? (b) How many times the F plasmid (100 kb) is it? (c) How many times smaller than the chromosome is it?',
              solution: [
                'Sol. Three ratios off one genome.',
                'Now (a): $200{,}000 / 4{,}639{,}221 \\times 100 = 4.31107\\%$ \u2014 about 4.3% of the chromosome\u2019s bp.',
                'So (b): $200{,}000 / 100{,}000 = 2$ \u2014 the Ti plasmid is exactly twice the F plasmid.',
                'And (c): $4{,}639{,}221 / 200{,}000 \\approx 23$ \u2014 the chromosome is about 23 times the Ti circle.',
                'Hence Ti is about 4.3% of the chromosome, twice F, and one twenty-third of the genome\u2019s length.',
              ],
              answer: '(a) about 4.3%; (b) 2 times F; (c) about 23 times smaller than the chromosome',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The reproduction ledger. A vegetative culture could double 10 times in one shift; a sporulating culture converts cells to spores instead. Compare the population multipliers and state the law.',
              solution: [
                'Sol. Fission compounds; sporulation does not.',
                'Now fission: $2^{10} = 1{,}024$ \u2014 ten doublings multiply the population a thousandfold.',
                'So sporulation: one vegetative cell \u2192 ONE endospore \u2192 one vegetative cell on germination \u2014 the multiplier is 1, every round.',
                'Compare at five generations: $2^{5} = 32$ against 1 \u2014 the gap is already thirty-two-fold.',
                'Read the law: one cell \u2192 one spore \u2192 one cell; the count never grows, so the endospore is a survival state, not a reproductive one.',
                'Hence fission \u00d7 1,024 in ten generations against sporulation \u00d7 1: the one-in-one-out law \u2014 an endospore is NOT reproduction.',
              ],
              figures: [
                {
                  caption: 'The one-in-one-out ledger: binary fission\u2019s doubling bars (1, 2, 4, 8, 16 across five generations, \u00d71,024 after ten) against sporulation\u2019s flat bar at \u00d71.',
                  svg: cell2DS4({ aria: 'Left, five green bars doubling in height labelled 1, 2, 4, 8 and 16 for generations one to five, with a note that ten generations give 1,024 fold. Right, a single flat teal bar labelled times 1 for sporulation, one cell to one spore to one cell.' }),
                },
              ],
              answer: 'binary fission \u00d71,024 against sporulation \u00d71 \u2014 the one-in-one-out law (not reproduction)',
            },
            {
              q: 'The colicin factor. ColE1 is 6,646 bp. (a) Its share of the 4,639,221-bp chromosome? (b) How many times the pUC18 circle (2,686 bp) is ColE1?',
              solution: [
                'Sol. Two ratios, one circle.',
                'Now (a): $6{,}646 / 4{,}639{,}221 \\times 100 = 0.1432568\\%$ \u2014 about 0.14% of the chromosome\u2019s bp.',
                'So (b): $6{,}646 / 2{,}686 = 2.4743$ \u2014 ColE1 is 2.47 times the pUC18 circle (2.5 at one decimal).',
                'Read it: ColE1 is smaller than F by far (6,646 against 100,000 bp) yet still bigger than the cloning workhorse.',
                'Hence ColE1 is about 0.14% of the chromosome and about 2.47 times pUC18.',
              ],
              answer: '(a) about 0.14%; (b) 2.47 times pUC18 (about 2.5)',
            },
            {
              q: 'Size against copy. (a) How many times the pUC18 circle (2,686 bp) is the F plasmid (100,000 bp)? (b) How many times the F plasmid\u2019s DNA does the 500-copy pUC census carry?',
              solution: [
                'Sol. Two divisions: one on size, one on census.',
                'Now (a): $100{,}000 / 2{,}686 = 37.23$ \u2014 F is about 37 times the pUC18 circle.',
                'So (b): $1{,}343{,}000 / 100{,}000 = 13.43$ \u2014 the pUC census carries 13.4 times the DNA the F plasmid does.',
                'Read the inversion: the bigger circle loses on census because copy number, not length, sets the fleet\u2019s total.',
                'Hence F is about 37 times pUC18 in size, but the 500-copy census outweighs F by 13.4-fold.',
              ],
              answer: '(a) 37.2 times; (b) 13.4 times',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The sterilization audit. A laboratory has a boiling water bath (100 \u00b0C) and an autoclave (121 \u00b0C, 15 psi). (a) The autoclave\u2019s temperature margin over boiling? (b) Which regime sterilizes, and why does boiling fail?',
              solution: [
                'Sol. One subtraction, then the biology of the margin.',
                'Now (a): $121 - 100 = 21$ \u2014 the autoclave runs 21 \u00b0C beyond the boiling point, with steam under 15 psi of pressure.',
                'So (b): the autoclave sterilizes (121 \u00b0C for 15\u201320 minutes); boiling disinfects only.',
                'Why boiling fails: the spore core is dried to 10\u201325% of vegetative water and loaded with calcium dipicolinate (5\u201315% of dry weight), so wet-heat denaturation stalls \u2014 spores ride out 100 \u00b0C for hours, as Cohn watched B. subtilis do in 1876.',
                'The pressure\u2019s role: steam at 15 psi wets the spore and conducts heat, so the 21 \u00b0C margin is delivered into the core.',
                'Hence 21 \u00b0C and pressure close the account: boiling survivable for hours, the autoclave standard (121 \u00b0C, 15 psi, 15\u201320 min) kills.',
              ],
              figures: [
                {
                  caption: 'Boiling against the autoclave: the amber boiling bar (100 \u00b0C) beside the red autoclave bar (121 \u00b0C, 15 psi) \u2014 the 21 \u00b0C margin separates hours of survival from a clean kill.',
                  svg: cell2DS3({ aria: 'Two bars side by side: an amber bar labelled boiling at 100 degrees Celsius under which spores survive for hours, and a red bar labelled autoclave at 121 degrees Celsius and 15 psi under which 15 to 20 minutes ends the spore, with the 21 degree margin noted below.' }),
                },
              ],
              answer: '(a) 21 \u00b0C; (b) the autoclave sterilizes \u2014 boiling leaves spores alive for hours',
            },
            {
              q: 'The dipicolinate audit. Calcium dipicolinate is 5\u201315% of a spore\u2019s dry weight (pin about 10%). For a spore of 1.0 g dry weight, give the mass range and the mid estimate.',
              solution: [
                'Sol. Percent of dry weight is a proportion: multiply the dry weight by each bound.',
                'Now the bounds: $1.0 \\times 0.05 = 0.05$ g and $1.0 \\times 0.15 = 0.15$ g \u2014 the 5\u201315% register.',
                'So the mid estimate: $1.0 \\times 0.10 = 0.10$ g \u2014 about a tenth of the spore\u2019s dry mass is one chelate.',
                'Read it: that much calcium dipicolinate replaces water around proteins and the folded chromosome \u2014 the chemistry behind hours at 100 \u00b0C.',
                'Hence 0.05\u20130.15 g, with the mid estimate 0.10 g of calcium dipicolinate in a 1.0 g spore.',
              ],
              answer: '0.05\u20130.15 g; mid estimate 0.10 g',
            },
            {
              q: 'The history audit. Cohn described the heat-resistant spore in 1876; Tyndall\u2019s intermittent boiling followed in 1876\u20131877; Lederberg and Tatum demonstrated conjugation in 1946. Compute the intervals.',
              solution: [
                'Sol. Three dates, three subtractions.',
                'Now Tyndall after Cohn: $1877 - 1876 = 1$ \u2014 tyndallization followed the discovery within a year; both sit in the 1876\u20131877 register.',
                'So conjugation after Cohn: $1946 - 1876 = 70$ \u2014 seventy years between the spore\u2019s discovery and the plasmid\u2019s traffic being demonstrated.',
                'And conjugation after Tyndall\u2019s last year: $1946 - 1877 = 69$.',
                'Read it: the two halves of this lesson were discovered 70 years apart and are taught here together because the examination boards price them as one topic.',
                'Hence Tyndall one year after Cohn; Lederberg and Tatum 70 years after Cohn (69 after Tyndall\u2019s close).',
              ],
              answer: 'Tyndall 1 year after Cohn; Lederberg & Tatum 70 years after Cohn (69 after 1877)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The structure audit. Name the five layers of a mature endospore in order from inside out, state the chemistry of each, and say where the calcium dipicolinate sits.',
              solution: [
                'Sol. Walk Figure 3\u2019s cross-section from the centre outward, one layer per line.',
                'First the core: the dried cytoplasm itself \u2014 the folded chromosome plus calcium dipicolinate at 5\u201315% of dry weight, water cut to 10\u201325% of the vegetative level.',
                'Next the inner membrane: the core\u2019s gatekeeper, a phospholipid bilayer around the dried centre.',
                'Then the cortex: loosely cross-linked peptidoglycan \u2014 the 2.2 wall craft, loosened so the core stays dry while the coat forms.',
                'Then the coat: layers of tough protein, the spore\u2019s armour; and outside it, in some species only, the exosporium, the outermost flap.',
                'Hence core (the calcium dipicolinate sits here) \u2192 inner membrane \u2192 cortex (peptidoglycan) \u2192 coat (protein) \u2192 exosporium (some species).',
              ],
              answer: 'core (dried cytoplasm + calcium dipicolinate), inner membrane, cortex (peptidoglycan), coat (protein), exosporium (some species)',
            },
            {
              q: 'The copy-policy essay. Cloning wants DNA in bulk; the cell wants stability. Using the census numbers \u2014 pUC18 at 2,686 bp and ~500 copies; F at 100,000 bp and 1\u20132 copies \u2014 argue why the workhorse is small and high-copy while the fertility factor is large and low-copy.',
              solution: [
                'Sol. Price both policies in base pairs, then in risk.',
                'Take the workhorse pUC18: $500 \\times 2{,}686 = 1{,}343{,}000$ bp $= 1.34$ Mb $= 28.9\\%$ of the genome\u2019s bp \u2014 bulk DNA, cheap to extract, easy to amplify.',
                'Take the fertility factor F: $1 \\times 100{,}000$ bp $= 2.16\\%$ of the genome at one copy \u2014 a controlled presence, kept from swamping the cell.',
                'So the trade: high copy maximizes yield but taxes resources and raises deletion risk; low copy maximizes stability and faithful segregation at cell division.',
                'And the lesson\u2019s inversion: the smallest circle in the gallery carries more DNA at full copy number than the Ti and F circles combined \u2014 copy number, not size, sets the census.',
                'Hence the workhorse runs 2,686 bp \u00d7 500 = 1,343,000 bp (28.9%) because cloning buys bulk; F stays at 100,000 bp \u00d7 1\u20132 (2.16%) because conjugation buys fidelity.',
              ],
              answer: 'pUC18: 1,343,000 bp (28.9% of genome bp) \u2014 yield; F: 100,000 bp at 1\u20132 copies (2.16%) \u2014 stability',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design the protocol. A teaching lab must sterilize (a) glass pipettes, (b) a heat-labile sugar solution, and (c) soil suspected of carrying Bacillus endospores \u2014 choosing among boiling, tyndallization and the autoclave. Assign the right regime to each load and justify each choice with the heat ladder.',
              solution: [
                'Sol. Match each load to the rung of the ladder that kills it, spending heat only where the load can bear it.',
                '(a) Glass pipettes: the autoclave \u2014 121 \u00b0C at 15 psi for 15\u201320 minutes; they tolerate heat and moisture, and the standard kills everything, spores included.',
                '(b) The sugar solution: tyndallization \u2014 Tyndall\u2019s intermittent boiling (1876\u20131877): boil, rest to let surviving spores germinate into vulnerable vegetative cells, boil again; repeated rounds sterilize without the sustained 121 \u00b0C that would caramelize the sugar.',
                '(c) The soil: autoclave, and extended \u2014 soil is a spore reservoir (Bacillus and Clostridium persist decades), so boiling would disinfect only; the one-shot 121 \u00b0C standard, held longer, is the honest choice.',
                'State the trap: boiling at 100 \u00b0C leaves endospores alive for hours \u2014 Cohn\u2019s 1876 register \u2014 so boiling alone sterilizes nothing that has met soil.',
                'Hence (a) autoclave; (b) tyndallization; (c) extended autoclave \u2014 and never boiling alone.',
              ],
              answer: '(a) autoclave (121 \u00b0C, 15 psi, 15\u201320 min); (b) tyndallization; (c) extended autoclave \u2014 boiling never alone',
            },
            {
              q: 'The Ti register essay. Agrobacterium tumefaciens carries a Ti plasmid of about 200 kb. Explain crown gall, compute Ti\u2019s share of a 4,639,221-bp genome for scale, and state why the circle became plant biotechnology\u2019s vector \u2014 with the cross-reference.',
              solution: [
                'Sol. Name the disease, price the circle, and follow the engineering across the shelf.',
                'The disease: crown gall \u2014 Agrobacterium transfers a segment of its Ti plasmid (T-DNA) into the plant\u2019s genome, ordering the plant to grow a gall that feeds the bacterium.',
                'Price the circle: $200{,}000 / 4{,}639{,}221 \\times 100 = 4.31107\\%$ \u2014 about 4.3% of the E. coli-sized genome, twice the F plasmid\u2019s share.',
                'The vector: replace the tumour-making genes with a cargo gene and Agrobacterium delivers it into plant DNA \u2014 the Ti plasmid is nature\u2019s gene shuttle into plants.',
                'Cross-reference: the engineering protocol belongs to the biotechnology book; this lesson only prices the circle and names the register.',
                'Hence crown gall is a plasmid disease; Ti is about 4.3% of a 4.64 Mb genome and twice F \u2014 the circle that became plant biotechnology\u2019s vector.',
              ],
              answer: 'crown gall via T-DNA transfer; Ti about 4.3% of a 4.64 Mb genome (2 times F); the vector of plant biotechnology (protocol: the biotechnology book)',
            },
          ],
        },
      ],
    },
  ],
}
