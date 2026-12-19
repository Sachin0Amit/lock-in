import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 4 — lesson 4.4 "The Complex Sentence\u2019s Craft"
 * (SEAT D of the hindi-ch04 authoring swarm; task 5-D).
 *
 * The lesson carries the complex-sentence craft: the कि complement hinge
 * (2 frames: मुझे लगता है कि वह आएगा / मुझे पता है कि बारिश आएगी — कि follows
 * the matrix verb and carries the whole clause), the embedded question
 * in-situ (2 frames: मुझे नहीं पता कि वह कब आएगा / उसने पूछा कि मैं कहाँ
 * रहता हूँ — the wh word stays in its slot INSIDE the कि clause), the 3
 * infinitive routes (खाने के लिए purpose — the oblique craft खाना → खाने;
 * पढ़ने जाना motion; खेलना अच्छा है subject), the 4 coordinators
 * (और / लेकिन / या / इसलिए), the 3-rung ladder (वह पढ़ता है / वह पढ़ता है
 * और लिखता है / वह पढ़ता है कि दुनिया बदलती है), and the ch.3 owned engines
 * cross-referenced (the participles 3.3 + the conjunctive participle 3.4):
 * 14 frames total (2 + 2 + 3 + 4 + 3).
 *
 * Prefix law: every helper and figure function carries the hin4D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin4Dc = {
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
const hin4Df = 'system-ui, sans-serif'
const hin4Dr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin4D SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin4DTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin4Dc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin4Dr(x)}" y="${hin4Dr(y)}" font-family="${hin4Df}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin4DDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin4Dc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin4Dr(x)}" y="${hin4Dr(y)}" font-family="${hin4Df}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin4DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Dc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin4Dr(x1)}" y1="${hin4Dr(y1)}" x2="${hin4Dr(x2)}" y2="${hin4Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin4DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin4Dr(x)}" y="${hin4Dr(y)}" width="${hin4Dr(w)}" height="${hin4Dr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin4DArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin4Dr(x)},${hin4Dr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin4DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Dc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin4DLine(x1, y1, x2, y2, color, w, dash) + hin4DArrowHead(x2, y2, a, color)
}

const hin4DPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin4Dc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin4DRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin4DTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin4DBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin4Dr(cx)}" cy="${hin4Dr(cy)}" r="9.5" fill="${hin4Dc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin4Dr(cx)}" y="${hin4Dr(cy + 4)}" font-family="${hin4Df}" font-size="11" fill="${hin4Dc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the कि hinge: 4 matrix frames, one subordinator, 4 intact clauses */
const hin4DFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 688, 360, hin4Dc.paper, hin4Dc.green, 1.6, 12))
  p.push(hin4DTxt(350, 32, 'the कि hinge: the matrix verb opens, the clause rides intact', 13.5, hin4Dc.deep, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['मुझे लगता है', 'mujhe lagtā hai — it seems to me', 'वह आएगा', 'vo āegā — he will come'],
    ['मुझे पता है', 'mujhe patā hai — I know', 'बारिश आएगी', 'bārish āegī — the rain will come'],
    ['उसने पूछा', 'usne pūchhā — he asked', 'मैं कहाँ रहता हूँ', 'maiṃ kahāṃ rahtā hūṃ — where I live'],
    ['उसने कहा', 'usne kahā — he said', 'दुनिया बदलती है', 'duniyā badaltī hai — the world changes'],
  ]
  p.push(hin4DRect(272, 50, 44, 224, hin4Dc.panel, hin4Dc.amber, 2, 10))
  p.push(hin4DDev(294, 156, 'कि', 24, hin4Dc.amber, '700'))
  p.push(hin4DTxt(294, 182, 'kii — the hinge', 9, hin4Dc.orange, 'middle', '700'))
  rows.forEach((r, i) => {
    const y = 56 + i * 56
    p.push(hin4DRect(30, y, 214, 46, hin4Dc.white, hin4Dc.green, 1.8, 8))
    p.push(hin4DDev(137, y + 22, r[0], 13.5))
    p.push(hin4DTxt(137, y + 38, r[1], 8, hin4Dc.tealInk))
    p.push(hin4DArrow(248, y + 23, 268, y + 23, hin4Dc.green, 2.2))
    p.push(hin4DArrow(320, y + 23, 340, y + 23, hin4Dc.green, 2.2))
    p.push(hin4DRect(344, y, 320, 46, hin4Dc.white, hin4Dc.teal, 1.8, 8))
    p.push(hin4DDev(504, y + 22, r[2], 13.5))
    p.push(hin4DTxt(504, y + 38, r[3], 8, hin4Dc.tealInk))
  })
  p.push(hin4DRect(30, 296, 634, 42, hin4Dc.panel, hin4Dc.sep, 1.8, 8))
  p.push(hin4DTxt(350, 314, 'कि follows the matrix verb and carries the WHOLE clause — no trace, no movement', 11.5, hin4Dc.deep, 'middle', '700'))
  p.push(hin4DTxt(350, 330, 'four matrix frames of thinking, knowing and saying; one hinge; four clauses riding intact', 9.5, hin4Dc.tealInk))
  return hin4DSvg(700, 372, label, p.join(''))
}

/* F2 — the embedded-question in-situ panel: the wh never moves */
const hin4DFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 688, 384, hin4Dc.paper, hin4Dc.green, 1.6, 12))
  p.push(hin4DTxt(350, 32, 'the embedded question: the wh stays home inside the कि clause', 13.5, hin4Dc.deep, 'middle', '700'))
  p.push(hin4DRect(30, 56, 210, 54, hin4Dc.white, hin4Dc.green, 1.8, 8))
  p.push(hin4DDev(135, 78, 'मुझे नहीं पता', 13.5))
  p.push(hin4DTxt(135, 96, 'mujhe nahīṃ patā — I do not know', 8, hin4Dc.tealInk))
  p.push(hin4DArrow(244, 83, 268, 83, hin4Dc.green, 2.2))
  p.push(hin4DRect(272, 65, 40, 36, hin4Dc.panel, hin4Dc.amber, 2, 8))
  p.push(hin4DDev(292, 89, 'कि', 15, hin4Dc.amber, '700'))
  p.push(hin4DArrow(316, 83, 340, 83, hin4Dc.green, 2.2))
  p.push(hin4DRect(344, 56, 320, 54, hin4Dc.white, hin4Dc.orange, 2, 8))
  p.push(hin4DTxt(410, 78, 'वह', 13.5, hin4Dc.ink, 'start', '500'))
  p.push(hin4DTxt(462, 78, 'कब', 13.5, hin4Dc.orange, 'start', '700'))
  p.push(hin4DTxt(530, 78, 'आएगा', 13.5, hin4Dc.ink, 'start', '500'))
  p.push(hin4DTxt(504, 96, 'kab stays in its slot — after the subject, before the verb', 8, hin4Dc.orange, 'middle', '600'))
  p.push(hin4DRect(30, 132, 210, 54, hin4Dc.white, hin4Dc.green, 1.8, 8))
  p.push(hin4DDev(135, 154, 'उसने पूछा', 13.5))
  p.push(hin4DTxt(135, 172, 'usne pūchhā — he asked', 8, hin4Dc.tealInk))
  p.push(hin4DArrow(244, 159, 268, 159, hin4Dc.green, 2.2))
  p.push(hin4DRect(272, 141, 40, 36, hin4Dc.panel, hin4Dc.amber, 2, 8))
  p.push(hin4DDev(292, 165, 'कि', 15, hin4Dc.amber, '700'))
  p.push(hin4DArrow(316, 159, 340, 159, hin4Dc.green, 2.2))
  p.push(hin4DRect(344, 132, 320, 54, hin4Dc.white, hin4Dc.orange, 2, 8))
  p.push(hin4DTxt(400, 154, 'मैं', 13.5, hin4Dc.ink, 'start', '500'))
  p.push(hin4DTxt(448, 154, 'कहाँ', 13.5, hin4Dc.orange, 'start', '700'))
  p.push(hin4DTxt(520, 154, 'रहता हूँ', 13.5, hin4Dc.ink, 'start', '500'))
  p.push(hin4DTxt(504, 172, 'kahaan stays in its slot — the clause embeds unchanged', 8, hin4Dc.orange, 'middle', '600'))
  p.push(hin4DRect(30, 212, 634, 110, hin4Dc.panel2, hin4Dc.sep, 1.8, 8))
  p.push(hin4DTxt(350, 234, 'the honest English contrast: the direct question inverts, the embedded question must undo it', 11.5, hin4Dc.deep, 'middle', '700'))
  p.push(hin4DTxt(350, 256, 'direct: When will he come? → embedded: I do not know when he will come (inversion undone, do dropped)', 10.5, hin4Dc.ink, 'middle', '600'))
  p.push(hin4DTxt(350, 278, 'Hindi: direct वह कब आएगा? → embedded मुझे नहीं पता कि वह कब आएगा — one word कि added, nothing rebuilt', 10.5, hin4Dc.tealInk, 'middle', '600'))
  p.push(hin4DTxt(350, 300, 'no indirect-question machine exists in Hindi: कि plus the plain clause, and the wh never moves', 9.5, hin4Dc.tealInk))
  p.push(hin4DRect(30, 336, 634, 34, hin4Dc.panel, hin4Dc.sep, 1.8, 8))
  p.push(hin4DTxt(350, 358, 'कब and कहाँ stay home — in-situ inside the कि clause: 4.2\u2019s law holds under subordination', 11, hin4Dc.deep, 'middle', '700'))
  return hin4DSvg(700, 396, label, p.join(''))
}

/* F4 — the 3-rung ladder: simple → coordinated → subordinated */
const hin4DFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 688, 384, hin4Dc.paper, hin4Dc.green, 1.6, 12))
  p.push(hin4DTxt(350, 32, 'the 3-rung ladder: one simple frame, three sentence types', 13.5, hin4Dc.deep, 'middle', '700'))
  const rungs: Array<[string, string, string, string, string, string]> = [
    ['वह पढ़ता है', 'one clause — nothing joined', '', '', 'simple · सरल', hin4Dc.green],
    ['वह पढ़ता है और लिखता है', 'two equal clauses + और (aur)', 'और', 'aur — joins equals', 'compound · संयुक्त', hin4Dc.amber],
    ['वह पढ़ता है कि दुनिया बदलती है', 'matrix clause + कि clause nested', 'कि', 'kii — nests a clause', 'complex · मिश्र', hin4Dc.orange],
  ]
  rungs.forEach((r, i) => {
    const y = 56 + i * 92
    p.push(hin4DRect(30, y, 634, 72, i % 2 === 0 ? hin4Dc.white : hin4Dc.panel2, r[5], 2, 10))
    p.push(hin4DBadge(56, y + 36, String(i + 1), r[5]))
    p.push(hin4DDev(230, y + 32, r[0], i === 2 ? 13.5 : 14.5))
    p.push(hin4DTxt(230, y + 52, r[1], 9, hin4Dc.tealInk))
    if (r[2]) {
      p.push(hin4DBadge(452, y + 30, r[2], r[5]))
      p.push(hin4DTxt(452, y + 54, r[3], 8.5, r[5], 'middle', '600'))
    }
    p.push(hin4DPill(540, y + 14, r[4], r[5], 9.5))
    if (i < 2) {
      p.push(hin4DArrow(347, y + 76, 347, y + 88, hin4Dc.amber, 2.2))
      p.push(hin4DTxt(372, y + 85, i === 0 ? 'add और + a twin clause' : 'swap और for the hinge कि', 9, hin4Dc.amber, 'start', '600'))
    }
  })
  p.push(hin4DRect(30, 330, 634, 34, hin4Dc.panel, hin4Dc.sep, 1.8, 8))
  p.push(hin4DTxt(350, 348, 'the joiner is the diagnosis: और joins EQUALS (compound) — कि NESTS a clause (complex)', 11, hin4Dc.deep, 'middle', '700'))
  p.push(hin4DTxt(350, 360, 'one frame, three rungs: सरल → संयुक्त → मिश्र, one joiner word apart', 9.5, hin4Dc.tealInk))
  return hin4DSvg(700, 396, label, p.join(''))
}

/* F3 — the 3 infinitive routes board: purpose, motion, subject */
const hin4DFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 688, 400, hin4Dc.paper, hin4Dc.green, 1.6, 12))
  p.push(hin4DTxt(350, 32, 'the infinitive\u2019s three routes: purpose, motion, subject', 13.5, hin4Dc.deep, 'middle', '700'))
  const cols: Array<[string, string, string, string[], string[], string[], string, string]> = [
    ['route 1 · purpose', hin4Dc.green, 'खाना → खाने के लिए', ['the oblique craft:', 'खाना → खाने (nā → ne)', '+ के लिए (for)'], ['बच्चे रसोई में', 'गए खाने के लिए'], ['the children went to the kitchen to eat'], 'khaanaa → khaane ke liye', 'purpose'],
    ['route 2 · motion', hin4Dc.amber, 'पढ़ना → पढ़ने जाना', ['the motion frame:', 'oblique infinitive + जाना', 'no postposition needed'], ['वह पढ़ने जाता है'], ['he goes to study'], 'paṛhnā → paṛhne jānā', 'motion'],
    ['route 3 · subject', hin4Dc.teal, 'खेलना अच्छा है', ['the bare subject:', 'infinitive = masculine noun', 'direct case, no oblique'], ['सोना ज़रूरी है'], ['sleeping is necessary'], 'khelnā acchā hai', 'subject'],
  ]
  cols.forEach((c, i) => {
    const x = 30 + i * 216
    p.push(hin4DRect(x, 54, 202, 280, hin4Dc.white, c[1], 2, 10))
    p.push(hin4DBadge(x + 24, 68, String(i + 1), c[1]))
    p.push(hin4DTxt(x + 40, 72, c[0], 11, c[1], 'start', '700'))
    p.push(hin4DDev(x + 101, 104, c[2], 13))
    p.push(hin4DTxt(x + 101, 122, c[6], 9, hin4Dc.tealInk))
    p.push(hin4DRect(x + 8, 134, 186, 62, hin4Dc.panel, hin4Dc.sep, 1.6, 6))
    c[3].forEach((l, j) => p.push(hin4DTxt(x + 101, 150 + j * 15, l, 8.5, j === 0 ? hin4Dc.ink : hin4Dc.tealInk, 'middle', j === 0 ? '700' : '500')))
    p.push(hin4DTxt(x + 101, 218, 'drilled frame', 8.5, hin4Dc.ink, 'middle', '700'))
    c[4].forEach((d, j) => p.push(hin4DDev(x + 101, 240 + j * 18, d, 12.5)))
    c[5].forEach((g, j) => p.push(hin4DTxt(x + 101, 288 + j * 14, g, 8.5, hin4Dc.tealInk)))
    p.push(hin4DTxt(x + 101, 320, 'the ' + c[7] + ' route', 9, c[1], 'middle', '700'))
  })
  p.push(hin4DRect(30, 346, 634, 40, hin4Dc.panel, hin4Dc.sep, 1.8, 8))
  p.push(hin4DTxt(350, 364, 'routes 1 and 2 wear the oblique ने; route 3 stays bare — the infinitive is a noun, and nouns decline', 11, hin4Dc.deep, 'middle', '700'))
  p.push(hin4DTxt(350, 380, 'same mint (root + ना), three destinations: purpose, motion, subject', 9.5, hin4Dc.tealInk))
  return hin4DSvg(700, 412, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin4DSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 478, 150, hin4Dc.paper, hin4Dc.amber, 1.6, 10))
  p.push(hin4DTxt(245, 30, 'the 4-coordinator census', 12, hin4Dc.deep, 'middle', '700'))
  const cells: Array<[string, string, string]> = [
    ['और', 'aur — and', hin4Dc.green],
    ['लेकिन', 'lekin — but', hin4Dc.amber],
    ['या', 'yaa — or', hin4Dc.teal],
    ['इसलिए', 'isliye — therefore', hin4Dc.orange],
  ]
  cells.forEach((c, i) => {
    const x = 26 + i * 114
    p.push(hin4DRect(x, 44, 106, 56, hin4Dc.white, c[2], 1.8, 8))
    p.push(hin4DDev(x + 53, 70, c[0], 15))
    p.push(hin4DTxt(x + 53, 90, c[1], 8.5, hin4Dc.tealInk))
  })
  p.push(hin4DTxt(245, 124, 'four joiners, four jobs — every clause an equal', 10, hin4Dc.ink, 'middle', '600'))
  p.push(hin4DTxt(245, 140, 'या offers a choice; इसलिए chains the result — compound builders, not nesters', 9, hin4Dc.tealInk))
  return hin4DSvg(490, 162, label, p.join(''))
}

const hin4DSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 478, 150, hin4Dc.paper, hin4Dc.green, 1.6, 10))
  p.push(hin4DTxt(245, 30, 'the कि hinge', 12, hin4Dc.deep, 'middle', '700'))
  p.push(hin4DRect(30, 52, 170, 50, hin4Dc.white, hin4Dc.green, 1.8, 8))
  p.push(hin4DDev(115, 74, 'मुझे लगता है', 13.5))
  p.push(hin4DTxt(115, 92, 'it seems to me', 8.5, hin4Dc.tealInk))
  p.push(hin4DArrow(204, 77, 230, 77, hin4Dc.green, 2.2))
  p.push(hin4DRect(236, 52, 44, 50, hin4Dc.panel, hin4Dc.amber, 2, 8))
  p.push(hin4DDev(258, 76, 'कि', 17, hin4Dc.amber, '700'))
  p.push(hin4DTxt(258, 92, 'kii', 8.5, hin4Dc.orange))
  p.push(hin4DArrow(284, 77, 310, 77, hin4Dc.green, 2.2))
  p.push(hin4DRect(316, 52, 132, 50, hin4Dc.white, hin4Dc.teal, 1.8, 8))
  p.push(hin4DDev(382, 74, 'वह आएगा', 12.5))
  p.push(hin4DTxt(382, 92, 'he will come', 8.5, hin4Dc.tealInk))
  p.push(hin4DTxt(245, 124, 'कि follows the matrix verb and carries the whole clause', 10, hin4Dc.ink, 'middle', '600'))
  p.push(hin4DTxt(245, 140, 'no movement, no trace — the clause rides intact', 9, hin4Dc.tealInk))
  return hin4DSvg(490, 162, label, p.join(''))
}

const hin4DSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 478, 150, hin4Dc.paper, hin4Dc.orange, 1.6, 10))
  p.push(hin4DTxt(245, 30, 'the oblique machine: खाना → खाने', 12, hin4Dc.deep, 'middle', '700'))
  const cells: Array<[string, string, string]> = [
    ['खाना → खाने', '+ के लिए (purpose)', hin4Dc.green],
    ['पढ़ना → पढ़ने', '+ जाना (motion)', hin4Dc.amber],
    ['खेलना', 'bare (subject)', hin4Dc.teal],
  ]
  cells.forEach((c, i) => {
    const x = 26 + i * 114
    p.push(hin4DRect(x, 44, 106, 56, hin4Dc.white, c[2], 1.8, 8))
    p.push(hin4DDev(x + 53, 68, c[0], 11.5))
    p.push(hin4DTxt(x + 53, 90, c[1], 8, hin4Dc.tealInk))
  })
  p.push(hin4DTxt(245, 124, 'ना → ने before के लिए and the motion verb — bare in the subject seat', 10, hin4Dc.ink, 'middle', '600'))
  p.push(hin4DTxt(245, 140, 'one mint (root + ना), one oblique law, three destinations', 9, hin4Dc.tealInk))
  return hin4DSvg(490, 162, label, p.join(''))
}

const hin4DSol4 = (label: string): string => {
  const p: string[] = []
  p.push(hin4DRect(6, 6, 478, 150, hin4Dc.paper, hin4Dc.teal, 1.6, 10))
  p.push(hin4DTxt(245, 28, 'the ladder in one word each', 12, hin4Dc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['वह पढ़ता है', 'simple · सरल', hin4Dc.green],
    ['वह पढ़ता है और लिखता है', 'compound · संयुक्त', hin4Dc.amber],
    ['वह पढ़ता है कि दुनिया बदलती है', 'complex · मिश्र', hin4Dc.orange],
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 28
    p.push(hin4DRect(30, y, 300, 24, i % 2 === 0 ? hin4Dc.white : hin4Dc.panel2, r[2], 1.6, 6))
    p.push(hin4DTxt(44, y + 17, r[0], 11, hin4Dc.ink, 'start', '500'))
    p.push(hin4DTxt(340, y + 17, r[1], 9, r[2], 'start', '700'))
  })
  p.push(hin4DTxt(245, 144, 'और joins equals; कि nests a clause — the joiner is the diagnosis', 9.5, hin4Dc.tealInk, 'middle', '600'))
  return hin4DSvg(490, 162, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */
export const lessonHin404: Lesson = {
  id: 'hin-complex-sentence-craft',
  number: '4.4',
  title: 'The Complex Sentence\u2019s Craft',
  concepts: [
    'the कि hinge: the complement clause rides intact',
    'the embedded question: the wh word stays in situ',
    'the infinitive\u2019s three routes (के लिए / जाना / subject)',
    'the oblique craft: खाना → खाने',
    'the 4 coordinators और / लेकिन / या / इसलिए',
    'the 3-rung ladder: सरल → संयुक्त → मिश्र',
    'the owned participle engines (3.3 + 3.4)',
  ],
  objectives: [
    'Attach a full complement clause to the matrix verbs of thinking, knowing and saying with कि.',
    'Embed any wh question inside a कि clause without moving the wh word.',
    'Build the three infinitive routes and apply the oblique law before के लिए.',
    'Join clauses with the 4 coordinators and name the sentence type each construction yields.',
    'Diagnose any sentence on the 3-rung ladder and combine two simple sentences into one complex one.',
  ],
  prerequisites: ['hin-relative-correlative-engine'],
  sources: ['hin-ch04-ground'],
  blocks: [
    { kind: 'heading', text: 'The Sentence\u2019s Assembly Hall' },
    { kind: 'para', text: 'Chapter 4 has been building the sentence from the inside out: lesson 4.1 pinned the SOV core and its marked orders, lesson 4.2 armed it with the three negators and the eight-member wh family, and lesson 4.3 wired the relative-correlative engine across two clauses. This lesson closes the chapter with the craft that rides on all three: building sentences out of sentences. The CBSE grammar paper calls it वाक्य-संयोजन (vaakya-sanyojan, sentence combining) and grades the products by type — सरल वाक्य (simple), संयुक्त वाक्य (compound) and मिश्र वाक्य (complex). Hindi\u2019s tool belt for the craft is small and sharp: one hinge word कि (kii) that carries a whole clause; three routes for the infinitive; four coordinators for compound work; and two engines already owned from chapter 3 — the participles (3.3) and the conjunctive participle (3.4) — named here, not re-taught. The drilled census is 14 frames: 2 कि complements + 2 embedded questions + 3 infinitive routes + 4 coordinators + 3 ladder rungs, every one pinned before this prose was written and drilled again in the exercises.' },
    { kind: 'callout', tone: 'definition', title: 'The complex sentence — the formal definition', text: 'A COMPLEX sentence is one independent (matrix) clause plus at least one dependent clause that cannot stand alone. A COMPOUND sentence is two or more independent clauses joined as EQUALS, each able to stand by itself. Hindi builds the complex with subordinators — कि before a full clause, the oblique infinitive in the three routes, the participles at word level — and the compound with the four coordinators और, लेकिन, या and इसलिए. The test is nesting: if one clause rides INSIDE another (or folds into a single word), the sentence is complex (मिश्र वाक्य); if the clauses stand side by side as equals, it is compound (संयुक्त वाक्य); one clause alone is simple (सरल वाक्य). The joiner word announces the type before you have finished reading the sentence.' },
    { kind: 'para', text: 'The lesson\u2019s drill frame is the simple sentence वह पढ़ता है (vo paṛhtā hai, he reads) — chosen because chapter 3 already minted every piece of it (the root पढ़, the habitual echo ता, the aux है) and because it will climb all three rungs of the ladder without changing a single ending. Rung 1 is the frame itself: one clause, one verb cluster, nothing joined — सरल. Rung 2 adds a coordinator and a twin clause: वह पढ़ता है और लिखता है (he reads and he writes) — संयुक्त. Rung 3 swaps the coordinator for the hinge: वह पढ़ता है कि दुनिया बदलती है (he reads that the world is changing) — मिश्र. One word separates compound from complex, and the figure below puts the hinge on display: whatever matrix verb opens the sentence — thinking, knowing or saying — कि follows it and the whole clause rides after it.' },
    { kind: 'figure', caption: 'The कि hinge at one glance: four matrix frames of thinking, knowing and saying, one subordinator, four clauses riding intact — nothing moves anywhere in the sentence.', svg: hin4DFig1('The kii hinge with four matrix frames mujhe lagtaa hai, mujhe pataa hai, usne puuchaa and usne kahaa flowing through one subordinator into four intact clauses') },
    { kind: 'heading', text: 'The कि Complement: the Clause Rides Intact' },
    { kind: 'para', text: 'The matrix verbs of thinking and knowing open the clause, and both put the experiencer in the dative. लगता है (lagtā hai, it seems) and पता है (patā hai, is known) are the two workhorses: मुझे लगता है (mujhe lagtā hai, it seems to me) and मुझे पता है (mujhe patā hai, I know) — मुझे, not मैं, because the feeling happens to the person rather than being done by them (the dative-experiencer frame you met with postpositions in chapter 2). The drilled frames ride these two matrices: मुझे लगता है कि वह आएगा (it seems to me that he will come) and मुझे पता है कि बारिश आएगी (I know that the rain will come). Now watch कि work: it follows the matrix verb, and the entire clause rides after it intact — the SOV order 4.1 pinned, the future\u2019s गा promise (ch.3), even the feminine echo गी agreeing with बारिश (bārish, feminine) in आएगी. Nothing is extracted from the clause to build the matrix; there is no English that-trace here because there is no movement at all — the clause simply follows its hinge.' },
    { kind: 'para', text: 'The saying verbs open the clause just as happily. पूछा (pūchhā, asked) and कहा (kahā, said) are perfective, so they carry the ergative ने on their subjects (3.2\u2019s window): उसने पूछा कि मैं कहाँ रहता हूँ (usne pūchhā ki maiṃ kahāṃ rahtā hūṃ, he asked where I live) and उसने कहा कि वह आएगा (usne kahā ki vo āegā, he said that he would come). Three honest notes sharpen the exam craft. First, कि is NEVER dropped: English may say I think he will come without its that, but Hindi keeps कि in writing every time — the classic mark-loser. Second, after पूछा one कि covers both English that and whether: उसने पूछा कि वह आएगा is he asked whether he would come — Hindi does not split the two. Third, direct speech is a different beast: उसने कहा, \u201cमैं आऊँगा\u201d quotes the exact words with a comma, while the कि complement reports them as a clause with the person shifted (मैं becomes वह). Any Vasant chapter paragraph carries a dozen कि hinges — count them and the prose opens its skeleton.' },
    { kind: 'heading', text: 'The Embedded Question: the Wh Stays Home' },
    { kind: 'para', text: 'Lesson 4.2 census-ticked the wh family at exactly 8 members — क्या (kyā, what), कौन (kaun, who), कहाँ (kahāṃ, where), कब (kab, when), कैसे (kaise, how), कितना (kitnā, how much), क्यों (kyon, why) and कौन-सा (kaun-sā, which) — and pinned their in-situ law: the question word sits in the slot where its answer would sit. Inside a कि clause the same law simply continues, which is the quiet miracle of the embedded question. The drilled frames: मुझे नहीं पता कि वह कब आएगा (mujhe nahīṃ patā ki vo kab āegā, I do not know when he will come) and उसने पूछा कि मैं कहाँ रहता हूँ (he asked where I live). Read the first closely: the matrix is the negated knowing frame — नहीं sits before पता by chapter 3\u2019s slot law — and the wh कब stays exactly where it stood in the direct question, after the subject वह, before the verb आएगा. कहाँ behaves identically: मैं, कहाँ, रहता हूँ — subject, wh, verb, the honest SOV line undisturbed by the embedding.' },
    { kind: 'para', text: 'The contrast with English is the most honest in this book. The direct question When will he come? inverts its auxiliary (will he come), and the embedded English version must UNDO that machinery: I do not know when he will come — the inversion reversed, any do-support dropped, the word order rebuilt from scratch. Hindi has no indirect-question construction to build: the embedding adds one word (कि) and reuses the same string the direct question would use, minus the rising tone. Nothing inverts because nothing ever inverted; the wh never fronts because the wh never fronts anywhere (4.2\u2019s law). Learners who fight the urge to move कब are fighting an English habit, not a Hindi rule. One boundary completes the picture: the yes-no particle क्या — the fronted flag of 4.2\u2019s yes-no route — does NOT travel into कि clauses; the yes-no question embeds as a plain statement (उसने पूछा कि वह आएगा, he asked whether he would come), which is why one कि quietly covers both English whether and if. The wh क्या, the object-slot member of the family, embeds normally: मुझे नहीं पता कि उसने क्या खाया.' },
    { kind: 'figure', caption: 'The embedded-question panel: कब and कहाँ stay in their slots inside the कि clause while English must rebuild its indirect question — inversion undone, do-support dropped, word order reconstructed.', svg: hin4DFig2('The embedded question in-situ panel with two frames: mujhe nahiiN pataa ki vo kab aayega and usne puuchaa ki maiM kahaan rahtaa hoon, showing the wh words staying in their slots inside the kii clause') },
    { kind: 'table', caption: 'The embedded-question census: the direct twin, the embedded frame, and the wh word that stayed home.', head: ['wh word', 'direct question', 'embedded inside the कि clause', 'what stayed home'], rows: [
      ['कब (kab)', 'वह कब आएगा? — when will he come?', 'मुझे नहीं पता कि वह कब आएगा', 'कब keeps its slot after वह — nothing fronts'],
      ['कहाँ (kahaan)', 'तुम कहाँ रहते हो? — where do you live?', 'उसने पूछा कि मैं कहाँ रहता हूँ', 'कहाँ keeps its slot — the clause embeds unchanged'],
      ['क्या (kyaa, the wh member)', 'उसने क्या खाया? — what did he eat?', 'मुझे नहीं पता कि उसने क्या खाया', 'the object slot holds — the wh क्या embeds normally'],
      ['क्या (kyaa, the yes-no flag)', 'क्या वह आएगा? — will he come?', 'उसने पूछा कि वह आएगा — he asked whether he would come', 'the flag does not embed — the clause rides as a plain statement'],
    ] },
    { kind: 'heading', text: 'The Four Coordinators: the Compound Builders' },
    { kind: 'para', text: 'Coordination is the compound half of the craft, and its census is four joiners deep. और (aur, and) adds: वह गाता है और नाचता है (vo gātā hai aur nāchtā hai, he sings and he dances) — two clauses that could each stand alone, side by side. लेकिन (lekin, but) concedes: बारिश आई, लेकिन मैं बाहर गया (bārish āī, lekin maiṃ bāhar gayā, it rained, but I went out) — the comma before लेकिन is natural and expected. या (yā, or) offers a choice: तुम चाय लो या कॉफ़ी लो (tum chāy lo yā kaufī lo, take tea or take coffee). And इसलिए (isliye, therefore) chains the result: बारिश हुई, इसलिए मैं घर रहा (bārish huī, isliye maiṃ ghar rahā, it rained, so I stayed home) — a word built transparently inside Hindi from इस (this) + लिए (for): for this reason. Four joiners, four jobs, one shape: in every frame the two clauses remain EQUALS — neither depends on the other, nothing nests, and either could walk away alone. That is the whole definition of the compound sentence, and the exam\u2019s वाक्य-संयोजन items are built on exactly this shape.' },
    { kind: 'callout', tone: 'warn', title: 'The joiner is the diagnosis — do not feed कि to equals', text: 'The most common exam error in वाक्य-संयोजन is reaching for कि where a coordinator is wanted. कि must follow a matrix verb of thinking, knowing or saying (लगता है, पता है, पूछा, कहा); joining two plain events with it produces no sentence — बारिश हुई कि मैं घर रहा is wrong, because हुई opens no clause. Use इसलिए there. The mirror error is the comma splice: formal Hindi, like formal English, wants the coordinator between two independent clauses — a bare comma will lose the mark. And watch the direction of result: इसलिए points FORWARD (cause, इसलिए, result), while the because-word क्योंकि (kyonki — literally क्यों + कि) subordinates the REASON clause: मैं घर रहा क्योंकि बारिश हुई is a COMPLEX sentence, not a compound — the reason rides inside the sentence, dependent. Pick the joiner by the job, then check who depends on whom.' },
    { kind: 'table', caption: 'The coordinator census: four compound builders, one job each, two equal clauses per frame.', head: ['coordinator', 'IAST', 'job', 'drilled frame', 'reads as'], rows: [
      ['और', 'aur', 'and — addition', 'वह गाता है और नाचता है', 'he sings and he dances'],
      ['लेकिन', 'lekin', 'but — concession', 'बारिश आई, लेकिन मैं बाहर गया', 'it rained, but I went out'],
      ['या', 'yā', 'or — choice', 'तुम चाय लो या कॉफ़ी लो', 'take tea or take coffee'],
      ['इसलिए', 'isliye', 'therefore — result', 'बारिश हुई, इसलिए मैं घर रहा', 'it rained, so I stayed home'],
    ] },
    { kind: 'para', text: 'The exam\u2019s वाक्य-संयोजन drill is a three-step habit, and it is worth walking once here. Step one: read the two simple sentences and name their LOGICAL relation — addition, concession, choice or result. Step two: pick the coordinator that carries that relation (और, लेकिन, या, इसलिए) and write the joined frame with the comma where a pause would fall. Step three: check the product — can each clause stand alone? Then it is a compound (संयुक्त). But when one clause is a thought, a report or a piece of knowledge, the drill upgrades: the matrix verb (लगता है, पता है, पूछा, कहा) opens a कि clause instead, the compound becomes complex (मिश्र), and the reason-clause word क्योंकि offers the same upgrade for causes. The joiner word you choose is simultaneously the grammar you build — which is why the ladder\u2019s three rungs in the figure below are one word apart, not one construction apart.' },
    { kind: 'figure', caption: 'The 3-rung ladder walked on one frame: वह पढ़ता है grows a compound on और and a complex on कि — सरल, संयुक्त, मिश्र, the joiner word itself the diagnosis.', svg: hin4DFig4('The three rung ladder showing vah padhtaa hai simple, vah padhtaa hai aur likhtaa hai compound with the aur coordinator badged, and vah padhtaa hai ki duniyaa badaltii hai complex with the kii hinge badged') },
    { kind: 'heading', text: 'The Infinitive\u2019s Three Routes' },
    { kind: 'para', text: 'The infinitive takes three routes, and the first is the purpose route — the oblique craft. Chapter 2 pinned the oblique law for nouns: before a postposition, the direct form gives way (लड़का becomes लड़के in लड़के के पास). Chapter 3 minted the infinitive as a masculine noun: root + ना (खा + ना = खाना). Put the two together and the purpose route builds itself: before the postposition के लिए (ke lie, for), the infinitive goes oblique — खाना becomes खाने, and the phrase is खाने के लिए (khāne ke lie, in order to eat). The drilled frame: बच्चे खाने के लिए रसोई में गए (bacce khāne ke lie rasoe meṃ gaye, the children went to the kitchen to eat); a second runs वह क्रिकेट खेलने के लिए मैदान गया (he went to the field to play cricket). One warning is worth its own sentence: this ने is NOT the ergative ने of the perfective (3.2\u2019s subject marker) — same letter, different job. The ergative ने marks who did a finished action; the oblique ने is part of the ending, worn because a postposition follows. Spot the difference by what stands after: a postposition means oblique; a finished action means ergative.' },
    { kind: 'para', text: 'Route 2 is the motion frame: the oblique infinitive rides a motion verb. पढ़ने जाना (paṛhne jānā, to go to study) builds as पढ़ना → पढ़ने + जाना, and the drilled frame is वह पढ़ने जाता है (vo paṛhne jātā hai, he goes to study). Note the honesty: no postposition appears, yet the infinitive still wears ने — the motion construction demands the oblique on its own, a fixed frame like the compound verbs 3.3 drilled. Swap the motion verb and the frame holds: वह पढ़ने आता है (he comes to study). Route 3 is the bare-infinitive subject: खेलना अच्छा है (khelnā acchā hai, playing is good). Here the infinitive sits in the subject seat with no postposition anywhere, so it keeps its dictionary form — direct case, masculine singular, and the predicate agrees: अच्छा echoes masculine singular exactly as an adjective echoes a noun (ch.2\u2019s agreement law). Add a second infinitive and the echo goes plural: खेलना और पढ़ना अच्छे हैं (playing and studying are good). The twin frame सोना ज़रूरी है (sonā zarūrī hai, sleeping is necessary) runs the same craft. Three routes, one mint, one oblique law doing two jobs.' },
    { kind: 'figure', caption: 'The three-routes board: purpose wears खाने के लिए, motion wears पढ़ने जाना, and the subject route stays bare — two obliques and one direct-case infinitive from the same mint.', svg: hin4DFig3('The three infinitive routes board: the purpose route khaana to khaane ke liye with the oblique craft, the motion route padhna to padhne jaanaa, and the subject route khelnaa acchaa hai bare') },
    { kind: 'heading', text: 'The Owned Engines: the Participles Already Built' },
    { kind: 'para', text: 'Two subordination engines are already yours — chapter 3 built them, and this lesson only names the address. The conjunctive participle (lesson 3.4, hin-conjunctive-participle) folds the earlier action into one word: root + कर. खाना खाकर वह सो गया (khānā khākar vo so gayā, having eaten food, he went to sleep) packs a whole before-and-after into three words; पढ़कर भी वह सफल नहीं हुआ (paṛhkar bhī vo safal nahīṃ huā, even after studying he did not succeed) folds a concession the same way. The participles and compounds (lesson 3.3, hin-participles-compounds) hang the simultaneous action on the subject with the imperfective participle: वह गाता हुआ घर आया (vo gātā huā ghar āyā, he came home singing) — the while-clause worn as an adjective-like tag. Both engines subordinate WITHOUT a hinge word: the fold is inside the word itself. That is word-level subordination, the tightest register of the craft, and it is why this lesson teaches no new participles — only their address and their place on the map.' },
    { kind: 'para', text: 'The craft map now has three altitudes, and choosing between them is the real skill. Word level: the participle engines — खाकर for sequence, गाता हुआ for simultaneity — compress a clause into a single word; use them when the folded action is background. Phrase level: the infinitive routes — खाने के लिए for purpose, पढ़ने जाना for motion, खेलना अच्छा है for subjects — carry the purpose or the theme without a finite verb; use them when the action is a goal, not an event. Clause level: the कि hinge carries a full finite clause — its own TAM, its own echo — after a matrix verb of thinking, knowing or saying; use it when the content is a thought, a question or a quote. The ladder diagnoses any sentence in one glance: a joiner from और / लेकिन / या / इसलिए means compound; कि, कर, हुआ or a bare खाने means complex; no joiner means simple. Diagnosis first, then repair, then drill.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Course A/B papers (code 002/085) drill this lesson\u2019s craft in the व्याकरण section by name. वाक्य-संयोजन (sentence-combining) items hand you two simple sentences and a directed joiner — build the compound with और/लेकिन/या/इसलिए or the complex with कि. वाक्य भेद (sentence-type) items ask you to NAME the type: सरल, संयुक्त or मिश्र — the ladder\u2019s rungs, verbatim. The direct-to-indirect transformation item is the embedded question exactly: कब stays in situ, कि does the embedding, nothing else moves. The UPSC compulsory Hindi paper and the state-PSC frames test the same craft from the essay side: the निबंध rubric rewards मिश्र वाक्य that carry claims on कि and chain results on इसलिए, and the वाक्य-शुद्धि (sentence-correction) items deduct for dropped कि, comma splices and कि/क्योंकि misjoins. Every habit this lesson drills is a mark in one of those boxes.' },
    { kind: 'heading', text: 'The Essay Register: the Craft at Work' },
    { kind: 'para', text: 'The essay register is where the craft earns its name. A model line: यह स्पष्ट है कि शिक्षा ज़रूरी है, इसलिए देश बढ़ेगा (yah spasht hai ki shikshā zarūrī hai, isliye desh baṛhegā — it is clear that education is necessary, therefore the country will progress). Parse it once: the matrix यह स्पष्ट है (it is clear) opens the claim on कि — the claim rides as a whole clause with its own predicate — and इसलिए chains the result as a second joint. Two joiners, one sentence, no chop. The pattern bank repeats across any निबंध: claims ride on कि behind matrices like यह स्पष्ट है (it is clear), मुझे विश्वास है (mujhe vishvās hai, I am confident) and यह आवश्यक है (it is necessary); results chain on इसलिए; concessions turn on लेकिन; purposes run on the routes (बच्चे पढ़ने स्कूल जाते हैं, the children go to school to study — the motion frame in essay dress). The essay\u2019s sweet spot is the two-joiner sentence: heavy enough to carry an argument, light enough to stay correct.' },
    { kind: 'para', text: 'The diagnosis drill makes the craft portable. Read any sentence and hunt for the joiner. No joiner at all — वह घर आया — simple (सरल). An equals-joiner — और, लेकिन, या, इसलिए — compound (संयुक्त), and the joiner names the logic: addition, concession, choice or result. A hinge — कि, क्योंकि, a कर fold, a हुआ participle, a bare खाने route — complex (मिश्र), and the hinge names the altitude: clause, reason, word or phrase. The emphasis diff between the twins is part of the drill: पढ़ने जाता है runs light (the purpose leans on the motion), पढ़ने के लिए जाता है foregrounds the purpose for the reader. And one style ceiling protects the exam script: two clauses, at most three joints per sentence. Learners stacking four clauses produce rambling scripts that the marker cannot parse; the reward sits with clean hinges — one कि, one इसलिए, full stop, next sentence.' },
    { kind: 'para', text: 'One honesty closes the lesson: Hindi\u2019s subordination is lighter than English\u2019s, and the difference is structural. The कि clause rides at the END of its sentence, after the matrix verb — the SOV order 4.1 pinned keeps every joint at the right edge, where the reader is ready for it. English nests relative clauses in the middle of theirs, forcing the reader to hold an unfinished thought open; Hindi appends. Center-embedding — a clause inside a clause inside a clause — exists in the language but lives in literature, not in exam prose. Even the reason-word composes rather than nests: क्योंकि is literally क्यों (why — 4.2\u2019s wh member) + कि (the hinge), the language building its because-subordinator from the question word it already owned. That is the lesson\u2019s deepest point: the craft is not a list of constructions but a small kit of joiners — कि, the oblique ने, कर, हुआ, और, लेकिन, या, इसलिए — composed the way the language composes everything else.' },
    { kind: 'callout', tone: 'insight', title: 'Why the hinge beats the heap', text: 'A learner\u2019s first Hindi paragraph is a heap of simples: वह पढ़ता है। वह लिखता है। वह सोता है। Three sentences, three full stops, zero craft. The hinge does the work instead: one matrix verb opens, कि carries the whole proposition as ONE unit, and the sentence reads as thought, not as list. The economics are the census\u2019s own: 14 drilled frames generate unbounded sentences, because every frame is a JOINT (matrix + subordinator + clause, or two equals + one coordinator) rather than a finished product. Learn the joints and every new verb, every new clause content, plugs straight in. Engines before words, census before cards — the book\u2019s standing bet, kept one more time.' },
    { kind: 'callout', tone: 'historical', title: 'Where the joiners came from', text: 'कि is inherited Indo-Aryan: it descends from the Sanskrit interrogative stem किम् (kim) through the Prakrit particles कि/के, which makes it a sibling of the wh family 4.2 census-ticked — क्या, कौन, कब, कहाँ, क्यों all carry the same k- root. The Persian-Urdu के (ke) served the same complement slot in the mixed literary register, and modern Hindi\u2019s कि serves both inheritances. इसलिए is built inside Hindi itself: इस (this) + लिए (for) — for this reason — and the purpose postposition के लिए wears the same लिए. क्योंकि composes the wh क्यों with the hinge कि, the because-word built from its own question. The coordinators are worn tools the same way: each is a short function word the language has run for centuries, and the wear marks — इसलिए\u2019s transparency, क्योंकि\u2019s composition — show the joints where new grammar was assembled from old parts.' },
    { kind: 'formula', name: 'The complex-sentence law, compressed', latex: '\\text{complex sentence} = \\text{matrix clause} + \\text{subordinator} + \\text{dependent clause}', note: 'the subordinator is कि for the clause engines (the complement + the embedded question), the dressed infinitive for the three routes (खाने के लिए / पढ़ने जाना / खेलना अच्छा है), or the ch.3 participle engines (खाकर, गाता हुआ) for the word-level folds. The compound sibling joins EQUALS instead: और / लेकिन / या / इसलिए. The drilled census: 2 + 2 + 3 + 4 + 3 = 14 frames.' },
    { kind: 'derivation', title: 'The ladder derivation: simple → coordinated → subordinated', statement: 'Derive the three rungs of the sentence ladder from one simple frame, name the CBSE type at each rung, and count the craft\u2019s drilled census.', steps: [
      { label: 'Start from the simple frame', explanation: 'वह पढ़ता है (vo paṛhtā hai, he reads) — one clause, one verb cluster, no joiner. The CBSE type: सरल वाक्य (simple sentence).' },
      { label: 'Add a coordinator and a twin clause', explanation: 'और joins a second EQUAL clause: वह पढ़ता है और लिखता है (he reads and he writes). Two clauses, one coordinator, nothing nested — the type: संयुक्त वाक्य (compound sentence).' },
      { label: 'Swap the coordinator for the hinge कि', explanation: 'कि nests a DEPENDENT clause under the matrix verb: वह पढ़ता है कि दुनिया बदलती है (he reads that the world is changing). The clause cannot stand alone — the type: मिश्र वाक्य (complex sentence).' },
      { label: 'Check the discriminator', explanation: 'coordination flattens (two equals side by side); subordination nests (one clause carries the other). The joiner word itself decides: और / लेकिन / या / इसलिए = compound; कि = complex.' },
      { label: 'Count the drilled census', explanation: 'the कि complement 2 + the embedded question 2 + the infinitive routes 3 + the coordinators 4 + the ladder 3.' },
      { label: 'Sum', explanation: '2 + 2 + 3 + 4 + 3 = 14 frames across the 5 engines of the craft.' },
    ], result: 'सरल → संयुक्त → मिश्र: 2 + 2 + 3 + 4 + 3 = 14 drilled frames — the joiner, not the length, names the sentence.' },
    { kind: 'example', title: 'Walk वह पढ़ता है through the full ladder, then embed a question', steps: [
      'Take the simple frame: वह पढ़ता है (vo paṛhtā hai) — one clause: सरल.',
      'Take the coordinated rung: add और + a twin clause — वह पढ़ता है और लिखता है (he reads and writes); two equals: संयुक्त.',
      'Take the subordinated rung: swap और for कि — वह पढ़ता है कि दुनिया बदलती है (he reads that the world is changing): मिश्र.',
      'Take the embedded question: the direct वह कब आएगा? rides the matrix unchanged — मुझे नहीं पता कि वह कब आएगा (I do not know when he will come); कब stays in situ.',
      'Hence one frame serves every rung and the question embeds without moving a single word.',
    ], answer: 'वह पढ़ता है → वह पढ़ता है और लिखता है → वह पढ़ता है कि दुनिया बदलती है; embedded: मुझे नहीं पता कि वह कब आएगा.' },
    { kind: 'example', title: 'Combine the CBSE way: two pairs of simple sentences, one complex each', steps: [
      'Pair 1: मुझे नहीं पता। वह कब आएगा? (I do not know. When will he come?) — two simples, the second a wh question.',
      'Take the matrix first: नहीं पता is the knowing frame; it opens a कि clause.',
      'So, embed: मुझे नहीं पता कि वह कब आएगा — one complex sentence; the wh stays home.',
      'Pair 2: मैं बाज़ार गया। मैंने सब्ज़ी खरीदी। (I went to the market. I bought vegetables.) — purpose hiding in the second clause.',
      'So, fold by the motion frame: मैं सब्ज़ी खरीदने बाज़ार गया (maiṃ sabzī kharīdne bāzār gayā) — the oblique infinitive खरीदने carries the purpose.',
      'Hence two joints, two complex sentences: one on कि, one on the infinitive — वाक्य-संयोजन is joint-picking, not sentence-writing.',
    ], answer: 'मुझे नहीं पता कि वह कब आएगा; मैं सब्ज़ी खरीदने बाज़ार गया — कि and the oblique infinitive doing the joining.' },
    { kind: 'heading', text: 'The Terms of the Craft' },
    { kind: 'terms', items: [
      { term: 'कि (kii)', def: 'the complement subordinator: it follows the matrix verb of thinking, knowing or saying (लगता है, पता है, पूछा, कहा) and carries the WHOLE dependent clause intact — no trace, no movement, never dropped in writing.' },
      { term: 'matrix clause (मुख्य उपवाक्य)', def: 'the clause that opens the sentence and hosts the subordinator; in मुझे लगता है कि वह आएगा the matrix is मुझे लगता है — a dative-experiencer frame where the feeler wears मुझे, not मैं.' },
      { term: 'dependent clause (आश्रित उपवाक्य)', def: 'the clause that rides the hinge and cannot stand alone; it keeps its own TAM — आएगी keeps the feminine future inside मुझे पता है कि बारिश आएगी. One matrix + one dependent = the मिश्र वाक्य.' },
      { term: 'in-situ', def: 'the position law of the wh family: the question word sits in the slot where its answer would sit, inside a कि clause too — मुझे नहीं पता कि वह कब आएगा. No English-style movement, no indirect-question machine.' },
      { term: 'खाने के लिए (khaane ke liye)', def: 'the purpose route: the oblique infinitive + the postposition के लिए (for). खाना → खाने — the oblique law chapter 2 pinned for nouns, now worn by the infinitive-noun before a postposition.' },
      { term: 'पढ़ने जाना (padhne jaanaa)', def: 'the motion route: the oblique infinitive + a motion verb (जाना, आना). वह पढ़ने जाता है — he goes to study. The ने appears with no postposition: the motion frame demands it.' },
      { term: 'खेलना अच्छा है (khelnaa acchaa hai)', def: 'the bare-infinitive subject route: the infinitive is a masculine noun (ch.3\u2019s mint), so the subject seat takes the direct case — no oblique, and the predicate echoes masculine: अच्छा.' },
      { term: 'इसलिए (isliye)', def: 'the result coordinator — इस (this) + लिए (for): for this reason. It joins two EQUAL clauses in result order: बारिश हुई, इसलिए मैं घर रहा. The essay register\u2019s workhorse.' },
      { term: 'संयुक्त वाक्य / मिश्र वाक्य', def: 'the CBSE sentence-type pair: संयुक्त (compound) = two equals joined by और / लेकिन / या / इसलिए; मिश्र (complex) = matrix + dependent clause on कि. The वाक्य-संयोजन items build both from simple sentences.' },
      { term: 'खाकर (khaakar)', def: 'the conjunctive participle (3.4\u2019s owned engine): root + कर folds the earlier action into one word — खाना खाकर वह सो गया. Word-level subordination, already built in chapter 3, addressed here.' },
    ] },
    { kind: 'quiz', title: 'The Craft Check', items: [
      {
        q: 'In मुझे लगता है कि वह आएगा, what job does कि do?',
        options: ['it marks the sentence as a question', 'it replaces the matrix verb\u2019s aux है', 'it moves the subject वह to the clause front', 'it follows the matrix verb and carries the whole clause intact', 'it drops when the matrix verb is पता है'],
        answer: 3,
        explain: 'कि is the subordinator: it follows the matrix verb (लगता है) and the entire clause rides after it unchanged — no English-style that-trace movement, because nothing moves at all. It never replaces an aux (है stays inside लगता है), never marks a question (4.2\u2019s क्या flag does that), never fronts a subject, and it is NEVER dropped — even where English happily drops its that.',
      },
      {
        q: 'मुझे नहीं पता कि वह कब आएगा — where does the wh word कब sit?',
        options: ['in its own slot inside the कि clause — after वह, before आएगा', 'right after कि, before the subject वह', 'at the very end of the sentence, after आएगा', 'fronted before मुझे, English indirect-question style', 'कब disappears; only the clause remains'],
        answer: 0,
        explain: 'the wh stays in situ: कब keeps the slot it holds in the plain clause वह कब आएगा — after the subject, before the verb — and the whole clause rides after कि untouched. Hindi has no indirect-question movement: no fronting, no inversion to undo, no do-support to drop. The other options all move or delete a word that Hindi leaves exactly where the answer would sit.',
      },
      {
        q: 'खाना becomes which form on the purpose route?',
        options: ['खाना के लिए — the bare infinitive', 'खाने के लिए — the oblique infinitive', 'खाया के लिए — the perfective', 'खाता के लिए — the imperfective participle', 'खा के लिए — the bare root'],
        answer: 1,
        explain: 'the purpose route wears the oblique: खाना → खाने + के लिए — exactly the oblique law chapter 2 pinned for nouns standing before postpositions. The bare खाना cannot precede के लिए, the perfective खाया and the participle खाता belong to ch.3\u2019s engines and carry completed or habitual flavour, and the bare root खा never stands alone before a postposition.',
      },
      {
        q: 'Which coordinator joins two EQUAL clauses in a result order (therefore)?',
        options: ['और (aur)', 'कि (kii)', 'या (yā)', 'इसलिए (isliye)', 'लेकिन (lekin)'],
        answer: 3,
        explain: 'इसलिए (इस + लिए, for this reason) joins two equals in result order: बारिश हुई, इसलिए मैं घर रहा. और adds, लेकिन concedes and या offers a choice — all coordinators of equals, none of them result-order by default. And कि is not a coordinator at all: it SUBORDINATES, nesting the clause under a matrix verb instead of joining two free-standing equals.',
      },
      {
        q: 'वह पढ़ता है कि दुनिया बदलती है sits on which rung of the ladder?',
        options: ['the simple rung — one clause', 'the coordinated rung — two equals joined', 'not a sentence — कि needs पता है first', 'the compound rung with और missing', 'the subordinated rung — the कि clause nests under the matrix'],
        answer: 4,
        explain: 'कि is the subordinator\u2019s signature: one clause rides INSIDE another, so the sentence is the complex rung — CBSE\u2019s मिश्र वाक्य. The simple rung has one clause, the coordinated rung joins equals with और / लेकिन / या / इसलिए, and कि happily follows matrix verbs beyond पता है — here पढ़ता है (he reads that…), so option 3\u2019s restriction is false.',
      },
    ] },
    { kind: 'exercises', title: 'The Building Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Join into one compound sentence with the right coordinator: वह पढ़ता है + वह लिखता है. Name the rung and the sentence type.',
          solution: [
            'Read the pair: two EQUAL clauses — each a complete SOV frame that could stand alone.',
            'Take the coordinator of addition: और (aur).',
            'So, वह पढ़ता है और लिखता है (vo paṛhtā hai aur likhtā hai).',
            'Name the rung: coordinated — two equals, one joiner, nothing nested.',
            'Hence the sentence type: संयुक्त वाक्य (compound), not मिश्र — no कि, no nesting.',
          ],
          answer: 'वह पढ़ता है और लिखता है — coordinated rung, संयुक्त वाक्य.',
        },
        {
          q: 'Build the कि complement: matrix मुझे लगता है + clause वह आएगा. State what कि carries.',
          solution: [
            'Take the matrix: मुझे लगता है (mujhe lagtā hai) — the dative-experiencer frame; the feeler wears मुझे, not मैं.',
            'Open the clause: कि follows the matrix verb and carries everything after it.',
            'So, मुझे लगता है कि वह आएगा (mujhe lagtā hai ki vo āegā) — it seems to me that he will come.',
            'Check the clause: वह आएगा rides intact — SOV order, the future\u2019s गा, nothing moved.',
            'Hence कि carries the WHOLE clause; no trace, no English that-trace movement.',
          ],
          answer: 'मुझे लगता है कि वह आएगा — कि follows the matrix and carries the whole clause intact.',
          figures: [{ caption: 'The कि hinge this solution walks: matrix verb, then कि, then the clause that rides intact.', svg: hin4DSol2('Solution figure of the kii hinge with the matrix verb mujhe lagtaa hai flowing through the kii badge into the intact clause vo aayega') }],
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Embed the question: मुझे नहीं पता + वह कब आएगा? Give the embedded sentence and locate कब.',
          solution: [
            'Take the matrix: मुझे नहीं पता (mujhe nahīṃ patā) — the negated knowing frame; नहीं slots before पता by ch.3\u2019s law.',
            'Open the clause: कि follows the matrix verb पता.',
            'So, मुझे नहीं पता कि वह कब आएगा (mujhe nahīṃ patā ki vo kab āegā).',
            'Locate कब: inside the कि clause, after वह, before आएगा — the wh stays in situ.',
            'Hence the direct question embeds unchanged: no fronting, no inversion, no do-support.',
          ],
          answer: 'मुझे नहीं पता कि वह कब आएगा — कब stays in its slot after वह inside the कि clause.',
        },
        {
          q: 'Build the purpose route from खाना in a full sentence about the children and the kitchen. Name the oblique craft.',
          solution: [
            'Take the mint: खाना (khānā, to eat) — root खा + ना (ch.3\u2019s 8-root law).',
            'Apply the oblique law: before the postposition के लिए the ना wears ने — खाना → खाने.',
            'So, the purpose phrase: खाने के लिए (khāne ke liye, in order to eat).',
            'Build the sentence: बच्चे खाने के लिए रसोई में गए (bacce khāne ke liye rasoe meṃ gaye) — the children went to the kitchen to eat.',
            'Hence the craft: the infinitive declines like the noun it is — खाना goes oblique before के लिए.',
          ],
          answer: 'खाने के लिए; बच्चे खाने के लिए रसोई में गए — the oblique खाने before the postposition के लिए.',
          figures: [{ caption: 'The oblique machine this solution runs: खाना → खाने + के लिए, the purpose route.', svg: hin4DSol3('Solution figure of the oblique machine showing khaana going to khaane with ke liye for purpose, padhna to padhne with jaanaa for motion, and khelnaa bare for the subject route') }],
        },
        {
          q: 'Write the 4-coordinator census: one coordinator, one job word, one drilled frame each.',
          solution: [
            'List the four: और (aur), लेकिन (lekin), या (yā), इसलिए (isliye).',
            'Take और: addition — वह गाता है और नाचता है (he sings and he dances).',
            'Take लेकिन: concession — बारिश आई, लेकिन मैं बाहर गया (it rained, but I went out).',
            'Take या: choice — तुम चाय लो या कॉफ़ी लो (take tea or coffee); take इसलिए: result — बारिश हुई, इसलिए मैं घर रहा (it rained, so I stayed home).',
            'Hence four joiners, four jobs, four compound sentences — every clause an equal.',
          ],
          answer: 'और = and; लेकिन = but; या = or; इसलिए = therefore — one compound frame each.',
          figures: [{ caption: 'The coordinator census this solution lists: four compound builders with their jobs.', svg: hin4DSol1('Solution figure of the four coordinator census showing aur as and, lekin as but, yaa as or and isliye as therefore, each joining two equal clauses') }],
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Build all three rungs from the frame वह पढ़ता है and give the Hindi sentence type of each.',
          solution: [
            'Rung 1: वह पढ़ता है (vo paṛhtā hai) — one clause, no joiner; the type सरल वाक्य (simple).',
            'Rung 2: add और + a twin clause — वह पढ़ता है और लिखता है; the type संयुक्त वाक्य (compound).',
            'Rung 3: swap और for कि — वह पढ़ता है कि दुनिया बदलती है (he reads that the world is changing); the type मिश्र वाक्य (complex).',
            'Check the joiner: और joins equals; कि nests — the joiner is the diagnosis.',
            'Hence three rungs on one frame: सरल → संयुक्त → मिश्र.',
          ],
          answer: 'वह पढ़ता है (सरल); वह पढ़ता है और लिखता है (संयुक्त); वह पढ़ता है कि दुनिया बदलती है (मिश्र).',
          figures: [{ caption: 'The ladder this solution walks: simple, coordinated, subordinated — one frame, three rungs.', svg: hin4DSol4('Solution figure of the three rung ladder with vah padhtaa hai simple, vah padhtaa hai aur likhtaa hai compound and vah padhtaa hai ki duniyaa badaltii hai complex') }],
        },
        {
          q: 'Parse the motion frame: वह पढ़ने जाता है. Identify the oblique infinitive and the motion verb, then build the twin with आना.',
          solution: [
            'Split the frame: पढ़ने (paṛhne) is the oblique infinitive of पढ़ना; जाता है is the motion verb जाना in the habitual.',
            'Read the whole: वह पढ़ने जाता है (vo paṛhne jātā hai) — he goes to study; the purpose rides the motion\u2019s back.',
            'Check the oblique: पढ़ना → पढ़ने — the same ने law as खाने के लिए, though no postposition appears here.',
            'Build the twin: वह पढ़ने आता है (vo paṛhne ātā hai) — he comes to study; only the motion verb swapped.',
            'Hence the motion frame is one slot: oblique infinitive + जाना / आना.',
          ],
          answer: 'पढ़ने = oblique infinitive; जाता है = motion verb; twin: वह पढ़ने आता है.',
        },
        {
          q: 'Explain why खेलना in खेलना अच्छा है takes NO oblique, then build the twin with सोना.',
          solution: [
            'Read the frame: खेलना is the SUBJECT of अच्छा है — the bare-infinitive subject route.',
            'Take the noun law: the infinitive is a masculine noun (ch.3\u2019s mint), and subjects stand in the direct case — no postposition follows, so no oblique.',
            'Contrast: खाने के लिए wears ने because के लिए is a postposition; खेलना answers WHAT is good — it needs no case shift.',
            'Build the twin: सोना ज़रूरी है (sonā zarūrī hai) — sleeping is necessary; the same bare subject seat.',
            'Hence route 3 stays bare: subject seat, direct case, masculine echo on the predicate.',
          ],
          answer: 'subjects stand direct — no postposition, no oblique; twin: सोना ज़रूरी है.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Parse उसने पूछा कि मैं कहाँ रहता हूँ. Give the direct-question twin and prove the wh never moved.',
          solution: [
            'Split the frame: matrix उसने पूछा (usne pūchhā, he asked — the perfective with the ergative ने) + कि + clause मैं कहाँ रहता हूँ.',
            'Take the direct twin the asker posed: तुम कहाँ रहते हो? (tum kahāṃ rahte ho? — where do you live?).',
            'Compare the slots: inside the कि clause the SAME order holds — subject मैं, wh कहाँ, verb रहता हूँ; only the person shifted (तुम → मैं), never the wh position.',
            'Check against English: Where do you live? → He asked where I live — English rebuilds (undo inversion, drop do); Hindi adds कि and changes nothing else.',
            'Hence the proof: कहाँ sits after the subject in BOTH the direct and the embedded clause — in-situ, zero movement.',
          ],
          answer: 'direct twin: तुम कहाँ रहते हो?; embedded: उसने पूछा कि मैं कहाँ रहता हूँ — कहाँ never moved.',
        },
        {
          q: 'Exam task (वाक्य-संयोजन): join बारिश हुई + मैं घर रहा with इसलिए, and explain why कि fails here.',
          solution: [
            'Read the logic: the rain is the CAUSE, the staying home the RESULT — result order wants इसलिए.',
            'So, बारिश हुई, इसलिए मैं घर रहा (bārish huī, isliye maiṃ ghar rahā) — two equal clauses, one result joiner.',
            'Test कि: कि must follow a matrix verb of thinking, knowing or saying — हुई is an event verb, not a matrix.',
            'So, कि fails: बारिश हुई कि मैं घर रहा is not a Hindi sentence.',
            'Hence the exam law: coordinators join equals; कि needs a matrix verb to lean on — pick the joiner by the job.',
          ],
          answer: 'बारिश हुई, इसलिए मैं घर रहा; कि fails — no matrix verb of thinking, knowing or saying for it to follow.',
        },
        {
          q: 'Join वह पढ़ता है + वह सफल नहीं हुआ with लेकिन; then fold the first clause with the conjunctive participle (3.4\u2019s engine).',
          solution: [
            'Take the concession: the reading happened, the success did not — लेकिन is the joiner.',
            'So, वह पढ़ता है, लेकिन वह सफल नहीं हुआ (vo paṛhtā hai, lekin vo safal nahīṃ huā).',
            'Take 3.4\u2019s mint: root + कर folds the earlier action — पढ़ना → पढ़कर (paṛhkar, having studied).',
            'So, the folded complex: पढ़कर भी वह सफल नहीं हुआ (paṛhkar bhī vo safal nahīṃ huā) — even after studying, he did not succeed.',
            'Hence two crafts: लेकिन builds a compound of equals; the conjunctive participle subordinates at word level — already owned from chapter 3.',
          ],
          answer: 'वह पढ़ता है, लेकिन वह सफल नहीं हुआ; folded: पढ़कर भी वह सफल नहीं हुआ.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Essay register: turn the choppy pair शिक्षा ज़रूरी है। देश बढ़ेगा। into one sentence on a कि hinge, chained with इसलिए.',
          solution: [
            'Take the matrix: यह स्पष्ट है (yah spasht hai, it is clear) — the essay\u2019s favourite opener for claims.',
            'Open the कि clause: यह स्पष्ट है कि शिक्षा ज़रूरी है (it is clear that education is necessary).',
            'Chain the result: add इसलिए — यह स्पष्ट है कि शिक्षा ज़रूरी है, इसलिए देश बढ़ेगा (therefore the country will progress).',
            'Check the craft: one मिश्र core (matrix + कि clause) + one compound chain (इसलिए) — the essay sentence is built, not stacked.',
            'Hence the निबंध register: claims ride on कि, results chain on इसलिए — two joiners, one sentence, zero chop.',
          ],
          answer: 'यह स्पष्ट है कि शिक्षा ज़रूरी है, इसलिए देश बढ़ेगा — the कि hinge + the इसलिए chain in one essay line.',
        },
        {
          q: 'Diff the twins: वह पढ़ने जाता है vs वह पढ़ने के लिए जाता है. What does के लिए add, and when does a writer choose it?',
          solution: [
            'Read twin 1: पढ़ने जाता है — the motion frame; the purpose leans on the motion, the sentence runs light.',
            'Read twin 2: पढ़ने के लिए जाता है — the purpose route bolted onto the motion; the purpose is foregrounded.',
            'Diff the emphasis: twin 1 answers WHERE he goes (to study); twin 2 answers FOR WHAT (in order to study) — heavier, more deliberate.',
            'Take the register: speech runs twin 1; exam essays and formal narration reach for twin 2 when the purpose is the point.',
            'Hence both are legal, both wear the oblique पढ़ने — the writer chooses by weight, not by grammar.',
          ],
          answer: 'पढ़ने जाता है = the motion-light frame; पढ़ने के लिए जाता है = the purpose-foregrounded frame — both oblique, choice by emphasis.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Audit the paragraph: वह घर आया। खाना खाकर वह सो गया। मुझे लगता है कि वह थक गया था। Name each sentence\u2019s craft and its joiner.',
          solution: [
            'Sentence 1: वह घर आया (vo ghar āyā) — simple, one clause, no joiner: सरल.',
            'Sentence 2: खाना खाकर वह सो गया — the conjunctive participle खाकर folds the earlier action: word-level subordination (3.4\u2019s engine), the मिश्र craft without कि.',
            'Sentence 3: मुझे लगता है कि वह थक गया था — matrix + कि clause: clause-level subordination; the clause rides with its own pluperfect था.',
            'Check the census: one simple, two complex builds on two different subordinators (the कर fold and the कि hinge).',
            'Hence the audit resolves every sentence to its joiner — the craft\u2019s diagnosis drill.',
          ],
          answer: '1 सरल (no joiner); 2 मिश्र on खाकर (3.4); 3 मिश्र on कि (matrix मुझे लगता है).',
          figures: [{ caption: 'The कि hinge that sentence 3 rides: matrix, कि, clause intact.', svg: hin4DSol2('Solution figure of the kii hinge reused for the paragraph audit showing the matrix mujhe lagtaa hai opening through kii into the clause riding intact') }],
        },
        {
          q: 'Prove the craft census: derive 2 + 2 + 3 + 4 + 3 = 14 from the five engines, naming one frame from each.',
          solution: [
            'Engine 1, the कि complement: मुझे लगता है कि वह आएगा and मुझे पता है कि बारिश आएगी — 2 frames.',
            'Engine 2, the embedded question: मुझे नहीं पता कि वह कब आएगा and उसने पूछा कि मैं कहाँ रहता हूँ — 2 frames, the wh in situ.',
            'Engine 3, the infinitive routes: खाने के लिए (purpose), पढ़ने जाना (motion), खेलना अच्छा है (subject) — 3 routes.',
            'Engine 4, the coordinators: और, लेकिन, या, इसलिए — 4 joiners, 1 frame each; engine 5, the ladder: सरल, संयुक्त, मिश्र — 3 rungs.',
            'Sum: 2 + 2 + 3 + 4 + 3 = 14 frames across the 5 engines — the lesson\u2019s drilled census.',
            'Hence the census closes: every frame resolves to matrix + subordinator + clause, or two equals + one coordinator.',
          ],
          answer: '2 + 2 + 3 + 4 + 3 = 14 — कि complements 2, embedded questions 2, routes 3, coordinators 4, ladder 3.',
        },
      ] },
    ] },
  ],
}
