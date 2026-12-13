import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 2 "The Nominal System"
 * (CLOSED COMPLETE by the EXAM-GAP LANE, 2026-12-14 — the ALL-SUBJECTS
 * rotation: slot 4 economics skipped at STATE time on the microeconomics
 * book's own COMPLETENESS (the 2026-12-07 shelf pass closed all 11
 * chapters — nothing unwritten to close), so slot 5 languages took the
 * fire per the pointer's re-derivation note; the hindi book's SECOND
 * chapter, the five-seat swarm with two empty-death relaunches per the
 * amendment-5 ladder).
 *
 * The five seats: 2.1 'The Gender's Logic and Its Exceptions' (hin201 —
 * 76/76, 7,248 words; the 14 matched pairs 9 kinship + 5 professional,
 * the 17-word exception census 3+2+5+7, the 4-step prediction ladder,
 * the agreement triplet, key [4,1,2,4,3]); 2.2 'The Postpositional
 * Vibhakti Census' (hin202 — 87/87, 7,943 words; 7 forms / 8 jobs, the
 * computed oblique table, the genitive cascade ka/ke/kī with the
 * every-link chain, the ne gate 3 windows, the double-agreement surprise,
 * key [1,4,2,1,3]); 2.3 'The Pronouns' Register' (hin203 — 115/115, 8,888
 * words; the 9×4 = 36-cell grid, the three politeness tiers, the 7
 * interrogatives with exactly 2 inflecting, the reflexive apnā, key
 * [2,0,3,2,4]); 2.4 'The Adjective's Agreement' (hin204 — 87/87, 6,464
 * words; the 4-cell grid with 3 distinct suffixes, the 5 invariants, the
 * se/sabse comparison ladder 175/168/182, key [3,1,4,0,3]); 2.5 'Cardinal
 * Numbers' (hin205 — 104/104, 9,806 words; the 11+10+9 word census, the
 * un- minus-one family of 7 with the 2 breakers, the Indian comma machine
 * 12,34,567, the lakh 10⁵ / crore 10⁷ tower, key [4,2,0,1,4]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch02-wip/pin_check_hin201.py
 * (94/94 GREEN before any prose) pins every number the chapter prints and
 * the five quiz keys as pairwise distinct and library-fresh against the
 * live all-book census (530 banked keys at the 2026-12-14 census — the
 * near-permutation class, one repeated digit each). Engine law held:
 * verify-first, all five engines green before assembly. Seats C and E
 * died empty at the gateway wall and were RELAUNCHED per the amendment-5
 * ladder; A/B/D landed first-try. The assembler keeps each seat's
 * prefixed helpers (hin2A..hin2E); the shipped lesson objects are
 * byte-pass-through from the parts.
 */


/**
 * hindi — chapter 2 — lesson 2.1 "The Gender's Logic and Its Exceptions"
 * (SEAT A of the hindi-ch02 authoring swarm; task hin2-A).
 *
 * The lesson carries the pinned gender register of the nominal system:
 * the two genders (लिंग liṅg) every Hindi noun carries, the 4-step
 * prediction ladder (ending → class → loan → dictionary), the 14 matched
 * pairs (the 9 kinship -ā/-ī pairs लड़का/लड़की … साला/साली + the 5
 * -ak/-ikā professional pairs अध्यापक/अध्यापिका … पाठक/पाठिका), the honest
 * exception census of 17 named words in 4 classes (the 3 -ī masculines
 * हाथी, पानी, आदमी; the 2-word -ā feminine classes माता + the -iyā family
 * चिड़िया; the 5 loan keepers किताब, दीवार, मुश्किल, सरकार, ज़रूरत; the
 * 7 unpredictable natives रात, बात, आँख f / हाथ, दिन, घर, शहर m), and the
 * agreement triplet — adjective + verb + genitive all echo the noun's
 * gender: अच्छा घोड़ा दौड़ता है / अच्छी गाय दौड़ती है, घोड़े का / गाय की.
 *
 * Prefix law: every helper and figure function carries the hin2A prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin2Ac = {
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
const hin2Af = 'system-ui, sans-serif'
const hin2Ar = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin2A SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin2ATxt = (
  x: number, y: number, s: string,
  size = 12, color = hin2Ac.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Ar(x)}" y="${hin2Ar(y)}" font-family="${hin2Af}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin2ADev = (
  x: number, y: number, glyph: string,
  size: number, color = hin2Ac.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin2Ar(x)}" y="${hin2Ar(y)}" font-family="${hin2Af}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Ac.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin2Ar(x1)}" y1="${hin2Ar(y1)}" x2="${hin2Ar(x2)}" y2="${hin2Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin2ARect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin2Ar(x)}" y="${hin2Ar(y)}" width="${hin2Ar(w)}" height="${hin2Ar(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin2AArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin2Ar(x)},${hin2Ar(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin2AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Ac.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin2ALine(x1, y1, x2, y2, color, w, dash) + hin2AArrowHead(x2, y2, a, color)
}

const hin2APill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin2Ac.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin2ARect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin2ATxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin2ABadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin2Ar(cx)}" cy="${hin2Ar(cy)}" r="9.5" fill="${hin2Ac.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin2Ar(cx)}" y="${hin2Ar(cy + 4)}" font-family="${hin2Af}" font-size="11" fill="${hin2Ac.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 4-step prediction ladder: ending → class → loan → dictionary */
const hin2AFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 688, 458, hin2Ac.paper, hin2Ac.green, 1.6, 12))
  p.push(hin2ATxt(350, 34, 'the 4-step prediction ladder: ending, class, loan, dictionary', 13.5, hin2Ac.deep, 'middle', '700'))
  const steps: Array<[string, string, string, string, Array<[string, string]>, string]> = [
    ['1', 'STEP 1 — read the ending', 'ā (ा) reads masculine-likely · ī (ी) reads feminine-likely',
      'the productive signal most everyday nouns carry',
      [['लड़का', 'larkā'], ['लड़की', 'larkī']], hin2Ac.amber],
    ['2', 'STEP 2 — check the exception classes', 'the named breakers: -ī masculines हाथी, पानी, आदमी',
      'the -ā feminine classes: माता and the -iyā word चिड़िया',
      [['हाथी', 'hāthī'], ['माता', 'mātā']], hin2Ac.orange],
    ['3', 'STEP 3 — check the loan path', 'Arabic and Persian loans keep the gender they came with',
      'किताब, दीवार, मुश्किल, सरकार, ज़रूरत — all five feminine',
      [['किताब', 'kitāb'], ['ज़रूरत', 'zarūrat']], hin2Ac.teal],
    ['4', 'STEP 4 — the dictionary', 'unpredictable natives: रात बात आँख (f), हाथ दिन घर शहर (m)',
      'no signal inside the word — only the dictionary settles it',
      [['रात', 'rāt'], ['घर', 'ghar']], hin2Ac.red],
  ]
  steps.forEach((st, i) => {
    const y = 56 + i * 94
    p.push(hin2ARect(30, y, 640, 78, i % 2 === 0 ? hin2Ac.white : hin2Ac.panel, st[5], 2, 10))
    p.push(hin2ABadge(56, y + 39, st[0], st[5]))
    p.push(hin2ATxt(80, y + 26, st[1], 12.5, st[5], 'start', '700'))
    p.push(hin2ATxt(80, y + 46, st[2], 10.5, hin2Ac.ink, 'start'))
    p.push(hin2ATxt(80, y + 62, st[3], 10.5, hin2Ac.tealInk, 'start'))
    st[4].forEach((ch, j) => {
      const cx = 468 + j * 98
      p.push(hin2ARect(cx, y + 13, 88, 52, hin2Ac.white, st[5], 1.8, 8))
      p.push(hin2ADev(cx + 44, y + 36, ch[0], 19))
      p.push(hin2ATxt(cx + 44, y + 54, ch[1], 9.5, hin2Ac.tealInk))
    })
    if (i < 3) p.push(hin2AArrow(350, y + 80, 350, y + 91, hin2Ac.green, 2.4))
  })
  p.push(hin2ARect(30, 428, 640, 34, hin2Ac.panel, hin2Ac.sep, 1.8, 8))
  p.push(hin2ATxt(350, 450, 'four steps in order, no skipping — most nouns answer at step 1, the honest ones go all the way down', 11, hin2Ac.ink, 'middle', '700'))
  return hin2ASvg(700, 470, label, p.join(''))
}

/* F2 — the 14 matched pairs as a chip grid */
const hin2AFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 688, 356, hin2Ac.paper, hin2Ac.green, 1.6, 12))
  p.push(hin2ATxt(350, 34, 'the 14 matched pairs: 9 kinship + 5 professional', 13.5, hin2Ac.deep, 'middle', '700'))
  const kin: Array<[string, string, string]> = [
    ['लड़का', 'लड़की', 'larkā — larkī'],
    ['बेटा', 'बेटी', 'betā — betī'],
    ['दादा', 'दादी', 'dādā — dādī'],
    ['नाना', 'नानी', 'nānā — nānī'],
    ['चाचा', 'चाची', 'cācā — cācī'],
    ['मामा', 'मामी', 'māmā — māmī'],
    ['पोता', 'पोती', 'potā — potī'],
    ['भतीजा', 'भतीजी', 'bhatījā — bhatījī'],
    ['साला', 'साली', 'sālā — sālī'],
  ]
  p.push(hin2ATxt(40, 62, 'the 9 kinship -ā/-ī pairs — one family fabric', 12, hin2Ac.deep, 'start', '700'))
  kin.forEach((k, i) => {
    const row = Math.floor(i / 5)
    const x = row === 0 ? 38 + (i % 5) * 130 : 94 + (i % 5) * 130
    const y = row === 0 ? 68 : 136
    p.push(hin2ARect(x, y, 122, 62, (i % 2 === 0 ? hin2Ac.panel : hin2Ac.panel2), hin2Ac.amber, 1.8, 10))
    p.push(hin2ADev(x + 32, y + 30, k[0], 18))
    p.push(hin2ALine(x + 61, y + 12, x + 61, y + 38, hin2Ac.faint, 1.2))
    p.push(hin2ADev(x + 90, y + 30, k[1], 18))
    p.push(hin2ATxt(x + 61, y + 50, k[2], 9.5, hin2Ac.tealInk))
  })
  p.push(hin2ATxt(40, 216, 'the 5 -ak/-ikā professional pairs — Sanskrit morphology at work', 12, hin2Ac.deep, 'start', '700'))
  const prof: Array<[string, string, string]> = [
    ['अध्यापक', 'अध्यापिका', 'adhyāpak — adhyāpikā'],
    ['लेखक', 'लेखिका', 'lekhak — lekhikā'],
    ['गायक', 'गायिका', 'gāyak — gāyikā'],
    ['नर्तक', 'नर्तकी', 'nartak — nartakī'],
    ['पाठक', 'पाठिका', 'pāṭhak — pāṭhikā'],
  ]
  prof.forEach((k, i) => {
    const x = 38 + i * 130
    p.push(hin2ARect(x, 224, 122, 70, (i % 2 === 0 ? hin2Ac.panel2 : hin2Ac.panel), hin2Ac.orange, 1.8, 10))
    p.push(hin2ADev(x + 61, 244, k[0], 16))
    p.push(hin2ADev(x + 61, 264, k[1], 16, hin2Ac.tealInk))
    p.push(hin2ATxt(x + 61, 280, k[2], 9.5, hin2Ac.tealInk))
  })
  p.push(hin2ARect(30, 304, 640, 44, hin2Ac.panel, hin2Ac.sep, 1.8, 8))
  p.push(hin2ATxt(350, 322, '9 kinship + 5 professional = 14 matched pairs', 12.5, hin2Ac.deep, 'middle', '700'))
  p.push(hin2ATxt(350, 340, 'each pair shares one stem — the ending does the gender work', 10.5, hin2Ac.tealInk))
  return hin2ASvg(700, 368, label, p.join(''))
}

/* F3 — the 17-word exception board (4 classes with counts) */
const hin2AFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 688, 458, hin2Ac.paper, hin2Ac.green, 1.6, 12))
  p.push(hin2ATxt(350, 34, 'the exception board: 17 named words in 4 honest classes', 13.5, hin2Ac.deep, 'middle', '700'))
  const chip = (x: number, y: number, w: number, dev: string, iast: string, color: string, fill = hin2Ac.white): void => {
    p.push(hin2ARect(x, y, w, 50, fill, color, 1.6, 8))
    p.push(hin2ADev(x + w / 2, y + 24, dev, 16))
    p.push(hin2ATxt(x + w / 2, y + 40, iast, 9.5, hin2Ac.tealInk))
  }
  // P1 — the -ī masculines (3)
  p.push(hin2ARect(30, 56, 315, 170, hin2Ac.white, hin2Ac.amber, 2, 10))
  p.push(hin2ABadge(46, 76, '3', hin2Ac.amber))
  p.push(hin2ATxt(62, 80, 'the -ī masculines', 12, hin2Ac.ink, 'start', '700'))
  p.push(hin2ATxt(62, 96, 'elephant, water, man — masculine despite the -ī', 9.5, hin2Ac.tealInk, 'start'))
  ;([['हाथी', 'hāthī'], ['पानी', 'pānī'], ['आदमी', 'ādmī']] as Array<[string, string]>).forEach((w, i) => chip(40 + i * 99, 112, 93, w[0], w[1], hin2Ac.amber))
  p.push(hin2ATxt(187, 184, 'the ending lies — the class list is the truth', 10, hin2Ac.amber, 'middle', '700'))
  // P2 — the -ā feminine classes (2)
  p.push(hin2ARect(359, 56, 315, 170, hin2Ac.white, hin2Ac.orange, 2, 10))
  p.push(hin2ABadge(375, 76, '2', hin2Ac.orange))
  p.push(hin2ATxt(391, 80, 'the -ā feminine classes', 12, hin2Ac.ink, 'start', '700'))
  p.push(hin2ATxt(391, 96, 'mother + the -iyā bird family', 9.5, hin2Ac.tealInk, 'start'))
  ;([['माता', 'mātā'], ['चिड़िया', 'chiṛiyā']] as Array<[string, string]>).forEach((w, i) => chip(371 + i * 148, 112, 140, w[0], w[1], hin2Ac.orange))
  p.push(hin2ATxt(516, 184, 'ā ends the word, f ends the noun', 10, hin2Ac.orange, 'middle', '700'))
  // P3 — the loan keepers (5, all feminine)
  p.push(hin2ARect(30, 244, 315, 170, hin2Ac.white, hin2Ac.teal, 2, 10))
  p.push(hin2ABadge(46, 264, '5', hin2Ac.teal))
  p.push(hin2ATxt(62, 268, 'the loan keepers (f)', 12, hin2Ac.ink, 'start', '700'))
  p.push(hin2ATxt(62, 284, 'Arabic-Persian loans keep their home gender', 9.5, hin2Ac.tealInk, 'start'))
  ;([['किताब', 'kitāb'], ['दीवार', 'dīvār'], ['मुश्किल', 'muśkil'], ['सरकार', 'sarkār'], ['ज़रूरत', 'zarūrat']] as Array<[string, string]>).forEach((w, i) => {
    if (i < 3) chip(40 + i * 99, 296, 93, w[0], w[1], hin2Ac.teal)
    else chip(89 + (i - 3) * 99, 352, 93, w[0], w[1], hin2Ac.teal)
  })
  // P4 — the unpredictable natives (7 = 3 f + 4 m)
  p.push(hin2ARect(359, 244, 315, 170, hin2Ac.white, hin2Ac.red, 2, 10))
  p.push(hin2ABadge(375, 264, '7', hin2Ac.red))
  p.push(hin2ATxt(391, 268, 'the unpredictable natives', 12, hin2Ac.ink, 'start', '700'))
  p.push(hin2ATxt(391, 284, 'no signal — 3 feminine + 4 masculine', 9.5, hin2Ac.tealInk, 'start'))
  ;([['रात', 'rāt', 'f'], ['बात', 'bāt', 'f'], ['आँख', 'āṅkh', 'f'], ['हाथ', 'hāth', 'm'], ['दिन', 'din', 'm'], ['घर', 'ghar', 'm'], ['शहर', 'śahar', 'm']] as Array<[string, string, string]>).forEach((w, i) => {
    if (i < 4) chip(369 + i * 75, 296, 71, w[0], w[1], w[2] === 'f' ? hin2Ac.teal : hin2Ac.amber)
    else chip(406 + (i - 4) * 75, 346, 71, w[0], w[1], hin2Ac.amber)
  })
  p.push(hin2ATxt(516, 410, 'teal frame = feminine · amber = masculine', 9.5, hin2Ac.ink, 'middle', '600'))
  p.push(hin2ARect(30, 428, 640, 30, hin2Ac.panel, hin2Ac.sep, 1.8, 8))
  p.push(hin2ATxt(350, 448, '3 + 2 + 5 + 7 = 17 — the census the exam keeps testing', 12, hin2Ac.deep, 'middle', '700'))
  return hin2ASvg(700, 470, label, p.join(''))
}

/* F4 — the agreement triplet echo: one noun, three echoes */
const hin2AFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 688, 378, hin2Ac.paper, hin2Ac.green, 1.6, 12))
  p.push(hin2ATxt(350, 34, 'the agreement triplet: one noun, three echoes', 13.5, hin2Ac.deep, 'middle', '700'))
  const echo = (px: number, nounDev: string, nounIast: string, rows: Array<[string, string, string]>, color: string, fill: string, title: string): void => {
    p.push(hin2ARect(px, 56, 310, 264, fill, color, 2, 10))
    p.push(hin2ATxt(px + 155, 80, title, 11.5, hin2Ac.ink, 'middle', '700'))
    p.push(hin2ARect(px + 55, 92, 200, 44, hin2Ac.white, color, 2, 8))
    p.push(hin2ADev(px + 90, 118, nounDev, 20))
    p.push(hin2ATxt(px + 215, 118, nounIast, 9.5, hin2Ac.tealInk))
    const cy = [165, 211, 257]
    p.push(hin2AArrow(px + 155, 136, px + 155, 148, color, 2.2))
    p.push(hin2AArrow(px + 155, 182, px + 155, 194, color, 2.2))
    p.push(hin2AArrow(px + 155, 228, px + 155, 240, color, 2.2))
    rows.forEach((r, i) => {
      p.push(hin2ATxt(px + 27, cy[i] + 4, r[0], 9.5, hin2Ac.tealInk))
      p.push(hin2ARect(px + 55, cy[i] - 17, 200, 34, hin2Ac.white, color, 1.6, 8))
      p.push(hin2ADev(px + 115, cy[i] + 6, r[1], 15))
      p.push(hin2ATxt(px + 215, cy[i] + 6, r[2], 9.5, hin2Ac.tealInk))
    })
  }
  echo(30, 'घोड़ा', 'ghoṛā — horse', [
    ['adjective', 'अच्छा', 'acchā'],
    ['verb', 'दौड़ता है', 'dauṛtā hai'],
    ['genitive', 'घोड़े का', 'ghoṛe kā'],
  ], hin2Ac.amber, hin2Ac.panel, 'the masculine echo — ghoṛā')
  echo(360, 'गाय', 'gāy — cow', [
    ['adjective', 'अच्छी', 'acchī'],
    ['verb', 'दौड़ती है', 'dauṛtī hai'],
    ['genitive', 'गाय की', 'gāy kī'],
  ], hin2Ac.teal, hin2Ac.panel2, 'the feminine echo — gāy')
  p.push(hin2ARect(30, 336, 640, 34, hin2Ac.white, hin2Ac.sep, 1.8, 8))
  p.push(hin2ATxt(350, 358, 'the sentence echoes the noun\u2019s gender three times — adjective, verb, genitive — then rests', 11, hin2Ac.ink, 'middle', '700'))
  return hin2ASvg(700, 384, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the ladder settles किताब */
const hin2ASol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 368, 138, hin2Ac.paper, hin2Ac.teal, 1.6, 10))
  p.push(hin2ATxt(190, 28, 'the ladder settles किताब (kitāb)', 12, hin2Ac.deep, 'middle', '700'))
  p.push(hin2ARect(24, 44, 92, 44, hin2Ac.white, hin2Ac.amber, 1.8, 8))
  p.push(hin2ADev(70, 64, 'किताब', 16))
  p.push(hin2ATxt(70, 80, 'kitāb', 9.5, hin2Ac.tealInk))
  p.push(hin2AArrow(120, 66, 142, 66, hin2Ac.amber, 2.2))
  p.push(hin2ARect(146, 44, 104, 44, hin2Ac.panel2, hin2Ac.orange, 1.8, 8))
  p.push(hin2ATxt(198, 62, 'loan keeper', 10, hin2Ac.orange, 'middle', '700'))
  p.push(hin2ATxt(198, 78, 'home gender kept', 9.5, hin2Ac.tealInk))
  p.push(hin2AArrow(254, 66, 276, 66, hin2Ac.teal, 2.2))
  p.push(hin2ARect(280, 44, 86, 44, hin2Ac.panel, hin2Ac.deep, 2, 8))
  p.push(hin2ATxt(323, 62, 'FEMININE', 10, hin2Ac.deep, 'middle', '700'))
  p.push(hin2ATxt(323, 78, 'step 3 verdict', 9.5, hin2Ac.tealInk))
  p.push(hin2ATxt(190, 106, 'step 1: bare consonant · step 2: not a breaker · step 3: loan → f', 9.5, hin2Ac.ink))
  p.push(hin2ATxt(190, 122, 'किताब is one of the five loan keepers — all feminine', 9.5, hin2Ac.tealInk))
  return hin2ASvg(380, 150, label, p.join(''))
}

/* S2 — the verb-echo drill pair */
const hin2ASol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 368, 138, hin2Ac.paper, hin2Ac.amber, 1.6, 10))
  p.push(hin2ATxt(190, 28, 'the verb-echo drill pair', 12, hin2Ac.deep, 'middle', '700'))
  p.push(hin2ARect(28, 44, 148, 44, hin2Ac.white, hin2Ac.amber, 1.8, 8))
  p.push(hin2ADev(102, 64, 'लड़का जाता है', 13))
  p.push(hin2ATxt(102, 80, 'larkā jātā hai', 9.5, hin2Ac.tealInk))
  p.push(hin2AArrow(160, 66, 172, 66, hin2Ac.orange, 2.2))
  p.push(hin2AArrow(208, 66, 226, 66, hin2Ac.orange, 2.2))
  p.push(`<circle cx="190" cy="66" r="16" fill="${hin2Ac.panel}" stroke="${hin2Ac.orange}" stroke-width="2"/>`)
  p.push(hin2ATxt(190, 71, '→', 14, hin2Ac.orange, 'middle', '700'))
  p.push(hin2ATxt(190, 98, 'the flip', 9.5, hin2Ac.orange, 'middle', '700'))
  p.push(hin2ARect(228, 44, 148, 44, hin2Ac.white, hin2Ac.teal, 1.8, 8))
  p.push(hin2ADev(302, 64, 'लड़की जाती है', 13))
  p.push(hin2ATxt(302, 80, 'larkī jātī hai', 9.5, hin2Ac.tealInk))
  p.push(hin2ATxt(190, 112, 'same drill: घोड़ा दौड़ता है — गाय दौड़ती है', 10.5, hin2Ac.ink, 'middle', '700'))
  p.push(hin2ATxt(190, 128, 'the verb ending is the noun\u2019s gender, spoken aloud', 9.5, hin2Ac.tealInk))
  return hin2ASvg(380, 150, label, p.join(''))
}

/* S3 — the -ī trap: आदमी masculine vs लड़की feminine */
const hin2ASol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 368, 138, hin2Ac.paper, hin2Ac.red, 1.6, 10))
  p.push(hin2ATxt(190, 28, 'the -ī trap: same ending, opposite genders', 12, hin2Ac.deep, 'middle', '700'))
  p.push(hin2ARect(24, 44, 160, 46, hin2Ac.panel, hin2Ac.amber, 2, 8))
  p.push(hin2ADev(76, 68, 'आदमी', 18))
  p.push(hin2ABadge(148, 62, 'M', hin2Ac.amber))
  p.push(hin2ATxt(76, 86, 'ādmī — man', 9.5, hin2Ac.tealInk))
  p.push(hin2ARect(204, 44, 160, 46, hin2Ac.panel, hin2Ac.teal, 2, 8))
  p.push(hin2ADev(256, 68, 'लड़की', 18))
  p.push(hin2ABadge(328, 62, 'F', hin2Ac.teal))
  p.push(hin2ATxt(256, 86, 'larkī — girl', 9.5, hin2Ac.tealInk))
  p.push(hin2ATxt(190, 112, 'the -ī ending predicts nothing here — the class list decides', 10, hin2Ac.ink, 'middle', '700'))
  p.push(hin2ATxt(190, 128, 'हाथी, पानी, आदमी: the three -ī masculines, learned as a list', 9.5, hin2Ac.tealInk))
  return hin2ASvg(380, 150, label, p.join(''))
}

/* S4 — the -ā feminine classes: माता + the -iyā family */
const hin2ASol4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ARect(6, 6, 368, 138, hin2Ac.paper, hin2Ac.orange, 1.6, 10))
  p.push(hin2ATxt(190, 28, 'the -ā feminine classes', 12, hin2Ac.deep, 'middle', '700'))
  p.push(hin2ARect(24, 44, 160, 46, hin2Ac.white, hin2Ac.orange, 1.8, 8))
  p.push(hin2ADev(104, 68, 'माता', 18))
  p.push(hin2ATxt(104, 86, 'mātā — mother', 9.5, hin2Ac.tealInk))
  p.push(hin2ARect(204, 44, 160, 46, hin2Ac.white, hin2Ac.orange, 1.8, 8))
  p.push(hin2ADev(284, 68, 'चिड़िया', 18))
  p.push(hin2ATxt(284, 86, 'chiṛiyā — bird', 9.5, hin2Ac.tealInk))
  p.push(hin2ATxt(190, 112, 'both end in -ā, both are feminine — the ending lies twice', 10, hin2Ac.ink, 'middle', '700'))
  p.push(hin2ATxt(190, 128, 'चिड़िया wears the -iyā shape: its own honest family', 9.5, hin2Ac.tealInk))
  return hin2ASvg(380, 150, label, p.join(''))
}


/**
 * hindi — chapter 2 — lesson 2.2 "The Postpositional Vibhakti Census"
 * (SEAT B of the hindi-ch02 authoring swarm; task hin2-B).
 *
 * The lesson carries the pinned postpositional register: the 7 forms /
 * 8 jobs census (से carries two jobs: with/by + from), the oblique table
 * computed as string operations — m.sg -ā→-e (लड़का→लड़के), unchanged
 * otherwise (घर, आदमी, लड़की, किताब); m.pl -े→-ों (लड़कों, घरों) else +ों
 * (किताबों); f.pl ियाँ→ियों (लड़कियों) — the genitive cascade of 4 cells
 * / 3 distinct forms (का m sg, के m pl, की f sg = f pl), the genitive
 * chain marking EVERY link (लड़के की दादी की किताब — 2× की), the ने gate
 * (3 perfective windows lit of 5; never with the intransitive लड़का सोया),
 * the double-agreement surprise (लड़के ने रोटी खाई — f object → f verb),
 * को's 3 jobs (specific-human accusative, dative-experiencer मुझे भूख है,
 * infinitive purpose) and the locatives में / पर / तक.
 *
 * Prefix law: every helper and figure function carries the hin2B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin2Bc = {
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
const hin2Bf = 'system-ui, sans-serif'
const hin2Br = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin2B SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin2BTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin2Bc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Br(x)}" y="${hin2Br(y)}" font-family="${hin2Bf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin2BDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin2Bc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin2Br(x)}" y="${hin2Br(y)}" font-family="${hin2Bf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Bc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin2Br(x1)}" y1="${hin2Br(y1)}" x2="${hin2Br(x2)}" y2="${hin2Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin2BRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin2Br(x)}" y="${hin2Br(y)}" width="${hin2Br(w)}" height="${hin2Br(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin2BArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin2Br(x)},${hin2Br(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin2BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Bc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin2BLine(x1, y1, x2, y2, color, w, dash) + hin2BArrowHead(x2, y2, a, color)
}

const hin2BPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin2Bc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin2BRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin2BTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin2BBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin2Br(cx)}" cy="${hin2Br(cy)}" r="9.5" fill="${hin2Bc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin2Br(cx)}" y="${hin2Br(cy + 4)}" font-family="${hin2Bf}" font-size="11" fill="${hin2Bc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 4-cell oblique grid, computed before → after */
const hin2BFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 688, 418, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 32, 'the oblique grid: four cells, every transform computed', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 50, 'direct → oblique, shown as string operations on the word itself', 10.5, hin2Bc.tealInk))
  const cells: Array<[number, number, string, string, Array<[string, string, string]>]> = [
    [30, 66, 'cell 1 · masculine singular', 'ā → e (else unchanged)', [
      ['लड़का', 'लड़के', 'larkā → larke'],
      ['घर', 'घर', 'ghar → ghar'],
    ]],
    [345, 66, 'cell 2 · masculine plural', '-e → -oṃ (else + oṃ)', [
      ['लड़के', 'लड़कों', 'larke → larkoṃ'],
      ['घर', 'घरों', 'ghar → gharoṃ'],
    ]],
    [30, 236, 'cell 3 · feminine singular', 'unchanged', [
      ['किताब', 'किताब', 'kitāb → kitāb'],
      ['लड़की', 'लड़की', 'larkī → larkī'],
    ]],
    [345, 236, 'cell 4 · feminine plural', 'iyāṃ → iyoṃ (eṃ → oṃ)', [
      ['लड़कियाँ', 'लड़कियों', 'larkiyāṃ → larkiyoṃ'],
      ['किताबें', 'किताबों', 'kitābeṃ → kitāboṃ'],
    ]],
  ]
  for (const [x, y, head, rule, exs] of cells) {
    p.push(hin2BRect(x, y, 325, 156, hin2Bc.white, hin2Bc.amber, 2.2, 10))
    p.push(hin2BPill(x + 10, y + 8, head, hin2Bc.orange))
    p.push(hin2BTxt(x + 162, y + 44, rule, 11.5, hin2Bc.deep, 'middle', '700'))
    exs.forEach((e, i) => {
      const ey = y + 82 + i * 44
      p.push(hin2BDev(x + 80, ey, e[0], 22))
      p.push(hin2BArrow(x + 130, ey - 7, x + 180, ey - 7, hin2Bc.orange, 2.2))
      p.push(hin2BDev(x + 240, ey, e[1], 22))
      p.push(hin2BTxt(x + 162, ey + 16, e[2], 9.5, hin2Bc.tealInk))
    })
  }
  p.push(hin2BTxt(350, 410, 'the postposition pulls the oblique: लड़के में (larke meṃ), घरों से (gharoṃ se), किताबों पर (kitāboṃ par)', 11, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 430, label, p.join(''))
}

/* F2 — the 8-job wheel of the 7 forms (से carries two jobs) */
const hin2BFig2 = (label: string): string => {
  const p: string[] = []
  const cx = 350, cy = 235
  p.push(hin2BRect(6, 6, 688, 418, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 30, 'the postpositional wheel: 7 forms carrying 8 jobs', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 48, 'से is the census\u2019s only double-entry form — with/by and from', 10.5, hin2Bc.tealInk))
  // the hub
  p.push(`<circle cx="${cx}" cy="${cy}" r="78" fill="${hin2Bc.panel}" stroke="${hin2Bc.amber}" stroke-width="2.4"/>`)
  p.push(hin2BTxt(cx, cy - 34, '7 forms', 16, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(cx, cy - 12, '8 jobs', 13, hin2Bc.orange, 'middle', '700'))
  p.push(hin2BDev(cx, cy + 22, 'ने को से का', 15))
  p.push(hin2BDev(cx, cy + 48, 'की के में पर तक', 15))
  // the 8 job spokes
  const jobs: Array<[string, number, string]> = [
    ['ने · the perfective doer', 270, hin2Bc.orange],
    ['को · the marked object', 315, hin2Bc.teal],
    ['से · with / by', 0, hin2Bc.amber],
    ['से · from', 45, hin2Bc.amber],
    ['का की के · possessor', 90, hin2Bc.green],
    ['में · in', 135, hin2Bc.lime],
    ['पर · on', 180, hin2Bc.lime],
    ['तक · until', 225, hin2Bc.red],
  ]
  for (const [lab, deg, col] of jobs) {
    const a = (deg * Math.PI) / 180
    const c = Math.cos(a), s = Math.sin(a)
    const x1 = cx + 84 * c, y1 = cy + 84 * s
    const x2 = cx + 118 * c, y2 = cy + 118 * s
    p.push(hin2BLine(x1, y1, x2, y2, col, 2.2))
    const px = cx + 152 * c, py = cy + 152 * s
    const w = Math.round(lab.length * 10.5 * 0.56 + 16)
    const h = Math.round(10.5 + 9)
    p.push(hin2BPill(px - w / 2, py - h / 2, lab, col))
  }
  p.push(hin2BTxt(350, 414, 'the wheel counts 8 jobs over 7 forms because से carries two: the instrument (with / by) and the source (from)', 11, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 430, label, p.join(''))
}

/* F3 — the ne-window timeline: 3 lit windows of 5 */
const hin2BFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 688, 388, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 30, 'the ने windows: three lit of five', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 48, 'the ergative lamp lights only in the perfective tenses of a transitive verb', 10.5, hin2Bc.tealInk))
  const wins: Array<[string, string, string, string, boolean]> = [
    ['pluperfect', 'खाया था', 'khāyā thā', 'window LIT', true],
    ['simple past', 'खाया', 'khāyā', 'window LIT', true],
    ['perfect', 'खाया है', 'khāyā hai', 'window LIT', true],
    ['present', 'खाता है', 'khātā hai', 'window dark', false],
    ['future', 'खाएगा', 'khāegā', 'window dark', false],
  ]
  wins.forEach((wd, i) => {
    const x = 24 + i * 134
    p.push(hin2BRect(x, 66, 120, 152, wd[4] ? hin2Bc.panel : hin2Bc.white, wd[4] ? hin2Bc.amber : hin2Bc.sep, wd[4] ? 2.6 : 1.6, 10))
    p.push(hin2BBadge(x + 16, 84, String(i + 1), wd[4] ? hin2Bc.orange : hin2Bc.sep))
    p.push(hin2BTxt(x + 60, 88, wd[0], 11, hin2Bc.deep, 'middle', '700'))
    p.push(hin2BDev(x + 60, 132, wd[1], 22))
    p.push(hin2BTxt(x + 60, 158, wd[2], 9.5, hin2Bc.tealInk))
    p.push(hin2BTxt(x + 60, 184, wd[3], 10, wd[4] ? hin2Bc.orange : hin2Bc.tealInk, 'middle', '700'))
    if (wd[4]) p.push(hin2BTxt(x + 60, 204, 'लड़के ने — the doer marked', 9.5, hin2Bc.ink, 'middle'))
    else p.push(hin2BTxt(x + 60, 204, 'लड़का — direct form', 9.5, hin2Bc.ink, 'middle'))
  })
  p.push(hin2BArrow(30, 246, 668, 246, hin2Bc.amber, 2.4))
  p.push(hin2BTxt(350, 268, 'time runs left to right: the three perfective windows lit, the two imperfective windows dark', 10.5, hin2Bc.tealInk))
  p.push(hin2BRect(24, 286, 652, 88, hin2Bc.white, hin2Bc.sep, 1.6, 10))
  p.push(hin2BTxt(350, 310, 'the gate: transitive + perfective — both keys, or the lamp stays dark', 12, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 334, 'लड़का सोया (larkā soyā, the boy slept) — intransitive: ने never enters, in any window', 10.5, hin2Bc.ink))
  p.push(hin2BTxt(350, 358, 'लड़के ने रोटी खाई (larke ne roṭī khāī) — transitive + past: ने enters, and the verb echoes the f object', 10.5, hin2Bc.ink))
  p.push(hin2BTxt(350, 384, 'the verb agrees with the object, not the subject: खाई (f sg), खाए (m pl), खाया (m sg default)', 10.5, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 400, label, p.join(''))
}

/* F4 — the genitive cascade chain: लड़के की दादी की किताब, every link tagged */
const hin2BFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 688, 348, hin2Bc.paper, hin2Bc.green, 1.6, 12))
  p.push(hin2BTxt(350, 30, 'the genitive chain: every link marked', 13.5, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BTxt(350, 48, 'लड़के की दादी की किताब (larke kī dādī kī kitāb) — the boy\u2019s grandmother\u2019s book', 10.5, hin2Bc.tealInk))
  // the three chain boxes
  p.push(hin2BRect(36, 70, 160, 112, hin2Bc.panel2, hin2Bc.orange, 2.2, 10))
  p.push(hin2BDev(116, 106, 'लड़के', 26))
  p.push(hin2BTxt(116, 130, 'larke', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(116, 152, 'owner · m sg → oblique', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BRect(276, 70, 160, 112, hin2Bc.panel, hin2Bc.amber, 2.2, 10))
  p.push(hin2BDev(356, 106, 'दादी', 26))
  p.push(hin2BTxt(356, 130, 'dādī', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(356, 152, 'possessed 1 · f sg', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BRect(506, 70, 158, 112, hin2Bc.panel, hin2Bc.amber, 2.2, 10))
  p.push(hin2BDev(585, 106, 'किताब', 24))
  p.push(hin2BTxt(585, 130, 'kitāb', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(585, 152, 'possessed 2 · f sg', 9.5, hin2Bc.ink, 'middle', '700'))
  // the two की links between the boxes
  p.push(hin2BArrow(200, 110, 220, 110, hin2Bc.green, 2.4))
  p.push(hin2BRect(224, 94, 44, 32, hin2Bc.white, hin2Bc.green, 2, 8))
  p.push(hin2BDev(246, 116, 'की', 20))
  p.push(hin2BArrow(440, 110, 447, 110, hin2Bc.green, 2.4))
  p.push(hin2BRect(450, 94, 44, 32, hin2Bc.white, hin2Bc.green, 2, 8))
  p.push(hin2BDev(472, 116, 'की', 20))
  // the per-link tags, under the box row
  p.push(hin2BTxt(210, 196, 'link 1: की agrees with दादी (f sg)', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BTxt(500, 196, 'link 2: की — किताब (f sg); 2× की total', 9.5, hin2Bc.ink, 'middle', '700'))
  p.push(hin2BTxt(350, 216, 'the owner लड़का sits oblique → लड़के before the genitive; the possessed nouns run the agreement', 10, hin2Bc.orange, 'middle', '700'))
  // the cascade census band
  p.push(hin2BRect(36, 232, 628, 92, hin2Bc.white, hin2Bc.sep, 1.6, 10))
  const forms: Array<[string, string, string]> = [
    ['का', 'kaa', 'm sg'],
    ['के', 'ke', 'm pl'],
    ['की', 'kii', 'f sg = f pl'],
  ]
  forms.forEach((f, i) => {
    const x = 60 + i * 200
    p.push(hin2BRect(x, 248, 170, 52, hin2Bc.panel, hin2Bc.green, 1.6, 8))
    p.push(hin2BDev(x + 34, 282, f[0], 22))
    p.push(hin2BTxt(x + 100, 272, f[1], 10.5, hin2Bc.tealInk))
    p.push(hin2BTxt(x + 100, 288, f[2], 9.5, hin2Bc.ink, 'middle', '700'))
  })
  p.push(hin2BTxt(350, 340, '4 cells, 3 distinct forms: की doubles for f sg and f pl — the cascade\u2019s economy', 10.5, hin2Bc.ink, 'middle', '700'))
  return hin2BSvg(700, 360, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the m sg oblique machine as a string op */
const hin2BSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 328, 132, hin2Bc.paper, hin2Bc.teal, 1.6, 10))
  p.push(hin2BTxt(170, 30, 'the m sg oblique machine', 12, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BDev(62, 66, 'लड़का', 20))
  p.push(hin2BRect(112, 42, 100, 32, hin2Bc.panel, hin2Bc.amber, 2, 8))
  p.push(hin2BTxt(162, 62, 'ā → e', 11, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BArrow(90, 58, 110, 58, hin2Bc.orange, 2))
  p.push(hin2BArrow(214, 58, 234, 58, hin2Bc.orange, 2))
  p.push(hin2BDev(268, 66, 'लड़के', 20))
  p.push(hin2BTxt(170, 94, 'ghar (घर) has no ा — it passes through unchanged', 9.5, hin2Bc.tealInk))
  p.push(hin2BTxt(170, 118, 'one rule, one ending, every masculine singular noun', 9.5, hin2Bc.ink, 'middle'))
  return hin2BSvg(340, 144, label, p.join(''))
}

/* S2 — the ने gate audited on two sentences */
const hin2BSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 328, 168, hin2Bc.paper, hin2Bc.teal, 1.6, 10))
  p.push(hin2BTxt(170, 30, 'the ने gate, audited twice', 12, hin2Bc.deep, 'middle', '700'))
  p.push(hin2BDev(96, 60, 'लड़का सोया', 16))
  p.push(hin2BTxt(96, 78, 'soyā — intransitive', 9.5, hin2Bc.tealInk))
  p.push(hin2BPill(178, 48, 'no ने — dark', hin2Bc.sep, 10, hin2Bc.white))
  p.push(hin2BTxt(96, 100, 'the sleeper only sleeps; nothing is eaten or done', 9.5, hin2Bc.ink))
  p.push(hin2BDev(96, 134, 'लड़के ने रोटी खाई', 16))
  p.push(hin2BTxt(96, 152, 'khāī — transitive + past', 9.5, hin2Bc.tealInk))
  p.push(hin2BPill(224, 122, 'ने — LIT', hin2Bc.orange, 10, hin2Bc.panel))
  p.push(hin2BTxt(170, 164, 'both gate keys turn: transitive + perfective', 9.5, hin2Bc.ink, 'middle'))
  return hin2BSvg(340, 180, label, p.join(''))
}

/* S3 — picking का · के · की from the possessed thing */
const hin2BSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2BRect(6, 6, 328, 148, hin2Bc.paper, hin2Bc.teal, 1.6, 10))
  p.push(hin2BTxt(170, 28, 'picking का · के · की: the possessed decides', 12, hin2Bc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['घर (ghar)', 'm sg → का', 'लड़के का घर'],
    ['कमरे (kamre)', 'm pl → के', 'लड़के के कमरे'],
    ['किताब (kitāb)', 'f → की', 'लड़के की किताब'],
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 34
    p.push(hin2BDev(84, y, r[2], 16))
    p.push(hin2BTxt(220, y - 4, r[0], 9.5, hin2Bc.tealInk, 'start'))
    p.push(hin2BTxt(220, y + 10, r[1], 9.5, hin2Bc.deep, 'start', '700'))
  })
  return hin2BSvg(340, 160, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */


/**
 * hindi — chapter 2 — lesson 2.3 "The Pronouns\u2019 Register"
 * (SEAT C of the hindi-ch02 authoring swarm; task hin2-C, relaunch).
 *
 * The lesson carries the pinned pronoun register: the 9-row × 4-case grid
 * = 36 cells (मैं/मुझे/मैंने/मेरा, हम/हमें/हमने/हमारा, तू/तुझे/तूने/तेरा,
 * तुम/तुम्हें/तुमने/तुम्हारा, आप/आप को/आपने/आप का, यह/इसे/इसने/इस का,
 * वह/उसे/उसने/उस का, ये/इन्हें/इन्होंने/इन का, वे/उन्हें/उन्होंने/उन का),
 * tier-coloured by person (1st speaker, 2nd listener, 3rd pointed-at); the
 * 3-tier politeness ladder तू जाता है / तुम जाते हो / आप जाते हैं with its
 * feminine echo जाती; the demonstrative axis यह/ये near vs वह/वे far; the
 * 7 interrogatives (कौन क्या कहाँ कब क्यों कैसा कितना) of which exactly 2
 * inflect (कैसा, कितना — three forms each); and the reflexive
 * अपना/अपनी/अपने pointing back to the subject.
 *
 * Stage log (the seat law — saved after every stage):
 *   1. helpers + palette + lesson frame                (saved)
 *   2. body figures F1-F4                              (saved)
 *   3. body prose blocks                               (saved)
 *   4. terms / derivation / formula / example / tables (saved)
 *   5. quiz (key [2,0,3,2,4])                          (saved)
 *   6. exercises (15, census 2/3/3/3/2/2)              (saved)
 *   7. engine v-hin203.ts — ENGINE: 115 PASS / 0 FAIL  (green)
 *
 * Prefix law: every helper and figure function carries the hin2C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin2Cc = {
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
const hin2Cf = 'system-ui, sans-serif'
const hin2Cr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin2C SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin2CTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin2Cc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Cr(x)}" y="${hin2Cr(y)}" font-family="${hin2Cf}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin2CDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin2Cc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin2Cr(x)}" y="${hin2Cr(y)}" font-family="${hin2Cf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Cc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin2Cr(x1)}" y1="${hin2Cr(y1)}" x2="${hin2Cr(x2)}" y2="${hin2Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin2CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin2Cr(x)}" y="${hin2Cr(y)}" width="${hin2Cr(w)}" height="${hin2Cr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin2CArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin2Cr(x)},${hin2Cr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin2CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Cc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin2CLine(x1, y1, x2, y2, color, w, dash) + hin2CArrowHead(x2, y2, a, color)
}

const hin2CPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin2Cc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin2CRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin2CTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin2CBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin2Cr(cx)}" cy="${hin2Cr(cy)}" r="9.5" fill="${hin2Cc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin2Cr(cx)}" y="${hin2Cr(cy + 4)}" font-family="${hin2Cf}" font-size="11" fill="${hin2Cc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const hin2CTxtRot = (x: number, y: number, s: string, size: number, color: string): string =>
  `<text transform="rotate(-90 ${hin2Cr(x)} ${hin2Cr(y)})" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Cr(x)}" y="${hin2Cr(y)}" font-family="${hin2Cf}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="700">${s}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 36-cell pronoun grid: 9 rows × 4 cases, tier-coloured */
const hin2CFig1 = (label: string): string => {
  const p: string[] = []
  const tierCol: Record<string, string> = { '1st': hin2Cc.deep, '2nd': hin2Cc.amber, '3rd': hin2Cc.teal }
  const rows: Array<[string, string, string, string, string, string, string, string, string]> = [
    ['1st', 'मैं', 'maiṃ', 'मुझे', 'mujhe', 'मैंने', 'maiṃne', 'मेरा', 'merā'],
    ['1st', 'हम', 'ham', 'हमें', 'hameṃ', 'हमने', 'hamne', 'हमारा', 'hamārā'],
    ['2nd', 'तू', 'tū', 'तुझे', 'tujhe', 'तूने', 'tūne', 'तेरा', 'terā'],
    ['2nd', 'तुम', 'tum', 'तुम्हें', 'tumheṃ', 'तुमने', 'tumne', 'तुम्हारा', 'tumhārā'],
    ['2nd', 'आप', 'āp', 'आप को', 'āp ko', 'आपने', 'āpne', 'आप का', 'āp kā'],
    ['3rd', 'यह', 'yah', 'इसे', 'ise', 'इसने', 'isne', 'इस का', 'is kā'],
    ['3rd', 'वह', 'vah', 'उसे', 'use', 'उसने', 'usne', 'उस का', 'us kā'],
    ['3rd', 'ये', 'ye', 'इन्हें', 'inheṃ', 'इन्होंने', 'inhoṃne', 'इन का', 'in kā'],
    ['3rd', 'वे', 've', 'उन्हें', 'unheṃ', 'उन्होंने', 'unhoṃne', 'उन का', 'un kā'],
  ]
  p.push(hin2CRect(6, 6, 688, 584, hin2Cc.paper, hin2Cc.green, 1.6, 12))
  p.push(hin2CTxt(350, 30, 'the 36-cell pronoun grid: 9 rows × 4 case forms', 13.5, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CTxt(350, 48, 'tier-coloured by person — 1st the speaker, 2nd the listener, 3rd the pointed-at', 10.5, hin2Cc.tealInk))
  // column headers
  const heads: Array<[number, string, string]> = [
    [148, 'direct', 'the citation form'],
    [301, 'को-form', 'to / for it'],
    [454, 'ने-form', 'did (perfective)'],
    [607, 'genitive', 'my / his / of'],
  ]
  for (const [hx, hd, hs] of heads) {
    p.push(hin2CTxt(hx, 80, hd, 12.5, hin2Cc.deep, 'middle', '700'))
    p.push(hin2CTxt(hx, 94, hs, 9.5, hin2Cc.tealInk))
  }
  // tier bands (left)
  const bands: Array<[string, number, number]> = [
    ['1st', 100, 100], ['2nd', 204, 152], ['3rd', 360, 204],
  ]
  for (const [tier, by, bh] of bands) {
    p.push(hin2CRect(20, by, 44, bh, hin2Cc.white, tierCol[tier]!, 2, 8))
    p.push(hin2CTxtRot(42, by + bh / 2, tier, 10, tierCol[tier]!))
  }
  // the 36 cells
  rows.forEach((r, i) => {
    const y = 100 + i * 52
    const col = tierCol[r[0]]!
    for (let c = 0; c < 4; c++) {
      const x = [74, 227, 380, 533][c]!
      p.push(hin2CRect(x, y, 148, 48, hin2Cc.white, hin2Cc.sep, 1.4, 6))
      p.push(hin2CDev(x + 74, y + 21, r[1 + c * 2]!, 19, col, '600'))
      p.push(hin2CTxt(x + 74, y + 39, r[2 + c * 2]!, 9.5, hin2Cc.tealInk))
    }
  })
  p.push(hin2CTxt(350, 580, '9 × 4 = 36 cells — fused in rows 1-4 (मेरा, हमारा, तेरा, तुम्हारा), spaced in rows 5-9 (आप का, इस का, उस का, इन का, उन का)', 10.5, hin2Cc.ink, 'middle', '700'))
  return hin2CSvg(700, 596, label, p.join(''))
}

/* F2 — the politeness ladder: तू → तुम → आप with verb echoes */
const hin2CFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2CRect(6, 6, 688, 448, hin2Cc.paper, hin2Cc.green, 1.6, 12))
  p.push(hin2CTxt(350, 28, 'the politeness ladder: three rungs, three verb echoes', 13.5, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CTxt(350, 46, 'the pronoun picks the rung — the verb must climb with it', 10.5, hin2Cc.tealInk))
  p.push(hin2CLine(40, 225, 455, 62, hin2Cc.sep, 2.2, '5 6'))
  const steps: Array<[number, number, string, string, string, string, string, string, string, string]> = [
    [26, 240, '1', 'तू', 'tū', 'intimate', 'तू जाता है', 'tū jātā hai', 'to a little brother, a close friend, a deity', hin2Cc.orange],
    [246, 160, '2', 'तुम', 'tum', 'familiar', 'तुम जाते हो', 'tum jāte ho', 'to a classmate, a cousin, a colleague', hin2Cc.amber],
    [466, 80, '3', 'आप', 'āp', 'formal', 'आप जाते हैं', 'āp jāte haiṃ', 'to an elder, a stranger, a customer', hin2Cc.teal],
  ]
  for (const [x, y, dig, dev, iast, reg, sent, sentI, aud, col] of steps) {
    p.push(hin2CRect(x, y, 200, 150, hin2Cc.white, col, 2.4, 10))
    p.push(hin2CBadge(x + 22, y + 22, dig, col))
    p.push(hin2CDev(x + 100, y + 52, dev, 24, col, '600'))
    p.push(hin2CTxt(x + 100, y + 72, iast, 9.5, hin2Cc.tealInk))
    p.push(hin2CPill(x + 100 - Math.round((reg.length * 10.5 * 0.56 + 16) / 2), y + 82, reg, col))
    p.push(hin2CDev(x + 100, y + 122, sent, 17))
    p.push(hin2CTxt(x + 100, y + 140, sentI, 9.5, hin2Cc.tealInk))
    p.push(hin2CTxt(x + 100, y + 166, aud, 9.5, hin2Cc.ink))
  }
  p.push(hin2CArrow(232, 296, 244, 262, hin2Cc.amber, 2.4))
  p.push(hin2CArrow(452, 216, 464, 182, hin2Cc.amber, 2.4))
  p.push(hin2CRect(26, 412, 648, 34, hin2Cc.panel, hin2Cc.amber, 1.6, 8))
  p.push(hin2CTxt(350, 434, 'feminine echo — तू जाती है (jātī hai) · तुम जाती हो · आप जाती हैं: the gender slot rides the same ladder', 11, hin2Cc.ink, 'middle', '700'))
  return hin2CSvg(700, 460, label, p.join(''))
}

/* F3 — the demonstrative axis: यह/ये near, वह/वे far */
const hin2CFig3 = (label: string): string => {
  const p: string[] = []
  const boxes: Array<[number, string, string, string, string, string, string, string, string, string, string, string, string, string]> = [
    [30, 'NEAR — at hand', 'singular', 'यह', 'yah', 'इसे (ise)', 'इसने (isne)', 'इस का (is kā)', 'plural', 'ये', 'ye', 'इन्हें (inheṃ)', 'इन्होंने (inhoṃne)', 'इन का (in kā)'],
    [370, 'FAR — out of reach', 'singular', 'वह', 'vah', 'उसे (use)', 'उसने (usne)', 'उस का (us kā)', 'plural', 'वे', 've', 'उन्हें (unheṃ)', 'उन्होंने (unhoṃne)', 'उन का (un kā)'],
  ]
  p.push(hin2CRect(6, 6, 688, 418, hin2Cc.paper, hin2Cc.green, 1.6, 12))
  p.push(hin2CTxt(350, 28, 'the demonstrative axis: यह/ये near, वह/वे far', 13.5, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CTxt(350, 46, 'one distance axis, four forms — the same words double as third-person pronouns', 10.5, hin2Cc.tealInk))
  for (const [bx, head, sgLab, sgDev, sgIast, sgKo, sgNe, sgGen, plLab, plDev, plIast, plKo, plNe, plGen] of boxes) {
    p.push(hin2CRect(bx, 60, 300, 246, hin2Cc.white, bx < 200 ? hin2Cc.green : hin2Cc.teal, 2.4, 10))
    p.push(hin2CPill(bx + 150 - Math.round((head.length * 10.5 * 0.56 + 16) / 2), 70, head, bx < 200 ? hin2Cc.deep : hin2Cc.teal))
    p.push(hin2CPill(bx + 150 - 42, 104, sgLab, hin2Cc.lime, 9.5))
    p.push(hin2CDev(bx + 150, 148, sgDev, 26))
    p.push(hin2CTxt(bx + 150, 168, sgIast, 9.5, hin2Cc.tealInk))
    p.push(hin2CTxt(bx + 150, 188, 'को ' + sgKo + ' · ने ' + sgNe, 10.5, hin2Cc.ink))
    p.push(hin2CTxt(bx + 150, 204, 'genitive ' + sgGen, 10.5, hin2Cc.orange, 'middle', '700'))
    p.push(hin2CPill(bx + 150 - 40, 218, plLab, hin2Cc.lime, 9.5))
    p.push(hin2CDev(bx + 150, 256, plDev, 26))
    p.push(hin2CTxt(bx + 150, 274, plIast, 9.5, hin2Cc.tealInk))
    p.push(hin2CTxt(bx + 150, 290, 'को ' + plKo + ' · ने ' + plNe, 10.5, hin2Cc.ink))
    p.push(hin2CTxt(bx + 150, 302, 'genitive ' + plGen, 10.5, hin2Cc.orange, 'middle', '700'))
  }
  p.push(hin2CArrow(36, 350, 664, 350, hin2Cc.amber, 2.4))
  p.push(hin2CTxt(92, 374, 'यहाँ (yahāṃ) here', 10.5, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CTxt(608, 374, 'वहाँ (vahāṃ) there', 10.5, hin2Cc.teal, 'middle', '700'))
  p.push(hin2CTxt(350, 374, 'distance decides the row', 10, hin2Cc.orange, 'middle', '700'))
  p.push(hin2CTxt(350, 406, 'the adverb cousins यहाँ/वहाँ ride the same axis — and वे (ve) doubles as the honorific plural for one revered person', 10.5, hin2Cc.ink, 'middle', '700'))
  return hin2CSvg(700, 430, label, p.join(''))
}

/* F4 — the interrogative family: 7 chips, 2 marked inflecting */
const hin2CFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2CRect(6, 6, 688, 448, hin2Cc.paper, hin2Cc.green, 1.6, 12))
  p.push(hin2CTxt(350, 28, 'the interrogative family: 7 questions, 5 fixed and 2 inflecting', 13.5, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CTxt(350, 46, 'the census pins it exactly: 7 = 5 invariant + 2 that bend their shape × 3 forms', 10.5, hin2Cc.tealInk))
  const fixed: Array<[string, string, string]> = [
    ['कौन', 'kaun', 'who — persons'],
    ['क्या', 'kyā', 'what — things'],
    ['कहाँ', 'kahāṃ', 'where — place'],
    ['कब', 'kab', 'when — time'],
    ['क्यों', 'kyoṃ', 'why — reason'],
  ]
  fixed.forEach((f, i) => {
    const x = 24 + i * 134
    p.push(hin2CRect(x, 62, 124, 122, hin2Cc.white, hin2Cc.sep, 2, 10))
    p.push(hin2CDev(x + 62, 104, f[0], 24))
    p.push(hin2CTxt(x + 62, 126, f[1], 9.5, hin2Cc.tealInk))
    p.push(hin2CTxt(x + 62, 146, f[2], 9.5, hin2Cc.ink))
    p.push(hin2CPill(x + 62 - 44, 156, 'INVARIANT', hin2Cc.lime, 9.5))
  })
  const inf: Array<[number, string, string, Array<[string, string, string]>, string]> = [
    [60, 'कैसा', 'kaisā — what like?', [['कैसा', 'kaisā', 'm sg'], ['कैसी', 'kaisī', 'f sg'], ['कैसे', 'kaise', 'm pl']], 'asks the quality'],
    [360, 'कितना', 'kitnā — how much?', [['कितना', 'kitnā', 'm sg'], ['कितनी', 'kitnī', 'f sg'], ['कितने', 'kitne', 'm pl']], 'asks the quantity'],
  ]
  for (const [x, dev, iast, forms, job] of inf) {
    p.push(hin2CRect(x, 208, 280, 186, hin2Cc.panel, hin2Cc.amber, 2.6, 10))
    p.push(hin2CPill(x + 140 - 62, 218, 'INFLECTS ×3', hin2Cc.orange, 10.5, hin2Cc.white))
    p.push(hin2CDev(x + 140, 262, dev, 26, hin2Cc.orange, '600'))
    p.push(hin2CTxt(x + 140, 282, iast, 9.5, hin2Cc.tealInk))
    p.push(hin2CTxt(x + 140, 298, job, 9.5, hin2Cc.ink, 'middle', '700'))
    forms.forEach((f, i) => {
      const fx = x + 14 + i * 86
      p.push(hin2CRect(fx, 310, 80, 74, hin2Cc.white, hin2Cc.amber, 1.6, 8))
      p.push(hin2CDev(fx + 40, 336, f[0], 16))
      p.push(hin2CTxt(fx + 40, 354, f[1], 9.5, hin2Cc.tealInk))
      p.push(hin2CTxt(fx + 40, 372, f[2], 9.5, hin2Cc.deep, 'middle', '700'))
    })
  }
  p.push(hin2CArrow(332, 296, 356, 296, hin2Cc.amber, 2.2))
  p.push(hin2CTxt(350, 428, 'the inflecting pair agree like adjectives — कैसी किताब? (kaisī kitāb?) · कितने लड़के? (kitne larke?)', 10.5, hin2Cc.ink, 'middle', '700'))
  return hin2CSvg(700, 460, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the rung-picker: three situations → three rungs */
const hin2CSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2CRect(6, 6, 328, 152, hin2Cc.paper, hin2Cc.teal, 1.6, 10))
  p.push(hin2CTxt(170, 26, 'the rung-picker: distance picks the rung', 12, hin2Cc.deep, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['the headmaster', 'आप जाते हैं', 'formal'],
    ['a classmate', 'तुम जाते हो', 'familiar'],
    ['a little brother', 'तू जाता है', 'intimate'],
  ]
  rows.forEach((r, i) => {
    const y = 50 + i * 30
    p.push(hin2CTxt(20, y, r[0], 9.5, hin2Cc.ink, 'start', '700'))
    p.push(hin2CArrow(98, y - 4, 122, y - 4, hin2Cc.orange, 2))
    p.push(hin2CDev(196, y + 2, r[1], 14))
    p.push(hin2CTxt(288, y, r[2], 9.5, hin2Cc.tealInk, 'start'))
  })
  p.push(hin2CTxt(170, 142, 'the verb must climb with the pronoun — three rungs, three endings', 9.5, hin2Cc.tealInk))
  return hin2CSvg(340, 164, label, p.join(''))
}

/* S2 — the row-lookup machine: "their (far) book" */
const hin2CSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2CRect(6, 6, 328, 148, hin2Cc.paper, hin2Cc.teal, 1.6, 10))
  p.push(hin2CTxt(170, 26, 'the row-lookup: their (far) book', 12, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CDev(56, 58, 'वे', 18))
  p.push(hin2CTxt(56, 76, 've · far pl row', 9.5, hin2Cc.tealInk))
  p.push(hin2CArrow(84, 52, 108, 52, hin2Cc.orange, 2))
  p.push(hin2CDev(146, 58, 'उन का', 16))
  p.push(hin2CTxt(146, 76, 'un kā · the genitive cell', 9.5, hin2Cc.tealInk))
  p.push(hin2CArrow(178, 52, 202, 52, hin2Cc.orange, 2))
  p.push(hin2CDev(252, 58, 'उन की', 16))
  p.push(hin2CTxt(252, 76, 'un kī · का → की', 9.5, hin2Cc.tealInk))
  p.push(hin2CDev(170, 106, 'उन की किताब', 18, hin2Cc.deep, '600'))
  p.push(hin2CTxt(170, 124, 'un kī kitāb — their book', 9.5, hin2Cc.ink))
  p.push(hin2CTxt(170, 140, 'का becomes की before the f किताब — lesson 2.2\u2019s cascade', 9.5, hin2Cc.tealInk))
  return hin2CSvg(340, 160, label, p.join(''))
}

/* S3 — the कैसा/कितना inflection picker */
const hin2CSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2CRect(6, 6, 328, 148, hin2Cc.paper, hin2Cc.teal, 1.6, 10))
  p.push(hin2CTxt(170, 26, 'the कैसा/कितना picker: agree with the noun', 12, hin2Cc.deep, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['कैसा लड़का?', 'm sg noun → kaisā'],
    ['कैसी किताब?', 'f sg noun → kaisī'],
    ['कितने लड़के?', 'm pl noun → kitne'],
  ]
  rows.forEach((r, i) => {
    const y = 54 + i * 28
    p.push(hin2CDev(96, y, r[0], 14))
    p.push(hin2CTxt(266, y - 4, r[1], 9.5, hin2Cc.tealInk, 'end'))
  })
  p.push(hin2CTxt(170, 140, 'the question word copies the noun\u2019s gender and number — like an adjective', 9.5, hin2Cc.ink, 'middle'))
  return hin2CSvg(340, 160, label, p.join(''))
}

/* S4 — the अपना decision: does the possessor equal the subject? */
const hin2CSol4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2CRect(6, 6, 328, 158, hin2Cc.paper, hin2Cc.teal, 1.6, 10))
  p.push(hin2CTxt(170, 26, 'अपना or उसका? — audit the subject', 12, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CPill(20, 40, 'possessor = subject?', hin2Cc.orange, 10, hin2Cc.white))
  p.push(hin2CTxt(170, 66, 'yes → अपना / अपनी / अपने (reflexive)', 10.5, hin2Cc.deep, 'middle', '700'))
  p.push(hin2CDev(170, 90, 'राम अपनी किताब पढ़ता है', 14))
  p.push(hin2CTxt(170, 106, 'Rām reads his own book — Rām owns it', 9.5, hin2Cc.tealInk))
  p.push(hin2CTxt(170, 124, 'no → मेरा, तेरा, उसका… (plain genitive)', 10.5, hin2Cc.orange, 'middle', '700'))
  p.push(hin2CDev(170, 144, 'राम उसकी किताब पढ़ता है', 14))
  p.push(hin2CTxt(170, 152, 'Rām reads another boy\u2019s book — meaning shifts', 9.5, hin2Cc.tealInk))
  return hin2CSvg(340, 170, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */


/**
 * hindi — chapter 2 — lesson 2.4 "The Adjective's Agreement"
 * (SEAT D of the hindi-ch02 authoring swarm; the pinned data of
 * SPEC_CORE.md §Seat D, verified by pin_check_hin201.py's 2.4 block).
 *
 * The lesson carries the adjective engine: the -ā inflecting grid of
 * 4 cells with 3 distinct suffixes (-ā m.sg, -ī f.sg, -e m.pl, -ī f.pl —
 * the f.pl borrows the f.sg -ī, and the m.pl -e moonlights as the m.sg
 * oblique form = the overlap cell), the acchā four-way (अच्छा/अच्छी/
 * अच्छे/अच्छी), the invariant class of 5 (ख़राब मुश्किल आसान ख़ुश स्मार्ट —
 * one form for all four cells: ख़राब लड़का AND ख़राब लड़की), the से/सबसे
 * comparison ladder (राम 175 > श्याम 168; सबसे लंबा = हरि 182, the
 * brute-forced max of 175/168/182) and the three agreement targets
 * (noun + verb echo + genitive: अच्छे लड़के की किताब).
 *
 * Prefix law: every helper and figure function carries the hin2D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin2Dc = {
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
const hin2Df = 'system-ui, sans-serif'
const hin2Dr = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin2D SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin2DTxt = (
  x: number, y: number, s: string,
  size = 12, color = hin2Dc.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Dr(x)}" y="${hin2Dr(y)}" font-family="${hin2Df}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin2DDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin2Dc.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin2Dr(x)}" y="${hin2Dr(y)}" font-family="${hin2Df}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Dc.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin2Dr(x1)}" y1="${hin2Dr(y1)}" x2="${hin2Dr(x2)}" y2="${hin2Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin2DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin2Dr(x)}" y="${hin2Dr(y)}" width="${hin2Dr(w)}" height="${hin2Dr(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin2DArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin2Dr(x)},${hin2Dr(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin2DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Dc.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin2DLine(x1, y1, x2, y2, color, w, dash) + hin2DArrowHead(x2, y2, a, color)
}

const hin2DPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin2Dc.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin2DRect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin2DTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin2DBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin2Dr(cx)}" cy="${hin2Dr(cy)}" r="9.5" fill="${hin2Dc.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin2Dr(cx)}" y="${hin2Dr(cy + 4)}" font-family="${hin2Df}" font-size="11" fill="${hin2Dc.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 4-form agreement grid: 4 cells, 3 distinct suffixes,       */
/*      the -ī doubling + the -e oblique overlap marked                */
const hin2DFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 420, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the inflecting adjective grid: four cells, three distinct suffixes', 13.5, hin2Dc.deep, 'middle', '700'))
  // m.sg cell
  p.push(hin2DRect(36, 54, 300, 132, hin2Dc.panel, hin2Dc.amber, 2.2, 10))
  p.push(hin2DBadge(58, 76, '1', hin2Dc.amber))
  p.push(hin2DTxt(196, 80, 'MASCULINE SINGULAR', 11, hin2Dc.amber, 'middle', '700'))
  p.push(hin2DDev(196, 122, 'अच्छा', 30))
  p.push(hin2DTxt(196, 148, 'acchā larkā · अच्छा लड़का', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(58, 152, 'suffix -ā', hin2Dc.amber, 10.5))
  // f.sg cell
  p.push(hin2DRect(364, 54, 300, 132, hin2Dc.panel2, hin2Dc.orange, 2.2, 10))
  p.push(hin2DBadge(386, 76, '2', hin2Dc.orange))
  p.push(hin2DTxt(524, 80, 'FEMININE SINGULAR', 11, hin2Dc.orange, 'middle', '700'))
  p.push(hin2DDev(524, 122, 'अच्छी', 30))
  p.push(hin2DTxt(524, 148, 'acchī larkī · अच्छी लड़की', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(386, 152, 'suffix -ī', hin2Dc.orange, 10.5))
  // m.pl cell — the overlap cell
  p.push(hin2DRect(36, 204, 300, 132, hin2Dc.white, hin2Dc.teal, 2.2, 10))
  p.push(hin2DBadge(58, 226, '3', hin2Dc.teal))
  p.push(hin2DTxt(196, 230, 'MASCULINE PLURAL', 11, hin2Dc.teal, 'middle', '700'))
  p.push(hin2DDev(196, 272, 'अच्छे', 30))
  p.push(hin2DTxt(196, 298, 'acchē larke · अच्छे लड़के', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(58, 302, 'suffix -e · also the m.sg oblique form', hin2Dc.teal, 10))
  // f.pl cell — shares f.sg
  p.push(hin2DRect(364, 204, 300, 132, hin2Dc.white, hin2Dc.red, 2.2, 10))
  p.push(hin2DBadge(386, 226, '4', hin2Dc.red))
  p.push(hin2DTxt(524, 230, 'FEMININE PLURAL', 11, hin2Dc.red, 'middle', '700'))
  p.push(hin2DDev(524, 272, 'अच्छी', 30))
  p.push(hin2DTxt(524, 298, 'acchī larkiyāṃ · अच्छी लड़कियाँ', 11.5, hin2Dc.ink, 'middle', '700'))
  p.push(hin2DPill(386, 302, 'suffix -ī · shares f.sg', hin2Dc.red, 10))
  // the -ī doubling link between cells 2 and 4
  p.push(hin2DLine(524, 186, 524, 204, hin2Dc.red, 2.4, '4 3'))
  p.push(hin2DArrow(524, 186, 524, 203, hin2Dc.red, 2.4, '4 3'))
  p.push(hin2DTxt(636, 197, 'the -ī doubling', 10.5, hin2Dc.red, 'middle', '700'))
  // the overlap tag arrow on cell 3
  p.push(hin2DTxt(196, 330, 'the -e overlap: this form returns in अच्छे लड़के की किताब (m.sg oblique)', 10, hin2Dc.tealInk, 'middle', '600'))
  // bottom band
  p.push(hin2DRect(36, 356, 628, 56, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 382, '4 cells, 3 distinct suffixes: the -ī serves both feminine cells, the -e moonlights as the oblique', 11.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(350, 402, 'stem अच्छ + (-ā | -ī | -e | -ī) — the whole inflecting engine on one card', 10.5, hin2Dc.tealInk, 'middle'))
  return hin2DSvg(700, 432, label, p.join(''))
}

/* F2 — the inflecting-vs-invariant split board with the 5 invariants  */
const hin2DFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 392, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the split board: five adjectives bend, five never bend', 13.5, hin2Dc.deep, 'middle', '700'))
  // left: the -ā class bends
  p.push(hin2DRect(30, 54, 302, 258, hin2Dc.panel, hin2Dc.amber, 2.2, 10))
  p.push(hin2DTxt(181, 80, 'THE -ā CLASS — bends', 11.5, hin2Dc.amber, 'middle', '700'))
  p.push(hin2DRect(50, 96, 84, 52, hin2Dc.white, hin2Dc.amber, 2, 8))
  p.push(hin2DDev(92, 130, 'अच्छा', 20))
  p.push(hin2DRect(140, 96, 84, 52, hin2Dc.white, hin2Dc.orange, 2, 8))
  p.push(hin2DDev(182, 130, 'अच्छी', 20, hin2Dc.orange))
  p.push(hin2DRect(230, 96, 84, 52, hin2Dc.white, hin2Dc.teal, 2, 8))
  p.push(hin2DDev(272, 130, 'अच्छे', 20, hin2Dc.teal))
  p.push(hin2DArrow(134, 122, 139, 122, hin2Dc.orange, 2))
  p.push(hin2DArrow(224, 122, 229, 122, hin2Dc.teal, 2))
  p.push(hin2DTxt(181, 168, 'one stem, three suffix shapes, four jobs', 10.5, hin2Dc.tealInk, 'middle'))
  p.push(hin2DTxt(181, 196, 'the class roster (same engine):', 10.5, hin2Dc.ink, 'middle', '600'))
  p.push(hin2DTxt(181, 218, 'लंबा lambā · छोटा choṭā · नया nayā', 11, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(181, 240, 'काला kālā · पूरा pūrā · नीला nīlā', 11, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(181, 268, 'each ends in -ā: the hook the suffix engine grabs', 10, hin2Dc.tealInk, 'middle'))
  p.push(hin2DTxt(181, 296, 'test: लंबा लड़का → लंबी लड़की — the tail moved', 10, hin2Dc.amber, 'middle', '700'))
  // right: the invariant five
  p.push(hin2DRect(356, 54, 314, 258, hin2Dc.panel2, hin2Dc.red, 2.2, 10))
  p.push(hin2DTxt(513, 80, 'THE INVARIANT FIVE — one form', 11.5, hin2Dc.red, 'middle', '700'))
  const inv: Array<[string, string]> = [
    ['ख़राब', 'ḵẖarāb'], ['मुश्किल', 'muśkil'], ['आसान', 'āsān'], ['ख़ुश', 'ḵẖuś'], ['स्मार्ट', 'smārṭ'],
  ]
  inv.forEach((w, i) => {
    const x = 374 + (i % 3) * 96
    const y = 94 + Math.floor(i / 3) * 62
    p.push(hin2DRect(x, y, 84, 50, hin2Dc.white, hin2Dc.red, 2, 8))
    p.push(hin2DDev(x + 42, y + 26, w[0], 17))
    p.push(hin2DTxt(x + 42, y + 44, w[1], 9.5, hin2Dc.tealInk, 'middle'))
  })
  p.push(hin2DTxt(513, 226, 'the one-form law, both cells at once:', 10.5, hin2Dc.ink, 'middle', '600'))
  p.push(hin2DRect(374, 238, 130, 34, hin2Dc.white, hin2Dc.red, 1.8, 8))
  p.push(hin2DDev(439, 261, 'ख़राब लड़का', 15))
  p.push(hin2DRect(516, 238, 130, 34, hin2Dc.white, hin2Dc.red, 1.8, 8))
  p.push(hin2DDev(581, 261, 'ख़राब लड़की', 15))
  p.push(hin2DTxt(513, 296, 'same word before the boy AND the girl — no tail ever moves', 10, hin2Dc.tealInk, 'middle'))
  // bottom band
  p.push(hin2DRect(30, 330, 640, 46, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 350, 'the test the board encodes: ends in -ā → bend it (3 suffix shapes); ends in a consonant', 11, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(350, 368, 'or any other vowel → invariant (1 form for all 4 cells) — ख़राब, मुश्किल, आसान, ख़ुश, स्मार्ट', 10.5, hin2Dc.tealInk, 'middle'))
  return hin2DSvg(700, 404, label, p.join(''))
}

/* F3 — the से/सबसे comparison ladder: 175/168/182 with the max ring   */
const hin2DFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 416, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the से / सबसे ladder: one adjective, no new forms, two jobs done', 13.5, hin2Dc.deep, 'middle', '700'))
  const base = 320
  const bars: Array<[string, string, number, string]> = [
    ['श्याम', 'Śyām', 168, hin2Dc.amber],
    ['राम', 'Rām', 175, hin2Dc.orange],
    ['हरि', 'Hari', 182, hin2Dc.deep],
  ]
  bars.forEach((b, i) => {
    const h = (b[2] - 100) * 2
    const x = 120 + i * 180
    p.push(hin2DRect(x, base - h, 90, h, i === 2 ? hin2Dc.panel2 : hin2Dc.panel, b[3], 2.2, 6))
    p.push(hin2DTxt(x + 45, base - h - 12, String(b[2]) + ' cm', 12.5, b[3], 'middle', '700'))
    p.push(hin2DDev(x + 45, base + 26, b[0], 17))
    p.push(hin2DTxt(x + 45, base + 46, b[1], 10.5, hin2Dc.tealInk, 'middle'))
  })
  p.push(hin2DLine(60, base, 640, base, hin2Dc.ink, 2.4))
  // the से arrow: राम clears श्याम
  p.push(hin2DArrow(320, 152, 240, 166, hin2Dc.orange, 2.4))
  p.push(hin2DTxt(200, 128, 'राम श्याम से लंबा है', 11.5, hin2Dc.orange, 'middle', '700'))
  p.push(hin2DTxt(200, 108, 'से marks the bar · 175 > 168', 10.5, hin2Dc.tealInk, 'middle'))
  // the max ring on हरि 182
  p.push(`<circle cx="525" cy="130" r="30" fill="none" stroke="${hin2Dc.red}" stroke-width="2.6" stroke-dasharray="6 4"/>`)
  p.push(hin2DTxt(525, 96, 'सबसे लंबा — the max ring', 11, hin2Dc.red, 'middle', '700'))
  p.push(hin2DTxt(525, 112, 'max{175, 168, 182} = 182 → हरि', 10.5, hin2Dc.red, 'middle', '700'))
  // bottom band
  p.push(hin2DRect(36, 356, 628, 52, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 378, 'लंबा never changes shape here — Hindi compares by marker words, not by new endings', 11.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(350, 398, 'से builds the comparative; सबसे (सब + से, "than all") builds the superlative — invariants ride along unchanged', 10.5, hin2Dc.tealInk, 'middle'))
  return hin2DSvg(700, 428, label, p.join(''))
}

/* F4 — the genitive-chain agreement: अच्छे लड़के की किताब, two echoes */
const hin2DFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 688, 372, hin2Dc.paper, hin2Dc.green, 1.6, 12))
  p.push(hin2DTxt(350, 32, 'the genitive chain: अच्छे लड़के की किताब — every link agrees', 13.5, hin2Dc.deep, 'middle', '700'))
  // the four chain boxes
  const boxes: Array<[number, string, string, string, string]> = [
    [46, 'अच्छे', 'acchē', 'adjective', hin2Dc.amber],
    [216, 'लड़के', 'larke', 'noun · m.sg oblique', hin2Dc.teal],
    [404, 'की', 'kī', 'genitive · f', hin2Dc.orange],
    [540, 'किताब', 'kitāb', 'noun · f.sg', hin2Dc.red],
  ]
  boxes.forEach((b, i) => {
    const wide = i === 3 ? 122 : i === 2 ? 76 : 154
    p.push(hin2DRect(b[0], 84, wide, 96, i === 1 ? hin2Dc.panel : hin2Dc.white, b[4], 2.4, 10))
    p.push(hin2DDev(b[0] + wide / 2, 124, b[1], 26))
    p.push(hin2DTxt(b[0] + wide / 2, 150, b[2], 11, hin2Dc.ink, 'middle', '700'))
    p.push(hin2DTxt(b[0] + wide / 2, 168, b[3], 9.5, hin2Dc.tealInk, 'middle'))
  })
  // echo 1: adjective bends to its noun
  p.push(hin2DArrow(123, 196, 271, 196, hin2Dc.amber, 2.6))
  p.push(hin2DTxt(197, 216, 'echo 1 — the adjective bends to its noun (oblique -e)', 11, hin2Dc.amber, 'middle', '700'))
  // echo 2: genitive bends to the possessed
  p.push(hin2DArrow(447, 196, 577, 196, hin2Dc.orange, 2.6))
  p.push(hin2DTxt(512, 216, 'echo 2 — the genitive bends to the possessed', 11, hin2Dc.orange, 'middle', '700'))
  // the overlap callout
  p.push(hin2DRect(46, 244, 324, 62, hin2Dc.panel2, hin2Dc.teal, 2, 10))
  p.push(hin2DTxt(208, 268, 'the -e overlap, live: अच्छे here is m.sg OBLIQUE,', 10.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(208, 288, 'the very form cell 3 of the grid prints for m.pl', 10.5, hin2Dc.tealInk, 'middle'))
  p.push(hin2DRect(400, 244, 262, 62, hin2Dc.panel, hin2Dc.red, 2, 10))
  p.push(hin2DTxt(531, 268, 'ONE boy, ONE book: the की', 10.5, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DTxt(531, 288, 'points at किताब (f.sg), not at लड़के', 10.5, hin2Dc.tealInk, 'middle'))
  // bottom band
  p.push(hin2DRect(36, 322, 628, 40, hin2Dc.panel, hin2Dc.sep, 1.8, 10))
  p.push(hin2DTxt(350, 348, 'read it whole: acchē larke kī kitāb — the good boy\u2019s book; three agreement targets fired: noun, genitive, (verb next)', 10.5, hin2Dc.ink, 'middle', '600'))
  return hin2DSvg(700, 384, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* S1 — अच्छा across the four cells (2×2 mini grid) */
const hin2DSol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 328, 152, hin2Dc.paper, hin2Dc.teal, 1.6, 10))
  p.push(hin2DTxt(170, 28, 'अच्छा across the four cells', 12, hin2Dc.deep, 'middle', '700'))
  const cells: Array<[string, string, string]> = [
    ['अच्छा लड़का', 'acchā larkā', 'm sg'],
    ['अच्छी लड़की', 'acchī larkī', 'f sg'],
    ['अच्छे लड़के', 'acchē larke', 'm pl'],
    ['अच्छी लड़कियाँ', 'acchī larkiyāṃ', 'f pl'],
  ]
  cells.forEach((c, i) => {
    const x = 22 + (i % 2) * 156
    const y = 44 + Math.floor(i / 2) * 52
    p.push(hin2DRect(x, y, 148, 44, i % 2 === 0 ? hin2Dc.panel : hin2Dc.panel2, i < 2 ? hin2Dc.amber : hin2Dc.orange, 1.8, 8))
    p.push(hin2DDev(x + 74, y + 22, c[0], 14))
    p.push(hin2DTxt(x + 74, y + 38, c[1] + ' · ' + c[2], 8.5, hin2Dc.tealInk, 'middle'))
  })
  p.push(hin2DTxt(170, 144, 'four cells, three distinct forms — अच्छी serves both feminine cells', 9.5, hin2Dc.ink, 'middle'))
  return hin2DSvg(340, 164, label, p.join(''))
}

/* S2 — the two readings of अच्छे लड़के (direct plural vs oblique singular) */
const hin2DSol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 328, 170, hin2Dc.paper, hin2Dc.teal, 1.6, 10))
  p.push(hin2DTxt(170, 28, 'the two readings of अच्छे लड़के', 12, hin2Dc.deep, 'middle', '700'))
  p.push(hin2DRect(22, 44, 284, 40, hin2Dc.white, hin2Dc.teal, 2, 8))
  p.push(hin2DDev(70, 70, 'अच्छे लड़के', 15))
  p.push(hin2DTxt(224, 62, 'DIRECT: m.pl', 10.5, hin2Dc.teal, 'middle', '700'))
  p.push(hin2DTxt(224, 78, 'good boys (से दौड़ते? — दौड़ते हैं)', 8.5, hin2Dc.ink, 'middle'))
  p.push(hin2DRect(22, 96, 284, 40, hin2Dc.panel2, hin2Dc.orange, 2, 8))
  p.push(hin2DDev(70, 122, 'अच्छे लड़के की किताब', 13))
  p.push(hin2DTxt(224, 114, 'OBLIQUE: m.sg', 10.5, hin2Dc.orange, 'middle', '700'))
  p.push(hin2DTxt(224, 130, 'one boy\u2019s book — की forces it', 8.5, hin2Dc.ink, 'middle'))
  p.push(hin2DArrow(164, 84, 164, 95, hin2Dc.red, 2, '4 3'))
  p.push(hin2DTxt(170, 156, 'the genitive की is the referee: it demands the oblique reading', 9.5, hin2Dc.ink, 'middle'))
  return hin2DSvg(340, 182, label, p.join(''))
}

/* S3 — the mini comparison ladder with the max ring */
const hin2DSol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2DRect(6, 6, 328, 186, hin2Dc.paper, hin2Dc.teal, 1.6, 10))
  p.push(hin2DTxt(170, 28, 'the सबसे ladder, brute-forced', 12, hin2Dc.deep, 'middle', '700'))
  const base = 142
  const bars: Array<[string, number, string]> = [['श्याम', 168, hin2Dc.amber], ['राम', 175, hin2Dc.orange], ['हरि', 182, hin2Dc.deep]]
  bars.forEach((b, i) => {
    const h = (b[1] - 100) * 1.4
    const x = 40 + i * 96
    p.push(hin2DRect(x, base - h, 62, h, i === 2 ? hin2Dc.panel2 : hin2Dc.panel, b[2], 2, 6))
    p.push(hin2DTxt(x + 31, base - h - 10, String(b[1]), 11, b[2], 'middle', '700'))
    p.push(hin2DDev(x + 31, base + 20, b[0], 14))
  })
  p.push(hin2DLine(28, base, 320, base, hin2Dc.ink, 2))
  p.push(`<circle cx="277" cy="72" r="20" fill="none" stroke="${hin2Dc.red}" stroke-width="2.2" stroke-dasharray="5 3.5"/>`)
  p.push(hin2DTxt(170, 174, 'max{175, 168, 182} = 182 → सबसे लंबा = हरि', 10, hin2Dc.red, 'middle', '700'))
  return hin2DSvg(340, 198, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* staged block assembly (seat law: written and saved in stages)       */
/* ------------------------------------------------------------------ */
const hin2DBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'Every noun in Hindi walks around with a shadow. When the noun bends — through gender, through number, through the oblique cases of lesson 2.2 — a well-behaved adjective bends with it, and the copy is visible: the ending of the adjective changes to match. English stopped doing this a thousand years ago (a good boy, a good girl, good books — one form of good does all the work); Hindi kept the machine running. This lesson opens that machine: the four-cell agreement grid, the three suffixes that fill it, the five everyday adjectives that refuse to enter it, and the two small marker words से and सबसे that do the work English spends whole endings on — comparison.' },
  { kind: 'para', text: 'Hindi adjectives come in exactly two classes, and the dictionary tells you which. The first class — the -ā class — is huge and productive: अच्छा (acchā, good), लंबा (lambā, tall), छोटा (choṭā, small), नया (nayā, new), काला (kālā, black), नीला (nīlā, blue). Every member ends in -ā in its dictionary form, and that ending is the hook: the agreement engine grabs it and swaps it for the suffix the noun demands. The second class is the invariant class, and its best-known members are five everyday words: ख़राब (ḵẖarāb, bad), मुश्किल (muśkil, difficult), आसान (āsān, easy), ख़ुश (ḵẖuś, happy) and स्मार्ट (smārṭ, smart). None ends in -ā, so the engine has nothing to grab — one form serves every noun they will ever meet.' },
  { kind: 'callout', tone: 'definition', title: 'Agreement — the echo law', text: 'An inflecting adjective copies the gender and number of the noun it stands before, and the copy is written in the adjective\u2019s own tail: m.sg -ā, f.sg -ī, m.pl -e, f.pl -ī. The adjective always precedes its noun, and the copy always looks at the noun — never at the speaker, never at distant parts of the sentence. The echo is not the adjective\u2019s alone: the verb bends the same way (lesson 2.1\u2019s triplet) and the genitive bends toward what is owned. Three targets, one discipline: look at the noun.' },
  { kind: 'heading', text: 'The Four-Cell Grid' },
  { kind: 'para', text: 'The engine is a grid, and the grid is worth learning as a machine, not as a chant. Take the stem of any -ā adjective — strip the dictionary -ā and what is left is the part that never changes: अच्छ- from अच्छा, लंब- from लंबा, छोट- from छोटा. Now cross two switches, gender and number, and the grid hands back a suffix: masculine singular takes -ā (अच्छा लड़का, acchā larkā), feminine singular takes -ī (अच्छी लड़की, acchī larkī), masculine plural takes -e (अच्छे लड़के, acchē larke), feminine plural takes -ī again (अच्छी लड़कियाँ, acchī larkiyāṃ). Four cells — but count the distinct endings and you find only three: -ā, -ī, -e. The feminine plural borrows the feminine singular\u2019s -ī, and nothing is lost by the borrowing.' },
  { kind: 'table', caption: 'Table 1 — The four-cell agreement grid computed for the flagship adjective अच्छा (acchā): the stem is fixed, only the tail works.', head: ['Cell (gender × number)', 'Suffix', 'Form of अच्छा', 'Full phrase', 'IAST'], rows: [
    ['m sg', '-ā (ा)', 'अच्छा', 'अच्छा लड़का', 'acchā larkā — a good boy'],
    ['f sg', '-ī (ी)', 'अच्छी', 'अच्छी लड़की', 'acchī larkī — a good girl'],
    ['m pl', '-e (े) — also the m sg oblique', 'अच्छे', 'अच्छे लड़के', 'acchē larke — good boys'],
    ['f pl', '-ī (ी) — shares f sg', 'अच्छी', 'अच्छी लड़कियाँ', 'acchī larkiyāṃ — good girls'],
  ] },
  { kind: 'figure', caption: 'The inflecting adjective\u2019s grid: four cells of gender × number, three distinct suffixes, with the -ī doubling and the -e oblique overlap marked.', svg: hin2DFig1('Diagram of the four-cell adjective agreement grid showing accha, acchi, acche and acchi with their suffixes, the feminine doubling and the masculine plural oblique overlap') },
  { kind: 'derivation', title: 'Deriving the four forms of लंबा (lambā, tall)', statement: 'The stem is लंब (lamb-); the grid supplies the tail. Four steps run the whole machine.', steps: [
    { label: 'Strip the dictionary form', explanation: 'लंबा ends in -ā, so the stem is लंब (lamb-) — everything before the final -ā. The stem never changes; only the tail works.' },
    { label: 'Run the m sg cell', explanation: 'Masculine singular: stem + -ā → लंबा (lambā). This is the dictionary form itself; before लड़का it reads लंबा लड़का (lambā larkā, the tall boy).' },
    { label: 'Run the f sg and f pl cells', explanation: 'Feminine singular: stem + -ī → लंबी (lambī), as in लंबी लड़की (lambī larkī). Feminine plural: the same -ī, लंबी लड़कियाँ (lambī larkiyāṃ) — the doubling cell in action, one tail for two cells.' },
    { label: 'Run the m pl cell', explanation: 'Masculine plural: stem + -e → लंबे (lambe), लंबे लड़के (lambe larke). The same -e returns as the m sg oblique before a genitive: लंबे लड़के की दादी (lambe larke kī dādī, the tall boy\u2019s grandmother) — ONE boy, the की says so.' },
  ], result: 'लंबा · लंबी · लंबे · लंबी (lambā · lambī · lambe · lambī) — four cells, three distinct tails, stem untouched throughout.' },
  { kind: 'formula', name: 'The suffix law of the -ā class', latex: '\\text{form} = \\text{stem} + s, \\qquad s \\in \\{ -\\bar{a},\\ -\\bar{i},\\ -e \\}', note: 'The three suffix shapes serve the four cells: -ā (m sg), -ī (f sg AND f pl), -e (m pl, doubling as the m sg oblique). In Devanagari the tails print as ा (ā), ी (ī), े (e), and the stem never changes. Every -ā class adjective — अच्छा, लंबा, छोटा, नया, काला, नीला — runs the identical machine; the five invariants of the next section run no machine at all.' },
  { kind: 'para', text: 'Why is the grid allowed this economy — four cells, three suffixes? Because the feminine singular and the feminine plural never collide in the sentence: the noun itself changes (लड़की → लड़कियाँ), so the listener already knows whether the -ī on the adjective points at one girl or several. The adjective can afford to be lazy precisely because the noun is not. The same thrift runs through the case system of lesson 2.2: the noun went लड़का → लड़के in the m.sg oblique, and the adjective goes with it — अच्छा → अच्छे. Which produces the most instructive coincidence in the whole system: the m.pl form and the m.sg oblique form of an inflecting adjective are the same string, अच्छे (acchē).' },
  { kind: 'para', text: 'So अच्छे लड़के is genuinely ambiguous on its face — it can be good boys (direct m.pl) or of the good boy (m.sg oblique, waiting for a genitive). Hindi resolves the ambiguity with context, and usually with the very next word: अच्छे लड़के दौड़ते हैं (acchē larke daudtē haiṃ, the good boys run) — the plural verb settles it as m.pl; अच्छे लड़के की किताब (acchē larke kī kitāb) — the genitive की demands an oblique possessor, so अच्छे must be read as m.sg oblique: ONE boy\u2019s good book. The -e overlap cell is not a defect; it is two systems — agreement and case — sharing a corridor because they arrive at the same shape.' },
  { kind: 'callout', tone: 'warn', title: 'The plural-look trap', text: 'अच्छे लड़के की किताब does NOT mean the good boys\u2019 book on autopilot. The अच्छे is singular-oblique here: the possessed noun किताब is feminine singular, so की is the genitive, and की forces the possessor into the m.sg oblique form. For the true plural possessor you need the full oblique plural — अच्छे लड़कों की किताब (acchē ladkoṃ kī kitāb, the good boys\u2019 book) — where the noun itself carries the -ों of lesson 2.2. Examiners set this exact trap: the adjective looks plural, the genitive says otherwise. Read the का/की/के cascade, not the adjective\u2019s face.' },

  { kind: 'heading', text: 'The Invariant Five' },
  { kind: 'para', text: 'Now the other half of the board. Five adjectives carry a disproportionate share of everyday conversation — bad, difficult, easy, happy, smart — and none of them bends. ख़राब (ḵẖarāb) says the same word before every noun in the language: ख़राब लड़का (ḵẖarāb larkā, a bad boy), ख़राब लड़की (ḵẖarāb larkī, a bad girl), ख़राब लड़के (ḵẖarāb larke), ख़राब लड़कियाँ (ḵẖarāb larkiyāṃ) — one form, four cells, the one-form law. मुश्किल (muśkil), आसान (āsān), ख़ुश (ḵẖuś) and स्मार्ट (smārṭ) behave identically. The learner\u2019s job here is mostly restraint: these words do nothing, and doing nothing reliably is the skill.' },
  { kind: 'para', text: 'The reason is morphological, not mystical. The agreement engine needs a final -ā to grab: it strips the -ā and bolts on the new tail. Every one of the invariant five ends in a consonant — ख़राब in ब (b), मुश्किल in ल (l), आसान in न (n), ख़ुश in श (ś), स्मार्ट in ट (ṭ) — so there is no hook, and the word stands whole. Notice where the five come from: ख़राब, मुश्किल, आसान and ख़ुश arrive from the Persian and Arabic strata of the language, and स्मार्ट is a modern English loan. Loan adjectives that end in consonants never bend; a handful of loan -ā words (ज़्यादा, zyādā, more) also hold still, so treat the ending as the strong test for the native stock and confirm loanwords against the dictionary. The native -ā stock itself is regular: नया, पुराना, हरा all bend without exception.' },
  { kind: 'table', caption: 'Table 2 — The split board: the inflecting flagship against the five pinned invariants across all four cells.', head: ['Adjective', 'IAST', 'Class', 'm sg', 'f sg', 'm pl', 'f pl'], rows: [
    ['अच्छा', 'acchā', 'inflecting', 'अच्छा', 'अच्छी', 'अच्छे', 'अच्छी'],
    ['ख़राब', 'ḵẖarāb', 'invariant', 'ख़राब', 'ख़राब', 'ख़राब', 'ख़राब'],
    ['मुश्किल', 'muśkil', 'invariant', 'मुश्किल', 'मुश्किल', 'मुश्किल', 'मुश्किल'],
    ['आसान', 'āsān', 'invariant', 'आसान', 'आसान', 'आसान', 'आसान'],
    ['ख़ुश', 'ḵẖuś', 'invariant', 'ख़ुश', 'ख़ुश', 'ख़ुश', 'ख़ुश'],
    ['स्मार्ट', 'smārṭ', 'invariant', 'स्मार्ट', 'स्मार्ट', 'स्मार्ट', 'स्मार्ट'],
  ] },
  { kind: 'figure', caption: 'The split board: the -ā class bends through three suffix shapes while the invariant five — ख़राब, मुश्किल, आसान, ख़ुश, स्मार्ट — print one form in all four cells.', svg: hin2DFig2('Split board contrasting the inflecting accha class with the five invariant adjectives kharab, mushkil, asan, khush and smart that never change form') },
  { kind: 'para', text: 'The five are the pinned census for this chapter, not the whole class. The same ending-test admits more members as you read: तेज़ (tez, quick), लाल (lāl, red), साफ़ (sāf, clean) and बेकार (bekār, useless) end in consonants, while दुखी (dukhī, sad) and ज़रूरी (zarūrī, necessary) end in -ī — all stand still before every noun. What the invariant class never contains is a native -ā adjective, so the practical reading rule stays two lines long: ends in -ā, expect it to bend; ends in anything else, expect it to hold. One boundary case is worth naming for honesty: दयालू (dayālū, kind) holds still on its final -ū even though it is a native formation — the test is the final letter itself, not the word\u2019s class of origin.' },
  { kind: 'para', text: 'Sentences make the restraint visible. Across the four cells the invariant prints one token: ख़राब लड़का दौड़ता है (ḵẖarāb larkā daudtā hai, the bad boy runs), ख़राब लड़की दौड़ती है (ḵẖarāb larkī daudtī hai), ख़राब लड़के दौड़ते हैं (ḵẖarāb larke daudtē haiṃ), ख़राब लड़कियाँ दौड़ती हैं (ḵẖarāb larkiyāṃ daudtī haiṃ) — the noun and the verb swap tails four times, and ख़राब sits through all four sentences untouched. Negation changes nothing: मुश्किल नहीं (muśkil nahīṃ, not difficult), आसान नहीं (āsān nahīṃ, not easy) — the invariant holds before, after, and under नहीं. A useful reading habit follows: when you meet an adjective that never seems to move across a page of text, check its final letter before you assume you are misreading it — the odds are good you have met a sixth member of the invariant class.' },
  { kind: 'callout', tone: 'warn', title: 'Do not fix the invariants', text: 'The commonest written error in this lesson is inventing tails for invariant words: मुश्किला सवाल and मुश्किली सवाल are not words — मुश्किल सवाल (muśkil savāl, a difficult question) is the only correct phrase, and it stays मुश्किल before सवालें too (मुश्किल सवालें, difficult questions). A second trap is word-splitting: ख़ुश never becomes ख़ुशी, because ख़ुशी (ḵẖuśī) exists as a different WORD — the noun happiness, as in मुझे ख़ुशी है (mujhē ḵẖuśī hai, I am happy). The ending did not move; the word class did. When in doubt, the five pinned invariants print unchanged everywhere: ख़राब मुश्किल आसान ख़ुश स्मार्ट.' },
  { kind: 'heading', text: 'The Comparison Ladder' },
  { kind: 'para', text: 'Comparison in Hindi costs one small word and zero new endings. The marker is से (se) — the same postposition lesson 2.2 counted as from/with — now doing its next job: it marks the STANDARD, the thing being compared against. राम श्याम से लंबा है (Rām Śyām sē lambā hai, Ram is taller than Shyam): श्याम carries से because श्याम is the bar, राम is the claim, and the adjective लंबा simply stays लंबा — the m.sg tail of its noun राम. Give the bar its height and the claim checks out arithmetically: राम 175 cm, श्याम 168 cm, and 175 > 168, so the sentence is true. Flip the sentence and flip the direction: श्याम राम से छोटा है (Śyām Rām sē choṭā hai, Shyam is shorter than Ram) — छोटा, the antonym, same से, same unchanged tail.' },
  { kind: 'para', text: 'The superlative is built the same way with a bigger bar: सबसे (sabse) — visibly सब (sab, all) plus से (se), than-all. सबसे लंबा means taller-than-all. Measure the pinned ladder: राम 175 cm, श्याम 168 cm, हरि 182 cm. The maximum of the set {175, 168, 182} is 182 — brute force, no grammar needed — so हरि is सबसे लंबा (sabse lambā, the tallest), and the sentence हरि सबसे लंबा है is true in every register. Note what Hindi did NOT do: it did not invent a tallest form. English spends a suffix and a word (taller, most); Hindi spends से and सबसे and keeps लंबा exactly as the grid printed it. The invariant five ride along unchanged: यह रास्ता उस रास्ते से आसान है (yah rāstā us rāstē sē āsān hai, this route is easier than that one) — आसान moved nothing, and the oblique रास्ते under से is the noun\u2019s job from lesson 2.2, not the adjective\u2019s.' },
  { kind: 'formula', name: 'The superlative as a brute-force max', latex: '\\max\\{175,\\ 168,\\ 182\\} = 182', note: 'सबसे लंबा names whoever holds the maximum of the measured set: 182 cm is हरि\u2019s height, so हरि सबसे लंबा है. The comparative needs only से plus the unchanged adjective — राम श्याम से लंबा है because 175 > 168. No suffix is spent on comparison anywhere in the language; the grid tail you already own is the tail you keep.' },
  { kind: 'figure', caption: 'The से/सबसे ladder at the pinned heights — श्याम 168, राम 175, हरि 182 — with the से arrow marking the bar and the max ring closing on हरि at 182.', svg: hin2DFig3('Bar ladder of heights 168, 175 and 182 centimetres for Shyam, Ram and Hari with the comparative se arrow and the superlative max ring on Hari') },
  { kind: 'callout', tone: 'exam', title: 'Exam register: the two comparison moves', text: 'CBSE Course A/B and CUET frames test this material in two moves. Move one, error-spotting: राम श्याम लंबा है — missing से; the standard must be marked, so repair it to राम श्याम से लंबा है. Move two, data fill-in: राम 175 cm, श्याम 168 cm, हरि 182 cm — सबसे लंबा ___ है; brute-force the maximum (182), name हरि, and keep लंबा in the m.sg because हरि is masculine singular. Expect the invariant twist as a third move: यह किताब उस किताब से ___ है (मुश्किल) — मुश्किल stays मुश्किल; writing मुश्किला loses the mark. And expect the reverse reading: श्याम सबसे छोटा है (168 is the minimum).' },
  { kind: 'heading', text: 'The Three Agreement Targets' },
  { kind: 'para', text: 'The noun is the first target and the adjective the servant, but the noun\u2019s echo does not stop there. The verb bends to the same gender-and-number signal — lesson 2.1\u2019s triplet, recalled: लड़का अच्छा है (larkā acchā hai, the boy is good), लड़की अच्छी है (larkī acchī hai), लड़के दौड़ते हैं (larke daudtē haiṃ, the boys run), लड़कियाँ दौड़ती हैं (larkiyāṃ daudtī haiṃ). Read a full sentence and the adjective plus the verb form a double stamp of the same cell: अच्छी लड़की दौड़ती है (acchī larkī daudtī hai, the good girl runs) — two -ī tokens serving one f.sg cell. This is why agreement errors in Hindi are so visible: a wrong tail breaks two words at once, and the sentence announces the mistake to every reader.' },
  { kind: 'para', text: 'One refinement of target one: the echo fires in both positions of the sentence. Attributive — the adjective standing before its noun: अच्छी किताब (acchī kitāb, a good book). Predicative — the adjective standing after the noun, carrying the copula: किताब अच्छी है (kitāb acchī hai, the book is good). The tail is the same -ī in both, because the noun is the same noun; position changes, the cell does not. Hindi has no separate predicative form to learn — contrast the German and French machinery learners sweat over — so the practical rule is one line: wherever the adjective appears, it reads its noun\u2019s cell and prints that cell\u2019s tail. And the invariant five print their single form in both positions too: यह सवाल मुश्किल है (yah savāl muśkil hai, this question is difficult) — मुश्किल unbent, predicative as ever.' },
  { kind: 'para', text: 'The third target is the genitive, and it aims the opposite way. In अच्छे लड़के की किताब the की agrees not with the possessor लड़के (masculine!) but with the possessed किताब (feminine singular) — the kā/kī/ke cascade of lesson 2.2 chooses its form by looking FORWARD at what is owned. So the chain carries two independent echoes: the adjective अच्छे bends back to its noun लड़के (m.sg oblique — the -e overlap), and the genitive की bends forward to किताब. Change the possessed and the genitive moves: अच्छे लड़के का कमरा (acchē larke kā kamrā, the good boy\u2019s room — m.sg possessed, का). Change the possessor\u2019s cell and the adjective moves: अच्छी लड़की की किताब (acchī larkī kī kitāb), अच्छे लड़कों की किताबें (acchē ladkoṃ kī kitābēṃ). Every link in the chain is a signed contract, and every contract names its cell.' },
  { kind: 'example', title: 'One sentence, every agreement at work', steps: [
    'Read the target sentence: अच्छी लड़कियाँ अच्छे लड़कों से तेज़ दौड़ती हैं (acchī larkiyāṃ acchē ladkoṃ sē tez daudtī haiṃ) — the good girls run faster than the good boys.',
    'Take the subject first: लड़कियाँ is f.pl, so the adjective prints the borrowed -ī — अच्छी लड़कियाँ (acchī larkiyāṃ). Cell 4 of the grid, sharing cell 2\u2019s tail.',
    'Now the standard: से marks लड़के as the bar, and से (from lesson 2.2) demands the oblique — the noun goes लड़कों (m pl oblique), and its adjective follows into the -e form: अच्छे लड़कों (acchē ladkoṃ).',
    'Now the comparison word: तेज़ (tez, quick) ends in a consonant — invariant. It stays तेज़ for every noun in the language; no tail is invented for it.',
    'Finally the verb: दौड़ती हैं echoes the f.pl subject — the double stamp closes, and the sentence audits clean against the grid.',
    'Check the whole chain: अच्छी (f pl adj) + लड़कियाँ (f pl noun) + अच्छे (m pl obl adj) + लड़कों (m pl obl noun) + से (standard) + तेज़ (invariant) + दौड़ती हैं (f pl verb) — six agreement decisions, all consistent.',
  ], answer: 'अच्छी लड़कियाँ अच्छे लड़कों से तेज़ दौड़ती हैं — every tail consistent: -ī f pl, -e m pl oblique, से marking the bar, तेज़ invariant, दौड़ती हैं f pl.' },
  { kind: 'figure', caption: 'The genitive chain अच्छे लड़के की किताब with both agreement echoes drawn: the adjective bends back to its oblique noun, the genitive bends forward to the possessed.', svg: hin2DFig4('Chain diagram of acche larke ki kitab showing echo one from the adjective to the oblique noun and echo two from the genitive ki to the feminine noun kitab') },
  { kind: 'callout', tone: 'insight', title: 'The economy of three', text: 'Step back and price the system. English good needs zero forms; Hindi needs three — and buys with them a machine that marks gender and number twice per sentence (adjective plus verb) and again in every possession. Three tails (-ā, -ī, -e), five invariant hold-outs, two marker words (से, सबसे) — that is the entire adjective chapter of the grammar. Nothing else is coming: there is no fourth cell, no special comparative suffix, no agreement with the possessor. When a Hindi sentence looks complicated, audit it against this inventory and the complexity usually resolves into one familiar tail on one familiar word.' },
  { kind: 'para', text: 'Two interrogatives from lesson 2.3 turn out to be honorary adjectives: कैसा (kaisā, what kind of) and कितना (kitnā, how much) inflect exactly on this grid — कैसा लड़का, कैसी लड़की, कैसे लड़के (kaisā larkā, kaisī larkī, kaisē larke), कितनी किताबें (kitnī kitābēṃ, how many books). They are the questions the adjective answers, built with the adjective\u2019s own machinery — and कितना alone hints at where the course goes next, when the number words take over the counting.' },
  { kind: 'para', text: 'The possessive pronouns of lesson 2.3 are honorary adjectives too, and they are the daily proof that the grid runs everywhere. मेरा (merā, my) bends through all four cells: मेरा देश (merā deś, my country — m sg), मेरी किताब (merī kitāb — f sg), मेरे लड़के (merē larke — m pl, and the m sg oblique: मेरे लड़के की किताब), मेरी लड़कियाँ (merī larkiyāṃ — f pl, the same borrowed -ī). The possessive did not ask whom the country belongs to; it asked what the country IS, and printed that cell\u2019s tail. तेरा, हमारा, तुम्हारा, आप का, इस का — every genitive pronoun of lesson 2.3 runs the identical engine. Once you see that, the adjective stops being a topic and becomes a habit the whole language shares.' },
  { kind: 'para', text: 'One bridge to close. Numbers 2 and above drag their nouns into the plural cell — दो लड़के (do larke, two boys), तीन लड़कियाँ (tīn larkiyāṃ, three girls) — and any -ā adjective standing before them must print the plural tail: दो अच्छे लड़के (do acchē larke, two good boys), तीन अच्छी लड़कियाँ (tīn acchī larkiyāṃ). The agreement grid is about to meet the number words, and the number words have their own pinned census; that census is lesson 2.5.' },
  { kind: 'list', items: [
    'The grid: gender × number → suffix. Four cells, three tails — -ā (m sg), -ī (f sg AND f pl), -e (m pl, doubling as the m sg oblique).',
    'The machine: strip the dictionary -ā, bolt on the cell\u2019s tail — अच्छा अच्छी अच्छे अच्छी, लंबा लंबी लंबे लंबी, छोटा छोटी छोटे छोटी.',
    'The hold-outs: ख़राब मुश्किल आसान ख़ुश स्मार्ट never bend — ख़राब लड़का AND ख़राब लड़की, one form across all four cells.',
    'The ladder: से marks the standard (राम श्याम से लंबा है, 175 > 168); सबसे takes the maximum (max of 175, 168, 182 = 182 → हरि). The adjective never changes for comparison.',
    'The echoes: the adjective bends to its noun, the verb bends to the subject, the genitive का/की/के bends to the possessed — अच्छे लड़के की किताब.',
  ] },
  { kind: 'terms', items: [
    { term: 'viśeṣaṇ (विशेषण)', def: 'The adjective — literally the “special namer”, the word that qualifies a noun. Hindi places it before its noun, and most of it agrees.' },
    { term: 'agreement (the echo law)', def: 'The adjective’s copy of its noun’s gender and number, printed in the tail: m sg -ā, f sg -ī, m pl -e, f pl -ī. Also called concord; the verb and the genitive echo the same signal.' },
    { term: 'the -ā class', def: 'The inflecting adjectives — अच्छा, लंबा, छोटा, नया, काला, नीला — whose dictionary form ends in -ā and whose tail the agreement engine strips and swaps.' },
    { term: 'invariant (अविकारी)', def: 'An adjective with one form for all four cells — ख़राब, मुश्किल, आसान, ख़ुश, स्मार्ट — because it ends in a consonant or a non-ā vowel and offers the engine no hook.' },
    { term: 'the -e overlap', def: 'The coincidence that an inflecting adjective’s m pl form (-e) equals its m sg oblique form: अच्छे लड़के = good boys OR of the good boy; the next word (a plural verb, or a genitive की) disambiguates.' },
    { term: 'से (se)', def: 'The comparative standard-marker — the same postposition as from/with — tagging the bar: राम श्याम से लंबा है (Rām Śyām sē lambā hai, Ram is taller than Shyam; 175 > 168).' },
    { term: 'सबसे (sabse)', def: 'The superlative marker, visibly सब + से “than all”: सबसे लंबा = the tallest — whoever holds the brute-force maximum of the measured set (हरि, 182 cm).' },
    { term: 'the genitive cascade', def: 'The का/की/के set of lesson 2.2; its form follows the POSSESSED noun — की किताब — and it drags a masculine possessor into the oblique (लड़का → लड़के), which is where the adjective picks up the -e overlap.' },
    { term: 'the verb echo', def: 'The verb’s copy of the subject’s gender and number — दौड़ता / दौड़ती / दौड़ते / दौड़ती — stamping the same cell the adjective stamped, so a wrong tail breaks two words at once.' },
  ] },
  { kind: 'quiz', title: 'The Agreement Check', items: [
    {
      q: 'अच्छा must stand before लड़कियाँ (the f pl noun). Which form is correct?',
      options: ['अच्छा', 'अच्छे', 'अच्छा or अच्छे — both serve', 'अच्छी', 'अच्छें'],
      answer: 3,
      explain: 'The f pl cell borrows the f sg tail: stem अच्छ + -ī → अच्छी, giving अच्छी लड़कियाँ (acchī larkiyāṃ). The अच्छा option is the m sg dictionary form only; अच्छे is the m pl form — wrong gender (and, in the m sg oblique, wrong cell); the both-serve option invents a free variation Hindi does not have; and अच्छें with a nasal is not a form the adjective system makes.',
    },
    {
      q: 'How many DISTINCT suffix shapes does the inflecting adjective use across its four cells?',
      options: ['1 — like the invariants', '3', '4', '5', '2'],
      answer: 1,
      explain: 'Three distinct tails fill four cells: -ā (m sg), -ī (f sg AND f pl — the doubling cell), and -e (m pl, which doubles again as the m sg oblique). The 4 option counts cells, not distinct suffixes; 5 confuses the invariant census with the inflecting engine; 1 describes the invariant class, which never bends; and 2 has no reading anywhere in the grid.',
    },
    {
      q: 'राम श्याम से लंबा है — what exactly is से doing in this sentence?',
      options: ['marking श्याम as the subject', 'turning लंबा into a superlative', 'possessing — “of श्याम”', 'making the sentence past tense', 'marking the standard — “than श्याम”'],
      answer: 4,
      explain: 'से is the comparative standard-marker: it tags the bar the claim is measured against. श्याम (168 cm) is the standard; राम (175 cm) clears it because 175 > 168, so the sentence is true. The subject option is wrong — Hindi marks no subject with से here; the superlative job belongs to सबसे, not bare से; possession is the का/की/के cascade; and tense lives in है/था, never in से.',
    },
    {
      q: 'Which of these five adjectives never changes its form?',
      options: ['ख़राब', 'अच्छा', 'लंबा', 'नया', 'काला'],
      answer: 0,
      explain: 'ख़राब ends in the consonant ब, so the agreement engine has no -ā hook: one form serves all four cells — ख़राब लड़का AND ख़राब लड़की (ḵẖarāb larkā, ḵẖarāb larkī). The other four end in -ā and bend through the grid: अच्छा → अच्छी/अच्छे, लंबा → लंबी/लंबे, नया → नई/नए, काला → काली/काले.',
    },
    {
      q: 'Heights: राम 175 cm, श्याम 168 cm, हरि 182 cm. सबसे लंबा कौन है — who is the tallest?',
      options: ['राम (175)', 'श्याम (168)', 'राम and हरि tie', 'हरि (182)', 'no one — सबसे needs a plural noun'],
      answer: 3,
      explain: 'सबसे picks the brute-force maximum of the measured set: max{175, 168, 182} = 182, and 182 is हरि’s height — so हरि सबसे लंबा है. राम’s 175 clears श्याम’s 168 (the comparative: राम श्याम से लंबा है) but not हरि’s 182; the tie option is arithmetically false; and सबसे imposes no plural — it can crown a single noun in any cell (सबसे लंबी लड़की).',
    },
  ] },
  { kind: 'exercises', title: 'The Agreement Audit', sets: [
    { level: 'L1', questions: [
      {
        q: 'Print the four forms of अच्छा (acchā, good) against the four nouns लड़का, लड़की, लड़के, लड़कियाँ.',
        solution: [
          'Identify the class: अच्छा ends in -ā, so it is inflecting — the grid applies.',
          'Fix the stem: strip the dictionary -ā, leaving अच्छ-; the stem never changes.',
          'Run the singular cells: m sg -ā → अच्छा लड़का (acchā larkā); f sg -ī → अच्छी लड़की (acchī larkī).',
          'Now, run the plurals: m pl -e → अच्छे लड़के (acchē larke); f pl borrows -ī → अच्छी लड़कियाँ (acchī larkiyāṃ).',
          'Check the census: four phrases, three distinct adjective forms — अच्छी serves both feminine cells.',
          'Hence the four forms are अच्छा · अच्छी · अच्छे · अच्छी in grid order.',
        ],
        answer: 'अच्छा लड़का · अच्छी लड़की · अच्छे लड़के · अच्छी लड़कियाँ (acchā larkā, acchī larkī, acchē larke, acchī larkiyāṃ).',
        figures: [{ caption: 'अच्छा across the four cells — four phrases, three distinct forms, the feminine doubling visible.', svg: hin2DSol1('Mini grid of the four accha forms paired with boy and girl nouns in singular and plural') }],
      },
      {
        q: 'Fill in the correct form and justify: ___ किताब (choose between अच्छा and अच्छी).',
        solution: [
          'Identify the noun: किताब (kitāb, book) — a loan feminine, one of lesson 2.1’s gender-keepers.',
          'Locate the cell: f sg.',
          'Apply the grid: f sg takes -ī, so the adjective prints अच्छी (acchī).',
          'Check the wrong option: अच्छा is the m sg form and cannot serve a feminine noun in any register.',
          'Hence the phrase is अच्छी किताब (acchī kitāb) — a good book.',
        ],
        answer: 'अच्छी किताब (acchī kitāb) — किताब is feminine, so the f sg cell demands -ī.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Swap each phrase to a feminine singular partner: लंबा लड़का → लंबी लड़की is given; now convert छोटा कमरा and नया घर by choosing f sg partner nouns.',
        solution: [
          'Model the pattern with the given pair: लंबा (m sg) → लंबी (f sg), and the noun swaps cells too — लड़का → लड़की.',
          'Take छोटा कमरा (choṭā kamrā): strip छोटा’s -ā and add -ī → छोटी; choose the f sg partner noun मेज़ (mez, table): छोटी मेज़ (choṭī mez).',
          'Take नया घर (nayā ghar): नया → नई (the stem keeps its y — नई, naī); choose the partner दुकान (dukān, shop): नई दुकान (naī dukān).',
          'Check the nouns: मेज़ and दुकान end in consonants and are feminine — they never bend themselves.',
          'Hence: छोटी मेज़ and नई दुकान, with the -ī tail on the adjective both times.',
        ],
        answer: 'लंबी लड़की · छोटी मेज़ (choṭī mez) · नई दुकान (naī dukān).',
      },
      {
        q: 'Which one of आसान, नीला, पूरा is invariant — and what is the test?',
        solution: [
          'Run the ending test on each: the invariant class offers no final -ā for the engine to grab.',
          'आसान (āsān) ends in the consonant न — no hook: invariant, one form before every noun (आसान लड़का, आसान लड़की, आसान सवाल).',
          'नीला (nīlā, blue) ends in -ā — it bends: नीली साड़ी (nīlī sāṛī), नीले कमरे (nīlē kamrē).',
          'पूरा (pūrā, whole) ends in -ā — it bends: पूरी किताब (pūrī kitāb), पूरे दिन (pūrē din).',
          'Hence आसान is the invariant, and the test is the final letter: consonant holds, -ā bends.',
        ],
        answer: 'आसान (āsān) — it ends in a consonant (न) and never bends; नीला and पूरा end in -ā and inflect (नीली/नीले, पूरी/पूरे).',
      },
      {
        q: 'Fill the verb echo: लड़कियाँ दौड़___ हैं — and explain the stamp the grammar prints.',
        solution: [
          'Identify the subject cell: लड़कियाँ (larkiyāṃ) is f pl.',
          'Take the verb-echo law: the verb bends to the same cell the adjective did — f pl → दौड़ती (daudtī).',
          'So the full clause is लड़कियाँ दौड़ती हैं (larkiyāṃ daudtī haiṃ) — the same cell stamped twice, once on the noun phrase, once on the verb.',
          'Compare the verb four-way: लड़का दौड़ता है (m sg), लड़के दौड़ते हैं (m pl), लड़कियाँ दौड़ती हैं (f pl) — the verb mirrors the adjective grid exactly.',
          'Hence the blank takes ती: दौड़ती हैं.',
        ],
        answer: 'लड़कियाँ दौड़ती हैं — the f pl subject stamps -ी on the verb, exactly as it stamps -ी on the adjective.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Build the comparison from the data: राम 175 cm, श्याम 168 cm. Write the से sentence and verify its direction.',
        solution: [
          'Find the claim and the bar: 175 > 168, so राम is the winner and श्याम is the standard.',
          'Mark the standard with से: श्याम से (Śyām sē) — than Shyam.',
          'Keep the adjective in the winner’s cell: राम is m sg, so लंबा stays लंबा (lambā) — comparison invents no new tail.',
          'Assemble: राम श्याम से लंबा है (Rām Śyām sē lambā hai) — Ram is taller than Shyam.',
          'Verify with the antonym sentence: श्याम राम से छोटा है (Śyām Rām sē choṭā hai) — same से, flipped roles; both sentences are true at once.',
        ],
        answer: 'राम श्याम से लंबा है (175 > 168) — से marks श्याम as the standard; लंबा never changes.',
      },
      {
        q: 'Build the genitive chain for “the good boy’s book” from the parts अच्छा + लड़का + का/की/के + किताब.',
        solution: [
          'Put the possessor in genitive position: after the genitive marker, लड़का must take the m sg oblique form — लड़के (larke), the ा→े rule of lesson 2.2.',
          'The adjective follows its noun into the oblique: अच्छा → अच्छे (acchē) — the -e overlap form, identical to the m pl form.',
          'Choose the genitive by the POSSESSED noun: किताब is f sg, so the cascade prints की (kī) — not का, not के.',
          'Assemble the chain: अच्छे लड़के की किताब (acchē larke kī kitāb) — one boy, one book.',
          'Audit both echoes: अच्छे bends back to लड़के; की bends forward to किताब — two contracts, both signed.',
        ],
        answer: 'अच्छे लड़के की किताब (acchē larke kī kitāb) — oblique possessor अच्छे लड़के, genitive की agreeing with किताब.',
      },
      {
        q: 'Translate “the difficult books” using किताबें (kitābēṃ, f pl) — and show what changes if the adjective is अच्छा instead.',
        solution: [
          'Identify the cell: किताबें is f pl — cell 4 of the grid.',
          'मुश्किल is invariant: no -ā hook (it ends in ल), so it prints one form — मुश्किल किताबें (muśkil kitābēṃ).',
          'Now, the contrast: अच्छा IS inflecting, so cell 4 borrows the f sg tail — अच्छी किताबें (acchī kitābēṃ).',
          'Read the pair aloud: मुश्किल किताबें — the adjective never moved; अच्छी किताबें — the tail moved exactly once.',
          'Hence: मुश्किल किताबें is the invariant translation; अच्छी किताबें shows the inflecting alternative.',
        ],
        answer: 'मुश्किल किताबें (muśkil kitābēṃ); with अच्छा the phrase becomes अच्छी किताबें — the f pl cell borrows -ī.',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'Error correction (exam-style): a student writes मुश्किला सवालें for “difficult questions”. Find the error and repair the phrase.',
        solution: [
          'Identify the adjective: मुश्किल (muśkil) ends in the consonant ल — it belongs to the invariant class.',
          'Diagnose the error: the student invented a feminine tail that the engine cannot produce for an invariant word — मुश्किला is not a Hindi word.',
          'Repair the adjective: मुश्किल, unchanged, in every cell — the one-form law.',
          'Check the noun: सवालें (savālēṃ) is already f pl and carries its own plural sign — the noun does the marking here.',
          'Hence the correct phrase is मुश्किल सवालें (muśkil savālēṃ) — difficult questions, no invented tail.',
        ],
        answer: 'मुश्किला सवालें → मुश्किल सवालें (muśkil savālēṃ); मुश्किल is invariant and never takes a tail.',
      },
      {
        q: 'Exam-style MCQ with data: राम 175 cm, श्याम 168 cm, हरि 182 cm — सबसे लंबा ___ है. Choose राम / श्याम / हरि / कोई नहीं, and justify the adjective’s tail.',
        solution: [
          'Brute-force the maximum: compare 175, 168, 182 — 182 is the largest.',
          'Name the holder: 182 cm is हरि’s height, so हरि is सबसे लंबा.',
          'Check the adjective’s cell: हरि is masculine singular, so लंबा prints its m sg tail — the dictionary form itself.',
          'Reject the distractors: राम (175) clears श्याम (168) but not हरि; श्याम (168) is actually सबसे छोटा; कोई नहीं fails because a maximum always exists.',
          'Hence: हरि सबसे लंबा है (Hari sabse lambā hai).',
        ],
        answer: 'हरि — max{175, 168, 182} = 182, and लंबा keeps the m sg tail.',
        figures: [{ caption: 'The सबसे ladder, brute-forced: the max ring closes on हरि at 182.', svg: hin2DSol3('Small bar ladder of heights 168, 175, 182 with a dashed ring around the tallest bar Hari') }],
      },
      {
        q: 'Choose the genitive: अच्छे लड़के ___ दादी (the good boy’s grandmother) — का, की, or के? Defend against the classic trap.',
        solution: [
          'Locate the possessor: लड़के (m sg oblique, already correct after the genitive slot).',
          'Take the cascade law: the genitive agrees with the POSSESSED noun, not the possessor.',
          'Identify the possessed: दादी (dādī, grandmother) — feminine singular, one of lesson 2.1’s -ī pairs.',
          'Choose: f sg → की. The trap is choosing का because the possessor is masculine — the possessor’s gender is irrelevant to the genitive’s tail.',
          'Hence: अच्छे लड़के की दादी (acchē larke kī dādī) — the good boy’s grandmother.',
        ],
        answer: 'की — अच्छे लड़के की दादी; the genitive follows दादी (f sg), never the masculine possessor.',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'Explain the -e overlap: why does अच्छे लड़के की किताब contain ONE boy even though अच्छे looks plural?',
        solution: [
          'Set the ambiguity: अच्छे is both the m pl direct form and the m sg oblique form — the overlap cell of the grid.',
          'Test reading one: if अच्छे लड़के were direct m pl (good boys), the phrase could not continue with की — a bare direct phrase takes no genitive.',
          'Test reading two: की is the genitive, and the genitive forces its possessor into the oblique; m sg oblique of लड़का is लड़के — so अच्छा follows into the oblique -e, printing अच्छे.',
          'Audit the possessed: किताब is f sg, matching की — ONE book, consistent with ONE boy.',
          'For the true plural possessor the noun must carry -ों: अच्छे लड़कों की किताब (acchē ladkoṃ kī kitāb) — the noun, not the adjective, carries the plural-oblique mark.',
          'Hence: अच्छे लड़के की किताब is one good boy’s book — the की is the referee.',
        ],
        answer: 'अच्छे here is m sg OBLIQUE (forced by the genitive की); the true plural possessor prints अच्छे लड़कों की किताब.',
        figures: [{ caption: 'The two readings of अच्छे लड़के — direct plural vs oblique singular — and the की that forces the second.', svg: hin2DSol2('Two-reading card for acche larke: the direct plural good boys above, the oblique singular inside acche larke ki kitab below') }],
      },
      {
        q: 'Demonstrate the three agreement targets for लड़की (larkī) with one phrase each, and name the direction each echo looks.',
        solution: [
          'Target one, the noun: the adjective bends BACK to its noun — अच्छी लड़की (acchī larkī): f sg cell, -ī tail.',
          'Target two, the verb: the verb bends BACK to the subject — लड़की दौड़ती है (larkī daudtī hai): the same f sg stamp on the verb.',
          'Target three, the genitive: the genitive bends FORWARD to the possessed — अच्छी लड़की की किताब: की agrees with किताब (f), while the possessor लड़की stays unchanged (feminine nouns do not shift in the oblique).',
          'Contrast the possessor cell: swap to लड़के (m sg oblique) and only the adjective moves — अच्छे लड़के की किताब; the की stays because किताब stayed.',
          'Hence: noun-echo backward, verb-echo backward, genitive-echo forward — three targets, two directions.',
        ],
        answer: 'अच्छी लड़की (noun echo) · लड़की दौड़ती है (verb echo) · अच्छी लड़की की किताब (genitive echo, की → किताब).',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Give the morphological reason the five invariants ख़राब मुश्किल आसान ख़ुश स्मार्ट resist the grid, and test each final letter.',
        solution: [
          'State the engine: the agreement machine strips a final -ā and bolts on the cell’s tail; no -ā, no purchase.',
          'Test the finals one by one: ख़राब ends in ब (b), मुश्किल in ल (l), आसान in न (n), ख़ुश in श (ś), स्मार्ट in ट (ṭ) — five consonants, zero hooks.',
          'Trace the strata: ख़राब, मुश्किल, आसान and ख़ुश are Persian/Arabic loans; स्मार्ट is English — the invariant class lives mostly in the loan strata.',
          'State the law honestly: loan consonant-final adjectives never bend, native -ā adjectives always bend, and a few loan -ā words (ज़्यादा) are dictionary hold-outs.',
          'Hence the one-form law: ख़राब लड़का AND ख़राब लड़की — the same token in all four cells; restraint is the grammar.',
        ],
        answer: 'All five end in consonants — no -ā hook for the agreement engine — so one form serves all four cells; the class lives in the Persian/Arabic/English strata.',
      },
      {
        q: 'A paragraph uses six adjectives: four of the -ā class and two invariants. What is the MAXIMUM number of distinct adjective word-forms the paragraph can print? Justify with the grid.',
        solution: [
          'Price the inflecting class first: each -ā adjective draws from the four-cell grid, which holds only three distinct tails — -ā, -ī, -e.',
          'So each of the four -ā adjectives can contribute at most 3 distinct forms: 4 × 3 = 12.',
          'Price the invariants: the one-form law caps each at exactly 1: 2 × 1 = 2.',
          'Sum the maximum: 12 + 2 = 14 distinct word-forms across the whole paragraph.',
          'Note what sets the ceiling: the f pl cell borrows -ī and the m sg oblique borrows -e — the collisions, not the cells, cap the count.',
          'Hence the maximum is 14.',
        ],
        answer: '14 — 4 × 3 (the -ā class, capped by the 3-suffix grid) + 2 × 1 (the invariants).',
      },
    ] },
  ] },
]


/**
 * hindi — chapter 2 — lesson 2.5 "Cardinal Numbers"
 * (SEAT E of the hindi-ch02 authoring swarm; task hin2-E, relaunched fresh).
 *
 * The lesson carries the pinned number register: the ones census 0-10 =
 * 11 words (शून्य एक दो तीन चार पाँच छह सात आठ नौ दस), the teens 11-20 =
 * 10 wild words (ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस;
 * पंद्रह = 15), the tens ladder of 9 rungs (बीस 20 तीस 30 चालीस 40 पचास 50
 * साठ 60 सत्तर 70 अस्सी 80 नब्बे 90 सौ 100), the un- minus-one family of
 * 7 members (19 उन्नीस, 29 उनतीस, 39 उनतालीस, 49 उनचास, 59 उनसठ, 69
 * उनहत्तर, 79 उन्यासी — every n+1 is a tens word) plus the 2 breakers
 * (89 नवासी, 99 निन्यानवे), the compound machine of the twenties column
 * (21 इक्कीस, 25 पच्चीस), the Indian comma law computed (lakh = 10⁵ →
 * '1,00,000'; crore = 10⁷ = 100 lakh → '1,00,00,000'; 1234567 →
 * '12,34,567'; 2500000 → '25,00,000'; grouping = last 3 then pairs of 2),
 * the 4 irregular ordinals (पहला, दूसरा, तीसरा, चौथा) + the -vāṃ class
 * 5-10 (पाँचवाँ, छठा, सातवाँ, आठवाँ, नौवाँ, दसवाँ) with gender agreement
 * पाँचवाँ m / पाँचवी f, numbers 2+ taking plural nouns (दो लड़के, तीन
 * लड़कियाँ), and the measure-singular law (दस किलो चावल).
 *
 * Prefix law: every helper and figure function carries the hin2E prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const hin2Ec = {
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
const hin2Ef = 'system-ui, sans-serif'
const hin2Er = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* hin2E SVG helpers (plain text only — no $, no TeX, Devanagari OK)   */
/* ------------------------------------------------------------------ */
const hin2ETxt = (
  x: number, y: number, s: string,
  size = 12, color = hin2Ec.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${hin2Er(x)}" y="${hin2Er(y)}" font-family="${hin2Ef}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const hin2EDev = (
  x: number, y: number, glyph: string,
  size: number, color = hin2Ec.ink, weight = '500',
): string =>
  `<text stroke="#ffffff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" x="${hin2Er(x)}" y="${hin2Er(y)}" font-family="${hin2Ef}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="${weight}">${glyph}</text>`

const hin2ELine = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Ec.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${hin2Er(x1)}" y1="${hin2Er(y1)}" x2="${hin2Er(x2)}" y2="${hin2Er(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const hin2ERect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, rx = 0,
): string =>
  `<rect x="${hin2Er(x)}" y="${hin2Er(y)}" width="${hin2Er(w)}" height="${hin2Er(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const hin2EArrowHead = (x: number, y: number, deg: number, color: string, s = 8.5): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${hin2Er(x)},${hin2Er(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const hin2EArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = hin2Ec.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return hin2ELine(x1, y1, x2, y2, color, w, dash) + hin2EArrowHead(x2, y2, a, color)
}

const hin2EPill = (x: number, y: number, label: string, color: string, size = 10.5, fill: string = hin2Ec.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return hin2ERect(x, y, w, h, fill, color, 1.6, h / 2) +
    hin2ETxt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '600')
}

const hin2EBadge = (cx: number, cy: number, digit: string, color: string): string =>
  `<circle cx="${hin2Er(cx)}" cy="${hin2Er(cy)}" r="9.5" fill="${hin2Ec.panel}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${hin2Er(cx)}" y="${hin2Er(cy + 4)}" font-family="${hin2Ef}" font-size="11" fill="${hin2Ec.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

const hin2ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the 0-100 number line with the tens-ladder stations */
const hin2EFig1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ERect(6, 6, 688, 418, hin2Ec.paper, hin2Ec.green, 1.6, 12))
  p.push(hin2ETxt(350, 32, 'the number line 0-100: 11 atoms below the line, the 9-rung tens ladder above it', 13.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2ETxt(350, 50, 'every Hindi cardinal is composed from the atoms शून्य…दस and the ladder rungs बीस…सौ', 10.5, hin2Ec.tealInk))
  const x0 = 66, x1 = 646
  const px = (n: number): number => x0 + (n / 100) * (x1 - x0)
  // the un- family notches and the two breakers, under the line
  const unNs = [19, 29, 39, 49, 59, 69, 79]
  for (const n of unNs) {
    p.push(`<circle cx="${hin2Er(px(n))}" cy="268" r="4.5" fill="${hin2Ec.lime}"/>`)
    p.push(hin2ETxt(px(n), 286, String(n), 9.5, hin2Ec.lime, 'middle', '700'))
  }
  for (const n of [89, 99]) {
    p.push(`<circle cx="${hin2Er(px(n))}" cy="268" r="4.5" fill="${hin2Ec.red}"/>`)
    p.push(hin2ETxt(px(n), 286, String(n), 9.5, hin2Ec.red, 'middle', '700'))
  }
  // the main line
  p.push(hin2EArrow(x0 - 22, 240, x1 + 26, 240, hin2Ec.ink, 2.4))
  // the 11 station chips: word above, digit + IAST below the line
  const stations: Array<[number, string, string]> = [
    [0, 'शून्य', 'śūnya'], [10, 'दस', 'das'], [20, 'बीस', 'bīs'], [30, 'तीस', 'tīs'],
    [40, 'चालीस', 'cālīs'], [50, 'पचास', 'pacās'], [60, 'साठ', 'sāṭh'], [70, 'सत्तर', 'sattar'],
    [80, 'अस्सी', 'assī'], [90, 'नब्बे', 'nabbe'], [100, 'सौ', 'sau'],
  ]
  for (const [n, word, iast] of stations) {
    const x = px(n)
    const rung = n >= 20
    p.push(hin2ELine(x, 240, x, 224, rung ? hin2Ec.amber : hin2Ec.green, rung ? 2.4 : 2))
    p.push(hin2ERect(x - 27, 168, 54, 30, rung ? hin2Ec.panel : hin2Ec.white, rung ? hin2Ec.amber : hin2Ec.green, rung ? 2 : 1.8, 8))
    p.push(hin2EDev(x, 189, word, 15, hin2Ec.ink))
    p.push(hin2ETxt(x, 220, String(n), 10.5, rung ? hin2Ec.orange : hin2Ec.deep, 'middle', '700'))
    p.push(hin2ETxt(x, 258, iast, 9.5, hin2Ec.tealInk))
  }
  // the legend band
  p.push(hin2ERect(24, 304, 652, 96, hin2Ec.white, hin2Ec.sep, 1.6, 10))
  p.push(`<circle cx="52" cy="328" r="4.5" fill="${hin2Ec.lime}"/>`)
  p.push(hin2ETxt(64, 332, 'the un- minus-one family (7): one step left of every ladder rung from 19 to 79', 10.5, hin2Ec.ink, 'start'))
  p.push(`<circle cx="52" cy="352" r="4.5" fill="${hin2Ec.red}"/>`)
  p.push(hin2ETxt(64, 356, 'the two breakers (2): 89 नवासी and 99 निन्यानवे refuse the un- machine', 10.5, hin2Ec.ink, 'start'))
  p.push(hin2ETxt(350, 386, 'the census: 11 atoms + 10 teens + 9 rungs = 30 words run 0-100', 11, hin2Ec.deep, 'middle', '700'))
  return hin2ESvg(700, 430, label, p.join(''))
}

/* F2 — the un- minus-one family board: 7 chips + the 2 breakers panel */
const hin2EFig2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ERect(6, 6, 688, 418, hin2Ec.paper, hin2Ec.green, 1.6, 12))
  p.push(hin2ETxt(350, 32, 'the un- minus-one family board: 7 members, each one step below its tens word', 13.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2ETxt(350, 50, 'उन् (un) = one less — every member\u2019s n + 1 is a tens word of the ladder', 10.5, hin2Ec.tealInk))
  const members: Array<[number, string, string, string]> = [
    [19, 'उन्नीस', 'unnīs', 'बीस (20)'],
    [29, 'उनतीस', 'untīs', 'तीस (30)'],
    [39, 'उनतालीस', 'untālīs', 'चालीस (40)'],
    [49, 'उनचास', 'uncās', 'पचास (50)'],
    [59, 'उनसठ', 'unsaṭh', 'साठ (60)'],
    [69, 'उनहत्तर', 'unhattar', 'सत्तर (70)'],
    [79, 'उन्यासी', 'unyāsī', 'अस्सी (80)'],
  ]
  members.forEach((m, i) => {
    const row = i < 4 ? 0 : 1
    const col = i < 4 ? i : i - 4
    const x = 28 + col * 168
    const y = 66 + row * 128
    p.push(hin2ERect(x, y, 156, 112, hin2Ec.white, hin2Ec.lime, 2.2, 10))
    p.push(hin2EBadge(x + 20, y + 22, String(i + 1), hin2Ec.lime))
    p.push(hin2EDev(x + 96, y + 34, m[1], 21))
    p.push(hin2ETxt(x + 96, y + 56, `${m[2]} · ${m[0]}`, 9.5, hin2Ec.tealInk))
    p.push(hin2EArrow(x + 30, y + 80, x + 122, y + 80, hin2Ec.amber, 2.2))
    p.push(hin2ETxt(x + 78, y + 98, `+1 → ${m[3]}`, 10.5, hin2Ec.deep, 'middle', '700'))
  })
  // the breakers panel — below the grid, full width, distinct border + fill
  p.push(hin2ERect(28, 312, 660, 62, hin2Ec.panel2, hin2Ec.red, 2.6, 10))
  p.push(hin2ETxt(350, 334, 'the two breakers — the machine refuses', 12, hin2Ec.red, 'middle', '700'))
  p.push(hin2ETxt(190, 358, '89 नवासी (navāsī) — NOT उन + नब्बे', 10, hin2Ec.red, 'middle', '700'))
  p.push(hin2ETxt(520, 358, '99 निन्यानवे (ninyānave) — NOT उन + सौ', 10, hin2Ec.red, 'middle', '700'))
  p.push(hin2ETxt(350, 398, 'the law holds 7 times and breaks exactly twice: 89 and 99 stand outside the un- machine', 11, hin2Ec.ink, 'middle', '700'))
  return hin2ESvg(700, 430, label, p.join(''))
}

/* F3 — the Indian comma grouping machine: 1234567 → 12,34,567 stepwise */
const hin2EFig3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ERect(6, 6, 688, 418, hin2Ec.paper, hin2Ec.green, 1.6, 12))
  p.push(hin2ETxt(350, 32, 'the Indian comma machine: 1234567 → 12,34,567 in three moves', 13.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2ETxt(350, 50, 'split off the last 3 digits, group the rest in pairs of 2 from the right, then comma-join', 10.5, hin2Ec.tealInk))
  // the input port
  p.push(hin2ERect(24, 76, 118, 74, hin2Ec.white, hin2Ec.teal, 2.2, 10))
  p.push(hin2EBadge(44, 96, '1', hin2Ec.teal))
  p.push(hin2ETxt(96, 100, 'input', 10.5, hin2Ec.tealInk, 'middle', '700'))
  p.push(hin2EDev(83, 130, '1234567', 20))
  // step 1: last three off
  p.push(hin2ERect(166, 76, 156, 74, hin2Ec.white, hin2Ec.amber, 2.2, 10))
  p.push(hin2EBadge(186, 96, '2', hin2Ec.amber))
  p.push(hin2ETxt(258, 100, 'last 3 off', 10.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(244, 130, '1234 | 567', 17))
  // step 2: pairs of 2
  p.push(hin2ERect(346, 76, 156, 74, hin2Ec.white, hin2Ec.amber, 2.2, 10))
  p.push(hin2EBadge(366, 96, '3', hin2Ec.amber))
  p.push(hin2ETxt(438, 100, 'pairs of 2', 10.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(424, 130, '12 | 34 | 567', 17))
  // step 3: comma-join
  p.push(hin2ERect(526, 76, 162, 74, hin2Ec.panel, hin2Ec.orange, 2.6, 10))
  p.push(hin2EBadge(546, 96, '4', hin2Ec.orange))
  p.push(hin2ETxt(620, 100, 'comma-join', 10.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(607, 132, '12,34,567', 21, hin2Ec.ink, '700'))
  p.push(hin2EArrow(142, 113, 164, 113, hin2Ec.orange, 2.2))
  p.push(hin2EArrow(322, 113, 344, 113, hin2Ec.orange, 2.2))
  p.push(hin2EArrow(502, 113, 524, 113, hin2Ec.orange, 2.2))
  // the two audits
  p.push(hin2ERect(24, 178, 320, 110, hin2Ec.white, hin2Ec.sep, 1.6, 10))
  p.push(hin2ETxt(184, 202, 'audit the pin: lakh and crore formats', 11.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(184, 232, '100000 → 1,00,000', 17))
  p.push(hin2ETxt(184, 254, 'lākh = 10⁵', 9.5, hin2Ec.tealInk))
  p.push(hin2EDev(184, 280, '10000000 → 1,00,00,000', 17))
  p.push(hin2ETxt(184, 296, 'karoṛ = 10⁷ = 100 lakh', 9.5, hin2Ec.tealInk))
  p.push(hin2ERect(356, 178, 320, 110, hin2Ec.white, hin2Ec.sep, 1.6, 10))
  p.push(hin2ETxt(516, 202, 'the international rival, for contrast', 11.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(516, 234, '12,34,567', 19))
  p.push(hin2ETxt(516, 254, 'Indian: 2-2-…-3, reading in लाख', 9.5, hin2Ec.tealInk))
  p.push(hin2EDev(516, 280, '1,234,567', 19))
  p.push(hin2ETxt(516, 300, 'international: 3-3-3, reading in millions', 9.5, hin2Ec.tealInk))
  // the spoken output band
  p.push(hin2ERect(24, 310, 652, 88, hin2Ec.panel, hin2Ec.amber, 2, 10))
  p.push(hin2ETxt(350, 336, 'read the groups in Indian words: 12,34,567', 12, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(350, 368, 'बारह लाख चौंतीस हज़ार पाँच सौ सड़सठ', 19))
  p.push(hin2ETxt(350, 390, 'bārah lākh cauṃtīs hazār pāṃc sau saṛsaṭh — twelve lakh thirty-four thousand five hundred sixty-seven', 9.5, hin2Ec.tealInk))
  return hin2ESvg(700, 430, label, p.join(''))
}

/* F4 — the lakh/crore tower with Unicode superscripts */
const hin2EFig4 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ERect(6, 6, 688, 418, hin2Ec.paper, hin2Ec.green, 1.6, 12))
  p.push(hin2ETxt(350, 30, 'the lakh-crore tower: each floor × 10, the Indian names on the right', 13.5, hin2Ec.deep, 'middle', '700'))
  p.push(hin2ETxt(350, 48, 'लाख (lākh) = 10⁵ = 1,00,000 · करोड़ (karoṛ) = 10⁷ = 1,00,00,000 = 100 lakh', 10.5, hin2Ec.tealInk))
  const levels: Array<[string, string, string, boolean, boolean]> = [
    ['एक', '1', '10⁰', false, false],
    ['दस', '10', '10¹', false, false],
    ['सौ', '100', '10²', false, false],
    ['हज़ार', '1,000', '10³', false, false],
    ['दस हज़ार', '10,000', '10⁴', false, false],
    ['लाख', '1,00,000', '10⁵', true, false],
    ['दस लाख', '10,00,000', '10⁶', false, false],
    ['करोड़', '1,00,00,000', '10⁷', false, true],
  ]
  levels.forEach((lv, i) => {
    const w = 130 + i * 55
    const x = 316 - w / 2
    const y = 340 - i * 34
    const hot = lv[3] || lv[4]
    const fill = lv[3] ? hin2Ec.panel : lv[4] ? hin2Ec.panel2 : hin2Ec.white
    const stroke = lv[3] ? hin2Ec.amber : lv[4] ? hin2Ec.red : hin2Ec.sep
    p.push(hin2ERect(x, y, w, 30, fill, stroke, hot ? 2.6 : 1.8, 6))
    p.push(hin2EDev(x + 14, y + 21, lv[0], 14, hin2Ec.ink, '600'))
    p.push(hin2ETxt(x + Math.min(110, w - 58), y + 21, lv[1], 11, hin2Ec.ink, 'start', '600'))
    p.push(hin2ETxt(x + w - 12, y + 21, lv[2], 11.5, hot ? (lv[3] ? hin2Ec.orange : hin2Ec.red) : hin2Ec.deep, 'end', '700'))
    p.push(hin2ETxt(694, y + 21, lv[3] ? 'lakh' : lv[4] ? 'crore' : i === 2 ? 'hundred' : i === 3 ? 'thousand' : i === 7 ? 'crore' : '', 10, hot ? (lv[3] ? hin2Ec.orange : hin2Ec.red) : hin2Ec.tealInk, 'end', '700'))
  })
  // the ×100 brace between लाख and करोड़ floors
  p.push(hin2ELine(588, 340 - 5 * 34 + 4, 620, 340 - 5 * 34 + 4, hin2Ec.red, 1.8, '3 3'))
  p.push(hin2ELine(620, 340 - 5 * 34 + 4, 620, 340 - 7 * 34 + 4, hin2Ec.red, 1.8, '3 3'))
  p.push(hin2ELine(620, 340 - 7 * 34 + 4, 588, 340 - 7 * 34 + 4, hin2Ec.red, 1.8, '3 3'))
  p.push(hin2ETxt(612, 340 - 6 * 34 + 18, '×100', 10.5, hin2Ec.red, 'start', '700'))
  p.push(hin2ERect(24, 58, 118, 40, hin2Ec.white, hin2Ec.sep, 1.6, 8))
  p.push(hin2ETxt(83, 74, 'floor = ×10', 10, hin2Ec.tealInk, 'middle', '700'))
  p.push(hin2ETxt(83, 90, 'the ladder never bends', 9.5, hin2Ec.tealInk))
  p.push(hin2ETxt(350, 396, 'two floor names carry the Indian commas: 1,00,000 (10⁵) and 1,00,00,000 (10⁷)', 11, hin2Ec.ink, 'middle', '700'))
  p.push(hin2ETxt(350, 416, 'karoṛ = 10⁷ = 100 × lākh — the tower\u2019s only named shortcut', 11, hin2Ec.deep, 'middle', '700'))
  return hin2ESvg(700, 430, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the un- machine audited on one member and one breaker */
const hin2ESol1 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ERect(6, 6, 328, 158, hin2Ec.paper, hin2Ec.teal, 1.6, 10))
  p.push(hin2ETxt(170, 30, 'the un- machine, audited twice', 12, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(80, 62, 'सत्तर (70)', 16))
  p.push(hin2ETxt(80, 80, '−1 →', 10.5, hin2Ec.lime, 'middle', '700'))
  p.push(hin2EDev(170, 62, '69', 16))
  p.push(hin2EDev(258, 62, 'उनहत्तर', 16))
  p.push(hin2ETxt(170, 98, 'unhattar — un- + the सत्तर band: PASS', 9.5, hin2Ec.lime, 'middle', '700'))
  p.push(hin2EDev(80, 128, 'नब्बे (90)', 16))
  p.push(hin2ETxt(80, 146, '−1 →', 10.5, hin2Ec.lime, 'middle', '700'))
  p.push(hin2EDev(170, 128, '89', 16))
  p.push(hin2EDev(258, 128, 'नवासी', 16))
  p.push(hin2ETxt(170, 150, 'navāsī — the breaker: the machine refuses', 9.5, hin2Ec.red, 'middle', '700'))
  return hin2ESvg(340, 170, label, p.join(''))
}

/* S2 — the Indian comma machine compact, two inputs */
const hin2ESol2 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ERect(6, 6, 328, 128, hin2Ec.paper, hin2Ec.teal, 1.6, 10))
  p.push(hin2ETxt(170, 28, 'the comma machine: last 3, then pairs', 12, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(170, 56, '100000 → 1 | 00 | 000 → 1,00,000', 15))
  p.push(hin2ETxt(170, 76, 'lākh = 10⁵ — head 1, pairs 00, tail 000', 9.5, hin2Ec.tealInk))
  p.push(hin2EDev(170, 102, '1234567 → 12 | 34 | 567 → 12,34,567', 15))
  p.push(hin2ETxt(170, 120, 'the tail is always 3 wide; the head runs in 2s', 9.5, hin2Ec.tealInk))
  return hin2ESvg(340, 140, label, p.join(''))
}

/* S3 — the ordinal picker: irregulars vs the -vāṃ class */
const hin2ESol3 = (label: string): string => {
  const p: string[] = []
  p.push(hin2ERect(6, 6, 328, 158, hin2Ec.paper, hin2Ec.teal, 1.6, 10))
  p.push(hin2ETxt(170, 28, 'the ordinal picker, 1-10 in two bins', 12, hin2Ec.deep, 'middle', '700'))
  p.push(hin2ERect(16, 40, 308, 52, hin2Ec.white, hin2Ec.amber, 1.8, 8))
  p.push(hin2ETxt(170, 58, '1-4: the four rebels (memorise)', 10, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(170, 82, 'पहला दूसरा तीसरा चौथा', 15))
  p.push(hin2ERect(16, 100, 308, 52, hin2Ec.white, hin2Ec.lime, 1.8, 8))
  p.push(hin2ETxt(170, 118, '5-10: the -vāṃ class (derive)', 10, hin2Ec.deep, 'middle', '700'))
  p.push(hin2EDev(170, 142, 'पाँचवाँ छठा सातवाँ आठवाँ नौवाँ दसवाँ', 13))
  return hin2ESvg(340, 170, label, p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */

export const lessonHin201: Lesson = {
  id: 'hin-genders-logic',
  number: '2.1',
  title: "The Gender's Logic and Its Exceptions",
  concepts: [
    'the two genders (लिंग liṅg) of every Hindi noun',
    'the 4-step prediction ladder: ending, class, loan, dictionary',
    'the 14 matched pairs: 9 kinship + 5 professional',
    'the 17-word exception census in 4 honest classes',
    'the loan keepers that carry their home gender',
    'the agreement triplet: adjective, verb, genitive all echo',
  ],
  objectives: [
    'Run the 4-step prediction ladder on any new noun and defend its verdict.',
    'Produce all 14 matched pairs on demand — 9 kinship and 5 professional.',
    'Recite the 17-word exception census in its 4 classes with the counts 3 + 2 + 5 + 7.',
    'Make adjective, verb and genitive echo a noun\u2019s gender in full sentences.',
  ],
  prerequisites: ['hin-first-reading-weeks'],
  sources: ['hin-ch02-ground'],
  blocks: [
    { kind: 'heading', text: 'What Gender Is' },
    { kind: 'para', text: 'Every Hindi noun carries a grammatical gender — लिंग (liṅg) — and there are exactly two: masculine (पुल्लिंग, pulliṅg) and feminine (स्त्रीलिंग, strīliṅg). Not male and female, note, but masculine and feminine: a stone, a book, a river and a day each carry one or the other regardless of any natural sex, the way French nouns carry le or la and German der, die or das. English speakers find this the single strangest fact about the language, because English keeps gender only where biology puts it — the boy is he, the girl is she, the table is it. In Hindi the table is not an it. गाय (gāy) is feminine, घर (ghar) is masculine, किताब (kitāb) is feminine, and पानी (pānī) — water — is masculine. The assignment is not random, but it is also not obvious, and this lesson\u2019s job is to make it as predictable as honesty allows.' },
    { kind: 'callout', tone: 'definition', title: 'Gender (लिंग, liṅg) — the formal definition', text: 'Grammatical gender is the noun-class system that decides which agreement forms the rest of the sentence must take. A noun belongs to the masculine class (पुल्लिंग, pulliṅg) or the feminine class (स्त्रीलिंग, strīliṅg), and that membership is fixed per word — a noun does not change gender when the thing it names changes sex or animacy. The gender is invisible on the noun standing alone; it becomes visible only through the words that echo it: the adjective (अच्छा/अच्छी), the verb (दौड़ता/दौड़ती) and the genitive (का/की). Every noun you learn is therefore a two-part fact: the word and its gender.' },
    { kind: 'para', text: 'Why does this matter so early? Because unlike French or German, Hindi shows the gender with no article at all. French gives you le and la as free clues in front of every noun phrase; German puts der, die and das there; Hindi gives you nothing in front — and everything around. The gender announces itself in the words that circle the noun: in the adjective that precedes it, in the verb that follows it, in the genitive that links it to the next noun. That is the design idea of this whole chapter: Hindi does not mark gender on the noun — it marks it in the agreement, everywhere, every sentence. Learn to read the echoes and you can hear a noun\u2019s gender from a sentence you have never seen before. And learn the production side — which echo form to choose — and your own sentences stop sounding broken.' },
    { kind: 'heading', text: 'The Prediction Ladder' },
    { kind: 'para', text: 'Here is the good news that textbooks often bury: most Hindi nouns are predictable. The productive machinery of the language builds new nouns with gendered endings, and the endings can be read. A word ending in -ā (ा) — लड़का (larkā, boy), कमरा (kamrā, room) — is masculine-likely. A word ending in -ī (ी) — लड़की (larkī, girl), कुर्सी (kursī, chair) — is feminine-likely. And the professional pairs built from Sanskrit roots — अध्यापक (adhyāpak, teacher) masculine, अध्यापिका (adhyāpikā, its feminine) — hand you their genders openly. But "likely" is the honest word, and "likely" is why the method below is a ladder with four steps, not a law with one. You read the ending first, then you check the named exception classes, then the loan path, and only when all three stay silent do you pay the dictionary visit.' },
    { kind: 'figure', caption: 'The 4-step prediction ladder: read the ending, check the exception classes, check the loan path, and let the dictionary settle the honest remainder.', svg: hin2AFig1('Four-step gender prediction ladder running from the noun ending through the exception classes and the loan path to the dictionary, with example words laRkaa, laRkii, haathi, maataa, kitaab, zaroorat, raat and ghar') },
    { kind: 'para', text: 'Walk the ladder once on a familiar pair. लड़का (larkā): step 1 reads the -ā ending — masculine-likely; steps 2 and 3 find no reason to overrule; verdict masculine, no dictionary needed. लड़की (larkī): step 1 reads the -ī — feminine-likely; the same silence follows; verdict feminine. Now walk it on किताब (kitāb, book): step 1 finds a bare consonant ending, no signal; step 2 finds no exception class; step 3 — the loan path — finds an Arabic loan, and the verdict arrives from the loan\u2019s home gender: feminine. The ladder never guesses; it routes. Most nouns exit at step 1 with a "likely" verdict that is in fact reliable for the productive classes; the honest remainder goes all the way down, and the dictionary steps in only for the seven unpredictable natives this lesson names.' },
    { kind: 'callout', tone: 'insight', title: 'Why the ending predicts at all', text: 'The ending works because Hindi still builds nouns the way it has built them for centuries: kinship terms are minted in -ā/-ī pairs (दादा/दादी, nānā/nānī), professions in -ak/-ikā pairs (लेखक/लेखिका, lekhak/lekhikā), and everyday borrowings get assimilated into one of the two ending classes. The -ā/-ī contrast is not a spelling convention; it is living morphology — the same contrast that agreement echoes everywhere else in the sentence. When you meet a coinage or an assimilated loan (फ़िल्म, film, feminine), the system reaches for the nearest productive pattern. So the ending is not a hint the language dropped by accident; it is the machine\u2019s output, still warm.' },
    { kind: 'heading', text: 'The Fourteen Matched Pairs' },
    { kind: 'para', text: 'The clearest evidence of the productive machinery is the matched pairs: masculine and feminine nouns built from one stem, differing visibly in the gendered ending. The kinship system supplies nine of them, and the family fabric of Hindi runs on this regularity: लड़का/लड़की (larkā/larkī, boy/girl), बेटा/बेटी (betā/betī, son/daughter), दादा/दादी (dādā/dādī, paternal grandparents), नाना/नानी (nānā/nānī, maternal grandparents), चाचा/चाची (cācā/cācī, paternal uncle/aunt), मामा/मामी (māmā/māmī, maternal uncle/aunt), पोता/पोती (potā/potī, grandson/granddaughter), भतीजा/भतीजी (bhatījā/bhatījī, nephew/niece), साला/साली (sālā/sālī, wife\u2019s brother/sister). Nine pairs, one pattern: stem plus -ā for the masculine, the same stem plus -ī for the feminine.' },
    { kind: 'list', items: [
      'लड़का larkā — लड़की larkī: boy / girl',
      'बेटा betā — बेटी betī: son / daughter',
      'दादा dādā — दादी dādī: paternal grandfather / grandmother',
      'नाना nānā — नानी nānī: maternal grandfather / grandmother',
      'चाचा cācā — चाची cācī: paternal uncle / aunt',
      'मामा māmā — मामी māmī: maternal uncle / aunt',
      'पोता potā — पोती potī: grandson / granddaughter',
      'भतीजा bhatījā — भतीजी bhatījī: nephew / niece',
      'साला sālā — साली sālī: wife\u2019s brother / wife\u2019s sister',
    ] },
    { kind: 'para', text: 'The other five pairs come from the professional register, and their morphology is even more visible because it is borrowed whole from Sanskrit. The masculine ends in -क (-ak): अध्यापक (adhyāpak, teacher), लेखक (lekhak, writer), गायक (gāyak, singer), नर्तक (nartak, dancer), पाठक (pāṭhak, reader). The feminine inserts the short-i vowel before a rebuilt final syllable: four of the five take -ikā — अध्यापिका (adhyāpikā), लेखिका (lekhikā), गायिका (gāyikā), पाठिका (pāṭhikā) — while नर्तक takes the shorter -kī: नर्तकी (nartakī). The rule to internalise is the stem, not the list: the feminine extends the masculine\u2019s stem, so when you meet a new -ak profession you can mint its feminine on the spot — the way newspapers do when a new job title arrives.' },
    { kind: 'figure', caption: 'The 14 matched pairs as a chip grid: the 9 kinship -ā/-ī pairs above, the 5 -ak/-ikā professional pairs below — one stem per pair, the ending doing the gender work.', svg: hin2AFig2('Chip grid of the fourteen matched gender pairs: the nine kinship pairs from laRkaa and laRkii to saalaa and saalii, and the five professional pairs from adhyaapak and adhyaapikaa to paathak and paathikaa') },
    { kind: 'table', caption: 'The matched-pair census: 9 kinship pairs + 5 professional pairs = 14 pairs, one stem each.', head: ['masculine', 'feminine', 'IAST (m — f)', 'gloss'], rows: [
      ['लड़का', 'लड़की', 'larkā — larkī', 'boy / girl'],
      ['बेटा', 'बेटी', 'betā — betī', 'son / daughter'],
      ['दादा', 'दादी', 'dādā — dādī', 'paternal grandfather / grandmother'],
      ['नाना', 'नानी', 'nānā — nānī', 'maternal grandfather / grandmother'],
      ['चाचा', 'चाची', 'cācā — cācī', 'paternal uncle / aunt'],
      ['मामा', 'मामी', 'māmā — māmī', 'maternal uncle / aunt'],
      ['पोता', 'पोती', 'potā — potī', 'grandson / granddaughter'],
      ['भतीजा', 'भतीजी', 'bhatījā — bhatījī', 'nephew / niece'],
      ['साला', 'साली', 'sālā — sālī', 'wife\u2019s brother / sister'],
      ['अध्यापक', 'अध्यापिका', 'adhyāpak — adhyāpikā', 'teacher'],
      ['लेखक', 'लेखिका', 'lekhak — lekhikā', 'writer'],
      ['गायक', 'गायिका', 'gāyak — gāyikā', 'singer'],
      ['नर्तक', 'नर्तकी', 'nartak — nartakī', 'dancer'],
      ['पाठक', 'पाठिका', 'pāṭhak — pāṭhikā', 'reader'],
    ] },
    { kind: 'para', text: 'Read the table as a mechanic would. Every row is one stem wearing two endings, which is why the IAST column matters as much as the glyphs: the pair bhatījā/bhatījī differs only in the final vowel, and once your ear owns that difference the pair is one fact, not two words. The census number to keep is 14 — nine kinship pairs plus five professional pairs — because that is the productive core the exam questions draw from when they ask you to change gender (लिंग बदलिए, liṅg badliye) or supply the missing half of a pair. And note what the table does not contain: no माता, no चिड़िया, no किताब — those belong to the exception side of the ledger, and mixing the two sides is the classic beginner\u2019s loss.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The CBSE Hindi Course A/B papers (code 002/085) and the class 6–9 Vasant register both run a standing grammar question in the व्याकरण section: लिंग परिवर्तन (liṅg parivartan) — change the gender of the marked noun and rewrite the phrase. The items are drawn almost entirely from the matched pairs this lesson pins (लड़का → लड़की, अध्यापक → अध्यापिका) and from the famous exceptions (माता mātā, चिड़िया chiṛiyā, आदमी ādmī) — the two halves of the census in one question. CUET(UG)\u2019s Hindi section and the UPSC compulsory Hindi paper test the same fact from the comprehension side: a sentence like अच्छी लड़कियाँ पढ़ रही हैं (acchī laṛkiyāṁ paṛh rahī haiṁ) is only fully parseable if you read the feminine echoes correctly. The 14 pairs plus the 17-word exception board are, quite literally, the answer grid.' },
    { kind: 'heading', text: 'The Exceptions: An Honest Census' },
    { kind: 'para', text: 'Now the honest half. The ladder\u2019s step 1 says "likely", not "always", and a book that pretends otherwise sets its reader up for a fall in front of the highest-frequency words in the language. दिन (din, day), बात (bāt, matter), रात (rāt, night), घर (ghar, house) — words a beginner meets in the first week — carry no gendered ending at all, and no rule of thumb rescues them. The exceptions are not scattered dust; they sort into exactly four honest classes with names and counts, and once you own the classes the exceptions stop being traps and become a checklist. The census is 17 words: 3 + 2 + 5 + 7. Each class has its own reason for existing, and each reason is worth knowing because it predicts what to do with new words of the same kind.' },
    { kind: 'figure', caption: 'The exception board: 17 named words in 4 classes — the 3 -ī masculines, the 2 -ā feminine words (माता and चिड़िया), the 5 loan keepers, and the 7 unpredictable natives (3 feminine, 4 masculine).', svg: hin2AFig3('Exception board of seventeen words in four classes: the three ii-masculines haathi paanee aadmee, the two aa-feminine words maataa and chiriyaa, the five feminine loan keepers kitaab deevaar mushkil sarkaar zaroorat, and the seven unpredictable natives raat baat aankh haath din ghar shahar') },
    { kind: 'para', text: 'Class 1: the -ī masculines. Three classics, met early and remembered forever: हाथी (hāthī, elephant), पानी (pānī, water), आदमी (ādmī, man, human being). Each ends in the long -ī that step 1 wants to read as feminine, and each is masculine. There is no morphological trick here — these words are simply old, and their shapes fossilised before the modern ending-law settled. The defense is the list: three words, learned as a list, tested forever. आदमी in particular deserves a flag on your first flashcard, because it is a person-word and beginners expect person-words to behave; घोड़ा (ghoṛā, horse) is masculine with a masculine ending, but आदमी is masculine with a feminine-looking ending, and the examiners know exactly which flashcard you skipped.' },
    { kind: 'callout', tone: 'warn', title: 'The -ī trap', text: 'The single most reliable gender error in exam scripts is the overreach of step 1: reading every -ī as feminine. आदमी is masculine (the man runs: आदमी दौड़ता है, ādmī dauṛtā hai); पानी is masculine (the water is cold: पानी ठंडा है, pānī ṭhaṇḍā hai); हाथी is masculine. A sentence that "feels" wrong to an ear trained only on the ending is often grammatically perfect — अच्छा आदमी (acchā ādmī, a good man) wears a masculine adjective on an -ī noun. The reverse trap exists too: माता (mātā, mother) and चिड़िया (chiṛiyā, bird) end in -ā and are feminine. The cure is mechanical, not intuitive: run step 2 of the ladder before believing step 1, and keep the 17-word board where you can see it while writing.' },
    { kind: 'para', text: 'Class 2: the -ā feminine classes — exactly two entries, and both are worth a story. माता (mātā, mother) is the great -ā feminine, a word of Sanskrit stock so old and so central that its shape simply never joined the modern -ā-is-masculine system; it sits in the feminine class with no ending-based excuse. The second entry is the -iyā family, represented by चिड़िया (chiṛiyā, bird): words built with the -iyā suffix are feminine by construction — the suffix itself is a feminine-maker, also heard in affectionate diminutives. So class 2 is not one accident twice; it is two different mechanisms wearing the same ending: माता is an ancient exception of stock, चिड़िया is a regular product of a feminine suffix. Both warn you the same way: an -ā ending does not certify masculine.' },
    { kind: 'para', text: 'Class 3: the loan keepers. Hindi has borrowed heavily from Persian and Arabic, and the borrowings arrived with their home genders attached — and kept them. Five words cover the beginner\u2019s needs: किताब (kitāb, book, from Arabic), दीवार (dīvār, wall, from Persian), मुश्किल (muśkil, difficulty, from Arabic), सरकार (sarkār, government, from Persian), ज़रूरत (zarūrat, need, from Arabic) — all five feminine. This is the class where the ladder\u2019s step 3 earns its keep: the word\u2019s shape predicts nothing (किताब ends in a bare consonant, दीवार in -ār, ज़रूरत in -at), but its passport does. The habit to build: when a word announces itself as Urdu-flavoured — the vocabulary of administration, wall-carpentry, book-learning, need — check the loan list before trusting any ending, and note that the loans lean feminine.' },
    { kind: 'para', text: 'Class 4: the unpredictable natives — seven words, three feminine and four masculine, with nothing in their shapes to tip you off. Feminine: रात (rāt, night), बात (bāt, matter), आँख (āṅkh, eye). Masculine: हाथ (hāth, hand), दिन (din, day), घर (ghar, house), शहर (śahar, city). These are not exotic words; they are the concrete furniture of every first-week sentence — the day, the night, the hand, the house, the eye, the city, the talk — which is precisely why they must be learned from the dictionary column now, rather than guessed forever. Notice the frequency irony: the productive pairs of the matched-pair table are comparatively rare words (how often do you say nephew?), while this class of rule-breakers is among the most frequent vocabulary in the language. The census is honest about this: predictable gender is the system, but unpredictable gender is the daily bread.' },
    { kind: 'list', items: [
      'रात rāt — night — feminine',
      'बात bāt — matter, talk — feminine',
      'आँख āṅkh — eye — feminine',
      'हाथ hāth — hand — masculine',
      'दिन din — day — masculine',
      'घर ghar — house — masculine',
      'शहर śahar — city — masculine',
    ] },
    { kind: 'callout', tone: 'historical', title: 'Where the genders came from', text: 'Hindi\u2019s two-gender system is the modern register of the older Indo-Aryan three-gender system of Sanskrit and the Prakrits, which distinguished masculine, feminine and neuter. The neuter collapsed in the middle period, its nouns redistributed between the two surviving classes — which is why some of today\u2019s assignments look arbitrary: they are the settlement pattern of a merger centuries back, frozen in the modern language. The Persian and Arabic loans of the Sultanate and Mughal periods kept their home genders on arrival, giving Hindi its loan-keeper class. Gendered Hindustani was described by European grammarians from the eighteenth century onward in the same two-class terms this book uses. The system you are learning is thus not a school invention: it is the oldest layer of the language\u2019s architecture, still load-bearing.' },
    { kind: 'formula', name: 'The prediction ladder, compressed', latex: '\\mathrm{G}(w)=\\begin{cases}\\mathrm{m} & \\text{if } w \\text{ ends in } \\bar{\\mathrm{a}} \\\\ \\mathrm{f} & \\text{if } w \\text{ ends in } \\bar{\\mathrm{i}} \\\\ \\text{home gender} & \\text{if } w \\text{ is a loan} \\\\ \\text{look up} & \\text{otherwise}\\end{cases}', note: 'step 2 of the ladder overrules the first two rows: माता, चिड़िया, हाथी, पानी and आदमी are checked against the exception board before any ending-based verdict is printed.' },
    { kind: 'derivation', title: 'The exception census: 17 = 3 + 2 + 5 + 7', statement: 'Derive the honest exception census from its four classes and verify the total of 17 named words.', steps: [
      { label: 'Class 1 — the -ī masculines', explanation: 'हाथी (hāthī), पानी (pānī), आदमी (ādmī): three words ending in -ī that stay masculine. Count: 3.' },
      { label: 'Class 2 — the -ā feminine classes', explanation: 'माता (mātā), the ancient -ā feminine, plus the -iyā family word चिड़िया (chiṛiyā). Two entries from two different mechanisms. Count: 2.' },
      { label: 'Class 3 — the loan keepers', explanation: 'किताब (kitāb), दीवार (dīvār), मुश्किल (muśkil), सरकार (sarkār), ज़रूरत (zarūrat): five Arabic-Persian loans that keep their home gender, all feminine. Count: 5.' },
      { label: 'Class 4 — the unpredictable natives', explanation: 'रात, बात, आँख (f) plus हाथ, दिन, घर, शहर (m): seven words with no signal, split 3 feminine / 4 masculine. Count: 7.' },
      { label: 'Total', explanation: '3 + 2 + 5 + 7 = 17. Four classes, no overlap, no word left unlisted: the beginner\u2019s entire honest exception load.' },
    ], result: '17 named exception words in 4 classes — 3 -ī masculines + 2 -ā feminines + 5 loan keepers + 7 unpredictable natives.' },
    { kind: 'example', title: 'Run the ladder on three words', steps: [
      'Split the task: three words — लड़की (larkī), किताब (kitāb), हाथ (hāth) — each takes the full ladder.',
      'Take लड़की: step 1 reads the -ī ending, feminine-likely; steps 2 and 3 find no breaker and no loan; verdict feminine — and the echo confirms it (अच्छी लड़की, acchī larkī).',
      'Take किताब: step 1 finds a bare consonant ending, no signal; step 2 finds no exception class; step 3 finds an Arabic loan; verdict feminine from the home gender — one of the five loan keepers.',
      'Take हाथ: step 1 finds a bare consonant; step 2 is silent; step 3 is silent (a native word, not a loan); step 4 — the dictionary — answers masculine.',
      'Check the pattern: one ending-verdict, one loan-verdict, one dictionary-verdict — the three honest routes the ladder prices.',
    ], answer: 'लड़की f by ending; किताब f by loan path; हाथ m by dictionary — three words, three routes, one ladder.', figures: [{ caption: 'The ladder\u2019s step 3 verdict on किताब: a bare consonant ending, no exception class, then the loan path answers feminine.', svg: hin2ASol1('Solution figure showing the ladder settling kitaab as feminine through the loan keeper step') }] },
    { kind: 'heading', text: 'The Agreement Triplet' },
    { kind: 'para', text: 'Everything so far has been assignment: which class a noun belongs to. Now the payoff: what the class does. A Hindi sentence echoes its noun\u2019s gender in (usually) three places at once — the adjective before the noun, the verb that states the action, and the genitive that links the noun to the next noun. This is the agreement triplet, and it is the reason gender in Hindi is worth learning precisely: it is visible three times per sentence, so a single noun\u2019s gender organises the whole clause. The classic demonstration pair is घोड़ा (ghoṛā, horse — masculine) against गाय (gāy, cow — feminine):' },
    { kind: 'figure', caption: 'The agreement triplet echo: for one masculine noun (घोड़ा ghoṛā) and one feminine noun (गाय gāy), the adjective, the verb and the genitive all echo the gender — अच्छा/अच्छी, दौड़ता/दौड़ती, घोड़े का/गाय की.', svg: hin2AFig4('Agreement triplet echo diagram: the masculine noun ghoRaa echoes as acchaa, daurt aa hai and ghore kaa while the feminine noun gaay echoes as acchee, daurtee hai and gaay kee') },
    { kind: 'para', text: 'Read the two sentences as one machine run twice. Masculine: अच्छा घोड़ा दौड़ता है (acchā ghoṛā dauṛtā hai) — the good horse runs. The adjective takes अच्छा (acchā), the verb takes दौड़ता (dauṛtā), and the genitive will take का: घोड़े का (ghoṛe kā, of the horse). Feminine: अच्छी गाय दौड़ती है (acchī gāy dauṛtī hai) — the good cow runs. The adjective flips to अच्छी (acchī), the verb flips to दौड़ती (dauṛtī), the genitive to की: गाय की (gāy kī). Nothing changed between the two sentences except the noun — and the entire clause changed colour with it. This is the -ā/-ī contrast from step 1 of the ladder doing its real job: not labelling nouns, but wiring the sentence.' },
    { kind: 'para', text: 'Two fine points keep the triplet honest. First, the verb echo is triggered by the subject — the doer — while the adjective echo is triggered by the noun it touches; in the simple sentences above both point at the same noun, which is why learners confuse the two triggers. A feminine subject with a masculine-marked object splits the echoes — the double-agreement surprise that lesson 2.2 opens. Second, the genitive echo is the one that looks least like agreement: घोड़े का uses का while गाय की uses की, and the noun itself shifts shape before the genitive (घोड़ा → घोड़े) — that shift is the oblique case, the next lesson\u2019s census. For now take the triplet as a rhythm: three echoes, one gender, every sentence.' },
    { kind: 'callout', tone: 'warn', title: 'The triplet is all-or-nothing', text: 'The most common production error is partial agreement: getting the adjective right and letting the verb slip, or the reverse. अच्छी गाय दौड़ता है (acchī gāy dauṛtā hai) is half-right and therefore all wrong — the reader hears the clash instantly, the way an English reader hears "the cows runs". In board scripts a slip costs its mark, and the slips cluster exactly here: दौड़ता/दौड़ती, जाता/जाती, खाता/खाती. Drill the triplet as one unit — noun, adjective, verb, genitive spoken together — and partial agreement disappears, because the echo is learned as a rhythm rather than as four separate choices.' },
    { kind: 'callout', tone: 'insight', title: 'Why the echo is the learner\u2019s luck', text: 'A language that marked gender invisibly would force you to memorise each noun\u2019s class with no feedback. Hindi does the opposite: it broadcasts gender continuously. Every sentence a fluent speaker says is a gender recitation — the echoes tell you the class of every noun in the clause, in real time, free of charge. This turns all input into drills: read a children\u2019s story and you are reading a gender-annotated corpus. The triplet also makes your errors self-announcing: when your own sentence sounds wrong, the clash is usually an agreement slip, and the fix is one ending away. No other feature of Hindi grammar repays attention with this much audible feedback.' },
    { kind: 'example', title: 'The echo drill: one subject, two genders', steps: [
      'Split the drill into its two pinned pairs: घोड़ा/गाय (ghoṛā/gāy) and लड़का/लड़की (larkā/larkī).',
      'Take the masculine line: घोड़ा दौड़ता है (ghoṛā dauṛtā hai) — the verb ends -ा; लड़का जाता है (larkā jātā hai) — the same masculine echo on a different verb.',
      'Take the feminine line: गाय दौड़ती है (gāy dauṛtī hai) — the verb flips to -ी; लड़की जाती है (larkī jātī hai) — the same flip again.',
      'Now the genitive: घोड़े का (ghoṛe kā) versus गाय की (gāy kī) — the third echo lands का on the masculine, की on the feminine.',
      'Check the rhythm: three echoes per sentence, all keyed to one noun\u2019s gender — speak each line aloud twice and the triplet becomes timing.',
    ], answer: 'घोड़ा दौड़ता है / गाय दौड़ती है; लड़का जाता है / लड़की जाती है — the -ा/-ी verb flip is the gender, spoken.', figures: [{ caption: 'The verb-echo drill pair: the flip from जाता to जाती is the noun\u2019s gender made audible.', svg: hin2ASol2('Solution figure showing the verb echo flip from laRkaa jaataa hai to laRkee jaatee hai') }] },
    { kind: 'para', text: 'The drill pairs this lesson pins are घोड़ा/गाय and लड़का/लड़की — one animal pair, one person pair — and the drill is two sentences each, spoken aloud, every study session: घोड़ा दौड़ता है / गाय दौड़ती है (ghoṛā dauṛtā hai / gāy dauṛtī hai); लड़का जाता है / लड़की जाती है (larkā jātā hai / larkī jātī hai). Ninety seconds of echo-drilling beats an hour of silent flashcards for this skill, because the triplet is a timing habit as much as a knowledge fact. Add one new noun pair per week — कमरा/किताब (kamrā/kitāb, room/book) makes a good first borrowed pair — and run the same two-sentence echo. By the time the vibhakti census of lesson 2.2 arrives, your mouth will already own the agreement, and the case system will be pure notation.' },
    { kind: 'heading', text: 'Reading Strategy and the Road Ahead' },
    { kind: 'para', text: 'A reading habit to form this week, building on the first reading weeks\u2019 decoding work: every new noun gets tagged at first meeting — not just with its meaning, but with its gender and one echo. Flashcard fronts become three-line: the word (किताब), its gender (feminine), one echo phrase (अच्छी किताब, acchī kitāb). When you meet a noun in print, ask the ladder\u2019s four questions in order; when the dictionary answers (step 4 or the loan list), write the verdict into the card immediately, because dictionary lookups decay unless banked. The 17-word board deserves one full pass per week until it is reflex: three -ī masculines, two -ā feminines, five loan keepers, seven unpredictable natives — 3 + 2 + 5 + 7 = 17. That is the entire honest exception load of beginner Hindi, and it is finite.' },
    { kind: 'para', text: 'The road ahead is short and steep in the best way. Lesson 2.2 takes the next step of the nominal system: the postpositional vibhakti census — the seven forms (ने, को, से, का/की/के, में, पर, तक) that mark who did what to whom — and it builds directly on this lesson\u2019s nouns: लड़का becomes लड़के before से, लड़के become लड़कों before में, and the genitive का/की of this lesson\u2019s triplet becomes a four-cell cascade. Nothing there is learnable without the genders fixed here, because the case endings lean on the same masculine/feminine split. Own the ladder, own the census, own the echo — and the rest of the chapter is scaffolding on a finished frame.' },
    { kind: 'terms', items: [
      { term: 'gender (लिंग, liṅg)', def: 'The noun-class system behind agreement: every Hindi noun belongs to the masculine class (पुल्लिंग, pulliṅg) or the feminine class (स्त्रीलिंग, strīliṅg), fixed per word and echoed by adjective, verb and genitive.' },
      { term: 'matched pair (सगी जोड़ी)', def: 'A masculine–feminine pair built from one stem with gendered endings: लड़का/लड़की (larkā/larkī), अध्यापक/अध्यापिका (adhyāpak/adhyāpikā). This lesson pins 14: 9 kinship + 5 professional.' },
      { term: 'prediction ladder', def: 'The 4-step gender method: read the ending (-ā masculine-likely, -ī feminine-likely), check the exception classes, check the loan path, and let the dictionary settle the unpredictable remainder.' },
      { term: '-ī masculine', def: 'A masculine noun wearing the feminine-looking -ī ending: the three classics हाथी (hāthī), पानी (pānī), आदमी (ādmī). Learned as a list — the ending lies.' },
      { term: '-iyā feminine (चिड़िया family)', def: 'Words built with the -iyā suffix are feminine by construction: चिड़िया (chiṛiyā, bird). Classed with माता (mātā) as the two -ā feminine entries of the exception census.' },
      { term: 'loan keeper', def: 'A Persian or Arabic borrowing that kept its home gender on arrival: किताब, दीवार, मुश्किल, सरकार, ज़रूरत (kitāb, dīvār, muśkil, sarkār, zarūrat) — five feminine keepers the ladder reads at step 3.' },
      { term: 'agreement triplet (echo)', def: 'The three sentence slots that echo a noun\u2019s gender: the adjective (अच्छा/अच्छी), the verb (दौड़ता/दौड़ती) and the genitive (घोड़े का/गाय की). Partial agreement is the classic exam loss.' },
      { term: 'unpredictable natives', def: 'The 7 gender words with no shape signal, learned from the dictionary: रात, बात, आँख (rāt, bāt, āṅkh) feminine; हाथ, दिन, घर, शहर (hāth, din, ghar, śahar) masculine.' },
    ] },
    { kind: 'quiz', title: 'The Gender Logic Check', items: [
      {
        q: 'Which of these -ī-ending words is a MASCULINE noun?',
        options: ['लड़की (larkī) "girl"', 'किताब (kitāb) "book"', 'चिड़िया (chiṛiyā) "bird"', 'सरकार (sarkār) "government"', 'हाथी (hāthī) "elephant"'],
        answer: 4,
        explain: 'हाथी is one of the three classic -ī masculines (हाथी, पानी, आदमी): the ending does not decide here — the exception board does. लड़की is feminine by the productive -ī law; किताब and सरकार are consonant-final loan keepers that stay feminine; चिड़िया belongs to the -iyā feminine family. Only हाथी wears -ī and stays masculine.',
      },
      {
        q: 'How many matched pairs does the gender\u2019s productive machinery give in total?',
        options: ['9', '14', '17', '5', '7'],
        answer: 1,
        explain: 'The census is 9 kinship -ā/-ī pairs (लड़का/लड़की, larkā/larkī, through साला/साली) plus 5 -ak/-ikā professional pairs (अध्यापक/अध्यापिका through पाठक/पाठिका): 9 + 5 = 14. The 9 and the 5 are the two halves alone; 17 is the exception census — a different count about a different family; 7 is the unpredictable-native class.',
      },
      {
        q: 'किताब (kitāb) ends in a bare consonant. What does the ladder conclude, and at which step?',
        options: ['masculine — consonant endings are masculine by default', 'feminine — all consonant-final words are feminine', 'feminine — step 3, the loan path: this Arabic loan keeps its home gender', 'no gender — Hindi leaves loan words unmarked', 'masculine — because किताब names a thing, not a person'],
        answer: 2,
        explain: 'The ladder reaches step 3 before concluding: किताब is an Arabic loan, and the five loan keepers (किताब, दीवार, मुश्किल, सरकार, ज़रूरत) keep their home gender — all feminine. Neither ending-default is a rule: consonant-final natives split both ways (हाथ m, रात f), and loans are never genderless in Hindi.',
      },
      {
        q: 'घोड़ा दौड़ता है (ghoṛā dauṛtā hai) versus गाय दौड़ती है (gāy dauṛtī hai) — what is the grammar showing?',
        options: ['the verb changes with the speaker\u2019s gender, not the noun\u2019s', 'दौड़ती is the plural form and दौड़ता the singular', 'है marks the gender while दौड़- stays neutral', 'the verb never agrees — only the adjective carries the echo', 'the verb echoes the noun\u2019s gender: masculine दौड़ता, feminine दौड़ती'],
        answer: 4,
        explain: 'The verb is the second echo of the agreement triplet: a masculine subject takes दौड़ता है, a feminine subject takes दौड़ती है — the -ā/-ī flip rides the verb exactly as it rides the adjective (अच्छा/अच्छी) and the genitive (घोड़े का / गाय की). The verb reads the subject\u2019s gender, never the speaker\u2019s, and both forms here are singular.',
      },
      {
        q: 'Which word belongs to the unpredictable class that only the dictionary step can settle?',
        options: ['लड़की (larkī) — the -ī ending decides', 'माता (mātā) — a named -ā feminine class', 'अध्यापिका (adhyāpikā) — the -ikā ending decides', 'दिन (din) — a consonant-final masculine with no signal', 'गायक (gāyak) — the -ak ending decides'],
        answer: 3,
        explain: 'दिन is one of the 7 unpredictable natives (रात, बात, आँख f; हाथ, दिन, घर, शहर m): nothing in the word signals its gender, so only step 4 — the dictionary — settles it. The other four options all carry a visible signal the ladder reads: the -ī and -ā endings, the -ikā/-ak professional morphology.',
      },
    ] },
    { kind: 'exercises', title: 'The Ladder and the Echo', sets: [
      { level: 'L1', questions: [
        {
          q: 'Give the feminine of लड़का (larkā) and बेटा (betā), and name the pattern both follow.',
          solution: [
            'Split each word into stem and ending: लड़का = लड़क + ा; बेटा = बेट + ा.',
            'Take the productive law: the kinship feminine is the same stem plus -ī (ी).',
            'So, लड़का → लड़की (larkī, girl) and बेटा → बेटी (betī, daughter).',
            'Check the echo: अच्छा लड़का जाता है (acchā larkā jātā hai) versus अच्छी लड़की जाती है (acchī larkī jātī hai) — the adjective and verb flip with the pair.',
            'Hence both pairs follow the kinship -ā/-ī law: one stem, two gendered endings.',
          ],
          answer: 'लड़की (larkī) and बेटी (betī) — stem + -ī, the kinship pair law.',
        },
        {
          q: 'Run the 4-step prediction ladder on किताब (kitāb) and state the verdict with its step.',
          solution: [
            'Step 1: read the ending — किताब ends in a bare consonant, no signal.',
            'Step 2: check the exception classes — किताब is not an -ī masculine, not a -ā feminine.',
            'Step 3: check the loan path — किताब is an Arabic loan, and the loans keep their home gender; all five loan keepers are feminine.',
            'So, the verdict is feminine, settled at step 3 without visiting the dictionary.',
            'Hence किताब is feminine by the loan-keeper rule (and the figure lays the route out).',
          ],
          answer: 'किताब is feminine — settled at step 3 (the loan path keeps its home gender).',
          figures: [{ caption: 'The ladder\u2019s route for किताब: bare consonant, no breaker, then the loan path answers feminine.', svg: hin2ASol1('Solution figure of the ladder settling kitaab as feminine through the loan keeper step') }],
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Build the professional pair for "singer" from गायक (gāyak) and explain the morphology of its feminine.',
          solution: [
            'Split the masculine: गायक = गाय + क — the Sanskrit -ak professional ending.',
            'Take the feminine rule: the feminine extends the masculine stem by inserting short i before a rebuilt final syllable.',
            'So, गायक → गायिका (gāyikā) — one of the four -ikā feminines (with अध्यापिका, लेखिका, पाठिका).',
            'Check the boundary case: नर्तक (nartak) takes the shorter -kī → नर्तकी (nartakī), not नर्तिका.',
            'Hence the pair is गायक/गायिका (gāyak/gāyikā): stem + -ak masculine, stem + -ikā feminine.',
          ],
          answer: 'गायक/गायिका (gāyak/gāyikā) — the -ak masculine extends to -ikā feminine.',
        },
        {
          q: 'Sort हाथी (hāthī), लड़की (larkī) and माता (mātā) by gender, and name the class each word relies on.',
          solution: [
            'Split the three words by what decides them.',
            'Take हाथी: the -ī ending wants feminine, but the exception board overrules — हाथी is masculine (class 1, the -ī masculines).',
            'Take लड़की: the -ī ending decides, and no exception interferes — feminine by the productive law.',
            'Take माता: the -ā ending wants masculine, but माता is the great -ā feminine exception (class 2).',
            'So, the sort is: हाथी m (exception), लड़की f (ending), माता f (exception).',
            'Hence the ladder\u2019s step 2 exists precisely for हाथी and माता — the ending alone would get both wrong.',
          ],
          answer: 'हाथी masculine (the -ī-masculine class); लड़की feminine (ending law); माता feminine (the -ā feminine class).',
        },
        {
          q: 'Fill the verb echo: घोड़ा ___ है and गाय ___ है (to run, दौड़ना). Then state the rule the pair demonstrates.',
          solution: [
            'Split the task by the subject\u2019s gender: घोड़ा (ghoṛā) is masculine, गाय (gāy) is feminine.',
            'Take the masculine line: घोड़ा दौड़ता है (ghoṛā dauṛtā hai) — the verb wears -ा.',
            'Take the feminine line: गाय दौड़ती है (gāy dauṛtī hai) — the verb flips to -ी.',
            'Now, the rule: the verb echoes the subject\u2019s gender, the second echo of the agreement triplet.',
            'Check against the person pair: लड़का जाता है / लड़की जाती है (larkā jātā hai / larkī jātī hai) — the same flip on a different verb.',
            'Hence the fill is दौड़ता / दौड़ती: gender spoken through the verb ending.',
          ],
          answer: 'घोड़ा दौड़ता है / गाय दौड़ती है — the verb ending echoes the subject\u2019s gender.',
          figures: [{ caption: 'The verb-echo flip: जाता on the masculine, जाती on the feminine — the same machine as दौड़ता/दौड़ती.', svg: hin2ASol2('Solution figure of the verb echo drill pair laRkaa jaataa hai and laRkee jaatee hai') }],
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Name the four exception classes with their counts and verify the total of 17 words.',
          solution: [
            'Split the census into its four honest classes.',
            'Take class 1: the -ī masculines — हाथी, पानी, आदमी — count 3.',
            'Take class 2: the -ā feminine classes — माता plus the -iyā word चिड़िया — count 2.',
            'Take class 3: the loan keepers — किताब, दीवार, मुश्किल, सरकार, ज़रूरत — count 5, all feminine.',
            'Take class 4: the unpredictable natives — रात, बात, आँख (f) + हाथ, दिन, घर, शहर (m) — count 7.',
            'So, the total is 3 + 2 + 5 + 7 = 17 named words, four classes, no overlaps.',
            'Hence the census: 17 words, and every beginner exception belongs to exactly one class.',
          ],
          answer: '17 = 3 -ī masculines + 2 -ā feminines + 5 loan keepers + 7 unpredictable natives.',
        },
        {
          q: 'The -ī trap: explain why आदमी (ādmī) is masculine while लड़की (larkī) is feminine, and give the habit that saves the writer.',
          solution: [
            'Split the two words by what governs them.',
            'Take लड़की: the productive -ī law applies — kinship and everyday nouns minted with -ī are feminine, so लड़की is feminine.',
            'Take आदमी: an old word whose shape fossilised before the modern ending law; it sits in the -ī-masculine class with हाथी and पानी.',
            'Check the echo: अच्छा आदमी दौड़ता है (acchā ādmī dauṛtā hai) — masculine adjective AND masculine verb on an -ī noun.',
            'Now, the habit: run step 2 of the ladder before trusting step 1 — three words (हाथी, पानी, आदमी) learned as a list, tested forever.',
            'Hence the same ending, opposite genders: the class list, not the ending, is the truth.',
          ],
          answer: 'आदमी m by the -ī-masculine class; लड़की f by the -ī law — check step 2 before trusting the ending.',
          figures: [{ caption: 'The -ī trap face to face: आदमी masculine, लड़की feminine — same ending, opposite classes.', svg: hin2ASol3('Solution figure contrasting aadmee as masculine with larkee as feminine despite the same ii ending') }],
        },
        {
          q: 'Classify the five loan keepers and state the loan law that makes them a class.',
          solution: [
            'Split the five words by their passports: किताब (kitāb, Arabic), दीवार (dīvār, Persian), मुश्किल (muśkil, Arabic), सरकार (sarkār, Persian), ज़रूरत (zarūrat, Arabic).',
            'Take the shapes: a bare consonant (किताब), an -ār ending (दीवार), an -il ending (मुश्किल), an -ār again (सरकार), an -at ending (ज़रूरत) — no shared signal.',
            'So, shape predicts nothing here; the loan law does: Persian and Arabic borrowings keep the gender they arrived with.',
            'Check the genders: all five are feminine — मुश्किल है (muśkil hai), सरकार ने कहा (sarkār ne kahā) with feminine echoes.',
            'Hence the class: 5 loan keepers, all feminine by their home gender, read at step 3 of the ladder.',
          ],
          answer: 'किताब, दीवार, मुश्किल, सरकार, ज़रूरत — five loans, all feminine, keeping their home gender (step 3).',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Build the full agreement triplet for घोड़ा (ghoṛā) and गाय (gāy) with the adjective अच्छा and the verb दौड़ना, and mark all three echoes.',
          solution: [
            'Split the triplet into its three slots: adjective, verb, genitive.',
            'Take the masculine: अच्छा घोड़ा दौड़ता है (acchā ghoṛā dauṛtā hai) — adjective अच्छा, verb दौड़ता, genitive घोड़े का (ghoṛe kā).',
            'Take the feminine: अच्छी गाय दौड़ती है (acchī gāy dauṛtī hai) — adjective अच्छी, verb दौड़ती, genitive गाय की (gāy kī).',
            'Now, mark the echoes: -ा on अच्छा and दौड़ता and का for the masculine; -ी on अच्छी and दौड़ती and की for the feminine.',
            'Check the noun shift: घोड़ा becomes घोड़े before the genitive — the oblique shift is lesson 2.2\u2019s census, not an agreement change.',
            'Hence three echoes per sentence, all keyed to one noun\u2019s gender: the triplet is one fact, not four choices.',
          ],
          answer: 'अच्छा घोड़ा दौड़ता है / घोड़े का versus अच्छी गाय दौड़ती है / गाय की — adjective, verb and genitive all echo.',
        },
        {
          q: 'Explain the genitive echo घोड़े का (ghoṛe kā) versus गाय की (gāy kī): which word carries the gender, and what else changed?',
          solution: [
            'Split the two genitive phrases into their parts.',
            'Take the linker: का (kā) on the masculine, की (kī) on the feminine — the genitive is the triplet\u2019s third echo.',
            'Now, the second change: the noun itself shifts before the genitive — घोड़ा → घोड़े (ghoṛā → ghoṛe), while गाय stays गाय.',
            'Check the pattern with another pair: लड़के का (laṛke kā) versus लड़की की (laṛkī kī) — the -ā masculine shifts, the -ī feminine does not.',
            'So, two things move: the noun takes the oblique form and the linker picks का/की by gender.',
            'Hence घोड़े का / गाय की: the gender lives in का/की, and the -ā → -े shift is the oblique case, lesson 2.2\u2019s opening census.',
          ],
          answer: 'का vs की carries the gender; घोड़ा also shifts to घोड़े — the oblique form that lesson 2.2 censuses.',
        },
        {
          q: 'The seven unpredictable natives: how should a learner learn रात, बात, आँख, हाथ, दिन, घर, शहर — and why can no ending rule save them?',
          solution: [
            'Split the seven by gender first: रात (rāt), बात (bāt), आँख (āṅkh) are feminine; हाथ (hāth), दिन (din), घर (ghar), शहर (śahar) are masculine.',
            'Take the shape evidence: the endings are -āt, -āt, -ṅkh, -āth, -in, -ar, -ahar — no gendered signal any rule can read.',
            'So, the ladder\u2019s first three steps stay silent: not endings (step 1), not exception classes (step 2), not loans (step 3 — these are native words).',
            'Now, the method: learn the seven as a tagged list — each word stored WITH its gender and one echo (अच्छी रात, acchī rāt; अच्छा दिन, acchā din).',
            'Check the stakes: these are first-week, highest-frequency words — the day, the night, the hand, the house — so the cost of guessing is paid daily.',
            'Hence: dictionary verbs, echo phrases, one weekly pass — 7 words, finite and finishable.',
          ],
          answer: 'Tag each of the 7 with gender + one echo phrase (e.g. अच्छी रात, अच्छा दिन) — no ending rule applies to them.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Defend or attack the claim: "the ending predicts gender for most nouns, so the exceptions can wait." Use the census\u2019s frequency facts as your evidence.',
          solution: [
            'Split the claim into its two parts: coverage (most nouns) and timing (exceptions can wait).',
            'Take the coverage evidence: the productive machinery is real — the 14 matched pairs, the -ā/-ī assimilation pattern, the -ak/-ikā professions — so "most new nouns" is fair.',
            'Now, the timing evidence: the exception classes 1 and 4 contain the highest-frequency vocabulary — दिन, बात, रात, घर, आदमी, पानी are first-week words, while पोता (grandson) and पाठिका (reader f.) are rare.',
            'Check the cost model: an ending error on a rare word costs a rare mistake; an ending error on दिन costs one every second sentence — the daily bread.',
            'So, the verdict: the coverage half survives, the timing half fails — the 17-word board must be learned NOW, in parallel with the ladder, not after.',
            'Hence the honest policy: run the ladder on new words, but bank the 17 board words as sight-gender from week one.',
          ],
          answer: 'Coverage holds; timing fails — the 17 exceptions (esp. दिन, रात, घर, आदमी) are high-frequency and must be learned in parallel, not later.',
        },
        {
          q: 'The -iyā family: explain why चिड़िया (chiṛiyā) is feminine "by construction" while माता (mātā) is feminine "by stock", and why both land in the same census class.',
          solution: [
            'Split the two words by their mechanisms.',
            'Take चिड़िया: built with the -iyā suffix, which is a feminine-maker (also heard in affectionate diminutives) — the word is feminine because its builder is feminine.',
            'Take माता: a Sanskrit-stock word so ancient it never joined the modern -ā-is-masculine system — feminine with no ending-based excuse.',
            'Check the shared lesson: both end in -ā and both are feminine, so an -ā ending certifies nothing by itself.',
            'Now, the census logic: the exception board organises by what the learner must DO (distrust the -ā here), not by why each word broke — so two mechanisms share class 2.',
            'Hence: चिड़िया f by construction (the -iyā suffix), माता f by stock (age) — one class, two stories.',
          ],
          answer: 'चिड़िया f by the -iyā feminine suffix; माता f by ancient stock — both distrust the -ā, so they share class 2.',
          figures: [{ caption: 'The two -ā feminine entries side by side: माता by stock, चिड़िया by the -iyā construction.', svg: hin2ASol4('Solution figure showing maataa and chiriyaa as the two aa-feminine entries of the exception census') }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'System design: compare Hindi\u2019s gender assignment (productive rule + exception census + loan path + dictionary) with English\u2019s natural-gender-only system. What must a learner automate, and where does overgeneralisation bite?',
          solution: [
            'Split the comparison into architecture, feedback and failure mode.',
            'Take the architecture: English assigns gender only where biology does (he/she/it) — no agreement machinery; Hindi assigns two classes to ALL nouns and broadcasts them through the agreement triplet (adjective, verb, genitive).',
            'Now, the feedback: Hindi\u2019s triplet makes gender audible in every sentence — input is a gender-annotated corpus; English gives no such signal because there is nothing to signal.',
            'The automation load: a Hindi learner must automate (a) the ladder for new words, (b) the 14 matched pairs as production, (c) the 17-word board as sight-gender — bounded, finishable work.',
            'Check the failure mode: overgeneralisation bites exactly where the productive rule is strongest — the learner who owns -ī-feminine deeply writes अच्छी आदमी; the one who owns -ā-masculine writes अच्छा माता.',
            'So, the design verdict: Hindi trades a larger up-front load (the census) for continuous feedback and bounded rules; English has near-zero load and near-zero feedback for gender.',
            'Hence the automation plan: ladder as procedure, pairs as production drill, board as sight-facts — and expect the overgeneralisation to cluster at आदमी and माता, the two trap words of class 1 and class 2.',
          ],
          answer: 'Hindi: bounded census + continuous audible feedback, overgeneralisation biting at आदमी/माता; English: natural gender only, no feedback, no census.',
        },
        {
          q: 'A textbook chart says "words ending in -ā are masculine, words ending in -ī are feminine." Construct the honest reconciliation a teacher should give, using माता, चिड़िया, आदमी, किताब and घर as witnesses.',
          solution: [
            'Split the chart\u2019s claim into its lawful core and its overreach.',
            'Take the lawful core: as a PRODUCTIVE rule the chart is right — new and assimilated nouns mint -ā masculine and -ī feminine (लड़का/लड़की, कमरा, कुर्सी), and the 14 matched pairs run on it.',
            'Now, the overreach: as a COMPLETE rule it fails on five named witnesses — माता and चिड़िया (-ā feminine), आदमी (-ī masculine), किताब (consonant, feminine), घर (consonant, masculine).',
            'So, the reconciliation: the chart describes step 1 of a ladder, not the whole ladder — steps 2 (exception classes), 3 (loan path) and 4 (dictionary) carry the exceptions.',
            'Check the classroom form: teach the chart WITH its census attached — 14 pairs for production, 17 board words for sight-recognition, loan keepers by passport.',
            'Hence the teacher\u2019s line: the endings are the system\u2019s default, the census is its honesty, and a learner who owns both stops being surprised by any word on the exam.',
          ],
          answer: 'The chart is step 1 of 4: right as a productive default, incomplete without the 17-word census, the loan path and the dictionary step.',
        },
      ] },
    ] },
  ],
}

export const lessonHin202: Lesson = {
  id: 'hin-vibhakti-census',
  number: '2.2',
  title: 'The Postpositional Vibhakti Census',
  concepts: [
    'the 7 postposition forms / 8 jobs census',
    'the direct → oblique shift',
    'the 4-cell oblique table',
    'the genitive cascade का के की',
    'the ने gate and its 3 windows',
    'the double-agreement surprise',
    'को and its 3 jobs',
  ],
  objectives: [
    'take any Hindi noun from direct to oblique across all four gender–number cells',
    'name the 7 postposition forms and assign each of the 8 census jobs to its form',
    'choose का, के or की in a genitive chain by agreeing with the possessed thing, and mark every link',
    'decide when ने enters a sentence using the transitive + perfective gate, and echo the object in the verb',
    'parse a full postpositional sentence aloud, form by form, job by job',
  ],
  prerequisites: ['hin-genders-logic'],
  sources: ['hin-ch02-ground'],
  blocks: [
    { kind: 'para', text: 'Lesson 2.1 gave you the nouns of Hindi and their genders; this lesson gives them their jobs. English does its case work with word order and tiny prepositions placed before the noun — "from the boy", "in the house", "until evening". Hindi does the same work with tiny words placed after the noun — लड़के से (larke se, from the boy), घर में (ghar meṃ, in the house), शाम तक (śām tak, until evening) — and it demands one extra step English never asks for: the noun itself changes shape before most of those little words arrive. That change of shape is the oblique, and the little words are the postpositions. Together they are the vibhakti machinery — the case system of Hindi — and this lesson runs the full census of it: seven forms carrying eight jobs, one table of four oblique cells, one cascade of three genitive forms, and one gate with three lit windows.' },
    { kind: 'callout', tone: 'definition', title: 'Vibhakti, postposition, oblique — the census\u2019s three words', text: 'Vibhakti (विभक्ति, vibhakti) is the grammar\u2019s own Sanskrit name for case — the work of saying who does what to whom, where, from where and until when. Hindi performs that work with postpositions (परसर्ग, parasarga): little words that follow the noun, the mirror image of English prepositions — घर में (ghar meṃ) is literally "house in". Before most postpositions the noun sheds its dictionary form and takes the oblique (the marked joining form): लड़का (larkā) becomes लड़के (larke) in लड़के से (larke se, "from the boy"). The census of this lesson counts the postposition forms, the jobs they carry, and the oblique shapes they demand.' },
    { kind: 'para', text: 'The engine itself is a two-step machine, and the order never varies. Step one: find the postposition — में (in), पर (on), से (from / with), तक (until), को (to), ने (the doer-mark of perfective transitive sentences), or the genitive triple का / की / के (of). Step two: before that postposition, the noun takes its oblique form from the four-cell grid. English speakers must unlearn one habit here: the little word comes AFTER the noun, so घर में reads "house-in", not "in the house". Once the order is yours, the two-step engine runs the same way for every noun you own from lesson 2.1 — लड़का, लड़की, घर, किताब — because the census is host-blind: the same seven forms serve every noun in the language.' },
    { kind: 'figure', caption: 'The oblique grid: the four gender–number cells with each transform computed from the direct form — लड़का→लड़के, घर→घर, लड़के→लड़कों, घर→घरों, किताब→किताबों, लड़कियाँ→लड़कियों.', svg: hin2BFig1('The four cell oblique grid of Hindi showing masculine singular a to e, masculine plural to on, feminine singular unchanged and feminine plural iyaam to iyon, each with a before and after example in Devanagari and IAST') },
    { kind: 'heading', text: 'The Oblique Census: Four Cells, Computed' },
    { kind: 'para', text: 'The grid of four cells is the whole singular story, and it is kinder than it looks. Cell one, masculine singular: if the noun ends in ा (the -ā of लड़का, केला, बच्चा), the oblique swaps it for े — लड़का→लड़के (larkā→larke), केला→केले (kelā→kele). If it ends in anything else — घर (ghar), आदमी (ādmī), दिन (din) — the singular oblique leaves it unchanged. Cell three, feminine singular: always unchanged, whatever the ending — लड़की stays लड़की (larkī→larkī), किताब stays किताब (kitāb→kitāb), दादी stays दादी (dādī→dādī). So in the singular, the oblique is VISIBLE exactly once: on -ā masculines. Everywhere else the singular noun walks into the postpositional phrase looking exactly as it did in the dictionary. That invisibility is a gift — but it is also why learners forget the oblique exists until the plurals arrive.' },
    { kind: 'para', text: 'The plural cells make the oblique visible on every noun, no exceptions. Cell two, masculine plural: the direct plural of -ā masculines ends in े (लड़के, larke — the boys), and the oblique swaps that े for ों — लड़के→लड़कों (larke→larkoṃ), the nasalised ं riding on the ो. Masculines that pluralise otherwise — घर→घर (ghar→ghar, unchanged in the direct plural) — simply add ों: घर→घरों (ghar→gharoṃ). Cell four, feminine plural: the direct plural ends in याँ or एं — लड़कियाँ (larkiyāṃ), किताबें (kitābeṃ) — and the oblique converts both to ओं: लड़कियाँ→लड़कियों (larkiyāṃ→larkiyoṃ), किताबें→किताबों (kitābeṃ→kitāboṃ). Notice the economy: by the time you reach the oblique plural, Hindi has funnelled every noun of the language into a single nasalised -ों ending. The plural oblique is the great flattener of the system.' },
    { kind: 'derivation', title: 'Deriving लड़कियों (larkiyoṃ) from the dictionary form लड़कियाँ (larkiyāṃ)', statement: 'Run the feminine-plural oblique machine on लड़कियाँ (the girls) and verify the result inside a real postpositional phrase.', steps: [
      { label: 'Identify the cell', explanation: 'लड़कियाँ is feminine and plural — cell four of the grid, the ियाँ → ियों cell. The dictionary form ends in याँ (yāṃ) with the nasalised ँ riding on the ा.' },
      { label: 'Apply the swap', explanation: 'Replace the याँ ending with यों: the य survives, the ा+ँ pair yields to ो+ं. As a string operation: लड़कियाँ → replace याँ with यों → लड़कियों (larkiyāṃ → larkiyoṃ).' },
      { label: 'Cross-check on the other f-pl class', explanation: 'The किताबें (kitābeṃ) class runs the same funnel: एं (eṃ) → ओं (oṃ), giving किताबों (kitāboṃ). Both feminine plural classes land on the same -ों ending — the flattener at work.' },
      { label: 'Use it in a phrase', explanation: 'Place the result before a postposition: लड़कियों के स्कूल (larkiyoṃ ke skūl, "the girls\u2019 school") — the oblique form carries the genitive, never the direct लड़कियाँ.' },
      { label: 'Verify against the direct plural', explanation: 'The direct form लड़कियाँ never appears before a postposition. If your phrase shows याँ before में, से, को, तक or the genitives, the machine has not run.' },
    ], result: 'लड़कियाँ → लड़कियों (larkiyāṃ → larkiyoṃ): the ियाँ → ियों swap, the fourth cell\u2019s whole job, verified in लड़कियों के स्कूल.' },
    { kind: 'table', caption: 'Table 1 — The oblique census: four cells, the law of each, and a worked phrase before a postposition.', head: ['Cell', 'Direct → oblique', 'The law', 'Worked phrase', 'IAST + meaning'], rows: [
      ['m sg', 'लड़का → लड़के', 'ā → e; every other singular unchanged', 'लड़के से', 'larke se — from the boy'],
      ['m pl', 'लड़के → लड़कों; घर → घरों', 'e → oṃ; else + oṃ', 'घरों में', 'gharoṃ meṃ — in the houses'],
      ['f sg', 'किताब → किताब; लड़की → लड़की', 'unchanged', 'किताब पर', 'kitāb par — on the book'],
      ['f pl', 'लड़कियाँ → लड़कियों; किताबें → किताबों', 'iyāṃ → iyoṃ; eṃ → oṃ', 'किताबों से', 'kitāboṃ se — from the books'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'The direct-form trap — the commonest error in the chapter', text: 'The postposition pulls the oblique; writing the direct form before one is the classic learner error, and examiners mark it relentlessly. लड़का में, लड़का से, लड़कियाँ के लिए are all wrong: the grid must run first, giving लड़के में (larke meṃ), लड़के से (larke se), लड़कियों के लिए (larkiyoṃ ke lie). The trap is at its worst in the singular, where only the -ā masculines show any change — घर में is correct as written, so a learner who "fixed" every noun would break it. Run the census cell by cell: ask which cell, then apply that cell\u2019s law, and let the unchanged cells stay unchanged.' },
    { kind: 'para', text: 'Two honest footnotes belong in the census, and both are the kind examiners love. First, the postposition जैसा / जैसे (jaisā / jaise, "like") is the system\u2019s polite exception: it takes the direct form — लड़का जैसा (larkā jaisā, "like a boy") — a fossil of an older stage of the language that the census simply records and moves past. Second, the oblique is a STEM form, not a full case: it is the shape the noun wears whenever a postposition holds its hand, and the postposition does the actual case work. That division of labour is why Hindi needs only two noun forms (direct and oblique) where Latin needs six or more: the little words carry the load the endings used to. The pronouns of lesson 2.3 will show the same two-step machinery working harder, because pronouns have kept more of their old shapes.' },
    { kind: 'heading', text: 'The Wheel of Eight Jobs' },
    { kind: 'para', text: 'With the oblique grid computed, the census can count its forms and their jobs. There are seven postposition forms in the school register: ने (ne), को (ko), से (se), the genitive triple का / की / के (kā / kī / ke), में (meṃ), पर (par) and तक (tak). But the census counts EIGHT jobs, not seven, because one form works double: से is both the instrument ("with", "by" — कलम से लिखो, qalam se likho, "write with a pen") and the source ("from" — दिल्ली से, dillī se, "from Delhi"). Every other form carries one head job: ने marks the doer of a completed action, को marks the specific human object, the genitive triple marks the possessor, में locates in, पर locates on, तक runs to an endpoint. The wheel is the chapter\u2019s most reused reference diagram — pin it where you can see it, because every sentence you will ever parse runs through one of its spokes.' },
    { kind: 'figure', caption: 'The postpositional wheel: the 7 forms around the hub, each carrying its census job — with से doing double duty, the wheel totals 8 jobs.', svg: hin2BFig2('The postpositional wheel of Hindi showing the seven case forms ne, ko, se, kaa kii ke, mem, par and tak around a central hub, with the form se appearing twice to carry both the instrument job and the source job') },
    { kind: 'para', text: 'Take the spokes one by one. ने (ne) is the strangest and the most powerful: it marks the doer of an action that is both transitive and complete — the ergative mark, and it gets its own section below. को (ko) marks the specific human object: अध्यापक को पुकारो (adhyāpak ko pukāro, "call the teacher") — the को appears because the teacher is a particular, living, human target; a book being read needs no को. से (se) carries its two jobs with equal weight: instrument — the thing in the doer\u2019s hand (बस से जाओ, bas se jāo, "go by bus") — and source — the point something moves away from (बाज़ार से लौटे, bāzār se laute, "returned from the market"). The same tiny syllable, two completely different census jobs; context alone decides which spoke is lit.' },
    { kind: 'para', text: 'The locative spokes are the gentlest. में (meṃ) means "in" — घर में (ghar meṃ, in the house), दिल्ली में (dillī meṃ, in Delhi) — and it also frames time spans: सुबह में (subah meṃ, in the morning). पर (par) means "on" — मेज़ पर (mez par, on the table), दीवार पर (dīvār par, on the wall) — and it stretches to "at" for stations and stops: स्टेशन पर (steśan par, at the station). तक (tak) runs an axis to its endpoint — स्कूल तक (skūl tak, up to school), रात तक (rāt tak, until night) — and pairs with से to fence a range: दिल्ली से आगरा तक (dillī se āgrā tak, "from Delhi to Agra"). Three words, the whole geography of a sentence.' },
    { kind: 'para', text: 'को deserves its full job list now, because the census counts three. Job one is the specific-human accusative you met above — लड़के को बुलाओ (larke ko bulāo, "call the boy"). Job two is the dative-experiencer, and it is one of Hindi\u2019s signature structures: the feeler stands in the dative while the feeling is the subject — मुझे भूख है (mujhe bhūkh hai, literally "to-me hunger is", i.e. "I am hungry"), उसे ठंड लगती है (use thaṇḍ lagtī hai, "he feels cold"). In job two the pronouns arrive pre-fused — मुझे (mujhe) is मैं (maiṃ) already wearing को — and lesson 2.3 will hand you that full fusion register. Job three is the infinitive-purpose job: when the purpose of an action is named by an infinitive, को can mark that purpose phrase — समझने को समय लगा (samajhne ko samay lagā, "it took time to understand", literally "for-understanding took time"). Three jobs, one form: the wheel counts को\u2019s object job in its eight, and the other two live here in the prose because the census\u2019s counting principle counts head jobs per form with से\u2019s double entry made explicit.' },
    { kind: 'callout', tone: 'insight', title: 'Why a census beats a memorised list', text: 'Eight jobs, seven forms, one wheel — and the whole case system of a language with six hundred million speakers. Compare Latin or Russian, where every noun declines through six to twelve fused endings per number: Hindi paid for its simplicity by making the oblique shift do the invisible work and letting seven little words carry all the visible case meaning. The design lesson is worth naming: keep the noun simple, push the complexity into a small closed class of function words, and make those words\u2019 jobs enumerable. That is exactly the move a good programmer makes when they replace a combinatorial explosion of noun forms with a tiny interpreter — and it is why the census fits on one wheel while a Sanskrit declension table fills a page.' },
    { kind: 'example', title: 'Parse the full postpositional sentence: लड़के ने बाज़ार से रोटी खरीदी (larke ne bāzār se roṭī kharīdī)', steps: [
      'Split the sentence into its spine: लड़के + ने + बाज़ार + से + रोटी + खरीदी — doer, doer-mark, place, source-mark, thing, action.',
      'Run the oblique grid on the doer: the dictionary form is लड़का (larkā), m sg, cell one — ा → े gives लड़के (larke). The postposition ने pulled the oblique before any parsing began.',
      'Assign ने its wheel job: the perfective-doer mark. Its gate (three lit windows) will be checked in the next section — here the verb खरीदी (kharīdī, "bought") is a completed transitive action, so the lamp is lit.',
      'Take the source: बाज़ार (bāzār) is m sg ending in a consonant — cell one says unchanged — and से carries its source job: "from the market".',
      'Now, the object: रोटी (roṭī) is f sg — cell three, unchanged, and no को appears because bread is not a specific human.',
      'Check the verb echo: खरीदी ends in ी because the verb agrees with the f object रोटी, not with the m doer — the double-agreement surprise this lesson names.',
      'Hence: "The boy bought bread (roti) from the market" — and every one of the sentence\u2019s forms is a census item you can now name.',
    ], answer: 'लड़के (oblique m sg) + ने (perfective doer) + बाज़ार (unchanged m sg) + से (source) + रोटी (f object) + खरीदी (verb echoing f object): "the boy bought bread from the market".' },
    { kind: 'heading', text: 'The Genitive Cascade: का, के, की' },
    { kind: 'para', text: 'Possession ("of", the apostrophe-s of English) is carried by the genitive triple का / के / की (kā / ke / kī) — and here the census hides its sharpest trap, because the form is chosen by the WRONG noun if you are careless. The genitive agrees with the POSSESSED thing — the noun that follows it — never with the owner. लड़के का घर (larke kā ghar) is "the boy\u2019s house": the owner लड़का is masculine, but the possessed घर is also masculine singular, so का. Swap the possession and the form follows the new possessed noun: लड़के की किताब (larke kī kitāb) — the book किताब is feminine, so की, even though the owner is still the same boy. The census prices this as four cells with only three distinct forms: का for masculine singular possessions, के for masculine plural, की for feminine — both singular and plural. The feminine\u2019s की doubles up, exactly the way the adjective -ī of lesson 2.4 will double for its feminine cells; the overlap is a family trait.' },
    { kind: 'formula', name: 'The genitive cascade: 4 cells, 3 forms', latex: '\\text{kā} \\; (\\text{m sg}) \\qquad \\text{ke} \\; (\\text{m pl}) \\qquad \\text{kī} \\; (\\text{f sg} = \\text{f pl})', note: 'The possessed noun\u2019s gender and number pick the form: का (m sg), के (m pl), की (f sg and f pl together). Four agreement cells, three distinct forms — the feminine की covers two cells. The owner stands in the oblique before any of them.' },
    { kind: 'table', caption: 'Table 2 — The genitive cascade as a computed grid: the owner stays fixed (लड़के), the possessed noun rotates, and the form follows the possessed.', head: ['Possessed noun', 'Gender + number', 'Genitive form', 'Full phrase', 'IAST + meaning'], rows: [
      ['घर (ghar)', 'm sg', 'का', 'लड़के का घर', 'larke kā ghar — the boy\u2019s house'],
      ['कमरे (kamre)', 'm pl', 'के', 'लड़के के कमरे', 'larke ke kamre — the boy\u2019s rooms'],
      ['किताब (kitāb)', 'f sg', 'की', 'लड़के की किताब', 'larke kī kitāb — the boy\u2019s book'],
      ['किताबें (kitābeṃ)', 'f pl', 'की', 'लड़के की किताबें', 'larke kī kitābeṃ — the boy\u2019s books'],
    ] },
    { kind: 'para', text: 'Notice what Table 2 holds still: the owner. लड़का (larkā) stands oblique — लड़के (larke) — in every row, because the genitive itself is a postposition and pulls the oblique just like में or से do. The owner never changes the genitive form; the possessed thing changes it every time. Now chain the constructions, and the census reveals its most elegant law: in a chain of possessions, EVERY link is marked, each genitive agreeing with the next noun down the chain. लड़के की दादी की किताब (larke kī dādī kī kitāb) — "the boy\u2019s grandmother\u2019s book" — carries the genitive twice, की twice, because two links exist: लड़के → दादी and दादी → किताब. The first की agrees with दादी (feminine singular — grandmother), the second की agrees with किताब (feminine singular — book). Two feminine possessions, two की forms; a masculine noun mid-chain would demand its own का or के at that link. Hindi never lets a link go unmarked — unlike English, which writes "the boy\u2019s grandmother\u2019s book" with two apostrophes only because apostrophes are its link-marking habit too.' },
    { kind: 'figure', caption: 'The genitive chain: लड़के की दादी की किताब drawn link by link, each की tagged with the feminine singular possessed thing it agrees with — the owner oblique, every link marked.', svg: hin2BFig4('The genitive chain of Hindi showing larke ki daadi ki kitaab as three boxes connected by two kii links, each link tagged with the feminine possessed noun it agrees with, and the cascade census of kaa ke kii below') },
    { kind: 'callout', tone: 'theorem', title: 'The every-link law of the genitive chain', text: 'In any chain of possession, each link carries its own genitive form, and each genitive agrees with the noun immediately FOLLOWING it (the possessed), never with the owner behind it. For लड़के की दादी की किताब: link 1 लड़के की दादी (की because दादी is f sg), link 2 दादी की किताब (की because किताब is f sg) — 2× की in one chain. Corollary: the owner always stands oblique (लड़के, never लड़का) because the genitive is itself a postposition; and the form changes the moment the possessed noun changes gender or number, mid-chain as much as at the end.' },
    { kind: 'callout', tone: 'historical', title: 'From eight endings to seven little words', text: 'The word vibhakti is Sanskrit, and Sanskrit is where the story starts: Classical Sanskrit worked its case system with eight fused endings per noun — nominative, accusative, instrumental, dative, ablative, genitive, locative, vocative — sewn into the word itself. Over the thousand-year passage through the Middle Indo-Aryan tongues (Prakrit and Apabhraṃśa) those endings wore down, blurred together, and finally fell away; Hindi rebuilt the case work out of independent little words, many of them grown from old participles and nouns — the genitive का descends from a Sanskrit participle meaning "done, made", and से, को, में, पर, तक each condensed from older phrase-material. The Sanskrit name विभक्ति survived for the new system, but the machinery flipped from endings to postpositions — the same eight jobs, shipped in a smaller, analytic engine. What Hindi kept of the old world is the oblique stem, the fossil the postpositions still attach to.' },
    { kind: 'heading', text: 'The ने Windows: Three Lit of Five' },
    { kind: 'para', text: 'ने (ne) is the census\u2019s most examined form and the one that looks most alien to an English eye: it marks the DOER of an action — but only under two conditions at once. Condition one: the verb is transitive (something is done to something — eating, buying, reading, breaking). Condition two: the action is perfective — complete, finished, viewed as a whole. Both conditions are a gate, and the gate opens in exactly three tenses of the five-tense line: the simple past (लड़के ने रोटी खाई, larke ne roṭī khāī — the boy ate the roti), the perfect (लड़के ने रोटी खाई है — the boy has eaten the roti), and the pluperfect (लड़के ने रोटी खाई थी — the boy had eaten the roti). The present (खाता है, khātā hai) and the future (खाएगा, khāegā) are imperfective — the action ongoing or promised — and their windows stay dark: no ने, ever. Count them: three lit windows of five.' },
    { kind: 'figure', caption: 'The ने gate as a timeline: the pluperfect, simple past and perfect windows lit, the present and future windows dark — three of five, and the intransitive never passes the gate at all.', svg: hin2BFig3('The ne gate timeline of Hindi showing five tense windows from pluperfect to future with the three perfective transitive windows lit and the present and future windows dark, plus the intransitive sentence that never takes ne') },
    { kind: 'para', text: 'The gate\u2019s second key — transitivity — is where the census meets lesson 2.1 again. The sleeper of the classic counterexample, लड़का सोया (larkā soyā, "the boy slept"), sleeps intransitively: nothing is slept, no object exists, and no window in the timeline will ever light ने for the verb सोना (sonā, to sleep). Contrast लड़के ने रोटी खाई: the roti is eaten, the verb खाना (khānā, to eat) is transitive, the past is perfective — both keys turn, ने enters, and the doer लड़का stands oblique before it. Every verb you own has a transitivity you must know the way you know its gender: सोना sleep and जाना go never take ने; खाना eat, पीना drink, पढ़ना read, देखना see and खरीदना buy take ने whenever their window lights.' },
    { kind: 'para', text: 'And now the surprise the gate was hiding: when ने enters, the verb stops agreeing with the doer and agrees with the OBJECT instead. In लड़के ने रोटी खाई the doer is masculine (the boy), yet the verb carries the feminine ी — खाई (khāī) — because रोटी (roṭī) is feminine. Give the doer a masculine singular object and the verb shows its default masculine form: लड़के ने केला खाया (larke ne kelā khāyā — the boy ate a banana). Make the object plural and the verb follows: लड़कियों ने किताबें पढ़ीं (larkiyoṃ ne kitābeṃ paṛhīṃ — the girls read the books), the feminine-plural verb ं and all. This is the double-agreement surprise: two agreement engines in one sentence, the doer marked by ने (agreeing with nothing — ने itself never changes), the verb echoing the thing done. English has nothing like it; the census names it because exams test it constantly.' },
    { kind: 'callout', tone: 'warn', title: 'Two ने traps that cost marks', text: 'Trap one: ने in an imperfective window — लड़के ने रोटी खाता है is wrong twice over (present tense, and the verb now agrees with nothing); the present says लड़का रोटी खाता है, doer in the direct form, no ने anywhere. Trap two: ने with an intransitive — लड़के ने सोया fails the gate\u2019s transitivity key; the sleeper sleeps as लड़का सोया. The repair drill is the same for both traps: check the two keys in order (transitive? perfective?) before writing a single ने, and remember that ने never changes shape — if the verb looks wrong, fix the verb (it should echo the object), never the ने.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where the census is tested', text: 'The case census is standard-mark territory across the exam lane. CBSE Hindi (Course A/B, code 002/085) tests कारक (kārak, case) recognition and रिक्तस्थान (gap-fill) items that ask exactly for the right postposition and the right oblique form — choose between की and के after a given noun, or supply ने where the perfective transitive demands it. The CUET(UG) Hindi section\u2019s grammar and comprehension questions lean on the same machinery inside real passages, and the UPSC compulsory Hindi paper\u2019s प्रयोग (usage) section asks for sentences "as directed" — dative-experiencer frames like मुझे भूख है, genitive chains, and से-source phrases are stock items. Walk in owning three counts: 7 forms, 8 jobs, 3 lit ने-windows of 5 — and the four-cell oblique grid computed, not memorised.' },
    { kind: 'formula', name: 'The ने gate: both keys, or no entry', latex: '\\text{ne} \\iff \\text{transitive verb} \\land \\text{perfective tense}', note: 'ने enters exactly when a transitive verb stands in one of the three perfective windows (simple past खाया, perfect खाया है, pluperfect खाया था). Fail either key — intransitive लड़का सोया, or imperfective खाता है / खाएगा — and the doer stays direct, unmarked. When ने does enter, the verb echoes the object\u2019s gender and number: खाई (f), खाए (m pl).' },
    { kind: 'heading', text: 'The Census Complete: Reading With the Wheel' },
    { kind: 'para', text: 'The full census now fits on one card. Seven forms: ने, को, से, का/की/के, में, पर, तक. Eight jobs: perfective doer, specific-human object, instrument, source, possessor, in, on, until. Four oblique cells: m sg ा→े else unchanged, m pl े→ों else +ों, f sg unchanged, f pl ियाँ→ियों (एं→ों). One cascade: का m sg, के m pl, की f sg = f pl — chosen by the possessed, owner oblique, every chain link marked. One gate: ने only for transitive + perfective, three windows lit of five, verb echoing the object. Reading real Hindi now becomes a census walk: spot the postposition, run the cell, name the job, check the echo. The Parse-the-spine habit from the example above — doer, mark, place, mark, thing, action — is the same walk in sentence order.' },
    { kind: 'para', text: 'Where the census hands over: lesson 2.3 takes the pronouns, which run this same postpositional machinery but with fused, irregular shapes — मुझे, तुझे, उसे are मैं, तू, वह already wearing को, and इन्होंने, उन्होंने are the plural wearers of ने. Lesson 2.4 adds the adjective\u2019s agreement engine, whose का-cascade-style echoes will feel familiar — the genitive you learned here is the third agreement target the adjectives join. And when lesson 2.5 needs a standard for comparison (राम श्याम से लंबा है — taller THAN Shyam), it will borrow से from this wheel for one more job. The census is the chapter\u2019s load-bearing wall: every later lesson hangs a clause on it. Drill the four figures until the transforms fire before you finish reading the noun — that reflex, not memorised sentences, is what the exercises below are for.' },
    { kind: 'terms', items: [
      { term: 'vibhakti (विभक्ति)', def: 'The grammar\u2019s Sanskrit term for case — the marking of who does what to whom, where, from where and until when. In Hindi the work is done by postpositions plus the oblique shift.' },
      { term: 'postposition (परसर्ग, parasarga)', def: 'A small word placed AFTER the noun to mark its job — the mirror of an English preposition: घर में (ghar meṃ, "house-in"). The census counts 7 forms.' },
      { term: 'oblique (the marked form)', def: 'The shape a noun takes before most postpositions, from a four-cell grid: m sg ा→े (लड़का→लड़के), else unchanged in the singular; plural funnels every noun to a nasalised -ों (लड़कों, घरों, किताबों, लड़कियों).' },
      { term: 'ergative mark (ने, ne)', def: 'The form marking the doer of a transitive, perfective action — लड़के ने रोटी खाई. Never with intransitives (लड़का सोया) or imperfective tenses (खाता है, खाएगा). Never changes shape itself.' },
      { term: 'genitive cascade (का · के · की)', def: 'The possession triple agreeing with the POSSESSED noun: का (m sg), के (m pl), की (f sg = f pl). 4 cells, 3 distinct forms; the owner stands oblique; every link of a chain carries its own genitive.' },
      { term: 'dative experiencer', def: 'The को job where the feeler stands marked and the feeling is the subject: मुझे भूख है (mujhe bhūkh hai, "to-me hunger is"). Pronouns arrive pre-fused: मुझे = मैं + को.' },
      { term: 'instrument vs source (से, se)', def: 'से\u2019s two census jobs: the instrument — with/by, the thing in the doer\u2019s hand (कलम से, qalam se, "with a pen") — and the source — from, the point things move away from (दिल्ली से, dillī se, "from Delhi").' },
      { term: 'double agreement', def: 'The ने-sentence surprise: the verb abandons the doer and echoes the object\u2019s gender and number — लड़के ने रोटी खाई (f object → खाई), लड़कियों ने किताबें पढ़ीं (f-pl object → पढ़ीं).' },
      { term: 'kārak (कारक)', def: 'The school register\u2019s name for the case-jobs of the wheel — the exam term CBSE papers use. The eight jobs are the eight kāraks the classroom counts (with से\u2019s double entry and the vocative folded in differently by different books).' },
    ] },
    { kind: 'quiz', title: 'The Census Check', items: [
      {
        q: 'A postposition follows लड़का (larkā, the boy) in the singular. What is the noun\u2019s oblique form before it?',
        options: ['लड़का (unchanged — the singular never moves)', 'लड़के (larke)', 'लड़कों (larkoṃ)', 'लड़की (larkī)', 'लड़कियों (larkiyoṃ)'],
        answer: 1,
        explain: 'लड़का is masculine singular ending in ा — cell one of the grid, which swaps ा for े: लड़का → लड़के (larkā → larke). Option 1 is the direct-form trap: singular oblique IS visible on -ā masculines. Option 3 is the plural oblique (लड़कों), a different cell. Option 4 changes gender, option 5 changes gender and number — neither applies to the same noun.',
      },
      {
        q: 'In लड़के की किताब (larke kī kitāb, "the boy\u2019s book"), what decides that की is used rather than का or के?',
        options: ['the owner लड़का is masculine singular', 'the owner लड़का is plural', 'the owner ends in a consonant', 'the verb of the sentence is feminine', 'the possessed noun किताब is feminine'],
        answer: 4,
        explain: 'The genitive agrees with the POSSESSED thing — the noun that follows — never with the owner. किताब (kitāb) is feminine (one of lesson 2.1\u2019s loan keepers), so की, whether the book is one or many. Options 1-3 all point at the owner, which only supplies the oblique shape (लड़के); option 4 confuses the genitive with the ने-sentence verb echo.',
      },
      {
        q: 'How many of these five verb phrases open a ने window — खाता है (present), खाया (simple past), खाएगा (future), खाया था (pluperfect), सोया (past of सोना, to sleep)?',
        options: ['3', '1', '2', '4', '5'],
        answer: 2,
        explain: 'Exactly 2 — the third option. खाया (simple past) and खाया था (pluperfect) are transitive and perfective: both keys turn, the windows light. खाता है (present) and खाएगा (future) are imperfective: dark, no ने ever. सोया is past but intransitive — the sleeper does nothing to anything, so the transitivity key fails and ने never enters (लड़का सोया, unmarked). The census lists the counts unsorted on purpose: the classic wrong answer is 3, which wrongly lights the present window.',
      },
      {
        q: 'से is the census\u2019s only double-entry form. Which pair of jobs does it carry?',
        options: ['in + on', 'with/by (instrument) + from (source)', 'on + until', 'the doer-mark + the possessor', 'specific-human object + dative experiencer'],
        answer: 1,
        explain: 'से carries two jobs: the instrument — with/by, the thing in the doer\u2019s hand (कलम से लिखो, "write with a pen") — and the source — from, the point things move away from (दिल्ली से, "from Delhi"). That double entry is why 7 forms carry 8 jobs. Options 3 pairs two locatives that belong to पर and तक; option 4 mixes ने and का/के/की; option 5 lists को\u2019s jobs.',
      },
      {
        q: 'In the chain लड़के की दादी की किताब (larke kī dādī kī kitāb), why does की appear exactly twice?',
        options: ['it is a copying doubling — one की is a typo', 'की agrees with the masculine owner लड़का, twice over', 'one की is singular and the other is plural', 'both links are marked, and each की agrees with its feminine possessed noun — दादी, then किताब', 'की doubles because किताब is a plural noun'],
        answer: 3,
        explain: 'The every-link law: a chain of possessions marks each link with its own genitive, agreeing with the noun that follows it. Link 1: लड़के की दादी — दादी (grandmother) is feminine singular, so की. Link 2: दादी की किताब — किताब (book) is feminine singular, so की again. 2× की, both correctly feminine-singular. The rival options all mis-aim the agreement: at the owner (wrong — the possessed decides), at number (wrong — की covers f sg AND f pl), or at a typo (wrong — the chain is exactly as the census computes it).',
      },
    ] },
    { kind: 'exercises', title: 'The Census Drills', sets: [
      { level: 'L1', questions: [
        {
          q: 'Give the oblique form of घर (ghar, house) and लड़की (larkī, girl) in the singular, and build each into a phrase with में (in).',
          solution: [
            'Split the task by cell: घर is masculine singular ending in a consonant; लड़की is feminine singular.',
            'Take cell one\u2019s law: only the -ā ending moves (ा → े). घर has no ा — it passes unchanged.',
            'Take cell three\u2019s law: feminine singular never changes. लड़की stays लड़की.',
            'Now, build the phrases: घर में (ghar meṃ, in the house) and लड़की में (larkī meṃ, in the girl).',
            'Check the honest point: both obliques are invisible in the singular — the grid ran, and nothing shows.',
            'Hence the singular oblique is real even when it looks like nothing: the postposition, not the eye, proves it.',
          ],
          answer: 'घर में (ghar meṃ) and लड़की में (larkī meṃ) — both nouns pass through cell one / cell three unchanged.',
        },
        {
          q: 'Name the seven postposition forms of the census and give one phrase of meaning for each. How many jobs do they carry in total?',
          solution: [
            'List the forms the way the wheel hangs them: ने, को, से, का / की / के, में, पर, तक — count 7.',
            'Take the jobs one by one: ने marks the perfective doer; को marks the specific human object; से is with/by AND from.',
            'The genitive triple का / की / के marks the possessor; में locates in; पर locates on; तक runs to an endpoint.',
            'Now, the census arithmetic: 7 forms, but से carries two jobs — instrument and source — so 7 + 1 = 8 jobs.',
            'Hence the census\u2019s headline count: 7 forms, 8 jobs, one wheel.',
          ],
          answer: 'ने (perfective doer), को (marked object), से (with/by + from), का/की/के (possessor), में (in), पर (on), तक (until) — 7 forms, 8 jobs.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the oblique plural of घर (ghar, house) and of किताब (kitāb, book), naming the string operation each run performs.',
          solution: [
            'Split the two words by class: घर is masculine pluralising by no change; किताब is feminine pluralising with एं.',
            'Take घर\u2019s run: the m-pl oblique law swaps a direct े for ों, else appends ों — घर has no े, so घर + ों = घरों (gharoṃ).',
            'Now, किताब\u2019s run: the direct plural is किताबें (kitābeṃ); the f-pl law converts एं → ओं, giving किताबों (kitāboṃ).',
            'Check both inside phrases: घरों में (gharoṃ meṃ, in the houses) and किताबों से (kitāboṃ se, from the books).',
            'Notice the flattener: a masculine that adds and a feminine that swaps both land on the same nasalised -ों.',
            'Hence घरों and किताबों — two laws, one ending.',
          ],
          answer: 'घरों (gharoṃ — +ों) and किताबों (kitāboṃ — एं→ों); the plural oblique funnels every noun to -ों.',
          figures: [{ caption: 'The m sg oblique machine: ा → े while everything else passes unchanged — the cell-one law as a string operation.', svg: hin2BSol1('The masculine singular oblique machine showing larkaa becoming larke through the a to e rule while ghar passes through unchanged') }],
        },
        {
          q: 'Translate "the boy\u2019s book" into Hindi, marking the oblique step and naming what decides the genitive form.',
          solution: [
            'Split the possession into owner and possessed: लड़का (larkā) owns किताब (kitāb).',
            'Take the owner first: the genitive is a postposition, so the grid runs — लड़का is m sg ending in ा, giving लड़के (larke).',
            'Now, the possessed: किताब is feminine (a loan keeper from lesson 2.1), and the genitive agrees with the possessed — की.',
            'Assemble: लड़के की किताब (larke kī kitāb).',
            'Check by rotating the possessed: लड़के का घर (larke kā ghar) — same boy, masculine house, का. The owner never decided anything.',
            'Hence the translation, with the agreement engine named: लड़के की किताब.',
          ],
          answer: 'लड़के की किताब (larke kī kitāb) — owner लड़के (oblique), की because the possessed किताब is feminine.',
        },
        {
          q: 'In मुझे भूख है (mujhe bhūkh hai), name the को job at work and explain what the word मुझे is wearing.',
          solution: [
            'Split the sentence into feeler, feeling, verb: मुझे (to me) + भूख (hunger) + है (is).',
            'Take the structure: the FEELER stands marked while the feeling acts as the subject — this is को\u2019s dative-experiencer job.',
            'Now, the fusion: मुझे is not मैं + को written out; it is the pronoun मैं pre-fused with को into one irregular word.',
            'Check the contrast with को\u2019s other job: a specific human OBJECT takes the plain form — लड़के को बुलाओ (call the boy) — no feeling, just marking.',
            'Hence the reading "to-me hunger is" = "I am hungry", the dative-experiencer job, with मुझे wearing को invisibly.',
          ],
          answer: 'The dative-experiencer job of को; मुझे is मैं pre-fused with को — "to-me hunger is".',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'से stands in two sentences: लड़के से सुनो (larke se suno, "hear it from the boy") and कलम से लिखो (qalam se likho, "write with a pen"). Assign each of से\u2019s two census jobs and defend the split.',
          solution: [
            'Split the pair by the question each answers: sentence one answers "whom did it come from?", sentence two answers "what did you use?".',
            'Take sentence one: information moves away from the boy — the source job of से (from). The owner stands oblique: लड़के.',
            'Now, sentence two: the pen is the thing in the doer\u2019s hand — the instrument job of से (with / by). कलम needs no visible change (consonant-final m sg).',
            'Check the form: both sentences use the same tiny word से — this is the wheel\u2019s double entry, the reason 7 forms carry 8 jobs.',
            'Notice the test you can reuse: source phrases paraphrase "starting at", instrument phrases paraphrase "using" — one question settles the job.',
            'Hence लड़के से = source (from), कलम से = instrument (with) — one form, two jobs, cleanly assigned.',
          ],
          answer: 'लड़के से — source ("from the boy"); कलम से — instrument ("with a pen"): से\u2019s two census jobs.',
        },
        {
          q: 'Build the full oblique paradigm of लड़का (larkā) — singular and plural — and place each form in one census phrase.',
          solution: [
            'Split the paradigm into the two cells the word occupies: m sg (cell one) and m pl (cell two).',
            'Take the singular: direct लड़का → oblique swaps ा for े → लड़के (larke).',
            'Now, the plural: direct लड़के → oblique swaps े for ों → लड़कों (larkoṃ).',
            'Place each in a phrase: singular लड़के की किताब (larke kī kitāb, the boy\u2019s book); plural लड़कों की किताबें (larkoṃ kī kitābeṃ, the boys\u2019 books).',
            'Notice the overlap: the m-pl DIRECT form (लड़के) is spelled exactly like the m-sg OBLIQUE — context and the postposition decide which engine ran.',
            'Hence the paradigm: लड़का / लड़के (sg direct/oblique), लड़के / लड़कों (pl direct/oblique) — and both phrases carry their genitives agreeing with feminine possessed nouns.',
          ],
          answer: 'sg: लड़का → लड़के (लड़के की किताब); pl: लड़के → लड़कों (लड़कों की किताबें).',
        },
        {
          q: 'Translate "the girls\u2019 schools" into Hindi — the nouns are लड़कियाँ (larkiyāṃ) and स्कूल (skūl, masculine) — marking every census step.',
          solution: [
            'Split the possession: owner लड़कियाँ (f pl), possessed स्कूल (m, and plural because "schools").',
            'Take the owner: f-pl oblique law converts ियाँ → ियों — लड़कियाँ → लड़कियों (larkiyāṃ → larkiyoṃ).',
            'Now, the possessed: स्कूल as a plural masculine noun takes के — the second cell of the genitive cascade.',
            'Assemble: लड़कियों के स्कूल (larkiyoṃ ke skūl).',
            'Check the singular rotation: one school would take का — लड़कियों का स्कूल — proving again that the possessed, not the owner, picks the form.',
            'Hence the translation: लड़कियों के स्कूल — cell four feeding the owner, cell two of the cascade feeding the possessed.',
          ],
          answer: 'लड़कियों के स्कूल (larkiyoṃ ke skūl) — owner to लड़कियों (ियाँ→ियों), के because स्कूल is m pl.',
          figures: [{ caption: 'Picking का · के · की: the possessed noun decides, rotating घर → का, कमरे → के, किताब → की behind one fixed oblique owner.', svg: hin2BSol3('Picking the Hindi genitive form from the possessed noun: ghar takes kaa, kamre takes ke, kitaab takes kii, all after the oblique owner larke') }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Audit the ने gate on five sentences — for each, state whether ने enters, and repair the ones where it does: (a) लड़का सोया (b) लड़का रोटी खाता है (c) लड़का रोटी खाया (d) लड़का रोटी खाएगा (e) लड़का रोटी खा चुका था.',
          solution: [
            'Split the audit into the gate\u2019s two keys, checked in order: transitive verb? perfective tense?',
            'Take (a): सोना (to sleep) is intransitive — nothing is slept — so no window lights ने for it; the sentence stands as लड़का सोया.',
            'Take (b): the present खाता है is imperfective — window 4 is dark; the sentence stands as लड़का रोटी खाता है, doer direct.',
            'Now, (c): खाना is transitive and the simple past is perfective — both keys turn. ने enters: लड़के ने रोटी खाई, the doer oblique and the verb echoing the f object (खाई, not खाया).',
            'Take (d): the future खाएगा is imperfective — window 5 is dark; no ने.',
            'Now, (e): खा चुका था is the pluperfect — window 1 is lit, transitive verb — ने enters: लड़के ने रोटी खाई थी, with थी also echoing the f object.',
            'Hence the audit: (a), (b), (d) — no ने; (c) → लड़के ने रोटी खाई; (e) → लड़के ने रोटी खाई थी.',
          ],
          answer: '(a), (b), (d) — ने stays out (intransitive / present / future); (c) repairs to लड़के ने रोटी खाई and (e) to लड़के ने रोटी खाई थी.',
          figures: [{ caption: 'The ने gate audited twice: the intransitive sleeper stays dark in every window; the transitive past turns both keys and lights ने.', svg: hin2BSol2('The ne gate audited on two Hindi sentences: the intransitive larkaa soyaa stays unmarked while the transitive past larke ne rotii khaaii lights the ne lamp') }],
        },
        {
          q: 'Explain the double-agreement surprise in लड़के ने रोटी खाई (larke ne roṭī khāī) end to end, then predict the verb if the object were केले (kele, m pl, bananas).',
          solution: [
            'Split the sentence into its two agreement engines: the doer-mark ने and the verb\u2019s ending.',
            'Take the doer: लड़का is masculine, yet nothing in the sentence agrees with it — ने marks it and never changes shape.',
            'Now, the verb: खाई ends in ी (feminine), agreeing with रोटी (roṭī), the f sg object — the verb has switched allegiance to the object.',
            'Check the default: with a masculine singular object the verb shows its plain form — लड़के ने केला खाया (the boy ate a banana).',
            'Now, the prediction: object केले is m pl, so the verb takes the m-pl echo — खाए.',
            'Hence the full sentence: लड़के ने केले खाए (larke ne kele khāe) — same doer, same ने, verb flipped to the object\u2019s gender and number.',
          ],
          answer: 'Under ने the verb echoes the object: खाई for f sg रोटी; with m pl केले the sentence becomes लड़के ने केले खाए.',
        },
        {
          q: 'Count and tag the genitive links in लड़के की दादी की किताब (larke kī dādī kī kitāb), then rebuild the chain for "the girl\u2019s grandmother\u2019s book" with owner लड़की (larkī).',
          solution: [
            'Split the chain at its links: लड़के → दादी and दादी → किताब — two possessions, so two genitives must appear.',
            'Tag link 1: लड़के की दादी — the possessed दादी (dādī, grandmother) is feminine singular, so की.',
            'Tag link 2: दादी की किताब — the possessed किताब (kitāb) is feminine singular, so की again. Count: 2× की.',
            'Check the owner: लड़का stands oblique as लड़के because the genitive pulled it — the agreement never consults the owner.',
            'Now, rebuild with owner लड़की: f sg, cell three — the oblique is unchanged, so लड़की shows no visible move.',
            'Assemble: लड़की की दादी की किताब — still 2× की, both agreeing with the same feminine possessed nouns.',
            'Hence the chain law holds for every owner: the links are marked, and the possessed nouns run the show.',
          ],
          answer: '2 links, 2× की (each की agrees with its f sg possessed noun); the girl\u2019s version is लड़की की दादी की किताब — the owner\u2019s oblique is invisible.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'System-design essay: Hindi replaced Sanskrit\u2019s eight fused case endings with 7 postposition forms and a two-form noun. Argue why the trade is a gain, and name what the language had to pay for it.',
          solution: [
            'Split the comparison into counting load and rule load.',
            'Take the counting load: Sanskrit sews eight endings into every noun, per gender and number — a declension table per noun class. Hindi carries 7 forms total, host-blind: the same से serves every noun in the language.',
            'Now, the noun\u2019s own load: two shapes — direct and oblique — from a four-cell grid, versus a dozen fused endings.',
            'The gain named: the case system became ENUMERABLE. Seven forms, eight jobs, four cells — a census you can audit, teach and test.',
            'Now, the price, honestly: the postposition must sit attached after the noun, so word order and adjacency carry weight English does not feel; and the ने gate installs a second agreement engine — the verb abandoning the doer for the object — which the learner must master separately.',
            'The honest cost of invisibility too: the singular oblique shows on -ā masculines alone, so learners can drill years without seeing the engine run.',
            'Hence the verdict: the analytic trade converts a combinatorial ending system into a small enumerable interpreter — the gain is audit-ability, the prices are adjacency discipline and the double-agreement rule.',
          ],
          answer: 'The trade: 8 fused endings per noun → 7 host-blind forms + 4 oblique cells; the gain is an enumerable, teachable census; the prices are strict adjacency and the ने-sentence verb-echo engine.',
        },
        {
          q: 'A learner writes लड़का की किताब and लड़कों का किताबें. Diagnose both errors against the census and repair each phrase.',
          solution: [
            'Split the two errors by which engine failed: the oblique grid (the owner) or the genitive cascade (the possessed).',
            'Take error one: लड़का की किताब — the की is correct (किताब is feminine), but the owner stands DIRECT before a postposition; cell one must run: लड़का → लड़के.',
            'Repair one: लड़के की किताब (larke kī kitāb).',
            'Now, error two: लड़कों का किताबें — the owner is correct (लड़कों is the oblique plural, cell two), but the cascade read the wrong noun: का belongs to a masculine singular possessed, and किताबें is feminine plural.',
            'Repair two: लड़कों की किताबें (larkoṃ kī kitābeṃ) — की covers f sg AND f pl.',
            'Check the pattern: error one starved the owner of its oblique; error two fed the genitive the owner\u2019s gender — the two engines must never borrow each other\u2019s inputs.',
            'Hence the repairs, with the lesson: the grid feeds the OWNER, the cascade reads the POSSESSED — two engines, two inputs, one phrase.',
          ],
          answer: 'लड़के की किताब (the owner needed its oblique) and लड़कों की किताबें (की because किताबें is f pl) — grid for the owner, cascade for the possessed.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'New loanword census: ट्रेन (ṭren, train — feminine, consonant-final). Give its oblique singular, its oblique plural, and two genitive phrases (with ड्राइवर, driver, m sg, and सीटें, seats, f pl), defending each choice from the grid laws.',
          solution: [
            'Split the task: two oblique cells and two cascade picks, all computed from one new stem.',
            'Take the singular: ट्रेन is f sg — cell three says unchanged, so the oblique singular is ट्रेन: ट्रेन में (ṭren meṃ, in the train).',
            'Now, the plural: the direct plural is ट्रेनें (ṭreneṃ); cell four converts एं → ओं, giving ट्रेनों (ṭrenoṃ): ट्रेनों से (from the trains).',
            'Now, the cascade, pick one: the possessed ड्राइवर is m sg, so का — ट्रेन का ड्राइवर (ṭren kā drāivar, the train\u2019s driver). The owner never moved: consonant-final feminine.',
            'The cascade, pick two: the possessed सीटें is f pl, and की covers f pl as it covers f sg — ट्रेन की सीटें (ṭren kī sīṭeṃ, the train\u2019s seats).',
            'Check the loanword point: ट्रेन is a loan, but the census is host-blind — no new rules were invented, only cells applied.',
            'Hence the full census: ट्रेन (sg oblique), ट्रेनों (pl oblique), ट्रेन का ड्राइवर, ट्रेन की सीटें — four answers, zero exceptions.',
          ],
          answer: 'Obliques: ट्रेन (unchanged f sg), ट्रेनों (एं→ों); genitives: ट्रेन का ड्राइवर (m sg possessed) and ट्रेन की सीटें (f pl possessed) — the cascade reads the possessed, the grid runs host-blind.',
        },
        {
          q: 'Argue for or against: "का / के / की is really an adjective, not a postposition." Deploy the census facts — agreement with the possessed, the oblique owner, chain marking — and settle on the school register\u2019s answer.',
          solution: [
            'Split the motion into its adjective half and its postposition half.',
            'Take the adjective evidence: का / के / की inflects across four cells with three distinct forms — का (m sg), के (m pl), की (f sg = f pl) — the very grid the -ā adjective class of lesson 2.4 will run. Adjectives agree with the noun they colour; so does the genitive.',
            'Now, the postposition evidence: it FOLLOWS the noun (लड़के की, not की लड़के), it pulls the owner into the oblique exactly as में and से do, and it marks a RELATION (possession) rather than a property.',
            'Test the chain: a true adjective would not require every link of लड़के की दादी की किताब to be marked separately; the every-link law is case behaviour, not colour behaviour.',
            'Now, the synthesis: the school register files it as the संबंध कारक (sambandh kārak, the possessive case marker) — counted among the कारक with the other postpositions, while its inflection is described as adjectival.',
            'Hence the settled answer: का / के / की is the genitive POSTPOSITION with adjective-like agreement — position, case-work and chain law from the postposition; the 4-cell / 3-form grid from the adjective. Both halves are true; the register\u2019s label is the case one.',
          ],
          answer: 'का / के / की is the genitive postposition with adjectival agreement — postposition by position and case-work (oblique owner, every link marked), adjective by its 4-cell / 3-form grid; the school register files it as the संबंध कारक.',
        },
      ] },
    ] },
  ],
}

export const lessonHin203: Lesson = {
  id: 'hin-pronouns-register',
  number: '2.3',
  title: 'The Pronouns\u2019 Register',
  concepts: [
    'the 9-row × 4-case pronoun grid = 36 cells',
    'the four case forms: direct, को, ने, genitive',
    'the 3-tier politeness ladder: तू तुम आप',
    'the demonstrative axis: यह/ये near, वह/वे far',
    'the 7 interrogatives with exactly 2 inflecting',
    'the reflexive अपना pointing back to the subject',
    'fused and spaced case forms — the census, not computation',
  ],
  objectives: [
    'pull any of the 9 pronoun rows through its four case forms on sight, from direct to को to ने to genitive',
    'choose the right rung of the politeness ladder for a given relationship and make the verb echo the rung',
    'operate the demonstrative axis and the seven interrogatives, knowing exactly which two interrogatives inflect',
    'deploy the reflexive अपना correctly and dodge the classic register traps that cost marks',
  ],
  prerequisites: ['hin-vibhakti-census'],
  sources: ['hin-ch02-ground'],
  blocks: [
    { kind: 'para', text: 'Lesson 2.2 gave the nouns of Hindi their jobs; this lesson hands the same machinery to the words that stand in FOR nouns. A pronoun — सर्वनाम (sarvanām, literally "in place of a noun") — replaces a name: instead of राम जाता है you say वह जाता है (vah jātā hai, he goes). But Hindi\u2019s pronouns do something English barely hints at: they carry a whole social register inside them. English makes do with you for everyone — a toddler, a lover, a judge; Hindi refuses the blur. It offers three second-person pronouns — तू (tū), तुम (tum), आप (āp) — and the verb must change with each one, so the moment you open your mouth you declare how far you stand from your listener. This lesson runs the full census of that register: nine pronoun rows crossed with four case forms makes thirty-six cells; three politeness rungs with their verb echoes; one distance axis splitting यह (yah) from वह (vah); seven interrogatives of which exactly two bend their shape; and one reflexive, अपना (apnā), that points possession back at the subject. Learn the grid once, and every sentence about me, you, he, she, we and they becomes a lookup instead of a guess.' },
    { kind: 'callout', tone: 'definition', title: 'Sarvanām — the word that stands in a noun\u2019s place', text: 'सर्वनाम (sarvanām) is the Sanskrit-named class of pronouns: closed, small, and everywhere. Hindi\u2019s system splits into three families this lesson pins. The personal pronouns are organised by पुरुष (puruṣ, grammatical person): first person for the speaker\u2019s side (मैं maiṃ I, हम ham we), second person for the listener\u2019s side (तू tū, तुम tum, आप āp — three pronouns where English has one you), third person for the spoken-about side, where Hindi borrows its demonstratives (यह yah, वह vah, ये ye, वे ve). Alongside them live the प्रश्नवाचक सर्वनाम (praśnvācak sarvanām, interrogative pronouns — the seven question words) and the निजवाचक सर्वनाम (nijavācak sarvanām, reflexive pronoun — अपना apnā). Every one of these words inflects through the same case machinery lesson 2.2 taught for nouns — but the pronoun forms are fused fossils, so the grid must be learned as a census, row by row.' },
    { kind: 'heading', text: 'The 36-Cell Grid: Nine Rows, Four Cases' },
    { kind: 'para', text: 'The heart of the lesson is one big table. Nine pronoun rows — मैं (maiṃ, I), हम (ham, we), तू (tū, you-intimate), तुम (tum, you-familiar), आप (āp, you-formal), यह (yah, this-he-she near), वह (vah, that-he-she far), ये (ye, these near), वे (ve, those far) — crossed with four case columns. Column one is the direct form, the citation shape you look up in a dictionary. Column two is the को-form (the dative-accusative, "to/for it"), column three the ने-form (the ergative doer of the perfective windows from lesson 2.2), and column four the genitive ("my", "your", "his" — the possessive). Nine rows times four cases is thirty-six cells: 9 × 4 = 36. The census point is that these cells are NOT computed by rule the way noun obliques were in lesson 2.2. Nouns ran one tiny machine (-ā → -e, -e → -oṃ). Pronouns ran history: stems fused, eroded, and swapped, so मैं (maiṃ) builds its को-cell on an entirely different stem, मुझ- (mujh-), giving मुझे (mujhe). You learn the row; then you own it for life.' },
    { kind: 'figure', caption: 'The 36-cell pronoun grid: nine rows crossed with the four case forms, tier-coloured by person — the first two rows green for the speaker\u2019s side, the middle three amber for the listener\u2019s side, the last four teal for the pointed-at side. Every cell pairs its Devanagari form with an IAST reading.', svg: hin2CFig1('The thirty-six cell pronoun grid of Hindi showing nine rows maiṃ ham tū tum āp yah vah ye ve crossed with the direct form, the ko-form, the ne-form and the genitive, each cell in Devanagari with IAST underneath, colour-banded by person tier') },
    { kind: 'para', text: 'Walk row one with care, because it is the strangest. Direct: मैं (maiṃ, I) — मैं स्कूल जाता हूँ (maiṃ skūl jātā hūṃ, I go to school). को-cell: मुझे (mujhe, to me) — मुझे भूख है (mujhe bhūkh hai, literally "to-me hunger is", I am hungry), the dative-experiencer frame lesson 2.2 flagged. ने-cell: मैंने (maiṃne) — मैंने रोटी खाई (maiṃne roṭī khāī, I ate the bread), one fused word, lit only in the three perfective windows. Genitive: मेरा (merā, my) — मेरा घर (merā ghar, my house). Three different stems serve one row: maiṃ- for the direct and ने-cells, mujh- for the को-cell, mer- for the genitive. Now walk row two, हम (ham, we): हमें (hameṃ), हमने (hamne), हमारा (hamārā) — the plural row is tamer, ham- runs through three of the four cells. The remaining seven rows follow in the table below, and the same walk works on every one: read the row aloud, Devanagari then IAST, four cells in order — direct, को, ने, genitive.' },
    { kind: 'table', caption: 'Table 1 — The 36-cell census: nine pronoun rows × four case forms, tiered by person. This is the lesson\u2019s pinned heart: learn each row as a unit.', head: ['Tier', 'Direct', 'को-form (to/for)', 'ने-form (did)', 'Genitive (of)'], rows: [
      ['1st · speaker', 'मैं (maiṃ)', 'मुझे (mujhe)', 'मैंने (maiṃne)', 'मेरा (merā)'],
      ['1st · speaker, plural', 'हम (ham)', 'हमें (hameṃ)', 'हमने (hamne)', 'हमारा (hamārā)'],
      ['2nd · intimate', 'तू (tū)', 'तुझे (tujhe)', 'तूने (tūne)', 'तेरा (terā)'],
      ['2nd · familiar', 'तुम (tum)', 'तुम्हें (tumheṃ)', 'तुमने (tumne)', 'तुम्हारा (tumhārā)'],
      ['2nd · formal', 'आप (āp)', 'आप को (āp ko)', 'आपने (āpne)', 'आप का (āp kā)'],
      ['3rd · near, singular', 'यह (yah)', 'इसे (ise)', 'इसने (isne)', 'इस का (is kā)'],
      ['3rd · far, singular', 'वह (vah)', 'उसे (use)', 'उसने (usne)', 'उस का (us kā)'],
      ['3rd · near, plural', 'ये (ye)', 'इन्हें (inheṃ)', 'इन्होंने (inhoṃne)', 'इन का (in kā)'],
      ['3rd · far, plural', 'वे (ve)', 'उन्हें (unheṃ)', 'उन्होंने (unhoṃne)', 'उन का (un kā)'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Fusion traps: the spacing is part of the form', text: 'Three spacing traps live in the grid, and examiners mark all three. Trap one: the ने-forms are single fused words — मैंने, हमने, तूने, तुमने, आपने, इसने, उसने, इन्होंने, उन्होंने — never two words; writing मैं ने with a space is a spelling error, not a style choice. Trap two: the को-forms fuse everywhere EXCEPT the formal row — मुझे, हमें, तुझे, तुम्हें, इसे, उसे, इन्हें, उन्हें are single words, but आप keeps its dignity and its space: आप को (āp ko), never आपको in this register. Trap three: the genitives split four-against-five — the 1st and 2nd person rows fuse (मेरा, हमारा, तेरा, तुम्हारा) while the formal and demonstrative rows space (आप का, इस का, उस का, इन का, उन का). Learn the spacing as part of the cell: the census pins it, and fused print variants like आपका or इसका exist in older texts but the spaced register is the school standard.' },
    { kind: 'heading', text: 'The Politeness Ladder: तू, तुम, आप' },
    { kind: 'para', text: 'Rows three, four and five are the reason this lesson is called a register. Hindi addresses its listener through a three-rung ladder, and the rung you choose is a social act. The bottom rung तू (tū) is the intimate — for little brothers, lifelong friends, beloveds, children, deities in prayer, and, dangerously, for insult: it strips all distance away, and using it to a stranger reads as contempt. The middle rung तुम (tum) is the familiar — the default of friendship, classmates, cousins, colleagues of equal standing: warm but not presumptuous. The top rung आप (āp) is the formal — elders, teachers, officials, strangers, customers, anyone you honour: distance kept deliberately, respect shown grammatically. What makes this a ladder rather than a vocabulary list is that the VERB climbs with the pronoun. The same verb जाना (jānā, to go) appears as तू जाता है (tū jātā hai), तुम जाते हो (tum jāte ho), आप जाते हैं (āp jāte haiṃ) — three rungs, three different verb shapes. Pronoun and verb are a package: pick the rung, and the ending follows.' },
    { kind: 'figure', caption: 'The politeness ladder as a staircase: तू (tū) the intimate rung with जाता है, तुम (tum) the familiar rung with जाते हो, आप (āp) the formal rung with जाते हैं — each step labelled with the relationship it serves, and the feminine echo जाती riding the same three rungs.', svg: hin2CFig2('The three rung politeness ladder of Hindi showing tū intimate with jaataa hai, tum familiar with jaate ho and aap formal with jaate hain, each box naming the audience the rung serves, with the feminine jaatee echo band below') },
    { kind: 'table', caption: 'Table 2 — The ladder in operation: one verb, जाना (jānā, to go), declining through the three rungs with their masculine, feminine and audience readings.', head: ['Rung', 'Pronoun', 'With जाना — m speaker', 'Feminine echo', 'Address it to'], rows: [
      ['1 · intimate', 'तू (tū)', 'तू जाता है (tū jātā hai)', 'तू जाती है (tū jātī hai)', 'a child, a younger sibling, a lifelong friend, a deity'],
      ['2 · familiar', 'तुम (tum)', 'तुम जाते हो (tum jāte ho)', 'तुम जाती हो (tum jātī ho)', 'friends, classmates, cousins, equal-rank colleagues'],
      ['3 · formal', 'आप (āp)', 'आप जाते हैं (āp jāte haiṃ)', 'आप जाती हैं (āp jātī haiṃ)', 'elders, teachers, strangers, officials, customers'],
      ['plural addressee', 'आप लोग, आप सब (āp log, āp sab)', 'आप लोग जाते हैं (āp log jāte haiṃ)', 'आप लोग जाती हैं (āp log jātī haiṃ)', 'a group addressed formally — Hindi stacks a plural word after आप rather than inventing a fourth rung'],
    ] },
    { kind: 'derivation', title: 'Deriving the three stems of मैं (maiṃ) — why the grid is a census, not a computation', statement: 'Take the first-person singular row and show that its four cells are built on three different stems; this is the proof that pronoun forms are fused history and must be learned as pinned data.', steps: [
      { label: 'Take the direct form', formula: '\\text{maiṃ}', explanation: 'मैं (maiṃ, I) is the citation form — and the stem that the ergative builds on.' },
      { label: 'Fuse the ergative ने', formula: '\\text{maiṃ} + \\text{ne} \\to \\text{maiṃne}', explanation: 'मैं + ने → मैंने (maiṃne): one word, no space, lit only in the three perfective windows of lesson 2.2\u2019s gate.' },
      { label: 'Swap stems for the को-cell', formula: '\\text{mujh} + \\text{ko} \\to \\text{mujhe}', explanation: 'The को-form is suppletive: a different stem मुझ- (mujh-) fuses to a shortened ending, giving मुझे (mujhe). The long variant मुझको (mujhako) keeps the seam visible — मुझ + को.' },
      { label: 'Swap stems again for the genitive', formula: '\\text{mer} + \\bar{a} \\to \\text{merā}', explanation: 'मेरा (merā) is built on a third stem, मेर- (mer-); the genitive then agrees with the possessed noun — मेरा घर (merā ghar, my house), मेरी किताब (merī kitāb, my book) — exactly like the adjectives of lesson 2.1.' },
      { label: 'Count the stems', formula: '3 \\text{ stems} \\; \\text{maiṃ-} \\; | \\; \\text{mujh-} \\; | \\; \\text{mer-}', explanation: 'Three stems serving four cells: no single string operation computes the row, unlike the noun obliques of lesson 2.2. The row is history, pinned as data.' },
    ], result: 'मैं (maiṃ) carries three stems — maiṃ- for the direct and ने cells, mujh- for the को cell, mer- for the genitive — so the pronoun grid is learned as a census of fused forms, not derived as geometry.' },
    { kind: 'callout', tone: 'insight', title: 'Why the register lives in the pronouns', text: 'English once had this ladder too — thou to one, you to many — and then lost it, flattening every relationship into a single you. Hindi kept its ladder fully alive, and parked the social information exactly where a grammar keeps its most grammaticalised machinery: in the pronouns and their verb agreement. Notice the deep trick on the middle rung: तुम (tum) is semantically SINGULAR — one friend — but grammatically PLURAL: तुम जाते हो (tum jāte ho) takes the plural agreement, a fossil of the old plural-of-respect that also explains आप जाते हैं (āp jāte haiṃ). So the verb ending does not track how many people stand in front of you; it tracks how much distance you owe them. That is the register working: a social fact encoded as a grammatical one, visible in every sentence the language produces.' },
    { kind: 'para', text: 'The feminine echo runs through the same ladder. For a female subject the verb\u2019s gender slot switches: तू जाती है (tū jātī hai), तुम जाती हो (tum jātī ho), आप जाती हैं (āp jātī haiṃ) — the ladder endings stay put (है, हो, हैं), only the जाता/जाती stem flips. For mixed groups Hindi defaults to the masculine plural: तुम लोग जाते हो, आप सब जाते हैं. And when आप must address several honoured people at once, the language does not invent a fourth rung — it stacks a plural word after the pronoun: आप लोग (āp log), आप सब (āp sab), आप लोग जाते हैं (āp log jāte haiṃ). The same stacking trick serves the first person: हम लोग (ham log, we people) for emphatic we. One more register detail rewards attention: the ladder also projects into the third person. To speak ABOUT someone respectfully, Hindi reaches for the far plural — वे (ve) — even for one revered person: वे पढ़ाते हैं (ve paṛhāte haiṃ, he-she-respected teaches), the honorific plural that keeps gurus, grandparents and prime ministers grammatically at arm\u2019s length.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where the register is tested', text: 'The ladder and the grid are stock exam material across the lane. CBSE Hindi (Course A/B, codes 002/085) asks प्रयोग (prayog, usage) items — supply the correct सर्वनाम (pronoun) for a given relationship, or fill the verb echo: आप ___ जाते ___ (जाते हैं). रिक्तस्थान (gap-fill) items routinely test the fused forms: choose between मैंने and मैं, between तुम्हें and तुम को. The CUET(UG) Hindi section embeds the same machinery in reading comprehension — a passage that shifts from तुम to आप is signalling a relationship change the questions may ask about. The UPSC compulsory Hindi paper\u2019s प्रश्न उत्तर (question-answer) writing rewards correct आप-register throughout. Walk in owning three pinned counts: 9 rows, 4 cases, 36 cells; the 3-rung ladder with its verb echoes जाता है / जाते हो / जाते हैं; and the interrogative census 7 = 5 + 2 with कैसा and कितना the only two that inflect.' },
    { kind: 'heading', text: 'The Demonstrative Axis: यह/ये Near, वह/वे Far' },
    { kind: 'para', text: 'The last four rows of the grid run on one clean idea: distance. यह (yah) points at something NEAR the speaker — this, this one, he/she right here; वह (vah) points FAR — that, that one, he/she over there. Each halves into a singular and a plural: यह/ये (yah/ye, this/these), वह/वे (vah/ve, that/those). Two facts make these four words chapter-famous. First, they do double duty: Hindi has no separate third-person pronoun for he or she, so the demonstratives step in — वह लड़की है (vah larkī hai, she is a girl) uses the far word exactly as English uses she, and gender shows up only in the verb (जाता है vs जाती है), never in the pronoun. Second, their case cells are built on four oblique stems — is-/us-/in-/un- — which is why the को-forms are इसे (ise), उसे (use), इन्हें (inheṃ), उन्हें (unheṃ) and the genitives are इस का (is kā), उस का (us kā), इन का (in kā), उन का (un kā). The stems even leak into everyday phrases: इस किताब में (is kitāb meṃ, in this book) — the near-singular oblique stem is- standing before a postposition, exactly as a noun would.' },
    { kind: 'figure', caption: 'The demonstrative axis: one distance line with the near pole carrying यह (singular) and ये (plural), the far pole carrying वह and वे — each box listing its को-form, ने-form and genitive; the adverb cousins यहाँ (yahāṃ, here) and वहाँ (vahāṃ, there) ride the same axis.', svg: hin2CFig3('The demonstrative distance axis of Hindi showing the near pole with yah singular and ye plural and the far pole with vah and ve, each with its ise use inhe unhe case forms and is kaa us kaa in kaa un kaa genitives, with yahaan here and vahaan there below') },
    { kind: 'para', text: 'Put the axis to work on real sentences. Near singular: यह लड़का जाता है (yah larkā jātā hai, this boy goes). Far singular, feminine: वह लड़की जाती है (vah larkī jātī hai, that girl goes). Near plural: ये लड़के जाते हैं (ye larke jāte haiṃ, these boys go). Far plural: वे लड़कियाँ जाती हैं (ve larkiyāṃ jātī haiṃ, those girls go). Now watch the stems take over when the grammar demands: इसने क्या किया? (isne kyā kiyā, what did he-she-near do?); उसने कहा (usne kahā, he-she-far said); इन्होंने खोला (inhoṃne kholā, these people opened it); उन्होंने लिखा (unhoṃne likhā, those people wrote). The plural ने-forms carry the long -ों- syllable — इन्होंने, उन्होंने — a nasalised plural marker embedded inside the fused word. And the axis sprouts adverbs: यहाँ (yahāṃ, here) and वहाँ (vahāṃ, there) are the same distance idea pointed at places; इधर (idhar, hither) and उधर (udhar, thither) point at directions. One axis, one stem system, a whole family of pointing words.' },
    { kind: 'callout', tone: 'warn', title: 'The वह pair of traps: plurality and politeness', text: 'Trap one: वह (vah) does not mean "the" — it is the FAR singular demonstrative, and learners who translate it as a mere article miss its case forms (उसे, उसने, उस का) entirely. The plural is वे (ve), spelled with a single ए: वे जाते हैं (ve jāte haiṃ), not वो in this register. Trap two: spoken Hindi bends the axis politely — ये (ye) and वे (ve) are also used for ONE respected person (the shopkeeper saying ये क्या चाहिए? — "what would you like?", literally "do these want what?"), and respectful reference to an honoured elder uses वे with PLURAL agreement even though exactly one person is meant. So when you meet a plural verb with a single revered subject, do not "correct" it — that is the honorific plural doing its social work. But keep the written standard firm: singular यह/वह take singular verbs (यह जाता है), plural ये/वे take plural verbs (वे जाते हैं), and the ने-forms must match — इसने for the singular, इन्होंने for the plural; इन्होंने with a singular verb is a marked error.' },
    { kind: 'heading', text: 'The Interrogative Family: Seven Questions' },
    { kind: 'para', text: 'Hindi asks its questions with a closed family of seven interrogatives — the प्रश्नवाचक (praśnvācak) words — and the census pins their anatomy exactly: five never change, two do. The five invariants: कौन (kaun, who) for persons; क्या (kyā, what) for things and actions; कहाँ (kahāṃ, where) for place; कब (kab, when) for time; क्यों (kyoṃ, why) for reason. Whatever they ask about, their shape never wavers: कौन आया? (kaun āyā, who came?), कौन लड़कियाँ? (kaun larkiyāṃ, which girls?) — same कौन. The two inflecting members behave like adjectives. कैसा (kaisā, what like / how) asks about quality and must agree with the noun it probes: कैसा लड़का? (kaisā larkā, what kind of boy?), कैसी किताब? (kaisī kitāb, what kind of book?), कैसे लड़के? (kaise larke, what kind of boys?). कितना (kitnā, how much / how many) asks about quantity with the same three-way agreement: कितना पानी? (kitnā pānī, how much water?), कितनी किताबें? (kitnī kitābeṃ, how many books?), कितने लड़के? (kitne larke, how many boys?). Seven members, exactly two inflecting, three forms each: 7 = 5 + 2×3.' },
    { kind: 'figure', caption: 'The interrogative family board: the five invariant members — कौन, क्या, कहाँ, कब, क्यों — as plain chips, and the two inflecting members कैसा and कितना in amber cards, each with its three agreement forms labelled m sg, f sg and m pl.', svg: hin2CFig4('The seven interrogatives of Hindi as chips: kaun kyaa kahaan kab kyon fixed and invariant, kaisaa and kitnaa in amber cards each inflecting into three forms masculine singular feminine singular and masculine plural') },
    { kind: 'table', caption: 'Table 3 — The interrogative census: seven members, their jobs, and the exact inventory of forms for each.', head: ['Interrogative', 'IAST', 'It asks', 'Inflects?', 'Its forms'], rows: [
      ['कौन', 'kaun', 'who — persons only', 'no', 'कौन (fixed)'],
      ['क्या', 'kyā', 'what — things, actions', 'no', 'क्या (fixed)'],
      ['कहाँ', 'kahāṃ', 'where — place', 'no', 'कहाँ (fixed)'],
      ['कब', 'kab', 'when — time', 'no', 'कब (fixed)'],
      ['क्यों', 'kyoṃ', 'why — reason', 'no', 'क्यों (fixed)'],
      ['कैसा', 'kaisā', 'what like — quality', 'yes ×3', 'कैसा (m sg), कैसी (f sg), कैसे (m pl)'],
      ['कितना', 'kitnā', 'how much/many — quantity', 'yes ×3', 'कितना (m sg), कितनी (f sg), कितने (m pl)'],
    ] },
    { kind: 'para', text: 'Two habits of the family repay attention. First, interrogatives usually stay IN PLACE — in-situ — where the answer would stand: आप कहाँ जाते हैं? (āp kahāṃ jāte haiṃ, you where-go? = Where do you go?), तुम्हें क्या चाहिए? (tumheṃ kyā cāhie, to-you what is-wanted?). English wh-words march to the front of the sentence; Hindi leaves them sitting in the gap they probe, though क्या also has a second life as a yes-no marker at the front — क्या आप जाएँगे? (kyā āp jāeṃge, will you go?). Second, the inflecting pair leaks beyond questions: कैसी किताब! (kaisī kitāb, what a book!) is an exclamation, and कितना (kitnā) doubles as "so much" in यह कितना बड़ा है! (yah kitnā baṛā hai, how big this is!). The census stays the same — the forms are pinned — but the pragmatics stretch. And note what the family does NOT do: no member ever takes a postposition\u2019s case the way a noun does without help; किस (kis) and किसे (kise), the oblique forms of कौन and क्या, exist for prepositional duty — किसके लिए? (kiske lie, for whom?) — a bonus the census counts outside the 36-cell grid.' },
    { kind: 'formula', name: 'The interrogative census: 7 = 5 + 2 × 3', latex: '7 = 5 \\text{ invariant} + 2 \\text{ inflecting} \\times 3 \\text{ forms}', note: 'कौन, क्या, कहाँ, कब, क्यों never change shape. कैसा (कैसी, कैसे) and कितना (कितनी, कितने) each carry exactly three forms, agreeing with the noun they ask about like the -ā adjectives of lesson 2.4.' },
    { kind: 'callout', tone: 'definition', title: 'Interrogative pronoun, defined', text: 'A प्रश्नवाचक सर्वनाम (praśnvācak sarvanām, interrogative pronoun) is a word that stands in the answer-slot of a question, the way सर्वनाम stands in a noun\u2019s slot. Hindi\u2019s family is the pinned seven: कौन (kaun, who), क्या (kyā, what), कहाँ (kahāṃ, where), कब (kab, when), क्यों (kyoṃ, why), कैसा (kaisā, what like), कितना (kitnā, how much). The census law: exactly two of the seven — कैसा and कितना — inflect, each through three forms (m sg, f sg, m pl) that agree with the asked-about noun; the other five are invariant function words. In-situ law: the interrogative normally occupies the position the answer will occupy, unlike the fronted wh-words of English.' },
    { kind: 'heading', text: 'The Reflexive: अपना Points Back' },
    { kind: 'para', text: 'One pronoun remains, and it is the subtlest: अपना (apnā). It is a possessive that can only point BACKWARD at the subject of its own clause. राम अपनी किताब पढ़ता है (Rām apnī kitāb paṛhtā hai) — Rām reads his OWN book: the owner of the book is Rām, the subject, so the reflexive is obligatory. Say राम उसकी किताब पढ़ता है (Rām uskī kitāb paṛhtā hai) instead and the meaning shifts: Rām reads HIS book — somebody else\u2019s, some third male person\u2019s. The choice between अपना and the plain genitives (मेरा, तेरा, उसका…) is therefore a meaning choice, not style. The reflexive inflects through exactly three forms like an adjective: अपना (apnā) before masculine singular nouns (अपना घर apnā ghar, one\u2019s own house), अपनी (apnī) before feminine nouns and all plurals-of-feminine (अपनी किताब apnī kitāb, one\u2019s own book), and अपने (apne) before masculine plural nouns — and, crucially, before EVERY noun when the following word is a postposition, because then the noun takes the oblique: अपने भाई को (apne bhāī ko, to one\u2019s own brother), अपने घर में (apne ghar meṃ, in one\u2019s own house). The reflexive works for every person — मैं अपनी किताब पढ़ता हूँ (I read my own book), हम अपने घर जाते हैं (we go to our own house) — it is not tied to third person.' },
    { kind: 'callout', tone: 'warn', title: 'The अपना trap: check the subject, then the possessed', text: 'The classic error is using अपना where the possessor is NOT the subject. In सीता ने मेरी किताब पढ़ी (Sītā ne merī kitāb paṛhī, Sītā read MY book) the subject is Sītā but the possessor is I — so अपनी is forbidden; सीता ने अपनी किताब पढ़ी would mean Sītā read her OWN book. The repair is a two-question audit: first, who is the subject of this clause? second, is that same subject the possessor? Only two yeses license अपना. Two refinements finish the job: अपने आप (apne āp) means "oneself" — वह अपने आप आया (vah apne āp āyā, he came by himself); and reduplicated अपना-अपना (apnā-apnā) is distributive, "each their own" — बच्चे अपनी-अपनी किताब पढ़ते हैं (the children each read their own book). And never confuse the reflexive with the honorific आप: आपने (āpne, you-formal did) is the FUSED ने-form of आप, while अपने (apne) is the reflexive — same spelling family, different words; context and the verb window decide.' },
    { kind: 'example', title: 'Parse the full pronoun sentence: मैंने अपनी किताब वहाँ रखी (maiṃne apnī kitāb vahāṃ rakhī)', steps: [
      'Split the sentence into its five words: मैंने · अपनी · किताब · वहाँ · रखी — one fused pronoun form, one reflexive, one noun, one demonstrative adverb, one verb.',
      'Take मैंने (maiṃne): the fused ने-form of row 1. The ergative marker ने announces a perfective transitive window from lesson 2.2 — the action is completed: I DID put.',
      'Now, अपनी (apnī): the reflexive genitive in its feminine singular form. Its possessor is the subject मैं itself — "my own". A different possessor would force मेरी (merī) or उसकी (uskī).',
      'Check the agreement: किताब (kitāb) is feminine singular, so the reflexive must take the feminine अपनी — अपना would be wrong, अपने too.',
      'So वहाँ (vahāṃ): the FAR demonstrative adverb "there" — the axis of the demonstrative section turned into a place word, cousin of वह (vah); its near partner is यहाँ (yahāṃ, here), cousin of यह.',
      'Hence रखी (rakhī): the verb echoes the feminine object किताब — the double-agreement rule of lesson 2.2 — and the whole sentence reads: "I put my own book there."',
    ], answer: 'मैंने अपनी किताब वहाँ रखी (maiṃne apnī kitāb vahāṃ rakhī) — "I put my own book there": fused ergative मैंने, reflexive genitive अपनी agreeing with the feminine किताब, far adverb वहाँ, feminine verb echo रखी.' },
    { kind: 'formula', name: 'The 36-cell census: 9 × 4 = 36', latex: '9 \\text{ rows} \\times 4 \\text{ cases} = 36 \\text{ cells}', note: 'Nine pronoun rows (मैं, हम, तू, तुम, आप, यह, वह, ये, वे) crossed with four case columns (direct, को-form, ने-form, genitive). Each cell is a pinned fused form — the census is memorised as rows, not computed by string operations.' },
    { kind: 'formula', name: 'The ladder order: intimacy falls, formality rises', latex: '\\text{tū} \\lt \\text{tum} \\lt \\text{āp}', note: 'तू (tū) the intimate rung — जाता है; तुम (tum) the familiar rung — जाते हो; आप (āp) the formal rung — जाते हैं. The verb ending tracks the rung, not the head-count: one friend, plural ending (तुम जाते हो).' },
    { kind: 'callout', tone: 'historical', title: 'Where the pronouns came from', text: 'Every row of the grid is a fossil. मैं (maiṃ) descends from Sanskrit अहम् (aham), eroded through the Middle Indo-Aryan Prakrits until only maiṃ stood. तू (tū) is Sanskrit त्वम् (tvam) almost untouched; तुम (tum) is reworked through Middle Indo-Aryan from the old plural-of-respect, which is why तुम still takes plural agreement when it means one friend. आप (āp) grew from the Sanskrit word for self, आत्मन् (ātman): the respectful phrase "yourself" was reanalysed — metanalysis — into a pronoun, so Hindi\u2019s politest "you" literally began as "the self". The is-/us-/in-/un- stems behind इसे (ise) and उन्हें (unheṃ) condense from older demonstrative phrases, and अपना (apnā) is Sanskrit स्व (sva, self) reborn through Prakrit appaṇa. The grid looks arbitrary because it is old: thirty-six cells of sound change, each pinned by the census so you never have to re-derive a millennium.' },
    { kind: 'terms', items: [
      { term: 'सर्वनाम (sarvanām)', def: 'Pronoun — literally "in place of a noun". Hindi\u2019s closed set of stand-in words: the nine personal rows of the 36-cell grid, plus the interrogative family and the reflexive अपना.' },
      { term: 'पुरुष (puruṣ)', def: 'Grammatical person — the three tiers of the grid: first person the speaker (मैं, हम), second person the listener (तू, तुम, आप), third person the spoken-about (यह, वह, ये, वे).' },
      { term: 'वचन (vacana)', def: 'Number, singular vs plural. The demonstrative rows mark it inside the pronoun itself (यह→ये, वह→वे), and every verb echo down the ladder marks it again.' },
      { term: 'आदरसूचक बहुवचन (ādarsūcak bahuvacana)', def: 'The honorific plural — a plural pronoun or verb used for ONE respected person: वे (ve) for a revered elder, आप for any single stranger. Respect outranks arithmetic.' },
      { term: 'निजवाचक सर्वनाम (nijavācak sarvanām)', def: 'The reflexive pronoun: अपना (apnā), inflecting अपनी and अपने, which points possession back to the subject of its own clause — obligatory when possessor and subject coincide.' },
      { term: 'प्रश्नवाचक सर्वनाम (praśnvācak sarvanām)', def: 'The interrogative pronoun family — the seven question words कौन, क्या, कहाँ, कब, क्यों, कैसा, कितना; five invariant, two inflecting.' },
      { term: 'द्योतक सर्वनाम (dyotak sarvanām)', def: 'The demonstrative pronoun: यह/ये (this/these) near the speaker, वह/वे (that/those) far — the same words that serve as Hindi\u2019s third-person pronouns, built on the is-/us-/in-/un- stems.' },
      { term: 'suppletion', def: 'Case forms built on entirely different stems rather than computed endings — मैं runs on maiṃ-, mujh- and mer-. Pronoun paradigms in the world\u2019s languages are suppletion magnets; Hindi\u2019s first-person row is a textbook case.' },
      { term: 'T–V distinction', def: 'Linguists\u2019 name for the politeness ladder, from Latin tu and vos. Hindi runs THREE rungs — तू, तुम, आप — so its ladder is richer than the classic two-step T–V pair, and every rung changes the verb.' },
      { term: 'in-situ question', def: 'The Hindi habit of leaving the interrogative where the answer will stand — आप कहाँ जाते हैं? — instead of fronting it like English wh-words; क्या alone doubles as a sentence-initial yes-no marker.' },
    ] },
    { kind: 'para', text: 'Read back through the register and the pattern is one idea thick: Hindi packed its social geometry into one small table. Nine rows for who is speaking, listening, pointed at. Four cases so the rows survive every job a noun could take — the direct form for citation, the को-form for receiving, the ने-form for doing in the perfective windows, the genitive for owning. Three rungs so the verb itself signals respect. One axis so distance survives even where names are missing. Seven questions with exactly two that bend. One reflexive that ties possession to the subject. When you next read a Hindi sentence, run the lookup: मैंने tells you the window is perfective before the verb appears; उन्होंने tells you the doers are plural and far; आपने tells you the speaker is honouring the doer; अपनी tells you the owner and the subject are the same person. Thirty-six cells, and the whole social world of the sentence falls out of them.' },
    { kind: 'quiz', title: 'The Register Check', items: [
      {
        q: 'मैंने रोटी खाई (maiṃne roṭī khāī, "I ate the bread") opens with मैंने. What exactly is मैंने?',
        options: ['the polite form of मैं, reserved for elders', 'two separate words — मैं and ने — joined by a space', 'the fused ने-form: मैं and the ergative ने welded into a single word', 'the को-form of मैं — the dative experiencer, as in मुझे भूख है', 'the plural of मैं, used when several speakers act together'],
        answer: 2,
        explain: 'मैंने (maiṃne) is one fused word — the ने-cell of row 1, which lights only in the three perfective transitive windows of lesson 2.2\u2019s gate; spacing it as मैं ने is a spelling error (option 2\u2019s trap). Option 1 confuses register with case: politeness changes the pronoun row (आप), never the ने-form. Option 4 describes मुझे (mujhe), the को-cell — the dative-experiencer form. Option 5 names the wrong row: the plural of मैं is हम (ham), whose ने-form is हमने.',
      },
      {
        q: 'You must ask your school headmaster where he is going, politely. Which rung of the ladder — with its verb — is correct?',
        options: ['आप — आप कहाँ जाते हैं? (āp kahāṃ jāte haiṃ?)', 'तू — तू कहाँ जाता है? (tū kahāṃ jātā hai?)', 'तुम — तुम कहाँ जाता है? (tum kahāṃ jātā hai?)', 'यह — यह कहाँ जाता है? (yah kahāṃ jātā hai?)', 'वे — वे कहाँ जाती हैं? (ve kahāṃ jātī haiṃ?)'],
        answer: 0,
        explain: 'The headmaster sits at the top rung: आप (āp), and the verb must climb with it — जाते हैं (jāte haiṃ), the formal plural echo. Option 3\u2019s तुम would be familiar-insolent to a headmaster, and its verb is wrong twice: तुम takes जाते हो. Option 2\u2019s तू is intimate — to a stranger it reads as contempt. Options 4 and 5 reach for the demonstratives, which point at people, not address them — you cannot ask the headmaster questions by calling him यह or वे to his face.',
      },
      {
        q: 'How many of Hindi\u2019s seven interrogatives inflect for gender and number — and which are they?',
        options: ['all seven — every question word bends like an adjective', 'none — interrogatives are fixed function words forever', 'one — कौन (kaun), which changes before postpositions', 'two — कैसा (kaisā) and कितना (kitnā), each in exactly three forms', 'five — all of them except क्या (kyā) and कब (kab)'],
        answer: 3,
        explain: 'The census pins it: 7 = 5 invariant + 2 inflecting. कौन, क्या, कहाँ, कब and क्यों never change shape, whatever they ask about. कैसा inflects कैसा/कैसी/कैसे (kaisā/kaisī/kaise) and कितना inflects कितना/कितनी/कितने (kitnā/kitnī/kitne), each agreeing with the noun it probes — कैसी किताब? (kaisī kitāb?), कितने लड़के? (kitne larke?). Option 3\u2019s कौन does have oblique forms (किस, किसे) for postpositional duty, but the census counts those outside the three-form agreement system, so कौन is not an inflecting member of the pinned family.',
      },
      {
        q: 'राम अपनी किताब पढ़ता है (Rām apnī kitāb paṛhtā hai). Why अपनी here rather than उसकी (uskī, "his")?',
        options: ['किताब is plural, so the possessive must take its plural shape', 'उसकी is reserved for female owners in the far plural', 'the possessor is the subject of the same clause — अपना points back to राम', 'अपना is the respectful form used about honoured elders', 'there is no real difference — the two are interchangeable'],
        answer: 2,
        explain: 'अपना (apnā) is the reflexive: it is licensed exactly when the possessor IS the subject of its clause — Rām is both reader and owner, so अपना is obligatory and उसकी would point at some OTHER male person. The form is अपनी (apnī), not अपना, because the reflexive agrees with the possessed noun — किताब is feminine singular (option 1 misreads plurality; किताब is singular). Option 4 confuses the reflexive with the honorific आप/वे register. Option 5 is the deadliest belief: the pair changes the MEANING of the sentence — राम उसकी किताब पढ़ता है means Rām reads someone else\u2019s book.',
      },
      {
        q: 'In the 36-cell grid, which row owns the forms इन्हें (inheṃ), इन्होंने (inhoṃne) and इन का (in kā)?',
        options: ['row 1 — मैं (maiṃ), first person singular', 'row 4 — तुम (tum), the familiar second person', 'row 6 — यह (yah), the near singular demonstrative', 'row 7 — वह (vah), the far singular demonstrative', 'row 8 — ये (ye), the near plural demonstrative'],
        answer: 4,
        explain: 'The near plural row ये (ye) runs on the इन-/in- stem: को-form इन्हें (inheṃ), ने-form इन्होंने (inhoṃne) with its nasalised plural syllable, genitive इन का (in kā). Option 3\u2019s row runs on is- (इसे, इसने, इस का) and option 4\u2019s on us- (उसे, उसने, उस का); the far PLURAL row 9 वे (ve) is the twin that would be wrong here — it runs on un- (उन्हें, उन्होंने, उन का). Options 1 and 2 name rows whose को- and ने-forms fuse with no stem swap (मुझे, तुमने) and whose genitives are the fused possessives मेरा and तुम्हारा.',
      },
    ] },
    { kind: 'exercises', title: 'The Register Drills', sets: [
      { level: 'L1', questions: [
        {
          q: 'Recite row 1 of the 36-cell grid: give all four case forms of मैं (maiṃ) in census order, and gloss each one in English.',
          solution: [
            'Split the row into its four census cells: direct, को-form, ने-form, genitive.',
            'Take the direct cell: मैं (maiṃ, I) — the citation form, used as the subject in non-perfective sentences.',
            'Now, the को-cell: मुझे (mujhe, to me) — the dative-accusative, as in मुझे भूख है (I am hungry).',
            'Check the ने-cell: मैंने (maiṃne, I-did) — one fused word, lit only in the perfective windows.',
            'Hence the genitive: मेरा (merā, my) — which then agrees with the possessed noun: मेरा घर, मेरी किताब.',
          ],
          answer: 'मैं (maiṃ, I) · मुझे (mujhe, to me) · मैंने (maiṃne, I-did) · मेरा (merā, my) — the four cells of row 1 in census order.',
        },
        {
          q: 'Sort these four pronouns into the three person tiers of the grid: यह (yah), हम (ham), आप (āp), मैं (maiṃ). Name the tier each belongs to and say what the tier means.',
          solution: [
            'Split the four words by who they refer to: the speaker, the listener, the pointed-at.',
            'Take मैं (maiṃ) and हम (ham): both sit on the speaker\u2019s side — the FIRST person tier (singular and plural).',
            'Now, आप (āp): it addresses the listener — the SECOND person tier, on its formal rung.',
            'Check यह (yah): it points at someone neither speaking nor listening — the THIRD person tier, near pole, singular.',
            'Hence the sort: first person = मैं, हम; second person = आप; third person = यह — the same three tiers that colour the grid figure.',
          ],
          answer: 'मैं and हम — first person (the speaker\u2019s side); आप — second person, formal rung (the listener); यह — third person, near singular (the pointed-at).',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Three relationships, three rungs: you address (a) the school headmaster, (b) a classmate, (c) a little brother. Pick the correct pronoun AND the correct verb form of जाना (jānā, to go) for each, and name the rung.',
          solution: [
            'Split the three situations by social distance: far and honoured, equal and warm, near and intimate.',
            'Take the headmaster: maximum distance owed — the formal rung आप (āp), and the verb climbs with it: आप जाते हैं (āp jāte haiṃ).',
            'Now, the classmate: equal footing, warmth without presumption — the familiar rung तुम (tum), which takes plural agreement even for one friend: तुम जाते हो (tum jāte ho).',
            'Check the little brother: family intimacy — the intimate rung तू (tū) with singular agreement: तू जाता है (tū jātā hai).',
            'Notice the pattern: the verb ending tracks the rung, not the head-count — one headmaster, one brother, yet आप and तुम both take plural-shaped verbs.',
            'Hence: आप जाते हैं (formal), तुम जाते हो (familiar), तू जाता है (intimate) — the ladder in one drill.',
          ],
          answer: '(a) आप जाते हैं (āp jāte haiṃ) — formal; (b) तुम जाते हो (tum jāte ho) — familiar; (c) तू जाता है (tū jātā hai) — intimate.',
          figures: [{ caption: 'The rung-picker: three situations mapped to the three ladder rungs, each with its verb echo.', svg: hin2CSol1('The rung picker solution figure mapping the headmaster to aap jaate hain formal, a classmate to tum jaate ho familiar and a little brother to too jaataa hai intimate') }],
        },
        {
          q: 'Fill the को-form blanks with the correct fused pronoun: (a) मुझे नहीं, ___ ठंड लग रही है — my sister is feeling cold, not me. (b) ___ यह गाना पसंद है — we like this song. (c) तुम्हें नहीं, ___ पुकारा गया — not you (familiar), YOU (intimate) were called.',
          solution: [
            'Split each sentence around the contrast: the blank stands opposite a named pronoun, so it must be a DIFFERENT row of the grid.',
            'Take (a): the contrast is with मुझे (mujhe, to me); the sister is a female third person, singular, far-or-neutral — the वह row: उसे (use). उसे ठंड लग रही है.',
            'Now, (b): the experiencer is WE — the first person plural row; its को-cell is fused: हमें (hameṃ). हमें यह गाना पसंद है.',
            'Check (c): the contrast is with तुम्हें (tumheṃ, to you-familiar), so the blank needs the intimate rung: तुझे (tujhe). तुझे पुकारा गया.',
            'Notice all three blanks are fused single words — the को-cells of rows 1, 2, 3, 4, 6, 7, 8, 9 fuse; only आप keeps its space (आप को).',
            'Hence: (a) उसे, (b) हमें, (c) तुझे — three rows, three fused को-forms.',
          ],
          answer: '(a) उसे (use); (b) हमें (hameṃ); (c) तुझे (tujhe) — all fused को-forms of the far-singular, first-plural and intimate rows.',
        },
        {
          q: 'Sort the four demonstratives by distance and number, then attach the right noun phrase to each: लड़का (larkā, boy), लड़कियाँ (larkiyāṃ, girls), लड़के (larke, boys), लड़की (larkī, girl). Build one sentence per demonstrative.',
          solution: [
            'Split the axis first: यह (yah) and ये (ye) are NEAR; वह (vah) and वे (ve) are FAR.',
            'Take the singular members: यह (near sg) and वह (far sg) — these pair with singular noun phrases.',
            'Now, the plurals: ये (near pl) and वे (far pl) — these pair with plural noun phrases.',
            'Assign gender by the verb echo, not the pronoun: the demonstrative itself never shows gender — the verb does (जाता vs जाती).',
            'Build the four sentences: यह लड़का जाता है (this boy goes); यह लड़की जाती है (this girl goes); ये लड़के जाते हैं (these boys go); वे लड़कियाँ जाती हैं (those girls go).',
            'Hence the axis: near यह/ये, far वह/वे; singular यह/वह, plural ये/वे — and the gender lives in the verb.',
          ],
          answer: 'यह लड़का जाता है · यह लड़की जाती है · ये लड़के जाते हैं · वे लड़कियाँ जाती हैं — near यह/ये and far वह/वे, singular and plural.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Translate "my grandmother\u2019s book" into Hindi, marking every pronoun cell and every genitive link: the owner is I, the possessed is किताब (kitāb, feminine singular).',
          solution: [
            'Split the chain into owner and possessed: owner = I (row 1 of the grid), possessed = किताब (kitāb, f sg).',
            'Take the owner\u2019s genitive cell: मेरा (merā) — but the genitive agrees with the POSSESSED noun, and किताब is feminine: मेरी (merī).',
            'Now, the possessed side: किताब is a feminine noun, so lesson 2.2\u2019s cascade gives की for any genitive pointing at it.',
            'Assemble the chain: "my grandmother" is मेरी दादी (merī dādī), so "my grandmother\u2019s book" = मेरी दादी की किताब (merī dādī kī kitāb).',
            'Check every link: link 1 मेरी (agrees with दादी, f sg); link 2 की (agrees with किताब, f sg) — every link marked, 2 genitives in one chain.',
            'Hence the translation: मेरी दादी की किताब (merī dādī kī kitāb) — the pronoun genitive मेरी feeds the same cascade as the noun genitive की.',
          ],
          answer: 'मेरी दादी की किताब (merī dādī kī kitāb) — मेरी agrees with दादी (f sg), की agrees with किताब (f sg): every link marked.',
          figures: [{ caption: 'The row-lookup machine: वे → उन का → उन की, the genitive cell feeding the possessed noun\u2019s cascade.', svg: hin2CSol2('The row lookup solution figure going from ve far plural row to un kaa genitive cell to un kee before the feminine kitaab giving un kee kitaab') }],
        },
        {
          q: 'The interrogative census in action: pick the correct member of the seven-word family for each question, and give the RIGHT inflected shape where the census demands one: (a) ___ लड़की सबसे तेज़ दौड़ती है? (which girl runs fastest?) (b) ___ पानी चाहिए? (how much water is wanted?) (c) ___ दरवाज़ा खोला? (WHO opened the door — a person is expected?)',
          solution: [
            'Split the three blanks by what they ask: a quality-identity of a girl, a quantity of water, a person.',
            'Take (a): it probes a particular girl\u2019s identity among girls — the inflecting कौन-sense "which", but the census family member for persons is कौन (kaun), invariant: कौन लड़की सबसे तेज़ दौड़ती है? — कौन never bends.',
            'Now, (b): quantity of an uncountable masculine noun पानी — कितना (kitnā) in its masculine singular form: कितना पानी चाहिए?',
            'Check (c): the expected answer is a PERSON — कौन again: कौन दरवाज़ा खोला? — and note कौन sits in-situ, where the answer would stand.',
            'Notice only ONE of the three blanks needed an inflection (कितना), and it agreed with the masculine पानी — कितनी would demand a feminine noun like किताब.',
            'Hence: (a) कौन (fixed), (b) कितना (m sg of the inflecting pair), (c) कौन (fixed) — the census 7 = 5 + 2 doing its work.',
          ],
          answer: '(a) कौन लड़की सबसे तेज़ दौड़ती है? (b) कितना पानी चाहिए? (c) कौन दरवाज़ा खोला? — कौन twice (invariant), कितना once (m sg agreement with पानी).',
          figures: [{ caption: 'The कैसा/कितना picker: the inflecting pair copy the asked-about noun\u2019s gender and number.', svg: hin2CSol3('The kaisaa kitnaa picker solution figure showing kaisaa larkaa masculine singular, kaisee kitaab feminine singular and kitne larke masculine plural agreement') }],
        },
        {
          q: 'The ने-window drill: convert each present-tense sentence into the simple past, inserting the correct fused ने-form where the gate allows it — and LEAVE the sentence unmarked where the gate blocks it: (a) मैं खाता हूँ (I eat); (b) हम पढ़ते हैं (we read); (c) तुम सोते हो (you sleep).',
          solution: [
            'Split the drill by lesson 2.2\u2019s gate: ने enters only when the verb is BOTH transitive and in a perfective window.',
            'Take (a): खाना (to eat) is transitive; simple past is a lit window. Row 1\u2019s ने-cell is मैंने: मैंने खाया (maiṃne khāyā, I ate).',
            'Now, (b): पढ़ना (to read) is transitive and the window is lit. Row 2\u2019s ने-cell: हमने (hamne): हमने पढ़ा (hamne paṛhā, we read).',
            'Check (c): सोना (to sleep) is INTRANSITIVE — the gate\u2019s transitivity key fails, so NO ने can enter, in any window. The past is तुम सोए (tum soe, you slept), doer in the direct form.',
            'Notice the pronoun itself changed shape only where ने fused (मैंने, हमने); the blocked sentence keeps direct तुम — the grid\u2019s ने-cell simply never lights.',
            'Hence: (a) मैंने खाया; (b) हमने पढ़ा; (c) तुम सोए — no ने, the intransitive sleeps unmarked.',
          ],
          answer: '(a) मैंने खाया (maiṃne khāyā); (b) हमने पढ़ा (hamne paṛhā); (c) तुम सोए (tum soe) — ने blocked by intransitive सोना.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'The reflexive audit: choose अपना / अपनी / अपने / मेरा / उसकी for each blank and defend the choice: (a) राम ___ घर जाता है (Rām goes to ___ house — his own); (b) सीता ___ किताब पढ़ती है (Sītā reads ___ book — MY book); (c) राम ___ भाई को बुलाता है (Rām calls ___ brother — his own brother, and the noun takes the को).',
          solution: [
            'Split the audit by the two-question test: who is the SUBJECT, and is that same subject the POSSESSOR?',
            'Take (a): subject राम, possessor राम — both masculine singular, so the reflexive masculine singular अपना: राम अपना घर जाता है.',
            'Now, (b): subject सीता, but the possessor is I — the two-question test fails on question two, so अपनी is FORBIDDEN: सीता मेरी किताब पढ़ती है.',
            'Check (c): subject राम, possessor राम, and the possessed भाई is followed by the postposition को — the noun takes the oblique, so the reflexive takes its pre-oblique shape अपने: राम अपने भाई को बुलाता है.',
            'Notice उसकी never appeared: it would have shifted (a) and (c) to some OTHER person\u2019s house and brother — the reflexive is a meaning choice, not decoration.',
            'Hence: (a) अपना, (b) मेरा (as मेरी before f किताब), (c) अपने — the two-question audit settles all three.',
          ],
          answer: '(a) राम अपना घर जाता है; (b) सीता मेरी किताब पढ़ती है; (c) राम अपने भाई को बुलाता है — reflexive only when possessor = subject.',
          figures: [{ caption: 'The अपना decision board: possessor equals subject licenses the reflexive; otherwise the plain genitive shifts the meaning.', svg: hin2CSol4('The apnaa decision solution figure with the possessor equals subject test on one side giving raam apni kitaab parhta hai and on the other side raam uskee kitaab parhta hai meaning another boy') }],
        },
        {
          q: 'The honorific plural: your school magazine profiled the retired headmistress, शर्मा जी (Śarmā jī). Rewrite each plain sentence about her using the respectful far-plural pronoun with its plural agreement: (a) वह पढ़ाती है (she teaches); (b) वह आई थी (she had come); (c) उसने कहा (she said).',
          solution: [
            'Split the task: the honorific rule swaps the far-singular row for the far-PLURAL row when the referent is a single revered person.',
            'Take (a): plain वह पढ़ाती है (vah paṛhātī hai) becomes वे पढ़ाती हैं (ve paṛhātī haiṃ) — pronoun वे, plural verb हैं, feminine stem जाती-class retained.',
            'Now, (b): वह आई थी (vah āī thī) becomes वे आईं थीं (ve āīṃ thīṃ) — the plural nasal ं rides the verb too.',
            'Check (c): the ने-form must move rows as well — उसने (row 7, far sg) becomes उन्होंने (row 9, far pl): उन्होंने कहा (unhoṃne kahā).',
            'Notice the arithmetic: one person, plural grammar — respect outranks the head-count; the sentence still MEANS one woman.',
            'Hence: (a) वे पढ़ाती हैं; (b) वे आईं थीं; (c) उन्होंने कहा — the entire row swapped, verb included.',
          ],
          answer: '(a) वे पढ़ाती हैं (ve paṛhātī haiṃ); (b) वे आईं थीं (ve āīṃ thīṃ); (c) उन्होंने कहा (unhoṃne kahā) — the far-plural honorific row throughout.',
        },
        {
          q: 'Parse every pronoun-bearing word of the sentence आपने अपने बच्चों को यह किताब दी (āpne apne bachcoṃ ko yah kitāb dī, "you (formal) gave this book to your (own) children") — name the row, the cell, and any trap it dodges.',
          solution: [
            'Split the sentence into its pronoun-bearing words: आपने · अपने · को (postposition) · यह — three pronoun cells and one demonstrative.',
            'Take आपने (āpne): the FUSED ने-form of row 5 (आप) — the formal rung; the ergative announces a perfective transitive window (देना, to give, is transitive).',
            'Now, अपने (apne): the REFLEXIVE, not the आप-ने-form despite the identical spelling. The possessor (you-formal) equals the subject, so the reflexive is obligatory.',
            'Check why अपने and not अपना: बच्चों (bachcoṃ, children) is a masculine PLURAL noun — and it stands before the postposition को, so it is oblique anyway; the reflexive takes the pre-oblique shape अपने.',
            'So यह (yah): the near singular demonstrative pointing at किताब — and दी (dī) ends in ई, the verb echoing the feminine object किताब (lesson 2.2\u2019s double agreement).',
            'Hence the parse: आपने = row 5 ने-cell (formal doer); अपने = reflexive, plural-oblique environment; यह = near sg demonstrative; दी = f echo — four cells, one sentence, no traps sprung.',
          ],
          answer: 'आपने — fused ने-form of आप (formal, perfective); अपने — reflexive before plural-oblique बच्चों को; यह — near singular demonstrative; दी — feminine echo of किताब.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Register repair: a shop assistant wrote to a customer, "तू कल आना, तेरा सामान यहाँ है" (tū kal ānā, terā sāmān yahāṃ hai). Rewrite the sentence in the correct commercial register and explain, cell by cell, which rung was violated and what the repair changes in the pronoun AND the verb AND the genitive.',
          solution: [
            'Split the error from the repair: the assistant addressed a CUSTOMER — a stranger owed honour — with the intimate rung.',
            'Take the pronoun: तू (tū) is the intimate rung; to a customer it reads as contempt, the ladder\u2019s classic misuse. The repair lifts it to आप (āp), the formal rung.',
            'Now, the verb: तू आना (tū ānā, intimate imperative) must climb the ladder too — आप कल आइए (āp kal āie), the formal imperative, or आप कल आएँ (āp kal āeṃ) in the future.',
            'Check the genitive: तेरा (terā) is row 3\u2019s fused possessive; row 5\u2019s genitive is the spaced आप का (āp kā) — and it agrees with the possessed सामान (sāmān, m sg), so का stays masculine: आप का सामान.',
            'Assemble the repair: आप कल आइए, आप का सामान यहाँ है (āp kal āie, āp kā sāmān yahāṃ hai) — three cells swapped: pronoun row 3 → row 5, verb intimate → formal imperative, genitive तेरा → आप का.',
            'Hence the lesson: the register is a package — change the rung and every cell of the row must follow: pronoun, verb, genitive.',
          ],
          answer: 'आप कल आइए, आप का सामान यहाँ है (āp kal āie, āp kā sāmān yahāṃ hai) — rung lifted from तू to आप; pronoun, verb and genitive all moved to the formal row.',
        },
        {
          q: 'The suppletion essay: explain why the first-person row of the grid cannot be computed by any string operation, using मैं, मुझे, मैंने, मेरा as evidence. Name the phenomenon, name the three stems, and contrast with the noun oblique machine of lesson 2.2.',
          solution: [
            'Split the claim into its two halves: the noun machine computes; the pronoun row does not.',
            'Take the noun side: lesson 2.2\u2019s oblique machine ran one string operation — लड़का → लड़के (ā → e), everything else unchanged. Predictable, computable, rule-shaped.',
            'Now, the pronoun row: direct मैं (maiṃ) would predict a को-form maiṃ-ko; the real cell is मुझे (mujhe) — built on an entirely different stem, मुझ- (mujh-). No string operation on मैं produces मुझे.',
            'Check the genitive: मेरा (merā) runs on a THIRD stem, मेर- (mer-) — again invisible from मैं. The ने-cell मैंने (maiṃne) alone stays on the maiṃ- stem, fusing मैं + ने.',
            'Name the phenomenon: SUPPLETION — paradigm cells built from unrelated stems; and name the long variant मुझको (mujhako), where the mujh + ko seam still shows through the fusion.',
            'Hence the census method: three stems (maiṃ-, mujh-, mer-) serve four cells, so the row must be LEARNED as pinned data — which is exactly why this chapter pins all 36 cells instead of deriving them.',
          ],
          answer: 'मैं runs on three stems — maiṃ- (direct, मैंने), mujh- (मुझे, मुझको), mer- (मेरा) — suppletion, not computation; unlike lesson 2.2\u2019s noun obliques, no string rule can build the row.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'The historical census: trace the politeness ladder backwards — तू (tū), तुम (tum), आप (āp) — into Old Indo-Aryan, and explain why the middle rung takes plural agreement for one person. Your answer should connect त्वम् (tvam), the plural-of-respect, and the metanalysis of आत्मन् (ātman).',
          solution: [
            'Split the ladder into its three etymologies and treat each as a pinned fossil.',
            'Take तू (tū): the intimate rung descends almost unchanged from Sanskrit त्वम् (tvam), thou — the oldest layer, semantically and grammatically singular.',
            'Now, तुम (tum): reworked through Middle Indo-Aryan from the old PLURAL — Sanskrit यूयम् (yūyam) territory. Because the form WAS a plural, it kept plural agreement (तुम जाते हो); when it migrated to the singular slot as a plural-of-respect, the agreement stayed — the fossil grammar of politeness.',
            'Check आप (āp): grown from आत्मन् (ātman, self) — the respectful periphrasis "yourself" was metanalysed into a single pronoun; its plural agreement (आप जाते हैं) is the same plural-of-respect logic, one rung higher.',
            'Notice the pattern: BOTH higher rungs are old plurals carrying plural verbs for one person — the ladder is literally two layers of respect stacked on one singular base.',
            'Hence: तू = tvam singular; तुम = old plural reanalysed as respectful singular; आप = आत्मन् periphrasis fused into the politest rung — and the plural verbs are the fossils that prove the migration.',
          ],
          answer: 'तू < त्वम् (tvam, singular); तुम < the old plural (plural-of-respect, hence जाते हो); आप < आत्मन् (ātman, "self") metanalysed into a pronoun — two plural-fossil rungs over one singular base.',
        },
        {
          q: 'Census verification: from the pinned 36-cell grid, verify these three claims by COUNTING cells — (a) exactly 8 of the 9 rows have a fused (one-word) को-form; (b) exactly 4 rows have a fused genitive; (c) every ने-form contains the letter-sequence ने. State the exceptions for (a) and (b) and propose the observation that explains the split.',
          solution: [
            'Split the audit into three counting passes over the grid rows मैं, हम, तू, तुम, आप, यह, वह, ये, वे.',
            'Take claim (a): count the को-column — मुझे, हमें, तुझे, तुम्हें, आप को, इसे, उसे, इन्हें, उन्हें: 8 single words, 1 spaced (आप को). Claim holds; the exception is row 5.',
            'Now, claim (b): count the genitive column — मेरा, हमारा, तेरा, तुम्हारा fused (4); आप का, इस का, उस का, इन का, उन का spaced (5). Claim holds; exceptions are rows 5-9.',
            'Check claim (c): scan the ने-column — मैंने, हमने, तूने, तुमने, आपने, इसने, उसने, इन्होंने, उन्होंने: every form carries ने (the plural pair carrying it inside the longer -होंने/-ोंने shape). Claim holds, no exceptions.',
            'Propose the observation: the spaced forms survive exactly where the case word attaches to a stem that is itself a complete free word — आप, इस, उस, इन, उन — while rows 1-4 attach to bound stems (mujh-, tumh-, mer-) that must fuse.',
            'Hence the verification: 8+1 in the को-column, 4+5 in the genitive column, 9/9 in the ने-column — and the spacing split is a stem-wordness split, pinned row by row because sound change never asked permission.',
          ],
          answer: '(a) 8 fused, exception आप को; (b) 4 fused (मेरा, हमारा, तेरा, तुम्हारा), 5 spaced; (c) 9/9 ने-forms carry ने — spacing follows stem-wordness.',
        },
      ] },
    ] },
    /* __MORE_BLOCKS__ */
  ],
}

export const lessonHin204: Lesson = {
  id: 'hin-adjectives-agreement',
  number: '2.4',
  title: "The Adjective's Agreement",
  concepts: [
    'the four-cell agreement grid',
    'the acchā four-way',
    'the -e oblique overlap',
    'the invariant five',
    'से the standard-marker',
    'सबसे the superlative ladder',
    'the genitive-chain echo',
  ],
  objectives: [
    'apply the four-cell agreement grid to put any -ā class adjective before any noun with the right suffix',
    'name the three distinct suffixes (-ā, -ī, -e) and explain why four cells need only three forms',
    'spot the five everyday invariants ख़राब मुश्किल आसान ख़ुश स्मार्ट and leave them unchanged in all four cells',
    'build से comparisons and सबसे superlatives from measured heights without changing the adjective',
    'trace the two agreement echoes inside the genitive chain अच्छे लड़के की किताब',
  ],
  prerequisites: ['hin-pronouns-register'],
  sources: ['hin-ch02-ground'],
  blocks: hin2DBlocks,
}

export const lessonHin205: Lesson = {
  id: 'hin-cardinal-numbers',
  number: '2.5',
  title: 'Cardinal Numbers',
  concepts: [
    'the ones census: 11 atoms from शून्य (0) to दस (10)',
    'the teens: 10 wild words from 11 to 20',
    'the tens ladder: 9 rungs from बीस (20) to सौ (100)',
    'the un- minus-one family and its 2 breakers (89, 99)',
    'the Indian comma machine: last 3, then pairs of 2',
    'the lakh-crore tower: 10⁵ and 10⁷',
    'ordinals: the four rebels and the -vāṃ class',
  ],
  objectives: [
    'produce any cardinal from 0 to 100 in Devanagari with IAST, from the 11 ones atoms, the 10 teens and the 9-rung tens ladder',
    'run the un- minus-one machine for 19/29/39/49/59/69/79 and catch its two breakers, 89 नवासी and 99 निन्यानवे',
    'format any number under the Indian comma law — last three, then pairs of two — and read it aloud with लाख and करोड़',
    'form the ordinals 1-10, deploying the four irregulars and the -vāṃ class with gender agreement (पाँचवाँ m / पाँचवी f)',
    'apply the number + nominal laws: plural nouns after 2+, and the measure-singular law (दस किलो चावल)',
  ],
  prerequisites: ['hin-adjectives-agreement'],
  sources: ['hin-ch02-ground'],
  blocks: [
    { kind: 'para', text: 'Lesson 2.4 left you with an adjective engine that echoes its noun; this lesson hands you the words that count the nouns. English counts with a machine so regular it is boring: thirteen, fourteen, fifteen — a suffix stamped onto a tens root. Hindi counts with a system that is smaller, older, and governed by one beautiful piece of arithmetic: it does not build every number from scratch, it composes them. Eleven atoms carry 0 to 10. Ten wild words carry 11 to 20. A ladder of nine tens words carries every multiple of ten up to सौ (sau, 100). And a single minus-one rule — the un- machine — reaches one step left of almost every rung of that ladder, failing exactly twice. On top of the words sits a second engine, the Indian comma law, which groups digits last-three-then-pairs-of-two and reads 1234567 as 12,34,567 — twelve lakh, not 1.2 million. This lesson runs the full census: 11 atoms + 10 teens + 9 rungs + 7 un- members + 2 breakers, then the comma machine, then the ordinal and numeral-noun laws that decide what the counted nouns look like.' },
    { kind: 'callout', tone: 'definition', title: 'Ginatī, cardinal, ordinal — the census\u2019s three words', text: 'A cardinal number (गणना संख्या, gananā saṃkhyā) counts how many: दो लड़के (do larke, two boys), पाँच किताबें (pāṃc kitābeṃ, five books). An ordinal number (क्रमवाचक संख्या, kramavācak saṃkhyā) names position in an order: पहला (pahalā, first), दूसरा (dūsrā, second). The whole counting vocabulary is the गिनती (ginatī) — the word every Indian classroom uses for the 1-to-100 recitation drill, and the word this lesson is about. The school register also says संख्या (saṃkhyā) for number in the abstract; अंक (aṃk) is the digit — the ten written symbols 0-9 that the comma machine groups. Keep the four terms apart: digits are symbols, cardinals count, ordinals order, and गिनती is the drill that welds them into reflex.' },
    { kind: 'heading', text: 'The Ones: Eleven Atoms from शून्य to दस' },
    { kind: 'para', text: 'The base of the whole system is a list of eleven words, and you should own it cold before anything else in this lesson: शून्य (śūnya) 0, एक (ek) 1, दो (do) 2, तीन (tīn) 3, चार (cār) 4, पाँच (pāṃc) 5, छह (chah) 6, सात (sāt) 7, आठ (āṭh) 8, नौ (nau) 9, दस (das) 10. Eleven words, not ten — Hindi counts its null along with its one through ten, and शून्य is a full citizen of the list, not a marginal symbol. The census logic of this chapter treats them as ATOMS: they combine into nothing, they are not derived from anything, and every other cardinal in the language is composed out of them plus the ladder. Notice the honest irregularity even at the bottom: there is no visible pattern between दो and तीन and चार — the atoms are as unreconstructable as English "one, two, three". That is the point of calling them atoms: drill them as sounds, the way the classroom गिनती drill does, ten seconds a day, frontwards and back.' },
    { kind: 'figure', caption: 'The number line 0-100: the 11 atom stations (white chips) and the 9 tens-ladder stations (amber chips), with the un- family dots one step left of each rung and the two breakers 89 and 99 marked in red.', svg: hin2EFig1('The Hindi number line from 0 to 100 showing eleven atom stations shunya ek do tin car panc chah sat ath nau das and nine tens ladder stations bis tis calis pacas sath sattar assi nabbe sau, with lime dots marking the un minus one family at 19 29 39 49 59 69 79 and red dots marking the breakers 89 and 99') },
    { kind: 'para', text: 'Two atoms deserve their own paragraphs. शून्य (śūnya, 0) is not just the first word of the list — it is one of India\u2019s great gifts to world mathematics: the place-value null that made the comma machine of this lesson possible at all, carried out of Sanskrit mathematics into Arabic (ṣifr) and finally into English as "zero" and "cipher". When you write 1,00,000 and the groups hold their places because zeros fill them, you are running the machine शून्य was invented for. And छह (chah, 6) is the atom learners most often mishear — it is a single breathy syllable, not two; its fuller dictionary variant छः (chaḥ, the visarga form) survives in careful print, but छह is the everyday shape. The rest of the atoms are phonetically tidy: पाँच carries the nasalised ाँ you already know from पाँचवाँ, आठ the retroflex ठ, नौ the diphthong औ.' },
    { kind: 'table', caption: 'Table 1 — The ones census: the 11 atoms of Hindi counting, digit by digit, each with its IAST and a retention note.', head: ['Digit', 'Devanagari', 'IAST', 'Retention note'], rows: [
      ['0', 'शून्य', 'śūnya', 'the null; Sanskrit gift to world mathematics ("zero" descends from it)'],
      ['1', 'एक', 'ek', 'the only atom that keeps its noun singular (एक लड़का, ek larkā)'],
      ['2', 'दो', 'do', 'first plural-taking number (दो लड़के, do larke); homophone of the verb दो "give!"'],
      ['3', 'तीन', 'tīn', 'long ī; starts the plural law\u2019s run (तीन लड़कियाँ, tīn larkiyāṃ)'],
      ['4', 'चार', 'cār', 'shares a root with चारों (cāroṃ, all four)'],
      ['5', 'पाँच', 'pāṃc', 'nasalised ाँ; the ordinal पाँचवाँ grows from it'],
      ['6', 'छह', 'chah', 'one syllable; careful print may show छः — same word'],
      ['7', 'सात', 'sāt', 'matches सातवाँ (seventh) transparently'],
      ['8', 'आठ', 'āṭh', 'retroflex ठ; आठवाँ (eighth) keeps the th'],
      ['9', 'नौ', 'nau', 'diphthong; नौवाँ (ninth) is the -vāṃ class\u2019s easiest member'],
      ['10', 'दस', 'das', 'the decimal base; दस हज़ार (das hazār) is the last plain power word'],
    ] },
    { kind: 'para', text: 'Now do the census arithmetic that makes this a system and not a list. To count 0 to 100 in Hindi you need 30 words, never more: the 11 atoms, the 10 teens, and the 9 rungs of the tens ladder. Compare English, which needs the ten atoms plus a dozen teens (with their -teen suffix) plus eight -ty tens — roughly the same arithmetic but assembled differently; compare French, which famously needs extra irregular machinery in the seventies and nineties (soixante-dix, quatre-vingt-dix). Hindi\u2019s French-like wrinkle is exactly the un- machine this lesson isolates below — 7 of the 9 tens rungs carry a minus-one satellite word — but the census keeps the total small: 30 words, 7 of them computable from 9, and 2 honest breakers. Everything between the rungs (31, 42, 53, 64, 75, 86, 97) is built from atom + rung with small fusions the teens\u2019 section teaches you to expect.' },
    { kind: 'callout', tone: 'insight', title: 'Why an 11-word base is a feature, not clutter', text: 'A decimal system needs a name for the null the moment it writes numbers in place-value columns — and Hindi, heir to the mathematics that invented the null, counts शून्य as word zero. The deep design point: once the null exists, the written number becomes a machine (columns × powers of ten), and the spoken number becomes a second machine (groups × power words). The 11-word base feeds both machines: the atoms supply every group\u2019s digits (बारह लाख, चौंतीस हज़ार, पाँच सौ सड़सठ), and the power words (हज़ार, लाख, करोड़) supply the group names. Learn the base cold and the rest of the lesson is composition, not memorisation.' },
    { kind: 'heading', text: 'The Teens: Ten Wild Words from 11 to 20' },
    { kind: 'para', text: 'From 11 to 20 Hindi runs ten words that must simply be owned, because the fusion inside them is real: ग्यारह (gayārah) 11, बारह (bārah) 12, तेरह (terah) 13, चौदह (caudah) 14, पंद्रह (pandrah) 15, सोलह (solah) 16, सत्रह (satarah) 17, अठारह (aṭhārah) 18, उन्नीस (unnīs) 19, बीस (bīs) 20. The census pins two anchors inside this band. First: पंद्रह is 15 — the band\u2019s most misspelled word (learners write पाद्रह or पंदरह; the ं sits on the अ, the द follows, and the रह ends both halves of the band). Second: the band\u2019s last member, उन्नीस (19), is not a teen word at all but the FIRST member of the un- family — one-less-than-बीस — wearing a doubled न as the fossil of its fusion (un + bīs → unnīs). The band therefore ends one word early: बीस belongs to the ladder, not the teens.' },
    { kind: 'para', text: 'Look inside the ten words and you can still see the old arithmetic glowing through, even though no modern pattern is safe to apply. चौदह (14) is चार + दस with the अ worn off; सोलह and सत्रह and अठारह keep a -रह tail that is worn दस, so अठारह = आठ + दस almost transparently. But ग्यारह (11) and बारह (12) fuse an older particle with दस, and पंद्रह (15) has its own private history — which is precisely why the census calls the band wild: SOME members show their roots, none of them allow you to derive them from the atoms by a rule you can state. The teaching order is fixed: drill the band as ten sounds, then discover the roots as etymology — never the reverse, because a learner who derives on the fly will produce दस-एक for eleven long after ग्यारह should have fired.' },
    { kind: 'table', caption: 'Table 2 — The teens census: 11 to 20, the ten wild words, with IAST and what (if anything) still shows through the fusion.', head: ['Number', 'Devanagari', 'IAST', 'What shows through'], rows: [
      ['11', 'ग्यारह', 'gayārah', 'fusion complete — no transparent root; drill as an atom'],
      ['12', 'बारह', 'bārah', 'fusion complete; बारह महीने (bārah mahīne, twelve months) is the fixed collocation'],
      ['13', 'तेरह', 'terah', 'तीन + दस audibly worn together'],
      ['14', 'चौदह', 'caudah', 'चार + दस: the ा of चार wears to ौ'],
      ['15', 'पंद्रह', 'pandrah', 'private history; the band\u2019s most misspelled word — pin it'],
      ['16', 'सोलह', 'solah', 'छह\u2019s h wears off; -रह = worn दस'],
      ['17', 'सत्रह', 'satarah', 'सात + दस with the nasal worn smooth'],
      ['18', 'अठारह', 'aṭhārah', 'आठ + दस, almost transparent'],
      ['19', 'उन्नीस', 'unnīs', 'not a teen: the un- family\u2019s first member (one less than बीस), doubled न the fossil of the fusion'],
      ['20', 'बीस', 'bīs', 'ladder rung 1 of 9; the band ends one word early'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'The Sanskrit dust inside the teens', text: 'The wild teens are worn-down Sanskrit compounds, and a learner who knows a little Sanskrit can still read the sediment: Sanskrit counted 11 as ekādaśa (one-ten), 12 as dvādaśa (two-ten), 15 as pañcadaśa (five-ten), 19 as ekonaviṃśati or ūnaviṃśati — "one-less-than-twenty", the direct ancestor of the un- logic this lesson pins. The Middle Indo-Aryan centuries (Prakrit, then Apabhraṃśa) wore those compounds down to ग्यारह, बारह, पंद्रह, उन्नीस; the minus-one idea survived every stage of the wearing. So the un- machine is not a quirk — it is the oldest surviving piece of machinery in the whole number system, older than the ladder itself, and 89 नवासी and 99 निन्यानवे (the breakers below) are the two places where later analogy finally overrode it.' },
    { kind: 'heading', text: 'The Tens Ladder and the Compound Machine' },
    { kind: 'para', text: 'The ladder has nine rungs, and the census pins three of them by name: पचास (pacās) is 50, सत्तर (sattar) is 70, सौ (sau) is 100. The full run, rung by rung: बीस (bīs) 20, तीस (tīs) 30, चालीस (cālīs) 40, पचास (pacās) 50, साठ (sāṭh) 60, सत्तर (sattar) 70, अस्सी (assī) 80, नब्बे (nabbe) 90, सौ (sau) 100. Nine words, all fusion-hardened, none safely derivable from the atoms — तीस does not look like तीन, पचास does not look like पाँच, सौ does not look like दस. Two rungs hide tiny traps of sound: सत्तर (70) and अस्सी (80) are spelled with doubled letters and no nasal (never सत्तां, never अस्सीं), and साठ (60) carries the retroflex ठ that अट्ठाईस (28) also carries. The ladder is the spine of the whole 0-100 span: once you own these nine rungs, every in-between number is an atom welded onto the correct rung with the small fusions the next paragraph lists.' },
    { kind: 'para', text: 'The compound machine inside each band works like this: atom first, rung-word second, with the seam fused — इक्कीस (ikkīs) 21 is एक + बीस fused, बत्तीस (battīs) 32 is दो + तीस, तैंतालीस (taiṃtālīs) 43 is तीन + चालीस, चवालीस (cavālīs) 44 is चार + चालीस, छियासठ (chiyāsaṭh) 66 is छह + साठ, अठहत्तर (aṭhahattar) 78 is आठ + सत्तर, नवासे (navāse) 96 is नौ + नब्बे. The census pins two members of the twenties column: इक्कीस is 21 (spelled with the doubled क and ई, never इकबीस), and पच्चीस is 25 (doubled च, never पाँचबीस — the nasal of पाँच is consumed by the fusion). Notice what the machine does NOT do: it never reverses to rung + atom (बीस-एक is impossible), and it never leaves the seam unwelded (एक-बीस is impossible). The fusion is the cost of speed — Hindi welded these pairs centuries ago and the welds are now the words.' },
    { kind: 'table', caption: 'Table 3 — The tens ladder: 9 rungs, the un- satellite one step below each, and one welded compound from inside the band.', head: ['Rung', 'Value', 'un- satellite below (value − 1)', 'A welded compound in the band', 'IAST of the compound'], rows: [
      ['बीस', '20', 'उन्नीस (19)', 'इक्कीस (21)', 'ikkīs'],
      ['तीस', '30', 'उनतीस (29)', 'बत्तीस (32)', 'battīs'],
      ['चालीस', '40', 'उनतालीस (39)', 'तैंतालीस (43)', 'taiṃtālīs'],
      ['पचास', '50', 'उनचास (49)', 'चवालीस (44)', 'cavālīs'],
      ['साठ', '60', 'उनसठ (59)', 'छियासठ (66)', 'chiyāsaṭh'],
      ['सत्तर', '70', 'उनहत्तर (69)', 'अठहत्तर (78)', 'aṭhahattar'],
      ['अस्सी', '80', '(breaker) 89 नवासी', 'अस्सी के आसपास no satellite', '—'],
      ['नब्बे', '90', '(breaker) 99 निन्यानवे', 'नवासे (96)', 'navāse'],
      ['सौ', '100', 'no satellite — सौ is the ceiling', '— the band closes', '—'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Two spelling traps that cost marks in the twenties', text: 'Trap one: इक्कीस (21) — learners write इकबीस because the atoms say एक and the rung says बीस; the real word is a full fusion with doubled क and a long ई, ikkīs. Trap two: पच्चीस (25) — learners write पाँचबीस or पाच्चीस; the real word consumes पाँच\u2019s nasal entirely: paccīs, doubled च, no ँ anywhere. The general law for repairs: when an atom meets a rung, the atom\u2019s tail vowel is the first casualty and the rung\u2019s ई (the -īs of बीस, तीस, चालीस) is the survivor. Drill the welded forms as units — बत्तीस, तैंतालीस, चवालीस — because reading them letter by letter is exactly how the wrong spellings are born.' },
    { kind: 'heading', text: 'The Un- Minus-One Family and Its Two Breakers' },
    { kind: 'para', text: 'Now the census\u2019s centrepiece. One step left of each ladder rung from 20 through 80, Hindi places a minus-one word — the un- family, seven members strong: उन्नीस (unnīs) 19, उनतीस (untīs) 29, उनतालीस (untālīs) 39, उनचास (uncās) 49, उनसठ (unsaṭh) 59, उनहत्तर (unhattar) 69, उन्यासी (unyāsī) 79. The machine behind all seven is one piece of arithmetic: the word for 9-in-the-band is NOT atom + rung (नौ-बीस is impossible) but one-less-than-the-NEXT-rung — and every member\u2019s n + 1 is a tens word: 19 + 1 = बीस, 29 + 1 = तीस, 39 + 1 = चालीस, 49 + 1 = पचास, 59 + 1 = साठ, 69 + 1 = सत्तर, 79 + 1 = अस्सी. That check is the family\u2019s membership test, and the census pins it hard: SEVEN members, each verifiable by adding one and landing on a rung. The word उन् itself survives in modern Hindi with exactly this meaning — उन रुपये "one rupee short", उनबीस in some dialect registers "nineteen" — the fossil arithmetic still audible.' },
    { kind: 'figure', caption: 'The un- minus-one family board: the 7 members as chips, each tagged with the tens word its n+1 lands on, and — in a distinct panel — the two breakers 89 नवासी and 99 निन्यानवे that refuse the machine.', svg: hin2EFig2('The un minus one family board of Hindi showing seven chips unnis untis untalis uncas unsath unhatter unyasi for 19 29 39 49 59 69 79 each tagged with the tens word one above, and a separate red panel with the two breakers navasi 89 and ninyanave 99') },
    { kind: 'para', text: 'And now the census\u2019s sharpest edge: the machine breaks exactly twice. 89 is नवासी (navāsī) — not उननब्बे, although 90 is नब्बे and the un- pattern predicts उन- + नब्बे. 99 is निन्यानवे (ninyānave) — not उनसौ, although 100 is सौ and the un- pattern predicts उन- + सौ. The breakers are not random: नवासी keeps an old alternative root (the -vāsī of the Sanskrit ekonanavati line), and निन्यानवे is a heavy fusion (nine + ninety welded with an -yān- seam) that analogy regularised. For the census, the honest statement is small and complete: the un- law holds for SEVEN members — 19, 29, 39, 49, 59, 69, 79 — and fails for TWO — 89 and 99. Every drill that teaches उननब्बे or उनसौ is teaching a word that does not exist; every drill that skips the breakers leaves the learner to invent them exactly there, in the two highest-stakes numbers (prices near a hundred, percentages near a hundred).' },
    { kind: 'derivation', title: 'Deriving उनतालीस (untālīs, 39) from the ladder', statement: 'Run the un- machine on the चालीस band and verify the member against its n+1 tens word.', steps: [
      { label: 'Locate the band', explanation: '39 sits one step below the rung चालीस (cālīs, 40). The un- family\u2019s job is exactly this slot: 9-in-the-band, one left of the rung.' },
      { label: 'Check membership', explanation: 'Add one: 39 + 1 = 40 = चालीस, a ladder rung — the family\u2019s membership test passes, so a un- word must exist for 39.' },
      { label: 'Fuse the prefix', explanation: 'उन् (un, one less) meets the worn band-root तालीस (the shape चालीस\u2019s tail takes under fusion): उन् + तालीस welds to उनतालीस (untālīs). The seam is silent — no hyphen survives into the modern word.' },
      { label: 'Reject the rival', explanation: 'The compound machine would give नौ + चालीस — नवचालीस is not a word in the standard register. The 9-slot inside every band from 20 to 80 belongs to the un- machine, not the welder.' },
      { label: 'Run the same proof twice more', explanation: '49: 49 + 1 = 50 = पचास → उनचास (uncās); 69: 69 + 1 = 70 = सत्तर → उनहत्तर (unhattar). Three proofs, one machine — and then stop at 89, where the machine refuses (नवासी).' },
    ], result: 'उनतालीस (untālīs, 39): membership by n+1 = चालीस, fusion उन् + तालीस — the un- machine\u2019s whole derivation in one word, with the breaker नवासी waiting at 89.' },
    { kind: 'callout', tone: 'theorem', title: 'The un- law, stated once', text: 'For every ladder rung R with value 20 ≤ value(R) ≤ 80, the number R − 1 is named by the un- family: 19 उन्नीस, 29 उनतीस, 39 उनतालीस, 49 उनचास, 59 उनसठ, 69 उनहत्तर, 79 उन्यासी. Membership test: n + 1 must be a tens word. The law has exactly two exceptions — 89 नवासी and 99 निन्यानवे — where analogy overrode the machine. Corollary: the 9-slot of the 20-to-80 bands never uses the atom नौ, and the 9-slot of the 80 and 90 bands never uses the un- prefix.' },
    { kind: 'formula', name: 'The un- minus-one law', latex: '\\text{un- word}(R) = \\text{the number one less than rung } R, \\quad 20 \\le R \\le 80', note: 'उन् (un) = one less. The seven outputs: 19 उन्नीस, 29 उनतीस, 39 उनतालीस, 49 उनचास, 59 उनसठ, 69 उनहत्तर, 79 उन्यासी — each n+1 a ladder rung (बीस, तीस, चालीस, पचास, साठ, सत्तर, अस्सी). The two breakers 89 नवासी and 99 निन्यानवे stand outside the law, by analogy, not by derivation.' },
    { kind: 'example', title: 'Read the price tag: ₹4,56,789 in Hindi words', steps: [
      'Split the tag into Indian groups first: 4,56,789 = head 4, pair 56, tail 789 — the comma machine (next section) has already run.',
      'Name the groups largest first: 4 → चार लाख (cār lākh, four lakh); 56 → छप्पन हज़ार (chappan hazār, fifty-six thousand); 789 → सात सौ नवासी (sāt sau navāsī).',
      'Watch the tail\u2019s 89: सात सौ + 89 — and 89 is a BREAKER, so the tail says नवासी (navāsī), never the impossible उननब्बे. The tag\u2019s scariest digit is the machine\u2019s most famous refusal.',
      'Assemble the full reading: चार लाख छप्पन हज़ार सात सौ नवासी (cār lākh chappan hazār sāt sau navāsī).',
      'Audit the word count: four lakh (2 words) + fifty-six thousand (2 words) + the tail (4 words) — the whole reading is 8 words for a 6-digit number. The census\u2019s economy, live.',
    ], answer: '₹4,56,789 = चार लाख छप्पन हज़ार सात सौ नवासी (cār lākh chappan hazār sāt sau navāsī) — with the breaker नवासी (89) carrying the tail.' },
    { kind: 'heading', text: 'The Indian Comma Machine: Last 3, Then Pairs of 2' },
    { kind: 'para', text: 'Above 999, Hindi stops borrowing the international comma law and runs its own, and the difference is a genuine grammar difference, not a typography preference. The international law groups every three digits: 1,234,567. The Indian law groups the LAST THREE digits, then every TWO after that: 12,34,567. The law is short enough to state as a recipe — take the last 3 digits as one group; split everything to their left into pairs of 2 from the right; comma-join — and it exists because Hindi names big numbers in lakh and crore steps, not thousand and million steps. The group shapes match the spoken words exactly: each pair-plus-tail group is one power word (हज़ार, लाख, करोड़), so the commas fall precisely where the words fall. Write 12,34,567 with international commas and the reading machinery of the language jams — बारह लाख (twelve lakh) is a single spoken unit that 1,234,567\u2019s first group cannot see.' },
    { kind: 'figure', caption: 'The Indian comma grouping machine: 1234567 enters, the last 3 split off (1234 | 567), the head groups in pairs (12 | 34 | 567), and the comma-join outputs 12,34,567 — with the lakh and crore pins audited and the international rival shown for contrast.', svg: hin2EFig3('The Indian comma grouping machine showing 1234567 entering and moving through three steps, last three digits split off, head grouped in pairs of two, comma join, outputting 12,34,567, with audits of 100000 becoming 1,00,000 and 10000000 becoming 1,00,00,000 and the international 1,234,567 for contrast') },
    { kind: 'para', text: 'Run the machine on the four pinned inputs. 100000: last 3 off → 100 | 000; the head 100 splits into one pair and a leftover 1 → 1 | 00 | 000; comma-join → 1,00,000 — the lakh format. 10000000: last 3 off → 10000 | 000; the head splits 100 | 00 | 000 with the leading 1 → 1,00,00,000 — the crore format. 1234567: last 3 off → 1234 | 567; head in pairs → 12 | 34 | 567; join → 12,34,567. 2500000: last 3 off → 2500 | 000; head in pairs → 25 | 00 | 000; join → 25,00,000. Notice the invariant the four runs expose: the TAIL is always exactly 3 digits, every other group is exactly 2, and the leading group may be 1 digit. That shape — 2-2-…-2-3 — is the Indian comma law\u2019s fingerprint, and any number whose commas violate it (1,23,45,678 is legal; 12,345,67 is not) has not been through the machine.' },
    { kind: 'table', caption: 'Table 4 — The comma machine\u2019s pinned runs: each number through both laws, with the Hindi word reading the Indian format earns.', head: ['Number', 'International', 'Indian', 'Hindi words for the Indian format', 'IAST'], rows: [
      ['100000', '100,000', '1,00,000', 'एक लाख', 'ek lākh — one lakh = 10⁵'],
      ['10000000', '10,000,000', '1,00,00,000', 'एक करोड़', 'ek karoṛ — one crore = 10⁷'],
      ['1234567', '1,234,567', '12,34,567', 'बारह लाख चौंतीस हज़ार पाँच सौ सड़सठ', 'bārah lākh cauṃtīs hazār pāṃc sau saṛsaṭh'],
      ['2500000', '2,500,000', '25,00,000', 'पच्चीस लाख', 'paccīs lākh — twenty-five lakh'],
      ['456', '456', '456', 'चार सौ छप्पन', 'cār sau chappan — no comma below 1000'],
      ['9876543', '9,876,543', '98,76,543', 'अट्ठानवे लाख छिहत्तर हज़ार पाँच सौ तैंतालीस', 'aṭhānave lākh chihattar hazār pāṃc sau taiṃtālīs'],
    ] },
    { kind: 'formula', name: 'The Indian comma law', latex: '\\text{group} = [\\text{leading}]\\,(\\text{2s from the right})\\,[\\text{last 3}]', note: 'Take the last 3 digits as one group; split everything left of them into pairs of 2 from the right; comma-join. Fingerprint: the tail group is 3 wide, all other groups 2 wide, the leading group 1-2 wide. Pinned outputs: 100000 → 1,00,000; 10000000 → 1,00,00,000; 1234567 → 12,34,567; 2500000 → 25,00,000.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where the comma machine is tested', text: 'The comma machine and the lakh-crore vocabulary are standard-mark territory across the exam lane. CBSE Hindi (code 002/085) papers set गिनती items — write the numeral for a word-number, or the word-number for a numeral — and the arithmetic of लाख and करोड़ appears in the पत्र लेखन (letter-writing) and संख्या items of Course B. CUET(UG)\u2019s Hindi section embeds big numbers inside comprehension passages where a mis-parsed comma flips a data question; and the UPSC compulsory Hindi paper regularly carries statistical passages (census figures, budget lines) written in 12,34,567 format that must be read, not decoded letter by letter. Walk in owning four pinned conversions — 1,00,000; 1,00,00,000; 12,34,567; 25,00,000 — and the 2-2-…-3 fingerprint, and the number questions become free marks.' },
    { kind: 'heading', text: 'The Lakh-Crore Tower' },
    { kind: 'figure', caption: 'The lakh-crore tower: eight floors from एक (1) to करोड़ (1,00,00,000), each floor × 10, with the two named Indian floors — लाख at 10⁵ and करोड़ at 10⁷ = 100 lakh — highlighted.', svg: hin2EFig4('The lakh crore tower of Hindi showing eight floors from ek 1 to krod 1,00,00,000, each floor ten times the one below, with lakh at 10 to the fifth 1,00,000 and crore at 10 to the seventh 1,00,00,000 highlighted and a times 100 brace linking them') },
    { kind: 'para', text: 'The tower above the ladder has two named floors, and they are the whole Indian big-number vocabulary up to astronomical sizes. लाख (lākh, from Sanskrit लक्ष lakṣa) is 100,000 — 10⁵ — written 1,00,000, and it is the floor where the Indian comma law\u2019s first extra group appears. करोड़ (karoṛ, from Sanskrit कोटि koṭi) is 10,000,000 — 10⁷ — written 1,00,00,000, and the census pins its relation to लाख as pure arithmetic: करोड़ = 100 × लाख (100 lakh, 100,00,000 → one crore). Between them sits दस लाख (das lākh, ten lakh) = 10⁶ = 10,00,000 — a POWER WORD plus power word, not a new name, which is why the tower\u2019s floors are named 1, 100, लाख and करोड़ and nothing else. Above करोड़ the register continues with अरब (arab) at 10⁹ and खरब (kharab) at 10¹¹, but school exams stop at करोड़; the tower\u2019s exam-relevant span is एक through एक करोड़.' },
    { kind: 'para', text: 'The tower explains the comma law instead of merely describing it. Because Hindi\u2019s named floors sit at 10³ (हज़ार), 10⁵ (लाख) and 10⁷ (करोड़), the spoken language groups digits at widths 3, then 2, then 2 — and the commas simply shadow the speech. Read 98,76,543 aloud: अट्ठानवे लाख (aṭhānave lākh, 98 lakh) — the first group reads against the 10⁵ floor; छिहत्तर हज़ार (chihattar hazār, 76 thousand) — the second group reads against the 10³ floor; पाँच सौ तैंतालीस (pāṃc sau taiṃtālīs) — the tail reads in hundreds. International commas would demand three-then-three-then-three reading units that no Hindi power word names. The pairing is why the same number reads so differently in the two conventions: 12,34,567 is 8 Hindi words but "one million two hundred thirty-four thousand five hundred sixty-seven" is 10 English ones — and the Hindi reading keeps its groups aligned with its grammar.' },
    { kind: 'callout', tone: 'insight', title: 'शून्य, the tower, and the comma machine are one design', text: 'Stand back and the lesson\u2019s three engines are one design. शून्य (0) makes place-value writing possible: a column can exist and mean nothing. The tower names the columns Hindi cares about (हज़ार, लाख, करोड़ — floors at 10³, 10⁵, 10⁷). The comma machine writes group boundaries exactly where those named floors sit. Nothing about this is exotic mathematics — it is the same decimal idea the world shares — but the FLOOR NAMES are Indian, so the group boundaries are Indian, so the commas are Indian. When a news headline writes 1,00,00,000 डोज़ वैक्सीन (one crore vaccine doses), it is शून्य\u2019s null holding seven places, the tower naming the seventh, and the comma law cutting the number where the words cut it. Three engines, one inheritance.' },
    { kind: 'heading', text: 'Ordinals: The Four Rebels and the -vāṃ Class' },
    { kind: 'para', text: 'Cardinals count; ordinals order — and Hindi builds the ordinal list from the cardinal list with one honest split. The first four ordinals are outright rebels, unrelated in shape to their cardinals: 1st is पहला (pahalā), not एक-something; 2nd is दूसरा (dūsrā); 3rd is तीसरा (tīsrā); 4th is चौथा (cauthā). From 5th upward a class emerges — the -vāṃ class, stamped by its -वाँ (vāṃ) ending: पाँचवाँ (pāṃcvāṃ) 5th, सातवाँ (sātvāṃ) 7th, नौवाँ (nauvāṃ) 9th, दसवाँ (dasvāṃ) 10th. Two members of the class fuse harder than the stamp suggests: 6th is छठा (chaṭhā — छह\u2019s h hardened to retroflex ठ, the -वाँ worn away entirely), and 8th is आठवाँ (āṭhvāṃ — the ठ visible, the linker व doing the welding). So the census states the split exactly: FOUR rebels memorised whole (पहला दूसरा तीसरा चौथा), a SIX-member class derivable from 5-10 with the -vāṃ stamp and two heavy fusions (छठा, आठवाँ).' },
    { kind: 'table', caption: 'Table 5 — The ordinal census 1-10: cardinals against ordinals, masculine and feminine, with the derivation visible where it exists.', head: ['Number', 'Cardinal', 'Ordinal (m)', 'Ordinal (f)', 'IAST + derivation note'], rows: [
      ['1st', 'एक (ek)', 'पहला', 'पहली', 'pahalā / pahalī — rebel, no derivation'],
      ['2nd', 'दो (do)', 'दूसरा', 'दूसरी', 'dūsrā / dūsrī — rebel'],
      ['3rd', 'तीन (tīn)', 'तीसरा', 'तीसरी', 'tīsrā / tīsrī — rebel (echoes the rung तीस by accident)'],
      ['4th', 'चार (cār)', 'चौथा', 'चौथी', 'cauthā / cauthī — rebel'],
      ['5th', 'पाँच (pāṃc)', 'पाँचवाँ', 'पाँचवी', 'pāṃcvāṃ / pāṃcvī — the -vāṃ stamp; f swaps वाँ → वी'],
      ['6th', 'छह (chah)', 'छठा', 'छठी', 'chaṭhā / chaṭhī — heavy fusion: h → ठ, stamp worn off'],
      ['7th', 'सात (sāt)', 'सातवाँ', 'सातवी', 'sātvāṃ / sātvī — transparent'],
      ['8th', 'आठ (āṭh)', 'आठवाँ', 'आठवी', 'āṭhvāṃ / āṭhvī — linker व welds the ठ'],
      ['9th', 'नौ (nau)', 'नौवाँ', 'नौवी', 'nauvāṃ / nauvī — transparent'],
      ['10th', 'दस (das)', 'दसवाँ', 'दसवी', 'dasvāṃ / dasvī — transparent'],
    ] },
    { kind: 'para', text: 'Ordinals are adjectives — they agree with their noun through the same four-cell grid lesson 2.4 taught, and the census pins the feminine pair: पाँचवाँ (pāṃcvāṃ, masculine) becomes पाँचवी (pāṃcvī, feminine). The pattern is uniform: the masculine -वाँ (or -ा of the rebels) swaps to -वी (or -ी) — पहला → पहली, दूसरा → दूसरी, तीसरा → तीसरी, चौथा → चौथी, पाँचवाँ → पाँचवी, छठा → छठी, सातवाँ → सातवी, आठवाँ → आठवी, नौवाँ → नौवी, दसवाँ → दसवी. In use: पहला लड़का (pahalā larkā, the first boy) vs पहली लड़की (pahalī larkī, the first girl); दसवाँ दरवाज़ा (dasvāṃ darvāzā, the tenth door) vs दसवीं मंज़िल (dasvīṃ manzil, the tenth floor — note the oblique -ीं before में: दसवीं मंज़िल पर, dasvīṃ manzil par, on the tenth floor). Two bonus register items: the formal Sanskrit ordinals (प्रथम pratham, द्वितीय dvitīya, तृतीय tṛtīya, चतुर्थ caturth) survive in news and exam registers exactly where the rebels feel too casual — प्रथम पुरस्कार (pratham puraskār, first prize).' },
    { kind: 'heading', text: 'The Number + Nominal Laws' },
    { kind: 'para', text: 'Numbers are not postpositions — they stand BEFORE their noun in the direct case, and they change what the noun must look like. The plural law: एक keeps its noun singular (एक लड़का, ek larkā, one boy), and every number from 2 up takes the DIRECT PLURAL — दो लड़के (do larke, two boys), तीन लड़कियाँ (tīn larkiyāṃ, three girls), चार किताबें (cār kitābeṃ, four books). Direct plural, not oblique: the numerals are not postpositions, so no oblique pull ever runs — दो लड़कों as a standalone count phrase is wrong (लड़कों belongs to phrases like दो लड़कों की किताबें, where the genitive pulls the oblique and the census of lesson 2.2 takes over). The counted noun also never takes a unit word in the count sense (दो लड़के, never दो लड़को-unit constructions) — the number and the noun stand bare, number first, noun second.' },
    { kind: 'para', text: 'The measure-singular law is the census\u2019s quiet exception, and it is beautifully systematic: when a number counts a MEASURE UNIT, the unit stays singular — दस किलो चावल (das kilo cāval, ten kilos of rice), पाँच किलोमीटर (pāṃc kilomīṭar, five kilometres), पंद्रह रुपया in older register (modern speech prefers पंद्रह रुपये for currency, but किलो, मीटर, लीटर, किलोमीटर, डोज़ hold their singular against any number). The law explains itself: the unit is not being counted as an object — it is measuring the mass, length or volume of one undivided stuff (चावल is itself a mass noun with no plural). Contrast the count law directly: दस किलो चावल (measure — singular किलो) but दस केले (das kele, ten bananas — count — plural). The exam trap is to pluralise the measure unit (दस किलों चावल) exactly as the plural law trains you to; the two laws split cleanly on the count/measure boundary, and the boundary is learnable in one sentence: things you can pick up individually pluralise; stuff you pour, weigh or travel through does not.' },
    { kind: 'callout', tone: 'warn', title: 'The three traps the number+nominal laws set', text: 'Trap one: pluralising the measure unit — दस किलों चावल is the classic error; the measure-singular law holds (दस किलो चावल), while the count law still pluralises things (दस केले). Trap two: oblique-ing the counted noun — दो लड़कों आए is impossible; numerals take the direct plural (दो लड़के आए, do larke āe), and only a postposition later in the phrase (दो लड़कों में) may pull the oblique. Trap three: singular after 2+ — तीन लड़का fails the plural law (तीन लड़कियाँ, तीन लड़के); एक is the ONLY number that keeps a singular noun. The repair routine is always the same: ask count or measure (plural vs singular unit), then ask postposition or bare numeral (oblique vs direct).' },
    { kind: 'list', items: [
      'दस किलो चावल (das kilo cāval) — measure unit singular at 10: the law, live.',
      'पाँच किलोमीटर (pāṃc kilomīṭar) — the unit rides singular under any numeral.',
      'दो लड़के (do larke) — direct plural after 2; no oblique, no postposition.',
      'तीन लड़कियाँ (tīn larkiyāṃ) — the f plural iyāṃ under a numeral, still direct.',
      'दसवीं मंज़िल पर (dasvīṃ manzil par) — ordinal feminine + oblique -ीं before the postposition.',
      'पाँचवाँ खिलाड़ी (pāṃcvāṃ khilāṛī) — the -vāṃ class ordinal on a masculine noun.',
    ] },
    { kind: 'para', text: 'The chapter closes here, and this lesson is its payoff: the nouns of 2.1, the case machinery of 2.2, the pronoun register of 2.3 and the adjective agreement of 2.4 all have something to count, and the census of this lesson supplies it. Read any Hindi sentence aloud now and every engine you own runs in one pass — the noun\u2019s gender and its echoes, the postposition\u2019s oblique pull, the pronoun\u2019s tier, the adjective\u2019s grid, and the number that decides whether the noun stands singular, plural, or measure-singular. The 30-word counting base (11 atoms, 10 teens, 9 rungs), the 7-member un- family with its 2 breakers, the 2-2-…-3 comma fingerprint and the ten ordinals are the load-bearing numbers of that pass; drill the four figures until the words fire before the digits finish printing.' },
    { kind: 'terms', items: [
      { term: 'गिनती (ginatī)', def: 'The counting drill — the classroom word for reciting 1 to 100 and the umbrella term for this lesson\u2019s census: 11 atoms + 10 teens + 9 rungs, drilled frontwards and back.' },
      { term: 'cardinal (गणना संख्या, gananā saṃkhyā)', def: 'A number that counts how many: दो लड़के (do larke, two boys). Hindi\u2019s cardinals compose from atoms, teens and the tens ladder, plus the un- family and its breakers.' },
      { term: 'the tens ladder', def: 'The 9 rungs बीस 20, तीस 30, चालीस 40, पचास 50, साठ 60, सत्तर 70, अस्सी 80, नब्बे 90, सौ 100 — the spine of the 0-100 span; पचास, सत्तर and सौ are the census\u2019s pinned spot-checks.' },
      { term: 'the un- machine (उन्, un)', def: 'The minus-one law: one step left of each rung from 20 to 80 lives a un- word — 19 उन्नीस, 29 उनतीस, 39 उनतालीस, 49 उनचास, 59 उनसठ, 69 उनहत्तर, 79 उन्यासी — and every member\u2019s n+1 is a tens word.' },
      { term: 'the breakers (89, 99)', def: 'The un- machine\u2019s two refusals: 89 is नवासी (navāsī), not उननब्बे; 99 is निन्यानवे (ninyānave), not उनसौ. Analogy overrode the law exactly twice.' },
      { term: 'लाख (lākh)', def: '100,000 = 10⁵, written 1,00,000. From Sanskrit लक्ष (lakṣa); the word travelled into English as "lakh". The floor where the Indian comma law grows its first 2-wide group.' },
      { term: 'करोड़ (karoṛ)', def: '10,000,000 = 10⁷ = 100 × लाख (100 lakh), written 1,00,00,000. From Sanskrit कोटि (koṭi); English borrowed it as "crore". The tower\u2019s highest exam-relevant floor.' },
      { term: 'the Indian comma law', def: 'Group the last 3 digits, then pairs of 2 from the right, comma-join — fingerprint 2-2-…-2-3. Pinned: 100000 → 1,00,000; 10000000 → 1,00,00,000; 1234567 → 12,34,567; 2500000 → 25,00,000.' },
      { term: 'ordinal (क्रमवाचक, kramavācak)', def: 'A position word: पहला (first) दूसरा तीसरा चौथा are the four rebels; 5-10 run the -vāṃ class (पाँचवाँ, छठा, सातवाँ, आठवाँ, नौवाँ, दसवाँ). Ordinals agree like adjectives: पाँचवाँ m / पाँचवी f.' },
      { term: 'the measure-singular law', def: 'A numeral + measure unit keeps the unit singular: दस किलो चावल (das kilo cāval), पाँच किलोमीटर. Contrast the count law: दस केले (das kele) — things pluralise, poured stuff does not.' },
    ] },
    { kind: 'quiz', title: 'The Number Census Check', items: [
      {
        q: 'Which of these five numbers is named by the un- minus-one machine — that is, which word exists because its number\u2019s n+1 is a tens word?',
        options: ['अस्सी (assī, 80)', 'नवासी (navāsī, 89)', 'सत्तर (sattar, 70)', 'निन्यानवे (ninyānave, 99)', 'उनहत्तर (unhattar, 69)'],
        answer: 4,
        explain: 'उनहत्तर (unhattar) is 69, and 69 + 1 = 70 = सत्तर, a ladder rung — the family\u2019s membership test passes, so the un- machine names it. Options 1 and 3 are the two BREAKERS: 89 नवासी and 99 निन्यानवे are exactly the numbers where the machine refuses (89 + 1 = 90 = नब्बे and 99 + 1 = 100 = सौ are rungs, yet no un- word exists — उननब्बे and उनसौ are not words). Options 0 and 2 are ladder rungs themselves, not satellites: the machine names numbers BELOW rungs, never the rungs.',
      },
      {
        q: 'The Indian comma law runs on 1234567. What does it print?',
        options: ['1,234,567 — three-then-three-then-three, the international law', '123,45,67 — first three, then pairs walking left', '12,34,567 — last 3 as the tail, then pairs of 2 from the right', '12,345,67 — pairs of two with a 3-wide middle', '1234567 — no commas until ten digits'],
        answer: 2,
        explain: 'The machine\u2019s recipe: split off the last 3 digits (1234 | 567), group the head in pairs of 2 from the right (12 | 34 | 567), comma-join → 12,34,567 — twelve lakh thirty-four thousand five hundred sixty-seven. Option 0 is the international law (1,234,567), which Hindi does not use. Options 1 and 3 violate the fingerprint — the tail must be 3 wide and every other group 2 wide. Option 4 is false: commas appear from the fourth digit upward, which is why 1,00,000 and 12,34,567 carry them.',
      },
      {
        q: 'How many rungs does the tens ladder carry, from बीस (20) up to and including सौ (100)?',
        options: ['9', '10', '11', '8', '7'],
        answer: 0,
        explain: 'Exactly 9: बीस 20, तीस 30, चालीस 40, पचास 50, साठ 60, सत्तर 70, अस्सी 80, नब्बे 90, सौ 100. Count them aloud and the arithmetic is (100 − 20)/10 + 1 = 9 — the rungs are the multiples of ten from 20 to 100 inclusive. Option 2 wrongly absorbs the 11 atoms (शून्य through दस live below the ladder); option 1 wrongly absorbs the teens, whose band ends at उन्नीस (19) with बीस already a rung; option 3 drops सौ as if the ladder stopped at नब्बे; option 4 confuses the ladder with the 7-member un- family.',
      },
      {
        q: 'पाँचवाँ (pāṃcvāṃ, fifth) must agree with a feminine noun. What does it become?',
        options: ['पाँचवाँ stays unchanged — ordinals are invariant', 'पाँचवी (pāṃcvī)', 'पाँचवें (pāṃcveṃ)', 'पाँच (pāṃc) — the cardinal stands in for the ordinal', 'पाँचवाँनी'],
        answer: 1,
        explain: 'Ordinals are adjectives: the masculine -वाँ swaps to feminine -वी, giving पाँचवी (pāṃcvī) — पाँचवी लड़की (the fifth girl), पाँचवी मंज़िल (the fifth floor). Option 0 is the invariant trap: only the invariant adjectives of lesson 2.4 (ख़राब, मुश्किल…) never move — पाँचवाँ is not one of them. Option 2 is a phantom form (पाँचवें exists only as a masc oblique, e.g. पाँचवें दिन, on the fifth day — not a feminine form). Option 3 confuses cardinal with ordinal: पाँच counts, पाँचवी orders. Option 4 invents a suffix no register carries.',
      },
      {
        q: 'दस किलो चावल (das kilo cāval) is grammatical. Which law of this lesson does it demonstrate?',
        options: ['the plural law — 2+ pluralises every noun, so किलो should be किलों and the sentence is wrong', 'the genitive cascade — किलो agrees with चावल\u2019s gender', 'the oblique pull — the noun after a numeral always stands oblique', 'एक\u2019s singular law stretched to cover ten', 'the measure-singular law — a numeral + measure unit keeps the unit singular'],
        answer: 4,
        explain: 'दस किलो चावल is the measure-singular law, live: किलो is a measure unit (kilogram), and measure units stay singular under any numeral — पाँच किलोमीटर, बीस लीटर, दस किलो. Option 0 misfires the plural law, which governs COUNT nouns (दस केले, ten bananas) — poured stuff (चावल) and its units do not pluralise. Option 1 confuses the numeral with the genitive of lesson 2.2: nothing possesses anything here. Option 2 misfires the oblique: bare numerals take the direct case (दो लड़के); only a postposition later in the phrase pulls an oblique. Option 3 inverts the scope: एक\u2019s singular law is about the COUNTED NOUN (एक लड़का), and ten is precisely where it stops applying.',
      },
    ] },
    { kind: 'exercises', title: 'The Number Census Drills', sets: [
      { level: 'L1', questions: [
        {
          q: 'Write the eleven atoms of Hindi counting (0-10) in Devanagari with IAST, and name the one number word that keeps its noun singular.',
          solution: [
            'Split the task: eleven words, digit order 0 through 10, each with its romanisation.',
            'Take the atoms one by one: 0 शून्य (śūnya), 1 एक (ek), 2 दो (do), 3 तीन (tīn), 4 चार (cār), 5 पाँच (pāṃc), 6 छह (chah), 7 सात (sāt), 8 आठ (āṭh), 9 नौ (nau), 10 दस (das).',
            'Check the count: eleven words, not ten — Hindi counts the null शून्य as a full atom of the list.',
            'Now, the singular question: scan the number + nominal laws — every atom above 1 takes a plural noun (दो लड़के, तीन लड़कियाँ), but एक keeps the singular (एक लड़का, ek larkā).',
            'Hence the list stands complete with एक (ek) named as the only singular-keeping number word.',
          ],
          answer: 'शून्य (śūnya) 0, एक (ek) 1, दो (do) 2, तीन (tīn) 3, चार (cār) 4, पाँच (pāṃc) 5, छह (chah) 6, सात (sāt) 7, आठ (āṭh) 8, नौ (nau) 9, दस (das) 10 — and एक (ek) alone keeps its noun singular.',
        },
        {
          q: 'दो लड़के (do larke) and तीन लड़कियाँ (tīn larkiyāṃ) are grammatical, but दो लड़कों आए and तीन लड़का are not. Diagnose both failures against the number + nominal laws.',
          solution: [
            'Split the two failures by which law each one violates.',
            'Take दो लड़कों आए: the numeral 2 plus a noun must stand in the DIRECT plural — लड़कों is the oblique plural, and no postposition sits in the phrase to pull it.',
            'Repair: दो लड़के आए (do larke āe, two boys came) — direct plural, bare numeral, no oblique pull.',
            'Now, तीन लड़का: the plural law says every number from 2 up takes the direct plural, and लड़का is masculine singular.',
            'Repair: तीन लड़के (tīn larke, three boys) — or, with a feminine noun, तीन लड़कियाँ (tīn larkiyāṃ, three girls), the direct f plural.',
            'Hence the two laws named and applied: bare numerals take the direct plural (never oblique), and 2+ always pluralises the counted noun (only एक keeps a singular).',
          ],
          answer: 'दो लड़के आए — the numeral takes the DIRECT plural (लड़कों is oblique with no postposition present); तीन लड़के / तीन लड़कियाँ — 2+ must pluralise the counted noun.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Write 21, 25 and 28 in Devanagari, and defend each spelling against its most tempting wrong form.',
          solution: [
            'Split the task into the twenties column: all three sit in the बीस (20) band, built by the welder — atom first, rung-word fused second.',
            'Take 21: एक + बीस welds with a doubled क and long ई → इक्कीस (ikkīs). The tempting wrong form इकबीस leaves the seam unwelded; the real word has consumed both atoms\u2019 shapes.',
            'Now, 25: पाँच + बीस welds to पच्चीस (paccīs) — the nasal of पाँच is consumed entirely, the च doubles. पाँचबीस is impossible; पाच्चीस misspells the fusion.',
            'Now, 28: आठ + बीस\u2019s band gives अट्ठाईस (aṭṭhāīs) — the ठ of आठ doubles into the weld, and the band\u2019s tail shows its ईस. आठबीस is the wrong form.',
            'Hence the three words with their defences: इक्कीस 21, पच्चीस 25, अट्ठाईस 28 — welds, not weldless compounds.',
          ],
          answer: '21 इक्कीस (ikkīs), 25 पच्चीस (paccīs), 28 अट्ठाईस (aṭṭhāīs) — the atom fuses into the band (doubled क, doubled च, doubled ठ); इकबीस / पाँचबीस / आठबीस are all wrong.',
        },
        {
          q: 'Run the Indian comma machine on 100000 and 2500000, showing the groups at each step, and name the power word each format reads against.',
          solution: [
            'Split each input by the recipe: last 3 digits off, then pairs of 2 from the right, then comma-join.',
            'Take 100000: last 3 off → 100 | 000. The head 100 splits into a pair and a leftover leading digit → 1 | 00 | 000. Comma-join → 1,00,000.',
            'Name the format: 1,00,000 is the lakh format — एक लाख (ek lākh), the 10⁵ floor of the tower.',
            'Now, 2500000: last 3 off → 2500 | 000. The head 2500 splits → 25 | 00 | 000. Comma-join → 25,00,000.',
            'Name that format: 25,00,000 is पच्चीस लाख (paccīs lākh, twenty-five lakh) — the same 10⁵ floor, twenty-five of them.',
            'Check the fingerprint on both outputs: tail 3 wide, all other groups 2 wide, leading group 1-2 wide — the 2-2-…-3 shape holds.',
            'Hence both conversions with their floors: 100000 → 1,00,000 (एक लाख) and 2500000 → 25,00,000 (पच्चीस लाख).',
          ],
          answer: '100000 → 1,00,000 (एक लाख, the 10⁵ floor); 2500000 → 25,00,000 (पच्चीस लाख) — both with the 2-2-…-3 fingerprint.',
          figures: [{ caption: 'The Indian comma machine compact: last 3 off, then pairs of 2 — 100000 becomes 1,00,000 and 1234567 becomes 12,34,567, each tail 3 wide and each other group 2 wide.', svg: hin2ESol2('The compact Indian comma machine showing 100000 splitting into 1 00 000 and joining as 1,00,000, and 1234567 splitting into 12 34 567 and joining as 12,34,567') }],
        },
        {
          q: 'Give the ordinals for 1 through 5 in Devanagari, masculine and feminine, and say which of them are rebels (no derivation) and which carry the -vāṃ stamp.',
          solution: [
            'Split the span 1-5 at the census\u2019s boundary: 1-4 are rebels, 5 opens the -vāṃ class.',
            'Take the rebels: 1st पहला (pahalā) / पहली (pahalī); 2nd दूसरा (dūsrā) / दूसरी (dūsrī); 3rd तीसरा (tīsrā) / तीसरी (tīsrī); 4th चौथा (cauthā) / चौथी (cauthī) — none derivable from एक, दो, तीन, चार.',
            'Now, 5th: the cardinal पाँच (pāṃc) takes the -vāṃ stamp → masculine पाँचवाँ (pāṃcvāṃ), and the feminine swaps वाँ → वी → पाँचवी (pāṃcvī).',
            'Check the agreement engine: the masculine forms end -ा / -वाँ, the feminine forms end -ी / -वी — the same four-cell echo lesson 2.4\u2019s adjectives run.',
            'Hence the list with its split named: four rebels (पहला दूसरा तीसरा चौथा) memorised whole, one stamped form (पाँचवाँ / पाँचवी) derived.',
          ],
          answer: 'पहला/पहली, दूसरा/दूसरी, तीसरा/तीसरी, चौथा/चौथी — rebels; पाँचवाँ/पाँचवी — the first -vāṃ form, feminine by the वाँ → वी swap.',
          figures: [{ caption: 'The ordinal picker, 1-10 in two bins: the four rebels (पहला दूसरा तीसरा चौथा) memorised whole, and the -vāṃ class (पाँचवाँ छठा सातवाँ आठवाँ नौवाँ दसवाँ) derived from 5-10.', svg: hin2ESol3('The ordinal picker of Hindi showing the four irregular ordinals pahalaa doosraa teesraa chauthaa in one bin and the vaam class paanchavaan chhathaa saatvaan aathvaan nauvaan dasvaan in another') }],
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Derive the words for 39 and 69 from the tens ladder, and verify each against its n+1 tens word.',
          solution: [
            'Split the two numbers into their bands: 39 sits one step below the rung चालीस (40); 69 sits one step below the rung सत्तर (70).',
            'Check membership for 39: 39 + 1 = 40 = चालीस, a ladder rung — the un- machine must name this slot.',
            'Fuse: उन् (un, one less) + the worn band tail gives उनतालीस (untālīs) — the census\u2019s third member.',
            'Now, 69: 69 + 1 = 70 = सत्तर, again a rung — fuse उन् + the सत्तर tail → उनहत्तर (unhattar), the census\u2019s sixth member.',
            'Reject the rivals: नौ + चालीस and नौ + सत्तर weld nothing — the 9-slot from 20 to 80 belongs to the un- machine, never to the atom नौ.',
            'Hence 39 = उनतालीस (verified by चालीस) and 69 = उनहत्तर (verified by सत्तर) — two derivations, one machine.',
          ],
          answer: '39 उनतालीस (untālīs — 39 + 1 = चालीस) and 69 उनहत्तर (unhattar — 69 + 1 = सत्तर): both members verified by the n+1 rung test.',
          figures: [{ caption: 'The un- machine audited twice: सत्तर (70) minus 1 gives 69 उनहत्तar — a PASS; नब्बे (90) minus 1 gives 89, where the machine refuses and the breaker नवासी stands.', svg: hin2ESol1('The un machine audited twice showing sattar 70 minus 1 giving 69 unhatter as a pass and nabbe 90 minus 1 giving 89 where the machine refuses and the breaker navasi stands') }],
        },
        {
          q: 'Read 98,76,543 aloud in Hindi words, group by group, naming the power word each group reads against.',
          solution: [
            'Split the number by its commas: 98,76,543 = group 98, group 76, tail 543 — the 2-2-3 fingerprint already visible.',
            'Take the first group against the 10⁵ floor: 98 = अट्ठानवे (aṭhānave) → अट्ठानवे लाख (aṭhānave lākh, ninety-eight lakh).',
            'Now, the second group against the 10³ floor: 76 = छिहत्तर (chihattar) → छिहत्तर हज़ार (chihattar hazār, seventy-six thousand).',
            'Now, the tail in hundreds: 543 = पाँच सौ तैंतालीस (pāṃc sau taiṃtālīs) — five hundred forty-three, with 43 = तैंतालीस from the चालीस band.',
            'Assemble largest first: अट्ठानवे लाख छिहत्तर हज़ार पाँच सौ तैंतालीस (aṭhānave lākh chihattar hazār pāṃc sau taiṃtālīs).',
            'Audit the commas against the words: three groups, three power-word slots (लाख, हज़ार, and the bare tail) — the commas cut where the speech cuts.',
          ],
          answer: '98,76,543 = अट्ठानवे लाख छिहत्तर हज़ार पाँच सौ तैंतालीस (aṭhānave lākh chihattar hazār pāṃc sau taiṃtālīs) — lakh group, thousand group, bare tail.',
        },
        {
          q: 'Reproduce the full tens ladder — 20 through 100 — in Devanagari with digits, and confirm the census count of 9 rungs.',
          solution: [
            'Split the ladder into its span: multiples of ten from बीस (20) through सौ (100) inclusive.',
            'Take the rungs in order: बीस (bīs) 20, तीस (tīs) 30, चालीस (cālīs) 40, पचास (pacās) 50, साठ (sāṭh) 60, सत्तर (sattar) 70, अस्सी (assī) 80, नब्बे (nabbe) 90, सौ (sau) 100.',
            'Count the list: nine words — the census\u2019s pinned count, verifiable by (100 − 20)/10 + 1 = 9.',
            'Check the pinned spot-checks: पचास must be 50 (not पचास = 45 by sound-alike panic) and सत्तर must be 70 (doubled त, no nasal), सौ must be 100 (the ceiling rung).',
            'Notice what the ladder is not: the teens (ग्यारह…उन्नीस) are NOT rungs — the band ends at 19, one word early, because बीस already belongs to the ladder.',
            'Hence the ladder stands reproduced, nine rungs, census count confirmed.',
          ],
          answer: 'बीस 20, तीस 30, चालीस 40, पचास 50, साठ 60, सत्तर 70, अस्सी 80, नब्बे 90, सौ 100 — 9 rungs, with पचास = 50, सत्तर = 70 and सौ = 100 as the spot-checks.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Exam-style gap-fill with justification — choose the correct form and name the governing law: (a) मेज़ पर ___ किताबें हैं (दो / दोनों दर्जन — pick the numeral and the noun shape) (b) बाज़ार से ___ किलो चावल लाओ (दस किलो / दस किलों) (c) पहली मंज़िल पर ___ दरवाज़ा है (पाँचवाँ / पाँचवी).',
          solution: [
            'Split the three gaps by the law each one tests: count-noun plural, measure-unit singular, ordinal agreement.',
            'Take (a): the numeral दो (two) before a count noun takes the DIRECT plural — दो किताबें (do kitābeṃ); no oblique pull exists, so the direct f plural किताबें stands: मेज़ पर दो किताबें हैं.',
            'Take (b): किलो is a measure unit, and the measure-singular law keeps units singular under any numeral — दस किलो चावल (das kilo cāval). दस किलों is the classic wrong form, the plural law overreaching into the measure world.',
            'Take (c): दरवाज़ा (darvāzā, door) is masculine, so the ordinal takes the masculine -vāṃ form — पाँचवाँ दरवाज़ा (pāṃcvāṃ darvāzā). पाँचवी would agree with a feminine noun (पाँचवी मंज़िल).',
            'Name the three laws in one line: 2+ pluralises count nouns; measure units stay singular; ordinals agree like adjectives.',
            'Hence the answers: (a) दो किताबें (b) दस किलो चावल (c) पाँचवाँ दरवाज़ा.',
          ],
          answer: '(a) दो किताबें — direct plural after the numeral; (b) दस किलो चावल — measure-singular; (c) पाँचवाँ दरवाज़ा — masculine -vāṃ agreement.',
        },
        {
          q: 'Convert 9876543 to the Indian comma format step by step, then split it into its lakh and thousand readings.',
          solution: [
            'Split off the last 3 digits: 9876543 → 9876 | 543.',
            'Group the head 9876 in pairs of 2 from the right: 98 | 76, with the leading pair standing alone.',
            'Comma-join: 98 | 76 | 543 → 98,76,543.',
            'Check the fingerprint: tail 543 is 3 wide, groups 98 and 76 are 2 wide — the 2-2-3 shape holds.',
            'Now, the readings: 98 against the 10⁵ floor is अट्ठानवे लाख (aṭhānave lākh, ninety-eight lakh); 76 against the 10³ floor is छिहत्तर हज़ार (chihattar hazār); 543 in the tail is पाँच सौ तैंतालीस (pāṃc sau taiṃtālīs).',
            'Hence the full reading: अट्ठानवे लाख छिहत्तर हज़ार पाँच सौ तैंतालीस — and the international contrast stands at 9,876,543, three groups of three.',
          ],
          answer: '9876543 → 98,76,543 = अट्ठानवे लाख छिहत्तर हज़ार पाँच सौ तैंतालीस (aṭhānave lākh chihattar hazār pāṃc sau taiṃtālīs).',
        },
        {
          q: 'A drill sheet lists 89 as उननब्बे and 99 as उनसौ. Audit both items against the census and repair them, then place each repaired number in a price phrase.',
          solution: [
            'Split the audit into the two items and run the un- machine\u2019s membership test on each.',
            'Take 89: the test asks whether 89 + 1 = 90 = नब्बे licenses a un- word — it licenses the SLOT, but this slot is one of the census\u2019s two BREAKERS: the word is नवासी (navāsī), and उननब्बे does not exist.',
            'Repair item one: 89 = नवासी (navāsī).',
            'Now, 99: the slot is the second breaker — 99 + 1 = 100 = सौ, yet the word is निन्यानवे (ninyānave), a heavy fusion, and उनसौ does not exist.',
            'Repair item two: 99 = निन्यानवे (ninyānave).',
            'Place them in price phrases: नवासी रुपये (navāsī rupaye, eighty-nine rupees) and निन्यानवे रुपये (ninyānave rupaye, ninety-nine rupees) — the two highest-stakes numbers in any market haggling session, both breaker-shaped.',
            'Hence the audit: the drill sheet taught two words that do not exist; the census\u2019s repair is नवासी and निन्यानवे.',
          ],
          answer: '89 = नवासी (navāsī) and 99 = निन्यानवे (ninyānave) — the two breakers; उननब्बे and उनसौ are not words in the standard register.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Comparative essay: Hindi reads 10000000 as एक करोड़ (ek karoṛ) while English reads it as ten million. Argue why the Indian comma law (last 3, then pairs of 2) is the honest punctuation for Hindi\u2019s number names, and give one domain where the international format still wins.',
          solution: [
            'Split the comparison into floors, groups and reading load.',
            'Take the floors: Hindi names its powers at हज़ार (10³), लाख (10⁵) and करोड़ (10⁷); English names them at thousand (10³), million (10⁶) and billion (10⁹). The floors sit at different heights, so the group boundaries that shadow the floors sit differently too.',
            'Now, the groups: Hindi\u2019s floor gaps are 3-2-2 (thousand to lakh is two digits, lakh to crore is two digits), so the comma law runs last-3-then-pairs — 1,00,00,000 cuts exactly where एक करोड़ speaks. English\u2019s floor gaps are 3-3-3, so its law runs all-threes — 10,000,000 cuts where ten million speaks.',
            'The verdict for Hindi: the Indian law is not tradition, it is ALIGNMENT — every comma sits at a power word, so reading is local: each comma\u2019s left group reads against exactly one named floor (अट्ठानवे लाख, छिहत्तर हज़ार, पाँच सौ तैंतालीस). The international format forces Hindi readers to convert a 3-3-3 cut into a 2-2-…-3 speech rhythm mid-sentence.',
            'Now, the honest concession: domains that talk to international software and standards — scientific notation, spreadsheet column widths, APIs — keep the all-threes format (or drop commas for spaces or the SI style), and 10000000 as 10,000,000 or 1.0 × 10⁷ travels better there.',
            'Hence the essay\u2019s spine: the Indian comma law is the written shadow of Hindi\u2019s spoken floors — करोड़ = 10⁷ = 100 × लाख — and the international format wins only where the floor names themselves are foreign.',
          ],
          answer: 'The Indian law mirrors Hindi\u2019s 3-2-2 floor gaps (हज़ार, लाख, करोड़): 1,00,00,000 cuts where एक करोड़ speaks — reading stays local. International 10,000,000 wins in software/standards contexts where floors are foreign.',
        },
        {
          q: 'System-design task: write the Indian comma machine as numbered pseudocode (input: a positive integer; output: its Indian comma string), then verify it on the census\u2019s four pinned inputs.',
          solution: [
            'Split the machine into its three moves: tail extraction, pair grouping, comma join.',
            'Write the pseudocode: (1) let s = the digits of n; (2) if s has 3 or fewer digits, print s — done; (3) tail = the last 3 digits of s; (4) head = the rest of s; (5) while head has more than 2 digits, peel its last 2 into a pair-group; (6) print head, then the pair-groups, then tail, joined by commas.',
            'Now, verify on 100000: tail = 000, head = 100 → peels one pair (00), leaving leading 1 → 1,00,000. PASS.',
            'Verify on 10000000: tail = 000, head = 10000 → peels 00, 00, leaving 1 → 1,00,00,000. PASS.',
            'Verify on 1234567: tail = 567, head = 1234 → peels 34, leaving 12 → 12,34,567. PASS.',
            'Verify on 2500000: tail = 000, head = 2500 → peels 00, leaving 25 → 25,00,000. PASS.',
            'Hence the machine: four verifications, zero failures — and the invariant to assert in code is the fingerprint itself (tail width 3, other groups width 2).',
          ],
          answer: 'Pseudocode: peel the last 3 as tail; peel the head into 2-wide groups from the right; comma-join. Verified: 100000 → 1,00,000; 10000000 → 1,00,00,000; 1234567 → 12,34,567; 2500000 → 25,00,000.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Column census: reproduce the full twenties column 21-29 (इक्कीस, बाईस, तेईस, चौबीस, पच्चीस, छब्बीस, सत्ताईस, अट्ठाईस, उनतीस) and argue, weld by weld, what the column proves about the welder\u2019s behaviour — then close the column with its un- member.',
          solution: [
            'Split the column into eight welded compounds and one un- member — 21 through 28 are welder output, 29 is the un- family\u2019s second slot.',
            'Take the welds in order: इक्कीस (ikkīs, 21 — एक\u2019s vowel consumed, क doubled), बाईस (bāīs, 22 — दो\u2019s ं surfaces as the long ई seam), तेईस (teīs, 23 — तीन\u2019s न drops before the ई), चौबीस (caubīs, 24 — चार\u2019s र softens to ौ), पच्चीस (paccīs, 25 — पाँच\u2019s nasal consumed, च doubled), छब्बीस (chabbīs, 26 — छह\u2019s h becomes the doubled ब\u2019s on-glide), सत्ताईस (sattāīs, 27 — सात\u2019s त doubles into the seam), अट्ठाईस (aṭṭhāīs, 28 — आठ\u2019s ठ doubles).',
            'Now, the pattern the welds prove: the welder NEVER leaves the atom intact — every atom\u2019s tail is reshaped (vowel consumed, nasal eaten, consonant doubled) before the band\u2019s -ईस tail; the rung\u2019s own ईस is the invariant survivor.',
            'Now, close the column: 29 = उनतीस (untīs) — the welder refuses the 9-slot and hands it to the un- machine, verified by 29 + 1 = 30 = तीस.',
            'Hence the column\u2019s census: eight welds with their atoms\u2019 casualties listed, one un- closer — the twenties column is the welder\u2019s full behaviour chart.',
          ],
          answer: 'इक्कीस 21, बाईस 22, तेईस 23, चौबीस 24, पच्चीस 25, छब्बीस 26, सत्ताईस 27, अट्ठाईस 28 — every weld reshapes the atom\u2019s tail and keeps the band\u2019s ईस; 29 उनतीस closes the column by the un- machine (29 + 1 = तीस).',
        },
        {
          q: 'Heritage essay: trace one arc from शून्य (śūnya) to the comma machine — how the null invented here made place-value writing possible, how लाख (Sanskrit लक्ष) and करोड़ (Sanskrit कोटि) named the floors, and how both words travelled into English — and close with what the 2-2-3 fingerprint preserves of that inheritance.',
          solution: [
            'Split the arc into three stations: the null, the floor names, the fingerprint.',
            'Take the null: Sanskrit mathematics named the placeholder शून्य (śūnya, empty) and made columns that could hold nothing — the precondition for place-value notation, carried into Arabic as ṣifr and into Latin then English as cipher and zero. Every zero inside 1,00,000 and 1,00,00,000 is that null at work.',
            'Now, the floor names: Sanskrit counted big in लक्ष (lakṣa, 100,000 = 10⁵) and कोटि (koṭi, 10,000,000 = 10⁷); Middle Indo-Aryan wore them to लाख (lākh) and करोड़ (karoṛ), and trade carried both into English — "lakh" survives in South-Asian English finance writing, "crore" in every budget headline from Delhi to Karachi to Dhaka.',
            'Now, the fingerprint: because the named floors sit at 10³, 10⁵ and 10⁷ (gaps of 3-2-2), the written commas shadow the speech — 2-2-…-3 — so 12,34,567 reads बारह लाख चौंतीस हज़ार पाँच सौ सड़सठ with every comma at a power word.',
            'Close the arc: the 2-2-3 fingerprint is not a typography habit but the visible trace of a 1,500-year inheritance — the null that holds the columns, the Sanskrit floors that name them, and the commas that cut the number exactly where the words cut it.',
            'Hence the thesis: read 1,00,00,000 and you are reading शून्य, लक्ष and कोटि in one line.',
          ],
          answer: 'शून्य → the null that holds every column; लक्ष → लाख → "lakh" (10⁵ = 1,00,000); कोटि → करोड़ → "crore" (10⁷ = 1,00,00,000 = 100 lakh); the 2-2-3 comma fingerprint preserves the whole arc in writing.',
        },
      ] },
    ] },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'nominal-system',
  title: 'The Nominal System',
  summary:
    'The noun\u2019s engine: the gender\u2019s logic (the patterns that predict — the ending\u2019s census — with the honest exceptions drilled: the jagah and the chattri families); the number\u2019s craft (the plural\u2019s markers by gender and ending); the case\u2019s postpositional engine (the vibhakti census — the ne, ko, se, ka/ki/ke, mein, par, se, tak, kaa\u2019s eight families with the agreement\u2019s cascade in the genitive chain); the pronouns\u2019 census (the main, ham/tum/aap\u2019s three-tier register, the demonstratives\u2019 ye-vo-ye-ve sets, the interrogatives\u2019 kaun-kyaa-kahaa); the adjectives\u2019s agreement (the two families — the -a inflecting and the invariant); and the postpositions\u2019 own grammar (the kaa\u2019s genitive inflection — the one that agrees).',
  status: 'complete',
  lessons: [lessonHin201, lessonHin202, lessonHin203, lessonHin204, lessonHin205],
}
