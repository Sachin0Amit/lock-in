import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 1 — lesson 1.4 "The First Reading Weeks"
 * (ORCHESTRATOR-WRITTEN after two empty seat deaths — the amendment-5
 * ladder; task 14-D of the hindi-ch01 authoring swarm).
 *
 * The lesson carries the pinned reading register: the eight-week ladder
 * (weeks 1-2 vowels/matras, 3-4 vargas, 5-6 conjuncts/nasals, 7-8 sight
 * words + first passages); the full IAST bridge (11 vowels a ā i ī u ū ṛ
 * e ai o au + 33 consonants k kh g gh ṅ / c ch j jh ñ / ṭ ṭh ḍ ḍh ṇ /
 * t th d dh n / p ph b bh m / y r l v / ś ṣ s h + ṃ ḥ); the twelve sight
 * words (का के की को में से पर है हैं और एक नहीं); the ORIGINAL graded
 * passage यह एक किताब है। वह एक कलम है। किताब मेज़ पर है। रवि किताब पढ़ता है।
 * with its per-word akshara census (यह 2, एक 2, किताब 3, है 1, वह 2, कलम 3,
 * मेज़ 2, पर 2, रवि 2, पढ़ता 3; lines 8/8/8/9; total 33 over 16 words;
 * frequency किताब x3, है x4, एक x2; 10 distinct words).
 *
 * Prefix law: every helper and figure function carries the hin1D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin1Dc = {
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
const hin1Df = 'system-ui, sans-serif'
const hin1Dr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin1D SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin1DTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin1Dc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin1Dr(x)}" y="${hin1Dr(y)}" font-family="${hin1Df}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin1DDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin1Dc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin1Dr(x)}" y="${hin1Dr(y)}" font-family="${hin1Df}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin1DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Dc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin1Dr(x1)}" y1="${hin1Dr(y1)}" x2="${hin1Dr(x2)}" y2="${hin1Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin1DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin1Dr(x)}" y="${hin1Dr(y)}" width="${hin1Dr(w)}" height="${hin1Dr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin1DArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin1Dr(x)},${hin1Dr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin1DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Dc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin1DLine(x1, y1, x2, y2, color, w, dash) + hin1DArrowHead(x2, y2, a, color)
}

const hin1DPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin1Dc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin1DRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin1DTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin1DBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin1Dr(cx)}" cy="${hin1Dr(cy)}" r="9.5" fill="${hin1Dc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin1Dr(cx)}" y="${hin1Dr(cy + 4)}" font-family="${hin1Df}" font-size="11" fill="${hin1Dc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the eight-week ladder */
const hin1DFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin1DRect(6, 6, 688, 360, hin1Dc.paper, hin1Dc.green, 1.6, 12))
  p.push(hin1DTxt(350, 32, 'the eight-week ladder: from the first akshara to the first real passage', 13.5, hin1Dc.deep, 'middle', '700'))
  const weeks: Array<[string, string, string]> = [
    ['WEEKS 1-2', 'the vowels and their matras', 'the rail, the chart row, the minimal pairs'],
    ['WEEKS 3-4', 'the consonant vargas', 'the wall, the paper-strip pairs, the flaps'],
    ['WEEKS 5-6', 'the conjuncts and the nasals', 'the halant joins, the dozen, the nasal signs'],
    ['WEEKS 7-8', 'the sight words + first passages', 'the twelve, the graded line, real print'],
  ]
  weeks.forEach((w, i) => {
    const y = 52 + i * 70
    p.push(hin1DRect(50, y, 600, 58, i % 2 === 0 ? hin1Dc.panel : hin1Dc.panel2, i % 2 === 0 ? hin1Dc.amber : hin1Dc.orange, 2, 10))
    p.push(hin1DBadge(76, y + 29, String(i + 1), [hin1Dc.green, hin1Dc.teal, hin1Dc.amber, hin1Dc.orange][i]!))
    p.push(hin1DTxt(200, y + 24, w[0], 11.5, hin1Dc.deep, 'middle', '700'))
    p.push(hin1DTxt(200, y + 42, w[1], 11, hin1Dc.ink, 'middle', '600'))
    p.push(hin1DTxt(480, y + 24, w[2], 10.5, hin1Dc.tealInk, 'middle'))
    p.push(hin1DTxt(480, y + 42, 'every week ends with a read-aloud count', 9.5, hin1Dc.ink, 'middle'))
  })
  p.push(hin1DArrow(662, 62, 662, 322, hin1Dc.green, 2.4))
  p.push(hin1DTxt(678, 196, 'fluency', 10, hin1Dc.green, 'middle', '700'))
  p.push(hin1DTxt(350, 344, 'the ladder is honest: each stage uses ONLY what the earlier stages already taught', 11, hin1Dc.ink, 'middle', '600'))
  return hin1DSvg(700, 372, label, p.join(''))
}

/* F2 — the sight-word grid (12 cells) */
const hin1DFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin1DRect(6, 6, 688, 330, hin1Dc.paper, hin1Dc.green, 1.6, 12))
  p.push(hin1DTxt(350, 32, 'the twelve sight words: the grammar\u2019s little engines', 13.5, hin1Dc.deep, 'middle', '700'))
  const words: Array<[string, string, string]> = [
    ['का', 'kaa', 'of'], ['के', 'ke', 'of'], ['की', 'kii', 'of (fem.)'], ['को', 'ko', 'to'],
    ['में', 'me\u1E43', 'in'], ['से', 'se', 'from'], ['पर', 'par', 'on'], ['है', 'hai', 'is'],
    ['हैं', 'hai\u1E43', 'are'], ['और', 'aur', 'and'], ['एक', 'ek', 'one'], ['नहीं', 'nahi\u1E43', 'not'],
  ]
  words.forEach((w, i) => {
    const x = 48 + (i % 6) * 106
    const y = 56 + Math.floor(i / 6) * 104
    p.push(hin1DRect(x, y, 92, 88, i % 2 === 0 ? hin1Dc.panel : hin1Dc.panel2, i % 2 === 0 ? hin1Dc.amber : hin1Dc.orange, 1.8, 10))
    p.push(hin1DDev(x + 46, y + 40, w[0], 24))
    p.push(hin1DTxt(x + 46, y + 62, w[1], 10.5, hin1Dc.deep, 'middle', '700'))
    p.push(hin1DTxt(x + 46, y + 78, w[2], 9.5, hin1Dc.tealInk, 'middle'))
  })
  p.push(hin1DTxt(350, 308, 'these twelve are grammar\u2019s engines: every Hindi sentence runs on at least three of them', 11, hin1Dc.ink, 'middle', '600'))
  return hin1DSvg(700, 342, label, p.join(''))
}

/* F3 — the IAST bridge: two rails */
const hin1DFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin1DRect(6, 6, 688, 360, hin1Dc.paper, hin1Dc.green, 1.6, 12))
  p.push(hin1DTxt(350, 32, 'the IAST bridge: the roman rope that holds the script steady', 13.5, hin1Dc.deep, 'middle', '700'))
  // the vowel rail
  p.push(hin1DRect(40, 56, 620, 70, hin1Dc.panel, hin1Dc.amber, 2, 10))
  p.push(hin1DTxt(350, 82, 'the vowel rail: a ā i ī u ū ṛ e ai o au + ṃ ḥ', 12.5, hin1Dc.deep, 'middle', '700'))
  p.push(hin1DTxt(350, 106, 'the eleven roman marks that carry all thirteen chart vowels', 10.5, hin1Dc.ink, 'middle'))
  // the consonant rails
  p.push(hin1DRect(40, 144, 620, 130, hin1Dc.panel2, hin1Dc.orange, 2, 10))
  const rows: Array<[string, string]> = [
    ['velar + palatal', 'k kh g gh ṅ / c ch j jh ñ'],
    ['retroflex + dental', 'ṭ ṭh ḍ ḍh ṇ / t th d dh n'],
    ['labial + hinges', 'p ph b bh m / y r l v'],
    ['sibilants + breath', 'ś ṣ s h'],
  ]
  rows.forEach((r, i) => {
    const y = 168 + i * 26
    p.push(hin1DTxt(150, y, r[0], 10.5, hin1Dc.tealInk, 'middle', '700'))
    p.push(hin1DTxt(430, y, r[1], 12, hin1Dc.deep, 'middle', '700'))
  })
  // the dotted consonants note
  p.push(hin1DTxt(350, 296, 'the dots below (ṭ ḍ ṇ ś ṣ ṅ ñ) mark the sounds English lacks \u2014 the mouth\u2019s map, romanised', 11, hin1Dc.ink, 'middle'))
  p.push(hin1DRect(60, 314, 580, 30, hin1Dc.white, hin1Dc.sep, 1.6, 8))
  p.push(hin1DTxt(350, 334, 'training wheels, not a crutch: the bridge comes off after the reading weeks', 10.5, hin1Dc.amber, 'middle', '700'))
  return hin1DSvg(700, 372, label, p.join(''))
}

/* F4 — the graded passage annotated with akshara counts */
const hin1DFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin1DRect(6, 6, 688, 396, hin1Dc.paper, hin1Dc.green, 1.6, 12))
  p.push(hin1DTxt(350, 32, 'the graded passage: four lines, 16 words, 33 akshara', 13.5, hin1Dc.deep, 'middle', '700'))
  const lines: Array<[string[], number]> = [
    [['यह', 'एक', 'किताब', 'है'], 8],
    [['वह', 'एक', 'कलम', 'है'], 8],
    [['किताब', 'मेज़', 'पर', 'है'], 8],
    [['रवि', 'किताब', 'पढ़ता', 'है'], 9],
  ]
  lines.forEach((ln, i) => {
    const y = 56 + i * 62
    p.push(hin1DBadge(40, y + 24, String(i + 1), [hin1Dc.green, hin1Dc.teal, hin1Dc.amber, hin1Dc.orange][i]!))
    p.push(hin1DRect(64, y, 520, 48, hin1Dc.white, hin1Dc.sep, 1.8, 8))
    ln[0].forEach((w, j) => {
      const x = 100 + j * 128
      p.push(hin1DDev(x, y + 34, w, 20, hin1Dc.ink))
    })
    p.push(hin1DPill(598, y + 12, `${ln[1]} akshara`, hin1Dc.lime, 9.5))
  })
  p.push(hin1DTxt(350, 330, 'line totals 8 + 8 + 8 + 9 = 33 akshara over 16 words \u2014 count them yourself, akshara by akshara', 11, hin1Dc.ink, 'middle', '600'))
  p.push(hin1DTxt(350, 352, 'the reuse census: किताब appears 3 times, है 4 times, एक 2 times \u2014 the passage drills what it repeats', 10.5, hin1Dc.tealInk, 'middle'))
  p.push(hin1DTxt(350, 376, 'मेज़ carries the nukta ज़ (1.2\u2019s loan register); पढ़ता carries the flap ढ़ (1.2\u2019s signature sound)', 10.5, hin1Dc.tealInk, 'middle'))
  return hin1DSvg(700, 408, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the किताब census bar */
const hin1DSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin1DRect(6, 6, 340, 126, hin1Dc.paper, hin1Dc.teal, 1.6, 10))
  p.push(hin1DTxt(176, 30, 'किताब counted: 3 akshara, 6 glyphs', 12, hin1Dc.deep, 'middle', '700'))
  const cells = [['कि', 'k + ि'], ['ता', 't + ा'], ['ब', 'bare']]
  cells.forEach((c, i) => {
    const x = 40 + i * 96
    p.push(hin1DRect(x, 48, 80, 44, i === 2 ? hin1Dc.panel2 : hin1Dc.panel, i === 2 ? hin1Dc.orange : hin1Dc.amber, 2, 8))
    p.push(hin1DDev(x + 40, 80, c[0], 22))
    p.push(hin1DTxt(x + 40, 106, c[1], 9.5, hin1Dc.tealInk, 'middle'))
  })
  p.push(hin1DTxt(176, 120, 'count sound-units, not glyph marks', 9.5, hin1Dc.ink, 'middle'))
  return hin1DSvg(352, 138, label, p.join(''))
}

/* S2 — the sight-word drill wheel */
const hin1DSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin1DRect(6, 6, 340, 150, hin1Dc.paper, hin1Dc.teal, 1.6, 10))
  p.push(hin1DTxt(176, 30, 'the sentence drill: three engines per line', 12, hin1Dc.deep, 'middle', '700'))
  p.push(hin1DRect(40, 48, 264, 40, hin1Dc.white, hin1Dc.sep, 1.8, 8))
  p.push(hin1DDev(70, 76, 'किताब', 18))
  p.push(hin1DDev(170, 76, 'मेज़', 18))
  p.push(hin1DDev(262, 76, 'पर', 18))
  p.push(hin1DTxt(176, 108, 'word + word + engine = a reading line', 10, hin1Dc.tealInk, 'middle'))
  p.push(hin1DTxt(176, 130, 'swap the nouns, keep the engines, read again', 10, hin1Dc.amber, 'middle', '600'))
  return hin1DSvg(352, 162, label, p.join(''))
}

/* S3 — the IAST row drill */
const hin1DSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin1DRect(6, 6, 340, 126, hin1Dc.paper, hin1Dc.teal, 1.6, 10))
  p.push(hin1DTxt(176, 30, 'transliterating कलम honestly', 12, hin1Dc.deep, 'middle', '700'))
  const maps: Array<[string, string]> = [['क', 'ka'], ['ल', 'la'], ['म', 'ma']]
  maps.forEach((m, i) => {
    const x = 56 + i * 96
    p.push(hin1DDev(x, 66, m[0], 20))
    p.push(hin1DArrow(x + 18, 60, x + 58, 60, hin1Dc.orange, 1.8))
    p.push(hin1DTxt(x + 78, 64, m[1], 11.5, hin1Dc.deep, 'middle', '700'))
  })
  p.push(hin1DTxt(176, 96, 'kalam \u2014 every inherent a marked, every host named', 9.5, hin1Dc.ink, 'middle'))
  p.push(hin1DTxt(176, 116, 'the speech will drop the final a (1.3); IAST keeps it', 9.5, hin1Dc.tealInk, 'middle'))
  return hin1DSvg(352, 138, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */

export const lessonHin104: Lesson = {
  id: 'hin-first-reading-weeks',
  number: '1.4',
  title: 'The First Reading Weeks',
  concepts: [
    'the eight-week ladder',
    'the IAST bridge',
    'the twelve sight words',
    'the graded passage',
    'the akshara census as a drill',
    'fluency measured honestly',
    'the chapter\u2019s close',
  ],
  objectives: [
    'follow the eight-week ladder and know what each fortnight drills',
    'transliterate any chapter-1 word through the IAST bridge and defend each mark',
    'read the twelve sight words at sight, without sounding',
    'read the graded passage aloud and census its 33 akshara line by line',
    'measure reading fluency honestly (words per minute, errors counted) and repeat the measure',
    'name the doors ahead: the nominal system of chapter 2 and the Sanskrit book\u2019s shared script',
  ],
  sources: ['hin-ch01-ground'],
  prerequisites: ['hin-conjuncts-and-nasals'],
  blocks: [
    { kind: 'para', text: 'Everything the chapter has built — the vowel rail, the matra geometry, the varga wall, the halant joins, the nasalisation signs — was machinery. This lesson converts machinery into a habit. The method is the reading ladder: a fixed eight-week plan that adds one register at a time, drills it inside real words, and ends at a graded passage you can read aloud, count, and be honestly measured on. Nothing in the plan is clever; the plan\u2019s only virtue is that it works, and it works because each week borrows nothing the earlier weeks have not already paid for.' },
    { kind: 'callout', tone: 'definition', title: 'The reading ladder', text: 'The first reading weeks are a four-stage plan: weeks 1\u20132, the vowels and their matras; weeks 3\u20134, the consonant vargas; weeks 5\u20136, the conjuncts and the nasals; weeks 7\u20138, the sight words and the first passages. Each stage has a drill set, a word set, and a read-aloud count — the honest fluency measure this lesson prices.' },
    { kind: 'figure', caption: 'The eight-week ladder: four fortnights, each running only on what the previous ones already taught.', svg: hin1DFig1('The eight week reading ladder from vowels and matras through vargas and conjuncts to sight words and first passages') },
    { kind: 'para', text: 'Walk the ladder stage by stage, because the drills differ. Weeks 1\u20132 (the vowels and their matras): the daily work is the chart row — one consonant\u2019s twelve forms chanted, then rebuilt from memory, then read right-to-left as an anti-guess drill; the minimal pairs read aloud with exaggerated length; and five new words a day carried ONLY by the vowels already owned. Weeks 3\u20134 (the vargas): the wall chanted station by station, the paper-strip pairs rehearsed against the seven families, and the day\u2019s five words chosen to open with a NEW letter of the wall each day. Weeks 5\u20136 (the conjuncts and the nasals): the dozen read inside their witness words, the halant joins built and unbuilt on paper, the nasalisation trio hunted in real print — a street sign, a headline, a homework diary. Weeks 7\u20138 (the sight words and the first passages): the twelve engines drilled to reflex with flash cards, then this lesson\u2019s graded passage read aloud twice a day — once with the bridge on, once off.' },
    { kind: 'para', text: 'The ladder\u2019s one non-negotiable rule: NO stage borrows from a later one. Weeks 1\u20132\u2019s word sets contain no conjuncts; weeks 3\u20134\u2019s contain no halant joins; weeks 5\u20136\u2019s words carry only the nasalisation signs already taught. The discipline is pedagogical, not fussy: a learner who meets स्वच्छ in week 2 has met two letters the rail alone cannot decode, and the failure teaches guessing — the exact habit the script\u2019s promise exists to make unnecessary. Graded means honest about dependencies.' },
    { kind: 'heading', text: 'The IAST Bridge' },
    { kind: 'para', text: 'Before the drills, one tool needs its formal introduction: the IAST bridge. Every roman form this book prints — a, aa, i, ii, u, uu, e, ai, o, au for the vowels; k kh g gh ṅ, c ch j jh ñ, ṭ ṭh ḍ ḍh ṇ, t th d dh n, p ph b bh m, y r l v, ś ṣ s h for the consonants; ṃ and ḥ for the nasalisation pair — belongs to the International Alphabet of Sanskrit Transliteration, the scholarly standard that has romanised Indian scripts for nearly two centuries. IAST is the learner\u2019s rope across the river: while your Devanagari eye is still slow, the roman line lets your English-trained brain check the decoding, letter by letter.' },
    { kind: 'para', text: 'The bridge\u2019s honesty rules are worth stating exactly. IAST marks EVERY vowel the script spells — including the inherent a of every bare consonant and the final schwa that casual speech deletes (कमल is written k-a-m-a-la in IAST even though the mouth says kamal). IAST distinguishes what English romanisation blurs: the ṭ/d with dots below are the retroflexes, the ś and ṣ are the two sh-sounds, the ṃ is the nasalisation sign, and the doubled vowels (aa, ii, uu) mark length — the very contrasts lesson 1.1 proved phonemic. Read the bridge as training wheels, and take it off at the ladder\u2019s end: the goal is a reader who needs no roman rope.' },
    { kind: 'figure', caption: 'The IAST bridge: the vowel rope and the consonant ropes — every mark the bridge uses, priced in one view.', svg: hin1DFig3('The IAST transliteration bridge showing the eleven vowel marks and the thirty-three consonant marks in their varga rows') },
    { kind: 'table', caption: 'Table 1 — The IAST vowel bridge: glyph, IAST, and the length honesty the doubled letters carry.', head: ['Devanagari', 'IAST', 'Note'], rows: [
      ['अ', 'a', 'the inherent vowel — every bare consonant carries it'],
      ['आ', 'ā', 'long: doubled in this book\u2019s school-friendly form (aa)'],
      ['इ', 'i', 'short, and its matra is the pre-posed ि'],
      ['ई', 'ī', 'long (ii)'],
      ['उ', 'u', 'short'],
      ['ऊ', 'ū', 'long (uu)'],
      ['ऋ', 'ṛ', 'the marginal vowel of the tatsama register'],
      ['ए', 'e', 'mid pair, plain'],
      ['ऐ', 'ai', 'mid pair, open'],
      ['ओ', 'o', 'mid pair, plain'],
      ['औ', 'au', 'mid pair, rounded'],
    ] },
    { kind: 'table', caption: 'Table 3 — The fortnightly drill sets: what each stage chants, reads, and counts.', head: ['Stage', 'Chant daily', 'Read aloud', 'Count honestly'], rows: [
      ['weeks 1\u20132', 'one chart row (12 forms)', 'the minimal pairs + 5 new words', 'akshara per word'],
      ['weeks 3\u20134', 'one varga station (5 letters)', 'the paper-strip pairs + 5 words', 'puffs heard per pair'],
      ['weeks 5\u20136', 'one conjunct family (3 joins)', 'the dozen witness words', 'halant joins found in print'],
      ['weeks 7\u20138', 'the twelve sight words', 'the graded passage twice', 'seconds + errors'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'The three first-reader failures', text: 'Three failures account for almost every stalled beginner. One: guessing from roman memory instead of decoding — the cure is the bridge-off discipline of the final weeks. Two: skipping the census — a learner who cannot count akshara cannot see their own errors, and drifts for months. Three: drilling shapes without sounds — the script is a SOUND machine; silent flash-card flipping builds a reading eye with no reading ear, and the exams read aloud. The ladder\u2019s drills are built to close all three doors before they open.' },
    { kind: 'para', text: 'The census habit also explains WHY the twelve engines come last on the ladder, not first. A sight word is a promise to skip decoding — and a promise can only be made honestly by a reader who could decode the word if asked. किताबें read at sight is a skill; किताबें read at sight by a learner who cannot parse its कि, its ता and its nasalised ending is a guess with confidence. The ladder\u2019s order — decode first, sight later — is therefore an epistemology, not a schedule: sightreading is earned, and the twelve engines earned late are permanent in a way sight words flashed early never are.' },
    { kind: 'heading', text: 'The Twelve Sight Words' },
    { kind: 'para', text: 'The ladder\u2019s last stage begins with a census that grammar itself hands you: twelve little words that carry almost every Hindi sentence. का, के and की are the three faces of "of" (the genitive\u2019s gender agreement — chapter 2\u2019s ground, met here as sight words). को points ("to"), में sits inside ("in"), से comes from ("from"), पर rests on ("on"). है is "is" and हैं is "are" — the number flip one nasal sign makes (lesson 1.3\u2019s phonemic witness). और joins ("and"), एक counts ("one"), and नहीं refuses ("not"). Twelve words, twelve engines: a reader who owns them at sight stops decoding grammar and starts reading sentences.' },
    { kind: 'figure', caption: 'The sight-word grid: the twelve engines every Hindi sentence runs on — learn them past decoding, to sight.', svg: hin1DFig2('The twelve Hindi sight words from kaa to nahi arranged in a grid with their IAST forms and meanings') },
    { kind: 'table', caption: 'Table 2 — The twelve sight words with their IAST and their engine-work in the sentence.', head: ['Word', 'IAST', 'Work'], rows: [
      ['का / के / की', 'kaa / ke / kii', 'the genitive\u2019s three faces — of'],
      ['को', 'ko', 'the pointer — to'],
      ['में', 'me\u1E43', 'the container — in'],
      ['से', 'se', 'the source — from'],
      ['पर', 'par', 'the resting place — on'],
      ['है / हैं', 'hai / hai\u1E43', 'is / are — the nasal flips the number'],
      ['और', 'aur', 'the joiner — and'],
      ['एक', 'ek', 'the counter — one'],
      ['नहीं', 'nahi\u1E43', 'the refuser — not'],
    ] },
    { kind: 'formula', name: 'The fluency measure', latex: '\\text{fluency} = \\left(\\text{seconds},\\ \\text{errors per 100 akshara}\\right) \\quad \\text{target: } < 20\\,\\text{s},\\ 0\\ \\text{errors}', note: 'The two honest numbers, measured on the third repetition of a fixed passage at the same time daily. The eighth-week target: the 16-word graded passage under twenty seconds with zero errors. Never assume fluency — measure it.' },
    { kind: 'para', text: 'One more drill design note before the passage: the word sets of weeks 7\u20138 must include the twelve sight words INSIDE real sentences, not as naked flash cards. The reason is combinatorial: the twelve engines recombine endlessly — किताब मेज़ पर है, कलम मेज़ पर है, किताब कलम के साथ? (careful: साथ is not in the twelve) — so the honest combinations are bounded and every one of them is readable with the chapter\u2019s stock. The flash cards have their place (the reflex drill of the morning), but the sentences are where the engines learn to run in gear, and the exercises below price exactly those combinations.' },
    { kind: 'heading', text: 'The Graded Passage' },
    { kind: 'para', text: 'And now the chapter\u2019s door: a four-line passage, built entirely from the chapter\u2019s own machinery, original to this book. Read it aloud once before you study it — then census it, word by word, the way the exercises will demand.' },
    { kind: 'para', text: 'यह एक किताब है। वह एक कलम है। किताब मेज़ पर है। रवि किताब पढ़ता है। — "This is one book. That is one pen. The book is on the table. Ravi reads the book." Sixteen words, four sentences, ten distinct words, and not one sound outside the chapter\u2019s registers: the passage is the chapter\u2019s own vocabulary put to work.' },
    { kind: 'derivation', title: 'The passage\u2019s akshara census, line by line', statement: 'Census the graded passage akshara by akshara and verify the line totals 8, 8, 8 and 9 — 33 in all.', steps: [
      { label: 'Line 1', explanation: 'यह (य + ह = 2) + एक (ए + क = 2) + किताब (कि + ता + ब = 3) + है (1) = 8 akshara.' },
      { label: 'Line 2', explanation: 'वह (व + ह = 2) + एक (2) + कलम (क + ल + म = 3) + है (1) = 8.' },
      { label: 'Line 3', explanation: 'किताब (3) + मेज़ (मे + ज़ = 2 — the nukta letter rides its own akshara) + पर (प + र = 2) + है (1) = 8.' },
      { label: 'Line 4', explanation: 'रवि (र + वि = 2) + किताब (3) + पढ़ता (प + ढ़ + ता = 3 — the flap ढ़ is one akshara) + है (1) = 9.' },
      { label: 'The totals', explanation: '8 + 8 + 8 + 9 = 33 akshara over 16 words; the frequency census reads किताब three times, है four, एक twice — the passage drills what it repeats.' },
    ], result: '33 akshara, 16 words, 10 distinct words — the passage\u2019s whole census, verified line by line.' },
    { kind: 'figure', caption: 'The graded passage annotated: per-word akshara counts, line totals 8/8/8/9, and the reuse census of the passage\u2019s own words.', svg: hin1DFig4('The graded Hindi reading passage shown word by word with its akshara counts totalling 33 across four lines') },
    { kind: 'callout', tone: 'warn', title: 'The census traps in this passage', text: 'Three honest traps hide in these sixteen words. मेज़ looks like two glyphs but is 2 akshara — the ज़ is its own letter, not मेज़\u2019s second syllable. पढ़ता is 3 akshara — the flap ढ़ counts once, whatever its printed width. And है is 1 akshara — the ै rides its host, it is not a standalone vowel. Count sounds; the glyphs will lie to the hurried eye.' },
    { kind: 'example', title: 'Read line 3 aloud with the bridge on, then with the bridge off', steps: [
      'Bridge on: k-i-t-aa-b me-z p-a-r h-a-i — every inherent vowel marked, every host named: "kitaab mez par hai".',
      'Bridge off: read the akshara directly — किताब मेज़ पर है.',
      'Now, the fluency check: the bridge-on reading should take about twice the bridge-off time; the gap IS the progress measure.',
      'Repeat the line three times; the third repetition is the one to time.',
      'Now, the timing detail: the bridge-on pass should be SLOW on purpose — accuracy first, speed never at accuracy\u2019s expense; the bridge-off pass inherits the accuracy and adds the pace.',
            'Hence the drill: bridge on for accuracy, bridge off for speed, and let the week close the gap.',
    ], answer: 'किताब मेज़ पर है — 8 akshara, read bridge-on then bridge-off, gap closing daily.' },
    { kind: 'para', text: 'The bridge\u2019s coming-off deserves its own paragraph, because it is the ladder\u2019s most delicate manoeuvre. The rule: from week 7, every read-aloud happens TWICE — once with the roman rope visible, once with it gone. The double-read does two things: the bridge-on pass keeps accuracy honest (the rope catches the missed matra, the skipped conjunct), and the bridge-off pass trains the eye to trust the akshara directly. The learner\u2019s notebook logs both times; the gap between them is the truest fluency graph in the whole plan. By week 8 the target is a bridge-off time under twenty seconds with zero errors — and the bridge returns only if the error count rises, exactly as training wheels return only after a fall.' },
    { kind: 'heading', text: 'Measuring Fluency Honestly' },
    { kind: 'para', text: 'The ladder\u2019s honesty rule: fluency is measured, never assumed. The measure is simple — pick the graded passage (or any line of the week\u2019s word set), read it aloud, and count two numbers: seconds to complete, and errors per hundred akshara (an error is a missed matra, a skipped conjunct, or a nasal sign dropped). Write both numbers down; repeat at the same time tomorrow. The honest expectation for the ladder\u2019s eighth week is the passage under twenty seconds with zero errors — and the honest report is whatever the clock actually says. Reading speed that is not measured is decoration. The error count matters as much as the clock: a fast, sloppy read is not fluency — the target is BOTH numbers moving, and the honest report is whatever the page actually shows, logged in a small notebook the way a runner logs splits.' },
    { kind: 'callout', tone: 'insight', title: 'Why a graded passage and not a nursery rhyme', text: 'First readers usually meet rhymes; this chapter grades a plain declarative passage instead, and the reason is the census. A rhyme\u2019s sounds hide in its music; a declarative line\u2019s sounds sit in the open — every akshara countable, every matra visible, every error attributable to one sign. The passage is also REUSABLE: sixteen words that reappear as the chapter\u2019s exam-style corpus, drilled in the exercises below and re-readable in fifteen seconds a day for the rest of the reader\u2019s life with Hindi. Small, honest, repeatable — the reading weeks\u2019 whole philosophy in one paragraph.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Aadhaar paper\u2019s खंड-क (unseen comprehension, 18 of the paper\u2019s 80 marks) is this lesson\u2019s endpoint at scale: unseen passages demanding exactly the akshara-level fluency the ladder builds. CUET(UG) 2026\u2019s Hindi language paper (50 questions, 60 minutes, +5/\u22121) tests reading comprehension, literary aptitude and vocabulary — the same base with a literary floor. And the ladder\u2019s census habit is the grammar section\u2019s core skill: वर्ण विच्छेद answers are akshara censuses with the parts named.' },
    { kind: 'para', text: 'The week-8 word sets should end in the wild. Real print — a newspaper headline, a bus board, a biscuit packet, a school notebook\u2019s cover — is the final register, and it tests everything the ladder built: the headline\u2019s shirorekha segmentation (lesson 1.1), the varga decoding under pressure (lesson 1.2), the conjunct density of print (lesson 1.3), and the twelve engines in running sentences. Set the drill honestly: three real words a day, census each one, transliterate each through the bridge, and read one real sentence aloud with the clock running. The wild is where the machine meets its users; the reading weeks are not finished until the machine works there.' },
    { kind: 'example', title: 'Decode a real headline: सस्ते दाम में किताबें (\u201cbooks at cheap prices\u201d)', steps: [
      'Segment by the headline: सस्ते | दाम | में | किताबें — four hanging words.',
      'Take सस्ते: the conjunct स्त (1.3\u2019s dozen) + ते — 2 akshara.',
      'Now, दाम: दा + म — 2 akshara; में: the nasalised engine — 1 akshara; किताबें: कि + ता + बें — 3 akshara (the plural nasal rides the final syllable).',
      'Census the line: 2 + 2 + 1 + 3 = 8 akshara — and the twelve engines\u2019 में carries the grammar.',
      'Now, the honest admission the headline teaches: real print will also hand the learner words the chapter never drilled — a name, a brand, a loan word with a nukta — and the drill for those is the same machine plus patience: decode what decodes, log what does not, and let chapter 2\u2019s register open the locked doors.',
            'Hence the wild is readable with chapter 1\u2019s machine alone — and the plural\u2019s nasal is chapter 2\u2019s door, already visible.',
    ], answer: 'सस्ते दाम में किताबें = 8 akshara, four words, one engine — the wild, read.' },
    { kind: 'para', text: 'A note for the reader who already reads some Hindi: the ladder still applies, compressed. The honest compression is by AUDIT, not by skipping — read the chart row cold (week 1\u20132 audit), the varga wall with the paper strip (week 3\u20134 audit), the conjunct dozen inside their witnesses (week 5\u20136 audit), and wherever the audit stumbles, that stage\u2019s drills re-run in full. Most self-taught readers stumble in exactly two places: the pre-posed ि under speed, and the conjunct census under length. The audits find them; the drills repair them; the passage measures the repair.' },
    { kind: 'heading', text: 'The Chapter\u2019s Close and the Doors Ahead' },
    { kind: 'para', text: 'Read the passage once more, aloud, without the bridge. If the sixteen words arrive as sounds and not as glyphs, the chapter\u2019s promise has been kept: the script\u2019s machinery — rail, wall, joins, signs — has become a reader. The doors that open now: chapter 2 (The Nominal System) takes the passage\u2019s nouns into grammar — the gender logic behind किताब\u2019s feminine की, the postpositional engines behind में, पर and से, the pronoun register behind यह and वह. And the Sanskrit book of this shelf will cite this chapter\u2019s script lessons rather than repeat them — one Devanagari, two routes. The exam framing closes the loop: the boards\u2019 unseen passages, the CUET paper\u2019s comprehension register, and the grammar section\u2019s varn-vichchhed answers all assume the fluency this passage keeps alive.' },
    { kind: 'para', text: 'One more closing audit, the chapter\u2019s own: the graded passage\u2019s sixteen words touch every lesson of this chapter — the rail (यह, वह, एक, the ै of है), the wall (क, ल, म, प, र, त), the flaps and nukta (पढ़ता, मेज़), the joins and signs (किताब\u2019s कि, the nasalised engines), and the sight-word grid. A passage that audits the whole chapter in eight seconds: that is the design\u2019s quiet pride, and the reason this lesson, not a random reader, closes the book\u2019s first door.' },
    { kind: 'para', text: 'The ledger habit belongs in the same close. The reading-weeks notebook — four lines for eight weeks: the week\u2019s stage, the day\u2019s five words, the read-aloud numbers, and one line of what stumbled — is the learner\u2019s own exam record, and it outperforms any app\u2019s streak counter because it records WHAT failed, not just THAT something did. The census errors map to ladder stages; the mapped stages prescribe the drills; the drills feed the next day\u2019s five words. A learner who keeps this notebook for eight weeks owns their own curriculum — which is, in the end, what a rule-governed script promises its readers.' },
    { kind: 'para', text: 'And a last habit, the one that keeps the door open: fifteen seconds a day with this passage, forever. The census is the maintenance check — when the count comes out 8, 8, 8, 9 without hesitation, the reader is still a reader. Hindi\u2019s script gave you a rule-governed machine; the reading weeks taught you to run it; the daily fifteen seconds keep it running. यह एक किताब है — and now it is yours.' },
    { kind: 'terms', items: [
      { term: 'IAST', def: 'The International Alphabet of Sanskrit Transliteration — the scholarly romanisation (a ā i ī u ū ṛ e ai o au; k kh g gh ṅ...; ṃ ḥ) used as this chapter\u2019s bridge. It marks every vowel the script spells, including the schwa that speech deletes.' },
      { term: 'sight word', def: 'A word read as a whole shape, without akshara-by-akshara decoding — the twelve engines of the grammar\u2019s little machinery (का के की को में से पर है हैं और एक नहीं).' },
      { term: 'graded passage', def: 'A reading passage built ONLY from sounds the learner has already paid for — this chapter\u2019s four lines, 16 words, 33 akshara, original to this book.' },
      { term: 'reading ladder', def: 'The eight-week plan: vowels and matras (weeks 1\u20132), vargas (3\u20134), conjuncts and nasals (5\u20136), sight words and passages (7\u20138) — each stage running only on what earlier stages taught.' },
      { term: 'fluency measure', def: 'The honest pair of numbers: seconds to read a fixed passage aloud, plus errors per hundred akshara. Measured, written down, repeated — never assumed.' },
      { term: 'bridge on / bridge off', def: 'Reading with the IAST rope visible versus reading the akshara directly; the time gap between the two is the learner\u2019s progress, and the goal is the gap closing.' },
      { term: 'reph (र\u200D्)', def: 'The r-swash that rides ABOVE a following consonant when र precedes in a cluster (as in पढ़ता\u2019s neighbours and chapter 2\u2019s words) — a preview of the conjunct craft\u2019s upper storey, taught fully in the next chapter\u2019s reading.' },
    ] },
    { kind: 'quiz', title: 'The Reading-Week Check', items: [
      {
        q: 'How many akshara does the graded passage contain in total?',
        options: ['16', '27', '30', '33', '40'],
        answer: 3,
        explain: 'The line totals are 8 + 8 + 8 + 9 = 33 akshara over 16 words. The 16 distractor counts words, not akshara; 27 and 30 are the near-misses that drop the flap ढ़ or the nukta ज़ from their akshara slots; 40 invents a longer passage.',
      },
      {
        q: 'How many times does the word किताब appear in the passage?',
        options: ['1', '2', '3', '4', '5'],
        answer: 2,
        explain: 'किताब appears three times — line 1, line 3 and line 4. The 4 distractor is है\u2019s frequency; the 2 distractor is एक\u2019s; and 1 or 5 misread the reuse census that the passage deliberately drills.',
      },
      {
        q: 'Which sight word means "in"?',
        options: ['को', 'से', 'में', 'पर', 'नहीं'],
        answer: 2,
        explain: 'में (me\u1E43) is the container — "in". को points ("to"), से sources ("from"), पर rests ("on"), and नहीं refuses ("not") — the five prepositions\u2019 engine block of the twelve.',
      },
      {
        q: 'How many akshara does मेज़ (mez, "table") contain?',
        options: ['2', '1', '3', '4', '5'],
        answer: 0,
        explain: 'मेज़ = मे + ज़ — 2 akshara: the nukta letter ज़ is its own host, and the े rides its host म rather than standing alone. The 1 distractor merges the two hosts; the 3 distractor counts a phantom unit; 4 and 5 count glyphs, not sound-units.',
      },
      {
        q: 'What are the ladder\u2019s four stages, in order?',
        options: ['sight words, vargas, vowels, conjuncts', 'vargas, conjuncts, passages, vowels', 'conjuncts, vowels, sight words, vargas', 'passages, sight words, vargas, conjuncts', 'vowels and matras, vargas, conjuncts and nasals, sight words and passages'],
        answer: 4,
        explain: 'The ladder runs vowels-and-matras (weeks 1\u20132), vargas (3\u20134), conjuncts-and-nasals (5\u20136), sight-words-and-passages (7\u20138) — each stage running only on what earlier stages taught. Every distractor breaks the dependency order the ladder\u2019s honesty requires.',
      },
    ] },
    { kind: 'exercises', title: 'The Ladder and the Census', sets: [
      { level: 'L1', questions: [
        {
          q: 'Count the words and the lines of the graded passage.',
          solution: [
            'Split the passage into its four sentences by the danda (।).',
            'Take the word count line by line: 4 + 4 + 4 + 4 = 16 words.',
            'Now, the line count: four sentences, four lines.',
            'Now, the design note: 16 words is deliberately small — small enough to census in one sitting, large enough to repeat every engine twice.',
            'Hence the passage is 16 words in 4 lines — the smallest honest corpus that repeats what it drills.',
          ],
          answer: '16 words in 4 lines.',
        },
        {
          q: 'Which sight word would you use to say the book is ON the table?',
          solution: [
            'Split the sentence\u2019s engines: the book (किताब), the table (मेज़), the relation.',
            'Take the relation: "on" — the resting place.',
            'Now, the sight-word grid: पर is the resting-place engine.',
            'Check the full sentence build: noun + noun + engine + engine — the passage\u2019s own grammar spine, four words, 8 akshara.',
            'Now, the alternative worth refusing: किताब मेज़ में would say \u201cin the table\u201d — one engine swapped, the picture changed; the engines\u2019 precision is the sentence\u2019s meaning.',
            'Now, the census check: किताब (3) + मेज़ (2) + पर (2) + है (1) = 8 akshara — the same total as the other even lines, which is why the passage\u2019s rhythm reads evenly aloud.',
            'Hence किताब मेज़ पर है — the passage\u2019s own line 3.',
          ],
          answer: 'पर (par) — किताब मेज़ पर है.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Census किताब akshara by akshara and defend the count of 3.',
          solution: [
            'Split the word into sound-units, checking the pre-posed ि first.',
            'Take unit one: क + ि = कि — the host क carries i.',
            'Now, unit two: त + ा = ता.',
            'Unit three: bare ब with its inherent vowel.',
            'Check the glyph trap: six printed marks, three sound-units.',
            'Now, the spoken form: speech will render the word kitaab — the census stays 3, because the final bare ब\u2019s unit is written even where speech compresses it (the schwa ladder of 1.3 prices the difference).',
            'Hence किताब = 3 akshara, and the figure lays the three units out — the chapter\u2019s signature word, counted once properly and never again miscounted.'
          ],
          answer: '3 akshara (कि + ता + ब).',
          figures: [{ caption: 'The three akshara of किताब: the pre-posed unit, the matra unit, the bare unit.', svg: hin1DSol1('The word kitaab shown as three akshara units ki taa and ba with their matra structures') }],
        },
        {
          q: 'Transliterate कलम (kalam, "pen") through the IAST bridge, marking every inherent vowel.',
          solution: [
            'Split the word into its three hosts: क, ल, म — all bare, no matras.',
            'Take each host\u2019s IAST: ka, la, ma — every inherent a marked.',
            'Now, the honesty check: IAST writes k-a-l-a-m even though speech will soften the final a (lesson 1.3\u2019s ladder).',
            'Hence कलम = kalam in IAST, five roman letters for three akshara — the bridge\u2019s completeness priced, and the same drill repeats on कमल, दवा and every chapter word.',
            
          ],
          answer: 'kalam — every inherent vowel marked, the final a kept.',
          figures: [{ caption: 'The IAST drill on कलम: three hosts, three roman marks, one honest word.', svg: hin1DSol3('The transliteration of kalam showing ka la and ma with arrows from each Devanagari letter') }],
        },
        {
          q: 'Name the three face-values of "of" in the sight-word census and say what decides the choice.',
          solution: [
            'Split the genitive into its three forms: का, के, की.',
            'Take the decider: the GENDER and number of the thing possessed — chapter 2\u2019s nominal system in preview.',
            'Now, the reading fact: at sight, all three decode as "of"; the grammar chooses which face to wear.',
            'Now, the reading habit: at this stage the reader simply notices WHICH face the sentence wears — the analysis belongs to the next chapter, the recognition belongs to this one.',
            'Hence का/के/की = the genitive\u2019s three faces — met here as engines, mastered in chapter 2. The same logic holds for है/हैं: the sight reader notices the nasal sign; the grammar reader of chapter 3 will know why the number flipped.'
          ],
          answer: 'का, के, की — the choice is the possessed\u2019s gender and number (chapter 2\u2019s ground).',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Census line 4 of the passage (रवि किताब पढ़ता है) and explain why it is the passage\u2019s longest line.',
          solution: [
            'Split the line into its four words.',
            'Take रवि: र + वि = 2 akshara.',
            'Now, किताब: 3 (the drilled census).',
            'पढ़ता: प + ढ़ + ता = 3 — the flap ढ़ is one akshara, however wide it prints.',
            'है: 1.',
            'So, 2 + 3 + 3 + 1 = 9 akshara — one more than the other lines, because the flap word carries three.',
            'Now, the drill value: line 4 carries BOTH of the passage\u2019s consonant registers at once — the flap and the nukta\u2019s neighbourhood — which is why it is the line to repeat on slow days.',
            'Hence line 4 is the passage\u2019s longest at 9 akshara.',
          ],
          answer: '9 akshara (2 + 3 + 3 + 1) — the flap word पढ़ता tips the line.',
        },
        {
          q: 'A learner reads मेज़ as three akshara. Diagnose the error and repair it.',
          solution: [
            'Split the claimed reading: मे + ज़ + something — the learner has counted a phantom unit.',
            'Take the truth: मेज़ = मे (म + े) + ज़ (the nukta letter) = 2 akshara.',
            'Now, the diagnosis: the े matra was read as a standalone vowel instead of म\u2019s rider.',
            'The repair: akshara census rule — a matra is never its own unit; it rides its host.',
            'Now, the general rule the repair teaches: a matra or a sign is never its own akshara — the census counts hosts, not marks.',
            'Hence मेज़ = 2 akshara, and the trap is logged as one of the passage\u2019s three — the learner\u2019s notebook earns its line.'
          ],
          answer: 'मेज़ = 2 akshara (मे + ज़); the error rode the े as a standalone — matras ride hosts.',
        },
        {
          q: 'Build a new line for the passage using only its own vocabulary plus one sight word, and census it.',
          solution: [
            'Split the available stock: nouns (किताब, कलम, मेज़), the engines (यह वह एक है पर में), the verbs (पढ़ता).',
            'Take the build: एक कलम मेज़ पर है — "one pen is on the table".',
            'Now, the census: एक (2) + कलम (3) + मेज़ (2) + पर (2) + है (1) = 10 akshara.',
            'Check the honesty: every sound is chapter ground; no new register entered.',
            'Now, the honesty check on the grammar: the line\u2019s word order (subject + place + engine) is exactly the SOV-plus-engine shape Hindi prefers — a preview of chapter 4\u2019s sentence craft, met here as pattern, not theory.',
            'Now, the variant to try next: वह किताब मेज़ पर है — swapping the engine यह for वह keeps the census at 9 and changes only the pointing — the combinatorial economy the twelve engines make possible.',
            'Hence the new line reads and censuses cleanly — the graded corpus grows by its own rules.',
          ],
          answer: 'एक कलम मेज़ पर है — 10 akshara, all chapter-ground.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Exam-style (वर्ण विच्छेद): split पढ़ता into akshara, name each part\u2019s class (स्वर or व्यंजन), and place each on the wall.',
          solution: [
            'Split the word: प + ढ़ + ता — three akshara.',
            'Take प: a व्यंजन (consonant), labial row\u2019s first manner — bare, inherent a riding.',
            'Now, ढ़: a व्यंजन, the aspirated flap (the extended census\u2019s guest) — the tongue curls and taps with a puff.',
            'ता: the व्यंजन त (dental, first manner) carrying the aa matra from the rail.',
            'So, three consonant units, one matra, zero standalone vowels — the classes named for the exam answer.',
            'Now, the varn-vichchhed answer format: each akshara\u2019s class named (स्वर or व्यंजन), each part named (base + vowel or matra) — the exam\u2019s expected shape, rehearsed on the chapter\u2019s own word.',
            'Hence पढ़ता = प + ढ़ + ता, each placed: labial, flap, dental+aa.',
          ],
          answer: 'पढ़ता = प (labial) + ढ़ (flap) + ता (dental + ा); all व्यंजन, one matra.',
        },
        {
          q: 'The fluency protocol: state the two honest numbers, the timing rule, and the eighth-week target.',
          solution: [
            'Split the protocol into its measures.',
            'Take number one: seconds to read the fixed passage aloud.',
            'Now, number two: errors per hundred akshara (missed matras, skipped conjuncts, dropped nasal signs).',
            'The timing rule: repeat at the same time daily; time the third repetition, not the first.',
            'The eighth-week target: the 16-word passage under twenty seconds, zero errors — and the honest report is whatever the clock says.',
            'Now, the error taxonomy worth logging: missed matra, skipped conjunct, dropped nasal sign, wrong length on a minimal pair — four named failure modes, each repairable by a named drill from the ladder\u2019s stages.',
            'Hence fluency is measured, written, repeated — never assumed. And the measure\u2019s humility is part of the design: a day that comes in slower than yesterday is logged as itself, because the notebook\u2019s honest line is worth more than a flattered one.',
          ],
          answer: 'seconds + errors per hundred akshara; time the third repetition; target under 20 s at zero errors by week 8.',
        },
        {
          q: 'Read the whole passage with the bridge off and give the reuse census that makes the passage efficient.',
          solution: [
            'Split the efficiency claim into its repetition structure.',
            'Take the reuse census: किताब three times, है four times, एक twice.',
            'Now, the distinct-word count: ten distinct words carry all sixteen slots.',
            'So, a learner drilling ten words gains sixteen words of reading — the 62.5% reuse is the passage\u2019s design.',
            'Now, the teaching consequence: the learner\u2019s fifth reading of the passage is faster than the first not from luck but from structure — three of the ten words repeat in every line\u2019s grammar.',
            'Hence the passage drills what it repeats, and the repeat IS the efficiency.',
          ],
          answer: '10 distinct words fill 16 slots (62.5% reuse): किताब x3, है x4, एक x2.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Defend the graded-passage design against a nursery-rhyme alternative, using the census argument and the reuse argument.',
          solution: [
            'Split the comparison into auditability and economy.',
            'Take auditability: a declarative line\u2019s sounds sit in the open — every akshara countable, every error attributable to one named sign; a rhyme\u2019s sounds hide in music.',
            'Now, the economy: sixteen words drawn from ten distinct chapter-ground words — 62.5% reuse means the drill repeats what it teaches.',
            'The rhyme alternative: real rhymes bring undrilled conjuncts, poetic elisions and register quirks the ladder has not paid for.',
            'So, the graded passage is auditable, economical, and honest about its boundaries — the rhyme is charming but unmeasurable.',
            'Now, the pedagogical close: the rhyme can RETURN after fluency — once the ear owns the akshara, music is an asset; before, it is a mask.',
            'Hence the design: small, honest, repeatable — fifteen seconds a day, forever.',
          ],
          answer: 'The graded passage wins on auditability (every akshara countable) and economy (62.5% reuse of chapter-ground words).',
          figures: [{ caption: 'The sentence drill: nouns swap, engines stay — the passage\u2019s combinatorial economy.', svg: hin1DSol2('The sentence drill showing kitaab mez par as a line of word plus word plus engine') }],
        },
        {
          q: 'A parent asks why the book marks every final a in IAST when speakers drop it. Write the teacher\u2019s answer.',
          solution: [
            'Split the question into spelling and speech.',
            'Take the spelling: the script WRITES every inherent vowel — कमल is three full akshara, and the literacy exams test the written form.',
            'Now, the speech: the mouth deletes the word-final schwa by rule (lesson 1.3\u2019s ladder) — kamal, not kamala.',
            'So, IAST\u2019s completeness is the bridge\u2019s honesty: it marks what is written, and the deletion is a SPEAKING rule the learner learns separately.',
            'The literacy payoff: a reader who knows the written form can spell, and a speller who knows the deletion rule can speak — two skills, both examinable.',
            'Now, the classroom practice that follows from the answer: spelling dictation (the written form) and read-aloud fluency (the spoken form) are rehearsed as SEPARATE drills that meet in the middle — the akshara census is where they shake hands.',
            'Hence the answer: the bridge marks the script\u2019s truth; the mouth\u2019s economy is a rule, not an error.',
          ],
          answer: 'IAST marks the written form (every inherent vowel); the deletion is the speech register\u2019s rule — spelling and speaking are two honest skills.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Design the week-9 follow-up: after the ladder closes, what should the next fortnight drill, and how does the graded passage serve it?',
          solution: [
            'Split the design into gaps and growth.',
            'Take the audit: what did the passage NOT drill? — no conjunct words beyond पढ़ता\u2019s flap, no nasalisation beyond हैं/में/नहीं, no long sentences.',
            'Now, the growth: week 9\u2019s corpus adds conjunct-bearing nouns (पत्र, स्वच्छ registers from 1.3) and one longer sentence with a की genitive — chapter 2\u2019s door.',
            'The passage\u2019s service: it remains the daily fifteen-second maintenance read, the fluency baseline the new corpus is measured against.',
            'So, the design: extend the corpus while keeping the baseline fixed — progress measured against an unchanging ruler.',
            'Now, the audit detail: the new corpus\u2019s first sentences must reuse the passage\u2019s ten words wherever possible — the reuse discipline that made week 8 fast is the same discipline that makes week 9 honest.',
            'Hence week 9 = new corpus + the old ruler; the passage becomes the permanent measure, not a discarded exercise — the ruler\u2019s constancy is what makes every future gain visible.'
          ],
          answer: 'Week 9 adds conjunct nouns and one genitive sentence while the graded passage stays as the fixed fluency ruler.',
        },
        {
          q: 'Argue the chapter\u2019s thesis — the script\u2019s rule-governed machine — from the passage\u2019s evidence, and state the one honest limit the thesis must admit.',
          solution: [
            'Split the thesis into claim and evidence.',
            'Take the claim: Devanagari is a rule-governed machine — ten matras, one inherent vowel, one halant, five stations, two nasal signs decode any word.',
            'Now, the passage\u2019s evidence: sixteen words, ten distinct, every sound chapter-ground, every count honest (8/8/8/9 = 33) — a beginner reads a real sentence in eight weeks by rules alone.',
            'The contrast: an English first-reader needs sight-word memorisation precisely because its orthography is exception-governed.',
            'The honest limit: the machine is rule-governed but not effort-free — the ि quirk, the schwa deletions, the conjunct density and the loan register\u2019s dotted letters are real work the chapter priced, not magic.',
            'Hence the thesis with its limit: rules beat exceptions, and the rules\u2019 cost was paid in full — that is why the reading weeks exist.',
          ],
          answer: 'The passage is the thesis\u2019s proof (rules alone decode a real sentence); the honest limit is the real, priced work of quirks, deletions, conjuncts and the loan register.',
        },
      ] },
    ] },
  ],
}
