import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 4 — lesson 4.3 "The Relative-Correlative Engine"
 * (SEAT C of the hindi-ch04 authoring swarm; task 5-C).
 *
 * The lesson carries the relative-correlative engine, taught from zero:
 * the 6 pairs (जो...वो who/which-that, जब...तब when-then, जहाँ...वहाँ
 * where-there, जितना...उतना as much as-that much, जैसा...वैसा as kind-that
 * kind, जैसे...वैसे as manner-so), 12 drilled frames (2 per pair, banked
 * verbatim in the pin register), the 2 live orders (relative-first,
 * correlative-first), the Sanskrit inheritance यत्र...तत्र named honestly
 * (cross-referenced as the classical parent), and the जो pivot's agreement
 * with its head noun: 6 pairs + 12 frames + 2 orders = 20 engine items.
 *
 * Prefix law: every helper and figure function carries the hin4C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin4Cc = {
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
const hin4Cf = 'system-ui, sans-serif'
const hin4Cr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin4C SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin4CTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin4Cc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin4Cr(x)}" y="${hin4Cr(y)}" font-family="${hin4Cf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin4CDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin4Cc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin4Cr(x)}" y="${hin4Cr(y)}" font-family="${hin4Cf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Cc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin4Cr(x1)}" y1="${hin4Cr(y1)}" x2="${hin4Cr(x2)}" y2="${hin4Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin4CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin4Cr(x)}" y="${hin4Cr(y)}" width="${hin4Cr(w)}" height="${hin4Cr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin4CArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin4Cr(x)},${hin4Cr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin4CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Cc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin4CLine(x1, y1, x2, y2, color, w, dash) + hin4CArrowHead(x2, y2, a, color)
}

const hin4CPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin4Cc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin4CRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin4CTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin4CBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin4Cr(cx)}" cy="${hin4Cr(cy)}" r="9.5" fill="${hin4Cc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin4Cr(cx)}" y="${hin4Cr(cy + 4)}" font-family="${hin4Cf}" font-size="11" fill="${hin4Cc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the pair machine: relative clause + correlative clause, twin arrows */
const hin4CFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 688, 400, hin4Cc.paper, hin4Cc.green, 1.6, 12))
  p.push(hin4CTxt(350, 32, 'the pair machine: the jo-word opens the clause, the twin answers', 13.5, hin4Cc.deep, 'middle', '700'))
  // the relative clause (left) and the main clause (right)
  p.push(hin4CPill(40, 46, 'RELATIVE CLAUSE', hin4Cc.amber))
  p.push(hin4CRect(30, 76, 280, 110, hin4Cc.panel2, hin4Cc.amber, 2, 10))
  p.push(hin4CDev(170, 112, 'जो लड़का पढ़ता है', 16))
  p.push(hin4CTxt(170, 136, 'jo laṛkā paṛhtā hai', 9.5, hin4Cc.tealInk))
  p.push(hin4CTxt(170, 156, 'the boy who studies', 9.5, hin4Cc.ink))
  p.push(hin4CPill(400, 46, 'MAIN CLAUSE', hin4Cc.orange))
  p.push(hin4CRect(390, 76, 280, 110, hin4Cc.panel, hin4Cc.orange, 2, 10))
  p.push(hin4CDev(530, 112, 'वो सफल होगा', 16))
  p.push(hin4CTxt(530, 136, 'vo safal hogā', 9.5, hin4Cc.tealInk))
  p.push(hin4CTxt(530, 156, 'he will succeed', 9.5, hin4Cc.ink))
  // the twin-link arrows crossing the seam
  p.push(hin4CArrow(316, 100, 384, 100, hin4Cc.green, 2.4))
  p.push(hin4CTxt(350, 88, 'the twin link', 9.5, hin4Cc.deep, 'middle', '700'))
  p.push(hin4CArrow(384, 150, 316, 150, hin4Cc.amber, 2, '5 4'))
  p.push(hin4CTxt(350, 166, 'the bind back', 9, hin4Cc.amber, 'middle', '600'))
  // the census strip
  p.push(hin4CRect(30, 204, 640, 44, hin4Cc.panel, hin4Cc.sep, 1.8, 8))
  p.push(hin4CTxt(350, 222, 'one जो-word in the relative clause is answered by exactly one twin in the main clause', 11, hin4Cc.deep, 'middle', '700'))
  p.push(hin4CTxt(350, 240, 'जो (jo) never appears without its twin answering — that is the whole engine', 9.5, hin4Cc.tealInk))
  // the six twins, ranked
  const twins: Array<[string, string, string]> = [
    ['वो', 'vo', 'that'],
    ['तब', 'tab', 'then'],
    ['वहाँ', 'vahāṃ', 'there'],
    ['उतना', 'utnā', 'that much'],
    ['वैसा', 'vaisā', 'that kind'],
    ['वैसे', 'vaise', 'so'],
  ]
  twins.forEach((t, i) => {
    const x = 30 + i * 107
    p.push(hin4CRect(x, 266, 99, 58, i % 2 === 0 ? hin4Cc.white : hin4Cc.panel2, hin4Cc.teal, 1.8, 8))
    p.push(hin4CDev(x + 49, 292, t[0], 15))
    p.push(hin4CTxt(x + 49, 311, t[1], 9, hin4Cc.tealInk))
    p.push(hin4CTxt(x + 49, 324, t[2], 9, hin4Cc.ink))
  })
  p.push(hin4CRect(30, 338, 640, 30, hin4Cc.panel, hin4Cc.sep, 1.8, 8))
  p.push(hin4CTxt(350, 358, '6 twins = 6 pairs: जो...वो / जब...तब / जहाँ...वहाँ / जितना...उतना / जैसा...वैसा / जैसे...वैसे', 10.5, hin4Cc.deep, 'middle', '700'))
  return hin4CSvg(700, 412, label, p.join(''))
}

/* F2 — the 6-pair census board */
const hin4CFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 688, 430, hin4Cc.paper, hin4Cc.green, 1.6, 12))
  p.push(hin4CTxt(350, 32, 'the 6-pair census board: 6 engines, 12 drilled frames', 13.5, hin4Cc.deep, 'middle', '700'))
  const pairs: Array<[string, string, string, string, string]> = [
    ['जो...वो', 'jo...vo', 'who/which ... that', 'जो लड़का पढ़ता है', 'वो सफल होगा'],
    ['जब...तब', 'jab...tab', 'when ... then', 'जब बारिश आती है', 'तब ठंड आती है'],
    ['जहाँ...वहाँ', 'jahāṃ...vahāṃ', 'where ... there', 'जहाँ प्रेम है', 'वहाँ शांति है'],
    ['जितना...उतना', 'jitnā...utnā', 'as much as ... that much', 'जितना बोओगे', 'उतना काटोगे'],
    ['जैसा...वैसा', 'jaisā...vaisā', 'as (kind) ... that kind', 'जैसा बीज', 'वैसा पौधा'],
    ['जैसे...वैसे', 'jaise...vaise', 'as (manner) ... so', 'जैसे गुरु', 'वैसे शिष्य'],
  ]
  pairs.forEach((t, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 34 + col * 218
    const y = 50 + row * 148
    p.push(hin4CRect(x, y, 202, 132, row === 0 ? hin4Cc.white : hin4Cc.panel, i < 2 ? hin4Cc.amber : i < 4 ? hin4Cc.teal : hin4Cc.orange, 2, 10))
    p.push(hin4CBadge(x + 22, y + 24, '2', i < 2 ? hin4Cc.amber : i < 4 ? hin4Cc.teal : hin4Cc.orange))
    p.push(hin4CDev(x + 101, y + 30, t[0], 15))
    p.push(hin4CTxt(x + 101, y + 50, t[1], 9.5, hin4Cc.tealInk))
    p.push(hin4CTxt(x + 101, y + 68, t[2], 9, hin4Cc.ink))
    p.push(hin4CRect(x + 14, y + 80, 174, 22, hin4Cc.paper, hin4Cc.sep, 1.4, 6))
    p.push(hin4CDev(x + 101, y + 96, t[3], 11.5, hin4Cc.amber))
    p.push(hin4CRect(x + 14, y + 105, 174, 22, hin4Cc.paper, hin4Cc.sep, 1.4, 6))
    p.push(hin4CDev(x + 101, y + 121, t[4], 11.5, hin4Cc.orange))
  })
  p.push(hin4CRect(34, 352, 634, 40, hin4Cc.panel, hin4Cc.sep, 1.8, 8))
  p.push(hin4CTxt(350, 370, '6 pairs × 2 frames = 12 drilled frames — the engine census', 12, hin4Cc.deep, 'middle', '700'))
  p.push(hin4CTxt(350, 386, 'every pair is one machine: the relative word opens, the twin answers', 9.5, hin4Cc.tealInk))
  return hin4CSvg(700, 442, label, p.join(''))
}

/* F3 — the two-order diagram: relative-first and correlative-first */
const hin4CFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 688, 360, hin4Cc.paper, hin4Cc.green, 1.6, 12))
  p.push(hin4CTxt(350, 32, 'the order law: both orders live — relative-first and correlative-first', 13.5, hin4Cc.deep, 'middle', '700'))
  // lane 1 — relative-first
  p.push(hin4CPill(30, 48, 'RELATIVE-FIRST — the storytelling default', hin4Cc.amber))
  p.push(hin4CRect(30, 80, 280, 66, hin4Cc.panel2, hin4Cc.amber, 2, 8))
  p.push(hin4CDev(170, 108, 'जो लड़का पढ़ता है', 15))
  p.push(hin4CTxt(170, 130, 'jo laṛkā paṛhtā hai', 9, hin4Cc.tealInk))
  p.push(hin4CArrow(316, 113, 384, 113, hin4Cc.amber, 2.4))
  p.push(hin4CTxt(350, 100, 'comma', 9, hin4Cc.amber, 'middle', '700'))
  p.push(hin4CRect(390, 80, 280, 66, hin4Cc.white, hin4Cc.amber, 2, 8))
  p.push(hin4CDev(530, 108, 'वो सफल होगा', 15))
  p.push(hin4CTxt(530, 130, 'vo safal hogā', 9, hin4Cc.tealInk))
  p.push(hin4CTxt(350, 162, 'who first — the call leads the sentence', 9, hin4Cc.tealInk))
  // lane 2 — correlative-first
  p.push(hin4CPill(30, 168, 'CORRELATIVE-FIRST — the emphasis order', hin4Cc.orange))
  p.push(hin4CRect(30, 200, 280, 66, hin4Cc.panel, hin4Cc.orange, 2, 8))
  p.push(hin4CDev(170, 228, 'वो सफल होगा', 15))
  p.push(hin4CTxt(170, 250, 'vo safal hogā', 9, hin4Cc.tealInk))
  p.push(hin4CArrow(316, 233, 384, 233, hin4Cc.orange, 2.4))
  p.push(hin4CTxt(350, 220, 'comma', 9, hin4Cc.orange, 'middle', '700'))
  p.push(hin4CRect(390, 200, 280, 66, hin4Cc.white, hin4Cc.orange, 2, 8))
  p.push(hin4CDev(530, 228, 'जो लड़का पढ़ता है', 15))
  p.push(hin4CTxt(530, 250, 'jo laṛkā paṛhtā hai', 9, hin4Cc.tealInk))
  p.push(hin4CTxt(350, 280, 'twin first — the answer leads the sentence', 9, hin4Cc.tealInk))
  // the verdict strip
  p.push(hin4CRect(30, 294, 640, 52, hin4Cc.panel, hin4Cc.sep, 1.8, 8))
  p.push(hin4CTxt(350, 314, 'flip the halves and the meaning holds — only the emphasis moves', 11.5, hin4Cc.deep, 'middle', '700'))
  p.push(hin4CTxt(350, 333, 'relative-first for prose and storytelling; correlative-first to front the answer', 9.5, hin4Cc.tealInk))
  return hin4CSvg(700, 372, label, p.join(''))
}

/* F4 — the जो agreement panel: the verb mirrors the head noun */
const hin4CFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 688, 360, hin4Cc.paper, hin4Cc.green, 1.6, 12))
  p.push(hin4CTxt(350, 32, 'the jo agreement panel: the verb inside each clause mirrors the head noun', 13.5, hin4Cc.deep, 'middle', '700'))
  p.push(hin4CTxt(120, 60, 'head noun', 10.5, hin4Cc.tealInk, 'middle', '700'))
  p.push(hin4CTxt(240, 60, 'gender + number', 10.5, hin4Cc.tealInk, 'middle', '700'))
  p.push(hin4CTxt(430, 60, 'relative-clause verb', 10.5, hin4Cc.tealInk, 'middle', '700'))
  p.push(hin4CTxt(590, 60, 'main clause', 10.5, hin4Cc.tealInk, 'middle', '700'))
  p.push(hin4CLine(30, 68, 672, 68, hin4Cc.sep, 1.6))
  const rows: Array<[string, string, string, string, string, string, string]> = [
    ['लड़का', 'laṛkā', 'masculine singular', 'पढ़ता', 'paṛhtā (-ता)', 'सफल होगा', 'safal hogā'],
    ['किताब', 'kitāb', 'feminine singular', 'बोलती', 'boltī (-ती)', 'ज़िंदा रहती है', 'zindā rahtī hai'],
    ['लड़के', 'laṛke', 'masculine plural', 'पढ़ते हैं', 'paṛhte haiṃ (-ते)', 'वे सफल होंगे', 've safal hoṃge'],
  ]
  rows.forEach((r, i) => {
    const y = 84 + i * 62
    p.push(hin4CRect(30, y, 642, 52, i % 2 === 0 ? hin4Cc.white : hin4Cc.panel2, i === 0 ? hin4Cc.amber : i === 1 ? hin4Cc.orange : hin4Cc.teal, 1.8, 8))
    p.push(hin4CDev(120, y + 24, r[0], 15))
    p.push(hin4CTxt(120, y + 42, r[1], 8.5, hin4Cc.tealInk))
    p.push(hin4CTxt(240, y + 30, r[2], 9.5, hin4Cc.ink))
    p.push(hin4CDev(430, y + 24, r[3], 14))
    p.push(hin4CTxt(430, y + 42, r[4], 8.5, hin4Cc.tealInk))
    p.push(hin4CDev(590, y + 24, r[5], 13))
    p.push(hin4CTxt(590, y + 42, r[6], 8.5, hin4Cc.tealInk))
  })
  p.push(hin4CRect(30, 286, 642, 52, hin4Cc.panel, hin4Cc.sep, 1.8, 8))
  p.push(hin4CTxt(350, 306, 'जो (jo) itself never changes shape — वो (vo) flips to वे (ve) only for the plural', 11.5, hin4Cc.deep, 'middle', '700'))
  p.push(hin4CTxt(350, 325, 'the agreement craft: the verb inside each clause mirrors the noun the pivot carries', 9.5, hin4Cc.tealInk))
  return hin4CSvg(700, 372, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin4CSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 478, 150, hin4Cc.paper, hin4Cc.amber, 1.6, 10))
  p.push(hin4CTxt(245, 28, 'the 6-pair board at drill size', 12, hin4Cc.deep, 'middle', '700'))
  const pairs: Array<[string, string, string]> = [
    ['जो…वो', 'jo...vo', 'who'],
    ['जब…तब', 'jab...tab', 'when'],
    ['जहाँ…वहाँ', 'jahāṃ...vahāṃ', 'where'],
    ['जितना…उतना', 'jitnā...utnā', 'how much'],
    ['जैसा…वैसा', 'jaisā...vaisā', 'as kind'],
    ['जैसे…वैसे', 'jaise...vaise', 'as manner'],
  ]
  pairs.forEach((t, i) => {
    const x = 22 + i * 76
    p.push(hin4CRect(x, 42, 70, 62, i % 2 === 0 ? hin4Cc.white : hin4Cc.panel2, hin4Cc.amber, 1.6, 8))
    p.push(hin4CDev(x + 35, 66, t[0], 10.5))
    p.push(hin4CTxt(x + 35, 84, t[1], 7.5, hin4Cc.tealInk))
    p.push(hin4CTxt(x + 35, 97, t[2], 8.5, hin4Cc.ink))
  })
  p.push(hin4CTxt(245, 132, '6 pairs × 2 frames = 12 drilled frames', 10, hin4Cc.ink, 'middle', '600'))
  return hin4CSvg(490, 162, label, p.join(''))
}

const hin4CSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 478, 150, hin4Cc.paper, hin4Cc.teal, 1.6, 10))
  p.push(hin4CTxt(245, 28, 'the two live orders, flipped', 12, hin4Cc.deep, 'middle', '700'))
  // relative-first lane (label column left, boxes right)
  p.push(hin4CTxt(60, 68, 'relative-first', 9.5, hin4Cc.tealInk, 'middle', '700'))
  p.push(hin4CRect(108, 44, 180, 40, hin4Cc.white, hin4Cc.amber, 1.8, 8))
  p.push(hin4CDev(198, 62, 'जो लड़का पढ़ता है', 12))
  p.push(hin4CTxt(198, 78, 'jo laṛkā paṛhtā hai', 8, hin4Cc.tealInk))
  p.push(hin4CArrow(292, 64, 318, 64, hin4Cc.amber, 2.2))
  p.push(hin4CRect(322, 44, 150, 40, hin4Cc.panel, hin4Cc.amber, 1.8, 8))
  p.push(hin4CDev(397, 62, 'वो सफल होगा', 12))
  p.push(hin4CTxt(397, 78, 'vo safal hogā', 8, hin4Cc.tealInk))
  // correlative-first lane
  p.push(hin4CTxt(60, 120, 'correlative-first', 9.5, hin4Cc.tealInk, 'middle', '700'))
  p.push(hin4CRect(108, 96, 150, 40, hin4Cc.panel, hin4Cc.orange, 1.8, 8))
  p.push(hin4CDev(183, 114, 'वो सफल होगा', 12))
  p.push(hin4CTxt(183, 130, 'vo safal hogā', 8, hin4Cc.tealInk))
  p.push(hin4CArrow(262, 116, 288, 116, hin4Cc.orange, 2.2))
  p.push(hin4CRect(292, 96, 180, 40, hin4Cc.white, hin4Cc.orange, 1.8, 8))
  p.push(hin4CDev(382, 114, 'जो लड़का पढ़ता है', 12))
  p.push(hin4CTxt(382, 130, 'jo laṛkā paṛhtā hai', 8, hin4Cc.tealInk))
  p.push(hin4CTxt(245, 150, 'both orders live — flip the halves, keep the comma', 9.5, hin4Cc.tealInk, 'middle', '600'))
  return hin4CSvg(490, 162, label, p.join(''))
}

const hin4CSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 478, 150, hin4Cc.paper, hin4Cc.orange, 1.6, 10))
  p.push(hin4CTxt(245, 28, 'the joining drill: two simples, one frame', 12, hin4Cc.deep, 'middle', '700'))
  p.push(hin4CRect(20, 42, 210, 42, hin4Cc.white, hin4Cc.amber, 1.8, 8))
  p.push(hin4CDev(125, 60, 'लड़का पढ़ता है', 12.5))
  p.push(hin4CTxt(125, 76, 'laṛkā paṛhtā hai — the boy studies', 8, hin4Cc.tealInk))
  p.push(hin4CRect(258, 42, 210, 42, hin4Cc.white, hin4Cc.amber, 1.8, 8))
  p.push(hin4CDev(363, 60, 'लड़का सफल होगा', 12.5))
  p.push(hin4CTxt(363, 76, 'laṛkā safal hogā — he will succeed', 8, hin4Cc.tealInk))
  p.push(hin4CArrow(244, 88, 244, 102, hin4Cc.green, 2.4))
  p.push(hin4CTxt(262, 98, 'swap जो in, plant the twin', 8.5, hin4Cc.deep, 'start', '700'))
  p.push(hin4CRect(20, 106, 448, 38, hin4Cc.panel, hin4Cc.orange, 2, 8))
  p.push(hin4CDev(244, 124, 'जो लड़का पढ़ता है, वो सफल होगा', 13))
  p.push(hin4CTxt(244, 138, 'jo laṛkā paṛhtā hai, vo safal hogā', 8, hin4Cc.tealInk))
  return hin4CSvg(490, 162, label, p.join(''))
}

const hin4CSol4 = (label: string): string => {
  const p: string[] = []
  p.push(hin4CRect(6, 6, 478, 150, hin4Cc.paper, hin4Cc.green, 1.6, 10))
  p.push(hin4CTxt(245, 28, 'the agreement mirror at drill size', 12, hin4Cc.deep, 'middle', '700'))
  const rows: Array<[string, string, string, string, string, string]> = [
    ['लड़का', 'laṛkā', 'पढ़ता', 'paṛhtā', 'ता', 'masc'],
    ['किताब', 'kitāb', 'बोलती', 'boltī', 'ती', 'fem'],
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 42
    p.push(hin4CRect(20, y, 200, 34, hin4Cc.white, hin4Cc.green, 1.6, 6))
    p.push(hin4CDev(70, y + 22, r[0], 13))
    p.push(hin4CTxt(130, y + 22, r[1] + ' (' + r[5] + ')', 8.5, hin4Cc.tealInk))
    p.push(hin4CArrow(224, y + 17, 258, y + 17, hin4Cc.amber, 2.2))
    p.push(hin4CRect(262, y, 200, 34, hin4Cc.panel, hin4Cc.green, 1.6, 6))
    p.push(hin4CDev(312, y + 22, r[2], 13))
    p.push(hin4CTxt(372, y + 22, r[3], 8.5, hin4Cc.tealInk))
    p.push(hin4CBadge(440, y + 17, r[4], hin4Cc.orange))
  })
  p.push(hin4CTxt(245, 140, 'the verb inside the clause mirrors the head noun the pivot carries', 9.5, hin4Cc.tealInk, 'middle', '600'))
  return hin4CSvg(490, 162, label, p.join(''))
}

export const lessonHin403: Lesson = {
  id: 'hin-relative-correlative-engine',
  number: '4.3',
  title: 'The Relative-Correlative Engine',
  concepts: [
    'the correlative engine: जो (jo) opens the clause, the twin answers',
    'the 6 pairs: जो...वो, जब...तब, जहाँ...वहाँ, जितना...उतना, जैसा...वैसा, जैसे...वैसे',
    'the order law: relative-first and correlative-first both live',
    'the जो pivot agrees with its head noun',
    'the Sanskrit parent: यत्र...तत्र (yatra...tatra)',
    'the English contrast: English parks one word, Hindi twins the pair',
    'वाक्य-जोड़ना (vākya-joṛnā): the exam’s sentence-joining drill',
  ],
  objectives: [
    'Assemble any relative-correlative frame: जो-word in, twin out, comma at the seam.',
    'Recite the 6 pairs with their 2 drilled frames each and their English mappings.',
    'Run both live orders — relative-first for storytelling, correlative-first for emphasis.',
    'Make the verb inside each clause agree with the head noun the जो pivot carries.',
    'Join two simple sentences into one correlative frame in the exam’s वाक्य-जोड़ना drill.',
  ],
  prerequisites: ['hin-negation-interrogation'],
  sources: ['hin-ch04-ground'],
  blocks: [
    { kind: 'heading', text: 'The Engine Room of the Joined Sentence' },
    { kind: 'para', text: 'Chapter 4 has been building the sentence from the inside out: lesson 4.1 disciplined the SOV core, lesson 4.2 taught the sentence to say no and to ask — and now comes the craft that lets one sentence hold two thoughts in a single frame. English says the boy who studies will succeed and moves the relative word who into the clause, parking it at the front with no twin to answer it. Hindi runs a different engine altogether. A जो-family word opens a relative clause — जो लड़का पढ़ता है (jo laṛkā paṛhtā hai, the boy who studies) — and its twin वो (vo, that/he) answers in the main clause — वो सफल होगा (vo safal hogā, he will succeed). Two clauses, two words, one comma at the seam: the relative-correlative engine. It is the engine of storytelling, of proverbs, of formal essays, and of the exam paper’s वाक्य-जोड़ना (vākya-joṛnā, sentence-joining) section. It is also honest inheritance: the Sanskrit parent ran the very same machine as यत्र...तत्र (yatra...tatra, where...there). This lesson walks the six pairs, the twelve drilled frames, the two live orders, and the agreement craft that makes the pivot जो bend its clause to its head noun.' },
    { kind: 'callout', tone: 'definition', title: 'Relative-correlative construction — the formal definition', text: 'A relative-correlative sentence is said to be one in which a relative word (संबंधवाचक शब्द, sambandhvācak śabd) opens a dependent clause and a correlative word — the twin — opens or fills the main clause, the two words standing in fixed correspondence: जो...वो (jo...vo), जब...तब (jab...tab), जहाँ...वहाँ (jahāṃ...vahāṃ), जितना...उतना (jitnā...utnā), जैसा...वैसा (jaisā...vaisā), जैसे...वैसे (jaise...vaise). Thus, जो लड़का पढ़ता है, वो सफल होगा — the जो clause names the class, the वो clause says what befalls it. Every correlative frame carries exactly two halves and exactly one twin; a जो left unanswered is not a frame, and a twin without a जो before it is not an engine — it is just a pronoun looking for its pair.' },
    { kind: 'para', text: 'The engine’s idea is call-and-answer, and hearing it that way is the fastest route into the machine. The जो clause is the call: जो बात सच बोलती है (jo bāt sach boltī hai, the matter that speaks truth). The twin clause is the answer: वो ज़िंदा रहती है (vo zindā rahtī hai, that lives on). The listener hears the call, files it, and waits — because Hindi grammar has promised that an answer is coming. Where English drops the relative word into a clause and never returns to it, Hindi binds the two clauses with a visible twin thread. Six such threads run through the whole language: वो (vo) answers people and things, तब (tab) answers times, वहाँ (vahāṃ) answers places, उतना (utnā) answers quantities, वैसा (vaisā) answers kinds, and वैसे (vaise) answers manners. Six calls, six answers, one engine — and every long, adult, exam-worthy Hindi sentence you will ever write leans on at least one of them.' },
    { kind: 'figure', caption: 'The pair machine at one glance: the relative clause opens with the जो-word, the main clause answers with the twin, the twin link and the bind back cross the comma — and the six twins are ranked in the strip below.', svg: hin4CFig1('The pair machine diagram: a relative clause box with jo laṛkaa paṛhtaa hai answered by a main clause box with vo safal hogaa, twin-link arrows crossing the seam, and the six twins vo, tab, vahaaN, utnaa, vaisaa and vaise listed below') },
    { kind: 'heading', text: 'The Six Pairs, Pair by Pair' },
    { kind: 'para', text: 'The census runs six pairs deep, and each pair is drilled with exactly two frames — twelve drilled frames in all, banked verbatim so that the sentences you meet in the prose are the same sentences the exercises, the quiz and the exam drills run on. Walk them pair by pair: first the people-and-things pair, then time, then place, then quantity, then the two manner-and-kind pairs that close the census with the proverb register. The drill frame is the smallest honest sentence the engine can carry, and every frame below obeys the same law: the relative word opens clause one, the twin answers inside clause two, and one comma sits at the seam. Read each frame aloud with its transliteration — the Devanagari and the IAST are the same sentence in two scripts, and the ear needs both.' },
    { kind: 'para', text: 'The जो...वो (jo...vo) pair is the engine’s pivot — who and which and that, all three, in one word. English needs three relatives where Hindi needs one. Frame one: जो लड़का पढ़ता है, वो सफल होगा (jo laṛkā paṛhtā hai, vo safal hogā) — the boy who studies, he will succeed. Frame two: जो किताब सच बोलती है, वो ज़िंदा रहती है (jo kitāb sach boltī hai, vo zindā rahtī hai) — the book that tells truth lives. Watch the echo inside the frames: in frame one the verb पढ़ता (paṛhtā) carries the masculine -ता of लड़का (laṛkā), and in frame two the verb बोलती (boltī) carries the feminine -ती of किताब (kitāb) — the pivot जो agrees with its head noun through the verb it commands, a craft this lesson pins below. The twin वो answers for both genders in the singular and flips to वे (ve) only when the head noun is plural: जो लड़के पढ़ते हैं, वे सफल होंगे (jo laṛke paṛhte haiṃ, ve safal hoṃge).' },
    { kind: 'para', text: 'The जब...तब (jab...tab) pair runs time — when...then. Frame one: जब बारिश आती है, तब ठंड आती है (jab bāriś ātī hai, tab ṭhaṇḍ ātī hai) — when rain comes, then the cool comes. Frame two: जब वह हँसता है, तब घर रोशन होता है (jab vaha haṃsatā hai, tab ghar rośan hotā hai) — when he laughs, the house lights up. This is the storytelling pair: chapter 3’s background-continuous rhythm (जब मैं पढ़ रहा था... — jab maiṃ paṛh rahā thā..., while I was studying...) rides exactly this engine, with the जब clause carrying the background and the तब clause delivering the foreground event. English connects the same thoughts with a bare when and no twin; Hindi always plants तब, and the planting is not optional decoration — in the exam’s joining drill, the missing तब is precisely the gap the examiner marks.' },
    { kind: 'para', text: 'The जहाँ...वहाँ (jahāṃ...vahāṃ) pair runs place — where...there. Frame one: जहाँ प्रेम है, वहाँ शांति है (jahāṃ prem hai, vahāṃ śānti hai) — where love is, there peace is. Frame two: जहाँ जाओगे, वहाँ खेत हैं (jahāṃ jāoge, vahāṃ khet haiṃ) — wherever you go, there are fields. This is the pair with the longest pedigree: its Sanskrit ancestor यत्र...तत्र (yatra...tatra) built the same call-and-answer with the same shape, and the Hindi pair has worn the old machine down to two short, quick words. Frame one is pure proverb logic — a whole moral philosophy in seven words — and frame two is pure journey logic, the wandering imperative answered by open fields. Note how वहाँ (vahāṃ) can answer a verb of motion (जाओगे, jāoge) or a bare existential (है, hai) with equal ease: place is place, and the twin does not care what grammar visits it.' },
    { kind: 'figure', caption: 'The 6-pair census board: each cell carries the pair, its IAST shape, its English mapping and one drilled half-frame in each script line — 6 pairs × 2 frames = 12 drilled frames.', svg: hin4CFig2('The six pair census board with cells for jo vo, jab tab, jahaaN vahaaN, jitnaa utnaa, jaisaa vaisaa and jaise vaise, each showing the English mapping and one drilled frame half') },
    { kind: 'table', caption: 'The 6-pair census: relative word, correlative twin, English mapping, and the two drilled frames banked verbatim.', head: ['pair', 'IAST', 'English mapping', 'frame 1', 'frame 2'], rows: [
      ['जो...वो', 'jo...vo', 'who/which ... that', 'जो लड़का पढ़ता है, वो सफल होगा', 'जो किताब सच बोलती है, वो ज़िंदा रहती है'],
      ['जब...तब', 'jab...tab', 'when ... then', 'जब बारिश आती है, तब ठंड आती है', 'जब वह हँसता है, तब घर रोशन होता है'],
      ['जहाँ...वहाँ', 'jahāṃ...vahāṃ', 'where ... there', 'जहाँ प्रेम है, वहाँ शांति है', 'जहाँ जाओगे, वहाँ खेत हैं'],
      ['जितना...उतना', 'jitnā...utnā', 'as much as ... that much', 'जितना बोओगे, उतना काटोगे', 'जितना पढ़ोगे, उतना जानोगे'],
      ['जैसा...वैसा', 'jaisā...vaisā', 'as (kind) ... that kind', 'जैसा बीज, वैसा पौधा', 'जैसा देश, वैसा वेश'],
      ['जैसे...वैसे', 'jaise...vaise', 'as (manner) ... so', 'जैसे गुरु, वैसे शिष्य', 'जैसे बोले, वैसे सुने'],
    ] },
    { kind: 'para', text: 'The जितना...उतना (jitnā...utnā) pair runs quantity — as much as...that much. Frame one: जितना बोओगे, उतना काटोगे (jitnā booge, utnā kāṭoge) — as much as you sow, that much you reap. Frame two: जितना पढ़ोगे, उतना जानोगे (jitnā paṛhoge, utnā jānoge) — the more you read, the more you know. This is the proportional pair, and English meets it with its own correlative machine — the more..., the more... — which is the one place the two languages genuinely mirror each other. Notice what the pair does to the verb: the futures बोओगे and काटोगे (chapter 3’s ग promise, stamped on बो and काट) make the frame a contract — sow this much, reap exactly that much. The farmer’s proverb is the pair’s oldest job, and the study proverb is its newest; the machine does not care which ledger it is balancing.' },
    { kind: 'para', text: 'The census closes with the two जैस- pairs — kind and manner — and they arrive wearing their proverb clothes. जैसा...वैसा (jaisā...vaisā) runs kind: as-that-kind. Frame one: जैसा बीज, वैसा पौधा (jaisā bīj, vaisā paudhā) — as the seed, that kind the plant. Frame two: जैसा देश, वैसा वेश (jaisā deś, vaisā veś) — as the country, so the dress. जैसे...वैसे (jaise...vaise) runs manner: as-so. Frame three of the register: जैसे गुरु, वैसे शिष्य (jaise guru, vaise śiṣya) — as the teacher, so the pupil. Frame four: जैसे बोले, वैसे सुने (jaise bole, vaise sune) — as he speaks, so he is heard. These four frames are लोकोक्तियाँ (lokoktiyāṃ, proverbs) — the folk-speech register where the engine is compressed to its bare minimum, four words, no verb, all machine. The व- twins here are visibly built from व + सा/से (the old demonstrative meaning that/so), which is why वैसा answers कैसा (kaisā, what kind) in questions and जैसा answers in clauses: one word, two jobs, the same क-ज-व-त family this lesson’s pairs live in.' },
    { kind: 'callout', tone: 'historical', title: 'Where the engine came from — the Sanskrit parent', text: 'The relative-correlative engine is Hindi’s most intact inheritance from Sanskrit, and the Sanskrit book in this library is the classical parent worth visiting. Old Indo-Aryan ran the same call-and-answer with a full five-pair census: यः...सः (yaḥ...saḥ, who...he), यदा...तदा (yadā...tadā, when...then), यत्र...तत्र (yatra...tatra, where...there), यावान्...तावान् (yāvān...tāvān, as much as...that much) and यथा...तथा (yathā...tathā, as...so). The modern pairs are those same words worn down by two thousand years of Prakrit and Apabhraṃśa erosion: यः gave जो, यदा gave जब, यत्र gave जहाँ, यावान् gave जितना, and यथा gave जैसा. The twins eroded in step — सः to वो, तदा to तब, तत्र to वहाँ, तावान् to उतना, तथा to वैसा. Nothing in the census is new: the engine, the two-halves shape, the comma at the seam — all of it is the classical machine still running, its parts polished smaller but its logic untouched.' },
    { kind: 'heading', text: 'The Order Law: Both Orders Live' },
    { kind: 'para', text: 'Hindi keeps both clause orders alive, and the choice between them is a register choice, not a grammar choice. The default storytelling order runs relative-first: जो लड़का पढ़ता है, वो सफल होगा (jo laṛkā paṛhtā hai, vo safal hogā) — the call comes first, the answer follows, the comma carries the breath between them. Prose, narrative and most exam answers live here, because the ear meets who before it meets what. The emphasis order runs correlative-first: वो सफल होगा, जो लड़का पढ़ता है (vo safal hogā, jo laṛkā paṛhtā hai) — the answer lands first with its full weight, and the जो clause trails behind as the justification. Both orders are native speech; both are drilled in this lesson; both appear in old poetry and in modern print. What changes between them is only emphasis and rhythm — the meaning, the twin binding and the comma at the seam all hold. The working habit: build the sentence in relative-first order first (the ear-friendliest arrangement), then flip it to correlative-first when the answer deserves the spotlight.' },
    { kind: 'figure', caption: 'The two-order diagram: relative-first (the storytelling default) runs जो-clause then twin; correlative-first (the emphasis order) fronts the twin and trails the call — flip the halves, keep the comma.', svg: hin4CFig3('The order law diagram with two lanes: relative-first showing jo laṛkaa paṛhtaa hai then vo safal hogaa, and correlative-first showing vo safal hogaa then jo laṛkaa paṛhtaa hai, comma arrows between the halves') },
    { kind: 'para', text: 'The pivot’s craft deserves its own panel, because जो does something subtle: it never changes its own shape. Singular or plural, masculine or feminine, person or book — जो stays जो. What moves is everything around it. Inside the relative clause, the verb mirrors the head noun the pivot carries: जो लड़का पढ़ता है (jo laṛkā paṛhtā hai — the masculine -ता of लड़का), जो किताब सच बोलती है (jo kitāb sach boltī hai — the feminine -ती of किताब), जो लड़के पढ़ते हैं (jo laṛke paṛhte haiṃ — the plural -ते of लड़के). Inside the main clause, the twin’s own sentence agrees in its own right: सफल होगा (safal hogā) for the masculine singular, ज़िंदा रहती है (zindā rahtī hai) for the feminine किताब, वे सफल होंगे (ve safal hoṃge) for the masculine plural — and notice the twin itself: वो (vo) in the singular, वे (ve) in the plural. So the agreement law has two hands: the verb inside each clause echoes that clause’s own subject, and the pivot holds the two clauses together without ever bending itself. Chapter 2’s echo discipline (ता/ती/ते) is the same engine, now running across a clause boundary.' },
    { kind: 'figure', caption: 'The जो agreement panel: three head nouns, three echoes — पढ़ता (-ता), बोलती (-ती), पढ़ते हैं (-ते) — with the main clause agreeing in its own right and the twin वो flipping to वे only for the plural.', svg: hin4CFig4('The jo agreement panel with three rows: laṛkaa masculine singular echoing paṛhtaa, kitaab feminine singular echoing boltee, and laṛke masculine plural echoing paṛhte hain, each with its main clause twin') },
    { kind: 'callout', tone: 'warn', title: 'The translation trap: English has no twin', text: 'English parks its relative word at the front of the clause — the boy who studies — and never sends a twin into the main clause: ...will succeed. The word-for-word learner therefore drops वो and writes जो लड़का पढ़ता है, सफल होगा — a sentence that reads as broken grammar, not as poetry: the call went out and no answer came. The repair habit is mechanical: read the English who/when/where/how-much, pick the Hindi pair, and always plant the twin — वो, तब, वहाँ, उतना, वैसा or वैसे. The reverse trap is just as real: जो does not mean only who — it is who, which and that at once (जो किताब — jo kitāb — the book THAT...), and जब stretches to whenever (जब बारिश आती है = when(ever) rain comes). Translate the PAIR, never the single word.' },
    { kind: 'para', text: 'The engine is also the backbone of formal Hindi prose, and the exam registers know it. The UPSC compulsory Hindi paper and the state-PSC papers test the engine from the comprehension side — a précis or an essay paragraph rides on जो...वो frames whose clause boundaries must be heard before they can be summarised — and from the production side, where the निबंध (nibandh, essay) and पत्र (patra, letter) sections reward a well-placed जितना...उतना frame as evidence of mature style. Journalism runs the same machine daily: headlines compress it, editorials extend it across whole paragraphs, and the moral essay opens with it — जो देश सच बोलता है, वो ज़िंदा रहता है (jo deś sach boltā hai, vo zindā rahtā hai) — the nation that speaks truth, it lives on. And the NCERT Vasant arc drills the six pairs from the middle school years onward, which is why the CBSE grammar paper treats them as assumed knowledge by the board exam. The habit to bank: whenever two sentences share a person, a time, a place or a measure, the engine is the joining tool — not a bare conjunction, and not two separate sentences.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Course A/B papers (code 002/085) drill the engine in the व्याकरण (vyākaraṇa, grammar) section as वाक्य-जोड़ना (vākya-joṛnā, sentence-joining): two simple sentences are given and the instruction often names the pair — जो...वो से जोड़िए (jo...vo se joṛiye, join with jo...vo). The mark scheme expects the relative word in the correct clause, the twin planted, and the comma at the seam; the twin-less answer loses the mark exactly as the warn box predicts. Gap-fill items blank out the twin alone — जब वह हँसता है, ___ घर रोशन होता है — and the four options test whether you know तब is the only twin of जब. The UPSC compulsory Hindi paper and the state PSCs test the same engine inside précis and essay prose. And the proverb register — जैसा देश, वैसा वेश, जैसे गुरु, वैसे शिष्य — is quote-worthy material in the essay sections: one lokokti with the right pair, placed at the right seam, is the cheapest style mark on the paper.' },
    { kind: 'callout', tone: 'insight', title: 'Why six pairs beat sixty rules', text: 'Learners sometimes meet the relative-correlative system as a wall of rules — agreement tables, case stacks, order caveats. The census shows the truth: the system is six pairs wide and closed. Every joining question the boards can ask resolves to the same three moves — spot the shared element (person, time, place, quantity, kind, manner), open the call with the जो-family word, plant the twin. Six pairs × 2 drilled frames = 12 frames, and the frames are not examples OF rules; the frames ARE the machine, learnable as units the way chapter 3 drilled its 28 TAM rows. Once the 12 frames are fluent, the variants — plural twins, oblique case, वे for वो — hang off the frames as small repairs, not as new rules. Engines before words, census before cards: the book’s whole bet, holding again.' },
    { kind: 'formula', name: 'The correlative law, compressed', latex: '\\mathrm{frame} = \\text{relative clause (jo-family word)} \\; + \\text{main clause (the twin)} \\; + \\text{one comma at the seam}', note: 'the जो-family word opens the relative clause; the twin (वो/तब/वहाँ/उतना/वैसा/वैसे) answers in the main clause; the comma sits at the seam. The census: 6 pairs × 2 frames = 12 drilled frames, + 2 live orders = 20 engine items — and the verb inside each clause agrees with the head noun the pivot carries.' },
    { kind: 'derivation', title: 'The joining derivation: two simple sentences, one correlative frame', statement: 'Derive the जो...वो frame from two simple sentences — लड़का पढ़ता है (laṛkā paṛhtā hai, the boy studies) and लड़का सफल होगा (laṛkā safal hogā, the boy will succeed) — the exact operation the exam’s वाक्य-जोड़ना drill asks for.', steps: [
      { label: 'Read the two simples', explanation: 'लड़का पढ़ता है (the boy studies) and लड़का सफल होगा (the boy will succeed) — two full sentences, and the SAME boy standing in both: the shared noun is the join point.' },
      { label: 'Spot the shared noun', explanation: 'लड़का (laṛkā) appears in both clauses; the engine joins precisely where the two sentences overlap, so लड़का is the pivot’s head noun.' },
      { label: 'Swap जो in', explanation: 'in the FIRST sentence, the shared noun takes the relative word: जो लड़का पढ़ता है (jo laṛkā paṛhtā hai) — the boy WHO studies. The clause is now a call.' },
      { label: 'Plant the twin', explanation: 'in the SECOND sentence, the shared noun is replaced by the twin: वो सफल होगा (vo safal hogā) — HE will succeed. The clause is now the answer.' },
      { label: 'Check the agreement', explanation: 'पढ़ता echoes the masculine लड़का with -ता; सफल होगा stays masculine in its own clause; one comma sits at the seam.' },
      { label: 'Sum the frame', explanation: 'जो लड़का पढ़ता है, वो सफल होगा — two simples, one swap (जो in), one twin (वो planted), one comma: the pinned frame, derived and not memorised.' },
    ], result: 'जो लड़का पढ़ता है, वो सफल होगा — the exam’s joining operation in six moves: shared noun in, जो swap, twin planted, comma set.' },
    { kind: 'example', title: 'Join with जब...तब: बारिश आती है। ठंड आती है।', steps: [
      'Split the instruction: the pair is named — जब...तब, the time engine; sentence one is the time clause.',
      'Take the call: plant जब before sentence one — जब बारिश आती है (jab bāriś ātī hai, when rain comes).',
      'Take the answer: plant the twin तब before sentence two — तब ठंड आती है (tab ṭhaṇḍ ātī hai, then the cool comes).',
      'Set the seam: one comma between the clauses; both verbs echo their feminine subjects (आती, ātī — chapter 2’s echo discipline).',
      'Hence the frame: जब बारिश आती है, तब ठंड आती है — when rain comes, then the cool comes.',
    ], answer: 'जब बारिश आती है, तब ठंड आती है — जब opens, तब answers, one comma at the seam.' },
    { kind: 'example', title: 'Walk the proverb register: the जैस- pairs on their lokokti frames', steps: [
      'Take the kind pair: जैसा बीज, वैसा पौधा (jaisā bīj, vaisā paudhā) — as the seed, that kind the plant; four words, no verb, all machine.',
      'Take the dress proverb: जैसा देश, वैसा वेश (jaisā deś, vaisā veś) — as the country, so the dress; the वैसा twin answers the जैसा call across a bare comma.',
      'Take the guru proverb: जैसे गुरु, वैसे शिष्य (jaise guru, vaise śiṣya) — as the teacher, so the pupil; the जैसे...वैसे run runs manner, not kind.',
      'Take the speech proverb: जैसे बोले, वैसे सुने (jaise bole, vaise sune) — as he speaks, so he is heard; the participle-style verbs keep the frame at four words.',
      'Hence the register: the lokokti compresses the engine to its skeleton — call, comma, twin — and the skeleton is still the same six-pair machine.',
    ], answer: 'जैसा बीज, वैसा पौधा / जैसा देश, वैसा वेश / जैसे गुरु, वैसे शिष्य / जैसे बोले, वैसे सुने — four proverbs, one engine.' },
    { kind: 'heading', text: 'The Terms of the Engine' },
    { kind: 'terms', items: [
      { term: 'जो (jo)', def: 'the pivot relative word — who, which and that in one; opens the relative clause and never changes its own shape. Its twin is वो (vo), flipping to वे (ve) for plural heads.' },
      { term: 'वो / वे (vo / ve)', def: 'the twins of जो — the correlative pronouns that answer the call in the main clause; singular वो, plural वे. A जो left unanswered is broken grammar.' },
      { term: 'संबंधवाचक शब्द (sambandhvācak śabd)', def: 'the relative word — the जो-family member that opens the dependent clause and binds it to its head noun through the clause’s own verb.' },
      { term: 'जब...तब (jab...tab)', def: 'the time pair — when...then; the storytelling engine that carries the background clause and delivers the foreground event. The only twin of जब is तब.' },
      { term: 'जहाँ...वहाँ (jahāṃ...vahāṃ)', def: 'the place pair — where...there; the direct descendant of Sanskrit यत्र...तत्र (yatra...tatra). Answers verbs of motion and bare existentials alike.' },
      { term: 'जितना...उतना (jitnā...utnā)', def: 'the quantity pair — as much as...that much; English meets it as the more..., the more... The proportional engine of sow-and-reap proverbs.' },
      { term: 'जैसा...वैसा (jaisā...vaisā)', def: 'the kind pair — as-that-kind; the simile engine of the proverb register (जैसा देश, वैसा वेश — as the country, so the dress).' },
      { term: 'जैसे...वैसे (jaise...vaise)', def: 'the manner pair — as-so; runs how the action is done (जैसे बोले, वैसे सुने — as he speaks, so he is heard).' },
      { term: 'यत्र...तत्र (yatra...tatra)', def: 'the Sanskrit parent of the engine — where...there in Old Indo-Aryan. The classical census (यः...सः, यदा...तदा, यावान्...तावान्, यथा...तथा) lives in the Sanskrit book as the engine’s pedigree.' },
      { term: 'वाक्य-जोड़ना (vākya-joṛnā)', def: 'sentence-joining — the CBSE grammar drill that hands over two simple sentences and expects one correlative frame: the जो swap, the twin planted, the comma set.' },
      { term: 'लोकोक्ति (lokokti)', def: 'the proverb — the folk register where the engine compresses to four words with no verb: जैसा बीज, वैसा पौधा. The binding lives in the twins, not the verb.' },
      { term: 'the twin law', def: 'every जो-family call is answered by exactly one twin in the main clause: वो answers जो, तब answers जब, वहाँ answers जहाँ, उतना answers जितना, वैसा answers जैसा, वैसे answers जैसे.' },
    ] },
    { kind: 'quiz', title: 'The Engine Check', items: [
      {
        q: 'How many relative-correlative pairs does the census drill, and how many frames does each pair carry?',
        options: ['6 pairs, 2 frames each — 12 drilled frames', '5 pairs, 2 frames each', '8 pairs, 1 frame each', '3 pairs, 4 frames each', '4 pairs, 3 frames each'],
        answer: 0,
        explain: 'The census is six pairs wide — जो...वो, जब...तब, जहाँ...वहाँ, जितना...उतना, जैसा...वैसा, जैसे...वैसे — and each pair drills exactly two frames: 6 × 2 = 12. Five undercounts (it merges the two जैस- pairs), four forgets the quantity or the manner pair, and eight overcounts the family — the census is closed at six pairs, twelve frames, two live orders.',
      },
      {
        q: 'जब बारिश आती है, ___ ठंड आती है. Which twin completes the frame?',
        options: ['वो (vo)', 'तब (tab)', 'वहाँ (vahāṃ)', 'उतना (utnā)', 'वैसा (vaisā)'],
        answer: 1,
        explain: 'जब (jab, when) is answered only by तब (tab, then) — the time pair’s fixed correspondence. वो answers जो, वहाँ answers जहाँ, उतना answers जितना and वैसा answers जैसा; any other twin leaves the call unanswered and the frame broken. The completed frame reads जब बारिश आती है, तब ठंड आती है — when rain comes, then the cool comes.',
      },
      {
        q: 'In the frame जो लड़का पढ़ता है, वो सफल होगा — what work does जो do, and whose gender does the verb पढ़ता echo?',
        options: ['जो is a conjunction meaning and, and पढ़ता echoes the verb’s own gender', 'जो opens the main clause, and पढ़ता echoes the twin वो', 'जो opens the relative clause, and पढ़ता echoes the head noun लड़का (masculine singular -ता)', 'जो marks the object, and पढ़ता echoes the time of day', 'जो is a question word, and पढ़ता echoes the speaker’s gender'],
        answer: 2,
        explain: 'जो is the relative pivot: it opens the dependent clause — जो लड़का पढ़ता है (the boy who studies) — and binds that clause to its head noun लड़का. The verb inside the clause then mirrors the head noun: पढ़ता carries the masculine singular -ता. The twin वो answers in the main clause, and सफल होगा agrees in its own right. The echo never reads वो, the object or the clock — it reads the noun the pivot carries.',
      },
      {
        q: 'Which frame is in the CORRELATIVE-FIRST order — the emphasis order?',
        options: ['जो लड़का पढ़ता है, वो सफल होगा', 'जब बारिश आती है, तब ठंड आती है', 'जहाँ प्रेम है, वहाँ शांति है', 'जितना बोओगे, उतना काटोगे', 'वो सफल होगा, जो लड़का पढ़ता है'],
        answer: 4,
        explain: 'वो सफल होगा, जो लड़का पढ़ता है fronts the twin clause and trails the जो clause — the emphasis order, where the answer lands first and the call follows as justification. Options 1, 3 and 4 are relative-first frames from other pairs, and option 0 is the same sentence as option 2 but in the default storytelling order: flip the halves, keep the comma, and the meaning holds — only the emphasis moves.',
      },
      {
        q: 'The Sanskrit parent that names this engine honestly — the where...there pair the historical note cross-references — is:',
        options: ['किम्...तत् (kim...tat)', 'अत्र...तत्र (atra...tatra)', 'यः...सः (yaḥ...saḥ)', 'कुत्र...तत्र (kutra...tatra)', 'यत्र...तत्र (yatra...tatra)'],
        answer: 4,
        explain: 'यत्र...तत्र (yatra...tatra) is the Sanskrit where...there pair — the direct parent of जहाँ...वहाँ, named in the historical note as the classical machine the modern engine inherits. यः...सः (who...he) is the parent of the जो...वो pair, not the where-there pair; अत्र and कुत्र mean here and where (locative and interrogative, not correlative); and किम्...तत् is not a correlative pair at all. The full classical census runs in the Sanskrit book.',
      },
    ] },
    { kind: 'exercises', title: 'The Joining Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Join into one जो...वो frame: लड़का पढ़ता है। लड़का सफल होगा। (laṛkā paṛhtā hai. laṛkā safal hogā.)',
          solution: [
            'Spot the shared noun: लड़का (laṛkā) stands in both simples — that is the join point.',
            'Swap जो in: the first clause becomes जो लड़का पढ़ता है (jo laṛkā paṛhtā hai, the boy who studies).',
            'Plant the twin: the second clause becomes वो सफल होगा (vo safal hogā, he will succeed).',
            'Check the craft: पढ़ता echoes the masculine लड़का with -ता; one comma sits at the seam.',
            'Hence the pinned frame, derived not memorised.',
          ],
          answer: 'जो लड़का पढ़ता है, वो सफल होगा — the boy who studies, he will succeed.',
          figures: [{ caption: 'The joining operation at drill size: two simples, the जो swap, the twin planted.', svg: hin4CSol3('Solution figure of the joining drill: two simple sentence boxes joining into one correlative frame box') }],
        },
        {
          q: 'Join into one जब...तब frame: बारिश आती है। ठंड आती है। (bāriś ātī hai. ṭhaṇḍ ātī hai.)',
          solution: [
            'Read the named pair: जब...तब — the time engine; sentence one is the time clause.',
            'Swap जब in: जब बारिश आती है (jab bāriś ātī hai, when rain comes).',
            'Plant the twin: तब ठंड आती है (tab ṭhaṇḍ ātī hai, then the cool comes).',
            'Check the echo: both verbs carry the feminine आती, echoing बारिश and ठंड.',
            'Hence one comma at the seam closes the frame.',
          ],
          answer: 'जब बारिश आती है, तब ठंड आती है — when rain comes, then the cool comes.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Join into one जहाँ...वहाँ frame: प्रेम है। शांति है। (prem hai. śānti hai.)',
          solution: [
            'Read the named pair: जहाँ...वहाँ — the place engine; the shared element is the location, not a noun repeated.',
            'Open the call: जहाँ प्रेम है (jahāṃ prem hai, where love is).',
            'Plant the twin: वहाँ शांति है (vahāṃ śānti hai, there peace is).',
            'Check the shape: two bare existentials, no verb agreement to move — the twins carry the whole bond.',
            'Hence the proverb-shaped frame: seven words, one philosophy.',
          ],
          answer: 'जहाँ प्रेम है, वहाँ शांति है — where love is, there peace is.',
          figures: [{ caption: 'The 6-pair board at drill size — the जहाँ...वहाँ cell is the third engine.', svg: hin4CSol1('Solution figure of the six pair census board at drill size with the place pair highlighted in the third cell') }],
        },
        {
          q: 'Join into one जितना...उतना frame: तुम बोओगे। तुम काटोगे। (tum booge. tum kāṭoge.)',
          solution: [
            'Read the named pair: जितना...उतना — the quantity engine; the shared element is the measure, not the noun.',
            'Open the call: जितना बोओगे (jitnā booge, as much as you sow) — जितना sits where the measure lives, before the verb.',
            'Plant the twin: उतना काटोगे (utnā kāṭoge, that much you reap).',
            'Check the futures: both verbs carry the ग promise (बोओगे, काटोगे) — chapter 3’s future stamped on two roots.',
            'Hence the contract frame: sow and reap balanced to the same measure.',
          ],
          answer: 'जितना बोओगे, उतना काटोगे — as much as you sow, that much you reap.',
        },
        {
          q: 'Join into one जैसा...वैसा frame: the plant’s kind mirrors the seed’s kind. The simples: बीज (bīj, seed) and पौधा (paudhā, plant).',
          solution: [
            'Read the named pair: जैसा...वैसा — the kind engine; the shared element is quality, not quantity.',
            'Open the call: जैसा बीज (jaisā bīj, as the seed).',
            'Plant the twin: वैसा पौधा (vaisā paudhā, that kind the plant).',
            'Check the register: no verb at all — the lokokti compresses the engine to call, comma, twin.',
            'Hence the seed proverb: four words, one machine.',
          ],
          answer: 'जैसा बीज, वैसा पौधा — as the seed, that kind the plant.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Fill the twin: जो किताब सच बोलती है, ___ ज़िंदा रहती है. Name the pair and translate the full frame.',
          solution: [
            'Read the call: जो किताब सच बोलती है (jo kitāb sach boltī hai, the book that tells truth) — a जो frame, so the twin is वो.',
            'Plant it: वो ज़िंदा रहती है (vo zindā rahtī hai, that lives on).',
            'Check the agreement: बोलती carries the feminine -ती of किताब; रहती agrees in its own clause.',
            'Translate: the book that tells truth lives — the twin supplies the that English parks inside the relative word.',
            'Hence the completed frame with no gap left open.',
          ],
          answer: 'वो — जो किताब सच बोलती है, वो ज़िंदा रहती है (the book that tells truth lives).',
          figures: [{ caption: 'The agreement mirror at drill size: किताब commands the ती echo.', svg: hin4CSol4('Solution figure of the agreement mirror showing laṛkaa echoing paṛhtaa with the taa badge and kitaab echoing boltee with the tee badge') }],
        },
        {
          q: 'Fill the twin: जब वह हँसता है, ___ घर रोशन होता है. Name the pair and translate.',
          solution: [
            'Read the call: जब वह हँसता है (jab vaha haṃsatā hai, when he laughs) — a जब frame, so the twin is तब.',
            'Plant it: तब घर रोशन होता है (tab ghar rośan hotā hai, then the house lights up).',
            'Check the echoes: हँसता echoes the masculine वह with -ता; रोशन होता है agrees with the masculine घर.',
            'Translate: when he laughs, the house lights up — the तब twin English leaves out.',
            'Hence the frame closed: call, comma, answer.',
          ],
          answer: 'तब — जब वह हँसता है, तब घर रोशन होता है (when he laughs, the house lights up).',
        },
        {
          q: 'Fill the twin: जहाँ जाओगे, ___ खेत हैं. Name the pair and translate.',
          solution: [
            'Read the call: जहाँ जाओगे (jahāṃ jāoge, wherever you go) — a जहाँ frame, so the twin is वहाँ.',
            'Plant it: वहाँ खेत हैं (vahāṃ khet haiṃ, there are fields).',
            'Check the clauses: the future जाओगे carries the ग promise; खेत हैं runs plural — the twin clause runs its own grammar.',
            'Translate: wherever you go, there are fields — जहाँ stretches to wherever because the pair reads every place.',
            'Hence the frame closed.',
          ],
          answer: 'वहाँ — जहाँ जाओगे, वहाँ खेत हैं (wherever you go, there are fields).',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Flip the order: give the CORRELATIVE-FIRST form of जो लड़का पढ़ता है, वो सफल होगा, and say exactly what changes and what holds.',
          solution: [
            'Read the base: relative-first — the call जो लड़का पढ़ता है opens, the answer वो सफल होगा follows.',
            'Flip the halves: the twin clause lands first — वो सफल होगा.',
            'Trail the call: जो लड़का पढ़ता है follows the comma as justification.',
            'Check what holds: the same words, the same comma, the same binding — only the emphasis moved to the answer.',
            'Hence the emphasis order, drilled and native.',
          ],
          answer: 'वो सफल होगा, जो लड़का पढ़ता है — the meaning and the comma hold; only the emphasis moves.',
          figures: [{ caption: 'The two live orders side by side — the flip this solution runs.', svg: hin4CSol2('Solution figure of the two live orders: relative-first lane and correlative-first lane with the same halves flipped') }],
        },
        {
          q: 'Diagnose the agreement: why is it जो किताब सच बोलती है (boltī) and not जो किताब सच बोलता है (boltā)?',
          solution: [
            'Read the head noun: किताब (kitāb) — the noun the pivot जो carries into the relative clause.',
            'Take the echo law: the verb inside the clause mirrors the head noun — chapter 2’s ता/ती/ते discipline.',
            'So, किताब being feminine singular, the echo is -ती: बोलती (boltī).',
            'Compare the masculine frame: जो लड़का पढ़ता है — same law, masculine head, ता echo.',
            'Hence बोलता is not a spelling variant but a broken agreement — the echo reads किताब, not the writer’s ear.',
          ],
          answer: 'जो किताब सच बोलती है — the feminine head noun किताब commands the ती echo inside the clause.',
        },
        {
          q: 'Choose the pair: a learner wants to say the more you read, the more you know. Which of the six pairs fits, and what is the frame?',
          solution: [
            'Spot the shared element: a measure — how much reading, how much knowing. Measures ride जितना...उतना.',
            'Open the call: जितना पढ़ोगे (jitnā paṛhoge, as much as you read).',
            'Plant the twin: उतना जानोगे (utnā jānoge, that much you will know).',
            'Compare the near-miss: जैसा...वैसा runs kind and manner, not quantity — the wrong pair here.',
            'Hence the study proverb assembled from the right engine.',
          ],
          answer: 'जितना...उतना — जितना पढ़ोगे, उतना जानोगे (the more you read, the more you know).',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Diagnose the translation trap: a learner writes जो लड़का पढ़ता है, सफल होगा for the boy who studies will succeed. What is broken, why does English tempt the error, and what is the repair?',
          solution: [
            'Read the learner’s line: the call went out — जो लड़का पढ़ता है — but no twin came: सफल होगा stands alone.',
            'Diagnose: English parks who at the front of the clause and sends no twin into the main clause; the word-for-word habit drops वो.',
            'Take the twin law: every जो call is answered by exactly one twin — here वो.',
            'Repair the frame: जो लड़का पढ़ता है, वो सफल होगा — the call answered, the seam closed.',
            'Hence the habit: translate the PAIR, not the word — find the who/when/where/how-much, then plant the twin.',
          ],
          answer: 'जो लड़का पढ़ता है, वो सफल होगा — the missing twin वो restored; English’s twin-less relative word tempted the drop.',
        },
        {
          q: 'The proverb register: gloss जैसा देश, वैसा वेश and जैसे गुरु, वैसे शिष्य, name each pair, and explain why the lokokti may drop the verb where the drill frames cannot.',
          solution: [
            'Take the first: जैसा देश, वैसा वेश (jaisā deś, vaisā veś) — the जैसा...वैसा kind pair: as the country, so the dress.',
            'Take the second: जैसे गुरु, वैसे शिष्य (jaise guru, vaise śiṣya) — the जैसे...वैसे manner pair: as the teacher, so the pupil.',
            'Read the compression: both frames are call, comma, twin — four words, no verb.',
            'Explain the licence: the existential है (hai, is) is understood — proverbs may silence the copula where drill frames must show it (जहाँ प्रेम है, वहाँ शांति है keeps its है).',
            'Hence the register: the engine survives compression — the binding lives in the twins, not the verb.',
          ],
          answer: 'जैसा देश, वैसा वेश (kind pair); जैसे गुरु, वैसे शिष्य (manner pair) — verbless proverbs, the engine intact.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Audit a formal paragraph in the UPSC register: जो नागरिक कर्तव्य निभाते हैं, वे राष्ट्र की रीढ़ हैं। जितना परिश्रम, उतनी प्रगति। Identify each engine, its pair, and the twin in place.',
          solution: [
            'Sentence one: जो नागरिक कर्तव्य निभाते हैं, वे राष्ट्र की रीढ़ हैं — the जो...वे frame: the citizens who perform duty, they are the nation’s backbone.',
            'Check the plural craft: the plural head नागरिक commands the plural echo निभाते, and the twin runs वे — वो’s plural rung from the agreement panel.',
            'Sentence two: जितना परिश्रम, उतनी प्रगति — the जितना...उतना engine compressed proverb-style: as much effort, that much progress.',
            'Check the compression: no verb, the twins जितना/उतनी carrying the bond; उतनी agrees with the feminine प्रगति.',
            'Hence the audit: two engines, two pairs, twins in place — formal prose rides the same six-pair machine.',
          ],
          answer: '1: जो...वे (the plural जो...वो frame); 2: जितना...उतनी (the quantity frame, verbless compression) — the engine in the essay register.',
        },
        {
          q: 'Derive from primitives: why does the engine’s census total 20 items, and where do जैसे बोले, वैसे सुने and the order pair वो सफल होगा, जो लड़का पढ़ता है sit in that count?',
          solution: [
            'Count the pairs: 6 — जो...वो, जब...तब, जहाँ...वहाँ, जितना...उतना, जैसा...वैसा, जैसे...वैसे.',
            'Count the frames: 2 per pair × 6 = 12, banked verbatim — जैसे बोले, वैसे सुने is frame 12, the manner pair’s second half.',
            'Count the orders: 2 — relative-first (जो लड़का पढ़ता है, वो सफल होगा) and correlative-first (वो सफल होगा, जो लड़का पढ़ता है) — one frame counted in two live arrangements.',
            'Sum the census: 6 + 12 + 2 = 20 — pairs, frames, orders, with the frame itself never double-counted.',
            'Hence the census is closed: the engine is six machines wide, twelve frames deep, two orders live.',
          ],
          answer: '6 pairs + 12 frames + 2 orders = 20 items — जैसे बोले, वैसे सुने sits in the frame count; the flipped वो सफल होगा, जो लड़का पढ़ता है sits in the order count.',
        },
      ] },
    ] },
  ],
}
