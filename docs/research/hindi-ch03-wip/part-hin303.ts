import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 3 — lesson 3.3 "The Participles and the Compounds"
 * (SEAT C of the hindi-ch03 authoring swarm; task 4-C; ORCHESTRATOR-WRITES).
 *
 * The lesson carries the participle family (3 species: imperfective
 * -ta/-tii/-te/-tiin, perfective -yaa/-ii/-e/-iin, agentive -ne vaalaa),
 * the 4+4 adjectival grids, the 3-cell agentive drill, the 6-vector
 * compound census (kar denaa, kar lenaa, kar jaanaa, khaa jaanaa, paRh
 * Daalnaa, uTh baiThnaa) and the benefactive contrast pair (diyaa out /
 * liyaa in): 19 cells.
 *
 * Prefix law: every helper and figure function carries the hin3C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin3Cc = {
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
const hin3Cf = 'system-ui, sans-serif'
const hin3Cr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin3C SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin3CTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin3Cc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin3Cr(x)}" y="${hin3Cr(y)}" font-family="${hin3Cf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin3CDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin3Cc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin3Cr(x)}" y="${hin3Cr(y)}" font-family="${hin3Cf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Cc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin3Cr(x1)}" y1="${hin3Cr(y1)}" x2="${hin3Cr(x2)}" y2="${hin3Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin3CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin3Cr(x)}" y="${hin3Cr(y)}" width="${hin3Cr(w)}" height="${hin3Cr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin3CArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin3Cr(x)},${hin3Cr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin3CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Cc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin3CLine(x1, y1, x2, y2, color, w, dash) + hin3CArrowHead(x2, y2, a, color)
}

const hin3CPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin3Cc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin3CRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin3CTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin3CBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin3Cr(cx)}" cy="${hin3Cr(cy)}" r="9.5" fill="${hin3Cc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin3Cr(cx)}" y="${hin3Cr(cy + 4)}" font-family="${hin3Cf}" font-size="11" fill="${hin3Cc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`


/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the participle family tree: 3 species */
const hin3CFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 330, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the participle family: 3 species off one root', 13.5, hin3Cc.deep, 'middle', '700'))
  p.push(hin3CRect(280, 50, 140, 46, hin3Cc.panel2, hin3Cc.amber, 2, 10))
  p.push(hin3CDev(350, 80, 'खा (khā)', 16))
  p.push(hin3CTxt(350, 112, 'the root feeds all three', 9.5, hin3Cc.tealInk))
  const species: Array<[string, string, string, string, number, string]> = [
    ['imperfective', 'खाता / खाती / खाते / खातीं', 'the -त family: ongoing', 'adjectival: it echoes the noun', 80, hin3Cc.teal],
    ['perfective', 'खाया / खाई / खाए / खाईं', 'the -या family — done', 'the ne-window engine', 268, hin3Cc.orange],
    ['agentive', 'खाने वाला / वाली / वाले', 'the -ने वाला family — the doer', 'ने frozen; वाला echoes', 456, hin3Cc.amber],
  ]
  species.forEach((sp) => {
    const x = sp[4]
    p.push(hin3CRect(x, 150, 190, 128, hin3Cc.white, sp[5], 2, 10))
    p.push(hin3CTxt(x + 95, 174, sp[0], 12, sp[5], 'middle', '700'))
    p.push(hin3CDev(x + 95, 204, sp[1], 12.5))
    p.push(hin3CTxt(x + 95, 230, sp[2], 9.5, hin3Cc.ink))
    p.push(hin3CTxt(x + 95, 250, sp[3], 9.5, hin3Cc.tealInk))
    p.push(hin3CArrow(350, 120, x + 95, 146, hin3Cc.green, 2))
  })
  p.push(hin3CRect(30, 292, 640, 26, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 309, 'one root, three species — the endings decide the job', 11, hin3Cc.deep, 'middle', '700'))
  return hin3CSvg(700, 340, label, p.join(''))
}

/* F2 — the imperfective echo grid on 4 nouns */
const hin3CFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 300, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the imperfective echo grid: दौड़त- bare, the ending obeys the noun', 13.5, hin3Cc.deep, 'middle', '700'))
  const cells: Array<[string, string, string, string]> = [
    ['दौड़ता घोड़ा', 'dauṛtā ghoṛā', 'm.sg', 'the stallion running'],
    ['दौड़ती गाय', 'dauṛtī gāy', 'f.sg', 'the cow running'],
    ['दौड़ते घोड़े', 'dauṛte ghoṛe', 'm.pl', 'the stallions running'],
    ['दौड़ती गायें', 'dauṛtī gāyeṃ', 'f.pl', 'the cows running'],
  ]
  cells.forEach((c, i) => {
    const x = 34 + (i % 2) * 340
    const y = 56 + Math.floor(i / 2) * 92
    p.push(hin3CRect(x, y, 320, 78, i % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, i === 1 || i === 3 ? hin3Cc.orange : hin3Cc.teal, 2, 10))
    p.push(hin3CDev(x + 160, y + 34, c[0], 16))
    p.push(hin3CTxt(x + 160, y + 56, c[1], 9.5, hin3Cc.tealInk))
    p.push(hin3CPill(x + 24, y + 22, c[2], i === 1 || i === 3 ? hin3Cc.orange : hin3Cc.teal, 10.5))
    p.push(hin3CTxt(x + 160, y + 72, c[3], 9, hin3Cc.ink))
  })
  p.push(hin3CRect(30, 250, 640, 36, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 268, '3 distinct forms cover 4 cells — f.pl shares f.sg (दौड़ती twice)', 11.5, hin3Cc.deep, 'middle', '700'))
  p.push(hin3CTxt(350, 280, 'the same sharing chapter 2 taught on the adjectives — the participle is an adjective in job', 9.5, hin3Cc.tealInk))
  return hin3CSvg(700, 312, label, p.join(''))
}

/* F3 — the vector nuance wheel: 6 frames */
const hin3CFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 400, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the compound-verb vectors: 6 frames, 6 shades of done', 13.5, hin3Cc.deep, 'middle', '700'))
  const vectors: Array<[string, string, string, string]> = [
    ['कर देना', 'completion FOR ANOTHER', 'the deed done, thoroughly, outward', hin3Cc.teal],
    ['कर लेना', 'benefit TO SELF', 'the deed done for one\u2019s own sake', hin3Cc.orange],
    ['कर जाना', 'done DESPITE', 'against odds, the deed lands anyway', hin3Cc.amber],
    ['खा जाना', 'eaten UP', 'up-termination — gone entirely', hin3Cc.red],
    ['पढ़ डालना', 'read OFF', 'vivid-quick, one dash through', hin3Cc.lime],
    ['उठ बैठना', 'sat UP with a start', 'the sudden jar into action', hin3Cc.deep],
  ]
  vectors.forEach((v, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 40 + col * 330
    const y = 54 + row * 100
    p.push(hin3CRect(x, y, 310, 86, row % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, v[3], 2, 10))
    p.push(hin3CDev(x + 90, y + 40, v[0], 15.5))
    p.push(hin3CTxt(x + 200, y + 36, v[1], 9.5, v[3], 'middle', '700'))
    p.push(hin3CTxt(x + 200, y + 54, v[2], 9, hin3Cc.tealInk, 'middle'))
    p.push(hin3CTxt(x + 155, y + 74, 'root + vector verb', 8.5, hin3Cc.ink))
  })
  p.push(hin3CRect(30, 356, 640, 32, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 376, 'the root names the action; the vector verb names the SHADE', 11.5, hin3Cc.deep, 'middle', '700'))
  return hin3CSvg(700, 410, label, p.join(''))
}

/* F4 — the benefactive split board */
const hin3CFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 688, 280, hin3Cc.paper, hin3Cc.green, 1.6, 12))
  p.push(hin3CTxt(350, 32, 'the benefactive split: देना sends the benefit OUT, लेना pulls it IN', 13.5, hin3Cc.deep, 'middle', '700'))
  p.push(hin3CRect(30, 60, 300, 120, hin3Cc.white, hin3Cc.teal, 2, 10))
  p.push(hin3CDev(180, 96, 'मैंने उसके लिए खत लिख दिया', 13))
  p.push(hin3CTxt(180, 124, 'maiṃne uske lie khat likh diyā', 9.5, hin3Cc.tealInk))
  p.push(hin3CTxt(180, 148, 'I wrote the letter FOR HIM', 10, hin3Cc.teal, 'middle', '700'))
  p.push(hin3CArrow(200, 190, 260, 232, hin3Cc.teal, 2.4))
  p.push(hin3CTxt(236, 224, 'OUT', 11, hin3Cc.teal, 'middle', '700'))
  p.push(hin3CRect(358, 60, 300, 120, hin3Cc.panel2, hin3Cc.orange, 2, 10))
  p.push(hin3CDev(508, 96, 'मैंने अपने लिए खत लिख लिया', 13))
  p.push(hin3CTxt(508, 124, 'maiṃne apne lie khat likh liyā', 9.5, hin3Cc.tealInk))
  p.push(hin3CTxt(508, 148, 'I wrote the letter FOR MYSELF', 10, hin3Cc.orange, 'middle', '700'))
  p.push(hin3CArrow(470, 232, 510, 190, hin3Cc.orange, 2.4))
  p.push(hin3CTxt(464, 200, 'IN', 11, hin3Cc.orange, 'middle', '700'))
  p.push(hin3CRect(30, 236, 640, 32, hin3Cc.panel, hin3Cc.sep, 1.8, 8))
  p.push(hin3CTxt(350, 256, 'दिया ends line one; लिया ends line two — the vectors carry the benefit\u2019s direction', 11, hin3Cc.deep, 'middle', '700'))
  return hin3CSvg(700, 292, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin3CSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 478, 150, hin3Cc.paper, hin3Cc.teal, 1.6, 10))
  p.push(hin3CTxt(245, 30, 'the echo-sharing law', 12, hin3Cc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [['m.sg', 'दौड़ता', '1 form'], ['f.sg', 'दौड़ती', 'shared'], ['m.pl', 'दौड़ते', '1 form'], ['f.pl', 'दौड़ती', 'shared']]
  rows.forEach((r, i) => {
    const x = 26 + (i % 4) * 114
    p.push(hin3CRect(x, 52, 106, 60, i === 1 || i === 3 ? hin3Cc.panel2 : hin3Cc.white, i === 1 || i === 3 ? hin3Cc.orange : hin3Cc.teal, 1.8, 8))
    p.push(hin3CTxt(x + 53, 72, r[0], 10.5, hin3Cc.ink, 'middle', '700'))
    p.push(hin3CDev(x + 53, 98, r[1], 13))
    p.push(hin3CTxt(x + 53, 108, r[2], 8, hin3Cc.tealInk))
  })
  p.push(hin3CTxt(245, 140, '4 cells, 3 forms — the chapter-2 sharing rides the participle', 9.5, hin3Cc.tealInk, 'middle', '600'))
  return hin3CSvg(490, 162, label, p.join(''))
}

const hin3CSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 478, 150, hin3Cc.paper, hin3Cc.orange, 1.6, 10))
  p.push(hin3CTxt(245, 30, 'the agentive mint: बोलने वाला', 12, hin3Cc.deep, 'middle', '700'))
  const cells: Array<[string, string]> = [['बोलने वाला', 'm.sg — the speaker'], ['बोलने वाली', 'f.sg — the speaker (f)'], ['बोलने वाले', 'm.pl — the speakers']]
  cells.forEach((c, i) => {
    const y = 48 + i * 32
    p.push(hin3CRect(30, y, 300, 26, i % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, hin3Cc.orange, 1.6, 6))
    p.push(hin3CDev(120, y + 19, c[0], 11.5))
    p.push(hin3CTxt(240, y + 19, c[1], 9, hin3Cc.ink, 'start'))
  })
  p.push(hin3CTxt(245, 142, 'बोलने never moves — only वाला echoes', 9.5, hin3Cc.tealInk, 'middle', '600'))
  return hin3CSvg(490, 162, label, p.join(''))
}

const hin3CSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3CRect(6, 6, 478, 150, hin3Cc.paper, hin3Cc.amber, 1.6, 10))
  p.push(hin3CTxt(245, 30, 'the 6-vector census, countable', 12, hin3Cc.deep, 'middle', '700'))
  const rows: Array<[string, string]> = [['कर देना', 'out-completion'], ['कर लेना', 'in-benefit'], ['कर जाना', 'despite-done'], ['खा जाना', 'up-eaten'], ['पढ़ डालना', 'quick-dash'], ['उठ बैठना', 'sudden-start']]
  rows.forEach((r, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 30 + col * 224
    const y = 46 + row * 26
    p.push(hin3CRect(x, y, 210, 22, (row + col) % 2 === 0 ? hin3Cc.white : hin3Cc.panel2, hin3Cc.amber, 1.4, 6))
    p.push(hin3CDev(x + 70, y + 16, r[0], 10.5))
    p.push(hin3CTxt(x + 180, y + 16, r[1], 8.5, hin3Cc.tealInk, 'start'))
  })
  p.push(hin3CTxt(245, 142, '6 frames = the vector census of lesson 3.3', 9.5, hin3Cc.ink, 'middle', '600'))
  return hin3CSvg(490, 162, label, p.join(''))
}

// __FIGS__

export const lessonHin303: Lesson = {
  id: 'hin-participles-compounds',
  number: '3.3',
  title: 'The Participles and the Compounds',
  concepts: [
    'the 3-species participle family off one root',
    'the imperfective echo grid: 4 cells, 3 forms',
    'the perfective participle as the ne-window engine',
    'the agentive बोलने वाला: the doer mint',
    'the 6-vector compound census',
    'the benefactive split: देना out, लेना in',
  ],
  objectives: [
    'Identify the 3 participle species and their ending sets.',
    'Deploy imperfective and perfective participles as adjectives with the 4-cell echo.',
    'Mint the agentive with the immobile ने stem and the echoing वाला.',
    'Choose among the 6 compound vectors by shade, and split देना/लेना by benefit direction.',
  ],
  prerequisites: ['hin-transitive-ne-rule'],
  sources: ['hin-ch03-ground'],
  blocks: [
    { kind: 'heading', text: 'The Root\u2019s Three Masks' },
    { kind: 'para', text: 'Lesson 3.1 built tenses on the root; this lesson lets the root step out of the verb word and wear masks. A participle (कृदन्त, kṛdanta in the Sanskrit tradition) is a verb dressed as another part of speech — usually an adjective — and Hindi runs three species of them off every root: the imperfective (दौड़ता, dauṛtā — running), the perfective (खाया, khāyā — eaten) and the agentive (बोलने वाला, bolne vālā — the one who speaks). The census of this lesson is small and complete: 3 species, 4+4 adjectival cells, 3 agentive cells, 6 compound vectors, 2 benefactive lines — 19 cells — and every cell reuses machinery you already own. The participle is where Hindi\u2019s verb system and its adjective system meet, and the meeting is seamless because both run the same echo.' },
        { kind: 'para', text: 'One orientation before the census: the participle family answers the question \u201cwhat is a verb doing outside a verb\u2019s job?\u201d English knows the move well \u2014 \u201cthe running water\u201d, \u201cthe broken window\u201d \u2014 but Hindi runs it with more discipline and more productiveness: every verb in the language, without exception, can wear all three masks, and each mask keeps the verb\u2019s aspect while borrowing the adjective\u2019s echo. The three masks also split the labour cleanly: the imperfective describes the doer or thing IN ACTION (\u0926\u094c\u0921\u093c\u0924\u093e \u0918\u094b\u0921\u093c\u093e); the perfective describes the thing the action LANDED ON (\u0916\u093e\u092f\u093e \u0916\u093e\u0928\u093e, the eaten food) and powers the perfective windows of lesson 3.2; the agentive names the DOER as a person-category (\u0916\u093e\u0928\u0947 \u0935\u093e\u0932\u093e, the eater). Hold that split \u2014 in-action, landed-on, doer \u2014 and the entire family organises itself in the mind.' },
    { kind: 'para', text: 'The family\u2019s productivity is its deepest feature: any new verb the reader ever meets will mint all three masks by the same laws. Take \u0916\u0947\u0932\u0928\u093e (khel\u0101, to play): \u0916\u0947\u0932\u0924\u093e \u092c\u091a\u094d\u091a\u093e (khelt\u0101 bacc\u0101, the playing child), \u0916\u0947\u0932\u093e \u092e\u0948\u091a (khel\u0101 m\u0101ch, the played match), \u0916\u0947\u0932\u0928\u0947 \u0935\u093e\u0932\u093e (khelne v\u0101l\u0101, the player), \u0916\u0947\u0932 \u0921\u093e\u0932\u093e (khel \u1e0d\u0101l\u0101, played off in a dash). Four forms, minted without consulting anything but the census. This productivity is the reason the lesson drills CELLS and LAWS rather than word lists: a vocabulary card teaches one verb\u2019s forms; the census teaches the mint that all verbs share. The exam items are drawn from the regular mint precisely because the boards test the system, not the exceptions \u2014 the exceptions (\u0917\u092f\u093e, \u0915\u093f\u092f\u093e) are famous exactly because they are rare.' },
    { kind: 'callout', tone: 'definition', title: 'Participle (कृदन्त, kṛdanta) — the formal definition', text: 'A participle is a verbal adjective: a form built on a verb root that inflects like an adjective (echoing gender and number) while carrying the verb\u2019s aspect. Hindi\u2019s three species: the IMPERFECTIVE participle (root + ता/ती/ते/तीं) marks the action as ongoing or habitual and modifies the noun performing it; the PERFECTIVE participle (root + या/ई/ए/ईं) marks the action as completed and modifies the noun it lands on — and is the very engine the ne-windows run on; the AGENTIVE participle (oblique infinitive + ने वाला) names the DOER of the action. All three appear inside the lesson\u2019s 19-cell census, and all three obey the chapter-2 adjective echo without modification.' },
    { kind: 'para', text: 'The imperfective first. Take the root दौड़ (dauṛ, run), stamp the -त family, and you hold a mobile modifier: दौड़ता घोड़ा (dauṛtā ghoṛā, the running horse — masculine singular), दौड़ती गाय (dauṛtī gāy, the running cow), दौड़ते घोड़े (dauṛte ghoṛe, the running horses), दौड़ती गायें (dauṛtī gāyeṃ, the running cows). The grid is the chapter-2 adjective grid exactly — 4 cells, 3 distinct forms, the feminine plural sharing the feminine singular — because the participle IS an adjective in job, wearing verb aspect. The root never inflects: दौड़त- stays constant, and only the ending obeys the noun. Drill the grid on a second root (पढ़ता बच्चा, paṛhtā baccā, the studying child; पढ़ती लड़की, the studying girl) and the reflex is set: participle = root + त + the adjective echo.' },
    { kind: 'para', text: 'Where the imperfective participle actually lives: everywhere the language describes the world mid-flow. Signboards, news captions and classroom speech run on it — बढ़ता शहर (baṜhʼtā shahar, the growing city), खुलता मामला (khultā māmlā, the opening case), प्रतीक्षा करती भीड़ (pratīkṣā kartī bheṜ, the waiting crowd) are all participle phrases. The participle also anchors Hindi’s most common existential frame: खड़ी है (khaṟī hai, is standing) and बैठी है (baiṭhī hai, is sitting) are participle-plus-aux constructions that English renders as simple verbs but Hindi treats as a state described by an adjective before a copula. This is the bridge between lesson 3.1’s continuous and the plain participle: the continuous adds रहा (the staying-participle) because the action FLIES; the bare participle with है because the state HOLDS. Read a page of Hindi prose and half the descriptive weight rides these adjectival forms.' },
    { kind: 'figure', caption: 'The participle family tree: one root, three species — the imperfective -त family, the perfective -या family (the ne-window engine) and the agentive -ने वाला family.', svg: hin3CFig1('The participle family tree with three species branches: imperfective khaataa, perfective khaayaa and agentive khaane vaalaa, all off the khaa root') },
    { kind: 'heading', text: 'The Perfective as Adjective — and as Engine' },
    { kind: 'para', text: 'The perfective participle wears two hats, and the lesson\u2019s job is to show them as one. Hat one: the adjective. टूटा मंच (ṭūṭā mañc, the broken platform), टूटी कुर्सी (ṭūṭī kursī, the broken chair), टूटे मंच (the broken platforms), टूटी कुर्सियाँ (the broken chairs) — the 4-cell echo again, the -या family running on the root टूट (ṭūṭ, break). Hat two: the engine of lesson 3.2. Every ne-window sentence is built on this participle — लड़के ने रोटी खाई is literally "the boy having-eaten the bread" — and its echo redirects to the object exactly because the participle\u2019s old habit was to agree with whatever it modified. One form, two hats: modify a noun directly (टूटी कुर्सी) and it echoes that noun; anchor a ne-sentence and it echoes the object. Learners who meet the two hats separately treat them as unrelated facts; the census shows they are the same fact at two jobs.' },
    { kind: 'para', text: 'The perfective participle earns a third minor hat worth naming: the STATIVE reading with है. खड़ी गाड़ी (khaṟī gāṟī, the stopped car) describes a car that has come to rest — and गाड़ी खड़ी है (the car is stopped) reports the RESULT STATE, not the event: the stopping happened sometime, and what matters now is the rest. English “is stopped” carries exactly this ambiguity, and Hindi resolves it the same way — the perfective participle plus है reads the standing result, while the perfect of lesson 3.1 reports the fresh completion. The boards’ comprehension passages lean on this line: a स्थित (stative) sentence describes a scene, an eventive one narrates a news beat — and the participle’s frame is the switch between them.' },
    { kind: 'para', text: 'The agentive completes the family. Take the infinitive\u2019s oblique form (खाने, khāne — the ना flips to ने before a postposition, chapter 2\u2019s law) and bolt on वाला (vālā, literally "owner" — the same वाला that marks association in chapter 2\u2019s vocabulary): खाने वाला (khāne vālā, the eater — the one who eats). The drill census runs three cells: बोलने वाला (the speaker, masculine), बोलने वाली (feminine), बोलने वाले (plural). The stem NEVER moves — बोलने is frozen — and only वाला echoes the person: the agentive is a doer-mint, and it doubles as the imminent-future ("the one about to...") in the right context. The वाला\u2019s owner-etymology is worth saying aloud: Hindi names the doer as the ACTION\u2019S OWNER — a small philosophy embedded in the mint.' },
    { kind: 'para', text: 'The वाला mint earns its keep across the whole vocabulary, not just in participles — and knowing its other jobs sharpens the participle sense. In chapter 2’s association register, दुकान वाला (dukān vālā, the shop one) means the shopkeeper; बड़ी डिब्बी वाली घड़ी names the big-dial clock. In the imminent-future reading, वाला paints about-to: कहानी कहने वाला (kahānī kahne vālā) is both the storyteller-by-trade AND the one about to tell the story — context picks the reading, and neither reading disturbs the mint. The participle agentive is therefore one face of a general association word — Hindi’s equivalent of English’s productive -er and -ing combos fused into one flexible suffix. When a reader meets वाला in the wild, the question is never “what does वाला mean?” — it is “what does it own here?”' },
    { kind: 'figure', caption: 'The imperfective echo grid: the दौड़त- root bare across all four cells, the ending obeying the noun — 3 distinct forms over 4 cells, f.pl sharing f.sg.', svg: hin3CFig2('The imperfective echo grid on four nouns: daurtaa ghoda, daurtii gaay, daurte ghode and daurtii gaayem with the three distinct forms counted') },
    { kind: 'heading', text: 'The Compound Craft: Root + Vector' },
    { kind: 'para', text: 'Hindi\u2019s finest shade-machinery is the compound verb (हिन्दी की संयुक्त क्रिया, saṃyukt kriyā): a main verb root plus a VECTOR verb — देना (give), लेना (take), जाना (go), डालना (dash), उठना (rise), बैठना (sit) — that has lost its dictionary meaning and now paints the ACTION\u2019S MANNER. The census runs 6 frames. कर देना (kar denā): the deed done THOROUGHLY and FOR ANOTHER — मैंने उसके लिए खत लिख दिया (I wrote the letter for him — done, complete, a favour out). कर लेना (kar lenā): the deed done FOR ONESELF — मैंने अपने लिए खत लिख लिया (I wrote the letter for myself — the benefit flows in). कर जाना (kar jānā): done DESPITE — बोल गया (he spoke after all, against the odds). खा जाना (khā jānā): eaten UP, entirely — चूहे ने सारा खाना खा लिया... rather खा गया: the up-completion of eating. पढ़ डालना (paṛh ḍālnā): read OFF in one vivid dash — उसने पूरा पत्र पढ़ डाला. उठ बैठना (uṭh baiṭhnā): to sit UP with a start — बच्चा उठ बैठा (the child sat up suddenly). Six frames, six shades of the same root actions.' },
    { kind: 'para', text: 'The benefactive split — देना versus लेना — is the compound system\u2019s deepest line and the one the boards test. The pair of drilled lines: मैंने उसके लिए खत लिख दिया (maiṃne uske lie khat likh diyā — the letter written FOR HIM: the benefit flows OUT, देना\u2019s giving) against मैंने अपने लिए खत लिख लिया (maiṃne apne lie khat likh liyā — the letter written FOR MYSELF: the benefit flows IN, लेना\u2019s taking). One letter of difference — दिया versus लिया — and a whole social geometry flips: favour-given versus favour-kept. The vector\u2019s choice is not grammar pedantry; it is how Hindi speakers announce whose interest an action serves. Learn to hear the difference and a large part of Hindi\u2019s politeness — who does what for whom — becomes audible.' },
    { kind: 'para', text: 'The social reading extends to praise, blame and excuse. \u0932\u093f\u0916 \u0926\u093f\u092f\u093e said of a colleague means the favour was done; \u0932\u093f\u0916 \u0932\u093f\u092f\u093e means the work was claimed and kept. Parents say \u0916\u093e \u0932\u094b (kh\u0101 lo \u2014 eat up, take-for-yourself) with affection because \u0932\u0947\u0928\u093e frames the food as a gift being received; hosts say \u0916\u093e \u091c\u093e\u090f (kh\u0101 j\u0101iye \u2014 eat up entirely) to honour the appetite. The vectors also carry blame: \u0921\u093e\u0932 \u0926\u093f\u092f\u093e (painted it on someone) and \u0916\u093e \u0917\u092f\u093e (polished it off, uninvited) carry the sting in the vector, not the root. The census\u2019s six frames therefore read as a small social lexicon \u2014 and in the comprehension passages of CUET and the boards, questions about a character\u2019s INTENT are answered from exactly these markers.' },
    { kind: 'para', text: 'The compound\u2019s syntax has one law worth pinning: the TENSE lives on the VECTOR, never on the root. The main verb root appears in its bare or perfective-converted form, and every tense-aspect marker — the future’s ग, the continuous’s रहा, the habitual’s ता — attaches to the vector verb: कर देगा (kar degā, will get done-for-another), कर दे रहा है (is in the middle of doing-out), कर लेता है (habitually does-for-self). The compound is grammatically ONE verb wearing two clothes — negation, tense, echo all resolve on the vector — and the ने windows of lesson 3.2 treat the compound as a single transitive: मैंने पूरा पत्र पढ़ डाला (maĩne pūrā patra paṝh ḍālā, I read off the whole letter) runs the full ergative apparatus. So the learner’s checklist is: pick the shade, mint the root+vector pair, and conjugate the VECTOR by the lesson-3.1 census — the root never conjugates at all.' },
    { kind: 'figure', caption: 'The vector nuance wheel: 6 compound frames with their shades — the root names the action, the vector verb names the manner of done.', svg: hin3CFig3('The vector nuance wheel with six compound frames: kar denaa, kar lenaa, kar jaanaa, khaa jaanaa, paRha Daalanaa and uTh baiThnaa with their shades labelled') },
    { kind: 'table', caption: 'The vector census: 6 frames with the root, the vector verb and the shade each paints.', head: ['frame', 'root + vector', 'shade painted', 'drilled line'], rows: [
      ['कर देना', 'कर + देना', 'completion for another', 'मैंने उसके लिए खत लिख दिया'],
      ['कर लेना', 'कर + लेना', 'benefit to self', 'मैंने अपने लिए खत लिख लिया'],
      ['कर जाना', 'कर + जाना', 'done despite', 'बोल गया — spoke after all'],
      ['खा जाना', 'खा + जाना', 'up-completion, gone', 'सारा खाना खा गया'],
      ['पढ़ डालना', 'पढ़ + डालना', 'vivid-quick dash', 'पूरा पत्र पढ़ डाला'],
      ['उठ बैठना', 'उठ + बैठना', 'sudden start', 'बच्चा उठ बैठा'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE grammar section tests the participle echo directly (fill the blank: दौड़ती ____ for a feminine noun) and the compound verbs as the वाक्य प्रयोग (use in a sentence) items — कर देना and कर लेना are the two most-demanded frames, and the दिया/लिया contrast IS the answer key. CUET(UG)\u2019s Hindi comprehension rewards the same skill from the reading side: a passage\u2019s compound verbs carry the narrator\u2019s stance (who benefits, what got done anyway), and candidates who read only the main verb lose the stance. The UPSC compulsory Hindi paper\u2019s प्रयोग items ask for compound-verb sentences by shade; the 6-frame census plus the benefactive split is the complete answer bank. The agentive वाला appears in the पहचान (identify) items: बोलने वाला as कर्ता-वाचक (agent-marking) is a standing one-mark question.' },
    { kind: 'callout', tone: 'warn', title: 'The ता-participle is not a present tense', text: 'The most common boundary error: reading the adjectival participle as a finite verb. दौड़ता घोड़ा (the running horse) has NO tense and NO person — it is an adjective phrase, and it needs a finite verb to make a sentence: दौड़ता घोड़ा थक गया (the running horse got tired). Writing दौड़ता घोड़ा as a complete sentence is the classic fragment error. The test is mechanical: a participle-modified noun is a noun phrase — ask "and then what?" If the sentence stops there, the participle has eaten the verb\u2019s job and the sentence needs a finite verb added. The same defence covers the perfective adjective (टूटी कुर्सी is a chair, not an event) — only the ne-window usage (lesson 3.2) makes the perfective finite.' },
    { kind: 'para', text: 'The boundary between the participle and the INFINITIVE completes the map. खाना (khānā) is the verbal noun — the action as a thing (lesson 3.1’s noun-side): खाना ले कर आएँ (khānā le kar āẽ, bring the food) treats the eating as merchandise. खाया खाना (khāyā khānā, the eaten food) treats it as done goods, the perfective participle modifying the noun. The pair खाना बनाना (to make food — the activity) versus बनाया खाना (the made food — the product) shows the switch in one frame: infinitive = the doing, participle = the done. Boards test the switch as पदबंध (word-choice) items, and the honest reflex is: ask whether the sentence wants the ACT or its RESULT.' },
    { kind: 'callout', tone: 'insight', title: 'Why vectors exist at all', text: 'English hides manner inside adverbs — ate up, read off, sat up quickly. Hindi promotes manner into VERBS: the vector verb is a full grammatical citizen with its own slot, and its choice is as obligatory as tense. This is why Hindi speech feels so vivid: every action arrives pre-shaded — done-for-you (देना), grabbed-for-me (लेना), forced-through (जाना), demolished (डालना). The linguist\u2019s term is "light verb construction", but the learner\u2019s term is simpler: the second verb is the ACTION\u2019S MOOD RING. When you can choose between लिख दिया and लिख लिया with intent, you are no longer translating Hindi — you are conducting it. That is the register this lesson\u2019s census buys.' },
    { kind: 'callout', tone: 'historical', title: 'वाला\u2019s journey from owner to maker-of-doers', text: 'The agentive\u2019s वाला descends from the Sanskrit-Prakrit line of "owner, possessor" words — the same वाला that survives in compound nouns for trades and associations (दुकानदार\u2019s cousin register, the वाले of होलीवाले "the Holi people"). Over the middle period the word widened from owning THINGS to being the AGENT ASSOCIATED WITH an action — the owner of the deed — and grammaticalised into the agentive mint. The vector verbs travelled a parallel road: full motion and transfer verbs (go, give, take) eroded into aspect-and-benefit markers, exactly as the auxiliary honaa eroded into the tense engine of lesson 3.1. Hindi\u2019s modern elegance is built from worn-down workhorses — the census of this lesson is their retirement gallery, still on duty.' },
    { kind: 'para', text: 'One register note closes the family: the PRONOUN objects inside compound frames. मुझे देख लेना (mujhe dekh lenā, to take a look at me) shows the fused को-form riding before the compound, and the irregular perfective किया of करना carries the compound’s past: मैंने यह काम कर लिया (maĩne yah kām kar liyā, I got this work done for myself) — the लिया is the compound’s past, not किया’s. Learners sometimes double-mark the past (किया लिया) — wrong, the vector owns the tense. Drill the three frames कर दिया, कर लिया, कर देगा and the whole compound tense-system transfers from lesson 3.1 without modification.' },
    { kind: 'para', text: 'The वाले-of-people register deserves its civic beat, because it is how Hindi names communities and their associations. होलीवाले (holīvāle, the Holi people — the Holi players), दिल्लीवाले (dillīvāle, the Delhi folk), खेल देखने वाले (khel dekhne vāle, the match-watchers) — the same mint that names doers names belonging. News Hindi and the street both run it: रेल लाईन रोकने वाले लोग (rail line rokne vāle log, the people blocking the rail line) is the standard protest-report phrase. The agentive participle is thus the language’s standing solution to “the people who ___” — and in exam comprehension it is the phrase most worth underlining, because it compresses a full relative clause into two words.' },
    { kind: 'para', text: 'The compounds’ behaviour under negation and tense is the final mechanical check, and it is uniform: the negator and the TAM markers all sit on the vector. लिख दिया becomes नहीं लिख दिया (nahīṃ likh diyā — नहीं before the compound); the future is लिख देगा (likh degā); the continuous is लिख दे रहा है; the habitual is लिख देता है. The root लिख stays bare in every frame — only the vector conjugates. Drill the 3×2 grid (कर देना/कर लेना × past/future/continuous) and the whole compound system rides lesson 3.1’s census unchanged: same aux endings, same ग promise, same रहा carrier, same नहीं slot — now painting shades instead of bare actions.' },
    { kind: 'para', text: 'A closing reading strategy binds the family. When a sentence carries more than one verb-form, sort them by mask before parsing: participle-adjectives first (they decorate nouns and own the adjective echo), compound vectors second (they shade the main action and own the tense), and the finite verb last (it anchors the clause). In थकी लड़की ने पानी पी लिया (thakī laṛkī ne pānī pī liyā, the tired girl drank up the water) — the audit runs: थकी is the participle on the girl; पी is the bare root; लिया is the vector carrying the past and the self-benefit shade. Three masks, one clause, all lawful — and the audit is now the reader’s reflex.' },
    { kind: 'para', text: 'A note on the compound’s politeness work closes the register. खा लीजिये (khā lījiye, please eat — with the respectful लीजिये) and बैठ जाइए (baiṭh jāiye, please sit) run the लेना/जाना vectors inside the honourific imperatives: the same machinery that shades benefits shades requests. लेना in a request softens it (take-for-yourself = be my guest); देना in a promise commits the speaker (मैं कर दूँंगा, I WILL get it done — for you). This is why the compound census belongs to the speaking chapters as much as to the grammar ones: the vectors are where Hindi’s etiquette lives. A learner who commands the 6 frames does not just parse prose faster — they host guests, make promises and soften requests like a speaker rather than like a translator.' },
    { kind: 'formula', name: 'The participle mint, compressed', latex: '\\mathrm{participle} = \\text{root} + \\begin{cases} \\text{ता/ती/ते/तीं} & \\text{imperfective} \\\\ \\text{या/ई/ए/ईं} & \\text{perfective} \\\\ \\text{ने वाला/वाली/वाले} & \\text{agentive} \\end{cases}', note: 'the imperfective and perfective inflect like adjectives (4 cells, 3 forms, f.pl = f.sg); the agentive freezes the ने stem and inflects only वाला. The compound craft adds a vector verb after the root: कर देना / कर लेना / कर जाना / खा जाना / पढ़ डालना / उठ बैठना.' },
    { kind: 'derivation', title: 'The register arithmetic: 4 + 4 + 3 + 6 + 2 = 19', statement: 'Derive the lesson\u2019s 19-cell census from its five components and verify the total.', steps: [
      { label: 'Count the imperfective cells', explanation: 'the दौड़ grid on 4 nouns: दौड़ता, दौड़ती, दौड़ते, दौड़ती — 4 cells.' },
      { label: 'Count the distinct forms', explanation: 'दौड़ता / दौड़ती / दौड़ते = 3 distinct forms; the f.pl shares the f.sg दौड़ती.' },
      { label: 'Count the perfective cells', explanation: 'the टूट grid: टूटा, टूटी, टूटे, टूटी — 4 cells on the second root.' },
      { label: 'Count the agentive cells', explanation: 'बोलने वाला / वाली / वाले = 3 cells; the बोलने stem frozen in all three.' },
      { label: 'Count the vector frames', explanation: 'कर देना, कर लेना, कर जाना, खा जाना, पढ़ डालना, उठ बैठना = 6 frames.' },
      { label: 'Count the benefactive lines', explanation: 'the दिया-out line and the लिया-in line = 2 drilled sentences.' },
      { label: 'Sum', explanation: '4 + 4 + 3 + 6 + 2 = 19 cells — the lesson\u2019s full register.' },
    ], result: '19 cells across 5 components — the participle-and-compound census this chapter holds the learner to.' },
    { kind: 'example', title: 'One root, three masks: पढ़ (paṛh, read)', steps: [
      'Imperfective mask: पढ़ता बच्चा (paṛhtā baccā, the studying child) — adjective echo, no tense.',
      'Perfective mask: पढ़ी किताब (paṛhī kitāb, the read book — the book that got read) — adjective echo on the done side.',
      'Agentive mask: पढ़ने वाला (paṛhne vālā, the reader — the one who reads) — frozen stem, echoing वाला.',
      'Compound frame: पढ़ डाला (paṛh ḍālā, read off in one dash) — the vector paint.',
      'Hence one root wears four different jobs before lunch — the census in action.',
    ], answer: 'पढ़ता / पढ़ी / पढ़ने वाला / पढ़ डाला — four masks off one root, each with its own echo law.' },
    { kind: 'para', text: 'The participle also carries the work that English assigns to relative clauses, which is why it is a compression tool as much as a mask. English: “the letter that was written yesterday”. Hindi: कल लिखी पत्र (kal likhī patra) — one perfective participle, no clause machinery. “The girl who is singing” becomes गाती लड़की (gātī laṛkī); “the man sitting there” becomes वहां बैठे आदमी (vahā̃ baiṭhe ādmī). The participle phrase stands before the noun it paints, exactly like an adjective, and the reader unpacks it at speed. This compression explains why Hindi prose moves so fast once the participle reflex is set — and it explains the exam habit of asking candidates to JOIN sentences (वाक्य संयोजन): the expected answer is usually a participle phrase, not a relative construction.' },
    { kind: 'figure', caption: 'The benefactive split board: दिया sends the benefit OUT to उसके लिए; लिया pulls it IN for अपने लिए — one letter, one social geometry.', svg: hin3CFig4('The benefactive split board with the diyaa-out line for him and the liyaa-in line for myself, arrows showing benefit direction') },
    { kind: 'heading', text: 'The Terms of the Family' },
    { kind: 'terms', items: [
      { term: 'कृदन्त (kṛdanta)', def: 'the participle — a verbal adjective: verb aspect on an adjective\u2019s echo. Hindi\u2019s three species share one root and split the jobs.' },
      { term: 'the imperfective -त family', def: 'दौड़ता/दौड़ती/दौड़ते/दौड़तीं — the ongoing-habitual mask; 4 cells, 3 distinct forms, f.pl = f.sg.' },
      { term: 'the perfective -या family', def: 'टूटा/टूटी/टूटे/टूटी — the done mask; adjective by day (टूटी कुर्सी), ne-window engine by night (lesson 3.2).' },
      { term: 'the agentive -ने वाला', def: 'बोलने वाला/वाली/वाले — the doer mint; the ने stem frozen, वाला echoing the person. From वाला "owner": the deed\u2019s owner.' },
      { term: 'vector verb (देना/लेना/जाना/डालना…)', def: 'the second verb in a compound (संयुक्त क्रिया) that lost its dictionary sense and now paints the action\u2019s manner — the action\u2019s mood ring.' },
      { term: 'कर देना / कर लेना', def: 'the benefactive split: देना sends the benefit OUT (the favour given), लेना pulls it IN (the favour kept). दिया vs लिया.' },
      { term: 'उठ बैठना', def: 'the sudden-start frame — sat up with a jar; the vector pair that paints shock into motion.' },
      { term: 'पढ़ डालना', def: 'the vivid-dash frame — read off in one go; डालना paints demolition-speed onto the root\u2019s action.' },
    ] },
    { kind: 'para', text: 'The imperfective participle carries one more ambient job worth naming: the polite present. \u0916\u093e\u0924\u0947 \u0939\u0948\u0902? (kh\u0101te hai\u1e43?, are you eating? \u2014 polite) and \u0916\u093e\u0924\u0940 \u0939\u0942\u0901 (kh\u0101t\u012b h\u016b\u1e43, I am eating \u2014 feminine speaker) show the habitual\u2019s echo doing the continuous\u2019s work in colloquial speech: for actions genuinely in flight, speech often drops the \u0930\u0939\u093e carrier and lets the habitual carry the present moment. The register line is real \u2014 news Hindi keeps the \u0930\u0939\u093e chain, the market drops it \u2014 and the boards test the STANDARD form: keep the continuous for in-flight actions in written answers, hear the habitual-present as the spoken shorthand. One more mask, same echo, and the census stays closed.' },
    { kind: 'para', text: 'The family meets the reader everywhere outside the grammar book, and the meeting is the best drill. Shop signs (\u201c\u0920\u0902\u0921\u093e \u092a\u0940\u0928\u0947 \u0935\u093e\u0932\u093e \u0936\u0930\u092c\u0924\u201d \u2014 the one selling cold drinks), film titles (\u201c\u0932\u0921\u093c\u0915\u0940 \u0928\u0947 \u0915\u0939\u093e\u0928\u0940 \u0915\u0939\u093e\u0928\u0940\u201d \u2014 the girl who tells stories), cricket commentary (\u201c\u0935\u094b \u0926\u093e\u0917\u093e \u0932\u0917\u093e \u0926\u0947\u0917\u093e\u201d \u2014 he WILL take it down, the \u0926\u0947\u0928\u093e vector promising demolition) and the railway announcement board all run the census\u2019s masks. Reading with the masks on turns every signboard into a conjugation drill and every commentary line into a vector exercise \u2014 and that ambient drill, repeated daily, is what makes the census permanent. The lesson\u2019s exercises close with two composition seats precisely so the masks leave the page and enter the reader\u2019s own sentences.' },
    { kind: 'quiz', title: 'The Family Check', items: [
      {
        q: 'How many species does the participle family hold?',
        options: ['2', '3 — imperfective, perfective, agentive', '4', '5', '6'],
        answer: 1,
        explain: 'Three: the imperfective (-ता family), the perfective (-या family) and the agentive (-ने वाला). The six vector frames are compound verbs, not participle species — a different census, and the confusion between the two counts is the exam\u2019s favourite trap.',
      },
      {
        q: 'दौड़ती गायें (dauṛtī gāyeṃ) — what does the participle\u2019s form show?',
        options: ['दौड़ती — the feminine plural shares the feminine singular form; 3 forms cover 4 cells', 'दौड़तीं — the feminine plural takes its own nasal form', 'दौड़ते — plurals always take ते', 'दौड़ता — the root form never inflects', 'दौड़ने — the agentive takes over in plurals'],
        answer: 0,
        explain: 'The echo-sharing law from chapter 2 rides the participle unchanged: the feminine plural कुर्सी-class nouns take the same दौड़ती as the feminine singular. Three distinct forms (ता/ती/ते) cover the four cells — the तीं form exists in some fixed uses but the drilled grid runs on three. The agentive never appears here; it names doers, not modifiers.',
      },
      {
        q: 'Which form is the AGENTIVE participle of बोलना (to speak)?',
        options: ['बोलता', 'बोला', 'बोल रहा', 'बोल कर', 'बोलने वाला'],
        answer: 4,
        explain: 'बोलने वाला is the doer mint: the oblique infinitive stem बोलने (frozen) plus the echoing वाला. बोलता is the imperfective, बोला the perfective, बोल रहा the continuous chain, बोल कर the conjunctive chain (lesson 3.4\u2019s subject) — each mask a different census row.',
      },
      {
        q: 'कर लेना versus कर देना — what is the contrast?',
        options: ['the two are interchangeable shades', 'देना marks self-benefit', 'लेना marks other-benefit', 'लेना pulls the benefit to the doer; देना sends it out to another', 'the vector verbs carry tense only'],
        answer: 3,
        explain: 'लेना TAKES: the benefit flows to the doer (लिख लिया — wrote it for myself). देना GIVES: the benefit flows out (लिख दिया — wrote it for him, done). The drilled pair दिया/लिया ends the two census lines, and the social geometry (favour-given vs favour-kept) rides entirely on the vector.',
      },
      {
        q: 'उठ बैठना (uṭh baiṭhnā) conveys which shade?',
        options: ['routine sitting', 'a polite request', 'completion for another', 'the continuous of बैठना', 'the sudden start — sat up with a jar'],
        answer: 4,
        explain: 'उठ बैठना paints shock: the child उठ बैठा — bolted upright. The frame is one of the 6 vector census rows; its partner in vividness is पढ़ डालना (read off in a dash). The other four options misread the frame as ordinary posture or grammar — the vector\u2019s whole job is the shade no plain verb carries.',
      },
    ] },
    { kind: 'exercises', title: 'The Family Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Give the imperfective participle of दौड़ना for लड़का, गाय and घोड़े, with IAST.',
          solution: [
            'Take the root: दौड़ (dauṛ).',
            'Stamp the -त family: दौड़त-.',
            'Echo the noun: दौड़ता लड़का (dauṛtā laṛkā — m.sg), दौड़ती गाय (dauṛtī gāy — f.sg), दौड़ते घोड़े (dauṛte ghoṛe — m.pl).',
            'Check the sharing: the three forms are distinct; a f.pl noun would take दौड़ती again.',
            'Hence one root, three cells, the adjective law throughout.',
          ],
          answer: 'दौड़ता लड़का / दौड़ती गाय / दौड़ते घोड़े.',
        },
        {
          q: 'Mint the agentive of पीना (pīnā, to drink) for a masculine and a feminine doer.',
          solution: [
            'Take the oblique infinitive stem: पीना → पीने (pīne) — the ना→ने flip.',
            'Bolt the mint: पीने वाला (pīne vālā, the drinker — masculine).',
            'Feminine cell: पीने वाली (pīne vālī) — only वाला moved.',
            'Check the freeze: पीने never inflects — the doer\u2019s echo lives on वाला alone.',
            'Hence the agentive mint holds: stem + वाला/वाली.',
          ],
          answer: 'पीने वाला / पीने वाली — the पीने stem frozen, वाला echoing.',
          figures: [{ caption: 'The agentive mint with the immobile stem and the echoing वाला.', svg: hin3CSol2('Solution figure of the agentive mint showing bolne vaalaa, bolne vaalii and bolne vaale with the frozen stem and echoing vaalaa') }],
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Correct the fragment: दौड़ता घोड़ा। Name the fault and give a complete sentence.',
          solution: [
            'Diagnose: दौड़ता घोड़ा is a noun phrase — the participle carries no tense or person.',
            'Take the rule: a participle-modified noun needs a finite verb to make a sentence.',
            'So, add one: दौड़ता घोड़ा थक गया (dauṛtā ghoṛā thak gayā, the running horse got tired).',
            'Check the frame: the participle now modifies inside a full clause.',
            'Hence the fragment is repaired by one finite verb — the participle returns to its adjective job.',
          ],
          answer: 'दौड़ता घोड़ा is a fragment; दौड़ता घोड़ा थक गया completes it.',
        },
        {
          q: 'Deploy the perfective participle as an adjective on कुर्सी (kursī, chair) and मंच (mañc, platform), using टूटना (to break).',
          solution: [
            'Take the perfective family of टूट: टूटा/टूटी/टूटे/टूटी.',
            'Cell f.sg: टूटी कुर्सी (ṭūṭī kursī, the broken chair).',
            'Cell m.sg: टूटा मंच (ṭūṭā mañc, the broken platform).',
            'Cell m.pl: टूटे मंच (ṭūṭe mañc, the broken platforms).',
            'Hence the same 4-cell echo as the imperfective — only the aspect changed.',
          ],
          answer: 'टूटी कुर्सी / टूटा मंच / टूटे मंच — the perfective echo grid.',
        },
        {
          q: 'Choose the right vector: "I finished the work FOR my brother" — किया, कर दिया, or कर लिया?',
          solution: [
            'Read the intent: the work benefits ANOTHER (the brother).',
            'Take the benefactive law: देना sends the benefit OUT.',
            'So, मैंने भाई के लिए काम कर दिया (maiṃne bhāī ke lie kām kar diyā).',
            'Check the contrast: कर लिया would pull the benefit in — wrong beneficiary.',
            'Hence the vector, not the main verb, carries the social fact.',
          ],
          answer: 'कर दिया — the out-benefit vector for the brother\u2019s sake.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Contrast the pairs: खाना खाया vs खाना खा लिया vs खाना खा गया. What does each vector paint?',
          solution: [
            'Read frame 1: खाना खाया — the plain perfective; the event stated, no shade.',
            'Read frame 2: खाना खा लिया — the लेना vector: eaten up FOR ONESELF (self-serving, complete).',
            'Read frame 3: खाना खा गया — the जाना vector: eaten up AND GONE (up-completion, the eater departing).',
            'Check the census: all three run on one root खा; the vectors carry the shades.',
            'Hence three frames, three social readings — the compound craft in miniature.',
          ],
          answer: 'plain done / self-benefit up-done / done-and-gone — the vectors, not the root, shade it.',
        },
        {
          q: 'Build the four imperfective cells on पढ़ना with बच्चा (baccā, m.sg child), लड़की (laṛkī, f.sg), बच्चे (bacce, m.pl), लड़कियाँ (laṛkiyāṁ, f.pl).',
          solution: [
            'Take the root पढ़ and stamp पढ़त-.',
            'Cell m.sg: पढ़ता बच्चा (paṛhtā baccā).',
            'Cell f.sg: पढ़ती लड़की (paṛhtī laṛkī).',
            'Cell m.pl: पढ़ते बच्चे (paṛhte bacce).',
            'Cell f.pl: पढ़ती लड़कियाँ (paṛhtī laṛkiyāṁ) — the f.pl shares the f.sg form.',
            'Hence 4 cells, 3 distinct forms — the sharing counted once more.',
          ],
          answer: 'पढ़ता बच्चा / पढ़ती लड़की / पढ़ते बच्चे / पढ़ती लड़कियाँ.',
          figures: [{ caption: 'The echo-sharing law counted on the पढ़ grid.', svg: hin3CSol1('Solution figure of the echo sharing law showing the four cells with three distinct forms and the feminine plural sharing the feminine singular form') }],
        },
        {
          q: 'Identify each: बोलता, बोला, बोलने वाला, बोल डाला — name the mask of each form of बोलना.',
          solution: [
            'बोलता: the imperfective mask — the -त family, adjective job (the speaking one, ongoing-habitual).',
            'बोला: the perfective mask — the -या family (the spoken thing / the ne-window engine).',
            'बोलने वाला: the agentive mask — the doer mint, frozen stem + वाला.',
            'बोल डाला: the compound frame — डालना painting the vivid-dash shade (blurted out).',
            'Hence four forms, four census rows — the family map in one question.',
          ],
          answer: 'imperfective / perfective / agentive / vector-compound.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A story line runs: चूहे ने सारा चीज़ खा लिया — audit the vector, and give the alternative that frames the mouse as gone-after-eating.',
          solution: [
            'Read the frame: खा लिया — the लेना vector: eaten up for the eater\u2019s own benefit.',
            'Check the census: the shade is self-benefit up-completion — correct for a mouse raiding food.',
            'Take the alternative: खा गया — the जाना vector: eaten up AND GONE.',
            'So, चूहा सारा खाना खा गया (the mouse ate up all the food and left) — the escape painted in.',
            'Hence the vector swap re-frames the scene: benefit vs departure.',
          ],
          answer: 'खा लिया = self-benefit up-done; खा गया = done-and-gone — the escape frame.',
        },
        {
          q: 'Rewrite with an agentive: "the reader of this book" and "the ones who speak" — mint both from पढ़ना and बोलना.',
          solution: [
            'Take the oblique infinitive stems: पढ़ने, बोलने.',
            'Mint 1: इस किताब के पढ़ने वाले (is kitāb ke paṛhne vāle — the readers of this book; the plural वाले).',
            'Mint 2: बोलने वाले लोग (bolne vāle log — the people who speak).',
            'Check the freeze: पढ़ने/बोलने never inflect; only वाला echoed.',
            'Hence the agentive turns relative clauses into single minted nouns.',
          ],
          answer: 'इस किताब के पढ़ने वाले / बोलने वाले लोग.',
        },
        {
          q: 'Pick the compound for "read off in one dash" and deploy it on a letter (पत्र).',
          solution: [
            'Take the census: the vivid-dash frame is पढ़ डालना — the डालना vector.',
            'Build: उसने पूरा पत्र पढ़ डाला (usne pūrā patra paṛh ḍālā).',
            'Check the echo: पढ़ डाला is masculine singular — the perfective of the compound, default form after उसने with a masculine object पत्र.',
            'Compare the plain: पढ़ा states the event; पढ़ डाला paints the dash.',
            'Hence the vector adds the manner the adverb would carry in English.',
          ],
          answer: 'उसने पूरा पत्र पढ़ डाला — the डालना vector paints the one-dash read.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Audit a paragraph: टूटी कुर्सी खरीदी। उसने काम कर लिया। बच्चा उठ बैठा। Name each construction and its echo owner.',
          solution: [
            'Line 1: टूटी कुर्सी — the perfective participle as adjective; the echo lives on कुर्सी (f.sg टूटी).',
            'Line 2: काम कर लिया — the लेना vector; the benefit flows IN (to उस).',
            'Line 3: उठ बैठा — the sudden-start frame; the vector pair उठ+बैठ on the child.',
            'Check: one adjective-participle, two vector frames — no finite verb in line 1, all vectors perfective.',
            'Hence the paragraph exercises three of the census\u2019s five components.',
          ],
          answer: 'perfective adjective (echo on कुर्सी) / लेना-vector / sudden-start frame.',
        },
        {
          q: 'Prove the 19-cell total from the census components, and name the two components that share a form.',
          solution: [
            'List: imperfective grid 4, perfective grid 4, agentive cells 3, vector frames 6, benefactive lines 2.',
            'Sum: 4 + 4 + 3 + 6 + 2 = 19.',
            'Take the sharing: the imperfective f.pl cell and f.sg cell both carry दौड़ती — the two sharing components.',
            'Check: the perfective grid runs its own 4 cells on the टूट root (no sharing claimed there in the drill).',
            'Hence 19 cells, one documented sharing — the census closes.',
          ],
          answer: '19 = 4+4+3+6+2; the sharing pair is the imperfective\u2019s f.sg/f.pl दौड़ती.',
          figures: [{ caption: 'The 6-vector census countable, two sharing forms marked.', svg: hin3CSol3('Solution figure of the six vector census frames countable in a grid with the benefactive pair highlighted') }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compose a 3-line mini-story using: (1) an imperfective participle as adjective, (2) a कर देना frame, (3) an agentive. Label each.',
          solution: [
            'Line 1 (imperfective adjective): पढ़ता बच्चा खिड़की के पास बैठा था (paṛhtā baccā khiṛkī ke pās baiṭhā thā, the studying child sat by the window).',
            'Line 2 (कर देना): उसकी बहन ने उसके लिए चाय बना दी (his sister made tea FOR HIM — the out-benefit frame).',
            'Line 3 (agentive): पढ़ने वाला लड़का मुस्कुराया (the reading boy smiled — the mint modifying a noun).',
            'Check: three masks of two roots, all echoes lawful.',
            'Hence the census now lives in prose.',
          ],
          answer: 'पढ़ता बच्चा… / चाय बना दी / पढ़ने वाला लड़का — adjective, out-vector, agentive.',
        },
        {
          q: 'Derive the family tree in words: given a new root चल (cal, walk), predict its three participle masks and one vector frame with जाना.',
          solution: [
            'Imperfective: चलता/चलती/चलते (caltā/caltī/calte) — the -त family on the new root.',
            'Perfective: चला/चली (calā/calī) — the -या family; note the root-final vowel absorbing the या.',
            'Agentive: चलने वाला (calne vālā) — the oblique infinitive + वाला.',
            'Vector frame: चला जाना (calā jānā) — the जाना vector on the perfective: went-along, kept moving.',
            'Hence the tree is productive: any root mints all three masks plus frames — the census is a machine.',
          ],
          answer: 'चलता/चलती/चलते; चला/चली; चलने वाला; चला जाना — the mint generalises.',
        },
      ] },
    ] },
  ],
}
