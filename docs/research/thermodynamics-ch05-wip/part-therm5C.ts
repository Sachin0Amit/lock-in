import type { Lesson } from '../../../src/data/library/types'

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
