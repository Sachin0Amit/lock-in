import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 4 "The Sentence's Craft" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 35, 2026-12-19 — the ALL-SUBJECTS rotation slot
 * 5: languages, the hindi book's fourth exam-gap chapter; the
 * whole chapter as a four-lesson swarm per RUN_PROTOCOL STEP 4).
 *
 * The four lessons: 4.1 'The SOV Core's Discipline' (hin-sov-core-discipline —
 * the 6-permutation order ladder with 1 canonical + 5 marked orders, the
 * 2-piece verb cluster, the 2 honest exceptions (the wh fronting, the focus
 * fronting + hi), the topic-comment frame, 12 drilled frames, key [2,4,0,0,3]);
 * 4.2 'The Negation and the Interrogation' (hin-negation-interrogation —
 * the 3-negator census nahiiN/na/mat, the 3 politeness rungs of mat, the
 * 2 yes-no routes, the 8-member wh family in-situ, the hai-naa tag, 22
 * frames, key [1,3,3,0,4]); 4.3 'The Relative-Correlative Engine'
 * (hin-relative-correlative-engine — the 6 pairs, 12 drilled frames (2 per
 * pair), the 2 live orders, the Sanskrit yatra...tatra inheritance, 20
 * items, key [4,1,0,2,2]); 4.4 'The Complex Sentence's Craft'
 * (hin-complex-sentence-craft — the kii complement, the embedded in-situ
 * question, the 3 infinitive routes, the 4 coordinators, the 3-rung ladder,
 * 14 frames, key [0,3,1,1,4]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch04-wip/pin_check_hin401.py
 * (70/70 GREEN before any prose) pins every number the chapter prints
 * and the four quiz keys as pairwise distinct and library-fresh against
 * the live all-book census (the hin ch.1-3 keys excluded). Engine law
 * held: verify-first, all four engines green before assembly. The
 * assembler keeps each seat's prefixed helpers (hin4A..hin4D); the
 * shipped lesson objects are byte-pass-through from the parts.
 */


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


/**
 * hindi — chapter 4 — lesson 4.2 "The Negation and the Interrogation"
 * (SEAT B of the hindi-ch04 authoring swarm; task 5-B).
 *
 * The lesson carries the sentence\u2019s two handbrakes, pinned at 22 drilled
 * frames: the 3-negator census (नहीं the workhorse — ch.3\u2019s slot law
 * reused, 3 drills वह नहीं आएगा / मैं नहीं जाता / हम नहीं सोएँगे; न the
 * literary negative with the emphatic न...न pair, 2 drills वह न आएगा, न
 * लिखेगा / न सूरज न छाँह; मत the prohibitive on the 3 politeness rungs मत जा
 * / मत जाओ / मत जाइए); the double-negative honesty (standard Hindi never
 * reinforces — the one doubled form is the polite refusal echo नहीं नहीं);
 * the 2 yes-no routes (क्या fronting क्या वह आएगा? + intonation-only वह
 * आएगा?); the 8-member wh family (क्या/कौन/कहाँ/कब/कैसे/कितना/क्यों/
 * कौन-सा) holding IN SITU (3 drills वह कब आएगा? / आप कहाँ रहते हैं? /
 * उसने क्या खाया?); the है ना clamp: 3+2+3+2+8+3+1 = 22 frames.
 *
 * Prefix law: every helper and figure function carries the hin4B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin4Bc = {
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
const hin4Bf = 'system-ui, sans-serif'
const hin4Br = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin4B SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin4BTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin4Bc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin4Br(x)}" y="${hin4Br(y)}" font-family="${hin4Bf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin4BDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin4Bc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin4Br(x)}" y="${hin4Br(y)}" font-family="${hin4Bf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin4BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Bc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin4Br(x1)}" y1="${hin4Br(y1)}" x2="${hin4Br(x2)}" y2="${hin4Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin4BRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin4Br(x)}" y="${hin4Br(y)}" width="${hin4Br(w)}" height="${hin4Br(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin4BArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin4Br(x)},${hin4Br(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin4BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin4Bc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin4BLine(x1, y1, x2, y2, color, w, dash) + hin4BArrowHead(x2, y2, a, color)
}

const hin4BPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin4Bc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin4BRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin4BTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin4BBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin4Br(cx)}" cy="${hin4Br(cy)}" r="9.5" fill="${hin4Bc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin4Br(cx)}" y="${hin4Br(cy + 4)}" font-family="${hin4Bf}" font-size="11" fill="${hin4Bc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the negator census wheel: 3 sectors nahiiN / na / mat */
const hin4BFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 688, 400, hin4Bc.paper, hin4Bc.green, 1.6, 12))
  p.push(hin4BTxt(350, 32, 'the negator census: 3 negators, 8 drilled frames', 13.5, hin4Bc.deep, 'middle', '700'))
  const negs: Array<[string, string, string, string, string, string, string]> = [
    ['1', 'the workhorse', 'नहीं', 'nahiiN', 'slots before the echoed verb', 'ch.3\u2019s placement law reused', '3 drilled frames'],
    ['2', 'the literary negative', 'न', 'na', 'the emphatic na...na pair', 'neither...nor energy', '2 drilled frames'],
    ['3', 'the prohibitive', 'मत', 'mat', 'imperatives only, 3 rungs', 'मत जा / जाओ / जाइए', '3 drilled frames'],
  ]
  const cols = [hin4Bc.green, hin4Bc.orange, hin4Bc.red]
  negs.forEach((n, i) => {
    const x = 34 + i * 218
    p.push(hin4BRect(x, 50, 202, 170, i === 1 ? hin4Bc.panel : hin4Bc.white, cols[i]!, 2, 10))
    p.push(hin4BBadge(x + 24, 76, n[0], cols[i]!))
    p.push(hin4BTxt(x + 42, 80, n[1], 12, hin4Bc.ink, 'start', '700'))
    p.push(hin4BDev(x + 101, 122, n[2], 22))
    p.push(hin4BTxt(x + 101, 142, n[3], 10, hin4Bc.tealInk))
    p.push(hin4BTxt(x + 101, 162, n[4], 9.5, hin4Bc.ink))
    p.push(hin4BTxt(x + 101, 178, n[5], 9, hin4Bc.tealInk))
    p.push(hin4BTxt(x + 101, 204, n[6], 10.5, cols[i]!, 'middle', '700'))
  })
  p.push(hin4BRect(34, 238, 634, 76, hin4Bc.panel, hin4Bc.sep, 1.8, 8))
  p.push(hin4BTxt(350, 262, 'the honesty clause: standard Hindi never reinforces — one negator per clause', 11.5, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BDev(150, 296, 'नहीं नहीं', 15, hin4Bc.red))
  p.push(hin4BTxt(240, 290, '(nahiiN nahiiN) — the ONE doubled form: the polite refusal echo,', 9.5, hin4Bc.ink, 'start'))
  p.push(hin4BTxt(240, 306, 'a discourse move, not a grammar rule', 9.5, hin4Bc.tealInk, 'start'))
  p.push(hin4BRect(34, 328, 634, 58, hin4Bc.panel2, hin4Bc.sep, 1.8, 8))
  p.push(hin4BTxt(350, 352, '3 + 2 + 3 = 8 negation frames — the interrogation adds 14 more', 11.5, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BTxt(350, 372, '2 yes-no routes + 8 wh members + 3 in-situ drills + 1 tag = 14; 8 + 14 = 22 frames total', 9.5, hin4Bc.tealInk))
  return hin4BSvg(700, 412, label, p.join(''))
}

/* F2 — the nahiiN slot line: before the echoed verb, agreement intact */
const hin4BFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 688, 300, hin4Bc.paper, hin4Bc.green, 1.6, 12))
  p.push(hin4BTxt(350, 32, 'the negation law: नहीं slides before the echoed verb, the echo stays', 13.5, hin4Bc.deep, 'middle', '700'))
  const lines: Array<[string, string, string, string]> = [
    ['वह आएगा', 'he will come', 'वह नहीं आएगा', '(he will not come)'],
    ['मैं जाता हूँ', 'I go', 'मैं नहीं जाता', '(the aux हूँ drops)'],
    ['हम सोएँगे', 'we will sleep', 'हम नहीं सोएँगे', '(we will not sleep)'],
  ]
  lines.forEach((l, i) => {
    const y = 56 + i * 62
    p.push(hin4BRect(30, y, 300, 50, hin4Bc.white, hin4Bc.amber, 1.8, 8))
    p.push(hin4BDev(100, y + 30, l[0], 16))
    p.push(hin4BTxt(250, y + 30, l[1], 9.5, hin4Bc.tealInk, 'start'))
    p.push(hin4BArrow(336, y + 25, 378, y + 25, hin4Bc.green, 2.4))
    p.push(hin4BRect(384, y, 280, 50, hin4Bc.panel, hin4Bc.red, 1.8, 8))
    p.push(hin4BDev(452, y + 30, l[2], 14.5))
    p.push(hin4BTxt(560, y + 30, l[3], 8.5, hin4Bc.tealInk, 'start'))
    p.push(hin4BTxt(524, y - 6, 'नहीं lands BEFORE the echoed verb — the echo never moves', 9.5, hin4Bc.red))
  })
  p.push(hin4BRect(30, 248, 634, 40, hin4Bc.panel, hin4Bc.sep, 1.8, 8))
  p.push(hin4BTxt(350, 266, 'subject → नहीं → echoed verb: one fixed slot, zero re-conjugation', 11.5, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BTxt(350, 281, 'the negative costs you one word, never a new ending', 9.5, hin4Bc.tealInk))
  return hin4BSvg(700, 312, label, p.join(''))
}

/* F3 — the mat politeness ladder: 3 rungs on ch.3's tu-tum-aap chassis */
const hin4BFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 688, 378, hin4Bc.paper, hin4Bc.green, 1.6, 12))
  p.push(hin4BTxt(350, 32, 'the मत ladder: one prohibitive, three politeness rungs', 13.5, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BLine(200, 64, 200, 300, hin4Bc.green, 2.5))
  p.push(hin4BLine(340, 64, 340, 300, hin4Bc.green, 2.5))
  const rungs: Array<[number, string]> = [[90, 'मत जाइए'], [180, 'मत जाओ'], [270, 'मत जा']]
  rungs.forEach((r) => {
    p.push(hin4BRect(192, r[0] - 14, 156, 28, hin4Bc.white, hin4Bc.green, 2, 14))
    p.push(hin4BDev(270, r[0] + 6, r[1], 16))
  })
  p.push(hin4BArrow(160, 290, 160, 84, hin4Bc.orange, 2.4))
  p.push(hin4BTxt(160, 58, 'politeness rises', 10, hin4Bc.orange, 'middle', '700'))
  const notes: Array<[number, string, string, string]> = [
    [64, 'mat jaiye — the aap rung', 'formal: elders, strangers, the exam register', 'the -iye tail carries the humility'],
    [154, 'mat jaao — the tum rung', 'familiar: siblings, classmates, friends', 'the -o rung from ch.3\u2019s future ladder'],
    [244, 'mat jaa — the tu rung', 'intimate: children, close friends', 'the bare stem, the bluntest stop'],
  ]
  notes.forEach((n) => {
    p.push(hin4BRect(380, n[0], 288, 68, n[0] === 64 ? hin4Bc.panel : hin4Bc.white, hin4Bc.sep, 1.8, 8))
    p.push(hin4BTxt(524, n[0] + 20, n[1], 11, hin4Bc.deep, 'middle', '700'))
    p.push(hin4BTxt(524, n[0] + 42, n[2], 9.5, hin4Bc.ink))
    p.push(hin4BTxt(524, n[0] + 60, n[3], 9, hin4Bc.tealInk))
  })
  p.push(hin4BRect(30, 324, 634, 36, hin4Bc.panel, hin4Bc.sep, 1.8, 8))
  p.push(hin4BTxt(350, 342, 'मत precedes the imperative verb; the verb wears the rung\u2019s ending', 11, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BTxt(350, 356, 'one prohibitive, three dresses — the ch.3 ladder reused', 9, hin4Bc.tealInk))
  return hin4BSvg(700, 390, label, p.join(''))
}

/* F4 — the wh family panel: 8 members, in-situ arrows, the hai naa clamp */
const hin4BFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 688, 418, hin4Bc.paper, hin4Bc.green, 1.6, 12))
  p.push(hin4BTxt(350, 30, 'the wh family: 8 members, all IN SITU — the honest Hindi surprise', 13.5, hin4Bc.deep, 'middle', '700'))
  const chips: Array<[string, string]> = [
    ['क्या', 'kyaa — what'], ['कौन', 'kaun — who'], ['कहाँ', 'kahaan — where'], ['कब', 'kab — when'],
    ['कैसे', 'kaise — how'], ['कितना', 'kitnaa — how much'], ['क्यों', 'kyoN — why'], ['कौन-सा', 'kaun-saa — which'],
  ]
  const chipCols = [hin4Bc.green, hin4Bc.amber, hin4Bc.teal, hin4Bc.orange]
  chips.forEach((c, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 30 + col * 162
    const y = 44 + row * 62
    p.push(hin4BRect(x, y, 156, 54, row === 0 ? hin4Bc.white : hin4Bc.panel2, chipCols[col]!, 2, 10))
    p.push(hin4BDev(x + 78, y + 24, c[0], 16))
    p.push(hin4BTxt(x + 78, y + 44, c[1], 9, hin4Bc.tealInk))
  })
  p.push(hin4BTxt(350, 182, 'each drill: the wh word sits IN its slot — where the answer would stand', 9.5, hin4Bc.tealInk))
  const drills: Array<[string, string, string, string, string]> = [
    ['वह कब आएगा?', 'वह vo', 'कब kab', 'आएगा aayega', 'kab holds the time slot'],
    ['आप कहाँ रहते हैं?', 'आप aap', 'कहाँ kahaan', 'रहते हैं rahte', 'kahaan sits before the verb'],
    ['उसने क्या खाया?', 'उसने usne', 'क्या kyaa', 'खाया khaayaa', 'kyaa holds the OBJECT slot'],
  ]
  drills.forEach((d, i) => {
    const y = 192 + i * 62
    p.push(hin4BRect(30, y, 306, 44, hin4Bc.white, hin4Bc.amber, 1.8, 8))
    p.push(hin4BDev(183, y + 28, d[0], 15))
    p.push(hin4BRect(350, y, 78, 44, hin4Bc.panel, hin4Bc.teal, 1.6, 8))
    p.push(hin4BTxt(389, y + 27, d[1], 9, hin4Bc.ink))
    p.push(hin4BRect(436, y, 92, 44, hin4Bc.panel2, hin4Bc.orange, 2, 8))
    p.push(hin4BTxt(482, y + 27, d[2], 9.5, hin4Bc.orange, 'middle', '700'))
    p.push(hin4BRect(536, y, 128, 44, hin4Bc.panel, hin4Bc.teal, 1.6, 8))
    p.push(hin4BTxt(600, y + 27, d[3], 9, hin4Bc.ink))
    p.push(hin4BLine(444, y + 52, 520, y + 52, hin4Bc.orange, 1.6))
    p.push(hin4BArrowHead(444, y + 52, 180, hin4Bc.orange, 7))
    p.push(hin4BArrowHead(520, y + 52, 0, hin4Bc.orange, 7))
    p.push(hin4BTxt(556, y + 56, d[4], 8.5, hin4Bc.orange, 'start', '600'))
  })
  p.push(hin4BRect(30, 378, 634, 30, hin4Bc.panel, hin4Bc.sep, 1.8, 8))
  p.push(hin4BTxt(350, 398, 'the clamp: है ना (hai naa), clause-final — वह आएगा, है ना? (he will come, won\u2019t he?)', 11, hin4Bc.deep, 'middle', '700'))
  return hin4BSvg(700, 430, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

/* S1 — the negation machine: subject + nahiiN + echoed verb */
const hin4BSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 478, 150, hin4Bc.paper, hin4Bc.amber, 1.6, 10))
  p.push(hin4BTxt(245, 30, 'the negation machine: one slot, one word', 12, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BRect(26, 52, 120, 56, hin4Bc.white, hin4Bc.green, 1.8, 8))
  p.push(hin4BDev(86, 84, 'वह', 15))
  p.push(hin4BTxt(86, 100, 'vo — subject', 8.5, hin4Bc.tealInk))
  p.push(hin4BTxt(146, 84, '+', 16, hin4Bc.ink, 'middle', '700'))
  p.push(hin4BRect(156, 52, 130, 56, hin4Bc.panel, hin4Bc.red, 1.8, 8))
  p.push(hin4BDev(221, 84, 'नहीं', 15, hin4Bc.red))
  p.push(hin4BTxt(221, 100, 'nahiiN — negator', 8.5, hin4Bc.tealInk))
  p.push(hin4BTxt(286, 84, '+', 16, hin4Bc.ink, 'middle', '700'))
  p.push(hin4BRect(296, 52, 150, 56, hin4Bc.white, hin4Bc.amber, 1.8, 8))
  p.push(hin4BDev(371, 84, 'आएगा', 15))
  p.push(hin4BTxt(371, 100, 'aayega — echoed verb', 8.5, hin4Bc.tealInk))
  p.push(hin4BTxt(245, 136, 'subject + नहीं + echoed verb: the echo never re-conjugates', 10, hin4Bc.ink, 'middle', '600'))
  return hin4BSvg(490, 162, label, p.join(''))
}

/* S2 — the mat ladder compressed: 3 rungs */
const hin4BSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 478, 150, hin4Bc.paper, hin4Bc.teal, 1.6, 10))
  p.push(hin4BTxt(245, 30, 'the मत ladder: three rungs, one prohibitive', 12, hin4Bc.deep, 'middle', '700'))
  const rungs: Array<[string, string, number, string]> = [
    ['मत जाइए', 'aap — formal', 48, hin4Bc.deep],
    ['मत जाओ', 'tum — familiar', 80, hin4Bc.tealInk],
    ['मत जा', 'tu — intimate', 112, hin4Bc.amber],
  ]
  rungs.forEach((r) => {
    p.push(hin4BRect(26, r[2], 150, 26, hin4Bc.white, hin4Bc.teal, 1.6, 8))
    p.push(hin4BDev(101, r[2] + 18, r[0], 13))
    p.push(hin4BTxt(186, r[2] + 18, r[1], 9.5, r[3], 'start', '600'))
  })
  p.push(hin4BArrow(440, 138, 440, 58, hin4Bc.orange, 2.2))
  p.push(hin4BTxt(440, 40, 'politeness', 9, hin4Bc.orange, 'middle', '700'))
  p.push(hin4BTxt(440, 52, 'rises', 9, hin4Bc.orange, 'middle', '700'))
  p.push(hin4BTxt(245, 148, 'mat jaa / jaao / jaiye — the ch.3 tu-tum-aap ladder reused', 9.5, hin4Bc.tealInk, 'middle', '600'))
  return hin4BSvg(490, 162, label, p.join(''))
}

/* S3 — the wh in-situ map: no movement */
const hin4BSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 478, 150, hin4Bc.paper, hin4Bc.orange, 1.6, 10))
  p.push(hin4BTxt(245, 30, 'the wh in-situ map: no movement', 12, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BRect(26, 52, 120, 52, hin4Bc.white, hin4Bc.teal, 1.8, 8))
  p.push(hin4BDev(86, 80, 'वह', 14))
  p.push(hin4BTxt(86, 96, 'vo — he', 8.5, hin4Bc.tealInk))
  p.push(hin4BRect(156, 52, 120, 52, hin4Bc.panel2, hin4Bc.orange, 2, 8))
  p.push(hin4BDev(216, 80, 'कब', 14, hin4Bc.orange))
  p.push(hin4BTxt(216, 96, 'kab — when', 8.5, hin4Bc.tealInk))
  p.push(hin4BRect(286, 52, 120, 52, hin4Bc.white, hin4Bc.teal, 1.8, 8))
  p.push(hin4BDev(346, 80, 'आएगा', 14))
  p.push(hin4BTxt(346, 96, 'aayega — will come', 8.5, hin4Bc.tealInk))
  p.push(hin4BPill(414, 62, 'in situ', hin4Bc.red, 10.5))
  p.push(hin4BLine(160, 114, 272, 114, hin4Bc.orange, 1.6))
  p.push(hin4BArrowHead(160, 114, 180, hin4Bc.orange, 7))
  p.push(hin4BArrowHead(272, 114, 0, hin4Bc.orange, 7))
  p.push(hin4BTxt(245, 140, 'kab stays where the answer (kal, tomorrow) would stand', 9.5, hin4Bc.tealInk, 'middle', '600'))
  return hin4BSvg(490, 162, label, p.join(''))
}

/* S4 — the 22-frame census strip */
const hin4BSol4 = (label: string): string => {
  const p: string[] = []
  p.push(hin4BRect(6, 6, 478, 150, hin4Bc.paper, hin4Bc.green, 1.6, 10))
  p.push(hin4BTxt(245, 30, 'the 22-frame census, audited', 12, hin4Bc.deep, 'middle', '700'))
  const items: Array<[string, string, string, boolean]> = [
    ['नहीं', '3', hin4Bc.green, true],
    ['न', '2', hin4Bc.teal, true],
    ['मत', '3', hin4Bc.amber, true],
    ['क्या', '2', hin4Bc.orange, true],
    ['wh', '8', hin4Bc.lime, false],
    ['in situ', '3', hin4Bc.teal, false],
    ['है ना', '1', hin4Bc.red, true],
  ]
  items.forEach((it, i) => {
    const x = 20 + i * 66
    p.push(hin4BRect(x, 48, 56, 54, i % 2 === 0 ? hin4Bc.white : hin4Bc.panel2, it[2], 1.8, 8))
    if (it[3]) p.push(hin4BDev(x + 28, 78, it[0], 12))
    else p.push(hin4BTxt(x + 28, 78, it[0], 9.5, hin4Bc.ink, 'middle', '700'))
    p.push(hin4BTxt(x + 28, 96, it[1], 11, it[2], 'middle', '700'))
  })
  p.push(hin4BTxt(245, 136, '3 + 2 + 3 + 2 + 8 + 3 + 1 = 22 drilled frames', 11, hin4Bc.deep, 'middle', '700'))
  p.push(hin4BTxt(245, 150, 'nahiiN 3, na 2, mat 3, yes-no 2, wh 8, in-situ 3, tag 1', 8.5, hin4Bc.tealInk))
  return hin4BSvg(490, 162, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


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

export const lessonHin402: Lesson = {
  id: 'hin-negation-interrogation',
  number: '4.2',
  title: 'The Negation and the Interrogation',
  concepts: [
    'the 3-negator census: नहीं / न / मत (nahiiN / na / mat)',
    'the नहीं slot: before the echoed verb, agreement intact',
    'the न...न pair: the literary neither...nor',
    'मत on the tu-tum-aap politeness ladder',
    'the double-negative honesty: one negator per clause',
    'the two yes-no routes: क्या fronting + intonation only',
    'the 8-member wh family in situ + the है ना clamp',
  ],
  objectives: [
    'Negate any sentence with नहीं (nahiiN) by slotting it before the echoed verb — no new ending.',
    'Choose between नहीं, the literary न...न pair and the prohibitive मत by job and register.',
    'Refuse politely with नहीं नहीं and explain why standard Hindi never doubles a negation.',
    'Build both yes-no routes (क्या fronting and intonation-only) and clamp them with है ना.',
    'Ask with all 8 wh words in situ and map each question word onto its answer slot.',
  ],
  prerequisites: ['hin-sov-core-discipline'],
  sources: ['hin-ch04-ground'],
  blocks: [
    { kind: 'heading', text: 'The Sentence\u2019s Two Handbrakes' },
    { kind: 'para', text: 'Lesson 4.1 handed you the SOV core\u2019s discipline: the subject opens, the object sits mid-sentence, the verb cluster — echo plus auxiliary — anchors the end, and the six order permutations are all marked except the canonical one. This lesson bolts two handbrakes onto that chassis. The first is negation: how Hindi says no. The second is interrogation: how Hindi opens a sentence to hunt for missing information. Both are census-taking operations, and the census is pinned before a single frame is written. The negators are three: नहीं (nahīṃ), the general workhorse that slots before the echoed verb; न (na), the literary negative with its emphatic न...न pair; and मत (mat), the prohibitive that rides imperatives only. The interrogation runs two yes-no routes — क्या (kyā) fronting and intonation alone — plus an eight-member question-word family (क्या, कौन, कहाँ, कब, कैसे, कितना, क्यों, कौन-सा) that refuses to move, plus the है ना (hai nā) confirmation clamp. The drills this lesson banks run to 22 frames: 3 नहीं lines + 2 न lines + 3 मत rungs + 2 yes-no routes + 8 wh members + 3 in-situ drills + 1 tag. And the reuse promise holds all the way down: every frame rides machinery you already own — the echo discipline from chapter 3, the slot law from lesson 4.1, the tu-tum-aap politeness ladder. Nothing here is new grammar; it is the old grammar, denying and asking.' },
    { kind: 'callout', tone: 'definition', title: 'Negation and interrogation — the formal definition', text: 'Negation is the grammatical operation that denies a proposition: the sentence asserts the opposite of its surface verb cluster. Hindi marks it with one of three particles — नहीं (nahīṃ) for general denial, न (na) for literary and compound negation, मत (mat) for prohibition — slotted into the sentence while the verb\u2019s echo stays intact. Interrogation is the operation that seeks missing information: Hindi marks yes-no questions by fronting the operator क्या or by intonation alone, and content questions by an eight-member wh family that stays IN SITU — in the exact slot where its answer would stand. Both operations leave the verb cluster untouched: negation adds a word, interrogation adds or highlights one, and neither ever re-conjugates the verb.' },
    { kind: 'para', text: 'Why three negators for one job? Because Hindi prices register and function separately, the way English splits not / never / do not. नहीं is the everyday denial — the word you will speak a hundred times a day. न is the written, literary and emphatic negative — the word of couplets, slogans and the neither...nor pair. मत is not a sentence-negator at all but a prohibitive — it stops the listener from acting, so it exists only with imperatives. Each occupies its own grammatical neighbourhood, and the boards test exactly this neighbourhood: CBSE\u2019s transformation items ask you to convert an assertion into its negative and its interrogative in one move, and the compulsory-Hindi papers of UPSC and the state PSCs ask you to build questions from statements. The 22 frames of this lesson are the answer key to both. The interrogation half carries the lesson\u2019s one genuine surprise: Hindi question words stay in place. If English moves when to the front of When will he come?, Hindi simply says वह कब आएगा? — he, when, will-come — the question word parked in the slot where its answer would sit. That single fact, learned honestly, saves you from the most persistent transfer error in the language.' },
    { kind: 'figure', caption: 'The negator census at one glance: three negators with their jobs, their slots and their drilled frame counts — नहीं 3, न 2, मत 3 — plus the honesty clause that standard Hindi never reinforces a negation.', svg: hin4BFig1('The negator census wheel with three sectors: nahiiN the workhorse with three drilled frames, na the literary negative with the na-na pair and two drilled frames, and mat the prohibitive with three politeness rungs and three drilled frames, closing at eight negation frames and the twenty-two frame lesson total') },
    { kind: 'heading', text: 'The Workhorse: नहीं at the Echo' },
    { kind: 'para', text: 'नहीं (nahīṃ) is the negative you will use nine times out of ten, and its law is chapter 3\u2019s placement law worn like a glove: the particle slots between the subject and the echoed verb, and nothing else in the sentence moves. The lesson\u2019s three drilled frames show the law across three tenses. Future: वह आएगा (vo āegā, he will come) becomes वह नहीं आएगा (vo nahīṃ āegā, he will not come) — नहीं lands before आएगा, and the future\u2019s ग promise survives intact inside the negative. Present habitual: मैं जाता हूँ (maiṃ jātā hūṃ, I go) becomes मैं नहीं जाता (maiṃ nahīṃ jātā, I do not go) — the masculine echo जाता stands exactly as it stood, and the auxiliary हूँ quietly falls silent in the bare negative, though मैं नहीं जाता हूँ is also heard when the speaker wants the full cluster. Future again, plural: हम सोएँगे (ham soeṃge, we will sleep) becomes हम नहीं सोएँगे (ham nahīṃ soeṃge, we will not sleep). Three tenses, three subjects, one operation: insert one word into one slot. English needs do-support surgery — does not go, did not go, will not go — but Hindi never builds a new construction; it parks one particle and moves on.' },
    { kind: 'para', text: 'The agreement discipline is the part examiners actually grade, and it is a re-run of the echo law you already own: negation changes the SENTENCE\u2019s truth, not its grammar, so the echo never re-conjugates. वह खाती है (vo khātī hai, she eats) negates to वह नहीं खाती (vo nahīṃ khātī, she does not eat) — the feminine echo ती stays feminine. The continuous keeps its chain: मैं खा रहा हूँ (maiṃ khā rahā hūṃ, I am eating) negates to मैं नहीं खा रहा हूँ, with नहीं placed before the whole रहा carrier, not inside it. The perfect keeps its ergative subject: मैंने खाया (maiṃne khāyā, I ate) negates to मैंने नहीं खाया, नहीं after the ने-marked subject and before the perfective participle. One slot, one habit, learned once, applied to every tense in the census. The honest footnote: parking नहीं after the verb — मैं खाता नहीं — is also heard, but it carries a contrastive, corrective flavour (I do not EAT — I do something else), and in exam scripts the before-the-verb slot is the expected neutral answer. Bank the neutral slot; recognise the contrastive one; never mix them in the same answer sheet.' },
    { kind: 'heading', text: 'The Literary न: the Emphatic Pair' },
    { kind: 'para', text: 'The second negator, न (na), is नहीं\u2019s smaller, sharper sibling — the negative of the written page. Its headline job is the emphatic pair न...न (na...na), which does for Hindi what neither...nor does for English: it denies two things in one breath, and the breath is elevated. The lesson\u2019s first न frame: वह न आएगा, न लिखेगा (vo na āegā, na likhegā) — he will neither come nor write. Notice what the pair does structurally: one न sits before each echoed verb, the commas breathe, and the sentence gains a formal, almost oracular weight that वह नहीं आएगा, नहीं लिखेगा does not carry. The second frame is the poetic extreme: न सूरज न छाँह (na sūraj na chāṁh) — neither sun nor shade — a proverb-shaped line where न denies two NOUNS, not two verbs, and no verb appears at all. The pair can deny verbs, nouns or whole phrases; what it cannot do is appear in casual street speech without sounding theatrical. It is the register of proverbs, prayers, editorial prose and the couplets the CBSE comprehension passages quote.' },
    { kind: 'para', text: 'Beyond the pair, न does two quieter jobs worth naming. It negates linked noun phrases — खाना न पीना (khānā na pīnā, eating and not-eating, the whole question of whether to eat) — where English would need a gerund trick. And it anchors a family of literary compounds the reader meets in poetry and in the higher exam registers. The choice rule to bank: नहीं is the default for speech and for every ordinary exam transformation; न is the deliberate choice for emphasis, parallel denial and the literary register — and inside the न...न pair it is not optional. The boards\u2019 वाक्य शुद्धि (sentence correction) items occasionally punish a learner who writes न where नहीं belongs in ordinary prose, and comprehension items reward a reader who recognises न...न instantly as neither...nor. One caution while we are here: the pair is TWO words doing ONE job — it is not a double negative. Each न denies a different item; nothing is reinforced. The genuine double-negative question belongs to the honesty clause below, and it is the most-quoted trap in this lesson\u2019s exam corner.' },
    { kind: 'figure', caption: 'The negation placement line: नहीं slides into the fixed slot before the echoed verb across three tenses — वह नहीं आएगा, मैं नहीं जाता (the aux हूँ drops), हम नहीं सोएँगे — and the echo never moves.', svg: hin4BFig2('The negation placement law showing nahiiN landing before the echoed verb in three lines: vo nahiiN aayega, main nahiiN jaataa with the auxiliary dropping, and ham nahiiN soemge with the future promise intact') },
    { kind: 'table', caption: 'The negator census: three negators, their jobs, their slots, their registers and their drilled frames.', head: ['negator', 'IAST', 'job', 'slot', 'register', 'drilled frame'], rows: [
      ['नहीं', 'nahīṃ', 'general denial', 'before the echoed verb', 'all registers, default speech', 'वह नहीं आएगा'],
      ['न', 'na', 'literary denial + the न...न pair', 'before each denied item', 'written, poetic, emphatic', 'वह न आएगा, न लिखेगा'],
      ['मत', 'mat', 'prohibition of the listener', 'before the imperative verb', 'all speech registers, 3 rungs', 'मत जा / मत जाओ / मत जाइए'],
      ['नहीं नहीं', 'nahīṃ nahīṃ', 'polite refusal echo (not grammar)', 'standalone utterance', 'courteous conversation', 'नहीं नहीं, आप बैठिए'],
    ] },
    { kind: 'heading', text: 'The Prohibitive: मत on the Politeness Ladder' },
    { kind: 'para', text: 'The third negator is a different animal. मत (mat) does not deny a statement — it stops an action before it starts, aimed squarely at the listener. That is why it rides imperative verbs only: you cannot prohibit a fact. Its frame is simple and strict: मत precedes the imperative verb, and the imperative verb carries the politeness rung — which means मत inherits chapter 3\u2019s entire tu-tum-aap ladder for free. The three drilled rungs, all on the verb जाना (jānā, to go): मत जा (mat jā) — do not go, on the तू (tū) rung, the intimate register for children, close friends and the bluntest stops; मत जाओ (mat jāo) — do not go, on the तुम (tum) rung, the familiar register for siblings and classmates; मत जाइए (mat jāiye) — do not go, on the आप (āp) rung, the formal register for elders, strangers and the exam answer sheet. One prohibitive, three dresses. The drill-value is enormous: the same three rungs you conjugated in chapter 3\u2019s imperative census now carry the prohibition, and the exam item that asks for the āp-rung prohibition of खाना (to eat) wants मत खाइए — not a paraphrase, not नहीं.' },
    { kind: 'callout', tone: 'warn', title: 'The double-negative honesty: standard Hindi never reinforces', text: 'Some English dialects reinforce negation — I did not eat NOTHING meaning I ate nothing. Standard Hindi does not. One negator per clause is the law: वह नहीं आएगा is complete, and stacking a second negator — वह नहीं नहीं आएगा or वह न नहीं आएगा — is simply wrong, not more emphatic. The ONE doubled form in the whole language is नहीं नहीं (nahīṃ nahīṃ), and it is not grammar at all: it is the polite refusal echo, said while waving both hands — नहीं नहीं, आप बैठिए (no, no, please sit) — a discourse move of courtesy, not a sentence-negation rule. The exam trap is precise: a transformation item that hands you वह नहीं आएगा and asks for the negative wants exactly that; a learner who writes the doubled echo as reinforcement loses the item. Say नहीं नहीं with your hands, never in your grammar.' },
    { kind: 'figure', caption: 'The मत politeness ladder: one prohibitive riding the three rungs — मत जा (तू tu, intimate), मत जाओ (तुम tum, familiar), मत जाइए (आप āp, formal) — with politeness rising as the rungs climb.', svg: hin4BFig3('The mat politeness ladder with three rungs climbing from mat jaa on the intimate tu rung through mat jaao on the familiar tum rung to mat jaiye on the formal aap rung, with the politeness arrow rising') },
    { kind: 'para', text: 'मत versus नहीं in the command zone deserves its own beat, because the two overlap in speech and the exam punishes the wrong choice. For a bare prohibition मत is the proper mark: यह मत खाओ (yah mat khāo, do not eat this) is the prohibitive doing its job, while यह नहीं खाओ is heard but reads as an afterthought denial bolted onto a command. मत also refuses to carry polite future forms: prohibitions aimed at a respected third party wrap the negation around the courteous form — वे यह नहीं खाएँ (ve yah nahīṃ khāeṃ) — where नहीं serves and मत steps aside, because मत binds to the listener\u2019s imperative only. Softeners ride the rungs naturally: ज़रा (zarā) adds a gentle touch — ज़रा मत जाओ — and प्लीज़ (please) is the borrowed universal. With the three rungs drilled, the negation census closes at eight frames: 3 नहीं + 2 न + 3 मत. The remaining fourteen frames of the lesson belong to the interrogation — and they open with the language\u2019s cheapest question engine.' },
    { kind: 'heading', text: 'The Interrogation: Two Yes-No Routes' },
    { kind: 'para', text: 'A yes-no question asks for a whole proposition\u2019s verdict, and Hindi runs two honest routes to it. Route one is क्या fronting: the operator क्या (kyā) anchors sentence-initially and converts the assertion wholesale — वह आएगा (vo āegā, he will come) becomes क्या वह आएगा? (kyā vo āegā?, will he come?). Nothing inside the sentence moves: the subject stays first among content words, the verb cluster stays final, and क्या simply sits on top like a lid. Route two is intonation alone: keep the assertion\u2019s word order exactly and raise the tune — वह आएगा? — and the sentence is a question, complete with a rising contour that any listener reads instantly. This is the spoken default; क्या fronting is the careful, written and emphatic route, though both are heard everywhere. The two routes matter for the exam in one specific way: transformation items want क्या fronting as the answer, because the written paper cannot hear your intonation. The reader should hear both, speak both, and write the fronted one.' },
    { kind: 'para', text: 'The yes-no loop closes with the answers, and here the negation half of the lesson pays its dividend: the standard replies are हाँ (hāṃ, yes), नहीं (nahīṃ, no) — the same workhorse negator — or the echo answer that repeats the verb: आएगा (he will) against नहीं आएगा (he will not), with शायद (śāyad, maybe) for the honest middle. This is why the two handbrakes belong in one lesson: the question\u2019s whole life cycle — ask, answer, deny — runs on the frames you are drilling. And the interrogation carries one more yes-no tool: the है ना (hai nā) tag, the confirmation clamp. Bolted clause-finally — वह आएगा, है ना? (vo āegā, hai nā? — he will come, won\u2019t he?) — it converts the assertion into a question that EXPECTS agreement, the way English uses won\u2019t he? or right?. In speech the tag shortens to ना (nā) alone, and its cousins — ठीक है (ṭhīk hai, okay?) and है कि — fill the same slot with different flavours. The clamp counts as the lesson\u2019s twenty-second frame, and it is the politest question in the census: it does not ask for information, it asks for company.' },
    { kind: 'heading', text: 'The wh Family: Eight Words That Stay Home' },
    { kind: 'para', text: 'Now the honest surprise. English builds a content question by MOVEMENT: the question word emigrates to the front — When will he come? Where do you live? What did he eat? Hindi builds the same question with NO movement at all. The wh word stays IN SITU — sitting in the exact slot where its answer would stand — and the sentence reads as the answer\u2019s frame with one hole in it. The three drilled frames carry the law. वह कब आएगा? (vo kab āegā?) — he, when, will-come: कब (kab, when) occupies the time slot, the slot where कल (kal, tomorrow) would stand in the answer वह कल आएगा. आप कहाँ रहते हैं? (āp kahāṃ rahte haiṃ?) — you, where, live: कहाँ (kahāṃ, where) sits between the subject and the verb, exactly where दिल्ली में (in Delhi) would sit in the answer. उसने क्या खाया? (usne kyā khāyā?) — he-agent, what, ate: क्या holds the OBJECT slot, where रोटी (roti) would stand in the answer. The question word does not move; the answer will move INTO it. This is the single most liberating fact in Hindi syntax for an English speaker: no auxiliary inversion, no do-support, no fronting — the question is the answer with a hole.' },
    { kind: 'para', text: 'The family itself is eight members, and the census table below seats them all. क्या (kyā) asks what, and holds the object slot. कौन (kaun) asks who, and holds the subject slot — कौन आएगा? (who will come?). कहाँ (kahāṃ) asks where. कब (kab) asks when. कैसे (kaise) asks how, and modifies the verb. कितना (kitnā) asks how much or how many, and it AGREES with the noun it counts: कितनी किताबें (kitnī kitābeṃ, how many books — feminine plural), कितने लोग (kitne log, how many people). क्यों (kyoṃ) asks why, and answers with क्योंकि (kyoṃki, because). कौन-सा (kaun-sā) asks which, and it agrees too: कौन-सी किताब (kaun-sī kitāb, which book). Two members agree (कितना, कौन-सा), six do not — and that is the family\u2019s entire grammar. Every member stays in situ. Every member takes the question mark without any other change. Learn the eight words and the slots they inherit, and the content-question census is complete.' },
    { kind: 'table', caption: 'The wh-family census: 8 members, their IAST forms, what each asks, the in-situ drill frame, and the agreeing twins.', head: ['member', 'IAST', 'asks for', 'in-situ drill frame', 'agreement'], rows: [
      ['क्या', 'kyā', 'what', 'उसने क्या खाया?', 'none — also the yes-no operator when fronted'],
      ['कौन', 'kaun', 'who', 'कौन आएगा?', 'none'],
      ['कहाँ', 'kahāṃ', 'where', 'आप कहाँ रहते हैं?', 'none'],
      ['कब', 'kab', 'when', 'वह कब आएगा?', 'none'],
      ['कैसे', 'kaise', 'how', 'वह कैसे गाता है?', 'none'],
      ['कितना', 'kitnā', 'how much/many', 'आपके पास कितनी किताबें हैं?', 'agrees: कितना / कितनी / कितने'],
      ['क्यों', 'kyoṃ', 'why', 'वह क्यों नहीं आएगा?', 'none — answers with क्योंकि because'],
      ['कौन-सा', 'kaun-sā', 'which', 'आप कौन-सी किताब पढ़ेंगे?', 'agrees: कौन-सा / कौन-सी / कौन-से'],
    ] },
    { kind: 'para', text: 'One word does double duty in this census, and the disambiguation rule is worth a spoken rehearsal. क्या at the very front of a sentence is the yes-no OPERATOR: क्या वह आएगा? asks for a verdict — yes or no. क्या inside the sentence, holding the object slot, is the WHAT word: उसने क्या खाया? asks for the thing itself. Same sound, two grammatical animals, and the position is the whole difference: fronted operator, in-situ what. The family also compounds freely, and the compounds inherit the in-situ law: कब से (kab se, since when), कहाँ तक (kahāṃ tak, how far / up to where), कितने बजे (kitne baje, at what time) all keep the question word inside its postpositional slot. And lesson 4.1\u2019s honest exception still stands at the edge of this census: a wh word CAN front — कहाँ जाते हैं आप? — but that is the sharpened-focus register, the marked order the SOV lesson pinned, not the default. The default is in situ; the exception is focus; the exam wants the default unless the item explicitly rewards the marked one.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Course A/B grammar papers (code 002/085) run the वाक्य परिवर्तन (transformation) drill every year: an assertion is handed over and the script must produce the negative and the interrogative — exactly the two engines of this lesson. The negative item grades the नहीं slot (before the echoed verb, agreement intact); the interrogative item grades क्या fronting, and the wh items grade the in-situ law — वह कब आएगा? is the expected answer, not the English-style कब वह आएगा?. The मत rungs appear in the वाक्य शुद्धि section and in the polite-command writing tasks; the न...न pair hides inside the couplet passages of the comprehension section. The UPSC compulsory Hindi paper and the state-PSC register test the same census from the production side: प्रश्न निर्माण (question-building) from a given statement is a standing item type. Every one of those items resolves to the 22 frames pinned in this lesson — the census is the answer key.' },
    { kind: 'heading', text: 'The Two Engines, One Sentence' },
    { kind: 'para', text: 'The census reaches its full power when both handbrakes pull at once. Negation inside a yes-no question: क्या वह नहीं आएगा? (kyā vo nahīṃ āegā? — will he NOT come?) — the क्या lid on top, नहीं in its lawful slot before the echoed verb, and nothing else moved. Negation inside a content question: वह क्यों नहीं आएगा? (vo kyoṃ nahīṃ āegā? — why will he not come?) — the wh word क्यों in situ after the subject, नहीं before the echo, the question mark riding the whole. The order to memorise is a fixed pipeline: subject, then the wh word in its slot, then नहीं, then the echoed verb. The tag clamps negatives too: वह नहीं आएगा, है ना? (he will not come, will he?) — note how English flips its tag for negatives and Hindi simply keeps the same है ना; the clamp is tone, not logic. And the answers keep their own discipline: a yes-no gets हाँ / नहीं or the echo; a wh question gets a phrase slotted exactly where the wh word stood; a क्यों question gets क्योंकि plus the clause. Ask in the order, answer in the slot — the whole interrogation is slot arithmetic.' },
    { kind: 'para', text: 'Two boundaries of the census deserve honest marking. First, the indefinite twins: English negates the PRONOUN — nobody came, nothing happened — but Hindi negates the VERB and lets the indefinite fall in line: कोई नहीं आया (koī nahīṃ āyā, literally anyone-not came = nobody came), कुछ नहीं हुआ (kuch nahīṃ huā, something-not happened = nothing happened). The नहीं stays before the echoed verb; कोई and कुछ are the in-situ indefinites that read as nobody and nothing only under negation. Second, the preposition-shaped negative: बिना / के बिना (binā / ke binā, without) denies a noun phrase rather than a clause — पढ़े बिना सोना नहीं (paṛhe binā sonā nahīṃ, without studying, no sleeping) — and के अलावा (ke alāvā, except/besides) carves exceptions the same way. These are the negation family\u2019s outer suburbs: recognisable, examinable in comprehension, and never required as transformations. The core census — three negators, eight frames — plus the in-situ indefinites cover every item the boards actually set.' },
    { kind: 'para', text: 'The practice discipline that makes the census permanent is small and daily. Take any assertion you can already say — the SOV frames of lesson 4.1 are ideal raw material — and run the five-move drill on it: negate it with नहीं, forbid it with the right मत rung, ask it with क्या fronting, ask it with intonation alone, ask it with the wh word that targets its missing slot, and clamp it with है ना. Five minutes on one assertion trains every frame in the census, and the arithmetic closes itself: 3 नहीं frames + 2 न frames + 3 मत rungs + 2 yes-no routes + 8 wh members + 3 in-situ drills + 1 tag = 22 frames, the census this lesson drills and the exercises below hold you to. When the drill is reflex, the boards\u2019 transformation items stop being questions and become sorting: which engine, which slot, which register — answered in one line each. That is the whole craft of this chapter: the sentence\u2019s core from 4.1, its handbrakes from 4.2, and the connective engines of 4.3 and 4.4 still ahead.' },
    { kind: 'figure', caption: 'The wh-family panel: the 8 members chip-mapped with their IAST forms, the three in-situ drills with slot maps showing the question word parked where its answer would stand, and the है ना clamp closing the census.', svg: hin4BFig4('The wh family panel with eight member chips: kyaa what, kaun who, kahaan where, kab when, kaise how, kitnaa how much, kyoN why and kaun-saa which, three in-situ drill slot maps with stay arrows, and the hai naa confirmation clamp') },
    { kind: 'callout', tone: 'insight', title: 'Why in-situ is a gift, not a quirk', text: 'Learners trained on English brace for the question-word fronting and the auxiliary inversion that follow — will he? does he? can he? Hindi asks them to forget the whole apparatus. Because the wh word stays in the answer\u2019s slot, a Hindi question is the ANSWER\u2019S FRAME: आप कहाँ रहते हैं? already tells you the shape of the reply — a place will sit exactly where कहाँ stands. Parsing becomes prediction, and prediction is speed. The same gift runs the other way: to ask a question, take the answer you want, delete one phrase, drop the wh word into the hole. No movement rules, no inversion tables, no exceptions to memorise — the interrogation inherits the sentence\u2019s own geometry. That is why this lesson pairs negation with interrogation: both are one-word operations on a sentence whose core never changes, and together they cost the learner almost nothing.' },
    { kind: 'callout', tone: 'historical', title: 'Where the negators and the question words came from', text: 'The census is old — every member is a worn tool of two millennia. न is the direct heir of Old Indo-Aryan na, the negator Sanskrit carried in full dress. नहीं is a fusion: na plus an emphatic particle hardened through the Middle Indo-Aryan mill into the single word speech uses today. मत descends from the Vedic prohibitive mā — the particle of the oldest injunctions, still audible in the Bhagavad Gita\u2019s mā śucaḥ, grieve not — ground down through Prakrit into the bare prohibitive the imperatives wear. On the question side, क्या descends from kim, कौन from kaḥ, and कितना from kati, the three interrogative stems of Old Indo-Aryan; कहाँ, कब and क्यों are the same stems ground through Prakrit with place, time and cause endings fused on; कैसे walks from ka plus the of-what-kind compound; कौन-सा is transparent — kaun plus sā, which of that kind. The न...न pair echoes Sanskrit\u2019s own parallel denial, and है ना is modern speech\u2019s youngest coin: the copula plus a seeking-agreement particle. Nothing in the census is arbitrary; every word is ancestry you can still hear.' },
    { kind: 'formula', name: 'The negation-interrogation law, compressed', latex: '\\mathrm{neg} = S + N + V_{\\text{echo}}, \\quad N \\in \\{\\text{nahiiN}, \\text{na}, \\text{mat}\\}; \\quad \\mathrm{Q_{yesno}} = \\text{kyaa} + S + O + V \\; \\vee \\; S + O + V + \\text{?}; \\quad \\mathrm{Q_{wh}} = S + [W] + O + V \\; (\\text{in situ}) + \\text{?}', note: 'one negator per clause, slotted before the echoed verb (नहीं), before each denied item (न), or before the imperative (मत); क्या fronts for yes-no or the tune rises alone; the wh word takes its answer\u2019s slot and never moves; है ना clamps any of them clause-finally. 3 + 2 + 3 + 2 + 8 + 3 + 1 = 22 drilled frames.' },
    { kind: 'derivation', title: 'The yes-no transformation: from one assertion to the interrogation census', statement: 'Derive both yes-no routes and the tag from the single assertion वह आएगा, cross-check the negation against each route, and sum the interrogation census.', steps: [
      { label: 'Fix the base assertion', explanation: 'वह आएगा (vo āegā, he will come): subject वह, echoed verb आएगा with the ग promise — the SOV core of lesson 4.1, verb cluster final.' },
      { label: 'Route 1 — front the operator', explanation: 'Anchor क्या sentence-initially: क्या वह आएगा? Nothing inside moves — the operator is a lid, and the question mark does the rest. This is the written default.' },
      { label: 'Route 2 — raise the tune', explanation: 'Keep the assertion\u2019s order exactly and speak the sentence with a rising contour: वह आएगा? The intonation alone marks the question — the spoken default, unprintable in a transformation item.' },
      { label: 'Add the clamp', explanation: 'Bolt है ना clause-finally: वह आएगा, है ना? — the confirmation-seeking form that expects agreement. The clamp rides either route and shortens to ना in speech.' },
      { label: 'Cross-check the negation in every route', explanation: 'Slot नहीं before the echoed verb under each route: क्या वह नहीं आएगा? and वह नहीं आएगा, है ना? — the echo never re-conjugates, the negator never moves. Two engines, one slot.' },
      { label: 'Sum the census', explanation: 'One assertion yields 2 yes-no routes + 1 tag = 3 interrogation frames. Across the lesson: 3 नहीं + 2 न + 3 मत = 8 negation frames, plus 2 + 8 + 3 + 1 = 14 interrogation frames. 8 + 14 = 22.' },
    ], result: '2 routes + 1 tag = 3 frames per assertion; 8 negation + 14 interrogation = 22 drilled frames — the census of lesson 4.2.' },
    { kind: 'example', title: 'Transform राम आम खाता है (Rām ām khātā hai) through the full negation-interrogation drill', steps: [
      'Take the base frame from lesson 4.1: राम आम खाता है (Rām ām khātā hai, Ram eats a mango) — subject, object, echoed verb खाता + aux है.',
      'Negate: slot नहीं before the echoed verb — राम आम नहीं खाता (Rām ām nahīṃ khātā, Ram does not eat a mango). The ता echo stays; the aux may drop.',
      'Forbid: pick the rung by listener — आम मत खाइए (ām mat khāiye, do not eat the mango, formal) / मत खाओ (familiar) / मत खा (intimate).',
      'Ask yes-no, written route: क्या राम आम खाता है? — the क्या lid, nothing else moved.',
      'Ask content: the missing slot is the object, so क्या holds it — राम क्या खाता है? (Rām kyā khātā hai?, what does Ram eat?) — in situ, where आम would stand in the answer.',
      'Clamp: राम आम खाता है, है ना? — the confirmation seal on the original assertion.',
    ], answer: 'नहीं: राम आम नहीं खाता; मत: आम मत खाइए; yes-no: क्या राम आम खाता है?; wh: राम क्या खाता है?; tag: है ना — five engines, one frame, zero re-conjugation.' },
    { kind: 'example', title: 'Name every engine in one street dialogue', steps: [
      'Line 1: बाहर मत जाओ, बारिश आ रही है (bāhar mat jāo, barish ā rahī hai) — मत is the prohibitive on the तुम rung; the second clause is the continuous from chapter 3.',
      'Line 2: बारिश नहीं आ रही (barish nahīṃ ā rahī) — नहीं slots before the whole रहा chain; the feminine echo रही reads the subject बारिश.',
      'Line 3: क्या तुम इस उम्र में लिखोगे? (kyā tum is umr meṃ likhoge?) — क्या fronts the yes-no route; the future carries the ग promise.',
      'Line 4: न सूरज न छाँह, न कहूँ, न सुनूँ (na sūraj na chāṁh, na kahūṃ, na sunūṃ) — the literary न...न pair denying two nouns and two subjunctive verbs: neither...nor, the written register.',
      'Line 5: वह कब आएगा, है ना? (vo kab āegā, hai nā?) — कब holds the time slot in situ; है ना clamps the question with expected agreement.',
      'Hence one five-line dialogue runs four of the census\u2019s engines — मत, नहीं, क्या fronting, न...न, and the in-situ + tag combo — all without one re-conjugated verb.',
    ], answer: 'मत (tum rung) + नहीं before the रहा chain + क्या fronting + the न...न pair + कब in situ with the है ना clamp — the census heard in the street.' },
    { kind: 'heading', text: 'The Terms of the Census' },
    { kind: 'terms', items: [
      { term: 'नहीं (nahīṃ)', def: 'the general negator; slots before the echoed verb and never re-conjugates it. The default denial of speech and of every exam transformation: वह नहीं आएगा.' },
      { term: 'न (na)', def: 'the literary/compound negative — the negative of the written page, emphatic and formal; headlines the न...न pair and negates linked phrases like खाना न पीना.' },
      { term: 'न...न (na...na)', def: 'the emphatic negative pair — Hindi\u2019s neither...nor: वह न आएगा, न लिखेगा; न सूरज न छाँह. One न per denied item; never a reinforcement.' },
      { term: 'मत (mat)', def: 'the prohibitive — stops the listener\u2019s action, rides imperative verbs only, and inherits the tu-tum-aap ladder: मत जा / मत जाओ / मत जाइए.' },
      { term: 'नहीं नहीं (nahīṃ nahīṃ)', def: 'the polite refusal echo — the language\u2019s only doubled negative, a courtesy move said with waved hands, not a grammar rule: नहीं नहीं, आप बैठिए.' },
      { term: 'क्या (kyā) — the operator', def: 'the yes-no operator when sentence-initial: क्या वह आएगा? Fronts as a lid; nothing inside the sentence moves. The written transformation route.' },
      { term: 'क्या (kyā) — the what word', def: 'the same sound in situ, holding the object slot: उसने क्या खाया? Position decides the animal — fronted operator, in-situ what.' },
      { term: 'the wh family', def: 'the 8-member question-word census: क्या what, कौन who, कहाँ where, कब when, कैसे how, कितना how much (agrees), क्यों why, कौन-सा which (agrees). All stay IN SITU.' },
      { term: 'in situ', def: 'the wh law: the question word sits in the exact slot where its answer would stand — वह कब आएगा? with कब in the time slot. No English-style movement.' },
      { term: 'है ना (hai nā)', def: 'the confirmation clamp — the clause-final tag that seeks agreement: वह आएगा, है ना? Shortens to ना in speech; the politest frame in the census.' },
    ] },
    { kind: 'quiz', title: 'The Negation-Interrogation Check', items: [
      {
        q: 'वह आएगा (vo āegā, he will come) turns negative. Which sentence is the standard negation?',
        options: ['वह नहीं आएगा — नहीं before the echoed verb', 'वह आएगा नहीं — नहीं parked after the verb', 'नहीं वह आएगा — नहीं fronted to the sentence head', 'वह न नहीं आएगा — a reinforced double negative', 'वह मत आएगा — the prohibitive applied'],
        answer: 0,
        explain: 'The negation law slots नहीं between the subject and the echoed verb: वह नहीं आएगा, and the echoed आएगा never re-conjugates. Parking नहीं after the verb (option 2) reads as contrastive correction — he will not COME (he will do something else) — not the neutral negative. Fronting नहीं (option 3) is not a Hindi route at all; the reinforced double (option 4) breaks the one-negator honesty; and मत (option 5) is the prohibitive, which rides imperatives only, never an assertion about a third party.',
      },
      {
        q: 'Which negator stops an action aimed at the listener — the prohibitive?',
        options: ['नहीं — the general negator', 'मत — imperatives only', 'नहीं नहीं — the doubled echo', 'न — the literary negative', 'क्या — the question operator'],
        answer: 1,
        explain: 'मत is the prohibitive: it exists only with imperative verbs, riding the three politeness rungs — मत जा (तू), मत जाओ (तुम), मत जाइए (आप). नहीं denies assertions, मत stops actions; that division is the exam\u2019s favourite discrimination item. न is the literary pair-word, नहीं नहीं is the courteous refusal echo (a discourse move, not a negator), and क्या asks questions rather than denying anything.',
      },
      {
        q: 'Some English dialects reinforce negation — I did not eat NOTHING. What does standard Hindi do?',
        options: ['It reinforces the same way: two negators make a stronger no', 'It negates the subject with न and the verb with नहीं together', 'It never reinforces — one negator per clause; नहीं नहीं is only the polite refusal echo', 'It doubles मत for urgent prohibitions', 'It has no polite refusal at all'],
        answer: 2,
        explain: 'Standard Hindi runs one negator per clause — वह नहीं आएगा is complete, and no combination (न + नहीं, नहीं + नहीं, doubled मत) is grammatical reinforcement. The ONE doubled form, नहीं नहीं, is not grammar: it is the courteous refusal echo said while waving both hands — नहीं नहीं, आप बैठिए — a discourse move. Option 5 is false because the polite refusal exists (that echo), and options 1-3 all describe rules the language explicitly refuses.',
      },
      {
        q: 'The default written yes-no question — which route builds it?',
        options: ['A wh word must be added somewhere', 'The verb fronts: आएगा वह?', 'क्या fronts: क्या वह आएगा?', 'The subject drops out of the sentence', 'है ना must open the sentence'],
        answer: 2,
        explain: 'Route one anchors the operator क्या sentence-initially — क्या वह आएगा? — and nothing inside moves; it is the route transformation items expect, because a written paper cannot hear intonation. Verb fronting (option 2) is not a Hindi question strategy, no wh word is needed for a yes-no verdict (option 1), the subject stays (option 4), and है ना closes a sentence as the confirmation clamp — it never opens one (option 5). The intonation-only route वह आएगा? is real but belongs to speech.',
      },
      {
        q: 'वह कब आएगा? — what does कब (kab, when) do, and where does it sit?',
        options: ['कब fronts like English when', 'कब clamps to the sentence end', 'कब replaces the subject', 'कब merges into the verb cluster', 'कब stays IN SITU — in the slot where its answer would stand'],
        answer: 4,
        explain: 'The in-situ law: Hindi question words never move. कब holds the time slot — exactly where कल (tomorrow) would stand in the answer वह कल आएगा — so the question is the answer\u2019s frame with one hole in it. English-style fronting (option 1) is the transfer error this lesson exists to cure (the fronted कहाँ जाते हैं आप is lesson 4.1\u2019s marked focus register, not the default); clamping to the end (option 2), replacing the subject (option 3) and merging with the verb (option 4) are none of them Hindi behaviours.',
      },
    ] },
    { kind: 'exercises', title: 'The Negation Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Negate the three pinned frames — वह आएगा (he will come), मैं जाता हूँ (I go), हम सोएँगे (we will sleep) — and state the slot law each negation follows.',
          solution: [
            'Take the law once: नहीं slots before the echoed verb; the echo never re-conjugates.',
            'Frame 1: वह आएगा → वह नहीं आएगा (vo nahīṃ āegā, he will not come) — the ग promise survives inside the negative.',
            'Frame 2: मैं जाता हूँ → मैं नहीं जाता (maiṃ nahīṃ jātā) — the ता echo stands; the aux हूँ drops in the bare negative.',
            'Frame 3: हम सोएँगे → हम नहीं सोएँगे (ham nahīṃ soeṃge, we will not sleep).',
            'Hence three tenses, three subjects, one operation: one word into one fixed slot.',
          ],
          answer: 'वह नहीं आएगा; मैं नहीं जाता; हम नहीं सोएँगे — नहीं before the echoed verb, agreement intact.',
        },
        {
          q: 'Negate with the echo audited: वह खाती है (she eats), लड़के पढ़ते हैं (the boys read), and मैंने खाना खाया (I ate the food). Which word proves the agreement stayed intact in each?',
          solution: [
            'Take the audit rule: negation changes the sentence\u2019s truth, not its grammar — hunt the echo after negating.',
            'वह खाती है → वह नहीं खाती: the feminine echo ती proves the agreement survived.',
            'लड़के पढ़ते हैं → लड़के नहीं पढ़ते: the plural echo ते proves it again.',
            'मैंने खाना खाया → मैंने खाना नहीं खाया: the ने subject and the perfective खाया both stand — नहीं only slotted in.',
            'Hence the negator is an insertion, never a re-conjugation: the echo is the witness.',
          ],
          answer: 'वह नहीं खाती; लड़के नहीं पढ़ते; मैंने खाना नहीं खाया — echoes ती / ते / खाया intact in all three.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Command one listener three ways: forbid जाना (to go) on all three politeness rungs, name the register each rung serves, and mark the rung an exam answer sheet must use.',
          solution: [
            'Take the prohibitive\u2019s frame: मत precedes the imperative verb; the verb wears the rung.',
            'तू rung: मत जा (mat jā) — the intimate register: children, close friends, the bluntest stop.',
            'तुम rung: मत जाओ (mat jāo) — the familiar register: siblings, classmates, friends.',
            'आप rung: मत जाइए (mat jāiye) — the formal register: elders, strangers, and the exam answer sheet.',
            'Hence one prohibitive, three dresses — the ch.3 ladder reused, and the āp rung is the exam\u2019s safe choice.',
          ],
          answer: 'मत जा (तू, intimate); मत जाओ (तुम, familiar); मत जाइए (आप, formal — the exam register).',
          figures: [{ caption: 'The मत ladder compressed: three rungs climbing with politeness.', svg: hin4BSol2('Solution figure of the mat politeness ladder compressed to three rungs mat jaiye mat jaao and mat jaa climbing from intimate to formal with a rising politeness arrow') }],
        },
        {
          q: 'A learner writes वह नहीं नहीं आएगा for extra emphasis. Diagnose the error, state the honesty clause it breaks, and give the correct sentence plus the one doubled form the language actually licenses.',
          solution: [
            'Read the learner\u2019s string: two नहीं stacked before one echoed verb — a reinforcement attempt.',
            'Take the honesty clause: standard Hindi never reinforces — one negator per clause.',
            'So the diagnosis: the doubling is not emphasis, it is an ungrammatical string.',
            'Give the repair: वह नहीं आएगा (vo nahīṃ āegā) — one negator, one slot, complete.',
            'Name the licensed double: नहीं नहीं exists ONLY as the polite refusal echo — नहीं नहीं, आप बैठिए — a discourse move, never a sentence rule.',
            'Hence emphasis in Hindi comes from particles and focus (ही, fronting), never from doubling the negator.',
          ],
          answer: 'वह नहीं आएगा — one negator per clause; नहीं नहीं is the polite refusal echo only.',
          figures: [{ caption: 'The negation machine this repair restores: subject + नहीं + echoed verb.', svg: hin4BSol1('Solution figure of the negation machine with three boxes subject nahiiN and echoed verb showing the one slot one word law that repairs the doubled negation') }],
        },
        {
          q: 'Render the emphatic denials in the literary register: (a) He will neither come nor write; (b) neither sun nor shade. Name the engine, and explain why neither sentence is a double negative.',
          solution: [
            'Take the engine: the literary pair न...न — one न before each denied item.',
            'Build (a): वह न आएगा, न लिखेगा (vo na āegā, na likhegā) — the first न denies आएगा, the second denies लिखेगा.',
            'Build (b): न सूरज न छाँह (na sūraj na chāṁh) — the pair denies two NOUNS, no verb present.',
            'Check the honesty: each न denies a DIFFERENT item — parallel denial, not reinforcement.',
            'Hence the pair is two words doing one job; the double-negative ban was never touched.',
          ],
          answer: '(a) वह न आएगा, न लिखेगा; (b) न सूरज न छाँह — the न...न pair: parallel denial, not reinforcement.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'क्या does double duty. Distinguish the two animals in क्या वह आएगा? versus उसने क्या खाया?, and state the position rule that tells them apart.',
          solution: [
            'Read sentence 1: क्या anchors sentence-initially — it is the yes-no OPERATOR, asking for a verdict (will he come: yes or no?).',
            'Read sentence 2: क्या holds the OBJECT slot between the agent and the verb — it is the WHAT word (what did he eat?).',
            'Take the rule: fronted operator, in-situ what — position is the whole difference.',
            'Check the answer shapes: sentence 1 expects हाँ / नहीं; sentence 2 expects a thing slotted where क्या stands (उसने रोटी खाया).',
            'Hence one sound, two grammatical animals, and the slot decides.',
          ],
          answer: 'क्या वह आएगा? = yes-no operator (fronted); उसने क्या खाया? = the what word (object slot).',
        },
        {
          q: 'Add the confirmation clamp: convert वह आएगा, उसने खाना खाया, and वह नहीं आएगा into agreement-seeking questions with है ना. Does the tag flip for the negative like English will he / won\u2019t he?',
          solution: [
            'Take the clamp\u2019s frame: है ना bolts clause-finally after the full sentence, comma before it.',
            'Sentence 1: वह आएगा, है ना? (vo āegā, hai nā? — he will come, won\u2019t he?).',
            'Sentence 2: उसने खाना खाया, है ना? — the clamp rides the perfective window untouched.',
            'Sentence 3: वह नहीं आएगा, है ना? — the tag does NOT flip for negatives; it is tone, not logic.',
            'Hence one clamp serves every polarity — the polite frame of the census, shortened to ना in speech.',
          ],
          answer: 'वह आएगा, है ना? / उसने खाना खाया, है ना? / वह नहीं आएगा, है ना? — the tag never flips.',
        },
        {
          q: 'Ask without moving anything: build the content questions for he will come (when?), you live (where?), and he ate (what?), verify each wh word sits in its answer slot, and mark the English-style error for one of them.',
          solution: [
            'Take the in-situ law: the wh word sits where its answer would stand — no movement.',
            'When: कब takes the time slot — वह कब आएगा? (vo kab āegā?), where कल would stand in the answer वह कल आएगा.',
            'Where: कहाँ takes the place slot — आप कहाँ रहते हैं? (āp kahāṃ rahte haiṃ?), between subject and verb.',
            'What: क्या takes the object slot — उसने क्या खाया? (usne kyā khāyā?).',
            'Mark the error: कब वह आएगा? is the English-style fronting — heard only as sharpened focus (lesson 4.1\u2019s marked register), never the exam default.',
            'Hence three questions, zero movement — the question is the answer\u2019s frame with one hole.',
          ],
          answer: 'वह कब आएगा? / आप कहाँ रहते हैं? / उसने क्या खाया? — all in situ; कब वह आएगा? is the marked error.',
          figures: [{ caption: 'The wh in-situ map: कब parked in its answer\u2019s slot.', svg: hin4BSol3('Solution figure of the wh in-situ map with slots vo, kab and aayega where the kab box is highlighted in situ with a stay arrow showing no movement') }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Run the full five-move drill on राम स्कूल जाएगा (Rām will go to school): negate, forbid (formal), ask yes-no (written route), ask with the wh word that targets the missing slot, and clamp with the tag.',
          solution: [
            'Take the base frame: राम स्कूल जाएगा (Rām skūl jāegā) — subject, place object, future जाएगा.',
            'Negate: राम स्कूल नहीं जाएगा (Rām skūl nahīṃ jāegā) — नहीं before the echoed verb, the ग promise intact.',
            'Forbid, formal rung: स्कूल मत जाइए (skūl mat jāiye) — मत + the āp imperative.',
            'Ask yes-no: क्या राम स्कूल जाएगा? — the क्या lid, nothing inside moved.',
            'Ask content: the missing slot is the TIME, so कब takes it — राम कब स्कूल जाएगा? (Rām kab skūl jāegā?, when will Ram go to school?) — in situ.',
            'Clamp: राम स्कूल जाएगा, है ना? — five engines, one frame, zero re-conjugation.',
          ],
          answer: 'राम स्कूल नहीं जाएगा; स्कूल मत जाइए; क्या राम स्कूल जाएगा?; राम कब स्कूल जाएगा?; राम स्कूल जाएगा, है ना?.',
        },
        {
          q: 'The agreeing twins: ask (a) how many books and (b) which book with the nouns किताबें (feminine plural) and किताब (feminine singular), and state which two family members agree and how.',
          solution: [
            'Take the census: 8 members, exactly 2 agree — कितना (how much/many) and कौन-सा (which).',
            'Build (a): आपके पास कितनी किताबें हैं? (āpke pās kitnī kitābeṃ haiṃ?) — कितना bows to the feminine plural as कितनी.',
            'Build (b): आप कौन-सी किताब पढ़ेंगे? (āp kaun-sī kitāb paṛheṃge?) — कौन-सा bows to the feminine singular as कौन-सी.',
            'Check the masculine twins: कितने लोग (how many people), कौन-सा शहर (which city).',
            'Hence the agreement is the noun\u2019s, borrowed by the question word — the echo law reaching into the wh family.',
          ],
          answer: 'कितनी किताबें? / कौन-सी किताब? — कितना and कौन-सा agree (कितना/कितनी/कितने; कौन-सा/कौन-सी/कौन-से).',
        },
        {
          q: 'A learner writes क्यों वह नहीं आएगा? for why will he not come? Diagnose the order error, give the lawful order for wh + negation in one sentence, and show the pipeline on this very frame.',
          solution: [
            'Read the learner\u2019s order: क्यों fronted to the sentence head — the English import.',
            'Take the law: the wh word stays in situ AFTER the subject; नहीं slots before the echoed verb.',
            'Give the pipeline: subject → wh → नहीं → echoed verb.',
            'Apply: वह क्यों नहीं आएगा? (vo kyoṃ nahīṃ āegā?, why will he not come?) — क्यों in slot, नहीं in slot, echo intact.',
            'Hence the two handbrakes stack in one fixed order, and neither disturbs the other.',
          ],
          answer: 'वह क्यों नहीं आएगा? — subject, wh in situ, नहीं, echoed verb: the lawful pipeline.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Prove from primitives that negation costs one word and no endings: run the present-habitual grid (मैं, वह, हम) positive and negative on the verb लिखना (to write), then diff the columns.',
          solution: [
            'Build the positives: मैं लिखता हूँ, वह लिखती है, हम लिखते हैं — echo ता/ती/ते by gender, aux by person.',
            'Apply the law: नहीं slots before each echoed verb.',
            'Build the negatives: मैं नहीं लिखता, वह नहीं लिखती, हम नहीं लिखते.',
            'Diff the columns: the echoes लिखता/लिखती/लिखते are identical; the aux choice is identical (and the aux may drop in the bare negative); the only addition is one नहीं.',
            'Hence negation is a slotting operation, not a re-conjugation — the diff is exactly one word wide.',
          ],
          answer: 'मैं नहीं लिखता / वह नहीं लिखती / हम नहीं लिखते — positive and negative differ by exactly one word.',
        },
        {
          q: 'Register essay (exam-style): justify the choice of negator in three contexts — a street warning to a friend, a couplet\u2019s parallel denial, a formal notice forbidding entry — naming the engine and the rung each time.',
          solution: [
            'Context 1, street warning to a friend: मत rides the तुम rung — वहाँ मत जाओ — the prohibitive stopping a live action, familiar register.',
            'Context 2, couplet: the न...न pair — न डर न दुख — the literary register\u2019s parallel denial; नहीं would break the metre\u2019s formal breath.',
            'Context 3, formal notice: नहीں in the declarative — प्रवेश निषिद्ध है... यहाँ नहीं खड़े होइए contrasts; the prohibition on the āp rung is मत जाइए or the nominal निषिद्ध.',
            'Check the honesty: no context doubled its negator; the refusal echo नहीं नहीं belongs to conversation, not notices.',
            'Hence the census is a register map: नहीं default, न literary pair, मत prohibitive on three rungs.',
          ],
          answer: 'मत जाओ (तुम) / न...न pair (literary) / नहीं + formal rung (notice) — job and register pick the negator.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Audit a five-line script and name every engine: (1) वह नहीं आएगा; (2) न बोले, न सुने; (3) यह मत छुइए; (4) क्या हम जीतेंगे?; (5) पीठ कहाँ दर्द करती है? Then verify each against the census.',
          solution: [
            'Line 1: नहीं before the echoed आएगा — the general negator, future, echo intact.',
            'Line 2: the literary न...न pair denying two verbs — न बोले, न सुने — parallel denial, written register.',
            'Line 3: मत छुइए — the prohibitive on the āp rung (the -इए tail), imperatives only.',
            'Line 4: क्या fronted — the yes-no operator route, the written default; the future\u2019s ग rides जीतेंगे.',
            'Line 5: कहाँ in situ between subject and verb — the wh law; the question is the answer\u2019s frame.',
            'Hence four engines in five lines — negator, pair, prohibitive, operator, wh — each lawful, none re-conjugated: the census audited.',
          ],
          answer: '1 नहीं (future); 2 न...न pair; 3 मत (āp rung); 4 क्या fronting; 5 कहाँ in situ — the census, audited.',
        },
        {
          q: 'Derive the full 22-frame census from primitives: count the नहीं frames, the न frames, the मत rungs, the yes-no routes, the wh members, the in-situ drills and the tag, then sum and cross-check against the figure.',
          solution: [
            'Count the negation: 3 नहीं frames (वह नहीं आएगा / मैं नहीं जाता / हम नहीं सोएँगे) + 2 न frames (वह न आएगा, न लिखेगा / न सूरज न छाँह) + 3 मत rungs (मत जा / जाओ / जाइए) = 8.',
            'Count the interrogation: 2 yes-no routes (क्या वह आएगा? / वह आएगा?) + 8 wh members (क्या कौन कहाँ कब कैसे कितना क्यों कौन-सा) + 3 in-situ drills (वह कब आएगा? / आप कहाँ रहते हैं? / उसने क्या खाया?) + 1 tag (है ना) = 14.',
            'Sum: 8 + 14 = 22 drilled frames.',
            'Cross-check the members: 3 + 2 + 3 + 2 + 8 + 3 + 1 = 22 — the arithmetic closes.',
            'Hence the census is exact: three negators, one honesty clause, two routes, eight words that stay home, one clamp.',
          ],
          answer: '3 + 2 + 3 + 2 + 8 + 3 + 1 = 22 drilled frames — the negation-interrogation census, exact.',
          figures: [{ caption: 'The 22-frame census strip, audited from primitives.', svg: hin4BSol4('Solution figure of the twenty-two frame census strip with seven boxes nahiiN three, na two, mat three, kyaa two, wh eight, in situ three and hai naa one summing to twenty-two drilled frames') }],
        },
      ] },
    ] },
  ],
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


export const chapter4: Chapter = {
  number: 4,
  slug: 'sentence-craft',
  title: 'The Sentence\u2019s Craft',
  summary:
    'The clause\u2019s architecture: the SOV core\u2019s discipline (the verb\u2019s final position with the honest exceptions — the question word and the emphasis\u2019s frontings); the negation\u2019s craft (the nahin, na, mat\u2019s register and the double negative\u2019s idiom); the interrogation\u2019s census (the kyaa-fronting, the tag\u2019s hai-na, the wh-family\u2019s positions); the relative-correlative\u2019s Hindi engine (the jo-vo, jahaa-vahaa, jaise-vaise pairs — the Sanskrit inheritance priced); the complex sentence\u2019s craft (the kii clause, the participle\u2019s subordination, the infinitive\u2019s purpose); and the word order\u2019s pragmatics (the topic\u2019s fronting, the focus\u2019s movement — the living word\u2019s flexibility priced).',
  status: 'complete',
  lessons: [lessonHin401, lessonHin402, lessonHin403, lessonHin404],
}
