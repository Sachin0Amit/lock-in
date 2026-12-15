import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 3 — lesson 3.2 "The Transitive-ne Rule"
 * (SEAT B of the hindi-ch03 authoring swarm; task 4-B; ORCHESTRATOR-WRITES
 * after the gateway wall, the runs 5/6/7/14/22 precedent).
 *
 * The lesson carries the ergative surprise: the 3 ne-windows (simple past,
 * perfect, pluperfect — the only windows where ने lives), the 4-cell
 * agreement redirect (the verb echoes the OBJECT, never the ने-subject:
 * f.sg→खाई, m.sg→खाया, f.pl→खाईं, m.pl→खाए), the 4-line intransitive
 * exemption (सोया/गई/हँसे/दौड़ा — no ने ever), the verb-class census
 * 8 transitive + 6 intransitive + the labile pair पकना/पकाना, the 3-line
 * ko-default (the marked object → the 3mp default), and the 8 ne-pronoun
 * forms (मैंने…उन्होंने).
 *
 * Prefix law: every helper and figure function carries the hin3B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin3Bc = {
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
const hin3Bf = 'system-ui, sans-serif'
const hin3Br = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin3B SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin3BTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin3Bc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin3Br(x)}" y="${hin3Br(y)}" font-family="${hin3Bf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin3BDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin3Bc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin3Br(x)}" y="${hin3Br(y)}" font-family="${hin3Bf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Bc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin3Br(x1)}" y1="${hin3Br(y1)}" x2="${hin3Br(x2)}" y2="${hin3Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin3BRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin3Br(x)}" y="${hin3Br(y)}" width="${hin3Br(w)}" height="${hin3Br(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin3BArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[0]! * s * 0.6]
  return `<polygon points="${hin3Br(x)},${hin3Br(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin3BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin3Bc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin3BLine(x1, y1, x2, y2, color, w, dash) + hin3BArrowHead(x2, y2, a, color)
}

const hin3BPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin3Bc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin3BRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin3BTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin3BBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin3Br(cx)}" cy="${hin3Br(cy)}" r="9.5" fill="${hin3Bc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin3Br(cx)}" y="${hin3Br(cy + 4)}" font-family="${hin3Bf}" font-size="11" fill="${hin3Bc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`


/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the ne decision tree */
const hin3BFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 440, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the ne decision tree: three gates before the ने lands', 13.5, hin3Bc.deep, 'middle', '700'))
  const gates: Array<[string, string, string, string, string]> = [
    ['1', 'GATE 1 — is the verb transitive?', 'खाना, पीना, पढ़ना, लिखना … pass; सोना, जाना, हँसना exit', 'the class decides first — 8 transitive vs 6 intransitive', hin3Bc.amber],
    ['2', 'GATE 2 — is the aspect perfective?', 'the 3 windows: simple past, perfect, pluperfect', 'the imperfective (खाता है) and continuous (खा रहा है) exit', hin3Bc.orange],
    ['3', 'GATE 3 — who is the subject?', 'the agent takes ने: मैंने, उसने, लड़के ने', 'intransitives never pass gate 1, so ने never reaches them', hin3Bc.teal],
  ]
  gates.forEach((g, i) => {
    const y = 52 + i * 108
    p.push(hin3BRect(30, y, 640, 92, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel, g[4], 2, 10))
    p.push(hin3BBadge(56, y + 46, g[0], g[4]))
    p.push(hin3BTxt(80, y + 28, g[1], 12.5, g[4], 'start', '700'))
    p.push(hin3BTxt(80, y + 48, g[2], 10.5, hin3Bc.ink, 'start'))
    p.push(hin3BTxt(80, y + 66, g[3], 10, hin3Bc.tealInk, 'start'))
    if (i < 2) p.push(hin3BArrow(350, y + 94, 350, y + 105, hin3Bc.green, 2.4))
  })
  p.push(hin3BRect(30, 380, 640, 44, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 398, 'transitive + perfective = ने; any other answer = no ने', 12, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BTxt(350, 414, 'the tree is short on purpose: two questions, one verdict', 9.5, hin3Bc.tealInk))
  return hin3BSvg(700, 452, label, p.join(''))
}

/* F2 — the 3-window timeline */
const hin3BFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 330, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the three ne-windows: only the perfective aspects let ने through', 13.5, hin3Bc.deep, 'middle', '700'))
  const axis = 60
  p.push(hin3BLine(50, 250, 650, 250, hin3Bc.ink, 2.4))
  p.push(hin3BArrowHead(650, 250, 0, hin3Bc.ink))
  p.push(hin3BTxt(660, 254, 'now', 10.5, hin3Bc.ink, 'start', '700'))
  const wins: Array<[string, string, string, boolean]> = [
    ['simple past', 'लड़के ने रोटी खाई', 'the done deal', true],
    ['perfect', 'लड़के ने रोटी खाई है', 'the bridge standing', true],
    ['pluperfect', 'लड़के ने रोटी खाई थी', 'the earlier of two pasts', true],
    ['imperfective', 'लड़का रोटी खाता है', 'window shut — no ने', false],
    ['continuous', 'लड़का रोटी खा रहा है', 'window shut — no ने', false],
  ]
  wins.forEach((w, i) => {
    const x = 70 + i * 122
    const y = w[3] ? 70 : 170
    p.push(hin3BRect(x, y, 110, 66, w[3] ? hin3Bc.panel2 : hin3Bc.white, w[3] ? hin3Bc.amber : hin3Bc.red, 1.8, 8))
    p.push(hin3BTxt(x + 55, y + 18, w[0], 11, w[3] ? hin3Bc.amber : hin3Bc.red, 'middle', '700'))
    p.push(hin3BTxt(x + 55, y + 36, w[3] ? 'ने LIVES' : 'no ने', 9.5, w[3] ? hin3Bc.deep : hin3Bc.red, 'middle', '700'))
    p.push(hin3BTxt(x + 55, y + 52, w[2], 8.5, hin3Bc.tealInk, 'middle'))
    if (w[3]) p.push(hin3BLine(x + 55, y + 66, x + 55, 244, hin3Bc.amber, 1.4, '3,3'))
  })
  p.push(hin3BRect(50, 272, 600, 44, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 290, '3 lit windows + 2 shut windows = the full aspect map of ने', 11.5, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BTxt(350, 306, 'the ने windows are exactly the tenses built on the perfective participle', 9.5, hin3Bc.tealInk))
  return hin3BSvg(700, 342, label, p.join(''))
}

/* F3 — the agreement redirect diagram */
const hin3BFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 330, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the redirect: the verb bends to the OBJECT, never to the ने-subject', 13.5, hin3Bc.deep, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['लड़के ने रोटी खाई', 'रोटी = f.sg', 'verb = खाई (f)', 'the ती echo reads the BREAD'],
    ['लड़के ने सेब खाया', 'सेब = m.sg', 'verb = खाया (m)', 'the या echo reads the APPLE'],
    ['लड़के ने रोटियाँ खाईं', 'रोटियाँ = f.pl', 'verb = खाईं (f.pl)', 'the ईं echo reads the BREADS'],
    ['लड़के ने सेब खाए', 'सेब = m.pl', 'verb = खाए (m.pl)', 'the ए echo reads the APPLES'],
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 56
    p.push(hin3BRect(30, y, 300, 46, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2, hin3Bc.amber, 1.8, 8))
    p.push(hin3BDev(150, y + 30, r[0], 14.5))
    p.push(hin3BArrow(336, y + 23, 372, y + 23, hin3Bc.orange, 2.2))
    p.push(hin3BRect(378, y, 130, 46, hin3Bc.panel, hin3Bc.sep, 1.6, 8))
    p.push(hin3BTxt(443, y + 28, r[1], 10.5, hin3Bc.ink, 'middle', '700'))
    p.push(hin3BArrow(514, y + 23, 550, y + 23, hin3Bc.orange, 2.2))
    p.push(hin3BRect(556, y, 116, 46, hin3Bc.white, hin3Bc.orange, 1.8, 8))
    p.push(hin3BDev(614, y + 30, r[2], 13.5))
    p.push(hin3BTxt(350, y - 6, r[3], 9, hin3Bc.tealInk))
  })
  p.push(hin3BRect(30, 288, 642, 28, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 306, 'the ने arrow points LEFT at the agent; the echo-arrow bends RIGHT to the object', 10.5, hin3Bc.deep, 'middle', '700'))
  return hin3BSvg(700, 340, label, p.join(''))
}

/* F4 — the ko-default board */
const hin3BFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 688, 300, hin3Bc.paper, hin3Bc.green, 1.6, 12))
  p.push(hin3BTxt(350, 32, 'the ko-default: a marked object frees the verb to the 3mp default', 13.5, hin3Bc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['माँ ने बच्चे को सुलाया', 'बच्चे को = marked', 'सुलाया — 3sg default, deaf to the child'],
    ['लड़के ने लड़की को देखा', 'लड़की को = marked', 'देखा — 3sg default, deaf to the girl'],
    ['उन्होंने हमें बुलाया', 'हमें = marked', 'बुलाया — 3sg default, deaf to us'],
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 62
    p.push(hin3BRect(30, y, 320, 52, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2, hin3Bc.amber, 1.8, 8))
    p.push(hin3BDev(190, y + 32, r[0], 14))
    p.push(hin3BPill(368, y + 16, r[1], hin3Bc.orange, 9.5))
    p.push(hin3BRect(500, y, 172, 52, hin3Bc.panel, hin3Bc.teal, 1.8, 8))
    p.push(hin3BDev(586, y + 24, r[2].split(' — ')[0], 13.5))
    p.push(hin3BTxt(586, y + 42, r[2].split(' — ')[1], 8, hin3Bc.tealInk))
  })
  p.push(hin3BRect(30, 248, 642, 40, hin3Bc.panel, hin3Bc.sep, 1.8, 8))
  p.push(hin3BTxt(350, 266, 'को marks the object as specific — and the verb stops echoing it', 11.5, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BTxt(350, 280, 'the default form is the bare 3sg masculine: सुलाया, देखा, बुलाया', 9.5, hin3Bc.tealInk))
  return hin3BSvg(700, 312, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

const hin3BSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 478, 150, hin3Bc.paper, hin3Bc.amber, 1.6, 10))
  p.push(hin3BTxt(245, 30, 'the verb-class split board', 12, hin3Bc.deep, 'middle', '700'))
  p.push(hin3BRect(30, 50, 210, 80, hin3Bc.white, hin3Bc.amber, 1.8, 8))
  p.push(hin3BTxt(135, 70, '8 transitive (ने possible)', 10.5, hin3Bc.amber, 'middle', '700'))
  p.push(hin3BDev(135, 102, 'खाना पीना पढ़ना लिखना', 11.5))
  p.push(hin3BRect(250, 50, 210, 80, hin3Bc.white, hin3Bc.teal, 1.8, 8))
  p.push(hin3BTxt(355, 70, '6 intransitive (ने never)', 10.5, hin3Bc.teal, 'middle', '700'))
  p.push(hin3BDev(355, 102, 'सोना जाना आना हँसना', 11.5))
  p.push(hin3BTxt(245, 140, 'the labile pair पकना/पकाना bridges the boards', 9.5, hin3Bc.ink, 'middle', '600'))
  return hin3BSvg(490, 162, label, p.join(''))
}

const hin3BSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 478, 150, hin3Bc.paper, hin3Bc.orange, 1.6, 10))
  p.push(hin3BTxt(245, 30, 'the 4-cell agreement redirect', 12, hin3Bc.deep, 'middle', '700'))
  const cells: Array<[string, string]> = [['रोटी → खाई', 'f.sg'], ['सेब → खाया', 'm.sg'], ['रोटियाँ → खाईं', 'f.pl'], ['सेब → खाए', 'm.pl']]
  cells.forEach((c, i) => {
    const x = 30 + (i % 2) * 224
    const y = 48 + Math.floor(i / 2) * 44
    p.push(hin3BRect(x, y, 210, 36, i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2, hin3Bc.orange, 1.6, 8))
    p.push(hin3BDev(x + 100, y + 24, c[0], 12))
    p.push(hin3BTxt(x + 190, y + 24, c[1], 8.5, hin3Bc.tealInk, 'start'))
  })
  p.push(hin3BTxt(245, 142, 'the object commands; the ने-subject never echoes', 9.5, hin3Bc.tealInk, 'middle', '600'))
  return hin3BSvg(490, 162, label, p.join(''))
}

const hin3BSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin3BRect(6, 6, 478, 150, hin3Bc.paper, hin3Bc.teal, 1.6, 10))
  p.push(hin3BTxt(245, 30, 'the 8 ne-pronoun forms', 12, hin3Bc.deep, 'middle', '700'))
  const forms: Array<[string, string]> = [['मैंने', '1sg'], ['हमने', '1pl'], ['तूने', '2int'], ['तुमने', '2fam'], ['इसने', '3near'], ['उसने', '3far'], ['इन्होंने', '3near pl'], ['उन्होंने', '3far pl']]
  forms.forEach((f, i) => {
    const x = 26 + (i % 4) * 112
    const y = 46 + Math.floor(i / 4) * 44
    p.push(hin3BRect(x, y, 104, 36, (i % 2 === 0 ? hin3Bc.white : hin3Bc.panel2), i >= 6 ? hin3Bc.orange : hin3Bc.teal, 1.6, 8))
    p.push(hin3BDev(x + 52, y + 24, f[0], 11.5))
    p.push(hin3BTxt(x + 52, y + 34, f[1], 7.5, hin3Bc.tealInk))
  })
  p.push(hin3BTxt(245, 142, 'the plural ergatives spell themselves out: इन्होंने / उन्होंने', 9, hin3Bc.ink, 'middle', '600'))
  return hin3BSvg(490, 162, label, p.join(''))
}


export const lessonHin302: Lesson = {
  id: 'hin-transitive-ne-rule',
  number: '3.2',
  title: 'The Transitive-ne Rule',
  concepts: [
    'the 3 ne-windows: simple past, perfect, pluperfect',
    'the agreement redirect: the verb echoes the OBJECT',
    'the intransitive exemption: no ने ever',
    'the verb-class census: 8 transitive + 6 intransitive',
    'the labile pair पकना/पकाना and the -ā transitiviser',
    'the ko-default: the marked object frees the verb',
    'the 8 ne-pronoun forms',
  ],
  objectives: [
    'Decide in two gates whether a sentence takes ने.',
    'Redirect the verb\u2019s echo to the object across all four number-gender cells.',
    'Split any verb into the transitive or intransitive class, and name the labile pair.',
    'Pick the 3mp default when the object carries को, and recite the 8 ne-pronoun forms.',
  ],
  prerequisites: ['hin-tam-census'],
  sources: ['hin-ch03-ground'],
  blocks: [
    { kind: 'heading', text: 'The Ergative Surprise' },
    { kind: 'para', text: 'Lesson 3.1\u2019s perfect rows wore a small word on the subject — ने — and promised this lesson would price it. Here is the promise kept. Hindi does something most big languages do not: in the three perfective windows, the sentence\u2019s GRAMMAR reorganises. The doer stops behaving like a normal subject — it takes the postposition ने (ne), and the verb stops listening to it. Instead the verb turns and echoes the OBJECT: लड़के ने रोटी खाई (laṛke ne roṭī khāī, the boy ate the bread) — the verb खाई is feminine, not because the boy is feminine, but because the BREAD is. Linguists call this the ergative alignment, and Hindi runs it with such regularity that once the two gates are learned, the system is entirely mechanical. The surprise is real — every learner feels it — but the machine behind it is the same echo discipline chapter 2 and lesson 3.1 already taught you to read.' },
    { kind: 'callout', tone: 'definition', title: 'The ergative (ने) construction — the formal definition', text: 'In the three perfective windows (the simple past, the perfect and the pluperfect), a TRANSITIVE verb\u2019s agent is marked with the postposition ने, and the verb agrees with the direct OBJECT — its gender and number — rather than with the agent. The agent\u2019s own gender becomes grammatically invisible in those windows: मैंने (maiṃne, I — masculine speaker — having done) and मैंने carry no ता/ती echo at all. The construction is called ergative because the marked agent (the ergative) stands apart from the unmarked subject of every intransitive sentence, which keeps its ordinary agreement. The rule is closed: no ने outside the three windows, no ने with an intransitive, no verb echo of a ने-marked agent.' },
    { kind: 'para', text: 'Read the classic sentence slowly and watch the machinery. लड़के ने रोटी खाई (laṛke ne roṭī khāī). The subject लड़का (laṛkā, boy) has morphed to लड़के — the oblique form you drilled in chapter 2, because postpositions force the oblique — and carries ने. The verb खाना (to eat) has shed its infinitive and worn the perfective participle खाई — feminine singular, the gender of रोटी (roṭī, bread). The boy\u2019s masculinity appears NOWHERE in the verb. Swap the object for an apple — लड़के ने सेब खाया (laṛke ne seb khāyā) — and the verb turns masculine, because सेब (seb) is masculine. The boy did not change; the grammar did. This is the single most examined fact of Hindi grammar, and this lesson pins every cell of it.' },
    { kind: 'para', text: 'The redirect\u2019s pronoun side shows the loyalty flip at its starkest. \u092e\u0948\u0902\u0928\u0947 \u0930\u094b\u091f\u0940 \u0916\u093e\u0908 (mai\u1e43ne ro\u1e6d\u012b kh\u0101\u012b, I ate the bread) \u2014 the speaker\u2019s own gender (male or female) leaves no trace on the verb; the bread\u2019s gender owns it completely. Compare the unmarked frame \u092e\u0948\u0902 \u0930\u094b\u091f\u0940 \u0916\u093e\u0924\u093e \u0939\u0942\u0901 (I eat bread), where the verb\u2019s \u0916\u093e\u0924\u093e reads the SPEAKER. Same person, same verb root, opposite echo owners \u2014 and the switch is entirely the \u0928\u0947\u2019s doing. This is the cleanest possible demonstration that the ergative is about grammar, not about sex or animacy: the moment \u0928\u0947 lands, the agent\u2019s echo vote is revoked and the object votes instead. Boards love this frame because it separates learners who memorised \u201cne means past\u201d from learners who understood the redirect.' },

    { kind: 'heading', text: 'The Two Gates' },
    { kind: 'para', text: 'Whether ने appears is settled by two questions, asked in order. Gate 1: is the verb TRANSITIVE — does it act on an object? The census of this lesson names 8 drilled transitives (खाना to eat, पीना to drink, पढ़ना to read, लिखना to write, देखना to see, करना to do, बनाना to make, तोड़ना to break) and 6 drilled intransitives (सोना to sleep, जाना to go, आना to come, हँसना to laugh, बैठना to sit, दौड़ना to run). Intransitives fail gate 1 instantly and permanently: लड़का सोया (laṛkā soyā, the boy slept), लड़की गई (laṛkī gaī, the girl went), वे हँसे (ve hase, they laughed), घोड़ा दौड़ा (ghoṛā dauṛā, the horse ran) — no ने, ever, and the verb echoes the SUBJECT as usual (सोया masculine because the boy is; गई feminine because the girl is). Gate 2: is the aspect PERFECTIVE — one of the three windows (simple past, perfect, pluperfect)? An imperfective or continuous sentence fails gate 2 even with a transitive verb: लड़का रोटी खाता है (the boy eats bread — habitual, no ने, verb echoes the boy) and लड़का रोटी खा रहा है (the boy is eating bread — continuous, no ने). Pass both gates and ने lands on the agent.' },
    { kind: 'figure', caption: 'The ne decision tree: gate 1 asks transitive or not; gate 2 asks perfective or not; the agent then wears ने and the verb bends to the object.', svg: hin3BFig1('The ne decision tree with three gates: transitivity, perfective aspect and the agent marker, from khaana to sopa with the eight transitive and six intransitive census verbs') },
    { kind: 'figure', caption: 'The three ne-windows lit against the two shut aspects: simple past, perfect and pluperfect carry ने; the habitual and the continuous never do.', svg: hin3BFig2('The three ne windows timeline: simple past, perfect and pluperfect lit with ne living, against the imperfective and continuous windows shut with no ne') },
    { kind: 'heading', text: 'The Agreement Redirect: Four Cells' },
    { kind: 'para', text: 'Once ने lands, the verb\u2019s loyalty flips. The perfective participle carries the same four-way echo chapter 2 taught on adjectives — but now it points at the object. The census runs the grid on one agent (लड़के ने, the boy having done) and four objects: रोटी खाई (roṭī khāī — feminine singular object, feminine singular verb); सेब खाया (seb khāyā — masculine singular object, masculine singular verb); रोटियाँ खाईं (roṭiyāṁ khāīṃ — feminine plural object, feminine plural verb, the nasal ईं); सेब खाए (seb khāe — masculine plural object, masculine plural verb). Four cells, four forms, zero exceptions. And the flip is total: the agent could be a room full of boys and the verb would still be खाई if the bread is one feminine piece. The listener hears the object through the verb — the ergative sentence is an object-announcing machine.' },
    { kind: 'para', text: 'The redirect\u2019s most quoted demonstration is the double-agreement surprise: लड़के ने रोटी खाई (the boy ate the bread) versus लड़की ने रोटी खाई (the GIRL ate the bread). The verbs are identical — both खाई — because the object never changed. Only the ने marker changes: लड़के ने (the boy) against लड़की ने (the girl; a feminine subject takes ने directly, no oblique needed since लड़की already ends consonant-side). Now flip the object instead: लड़के ने सेब खाया — the verb turns masculine. Two levers, two readings: ने marks WHO did it, the echo says WHAT got done. Boards exploit both levers in the same question, and the figure lays the four cells out with the echo-arrow bends.' },
    { kind: 'para', text: 'Plural agents stress-test the redirect and show its indifference to number. लड़कों ने रोटी खाई (laṛkoṃ ne roṭī khāī, the boys ate the bread) — the plural agent wears ने after the oblique plural लड़कों, and the verb stays singular feminine खाई because ONE bread was eaten. Compare लड़कों ने रोटियाँ खाईं — many boys, many breads, and now the verb is feminine plural. The redirect tracks the OBJECT’S number, never the agent’s: a thousand agents and one bread is still खाई. The mixed-gender agent group runs the same law: लड़के और लड़की ने खेल देखा (the boy and the girl saw the match) — one ने after the whole compound subject, the verb masculine because the match is. Learners who expect agreement with the nearest agent lose the mark here; the object’s census is the only census the verb reads.' },
    { kind: 'figure', caption: 'The agreement redirect diagram: the ने arrow points at the agent, but the verb\u2019s echo-arrow bends to the object — all four gender-number cells shown on one agent.', svg: hin3BFig3('The agreement redirect diagram with four rows: rotii khaaii, seb khaayaa, rotiyaan khaaiin and seb khaae showing the verb bending to each object class') },
    { kind: 'table', caption: 'The agreement redirect census: 4 cells on one agent, the verb reading the object in every one.', head: ['object', 'object class', 'sentence', 'verb form'], rows: [
      ['रोटी (roṭī)', 'feminine singular', 'लड़के ने रोटी खाई', 'खाई — f echo'],
      ['सेब (seb)', 'masculine singular', 'लड़के ने सेब खाया', 'खाया — m echo'],
      ['रोटियाँ (roṭiyāṁ)', 'feminine plural', 'लड़के ने रोटियाँ खाईं', 'खाईं — f.pl echo'],
      ['सेब (seb, plural sense)', 'masculine plural', 'लड़के ने सेब खाए', 'खाए — m.pl echo'],
    ] },
    { kind: 'heading', text: 'The Verb-Class Census' },
    { kind: 'para', text: 'Gate 1 needs a verb-class reflex, and reflexes come from censuses. The transitive side holds 8 drill verbs: खाना (eat), पीना (drink), पढ़ना (read), लिखना (write), देखना (see), करना (do), बनाना (make) and तोड़ना (break) — every one of them acts on an object, every one of them can open a ने window. The intransitive side holds 6: सोना (sleep), जाना (go), आना (come), हँसना (laugh), बैठना (sit) and दौड़ना (run) — actions that live in the doer and spill onto nothing. Drill the split until it is a reflex: hear पीना and think ने-possible; hear गिरना (fall) and think ने-impossible. One honest wrinkle completes the census: the labile pair पकना (paknā, to cook — of the food itself) and पकाना (pakānā, to cook — of the cook) — the same root with the -ā transitiviser bolted on. खाना पक गया (the food got cooked — intransitive, no ने) versus उसने खाना पकाया (he cooked the food — transitive, ने on the cook). The -ā suffix is Hindi\u2019s standing transitiviser, and meeting it here explains a hundred verb pairs at once.' },
    { kind: 'callout', tone: 'warn', title: 'The reflexive trap: हँसना and its false friends', text: 'The two most reliable intransitive errors in exam scripts: treating हँसना (hasnā, to laugh) as transitive because laughter "acts on" a joke, and treating जाना (jānā, to go) as transitive because you go TO somewhere. The test is grammatical, not semantic: हँसना takes no object (हम हँसे — we laughed; never हमने हँसा in the standard register), and जाना\u2019s destination rides a postposition (बाज़ार को/में), which makes it an oblique companion, not a direct object. The same defence covers सोना, बैठना and दौड़ना. When in doubt, run the frame test: can you ask the verb WHAT was acted upon? If the answer needs a postposition to phrase, the verb is intransitive and the ने windows stay shut.' },
    { kind: 'heading', text: 'The ko-Default' },
    { kind: 'para', text: 'One refinement completes the redirect, and it is the refinement boards test hardest. When the object is SPECIFIC and HUMAN (or specific enough to matter), Hindi marks it with को (ko) — the accusative postposition chapter 2 introduced — and the verb, freed from echoing, falls back to its default: the bare masculine singular. माँ ने बच्चे को सुलाया (māṁ ne bacce ko sulāyā, the mother put the child to sleep) — the verb सुलाया is masculine singular regardless of the child\u2019s gender. लड़के ने लड़की को देखा (laṛke ne laṛkī ko dekhā, the boy saw the girl) — देखा is masculine singular although the girl is feminine; compare the unmarked लड़के ने लड़की देखी (the boy saw a girl — the girl is a class member, the verb echoes her). The 3rd drilled line runs it on a pronoun: उन्होंने हमें बुलाया (unhonne hameṃ bulāyā, they called us) — हमें is the marked form of हम, and बुलाया stays default. The principle: marked object, silent echo; unmarked object, live echo.' },
    { kind: 'para', text: 'The pronoun objects make the override a daily reflex, because their को-forms are fused and frequent. मुझे (mujhe, me), हमें (hameṃ, us), तुम्हें (tumheṃ, you-all), उसे (use, him-her), इन्हें (inheṃ, these) — the dative-accusative forms chapter 2’s grid pinned. Every one of them, as an object in a ne-window, triggers the default: उसने मुझे देखा (usne mujhe dekhā, he saw me — देखा default, deaf to the fact that I am the object); उसने हमें बुलाया (he called us); मैंने उसे पढ़ा (maiṃne use paṛhā, I read it-him). The contrast with the unmarked pronoun object is rarer but real — the demonstrative objects can appear bare in the neuter-generic sense — but the drilled habit is simple: fused को-form in sight, verb in the default. The exercise set drills this until the eye catches मुझे/हमें/उसे the way it catches ने itself.' },
    { kind: 'para', text: 'Why does the language run a default at all? Because को already says the object is specific and individuated — the listener has the person pinned — so the echo would be redundant information, and Hindi drops redundancies when the listener is already served. The default is the verb\u2019s dictionary-citation form for the perfective: the bare masculine singular. This is also the form Hindi quotes verbs in when telling stories about doing: पढ़ा, लिखा, देखा, किया (from करना\u2019s irregular perfective किया). The ko-default therefore doubles as the story-teller\u2019s resting form — one more reason the boards drill it: a marked object with an echoing verb is a mechanical error, and spotting it is a guaranteed mark.' },
    { kind: 'figure', caption: 'The ko-default board: three drilled lines where the marked object (को/हमें) frees the verb into the bare 3sg masculine default.', svg: hin3BFig4('The ko default board with three rows: maa ne bacce ko sulaayaa, larke ne larkee ko dekhaa and unhonne hameN bulaayaa showing the bare masculine singular default verbs') },
    { kind: 'heading', text: 'The ne-Pronouns' },
    { kind: 'para', text: 'The agents of ने sentences wear the ergative pronoun forms — chapter 2\u2019s grid, column 3, now doing its main job. The census runs all 8: मैंने (maiṃne, I), हमने (hamne, we), तूने (tūne, you-intimate), तुमने (tumne, you-familiar), इसने (isne, this-one), उसने (usne, that-one), इन्होंने (inhonne, these) and उन्होंने (unhonne, those). The plural ergatives spell themselves out — इन्होंने and उन्होंने are long words, and learners who shortcut them to इन्होने lose the mark; the nasal हों carries the plural. The noun agents follow the oblique-plus-ने pattern: लड़का → लड़के ने, आदमी → आदमी ने (no change — the oblique of a consonant-final noun is itself), माता → माता ने. The ergative pronouns are worth reciting as a chant, because they appear in every past-tense conversation: मैंने खाया (I ate), तुमने लिखा (you wrote), उसने देखा (he saw). Eight forms, one job, forever.' },
    { kind: 'para', text: 'The noun agents’ oblique choreography deserves its own recitation, because postpositions always force the oblique — and ने is a postposition. The masculine -ā nouns flip: लड़का becomes लड़के ने, कमरा would become कमरे ने (if a room ever did anything). Consonant-final nouns do not change: आदमी ने (the man did), दोस्त ने (the friend did) — the oblique of a consonant-final noun is the noun itself, as chapter 2 pinned. Feminine nouns do not change either: बहन ने (the sister did), माता ने, सरकार ने. So the only morphological event the ने phrase ever triggers is the masculine -ā → -e flip, one rule, already yours from the postposition table. The learner’s checklist therefore collapses to: mint the ergative pronoun or flip the -ā, stamp ने, and let the verb answer to the object. Three moves, the whole agent side of the ergative.' },
    { kind: 'para', text: 'One more recitation completes the reflex set: the interrogative and demonstrative agents. \u0915\u093f\u0938\u0928\u0947 (kisne, who \u2014 ergative) opens the past-tense question: \u0915\u093f\u0938\u0928\u0947 \u0926\u0930\u0935\u093e\u091c\u093c\u093e \u0916\u094b\u0932\u093e? (kisne darv\u0101z\u0101 khol\u0101, who opened the door?) \u2014 the mint is mechanical, interrogative + \u0928\u0947. \u0907\u0938\u0928\u0947 \u0915\u094d\u092f\u093e \u0915\u093f\u092f\u093e? (isne ky\u0101 kiy\u0101, what did this-one do?) pairs the ergative with \u0915\u093f\u092f\u093e, the irregular perfective of \u0915\u0930\u0928\u093e, and that two-word exchange \u2014 \u0915\u093f\u0938\u0928\u0947? \u2014 \u092e\u0948\u0902\u0928\u0947! (who did? \u2014 I did!) \u2014 is the most common past-tense mini-dialogue in the language. Drill the pair until the ergative reflex fires on questions too: the \u0928\u0947 windows do not care whether the sentence asserts, asks or denies; transitive + perfective + agent = \u0928\u0947, and the verb still answers only to its object.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The ने rule is the CBSE Hindi Course A/B grammar section\u2019s favourite discriminator: the शुद्ध वाक्य (correct the sentence) items present sentences with ने on an intransitive (लड़का ने सोया — wrong, the correction drops the ने) or an echoing verb on a marked object (लड़के ने लड़की को देखी — wrong, the correction restores the default देखा), and the कर्तृवाचक ने item is a standing class. CUET(UG)\u2019s Hindi section runs the same rule from the reading side, and the UPSC compulsory Hindi paper\u2019s प्रयोग items ask for sentences with ने used correctly — the four-cell redirect plus the ko-default is the full answer grid. Lesson 3.1\u2019s perfect rows previewed this rule; the boards test it here at full depth. Master the two gates and the four cells, and these items stop being traps and become free marks.' },
    { kind: 'para', text: 'Negation inside the ne-windows completes the picture, and it is pleasingly regular: lesson 3.1\u2019s slot law holds, with \u0928\u0939\u0940\u0902 sliding after the \u0928\u0947 phrase. \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0928\u0939\u0940\u0902 \u0916\u093e\u092f\u093e (la\u1e5bke ne nah\u012b\u1e43 kh\u0101y\u0101, the boy did not eat) \u2014 \u0928\u0947 stays on the agent, \u0928\u0939\u0940\u0902 sits before the perfective verb, and the echo still reads the object: \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0930\u094b\u091f\u0940 \u0928\u0939\u0940\u0902 \u0916\u093e\u0908 (the boy did not eat the bread \u2014 \u0916\u093e\u0908 feminine, the bread\u2019s). The redirect survives negation untouched, which is why drilled pairs like \u0916\u093e\u092f\u093e / \u0928\u0939\u0940\u0902 \u0916\u093e\u092f\u093e make such clean exam items: the only mover is \u0928\u0939\u0940\u0902. The pluperfect negative stacks the same way \u2014 \u0928\u0947 + \u0928\u0939\u0940\u0902 + participle + \u0925\u093e \u2014 and the perfect negative puts \u0928\u0939\u0940\u0902 before the aux (\u0928\u0939\u0940\u0902 \u0916\u093e\u092f\u093e \u0939\u0948). One slot law, three windows, zero new machinery.' },
    { kind: 'callout', tone: 'insight', title: 'Why an ergative at all?', text: 'Hindi\u2019s ergative looks eccentric from English, but it solves a real information problem elegantly. In a normal nominative language, the subject is the verb\u2019s echo-bearer, and the object is silent. Hindi\u2019s perfective windows invert this: the ने marker says "this is the doer" — freeing the verb to broadcast the object\u2019s identity. In a language where the verb agrees with whatever it agrees with, the ergative arrangement actually doubles the sentence\u2019s information: you learn WHO (the ने phrase) and WHAT (the echo) independently. Listen to a fluent speaker narrate the past — लड़के ने रोटी खाई, बहन ने पत्र लिखा, पिता ने दरवाज़ा खोला — and hear the rhythm: doer, ने, object-echo. The alignment that feels alien in a grammar table is a storytelling instrument in use.' },
    { kind: 'para', text: 'A reading strategy closes the lesson. When a past-tense sentence arrives, run the audit in order: spot the \u0928\u0947 (if any) \u2014 its presence tells you the aspect is perfective and the verb is transitive before you even read the verb; find the verb\u2019s ending \u2014 it names the object\u2019s class (\u0916\u093e\u0908 f.sg, \u0916\u093e\u092f\u093e m.sg, \u0916\u093e\u0908\u0902 f.pl, \u0916\u093e\u090f m.pl, or the bare default); and only then ask who did it, from the \u0928\u0947 phrase. Fluent readers do this in reverse order of the English habit \u2014 object first, agent second \u2014 and the habit transfers: comprehension of past-tense Hindi prose is largely the speed of this audit. News Hindi runs ne-sentences in nearly every paragraph (\u201cthe minister announced\u2026\u201d, \u201cthe court rejected\u2026\u201d, \u201cthe team won\u2026\u201d), so the audit is not an academic exercise; it is the daily reading motion of the language.' },
    { kind: 'para', text: 'The pluperfect window deserves its own beat, because it is the window boards save for the last item. The aux \u0925\u093e (th\u0101) pushes the perfective one step further back \u2014 \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0930\u094b\u091f\u0940 \u0916\u093e\u0908 \u0925\u0940 (la\u1e5bke ne ro\u1e6d\u012b kh\u0101\u012b th\u012b, the boy HAD eaten the bread) \u2014 the past-before-a-past, and \u0928\u094e lives there exactly as in the simple past. The choreography: two past events, the earlier one wears \u0925\u093e. \u091c\u092c \u092e\u0948\u0902 \u092a\u0939\u0941\u0901\u0901\u091a\u093e, \u0932\u0921\u093c\u0915\u0947 \u0928\u0947 \u0916\u093e\u0928\u093e \u0916\u093e \u0932\u093f\u092f\u093e \u0925\u093e (when I arrived, the boy had already eaten) \u2014 the \u0932\u093f\u092f\u093e \u0925\u093e marks the eating as the earlier event. Note also that \u0925\u093e itself echoes the object (\u0916\u093e\u0908 \u0925\u0940, \u0916\u093e\u092f\u093e \u0925\u093e), the redirect running through the whole compound. And for compound agents \u2014 \u0932\u0921\u093c\u0915\u093e \u0914\u0930 \u0932\u0921\u093c\u0915\u0940 \u0928\u0947 (the boy and the girl, having done) \u2014 the mixed group takes \u0928\u0947 once, after the full phrase, and the verb obeys the object as always. The window system, the redirect and the override all survive compound subjects without modification.' },

    { kind: 'callout', tone: 'historical', title: 'The burden of the old participle', text: 'The ergative did not arrive by accident — it is the fossil of a grammaticalisation every Indo-Aryanist can date. The perfective forms of the modern language descend from old past PARTICIPLES agreeing like adjectives: "the bread, eaten by the boy" — literally. In that old construction the bread was the grammatical subject of a passive-style participle, which is why the participle agreed with it, and the real doer stood in an oblique agent phrase (the ancestor of the ने phrase). Over the middle period the construction hardened: the agent phrase became compulsory with transitives, the participle stayed loyal to its old subject — now the object — and the modern ergative was born. TheRedirect\u2019s mystery dissolves in that history: the verb never "stopped" echoing the subject; it never started, because the object IS the old subject. Grammars are institutions — they remember jobs their words once did.' },
    { kind: 'formula', name: 'The ne law, compressed', latex: '\\text{ne} \\iff \\text{transitive} \\wedge \\text{perfective} \\wedge \\text{agent}, \\quad \\mathrm{verb} \\to \\mathrm{echo}(\\text{object})', note: 'pass both gates and the agent wears ने; the verb then echoes the object — except when the object carries को, in which case the verb falls to the bare 3sg masculine default. Intransitives never pass gate 1, so their verbs keep echoing their subjects in every aspect.' },
    { kind: 'derivation', title: 'The redirect census: 4 cells on one agent', statement: 'Derive the four agreement-redirect cells from one agent (लड़के ने) and the four object classes, and verify the verb forms.', steps: [
      { label: 'Fix the agent', explanation: 'लड़का (m.sg) in a ne-window becomes लड़के ने — the oblique + ने. The agent\u2019s gender now sits outside the verb.' },
      { label: 'Cell 1 — f.sg object', explanation: 'रोटी (f.sg) unmarked → the verb takes the feminine singular perfective: खाई.' },
      { label: 'Cell 2 — m.sg object', explanation: 'सेब (m.sg) unmarked → the verb takes the masculine singular perfective: खाया.' },
      { label: 'Cell 3 — f.pl object', explanation: 'रोटियाँ (f.pl) unmarked → the verb takes the feminine plural perfective: खाईं (the nasal ईं marks the plural).' },
      { label: 'Cell 4 — m.pl object', explanation: 'सेब read as plural → the verb takes the masculine plural perfective: खाए.' },
      { label: 'The ko-override', explanation: 'mark any object with को (or its pronoun form हमें) and the echo goes silent: the verb defaults to the bare masculine singular — सुलाया, देखा, बुलाया.' },
      { label: 'Verify the total', explanation: '4 echo cells + 1 default override = the 5 verdicts this lesson drills on one agent; the census is closed.' },
    ], result: '4 redirect cells (खाई/खाया/खाईं/खाए) + the ko-default — the verb reads the object, and only an unmarked one.' },
    { kind: 'example', title: 'Run the two gates on four sentences', steps: [
      'Sentence 1: लड़की गई (laṛkī gaī) — gate 1: जाना is intransitive → FAIL, no ने; the verb echoes the subject (गई, feminine).',
      'Sentence 2: लड़का रोटी खाता है — gate 1 passes (खाना transitive), gate 2 fails (habitual) → no ने; the verb echoes the subject (खाता).',
      'Sentence 3: लड़के ने रोटी खाई — gate 1 passes, gate 2 passes (simple past) → ने lands; the verb echoes the object (खाई).',
      'Sentence 4: माँ ने बच्चे को सुलाया — both gates pass, but the object carries को → the default: सुलाया, bare masculine singular.',
      'Hence four sentences, four verdicts, two gates and one override — the whole rule in one pass.',
    ], answer: 'no-ने / no-ने / ने + खाई / ने + default सुलाया — the gates decide, the object commands, the override frees.' },
    { kind: 'heading', text: 'The Terms of the Redirect' },
    { kind: 'terms', items: [
      { term: 'कर्तृवाचक ने (kartṛvācak ne)', def: 'the ergative agent marker — the postposition that flags the doer of a transitive perfective. The name literally means "subject-denoting": in the perfective windows, the ने phrase is the sentence\u2019s true agent seat.' },
      { term: 'the 3 ne-windows', def: 'simple past (खाया), perfect (खाया है), pluperfect (खाया था) — the only aspects where ने lives; the habitual and continuous windows stay shut.' },
      { term: 'the agreement redirect', def: 'the verb\u2019s echo loyalty flipping from subject to object in ne-windows: the perfective participle reads the object\u2019s gender and number in 4 cells.' },
      { term: 'transitive / intransitive', def: 'the gate-1 split: 8 drill transitives (खाना पीना पढ़ना लिखना देखना करना बनाना तोड़ना) vs 6 drill intransitives (सोना जाना आना हँसना बैठना दौड़ना).' },
      { term: 'पकना/पकाना', def: 'the labile pair — the intransitive "get cooked" and its -ā-transitivised partner "to cook (something)"; the suffix that mints transitives from intransitives.' },
      { term: 'को (ko) default', def: 'the marked-object override: a specific object carrying को (or हमें/उसे) frees the verb to the bare masculine singular — सुलाया, देखा, बुलाया.' },
      { term: 'इन्होंने / उन्होंने', def: 'the plural ergative pronouns — the long spellings the boards check; the nasal हों carries the plural through.' },
      { term: 'किया (kiyā)', def: 'the irregular perfective of करना (to do) — the story-teller\u2019s workhorse: उसने किया, he did it. It follows the ko-default like every other transitive.' },
    ] },
    { kind: 'quiz', title: 'The ne-Rule Check', items: [
      {
        q: 'लड़के ने रोटी खाई (laṛke ne roṭī khāī) — why is the verb feminine?',
        options: ['because the speaker is feminine', 'because the object रोटी is feminine — the verb echoes the object in ne-windows', 'because खाना is a feminine verb', 'because plural agents take feminine verbs', 'because past tenses are always feminine in Hindi'],
        answer: 1,
        explain: 'In the ne-windows the verb\u2019s echo flips to the OBJECT: रोटी is feminine singular, so the perfective participle is खाई. The agent\u2019s gender (the boy\u2019s) is grammatically silent — swap him for a girl and the verb stays खाई. Nothing about खाना itself or the speaker carries gender here; the redirect is the whole story.',
      },
      {
        q: 'Which sentence is CORRECT as written?',
        options: ['लड़का ने सोया', 'लड़के ने रोटी खाता है', 'लड़के ने लड़की को देखी', 'लड़का ने गया', 'लड़की गई'],
        answer: 4,
        explain: 'लड़की गई is the textbook intransitive: जाना never takes ने, and the verb echoes the subject (गई, feminine). The others break the law in the four classic ways — ने on an intransitive (लड़का ने सोया, लड़का ने गया), ने in a non-perfective window (खाता है), and an echo on a marked object (को देखी should default to देखा).',
      },
      {
        q: 'उन्होंने हमें बुलाया — what does बुलाया demonstrate?',
        options: ['the verb echoing the object हमें', 'the verb echoing the plural agents', 'an error — the verb should be बुलाईं', 'the ko-default: a marked object frees the verb to the bare masculine singular', 'the future tense of बुलाना'],
        answer: 3,
        explain: 'हमें is the marked (को-type) form of हम, so the verb goes to its default — the bare masculine singular बुलाया — deaf to both the object\u2019s number and the agents\u2019. Echoing हमें (बुलाए) would be the mechanical error the boards test; the default is the law.',
      },
      {
        q: 'खाना पक गया (khānā pak gayā) versus उसने खाना पकाया (usne khānā pakāyā) — what does the pair show?',
        options: ['the labile pair: the intransitive पकना takes no ने, the -ā-transitivised पकाना takes ने', 'an irregular verb with two pasts', 'that गया can replace ने', 'that food words block the ergative', 'the pluperfect and the perfect of one verb'],
        answer: 0,
        explain: 'This is the labile pair: पकना (the food cooks — intransitive, no ने, verb runs on the subject) against पकाना (someone cooks the food — transitive, ने on the cook). The -ā suffix is Hindi\u2019s standing transitiviser, and the pair shows both gates in one example: same root, different class, different ने verdict.',
      },
      {
        q: 'Which is the correct 3pl-far ergative pronoun?',
        options: ['इन्होने', 'उन्होंने', 'वे ने', 'उनके ने', 'उनसे'],
        answer: 1,
        explain: 'उन्होंने (unhon ne) is the 3pl-far ergative — the long spelling with the nasal हों; its near partner is इन्होंने. The shortcuts (उनके ने, वे ने) are not attested forms, and उनसे is the instrumental/se-mark postposition, not the agent marker.',
      },
    ] },
    { kind: 'exercises', title: 'The Gates and the Redirect', sets: [
      { level: 'L1', questions: [
        {
          q: 'Sort देखना and सोना into their verb classes, and give the simple-past 3sg form of each without ने.',
          solution: [
            'Run gate 1 on देखना: it acts on an object (see WHAT) — transitive.',
            'Run gate 1 on सोना: nothing is acted upon — intransitive.',
            'Take the 3sg past without ने: for the intransitive, वह सोया (m) / वह सोई (f) — the verb echoes the subject.',
            'For the transitive without ने, the plain frame is awkward in the standard register; the transitive past NEEDS its agent marked, which is why the ने frame exists.',
            'Hence देखना is ने-possible, सोना ने-impossible — two classes, two verdicts.',
          ],
          answer: 'देखना transitive (ने-possible); सोना intransitive — वह सोया/सोई, no ने ever.',
        },
        {
          q: 'Give the ergative pronoun forms of मैं and तुम, and use each in one perfective sentence.',
          solution: [
            'Take the ergative mint: pronoun + ने.',
            'So, मैं → मैंने (maiṃne) and तुम → तुमने (tumne).',
            'Build sentence 1: मैंने पत्र लिखा (maiṃne patra likhā, I wrote a letter) — लिखा echoes the masculine पत्र.',
            'Build sentence 2: तुमने रोटी खाई (tumne roṭī khāī, you ate the bread) — खाई echoes the feminine रोटी.',
            'Hence two pronouns minted, two sentences built, both echoes landing on objects.',
          ],
          answer: 'मैंने / तुमने; मैंने पत्र लिखा, तुमने रोटी खाई.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Fill the redirect cell: लड़के ने रोटियाँ ____ (the boy ate the breads). Give the verb form and name the cell.',
          solution: [
            'Read the object: रोटियाँ — feminine plural.',
            'Take the redirect: the perfective participle echoes the object\u2019s class.',
            'So, the verb is खाईं — the feminine plural with the nasal ईं.',
            'Check the agent: लड़के ने is masculine, and the verb ignored him entirely.',
            'Hence the cell is f.pl, and the form is खाईं.',
          ],
          answer: 'लड़के ने रोटियाँ खाईं — the f.pl echo cell.',
          figures: [{ caption: 'The 4-cell redirect grid with the f.pl cell lit.', svg: hin3BSol2('Solution figure of the four cell agreement redirect grid highlighting the feminine plural cell rotiyaan khaaiin') }],
        },
        {
          q: 'Correct the error: लड़का ने सोया (laṛkā ne soyā). Name the broken gate and give the standard sentence.',
          solution: [
            'Run the gates: सोना is intransitive — gate 1 fails.',
            'Diagnose: ने can never attach to an intransitive\u2019s agent.',
            'So, drop the ने: लड़का सोया (laṛkā soyā, the boy slept).',
            'Check the echo: सोया is masculine — the verb now echoes the subject, as intransitives always do.',
            'Hence the repair is one deletion, and the echo returns to its default loyalty.',
          ],
          answer: 'लड़का सोया — ने deleted; gate 1 never lets an intransitive through.',
        },
        {
          q: 'Convert to the perfect window: लड़के ने सेब खाया → "the boy HAS eaten the apple".',
          solution: [
            'Take the window map: the perfect = the perfective participle + the present aux of होना.',
            'So, लड़के ने सेब खाया है (laṛke ne seb khāyā hai).',
            'Check the echo: खाया still reads the masculine singular सेब; the aux है closes the bridge.',
            'Check ने: it lives in the perfect exactly as in the simple past — window 2 of 3.',
            'Hence the conversion adds one aux and nothing else.',
          ],
          answer: 'लड़के ने सेब खाया है — the same redirect, bridge aux है attached.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Contrast the pair in one line each: लड़के ने लड़की देखी vs लड़के ने लड़की को देखा. What changed and why?',
          solution: [
            'Read sentence 1: the object लड़की is unmarked — a class member, a girl.',
            'Take the redirect: the verb echoes her — देखी, feminine singular.',
            'Read sentence 2: the object carries को — specific and individuated.',
            'Take the override: the echo goes silent; the verb defaults to देखा, bare masculine singular.',
            'Hence one small postposition flips the verb\u2019s loyalty: unmarked echo, marked default.',
          ],
          answer: 'unmarked → देखी (echo lives); को-marked → देखा (default takes over).',
        },
        {
          q: 'A sentence runs पकना/पकाना twice: खाना पक गया and उसने खाना पकाया. Explain the class difference and the ने verdicts.',
          solution: [
            'Read sentence 1: खाना पक गया — the food cooked; पकना is the intransitive of the pair.',
            'Verdict 1: no ने; गया (the aux-like perfective of जाना) runs on the subject खाना.',
            'Read sentence 2: उसने खाना पकाया — someone cooked the food; पकाना is the -ā transitivised partner.',
            'Verdict 2: ने lands on उस; पकाया echoes the masculine object खाना.',
            'Hence one root, two classes, two verdicts — the labile pair in full dress.',
          ],
          answer: 'पकना intransitive (no ने) vs पकाना transitive (ने + खाया) — the -ā transitiviser decides.',
          figures: [{ caption: 'The verb-class split board with the labile pair bridging the two sides.', svg: hin3BSol1('Solution figure of the verb class split board showing the eight transitive and six intransitive census verbs with the labile pair pakanaa pakaanaa bridging') }],
        },
        {
          q: 'Recite the 8 ergative pronoun forms and mark the two long plural spellings.',
          solution: [
            'Mint each pronoun + ने: मैंने, हमने, तूने, तुमने, इसने, उसने.',
            'Take the plurals: ये → इन्होंने and वे → उन्होंने — the long spellings.',
            'Mark them: इन्होंने (these — near plural) and उन्होंने (those — far plural).',
            'Check the nasals: the हों carries the plural in both.',
            'Hence 8 forms, 2 long spellings, 1 job — the agent seat in every ne-window.',
          ],
          answer: 'मैंने हमने तूने तुमने इसने उसने इन्होंने उन्होंने — the long plurals are इन्होंने/उन्होंने.',
          figures: [{ caption: 'The 8-form ergative pronoun board with the long plurals ringed.', svg: hin3BSol3('Solution figure of the eight ne pronoun forms board with the long plural spellings inhonne and unhonne ringed') }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Build the full redirect on a feminine agent: "the girl ate (a) the bread, (b) the apple, (c) the breads." Give all three sentences.',
          solution: [
            'Mint the agent: लड़की takes ने directly (consonant-final): लड़की ने.',
            'Cell (a): रोटी f.sg unmarked → लड़की ने रोटी खाई.',
            'Cell (b): सेब m.sg unmarked → लड़की ने सेब खाया — the verb went masculine despite the girl.',
            'Cell (c): रोटियाँ f.pl unmarked → लड़की ने रोटियाँ खाईं.',
            'Hence the agent\u2019s gender never leaks into the verb — the object rules all three cells.',
          ],
          answer: 'लड़की ने रोटी खाई / लड़की ने सेब खाया / लड़की ने रोटियाँ खाईं.',
        },
        {
          q: 'Diagnose the compound error: लड़के ने रोटी खा रहा है (laṛke ne roṭī khā rahā hai). Name both faults and repair.',
          solution: [
            'Run gate 2: the continuous खा रहा है is not perfective — the ने window is shut.',
            'Fault 1: ने cannot appear in the continuous.',
            'Fault 2: even without ने, the verb\u2019s carrier रहा echoes the SUBJECT — but लड़के is the oblique, not a subject form.',
            'Repair to the continuous: लड़का रोटी खा रहा है (the boy is eating bread) — oblique dropped, subject restored.',
            'Repair to the past: लड़के ने रोटी खाई — the perfective window opened, ने restored, the echo on the bread.',
            'Hence one sentence, two engines, two clean repairs.',
          ],
          answer: 'Faults: ने in a shut window + an oblique in the subject seat; repairs: लड़का रोटी खा रहा है or लड़के ने रोटी खाई.',
        },
        {
          q: 'Prove the windows closed: explain why लड़के ने रोज़ रोटी खाता है must drop the ने, and give the correct sentence.',
          solution: [
            'Read the verb: खाता है — the habitual, the living default.',
            'Run gate 2: the habitual is imperfective — no window.',
            'Diagnose: ने is aspect-locked; routine actions never enter the ergative.',
            'Repair: लड़का रोज़ रोटी खाता है (the boy eats bread daily) — the subject back in its nominative seat, the echo खाता reading him.',
            'Hence the aspect gate outranks everything: transitive + imperfective = ordinary agreement.',
          ],
          answer: 'लड़का रोज़ रोटी खाता है — the habitual window is shut; ने deleted, the echo back on the subject.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Audit a paragraph: उसने किताब पढ़ी। वह हँसा। बहन ने खाना बनाया। पिता ने सबको बुलाया। Name each sentence\u2019s verdict (ne/no-ne + echo owner).',
          solution: [
            'Sentence 1: पढ़ना transitive + simple past → ने on उस; पढ़ी echoes the feminine किताब.',
            'Sentence 2: हँसना intransitive → no ने; हँसा echoes the subject वह (masculine).',
            'Sentence 3: बनाना transitive + simple past → ने on बहन; बनाया echoes the masculine खाना — the sister\u2019s gender is silent.',
            'Sentence 4: बुलाना transitive, the object सबको carries को → the default: बुलाया, bare masculine singular.',
            'Hence the paragraph runs the whole rule: 2 echo cells, 1 exemption, 1 default.',
          ],
          answer: 'ने+किताब-f echo / no-ने subject echo / ने+खाना-m echo / ने+default — four verdicts, one rule.',
        },
        {
          q: 'Translate the logic: why does the verb ignore a feminine agent in बहन ने खाना बनाया but obey a feminine object in लड़के ने रोटी खाई? State the law in one sentence.',
          solution: [
            'Read sentence 1: the agent बहन is ने-marked — her gender is grammatically fenced off.',
            'Read sentence 2: the object रोटी is unmarked — she is the echo\u2019s owner.',
            'State the law: in the ne-windows, only the UNMARKED object commands the verb; the ने-marked agent commands nothing.',
            'Check the override: mark the object with को and even the object loses the echo (the default).',
            'Hence the verb\u2019s loyalty order: unmarked object → default → (never) the ने-agent.',
          ],
          answer: 'Only the unmarked object commands the verb; the ने-agent is fenced out by its own marker.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the -ā transitiviser\u2019s productivity: given the intransitive बैठना (to sit), predict the transitive mint for "to seat someone" and test it in a ne-sentence.',
          solution: [
            'Take the pattern: पकना → पकाना — the root + आ (the -ā transitiviser).',
            'Apply to बैठ: the root of बैठना → बिठाना (biṭhānā, to seat someone) — the vowel shifts with the suffix (a real-world irregularity worth naming).',
            'Build the ne-sentence: माँ ने बच्चे को बिठाया (māṁ ne bacce ko biṭhāyā, the mother seated the child).',
            'Check the gates: बिठाना is transitive, the frame is perfective — ने lands; the object carries को → the default बिठाया.',
            'Hence the suffix mints transitives productively, and the full rule applies to the mint itself.',
          ],
          answer: 'बिठाना (with the vowel shift); माँ ने बच्चे को बिठाया — ne + default on the minted transitive.',
        },
        {
          q: 'Compose a 4-line story in the simple past that exercises: (1) an f.sg echo, (2) an intransitive exemption, (3) a ko-default, (4) a long plural ergative. Label each line.',
          solution: [
            'Line 1 (f.sg echo): बहन ने चिट्ठी पढ़ी (behen ne chiṭṭhī paṛhī) — पढ़ी echoes the feminine चिट्ठी.',
            'Line 2 (exemption): भाई हँसा (bhāī hasā) — हँसना intransitive, no ने, the echo on the brother.',
            'Line 3 (ko-default): बहन ने भाई को बुलाया (behen ne bhāī ko bulāyā) — the marked object frees the verb to the default.',
            'Line 4 (long plural): दोनों ने मिलकर खाना बनाया or with a 3pl agent: उन्होंने खाना बनाया (unhon ne khānā banāyā) — the long ergative opens the line.',
            'Hence one story, all four verdicts — the rule now lives in prose, not in tables.',
          ],
          answer: 'बहन ने चिट्ठी पढ़ी / भाई हँसा / बहन ने भाई को बुलाया / उन्होंने खाना बनाया.',
        },
      ] },
    ] },
  ],
}
