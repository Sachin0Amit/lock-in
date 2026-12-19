import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 4 — lesson 4.1 "The SOV Core's Discipline"
 * (SEAT A of the hindi-ch04 authoring swarm; task 5-A).
 *
 * The lesson carries the sentence's core frame: the 3-slot SOV line
 * (राम आम खाता है — the verb cluster's clause-final anchor), the 2-piece
 * verb cluster (echo खाता first, aux है after — the aux never outranks the
 * echo), the 6-permutation order ladder (1 canonical SOV + 5 marked rungs
 * SVO/OSV/OVS/VSO/VOS with their pragmatic readings), the 2 honest
 * exceptions (the fronted question word कहाँ जाते हैं आप; focus fronting
 * आम राम खाता है with the ही clamp in place), the topic-comment split
 * (2 parts) — 12 drilled frames in all: 6 ladder + 2 wh + 2 focus +
 * 2 topic-comment.
 *
 * Prefix law: every helper and figure function carries the hin4A prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin4Ac = {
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
const hin4Af = 'system-ui, sans-serif'
const hin4Ar = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin4A SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin4ATxt = (
  x: number, y: number, s: string,
  size = 12, color = hin4Ac.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin4Ar(x)}" y="${hin4Ar(y)}" font-family="${hin4Af}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin4ADev = (
  x: number, y: number, glyph: string,
  size: number, color = hin4Ac.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin4Ar(x)}" y="${hin4Ar(y)}" font-family="${hin4Af}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin4ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Ac.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin4Ar(x1)}" y1="${hin4Ar(y1)}" x2="${hin4Ar(x2)}" y2="${hin4Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin4ARect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin4Ar(x)}" y="${hin4Ar(y)}" width="${hin4Ar(w)}" height="${hin4Ar(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin4AArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin4Ar(x)},${hin4Ar(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin4AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Ac.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin4ALine(x1, y1, x2, y2, color, w, dash) + hin4AArrowHead(x2, y2, a, color)
}

const hin4APill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin4Ac.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin4ARect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin4ATxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin4ABadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin4Ar(cx)}" cy="${hin4Ar(cy)}" r="9.5" fill="${hin4Ac.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin4Ar(cx)}" y="${hin4Ar(cy + 4)}" font-family="${hin4Af}" font-size="11" fill="${hin4Ac.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 3-slot SOV line with the verb-final anchor */
const hin4AFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4ARect(6, 6, 688, 332, hin4Ac.paper, hin4Ac.green, 1.6, 12))
  p.push(hin4ATxt(350, 30, 'the 3-slot frame: S + O + V — the verb anchors the end', 13.5, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ATxt(350, 54, 'the English SVO order', 9.5, hin4Ac.tealInk))
  p.push(hin4ARect(110, 62, 140, 30, hin4Ac.white, hin4Ac.amber, 1.8, 8))
  p.push(hin4ATxt(180, 82, 'Ram (S)', 10.5, hin4Ac.ink))
  p.push(hin4ARect(280, 62, 140, 30, hin4Ac.white, hin4Ac.amber, 1.8, 8))
  p.push(hin4ATxt(350, 82, 'eats (V)', 10.5, hin4Ac.ink))
  p.push(hin4ARect(450, 62, 140, 30, hin4Ac.white, hin4Ac.amber, 1.8, 8))
  p.push(hin4ATxt(520, 82, 'a mango (O)', 10.5, hin4Ac.ink))
  p.push(hin4AArrow(180, 94, 124, 156, hin4Ac.teal, 2.2))
  p.push(hin4AArrow(350, 94, 554, 156, hin4Ac.amber, 2.2))
  p.push(hin4AArrow(520, 94, 324, 156, hin4Ac.amber, 2.2))
  p.push(hin4ATxt(124, 166, 'S — subject', 9.5, hin4Ac.tealInk))
  p.push(hin4ATxt(324, 166, 'O — object', 9.5, hin4Ac.tealInk))
  p.push(hin4ATxt(554, 166, 'V — the verb cluster', 9.5, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ARect(34, 170, 180, 72, hin4Ac.white, hin4Ac.teal, 2, 10))
  p.push(hin4ADev(124, 204, 'राम', 17))
  p.push(hin4ATxt(124, 228, 'rām', 9.5, hin4Ac.tealInk))
  p.push(hin4ARect(234, 170, 180, 72, hin4Ac.white, hin4Ac.teal, 2, 10))
  p.push(hin4ADev(324, 204, 'आम', 17))
  p.push(hin4ATxt(324, 228, 'ām', 9.5, hin4Ac.tealInk))
  p.push(hin4ARect(434, 170, 240, 72, hin4Ac.panel, hin4Ac.green, 2.4, 10))
  p.push(hin4ADev(554, 204, 'खाता है', 17))
  p.push(hin4ATxt(554, 228, 'khātā hai', 9.5, hin4Ac.tealInk))
  p.push(hin4APill(70, 248, 'echo खाता first', hin4Ac.amber, 10))
  p.push(hin4APill(240, 248, 'aux है after', hin4Ac.teal, 10))
  p.push(hin4APill(482, 248, 'the clause-final anchor', hin4Ac.deep, 10))
  p.push(hin4ARect(34, 282, 634, 44, hin4Ac.panel, hin4Ac.sep, 1.8, 8))
  p.push(hin4ATxt(350, 300, 'S + O + V: the verb cluster lands last — the anchor Hindi never abandons', 11.5, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ATxt(350, 316, 'the cluster rides as one unit: echo खाता first, aux है after — the aux never outranks the echo', 9.5, hin4Ac.tealInk))
  return hin4ASvg(700, 344, label, p.join(''))
}

/* F2 — the 6-permutation ladder, the canonical row highlighted */
const hin4AFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4ARect(6, 6, 688, 430, hin4Ac.paper, hin4Ac.green, 1.6, 12))
  p.push(hin4ATxt(350, 30, 'the order ladder: 6 permutations, 1 canonical, 5 marked', 13.5, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ATxt(42, 58, 'order', 10, hin4Ac.tealInk, 'start', '700'))
  p.push(hin4ATxt(240, 58, 'the line (IAST)', 10, hin4Ac.tealInk, 'middle', '700'))
  p.push(hin4ATxt(420, 58, 'the reading', 10, hin4Ac.tealInk, 'start', '700'))
  p.push(hin4ATxt(600, 58, 'the tag', 10, hin4Ac.tealInk, 'start', '700'))
  p.push(hin4ALine(30, 64, 670, 64, hin4Ac.sep, 1.6))
  const rows: Array<[string, string, string, string, string]> = [
    ['SOV', 'राम आम खाता है', 'rām ām khātā hai', 'canonical — the verb anchors the end', 'the neutral default'],
    ['SVO', 'राम खाता है आम', 'rām khātā hai ām', 'marked — object after the verb', 'the afterthought'],
    ['OSV', 'आम राम खाता है', 'ām rām khātā hai', 'marked — object fronted as focus', 'the answering order'],
    ['OVS', 'आम खाता है राम', 'ām khātā hai rām', 'marked — object leads, verb answers', 'the inverted line'],
    ['VSO', 'खाता है राम आम', 'khātā hai rām ām', 'marked — verb fronts, poetic', 'verse and folklore'],
    ['VOS', 'खाता है आम राम', 'khātā hai ām rām', 'marked — verb-first afterthought', 'the dramatic line'],
  ]
  rows.forEach((r, i) => {
    const y = 72 + i * 54
    const canon = i === 0
    p.push(hin4ARect(30, y, 640, 48, canon ? hin4Ac.panel : (i % 2 === 0 ? hin4Ac.white : hin4Ac.panel2), canon ? hin4Ac.green : hin4Ac.amber, canon ? 2.2 : 1.6, 8))
    p.push(hin4APill(42, y + 14, r[0], canon ? hin4Ac.deep : hin4Ac.amber, 10.5))
    p.push(hin4ADev(240, y + 26, r[1], 15, hin4Ac.ink, canon ? '700' : '500'))
    p.push(hin4ATxt(240, y + 42, r[2], 9, hin4Ac.tealInk))
    p.push(hin4ATxt(420, y + 22, r[3], 9.5, hin4Ac.ink, 'start'))
    p.push(hin4ATxt(420, y + 38, r[4], 9, hin4Ac.tealInk, 'start'))
    if (canon) p.push(hin4ABadge(646, y + 24, '1', hin4Ac.deep))
    else p.push(hin4ATxt(654, y + 28, 'marked', 9.5, hin4Ac.orange, 'middle', '700'))
  })
  p.push(hin4ARect(30, 398, 640, 30, hin4Ac.panel, hin4Ac.sep, 1.8, 8))
  p.push(hin4ATxt(350, 417, '3! = 6 orders on one frame — only SOV is neutral; every marked rung carries meaning', 11.5, hin4Ac.deep, 'middle', '700'))
  return hin4ASvg(700, 442, label, p.join(''))
}

/* F3 — the wh-fronting exception: in-situ default vs fronted focus */
const hin4AFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4ARect(6, 6, 688, 288, hin4Ac.paper, hin4Ac.green, 1.6, 12))
  p.push(hin4ATxt(350, 30, 'the honest exception 1: the question word may front', 13.5, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ARect(30, 48, 300, 180, hin4Ac.white, hin4Ac.teal, 2, 10))
  p.push(hin4ATxt(180, 70, 'the default — in-situ', 10.5, hin4Ac.tealInk, 'middle', '700'))
  p.push(hin4ADev(180, 104, 'आप कहाँ जाते हैं', 15))
  p.push(hin4ATxt(180, 126, 'āp kahāṃ jāte haiṃ', 9.5, hin4Ac.tealInk))
  p.push(hin4ATxt(180, 146, 'where do you go?', 9.5, hin4Ac.ink))
  p.push(hin4ARect(52, 158, 64, 28, hin4Ac.panel2, hin4Ac.teal, 1.6, 6))
  p.push(hin4ADev(84, 177, 'आप', 12))
  p.push(hin4ARect(124, 158, 72, 28, hin4Ac.panel, hin4Ac.orange, 2, 6))
  p.push(hin4ADev(160, 177, 'कहाँ', 12, hin4Ac.orange, '700'))
  p.push(hin4ARect(204, 158, 96, 28, hin4Ac.panel2, hin4Ac.teal, 1.6, 6))
  p.push(hin4ADev(252, 177, 'जाते हैं', 12))
  p.push(hin4AArrow(334, 140, 366, 140, hin4Ac.green, 2.4))
  p.push(hin4ARect(370, 48, 300, 180, hin4Ac.panel, hin4Ac.orange, 2, 10))
  p.push(hin4ATxt(520, 70, 'the exception — fronted for focus', 10.5, hin4Ac.orange, 'middle', '700'))
  p.push(hin4ADev(520, 104, 'कहाँ जाते हैं आप', 15))
  p.push(hin4ATxt(520, 126, 'kahāṃ jāte haiṃ āp', 9.5, hin4Ac.tealInk))
  p.push(hin4ATxt(520, 146, 'where is it that you go?', 9.5, hin4Ac.ink))
  p.push(hin4ARect(392, 158, 72, 28, hin4Ac.panel2, hin4Ac.orange, 2, 6))
  p.push(hin4ADev(428, 177, 'कहाँ', 12, hin4Ac.orange, '700'))
  p.push(hin4ARect(472, 158, 96, 28, hin4Ac.white, hin4Ac.teal, 1.6, 6))
  p.push(hin4ADev(520, 177, 'जाते हैं', 12))
  p.push(hin4ARect(576, 158, 64, 28, hin4Ac.white, hin4Ac.teal, 1.6, 6))
  p.push(hin4ADev(608, 177, 'आप', 12))
  p.push(hin4ARect(30, 244, 640, 36, hin4Ac.panel, hin4Ac.sep, 1.8, 8))
  p.push(hin4ATxt(350, 260, 'the question word may front for sharpened focus — the verb cluster जाते हैं (jāte haiṃ) stays intact', 11, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ATxt(350, 275, 'no do-support, no inversion: one word slides, the machine runs on', 9.5, hin4Ac.tealInk))
  return hin4ASvg(700, 300, label, p.join(''))
}

/* F4 — the focus-fronting + ही panel */
const hin4AFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin4ARect(6, 6, 688, 344, hin4Ac.paper, hin4Ac.green, 1.6, 12))
  p.push(hin4ATxt(350, 30, 'the honest exception 2: focus fronting + the ही clamp', 13.5, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ATxt(60, 66, 'neutral — no focus', 9.5, hin4Ac.tealInk, 'start', '700'))
  p.push(hin4ARect(60, 74, 90, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(105, 96, 'राम', 14))
  p.push(hin4ARect(166, 74, 90, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(211, 96, 'आम', 14))
  p.push(hin4ARect(272, 74, 124, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(334, 96, 'खाता है', 14))
  p.push(hin4ATxt(470, 88, 'rām ām khātā hai', 9.5, hin4Ac.tealInk, 'start'))
  p.push(hin4ATxt(470, 104, 'the plain statement — nothing selected', 9.5, hin4Ac.ink, 'start'))
  p.push(hin4AArrow(211, 112, 105, 170, hin4Ac.orange, 2.2, '4 3'))
  p.push(hin4ATxt(60, 158, 'fronted — the focus moves to the front', 9.5, hin4Ac.orange, 'start', '700'))
  p.push(hin4ARect(60, 166, 90, 34, hin4Ac.panel2, hin4Ac.orange, 2.2, 8))
  p.push(hin4ADev(105, 188, 'आम', 14, hin4Ac.orange, '700'))
  p.push(hin4ARect(166, 166, 90, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(211, 188, 'राम', 14))
  p.push(hin4ARect(272, 166, 124, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(334, 188, 'खाता है', 14))
  p.push(hin4ATxt(470, 180, 'ām rām khātā hai', 9.5, hin4Ac.tealInk, 'start'))
  p.push(hin4ATxt(470, 196, 'the fronted object is the FOCUS:', 9.5, hin4Ac.ink, 'start'))
  p.push(hin4ATxt(470, 210, 'the mango, not the apple', 9.5, hin4Ac.ink, 'start'))
  p.push(hin4ATxt(60, 250, 'clamped — ही pins the focus in place', 9.5, hin4Ac.red, 'start', '700'))
  p.push(hin4ARect(60, 258, 90, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(105, 280, 'राम', 14))
  p.push(hin4ARect(158, 258, 44, 34, hin4Ac.panel, hin4Ac.red, 2.2, 8))
  p.push(hin4ADev(180, 280, 'ही', 14, hin4Ac.red, '700'))
  p.push(hin4ARect(210, 258, 90, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(255, 280, 'आम', 14))
  p.push(hin4ARect(308, 258, 124, 34, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(370, 280, 'खाता है', 14))
  p.push(hin4ATxt(470, 272, 'rām hī ām khātā hai', 9.5, hin4Ac.tealInk, 'start'))
  p.push(hin4ATxt(470, 288, 'only Ram eats the mango — exclusive,', 9.5, hin4Ac.ink, 'start'))
  p.push(hin4ATxt(470, 302, 'and nothing moved', 9.5, hin4Ac.ink, 'start'))
  p.push(hin4ARect(30, 306, 640, 30, hin4Ac.panel, hin4Ac.sep, 1.8, 8))
  p.push(hin4ATxt(350, 325, 'fronting relocates the focus to the front; ही (hī) pins it in place — two tools, one job', 11.5, hin4Ac.deep, 'middle', '700'))
  return hin4ASvg(700, 356, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin4ASol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4ARect(6, 6, 478, 150, hin4Ac.paper, hin4Ac.amber, 1.6, 10))
  p.push(hin4ATxt(245, 28, 'the 2-piece verb cluster: echo first, aux after', 12, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ARect(60, 46, 160, 56, hin4Ac.white, hin4Ac.amber, 1.8, 8))
  p.push(hin4ADev(140, 74, 'खाता', 17))
  p.push(hin4ATxt(140, 94, 'the echo — gender + number', 8.5, hin4Ac.tealInk))
  p.push(hin4AArrow(224, 74, 266, 74, hin4Ac.green, 2.4))
  p.push(hin4ARect(270, 46, 160, 56, hin4Ac.white, hin4Ac.teal, 1.8, 8))
  p.push(hin4ADev(350, 74, 'है', 17))
  p.push(hin4ATxt(350, 94, 'the aux — person + tense', 8.5, hin4Ac.tealInk))
  p.push(hin4ATxt(245, 128, 'the aux never outranks the echo — one cluster, never split', 10, hin4Ac.ink, 'middle', '600'))
  return hin4ASvg(490, 162, label, p.join(''))
}

const hin4ASol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4ARect(6, 6, 478, 198, hin4Ac.paper, hin4Ac.teal, 1.6, 10))
  p.push(hin4ATxt(245, 28, 'the 6-rung ladder, stamped on any frame', 12, hin4Ac.deep, 'middle', '700'))
  const rungs: Array<[string, string, string]> = [
    ['SOV', 'राम आम खाता है', 'canonical — neutral'],
    ['SVO', 'राम खाता है आम', 'marked — afterthought'],
    ['OSV', 'आम राम खाता है', 'marked — focus'],
    ['OVS', 'आम खाता है राम', 'marked — inverted'],
    ['VSO', 'खाता है राम आम', 'marked — poetic'],
    ['VOS', 'खाता है आम राम', 'marked — dramatic'],
  ]
  rungs.forEach((r, i) => {
    const y = 44 + i * 24
    const canon = i === 0
    p.push(hin4ARect(30, y - 11, 438, 22, canon ? hin4Ac.panel : (i % 2 === 0 ? hin4Ac.white : hin4Ac.panel2), canon ? hin4Ac.green : hin4Ac.amber, canon ? 2 : 1.4, 6))
    p.push(hin4ATxt(50, y + 4, r[0], 9.5, canon ? hin4Ac.deep : hin4Ac.amber, 'start', '700'))
    p.push(hin4ADev(210, y + 4, r[1], 12))
    p.push(hin4ATxt(330, y + 4, r[2], 8.5, hin4Ac.tealInk, 'start'))
  })
  p.push(hin4ATxt(245, 190, 'only SOV is neutral — every marked rung carries meaning', 9.5, hin4Ac.deep, 'middle', '600'))
  return hin4ASvg(490, 210, label, p.join(''))
}

const hin4ASol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4ARect(6, 6, 478, 158, hin4Ac.paper, hin4Ac.orange, 1.6, 10))
  p.push(hin4ATxt(245, 28, 'the translation craft: SVO to SOV, the verb lands last', 12, hin4Ac.deep, 'middle', '700'))
  p.push(hin4ARect(40, 42, 120, 30, hin4Ac.white, hin4Ac.orange, 1.8, 8))
  p.push(hin4ATxt(100, 62, 'Ram (S)', 10, hin4Ac.ink))
  p.push(hin4ARect(180, 42, 120, 30, hin4Ac.white, hin4Ac.orange, 1.8, 8))
  p.push(hin4ATxt(240, 62, 'eats (V)', 10, hin4Ac.ink))
  p.push(hin4ARect(320, 42, 118, 30, hin4Ac.white, hin4Ac.orange, 1.8, 8))
  p.push(hin4ATxt(379, 62, 'a mango (O)', 10, hin4Ac.ink))
  p.push(hin4AArrow(100, 74, 100, 96, hin4Ac.teal, 2))
  p.push(hin4AArrow(240, 74, 380, 96, hin4Ac.amber, 2))
  p.push(hin4AArrow(379, 74, 240, 96, hin4Ac.amber, 2))
  p.push(hin4ARect(40, 100, 120, 30, hin4Ac.panel, hin4Ac.green, 1.8, 8))
  p.push(hin4ADev(100, 120, 'राम', 13))
  p.push(hin4ARect(180, 100, 120, 30, hin4Ac.panel, hin4Ac.green, 1.8, 8))
  p.push(hin4ADev(240, 120, 'आम', 13))
  p.push(hin4ARect(320, 100, 118, 30, hin4Ac.panel, hin4Ac.green, 2.2, 8))
  p.push(hin4ADev(379, 120, 'खाता है', 13, hin4Ac.deep, '700'))
  p.push(hin4ATxt(245, 148, 'collect the verb last — keep the cluster intact', 10, hin4Ac.ink, 'middle', '600'))
  return hin4ASvg(490, 170, label, p.join(''))
}

export const lessonHin401: Lesson = {
  id: 'hin-sov-core-discipline',
  number: '4.1',
  title: 'The SOV Core\u2019s Discipline',
  concepts: [
    'the 3-slot SOV frame (राम आम खाता है)',
    'the verb-final anchor',
    'the 2-piece verb cluster: echo खाता first, aux है after',
    'the 6-permutation order ladder (1 canonical + 5 marked)',
    'the 2 honest exceptions: wh fronting + focus fronting (ही)',
    'the topic-comment split',
    'the English SVO to Hindi SOV translation craft',
  ],
  objectives: [
    'Parse any Hindi clause into its S, O and V slots and land the verb cluster last.',
    'Split the verb cluster into echo and aux, and keep the echo-aux order intact under negation and movement.',
    'Produce all 6 ladder rungs on any frame and read the pragmatic payload of each marked order.',
    'Apply the 2 honest exceptions — the fronted question word and focus fronting (with ही in place).',
    'Translate English SVO sentences into the SOV frame with the one honest rule: carry the verb to the end.',
  ],
  prerequisites: ['hin-conjunctive-participle'],
  sources: ['hin-ch04-ground'],
  blocks: [
    { kind: 'heading', text: 'The Sentence\u2019s Frame' },
    { kind: 'para', text: 'Chapter 3 opened the verb\u2019s engine room: six TAM engines, twenty-eight drilled rows, every ending computed rather than memorised. Chapter 4 turns to the craft that assembles those verbs into sentences — and the first law of that craft is the cheapest, deepest rule in the language: the verb goes last. English lines its clause up as subject–verb–object (SVO): Ram eats a mango. Hindi runs the opposite discipline — subject–object–verb (SOV): राम आम खाता है (rām ām khātā hai). The subject राम (rām) opens, the object आम (ām) waits in the middle, and the verb cluster खाता है (khātā hai) anchors the end. This lesson drills that anchor until it is reflex. It builds the 6-permutation order ladder on one frame (one canonical rung, five marked rungs, each with its own meaning), splits the verb cluster into its 2 pieces (echo first, aux after), prices the 2 honest exceptions (the fronted question word, and the fronted focus with the ही clamp), teaches the topic-comment split, and closes with the exam register — the translation craft that converts English SVO into Hindi SOV with one honest rule. Twelve drilled frames in all: six ladder, two wh, two focus, two topic-comment — and every one of them keeps the cluster intact.' },
    { kind: 'callout', tone: 'definition', title: 'The SOV order — the formal definition', text: 'A Hindi clause is said to be in SOV order when its subject (S), its object (O) and its verb (V) stand in that sequence, with the verb cluster occupying the clause-final slot: S + O + V. The canonical frame of this lesson is राम आम खाता है (rām ām khātā hai — Ram eats a mango). The verb cluster is a 2-piece unit: the echoed stem खाता (khātā) — the participle that echoes the subject\u2019s gender and number — followed by the auxiliary है (hai) — the tense-person carrier from the होना census of chapter 3. The aux never outranks the echo: in every legal line, echo precedes aux. Any arrangement other than S-O-V is a marked order — grammatical, meaningful, and never free. This lesson drills 12 frames on the one drill frame: the 6-permutation order ladder (1 canonical + 5 marked), the 2 wh lines (in-situ default + the fronting exception), the 2 focus lines (fronted object + ही in place) and the 2 topic-comment frames.' },
    { kind: 'para', text: 'Walk the frame word by word. राम (rām) is the subject — the doer of the eating, masculine singular. आम (ām) is the object — the thing eaten, also masculine singular, and here it needs no special marker: its slot between subject and verb is what tells the listener it is the eaten thing, not the eater. खाता है (khātā hai) is the verb cluster — and it is worth slowing down on, because it is 2 pieces wearing one job. The first piece, खाता (khātā), is chapter 3\u2019s imperfective echo: the -ता ending reads the subject\u2019s gender and number (masculine singular here; a feminine eater would echo खाती, khātī). The second piece, है (hai), is the auxiliary of होना (honā, to be): it reads the person and the tense (third person, present). The two pieces travel as one unit — echo first, aux after — and the aux never outranks the echo. Hold the anchor picture in mind: the clause is a hull, the subject and object are the cargo, and the verb cluster is the keel bolted to the stern. Whatever cargo moves — and later lessons of this chapter will move plenty — the keel stays last in the neutral line.' },
    { kind: 'figure', caption: 'The 3-slot SOV frame at one glance: the English SVO line remaps onto the Hindi slots, the verb cluster खाता है (khātā hai) anchors the end, and the cluster rides as one unit — echo first, aux after.', svg: hin4AFig1('The three slot SOV frame: the English SVO line remaps onto the Hindi slots Raam, aam, khaataa hai, with the verb cluster anchoring the end and the echo aux order intact') },
    { kind: 'heading', text: 'The Order Ladder: Six Permutations, One Frame' },
    { kind: 'para', text: 'Three slots can be arranged in 3! = 3 × 2 × 1 = 6 orders, and Hindi\u2019s grammar lets every one of them out of the gate. That fact startles learners raised on English, where moving the object before the verb is not a meaning but a crime. The honest description of Hindi is subtler and more beautiful: exactly one of the six orders is neutral — the SOV line, the order exams expect and newspapers print — and the other five are marked orders: grammatical lines that carry a pragmatic payload the neutral line cannot. The cleanest way to see this is to hold the vocabulary still and permute the order: one frame — राम (rām), आम (ām), खाता है (khātā hai) — drilled through all six arrangements. Because the words never change, the meaning shifts you hear are pure order effects. The ladder in the figure and the table below is the lesson\u2019s central exhibit, and the exercises return to it from six directions.' },
    { kind: 'para', text: 'Walk the ladder rung by rung. Rung 1, SOV — राम आम खाता है (rām ām khātā hai) — is canonical: no payload, no fuss, the default prose order. Rung 2, SVO — राम खाता है आम (rām khātā hai ām) — pushes the object after the verb: the afterthought, \u201che eats — a mango\u201d, the shape of spoken repair when the object arrives late to the speaker\u2019s mind. Rung 3, OSV — आम राम खाता है (ām rām khātā hai) — fronts the object as the focus: \u201cthe MANGO is what he eats\u201d, the answering order. Rung 4, OVS — आम खाता है राम (ām khātā hai rām) — lets the object lead while the verb answers before the eater is named: inverted narration, the shape of suspense. Rung 5, VSO — खाता है राम आम (khātā hai rām ām) — fronts the whole verb cluster: the poetic, inverted register of verse and folklore. Rung 6, VOS — खाता है आम राम (khātā hai ām rām) — verb first with the object riding as afterthought: the dramatic stage line. And notice what never changes: the cluster खाता है travels whole — echo खाता before aux है — in every single rung.' },
    { kind: 'figure', caption: 'The 6-permutation order ladder drilled on the one frame — the canonical SOV row highlighted, the 5 marked rungs labelled with their pragmatic payloads, and the cluster खाता है (khātā hai) intact in every row.', svg: hin4AFig2('The six permutation order ladder on one frame: SOV canonical highlighted, then the five marked rungs SVO, OSV, OVS, VSO and VOS with their pragmatic readings and IAST transliterations') },
    { kind: 'table', caption: 'The order ladder: 6 rungs on the one drill frame, with their pragmatic readings and registers.', head: ['order', 'the line', 'IAST', 'the reading', 'when you meet it'], rows: [
      ['SOV', 'राम आम खाता है', 'rām ām khātā hai', 'canonical — the verb anchors the end', 'neutral prose, exams, news'],
      ['SVO', 'राम खाता है आम', 'rām khātā hai ām', 'marked — the object rides after the verb', 'spoken afterthought'],
      ['OSV', 'आम राम खाता है', 'ām rām khātā hai', 'marked — the object fronts as the focus', 'answering what does Ram eat?'],
      ['OVS', 'आम खाता है राम', 'ām khātā hai rām', 'marked — the object leads, the verb answers', 'inverted narration'],
      ['VSO', 'खाता है राम आम', 'khātā hai rām ām', 'marked — the verb fronts: poetic register', 'verse, folklore, stage'],
      ['VOS', 'खाता है आम राम', 'khātā hai ām rām', 'marked — verb-first with the afterthought object', 'dramatic speech'],
    ] },
    { kind: 'heading', text: 'The Verb Cluster: Echo First, Aux After' },
    { kind: 'para', text: 'The verb cluster is the load-bearing unit of the whole lesson, so it deserves its own section. The cluster has exactly 2 pieces. Piece one is the echoed stem — खाता (khātā) in our frame — the imperfective participle stamped onto the root by chapter 3\u2019s habitual engine; its echo (ता/ती/ते) reads the subject\u2019s gender and number. Piece two is the auxiliary — है (hai) here — one of the four present aux endings (हूँ, है, हैं, हो) that read person. The two pieces obey a strict internal constitution: the echo always precedes the aux. You may permute S and O around the cluster, you may front the whole cluster (rungs 5 and 6), but you may never reorder the cluster\u2019s insides — खाता है (khātā hai), never है खाता (hai khātā); पढ़ती है (paṛhtī hai), never है पढ़ती (hai paṛhtī). The same constitution holds under negation: chapter 3\u2019s law slots नहीं (nahīṃ) before the echoed verb — राम आम नहीं खाता (rām ām nahīṃ khātā) — and the aux may even fall silent in the bare negative, but the echo-aux order is untouched. The cluster is the verb\u2019s indivisible pair: one unit, two jobs, one internal order.' },
    { kind: 'callout', tone: 'warn', title: 'The aux never outranks the echo — and the cluster never splits', text: 'The most common learner error with the cluster is importing the English be-order: writing राम है आम खाता (rām hai ām khātā) on the model of \u201cRam is eating a mango\u201d. The line is illegal in the neutral register because the aux है has outranked the echo खाता — the cluster\u2019s constitution is broken. The second error is splitting the cluster across the object: राम खाता आम है strands the aux after the object, tearing the 2-piece unit apart. The third is dropping the echo: राम आम है says nothing about eating at all — है alone is the copula \u201cis\u201d, a different verb entirely. The repair is always the same three steps: bind the cluster (echo + aux), slot the subject, slot the object, and let the cluster close the line — राम आम खाता है. Exam scripts mark every one of these errors wrong, and the marker\u2019s eye goes straight to the cluster\u2019s seam.' },
    { kind: 'figure', caption: 'The wh-fronting exception: कहाँ (kahāṃ) defaults to its in-situ slot between subject and verb, but may claim the front for sharpened focus — and the verb cluster जाते हैं (jāte haiṃ) stays intact either way.', svg: hin4AFig3('The wh fronting exception with two panels: the in-situ default aap kahaan jaate hain and the fronted focus kahaan jaate hain aap, the verb cluster intact in both') },
    { kind: 'para', text: 'The first honest exception is the question word. In the default line the wh word sits exactly where its answer would sit — the in-situ seat: आप कहाँ जाते हैं (āp kahāṃ jāte haiṃ — where do you go?), with कहाँ (kahāṃ) holding the place slot between subject and verb. But Hindi permits the question word to claim the front of the clause for sharpened focus: कहाँ जाते हैं आप (kahāṃ jāte haiṃ āp) — \u201cwhere is it that you go?\u201d. The fronted version is not a different question; it is the same question with the unknown promoted — the vocal equivalent of underlining. Two things stay constant across the move, and both matter for the exam register. First, the verb cluster जाते हैं (jāte haiṃ) travels whole: echo first, aux after, no re-inflection. Second, the rest of the clause does not rebuild itself around English question syntax — there is no do-support, no auxiliary inversion; Hindi simply slides one word and leaves the machine running. Lesson 4.2 owns the full wh family (क्या, कौन, कब and the rest); this lesson pins the structural point: the fronting exception exists, and it never touches the cluster.' },
    { kind: 'para', text: 'The second honest exception is emphasis. Take the neutral frame and front the object: आम राम खाता है (ām rām khātā hai). The line now answers a question the neutral line never poses — \u201cwhat does Ram eat?\u201d — and the fronted object is the focus: the mango, not the apple; the mango is what he eats. Nothing about the eating changed; the spotlight moved. Hindi has a second tool for the same job that moves nothing at all: the exclusive particle ही (hī), clamped after the word it spotlighted. राम ही आम खाता है (rām hī ām khātā hai) means \u201conly Ram eats the mango\u201d — the focus lands on the eater, in place, with the clause order untouched. Swap the clamp to the object — आम ही (ām hī) — and the exclusivity moves to the eaten: \u201conly the mango\u201d. So the focus toolkit has two instruments: fronting, which relocates the focus to the clause-front, and ही, which pins it where the word already stands. Both are marked, both are meaningful, and neither is grammar noise.' },
    { kind: 'heading', text: 'Topic and Comment: What the Clause Is About' },
    { kind: 'para', text: 'Under every order question sits a deeper division: the clause\u2019s two parts, topic and comment. The topic is what the sentence is about — the peg the rest hangs on; the comment is what the sentence says about that peg. Hindi\u2019s default split follows the SOV frame: the subject opens as topic (राम, rām — \u201cas for Ram\u201d), and the rest of the clause is the comment (आम खाता है, ām khātā hai — \u201c(he) eats a mango\u201d). Read that way, the canonical line is not merely S-O-V; it is topic-first, comment-after — and the verb-final anchor is the comment\u2019s closing seal. The split can be re-drawn. Front the object with a spoken pause and the object becomes the topic: आम, राम खाता है (ām, rām khātā hai) — \u201cas for the mango, Ram eats it\u201d. The comma is doing real grammar: with the pause, the fronted word is what the sentence is ABOUT (topicalisation); without the pause, it is what the sentence CONTRASTS (focus fronting, the exception above). Two frames, two readings, one front slot — the drilled topic-comment pair of this lesson.' },
    { kind: 'para', text: 'Now the lesson\u2019s thesis can be stated in one breath: Hindi\u2019s famous \u201cflexible word order\u201d is NOT free order. The ladder\u2019s six rungs are not six interchangeable costumes; each marked rung carries a payload — afterthought, focus, inversion, poetry, drama — and the neutral rung carries none. A listener hearing आम खाता है राम (ām khātā hai rām) does not think \u201cquirky order\u201d; they hear the object leading and the verb answering, the shape of suspense. A listener hearing खाता है राम आम (khātā hai rām ām) hears the register of recitation. The discipline this lesson installs is a two-step habit. Step one: default to SOV — the anchor order, the exam order, the order that carries no unintended payload. Step two: reach for a marked rung only when its payload is exactly the meaning you want. That habit is what \u201cflexibility\u201d actually means in Hindi: a meaning map, not a lottery. The exercises drill the map from six directions, and the exam corner shows the same map earning marks in the boards\u2019 reordering items.' },
    { kind: 'heading', text: 'The Exam Register: Boards, PSC and the Translation Craft' },
    { kind: 'para', text: 'The order craft earns its marks in three registers at once. In the CBSE Hindi Course A/B papers (code 002/085), the व्याकरण section runs वाक्य-क्रम items: jumbled words handed over with their विराम चिह्न (punctuation) and the instruction to rebuild the sentence — and the rebuild\u2019s marking key is exactly this lesson\u2019s law: bind the verb cluster, slot the subject, slot the object, land the cluster last. In the UPSC Civil Services compulsory Hindi paper and the state-PSC compulsory-Hindi register, the translation passages run English-to-Hindi every year, and every English SVO sentence is a miniature test of the SOV conversion: candidates who translate word-by-word in English order bleed the aux forward (राम है आम खाता) and lose the anchor mark; candidates who collect the verb last score. The register\u2019s comprehension side tests the same law in reverse: a marked order in a reading passage is a signal to decode — a fronted object is the passage telling you what it considers the focus.' },
    { kind: 'para', text: 'The translation craft compresses to one honest rule: English SVO to Hindi SOV — carry the verb to the end, keep the cluster intact. Work it on two sentences. \u201cI read a book\u201d: S = I (मैं, maiṃ), O = a book (किताब, kitāb), V = read (पढ़ता हूँ, paṛhtā hūṃ) → मैं किताब पढ़ता हूँ (maiṃ kitāb paṛhtā hūṃ). \u201cShe writes a letter\u201d: S = she (वह, vo), O = a letter (चिट्ठी, chiṭṭhī), V = writes (लिखती है, likhtī hai) → वह चिट्ठी लिखती है (vo chiṭṭhī likhtī hai). Notice what the rule did and did not do. It moved the verb across the object in both lines. It did not touch the cluster\u2019s insides — पढ़ता हूँ keeps echo then aux, लिखती है ditto — and it let the echo do the agreement work English does with endings (the -ता/-ती echo reads I vs she; the aux हूँ/है closes the person). One rule, applied twice, zero exceptions — that is the craft\u2019s whole surface.' },
    { kind: 'para', text: 'Three traps eat the marks. Trap one: verb placement by English habit — the verb lands where English puts it, mid-clause, and the Hindi line reads as broken. The fix is mechanical: after assembling any Hindi sentence, find the cluster; if it is not last (and no marked reading was intended), rebuild S-O-V. Trap two: unearned fronting — the learner, proud of the ladder, fronts objects everywhere and sprinkles unintended focus over neutral prose. The fix is the payload test: front only when the sentence genuinely answers \u201cwhat/who?\u201d with contrast. Trap three: the split cluster — नहीं (nahīṃ) or an adverb pushed between echo and aux, tearing the 2-piece unit. The fix is the seam check: echo and aux must stand adjacent, echo first, in every line you write. All three traps are caught by the same ten-second audit — find the cluster, test the seam, test the anchor — and the audit is the single cheapest habit this chapter can give an exam candidate.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Course A/B papers (code 002/085) score their व्याकरण section\u2019s वाक्य-क्रम (sentence reordering) items directly on this lesson\u2019s law — the cluster binds first, S and O slot around it, the anchor closes the line; a rebuilt sentence with the aux ahead of the echo scores zero regardless of vocabulary. The same section\u2019s translation items (English to Hindi) are the SOV conversion in miniature. The UPSC Civil Services compulsory Hindi paper: the translation passage\u2019s English SVO sentences are converted marks — the verb-final discipline is the difference between a literal word-string and a Hindi sentence. The state-PSC compulsory-Hindi registers drill the same conversion plus पद-क्रम items in the objective paper. The comprehension side (CBSE अपठित गद्यांश, UPSC passages) tests the marked orders silently: a fronted object in a passage flags the author\u2019s focus — decode it and the inference questions answer themselves. The 12 frames of this lesson are the answer key to that whole register.' },
    { kind: 'heading', text: 'The Meaning Map: Reading the Marked Orders' },
    { kind: 'para', text: 'Read the ladder as a meaning map and the chapter\u2019s architecture snaps into focus. The verb-final anchor is the map\u2019s coastline: everything inside the S-O-V frame is neutral water, safe for exams and print. The marked rungs are the currents — each flows one way and carries one cargo. SVO carries the afterthought cargo: it repairs spoken speech when the object arrives late. OSV and its sibling OVS carry focus and suspense: the fronted object is the answer to an implied question; the object-leading OVS line is the shape of story-telling. VSO and VOS carry register: recitation, verse, stage — the poet fronts the verb the way an orator raises a hand. The two honest exceptions are the map\u2019s sanctioned bridges: the wh word may cross to the front, and focus may be pinned in place with ही. Nothing else crosses. When you meet an order you did not expect in a passage, do not ask \u201cis this allowed?\u201d — ask \u201cwhich cargo is this line carrying?\u201d, because in Hindi every deviation is a delivery.' },
    { kind: 'para', text: 'Focus fronting deserves one more beat, because it is the marked rung the exams test most and the one learners most often half-understand. The fronted object in आम राम खाता है (ām rām khātā hai) is an ANSWER order: it replies to an implied \u201cwhat does Ram eat?\u201d and puts the reply\u2019s salient word first — the mango. The fronting does not emphasise the object in the vague everyday sense; it selects it as the informative piece of the clause, the piece the speaker wants heard as news. That is why the neutral line cannot carry the same payload: राम आम खाता है (rām ām khātā hai) answers nothing; it asserts. In dialogue the two lines genuinely differ: \u201cराम क्या खाता है? — आम राम खाता है\u201d (\u201cwhat does Ram eat? — the mango Ram eats\u201d) is natural, while answering with the neutral order sounds flat, as if the asker\u2019s question had not been heard. The front slot is the clause\u2019s news desk — and Hindi promotes to it exactly the constituent that carries the day\u2019s news.' },
    { kind: 'para', text: 'ही (hī) completes the toolkit by doing focus\u2019s job without focus\u2019s movement. Clamped immediately after a word, it makes that word the exhaustive focus of the clause — the member of a set for which the claim holds and beyond which it fails. राम ही आम खाता है (rām hī ām khātā hai): only Ram (not anyone else) eats the mango. आम ही राम खाता है (ām hī rām khātā hai): only the mango (not the apple) is what Ram eats. The clamp respects the cluster absolutely — ही attaches to nominals and never wedges between echo and aux; a line like खाता ही है (khātā hī hai) is illegal in the neutral register. Notice the elegant symmetry with fronting: fronting buys focus at the price of movement (the OSV rung), ही buys focus at the price of one particle (no movement at all). Spoken Hindi leans on ही constantly precisely because it is cheap; written prose uses both. For the exam register, know both tools and the payload test that separates them.' },
    { kind: 'figure', caption: 'The focus panel: the neutral line carries no focus; the fronted object आम (ām) is the focus — the mango, not the apple; and the ही clamp pins the exclusive focus on राम (rām) in place — only Ram eats the mango.', svg: hin4AFig4('The focus fronting and hii clamp panel with three rows: the neutral line, the focus fronted line aam Raam khaataa hai, and the hii clamped line Raam hii aam khaataa hai') },
    { kind: 'callout', tone: 'insight', title: 'Why the verb-final anchor is a gift, not a cage', text: 'The learner\u2019s first complaint about SOV is always processing: the verb — the word that interprets everything — arrives last, so the listener must hold राम (rām) and आम (ām) in mind before learning what either is doing. But flip the complaint and it becomes the system\u2019s design document. Because the anchor is FIXED, every other position becomes meaningful: Hindi can afford five marked rungs and two fronting exceptions precisely because the neutral order is never in doubt. English, whose verb position is contested (statements, questions and fronted adverbs all move it), must spend grammar — do-support, inversion — just to ask a question. Hindi spends nothing: the anchor holds, and meaning rides on top. The census bet of this book applies here too: the map (6 rungs + 2 exceptions + the topic-comment split) is closed and learnable in an afternoon; the illusion of \u201cfree order\u201d comes from hearing the rungs without knowing the map. Learn the map, and flexibility becomes a toolkit.' },
    { kind: 'callout', tone: 'historical', title: 'Where the SOV frame came from', text: 'The verb-final discipline is the oldest habit in the language\u2019s wardrobe. Old Indo-Aryan — Vedic and Classical Sanskrit — already leaned verb-final in its neutral prose order, while licensing a wide poetic range of frontings for metre and emphasis; the correlative sentences (यत्...तत्, yat...tat) that lesson 4.3 will meet are the same topic-first architecture in fuller dress. The Middle Indo-Aryan stages — Pali and the Prakrits — kept the lean as their case system wore down, because a language losing its endings must lean harder on fixed order to keep subjects and objects apart. Apabhraṃśa carried the lean into the modern vernaculars, and by the time Hindi\u2019s prose register stabilised, S-O-V was the unmarked shape of every sentence. The Persian courtly vocabulary that flooded in during the Delhi Sultanate centuries borrowed thousands of nouns — but Persian is itself SOV, so the contact reinforced the anchor rather than loosening it; Urdu, Hindi\u2019s twin, runs the same frame in a different script. The five marked rungs of this lesson\u2019s ladder are survivals of the older poetic range — trimmed, but never closed.' },
    { kind: 'formula', name: 'The SOV Law', latex: '\\text{Sentence} = \\text{Subject} + \\text{Object} + \\text{Verb}\\;(\\text{echo} + \\text{aux})', note: 'the verb cluster (echo first, aux after) anchors the clause-final slot; 5 marked rungs move S and O around it — SVO afterthought, OSV/OVS focus and inversion, VSO/VOS poetic and dramatic; the 2 honest exceptions front the question word (कहाँ जाते हैं आप) or the focus (आम राम खाता है), with ही clamping the focus in place (राम ही आम खाता है); the register closes at 6 + 2 + 2 + 2 = 12 drilled frames.' },
    { kind: 'derivation', title: 'The marked-order register: 6 + 2 + 2 + 2 = 12 drilled frames', statement: 'Derive the lesson\u2019s full register of drilled frames from the canonical frame and its tools: the 6-permutation ladder, the 2 wh lines, the 2 focus lines and the 2 topic-comment frames — and verify that the verb cluster stays intact in every frame.', steps: [
      { label: 'Fix the canonical frame', explanation: 'राम आम खाता है (rām ām khātā hai) — subject राम, object आम, verb cluster खाता है: 3 slots, the cluster final, echo खाता before aux है.' },
      { label: 'Count the permutations', explanation: '3 slots permute 3! = 6 ways; SOV is the 1 canonical rung, and the 5 marked rungs are SVO (afterthought), OSV (focus), OVS (inverted), VSO (poetic), VOS (dramatic) — the ladder drills all 6.' },
      { label: 'Add the wh exception', explanation: 'the question word may front: आप कहाँ जाते हैं (āp kahāṃ jāte haiṃ, in-situ default) and कहाँ जाते हैं आप (kahāṃ jāte haiṃ āp, fronted focus) — 2 lines.' },
      { label: 'Add the focus exception', explanation: 'आम राम खाता है (ām rām khātā hai — the fronted object is the focus) and राम ही आम खाता है (rām hī ām khātā hai — ही clamps the exclusive focus in place) — 2 lines.' },
      { label: 'Add the topic-comment frames', explanation: 'the default split (topic राम | comment आम खाता है) and the topicalised object (topic आम, | comment राम खाता है — the pause topicalises) — 2 frames.' },
      { label: 'Check the cluster everywhere', explanation: 'in all 12 frames the echo precedes the aux — खाता है, जाते हैं — the cluster never splits and the aux never outranks the echo.' },
      { label: 'Sum', explanation: '6 + 2 + 2 + 2 = 12 drilled frames — 6 ladder + 2 wh + 2 focus + 2 topic-comment.' },
    ], result: '6 + 2 + 2 + 2 = 12 drilled frames — the register this lesson holds the learner to, the cluster intact in every one.' },
    { kind: 'example', title: 'Read the whole order ladder on a second frame — सीता किताब पढ़ती है', steps: [
      'Fix the canonical: सीता किताब पढ़ती है (sītā kitāb paṛhtī hai — Sita reads a book): S सीता, O किताब, cluster पढ़ती है — the -ती echo reads the feminine subject.',
      'SVO marked: सीता पढ़ती है किताब (sītā paṛhtī hai kitāb) — the book rides in as an afterthought: she reads — a book.',
      'OSV marked: किताब सीता पढ़ती है (kitāb sītā paṛhtī hai) — the book fronts as focus: the BOOK is what she reads.',
      'VSO marked: पढ़ती है सीता किताब (paṛhtī hai sītā kitāb) — the verb fronts; the line reads like verse.',
      'Hence the ladder is a machine: swap the frame, the readings travel unchanged — 6 orders, 1 canonical, 5 marked.',
    ], answer: 'सीता किताब पढ़ती है (SOV canonical); सीता पढ़ती है किताब (SVO afterthought); किताब सीता पढ़ती है (OSV focus) — one ladder, stamped on a new frame.' },
    { kind: 'example', title: 'Translate two English SVO sentences into the SOV frame', steps: [
      'Take \u201cMohan eats an apple\u201d: collect the parts — S Mohan (मोहन), O an apple (सेब), V eats (खाता है).',
      'Reorder by the SOV law: verb last, cluster intact — मोहन सेब खाता है (mohan seb khātā hai).',
      'Take \u201cThe girl writes a letter\u201d: S the girl (लड़की), O a letter (चिट्ठी), V writes (लिखती है) → लड़की चिट्ठी लिखती है (laṛkī chiṭṭhī likhtī hai).',
      'Check the cluster in each: खाता है and लिखती है — echo first, aux after; the English endings vanish into the Hindi echo.',
      'Hence one honest rule: English SVO to Hindi SOV — carry the verb to the end, keep the cluster intact.',
    ], answer: 'मोहन सेब खाता है; लड़की चिट्ठी लिखती है — the verb lands last, the echo-aux order intact.' },
    { kind: 'heading', text: 'The Terms of the Order Craft' },
    { kind: 'terms', items: [
      { term: 'SOV order', def: 'the subject-object-verb frame: राम आम खाता है (rām ām khātā hai) — S first, O next, the verb cluster last. Hindi\u2019s canonical clause shape and the exam register\u2019s default.' },
      { term: 'the verb-final anchor', def: 'the discipline that the verb cluster lands clause-finally in the neutral order; every other position in the clause is defined against this anchor, which is why each deviation carries meaning.' },
      { term: 'the verb cluster (echo + aux)', def: 'the 2-piece verb: the echoed stem खाता (khātā) reads gender and number, the aux है (hai) reads person and tense; the echo always precedes the aux, and the pair never splits.' },
      { term: 'the order ladder', def: 'the 6 permutations of the 3 slots — SOV canonical plus the 5 marked rungs SVO, OSV, OVS, VSO and VOS — drilled on one frame so the meaning shifts are pure order effects.' },
      { term: 'marked order', def: 'any non-canonical arrangement; not an error but a signal — afterthought (SVO), focus (OSV), inversion (OVS), poetry (VSO), drama (VOS). Free-looking order is never free.' },
      { term: 'wh in-situ / fronting', def: 'the question word\u2019s two seats: it defaults to its own slot (आप कहाँ जाते हैं, āp kahāṃ jāte haiṃ) but may front for sharpened focus (कहाँ जाते हैं आप, kahāṃ jāte haiṃ āp) — the first honest exception.' },
      { term: 'focus fronting', def: 'moving a constituent to the front to make it the clause\u2019s news: आम राम खाता है (ām rām khātā hai) — the mango (not the apple) is what Ram eats. The second honest exception.' },
      { term: 'ही (hī)', def: 'the exclusive focus particle that clamps focus IN place: राम ही आम खाता है (rām hī ām khātā hai) — only Ram eats the mango. Fronting moves the focus to the front; ही does the same job without moving anything.' },
      { term: 'topic-comment split', def: 'the clause\u2019s two parts: the topic (what we are talking about — default: the subject राम) first, the comment (what we say about it — आम खाता है) after; a fronted object with a pause (आम, राम खाता है) topicalises the object.' },
    ] },
    { kind: 'quiz', title: 'The SOV Core Check', items: [
      {
        q: 'In the frame राम आम खाता है (rām ām khātā hai), what does the SOV law fix in place?',
        options: ['the three slots: subject first, object next, the verb cluster last', 'the politeness register of the aux', 'the subject\u2019s gender and the object\u2019s number', 'the position of the question word कहाँ', 'the tense marker ग inside the verb'],
        answer: 0,
        explain: 'The SOV law fixes the ORDER of the three slots: S राम first, O आम next, and the verb cluster खाता है anchoring the end. Gender and number ride the echo (a separate system from order), politeness rides the imperative\u2019s rungs of chapter 3, and the question word\u2019s seat is exactly one of the honest exceptions this lesson prices — not part of the canonical frame. The ग marker is the future\u2019s promise, a chapter 3 census fact.',
      },
      {
        q: 'How many orders does the 3-slot ladder drill, and how many of them are canonical?',
        options: ['3 orders, 1 canonical', '6 orders — exactly 1 canonical (SOV), 5 marked', '5 orders, 1 canonical', '6 orders, 2 canonical — SOV and SVO', '4 orders, 2 canonical'],
        answer: 1,
        explain: 'Three slots permute 3! = 6 ways, and the ladder drills all six: SOV canonical plus the 5 marked rungs SVO, OSV, OVS, VSO and VOS. Exactly one rung is neutral — SOV. Two canonicals would collapse the marked/canonical distinction the whole ladder is built on, and 5 orders would drop one permutation the ladder deliberately drills.',
      },
      {
        q: 'आम राम खाता है (ām rām khātā hai) — what does the fronted object do?',
        options: ['it turns the sentence into a yes-no question', 'it marks the object as the focus — the mango, not something else', 'it moves the aux ahead of the echo', 'it changes the tense to the future', 'it is ungrammatical — Hindi allows only SOV'],
        answer: 1,
        explain: 'The fronted object is the FOCUS: the sentence answers \u201cwhat does Ram eat?\u201d — the mango, not the apple. The cluster खाता है keeps echo-then-aux order (moving the aux ahead of the echo violates the cluster law), no question machinery is involved (the yes-no routes belong to the क्या engine of lesson 4.2), the tense is untouched, and the line is fully grammatical — a marked order, not an error.',
      },
      {
        q: 'Which pair lists the two honest exceptions to the verb-final default?',
        options: ['the नहीं slot and the मत prohibitive', 'the past tense and the future tense', 'the topic-comment split and the politeness rungs', 'the fronted question word (कहाँ जाते हैं आप) and the fronted focus (आम राम खाता है, or ही in place)', 'the feminine echo and the plural echo'],
        answer: 3,
        explain: 'The two honest exceptions are both FRONTING moves: the question word may front for sharpened focus (कहाँ जाते हैं आप), and an emphatic constituent may front (आम राम खाता है) — with ही doing the same focus job in place (राम ही आम खाता है). Tense and echo are morphological systems, the topic-comment split is the clause\u2019s two parts rather than an order exception, and the negation engines belong to lesson 4.2\u2019s register.',
      },
      {
        q: 'राम ही आम खाता है (rām hī ām khātā hai) — what does ही do?',
        options: ['it negates the verb', 'it fronts the object to the start of the clause', 'it makes the sentence poetic', 'it moves the aux after the object', 'it marks the exclusive focus in place — only Ram eats the mango'],
        answer: 4,
        explain: 'ही is the exclusive focus particle: it clamps the focus onto the word it follows without moving anything — राम ही means \u201cRam alone / only Ram\u201d. It is not a negator (that is नहीं\u2019s job), it moves nothing (the object आम stays in its slot — this is not fronting), and it leaves the cluster खाता है untouched. Fronting and ही are two tools for one job: focus.',
      },
    ] },
    { kind: 'exercises', title: 'The Order Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Name the three slots of राम आम खाता है (rām ām khātā hai) in order, and state which slot holds the verb cluster.',
          solution: [
            'Split the line word by word: राम (rām) — the doer; आम (ām) — the thing eaten; खाता है (khātā hai) — the verb cluster.',
            'Map the slots: राम = S (subject), आम = O (object), खाता है = V (verb cluster).',
            'Note the cluster: 2 pieces — the echo खाता followed by the aux है.',
            'Check the anchor: the verb cluster occupies the final slot — the SOV law\u2019s signature.',
            'Hence S + O + V, with the verb cluster last: the canonical frame.',
          ],
          answer: 'S राम — O आम — V खाता है; the verb cluster anchors the final slot.',
        },
        {
          q: 'Split the cluster खाता है into its two pieces and say what each piece reads.',
          solution: [
            'Take the cluster apart: piece 1 = खाता (khātā), piece 2 = है (hai).',
            'Read piece 1: the echo — chapter 3\u2019s imperfective stamp; it reads the subject\u2019s gender and number (masculine singular here).',
            'Read piece 2: the aux of होना — it reads the person and the tense (third person, present).',
            'Check the order: the echo precedes the aux — the aux never outranks the echo.',
            'Hence one cluster, two jobs: echo = gender/number, aux = person/tense.',
          ],
          answer: 'echo खाता (gender + number) first; aux है (person + tense) after.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Build the SOV frame for \u201cSita reads a book\u201d and mark its three slots.',
          solution: [
            'Collect the parts: S = Sita (सीता), O = a book (किताब), V = reads (पढ़ती है).',
            'Apply the SOV law: S first, O next, the verb cluster last.',
            'Assemble: सीता किताब पढ़ती है (sītā kitāb paṛhtī hai).',
            'Check the cluster: the echo पढ़ती carries the feminine -ती for Sita; the aux है closes it.',
            'Hence the frame transfers: swap the words, keep the discipline — the verb still lands last.',
          ],
          answer: 'सीता किताब पढ़ती है — S सीता, O किताब, V पढ़ती है (cluster last).',
          figures: [{ caption: 'The 2-piece verb cluster: echo first, aux after — the unit every frame keeps intact.', svg: hin4ASol1('Solution figure of the two piece verb cluster showing the echo khaataa reading gender and number followed by the aux hai reading person and tense') }],
        },
        {
          q: 'Rearrange राम आम खाता है into the SVO afterthought order and state what the reading becomes.',
          solution: [
            'Read the canonical: राम आम खाता है — S, O, V.',
            'Apply the SVO rung: the object rides after the verb cluster.',
            'Assemble: राम खाता है आम (rām khātā hai ām).',
            'Read the payload: an afterthought — \u201che eats — a mango\u201d; the object lands as a rider.',
            'Hence the words are identical, the order is not: the rung, not the vocabulary, carries the meaning.',
          ],
          answer: 'राम खाता है आम — the object becomes an afterthought rider after the cluster.',
        },
        {
          q: 'Negate the frame with chapter 3\u2019s law and confirm the cluster stays intact.',
          solution: [
            'Take chapter 3\u2019s law: नहीं slots before the echoed verb.',
            'Locate the echo in the cluster: खाता (the echo) precedes the aux है.',
            'Insert: राम आम नहीं खाता (rām ām nahīṃ khātā) — the aux may fall silent in the bare negative.',
            'Check the cluster: नहीं stands before the echo, never inside the cluster.',
            'Hence negation costs one word and never splits the cluster.',
          ],
          answer: 'राम आम नहीं खाता — नहीं before the echo; the cluster खाता (+ है) intact.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Produce the OSV and OVS rungs of the ladder on the drill frame and give each one\u2019s pragmatic reading.',
          solution: [
            'Take the OSV rung: front the object — आम राम खाता है (ām rām khātā hai).',
            'Read OSV: the fronted object is the focus — the MANGO is what he eats, not the apple.',
            'Take the OVS rung: the object leads, the verb answers — आम खाता है राम (ām khātā hai rām).',
            'Read OVS: inverted narration — the eater arrives late, the verb lands mid-line.',
            'Hence two frontings, two payloads: focus fronting vs inverted focus — both keep the cluster intact.',
          ],
          answer: 'OSV आम राम खाता है (focus on the mango); OVS आम खाता है राम (inverted — object leads).',
          figures: [{ caption: 'The 6-rung ladder compact: 1 canonical SOV + 5 marked rungs, every cluster intact.', svg: hin4ASol2('Solution figure of the six rung order ladder compact: SOV canonical highlighted then SVO OSV OVS VSO VOS marked rungs with their readings') }],
        },
        {
          q: 'Produce the VSO and VOS rungs and name the register each rides.',
          solution: [
            'Take the VSO rung: front the whole cluster — खाता है राम आम (khātā hai rām ām).',
            'Read VSO: the verb fronts — the poetic, inverted register of verse and folklore.',
            'Take the VOS rung: verb first, object next, subject last — खाता है आम राम (khātā hai ām rām).',
            'Read VOS: the dramatic verb-first line with the afterthought object.',
            'Hence the cluster itself may claim the front — but it travels whole: echo खाता still precedes aux है.',
          ],
          answer: 'VSO खाता है राम आम (poetic); VOS खाता है आम राम (dramatic afterthought).',
        },
        {
          q: 'The question is \u201cwhere do you go?\u201d — state the default seat of कहाँ (kahāṃ) in आप कहाँ जाते हैं and build the fronted variant.',
          solution: [
            'Read the default: कहाँ sits in its slot between subject and verb — the in-situ seat.',
            'Line: आप कहाँ जाते हैं (āp kahāṃ jāte haiṃ) — where do you go?',
            'Build the exception: front the question word — कहाँ जाते हैं आप (kahāṃ jāte haiṃ āp).',
            'Check the cluster: जाते हैं travels whole — echo first, aux after.',
            'Hence the fronted wh sharpens the focus; the default in-situ remains the neutral route.',
          ],
          answer: 'in-situ आप कहाँ जाते हैं; fronted कहाँ जाते हैं आप — cluster intact both ways.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Contrast आम राम खाता है with राम ही आम खाता है: what does each foreground, and by which tool?',
          solution: [
            'Read line 1: आम राम खाता है — the object fronts; the focus moves to the front of the clause.',
            'Payload: \u201cthe mango (not the apple) is what Ram eats\u201d.',
            'Read line 2: राम ही आम खाता है — ही clamps the focus onto राम in place; nothing moves.',
            'Payload: \u201conly Ram eats the mango\u201d — exclusivity on the eater, not the eaten.',
            'Hence two tools, one job: fronting relocates the focus; ही pins it where the word already stands.',
          ],
          answer: 'fronting focuses the object (the mango); ही focuses the subject in place (only Ram).',
        },
        {
          q: 'Translate into the SOV frame: \u201cThe girl writes a letter\u201d, and name the slot the verb lands in.',
          solution: [
            'Collect the parts: S = the girl (लड़की), O = a letter (चिट्ठी), V = writes (लिखती है).',
            'Apply the SOV law: carry the verb to the end, keep the cluster intact.',
            'Assemble: लड़की चिट्ठी लिखती है (laṛkī chiṭṭhī likhtī hai).',
            'Check: the echo लिखती reads the feminine subject; the aux है closes the cluster.',
            'Hence the English SVO order is rebuilt as Hindi SOV — the verb lands in the final slot.',
          ],
          answer: 'लड़की चिट्ठी लिखती है — the verb cluster lands last.',
          figures: [{ caption: 'The SVO to SOV converter: English slots remapped, the verb collected last.', svg: hin4ASol3('Solution figure of the SVO to SOV translation converter showing English slots Ram eats a mango remapping onto Hindi slots Raam aam khaataa hai with the verb collected last') }],
        },
        {
          q: 'An exam item hands you the jumbled words खाता / आम / राम / है — rebuild the canonical sentence and justify the verb-final anchor.',
          solution: [
            'Sort the pieces: two nominals (राम, आम) and the 2-piece cluster (खाता, है).',
            'Bind the cluster first: खाता + है = खाता है — echo before aux, never separated.',
            'Apply the SOV law: S राम, O आम, cluster last.',
            'Assemble: राम आम खाता है (rām ām khātā hai).',
            'Hence the marking key: any order that strands the aux or fronts the verb without a marked reading loses the anchor point.',
          ],
          answer: 'राम आम खाता है — cluster bound first, then S + O + V.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Prove from primitives that all 6 permutations keep the verb cluster intact: list every rung and mark the cluster in each.',
          solution: [
            'Generate the permutations: 3 slots give 3! = 6 orderings.',
            'SOV: राम | आम | खाता है — cluster final.',
            'SVO: राम | खाता है | आम and OSV: आम | राम | खाता है — the cluster travels as one unit.',
            'OVS: आम | खाता है | राम — the cluster sits mid-line, still whole.',
            'VSO: खाता है | राम | आम and VOS: खाता है | आम | राम — the whole cluster fronts; echo still precedes aux.',
            'Hence the proof: in all 6 lines the sequence खाता है stands contiguous — the cluster never splits.',
          ],
          answer: 'All 6 rungs keep खाता है contiguous — echo before aux everywhere.',
          figures: [{ caption: 'The ladder compact — the cluster marked intact on every rung.', svg: hin4ASol2('Solution figure of the compact six rung ladder used to verify the verb cluster stays intact on every rung SOV through VOS') }],
        },
        {
          q: 'A learner writes राम है आम खाता — diagnose the error, name the violated law, and repair the sentence.',
          solution: [
            'Read the learner\u2019s line: the aux है stands ahead of the echo खाता — and the object is stranded mid-line.',
            'Diagnose: English be-order bleed — the learner copied \u201cis\u201d into the Hindi cluster\u2019s front.',
            'Name the law: the aux never outranks the echo — the cluster is echo first, aux after.',
            'Repair: rebuild S + O + cluster — राम आम खाता है (rām ām khātā hai).',
            'Hence the repair restores the anchor: the cluster closes the clause, echo leading.',
          ],
          answer: 'राम आम खाता है — the aux was outranking the echo; the cluster order is echo first, aux after.',
          figures: [{ caption: 'The cluster machine: echo खाता first, aux है after — the repair\u2019s target shape.', svg: hin4ASol1('Solution figure of the cluster machine used to repair the learner line: the echo khaataa precedes the aux hai, one cluster never split') }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Audit the paragraph: मोहन सेब खाता है। सेब मोहन खाता है। कहाँ जाते हैं मोहन? — name each order and its pragmatic payload.',
          solution: [
            'Sentence 1: मोहन सेब खाता है (mohan seb khātā hai) — SOV canonical; the neutral register, no marked payload.',
            'Sentence 2: सेब मोहन खाता है (seb mohan khātā hai) — OSV focus fronting; the apple is the focus (that apple, not something else).',
            'Sentence 3: कहाँ जाते हैं मोहन? (kahāṃ jāte haiṃ mohan?) — the fronted question word; the honest exception sharpening the wh focus.',
            'Check every cluster: खाता है and जाते हैं — echo before aux in all three.',
            'Hence the audit reads orders as meaning: neutral, focus, wh-focus — not free variation.',
          ],
          answer: '1 SOV canonical; 2 OSV focus; 3 fronted wh — every cluster intact.',
        },
        {
          q: 'Derive the lesson\u2019s full 12-frame register on the drill frame: 6 ladder + 2 wh + 2 focus + 2 topic-comment — and show the arithmetic.',
          solution: [
            'Count the ladder: 6 permutations drilled on राम आम खाता है — 1 canonical + 5 marked.',
            'Count the wh lines: आप कहाँ जाते हैं (in-situ) + कहाँ जाते हैं आप (fronted) = 2.',
            'Count the focus lines: आम राम खाता है (fronted focus) + राम ही आम खाता है (ही in place) = 2.',
            'Count the topic-comment frames: the default split (topic राम | comment आम खाता है) + the topicalised object (topic आम, | comment राम खाता है) = 2.',
            'Check the cluster: intact in all 12 — echo before aux, no exceptions.',
            'Hence 6 + 2 + 2 + 2 = 12 drilled frames — the register this lesson holds.',
          ],
          answer: '6 ladder + 2 wh + 2 focus + 2 topic-comment = 12 frames; the cluster intact throughout.',
          figures: [{ caption: 'The ladder\u2019s 6 rungs — the register\u2019s spine, from which the 2+2+2 exception frames hang.', svg: hin4ASol2('Solution figure of the ladder spine: six rungs SOV through VOS from which the wh focus and topic comment exception frames hang to complete the twelve frame register') }],
        },
      ] },
    ] },
  ],
}
