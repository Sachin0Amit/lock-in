import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 3 — lesson 3.4 "The Conjunctive Participle's Craft"
 * (SEAT D of the hindi-ch03 authoring swarm; task 4-D; ORCHESTRATOR-WRITES).
 *
 * The lesson carries the 'having done' engine: the 8-chain -kar mint (khaa
 * kar, paRha kar, jaa kar, aa kar, dekh kar, sun kar, uTh kar, baiTh kar),
 * the 3-chain sequencing drill, the 2-line ne-spanning drill, the 3-frame
 * means census and the colloquial -ke variant: 16 drilled frames.
 *
 * Prefix law: every helper and figure function carries the hin3D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin3Dc = {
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
const hin3Df = 'system-ui, sans-serif'
const hin3Dr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin3D SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin3DTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin3Dc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin3Dr(x)}" y="${hin3Dr(y)}" font-family="${hin3Df}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin3DDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin3Dc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin3Dr(x)}" y="${hin3Dr(y)}" font-family="${hin3Df}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Dc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin3Dr(x1)}" y1="${hin3Dr(y1)}" x2="${hin3Dr(x2)}" y2="${hin3Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin3DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin3Dr(x)}" y="${hin3Dr(y)}" width="${hin3Dr(w)}" height="${hin3Dr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin3DArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin3Dr(x)},${hin3Dr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin3DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Dc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin3DLine(x1, y1, x2, y2, color, w, dash) + hin3DArrowHead(x2, y2, a, color)
}

const hin3DPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin3Dc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin3DRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin3DTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin3DBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin3Dr(cx)}" cy="${hin3Dr(cy)}" r="9.5" fill="${hin3Dc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin3Dr(cx)}" y="${hin3Dr(cy + 4)}" font-family="${hin3Df}" font-size="11" fill="${hin3Dc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the -kar machine: 8 chains */
const hin3DFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 300, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the -कर machine: 8 chains, one law — root + कर', 13.5, hin3Dc.deep, 'middle', '700'))
  const chains: Array<[string, string, string]> = [
    ['खा कर', 'khā kar', 'having eaten'],
    ['पढ़ कर', 'paṛh kar', 'having read'],
    ['जा कर', 'jā kar', 'having gone'],
    ['आ कर', 'ā kar', 'having come'],
    ['देख कर', 'dekh kar', 'having seen'],
    ['सुन कर', 'sun kar', 'having heard'],
    ['उठ कर', 'uṭh kar', 'having risen'],
    ['बैठ कर', 'baiṭh kar', 'having sat'],
  ]
  chains.forEach((c, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 34 + col * 166
    const y = 52 + row * 96
    p.push(hin3DRect(x, y, 150, 82, (i % 2 === 0) ? hin3Dc.white : hin3Dc.panel2, row === 0 ? hin3Dc.amber : hin3Dc.teal, 2, 10))
    p.push(hin3DDev(x + 75, y + 36, c[0], 15))
    p.push(hin3DTxt(x + 75, y + 58, c[1], 9, hin3Dc.tealInk))
    p.push(hin3DTxt(x + 75, y + 74, c[2], 9, hin3Dc.ink))
  })
  p.push(hin3DRect(34, 254, 634, 34, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 276, '8 drilled chains — every one root + कर, no exceptions', 11.5, hin3Dc.deep, 'middle', '700'))
  return hin3DSvg(700, 312, label, p.join(''))
}

/* F2 — the 2-action timeline: kar action first */
const hin3DFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 330, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the sequencing law: the कर action PRECEDES the main verb', 13.5, hin3Dc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['खाना खा कर सो गया', 'khaanaa khaa kar so gayaa', 'ATE, THEN slept'],
    ['पत्र पढ़ कर मुस्कुराया', 'patra paRha kar muskurraayaa', 'READ the letter, THEN smiled'],
    ['बाज़ार जा कर सब्ज़ी लाया', 'baazaar jaa kar sabzi laayaa', 'WENT to the market, THEN brought vegetables'],
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 78
    p.push(hin3DRect(30, y, 380, 62, i % 2 === 0 ? hin3Dc.white : hin3Dc.panel2, hin3Dc.amber, 2, 10))
    p.push(hin3DDev(140, y + 28, r[0], 13))
    p.push(hin3DTxt(140, y + 50, r[1], 8.5, hin3Dc.tealInk))
    p.push(hin3DArrow(416, y + 31, 452, y + 31, hin3Dc.green, 2.4))
    p.push(hin3DRect(458, y, 216, 62, hin3Dc.panel, hin3Dc.sep, 1.6, 10))
    p.push(hin3DTxt(566, y + 38, r[2], 10, hin3Dc.deep, 'middle', '700'))
    p.push(hin3DTxt(350, y - 6, 'कर sits between the actions — time flows left to right', 9, hin3Dc.tealInk))
  })
  p.push(hin3DRect(30, 286, 642, 32, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 306, 'first action + कर, then the main verb — the order is the grammar', 11, hin3Dc.deep, 'middle', '700'))
  return hin3DSvg(700, 340, label, p.join(''))
}

/* F3 — the means board: 3 travel frames */
const hin3DFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 260, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the means census: जा कर carries HOW the going happened', 13.5, hin3Dc.deep, 'middle', '700'))
  const frames: Array<[string, string, string, string]> = [
    ['पैदल जा कर', 'paidal jaa kar', 'going ON FOOT', hin3Dc.teal],
    ['बस में जा कर', 'bas meM jaa kar', 'going BY BUS', hin3Dc.amber],
    ['ट्रेन में जा कर', 'tren meM jaa kar', 'going BY TRAIN', hin3Dc.orange],
  ]
  frames.forEach((f, i) => {
    const x = 40 + i * 220
    p.push(hin3DRect(x, 56, 200, 120, i % 2 === 0 ? hin3Dc.white : hin3Dc.panel2, f[3], 2, 10))
    p.push(hin3DDev(x + 100, 92, f[0], 14.5))
    p.push(hin3DTxt(x + 100, 118, f[1], 9, hin3Dc.tealInk))
    p.push(hin3DTxt(x + 100, 144, f[2], 10.5, f[3], 'middle', '700'))
    p.push(hin3DRect(x + 40, 152, 120, 12, f[3], f[3], 1.2, 6))
  })
  p.push(hin3DRect(30, 192, 640, 56, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 214, 'the same जा कर chain names the MEANS — walking, bus, train', 11.5, hin3Dc.deep, 'middle', '700'))
  p.push(hin3DTxt(350, 234, 'कर\u2019s second job: not sequence but instrument — \u201cby doing\u201d', 9.5, hin3Dc.tealInk))
  return hin3DSvg(700, 268, label, p.join(''))
}

/* F4 — the ne-spanning diagram: one ne covers both clauses */
const hin3DFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 688, 300, hin3Dc.paper, hin3Dc.green, 1.6, 12))
  p.push(hin3DTxt(350, 32, 'the ne-spanning law: ONE ने covers BOTH clauses', 13.5, hin3Dc.deep, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['मैंने हाथ धो कर खाना खाया', 'maiMne haath dho kar khaanaa khaayaa'],
    ['उसने किताब बंद कर सो गया', 'usne kitaab baMda kar so gayaa'],
  ]
  rows.forEach((r, i) => {
    const y = 60 + i * 92
    p.push(hin3DRect(30, y, 630, 72, i % 2 === 0 ? hin3Dc.white : hin3Dc.panel2, hin3Dc.amber, 2, 10))
    p.push(hin3DDev(345, y + 34, r[0], 15))
    p.push(hin3DTxt(345, y + 58, r[1], 9, hin3Dc.tealInk))
    p.push(hin3DArrow(70, y + 80, 610, y + 80, hin3Dc.red, 2.2, '6,4'))
    p.push(hin3DTxt(345, y + 84, 'one ने arc — it licenses the whole compound sentence', 9.5, hin3Dc.red))
    p.push(hin3DBadge(80, y + 36, 'ने', hin3Dc.orange))
  })
  p.push(hin3DRect(30, 252, 642, 36, hin3Dc.panel, hin3Dc.sep, 1.8, 8))
  p.push(hin3DTxt(350, 272, 'exactly one ने per spanning line — never one per clause', 11.5, hin3Dc.deep, 'middle', '700'))
  return hin3DSvg(700, 312, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin3DSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 478, 150, hin3Dc.paper, hin3Dc.amber, 1.6, 10))
  p.push(hin3DTxt(245, 30, 'the chain mint: root + कर', 12, hin3Dc.deep, 'middle', '700'))
  const mint: Array<[string, string]> = [['खा', 'खा कर'], ['पढ़', 'पढ़ कर'], ['जा', 'जा कर'], ['देख', 'देख कर']]
  mint.forEach((m, i) => {
    const x = 30 + i * 112
    p.push(hin3DRect(x, 52, 104, 62, hin3Dc.white, hin3Dc.amber, 1.8, 8))
    p.push(hin3DDev(x + 34, 82, m[0], 13))
    p.push(hin3DArrow(x + 52, 84, x + 66, 84, hin3Dc.green, 1.8))
    p.push(hin3DDev(x + 82, 82, m[1].split(' ')[1], 12.5))
    p.push(hin3DTxt(x + 52, 104, m[1], 9, hin3Dc.tealInk))
  })
  p.push(hin3DTxt(245, 138, 'the root never changes; कर bolts on', 9.5, hin3Dc.ink, 'middle', '600'))
  return hin3DSvg(490, 162, label, p.join(''))
}

const hin3DSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 478, 150, hin3Dc.paper, hin3Dc.teal, 1.6, 10))
  p.push(hin3DTxt(245, 30, 'the -कर vs -के register line', 12, hin3Dc.deep, 'middle', '700'))
  p.push(hin3DRect(30, 52, 200, 60, hin3Dc.white, hin3Dc.teal, 1.8, 8))
  p.push(hin3DDev(130, 78, 'बैठकर', 14))
  p.push(hin3DTxt(130, 102, 'written standard', 9, hin3Dc.teal, 'middle', '700'))
  p.push(hin3DRect(250, 52, 200, 60, hin3Dc.panel2, hin3Dc.orange, 1.8, 8))
  p.push(hin3DDev(350, 78, 'बैठके', 14))
  p.push(hin3DTxt(350, 102, 'speech register', 9, hin3Dc.orange, 'middle', '700'))
  p.push(hin3DTxt(245, 138, 'one chain, two dress-codes — exams want कर', 9.5, hin3Dc.ink, 'middle', '600'))
  return hin3DSvg(490, 162, label, p.join(''))
}

const hin3DSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3DRect(6, 6, 478, 150, hin3Dc.paper, hin3Dc.orange, 1.6, 10))
  p.push(hin3DTxt(245, 30, 'the means frames, countable', 12, hin3Dc.deep, 'middle', '700'))
  const frames: Array<[string, string]> = [['पैदल जा कर', 'on foot'], ['बस में जा कर', 'by bus'], ['ट्रेन में जा कर', 'by train'], ['साइकिल से जा कर', 'by cycle']]
  frames.forEach((f, i) => {
    const x = 30 + (i % 2) * 224
    const y = 48 + Math.floor(i / 2) * 40
    p.push(hin3DRect(x, y, 210, 32, (i % 2 === 0) ? hin3Dc.white : hin3Dc.panel2, hin3Dc.orange, 1.6, 8))
    p.push(hin3DDev(x + 110, y + 22, f[0], 11))
    p.push(hin3DTxt(x + 196, y + 22, f[1], 8, hin3Dc.tealInk, 'start'))
  })
  p.push(hin3DTxt(245, 142, 'the chain constant, the means variable', 9.5, hin3Dc.ink, 'middle', '600'))
  return hin3DSvg(490, 162, label, p.join(''))
}

// __LESSON__
export const lessonHin304: Lesson = {
  id: 'hin-conjunctive-participle',
  number: '3.4',
  title: 'The Conjunctive Participle\u2019s Craft',
  concepts: [
    'the -कर mint: root + कर, 8 drilled chains',
    'the sequencing law: the कर action precedes the main verb',
    'the means sense: पैदल जा कर — by doing, the instrument',
    'the ne-spanning law: one ने covers both clauses',
    'the colloquial -के variant vs the written -कर',
    'the craft total: 16 drilled frames',
  ],
  objectives: [
    'Mint the -कर chain of any root and read its two jobs (sequence, means).',
    'Order two actions correctly around कर in narration.',
    'Span the ergative ने across both clauses with one marker.',
    'Choose the written -कर register over the colloquial -के in exam work.',
  ],
  prerequisites: ['hin-participles-compounds'],
  sources: ['hin-ch03-ground'],
  blocks: [
    { kind: 'heading', text: 'The Having-Done Engine' },
    { kind: 'para', text: 'Chapter 3\u2019s closing engine is the smallest and the most used: the conjunctive participle — the \u201chaving done\u201d form. Take a root, bolt on कर (kar, the perfective of करना, to do), and you hold a clause-link: खा कर (khā kar, having eaten), पढ़ कर (paṛh kar, having read), जा कर (jā kar, having gone), आ कर (ā kar, having come), देख कर (dekh kar, having seen), सुन कर (sun kar, having heard), उठ कर (uṭh kar, having risen), बैठ कर (baiṭh kar, having sat). The mint is the 8-chain census of this lesson, and its grammar is two jobs: SEQUENCE (the कर action happened BEFORE the main verb\u2019s) and MEANS (the कर action is HOW the main action was carried out). Two jobs, one form, sixteen drilled frames — and the form appears in nearly every third sentence of natural Hindi narration, which is why the chapter closes on it: it is the hinge between Hindi\u2019s clauses.' },
    { kind: 'callout', tone: 'definition', title: 'The conjunctive participle (समानाधिकरण कृदन्त) — the formal definition', text: 'The conjunctive participle is an indeclinable verb form — root + कर — that links a preceding action to the main clause. It shares its SUBJECT with the main verb (the same doer runs both actions) and fixes the कर action\u2019s time as BEFORE the main verb\u2019s. Because it never inflects — no gender, no number, no person — it is the one verb-form in the language with no echo at all. In the ergative windows the कर chain rides under the main clause\u2019s single ने (the ne-spanning law). The colloquial register runs a -के variant (बैठके for बैठकर); the written standard keeps कर.' },
    { kind: 'para', text: 'The sequencing law first, on the census\u2019s star drill: खाना खा कर सो गया (khānā khā kar so gayā, having eaten dinner, he went to sleep). The order is fixed by the grammar, not by habit: whatever sits before कर happened FIRST, and the main verb happened SECOND. Read the three drilled chains as a timeline exercise: खाना खा कर सो गया — eat, then sleep; पत्र पढ़ कर मुस्कुराया (patra paṛh kar muskurāyā) — read the letter, then smile; बाज़ार जा कर सब्ज़ी लाया (bāzār jā kar sabzī lāyā) — go to the market, then bring vegetables. English speakers must fight their instinct to mirror "after" clauses — Hindi\u2019s कर chain states the earlier action and lets the order do the work of the conjunction. The line between the actions is the grammar itself.' },
    { kind: 'para', text: 'The taxonomy walk shows the chain\u2019s neutrality: it rides under ANY main verb. With an intransitive main verb the sentence keeps plain agreement \u2014 \u0932\u0921\u093c\u0915\u093e \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e (the boy ate and then slept \u2014 \u0938\u094b\u092f\u093e echoes the boy, no \u0928\u0947). With a transitive main verb in a perfective window the ergative lands once \u2014 \u0909\u0938\u0928\u0947 \u0916\u093f\u0921\u093c\u0915\u0940 \u0916\u094b\u0932 \u0915\u0930 \u0916\u093e\u0928\u093e \u0916\u093e\u092f\u093e (having opened the window, he ate \u2014 \u0916\u093e\u092f\u093e echoing the masculine food, one \u0928\u0947 spanning both actions). With a future main verb the \u0917 promise rides the main verb \u2014 \u0916\u093e \u0915\u0930 \u0938\u094b\u090f\u0917\u093e (having eaten, he WILL sleep). And with a continuous main verb the \u0930\u0939\u093e carrier closes the sentence. The chain itself never changes in any of the four frames: the invariant holds while every lesson of this chapter plays around it.' },
    { kind: 'figure', caption: 'The -कर machine: the 8-chain census, every chain root + कर with its IAST and gloss — the mint that never varies.', svg: hin3DFig1('The kar machine with eight chains: khaa kar, paRha kar, jaa kar, aa kar, dekh kar, sun kar, uTh kar and baiTh kar numbered as the census') },
    { kind: 'heading', text: 'The Means Sense' },
    { kind: 'para', text: 'The second job drops the timeline and carries the INSTRUMENT: जा कर with a means-word names HOW the going happened. The census runs three travel frames: पैदल जा कर (paidal jā kar, going on foot), बस में जा कर (bas meṃ jā kar, going by bus), ट्रेन में जा कर (ṭren meṃ jā kar, going by train). The chain itself is constant — जा कर — and only the means-word changes; the sense reads as \u201cby going\u201d: पैदल जा कर पहुँचा (paidal jā kar pahuñcā, he arrived by walking). English splits this job across \u201cby\u201d and gerunds; Hindi keeps one engine and lets the means-word ride in front. The means sense also explains why the कर chain feels so natural with manner words: दौड़ते हुए uses the related हुए form for simultaneity, but the by-means-of frame belongs to कर — the instrument\u2019s marker.' },
    { kind: 'para', text: 'The instruction register is where the chain earns its daily bread: recipes, directions and how-to speech run on \u0915\u0930 chains almost exclusively. A recipe line \u2014 \u0924\u0947\u0932 \u0917\u0930\u094d\u092e \u0915\u0930 \u0915\u0930 \u092a\u094d\u092f\u093e\u091c\u093c \u0921\u093e\u0932\u094b (having heated the oil, add the onions) \u2014 compresses two steps into one breath, and a five-step sequence reads as one sentence: \u0927\u094b \u0915\u0930, \u0915\u093e\u091f \u0915\u0930, \u0928\u092e\u0915 \u0932\u0917\u093e \u0915\u0930 \u0926\u092c\u093e \u0926\u094b. The direction frame works the same: \u0938\u0940\u0927\u093e \u091a\u0932 \u0915\u0930 \u0926\u093e\u0908\u0902 \u092e\u0941\u095c\u0928\u093e (having gone straight, turn right). Boards occasionally set a recipe-comprehension item precisely because the chain-order reading is the skill: whichever step carries \u0915\u0930 happens before the step that follows. Learn to read the register and the whole how-to genre of Hindi opens at once.' },
    { kind: 'para', text: 'The anchor-first reading strategy makes long sentences cheap. Find the main verb first \u2014 it carries the tense, the echo and the \u0928\u0947 window \u2014 then walk backwards through the \u0915\u0930 chains, which are all earlier actions stacked in order. \u0932\u0921\u093c\u0915\u093e \u0909\u0920 \u0915\u0930, \u0939\u093e\u0925 \u0927\u094b \u0915\u0930, \u0928\u093e\u0936\u094d\u0924\u093e \u0916\u093e \u0915\u0930 \u0938\u094d\u0915\u0942\u0932 \u0917\u092f\u093e parses in seconds once \u0938\u094d\u0915\u0942\u0932 \u0917\u092f\u093e is found: woke, washed, ate breakfast, went to school. The front-to-back parse is how beginners drown; the anchor-first parse is how fluent readers move. News Hindi and story prose both run multi-chain sentences exactly of this shape, and the boards\u2019 long comprehension passages are built on the same skeleton.' },
    { kind: 'para', text: 'Narrative prose runs the chain at full density, and reading it trains the ear faster than any drill. Open a Hindi story \u2014 Premchand\u2019s simplest tales are the classic recommendation \u2014 and the first paragraph will carry several chains: \u0918\u0930 \u092a\u0939\u0941\u0901\u091a \u0915\u0930 (arriving home), \u092b\u091f\u093e\u092b\u091f \u0939\u093e\u0925 \u0927\u094b \u0915\u0930 (hurriedly washing hands), \u0925\u093e\u0932\u0940 \u092c\u0928\u093e \u0915\u0930 \u092c\u0948\u0920 \u0917\u092f\u093e (laying the plate and sitting down). Each chain marks a beat in the scene\u2019s timeline, and the reader who parses them in order reconstructs the action exactly as the author laid it. This is also why the translation exercises reward chain-preserving: a Hindi paragraph rendered sentence-by-sentence loses its rhythm, but rendered chain-by-chain keeps both the events and their order intact.' },
    { kind: 'para', text: 'The same-subject law keeps the two jobs honest: whatever doer runs the main verb runs the कर chain too — खा कर सो गया is one person eating and sleeping, not two. When the doers differ, Hindi switches machinery (the जब clause, or full sentences), and the boards test exactly this boundary: a कर chain with two different doers is the classic wrong-answer construction. And the same-subject law sets up the ne-spanning law: since the doer is ONE, the ergative ने of the main clause licenses the whole compound sentence with a single marker.' },
    { kind: 'para', text: 'The boundary drill: three verdicts in a row. \u092e\u0948\u0902\u0928\u0947 \u0939\u093e\u0925 \u0927\u094b \u0915\u0930 \u0916\u093e\u0928\u093e \u0916\u093e\u092f\u093e \u2014 one doer, chain lawful, one \u0928\u0947. \u092e\u093e\u0901 \u0928\u0947 \u0916\u093e\u0928\u093e \u092c\u0928\u093e\u092f\u093e, \u092c\u091a\u094d\u091a\u093e \u0938\u094b \u0917\u092f\u093e \u2014 two doers, the chain is FORBIDDEN, and the \u091c\u092c clause or two full sentences take over. \u0932\u0921\u093c\u0915\u0940 \u0917\u093e\u0928\u093e \u0917\u093e \u0915\u0930 \u0928\u0943\u0924\u094d\u092f \u0915\u0930\u0928\u0947 \u0932\u0917\u0940 \u2014 one doer again (she sang, then began to dance), the chain lawful. The audit is fast because the doer test is semantic: WHO did the \u0915\u0930 action? The same WHO as the main verb \u2192 chain; anyone else \u2192 no chain. That one question settles every joining decision the boards set.' },
    { kind: 'para', text: 'The tense question on chains has a one-line answer worth pinning: the chain NEVER carries tense \u2014 the main verb owns it all. \u0916\u093e \u0915\u0930 \u0938\u094b\u092f\u093e (ate then slept), \u0916\u093e \u0915\u0930 \u0938\u094b\u090f\u0917\u093e (will eat then sleep), \u0916\u093e \u0915\u0930 \u0938\u094b \u0930\u0939\u093e \u0939\u0948 (has eaten and is sleeping) \u2014 the chain \u0916\u093e \u0915\u0930 is identical in all three; only the main verb moved through past, future and continuous. The audit follows: a \u0917 or \u0924\u093e or \u0930\u0939\u093e on the CHAIN itself is an error. Boards test this as the \u0938\u0939\u0940 \u0930\u0942\u092a item \u2014 and the honest reflex is: tense lives on the anchor, the chain stays timeless.' },
    { kind: 'figure', caption: 'The sequencing timeline: three drilled chains with the कर action preceding the main verb — the order is the grammar.', svg: hin3DFig2('The sequencing timeline with three chains: khaanaa khaa kar so gayaa, patra paRha kar muskurraayaa and baazaar jaa kar sabzi laayaa showing first-then order arrows') },
    { kind: 'table', caption: 'The craft census: 16 drilled frames across 4 sets — the mint, the sequencings, the ne-spans and the means frames.', head: ['set', 'frames', 'members'], rows: [
      ['the -\u0915\u0930 mint', '8', '\u0916\u093e \u0915\u0930, \u092a\u0922\u093c \u0915\u0930, \u091c\u093e \u0915\u0930, \u0906 \u0915\u0930, \u0926\u0947\u0916 \u0915\u0930, \u0938\u0941\u0928 \u0915\u0930, \u0909\u0920 \u0915\u0930, \u092c\u0948\u0920 \u0915\u0930'],
      ['the sequencings', '3', '\u0916\u093e\u0928\u093e \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e; \u092a\u0924\u094d\u0930 \u092a\u0922\u093c \u0915\u0930 \u092e\u0941\u0938\u094d\u0915\u0941\u0930\u093e\u092f\u093e; \u092c\u093e\u091c\u093c\u093e\u0930 \u091c\u093e \u0915\u0930 \u0938\u092c\u094d\u091c\u093c\u0940 \u0932\u093e\u092f\u093e'],
      ['the ne-spans', '2', '\u092e\u0948\u0902\u0928\u0947 \u0939\u093e\u0925 \u0927\u094b \u0915\u0930 \u0916\u093e\u0928\u093e \u0916\u093e\u092f\u093e; \u0909\u0938\u0928\u0947 \u0915\u093f\u0924\u093e\u092c \u092c\u0902\u0926 \u0915\u0930 \u0938\u094b \u0917\u092f\u093e'],
      ['the means frames', '3', '\u092a\u0948\u0926\u0932 \u091c\u093e \u0915\u0930; \u092c\u0938 \u092e\u0947\u0902 \u091c\u093e \u0915\u0930; \u091f\u094d\u0930\u0947\u0928 \u092e\u0947\u0902 \u091c\u093e \u0915\u0930'],
    ] },
    { kind: 'heading', text: 'The ne-Spanning Law' },
    { kind: 'para', text: 'Lesson 3.2\u2019s ergative meets its widest application here. When a ne-window main clause carries a कर chain, ONE ने spans both actions: मैंने हाथ धो कर खाना खाया (maiṃne hāth dho kar khānā khāyā, having washed my hands, I ate — one मैंने licenses washing AND eating); उसने किताब बंद कर सो गया (usne kitāb baṃda kar so gayā, having closed the book, he slept). The drilled census runs 2 lines, and both carry exactly one ने — never one per clause, because the clauses share one doer and one ergative licence. The audit habit: spot the कर, count the ने, and if you find two, one of them is wrong — usually the second, bolted on by an English-trained instinct. The spanning law is also the ne-windows\u2019 widest sentence: the transitive perfective governs everything its single doer did on the way to the main verb.' },
    { kind: 'para', text: 'The chain also partners the compound verbs of lesson 3.3, and the partnership is seamless: the vector rides the MAIN verb while the chain sits before it. \u0916\u0924 \u0932\u093f\u0916 \u0915\u0930 \u092d\u0947\u091c \u0926\u093f\u092f\u093e (having written the letter, sent it off) \u2014 \u092d\u0947\u091c \u0926\u093f\u092f\u093e is the \u0926\u0947\u0928\u093e vector carrying the out-benefit; the chain \u0932\u093f\u0916 \u0915\u0930 is untouched by it. The audit habit from that lesson extends unchanged: find the main verb, read its vector shade, then read the chain as the earlier action. A sentence can carry BOTH machinery and stay parseable because each layer has its own law \u2014 the chain owns order, the vector owns shade, the ergative owns the window. Three systems, one sentence, no interference.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE grammar section tests the कर chain three ways: the वाक्य संयोजन (join the sentences) items — the expected answer is almost always a कर chain (\u201cवह सोया। पहले उसने खाना खाया।\u201d → उसने खाना खा कर सोया); the शुद्ध वाक्य items with the -के colloquialism planted for correction; and the sequence items where the options differ only in action order. CUET(UG)\u2019s comprehension rewards the ne-spanning read: a long sentence with कर and one ने parses only if you license the whole chain with the single marker. The UPSC compulsory Hindi paper\u2019s प्रयोग items ask for कर sentences in both senses (sequence and means) — the 16-frame census is the answer bank, and the same-subject law is the discriminator.' },
    { kind: 'callout', tone: 'warn', title: 'The कर chain is not a passive voice', text: 'The most persistent learner error: reading the ne-spanning sentence as passive (because English \u201chaving been washed\u201d reflexes fire). मैंने हाथ धो कर खाना खाया is ACTIVE throughout — one agent, two actions, one ने. The test: the doer of the कर action and the main verb is the SAME person, and both actions are the agent\u2019s own. If the कर action\u2019s doer were someone else, the sentence would be ungrammatical — the same-subject law forbids it. A second trap: splitting the chain into two sentences with two ने markers (मैंने हाथ धोए। मैंने खाना खाया।) — grammatical but stilted, and it loses the chain\u2019s sequencing tightness. The boards\u2019 वाक्य संयोजन items reward the chain exactly because it compresses two sentences into one clean grammar.' },
    { kind: 'heading', text: 'The ke-Variant and the Registers' },
    { kind: 'para', text: 'The colloquial register runs a second mint: के (ke) instead of कर — बैठके (baiṭhke) for बैठकर, खाके for खाकर. The drilled contrast pairs बैठकर (the written standard) against बैठके (the speech register): one chain, two dress-codes. The exam law is simple: the written answer keeps कर; the -के variant is heard in every market and film but is marked wrong in formal scripts. The historical note rides with the form: both कर and के descend from the same perfective participle family of करना, and the split is a register decision the language has carried for centuries. Learners who hear बैठके in speech and write it in exams lose a mark; learners who hear it and mentally translate to कर read both registers fluently.' },
    { kind: 'para', text: 'The chain\u2019s boundary with the simultaneous form \u2014 the \u0939\u0941\u090f construction \u2014 completes the clause-link map. \u0916\u093e\u0924\u0947 \u0939\u0941\u090f (kh\u0101te hue) means WHILE eating \u2014 simultaneity; \u0916\u093e \u0915\u0930 means AFTER or BY eating \u2014 sequence or instrument. The pair \u0926\u094c\u0921\u093c\u0924\u0947 \u0939\u0941\u090f \u0917\u093f\u0930\u093e (fell while running) against \u0926\u094c\u0921\u093c \u0915\u0930 \u0917\u093f\u0930\u093e (fell by dashing) shows the line: \u0939\u0941\u090f paints overlap, \u0915\u0930 paints order. Boards set the pair as a one-mark discrimination item, and the honest reflex is to ask: do the two actions OVERLAP (\u0939\u0941\u090f) or does one FINISH before the other begins (\u0915\u0930)? The lesson\u2019s census belongs wholly to \u0915\u0930; the \u0939\u0941\u090f form belongs to chapter 4\u2019s fuller clause machinery \u2014 but the boundary is worth naming here because speech uses both, side by side, every day.' },
    { kind: 'figure', caption: 'The means board: the three travel frames — the chain constant, the means variable, the sense \u201cby going\u201d.', svg: hin3DFig3('The means board with three travel frames: paidal jaa kar on foot, bas mem jaa kar by bus and tren mem jaa kar by train') },
    { kind: 'callout', tone: 'insight', title: 'Why a no-echo form is a gift', text: 'Every other verb-form in this book carries an echo — ता/ती/ते, या/ई/ए, गा/गे/गी — and each echo is a decision the speaker must get right. The कर chain carries NO echo at all: it never inflects, never agrees, never changes. That is why it is the learner\u2019s safest joining tool and the narrator\u2019s fastest: no agreement audit needed, just the order law and the same-subject law. Linguists call such forms invariant; the learner can call them the fixed gear — the one form that never surprises. The chapter\u2019s engine-room arc ends on this note: Hindi\u2019s verb system is echo-heavy everywhere, and its one echo-free joint — the कर chain — does more sentence-glue work than any inflected form in the language.' },
    { kind: 'para', text: 'Pedagogically the invariant changes the learning order: because the chain carries no echo, it can be taught BEFORE the finer agreement laws and used immediately \u2014 which is exactly how children acquire it. A Hindi-speaking toddler says \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e years before mastering the four-cell redirect of lesson 3.2, because the chain asks nothing but the order. The classroom implication for adult learners is the same: the chain is the FIRST clause-joining tool to deploy and the LAST to worry about \u2014 order and same-subject are its only laws. Everything else in the sentence runs by the earlier lessons\u2019 engines, and the chain simply rides under them.' },
    { kind: 'para', text: 'The relative timing inside the chain also has a fixed reading: the \u0915\u0930 action is COMPLETE before the main verb begins \u2014 not merely earlier. \u0916\u093e \u0915\u0930 \u0938\u094b\u092f\u093e means the eating was FINISHED when the sleeping started; Hindi has other machinery (\u0916\u093e\u0924\u0947 \u0939\u0941\u090f, the \u0939\u0941\u090f form) for overlap. This completeness is why the chain pairs so naturally with perfective main verbs: two completed actions, one agent, ordered. The exam items that hand you \u0916\u093e \u0915\u0930 against \u0916\u093e\u0924\u0947 \u0939\u0941\u090f as options are testing exactly this: completed-first versus overlapping \u2014 one form, one meaning, no crossover.' },
    { kind: 'callout', tone: 'historical', title: 'करना\u2019s long apprenticeship', text: 'The कर chain\u2019s helper is the same करना whose perfective किया lesson 3.2 met, and its apprenticeship to clause-linking goes back to the middle period: the old absolute construction (\u201chaving done X, [agent] did Y\u201d — Sanskrit\u2019s चेतुम्-family cousin) survived Indo-Aryan\u2019s restructuring as the कर/के pair. The means sense followed the sequence sense: a chain that stated \u201cdoing X first\u201d widened to \u201cdoing X as the instrument\u201d — पैदल जा कर is literally \u201chaving-walked, went\u201d compressed to \u201cwent by foot\u201d. The -के variant is the same form\u2019s speech-register twin, the split itself a register phenomenon the grammarians of the nineteenth century already noted. The chain you drill is thus the modern face of a construction older than the language\u2019s name.' },
    { kind: 'para', text: 'The twin jobs\u2019 history explains their modern division of labour. The SEQUENCE sense is the old absolute construction\u2019s direct heir: two actions, one agent, the earlier one in a participle form \u2014 the grammar of every storytelling tradition in the language. The MEANS sense grew later, as chains attached to motion verbs widened from \u201cdid X first\u201d to \u201cdid X by\u201d \u2014 the going became the instrument of the arriving. The modern language keeps both under one form because the underlying logic is identical: the \u0915\u0930 clause is the ACTION THE MAIN ONE STANDS ON \u2014 its premise, whether in time (sequence) or in manner (means). Read any \u0915\u0930 chain with that single thought and both jobs resolve.' },
    { kind: 'para', text: 'The proverbs and courtesy idioms deserve their own line, because the chain hides inside them. \u0926\u0947\u0916 \u0915\u0930 \u092c\u094b\u0932\u0928\u093e (to speak after seeing \u2014 look before you speak), \u0938\u094b\u091a \u0915\u0930 \u0915\u0939\u0928\u093e (to say after thinking \u2014 the measured reply) and \u0938\u0941\u0928 \u0915\u0930 \u092f\u093e\u0926 \u0915\u0930\u093e\u0928\u093e (to remind after hearing) are \u0915\u0930 chains with the main verb as the moral \u2014 the muhaavaraa stock the boards draw on. The request formulas ride the chain too: \u0916\u093e \u0915\u0930 \u091c\u093e\u0928\u093e (eat before going \u2014 the host\u2019s insistence) and \u092a\u0940 \u0915\u0930 \u091c\u093e\u0928\u093e are the courtesy imperatives of every household, and the teacher\u2019s \u0938\u0941\u0928 \u0915\u0930 \u092c\u0924\u093e\u092f\u094b (listen, then tell) is the daily drill-master of the form. A learner who reads the chain reflexively already owns half the idiom list \u2014 hear a two-word verb chain, expect a moral or a manner.' },
    { kind: 'para', text: 'The chain\u2019s service to the summary register closes the set: sports commentary, minutes and report speech compress identical chains. \u0916\u0947\u0932 \u0926\u0947\u0916 \u0915\u0930 \u0932\u094c\u091f \u0932\u093f\u092f\u093e (watched the game, then took a nap) is the family register; \u092c\u0948\u0920 \u0915\u0930 \u092a\u0922\u093c\u093e (sat and studied) the student register; \u0935\u093f\u0936\u094d\u0932\u0947\u0937\u0923 \u0915\u0930 \u0915\u0930 \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u0926\u093f\u092f\u093e (analysed, then reported) the office register. One mint, three walks of life \u2014 and the exam-fresh reader who hears the chain as order-plus-completion parses all three without a second look. The chapter\u2019s engines close on that practical note: the smallest form in the grammar, doing the largest share of the daily work.' },
    { kind: 'para', text: 'A last word on the chain\u2019s exam discipline. The \u0935\u093e\u0915\u094d\u092f \u0938\u0902\u092f\u094b\u091c\u0928 items reward the chain; the \u0936\u0941\u0926\u094d\u0927 \u0935\u093e\u0915\u094d\u092f items punish the -\u0915\u0947 colloquialism and the double \u0928\u0947; and the comprehension passages test the order reading at speed. The drill habit that covers all three: write one chain sentence a day in each job \u2014 sequence, means, span \u2014 and audit it with the three laws (mint, order, same-subject). Sixty sentences in two months and the chain stops being grammar and becomes reflex \u2014 which is the chapter\u2019s real exit criterion. The verbal system\u2019s census is now complete: mint the root, stamp the tense, echo the class, redirect the object, wear the masks, and link the clauses \u2014 Hindi\u2019s verb, end to end.' },
    { kind: 'para', text: 'One closing word on the chain\u2019s universality: it serves every register without changing a letter. The child\u2019s \u0916\u093e \u0915\u0930 \u0938\u094b \u0917\u092f\u093e, the newsreader\u2019s \u0938\u092e\u0940\u0915\u094d\u0937\u093e \u0915\u0930 \u0915\u0930 \u0918\u094b\u0937\u0923\u093e \u0915\u0940, the grandmother\u2019s \u0916\u093e \u0915\u0930 \u091c\u093e\u0928\u093e and the to-do list\u2019s \u092b\u093c\u093e\u0907\u0932 \u092d\u0947\u091c \u0915\u0930 \u0938\u094b \u091c\u093e\u090f \u2014 one mint, four lives. Few forms in any language serve every speaker so evenly, and fewer still reward the learner so instantly: master the chain and every register of Hindi becomes auditable at speed. The chapter\u2019s engines are yours \u2014 the census closes, and the sentence craft of chapter 4 awaits.' },
    { kind: 'para', text: 'And a practical gift for the exercises ahead: the chain is the cheapest sentence-stretcher in the language. When a composition asks for a fuller paragraph, the fastest honest expansion is chaining \u2014 take any two short sentences you can write correctly, order their actions, and join them with \u0915\u0930. \u0935\u0939 \u092c\u093e\u091c\u093c\u093e\u0930 \u0917\u092f\u093e plus \u0938\u092c\u094d\u091c\u093c\u0940 \u0932\u093e\u0908 becomes \u0935\u0939 \u092c\u093e\u091c\u093c\u093e\u0930 \u091c\u093e \u0915\u0930 \u0938\u092c\u094d\u091c\u093c\u0940 \u0932\u093e\u0908 \u2014 instantly more fluent, still fully lawful. Examiners read chained sentences as fluency markers; the reader hears them as native rhythm. Keep the mint, keep the order, keep the single subject \u2014 and the chain will carry your prose through every exam the shelf serves.' },
    { kind: 'formula', name: 'The कर craft, compressed', latex: '\\text{chain} = \\text{root} + \\text{कर} \\; (\\text{invariant}), \\quad \\text{main verb} \\to \\text{second action}', note: 'two jobs: sequence (कर action first) and means (कर action as instrument). One subject spans both clauses; one ने licenses the whole sentence in the perfective windows; the colloquial mint runs के, the written standard कर. 8 chains + 3 sequencings + 2 ne-spans + 3 means = 16 drilled frames.' },
    { kind: 'derivation', title: 'The craft total: 8 + 3 + 2 + 3 = 16', statement: 'Derive the lesson\u2019s 16-frame census from its four drilled sets and verify the total.', steps: [
      { label: 'Count the chains', explanation: 'the -कर mint: खा कर, पढ़ कर, जा कर, आ कर, देख कर, सुन कर, उठ कर, बैठ कर = 8 chains.' },
      { label: 'Count the sequencings', explanation: 'खाना खा कर सो गया, पत्र पढ़ कर मुस्कुराया, बाज़ार जा कर सब्ज़ी लाया = 3 sequencing drills.' },
      { label: 'Count the ne-spans', explanation: 'मैंने हाथ धो कर खाना खाया, उसने किताब बंद कर सो गया = 2 spanning drills, one ने each.' },
      { label: 'Count the means frames', explanation: 'पैदल जा कर, बस में जा कर, ट्रेन में जा कर = 3 travel frames.' },
      { label: 'Sum', explanation: '8 + 3 + 2 + 3 = 16 drilled frames — the craft census.' },
      { label: 'Verify the mint law', explanation: 'all 8 chains are root + कर with zero exceptions; the -के variant is a register twin, not a ninth chain.' },
    ], result: '16 drilled frames across 4 sets — the conjunctive craft this chapter holds the learner to.' },
    { kind: 'para', text: 'A worked walk through the census closes the arithmetic. Frame set 1, the mint: 8 chains, every one root + \u0915\u0930, testable in seconds. Frame set 2, the sequencings: 3 drilled narrations whose order is the grammar \u2014 eat-then-sleep, read-then-smile, go-then-bring. Frame set 3, the ne-spans: 2 sentences whose single \u0928\u0947 licenses both clauses. Frame set 4, the means: 3 travel frames on the constant \u091c\u093e \u0915\u0930 chain. The sum is 16, and the sets are deliberately unbalanced \u2014 the mint is the biggest because it is the productive core from which the other sets are built. Every exercise in this lesson draws from exactly these 16 frames; nothing outside the census appears.' },
    { kind: 'para', text: 'The compression economics explain the genre. A two-sentence English narration \u2014 \u201cShe cooked dinner. Then she called everyone.\u201d \u2014 becomes one Hindi sentence: \u0926\u093e\u0935\u0924 \u092c\u0928\u093e \u0915\u0930 \u0938\u092c\u0915\u094b \u092c\u0941\u0932\u093e\u092f\u093e \u2014 fewer words, same events, explicit order. News Hindi compresses identically: the minister reviewed the situation and announced the package as \u092e\u093f\u0928\u0938\u094d\u091f\u0930 \u0928\u0947 \u0938\u094d\u0925\u093f\u0924\u093f \u0915\u0940 \u0938\u092e\u0940\u0915\u094d\u0937\u093e \u0915\u0930 \u0915\u0930 \u092a\u0948\u0915\u0947\u091c \u0915\u0940 \u0918\u094b\u0937\u0923\u093e \u0915\u0940 \u2014 one \u0928\u0947, one chain, one main verb. This is why the UPSC paper\u2019s translation-from-Hindi items are chain-dense: the candidate who misses a chain misses an event. The census\u2019s 16 frames are small, but the reading skill they buy is the difference between translating Hindi and reading it.' },
    { kind: 'para', text: 'One more register note completes the picture: the chain in classroom and workplace instructions. The teacher\u2019s \u0938\u0941\u0928 \u0915\u0930 \u092c\u0924\u093e\u092f\u094b (listen, then tell), the supervisor\u2019s \u0926\u0947\u0916 \u0915\u0930 \u092c\u0924\u093e\u092f\u094b (check, then report) and the doctor\u2019s \u0916\u093e \u0915\u0930 \u0926\u0935\u093e \u0932\u0947\u0928\u093e (eat, then take the medicine \u2014 the order IS the medicine) are the daily drill-masters of the form. Workplace Hindi compresses checklists the same way: \u092b\u093c\u093e\u0907\u0932 \u0916\u094b\u0932 \u0915\u0930, \u0921\u0947\u091f\u093e \u0926\u0947\u0916 \u0915\u0930, \u0930\u093f\u092a\u094b\u0930\u094d\u091f \u092c\u0928\u093e \u0915\u0930 \u092d\u0947\u091c\u094b \u2014 four steps in one breath. The chain is thus the register of DOING \u2014 wherever Hindi organises action into steps, the \u0915\u0930 mint is the step-maker.' },
    { kind: 'para', text: 'The compression economics explain the genre. A two-sentence English narration \u2014 \u201cShe cooked dinner. Then she called everyone.\u201d \u2014 becomes one Hindi sentence: \u0926\u093e\u0935\u0924 \u092c\u0928\u093e \u0915\u0930 \u0938\u092c\u0915\u094b \u092c\u0941\u0932\u093e\u092f\u093e \u2014 fewer words, same events, explicit order. News Hindi compresses identically: the minister reviewed the situation and announced the package as \u092e\u093f\u0928\u0938\u094d\u091f\u0930 \u0928\u0947 \u0938\u094d\u0925\u093f\u0924\u093f \u0915\u0940 \u0938\u092e\u0940\u0915\u094d\u0937\u093e \u0915\u0930 \u0915\u0930 \u092a\u0948\u0915\u0947\u091c \u0915\u0940 \u0918\u094b\u0937\u0923\u093e \u0915\u0940 \u2014 one \u0928\u0947, one chain, one main verb. This is why the UPSC paper\u2019s translation-from-Hindi items are chain-dense: the candidate who misses a chain misses an event. The census\u2019s 16 frames are small, but the reading skill they buy is the difference between translating Hindi and reading it.' },
    { kind: 'example', title: 'Join two sentences with a कर chain', steps: [
      'Read the pair: उसने हाथ धोए। (he washed his hands.) फिर खाना खाया। (then he ate.)',
      'Take the law: the earlier action takes कर; the same subject spans both.',
      'Mint the chain: हाथ धो कर (having washed hands).',
      'Build the main clause with its ergative: उसने ... खाना खाया.',
      'Hence: उसने हाथ धो कर खाना खाया — one ने, one chain, the फिर absorbed into the order.',
    ], answer: 'उसने हाथ धो कर खाना खाया — the two sentences joined by the chain, the adverb retired.' },
    { kind: 'figure', caption: 'The ne-spanning diagram: two drilled sentences, each carrying exactly one ने that licenses both clauses of the chain.', svg: hin3DFig4('The ne spanning diagram with two sentences and a single ne arc covering both clauses of each chain') },
    { kind: 'heading', text: 'The Terms of the Chain' },
    { kind: 'terms', items: [
      { term: 'conjunctive participle', def: 'the root + कर link-form — invariant, no echo; the earlier action\u2019s carrier in narration and the instrument\u2019s marker in the means sense.' },
      { term: 'the sequencing law', def: 'the कर action precedes the main verb — the order is the grammar; no \u201cafter\u201d word needed.' },
      { term: 'the means sense', def: 'जा कर with a means-word (पैदल, बस में, ट्रेन में) names HOW the going happened — \u201cby doing\u201d.' },
      { term: 'the same-subject law', def: 'one doer spans both clauses; two doers need different machinery (the जब clause).' },
      { term: 'the ne-spanning law', def: 'in the perfective windows, ONE ने on the shared doer licenses the whole compound sentence — never one per clause.' },
      { term: 'बैठके', def: 'the colloquial -के variant of बैठकर — the speech register\u2019s twin mint; exams require कर.' },
      { term: 'खा कर', def: 'the census\u2019s first chain — having eaten; the pattern every other chain copies.' },
      { term: 'the invariant', def: 'the कर chain\u2019s gift: no gender, number or person — the one verb-form with no echo audit.' },
    ] },
    { kind: 'quiz', title: 'The Craft Check', items: [
      {
        q: 'खाना खा कर सो गया (khānā khā kar so gayā) — which action happened FIRST?',
        options: ['sleeping — the main verb leads', 'both together', 'the order is free', 'कर marks the second action', 'eating — the कर action precedes the main verb'],
        answer: 4,
        explain: 'The sequencing law: the कर action happened FIRST — eating, then sleeping. The chain\u2019s position before the main verb is the grammar itself; no adverb is needed, and the options that read the main verb first or the actions as simultaneous break the order law.',
      },
      {
        q: 'Which is the correct means-frame for \u201cwent by bus\u201d?',
        options: ['बस जा कर', 'बस का जा कर', 'जा कर बस', 'बस में जा कर', 'बस को जा कर'],
        answer: 3,
        explain: 'बस में जा कर — the means-word rides with its locative postposition before the constant chain जा कर. The census drills three frames (पैदल, बस में, ट्रेन में); the others either drop the postposition or scramble the chain.',
      },
      {
        q: 'मैंने हाथ धो कर खाना खाया — how many ने markers does the sentence carry?',
        options: ['two — one per clause', 'zero — कर blocks the ergative', 'one — the ने spans both clauses', 'three — one per verb and one for the object', 'ने never appears with कर chains'],
        answer: 2,
        explain: 'The ne-spanning law: one ने on the shared doer licenses the whole compound sentence — मैंने covers washing AND eating. Two ने markers is the classic error; zero breaks the perfective window; and कर never blocks the ergative — it rides under the main clause\u2019s licence.',
      },
      {
        q: 'उसने किताब बंद कर सो गया — the कर chain here carries which job?',
        options: ['the sequencing sense — closed first, then slept', 'the means sense — by closing', 'the passive voice', 'a question marker', 'the future marker'],
        answer: 0,
        explain: 'This is the sequence job: the closing happened first, the sleeping second. The means sense (जा कर with a travel frame) names the instrument of the MAIN action; here the chain is a first event, not an instrument. And the sentence stays active — one doer, two actions, one ने.',
      },
      {
        q: 'The colloquial variant of बैठकर heard in speech is…',
        options: ['बैठना', 'बैठता', 'बैठेंगे', 'बैठके', 'बैठा कर'],
        answer: 3,
        explain: 'बैठके is the speech register\u2019s twin mint of बैठकर — one chain, two dress-codes. The written standard and the exam answer keep कर; बैठता is the imperfective participle, बैठेंगे a future, and बैठा कर is not an attested variant.',
      },
    ] },
    { kind: 'exercises', title: 'The Chain Drill', sets: [
      { level: 'L1', questions: [
        {
          q: 'Mint the कर chain of देखना (to see) and उठना (to rise), with IAST.',
          solution: [
            'Take the mint: root + कर.',
            'So, देख → देख कर (dekh kar, having seen) and उठ → उठ कर (uṭh kar, having risen).',
            'Check the census: both chains are among the 8 drilled (chains 5 and 7).',
            'Note the invariance: no gender, no number — the same form serves every doer.',
            'Hence the mint is mechanical: root + कर, nothing else.',
          ],
          answer: 'देख कर (dekh kar) / उठ कर (uṭh kar) — root + कर.',
        },
        {
          q: 'Order the actions: \u201c(1) read the book, (2) sleep\u201d into one कर-chain sentence (subject: लड़का).',
          solution: [
            'Take the sequencing law: the FIRST action takes कर.',
            'Mint the chain: किताब पढ़ कर (kitāb paṛh kar, having read the book).',
            'Build the main verb: लड़का सोया (laṛkā soyā — the boy slept; intransitive, no ने, per lesson 3.2).',
            'So, लड़का किताब पढ़ कर सोया.',
            'Hence the order rides the grammar: reading chain first, sleeping main verb.',
          ],
          answer: 'लड़का किताब पढ़ कर सोया — read first, slept second.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Join with a chain: \u201cवह मुस्कुराया। पहले उसने पत्र पढ़ा।\u201d',
          solution: [
            'Identify the earlier action: reading the letter (पहले marks it).',
            'Mint the chain: पत्र पढ़ कर.',
            'Keep the main clause\u2019s ergative: उसने (the reading was transitive; the smiling carries the licence).',
            'So, उसने पत्र पढ़ कर मुस्कुराया — one ने, the पहले absorbed.',
            'Hence the two sentences are one chain: read, then smile.',
          ],
          answer: 'उसने पत्र पढ़ कर मुस्कुराया.',
        },
        {
          q: 'Give the means-frame sentence for \u201creached the city by train\u201d (subject: हम, verb पहुँचना past पहुँचे).',
          solution: [
            'Take the means census: ट्रेन में जा कर is the train frame.',
            'Build: हम ट्रेन में जा कर शहर पहुँचे (ham ṭren meṃ jā kar shahar pahuñce).',
            'Check the chain: जा कर carries the going; पहुँचे is the main verb — intransitive past, no ने.',
            'The sense: by-going, arrived — the instrument named.',
            'Hence the means frame answers HOW without an adverb.',
          ],
          answer: 'हम ट्रेन में जा कर शहर पहुँचे.',
          figures: [{ caption: 'The means frames counted, with the train frame lit.', svg: hin3DSol3('Solution figure of the means frames countable with the train frame highlighted among paidal, bas and cycle') }],
        },
        {
          q: 'Correct the register: \u201cवह बैठके खाना खाता है।\u201d for written exam use.',
          solution: [
            'Spot the colloquialism: बैठके is the -के variant.',
            'Take the exam law: the written standard keeps कर.',
            'So, वह बैठकर खाना खाता है.',
            'Note the sense: sitting, he eats — the कर chain as the accompanying pose (the means sense again).',
            'Hence one letter of register repaired: के → कर.',
          ],
          answer: 'वह बैठकर खाना खाता है — the written-standard chain.',
          figures: [{ caption: 'The register line: कर for scripts, के for speech.', svg: hin3DSol2('Solution figure of the kar versus ke register line showing baithakar as written standard and baithake as speech register') }],
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Build the ne-spanning sentence: \u201cI washed my hands, then ate.\u201d Then count the ने markers.',
          solution: [
            'Take the earlier action: hand-washing → the chain हाथ धो कर.',
            'License the perfective: the eater\u2019s ने — मैंने.',
            'Build: मैंने हाथ धो कर खाना खाया.',
            'Count: exactly ONE ने — it spans both clauses per the spanning law.',
            'Hence the sentence is licensed once; a second ने would be the classic error.',
          ],
          answer: 'मैंने हाथ धो कर खाना खाया — one ने, spanning both actions.',
        },
        {
          q: 'Two doers appear: \u201cमाँ ने खाना बनाया। बच्चा सो गया।\u201d — can these join as a कर chain? Explain and give the lawful joining.',
          solution: [
            'Run the same-subject law: the cook (माँ) and the sleeper (बच्चा) differ.',
            'Verdict: no कर chain — two doers need different machinery.',
            'Take the जब clause: जब माँ ने खाना बनाया, बच्चा सो गया (when mother cooked, the child slept).',
            'Note each clause keeps its own grammar: the ne-window on the cooking, the plain past on the sleeping.',
            'Hence the कर chain is for shared doers only — the boundary the boards test.',
          ],
          answer: 'No chain — same-subject law; use जब माँ ने खाना बनाया, बच्चा सो गया.',
        },
        {
          q: 'Read the long sentence: \u201cबहन ने चाय बना कर दद्दी को दिया।\u201d — parse both actions, the chain\u2019s job, and the ने span.',
          solution: [
            'Spot the chain: बना कर (having made) — the earlier action.',
            'Parse action 1: the sister made tea (बनाना, transitive).',
            'Parse the main verb: दिया (देना\u2019s perfective — gave, the vector verb of lesson 3.3\u2019s out-benefit).',
            'Check the ने: बहन ने — ONE marker licensing making AND giving.',
            'Hence the sentence is a ne-spanned chain with a vector main verb — three lessons in one line.',
          ],
          answer: 'बना कर (make-first) + दिया (give-main); बहन ने spans both — the out-benefit vector closing the chain.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Compose the full 4-action morning of a student as ONE sentence with three chains: wake → wash → eat → leave.',
          solution: [
            'Chain the earlier actions: उठ कर (waking), धो कर (washing), खा कर (eating).',
            'Main verb last: निकला (left) or गया (went).',
            'Build: लड़का उठ कर हाथ धो कर नाश्ता खा कर स्कूल गया (laṛkā uṭh kar hāth dho kar nāśtā khā kar skūl gayā).',
            'Check: three chains, one doer, one main verb — intransitive गया, no ने needed.',
            'Hence the chain machinery scales to any number of same-doer actions.',
          ],
          answer: 'लड़का उठ कर हाथ धो कर नाश्ता खा कर स्कूल गया — three chains, one doer.',
        },
        {
          q: 'Convert to the future: \u201cखाना खा कर सो गया\u201d → \u201chaving eaten, he WILL sleep.\u201d What carries the future?',
          solution: [
            'Keep the chain: खा कर — the invariant never changes.',
            'Send the future to the main verb: सोएगा (the ग promise, lesson 3.1).',
            'So, खाना खा कर सोएगा.',
            'Check: no ग on the chain — the carrier is always the main verb.',
            'Hence tense lives on the main clause; the chain stays timeless.',
          ],
          answer: 'खाना खा कर सोएगा — the chain invariant, the future on the main verb.',
        },
        {
          q: 'Deploy the means sense twice on one journey: walk to the station, then take the train — one sentence.',
          solution: [
            'Frame 1 (walk): पैदल स्टेशन जा कर — walking-to-the-station as the first leg.',
            'Frame 2 (train): ट्रेन में बैठ कर — or keep the means on the main verb.',
            'Build: वह पैदल स्टेशन जा कर ट्रेन में बैठ गया (vo paidal sṭeśan jā kar ṭren meṃ baiṭh gayā).',
            'Check the order: walking chain first, boarding main verb — the sequencing law.',
            'Hence both senses cooperate in one sentence: the means word rides the chain, the order carries the story.',
          ],
          answer: 'वह पैदल स्टेशन जा कर ट्रेन में बैठ गया.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Audit: \u201cउसने खिड़की खोल कर पत्र पढ़ा।\u201d — name the chain, the main verb\u2019s class, and the ने span.',
          solution: [
            'Chain: खोल कर (having opened) — the window-opening first.',
            'Main verb: पढ़ा — पढ़ना transitive, simple past (a ne-window).',
            'Span: उसने — one ergative licensing opening AND reading.',
            'Check the objects: खिड़की (f) opened; पत्र (m) read — the main verb echoes the LETTER (पढ़ा masculine), the chain\u2019s खोल is invariant.',
            'Hence the audit confirms: chain first, echo on the main verb\u2019s object, one ने.',
          ],
          answer: 'खोल कर chain; पढ़ा transitive ne-window echoing पत्र; one ने spans both.',
        },
        {
          q: 'Translate the narrative logic: why does Hindi prefer \u201cखा कर सो गया\u201d to two sentences? Give one stylistic and one grammatical reason.',
          solution: [
            'Stylistic: the chain compresses two clauses into one breath — narration flows at speech speed.',
            'Grammatical: the chain states the ORDER structurally — no फिर/पहले adverb needed, no ambiguity.',
            'Add the licensing economy: one ने (or none) serves both clauses.',
            'Note the genre habit: Hindi storytelling runs chains in nearly every third sentence.',
            'Hence the chain is both the economy and the rhythm of Hindi narration.',
          ],
          answer: 'Compression + structural order: one breath, no adverbs, one licence.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compose a 3-line story exercising: (1) a sequencing chain, (2) a means frame, (3) a ne-spanned chain with a transitive main verb. Label each.',
          solution: [
            'Line 1 (sequence): वह पढ़ कर हँसा (vo paṛh kar hasā — he read, then laughed; intransitive main, no ने).',
            'Line 2 (means): वह पैदल बाज़ार जा कर सब्ज़ी लाया (walking frame + bring-main).',
            'Line 3 (ne-span): उसने सब्ज़ी धो कर खाना बनाया (washed-first chain; बनाना transitive, ने spans).',
            'Check: three frames, one doer, all laws held.',
            'Hence the craft closes the chapter in prose.',
          ],
          answer: 'पढ़ कर हँसा / पैदल जा कर लाया / धो कर बनाया — sequence, means, ne-span.',
        },
        {
          q: 'Prove the 16-frame total from the census and verify the mint law across all 8 chains.',
          solution: [
            'List the sets: chains 8 (खा, पढ़, जा, आ, देख, सुन, उठ, बैठ + कर), sequencings 3, ne-spans 2, means 3.',
            'Sum: 8 + 3 + 2 + 3 = 16.',
            'Verify the mint: every chain is exactly root + कर — no affixes, no exceptions.',
            'Verify the invariance: no chain changes for any doer — the no-echo gift.',
            'Hence 16 frames on one mechanical mint — the chapter\u2019s last census closes.',
          ],
          answer: '16 = 8 + 3 + 2 + 3; all 8 chains root + कर, fully invariant.',
          figures: [{ caption: 'The chain mint and its 8 products, counted.', svg: hin3DSol1('Solution figure of the chain mint showing four roots khaa paRha jaa dekh each bolting kar to form the chains') }],
        },
      ] },
    ] },
  ],
}
