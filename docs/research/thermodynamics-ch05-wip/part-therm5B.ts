import type { Lesson, Block } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 5.2 'Reversibility and Its Honest Census'
 * Thermodynamics ch.5 'The Second Law' (the EXAM-GAP LANE RUN 37 fire).
 * Orchestrator-writes per the standing gateway-wall precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch05-wip/pin_check_thermo5.py (134/134
 * GREEN before prose) — one book, one number census, zero digit drift
 * across the chapter. The TS engine v-therm5B.ts recomputes every
 * derived line again (engine wins over prose).
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is
 * OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  violet: '#7c3aed',
  red: '#dc2626',
  blue: '#2563eb',
  panel: '#e2e8f0',
  sep: '#94a3b8',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f5B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat B SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const therm5BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5B(x)}" y="${r5B(y)}" font-family="${f5B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm5BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r5B(x1)}" y1="${r5B(y1)}" x2="${r5B(x2)}" y2="${r5B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm5BDot = (x: number, y: number, color = c5B.ink, rad = 3.5): string =>
  `<circle cx="${r5B(x)}" cy="${r5B(y)}" r="${rad}" fill="${color}"/>`

const therm5BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm5BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm5BArrow = (x1: number, y1: number, x2: number, y2: number, color = c5B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm5BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r5B(x2)},${r5B(y2)} ${r5B(bx + px * 4.5)},${r5B(by + py * 4.5)} ${r5B(bx - px * 4.5)},${r5B(by - py * 4.5)}" fill="${color}"/>`
}

const therm5BBadge = (cx: number, cy: number, label: string, color: string, w = 130): string =>
  therm5BRrect(cx - w / 2, cy - 13, w, 26, 13, c5B.white, color, 1.6) +
  therm5BTxt(cx, cy + 4.5, label, 10.5, color, 'middle', '700')

const therm5BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the reversible-vs-irreversible seesaw */
const therm5BFig1 = (): string => {
  const p: string[] = []
  p.push(therm5BTxt(320, 26, 'THE REVERSAL TEST: CAN EVERY PARTICIPANT BE RESTORED EXACTLY?', 12.5, c5B.tealInk, 'middle', '700'))
  // left panel — reversible
  p.push(therm5BRrect(30, 48, 290, 190, 10, c5B.panel, c5B.teal, 2.2))
  p.push(therm5BBadge(175, 72, 'REVERSIBLE', c5B.teal))
  p.push(therm5BTxt(175, 110, 'forward: the process happens', 11, c5B.ink, 'middle'))
  p.push(therm5BArrow(52, 126, 298, 126, c5B.teal, 2.6))
  p.push(therm5BArrow(298, 168, 52, 168, c5B.teal, 2.6))
  p.push(therm5BTxt(175, 190, 'reverse: the exact undo, joule for joule', 11, c5B.ink, 'middle'))
  p.push(therm5BTxt(175, 222, 'no trace left anywhere', 11, c5B.teal, 'middle', '700'))
  // right panel — irreversible
  p.push(therm5BRrect(320, 48, 290, 190, 10, c5B.panel, c5B.red, 2.2))
  p.push(therm5BBadge(465, 72, 'IRREVERSIBLE', c5B.red))
  p.push(therm5BTxt(465, 110, 'forward: 15 kJ of stirring work', 11, c5B.ink, 'middle'))
  p.push(therm5BArrow(342, 126, 588, 126, c5B.amber, 2.6))
  p.push(therm5BArrow(588, 168, 342, 168, c5B.red, 2.4, '6 5'))
  p.push(therm5BTxt(465, 190, 'best possible reverse: only 0.98 kJ back', 11, c5B.ink, 'middle'))
  p.push(therm5BTxt(465, 222, '0.98 < 15 — the ledger cannot close', 11, c5B.red, 'middle', '700'))
  // bottom strip
  p.push(therm5BTxt(320, 262, 'reversible = system AND surroundings restored, with no other trace anywhere', 11.5, c5B.tealInk, 'middle'))
  p.push(therm5BTxt(320, 282, 'irreversible = the undo is impossible, in whole or in part — the world keeps a receipt', 11.5, c5B.mid, 'middle'))
  return therm5BSvg(640, 300, 'The reversal test as two panels: a reversible process whose reverse arrow restores both the system and the surroundings exactly, and the stirred tank whose best possible reverse engine returns only 0.98 kilojoules against the 15 kilojoules that went in, so the ledger cannot close', p)
}

/* Fig 2 — the paddle-wheel tank ledger */
const therm5BFig2 = (): string => {
  const p: string[] = []
  p.push(therm5BTxt(320, 26, 'THE PADDLE-WHEEL WITNESS: 15 kJ OF WORK, BANKED AS HEAT', 12.5, c5B.tealInk, 'middle', '700'))
  // shaft work arrow
  p.push(therm5BArrow(155, 44, 155, 76, c5B.amber, 3))
  p.push(therm5BTxt(167, 56, 'W = 15 kJ of stirring work in', 11.5, c5B.amber, 'start', '700'))
  // insulation jacket (dashed)
  p.push(`<rect x="42" y="72" width="226" height="186" rx="12" fill="none" stroke="${c5B.sep}" stroke-width="1.4" stroke-dasharray="5 5"/>`)
  // tank
  p.push(therm5BRrect(50, 80, 210, 170, 10, c5B.panel, c5B.ink, 2.6))
  p.push(therm5BLine(155, 80, 155, 130, c5B.ink, 3))
  p.push(`<circle cx="155" cy="165" r="35" fill="none" stroke="${c5B.ink}" stroke-width="2.6"/>`)
  p.push(therm5BLine(130.3, 140.3, 179.7, 189.7, c5B.ink, 2.2))
  p.push(therm5BLine(179.7, 140.3, 130.3, 189.7, c5B.ink, 2.2))
  p.push(therm5BTxt(155, 208, '1 kg of air, cv = 0.718', 11, c5B.ink, 'middle'))
  p.push(therm5BTxt(155, 228, '300 K → 320.9 K', 12, c5B.ink, 'middle', '700'))
  p.push(therm5BTxt(155, 272, 'insulated rigid tank', 10.5, c5B.mid, 'middle'))
  // ledger card
  p.push(therm5BRrect(320, 72, 290, 200, 10, c5B.white, c5B.tealInk, 2.2))
  const rows: Array<{ y: number; s: string; c: string; b?: string }> = [
    { y: 104, s: 'Q = 0 — insulated walls', c: c5B.ink },
    { y: 134, s: 'W = +15 kJ (paddle work in)', c: c5B.amber, b: '700' },
    { y: 164, s: 'Δu = 15 kJ — all banked inside', c: c5B.ink },
    { y: 194, s: 'ΔT = 15/0.718 = 20.9 K', c: c5B.teal, b: '700' },
    { y: 224, s: 'final: 300 + 20.9 = 320.9 K', c: c5B.teal, b: '700' },
  ]
  for (const row of rows) {
    p.push(therm5BDot(332, row.y - 4, row.c, 3))
    p.push(therm5BTxt(344, row.y, row.s, 12, row.c, 'start', row.b ?? '400'))
  }
  // bottom strip
  p.push(therm5BTxt(320, 306, 'the reverse would need 15 kJ of heat at 320 K to re-form as shaft work — no device does that', 11.5, c5B.mid, 'middle'))
  return therm5BSvg(640, 320, 'The paddle-wheel witness: a shaft carries 15 kilojoules of stirring work into one kilogram of air inside an insulated rigid tank, and the ledger card reads Q equals zero, W equals 15 kilojoules in, delta u equals 15 kilojoules, delta T equals 20.9 kelvin, final temperature 320.9 kelvin', p)
}

/* Fig 3 — the free-expansion chamber */
const therm5BFig3 = (): string => {
  const p: string[] = []
  p.push(therm5BTxt(320, 26, 'THE UNRESTRAINED-EXPANSION WITNESS: DOUBLING INTO A VACUUM', 12.5, c5B.tealInk, 'middle', '700'))
  // before panel
  p.push(therm5BRrect(40, 64, 240, 180, 8, c5B.panel, c5B.ink, 2.4))
  p.push(therm5BLine(160, 64, 160, 244, c5B.ink, 3))
  for (const d of [[58, 90], [82, 116], [106, 88], [128, 142], [70, 168], [98, 196], [132, 210], [62, 218], [118, 122], [144, 176]]) p.push(therm5BDot(d[0], d[1], c5B.sep, 3.2))
  p.push(therm5BTxt(100, 100, 'gas', 12, c5B.ink, 'middle', '700'))
  p.push(therm5BTxt(100, 118, '1 kg, 300 K', 11, c5B.mid, 'middle'))
  p.push(therm5BTxt(220, 148, 'vacuum', 12, c5B.mid, 'middle', '700'))
  p.push(therm5BTxt(220, 168, 'nothing to push against', 10.5, c5B.mid, 'middle'))
  p.push(therm5BTxt(100, 236, 'before', 10.5, c5B.tealInk, 'middle', '700'))
  // valve arrow
  p.push(therm5BArrow(290, 154, 350, 154, c5B.red, 3))
  p.push(therm5BTxt(320, 138, 'partition opens', 10.5, c5B.red, 'middle', '700'))
  // after panel
  p.push(therm5BRrect(360, 64, 240, 180, 8, c5B.panel, c5B.ink, 2.4))
  for (const d of [[380, 92], [410, 120], [442, 88], [474, 148], [392, 170], [420, 200], [452, 214], [500, 96], [530, 140], [560, 176], [486, 224], [552, 218]]) p.push(therm5BDot(d[0], d[1], c5B.sep, 3.2))
  p.push(therm5BTxt(480, 100, 'gas fills everything', 12, c5B.ink, 'middle', '700'))
  p.push(therm5BTxt(480, 120, 'still 300 K — ΔT = 0', 11.5, c5B.teal, 'middle', '700'))
  p.push(therm5BTxt(480, 236, 'after', 10.5, c5B.tealInk, 'middle', '700'))
  // ledger strip
  p.push(therm5BRrect(40, 262, 560, 44, 8, c5B.white, c5B.sep, 1.6))
  p.push(therm5BTxt(320, 280, 'Q = 0 (insulated)   |   W = 0 (nothing pushed)   |   Δu = 0   |   ΔT = 0', 12, c5B.ink, 'middle', '700'))
  p.push(therm5BTxt(320, 298, 'energy conserved perfectly — the direction is one-way all the same', 11.5, c5B.red, 'middle', '700'))
  return therm5BSvg(640, 320, 'The unrestrained-expansion witness: a tank split by a partition holds one kilogram of gas at 300 kelvin beside a vacuum; the partition opens and the gas spreads through the whole tank still at 300 kelvin, with the ledger strip reading Q zero, W zero, delta u zero, delta T zero', p)
}

/* Fig 4 — the quality ladder bars */
const therm5BFig4 = (): string => {
  const p: string[] = []
  p.push(therm5BTxt(320, 26, 'THE QUALITY LADDER: THE WORK-CONVERTIBLE SHARE OF HEAT', 12.5, c5B.tealInk, 'middle', '700'))
  p.push(therm5BTxt(320, 46, 'reversible ceiling ηmax = 1 − T₀/T_H, ambient T₀ = 300 K', 11, c5B.mid, 'middle'))
  const bars: Array<{ x: number; pct: number; label: string; temp: string; c: string; dashed?: boolean }> = [
    { x: 87, pct: 70, label: '70%', temp: '1000 K', c: c5B.teal },
    { x: 187, pct: 62.5, label: '62.5%', temp: '800 K', c: c5B.violet, dashed: true },
    { x: 287, pct: 50, label: '50%', temp: '600 K', c: c5B.blue },
    { x: 387, pct: 25, label: '25%', temp: '400 K', c: c5B.amber },
    { x: 487, pct: 6.25, label: '6.25%', temp: '320 K', c: c5B.red },
  ]
  for (const b of bars) {
    const h = b.pct * (190 / 70)
    const top = 272 - h
    if (b.dashed) p.push(`<rect x="${b.x}" y="${r5B(top)}" width="66" height="${r5B(h)}" rx="4" fill="${c5B.paper}" stroke="${b.c}" stroke-width="2" stroke-dasharray="7 4"/>`)
    else p.push(therm5BRrect(b.x, top, 66, h, 4, b.c, c5B.ink, 1.2))
    p.push(therm5BTxt(b.x + 33, top - 10, b.label, 12, c5B.ink, 'middle', '700'))
    p.push(therm5BTxt(b.x + 33, 292, b.temp, 11.5, c5B.tealInk, 'middle', '700'))
  }
  p.push(therm5BLine(70, 272, 570, 272, c5B.ink, 2.2))
  p.push(therm5BTxt(320, 312, 'per 100 kJ of heat taken in: 70 / 50 / 25 / 6.25 kJ of work ceiling — the rest is rejected at 300 K', 11.5, c5B.mid, 'middle'))
  return therm5BSvg(640, 336, 'The quality ladder as descending bars: the reversible ceiling is 70 percent for heat at 1000 kelvin, 62.5 percent at 800 kelvin shown dashed as the section-six marker, 50 percent at 600 kelvin, 25 percent at 400 kelvin and 6.25 percent at 320 kelvin against a 300 kelvin ambient, so per 100 kilojoules of heat only 70, 50, 25 or 6.25 kilojoules can become work', p)
}

/* ------------------------------------------------------------------ */
/* exercise solution figures                                           */
/* ------------------------------------------------------------------ */

/* Sol fig — the paddle ledger, solved */
const therm5BSolTank = (): string => {
  const p: string[] = []
  p.push(therm5BTxt(300, 26, 'THE PADDLE LEDGER, SOLVED: 15 kJ IN, 20.9 K UP', 12, c5B.tealInk, 'middle', '700'))
  p.push(therm5BArrow(125, 40, 125, 56, c5B.amber, 2.6))
  p.push(therm5BRrect(40, 60, 170, 120, 8, c5B.panel, c5B.ink, 2.2))
  p.push(therm5BLine(125, 60, 125, 98, c5B.ink, 2.6))
  p.push(`<circle cx="125" cy="120" r="22" fill="none" stroke="${c5B.ink}" stroke-width="2.2"/>`)
  p.push(therm5BLine(109.4, 104.4, 140.6, 135.6, c5B.ink, 1.8))
  p.push(therm5BLine(140.6, 104.4, 109.4, 135.6, c5B.ink, 1.8))
  p.push(therm5BTxt(125, 166, '1 kg of air', 10.5, c5B.mid, 'middle'))
  p.push(therm5BRrect(240, 56, 320, 130, 8, c5B.white, c5B.tealInk, 2))
  p.push(therm5BDot(254, 80, c5B.ink, 3))
  p.push(therm5BTxt(264, 84, 'Q = 0 (insulated) · Δu = 15 kJ', 11.5, c5B.ink, 'start'))
  p.push(therm5BDot(254, 106, c5B.teal, 3))
  p.push(therm5BTxt(264, 110, 'ΔT = 15/(1 × 0.718) = 20.9 K', 11.5, c5B.teal, 'start', '700'))
  p.push(therm5BDot(254, 132, c5B.teal, 3))
  p.push(therm5BTxt(264, 136, 'final T = 300 + 20.9 = 320.9 K', 11.5, c5B.teal, 'start', '700'))
  p.push(therm5BDot(254, 158, c5B.red, 3))
  p.push(therm5BTxt(264, 162, 'verdict: one-way — stirring is irreversible', 11, c5B.red, 'start', '700'))
  p.push(therm5BTxt(300, 206, 'the 15 kJ survives as energy but arrives as heat at 320.9 K — quality collapsed, ledger closed', 11, c5B.mid, 'middle'))
  return therm5BSvg(600, 220, 'The paddle ledger solved: fifteen kilojoules of stirring work into one kilogram of air with cv 0.718 gives a temperature rise of 20.9 kelvin and a final temperature of 320.9 kelvin, and the verdict line names the process one-way and irreversible', p)
}

/* Sol fig — the finite-ΔT prosecution composite */
const therm5BSolProsecution = (): string => {
  const p: string[] = []
  p.push(therm5BTxt(300, 26, 'THE FINITE-ΔT PROSECUTION: A COMPOSITE THAT WOULD VIOLATE KELVIN-PLANCK', 12, c5B.tealInk, 'middle', '700'))
  // hot body
  p.push(therm5BRrect(60, 60, 160, 70, 8, c5B.panel, c5B.red, 2.4))
  p.push(therm5BTxt(140, 88, 'body at 400 K', 12, c5B.ink, 'middle', '700'))
  p.push(therm5BTxt(140, 108, 'gives up 10 kJ', 11, c5B.mid, 'middle'))
  // engine
  p.push(`<circle cx="140" cy="190" r="42" fill="${c5B.paper}" stroke="${c5B.teal}" stroke-width="2.6"/>`)
  p.push(therm5BTxt(140, 186, 'REVERSIBLE', 11, c5B.teal, 'middle', '700'))
  p.push(therm5BTxt(140, 202, 'ENGINE', 11, c5B.teal, 'middle', '700'))
  // flows
  p.push(therm5BArrow(140, 130, 140, 146, c5B.red, 2.6))
  p.push(therm5BTxt(152, 142, '10 kJ at 400 K', 10.5, c5B.red, 'start'))
  p.push(therm5BArrow(140, 232, 140, 250, c5B.blue, 2.6))
  p.push(therm5BTxt(152, 246, '7.5 kJ to 300 K', 10.5, c5B.blue, 'start'))
  p.push(therm5BArrow(184, 190, 300, 190, c5B.amber, 2.8))
  p.push(therm5BTxt(240, 178, 'W = 2.5 kJ', 11.5, c5B.amber, 'middle', '700'))
  // reservoir
  p.push(therm5BRrect(80, 252, 120, 34, 6, c5B.panel, c5B.blue, 2.2))
  p.push(therm5BTxt(140, 273, '300 K reservoir', 11, c5B.ink, 'middle', '700'))
  // composite ledger card
  p.push(therm5BRrect(330, 60, 240, 226, 8, c5B.white, c5B.sep, 1.8))
  const rows: Array<{ y: number; s: string; c: string; b?: string }> = [
    { y: 90, s: 'composite ledger:', c: c5B.tealInk, b: '700' },
    { y: 126, s: '400 K body: −10 + 10 = 0', c: c5B.ink },
    { y: 162, s: 'reservoir: +7.5 − 10 = −2.5 kJ', c: c5B.ink },
    { y: 198, s: 'work out: +2.5 kJ', c: c5B.amber, b: '700' },
    { y: 234, s: 'sole effect: heat from ONE', c: c5B.ink },
    { y: 262, s: 'reservoir (300 K) fully to work', c: c5B.ink },
  ]
  for (const row of rows) {
    p.push(therm5BDot(348, row.y - 4, row.c, 3))
    p.push(therm5BTxt(360, row.y, row.s, 11.5, row.c, 'start', row.b ?? '400'))
  }
  // verdict
  p.push(therm5BTxt(300, 304, 'Kelvin-Planck says impossible ⇒ the direct transfer could not have been reversible', 11.5, c5B.red, 'middle', '700'))
  return therm5BSvg(600, 314, 'The finite-delta-T prosecution: a body at 400 kelvin gives 10 kilojoules to a reversible engine that outputs 2.5 kilojoules of work and rejects 7.5 kilojoules to a 300 kelvin reservoir, and the composite ledger shows a device taking heat from a single reservoir and converting it entirely to work, which Kelvin-Planck forbids', p)
}

/* Sol fig — the ranked five-reservoir ladder */
const therm5BSolLadder = (): string => {
  const p: string[] = []
  p.push(therm5BTxt(300, 26, 'THE RANKED LADDER: WHAT EACH RESERVOIR’S HEAT IS WORTH', 12, c5B.tealInk, 'middle', '700'))
  const rows: Array<{ y: number; label: string; val: number; tag: string; c: string }> = [
    { y: 60, label: '1000 K', val: 70, tag: '70 kJ', c: c5B.teal },
    { y: 96, label: '600 K', val: 50, tag: '50 kJ', c: c5B.blue },
    { y: 132, label: '400 K', val: 25, tag: '25 kJ', c: c5B.amber },
    { y: 168, label: '320 K', val: 6.25, tag: '6.25 kJ', c: c5B.red },
    { y: 204, label: '320.9 K tank', val: 0.98, tag: '0.98 kJ', c: c5B.violet },
  ]
  p.push(therm5BLine(160, 50, 160, 214, c5B.ink, 1.6))
  for (const row of rows) {
    const len = Math.max(row.val * 3.6, 4)
    p.push(therm5BRrect(160, row.y - 11, len, 22, 4, row.c, c5B.ink, 1.2))
    p.push(therm5BTxt(150, row.y + 4, row.label, 11.5, c5B.tealInk, 'end', '700'))
    p.push(therm5BTxt(160 + len + 8, row.y + 4, row.tag, 11.5, c5B.ink, 'start', '700'))
  }
  p.push(therm5BTxt(238, 208, '(the tank’s whole 15 kJ bank)', 10.5, c5B.violet, 'middle'))
  p.push(therm5BTxt(300, 236, 'first four rows: work ceiling per 100 kJ of heat · last row: the stirred tank’s actual bank', 11.5, c5B.mid, 'middle'))
  return therm5BSvg(600, 250, 'The ranked ladder of five reservoirs as horizontal bars: 70 kilojoules of work ceiling per 100 kilojoules of heat at 1000 kelvin, 50 at 600 kelvin, 25 at 400 kelvin, 6.25 at 320 kelvin, and the stirred tank at 320.9 kelvin whose whole 15 kilojoule bank of heat is worth only 0.98 kilojoules of work', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const therm5BBlocks: Block[] = [
  { kind: 'heading', text: 'What Reversal Would Demand' },
  { kind: 'para', text: 'Chapter 5 opened with the direction law: heat will not, of its own accord, flow from a colder body to a hotter one, and no cycle device can turn heat from a single reservoir entirely into work. The first law of thermodynamics knows nothing of these prohibitions — every forbidden process you will meet in this lesson conserves energy perfectly. Direction is a separate law, and it deserves sharper tools than a bare “it does not happen”. This lesson builds those tools around the sharpest possible question: which processes COULD be run backward and erase themselves from the universe, and which cannot ever — and then it turns the answer into a census you can audit any machine against.' },
  { kind: 'para', text: 'The exact definition first, because every sloppiness later is a failure here. A process is **reversible** when, after it has run, both the system AND the surroundings can be restored to their initial states — with no other trace anywhere in the universe. Both parties, not just the system. If the gas comes back to its starting pressure and temperature but the surroundings hold a new deposit of heat or have spent some work, the process is irreversible, no matter how tidy the system-side book looks. The definition is deliberately cruel: it asks for the whole world to return to exactly what it was, with no receipt left anywhere.' },
  { kind: 'para', text: 'For a heat-engine process to meet that demand, three honest conditions must hold at once. First, the process must be **quasi-static** — traced through a continuous chain of equilibrium states, so no finite pressure or temperature gradient exists anywhere to leave a scar. Second, it must be **frictionless** — no rubbing surface anywhere converts work into heat that nobody asked for. Third, heat exchange must happen only across an **infinitesimal temperature difference** — the system’s boundary a hair warmer or cooler than its partner, never degrees apart. All three, together, or the process is irreversible. These are not stylistic preferences; each condition will be priced in kilojoules before the lesson ends.' },
  { kind: 'figure', svg: therm5BFig1(), caption: 'The reversal test as a seesaw: on the left, a reversible process whose reverse restores both the system and the surroundings exactly, joule for joule; on the right, the stirred tank — 15 kJ of work went in, and the best possible reverse engine can return only 0.98 kJ, so the ledger can never close.' },
  { kind: 'callout', tone: 'definition', title: 'Reversible process', text: 'A process is reversible when the system AND the surroundings can both be restored to their initial states, leaving no other trace anywhere. The three honest conditions together: quasi-static tracing, frictionless action, and heat exchange only at an infinitesimal temperature difference. Fail any one and the process is irreversible — the direction law attaches at exactly that point.' },
  { kind: 'callout', tone: 'warn', title: 'Quasi-static does not mean reversible', text: 'The single most common confusion of the chapter: quasi-static describes HOW a path is traced (slowly, through equilibrium states); reversible asks whether the WHOLE world can be un-run. A stirred tank is the standing counterexample: stir slowly, gently, quasi-statically if you like — the paddle still drags through the fluid, still dissipates every joule of work as heat, and the undo still cannot happen. Slowness is one condition of three; it cannot carry the other two. Quasi-static is necessary but nowhere near sufficient.' },

  { kind: 'heading', text: 'The Census of Irreversibilities' },
  { kind: 'para', text: 'If a process fails the reversal test, something in the universe kept a receipt. Thermodynamics names the standard kinds of receipts — the irreversibilities — and keeps an honest census of exactly eight entries. Memorize the list not as trivia but as an audit sheet: every real device’s shortfall from the reversible ideal is a sum over these entries, and every point of lost efficiency in a plant is a charge against one or more lines on this sheet. The eight are: friction, unrestrained expansion, heat transfer through a finite temperature difference, mixing of different substances, combustion and chemical reaction, electrical resistance, inelastic deformation, and shock waves.' },
  { kind: 'table', caption: 'The eight-entry census of irreversibilities — each with its one-line laboratory witness and its place relative to the system boundary', head: ['Irreversibility', 'The one-line witness', 'Where it sits'], rows: [
    ['friction', 'any rubbing surface — piston rings, bearings, the paddle wheel itself', 'internal (inside the boundary)'],
    ['unrestrained expansion', 'gas released into a vacuum or lower pressure with nothing to push', 'internal'],
    ['heat transfer through a finite temperature difference', 'every boiler wall, condenser wall and heat exchanger ever built', 'external when it crosses to the surroundings'],
    ['mixing of different substances', 'cream into coffee; two gases diffusing into each other', 'internal (external if it crosses the boundary)'],
    ['combustion and chemical reaction', 'fuel burning inside the engine or boiler itself', 'internal'],
    ['electrical resistance', 'current through every real wire and heater element', 'internal or external, wherever the wire sits'],
    ['inelastic deformation', 'the bent paperclip; plastic strain that never springs back', 'internal'],
    ['shock waves', 'supersonic flow over blades and through nozzles', 'internal'],
  ] },
  { kind: 'para', text: 'The internal/external column deserves a second look, because it is boundary-dependent. Draw the system around the gas only, and the paddle-wheel stirring is an external work input crossing the boundary — but the friction it causes inside the gas is internal. Draw the system around turbine-plus-boiler, and combustion becomes an internal irreversibility; draw it around the boiler shell only and the finite-ΔT heat delivery from the flame is external. The classification is a bookkeeping choice; the irreversibility itself is not — the composite of system plus surroundings degrades the same whether you draw the line tightly or loosely. Exam questions exploit exactly this flexibility, which is why the honest habit is to name the boundary before classifying the entry.' },
  { kind: 'para', text: 'At the far end of the census sits the measuring rod: a process carrying none of the eight is the reversible ideal — frictionless, quasi-static, exchanging heat only at infinitesimal differences. No real device reaches it, but the ideal is what gives the census its meaning: it fixes the ceiling against which every actual machine is priced, and the next sections will compute those prices in kilojoules. When this chapter later builds the Carnot ceiling, it will do so by assembling exactly this zero-irreversibility reference out of reversible pieces.' },
  { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE and the practical exams love the classification question: name the dominant irreversibility of a device and say whether it is internal or external. The standard answers run: boiler — heat transfer through a finite temperature difference (external); turbine with worn bearings — friction (internal); throttle or leaking valve — unrestrained expansion (internal); combustor — combustion (internal); long transmission line feeding a heater — electrical resistance (internal if the wire is inside your system). OUR OWN phrasings throughout — the skill is the audit, not the recall.' },
  { kind: 'heading', text: 'The Two Witnesses, Priced' },
  { kind: 'para', text: 'Definitions and censuses set the vocabulary; numbers make it bite. Two laboratory-clean witnesses pin this entire lesson, and both fit on a benchtop. Witness one: a paddle wheel churning fluid inside an insulated rigid tank — work crossing a boundary with no heat anywhere, the friction entry of the census wearing a beaker. Witness two: a gas released into a vacuum inside an insulated rigid tank — the unrestrained-expansion entry wearing a piston-free box. Both conserve energy to the last joule; both are strictly one-way. Price them carefully and you hold the second law in arithmetic.' },
  { kind: 'equation', latex: '\\Delta u = m\\,c_v\\,\\Delta T', note: 'the closed-tank ledger: 15 kJ of stirring into 1 kg of air at cv = 0.718 kJ/kg·K banks as a 20.9 K rise, from 300 K to 320.9 K' },
  { kind: 'para', text: 'Witness one, priced. Take 1 kg of air at 300 K in an insulated rigid tank and stir it with a paddle wheel until 15 kJ of work has crossed the boundary. The tank is insulated, so Q = 0; the tank is rigid, so the gas performs no boundary work of its own; the first law therefore reads Δu = 15 kJ — every joule of shaft work banks as internal energy. Air’s cv is 0.718 kJ/kg·K, so ΔT = W/(m cv) = 15/0.718 = 20.9 K, and the air settles at 320.9 K. The stirring work has vanished as work: it is now a slightly warm tank. To undo the process you would have to pull 15 kJ of heat back out of the tank and re-form it as shaft work — and the quality ladder, two sections down, will show that no engine on earth can recover more than 0.98 kJ.' },
  { kind: 'figure', svg: therm5BFig2(), caption: 'The paddle-wheel witness: 15 kJ of stirring work crosses into 1 kg of air in an insulated rigid tank and banks entirely as internal energy — a 20.9 K rise from 300 K to 320.9 K, with Q = 0 the whole while and the work line never to return.' },
  { kind: 'example', title: 'Stir the tank: 15 kJ of paddle work into 1 kg of air (cv = 0.718 kJ/kg·K) in an insulated rigid tank', steps: [
    'Sol. Split: census first — insulated walls (Q = 0), rigid tank (no boundary work of its own), one work door only.',
    'Take the first law: Δu = Q − W with W = −15 kJ (work in), so Δu = 0 − (−15) = 15 kJ — the paddle work banks entirely as internal energy.',
    'Now, the temperature: ΔT = W/(m cv) = 15/(1 × 0.718) = 20.9 K.',
    'So, the final state: 300 + 20.9 = 320.9 K — the tank is warm and the work has ceased to exist as work.',
    'Hence every joule is conserved and the process is still one-way: the friction entry of the census has just been performed in a beaker.',
  ], answer: 'ΔT = 20.9 K; final 320.9 K — 15 kJ of work now sits as heat at 320.9 K' },
  { kind: 'para', text: 'Witness two, priced. Take the same kilogram of air — now treat it as an ideal gas — in the left half of an insulated rigid tank whose right half is a vacuum. Open the partition. The gas doubles its volume freely, and the ledger reads: nothing crosses the boundary (insulated, so Q = 0) and nothing is pushed (a vacuum offers no resistance, so W = 0). The first law reads Δu = 0, and for an ideal gas internal energy depends on temperature alone, so ΔT = 0. The gas ends at exactly 300 K, spread through the whole tank. This is the unrestrained-expansion entry of the census in its purest laboratory form — and note the sting: the ledger is perfectly empty. Not one joule degraded in quantity; the gas still holds the same internal energy as ever. Yet the reverse — the whole gas voluntarily crowding back into the left half — never happens, and no arrangement of pistons and pulleys can make it happen.' },
  { kind: 'figure', svg: therm5BFig3(), caption: 'The unrestrained-expansion witness: the partition opens and 1 kg of ideal gas doubles into a vacuum with Q = 0, W = 0, Δu = 0 and ΔT = 0 — every joule conserved, and yet the process is strictly one-way.' },
  { kind: 'example', title: 'Free expansion: 1 kg of ideal gas doubles into a vacuum inside an insulated rigid tank', steps: [
    'Sol. Split: census first — insulated tank (Q = 0), expansion into a vacuum (W = 0), no shaft (rigid box).',
    'Take the first law: Δu = Q − W = 0 − 0 = 0 — the internal-energy book does not move.',
    'Now, the ideal-gas read: u depends only on T, so ΔT = 0 and the gas ends at its starting 300 K, at double the volume and half the pressure.',
    'So, the audit: every joule conserved, no temperature change, no work done, no heat exchanged — the emptiest ledger in thermodynamics.',
    'Hence the direction law is not about energy quantity: the expansion is fully conserved and still irreversible — the pure unrestrained-expansion entry.',
  ], answer: 'Q = 0, W = 0, Δu = 0, ΔT = 0 — energy fully conserved, direction strictly one-way' },
  { kind: 'callout', tone: 'insight', title: 'Energy conserved, direction fixed', text: 'The two witnesses agree on the deepest point of the chapter: the first law is blind to direction. The stirred tank turned 15 kJ of work into 15 kJ of heat at 320.9 K; the free expansion moved a kilogram of gas across a tank and changed nothing on the energy ledger at all. In both, the books balance to the joule — and in both, the undo is impossible. Predicting direction needs a second law with its own currency, and that currency is energy QUALITY, priced next.' },

  { kind: 'heading', text: 'The Quality Ladder' },
  { kind: 'para', text: 'How do you prove the stirred tank irreversible — with a number, not a shrug? Run the reversal test: ask how much work the best conceivable engine could recover from the damage. After the stirring, the tank holds 15 kJ of internal energy as heat at 320.9 K, and the world outside is a 300 K ambient. A reversible engine operated between the tank and that ambient extracts, at the very most, 15 × (1 − 300/320.9) = 0.98 kJ. That is the absolute ceiling — perfection itself. The universe can give you back 0.98 kJ of work against the 15 kJ you spent, and not one joule more. The surroundings can never be restored: irreversible, and now priced to two decimal places.' },
  { kind: 'example', title: 'The reversal test on the stirred tank: what can the best reversible engine recover?', steps: [
    'Sol. Split: the test asks for a maximum, so equip every step with reversible devices only.',
    'Take the warmed tank: 15 kJ of heat available at TH = 320.9 K, with the ambient at T0 = 300 K.',
    'Now, the ceiling: ηmax = 1 − 300/320.9, so Wmax = 15 × (1 − 300/320.9) = 0.98 kJ.',
    'So, the comparison: 0.98 kJ recoverable against 15 kJ dissipated — even perfection returns a small fraction.',
    'Hence the verdict: the surroundings cannot be restored, the stirring is irreversible, and 0.98 kJ is the honest price tag of the damage.',
  ], answer: 'Wmax = 0.98 kJ < 15 kJ — irreversible; the surroundings can never be restored' },
  { kind: 'equation', latex: '\\eta_{max} = 1 - \\frac{T_0}{T_H}', note: 'the quality ladder against a 300 K ambient: 1000 K → 70%, 800 K → 62.5%, 600 K → 50%, 400 K → 25%, 320 K → 6.25%' },
  { kind: 'para', text: 'The reversal test generalizes into a ladder. Heat delivered at temperature TH, working ultimately against an ambient T0, converts to work through a reversible engine at most in the fraction 1 − T0/TH; the rest must be rejected to the ambient — conservation demands the book balance, and the second law fixes the split. Against a 300 K ambient the ladder reads: heat at 1000 K carries a 70% ceiling; at 800 K, 62.5%; at 600 K, 50%; at 400 K, 25%; at 320 K, just 6.25%. Per 100 kJ of heat taken in, the convertible work is therefore 70, 62.5, 50, 25 and 6.25 kJ — a strict ranking of reservoirs by temperature. Two reservoirs can hold identical energy and yet be worlds apart in what that energy is worth.' },
  { kind: 'figure', svg: therm5BFig4(), caption: 'The quality ladder: the reversible ceiling for heat at 1000, 800, 600, 400 and 320 K against a 300 K ambient — 70%, 62.5%, 50%, 25% and 6.25% of each 100 kJ is convertible to work, and the dashed 800 K bar returns as the section-six ceiling.' },
  { kind: 'para', text: 'Read the ladder as a price list and the stirred-tank verdict lands differently. The tank holds 15 kJ at 320.9 K — near the very bottom rung, where the ceiling is barely 6%. The ladder is why “conserved” and “useful” are different words: energy is conserved always, but quality falls every time heat slides down the rungs. An engine fed from 1000 K can convert 70 kJ of every 100 into work; the same 100 kJ, delivered instead by stirring into a tank at 320 K, carries a ceiling of 6.25 kJ. The difference — tens of kilojoules per hundred — is not missing energy; it is energy that can now do nothing but warm the ambient. That is what dissipation means, in kilojoules.' },
  { kind: 'callout', tone: 'theorem', title: 'Work is the highest-quality energy transfer', text: 'Every joule of work can be converted into heat at any temperature you please, without loss and without ceremony — stir a tank, rub a brake, drive a resistor. The reverse is not true: heat converts to work only through the ladder, at the rate 1 − T0/TH fixed by its temperature, and never completely against an ambient. Work is therefore the highest-quality energy transfer, and heat is work whose quality has been discounted by 1 − T0/TH. The direction law of this chapter is, at bottom, a quality law: spontaneous processes move energy down the ladder, and the climb back is never complete.' },
  { kind: 'heading', text: 'The Finite-ΔT Forfeiture and the Mixing Witness' },
  { kind: 'para', text: 'The ladder now prices a census entry it has not yet charged directly: heat crossing a finite temperature difference. Suppose 10 kJ falls straight from a body at 400 K to a reservoir at 300 K — a boiler wall doing its ordinary job. The 10 kJ arrives at 300 K, where the ceiling is 1 − 300/300 = 0: from a reservoir at the ambient temperature, no engine can extract anything at all. Had the same 10 kJ instead been caught by a reversible engine operating between 400 K and 300 K, it would have earned 10 × (1 − 300/400) = 2.5 kJ of work. That 2.5 kJ — real, computable, and now gone forever — is the finite-ΔT forfeiture: quality destroyed by the act of letting heat cross a temperature gap unwrapped.' },
  { kind: 'equation', latex: 'W_{forfeited} = Q\\left(1 - \\frac{T_0}{T_{hot}}\\right)', note: '10 kJ dropped straight from 400 K to 300 K forfeits 2.5 kJ; the same 10 kJ delivered reversibly would have rung the 25% rung of the ladder' },
  { kind: 'derivation', title: 'The finite-ΔT transfer, prosecuted with a reversible engine', statement: 'Assume the direct 10 kJ transfer from a 400 K body to a 300 K reservoir is reversible. Couple its reverse against a reversible engine operating between the same two temperatures and derive a contradiction with the Kelvin-Planck statement.', steps: [
    { label: 'Stage the reversible alternative', explanation: 'Between the same two partners, run a reversible engine taking 10 kJ from the 400 K body. Its ceiling is 1 − 300/400, so it converts part of the heat into work and rejects the remainder to the reservoir.', formula: '\\eta = 1 - \\frac{300}{400} = 0.25' },
    { label: 'Price the engine’s books', explanation: 'The engine delivers 10 × 0.25 = 2.5 kJ of work and rejects the remaining 7.5 kJ to the 300 K reservoir — its own ledger closes exactly.', formula: 'W = 2.5\\ \\text{kJ}, \\quad Q_{rejected} = 10 - 2.5 = 7.5\\ \\text{kJ}' },
    { label: 'Run the assumed-reversible direct transfer backward', explanation: 'If the direct transfer is reversible, run it in reverse: it lifts 10 kJ from the 300 K reservoir back up to the 400 K body with no other effect anywhere.', formula: '\\text{body: } +10\\ \\text{kJ}, \\quad \\text{reservoir: } -10\\ \\text{kJ}' },
    { label: 'Close the composite ledger', explanation: 'The body nets zero (−10 + 10), the reservoir nets −2.5 kJ, and the surroundings hold +2.5 kJ of new work. Cycled, the composite is a device whose sole effect is to take 2.5 kJ of heat from a single reservoir — the 300 K one — and convert it entirely into work.', formula: '\\text{net: } Q_{300K} = -2.5\\ \\text{kJ} \\;\\Rightarrow\\; W = +2.5\\ \\text{kJ}' },
    { label: 'Read the violation', explanation: 'That device is precisely what the Kelvin-Planck statement forbids. The contradiction traces back to the single assumption — that the direct finite-ΔT transfer is reversible — so the assumption is false.', formula: '\\text{one reservoir } (300\\ \\text{K}) \\to W = 2.5\\ \\text{kJ} \\;\\Rightarrow\\; \\text{KP violated}' },
  ], result: '$W_{forfeited} = 2.5\\ \\text{kJ}$ — the direct transfer must be irreversible, and its forfeiture is the work the composite would have printed' },
  { kind: 'para', text: 'The mixing witness closes the census tour. Mix 1 kg of water at 300 K with 1 kg at 400 K in an insulated vessel, and the balance settles at exactly 350 K — the weighted average, because equal masses share the same specific heat. The energy ledger is airtight: the hot kilogram loses precisely what the cold one gains, and the combined 2 kg holds exactly the energy the two separate kilograms held apart. Yet the unmixing — one kilogram spontaneously climbing back to 400 K while the other sinks to 300 K — never happens, and no machine can make it happen as its only effect. The mixing entry of the census (here, the same substance at two temperatures) is the everyday face of the whole law: energy conserved, direction fixed.' },
  { kind: 'example', title: 'Mix 1 kg of water at 300 K with 1 kg at 400 K in an insulated vessel', steps: [
    'Sol. Split: one insulated vessel, no work door, shared cp — a pure mixing ledger.',
    'Take the energy balance: 1 × c × 300 + 1 × c × 400 = 2 × c × Tf; the specific heat cancels throughout.',
    'Now, the average: Tf = (300 + 400)/2 = 350 K exactly.',
    'So, the audit: the hot kilogram gave up c × 50, the cold one banked c × 50 — the ledger closes to the joule.',
    'Hence 350 K is the settled state, and the spontaneous re-split into 300 K and 400 K never comes: energy conserved, direction fixed.',
  ], answer: 'Tf = 350 K exactly — energy conserved, direction fixed' },
  { kind: 'callout', tone: 'insight', title: 'The forfeit is universal', text: 'Every real heat exchanger lives on the forfeit line. Design for a large temperature difference and the hardware is cheap — compact area, fast transfer — but the ladder charges you every cycle: each degree of mismatch is convertible work that will never exist. Design for infinitesimal differences and the quality loss vanishes, but the required area explodes toward infinity and the machine becomes unaffordable. Engineering lives on that trade, and the second law sets its price. When a plant’s efficiency is quoted, the finite-ΔT lines of its boiler and condenser are already inside the number.' },

  { kind: 'heading', text: 'The Honest Census as an Engineering Tool' },
  { kind: 'para', text: 'Now assemble the lesson into its working form. Between a source at 800 K and an ambient at 300 K, the reversible ceiling is 1 − 300/800 = 0.625 — 62.5% of every kilojoule of heat is convertible to work. An actual plant on the same pair of temperatures runs at 45%. The 17.5-point gap is not an abstraction; it is the honest census of the plant’s irreversibilities, itemized: combustion converting chemical energy to heat at finite rates, heat crossing finite gaps in the boiler and the condenser, friction in bearings and blades, the unrestrained leftovers of throttling. Every point of that gap is a charge against a line on the eight-entry sheet, and every design improvement is a point bought back.' },
  { kind: 'para', text: 'The census is what turns the direction law from a slogan into an instrument. The direction law says spontaneous processes are one-way; the quality ladder says why that matters and what it costs: each irreversibility drags energy down the ladder, and the rungs are priced in convertible work. This is why an engine designer audits the census the way an accountant audits a ledger — friction, finite-ΔT heat transfer, combustion, each charged in points of efficiency — and why the reversible ideal, though unreachable, is the only honest zero on the scale. Between 45% and 62.5% lies a whole discipline.' },
  { kind: 'para', text: 'One habit to carry forward from here. Whenever you meet a process, ask three questions in order: Is it quasi-static? Is it frictionless? Does heat cross only at infinitesimal differences? Three yes-answers and you are looking at the reversible ideal; any no, and the census names the entry and the ladder prices it in kilojoules. The next lesson builds the ceiling itself — the Carnot engine, the best cycle a pair of reservoirs allows — and its arithmetic is this lesson’s ladder run as a closed loop. The census you can now audit is the gap that the Carnot ceiling will bound from above.' },
  { kind: 'callout', tone: 'exam', title: 'The gap arithmetic is the exam workhorse', text: 'Ceiling versus actual: between 800 K and 300 K the ceiling is 62.5%; an engine at 45% carries a 17.5-point gap, and the question “where does the gap go?” expects census entries — friction, finite-ΔT heat transfer, combustion — with the internal/external classification attached. The quality ladder at a 300 K ambient (70 / 50 / 25 / 6.25) and the two witnesses (the 20.9 K stirring rise, the ΔT = 0 free expansion) are the pinned numbers to drill. OUR OWN phrasings throughout — the papers dress the same audit in fresh machines.' },
  { kind: 'terms', items: [
    { term: 'reversible process', def: 'a process whose undo restores both the system AND the surroundings exactly, with no other trace anywhere; demands quasi-static action, zero friction, and heat exchange only at infinitesimal temperature differences' },
    { term: 'irreversibility', def: 'any of the eight named causes that make the undo impossible; each degrades energy quality by an amount the ladder prices in convertible work' },
    { term: 'quasi-static process', def: 'a process traced through a continuous chain of equilibrium states; necessary for reversibility but not sufficient — a stirred tank is quasi-static and dissipative at once' },
    { term: 'unrestrained expansion', def: 'expansion into a vacuum or lower pressure with nothing to push; Q = 0, W = 0, ΔT = 0 for an ideal gas, and strictly one-way' },
    { term: 'finite-ΔT heat transfer', def: 'heat crossing a temperature gap; it forfeits Q(1 − T0/TH) of convertible work — 2.5 kJ for every 10 kJ dropped straight from 400 K to 300 K' },
    { term: 'energy quality', def: 'the work-convertible share of an energy transfer, 1 − T0/TH against the ambient; work is the highest-quality transfer and heat’s quality rides its temperature' },
    { term: 'dissipation', def: 'the conversion of work into low-temperature heat — stirring, friction, electrical resistance; the stirred tank banks 15 kJ at 320.9 K worth only 0.98 kJ of work' },
    { term: 'the reversal test', def: 'price an irreversibility by asking how much work the best reversible engine could recover from the damage; 0.98 kJ against 15 kJ convicts the stirring' },
    { term: 'internal vs external irreversibility', def: 'internal entries act inside the system boundary (paddle friction, combustion in the combustor); external ones cross it (heat leakage to the surroundings); the composite census of system plus surroundings is boundary-free' },
    { term: 'the eight-entry census', def: 'friction, unrestrained expansion, heat transfer through a finite temperature difference, mixing of different substances, combustion and chemical reaction, electrical resistance, inelastic deformation, shock waves' },
  ] },
  { kind: 'quiz', title: 'Checkpoint: the honest census', items: [
    {
      q: 'A process is called reversible exactly when…',
      options: [
        'the system returns to its initial state, however the surroundings end up',
        'system AND surroundings can both be restored to their initial states with no other trace anywhere',
        'it runs slowly enough to be quasi-static',
        'it involves no heat transfer at all',
        'its energy balance closes to zero',
      ],
      answer: 1,
      explain: 'The definition demands two parties: the system and the surroundings must both be restored, leaving no other trace anywhere in the universe. A stirred tank whose air stays warm while the surroundings keep the extra heat fails the test — reversibility is a property of the whole world, not of the system alone.',
    },
    {
      q: 'Which statement about quasi-static and reversible processes is TRUE?',
      options: [
        'quasi-static is necessary but not sufficient — a quasi-static process with friction is still irreversible',
        'quasi-static and reversible are two names for the same idea',
        'a process must be reversible before it can be quasi-static',
        'a slowly stirred tank is quasi-static and therefore reversible',
        'only piston devices can ever be quasi-static',
      ],
      answer: 0,
      explain: 'Slowness is one of the three honest conditions, but friction or finite-ΔT heat transfer can ride along at any speed. The stirred tank is the standing witness: quasi-static in its gentle stirring, dissipative to the last joule. Quasi-static describes how the path is traced; reversible asks whether the whole world can be un-run.',
    },
    {
      q: 'Which of these is NOT on the eight-entry census of irreversibilities?',
      options: [
        'unrestrained expansion',
        'electrical resistance',
        'frictionless quasi-static compression',
        'mixing of different substances',
        'shock waves',
      ],
      answer: 2,
      explain: 'The census names friction, unrestrained expansion, heat transfer through a finite temperature difference, mixing of different substances, combustion and chemical reaction, electrical resistance, inelastic deformation and shock waves. Frictionless quasi-static compression is the ideal the census is measured against — it appears on no irreversibility list.',
    },
    {
      q: 'Between a 600 K source and a 300 K ambient, the reversible ceiling for converting heat to work is',
      options: [
        '100% — energy is conserved, so all of it can become work',
        '62.5% — the rung just above',
        '25% — the rung just below',
        '6.25% — the bottom rung',
        '50% — half the heat can become work and half must be rejected at 300 K',
      ],
      answer: 4,
      explain: 'The ladder reads ηmax = 1 − T0/TH = 1 − 300/600 = 0.50. Per 100 kJ taken in at 600 K, 50 kJ is the work ceiling and 50 kJ must be rejected at the ambient. Conservation sets the book to balance; the second law alone fixes the split between the convertible and the rejected.',
    },
    {
      q: 'In the free-expansion witness — 1 kg of ideal gas doubling into a vacuum inside an insulated rigid tank — the temperature change is',
      options: [
        'a large rise — expanding gas always heats up',
        'a large drop — expanding gas always cools down',
        'exactly zero: Q = 0, W = 0, so Δu = 0 and ΔT = 0 for an ideal gas',
        'positive and proportional to the volume ratio',
        'undefined — the process is too violent to track',
      ],
      answer: 2,
      explain: 'Nothing crosses the boundary: the tank is insulated (Q = 0) and a vacuum offers nothing to push against (W = 0). So Δu = 0, and for an ideal gas internal energy depends on temperature alone, so ΔT = 0. Energy is conserved perfectly — and the process is still strictly one-way, which is the whole lesson of the witness.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'State the exact definition of a reversible process, naming both parties that must be restored and what must not remain.',
        solution: [
          'Sol. Split: the definition has two parties and a zero-residue clause.',
          'Take the parties: the system AND the surroundings must both return to their initial states.',
          'Now, the clause: no other trace anywhere — no stray heat, no spent work, no moved lever left over.',
          'Hence a process is reversible when both participants are restored exactly and the universe holds no receipt; anything less is irreversible by definition.',
        ],
        answer: 'system AND surroundings restored to their initial states with no other trace anywhere',
      },
      {
        q: 'Name the three honest conditions a fully reversible process must satisfy and state what each one prevents.',
        solution: [
          'Sol. Split: three conditions, three distinct failure modes.',
          'Take condition one: quasi-static tracing — it prevents finite gradients from scarring the path.',
          'Now, condition two: frictionless action — it prevents work being silently converted to heat at rubbing surfaces.',
          'Then condition three: heat exchange only at infinitesimal ΔT — it prevents the finite-ΔT forfeiture the ladder prices.',
          'Hence all three together define the reversible ideal; failing any one opens a named line of the census.',
        ],
        answer: 'quasi-static tracing, frictionless action, heat exchange only at infinitesimal ΔT — fail any one and the process is irreversible',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'A reservoir delivers heat at 1000 K to an engine that rejects to a 300 K ambient. Compute the reversible ceiling ηmax and the work ceiling per 100 kJ of heat.',
        solution: [
          'Sol. Split: the ladder formula first, then the per-100-kJ read.',
          'Take the ladder: ηmax = 1 − T0/TH = 1 − 300/1000 = 0.7 — a 70% ceiling.',
          'Now, the money: per 100 kJ of heat, Wmax = 100 × 0.7 = 70 kJ of work, with the remaining 30 kJ rejected at 300 K.',
          'Hence heat at 1000 K is top-rung quality: 70% convertible, the rest owed to the ambient.',
        ],
        answer: 'ηmax = 1 − 300/1000 = 70%; Wmax = 70 kJ per 100 kJ of heat',
      },
      {
        q: 'Same ambient (300 K), cooler source: heat arrives at 400 K. Compute the ceiling and the work ceiling per 100 kJ, and say where the difference from the 1000 K source went.',
        solution: [
          'Sol. Split: same formula, cooler rung.',
          'Take the ladder: ηmax = 1 − 300/400 = 0.25 — a 25% ceiling.',
          'Now, the money: per 100 kJ, Wmax = 25 kJ, and 75 kJ must be rejected at 300 K.',
          'So, the comparison: the 1000 K source offered 70 kJ per 100; the 400 K source offers 25 — the difference is not missing energy, it is quality the cooler source never had.',
          'Hence ranking reservoirs by temperature IS ranking them by worth, at a fixed ambient.',
        ],
        answer: 'ηmax = 1 − 300/400 = 25%; Wmax = 25 kJ per 100 kJ of heat',
      },
      {
        q: 'Two engines each take 100 kJ of heat: one supplied at 600 K, one at 320 K, both rejecting to a 300 K ambient. Compute each work ceiling.',
        solution: [
          'Sol. Split: two rungs of the same ladder.',
          'Take the 600 K engine: ηmax = 1 − 300/600 = 0.5, so Wmax = 100 × 0.5 = 50 kJ.',
          'Now, the 320 K engine: ηmax = 1 − 300/320 = 0.0625, so Wmax = 100 × 0.0625 = 6.25 kJ.',
          'So, the spread: identical heat quantity, 50 kJ against 6.25 kJ of convertible work.',
          'Hence the ladder, not the energy content, decides what heat at a temperature is good for.',
        ],
        answer: '50 kJ from the 600 K supply; 6.25 kJ from the 320 K supply (per 100 kJ each)',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Fifteen kilojoules of stirring work is delivered to 1 kg of air (cv = 0.718 kJ/kg·K) in an insulated rigid tank initially at 300 K. Compute ΔT and the final temperature, and state why the process cannot be reversible.',
        solution: [
          'Sol. Split: the insulated rigid tank strikes Q and any boundary work, keeping only the paddle door.',
          'Take the first law: Δu = 15 kJ — the shaft work banks entirely as internal energy.',
          'Now, the rise: ΔT = 15/(1 × 0.718) = 20.9 K, so the air settles at 300 + 20.9 = 320.9 K.',
          'So, the reversibility question: undoing requires pulling 15 kJ of heat out at about 320 K and re-forming it as work — the best reversible engine recovers only 0.98 kJ.',
          'Hence the stirring is irreversible: the surroundings cannot be restored, no matter how slowly the wheel turns.',
        ],
        answer: 'ΔT = 20.9 K; final 320.9 K — irreversible (only 0.98 kJ of the 15 kJ is recoverable)',
        figures: [{ caption: 'The paddle ledger for the fifteen-kilojoule stirring: Q = 0 with the work banking as a 20.9 K rise on 1 kg of air at cv = 0.718, from 300 K to a final 320.9 K — the whole bank now heat, priced at 0.98 kJ of recoverable work', svg: therm5BSolTank() }],
      },
      {
        q: 'The 1 kg of ideal gas from a 300 K compartment escapes into the evacuated half of the same insulated rigid tank, doubling its volume. Read the full ledger and classify the process.',
        solution: [
          'Sol. Split: a vacuum offers nothing to push, and insulation offers nothing to cross.',
          'Take the doors: Q = 0 (insulated), W = 0 (expansion into a vacuum) — the ledger has no entries.',
          'Now, the state: Δu = 0, so ΔT = 0 for the ideal gas; the gas ends at 300 K spread through the doubled volume.',
          'So, the classification: unrestrained expansion — the census entry whose ledger is perfectly empty.',
          'Hence energy conserved to the last joule and direction still one-way: the first law alone cannot explain the arrow.',
        ],
        answer: 'Q = 0, W = 0, Δu = 0, ΔT = 0 — unrestrained expansion, irreversible despite perfect conservation',
      },
      {
        q: 'Ten kilojoules of heat flows directly from a body at 400 K to a reservoir at 300 K. Compute the work a reversible engine would have earned between those temperatures, and name the census entry charged.',
        solution: [
          'Sol. Split: price the engine that could have been, then charge the entry that was.',
          'Take the ladder: between 400 K and 300 K the ceiling is 1 − 300/400 = 0.25.',
          'Now, the engine: 10 × 0.25 = 2.5 kJ of work forfeited when the heat fell straight through the gap.',
          'So, the charge: heat transfer through a finite temperature difference — 2.5 kJ of convertible work destroyed per 10 kJ moved.',
          'Hence the direct transfer is irreversible by prosecution: its reversal would power a Kelvin-Planck violator.',
        ],
        answer: '2.5 kJ forfeited per 10 kJ — heat transfer through a finite temperature difference',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'In an insulated vessel, 1 kg of water at 300 K is mixed with 1 kg at 400 K. Find the final temperature and state the two facts the mixing witness demonstrates.',
        solution: [
          'Sol. Split: one insulated vessel, shared cp, equal masses.',
          'Take the energy balance: 1 × c × 300 + 1 × c × 400 = 2 × c × Tf, so Tf = 350 K exactly.',
          'Now, fact one: energy is conserved — the hot kilogram’s c × 50 loss equals the cold one’s c × 50 gain.',
          'Now, fact two: the direction is fixed — the spontaneous re-split into 300 K and 400 K never happens.',
          'Hence 350 K, with the witness teaching both halves of the lesson at once: conservation without reversibility.',
        ],
        answer: 'Tf = 350 K; energy conserved AND direction fixed — the unmixing never happens',
      },
      {
        q: 'Classify as reversible or irreversible, naming the census entry where applicable: (a) a frictionless quasi-static compression with heat exchanged across a 0.001 K difference; (b) the same compression with dry piston-ring friction; (c) a shock wave forming ahead of a supersonic blade.',
        solution: [
          'Sol. Split: test each case against the three honest conditions.',
          'Take case (a): quasi-static, frictionless, infinitesimal ΔT — all three conditions hold, so it is reversible in the ideal limit.',
          'Now, case (b): the friction entry rides along — work converts to heat at the rings regardless of slowness, so it is irreversible.',
          'Then case (c): shock waves are on the census in their own name — an abrupt, dissipative front, irreversible.',
          'Hence one reversible ideal and two convicted processes, each with its census line named.',
        ],
        answer: '(a) reversible; (b) irreversible — friction; (c) irreversible — shock waves',
      },
      {
        q: 'A plant draws heat from an 800 K source and rejects to a 300 K ambient, converting 45% of the heat to work. Compute the reversible ceiling and the size of the gap, and name three census entries that live in that gap.',
        solution: [
          'Sol. Split: ceiling first, gap second, census third.',
          'Take the ladder: ηmax = 1 − 300/800 = 0.625 — a 62.5% ceiling.',
          'Now, the gap: 62.5 − 45 = 17.5 points of efficiency held by irreversibilities.',
          'So, the census: combustion and chemical reaction (internal), heat transfer through finite temperature differences in boiler and condenser (external across the boundary), and friction in bearings and blades (internal).',
          'Hence the 17.5-point gap is the plant’s honest census, itemized and ready for design work.',
        ],
        answer: 'ceiling 62.5%; actual 45%; gap 17.5 points — combustion, finite-ΔT heat transfer, friction',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'Run the full reversal test on the stirred tank: 15 kJ of work was dissipated into 1 kg of air now at 320.9 K, against a 300 K ambient. Compute the maximum recoverable work and deliver the verdict.',
        solution: [
          'Sol. Split: the test asks how much work the best reversible engine can win back.',
          'Take the bank: the tank holds 15 kJ of heat at TH = 320.9 K.',
          'Now, the ceiling: Wmax = 15 × (1 − 300/320.9) = 0.98 kJ.',
          'So, the comparison: 0.98 kJ recoverable against 15 kJ dissipated — even perfection returns a fraction.',
          'Hence the verdict: W_recoverable < W_dissipated, so the process is irreversible and the surroundings can never be restored.',
        ],
        answer: 'Wmax = 0.98 kJ < 15 kJ — irreversible; the surroundings can never be restored',
      },
      {
        q: 'A boiler–turbine–condenser plant is your system. Classify each irreversibility as internal or external: (a) combustion in the furnace inside the plant boundary; (b) heat leaking from the boiler shell to the surroundings across a finite difference; (c) paddle-style friction in the feed pump; (d) heat rejected at the condenser across a finite difference to cooling water outside the boundary.',
        solution: [
          'Sol. Split: the boundary is the plant — everything crossing it is external, everything acting inside is internal.',
          'Take (a): combustion happens inside the boundary — internal.',
          'Now, (b): the leak crosses the shell to the surroundings — external.',
          'Then (c): the pump’s friction acts inside the boundary — internal.',
          'Then (d): the rejection crosses the boundary to external cooling water across a finite gap — external.',
          'Hence internal: combustion and pump friction; external: the leak and the finite-ΔT rejection — and the composite census is the same either way you draw the line.',
        ],
        answer: '(a) internal; (b) external; (c) internal; (d) external',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Prosecute: 10 kJ flows directly from a 400 K body to a 300 K reservoir. Assume the direct transfer is reversible, couple its reverse against a reversible engine between the same temperatures, and show the Kelvin-Planck statement is violated. State the conclusion.',
        solution: [
          'Sol. Split: assume reversibility, build the composite, read the violation.',
          'Take the engine: it takes 10 kJ from the 400 K body, converts 10 × 0.25 = 2.5 kJ to work, and rejects 7.5 kJ to the reservoir.',
          'Now, run the assumed-reversible direct transfer backward: it lifts 10 kJ from the reservoir to the body with no other effect.',
          'So, the composite: the body nets zero, the reservoir nets −2.5 kJ, the surroundings hold +2.5 kJ of work — heat from ONE reservoir converted entirely to work.',
          'Now, the contradiction: that is exactly the device Kelvin-Planck forbids.',
          'Hence the assumption fails: the direct finite-ΔT transfer is irreversible, and its forfeiture is the 2.5 kJ the composite would have printed.',
        ],
        answer: 'the composite converts 2.5 kJ from a single reservoir entirely to work — KP violated — so the direct transfer is irreversible',
        figures: [{ caption: 'The prosecution composite: the reversible engine converts 2.5 of the 10 kilojoules to work while rejecting 7.5 to the reservoir, and coupled with the reversed direct transfer it would convert 2.5 kilojoules from one reservoir entirely into work — a Kelvin-Planck violation that convicts the direct transfer', svg: therm5BSolProsecution() }],
      },
      {
        q: 'Rank five heat banks by what their energy is worth against a 300 K ambient: heat delivered at 1000 K, 600 K, 400 K and 320 K (100 kJ each), and the stirred tank holding its actual 15 kJ bank at 320.9 K. Give the work ceiling of each.',
        solution: [
          'Sol. Split: four rungs of the ladder, then the tank’s own priced bank.',
          'Take the 1000 K bank: 100 × (1 − 300/1000) = 70 kJ.',
          'Now, the others: 600 K → 50 kJ; 400 K → 25 kJ; 320 K → 6.25 kJ per 100 kJ.',
          'Then the tank: its whole bank is 15 kJ at 320.9 K, worth 15 × (1 − 300/320.9) = 0.98 kJ of work.',
          'So, the ranking: 70 / 50 / 25 / 6.25 / 0.98 kJ — quality falls monotonically down the ladder, and dissipation lands at the bottom.',
          'Hence the census and the ladder are one tool: the eight entries push energy down, and the rungs price the push.',
        ],
        answer: '70 / 50 / 25 / 6.25 / 0.98 kJ (1000 / 600 / 400 / 320 K per 100 kJ; the tank’s full 15 kJ bank)',
        figures: [{ caption: 'The ranked ladder of the five banks: 70, 50, 25 and 6.25 kilojoules of work ceiling per 100 kilojoules of heat at 1000, 600, 400 and 320 kelvin, and the stirred tank’s whole 15 kilojoule bank worth 0.98 kilojoules — the quality descent the census drives', svg: therm5BSolLadder() }],
      },
    ] },
  ] },
  { kind: 'formula', name: 'Reversible ceiling (the quality ladder)', latex: '\\eta_{max} = 1 - \\frac{T_0}{T_H}', note: 'at T0 = 300 K: 1000 K → 70%, 600 K → 50%, 400 K → 25%, 320 K → 6.25%; the 800 K rung gives 62.5%' },
  { kind: 'formula', name: 'Paddle-wheel temperature rise', latex: '\\Delta T_{stir} = \\frac{W}{m\\,c_v}', note: '15 kJ into 1 kg of air at cv = 0.718 kJ/kg·K → ΔT = 20.9 K, final 320.9 K' },
  { kind: 'formula', name: 'Ideal-gas internal-energy change', latex: '\\Delta u = m\\,c_v\\,\\Delta T', note: 'the tank ledger: 15 kJ banks as a 20.9 K rise on 1 kg of air; free expansion banks 0 kJ as 0 K' },
  { kind: 'formula', name: 'Dissipated work lands at quality zero', latex: 'W_{dissipated} \\to \\text{quality } 0 \\text{ at } T_0', note: 'the stirred tank holds 15 kJ as heat at 320.9 K — worth 0.98 kJ of work, not 15' },
  { kind: 'formula', name: 'The reversal-test inequality', latex: 'W_{recoverable} < W_{dissipated} \\;\\Rightarrow\\; \\text{irreversible}', note: '0.98 kJ recoverable against 15 kJ dissipated convicts the stirring; the surroundings can never be restored' },
  { kind: 'formula', name: 'Finite-ΔT forfeited work', latex: 'W_{forfeited} = Q\\left(1 - \\frac{T_0}{T_{hot}}\\right)', note: '10 kJ dropped straight from 400 K to 300 K forfeits 2.5 kJ; the 800/300 engine ceiling is 62.5%' },
]

export const lessonTherm5B: Lesson = {
  id: 'therm-reversibility-honest-census',
  number: '5.2',
  title: 'Reversibility and Its Honest Census',
  concepts: [
    'reversible process', 'irreversibility', 'unrestrained expansion',
    'finite-ΔT heat transfer', 'quasi-static process', 'energy quality', 'dissipation',
  ],
  objectives: [
    'define reversibility exactly: system AND surroundings restored, no other trace anywhere',
    'separate quasi-static from reversible, with the stirred tank as the standing counterexample',
    'run the eight-entry irreversibility census and classify each entry as internal or external',
    'compute the quality ladder 1 − T0/TH at a 300 K ambient and rank reservoirs by it',
    'run the reversal test on the paddle-wheel witness and price the stirring at 0.98 kJ against 15 kJ',
    'explain why the direction law is a quality law and audit a plant’s efficiency gap with the census',
  ],
  prerequisites: ['therm-kelvin-planck-clausius-equivalent', 'therm-closed-system-energy-balance'],
  sources: ['thermo-ch05-ground'],
  blocks: therm5BBlocks,
}
