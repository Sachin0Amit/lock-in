import type { Lesson } from '../../../src/data/library/types'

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
