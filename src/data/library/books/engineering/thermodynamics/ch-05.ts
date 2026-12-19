import type { Chapter, Lesson, Block } from '../../../types'

/**
 * Thermodynamics — chapter 5 "The Second Law"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 37 fire, 2026-12-20,
 * the ALL-SUBJECTS rotation slot 7's fifth visit — ch.1 closed COMPLETE in
 * run 7, ch.2 in RUN 16, ch.3 in RUN 21, ch.4 in RUN 25; the eng-lane
 * collision check NEGATIVE at STATE time: the sibling holds
 * strength-of-materials ch.5 per its pointer, not thermodynamics; seats A
 * and C died empty on first launch and landed whole on the proven seat-B
 * agent's resumed context — the run-36 seat-relaunch precedent extended).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch05-wip/pin_check_thermo5.py
 * (134/134 GREEN, run BEFORE any prose — every state number, engine ledger,
 * exercise answer and quiz key computed from first principles by the
 * orchestrator; the keys probed FREE against the live 691-distinct-key
 * census over 1015 lessons). Engine law held: all three engines green
 * before assembly (A 84/84 at 6957 words; B 70/70 at 7162; C 87/87 at
 * 7118). The assembler keeps each seat's prefixed helpers (therm5A..therm5C)
 * and its own palette consts (c5A..c5C); the shipped lesson objects are
 * byte-pass-through from the parts. The official ground: the LibreTexts
 * (Yan) Introduction to Engineering Thermodynamics ch.6 sections 6.04/6.05
 * read live 2026-12-20 (statement wordings, the composite equivalence
 * structure, the Carnot steps/principles, the COP ceilings, the eight-entry
 * irreversibilities census), the banked Cengel & Boles 10e register, the
 * banked verbatim GATE 2026 ME Section-3 Thermodynamics line (run 7) and
 * the AP EAPCET 2026 official-syllabus re-verify (Unit 13 prices 'second
 * law, Carnot engine' directly — SOURCE_LOG run-37 block).
 */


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


/* ==================================================================
 * seat C — lesson 5.3 'The Carnot Ceiling'
 * Thermodynamics ch.5 'The Second Law' (the EXAM-GAP LANE RUN 37 fire).
 * Orchestrator-writes per the standing gateway-wall precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch05-wip/pin_check_thermo5.py (134/134
 * GREEN before prose) — one book, one number census, zero digit drift
 * across the chapter. The TS engine v-therm5C.ts recomputes every
 * derived line again (engine wins over prose).
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is
 * OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5C = {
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
const f5C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat C SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const therm5CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5C(x)}" y="${r5C(y)}" font-family="${f5C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm5CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5C.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(x2)}" y2="${r5C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm5CDot = (x: number, y: number, color = c5C.ink, rad = 3.5): string =>
  `<circle cx="${r5C(x)}" cy="${r5C(y)}" r="${rad}" fill="${color}"/>`

const therm5CArrow = (x1: number, y1: number, x2: number, y2: number, color = c5C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm5CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r5C(x2)},${r5C(y2)} ${r5C(bx + px * 4.5)},${r5C(by + py * 4.5)} ${r5C(bx - px * 4.5)},${r5C(by - py * 4.5)}" fill="${color}"/>`
}

const therm5CPoly = (pts: Array<[number, number]>, color: string, w = 2.8, dash = ''): string =>
  `<polyline points="${pts.map((pt) => `${r5C(pt[0])},${r5C(pt[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm5CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm5CBadge = (cx: number, cy: number, label: string, color: string, w = 130): string =>
  therm5CRrect(cx - w / 2, cy - 13, w, 26, 13, c5C.white, color, 1.6) +
  therm5CTxt(cx, cy + 4.5, label, 10.5, color, 'middle', '700')

const therm5CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the Carnot cycle on the P-v plane (log scales), the air-cycle witness */
const therm5CFig1 = (): string => {
  const p: string[] = []
  p.push(therm5CTxt(320, 26, 'THE CARNOT CYCLE ON THE P-V PLANE (LOG SCALES), PINNED VERTICES', 12.5, c5C.tealInk, 'middle', '700'))
  // axes
  p.push(therm5CLine(90, 50, 90, 340, c5C.ink, 2))
  p.push(therm5CLine(90, 340, 600, 340, c5C.ink, 2))
  p.push(therm5CTxt(44, 46, 'P, kPa', 11, c5C.tealInk, 'middle', '700'))
  p.push(therm5CTxt(600, 330, 'V, m³', 11, c5C.tealInk, 'middle', '700'))
  // pressure ticks
  p.push(therm5CTxt(82, 75, '344.4', 10.5, c5C.mid, 'end'))
  p.push(therm5CTxt(82, 128, '172.2', 10.5, c5C.mid, 'end'))
  p.push(therm5CTxt(82, 259, '30.44', 10.5, c5C.mid, 'end'))
  p.push(therm5CTxt(82, 312, '15.22', 10.5, c5C.mid, 'end'))
  // volume ticks
  for (const vx of [131, 259, 450, 577]) p.push(therm5CLine(vx, 340, vx, 346, c5C.ink, 1.6))
  p.push(therm5CTxt(131, 360, 'V₁ = 0.5', 10.5, c5C.mid, 'middle'))
  p.push(therm5CTxt(259, 360, 'V₂ = 1.0', 10.5, c5C.mid, 'middle'))
  p.push(therm5CTxt(450, 360, 'V₄ = 2.8284', 10.5, c5C.mid, 'middle'))
  p.push(therm5CTxt(577, 360, 'V₃ = 5.6569', 10.5, c5C.mid, 'middle'))
  // legs
  p.push(therm5CPoly([[131, 71], [172, 88], [206, 102], [234, 114], [259, 124]], c5C.red, 2.8))
  p.push(therm5CPoly([[259, 124], [333, 167], [386, 198], [461, 241], [514, 261], [577, 308]], c5C.ink, 2.2, '6 4'))
  p.push(therm5CPoly([[577, 308], [547, 296], [514, 282], [484, 270], [450, 256]], c5C.blue, 2.8))
  p.push(therm5CPoly([[450, 256], [386, 219], [320, 181], [259, 145], [193, 107], [131, 71]], c5C.ink, 2.2, '6 4'))
  // vertices
  p.push(therm5CDot(131, 71, c5C.ink, 4))
  p.push(therm5CDot(259, 124, c5C.ink, 4))
  p.push(therm5CDot(577, 308, c5C.ink, 4))
  p.push(therm5CDot(450, 256, c5C.ink, 4))
  p.push(therm5CTxt(120, 64, '1', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(270, 116, '2', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(588, 318, '3', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(461, 247, '4', 12, c5C.ink, 'middle', '700'))
  // leg labels
  p.push(therm5CTxt(190, 56, 'Tₕ = 600 K isotherm', 11, c5C.red, 'middle', '700'))
  p.push(therm5CTxt(505, 166, 'Q = 0 isentropes', 11, c5C.mid, 'middle', '700'))
  p.push(therm5CTxt(480, 330, 'Tₗ = 300 K isotherm', 11, c5C.blue, 'middle', '700'))
  // ledger line
  p.push(therm5CTxt(320, 400, 'QH = 119.36 in · QL = 59.68 out · Wnet = 59.68 · η = 0.5 = 1 − 300/600', 11.5, c5C.ink, 'middle', '700'))
  return therm5CSvg(640, 420, 'The Carnot cycle on pressure-volume axes with logarithmic scales: two solid isotherms at 600 and 300 kelvin joined by two dashed isentropes through vertices 1 to 4 marked at V1 0.5, 1.0, 5.6569 and 2.8284 cubic metres and pressures 344.4, 172.2, 15.22 and 30.44 kilopascals, with the ledger line QH 119.36 in, QL 59.68 out, Wnet 59.68 and efficiency 0.5', p)
}

/* Fig 2 — the Carnot cycle on the T-s plane: the rectangle */
const therm5CFig2 = (): string => {
  const p: string[] = []
  p.push(therm5CTxt(320, 26, 'THE SAME CYCLE ON THE T-S PLANE: A PERFECT RECTANGLE', 12.5, c5C.tealInk, 'middle', '700'))
  // area fills (under-TH whole span, under-TL its strip)
  p.push(`<rect x="170" y="80" width="300" height="260" fill="${c5C.paper}"/>`)
  p.push(`<rect x="170" y="260" width="300" height="80" fill="${c5C.panel}"/>`)
  // axes
  p.push(therm5CLine(120, 56, 120, 340, c5C.ink, 2))
  p.push(therm5CLine(120, 340, 600, 340, c5C.ink, 2))
  p.push(therm5CTxt(100, 64, 'T (K)', 11, c5C.tealInk, 'end', '700'))
  p.push(therm5CTxt(110, 344, '0 K', 10.5, c5C.mid, 'end'))
  p.push(therm5CTxt(470, 356, 's (specific entropy) →', 11, c5C.tealInk, 'middle', '700'))
  // cycle edges
  p.push(therm5CLine(170, 80, 470, 80, c5C.red, 3))
  p.push(therm5CLine(470, 80, 470, 260, c5C.ink, 2.6, '6 4'))
  p.push(therm5CLine(470, 260, 170, 260, c5C.blue, 3))
  p.push(therm5CLine(170, 260, 170, 80, c5C.ink, 2.6, '6 4'))
  // direction arrows
  p.push(therm5CArrow(300, 80, 350, 80, c5C.red, 2.6))
  p.push(therm5CArrow(340, 260, 290, 260, c5C.blue, 2.6))
  p.push(therm5CArrow(470, 150, 470, 195, c5C.ink, 2.2, '6 4'))
  p.push(therm5CArrow(170, 195, 170, 150, c5C.ink, 2.2, '6 4'))
  // vertices
  p.push(therm5CTxt(158, 74, '1', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(482, 74, '2', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(482, 272, '3', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(158, 272, '4', 12, c5C.ink, 'middle', '700'))
  // temperature labels
  p.push(therm5CTxt(152, 84, 'TH = 600 K', 11, c5C.red, 'end', '700'))
  p.push(therm5CTxt(152, 264, 'TL = 300 K', 11, c5C.blue, 'end', '700'))
  // process labels
  p.push(therm5CTxt(320, 64, '1→2 isothermal: QH in', 11, c5C.red, 'middle', '700'))
  p.push(therm5CTxt(555, 120, '2→3 and 4→1: Q = 0', 11, c5C.mid, 'middle', '700'))
  p.push(therm5CTxt(320, 282, '3→4 isothermal: QL out', 11, c5C.blue, 'middle', '700'))
  // area labels
  p.push(therm5CTxt(320, 150, 'area = TH·Δs = QH = 119.36 kJ', 11.5, c5C.red, 'middle', '700'))
  p.push(therm5CTxt(320, 300, 'QL = TL·Δs = 59.68 kJ', 11.5, c5C.blue, 'middle', '700'))
  // bottom strip
  p.push(therm5CTxt(320, 390, 'the strips sit in ratio TH/TL = 600/300 — so QH/QL = TH/TL on the cycle', 11.5, c5C.mid, 'middle'))
  return therm5CSvg(640, 400, 'The Carnot cycle as a rectangle on temperature-entropy axes: the top isotherm at 600 kelvin carries QH of 119.36 kilojoules as the area under it, the bottom isotherm at 300 kelvin carries QL of 59.68 kilojoules, the two dashed vertical isentropes carry no heat, and the strips sit in the ratio 600 to 300', p)
}

/* Fig 3 — the principle-1 prosecution */
const therm5CFig3 = (): string => {
  const p: string[] = []
  p.push(therm5CTxt(320, 26, 'PRINCIPLE 1, PROSECUTED: A 60% CLAIM COUPLED TO THE 50% CARNOT', 12.5, c5C.tealInk, 'middle', '700'))
  // hot reservoir
  p.push(therm5CRrect(200, 56, 240, 44, 6, c5C.panel, c5C.red, 2.4))
  p.push(therm5CTxt(320, 78, 'hot reservoir TH — net 0 (100 in, 100 out)', 11, c5C.ink, 'middle', '700'))
  // claimed engine E
  p.push(therm5CRrect(100, 140, 140, 76, 10, c5C.panel, c5C.red, 2.4))
  p.push(therm5CTxt(170, 168, 'E (claimed)', 12, c5C.red, 'middle', '700'))
  p.push(therm5CTxt(170, 188, 'η = 60%, QH = 100', 10.5, c5C.ink, 'middle'))
  p.push(therm5CTxt(170, 206, 'W = 60', 10.5, c5C.amber, 'middle', '700'))
  // Carnot C reversed
  p.push(therm5CRrect(400, 140, 140, 76, 10, c5C.panel, c5C.tealInk, 2.6))
  p.push(therm5CTxt(470, 168, 'C (reversed)', 12, c5C.tealInk, 'middle', '700'))
  p.push(therm5CTxt(470, 188, 'η = 50% run backward', 10.5, c5C.ink, 'middle'))
  p.push(therm5CTxt(470, 206, 'consumes W = 50', 10.5, c5C.tealInk, 'middle', '700'))
  // flows
  p.push(therm5CArrow(170, 102, 170, 138, c5C.red, 2.8))
  p.push(therm5CTxt(182, 124, 'QH = 100', 10.5, c5C.red, 'start', '700'))
  p.push(therm5CArrow(242, 178, 398, 178, c5C.amber, 2.8))
  p.push(therm5CTxt(320, 164, 'W = 60 flows to C', 11, c5C.amber, 'middle', '700'))
  p.push(therm5CArrow(320, 184, 320, 212, c5C.amber, 2.2))
  p.push(therm5CTxt(310, 204, '10 kJ net work out', 10.5, c5C.amber, 'end', '700'))
  p.push(therm5CArrow(170, 218, 170, 270, c5C.blue, 2.8))
  p.push(therm5CTxt(182, 248, 'rejects 40', 10.5, c5C.blue, 'start', '700'))
  p.push(therm5CArrow(470, 270, 470, 218, c5C.blue, 2.8))
  p.push(therm5CTxt(482, 248, 'takes 50', 10.5, c5C.blue, 'start', '700'))
  p.push(therm5CArrow(470, 138, 470, 102, c5C.red, 2.8))
  p.push(therm5CTxt(482, 124, 'returns 100', 10.5, c5C.red, 'start', '700'))
  // cold reservoir
  p.push(therm5CRrect(170, 272, 300, 40, 6, c5C.panel, c5C.blue, 2.4))
  p.push(therm5CTxt(320, 296, 'cold reservoir TL — net: 50 taken, 40 returned', 10.5, c5C.ink, 'middle', '700'))
  // verdict
  p.push(therm5CTxt(320, 336, 'composite ledger: TH net 0 · TL net 10 kJ taken · work 10 kJ out', 11.5, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(320, 358, 'heat from ONE reservoir (TL) fully converted → Kelvin-Planck violated', 11.5, c5C.red, 'middle', '700'))
  return therm5CSvg(640, 380, 'The principle-1 prosecution: the claimed 60 percent engine takes 100 kilojoules from the hot reservoir and delivers 60 of work, the reversed Carnot consumes 50 of it to lift 50 kilojoules from the cold reservoir and return 100 to the hot one, and the composite ledger reads hot side zero, cold side 10 kilojoules taken, 10 kilojoules of net work out — a Kelvin-Planck violation', p)
}

/* Fig 4 — the ceiling ladder with the 55% claim crossing it */
const therm5CFig4 = (): string => {
  const p: string[] = []
  p.push(therm5CTxt(320, 26, 'THE CEILING LADDER AT TL = 300 K — AND THE CLAIM THAT CROSSES IT', 12.5, c5C.tealInk, 'middle', '700'))
  const bars: Array<{ x: number; pct: number; label: string; temp: string; c: string }> = [
    { x: 110, pct: 40, label: '40%', temp: '500 K', c: c5C.teal },
    { x: 200, pct: 50, label: '50%', temp: '600 K', c: c5C.blue },
    { x: 290, pct: 62.5, label: '62.5%', temp: '800 K', c: c5C.violet },
    { x: 380, pct: 70, label: '70%', temp: '1000 K', c: c5C.amber },
    { x: 470, pct: 80, label: '80%', temp: '1500 K', c: c5C.red },
  ]
  for (const b of bars) {
    const h = b.pct * 2.5
    const top = 280 - h
    p.push(therm5CRrect(b.x, top, 60, h, 4, b.c, c5C.ink, 1.2))
    p.push(therm5CTxt(b.x + 30, 58, b.label, 12, c5C.ink, 'middle', '700'))
    p.push(therm5CTxt(b.x + 30, 300, b.temp, 11, c5C.tealInk, 'middle', '700'))
  }
  p.push(therm5CLine(100, 280, 540, 280, c5C.ink, 2.2))
  p.push(therm5CLine(90, 142.5, 560, 142.5, c5C.red, 2, '7 5'))
  p.push(therm5CTxt(96, 162, 'the claim: η = 55%', 11, c5C.red, 'start', '700'))
  p.push(therm5CTxt(320, 332, 'the 800/400 rung also reads 50% — a claimed 55% there is impossible', 11.5, c5C.mid, 'middle'))
  return therm5CSvg(640, 360, 'The Carnot ceiling ladder as bars against a 300 kelvin cold reservoir: 40 percent at 500 kelvin, 50 at 600, 62.5 at 800, 70 at 1000 and 80 at 1500, with a dashed red claim line at 55 percent marked impossible because the 800 over 400 rung reads only 50 percent', p)
}

/* ------------------------------------------------------------------ */
/* exercise solution figures                                           */
/* ------------------------------------------------------------------ */

/* Sol fig — the cycle witness with volumes marked */
const therm5CSolCycle = (): string => {
  const p: string[] = []
  p.push(therm5CTxt(300, 26, 'THE CYCLE WITNESS, MARKED: FOUR VERTICES, TWO ISOTHERMS', 12, c5C.tealInk, 'middle', '700'))
  p.push(therm5CPoly([[100, 80], [160, 102], [230, 126]], c5C.red, 2.6))
  p.push(therm5CPoly([[230, 126], [320, 180], [410, 222], [500, 246]], c5C.ink, 2, '6 4'))
  p.push(therm5CPoly([[500, 246], [430, 230], [370, 214], [310, 198]], c5C.blue, 2.6))
  p.push(therm5CPoly([[310, 198], [240, 160], [170, 120], [100, 80]], c5C.ink, 2, '6 4'))
  p.push(therm5CDot(100, 80, c5C.ink, 4))
  p.push(therm5CDot(230, 126, c5C.ink, 4))
  p.push(therm5CDot(500, 246, c5C.ink, 4))
  p.push(therm5CDot(310, 198, c5C.ink, 4))
  p.push(therm5CTxt(90, 72, '1', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(240, 118, '2', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(510, 256, '3', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(318, 190, '4', 12, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(170, 64, 'Tₕ = 600 K', 11, c5C.red, 'middle', '700'))
  p.push(therm5CTxt(430, 272, 'Tₗ = 300 K', 11, c5C.blue, 'middle', '700'))
  p.push(therm5CTxt(555, 180, 'Q = 0', 10.5, c5C.mid, 'middle', '700'))
  p.push(therm5CRrect(360, 56, 210, 120, 8, c5C.white, c5C.sep, 1.8))
  p.push(therm5CTxt(376, 84, 'V₁ = 0.5 · P₁ = 344.4', 10.5, c5C.ink, 'start'))
  p.push(therm5CTxt(376, 106, 'V₂ = 1.0 · P₂ = 172.2', 10.5, c5C.ink, 'start'))
  p.push(therm5CTxt(376, 128, 'V₃ = 5.6569 · P₃ = 15.22', 10.5, c5C.ink, 'start'))
  p.push(therm5CTxt(376, 150, 'V₄ = 2.8284 · P₄ = 30.44', 10.5, c5C.ink, 'start'))
  p.push(therm5CTxt(300, 300, 'η = 1 − 300/600 = 0.5 exactly — QH = 119.36, QL = 59.68 kJ', 12, c5C.teal, 'middle', '700'))
  return therm5CSvg(600, 320, 'The air-cycle witness schematic: two isotherms at 600 and 300 kelvin joined by dashed isentropes through vertices 1 to 4, with a state card listing V1 0.5 and P1 344.4, V2 1.0 and P2 172.2, V3 5.6569 and P3 15.22, V4 2.8284 and P4 30.44, and the verdict line efficiency 0.5 exactly', p)
}

/* Sol fig — the principle-1 prosecution, compact */
const therm5CSolProsecution = (): string => {
  const p: string[] = []
  p.push(therm5CTxt(300, 26, 'THE PRINCIPLE-1 PROSECUTION: 10 kJ FROM TL ALONE', 12, c5C.tealInk, 'middle', '700'))
  p.push(therm5CRrect(120, 50, 360, 40, 6, c5C.panel, c5C.red, 2.4))
  p.push(therm5CTxt(300, 68, 'TH: net 0 (E takes 100, C returns 100)', 10.5, c5C.ink, 'middle', '700'))
  p.push(therm5CRrect(80, 110, 120, 66, 8, c5C.panel, c5C.red, 2.4))
  p.push(therm5CTxt(140, 138, 'E: η = 60%', 11.5, c5C.red, 'middle', '700'))
  p.push(therm5CTxt(140, 158, 'QH = 100 → W = 60', 10.5, c5C.ink, 'middle'))
  p.push(therm5CRrect(400, 110, 120, 66, 8, c5C.panel, c5C.tealInk, 2.6))
  p.push(therm5CTxt(460, 138, 'C reversed: η = 50%', 10.5, c5C.tealInk, 'middle', '700'))
  p.push(therm5CTxt(460, 158, 'W in 50 → QH 100', 10.5, c5C.ink, 'middle'))
  p.push(therm5CArrow(140, 92, 140, 108, c5C.red, 2.6))
  p.push(therm5CTxt(152, 104, '100', 10, c5C.red, 'start', '700'))
  p.push(therm5CArrow(202, 143, 398, 143, c5C.amber, 2.6))
  p.push(therm5CTxt(300, 130, 'W: 60 flows, 50 used', 10.5, c5C.amber, 'middle', '700'))
  p.push(therm5CTxt(300, 160, 'surplus 10 kJ out', 10.5, c5C.amber, 'middle', '700'))
  p.push(therm5CArrow(140, 178, 140, 232, c5C.blue, 2.6))
  p.push(therm5CTxt(152, 210, 'rejects 40', 10, c5C.blue, 'start', '700'))
  p.push(therm5CArrow(460, 232, 460, 178, c5C.blue, 2.6))
  p.push(therm5CTxt(472, 210, 'takes 50', 10, c5C.blue, 'start', '700'))
  p.push(therm5CRrect(120, 234, 360, 36, 6, c5C.panel, c5C.blue, 2.4))
  p.push(therm5CTxt(300, 256, 'TL: 50 taken, 40 returned — net 10 kJ taken', 10.5, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(300, 286, '10 kJ from ONE reservoir fully to work — KP violated', 11.5, c5C.red, 'middle', '700'))
  return therm5CSvg(600, 300, 'The principle-1 prosecution compact: the claimed engine takes 100 kilojoules and delivers 60 of work, the reversed Carnot uses 50 to return 100 to the hot reservoir after lifting 50 from the cold one, and the composite takes a net 10 kilojoules from the cold reservoir alone converting all of it to work', p)
}

/* Sol fig — the over-COP prosecution, compact */
const therm5CSolCOP = (): string => {
  const p: string[] = []
  p.push(therm5CTxt(300, 26, 'THE OVER-COP PROSECUTION: 0.5 kJ COLD TO HOT AT ZERO WORK', 12, c5C.tealInk, 'middle', '700'))
  p.push(therm5CRrect(120, 50, 360, 40, 6, c5C.panel, c5C.red, 2.4))
  p.push(therm5CTxt(300, 68, 'TH (320 K warm side): 8 out, 8.5 in — net +0.5', 10.5, c5C.ink, 'middle', '700'))
  p.push(therm5CRrect(80, 110, 130, 70, 8, c5C.panel, c5C.tealInk, 2.6))
  p.push(therm5CTxt(145, 138, 'Carnot as engine', 11, c5C.tealInk, 'middle', '700'))
  p.push(therm5CTxt(145, 156, 'η = 1/8, W = 1 out', 10.5, c5C.ink, 'middle'))
  p.push(therm5CTxt(145, 172, 'QH = 8, QL = 7', 10.5, c5C.ink, 'middle'))
  p.push(therm5CRrect(390, 110, 130, 70, 8, c5C.panel, c5C.red, 2.2))
  p.push(therm5CTxt(455, 138, 'claimed fridge', 11, c5C.red, 'middle', '700'))
  p.push(therm5CTxt(455, 156, 'COP = 7.5 claimed', 10.5, c5C.ink, 'middle'))
  p.push(therm5CTxt(455, 172, 'QL = 7.5, QH = 8.5', 10.5, c5C.ink, 'middle'))
  p.push(therm5CArrow(145, 92, 145, 108, c5C.red, 2.6))
  p.push(therm5CTxt(157, 104, 'QH = 8', 10, c5C.red, 'start', '700'))
  p.push(therm5CArrow(212, 145, 388, 145, c5C.amber, 2.6))
  p.push(therm5CTxt(300, 132, 'W = 1 kW drives it', 10.5, c5C.amber, 'middle', '700'))
  p.push(therm5CArrow(145, 182, 145, 240, c5C.blue, 2.6))
  p.push(therm5CTxt(157, 215, 'QL = 7', 10, c5C.blue, 'start', '700'))
  p.push(therm5CArrow(455, 240, 455, 182, c5C.blue, 2.6))
  p.push(therm5CTxt(467, 215, 'QL = 7.5 lifted', 10, c5C.blue, 'start', '700'))
  p.push(therm5CArrow(455, 108, 455, 92, c5C.red, 2.6))
  p.push(therm5CTxt(467, 102, 'QH = 8.5', 10, c5C.red, 'start', '700'))
  p.push(therm5CRrect(120, 242, 360, 36, 6, c5C.panel, c5C.blue, 2.4))
  p.push(therm5CTxt(300, 264, 'TL (280 K cold side): 7 in, 7.5 out — net 0.5 taken', 10.5, c5C.ink, 'middle', '700'))
  p.push(therm5CTxt(300, 294, '0.5 kJ moved cold to hot at zero net work — Clausius violated', 11.5, c5C.red, 'middle', '700'))
  return therm5CSvg(600, 310, 'The over-COP prosecution: the Carnot device between 320 and 280 kelvin runs as an engine taking 8 kilojoules, delivering 1 of work and rejecting 7; the claimed COP 7.5 fridge consumes that work to lift 7.5 and reject 8.5, so the composite moves 0.5 kilojoules cold to hot at zero net work — a Clausius violation', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const therm5CBlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'The Four Reversible Strokes' },
  { kind: 'para', text: 'Lesson 5.2 left you with a measuring rod: the reversible process, frictionless and quasi-static, exchanging heat only at infinitesimal differences. Lesson 5.1 proved the statements equivalent and promised a ceiling. This lesson collects the debt: in 1824 Carnot asked what the BEST conceivable engine between two reservoirs would look like, and answered with a cycle built exclusively from reversible strokes — the only machine that can sit exactly on the ceiling. Every real engine is then measured against it, and the measurement turns out to depend on nothing but two temperatures. The cycle uses a piston-cylinder of gas (any fluid works — that is principle 2), walks four strokes, and returns to its start: two isothermal strokes where heat crosses at the reservoir temperatures, and two adiabatic strokes where no heat crosses at all.' },
  { kind: 'para', text: 'Walk the cycle in order. Stroke 1→2: **isothermal expansion** at $T_H$ — the gas expands slowly on the hot reservoir, taking heat $Q_H$ in while its temperature never leaves $T_H$. Stroke 2→3: **isentropic expansion** — insulated now, the gas keeps expanding and pays for it internally, cooling from $T_H$ to $T_L$ with zero heat exchanged. Stroke 3→4: **isothermal compression** at $T_L$ — the gas is compressed on the cold reservoir, rejecting $Q_L$ while its temperature never leaves $T_L$. Stroke 4→1: **isentropic compression** — insulated again, compression warms the gas from $T_L$ back to $T_H$, closing the loop. Two heat doors at exactly the reservoir temperatures, two insulated strokes in between: that construction is precisely what the three honest conditions of lesson 5.2 demand.' },
  { kind: 'callout', tone: 'definition', title: 'Isentropic process', text: 'An isentropic process is adiabatic AND reversible: no heat crosses, no irreversibility generates. Its fingerprint (made precise in chapter 6) is that entropy is held constant — which is why the two insulated strokes of the Carnot cycle are vertical lines on the temperature-entropy plane. For the ideal gas it also means the pocket relation T·V to the power (γ−1) stays constant along the stroke, the tool that sizes the volume jumps in this lesson’s witness.' },
  { kind: 'figure', svg: therm5CFig1(), caption: 'The Carnot cycle on the P-v plane with log scales and the air-cycle witness pinned: two solid isotherms at 600 K and 300 K joined by dashed isentropes through vertices 1–4, with the ledger QH = 119.36 kJ in, QL = 59.68 kJ out, Wnet = 59.68 kJ and η = 0.5.' },
  { kind: 'para', text: 'Read the P-v picture with the witness numbers attached. The hot isotherm at 600 K carries the cycle from state 1 ($V_1 = 0.5$ m³, $P_1 = 344.4$ kPa) to state 2 ($V_2 = 1.0$ m³, $P_2 = 172.2$ kPa) — the volume doubles and the pressure halves, because on an isotherm $PV$ is constant. The first isentrope then flings the gas from 1.0 to $V_3 = 5.6569$ m³ while the pressure collapses to $P_3 = 15.22$ kPa and the temperature falls to 300 K. The cold isotherm recompresses along $P = 86.1/V$ to state 4 ($V_4 = 2.8284$ m³, $P_4 = 30.44$ kPa), and the second isentrope climbs back to state 1. Notice the elegant doubling: each isotherm spans exactly a factor of two in volume, which is what makes the two heat quantities sit in the ratio of the temperatures.' },
  { kind: 'figure', svg: therm5CFig2(), caption: 'The same cycle on the T-s plane becomes a perfect rectangle: the top edge carries QH = TH·Δs = 119.36 kJ, the bottom edge carries QL = TL·Δs = 59.68 kJ, the dashed sides are the isentropes with zero heat, and the strips sit in ratio TH/TL.' },
  { kind: 'para', text: 'The T-s picture is the one to memorize, because it turns the whole cycle into two rectangles stacked on the same base. The top strip, under the $T_H$ isotherm, has area $T_H \\Delta s$ — that is $Q_H$, and on the witness it prices at 119.36 kJ. The bottom strip, under the $T_L$ isotherm, has area $T_L \\Delta s$ — that is $Q_L$, pricing at 59.68 kJ. The two isentropic strokes are vertical lines: no heat, no area. Since both strips share the same base $\\Delta s$, their ratio is forced: $Q_H/Q_L = T_H/T_L$. The efficiency — the leftover middle strip over the whole — is therefore $1 - T_L/T_H$ before any calculation is done. The rectangle does not merely illustrate the ceiling; it IS the ceiling, drawn.' },

  { kind: 'heading', text: 'The Air-Cycle Witness, Computed End to End' },
  { kind: 'para', text: 'Everything above can be asserted; the register prefers it computed. Take 1 kg of air as the working fluid — $R = 0.287$ kJ/kg·K, $\\gamma = 1.4$, so $c_v = R/(\\gamma-1) = 0.7175$ kJ/kg·K — and run the cycle between $T_H = 600$ K and $T_L = 300$ K, starting at $V_1 = 0.5$ m³ and expanding isothermally to $V_2 = 1.0$ m³. Every state, every heat, every work term follows from three closed-form lines, and the efficiency lands on the ceiling formula to the last digit. This is the pinned witness for the whole lesson: no fluid properties invented, no rounding fudged.' },
  { kind: 'example', title: 'The air-cycle witness: 1 kg of air, R = 0.287 kJ/kg·K, γ = 1.4, between TH = 600 K and TL = 300 K, with V₁ = 0.5 m³ and V₂ = 1.0 m³. Compute the full ledger.', steps: [
    'Sol. Split: four strokes, four formulas — isothermal heat, isentropic volume jump, isothermal rejection, and the closing ledger.',
    'Take 1→2, the hot isotherm: QH = m·R·TH·ln(V₂/V₁) = 0.287 × 600 × ln 2 = 119.36 kJ in (ΔU = 0 at constant T, so the boundary work equals the heat).',
    'Now, 2→3, the first isentrope: T·V to the (γ−1) holds, so V₃ = V₂ × (TH/TL) to the 1/(γ−1) = 1.0 × 2 to the 2.5 = 5.6569 m³; the temperature falls 600 → 300 K.',
    'Then, 3→4, the cold isotherm: QL = m·R·TL·ln(V₃/V₄) = 0.287 × 300 × ln 2 = 59.68 kJ out, where V₄ = V₁ × 2 to the 2.5 = 2.8284 m³ — each isotherm spans its own factor of two.',
    'So, the ledger: W_net = QH − QL = 119.36 − 59.68 = 59.68 kJ, and η = 59.68/119.36 = 0.5 = 1 − 300/600 exactly.',
    'Check: the isentropic legs trade cv·ΔT = 0.7175 × 300 = 215.25 kJ of work each way and cancel to zero — they shape the cycle but carry no net work.',
    'Hence the witness stands: QH = 119.36 kJ, QL = 59.68 kJ, W_net = 59.68 kJ, η = 0.5 — the ceiling formula earned on real air numbers.',
  ], answer: 'QH = 119.36 kJ; QL = 59.68 kJ; W_net = 59.68 kJ; η = 0.5 exactly' },
  { kind: 'para', text: 'The pressures deserve their own read because they show how sparse the cycle’s bookkeeping really is. State 1 sits at $P_1 = mRT_H/V_1 = 0.287 \\times 600/0.5 = 344.4$ kPa; the isotherm halves it to $P_2 = 172.2$ kPa. The isentrope to 5.6569 m³ collapses the pressure to $P_3 = 15.22$ kPa, the cold isotherm lifts it to $P_4 = 30.44$ kPa, and the final isentrope returns it to 344.4. Two ratios organize everything: $P_1/P_2 = 2$ and $P_4/P_3 = 2$, the same doubling as the volumes, because each isotherm doubles its span. Nothing here needed a steam table or a fluid property beyond R and γ — the Carnot cycle is the rare machine whose whole ledger fits in four closed-form lines.' },
  { kind: 'table', caption: 'The four-process census of the air-cycle witness — what each stroke does to temperature, heat and work', head: ['Stroke', 'Path', 'Temperature', 'Heat', 'Work'], rows: [
    ['1 → 2', 'isothermal expansion', 'held at TH = 600 K', '+119.36 kJ in', '+119.36 kJ by the gas'],
    ['2 → 3', 'isentropic expansion', '600 K → 300 K', '0', '+215.25 kJ by the gas'],
    ['3 → 4', 'isothermal compression', 'held at TL = 300 K', '−59.68 kJ out', '−59.68 kJ on the gas'],
    ['4 → 1', 'isentropic compression', '300 K → 600 K', '0', '−215.25 kJ on the gas'],
    ['cycle', 'closed loop', 'returns to state 1', 'net +59.68 kJ in', 'W_net = +59.68 kJ out'],
  ] },
  { kind: 'para', text: 'One structural fact in the table repays a second look: the isentropic legs each move 215.25 kJ of work — $c_v$ times the 300 K temperature span — in opposite directions, and their cancellation is not a coincidence of the numbers but the cycle’s signature. Expansion work done by the gas during 2→3 is banked entirely as compression cost during 4→1, because a reversible adiabatic stroke stores and returns exactly what it takes. Whatever net work the cycle delivers therefore comes entirely from the difference between the two isothermal trades — heat in at 600 K, heat out at 300 K — and that observation is the bridge to the identity the next derivation earns.' },
  { kind: 'derivation', title: 'Why QH/QL = TH/TL on the Carnot cycle', statement: 'On the ideal-gas Carnot cycle, show that the heat ratio equals the temperature ratio: both isotherms carry mRT·ln(volume ratio) with the same ratio, so the factor mR·ln r cancels.', steps: [
    { label: 'Heat on an isotherm', explanation: 'For the ideal gas at constant temperature, ΔU = 0, so the first law makes the isotherm’s heat equal its boundary work: Q = mRT·ln(V₂/V₁).', formula: 'Q_{12} = m R T_H \\ln\\frac{V_2}{V_1}' },
    { label: 'The isentropes lock the ratios', explanation: 'Along 2→3 the adiabatic pocket law — temperature times volume to the power (γ−1) held constant — locks TH·V₂ against TL·V₃; along 4→1 it locks TL·V₄ against TH·V₁. Divide the two lines and the temperature ratio cancels:', formula: 'T_H V_2^{\\gamma-1} = T_L V_3^{\\gamma-1}, \\;\\; T_L V_4^{\\gamma-1} = T_H V_1^{\\gamma-1} \\;\\Rightarrow\\; \\frac{V_2}{V_1} = \\frac{V_3}{V_4}' },
    { label: 'Same ratio on both isotherms', explanation: 'Call the common ratio r — on the witness, r = 2. The two isotherms then carry heats that differ only by the temperature factor:', formula: 'Q_H = mRT_H \\ln r, \\quad Q_L = mRT_L \\ln r' },
    { label: 'Take the ratio', explanation: 'The factor mR·ln r appears in both and cancels, leaving a ratio of temperatures alone — on the witness, 119.36/59.68 = 600/300.', formula: '\\frac{Q_H}{Q_L} = \\frac{T_H}{T_L}' },
    { label: 'Read the ceiling', explanation: 'Efficiency is one minus the rejected share, so the cycle hands over the ceiling formula directly — earned from the gas, not asserted.', formula: '\\eta_C = 1 - \\frac{Q_L}{Q_H} = 1 - \\frac{T_L}{T_H}' },
  ], result: '$\\frac{Q_H}{Q_L} = \\frac{T_H}{T_L}$ on the cycle — and $\\eta_C = 1 - T_L/T_H$ follows; the witness: 119.36/59.68 = 600/300' },
  { kind: 'callout', tone: 'insight', title: 'The isentropes are the ceiling’s skeleton', text: 'It is tempting to credit the isotherms alone for the Carnot efficiency, but the isentropic legs do the quiet structural work: they are what force both isotherms to span the same volume ratio, and without that lock the cancellation in QH/QL = TH/TL never happens. The witness makes it visible — each isotherm doubles its volume (V₂/V₁ = 2, V₃/V₄ = 2), each leg trades exactly 215.25 kJ, and the rectangle on the T-s plane is possible only because the adiabatic strokes are reversible. Break any one of them with friction or a finite ΔT and the rectangle distorts; the ceiling formula is the soundness of that rectangle, nothing more.' },

  { kind: 'heading', text: 'The Two Carnot Principles' },
  { kind: 'para', text: 'The cycle earns its exalted status through two statements every thermodynamics text calls the Carnot principles. **Principle 1:** no engine operating between the same two reservoirs can beat the reversible (Carnot) engine — and among reversible engines themselves, all are exactly equally efficient. **Principle 2:** the reversible efficiency depends ONLY on the two reservoir temperatures, never on the working fluid — air, steam, mercury or a fantasy gas, the ceiling is the same. Principle 1 convicts every over-achiever; principle 2 is what lets the efficiency wear a formula with no fluid properties in it. Both are provable in the exact style of lesson 5.1 — assume the violation, couple to a legal device, convict — and the numbers below are pinned.' },
  { kind: 'derivation', title: 'Principle 1, prosecuted: nothing beats the reversible engine', statement: 'A Carnot engine C runs at η = 50% between TH and TL; a claimed engine E runs at η = 60% between the same reservoirs. Couple them and convict E.', steps: [
    { label: 'Size the honest machine', explanation: 'The Carnot engine takes QH = 100 kJ from the hot reservoir, delivers W = 50 kJ, and rejects QL = 50 kJ — an unremarkable ledger for the champion.', formula: 'W_C = 100 \\times 0.5 = 50\\ \\text{kJ}, \\quad Q_{L,C} = 50\\ \\text{kJ}' },
    { label: 'Size the claim', explanation: 'The claimed engine E takes the same QH = 100 kJ but claims η = 60%, so it delivers W = 60 kJ and rejects only QL = 40 kJ.', formula: 'W_E = 100 \\times 0.6 = 60\\ \\text{kJ}, \\quad Q_{L,E} = 40\\ \\text{kJ}' },
    { label: 'Run E forward, C backward', explanation: 'E’s 60 kJ of work drives C in reverse: as a refrigerator C consumes 50 kJ, lifts QL = 50 kJ from TL, and returns QH = 100 kJ to TH. E runs fresh on a new 100 kJ from TH.', formula: 'C\\ reversed:\\ W = 50 \\Rightarrow Q_L = 50\\ \\text{lifted},\\ Q_H = 100\\ \\text{returned}' },
    { label: 'Close the composite ledger', explanation: 'Hot reservoir: E takes 100, C returns 100 — net zero. Cold reservoir: C lifts 50, E rejects 40 — net 10 kJ taken. Work: 60 delivered, 50 consumed — 10 kJ out.', formula: 'TH:\\ -100 + 100 = 0, \\quad TL:\\ 50 - 40 = 10\\ \\text{taken}, \\quad W:\\ 60 - 50 = 10' },
    { label: 'Verdict', explanation: 'The composite is a device taking 10 kJ of heat from a single reservoir (TL) and converting all of it to work — the exact machine Kelvin-Planck forbids. So E cannot exist: no engine beats the reversible one between the same reservoirs.', formula: '\\text{10 kJ from } T_L \\text{ alone} \\to W \\;\\Rightarrow\\; \\text{KP violated}' },
  ], result: '$10\\ \\text{kJ}$ from $T_L$ alone, fully converted — the 60% claim is impossible and the reversible engine is champion' },
  { kind: 'figure', svg: therm5CFig3(), caption: 'The principle-1 prosecution: the claimed 60% engine drives the reversed 50% Carnot, the hot reservoir nets zero, and the composite takes a net 10 kJ from the cold reservoir alone and converts it all to work — Kelvin-Planck violated.' },
  { kind: 'para', text: 'Principle 2 follows from the same machinery pushed one step further. Run two reversible engines with DIFFERENT working fluids between the same reservoirs and suppose their efficiencies differ; then the better one beats the worse one, and the principle-1 composite convicts the worse one as impossible — but both are reversible, and a reversible violation is a contradiction in itself (running the composite backward would erase its own effect). The only consistent conclusion: all reversible engines between the same reservoirs share one efficiency. And since the air-cycle witness computed that shared value as $1 - T_L/T_H$ using nothing but temperatures, the efficiency cannot depend on the fluid — the formula’s blanks have room for exactly two numbers, $T_H$ and $T_L$, and nothing else.' },
  { kind: 'callout', tone: 'theorem', title: 'The two Carnot principles', text: '1 — No engine between two given reservoirs can exceed the reversible efficiency, and all reversible engines between them are equally efficient. 2 — That shared efficiency depends only on TH and TL, never on the working substance. The proof of each is the lesson-5.1 move with pinned numbers: couple the assumed violator to a legal Carnot and the composite becomes a PMM2 (10 kJ from one reservoir, fully converted). The ceiling is therefore universal — a fact about temperature, not about machines.' },

  { kind: 'heading', text: 'The Absolute Temperature Scale Earned' },
  { kind: 'para', text: 'Here is the deepest dividend of the cycle. Principle 2 says every reversible engine between the same reservoirs shares the ratio $Q_H/Q_L$ — a ratio belonging to the PAIR of reservoirs, not to any engine. That makes the ratio a property of the reservoirs themselves, and Kelvin saw what to do with it: define temperature BY it. Let the temperature ratio of two reservoirs be the heat ratio of any reversible engine running between them — $T_H/T_L = Q_H/Q_L$ — and temperature acquires a definition independent of every thermometer fluid, every gas law, every material property. The scale is earned by the same engines it then governs.' },
  { kind: 'para', text: 'One constant fixes the size of the scale, and Kelvin chose it in 1848: the triple point of water — the unique state where ice, liquid water and water vapour coexist — is assigned exactly 273.16 K. The working rule follows: a reversible engine taking heat Q from an unknown reservoir and rejecting Q_tp against a triple-point reservoir reads the unknown as T = 273.16 × Q/Q_tp. The pinned witness: an engine takes 100 J from the unknown and rejects 50 J at the triple point, so T = 273.16 × 100/50 = 546.32 K — the unknown reservoir’s temperature, measured by nothing but a reversible engine and a ratio. No mercury column, no gas bulge, no calibration against a material.' },
  { kind: 'equation', latex: 'T = 273.16 \\times \\frac{Q}{Q_{tp}} \\tag{3}', note: 'the witness: 273.16 × 100/50 = 546.32 K; the triple point pins the scale at 273.16 K' },
  { kind: 'para', text: 'A modern note keeps this honest in 2019 terms. The SI redefined the kelvin by fixing the Boltzmann constant at exactly k = 1.380649 × 10⁻²³ J/K — energy per kelvin, no longer derived from water. The triple point’s 273.16 K remains the right working anchor for this scale-building story, but it is now a measured value with a tiny uncertainty rather than a definition; the definitional load moved from water to k. None of the arithmetic changes: the identity every cycle uses, $\\eta_C = 1 - T_L/T_H$, reads straight off the scale this section built, and the Celsius degree is still exactly one kelvin of interval — only its zero moved, which is the trap the exam callout prices at the end.' },
  { kind: 'callout', tone: 'historical', title: 'Kelvin 1848, the SI 2019', text: '1848: William Thomson (later Lord Kelvin) proposes the absolute scale from Carnot’s engine — temperature defined by heat ratios, anchored at the water triple point 273.16 K. 2019: the SI fixes k = 1.380649 × 10⁻²³ J/K exactly and the kelvin becomes a defined unit; the triple point survives as a calibrated reference. The lesson’s chain — Carnot 1824 to Kelvin 1848 to the 2019 redefinition — is the exam register’s favorite history line, and every link is pinned.' },

  { kind: 'heading', text: 'The Ceiling and the COP Ceilings' },
  { kind: 'para', text: 'With the scale earned, the ceiling ladder reads at sight. Against a 300 K ambient: heat at 500 K carries a ceiling of $1 - 300/500 = 0.4$ — 40%; at 600 K, 50%; at 800 K, 62.5%; at 1000 K, 70%; at 1500 K, 80%. The rungs move slowly at the top — another 500 K of source temperature buys just 10 points above 70% — which is the quantitative reason combined-cycle plants chase every kelvin of firing temperature. The ladder also prices mixed pairs: between 800 K and 400 K the ceiling is $1 - 400/800 = 0.5$, and this is the rung the prosecutions love: an engine claimed at 55% between 800 K and 400 K is claiming to beat a 50% reversible ceiling — impossible by principle 1, convictable by the 5.1 chains in one line.' },
  { kind: 'figure', svg: therm5CFig4(), caption: 'The ceiling ladder against TL = 300 K: 40% at 500 K, 50% at 600 K, 62.5% at 800 K, 70% at 1000 K and 80% at 1500 K, with the dashed 55% claim drawn against the 800/400 rung whose ceiling is only 50% — impossible by principle 1.' },
  { kind: 'para', text: 'The reversed machines carry ceilings of their own, read off the same scale. A reversible refrigerator between $T_H$ and $T_L$ has $COP_{R,C} = T_L/(T_H - T_L)$ — the heat lifted per unit of work, maximized — and the same device as a heat pump has $COP_{HP,C} = T_H/(T_H - T_L) = COP_{R,C} + 1$, the lesson-5.1 identity surviving at the ceiling. The pinned witness: a cold space at 280 K against a warm 320 K — a 40 K span — gives $COP_{R,C} = 280/40 = 7.0$ and $COP_{HP,C} = 320/40 = 8.0$. Any claimed COP above 7.0 for that pair is the refrigerator-side outlaw, and the prosecution below convicts it with the same composite move as always.' },
  { kind: 'equation', latex: 'COP_{R,C} = \\frac{T_L}{T_H - T_L}, \\quad COP_{HP,C} = \\frac{T_H}{T_H - T_L} = COP_{R,C} + 1 \\tag{4}', note: '320/280 → COP_R = 7.0, COP_HP = 8.0; winter 320/270 → 6.4 and 5.4 — narrow spans buy big COPs' },
  { kind: 'derivation', title: 'The over-COP prosecution: a fridge claiming COP 7.5 between 320 K and 280 K', statement: 'The Carnot COP ceiling at 320/280 is COP_R = 7.0. A claimed refrigerator at COP 7.5, driven by the Carnot device run as an engine, yields a composite that moves heat cold-to-hot at zero work. Convict it.', steps: [
    { label: 'Price the Carnot device', explanation: 'Between 320 K and 280 K the span is 40 K: COP_R,C = 280/40 = 7.0 and COP_HP,C = 320/40 = 8.0; run as an engine, the same reversible device has η = 1 − 280/320 = 1/8.', formula: 'COP_{R,C} = \\frac{280}{320 - 280} = 7.0, \\quad \\eta_{engine} = \\frac{1}{8}' },
    { label: 'Run it as the engine', explanation: 'Let the reversible device run as an engine taking QH = 8 kJ from the 320 K side: it delivers W = 8/8 = 1 kJ and rejects QL = 7 kJ to the 280 K side.', formula: 'W = 1\\ \\text{kJ}, \\quad Q_L = 8 - 1 = 7\\ \\text{kJ}' },
    { label: 'Drive the claim', explanation: 'Feed that 1 kJ to the claimed refrigerator: at COP 7.5 it lifts QL = 7.5 × 1 = 7.5 kJ from the cold side and rejects QH = 7.5 + 1 = 8.5 kJ to the warm side.', formula: 'Q_L = 7.5\\ \\text{kJ}, \\quad Q_H = 8.5\\ \\text{kJ}' },
    { label: 'Close the composite ledger', explanation: 'Warm side: 8 taken out, 8.5 returned — net +0.5 kJ received. Cold side: 7 returned, 7.5 lifted — net 0.5 kJ taken. Work: 1 out, 1 in — zero net.', formula: 'TH:\\ 8.5 - 8 = +0.5, \\quad TL:\\ 7.5 - 7 = 0.5\\ \\text{taken}, \\quad W = 0' },
    { label: 'Verdict', explanation: 'The composite moves 0.5 kJ from cold to hot with zero work and no other effect — a Clausius violation. The claim is impossible: no refrigerator beats the Carnot COP between the same reservoirs.', formula: '\\text{0.5 kJ cold} \\to \\text{hot at zero work} \\;\\Rightarrow\\; \\text{Clausius violated}' },
  ], result: '$0.5\\ \\text{kJ}$ moved cold to hot at zero work — the COP 7.5 claim is impossible' },
  { kind: 'callout', tone: 'warn', title: 'Compute in kelvin, always', text: 'The ceiling formulas take ABSOLUTE temperature, and the single most common exam error is feeding them Celsius. The zero-shift trap: 27 °C is 300 K, not 27; a ceiling computed as 1 − 27/87 from Celsius numbers is meaningless. Convert first, always: T(K) = T(°C) + 273.15 in the lab, and the register’s round anchors — 300 K, 280 K, 320 K — are already kelvin. If a problem quotes °C, your first written line should be the conversion; examiners award the mark for exactly that habit.' },

  { kind: 'heading', text: 'The Honest Margin' },
  { kind: 'para', text: 'The ceiling earns its keep when it is used to judge real machines, and the register closes with two reads in opposite directions. First, the winter heat pump: keeping a house at 320 K against a 270 K outdoors is a 50 K span, so the reversible ceilings are $COP_{HP,C} = 320/50 = 6.4$ and $COP_{R,C} = 270/50 = 5.4$. The heat pump’s promise is therefore 6.4 kW of heat delivered per kW of work paid — and this is a ceiling, so a real heat pump delivers less. Notice how the narrow span flatters the number: the SAME hardware on a summer job (320 K versus 280 K) ceilings at 8.0, because there is less temperature cliff to climb. COP ceilings reward gentle lifts, which is why district-heat systems and warm-air coils care so much about small temperature gaps.' },
  { kind: 'para', text: 'Second, the power side, read as an honest-margin census in the style of lesson 5.2. A modern combined-cycle plant converts roughly 60% of its fuel’s heat to work. Its ceiling — against a 1000 K firing temperature and a 300 K ambient — is $1 - 300/1000 = 0.7$: 70%. The margin is 10 points of efficiency, and the fraction reached is $60/70 = 85.7\\%$ of the ceiling. That 14.3-point remainder is not sloth; it is the census of lesson 5.2 itemized in points — combustion’s finite-rate chemistry, finite-ΔT heat transfer in every exchanger, friction in every bearing and blade, the unrestrained leftovers of throttling. The Carnot ceiling tells the designer exactly how much is on the table; the census tells them where it went.' },
  { kind: 'para', text: 'And the two reads share one moral: the ceiling is the only honest zero on the scale. An engine at 60% of a 70% ceiling is a good machine; an engine claiming 75% against the same ceiling is not a good machine but a false statement, convictable in three lines. Every number in this lesson — the witness’s 119.36 and 59.68, the 546.32 K of the scale witness, the 7.0 and 8.0 of the COP ceilings, the 6.4 of the winter pump — exists to keep that distinction mechanical: compute the ceiling first, compare honestly second, prosecute third. The chapter’s direction law, equivalence proof and ceiling are one instrument, and you have now held every part of it.' },
  { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'Every GATE, NEET-syllabus and university paper prices this lesson: η_C = 1 − T_L/T_H with kelvin discipline (the 27 °C = 300 K trap), the COP ceilings COP_R,C = T_L/(T_H − T_L) and COP_HP,C = COP_R,C + 1, over-claim prosecutions (55% at 800/400; COP 7.5 at 320/280), and the principle-1 composite. Pinned drills: the ladder 40/50/62.5/70/80, the witness 119.36/59.68/0.5, the scale witness 546.32 K, the winter pump 6.4/5.4, the margin 70 − 60 = 10 points at 85.7%. OUR OWN framings throughout — the machines change, the audit does not.' },
  { kind: 'terms', items: [
    { term: 'Carnot cycle', def: 'the fully reversible four-stroke cycle — isothermal expansion at TH, isentropic expansion, isothermal compression at TL, isentropic compression — the only cycle that sits exactly on the ceiling' },
    { term: 'Carnot principles', def: '1: no engine between the same reservoirs beats the reversible one; 2: the reversible efficiency depends only on TH and TL, never on the working fluid' },
    { term: 'absolute temperature scale', def: 'temperature defined by reversible heat ratios, T ∝ Q; the triple point pins it: T = 273.16 × Q/Q_tp — the witness reads 546.32 K from a 100/50 engine' },
    { term: 'Carnot efficiency', def: 'η_C = 1 − T_L/T_H; the ladder at a 300 K ambient reads 40%, 50%, 62.5%, 70%, 80% for 500/600/800/1000/1500 K sources' },
    { term: 'isentropic process', def: 'adiabatic AND reversible: entropy held constant (chapter 6), temperature × volume to the (γ−1) held fixed for the ideal gas; the cycle’s two Q = 0 legs trade 215.25 kJ each way and cancel' },
    { term: 'COP ceiling', def: 'COP_R,C = T_L/(T_H − T_L) and COP_HP,C = T_H/(T_H − T_L) = COP_R,C + 1; 320/280 → 7.0 and 8.0; winter 320/270 → 5.4 and 6.4' },
    { term: 'triple point of water', def: 'the ice-liquid-vapour coexistence state assigned exactly 273.16 K in 1848 — the anchor that fixed the absolute scale’s size; since 2019 a measured value beside the exact k = 1.380649 × 10⁻²³ J/K' },
    { term: 'reversible engine', def: 'the champion machine of principle 1: frictionless, quasi-static, infinitesimal-ΔT — all reversible engines between the same reservoirs share one efficiency' },
    { term: 'the air-cycle witness', def: '1 kg of air, R = 0.287, γ = 1.4, 600 K/300 K, V₁ = 0.5 → V₂ = 1.0: QH = 119.36, QL = 59.68, W_net = 59.68 kJ, η = 0.5 exact' },
    { term: 'honest margin', def: 'ceiling minus actual: the 60% plant against a 70% ceiling at 1000/300 leaves 10 points, 85.7% of the ceiling reached — the rest is the 5.2 census in points' },
  ] },
  { kind: 'quiz', title: 'Checkpoint: the ceiling, earned', items: [
    {
      q: 'The four Carnot processes, in cycle order, are',
      options: [
        'isentropic expansion, isothermal at TH, isentropic compression, isothermal at TL',
        'isothermal expansion at TH, isentropic expansion, isothermal compression at TL, isentropic compression',
        'two isothermal expansions followed by two isentropic compressions',
        'adiabatic intake, isothermal expansion, adiabatic exhaust, isothermal compression',
        'isothermal at TL first, then isentropic, then isothermal at TH, then isentropic',
      ],
      answer: 1,
      explain: 'The cycle runs 1→2 isothermal expansion on TH taking QH in, 2→3 isentropic expansion cooling TH to TL, 3→4 isothermal compression on TL rejecting QL, 4→1 isentropic compression warming back to TH. Option 0 swaps the roles of the strokes, option 2 never recompresses at the hot temperature, and option 4 is the cycle run in the refrigeration direction.',
    },
    {
      q: 'Which statement is the second Carnot principle?',
      options: [
        'a reversible engine can beat any irreversible engine by any margin desired',
        'reversible engines differ only in power output, never in fuel use',
        'the Carnot efficiency depends on the working fluid’s specific heat ratio',
        'only an ideal gas can execute the Carnot cycle',
        'the reversible efficiency between two reservoirs depends only on TH and TL, never on the working fluid',
      ],
      answer: 4,
      explain: 'Principle 2 strips the fluid out: all reversible engines between the same reservoirs share one efficiency, and the air-cycle witness computed it as 1 − TL/TH with only temperatures in the formula. Option 3 confuses the teaching example (air) with the theorem, option 2 is precisely what the principle denies, and options 0 and 1 belong to no principle at all.',
    },
    {
      q: 'A reservoir at 800 K works against a 300 K ambient. The Carnot ceiling is',
      options: [
        '80% — the top rung',
        '50% — the middle rung',
        '70% — the 1000 K rung',
        '62.5% — 1 − 300/800',
        '40% — the bottom rung',
      ],
      answer: 3,
      explain: 'The ladder reads η_C = 1 − TL/TH = 1 − 300/800 = 0.625. The distractors are neighboring rungs: 40% is the 500 K rung, 50% is 600 K (and also the 800/400 pair), 70% is 1000 K and 80% is 1500 K. Compute in kelvin and read the ladder — never guess by proximity.',
    },
    {
      q: 'A reversible engine takes 100 J from an unknown reservoir and rejects 50 J to a triple-point reservoir. The unknown temperature is',
      options: [
        '546.32 K — T = 273.16 × 100/50',
        '200 K — the heat ratio inverted',
        '273.16 K — every reservoir reads as the anchor',
        '100 K — the heat taken sets the scale directly',
        '546.32 °C — kelvin and Celsius are the same scale',
      ],
      answer: 0,
      explain: 'The scale definition is T = 273.16 × Q/Q_tp, so the witness reads 273.16 × 100/50 = 546.32 K. Option 1 inverts the ratio, option 2 confuses the anchor with the unknown, option 3 forgets the anchor factor entirely, and option 4 forgets that Celsius shares the kelvin interval but not its zero.',
    },
    {
      q: 'A cold space sits at 280 K against a 320 K warm side. The reversible COP ceilings are',
      options: [
        'COP_R = 320/40 = 8.0 — the heat-pump formula on the fridge',
        'COP_R = 40/280 = 0.143 — the span over the cold temperature',
        'COP_R = 7.5 — the value the prosecution convicts',
        'COP_R = 2.0 — half the temperature ratio',
        'COP_R = 280/40 = 7.0, with COP_HP = 320/40 = 8.0 = COP_R + 1',
      ],
      answer: 4,
      explain: 'The reversible ceilings are COP_R,C = TL/(TH − TL) = 280/40 = 7.0 and COP_HP,C = TH/(TH − TL) = 320/40 = 8.0, one apart by the lesson-5.1 identity. Option 0 swaps the formulas, option 1 inverts the fraction, and option 2 is exactly the over-claim the over-COP prosecution convicts — 7.5 above the 7.0 ceiling is impossible.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'What makes the Carnot cycle the ceiling machine? Name the property every one of its four strokes shares and why that property matters.',
        solution: [
          'Sol. Split: one shared property, four strokes, one consequence.',
          'Take the property: every stroke is reversible — isothermal heat exchange at infinitesimal differences on each reservoir, isentropic (adiabatic and reversible) strokes between them.',
          'Now, why it matters: any irreversibility anywhere creates a one-way loss that drags the engine below the ceiling of principle 1.',
          'So, the cycle is the ceiling machine by construction — the best the second law licenses between two reservoirs.',
          'Hence reversibility is not a nicety here; it is the entire claim, computed by the witness and defended by principle 1.',
        ],
        answer: 'every stroke is reversible — the cycle is the best the second law licenses between two reservoirs',
      },
      {
        q: 'Define isentropic and identify the two isentropic strokes of the Carnot cycle, saying what each does to the gas temperature.',
        solution: [
          'Sol. Split: definition first, then locate the strokes.',
          'Take the definition: isentropic = adiabatic AND reversible — no heat crosses, no irreversibility generates; entropy constancy is chapter 6’s language for it.',
          'Now, stroke 2→3: isentropic expansion — the gas pays for its own expansion and cools from TH to TL.',
          'Then, stroke 4→1: isentropic compression — the stored work warms the gas from TL back to TH.',
          'Hence the two Q = 0 legs are the cycle’s skeleton: on the witness each trades 215.25 kJ and the pair cancels.',
        ],
        answer: 'isentropic = adiabatic and reversible; 2→3 cools TH → TL, 4→1 warms TL → TH',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Name the four Carnot processes in order, each with its heat role.',
        solution: [
          'Sol. Split: the cycle order 1→2→3→4→1, one heat role per stroke.',
          'Take 1→2: isothermal expansion at TH — heat QH comes in.',
          'Now, 2→3: isentropic expansion — no heat, the temperature falls TH to TL.',
          'Then, 3→4: isothermal compression at TL — heat QL goes out.',
          'Finally, 4→1: isentropic compression — no heat, the temperature rises TL to TH.',
          'Hence two heat doors at exactly the reservoir temperatures, two insulated strokes between them.',
        ],
        answer: 'isothermal expansion at TH (QH in) → isentropic expansion → isothermal compression at TL (QL out) → isentropic compression',
      },
      {
        q: 'Compute the Carnot efficiency for a source at 800 K rejecting to 400 K, and place it on the ladder.',
        solution: [
          'Sol. Split: the formula, then the ladder placement.',
          'Take the ceiling: η_C = 1 − TL/TH = 1 − 400/800 = 0.5 — a 50% ceiling.',
          'Now, the placement: 800 K against 300 K reads 62.5%, but against a 400 K sink the pair reads 50% — the sink matters as much as the source.',
          'So, the lesson: quote BOTH reservoirs when quoting a ceiling; the same source changes rungs with its sink.',
          'Hence η_C = 50% for the 800/400 pair.',
        ],
        answer: 'η_C = 1 − 400/800 = 0.5 = 50%',
      },
      {
        q: 'State the second Carnot principle and give the one-line evidence for it from the air-cycle witness.',
        solution: [
          'Sol. Split: the principle, then the witness line that proves it.',
          'Take the principle: the reversible efficiency between two reservoirs depends only on TH and TL, never on the working fluid.',
          'Now, the evidence: the witness computed η = 1 − 300/600 = 0.5 using R = 0.287 and γ = 1.4 for air — and every fluid property cancelled before the final line.',
          'So, the formula’s blanks hold exactly two numbers: the two reservoir temperatures.',
          'Hence principle 2 is visible in the algebra itself: the cancellation of mR·ln r IS the fluid-independence.',
        ],
        answer: 'the reversible efficiency depends only on TH and TL, never on the working fluid',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A claimed engine runs between 800 K and 400 K at η = 55%. Convict or clear it.',
        solution: [
          'Sol. Split: ceiling first, comparison second, prosecution third.',
          'Take the ceiling: η_C = 1 − 400/800 = 0.5 — the reversible rung for this pair is 50%.',
          'Now, the claim: 55% exceeds 50%, so the engine claims to beat the reversible champion between the same reservoirs.',
          'So, the prosecution: couple the claimer to a reversed Carnot (the principle-1 move) and the composite becomes a PMM2 — heat from one reservoir fully converted.',
          'Hence impossible: no engine between 800 K and 400 K converts more than half of its heat into work.',
        ],
        answer: 'impossible — the 800/400 ceiling is 50% and the claim beats it',
      },
      {
        q: 'Compute both reversible COP ceilings for a cold space at 280 K served from a 320 K warm side, and verify the +1 identity.',
        solution: [
          'Sol. Split: the span, the two formulas, the identity.',
          'Take the span: TH − TL = 320 − 280 = 40 K.',
          'Now, the ceilings: COP_R,C = 280/40 = 7.0 and COP_HP,C = 320/40 = 8.0.',
          'Check: COP_HP,C = COP_R,C + 1 — 8.0 = 7.0 + 1 ✓.',
          'Hence 7.0 and 8.0: the narrow 40 K span is what makes both numbers generous.',
        ],
        answer: 'COP_R,C = 7.0; COP_HP,C = 8.0 (7.0 + 1)',
      },
      {
        q: 'Quote the air-cycle witness ledger — QH, QL, W_net and η — and verify that the heat ratio equals the temperature ratio.',
        solution: [
          'Sol. Split: the four ledger lines, then the ratio check.',
          'Take the heats: QH = 119.36 kJ in on the 600 K isotherm; QL = 59.68 kJ out on the 300 K isotherm.',
          'Now, the ledger: W_net = 119.36 − 59.68 = 59.68 kJ and η = 59.68/119.36 = 0.5.',
          'So, the ratio: QH/QL = 119.36/59.68 = 2, and TH/TL = 600/300 = 2 — the identity holds line for line.',
          'Hence the witness closes exactly: η = 0.5 = 1 − 300/600, earned on real air numbers.',
        ],
        answer: 'QH = 119.36 kJ; QL = 59.68 kJ; W_net = 59.68 kJ; η = 0.5; QH/QL = TH/TL = 2',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'On the air-cycle witness (TH = 600 K, TL = 300 K, γ = 1.4, V₂ = 1.0 m³, V₁ = 0.5 m³), compute V₃ and V₄ and state the volume ratio each isotherm spans.',
        solution: [
          'Sol. Split: the isentropic pocket law for each adiabatic leg, then the ratio read.',
          'Take 2→3: V₃ = V₂ × (TH/TL) to the power 1/(γ−1) = 1.0 × 2 to the 2.5 = 5.6569 m³.',
          'Now, 4→1: the same factor appears, so V₄ = V₁ × 2 to the 2.5 = 0.5 × 5.6569 = 2.8284 m³.',
          'So, the ratios: V₂/V₁ = 2 and V₃/V₄ = 5.6569/2.8284 = 2 — each isotherm spans its own factor of two.',
          'Hence V₃ = 5.6569 m³ and V₄ = 2.8284 m³, and the locked equal ratios are what cancel mR·ln r in QH/QL = TH/TL.',
        ],
        answer: 'V₃ = 5.6569 m³; V₄ = 2.8284 m³; both isotherms span a ratio of 2',
        figures: [{ caption: 'The cycle witness marked on the P-v plane: vertices at V1 0.5 with P1 344.4, V2 1.0 with P2 172.2, V3 5.6569 with P3 15.22 and V4 2.8284 with P4 30.44, isotherms at 600 and 300 kelvin, and the verdict η = 0.5 exactly', svg: therm5CSolCycle() }],
      },
      {
        q: 'Compute all four vertex pressures of the air-cycle witness (m = 1 kg, R = 0.287 kJ/kg·K) at states 1 (600 K, 0.5 m³), 2 (600 K, 1.0 m³), 3 (300 K, 5.6569 m³) and 4 (300 K, 2.8284 m³).',
        solution: [
          'Sol. Split: PV = mRT at each vertex, one line each.',
          'Take the hot isotherm: P₁ = 0.287 × 600/0.5 = 344.4 kPa and P₂ = 0.287 × 600/1.0 = 172.2 kPa — the doubling of V halves P.',
          'Now, the cold isotherm: P₃ = 0.287 × 300/5.6569 = 15.22 kPa and P₄ = 0.287 × 300/2.8284 = 30.44 kPa.',
          'So, the ratios: P₁/P₂ = 2 and P₄/P₃ = 2 — the same doubling, mirrored on both isotherms.',
          'Hence the pressure census 344.4 → 172.2 → 15.22 → 30.44 → back to 344.4 kPa closes the cycle.',
        ],
        answer: 'P₁ = 344.4; P₂ = 172.2; P₃ = 15.22; P₄ = 30.44 kPa',
      },
      {
        q: 'Show that the isentropic legs of the air-cycle witness carry no net work, using cv = R/(γ−1) and the 300 K span.',
        solution: [
          'Sol. Split: each leg’s magnitude, then the cancellation.',
          'Take cv: R/(γ−1) = 0.287/0.4 = 0.7175 kJ/kg·K.',
          'Now, each leg: |W| = cv × ΔT = 0.7175 × 300 = 215.25 kJ — done BY the gas in expansion 2→3, done ON the gas in compression 4→1.',
          'So, the net: +215.25 − 215.25 = 0 — the legs bank and return exactly, because they are reversible and adiabatic.',
          'Hence W_net = QH − QL = 119.36 − 59.68 = 59.68 kJ comes entirely from the two isothermal trades.',
        ],
        answer: '215.25 kJ each way, net 0; W_net = 59.68 kJ comes from the isotherms',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'Run the full principle-1 proof: C at η = 50% and E claimed at η = 60% between the same reservoirs, each taking QH = 100 kJ. Deliver the verdict.',
        solution: [
          'Sol. Split: size both machines, couple them, close the composite, convict.',
          'Take the honest machine: C delivers W = 50 kJ and rejects QL = 50 kJ.',
          'Now, the claim: E delivers W = 60 kJ and rejects only QL = 40 kJ.',
          'So, run E forward driving C backward: C consumes 50 of E’s 60, lifts QL = 50 kJ from TL and returns QH = 100 kJ to TH; E takes a fresh 100 kJ from TH and rejects 40 to TL.',
          'Close the composite: TH nets zero (100 out, 100 back); TL nets 10 kJ taken (50 lifted, 40 returned); the surroundings gain 60 − 50 = 10 kJ of work.',
          'Hence the verdict: the composite takes 10 kJ from TL alone and converts it all to work — KP violated — so the 60% engine cannot exist.',
        ],
        answer: 'the composite takes 10 kJ from TL alone and converts it all to work — KP violated; E is impossible',
        figures: [{ caption: 'The principle-1 prosecution with the pinned numbers: E delivers 60 of work, the reversed Carnot consumes 50 to lift 50 and return 100, and the composite nets 10 kilojoules taken from the cold reservoir alone', svg: therm5CSolProsecution() }],
      },
      {
        q: 'Three reversible engines each take QH = 100 kJ: from reservoirs at 400 K, 600 K and 800 K, all rejecting to 300 K. Compute each QL and η, and state what stays constant across the three.',
        solution: [
          'Sol. Split: three rungs of the ceiling, one shared anchor.',
          'Take 400 K: η = 1 − 300/400 = 0.25, so W = 25 kJ and QL = 75 kJ.',
          'Now, 600 K: η = 1 − 300/600 = 0.5, so W = 50 kJ and QL = 50 kJ.',
          'Then, 800 K: η = 1 − 300/800 = 0.625, so W = 62.5 kJ and QL = 37.5 kJ.',
          'So, the constant: the SAME formula priced all three engines — only the reservoir temperatures changed, which is principle 2 in action.',
          'Hence the ladder QL = 75 / 50 / 37.5 kJ at η = 25% / 50% / 62.5% — ratio-only dependence, no fluid anywhere.',
        ],
        answer: 'QL = 75 / 50 / 37.5 kJ at η = 25% / 50% / 62.5% for 400 / 600 / 800 K',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Prosecute the claimed refrigerator: COP = 7.5 between 320 K and 280 K, driven by the Carnot device (ceiling COP_R = 7.0) run as an engine with QH = 8 kJ. Deliver the verdict.',
        solution: [
          'Sol. Split: price the Carnot device, drive the claim, close the composite, convict.',
          'Take the Carnot device: the 40 K span gives COP_R,C = 280/40 = 7.0, so as an engine it runs at η = 1 − 280/320 = 1/8.',
          'Now, the engine: with QH = 8 kJ from the 320 K side it delivers W = 1 kJ and rejects QL = 7 kJ to the 280 K side.',
          'Then, the claim: the claimed fridge consumes that 1 kJ, lifting QL = 7.5 × 1 = 7.5 kJ from the cold side and rejecting QH = 7.5 + 1 = 8.5 kJ to the warm side.',
          'So, the composite: warm side 8 taken, 8.5 returned (net +0.5); cold side 7 returned, 7.5 lifted (net 0.5 taken); work 1 out, 1 in — zero.',
          'Hence the verdict: the composite moves 0.5 kJ cold to hot at zero work — Clausius violated — so the COP 7.5 fridge is impossible.',
        ],
        answer: 'the composite moves 0.5 kJ cold to hot at zero work — Clausius violated; the COP 7.5 fridge is impossible',
        figures: [{ caption: 'The over-COP prosecution compact: the Carnot device delivers 1 kJ of work from 8 taken and 7 rejected, the claimed fridge lifts 7.5 and rejects 8.5, and the composite moves 0.5 kilojoules cold to hot at zero net work', svg: therm5CSolCOP() }],
      },
      {
        q: 'The honest margin: a combined-cycle plant converts 60% of its heat while its ceiling against a 1000 K source and 300 K ambient is 70%. Compute the margin in points and as a fraction of the ceiling, and name what owns the remainder.',
        solution: [
          'Sol. Split: the ceiling, the margin, the owner.',
          'Take the ceiling: η_C = 1 − 300/1000 = 0.7 — a 70% ceiling.',
          'Now, the margin: 70 − 60 = 10 points of efficiency held by irreversibilities.',
          'So, the fraction reached: 60/70 = 0.857 — the plant achieves 85.7% of what the second law licenses.',
          'Hence the remainder is the lesson-5.2 census in points — combustion, finite-ΔT heat transfer, friction — not missing fuel and not a first-law failure.',
        ],
        answer: 'margin 10 points; 60/70 = 85.7% of the ceiling; the remainder is the 5.2 census',
      },
    ] },
  ] },
  { kind: 'formula', name: 'Carnot efficiency (the ceiling)', latex: '\\eta_C = 1 - \\frac{T_L}{T_H}', note: 'the ladder at a 300 K ambient: 500 K → 40%, 600 K → 50%, 800 K → 62.5%, 1000 K → 70%, 1500 K → 80%' },
  { kind: 'formula', name: 'The reversible heat ratio', latex: '\\frac{Q_H}{Q_L} = \\frac{T_H}{T_L}', note: 'the witness closes it: 119.36/59.68 = 600/300' },
  { kind: 'formula', name: 'The absolute scale (Kelvin 1848)', latex: 'T = 273.16 \\times \\frac{Q}{Q_{tp}}', note: 'the witness: 273.16 × 100/50 = 546.32 K; the triple point pins 273.16 K, and since 2019 k = 1.380649 × 10⁻²³ J/K defines the kelvin' },
  { kind: 'formula', name: 'Refrigerator COP ceiling', latex: 'COP_{R,C} = \\frac{T_L}{T_H - T_L}', note: '320/280 → 280/40 = 7.0; winter 320/270 → 270/50 = 5.4' },
  { kind: 'formula', name: 'Heat-pump COP ceiling', latex: 'COP_{HP,C} = \\frac{T_H}{T_H - T_L} = COP_{R,C} + 1', note: '320/280 → 8.0; winter 320/270 → 6.4 kW of heat per kW of work' },
  { kind: 'formula', name: 'Isothermal heat of the witness', latex: 'W_{iso} = m R T \\ln\\frac{V_2}{V_1}', note: '0.287 × 600 × ln 2 = 119.36 kJ in; the isentropic legs trade cv·ΔT = 215.25 kJ each way and cancel' },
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

export const lessonTherm5C: Lesson = {
  id: 'therm-carnot-ceiling',
  number: '5.3',
  title: 'The Carnot Ceiling',
  concepts: [
    'Carnot cycle', 'Carnot principles', 'absolute temperature scale', 'Carnot efficiency',
    'isentropic process', 'COP ceiling', 'triple point of water', 'reversible engine',
  ],
  objectives: [
    'walk the four Carnot processes on the P-v and T-s planes and read the cycle as a rectangle',
    'state the two Carnot principles and run the principle-1 proof with the pinned 100/60/50 numbers',
    'earn the absolute scale T = 273.16 × Q/Q_tp and the identity QH/QL = TH/TL',
    'compute Carnot efficiencies and COP ceilings and prosecute over-claims (55% at 800/400; COP 7.5 at 320/280)',
    'compute the full air-cycle witness ledger: volumes, pressures, heats, work and η = 0.5 exact',
    'read the honest-margin census: a 60% plant against a 70% ceiling keeps 85.7% of what the second law licenses',
  ],
  prerequisites: ['therm-kelvin-planck-clausius-equivalent', 'therm-reversibility-honest-census'],
  sources: ['thermo-ch05-ground'],
  blocks: therm5CBlocks,
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'the-second-law',
  title: 'The Second Law',
  summary:
    'Direction as a physical law taught as three live registers: the two statements of the second law shown equivalent (Kelvin-Planck against Clausius, the composite chains run with numbers both ways, PMM2 named and priced); reversibility with its honest census (the eight irreversibilities classified internal against external, the paddle-wheel and free-expansion witnesses priced, the quality ladder 1 - T0/TH earning 70/50/25/6.25 per cent, the reversal test’s 0.98 kJ shortfall); and the Carnot ceiling (the four reversible strokes computed end to end on 1 kg of air - QH 119.36, QL 59.68, W 59.68 kJ, efficiency 0.5 exact - the two Carnot principles proven with numbers, the absolute scale earned at 273.16 K, the COP ceilings 7.0/8.0 and 6.4/5.4, the over-claims prosecuted, the honest margin read).',
  status: 'complete',
  lessons: [lessonTherm5A, lessonTherm5B, lessonTherm5C],
}
