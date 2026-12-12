import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 2.2 'The Closed-System Energy Balance'
 * Thermodynamics ch.2 'The First Law for Closed Systems'
 * (EXAM-GAP LANE RUN 16, the ALL-SUBJECTS rotation slot 7:
 * engineering/thermodynamics, second visit — ch.1 closed COMPLETE).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch02-wip/pin_check_thermo2.py
 * (50/50 GREEN, run before any prose). Official ground this fire:
 * GATE 2026 ME syllabus Section 3 ("zeroth and first laws of
 * thermodynamics, calculation of work and heat in various processes")
 * and the NCEES FE Mechanical CBT specs item 11 topics B/C; the air
 * register is Cengel Table A-2 at 300 K (three web copies corroborate);
 * the Joule bridge is the 1849 'Mechanical Equivalent of Heat' census.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c2B = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  panel2: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const f2B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm2B SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2B(x)}" y="${r2B(y)}" font-family="${f2B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm2BDot = (x: number, y: number, color = c2B.ink, r = 3.5): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const therm2BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm2BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm2BBar = therm2BRect

const therm2BArrow = (x1: number, y1: number, x2: number, y2: number, color = c2B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm2BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2B(x2)},${r2B(y2)} ${r2B(bx + px * 4.5)},${r2B(by + py * 4.5)} ${r2B(bx - px * 4.5)},${r2B(by - py * 4.5)}" fill="${color}"/>`
}

const therm2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* amendment-16 helpers: number badge (>= 10.5 units, dark ink on a light disc,
   semantic colour on the ring) and a computed-width pill (label >= 9.5 units) */
const therm2BBadge = (x: number, y: number, label: string, ring: string): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="11.5" fill="${c2B.white}" stroke="${ring}" stroke-width="2"/>` +
  therm2BTxt(x, y + 4.2, label, 11.5, c2B.ink, 'middle', '700')

const therm2BPill = (cx: number, cy: number, label: string, stroke: string, fill = c2B.white, ink = c2B.ink, size = 10): string => {
  const w = Math.round(label.length * size * 0.6 + 18)
  const h = Math.round(size * 1.9)
  return therm2BRrect(cx - w / 2, cy - h / 2, w, h, h / 2, fill, stroke, 1.8) +
    therm2BTxt(cx, cy + size * 0.36, label, size, ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* B1 — the closed-system energy box: Q in, W out, the E stack inside */
const therm2BFig1 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'the closed-system energy balance as one picture', 13.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 54, 'heat and work cross the boundary; the stock inside is E = U + KE + PE', 12, c2B.mid, 'middle'))
  /* the system boundary — dashed (a decision line, not a wall) */
  p.push(`<rect x="300" y="92" width="280" height="220" rx="14" fill="${c2B.panel}" stroke="${c2B.green}" stroke-width="2.6" stroke-dasharray="8 5"/>`)
  p.push(therm2BTxt(440, 118, 'THE SYSTEM — CLOSED', 13, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(440, 136, 'fixed mass: m never changes', 10.5, c2B.mid, 'middle'))
  /* the E stack — three stores inside the boundary */
  p.push(therm2BRect(330, 150, 220, 42, c2B.white, c2B.teal, 2.2))
  p.push(therm2BTxt(440, 168, 'U — internal energy', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 185, 'the molecular stock', 10, c2B.tealInk, 'middle'))
  p.push(therm2BRect(330, 198, 220, 40, c2B.white, c2B.orange, 2.2))
  p.push(therm2BTxt(440, 214, 'KE = mV²/2 — bulk motion', 11, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 230, '1200 kg at 25 m/s → 375 kJ', 10, c2B.tealInk, 'middle'))
  p.push(therm2BRect(330, 244, 220, 36, c2B.white, c2B.green, 2.2))
  p.push(therm2BTxt(440, 259, 'PE = mgz — height in gravity', 11, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 273, '800 kg up 40 m → 313.92 kJ', 10, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 302, 'E = U + KE + PE', 12, c2B.ink, 'middle', '700'))
  /* the two transfers */
  p.push(therm2BArrow(150, 190, 294, 190, c2B.amber, 3))
  p.push(therm2BTxt(218, 172, 'Q — heat IN', 12.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(218, 210, 'through the walls', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BArrow(586, 190, 730, 190, c2B.teal, 3))
  p.push(therm2BTxt(660, 172, 'W — work OUT', 12.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(660, 210, 'piston, shaft, paddle', 10.5, c2B.tealInk, 'middle'))
  /* the balance band */
  p.push(therm2BTxt(440, 352, 'E2 − E1 = Q − W', 15, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 378, 'net energy transferred = net energy rise — the first law for a closed system', 12, c2B.mid, 'middle'))
  p.push(therm2BTxt(440, 402, 'stationary closed system: ΔKE = ΔPE = 0, so ΔU = Q − W', 12, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 426, 'per mass: e2 − e1 = q − w — divide the whole ledger by m', 12, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 452, 'the older book writes ΔU = Q + W_on — same physics, translated below', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* B2 — the constant-pressure trio bar chart with the additive read */
const therm2BFig2 = (o: { aria: string }): string => {
  const W = 880, H = 450
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'the constant-pressure trio: 2 kg of air heated 300 → 400 K at constant P', 13.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 54, 'the heat arrives as 201.0 kJ and splits: 143.6 kJ stores, 57.4 kJ leaves as boundary work', 12, c2B.mid, 'middle'))
  const base = 380, scale = 1.2
  /* Q bar */
  p.push(therm2BBar(150, base - 201.0 * scale, 150, 201.0 * scale, c2B.white, c2B.teal, 2.4))
  p.push(therm2BTxt(225, base - 201.0 * scale - 12, 'Q = 201.0 kJ', 12.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(225, 250, 'heat in', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(225, 268, 'm·cp·ΔT', 10.5, c2B.tealInk, 'middle'))
  /* ΔU bar */
  p.push(therm2BBar(365, base - 143.6 * scale, 150, 143.6 * scale, c2B.white, c2B.orange, 2.4))
  p.push(therm2BTxt(440, base - 143.6 * scale - 12, 'ΔU = 143.6 kJ', 12.5, c2B.orange, 'middle', '700'))
  p.push(therm2BTxt(440, 300, 'stored', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 318, 'm·cv·ΔT', 10.5, c2B.tealInk, 'middle'))
  /* W bar */
  p.push(therm2BBar(580, base - 57.4 * scale, 150, 57.4 * scale, c2B.white, c2B.amber, 2.4))
  p.push(therm2BTxt(655, base - 57.4 * scale - 12, 'W = 57.4 kJ', 12.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(655, 342, 'out', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(655, 358, 'm·R·ΔT', 10.5, c2B.tealInk, 'middle'))
  /* the additive read: dashed line at the Q level across the ΔU + W span */
  p.push(therm2BLine(365, base - 201.0 * scale, 730, base - 201.0 * scale, c2B.sep, 1.6, '5 4'))
  p.push(therm2BTxt(547, base - 201.0 * scale - 12, '143.6 + 57.4 = 201.0 — the additive read', 11.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(332, 350, '=', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(547, 350, '+', 18, c2B.amber, 'middle', '700'))
  /* axis */
  p.push(therm2BLine(110, base, 790, base, c2B.ink, 2))
  p.push(therm2BTxt(225, 400, 'heat supplied: Q', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 400, 'internal-energy rise: ΔU', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(655, 400, 'boundary work: W', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 432, 'Q − W = 201.0 − 57.4 = 143.6 kJ = ΔU — the additive read IS the balance', 12, c2B.tealInk, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* B3 — the h = u + Pv fold and the cp − cv = R ladder */
const therm2BFig3 = (o: { aria: string }): string => {
  const W = 880, H = 440
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'enthalpy is a combination, and the combination fixes a relation: cp − cv = R', 13.5, c2B.ink, 'middle', '700'))
  /* left card — the fold */
  p.push(therm2BTxt(250, 88, 'THE FOLD: h = u + Pv', 13, c2B.tealInk, 'middle', '700'))
  p.push(therm2BRrect(50, 100, 400, 240, 10, c2B.white, c2B.sep, 1.6))
  p.push(therm2BRect(80, 130, 100, 70, c2B.panel, c2B.orange, 2.2))
  p.push(therm2BTxt(130, 162, 'u', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(130, 184, 'kJ/kg', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(205, 172, '+', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BRect(230, 130, 100, 70, c2B.panel, c2B.green, 2.2))
  p.push(therm2BTxt(280, 162, 'Pv', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(280, 184, 'kJ/kg', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(355, 172, '=', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BRrect(380, 130, 60, 70, 8, c2B.panel, c2B.teal, 2.4))
  p.push(therm2BTxt(410, 172, 'h', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(250, 230, '1 kPa·m³ = 1 kJ — Pv carries energy units', 11.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(250, 254, 'the flow-work term — energy per kilogram, not a new store', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(250, 278, 'H = U + PV;  per mass: h = u + Pv', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(250, 302, 'ideal gas: Pv = RT, so h = u + RT', 11.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(250, 326, 'enthalpy is a state quantity — it belongs to the state', 10.5, c2B.mid, 'middle'))
  /* right card — the ladder */
  p.push(therm2BTxt(665, 88, 'THE LADDER: cp − cv = R', 13, c2B.tealInk, 'middle', '700'))
  p.push(therm2BRrect(480, 100, 370, 240, 10, c2B.white, c2B.sep, 1.6))
  const rows: Array<{ y: number; f: string; n: string; stroke: string; fill: string }> = [
    { y: 115, f: 'dh = du + R·dT', n: 'differentiate h = u + RT', stroke: c2B.ink, fill: c2B.panel },
    { y: 172, f: 'cp·dT = cv·dT + R·dT', n: 'dh = cp dT, du = cv dT substituted', stroke: c2B.ink, fill: c2B.panel },
    { y: 229, f: 'cp − cv = R', n: 'the common dT cancels — Mayer\u2019s relation', stroke: c2B.amber, fill: c2B.white },
    { y: 286, f: '1.005 − 0.718 = 0.287', n: 'the air register certifies it: kJ/kg·K', stroke: c2B.green, fill: c2B.panel },
  ]
  for (const rr of rows) {
    p.push(therm2BRrect(505, rr.y, 320, 44, 8, rr.fill, rr.stroke, 1.8))
    p.push(therm2BTxt(665, rr.y + 19, rr.f, 12, c2B.ink, 'middle', '700'))
    p.push(therm2BTxt(665, rr.y + 36, rr.n, 10, c2B.mid, 'middle'))
  }
  p.push(therm2BArrow(665, 161, 665, 170, c2B.ink, 1.8))
  p.push(therm2BArrow(665, 218, 665, 227, c2B.ink, 1.8))
  p.push(therm2BArrow(665, 275, 665, 284, c2B.ink, 1.8))
  /* bottom band */
  p.push(therm2BTxt(440, 385, 'why enthalpy exists: constant-pressure heat must cover the u rise AND the Pv push — h folds both into one number', 12.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 410, 'at constant volume the Pv term never moves, which is why cv — not cp — prices the rigid tank', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* B4 — the three-process census cycle on P-V */
const therm2BFig4 = (o: { aria: string }): string => {
  const W = 880, H = 500
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'the three-process cycle on P-V: counterclockwise means net work IN', 13.5, c2B.ink, 'middle', '700'))
  /* axes: P up, V right; P 100 kPa -> y 275, 200 -> y 130; V 0.50 -> x 220, 1.00 -> x 740 */
  p.push(therm2BLine(140, 90, 140, 420, c2B.ink, 2.4))
  p.push(therm2BLine(140, 420, 800, 420, c2B.ink, 2.4))
  p.push(therm2BTxt(132, 104, 'P kPa', 11, c2B.ink, 'end'))
  p.push(therm2BTxt(806, 424, 'V m³', 11, c2B.ink, 'start'))
  p.push(therm2BTxt(132, 134, '200', 11, c2B.mid, 'end'))
  p.push(therm2BTxt(132, 279, '100', 11, c2B.mid, 'end'))
  p.push(therm2BTxt(220, 440, '0.50', 11, c2B.mid, 'middle'))
  p.push(therm2BTxt(740, 440, '1.00', 11, c2B.mid, 'middle'))
  p.push(therm2BLine(140, 130, 800, 130, c2B.sep, 1.4, '4 4'))
  p.push(therm2BLine(140, 275, 800, 275, c2B.sep, 1.4, '4 4'))
  p.push(therm2BLine(220, 130, 220, 420, c2B.sep, 1.4, '4 4'))
  p.push(therm2BLine(740, 130, 740, 420, c2B.sep, 1.4, '4 4'))
  /* the shaded triangle = the net work area */
  p.push(`<polygon points="740,275 740,130 220,130" fill="${c2B.panel}" stroke="none"/>`)
  /* the three legs */
  p.push(therm2BLine(740, 275, 740, 130, c2B.green, 2.6))
  p.push(therm2BLine(740, 130, 220, 130, c2B.red, 2.6))
  p.push(therm2BLine(220, 130, 740, 275, c2B.teal, 2.6))
  /* direction arrows (counterclockwise: up, left, down-right) */
  p.push(therm2BArrow(740, 220, 740, 196, c2B.ink, 2.2))
  p.push(therm2BArrow(500, 130, 465, 130, c2B.ink, 2.2))
  p.push(therm2BArrow(542, 220, 566, 226, c2B.ink, 2.2))
  /* state points and labels */
  p.push(therm2BDot(740, 275, c2B.ink, 5))
  p.push(therm2BDot(740, 130, c2B.ink, 5))
  p.push(therm2BDot(220, 130, c2B.ink, 5))
  p.push(therm2BTxt(740, 297, '1: 100 kPa, 1.00 m³', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(752, 150, '2: 200 kPa, 1.00 m³', 11, c2B.tealInk, 'start'))
  p.push(therm2BTxt(215, 110, '3: 200 kPa, 0.50 m³', 11, c2B.tealInk, 'middle'))
  /* leg labels */
  p.push(therm2BTxt(752, 205, '1→2 constant-V, W12 = 0', 10.5, c2B.green, 'start', '700'))
  p.push(therm2BTxt(510, 108, '2→3 constant-P compression, W23 = −100 kJ', 11, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(420, 252, '3→1 straight line, W31 = +75 kJ', 10.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(420, 270, 'average P = 150 kPa, ΔV = 0.50 m³', 10.5, c2B.tealInk, 'middle'))
  /* the reads */
  p.push(therm2BPill(480, 308, 'W_net = −25 kJ', c2B.amber, c2B.white, c2B.ink, 11))
  p.push(therm2BPill(480, 340, 'triangle area = 25 kJ = |W_net|', c2B.teal, c2B.panel, c2B.ink, 11))
  /* bottom band */
  p.push(therm2BTxt(440, 390, 'the cyclic integral ∫ dE = 0: the state function returns home, so Q_net = W_net = −25 kJ', 12.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 414, 'counterclockwise: net work IN and net heat OUT — the refrigerator-shaped loop', 11.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(460, 436, 'clockwise flips every sign: the engine-shaped loop pays net work OUT', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the cycle\u2019s three-work ledger around the triangle */
const therm2BSol1 = (o: { aria: string }): string => {
  const W = 780, H = 400
  const p: string[] = []
  p.push(therm2BTxt(390, 28, 'the three-work ledger: each leg prices its own W, the sum closes at −25 kJ', 13, c2B.ink, 'middle', '700'))
  /* axes: P 100 -> y 230, 200 -> y 130; V 0.50 -> x 340, 1.00 -> x 590 */
  p.push(therm2BLine(90, 110, 90, 330, c2B.ink, 2.2))
  p.push(therm2BLine(90, 330, 700, 330, c2B.ink, 2.2))
  p.push(therm2BTxt(82, 134, '200', 10.5, c2B.mid, 'end'))
  p.push(therm2BTxt(82, 234, '100', 10.5, c2B.mid, 'end'))
  p.push(therm2BTxt(340, 348, '0.50', 10.5, c2B.mid, 'middle'))
  p.push(therm2BTxt(590, 348, '1.00', 10.5, c2B.mid, 'middle'))
  p.push(`<polygon points="590,230 590,130 340,130" fill="${c2B.panel}" stroke="none"/>`)
  p.push(therm2BLine(590, 230, 590, 130, c2B.green, 2.4))
  p.push(therm2BLine(590, 130, 340, 130, c2B.red, 2.4))
  p.push(therm2BLine(340, 130, 590, 230, c2B.teal, 2.4))
  p.push(therm2BArrow(590, 200, 590, 176, c2B.ink, 2))
  p.push(therm2BArrow(500, 130, 470, 130, c2B.ink, 2))
  p.push(therm2BArrow(490, 190, 514, 196, c2B.ink, 2))
  p.push(therm2BDot(590, 230, c2B.ink, 4.5))
  p.push(therm2BDot(590, 130, c2B.ink, 4.5))
  p.push(therm2BDot(340, 130, c2B.ink, 4.5))
  p.push(therm2BTxt(602, 238, '1', 11, c2B.tealInk, 'start', '700'))
  p.push(therm2BTxt(602, 138, '2', 11, c2B.tealInk, 'start', '700'))
  p.push(therm2BTxt(340, 118, '3', 11, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(602, 175, '1→2: W12 = 0', 10.5, c2B.green, 'start', '700'))
  p.push(therm2BTxt(465, 112, '2→3: W23 = −100 kJ', 10.5, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(430, 225, '3→1: W31 = +75 kJ', 10.5, c2B.teal, 'middle', '700'))
  p.push(therm2BPill(390, 282, 'W_net = Q_net = −25 kJ', c2B.amber, c2B.white, c2B.ink, 11))
  p.push(therm2BTxt(390, 366, 'W12 = 0, W23 = −100 kJ, W31 = +75 kJ → W_net = −25 kJ', 12, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(390, 388, 'the loop closes: ∫ dE = 0, so Q_net = W_net = −25 kJ — net heat OUT', 11.5, c2B.tealInk, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* S2 — the KE → brake-heat bar: 375 kJ flowing into the air\u2019s u */
const therm2BSol2 = (o: { aria: string }): string => {
  const W = 780, H = 390
  const p: string[] = []
  p.push(therm2BTxt(390, 28, 'the brake census: 375 kJ of motion dies into 3 kg of trapped air', 13, c2B.ink, 'middle', '700'))
  const base = 320
  /* the car\u2019s KE bar */
  p.push(therm2BBar(90, base - 150, 130, 150, c2B.white, c2B.red, 2.4))
  p.push(therm2BTxt(155, base - 162, '375 kJ', 12.5, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(155, base - 80, 'KE', 14, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(155, base - 60, 'mV²/2', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(155, 342, 'the moving car', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(155, 358, '1200 kg at 25 m/s', 10.5, c2B.mid, 'middle'))
  /* the transfer arrow */
  p.push(therm2BArrow(240, base - 75, 380, base - 75, c2B.ink, 3))
  p.push(therm2BTxt(310, base - 95, 'the brakes dump every joule', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(310, base - 52, 'no heat escapes, no work is done', 10.5, c2B.tealInk, 'middle'))
  /* the air\u2019s ΔU bar */
  p.push(therm2BBar(400, base - 150, 130, 150, c2B.white, c2B.teal, 2.4))
  p.push(therm2BTxt(465, base - 162, '375 kJ', 12.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(465, base - 80, 'ΔU', 14, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(465, base - 60, 'm·cv·ΔT', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(465, 342, '3 kg of air at constant V', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(465, 358, 'rigid tank: W = 0', 10.5, c2B.mid, 'middle'))
  /* the read panel */
  p.push(therm2BRrect(560, 150, 190, 130, 10, c2B.white, c2B.amber, 2))
  p.push(therm2BTxt(655, 178, 'THE READ', 11, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(655, 202, 'ΔT = 375 ÷ 2.154', 11.5, c2B.ink, 'middle'))
  p.push(therm2BTxt(655, 226, '= 174.10 K', 13, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(655, 250, 'heat capacity: 3 × 0.718', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(655, 268, 'the air\u2019s u takes it all', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(390, 380, 'kinetic energy is not a keeper — at rest, the car\u2019s motion survives only as internal energy', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* S3 — the adiabatic expansion sketch with the ledger card */
const therm2BSol3 = (o: { aria: string }): string => {
  const W = 780, H = 410
  const p: string[] = []
  p.push(therm2BTxt(390, 28, 'the adiabatic ledger: the gas pays its boundary work out of its own internal energy', 13, c2B.ink, 'middle', '700'))
  /* the cylinder */
  p.push(therm2BRect(150, 140, 14, 130, c2B.panel, c2B.ink, 2.2))
  p.push(therm2BRect(430, 140, 14, 130, c2B.panel, c2B.ink, 2.2))
  p.push(therm2BRect(164, 140, 266, 130, c2B.panel, 'none', 0))
  p.push(therm2BRect(330, 140, 26, 130, c2B.white, c2B.green, 2.4))
  p.push(therm2BArrow(320, 112, 420, 112, c2B.orange, 2.6))
  p.push(therm2BTxt(370, 98, 'the piston moves out', 11, c2B.orange, 'middle', '700'))
  p.push(therm2BTxt(245, 195, '0.8 kg of air', 12, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(245, 217, 'Q = 0 — insulated', 11, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(245, 237, 'Wb = 45 kJ crosses out', 11, c2B.amber, 'middle', '700'))
  /* the ledger card */
  p.push(therm2BRrect(480, 120, 280, 170, 10, c2B.white, c2B.ink, 1.8))
  p.push(therm2BTxt(620, 148, 'THE LEDGER', 11, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(620, 174, 'Q = 0 — insulated walls', 11, c2B.ink, 'middle'))
  p.push(therm2BTxt(620, 196, 'W = +45 kJ', 11, c2B.ink, 'middle'))
  p.push(therm2BTxt(620, 218, 'ΔU = Q − W = −45 kJ', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(620, 244, 'ΔT = −45 ÷ 0.5744', 11, c2B.ink, 'middle'))
  p.push(therm2BTxt(620, 266, '= −78.34 K', 13, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(620, 284, 'heat capacity: 0.8 × 0.718', 10, c2B.mid, 'middle'))
  /* bottom band */
  p.push(therm2BTxt(390, 340, 'the temperature falls 78.34 K — expansion work is paid from u', 12.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(390, 366, 'the gas does not cool because heat leaves; it cools because work leaves', 11.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(390, 392, 'Q = 0 is the adiabatic promise: the boundary work is the only transfer', 11, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

export const lessonTherm2B: Lesson = {
  id: 'therm-closed-system-energy-balance',
  number: '2.2',
  title: 'The Closed-System Energy Balance',
  concepts: [
    'the energy balance',
    'internal energy',
    'enthalpy',
    'specific heats',
    'ideal-gas relations',
    'cyclic processes',
  ],
  objectives: [
    'write the closed-system energy balance E2 − E1 = Q − W, collapse it for the stationary system, and translate it between the two sign conventions without losing a joule',
    'price the three energy stores — U, KE = mV²/2 and PE = mgz — and decide when the mechanical stores may be dropped from the balance',
    'run the constant-pressure trio and read Q = ΔH = m·cp·ΔT, explaining why ΔH − ΔU is exactly the boundary work',
    'derive and apply Mayer\u2019s relation cp − cv = R and the ratio k = cp/cv against the 300 K air register',
    'close cyclic processes with ∮dE = 0 and Q_net = W_net, pricing the loop\u2019s area for size and its direction for sign',
  ],
  prerequisites: ['therm-work-heat-path-functions', 'therm-systems-boundaries-properties', 'therm-processes-and-cycles'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a2-air-heat-capacities', 'joule-1849-mechanical-equivalent'],
  blocks: [
    { kind: 'heading', text: 'The Balance: Energy\u2019s Ledger Law' },
    {
      kind: 'para',
      text: 'Chapter 1 taught you to draw the boundary and read the states; lesson 2.1 priced the two transfers, work and heat, and swore them to their paths. One instrument remains, and it is the instrument the whole book serves: the BALANCE — the single accounting equation that says what the transfers do to the stock. The first law of thermodynamics is that equation, and for the closed system — a fixed mass of stuff behind a boundary that energy crosses but mass does not — it fits on one line: $E_2 - E_1 = Q - W$. Read it as an accountant: the net energy transferred to the system equals the net rise in the energy the system stores. Nothing appears from nowhere; nothing vanishes without a receipt.',
    },
    {
      kind: 'para',
      text: 'The intuition is a bank account. The system\u2019s energy E is the balance; heat Q and work W are the two modes of deposit and withdrawal — heat the transfer driven by temperature difference, work the transfer driven by a force moving through distance. A tank of gas warmed by a flame is a deposit of heat; the same gas pushing a piston is a withdrawal of work; a stirred, insulated tank is a deposit of work with the heat window shuttered. Every device in this book — every engine cycle, every compressor, every brake — is this one account receiving transfers and re-pricing its stock. The balance\u2019s genius is that it does not care HOW the energy moved, only HOW MUCH crossed and in which direction.',
    },
    {
      kind: 'para',
      text: 'What is E? The total energy of the system is the sum of three stores: $E = U + KE + PE$. The internal energy U is the molecular stock — the translational, rotational, vibrational and binding energy of the matter itself. The kinetic energy $KE = \\tfrac{1}{2} m V^2$ prices the bulk motion of the system as a whole, and the potential energy $PE = m g z$ prices its height in the earth\u2019s gravity with g = 9.81 m/s². U is intrinsically thermodynamic; KE and PE are mechanics loaned to the ledger. Most of the processes this book studies are stationary — the system as a whole neither speeds up nor rises — and for them ΔKE = ΔPE = 0, so the balance collapses to its workhorse form: $\\Delta U = Q - W$.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examiners land on this material',
      text: 'GATE 2026 ME, Section 3, owns the line *zeroth and first laws of thermodynamics, calculation of work and heat in various processes* — the balance of this lesson is the first-law half of that line, and the constant-pressure trio, the rigid tank and the cycle below are the calculation-of-work-and-heat half exactly. The FE Mechanical specs list item 11 topics B (*energy balances*) and C (*processes*) — the balance, the trio and the cyclic closure are those two topics at exam weight. University papers ask the same three moves: write the balance, kill the dead term (W in rigid tanks, Q behind insulation), solve for the asked rise.',
    },
    {
      kind: 'para',
      text: 'One picture is worth the whole derivation: one box, two arrows, three stores. The figure below is the balance you will redraw freehand in every first-law answer — heat crossing in through the walls, work crossing out through a moving boundary or a shaft, and inside the dashed line the stock E = U + KE + PE that absorbs the net transfer.',
    },
    {
      kind: 'figure',
      caption: 'The closed-system energy balance as one picture: heat Q crosses in, work W crosses out, and the stock E = U + KE + PE inside changes by exactly the net transfer — the figure every first-law answer redraws.',
      svg: therm2BFig1({ aria: 'A closed-system box with a dashed boundary holding three stacked energy bars labelled U internal energy, KE bulk motion and PE height in gravity; an amber arrow labelled Q heat IN crosses in from the left, a teal arrow labelled W work OUT crosses out to the right; beneath, the balance reads E2 minus E1 equals Q minus W with the stationary form delta U equals Q minus W.' }),
    },
    { kind: 'terms', items: [
      { term: 'energy balance', def: 'the closed-system statement of the first law: E2 − E1 = Q − W — the net energy transferred to the system equals the net rise in the energy it stores' },
      { term: 'total energy E', def: 'the sum of the three stores, E = U + KE + PE; extensive, measured in kJ; the per-mass form is e = u + ke + pe' },
      { term: 'internal energy U', def: 'the molecular store — translational, rotational, vibrational and binding energy of the matter itself; a property of the state, indifferent to the path' },
      { term: 'kinetic energy KE', def: 'the bulk-motion store, KE = mV²/2, with V the speed of the system as a whole relative to the earth; convert km/h by dividing by 3.6' },
      { term: 'potential energy PE', def: 'the elevation store, PE = m·g·z at g = 9.81 m/s²; it prices height in the earth\u2019s gravity' },
      { term: 'stationary closed system', def: 'a closed system whose bulk stays put — ΔKE = ΔPE = 0 — so the balance collapses to ΔU = Q − W' },
      { term: 'enthalpy H', def: 'the accounting combination H = U + PV; per mass h = u + Pv; NOT a new energy form but the bookkeeper of constant-pressure processes' },
      { term: 'specific heat cp', def: 'the heat per kilogram per kelvin at constant pressure: cp prices Q = ΔH = m·cp·ΔT; for air at 300 K, 1.005 kJ/kg·K' },
      { term: 'specific heat cv', def: 'the heat per kilogram per kelvin at constant volume: cv prices Q = ΔU = m·cv·ΔT; for air at 300 K, 0.718 kJ/kg·K' },
      { term: 'Mayer\u2019s relation', def: 'cp − cv = R for any ideal gas; for air 1.005 − 0.718 = 0.287 kJ/kg·K — the difference of the specific heats is the gas constant' },
      { term: 'adiabatic', def: 'zero heat transfer, Q = 0 — insulation, not constant temperature; the balance then reads ΔU = −W' },
      { term: 'cyclic process', def: 'a process chain whose final state equals its initial state; every state function\u2019s cyclic integral vanishes, so ∮dE = 0 and Q_net = W_net' },
    ] },

    { kind: 'heading', text: 'The Three Stores and the Census That Prices Them' },
    {
      kind: 'para',
      text: 'The two mechanical stores deserve one worked census each, because exam questions love to bury the balance under a conversion. Kinetic energy: a 1200 kg car at 90 km/h. The conversion comes first — 90 km/h is 90,000 metres over 3600 seconds, exactly 25 m/s — and only then does the formula fire: KE = 0.5 × 1200 × 25² = 375,000 J = 375 kJ. Feed the km/h value straight in and the answer inflates by a factor of 3,600 squared; the /3.6 bridge is the most-marked slip in the first-law questions.',
    },
    {
      kind: 'example',
      title: 'The moving car: a 1200 kg car travels at 90 km/h. Report its kinetic energy.',
      steps: [
        'Sol. Split: convert the speed, then price the store.',
        'Take the conversion: 90 km/h = 90,000/3600 = 25 m/s — never feed km/h to a joule formula.',
        'Now the store: KE = mV²/2 = 0.5 × 1200 × 25² = 375,000 J.',
        'So KE = 375 kJ — the census Section 5 will brake into 3 kg of trapped air.',
      ],
      answer: 'KE = 0.5 × 1200 × 25² = 375 kJ',
    },
    {
      kind: 'para',
      text: 'When is the mechanical stock NOT dead weight? Whenever the system as a whole moves or rises: the aircraft at cruise carries its KE and PE into every energy audit; a hydro plant\u2019s penstock prices elevation honestly; a flywheel banks rotational speed as KE. The stationary-system collapse ΔU = Q − W is a modelling DECISION, not a law of nature — the full balance E2 − E1 = Q − W always stands behind it. Exam papers signal the collapse with words like *rigid*, *stationary*, *the tank sits*; when the wording is missing, price all three stores.',
    },
    {
      kind: 'para',
      text: 'Potential energy: the same discipline with height. Raise 800 kg through 40 m at g = 9.81 m/s² and the store gains PE = 800 × 9.81 × 40 = 313,920 J = 313.92 kJ. Real hoists are lossy, and the efficiency is where the balance earns its keep: an 85%-efficient motor must DRAW 313.92/0.85 = 369.32 kJ of electrical energy to bank that 313.92 kJ of elevation, and the missing 55.40 kJ leaves as heat in the windings and gearbox. The first law audited around the whole machine: 369.32 in, 313.92 stored, 55.40 out.',
    },
    {
      kind: 'example',
      title: 'The warehouse lift: 800 kg raised 40 m by an 85%-efficient motor. Report the stored rise and the electrical bill.',
      steps: [
        'Sol. Split: the store, then the motor\u2019s tax.',
        'Take the store: PE = m·g·z = 800 × 9.81 × 40 = 313,920 J = 313.92 kJ.',
        'Now the efficiency: the motor delivers 0.85 of its input as lift, so E_el = 313.92/0.85 = 369.32 kJ.',
        'Hence the ledger: 369.32 kJ in, 313.92 kJ stored, 55.40 kJ out as winding heat.',
      ],
      answer: 'PE = 313.92 kJ; the 85% motor draws 369.32 kJ',
    },
    {
      kind: 'para',
      text: 'Internal energy has no such formula at this stage — and the absence is deliberate. U is the molecular stock: for the ideal gas it is a function of temperature alone (the kinetic theory\u2019s result, which a later chapter proves); for anything else it also depends on phase and specific volume. What the balance needs is only the CHANGE ΔU, and changes are what the specific heats price. That is the register this lesson builds: nobody needs the absolute U — thermodynamics tabulates u = 0 wherever it likes — because ΔU always arrives through m·cv·ΔT or m·cp·ΔT for the ideal gas, and the constants sit in a three-line table you will meet below.',
    },

    { kind: 'heading', text: 'Two Conventions, One Physics' },
    {
      kind: 'para',
      text: 'Every balance inherits a bookkeeping choice: which direction of work counts positive. This book writes W as WORK OUT positive — the gas pushing its piston bills the surroundings — so the balance reads $\\Delta U = Q - W$. The older physics texts write WORK ON positive — compression deposits — and their balance reads $\\Delta U = Q + W_{on}$. The two are the same equation wearing different signs: W_on = −W_by always, so 201.0 − 57.4 and 201.0 + (−57.4) land on the same 143.6 kJ. What is NOT negotiable is mixing the books mid-solution: pick a convention, price every term inside it, and translate only at the end.',
    },
    {
      kind: 'table',
      caption: 'The two sign conventions translated on the trio\u2019s census: heat needs no translation, the work sign flips, and ΔU — the state rise — cannot tell which book you kept.',
      head: ['the quantity', 'the work-by book: ΔU = Q − W', 'the work-on book: ΔU = Q + W_on'],
      rows: [
        ['heat Q added', 'Q = +201.0 kJ', 'Q = +201.0 kJ — deposits need no translation'],
        ['boundary work', 'W = +57.4 kJ — out is positive', 'W_on = −57.4 kJ — the system did the pushing'],
        ['the balance on the trio', 'ΔU = 201.0 − 57.4 = 143.6 kJ', 'ΔU = 201.0 + (−57.4) = 143.6 kJ'],
        ['the verdict', 'same physics, same ΔU', 'same physics, same ΔU — never mix the books'],
      ],
    },
    {
      kind: 'para',
      text: 'A worked translation makes the habit concrete. Price the trio\u2019s census in the work-on book: heat Q = +201.0 kJ (untranslated — a deposit is a deposit in either book), work W_on = −57.4 kJ — the minus saying the system did the pushing — and the balance ΔU = Q + W_on = 201.0 + (−57.4) = 143.6 kJ. Identical physics, identical answer, different bookkeeping. The danger is only the MIXTURE: price Q in one book and W in the other and the balance silently doubles the work — 201.0 + 57.4 = 258.4 kJ, a number that looks confident and is wrong by exactly two works.',
    },

    { kind: 'heading', text: 'The Constant-Pressure Trio: Where Enthalpy Earns Its Keep' },
    {
      kind: 'para',
      text: 'Now the lesson\u2019s crown census, chosen because it exercises every tool at once. Take 2 kg of air in a piston-cylinder device and heat it at CONSTANT PRESSURE from 300 K to 400 K — the piston rides outward so the pressure never leaves its value. Three numbers price the process. The heat: at constant pressure the ideal gas takes Q = m·cp·ΔT = 2 × 1.005 × 100 = 201.0 kJ. The boundary work: W = m·R·ΔT = 2 × 0.287 × 100 = 57.4 kJ — the gas swells and pushes the piston out. The stored rise: the balance demands ΔU = Q − W = 201.0 − 57.4 = 143.6 kJ. And the check that makes the trio a proof rather than three separate sums: the cv route gives ΔU = m·cv·ΔT = 2 × 0.718 × 100 = 143.6 kJ — EXACT, to the decimal, because cp − cv = R guarantees it. The figure below prices the split as a bar chart: 143.6 + 57.4 = 201.0, the additive read.',
    },
    {
      kind: 'figure',
      caption: 'The constant-pressure trio priced as a bar chart: the 201.0 kJ of heat splits into 143.6 kJ stored and 57.4 kJ pushed out — the additive read 143.6 + 57.4 = 201.0 IS the balance.',
      svg: therm2BFig2({ aria: 'A bar chart of the constant-pressure trio: a tall teal bar for Q at 201.0 kJ labelled heat in m times cp times delta T, an orange bar for delta U at 143.6 kJ labelled stored, and a shorter amber bar for W at 57.4 kJ labelled out; a dashed line at the Q level shows the additive read 143.6 plus 57.4 equals 201.0.' }),
    },
    {
      kind: 'para',
      text: 'The fourth number is the lesson\u2019s new quantity. ΔH = m·cp·ΔT = 201.0 kJ — which is exactly Q. That is the enthalpy READING: at constant pressure, the heat supplied equals the enthalpy rise, because the enthalpy rise folds the stored 143.6 kJ and the pushed-out 57.4 kJ into one number. ΔH − ΔU = 201.0 − 143.6 = 57.4 kJ IS the boundary work — that is WHY enthalpy appears in constant-pressure accounting: the heat must fund both the stock and the push, and H is the ledger that carries both on one line.',
    },
    {
      kind: 'derivation',
      title: 'Why the constant-pressure heat is the enthalpy rise',
      statement: 'An ideal gas of mass m is heated in a piston-cylinder device at constant pressure, from T1 to T2. Show that the heat supplied equals the enthalpy rise: Q = ΔH = m·cp·ΔT.',
      steps: [
        { label: 'Write the balance', explanation: 'The closed-system balance gives Q − W = ΔU, so the heat must cover the stored rise AND the boundary work: Q = ΔU + W.' },
        { label: 'Price the work', explanation: 'At constant pressure the boundary work is W = P·ΔV = m·R·(T2 − T1) — the ideal-gas law read at fixed P, where the volume change and the temperature change are proportional.' },
        { label: 'Price the store', explanation: 'The stored rise is ΔU = m·cv·(T2 − T1); substitute both prices into the balance.' },
        { label: 'Fold with Mayer', explanation: 'Q = m·cv·ΔT + m·R·ΔT = m·(cv + R)·ΔT, and Mayer\u2019s relation cv + R = cp collapses the fold into one coefficient.' },
      ],
      result: '$Q_{P} = \\Delta U + W = \\Delta H = m\\,c_p\\,\\Delta T$ — the constant-pressure heat is the enthalpy rise, boundary work included',
    },
    {
      kind: 'para',
      text: 'Enthalpy is not a fifth energy form. The definition h = u + Pv builds it from quantities already on the books: u the molecular stock, Pv the flow-work term — and the product Pv carries units of energy per kilogram, because 1 kPa·m³ = 1 kJ exactly (1,000 N/m² × 1 m³ = 1,000 N·m = 1,000 J). H = U + PV; per mass h = u + Pv. Nothing new is being stored — enthalpy is an accounting convenience with one beautiful property: it is a state quantity (u and Pv both are), and for the ideal gas it collapses to a function of temperature alone. The figure below folds h from its parents and then walks the ladder from the fold to Mayer\u2019s relation.',
    },
    {
      kind: 'figure',
      caption: 'Enthalpy folded from its parents: h = u + Pv with the 1 kPa·m³ = 1 kJ bridge, and the ladder that walks the fold to Mayer\u2019s relation cp − cv = R — the air register certifies the last rung to the third decimal.',
      svg: therm2BFig3({ aria: 'Left card: the fold h equals u plus Pv drawn as an orange u block plus a green Pv block equal to a teal h block, with the 1 kPa metre cubed equals 1 kJ bridge labelled. Right card: a four-rung ladder from dh equals du plus R dT down to cp minus cv equals R, ending at the air register read 1.005 minus 0.718 equals 0.287.' }),
    },
    {
      kind: 'derivation',
      title: 'The Mayer relation from the fold h = u + Pv',
      statement: 'For an ideal gas, show from the definition h = u + Pv that cp − cv = R.',
      steps: [
        { label: 'Fold the definition', explanation: 'h ≡ u + Pv is a combination of state quantities; for the ideal gas Pv = RT, so h = u + RT — enthalpy, too, depends on temperature alone.' },
        { label: 'Differentiate', explanation: 'dh = du + R·dT — every term is a state quantity, so each owns an exact differential.' },
        { label: 'Name the derivatives', explanation: 'By definition dh = cp·dT and du = cv·dT for the ideal gas — each specific heat prices its own state rise.' },
        { label: 'Cancel dT', explanation: 'cp·dT = cv·dT + R·dT; for any change with dT ≠ 0, divide the common dT out.' },
      ],
      result: '$c_p - c_v = R$ — for air, $1.005 - 0.718 = 0.287$ kJ/kg·K, certified against $R_u/M = 8.314/28.97$',
    },
    {
      kind: 'para',
      text: 'The relations earn their keep on the air register — Cengel\u2019s Table A-2 at 300 K, the standard exam values, corroborated across three independent copies when this lesson was pinned. Air: cp = 1.005, cv = 0.718, R = 0.2870 kJ/kg·K, k = cp/cv = 1.3997 ≈ 1.400, molar mass M = 28.97 kg/kmol, universal gas constant R_u = 8.314 kJ/kmol·K. Both routes to R agree: cp − cv = 1.005 − 0.718 = 0.287, and R_u/M = 8.314/28.97 = 0.2870. A register whose difference, ratio and molar bridge all close is a register you can trust under exam pressure.',
    },
    {
      kind: 'table',
      caption: 'The air register at 300 K — the five values every first-law computation on air rides, with the relations that bind them.',
      head: ['property of air (at 300 K)', 'symbol', 'value', 'the relation that carries it'],
      rows: [
        ['specific heat at constant pressure', 'cp', '1.005 kJ/kg·K', 'Q = m·cp·ΔT at constant P; also ΔH = m·cp·ΔT'],
        ['specific heat at constant volume', 'cv', '0.718 kJ/kg·K', 'Q = m·cv·ΔT at constant V; ΔU = m·cv·ΔT always'],
        ['gas constant of air', 'R', '0.2870 kJ/kg·K', 'R = cp − cv = 0.287; also R = R_u/M = 8.314/28.97'],
        ['specific-heat ratio', 'k', '1.400', 'k = cp/cv = 1.005/0.718 = 1.3997 ≈ 1.400'],
        ['molar mass', 'M', '28.97 kg/kmol', 'with R_u = 8.314 kJ/kmol·K, R = R_u/M'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution: the register is a 300 K snapshot',
      text: 'The register\u2019s values are the constant-specific-heat approximations at 300 K. Real cp and cv creep upward with temperature, so long-span problems — a turbine inlet thousands of kelvin above room temperature — should use the tabulated u and h functions instead of m·cp·ΔT. For the exam\u2019s bread-and-butter spans of one or two hundred kelvin, the constant values price the census to three honest decimals. And keep the deeper caution of the next section in mind: cp prices heat only when the PRESSURE is the constant thing.',
    },

    { kind: 'heading', text: 'Constant Volume: The Rigid Tank\u2019s One-Term Balance' },
    {
      kind: 'para',
      text: 'Kill the piston and the balance simplifies from the other end. In a rigid tank dV = 0 whatever the pressure does, so W = 0 — lesson 2.1\u2019s first census — and the balance collapses to $Q = \\Delta U$. For the ideal gas that is Q = m·cv·ΔT: the cv route IS the rigid-tank route, which is why cv exists as a separate register value. Cool 1.5 kg of air from 500 K to 300 K behind rigid walls and Q = ΔU = 1.5 × 0.718 × (−200) = −215.4 kJ — the negative sign is the heat LEAVING, 215.4 kJ of molecular stock draining out through the walls as the air cools.',
    },
    {
      kind: 'example',
      title: 'The rigid-tank cooling: 1.5 kg of air cools from 500 K to 300 K behind rigid walls. Report W, Q and ΔU.',
      steps: [
        'Sol. Split: the fixed volume kills the work first.',
        'Take the work: W = 0 — dV = 0 whatever the pressure does.',
        'Now the balance: ΔU = Q − 0, so Q = ΔU = m·cv·ΔT = 1.5 × 0.718 × (−200).',
        'So Q = −215.4 kJ: the negative sign is the heat leaving — 215.4 kJ out through the walls.',
      ],
      answer: 'W = 0; Q = ΔU = −215.4 kJ (heat out)',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution: heat does not always raise temperature',
      text: 'Every Q = m·cv·ΔT computation carries a hidden assumption: the substance stays in ONE phase. At 1 atmosphere, boiling water sits at exactly 100 °C while heat pours in — every joule goes into breaking the liquid\u2019s bonds (the latent heat), not into the thermometer. The same quiet period governs melting ice. The balance never lies in either regime — ΔU still equals Q − W — but the ΔT route needs the sensible regime, where no phase change walks off with the heat. The pure-substances chapter and the physical-chemistry shelf own the two-phase arithmetic; this lesson\u2019s flag is simply: check the phase before you reach for m·cv·ΔT.',
    },

    { kind: 'heading', text: 'Work Without Heat: Stirring, Braking, Expanding' },
    {
      kind: 'para',
      text: 'Set Q = 0 and the work becomes the whole story — three exam-class scenes. First, the stirred insulated tank: a rigid tank (Wb = 0 — no boundary can move) whose paddle wheel delivers 25 kJ of shaft work to 0.5 kg of air. The balance reads ΔU = Q − W = 0 − (−25) = +25 kJ: the shaft\u2019s work stores entirely as molecular stock, and the temperature climbs ΔT = 25,000/(0.5 × 718) = 69.64 K. This is Joule\u2019s bridge at exam scale — the experiment 2.1 recounted, where stirring work became heat\u2019s EFFECT without any heat ever crossing anything.',
    },
    {
      kind: 'para',
      text: 'Second, the brake. A 1200 kg car at 90 km/h carries the 375 kJ of kinetic energy from Section 2; brake it to rest and that motion has nowhere to go but molecular stock. Dump the 375 kJ into 3 kg of air trapped at constant volume: ΔU = +375 kJ, W = 0, and the temperature climbs ΔT = 375/(3 × 0.718) = 174.10 K. Kinetic energy is not a keeper: stationary, the car\u2019s motion survives only as warmth — the balance\u2019s coldest-eyed view of what braking actually is.',
    },
    {
      kind: 'para',
      text: 'Third, the adiabatic expansion — the scene where the balance earns its keep in reverse. Insulate a piston-cylinder holding 0.8 kg of air (Q = 0) and let the gas expand quasi-statically, doing Wb = 45 kJ on the piston. The balance: ΔU = Q − W = 0 − 45 = −45 kJ. The gas PAID for the boundary work out of its own stock, and the temperature reads the bill: ΔT = −45/(0.8 × 0.718) = −78.34 K. The gas cools although no heat ever left — the sentence every adiabatic answer needs, and the trap every multiple-choice option sets.',
    },
    {
      kind: 'example',
      title: 'The stirred insulated tank: 0.5 kg of air, Q = 0, Wb = 0, and a stirrer delivers 25 kJ of shaft work. Report ΔU and ΔT.',
      steps: [
        'Sol. Split: the transfers, then the balance, then the temperature.',
        'Take the transfers: only the shaft crosses — W_shaft = 25 kJ in, Q = 0, Wb = 0.',
        'Now the balance: ΔU = Q − W = 0 − (−25) = +25 kJ.',
        'So ΔT = 25,000/(0.5 × 718) = 69.64 K — the Joule bridge at exam scale.',
      ],
      answer: 'ΔU = +25 kJ; ΔT = 69.64 K',
    },

    { kind: 'heading', text: 'Cycles: The Balance Goes Around' },
    {
      kind: 'para',
      text: 'Close the loop and the balance produces its most elegant read. A CYCLE is a process chain whose final state equals its initial state — and because energy E is a state function, indifferent to paths, the net change around any cycle is exactly zero: ∮dE = 0. The balance then forces the transfers to balance each other: Q_net = W_net. Whatever work the cycle does, the heat supplies; whatever heat leaves, the work pays for. Engine or refrigerator, the loop\u2019s ledger must close.',
    },
    {
      kind: 'para',
      text: 'The census: three processes on the P-V plane. State 1 sits at 100 kPa, 1.00 m³. Leg 1→2 heats at constant volume to 200 kPa, the volume locked at 1.00 m³ — W12 = 0. Leg 2→3 compresses at constant pressure to 0.50 m³ — W23 = 200 × (0.50 − 1.00) = −100 kJ, work in. Leg 3→1 returns along a straight line, which rides its average pressure of 150 kPa: W31 = 150 × (1.00 − 0.50) = +75 kJ, work out. The ledger: W_net = 0 − 100 + 75 = −25 kJ. The triangle\u2019s enclosed area prices the same read independently: ½ × 0.50 × 100 = 25 kJ = |W_net| — the loop encloses its own net work. The figure below plots all three legs, the shaded triangle and the direction of travel.',
    },
    {
      kind: 'figure',
      caption: 'The three-process census cycle on P-V: the counterclockwise loop encloses a 25 kJ triangle, the legs sum to W_net = −25 kJ, and ∮dE = 0 forces Q_net to match — net work IN, net heat OUT.',
      svg: therm2BFig4({ aria: 'A P-V plot of the three-process cycle: state 1 at 100 kPa and 1.00 cubic metres, state 2 at 200 kPa and 1.00, state 3 at 200 kPa and 0.50; a green constant-volume leg up, a red constant-pressure compression leg left, a teal straight-line return leg down-right; the triangular area shaded with pills reading W net equals minus 25 kJ and triangle area equals 25 kJ.' }),
    },
    {
      kind: 'para',
      text: 'The direction is the physics. The census loop runs 1→2→3→1 counterclockwise on P-V, and counterclockwise means W_net negative: net work comes IN, net heat goes OUT (Q_net = W_net = −25 kJ). It is a refrigerator-shaped loop — the surroundings pay, the loop dumps the balance as heat. Reverse the order — run the same three states clockwise — and every sign flips: net work OUT, net heat IN, the engine-shaped loop every power plant runs. Same triangle, same area, opposite direction: the area prices the SIZE, the direction prices the SIGN.',
    },
    {
      kind: 'example',
      title: 'The cycle census: 1 (100 kPa, 1.00 m³) → 2 (200 kPa, 1.00 m³) at constant V → 3 (200 kPa, 0.50 m³) at constant P → straight line back to 1. Report the three works and W_net.',
      steps: [
        'Sol. Split: price each leg, then sum the ledger.',
        'Take leg 1→2: W12 = 0 — constant volume, however hard the pressure climbs.',
        'Now leg 2→3: W23 = P·ΔV = 200 × (0.50 − 1.00) = −100 kJ — compression, work IN.',
        'Now leg 3→1: the straight line rides its average pressure, W31 = 150 × (1.00 − 0.50) = +75 kJ.',
        'So W_net = 0 − 100 + 75 = −25 kJ — and the triangle\u2019s area ½ × 0.50 × 100 = 25 kJ confirms the size.',
        'Hence Q_net = W_net = −25 kJ, because ∮dE = 0 around any cycle.',
      ],
      answer: 'W12 = 0, W23 = −100 kJ, W31 = +75 kJ; W_net = Q_net = −25 kJ',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why ∮dE = 0 is the deepest line in the lesson',
      text: 'Work and heat are path functions — 2.1 proved it with three routes between one pair of states — yet their DIFFERENCE is a state function. The balance ΔU = Q − W manufactures a path-independent quantity out of two path-dependent ones. Around a closed loop the manufactured quantity must return to its start, which is why the cycle\u2019s transfers must balance: Q_net = W_net. Every cyclic device in engineering — engines, refrigerators, heat pumps, and the gas and vapour cycles of later chapters — lives inside this one line.',
    },

    { kind: 'heading', text: 'The Exam Corner: What This Lesson Is Actually Tested On' },
    {
      kind: 'para',
      text: 'Cross-reference 2.1\u2019s census and the balance closes those loops too. The isothermal-mass work — 0.5 kg of air at 350 K doubling its volume, W = mRT ln 2 = 34.8133 kJ — rides this balance as well: an isothermal ideal gas banks ΔU = 0, so the balance demands Q = W and every joule of boundary work out arrives as heat in. And the polytropic identity P2V2 − P1V1 = mR(T2 − T1) = 4.1257 kJ on 2.1\u2019s census states is the same ideal-gas fold that made the trio consistent: PV products ARE mRT products, which is why cp − cv = R and the polytropic works both land on mRΔT.',
    },
    {
      kind: 'para',
      text: 'The exam\u2019s asked moves, in order of frequency. One: write the balance and kill the dead term — W = 0 in rigid tanks, Q = 0 behind insulation, ΔKE = ΔPE = 0 for stationary systems. Two: price the surviving store with the right specific heat — cv at constant volume, cp at constant pressure, cv inside every ΔT read of an ideal gas regardless of path. Three: close cycles with Q_net = W_net, pricing the loop\u2019s area for size and its direction for sign. Four: translate conventions only at the end, naming which book you kept. Every worked line above ran exactly these four moves — nothing on the exam is a fifth move.',
    },
    {
      kind: 'para',
      text: 'A last word on honesty with the units. The trio\u2019s arithmetic ran on kJ and kJ/kg·K throughout; the stirring and braking censuses mixed J and kJ and survived because the conversion was made before the division — 25,000 J over 0.5 × 718 J/K, 375,000 J over 3 × 718 J/K. The kJ-side habit — Q = 201.0, W = 57.4, ΔU = 143.6 — and the J-side habit — ΔT = 25,000/359 — are the same discipline: convert once, at the front of the solution, and never let a kilojoule meet a joule inside one denominator.',
    },

    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'The Closed-System Energy Balance — five questions',
      items: [
        {
          q: 'A closed system runs from state 1 to state 2 with no change in kinetic or potential energy. The energy balance in its most-used form reads',
          options: [
            'E2 − E1 = Q + W — heat and work both add to the stock',
            'ΔU = Q − W: the net energy transferred equals the net energy rise',
            'Q = ΔU + W with W always positive',
            'ΔU = W − Q — work stores, heat drains',
            'ΔU = 0 for any closed system, since energy is conserved',
          ],
          answer: 1,
          explain: 'For the stationary closed system the balance is ΔU = Q − W: heat in minus work out equals the rise in stored internal energy. Option 0 smuggles the work-on convention into the work-by book; options 2 and 3 reverse or over-constrain the ledger (W is signed, not always positive); option 4 denies the balance itself — conservation governs the transfers, not the stock.',
        },
        {
          q: 'For air modelled as an ideal gas, cp − cv equals',
          options: [
            'zero — the two specific heats of an ideal gas are equal',
            'R = 0.287 kJ/kg·K — the gas constant, by Mayer\u2019s relation',
            'k = 1.400 — the specific-heat ratio',
            'cp itself, 1.005 kJ/kg·K',
            'cv × R = 0.206 kJ/kg·K',
          ],
          answer: 1,
          explain: 'Mayer\u2019s relation cp − cv = R is exact for the ideal gas: 1.005 − 0.718 = 0.287 kJ/kg·K, and the molar route R_u/M = 8.314/28.97 certifies it. Option 2 is the RATIO k = cp/cv, not the difference; option 0 denies the relation the register proves; options 3 and 4 are not differences of the pair at all.',
        },
        {
          q: 'Heat Q is supplied to an ideal gas in a piston-cylinder device while the pressure stays constant. The heat supplied equals',
          options: [
            'ΔH = m·cp·ΔT — the enthalpy rise, boundary work included',
            'ΔU = m·cv·ΔT — the internal-energy rise alone',
            'the boundary work m·R·ΔT alone',
            'zero — constant pressure means no energy crosses',
            'ΔH − ΔU, the difference of the two rises',
          ],
          answer: 0,
          explain: 'At constant pressure Q = ΔH = m·cp·ΔT: the heat covers the u rise AND the Pv push in one bill. Option 1 is the constant-volume reading — it forgets the boundary work the piston did; option 2 counts only the work; option 3 denies the transfer; option 4 is the difference 57.4 kJ, which is the work, not the heat.',
        },
        {
          q: 'A three-process cycle runs counterclockwise on the P-V plane with legs priced W12 = 0, W23 = −100 kJ and W31 = +75 kJ. Over the whole cycle',
          options: [
            'W_net = +25 kJ — net work OUT, net heat IN',
            'W_net = 0 because the state returns home',
            'W_net = −25 kJ and Q_net = −25 kJ: net work IN, net heat OUT',
            'Q_net = 0 because the loop encloses a triangle',
            'W_net = −100 kJ — the largest leg sets the net',
          ],
          answer: 2,
          explain: 'The legs sum to 0 − 100 + 75 = −25 kJ, and since ∮dE = 0 over any cycle, Q_net = W_net = −25 kJ. Option 0 is the clockwise engine-shaped reading; option 1 confuses the state function (which returns) with the path functions (which accumulate); option 3 misreads the enclosed area, which prices |W_net| = 25 kJ; option 4 forgets the other two legs.',
        },
        {
          q: 'A rigid insulated tank holds 0.5 kg of air. A paddle wheel stirs it, delivering 25 kJ of shaft work. The air\u2019s temperature rises by',
          options: [
            '0 K — with no heat transfer nothing can warm',
            '50 K — 25 kJ divided by the 0.5 kg mass',
            '34.8 K — the isothermal-mass work divided out',
            '69.64 K — ΔU = 25 kJ over the heat capacity m·cv = 0.359 kJ/K',
            '174.10 K — the brake census\u2019s answer',
          ],
          answer: 3,
          explain: 'With Q = 0 and Wb = 0 the shaft work stores entirely as internal energy: ΔT = 25,000 J / (0.5 × 718 J/K) = 69.64 K — the Joule bridge. Option 0 forgets work as a transfer; option 1 divides by mass without the specific heat; option 2 recycles 2.1\u2019s isothermal census number; option 4 is the 3-kg brake tank, a different vessel.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'The Closed-System Energy Balance — exercise set',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Air — 2 kg — is heated at constant pressure from 300 K to 400 K. Using cp = 1.005 kJ/kg·K, compute the heat supplied.',
            solution: [
              'Sol. Split: the constant-pressure heat law, then the arithmetic.',
              'Take the law: at constant pressure the ideal gas takes Q = m·cp·ΔT.',
              'Now the numbers: Q = 2 × 1.005 × (400 − 300) = 2 × 1.005 × 100.',
              'So Q = 201.0 kJ — and at constant pressure that heat is also the enthalpy rise ΔH.',
              'Check: the balance will demand W = Q − ΔU; 2.1\u2019s m·R·ΔT read prices 57.4 kJ, and 201.0 − 57.4 = 143.6 kJ = m·cv·ΔT — everything closes.',
            ],
            answer: 'Q = m·cp·ΔT = 2 × 1.005 × 100 = 201.0 kJ',
          },
          {
            q: 'A 1200 kg car moves at 90 km/h. Compute its kinetic energy, converting the speed honestly first.',
            solution: [
              'Sol. Split: convert, then apply KE = mV²/2.',
              'Take the conversion: 90 km/h = 90,000 m / 3600 s = 25 m/s.',
              'Now the store: KE = 0.5 × 1200 × 25² = 600 × 625 = 375,000 J.',
              'Hence KE = 375 kJ — the stock Section 5 brakes into 3 kg of trapped air.',
            ],
            answer: 'KE = 0.5 × 1200 × 25² = 375 kJ (90 km/h = 25 m/s)',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A rigid tank holds 1.5 kg of air which cools from 500 K to 300 K. Report W, Q and ΔU for the air.',
            solution: [
              'Sol. Split: rigid walls fix the volume, so start with the work.',
              'Take the work first: W = 0, because dV = 0 whatever the pressure does.',
              'Now the balance: ΔU = Q − W = Q − 0 = Q.',
              'So Q = ΔU = m·cv·ΔT = 1.5 × 0.718 × (300 − 500) = 1.5 × 0.718 × (−200) = −215.4 kJ.',
              'Hence the sign: Q negative means heat LEFT the air — 215.4 kJ flowed out through the walls.',
            ],
            answer: 'W = 0; Q = ΔU = −215.4 kJ — heat out of the tank',
          },
          {
            q: 'State Mayer\u2019s relation for the ideal gas and verify it on the air register (cp = 1.005, cv = 0.718 kJ/kg·K). Name the difference.',
            solution: [
              'Sol. Split: the relation, the arithmetic, then the name.',
              'Take the relation: for any ideal gas, cp − cv = R — Mayer\u2019s relation.',
              'Now the check: 1.005 − 0.718 = 0.287 kJ/kg·K.',
              'And the cross-check: R = R_u/M = 8.314/28.97 = 0.2870 kJ/kg·K — the same number by the molar route.',
              'Hence the name: the difference of the specific heats is the gas constant R of air.',
            ],
            answer: 'cp − cv = 1.005 − 0.718 = 0.287 kJ/kg·K = R, the gas constant of air',
          },
          {
            q: 'A hoist raises an 800 kg crate through 40 m. Taking g = 9.81 m/s², compute the potential-energy rise; then the electrical energy an 85%-efficient motor must draw.',
            solution: [
              'Sol. Split: the store, then the motor\u2019s tax.',
              'Take the rise: PE = m·g·z = 800 × 9.81 × 40 = 313,920 J.',
              'So the stock gains 313.92 kJ of potential energy.',
              'Now the efficiency: the motor converts 85% of its electrical input into lift, so E_el = 313.92/0.85.',
              'Hence E_el = 369.32 kJ — and the missing 55.40 kJ leaves as heat in the windings.',
            ],
            answer: 'PE = 313.92 kJ; the 85% motor draws 313.92/0.85 = 369.32 kJ',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'For the constant-pressure trio (2 kg of air, 300 → 400 K at constant P), show that the balance\u2019s ΔU and the cv route agree exactly.',
            solution: [
              'Sol. Split: two routes to ΔU — the balance and the cv law.',
              'Take the balance route: ΔU = Q − W = 201.0 − 57.4 = 143.6 kJ.',
              'Now the cv route: ΔU = m·cv·ΔT = 2 × 0.718 × 100 = 143.6 kJ.',
              'Check: the routes agree to the decimal — and they must, because cp − cv = R makes m·cp·ΔT − m·R·ΔT ≡ m·cv·ΔT.',
              'Hence the trio is a consistency proof, not three separate facts.',
            ],
            answer: 'ΔU = 201.0 − 57.4 = 143.6 kJ = m·cv·ΔT — exact, by cp − cv = R',
          },
          {
            q: 'Compute the specific-heat ratio k for air from the register, and state what k prices on the P-V plane.',
            solution: [
              'Sol. Split: the ratio, then its geometric job.',
              'Take the register: k = cp/cv = 1.005/0.718 = 1.3997.',
              'So k = 1.400 to the register\u2019s three-decimal precision.',
              'Now the job: k prices the STEEPNESS of the adiabatic path $P V^{k} = \\text{constant}$ on P-V — between the isotherm (k = 1) and the constant-volume vertical (k → ∞).',
              'Hence k = 1.400: air\u2019s adiabats climb 1.4 decades of pressure per decade of compression — the dial lesson 2.1 drew.',
            ],
            answer: 'k = 1.005/0.718 = 1.3997 ≈ 1.400 — the adiabatic steepness on P-V',
          },
          {
            q: 'The three-process cycle: 1 (100 kPa, 1.00 m³) → constant-V to 2 (200 kPa, 1.00 m³) → constant-P compression to 3 (200 kPa, 0.50 m³) → straight line back to 1. Compute W_net and Q_net.',
            solution: [
              'Sol. Split: price each leg\u2019s boundary work, then let the cycle close the heat.',
              'Take leg 1→2: constant volume, dV = 0, so W12 = 0.',
              'Now leg 2→3: constant pressure, W23 = P·ΔV = 200 × (0.50 − 1.00) = −100 kJ — compression, work IN.',
              'Now leg 3→1: the straight line, W31 = average P × ΔV = 150 × (1.00 − 0.50) = +75 kJ.',
              'So W_net = 0 − 100 + 75 = −25 kJ; the triangle\u2019s area ½ × 0.50 × 100 = 25 kJ confirms |W_net|.',
              'Hence the close: ∮dE = 0 over a cycle, so Q_net = W_net = −25 kJ — net heat leaves the loop.',
            ],
            answer: 'W_net = −25 kJ; Q_net = −25 kJ; the triangle area 25 kJ = |W_net|',
            figures: [
              {
                caption: 'The three-work ledger around the counterclockwise loop: W12 = 0, W23 = −100 kJ, W31 = +75 kJ — the legs sum to −25 kJ and the heat follows.',
                svg: therm2BSol1({ aria: 'A small P-V triangle with state 1 at 100 kPa and 1.00 cubic metres, state 2 at 200 and 1.00, state 3 at 200 and 0.50; each leg carries its work badge: W12 = 0 on the vertical leg, W23 = −100 kJ on the top leg, W31 = +75 kJ on the diagonal; a pill reads W net equals Q net equals −25 kJ.' }),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'A rigid insulated tank holds 0.5 kg of air. A stirrer delivers 25 kJ of shaft work. Find ΔU and the temperature rise (cv = 0.718 kJ/kg·K).',
            solution: [
              'Sol. Split: the transfers, then the balance, then the temperature.',
              'Take the transfers: Q = 0 (insulated), Wb = 0 (rigid walls), W_shaft = 25 kJ IN.',
              'Now the balance: ΔU = Q − W = 0 − (−25) = +25 kJ — shaft work IN stores as internal energy.',
              'So the temperature: ΔT = ΔU/(m·cv) = 25,000 J / (0.5 × 718 J/K) = 25,000/359.',
              'Hence ΔT = 69.64 K — the Joule bridge: stirring work becomes molecular stock.',
            ],
            answer: 'ΔU = +25 kJ; ΔT = 25000/(0.5 × 718) = 69.64 K',
          },
          {
            q: 'For the constant-pressure trio, ΔH = 201.0 kJ while ΔU = 143.6 kJ. Account for the difference and say why enthalpy — not internal energy — is the constant-pressure bookkeeper.',
            solution: [
              'Sol. Split: the difference, then the why.',
              'Take the difference: ΔH − ΔU = 201.0 − 143.6 = 57.4 kJ.',
              'Now identify it: 57.4 kJ is exactly the boundary work m·R·ΔT the gas did against the piston.',
              'So ΔH = ΔU + W_boundary: the enthalpy rise folds the stored energy and the pushing bill into one number.',
              'Hence the bookkeeping: at constant pressure the heat Q pays both, so Q = ΔH — enthalpy is the natural ledger of every constant-P process.',
            ],
            answer: 'ΔH − ΔU = 57.4 kJ = the boundary work; at constant P, Q = ΔH because the heat covers both u and Pv',
          },
          {
            q: 'A 1200 kg car at 90 km/h brakes to rest; the 375 kJ of kinetic energy heats 3 kg of air trapped in a constant-volume vessel. Compute the air\u2019s temperature rise.',
            solution: [
              'Sol. Split: the dying store, then the receiving tank.',
              'Take the store: the car\u2019s KE = 0.5 × 1200 × 25² = 375 kJ — all of it becomes heat in the brakes.',
              'Now the tank: constant volume, so W = 0 and ΔU = Q = +375 kJ.',
              'So the temperature: ΔT = 375,000 J / (3 × 718 J/K) = 375,000/2154.',
              'Hence ΔT = 174.10 K — motion, denied its kinetic form, survives as molecular stock.',
            ],
            answer: 'ΔT = 375/(3 × 0.718) = 174.10 K — the brake census',
            figures: [
              {
                caption: 'The KE-to-heat waterfall: the car\u2019s 375 kJ of motion flows into 3 kg of trapped air and reappears as a 174.10 K temperature rise.',
                svg: therm2BSol2({ aria: 'Two equal bars joined by an arrow: the car\u2019s kinetic energy bar of 375 kJ, and the trapped air\u2019s internal-energy rise bar of 375 kJ; a read panel computes delta T = 375 divided by 2.154 = 174.10 kelvin.' }),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'A warehouse lift raises an 800 kg pallet 40 m. The motor converts 85% of its electrical input into mechanical lift. Compute the electrical energy per lift and the energy lost to heat.',
            solution: [
              'Sol. Split: the store, the efficiency tax, then the loss.',
              'Take the store: PE = 800 × 9.81 × 40 = 313,920 J = 313.92 kJ.',
              'Now the efficiency: E_el × 0.85 = 313.92, so E_el = 313.92/0.85 = 369.32 kJ.',
              'So the loss: 369.32 − 313.92 = 55.40 kJ — motor windings and gearbox warm by exactly that much.',
              'Hence the balance around the machine: 369.32 in, 313.92 stored, 55.40 out as heat — the first law audited on a forklift.',
            ],
            answer: 'E_el = 313.92/0.85 = 369.32 kJ; 55.40 kJ becomes heat',
          },
          {
            q: 'A piston-cylinder holds 0.8 kg of air behind insulated walls. The gas expands quasi-statically, doing Wb = 45 kJ of boundary work while Q = 0. Compute ΔU and the temperature change.',
            solution: [
              'Sol. Split: the adiabatic promise, then the balance, then the temperature.',
              'Take the promise: Q = 0 — insulated walls pass no heat.',
              'Now the balance: ΔU = Q − W = 0 − 45 = −45 kJ: the stock pays the work bill in full.',
              'So the temperature: ΔT = ΔU/(m·cv) = −45,000 J / (0.8 × 718 J/K) = −45,000/574.4.',
              'Hence ΔT = −78.34 K — the gas cools although no heat ever left it.',
            ],
            answer: 'ΔU = −45 kJ; ΔT = −45000/(0.8 × 718) = −78.34 K',
            figures: [
              {
                caption: 'The adiabatic expansion sketch: the piston moves out for 45 kJ of boundary work while Q = 0 — the ledger closes at ΔU = −45 kJ and ΔT = −78.34 K.',
                svg: therm2BSol3({ aria: 'A horizontal cylinder with 0.8 kg of air behind insulated walls, the piston moving out with an arrow labelled 45 kJ of boundary work; a ledger card reads Q = 0, W = +45 kJ, delta U = −45 kJ, and delta T = −78.34 kelvin.' }),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'For the three-process census cycle, prove that ∮dE = 0 by enumerating the three legs\u2019 ΔU values from the balance, then deduce Q_net = W_net = −25 kJ.',
            solution: [
              'Sol. Split: write the balance per leg, sum the rises, and watch the state function close the books.',
              'Take leg 1→2: constant-V heating — W12 = 0, so ΔU12 = Q12 > 0; the pressure doubles at fixed volume, so T doubles and ΔU12 = m·cv·(T2 − T1) > 0.',
              'Now leg 2→3: constant-P compression — T3/T2 = V3/V2 = 0.5, so ΔU23 = m·cv·(T3 − T2) < 0: the gas surrenders stock as it surrenders volume.',
              'Now leg 3→1: the straight-line return — note PV = 100 × 1.00 = 200 × 0.50 = 100 kPa·m³ at BOTH ends, so T3 = T1 and ΔU31 = 0 exactly.',
              'So the sum: ΔU12 + ΔU23 + ΔU31 = m·cv·[(T2 − T1) + (T3 − T2) + (T1 − T3)] = 0 — the temperature terms cancel leg by leg.',
              'Hence ∮dE = 0: U is a state function, so the cycle\u2019s net stock change is zero whatever the paths were — and therefore Q_net = W_net = −25 kJ.',
            ],
            answer: '∮dE = 0 because the per-leg ΔU terms telescope to m·cv·(T1 − T1) = 0; hence Q_net = W_net = −25 kJ',
          },
          {
            q: 'Translate the constant-pressure trio into the work-on convention: report W_by and W_on, and verify that ΔU = Q + W_on lands on the same 143.6 kJ.',
            solution: [
              'Sol. Split: the two books, then the translation, then the check.',
              'Take the by-book: Q = +201.0 kJ in; W_by = +57.4 kJ out; ΔU = Q − W_by = 201.0 − 57.4 = 143.6 kJ.',
              'Now the on-book: heat needs no translation, Q = +201.0 kJ; the same push reads W_on = −57.4 kJ — work ON the system is negative when the system does the pushing.',
              'So the on-book balance: ΔU = Q + W_on = 201.0 + (−57.4) = 143.6 kJ.',
              'Hence the verdict: 143.6 kJ either way — the conventions are two bindings of one ledger, and ΔU is the same state rise under both.',
            ],
            answer: 'W_by = +57.4 kJ, W_on = −57.4 kJ; ΔU = 201.0 + (−57.4) = 143.6 kJ — identical physics',
          },
        ] },
      ],
    },
    { kind: 'formula', name: 'Closed-system energy balance', latex: 'E_2 - E_1 = Q - W', note: 'the net energy transferred equals the net energy rise; per mass e2 − e1 = q − w' },
    { kind: 'formula', name: 'Stationary collapse', latex: '\\Delta U = Q - W \\;\\equiv\\; Q + W_{\\text{on}}', note: 'ΔKE = ΔPE = 0 for the stationary system; the two conventions share one physics' },
    { kind: 'formula', name: 'Kinetic energy', latex: 'KE = \\tfrac{1}{2} m V^2', note: 'V in m/s — convert km/h by dividing by 3.6' },
    { kind: 'formula', name: 'Potential energy', latex: 'PE = m g z', note: 'g = 9.81 m/s²; the elevation store' },
    { kind: 'formula', name: 'Constant-pressure heat', latex: 'Q_P = \\Delta H = m c_p \\Delta T', note: 'W = m R ΔT rides along; ΔH − ΔU = the boundary work' },
    { kind: 'formula', name: 'Constant-volume heat', latex: 'Q_V = \\Delta U = m c_v \\Delta T', note: 'W = 0 in the rigid tank; the cv route is the rigid-tank route' },
    { kind: 'formula', name: 'Mayer and the ratio', latex: 'c_p - c_v = R, \\qquad k = c_p / c_v', note: 'air at 300 K: R = 0.287 kJ/kg·K and k = 1.400' },
    { kind: 'formula', name: 'Cycle closure', latex: 'Q_{\\text{net}} = W_{\\text{net}}', note: '∮dE = 0 over a cycle — the state function returns home; the area prices size, the direction prices sign' },

    /* GROW-MARKER — blocks are grown section by section above this line */
  ],
}
