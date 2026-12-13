import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 2 — lesson 2.4 "The Adjective's Agreement"
 * (SEAT D of the hindi-ch02 authoring swarm; the pinned data of
 * SPEC_CORE.md §Seat D, verified by pin_check_hin201.py's 2.4 block).
 *
 * The lesson carries the adjective engine: the -ā inflecting grid of
 * 4 cells with 3 distinct suffixes (-ā m.sg, -ī f.sg, -e m.pl, -ī f.pl —
 * the f.pl borrows the f.sg -ī, and the m.pl -e moonlights as the m.sg
 * oblique form = the overlap cell), the acchā four-way (अच्छा/अच्छी/
 * अच्छे/अच्छी), the invariant class of 5 (ख़राब मुश्किल आसान ख़ुश स्मार्ट —
 * one form for all four cells: ख़राब लड़का AND ख़राब लड़की), the से/सबसे
 * comparison ladder (राम 175 > श्याम 168; सबसे लंबा = हरि 182, the
 * brute-forced max of 175/168/182) and the three agreement targets
 * (noun + verb echo + genitive: अच्छे लड़के की किताब).
 *
 * Prefix law: every helper and figure function carries the hin2D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin2Dc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const hin2Df = 'system-ui, sans-serif'
const hin2Dr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin2D SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin2DTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin2Dc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Dr(x)}" y="${hin2Dr(y)}" font-family="${hin2Df}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin2DDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin2Dc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin2Dr(x)}" y="${hin2Dr(y)}" font-family="${hin2Df}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Dc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin2Dr(x1)}" y1="${hin2Dr(y1)}" x2="${hin2Dr(x2)}" y2="${hin2Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin2DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin2Dr(x)}" y="${hin2Dr(y)}" width="${hin2Dr(w)}" height="${hin2Dr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin2DArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin2Dr(x)},${hin2Dr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin2DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Dc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin2DLine(x1, y1, x2, y2, color, w, dash) + hin2DArrowHead(x2, y2, a, color)
}

const hin2DPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin2Dc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin2DRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin2DTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin2DBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin2Dr(cx)}" cy="${hin2Dr(cy)}" r="9.5" fill="${hin2Dc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin2Dr(cx)}" y="${hin2Dr(cy + 4)}" font-family="${hin2Df}" font-size="11" fill="${hin2Dc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 4-form agreement grid: 4 cells, 3 distinct suffixes,       */
/*      the -ī doubling + the -e oblique overlap marked                */
const hin2DFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 420, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the inflecting adjective grid: four cells, three distinct suffixes', 13.5, hin2Dc.deep, 'middle', '700'))
  // m.sg cell
  p.push(hin2DRect(36, 54, 300, 132, hin2Dc.panel, hin2Dc.amber, 2.2, 10))
  p.push(hin2DBadge(58, 76, '1', hin2Dc.amber))
  p.push(hin2DTxt(196, 80, 'MASCULINE SINGULAR', 11, hin2Dc.amber, 'middle', '700'))
  p.push(hin2DDev(196, 122, 'अच्छा', 30))
  p.push(hin2DTxt(196, 148, 'acchā larkā · अच्छा लड़का', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(58, 152, 'suffix -ā', hin2Dc.amber, 10.5))
  // f.sg cell
  p.push(hin2DRect(364, 54, 300, 132, hin2Dc.panel2, hin2Dc.orange, 2.2, 10))
  p.push(hin2DBadge(386, 76, '2', hin2Dc.orange))
  p.push(hin2DTxt(524, 80, 'FEMININE SINGULAR', 11, hin2Dc.orange, 'middle', '700'))
  p.push(hin2DDev(524, 122, 'अच्छी', 30))
  p.push(hin2DTxt(524, 148, 'acchī larkī · अच्छी लड़की', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(386, 152, 'suffix -ī', hin2Dc.orange, 10.5))
  // m.pl cell — the overlap cell
  p.push(hin2DRect(36, 204, 300, 132, hin2Dc.white, hin2Dc.teal, 2.2, 10))
  p.push(hin2DBadge(58, 226, '3', hin2Dc.teal))
  p.push(hin2DTxt(196, 230, 'MASCULINE PLURAL', 11, hin2Dc.teal, 'middle', '700'))
  p.push(hin2DDev(196, 272, 'अच्छे', 30))
  p.push(hin2DTxt(196, 298, 'acchē larke · अच्छे लड़के', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(58, 302, 'suffix -e · also the m.sg oblique form', hin2Dc.teal, 10))
  // f.pl cell — shares f.sg
  p.push(hin2DRect(364, 204, 300, 132, hin2Dc.white, hin2Dc.red, 2.2, 10))
  p.push(hin2DBadge(386, 226, '4', hin2Dc.red))
  p.push(hin2DTxt(524, 230, 'FEMININE PLURAL', 11, hin2Dc.red, 'middle', '700'))
  p.push(hin2DDev(524, 272, 'अच्छी', 30))
  p.push(hin2DTxt(524, 298, 'acchī larkiyāṃ · अच्छी लड़कियाँ', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(386, 302, 'suffix -ī · shares f.sg', hin2Dc.red, 10))
  // the -ī doubling link between cells 2 and 4
  p.push(hin2DLine(524, 186, 524, 204, hin2Dc.red, 2.4, '4 3'))
  p.push(hin2DArrow(524, 186, 524, 203, hin2Dc.red, 2.4, '4 3'))
  p.push(hin2DTxt(636, 197, 'the -ī doubling', 10.5, hin2Dc.red, 'middle', '700'))
  // the overlap tag arrow on cell 3
  p.push(hin2DTxt(196, 330, 'the -e overlap: this form returns in अच्छे लड़के की किताब (m.sg oblique)', 10, hin2Dc.tealInk, 'middle', '600'))
  // bottom band
  p.push(hin2DRect(36, 356, 628, 56, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 382, '4 cells, 3 distinct suffixes: the -ī serves both feminine cells, the -e moonlights as the oblique', 11.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(350, 402, 'stem अच्छ + (-ā | -ī | -e | -ī) — the whole inflecting engine on one card', 10.5, hin2Dc.tealInk, 'middle'))
  return hin2DSvg(700, 432, label, p.join(''))
}

/* F2 — the inflecting-vs-invariant split board with the 5 invariants  */
const hin2DFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 392, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the split board: five adjectives bend, five never bend', 13.5, hin2Dc.deep, 'middle', '700'))
  // left: the -ā class bends
  p.push(hin2DRect(30, 54, 302, 258, hin2Dc.panel, hin2Dc.amber, 2.2, 10))
  p.push(hin2DTxt(181, 80, 'THE -ā CLASS — bends', 11.5, hin2Dc.amber, 'middle', '700'))
  p.push(hin2DRect(50, 96, 84, 52, hin2Dc.white, hin2Dc.amber, 2, 8))
  p.push(hin2DDev(92, 130, 'अच्छा', 20))
  p.push(hin2DRect(140, 96, 84, 52, hin2Dc.white, hin2Dc.orange, 2, 8))
  p.push(hin2DDev(182, 130, 'अच्छी', 20, hin2Dc.orange))
  p.push(hin2DRect(230, 96, 84, 52, hin2Dc.white, hin2Dc.teal, 2, 8))
  p.push(hin2DDev(272, 130, 'अच्छे', 20, hin2Dc.teal))
  p.push(hin2DArrow(134, 122, 139, 122, hin2Dc.orange, 2))
  p.push(hin2DArrow(224, 122, 229, 122, hin2Dc.teal, 2))
  p.push(hin2DTxt(181, 168, 'one stem, three suffix shapes, four jobs', 10.5, hin2Dc.tealInk, 'middle'))
  p.push(hin2DTxt(181, 196, 'the class roster (same engine):', 10.5, hin2Dc.ink, 'middle', '600'))
  p.push(hin2DTxt(181, 218, 'लंबा lambā · छोटा choṭā · नया nayā', 11, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(181, 240, 'काला kālā · पूरा pūrā · नीला nīlā', 11, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(181, 268, 'each ends in -ā: the hook the suffix engine grabs', 10, hin2Dc.tealInk, 'middle'))
  p.push(hin2DTxt(181, 296, 'test: लंबा लड़का → लंबी लड़की — the tail moved', 10, hin2Dc.amber, 'middle', '700'))
  // right: the invariant five
  p.push(hin2DRect(356, 54, 314, 258, hin2Dc.panel2, hin2Dc.red, 2.2, 10))
  p.push(hin2DTxt(513, 80, 'THE INVARIANT FIVE — one form', 11.5, hin2Dc.red, 'middle', '700'))
  const inv: Array<[string, string]> = [
    ['ख़राब', 'ḵẖarāb'], ['मुश्किल', 'muśkil'], ['आसान', 'āsān'], ['ख़ुश', 'ḵẖuś'], ['स्मार्ट', 'smārṭ'],
  ]
  inv.forEach((w, i) => {
    const x = 374 + (i % 3) * 96
    const y = 94 + Math.floor(i / 3) * 62
    p.push(hin2DRect(x, y, 84, 50, hin2Dc.white, hin2Dc.red, 2, 8))
    p.push(hin2DDev(x + 42, y + 26, w[0], 17))
    p.push(hin2DTxt(x + 42, y + 44, w[1], 9.5, hin2Dc.tealInk, 'middle'))
  })
  p.push(hin2DTxt(513, 226, 'the one-form law, both cells at once:', 10.5, hin2Dc.ink, 'middle', '600'))
  p.push(hin2DRect(374, 238, 130, 34, hin2Dc.white, hin2Dc.red, 1.8, 8))
  p.push(hin2DDev(439, 261, 'ख़राब लड़का', 15))
  p.push(hin2DRect(516, 238, 130, 34, hin2Dc.white, hin2Dc.red, 1.8, 8))
  p.push(hin2DDev(581, 261, 'ख़राब लड़की', 15))
  p.push(hin2DTxt(513, 296, 'same word before the boy AND the girl — no tail ever moves', 10, hin2Dc.tealInk, 'middle'))
  // bottom band
  p.push(hin2DRect(30, 330, 640, 46, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 350, 'the test the board encodes: ends in -ā → bend it (3 suffix shapes); ends in a consonant', 11, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(350, 368, 'or any other vowel → invariant (1 form for all 4 cells) — ख़राब, मुश्किल, आसान, ख़ुश, स्मार्ट', 10.5, hin2Dc.tealInk, 'middle'))
  return hin2DSvg(700, 404, label, p.join(''))
}

/* F3 — the से/सबसे comparison ladder: 175/168/182 with the max ring   */
const hin2DFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 416, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the से / सबसे ladder: one adjective, no new forms, two jobs done', 13.5, hin2Dc.deep, 'middle', '700'))
  const base = 320
  const bars: Array<[string, string, number, string]> = [
    ['श्याम', 'Śyām', 168, hin2Dc.amber],
    ['राम', 'Rām', 175, hin2Dc.orange],
    ['हरि', 'Hari', 182, hin2Dc.deep],
  ]
  bars.forEach((b, i) => {
    const h = (b[2] - 100) * 2
    const x = 120 + i * 180
    p.push(hin2DRect(x, base - h, 90, h, i === 2 ? hin2Dc.panel2 : hin2Dc.panel, b[3], 2.2, 6))
    p.push(hin2DTxt(x + 45, base - h - 12, String(b[2]) + ' cm', 12.5, b[3], 'middle', '700'))
    p.push(hin2DDev(x + 45, base + 26, b[0], 17))
    p.push(hin2DTxt(x + 45, base + 46, b[1], 10.5, hin2Dc.tealInk, 'middle'))
  })
  p.push(hin2DLine(60, base, 640, base, hin2Dc.ink, 2.4))
  // the से arrow: राम clears श्याम
  p.push(hin2DArrow(296, 190, 214, 198, hin2Dc.orange, 2.4))
  p.push(hin2DTxt(200, 128, 'राम श्याम से लंबा है', 11.5, hin2Dc.orange, 'middle', '700'))
  p.push(hin2DTxt(200, 108, 'से marks the bar · 175 > 168', 10.5, hin2Dc.tealInk, 'middle'))
  // the max ring on हरि 182
  p.push(`<circle cx="525" cy="130" r="30" fill="none" stroke="${hin2Dc.red}" stroke-width="2.6" stroke-dasharray="6 4"/>`)
  p.push(hin2DTxt(525, 96, 'सबसे लंबा — the max ring', 11, hin2Dc.red, 'middle', '700'))
  p.push(hin2DTxt(525, 112, 'max{175, 168, 182} = 182 → हरि', 10.5, hin2Dc.red, 'middle', '700'))
  // bottom band
  p.push(hin2DRect(36, 356, 628, 52, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 378, 'लंबा never changes shape here — Hindi compares by marker words, not by new endings', 11.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(350, 398, 'से builds the comparative; सबसे (सब + से, "than all") builds the superlative — invariants ride along unchanged', 10.5, hin2Dc.tealInk, 'middle'))
  return hin2DSvg(700, 428, label, p.join(''))
}

/* F4 — the genitive-chain agreement: अच्छे लड़के की किताब, two echoes */
const hin2DFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 372, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the genitive chain: अच्छे लड़के की किताब — every link agrees', 13.5, hin2Dc.deep, 'middle', '700'))
  // the four chain boxes
  const boxes: Array<[number, string, string, string, string]> = [
    [46, 'अच्छे', 'acchē', 'adjective', hin2Dc.amber],
    [216, 'लड़के', 'larke', 'noun · m.sg oblique', hin2Dc.teal],
    [404, 'की', 'kī', 'genitive · f', hin2Dc.orange],
    [540, 'किताब', 'kitāb', 'noun · f.sg', hin2Dc.red],
  ]
  boxes.forEach((b, i) => {
    const wide = i === 3 ? 122 : i === 2 ? 76 : 154
    p.push(hin2DRect(b[0], 84, wide, 96, i === 1 ? hin2Dc.panel : hin2Dc.white, b[4], 2.4, 10))
    p.push(hin2DDev(b[0] + wide / 2, 124, b[1], 26))
    p.push(hin2DTxt(b[0] + wide / 2, 150, b[2], 11, hin2Dc.ink, 'middle', '700'))
    p.push(hin2DTxt(b[0] + wide / 2, 168, b[3], 9.5, hin2Dc.tealInk, 'middle'))
  })
  // echo 1: adjective bends to its noun
  p.push(hin2DArrow(123, 196, 271, 196, hin2Dc.amber, 2.6))
  p.push(hin2DTxt(197, 216, 'echo 1 — the adjective bends to its noun (oblique -e)', 11, hin2Dc.amber, 'middle', '700'))
  // echo 2: genitive bends to the possessed
  p.push(hin2DArrow(447, 196, 577, 196, hin2Dc.orange, 2.6))
  p.push(hin2DTxt(512, 216, 'echo 2 — the genitive bends to the possessed', 11, hin2Dc.orange, 'middle', '700'))
  // the overlap callout
  p.push(hin2DRect(46, 244, 324, 62, hin2Dc.panel2, hin2Dc.teal, 2, 10))
  p.push(hin2DTxt(208, 268, 'the -e overlap, live: अच्छे here is m.sg OBLIQUE,', 10.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(208, 288, 'the very form cell 3 of the grid prints for m.pl', 10.5, hin2Dc.tealInk, 'middle'))
  p.push(hin2DRect(400, 244, 262, 62, hin2Dc.panel, hin2Dc.red, 2, 10))
  p.push(hin2DTxt(531, 268, 'ONE boy, ONE book: the की', 10.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(531, 288, 'points at किताब (f.sg), not at लड़के', 10.5, hin2Dc.tealInk, 'middle'))
  // bottom band
  p.push(hin2DRect(36, 322, 628, 40, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 348, 'read it whole: acchē larke kī kitāb — the good boy\u2019s book; three agreement targets fired: noun, genitive, (verb next)', 10.5, hin2Dc.ink, 'middle', '600'))
  return hin2DSvg(700, 384, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* S1 — अच्छा across the four cells (2×2 mini grid) */
const hin2DSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 328, 152, hin2Dc.paper, hin2Dc.teal, 1.6, 10))
  p.push(hin2DTxt(170, 28, 'अच्छा across the four cells', 12, hin2Dc.deep, 'middle', '700'))
  const cells: Array<[string, string, string]> = [
    ['अच्छा लड़का', 'acchā larkā', 'm sg'],
    ['अच्छी लड़की', 'acchī larkī', 'f sg'],
    ['अच्छे लड़के', 'acchē larke', 'm pl'],
    ['अच्छी लड़कियाँ', 'acchī larkiyāṃ', 'f pl'],
  ]
  cells.forEach((c, i) => {
    const x = 22 + (i % 2) * 156
    const y = 44 + Math.floor(i / 2) * 52
    p.push(hin2DRect(x, y, 148, 44, i % 2 === 0 ? hin2Dc.panel : hin2Dc.panel2, i < 2 ? hin2Dc.amber : hin2Dc.orange, 1.8, 8))
    p.push(hin2DDev(x + 74, y + 22, c[0], 14))
    p.push(hin2DTxt(x + 74, y + 38, c[1] + ' · ' + c[2], 8.5, hin2Dc.tealInk, 'middle'))
  })
  p.push(hin2DTxt(170, 144, 'four cells, three distinct forms — अच्छी serves both feminine cells', 9.5, hin2Dc.ink, 'middle'))
  return hin2DSvg(340, 164, label, p.join(''))
}

/* S2 — the two readings of अच्छे लड़के (direct plural vs oblique singular) */
const hin2DSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 328, 170, hin2Dc.paper, hin2Dc.teal, 1.6, 10))
  p.push(hin2DTxt(170, 28, 'the two readings of अच्छे लड़के', 12, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DRect(22, 44, 284, 40, hin2Dc.white, hin2Dc.teal, 2, 8))
  p.push(hin2DDev(70, 70, 'अच्छे लड़के', 15))
  p.push(hin2DTxt(224, 62, 'DIRECT: m.pl', 10.5, hin2Dc.teal, 'middle', '700'))
  p.push(hin2DTxt(224, 78, 'good boys (से दौड़ते? — दौड़ते हैं)', 8.5, hin2Dc.ink, 'middle'))
  p.push(hin2DRect(22, 96, 284, 40, hin2Dc.panel2, hin2Dc.orange, 2, 8))
  p.push(hin2DDev(70, 122, 'अच्छे लड़के की किताब', 13))
  p.push(hin2DTxt(224, 114, 'OBLIQUE: m.sg', 10.5, hin2Dc.orange, 'middle', '700'))
  p.push(hin2DTxt(224, 130, 'one boy\u2019s book — की forces it', 8.5, hin2Dc.ink, 'middle'))
  p.push(hin2DArrow(164, 84, 164, 95, hin2Dc.red, 2, '4 3'))
  p.push(hin2DTxt(170, 156, 'the genitive की is the referee: it demands the oblique reading', 9.5, hin2Dc.ink, 'middle'))
  return hin2DSvg(340, 182, label, p.join(''))
}

/* S3 — the mini comparison ladder with the max ring */
const hin2DSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 328, 186, hin2Dc.paper, hin2Dc.teal, 1.6, 10))
  p.push(hin2DTxt(170, 28, 'the सबसे ladder, brute-forced', 12, hin2Dc.deep, 'middle', '700'))
  const base = 142
  const bars: Array<[string, number, string]> = [['श्याम', 168, hin2Dc.amber], ['राम', 175, hin2Dc.orange], ['हरि', 182, hin2Dc.deep]]
  bars.forEach((b, i) => {
    const h = (b[1] - 100) * 1.4
    const x = 40 + i * 96
    p.push(hin2DRect(x, base - h, 62, h, i === 2 ? hin2Dc.panel2 : hin2Dc.panel, b[2], 2, 6))
    p.push(hin2DTxt(x + 31, base - h - 10, String(b[1]), 11, b[2], 'middle', '700'))
    p.push(hin2DDev(x + 31, base + 20, b[0], 14))
  })
  p.push(hin2DLine(28, base, 320, base, hin2Dc.ink, 2))
  p.push(`<circle cx="277" cy="72" r="20" fill="none" stroke="${hin2Dc.red}" stroke-width="2.2" stroke-dasharray="5 3.5"/>`)
  p.push(hin2DTxt(170, 174, 'max{175, 168, 182} = 182 → सबसे लंबा = हरि', 10, hin2Dc.red, 'middle', '700'))
  return hin2DSvg(340, 198, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* staged block assembly (seat law: written and saved in stages)       */
/* ------------------------------------------------------------------ */
const hin2DBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'Every noun in Hindi walks around with a shadow. When the noun bends — through gender, through number, through the oblique cases of lesson 2.2 — a well-behaved adjective bends with it, and the copy is visible: the ending of the adjective changes to match. English stopped doing this a thousand years ago (a good boy, a good girl, good books — one form of good does all the work); Hindi kept the machine running. This lesson opens that machine: the four-cell agreement grid, the three suffixes that fill it, the five everyday adjectives that refuse to enter it, and the two small marker words से and सबसे that do the work English spends whole endings on — comparison.' },
  { kind: 'para', text: 'Hindi adjectives come in exactly two classes, and the dictionary tells you which. The first class — the -ā class — is huge and productive: अच्छा (acchā, good), लंबा (lambā, tall), छोटा (choṭā, small), नया (nayā, new), काला (kālā, black), नीला (nīlā, blue). Every member ends in -ā in its dictionary form, and that ending is the hook: the agreement engine grabs it and swaps it for the suffix the noun demands. The second class is the invariant class, and its best-known members are five everyday words: ख़राब (ḵẖarāb, bad), मुश्किल (muśkil, difficult), आसान (āsān, easy), ख़ुश (ḵẖuś, happy) and स्मार्ट (smārṭ, smart). None ends in -ā, so the engine has nothing to grab — one form serves every noun they will ever meet.' },
  { kind: 'callout', tone: 'definition', title: 'Agreement — the echo law', text: 'An inflecting adjective copies the gender and number of the noun it stands before, and the copy is written in the adjective\u2019s own tail: m.sg -ā, f.sg -ī, m.pl -e, f.pl -ī. The adjective always precedes its noun, and the copy always looks at the noun — never at the speaker, never at distant parts of the sentence. The echo is not the adjective\u2019s alone: the verb bends the same way (lesson 2.1\u2019s triplet) and the genitive bends toward what is owned. Three targets, one discipline: look at the noun.' },
  { kind: 'heading', text: 'The Four-Cell Grid' },
  { kind: 'para', text: 'The engine is a grid, and the grid is worth learning as a machine, not as a chant. Take the stem of any -ā adjective — strip the dictionary -ā and what is left is the part that never changes: अच्छ- from अच्छा, लंब- from लंबा, छोट- from छोटा. Now cross two switches, gender and number, and the grid hands back a suffix: masculine singular takes -ā (अच्छा लड़का, acchā larkā), feminine singular takes -ī (अच्छी लड़की, acchī larkī), masculine plural takes -e (अच्छे लड़के, acchē larke), feminine plural takes -ī again (अच्छी लड़कियाँ, acchī larkiyāṃ). Four cells — but count the distinct endings and you find only three: -ā, -ī, -e. The feminine plural borrows the feminine singular\u2019s -ī, and nothing is lost by the borrowing.' },
  { kind: 'table', caption: 'Table 1 — The four-cell agreement grid computed for the flagship adjective अच्छा (acchā): the stem is fixed, only the tail works.', head: ['Cell (gender × number)', 'Suffix', 'Form of अच्छा', 'Full phrase', 'IAST'], rows: [
    ['m sg', '-ā (ा)', 'अच्छा', 'अच्छा लड़का', 'acchā larkā — a good boy'],
    ['f sg', '-ī (ी)', 'अच्छी', 'अच्छी लड़की', 'acchī larkī — a good girl'],
    ['m pl', '-e (े) — also the m sg oblique', 'अच्छे', 'अच्छे लड़के', 'acchē larke — good boys'],
    ['f pl', '-ī (ी) — shares f sg', 'अच्छी', 'अच्छी लड़कियाँ', 'acchī larkiyāṃ — good girls'],
  ] },
  { kind: 'figure', caption: 'The inflecting adjective\u2019s grid: four cells of gender × number, three distinct suffixes, with the -ī doubling and the -e oblique overlap marked.', svg: hin2DFig1('Diagram of the four-cell adjective agreement grid showing accha, acchi, acche and acchi with their suffixes, the feminine doubling and the masculine plural oblique overlap') },
  { kind: 'derivation', title: 'Deriving the four forms of लंबा (lambā, tall)', statement: 'The stem is लंब (lamb-); the grid supplies the tail. Four steps run the whole machine.', steps: [
    { label: 'Strip the dictionary form', explanation: 'लंबा ends in -ā, so the stem is लंब (lamb-) — everything before the final -ā. The stem never changes; only the tail works.' },
    { label: 'Run the m sg cell', explanation: 'Masculine singular: stem + -ā → लंबा (lambā). This is the dictionary form itself; before लड़का it reads लंबा लड़का (lambā larkā, the tall boy).' },
    { label: 'Run the f sg and f pl cells', explanation: 'Feminine singular: stem + -ī → लंबी (lambī), as in लंबी लड़की (lambī larkī). Feminine plural: the same -ī, लंबी लड़कियाँ (lambī larkiyāṃ) — the doubling cell in action, one tail for two cells.' },
    { label: 'Run the m pl cell', explanation: 'Masculine plural: stem + -e → लंबे (lambe), लंबे लड़के (lambe larke). The same -e returns as the m sg oblique before a genitive: लंबे लड़के की दादी (lambe larke kī dādī, the tall boy\u2019s grandmother) — ONE boy, the की says so.' },
  ], result: 'लंबा · लंबी · लंबे · लंबी (lambā · lambī · lambe · lambī) — four cells, three distinct tails, stem untouched throughout.' },
  { kind: 'formula', name: 'The suffix law of the -ā class', latex: '\\text{form} = \\text{stem} + s, \\qquad s \\in \\{ -\\bar{a},\\ -\\bar{i},\\ -e \\}', note: 'The three suffix shapes serve the four cells: -ā (m sg), -ī (f sg AND f pl), -e (m pl, doubling as the m sg oblique). In Devanagari the tails print as ा (ā), ी (ī), े (e), and the stem never changes. Every -ā class adjective — अच्छा, लंबा, छोटा, नया, काला, नीला — runs the identical machine; the five invariants of the next section run no machine at all.' },
  { kind: 'para', text: 'Why is the grid allowed this economy — four cells, three suffixes? Because the feminine singular and the feminine plural never collide in the sentence: the noun itself changes (लड़की → लड़कियाँ), so the listener already knows whether the -ī on the adjective points at one girl or several. The adjective can afford to be lazy precisely because the noun is not. The same thrift runs through the case system of lesson 2.2: the noun went लड़का → लड़के in the m.sg oblique, and the adjective goes with it — अच्छा → अच्छे. Which produces the most instructive coincidence in the whole system: the m.pl form and the m.sg oblique form of an inflecting adjective are the same string, अच्छे (acchē).' },
  { kind: 'para', text: 'So अच्छे लड़के is genuinely ambiguous on its face — it can be good boys (direct m.pl) or of the good boy (m.sg oblique, waiting for a genitive). Hindi resolves the ambiguity with context, and usually with the very next word: अच्छे लड़के दौड़ते हैं (acchē larke daudtē haiṃ, the good boys run) — the plural verb settles it as m.pl; अच्छे लड़के की किताब (acchē larke kī kitāb) — the genitive की demands an oblique possessor, so अच्छे must be read as m.sg oblique: ONE boy\u2019s good book. The -e overlap cell is not a defect; it is two systems — agreement and case — sharing a corridor because they arrive at the same shape.' },
  { kind: 'callout', tone: 'warn', title: 'The plural-look trap', text: 'अच्छे लड़के की किताब does NOT mean the good boys\u2019 book on autopilot. The अच्छे is singular-oblique here: the possessed noun किताब is feminine singular, so की is the genitive, and की forces the possessor into the m.sg oblique form. For the true plural possessor you need the full oblique plural — अच्छे लड़कों की किताब (acchē ladkoṃ kī kitāb, the good boys\u2019 book) — where the noun itself carries the -ों of lesson 2.2. Examiners set this exact trap: the adjective looks plural, the genitive says otherwise. Read the का/की/के cascade, not the adjective\u2019s face.' },

  { kind: 'heading', text: 'The Invariant Five' },
  { kind: 'para', text: 'Now the other half of the board. Five adjectives carry a disproportionate share of everyday conversation — bad, difficult, easy, happy, smart — and none of them bends. ख़राब (ḵẖarāb) says the same word before every noun in the language: ख़राब लड़का (ḵẖarāb larkā, a bad boy), ख़राब लड़की (ḵẖarāb larkī, a bad girl), ख़राब लड़के (ḵẖarāb larke), ख़राब लड़कियाँ (ḵẖarāb larkiyāṃ) — one form, four cells, the one-form law. मुश्किल (muśkil), आसान (āsān), ख़ुश (ḵẖuś) and स्मार्ट (smārṭ) behave identically. The learner\u2019s job here is mostly restraint: these words do nothing, and doing nothing reliably is the skill.' },
  { kind: 'para', text: 'The reason is morphological, not mystical. The agreement engine needs a final -ā to grab: it strips the -ā and bolts on the new tail. Every one of the invariant five ends in a consonant — ख़राब in ब (b), मुश्किल in ल (l), आसान in न (n), ख़ुश in श (ś), स्मार्ट in ट (ṭ) — so there is no hook, and the word stands whole. Notice where the five come from: ख़राब, मुश्किल, आसान and ख़ुश arrive from the Persian and Arabic strata of the language, and स्मार्ट is a modern English loan. Loan adjectives that end in consonants never bend; a handful of loan -ā words (ज़्यादा, zyādā, more) also hold still, so treat the ending as the strong test for the native stock and confirm loanwords against the dictionary. The native -ā stock itself is regular: नया, पुराना, हरा all bend without exception.' },
  { kind: 'table', caption: 'Table 2 — The split board: the inflecting flagship against the five pinned invariants across all four cells.', head: ['Adjective', 'IAST', 'Class', 'm sg', 'f sg', 'm pl', 'f pl'], rows: [
    ['अच्छा', 'acchā', 'inflecting', 'अच्छा', 'अच्छी', 'अच्छे', 'अच्छी'],
    ['ख़राब', 'ḵẖarāb', 'invariant', 'ख़राब', 'ख़राब', 'ख़राब', 'ख़राब'],
    ['मुश्किल', 'muśkil', 'invariant', 'मुश्किल', 'मुश्किल', 'मुश्किल', 'मुश्किल'],
    ['आसान', 'āsān', 'invariant', 'आसान', 'आसान', 'आसान', 'आसान'],
    ['ख़ुश', 'ḵẖuś', 'invariant', 'ख़ुश', 'ख़ुश', 'ख़ुश', 'ख़ुश'],
    ['स्मार्ट', 'smārṭ', 'invariant', 'स्मार्ट', 'स्मार्ट', 'स्मार्ट', 'स्मार्ट'],
  ] },
  { kind: 'figure', caption: 'The split board: the -ā class bends through three suffix shapes while the invariant five — ख़राब, मुश्किल, आसान, ख़ुश, स्मार्ट — print one form in all four cells.', svg: hin2DFig2('Split board contrasting the inflecting accha class with the five invariant adjectives kharab, mushkil, asan, khush and smart that never change form') },
  { kind: 'para', text: 'The five are the pinned census for this chapter, not the whole class. The same ending-test admits more members as you read: तेज़ (tez, quick), लाल (lāl, red), साफ़ (sāf, clean) and बेकार (bekār, useless) end in consonants, while दुखी (dukhī, sad) and ज़रूरी (zarūrī, necessary) end in -ī — all stand still before every noun. What the invariant class never contains is a native -ā adjective, so the practical reading rule stays two lines long: ends in -ā, expect it to bend; ends in anything else, expect it to hold. One boundary case is worth naming for honesty: दयालू (dayālū, kind) holds still on its final -ū even though it is a native formation — the test is the final letter itself, not the word\u2019s class of origin.' },
  { kind: 'para', text: 'Sentences make the restraint visible. Across the four cells the invariant prints one token: ख़राब लड़का दौड़ता है (ḵẖarāb larkā daudtā hai, the bad boy runs), ख़राब लड़की दौड़ती है (ḵẖarāb larkī daudtī hai), ख़राब लड़के दौड़ते हैं (ḵẖarāb larke daudtē haiṃ), ख़राब लड़कियाँ दौड़ती हैं (ḵẖarāb larkiyāṃ daudtī haiṃ) — the noun and the verb swap tails four times, and ख़राब sits through all four sentences untouched. Negation changes nothing: मुश्किल नहीं (muśkil nahīṃ, not difficult), आसान नहीं (āsān nahīṃ, not easy) — the invariant holds before, after, and under नहीं. A useful reading habit follows: when you meet an adjective that never seems to move across a page of text, check its final letter before you assume you are misreading it — the odds are good you have met a sixth member of the invariant class.' },
  { kind: 'callout', tone: 'warn', title: 'Do not fix the invariants', text: 'The commonest written error in this lesson is inventing tails for invariant words: मुश्किला सवाल and मुश्किली सवाल are not words — मुश्किल सवाल (muśkil savāl, a difficult question) is the only correct phrase, and it stays मुश्किल before सवालें too (मुश्किल सवालें, difficult questions). A second trap is word-splitting: ख़ुश never becomes ख़ुशी, because ख़ुशी (ḵẖuśī) exists as a different WORD — the noun happiness, as in मुझे ख़ुशी है (mujhē ḵẖuśī hai, I am happy). The ending did not move; the word class did. When in doubt, the five pinned invariants print unchanged everywhere: ख़राब मुश्किल आसान ख़ुश स्मार्ट.' },
  { kind: 'heading', text: 'The Comparison Ladder' },
  { kind: 'para', text: 'Comparison in Hindi costs one small word and zero new endings. The marker is से (se) — the same postposition lesson 2.2 counted as from/with — now doing its next job: it marks the STANDARD, the thing being compared against. राम श्याम से लंबा है (Rām Śyām sē lambā hai, Ram is taller than Shyam): श्याम carries से because श्याम is the bar, राम is the claim, and the adjective लंबा simply stays लंबा — the m.sg tail of its noun राम. Give the bar its height and the claim checks out arithmetically: राम 175 cm, श्याम 168 cm, and 175 > 168, so the sentence is true. Flip the sentence and flip the direction: श्याम राम से छोटा है (Śyām Rām sē choṭā hai, Shyam is shorter than Ram) — छोटा, the antonym, same से, same unchanged tail.' },
  { kind: 'para', text: 'The superlative is built the same way with a bigger bar: सबसे (sabse) — visibly सब (sab, all) plus से (se), than-all. सबसे लंबा means taller-than-all. Measure the pinned ladder: राम 175 cm, श्याम 168 cm, हरि 182 cm. The maximum of the set {175, 168, 182} is 182 — brute force, no grammar needed — so हरि is सबसे लंबा (sabse lambā, the tallest), and the sentence हरि सबसे लंबा है is true in every register. Note what Hindi did NOT do: it did not invent a tallest form. English spends a suffix and a word (taller, most); Hindi spends से and सबसे and keeps लंबा exactly as the grid printed it. The invariant five ride along unchanged: यह रास्ता उस रास्ते से आसान है (yah rāstā us rāstē sē āsān hai, this route is easier than that one) — आसान moved nothing, and the oblique रास्ते under से is the noun\u2019s job from lesson 2.2, not the adjective\u2019s.' },
  { kind: 'formula', name: 'The superlative as a brute-force max', latex: '\\max\\{175,\\ 168,\\ 182\\} = 182', note: 'सबसे लंबा names whoever holds the maximum of the measured set: 182 cm is हरि\u2019s height, so हरि सबसे लंबा है. The comparative needs only से plus the unchanged adjective — राम श्याम से लंबा है because 175 > 168. No suffix is spent on comparison anywhere in the language; the grid tail you already own is the tail you keep.' },
  { kind: 'figure', caption: 'The से/सबसे ladder at the pinned heights — श्याम 168, राम 175, हरि 182 — with the से arrow marking the bar and the max ring closing on हरि at 182.', svg: hin2DFig3('Bar ladder of heights 168, 175 and 182 centimetres for Shyam, Ram and Hari with the comparative se arrow and the superlative max ring on Hari') },
  { kind: 'callout', tone: 'exam', title: 'Exam register: the two comparison moves', text: 'CBSE Course A/B and CUET frames test this material in two moves. Move one, error-spotting: राम श्याम लंबा है — missing से; the standard must be marked, so repair it to राम श्याम से लंबा है. Move two, data fill-in: राम 175 cm, श्याम 168 cm, हरि 182 cm — सबसे लंबा ___ है; brute-force the maximum (182), name हरि, and keep लंबा in the m.sg because हरि is masculine singular. Expect the invariant twist as a third move: यह किताब उस किताब से ___ है (मुश्किल) — मुश्किल stays मुश्किल; writing मुश्किला loses the mark. And expect the reverse reading: श्याम सबसे छोटा है (168 is the minimum).' },
  { kind: 'heading', text: 'The Three Agreement Targets' },
  { kind: 'para', text: 'The noun is the first target and the adjective the servant, but the noun\u2019s echo does not stop there. The verb bends to the same gender-and-number signal — lesson 2.1\u2019s triplet, recalled: लड़का अच्छा है (larkā acchā hai, the boy is good), लड़की अच्छी है (larkī acchī hai), लड़के दौड़ते हैं (larke daudtē haiṃ, the boys run), लड़कियाँ दौड़ती हैं (larkiyāṃ daudtī haiṃ). Read a full sentence and the adjective plus the verb form a double stamp of the same cell: अच्छी लड़की दौड़ती है (acchī larkī daudtī hai, the good girl runs) — two -ī tokens serving one f.sg cell. This is why agreement errors in Hindi are so visible: a wrong tail breaks two words at once, and the sentence announces the mistake to every reader.' },
  { kind: 'para', text: 'One refinement of target one: the echo fires in both positions of the sentence. Attributive — the adjective standing before its noun: अच्छी किताब (acchī kitāb, a good book). Predicative — the adjective standing after the noun, carrying the copula: किताब अच्छी है (kitāb acchī hai, the book is good). The tail is the same -ī in both, because the noun is the same noun; position changes, the cell does not. Hindi has no separate predicative form to learn — contrast the German and French machinery learners sweat over — so the practical rule is one line: wherever the adjective appears, it reads its noun\u2019s cell and prints that cell\u2019s tail. And the invariant five print their single form in both positions too: यह सवाल मुश्किल है (yah savāl muśkil hai, this question is difficult) — मुश्किल unbent, predicative as ever.' },
  { kind: 'para', text: 'The third target is the genitive, and it aims the opposite way. In अच्छे लड़के की किताब the की agrees not with the possessor लड़के (masculine!) but with the possessed किताब (feminine singular) — the kā/kī/ke cascade of lesson 2.2 chooses its form by looking FORWARD at what is owned. So the chain carries two independent echoes: the adjective अच्छे bends back to its noun लड़के (m.sg oblique — the -e overlap), and the genitive की bends forward to किताब. Change the possessed and the genitive moves: अच्छे लड़के का कमरा (acchē larke kā kamrā, the good boy\u2019s room — m.sg possessed, का). Change the possessor\u2019s cell and the adjective moves: अच्छी लड़की की किताब (acchī larkī kī kitāb), अच्छे लड़कों की किताबें (acchē ladkoṃ kī kitābēṃ). Every link in the chain is a signed contract, and every contract names its cell.' },
  { kind: 'example', title: 'One sentence, every agreement at work', steps: [
    'Read the target sentence: अच्छी लड़कियाँ अच्छे लड़कों से तेज़ दौड़ती हैं (acchī larkiyāṃ acchē ladkoṃ sē tez daudtī haiṃ) — the good girls run faster than the good boys.',
    'Take the subject first: लड़कियाँ is f.pl, so the adjective prints the borrowed -ī — अच्छी लड़कियाँ (acchī larkiyāṃ). Cell 4 of the grid, sharing cell 2\u2019s tail.',
    'Now the standard: से marks लड़के as the bar, and से (from lesson 2.2) demands the oblique — the noun goes लड़कों (m pl oblique), and its adjective follows into the -e form: अच्छे लड़कों (acchē ladkoṃ).',
    'Now the comparison word: तेज़ (tez, quick) ends in a consonant — invariant. It stays तेज़ for every noun in the language; no tail is invented for it.',
    'Finally the verb: दौड़ती हैं echoes the f.pl subject — the double stamp closes, and the sentence audits clean against the grid.',
    'Check the whole chain: अच्छी (f pl adj) + लड़कियाँ (f pl noun) + अच्छे (m pl obl adj) + लड़कों (m pl obl noun) + से (standard) + तेज़ (invariant) + दौड़ती हैं (f pl verb) — six agreement decisions, all consistent.',
  ], answer: 'अच्छी लड़कियाँ अच्छे लड़कों से तेज़ दौड़ती हैं — every tail consistent: -ī f pl, -e m pl oblique, से marking the bar, तेज़ invariant, दौड़ती हैं f pl.' },
  { kind: 'figure', caption: 'The genitive chain अच्छे लड़के की किताब with both agreement echoes drawn: the adjective bends back to its oblique noun, the genitive bends forward to the possessed.', svg: hin2DFig4('Chain diagram of acche larke ki kitab showing echo one from the adjective to the oblique noun and echo two from the genitive ki to the feminine noun kitab') },
  { kind: 'callout', tone: 'insight', title: 'The economy of three', text: 'Step back and price the system. English good needs zero forms; Hindi needs three — and buys with them a machine that marks gender and number twice per sentence (adjective plus verb) and again in every possession. Three tails (-ā, -ī, -e), five invariant hold-outs, two marker words (से, सबसे) — that is the entire adjective chapter of the grammar. Nothing else is coming: there is no fourth cell, no special comparative suffix, no agreement with the possessor. When a Hindi sentence looks complicated, audit it against this inventory and the complexity usually resolves into one familiar tail on one familiar word.' },
  { kind: 'para', text: 'Two interrogatives from lesson 2.3 turn out to be honorary adjectives: कैसा (kaisā, what kind of) and कितना (kitnā, how much) inflect exactly on this grid — कैसा लड़का, कैसी लड़की, कैसे लड़के (kaisā larkā, kaisī larkī, kaisē larke), कितनी किताबें (kitnī kitābēṃ, how many books). They are the questions the adjective answers, built with the adjective\u2019s own machinery — and कितना alone hints at where the course goes next, when the number words take over the counting.' },
  { kind: 'para', text: 'The possessive pronouns of lesson 2.3 are honorary adjectives too, and they are the daily proof that the grid runs everywhere. मेरा (merā, my) bends through all four cells: मेरा देश (merā deś, my country — m sg), मेरी किताब (merī kitāb — f sg), मेरे लड़के (merē larke — m pl, and the m sg oblique: मेरे लड़के की किताब), मेरी लड़कियाँ (merī larkiyāṃ — f pl, the same borrowed -ī). The possessive did not ask whom the country belongs to; it asked what the country IS, and printed that cell\u2019s tail. तेरा, हमारा, तुम्हारा, आप का, इस का — every genitive pronoun of lesson 2.3 runs the identical engine. Once you see that, the adjective stops being a topic and becomes a habit the whole language shares.' },
  { kind: 'para', text: 'One bridge to close. Numbers 2 and above drag their nouns into the plural cell — दो लड़के (do larke, two boys), तीन लड़कियाँ (tīn larkiyāṃ, three girls) — and any -ā adjective standing before them must print the plural tail: दो अच्छे लड़के (do acchē larke, two good boys), तीन अच्छी लड़कियाँ (tīn acchī larkiyāṃ). The agreement grid is about to meet the number words, and the number words have their own pinned census; that census is lesson 2.5.' },
  { kind: 'list', items: [
    'The grid: gender × number → suffix. Four cells, three tails — -ā (m sg), -ī (f sg AND f pl), -e (m pl, doubling as the m sg oblique).',
    'The machine: strip the dictionary -ā, bolt on the cell\u2019s tail — अच्छा अच्छी अच्छे अच्छी, लंबा लंबी लंबे लंबी, छोटा छोटी छोटे छोटी.',
    'The hold-outs: ख़राब मुश्किल आसान ख़ुश स्मार्ट never bend — ख़राब लड़का AND ख़राब लड़की, one form across all four cells.',
    'The ladder: से marks the standard (राम श्याम से लंबा है, 175 > 168); सबसे takes the maximum (max of 175, 168, 182 = 182 → हरि). The adjective never changes for comparison.',
    'The echoes: the adjective bends to its noun, the verb bends to the subject, the genitive का/की/के bends to the possessed — अच्छे लड़के की किताब.',
  ] },
  { kind: 'terms', items: [
    { term: 'viśeṣaṇ (विशेषण)', def: 'The adjective — literally the “special namer”, the word that qualifies a noun. Hindi places it before its noun, and most of it agrees.' },
    { term: 'agreement (the echo law)', def: 'The adjective’s copy of its noun’s gender and number, printed in the tail: m sg -ā, f sg -ī, m pl -e, f pl -ī. Also called concord; the verb and the genitive echo the same signal.' },
    { term: 'the -ā class', def: 'The inflecting adjectives — अच्छा, लंबा, छोटा, नया, काला, नीला — whose dictionary form ends in -ā and whose tail the agreement engine strips and swaps.' },
    { term: 'invariant (अविकारी)', def: 'An adjective with one form for all four cells — ख़राब, मुश्किल, आसान, ख़ुश, स्मार्ट — because it ends in a consonant or a non-ā vowel and offers the engine no hook.' },
    { term: 'the -e overlap', def: 'The coincidence that an inflecting adjective’s m pl form (-e) equals its m sg oblique form: अच्छे लड़के = good boys OR of the good boy; the next word (a plural verb, or a genitive की) disambiguates.' },
    { term: 'से (se)', def: 'The comparative standard-marker — the same postposition as from/with — tagging the bar: राम श्याम से लंबा है (Rām Śyām sē lambā hai, Ram is taller than Shyam; 175 > 168).' },
    { term: 'सबसे (sabse)', def: 'The superlative marker, visibly सब + से “than all”: सबसे लंबा = the tallest — whoever holds the brute-force maximum of the measured set (हरि, 182 cm).' },
    { term: 'the genitive cascade', def: 'The का/की/के set of lesson 2.2; its form follows the POSSESSED noun — की किताब — and it drags a masculine possessor into the oblique (लड़का → लड़के), which is where the adjective picks up the -e overlap.' },
    { term: 'the verb echo', def: 'The verb’s copy of the subject’s gender and number — दौड़ता / दौड़ती / दौड़ते / दौड़ती — stamping the same cell the adjective stamped, so a wrong tail breaks two words at once.' },
  ] },
  { kind: 'quiz', title: 'The Agreement Check', items: [
    {
      q: 'अच्छा must stand before लड़कियाँ (the f pl noun). Which form is correct?',
      options: ['अच्छा', 'अच्छे', 'अच्छा or अच्छे — both serve', 'अच्छी', 'अच्छें'],
      answer: 3,
      explain: 'The f pl cell borrows the f sg tail: stem अच्छ + -ī → अच्छी, giving अच्छी लड़कियाँ (acchī larkiyāṃ). The अच्छा option is the m sg dictionary form only; अच्छे is the m pl form — wrong gender (and, in the m sg oblique, wrong cell); the both-serve option invents a free variation Hindi does not have; and अच्छें with a nasal is not a form the adjective system makes.',
    },
    {
      q: 'How many DISTINCT suffix shapes does the inflecting adjective use across its four cells?',
      options: ['1 — like the invariants', '3', '4', '5', '2'],
      answer: 1,
      explain: 'Three distinct tails fill four cells: -ā (m sg), -ī (f sg AND f pl — the doubling cell), and -e (m pl, which doubles again as the m sg oblique). The 4 option counts cells, not distinct suffixes; 5 confuses the invariant census with the inflecting engine; 1 describes the invariant class, which never bends; and 2 has no reading anywhere in the grid.',
    },
    {
      q: 'राम श्याम से लंबा है — what exactly is से doing in this sentence?',
      options: ['marking श्याम as the subject', 'turning लंबा into a superlative', 'possessing — “of श्याम”', 'making the sentence past tense', 'marking the standard — “than श्याम”'],
      answer: 4,
      explain: 'से is the comparative standard-marker: it tags the bar the claim is measured against. श्याम (168 cm) is the standard; राम (175 cm) clears it because 175 > 168, so the sentence is true. The subject option is wrong — Hindi marks no subject with से here; the superlative job belongs to सबसे, not bare से; possession is the का/की/के cascade; and tense lives in है/था, never in से.',
    },
    {
      q: 'Which of these five adjectives never changes its form?',
      options: ['ख़राब', 'अच्छा', 'लंबा', 'नया', 'काला'],
      answer: 0,
      explain: 'ख़राब ends in the consonant ब, so the agreement engine has no -ā hook: one form serves all four cells — ख़राब लड़का AND ख़राब लड़की (ḵẖarāb larkā, ḵẖarāb larkī). The other four end in -ā and bend through the grid: अच्छा → अच्छी/अच्छे, लंबा → लंबी/लंबे, नया → नई/नए, काला → काली/काले.',
    },
    {
      q: 'Heights: राम 175 cm, श्याम 168 cm, हरि 182 cm. सबसे लंबा कौन है — who is the tallest?',
      options: ['राम (175)', 'श्याम (168)', 'राम and हरि tie', 'हरि (182)', 'no one — सबसे needs a plural noun'],
      answer: 3,
      explain: 'सबसे picks the brute-force maximum of the measured set: max{175, 168, 182} = 182, and 182 is हरि’s height — so हरि सबसे लंबा है. राम’s 175 clears श्याम’s 168 (the comparative: राम श्याम से लंबा है) but not हरि’s 182; the tie option is arithmetically false; and सबसे imposes no plural — it can crown a single noun in any cell (सबसे लंबी लड़की).',
    },
  ] },
  { kind: 'exercises', title: 'The Agreement Audit', sets: [
    { level: 'L1', questions: [
      {
        q: 'Print the four forms of अच्छा (acchā, good) against the four nouns लड़का, लड़की, लड़के, लड़कियाँ.',
        solution: [
          'Identify the class: अच्छा ends in -ā, so it is inflecting — the grid applies.',
          'Fix the stem: strip the dictionary -ā, leaving अच्छ-; the stem never changes.',
          'Run the singular cells: m sg -ā → अच्छा लड़का (acchā larkā); f sg -ī → अच्छी लड़की (acchī larkī).',
          'Now, run the plurals: m pl -e → अच्छे लड़के (acchē larke); f pl borrows -ī → अच्छी लड़कियाँ (acchī larkiyāṃ).',
          'Check the census: four phrases, three distinct adjective forms — अच्छी serves both feminine cells.',
          'Hence the four forms are अच्छा · अच्छी · अच्छे · अच्छी in grid order.',
        ],
        answer: 'अच्छा लड़का · अच्छी लड़की · अच्छे लड़के · अच्छी लड़कियाँ (acchā larkā, acchī larkī, acchē larke, acchī larkiyāṃ).',
        figures: [{ caption: 'अच्छा across the four cells — four phrases, three distinct forms, the feminine doubling visible.', svg: hin2DSol1('Mini grid of the four accha forms paired with boy and girl nouns in singular and plural') }],
      },
      {
        q: 'Fill in the correct form and justify: ___ किताब (choose between अच्छा and अच्छी).',
        solution: [
          'Identify the noun: किताब (kitāb, book) — a loan feminine, one of lesson 2.1’s gender-keepers.',
          'Locate the cell: f sg.',
          'Apply the grid: f sg takes -ī, so the adjective prints अच्छी (acchī).',
          'Check the wrong option: अच्छा is the m sg form and cannot serve a feminine noun in any register.',
          'Hence the phrase is अच्छी किताब (acchī kitāb) — a good book.',
        ],
        answer: 'अच्छी किताब (acchī kitāb) — किताब is feminine, so the f sg cell demands -ī.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Swap each phrase to a feminine singular partner: लंबा लड़का → लंबी लड़की is given; now convert छोटा कमरा and नया घर by choosing f sg partner nouns.',
        solution: [
          'Model the pattern with the given pair: लंबा (m sg) → लंबी (f sg), and the noun swaps cells too — लड़का → लड़की.',
          'Take छोटा कमरा (choṭā kamrā): strip छोटा’s -ā and add -ī → छोटी; choose the f sg partner noun मेज़ (mez, table): छोटी मेज़ (choṭī mez).',
          'Take नया घर (nayā ghar): नया → नई (the stem keeps its y — नई, naī); choose the partner दुकान (dukān, shop): नई दुकान (naī dukān).',
          'Check the nouns: मेज़ and दुकान end in consonants and are feminine — they never bend themselves.',
          'Hence: छोटी मेज़ and नई दुकान, with the -ī tail on the adjective both times.',
        ],
        answer: 'लंबी लड़की · छोटी मेज़ (choṭī mez) · नई दुकान (naī dukān).',
      },
      {
        q: 'Which one of आसान, नीला, पूरा is invariant — and what is the test?',
        solution: [
          'Run the ending test on each: the invariant class offers no final -ā for the engine to grab.',
          'आसान (āsān) ends in the consonant न — no hook: invariant, one form before every noun (आसान लड़का, आसान लड़की, आसान सवाल).',
          'नीला (nīlā, blue) ends in -ā — it bends: नीली साड़ी (nīlī sāṛī), नीले कमरे (nīlē kamrē).',
          'पूरा (pūrā, whole) ends in -ā — it bends: पूरी किताब (pūrī kitāb), पूरे दिन (pūrē din).',
          'Hence आसान is the invariant, and the test is the final letter: consonant holds, -ā bends.',
        ],
        answer: 'आसान (āsān) — it ends in a consonant (न) and never bends; नीला and पूरा end in -ā and inflect (नीली/नीले, पूरी/पूरे).',
      },
      {
        q: 'Fill the verb echo: लड़कियाँ दौड़___ हैं — and explain the stamp the grammar prints.',
        solution: [
          'Identify the subject cell: लड़कियाँ (larkiyāṃ) is f pl.',
          'Take the verb-echo law: the verb bends to the same cell the adjective did — f pl → दौड़ती (daudtī).',
          'So the full clause is लड़कियाँ दौड़ती हैं (larkiyāṃ daudtī haiṃ) — the same cell stamped twice, once on the noun phrase, once on the verb.',
          'Compare the verb four-way: लड़का दौड़ता है (m sg), लड़के दौड़ते हैं (m pl), लड़कियाँ दौड़ती हैं (f pl) — the verb mirrors the adjective grid exactly.',
          'Hence the blank takes ती: दौड़ती हैं.',
        ],
        answer: 'लड़कियाँ दौड़ती हैं — the f pl subject stamps -ी on the verb, exactly as it stamps -ी on the adjective.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Build the comparison from the data: राम 175 cm, श्याम 168 cm. Write the से sentence and verify its direction.',
        solution: [
          'Find the claim and the bar: 175 > 168, so राम is the winner and श्याम is the standard.',
          'Mark the standard with से: श्याम से (Śyām sē) — than Shyam.',
          'Keep the adjective in the winner’s cell: राम is m sg, so लंबा stays लंबा (lambā) — comparison invents no new tail.',
          'Assemble: राम श्याम से लंबा है (Rām Śyām sē lambā hai) — Ram is taller than Shyam.',
          'Verify with the antonym sentence: श्याम राम से छोटा है (Śyām Rām sē choṭā hai) — same से, flipped roles; both sentences are true at once.',
        ],
        answer: 'राम श्याम से लंबा है (175 > 168) — से marks श्याम as the standard; लंबा never changes.',
      },
      {
        q: 'Build the genitive chain for “the good boy’s book” from the parts अच्छा + लड़का + का/की/के + किताब.',
        solution: [
          'Put the possessor in genitive position: after the genitive marker, लड़का must take the m sg oblique form — लड़के (larke), the ा→े rule of lesson 2.2.',
          'The adjective follows its noun into the oblique: अच्छा → अच्छे (acchē) — the -e overlap form, identical to the m pl form.',
          'Choose the genitive by the POSSESSED noun: किताब is f sg, so the cascade prints की (kī) — not का, not के.',
          'Assemble the chain: अच्छे लड़के की किताब (acchē larke kī kitāb) — one boy, one book.',
          'Audit both echoes: अच्छे bends back to लड़के; की bends forward to किताब — two contracts, both signed.',
        ],
        answer: 'अच्छे लड़के की किताब (acchē larke kī kitāb) — oblique possessor अच्छे लड़के, genitive की agreeing with किताब.',
      },
      {
        q: 'Translate “the difficult books” using किताबें (kitābēṃ, f pl) — and show what changes if the adjective is अच्छा instead.',
        solution: [
          'Identify the cell: किताबें is f pl — cell 4 of the grid.',
          'मुश्किल is invariant: no -ā hook (it ends in ल), so it prints one form — मुश्किल किताबें (muśkil kitābēṃ).',
          'Now, the contrast: अच्छा IS inflecting, so cell 4 borrows the f sg tail — अच्छी किताबें (acchī kitābēṃ).',
          'Read the pair aloud: मुश्किल किताबें — the adjective never moved; अच्छी किताबें — the tail moved exactly once.',
          'Hence: मुश्किल किताबें is the invariant translation; अच्छी किताबें shows the inflecting alternative.',
        ],
        answer: 'मुश्किल किताबें (muśkil kitābēṃ); with अच्छा the phrase becomes अच्छी किताबें — the f pl cell borrows -ī.',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'Error correction (exam-style): a student writes मुश्किला सवालें for “difficult questions”. Find the error and repair the phrase.',
        solution: [
          'Identify the adjective: मुश्किल (muśkil) ends in the consonant ल — it belongs to the invariant class.',
          'Diagnose the error: the student invented a feminine tail that the engine cannot produce for an invariant word — मुश्किला is not a Hindi word.',
          'Repair the adjective: मुश्किल, unchanged, in every cell — the one-form law.',
          'Check the noun: सवालें (savālēṃ) is already f pl and carries its own plural sign — the noun does the marking here.',
          'Hence the correct phrase is मुश्किल सवालें (muśkil savālēṃ) — difficult questions, no invented tail.',
        ],
        answer: 'मुश्किला सवालें → मुश्किल सवालें (muśkil savālēṃ); मुश्किल is invariant and never takes a tail.',
      },
      {
        q: 'Exam-style MCQ with data: राम 175 cm, श्याम 168 cm, हरि 182 cm — सबसे लंबा ___ है. Choose राम / श्याम / हरि / कोई नहीं, and justify the adjective’s tail.',
        solution: [
          'Brute-force the maximum: compare 175, 168, 182 — 182 is the largest.',
          'Name the holder: 182 cm is हरि’s height, so हरि is सबसे लंबा.',
          'Check the adjective’s cell: हरि is masculine singular, so लंबा prints its m sg tail — the dictionary form itself.',
          'Reject the distractors: राम (175) clears श्याम (168) but not हरि; श्याम (168) is actually सबसे छोटा; कोई नहीं fails because a maximum always exists.',
          'Hence: हरि सबसे लंबा है (Hari sabse lambā hai).',
        ],
        answer: 'हरि — max{175, 168, 182} = 182, and लंबा keeps the m sg tail.',
        figures: [{ caption: 'The सबसे ladder, brute-forced: the max ring closes on हरि at 182.', svg: hin2DSol3('Small bar ladder of heights 168, 175, 182 with a dashed ring around the tallest bar Hari') }],
      },
      {
        q: 'Choose the genitive: अच्छे लड़के ___ दादी (the good boy’s grandmother) — का, की, or के? Defend against the classic trap.',
        solution: [
          'Locate the possessor: लड़के (m sg oblique, already correct after the genitive slot).',
          'Take the cascade law: the genitive agrees with the POSSESSED noun, not the possessor.',
          'Identify the possessed: दादी (dādī, grandmother) — feminine singular, one of lesson 2.1’s -ī pairs.',
          'Choose: f sg → की. The trap is choosing का because the possessor is masculine — the possessor’s gender is irrelevant to the genitive’s tail.',
          'Hence: अच्छे लड़के की दादी (acchē larke kī dādī) — the good boy’s grandmother.',
        ],
        answer: 'की — अच्छे लड़के की दादी; the genitive follows दादी (f sg), never the masculine possessor.',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'Explain the -e overlap: why does अच्छे लड़के की किताब contain ONE boy even though अच्छे looks plural?',
        solution: [
          'Set the ambiguity: अच्छे is both the m pl direct form and the m sg oblique form — the overlap cell of the grid.',
          'Test reading one: if अच्छे लड़के were direct m pl (good boys), the phrase could not continue with की — a bare direct phrase takes no genitive.',
          'Test reading two: की is the genitive, and the genitive forces its possessor into the oblique; m sg oblique of लड़का is लड़के — so अच्छा follows into the oblique -e, printing अच्छे.',
          'Audit the possessed: किताब is f sg, matching की — ONE book, consistent with ONE boy.',
          'For the true plural possessor the noun must carry -ों: अच्छे लड़कों की किताब (acchē ladkoṃ kī kitāb) — the noun, not the adjective, carries the plural-oblique mark.',
          'Hence: अच्छे लड़के की किताब is one good boy’s book — the की is the referee.',
        ],
        answer: 'अच्छे here is m sg OBLIQUE (forced by the genitive की); the true plural possessor prints अच्छे लड़कों की किताब.',
        figures: [{ caption: 'The two readings of अच्छे लड़के — direct plural vs oblique singular — and the की that forces the second.', svg: hin2DSol2('Two-reading card for acche larke: the direct plural good boys above, the oblique singular inside acche larke ki kitab below') }],
      },
      {
        q: 'Demonstrate the three agreement targets for लड़की (larkī) with one phrase each, and name the direction each echo looks.',
        solution: [
          'Target one, the noun: the adjective bends BACK to its noun — अच्छी लड़की (acchī larkī): f sg cell, -ī tail.',
          'Target two, the verb: the verb bends BACK to the subject — लड़की दौड़ती है (larkī daudtī hai): the same f sg stamp on the verb.',
          'Target three, the genitive: the genitive bends FORWARD to the possessed — अच्छी लड़की की किताब: की agrees with किताब (f), while the possessor लड़की stays unchanged (feminine nouns do not shift in the oblique).',
          'Contrast the possessor cell: swap to लड़के (m sg oblique) and only the adjective moves — अच्छे लड़के की किताब; the की stays because किताब stayed.',
          'Hence: noun-echo backward, verb-echo backward, genitive-echo forward — three targets, two directions.',
        ],
        answer: 'अच्छी लड़की (noun echo) · लड़की दौड़ती है (verb echo) · अच्छी लड़की की किताब (genitive echo, की → किताब).',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Give the morphological reason the five invariants ख़राब मुश्किल आसान ख़ुश स्मार्ट resist the grid, and test each final letter.',
        solution: [
          'State the engine: the agreement machine strips a final -ā and bolts on the cell’s tail; no -ā, no purchase.',
          'Test the finals one by one: ख़राब ends in ब (b), मुश्किल in ल (l), आसान in न (n), ख़ुश in श (ś), स्मार्ट in ट (ṭ) — five consonants, zero hooks.',
          'Trace the strata: ख़राब, मुश्किल, आसान and ख़ुश are Persian/Arabic loans; स्मार्ट is English — the invariant class lives mostly in the loan strata.',
          'State the law honestly: loan consonant-final adjectives never bend, native -ā adjectives always bend, and a few loan -ā words (ज़्यादा) are dictionary hold-outs.',
          'Hence the one-form law: ख़राब लड़का AND ख़राब लड़की — the same token in all four cells; restraint is the grammar.',
        ],
        answer: 'All five end in consonants — no -ā hook for the agreement engine — so one form serves all four cells; the class lives in the Persian/Arabic/English strata.',
      },
      {
        q: 'A paragraph uses six adjectives: four of the -ā class and two invariants. What is the MAXIMUM number of distinct adjective word-forms the paragraph can print? Justify with the grid.',
        solution: [
          'Price the inflecting class first: each -ā adjective draws from the four-cell grid, which holds only three distinct tails — -ā, -ī, -e.',
          'So each of the four -ā adjectives can contribute at most 3 distinct forms: 4 × 3 = 12.',
          'Price the invariants: the one-form law caps each at exactly 1: 2 × 1 = 2.',
          'Sum the maximum: 12 + 2 = 14 distinct word-forms across the whole paragraph.',
          'Note what sets the ceiling: the f pl cell borrows -ī and the m sg oblique borrows -e — the collisions, not the cells, cap the count.',
          'Hence the maximum is 14.',
        ],
        answer: '14 — 4 × 3 (the -ā class, capped by the 3-suffix grid) + 2 × 1 (the invariants).',
      },
    ] },
  ] },
]

export const lessonHin204: Lesson = {
  id: 'hin-adjectives-agreement',
  number: '2.4',
  title: "The Adjective's Agreement",
  concepts: [
    'the four-cell agreement grid',
    'the acchā four-way',
    'the -e oblique overlap',
    'the invariant five',
    'से the standard-marker',
    'सबसे the superlative ladder',
    'the genitive-chain echo',
  ],
  objectives: [
    'apply the four-cell agreement grid to put any -ā class adjective before any noun with the right suffix',
    'name the three distinct suffixes (-ā, -ī, -e) and explain why four cells need only three forms',
    'spot the five everyday invariants ख़राब मुश्किल आसान ख़ुश स्मार्ट and leave them unchanged in all four cells',
    'build से comparisons and सबसे superlatives from measured heights without changing the adjective',
    'trace the two agreement echoes inside the genitive chain अच्छे लड़के की किताब',
  ],
  prerequisites: ['hin-pronouns-register'],
  sources: ['hin-ch02-ground'],
  blocks: hin2DBlocks,
}
