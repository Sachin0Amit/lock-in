import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat B palette + font — the DLD slate 11-hex set ONLY               */
/* ------------------------------------------------------------------ */
const c2B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f2B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2B = (v: number): number => Math.round(v * 10) / 10

const pol2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2B(x)}" y="${r2B(y)}" font-family="${f2B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol2BDot = (x: number, y: number, color = c2B.ink, r = 4): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const pol2BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2BBar = pol2BRect

const pol2BArrow = (x1: number, y1: number, x2: number, y2: number, color = c2B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol2BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2B(x2)},${r2B(y2)} ${r2B(bx + px * 4.5)},${r2B(by + py * 4.5)} ${r2B(bx - px * 4.5)},${r2B(by - py * 4.5)}" fill="${color}"/>`
}

const pol2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* number badge: dark ink on a light disc, the semantic colour on the RING; text >= 10.5 */
const pol2BBadge = (x: number, y: number, n: string, ring: string, r = 12): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${c2B.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol2BTxt(x, y + 4, n, 11.5, c2B.ink, 'middle', '700')

/* computed-width pill: label >= 9.5, width derived from the label itself */
const pol2BPill = (x: number, y: number, label: string, stroke = c2B.sep, ink = c2B.ink, fill = c2B.panel, size = 10.5): string => {
  const w = label.length * size * 0.64 + 18
  const h = size + 12
  return pol2BRrect(x, y, w, h, h / 2, fill, stroke, 1.6) +
    pol2BTxt(x + w / 2, y + h / 2 + size * 0.36, label, size, ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* B1 — the two-ladder census: ladder A 8 rungs vs ladder B 5 rungs, bottom 2 missing */
const pol2BFig1 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(pol2BTxt(440, 30, 'the two-ladder census: one rule, two structures', 13.5, c2B.ink, 'middle', '700'))
  /* ladder A — 8 rungs, all in place */
  p.push(pol2BPill(112, 52, 'ladder A \u2014 8 rungs, all in place', c2B.green, c2B.ink, c2B.panel, 10.5))
  const A_Y0 = 400, A_GAP = 30
  const rungsA: number[] = []
  for (let k = 0; k < 8; k++) rungsA.push(A_Y0 - k * A_GAP)
  p.push(pol2BLine(150, 108, 150, 412, c2B.ink, 2.4))
  p.push(pol2BLine(260, 108, 260, 412, c2B.ink, 2.4))
  for (const y of rungsA) p.push(pol2BLine(150, y, 260, y, c2B.teal, 3.2))
  p.push(pol2BBadge(205, 158, '8', c2B.green, 12))
  p.push(pol2BTxt(205, 134, 'rungs', 10.5, c2B.tealInk, 'middle'))
  /* ladder B — 5 rungs, the bottom 2 missing */
  p.push(pol2BPill(518, 52, 'ladder B \u2014 5 rungs, bottom 2 missing', c2B.amber, c2B.ink, c2B.panel, 10.5))
  const B_X1 = 560, B_X2 = 670
  p.push(pol2BLine(B_X1, 178, B_X1, 412, c2B.ink, 2.4))
  p.push(pol2BLine(B_X2, 178, B_X2, 412, c2B.ink, 2.4))
  /* the two missing bottom rungs: dashed ghosts */
  p.push(pol2BLine(B_X1, 400, B_X2, 400, c2B.red, 2, '6 5'))
  p.push(pol2BLine(B_X1, 370, B_X2, 370, c2B.red, 2, '6 5'))
  p.push(pol2BTxt(700, 404, 'missing', 10.5, c2B.red, 'start', '700'))
  p.push(pol2BTxt(700, 374, 'missing', 10.5, c2B.red, 'start', '700'))
  /* the 3 usable rungs */
  p.push(pol2BLine(B_X1, 340, B_X2, 340, c2B.amber, 3.2))
  p.push(pol2BLine(B_X1, 310, B_X2, 310, c2B.amber, 3.2))
  p.push(pol2BLine(B_X1, 280, B_X2, 280, c2B.amber, 3.2))
  p.push(pol2BBadge(615, 238, '3', c2B.amber, 12))
  p.push(pol2BTxt(615, 214, 'usable rungs', 10.5, c2B.tealInk, 'middle'))
  /* ground line + the shared rule */
  p.push(pol2BLine(90, 412, 790, 412, c2B.mid, 1.8))
  p.push(pol2BPill(347, 318, 'the same rule for both', c2B.sep, c2B.tealInk, c2B.white, 10.5))
  p.push(pol2BArrow(345, 346, 285, 362, c2B.mid, 1.8))
  p.push(pol2BArrow(515, 346, 575, 362, c2B.mid, 1.8))
  p.push(pol2BTxt(440, 440, 'formal equality sees ONE rule governing both contests \u2014 and is silent about the structure it inherits', 12.5, c2B.orange, 'middle', '700'))
  p.push(pol2BTxt(440, 458, 'ladder A carries a climber from the floor to rung 8; ladder B\u2019s climber from the floor can reach only rung 3', 11.5, c2B.tealInk, 'middle'))
  return pol2BSvg(W, H, o.aria, p)
}

/* B2 — the veil-of-ignorance panel: the chooser, the two cards, the computed read-outs */
const pol2BFig2 = (o: { aria: string }): string => {
  const W = 880, H = 480
  const p: string[] = []
  p.push(pol2BTxt(440, 30, 'the veil of ignorance: choose the world you cannot see yourself in', 13.5, c2B.ink, 'middle', '700'))
  /* the veil band */
  p.push(pol2BRrect(70, 56, 740, 62, 10, c2B.panel, c2B.sep, 1.6))
  for (let x = 110; x <= 770; x += 66) p.push(pol2BLine(x, 64, x, 110, c2B.mid, 1.4, '3 5'))
  p.push(pol2BTxt(440, 92, 'the veil \u2014 no knowledge of your class, talents, or fortune', 12, c2B.ink, 'middle', '700'))
  /* the chooser */
  p.push(`<circle cx="${r2B(440)}" cy="${r2B(166)}" r="14" fill="${c2B.white}" stroke="${c2B.ink}" stroke-width="2"/>`)
  p.push(pol2BRrect(420, 186, 40, 44, 14, c2B.panel, c2B.ink, 2))
  p.push(pol2BTxt(440, 250, 'knows the statistics, not the seat', 11.5, c2B.tealInk, 'middle'))
  p.push(pol2BArrow(415, 205, 252, 262, c2B.mid, 1.8))
  p.push(pol2BArrow(465, 205, 628, 262, c2B.mid, 1.8))
  /* W1 card */
  p.push(pol2BRrect(80, 270, 340, 170, 12, c2B.white, c2B.green, 2))
  p.push(pol2BTxt(250, 298, 'W1 (10, 10, 10)', 12.5, c2B.ink, 'middle', '700'))
  const barsW1: Array<[number, number, string]> = [[120, 30, 'P1'], [190, 30, 'P2'], [260, 30, 'P3']]
  for (const [x, v, name] of barsW1) {
    p.push(pol2BBar(x, 386 - v, 50, v, c2B.green, c2B.amber, 1.6))
    p.push(pol2BTxt(x + 25, 386 - v - 8, '10', 11, c2B.ink, 'middle', '700'))
    p.push(pol2BTxt(x + 25, 400, name, 10.5, c2B.tealInk, 'middle'))
  }
  p.push(pol2BPill(105, 406, 'avg 10', c2B.green, c2B.ink, c2B.panel, 10.5))
  p.push(pol2BPill(180, 406, 'min 10', c2B.green, c2B.ink, c2B.panel, 10.5))
  /* W2 card */
  p.push(pol2BRrect(460, 270, 340, 170, 12, c2B.white, c2B.amber, 2))
  p.push(pol2BTxt(630, 298, 'W2 (30, 10, 2)', 12.5, c2B.ink, 'middle', '700'))
  const barsW2: Array<[number, number, string]> = [[500, 90, 'P1'], [570, 30, 'P2'], [640, 6, 'P3']]
  for (const [x, v, name] of barsW2) {
    p.push(pol2BBar(x, 386 - v, 50, v, v === 6 ? c2B.red : c2B.amber, c2B.amber, 1.6))
    p.push(pol2BTxt(x + 25, 386 - v - 8, String(v), 11, c2B.ink, 'middle', '700'))
    p.push(pol2BTxt(x + 25, 400, name, 10.5, c2B.tealInk, 'middle'))
  }
  p.push(pol2BDot(692, 380, c2B.red, 4))
  p.push(pol2BPill(485, 406, 'avg 14', c2B.amber, c2B.ink, c2B.panel, 10.5))
  p.push(pol2BPill(560, 406, 'min 2', c2B.red, c2B.ink, c2B.panel, 10.5))
  /* verdict row */
  p.push(pol2BTxt(440, 456, 'the maximin picks W1 \u2014 its worst-off 10 beats W2\u2019s 2; the average picks W2 \u2014 14 beats 10', 12.5, c2B.orange, 'middle', '700'))
  p.push(pol2BTxt(440, 474, 'worst-off gap: 10 \u2212 2 = 8 thousand \u00b7 the divergence IS the lesson', 11.5, c2B.tealInk, 'middle'))
  return pol2BSvg(W, H, o.aria, p)
}

/* B3 — the entitlement chain: D1 -> mechanism -> D2, with the census strip */
const pol2BFig3 = (o: { aria: string }): string => {
  const W = 880, H = 430
  const p: string[] = []
  p.push(pol2BTxt(440, 30, 'the entitlement chain: from D1 to D2 by voluntary transfers', 13.5, c2B.ink, 'middle', '700'))
  /* D1 box */
  p.push(pol2BRrect(60, 80, 270, 110, 12, c2B.white, c2B.green, 2))
  p.push(pol2BTxt(195, 108, 'D1 \u2014 the season begins', 12.5, c2B.ink, 'middle', '700'))
  p.push(pol2BTxt(195, 132, 'every seat priced alike', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(195, 152, 'premium pool: \u20b90', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(195, 172, 'equal claims, no pool', 10.5, c2B.mid, 'middle'))
  p.push(pol2BArrow(338, 135, 370, 135, c2B.amber, 2.2))
  /* mechanism box */
  p.push(pol2BRrect(375, 80, 170, 110, 12, c2B.panel, c2B.amber, 2))
  p.push(pol2BTxt(460, 106, 'the mechanism', 12, c2B.ink, 'middle', '700'))
  p.push(pol2BTxt(460, 128, '3,20,000 entries', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(460, 148, 'each + \u20b925, freely paid', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(460, 170, 'to watch the star', 10.5, c2B.mid, 'middle'))
  p.push(pol2BArrow(553, 135, 585, 135, c2B.amber, 2.2))
  /* D2 box */
  p.push(pol2BRrect(590, 80, 230, 110, 12, c2B.white, c2B.amber, 2))
  p.push(pol2BTxt(705, 106, 'D2 \u2014 the star holds', 12.5, c2B.ink, 'middle', '700'))
  p.push(pol2BTxt(705, 132, '\u20b980,00,000', 13, c2B.orange, 'middle', '700'))
  p.push(pol2BTxt(705, 154, 'pooled by consent', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(705, 172, 'not by force', 10.5, c2B.mid, 'middle'))
  /* the three clauses */
  p.push(pol2BTxt(440, 218, 'the three clauses the season must pass', 11.5, c2B.tealInk, 'middle', '700'))
  p.push(pol2BPill(80, 228, 'justice in acquisition', c2B.green, c2B.ink, c2B.white, 10.5))
  p.push(pol2BPill(255, 228, 'justice in transfer', c2B.green, c2B.ink, c2B.white, 10.5))
  p.push(pol2BPill(418, 228, 'rectification if either fails', c2B.red, c2B.ink, c2B.white, 10.5))
  /* census strip */
  const chips: Array<[number, number, string]> = [[200, 46, '8'], [266, 84, '40,000'], [370, 60, '25'], [450, 130, '80,00,000']]
  for (const [x, w, label] of chips) {
    p.push(pol2BRrect(x, 268, w, 30, 8, c2B.panel, c2B.sep, 1.6))
    p.push(pol2BTxt(x + w / 2, 288, label, 12, c2B.ink, 'middle', '700'))
  }
  p.push(pol2BTxt(256, 288, '\u00d7', 13, c2B.mid, 'middle', '700'))
  p.push(pol2BTxt(360, 288, '\u00d7', 13, c2B.mid, 'middle', '700'))
  p.push(pol2BTxt(440, 288, '=', 13, c2B.mid, 'middle', '700'))
  const chipLabels: Array<[number, string]> = [[223, 'games'], [308, 'avg attendance'], [400, 'premium \u20b9'], [515, 'pool \u20b9']]
  for (const [x, label] of chipLabels) p.push(pol2BTxt(x, 314, label, 10.5, c2B.tealInk, 'middle'))
  /* footer */
  p.push(pol2BTxt(440, 366, 'Nozick 1974: if every step is just, D2 is just \u2014 whatever final pattern it shows', 12.5, c2B.orange, 'middle', '700'))
  p.push(pol2BTxt(440, 390, 'the patterned eye sees inequality; the historical eye sees consent \u2014 was the equality destroyed, or realised?', 11.5, c2B.tealInk, 'middle'))
  return pol2BSvg(W, H, o.aria, p)
}

/* B4 — the Poona Pact ledger: 71 -> 148, the +77 step, the two dates */
const pol2BFig4 = (o: { aria: string }): string => {
  const W = 860, H = 430
  const p: string[] = []
  p.push(pol2BTxt(430, 30, 'the Poona Pact ledger: 71 reserved seats become 148', 13.5, c2B.ink, 'middle', '700'))
  const base = 340, scale = 1.3
  /* Award bar */
  p.push(pol2BBar(200, base - 71 * scale, 160, 71 * scale, c2B.mid, c2B.amber, 1.8))
  p.push(pol2BBadge(280, base - 71 * scale - 20, '71', c2B.mid, 12))
  p.push(pol2BPill(200, base - 71 * scale - 58, 'separate electorates', c2B.mid, c2B.ink, c2B.panel, 10.5))
  /* Pact bar */
  p.push(pol2BBar(480, base - 148 * scale, 160, 148 * scale, c2B.teal, c2B.amber, 1.8))
  p.push(pol2BBadge(560, base - 148 * scale - 20, '148', c2B.teal, 12))
  p.push(pol2BPill(437, base - 148 * scale - 58, 'reserved seats \u00b7 joint electorates', c2B.teal, c2B.ink, c2B.panel, 10.5))
  /* the +77 step */
  p.push(pol2BArrow(372, base - 88, 466, base - 168, c2B.amber, 2.2))
  p.push(pol2BBadge(420, base - 140, '+77', c2B.amber, 14))
  /* base line + date pills */
  p.push(pol2BLine(150, base, 710, base, c2B.ink, 1.8))
  p.push(pol2BPill(224, base + 12, '16 August 1932', c2B.mid, c2B.ink, c2B.white, 10.5))
  p.push(pol2BPill(490, base + 12, '24 September 1932', c2B.teal, c2B.ink, c2B.white, 10.5))
  p.push(pol2BTxt(430, base + 60, '148 \u2212 71 = 77 \u00b7 39 days between the two settlements', 11.5, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(430, base + 84, 'political equality bought at the price of separate electorates \u2014 the seats more than doubled', 12.5, c2B.orange, 'middle', '700'))
  return pol2BSvg(W, H, o.aria, p)
}

/* B5 — the capability gap: equal income line, unequal conversion paths */
const pol2BFig5 = (o: { aria: string }): string => {
  const W = 880, H = 450
  const p: string[] = []
  p.push(pol2BTxt(440, 30, 'the capability gap: equal incomes, unequal conversion', 13.5, c2B.ink, 'middle', '700'))
  /* the equal income line */
  p.push(pol2BPill(256, 96, 'both workers: \u20b912,000 monthly (the resource reading)', c2B.green, c2B.ink, c2B.panel, 10.5))
  p.push(pol2BLine(120, 130, 760, 130, c2B.green, 2.4))
  p.push(pol2BArrow(260, 130, 260, 178, c2B.mid, 1.8))
  p.push(pol2BArrow(620, 130, 620, 178, c2B.mid, 1.8))
  /* worker M */
  p.push(pol2BRrect(90, 180, 340, 150, 12, c2B.white, c2B.red, 2))
  p.push(pol2BTxt(260, 206, 'worker M \u2014 the metro commute', 12.5, c2B.ink, 'middle', '700'))
  p.push(pol2BTxt(260, 228, 'conversion factors:', 10.5, c2B.mid, 'middle'))
  p.push(pol2BTxt(260, 246, 'a 2-hour commute each way', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(260, 262, 'dear city food basket', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(260, 282, '\u20b912,000 \u2212 2-hour commute \u2212 dear food = cramped freedom', 10.5, c2B.tealInk, 'middle'))
  p.push(pol2BPill(178, 294, 'effective freedom: LOW', c2B.red, c2B.ink, c2B.panel, 10.5))
  /* worker T */
  p.push(pol2BRrect(450, 180, 340, 150, 12, c2B.white, c2B.teal, 2))
  p.push(pol2BTxt(620, 206, 'worker T \u2014 the short walk', 12.5, c2B.ink, 'middle', '700'))
  p.push(pol2BTxt(620, 228, 'conversion factors:', 10.5, c2B.mid, 'middle'))
  p.push(pol2BTxt(620, 246, 'a walk to work, food from home', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(620, 262, 'the same rupees go further', 11, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(620, 282, '\u20b912,000 \u2212 walk-to-work \u2212 home food = compounding freedom', 10.5, c2B.tealInk, 'middle'))
  p.push(pol2BPill(534, 294, 'effective freedom: HIGH', c2B.teal, c2B.ink, c2B.panel, 10.5))
  /* footer */
  p.push(pol2BTxt(440, 376, 'Sen 1999, Development as Freedom: judge by what people can do and be, not by what they hold', 12.5, c2B.orange, 'middle', '700'))
  p.push(pol2BTxt(440, 400, 'Dworkin 1981 splits the metric \u2014 equality of resources vs equality of welfare \u2014 and neither reads the conversion', 11.5, c2B.tealInk, 'middle'))
  return pol2BSvg(W, H, o.aria, p)
}

/* S1 — the stadium pool priced step by step */
const pol2BSol1 = (o: { aria: string }): string => {
  const W = 780, H = 300
  const p: string[] = []
  p.push(pol2BTxt(390, 26, 'the premium pool, priced step by step', 13, c2B.ink, 'middle', '700'))
  const chips: Array<[number, number, string]> = [[60, 46, '8'], [140, 84, '40,000'], [258, 50, '25']]
  for (const [x, w, label] of chips) {
    p.push(pol2BRrect(x, 64, w, 34, 8, c2B.panel, c2B.sep, 1.6))
    p.push(pol2BTxt(x + w / 2, 86, label, 12.5, c2B.ink, 'middle', '700'))
  }
  p.push(pol2BRrect(342, 58, 152, 46, 10, c2B.panel, c2B.teal, 2.2))
  p.push(pol2BTxt(418, 86, '\u20b980,00,000', 13, c2B.tealInk, 'middle', '700'))
  p.push(pol2BTxt(122, 86, '\u00d7', 14, c2B.mid, 'middle', '700'))
  p.push(pol2BTxt(240, 86, '\u00d7', 14, c2B.mid, 'middle', '700'))
  p.push(pol2BTxt(322, 86, '=', 14, c2B.mid, 'middle', '700'))
  p.push(pol2BTxt(83, 118, 'games', 10.5, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(182, 118, 'average attendance', 10.5, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(283, 118, 'premium \u20b9', 10.5, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(418, 120, 'the pool', 10.5, c2B.tealInk, 'middle', '700'))
  p.push(pol2BTxt(60, 160, 'step 1 \u2014 entries: 8 \u00d7 40,000 = 3,20,000', 11.5, c2B.tealInk, 'start'))
  p.push(pol2BTxt(60, 184, 'step 2 \u2014 pool: 3,20,000 \u00d7 \u20b925 = \u20b980,00,000 (80 lakh)', 11.5, c2B.tealInk, 'start'))
  p.push(pol2BTxt(390, 232, 'every \u20b925 crossed by consent: justice in transfer holds 3,20,000 times', 12, c2B.orange, 'middle', '700'))
  p.push(pol2BTxt(390, 256, 'the pool is D2\u2019s endowment, built from D1\u2019s equal seats', 11.5, c2B.tealInk, 'middle'))
  return pol2BSvg(W, H, o.aria, p)
}

/* S2 — the maximin recomputation on the fresh pair V1 vs V2 */
const pol2BSol2 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(pol2BTxt(400, 26, 'the maximin recomputation: V1 against V2', 13, c2B.ink, 'middle', '700'))
  /* V1 card */
  p.push(pol2BRrect(60, 60, 320, 190, 12, c2B.white, c2B.orange, 2))
  p.push(pol2BTxt(220, 88, 'V1 (22, 11, 11)', 12.5, c2B.ink, 'middle', '700'))
  const barsV1: Array<[number, number, string, number]> = [[100, 66, '22', 1], [170, 33, '11', 2], [240, 33, '11', 3]]
  for (const [x, v, name, pos] of barsV1) {
    p.push(pol2BBar(x, 200 - v, 50, v, c2B.orange, c2B.amber, 1.6))
    p.push(pol2BTxt(x + 25, 200 - v - 8, name, 11, c2B.ink, 'middle', '700'))
    p.push(pol2BTxt(x + 25, 214, 'P' + pos, 10.5, c2B.tealInk, 'middle'))
  }
  p.push(pol2BPill(95, 222, 'avg 14.67', c2B.orange, c2B.ink, c2B.panel, 10.5))
  p.push(pol2BPill(190, 222, 'min 11', c2B.red, c2B.ink, c2B.panel, 10.5))
  /* V2 card */
  p.push(pol2BRrect(420, 60, 320, 190, 12, c2B.white, c2B.teal, 2))
  p.push(pol2BTxt(580, 88, 'V2 (15, 14, 13)', 12.5, c2B.ink, 'middle', '700'))
  const barsV2: Array<[number, number, string, number]> = [[460, 45, '15', 1], [530, 42, '14', 2], [600, 39, '13', 3]]
  for (const [x, v, name, pos] of barsV2) {
    p.push(pol2BBar(x, 200 - v, 50, v, c2B.teal, c2B.amber, 1.6))
    p.push(pol2BTxt(x + 25, 200 - v - 8, name, 11, c2B.ink, 'middle', '700'))
    p.push(pol2BTxt(x + 25, 214, 'P' + pos, 10.5, c2B.tealInk, 'middle'))
  }
  p.push(pol2BPill(455, 222, 'avg 14', c2B.amber, c2B.ink, c2B.panel, 10.5))
  p.push(pol2BPill(540, 222, 'min 13', c2B.teal, c2B.ink, c2B.panel, 10.5))
  /* verdict row */
  p.push(pol2BPill(90, 292, 'maximin: min 13 > 11 \u2192 pick V2', c2B.teal, c2B.ink, c2B.white, 10.5))
  p.push(pol2BPill(460, 292, 'average: 14.67 > 14 \u2192 pick V1', c2B.amber, c2B.ink, c2B.white, 10.5))
  p.push(pol2BTxt(400, 348, 'the fresh pair diverges exactly as W1 and W2 did \u2014 floors first, totals second', 12, c2B.orange, 'middle', '700'))
  p.push(pol2BTxt(400, 372, 'V1\u2019s fat average hides a floor of 11; V2\u2019s floor of 13 shelters every seat', 11.5, c2B.tealInk, 'middle'))
  return pol2BSvg(W, H, o.aria, p)
}

/* S3 — the three-plan test as a bar read-out */
const pol2BSol3 = (o: { aria: string }): string => {
  const W = 780, H = 400
  const p: string[] = []
  p.push(pol2BTxt(390, 26, 'the three-plan test read on the floors', 13, c2B.ink, 'middle', '700'))
  const base = 300, scale = 0.09
  const bars: Array<[number, number, string, string, string]> = [
    [90, 2100, 'plan A', c2B.mid, '\u20b92,100'],
    [330, 2400, 'plan B', c2B.teal, '\u20b92,400'],
    [570, 2300, 'plan C', c2B.faint, '\u20b92,300'],
  ]
  for (const [x, v, name, fill, label] of bars) {
    const h = v * scale
    p.push(pol2BBar(x, base - h, 130, h, fill, c2B.amber, 1.8))
    p.push(pol2BTxt(x + 65, base - h - 10, label, 12, c2B.ink, 'middle', '700'))
    p.push(pol2BTxt(x + 65, base + 22, name, 11.5, c2B.tealInk, 'middle', '700'))
  }
  p.push(pol2BLine(60, base, 720, base, c2B.ink, 1.8))
  p.push(pol2BBadge(395, 42, 'B', c2B.teal, 13))
  p.push(pol2BPill(189, 330, 'the difference principle picks B \u2014 its floor is the highest', c2B.teal, c2B.ink, c2B.white, 10.5))
  p.push(pol2BTxt(390, 378, 'floors only: \u20b92,100 < \u20b92,300 < \u20b92,400 \u2014 the maximin in the ministry', 11.5, c2B.tealInk, 'middle'))
  return pol2BSvg(W, H, o.aria, p)
}

/* S4 — the Poona Pact ledger, step by step */
const pol2BSol4 = (o: { aria: string }): string => {
  const W = 780, H = 370
  const p: string[] = []
  p.push(pol2BTxt(390, 26, 'the Poona Pact ledger, step by step', 13, c2B.ink, 'middle', '700'))
  const base = 260, scale = 0.8
  p.push(pol2BBar(130, base - 71 * scale, 140, 71 * scale, c2B.mid, c2B.amber, 1.8))
  p.push(pol2BBadge(200, base - 71 * scale - 21, '71', c2B.mid, 12))
  p.push(pol2BBar(470, base - 148 * scale, 140, 148 * scale, c2B.teal, c2B.amber, 1.8))
  p.push(pol2BBadge(540, base - 148 * scale - 21, '148', c2B.teal, 12))
  p.push(pol2BArrow(280, base - 55, 450, base - 100, c2B.amber, 2.2))
  p.push(pol2BBadge(365, base - 82, '+77', c2B.amber, 14))
  p.push(pol2BLine(90, base, 690, base, c2B.ink, 1.8))
  p.push(pol2BPill(154, base + 12, '16 Aug 1932', c2B.mid, c2B.ink, c2B.white, 10.5))
  p.push(pol2BPill(494, base + 12, '24 Sep 1932', c2B.teal, c2B.ink, c2B.white, 10.5))
  p.push(pol2BTxt(390, base + 56, '148 \u2212 71 = 77 reserved seats \u00b7 39 days between the settlements', 11.5, c2B.tealInk, 'middle'))
  p.push(pol2BTxt(390, base + 82, 'separate electorates surrendered \u2014 representation more than doubled', 12, c2B.orange, 'middle', '700'))
  return pol2BSvg(W, H, o.aria, p)
}


export const lessonPol2B: Lesson = {
  id: 'pol-equality-social-justice',
  number: '2.2',
  title: 'Equality and Social Justice',
  concepts: [
    'treating like cases alike',
    'equality\u2019s four registers',
    'of opportunity versus of outcome',
    'the veil of ignorance',
    'the difference principle',
    'the entitlement chain',
    'capability versus resources',
    'constitutional justice',
  ],
  objectives: [
    'State the formal-equality rule and name its flaw with the two-ladder census',
    'Distinguish equality\u2019s registers (legal, political, social, economic) and of-opportunity from of-outcome',
    'Run Rawls\u2019s veil and the maximin on a fresh distribution pair',
    'Price the Nozickean entitlement chain on the stadium census',
    'Apply the difference principle as a three-plan test and argue Ambedkar\u2019s annihilation case',
  ],
  prerequisites: ['pol-power-and-its-faces', 'pol-freedom-negative-positive'],
  sources: ['rawls-1971', 'nozick-1974', 'ambedkar-aoc-1936', 'poona-pact-1932', 'ncert-political-theory', 'heywood-politics'],
  blocks: [
    {
      kind: 'para',
      text: 'Every political vocabulary rests on one word more than any other: EQUALITY. It is the word written over school gates and constitutional preambles, the word revolutionaries shout and reactionaries quote back at them, and the word an examiner uses to sort a student\u2019s entire moral map in one question. Yet the word is quietly doing three jobs at once. It names a RULE \u2014 treat like cases alike; an IDEAL \u2014 that nobody born to the floor should die on the floor; and a MEASURE \u2014 of what, exactly: income, votes, standing, capability? Most confused exam answers, and most failed policies, trace to sliding between those three jobs without noticing the slide. This lesson fixes the word in place. We begin with Aristotle\u2019s formal rule and its structural flaw, climb through equality\u2019s four registers, put Rawls\u2019s veil over the choice of a society, let Nozick pull the veil off, and end where the constitutional register settles the argument \u2014 with Ambedkar, Sen, and the difference-principle test run on real plans.',
    },
    {
      kind: 'para',
      text: 'The lesson runs on six small censuses, and every one of them is arithmetic you can rebuild in the exam hall. Two ladders: ladder A stands complete with 8 rungs while ladder B offers 5 rungs whose bottom 2 are missing. One veil choice: a world W1 paying (10, 10, 10) against a world W2 paying (30, 10, 2), all in thousands. One stadium: a 50,000-seat arena, 8 home games, 40,000 average attendance, and a \u20b925 premium per ticket that pools into \u20b980,00,000 by season\u2019s end. One seat ledger: 71 reserved seats on 16 August 1932 becoming 148 on 24 September 1932 \u2014 an increase of 77 in 39 days. One three-plan test: least-advantaged floors of \u20b92,100, \u20b92,400 and \u20b92,300, from which exactly one plan passes. And two workers on the same \u20b912,000 whose lives diverge because rupees do not convert into living equally. Learn the censuses and you can rebuild every argument from its arithmetic \u2014 which is exactly what a good answer does.',
    },
    { kind: 'heading', text: 'The rule and its flaw: treating like cases alike' },
    {
      kind: 'para',
      text: 'Aristotle opens the oldest surviving treatment of justice \u2014 Book V of the Nicomachean Ethics \u2014 with a claim that still structures every syllabus: the unjust is a kind of the unequal, and justice is a kind of the equal. His formal rule runs: treat like cases alike, and unlike cases differently, in proportion to their relevant differences. A judge who sentences two identical offences identically acts justly under the rule; a judge who sentences identical offences by the culprits\u2019 family names does not. Notice what the rule does and does not give you. It gives you a SHAPE \u2014 the proportionality between persons and shares \u2014 and a guarantee against the most naked favouritism. It does not give you the criterion: it never says WHICH differences are relevant, or who counts as \u201clike\u201d whom, in which respect. That silence is the rule\u2019s whole depth, and the whole of this lesson lives inside it.',
    },
    {
      kind: 'para',
      text: 'The silence on criteria is not a defect to be repaired once and for all; it is the ground on which every later theory buys its house. Consider what the rule achieved in its greatest legal register: equality before the law struck at the rule of status \u2014 the privilege of birth, the liability of caste, the deference owed to rank \u2014 by refusing to see anything in a case except its legally relevant features. And consider what it could not do: a statute may treat every subject identically and still govern subjects whose lives were built on unequal ground, because identical treatment of people standing on different floors is not equal treatment in any sense an exam can safely assert. The rule polices the TREATMENT; it says nothing about the TERRAIN. A formally equal contest, conducted under one honest rule, can still be decided by the design of the contest itself \u2014 and that design is invisible to the rule.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Formal equality \u2014 the rule and its limit',
      text: 'Formal equality (Aristotle, Nicomachean Ethics Book V): treat like cases alike, and unlike cases differently, in proportion to their relevant differences. Symbolically: like cases \u2192 like treatment; unlike cases \u2192 proportional treatment. The rule is FORMAL because it specifies a relation between treatments and cases while remaining silent on the criterion of likeness and on the structure of the contest. Its limit follows: a formally equal rule reproduces whatever structure it inherits.',
    },
    {
      kind: 'example',
      title: 'The two-ladder census \u2014 one rule, two structures',
      steps: [
        'Sol. Draw the two ladders from the same ground and let the same formal rule govern both contests.',
        'Ladder A: 8 rungs, every one in place \u2014 a climber starts one step from the floor and can reach the top.',
        'Ladder B: 5 rungs, but the bottom 2 are missing \u2014 a climber from the floor leaps past 2 missing rungs, reaches the first usable one, and tops out at rung 3.',
        'Now run the formal rule on both: it commands like treatment of like cases, and the two ladders\u2019 climbers are alike under it \u2014 no clause names or bars anyone.',
        'So the rule passes its own test on both ladders, and the contest still diverges: the same open rule stands over different structures.',
        'Hence formal equality reproduces the structure it inherits \u2014 it polices the treatment, never the ladder.',
      ],
      answer: 'The same open rule can govern unequal contests: formal equality polices treatment, not structure.',
    },
    {
      kind: 'figure',
      caption: 'The two-ladder census: ladder A stands complete with 8 rungs; ladder B offers 5 rungs whose bottom 2 are missing, leaving 3 usable. One rule governs both contests.',
      svg: pol2BFig1({ aria: 'Two ladders from the same ground: ladder A with 8 rungs all in place, ladder B with 5 rungs whose bottom 2 are dashed and labelled missing, leaving 3 usable rungs; a pill notes the same rule, treat like cases alike, governs both.' }),
    },
    {
      kind: 'para',
      text: 'Read the census honestly and three consequences follow. First, the flaw is not hypocrisy: nobody lied, no rule was broken \u2014 which is why formally unequal-treatment complaints are the wrong tool against structural inequality. Second, the flaw is SILENCE: the rule cannot see the two missing rungs because the rule speaks only of treatment, and the missing rungs are not a treatment; they are a condition. Third, the repair must therefore change registers \u2014 from the rule that treats to the instruments that build. That is the passage the rest of this lesson makes. We name the registers on which equality is claimed (legal, political, social, economic), sort claims of opportunity from claims of outcome, and then ask the distributive question outright: what would justice demand of the ladders themselves? Aristotle\u2019s rule will survive all of it \u2014 as the floor, never as the answer.',
    },
    { kind: 'heading', text: 'Equality\u2019s four registers' },
    {
      kind: 'para',
      text: 'Equality is claimed on four distinct registers, and a disciplined answer names the register before demanding the remedy. LEGAL equality is equality before the law: identical standing in courts, identical liability, no person above the statute. POLITICAL equality is equality of voice: one adult, one vote, of one value \u2014 the franchise that turns subjects into electors. SOCIAL equality is equality of status: the abolition of ranks that degrade \u2014 and India\u2019s Constitution wrote this register in the sharpest ink available anywhere, abolishing untouchability outright in Article 17. ECONOMIC equality is equality of livelihood, and it is the contested register: claimed as equality of OPPORTUNITY (open contests, repaired starting points) or as equality of OUTCOME (shares themselves equalised). The registers are not synonyms and do not move in step: a country can universalise the vote while its tea stalls keep two glasses, or open every courtroom while its examinations price coaching beyond most households. Name the register, and the diagnosis becomes possible.',
    },
    {
      kind: 'para',
      text: 'Why do the registers drift apart when the rule is one and the same? Because the ground beneath them is not one and the same. The standard distinction \u2014 the one the NCERT\u2019s political-theory text puts at the centre of this chapter \u2014 separates NATURAL inequalities (differences people are born with or carry involuntarily: a body\u2019s strength, a mind\u2019s pace, the accident of where one is born) from SOCIALLY CONSTRUCTED inequalities (differences produced by arrangements: exclusion from temples, barred professions, reserved schools, the price of belonging). Law moves the constructed ones; it cannot legislate against the natural ones, and it must never codify them. The hard exam question hides here: most real inequalities are HYBRIDS \u2014 an accident of birth (natural) converted by arrangements (constructed) into a lifetime of disadvantage. Caste is the standing example: whatever its original division of functions, its modern form is a socially maintained ladder, which is precisely why a constitution can legislate against it.',
    },
    {
      kind: 'para',
      text: 'Inside the economic register sits the distinction examiners most reward: equality OF OPPORTUNITY versus equality OF OUTCOME. Of-opportunity claims equalise the START: they open entry, repair the missing bottom rungs, and then let results fall where performances fall \u2014 fair equality of opportunity in Rawls\u2019s phrase, reservation and scholarship in the policy vocabulary. Of-outcome claims equalise the RESULT: they fix the distribution itself \u2014 equal shares, capped ceilings, guaranteed floors \u2014 regardless of how contests ran. The two are not rivals so much as different bets about where the ladder is broken: opportunity theory bets the rungs are the problem; outcome theory bets the reach is. Keep the ladder diagram of the previous section in view: of-opportunity medicine adds the two missing rungs; of-outcome medicine shortens every ladder to the same height. Which bet is just \u2014 and on what evidence \u2014 is the argument of the whole remaining lesson.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Formal equality', def: 'The Aristotelian rule: treat like cases alike and unlike cases differently in proportion to relevant differences \u2014 silent on likeness and on structure.' },
        { term: 'Legal equality', def: 'Equality before the law: identical standing, liability and protection for every person the law addresses.' },
        { term: 'Political equality', def: 'Equality of voice: universal adult franchise, one vote of one value, and free standing for office.' },
        { term: 'Social equality', def: 'Equality of status and dignity: no hereditary ranks of the degrading kind \u2014 in India, untouchability abolished by Article 17.' },
        { term: 'Equality of opportunity', def: 'Equalisation of starting points: open contests with repaired entry, leaving results to performance.' },
        { term: 'Equality of outcome', def: 'Equalisation of results: shares, floors or ceilings fixed directly, whatever the contest produced.' },
        { term: 'Natural inequalities', def: 'Differences people carry involuntarily from birth or circumstance, which law cannot legislate away.' },
        { term: 'Socially constructed inequalities', def: 'Differences produced and maintained by arrangements \u2014 exclusion, barred professions, priced schooling \u2014 which law can reach.' },
      ],
    },
    {
      kind: 'table',
      caption: 'The four registers of equality: what each equalises, the instrument that carries it, and the violation that would still pass Aristotle\u2019s formal rule.',
      head: ['the register', 'what is equalised', 'the constitutional instrument', 'a violation that passes formal equality'],
      rows: [
        ['legal', 'standing before courts and statutes', 'equality before the law (Article 14)', 'the same bail amount set for rich and poor alike'],
        ['political', 'the voice \u2014 one vote, one value', 'universal adult franchise (Article 326)', 'one vote each, while only the wealthy can afford to stand'],
        ['social', 'status \u2014 no degrading hereditary ranks', 'untouchability abolished (Article 17)', 'a temple open to all, while the lanes around it stay segregated'],
        ['economic', 'livelihood \u2014 opportunity or outcome', 'the Directive Principles (Articles 38\u201339)', 'an open examination whose coaching only some can buy'],
      ],
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) A statute barring a named family from public office \u2014 the legal register, violated on its face.',
        '(ii) A returning officer who lets one candidate\u2019s agents dismantle the other\u2019s meetings \u2014 the political register: the vote exists, the voice does not.',
        '(iii) A tea stall that keeps two glasses for two castes \u2014 the social register: equal rupees, unequal dignity.',
        '(iv) A hiring test held only where some candidates can afford to travel \u2014 the economic register: the contest is open and unreachable.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The conflation trap',
      text: 'Three slides destroy more exam answers than any wrong date. Legal equality is NOT economic equality; equal treatment is NOT equal outcome; and a social-register wrong cannot be cured by an economic-register remedy alone. If the question names untouchability, answer in the social register; if it names income floors, answer in the economic one \u2014 and if it asks which register the Constitution wrote first, the answer is the social one, in Article 17\u2019s outright abolition.',
    },
    { kind: 'heading', text: 'Rawls: the veil and the two principles' },
    {
      kind: 'para',
      text: 'John Rawls\u2019s A Theory of Justice (1971) asks the distributive question at full strength: what principles of justice would free and rational persons choose to govern the BASIC STRUCTURE of their society \u2014 its constitution, its property regime, its system of schooling and office? The basic structure, not this or that transaction, is the subject of justice, because it is the structure that decides everyone\u2019s starting point. Rawls\u2019s device for making the choice fair is the ORIGINAL POSITION: a hypothetical assembly in which the representatives choose together, each behind a veil of ignorance, none knowing which place in the society they will occupy. The position is a contract argument rebuilt for distribution: what the parties cannot know, they cannot grab for \u2014 and what remains to guide them is reason applied to the facts everyone shares.',
    },
    {
      kind: 'para',
      text: 'The veil of ignorance strips the chooser of exactly what would bias the choice: your class and social position, your fortune in the distribution of natural talents, your generation, and even your conception of the good. What it leaves you is the science of society \u2014 economics, sociology, the facts of moderate scarcity \u2014 and nothing else. The rationale is structural, not sentimental: since no one can tailor the principles to their own case, the principles that survive must be defensible from EVERY seat, including the worst. And a chooser who cannot know which seat they will hold rationally protects the worst seat first. That decision logic has a name: the MAXIMIN rule \u2014 among alternatives, choose the one whose worst-off position is best. The veil is not a hypothesis about history; it is a test of impartiality run on arithmetic.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Rawls\u2019s two principles (A Theory of Justice, 1971)',
      text: 'Principle 1 \u2014 EQUAL BASIC LIBERTIES: each person has an equal claim to the fully adequate scheme of basic liberties (conscience, association, political participation, personal integrity), compatible with the same scheme for all. Principle 2 \u2014 social and economic inequalities are to be arranged so that (a) offices and positions are open to all under FAIR EQUALITY OF OPPORTUNITY, and (b) the DIFFERENCE PRINCIPLE holds: inequalities must work to the greatest benefit of the least advantaged. Priority is lexical: principle 1 before principle 2, and (a) before (b) \u2014 liberties are not traded for income, nor opportunity for growth.',
    },
    {
      kind: 'para',
      text: 'Now put the census on the veil, as the panel below does. World W1 pays (10, 10, 10) \u2014 average 10, minimum 10. World W2 pays (30, 10, 2) \u2014 average 14, minimum 2. The maximin reads the floors first: 10 against 2, so behind the veil you choose W1. The average rule reads the totals first: 14 against 10, so the utilitarian chooses W2. Notice what this divergence is and is not. It is not an arithmetic mistake on either side \u2014 both computations are correct. It is a disagreement about what counts: the average rule lets the worst-off position fall to 2 provided the total is fat; the maximin refuses any scheme whose floor is the lowest available. Rawls\u2019s point is that the choice of readings IS the choice of a society\u2019s ethic \u2014 and the veil forces the reading that no seat can regret.',
    },
    {
      kind: 'example',
      title: 'The veil-choice census \u2014 W1 against W2',
      steps: [
        'Sol. Compute both readings for both worlds (all figures in thousands).',
        'W1 = (10, 10, 10): average = 30 \u00f7 3 = 10; minimum = 10.',
        'W2 = (30, 10, 2): average = 42 \u00f7 3 = 14; minimum = 2.',
        'Now apply the maximin: compare floors \u2014 10 beats 2, so behind the veil the chooser picks W1.',
        'So the average rule picks W2 (14 beats 10) \u2014 the two readings diverge, and the divergence is the lesson.',
        'Hence behind the veil you insure the floor: justice is chosen by its worst-off position, never by its total.',
      ],
      answer: 'W1 avg 10 min 10; W2 avg 14 min 2 \u2014 the maximin picks W1, the average picks W2.',
    },
    {
      kind: 'figure',
      caption: 'The veil panel: behind the dashed band the chooser knows the statistics but not the seat; the W1 and W2 cards carry their computed averages and minimums, and the verdict row shows the maximin picking W1 while the average picks W2.',
      svg: pol2BFig2({ aria: 'A dashed veil band with a chooser figure below it, two arrows leading to distribution cards W1 paying 10, 10, 10 in thousands with pills reading avg 10 and min 10, and W2 paying 30, 10, 2 with pills reading avg 14 and min 2; the verdict line reports the maximin picking W1, the average picking W2, and a worst-off gap of 10 minus 2 equals 8 thousand.' }),
    },
    { kind: 'heading', text: 'Nozick\u2019s counter: the entitlement chain' },
    {
      kind: 'para',
      text: 'Robert Nozick\u2019s Anarchy, State, and Utopia (1974) answers Rawls with a reversal of the whole subject. Justice, Nozick argues, is not a property of SHAPES but of HISTORIES: a distribution is just if it arose in the right way, not if it matches some favoured end-state pattern. The entitlement theory names the three clauses a history must satisfy: justice in ACQUISITION (holdings must originate without violation), justice in TRANSFER (every exchange must be voluntary and informed), and RECTIFICATION (past violations must be corrected where they can be traced). If each clause holds at each step, the final distribution is just \u2014 whatever it looks like. No patterned blueprint \u2014 Rawls\u2019s floors, strict equality, utility \u2014 is entitled to overrule a history of consent. The argument is deliberately confrontational: it says that the theory which inspects only outcomes is inspecting the wrong thing entirely.',
    },
    {
      kind: 'para',
      text: 'Put the census on the chain. A 50,000-seat arena hosts 8 home games a season; the average attendance is 40,000; and every ticket carries a \u20b925 premium over the base price, paid freely because the star is playing. Nothing in the season\u2019s arithmetic involves force: 8 \u00d7 40,000 = 3,20,000 premium entries, each transferring \u20b925 by consent, pooling \u20b980,00,000 \u2014 80 lakh \u2014 on the star by season\u2019s end. Begin at D1, where every seat is priced alike and the pool is zero; end at D2, where one person holds 80 lakh. The Nozickean question is now precise: was the equality DESTROYED between D1 and D2 \u2014 or was it REALISED, in the only way freedom allows, by 3,20,000 equal choices? The patterned eye answers \u2018destroyed\u2019: the end-state is unequal. The historical eye answers \u2018realised\u2019: every step was clean.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Patterned versus historical \u2014 two eyes on one season',
      text: 'A PATTERNED principle judges distributions by their shape (equal shares, Rawlsian floors, utility totals): it asks what the end-state shows. A HISTORICAL principle judges distributions by their path (acquisition, transfer, rectification): it asks how the end-state arose. The veil census and the stadium census apply the two eyes to the same arithmetic and reach opposite verdicts \u2014 which is why the dispute between Rawls and Nozick is not a quarrel about numbers but about what a number needs to be before it counts as just.',
    },
    {
      kind: 'para',
      text: 'The chain has a radical consequence, and Nozick states it plainly: liberty upsets patterns. To HOLD any patterned end-state \u2014 equal shares, fixed floors \u2014 a state must continuously interfere with the voluntary transfers that would depart from it: forbidding the premium, taxing it away, blocking the exchange. A pattern-preserving society, he argues, must forbid exactly the consent a free society generates. What the chain leaves out is equally plain: the clauses say nothing about the design of the arena \u2014 who was ever able to buy a season ticket, whose \u20b925 was easy and whose was ruinous. The two-ladder census returns here: a clean history can run on a broken ladder. That silence is what the constitutional register of the next section tries to answer.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) Justice in acquisition \u2014 holdings must originate without violation: a seed sown on owned soil, not on seized land.',
        '(ii) Justice in transfer \u2014 every exchange voluntary and informed: the \u20b925 premium paid freely, 3,20,000 times a season.',
        '(iii) Rectification \u2014 traced violations must be corrected: the clause that carries most of the theory\u2019s real work, and most of its critics\u2019 doubts.',
      ],
    },
    {
      kind: 'example',
      title: 'The stadium census \u2014 pricing the premium pool',
      steps: [
        'Sol. Set the census: a 50,000-seat arena; 8 home games; 40,000 average attendance; a \u20b925 premium per ticket, freely paid to watch the star.',
        'Premium entries: 8 \u00d7 40,000 = 3,20,000 per season.',
        'The pool: 3,20,000 \u00d7 \u20b925 = \u20b980,00,000 \u2014 80 lakh in one season.',
        'Now the test: each of the 3,20,000 payments was voluntary and informed, so justice in transfer holds; the arena\u2019s acquisition holds; no violation is traced.',
        'So D2 \u2014 the star on \u20b980,00,000 \u2014 is just on the historical reading, though it shows a pattern no equaliser would have designed.',
        'Hence the verdict turns on the eye: was the equality destroyed, or realised by 3,20,000 equal choices?',
      ],
      answer: '8 \u00d7 40,000 \u00d7 \u20b925 = \u20b980,00,000 \u2014 just on the chain, contested as a pattern.',
    },
    {
      kind: 'figure',
      caption: 'The entitlement chain: D1 prices every seat alike; 3,20,000 freely paid premiums later, D2 shows the star on \u20b980,00,000 \u2014 and the three clauses run underneath as the test the season must pass.',
      svg: pol2BFig3({ aria: 'Three boxes chained by arrows: D1 where every seat is priced alike and the premium pool is zero, a mechanism box with 3,20,000 entries each adding 25 rupees freely paid, and D2 where the star holds 80,00,000 rupees pooled by consent; a census strip of chips reads 8 games times 40,000 average attendance times 25 equals 80,00,000, and the three entitlement clauses sit beneath.' }),
    },
    { kind: 'heading', text: 'Social justice: Ambedkar, Sen, and the constitutional register' },
    {
      kind: 'para',
      text: 'Return now to the two-ladder census, because India\u2019s constitutional tradition read its flaw before Western theory named it. In 1936 B. R. Ambedkar accepted an invitation to address the Jat-Pat-Todak Mandal, a reformist Hindu association, on the evils of caste; the address was cancelled before delivery, and Ambedkar self-published it that same year as the Annihilation of Caste. Its central claim is the sharpest structural diagnosis in the language of this lesson: caste is not a division of labour; it is a division of LABOURERS \u2014 a hierarchy in which each rung\u2019s rules differ, so that inequality is GRADED, not binary. Formal equality cannot reach it, because formal equality treats like cases alike while caste manufactures the unlikeness itself: the bottom rungs are missing by design, and the rule above them stays clean. Hence the title\u2019s verdict \u2014 not reorganisation, not rearrangement of rungs, but annihilation of the structure that grades them.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The undelivered address and the Pact that doubled the seats',
      text: 'Annihilation of Caste (1936): the Jat-Pat-Todak Mandal cancelled the address it had invited; Ambedkar self-published it the same year. Six years earlier the constitutional ledger had opened: the Communal Award of 16 August 1932 reserved 71 seats for the Depressed Classes through SEPARATE electorates; Gandhi began a fast unto death against the separate electorates; and the Poona Pact of 24 September 1932 \u2014 39 days later \u2014 replaced them with RESERVED seats in joint electorates, raised from 71 to 148. The increase was 77: political equality bought at the price of separate electorates, more than doubled in number.',
    },
    {
      kind: 'para',
      text: 'The Poona Pact census deserves slow reading, as the ledger below shows. The Communal Award gave the Depressed Classes 71 seats \u2014 but through separate electorates, in which only Depressed-Class voters chose Depressed-Class representatives, isolating them from the common electorate. Gandhi\u2019s fast against that isolation, and Ambedkar\u2019s acceptance of a larger count inside joint electorates, produced the settlement of 24 September 1932: 148 reserved seats, an increase of 77. Read as a bargain: representation MORE than doubled, and the separate electorate \u2014 the instrument that would have built a parallel political ladder \u2014 was surrendered. Read as a principle: the Pact is the social register buying instruments in the political register \u2014 the very crossover the four-register table predicts. Political equality alone does not dismantle a graded social ladder; but without the seats, no one from the ladder\u2019s floor could ever legislate the rungs back in.',
    },
    {
      kind: 'figure',
      caption: 'The Poona Pact ledger: the Communal Award\u2019s 71 reserved seats of 16 August 1932 become the Pact\u2019s 148 of 24 September 1932 \u2014 an increase of 77 across 39 days.',
      svg: pol2BFig4({ aria: 'Two bars on a shared base: the Communal Award of 16 August 1932 carrying 71 reserved seats under separate electorates, and the Poona Pact of 24 September 1932 carrying 148 reserved seats in joint electorates, with an arrow marking the increase of 77 and a note that 148 minus 71 equals 77 across 39 days.' }),
    },
    {
      kind: 'para',
      text: 'With the veil and the Pact behind us, the difference principle can run as the practical test it was designed to be. Take a ministry choosing among three plans for a region\u2019s economy; the plans differ in who gains most, but the principle reads ONE number per plan: the monthly income of the least advantaged. Plan A concentrates growth first \u2014 its floor is \u20b92,100. Plan B spreads it \u2014 its floor is \u20b92,400. Plan C splits the difference \u2014 its floor is \u20b92,300. The difference principle passes exactly one plan: B, whose floor is the greatest benefit the least advantaged can be offered. Note what the test does NOT say. It does not demand equal outcomes \u2014 plan B\u2019s top earners may still earn twice the floor. It does not read averages \u2014 plan C\u2019s average may beat B\u2019s. It reads the worst case first, which is the maximin brought from the veil into the ministry.',
    },
    {
      kind: 'table',
      caption: 'The three-plan test: the difference principle reads only the least-advantaged column, and passes the plan whose floor is highest.',
      head: ['plan', 'top decile (\u20b9)', 'the middle (\u20b9)', 'the least-advantaged (\u20b9)', 'the difference-principle verdict'],
      rows: [
        ['plan A \u2014 concentrate first', '\u20b94,600', '\u20b93,900', '\u20b92,100', 'fails \u2014 the floor trails B\u2019s by 300'],
        ['plan B \u2014 raise the floor', '\u20b94,100', '\u20b93,200', '\u20b92,400', 'passes \u2014 the greatest benefit to the least advantaged'],
        ['plan C \u2014 split the difference', '\u20b95,200', '\u20b93,300', '\u20b92,300', 'fails \u2014 the floor trails B\u2019s by 100'],
      ],
    },
    {
      kind: 'para',
      text: 'One more equality-of-WHAT dispute closes the lesson. Amartya Sen\u2019s Development as Freedom (1999) argues that neither of Dworkin\u2019s two metrics reaches what equality is FOR: two workers can hold the same \u20b912,000 and live different freedoms. Worker M spends two hours a day commuting and buys from a dear city food basket; worker T walks to work and eats from home. Same income, unequal conversion \u2014 the rupees are equal, the lives are not. Sen\u2019s capability approach judges by what people can actually DO and BE, given their conversion factors; Dworkin\u2019s two 1981 papers had already split the audit into equality of WELFARE (equalise satisfaction) and equality of RESOURCES (equalise means), and Sen\u2019s point is that both stop one step short of the life. The constitutional register, finally, writes the settlement India chose: Article 14\u2019s legal floor, Article 17\u2019s social abolition, Article 326\u2019s political voice, and Directive Principles reaching toward the economic register \u2014 formal equality given instruments, not just a rule.',
    },
    {
      kind: 'figure',
      caption: 'The capability gap: the same \u20b912,000 passes through different conversion factors \u2014 the 2-hour commute and the dear food basket against the walk to work \u2014 and lands in different freedoms.',
      svg: pol2BFig5({ aria: 'An equal income line labelled both workers earn 12,000 rupees monthly, splitting into two worker cards: worker M with a 2-hour commute and a dear city food basket converting into low effective freedom, and worker T with a walk to work and home food converting into high effective freedom; the caption line cites Sen 1999 and Dworkin 1981.' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Equality of what? \u2014 Dworkin\u2019s split, Sen\u2019s move',
      text: 'Dworkin (1981) separates two metrics: EQUALITY OF WELFARE \u2014 equalise people\u2019s satisfaction or preference-fulfilment \u2014 and EQUALITY OF RESOURCES \u2014 equalise the means (bundles, opportunities) people hold. Sen (1999) shows both stop one step short: means convert differently and satisfactions adapt, so the honest metric is CAPABILITY \u2014 what people can actually do and be. The two-worker census is the proof: equal \u20b912,000, unequal conversion, unequal lives.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam corner \u2014 where this lesson lands',
      text: 'UPSC GS-II names equality, social justice and welfare schemes for the vulnerable sections \u2014 answer with the register, the instrument and the census (the Poona Pact\u2019s 71-to-148 ledger and the difference-principle plan test are exactly the structure a ten-marker rewards; label any constructed case exam-style, never as a real past paper). CUET\u2019s political-science section asks the vocabulary cold: formal rule, four registers, veil, maximin, entitlement chain, capability. UGC-NET asks the comparative pair \u2014 Rawls against Nozick on patterned versus historical \u2014 and the India pair \u2014 Ambedkar against Gandhi on separate electorates \u2014 in both directions.',
    },
    {
      kind: 'para',
      text: 'So what survives of equality when the lesson is done? The formal rule survives \u2014 as the floor every instrument must respect, never as the answer to structural questions. The registers survive as the map of instruments: legal standing, political voice, social status, economic opportunity. Rawls survives as the discipline of floors: whatever the distribution, read its worst case first. Nozick survives as the discipline of consent: whatever the pattern, ask how it arose and what would have to be done to hold it. Ambedkar survives as the structural diagnosis that graded ladders need annihilation, not rearrangement. And Sen survives as the metric that remembers the point of it all: not equal things, but equal capacities to live. Equality, honestly carried, is not one claim but a census \u2014 and you now hold every number in it.',
    },
    {
      kind: 'quiz',
      title: 'Equality and Social Justice \u2014 checkpoint quiz',
      items: [
        {
          q: 'Aristotle\u2019s formal rule of justice in Nicomachean Ethics Book V directs a just distributor to',
          options: [
            'treat like cases alike, and unlike cases differently, in proportion to their relevant differences',
            'divide every good into identical physical shares for every claimant',
            'give to each according to need, regardless of contribution or conduct',
            'maximise the total welfare of the society taken as a whole',
            'let market prices set every share, however unequal the result',
          ],
          answer: 0,
          explain: 'The formal rule is proportional like-treatment: what matters is the RELEVANT difference, not the volume of the share. Option 1 erases the very differences the rule exists to honour; option 2 is a needs principle, not Aristotle\u2019s; option 3 is classical utilitarianism; option 4 is the market-conflation the warn box rejects.',
        },
        {
          q: 'In the two-ladder census (ladder A 8 rungs; ladder B 5 rungs with the bottom 2 missing), the formal rule fails to secure justice because',
          options: [
            'the two ladders have different heights, so no single rule can govern both',
            'unlike cases are being treated alike by the statute',
            'the law should have equalised incomes before opening any contest',
            'like cases are treated alike, yet the cases are alike only on paper \u2014 the structures differ, and the rule cannot see structure',
            'ladder B\u2019s climbers are simply less talented',
          ],
          answer: 3,
          explain: 'The rule polices treatment, not terrain: it passes on both ladders precisely because no clause names anyone \u2014 the missing bottom rungs are a condition, not a treatment. Option 0 misstates the case, for one rule does govern both; option 1 inverts the flaw; option 2 demands an outcome-equality the census never tested; option 4 is a natural-inequality excuse for a socially built ladder.',
        },
        {
          q: 'Behind the veil of ignorance, with W1 = (10, 10, 10) and W2 = (30, 10, 2) in thousands, the maximin rule selects',
          options: [
            'W1, because its worst-off position of 10 beats W2\u2019s worst-off of 2',
            'W2, because its average of 14 beats W1\u2019s average of 10',
            'W2, because its top share of 30 is the highest ceiling on offer',
            'neither \u2014 the veil forbids any comparison between distributions',
            'W1, but only if the veil is lifted to check who gets the 30',
          ],
          answer: 0,
          explain: 'The maximin ranks worst cases first: 10 dominates 2, so the chooser who cannot know their seat insures the floor. Option 1 is the average rule, the reading the veil exists to discipline; option 2 gambles on a ceiling the veil forbids you to count on; option 3 is false because the veil ranks, it does not blind to structure; option 4 misuses the veil, which is never lifted for the chooser\u2019s benefit.',
        },
        {
          q: 'On Nozick\u2019s entitlement theory (1974), the stadium\u2019s D2 \u2014 the star holding the \u20b980,00,000 premium pool \u2014 is just if',
          options: [
            'the final shares remain roughly equal across the arena',
            'a ministry approved the premium in advance',
            'each step from D1 was justice in acquisition or voluntary transfer, with rectification wherever a violation is traced',
            'the difference principle would have chosen the same distribution behind the veil',
            'the star donates most of the pool back to the club',
          ],
          answer: 2,
          explain: 'The entitlement test is historical: acquisition, transfer, rectification \u2014 three clauses run on the PATH, and if all hold, D2 is just whatever pattern it shows. Option 0 is the patterned test Nozick rejects; option 1 invents a licensing power the theory denies; option 3 concedes the whole argument to Rawls; option 4 is charity, not a condition of justice.',
        },
        {
          q: 'The Poona Pact of 24 September 1932 settled the Communal Award\u2019s separate-electorate question by',
          options: [
            'retaining separate electorates with a smaller seat count',
            'abolishing every reserved seat for the Depressed Classes',
            'transferring the reserved seats to a separate women\u2019s quota',
            'referring the dispute back to the Simon Commission',
            'replacing separate electorates with reserved seats in joint electorates, raised from 71 to 148',
          ],
          answer: 4,
          explain: 'The Award of 16 August 1932 gave 71 seats through separate electorates; Gandhi\u2019s fast unto death opposed them; the Pact traded the separate electorates away for reserved seats within the joint electorate \u2014 148 in all, an increase of 77. Option 0 is what the Pact REVERSED; option 1 and option 2 misstate the instrument entirely; option 3 confuses the timeline.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Equality and Social Justice \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the formal-equality rule exactly as Aristotle gives it in Nicomachean Ethics Book V, and name in one sentence the flaw the two-ladder census exposes.',
              solution: [
                'Sol. The rule first, then the flaw it carries.',
                'Formal rule: treat like cases alike, and unlike cases differently, in proportion to their relevant differences.',
                'Now name the flaw: the rule is silent about the criterion of likeness and about the structure of the contest.',
                'Hence the census: one rule can govern two ladders \u2014 8 rungs against 5 with the bottom 2 missing \u2014 and still leave the unequal contest standing.',
              ],
              answer: 'Like cases alike, unlike proportionally \u2014 and the flaw: the rule polices treatment, never structure.',
            },
            {
              q: 'Name equality\u2019s four registers and give one constitutional instrument for each.',
              solution: [
                'Sol. Four registers, four instruments.',
                'Legal: equality before the law \u2014 Article 14.',
                'Political: equality of voice \u2014 universal adult franchise, Article 326.',
                'Social: equality of status \u2014 untouchability abolished outright, Article 17.',
                'Economic: livelihood \u2014 the Directive Principles, Articles 38\u201339.',
                'So the registers are not synonyms: each carries its own instrument, and a gain in one need not transfer to another.',
              ],
              answer: 'Legal (Art. 14); political (Art. 326); social (Art. 17); economic (Arts. 38\u201339).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'In the two-ladder census, ladder A has 8 rungs and ladder B has 5 with the bottom 2 missing. Compute the first usable rung and the leap from the floor on each ladder, and state what the comparison shows.',
              solution: [
                'Sol. Count positions, not promises.',
                'Ladder A: the first rung sits one step from the floor \u2014 leap 1 \u2014 and all 8 rungs follow in turn.',
                'Now ladder B: the bottom 2 rungs are missing, so the first usable rung is the third \u2014 leap 3 \u2014 and the top sits at rung 5.',
                'So the same open rule governs contests that differ structurally: leaps of 1 and 3, tops of 8 and 5.',
                'Hence formal equality reproduces the structure it inherits: it polices the treatment, never the ladder.',
              ],
              answer: 'A: leap 1, top 8; B: leap 3, top 5 \u2014 one rule, two structures.',
            },
            {
              q: 'A 50,000-seat arena plays 8 home games at an average attendance of 40,000, and every ticket carries a \u20b925 premium paid freely to watch the star. Compute the season\u2019s premium pool and state what the entitlement chain says about it.',
              solution: [
                'Sol. Multiply the census in two steps.',
                'Step 1 \u2014 entries: 8 \u00d7 40,000 = 3,20,000 premium-paying attendances.',
                'Step 2 \u2014 pool: 3,20,000 \u00d7 \u20b925 = \u20b980,00,000 \u2014 80 lakh in one season.',
                'Now run the chain: each payment was voluntary and informed, so justice in transfer holds 3,20,000 times; acquisition holds; no violation is traced.',
                'Hence D2 \u2014 the star on 80 lakh \u2014 is just on the historical reading, whatever pattern it shows.',
              ],
              answer: '8 \u00d7 40,000 \u00d7 \u20b925 = \u20b980,00,000 \u2014 just on the chain, contested as a pattern.',
              figures: [
                {
                  caption: 'The premium pool priced step by step: 8 games, 40,000 average attendance, \u20b925 premium \u2014 3,20,000 entries pooling \u20b980,00,000.',
                  svg: pol2BSol1({ aria: 'A census strip of chips reading 8 games, 40,000 average attendance and 25 rupees premium, equals a highlighted result chip of 80,00,000 rupees; two step lines below read 8 times 40,000 equals 3,20,000 entries, and 3,20,000 times 25 equals 80,00,000 rupees, or 80 lakh.' }),
                },
              ],
            },
            {
              q: 'Sort each case into its register and, for the economic ones, into of-opportunity or of-outcome: (a) a two-glasses custom at a tea stall; (b) a scholarship reserved for first-generation learners; (c) a statutory equal-pay rule; (d) a wealth ceiling on urban property.',
              solution: [
                'Sol. Name the register first, then the equality-of kind.',
                '(a) The two-glasses custom \u2014 the SOCIAL register: equal rupees, unequal dignity.',
                '(b) The first-generation scholarship \u2014 the ECONOMIC register, of OPPORTUNITY: it repairs the bottom rungs and leaves the contest open.',
                '(c) The equal-pay rule \u2014 ECONOMIC, of OUTCOME-leaning: it fixes the terms of the result itself.',
                '(d) The wealth ceiling \u2014 ECONOMIC, of OUTCOME: the ceiling, not the entry, is the target.',
                'Hence the sort: one social, one opportunity, two outcome-style claims \u2014 and only the scholarship adds rungs without fixing the finish.',
              ],
              answer: '(a) social; (b) economic, of opportunity; (c) and (d) economic, of outcome.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Behind the veil you must rank V1 = (22, 11, 11) against V2 = (15, 14, 13), in thousands. Compute both averages and minimums, apply the maximin rule, and state which world the average rule would pick.',
              solution: [
                'Sol. Compute both readings, then apply each rule.',
                'V1: average = 44 \u00f7 3 \u2248 14.67; minimum = 11. V2: average = 42 \u00f7 3 = 14; minimum = 13.',
                'Now the maximin: compare floors \u2014 13 beats 11, so the veil picks V2.',
                'So the average rule picks V1 (14.67 beats 14) \u2014 the two readings diverge exactly as W1 and W2 did.',
                'Hence the fresh pair repeats the lesson: floors first behind the veil, totals only after.',
              ],
              answer: 'V1 avg 14.67 min 11; V2 avg 14 min 13 \u2014 the maximin picks V2, the average picks V1.',
              figures: [
                {
                  caption: 'The maximin recomputation on the fresh pair: V1\u2019s bars (22, 11, 11) with pills avg 14.67 and min 11; V2\u2019s bars (15, 14, 13) with pills avg 14 and min 13 \u2014 the maximin picks V2, the average picks V1.',
                  svg: pol2BSol2({ aria: 'Two distribution cards with three bars each: V1 at 22, 11, 11 with pills reading avg 14.67 and min 11, and V2 at 15, 14, 13 with pills reading avg 14 and min 13; verdict pills below report the maximin picking V2 because 13 beats 11, and the average picking V1 because 14.67 beats 14.' }),
                },
              ],
            },
            {
              q: 'A ministry tests three plans by the difference principle: the least-advantaged monthly incomes are \u20b92,100 under plan A, \u20b92,400 under plan B and \u20b92,300 under plan C. Run the three-plan test and name the plan that passes.',
              solution: [
                'Sol. The difference principle reads one number per plan: the floor.',
                'A\u2019s floor is \u20b92,100; C\u2019s is \u20b92,300; B\u2019s is \u20b92,400.',
                'Now rank the floors: 2,400 > 2,300 > 2,100, so B offers the greatest benefit to the least advantaged.',
                'So B passes and A and C fail \u2014 even though C\u2019s floor beats A\u2019s by 200 and C\u2019s average may beat B\u2019s.',
                'Hence the maximin brought into the ministry: the plan is chosen by its worst case, never by its total.',
              ],
              answer: 'Plan B passes \u2014 its \u20b92,400 floor is the greatest benefit the least advantaged can be offered.',
              figures: [
                {
                  caption: 'The three-plan test as a bar read-out: floors \u20b92,100 (A), \u20b92,400 (B) and \u20b92,300 (C), with plan B \u2014 the highest floor \u2014 highlighted as the plan the difference principle passes.',
                  svg: pol2BSol3({ aria: 'Three bars for the least-advantaged floors: plan A at 2,100 rupees, plan B at 2,400 rupees highlighted green as the plan that passes, and plan C at 2,300 rupees; a verdict pill reads the difference principle picks B, its floor is the highest, and a note reads 2,100 less than 2,300 less than 2,400.' }),
                },
              ],
            },
            {
              q: 'State the three clauses of Nozick\u2019s entitlement theory and give the verdict on D2 \u2014 the star\u2019s \u20b980,00,000 pool \u2014 when every step from D1 was voluntary and no violation is traced.',
              solution: [
                'Sol. Three clauses, then the verdict.',
                'Justice in acquisition: holdings must originate without violation.',
                'Justice in transfer: every exchange voluntary and informed.',
                'Rectification: traced violations must be corrected.',
                'Now apply them to the season: acquisition holds, all 3,20,000 transfers hold, and no violation is traced \u2014 so the chain is clean end to end.',
                'Hence D2 is just on the historical reading, however unequal the pattern; only a traced violation could reopen it.',
              ],
              answer: 'Acquisition, transfer, rectification \u2014 all hold, so D2 stands whatever pattern it shows.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Reconstruct the Poona Pact ledger: the Communal Award of 16 August 1932 and the Pact of 24 September 1932. Compute the increase in reserved seats and state what was traded away.',
              solution: [
                'Sol. Ledger first, trade second.',
                'The Communal Award reserved 71 seats for the Depressed Classes through separate electorates.',
                'Gandhi began a fast unto death against the separate electorates; the Pact followed 39 days later.',
                'Now the arithmetic: 148 \u2212 71 = 77 \u2014 the reserved seats rose by 77, to 148.',
                'Hence the trade: separate electorates surrendered, reserved seats within the joint electorate more than doubled.',
              ],
              answer: '71 \u2192 148 reserved seats (+77); separate electorates were traded for joint-electorate seats.',
              figures: [
                {
                  caption: 'The Poona Pact ledger, step by step: the Award\u2019s 71 seats of 16 August 1932 against the Pact\u2019s 148 of 24 September 1932, with the +77 step marked.',
                  svg: pol2BSol4({ aria: 'Two bars on a shared base: the Communal Award bar at 71 seats dated 16 August 1932 and the Poona Pact bar at 148 seats dated 24 September 1932, an arrow marked plus 77 joining the tops, and a ledger line reading 148 minus 71 equals 77 reserved seats across 39 days.' }),
                },
              ],
            },
            {
              q: 'Apply Sen\u2019s capability test to the two workers who both earn \u20b912,000 \u2014 worker M with the 2-hour commute and the dear food basket, worker T with the walk to work \u2014 and state what an income-only audit misses.',
              solution: [
                'Sol. Same means, different conversions.',
                'Both workers hold \u20b912,000, so the resource reading scores them exactly equal.',
                'Now trace the conversion factors: worker M spends 2 hours a day commuting and buys from a dear food basket; worker T converts the same income into rest, nutrition and learning.',
                'So the achieved capability sets diverge even though the incomes do not.',
                'Hence an income-only audit misses the conversion \u2014 equality of what? is the question, and income is not the answer.',
              ],
              answer: 'Equal \u20b912,000, unequal lives \u2014 the audit misses the conversion factors.',
            },
            {
              q: 'Classify as of-opportunity or of-outcome, with one reason each: (a) open entrance tests for all; (b) a scholarship that pays coaching fees for first-generation learners; (c) a rule that every department\u2019s intake must mirror the population\u2019s composition.',
              solution: [
                'Sol. Ask what each policy fixes: the start or the result.',
                '(a) Open entrance tests \u2014 of OPPORTUNITY: the contest is opened, nothing about the finish is set.',
                '(b) The coaching scholarship \u2014 still of OPPORTUNITY: it adds the missing bottom rungs so the leap shrinks, but the contest stays open.',
                '(c) Composition mirroring \u2014 of OUTCOME: the distribution of results is fixed in advance, whatever the contest produces.',
                'Hence the line runs between repairing starting points and fixing end-states \u2014 fair equality of opportunity sits with (a) and (b); (c) is the outcome-equaliser the difference principle does not demand.',
              ],
              answer: '(a) opportunity; (b) opportunity (repaired starts); (c) outcome.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A Rawlsian concedes that every transfer in the stadium season was voluntary \u2014 and still condemns D2. Write the two-step argument, and name the claim about liberty that Nozick answers with.',
              solution: [
                'Sol. Grant the history, contest the pattern.',
                'Granted: every step was voluntary \u2014 the historical test is passed, and the chain holds link by link.',
                'Now the patterned reply: justice also asks about the SHAPE the chain leaves behind \u2014 a star on \u20b980,00,000 while the worst-off fan\u2019s position never moves.',
                'The difference principle poses the structural question: could the season\u2019s inequality have been arranged to the greatest benefit of the least advantaged? A pool that flows to one end is not such an arrangement.',
                'So the Rawlsian verdict: voluntary steps can still end in a pattern worth reversing.',
                'And Nozick\u2019s answer is the liberty claim: to HOLD any pattern, the state must continuously forbid exactly the transfers free people choose \u2014 liberty upsets patterns.',
              ],
              answer: 'Voluntary steps, unjust pattern \u2014 and Nozick\u2019s reply: liberty upsets patterns.',
            },
            {
              q: 'Reconstruct Ambedkar\u2019s annihilation argument from Annihilation of Caste (1936): why is caste a graded inequality that formal equality cannot reach, and why annihilation rather than reorganisation?',
              solution: [
                'Sol. The address, the argument, the verdict.',
                'The 1936 address for the Jat-Pat-Todak Mandal was cancelled before delivery; Ambedkar self-published it the same year.',
                'Now the argument: caste is not a division of labour but a division of labourers \u2014 a hierarchy in which each rung\u2019s rules differ, so the inequality is graded, not binary.',
                'Formal equality treats like cases alike, but caste manufactures the unlikeness itself: the bottom rungs are missing by design, and the rule above them stays clean.',
                'Hence annihilation, not reorganisation: rearranging ranks leaves the grading intact; only destroying caste\u2019s rules reaches the flaw the two-ladder census names.',
              ],
              answer: 'Caste grades the unlikeness itself; legal equality cannot reach it \u2014 annihilation, not reorganisation.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Between Rawls\u2019s veil and Nozick\u2019s chain, what survives of equality as a political ideal? State one claim each theory keeps and one each surrenders.',
              solution: [
                'Sol. Two keeps, two surrenders, one survivor.',
                'Rawls keeps STRUCTURE as sovereign: the veil ranks worst cases first, so equality survives as a claim on how contests are built.',
                'Rawls surrenders END-STATE equality: the difference principle licenses inequalities, so equal shares are never the target.',
                'Nozick keeps the VOLUNTARY PATH: equality survives as an equal standing to choose, transfer and contract.',
                'Nozick surrenders the PATTERN: whatever unequal shape consent leaves, the theory will not correct.',
                'Hence what survives on both sides is equality of STANDING \u2014 equal voices behind the veil, equal hands on the chain \u2014 while equal outcomes survive on neither.',
              ],
              answer: 'Standing survives on both; outcome-equality survives on neither.',
            },
            {
              q: 'Assemble the lesson\u2019s six censuses into one verdict: the two ladders, W1 against W2, the \u20b980,00,000 pool, the 71-to-148 ledger, the three-plan test, and the two \u20b912,000 workers \u2014 what single question does each hand to the next?',
              solution: [
                'Sol. Each census hands its question to the next.',
                'The two ladders ask: is the rule open, or the structure broken? \u2014 the registers answer with instruments.',
                'W1 against W2 asks: whose misery counts? \u2014 the veil and the maximin answer: the worst case first.',
                'The \u20b980,00,000 pool asks: does a just path excuse its pattern? \u2014 the chain says yes, the difference principle says no.',
                'The 71-to-148 ledger asks: what price political equality? \u2014 the Pact\u2019s answer: separate electorates traded for 77 more seats.',
                'The three-plan test asks: which inequality may stand? \u2014 the one whose floor is highest. The two \u20b912,000 workers ask: equality of what? \u2014 Sen\u2019s answer: of capability, not of income.',
                'Hence the single question running through all six: equality of WHAT, measured by WHOM, enforced by WHICH instrument.',
              ],
              answer: 'Equality of what, measured by whom, enforced by which instrument \u2014 six censuses, one question.',
            },
          ],
        },
      ],
    },
  ],
}
