import type { Lesson } from '../../../src/data/library/types'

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
