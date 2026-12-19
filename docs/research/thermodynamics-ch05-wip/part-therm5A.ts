import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat A — lesson 5.1 'Kelvin-Planck and Clausius, Equivalent'
 * Thermodynamics ch.5 'The Second Law' (the EXAM-GAP LANE RUN 37 fire).
 * Orchestrator-writes per the standing gateway-wall precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch05-wip/pin_check_thermo5.py (134/134
 * GREEN before prose) — one book, one number census, zero digit drift
 * across the chapter. The TS engine v-therm5A.ts recomputes every
 * derived line again (engine wins over prose).
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is
 * OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5A = {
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
const f5A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat A SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const therm5ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5A(x)}" y="${r5A(y)}" font-family="${f5A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm5ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5A.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r5A(x1)}" y1="${r5A(y1)}" x2="${r5A(x2)}" y2="${r5A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm5AArrow = (x1: number, y1: number, x2: number, y2: number, color = c5A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm5ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r5A(x2)},${r5A(y2)} ${r5A(bx + px * 4.5)},${r5A(by + py * 4.5)} ${r5A(bx - px * 4.5)},${r5A(by - py * 4.5)}" fill="${color}"/>`
}

const therm5ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r5A(x)}" y="${r5A(y)}" width="${r5A(w)}" height="${r5A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm5ABadge = (cx: number, cy: number, label: string, color: string, w = 130): string =>
  therm5ARrect(cx - w / 2, cy - 13, w, 26, 13, c5A.white, color, 1.6) +
  therm5ATxt(cx, cy + 4.5, label, 10.5, color, 'middle', '700')

const therm5ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the honest engine between two reservoirs */
const therm5AFig1 = (): string => {
  const p: string[] = []
  p.push(therm5ATxt(320, 26, 'THE HONEST ENGINE: QH = 500 kJ IN, W = 250 kJ OUT, QL = 250 kJ REJECTED', 12.5, c5A.tealInk, 'middle', '700'))
  // hot reservoir
  p.push(therm5ARrect(240, 56, 160, 52, 8, c5A.panel, c5A.red, 2.4))
  p.push(therm5ATxt(320, 78, 'hot reservoir TH', 12, c5A.ink, 'middle', '700'))
  p.push(therm5ATxt(320, 96, 'supplies QH = 500 kJ', 10.5, c5A.mid, 'middle'))
  // heat in
  p.push(therm5AArrow(320, 110, 320, 164, c5A.red, 2.8))
  p.push(therm5ATxt(332, 140, 'QH = 500 kJ', 11.5, c5A.red, 'start', '700'))
  // engine
  p.push(therm5ARrect(250, 166, 140, 80, 10, c5A.panel, c5A.tealInk, 2.6))
  p.push(therm5ATxt(320, 200, 'ENGINE', 13, c5A.tealInk, 'middle', '700'))
  p.push(therm5ATxt(320, 222, 'cycle device', 10.5, c5A.mid, 'middle'))
  // work out
  p.push(therm5AArrow(394, 206, 540, 206, c5A.amber, 3))
  p.push(therm5ATxt(467, 192, 'W = 250 kJ', 12, c5A.amber, 'middle', '700'))
  // heat out
  p.push(therm5AArrow(320, 248, 320, 302, c5A.blue, 2.8))
  p.push(therm5ATxt(332, 280, 'QL = 250 kJ', 11.5, c5A.blue, 'start', '700'))
  // cold reservoir
  p.push(therm5ARrect(240, 304, 160, 36, 6, c5A.panel, c5A.blue, 2.4))
  p.push(therm5ATxt(320, 326, 'cold reservoir TL', 11.5, c5A.ink, 'middle', '700'))
  // efficiency badge
  p.push(therm5ABadge(120, 206, 'η = 250/500 = 0.5', c5A.teal, 150))
  p.push(therm5ATxt(120, 244, 'half the heat becomes work,', 10.5, c5A.mid, 'middle'))
  p.push(therm5ATxt(120, 262, 'half is rejected below', 10.5, c5A.mid, 'middle'))
  // bottom strip
  p.push(therm5ATxt(320, 350, 'the ledger must close: QH = W + QL — 500 = 250 + 250', 11.5, c5A.mid, 'middle'))
  return therm5ASvg(640, 360, 'The honest heat engine: a hot reservoir supplies 500 kilojoules to a cycle engine that delivers 250 kilojoules of work and rejects 250 kilojoules to a cold reservoir, with the efficiency badge reading 250 over 500 equals 0.5 and the closing line QH equals W plus QL', p)
}

/* Fig 2 — the PMM2 cross-out */
const therm5AFig2 = (): string => {
  const p: string[] = []
  p.push(therm5ATxt(320, 26, 'PERPETUUM MOBILE OF THE SECOND KIND: THE QL = 0 ENGINE, CROSSED OUT', 12.5, c5A.tealInk, 'middle', '700'))
  // single reservoir
  p.push(therm5ARrect(240, 56, 160, 52, 8, c5A.panel, c5A.red, 2.4))
  p.push(therm5ATxt(320, 78, 'ONE reservoir TH', 12, c5A.ink, 'middle', '700'))
  p.push(therm5ATxt(320, 96, 'supplies QH = 500 kJ', 10.5, c5A.mid, 'middle'))
  // heat in
  p.push(therm5AArrow(320, 110, 320, 148, c5A.red, 2.8))
  p.push(therm5ATxt(332, 132, 'QH = 500 kJ', 11.5, c5A.red, 'start', '700'))
  // claimed engine with the red X
  p.push(therm5ARrect(250, 150, 140, 80, 10, c5A.panel, c5A.tealInk, 2.6))
  p.push(therm5ATxt(320, 184, 'CLAIMED ENGINE', 12, c5A.tealInk, 'middle', '700'))
  p.push(therm5ATxt(320, 206, 'η = 1.0 claimed', 11, c5A.red, 'middle', '700'))
  p.push(therm5ALine(256, 156, 384, 224, c5A.red, 4))
  p.push(therm5ALine(384, 156, 256, 224, c5A.red, 4))
  // work out
  p.push(therm5AArrow(394, 190, 560, 190, c5A.amber, 3))
  p.push(therm5ATxt(477, 176, 'W = 500 kJ = QH', 11.5, c5A.amber, 'middle', '700'))
  // the zero rejection
  p.push(therm5ATxt(320, 250, 'QL = 0 — nothing rejected, nothing owed', 11.5, c5A.red, 'middle', '700'))
  // bottom strip
  p.push(therm5ATxt(320, 280, 'first law: legal (500 = 500). second law: illegal — KP forbids it', 11.5, c5A.mid, 'middle'))
  return therm5ASvg(640, 300, 'The perpetuum mobile of the second kind crossed out: one reservoir supplies 500 kilojoules to a claimed engine with efficiency 1.0 that delivers all 500 as work and rejects nothing, with a large red cross over the engine and the note that the first law closes but Kelvin-Planck forbids it', p)
}

/* Fig 3 — the forward composite (KP violator drives an ordinary refrigerator) */
const therm5AFig3 = (): string => {
  const p: string[] = []
  p.push(therm5ATxt(320, 26, 'THE FORWARD CHAIN: A PMM2 ENGINE DRIVING AN ORDINARY REFRIGERATOR', 12.5, c5A.tealInk, 'middle', '700'))
  // hot reservoir
  p.push(therm5ARrect(230, 52, 180, 48, 6, c5A.panel, c5A.red, 2.4))
  p.push(therm5ATxt(320, 72, 'hot reservoir TH', 12, c5A.ink, 'middle', '700'))
  p.push(therm5ATxt(320, 90, 'net +400 kJ (received)', 10.5, c5A.red, 'middle', '700'))
  // engine E
  p.push(therm5ARrect(150, 150, 120, 80, 10, c5A.panel, c5A.tealInk, 2.6))
  p.push(therm5ATxt(210, 182, 'E (claimed)', 12, c5A.tealInk, 'middle', '700'))
  p.push(therm5ATxt(210, 202, 'PMM2: W = 600', 11, c5A.amber, 'middle', '700'))
  p.push(therm5ATxt(210, 220, 'QL = 0', 10.5, c5A.mid, 'middle'))
  // refrigerator R
  p.push(therm5ARrect(370, 150, 130, 80, 10, c5A.panel, c5A.blue, 2.2))
  p.push(therm5ATxt(435, 182, 'R (real fridge)', 12, c5A.blue, 'middle', '700'))
  p.push(therm5ATxt(435, 202, 'lifts QL = 400', 11, c5A.ink, 'middle'))
  p.push(therm5ATxt(435, 220, 'COP = 2/3 ≈ 0.6667', 10.5, c5A.mid, 'middle'))
  // flows
  p.push(therm5AArrow(210, 102, 210, 148, c5A.red, 2.8))
  p.push(therm5ATxt(222, 128, 'QH = 600 taken', 11, c5A.red, 'start', '700'))
  p.push(therm5AArrow(272, 190, 368, 190, c5A.amber, 2.8))
  p.push(therm5ATxt(320, 176, 'W = 600 kJ', 11.5, c5A.amber, 'middle', '700'))
  p.push(therm5AArrow(435, 148, 435, 102, c5A.red, 2.8))
  p.push(therm5ATxt(447, 128, 'QR = 1000 rejected', 11, c5A.red, 'start', '700'))
  p.push(therm5AArrow(435, 298, 435, 232, c5A.blue, 2.8))
  p.push(therm5ATxt(447, 266, 'QL = 400 lifted', 11, c5A.blue, 'start', '700'))
  // cold reservoir
  p.push(therm5ARrect(370, 300, 130, 40, 6, c5A.panel, c5A.blue, 2.4))
  p.push(therm5ATxt(435, 324, 'TL (cold)', 11.5, c5A.ink, 'middle', '700'))
  // composite ledger card
  p.push(therm5ARrect(40, 246, 260, 104, 8, c5A.white, c5A.sep, 1.6))
  const rows: Array<{ y: number; s: string; c: string; b?: string }> = [
    { y: 272, s: 'composite ledger:', c: c5A.tealInk, b: '700' },
    { y: 294, s: 'TH: 600 − 1000 = −400 (gains)', c: c5A.ink },
    { y: 316, s: 'TL: +400 taken', c: c5A.ink },
    { y: 338, s: 'work: 600 − 600 = 0', c: c5A.amber, b: '700' },
  ]
  for (const row of rows) {
    p.push(therm5ATxt(56, row.y, row.s, 11.5, row.c, 'start', row.b ?? '400'))
  }
  // verdict
  p.push(therm5ATxt(320, 366, 'net effect: 400 kJ moved cold to hot with zero work — Clausius violated', 11.5, c5A.red, 'middle', '700'))
  return therm5ASvg(640, 380, 'The forward equivalence chain: a claimed engine takes 600 kilojoules from the hot reservoir and converts it all to work, driving an ordinary refrigerator that lifts 400 kilojoules from the cold reservoir and rejects 1000 back to the hot one; the ledger card reads TH minus 400, TL plus 400, work zero, so 400 kilojoules moves cold to hot with no work — Clausius violated', p)
}

/* Fig 4 — the converse composite (Clausius violator coupled to an honest engine) */
const therm5AFig4 = (): string => {
  const p: string[] = []
  p.push(therm5ATxt(320, 26, 'THE CONVERSE: A CLAUSIUS VIOLATOR COUPLED TO AN HONEST ENGINE', 12.5, c5A.tealInk, 'middle', '700'))
  p.push(therm5ATxt(320, 46, 'ledger: E takes 600 · V returns E’s 400 rejection · TL nets 0 · TH nets 200 taken', 11, c5A.mid, 'middle'))
  // hot reservoir
  p.push(therm5ARrect(230, 60, 180, 48, 6, c5A.panel, c5A.red, 2.4))
  p.push(therm5ATxt(320, 80, 'hot reservoir TH', 12, c5A.ink, 'middle', '700'))
  p.push(therm5ATxt(320, 98, 'net: 200 kJ taken', 10.5, c5A.red, 'middle', '700'))
  // violator V
  p.push(therm5ARrect(120, 158, 130, 80, 10, c5A.panel, c5A.violet, 2.4))
  p.push(therm5ATxt(185, 190, 'V (violator)', 12, c5A.violet, 'middle', '700'))
  p.push(therm5ATxt(185, 210, 'moves 400 cold to hot', 10.5, c5A.ink, 'middle'))
  p.push(therm5ATxt(185, 228, 'at zero work', 10.5, c5A.red, 'middle', '700'))
  // honest engine E
  p.push(therm5ARrect(370, 158, 130, 80, 10, c5A.panel, c5A.tealInk, 2.6))
  p.push(therm5ATxt(435, 190, 'E (honest)', 12, c5A.tealInk, 'middle', '700'))
  p.push(therm5ATxt(435, 210, 'QH = 600, η = 1/3', 10.5, c5A.ink, 'middle'))
  p.push(therm5ATxt(435, 228, 'W = 200 out', 10.5, c5A.amber, 'middle', '700'))
  // flows
  p.push(therm5AArrow(185, 156, 185, 110, c5A.red, 2.8))
  p.push(therm5ATxt(197, 134, 'returns 400 to TH', 10.5, c5A.red, 'start', '700'))
  p.push(therm5AArrow(435, 156, 435, 110, c5A.red, 2.8))
  p.push(therm5ATxt(447, 134, 'QH = 600 taken', 10.5, c5A.red, 'start', '700'))
  p.push(therm5AArrow(504, 198, 600, 198, c5A.amber, 2.8))
  p.push(therm5ATxt(552, 184, 'W = 200 kJ', 11.5, c5A.amber, 'middle', '700'))
  p.push(therm5AArrow(185, 306, 185, 240, c5A.blue, 2.8))
  p.push(therm5ATxt(197, 274, 'QL = 400 lifted', 10.5, c5A.blue, 'start', '700'))
  p.push(therm5AArrow(435, 240, 435, 306, c5A.blue, 2.8))
  p.push(therm5ATxt(423, 274, 'QL = 400 rejected', 10.5, c5A.blue, 'end', '700'))
  // cold reservoir
  p.push(therm5ARrect(230, 308, 180, 40, 6, c5A.panel, c5A.blue, 2.4))
  p.push(therm5ATxt(320, 332, 'cold reservoir TL', 11.5, c5A.ink, 'middle', '700'))
  // verdict
  p.push(therm5ATxt(320, 354, 'composite: TL nets 0 — TH nets 200 kJ taken — W = 200 kJ delivered', 11.5, c5A.ink, 'middle', '700'))
  p.push(therm5ATxt(320, 374, 'a single-reservoir engine converting all of it → PMM2', 11.5, c5A.red, 'middle', '700'))
  return therm5ASvg(640, 388, 'The converse chain: a Clausius violator moves 400 kilojoules from the cold reservoir to the hot one at zero work while an honest engine takes 600 from the hot reservoir, rejects 400 to the cold one and delivers 200 of work; the violator returns that 400 rejection to the hot reservoir, so the composite takes a net 200 kilojoules from one reservoir and converts it all to work — a PMM2', p)
}

/* ------------------------------------------------------------------ */
/* exercise solution figures                                           */
/* ------------------------------------------------------------------ */

/* Sol fig — the forward composite, compact */
const therm5ASolComposite = (): string => {
  const p: string[] = []
  p.push(therm5ATxt(300, 26, 'THE FORWARD COMPOSITE, SOLVED: 400 kJ COLD TO HOT AT ZERO WORK', 12, c5A.tealInk, 'middle', '700'))
  // hot reservoir
  p.push(therm5ARrect(80, 50, 440, 40, 6, c5A.panel, c5A.red, 2.4))
  p.push(therm5ATxt(300, 68, 'TH: 600 taken · 1000 returned (net +400)', 11, c5A.ink, 'middle', '700'))
  // engine E
  p.push(therm5ARrect(80, 120, 120, 70, 8, c5A.panel, c5A.tealInk, 2.4))
  p.push(therm5ATxt(140, 148, 'E: PMM2', 12, c5A.tealInk, 'middle', '700'))
  p.push(therm5ATxt(140, 168, 'W = 600, QL = 0', 10.5, c5A.ink, 'middle'))
  // refrigerator R
  p.push(therm5ARrect(400, 120, 120, 70, 8, c5A.panel, c5A.blue, 2.2))
  p.push(therm5ATxt(460, 148, 'R: real fridge', 12, c5A.blue, 'middle', '700'))
  p.push(therm5ATxt(460, 168, 'COP = 2/3 ≈ 0.6667', 10.5, c5A.ink, 'middle'))
  // flows
  p.push(therm5AArrow(140, 92, 140, 118, c5A.red, 2.6))
  p.push(therm5ATxt(152, 108, '600', 10.5, c5A.red, 'start', '700'))
  p.push(therm5AArrow(202, 155, 398, 155, c5A.amber, 2.6))
  p.push(therm5ATxt(300, 142, 'W = 600', 11.5, c5A.amber, 'middle', '700'))
  p.push(therm5AArrow(460, 118, 460, 92, c5A.red, 2.6))
  p.push(therm5ATxt(472, 108, '1000', 10.5, c5A.red, 'start', '700'))
  p.push(therm5AArrow(460, 192, 460, 240, c5A.blue, 2.6))
  p.push(therm5ATxt(472, 220, '400 lifted', 10.5, c5A.blue, 'start', '700'))
  // cold reservoir
  p.push(therm5ARrect(400, 242, 120, 34, 6, c5A.panel, c5A.blue, 2.4))
  p.push(therm5ATxt(460, 263, 'TL: +400 taken', 10.5, c5A.ink, 'middle', '700'))
  // verdict
  p.push(therm5ATxt(300, 290, 'composite: 400 kJ cold to hot at zero work — Clausius violated', 11.5, c5A.red, 'middle', '700'))
  return therm5ASvg(600, 300, 'The forward composite solved: the claimed engine takes 600 kilojoules from the hot reservoir and delivers 600 of work with zero rejection, the refrigerator uses it to lift 400 from the cold reservoir and reject 1000 back, and the verdict line reads 400 kilojoules moved cold to hot at zero work, a Clausius violation', p)
}

/* Sol fig — the converse loop, compact */
const therm5ASolLoop = (): string => {
  const p: string[] = []
  p.push(therm5ATxt(300, 26, 'THE CONVERSE LOOP, SOLVED: ONE RESERVOIR FEEDS ALL 200 kJ', 12, c5A.tealInk, 'middle', '700'))
  // hot reservoir
  p.push(therm5ARrect(80, 50, 440, 40, 6, c5A.panel, c5A.red, 2.4))
  p.push(therm5ATxt(300, 68, 'TH: net 200 kJ taken (600 out, 400 back)', 11, c5A.ink, 'middle', '700'))
  // violator V
  p.push(therm5ARrect(80, 120, 120, 70, 8, c5A.panel, c5A.violet, 2.4))
  p.push(therm5ATxt(140, 148, 'V: violator', 12, c5A.violet, 'middle', '700'))
  p.push(therm5ATxt(140, 168, '400 cold to hot, W = 0', 10.5, c5A.ink, 'middle'))
  // honest engine E
  p.push(therm5ARrect(400, 120, 120, 70, 8, c5A.panel, c5A.tealInk, 2.4))
  p.push(therm5ATxt(460, 148, 'E: η = 1/3', 12, c5A.tealInk, 'middle', '700'))
  p.push(therm5ATxt(460, 168, 'QH = 600, W = 200', 10.5, c5A.ink, 'middle'))
  // flows
  p.push(therm5AArrow(140, 118, 140, 92, c5A.red, 2.6))
  p.push(therm5ATxt(152, 108, 'returns 400', 10.5, c5A.red, 'start', '700'))
  p.push(therm5AArrow(460, 118, 460, 92, c5A.red, 2.6))
  p.push(therm5ATxt(472, 108, '600', 10.5, c5A.red, 'start', '700'))
  p.push(therm5AArrow(522, 155, 588, 155, c5A.amber, 2.6))
  p.push(therm5ATxt(555, 142, 'W = 200', 10.5, c5A.amber, 'middle', '700'))
  p.push(therm5AArrow(140, 192, 140, 240, c5A.blue, 2.6))
  p.push(therm5ATxt(152, 220, 'takes 400', 10.5, c5A.blue, 'start', '700'))
  p.push(therm5AArrow(460, 192, 460, 240, c5A.blue, 2.6))
  p.push(therm5ATxt(448, 220, 'rejects 400', 10.5, c5A.blue, 'end', '700'))
  // cold reservoir
  p.push(therm5ARrect(220, 242, 160, 34, 6, c5A.panel, c5A.blue, 2.4))
  p.push(therm5ATxt(300, 263, 'TL: net 0 (400 in, 400 out)', 10.5, c5A.ink, 'middle', '700'))
  // verdict
  p.push(therm5ATxt(300, 290, 'TL nets 0 — TH feeds all 200 — a single-reservoir PMM2', 11.5, c5A.red, 'middle', '700'))
  return therm5ASvg(600, 300, 'The converse loop solved: the violator moves 400 kilojoules cold to hot at zero work and returns the engine’s 400 rejection to the hot reservoir, the cold reservoir nets zero, and the composite takes a net 200 kilojoules from the single hot reservoir converting all of it to work', p)
}

/* Sol fig — the generalized converse proof */
const therm5ASolGeneral = (): string => {
  const p: string[] = []
  p.push(therm5ATxt(300, 26, 'THE GENERAL CONVERSE: ANY η, SAME CONTRADICTION', 12, c5A.tealInk, 'middle', '700'))
  // general claim card
  p.push(therm5ARrect(40, 52, 520, 88, 8, c5A.panel, c5A.sep, 1.8))
  p.push(therm5ATxt(58, 76, 'general claim: any honest engine takes QH, rejects QL, delivers W = η·QH;', 11, c5A.ink, 'start'))
  p.push(therm5ATxt(58, 98, 'a Clausius violator returns its QL to TH, so TL nets 0.', 11, c5A.ink, 'start'))
  p.push(therm5ATxt(58, 120, 'composite: TH nets W taken, work W delivered from ONE reservoir — PMM2.', 11, c5A.red, 'start', '700'))
  // pinned instance card
  p.push(therm5ARrect(40, 152, 520, 64, 8, c5A.white, c5A.tealInk, 2))
  p.push(therm5ATxt(58, 178, 'pinned instance: QH = 600 kJ, η = 1/3', 11.5, c5A.ink, 'start', '700'))
  p.push(therm5ATxt(58, 200, '→ W = η·QH = 200 kJ, all from the single reservoir — KP violated', 11.5, c5A.teal, 'start', '700'))
  // closing line
  p.push(therm5ATxt(300, 246, 'the shape of the proof never changes — only the numbers do', 11.5, c5A.mid, 'middle'))
  return therm5ASvg(600, 260, 'The generalized converse proof in two cards: any honest engine with efficiency eta delivers eta times QH as work and rejects QL, the violator returns that rejection so the cold reservoir nets zero and the composite converts eta times QH entirely from one reservoir, with the pinned instance 600 kilojoules and one third giving 200 kilojoules', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const therm5ABlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'The Direction Question' },
  { kind: 'para', text: 'The first law of thermodynamics prices every ledger perfectly and yet is silent on the one question that organizes this whole chapter: which way does anything actually go? Energy is conserved when a hot cup of coffee warms the room — and energy would be conserved, to the same joule, if the room spontaneously warmed the coffee. Energy is conserved as a gas fills an evacuated tank, and energy would be conserved as the gas voluntarily crowds itself back into one corner. Nothing in the balance Q − W = ΔU prefers cooling to warming or spreading to gathering. Yet the coffee cools every time and never the reverse, and no engineer has ever built the machine that un-spills the heat. Direction is a second, independent law — and this lesson states it twice, then proves the two statements are the same law wearing different clothes.' },
  { kind: 'para', text: 'The question was framed in 1824, when a young French engineer asked how much work heat can possibly yield and answered with an ideal engine that no real machine can beat. It was formalized in 1850, when the German physicist recast the answer as two plain prohibitions — one about engines, one about heat flowing uphill — and proved that each implies the other. Everything in modern thermodynamics that says “this process cannot happen” descends from those two statements and that proof. The plan of this lesson: read the engine ledger, state both prohibitions exactly, meet the impossible machine each one forbids, run the equivalence chain forward and backward with pinned numbers, and end at the register that turns the whole law into arithmetic — the coefficient of performance and the efficiency ceiling.' },
  { kind: 'para', text: 'The engine ledger first, because every statement in this lesson is written in its currency. A cycle device operating between two reservoirs takes heat $Q_H$ from the hot reservoir, delivers net work $W$ to the surroundings, and rejects heat $Q_L$ to the cold reservoir — and because the device cycles, its internal energy returns to its starting value every round, so the ledger must close: energy in equals energy out. Our reference machine for the whole chapter is the honest engine: it takes 500 kJ from the hot reservoir, delivers 250 kJ of work, and rejects 250 kJ. Its thermal efficiency — the fraction of the heat converted to work — is one half. No engine in history has run with zero rejection; that absence is not an engineering failure but a law of nature, and naming it precisely is the next section’s work.' },
  { kind: 'equation', latex: '\\eta = \\frac{W}{Q_H} \\tag{1}', note: 'the honest engine: 250/500 = 0.5 — half the heat converted, half rejected; every engine audit starts here' },
  { kind: 'figure', svg: therm5AFig1(), caption: 'The honest engine between its two reservoirs: 500 kJ arrives from the hot side, 250 kJ leaves as shaft work and 250 kJ is rejected to the cold side, with the efficiency badge reading 0.5 and the closing line QH = W + QL.' },
  { kind: 'example', title: 'The honest engine: QH = 500 kJ taken from a hot reservoir, W = 250 kJ delivered. Close the ledger and price the efficiency.', steps: [
    'Sol. Split: one cycle device, two reservoirs, three energy doors — read them off.',
    'Take the closing line: QH = W + QL, so 500 = 250 + QL and QL = 250 kJ rejected.',
    'Now, the efficiency: η = W/QH = 250/500 = 0.5 — half the heat becomes work.',
    'Check: the device cycles, so ΔU = 0 every round and the ledger closes exactly — 500 in, 250 + 250 out.',
    'Hence the honest engine: 500 kJ in, 250 kJ of work, 250 kJ rejected, η = 0.5 — the reference machine for every chain in this lesson.',
  ], answer: 'QL = 250 kJ rejected; η = W/QH = 0.5' },
  { kind: 'callout', tone: 'historical', title: 'Two statements, twenty-six years apart', text: '1824: Sadi Carnot publishes Réflexions sur la puissance motrice du feu and asks the ceiling question — how much work can heat yield — answering with the ideal reversible engine. 1850: Rudolf Clausius formalizes the answer into the two statements this lesson proves equivalent (and in 1865 coins entropy). The exam register still prices the 1824/1850 pair: our renderings of the statements are our own, but the statements themselves are the field’s shared property.' },

  { kind: 'heading', text: 'The Two Statements' },
  { kind: 'para', text: 'The second law can be said in two ways because there are two natural ways to try to cheat it. The engine cheat: build a machine that eats heat and gives back nothing but work — no rejection, no cold reservoir, no waste. The refrigerator cheat: build a machine that moves heat from cold to hot and asks nothing in return — no work, no other effect anywhere. Each prohibition is a full statement of the second law, and each is named for the tradition that stated it best. Read them twice; every word is load-bearing.' },
  { kind: 'callout', tone: 'definition', title: 'The Kelvin-Planck statement', text: 'No cycle device can receive heat from a single reservoir and convert it all to net work. Every word matters: a cycle device (it returns to its initial state each round), a single reservoir (one temperature source, no cold sink), all to net work (nothing rejected). Engines between two reservoirs that convert only part of their heat are perfectly legal — the statement outlaws the zero-rejection machine.' },
  { kind: 'callout', tone: 'definition', title: 'The Clausius statement', text: 'No cycle device can move heat from a colder body to a hotter body as its only effect. The last clause does the work: refrigerators move heat uphill all day, but they leave effects behind — work consumed, heat rejected somewhere warmer still. The statement forbids the free ride: the uphill transfer with literally nothing else changed anywhere.' },
  { kind: 'para', text: 'The machine each statement forbids has a name: the perpetuum mobile of the second kind, PMM2 for short — a device that violates the second law while violating nothing in the first. Distinguish it carefully from its cousin, the perpetuum mobile of the first kind (PMM1), which creates energy out of nothing and fails the first-law ledger outright. The PMM2 ledger closes perfectly; that is exactly what makes it seductive and exactly why a second law is needed at all. A claimed engine taking 500 kJ from one reservoir and delivering 500 kJ of work is bookkeeping-perfect — and outlawed by a single word: all.' },
  { kind: 'equation', latex: 'Q_H = W + Q_L \\tag{2}', note: 'the honest engine closes it: 500 = 250 + 250; a claimed QL = 0 collapses the ledger into a PMM2' },
  { kind: 'figure', svg: therm5AFig2(), caption: 'The PMM2 cross-out: a claimed engine takes 500 kJ from one reservoir and delivers all 500 as work with QL = 0 — the first-law ledger closes perfectly, the red cross is the second law speaking.' },
  { kind: 'callout', tone: 'warn', title: 'PMM2 is first-law-legal, and that is the point', text: 'A claimed engine with QH = 500 kJ, W = 500 kJ and QL = 0 has η = 1.0 and a perfectly balanced ledger: energy in 500 equals energy out 500, nothing created, nothing destroyed. The first law has no complaint. The second law does: a cycle device receiving heat from a single reservoir and converting it all to net work is exactly what the Kelvin-Planck statement forbids. This is why the second law exists as a separate law — conservation alone cannot see the crime.' },
  { kind: 'para', text: 'The two statements look like they police different machines — one about engines and work, one about refrigerators and uphill heat — and a skeptic could ask why either should constrain the other. The next two sections answer with chains of ordinary devices: assume one statement false, couple the outlaw to a perfectly legal machine, and the composite is the other statement’s outlaw. The numbers are pinned throughout — 600 kJ chains, 400 kJ lifts, COP of 2/3 — because the equivalence is not a verbal trick but an arithmetic one.' },

  { kind: 'heading', text: 'Reading the Ledgers: Engines and Reversed Devices' },
  { kind: 'para', text: 'Run any cycle device backwards and its ledger reverses: the engine that took heat and gave work becomes, run backwards, a device that consumes work and pumps heat uphill — the refrigerator and the heat pump. Same hardware, reversed doors. A refrigerator is judged by what you get per unit of work paid: heat lifted from the cold space per kilojoule of work, the coefficient of performance. A heat pump is the same machine judged by the other door: heat delivered to the warm room per kilojoule paid. Both COPs can exceed 1 — legally, always — because a COP is not an efficiency; the machine is moving heat, not making it.' },
  { kind: 'table', caption: 'The three ledgers of one hardware family — the engine and its two reversed guises, each with its pinned register', head: ['Device', 'Input', 'Output', 'Figure of merit', 'The pinned register'], rows: [
    ['Heat engine', 'QH = 500 kJ from TH', 'W = 250 kJ out; QL = 250 kJ rejected', 'η = W/QH', 'η = 250/500 = 0.5'],
    ['Refrigerator', 'W = 8 kW in', 'QL = 20 kW lifted from the cold space', 'COP_R = QL/W', 'COP_R = 20/8 = 2.5; QH = 28 kW'],
    ['Heat pump', 'W = 8 kW in', 'QH = 28 kW delivered to the warm room', 'COP_HP = QH/W', 'COP_HP = 28/8 = 3.5 = COP_R + 1'],
  ] },
  { kind: 'equation', latex: 'COP_R = \\frac{Q_L}{W}, \\quad COP_{HP} = \\frac{Q_H}{W} = COP_R + 1 \\tag{3}', note: 'the pinned register: W = 8, QL = 20 → COP_R = 2.5, QH = 28, COP_HP = 3.5; the reversed honest engine: 2.0 and 1.0' },
  { kind: 'para', text: 'The identity COP_HP = COP_R + 1 is worth a slow read, because it is the reversed-device version of the closing line QH = W + QL. The two COPs share the same denominator — the same work input W buys the machine — but count different numerators: the refrigerator credits the heat lifted QL, the heat pump credits the heat delivered QH, and those differ by exactly the work input itself. So the heat-pump COP is always the refrigerator COP plus one, whatever the hardware. Divide the honest ledger by W and you get the same identity in efficiency clothing: 1/η = QH/W is the heat-pump COP of the reversed machine, and QL/W = 1/η − 1 is its refrigerator COP.' },
  { kind: 'example', title: 'The reversed honest engine: the 500/250/250 machine run backwards. Read both COPs.', steps: [
    'Sol. Split: reverse every door — work now goes in, heat moves uphill.',
    'Take the reversed ledger: W = 250 kJ in; the machine lifts QL = 250 kJ from the cold side and delivers QH = 500 kJ to the hot side.',
    'Now, the two COPs: COP_HP = QH/W = 500/250 = 2.0 and COP_R = QL/W = 250/250 = 1.0.',
    'Check: COP_HP = COP_R + 1 — 2.0 = 1.0 + 1 ✓; also COP_HP = 1/η = 1/0.5 = 2.0 ✓.',
    'Hence the reversed honest engine: COP_HP = 2.0, COP_R = 1.0 — the same hardware, the two figures of merit one apart.',
  ], answer: 'COP_HP = 2.0; COP_R = 1.0 (= 2.0 − 1)' },
  { kind: 'para', text: 'Notice what the reversed register quietly reveals: work is the universal currency that connects every device in this lesson. The engine produces it from heat; the refrigerator and heat pump consume it to move heat uphill; and the equivalence chains trade in nothing else — the assumed outlaw manufactures free work, the legal partner spends it, and the composite reads its verdict in work alone. That is why the same 8/20/28 register can be read three ways, why the +1 identity needs no new hardware to prove, and why the reversed honest engine (COP_HP = 2.0, COP_R = 1.0) is just the 500/250/250 machine seen in a mirror. Keep the work door at the center of every ledger you draw in this chapter and the signs will never mislead you; lose track of which way work crosses the boundary and every COP and efficiency in the lesson becomes ambiguous. The exercises below ride exactly this discipline.' },
  { kind: 'callout', tone: 'insight', title: 'A COP above 1 is not a violation', text: 'Efficiency is capped below 1 because converting heat to work destroys the heat’s availability; COP is not capped at all, because moving heat is not converting it. The pinned refrigerator moves 20 kW for 8 kW of work — COP 2.5 — and every domestic fridge and air conditioner beats 1 routinely. The second law caps the REVERSED machines too, but the cap sits elsewhere: no refrigerator moves heat uphill for free (Clausius), and lesson 5.3 prices the minimum work per kilojoule lifted between given temperatures.' },

  { kind: 'heading', text: 'The Equivalence, Run Forward (KP → Clausius)' },
  { kind: 'para', text: 'Now the first chain, run with the pinned numbers. Assume a KP violator exists: an engine E that takes 600 kJ from a single hot reservoir and converts every joule to work — QL = 0, the machine the Kelvin-Planck statement forbids. Do not build it; assume it, the way a proof by contradiction always does. Couple it to the most ordinary refrigerator you can draw — nothing exotic, a mundane COP of 2/3 — and watch the composite violate the other statement. The chain is four moves, each arithmetic you could do aloud.' },
  { kind: 'derivation', title: 'If KP fell, Clausius would fall — the forward chain', statement: 'Assume a KP violator exists: an engine E taking QH = 600 kJ from a single hot reservoir and converting all of it to work. Couple it to an ordinary refrigerator R and show the composite moves heat cold-to-hot with no other effect.', steps: [
    { label: 'Assume the KP violator', explanation: 'Engine E draws QH = 600 kJ from the hot reservoir TH and delivers W = 600 kJ with QL = 0 — precisely the device the Kelvin-Planck statement forbids. Assume it exists for contradiction.', formula: 'Q_H = 600\\ \\text{kJ}, \\quad W = 600\\ \\text{kJ}, \\quad Q_L = 0' },
    { label: 'Buy an ordinary refrigerator', explanation: 'Use E’s free 600 kJ of work to drive a perfectly ordinary refrigerator R lifting QL = 400 kJ from the cold reservoir TL. By the first law it rejects QR = 600 + 400 = 1000 kJ to TH, at a mundane COP of 400/600 = 2/3 ≈ 0.6667.', formula: 'Q_R = 600 + 400 = 1000\\ \\text{kJ}, \\quad COP = \\frac{400}{600} = \\frac{2}{3} \\approx 0.6667' },
    { label: 'Close the composite ledger', explanation: 'The pair E + R cycles with zero net work: 600 kJ delivered by E, 600 kJ consumed by R. The composite touches nothing but the two reservoirs.', formula: 'W_{net} = 600 - 600 = 0' },
    { label: 'Read the two reservoirs', explanation: 'TH net: 600 kJ taken out, 1000 kJ returned — the reservoir gains 400 kJ (600 − 1000 = −400 on the taken side). TL net: +400 kJ taken. The sole effect on the universe is 400 kJ moved from cold to hot.', formula: 'TH:\\ 600 - 1000 = -400, \\quad TL:\\ +400\\ \\text{kJ}' },
    { label: 'Verdict', explanation: 'A device moving heat from a colder body to a hotter body as its only effect is exactly what the Clausius statement forbids. The assumption manufactured its rival: if KP is false, Clausius is false.', formula: '\\text{400 kJ cold} \\to \\text{hot at zero work} \\;\\Rightarrow\\; \\text{Clausius violated}' },
  ], result: '$W_{net} = 0$ with $400\\ \\text{kJ}$ moved cold to hot — the composite IS a Clausius violator' },
  { kind: 'figure', svg: therm5AFig3(), caption: 'The forward chain with its net read: the claimed engine E converts 600 kJ entirely to work, the ordinary refrigerator R lifts 400 kJ and rejects 1000, and the composite ledger shows TH gaining 400, TL losing 400 and zero net work — Clausius violated.' },
  { kind: 'para', text: 'Stare at what the chain did and did not use. It did not use any property of E beyond the assumed one — convert everything, reject nothing. It did not use an exotic refrigerator; the COP of 2/3 ≈ 0.6667 is deliberately mediocre, the kind any workshop can build. Every other line is the first law closing ledgers: 600 + 400 = 1000 rejected, 600 − 600 = 0 net work. The composite’s whole effect — 400 kJ climbing from TL to TH with no work and no other trace — is precisely the free ride the Clausius statement forbids. So the assumed outlaw cannot exist, and it took nothing but bookkeeping to convict it.' },

  { kind: 'heading', text: 'The Converse (Clausius → KP)' },
  { kind: 'para', text: 'The chain runs the other way too, and it must — otherwise the equivalence would be half-claimed and half-trusted. This time assume the Clausius violator: a device V that moves 400 kJ from the cold reservoir to the hot one at zero work, its only effect. Couple V to the most honest engine imaginable and let the violator do one job: recycle the engine’s rejection. The composite that emerges eats from a single reservoir and converts everything — the other outlaw, produced from the first.' },
  { kind: 'derivation', title: 'If Clausius fell, KP would fall — the converse chain', statement: 'Assume a Clausius violator exists: a device V moving QL = 400 kJ from a cold reservoir TL to a hot reservoir TH at zero work. Couple it to an honest engine and show the composite converts heat from a single reservoir entirely into work.', steps: [
    { label: 'Assume the Clausius violator', explanation: 'Device V moves QL = 400 kJ from TL up to TH with no work input and no other effect anywhere — precisely the device the Clausius statement forbids. Assume it exists for contradiction.', formula: 'Q_L = 400\\ \\text{kJ}, \\quad W_V = 0' },
    { label: 'Add an honest engine', explanation: 'Engine E takes QH = 600 kJ from TH, rejects QL = 400 kJ to TL, and delivers W = 600 − 400 = 200 kJ — an efficiency of 200/600 = 1/3, an unremarkable machine no statement forbids.', formula: 'W = 600 - 400 = 200\\ \\text{kJ}, \\quad \\eta = \\frac{200}{600} = \\frac{1}{3}' },
    { label: 'Let V recycle the rejection', explanation: 'Point V at E’s rejection: it lifts the 400 kJ E dropped into TL and returns it to TH, free of charge. TL, having received 400 and lost 400, is exactly as it was.', formula: '\\text{TH: } +400\\ \\text{kJ\\ returned}' },
    { label: 'Close the composite ledger', explanation: 'TL net: −400 + 400 = 0. TH net: 600 taken, 400 returned — 200 kJ taken. The pair delivers W = 200 kJ every cycle and now touches only ONE reservoir.', formula: 'TL:\\ -400 + 400 = 0, \\quad TH:\\ 600 - 400 = 200\\ \\text{kJ}, \\quad W = 200\\ \\text{kJ}' },
    { label: 'Verdict', explanation: 'The composite receives 200 kJ of heat from a single reservoir and converts all of it to net work — the exact device the Kelvin-Planck statement forbids. If Clausius is false, KP is false.', formula: '\\text{one reservoir} \\to W = 200\\ \\text{kJ = all of it} \\;\\Rightarrow\\; \\text{KP violated}' },
  ], result: '$W = 200\\ \\text{kJ}$ from one reservoir, all converted — the composite IS a KP violator' },
  { kind: 'figure', svg: therm5AFig4(), caption: 'The converse chain: the violator V returns the honest engine’s 400 kJ rejection to the hot reservoir, the cold reservoir nets zero, and the composite takes a net 200 kJ from a single reservoir and converts it all to work — a PMM2.' },
  { kind: 'para', text: 'Put the two chains side by side and the logic closes like a clamp. Forward: KP false manufactured a Clausius violation with a COP of 2/3. Converse: Clausius false manufactured a PMM2 with an engine of η = 1/3. Each proof used only the assumed outlaw plus first-law bookkeeping plus one thoroughly legal partner device. There is no third possibility to check: either both statements hold or both fall, which is exactly what “equivalent” means. One second law, two wordings, one proof structure — and the same structure will reappear in lesson 5.3 to convict any engine that claims to beat the Carnot ceiling.' },
  { kind: 'callout', tone: 'theorem', title: 'The statements stand or fall together', text: 'Kelvin-Planck implies Clausius, and Clausius implies Kelvin-Planck: the two statements are equivalent. The proof serves both directions with the same move — couple the assumed violator to an ordinary legal device, close the composite ledger with the first law, and the other statement’s outlaw appears. A 600 kJ engine with η = 1/3, a 400 kJ lift, a COP of 2/3: the pinned chain is worth memorizing as the canonical demonstration that the second law is one law, not two.' },

  { kind: 'heading', text: 'Why the Ceiling Is Not the First Law' },
  { kind: 'para', text: 'Return to the question this lesson opened with, now with tools in hand. Why can no engine convert all of its heat to work? Not because energy runs short — the PMM2 ledger closes beautifully. Not because work cannot come from heat at all — every power station does it hourly. The reason is structural: a cycle device that converts everything has only one reservoir to talk to, and the second law forbids exactly that conversation. An engine must reject something to a colder sink, and how much it must reject is not negotiable — it is priced by temperature, which is why the ceiling exists and why it differs from reservoir to reservoir.' },
  { kind: 'para', text: 'The pricing rule, previewed properly in lesson 5.3, reads: no cycle device between TH and TL converts more than the reversible fraction 1 − TL/TH. For a 600 K reservoir working against a 300 K ambient, that ceiling is one half — the best any engine, ideal or otherwise, converts half the heat and must reject the rest. The honest engine’s 0.5 is exactly this kind of number; a claimed 100% is not a better engine but a different category of claim — one the equivalence chains convict. The direction law of this chapter is thus also a ceiling law, and the ceiling is set by temperature, not by engineering skill.' },
  { kind: 'equation', latex: '\\eta_{max} = 1 - \\frac{T_L}{T_H} \\tag{4}', note: 'preview of 5.3: 600 K against 300 K → 50%; the honest engine’s 0.5 sits at this ceiling, and PMM2 claims beyond every ceiling' },
  { kind: 'para', text: 'One more piece of the register before the exercises: the reversed machines obey ceilings too, and they are the same law talking backwards. No refrigerator lifts heat from cold to hot for free — Clausius says so — and lesson 5.3 will price the minimum work per kilojoule lifted between two temperatures. What this lesson certifies is the logical frame: the statements, the outlaws, the chains, and the COP arithmetic that the papers test on every sitting. Drill the pinned machines until the chains run without notes: 500/250/250 for the honest engine, 8/20/28 for the reversed register, 600/400/1000 for the forward chain, 600/400/200 for the converse.' },
  { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'University and GATE papers price this lesson three ways every year: state the two statements (our renderings are pinned — quote them exactly); run an equivalence chain with numbers (600 → 1000 → net 400 cold-to-hot, or its converse 600/400/200); and COP arithmetic (2.5 → 3.5, COP_HP = COP_R + 1, the reversed engine’s 2.0/1.0). The trap answer to prep for: calling the QL = 0 engine a first-law violation — it is first-law-legal and second-law-illegal, and saying precisely that earns the marks. OUR OWN numbers on the pinned frames throughout.' },
  { kind: 'para', text: 'A closing habit to carry into lesson 5.3. Whenever a new device is proposed — on paper, in a problem statement, or in a sales brochure — run the same two questions this lesson trained. First, the ledger: count the reservoirs it touches and the work it trades, and close the books with QH = W + QL; a ledger that fails this belongs to chapter 2’s discipline, not this one. Second, the statements: does the device receive heat from a single reservoir and convert it all (KP), or move heat uphill as its only effect (Clausius)? Both questions are qualitative, and together they dispose of entire families of claims before any arithmetic starts. The quantitative half — how MUCH must be rejected, how much work a lift costs at minimum — is the Carnot ceiling’s business, and that ceiling will be built from exactly the reversible pieces this lesson’s statements point toward.' },
  { kind: 'terms', items: [
    { term: 'thermal efficiency', def: 'the fraction of heat converted to net work, η = W/QH; the honest engine delivers 250/500 = 0.5, and no cycle device anywhere reaches 1' },
    { term: 'Kelvin-Planck statement', def: 'no cycle device can receive heat from a single reservoir and convert it all to net work — the engine-side statement, outlawing the QL = 0 machine' },
    { term: 'Clausius statement', def: 'no cycle device can move heat from a colder body to a hotter body as its only effect — the refrigerator-side statement, outlawing the free uphill transfer' },
    { term: 'PMM2', def: 'perpetuum mobile of the second kind: a device that violates the second law while its first-law ledger closes perfectly — the claimed 500-in/500-out engine' },
    { term: 'the equivalence proof', def: 'couple the assumed violator to an ordinary legal device and the composite becomes the other statement’s outlaw: 600 kJ chains, COP 2/3, η = 1/3, net 400 kJ uphill at zero work' },
    { term: 'coefficient of performance', def: 'the reversed-device figure of merit: COP_R = QL/W for a refrigerator, COP_HP = QH/W for a heat pump — 20/8 = 2.5 and 28/8 = 3.5 on the pinned register' },
    { term: 'heat pump', def: 'the refrigerator judged by its warm door: same hardware, COP_HP = COP_R + 1 because the delivered heat includes the work input itself' },
    { term: 'the forward chain', def: 'KP violator (600 kJ, all to work) drives an ordinary fridge (lifts 400, rejects 1000): composite moves 400 kJ cold-to-hot at zero work — Clausius violated' },
    { term: 'the converse chain', def: 'Clausius violator (400 kJ uphill, zero work) recycles an honest engine’s rejection (QH = 600, η = 1/3): composite converts 200 kJ from one reservoir — PMM2' },
    { term: 'the honest engine', def: 'this chapter’s reference machine: QH = 500, W = 250, QL = 250, η = 0.5 — reversed it gives COP_HP = 2.0 and COP_R = 1.0' },
  ] },
  { kind: 'quiz', title: 'Checkpoint: two statements, one law', items: [
    {
      q: 'Which is the Kelvin-Planck statement, exactly?',
      options: [
        'no cycle device can move heat from a colder body to a hotter body as its only effect',
        'no cycle device can receive heat from a single reservoir and convert it all to net work',
        'no engine can reach 100% thermal efficiency on any fuel',
        'heat cannot flow from hot to cold under any circumstances',
        'every cycle device must reject at least half of its heat intake',
      ],
      answer: 1,
      explain: 'KP names the precise crime: heat from a SINGLE reservoir converted ENTIRELY to net work by a cycle device. Option 0 is the Clausius statement; option 2 is a loose paraphrase (the statement says nothing about fuels); options 3 and 4 are simply false — heat flows hot-to-cold freely, and engines may convert more or less than half.',
    },
    {
      q: 'A device takes 100 kJ of heat from one reservoir and delivers 100 kJ of work each cycle; the books show QL = 0. This device is',
      options: [
        'impossible — it violates the first law of thermodynamics',
        'legal but merely wasteful',
        'a PMM1 in disguise, creating energy from nothing',
        'first-law-legal (100 = 100) but a PMM2 — Kelvin-Planck forbids it',
        'legal, provided the engine runs slowly enough',
      ],
      answer: 3,
      explain: 'The first law closes perfectly: energy in 100 equals energy out 100, nothing created or destroyed — so options 0 and 2 misread the ledger. The crime is direction: a cycle device eating ONE reservoir and converting ALL of it to work is exactly the PMM2 that KP outlaws, and speed has nothing to do with it.',
    },
    {
      q: 'A refrigerator shows COP_R = 2.5. The same machine run as a heat pump has COP_HP',
      options: [
        '1.5 — the work input must be subtracted',
        '2.5 — it is the same hardware after all',
        '0.4 — the inverse of the refrigerator COP',
        'cannot be said without knowing QH',
        '3.5 — COP_HP = COP_R + 1, always',
      ],
      answer: 4,
      explain: 'The two figures of merit share the same denominator W: COP_R = QL/W and COP_HP = QH/W = (QL + W)/W = COP_R + 1. So 2.5 becomes 3.5 — the warm room receives the lifted heat PLUS the work input. Option 1 forgets the work term, option 0 subtracts it, and option 2 inverts a ratio that has no inverse meaning here.',
    },
    {
      q: 'In the forward equivalence chain, a KP violator (E: QH = 600, W = 600, QL = 0) drives an ordinary refrigerator (lifts 400, rejects 1000). The composite’s net effect on the world is',
      options: [
        'a net work output of 200 kJ per cycle',
        'a net work input of 600 kJ per cycle',
        'nothing at all — every ledger cancels exactly',
        '400 kJ moved from the cold reservoir to the hot one with zero net work — Clausius violated',
        '1000 kJ converted entirely into work',
      ],
      answer: 3,
      explain: 'E and R trade the same 600 kJ of work, so the net work is zero — options 0 and 1 misprice it. TH nets 600 taken minus 1000 returned (it gains 400) and TL loses 400, so the sole effect is 400 kJ climbing cold-to-hot: precisely the free ride Clausius forbids. That is how a KP violation manufactures a Clausius violation.',
    },
    {
      q: 'Why is the QL = 0 engine illegal even though its energy ledger balances?',
      options: [
        'because the second law forbids converting ALL the heat of a single reservoir into work — direction, not quantity',
        'because work cannot be produced from heat at all',
        'because every engine must reject at least half of its intake',
        'because the reservoir would cool below the ambient temperature',
        'because efficiency must stay below 50% everywhere',
      ],
      answer: 0,
      explain: 'Nothing about the ledger is wrong — 500 in, 500 out, the first law is satisfied to the joule. What fails is the second law’s direction: work is the highest-quality transfer, and its spontaneous reverse (all heat to all work from one reservoir) is exactly what KP rules out. The quantitative caps belong to lesson 5.3; the ban itself is qualitative.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'State the Kelvin-Planck statement exactly, then explain what the words “single reservoir” and “all” are each doing in it.',
        solution: [
          'Sol. Split: quote first, then parse the load-bearing words.',
          'Take the quote: no cycle device can receive heat from a single reservoir and convert it all to net work.',
          'Now, “single reservoir”: one temperature source, no cold sink to reject into — engines between two reservoirs are untouched by the statement.',
          'Then “all”: zero rejection, QL = 0 — the statement outlaws only the complete conversion, not partial engines.',
          'Hence KP forbids exactly the zero-rejection machine, and nothing narrower or broader.',
        ],
        answer: 'no cycle device can receive heat from a single reservoir and convert it all to net work',
      },
      {
        q: 'State the Clausius statement exactly, then say why refrigerators as we know them do not violate it.',
        solution: [
          'Sol. Split: quote first, then find the escape clause real fridges cannot dodge.',
          'Take the quote: no cycle device can move heat from a colder body to a hotter body as its only effect.',
          'Now, the clause: “as its only effect” — a real refrigerator leaves effects everywhere: work consumed from the grid, heat rejected to the room.',
          'So, the statement bans the free ride, not the uphill move itself — every fridge pays in work, and that payment is its license.',
          'Hence refrigerators comply because their uphill transfer is never the ONLY effect.',
        ],
        answer: 'no cycle device can move heat from a colder body to a hotter body as its only effect',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'An engine takes QH = 800 kJ from a hot reservoir and rejects QL = 500 kJ to a cold one. Compute W and the thermal efficiency.',
        solution: [
          'Sol. Split: close the ledger, then price the efficiency.',
          'Take the closing line: QH = W + QL, so W = 800 − 500 = 300 kJ.',
          'Now, the efficiency: η = W/QH = 300/800 = 0.375 — a 37.5% engine.',
          'Check: 300 + 500 = 800 ✓ — the cycle ledger closes.',
          'Hence W = 300 kJ and η = 37.5%: legal between two reservoirs, and well clear of any KP issue.',
        ],
        answer: 'W = 300 kJ; η = 300/800 = 0.375 = 37.5%',
      },
      {
        q: 'A refrigerator consumes W = 6 kW while lifting QL = 18 kW from its cold compartment. Compute the COP and the heat rejected to the room.',
        solution: [
          'Sol. Split: the COP definition, then the closing line.',
          'Take the COP: COP_R = QL/W = 18/6 = 3.0.',
          'Now, the rejection: QH = QL + W = 18 + 6 = 24 kW delivered to the room.',
          'Check: the reversed closing line QH = W + QL holds — 24 = 6 + 18 ✓.',
          'Hence COP_R = 3.0 with 24 kW to the room — the machine moves three units per unit paid.',
        ],
        answer: 'COP_R = 18/6 = 3.0; QH = 24 kW',
      },
      {
        q: 'An engine of efficiency η = 40% takes QH = 200 kJ per cycle. Compute W and QL, and confirm the ledger closes.',
        solution: [
          'Sol. Split: efficiency prices W; the closing line prices the rejection.',
          'Take the work: W = η·QH = 0.4 × 200 = 80 kJ.',
          'Now, the rejection: QL = QH − W = 200 − 80 = 120 kJ.',
          'Check: W + QL = 80 + 120 = 200 = QH ✓ — the cycle ledger closes.',
          'Hence 80 kJ of work and 120 kJ rejected — a two-reservoir engine, perfectly legal.',
        ],
        answer: 'W = 80 kJ; QL = 120 kJ (80 + 120 = 200)',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A heat pump shows COP_R = 2.5 on its refrigerator badge. Compute COP_HP, then the heat delivered to the warm room when W = 10 kW.',
        solution: [
          'Sol. Split: the +1 identity, then the delivered-heat ledger.',
          'Take the identity: COP_HP = COP_R + 1 = 2.5 + 1 = 3.5.',
          'Now, the delivery: COP_HP = QH/W, so QH = 3.5 × 10 = 35 kW.',
          'Check: QL = QH − W = 35 − 10 = 25 kW lifted, and 25/10 = 2.5 ✓ matches the badge.',
          'Hence COP_HP = 3.5 with 35 kW to the room — the +1 identity doing the pricing.',
        ],
        answer: 'COP_HP = 3.5; QH = 35 kW at W = 10',
      },
      {
        q: 'Retell the forward equivalence chain in your own words with the pinned numbers: the KP violator, the ordinary refrigerator, the composite ledger, and the verdict.',
        solution: [
          'Sol. Split: four moves — assume, couple, close, convict.',
          'Take the assumption: E takes QH = 600 kJ from ONE reservoir and converts all of it, W = 600, QL = 0 — the KP outlaw.',
          'Now, the partner: an ordinary fridge drives on that free work, lifting QL = 400 kJ from TL and rejecting QR = 600 + 400 = 1000 kJ to TH (COP = 2/3 ≈ 0.6667).',
          'So, the composite ledger: work 600 − 600 = 0; TH gains 400 (600 taken, 1000 returned); TL loses 400.',
          'Hence the composite transfers 400 kJ from cold to hot with zero work — Clausius violated — so the KP violator cannot have existed.',
        ],
        answer: 'the composite transfers 400 kJ from cold to hot with zero work — Clausius violated',
        figures: [{ caption: 'The forward composite retold: the claimed engine converts all 600 kilojoules to work, the ordinary refrigerator lifts 400 and rejects 1000, and the composite ledger closes with 400 kilojoules moved cold to hot at zero net work', svg: therm5ASolComposite() }],
      },
      {
        q: 'An engine of efficiency η = 25% is reversed. Compute COP_HP and COP_R, then verify the +1 identity.',
        solution: [
          'Sol. Split: reverse the doors, then read the two COPs.',
          'Take the reversed machine: per 100 kJ of heat delivered hot-side, the engine that once gave W = 25 now consumes W = 25.',
          'Now, the COPs: COP_HP = 1/η = 1/0.25 = 4.0 and COP_R = COP_HP − 1 = 3.0.',
          'Check: the +1 identity — 4.0 = 3.0 + 1 ✓.',
          'Hence the reversed engine: COP_HP = 4.0, COP_R = 3.0 — one machine, two merit numbers one apart.',
        ],
        answer: 'COP_HP = 4.0; COP_R = 3.0',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'Retell the converse chain with the pinned numbers: the Clausius violator, the honest engine, the composite ledger, and the verdict.',
        solution: [
          'Sol. Split: assume the free lift, add the honest engine, let the violator recycle, convict.',
          'Take the assumption: V moves QL = 400 kJ from TL to TH at zero work and nothing else changes.',
          'Now, the engine: E takes QH = 600 kJ from TH, rejects 400 kJ to TL, delivers W = 200 kJ — η = 1/3, an unremarkable machine.',
          'So, the recycling: V returns E’s 400 kJ rejection to TH; TL nets −400 + 400 = 0; TH nets 200 kJ taken.',
          'Hence the composite is a single-reservoir engine converting all 200 kJ to work — a PMM2 — so the Clausius violator cannot have existed.',
        ],
        answer: 'the composite takes 200 kJ from one reservoir and converts it all to work — PMM2, KP violated',
        figures: [{ caption: 'The converse loop retold: the violator returns the engine’s 400 kilojoule rejection to the hot reservoir, the cold reservoir nets zero, and the composite converts a net 200 kilojoules from the single hot reservoir entirely into work', svg: therm5ASolLoop() }],
      },
      {
        q: 'Classify the violations: device A takes 100 kJ from ONE reservoir and delivers W = 100 kJ with QL = 0; device B takes 100 kJ from a hot reservoir, rejects 40 kJ to a cold one and delivers 60 kJ of work. Which device violates Kelvin-Planck, and why does the other not?',
        solution: [
          'Sol. Split: count each device’s reservoirs and its rejection.',
          'Take device A: one reservoir, zero rejection, all 100 kJ to work — exactly the KP outlaw (a PMM2).',
          'Now, device B: two reservoirs, and it rejects 40 kJ to the cold one — conversion is partial (η = 60%), rejection is nonzero.',
          'So, the distinction: KP forbids the single-reservoir complete conversion, not high efficiency between two reservoirs.',
          'Hence A violates KP; B violates nothing — B is just a strong engine, and lesson 5.3 prices how strong it may legally be.',
        ],
        answer: 'A violates KP (single reservoir, QL = 0); B does not (two reservoirs, 40 kJ rejected)',
      },
      {
        q: 'A heat pump delivers QH = 30 kW to a house while consuming W = 10 kW. Compute COP_HP, COP_R and the heat drawn from outside.',
        solution: [
          'Sol. Split: the warm-door COP, then the +1 identity backwards, then the cold door.',
          'Take COP_HP: QH/W = 30/10 = 3.0.',
          'Now, the cold door: COP_R = COP_HP − 1 = 2.0, so QL = COP_R × W = 2.0 × 10 = 20 kW drawn from outside.',
          'Check: QH = W + QL — 30 = 10 + 20 ✓.',
          'Hence COP_HP = 3.0, COP_R = 2.0, QL = 20 kW — the house is warmed by outside heat carried in by paid work.',
        ],
        answer: 'COP_HP = 3.0; COP_R = 2.0; QL = 20 kW',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'Run the full forward proof: assume a KP violator with QH = 600 kJ, drive an ordinary refrigerator lifting QL = 400 kJ, and deliver the verdict as one sentence about the composite.',
        solution: [
          'Sol. Split: the four moves with every number pinned.',
          'Take the assumed engine: QH = 600 kJ from one reservoir, W = 600 kJ, QL = 0.',
          'Now, the refrigerator: lifts QL = 400 kJ from TL, so by the first law QR = 600 + 400 = 1000 kJ to TH; COP = 400/600 = 2/3 ≈ 0.6667.',
          'So, the composite: net work 600 − 600 = 0; TH nets −400 on the taken side (it gains 400 kJ); TL nets +400 taken.',
          'Check: nothing else changes — the pair cycles and touches only the two reservoirs.',
          'Hence the verdict: the composite transfers 400 kJ from cold to hot with zero work — Clausius violated — so the assumed KP violator cannot exist.',
        ],
        answer: 'the composite transfers 400 kJ from cold to hot with zero work — Clausius violated',
      },
      {
        q: 'A claimed device takes QH = 100 kJ from one reservoir and delivers W = 100 kJ per cycle. Show what the first law forces QL to be, name the machine, and state which statement it violates.',
        solution: [
          'Sol. Split: close the ledger, name the outlaw, attach the statement.',
          'Take the first law: the device cycles, so QH = W + QL forces QL = 100 − 100 = 0.',
          'Now, the name: a cycle device receiving heat from a single reservoir and converting it all to net work — the perpetuum mobile of the second kind.',
          'So, the legal read: the ledger closes (100 = 100), so the first law is satisfied; the crime belongs to the second law alone.',
          'Hence the device violates the Kelvin-Planck statement — first-law-legal, second-law-illegal, and that distinction is the exam point.',
        ],
        answer: 'QL = 0 — a PMM2; it violates Kelvin-Planck (the first law is satisfied)',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Generalize the converse proof: for ANY honest engine taking QH with efficiency η, show that coupling it to a Clausius violator yields a PMM2 delivering W = η·QH, then instantiate the pinned case.',
        solution: [
          'Sol. Split: run the chain with symbols, then drop in the pinned numbers.',
          'Take the general engine: it takes QH from TH, rejects QL = QH − W to TL, and delivers W = η·QH.',
          'Now, the violator: V lifts exactly QL = QH − W from TL and returns it to TH at zero work, so TL nets 0.',
          'So, the composite: TH nets QH − (QH − W) = W taken, the pair delivers W = η·QH — a single-reservoir engine converting ALL of it: PMM2.',
          'Check the pinned instance: QH = 600 kJ, η = 1/3 → W = 200 kJ, all from one reservoir — KP violated.',
          'Hence the proof’s shape never changes — only the numbers do; the violator’s free lift is what erases the cold reservoir from the books.',
        ],
        answer: 'composite W = η·QH from a single reservoir — PMM2; pinned: QH = 600, η = 1/3 → W = 200',
        figures: [{ caption: 'The generalized converse proof: any honest engine delivering η·QH as work is coupled to a violator that returns its rejection, so the composite converts η·QH from one reservoir alone; the pinned row reads QH = 600 kJ at η = 1/3 giving W = 200 kJ', svg: therm5ASolGeneral() }],
      },
      {
        q: 'Quality argument: for a source at TH = 600 K against an ambient T0 = 300 K, compute the reversible ceiling and explain why a PMM2 claim is a claim to beat it.',
        solution: [
          'Sol. Split: the ceiling formula, then the PMM2 read against it.',
          'Take the preview formula: η_max = 1 − T0/TH = 1 − 300/600 = 0.5 — half the heat is convertible, at best.',
          'Now, the PMM2 claim: it converts ALL of the heat (η = 1.0), which is above the 50% ceiling — not a better engine but a different category of claim.',
          'So, the framing: the first law sees only a balanced ledger; the second law sees a conversion beyond what the temperature pair licenses.',
          'Hence the ceiling is a quality statement: heat at 600 K is worth half its energy as work against a 300 K ambient, and claiming more is claiming the impossible.',
        ],
        answer: 'ceiling 1 − 300/600 = 50%; PMM2 claims η = 1.0 — beyond the ceiling, hence impossible',
      },
    ] },
  ] },
  { kind: 'formula', name: 'Engine efficiency', latex: '\\eta = \\frac{W}{Q_H}', note: 'the honest engine: 250/500 = 0.5; exercise ledger 300/800 = 37.5%' },
  { kind: 'formula', name: 'The engine closing line', latex: 'Q_H = W + Q_L', note: '500 = 250 + 250; a claimed QL = 0 collapses the ledger into PMM2' },
  { kind: 'formula', name: 'Refrigerator COP', latex: 'COP_R = \\frac{Q_L}{W}', note: 'the pinned register: 20/8 = 2.5; exercise ledger 18/6 = 3.0' },
  { kind: 'formula', name: 'Heat-pump COP and the +1 identity', latex: 'COP_{HP} = \\frac{Q_H}{W} = COP_R + 1', note: '28/8 = 3.5 = 2.5 + 1; the reversed honest engine: 2.0 and 1.0; η = 25% reversed: 4.0 and 3.0' },
  { kind: 'formula', name: 'Reversible ceiling (preview of 5.3)', latex: '\\eta \\le 1 - \\frac{T_L}{T_H}', note: '600 K against 300 K → 50%; the honest engine’s 0.5 meets it, and PMM2 claims beyond every ceiling' },
]

export const lessonTherm5A: Lesson = {
  id: 'therm-kelvin-planck-clausius-equivalent',
  number: '5.1',
  title: 'Kelvin-Planck and Clausius, Equivalent',
  concepts: [
    'thermal efficiency', 'Kelvin-Planck statement', 'Clausius statement',
    'PMM2', 'the equivalence proof', 'coefficient of performance', 'heat pump',
  ],
  objectives: [
    'state both statements exactly and name the PMM2 each one forbids',
    'read a heat engine’s energy ledger (QH, W, QL) and compute η = W/QH',
    'read a refrigerator/heat-pump ledger and compute COP_R, COP_HP and the +1 identity',
    'run the KP→Clausius composite chain with the pinned 600/400/1000 numbers',
    'run the Clausius→KP converse chain with the pinned 600/400/200 numbers',
    'explain why a 100%-efficient engine is first-law-legal but second-law-illegal',
  ],
  prerequisites: ['therm-processes-and-cycles', 'therm-closed-system-energy-balance'],
  sources: ['thermo-ch05-ground'],
  blocks: therm5ABlocks,
}
