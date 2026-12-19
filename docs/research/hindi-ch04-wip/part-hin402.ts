import type { Lesson } from '../../../src/data/library/types'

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
