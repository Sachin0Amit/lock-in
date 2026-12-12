import type { Lesson } from '../../../src/data/library/types'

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
