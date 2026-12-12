import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat A palette — the DLD slate 11-hex set ONLY (ch.2 census law)    */
/* ------------------------------------------------------------------ */
const c2A = {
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
const f2A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2A = (v: number): number => Math.round(v * 10) / 10

const pol2ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2A(x)}" y="${r2A(y)}" font-family="${f2A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2A(x1)}" y1="${r2A(y1)}" x2="${r2A(x2)}" y2="${r2A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol2ADot = (x: number, y: number, color = c2A.ink, r = 4): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="${r}" fill="${color}"/>`

const pol2ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2A(x)}" y="${r2A(y)}" width="${r2A(w)}" height="${r2A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2A(x)}" y="${r2A(y)}" width="${r2A(w)}" height="${r2A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2ABar = pol2ARect

const pol2AArrow = (x1: number, y1: number, x2: number, y2: number, color = c2A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol2ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2A(x2)},${r2A(y2)} ${r2A(bx + px * 4.5)},${r2A(by + py * 4.5)} ${r2A(bx - px * 4.5)},${r2A(by - py * 4.5)}" fill="${color}"/>`
}

const pol2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* amendment-16 helpers: number badge (>= 10.5 units, dark ink on a light disc,
   semantic colour on the ring) and a computed-width pill (label >= 9.5 units) */
const pol2ABadge = (x: number, y: number, label: string, ring: string): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="11.5" fill="${c2A.white}" stroke="${ring}" stroke-width="2"/>` +
  pol2ATxt(x, y + 4.2, label, 11.5, c2A.ink, 'middle', '700')

const pol2APill = (cx: number, cy: number, label: string, stroke: string, fill = c2A.white, ink = c2A.ink, size = 10): string => {
  const w = Math.round(label.length * size * 0.6 + 18)
  const h = Math.round(size * 1.9)
  return pol2ARrect(cx - w / 2, cy - h / 2, w, h, h / 2, fill, stroke, 1.8) +
    pol2ATxt(cx, cy + size * 0.36, label, size, ink, 'middle', '700')
}

/* B1 — the two concepts as two doors-of-the-mind panels */
const pol2AFig1 = (o: { aria: string }): string => {
  const W = 880, H = 500
  const p: string[] = []
  p.push(pol2ATxt(440, 30, 'the two concepts of liberty as two doors-of-the-mind panels (Berlin, 31 October 1958)', 13.5, c2A.ink, 'middle', '700'))
  /* left panel — negative */
  p.push(pol2ARect(50, 60, 370, 250, c2A.panel, c2A.teal, 2))
  p.push(pol2ABadge(72, 85, '1', c2A.teal))
  p.push(pol2ATxt(245, 90, 'NEGATIVE LIBERTY', 14, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(245, 112, 'the doors question: what stands between me and my ends?', 11.5, c2A.tealInk, 'middle'))
  const cw = 44, ch = 54, gap = 14
  const x0 = 245 - (5 * cw + 4 * gap) / 2 + cw / 2
  for (let i = 0; i < 10; i++) {
    const cx = x0 + (i % 5) * (cw + gap)
    const cy = 132 + Math.floor(i / 5) * (ch + 12)
    if (i < 6) {
      p.push(pol2ARect(cx - cw / 2, cy, cw, ch, c2A.white, c2A.teal, 2.2))
      p.push(pol2ADot(cx + cw / 2 - 9, cy + ch / 2, c2A.teal, 3))
    } else if (i < 8) {
      p.push(pol2ARect(cx - cw / 2, cy, cw, ch, c2A.white, c2A.green, 2.2))
      p.push(pol2ATxt(cx, cy + ch / 2 + 3.5, 'sign-in', 10, c2A.tealInk, 'middle', '700'))
    } else {
      p.push(pol2ARect(cx - cw / 2, cy, cw, ch, c2A.panel, c2A.red, 2.2))
      p.push(pol2ALine(cx - 8, cy + ch / 2, cx + 8, cy + ch / 2, c2A.red, 2.4))
    }
  }
  p.push(pol2ATxt(245, 278, 'count the open gates: 8 of 10 usable', 12, c2A.tealInk, 'middle', '700'))
  p.push(pol2APill(245, 340, 'absence of external impediments', c2A.teal, c2A.white, c2A.ink, 10))
  p.push(pol2ATxt(245, 382, 'unfreedom = an impediment others deliberately place', 11.5, c2A.tealInk, 'middle'))
  /* right panel — positive */
  p.push(pol2ARect(460, 60, 370, 250, c2A.panel, c2A.orange, 2))
  p.push(pol2ABadge(482, 85, '2', c2A.orange))
  p.push(pol2ATxt(645, 90, 'POSITIVE LIBERTY', 14, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(645, 112, 'the wheel question: who is in control of my life?', 11.5, c2A.tealInk, 'middle'))
  p.push(`<circle cx="645" cy="185" r="52" fill="${c2A.white}" stroke="${c2A.ink}" stroke-width="2.4"/>`)
  p.push(`<circle cx="645" cy="185" r="12" fill="${c2A.teal}"/>`)
  p.push(pol2ALine(645, 185, 645, 133, c2A.ink, 2))
  p.push(pol2ALine(645, 185, 698, 200, c2A.ink, 2))
  p.push(pol2ALine(645, 185, 592, 200, c2A.ink, 2))
  p.push(pol2ADot(592, 200, c2A.teal, 7))
  p.push(pol2ADot(698, 200, c2A.red, 7))
  p.push(pol2ATxt(548, 140, 'the self that resolves', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ALine(566, 146, 590, 194, c2A.sep, 1.4, '3 3'))
  p.push(pol2ATxt(742, 140, 'the self that smokes', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ALine(716, 146, 700, 194, c2A.sep, 1.4, '3 3'))
  p.push(pol2ATxt(645, 278, 'run the who-decides test on every act', 12, c2A.tealInk, 'middle', '700'))
  p.push(pol2APill(645, 340, 'source of control over the self', c2A.orange, c2A.white, c2A.ink, 10))
  p.push(pol2ATxt(645, 382, 'unfreedom = a self not one\u2019s own at the wheel', 11.5, c2A.tealInk, 'middle'))
  /* bottom band */
  p.push(pol2ATxt(440, 436, 'both concepts live inside ONE lecture: the same word names an absence-question and a source-question', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(440, 462, 'the exam splits them by the question each asks \u2014 two layers of one answer, not two rivals', 12, c2A.mid, 'middle'))
  return pol2ASvg(W, H, o.aria, p)
}

/* B2 — the campus-gate census bar ledger: 10 gate cells + the 80% pill */
const pol2AFig2 = (o: { aria: string }): string => {
  const W = 880, H = 430
  const p: string[] = []
  p.push(pol2ATxt(440, 30, 'the campus-gate census: 10 gates = 6 unlocked + 2 sign-in + 2 locked', 13.5, c2A.ink, 'middle', '700'))
  const cw = 62, ch = 76, gap = 12
  const x0 = (880 - (10 * cw + 9 * gap)) / 2
  for (let i = 0; i < 10; i++) {
    const cx = x0 + i * (cw + gap)
    const ring = i < 6 ? c2A.teal : i < 8 ? c2A.green : c2A.red
    p.push(pol2ABadge(cx + cw / 2, 58, String(i + 1), ring))
    const fill = i >= 8 ? c2A.panel : c2A.white
    p.push(pol2ARect(cx, 78, cw, ch, fill, ring, 2.2))
    if (i < 6) p.push(pol2ADot(cx + cw - 12, 78 + ch / 2, c2A.teal, 3.5))
    if (i >= 6 && i < 8) p.push(pol2ATxt(cx + cw / 2, 78 + ch / 2 + 3.5, 'sign-in', 10, c2A.tealInk, 'middle', '700'))
    if (i >= 8) p.push(pol2ALine(cx + 12, 78 + ch / 2, cx + cw - 12, 78 + ch / 2, c2A.red, 2.4))
  }
  p.push(pol2APill(280, 196, '6 unlocked', c2A.teal, c2A.white, c2A.ink, 10.5))
  p.push(pol2APill(440, 196, '2 sign-in', c2A.green, c2A.white, c2A.ink, 10.5))
  p.push(pol2APill(600, 196, '2 locked', c2A.red, c2A.white, c2A.ink, 10.5))
  p.push(pol2ATxt(440, 246, 'usable = 6 unlocked + 2 sign-in = 8 gates \u2014 the negative reading charges only the 2 locked', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2APill(440, 292, '8 of 10 gates usable = 80%', c2A.teal, c2A.panel, c2A.ink, 12))
  p.push(pol2ATxt(440, 336, 'the count\u2019s one honest subtraction: 10 \u2212 2 locked = 8 usable', 12.5, c2A.tealInk, 'middle'))
  p.push(pol2ATxt(440, 384, 'the poverty critique waits below: the beggar\u2019s bridge charges no gate \u2014 and that is the critique', 12, c2A.mid, 'middle'))
  return pol2ASvg(W, H, o.aria, p)
}

/* B3 — MacCallum's triad triangle, on the curfew case */
const pol2AFig3 = (o: { aria: string }): string => {
  const W = 820, H = 470
  const p: string[] = []
  p.push(pol2ATxt(410, 30, 'MacCallum 1967: x is free from y to do/be z', 13.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(410, 55, 'every freedom claim instantiates three variables \u2014 the triad, on the curfew case', 12, c2A.mid, 'middle'))
  p.push(pol2ALine(410, 140, 250, 320, c2A.sep, 2))
  p.push(pol2ALine(410, 140, 570, 320, c2A.sep, 2))
  p.push(pol2ALine(250, 320, 570, 320, c2A.sep, 2))
  p.push(pol2ARect(335, 100, 150, 52, c2A.white, c2A.ink, 2))
  p.push(pol2ATxt(410, 122, 'x \u2014 the agent', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(410, 140, 'the first-year student', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(165, 305, 170, 60, c2A.panel, c2A.red, 2))
  p.push(pol2ATxt(250, 328, 'y \u2014 the constraint', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(250, 348, 'the 10 pm curfew order', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(485, 305, 170, 60, c2A.panel, c2A.teal, 2))
  p.push(pol2ATxt(570, 328, 'z \u2014 the end', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(570, 348, 'the night library\u2019s desk', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ABadge(322, 96, '1', c2A.ink))
  p.push(pol2ABadge(152, 308, '2', c2A.red))
  p.push(pol2ABadge(472, 308, '3', c2A.teal))
  p.push(pol2ATxt(292, 218, 'free FROM', 12, c2A.red, 'middle', '700'))
  p.push(pol2ATxt(528, 218, 'free TO', 12, c2A.green, 'middle', '700'))
  p.push(pol2ATxt(410, 296, 'the pair every debate prices', 11.5, c2A.tealInk, 'middle'))
  p.push(pol2ATxt(410, 410, 'change the y and the debate changes: a locked library (negative), a shaped want (positive),', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(410, 436, 'a warden\u2019s whim (republican) \u2014 the x and the z stay fixed', 12.5, c2A.ink, 'middle', '700'))
  return pol2ASvg(W, H, o.aria, p)
}

/* B4 — the kind-master strip: interference 0, domination 1 */
const pol2AFig4 = (o: { aria: string }): string => {
  const W = 880, H = 430
  const p: string[] = []
  p.push(pol2ATxt(440, 30, 'the kind master: the whip that never lands still prices the servant', 13.5, c2A.ink, 'middle', '700'))
  p.push(pol2ARect(60, 70, 370, 200, c2A.panel, c2A.ink, 2))
  p.push(pol2ATxt(245, 100, 'THE FACTS OF THE HOUSEHOLD', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(245, 128, 'a master who has never raised the whip', 11.5, c2A.tealInk, 'middle'))
  p.push(pol2ATxt(245, 148, 'a servant who has never refused', 11.5, c2A.tealInk, 'middle'))
  p.push(pol2ATxt(245, 168, 'the whip hangs by the door, oiled and at hand', 11.5, c2A.tealInk, 'middle'))
  p.push(pol2ALine(120, 96, 120, 196, c2A.ink, 2.2))
  p.push(pol2ADot(120, 96, c2A.amber, 5))
  p.push(pol2ALine(120, 196, 108, 224, c2A.amber, 1.8))
  p.push(pol2ATxt(140, 216, 'the whip on the wall', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(450, 70, 370, 200, c2A.white, c2A.orange, 2))
  p.push(pol2ATxt(635, 100, 'THE REPUBLICAN PRICING', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2APill(635, 138, 'interference = 0', c2A.teal, c2A.white, c2A.ink, 10.5))
  p.push(pol2APill(635, 176, 'domination = 1', c2A.red, c2A.white, c2A.ink, 10.5))
  p.push(pol2APill(635, 214, 'unfree on the arbitrariness test', c2A.orange, c2A.white, c2A.ink, 10.5))
  p.push(pol2APill(300, 310, 'interference 0', c2A.teal, c2A.panel, c2A.ink, 12))
  p.push(pol2APill(580, 310, 'domination 1', c2A.red, c2A.panel, c2A.ink, 12))
  p.push(pol2ATxt(440, 366, 'the arbitrariness test: could he interfere at will? \u2014 if yes, the capacity itself is the unfreedom', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(440, 398, 'Pettit 1997: non-domination is security against arbitrary power, not the absence of interference', 12, c2A.mid, 'middle'))
  return pol2ASvg(W, H, o.aria, p)
}

/* B5 — the Dandi route line: 12 Mar -> 6 Apr 1930 */
const pol2AFig5 = (o: { aria: string }): string => {
  const W = 880, H = 440
  const p: string[] = []
  p.push(pol2ATxt(440, 30, 'the Dandi March: 12 March \u2192 6 April 1930 \u2014 the freedom claim walked, not argued', 13.5, c2A.ink, 'middle', '700'))
  const x1 = 110, y1 = 268, x2 = 770, y2 = 228
  p.push(pol2ALine(x1, y1, x2, y2, c2A.ink, 2.6))
  for (let i = 1; i <= 24; i++) {
    const f = i / 25
    const px = x1 + (x2 - x1) * f
    const py = y1 + (y2 - y1) * f
    p.push(pol2ADot(px, py, c2A.sep, 3))
  }
  p.push(pol2ADot(x1, y1, c2A.green, 7))
  p.push(pol2ADot(x2, y2, c2A.teal, 7))
  p.push(pol2ARect(50, 178, 180, 56, c2A.white, c2A.green, 2))
  p.push(pol2ATxt(140, 202, 'Sabarmati Ashram', 12, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(140, 222, '12 March 1930', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(650, 118, 190, 56, c2A.white, c2A.teal, 2))
  p.push(pol2ATxt(745, 142, 'Dandi salt pans', 12, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(745, 162, '6 April 1930', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2APill(160, 330, '78 marchers depart', c2A.green, c2A.white, c2A.ink, 10.5))
  p.push(pol2APill(440, 340, '24 marching nights', c2A.orange, c2A.white, c2A.ink, 10.5))
  p.push(pol2APill(720, 330, '387 km \u2248 240 miles', c2A.teal, c2A.white, c2A.ink, 10.5))
  p.push(pol2ATxt(440, 392, 'a pinch of salt: the law taxed it, the march made it \u2014 swaraj priced in steps, not syllogisms', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(440, 418, 'the march built the deciding self it claimed: discipline practised nightly, 24 nights running', 12, c2A.mid, 'middle'))
  return pol2ASvg(W, H, o.aria, p)
}

/* S1 — the campus recount waterfall (L2 solution figure) */
const pol2ASol1 = (o: { aria: string }): string => {
  const W = 780, H = 370
  const p: string[] = []
  p.push(pol2ATxt(390, 30, 'the campus recount: 10 gates minus the 2 locked = 8 usable', 13.5, c2A.ink, 'middle', '700'))
  const base = 250, scale = 14
  p.push(pol2ALine(100, base, 680, base, c2A.ink, 1.8))
  p.push(pol2ABar(140, base - 10 * scale, 120, 10 * scale, c2A.panel, c2A.ink, 2))
  p.push(pol2ATxt(200, base - 10 * scale - 10, '10 gates', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ABar(330, base - 10 * scale, 120, 2 * scale, c2A.white, c2A.red, 2))
  p.push(pol2ATxt(390, base - 10 * scale - 10, '\u22122 locked', 12.5, c2A.red, 'middle', '700'))
  p.push(pol2ABar(520, base - 8 * scale, 120, 8 * scale, c2A.white, c2A.teal, 2.2))
  p.push(pol2ATxt(580, base - 8 * scale - 10, '8 usable', 12.5, c2A.teal, 'middle', '700'))
  p.push(pol2APill(390, 302, '8 of 10 = 80%', c2A.teal, c2A.panel, c2A.ink, 12))
  p.push(pol2ATxt(390, 344, '6 unlocked + 2 sign-in = 8 \u2014 the census\u2019s honest arithmetic, re-priced gate by gate', 12, c2A.tealInk, 'middle'))
  return pol2ASvg(W, H, o.aria, p)
}

/* S2 — the triad on the scholarship-portal case (L3 solution figure) */
const pol2ASol2 = (o: { aria: string }): string => {
  const W = 780, H = 420
  const p: string[] = []
  p.push(pol2ATxt(390, 30, 'the triad on the scholarship portal: x, y, z', 13.5, c2A.ink, 'middle', '700'))
  p.push(pol2ALine(390, 130, 250, 300, c2A.sep, 2))
  p.push(pol2ALine(390, 130, 530, 300, c2A.sep, 2))
  p.push(pol2ALine(250, 300, 530, 300, c2A.sep, 2))
  p.push(pol2ARect(315, 92, 150, 50, c2A.white, c2A.ink, 2))
  p.push(pol2ATxt(390, 114, 'x \u2014 the applicant', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(390, 132, 'the final-year student', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(150, 285, 200, 60, c2A.panel, c2A.red, 2))
  p.push(pol2ATxt(250, 308, 'y \u2014 the constraint', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(250, 328, 'the 5 pm portal cut-off', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(430, 285, 200, 60, c2A.panel, c2A.teal, 2))
  p.push(pol2ATxt(530, 308, 'z \u2014 the end', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(530, 328, 'filing that same evening', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ATxt(286, 212, 'free FROM', 12, c2A.red, 'middle', '700'))
  p.push(pol2ATxt(498, 212, 'free TO', 12, c2A.green, 'middle', '700'))
  p.push(pol2ATxt(390, 276, 'the pair the answer prices', 11.5, c2A.tealInk, 'middle'))
  p.push(pol2ATxt(390, 380, 'the cut-off is a rule deliberately placed \u2014 the negative reading\u2019s y, cleanly instantiated', 12.5, c2A.ink, 'middle', '700'))
  return pol2ASvg(W, H, o.aria, p)
}

/* S3 — the two-selves ladder (L4 solution figure) */
const pol2ASol3 = (o: { aria: string }): string => {
  const W = 780, H = 390
  const p: string[] = []
  p.push(pol2ATxt(390, 30, 'the two-selves ladder: impulse \u2192 habit \u2192 resolution', 13.5, c2A.ink, 'middle', '700'))
  p.push(pol2ARect(80, 270, 200, 76, c2A.panel, c2A.red, 2))
  p.push(pol2ABadge(102, 268, '1', c2A.red))
  p.push(pol2ATxt(180, 300, 'STOP 1 \u2014 impulse', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(180, 322, 'the want of the moment decides', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(290, 190, 200, 76, c2A.panel, c2A.amber, 2))
  p.push(pol2ABadge(312, 188, '2', c2A.amber))
  p.push(pol2ATxt(390, 220, 'STOP 2 \u2014 habit', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(390, 242, 'the nightly pattern decides', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2ARect(500, 110, 210, 76, c2A.white, c2A.teal, 2))
  p.push(pol2ABadge(522, 108, '3', c2A.teal))
  p.push(pol2ATxt(605, 140, 'STOP 3 \u2014 resolution', 12.5, c2A.ink, 'middle', '700'))
  p.push(pol2ATxt(605, 162, 'the deciding self decides', 10.5, c2A.tealInk, 'middle'))
  p.push(pol2AArrow(262, 268, 300, 240, c2A.ink, 2.2))
  p.push(pol2AArrow(472, 188, 510, 160, c2A.ink, 2.2))
  p.push(pol2APill(180, 216, 'who decided?', c2A.red, c2A.white, c2A.ink, 10))
  p.push(pol2ATxt(390, 360, 'the who-decides test names the self that is the SOURCE of the act \u2014 not merely which act followed', 12.5, c2A.ink, 'middle', '700'))
  return pol2ASvg(W, H, o.aria, p)
}

export const lessonPol2A: Lesson = {
  id: 'pol-freedom-negative-positive',
  number: '2.1',
  title: 'Freedom: Negative and Positive',
  concepts: [
    'freedom as the absence of external constraint',
    'Berlin\u2019s two concepts',
    'the open-doors reading',
    'self-mastery and its two selves',
    'MacCallum\u2019s triad',
    'the harm principle',
    'republican non-domination',
    'swaraj as self-rule',
  ],
  objectives: [
    'State Berlin\u2019s two concepts with their 1958 date and their question-split',
    'Apply the negative reading to a named constraint census',
    'Run the positive reading\u2019s who-decides test on a real case',
    'Instantiate MacCallum\u2019s triad on a fresh situation',
    'Distinguish non-interference from non-domination and price the difference on the kind-master case',
  ],
  prerequisites: ['pol-power-and-its-faces', 'pol-authority-and-legitimacy'],
  sources: ['berlin-1958', 'heywood-politics', 'ncert-political-theory', 'hind-swaraj-1909', 'dandi-1930'],
  blocks: [
    { kind: 'heading', text: 'Freedom begins as a boundary question' },
    {
      kind: 'para',
      text: 'Every political vocabulary has one word that people will die for and cannot define \u2014 and for the modern age that word is FREEDOM. This lesson refuses the single definition and maps the three great readings of the word, because exam papers, courtrooms and street protests all turn on which reading is doing the work. The NCERT floor gives the shared starting point: freedom is the absence of externally imposed constraints \u2014 of constraints IMPOSED, note, not of every obstacle the world contains. A mountain does not make the climber unfree; a wall with a guard does. The distinction between the world\u2019s resistance and other people\u2019s impositions is the seed the whole lesson grows from.',
    },
    {
      kind: 'para',
      text: 'Look closely at any freedom claim and you will find it hiding TWO questions, not one. The first is an ABSENCE question: what stands between me and what I am trying to do \u2014 and is it something somebody placed there? The second is a SOURCE question: when I act, who is really deciding \u2014 the self I recognise as mine, or an impulse, a habit, an appetite, a fear that has taken the wheel without my consent? Political theory\u2019s three centuries of argument about liberty are, at bottom, arguments about which question comes first. The negative tradition puts the absence question first; the positive tradition puts the source question first; and the republican tradition, as we shall see, prices a risk the first two both leave off the books.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The two questions every freedom claim hides',
      text: 'Behind every claim \u201cI am free\u201d or \u201cI am unfree\u201d stand two further questions: (1) the ABSENCE question \u2014 from WHAT am I free, and who placed the obstacle? and (2) the SOURCE question \u2014 WHO decided the act: the self I own, or a self that owns me? Berlin\u2019s two concepts are these two questions each promoted to the whole of liberty, and MacCallum\u2019s triad below is the formula that houses both. The exam splits them by their questions, not their slogans.',
    },
    {
      kind: 'para',
      text: 'To keep every reading honest, the lesson carries its own witness: a single campus and a small census of its ten gates. Six stand unlocked all day; two open only after a sign-in at the security desk; two are kept locked \u2014 the maintenance corridor and the old chemistry block. Ten gates, one campus, and every reading of freedom this lesson meets can be run on that one little world. The census is OUR OWN constructed instance at teaching scale \u2014 a model of the method, not a report from the field \u2014 and every number it produces (6 + 2 + 2 = 10, 8 of 10 usable, 80%) is recomputed in this lesson\u2019s engine before you see it in prose.',
    },
    { kind: 'heading', text: 'The negative reading: the open-doors concept' },
    {
      kind: 'para',
      text: 'The negative reading takes the absence question and makes it the whole of liberty: you are free, on this reading, to the degree that NO other human being deliberately blocks your paths. The classic statement is Isaiah Berlin\u2019s inaugural lecture at Oxford, \u201cTwo Concepts of Liberty\u201d, delivered on 31 October 1958 \u2014 a date worth memorising to the day. Negative liberty is liberty FROM, and the absence has a particular shape: not the absence of difficulty (the world supplies plenty), not of incapacity (bodies supply their own), but the absence of IMPEDIMENTS DELIBERATELY PLACED by other human beings. The walker is not made unfree by the rain; the walker is made unfree by the man who locks the gate and holds the key.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Negative liberty (Berlin, 31 October 1958)',
      text: 'You are politically free in the NEGATIVE sense to the degree that no other human being interferes with your activity: liberty is the ABSENCE OF EXTERNAL IMPEDIMENTS deliberately placed in your path by others. Thus, $\\text{liberty}_{neg} \\equiv \\text{absence of impediments placed by others}$ \u2014 the operative words are external (not my limp, not my budget) and deliberately placed (not the storm, but the warden). Unfreedom is an obstacle with an author; everything else \u2014 incapacity, poverty, appetite \u2014 the reading prices under other concepts, or not at all.',
    },
    {
      kind: 'para',
      text: 'Run the reading on the campus census and it produces the lesson\u2019s first count. The ten gates split 6 + 2 + 2: six unlocked all day, two usable after the small transaction of signing in, two locked outright. The reading\u2019s question at each gate is narrow and answerable: has somebody placed an impediment in my path? The unlocked gates pass with zero charges. The sign-in gates pass too \u2014 a legible procedure that binds everyone regulates the path without blocking it. The two locked gates are the only charges on the sheet: paths somebody has deliberately closed. Hence the count: 8 of 10 gates usable, 80% \u2014 and the reading prices my unfreedom exactly where the locks are.',
    },
    {
      kind: 'example',
      title: 'The campus-gate census, worked',
      steps: [
        'Sol. The census is a constraint census: each gate is asked one question \u2014 who placed the block?',
        'Split the ten: 6 unlocked + 2 sign-in + 2 locked = 10 (the census\u2019s own arithmetic).',
        'Charge the locked 2: the maintenance corridor and the chemistry block are impediments deliberately placed.',
        'The sign-in 2 are procedure, not blockage \u2014 the rule binds everyone and leaves the path passable.',
        'Now count: usable = 6 + 2 = 8 gates; 8 of 10 = 80%.',
        'Hence the negative verdict: 80% of the campus\u2019s paths stand open, and unfreedom lives precisely in the two locks.',
      ],
      answer: '8 of 10 gates usable = 80%; the negative reading prices only the 2 locked.',
    },
    {
      kind: 'figure',
      caption: 'The campus-gate census drawn as a bar ledger. Ten numbered gate cells split into 6 unlocked, 2 sign-in and 2 locked; the read-out pill shows the negative reading\u2019s headline number, and the subtraction line shows the count\u2019s one honest bit of arithmetic \u2014 total gates minus locked gates equals usable gates.',
      svg: pol2AFig2({ aria: 'Ten numbered gate cells in a row: six teal-ringed unlocked gates, two blue-ringed sign-in gates and two red-ringed locked gates; legend pills for each class; a large pill reading 8 of 10 gates usable equals 80 percent; a note that 10 minus 2 locked equals 8 usable.' }),
    },
    {
      kind: 'para',
      text: 'But the negative reading has a critique waiting that every exam board rehearses. Consider the beggar who sleeps under the bridge \u2014 the classic case. Nobody locked him out of anywhere; no gate carries his name on a charge sheet; on the strict negative reading he is FREE, because no impediment was deliberately placed in his path. He is free to sleep under the bridge, says the critic, precisely as he is \u201cfree\u201d to starve. The critique\u2019s point is not that counting impediments is wrong but that the reading prices POVERTY as nothing: hunger, illiteracy and exhaustion also block paths, and they are distributed by other people\u2019s arrangements even when no single hand drew the lock. The negative reading\u2019s answer \u2014 poverty is unfreedom only when somebody deliberately imposed it \u2014 is principled, and it is the reading\u2019s most attacked wall.',
    },
    {
      kind: 'para',
      text: 'The negative reading then draws a boundary around ITSELF, and the boundary is Mill\u2019s harm principle. On Liberty, published in 1859, argues that the only purpose for which power may be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others: my liberty over my own life and body is SOVEREIGN, and society may intrude only to stop me damaging others. The hall census shows the test working: 200 seats, a speaker with an unpopular argument, a heckler who shouts him down. The heckler\u2019s VETO is the attempt to silence by noise \u2014 and note what it is: a HARM CLAIM, an assertion that the speech itself injures, not a demonstrated HARM. Under Mill\u2019s principle the audience\u2019s remedy is the ears it owns (walk out, argue back), not the veto; the 200 seats stay open because offence is not injury.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Not every obstacle counts \u2014 a hurricane, a limp and a law are not the same kind of unfreedom',
      text: 'The negative reading distinguishes THREE blockings students routinely merge. The hurricane blocks the road but is nobody\u2019s imposition \u2014 NATURE\u2019s resistance, unpriced by liberty vocabulary. The limp lives in the agent\u2019s own body \u2014 INCAPACITY, a matter for medicine, not liberty. The law was deliberately placed \u2014 it, and only it, is the negative reading\u2019s unfreedom. Exam answers that call a flood or famine \u201cfreedom\u2019s denial\u201d without an imposing author are marking themselves down; the concept\u2019s precision is the point.',
    },
    { kind: 'heading', text: 'The positive reading: the who-decides concept' },
    {
      kind: 'para',
      text: 'The positive reading takes the SECOND question \u2014 who is the source of control over my life? \u2014 and makes IT the whole of liberty. You are free not when paths are open but when the self that acts is genuinely YOURS: the man whose acts issue from his own deliberated will, not from an appetite, a fear or a habit that has taken the wheel. Berlin, in the very same lecture of 31 October 1958, gave this reading its classic form: positive liberty answers \u201cWho is master of me?\u201d \u2014 its wish is self-mastery, the division of every person into a self that ought to command and a self that ought to obey. Where the negative reading counts gates, the positive reading audits the will.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Positive liberty (the self-mastery reading)',
      text: 'You are free in the POSITIVE sense when you are the SOURCE of control over your own life: the self that deliberates and resolves, not the self that yields, is in charge of the act. Thus, $\\text{liberty}_{pos} \\equiv \\text{the self that resolves holding the wheel}$ \u2014 unfreedom here is an INTERNAL condition: impulse, habit, addiction, fear or false consciousness ruling from inside. The test is the who-decides test \u2014 for any act, name the self that decided it \u2014 and its politics is the building of deciding selves: education, discipline, institutions that train the will.',
    },
    {
      kind: 'para',
      text: 'The reading\u2019s own instrument is the two-selves ladder, and our census draws it with 3 stops. At STOP 1 stands impulse: the want of the moment decides \u2014 the hand reaches for the phone before any deliberation occurs. At STOP 2 stands habit: the nightly pattern decides \u2014 last month\u2019s repetition chose tonight, wearing tonight\u2019s face. At STOP 3 stands resolution: the deciding self decides \u2014 the plan the person, on reflection, endorses and would still endorse tomorrow. Freedom, on the positive reading, is the act whose SOURCE sits at stop 3; unfreedom is any act whose source sits lower, however open every gate stands. The ladder is a diagnostic: of any act, which stop supplied the authorisation?',
    },
    {
      kind: 'para',
      text: 'Then comes the warning that makes the lecture famous, and the exam papers chase it relentlessly. If freedom is self-mastery and the self divides into a higher and a lower part, the reading licenses a DANGEROUS inference: someone else may claim to know my \u201creal\u201d will and to coerce me FOR my own freedom. The forced-to-be-free reading: the commissar who bans the pamphlet and calls the ban liberation, the party that herds the peasant onto the collective and calls the herding his true will at last. Berlin\u2019s whole political anxiety is this inference, and he built the negative reading\u2019s prestige as the wall against it: better to be merely left alone by others than to be left no self of one\u2019s own to be left alone.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The totalitarian temptation: when \u201cyour real will\u201d becomes someone else\u2019s licence',
      text: 'The positive reading slides toward tyranny by ONE move: substituting a THIRD PARTY\u2019S guess about your higher self for your own endorsement. Every dictatorship of virtue in the twentieth century ran the same syllogism \u2014 you have a real will; we know it better than you; coercing you toward it is freeing you. The honest use of the reading keeps the who-decides test FIRST-PERSONAL: the self that audits the act must be the agent\u2019s own deliberation, informed and revisable \u2014 never an organisation\u2019s certainty. When an exam question shows a state coercing people \u201cfor their own good\u201d, the answer Berlin expects is the warning, not the celebration.',
    },
    {
      kind: 'para',
      text: 'Run the who-decides test on a real case and the reading\u2019s price becomes concrete. The smoker who has resolved to quit three times and lights up again each evening: every gate on his street stands open, no law touches his lighter, the negative reading prices him entirely free. But ask the positive question \u2014 who decided this evening\u2019s cigarette? \u2014 and the answer is the impulse at stop 1, acting against a resolution the deliberating self reaffirmed that morning. The positive reading prices the evening UNFREE though nothing external stood in the way: a self not one\u2019s own held the wheel. And addiction is where \u201cthe two selves\u201d stops being a metaphor \u2014 the cigarette\u2019s author is the dependency itself, which is why physicians end up running the ladder.',
    },
    {
      kind: 'example',
      title: 'The two-selves case, worked',
      steps: [
        'Sol. The who-decides test: name the source of the act, not merely its consequences.',
        'The resolution: the smoker\u2019s deliberating self reaffirmed the quit decision that morning \u2014 stop 3 on the ladder.',
        'The act: the evening cigarette issued from the impulse \u2014 stop 1 \u2014 with the habit (stop 2) supplying the route.',
        'No external impediment exists anywhere in the case: the negative reading records zero charges.',
        'Hence the split verdict: positive-unfree (the impulse holds the wheel), negative-free (no placed impediment at all).',
      ],
      answer: 'The impulse holds the wheel: positive-unfree, negative-free \u2014 one act, two readings, two verdicts.',
    },
    {
      kind: 'figure',
      caption: 'The two concepts drawn as two doors-of-the-mind panels. Panel 1, negative liberty: ten gate cells of which 8 are usable, because the reading counts only impediments others deliberately place. Panel 2, positive liberty: two selves contending at one control wheel, because the reading audits the source of the act. One lecture, 31 October 1958; two questions; two vocabularies that this lesson keeps separate.',
      svg: pol2AFig1({ aria: 'Two panels: the negative panel shows ten door cells, six open, two sign-in, two locked, with the caption count the open gates, 8 of 10 usable; the positive panel shows a steering wheel with a teal hand labelled the self that resolves and a red hand labelled the self that smokes, captioned run the who-decides test on every act; beneath each panel a pill naming absence of external impediments and source of control over the self.' }),
    },
    { kind: 'heading', text: 'MacCallum\u2019s triad: one formula, two debates' },
    {
      kind: 'para',
      text: 'In 1967 Gerald MacCallum did something that looked like vandalism and turned out to be housekeeping: he argued there are NOT two concepts of liberty but ONE, because every freedom claim \u2014 negative, positive or any other \u2014 has the same logical form. Every claim of the form \u201cx is free\u201d is elliptical for \u201cx is free FROM y TO do/be z\u201d: an AGENT x, freed from a CONSTRAINT y, to some END z. Leave a slot implicit and disputes appear out of nowhere; fill all three and the disputes become readable as disagreements about what goes in the slots. The negative reading fills y with placed impediments; the positive reading fills y with internal masters; the triad is the frame in which the two positions stop shouting and start negotiating.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'MacCallum\u2019s triad (1967)',
      text: 'Every freedom claim instantiates the triad: $\\text{x is free from y to do/be z}$ \u2014 an agent x, a constraint y, an end z x is free to do or be. Its power is diagnostic: whenever a freedom dispute looks interminable, ask WHICH VARIABLE is being filled differently. The negative reading fills y with placed impediments, the positive with internal masters, the republican with a standing capacity in another\u2019s hands. The x and the z stay fixed; the debate lives in the y.',
    },
    {
      kind: 'example',
      title: 'The curfew case, worked',
      steps: [
        'Sol. Instantiate the triad, then move the y and watch the debate move.',
        'The case: a hostel order locks the main gate at 10 pm; a first-year student wants the night library\u2019s desk.',
        'The triad: x = the student (the agent); y = the 10 pm curfew order (the constraint); z = studying in the night library (the end).',
        'Fill y with the lock alone and the claim is NEGATIVE: the student is unfree from a placed impediment to reach the desk.',
        'Fill y with the shaped habit of late-night scrolling that put her at the gate unprepared, and the claim is POSITIVE: a self not her own ruled the evening.',
        'Fill y with the warden\u2019s right to waive the curfew at will, and the claim is REPUBLICAN: the standing capacity, not tonight\u2019s lock, is the unfreedom.',
        'Hence the triad\u2019s lesson: the x and the z stay fixed through all three readings \u2014 the y names the reading.',
      ],
      answer: 'One triad, three debates: the student, the curfew, the desk \u2014 and the reading is chosen by what goes in y.',
    },
    {
      kind: 'figure',
      caption: 'MacCallum\u2019s triad as a triangle on the curfew case. The agent vertex x holds the first-year student; the constraint vertex y holds the 10 pm curfew order; the end vertex z holds the night library\u2019s desk. The x\u2013y edge is the free-FROM relation, the x\u2013z edge the free-TO relation, and the y\u2013z edge is the pair every debate prices: change what stands at y and the whole reading changes while x and z stand still.',
      svg: pol2AFig3({ aria: 'A triangle: vertex x labelled the agent, the first-year student; vertex y labelled the constraint, the 10 pm curfew order; vertex z labelled the end, the night library desk; edges labelled free FROM and free TO, with a note that changing the y changes the debate while x and z stay fixed.' }),
    },
    {
      kind: 'para',
      text: 'The triad also re-prices the campus census, and the re-pricing is the exam\u2019s favourite twist. Ask not \u201chow many gates are usable?\u201d but \u201cwhich y is the census charging?\u201d The negative reading charges only the 2 locked gates and returns its clean 80%. Fill y with the habit that keeps half the campus indoors at 7 am and the free-FROM count of used paths falls well below 8 of 10, no gate to blame; fill y with the registrar\u2019s discretion \u2014 the standing right to lock any gate at will \u2014 and the republican reading starts counting a charge the lock-census never recorded. Same ten gates, 6 + 2 + 2, three verdicts: a constraint census is never reading-neutral, and the honest answer names the y it charges.',
    },
    { kind: 'heading', text: 'The republican third reading and the kind master' },
    {
      kind: 'para',
      text: 'Between the negative and positive readings stands a third tradition, older than both and revived by Philip Pettit\u2019s Republicanism (1997): the tradition that prices freedom as NON-DOMINATION. Its founding intuition is Roman and, in India, instantly recognisable: the unfreedom that matters is not the interfering act but the standing POWER that makes interference permanently possible. You are unfree when another agent can interfere in your affairs ARBITRARILY \u2014 at will, on a whim, unguided by your interests and unanswerable to your challenge \u2014 even if, out of kindness or luck, he never actually interferes. Liberty in the republican register is a STATUS: the security of not living at another\u2019s mercy, secured by institutions, not by a master\u2019s good mood.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Non-domination and the arbitrariness test (Pettit 1997)',
      text: 'THEOREM OF THE THIRD READING: interference is not the only unfreedom; DOMINATION \u2014 the standing capacity of another to interfere arbitrarily \u2014 is unfreedom even while it lies unused. The arbitrariness test: could the holder exercise the power AT WILL, without tracking the interests of those it touches and without answerability to them? If yes, those touched are dominated, whatever the holder\u2019s benevolence. Thus, $\\text{unfreedom}_{rep} \\equiv \\text{an arbitrary capacity standing over x}$ \u2014 the whip that never lands still prices: the unfreedom is the mercy, not the stroke.',
    },
    {
      kind: 'para',
      text: 'The reading\u2019s famous exhibit is the kind master, and every exam paper asks it. A master owns a household and a servant; the master is kind, has never raised the whip and never will, we may suppose; the whip hangs on the wall, oiled, at hand. Run the negative reading: zero charges \u2014 no impediment is ever placed, the servant walks through every open gate of his servitude. Run the positive reading: by everything observable, the servant\u2019s will is his own. Run the republican reading: UNFREE \u2014 the reason is the whip\u2019s PRESENCE, not its landing, because the master retains an arbitrary capacity over every act of the servant\u2019s life, and the servant\u2019s peace is entirely the master\u2019s gift. Interference 0, domination 1: the contrast the third reading exists to price.',
    },
    {
      kind: 'figure',
      caption: 'The kind-master strip. The left panel states the facts of the household \u2014 a kind master, an unrefusing servant, and the whip that hangs by the door. The right panel states the republican pricing \u2014 interference zero, domination one, and unfreedom confirmed on the arbitrariness test. The whip on the wall is the whole argument: the capacity, not the stroke, is what the third reading prices.',
      svg: pol2AFig4({ aria: 'Two panels: the facts of the household, with a whip hanging by the door and the note that the master has never raised it; the republican pricing with pills reading interference equals 0 and domination equals 1 and unfree on the arbitrariness test; footnote: non-domination is security against arbitrary power, not the absence of interference.' }),
    },
    {
      kind: 'para',
      text: 'The arbitrariness test also states what the republican reading would BUILD: powers that are TRACKED \u2014 guided by the interests of those they touch \u2014 and ANSWERABLE \u2014 challengeable through law, election, contestation \u2014 are not arbitrary, which is why the tradition prefers rule of law to benevolent rulers and audits discretion even when exercised gently. The contrast table lays the three readings side by side.',
    },
    {
      kind: 'table',
      caption: 'The three readings side by side: the question each asks, the y each fills into MacCallum\u2019s triad, the test each runs, and the shadow each must guard against.',
      head: ['the question', 'negative', 'positive', 'republican'],
      rows: [
        ['patron statement', 'Berlin, \u201cTwo Concepts of Liberty\u201d, 31 October 1958', 'Berlin, the same lecture\u2019s second concept', 'Pettit, Republicanism, 1997'],
        ['the question it asks', 'what stands between me and my ends?', 'who is the source of control over my life?', 'could another interfere at will?'],
        ['the y it charges', 'an impediment deliberately placed by others', 'an internal master: impulse, habit, fear', 'a standing arbitrary capacity in another\u2019s hands'],
        ['its test', 'count the placed impediments (8 of 10 gates)', 'run the who-decides test (which stop ruled?)', 'run the arbitrariness test (tracked? answerable?)'],
        ['its remedy', 'remove or bar the impediment', 'build the deciding self at stop 3', 'secure the power against discretion'],
        ['its shadow', 'the beggar\u2019s bridge; the kind master\u2019s whip', 'the forced-to-be-free inference', 'demands institutions, not merely open gates'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'negative liberty', def: 'The absence of external impediments deliberately placed in one\u2019s path by others; Berlin\u2019s first concept, stated in the 31 October 1958 lecture. Unfreedom = an obstacle with an author.' },
        { term: 'positive liberty', def: 'The claim to be one\u2019s own master \u2014 the source of control over one\u2019s life \u2014 Berlin\u2019s second concept. Unfreedom = a self not one\u2019s own (impulse, habit, fear) holding the wheel.' },
        { term: 'the two selves', def: 'The division of every person into a deliberating self that resolves and a yielding self that follows impulse or habit; the positive reading\u2019s unit of audit, drawn on the ladder\u2019s 3 stops.' },
        { term: 'the harm principle', def: 'Mill\u2019s rule from On Liberty (1859): society may coerce an individual only to prevent harm to OTHERS; self-regarding liberty is sovereign. The boundary the negative reading draws around itself.' },
        { term: 'MacCallum\u2019s triad', def: 'The 1967 formula that every freedom claim instantiates: x is free from y to do/be z \u2014 agent, constraint, end. Disputes are relocated into the y-slot.' },
        { term: 'non-domination', def: 'Security against arbitrary interference, distinct from the absence of interference; Pettit\u2019s 1997 restoration of the republican reading. The kind master dominates though he never whips.' },
        { term: 'the arbitrariness test', def: 'A power is arbitrary when its holder may exercise it at will, unguided by the interests of those it touches and unanswerable to their challenge; the test that converts mercy into unfreedom.' },
        { term: 'swaraj', def: 'Gandhi\u2019s term for self-rule: rule over oneself before rule over others, argued in Hind Swaraj (written 13\u201322 November 1909, banned in India 1910) and practised on the march to Dandi.' },
      ],
    },
    { kind: 'heading', text: 'Swaraj: freedom as self-rule, the Indian register' },
    {
      kind: 'para',
      text: 'Every concept in this lesson has an Indian register, and it is not a translation but an original argument. Gandhi\u2019s swaraj takes the positive reading\u2019s core \u2014 self-mastery \u2014 and rebuilds it from the ground up: rule over the SELF precedes rule over others, and a nation that cannot govern its own appetites is unfree no matter whose flag flies over it. The founding text is Hind Swaraj, written in Gujarati aboard the Kildonan Castle over ten writing days, 13\u201322 November 1909 \u2014 with the left hand when the right tired \u2014 and banned in India in 1910 by a government that had read it correctly. In its pages the machinery of modern civilisation, not merely of empire, stands indicted: freedom that consists in riding faster trains is not freedom; freedom is self-rule, practised daily, at the scale of the person before the scale of the state.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Hind Swaraj, 1909: the banned little book',
      text: 'Written 13\u201322 November 1909 (ten writing days) aboard the Kildonan Castle, after the London debates with young Indian radicals; banned in India in 1910. The book\u2019s central claim: swaraj means rule over ONESELF before rule over institutions \u2014 \u201cit is swaraj when we learn to rule ourselves\u201d. Its argument is the positive reading with the totalitarian slide cut out: the self that must rule is YOUR OWN appetites, and the coercion it licences is self-discipline, never a third party\u2019s certainty about your real will. Read this way, Gandhi is Berlin\u2019s answer to Berlin: self-mastery without the commissar.',
    },
    {
      kind: 'para',
      text: 'The distinction matters because India\u2019s freedom movement faced Berlin\u2019s temptation and declined it: where Europe\u2019s positive reading slid toward \u201cwe know your real will\u201d, the movement\u2019s vows, ashrams and daily spinning were undertaken BY the agent ON the agent, with claims on others kept answerable through open organisation. Swaraj\u2019s positive liberty is therefore deliberately anti-paternal \u2014 nobody can be forced to be free, because the only force that builds a self is the force the self applies to itself. The exam question \u201cis swaraj positive liberty?\u201d rewards the precise answer: yes, and its coercion is SELF-DIRECTED, which is exactly the move that disarms Berlin\u2019s warning.',
    },
    {
      kind: 'para',
      text: 'And the reading was not only argued; it was WALKED. The Salt March of 1930 is this lesson\u2019s grandest census: on 12 March 1930, 78 marchers left Sabarmati Ashram with Gandhi; on 6 April 1930 they reached the sea at Dandi \u2014 387 kilometres, roughly 240 miles, in 24 marching nights \u2014 and picked up salt the law had taxed into a monopoly. Every number is a freedom argument. The 78 who departed made the claim PUBLIC and answerable; the 24 nights of discipline made the deciding self of the movement visible at walking pace; the 387 kilometres priced the Empire\u2019s salt law as an impediment deliberately placed \u2014 the negative reading\u2019s own y \u2014 while the walk itself built the self-rule the march demanded. The freedom claim was walked, not argued.',
    },
    {
      kind: 'example',
      title: 'The Dandi census, worked',
      steps: [
        'Sol. Read each number as an argument, then as a reading of freedom.',
        '12 March 1930 \u2192 6 April 1930: the span is 25 calendar days, i.e. 24 marching nights \u2014 the discipline run nightly.',
        '78 marchers at departure: small enough for vow-bound discipline, public enough to be answerable \u2014 the republican\u2019s answerability, walking.',
        '387 km \u2248 240 miles from Sabarmati to Dandi: the Empire\u2019s salt tax priced as an impediment deliberately placed \u2014 the negative reading\u2019s y, carried to the sea.',
        'The salt picked up at Dandi broke the law\u2019s monopoly at the exact point where the positive reading\u2019s self-rule and the negative reading\u2019s open gate meet.',
        'Hence the verdict: swaraj is the one freedom claim in this lesson that runs all three readings at once \u2014 and runs them on foot.',
      ],
      answer: '78 marchers, 24 marching nights, 387 km \u2248 240 miles: a freedom claim walked, not argued.',
    },
    {
      kind: 'figure',
      caption: 'The Dandi route line. Sabarmati Ashram on 12 March 1930 to the Dandi salt pans on 6 April 1930, with the 24 marching-night dots along the way; the departure badge carries the 78 marchers, the distance pill carries the 387 kilometres that are roughly 240 miles. The dots are the point: discipline practised nightly is the positive reading made visible.',
      svg: pol2AFig5({ aria: 'A route line from Sabarmati Ashram, 12 March 1930, to the Dandi salt pans, 6 April 1930, dotted with 24 marching-night marks; pills read 78 marchers depart, 24 marching nights, and 387 km roughly 240 miles; footnote: the march built the deciding self it claimed.' }),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: where this lesson\u2019s three readings appear',
      text: 'UPSC GS-II: \u201cdistinguish negative and positive liberty\u201d and \u201cthe harm principle\u201d are standing questions \u2014 answer with the two questions (absence, source), the 1958 lecture, Mill\u2019s 1859 boundary and one case each (the heckler, the kind master). CUET: one-liners on Berlin\u2019s date, the triad\u2019s variables and the beggar critique. UGC-NET unit 1: the republican reading is the examiner\u2019s favourite \u2014 Pettit 1997, non-interference versus non-domination, swaraj as the Indian register.',
    },
    { kind: 'heading', text: 'The freedom ledger' },
    {
      kind: 'para',
      text: 'The lesson\u2019s last instrument is a ledger, because the three readings are clearest when they price the SAME situation side by side. Six situations gather everything this lesson has built, and each row is a worked exam answer waiting to happen: run the absence question, the who-decides test and the arbitrariness test, then read the three verdicts together. The ledger carries 6 situations \u00d7 3 readings = 18 verdict cells, and no two rows show the same pattern \u2014 the readings are not three names for one thing but three instruments that disagree, usefully, about where unfreedom lives.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'the locked gate \u2014 two of the campus\u2019s ten gates barred, 8 of 10 usable (80%)',
        'the beggar under the bridge \u2014 poverty with no placer\u2019s hand on the lock',
        'the smoker\u2019s evening \u2014 the resolution that fails at the ladder\u2019s first stop',
        'the curfew \u2014 a general rule with a warden who may waive it at will',
        'the kind master\u2019s household \u2014 the whip that never lands, priced anyway',
        'the salt march \u2014 a freedom claim walked into the sea at Dandi',
      ],
    },
    {
      kind: 'table',
      caption: 'The freedom ledger: six situations from this lesson priced by the three readings \u2014 6 \u00d7 3 = 18 verdict cells, no two rows alike.',
      head: ['the situation', 'negative verdict', 'positive verdict', 'republican verdict'],
      rows: [
        ['the locked gate', 'unfree at 2 of 10 gates; 80% usable', 'no charge \u2014 a lock does not rule the will', 'unfree if the warden locks at will; the capacity prices'],
        ['the beggar under the bridge', 'free \u2014 nobody placed the poverty', 'unfree \u2014 hunger and habit decide for him', 'unfree \u2014 structural domination without a master\u2019s face'],
        ['the smoker\u2019s evening', 'free \u2014 no external impediment anywhere', 'unfree \u2014 the impulse holds the wheel at stop 1', 'mixed \u2014 addiction as an internal master, no external one'],
        ['the curfew', 'unfree from 10 pm to dawn', 'the rule governs conduct, not character \u2014 no charge', 'dominated if the warden may waive at will; free if the rule binds him too'],
        ['the kind master\u2019s servant', 'free \u2014 the whip never lands', 'free, by everything observable', 'unfree \u2014 the whip on the wall prices the dependence'],
        ['the marcher at Dandi', 'unfree under the salt law \u2014 impediment placed', 'self-rule in training \u2014 24 nights of discipline', 'non-domination pursued \u2014 Empire\u2019s arbitrary power, walked away'],
      ],
    },
    {
      kind: 'para',
      text: 'Read down the ledger\u2019s columns and you will see why the lesson refuses to crown one reading: the negative column is cleanest but blind to the bridge and the whip; the positive column sees the bridge and the will but risks the commissar; the republican column sees the whip and the warden but prices only powers with holders. The verdicts COMPOSE rather than compete \u2014 a complete freedom claim runs all three tests and reports three numbers, as a physician reports pulse, temperature and blood pressure rather than one vital sign. MacCallum\u2019s triad is the chart on which the three numbers fit, and a constitution worth having secures all three at once: open gates, educated selves, powers tracked and answerable enough that no whip needs to hang on any wall.',
    },
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'Freedom: Negative and Positive \u2014 five questions',
      items: [
        {
          q: 'Berlin\u2019s \u201cTwo Concepts of Liberty\u201d is',
          options: [
            'a wartime pamphlet published in 1917',
            'John Stuart Mill\u2019s On Liberty of 1859',
            'his Oxford inaugural lecture of 31 October 1958',
            'MacCallum\u2019s 1967 analysis paper',
            'Pettit\u2019s Republicanism of 1997',
          ],
          answer: 2,
          explain: 'The lecture was delivered at Oxford on 31 October 1958. Mill (0) authored the harm principle a century earlier; MacCallum 1967 (3) unified the claims into one triad; Pettit 1997 (4) is the republican revival; nothing in the canon puts the lecture in 1917 or under Mill\u2019s name (0, 1).',
        },
        {
          q: 'The campus census: 10 gates = 6 unlocked + 2 sign-in + 2 locked. The NEGATIVE reading prices usable passage at',
          options: [
            '10 of 10 \u2014 any gate that can open counts as free passage',
            '6 of 10 \u2014 only the unlocked gates are usable',
            '8 of 10 = 80% \u2014 unlocked plus sign-in gates are usable; only the locked 2 are charged',
            '2 of 10 \u2014 only the locked gates count as freedom',
            'nothing \u2014 the census cannot be read without the positive reading',
          ],
          answer: 2,
          explain: 'The negative reading charges only impediments deliberately placed: the 2 locked gates. The sign-in 2 are procedure, leaving the path passable, so usable = 6 + 2 = 8 of 10 = 80%. Option (1) miscounts the sign-in gates; (0) ignores the locks; (3) inverts; (4) is false \u2014 this census is the negative reading\u2019s home ground.',
        },
        {
          q: 'On the kind-master case, the republican reading prices',
          options: [
            'interference 1 and domination 0 \u2014 the whip\u2019s near-use is interference',
            'both zero \u2014 nothing has actually happened to the servant',
            'interference 1 and domination 1 \u2014 capacity and act coincide',
            'both zero, but the servant is positive-unfree by default',
            'interference 0 and domination 1 \u2014 the standing capacity prices the servant with no stroke ever landed',
          ],
          answer: 4,
          explain: 'The republican point is exactly the split: no interference has occurred (0), yet the master\u2019s arbitrary capacity stands (1), so the servant is unfree on the arbitrariness test. Options (0) and (2) confuse capacity with act; (1) and (3) are the negative and positive readings\u2019 blind spot \u2014 the case exists to exhibit it.',
        },
        {
          q: 'In MacCallum\u2019s triad (1967), for the scholarship-portal case the y (the constraint charged) is',
          options: [
            'the 5 pm portal cut-off \u2014 the rule deliberately placed in the applicant\u2019s path',
            'the student, since freedom is a property of persons',
            'the online form, since forms are what block submissions',
            'the clock itself, since time is the true barrier',
            'the desire to win the scholarship, since wants are the real constraint',
          ],
          answer: 0,
          explain: 'In x free from y to do/be z, y is the constraint charged: here the placed cut-off rule. The student is x (1); z is filing that evening; the form and the clock (2, 3) are neither placed nor deliberate; the desire (4) moves to the positive reading\u2019s y, not this case\u2019s.',
        },
        {
          q: 'Gandhi\u2019s Hind Swaraj is',
          options: [
            'a draft constitution circulated in 1910 and never banned',
            'written 13\u201322 November 1909 aboard the Kildonan Castle in ten writing days, and banned in India in 1910',
            'a speech delivered on the Dandi seafront on 6 April 1930',
            'the Viceroy\u2019s reply to the salt-tax protests',
            'a 1929 manifesto signed by the 78 marchers',
          ],
          answer: 1,
          explain: 'The book was written over ten days at sea, 13\u201322 November 1909, and banned in India in 1910. It predates Dandi (2) by two decades; the Viceroy\u2019s reply (3) and a 1929 manifesto (4) are inventions; a text the government banned (0) cannot be unbanned. The 1909/1910 pair is the exam\u2019s standing ask.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Freedom: Negative and Positive \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State Berlin\u2019s two concepts with their 1958 date, and give the question-split each answers.',
              solution: [
                'Sol. One lecture, two questions \u2014 name both with the date.',
                'Berlin, \u201cTwo Concepts of Liberty\u201d, 31 October 1958: NEGATIVE liberty asks what stands between me and my ends, and answers with the absence of impediments deliberately placed by others.',
                'The same lecture\u2019s POSITIVE liberty asks who is the source of control over my life, and answers with self-mastery \u2014 the deciding self holding the wheel.',
                'Hence the split the exam wants: negative counts placed obstacles; positive audits the will.',
              ],
              answer: 'Berlin, 31 October 1958 \u2014 negative: absence of placed impediments; positive: self-mastery (who decides).',
            },
            {
              q: 'Define republican non-domination (Pettit 1997) and state its test.',
              solution: [
                'Sol. The third reading needs its own definition, not a paraphrase of non-interference.',
                'Non-domination is security against ARBITRARY interference: the standing capacity of another to interfere at will is unfreedom even while unused.',
                'Now the test: a power is arbitrary when its holder may exercise it without tracking the interests of those it touches and without answerability to their challenge.',
                'Hence the kind master prices as unfree \u2014 interference 0, domination 1 \u2014 because the capacity, not the stroke, is what the reading charges.',
              ],
              answer: 'Security against arbitrary interference (Pettit 1997); the arbitrariness test: tracked and answerable, or dominated.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A campus has 10 gates: 6 unlocked, 2 sign-in, 2 locked. Compute the negative reading\u2019s usable count and share, naming the y it charges.',
              solution: [
                'Sol. The census is a constraint count: charge only impediments deliberately placed.',
                'Split the ten: 6 unlocked + 2 sign-in + 2 locked = 10.',
                'Now charge: the 2 locked gates are the placed impediments; the sign-in 2 regulate without blocking, so they remain usable.',
                'So usable = 6 + 2 = 8 gates, and the share is 8 of 10 = 80% \u2014 unfreedom priced exactly at the 2 locks.',
              ],
              answer: '8 of 10 usable = 80%; the y charged is the 2 locked gates.',
              figures: [
                {
                  caption: 'The campus recount as a waterfall: 10 gates, minus the 2 locked, leaves the 8 usable \u2014 the 80% the negative reading reports.',
                  svg: pol2ASol1({ aria: 'A waterfall recount: a bar of 10 gates, a red minus segment of 2 locked gates, and a resulting bar of 8 usable gates with a pill reading 8 of 10 equals 80 percent.' }),
                },
              ],
            },
            {
              q: 'The beggar sleeps under the bridge. State the negative reading\u2019s verdict, the critic\u2019s objection, and the one sentence of reply.',
              solution: [
                'Sol. Two positions, one bridge \u2014 state both fairly.',
                'Negative verdict: FREE \u2014 no impediment was deliberately placed in his path; the bridge charges nothing.',
                'Now the objection: hunger, illiteracy and exhaustion also block paths, and they are distributed by other people\u2019s arrangements \u2014 pricing them at zero makes \u201cfree to starve\u201d a cruel reading of freedom.',
                'So the reply, in one sentence: poverty is unfreedom only when an author imposed it \u2014 the reading routes the beggar\u2019s case to justice concepts rather than liberty concepts.',
              ],
              answer: 'Negative: free (no placer); the critique prices poverty; the reply: imposed poverty alone counts as unfreedom.',
            },
            {
              q: 'A river in flood, a broken leg, a locked library door: which blocks freedom on the negative reading, and why do the other two not price?',
              solution: [
                'Sol. Sort the three by the reading\u2019s one test: was the block deliberately placed by others?',
                'The flooded river is nature\u2019s resistance \u2014 no author, so no unfreedom price.',
                'The broken leg is incapacity in the agent\u2019s own body \u2014 medicine\u2019s case, not liberty\u2019s.',
                'Now the locked door: an impediment deliberately placed by others \u2014 the only true charge on the sheet; the flood and the limp block the WALK, not the FREEDOM.',
              ],
              answer: 'Only the locked door prices; the flood is nature\u2019s resistance, the limp is incapacity.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Run the positive reading\u2019s who-decides test on the smoker who has resolved to quit three times and lights up again each evening.',
              solution: [
                'Sol. The who-decides test: name the source of the act, not its consequences.',
                'The resolution: the deliberating self reaffirmed the quit decision that morning \u2014 stop 3, resolution.',
                'The act: the evening cigarette issued from impulse (stop 1), with the nightly pattern (stop 2) supplying the route.',
                'So the act\u2019s source sits at the ladder\u2019s first stop: a self not one\u2019s own held the wheel \u2014 positive-unfree, negative-free.',
              ],
              answer: 'The impulse decided (stop 1); positive-unfree, negative-free.',
            },
            {
              q: 'A hall seats 200. A heckler shouts a speaker down, claiming the speech itself injures. Apply Mill\u2019s harm principle (1859): harm or harm claim \u2014 and what may the hall\u2019s rules do?',
              solution: [
                'Sol. Mill\u2019s boundary: coerce only to prevent harm to OTHERS.',
                'Now classify the heckler\u2019s assertion: it asserts that speech injures \u2014 a HARM CLAIM, not a demonstrated harm.',
                'So the veto fails Mill\u2019s test: offence is not injury, and the 200 seats stay open to the argument.',
                'The rules may still price CONDUCT \u2014 time limits, a right of reply, removal for drowning the floor \u2014 because disorder blocks the audience\u2019s liberty to hear.',
                'So the split: the speech stays, the shouting goes \u2014 the principle draws the line where the heckler wanted it erased.',
              ],
              answer: 'A harm claim, not a harm; the rules may police conduct, never the argument itself.',
            },
            {
              q: 'A scholarship portal closes at 5 pm sharp; a student whose lab runs till 4:30 cannot file that evening. Instantiate MacCallum\u2019s triad (1967) fully.',
              solution: [
                'Sol. Fill all three slots, then read the y.',
                'The agent x: the final-year student whose lab ends at 4:30.',
                'The constraint y: the 5 pm portal cut-off \u2014 a rule deliberately placed in her path.',
                'The end z: filing the scholarship application that same evening.',
                'Now read: y is external, placed and deliberate \u2014 the claim is the NEGATIVE reading\u2019s, cleanly instantiated.',
              ],
              answer: 'x = the student; y = the 5 pm cut-off (placed rule); z = filing that evening \u2014 negative unfreedom.',
              figures: [
                {
                  caption: 'The triad instantiated on the portal case: the applicant at x, the 5 pm cut-off at y, the evening filing at z \u2014 the y-slot names the negative reading.',
                  svg: pol2ASol2({ aria: 'A triangle: vertex x labelled the applicant, the final-year student; vertex y labelled the constraint, the 5 pm portal cut-off; vertex z labelled the end, filing that same evening; edges labelled free FROM and free TO.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Price the kind master\u2019s household on all three readings, and name the test that decides.',
              solution: [
                'Sol. Run the three tests in order, then weigh them.',
                'Negative: zero charges \u2014 no impediment is ever placed in the servant\u2019s path.',
                'Positive: no internal master is in evidence \u2014 the servant\u2019s will, by all observable signs, is his own.',
                'Republican: the master retains an arbitrary capacity over every act of the servant\u2019s life \u2014 could he interfere at will? Yes \u2014 so the servant prices UNFREE.',
              ],
              answer: 'Interference 0, domination 1: unfree on the arbitrariness test alone.',
            },
            {
              q: 'A student resolves nightly to prepare for the entrance exam and scrolls short videos instead. Diagnose with the 3-stop ladder, and state which stop must move for positive freedom.',
              solution: [
                'Sol. The ladder prices the ACT\u2019S source, not the plan\u2019s quality.',
                'Stop 1, impulse: the hand opens the feed before deliberation runs \u2014 tonight\u2019s act is sourced here.',
                'Stop 2, habit: last month\u2019s repetition supplies the route, wearing tonight\u2019s face.',
                'Stop 3, resolution: the plan exists and is sincere \u2014 but authorisation never reaches it.',
                'So the diagnosis: the act is positive-unfree; freedom returns when authorisation moves to stop 3 \u2014 hence the remedy is designing evenings, not merely wanting mornings.',
              ],
              answer: 'Sourced at stop 1 (impulse), routed by stop 2 (habit); freedom = authorisation moving to stop 3 (resolution).',
              figures: [
                {
                  caption: 'The two-selves ladder with its 3 stops \u2014 impulse, habit, resolution \u2014 and the who-decides question each stop answers for the diagnosis.',
                  svg: pol2ASol3({ aria: 'Three ascending platforms: stop 1 impulse, the want of the moment decides; stop 2 habit, the nightly pattern decides; stop 3 resolution, the deciding self decides; arrows climbing from impulse to habit to resolution; a pill asking who decided.' }),
                },
              ],
            },
            {
              q: 'A club\u2019s faculty adviser has never vetoed a decision but retains the unrestricted right to veto any. Give the three readings\u2019 verdicts.',
              solution: [
                'Sol. Run the three tests on the adviser\u2019s standing right.',
                'Negative: FREE \u2014 no impediment has ever been placed; the veto\u2019s exercise count is zero.',
                'Positive: no internal master enters the case \u2014 the club\u2019s deliberations are genuinely its own.',
                'Republican: UNFREE \u2014 the unrestricted veto is an arbitrary capacity, untracked by the club\u2019s interests and unanswerable to its challenge.',
                'Hence the programme: convert discretion into a rule \u2014 grounds, notice, appeal \u2014 and the domination becomes a tracked, answerable power.',
              ],
              answer: 'Negative-free, positive-free, republican-unfree; remedy = rule-bound, appeal-able veto.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A revolutionary party coerces peasants \u201cfor their own real interests\u201d and calls the coercion liberation. Name the two-selves move it makes, and give Berlin\u2019s two-line reply.',
              solution: [
                'Sol. Name the move precisely, then counter it.',
                'The move: divide the peasant into a higher self (the real will the party claims to know) and a lower self (the felt want), then coerce the lower in the name of the higher \u2014 the forced-to-be-free inference.',
                'Now Berlin\u2019s reply, line one: the \u201creal will\u201d is asserted by a third party, not endorsed by the agent \u2014 the who-decides test must stay first-personal.',
                'Berlin\u2019s reply, line two: a freedom that can be conferred by coercion is no freedom at all \u2014 better the humble certainty of negative liberty than a liberation that needs a commissar.',
              ],
              answer: 'The forced-to-be-free move; Berlin\u2019s reply: the real will needs the agent\u2019s own endorsement, and coerced liberation is not freedom.',
            },
            {
              q: 'Compare Gandhi\u2019s swaraj with Berlin\u2019s positive liberty: where do they agree, and where does swaraj avoid the totalitarian slide?',
              solution: [
                'Sol. Compare on agreement first, then on the decisive difference.',
                'Agreement: both locate freedom in SELF-rule \u2014 the deciding self, not the open gate, is freedom\u2019s home \u2014 and both distrust appetites that rule from inside.',
                'Now the difference: Berlin\u2019s reading leaves room for a third party claiming to know your real will; swaraj directs ALL discipline at one\u2019s OWN appetites \u2014 vows, spinning, the 24 marching nights to Dandi \u2014 and licenses no coercion of another \u201cfor his own good\u201d.',
                'So swaraj is positive liberty with the totalitarian slide cut out: coercion is self-directed, and rule over others is valid only after rule over oneself \u2014 Gandhi as Berlin\u2019s answer to Berlin.',
              ],
              answer: 'Agree on self-mastery; differ on coercion \u2014 swaraj keeps it self-directed, disarming the forced-to-be-free slide.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'One hostel: a 10 pm gate-lock, a warden with discretionary midnight-entry rights, and students procrastinating on their own entrance exam. Give the three readings\u2019 verdicts, and argue which freedom a university constitution owes.',
              solution: [
                'Sol. One situation, three columns \u2014 then the constitution\u2019s bill.',
                'Negative: unfree at the gate after 10 pm \u2014 an impediment deliberately placed, though a defensible one; the entry rights are invisible to this column.',
                'Positive: the procrastinating evenings are the students\u2019 own unfreedom \u2014 authorisation stuck at stop 1 \u2014 and no lock is to blame.',
                'Republican: the warden\u2019s discretionary entry is the sharpest charge \u2014 an arbitrary capacity, untracked and unanswerable, even if never once exercised.',
                'So the constitution owes all three: a rule-bound, notice-given, appeal-able gate (negative); study-hall structures that build deciding selves (positive); and discretion converted into tracked, answerable procedure (republican) \u2014 a university is free when all three verdicts improve together.',
              ],
              answer: 'Three verdicts, one bill: rule-bound gates, built selves, tracked power \u2014 freedom composed.',
            },
            {
              q: 'Prove that the three readings answer DIFFERENT questions rather than compete, using MacCallum\u2019s triad as the frame; state what each adds that the others cannot price.',
              solution: [
                'Sol. The proof runs through the y-slot of one formula.',
                'MacCallum (1967): every freedom claim is x free from y to do/be z \u2014 so the readings can differ only on what fills y.',
                'Negative fills y with placed impediments: it prices the locked gate and the salt law, and cannot see the whip that never lands or the appetite that rules.',
                'Positive fills y with internal masters: it prices the smoker\u2019s evening and the bridge, but licenses the dangerous third-party \u201creal will\u201d.',
                'Republican fills y with standing arbitrary capacities: it prices the kind master and the warden\u2019s discretion, but has no audit for appetite.',
                'Hence the composition: distinct y\u2019s, distinct tests, one triad \u2014 three instruments on one chart, and a complete freedom report runs all three.',
              ],
              answer: 'Different y\u2019s in one triad: placed impediments, internal masters, arbitrary capacities \u2014 complements, not rivals.',
            },
          ],
        },
      ],
    },
    /* GROW-MARKER — blocks are grown section by section above this line */
  ],
}
