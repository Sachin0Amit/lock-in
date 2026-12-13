import type { Lesson } from '../../../src/data/library/types'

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
