import type { Lesson } from '../../../src/data/library/types'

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
