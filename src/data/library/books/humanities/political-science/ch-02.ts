import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 2 "The Concepts of Political Theory"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 15 fire, 2026-12-13,
 * the ALL-SUBJECTS rotation slot 6's second visit — ch.1 closed COMPLETE
 * in run 6-resume; the hss-lane collision check NEGATIVE at STATE time:
 * the sibling holds world-history ch.9 planning, political-science is
 * third in their registry and untouched).
 *
 * The four seats: 2.1 'Freedom: Negative and Positive' (pol2A — 35/35,
 * 7,483 words, the 10-gate campus census 6+2+2 with 8/10 usable, the
 * three-stop self ladder, MacCallum's 1967 triad on the curfew case,
 * Pettit's 1997 kind master, Hind Swaraj's 10 writing days + the Dandi
 * census 78 marchers / 387 km / 24 marching nights, key [2,2,4,0,1]);
 * 2.2 'Equality and Social Justice' (pol2B — 37/37, 7,403 words, the
 * two-ladder flaw, Rawls's veil divergence maximin-W1 vs average-W2,
 * the stadium entitlement pool 80,00,000, the Poona Pact ledger
 * 71->148 = +77, the three-plan difference-principle test, Sen's
 * capability gap, key [0,3,0,2,4]); 2.3 'Rights and Citizenship'
 * (pol2C — 44/44, 7,499 words, Hohfeld's 4x2 jural square, Vasak's
 * November 1977 generations, the UDHR's 48-0-8 of 56, the Covenants'
 * 1976 entry dates, Part III's 24 articles with Article 19's six
 * freedoms/eight grounds and Article 32's five writs, Part II's seven
 * articles/five modes, Marshall's three centuries, key [1,3,1,0,4]);
 * 2.4 'Secularism and Nationalism' (pol2D — 49/49, 7,891 words, the
 * 16-word establishment clause against the 1905/2004 laicite laws,
 * Bhargava's principled distance with Articles 25-28, the 42nd
 * Amendment's Preamble insertion, the theorists register Herder ->
 * Renan 1882 -> Gellner/Anderson 1983 -> Smith, the morning-paper
 * census 10/8/1, the INC's 72 delegates of 28 December 1885, Tagore's
 * 1917 critique, key [4,0,2,2,3]).
 *
 * THE PIN REGISTER: docs/research/pol-ch02-wip/pin_check_pol2.py
 * (79/79 GREEN, run BEFORE any prose — the four keys brute-checked
 * library-fresh against the live 801-block dump: 488 distinct tuples,
 * zero collisions, one repeated digit each per the near-permutation
 * convention). Engine law held: all four engines green before assembly
 * (A 35/35; B 37/37; C 44/44; D 49/49). The assembler keeps each seat's
 * prefixed helpers (pol2A..pol2D) and its own palette consts (c2A..c2D);
 * the shipped lesson objects are byte-pass-through from the parts. The
 * official ground: Berlin's Clarendon Press 1958 pamphlet, the Gandhi
 * Hind Swaraj / Dandi record, the Rawls/Nozick 1971-1974 pairing, the
 * Poona Pact text (constitutionofindia.net), the UDHR/Covenant records
 * (un.org + OHCHR), the Constitution's own Articles (constitutionofindia.net),
 * the 1905/2004 French laws, Renan's 1882 Sorbonne lecture (Fordham
 * sourcebook), the INC founding record (SOURCE_LOG run-15 block).
 */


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


/* ------------------------------------------------------------------ */
/* seat C palette + font — the DLD slate 11-hex set ONLY               */
/* ------------------------------------------------------------------ */
const c2C = {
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
const f2C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2C = (v: number): number => Math.round(v * 10) / 10

const pol2CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2C(x)}" y="${r2C(y)}" font-family="${f2C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(x2)}" y2="${r2C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol2CDot = (x: number, y: number, color = c2C.ink, r = 4): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${color}"/>`

const pol2CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2CBar = pol2CRect

const pol2CArrow = (x1: number, y1: number, x2: number, y2: number, color = c2C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol2CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2C(x2)},${r2C(y2)} ${r2C(bx + px * 4.5)},${r2C(by + py * 4.5)} ${r2C(bx - px * 4.5)},${r2C(by - py * 4.5)}" fill="${color}"/>`
}

const pol2CDblArrow = (x1: number, y1: number, x2: number, y2: number, color = c2C.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const bx1 = x1 + ux * 9, by1 = y1 + uy * 9
  const bx2 = x2 - ux * 9, by2 = y2 - uy * 9
  return pol2CLine(bx1, by1, bx2, by2, color, w, dash) +
    `<polygon points="${r2C(x1)},${r2C(y1)} ${r2C(bx1 + px * 4.2)},${r2C(by1 + py * 4.2)} ${r2C(bx1 - px * 4.2)},${r2C(by1 - py * 4.2)}" fill="${color}"/>` +
    `<polygon points="${r2C(x2)},${r2C(y2)} ${r2C(bx2 + px * 4.2)},${r2C(by2 + py * 4.2)} ${r2C(bx2 - px * 4.2)},${r2C(by2 - py * 4.2)}" fill="${color}"/>`
}

const pol2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* computed-width pill (labels >= 9.5 on a light plate, width from the label) */
const pol2CPillW = (label: string): number => Math.round(label.length * 6.4 + 22)
const pol2CPill = (x: number, y: number, label: string, stroke: string, fill = c2C.white, size = 10): string => {
  const w = pol2CPillW(label)
  return pol2CRrect(x, y, w, 24, 12, fill, stroke, 1.8) +
    pol2CTxt(x + w / 2, y + 16, label, size, c2C.ink, 'middle', '700')
}

/* number badge: dark ink on a light disc, the semantic colour on the RING, font 11 >= 10.5 */
const pol2CBadge = (x: number, y: number, label: string, ring: string, r = 13): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${c2C.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol2CTxt(x, y + 4, label, 11, c2C.ink, 'middle', '700')

/* rounded year badge for the timeline */
const pol2CBadgeY = (cx: number, cy: number, label: string, ring: string): string => {
  const w = Math.round(label.length * 7.4 + 18)
  return pol2CRrect(cx - w / 2, cy - 13, w, 26, 13, c2C.white, ring, 2.2) +
    pol2CTxt(cx, cy + 4, label, 11.5, c2C.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* figure builders — each returns ONE svg string                       */
/* ------------------------------------------------------------------ */

/* Fig1 — the correlative fan: one claim, three duty-bearers */
const pol2CFig1 = (o: { aria: string }): string => {
  const W = 880, H = 480
  const p: string[] = []
  p.push(pol2CTxt(440, 28, 'one claim, three duty-bearers: the correlative fan', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CRrect(330, 56, 220, 64, 12, c2C.panel, c2C.ink, 2))
  p.push(pol2CTxt(440, 84, 'THE STUDENT\u2019S CLAIM', 12.5, c2C.ink, 'middle', '700'))
  p.push(pol2CTxt(440, 104, 'to the reserved library seat', 11, c2C.tealInk, 'middle'))
  p.push(pol2CArrow(440, 120, 220, 306, c2C.ink, 2.2))
  p.push(pol2CArrow(440, 120, 440, 306, c2C.ink, 2.2))
  p.push(pol2CArrow(440, 120, 660, 306, c2C.ink, 2.2))
  p.push(pol2CTxt(300, 205, 'binds', 10.5, c2C.mid, 'middle', '700'))
  p.push(pol2CTxt(476, 250, 'binds', 10.5, c2C.mid, 'middle', '700'))
  p.push(pol2CTxt(580, 205, 'binds', 10.5, c2C.mid, 'middle', '700'))
  const boxes: Array<[number, string, string, string, string, string]> = [
    [220, '1', 'THE LIBRARIAN', 'must honour the booking', 'the seat is held, not gifted', c2C.teal],
    [440, '2', 'THE STATE', 'must back the claim with law', 'rules the college must obey', c2C.green],
    [660, '3', 'THE FELLOW STUDENTS', 'must not oust the seat-holder', 'while the claim holds', c2C.amber],
  ]
  for (const [cx, n, name, d1, d2, ring] of boxes) {
    p.push(pol2CRrect(cx - 120, 312, 240, 108, 12, c2C.white, ring, 2))
    p.push(pol2CBadge(cx - 92, 334, n, ring))
    p.push(pol2CTxt(cx - 68, 339, name, 11.5, c2C.ink, 'start', '700'))
    p.push(pol2CTxt(cx, 366, d1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(cx, 386, d2, 10.5, c2C.tealInk, 'middle'))
  }
  p.push(pol2CTxt(440, 446, 'the correlative ledger: 1 claim purchased 3 duties \u2014 strike any duty-bearer and the claim is a wish', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig2 — Hohfeld's square: 8 relations on 2 axes */
const pol2CFig2 = (o: { aria: string }): string => {
  const W = 900, H = 520
  const p: string[] = []
  p.push(pol2CTxt(450, 28, 'Hohfeld\u2019s square: eight relations on two axes', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CTxt(210, 62, 'the right-side relation', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(pol2CTxt(450, 62, 'correlative', 10, c2C.mid, 'middle', '700'))
  p.push(pol2CTxt(690, 62, 'its correlative', 11.5, c2C.tealInk, 'middle', '700'))
  const rows: Array<[number, string, string, string]> = [
    [110, 'claim', 'duty', c2C.green],
    [200, 'privilege', 'no-right', c2C.teal],
    [290, 'power', 'liability', c2C.amber],
    [380, 'immunity', 'disability', c2C.orange],
  ]
  let n = 1
  for (const [y, a, b, ring] of rows) {
    p.push(pol2CBadge(140, y, String(n), ring))
    const wl = pol2CPillW(a), wr = pol2CPillW(b)
    p.push(pol2CPill(210 - wl / 2, y - 16, a, ring))
    p.push(pol2CPill(690 - wr / 2, y - 16, b, ring))
    p.push(pol2CDblArrow(210 + wl / 2 + 10, y, 690 - wr / 2 - 10, y, c2C.ink, 2.2))
    n += 1
  }
  /* the opposite axis: claim vs privilege, duty vs no-right; power vs immunity, liability vs disability */
  for (const y of [110, 290]) {
    p.push(pol2CLine(210, y + 20, 210, y + 66, c2C.mid, 1.8, '5 4'))
    p.push(pol2CTxt(224, y + 46, 'opposite', 10, c2C.mid, 'start'))
    p.push(pol2CLine(690, y + 20, 690, y + 66, c2C.mid, 1.8, '5 4'))
    p.push(pol2CTxt(704, y + 46, 'opposite', 10, c2C.mid, 'start'))
  }
  p.push(pol2CTxt(450, 444, 'correlatives run across: each relation is the other\u2019s other face \u2014 4 correlative pairs', 12, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(450, 466, 'opposites run down: each relation excludes its opposite \u2014 4 opposite pairs, 8 relations in all', 12, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(450, 492, 'and the loose word \u201cright\u201d names only the first row \u2014 the other three rows are different animals', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig3 — the generations timeline: 1689 -> 1948 -> 1966 -> 1976 -> 1977 */
const pol2CFig3 = (o: { aria: string }): string => {
  const W = 940, H = 460
  const p: string[] = []
  p.push(pol2CTxt(470, 28, 'from Locke\u2019s estate to Vasak\u2019s ladder: the generations timeline', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CLine(60, 270, 880, 270, c2C.ink, 2))
  const stops: Array<[number, string, string, string, string]> = [
    [130, '1689', c2C.amber, 'Locke\u2019s Two Treatises:', 'life, liberty, estate'],
    [300, '1948', c2C.red, 'UDHR adopted, Paris, 10 December:', '30 articles \u00b7 48 \u2212 0 \u2212 8 \u00b7 56 of 58 voting'],
    [500, '1966', c2C.green, 'both Covenants adopted 16 December:', 'GA res 2200A (XXI)'],
    [680, '1976', c2C.teal, 'ICESCR in force 3 January;', 'ICCPR in force 23 March'],
    [830, '1977', c2C.orange, 'Vasak names three generations,', 'UNESCO Courier, November'],
  ]
  for (const [x, yr, ring, l1, l2] of stops) {
    p.push(pol2CBadgeY(x, 240, yr, ring))
    p.push(pol2CDot(x, 270, ring, 5.5))
    p.push(pol2CTxt(x, 296, l1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(x, 314, l2, 10.5, c2C.tealInk, 'middle'))
  }
  p.push(pol2CTxt(470, 360, 'GEN I civil-political (libert\u00e9) \u00b7 GEN II economic-social-cultural (\u00e9galit\u00e9) \u00b7 GEN III solidarity (fraternit\u00e9)', 12, c2C.ink, 'middle', '700'))
  p.push(pol2CTxt(470, 404, 'the UDHR carried all three generations at birth; the Covenants split the first from the second;', 12, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(470, 426, 'Vasak named the ladder in 1977 \u2014 and no generation ever expires when the next is named', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig4 — Article 19's anatomy: six freedoms, one hollow (f), eight grounds */
const pol2CFig4 = (o: { aria: string }): string => {
  const W = 920, H = 430
  const p: string[] = []
  p.push(pol2CTxt(460, 28, 'Article 19\u2019s anatomy: six freedoms, one deleted clause, eight grounds', 13.5, c2C.ink, 'middle', '700'))
  const panels: Array<[number, string, string, string, string]> = [
    [82, 'a', 'speech and', 'expression', c2C.green],
    [208, 'b', 'assemble peaceably', 'without arms', c2C.green],
    [334, 'c', 'associations', 'and unions', c2C.green],
    [460, 'd', 'movement through', 'India', c2C.green],
    [586, 'e', 'residence anywhere', 'in India', c2C.green],
    [712, 'f', 'property \u2014 deleted', 'by the 44th Amendment', c2C.sep],
    [838, 'g', 'profession, trade,', 'business', c2C.green],
  ]
  for (const [cx, letter, l1, l2, ring] of panels) {
    const dashed = letter === 'f'
    p.push(`<rect x="${cx - 58}" y="56" width="116" height="118" rx="10" fill="${dashed ? c2C.white : c2C.white}" stroke="${ring}" stroke-width="${dashed ? 2 : 2}"${dashed ? ' stroke-dasharray="6 4"' : ''}/>`)
    p.push(pol2CBadge(cx, 80, letter, ring))
    p.push(pol2CTxt(cx, 110, l1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(cx, 128, l2, 10.5, c2C.tealInk, 'middle'))
    if (dashed) p.push(pol2CTxt(cx, 148, 'now Article 300A', 10.5, c2C.amber, 'middle', '700'))
  }
  p.push(pol2CTxt(460, 196, 'the six freedoms of Article 19(1) \u2014 clause (f), property, deleted by the 44th Amendment 1978', 11.5, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(460, 232, 'Article 19(2): the exactly 8 grounds that alone may curb the freedom of speech', 12.5, c2C.ink, 'middle', '700'))
  const row1: Array<[string, string]> = [
    ['1', 'security of the State'],
    ['2', 'friendly relations with foreign States'],
    ['3', 'public order'],
    ['4', 'decency or morality'],
  ]
  let cx = 68
  for (const [n, label] of row1) {
    p.push(pol2CBadge(cx - 16, 262, n, c2C.amber, 10))
    p.push(pol2CPill(cx, 250, label, c2C.amber))
    cx += pol2CPillW(label) + 40
  }
  const row2: Array<[string, string]> = [
    ['5', 'contempt of court'],
    ['6', 'defamation'],
    ['7', 'incitement to an offence'],
    ['8', 'sovereignty and integrity of India'],
  ]
  cx = 87
  for (const [n, label] of row2) {
    p.push(pol2CBadge(cx - 16, 300, n, c2C.amber, 10))
    p.push(pol2CPill(cx, 288, label, c2C.amber))
    cx += pol2CPillW(label) + 40
  }
  p.push(pol2CTxt(460, 336, 'the grounds curb clause (a); the freedoms (b)-(g) carry their own reason-limits in clauses 19(3)-(5)', 11.5, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(460, 372, 'and Article 32 arms every one of them \u2014 the exactly 5 writs are the rights\u2019 enforcement crew', 12.5, c2C.orange, 'middle', '700'))
  p.push(pol2CTxt(460, 404, 'Part III: Articles 12\u201335 = 24 articles \u2014 the census the examiner asks', 12, c2C.ink, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig5 — Marshall's three-step staircase */
const pol2CFig5 = (o: { aria: string }): string => {
  const W = 860, H = 450
  const p: string[] = []
  p.push(pol2CTxt(430, 28, 'Marshall 1950: citizenship climbs three steps in three centuries', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CLine(60, 390, 800, 390, c2C.ink, 2))
  const steps: Array<[number, number, string, string, string, string, string]> = [
    [90, 330, '18TH', 'CIVIL', 'courts, contract, property,', 'belief, the rule of law', c2C.green],
    [300, 260, '19TH', 'POLITICAL', 'parliament and the vote,', 'office, the public contest', c2C.teal],
    [510, 190, '20TH', 'SOCIAL', 'welfare, education, health,', 'the shared minimum', c2C.amber],
  ]
  for (const [x, top, century, big, d1, d2, ring] of steps) {
    p.push(pol2CRect(x, top, 210, 390 - top, c2C.panel, ring, 2))
    p.push(pol2CBadgeY(x + 105, top - 84, century, ring))
    p.push(pol2CTxt(x + 105, top - 58, big, 13.5, c2C.ink, 'middle', '700'))
    p.push(pol2CTxt(x + 105, top - 36, d1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(x + 105, top - 18, d2, 10.5, c2C.tealInk, 'middle'))
  }
  p.push(pol2CArrow(288, 320, 312, 250, c2C.ink, 2.2))
  p.push(pol2CArrow(498, 250, 522, 180, c2C.ink, 2.2))
  p.push(pol2CTxt(430, 425, 'each element built on the last: the courts were won first, then the vote, then the shared minimum', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Sol1 — the writ-selection map (five situations to their five writs) */
const pol2CSol1 = (o: { aria: string }): string => {
  const W = 880, H = 540
  const p: string[] = []
  p.push(pol2CTxt(440, 28, 'the writ-selection map: five situations to their five writs', 13.5, c2C.ink, 'middle', '700'))
  const sits: Array<[number, string, string]> = [
    [80, 'a detainee is not produced before', 'a magistrate within a day'],
    [164, 'a public authority refuses a duty', 'the statute commands'],
    [248, 'a lower court hears a case beyond', 'its powers while the case is pending'],
    [332, 'a completed tribunal order rests', 'on a jurisdictional error'],
    [416, 'a person occupies a public office', 'without legal title'],
  ]
  const writs: Array<[string, string]> = [
    ['habeas corpus', c2C.red],
    ['mandamus', c2C.green],
    ['prohibition', c2C.amber],
    ['certiorari', c2C.orange],
    ['quo warranto', c2C.teal],
  ]
  let n = 1
  for (const [y, l1, l2] of sits) {
    p.push(pol2CRrect(60, y, 350, 60, 12, c2C.white, c2C.sep, 1.8))
    p.push(pol2CBadge(86, y + 30, String(n), c2C.tealInk))
    p.push(pol2CTxt(106, y + 24, l1, 10.5, c2C.tealInk, 'start'))
    p.push(pol2CTxt(106, y + 42, l2, 10.5, c2C.tealInk, 'start'))
    const [writ, ring] = writs[n - 1]
    p.push(pol2CArrow(410, y + 30, 620, y + 30, c2C.ink, 2))
    p.push(pol2CRrect(620, y + 8, 200, 44, 12, c2C.white, ring, 2))
    p.push(pol2CTxt(720, y + 34, writ, 11, c2C.ink, 'middle', '700'))
    n += 1
  }
  p.push(pol2CTxt(440, 514, 'the commands: produce the body \u00b7 do the duty \u00b7 stop the hearing \u00b7 quash and review \u00b7 show your title', 11.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Sol2 — the completed Hohfeld square for one case */
const pol2CSol2 = (o: { aria: string }): string => {
  const W = 780, H = 470
  const p: string[] = []
  p.push(pol2CTxt(390, 28, 'the completed square: the librarian case in all eight relations', 13.5, c2C.ink, 'middle', '700'))
  const rows: Array<[number, string, string, string, string, string]> = [
    [100, 'claim', 'duty', 'the student\u2019s claim to the seat', 'the librarian\u2019s duty to hold it', c2C.green],
    [190, 'privilege', 'no-right', 'the student may picnic on the lawn', 'others cannot demand desistance', c2C.teal],
    [280, 'power', 'liability', 'the librarian may revoke a booking', 'the student bears the loss', c2C.amber],
    [370, 'immunity', 'disability', 'no eviction from the seat at whim', 'the warden cannot evict at will', c2C.orange],
  ]
  let n = 1
  for (const [y, a, b, ga, gb, ring] of rows) {
    p.push(pol2CBadge(110, y, String(n), ring))
    const wl = pol2CPillW(a), wr = pol2CPillW(b)
    p.push(pol2CPill(200 - wl / 2, y - 16, a, ring))
    p.push(pol2CPill(580 - wr / 2, y - 16, b, ring))
    p.push(pol2CDblArrow(200 + wl / 2 + 8, y, 580 - wr / 2 - 8, y, c2C.ink, 2))
    p.push(pol2CTxt(200, y + 30, ga, 10, c2C.mid, 'middle'))
    p.push(pol2CTxt(580, y + 30, gb, 10, c2C.mid, 'middle'))
    n += 1
  }
  for (const y of [100, 280]) {
    p.push(pol2CLine(200, y + 22, 200, y + 52, c2C.mid, 1.6, '5 4'))
    p.push(pol2CLine(580, y + 22, 580, y + 52, c2C.mid, 1.6, '5 4'))
  }
  p.push(pol2CTxt(390, 436, 'four correlative pairs, one case \u2014 the eight relations exhaust the grammar of the seat', 12, c2C.tealInk, 'middle'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Sol3 — the modes sorter (five claims into the five acquisition modes) */
const pol2CSol3 = (o: { aria: string }): string => {
  const W = 880, H = 510
  const p: string[] = []
  p.push(pol2CTxt(440, 28, 'the modes sorter: five claims into the five acquisition modes', 13.5, c2C.ink, 'middle', '700'))
  const claims: Array<[number, string, string]> = [
    [80, 'born in Patna to two Indian', 'citizens, on Indian soil'],
    [158, 'born in London to an Indian-', 'citizen father, abroad'],
    [236, 'a long-resident migrant applies', 'and is registered'],
    [314, 'a foreign graduate naturalises', 'after the residence period'],
    [392, 'Pondicherry\u2019s residents when', 'the territory merged in'],
  ]
  const modes: Array<[string, string]> = [
    ['birth \u00b7 jus soli', c2C.green],
    ['descent \u00b7 jus sanguinis', c2C.teal],
    ['registration', c2C.amber],
    ['naturalisation', c2C.orange],
    ['incorporation of territory', c2C.red],
  ]
  let n = 1
  for (const [y, l1, l2] of claims) {
    p.push(pol2CRrect(60, y, 360, 54, 12, c2C.white, c2C.sep, 1.8))
    p.push(pol2CBadge(86, y + 27, String(n), c2C.tealInk))
    p.push(pol2CTxt(106, y + 22, l1, 10.5, c2C.tealInk, 'start'))
    p.push(pol2CTxt(106, y + 40, l2, 10.5, c2C.tealInk, 'start'))
    const [mode, ring] = modes[n - 1]
    p.push(pol2CArrow(420, y + 27, 620, y + 27, c2C.ink, 2))
    p.push(pol2CRrect(620, y + 4, 210, 46, 12, c2C.white, ring, 2))
    p.push(pol2CTxt(725, y + 30, mode, 11, c2C.ink, 'middle', '700'))
    n += 1
  }
  p.push(pol2CTxt(440, 484, 'Part II carries the five modes in Articles 5\u201311 = 7 articles \u2014 birth and descent split jus soli from jus sanguinis', 11.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/* ------------------------------------------------------------------ */
/* seat D palette + font — the DLD slate 11-hex set ONLY               */
/* ------------------------------------------------------------------ */
const c2D = {
  ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155',
  amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff', paper: '#ffffff',
}
const f2D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2D = (v: number): number => Math.round(v * 10) / 10

const pol2DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2D(x)}" y="${r2D(y)}" font-family="${f2D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(x2)}" y2="${r2D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol2DDot = (x: number, y: number, color = c2D.ink, r = 4): string =>
  `<circle cx="${r2D(x)}" cy="${r2D(y)}" r="${r}" fill="${color}"/>`

const pol2DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2DBar = pol2DRect

const pol2DArrow = (x1: number, y1: number, x2: number, y2: number, color = c2D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol2DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2D(x2)},${r2D(y2)} ${r2D(bx + px * 4.5)},${r2D(by + py * 4.5)} ${r2D(bx - px * 4.5)},${r2D(by - py * 4.5)}" fill="${color}"/>`
}

const pol2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* computed-width pill: width derived from the label so text never overflows */
const pol2DPill = (x: number, y: number, label: string, size = 9.5, fill = c2D.white, stroke = c2D.sep, txtColor = c2D.ink, weight = '700'): string => {
  const w = Math.round(label.length * size * 0.62 + 14)
  const h = Math.round(size + 10)
  return pol2DRrect(x, y, w, h, h / 2, fill, stroke, 1.6) +
    `<text x="${r2D(x + w / 2)}" y="${r2D(y + h / 2 + size * 0.36)}" font-family="${f2D}" font-size="${size}" fill="${txtColor}" text-anchor="middle" font-weight="${weight}">${label}</text>`
}

/* number badge: dark ink on a light disc, the semantic colour on the RING */
const pol2DBadge = (cx: number, cy: number, n: string, ring = c2D.amber, rad = 12): string =>
  `<circle cx="${r2D(cx)}" cy="${r2D(cy)}" r="${rad}" fill="${c2D.white}" stroke="${ring}" stroke-width="2.4"/>` +
  `<text x="${r2D(cx)}" y="${r2D(cy + 4.2)}" font-family="${f2D}" font-size="11" fill="${c2D.ink}" text-anchor="middle" font-weight="700">${n}</text>`

/* ------------------------------------------------------------------ */
/* Fig1 — the two models panel: the wall vs the equal-distance ruler   */
/* ------------------------------------------------------------------ */
const pol2DFig1 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'two models of the secular state: the wall and the ruler', 13.5, c2D.ink, 'middle', '700'))
  /* LEFT: the wall */
  p.push(pol2DRrect(55, 60, 390, 272, 12, c2D.panel, c2D.red, 2))
  p.push(pol2DTxt(250, 88, 'THE WALL — strict separation', 12.5, c2D.red, 'middle', '700'))
  p.push(pol2DRect(85, 120, 120, 44, c2D.white, c2D.ink, 1.8))
  p.push(pol2DTxt(145, 146, 'THE STATE', 12, c2D.ink, 'middle', '700'))
  p.push(pol2DRect(295, 120, 120, 44, c2D.white, c2D.ink, 1.8))
  p.push(pol2DTxt(355, 146, 'RELIGION', 12, c2D.ink, 'middle', '700'))
  const bricks: string[] = []
  for (let i = 0; i < 8; i++) {
    bricks.push(pol2DRect(220, 118 + i * 17, 60, 15, c2D.red, c2D.white, 1.2))
  }
  p.push(bricks.join(''))
  p.push(pol2DPill(85, 200, 'fund: no', 9.5, c2D.white, c2D.red, c2D.red))
  p.push(pol2DPill(295, 200, 'teach: no', 9.5, c2D.white, c2D.red, c2D.red))
  p.push(pol2DTxt(250, 268, 'no law, no coin, no classroom crosses', 11, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(250, 290, 'one verdict, every case: hands off both', 11, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(250, 306, 'ratified into text: 15 December 1791 (US);', 10.5, c2D.mid, 'middle'))
  p.push(pol2DTxt(250, 322, '9 December 1905 (France, Article 2)', 10.5, c2D.mid, 'middle'))
  /* RIGHT: principled distance */
  p.push(pol2DRrect(445, 60, 380, 272, 12, c2D.panel, c2D.teal, 2))
  p.push(pol2DTxt(635, 88, 'PRINCIPLED DISTANCE — the ruler', 12.5, c2D.teal, 'middle', '700'))
  p.push(`<circle cx="635" cy="160" r="27" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="2.4"/>`)
  p.push(pol2DTxt(635, 164, 'STATE', 11.5, c2D.ink, 'middle', '700'))
  /* three equal spokes from the disc EDGE (r = 27) outward, length 130 - 27 = 103 */
  p.push(pol2DLine(625.8, 185.4, 590.5, 282.2, c2D.teal, 1.8, '6 4'))
  p.push(pol2DLine(635, 187, 635, 290, c2D.teal, 1.8, '6 4'))
  p.push(pol2DLine(644.2, 185.4, 679.5, 282.2, c2D.teal, 1.8, '6 4'))
  p.push(`<circle cx="590.5" cy="282.2" r="16" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="1.8"/>`)
  p.push(`<circle cx="635" cy="290" r="16" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="1.8"/>`)
  p.push(`<circle cx="679.5" cy="282.2" r="16" fill="${c2D.white}" stroke="${c2D.ink}" stroke-width="1.8"/>`)
  p.push(pol2DTxt(590.5, 286.4, 'R1', 11, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(635, 294.2, 'R2', 11, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(679.5, 286.4, 'R3', 11, c2D.ink, 'middle', '700'))
  p.push(pol2DPill(544, 224, 'intervene', 9.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DPill(668, 224, 'equal aid', 9.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(635, 216, 'd1 = d2 = d3, judged context by context', 10.5, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(635, 318, 'equal distance from every religion — never hostile, never merged', 10.5, c2D.tealInk, 'middle'))
  /* verdict pills */
  p.push(pol2DPill(150, 366, 'the wall: one hand, every case', 10, c2D.white, c2D.red, c2D.red))
  p.push(pol2DPill(507, 366, 'the ruler: equal distance, case by case', 10, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(440, 430, 'both are secular: the wall forbids the contact, the ruler prices the contact by context', 12.5, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(440, 452, 'the ledger below runs 4 scenarios × 2 models = 8 verdict cells', 11, c2D.mid, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig2 — the Articles 25–28 map with the Art-28 three-part ladder     */
/* ------------------------------------------------------------------ */
const pol2DFig2 = (o: { aria: string }): string => {
  const W = 880, H = 500
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'the Articles 25–28 census: what each article does', 13.5, c2D.ink, 'middle', '700'))
  const arts: Array<[number, string, string, string, string, string, string]> = [
    [50, '25', 'freedom of conscience —', 'profess, practise, propagate', 'freely, and in community', 'the liberty line', c2D.teal],
    [260, '26', 'every denomination manages', 'its religious affairs: matters,', 'institutions, and property', 'the management line', c2D.green],
    [470, '27', 'no person is compelled to', 'pay taxes whose proceeds', 'promote any religion', 'the money line', c2D.amber],
    [680, '28', 'religious instruction in', 'state-funded institutions:', 'the three-part rule (below)', 'the instruction line', c2D.orange],
  ]
  for (const [x, n, l1, l2, l3, role, ring] of arts) {
    p.push(pol2DRrect(x, 64, 200, 150, 12, c2D.panel, ring, 2))
    p.push(pol2DBadge(x + 26, 92, n, ring))
    p.push(pol2DTxt(x + 100, 118, l1, 11, c2D.tealInk, 'middle'))
    p.push(pol2DTxt(x + 100, 136, l2, 11, c2D.tealInk, 'middle'))
    p.push(pol2DTxt(x + 100, 154, l3, 11, c2D.tealInk, 'middle'))
    p.push(pol2DTxt(x + 100, 186, role, 10, c2D.mid, 'middle', '700'))
  }
  /* the Article 28 ladder */
  p.push(pol2DTxt(440, 254, 'ARTICLE 28 — the three-part religious-instruction ladder', 12.5, c2D.orange, 'middle', '700'))
  const rungs: Array<[number, string, string]> = [
    [276, '1', 'institutions wholly maintained out of State funds — religious instruction is prohibited outright'],
    [324, '2', 'State-aided institutions — attendance is voluntary; nobody takes part without their own consent'],
    [372, '3', 'recognised or aided, a child under 14 — no religious instruction without the guardian\u2019s consent'],
  ]
  for (const [y, n, text] of rungs) {
    p.push(pol2DRect(100, y, 680, 40, c2D.white, c2D.sep, 1.4))
    p.push(pol2DBadge(132, y + 20, n, c2D.orange, 11))
    p.push(pol2DTxt(160, y + 24, text, 11.5, c2D.tealInk, 'start'))
  }
  p.push(pol2DArrow(440, 316, 440, 320, c2D.orange, 2))
  p.push(pol2DPill(180, 434, 'Articles 29–30(2): minority cultural-educational rights; equal aid, no discrimination', 9.5, c2D.white, c2D.amber, c2D.amber))
  p.push(pol2DTxt(440, 484, 'read the four articles as one instrument: conscience open, affairs managed inside, money out, instruction tiered', 12, c2D.tealInk, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig3 — the theorists register: five cards on one arc                */
/* ------------------------------------------------------------------ */
const pol2DFig3 = (o: { aria: string }): string => {
  const W = 880, H = 392
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'nationalism\u2019s theorists: the register, 1780 \u2192 2000', 13.5, c2D.ink, 'middle', '700'))
  p.push(pol2DArrow(60, 66, 820, 66, c2D.mid, 1.8))
  p.push(pol2DTxt(440, 54, 'the long arc: grown \u2192 willed \u2192 demanded \u2192 imagined \u2192 inherited', 10.5, c2D.mid, 'middle'))
  const cards: Array<[number, string, string, string[], string, string]> = [
    [55, 'Herder', '1744\u20131803', ['the Volksgeist: each nation\u2019s', 'spirit lives in its language —', 'nations are grown, not built'], 'the romantic source', c2D.amber],
    [215, 'Renan', 'Sorbonne, 11 March 1882', ['a daily plebiscite: memories', 'kept, forgetting consented —', 'the will makes the nation'], 'the will', c2D.teal],
    [375, 'Gellner', 'Nations and Nationalism, 1983', ['industrial society demands one', 'shared high culture: political', 'and national unit congruent'], 'the industrial need', c2D.orange],
    [535, 'Anderson', 'Imagined Communities, 1983', ['print-capitalism: strangers', 'imagine one community via', 'the paper\u2019s simultaneity'], 'the media', c2D.green],
    [695, 'Smith', 'ethno-symbolism', ['nations draw on pre-existing', 'ethnic cores: symbols, myths', 'and memories, recycled'], 'the middle path', c2D.mid],
  ]
  for (const [x, name, dates, lines, pill, ring] of cards) {
    p.push(pol2DRrect(x, 92, 150, 208, 12, c2D.white, ring, 2))
    p.push(pol2DTxt(x + 75, 122, name, 12.5, c2D.ink, 'middle', '700'))
    p.push(pol2DTxt(x + 75, 144, dates, 9.5, c2D.mid, 'middle'))
    p.push(pol2DLine(x + 20, 158, x + 130, 158, ring, 1.4))
    lines.forEach((l, k) => p.push(pol2DTxt(x + 75, 180 + k * 17, l, 10.5, c2D.tealInk, 'middle')))
    p.push(pol2DPill(x + 9, 262, pill, 9.5, c2D.white, ring, ring))
  }
  p.push(pol2DTxt(440, 336, 'the register reads left to right: the nation is GROWN, WILLED, DEMANDED, IMAGINED, INHERITED', 12, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(440, 362, 'the standing grid runs across all five: civic versus ethnic — every theory takes a side on the glue question', 11, c2D.tealInk, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig4 — the morning-paper census grid                                */
/* ------------------------------------------------------------------ */
const pol2DFig4 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'the morning paper, censused: 10 stories, 8 unknown, 1 shared ritual', 13.5, c2D.ink, 'middle', '700'))
  const cells: Array<[number, string, string, string]> = [
    [1, 'the monsoon', 'front', 'unk'], [2, 'a foreign', 'election', 'unk'], [3, 'the rupee\u2019s', 'week', 'unk'], [4, 'an opera', 'premiere', 'unk'], [5, 'a railway', 'bill', 'unk'],
    [6, 'a cricket', 'score', 'unk'], [7, 'a border', 'talks row', 'unk'], [8, 'the budget\u2019s', 'numbers', 'unk'], [9, 'your street\u2019s', 'market day', 'local'], [10, 'the reading', 'itself', 'ritual'],
  ]
  for (const [n, l1, l2, kind] of cells) {
    const col = (n - 1) % 5, row = Math.floor((n - 1) / 5)
    const x = 108 + col * 136, y = 70 + row * 106
    const fill = kind === 'unk' ? c2D.panel : c2D.white
    const ring = kind === 'unk' ? c2D.sep : kind === 'local' ? c2D.green : c2D.teal
    const ink = kind === 'unk' ? c2D.tealInk : ring
    p.push(pol2DRrect(x, y, 120, 90, 10, fill, ring, kind === 'unk' ? 1.4 : 2.4))
    p.push(pol2DBadge(x + 20, y + 20, String(n), ring, 10))
    p.push(pol2DTxt(x + 60, y + 50, l1, 11, ink, 'middle', kind === 'unk' ? '600' : '700'))
    p.push(pol2DTxt(x + 60, y + 66, l2, 11, ink, 'middle', kind === 'unk' ? '600' : '700'))
    if (kind !== 'unk') p.push(pol2DTxt(x + 60, y + 82, kind === 'local' ? 'yours' : 'everybody\u2019s, at once', 9.5, c2D.mid, 'middle', '700'))
  }
  /* legend + the subtraction */
  p.push(pol2DPill(128, 306, '8 unknown — shared by situation', 9.5, c2D.panel, c2D.sep, c2D.tealInk))
  p.push(pol2DPill(352, 306, '1 local — yours', 9.5, c2D.white, c2D.green, c2D.green))
  p.push(pol2DPill(478, 306, '1 ritual — everybody\u2019s, at once', 9.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(440, 372, '10 \u2212 8 = 2 stories touch the reader directly; the other 8 are shared', 12.5, c2D.tealInk, 'middle', '700'))
  p.push(pol2DTxt(440, 398, 'the paper does not inform you about the 8 — it makes you read them at the same time as strangers do', 11.5, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(440, 444, 'simultaneity, not acquaintance, is the glue: the imagined community\u2019s arithmetic', 12.5, c2D.orange, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Fig5 — the INC founding card                                        */
/* ------------------------------------------------------------------ */
const pol2DFig5 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(pol2DTxt(440, 30, 'the INC founding census: 28–31 December 1885, Bombay', 13.5, c2D.ink, 'middle', '700'))
  p.push(pol2DRrect(150, 60, 580, 92, 12, c2D.white, c2D.amber, 2))
  p.push(pol2DTxt(440, 94, 'GOKULDAS TEJPAL SANSKRIT COLLEGE, BOMBAY', 12.5, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(440, 120, 'first session: 28 December 1885 — 31 December 1885 (four days)', 11.5, c2D.tealInk, 'middle'))
  p.push(pol2DTxt(440, 180, 'the delegates: 72 dots, one per delegate', 11.5, c2D.tealInk, 'middle'))
  const cols = ['#059669', '#2563eb', '#d97706', '#7c3aed']
  for (let i = 0; i < 72; i++) {
    const x = 232 + (i % 12) * 36, y = 210 + Math.floor(i / 12) * 28
    p.push(pol2DDot(x, y, cols[i % 4], 6))
  }
  p.push(pol2DPill(198, 388, 'W. C. Bonnerjee — first president', 10.5, c2D.white, c2D.amber, c2D.amber))
  p.push(pol2DPill(467, 388, 'A. O. Hume — founder-secretary', 10.5, c2D.white, c2D.teal, c2D.teal))
  p.push(pol2DTxt(440, 444, 'a civic claim from the start: delegates from across the country, one organisation, one platform', 12, c2D.orange, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Sol1 — theorists placement (the L2 worked solution)                 */
/* ------------------------------------------------------------------ */
const pol2DSol1 = (o: { aria: string }): string => {
  const W = 780, H = 380
  const p: string[] = []
  p.push(pol2DTxt(390, 30, 'placement: the four claims to their theorists', 13.5, c2D.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['language carries the nation\u2019s spirit', 'Herder · the Volksgeist', c2D.amber],
    ['the political and the national unit should be congruent', 'Gellner · 1983', c2D.orange],
    ['imagined communities via print-capitalism', 'Anderson · 1983', c2D.green],
    ['nations grown from pre-existing ethnic cores', 'Smith · ethno-symbolism', c2D.mid],
  ]
  let y = 70
  for (let i = 0; i < rows.length; i++) {
    const [quote, theorist, ring] = rows[i]
    p.push(pol2DRect(50, y, 680, 56, c2D.panel, c2D.sep, 1.4))
    p.push(pol2DBadge(80, y + 28, String(i + 1), ring, 11))
    p.push(pol2DTxt(100, y + 33, '\u201c' + quote + '\u201d', 11.5, c2D.tealInk, 'start'))
    p.push(pol2DPill(480, y + 13, theorist, 9.5, c2D.white, ring, ring))
    y += 66
  }
  p.push(pol2DTxt(390, 356, 'the register holds five slots — these four, plus Renan\u2019s daily plebiscite', 12, c2D.orange, 'middle', '700'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Sol2 — the ledger verdicts (the L3 worked solution)                 */
/* ------------------------------------------------------------------ */
const pol2DSol2 = (o: { aria: string }): string => {
  const W = 900, H = 400
  const p: string[] = []
  p.push(pol2DTxt(450, 30, 'the four-scenario ledger: 4 scenarios × 2 models = 8 verdict cells', 13.5, c2D.ink, 'middle', '700'))
  p.push(pol2DTxt(180, 90, 'SCENARIO', 11, c2D.mid, 'middle', '700'))
  p.push(pol2DTxt(476, 90, 'THE WALL', 11, c2D.red, 'middle', '700'))
  p.push(pol2DTxt(702, 90, 'PRINCIPLED DISTANCE', 11, c2D.teal, 'middle', '700'))
  const rows: Array<[string, string, string, string, string]> = [
    ['a school lunch that ignores', 'a religious fast day', 'no exception: one menu for all', 'a fast-day menu — accommodation', c2D.green],
    ['an annual grant to a', 'temple\u2019s festival', 'no grant to any cult', 'grant it — and equally to others', c2D.amber],
    ['a religious procession', 'on a public road', 'close nothing for worship', 'regulate traffic, not faith', c2D.orange],
    ['reforming the personal', 'laws of one community', 'silence — law cannot touch it', 'reform, on uniform-justice grounds', c2D.teal],
  ]
  let y = 104
  for (const [s1, s2, wall, dist, ring] of rows) {
    p.push(pol2DRect(40, y, 830, 50, y % 2 === 0 ? c2D.panel : c2D.white, c2D.sep, 1.2))
    p.push(pol2DTxt(60, y + 20, s1, 11, c2D.tealInk, 'start'))
    p.push(pol2DTxt(60, y + 36, s2, 11, c2D.tealInk, 'start'))
    p.push(pol2DPill(380, y + 9, wall, 9.5, c2D.white, c2D.red, c2D.red))
    p.push(pol2DPill(600, y + 9, dist, 9.5, c2D.white, c2D.teal, c2D.teal))
    y += 58
  }
  p.push(pol2DTxt(450, 356, 'the wall prices ONE answer four times; the ruler prices four answers — 8 cells, 2 models', 12, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(450, 380, 'both verdict columns are secular; they differ only on what the state\u2019s hands may do', 11, c2D.tealInk, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* Sol3 — the plebiscite ledger (the L4 worked solution)               */
/* ------------------------------------------------------------------ */
const pol2DSol3 = (o: { aria: string }): string => {
  const W = 780, H = 420
  const p: string[] = []
  p.push(pol2DTxt(390, 30, 'the plebiscite ledger: 6 daily renewals', 13.5, c2D.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['tax', 'the citizen funds the state again — voluntarily, annually', c2D.teal],
    ['ballot', 'the vote is cast again, counting every adult anew', c2D.green],
    ['language', 'the tongue is spoken at home and in the street alike', c2D.amber],
    ['road', 'the same streets are walked, shared with strangers', c2D.orange],
    ['anthem', 'the same verse is sung, knowing strangers sing it too', c2D.mid],
    ['law', 'the same rules are obeyed as one\u2019s own, not imposed', c2D.red],
  ]
  let y = 64
  for (let i = 0; i < rows.length; i++) {
    const [name, gloss, ring] = rows[i]
    p.push(pol2DRect(60, y, 660, 42, i % 2 === 0 ? c2D.panel : c2D.white, c2D.sep, 1.2))
    p.push(pol2DBadge(90, y + 21, String(i + 1), ring, 11))
    p.push(pol2DTxt(112, y + 20, name.toUpperCase(), 11.5, ring, 'start', '700'))
    p.push(pol2DTxt(112, y + 35, gloss, 10.5, c2D.tealInk, 'start'))
    y += 50
  }
  p.push(pol2DTxt(390, 382, 'none of the six is a birthright — each is a daily act, renewed or lost', 12.5, c2D.orange, 'middle', '700'))
  p.push(pol2DTxt(390, 404, 'the ledger is Renan\u2019s plebiscite made countable: 6 renewals, every day', 11, c2D.tealInk, 'middle'))
  return pol2DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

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

export const lessonPol2C: Lesson = {
  id: 'pol-rights-and-citizenship',
  number: '2.3',
  title: 'Rights and Citizenship',
  concepts: [
    'a right and its correlative duty',
    'Hohfeld\u2019s eight jural relations',
    'natural versus conventional rights',
    'the three generations',
    'the UDHR\u2019s 48\u22120\u22128',
    'the six freedoms and their eight grounds',
    'the five writs',
    'citizenship\u2019s five modes and three traditions',
  ],
  objectives: [
    'analyse a right into its Hohfeldian correlatives on a fresh case',
    'place ten named rights into Vasak\u2019s three generations with their 1977 date',
    'recount the UDHR\u2019s adoption census and the two Covenants\u2019 entry-into-force dates',
    'complete the Article 19(1)/19(2)/32 census of the Indian Constitution',
    'classify a citizenship claim into the five acquisition modes and Marshall\u2019s three traditions',
  ],
  prerequisites: ['pol-state-and-sovereignty', 'pol-freedom-negative-positive'],
  sources: ['hohfeld-1913', 'vasak-1977', 'udhr-1948', 'india-constitution', 'marshall-1950'],
  blocks: [
    { kind: 'heading', text: 'Rights begin as relations, not possessions' },
    {
      kind: 'para',
      text: 'The honest grammar of rights begins with a refusal. We say \u201cI have a right to speak\u201d as though the right were a coin in a pocket, held independently of everyone else. The relational reading dissolves the picture: a right is a CLAIM that binds somebody, and the claim is made OF the binding. The student who asserts a right to the reserved library seat is doing something three-part \u2014 naming a claim, identifying who must honour it, and standing on a rule that makes the claim stick. The word \u201cright\u201d compresses all three into one syllable, and this lesson unpacks the compression.',
    },
    {
      kind: 'para',
      text: 'The map ahead has five stops. Stop one states the relational reading and runs the correlative ledger on a single college case. Stop two learns Hohfeld\u2019s grammar \u2014 the eight jural relations of the 1913 Yale Law Journal paper. Stop three climbs from Locke\u2019s natural rights of 1689 to Vasak\u2019s three generations of 1977, pausing at the UDHR\u2019s adoption census. Stop four takes the Indian census \u2014 the six freedoms of Article 19(1), the exactly eight grounds of Article 19(2), the exactly five writs of Article 32. Stop five turns to citizenship, its five acquisition modes and Marshall\u2019s three traditions. One architecture runs through all five: the right is the citizen\u2019s claim, and neither survives the other\u2019s removal.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why rights must be unpacked before they can be used',
      text: 'Examiners, judges and ministers all exploit the same sloppiness: \u201cright\u201d covers a claim, a liberty, a capacity and a protection \u2014 four things that behave differently under stress. A claim needs a duty-bearer; a liberty needs only the absence of another\u2019s claim; a capacity changes legal reality at a stroke; a protection shrugs off an otherwise valid power. Every dispute about \u201cdoes X have a right to Y?\u201d is four disputes wearing one coat, and this lesson hands you the seam ripper.',
    },
    { kind: 'heading', text: 'A right is a relation, not a treasure' },
    {
      kind: 'para',
      text: 'The treasure reading is the first mistake every student makes, and it is worth naming so it can be dropped deliberately. On the treasure reading, a right is a private holding \u2014 possessed the way I possess a bicycle, independently of whether anyone else exists. The relational reading dissolves the picture: a right is a claim that binds somebody, made OF the binding. The student\u2019s right to the reserved library seat is a three-party arrangement wearing a one-party name: the librarian must honour the booking; the state must enforce the college\u2019s rules; the fellow students must not oust the seat-holder. Strike any one of the three duties and the right does not weaken \u2014 it disappears, the way a cheque disappears when there is no bank to honour it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Right (the relational reading)',
      text: 'A right is a claim held by a right-holder AGAINST a duty-bearer, secured by rules the state enforces. Thus, $\\text{a right} \\equiv \\text{one claim} + \\text{the duty it binds on someone else}$ \u2014 the same relation seen from two doors: from the right-holder\u2019s door it is a claim, from the duty-bearer\u2019s door it is an obligation. The technical name is CORRELATIVITY: wherever a right exists, a duty exists, and somebody\u2019s claim answers it. Rights are not held the way coins are held; they are held the way debts are owed \u2014 only within a web of parties.',
    },
    {
      kind: 'para',
      text: 'Now run the ledger on the college case and the census appears: 1 claim, 3 duty-bearers \u2014 and the subtle point, three duties of three DIFFERENT kinds. The librarian\u2019s duty is an OFFICIAL duty, arising from an office and its rules: the booking desk exists, so the desk must honour bookings. The state\u2019s duty is an INSTITUTIONAL duty: the claim is not merely a plea but something a court would enforce, and the enforcement machinery is the state\u2019s contribution to the right. The fellow students\u2019 duty is a duty of FORBEARANCE, the plainest kind \u2014 they must simply refrain from ousting the seat-holder. One right, three duty-shapes: the ledger forces the answerer to see a right as an architecture, not an object.',
    },
    {
      kind: 'figure',
      caption: 'The correlative fan for the college case. One claim-node \u2014 the student\u2019s claim to the reserved library seat \u2014 fans into three duty-bearer boxes: the librarian\u2019s official duty, the state\u2019s institutional duty, the fellow students\u2019 duty of forbearance. The census: 1 claim purchased 3 duties.',
      svg: pol2CFig1({ aria: 'One claim node reading the student\u2019s claim to the reserved library seat, with three bind arrows fanning down to three duty-bearer boxes: the librarian must honour the booking, the state must back the claim with law, the fellow students must not oust the seat-holder; footnote: 1 claim purchased 3 duties.' }),
    },
    {
      kind: 'para',
      text: 'The dialectic\u2019s converse sharpens its edge: duties can exist where no right answers them. Charity is the classic case \u2014 a duty of beneficence imposed on all of us, yet against which no specific pauper holds a claim I violate by giving to the village on the other hill. Jurists call these IMPERFECT OBLIGATIONS: duties without a determinable claimant, enforceable by conscience rather than by court. The lesson: not that every duty creates a right, but that every RIGHT requires its duty \u2014 a demand nobody is required to answer is a hope, not a right. The next stop builds the full grammar on this floor.',
    },
    {
      kind: 'example',
      title: 'The correlative ledger, worked',
      steps: [
        'Sol. One claim is given; the ledger asks who must answer it.',
        'Name the claim: the student\u2019s claim to the reserved library seat \u2014 the ledger\u2019s 1.',
        'Bearer one, the librarian: an OFFICIAL duty from the booking office\u2019s own rule \u2014 honour the booking.',
        'Bearer two, the state: an INSTITUTIONAL duty \u2014 the claim stands behind a rule a court would enforce.',
        'Bearer three, the fellow students: a FORBEARANCE duty \u2014 refrain from ousting the seat-holder.',
        'Hence the census: 1 claim, 3 duty-bearers, 3 duty-kinds \u2014 a right without its duty-bearers is a wish without a bank.',
      ],
      answer: '1 claim, 3 duty-bearers: official duty (librarian), institutional duty (state), forbearance (fellow students).',
    },
    { kind: 'heading', text: 'Hohfeld\u2019s grammar: the eight jural relations' },
    {
      kind: 'para',
      text: 'The correlative ledger showed one right fanning to its duties. Wesley Newcomb Hohfeld\u2019s 1913 paper in the Yale Law Journal \u2014 \u201cSome Fundamental Legal Conceptions as Applied in Judicial Reasoning\u201d \u2014 did for the whole vocabulary what the ledger did for one case: the word \u201cright\u201d does FOUR different jobs, each with a correlative on the duty side, and the eight resulting relations form a closed grammar. Across runs the CORRELATIVE axis: each relation implies its partner as a claim implies a duty. Down runs the OPPOSITE axis: each relation excludes its neighbour as a claim excludes a privilege. Eight relations, four correlative pairs, four opposite pairs \u2014 and every legal argument about rights is an argument inside this square.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Hohfeld\u2019s eight jural relations (1913)',
      text: 'Every right-word is one of eight jural relations, in four correlative pairs: CLAIM/DUTY, PRIVILEGE/NO-RIGHT, POWER/LIABILITY, IMMUNITY/DISABILITY. Thus, $\\text{claim} \\leftrightarrow \\text{duty}$, $\\text{privilege} \\leftrightarrow \\text{no-right}$, $\\text{power} \\leftrightarrow \\text{liability}$, $\\text{immunity} \\leftrightarrow \\text{disability}$ \u2014 the first member of each pair is the right-side relation, the second its duty-side shadow. Two readings complete the square: OPPOSITES claim/privilege and power/immunity exclude each other, and so do duty/no-right and liability/disability. The grammar\u2019s discipline: any sentence about \u201ca right\u201d that cannot name its row is not yet an argument.',
    },
    {
      kind: 'para',
      text: 'Walk the first two pairs and the grammar earns its keep. The CLAIM/DUTY pair is the ledger\u2019s home: the student\u2019s claim to the seat IS the librarian\u2019s duty to hold it \u2014 one relation, two doors \u2014 and a claim\u2019s violation is a duty\u2019s breach, reportable to a court. The PRIVILEGE/NO-RIGHT pair is the pair students never expect: a privilege is the freedom to act WITHOUT a claim standing against it. The picnicker on the open lawn acts on a privilege \u2014 nobody holds a claim that she desist \u2014 and that absence of claim, viewed from the passer-by\u2019s side, is a NO-RIGHT. My liberty is defined by another\u2019s LACK of claim, not by another\u2019s duty.',
    },
    {
      kind: 'para',
      text: 'The third and fourth pairs move from doing to CHANGING. A POWER is the capacity to alter legal reality at a stroke: the librarian\u2019s power to revoke a booking, the owner\u2019s power to sell a house, the parliament\u2019s power to enact a statute. Its correlative, LIABILITY, is not a burden in the everyday sense but the situation of someone whose position stands within the lever\u2019s reach \u2014 the booked student whose seat the revocation reaches. Finally the IMMUNITY/DISABILITY pair caps the grammar: an immunity is legal reality fenced against a power \u2014 the reservation cannot be cancelled at whim \u2014 and its correlative is the DISABILITY, the missing lever, on the warden\u2019s side. Four rows, and the law\u2019s arithmetic of rights fits inside them.',
    },
    {
      kind: 'figure',
      caption: 'Hohfeld\u2019s square on its two axes. The four right-side relations sit on the left, their correlatives on the right, double arrows across the correlative axis; dashed arrows run down the opposite axis. Eight relations, four correlative pairs, four opposite pairs \u2014 and the loose word \u201cright\u201d names only the first row.',
      svg: pol2CFig2({ aria: 'Hohfeld\u2019s square: four rows joining claim to duty, privilege to no-right, power to liability and immunity to disability with correlative double arrows, and dashed opposite arrows joining claim to privilege and power to immunity in the left column and duty to no-right and liability to disability in the right column; footnote: correlatives run across, opposites run down.' }),
    },
    {
      kind: 'table',
      caption: 'The eight-cell Hohfeld census: each relation, the correlative it implies across the square, and a one-line instance from the college case.',
      head: ['the jural relation', 'its correlative', 'a one-line instance'],
      rows: [
        ['claim', 'duty', 'the student\u2019s claim to the seat is the librarian\u2019s duty to hold it'],
        ['duty', 'claim', 'the librarian must hold the seat because the student may demand it'],
        ['privilege', 'no-right', 'picnicking on the open lawn \u2014 nobody holds a claim that I desist'],
        ['no-right', 'privilege', 'the passer-by\u2019s inability to demand the picnicker stop is a no-right'],
        ['power', 'liability', 'the librarian may revoke the booking; the booked seat stands within reach'],
        ['liability', 'power', 'the student\u2019s reservation is the position the revocation alters'],
        ['immunity', 'disability', 'a reserved seat cannot be cancelled at whim \u2014 the rule fences it'],
        ['disability', 'immunity', 'the warden lacks the power to evict at will; that lack is the disability'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The loose \u201cright\u201d word hides four different things',
      text: 'When an exam question or a manifesto says \u201cthere is a RIGHT to X\u201d, ask which row of the square is doing the work. A claim needs a duty-bearer and a court; a privilege needs only the absence of claims; a power changes reality without any breach; an immunity blocks a power. Constitutional confusions are mostly row-confusions \u2014 calling a privilege a claim inflates the state\u2019s duties; calling an immunity a privilege understates the protection. The square is the trap\u2019s disarmer.',
    },
    {
      kind: 'para',
      text: 'The grammar pays because constitutional litigation lives in the rows. The free-speech case splits instantly: against the state\u2019s censor the speaker holds a CLAIM (the state bears a duty to abstain); against a private heckler she holds at most a PRIVILEGE (nobody\u2019s claim silences her, but nobody owes her a platform). The property case splits the same way and forecasts stop four: an owner\u2019s POWER to sell is one thing; an owner\u2019s IMMUNITY against arbitrary seizure is another; and when India re-housed property after 1978, it moved the owner\u2019s protection from the constitutional floor to a lower shelf \u2014 the Article 19(1)(f) census records that Hohfeldian migration.',
    },
    { kind: 'heading', text: 'The generations: from Locke to Vasak' },
    {
      kind: 'para',
      text: 'Where do rights come from? The tradition\u2019s two answers divide every syllabus that follows. The NATURAL answer says rights precede government: John Locke, in the Two Treatises of Government of 1689, argued that every person arrives holding three \u2014 life, liberty and estate \u2014 and that government\u2019s whole purpose is their protection. The CONVENTIONAL answer says rights are artefacts of legal systems: a right exists where an enactment, precedent or constitution creates it, and what enactment creates, enactment may amend. The practical test differs too: a natural right survives any statute\u2019s repeal \u2014 the repeal stands accused; a conventional right dies with its statute. The exam question \u201cis there a natural right to X?\u201d asks which side you stand on \u2014 and the honest essays argue the hinge, not the slogan.',
    },
    {
      kind: 'para',
      text: 'The natural reading ran the revolutions: the late eighteenth century\u2019s declarations on two continents wrote Locke\u2019s three into public law and made the state the rights\u2019 servant. The twentieth century then forced the tradition\u2019s greatest experiment. After a war prosecuted partly by a state that had stripped its minorities of every right by legal increments, the victors asked Locke\u2019s question at planetary scale: if rights precede governments, can the world\u2019s governments jointly declare the floor? The instrument they produced carried the most widely shared adoption vote in the United Nations\u2019 history \u2014 and its arithmetic is itself a lesson.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The UDHR census: Paris, 10 December 1948',
      text: 'The Universal Declaration of Human Rights was adopted in Paris on 10 December 1948 \u2014 the date the world marks as Human Rights Day. Its text carries 30 articles. The roll-call: of 58 UN members, 56 voted \u2014 48 in favour, 0 against, 8 abstentions. The eight abstentions tell the theory: the Soviet bloc held the Declaration too Western on the state\u2019s duties; Saudi Arabia objected on religious and cultural grounds; South Africa defended racial separation. Zero votes against, on a question of this depth, is the census\u2019s miracle; the abstentions are its honesty. The Declaration is not a treaty \u2014 the law-making was left to the two Covenants.',
    },
    {
      kind: 'para',
      text: 'The law-making took eighteen more years, and the Cold War split it in two. On 16 December 1966 the General Assembly adopted the two human rights Covenants together in resolution 2200A (XXI): civil and political rights in one, economic, social and cultural in the other \u2014 one floor, two instruments, because the blocs could not agree that one supervision should cover both halves. They entered into force separately: the ICESCR on 3 January 1976, the ICCPR eighty days later on 23 March 1976. The eighty-day gap is examinable arithmetic and a theory lesson \u2014 from 1976 the UDHR\u2019s moral floor had legal plumbing on both sides.',
    },
    {
      kind: 'para',
      text: 'The naming came last. Karel Vasak, writing in the UNESCO Courier in November 1977, organised the inheritance as THREE GENERATIONS on the French Revolution\u2019s trinity. The FIRST generation, libert\u00e9\u2019s, holds the civil-political rights \u2014 speech, conscience, due process, the vote \u2014 the state\u2019s duties of abstention. The SECOND, \u00e9galit\u00e9\u2019s, holds the economic-social-cultural rights \u2014 work, education, health, social security \u2014 the state\u2019s duties of provision. The THIRD, fraternit\u00e9\u2019s, holds the solidarity rights \u2014 development, a healthy environment, peace \u2014 claims whose duty-bearers are the community of states. Vasak\u2019s ladder is a teaching instrument, not a statute; its utility and its danger both become visible in the sorter below.',
    },
    {
      kind: 'figure',
      caption: 'The generations timeline. Locke\u2019s 1689 trinity opens the line; the UDHR follows at Paris, 10 December 1948, with 30 articles and its 48 \u2212 0 \u2212 8 vote among 56 of 58 members; both Covenants adopted together 16 December 1966; the ICESCR in force 3 January 1976 and the ICCPR 23 March 1976; Vasak names the three generations, UNESCO Courier, November 1977.',
      svg: pol2CFig3({ aria: 'A timeline from 1689 to 1977 with five badge stops: Locke\u2019s Two Treatises 1689, the UDHR adopted in Paris 10 December 1948 with 30 articles and a 48 to 0 to 8 vote among 56 of 58 members, both Covenants adopted 16 December 1966 by resolution 2200A, the ICESCR in force 3 January 1976 and the ICCPR 23 March 1976, and Vasak naming three generations in the UNESCO Courier November 1977.' }),
    },
    {
      kind: 'example',
      title: 'The generations sorter, worked',
      steps: [
        'Sol. Ten rights are given; the sorter asks one question per right \u2014 which generation\u2019s duty-shape does it carry?',
        'Bin GEN I (abstention): freedom of speech; the vote; due process; freedom from torture \u2014 4 rights.',
        'Bin GEN II (provision): the right to work; education; social security; the highest attainable standard of health \u2014 4 rights.',
        'Bin GEN III (solidarity): development; a healthy environment \u2014 2 rights.',
        'Now check the census: 4 + 4 + 2 = 10 rights in 3 bins, and each bin\u2019s duty-bearer differs \u2014 the state abstaining, the state providing, the community of states.',
        'Hence the sorter\u2019s verdict: the generation is read off the DUTY \u2014 Vasak\u2019s November 1977 naming survives every fresh sort.',
      ],
      answer: 'GEN I: speech, vote, due process, no torture; GEN II: work, education, social security, health; GEN III: development, environment \u2014 10 rights, 3 bins.',
    },
    {
      kind: 'para',
      text: 'The sorter\u2019s discipline is worth stating, because exam answers abuse it. A generation is a DUTY-SHAPE, not a decade: the first generation is old only in the sense that abstention-duties were enforced first; nothing expires when the next is named, and the third generation\u2019s claims are not luxuries awaiting the first two\u2019s completion \u2014 the floors are concurrent. Read the generations as a LADDER of enforcement styles \u2014 abstain, provide, share \u2014 never as an expiry schedule. And when a government praises one generation to dodge another \u2014 bread today, ballots someday \u2014 the ladder is being used as an excuse, exactly what Vasak\u2019s trinity was not built for.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'proclaimed \u2014 the UDHR adopted in Paris, 10 December 1948: 30 articles, 48\u22120\u22128 among 56 of 58 members voting',
        'enacted \u2014 both Covenants adopted together, 16 December 1966, General Assembly resolution 2200A (XXI)',
        'plumbed \u2014 the ICESCR enters into force 3 January 1976, the floor\u2019s provision half supervised',
        'policed \u2014 the ICCPR enters into force 23 March 1976, eighty days behind, the abstention half supervised',
        'named \u2014 Vasak reads the whole inheritance as three generations, UNESCO Courier, November 1977',
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'right', def: 'A claim held by a right-holder against a duty-bearer and secured by rules the state enforces; a relation, not a possession. The ledger\u2019s census: 1 claim, 3 duty-bearers, 3 duty-kinds.' },
        { term: 'correlativity', def: 'The pairing that makes rights and duties two doors into one relation: wherever a right exists a duty exists, and a demand nobody must answer is a hope, not a right. Duties without claimants \u2014 charity \u2014 are imperfect obligations.' },
        { term: 'jural relations', def: 'Hohfeld\u2019s eight relations of the 1913 Yale Law Journal paper, in four correlative pairs: claim/duty, privilege/no-right, power/liability, immunity/disability \u2014 with claim/privilege and power/immunity as opposites. The grammar every rights-argument assumes.' },
        { term: 'natural right', def: 'A right held prior to and against government: Locke\u2019s 1689 trinity of life, liberty and estate, whose protection is the state\u2019s whole purpose. Survives any statute\u2019s repeal; the repeal stands accused instead.' },
        { term: 'conventional right', def: 'A right created by enactment, precedent or constitution, binding within the system that made it and amendable by the same. Origin and repeal are both legal events \u2014 the reason written charters remain revisable.' },
        { term: 'the three generations', def: 'Vasak\u2019s 1977 ladder on the French trinity: GEN I civil-political (libert\u00e9), GEN II economic-social-cultural (\u00e9galit\u00e9), GEN III solidarity (fraternit\u00e9). A duty-shape ladder \u2014 abstain, provide, share \u2014 not an expiry schedule.' },
        { term: 'the UDHR', def: 'The Universal Declaration of Human Rights, adopted in Paris on 10 December 1948: 30 articles, carried by 48 votes to 0 against with 8 abstentions among 56 of 58 members voting. Declaration, not treaty \u2014 the Covenants carry the law.' },
        { term: 'writ', def: 'A court\u2019s written command enforcing rights; India\u2019s Article 32 arms exactly five \u2014 habeas corpus, mandamus, prohibition, certiorari, quo warranto \u2014 making the enforcement article itself a fundamental right.' },
      ],
    },
    { kind: 'heading', text: 'The Indian census: six freedoms, eight grounds, five writs' },
    {
      kind: 'para',
      text: 'India\u2019s Constitution turns the grammar into a census, and the census begins with Part III\u2019s extent: Fundamental Rights run from Article 12 to Article 35 \u2014 twenty-four articles. Article 12 defines the accused \u2014 the \u201cState\u201d against whom the rights run: government and Parliament, state legislatures and governments, local authorities, and the \u201cother authorities\u201d courts have mapped article by article. Article 13 is the enforcement hook: any law inconsistent with Part III is void to the extent of the inconsistency \u2014 judicial review written into the rights\u2019 own chapter. The remaining articles distribute the floor \u2014 equality first, then the freedoms with Article 19 at their head, then life, religion, culture, and the remedies article that arms the lot. Hold the 24 in mind; every count that follows lives inside it.',
    },
    {
      kind: 'para',
      text: 'Article 19 is the census\u2019s most examined article, and its anatomy teaches by subtraction. Clause (1) originally carried SEVEN freedoms, lettered (a) through (g); today it carries SIX, because clause (f) \u2014 the freedom to acquire, hold and dispose of property \u2014 was deleted by the Forty-fourth Amendment in 1978, and property was re-housed as Article 300A: protected against deprivation save by authority of law, but no longer a fundamental right. The surviving six: (a) speech and expression; (b) to assemble peaceably and without arms; (c) to form associations and unions; (d) to move freely throughout the territory of India; (e) to reside and settle in any part of India; (g) to practise any profession, or to carry on any occupation, trade or business. Six freedoms, one hollow seventh panel where (f) stood \u2014 a Hohfeldian migration from immunity to statutory protection.',
    },
    {
      kind: 'figure',
      caption: 'Article 19\u2019s anatomy. Six panels carry the surviving freedoms of clause (1) \u2014 speech, assembly, association, movement, residence, profession \u2014 while a hollow seventh marks clause (f), deleted by the Forty-fourth Amendment 1978 and re-housed as Article 300A. Beneath, the chip wall carries Article 19(2)\u2019s exactly eight grounds, the only ones that can curb the speech freedom.',
      svg: pol2CFig4({ aria: 'Seven panels: the six freedoms of Article 19(1) \u2014 speech and expression, assembly peaceably without arms, associations and unions, movement through India, residence anywhere in India, profession trade business \u2014 plus a hollow dashed panel for clause (f), property, deleted by the 44th Amendment 1978, now Article 300A; below, eight numbered chips carry the grounds of Article 19(2): security of the State, friendly relations with foreign States, public order, decency or morality, contempt of court, defamation, incitement to an offence, sovereignty and integrity of India.' }),
    },
    {
      kind: 'table',
      caption: 'The Article 19(2) grounds census: the exactly eight grounds that may curb the speech freedom \u2014 no ninth exists, and the closedness is the armour.',
      head: ['ground', 'the ground as the Constitution names it', 'what it guards against'],
      rows: [
        ['1', 'security of the State', 'speech that attacks the state\u2019s own security \u2014 the gravest ground'],
        ['2', 'friendly relations with foreign States', 'speech that jeopardises relations with other states'],
        ['3', 'public order', 'speech whose tendency is to disorder beyond one listener\u2019s tranquillity'],
        ['4', 'decency or morality', 'the shared floor of public standards, read narrowly by the courts'],
        ['5', 'contempt of court', 'speech that undermines the administration of justice'],
        ['6', 'defamation', 'speech that strips another\u2019s reputation without justification'],
        ['7', 'incitement to an offence', 'speech that crosses from advocacy to instigation of crime'],
        ['8', 'sovereignty and integrity of India', 'speech advocating secession or cession of territory \u2014 added in 1963'],
      ],
    },
    {
      kind: 'para',
      text: 'The grounds\u2019 discipline is the point of the census. Article 19(2) names EXACTLY eight grounds \u2014 the list is closed, so a legislature cannot add a ninth by ingenuity, nor a court. Two disciplines ride on the closed list. Each ground is read NARROWLY: a restriction must reasonably relate to the ground\u2019s object \u2014 public order does not swallow mere annoyance, nor decency the merely unconventional \u2014 and the burden of justification sits on the state. And the six freedoms are not all curbed by the same clause: 19(2) curbs only clause (a), while assembly, association, movement, residence and profession carry their own reason-limits in clauses (3) through (5). The examiner\u2019s trap offers a ninth ground \u2014 convenience, abstract national interest \u2014 and the answer is the closedness: eight, and only eight.',
    },
    {
      kind: 'para',
      text: 'Rights without remedies are recitals, and Part III\u2019s remedy article is itself a right. Article 32 empowers the Supreme Court to issue for the enforcement of fundamental rights \u201cappropriate proceedings\u201d, and the enumeration stands: EXACTLY five writs \u2014 habeas corpus, mandamus, prohibition, certiorari and quo warranto \u2014 with Parliament free to empower other courts too, as it has for the High Courts under Article 226, whose writ jurisdiction is wider. Defending the article in the Constituent Assembly on 9 December 1948, Ambedkar gave the enumeration its famous price: if asked to name the most important article, he would name Article 32 \u2014 the very soul of the Constitution and its very heart. The five writs are the heart\u2019s five chambers, and each asks a different question.',
    },
    {
      kind: 'example',
      title: 'The writ-selection census, worked',
      steps: [
        'Sol. Five situations are given; the census asks one question per situation \u2014 which chamber of Article 32 answers it?',
        'Situation one, the detainee not produced before a magistrate within the day: the remedy is PRODUCTION \u2014 habeas corpus, the body brought before the court.',
        'Situation two, the authority refusing a duty the statute commands: the remedy is COMMAND \u2014 mandamus, we order the duty done.',
        'Situation three, the lower court hearing beyond its powers while the case is still pending: the remedy is STOPPAGE \u2014 prohibition, the hearing arrested before completion.',
        'Situation four, the completed tribunal order shown to rest on jurisdictional error: the remedy is QUASHING \u2014 certiorari, the order called up and struck down.',
        'Situation five, the occupant of public office without legal title: the remedy is CHALLENGE \u2014 quo warranto, by what warrant do you hold the office?',
        'Hence the census: five situations, five writs \u2014 and Ambedkar\u2019s 9 December 1948 verdict stands.',
      ],
      answer: 'habeas corpus; mandamus; prohibition; certiorari; quo warranto \u2014 the exactly five writs of Article 32.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the Indian census questions',
      text: 'UPSC GS-II and Prelims run this census relentlessly: Part III\u2019s 24 articles; the six freedoms with the (f)-deletion story \u2014 44th Amendment 1978, Article 300A; the exactly eight grounds of 19(2); the exactly five writs of 32, with Ambedkar\u2019s 9 December 1948 \u201cheart and soul\u201d line as the quotation question. CUET asks the writ-matching one-liners \u2014 produce, command, stop, quash, challenge. UGC-NET adds the structure: Article 12\u2019s definition of the State, Article 13\u2019s voiding hook, and Article 32 (Supreme Court, itself a fundamental right) against Article 226 (High Courts, wider but discretionary). Answer with the closed lists \u2014 the examiners reward the census, not the sentiment.',
    },
    { kind: 'heading', text: 'Citizenship: the polis, the five modes, the three traditions' },
    {
      kind: 'para',
      text: 'Every right needs a holder, and the Constitution\u2019s chapters answer who holds them: CITIZENSHIP. Aristotle, in Book III of the Politics, gave the tradition its oldest definition, and it is a definition by ACTIVITY, not paperwork: the citizen is one who shares in judging and in office \u2014 the two activities of the polis\u2019s deciding. Residence is not enough, descent is not enough; the citizen is the participant in the city\u2019s deciding. The modern state democratised the definition by shifting it from participation to STATUS: citizenship becomes a legal membership with entry rules, and the rights follow the status. Keep Aristotle\u2019s criterion as the standard of the fully-grown citizen, because Marshall\u2019s staircase below is the modern state\u2019s climb from status toward participation.',
    },
    {
      kind: 'para',
      text: 'India\u2019s entry rules fill Part II, Articles 5 through 11 \u2014 seven articles, drafted at the moment partition made every membership question explosive. Article 11 left the detail to parliament\u2019s statute, and the statute\u2019s five ACQUISITION MODES are the census: citizenship by BIRTH, by DESCENT, by REGISTRATION, by NATURALISATION, and by INCORPORATION OF TERRITORY. Behind the first two sits the tradition\u2019s oldest divide: JUS SOLI \u2014 soil law, citizenship by birth within the territory \u2014 and JUS SANGUINIS \u2014 blood law, citizenship by descent from a citizen parent. India began the Republic close to pure jus soli and has drifted deliberately toward the descent-and-naturalisation end; the five modes are the pegs on which that drift hangs, and the sorter below runs five fresh claims onto them.',
    },
    {
      kind: 'table',
      caption: 'The five acquisition modes of Indian citizenship, with the claim each answers and the jus-family each belongs to.',
      head: ['mode', 'the claim it answers', 'the family'],
      rows: [
        ['birth', 'born within India\u2019s territory on the statutory date \u2014 the soil confers the status', 'jus soli'],
        ['descent', 'born abroad to a citizen parent \u2014 the bloodline carries the status, with registration-of-birth terms', 'jus sanguinis'],
        ['registration', 'a long-resident person of Indian connection applies and is registered \u2014 membership by documented kinship', 'statutory middle'],
        ['naturalisation', 'a foreigner qualifies after the statutory residence period and takes citizenship by application \u2014 membership earned', 'earned status'],
        ['incorporation of territory', 'a territory merges into India and its people become citizens by the incorporation\u2019s terms', 'collective event'],
      ],
    },
    {
      kind: 'para',
      text: 'What does the status contain once acquired? T. H. Marshall\u2019s Citizenship and Social Class of 1950 answered with the century-mapping every syllabus quotes: citizenship\u2019s elements matured in three centuries. The CIVIL element \u2014 contract, property, belief, the courts\u2019 equal justice \u2014 was the eighteenth century\u2019s achievement, built by the courts. The POLITICAL element \u2014 the vote and the right to office \u2014 was the nineteenth century\u2019s, built by parliament and the widening franchise. The SOCIAL element \u2014 welfare, education, health, the shared minimum \u2014 was the twentieth century\u2019s, built by the welfare state. Marshall\u2019s staircase is a claim about ORDER (each element rode on the last) and a claim about DIRECTION (the status thickens toward the social) \u2014 and both are examinable.',
    },
    {
      kind: 'figure',
      caption: 'Marshall\u2019s three-step staircase. The civil step \u2014 courts, contract, property, belief \u2014 rises in the eighteenth century; the political step \u2014 parliament, the vote, office \u2014 in the nineteenth; the social step \u2014 welfare, education, health, the shared minimum \u2014 in the twentieth. Each step was built on the last \u2014 the climb from status toward participation.',
      svg: pol2CFig5({ aria: 'A three-step staircase: the civil element of the 18th century with courts, contract, property and belief; the political element of the 19th century with parliament, the vote and office; the social element of the 20th century with welfare, education, health and the shared minimum; arrows climb from step to step; footnote: each element built on the last.' }),
    },
    {
      kind: 'para',
      text: 'The status also has an outer edge, and the edge is where headlines live \u2014 name the instruments honestly. The diaspora\u2019s millions hold passports of other states while keeping the ties, and India\u2019s answer has been a ladder of statuses short of citizenship. The OVERSEAS CITIZEN OF INDIA scheme, launched in 2005, grants a foreign national of Indian origin a life-long visa-like card \u2014 residence and economic rights without the vote or office: an OCI is not a citizen. The 2015 merger folded the older PIO card into the OCI scheme. And the Citizenship Amendment Act, assented on 12 December 2019, offered an accelerated naturalisation path to six named persecuted minorities from three named neighbours \u2014 defended as humanitarian, challenged as reading religion into the acquisition rules; the debate is live, the courts hold the docket, and an exam answer should say exactly that and no more.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The diaspora census: OCI 2005, PIO merger 2015, CAA 12 December 2019',
      text: 'Three instruments mark citizenship\u2019s outer edge. 2005: the OCI scheme \u2014 a life-long visa-like status for foreign nationals of Indian origin, without vote or office. 2015: the PIO card merges into OCI \u2014 one card, one scheme. 12 December 2019: the CAA\u2019s assent \u2014 an accelerated path for six named persecuted minorities from three named neighbours, defended as rescue, challenged as religious selection. The honest line: the first two are settled diaspora administration; the third is a live constitutional debate before the courts \u2014 name the date, the mechanism and the live-ness in one breath.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: citizenship questions',
      text: 'UPSC Prelims asks Part II\u2019s census cold: Articles 5\u201311 = 7 articles; the five acquisition modes in order; the jus soli/jus sanguinis pair; OCI\u2019s 2005 launch and its no-vote status; the PIO merger year 2015; the CAA\u2019s assent date 12 December 2019. GS-II asks the modes\u2019 drift narrative and the OCI/PIO/CAA ladder of statuses. UGC-NET adds theory: Aristotle\u2019s Politics III two-activity definition; Marshall\u2019s 1950 three elements mapped to three centuries; and the essay favourite \u2014 \u201ccitizenship is a status becoming a practice\u201d \u2014 answered with Marshall\u2019s staircase against Aristotle\u2019s criterion.',
    },
    {
      kind: 'para',
      text: 'The five stops now close into one architecture. The right is the citizen\u2019s claim: the relation and the grammar give the claim its parts, the generations give it their international floor, the Indian census gives the citizen the counts and the writs, citizenship gives the claimant her legal identity. Read backwards, citizenship is rights\u2019 filing system \u2014 five modes admitting the holders, twenty-four articles listing the holdings, five writs enforcing them, three generations sorting the duties they bind. Read forwards, rights are citizenship\u2019s substance: a status without claims is a passport without countries. The census is the argument\u2019s skeleton; the citizen is its flesh.',
    },
    {
      kind: 'quiz',
      title: 'Rights and Citizenship \u2014 five questions',
      items: [
        {
          q: 'Hohfeld\u2019s correlative of a claim is \u2014',
          options: [
            'a privilege',
            'a duty',
            'a power',
            'an immunity',
            'a liability',
          ],
          answer: 1,
          explain: 'Correlatives run claim\u2194duty: the claim IS the duty-bearer\u2019s obligation. A privilege (0) is a claim\u2019s OPPOSITE, not its correlative; power (2) correlates with liability (4); immunity (3) with disability.',
        },
        {
          q: 'The adoption census of the Universal Declaration of Human Rights reads \u2014',
          options: [
            '48 for, 2 against, 6 abstentions among 56 voting',
            '50 for, 0 against, 6 abstentions among 56 voting',
            '40 for, 0 against, 8 abstentions among 48 voting',
            '48 for, 0 against, 8 abstentions among 56 of 58 members voting',
            '56 for, 0 against, 2 abstentions among all 58 members',
          ],
          answer: 3,
          explain: 'Paris, 10 December 1948: 48 for \u2212 0 against \u2212 8 abstentions = 56 voting, out of 58 members, with two members not voting. Options 0\u20132 garble the arithmetic (the vote was unanimous FOR among the non-abstaining); option 4 forgets the abstentions and the two silent members.',
        },
        {
          q: 'Clause (f) of Article 19(1), the property freedom, was deleted by \u2014',
          options: [
            'the 42nd Amendment, 1976',
            'the 44th Amendment, 1978, property surviving as Article 300A',
            'the 24th Amendment, 1971',
            'the 52nd Amendment, 1985',
            'the 61st Amendment, 1989',
          ],
          answer: 1,
          explain: 'The 44th Amendment of 1978 deleted clause (f) and re-housed property as Article 300A \u2014 protected by law, but no longer fundamental. The 42nd (0) was the Emergency-era amendment of 1976; the 24th (2) settled Parliament\u2019s amending power; the 52nd (3) added the anti-defection schedule; the 61st (4) lowered the voting age to 18.',
        },
        {
          q: 'Which list names exactly the five writs Article 32 empowers the Supreme Court to issue?',
          options: [
            'habeas corpus, mandamus, prohibition, certiorari, quo warranto',
            'habeas corpus, mandamus, injunction, certiorari, execution',
            'habeas corpus, mandamus, prohibition, declaration, quo warranto',
            'mandamus, injunction, prohibition, certiorari, attachment',
            'habeas corpus, mandamus, prohibition, certiorari, restitution',
          ],
          answer: 0,
          explain: 'Article 32\u2019s five are habeas corpus (produce the body), mandamus (do the duty), prohibition (stop the hearing), certiorari (quash the order) and quo warranto (show your title). Injunction, declaration, execution, attachment and restitution (options 1\u20134) are civil remedies, not the five writs of the constitutional census.',
        },
        {
          q: 'In Marshall\u2019s Citizenship and Social Class (1950), the three elements matured in the order \u2014',
          options: [
            'political 19th, social 20th, civil 18th',
            'social 18th, political 19th, civil 20th',
            'political 18th, social 19th, civil 20th',
            'civil 20th, political 19th, social 18th',
            'civil 18th, political 19th, social 20th',
          ],
          answer: 4,
          explain: 'Marshall\u2019s mapping runs civil to the eighteenth century (courts, contract, property, belief), political to the nineteenth (the vote, office, parliament) and social to the twentieth (welfare, education, health). Every rival scrambles the pairs; the staircase climbs civil \u2192 political \u2192 social.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Rights and Citizenship \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define a right on the relational reading, naming the two roles the relation assigns and the machinery that secures the claim.',
              solution: [
                'Sol. The definition is relational, so the roles come first.',
                'A right is a claim held by a RIGHT-HOLDER against a DUTY-BEARER, secured by rules the state enforces.',
                'Now check the pairing: claim and duty are one relation seen from two doors \u2014 correlativity.',
                'Hence the test: name the claim, who must answer it, and the rule that makes the answer enforceable.',
              ],
              answer: 'A claim by a right-holder against a duty-bearer, secured by state-enforced rules; correlativity pairs claim with duty.',
            },
            {
              q: 'Write Hohfeld\u2019s four correlative pairs from memory and mark which pair the everyday word \u201cright\u201d usually names.',
              solution: [
                'Sol. The grammar has four rows; the census is 8 relations in 4 pairs.',
                'Row one: claim/duty \u2014 the student\u2019s claim to the seat and the librarian\u2019s duty to hold it.',
                'Row two: privilege/no-right \u2014 picnicking on the lawn against nobody\u2019s claim to stop me.',
                'Row three: power/liability \u2014 the librarian\u2019s revocation lever against the booked student\u2019s exposed seat.',
                'Row four: immunity/disability \u2014 the seat-holder\u2019s fenced reservation against the warden\u2019s missing lever.',
                'So the everyday \u201cright\u201d names row one \u2014 the exam\u2019s job is to catch it naming rows two to four.',
              ],
              answer: 'claim/duty; privilege/no-right; power/liability; immunity/disability \u2014 the loose word names claim/duty.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Complete Hohfeld\u2019s square for the librarian case: give each right-side relation its correlative and a one-line instance (claim, privilege, power, immunity on the student\u2019s side).',
              solution: [
                'Sol. The square completes row by row; the case supplies the instances.',
                'Claim \u2194 duty: the student\u2019s claim to the reserved seat is the librarian\u2019s duty to hold it.',
                'Privilege \u2194 no-right: the student may picnic on the lawn; nobody may demand desistance.',
                'Power \u2194 liability: the librarian may revoke a booking; the booked seat stands within the lever\u2019s reach.',
                'Immunity \u2194 disability: the reservation cannot be cancelled at whim; the warden lacks the evicting power.',
                'Hence the completed square: 4 correlative pairs, 8 relations, one case \u2014 the grammar exhausted.',
              ],
              answer: 'claim\u2194duty; privilege\u2194no-right; power\u2194liability; immunity\u2194disability \u2014 all eight placed on the librarian case.',
              figures: [
                {
                  caption: 'The completed Hohfeld square for the librarian case: four correlative pairs with one-line instances, the eight relations exhausting the grammar of one reserved seat.',
                  svg: pol2CSol2({ aria: 'A completed Hohfeld square for the librarian case: four rows pairing claim with duty, privilege with no-right, power with liability and immunity with disability, each with a one-line instance, footnoted by the eight relations exhausting the grammar of the seat.' }),
                },
              ],
            },
            {
              q: 'Recount the UDHR\u2019s adoption arithmetic and state what the zero and the eight each teach.',
              solution: [
                'Sol. Two additions, then two morals.',
                'Add the roll-call: 48 for + 0 against + 8 abstentions = 56 voting, out of 58 members \u2014 two did not vote.',
                'Now price the zero: no state voted against the floor \u2014 the consensus\u2019s miracle, Paris, 10 December 1948.',
                'So price the eight: the Soviet bloc, Saudi Arabia and South Africa abstained on visible objections \u2014 the consensus\u2019s honesty.',
                'Hence both at once: the floor was declared by all who voted; the quarrels were recorded as abstentions, not erased.',
              ],
              answer: '48 + 0 + 8 = 56 of 58 voting; the zero is the consensus, the eight its recorded quarrels.',
            },
            {
              q: 'On Hohfeld\u2019s OPPOSITE axis, state why claim and privilege exclude each other, and give the duty-side mirror of the exclusion.',
              solution: [
                'Sol. The opposite axis runs down the square; the exclusion is definitional.',
                'A claim is a demand that others act or forbear; a privilege is the freedom to act without any claim against it.',
                'Now the exclusion: where I hold a privilege, NO claim against my act exists \u2014 the two cannot both be true of the same act.',
                'The mirror: duty and no-right are opposites on the duty side \u2014 where a duty binds, the claim-freedom it answers is gone.',
                'Hence the two axes: correlatives across imply, opposites down exclude.',
              ],
              answer: 'Claim excludes privilege on the same act; duty excludes no-right \u2014 opposites run down the square.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Select the writ for each: (a) a detainee held beyond production before a magistrate; (b) a municipality refusing a statutory duty to clear the drains; (c) a pending trial before a judge lacking jurisdiction; (d) a completed order of a tribunal without jurisdiction; (e) a person exercising a public office without legal title.',
              solution: [
                'Sol. Article 32\u2019s five writs answer one question each; match question to situation.',
                '(a) habeas corpus \u2014 the body must be produced before the court.',
                '(b) mandamus \u2014 the duty is statutory, so the command orders the drains cleared.',
                '(c) prohibition \u2014 the defect is jurisdiction and the hearing is PENDING, so the writ arrests it now.',
                '(d) certiorari \u2014 the order is COMPLETE and jurisdictionally void, so the writ quashes it on review.',
                '(e) quo warranto \u2014 the office is held without title, so the writ demands the warrant.',
                'Hence the census: produce, command, stop, quash, challenge.',
              ],
              answer: '(a) habeas corpus; (b) mandamus; (c) prohibition; (d) certiorari; (e) quo warranto.',
              figures: [
                {
                  caption: 'The writ-selection map: five numbered situations on the left, their five writs on the right, with the command each writ carries listed beneath.',
                  svg: pol2CSol1({ aria: 'The writ-selection map: five numbered situations \u2014 the detainee, the refusing authority, the pending jurisdiction-free trial, the void completed order, the office without title \u2014 each arrowed to its writ: habeas corpus, mandamus, prohibition, certiorari, quo warranto.' }),
                },
              ],
            },
            {
              q: 'Sort into Vasak\u2019s three generations: freedom of the press; the right to primary education; the right to peace; the right against arbitrary arrest; the right to an adequate standard of living; the right to development.',
              solution: [
                'Sol. Sort by duty-shape \u2014 abstain, provide, share \u2014 not by the right\u2019s age.',
                'GEN I (abstain): freedom of the press; the right against arbitrary arrest \u2014 civil-political, duties of forbearance.',
                'GEN II (provide): primary education; an adequate standard of living \u2014 economic-social-cultural, duties of provision.',
                'GEN III (share): peace; development \u2014 solidarity claims on the community of states.',
                'So the census: 2 + 2 + 2 = 6 rights in 3 bins, cited to Vasak\u2019s November 1977.',
              ],
              answer: 'GEN I: press, no arbitrary arrest; GEN II: education, standard of living; GEN III: peace, development.',
            },
            {
              q: 'Enumerate Article 19(2)\u2019s grounds and explain why the list\u2019s closedness, not the grounds\u2019 content, is the freedom\u2019s real armour.',
              solution: [
                'Sol. Eight grounds first, then the closedness argument.',
                'The exactly eight: security of the State; friendly relations with foreign States; public order; decency or morality; contempt of court; defamation; incitement to an offence; sovereignty and integrity of India.',
                'Now the argument: the list is CLOSED \u2014 a legislature cannot add a ninth ground by statute, nor a court by invention.',
                'So every curb must squeeze into an existing ground, read narrowly; convenience and abstract \u201cnational interest\u201d never qualify.',
                'Hence the armour: the freedom\u2019s shield is arithmetic \u2014 eight, and only eight.',
              ],
              answer: 'Eight closed grounds; the shield is the list\u2019s closedness \u2014 no ninth ground exists.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Classify into the five acquisition modes: (a) a child born in Patna to two Indian citizens; (b) a child born in London to an Indian-citizen father; (c) a long-resident spouse of Indian connection applies and is registered; (d) a French graduate naturalises after the statutory residence period; (e) Pondicherry\u2019s residents when the territory merged with India.',
              solution: [
                'Sol. Five claims, five modes \u2014 match claim to peg.',
                '(a) birth \u2014 jus soli: the soil of Patna confers the status on the statutory terms.',
                '(b) descent \u2014 jus sanguinis: the citizen father\u2019s bloodline carries the status abroad.',
                '(c) registration \u2014 the documented-connection route: residence and kinship make the application registrable.',
                '(d) naturalisation \u2014 the earned route: residence period served, application granted.',
                '(e) incorporation of territory \u2014 the collective route: merger\u2019s terms make the residents citizens.',
                'Hence the census: soil, blood, kinship, earning, merger \u2014 Part II\u2019s five pegs in Articles 5\u201311 = 7 articles.',
              ],
              answer: '(a) birth; (b) descent; (c) registration; (d) naturalisation; (e) incorporation of territory.',
              figures: [
                {
                  caption: 'The modes sorter: five numbered claims into the five acquisition modes, with the jus soli / jus sanguinis split marked on the first two.',
                  svg: pol2CSol3({ aria: 'The modes sorter: five numbered claims \u2014 birth in Patna, birth in London, the registered migrant, the naturalised graduate, Pondicherry\u2019s merger \u2014 each arrowed to its acquisition mode from birth and descent to registration, naturalisation and incorporation of territory.' }),
                },
              ],
            },
            {
              q: 'Place Marshall\u2019s three elements with their institutions and centuries: contract enforced in courts; the widening franchise; the pension and the school-leaving age.',
              solution: [
                'Sol. Each element rides with its century and its builder.',
                'Contract enforced in courts \u2014 the CIVIL element, the eighteenth century, built by the courts.',
                'The widening franchise \u2014 the POLITICAL element, the nineteenth century, built by parliament.',
                'The pension and the school-leaving age \u2014 the SOCIAL element, the twentieth century, built by the welfare state.',
                'So the staircase: civil 18th \u2192 political 19th \u2192 social 20th \u2014 each step built on the last.',
                'Hence Marshall\u2019s double claim: the order is historical, the direction his wager.',
              ],
              answer: 'civil 18th (courts); political 19th (franchise); social 20th (welfare, schools).',
            },
            {
              q: 'State the two Covenants\u2019 adoption and entry-into-force dates, compute the gap between the entry dates, and say what the split into two instruments teaches.',
              solution: [
                'Sol. Four dates, one subtraction, one moral.',
                'Adopted together: 16 December 1966, General Assembly resolution 2200A (XXI).',
                'Entry into force: the ICESCR on 3 January 1976; the ICCPR on 23 March 1976.',
                'Now subtract: 3 January to 23 March 1976, a leap year, is a gap of 80 days.',
                'So the moral: one floor, two instruments \u2014 the Cold War split the supervision.',
                'Hence the exam pair: adopted together, in force apart.',
              ],
              answer: 'adopted 16 December 1966; ICESCR 3 January 1976; ICCPR 23 March 1976; gap = 80 days.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Essay: \u201cNatural rights need no charter; conventional rights need no nature.\u201d Defend both halves, then locate the hinge where each tradition must borrow from the other.',
              solution: [
                'Sol. Defend each half on its own ground, then expose the hinge.',
                'First half: a natural right \u2014 Locke\u2019s 1689 life, liberty, estate \u2014 claims validity prior to enactment; its charter only RECORDS it, so repeal stands accused rather than the right expiring.',
                'Second half: a conventional right exists exactly where enactment creates it; no appeal to nature is needed, and amendment is ordinary legality, not sacrilege.',
                'Now the hinge: the natural tradition needs enactment to make rights enforceable \u2014 conscience is not a court.',
                'The conventional tradition needs a natural floor to legitimise the enactments themselves \u2014 otherwise \u201clegal\u201d cannot mean \u201crightful\u201d, and legalised injustice loses its criticism.',
                'Hence the verdict: nature supplies the floor\u2019s legitimacy, charters supply the floor\u2019s plumbing \u2014 and the UDHR\u2019s 48\u22120\u22128 is the hinge made visible.',
              ],
              answer: 'Nature legitimises, charters enforce \u2014 each tradition borrows precisely what the other supplies.',
            },
            {
              q: 'Reconstruct the rights-duties dialectic and test it against the two edge cases: imperfect obligations (charity) and privileges (the lawn).',
              solution: [
                'Sol. State the thesis, then run the edges.',
                'The thesis: every right purchases someone\u2019s duty \u2014 correlativity \u2014 so a right without a duty-bearer is a wish without a bank.',
                'Edge one, charity: a duty of beneficence with NO determinable claimant \u2014 an imperfect obligation; conscience enforces, court does not.',
                'Now the lesson of edge one: duties do not always create rights; the dialectic binds right to duty, not duty to right.',
                'Edge two, the lawn: my privilege looks duty-free, yet its correlative is everyone\u2019s NO-RIGHT \u2014 so liberties have correlatives too, but the correlative is an absence.',
                'Hence the tested thesis: correlativity holds across the square \u2014 every right implies its row\u2019s correlative, presence or absence.',
              ],
              answer: 'Every right implies its correlative; charity shows duty without right, the lawn shows liberty with an absence-correlative.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Synthesis: what do the UDHR\u2019s 48\u22120\u22128 vote and Part III\u2019s 24-article census JOINTLY teach about the architecture of rights?',
              solution: [
                'Sol. Each census teaches alone, then jointly.',
                'The vote alone: a floor declared near-universally \u2014 48 for, 0 against, 8 abstentions among 56 of 58 \u2014 with the quarrels visible in the abstentions.',
                'The census alone: a floor can be ENUMERATED \u2014 24 articles, six freedoms, exactly eight grounds, exactly five writs \u2014 architecture, not rhetoric.',
                'Now jointly: rights\u2019 architecture is CONSENSUS plus COUNT \u2014 the moral floor agreed wide, the legal floor built in closed lists.',
                'So the teaching: declarations win legitimacy by near-unanimity; constitutions win enforceability by enumeration \u2014 a right needs both.',
                'Hence the joint verdict: 48\u22120\u22128 and Articles 12\u201335 are one lesson \u2014 rights are consensus made countable.',
              ],
              answer: 'Consensus plus count: near-unanimous declaration legitimises the floor, closed enumeration makes it enforceable.',
            },
            {
              q: 'Synthesis: prove the lesson\u2019s five stops are ONE architecture \u2014 relation, grammar, generations, census, citizenship \u2014 and name the single identity that binds them.',
              solution: [
                'Sol. The proof is presupposition: each stop presumes the previous.',
                'Stop one\u2019s relation presumes nothing \u2014 claim and duty-bearer are the atoms.',
                'Stop two\u2019s grammar presupposes stop one: the eight relations ARE the claim\u2019s possible shapes.',
                'Stop three\u2019s generations presuppose stop two: abstentions, provisions and solidarity are duty-shapes the grammar can already name.',
                'Stop four\u2019s census presupposes stop three: the 24 articles and five writs enumerate and enforce that floor.',
                'Stop five\u2019s citizenship presupposes stop four: five modes admit the holders whose claims the writs enforce.',
                'Hence the binding identity: THE CITIZEN IS THE RIGHT-HOLDER \u2014 one architecture, one holder, five stops, no gaps.',
              ],
              answer: 'Each stop presupposes the last; the citizen-right-holder identity binds all five.',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonPol2D: Lesson = {
  id: 'pol-secularism-nationalism',
  number: '2.4',
  title: 'Secularism and Nationalism',
  concepts: [
    'the wall versus principled distance',
    'the 1905 verbs of refusal: recognise, salary, subsidise',
    'Articles 25\u201328: the conscience census',
    'the daily plebiscite (Renan 1882)',
    'the imagined community and print-capitalism',
    'the congruence principle (Gellner 1983)',
    'the Volksgeist (Herder)',
    'the anti-colonial civic nation',
  ],
  objectives: [
    'Contrast strict-separation and principled-distance secularism on the four-scenario ledger',
    'Complete the Articles 25\u201328 census and the 42nd Amendment\u2019s Preamble insertion',
    'Run Renan\u2019s daily-plebiscite test and Anderson\u2019s imagined-community census on fresh material',
    'Place Herder, Gellner, Anderson and Smith in nationalism\u2019s-theory register',
    'Recount the INC founding census and argue the anti-colonial civic nation against Tagore\u2019s critique',
  ],
  prerequisites: ['pol-authority-and-legitimacy', 'pol-state-and-sovereignty'],
  sources: ['us-first-amendment', 'france-laicite', 'bhargava-principled-distance', 'india-constitution', 'renan-1882', 'gellner-1983', 'anderson-1983', 'herder-volksgeist', 'tagore-1917'],
  blocks: [
    { kind: 'heading', text: 'Two words with two arguments' },
    {
      kind: 'para',
      text: 'Two words organise the last mile of this chapter — SECULARISM and NATIONALISM — and an honest opening refuses to treat them as separate syllabuses. Secularism asks how a STATE should stand to RELIGION. Nationalism asks how a PEOPLE should stand to ITSELF. Different questions, yes — but they share one engine underneath: what holds a polity together when it does not share a faith and does not share a blood? Every constitution that has ever governed a large, divided population is an answer to that question. The answers divide into two families. One family says the glue is a WALL: keep the state and religion apart, and let the nations that want their own state have one. The other family says the glue is a PRACTICE: an equal-distance discipline the state performs daily, and a membership the people renew daily. This lesson walks both families — the wall and the ruler first, the Volksgeist and the daily plebiscite second — and then prices the version of the answer that India\u2019s freedom movement wrote and India\u2019s Constitution keeps.',
    },
    {
      kind: 'para',
      text: 'The two words also share a habit of deceiving examination candidates, and the deception has the same shape in both debates. Candidates learn ONE model and project it everywhere: they write \u201csecularism means the state has no religion\u201d as if a French wall were the only secularism on offer, or \u201ca nation is a people with a common ancestry\u201d as if Herder\u2019s romantic reading were the only nation on offer. Both shortcuts collapse the moment the evidence is varied — a school lunch in Bombay, a temple grant in Tamil Nadu, a procession in Lucknow, a morning paper anywhere. The discipline this lesson teaches is the habit of testing each model against a LEDGER of fresh cases rather than reciting its slogan. By the end you should be able to run any religious-state contact through four scenarios and two models, and any population through one plebiscite test and one imagined-community census — eight verdict cells, one shared ritual, six daily renewals.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One question, two debates',
      text: 'Secularism and nationalism are the same question wearing two coats: WHAT GLUES A POLITY WITHOUT A SHARED FAITH OR A SHARED BLOOD? The state-religion debate answers with a distance rule (a wall, or a context-sensitive equal distance). The people-nation debate answers with a glue theory (blood, memory, will, industry, print). Every answer in this lesson is a glue answer — judge it by what it does to the citizen who does not fit.',
    },
    {
      kind: 'para',
      text: 'A word on method before the wall. Both debates are fought with THOUGHT EXPERIMENTS and LEDGERS, not with slogans, and the examiner\u2019s case-study questions are built exactly that way: a fact pattern — a grant, a lunch, a procession, a paper — and two rival readings of it. So this lesson builds its own instruments and reuses them everywhere: a four-scenario ledger for the secularism debate (a school lunch, a temple grant, a procession, a personal-law reform, each run against two models), a morning-paper census for the imagined community (ten stories, eight unknown, one shared ritual), and a six-row plebiscite ledger for Renan\u2019s daily test (tax, ballot, language, road, anthem, law). The instruments are ours; the theories they price are the discipline\u2019s. The wall-and-ruler panel below is the first instrument\u2019s map.',
    },
    { kind: 'heading', text: 'The wall: strict separation' },
    {
      kind: 'para',
      text: 'The strict-separation model begins in the United States, and it begins in a sentence. The First Amendment — ratified with the Bill of Rights on 15 December 1791 — opens its religion clause with the sixteen most-examined words in constitutional history: \u201cCongress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.\u201d Two prohibitions in one breath. The first — the establishment clause — forbids the state to erect, endorse or finance a religion. The second — the free-exercise clause — forbids the state to obstruct anyone\u2019s worship. Read together they draw a line with a clean geometry: the state keeps its hands off religion, and religion keeps its hands off the state. The wall is mutual. Nothing crosses it in either direction — no tax to a church, no doctrine into a classroom, no test for any office.',
    },
    {
      kind: 'para',
      text: 'Notice what the wall does NOT say, because the omission is where most marks are lost. The clause does not say the state must be hostile to religion; it says the state must make no law establishing one — hostility is a stance, and the wall\u2019s grammar is not hostility but EXCLUSION. Nor does the clause nationalise the principle in one blow: the sixteen words bind CONGRESS (and, through later doctrine, the states), and the American wall has always been a court-built structure — its height measured case by case, its bricks (school prayers, displays, vouchers) argued for two centuries. But the geometry never changes, and it is the geometry the examiner wants: state and religion occupy SEPARATE jurisdictions, contact between them is presumptively suspect, and the same hand that may not fund a church may not ban a synagogue.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Strict separation (the wall)',
      text: 'The secular state as MUTUAL EXCLUSION: the state neither establishes nor finances any religion, and no religion governs the state. Thus, $\\text{state} \\cap \\text{religion} = \\varnothing$ — the two jurisdictions do not intersect, and the intersection is the only thing forbidden. The model\u2019s one verdict rule: any state\u2013religion contact is presumptively unconstitutional, whoever benefits and whatever the context. Its price: identical treatment of unequal situations, because the wall cannot see context.',
    },
    {
      kind: 'example',
      title: 'The 16-word clause, dissected',
      steps: [
        'Sol. Quote, count, split — the three moves an examiner pays for.',
        'Quote in full: \u201cCongress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.\u201d',
        'Now count: 16 words — Congress, shall, make, no, law, respecting, an, establishment, of, religion, or, prohibiting, the, free, exercise, thereof.',
        'So the sentence carries TWO prohibitions: no establishment (the state may not found, fund or favour a religion) and no obstruction of free exercise (the state may not block worship).',
        'Hence the geometry: a mutual wall — the same sixteen words that defund the church also protect the synagogue; the date to pin is 15 December 1791.',
      ],
      answer: '16 words; two prohibitions (no establishment, free exercise); ratified 15 December 1791 — a mutual wall.',
    },
    {
      kind: 'para',
      text: 'France built the second wall, out of a different crisis and into a different architecture. The law of 9 December 1905 — the separation law that defines la\u00efcit\u00e9 — reaches past Congress to the Republic itself, and its Article 2 declines the establishment question with three verbs of refusal: the Republic neither recognises, nor salaries, nor subsidises any cult. Each verb kills a whole pre-1905 institution. Not to RECOGNISE dissolves the officially acknowledged cults of the concordat era; not to SALARIE ends the state payroll on which clergy had stood; not to SUBSIDISE ends the public money that had kept cathedrals roofed. One sentence, three verbs, an entire settlement unwound — which is why French schoolchildren memorise Article 2 the way Indian students memorise the Preamble.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'La\u00efcit\u00e9: 1905, then 2004',
      text: 'France\u2019s la\u00efcit\u00e9 has two dates. The law of 9 December 1905 separates: freedom of conscience guaranteed, free exercise organised — and Article 2\u2019s three verbs (neither recognises, nor salaries, nor subsidises any cult) ending the concordat settlement. The law of 15 March 2004 extends the wall into the classroom: conspicuous religious symbols barred from state schools, in force from September 2004. Nearly a century apart, one doctrine: the public sphere belongs to the Republic alone.',
    },
    {
      kind: 'para',
      text: 'The 2004 law shows the wall moving, and the movement teaches the model\u2019s deepest habit. Where the American wall guards the state from CHURCH, the French wall guards the REPUBLIC from DISPLAY: a pupil\u2019s headscarf, a large cross, a kippah — conspicuous religious symbols — leave the state school because the school is the Republic\u2019s temple, and the Republic displays nothing, not even a pupil\u2019s faith. Enacted on 15 March 2004 and in force from September 2004, the law completed the turn: the wall no longer merely separates jurisdictions; it sweeps the public square of religious signage. That is the strict-separation ledger\u2019s signature — ONE verdict, applied every case, in both directions: no exception for popularity, no exception for a fast day, no exception for a century-old festival. Both walls are honest about this; the ledger example at the end of the next section shows exactly what the honesty costs.',
    },
    {
      kind: 'figure',
      caption: 'Two models of the secular state side by side. On the left, the wall: a mutual-exclusion barrier between THE STATE and RELIGION, funding and teaching both forbidden. On the right, the ruler: the state disc held at an equal distance from every religion, the intervention verdicts — intervene, aid, refrain — varying case by case. The ledger beneath runs the four scenarios against both models.',
      svg: pol2DFig1({ aria: 'Two panels. Left, the wall: THE STATE and RELIGION boxes separated by a red brick wall with pills reading fund no and teach no. Right, principled distance: a STATE disc with three equal dashed spokes to R1, R2, R3, pills reading intervene and equal aid, and the note d1 = d2 = d3 judged context by context. Verdict pills beneath: the wall one hand every case; the ruler equal distance case by case.' }),
    },
    { kind: 'heading', text: 'Principled distance: the Indian model' },
    {
      kind: 'para',
      text: 'The Indian Constitution refuses the wall\u2019s geometry, and Rajeev Bhargava gave the refusal its name of art: PRINCIPLED DISTANCE. The idea is not a lukewarm wall and not a polite merger — it is a different discipline altogether. The state keeps an equal distance from EVERY religion, but what that distance MEANS is judged context by context. Sometimes the principled distance is a refusal: no compelled taxes for promoting a religion, no religious instruction where the state pays every rupee. Sometimes it is an engagement: the state running Hindu temples\u2019 administration, subsidising Muslim pilgrimage travel, regulating religious institutions\u2019 finances in the public interest. The wall calls both engagements betrayals; principled distance calls them the point. What the state must never do is what the wall\u2019s twin dangers are — merge with one faith (distance zero for the majority) or turn on all faiths (hostility as policy). Equal distance is the principle; context sets the direction.',
    },
    {
      kind: 'para',
      text: 'The arithmetic shows why this is a genuinely different machine and not a compromise. A state can intervene in religion or refrain, for the majority\u2019s institutions or for the minorities\u2019 — two choices, twice: four intervention patterns in all. The wall can live with only TWO of the four: intervene in both (hostility, if it must) or refrain from both (the clean wall). It has no vocabulary for the other two — intervene for the minority while refraining from the majority\u2019s affairs, or the reverse — because its one rule cannot see WHO is being touched. Principled distance speaks all four fluently, and the choice among them is what the principle governs: interventions must be justifiable to every religion\u2019s adherents on public reasons, or they are not principled, only partisan. That is the model\u2019s whole machinery: a value (equal respect), a discipline (context-sensitive distance), and a public-reasons test on every intervention.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Principled distance (Bhargava)',
      text: 'The secular state keeps an EQUAL DISTANCE from every religion, the distance judged CONTEXT BY CONTEXT: sometimes non-intervention, sometimes principled intervention. Thus, $d_{\\text{state}}(R_1) = d_{\\text{state}}(R_2)$ for every religion $R_i$ — the distances equal, the MEANINGS free. The wall forbids contact; the ruler prices contact. An intervention passes only if its reasons are public — reasons every religion\u2019s adherents could accept.',
    },
    {
      kind: 'para',
      text: 'The Constitution turns this discipline into the four-article census that every examination expects. Article 25 opens the interior: all persons equally entitled to FREEDOM OF CONSCIENCE and the right freely to PROFESS, PRACTISE and PROPAGATE religion — subject, from the first line, to public order, morality and health, and to the other fundamental rights. Article 26 hands the exterior to the denominations: every religious denomination may manage its own affairs in matters of religion, establish and maintain institutions for religious and charitable purposes, and own and administer property acquired by law. Liberty inside, management outside — and both articles bind the state\u2019s hands while leaving the state\u2019s reforming eyes open, which is exactly the principled-distance blend.',
    },
    {
      kind: 'para',
      text: 'Articles 27 and 28 carry the money and the classroom. Article 27 is the coin line: no person shall be COMPELLED to pay any taxes, the proceeds of which are specifically appropriated in payment of expenses for the promotion or maintenance of any particular religion — the wall\u2019s no-subsidy rule, written as a personal freedom rather than a state prohibition, which is precisely how a principled-distance constitution prefers its walls. Article 28 is the instruction line, and it is a THREE-PART rule keyed to funding: in institutions wholly maintained out of state funds, religious instruction is prohibited outright; in state-aided institutions, nobody attending shall be required to take part in religious instruction or worship without consent; and in any institution recognised by the state or receiving aid, a child under fourteen may not be made to attend religious instruction without the guardian\u2019s consent. Funding sets the tier; consent sets the rest. Alongside ride Articles 29 and 30 — the minorities\u2019 cultural and educational rights — with Article 30(2) adding the state\u2019s own discipline: aid to educational institutions must not discriminate on religion alone.',
    },
    {
      kind: 'table',
      caption: 'The Articles 25\u201328 census, with the minority rider. Read down the rows: liberty, management, money, instruction — the four lines of the principled-distance settlement.',
      head: ['Article', 'What it grants or commands', 'The rule in one line', 'The principled-distance reading'],
      rows: [
        ['Article 25', 'freedom of conscience; freely profess, practise, propagate', 'all persons, subject to public order, morality, health', 'liberty inside — the state\u2019s hands bound, its reforming eyes open'],
        ['Article 26', 'manage religious affairs, institutions, property', 'every denomination, subject to law and morality', 'management inside — external affairs subject to reform'],
        ['Article 27', 'no compelled taxes for promoting a religion', 'no tax whose proceeds fund any particular faith', 'the money line — the wall\u2019s rule as a personal freedom'],
        ['Article 28', 'religious instruction, three-part rule', 'state-funded: prohibited; aided: consent; under 14: guardian', 'the instruction line — funding sets the tier'],
        ['Articles 29\u201330(2)', 'minority cultural-educational rights; equal aid', 'minorities run institutions; aid without discrimination', 'the minority rider — protection plus the state\u2019s discipline'],
      ],
    },
    {
      kind: 'para',
      text: 'One more constitutional pin completes the census, and it is the pin examiners love because it carries a date. For the Republic\u2019s first quarter-century the Preamble did not contain the word \u201csecular\u201d — the discipline lived in the articles, unspoken. The 42nd Amendment, carried on 18 December 1976 at the Emergency\u2019s height, inserted two words into the Preamble: \u201csocialist\u201d and \u201csecular\u201d, making the sovereign democratic republic \u201csovereign socialist secular democratic republic\u201d. The insertion changed nothing in Articles 25\u201328 and changed everything in the slogan war: the state now DECLARES the discipline rather than merely performing it. Note what was NOT inserted — no wall clause, no French verbs of refusal. The Indian secularism the Preamble now advertises is the one the articles had always practised: equal distance, context-sensitive, minority-protecting.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Preamble\u2019s \u201csecular\u201d is not the wall',
      text: 'Writing \u201cthe 42nd Amendment made India secular\u201d is a mark-loser: Articles 25\u201328 made the Republic secular in 1950; the 42nd Amendment of 18 December 1976 only wrote the word into the Preamble. And the word does not import the American or French wall — the Indian settlement is principled distance, whose interventions the wall would call unconstitutional.',
    },
    {
      kind: 'figure',
      caption: 'The Articles 25\u201328 census as one instrument. Article 25 opens conscience \u2014 profess, practise, propagate; Article 26 hands religious affairs to the denominations; Article 27 bars compelled taxes; Article 28 tiers religious instruction by funding, climbing the three-part ladder beneath. Articles 29\u201330(2) ride alongside: minority cultural-educational rights with equal aid, no discrimination.',
      svg: pol2DFig2({ aria: 'Four article panels labelled 25 to 28 with their rules and role lines the liberty line, the management line, the money line, the instruction line; beneath, the Article 28 three-part ladder with rungs one to three on wholly state-funded, state-aided and recognised institutions; a pill notes Articles 29 to 30(2).' }),
    },
    { kind: 'heading', text: 'Nationalism\u2019s theories: the Volksgeist to the imagined community' },
    {
      kind: 'para',
      text: 'Turn now to the second debate, where the glue is blood, memory, will or print instead of a distance rule. The first theory is also the oldest: Johann Gottfried Herder\u2019s VOLKSGEIST — the spirit of a people — plants nationalism in LANGUAGE. Every people, Herder argued, carries its spirit in its tongue; the nation is not built by kings or treaties but GROWN, as a forest grows, from the shared speech, songs and stories of a people who can hear themselves as one. The theory\u2019s power is romantic and its politics are explosive: if nations are grown, borders drawn without consulting the growing are violence, and every language community carries a latent claim to political form. Herder himself wanted each flower left to bloom in its own bed; his heirs in the nineteenth century turned the Volksgeist into a programme — and, in its darkest readings, into blood-and-soil. When an answer sheet says \u201cnations are natural, ancient, organic\u201d, it is quoting Herder, usually without knowing it.',
    },
    {
      kind: 'para',
      text: 'The modern counterblast came at the Sorbonne on 11 March 1882, in a lecture whose title is still the question: \u201cQu\u2019est-ce qu\u2019une nation?\u201d — what is a nation? Ernest Renan\u2019s answer dismantled every organic account in a page. A nation is not race (France is Celtic, Germanic, Latin mixed); not language (English-speakers and French-speakers are each one nation and one language can span several); not religion, geography or dynasty. A nation is \u201cun pl\u00e9biscite de tous les jours\u201d — A DAILY PLEBISCITE — a membership renewed day by day by the collective WILL of people who share two things: a rich heritage of memories, and the consent to forget. The forgetting is Renan\u2019s genius and his scandal: France\u2019s unity, he said, was built \u201con forgettings\u201d — St Bartholomew\u2019s, the massacres of the South — \u201cto forget is a great thing\u201d. The nation is thus an ARTIFACT of collective will: held together not by what its members are but by what they choose, daily, to remember and to let go.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Volksgeist', def: 'Herder\u2019s \u201cspirit of the people\u201d: each nation\u2019s essence carried in its language and folk culture; nations are grown, not built. The romantic source of ethnic nationalism.' },
        { term: 'the daily plebiscite', def: 'Renan\u2019s 1882 formula: the nation exists only as its members renew it day by day, out of shared memories and CONSENTED forgetting. Will, not blood, is the glue.' },
        { term: 'consented forgetting', def: 'The deliberate letting-go of a shared past\u2019s injuries (Renan: \u201cto forget is a great thing\u201d) so that unity can stand. The plebiscite\u2019s second, darker term.' },
        { term: 'the congruence principle', def: 'Gellner\u2019s 1983 law of industrial nationalism: the POLITICAL unit and the NATIONAL unit should be congruent — rulers and ruled of one culture.' },
        { term: 'the imagined community', def: 'Anderson\u2019s 1983 definition of the nation: a community imagined because members never meet most of their fellow-members, yet each lives with the image of their communion.' },
        { term: 'print-capitalism', def: 'Anderson\u2019s engine: mass printing and markets in vernacular languages, the morning paper\u2019s SIMULTANEITY letting strangers imagine one world at one time.' },
        { term: 'ethno-symbolism', def: 'Smith\u2019s middle path: modern nations are real constructions that draw their force from PRE-MODERN ethnic cores — symbols, memories, myths, reused by the modern state.' },
        { term: 'principled distance', def: 'Bhargava\u2019s name for the Indian secular settlement: equal distance from every religion, the meaning judged context by context, interventions on public reasons.' },
      ],
    },
    {
      kind: 'para',
      text: 'The twentieth century industrialised the debate. Ernest Gellner — Nations and Nationalism, 1983 — states the CONGRUENCE PRINCIPLE: nationalism is \u201cprimarily a political principle, which holds that the political and the national unit should be congruent\u201d. Behind the principle stands an industrial sociology: agrarian empires could rule heterogeneous peoples through local dialects and customs, but industrial society needs ONE shared, standardised, school-delivered high culture — a mobile workforce that can read the same manual, file the same forms, live under the same law. Where culture and state diverge, the mismatch trains its own nationalists; where they converge, Gellner says, the nation-state looks so natural we forget it was manufactured. Nationalism, on this account, invents nations where none existed, then retro-claims them as eternal — the mirror image of Herder, with industry where spirit had been.',
    },
    {
      kind: 'para',
      text: 'Benedict Anderson — Imagined Communities, also 1983 — answers the mechanics question Gellner leaves open: HOW does a member of a nation carry an image of a communion of millions he will never meet? His answer: every community larger than a face-to-face village is IMAGINED (not imagined-false, he insists — imagined), and the modern nation was made imaginable by PRINT-CAPITALISM. Printers chasing markets standardised vernaculars; the newspaper and the novel taught readers a new time — calendrical, simultaneous — in which a million strangers read the same page on the same morning, each performing the same private rite. The morning paper is the nation\u2019s daily mass, and its census — ten stories, eight unknown, one shared ritual — is run as an example below. Anthony D. Smith\u2019s ethno-symbolism then mediates the two camps: nations are modern constructions, but they run on PRE-EXISTING ethnic cores — symbols, myths, memories that centuries of community deposited and the modern state recycles. The register and the civic-versus-ethnic grid now stand complete: grown (Herder), willed (Renan), demanded (Gellner), imagined (Anderson), inherited (Smith); civic-leaning (Renan, Gellner, Anderson) against ethnic-leaning (Herder, and Smith\u2019s cores) on the glue question.',
    },
    {
      kind: 'table',
      caption: 'The nationalism\u2019s-theory register. The last column is the exam\u2019s favourite: each theory\u2019s glue, named in one word.',
      head: ['Theorist', 'Work and moment', 'One-line claim', 'The glue'],
      rows: [
        ['J. G. Herder', 'the Volksgeist, 1744\u20131803', 'each nation\u2019s spirit lives in its language; nations grow', 'blood and speech'],
        ['Ernest Renan', '\u201cQu\u2019est-ce qu\u2019une nation?\u201d, Sorbonne, 11 March 1882', 'a daily plebiscite of shared memories and consented forgetting', 'will'],
        ['Ernest Gellner', 'Nations and Nationalism, 1983', 'the political and the national unit should be congruent; industry needs one culture', 'industry'],
        ['Benedict Anderson', 'Imagined Communities, 1983', 'strangers imagine one community through print-capitalism\u2019s simultaneity', 'print'],
        ['Anthony D. Smith', 'ethno-symbolism', 'modern nations recycle pre-modern ethnic cores: symbols, myths, memories', 'the ethnic core'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Nationalism\u2019s theorists in five cards on one arc: Herder\u2019s Volksgeist, Renan\u2019s daily plebiscite (Sorbonne, 11 March 1882), Gellner\u2019s congruence principle (1983), Anderson\u2019s imagined community (1983), Smith\u2019s ethno-symbolism. The register reads: grown, willed, demanded, imagined, inherited \u2014 and the civic-versus-ethnic grid runs across all five.',
      svg: pol2DFig3({ aria: 'Five cards along an arc: Herder the romantic source, Renan the will, Gellner the industrial need, Anderson the media, Smith the middle path, each with dates and a one-line claim; footnote: the nation is grown, willed, demanded, imagined, inherited.' }),
    },
    {
      kind: 'para',
      text: 'The register earns its keep only when it is RUN, so the lesson builds two instruments on it. The first is the imagined-community census, which prices Anderson\u2019s claim in one morning: take any newspaper, count its stories, and count what the reader actually KNOWS. The second is the plebiscite ledger, which prices Renan\u2019s claim in one day: list the acts by which a citizen renews the membership, and count them. Both instruments convert a grand theory into countable rows — and both are designed to be re-run by you, on any paper and any Tuesday, because the theories\u2019 whole content is that the counts come out the same everywhere. Run the first now.',
    },
    {
      kind: 'example',
      title: 'The imagined-community census, run',
      steps: [
        'Sol. One morning paper, ten stories — count the reader\u2019s share.',
        'Census: the paper carries 10 stories; the reader is a stranger to 8 of them — the foreign election, the opera premiere, the border talks row, the budget\u2019s numbers, and the rest.',
        'Now the arithmetic: 10 \u2212 8 = 2 stories touch the reader directly — one local story (the street\u2019s market day) and the reading itself.',
        'So the reader consumes 8 stories about strangers as a matter of routine — consuming them as OURS: the same page, the same hour, the same silent room.',
        'Hence the verdict: the 1 shared ritual (reading the paper at all) is the community\u2019s daily mass — simultaneity, not acquaintance, glues the strangers into co-nationals, exactly Anderson\u2019s imagined community at print-capitalism\u2019s work.',
      ],
      answer: '10 stories, 8 unknown, 1 shared ritual: 10 \u2212 8 = 2 touch the reader — the glue is simultaneity (Anderson 1983).',
    },
    {
      kind: 'para',
      text: 'The second instrument turns from reading to renewing. Renan said the nation is a daily plebiscite; a plebiscite, taken seriously, needs a ballot paper — so this lesson writes one with SIX renewals on it, the six acts by which an ordinary citizen re-votes the nation into being on any given day. The list is deliberately banal: Renan\u2019s whole point is that the glue is not made on ceremonial days but on Tuesdays. The morning-paper census caught the imagination at work; the plebiscite ledger catches the will at work. Run both on the same day and you have priced Anderson and Renan in one sitting — which is the exercise set\u2019s task, and the essay question\u2019s skeleton.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'TAX — the citizen funds the state again, voluntarily, out of an income the state records; the fiscal covenant re-signed.',
        'BALLOT — where an election or a poll falls, the vote is cast again; and where none falls, the citizen accepts the counting as one\u2019s own.',
        'LANGUAGE — the tongue is spoken at home and in the street alike, in the standard the schools set and the neighbours share.',
        'ROAD — the same streets are walked, shared with strangers who need no introduction because the city\u2019s rules do the introducing.',
        'ANTHEM — the same verse is sung when called for, knowing that strangers in a hundred rooms are singing it too.',
        'LAW — the same rules are obeyed as one\u2019s own, not as an occupier\u2019s — the deepest of the six, because it is the plebiscite\u2019s quiet form.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The morning-paper census. Ten stories reach the reader at once: eight unknown (grey), one the street\u2019s own (blue ring), and one \u2014 cell ten \u2014 the reading itself, the shared ritual. The subtraction 10 \u2212 8 = 2 is the lesson: simultaneity, not acquaintance, glues strangers into co-nationals.',
      svg: pol2DFig4({ aria: 'A grid of ten numbered story cells, eight grey unknown, one blue-ringed local story, one teal-ringed ritual cell; legend pills for the three kinds; the subtraction 10 minus 8 equals 2; footnote: simultaneity not acquaintance is the glue.' }),
    },
    { kind: 'heading', text: 'The anti-colonial register and the doorstep' },
    {
      kind: 'para',
      text: 'Every theory in the register so far was written about European nations, watched from a European study. The lesson\u2019s last section moves the workshop to a colonised country where the question arrived in its hardest form: can a NATION be built across a subcontinent of faiths and tongues, by people who did not yet rule themselves, against an empire that ruled by dividing? The Indian National Congress is the founding exhibit, and its first session is a census worth taking precisely. It met from 28 December 1885 — the session running 28 to 31 December — in Gokuldas Tejpal Sanskrit College, Bombay, with 72 delegates in the hall; W. C. Bonnerjee, a Calcutta barrister, presided as the first president; and A. O. Hume, a retired British civil servant, served as founder-secretary, the emigre midwife of a nationalist body the empire had not licensed.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The INC founding census, 28\u201331 December 1885',
      text: 'Gokuldas Tejpal Sanskrit College, Bombay; 72 delegates; four days (28\u201331 December 1885); W. C. Bonnerjee the first president; A. O. Hume the founder-secretary. Read the census as a claim: a delegation from across the country — lawyers, journalists, teachers of several faiths and provinces — meeting under one roof, one presidency, one platform: the civic nation\u2019s first institutional breath.',
    },
    {
      kind: 'para',
      text: 'The census repays one more reading, and it is the reading this lesson exists to teach. Look at what the 72 delegates were CLAIMING by meeting at all: that the relevant political unit was not a province, not a faith community, not a caste cluster, but the population of India as such — a \u201cpeople\u201d that did not yet exist as a state, and had to be summoned into political being by invitation lists, train fares and a rented college hall. That is Renan\u2019s plebiscite performed under colonial conditions, and it is Anderson\u2019s imagined community built on purpose: the delegates read the same proceedings, debated the same platform, and left Bombay imagining a nation-sized fellowship none of them would ever meet in full. Against it stood the empire\u2019s counter-claim — the TWO-NATION thesis in all its later forms — that the subcontinent\u2019s glue was blood and faith, Hindus and Muslims as separate nations requiring separate arrangements. The constitutional answer arrived in the Preamble\u2019s first two words: \u201cWE, THE PEOPLE\u201d — a civic nation constituted by citizenship, not pedigree; and the answer\u2019s working parts are the articles this lesson has already censused: equal-distance secularism (Articles 25\u201328) plus minority protection (Articles 29\u201330(2)) as the civic nation\u2019s daily discipline.',
    },
    {
      kind: 'figure',
      caption: 'The INC founding card. Gokuldas Tejpal Sanskrit College, Bombay, 28\u201331 December 1885: 72 dots for 72 delegates, W. C. Bonnerjee the first president, A. O. Hume the founder-secretary \u2014 the anti-colonial civic nation\u2019s founding census.',
      svg: pol2DFig5({ aria: 'A founding card reading Gokuldas Tejpal Sanskrit College Bombay, first session 28 to 31 December 1885, four days; a grid of 72 delegate dots; pills naming W. C. Bonnerjee first president and A. O. Hume founder-secretary.' }),
    },
    {
      kind: 'para',
      text: 'The civic nation\u2019s sharpest critic was one of its own — Rabindranath Tagore, whose Nationalism gathered the lectures he had delivered in Japan and the United States in 1916 into a book published in 1917. Tagore\u2019s definition is a blade: the nation, he says, is \u201cthe organisation of politics and commerce\u201d — a MACHINE for organising power and profit, not a home for the human spirit. His Japan lectures watched the same machinery he had watched in the West: a people welded into one competitive will, mobilised for production and war, taught to measure itself against neighbours; his conclusion is that nationalism, whatever its civic grammar, ends by eating the very social life it claims to serve. The critique must be priced honestly, as this lesson prices everything. What Tagore SEES is real: Gellner\u2019s homogenising culture and Anderson\u2019s print machinery are exactly the organisation of politics and commerce in modern dress; the mechanical unity is observable, and the twentieth century\u2019s nationalisms gave his warning its terrible footnotes.',
    },
    {
      kind: 'para',
      text: 'What Tagore\u2019s critique MISSES is the civic nation\u2019s reply, and the reply is not a slogan but the ledger\u2019s arithmetic. The anti-colonial civic nation is not the organisation of politics and commerce; it is a MEMBERSHIP RULE — anyone may belong — with a distance discipline (Articles 25\u201328) that keeps the machine from fusing with any faith, and a plebiscite (Renan\u2019s six renewals) that keeps the membership voluntary, renewable, dissoluble. Tagore attacks nationalism at its organisational peak and its moral worst — the competitive, martial, commercial West — and the Indian settlement agrees with him there, which is why it forbids the state a religion and the nation a blood. The honest verdict: Tagore is the exam\u2019s best counter-voice, the civic nation\u2019s standing cross-examiner; the answer is that his machine description fits ethnic nationalism far better than civic nationalism, and the Constitution\u2019s text — the civic nation written down — is the document where his critique was metabolised into safeguards.',
    },
    {
      kind: 'para',
      text: 'And the doorstep, because this lesson is a door. Forward one chapter, the IDEOLOGIES REGISTER takes the two families this lesson separated and gives them their full historical arcs: liberalism\u2019s long argument from rights, and nationalism\u2019s long argument from belonging — the wall and the plebiscite each get a whole chapter there. Forward several more, the Indian Constitution appears as the CIVIC NATION\u2019S TEXT: the Preamble\u2019s \u201cWe, the people\u201d, the articles censused above, and the amendment story (including the 42nd\u2019s insertion) treated in their legal home. This lesson\u2019s instruments — the four-scenario ledger, the morning-paper census, the plebiscite ledger — travel with you: the ideologies chapter reuses them as tests, and the constitutional chapter cites them as evidence.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam corner',
      text: 'UPSC GS-II asks secularism as a compare-and-contrast every cycle: strict separation against the Indian model, with Articles 25\u201328 and the 42nd Amendment (18 December 1976) as the citation backbone — lead with the four-scenario ledger, not with definitions. CUET and UGC-NET pin the census items: the 16-word clause (15 December 1791), 9 December 1905\u2019s three verbs, 15 March 2004 in force September 2004, Renan\u2019s 11 March 1882 Sorbonne lecture, Gellner and Anderson both 1983, and the INC founding (28 December 1885, 72 delegates, Bonnerjee president, Hume founder-secretary).',
    },
    {
      kind: 'para',
      text: 'Close where the lesson opened, because the two debates now share their answer. Secularism\u2019s question and nationalism\u2019s question are one question — what holds a polity together without a shared faith or a shared blood? — and the working answer is the same in both: a PRACTICE, not a substance. The state renews its equal distance case by case; the people renew their membership day by day; the paper is read, the tax is paid, the law is obeyed as one\u2019s own. The wall is one honest version of the practice, the ruler another, and the civic nation is the practice\u2019s widest form. What holds the polity together is that the renewing never stops — which is why the exam\u2019s hardest question, can a civic nation hold a deeply religious polity together, is exactly the exercise set\u2019s final task.',
    },
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'Secularism and Nationalism — five questions',
      items: [
        {
          q: 'The American establishment clause, part of the First Amendment ratified on 15 December 1791, reads in full:',
          options: [
            'Congress shall make no law respecting an establishment of religion',
            'the Congress and the States shall keep religion and governance forever apart',
            'no religious test shall ever be required as a qualification to any office',
            'Congress shall make no law abridging the freedom of speech, or of the press',
            'Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof',
          ],
          answer: 4,
          explain: 'Option (4) is the complete 16-word clause, pairing the establishment prohibition with free exercise. Option (0) truncates it to 10 words and drops free exercise; (1) is a paraphrase, never enacted text; (2) is Article VI\u2019s no-religious-test clause, not the First Amendment; (3) is the adjacent speech-and-press clause of the same amendment.',
        },
        {
          q: 'Article 2 of France\u2019s law of 9 December 1905 commands, of any cult, that the Republic:',
          options: [
            'neither recognises, nor salaries, nor subsidises any cult',
            'bans all outward signs of religion in state schools',
            'places all recognised clergy on the state payroll',
            'recognises four cults and salaries their ministers',
            'requires every religion to register before it may worship openly',
          ],
          answer: 0,
          explain: 'Option (0) is Article 2\u2019s verbatim triple — the three verbs of refusal. Option (1) is the 15 March 2004 law\u2019s work (conspicuous symbols, in force September 2004), a different statute; (2) and (3) describe the pre-1905 concordat settlement the 1905 law dismantled; (4) is invented — the law deregisters rather than registers.',
        },
        {
          q: 'Bhargava\u2019s principled distance, the Indian model of secularism, holds that the state must:',
          options: [
            'build a wall of mutual exclusion between state and religion',
            'withdraw from all religious affairs equally and permanently',
            'keep an equal distance from every religion, judged context by context — intervening or refraining on public reasons',
            'recognise the majority religion while tolerating the minorities',
            'fund every religion in identical amounts every year',
          ],
          answer: 2,
          explain: 'Option (2) is the principle: equal distance whose meaning is context-sensitive, interventions justifiable on public reasons. Option (0) is the strict-separation wall; (1) is hostility-as-policy, which the model also rejects; (3) is majoritarianism — distance zero for one faith; (4) turns the principle into a quota rule the principle never states.',
        },
        {
          q: 'Renan, at the Sorbonne on 11 March 1882, said a nation exists because:',
          options: [
            'a shared ethnicity precedes and produces the nation',
            'dynastic treaties drew its borders in the past',
            'its members renew it daily — the daily plebiscite — out of shared memories and consented forgetting',
            'industrial society requires one homogenised culture',
            'print-capitalism lets strangers imagine themselves together',
          ],
          answer: 2,
          explain: 'Option (2) is Renan\u2019s formula, forgetting included. Option (0) is the Herder line Renan explicitly denies; (1) is the dynastic account he dismisses; (3) is Gellner\u2019s 1983 congruence argument; (4) is Anderson\u2019s 1983 imagined community — both arrived a century after the Sorbonne lecture.',
        },
        {
          q: 'Anderson\u2019s imagined community (1983) becomes possible above all because:',
          options: [
            'kings rule by divine right over sacred peoples',
            'every citizen can meet every other citizen in person',
            'language families determine political frontiers',
            'print-capitalism publishes the same morning paper everywhere — strangers read one world simultaneously',
            'the army conscripts all young men into one institution',
          ],
          answer: 3,
          explain: 'Option (3) is Anderson\u2019s engine: print-capitalism\u2019s simultaneity — the paper as the community\u2019s daily mass. Option (0) is the sacred monarchy Anderson says print displaced; (1) is false by definition, since the nation exceeds all meetings; (2) is a Herder-flavoured determinism Anderson rejects; (4) names a real institution but not the mechanism Anderson names.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Secularism and Nationalism — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define secularism as this lesson uses the word, and state the shared question that secularism and nationalism both answer.',
              solution: [
                'Sol. Define by function, then by question.',
                'Secularism is the discipline by which a state stands to religion: an equal-distance rule — strict separation\u2019s wall, or principled distance\u2019s context-sensitive ruler — that prevents either from swallowing the other.',
                'Now the shared question: both debates ask what holds a polity together WITHOUT a shared faith or a shared blood.',
                'Hence the definition\u2019s point: secularism is not the absence of religion but a glue technology — one half of the answer.',
              ],
              answer: 'A distance discipline for state and religion; the shared glue question, answered without faith or blood.',
            },
            {
              q: 'Distinguish the nation from the state, and name the glue each relies on.',
              solution: [
                'Sol. Two concepts, one distinction.',
                'The state is the institution-set — territory, population, government, sovereignty; it can exist without any nation beneath it.',
                'The nation is the people-side bond: a community imagined as one (Anderson), renewed by will (Renan) or grown in language (Herder).',
                'So the state commands; the nation BELONGS — the state\u2019s glue is coercion converted to authority, the nation\u2019s glue is memory, will, industry or print.',
                'Hence the asymmetry: a state can survive nation-less, but every durable modern state borrows the nation\u2019s glue.',
              ],
              answer: 'State = institutions with sovereignty; nation = the imagined, renewed people; glue = authority versus belonging.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Place each claim with its theorist: (a) language carries the nation\u2019s spirit; (b) the political and the national unit should be congruent; (c) imagined communities via print-capitalism; (d) nations grown from pre-existing ethnic cores.',
              solution: [
                'Sol. Each claim names its maker in the register.',
                '(a) Herder — the Volksgeist: language carries the nation\u2019s grown spirit.',
                '(b) Gellner (1983) — the congruence principle: political unit and national unit of one culture.',
                '(c) Anderson (1983) — print-capitalism\u2019s simultaneity makes the imagined community.',
                '(d) Smith — ethno-symbolism: modern nations recycle pre-existing ethnic cores.',
                'So the placement is complete; Renan\u2019s daily plebiscite holds the register\u2019s fifth slot.',
              ],
              answer: '(a) Herder; (b) Gellner; (c) Anderson; (d) Smith.',
              figures: [
                {
                  caption: 'The theorists\u2019 placement: each claim read against its register slot — Herder, Gellner, Anderson, Smith, with Renan\u2019s daily plebiscite the fifth slot.',
                  svg: pol2DSol1({ aria: 'Four rows pairing each claim in quotes with its theorist pill: language carries the nation\u2019s spirit to Herder the Volksgeist, the congruence principle to Gellner 1983, imagined communities to Anderson 1983, ethnic cores to Smith ethno-symbolism; footnote: the register\u2019s fifth slot is Renan\u2019s daily plebiscite.' }),
                },
              ],
            },
            {
              q: 'Quote the American establishment clause in full, verify its word count, and name the two protections it pairs.',
              solution: [
                'Sol. Quote, count, pair.',
                'The clause, ratified with the First Amendment on 15 December 1791: \u201cCongress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.\u201d',
                'Now count: Congress, shall, make, no, law, respecting, an, establishment, of, religion, or, prohibiting, the, free, exercise, thereof — 16 words.',
                'So the two protections are: no establishment (the state may not found, fund or favour) and free exercise (the state may not obstruct worship).',
                'Hence the pairing is the wall\u2019s mutuality: the same sixteen words bind and protect in one breath.',
              ],
              answer: '16 words; no establishment plus free exercise; ratified 15 December 1791.',
            },
            {
              q: 'Recount the INC founding census — date, venue, session length, delegates, president, founder-secretary — and state what the census claims.',
              solution: [
                'Sol. Six facts, one claim.',
                'The date: 28 December 1885, the session running 28\u201331 December — four days.',
                'The venue: Gokuldas Tejpal Sanskrit College, Bombay.',
                'Now the personnel: 72 delegates; W. C. Bonnerjee the first president; A. O. Hume the founder-secretary.',
                'So the claim: a civic summons — delegates of several provinces and faiths under one roof, one presidency, one platform, constituting a nation-sized \u201cpeople\u201d before any state existed.',
                'Hence the census is the anti-colonial civic nation\u2019s institutional birth certificate.',
              ],
              answer: '28 Dec 1885 (session 28\u201331 Dec), Gokuldas Tejpal Sanskrit College Bombay, 72 delegates, Bonnerjee president, Hume founder-secretary.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Run the four-scenario ledger: a school lunch that ignores a religious fast day; an annual grant to a temple\u2019s festival; a religious procession on a public road; reforming one community\u2019s personal laws. Give the wall verdict and the principled-distance verdict for each — 8 cells.',
              solution: [
                'Sol. Two models, four scenarios, eight cells.',
                'Lunch — wall: no exception, one menu for all; principled distance: a fast-day menu, accommodation argued on public reasons.',
                'Grant — wall: no grant to any cult; principled distance: grant it, and equally to the other communities\u2019 festivals.',
                'Procession — wall: close nothing for worship; principled distance: regulate traffic and safety, not the faith itself.',
                'Personal law — wall: silence, law cannot touch religious law; principled distance: reform, argued on uniform-justice grounds.',
                'Hence the pattern: the wall prices ONE answer four times; the ruler prices four answers — 8 cells, 2 models, both secular.',
              ],
              answer: '8 verdict cells: the wall repeats one verdict; principled distance varies it — accommodate, grant equally, regulate, reform.',
              figures: [
                {
                  caption: 'The ledger\u2019s 8 verdict cells: four scenarios down, two models across — the wall\u2019s repeated verdict against the ruler\u2019s four context-sensitive ones.',
                  svg: pol2DSol2({ aria: 'A four-row ledger with two verdict columns: the wall prices no exception, no grant, close nothing, silence; principled distance prices a fast-day menu, equal grants, traffic regulation, uniform-justice reform; footnote: one answer repeated against four answers.' }),
                },
              ],
            },
            {
              q: 'Climb the Article-28 ladder: state the three-part rule on religious instruction, keyed to funding.',
              solution: [
                'Sol. The funding tier sets the rule.',
                'Rung 1 — institutions wholly maintained out of State funds: religious instruction is prohibited outright.',
                'Rung 2 — State-aided institutions: attendance is voluntary; nobody is required to take part in instruction or worship without their own consent.',
                'Rung 3 — recognised or aided institutions, a child under 14: no religious instruction without the guardian\u2019s consent.',
                'Hence the ladder\u2019s logic: the more state money, the stronger the protection — funding decides, consent completes.',
              ],
              answer: 'Wholly state-funded: prohibited; aided: voluntary consent; under 14: guardian\u2019s consent.',
            },
            {
              q: 'Run the morning-paper census: 10 stories, 8 unknown, 1 shared ritual — compute the reader\u2019s share and name the glue.',
              solution: [
                'Sol. The subtraction is the theory.',
                'The census: 10 stories in the morning paper; the reader is a stranger to 8 of them.',
                'Now compute: 10 \u2212 8 = 2 stories touch the reader directly — one local story and the reading itself.',
                'So the reader spends the morning inside 8 lives about which it knows nothing, reading them as OURS — the same page, the same hour.',
                'Hence the verdict: the 1 shared ritual glues the strangers; simultaneity, not acquaintance — Anderson\u2019s imagined community counted.',
              ],
              answer: '10 \u2212 8 = 2 touch the reader; the glue is the shared ritual of simultaneous reading (Anderson 1983).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Build the plebiscite ledger: state Renan\u2019s six daily renewals and gloss each.',
              solution: [
                'Sol. Six rows, one day.',
                'Tax — the citizen funds the state again, voluntarily; the fiscal covenant re-signed.',
                'Ballot — the vote cast again, or the counting accepted as one\u2019s own between elections.',
                'Language — the tongue spoken at home and street alike, in the shared standard.',
                'Road — the same streets walked with strangers, the city\u2019s rules doing the introducing.',
                'Anthem — the same verse sung, knowing strangers sing it too; and law — the rules obeyed as one\u2019s own.',
                'Hence Renan\u2019s point made countable: none of the six is a birthright; each is a daily act, renewed or lost.',
              ],
              answer: 'Six renewals — tax, ballot, language, road, anthem, law — each a daily act of re-membership.',
              figures: [
                {
                  caption: 'The plebiscite ledger\u2019s six rows: tax, ballot, language, road, anthem, law — one day, six renewals, no birthright among them.',
                  svg: pol2DSol3({ aria: 'Six numbered ledger rows: tax the fiscal covenant re-signed, ballot the vote cast again, language the shared standard, road streets walked with strangers, anthem the verse sung with strangers, law the rules obeyed as one\u2019s own; footnote: none is a birthright, each a daily act.' }),
                },
              ],
            },
            {
              q: 'Argue the congruence case: a province whose language-X speakers form a minority split across two states — what does Gellner\u2019s congruence principle demand, and at what price?',
              solution: [
                'Sol. State the principle, apply, price.',
                'The principle: the political and the national unit should be congruent — one culture, one state, one school system.',
                'Now apply: the language-X minority fails congruence twice over — its culture spans two political units, and neither unit is \u201cits\u201d.',
                'So the principle demands either a language-X political unit or a culture transfer — schooling the minority into the majority\u2019s high culture.',
                'Hence the price: the first route redraws borders (secession), the second dissolves a tongue (homogenisation) — Gellner\u2019s law is also its warning.',
              ],
              answer: 'Congruence demands one unit or one culture; the price is a border or a tongue — the law cuts both ways.',
            },
            {
              q: 'Place the 42nd Amendment: what was inserted, when, where — and why the insertion matters for the Indian meaning of secularism.',
              solution: [
                'Sol. Three facts, one meaning.',
                'What: two words — \u201csocialist\u201d and \u201csecular\u201d. Where: the Preamble of the Constitution.',
                'Now the date: 18 December 1976, at the Emergency\u2019s height, by the 42nd Amendment.',
                'So the meaning: Articles 25\u201328 had practised equal-distance secularism since 1950; 1976 wrote the DECLARATION in — the state now advertises the discipline it already performed.',
                'Hence the trap avoided: the word did not import the French or American wall; the Preamble names the principled-distance settlement.',
              ],
              answer: '\u201cSocialist\u201d and \u201csecular\u201d inserted into the Preamble, 18 December 1976 — a declaration of the already-practised equal distance.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Essay — the wall versus principled distance. State the strongest case for each model, and give the exam-honest verdict on the four-scenario ledger.',
              solution: [
                'Sol. Steel-man both, then judge by the ledger.',
                'The wall\u2019s strongest case: a bright-line rule needs no case-by-case judging — no aid ever means no unequal aid, minorities are protected from the majority\u2019s generosity, and France\u2019s 1905 settlement shows the wall can last a century.',
                'Now the ruler\u2019s strongest case: identical treatment of unequal situations is not equality — a fast-day menu, an equal grant, a regulated procession serve the least-advantaged community, which the wall leaves unaided.',
                'So run the ledger: on all 8 cells the ruler\u2019s verdicts are arguable on public reasons, while the wall\u2019s 4 repeats are either over- or under-inclusive.',
                'Hence the verdict: both are secular; the wall cannot see context and the ruler must justify it — India\u2019s articles chose the ruler and fitted the public-reasons leash.',
              ],
              answer: 'Wall: bright-line protection at the price of context-blindness; ruler: contextual equality at the price of justification.',
            },
            {
              q: 'Essay — argue Tagore\u2019s critique of nationalism priced honestly: what it sees, what it misses, and the civic nation\u2019s reply.',
              solution: [
                'Sol. See, miss, reply.',
                'What Tagore sees: the nation as \u201cthe organisation of politics and commerce\u201d — a machine of power and profit; Gellner\u2019s homogenised high culture and Anderson\u2019s print machinery are that machine in modern dress, and the century\u2019s wars were its footnotes.',
                'Now what he misses: the civic nation\u2019s membership rule — anyone may belong — plus a distance discipline (Articles 25\u201328) that refuses the state a faith, and a plebiscite that keeps membership renewable.',
                'So the critique lands hardest on ethnic and martial nationalism, least on the constitutional civic form that forbids exactly the fusion Tagore feared.',
                'Hence the priced verdict: Tagore is the standing cross-examiner, not the refutation — the Indian settlement metabolised his warning into safeguards.',
              ],
              answer: 'Tagore sees the machine and history confirms it; he misses the civic form\u2019s safeguards — critique priced, not refuted.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Synthesis — can a civic nation hold a deeply religious polity together? State the Preamble\u2019s answer against the two-nation counter.',
              solution: [
                'Sol. The Preamble argues, the counter argues back.',
                'The Preamble\u2019s answer: \u201cWE, THE PEOPLE\u201d constitutes membership by citizenship, not creed; Articles 25\u201328 give every faith liberty inside and reform outside; Article 30(2) protects the minorities\u2019 institutions.',
                'Now the counter: the two-nation thesis says faith IS the glue, and a polity of two faiths is two nations — partition is the thesis\u2019s verdict.',
                'So the civic nation\u2019s reply is not denial but displacement: faith belongs to citizens, not to the state\u2019s structure — the ledger\u2019s interventions run on public reasons, so no faith is the constitution\u2019s faith.',
                'Hence the verdict: a civic nation can hold a religious polity together precisely BECAUSE its glue is a daily practice — the plebiscite\u2019s six renewals; the price is permanent justification, and that price is the point.',
              ],
              answer: 'Yes — by citizenship plus equal distance plus the daily plebiscite; the price is permanent public justification.',
            },
            {
              q: 'Prove that secularism and nationalism are complements, not rivals, using the four-scenario ledger and the daily plebiscite — the two debates share one glue question.',
              solution: [
                'Sol. Two instruments, one question, one proof.',
                'First the ledger: the state\u2019s equal-distance discipline is what makes the polity SAFE for every faith — without it, one faith\u2019s capture turns co-faithers into co-nationals only by conversion or exclusion.',
                'Now the plebiscite: the people\u2019s daily renewals (tax, ballot, language, road, anthem, law) are what make the polity OWNED by every citizen — without them, the nation collapses into blood and soil.',
                'So each instrument supplies what the other cannot: secularism disciplines faith\u2019s claim, the civic nation supplies belonging\u2019s claim — and both answer ONE question: what glues a polity without a shared faith or blood.',
                'Hence the proof: complements — the Preamble plus Articles 25\u201328 and 29\u201330(2) is the two instruments written as one constitution.',
              ],
              answer: 'Complements: secularism disciplines faith\u2019s claim, civic nationalism supplies belonging\u2019s claim — one glue question, two instruments.',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'the-concepts-of-theory',
  title: 'The Concepts of Political Theory',
  summary:
    'The theory core as contested concepts (the NCERT arc), taught in four lessons: freedom’s two readings (Berlin’s 31 October 1958 lecture — the negative open-doors concept on the 10-gate campus census 6+2+2 with 8/10 usable, the positive who-decides concept with its three-stop self ladder, MacCallum’s 1967 triad, Pettit’s 1997 non-domination on the kind master, Gandhi’s swaraj from Hind Swaraj 13–22 November 1909 to the Dandi walk 12 March–6 April 1930 with 78 marchers over 387 km); equality and social justice (Aristotle’s like-cases rule broken on the two-ladder census, Rawls’s 1971 veil with the maximin/average divergence W1 (10,10,10) against W2 (30,10,2), Nozick’s 1974 entitlement chain priced on the ₹80,00,000 stadium pool, the difference principle as a three-plan test, Ambedkar’s 1936 annihilation and the Poona Pact’s 71→148 seats, Sen’s capability gap); rights and citizenship (Hohfeld’s 1913 eight jural relations, Vasak’s November 1977 three generations, the UDHR’s 48–0–8 of 56 voting, the two Covenants’ 1976 entry-into-force, the Indian census — Part III’s 24 articles, Article 19’s six freedoms with eight grounds, Article 32’s five writs, Part II’s seven articles with five acquisition modes, Marshall’s three centuries); and secularism and nationalism (the 16-word establishment clause against the 1905/2004 laïcité laws and Bhargava’s principled distance with Articles 25–28, the theorists from Herder’s Volksgeist through Renan’s 1882 daily plebiscite to Gellner’s and Anderson’s 1983 registers, the anti-colonial civic nation from the INC’s 72 delegates of 28 December 1885 to Tagore’s 1917 critique) — every concept taught as a live argument with our own censuses as the witnesses.',
  status: 'complete',
  lessons: [lessonPol2A, lessonPol2B, lessonPol2C, lessonPol2D],
}
