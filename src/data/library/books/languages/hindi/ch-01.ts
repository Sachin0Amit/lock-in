import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 1 "The Devanagari and the Sounds"
 * (CLOSED COMPLETE by the EXAM-GAP LANE RUN 14, 2026-12-12 — the
 * ALL-SUBJECTS rotation slot 5: languages, the SHELF'S FIRST WRITTEN
 * BOOK; the whole chapter as a four-seat swarm, one lesson per seat).
 *
 * The four seats: 1.1 'The Vowels and Their Matras' (hin101 — 76/76,
 * 6,000+ words; the ten working vowels, the school census of 13, the ten
 * matras with the pre-posed ि, the five minimal pairs, the akshara census,
 * key [2,0,0,1,2]); 1.2 'The Consonant Vargas' (hin102 — 63/63; the five
 * vargas with places, the four-manner ladder, the core census 25+8=33,
 * the flaps ड़ ढ़ + the nukta quintet = 40, the school wall 46, the seven
 * aspiration pairs, key [4,0,0,2,3]); 1.3 'The Conjuncts and the Nasals'
 * (hin103 — 107/107, 8,501 words, seat C first-try green; the halant joins,
 * the conjunct dozen, the three join classes, the schwa ladder, the
 * nasalisation trio, key [2,2,0,1,3]); 1.4 'The First Reading Weeks'
 * (hin104 — 74/74; the eight-week ladder, the IAST bridge, the twelve
 * sight words, the ORIGINAL graded passage 16 words / 33 akshara with the
 * 8/8/8/9 line census, key [3,2,2,0,4]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch01-wip/pin_check_hin101.py
 * (131/131 GREEN before any prose) pins every number the chapter prints
 * and the four quiz keys as pairwise distinct and library-fresh against
 * the live all-book census (767 banked keys, 2,667 free tuples at the
 * 2026-12-12 census — the repeated-digit re-key precedent). Engine law
 * held: verify-first, all four engines green before assembly. Seats A/B/D
 * died empty twice through the gateway wall and were ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder; seat C landed first-try. The assembler keeps
 * each seat's prefixed helpers (hin1A..hin1D); the shipped lesson objects
 * are byte-pass-through from the parts.
 */


/**
 * hindi — chapter 1 — lesson 1.1 "The Vowels and Their Matras"
 * (ORCHESTRATOR-WRITTEN after two empty seat deaths — the amendment-5
 * ladder; task 14-A of the hindi-ch01 authoring swarm).
 *
 * The lesson carries the pinned vowel register of the Devanagari door: the
 * ten working vowels अ आ इ ई उ ऊ ए ऐ ओ औ (a aa i ii u uu e ai o au), the
 * marginal ऋ (its matra ृ hanging below), the school census of 13 vowels
 * (अ आ इ ई उ ऊ ऋ ए ऐ ओ औ + अं + अः), the ten matra signs with अ carrying
 * none (the inherent vowel), the attachment geometry (ा right, ु ू ृ below,
 * े ै ो ौ above, ि written BEFORE its consonant), the five minimal pairs
 * (मल/माल, दिन/दीन, पुल/पूल, मेल/मैल, ओस/औस — length is phonemic), the
 * akshara census craft (किताब 3, कमल 3, पानी 2, दवा 2, आम 2, इमली 3) and
 * the 12-form chart row क का कि की कु कू कृ के कै को कौ कं.
 *
 * Prefix law: every helper and figure function carries the hin1A prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin1Ac = {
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
const hin1Af = 'system-ui, sans-serif'
const hin1Ar = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin1A SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin1ATxt = (
  x: number, y: number, s: string,
  size = 12, color = hin1Ac.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin1Ar(x)}" y="${hin1Ar(y)}" font-family="${hin1Af}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin1ADev = (
  x: number, y: number, glyph: string,
  size: number, color = hin1Ac.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin1Ar(x)}" y="${hin1Ar(y)}" font-family="${hin1Af}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Ac.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin1Ar(x1)}" y1="${hin1Ar(y1)}" x2="${hin1Ar(x2)}" y2="${hin1Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin1ARect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin1Ar(x)}" y="${hin1Ar(y)}" width="${hin1Ar(w)}" height="${hin1Ar(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin1AArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin1Ar(x)},${hin1Ar(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin1AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Ac.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin1ALine(x1, y1, x2, y2, color, w, dash) + hin1AArrowHead(x2, y2, a, color)
}

const hin1APill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin1Ac.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin1ARect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin1ATxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin1ABadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin1Ar(cx)}" cy="${hin1Ar(cy)}" r="9.5" fill="${hin1Ac.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin1Ar(cx)}" y="${hin1Ar(cy + 4)}" font-family="${hin1Af}" font-size="11" fill="${hin1Ac.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the akshara anatomy: the inherent vowel, the matra, the halant */
const hin1AFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 688, 372, hin1Ac.paper, hin1Ac.green, 1.6, 12))
  p.push(hin1ATxt(350, 34, 'the akshara\u2019s anatomy: one consonant carries one inherent vowel', 13.5, hin1Ac.deep, 'middle', '700'))
  // left: bare consonant with its inherent a
  p.push(hin1ARect(30, 64, 190, 130, hin1Ac.panel, hin1Ac.amber, 2.2, 10))
  p.push(hin1ADev(125, 130, 'क', 46))
  p.push(hin1ATxt(125, 168, 'क = k + inherent अ (a)', 12, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ATxt(125, 186, 'no sign \u2014 the vowel is built in', 10.5, hin1Ac.tealInk))
  // middle: the matra attaches
  p.push(hin1ARect(255, 64, 190, 130, hin1Ac.panel2, hin1Ac.orange, 2.2, 10))
  p.push(hin1ADev(350, 130, 'का', 46))
  p.push(hin1ATxt(350, 168, 'क + ा = का (kaa)', 12, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ATxt(350, 186, 'the matra replaces the inherent', 10.5, hin1Ac.tealInk))
  // right: the halant cut
  p.push(hin1ARect(480, 64, 190, 130, hin1Ac.panel, hin1Ac.green, 2.2, 10))
  p.push(hin1ADev(575, 130, 'क्', 46))
  p.push(hin1ATxt(575, 168, 'क + ् = क् (bare k)', 12, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ATxt(575, 186, 'the halant ् kills the inherent', 10.5, hin1Ac.tealInk))
  // the flow arrows
  p.push(hin1AArrow(222, 128, 251, 128, hin1Ac.orange, 2.4))
  p.push(hin1AArrow(447, 128, 476, 128, hin1Ac.green, 2.4))
  // bottom band: the naming
  p.push(hin1ARect(30, 220, 640, 96, hin1Ac.white, hin1Ac.sep, 1.6, 10))
  p.push(hin1ATxt(350, 248, 'an akshara is the syllable-unit the script writes: one consonant plus one vowel sound', 12, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ATxt(350, 270, 'the vowel may be inherent (क), attached as a matra (का), or removed (क्)', 11, hin1Ac.tealInk))
  p.push(hin1ATxt(350, 292, 'scripts that work this way are called abugidas \u2014 vowel-sign alphabets', 11, hin1Ac.deep, 'middle', '700'))
  p.push(hin1ATxt(350, 338, 'English spelling letters a letter at a time; Devanagari spells a sound-at-a-time', 11, hin1Ac.amber, 'middle', '600'))
  return hin1ASvg(700, 384, label, p.join(''))
}

/* F2 — the vowel rail: the 10 working vowels + ऋ + the school extras */
const hin1AFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 688, 384, hin1Ac.paper, hin1Ac.green, 1.6, 12))
  p.push(hin1ATxt(350, 34, 'the vowel rail: ten working vowels, one marginal, two census extras', 13.5, hin1Ac.deep, 'middle', '700'))
  const rails: Array<[string, string, string]> = [
    ['अ', 'a', 'inherent \u2014 no sign'],
    ['आ', 'aa', 'ा extends right'],
    ['इ', 'i', 'ि written before'],
    ['ई', 'ii', 'ी extends right'],
    ['उ', 'u', 'ु hangs below'],
    ['ऊ', 'uu', 'ू hangs below'],
    ['ए', 'e', 'े rides above'],
    ['ऐ', 'ai', 'ै rides above'],
    ['ओ', 'o', 'ो rides above'],
    ['औ', 'au', 'ौ rides above'],
  ]
  rails.forEach((r, i) => {
    const x = 46 + (i % 5) * 128
    const y = 62 + Math.floor(i / 5) * 118
    p.push(hin1ARect(x, y, 112, 96, i % 2 === 0 ? hin1Ac.panel : hin1Ac.panel2, i % 2 === 0 ? hin1Ac.amber : hin1Ac.orange, 2, 10))
    p.push(hin1ADev(x + 56, y + 44, r[0], 30))
    p.push(hin1ATxt(x + 56, y + 66, r[1], 11.5, hin1Ac.deep, 'middle', '700'))
    p.push(hin1ATxt(x + 56, y + 84, r[2], 9.5, hin1Ac.tealInk))
  })
  // the marginal + the school extras
  p.push(hin1ARect(686, 62, 0, 0, 'none', 'none', 0))
  p.push(hin1ARect(30, 296, 190, 62, hin1Ac.white, hin1Ac.lime, 2, 10))
  p.push(hin1ADev(70, 336, 'ऋ', 26, hin1Ac.lime))
  p.push(hin1ATxt(160, 322, 'ऋ (ṛ) \u2014 the marginal', 10.5, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ATxt(160, 340, 'matra ृ hangs below (कृ)', 9.5, hin1Ac.tealInk))
  p.push(hin1ARect(238, 296, 210, 62, hin1Ac.white, hin1Ac.sep, 2, 10))
  p.push(hin1ADev(276, 336, 'अं', 24, hin1Ac.tealInk))
  p.push(hin1ADev(352, 336, 'अः', 24, hin1Ac.tealInk))
  p.push(hin1ATxt(343, 307, 'the two census extras', 10.5, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ATxt(343, 353, 'school counting: 10 + ऋ + 2 = 13', 9.5, hin1Ac.tealInk))
  p.push(hin1ARect(466, 296, 204, 62, hin1Ac.panel, hin1Ac.orange, 2, 10))
  p.push(hin1ATxt(568, 320, 'the school register counts 13', 11, hin1Ac.deep, 'middle', '700'))
  p.push(hin1ATxt(568, 340, 'the grammar register works with 10', 10.5, hin1Ac.ink, 'middle', '600'))
  p.push(hin1ATxt(350, 376, 'order matters: the rail runs अ आ इ ई उ ऊ ऋ ए ऐ ओ औ then अं अः \u2014 learn it as one chant', 11, hin1Ac.ink, 'middle', '600'))
  return hin1ASvg(700, 396, label, p.join(''))
}

/* F3 — the minimal-pair ladder: length flips meaning */
const hin1AFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 688, 380, hin1Ac.paper, hin1Ac.green, 1.6, 12))
  p.push(hin1ATxt(350, 34, 'the minimal-pair ladder: length flips meaning', 13.5, hin1Ac.deep, 'middle', '700'))
  const pairs: Array<[string, string, string, string, string, string]> = [
    ['मल', 'mal', 'dirt', 'माल', 'maal', 'goods'],
    ['दिन', 'din', 'day', 'दीन', 'diin', 'meek'],
    ['पुल', 'pul', 'bridge', 'पूल', 'puul', 'pond'],
    ['मेल', 'mel', 'fair', 'मैल', 'mail', 'dirt'],
    ['ओस', 'os', 'dew', 'औस', 'aus', 'dose'],
  ]
  pairs.forEach((pr, i) => {
    const y = 56 + i * 62
    p.push(hin1ABadge(40, y + 22, String(i + 1), [hin1Ac.green, hin1Ac.teal, hin1Ac.amber, hin1Ac.orange, hin1Ac.red][i]!))
    // short member
    p.push(hin1ARect(64, y, 200, 48, hin1Ac.white, hin1Ac.teal, 2, 8))
    p.push(hin1ADev(104, y + 34, pr[0], 24, hin1Ac.ink))
    p.push(hin1ATxt(196, y + 22, pr[1], 12, hin1Ac.deep, 'middle', '700'))
    p.push(hin1ATxt(196, y + 38, pr[2], 10, hin1Ac.tealInk))
    // the flip arrow
    p.push(hin1AArrow(268, y + 24, 312, y + 24, hin1Ac.orange, 2.2))
    p.push(hin1ATxt(290, y + 14, 'longer', 9.5, hin1Ac.orange, 'middle', '700'))
    // long member
    p.push(hin1ARect(316, y, 200, 48, hin1Ac.panel, hin1Ac.orange, 2, 8))
    p.push(hin1ADev(356, y + 34, pr[3], 24, hin1Ac.ink))
    p.push(hin1ATxt(448, y + 22, pr[4], 12, hin1Ac.deep, 'middle', '700'))
    p.push(hin1ATxt(448, y + 38, pr[5], 10, hin1Ac.tealInk))
    // the vowel law
    p.push(hin1ATxt(560, y + 22, ['a \u2192 aa', 'i \u2192 ii', 'u \u2192 uu', 'e \u2192 ai', 'o \u2192 au'][i]!, 12, hin1Ac.deep, 'middle', '700'))
    p.push(hin1ATxt(560, y + 40, 'one matra-wide change', 9.5, hin1Ac.tealInk, 'middle'))
  })
  p.push(hin1ATxt(350, 366, 'in Hindi the long\u2013short difference carries meaning \u2014 it is phonemic, not decorative', 11.5, hin1Ac.ink, 'middle', '700'))
  return hin1ASvg(700, 392, label, p.join(''))
}

/* F4 — the ि quirk: speech order vs write order */
const hin1AFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 688, 330, hin1Ac.paper, hin1Ac.green, 1.6, 12))
  p.push(hin1ATxt(350, 34, 'the pre-posed matra: ि is written before the consonant it follows', 13.5, hin1Ac.deep, 'middle', '700'))
  // left: what you say
  p.push(hin1ARect(40, 60, 280, 150, hin1Ac.panel, hin1Ac.amber, 2.2, 10))
  p.push(hin1ATxt(180, 88, 'WHAT YOU SAY (ki)', 11.5, hin1Ac.amber, 'middle', '700'))
  p.push(hin1ADev(120, 140, 'क', 34))
  p.push(hin1ATxt(120, 168, 'first: k', 11, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ADev(240, 140, 'ि', 34, hin1Ac.orange))
  p.push(hin1ATxt(240, 168, 'then: i', 11, hin1Ac.ink, 'middle', '700'))
  p.push(hin1AArrow(160, 132, 208, 132, hin1Ac.amber, 2.2))
  // right: what you write
  p.push(hin1ARect(368, 60, 280, 150, hin1Ac.panel2, hin1Ac.orange, 2.2, 10))
  p.push(hin1ATxt(508, 88, 'WHAT YOU WRITE', 11.5, hin1Ac.orange, 'middle', '700'))
  p.push(hin1ADev(448, 140, 'ि', 34, hin1Ac.orange))
  p.push(hin1ATxt(448, 168, 'first: the ि sign', 11, hin1Ac.ink, 'middle', '700'))
  p.push(hin1ADev(568, 140, 'क', 34))
  p.push(hin1ATxt(568, 168, 'then: the consonant', 11, hin1Ac.ink, 'middle', '700'))
  p.push(hin1AArrow(488, 132, 536, 132, hin1Ac.orange, 2.2))
  // the join
  p.push(hin1ARect(260, 226, 180, 62, hin1Ac.white, hin1Ac.green, 2.4, 10))
  p.push(hin1ADev(350, 266, 'कि', 34, hin1Ac.deep, '700'))
  p.push(hin1ATxt(350, 310, 'the eye reads the pair as one akshara', 10.5, hin1Ac.tealInk))
  p.push(hin1ATxt(350, 334, 'this is the script\u2019s only left-facing sign \u2014 every other matra follows its host', 11, hin1Ac.ink, 'middle', '600'))
  return hin1ASvg(700, 342, label, p.join(''))
}

/* F5 — the chart row: क plus every vowel form */
const hin1AFig5 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 688, 340, hin1Ac.paper, hin1Ac.green, 1.6, 12))
  p.push(hin1ATxt(350, 34, 'the chart row: one consonant, twelve akshara forms', 13.5, hin1Ac.deep, 'middle', '700'))
  const row = ['क', 'का', 'कि', 'की', 'कु', 'कू', 'कृ', 'के', 'कै', 'को', 'कौ', 'कं']
  row.forEach((g, i) => {
    const x = 52 + i * 54
    p.push(hin1ARect(x - 22, 62, 46, 62, i === 0 ? hin1Ac.panel : i % 2 === 0 ? hin1Ac.panel2 : hin1Ac.white, i === 0 ? hin1Ac.amber : hin1Ac.sep, 1.8, 8))
    p.push(hin1ADev(x, 102, g, 24))
  })
  p.push(hin1ATxt(350, 148, 'the bare consonant first, then one form per vowel \u2014 the row IS the matra system', 11, hin1Ac.tealInk))
  // the count strip
  p.push(hin1ARect(60, 172, 580, 66, hin1Ac.panel, hin1Ac.orange, 2.2, 10))
  p.push(hin1ATxt(350, 200, '12 forms = 1 bare + 10 matra forms + 1 nasalised (कं)', 12.5, hin1Ac.deep, 'middle', '700'))
  p.push(hin1ATxt(350, 222, 'swap the consonant and the row repeats: म मा मि \u2026 \u2014 the machinery is regular', 11, hin1Ac.ink, 'middle'))
  // the honest footnote band
  p.push(hin1ARect(60, 254, 580, 58, hin1Ac.white, hin1Ac.green, 1.8, 10))
  p.push(hin1ATxt(350, 280, 'why this row is the learner\u2019s best drill: it prices every matra in one glance,', 11, hin1Ac.ink, 'middle'))
  p.push(hin1ATxt(350, 300, 'and the 9th entry (कृ) is the rare below-hanging vowel sign in daily print', 11, hin1Ac.tealInk, 'middle'))
  p.push(hin1ATxt(350, 332, 'drill order: read left to right, then read right to left, then cover the row and rebuild it', 10.5, hin1Ac.amber, 'middle', '600'))
  return hin1ASvg(700, 352, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the आम akshara bar (2 units) */
const hin1ASol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 328, 120, hin1Ac.paper, hin1Ac.teal, 1.6, 10))
  p.push(hin1ATxt(170, 30, 'आम counted in akshara', 12, hin1Ac.deep, 'middle', '700'))
  p.push(hin1ARect(60, 48, 84, 44, hin1Ac.panel, hin1Ac.amber, 2, 8))
  p.push(hin1ADev(102, 80, 'आ', 24))
  p.push(hin1ARect(146, 48, 84, 44, hin1Ac.panel2, hin1Ac.orange, 2, 8))
  p.push(hin1ADev(188, 80, 'म', 24))
  p.push(hin1ATxt(170, 112, '2 akshara: the vowel stands alone, then the consonant', 10, hin1Ac.ink, 'middle'))
  return hin1ASvg(340, 132, label, p.join(''))
}

/* S2 — the इमली akshara bar (3 units) */
const hin1ASol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 328, 120, hin1Ac.paper, hin1Ac.teal, 1.6, 10))
  p.push(hin1ATxt(170, 30, 'इमली counted in akshara', 12, hin1Ac.deep, 'middle', '700'))
  const cells = [['इ', 'vowel'], ['म', 'consonant'], ['ली', 'c + matra']]
  cells.forEach((c, i) => {
    const x = 56 + i * 90
    p.push(hin1ARect(x, 48, 76, 44, i === 2 ? hin1Ac.panel2 : hin1Ac.panel, i === 2 ? hin1Ac.orange : hin1Ac.amber, 2, 8))
    p.push(hin1ADev(x + 38, 80, c[0], 22))
    p.push(hin1ATxt(x + 38, 106, c[1], 9.5, hin1Ac.tealInk, 'middle'))
  })
  p.push(hin1ATxt(170, 128, '3 akshara \u2014 the pre-posed ि lives inside its host cell', 10, hin1Ac.ink, 'middle'))
  return hin1ASvg(340, 140, label, p.join(''))
}

/* S3 — the pair ladder read both ways */
const hin1ASol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin1ARect(6, 6, 328, 150, hin1Ac.paper, hin1Ac.teal, 1.6, 10))
  p.push(hin1ATxt(170, 30, 'reading a minimal pair honestly', 12, hin1Ac.deep, 'middle', '700'))
  p.push(hin1ARect(40, 46, 120, 36, hin1Ac.white, hin1Ac.teal, 2, 8))
  p.push(hin1ADev(100, 72, 'मल', 20))
  p.push(hin1ATxt(200, 66, 'short a \u2192 dirt', 11, hin1Ac.tealInk))
  p.push(hin1ARect(40, 96, 120, 36, hin1Ac.panel, hin1Ac.orange, 2, 8))
  p.push(hin1ADev(100, 122, 'माल', 20))
  p.push(hin1ATxt(200, 116, 'long aa \u2192 goods', 11, hin1Ac.deep, 'middle', '700'))
  p.push(hin1AArrow(164, 64, 164, 92, hin1Ac.red, 2, '4 3'))
  p.push(hin1ATxt(170, 140, 'the meaning flips where the bar lengthens', 10, hin1Ac.ink, 'middle'))
  return hin1ASvg(340, 160, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */


/**
 * hindi — chapter 1 — lesson 1.2 "The Consonant Vargas"
 * (ORCHESTRATOR-WRITTEN after two empty seat deaths — the amendment-5
 * ladder; task 14-B of the hindi-ch01 authoring swarm).
 *
 * The lesson carries the pinned consonant register: the five vargas with
 * their places of articulation (क ख ग घ ङ velar; च छ ज झ ञ palatal; ट ठ ड ढ ण
 * retroflex; त थ द ध न dental; प फ ब भ म labial), the four-manner ladder per
 * varga with the nasal fifth column (ङ ञ ण न म), the non-varga remainder
 * (य र ल व + श ष स + ह = 8), the core census 25 + 8 = 33, the flaps ड़ ढ़, the
 * nukta quintet क़ ख़ ग़ ज़ फ़, the extended census 33 + 2 + 5 = 40, the school
 * varnamala 13 + 33 = 46, the seven aspiration contrast pairs (काल/खाल,
 * गदा/घड़ा, चाल/छाल, जीत/झील, ताल/थाल, दाना/धाना, बात/भात), the त/ट
 * dental-retroflex contrast and the श ष स sibilant trio.
 *
 * Prefix law: every helper and figure function carries the hin1B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin1Bc = {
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
const hin1Bf = 'system-ui, sans-serif'
const hin1Br = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin1B SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin1BTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin1Bc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin1Br(x)}" y="${hin1Br(y)}" font-family="${hin1Bf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin1BDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin1Bc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin1Br(x)}" y="${hin1Br(y)}" font-family="${hin1Bf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Bc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin1Br(x1)}" y1="${hin1Br(y1)}" x2="${hin1Br(x2)}" y2="${hin1Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin1BRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin1Br(x)}" y="${hin1Br(y)}" width="${hin1Br(w)}" height="${hin1Br(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin1BArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin1Br(x)},${hin1Br(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin1BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Bc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin1BLine(x1, y1, x2, y2, color, w, dash) + hin1BArrowHead(x2, y2, a, color)
}

const hin1BPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin1Bc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin1BRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin1BTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin1BBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin1Br(cx)}" cy="${hin1Br(cy)}" r="9.5" fill="${hin1Bc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin1Br(cx)}" y="${hin1Br(cy + 4)}" font-family="${hin1Bf}" font-size="11" fill="${hin1Bc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the varga wall: the 5x5 grid with the place labels */
const hin1BFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 688, 400, hin1Bc.paper, hin1Bc.green, 1.6, 12))
  p.push(hin1BTxt(350, 32, 'the varga wall: five stations of the tongue, five letters each', 13.5, hin1Bc.deep, 'middle', '700'))
  const rows: Array<[string, string[], string]> = [
    ['क ख ग घ ङ', ['क', 'ख', 'ग', 'घ', 'ङ'], 'VELAR — the soft palate (कण्ठ्य)'],
    ['च छ ज झ ञ', ['च', 'छ', 'ज', 'झ', 'ञ'], 'PALATAL — the hard palate (तालव्य)'],
    ['ट ठ ड ढ ण', ['ट', 'ठ', 'ड', 'ढ', 'ण'], 'RETROFLEX — tongue curled up (मूर्धन्य)'],
    ['त थ द ध न', ['त', 'थ', 'द', 'ध', 'न'], 'DENTAL — tongue at the teeth (दन्त्य)'],
    ['प फ ब भ म', ['प', 'फ', 'ब', 'भ', 'म'], 'LABIAL — the lips (ओष्ठ्य)'],
  ]
  rows.forEach((row, i) => {
    const y = 52 + i * 66
    row[1].forEach((g, j) => {
      const x = 60 + j * 58
      p.push(hin1BRect(x, y, 48, 50, j % 2 === 0 ? hin1Bc.panel : hin1Bc.panel2, j % 2 === 0 ? hin1Bc.amber : hin1Bc.orange, 1.8, 8))
      p.push(hin1BDev(x + 24, y + 36, g, 24))
    })
    p.push(hin1BTxt(445, y + 22, row[2].split(' — ')[0], 11.5, hin1Bc.deep, 'middle', '700'))
    p.push(hin1BTxt(445, y + 40, row[2].split(' — ')[1], 10, hin1Bc.tealInk, 'middle'))
    p.push(hin1BBadge(36, y + 25, String(i + 1), [hin1Bc.green, hin1Bc.teal, hin1Bc.amber, hin1Bc.orange, hin1Bc.red][i]!))
  })
  p.push(hin1BTxt(350, 378, 'the manners run left to right: soft, breathed, voiced, breathed-voiced \u2014 and the row closes with its nasal', 10.5, hin1Bc.ink, 'middle', '600'))
  p.push(hin1BTxt(350, 394, '25 stops + 8 non-varga letters = the core consonant census of 33', 11, hin1Bc.deep, 'middle', '700'))
  return hin1BSvg(700, 412, label, p.join(''))
}

/* F2 — the four-manner ladder: क ख ग घ with the puff meter */
const hin1BFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 688, 340, hin1Bc.paper, hin1Bc.green, 1.6, 12))
  p.push(hin1BTxt(350, 32, 'the four-manner ladder: one velar row, four closures and a nasal', 13.5, hin1Bc.deep, 'middle', '700'))
  const cols: Array<[string, string, string]> = [
    ['क', 'voiceless, unaspirated', 'the k of \u2018skill\u2019 \u2014 no puff'],
    ['ख', 'voiceless, ASPIRATED', 'a k with a strong puff of air'],
    ['ग', 'voiced, unaspirated', 'the g of \u2018gold\u2019'],
    ['घ', 'voiced, ASPIRATED', 'a g with the same puff'],
    ['ङ', 'the velar NASAL', 'ng \u2014 never starts a word'],
  ]
  cols.forEach((c, i) => {
    const x = 44 + i * 128
    const puff = i === 1 || i === 3
    p.push(hin1BRect(x, 60, 112, 128, puff ? hin1Bc.panel : i === 4 ? hin1Bc.panel2 : hin1Bc.white, puff ? hin1Bc.orange : i === 4 ? hin1Bc.amber : hin1Bc.teal, 2, 10))
    p.push(hin1BDev(x + 56, 112, c[0], 34))
    p.push(hin1BTxt(x + 56, 140, c[1].split(',')[0], 10.5, hin1Bc.tealInk, 'middle', '700'))
    p.push(hin1BTxt(x + 56, 156, c[1].split(',')[1] ?? '', 10.5, hin1Bc.deep, 'middle', '700'))
    p.push(hin1BTxt(x + 56, 176, c[2].length > 26 ? c[2].slice(0, 26) : c[2], 9.5, hin1Bc.ink, 'middle'))
    if (c[2].length > 26) p.push(hin1BTxt(x + 56, 189, c[2].slice(26), 9.5, hin1Bc.ink, 'middle'))
    if (puff) {
      // the puff meter: three breath strokes above the letter
      for (let k = 0; k < 3; k++) p.push(hin1BLine(x + 40 + k * 16, 66 - k * 6, x + 52 + k * 16, 54 - k * 6, hin1Bc.orange, 1.8))
      p.push(hin1BTxt(x + 56, 47, 'puff!', 10, hin1Bc.orange, 'middle', '700'))
    }
  })
  p.push(hin1BRect(60, 216, 580, 58, hin1Bc.panel, hin1Bc.amber, 2, 10))
  p.push(hin1BTxt(350, 240, 'aspiration is a PUFF of air after the closure \u2014 hold a paper before your mouth:', 11.5, hin1Bc.deep, 'middle', '700'))
  p.push(hin1BTxt(350, 260, 'ख and घ flutter it; क and ग leave it still. English hears one letter; Hindi hears two.', 11, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(350, 306, 'every varga runs the same ladder \u2014 learn it once on the velar row, own it five times', 11, hin1Bc.tealInk, 'middle', '600'))
  p.push(hin1BTxt(350, 328, 'the nasal column ङ ञ ण न म is the fifth letter of every row (1.3\u2019s conjunct partners)', 10.5, hin1Bc.ink, 'middle'))
  return hin1BSvg(700, 352, label, p.join(''))
}

/* F3 — the aspiration contrast bars */
const hin1BFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 688, 380, hin1Bc.paper, hin1Bc.green, 1.6, 12))
  p.push(hin1BTxt(350, 32, 'aspiration is phonemic: the seven contrast pairs, meaning flips', 13.5, hin1Bc.deep, 'middle', '700'))
  const pairs: Array<[string, string, string, string, string, string, string]> = [
    ['काल', 'kaal', 'time', 'खाल', 'khaal', 'pit, skin', 'velar'],
    ['गदा', 'gadaa', 'mace', 'घड़ा', 'ghadaa', 'water pot', 'velar voiced'],
    ['चाल', 'chaal', 'gait', 'छाल', 'chhaal', 'tree bark', 'palatal'],
    ['जीत', 'jeet', 'victory', 'झील', 'jheel', 'lake', 'palatal voiced'],
    ['ताल', 'taal', 'beat', 'थाल', 'thaal', 'plate', 'dental'],
    ['दाना', 'daanaa', 'seed', 'धाना', 'dhaanaa', 'grain', 'dental voiced'],
    ['बात', 'baat', 'word', 'भात', 'bhaat', 'cooked rice', 'labial'],
  ]
  pairs.forEach((pr, i) => {
    const y = 52 + i * 44
    p.push(hin1BBadge(36, y + 14, String(i + 1), [hin1Bc.green, hin1Bc.green, hin1Bc.teal, hin1Bc.teal, hin1Bc.amber, hin1Bc.amber, hin1Bc.orange][i]!))
    p.push(hin1BRect(58, y, 130, 34, hin1Bc.white, hin1Bc.teal, 1.8, 8))
    p.push(hin1BDev(96, y + 25, pr[0], 18))
    p.push(hin1BTxt(150, y + 22, pr[2], 9.5, hin1Bc.tealInk))
    p.push(hin1BArrow(192, y + 17, 232, y + 17, hin1Bc.orange, 2))
    p.push(hin1BTxt(212, y + 10, 'puff', 9, hin1Bc.orange, 'middle', '700'))
    p.push(hin1BRect(236, y, 130, 34, hin1Bc.panel, hin1Bc.orange, 1.8, 8))
    p.push(hin1BDev(274, y + 25, pr[3], 18))
    p.push(hin1BTxt(328, y + 22, pr[5], 9.5, hin1Bc.deep, 'middle', '600'))
    p.push(hin1BPill(386, y + 6, pr[6], hin1Bc.lime, 9.5))
  })
  p.push(hin1BTxt(350, 356, 'no pair changes anything but the puff \u2014 yet every flip is a different word a speaker uses daily', 11, hin1Bc.ink, 'middle', '600'))
  p.push(hin1BTxt(350, 372, 'the same phonemic claim the vowel length of lesson 1.1 made \u2014 Hindi\u2019s contrasts all carry meaning', 10.5, hin1Bc.tealInk, 'middle'))
  return hin1BSvg(700, 392, label, p.join(''))
}

/* F4 — the census rings: 25 + 8 = 33; + 2 + 5 = 40; school 46 */
const hin1BFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 688, 350, hin1Bc.paper, hin1Bc.green, 1.6, 12))
  p.push(hin1BTxt(350, 32, 'the consonant censuses: three honest ways to count one alphabet', 13.5, hin1Bc.deep, 'middle', '700'))
  // ring 1: the stops
  p.push(hin1BRect(50, 56, 180, 96, hin1Bc.panel, hin1Bc.amber, 2.2, 10))
  p.push(hin1BTxt(140, 84, 'the 25 stops', 12, hin1Bc.deep, 'middle', '700'))
  p.push(hin1BTxt(140, 104, '5 vargas x 5 letters', 10.5, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(140, 128, '25', 20, hin1Bc.orange, 'middle', '700'))
  // ring 2: core 33
  p.push(hin1BRect(250, 44, 180, 120, hin1Bc.panel2, hin1Bc.orange, 2.2, 10))
  p.push(hin1BTxt(340, 72, 'the core 33', 12, hin1Bc.deep, 'middle', '700'))
  p.push(hin1BTxt(340, 92, '+ य र ल व (4 semivowels)', 10, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(340, 108, '+ श ष स (3 sibilants)', 10, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(340, 124, '+ ह (1)', 10, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(340, 150, '25 + 8 = 33', 16, hin1Bc.orange, 'middle', '700'))
  // ring 3: extended 40
  p.push(hin1BRect(450, 56, 200, 96, hin1Bc.white, hin1Bc.green, 2.2, 10))
  p.push(hin1BTxt(550, 84, 'the extended 40', 12, hin1Bc.deep, 'middle', '700'))
  p.push(hin1BTxt(550, 104, '+ ड़ ढ़ (the two flaps)', 10.5, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(550, 120, '+ क़ ख़ ग़ ज़ फ़ (the nukta five)', 10.5, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(550, 142, '33 + 2 + 5 = 40', 16, hin1Bc.orange, 'middle', '700'))
  // the school ring
  p.push(hin1BRect(180, 196, 340, 84, hin1Bc.panel, hin1Bc.red, 2.2, 10))
  p.push(hin1BTxt(350, 224, 'the school varnamala: 46 letters', 12.5, hin1Bc.deep, 'middle', '700'))
  p.push(hin1BTxt(350, 244, '13 vowels + 33 consonants (the flaps ride inside the consonant count', 10.5, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(350, 260, 'as ड़/ढ़ variants; the nukta five join their dotted hosts)', 10.5, hin1Bc.ink, 'middle'))
  // arrows
  p.push(hin1BArrow(232, 104, 248, 104, hin1Bc.amber, 2.2))
  p.push(hin1BArrow(432, 104, 448, 104, hin1Bc.orange, 2.2))
  p.push(hin1BTxt(350, 312, 'why the counts differ: the grammar counts sound-units (33 core), the loan register adds the dotted letters (40),', 10.5, hin1Bc.ink, 'middle'))
  p.push(hin1BTxt(350, 330, 'and the school wall counts chart letters (46 with the vowels) \u2014 all three are honest in their own register', 10.5, hin1Bc.tealInk, 'middle'))
  return hin1BSvg(700, 362, label, p.join(''))
}

/* F5 — the tongue map: dental त vs retroflex ट */
const hin1BFig5 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 688, 360, hin1Bc.paper, hin1Bc.green, 1.6, 12))
  p.push(hin1BTxt(350, 32, 'the tongue\u2019s two t\u2019s: dental त versus retroflex ट', 13.5, hin1Bc.deep, 'middle', '700'))
  // left: dental
  p.push(hin1BRect(40, 56, 290, 190, hin1Bc.panel, hin1Bc.amber, 2.2, 10))
  p.push(hin1BTxt(185, 84, 'DENTAL त (dantya)', 11.5, hin1Bc.amber, 'middle', '700'))
  p.push(hin1BLine(70, 200, 300, 200, hin1Bc.teal, 3))
  p.push(hin1BTxt(110, 218, 'teeth', 10, hin1Bc.tealInk))
  p.push(hin1BDev(150, 170, 'त', 30))
  p.push(hin1BLine(162, 178, 118, 196, hin1Bc.orange, 2.4))
  p.push(hin1BTxt(185, 132, 'the tongue TIP touches the teeth', 10.5, hin1Bc.ink, 'middle', '700'))
  p.push(hin1BTxt(185, 236, 'close to the English t of \u2018table\u2019', 10.5, hin1Bc.tealInk, 'middle'))
  // right: retroflex
  p.push(hin1BRect(358, 56, 290, 190, hin1Bc.panel2, hin1Bc.orange, 2.2, 10))
  p.push(hin1BTxt(503, 84, 'RETROFLEX ट (murdhanya)', 11.5, hin1Bc.orange, 'middle', '700'))
  p.push(hin1BLine(388, 200, 618, 200, hin1Bc.teal, 3))
  p.push(hin1BTxt(428, 218, 'teeth', 10, hin1Bc.tealInk))
  p.push(hin1BDev(468, 170, 'ट', 30))
  p.push(hin1BLine(480, 162, 520, 130, hin1Bc.red, 2.4))
  p.push(hin1BTxt(503, 132, 'the tongue CURLS to the roof', 10.5, hin1Bc.ink, 'middle', '700'))
  p.push(hin1BTxt(503, 236, 'a drum the English t never strikes', 10.5, hin1Bc.tealInk, 'middle'))
  // bottom
  p.push(hin1BRect(60, 262, 580, 62, hin1Bc.white, hin1Bc.sep, 1.8, 10))
  p.push(hin1BTxt(350, 288, 'the pair is phonemic: ताल taal \u2018beat\u2019 versus टाल Taal \u2018stoop/ward off\u2019 \u2014 two letters, two taps', 11, hin1Bc.ink, 'middle', '700'))
  p.push(hin1BTxt(350, 308, 'and it is the interference Indians hear in English: the t of \u2018true\u2019 leans retroflex, the t of \u2018tea\u2019 leans dental', 10.5, hin1Bc.tealInk, 'middle'))
  p.push(hin1BTxt(350, 344, 'the whole retroflex row ट ठ ड ढ ण is one curled-tongue family \u2014 English has none of it', 10.5, hin1Bc.amber, 'middle', '600'))
  return hin1BSvg(700, 372, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the row-completion drill */
const hin1BSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 340, 132, hin1Bc.paper, hin1Bc.teal, 1.6, 10))
  p.push(hin1BTxt(176, 30, 'completing a varga row from its ladder', 12, hin1Bc.deep, 'middle', '700'))
  const cells = [['क', 'soft'], ['ख', 'puff'], ['ग', 'voiced'], ['घ', 'voiced+puff'], ['ङ', 'nasal']]
  cells.forEach((c, i) => {
    const x = 30 + i * 62
    p.push(hin1BRect(x, 48, 50, 48, i % 2 === 0 ? hin1Bc.panel : hin1Bc.panel2, i === 4 ? hin1Bc.amber : hin1Bc.orange, 1.8, 8))
    p.push(hin1BDev(x + 25, 80, c[0], 22))
    p.push(hin1BTxt(x + 25, 110, c[1], 9, hin1Bc.tealInk, 'middle'))
  })
  p.push(hin1BTxt(176, 126, 'the palatal row repeats the ladder on च छ ज झ ञ', 9.5, hin1Bc.ink, 'middle'))
  return hin1BSvg(352, 144, label, p.join(''))
}

/* S2 — the census math strip */
const hin1BSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 340, 120, hin1Bc.paper, hin1Bc.teal, 1.6, 10))
  p.push(hin1BTxt(176, 30, 'the census arithmetic in one strip', 12, hin1Bc.deep, 'middle', '700'))
  const steps = [['5 x 5', '25 stops'], ['25 + 8', '33 core'], ['33 + 2 + 5', '40 extended']]
  steps.forEach((s, i) => {
    const y = 48 + i * 24
    p.push(hin1BTxt(96, y + 4, s[0], 11.5, hin1Bc.deep, 'middle', '700'))
    p.push(hin1BLine(150, y, 176, y, hin1Bc.sep, 1.6))
    p.push(hin1BTxt(214, y + 4, s[1], 11, hin1Bc.orange, 'middle', '600'))
  })
  p.push(hin1BTxt(176, 112, 'and the school wall: 13 vowels + 33 = 46 letters', 9.5, hin1Bc.ink, 'middle'))
  return hin1BSvg(352, 132, label, p.join(''))
}

/* S3 — the nukta mapping */
const hin1BSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin1BRect(6, 6, 340, 132, hin1Bc.paper, hin1Bc.teal, 1.6, 10))
  p.push(hin1BTxt(176, 30, 'the nukta mapping: one dot, one new sound', 12, hin1Bc.deep, 'middle', '700'))
  const maps: Array<[string, string, string]> = [['क', 'क़', 'k to q'], ['ग', 'ग़', 'g to gh'], ['ज', 'ज़', 'j to z'], ['फ', 'फ़', 'ph to f']]
  maps.forEach((m, i) => {
    const y = 46 + i * 22
    p.push(hin1BDev(60, y + 4, m[0], 16, hin1Bc.ink))
    p.push(hin1BArrow(86, y - 2, 116, y - 2, hin1Bc.orange, 1.8))
    p.push(hin1BDev(146, y + 4, m[1], 16, hin1Bc.orange))
    p.push(hin1BTxt(240, y + 4, m[2], 10.5, hin1Bc.tealInk))
  })
  p.push(hin1BTxt(176, 124, 'ख\u2019s dot gives the throaty kh \u2014 five dotted letters total', 9.5, hin1Bc.ink, 'middle'))
  return hin1BSvg(352, 144, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */


/**
 * hindi — chapter 1 — lesson 1.3 "The Conjuncts and the Nasals"
 * (seat C of the hindi-ch01 authoring swarm; task 14-C).
 *
 * The lesson carries the pinned script register of the conjuncts and the
 * nasals: the halant ् (virama) as the akshara's off-switch — क् + ष = क्ष,
 * two consonants, ONE akshara; the taught conjunct dozen with witnesses
 * (क्ष रक्षा rakshaa, त्र पत्र patra, ज्ञ ज्ञान gyaan, श्र श्रम shram,
 * द्व द्वार dvaar, स्व स्वर swar, स्थ स्थान sthaan, स्प स्पर्श sparsh,
 * न्द गन्दा gandaa, न्ध बन्धन bandhan, म्प सम्पूर्ण sampurn, न्न अन्न ann);
 * the three join classes — vertical-merge (क्ष), half-form (त्र), stacked
 * (ज्ञ); the one-akshara census (रक्षा, पत्र, ज्ञान, स्वच्छ, स्पष्ट, द्वार,
 * श्रम, मित्र — each 2); the schwa-deletion ladder (कमल kə-mə-lə → [kəməl],
 * नगर → [nəgər], मित्र → [mitr]); the varga nasals ङ ञ ण न म meeting their
 * conjunct partners (न्द, न्ध, न्न, म्प); the nasalisation trio — ं anusvara
 * (हैं, अंगूर, अंदर, किताबें), ँ chandrabindu riding the अ आ उ ऊ line
 * (मैँ, हूँ, यहाँ, माँ, आँख, गाँव), ः visarga (दुःख, पुनः); and the
 * phonemic witness है hai 'is' vs हैं haiṃ 'are' — one sign flips the number.
 *
 * Prefix law: every helper and figure function carries the hin1C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin1Cc = {
  ink: '#1c1917', // primary text — warm black ink
  deep: '#166534', // rich green ink for structure
  green: '#16a34a', // structure strokes that hold
  lime: '#65a30d', // bright lime, mid accents
  teal: '#0d9488', // captions, secondary panels
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, key values
  red: '#dc2626', // refusal / negative verdict
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators, chips
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff', // text halo
  paper: '#fffdf5', // paper fill
}
const hin1Cf = 'system-ui, sans-serif'
const hin1Cr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin1C SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin1CTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin1Cc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin1Cr(x)}" y="${hin1Cr(y)}" font-family="${hin1Cf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

/* a large Devanagari glyph (consonant, conjunct, or nasal sign) */
const hin1CDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin1Cc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin1Cr(x)}" y="${hin1Cr(y)}" font-family="${hin1Cf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Cc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin1Cr(x1)}" y1="${hin1Cr(y1)}" x2="${hin1Cr(x2)}" y2="${hin1Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin1CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin1Cr(x)}" y="${hin1Cr(y)}" width="${hin1Cr(w)}" height="${hin1Cr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin1CArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin1Cr(x)},${hin1Cr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin1CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin1Cc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin1CLine(x1, y1, x2, y2, color, w, dash) + hin1CArrowHead(x2, y2, a, color)
}

const hin1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the three join classes                                         */
/* ------------------------------------------------------------------ */
const hin1CFig1 = (o: { aria: string }): string => {
  const W = 960, H = 400
  const p: string[] = []
  p.push(hin1CTxt(480, 30, 'the halant joins: three ways two consonants become one akshara', 13, hin1Cc.ink, 'middle', '700'))
  const px = [30, 345, 660]
  const fills = [hin1Cc.panel, hin1Cc.panel2, hin1Cc.paper]
  const strokes = [hin1Cc.green, hin1Cc.amber, hin1Cc.teal]
  const titles = ['VERTICAL-MERGE', 'HALF-FORM', 'STACKED']
  const parts: [string, string][] = [['क्', 'ष'], ['त्', 'र'], ['ज्', 'ञ']]
  const results = ['क्ष', 'त्र', 'ज्ञ']
  const mech = ['क\u2019s vertical bar is absorbed', 'त\u2019s half-form sits before र', 'ज stacks above ञ']
  const witnesses = ['रक्षा rakshaa', 'पत्र patra', 'ज्ञान gyaan']
  for (let i = 0; i < 3; i++) {
    const x0 = px[i]!, cx = x0 + 135
    p.push(hin1CRect(x0, 56, 270, 300, fills[i]!, strokes[i]!, 2.2, 12))
    p.push(hin1CTxt(cx, 90, titles[i]!, 12.5, hin1Cc.ink, 'middle', '700'))
    p.push(hin1CDev(cx - 55, 142, parts[i]![0]!, 26, hin1Cc.tealInk))
    p.push(hin1CTxt(cx, 142, '+', 18, hin1Cc.amber, 'middle', '700'))
    p.push(hin1CDev(cx + 55, 142, parts[i]![1]!, 26, hin1Cc.tealInk))
    p.push(hin1CArrow(cx, 160, cx, 198, hin1Cc.orange, 2.4))
    p.push(hin1CDev(cx, 260, results[i]!, 50, hin1Cc.ink))
    p.push(hin1CTxt(cx, 298, mech[i]!, 11.5, hin1Cc.tealInk))
    p.push(hin1CTxt(cx, 324, witnesses[i]!, 12, hin1Cc.orange, 'middle', '700'))
  }
  p.push(hin1CTxt(480, 384, 'the halant ् switches off the inherent a — then the glyphs fuse into one footprint', 12, hin1Cc.tealInk, 'middle', '600'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F2 — the conjunct dozen gallery                                     */
/* ------------------------------------------------------------------ */
const hin1CFig2 = (o: { aria: string }): string => {
  const W = 960, H = 560
  const p: string[] = []
  p.push(hin1CTxt(480, 28, 'the taught dozen: twelve conjuncts with their witness words', 13, hin1Cc.ink, 'middle', '700'))
  const dozen: [string, string, string, string, string][] = [
    ['क्ष', 'क् + ष', 'रक्षा', 'rakshaa', 'protection'],
    ['त्र', 'त् + र', 'पत्र', 'patra', 'letter'],
    ['ज्ञ', 'ज् + ञ', 'ज्ञान', 'gyaan', 'knowledge'],
    ['श्र', 'श् + र', 'श्रम', 'shram', 'labour'],
    ['द्व', 'द् + व', 'द्वार', 'dvaar', 'door'],
    ['स्व', 'स् + व', 'स्वर', 'swar', 'voice'],
    ['स्थ', 'स् + थ', 'स्थान', 'sthaan', 'place'],
    ['स्प', 'स् + प', 'स्पर्श', 'sparsh', 'touch'],
    ['न्द', 'न् + द', 'गन्दा', 'gandaa', 'dirty'],
    ['न्ध', 'न् + ध', 'बन्धन', 'bandhan', 'bond'],
    ['म्प', 'म् + प', 'सम्पूर्ण', 'sampurn', 'complete'],
    ['न्न', 'न् + न', 'अन्न', 'ann', 'grain'],
  ]
  const colX = [20, 252, 484, 716]
  const rowY = [52, 216, 380]
  dozen.forEach((d, i) => {
    const x = colX[i % 4]!, y = rowY[Math.floor(i / 4)]!
    const fill = i % 2 === 0 ? hin1Cc.panel : hin1Cc.panel2
    const stroke = i % 2 === 0 ? hin1Cc.green : hin1Cc.amber
    p.push(hin1CRect(x, y, 228, 148, fill, stroke, 2, 10))
    p.push(hin1CDev(x + 42, y + 80, d[0], 34, hin1Cc.ink))
    p.push(hin1CTxt(x + 90, y + 38, d[1], 12, hin1Cc.tealInk, 'start', '700'))
    p.push(hin1CDev(x + 90, y + 78, d[2], 17, hin1Cc.ink, '600'))
    p.push(hin1CTxt(x + 90, y + 104, d[3], 11.5, hin1Cc.orange, 'start', '700'))
    p.push(hin1CTxt(x + 90, y + 126, d[4], 11, hin1Cc.tealInk, 'start'))
  })
  p.push(hin1CTxt(480, 548, 'each cell: the conjunct, its build, its witness — read the join first, then the word', 12, hin1Cc.tealInk, 'middle', '600'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F3 — the schwa-deletion ladder                                      */
/* ------------------------------------------------------------------ */
const hin1CFig3 = (o: { aria: string }): string => {
  const W = 940, H = 430
  const p: string[] = []
  p.push(hin1CTxt(470, 28, 'the schwa ladder: written akshara fall away in speech', 13, hin1Cc.ink, 'middle', '700'))
  /* main ladder — कमल */
  p.push(hin1CRect(40, 60, 380, 310, hin1Cc.paper, hin1Cc.green, 2.2, 12))
  const bx = [90, 195, 300]
  const glyphs = ['क', 'म', 'ल']
  const sy = ['kə', 'mə', 'lə']
  for (let i = 0; i < 3; i++) {
    p.push(hin1CRect(bx[i]!, 84, 70, 62, hin1Cc.panel, hin1Cc.green, 1.8, 8))
    p.push(hin1CDev(bx[i]! + 35, 124, glyphs[i]!, 28, hin1Cc.ink))
    p.push(hin1CTxt(bx[i]! + 35, 162, sy[i]!, 11.5, hin1Cc.tealInk))
  }
  p.push(hin1CTxt(230, 200, 'WRITTEN — 3 akshara: kə-mə-lə', 12.5, hin1Cc.ink, 'middle', '700'))
  p.push(hin1CArrow(230, 214, 230, 262, hin1Cc.orange, 2.6))
  p.push(hin1CTxt(246, 244, 'the final अ drops', 12, hin1Cc.orange, 'start', '700'))
  p.push(hin1CRect(110, 274, 240, 60, hin1Cc.panel2, hin1Cc.amber, 2, 10))
  p.push(hin1CDev(178, 312, 'कमल', 23, hin1Cc.ink))
  p.push(hin1CTxt(292, 310, '[kəməl]', 13, hin1Cc.orange, 'middle', '700'))
  p.push(hin1CTxt(230, 356, 'SPOKEN — 2 syllables: kə-məl', 12.5, hin1Cc.tealInk, 'middle', '700'))
  /* side rungs — नगर and मित्र */
  p.push(hin1CRect(450, 60, 460, 130, hin1Cc.panel, hin1Cc.teal, 2, 12))
  p.push(hin1CDev(522, 132, 'नगर', 22, hin1Cc.ink))
  p.push(hin1CTxt(578, 100, 'WRITTEN: nə-gə-rə — 3 akshara', 12, hin1Cc.ink, 'start', '600'))
  p.push(hin1CTxt(578, 130, 'SPOKEN: [nəgər] — 2 syllables (nə-gər)', 12.5, hin1Cc.orange, 'start', '700'))
  p.push(hin1CTxt(680, 168, 'the final अ drops', 11.5, hin1Cc.tealInk, 'middle'))
  p.push(hin1CRect(450, 210, 460, 130, hin1Cc.panel2, hin1Cc.teal, 2, 12))
  p.push(hin1CDev(522, 282, 'मित्र', 22, hin1Cc.ink))
  p.push(hin1CTxt(578, 250, 'WRITTEN: mi-tə-rə — 2 akshara', 12, hin1Cc.ink, 'start', '600'))
  p.push(hin1CTxt(578, 280, 'SPOKEN: [mitr] — 1 syllable (mi-tr)', 12.5, hin1Cc.orange, 'start', '700'))
  p.push(hin1CTxt(680, 318, 'the final अ drops again', 11.5, hin1Cc.tealInk, 'middle'))
  p.push(hin1CTxt(470, 412, 'spoken syllables sit below written akshara — the reading craft\u2019s first honesty', 12.5, hin1Cc.tealInk, 'middle', '700'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F4 — the nasalisation trio                                          */
/* ------------------------------------------------------------------ */
const hin1CFig4 = (o: { aria: string }): string => {
  const W = 960, H = 500
  const p: string[] = []
  p.push(hin1CTxt(480, 28, 'the nasalisation trio: three signs above the line', 13, hin1Cc.ink, 'middle', '700'))
  const px = [24, 340, 656]
  const fills = [hin1Cc.panel, hin1Cc.panel2, hin1Cc.paper]
  const strokes = [hin1Cc.green, hin1Cc.amber, hin1Cc.teal]
  const signs = ['ं', 'ँ', 'ः']
  const names = ['ANUSVARA', 'CHANDBINDU', 'VISARGA']
  const sounds = ['the nasal hum folded into the vowel', 'the moon-dot: nasal and vowel together', 'a breathy h after the vowel']
  for (let i = 0; i < 3; i++) {
    const x0 = px[i]!, cx = x0 + 140
    p.push(hin1CRect(x0, 52, 280, 400, fills[i]!, strokes[i]!, 2.2, 12))
    p.push(hin1CDev(cx, 124, signs[i]!, 44, hin1Cc.ink))
    p.push(hin1CTxt(cx, 160, names[i]!, 13, hin1Cc.ink, 'middle', '700'))
    p.push(hin1CTxt(cx, 184, sounds[i]!, 11, hin1Cc.tealInk))
  }
  /* anusvara witnesses */
  const answ = ['हैं — haiṃ, are', 'अंगूर — aṃguur, grapes', 'अंदर — aṃdar, inside', 'किताबें — kitaabeṃ, books']
  answ.forEach((w, i) => {
    p.push(hin1CTxt(164, 236 + i * 36, w, 13.5, hin1Cc.ink, 'middle', '600'))
  })
  p.push(hin1CTxt(164, 396, 'the everyday nasal sign:', 11.5, hin1Cc.tealInk, 'middle', '700'))
  p.push(hin1CTxt(164, 416, 'before consonants and at word-end', 11, hin1Cc.tealInk, 'middle'))
  /* chandrabindu panel: the अ आ उ ऊ vowel line */
  const lineV = ['अ', 'आ', 'उ', 'ऊ']
  lineV.forEach((v, i) => {
    const chipX = 480 - 87 + i * 58
    p.push(hin1CRect(chipX, 208, 48, 34, hin1Cc.sep, hin1Cc.amber, 1.8, 6))
    p.push(hin1CDev(chipX + 24, 232, v, 16, hin1Cc.ink, '600'))
  })
  p.push(hin1CTxt(480, 264, 'ँ rides the अ आ उ ऊ line', 11.5, hin1Cc.amber, 'middle', '700'))
  p.push(hin1CTxt(480, 300, 'मैँ · हूँ · यहाँ', 15, hin1Cc.ink, 'middle', '700'))
  p.push(hin1CTxt(480, 322, 'maiṃ · huṃ · yahāṃ', 11, hin1Cc.tealInk, 'middle'))
  p.push(hin1CTxt(480, 352, 'माँ · आँख · गाँव', 15, hin1Cc.ink, 'middle', '700'))
  p.push(hin1CTxt(480, 374, 'maaṃ · aaṃkh · gaaṃv', 11, hin1Cc.tealInk, 'middle'))
  p.push(hin1CTxt(480, 404, 'modern typing substitutes ं freely —', 11, hin1Cc.amber, 'middle', '700'))
  p.push(hin1CTxt(480, 422, 'ँ after अ आ उ ऊ still reads naturally', 11, hin1Cc.amber, 'middle'))
  /* visarga witnesses */
  const visw = ['दुःख — duḥkh, sorrow', 'पुनः — punaḥ, again']
  visw.forEach((w, i) => {
    p.push(hin1CTxt(796, 236 + i * 36, w, 13.5, hin1Cc.ink, 'middle', '600'))
  })
  p.push(hin1CTxt(796, 396, 'the Sanskrit register:', 11.5, hin1Cc.tealInk, 'middle', '700'))
  p.push(hin1CTxt(796, 416, 'the school census counts अं and अः as vowels', 10.9, hin1Cc.tealInk, 'middle'))
  p.push(hin1CTxt(480, 478, 'the phonemic witness: है hai "is" vs हैं haiṃ "are" — one sign flips the number', 12.5, hin1Cc.orange, 'middle', '700'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S1 — the रक्षा split diagram (solution figure)                      */
/* ------------------------------------------------------------------ */
const hin1CS1 = (o: { aria: string }): string => {
  const W = 620, H = 250
  const p: string[] = []
  p.push(hin1CTxt(310, 30, 'the रक्षा split: two akshara, one conjunct', 13, hin1Cc.ink, 'middle', '700'))
  p.push(hin1CRect(120, 58, 110, 86, hin1Cc.paper, hin1Cc.green, 2.2, 10))
  p.push(hin1CDev(175, 118, 'र', 34, hin1Cc.ink))
  p.push(hin1CTxt(175, 168, 'ra', 11.5, hin1Cc.tealInk))
  p.push(hin1CTxt(255, 116, '+', 20, hin1Cc.amber, 'middle', '700'))
  p.push(hin1CRect(285, 58, 130, 86, hin1Cc.panel, hin1Cc.amber, 2.2, 10))
  p.push(hin1CDev(350, 118, 'क्षा', 30, hin1Cc.ink))
  p.push(hin1CTxt(350, 168, 'kshaa', 11.5, hin1Cc.tealInk))
  p.push(hin1CTxt(350, 190, 'क् + ष + ा — one akshara', 11, hin1Cc.tealInk))
  p.push(hin1CTxt(310, 226, 'रक्षा = र + क्षा = 2 akshara', 13, hin1Cc.orange, 'middle', '700'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S2 — the स्वच्छ akshara-count bars (solution figure)                */
/* ------------------------------------------------------------------ */
const hin1CS2 = (o: { aria: string }): string => {
  const W = 640, H = 250
  const p: string[] = []
  p.push(hin1CTxt(320, 30, 'the स्वच्छ audit: six glyphs, two akshara', 13, hin1Cc.ink, 'middle', '700'))
  p.push(hin1CTxt(150, 80, 'letter-glyphs', 11.5, hin1Cc.tealInk, 'end', '700'))
  p.push(hin1CRect(160, 62, 300, 26, hin1Cc.sep, hin1Cc.amber, 2, 4))
  p.push(hin1CTxt(472, 81, '6', 12.5, hin1Cc.ink, 'start', '700'))
  p.push(hin1CTxt(150, 126, 'akshara', 11.5, hin1Cc.tealInk, 'end', '700'))
  p.push(hin1CRect(160, 108, 100, 26, hin1Cc.panel, hin1Cc.green, 2, 4))
  p.push(hin1CTxt(272, 127, '2', 12.5, hin1Cc.ink, 'start', '700'))
  p.push(hin1CTxt(320, 160, 'one bar unit = one glyph', 11, hin1Cc.tealInk, 'middle'))
  p.push(hin1CRect(160, 178, 110, 46, hin1Cc.paper, hin1Cc.green, 2, 8))
  p.push(hin1CDev(215, 210, 'स्व', 22, hin1Cc.ink))
  p.push(hin1CTxt(288, 208, '+', 16, hin1Cc.amber, 'middle', '700'))
  p.push(hin1CRect(312, 178, 130, 46, hin1Cc.paper, hin1Cc.green, 2, 8))
  p.push(hin1CDev(377, 210, 'च्छ', 22, hin1Cc.ink))
  p.push(hin1CTxt(320, 244, 'स्वच्छ = स्व + च्छ = 2 akshara', 13, hin1Cc.orange, 'middle', '700'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S3 — the nasal build of मैँ (solution figure)                       */
/* ------------------------------------------------------------------ */
const hin1CS3 = (o: { aria: string }): string => {
  const W = 660, H = 230
  const p: string[] = []
  p.push(hin1CTxt(330, 30, 'building मैँ: consonant, matra, moon-dot', 13, hin1Cc.ink, 'middle', '700'))
  p.push(hin1CRect(60, 58, 90, 72, hin1Cc.paper, hin1Cc.green, 2, 8))
  p.push(hin1CDev(105, 106, 'म', 26, hin1Cc.ink))
  p.push(hin1CTxt(105, 152, 'ma', 11, hin1Cc.tealInk))
  p.push(hin1CTxt(162, 104, '+', 16, hin1Cc.amber, 'middle', '700'))
  p.push(hin1CRect(180, 58, 90, 72, hin1Cc.paper, hin1Cc.green, 2, 8))
  p.push(hin1CDev(225, 106, 'ै', 26, hin1Cc.ink))
  p.push(hin1CTxt(225, 152, 'ai — matra of ऐ', 11, hin1Cc.tealInk))
  p.push(hin1CTxt(282, 104, '+', 16, hin1Cc.amber, 'middle', '700'))
  p.push(hin1CRect(300, 58, 90, 72, hin1Cc.panel, hin1Cc.amber, 2, 8))
  p.push(hin1CDev(345, 106, 'ँ', 26, hin1Cc.orange))
  p.push(hin1CTxt(345, 152, 'the moon-dot', 11, hin1Cc.tealInk))
  p.push(hin1CTxt(410, 104, '=', 16, hin1Cc.amber, 'middle', '700'))
  p.push(hin1CDev(478, 112, 'मैँ', 38, hin1Cc.ink))
  p.push(hin1CTxt(478, 152, 'maiṃ — I', 12, hin1Cc.orange, 'middle', '700'))
  p.push(hin1CTxt(330, 200, 'म + ै + ँ = मैँ — one akshara, one nasal sign', 12.5, hin1Cc.tealInk, 'middle', '600'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S4 — two more schwa rungs (solution figure)                         */
/* ------------------------------------------------------------------ */
const hin1CS4 = (o: { aria: string }): string => {
  const W = 660, H = 220
  const p: string[] = []
  p.push(hin1CTxt(330, 30, 'two more rungs: नगर and मित्र', 13, hin1Cc.ink, 'middle', '700'))
  p.push(hin1CDev(120, 90, 'नगर', 22, hin1Cc.ink))
  p.push(hin1CTxt(170, 80, 'nə-gə-rə — 3 akshara written', 12, hin1Cc.tealInk, 'start'))
  p.push(hin1CTxt(170, 102, 'the final अ drops', 11.5, hin1Cc.amber, 'start', '700'))
  p.push(hin1CArrow(450, 84, 492, 84, hin1Cc.orange, 2.4))
  p.push(hin1CTxt(504, 90, '[nəgər] — 2 syllables', 12.5, hin1Cc.orange, 'start', '700'))
  p.push(hin1CLine(60, 122, 600, 122, hin1Cc.faint, 1.4, '5 5'))
  p.push(hin1CDev(120, 176, 'मित्र', 22, hin1Cc.ink))
  p.push(hin1CTxt(170, 166, 'mi-tə-rə — 2 akshara written', 12, hin1Cc.tealInk, 'start'))
  p.push(hin1CTxt(170, 188, 'the final अ drops again', 11.5, hin1Cc.amber, 'start', '700'))
  p.push(hin1CArrow(450, 170, 492, 170, hin1Cc.orange, 2.4))
  p.push(hin1CTxt(504, 176, '[mitr] — 1 syllable', 12.5, hin1Cc.orange, 'start', '700'))
  p.push(hin1CTxt(330, 212, 'the final अ drops in speech — the spoken census shrinks', 12, hin1Cc.tealInk, 'middle', '600'))
  return hin1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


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

export const lessonHin101: Lesson = {
  id: 'hin-vowels-and-their-matras',
  number: '1.1',
  title: 'The Vowels and Their Matras',
  concepts: [
    'Devanagari akshara',
    'the inherent vowel अ',
    'the ten working vowels',
    'the ten matra signs',
    'the school census of 13',
    'the pre-posed ि',
    'long\u2013short minimal pairs',
    'the akshara census',
  ],
  objectives: [
    'name the ten working vowels of Hindi in varnamala order with their IAST forms',
    'attach each of the ten matra signs to a host consonant and read the result aloud',
    'state why ऋ is marginal and why the school register counts 13 vowels',
    'read the pre-posed ि correctly in real words despite its reversed written position',
    'count the akshara of a short word and defend the count against the letter count',
    'distinguish five minimal pairs where vowel length alone flips the meaning',
  ],
  sources: ['hin-ch01-ground'],
  prerequisites: [],
  blocks: [
    { kind: 'para', text: 'Every script makes the learner a promise. The English alphabet promises twenty-six letters and then breaks the promise immediately — the same letter c names two different sounds in cat and city, the same sound family hides behind different letters, and nothing in the spelling tells you where the emphasis falls. Devanagari makes a different promise, and this chapter\u2019s work is to hold it to that promise: one written unit names one sound-unit, and once you own the unit and its signs, you can read any word the script hands you. The written unit is the akshara, and the vowels — with their attached signs, the matras — are the first half of the machinery.' },
    { kind: 'para', text: 'Begin with the word itself. Devanagari is the script\u2019s own name for itself: deva (divine) plus nagari (of the city), the script of the cities of the north, descended over two thousand years from the Brahmi family of scripts and perfected for the Sanskrit of the pandits before it was put to the everyday work of Hindi. The name is grand, but the machine underneath is businesslike. Every akshara is built from two parts: a consonant skeleton and one vowel sound. The skeleton of क is the letter k; the vowel that rides with it by default is the short अ (a). So the bare letter क is not just "k" — it is "ka". This built-in vowel is called the inherent vowel, and it is the single most important idea on the first page of this book.' },
    { kind: 'callout', tone: 'definition', title: 'The akshara and the inherent vowel', text: 'An akshara is one written syllable-unit: a consonant (or a standalone vowel) plus one vowel sound. A bare Devanagari consonant carries an inherent vowel — the short अ — so क is read "ka" with no sign attached. A matra (मात्रा) is the attached vowel sign that replaces the inherent vowel: क + ा = का "kaa". A script that works this way is an abugida (also called an alphasyllabary): an alphabet of consonants that come with their vowels pre-attached, plus signs to change the vowel.' },
    { kind: 'para', text: 'Hold the three states of a consonant in one picture. State one: bare क, read "ka", the inherent vowel doing invisible work. State two: क + the matra ा, read "kaa" — the matra has replaced the inherent अ, not added to it. State three: क + the halant sign ्, read a bare "k" with no vowel at all — the halant is the off-switch, and it becomes the hero of lesson 1.3 when it starts joining consonants into conjuncts. The anatomy is worth internalising now because every reading rule in this book is a variation on these three states.' },
    { kind: 'figure', caption: 'The akshara\u2019s anatomy: the inherent vowel, the matra that replaces it, and the halant that removes it.', svg: hin1AFig1('Diagram showing a bare Devanagari consonant ka with its built-in vowel, the same consonant with the aa matra attached, and the halant form with no vowel') },
    { kind: 'heading', text: 'The Ten Working Vowels' },
    { kind: 'para', text: 'Hindi\u2019s working vowel inventory is a clean, symmetric ten: अ a, आ aa, इ i, ई ii, उ u, ऊ uu, ए e, ऐ ai, ओ o, औ au. Grammars of Hindi count the system exactly this way — five short-long pairs where the pairs exist (a/aa, i/ii, u/uu) and two mid-height pairs where the "long" member is a different quality of sound (e/ai, o/au). Learn them in varnamala order, as one chant: the order is fixed tradition, every Hindi dictionary and every classroom sorts by it, and the chant itself is the cheapest memory device you will ever own. Say it five times and you own the vowel rail.' },
    { kind: 'para', text: 'Two vowels need honest footnotes. First, ऋ (ṛ): it sits in the traditional chart between ऊ and ए, its matra ृ hangs below the consonant (कृ), and it survives in Hindi almost entirely inside tatsama words — the Sanskrit register — like ऋषि (ṛṣi, a seer) and कृपा (kṛpaa, grace). It is real, it is countable, but it is marginal: a working Hindi sentence can go days without one. Second, ए and ऐ (and their partners ओ and औ): in the Sanskrit tradition these are long vowels, but in modern spoken Hindi the length difference has blurred into a quality difference — ऐ drifted toward the "a" of English "cat" for many speakers. For reading purposes nothing changes: the script spells the distinction faithfully, and the matras े and ै are visually distinct.' },
    { kind: 'table', caption: 'Table 1 — The vowel rail in varnamala order: glyph, IAST, matra sign, and a common word that carries it.', head: ['Vowel', 'IAST', 'Matra', 'Word', 'Meaning'], rows: [
      ['अ', 'a', '(inherent — no sign)', 'अच्छा', 'good'],
      ['आ', 'aa', 'ा', 'आम', 'mango'],
      ['इ', 'i', 'ि', 'इमली', 'tamarind'],
      ['ई', 'ii', 'ी', 'ईख', 'sugarcane'],
      ['उ', 'u', 'ु', 'उल्लू', 'owl'],
      ['ऊ', 'uu', 'ू', 'ऊन', 'wool'],
      ['ए', 'e', 'े', 'एक', 'one'],
      ['ऐ', 'ai', 'ै', 'ऐसा', 'such'],
      ['ओ', 'o', 'ो', 'ओस', 'dew'],
      ['औ', 'au', 'ौ', 'और', 'and'],
    ] },
    { kind: 'para', text: 'Notice the fifth column of the table: every vowel has found a home in a common word. This is deliberate — a vowel learned in isolation is a shape; a vowel learned inside आम or ऊन is a sound you have already pronounced. The reading weeks of lesson 1.4 will keep this habit: no new sign is drilled without a word that carries it.' },
    { kind: 'para', text: 'Say the rail aloud once, and say it honestly — that is, with the length difference exaggerated until you can hear it. The short अ is the relaxed "u" of English "but" said quickly and centrally; the long आ is the open "a" you say for the doctor, held roughly twice as long. The short इ is the tight "i" of "bit"; the long ई is the eager "ee" of "seen", and so held. The short उ is the rounded "u" of "put"; the long ऊ is the deep "oo" of "moon". The mid pair ए/ऐ moves from the "e" of "say" (without the glide) to the open "a" of "cat" for most modern speakers; ओ/औ moves from the "o" of "go" to a rounded "aw". Nothing here is exotic — every one of the ten is a sound English already owns — but the PAIRS are what Hindi owns and English lacks, and the pairs are where the meaning lives.' },
    { kind: 'para', text: 'A practical note on the mouth: Hindi vowels are pure — they do not glide. English speakers turn the long ई into "ee-yuh" out of habit; resist the glide, hold the vowel steady, and the akshara boundary stays crisp. The same discipline protects the matra system on paper: a crisp vowel per akshara is exactly what the script spells. Learners who glide early tend to insert an extra vowel sound when reading later — the famous "ki-yaa" for किया — and the cure is the same steady-hold drill from the first week.' },
    { kind: 'heading', text: 'The School Census of Thirteen' },
    { kind: 'para', text: 'Walk into any Indian classroom and the chart on the wall counts 13 vowels, not ten or eleven. The school register counts: the ten working vowels, the marginal ऋ, and two more entries — अं (am, the nasalised a written with the anusvara sign) and अः (ah, the visarga-bearing breath sound). Both are honest residents of the chart: अं behaves like a vowel in word-building and अः closes classical words, but neither has a matra of its own — they are vowel-plus-sign packages treated as letters. So the two counting registers live side by side and both are correct: the grammar counts the ten (plus marginal ऋ), the school counts the 13. When an exam question asks for "the vowels of the Hindi varnamala", it means the school\u2019s 13; when a phonetics question asks for "the vowel system of Hindi", it means the working ten.' },
    { kind: 'formula', name: 'The vowel census, both registers', latex: '\\text{grammar register: } 10 \\text{ working vowels} \\quad \\text{school register: } 10 + 1 + 2 = 13', note: 'The school\u2019s 13 = the 10 working vowels + the marginal ऋ + the two sign-packages अं and अः. Both counts are correct in their own register; exams name which register they mean.' },
    { kind: 'figure', caption: 'The vowel rail: the ten working vowels with their matras, the marginal ऋ, and the two school extras that lift the census to 13.', svg: hin1AFig2('The Devanagari vowel chart showing ten vowels with their matra attachment positions, the marginal vowel Ri, and the two school extras Anusvara and Visarga') },
    { kind: 'heading', text: 'The Matra System' },
    { kind: 'para', text: 'A matra is the attached sign that carries a vowel into a consonant\u2019s akshara. Ten of the chart\u2019s vowels have matras (आ through औ); अ has none because it is already built into every bare consonant; अं and अः are their own signs. The system\u2019s beauty is its regularity: the matra does not care which consonant it rides. क + ा = का, म + ा = मा, ग + ा = गा — one sign, every host, the same sound. This is the promise the English alphabet never makes, and it is why a Hindi learner can decode a word never seen before while an English learner must guess.' },
    { kind: 'para', text: 'The attachment geometry has four positions, and the rail of Figure 2 priced them: the sign ा extends to the right of its host; ु, ू and ृ hang below; े, ै, ो and ौ ride above; and ि — the short-i matra — is the rebel. It is written BEFORE the consonant it phonetically follows, so कि is spoken "k-i" but written with the ि to the left of the क. Every other matra in the system follows its host; only ि faces left. The quirk is six centuries old and completely stable — modern fonts, handwriting, street signage and exam papers all write कि the same way. You do not fight this; you simply learn it once, loudly, and the eye accepts it forever.' },
    { kind: 'callout', tone: 'warn', title: 'The ि trap', text: 'The short-i matra ि attaches visually BEFORE its consonant: कि is written ि-then-क but spoken k-then-i. Beginners who transliterate letter-by-letter from left to right produce "ik" — exactly backwards. Read akshara-by-akshara, not glyph-by-glyph: spot the host consonant under the ि, speak the host first, then the vowel.' },
    { kind: 'figure', caption: 'The pre-posed matra: what you say (k then i) versus what you write (ि then क) — the script\u2019s only left-facing sign.', svg: hin1AFig4('The short-i matra is written before the consonant it follows: the speech order k then i versus the written order i sign then ka') },
    { kind: 'heading', text: 'The Word Hangs from Its Line' },
    { kind: 'para', text: 'One more visual fact belongs with the matras, because it changes how the eye reads: the shirorekha. Every Devanagari word is drawn with a horizontal headline connecting the tops of its akshara, so a word hangs from its line the way laundry hangs from a wire — the metaphor the language-learning world loves. The headline is not decoration; it is the word\u2019s boundary marker. Where the line breaks, the word ends. A reader who trusts the line can segment a Hindi sentence into words faster than a reader of Latin script, because the segmentation is drawn for them. Notice what the line does to the matras: े, ै, ो, ौ and ि all hang FROM the line (or hook into it), while ा extends along it and ु, ू, ृ dangle below — the geometry of Figure 2 is visible in every printed word once you know to look.' },
    { kind: 'para', text: 'The headline also explains a beginner\u2019s commonest mis-reading: treating every vertical stroke as a new letter. Because the line connects the word, the eye must drop below it to find where one akshara ends and the next begins — the akshara, not the stroke, is the unit. Practice on a real word: किताब is one hanging unit of three akshara; the strokes inside it are the spine of क, the hook of ि, the spine of त, the bar of ा and the spine of ब — five marks, one line, three sound-units. The census skill you drilled above is exactly this: count what hangs under the line, sound by sound.' },
    { kind: 'example', title: 'Segment the phrase किताब पर (kitaab par, "on the book") using the headline', steps: [
      'Look for the headline breaks: the phrase hangs as two units — किताब, then पर.',
      'Take the first unit and count what hangs below the line: कि (the ि hooks left into the host), ता (the bar rides along), ब (bare) — 3 akshara.',
      'Now, the second unit: प and र both bare — 2 akshara.',
      'Check against the speech: "kitaab par" — five vowel-sound units, matching the two hanging words.',
      'Now, the transfer: the same segmentation works on any phrase the street hands you — the headline breaks, then the census.',
      'Hence the headline segments the phrase for you; the akshara census does the rest.',
    ], answer: 'किताब (3 akshara) + पर (2 akshara); the shirorekha marks the word boundaries.' },
    { kind: 'para', text: 'The full power of the system shows in the chart row. Take one consonant — क — and walk it through every vowel: क, का, कि, की, कु, कू, कृ, के, कै, को, कौ, कं. Twelve forms, one row, the entire vowel system priced in a single glance. Swap the consonant for म or ग and the row repeats with the same shapes. This row is the matra system\u2019s fingerprint, and it is the daily drill of every Hindi classroom\u2019s first month for a reason: it forces the eye to see the matra as the variable and the consonant as the constant.' },
    { kind: 'figure', caption: 'The chart row: the consonant क walked through all twelve of its akshara forms — the matra system in one line.', svg: hin1AFig5('The twelve forms of the consonant ka from bare to nasalised, showing the matra system as one regular row') },
    { kind: 'heading', text: 'Length Is Meaning' },
    { kind: 'para', text: 'A summary of the geometry before the next section — the four positions and their signs, priced in one table. This is the matra system\u2019s whole geography, and it is worth having on one card: two signs extend right (the long aa and the long ii), three hang below (the two rounded vowels and the marginal ऋ\u2019s ृ), four ride above (the two mid-height pairs), and one faces left (the short i). The bare consonant\u2019s inherent a makes the fifth position — the default that needs no sign at all. Ten signs, four positions, one default: the entire vowel machinery of the script.' },
    { kind: 'table', caption: 'Table 2 — The matra geography: position, signs, and the reading habit each demands.', head: ['Position', 'Signs', 'Vowels carried', 'Reading habit'], rows: [
      ['right of the host', 'ा ी', 'आ aa, ई ii', 'read left to right as usual'],
      ['below the host', 'ु ू ृ', 'उ u, ऊ uu, ऋ ṛ', 'drop the eye below the line'],
      ['above the host', 'े ै ो ौ', 'ए e, ऐ ai, ओ o, औ au', 'look above the line, then read'],
      ['before the host', 'ि', 'इ i', 'find the host UNDER the sign first'],
      ['no sign (inherent)', '—', 'अ a', 'the bare consonant already says it'],
    ] },
    { kind: 'para', text: 'Why does the long\u2013short difference deserve its own section? Because in Hindi it is phonemic: vowel length alone can flip a word\u2019s meaning, the way voicing flips "tie" into "die" in English. The five pairs below are the classic demonstrations, and every one of them is a real, common word pair. मल is dirt; माल is goods (the plural noun of the marketplace). दिन is day; दीन is meek or wretched. पुल is a bridge; पूल is a pond. मेल is a fair or a union; मैल is dirt again — a different register of it. ओस is dew; औस is a dose of medicine. Say each pair aloud with the length exaggerated: the pair teaches the vowel better than any chart.' },
    { kind: 'list', items: [
      'मल mal "dirt" versus माल maal "goods" — the a/aa flip',
      'दिन din "day" versus दीन diin "meek" — the i/ii flip',
      'पुल pul "bridge" versus पूल puul "pond" — the u/uu flip',
      'मेल mel "fair" versus मैल mail "dirt" — the e/ai flip',
      'ओस os "dew" versus औस aus "dose" — the o/au flip',
    ] },
    { kind: 'figure', caption: 'The minimal-pair ladder: five real word pairs where nothing changes but vowel length — and the meaning flips.', svg: hin1AFig3('Five minimal pairs of Hindi words showing that vowel length alone changes meaning, from mal and maal to os and aus') },
    { kind: 'para', text: 'The ladder\u2019s lesson for the writer is as sharp as for the reader: writing ा where ि belongs does not produce a slightly-off word — it produces a different word. The matras are not decoration; they are the difference between dirt and goods, between a bridge and a pond. This is why the reading weeks of lesson 1.4 drill length contrasts with real pairs instead of isolated syllables: the ear must learn that the difference is worth hearing, because the language treats it as worth meaning.' },
    { kind: 'heading', text: 'Counting Akshara' },
    { kind: 'para', text: 'One more skill before the exercises, and it is the skill exams actually test: counting the akshara of a word. The rule is mechanical once the machinery is yours. Every akshara is one vowel-sound unit: a standalone vowel is its own akshara (the आ of आम); a consonant with its inherent vowel is one akshara (the म); a consonant plus a matra is one akshara (कि); a conjunct will later count as one akshara however many consonants it packs (lesson 1.3). Count sounds, not glyphs: किताब is कि + ता + ब = 3 akshara even though a naive eye sees five separate marks. The word\u2019s written form and its spoken form agree here — that agreement is the script\u2019s promise kept.' },
    { kind: 'derivation', title: 'The akshara census of किताब (kitaab, "book")', statement: 'Count the akshara of किताब sound-by-sound and show why the count is 3.', steps: [
      { label: 'Split by vowel sounds', explanation: 'The word is spoken ki-taab: two syllables, but akshara count differently — every vowel-sound unit is its own akshara, and a bare final consonant keeps its unit.' },
      { label: 'First unit', explanation: 'क + ि = कि — the pre-posed matra makes the host consonant carry i instead of inherent a. One akshara.' },
      { label: 'Second unit', explanation: 'त + ा = ता — the aa matra extends right. One akshara.' },
      { label: 'Third unit', explanation: 'ब with no sign — the inherent अ rides. One akshara (and lesson 1.3\u2019s schwa rule will drop it in speech).' },
      { label: 'Total', explanation: '3 akshara: कि ता ब. The glyph count (क ् ि त ा ब) counts six marks; the sound count is three. Count sounds.' },
    ], result: 'किताब = 3 akshara (कि + ता + ब) — the script\u2019s sound-at-a-time promise kept.' },
    { kind: 'example', title: 'Read कमल (kamal, "lotus") aloud, akshara by akshara', steps: [
      'Spot the three hosts: क, म, ल — all bare, no matras anywhere.',
      'Each bare consonant carries its inherent अ: "ka", "ma", "la".',
      'Say them in order with even weight: ka-ma-la.',
      'Apply the spoken register\u2019s habit (the full rule rides in lesson 1.3): the final inherent a softens, giving "ka-mal".',
      'Hence कमल reads "kamal" — three written akshara, two spoken syllables; both counts are honest in their own register.',
    ], answer: 'कमल = क म ल, read ka-ma-la (spoken "kamal"); 3 akshara.' },
    { kind: 'callout', tone: 'historical', title: 'Where the script came from', text: 'Devanagari descends from the Brahmi family of ancient Indian scripts through the Gupta script, with its modern shape settled roughly a thousand years ago for Sanskrit manuscripts. The name itself — deva (divine) + nagari (city script) — first appears in texts a few centuries back. The two horizontal features every learner must respect, the shirorekha (the headline that connects letters into words) and the matra system, are the script\u2019s oldest design decisions: the headline is why Hindi words look like laundry lines, and the matra system is why the same ten signs serve every consonant in the alphabet.' },
    { kind: 'callout', tone: 'historical', title: 'A word about IAST', text: 'The roman forms this book prints beside every glyph (a, aa, i, ii, u, uu, e, ai, o, au) belong to the International Alphabet of Sanskrit Transliteration, the scholarly standard settled in the nineteenth century and used by every serious Hindi grammar since — including the one this book\u2019s planning pass read first. IAST\u2019s genius is honesty: it marks every vowel sound the script spells, including the final schwa that speech will later delete (lesson 1.3\u2019s ladder). For the first reading weeks it is the training wheels; the full bridge comes in lesson 1.4.' },
    { kind: 'callout', tone: 'insight', title: 'Why this is the learner\u2019s luck', text: 'The book\u2019s subtitle calls Devanagari the learner\u2019s luck, and the argument is in this lesson\u2019s machinery. Learn ten vowels, ten matras, one inherent-vowel rule and one halant rule, and you can pronounce any Hindi word ever written — no spelling bees, no sight-word memorisation of pronunciation, no silent letters. English spelling needs years to internalise because letter-sound mapping is a guess; Devanagari spelling needs weeks because letter-sound mapping is a rule. The first reading weeks of lesson 1.4 exist to convert that luck into fluency.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'CUET(UG) 2026 tests Hindi as a language paper built from reading comprehension (factual, literary and narrative passages), literary aptitude and vocabulary — 50 questions, 60 minutes, +5 for a correct answer and −1 for a wrong one, per the official NTA bulletin. Every question of that paper assumes the decoding base this chapter builds. The CBSE boards\u2019 Hindi papers (Hindi Aadhaar, code 302, classes 11\u201312) open their comprehension sections — the खंड-क अपठित बोध worth 18 marks of the 80-mark paper — with unseen passages that reward exactly this akshara-level fluency. The matra census and the school\u2019s 13-vowel chart are direct grammar-question material in the class 6\u20138 register that feeds these papers.' },
    { kind: 'heading', text: 'The Doorway Ahead' },
    { kind: 'para', text: 'The vowels and their matras are half the akshara machinery. The other half is the consonant wall: five stations of the tongue, five manners of closure, twenty-five stop consonants arranged in the vargas — the grid that lesson 1.2 lays out in full. The vowel rail you now own is what will ride that wall: every consonant of the next lesson is waiting for exactly these matras. Read the rail once more before you go — अ आ इ ई उ ऊ ए ऐ ओ औ — and keep the chant running while the vargas arrive.' },
    { kind: 'para', text: 'And a closing habit worth forming this week: read one line of real Hindi print every day — a headline, a shop sign, a bus board — and count its akshara honestly, headline to headline. The census skill is not an exam trick; it is how the reading weeks of lesson 1.4 will measure your progress. Five words a day, five counts a day, and by the time the conjuncts of lesson 1.3 arrive the akshara will be a reflex — the script\u2019s promise, kept by your own habit.', },
    { kind: 'terms', items: [
      { term: 'akshara (अक्षर)', def: 'One written syllable-unit of Devanagari: a consonant plus one vowel sound, or a standalone vowel. The script\u2019s working unit — count akshara, not glyphs.' },
      { term: 'inherent vowel', def: 'The short अ (a) built into every bare Devanagari consonant: क is read "ka" with no sign attached. Replaced by any matra, removed by the halant.' },
      { term: 'matra (मात्रा)', def: 'The attached vowel sign that changes a consonant\u2019s vowel: ten signs (ा ि ी ु ू ृ े ै ो ौ), one per vowel except the inherent अ. Regular across every host consonant.' },
      { term: 'abugida', def: 'A writing system (also called an alphasyllabary) where consonants carry a built-in vowel and signs change that vowel — Devanagari\u2019s family. Contrast a true alphabet, where consonant letters are vowel-less by default.' },
      { term: 'varnamala (वर्णमाला)', def: 'The "garland of letters" — the Hindi alphabet as the school charts it: 13 vowels + 33 consonants = 46 letters in the counting register of the classroom wall.' },
      { term: 'phonemic', def: 'Carrying meaning: a sound difference is phonemic when flipping it flips a word\u2019s meaning. Hindi\u2019s vowel length is phonemic — मल "dirt" versus माल "goods".' },
      { term: 'shirorekha (शिरोरेखा)', def: 'The horizontal headline that joins the akshara of a word into a single hanging line — the "clothesline" every Devanagari word is hung from.' },
      { term: 'IAST', def: 'The International Alphabet of Sanskrit Transliteration — the scholarly romanisation (a, aa, i, ii, u, uu, e, ai, o, au for this chapter) used throughout this book beside every glyph. Full bridge in lesson 1.4.' },
    ] },
    { kind: 'quiz', title: 'The Vowel-Rail Check', items: [
      {
        q: 'How many vowels does the school varnamala chart count?',
        options: ['9', '11', '13', '33', '46'],
        answer: 2,
        explain: 'The school register counts 13: the 10 working vowels + the marginal ऋ + the two sign-packages अं and अः. The 11 distractor is the common grammar count (10 working + ऋ); 9 invents a smaller chart; 33 is the consonant census; 46 is the whole varnamala (13 vowels + 33 consonants).',
      },
      {
        q: 'Which matra turns क into की?',
        options: ['ी', 'ा', 'ि', 'ु', 'ू'],
        answer: 0,
        explain: 'The matra of ई (ii) is ी — the right-extending long-ii sign: क + ी = की. The ा distractor gives का (aa); the ि distractor gives कि (i, and written before its host); ु and ू hang below for उ and ऊ, never above or to the right as ी does.',
      },
      {
        q: 'Which matra is written BEFORE the consonant it follows in speech?',
        options: ['ि', 'ा', 'ु', 'े', 'ौ'],
        answer: 0,
        explain: 'The short-i matra ि is the script\u2019s only left-facing sign: कि is spoken k-then-i but written ि-then-क. ा extends right after its host; ु hangs below; े rides above; ौ rides above with its loop — all four follow their host, none faces left.',
      },
      {
        q: 'How many akshara does किताब (kitaab) contain?',
        options: ['2', '3', '4', '5', '6'],
        answer: 1,
        explain: 'कि + ता + ब = 3 akshara: the pre-posed ि lives inside its host कि, the ा extends ता, and the bare ब carries its inherent vowel. The 5 and 6 distractors count separate glyph marks instead of sound-units; the 2 distractor counts spoken syllables (ki-taab) — which the schwa rule of lesson 1.3 will explain, but akshara count 3.',
      },
      {
        q: 'What vowel does a bare Devanagari consonant carry with no sign attached?',
        options: ['ि (i)', 'आ (aa)', 'अ (a)', 'ू (uu)', 'ं (nasal)'],
        answer: 2,
        explain: 'The inherent vowel is the short अ: bare क is read "ka". आ requires the ा matra (का); ि gives कि; ू gives कू; and ं is not a vowel at all — it is the anusvara nasal sign, lesson 1.3\u2019s tenant.',
      },
    ] },
    { kind: 'exercises', title: 'The Rail and the Census', sets: [
      { level: 'L1', questions: [
        {
          q: 'Count the vowels of the school varnamala and give the chant in order.',
          solution: [
            'Split the census the way the school chart does: the 10 working vowels first.',
            'Add the marginal ऋ, then the two sign-packages अं and अः.',
            'So, the count is 10 + 1 + 2 = 13.',
            'Now, the chant in order: अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः.',
            'Check the fixed order against Table 1: the rail runs a aa i ii u uu (with ऋ inserted after uu) then e ai o au, closing with the two extras.',
            'Hence the school census is 13 vowels in that fixed varnamala order.',
          ],
          answer: '13 vowels: अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः.',
        },
        {
          q: 'Which matra must you attach to क to write कू, and where does the sign sit?',
          solution: [
            'Identify the target vowel: कू carries the long uu.',
            'Take the vowel rail: uu\u2019s matra is ू.',
            'Check the attachment geometry: ू is a below-hanging sign, and the eye must drop below the headline to find it.',
            'Now, the contrast worth naming: ी extends right, े rides above — only the rounded pair and ऋ\u2019s ृ hang below.',
            'Hence क + ू = कू, the sign riding below the consonant.',
          ],
          answer: 'ू (the long-uu matra), attached below the consonant.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Count the akshara of आम (aam, "mango") and justify each unit.',
          solution: [
            'Split by vowel-sound units: the word is spoken aa-m.',
            'Take the first unit: आ is a standalone vowel — its own akshara.',
            'Now, the second unit: bare म carries its inherent अ.',
            'Check the total: 2 akshara, and the figure below lays the two units out.',
            'Hence आम = आ + म = 2 akshara.',
          ],
          answer: '2 akshara (आ + म).',
          figures: [{ caption: 'The two akshara of आम: the standalone vowel, then the bare consonant.', svg: hin1ASol1('The word aam shown as two akshara units, the standalone vowel Aa and the bare consonant Ma') }],
        },
        {
          q: 'Name the four attachment positions of the matra system with one sign for each.',
          solution: [
            'Split the geometry into the four positions the rail prices.',
            'Right-extending: ा (का).',
            'Below-hanging: ु, ू and ृ (कु, कू, कृ).',
            'Above-riding: े, ै, ो, औ\u2019s ौ (के, कै, को, कौ).',
            'Now, the rebel: ि is pre-posed — written BEFORE its host (कि).',
            'Hence four positions: right, below, above, and the one pre-posed sign.',
          ],
          answer: 'Right (ा), below (ु ू ृ), above (े ै ो ौ), pre-posed (ि).',
        },
        {
          q: 'Read the word कि and explain why a naive left-to-right reading gives exactly the wrong order.',
          solution: [
            'Split the akshara into speech order and write order.',
            'Take the speech order: the host क first, the vowel i second — "ki".',
            'Now, the write order: the ि sign is drawn left of the host, so glyph order runs ि then क.',
            'Check the trap: a glyph-by-glyph reader produces "ik" — backwards.',
            'Hence read akshara-by-akshara (host under the sign first), and कि is "ki".',
          ],
          answer: 'कि is spoken "ki"; the ि is written before its host, so glyph-order reading gives the backwards "ik".',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'State which five vowel pairs the minimal-pair ladder demonstrates, and why the word "phonemic" applies.',
          solution: [
            'Split the ladder into its five rows: मल/माल, दिन/दीन, पुल/पूल, मेल/मैल, ओस/औस.',
            'Take the vowel pairs each row carries: a/aa, i/ii, u/uu, e/ai, o/au.',
            'Now, the claim to defend: in each row the ONLY change is vowel length (or the paired mid-vowel quality).',
            'Check the meanings: dirt/goods, day/meek, bridge/pond, fair/dirt, dew/dose — every flip is real.',
            'Hence the difference is phonemic: length alone flips meaning, exactly as voicing flips tie into die in English.',
          ],
          answer: 'The pairs a/aa, i/ii, u/uu, e/ai, o/au — length flips meaning, so it is phonemic.',
        },
        {
          q: 'Explain why ऋ is called marginal, and name the register where it survives.',
          solution: [
            'Split the claim: marginal means real but rare in everyday print.',
            'Take the frequency evidence: ऋ appears almost only in tatsama (Sanskrit-register) words.',
            'Now, the witnesses: ऋषि (ṛṣi, seer) and कृपा (kṛpaa, grace) — the क carries the below-hanging ृ.',
            'So, the working ten vowels carry ordinary prose without ऋ, but the school chart still counts it.',
            'Hence ऋ is marginal: counted, real, and living in the tatsama register.',
          ],
          answer: 'ऋ is marginal — counted in the school census but rare outside tatsama words like ऋषि and कृपा.',
        },
        {
          q: 'Build the chart row of म the way Figure 4 builds क\u2019s, and count the forms.',
          solution: [
            'Split the task: the row is one bare consonant + one form per vowel + the nasalised form.',
            'Take the machinery: म मा मि मी मु मू मृ मे मै मो मौ मं.',
            'Now, the count: 1 bare + 10 matra forms + 1 nasalised = 12.',
            'Check the regularity claim: every shape matches क\u2019s row with म substituted — the matras are host-blind.',
            'Hence म\u2019s row has 12 forms, identical machinery to क\u2019s.',
          ],
          answer: 'म मा मि मी मु मू मृ मे मै मो मौ मं — 12 forms.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Count the akshara of इमली (imli, "tamarind") and lay out each unit.',
          solution: [
            'Split by vowel-sound units, checking the pre-posed ि first.',
            'Take the first unit: इ is a standalone vowel — its own akshara.',
            'Now, the second: bare म with its inherent अ.',
            'The third: ल + ी = ली, the right-extending long-ii sign.',
            'So, the count is 3: इ + म + ली — and the figure lays it out.',
            'Hence इमली = 3 akshara.',
          ],
          answer: '3 akshara (इ + म + ली).',
          figures: [{ caption: 'The three akshara of इमली: the standalone vowel, the bare consonant, the consonant-plus-matra.', svg: hin1ASol2('The word imli shown as three akshara units: the vowel I, the consonant Ma, and Li with its matra') }],
        },
        {
          q: 'A shopkeeper writes माल but his apprentice writes मल. Explain in one paragraph what the customer will understand, and why.',
          solution: [
            'Split the two spellings by their vowel lengths.',
            'Take माल (maal): the long aa — this is the marketplace word for "goods".',
            'Now, मल (mal): the short a — this is "dirt".',
            'So, the customer reads either "goods for sale" or "dirt", depending on one matra.',
            'Check the principle: length is phonemic — the matra is the meaning, not decoration.',
            'Hence the apprentice\u2019s missing ा changes the sign from an inventory to an insult.',
          ],
          answer: 'माल reads "goods"; मल reads "dirt" — one matra flips the meaning, because vowel length is phonemic.',
        },
        {
          q: 'Reconstruct the school census decomposition 13 = 10 + 1 + 2 and defend each addend.',
          solution: [
            'Split the 13 into the three registers the school chart stacks.',
            'Take the 10: the working vowel system a aa i ii u uu e ai o au — the grammar\u2019s count.',
            'Now, the 1: ऋ, the marginal vowel that lives in the tatsama register.',
            'The 2: अं (a + anusvara) and अः (a + visarga), sign-packages the chart counts as letters.',
            'Check the sum: 10 + 1 + 2 = 13, the classroom wall\u2019s census.',
            'Hence 13 = 10 + 1 + 2, with every addend honestly named.',
          ],
          answer: '13 = 10 working + 1 marginal (ऋ) + 2 sign-packages (अं, अः).',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Write the case for vowel length as meaning: use the माल/मल pair as your witness and bring in one more pair from the ladder.',
          solution: [
            'Split the argument into claim, mechanism and evidence.',
            'State the claim: in Hindi, vowel length is phonemic — a sound difference that alone changes a word\u2019s meaning.',
            'Take the mechanism: the matra system writes length explicitly (ा versus no sign), so the script spells meaning.',
            'Now, the first witness: माल (maal, goods) versus मल (mal, dirt) — one matra, two worlds.',
            'The second witness: पूल (puul, pond) versus पुल (pul, bridge) — the same flip on the u rail.',
            'Now, the generalisation: every row of the ladder (the a/aa, i/ii, u/uu, e/ai, o/au pairs) shows the same one-matra flip on a real word pair.',
            'So, a reader who ignores length does not read carelessly; they read wrongly.',
            'Hence length is meaning in Hindi, and the matras carry that meaning visibly.',
          ],
          answer: 'Length is phonemic: माल/मल and पूल/पुल show one matra flipping real meanings.',
          figures: [{ caption: 'The pair ladder read honestly: the meaning flips where the bar lengthens.', svg: hin1ASol3('Reading a minimal pair: the short-a word mal means dirt and the long-aa word maal means goods, with the flip arrow between') }],
        },
        {
          q: 'Explain the attachment geometry to a friend who has only seen the English alphabet, and pre-empt their one inevitable confusion (the ि).',
          solution: [
            'Split the explanation into the default state and the signs.',
            'Take the default: every bare consonant already says "C + a" — that is the inherent vowel, which English letters never do.',
            'Now, the signs: ten matras replace that vowel; four positions host them (right, below, above, pre-posed).',
            'The regularity claim: the same sign attaches to every consonant identically — का, मा, गा are the same machine.',
            'The pre-emption: only ि faces left; warn the friend that कि is written ि-first but spoken k-first.',
            'Hence the summary: one inherent vowel, ten signs, four positions, one rebel — and the rebel is learned once.',
          ],
          answer: 'Bare consonants carry an inherent a; ten matras replace it from four positions; only ि is written before its host.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compare Devanagari\u2019s akshara promise with English letter-sound mapping as a system design, and defend the claim that the first is learnable in weeks while the second needs years.',
          solution: [
            'Split the comparison into mapping, transparency and load.',
            'Take the mapping: Devanagari maps one akshara to one sound-unit (a rule); English maps letters to sounds by pattern and exception (a guess).',
            'Now, transparency: the akshara\u2019s anatomy (inherent vowel + matra + halant) is visible in the glyph itself; English hides stress and vowel quality in nothing at all.',
            'The load: Hindi needs 10 vowels + 10 matras + 1 inherent rule + 1 halant rule for full vowel coverage; English needs hundreds of grapheme-phoneme correspondences.',
            'Now, the decoder\u2019s test: hand each reader a word they have never seen — the Hindi reader sounds it out akshara by akshara; the English reader guesses from neighbors (consider "ough").',
            'So, the learning curve: the Hindi reader decodes unseen words by rule (the reading weeks suffice); the English reader memorises sight words for years.',
            'Check the honest cost of Devanagari: the ि quirk, the conjunct density of lesson 1.3, and the schwa rules are real work — but bounded, rule-governed work.',
            'Hence the system-design claim: bounded rules beat unbounded exceptions; the luck is structural, not accidental.',
          ],
          answer: 'Devanagari\u2019s bounded rule set (10 vowels, 10 matras, 2 core rules) makes decoding rule-governed where English orthography is exception-governed — the weeks-versus-years gap is a design fact.',
        },
        {
          q: 'A textbook chart lists "11 vowels" and another lists "13". Construct the reconciliation a teacher should give, naming both registers and when each is the right count.',
          solution: [
            'Split the two counts by their counting principles.',
            'Take the 11: the grammar register — the 10 working vowels + the marginal ऋ; the phonetics-first count.',
            'Now, the 13: the school register — the chart adds अं and अः because they behave as letters in word-building and word-closing.',
            'So, neither is wrong: they count different things (vowel sounds versus chart letters).',
            'Now, the honest cost of the double census: the learner hears both numbers in the wild and must resist the reflex that one chart is a typo — the reconciliation is the lesson.',
            'Check the exam framing: "vowels of the varnamala" invites 13; "vowel system of Hindi" invites 10 (or 11 with ऋ).',
            'Hence the teacher\u2019s line: 13 on the wall, 10 in the phonology, 11 if you count ऋ — and name the register before you count.',
          ],
          answer: '11 = grammar register (10 + ऋ); 13 = school register (10 + ऋ + अं + अः); name the register before counting.',
        },
      ] },
    ] },
  ],
}

export const lessonHin102: Lesson = {
  id: 'hin-consonant-vargas',
  number: '1.2',
  title: 'The Consonant Vargas',
  concepts: [
    'the five vargas',
    'the four-manner ladder',
    'aspiration and its puff',
    'the nasal column',
    'the core census of 33',
    'the flaps ड़ ढ़',
    'the nukta quintet',
    'dental versus retroflex',
  ],
  objectives: [
    'recite the five vargas in order with the place of articulation each occupies',
    'run the four-manner ladder (soft, breathed, voiced, breathed-voiced) on any varga row',
    'explain aspiration with the paper test and read the seven contrast pairs aloud',
    'count the consonant census three ways — core 33, extended 40, school-wall 46 — and say what each counts',
    'place the flaps ड़ ढ़ and the nukta quintet in the loan register honestly',
    'distinguish dental त from retroflex ट and hear the Indian-English interference',
  ],
  sources: ['hin-ch01-ground'],
  prerequisites: ['hin-vowels-and-their-matras'],
  blocks: [
    { kind: 'para', text: 'The vowels of lesson 1.1 were the rail; the consonants are the wall it runs on — and the wall is not a heap of letters but a machine. Devanagari arranges its stop consonants in five vargas (वर्ग, "classes"), each a family of five letters produced at one station of the mouth. The arrangement is phonetic genius: the alphabet\u2019s order IS the mouth\u2019s map, back to front — the throat first, the lips last — with the manner of closure cycling through each family in a fixed ladder — soft, breathed, voiced, breathed-voiced — before each family closes with its own nasal. No other major writing system prints its phonetics on its face this way. By the end of this lesson you will not have memorised thirty-three consonants; you will have learned five stations, one ladder, and eight guests — and the census will count itself. The counting honesty matters here more than anywhere else in the book: Hindi\u2019s alphabet is cited as 33, 35, 40, 45, 46 and even 52 letters by respectable sources, and the reconciliation of those numbers is a lesson in its own right, not a footnote.' },
    { kind: 'callout', tone: 'definition', title: 'Varga and the stop grid', text: 'A varga (वर्ग) is one family of five stop consonants produced at the same place of articulation. Hindi\u2019s five vargas: velar क ख ग घ ङ (कण्ठ्य, at the soft palate), palatal च छ ज झ ञ (तालव्य, at the hard palate), retroflex ट ठ ड ढ ण (मूर्धन्य, tongue curled to the roof), dental त थ द ध न (दन्त्य, tongue at the teeth), labial प फ ब भ म (ओष्ठ्य, at the lips). Five families of five = the 25 stops of the core census.' },
    { kind: 'para', text: 'Read the wall once, slowly, as the tongue\u2019s journey. Begin at the velar row: क ख ग घ ङ — the back of the tongue closes against the soft palate, the deepest closure the mouth makes. Slide forward to the palatal row च छ ज झ ञ — the tongue\u2019s body flattens against the hard palate. Then the retroflex row ट ठ ड ढ ण — the tongue\u2019s tip curls UP and back, a gesture English speakers must be taught because English owns no retroflex at all. Forward again to the dental row त थ द ध न — the tip touches the back of the teeth. And the journey ends at the lips: प फ ब भ म. Back to front, throat to lips: the alphabet walks the mouth in one line, and every Hindi dictionary sorts by exactly this walk.' },
    { kind: 'figure', caption: 'The varga wall: five stations of the tongue in order, five letters at each — the alphabet\u2019s order is the mouth\u2019s map.', svg: hin1BFig1('The five varga rows of the Devanagari consonants from velar to labial with their places of articulation labelled') },
    { kind: 'heading', text: 'The Four-Manner Ladder' },
    { kind: 'para', text: 'Within each varga the five letters are the same place played four ways, closed by the family\u2019s nasal. The ladder: voiceless-unaspirated (क — a clean k, no breath), voiceless-ASPIRATED (ख — the same k followed by a strong puff of air), voiced-unaspirated (ग — the g of gold), voiced-ASPIRATED (घ — the g with the same puff), and the nasal (ङ — the ng sound, which in Hindi never begins a word). The ladder repeats on every row without exception: the palatal row runs च छ ज झ ञ, the retroflex ट ठ ड ढ ण, the dental त थ द ध न, the labial प फ ब भ म. Learn the ladder once on the velar row and you own all five rows — this is the regularity the English alphabet never had.' },
    { kind: 'para', text: 'Aspiration deserves its own demonstration because English speakers cannot hear it at first — and it is the single most exam-fraught fact of the consonant system. Hold a small strip of paper a finger\u2019s width from your lips and say क, then ख. At ख the paper flutters: the letter carries a puff of air after the closure, strong enough to move paper. Now say ग, then घ — the same flutter, this time with the voice box running underneath. English writes all four with two letters (k, g) and lets context sort them; Hindi gives each its own letter because the difference is phonemic — meaning-carrying, not decorative. The seven pairs of Figure 3 prove the claim the way lesson 1.1\u2019s minimal pairs proved vowel length.' },
    { kind: 'figure', caption: 'The four-manner ladder on the velar row: the two aspirated letters carry the puff, and the nasal closes the family.', svg: hin1BFig2('The velar row of five consonants showing the aspiration ladder with puff indicators on kha and gha and the nasal nga') },
    { kind: 'para', text: 'The nasal column deserves one honest paragraph of its own. The five varga nasals — ङ ञ ण न म — are the fifth letter of every family, and they are NOT interchangeable: each nasal closes at its family\u2019s station, so ङ can only shadow the velars, ञ the palatals, ण the retroflexes, न the dentals, म the labials. Two of them are famously shy: ङ and ञ never begin a Hindi word — they live inside, usually as the joiners of conjuncts (ञ inside ज्ञान\u2019s ज्ञ). न and म are the workhorses of ordinary spelling, and ण appears almost only after retroflex neighbours or in the tatsama register. When lesson 1.3 builds conjuncts, these five nasals will be the partners: न्द, न्ध, न्न and म्प are all nasal-led families.' },
    { kind: 'para', text: 'The semivowels also earn a line each before the census. य glides like the y of yes; र is the tapped r — Hindi\u2019s r is a flap, one quick strike, never the English brrr; ल is the clear l of leaf, never the dark l of full; and व swings between the v of vote and the w of won depending on its neighbourhood — the famous v-w blur is built into the letter, not into the speaker\u2019s carelessness. Four letters, four glides: they are the alphabet\u2019s hinges, and every one of them will reappear inside conjuncts — त्र, द्व, श्र are all semivowel-led families waiting in lesson 1.3.' },
    { kind: 'table', caption: 'Table 1 — The seven aspiration contrast pairs: nothing changes but the puff, and every flip is a daily word.', head: ['Plain', 'Meaning', 'Aspirated', 'Meaning', 'Varga family'], rows: [
      ['काल (kaal)', 'time', 'खाल (khaal)', 'pit, skin', 'velar'],
      ['गदा (gadaa)', 'mace', 'घड़ा (ghadaa)', 'water pot', 'velar voiced'],
      ['चाल (chaal)', 'gait', 'छाल (chhaal)', 'tree bark', 'palatal'],
      ['जीत (jeet)', 'victory', 'झील (jheel)', 'lake', 'palatal voiced'],
      ['ताल (taal)', 'beat', 'थाल (thaal)', 'plate', 'dental'],
      ['दाना (daanaa)', 'seed', 'धाना (dhaanaa)', 'grain', 'dental voiced'],
      ['बात (baat)', 'word', 'भात (bhaat)', 'cooked rice', 'labial'],
    ] },
    { kind: 'figure', caption: 'The contrast bars: seven real pairs where only the puff differs — aspiration is phonemic, exactly as vowel length was.', svg: hin1BFig3('Seven minimal pairs showing that aspiration alone changes word meaning across the varga families') },
    { kind: 'callout', tone: 'warn', title: 'The aspirate trap in reading back', text: 'English spelling trains readers to ignore the puff: "pin" and "spin" carry the same p letter, though the p of pin is aspirated and the p of spin is not. When reading Hindi, that habit makes काल and खाल collide. The cure is the paper strip: rehearse the seven pairs until the puff is audible, then let the eyes sort what the ears own. Exams test this collision directly — the distractor options of a varn-vichchhed (akshara-splitting) question are usually one-puff-apart words.' },
    { kind: 'para', text: 'Before the guests arrive, price the ladder\u2019s fourth column honestly: the voiced aspirates (घ, झ, ढ, ध, भ) are the sounds English speakers find hardest, because English has no letter that buzzes AND puffs at once. The trick is sequencing, not simultaneity: say the vowel sound first (the aa of ka), then attach the buzz (ga), then let the puff ride the buzz (gha) — three beats that collapse into one sound with a week of practice. The L5 exercise below turns this sequencing into a drill. Learners who skip it tend to de-aspirate the column in reading (saying घ as ग), which is audible to any native ear and is exactly the error the paper strip is designed to catch.' },
    { kind: 'heading', text: 'The Eight Guests and the Censuses' },
    { kind: 'para', text: 'After the 25 stops, the alphabet seats eight letters that are not stops: four semivowels य र ल व (the antahstha, "standing between" — vowel-ish consonants that glide), three sibilants श ष स (the ūṣman, "hissing" sounds), and ह. Twenty-five plus eight gives the grammar register\u2019s core census of 33 consonants. But the census has two more honest layers. The flaps ड़ and ढ़ — written as ड and ढ with a stroke below — are Hindi\u2019s signature sound (पढ़ना padhnaa "to read", बड़ा baḍaa "big"): retroflex taps that English lacks entirely. And the nukta quintet क़ ख़ ग़ ज़ फ़ — the same five letters carrying a dot below — serve the Persian-Arabic loan register (क़लम qalam "pen", ज़रा zaraa "a little"). Add the two flaps and the five dotted letters and the extended census reaches 40.' },
    { kind: 'formula', name: 'The three consonant censuses', latex: '\\text{core: } 25 + 8 = 33 \\qquad \\text{extended: } 33 + 2 + 5 = 40 \\qquad \\text{school wall: } 13 + 33 = 46', note: 'The grammar counts sound-units (33 core); the loan register adds the flaps and the dotted five (40); the school wall counts chart letters with the vowels (46). All three are honest — name the register before you count.' },
    { kind: 'para', text: 'One naming fact the classroom uses and this book adopts: vowels are स्वर (svar, \u201cthe self-sounding\u201d) and consonants are व्यंजन (vyanjan, \u201cthe manifested\u201d — sounds that manifest only with a vowel\u2019s help). The names encode the theory of lesson 1.1: a consonant is inherently vowel-less until the inherent अ or a matra manifests it. The wall\u2019s 33 letters are all व्यंजन in this naming, the rail\u2019s 13 are स्वर, and the exam\u2019s phrasing follows: a वर्ण (letter) is either स्वर or व्यंजन — the first fork of every वर्ण विच्छेद answer.' },
    { kind: 'para', text: 'Now practice the wall the way the classroom does: run the chart row of lesson 1.1 across every member of one varga. क\u2019s row was क का कि की कु कू कृ के कै को कौ कं; the same twelve forms hang from ख, from ग, from घ — from every letter of the wall. This is the drill that makes the wall usable: pick a row, chant its twelve-form ladder for one letter, then slide the same matras to the next letter. Ten minutes of this and the matras stop being shapes and become operations — the operation of changing what a consonant says.' },
    { kind: 'figure', caption: 'The census rings: 25 stops, the core 33, the extended 40, and the school wall\u2019s 46 — three honest counts of one alphabet.', svg: hin1BFig4('The three consonant censuses of Hindi shown as expanding rings from 25 stops to the 46-letter school varnamala') },
    { kind: 'derivation', title: 'Deriving the three censuses from the wall itself', statement: 'Build the consonant census three ways from the varga wall, and show why all three counts are honest.', steps: [
      { label: 'Count the stops', explanation: 'Five vargas, five letters each: the stop census is 5 x 5 = 25.' },
      { label: 'Add the guests', explanation: 'The non-varga letters are 4 semivowels (य र ल व) + 3 sibilants (श ष स) + 1 breath letter (ह) = 8; 25 + 8 = 33, the grammar register\u2019s core.' },
      { label: 'Add the loan register', explanation: 'The flaps ड़ ढ़ (2) and the nukta quintet क़ ख़ ग़ ज़ फ़ (5) serve the Persian-Arabic loans: 33 + 2 + 5 = 40, the extended census.' },
      { label: 'Count the wall', explanation: 'The school chart counts vowels too: 13 vowels + 33 consonants = 46 letters, with the flaps riding inside the consonant count and the nukta letters joining their dotted hosts.' },
      { label: 'Reconcile', explanation: 'The three counts differ because they count different things — sounds, sounds-plus-loans, chart letters. No count is wrong; each names its register.' },
    ], result: 'core 25 + 8 = 33; extended 33 + 2 + 5 = 40; school wall 13 + 33 = 46 — three honest censuses of one alphabet.' },
    { kind: 'example', title: 'Read पढ़ना (padhnaa, "to read") aloud and place every letter on the wall', steps: [
      'Spot the akshara: प + ढ़ + ना — three units (the final ा rides the न).',
      'Take the first: प — the labial varga\u2019s soft stop, no puff.',
      'Now, the second: ढ़ — the ASPIRATED FLAP, ढ with the under-stroke: the tongue curls and taps with a puff. This letter exists in no European alphabet.',
      'The third: ना — the dental nasal carrying the aa matra from lesson 1.1\u2019s rail.',
      'Check the census placements: प (labial row, manner 1), ढ़ (the flap pair, outside the core 33 but inside the extended 40), न (the dental row\u2019s nasal).',
      'Hence पढ़ना reads pa-dha-naa with the flap drum in the middle — one word, three stations of the mouth.',
    ], answer: 'पढ़ना = प + ढ़ + ना; the flap ढ़ is the word\u2019s signature sound.' },
    { kind: 'table', caption: 'Table 2 — The four manners of every varga: the mechanism, the paper test, and the English anchor.', head: ['Manner', 'Mechanism', 'Paper test', 'English anchor'], rows: [
      ['voiceless-unaspirated', 'closure released, no breath, no voice', 'paper still', 'the k of skill, the t of stand'],
      ['voiceless-aspirated', 'closure released with a strong puff', 'paper flutters', 'the k of kiss said emphatically'],
      ['voiced-unaspirated', 'closure released with voice, no puff', 'paper still, throat buzzing', 'the g of gold, the d of door'],
      ['voiced-aspirated', 'closure released with voice AND puff', 'paper flutters, throat buzzing', 'no English anchor — घ is its own sound'],
    ] },
    { kind: 'para', text: 'The breath letter ह stands slightly apart from all of it. It is the alphabet\u2019s only true fricative — a voiced h that softens between vowels and disappears at word ends in casual speech (the ह of ठहरना nearly vanishes when the word is said fast). Its placement in the chart — after the sibilants, at the wall\u2019s edge — follows the shiksha tradition\u2019s ordering of the mouth\u2019s sounds, and its behaviour in real words is the gentlest of any consonant: ह almost never blocks comprehension when mispronounced, which makes it the safest letter to practise reading aloud with. The breath register returns in lesson 1.3 as the visarga ः of दुःख and पुनः.' },
    { kind: 'callout', tone: 'insight', title: 'Why the counts disagree — and why that is the lesson', text: 'A learner meets 33, 40, 45, 46 and even 52 in different books and suspects chaos. The chaos dissolves the moment each count names what it counts: sound-units (33), the loan register\u2019s dotted letters (40), chart letters including the vowels (46), the same chart with regional extras (the 52 of some wall charts, adding ऍ ऑ and the like). Hindi\u2019s alphabet is not one number; it is a small family of honest censuses — and the exam that asks "how many letters" is really asking which register you were taught to count.' },
    { kind: 'heading', text: 'The Tongue\u2019s Two T\u2019s' },
    { kind: 'para', text: 'The dental-retroflex contrast is the consonant system\u2019s deepest gift to the ear — and the source of the accent feature the whole world recognises as Indian English. The dental row त थ द ध न places the tongue tip at the back of the teeth, close to where English makes its t. The retroflex row ट ठ ड ढ ण curls the tongue tip up to the roof of the mouth — a drum-strike English never plays. The pair is phonemic: ताल (taal, a beat) and टाल (ṭaal, to ward off) differ only in where the tongue lands. Indians speaking English lean the t of "true" retroflex and the t of "tea" dental — the interference is this lesson\u2019s geography at work, and hearing it is a badge of the ear this chapter is training.' },
    { kind: 'para', text: 'The three sibilants complete the mouth\u2019s map with the same honesty. स is the dental s — the ordinary sibilant of "sun". श is the palatal sh of "ship". ष is the RETROFLEX sh — the hiss made with the tongue curled, and it lives almost entirely in the tatsama register: विष्णु, षट्, कृष्ण. Modern spoken Hindi merges ष into श in casual speech, but the script keeps the letters distinct and the exams keep the distinction examinable. When you meet a ष in reading, you have met a Sanskrit visitor; the word will usually carry a conjunct with it (lesson 1.3\u2019s ground) — षट्, विष्णु, स्पष्ट.' },
    { kind: 'figure', caption: 'The tongue\u2019s two t\u2019s: the dental tap at the teeth versus the retroflex curl to the roof — the pair that colours Indian English.', svg: hin1BFig5('The tongue position diagrams for the dental ta and the retroflex Ta, showing the tip at the teeth versus curled to the roof') },
    { kind: 'callout', tone: 'historical', title: 'The vargas are older than the script', text: 'The five-family arrangement was fixed by the ancient Sanskrit grammarians — the shiksha tradition of phonetics — centuries before Devanagari took its modern shape. The varga rows of the earliest Prakrit and Sanskrit alphabet tablets already run velar to labial, and Panini\u2019s grammatical tradition sort keys to this day. The alphabet\u2019s order is thus one of the oldest documented phonetic analyses anywhere on earth: when you chant क ख ग घ ङ, you are reciting a two-thousand-year-old acoustics textbook.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Aadhaar papers (code 302, classes 11\u201312, 80-mark written paper with खंड-क अपठित बोध worth 18 marks) draw their grammar ground from the वर्ण विच्छेद tradition — splitting words into akshara — which is exactly this lesson\u2019s wall plus lesson 1.1\u2019s rail. The UPSC\u2019s compulsory Hindi paper and the state PSC language papers price the same census in their language sections. And CUET(UG) 2026\u2019s Hindi language paper (50 questions, 60 minutes, +5/−1) tests vocabulary built on exactly this decoding base. Exam-style questions below rehearse all three framings — the census, the contrast pairs and the varn-vichchhed split — so the wall is practised exactly the way it is examined.' },
    { kind: 'para', text: 'A word about how the seven pairs are actually rehearsed, because the drill design matters as much as the list itself — a contrast learned from a list fades in a week, while a contrast drilled against a paper strip becomes permanent equipment. Say the PLAIN member first with exaggerated stillness — काल — holding the paper perfectly still. Then the aspirated member with an exaggerated puff — खाल — letting the paper dance. Three cycles per pair, five pairs a day, one week: by the seventh day the ear stops translating and starts hearing the puff as a letter, which is exactly what the alphabet claims it is. Add the voiced pairs (गदा/घड़ा, दाना/धाना, बात/भात) once the voiceless ones land, because the voiced puffs are harder to feel and the throat-buzz plus flutter combination needs its own week. The L4 exercise below prices this routine as a drilled skill, and the paper-strip figure above is its equipment list — seven pairs, one strip of paper, one week.' },
    { kind: 'para', text: 'And one reading habit that the wall makes possible from this day forward: when you meet an unfamiliar Hindi word, do not guess — place it. Find each akshara\u2019s host on the wall, name the manner, sound the ladder. टमाटर (tamatar, tomato): ट the retroflex drum, म the labial nasal, ट again, र the tap. The wall plus the rail plus the chart-row habit decode any word the script hands you — and that decoding, not memorised word lists, is the skill the boards and the CUET paper actually examine.' },
    { kind: 'para', text: 'One last honesty before the doorway: the wall you now own is the HINDI wall — the standard register\u2019s consonants as the school charts them. Other languages written in Devanagari (Marathi, Nepali, Sanskrit itself) share every one of these 33 letters and add their own guests — Marathi\u2019s ळ, Sanskrit\u2019s full sibilant working week. The cross-reference is the book\u2019s no-duplication contract: when the Sanskrit book (planned on this shelf) teaches its own wall, it will cite this lesson\u2019s vargas and add only its extras. The script is shared; the inventories are honest about their differences — and the learner who has read this wall carefully will spot the extras on sight, because the five-station map makes every newcomer obviously foreign.' },
    { kind: 'heading', text: 'The Doorway Ahead' },
    { kind: 'para', text: 'The wall is yours: five stations, one ladder, eight guests, three censuses. What remains of the script\u2019s machinery is what happens when the wall\u2019s letters meet each other — the halant joins that build conjuncts like क्ष and त्र, and the nasalisation signs that ride above the vowels. That is lesson 1.3\u2019s craft, and the nasal column ङ ञ ण न म you just met will be its first guides. Read the wall once more, bottom to top this time — lips back to throat — and feel the alphabet walk the mouth in reverse. Then carry the two drills that make the wall permanent: the paper-strip pairs (seven families of puff, one week of listening) and the place-it decoding habit (every unfamiliar word located on the wall before it is guessed at). The next lesson joins the wall\u2019s letters to each other; a reader who owns the wall letter-by-letter is ready for the joinery.' },
    { kind: 'terms', items: [
      { term: 'varga (वर्ग)', def: 'A family of five stop consonants sharing one place of articulation: velar, palatal, retroflex, dental, labial. Five vargas of five letters = the 25 stops — the alphabet\u2019s phonetic spine and every dictionary\u2019s sort key.' },
      { term: 'aspiration (महाप्राण)', def: 'The strong puff of air that follows a stop\u2019s closure in the second and fourth letters of every varga (ख, घ, छ, झ...). Phonemic in Hindi: काल "time" versus खाल "pit". The paper-strip test makes it audible in one afternoon.' },
      { term: 'retroflex (मूर्धन्य)', def: 'Consonants made with the tongue tip curled up to the roof of the mouth: the ट ठ ड ढ ण row plus the flap pair ड़ ढ़ and the sibilant ष. English owns none of them — which is why the tongue must be re-trained, not just the eye.' },
      { term: 'antahstha (अन्तःस्थ)', def: 'The "standing-between" letters — the four semivowels य र ल व that glide between vowel and consonant behaviour.' },
      { term: 'ūṣman (ऊष्मन)', def: 'The three sibilants श ष स — hissing sounds at the palatal, retroflex and dental stations respectively.' },
      { term: 'nukta', def: 'The dot below a letter that creates a sound for the Persian-Arabic loan register: क़ ख़ ग़ ज़ फ़ — the extended census\u2019s five guests.' },
      { term: 'flap (ड़ ढ़)', def: 'The two retroflex taps written with a stroke below ड and ढ — Hindi\u2019s signature sound, heard in पढ़ना "to read" and बड़ा "big".' },
      { term: 'varn-vichchhed (वर्ण विच्छेद)', def: 'The school grammar\u2019s akshara-splitting exercise — naming each akshara of a word with its vowel and consonant parts. The classic board-exam question built on this wall — and the first thing an examiner checks in a varn-vichchhed answer.' },
    ] },
    { kind: 'quiz', title: 'The Wall Check', items: [
      {
        q: 'How many consonants does the grammar\u2019s CORE census count \u2014 the 25 stops plus the eight non-varga guests?',
        options: ['20', '25', '40', '46', '33'],
        answer: 4,
        explain: 'The core census adds the eight guests to the stops: 25 + 8 = 33. The 25 distractor counts the stops alone and forgets य र ल व श ष स ह; 40 is the extended census (33 + the 2 flaps + the 5 nukta letters); 46 is the school wall\u2019s full varnamala with the 13 vowels; and 20 invents a smaller grid.',
      },
      {
        q: 'Which row is the velar varga?',
        options: ['क ख ग घ ङ', 'च छ ज झ ञ', 'ट ठ ड ढ ण', 'त थ द ध न', 'प फ ब भ म'],
        answer: 0,
        explain: 'The velar row क ख ग घ ङ closes the tongue\u2019s back against the soft palate — the deepest station. The palatal row च छ ज झ ञ sits at the hard palate; the retroflex row ट ठ ड ढ ण curls the tongue tip; the dental row त थ द ध न touches the teeth; and the labial row प फ ब भ म closes at the lips.',
      },
      {
        q: 'Which row is the retroflex varga — the family the tongue tip CURLS to make?',
        options: ['ट ठ ड ढ ण', 'क ख ग घ ङ', 'च छ ज झ ञ', 'त थ द ध न', 'प फ ब भ म'],
        answer: 0,
        explain: 'The retroflex row ट ठ ड ढ ण (मूर्धन्य) curls the tongue tip to the roof of the mouth — a drum English never strikes. The velar row closes at the soft palate; the palatal row flattens at the hard palate; the dental row touches the teeth (the row English\u2019s t resembles); and the labial row closes at the lips.',
      },
      {
        q: 'How many letters does the school varnamala count in total?',
        options: ['33', '40', '46', '52', '25'],
        answer: 2,
        explain: 'The school wall counts 13 vowels + 33 consonants = 46 letters. The 33 distractor is the consonant core alone; 40 is the extended consonant census (33 + 2 flaps + 5 nukta); 52 belongs to regional wall charts that add extra vowel signs; and 25 counts only the stops.',
      },
      {
        q: 'How many letters carry the nukta dot in the standard extended census?',
        options: ['2', '3', '4', '5', '7'],
        answer: 3,
        explain: 'The nukta quintet is five letters: क़ ख़ ग़ ज़ फ़ — the dot-below hosts serving the Persian-Arabic loan register. The 2 distractor counts the flaps ड़ ढ़ instead; 7 counts flaps plus nukta together (the full extended-census addition); and 3 or 4 undercount the quintet.',
      },
    ] },
    { kind: 'exercises', title: 'The Wall and the Census', sets: [
      { level: 'L1', questions: [
        {
          q: 'Name the five vargas in order with the place of articulation each one owns, and give one everyday word that opens with each row.',
          solution: [
            'Split the mouth into its five stations, back to front.',
            'Take them in the alphabet\u2019s walk: velar (क ख ग घ ङ) at the soft palate.',
            'Now, palatal (च छ ज झ ञ) at the hard palate; retroflex (ट ठ ड ढ ण) with the curled tongue.',
            'Then dental (त थ द ध न) at the teeth, and labial (प फ ब भ म) at the lips.',
            'Now, the check that seals it: the alphabet\u2019s order walks the mouth back to front, so the walk IS the order — no memorising needed.',
            'Hence five vargas in one mouth-walk: velar, palatal, retroflex, dental, labial.',
          ],
          answer: 'velar क ख ग घ ङ, palatal च छ ज झ ञ, retroflex ट ठ ड ढ ण, dental त थ द ध न, labial प फ ब भ म.',
        },
        {
          q: 'Which letter closes the dental varga, and what family does it belong to?',
          solution: [
            'Take the dental row: त थ द ध न.',
            'The fifth letter of every varga is the family\u2019s nasal.',
            'So, the dental nasal is न.',
            'Hence न closes the dental varga as its nasal member — the only nasal that starts everyday Hindi words.',
          ],
          answer: 'न — the dental nasal, the fifth letter of the dental row.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Complete the palatal varga: च छ ज झ, ___.',
          solution: [
            'Split the ladder: four manners plus the nasal.',
            'Take the four manners: च (soft), छ (puff), ज (voiced), झ (voiced+puff).',
            'Now, the fifth slot: every varga closes with its nasal.',
            'The palatal nasal is ञ — the only Hindi letter that never begins a word.',
            'Now, the pronunciation anchor: the palatal station is where English\u2019s ch and j live, so the row\u2019s first four letters are familiar ground — only the nasal ञ is new.',
            'Hence the palatal varga is च छ ज झ ञ, and the figure lays the ladder out.',
          ],
          answer: 'ञ — the palatal nasal.',
          figures: [{ caption: 'The varga ladder completed on the palatal row: four manners and the nasal.', svg: hin1BSol1('The five letters of the palatal varga shown in ladder order from soft ca to the nasal nya') }],
        },
        {
          q: 'Run the paper-strip test in words: which member of each pair flutters the paper — ताल or थाल; बात or भात?',
          solution: [
            'Split each pair by its manner column.',
            'Take ताल (taal): plain dental t — no puff; the paper stays still.',
            'Now, थाल (thaal): aspirated th — the paper flutters.',
            'The labial pair: बात (baat) still, भात (bhaat) fluttering.',
            'So, the habit: exaggerate the puff until the ear owns it, then let the eyes trust it — the pair flips meaning, so the puff is not decoration.',
            'Hence थाल and भात carry the puff; ताल and बात do not — and the meanings differ accordingly.',
          ],
          answer: 'थाल (plate) and भात (cooked rice) flutter the paper; ताल (beat) and बात (word) do not.',
        },
        {
          q: 'Count the non-varga letters and name them by family.',
          solution: [
            'Split the eight guests into their three families.',
            'Take the semivowels: य र ल व — the antahstha, four letters.',
            'Now, the sibilants: श ष स — three letters.',
            'Then ह — one letter, the breath consonant.',
            'So, 4 + 3 + 1 = 8 non-varga letters.',
            'Hence 25 stops + 8 guests = the core census of 33.',
          ],
          answer: '8: य र ल व (semivowels), श ष स (sibilants), ह (breath).',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Reconstruct the three consonant censuses (33, 40, 46) and state what each one counts.',
          solution: [
            'Split the counts by their counting principles.',
            'Take the core 33: 25 stops + 8 non-varga letters — sound-units of the grammar register.',
            'Now, the extended 40: 33 + the 2 flaps ड़ ढ़ + the 5 nukta letters क़ ख़ ग़ ज़ फ़ — the loan register\u2019s additions.',
            'Then the school wall\u2019s 46: 13 vowels + 33 consonants — chart letters, with the flaps riding inside the consonant count.',
            'So, 33 counts sounds, 40 counts sounds plus loan letters, 46 counts the wall\u2019s chart.',
            'Now, the exam translation: an answer that names its register first (\u201cthe core census\u201d, \u201cthe school wall\u201d) is the answer the examiner trusts.',
            'Hence the three censuses are three honest registers — and the figure does the arithmetic in one strip.',
          ],
          answer: 'core 25 + 8 = 33; extended 33 + 2 + 5 = 40; school wall 13 + 33 = 46.',
          figures: [{ caption: 'The census arithmetic in one strip: 25 stops, the core 33, the extended 40.', svg: hin1BSol2('The three census calculations shown as a strip from 5 times 5 equals 25 to 33 plus 2 plus 5 equals 40') }],
        },
        {
          q: 'Explain why ष marks a Sanskrit visitor, and name two words where it lives.',
          solution: [
            'Split the claim: ष is the retroflex sibilant — the hiss with the curled tongue.',
            'Take its register: modern casual speech merges ष into श, so print keeps ष mostly where Sanskrit put it.',
            'Now, the witnesses: विष्णु (Viṣṇu) and षट् (ṣaṭ, six) — both tatsama, and both carrying conjuncts with the ष.',
            'So, a reader who meets ष has met the classical register; the word will usually carry a conjunct partner.',
            'Hence ष marks a Sanskrit visitor: real, countable, and register-marked.',
          ],
          answer: 'ष is the retroflex hiss of the tatsama register — विष्णु, षट् (and कृष्ण) are its homes.',
        },
        {
          q: 'A signboard writer prints बडा without the flap\u2019s under-stroke. What does a reader hear, and why does the stroke matter?',
          solution: [
            'Split the two spellings by their sound.',
            'Take बड़ा (baḍaa): the flap — a retroflex tap, the letter of बड़ा "big".',
            'Now, बडा: the reader parses ड + the inherent a — "baḍa", with the tap gone.',
            'The flap is not decoration: पढ़ना (to read) versus पड़ना (to fall) is the classic minimal pair.',
            'So, the under-stroke carries meaning; dropping it changes the verb of study into the verb of falling.',
            'Hence the stroke matters: the flaps ड़ ढ़ are letters, not styling.',
          ],
          answer: 'The under-stroke makes ड़ the flap letter — without it पढ़ना "read" collapses toward पड़ना "fall".',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Map the nukta quintet: for each of क़ ख़ ग़ ज़ फ़, name its host letter and the sound the dot creates.',
          solution: [
            'Split the quintet into its five hosts.',
            'Take क़: the dot on क gives the deep q — the uvular stop of क़लम (qalam, "pen").',
            'Now, ख़: the dot on ख gives the throaty kh of ख़ुश (khush, "happy").',
            'ग़: the dot on ग gives the ghain sound, rare outside loans.',
            'ज़: the dot on ज gives the z of ज़रा (zaraa, "a little") — the commonest of the five.',
            'फ़: the dot on फ gives the f of फ़ोन (fon, "phone").',
            'Hence five hosts, five new sounds — and the figure maps them in one view.',
          ],
          answer: 'क→क़ (q), ख→ख़ (throaty kh), ग→ग़ (ghain), ज→ज़ (z), फ→फ़ (f).',
          figures: [{ caption: 'The nukta mapping: one dot below, one new sound — four of the five hosts shown.', svg: hin1BSol3('The nukta mapping showing ka to qa, ga to gha, ja to za and pha to fa with the dot below') }],
        },
        {
          q: 'Why does English hear त and ट as "the same t", and what does that hearing cost the learner?',
          solution: [
            'Split the two letters by their tongue geography.',
            'Take त: dental — the tip at the teeth, close to English\u2019s t.',
            'Now, ट: retroflex — the tip curled to the roof, a closure English never makes.',
            'The cost: an ear trained on English collapses the two into one category, so ताल (beat) and टाल (ward off) sound alike.',
            'The cure: exaggerate the curl on ट words (टपाल? no — पटना, टमाटर) until the drum is audible.',
            'Now, the drill that repairs it: alternate ताल and टाल five times slowly, feeling the tongue-tip move from teeth to roof — the geography made audible.',
            'Hence the collapse is an English-trained habit, and the lesson\u2019s geography is the repair.',
          ],
          answer: 'English owns no retroflex, so its ear files both under "t" — the learner must re-train the tongue, not just the eye.',
        },
        {
          q: 'Exam-style (वर्ण विच्छेद): split खाल and काल into their akshara and name the consonant difference.',
          solution: [
            'Split each word into akshara first.',
            'Take खाल: ख + ा = खा, then ल — 2 akshara.',
            'Now, काल: क + ा = का, then ल — 2 akshara.',
            'The consonant difference: the first akshara\u2019s host is क (plain velar, no puff) versus ख (aspirated velar, the puff).',
            'So, the words differ in exactly one consonant feature — aspiration — and mean "pit/skin" versus "time".',
            'Hence the varn-vichchhed names the hosts and the aspiration difference carries the meaning.',
          ],
          answer: 'खाल = खा + ल; काल = का + ल — the hosts ख versus क differ only in aspiration.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Defend the claim that the varga order is a phonetic map, using the mouth-walk as your argument and naming the one exception the walk needs.',
          solution: [
            'Split the claim into order, criterion and exception.',
            'Take the order: velar, palatal, retroflex, dental, labial — back to front, exactly the mouth\u2019s geography.',
            'Now, the criterion: each family\u2019s five letters share one place, and the four-manner ladder repeats inside every family.',
            'The exception to note: the eight guests (य र ल व श ष स ह) sit OUTSIDE the vargas — the walk pauses for them after the stops.',
            'So, the map claim holds for the 25 stops; the guests hang at the walk\u2019s end.',
            'Now, the sort-key consequence: Hindi dictionaries, index pages and school charts all follow the walk, so owning the walk is owning the lookup skill.',
            'Hence the alphabet\u2019s order is a phonetic map with one honest appendix — which is why dictionaries sort by it to this day.',
          ],
          answer: 'The five vargas walk the mouth back to front (a phonetic map); the 8 non-varga letters are the map\u2019s appendix.',
        },
        {
          q: 'Write the census reconciliation a teacher gives when a textbook says 45 and the classroom wall says 46.',
          solution: [
            'Split the two counts by their chart conventions.',
            'Take 46: the standard school wall — 13 vowels + 33 consonants.',
            'Now, 45: the older convention that counts ऋ among the consonants or drops one of the vowel sign-packages — a counting-register difference, not a different alphabet.',
            'Some regional walls reach 52 by adding the extra vowel signs (ऍ, ऑ and their kin) used in loan words.',
            'So, the teacher\u2019s line: name what the chart counts before you trust its number.',
            'Hence 45/46/52 are counting registers of one alphabet — the reconciliation, not a contradiction.',
          ],
          answer: '45 and 46 are chart conventions of the same alphabet (the treatment of ऋ and the sign-packages decides the count); regional walls reach 52.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compare the four-manner ladder with English\u2019s two-way stop system (voiced/voiceless) as a design, and price what the extra columns buy Hindi.',
          solution: [
            'Split the comparison into columns, contrast load and meaning.',
            'Take English: two columns per place (k/g, t/d, p/b) — aspiration is contextual, not written.',
            'Now, Hindi: four columns per place — voiceless, voiceless-aspirated, voiced, voiced-aspirated — each written.',
            'What the extra columns buy: minimal pairs at every place (काल/खाल, ताल/थाल, बात/भात) — seven families of meaning the paper-strip test can hear.',
            'The cost: an alphabet twice as wide at the stops (25 versus English\u2019s ~12), and a learner\u2019s ear that must own the puff.',
            'So, the design trades spelling economy for phonetic honesty — the same trade the vowel rail made.',
            'Now, the honest trade: the wider alphabet costs more shapes to learn but pays back in decoding certainty — every contrast is written where English forces guessing.',
            'Hence the ladder is a design choice: Hindi writes its phonetics, English hides them in context.',
          ],
          answer: 'Hindi\u2019s four-manner columns write aspiration where English hides it in context — the extra letters buy seven families of phonemic contrasts.',
        },
        {
          q: 'A phonetics question asks: "Why does Hindi need both dental and retroflex rows when English manages with one t?" Construct the full answer.',
          solution: [
            'Split the question into inventory, contrast and history.',
            'Take the inventory: Hindi\u2019s parent registers (the Prakrit-Apabhramsha line and the Sanskrit layer) both carried dental and retroflex series.',
            'Now, the contrast: the two rows are phonemic — ताल/टाल, देश? no: दिन/डिब्बा — real word pairs turn on the tap.',
            'The history: the retroflex series is the subcontinent\u2019s areal signature — Dravidian neighbours and Indo-Aryan alike own it; English\u2019s single t is the outlier, not Hindi.',
            'So, "managing with one t" is English\u2019s poverty, not Hindi\u2019s luxury.',
            'Hence the full answer: inherited inventory, phonemic contrast, areal history — and the Indian-English accent is the two-system collision heard aloud.',
          ],
          answer: 'Both rows are inherited, phonemic, and areally standard in South Asia; English\u2019s single t is the historical outlier.',
        },
      ] },
    ] },
  ],
}

export const lessonHin103: Lesson = {
  id: 'hin-conjuncts-and-nasals',
  number: '1.3',
  title: 'The Conjuncts and the Nasals',
  concepts: [
    'the halant ् (virama): the akshara\u2019s off-switch',
    'संयुक्ताक्षर: the conjunct dozen and its witnesses',
    'the three join classes: vertical-merge, half-form, stacked',
    'the one-akshara census: a conjunct counts once',
    'schwa deletion: the word-final अ drops in speech',
    'the varga nasals and their conjunct partners (न्द, न्ध, न्न, म्प)',
    'the nasalisation trio: ं anusvara, ँ chandrabindu, ः visarga',
    'है/हैं: the phonemic witness — one sign flips the number',
  ],
  objectives: [
    'Explain what the halant ् does and rebuild the taught conjunct dozen from its parts (क् + ष = क्ष, त् + र = त्र, ज् + ञ = ज्ञ, द् + व = द्व, न् + द = न्द)',
    'Classify joins into the three classes — vertical-merge, half-form, stacked — using क्ष, त्र and ज्ञ as the taught witnesses',
    'Run the one-akshara census honestly: रक्षा, पत्र, ज्ञान, स्वच्छ, स्पष्ट, द्वार, श्रम and मित्र each count their conjunct exactly once',
    'Apply the schwa-deletion ladder: कमल → [kəməl], नगर → [nəgər], मित्र → [mitr] — spoken syllables sit below written akshara',
    'Distinguish the nasalisation trio — ं anusvara, ँ chandrabindu, ः visarga — apply the अ आ उ ऊ rule-of-thumb, and read the है/हैं pair as evidence that one sign flips meaning',
  ],
  prerequisites: ['hin-consonant-vargas'],
  sources: ['hin-ch01-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the halant: the akshara's off-switch                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The halant: the akshara\u2019s off-switch' },
    {
      kind: 'para',
      text: 'Lesson 1.1 built the akshara — the script\u2019s working unit — and its first law was a friendly burden: every consonant letter carries an inherent vowel a. क is read ka, never a bare k; म is ma; ल is la. Lesson 1.2 filled the grid behind that law, the five vargas and their nasals, so that by now you can name any letter you meet. But real Hindi does not consist of consonants politely separated by a\u2019s. Words like the one you are about to meet — रक्षा (rakshaa, protection) — run consonants together inside a single syllable, and the akshara as 1.1 defined it has no room for that yet. One small sign unlocks the whole register.',
    },
    {
      kind: 'para',
      text: 'The sign is a tiny slanted stroke that hangs below the writing line: ्. Its common name is halant; its Sanskrit name is virama, \u2018stop\u2019. Its job is the neatest piece of engineering in the whole script: it kills the inherent a. Write क and add ् and you have क् — not ka any more, but a bare k-sound, an akshara with its vowel switched off, waiting for company. That is the entire mechanism. Nothing is deleted from the alphabet; one diacritic simply turns the inherent vowel\u2019s amplifier down to silence.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The halant (virama) ्',
      text: 'The HALANT ् (Sanskrit: VIRAMA) is the subscript stroke that kills a consonant\u2019s inherent vowel a. क becomes क् — a bare consonant sound with no vowel of its own. A halant\u2019d consonant cannot stand comfortably alone in Hindi prose: it exists to join the next consonant, and the join it builds is called a conjunct — संयुक्ताक्षर (samyuktaakshar), literally \u2018joined akshara\u2019. The first taught join: क् + ष = क्ष — two consonants, ONE akshara.',
    },
    {
      kind: 'para',
      text: 'Watch the switch work once, slowly, because every conjunct in this lesson is built by the same two moves. Take क and ष, two perfectly ordinary varga consonants from Lesson 1.2. First move: put the halant under क — the inherent a dies, leaving the bare k. Second move: append ष — and the renderer, seeing a vowelless consonant glued to a vowel-bearing one, fuses the pair into a single glyph: क्ष. Count what stands there: two consonants, ONE akshara. Not two akshara, not half of one — one complete akshara, pronounceable in one beat: ksh. That census claim — one beat per join — is the number this lesson will defend for a dozen words and eight worked identities.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Why \u2018halant\u2019? The grammarian\u2019s name for consonant-ending',
      text: 'The Sanskrit grammarians who codified Devanagari — the tradition that runs from the Shiva Sutras to Pāṇini — had a cover-term for \u2018consonant\u2019: हल् (hal), the first syllable of their list of consonant sounds. A syllable ending in a bare consonant was called हलन्त (halanta), \u2018consonant-final\u2019. The stroke that marks that consonant-final state took the name halant for itself, and its Sanskrit synonym virama (\u2018pause, stop\u2019) survives in linguistic writing. The word for the join, संयुक्त (samyukta), means simply \u2018joined\u2019 — so संयुक्ताक्षर is \u2018a joined akshara\u2019, and nothing more mystical than that.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'halant ् (virama)', def: 'The subscript stroke that kills a consonant\u2019s inherent vowel a; the akshara\u2019s off-switch. क → क् is ka → bare k.' },
        { term: 'संयुक्ताक्षर samyuktaakshar (conjunct)', def: 'Two or more consonants fused into ONE akshara by halants, e.g. क्ष (क् + ष). Counted as a single beat when reading.' },
        { term: 'akshara', def: 'The script\u2019s working unit: one consonant (or vowel) plus whatever matras and nasal signs ride it. स्वच्छ holds six letter-glyphs but only 2 akshara.' },
        { term: 'half-form', def: 'A consonant\u2019s shortened shape, left-standing when its vertical bar is stripped for a join — the craft behind त्र, where त\u2019s half-form sits before र.' },
      ],
    },
    {
      kind: 'example',
      title: 'Example 1 — typing क्ष from its parts',
      steps: [
        'A phone keyboard and a laptop keyboard both expose the same three moves; follow them with your eyes if not your fingers.',
        'Take the first consonant: tap क. The screen shows ka — inherent a intact.',
        'Now the switch: tap the halant key ्. The glyph drops to क् — the inherent a is dead.',
        'Now the partner: tap ष. The renderer fuses the vowelless क् with the vowel-bearing ष into one footprint.',
        'Check the result: क्ष — two consonants, ONE akshara, one beat of sound: ksh. The same three taps build त्र (त् + र), ज्ञ (ज् + ञ), द्व (द् + व) and न्द (न् + द).',
      ],
      answer: 'क + ् + ष → क्ष — two consonants, one akshara; the halant did the joining',
    },
    {
      kind: 'derivation',
      title: 'Derivation 1 — the join algorithm',
      statement: 'From two independent consonants, क and ष, derive one conjunct akshara. State every move and the census at the end.',
      steps: [
        { label: 'Start with two letters', explanation: 'क and ष: two akshara, each carrying its inherent a — ka and sha, two beats of sound.' },
        { label: 'Fire the halant on the first', explanation: 'क + ् = क्. The inherent a is killed; the first beat collapses to a bare k. The first akshara is now vowelless and cannot stand alone.' },
        { label: 'Append the second consonant', explanation: 'क् + ष. A vowelless consonant glued to a vowel-bearing one is the renderer\u2019s signal to fuse: the pair shares one akshara\u2019s footprint.' },
        { label: 'Let the glyphs merge', explanation: 'The draw compresses क into its compact form beside ष (the vertical-merge class — see below). What printed as two letters now draws as one glyph.' },
        { label: 'Take the census', explanation: 'Two consonants, one akshara, one beat: ksh. The halant is spent — it did its work and vanished into the join, exactly as a plus sign vanishes into a sum.' },
      ],
      result: 'क् + ष = क्ष — two consonants, ONE akshara; the halant kills the inherent a and the renderer fuses the pair.',
    },
    {
      kind: 'formula',
      name: 'The conjunct join law',
      latex: '\\text{क्} + \\text{ष} = \\text{क्ष}',
      note: 'Kill the inherent a with the halant, append the second consonant, and the renderer fuses the pair: two consonants, one akshara. The same law builds the whole dozen: त् + र = त्र, ज् + ञ = ज्ञ, द् + व = द्व, न् + द = न्द.',
    },
    {
      kind: 'para',
      text: 'One warning before the gallery opens, because it prices every exercise at the end of this lesson: the halant is not a letter, and it is not optional grammar — it is punctuation for sound. If you read क्ष as ka-sha, two beats, you have ignored the switch and doubled the word\u2019s length. If you read a halant\u2019d consonant as if it still carried its a, you have done the same. The drills later will keep asking one question — how many akshara? — until the census habit is reflex. First, though, watch the three ways the script draws a join.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the three join classes                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The three join classes' },
    {
      kind: 'para',
      text: 'When the halant fires, the renderer must draw two consonants inside one akshara\u2019s footprint — and Devanagari has evolved three crafts for doing it. They are worth naming now because they turn a frightening page of unfamiliar squiggles into three recognisable habits, the way a guitar student learns three chord shapes instead of three hundred fingerings.',
    },
    {
      kind: 'para',
      text: 'Class one: VERTICAL-MERGE. In क्ष, the first consonant क does not keep its full shape — its right vertical bar, the letter\u2019s spine, is absorbed where ष joins; what remains of क tucks tightly against its partner. The join reads as one compact glyph with a single beat: ksh. The absorbed bar is the visual signature of this class — you can often spot it by the stub where the spine used to be.',
    },
    {
      kind: 'para',
      text: 'Class two: HALF-FORM. Here the first consonant loses its bar entirely and survives as a shortened HALF-FORM that sits obediently to the left of the second consonant. The taught witness is त्र: त\u2019s half-form sits before र, a small hooked shape carrying the t-sound, completed by the र to its right — one akshara, one beat: tr. Most high-frequency joins — द्व, स्व, स्थ, स्प, न्द, न्ध, म्प — are half-form builds, which is good news: learn to see the little left-hook and half the script\u2019s joins surrender at once.',
    },
    {
      kind: 'para',
      text: 'Class three: STACKED. Rare in the everyday dozen but famous: the two consonants pile vertically, one above the other. The taught witness is ज्ञ — ज sits above ञ, read top-down, one akshara, one beat: gy. Stacked joins announce themselves by their height: the glyph runs taller than its neighbours on the line, and the shirorekha, the headline that runs along the top of Hindi text, lifts to cover it.',
    },
    {
      kind: 'figure',
      caption: 'the halant\u2019s three join classes, taught with one witness each. VERTICAL-MERGE: क\u2019s vertical bar is absorbed where ष joins, building क्ष (क् + ष) — read in रक्षा rakshaa. HALF-FORM: त\u2019s half-form sits before र, building त्र (त् + र) — read in पत्र patra. STACKED: ज sits above ञ, building ज्ञ (ज् + ञ) — read in ज्ञान gyaan. In every panel the halant ् fires first and the renderer fuses the pair into one footprint.',
      svg: hin1CFig1({
        aria: 'Three panels showing the halant join classes: vertical-merge where k plus a halant and sha fuse into ksha as in rakshaa; half-form where the half form of ta sits before ra making tra as in patra; and stacked where ja sits above nya making gya as in gyaan.',
      }),
    },
    {
      kind: 'para',
      text: 'The classes are lenses, not boxes. One conjunct may be drawn slightly differently across fonts — क्ष itself is sometimes rendered more half-form than merge — and the reading result is identical: one akshara, one beat. Do not spend exam energy arguing a glyph\u2019s class; spend it on the census. What the classes buy you is speed of recognition: vertical stub, left hook, or extra height — each visual signature tells your eye where one consonant ended and its partner began.',
    },
    {
      kind: 'table',
      caption: 'The three join classes with their taught witnesses and visual signatures.',
      head: ['Class', 'Mechanism', 'Taught witness', 'Visual signature'],
      rows: [
        ['vertical-merge', 'the first consonant\u2019s vertical bar is absorbed where the second joins', 'क्ष (क् + ष)', 'a stub where क\u2019s spine used to be'],
        ['half-form', 'the first consonant loses its bar; its shortened half-form sits to the left of the second', 'त्र (त् + र)', 'the little left hook before the partner'],
        ['stacked', 'the two consonants pile vertically, one above the other', 'ज्ञ (ज् + ञ)', 'extra height — ज above ञ, read top-down'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. the taught dozen                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The taught dozen: twelve conjuncts with witnesses' },
    {
      kind: 'para',
      text: 'The script permits hundreds of conjuncts, but a beginner\u2019s load is carried by a small taught set, and this course pins exactly twelve — the conjunct dozen. Each comes with its build (which consonants, joined by which halants) and a witness word: a real, high-frequency Hindi word in which it works. Learn the pair, not the bare glyph: a conjunct met in isolation is trivia, a conjunct met inside रक्षा or ज्ञान is reading.',
    },
    {
      kind: 'para',
      text: 'Start with the famous pair of clans. The sibilant clan leads with क्ष (क् + ष), whose witness रक्षा (rakshaa, protection) is one of the most common conjunct words in the language; the retroflex s-sound ष sits inside it, the letter you met in 1.2\u2019s varga table. The r-clan follows: त्र (त् + र) with पत्र (patra, letter), and श्र (श् + र) with श्रम (shram, labour) — both half-form builds, the first consonant hooking onto र. Note the honest spelling of श्रम: श plus halant plus र, drawn with श\u2019s own half-form; there is no new letter here, only the join.',
    },
    {
      kind: 'para',
      text: 'The v-clan and the s-clan fill the middle of the dozen. द्व (द् + व) reads in द्वार (dvaar, door) and स्व (स् + व) in स्वर (swar, voice) — both half-forms riding व. Then स partners twice: स्थ (स् + थ) in स्थान (sthaan, place) and स्प (स् + प) in स्पर्श (sparsh, touch). The स half-form is the workhorse of Sanskrit-borrowed vocabulary, and स्थान alone will meet you in every place-name and every compound the exam papers print.',
    },
    {
      kind: 'para',
      text: 'Finally the nasal partners, four joins that lead with the varga nasals from 1.2\u2019s fifth column: न्द (न् + द) in गन्दा (gandaa, dirty), न्ध (न् + ध) in बन्धन (bandhan, bond), म्प (म् + प) in सम्पूर्ण (sampurn, complete), and न्न (न् + न) in अन्न (ann, grain). The nasal leads, the halant binds, the partner follows — and this quartet is the bridge to the second half of this lesson, where the nasals return on their own terms. Keep the whole dozen in view below; the gallery figure and the register table carry the same twelve, twice, because conjuncts are learned by circulation, not by a single reading.',
    },
    {
      kind: 'figure',
      caption: 'the taught dozen as a gallery of twelve cells: each cell carries the conjunct, its build (the halant\u2019d parts), and its witness word with transliteration and gloss. क्ष क् + ष in रक्षा rakshaa \u2018protection\u2019; त्र त् + र in पत्र patra \u2018letter\u2019; ज्ञ ज् + ञ in ज्ञान gyaan \u2018knowledge\u2019; श्र श् + र in श्रम shram \u2018labour\u2019; द्व द् + व in द्वार dvaar \u2018door\u2019; स्व स् + व in स्वर swar \u2018voice\u2019; स्थ स् + थ in स्थान sthaan \u2018place\u2019; स्प स् + प in स्पर्श sparsh \u2018touch\u2019; न्द न् + द in गन्दा gandaa \u2018dirty\u2019; न्ध न् + ध in बन्धन bandhan \u2018bond\u2019; म्प म् + प in सम्पूर्ण sampurn \u2018complete\u2019; न्न न् + न in अन्न ann \u2018grain\u2019.',
      svg: hin1CFig2({
        aria: 'A gallery of twelve cells, one per taught conjunct: ksha from k plus halant plus sha in rakshaa protection; tra from t plus halant plus ra in patra letter; gya from ja plus halant plus nya in gyaan knowledge; shra in shram labour; dva in dvaar door; sva in swar voice; stha in sthaan place; spa in sparsh touch; nda in Gandaa dirty; ndha in bandhan bond; mpa in sampurn complete; and nna in ann grain.',
      }),
    },
    {
      kind: 'para',
      text: 'Two reading habits, drilled from here to the exam corner. First: read the join as one beat — never ka-sha for क्ष, never ta-ra for त्र. The beat count is the akshara count, and the akshara count is what dictionaries, rhymes and reading speed are built on. Second: when an unfamiliar join blocks a word, rebuild it — strip the matras, find the halants, name the parts — and the word usually resolves to a dozen member or a near neighbour. The next section turns that rescue manoeuvre into an explicit census.',
    },
    {
      kind: 'table',
      caption: 'The conjunct dozen register: build, witness, transliteration, meaning. This table is the exam\u2019s vocabulary backbone for lesson 1.3.',
      head: ['Conjunct', 'Build', 'Witness word', 'Transliteration', 'Meaning'],
      rows: [
        ['क्ष', 'क् + ष', 'रक्षा', 'rakshaa', 'protection'],
        ['त्र', 'त् + र', 'पत्र', 'patra', 'letter'],
        ['ज्ञ', 'ज् + ञ', 'ज्ञान', 'gyaan', 'knowledge'],
        ['श्र', 'श् + र', 'श्रम', 'shram', 'labour'],
        ['द्व', 'द् + व', 'द्वार', 'dvaar', 'door'],
        ['स्व', 'स् + व', 'स्वर', 'swar', 'voice'],
        ['स्थ', 'स् + थ', 'स्थान', 'sthaan', 'place'],
        ['स्प', 'स् + प', 'स्पर्श', 'sparsh', 'touch'],
        ['न्द', 'न् + द', 'गन्दा', 'gandaa', 'dirty'],
        ['न्ध', 'न् + ध', 'बन्धन', 'bandhan', 'bond'],
        ['म्प', 'म् + प', 'सम्पूर्ण', 'sampurn', 'complete'],
        ['न्न', 'न् + न', 'अन्न', 'ann', 'grain'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 4. the one-akshara census                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The one-akshara census' },
    {
      kind: 'para',
      text: 'Here is the honesty test that separates a reader from a glyph-gawker: how many akshara does a conjunct word hold? The answer this lesson defends, against the constant temptation of the eyes, is that a conjunct counts as ONE akshara — however many letter-glyphs went into it. रक्षा = र + क्षा = 2, because क्षा (the conjunct carrying the aa matra) is a single akshara. पत्र = प + त्र = 2. ज्ञान = ज्ञा + न = 2. The join collapsed two consonants into one beat, and the census must respect the collapse.',
    },
    {
      kind: 'para',
      text: 'The showpiece of the census is स्वच्छ (swachh, clean): six letter-glyphs on the page — स, ्, व, च, ्, छ — and just 2 akshara. The first halant binds स to व: cluster स्व, akshara one. The second binds च to छ: cluster च्छ, akshara two. No matras trail either cluster. Six glyphs, two beats of sound, two akshara — and if you counted three or four or six, you were counting the paint, not the music. The same audit runs across the working set: स्पष्ट = स्प + ष्ट = 2; द्वार = द्वा + र = 2; श्रम = श्र + म = 2; मित्र = मि + त्र = 2 — eight identities in all, each one a word that joins from exactly its listed akshara.',
    },
    {
      kind: 'equation',
      latex: '\\text{स्वच्छ} = \\text{स्व} + \\text{च्छ} = 2',
      note: 'The census sentence: six letter-glyphs, two halant-bound clusters, two akshara. Written length is measured in glyphs; reading length is measured in akshara — and the two numbers disagree by exactly the number of halants at work.',
    },
    {
      kind: 'derivation',
      title: 'Derivation 2 — the census algorithm',
      statement: 'Split स्वच्छ into its akshara and count them, using a procedure that works on any conjunct word.',
      steps: [
        { label: 'List the glyphs', explanation: 'स, ्, व, च, ्, छ — six letter-glyphs. This is the WRITTEN length, and it is where the naive count stops.' },
        { label: 'Bind at the first halant', explanation: 'A halant fuses its consonant to the next: स + ् + व forms the cluster स्व. That cluster is one akshara — no vowel of its own was killed that the cluster does not replace.' },
        { label: 'Bind at the second halant', explanation: 'च + ् + छ forms the cluster च्छ — the second akshara. The two clusters are independent: no halant joins व to च, so no larger fusion is licensed.' },
        { label: 'Attach the matras', explanation: 'Any matra or nasal sign rides the cluster to its left. Here none trail; in द्वार the aa matra rides the द्व cluster to make द्वा.' },
        { label: 'Count the clusters', explanation: 'स्व, च्छ — two akshara. The census: six glyphs, two akshara, two beats of sound. The gap between the two numbers is the halants\u2019 work.' },
      ],
      result: 'स्वच्छ = स्व + च्छ = 2 akshara — six letter-glyphs, two halant-bound clusters, two reading beats.',
    },
    {
      kind: 'formula',
      name: 'The akshara census law',
      latex: '\\text{akshara} = \\text{halant-bound glyph cluster} + \\text{matras}',
      note: 'One akshara = one cluster of consonants bound by halants, plus whatever matras or nasal signs ride it. Count clusters, not glyphs: स्पष्ट = स्प + ष्ट = 2, द्वार = द्वा + र = 2, श्रम = श्र + म = 2, मित्र = मि + त्र = 2.',
    },
    {
      kind: 'example',
      title: 'Example 2 — the eight-word census sweep',
      steps: [
        'Take the working set of eight census words and run the cluster count on each; the claim under test: every one lands on exactly 2 akshara.',
        'रक्षा: र stands bare; the halant binds क to ष and the aa matra rides the cluster — र + क्षा = 2.',
        'पत्र: प bare, त\u2019s half-form fused to र — प + त्र = 2. ज्ञान: the stacked ज्ञ carries the aa matra; न stands bare — ज्ञा + न = 2.',
        'स्वच्छ: स्व + च्छ = 2. स्पष्ट: स\u2019s half-form joins प (स्प), ष\u2019s joins ट (ष्ट) — स्प + ष्ट = 2.',
        'द्वार: द्वा + र = 2. श्रम: श्र + म = 2. मित्र: the i matra rides bare म, then the conjunct — मि + त्र = 2.',
        'Check the sweep: eight words, eight counts of 2 — the conjunct counts once, every time, no exceptions in the working set.',
      ],
      answer: 'eight words — रक्षा, पत्र, ज्ञान, स्वच्छ, स्पष्ट, द्वार, श्रम, मित्र — each exactly 2 akshara',
    },
    {
      kind: 'para',
      text: 'Why insist on the census so hard? Because everything downstream prices in akshara, not glyphs. Dictionaries alphabetise and hyphenate by akshara. Poetry scans by beats, and a miscounted conjunct wrecks the metre. Reading speed is a beat-rate, and a reader who counts ka-sha for क्ष reads Hindi at half tempo with a stutter. And the exam\u2019s unseen passages, as the exam corner will show, are seeded with exactly the dozen above — a reader who censuses correctly converts that density from an obstacle into free marks.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the schwa-deletion ladder                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The schwa-deletion ladder' },
    {
      kind: 'para',
      text: 'The census counts what is WRITTEN. Speech then edits. The Hindi ear drops a word-final inherent a — the schwa — in running talk, and the drop changes the beat count: कमल (kamal, lotus) is written as three akshara, क-म-ल, pronounced kə-mə-lə in careful isolation; spoken, the final अ falls away and the word comes out [kəməl] — two syllables. The written census says 3; the spoken census says 2. Both numbers are true; they measure different instruments.',
    },
    {
      kind: 'para',
      text: 'The ladder has a small family of witnesses. नगर (nagar, town): written nə-gə-rə, three akshara; spoken [nəgər] — two syllables. मित्र (the census word from the sweep): written मि + त्र, two akshara, mi-tə-rə in the careful reading; spoken [mitr] — a single crushed syllable. Each witness shows the same honest gap: spoken syllables sit below written akshara. This is the reading craft\u2019s first honesty — the page is not a tape recording of the mouth, and a fluent reader carries both counts without confusing them.',
    },
    {
      kind: 'figure',
      caption: 'the schwa-deletion ladder. Main rung: कमल written as three akshara क म ल (kə-mə-lə); the word-final अ drops in speech; spoken [kəməl], two syllables kə-məl. Side rungs: नगर nə-gə-rə, three akshara written, spoken [nəgər] — two syllables; मित्र mi-tə-rə, two akshara written, spoken [mitr] — one syllable. Spoken syllables sit below written akshara throughout.',
      svg: hin1CFig3({
        aria: 'A ladder from writing to speech: kamal written as three akshara ka ma la, the final a drops in speech, spoken kamal with two syllables; at the side, nagar three akshara spoken nagar in two syllables, and mitra two akshara spoken mitr in one syllable.',
      }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The ladder\u2019s edge: only the word-final अ',
      text: 'The taught rule is deliberately narrow: the WORD-FINAL अ drops in speech. कमल keeps its middle mə — kə-mə-lə collapses to kə-məl, not kml. Learners who generalise the rule and start swallowing mid-word inherent vowels produce [kam l] soup that native listeners must decode word by word. Say the ladder honestly: final schwa deletes, medial schwas stay. (The deeper medial-deletion patterns of fast colloquial speech are real linguistics, but they are dialect matters — not exam Hindi, and not this course\u2019s register.)',
    },
    {
      kind: 'formula',
      name: 'The schwa ladder law',
      latex: '\\text{written akshara} \\geq \\text{spoken syllables}',
      note: 'The word-final अ drops in speech, so the spoken syllable count never exceeds the written akshara count: कमल 3 → [kəməl] 2; नगर 3 → [nəgər] 2; मित्र 2 → [mitr] 1. Words with no final अ — किताबें, गन्दा — hold their count.',
    },
    {
      kind: 'para',
      text: 'Notice what the ladder does NOT touch. Words that end in a consonant, a matra vowel, or a nasal sign keep their written count in speech: किताबें (kitaabeṃ, books) is three akshara written and ki-taa-beṃ, three syllables, spoken; गन्दा (gandaa) is ग + न्दा, two akshara written and gan-daa, two syllables, spoken — though note the honest footnote that the न्द cluster re-splits across the syllables in speech: the counts match while the boundaries shift. The ladder is a scalpel, not a flood. Run it on the final position only, and the census stays intact.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the nasals return                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The nasals return: the fifth column meets its partners' },
    {
      kind: 'para',
      text: 'Lesson 1.2 gave the nasals their seats: ङ, ञ, ण, न, म — the fifth column of each varga, one nasal per articulation row. This lesson has already smuggled four of the five back onto the page inside conjuncts. When a nasal precedes another consonant, it wears the halant like any consonant: न् + द = न्द (the न half-form before द, as in गन्दा gandaa), न् + ध = न्ध (as in बन्धन bandhan), न् + न = न्न (as in अन्न ann — the rare double, both consonants dental), and म् + प = म्प (as in सम्पूर्ण sampurn — the labial nasal leading its own varga\u2019s voiceless member).',
    },
    {
      kind: 'para',
      text: 'Hear what the join does to the sound. In गन्दा the nasal does not get its own syllable — it fuses into the d: gan-daa, not ga-n-daa. In सम्पूर्ण the m melts into the following p: sam-purn. Nasal-plus-consonant clusters are among the densest seams in Hindi vocabulary, because the Sanskrit register that feeds formal Hindi loves them: बन्धन \u2018bond\u2019, अन्न \u2018grain\u2019, सम्पूर्ण \u2018complete\u2019, and dozens of their kin. When you meet an unfamiliar long word in an exam passage, checking for a leading nasal-plus-consonant join is one of the highest-yield moves available.',
    },
    {
      kind: 'para',
      text: 'And the nasals have a second life that involves no consonant at all — a life as pure marks floating above the line, nasalising vowels directly. That is the nasalisation trio, the subject of the next section: three signs, each a different bargain between the nose and the page. Recall them from the top of 1.1\u2019s school census — the 13-vowel chart counted अं and अः as vowels in their own right — and now give each sign its full file.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the nasalisation trio                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The nasalisation trio: ं, ँ, ः' },
    {
      kind: 'para',
      text: 'Above the writing line hang three signs that every reader must tell apart at a glance, because each carries a different sound and — in one famous pair — different grammar. The anusvara ं is a single dot. The chandrabindu ँ is a moon-crescent bearing its own dot. The visarga ः is a pair of dots to the right. They look like a typographer\u2019s joke; they are in fact three distinct tools, and the skill of this section is knowing which tool each word reaches for.',
    },
    {
      kind: 'para',
      text: 'The ANUSVARA ं is the everyday nasal: a dot that folds a nasal hum into the vowel it sits above. Its witness list is everywhere in beginner Hindi: हैं (haiṃ, \u2018are\u2019), अंगूर (aṃguur, \u2018grapes\u2019), अंदर (aṃdar, \u2018inside\u2019), किताबें (kitaabeṃ, \u2018books\u2019). Before a consonant, the anusvara commonly stands in for the nasal consonant that matches the following sound — the m in aṃguur, the n in aṃdar — which is why the dot reads so naturally where a full nasal letter would clunk. At word-end it simply nasalises: haiṃ.',
    },
    {
      kind: 'para',
      text: 'The CHANDBINDU ँ — the moon-dot — is the traditional sign for nasalisation riding directly on a bare vowel. Its rule-of-thumb is the one this course pins: the chandrabindu rides the short-a/aa/u/uu vowel line — अ, आ, उ, ऊ. Its witnesses are exactly the words where you feel that: मैँ (maiṃ, \u2018I\u2019), हूँ (huṃ, \u2018am\u2019), यहाँ (yahāṃ, \u2018here\u2019), माँ (maaṃ, \u2018mother\u2019), आँख (aaṃkh, \u2018eye\u2019), गाँव (gaaṃv, \u2018village\u2019). Elsewhere the anusvara does the work. Modern typing, it must be said honestly, substitutes ं freely and generously — keyboards reach for the dot because it is one key — but ँ stays required after अ, आ, उ and ऊ for natural reading, and printed Hindi keeps the moon-dot alive in exactly those words. One charming exception to memorise early: मैँ (maiṃ) is written with the chandrabindu despite riding the ै vowel — the most common word in the language simply refuses the rule-of-thumb, and every font honours it.',
    },
    {
      kind: 'para',
      text: 'The VISARGA ः — the two dots — is not a nasal at all: it is a breathy h, a puff of air after a vowel, the ghost of Sanskrit\u2019s final consonants. Its witnesses are bookish by design: दुःख (duḥkh, \u2018sorrow\u2019) and पुनः (punaḥ, \u2018again\u2019). Say दुःख slowly and the h makes itself heard between the u and the kh. The visarga belongs mostly to the Sanskrit register — loan vocabulary, proverbs, formal writing — and 1.1\u2019s school census counted it (as अः) among the 13 vowels. Practical reading rule: when you meet ः, breathe; when you meet ं or ँ, hum.',
    },
    {
      kind: 'figure',
      caption: 'the nasalisation trio with their word witnesses. ANUSVARA ं: हैं haiṃ \u2018are\u2019, अंगूर aṃguur \u2018grapes\u2019, अंदर aṃdar \u2018inside\u2019, किताबें kitaabeṃ \u2018books\u2019 — the everyday nasal, before consonants and at word-end. CHANDBINDU ँ: rides the अ आ उ ऊ vowel line; witnesses मैँ maiṃ \u2018I\u2019, हूँ huṃ \u2018am\u2019, यहाँ yahāṃ \u2018here\u2019, माँ maaṃ \u2018mother\u2019, आँख aaṃkh \u2018eye\u2019, गाँव gaaṃv \u2018village\u2019; modern typing substitutes ं freely, but ँ after अ आ उ ऊ still reads naturally. VISARGA ः: दुःख duḥkh \u2018sorrow\u2019, पुनः punaḥ \u2018again\u2019 — the breathy h of the Sanskrit register.',
      svg: hin1CFig4({
        aria: 'Three panels for the nasalisation signs: the anusvara dot with witnesses haim, anguur, andar and kitaaben; the chandrabindu moon-dot with the vowel line a, aa, u, uu and witnesses main, hum, yahaan, maan, aankh and gaav; and the visarga two dots with witnesses duhkha and punaha.',
      }),
    },
    {
      kind: 'terms',
      items: [
        { term: 'anusvara ं', def: 'The single dot that folds a nasal hum into the preceding vowel; the everyday nasal sign. Witnesses: हैं haiṃ \u2018are\u2019, अंगूर aṃguur \u2018grapes\u2019, अंदर aṃdar \u2018inside\u2019, किताबें kitaabeṃ \u2018books\u2019.' },
        { term: 'chandrabindu ँ', def: 'The moon-dot for nasalisation on the अ आ उ ऊ vowel line. Witnesses: मैँ maiṃ, हूँ huṃ, यहाँ yahāṃ, माँ maaṃ, आँख aaṃkh, गाँव gaaṃv. (मैँ is the cherished exception.)' },
        { term: 'visarga ः', def: 'The two dots marking a breathy h after a vowel — the Sanskrit register\u2019s sign. Witnesses: दुःख duḥkh \u2018sorrow\u2019, पुनः punaḥ \u2018again\u2019. Not a nasal: breathe, do not hum.' },
        { term: 'phonemic witness', def: 'A minimal pair that proves a sign carries meaning: है hai \u2018is\u2019 vs हैं haiṃ \u2018are\u2019 — one anusvara flips singular into plural.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Do not \u201ccorrect\u201d the moon-dot',
      text: 'Because modern typing substitutes ं everywhere, autocorrect and casual chat often ship माँ as मां and हूँ as हूं. For your own reading, do not assume the moon-dot is a typo: after अ, आ, उ and ऊ the chandrabindu ँ is the natural, traditionally correct sign, and printed Hindi — newspapers, NCERT textbooks, exam papers — still uses it. When YOU type, match the register you are imitating; when you READ, respect the moon. The one sign you should never swap: the visarga ः for either nasal — दुःख with a dot would simply be a different (wrong) word.',
    },
    {
      kind: 'example',
      title: 'Example 3 — building मैँ, the moon-dot\u2019s flagship',
      steps: [
        'Take the parts in order: the consonant म; the vowel sign ै (the matra of ऐ, the ai vowel); the chandrabindu ँ.',
        'Bind the matra: म + ै = मै — the consonant now says mai, one akshara.',
        'Add the nasal: ँ rides the akshara, folding the hum into the vowel — मैँ.',
        'Census: one akshara (मै) plus one nasal sign; the sign does not create a new akshara, it recolours the one beneath it.',
        'Check the gloss: मैँ = maiṃ, \u2018I\u2019 — the most frequent word in the language, and the everyday exception to the अ आ उ ऊ rule-of-thumb, wearing the moon-dot on ै.',
      ],
      answer: 'म + ै + ँ = मैँ (maiṃ, \u2018I\u2019) — one akshara, one nasal sign riding it',
      figures: [
        {
          caption: 'The build of मैँ: the consonant म, plus the ै matra (the sign of ऐ), plus the chandrabindu ँ — fusing to मैँ maiṃ \u2018I\u2019. One akshara, one nasal sign riding it.',
          svg: hin1CS3({
            aria: 'A build chain: the consonant ma, plus the ai matra, plus the chandrabindu moon dot, equals main meaning I, one akshara with one nasal sign.',
          }),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One sign flips the number',
      text: 'Here is the phonemic argument in one breath: है (hai) means \u2018is\u2019; हैं (haiṃ) means \u2018are\u2019. The two words differ by exactly one anusvara — and that dot is the whole difference between singular and plural, between pointing at one book (यह किताब है) and a shelf of them (ये किताबें हैं). A sign you might have skimmed as decoration is load-bearing grammar. This is what it means for a script to be phonemic in its diacritics: the small marks are not style, they are meaning — and the exam\u2019s comprehension passages will not forgive a skipped dot.',
    },

    /* -------------------------------------------------------------- */
    /* 8. the phonemic witness, drilled                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The phonemic witness, drilled' },
    {
      kind: 'para',
      text: 'The है/हैं pair deserves drilling because it sits inside the first sentences you will ever read in 1.4\u2019s graded passage — and because it generalises. The same anusvara flips number across the present of होना: है (hai, is) against हैं (haiṃ, are). It also marks oblique plurals: किताबें (kitaabeṃ, books) against लड़कियों-class forms, and the postpositions you met in 1.1\u2019s sight words: में (meṃ, \u2018in\u2019) and नहीं (nahiṃ, \u2018not\u2019). A reader who has trained the eye to catch the dot reads those sight words correctly at speed; a reader who has not will confuse \u2018in\u2019 with मे and \u2018not\u2019 with नही — and the sentence\u2019s meaning quietly derails.',
    },
    {
      kind: 'para',
      text: 'So the drill is simple and ruthless: whenever a Hindi word you are reading ends in a vowel-ish sound with something hovering above it, ask which hoverer it is. Dot alone — anusvara: hum. Moon and dot — chandrabindu: hum, and check the vowel line beneath (अ आ उ ऊ expect the moon). Two dots — visarga: breathe. Three questions, three different sounds, one glance. With the dozen conjuncts from the first half of the lesson and the trio from this one, every dense-looking word in an unseen passage now has a decode path.',
    },

    /* -------------------------------------------------------------- */
    /* 9. the exam corner                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where 1.3 meets the paper',
      text: 'CBSE Hindi Core (आधार code 302) builds its अपठित बोध (unseen-comprehension) work from passages whose density of संयुक्ताक्षर — conjunct akshara — is the reading gate: a passage full of रक्षा-class words is trivial for a reader who censuses joins and opaque for one who counts letters. CUET(UG) 2026 Hindi runs 50 questions in 60 minutes with +5 for a correct answer and −1 for a wrong one; its vocabulary questions lean hard on conjunct words of the dozen\u2019s class — स्थान, स्पर्श, ज्ञान, सम्पूर्ण are the exact register the section probes. The census habit converts both: count akshara, not glyphs, and read the nasal signs as grammar.',
    },
    {
      kind: 'para',
      text: 'Two tactics convert this lesson directly into marks. First, the vocabulary sweep: the dozen\u2019s witnesses are high-frequency exam vocabulary — पत्र \u2018letter\u2019, ज्ञान \u2018knowledge\u2019, श्रम \u2018labour\u2019, द्वार \u2018door\u2019, स्वर \u2018voice\u2019, स्थान \u2018place\u2019, स्पर्श \u2018touch\u2019 — and recognising the conjunct is usually the same act as recognising the meaning, because the join is the word\u2019s most distinctive feature. Second, the nasal check in comprehension: है against हैं decides whether a statement is about one thing or several — more than one CUET-style inference question has turned on exactly that dot. The table below lines up the exam surfaces with the reading move each demands.',
    },
    {
      kind: 'table',
      caption: 'The exam lean: where conjunct and nasal reading is directly priced.',
      head: ['Exam surface', 'What it carries', 'The reading move'],
      rows: [
        ['CBSE Hindi Core (code 302) अपठित बोध', 'passages dense with संयुक्ताक्षर', 'census the joins — count akshara, not glyphs'],
        ['CUET(UG) 2026 Hindi: 50 Q, 60 min, +5/−1', 'vocabulary questions lean on conjunct words', 'know the dozen\u2019s witnesses and glosses cold'],
        ['both papers, inference items', 'है/हैं and the nasal signs carry grammar', 'one glance: dot hums, moon hums on अ आ उ ऊ, two dots breathe'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. the bridge to 1.4                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The bridge to 1.4: the reading weeks' },
    {
      kind: 'para',
      text: 'Chapter 1\u2019s plan promised an eight-week ladder, and this lesson is rungs five and six: weeks 5–6, \u2018the conjuncts and the nasals\u2019. Everything the ladder built is now in your hands — the vowels and their matras (1.1), the consonant vargas and their nasals (1.2), and here the joins that fuse consonants plus the signs that nasalise vowels. What remains is application, and that is precisely lesson 1.4\u2019s job: the first reading weeks, where graded sentences and a real passage put the whole machinery to work.',
    },
    {
      kind: 'para',
      text: 'Lesson 1.4 will hand you twelve sight words — है and हैṃ already among them — and a graded passage built word by word on the akshara census you now own: every word\u2019s join count pinned, every line\u2019s total audited, the whole passage summing to 33 akshara over 16 words. It will also bridge the script to IAST, the scholarly transliteration, so that dictionaries and grammar books open to you. The passage itself is gentle — यह एक किताब है territory — but it will be read the honest way: akshara counted, nasals hummed, final schwas dropped. You are, as of this page, holding the complete decoding kit for Devanagari prose.',
    },
    {
      kind: 'list',
      items: [
        'the twelve sight words of the first reading weeks — including है hai, हैं haiṃ, में meṃ, नहीं nahiṃ',
        'the graded passage: four lines, sixteen words, 33 akshara — every join and nasal sign audited',
        'the IAST bridge: every vowel and consonant mapped to its scholarly transliteration',
        'the eight-week ladder closing: weeks 7–8, sight words and the first passages',
      ],
    },

    /* -------------------------------------------------------------- */
    /* quiz                                                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the conjuncts and the nasals',
      items: [
        {
          q: 'What exactly does the halant ् do to a consonant?',
          options: [
            'It adds a long aa sound to the consonant',
            'It doubles the consonant for emphasis',
            'It kills the inherent a, letting two consonants fuse into one akshara',
            'It nasalises the vowel riding above the consonant',
            'It marks a breathy h after the vowel',
          ],
          answer: 2,
          explain: 'The halant is the akshara\u2019s off-switch: क carries an inherent a and reads ka; add ् and क् is a bare k-sound that must join the next consonant — क् + ष = क्ष, two consonants, ONE akshara. Strike "It adds a long aa sound to the consonant": the long aa is the matra ा of Lesson 1.1, an entirely different sign. Strike "It doubles the consonant for emphasis": doubling appears only inside joins like न्न in अन्न, never as the halant\u2019s own effect. Strike "It nasalises the vowel riding above the consonant": that is the anusvara ं, as in हैं haiṃ. Strike "It marks a breathy h after the vowel": that is the visarga ः, as in दुःख duḥkh. Only the kill-and-fuse description matches the glyph.',
        },
        {
          q: 'स्वच्छ (swachh, clean) shows six letter-glyphs: स, ्, व, च, ्, छ. How many akshara does it hold?',
          options: [
            'six akshara — one per glyph',
            'three akshara — one per visible stroke group',
            'two akshara — स्व + च्छ',
            'one fused akshara — everything chains',
            'four akshara — two per cluster half',
          ],
          answer: 2,
          explain: 'Run the census: the first halant binds स to व — the cluster स्व is akshara one; the second binds च to छ — the cluster च्छ is akshara two; no matras trail. So स्वच्छ = स्व + च्छ = 2. Strike "six akshara — one per glyph": it counts letters, not akshara — the halants are joins, not syllable-starts. Strike "three akshara — one per visible stroke group": the renderer draws two fused glyphs, not three; visual strokes are not beats. Strike "one fused akshara — everything chains": a full chain would need a halant between व and च, which the spelling does not carry. Strike "four akshara — two per cluster half": no such halving rule exists in the script.',
        },
        {
          q: 'Which word is written with the chandrabindu ँ?',
          options: [
            'माँ (maaṃ, mother)',
            'हैं (haiṃ, are)',
            'दुःख (duḥkh, sorrow)',
            'अंगूर (aṃguur, grapes)',
            'कमल (kamal, lotus)',
          ],
          answer: 0,
          explain: 'The chandrabindu ँ rides the अ आ उ ऊ vowel line, and माँ (maaṃ, mother) nasalises a long aa — the moon-dot\u2019s home ground. Strike "हैं (haiṃ, are)": it wears the anusvara ं, the everyday dot, not the moon. Strike "दुःख (duḥkh, sorrow)": its sign is the visarga ः — a breathy h, not a nasal at all. Strike "अंगूर (aṃguur, grapes)": anusvara again — before the consonant ग, the single dot does the work. Strike "कमल (kamal, lotus)": it carries no nasal sign whatsoever — three clean akshara, क म ल, and the ladder later drops its final अ in speech.',
        },
        {
          q: 'रक्षा (rakshaa, protection) splits into which akshara?',
          options: [
            'र + क + षा — three akshara',
            'र + क्षा — two akshara',
            'रक् + षा — the halant hangs loose',
            'one fused akshara — the whole word joins',
            'र + क् + षा — three akshara',
          ],
          answer: 1,
          explain: 'The halant binds क to ष, and the aa matra rides the resulting cluster: क्षा is ONE akshara, so रक्षा = र + क्षा = 2. Strike "र + क + षा — three akshara": it counts the conjunct\u2019s two consonants separately — the entire point of the join is that they stopped being two. Strike "रक् + षा — the halant hangs loose": a split after the halant is illegal; the halant\u2019s only job is to bind forward to the next consonant. Strike "one fused akshara — the whole word joins": र stands bare before the cluster with no halant binding it, so nothing licenses the fusion. Strike "र + क् + षा — three akshara": a dangling क् mid-word is not an akshara at all — it is a vowelless fragment waiting for a partner.',
        },
        {
          q: 'है (hai) and हैं (haiṃ) differ by exactly one sign. What does that sign flip?',
          options: [
            'the tense — present becomes past',
            'the gender — masculine becomes feminine',
            'the politeness register — तु becomes आप',
            'the number — is becomes are',
            'nothing — they are spelling variants',
          ],
          answer: 3,
          explain: 'The anusvara ं is meaning-bearing: है hai is singular \u2018is\u2019; हैं haiṃ is plural \u2018are\u2019. One sign, one grammatical flip — the number. Strike "the tense — present becomes past": both forms sit in the present; the past would be था/थे. Strike "the gender — masculine becomes feminine": neither form marks gender; agreement with the noun does that. Strike "the politeness register — तु becomes आप": politeness lives in pronouns and forms like हो, not in this dot. Strike "nothing — they are spelling variants": the pair is the lesson\u2019s phonemic witness — skip the dot and you misread the sentence\u2019s number, one book becomes many.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — reading the joins, counting the akshara',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The off-switch. (a) What does the halant ् do to a consonant\u2019s inherent vowel? (b) Build the join क्ष from its two parts, naming every move.',
              solution: [
                'Sol. Recall 1.1\u2019s first law: every consonant letter carries an inherent a — क is read ka, never a bare k.',
                '(a) Take the switch: the halant ् kills that inherent a — क becomes क्, a bare k-sound with no vowel of its own.',
                '(b) Now the build, move by move: write क; add the halant ् (क → क्); append ष.',
                'Check the fusion: क् + ष = क्ष — the renderer fuses the vowelless first consonant with the vowel-bearing second into ONE akshara.',
                'Hence: the halant killed the inherent a, and the join reads as one beat — two consonants, one akshara.',
              ],
              answer: '(a) the halant kills the inherent a; (b) क् + ष = क्ष — two consonants, one akshara',
            },
            {
              q: 'Match each conjunct to its build and its witness: क्ष, त्र, ज्ञ, द्व, न्द.',
              solution: [
                'Sol. Split: five conjuncts, five builds — take them one at a time, halant first.',
                'क्ष = क् + ष — witness रक्षा (rakshaa, protection); the vertical-merge class.',
                'त्र = त् + र — witness पत्र (patra, letter); त\u2019s half-form sits before र.',
                'ज्ञ = ज् + ञ — witness ज्ञान (gyaan, knowledge); ज stacks above ञ.',
                'द्व = द् + व — witness द्वार (dvaar, door); and न्द = न् + द — witness गन्दा (gandaa, dirty).',
                'Check: each build rebinding its halant\u2019d parts reproduces the conjunct — the dozen\u2019s first five, matched.',
              ],
              answer: 'क्ष = क् + ष; त्र = त् + र; ज्ञ = ज् + ञ; द्व = द् + व; न्द = न् + द',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The रक्षा census. Split रक्षा (rakshaa, protection) into its akshara and count them.',
              solution: [
                'Sol. Split: scan the glyphs left to right — र, क, ्, ष, ा.',
                'Take the halant: it binds क to ष, so the pair is one cluster; the aa matra rides the cluster — क्षा.',
                'Now the count: र stands bare, क्षा stands fused — रक्षा = र + क्षा.',
                'Check the census: the conjunct counts ONCE — 2 akshara, not 3, whatever the letter count says.',
                'Hence: two beats of sound — ra-kshaa — and two akshara on the page.',
              ],
              figures: [
                {
                  caption: 'The रक्षा split: र stands bare; क्षा is one akshara — the halant-bound cluster क् + ष carrying the aa matra. Census: 2 akshara.',
                  svg: hin1CS1({
                    aria: 'The split of rakshaa into ra and kshaa, where kshaa is one akshara built from k, halant and sha carrying the long aa matra; the census reads two akshara.',
                  }),
                },
              ],
              answer: 'रक्षा = र + क्षा = 2 akshara',
            },
            {
              q: 'The स्वच्छ audit. स्वच्छ (swachh, clean) shows six letter-glyphs: स, ्, व, च, ्, छ. Count its akshara and explain the gap.',
              solution: [
                'Sol. Take the glyphs first: six of them — the written length.',
                'Bind at the first halant: स + ् + व fuses into the cluster स्व — akshara one.',
                'Bind at the second: च + ् + छ fuses into the cluster च्छ — akshara two.',
                'So: स्वच्छ = स्व + च्छ = 2 akshara.',
                'Check the gap: six glyphs, two akshara — the difference is exactly the two halants\u2019 work; count clusters, not paint.',
              ],
              figures: [
                {
                  caption: 'The स्वच्छ audit on two bars: six letter-glyphs written, two akshara read; beneath, the split स्व + च्छ. One bar unit = one glyph.',
                  svg: hin1CS2({
                    aria: 'Two bars for swachh: a long bar of six letter glyphs against a short bar of two akshara, with the word splitting into sva plus chchha; one bar unit equals one glyph.',
                  }),
                },
              ],
              answer: 'स्वच्छ = स्व + च्छ = 2 akshara — six glyphs, two beats',
            },
            {
              q: 'Rebuild and count. (a) Join the parts त् + र. (b) Split पत्र (patra, letter) into its akshara and give the count.',
              solution: [
                'Sol. Take the join first: त with a halant, then र — त् + र = त्र.',
                'Now the draw: त loses its vertical bar and its half-form sits before र — the half-form class.',
                '(b) Split the word: प stands bare; त्र stands fused — पत्र = प + त्र.',
                'Check the census: the conjunct counts once — 2 akshara.',
                'Hence: the build is त्र, the split is प + त्र, the count is 2.',
              ],
              answer: '(a) त् + र = त्र; (b) पत्र = प + त्र = 2 akshara',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The कमल ladder. Written: three akshara, क-म-ल, kə-mə-lə. Speak it and compare the two counts.',
              solution: [
                'Sol. Read the written census first: क, म, ल — three akshara, kə-mə-lə.',
                'Now apply the ladder: the word-final अ drops in speech.',
                'Take the result: kə-mə-lə collapses to [kəməl] — two syllables, kə-məl.',
                'Check the edge: the middle mə stays — the ladder is final-only, not a flood.',
                'Hence: written 3 akshara; spoken 2 syllables — the spoken census sits below the written one.',
              ],
              answer: 'written 3 akshara (kə-mə-lə); spoken [kəməl] — 2 syllables (kə-məl)',
            },
            {
              q: 'Run the ladder on नगर (nagar, town) and मित्र (the census word; friend). Give each word\u2019s written count and spoken form.',
              solution: [
                'Sol. Take नगर: written nə-gə-rə — three akshara, न ग र.',
                'The final अ drops: [nəgər] — two syllables, nə-gər.',
                'Now मित्र: written मि + त्र — two akshara; the careful reading is mi-tə-rə.',
                'The final अ drops again: [mitr] — a single crushed syllable, mi-tr.',
                'Check the pattern: 3 → 2, then 2 → 1 — spoken syllables sit below written akshara both times.',
              ],
              figures: [
                {
                  caption: 'Two more rungs: नगर nə-gə-rə (3 akshara written) drops to [nəgər] — 2 syllables; मित्र mi-tə-rə (2 akshara written) drops to [mitr] — 1 syllable.',
                  svg: hin1CS4({
                    aria: 'Two ladder rows: nagar written as three akshara nə-gə-rə, spoken nagar in two syllables; mitra written as two akshara mi-tə-rə, spoken mitr in one syllable.',
                  }),
                },
              ],
              answer: 'नगर: 3 akshara → [nəgər], 2 syllables; मित्र: 2 akshara → [mitr], 1 syllable',
            },
            {
              q: 'The स्वर-स्थान census. Count the akshara of स्वर (swar, voice), और (aur, and) and स्थान (sthaan, place); then total the phrase स्वर और स्थान.',
              solution: [
                'Sol. Take स्वर: स\u2019s half-form joins व (स्व), र stands bare — स्व + र = 2 akshara.',
                'Take और: औ and र, no conjunct in sight — 2 akshara.',
                'Take स्थान: स joins थ (स्थ) and the aa matra rides the cluster (स्था); न stands bare — स्था + न = 2 akshara.',
                'Now the total: 2 + 2 + 2 = 6 akshara for the phrase.',
                'Check: no word in the phrase ends in a bare अ, so no schwa ladder applies — the written census stands.',
              ],
              answer: 'स्वर 2; और 2; स्थान 2; phrase total 2 + 2 + 2 = 6 akshara',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (CBSE अपठित बोध register). The word संयुक्ताक्षर (samyuktaakshar, \u2018conjunct\u2019) appears in a passage. How many akshara does it hold, and how many conjuncts work inside it?',
              solution: [
                'Sol. Scan the glyphs first: स, ं, य, ु, क, ्, त, ा, क, ्, ष, र — twelve glyphs.',
                'Bind: सं — स plus the anusvara, one akshara. यु — य with the u matra, one akshara.',
                'Bind the first halant: क् + ता — the cluster क्ता, one akshara carrying the aa matra.',
                'Bind the second: क् + ष — the cluster क्ष, one akshara. Then र stands bare — one akshara.',
                'Take the census: सं · यु · क्ता · क्ष · र — 5 akshara; the conjuncts at work are क्त and क्ष — 2 conjuncts.',
                'Check the exam point: the word \u2018conjunct\u2019 is itself a two-conjunct word — the density the अपठित बोध passages carry.',
              ],
              answer: 'संयुक्ताक्षर = सं + यु + क्ता + क्ष + र = 5 akshara, with 2 conjuncts (क्त, क्ष)',
            },
            {
              q: 'Exam-style (CUET vocabulary register). Give the meaning of each: रक्षा, पत्र, ज्ञान, स्पर्श — and name the conjunct each carries.',
              solution: [
                'Sol. Read each word through its join — the conjunct is the meaning\u2019s handle.',
                'रक्षा: the conjunct क्ष (क् + ष); the word means \u2018protection\u2019 — rakshaa.',
                'पत्र: the conjunct त्र (त् + र); \u2018letter\u2019 — patra.',
                'ज्ञान: the stacked conjunct ज्ञ (ज् + ञ); \u2018knowledge\u2019 — gyaan.',
                'स्पर्श: the conjunct स्प (स् + प); \u2018touch\u2019 — sparsh.',
                'Check the sweep: four words, four dozen members — क्ष, त्र, ज्ञ, स्प — the exact register CUET\u2019s vocabulary items probe.',
              ],
              answer: 'रक्षा protection (क्ष); पत्र letter (त्र); ज्ञान knowledge (ज्ञ); स्पर्श touch (स्प)',
            },
            {
              q: 'Exam-style (grammar register). Fill in है or हैं and state what the sign does: (a) यह किताब ___ । (b) ये किताबें ___ ।',
              solution: [
                'Sol. Ask the number question first: one book or several?',
                '(a) यह किताब — \u2018this book\u2019, singular: the form is है (hai, \u2018is\u2019) — no nasal sign.',
                '(b) ये किताबें — \u2018these books\u2019, plural: the form is हैं (haiṃ, \u2018are\u2019) — the anusvara ं rides the vowel.',
                'Check the witness: the two forms differ by exactly one sign, and that sign flips the number.',
                'Hence: the dot is grammar — read it, never skim it.',
              ],
              answer: '(a) है; (b) हैं — the anusvara flips singular into plural',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The chandrabindu register. For each word, choose the natural nasal sign (ं or ँ) and justify with the rule-of-thumb: माँ, हूँ, यहाँ, गाँव, आँख; अंगूर, अंदर, हैं, किताबें.',
              solution: [
                'Sol. State the rule-of-thumb: the chandrabindu ँ rides the अ आ उ ऊ vowel line; elsewhere, the anusvara ं.',
                'Take the aa/uu line first: माँ (aa), हूँ (uu), यहाँ (aa), गाँव (aa), आँख (aa) — all ride अ-family or उ-family vowels: the moon-dot ँ is the natural sign for all five.',
                'Now the others: अंगूर (aṃguur) and अंदर (aṃdar) nasalise before consonants; हैं nasalises the ै vowel; किताबें nasalises the े vowel — none sits on the अ आ उ ऊ line: the anusvara ं serves.',
                'Take the honest footnote: modern typing substitutes ं freely, but ँ after अ/आ/उ/ऊ stays required for natural reading.',
                'Check the exception: मैँ (maiṃ) wears the moon-dot on ै — the everyday word that simply refuses the rule; memorise it as itself.',
              ],
              answer: 'ँ for माँ, हूँ, यहाँ, गाँव, आँख (the अ आ उ ऊ line); ं for अंगूर, अंदर, हैं, किताबें; मैँ the noted exception',
            },
            {
              q: 'The visarga file. (a) What sound does ः carry, and in which register does it live? (b) Count the akshara of दुःख (duḥkh, sorrow) and पुनः (punaḥ, again).',
              solution: [
                'Sol. Take the sound first: ः is a breathy h — a puff of air after the vowel — the Sanskrit register\u2019s sign, not a nasal.',
                '(a) So: breathe, do not hum; its witnesses are bookish words like these two.',
                '(b) दुःख: द with the u matra, then ः riding it, then ख — the cluster दुः and ख are 2 akshara.',
                'पुनः: पु, न with the visarga — पु + नः = 2 akshara.',
                'Check against the trio: neither word carries ं or ँ — the breathy h is a third tool entirely.',
              ],
              answer: '(a) a breathy h after the vowel — Sanskrit register; (b) दुःख = दुः + ख = 2; पुनः = पु + नः = 2',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The segmentation engine. A text-to-speech reader must split any Devanagari word into akshara before it can speak. State the three binding rules, then apply them to स्पष्ट (spasht, clear) and द्वार (dvaar, door).',
              solution: [
                'Sol. A reader — human or machine — needs the same three moves, applied left to right.',
                'Rule 1 (the halant binds forward): a halant fuses its consonant to the NEXT consonant — the pair becomes one cluster, as in क् + ष = क्ष.',
                'Rule 2 (matras ride left): a matra or nasal sign attaches to the cluster on its left — क्ष + ा = क्षा.',
                'Rule 3 (bare consonants close): a consonant with no halant ends the current cluster and opens the next.',
                'Now स्पष्ट: स् + प binds to स्प; ष् + ट binds to ष्ट — स्प + ष्ट = 2 akshara.',
                'Now द्वार: द् + व binds to द्व and the aa matra rides it (द्वा); र stands bare — द्वा + र = 2 akshara. Check: both identities rejoin to their words exactly.',
              ],
              answer: 'rules: halant binds forward, matras ride left, bare consonants close; स्पष्ट = स्प + ष्ट = 2; द्वार = द्वा + र = 2',
            },
            {
              q: 'The honesty audit. For each word, compare written akshara with spoken syllables: कमल, नगर, मित्र, गन्दा, किताबें. Which shrink, which hold, and what single rule prices the difference?',
              solution: [
                'Sol. Run the census and the ladder side by side, word by word.',
                'कमल: written 3 (kə-mə-lə); the final अ drops — spoken [kəməl], 2. SHRINKS.',
                'नगर: written 3 (nə-gə-rə); final अ drops — spoken [nəgər], 2. SHRINKS.',
                'मित्र: written 2 (मि + त्र); careful mi-tə-rə, spoken [mitr] — 1. SHRINKS.',
                'गन्दा: written 2 (ग + न्दा); spoken gan-daa — 2. HOLDS (the न्द cluster re-splits across syllables, but the count stands). किताबें: written 3 (कि + ता + बें); spoken ki-taa-beṃ — 3. HOLDS.',
                'Take the rule: only the word-final अ drops — so words ending in a matra vowel or a nasal sign never shrink; spoken syllables sit at or below written akshara, and the gap is the ladder\u2019s work.',
              ],
              answer: 'कमल 3→2, नगर 3→2, मित्र 2→1 shrink; गन्दा 2→2 and किताबें 3→3 hold — only the word-final अ drops',
            },
          ],
        },
      ],
    },
  ],
}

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


export const chapter1: Chapter = {
  number: 1,
  slug: 'devanagari-phonetics',
  title: 'The Devanagari and the Sounds',
  summary:
    'The script\u2019s celebrated door: the twelve vowels and their matras (the a-aa-i-ii-u-uu census with the long-short\u2019s phonemic weight); the consonants\u2019 census (the five vargas by the articulation\u2019s place — the ka-varga to the pa-varga, the aspirated\u2019s bh-b pairs, the nasals, the semivowels and the sibilants, the special sets); the akshara\u2019s genius (the one-sound-one-letter honesty — the reader\u2019s luck priced against English\u2019s chaos); the conjuncts\u2019 craft (the ligatures\u2019 census with the reading\u2019s common ones drilled); the nasalisation\u2019s anusvara and the visarga\u2019s chandrabindu; and the Romanisation\u2019s Hindi-ness (the IAST-style transliteration for the learner\u2019s first weeks).',
  status: 'complete',
  lessons: [lessonHin101, lessonHin102, lessonHin103, lessonHin104],
}
