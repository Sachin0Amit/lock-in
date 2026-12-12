import type { Lesson } from '../../../src/data/library/types'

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
