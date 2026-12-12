/* part-mech501 — seat 5.1 'Centroids by Composite Parts' (ENG RUN 8, Task 2-a).
 * Every number rides the 167 GREEN pins of scripts/pin_check_mech5.py; derived
 * exercise numbers were recomputed from the engine's constants at full precision.
 * Staged saves: helpers + all figures + opening first, then sec1-sec7 prose,
 * then terms + formula + quiz + exercises + the lesson export. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c51 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f51 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech5ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech5ATxt = (x: number, y: number, s: string, size = 13, color = c51.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f51}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech5ALine = (x1: number, y1: number, x2: number, y2: number, color = c51.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5ACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5APoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5ADot = (x: number, y: number, color = c51.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech5AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c51.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech5AArrow = (x1: number, y1: number, x2: number, y2: number, color = c51.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech5AHatch = (x1: number, y1: number, x2: number, y2: number, color = c51.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech5ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c51.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech5ATxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech5ATxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour on the ring (r = 11 >= 10.5) */
const mech5ABadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c51.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f51}" font-size="11.5" fill="${c51.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* chip label: computed pill width, text never smaller than 10.5 (P17 floor 9.5) */
const mech5APill = (x: number, y: number, s: string, ring: string, ink = c51.ink, fill = c51.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f51}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
/* semicircle with flat side down (bulge up) as a closed path */
const mech5ASemi = (cx: number, yb: number, r: number, fill: string, stroke = c51.ink, sw = 2, dash = ''): string =>
  `<path d="M ${cx - r} ${yb} A ${r} ${r} 0 0 1 ${cx + r} ${yb} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5ASemiArc = (cx: number, yb: number, r: number, stroke = c51.ink, sw = 2, dash = ''): string =>
  `<path d="M ${cx - r} ${yb} A ${r} ${r} 0 0 1 ${cx + r} ${yb}" fill="none" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/* ==== STAGE 1 FIGURES ==== */

/* F1 — the chapter T-section (W1): flange 200×30 on web 30×170, origin bottom-centre, ȳ = 139.054054 */
const mech5AF1 = (): string => {
  const b: string[] = []
  /* scale 1.6 px/mm; origin bottom-centre at (370, 380) */
  b.push(mech5ARect(346, 108, 48, 272, c51.panel, c51.ink, 2))   /* web 30 × 170 */
  b.push(mech5ARect(210, 60, 320, 48, c51.panel, c51.ink, 2))    /* flange 200 × 30 */
  b.push(mech5ABadge(370, 84, '1', c51.amber))                   /* flange centroid at 185 */
  b.push(mech5APill(392, 88, 'A₁ = 6000 mm², ȳ₁ = 185 mm', c51.amber))
  b.push(mech5ABadge(370, 244, '2', c51.amber))                  /* web centroid at 85 */
  b.push(mech5APill(394, 250, 'A₂ = 5100 mm², ȳ₂ = 85 mm', c51.amber))
  /* the composite centroid axis at 380 − 139.054054×1.6 = 157.5 */
  b.push(mech5ALine(150, 157.5, 590, 157.5, c51.teal, 2, '7 5'))
  b.push(mech5ADot(370, 157.5, c51.teal, 5))
  b.push(mech5APill(58, 162, 'ȳ = 139.054054 mm', c51.teal, c51.tealInk))
  b.push(mech5ABadge(150, 157.5, '3', c51.teal))
  /* dimensions true to scale */
  b.push(mech5ADim(210, 44, 530, 44, '200 mm'))
  b.push(mech5ADim(560, 60, 560, 108, '30 mm'))
  b.push(mech5ADim(322, 108, 322, 380, '170 mm'))
  b.push(mech5ATxt(370, 418, 'x̄ = 0 by the mirror law — every part straddles the vertical axis of symmetry', 11.5, c51.ink, 'middle', '600'))
  return mech5ASvg(740, 440, 'The T-section composite plate: flange 200 by 30 millimetres on a web 30 by 170, areas 6000 and 5100 square millimetres, centroid 139.054054 millimetres above the base, x-bar zero by the mirror law', b.join(''))
}

/* F2 — the standard registers (W2/W3/W4): semicircle area, quarter-circle area, semicircular arc */
const mech5AF2 = (): string => {
  const b: string[] = []
  /* panel A: semicircle AREA r = 60, scale 1.0, flat side down, bulge up, base y = 230 */
  b.push(mech5ASemi(130, 230, 60, c51.panel, c51.ink, 2))
  b.push(mech5ALine(64, 230, 196, 230, c51.ink, 1.6))
  b.push(mech5ADot(130, 204.5, c51.teal, 5))
  b.push(mech5ALine(130, 230, 130, 204.5, c51.teal, 1.4, '4 3'))
  b.push(mech5ATxt(130, 118, 'A = 5654.866776 mm²', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(130, 138, 'ȳ = 4r/3π = 25.464791 mm', 11.5, c51.teal, 'middle', '700'))
  b.push(mech5ATxt(130, 156, 'r = 60', 10.5, c51.mid, 'middle'))
  b.push(mech5ATxt(130, 254, 'semicircle AREA (flat down)', 11, c51.ink, 'middle', '700'))
  /* panel B: quarter-circle AREA r = 80, scale 1.0, corner at (280, 240) */
  b.push(`<path d="M 280 240 L 360 240 A 80 80 0 0 0 280 160 Z" fill="${c51.panel}" stroke="${c51.ink}" stroke-width="2"/>`)
  b.push(mech5ADot(314, 206, c51.teal, 5))
  b.push(mech5ALine(280, 240, 314, 206, c51.teal, 1.4, '4 3'))
  b.push(mech5ATxt(320, 118, 'x̄ = ȳ = 4r/3π = 33.953055 mm', 11.5, c51.teal, 'middle', '700'))
  b.push(mech5ATxt(320, 136, 'A = 5026.548246 mm²', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(320, 154, 'r = 80', 10.5, c51.mid, 'middle'))
  b.push(mech5ATxt(320, 264, 'quarter-circle AREA', 11, c51.ink, 'middle', '700'))
  /* panel C: semicircular ARC r = 100, drawn at 0.9 px/mm (r = 90), base y = 240 */
  b.push(mech5ASemiArc(610, 240, 90, c51.orange, 2.2, '7 5'))
  b.push(mech5ALine(514, 240, 706, 240, c51.mid, 1.4, '4 4'))
  b.push(mech5ADot(610, 182.7, c51.orange, 5))
  b.push(mech5ALine(610, 240, 610, 182.7, c51.orange, 1.4, '4 3'))
  b.push(mech5ATxt(610, 118, 'ȳ = 2r/π = 63.661977 mm', 11.5, c51.orange, 'middle', '700'))
  b.push(mech5ATxt(610, 136, 'L = πr = 314.159265 mm', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(610, 154, 'r = 100 (drawn 0.9×)', 10.5, c51.mid, 'middle'))
  b.push(mech5ATxt(610, 264, 'semicircular ARC', 11, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(370, 296, 'the two registers: AREAS put the centroid 4r/(3π) above the flat, ARCS put it 2r/π above the centre — never mix them', 11.5, c51.ink, 'middle', '600'))
  return mech5ASvg(740, 310, 'The two standard centroid registers side by side: the semicircle area 5654.866776 square millimetres with centroid 25.464791 above the flat, the quarter-circle area with centroid 33.953055, and the semicircular arc with centroid 63.661977 above its centre', b.join(''))
}

/* F3 — the crown plate before and after the hole (W5): ȳ 168.218190 → 163.208759 */
const mech5AF3 = (): string => {
  const b: string[] = []
  /* scale 1.0 px/mm; base y = 350; plate 200 wide × 200 tall; crown r = 60 on the flange top (y = 150) */
  const panel = (cx: number, hole: boolean): void => {
    b.push(mech5ARect(cx - 15, 180, 30, 170, c51.panel, c51.ink, 2))      /* web 30 × 170 */
    b.push(mech5ARect(cx - 100, 150, 200, 30, c51.panel, c51.ink, 2))     /* flange 200 × 30 */
    b.push(mech5ASemi(cx, 150, 60, c51.panel, c51.ink, 2))                /* crown */
    if (hole) b.push(mech5ACirc(cx, 120, 20, c51.white, c51.red, 2))
  }
  panel(210, false)
  panel(530, true)
  /* the two centroid axes: 350 − 168.218190 = 181.8 and 350 − 163.208759 = 186.8 */
  b.push(mech5ALine(80, 181.8, 340, 181.8, c51.teal, 1.8, '7 5'))
  b.push(mech5ALine(400, 186.8, 660, 186.8, c51.teal, 1.8, '7 5'))
  b.push(mech5APill(28, 197, 'before: ȳ = 168.218190 mm', c51.teal, c51.tealInk))
  b.push(mech5APill(348, 202, 'after: ȳ = 163.208759 mm', c51.teal, c51.tealInk))
  b.push(mech5ATxt(210, 78, 'crown semicircle r = 60 rides the flange top', 11, c51.ink, 'middle', '600'))
  b.push(mech5ATxt(530, 78, 'hole d = 40 drilled at crown mid-height y = 230', 11, c51.red, 'middle', '600'))
  b.push(mech5ATxt(210, 374, 'A = 16754.866776 mm²', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(530, 374, 'A_net = 15498.229715 mm²', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(370, 404, 'the hole sits above the plate centroid, so removing it drags ȳ down: 168.218190 → 163.208759 mm', 11.5, c51.ink, 'middle', '600'))
  return mech5ASvg(740, 420, 'The crown plate before and after drilling: T-section plus semicircle crown, area 16754.866776 square millimetres with centroid 168.218190; after the 40 millimetre hole at height 230 the net area is 15498.229715 and the centroid drops to 163.208759', b.join(''))
}

/* F4 — the L-section (W7): 90×90 outer, 60×60 cut top-LEFT, two routes land on (57, 33) */
const mech5AF4 = (): string => {
  const b: string[] = []
  /* scale 2.2 px/mm; origin bottom-left of the square at (120, 290) */
  b.push(mech5APoly([[120, 290], [318, 290], [318, 92], [252, 92], [252, 224], [120, 224]], c51.panel, c51.ink, 2))
  /* the removed 60×60 ghost, top-left */
  b.push(mech5ARect(120, 92, 132, 132, c51.white, c51.red, 1.6))
  b.push(mech5ALine(120, 92, 252, 224, c51.red, 1.4, '6 5'))
  b.push(mech5ATxt(186, 118, 'the 60 × 60 cut: 3600 mm² gone', 10.5, c51.red, 'middle', '600'))
  /* part centroids: A1 (45,15), A2 (75,60); whole (57,33) */
  b.push(mech5ADot(219, 257, c51.amber, 4.5))
  b.push(mech5ADot(285, 158, c51.amber, 4.5))
  b.push(mech5ALine(120, 217.4, 318, 217.4, c51.green, 1.5, '6 5'))
  b.push(mech5ALine(245.4, 92, 245.4, 290, c51.green, 1.5, '6 5'))
  b.push(mech5ADot(245.4, 217.4, c51.green, 5.5))
  b.push(mech5APill(330, 130, 'route 1 — part-sum', c51.amber))
  b.push(mech5APill(330, 160, 'route 2 — whole − cut', c51.green))
  b.push(mech5APill(330, 250, 'both land on x̄ = 57, ȳ = 33', c51.green, c51.tealInk))
  b.push(mech5ATxt(219, 312, 'A₁ = 2700 mm² at (45, 15)', 11, c51.ink, 'middle', '600'))
  b.push(mech5ATxt(292, 76, 'A₂ = 1800 mm² at (75, 60)', 11, c51.ink, 'middle', '600'))
  b.push(mech5ADim(120, 66, 318, 66, '90 mm'))
  b.push(mech5ATxt(370, 330, 'two honest routes, one answer — the cheapest error-check in statics: if they disagree, hunt the sign', 11.5, c51.ink, 'middle', '600'))
  return mech5ASvg(740, 348, 'The L-section two-route audit: 90 by 90 outer square with the 60 by 60 cut at the top left, area 4500 square millimetres, part-sum and whole-minus-cut routes both giving x-bar 57 and y-bar 33 millimetres', b.join(''))
}

/* F5 — the CG of a composite body (W6): 120/80/60 N at x = 0/0.5/1.1 m, x̄ = 106/260 = 0.407692 m */
const mech5AF5 = (): string => {
  const b: string[] = []
  /* scale 480 px/m from x = 100; shaft at y = 160 */
  b.push(mech5ALine(100, 160, 660, 160, c51.ink, 3))
  b.push(mech5ALine(100, 172, 660, 172, c51.mid, 1.4, '10 6'))
  const weight = (x: number, label: string, sub: string): void => {
    b.push(mech5AArrow(x, 100, x, 152, c51.amber, 2.4))
    b.push(mech5ADot(x, 160, c51.ink, 5))
    b.push(mech5ATxt(x, 88, label, 11.5, c51.ink, 'middle', '700'))
    b.push(mech5ATxt(x, 196, sub, 10.5, c51.mid, 'middle'))
  }
  weight(100, 'W₁ = 120 N', 'x = 0')
  weight(340, 'W₂ = 80 N', 'x = 0.5 m')
  weight(628, 'W₃ = 60 N', 'x = 1.1 m')
  /* the CG at 100 + 0.407692 × 480 = 295.7 */
  b.push(mech5ALine(295.7, 66, 295.7, 206, c51.green, 1.8, '7 5'))
  b.push(mech5APoly([[287, 56], [304, 56], [295.7, 72]], c51.green, c51.green, 1.5))
  b.push(mech5APill(218, 42, 'x̄ = 106/260 = 0.407692 m', c51.green, c51.tealInk))
  b.push(mech5ATxt(370, 232, 'x̄ = Σwᵢxᵢ / Σwᵢ — the weights vote, the positions are the candidates', 11.5, c51.ink, 'middle', '600'))
  b.push(mech5ATxt(370, 252, 'balance check: 120 × 0.407692 = 48.923077 = 80 × 0.092308 + 60 × 0.692308 N·m on both sides', 11, c51.mid, 'middle'))
  return mech5ASvg(740, 268, 'The centre of gravity of a composite body: weights 120, 80 and 60 newtons at 0, 0.5 and 1.1 metres on a shaft, the balance point at 0.407692 metres confirmed by a moment check of 48.923077 newton metres on both sides', b.join(''))
}

/* F6 — the U-channel (E1 geometry): base 160×30 + two webs 40×120, A = 14400, ȳ = 65 */
const mech5AF6 = (): string => {
  const b: string[] = []
  /* scale 1.8 px/mm; base bottom y = 330; base x 200-488; webs 72 wide, y 60-276 */
  b.push(mech5ARect(200, 276, 288, 54, c51.panel, c51.ink, 2))   /* base 160 × 30 */
  b.push(mech5ARect(200, 60, 72, 216, c51.panel, c51.ink, 2))    /* left web 40 × 120 */
  b.push(mech5ARect(416, 60, 72, 216, c51.panel, c51.ink, 2))    /* right web 40 × 120 */
  b.push(mech5ALine(160, 213, 520, 213, c51.teal, 2, '7 5'))
  b.push(mech5ADot(344, 213, c51.teal, 5))
  b.push(mech5APill(28, 218, 'ȳ = 65 mm, A = 14400 mm²', c51.teal, c51.tealInk))
  b.push(mech5ADot(236, 168, c51.amber, 4.5))
  b.push(mech5ADot(452, 168, c51.amber, 4.5))
  b.push(mech5ADot(344, 303, c51.amber, 4.5))
  b.push(mech5APill(500, 170, 'webs: A = 4800 mm² each, ȳ = 90 mm', c51.amber))
  b.push(mech5APill(200, 376, 'base: A = 4800 mm², ȳ = 15 mm', c51.amber))
  b.push(mech5ATxt(344, 44, 'x̄ = 0 — mirror-symmetric about the centreline', 11.5, c51.ink, 'middle', '600'))
  b.push(mech5ADim(200, 352, 488, 352, '160 mm'))
  b.push(mech5ADim(508, 276, 508, 330, '30 mm'))
  b.push(mech5ATxt(370, 408, 'ȳ = 65 mm: the two tall webs (9600 mm² at 90 mm) outvote the base (4800 mm² at 15 mm)', 11.5, c51.ink, 'middle', '600'))
  return mech5ASvg(740, 424, 'The U-channel: base 160 by 30 with two webs 40 by 120 at the ends, total area 14400 square millimetres, centroid 65 millimetres above the base, x-bar zero by the mirror law', b.join(''))
}

/* ==== STAGE TAIL: exercise solution figures ==== */

/* Ex3 solution figure — the crown plate with the hole moved UP to y = 240 (E3) */
const mech5AEx3Fig = (): string => {
  const b: string[] = []
  /* scale 1.0 px/mm; base y = 350; centre x = 320 */
  b.push(mech5ARect(305, 180, 30, 170, c51.panel, c51.ink, 2))
  b.push(mech5ARect(220, 150, 200, 30, c51.panel, c51.ink, 2))
  b.push(mech5ASemi(320, 150, 60, c51.panel, c51.ink, 2))
  b.push(mech5ACirc(320, 110, 20, c51.white, c51.red, 2))          /* the hole at y = 240 */
  b.push(mech5ACirc(320, 120, 20, c51.white, c51.faint, 1.6, '5 4')) /* the ghost at y = 230 */
  b.push(mech5ATxt(320, 74, 'hole moved up to y = 240 (ghost shows the old 230)', 10.5, c51.red, 'middle', '600'))
  b.push(mech5ALine(240, 187.6, 420, 187.6, c51.teal, 1.8, '7 5'))
  b.push(mech5APill(28, 192, 'ȳ = 162.397932 mm', c51.teal, c51.tealInk))
  b.push(mech5APill(28, 226, 'A_net = 15498.229715 mm²', c51.mid))
  b.push(mech5ATxt(320, 404, 'the hole climbs 10 mm: its missing first moment grows by 1256.637061 × 10 = 12566.370614 mm³', 11, c51.ink, 'middle', '600'))
  b.push(mech5ATxt(320, 422, 'so ȳ drops 163.208759 → 162.397932 mm — hole up, centroid down', 11, c51.teal, 'middle', '600'))
  return mech5ASvg(640, 436, 'Exercise 3 solution figure: the crown plate with the 40 millimetre hole moved from height 230 to 240, net area unchanged at 15498.229715 square millimetres, centroid dropping from 163.208759 to 162.397932 millimetres', b.join(''))
}

/* Ex9 solution figure — the tabular register of the crown plate (A_i, ȳ_i, A_i·ȳ_i rows) */
const mech5AEx9Fig = (): string => {
  const b: string[] = []
  b.push(mech5APill(40, 34, 'the tabular register of the crown plate', c51.teal, c51.tealInk))
  const cols = [40, 230, 370, 480, 612]
  const rows = [56, 84, 112, 140, 168, 200]
  for (const y of rows) b.push(mech5ALine(cols[0], y, cols[4], y, c51.sep, 1.2))
  for (let i = 0; i < cols.length; i++) b.push(mech5ALine(cols[i], rows[0], cols[i], rows[5], c51.sep, 1.2))
  b.push(mech5ARect(cols[0], rows[0], cols[4] - cols[0], 28, c51.panel))
  b.push(mech5ATxt(135, 74, 'part', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(300, 74, 'Aᵢ (mm²)', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(425, 74, 'ȳᵢ (mm)', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(546, 74, 'Aᵢ·ȳᵢ (mm³)', 11.5, c51.ink, 'middle', '700'))
  const cell = (y: number, s: string, x: number, color = c51.ink, weight = '600', anchor = 'end'): void => {
    b.push(mech5ATxt(x, y, s, 11.5, color, anchor, weight))
  }
  cell(104, 'T-section', 220); cell(104, '11100', 360); cell(104, '139.054054', 470); cell(104, '1543500', 602, c51.tealInk, '700')
  cell(132, 'crown r = 60', 220); cell(132, '5654.866776', 360); cell(132, '225.464791', 470); cell(132, '1274973.355292', 602, c51.tealInk, '700')
  cell(160, 'hole (negative)', 220, c51.red); cell(160, '−1256.637061', 360, c51.red); cell(160, '230', 470, c51.red); cell(160, '−289026.524130', 602, c51.red, '700')
  cell(190, 'total', 220, c51.ink, '700', 'start'); cell(190, '15498.229715', 360, c51.ink, '700'); cell(190, '—', 470, c51.mid); cell(190, '2529446.831162', 602, c51.ink, '700')
  b.push(mech5ATxt(40, 226, 'ȳ = 2529446.831162 / 15498.229715 = 163.208759 mm √', 11.5, c51.teal, 'start', '700'))
  b.push(mech5ATxt(40, 248, 'the hole pays its own first moment back: 1256.637061 × 230 = 289026.524130 mm³', 11, c51.mid, 'start'))
  return mech5ASvg(640, 268, 'Exercise 9 solution figure: the tabular register of the crown plate with area, centroid and first moment columns for the T-section, the crown and the negative hole row, totalling 15498.229715 and 2529446.831162, giving 163.208759', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks: Block[] = [
  { kind: 'para', text: 'Chapters 1 through 4 let you assume, every single time, that a weight acts at one point — and none of them asked where that point comes from. It comes from this lesson. The centroid of an area is the point where the area would balance on a pin, and the centre of gravity of a body is the same idea wearing weights; every distributed load you ever reduced to a single force (lesson 3\u2019s w(x) resultants) was secretly aimed at one. The bench method for finding it is composite parts: cut any complicated shape into rectangles, triangles and circular pieces whose centroids you already know, run one small table of areas and first moments, and divide. No calculus exam required — the integrals were done once, centuries ago, and welded into the standard registers you will carry from now on.' },
  { kind: 'para', text: 'The plan runs on the chapter\u2019s own worked plate. First the definition — first moment of area, units of mm³, the triangle\u2019s h/3 proved by strips. Then the symmetry law, the cheapest move in statics: a mirror-symmetric shape announces one centroid coordinate without a single calculation, and the T-section\u2019s x̄ = 0 is stated, not computed. Then the two standard registers — areas at $4r/3\\pi$, arcs at $2r/\\pi$ — and the tabular solution that assembles them: the chapter T-section lands at ȳ = 139.054054 mm, the crown plate at 168.218190 mm, and the drilled crown at 163.208759 mm with the hole priced honestly as a negative area. Then the L-section audited by two independent routes that must agree exactly, the weight-register for real bodies (x̄ = 0.407692 m), and the working set — U-channel at 65 mm, trapezoid at 53.333333 mm — that exam papers are made of.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Every board prices this lesson: Beer & Johnston\u2019s chapter 9 opens on it (sections 9.1 to 9.2 are exactly composite plates and bodies), Hibbeler\u2019s chapter 9 carries the same tabular method, and the GATE 2026 ME syllabus lists centroid and centre of gravity under engineering mechanics\u2019 own line. The recurring forms: locate the centroid of a composite section (T, L, U, channel, crown); handle a cutout as a negative area; state where a body\u2019s centre of gravity sits; and use symmetry to kill one coordinate for free. Every one of them is a three-line table plus one division — the skill is bookkeeping discipline, not calculus.' },
  { kind: 'figure', caption: 'The chapter T-section — flange 200 × 30 on web 30 × 170, areas 6000 + 5100 = 11100 mm², the centroid at ȳ = 139.054054 mm, and x̄ = 0 stated free by the mirror law', svg: mech5AF1() },
]

/* ================= SECTION 1 — first moment of area ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'First moment of area: the definition that runs everything' },
  { kind: 'para', text: 'Take an area, slice it into strips of size $dA$, and weight each strip by its distance $y$ from a reference axis. The sum $\\int y\\,dA$ is the FIRST MOMENT OF AREA about that axis, written $Q_x$, and its units are mm³ — a length times an area. Divide by the total area $A$ and you have the height of the balance point: $\\bar{y} = Q_x / A$. That is the whole definition. The centroid is the point $(\\bar{x}, \\bar{y})$ where the area would balance on a pin, the same idea as a see-saw fulcrum with area playing the role of weight: a big patch of area far from the axis drags the centroid toward itself exactly the way a heavy child drags a see-saw.' },
  { kind: 'para', text: 'The integral is honest but slow, and nobody wants to run $\\int y\\,dA$ over a shaped bracket every time a drawing crosses the bench. The way out is additivity: the first moment of a whole is the SUM of the first moments of its pieces, because an integral of a sum is the sum of the integrals. So cut the shape into rectangles, triangles and circular pieces, look up each piece\u2019s centroid from the standard registers (this section and the next build them once, for all time), and the whole computation collapses to $\\bar{y} = \\sum A_i \\bar{y}_i / \\sum A_i$. One table, one division. Every number in this chapter rides exactly that law.' },
  { kind: 'derivation', title: 'The triangle\u2019s h/3, proved by strips', statement: 'A triangle of base b = 120 mm and height h = 90 mm stands on its base. Locate its centroid above the base.', steps: [
    { label: 'Strip the triangle', explanation: 'At height y above the base the strip\u2019s width shrinks linearly: w(y) = b(h \u2212 y)/h, so dA = w(y)\u2009dy.', formula: 'dA = \\frac{b}{h}(h - y)\\,dy' },
    { label: 'Write the first moment', explanation: 'Each strip sits at distance y, so $Q_x = \\int_0^h y\\,dA = (b/h)\\int_0^h y(h - y)\\,dy$.', formula: 'Q_x = \\frac{b}{h}\\int_0^h (hy - y^2)\\,dy' },
    { label: 'Integrate', explanation: 'The integral runs $h \\cdot h^2/2 - h^3/3 = h^3/6$, so $Q_x = b h^2/6$.', formula: 'Q_x = \\frac{b}{h}\\left(\\frac{h^3}{2} - \\frac{h^3}{3}\\right) = \\frac{b h^2}{6}' },
    { label: 'Divide by the area', explanation: 'A = bh/2, so $\\bar{y} = (bh^2/6)/(bh/2) = h/3$. With b = 120, h = 90: A = 5400 mm² and $\\bar{y} = 90/3 = 30$ mm — exactly a third of the height, never a half.', formula: '\\bar{y} = \\frac{b h^2 / 6}{b h / 2} = \\frac{h}{3} = 30\\ \\text{mm}' },
  ], result: 'the triangle\u2019s centroid sits h/3 = 30 mm above its base — the register every composite table will now quote without re-deriving it.' },
  { kind: 'para', text: 'The read: first moments carry units of mm³ even though they locate a point in mm — that is not a typo but the price of dividing by mm², and it is why the table\u2019s product column is labelled A\u00b7ȳ in mm³. Second honesty: the centroid is a property of the REGION, not of the material, and it does not have to lie inside the material at all — the L-section later in this lesson and the semicircular arc both balance at points hanging in empty space. Third: everything is measured from one stated datum, and the answer is indifferent to where you put it, but a muddled datum is the number-one source of wrong tables. State the origin, then never leave it mid-problem.' },
]

/* ================= SECTION 2 — symmetry law + the registers ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The symmetry law and the two standard registers' },
  { kind: 'para', text: 'Before any table is opened, interrogate the shape\u2019s mirror. If a composite is symmetric about an axis, every part either straddles that axis or has a twin cancelling it, so the sum of first moments about the axis is zero — and the centroid lies ON the axis without a single calculation. The chapter T-section (the figure at the top of this lesson) is mirror-symmetric about its vertical centreline: x̄ = 0, stated, not computed. The same free pass covers U-channels, I-shapes, the drilled crown plate of section 4, and every rectangle. Examiners build the symmetry short-cut into the marks: a candidate who computes x̄ for a symmetric section has spent a line of arithmetic proving the mirror right, which is honest but slower than looking.' },
  { kind: 'derivation', title: 'The semicircle register, 4r/3π, by strips', statement: 'A semicircle of radius r = 60 mm lies flat side down, bulging up. Locate its centroid above the flat.', steps: [
    { label: 'Strip parallel to the flat', explanation: 'At height y above the flat the strip is 2x wide with $x = \\sqrt{r^2 - y^2}$, so $dA = 2\\sqrt{r^2 - y^2}\\,dy$.', formula: 'dA = 2\\sqrt{r^2 - y^2}\\,dy' },
    { label: 'Write the first moment', explanation: '$Q_x = \\int_0^r 2y\\sqrt{r^2 - y^2}\\,dy$ — the y outside does the weighting, the root does the width.', formula: 'Q_x = 2\\int_0^r y\\sqrt{r^2 - y^2}\\,dy' },
    { label: 'Substitute and integrate', explanation: 'With u = r² − y² the integral collapses: $Q_x = -\\int \\sqrt{u}\\,du = \\tfrac{2}{3}r^3$ — the boundary terms at y = 0 and y = r hand over exactly that.', formula: 'Q_x = \\left[-\\tfrac{2}{3}(r^2 - y^2)^{3/2}\\right]_0^r = \\frac{2r^3}{3}' },
    { label: 'Divide by the area', explanation: 'A = πr²/2, so $\\bar{y} = (2r^3/3)/(\\pi r^2/2) = 4r/(3\\pi)$. At r = 60: A = 5654.866776 mm² and $\\bar{y} = 25.464791$ mm — barely 42 per cent of the radius up, because the fat part of the disc crowds near the flat.', formula: '\\bar{y} = \\frac{2r^3/3}{\\pi r^2/2} = \\frac{4r}{3\\pi}' },
    { label: 'Numeric cross-check', explanation: 'The chapter\u2019s verify-first engine brute-forces the same integral with four million strips and lands on the same 25.464791 — closed form and numerics agreeing is the standard this chapter holds every register to.', formula: '\\bar{y}_{\\text{strips}} = 25.464791\\ \\text{mm}' },
  ], result: 'ȳ = 4r/3π above the flat side: 25.464791 mm at r = 60 mm, with A = 5654.866776 mm² — register one, welded shut.' },
  { kind: 'para', text: 'The quarter-circle shares register one: rotate the semicircle\u2019s argument through 90° and the same $4r/3\\pi$ falls out for BOTH coordinates — at r = 80 the quarter-circle area has $\\bar{x} = \\bar{y} = 33.953055$ mm measured from its corner edges (its area, for the table, is $A = 5026.548246$ mm²). One formula now serves two standard parts, which is precisely why the register is worth memorising rather than re-deriving. The triangle\u2019s h/3 from section 1 completes the flat-sided family: rectangle at h/2, triangle at h/3, semicircle at 4r/3π — a ladder of fractions you will quote in every composite table for the rest of the chapter.' },
  { kind: 'para', text: 'Now the trap that separates the careful from the unlucky: an ARC is not an area. A semicircular wire of radius r has length πr (not πr²/2) and its centroid sits at $2r/\\pi$ from the circle\u2019s centre — a different fraction from a different integral, length-weighted instead of area-weighted. At r = 100 the arc\u2019s centroid reads $\\bar{y} = 63.661977$ mm above the diameter\u2019s centre, while a semicircular AREA of the same radius would read 42.441318 mm: the two numbers differ by a clean factor of 3/2 hiding inside the shapes, and grabbing the wrong register poisons every row of the table downstream. The figure below puts all three standard parts side by side at true scale — learn to see which register a shape is wearing before any arithmetic starts.' },
  { kind: 'figure', caption: 'The two registers at true scale — semicircle area 5654.866776 mm² with centroid 25.464791 mm above the flat, quarter-circle area at 33.953055 mm from its corner, and the semicircular ARC (r = 100) whose centroid 63.661977 mm obeys 2r/π, not 4r/3π', svg: mech5AF2() },
]

/* ================= SECTION 3 — the composite method ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The composite-parts method: cut, table, divide' },
  { kind: 'para', text: 'The method is a liturgy of four moves, and it never varies. ONE: cut the composite into standard parts whose centroids the registers already know. TWO: locate every part\u2019s centroid on ONE common datum — the whole drawing\u2019s origin, not each part\u2019s private one; this is where y_i = 185 and y_i = 85 in the T-section come from, both measured from the same base. THREE: build the table — columns A_i (mm²), ȳ_i (mm), A_i·ȳ_i (mm³) — and sum the first and third columns. FOUR: divide: $\\bar{y} = \\sum A_i \\bar{y}_i / \\sum A_i$. Nothing in the method is clever; all of it is discipline, and the discipline is the marks.' },
  { kind: 'para', text: 'The datum deserves its own paragraph because it is the only place the method can silently lie. Put the origin at the bottom-centre of the drawing and every ȳ_i comes out positive and physical; put it mid-shape and some come out negative — which is FINE, the algebra absorbs signs without complaint, but a negative ȳ_i must be carried into the product column with its sign intact. What is never allowed is mixing data: one part measured from the base and its neighbour from the flange top produces a table that sums to nothing sensible. The chapter\u2019s standing convention is bottom-centre (y = 0 at the base, y up), and every witness number below obeys it, so a reader can rebuild any table from the prose alone.' },
  { kind: 'example', title: 'The T-section, end to end', steps: [
    'Cut: flange 200 × 30 on top, web 30 × 170 below — two rectangles, origin at the bottom-centre (the figure at the top of this lesson).',
    'Locate: flange centroid at ȳ₁ = 170 + 30/2 = 185 mm; web centroid at ȳ₂ = 170/2 = 85 mm.',
    'Areas: A₁ = 200 × 30 = 6000 mm², A₂ = 30 × 170 = 5100 mm²; total A = 11100 mm².',
    'First moments: A₁ȳ₁ = 6000 × 185 = 1110000 and A₂ȳ₂ = 5100 × 85 = 433500 mm³; sum = 1543500 mm³.',
    'Divide: ȳ = 1543500/11100 = 139.054054 mm (the engine carries it as the exact fraction 5145/37).',
    'Mirror law: the section is symmetric about its vertical centreline, so x̄ = 0 — stated, not computed.',
  ], answer: 'A = 11100 mm², ȳ = 139.054054 mm above the base, x̄ = 0 by symmetry' },
  { kind: 'para', text: 'The read: 139.054054 mm lands between the parts\u2019 own centroids (85 and 185) and closer to the flange — correctly, because the flange carries 6000 of the 11100 mm². That between-ness is the cheapest sanity check in the method: a composite centroid can never fall outside the span spanned by its parts\u2019 centroids, and if your table\u2019s answer does, a sign or a datum slipped. Note too what the division does to the arithmetic: 1543500/11100 is exactly 5145/37 = 139.054054 — the engine pins the six-decimal string, and the prose quotes that string verbatim rather than re-rounding it from a pocket calculator\u2019s tenth decimal.' },
]

/* ================= SECTION 4 — negative areas ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Negative areas: pricing the cutouts' },
  { kind: 'para', text: 'Real plates get drilled. The composite table absorbs a hole by giving it a row with a NEGATIVE area — the hole\u2019s A_i = −πd²/4 — located at the hole\u2019s own centroid like any other part. The minus sign must ride BOTH columns: the area sum loses the hole\u2019s area, and the first-moment sum loses A_hole × ȳ_hole. It is bookkeeping, not physics: you are computing the plate as (everything) minus (the drilled disc), and subtraction is honest exactly as long as both the area and its moment leave the ledger together. Forgetting the product side of the minus is the classic error, and it does not announce itself — the total still looks plausible while being wrong.' },
  { kind: 'para', text: 'The chapter\u2019s showcase is the crown plate: the T-section of section 3 with a semicircular crown of r = 60 welded on the flange top, flat side down, bulging up. The crown\u2019s own centroid sits 4r/3π = 25.464791 mm above the flange top (y = 200), so on the common datum it reads ȳ = 225.464791 mm — the register re-anchored, the single most common slip in crown-plate tables. Sum the three positive parts (web 5100 at 85, flange 6000 at 185, crown 5654.866776 at 225.464791): A = 16754.866776 mm² and ȳ = 168.218190 mm. The crown pulls the centroid UP from the bare T\u2019s 139.054054 — exactly what the between-ness check predicts, since 225.464791 sits above every other row.' },
  { kind: 'example', title: 'The crown plate, drilled', steps: [
    'Parts on the bottom-centre datum: web 5100 mm² at 85; flange 6000 mm² at 185; crown 5654.866776 mm² at 225.464791; hole d = 40 drilled at y = 230.',
    'Hole area: A_hole = π × 20² = 1256.637061 mm² — carried as a NEGATIVE row.',
    'Positive sum: A₊ = 16754.866776 mm² with ΣA₊ȳ₊ = 1110000 + 433500 + 5654.866776 × 225.464791 mm³.',
    'Hole\u2019s moment: A_hole × ȳ_hole = 1256.637061 × 230 = 289026.524130 mm³ — subtracted.',
    'Divide: ȳ_net = (ΣA₊ȳ₊ − 289026.524130)/(16754.866776 − 1256.637061) = 2529446.831162/15498.229715.',
    'So, ȳ_net = 163.208759 mm — down from the undrilled 168.218190 because the hole sits ABOVE the plate\u2019s centroid and removes high-placed area.',
  ], answer: 'A_net = 15498.229715 mm², ȳ_net = 163.208759 mm — the drilled crown plate' },
  { kind: 'figure', caption: 'The crown plate before and after the drill — undrilled 16754.866776 mm² at ȳ = 168.218190 mm; drilled with the d = 40 hole at y = 230 the ledger reads 15498.229715 mm² at ȳ = 163.208759 mm', svg: mech5AF3() },
  { kind: 'para', text: 'The read: hole up, centroid down. Moving the hole higher makes the subtraction larger — move it from 230 to 240 and the plate\u2019s ȳ_net slides to 162.397932 mm, the exact scenario exercise 3 asks you to price. The direction is worth internalising once: removing area above the centroid lowers the centroid, removing area below it raises the centroid, and a hole ON the centroidal axis changes the area but not the ȳ. Negative areas also answer the exam\u2019s sneakiest variant — the honest read of a hole that pokes PARTLY out of the plate, where the naive negative row overcounts; price the true removed region, not the nominal circle.' },
]

/* ================= SECTION 5 — two routes ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'Two routes, one answer: the L-section audit' },
  { kind: 'para', text: 'Every composite can be assembled more than one way, and the disagreement check between routes is the cheapest error-hunt in statics. The L-section — a 90 × 90 square with the 60 × 60 notch cut out of its TOP-LEFT corner — is the canonical demonstration. Route one, the part-sum: the L splits along its inner edges into a bottom leg 90 × 30 (A₁ = 2700 mm², centroid at (45, 15)) and a right leg 30 × 60 (A₂ = 1800 mm², centroid at (75, 60)). The table sums to A = 4500 mm², $\\bar{x} = (2700\\times 45 + 1800\\times 75)/4500 = 57$ mm and $\\bar{y} = (2700\\times 15 + 1800\\times 60)/4500 = 33$ mm.' },
  { kind: 'para', text: 'Route two, whole-minus-cut: start from the full 90 × 90 square (8100 mm² at (45, 45)) and subtract the removed 60 × 60 notch (3600 mm²) whose centroid sits at (30, 60) — top-left means x small, y large, and getting that coordinate backwards is the route\u2019s one trap. The ledger: $\\bar{x} = (8100\\times 45 - 3600\\times 30)/4500$ and $\\bar{y} = (8100\\times 45 - 3600\\times 60)/4500$. Both land on (57, 33) — exactly, to the last digit, because the two computations are the same ledger written in two orders. The engine pins the agreement to 10\u207b\u00b9\u00b2; the prose pins it because two independent routes agreeing is worth more than any single number they produce.' },
  { kind: 'example', title: 'The L-section, both routes at once', steps: [
    'Route 1, part-sum: bottom leg 90 × 30 = 2700 mm² at (45, 15); right leg 30 × 60 = 1800 mm² at (75, 60); total 4500 mm².',
    'Route 1 divide: x̄ = (121500 + 135000)/4500 = 256500/4500 = 57 mm; ȳ = (40500 + 108000)/4500 = 148500/4500 = 33 mm.',
    'Route 2, whole − cut: square 8100 mm² at (45, 45); notch 3600 mm² at (30, 60); difference 4500 mm².',
    'Route 2 divide: x̄ = (364500 − 108000)/4500 = 57 mm; ȳ = (364500 − 216000)/4500 = 33 mm.',
    'So, the routes agree exactly on (57, 33) — and note ȳ = 33 mm sits BELOW the outer square\u2019s mid-height, because the L\u2019s material hugs the bottom and right.',
  ], answer: 'A = 4500 mm², (x̄, ȳ) = (57, 33) mm by BOTH the part-sum and the whole-minus-cut route' },
  { kind: 'figure', caption: 'The L-section audited two ways — the part-sum splits it into 2700 mm² at (45, 15) and 1800 mm² at (75, 60); the whole-minus-cut route removes the 3600 mm² ghost; both land on x̄ = 57 mm, ȳ = 33 mm', svg: mech5AF4() },
  { kind: 'para', text: 'The read: choose routes by shape, not by habit. Plates with holes audit fastest whole-minus-cut (the hole is already a negative row); angle and channel sections audit fastest part-sum (the legs are natural rectangles); big odd composites deserve BOTH, run independently, with agreement demanded before any downstream calculation is allowed to trust the numbers. And keep the honest expectation in view: ȳ = 33 mm is below half the 90 mm height and x̄ = 57 mm is right of half the width — the centroid has slid toward the material, exactly as the see-saw intuition says it must. A centroid that drifts AWAY from the bulk of the area is not a surprise, it is a mistake.' },
]

/* ================= SECTION 6 — centre of gravity ================= */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Centre of gravity: the same method with weights' },
  { kind: 'para', text: 'Swap areas for weights and the method does not notice. A composite BODY — three pulleys keyed to one shaft, a flywheel on a crank, a loaded pallet — balances at the point where the weighted average of positions settles: $\\bar{x} = \\sum w_i x_i / \\sum w_i$, same shape as the area formula with $w_i$ in place of $A_i$. The engine\u2019s shaft carries 120 N at x = 0, 80 N at x = 0.5 m and 60 N at x = 1.1 m: the numerator is 120\u00d70 + 80\u00d70.5 + 60\u00d71.1 = 106 N·m against 260 N of total weight, so $\\bar{x} = 106/260 = 0.407692$ m. The balance point sits in the left half — pulled there by the 120 N heavyweight — even though TWO of the three weights live right of the mid-point.' },
  { kind: 'para', text: 'Centroid and centre of gravity are the same point when the material is homogeneous and gravity uniform, which covers every plate and prism in this chapter — that is why section 3\u2019s table serves both masters. They separate when they separate on purpose: a body of mixed materials (steel plate with an aluminium boss) has its CG shifted toward the dense part even though its centroid does not move; the fix is to weight the parts by γV or by weight, and the formula structure is unchanged. And the assumption worth stating once: uniform gravity, so weight acts at each part\u2019s own CG and the weighted average means what it says. Every exam CG question in this chapter is a two-line extension of the area table — the examiners are testing whether you noticed the analogy.' },
  { kind: 'example', title: 'The shaft\u2019s balance point, end to end', steps: [
    'Weights and positions: w₁ = 120 N at x₁ = 0, w₂ = 80 N at x₂ = 0.5 m, w₃ = 60 N at x₃ = 1.1 m.',
    'First moments: Σwᵢxᵢ = 120\u00d70 + 80\u00d70.5 + 60\u00d71.1 = 0 + 40 + 66 = 106 N·m.',
    'Total weight: Σwᵢ = 260 N.',
    'Divide: x̄ = 106/260 = 0.407692 m (the engine carries the exact fraction 106/260).',
    'Moment check about the answer: left side 120 × 0.407692 = 48.923077 N·m; right side 80 × 0.092308 + 60 × 0.692308 = 48.923077 N·m — balanced.',
  ], answer: 'x̄ = 0.407692 m from the 120 N weight — the shaft balances there on a knife edge' },
  { kind: 'figure', caption: 'The CG-of-body shaft — 120/80/60 N at 0/0.5/1.1 m votes its way to x̄ = 0.407692 m, with the moment check 48.923077 N·m balancing on both sides', svg: mech5AF5() },
  { kind: 'para', text: 'The read: the CG formula is a vote, and the weights are the voters — a big weight at an extreme position drags the answer hard, small weights whisper. That is why the balance point (0.407692 m) sits left of the plain average of the positions (0.533333 m): the 120 N voter at x = 0 out-argues the two lighter ones. The same physics, run as a fulcrum problem, is how cranes plan hook positions and how ship loaders keep hulls on an even keel; run the moment check about your ANSWER (as the example does, 48.923077 N·m on both sides) and any slip in the weighted average exposes itself for free.' },
]

/* ================= SECTION 7 — the working set ================= */
const sec7Blocks: Block[] = [
  { kind: 'heading', text: 'The working set: channels, plates and the exam table' },
  { kind: 'para', text: 'The U-channel in the figure below is the working set\u2019s easiest member and the best rehearsal of the full liturgy under exam conditions. Base 160 × 30 with two webs 40 × 120 standing at the ends (spanning y = 30 to 150): areas 4800 + 4800 + 4800 = 14400 mm²; the mirror law kills x̄ for free; the table prices the webs at ȳ = 90 mm each and the base at ȳ = 15 mm, so $\\bar{y} = (9600\\times 90 + 4800\\times 15)/14400 = 65$ mm exactly. Note the vote: the two webs carry 9600 mm² and drag the answer up toward 90, the base\u2019s 4800 mm² drags down toward 15, and 65 lands proportionately between — the between-ness check passing again without being asked.' },
  { kind: 'para', text: 'One register more belongs in the exam kit because it saves a whole table: the TRAPEZOID. For a trapezoid of top width a, bottom width b and height h, its centroid from the base is $\\bar{y} = h(2a + b)/(3(a + b))$ — at a = 80, b = 160, h = 120 that reads $\\bar{y} = 120\\times 320/720 = 160/3 = 53.333333$ mm with A = (80 + 160)\u00d7120/2 = 14400 mm². The formula is worth one memorised line: it is the composite method pre-digested (triangle + rectangle, summed once by someone else), and exam papers reach for trapezoids precisely because the formula turns the problem into a 30-second mark. Anything built from trapezoids, triangles, rectangles and circular registers is now fair game — which is to say, essentially every centroid question ever set.' },
  { kind: 'example', title: 'A roof-plate profile: rectangle plus crown', steps: [
    'Cut: rectangle 120 wide × 60 tall (A = 7200 mm², centroid at y = 30) with a semicircle r = 60 bulging up from its top edge.',
    'Anchor the crown: its centroid sits 4r/3π = 25.464791 mm above the flat, so on the datum (the rectangle\u2019s base) it reads ȳ = 60 + 25.464791 = 85.464791 mm.',
    'Areas: ΣA = 7200 + 5654.866776 = 12854.866776 mm².',
    'First moments: 7200 × 30 = 216000 and 5654.866776 × 85.464791 = 483292.006588 mm³; sum = 699292.006588 mm³.',
    'Divide: ȳ = 699292.006588/12854.866776 = 54.399008 mm.',
    'So, the profile balances at 54.399008 mm — just under the rectangle\u2019s top edge, because the crown\u2019s 5654.866776 mm² outvotes half the rectangle\u2019s height.',
  ], answer: 'A = 12854.866776 mm², ȳ = 54.399008 mm above the rectangle\u2019s base' },
  { kind: 'figure', caption: 'The U-channel worked — 14400 mm² split as webs 4800 mm² each at ȳ = 90 mm and base 4800 mm² at ȳ = 15 mm, voting ȳ to exactly 65 mm with x̄ = 0 by the mirror law', svg: mech5AF6() },
  { kind: 'para', text: 'The read: the whole lesson is one table wearing different clothes, and the exam read is procedural. State the datum. Cut into registered parts. Kill one coordinate with the mirror law whenever it is offered for free. Anchor every register on the common datum before it enters a row (the crown\u2019s 225.464791, not its private 25.464791). Carry negative rows with both signs. Divide, then run the between-ness check — the answer must sit inside the span of the rows\u2019 centroids, pulled toward the heavy rows. A candidate who runs that liturgy on autopilot prices T-sections, crown plates, L-sections, channels, trapezoids and drilled plates with the same five lines; the variety in the exam paper is costume, not content.' },
  { kind: 'callout', tone: 'exam', title: 'The method, compressed for the exam room', text: 'Cut into standard parts (rectangle h/2, triangle h/3, semicircle and quarter-circle areas 4r/3π, arcs 2r/π, trapezoid h(2a+b)/3(a+b)). One common datum for every row. Symmetry kills one coordinate free. Holes enter as negative rows — minus on BOTH the area and the first moment. Divide ΣA_iȳ_i by ΣA_i, then check between-ness: the answer must lie between the smallest and largest row centroid, pulled toward the big ones. Quote the engine\u2019s six-decimal strings, never a re-rounding.' },
]

/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'first moment of area', def: 'the integral $\u222b y\\,dA$ (written $Q_x$) of area weighted by distance from an axis — units mm³, the numerator every centroid table divides.' },
    { term: 'centroid', def: 'the point $(\\bar{x}, \\bar{y})$ where a region balances on a pin: $\\bar{y} = Q_x/A$ — a property of the shape, not the material, and free to lie outside the material.' },
    { term: 'composite part', def: 'a shape cut into registered pieces (rectangles, triangles, circular parts) so the centroid follows from one table instead of one integral.' },
    { term: 'negative area (cutout)', def: 'a hole\u2019s ledger row: A carried negative at the hole\u2019s own centroid, so both the area AND its first moment leave the sum.' },
    { term: 'symmetry (mirror) law', def: 'a composite mirror-symmetric about an axis has its centroid ON that axis — one coordinate stated free, never computed (the T-section\u2019s x̄ = 0).' },
    { term: 'centre of gravity', def: 'the same weighted average run on weights: $\\bar{x} = \u03a3 w_i x_i/\u03a3 w_i$; identical to the centroid for homogeneous bodies in uniform gravity, shifted toward dense parts otherwise.' },
    { term: 'tabular solution', def: 'the discipline of columns A_i (mm²), ȳ_i (mm), A_i·ȳ_i (mm³) on ONE common datum, summed and divided once.' },
    { term: 'reference datum', def: 'the single stated origin (this chapter: bottom-centre, y up) every row is measured from; the answer ignores where it sits, a mixed datum corrupts every row.' },
    { term: 'standard register', def: 'a pre-derived centroid fraction: rectangle h/2, triangle h/3, semicircle and quarter-circle areas 4r/3π, arcs 2r/π, trapezoid h(2a+b)/3(a+b).' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the composite centroid', latex: '\\bar{x} = \\frac{\\sum A_i \\bar{x}_i}{\\sum A_i}, \\quad \\bar{y} = \\frac{\\sum A_i \\bar{y}_i}{\\sum A_i}', note: 'one table, one division; the T-section sums 1543500/11100 = 139.054054 mm (exact 5145/37).' },
  { kind: 'formula', name: 'the area register', latex: '\\bar{y} = \\frac{4r}{3\\pi} \\quad \\text{(semicircle and quarter-circle areas)}', note: '25.464791 mm above the flat at r = 60 (A = 5654.866776 mm²); 33.953055 mm both coordinates at r = 80.' },
  { kind: 'formula', name: 'the arc register', latex: '\\bar{y} = \\frac{2r}{\\pi} \\quad \\text{(semicircular arc, length } L = \\pi r\\text{)}', note: '63.661977 mm above the centre at r = 100 — length-weighted, NOT the area register; never mix the two.' },
  { kind: 'formula', name: 'the trapezoid register', latex: '\\bar{y} = \\frac{h(2a + b)}{3(a + b)}, \\quad A = \\frac{(a+b)h}{2}', note: 'the composite method pre-digested; 160/3 = 53.333333 mm at a = 80, b = 160, h = 120 with A = 14400 mm².' },
  { kind: 'formula', name: 'the CG weight register', latex: '\\bar{x} = \\frac{\\sum w_i x_i}{\\sum w_i}', note: 'weights vote, positions are the candidates; the shaft\u2019s 106/260 = 0.407692 m, moment-checked at 48.923077 N·m.' },
  { kind: 'formula', name: 'negative areas', latex: '\\bar{y} = \\frac{\\sum A_i^{+}\\bar{y}_i^{+} - \\sum A_j^{-}\\bar{y}_j^{-}}{\\sum A_i^{+} - \\sum A_j^{-}}', note: 'the drilled crown: (2818473.355292 − 289026.524130)/(16754.866776 − 1256.637061) = 163.208759 mm.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the table', items: [
    { q: 'The T-section\u2019s x̄ can be written down without any arithmetic because —',
      options: [
        'every composite always has x̄ = 0',
        'the flange and web have equal areas, so their moments cancel',
        'the section is mirror-symmetric about its vertical centreline and every part straddles that axis, so ΣAᵢx̄ᵢ = 0',
        'x̄ depends only on where the datum is placed',
      ], answer: 2,
      explain: 'Only the mirror law hands over a coordinate for free: symmetry puts every part\u2019s centroid on the axis (or cancels twin pairs), so the first-moment sum about it is exactly zero. Unsymmetric composites need the full table, equal areas are irrelevant — the parts do not cancel by size, and the datum never drags a symmetric centroid off its axis.' },
    { q: 'The crown semicircle (r = 60) sits flat-side-down on the flange top (y = 200). On the bottom-centre datum its centroid row reads —',
      options: [
        '25.464791 mm — the register quoted raw',
        '60 mm — the radius reaches that high',
        '260 mm — the top of the crown',
        '225.464791 mm — 4r/3π above the flange top, re-anchored on the common datum',
      ], answer: 3,
      explain: 'The register 4r/3π = 25.464791 mm measures from the flat side, so it must be re-anchored: 200 + 25.464791 = 225.464791 mm. Quoting it raw mixes data — the classic crown-plate slip — while 60 mm is where the metal ENDS and 260 mm is the plate\u2019s total height, neither of which is a balance point.' },
    { q: 'In the drilled crown plate\u2019s table, the d = 40 hole at y = 230 enters as —',
      options: [
        'a positive row of 1256.637061 mm² added to the totals',
        'a negative row: A = −1256.637061 mm² at ȳ = 230, so BOTH the area and the first moment 289026.524130 mm³ leave the ledger',
        'a note in the margin — drilled holes do not enter the table',
        'a normal row but with a negative ȳ',
      ], answer: 1,
      explain: 'The hole is removed material: its row carries minus area AND minus first moment (1256.637061 × 230 = 289026.524130 mm³), which is exactly what pulls ȳ from 168.218190 down to 163.208759. A positive row would grow the plate, ignoring the hole ignores drilled metal, and flipping only one sign corrupts the ledger — area and moment leave together or not at all.' },
    { q: 'The composite body (120 N at x = 0, 80 N at 0.5 m, 60 N at 1.1 m) balances at —',
      options: [
        'x = 0.5 m — the middle weight\u2019s position',
        'x = 0.533333 m — the plain average of the three positions',
        'x̄ = 106/260 = 0.407692 m — the weights vote on the positions',
        'x = 0.8 m — the average of the two right-side positions, ignoring the 120 N at the origin',
      ], answer: 2,
      explain: 'The CG is the weighted average: (120×0 + 80×0.5 + 60×1.1)/260 = 106/260 = 0.407692 m, dragged left by the 120 N voter parked at the origin. The unweighted average 0.533333 m counts positions, not weights; the middle weight\u2019s position ignores the other two; the right-side average 0.8 m forgets the 120 N parked at the origin entirely; and no honest reading puts the balance point right of centre against that heavyweight.' },
    { q: 'For the 90 × 90 L-section with the 60 × 60 TOP-LEFT cut, the part-sum and whole-minus-cut routes —',
      options: [
        'both give exactly (x̄, ȳ) = (57, 33) mm — two ledgers, one truth',
        'disagree, because the cut route loses the notch\u2019s first moment',
        'agree only when the notch is cut at the bottom-left instead',
        'differ by the notch area, 3600 mm²',
      ], answer: 0,
      explain: 'Both routes are the same ledger in two orders: part-sum (2700 mm² at (45, 15) plus 1800 mm² at (75, 60)) and whole-minus-cut (8100 mm² at (45, 45) minus 3600 mm² at (30, 60)) each divide to exactly (57, 33). The cut route subtracts the notch\u2019s moment rather than losing it, cut position changes the numbers but never the agreement, and two ledgers totalling 4500 mm² cannot differ by 3600.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the table', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the U-channel: base 160 × 30 (y = 0 to 30) with two webs 40 × 120 standing on it at the ends (y = 30 to 150). Find A and ȳ above the base, and state x̄.', solution: [
        'Sol. Three registered parts, one datum, one mirror.',
        'Now, the areas: base 160 × 30 = 4800 mm²; each web 40 × 120 = 4800 mm²; total A = 14400 mm².',
        'Then, the centroids on the datum: the webs at 30 + 120/2 = 90 mm, the base at 30/2 = 15 mm.',
        'So, ȳ = (9600 × 90 + 4800 × 15)/14400 = (864000 + 72000)/14400 = 65 mm exactly.',
        'Hence, the mirror law prices x̄ for free: the U is symmetric about its vertical centreline.',
      ], answer: 'A = 14400 mm², ȳ = 65 mm, x̄ = 0 by the mirror law' },
      { q: 'Ex2 — the trapezoid: top a = 80, bottom b = 160, height h = 120. Find A and ȳ above the base.', solution: [
        'Sol. The trapezoid register, quoted and priced.',
        'Now, the area: A = (a + b)h/2 = (80 + 160) × 120/2 = 14400 mm².',
        'Then, the register: ȳ = h(2a + b)/(3(a + b)) = 120 × (160 + 160)/(3 × 240).',
        'So, ȳ = 120 × 320/720 = 160/3 = 53.333333 mm — the engine\u2019s exact 160/3.',
        'Hence, 53.333333 mm above the wide base: the narrow top drags the centroid below the mid-height of 60 mm.',
      ], answer: 'A = 14400 mm², ȳ = 53.333333 mm' },
      { q: 'Ex3 — the crown plate (undrilled: A = 16754.866776 mm², ȳ = 168.218190 mm) gets its d = 40 hole moved from y = 230 to y = 240. The new ȳ_net?', solution: [
        'Sol. Only the hole\u2019s first moment changes.',
        'Now, the ledger holds except the hole row: A_hole = 1256.637061 mm² now sits at ȳ = 240.',
        'Then, its first moment grows by 1256.637061 × 10 = 12566.370614 mm³ over the y = 230 case.',
        'So, ȳ_net = (ΣA₊ȳ₊ − 1256.637061 × 240)/15498.229715 = 162.397932 mm.',
        'Hence, hole up, centroid down: 163.208759 → 162.397932 mm with A_net unchanged at 15498.229715 mm².',
      ], answer: 'ȳ_net = 162.397932 mm (A_net = 15498.229715 mm²)',
        figures: [{ caption: 'the Ex3 crown plate with the hole lifted to y = 240 — the ghost circle marks the old 230 seat', svg: mech5AEx3Fig() }] },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — a plate: rectangle 120 wide × 90 tall with the b = 120, h = 90 triangle welded on top (base on the rectangle\u2019s top edge). Find A and ȳ above the rectangle\u2019s base.', solution: [
        'Sol. Two parts, the triangle register re-anchored once.',
        'Now, areas: rectangle 120 × 90 = 10800 mm²; triangle 120 × 90/2 = 5400 mm²; total 16200 mm².',
        'Then, centroids: the rectangle at 45 mm; the triangle at 90 + 90/3 = 120 mm — h/3 above its own base.',
        'So, ȳ = (10800 × 45 + 5400 × 120)/16200 = (486000 + 648000)/16200 = 70 mm exactly.',
        'Hence, A = 16200 mm², ȳ = 70 mm — pulled below the rectangle\u2019s top edge by the rectangle\u2019s 10800 mm² majority.',
      ], answer: 'A = 16200 mm², ȳ = 70 mm' },
      { q: 'Ex5 — the crown plate BEFORE drilling: the T-section (A = 11100 mm², ȳ = 139.054054 mm) plus the r = 60 crown on the flange top. Find A and ȳ.', solution: [
        'Sol. One register, re-anchored once.',
        'Now, the crown\u2019s own register: 4r/3π = 25.464791 mm above its flat side.',
        'Then, on the common datum: the flat rides the flange top at y = 200, so the crown row reads 200 + 25.464791 = 225.464791 mm.',
        'So, ȳ = (1543500 + 5654.866776 × 225.464791)/16754.866776 = 2818473.355292/16754.866776 = 168.218190 mm.',
        'Hence, A = 16754.866776 mm², ȳ = 168.218190 mm — the crown lifts the bare T\u2019s 139.054054 by 29.164136 mm.',
      ], answer: 'A = 16754.866776 mm², ȳ = 168.218190 mm' },
      { q: 'Ex6 — a composite body: 100 N at x = 0, 60 N at x = 0.4 m, 40 N at x = 0.9 m, all on one shaft. Locate the CG.', solution: [
        'Sol. The weights vote again.',
        'Now, first moments: 100 × 0 + 60 × 0.4 + 40 × 0.9 = 0 + 24 + 36 = 60 N·m.',
        'Then, the total weight: 100 + 60 + 40 = 200 N.',
        'So, x̄ = 60/200 = 0.3 m exactly.',
        'Hence, the CG sits at x = 0.3 m — inside the left half, pulled there by the 100 N heavyweight at the origin.',
      ], answer: 'x̄ = 0.3 m from the 100 N weight' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — an L-section: 100 × 100 outer square with the 50 × 50 notch cut at the TOP-LEFT. Find (x̄, ȳ) by BOTH routes and confirm they agree.', solution: [
        'Sol. Two ledgers, one audit.',
        'Now, route 1 (part-sum): bottom leg 100 × 50 = 5000 mm² at (50, 25); right leg 50 × 50 = 2500 mm² at (75, 75); total 7500 mm².',
        'Then, route 1 divides: x̄ = (5000 × 50 + 2500 × 75)/7500 = 437500/7500 = 58.333333 mm; ȳ = (5000 × 25 + 2500 × 75)/7500 = 312500/7500 = 41.666667 mm.',
        'So, route 2 (whole − cut): square 10000 mm² at (50, 50) minus the 2500 mm² notch at (25, 75): x̄ = (500000 − 62500)/7500 = 58.333333 mm and ȳ = (500000 − 187500)/7500 = 41.666667 mm.',
        'Hence, both routes land exactly on (58.333333, 41.666667) mm — the audit passes, A = 7500 mm².',
      ], answer: 'A = 7500 mm², (x̄, ȳ) = (58.333333, 41.666667) mm by both routes' },
      { q: 'Ex8 — price two first moments without a calculator fight: the semicircle r = 60 (flat down) and the quarter-circle r = 80. Compute A·ȳ and watch π cancel.', solution: [
        'Sol. Both registers carry π on both sides of the product.',
        'Now, the semicircle: A = 1800π mm² and ȳ = 80/π mm, so A·ȳ = 1800π × 80/π = 144000 mm³ exactly.',
        'Then, the quarter-circle: A = 1600π mm² and ȳ = 320/(3π) mm, so A·ȳ = 1600π × 320/(3π) = 512000/3 mm³.',
        'So, the quarter-circle\u2019s moment reads 170666.666667 mm³ at six decimals.',
        'Hence, 144000 mm³ and 170666.666667 mm³ — the π\u2019s cancel and both products are exact before any rounding.',
      ], answer: 'semicircle r = 60: A·ȳ = 144000 mm³; quarter-circle r = 80: A·ȳ = 170666.666667 mm³' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — build the full tabular register of the drilled crown plate: rows for T-section, crown and hole; columns A_i, ȳ_i, A_i·ȳ_i. Price every row and confirm ȳ_net.', solution: [
        'Sol. The ledger, row by row.',
        'Now, the T-section row: A = 11100 mm², ȳ = 139.054054 mm, product = 1543500 mm³ exactly.',
        'Then, the crown row: A = 5654.866776 mm², ȳ = 225.464791 mm, product = 1274973.355292 mm³.',
        'Then, the hole row (negative): A = −1256.637061 mm², ȳ = 230 mm, product = −289026.524130 mm³.',
        'So, the totals: ΣA = 15498.229715 mm² and ΣA·ȳ = 2529446.831162 mm³; divide: ȳ = 2529446.831162/15498.229715 = 163.208759 mm.',
        'Hence, the register closes on ȳ_net = 163.208759 mm — the figure below shows the ledger in full.',
      ], answer: 'ȳ_net = 163.208759 mm (A_net = 15498.229715 mm², ΣA·ȳ = 2529446.831162 mm³)',
        figures: [{ caption: 'the Ex9 tabular register — every row of the drilled crown plate priced, the division closing on 163.208759 mm', svg: mech5AEx9Fig() }] },
      { q: 'Ex10 — the crown plate\u2019s hole is moved DOWN to y = 220 (from 230). The new ȳ_net?', solution: [
        'Sol. Same ledger, smaller subtraction.',
        'Now, the hole\u2019s first moment at its new seat: 1256.637061 × 220 = 276460.153516 mm³.',
        'Then, ȳ_net = (2818473.355292 − 276460.153516)/15498.229715 = 2542013.201776/15498.229715.',
        'So, ȳ_net = 164.019585 mm — UP from 163.208759, because the hole now removes lower-placed area.',
        'Hence, 164.019585 mm: hole down, centroid up — the mirror image of Ex3\u2019s move.',
      ], answer: 'ȳ_net = 164.019585 mm' },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the chapter T-section (A = 11100 mm², ȳ = 139.054054 mm) gets the b = 120, h = 90 triangle welded on the flange top (base on y = 200). Find the new A and ȳ.', solution: [
        'Sol. One welded part, one re-anchored register.',
        'Now, the triangle: A = 120 × 90/2 = 5400 mm² with its centroid h/3 = 30 mm above its own base.',
        'Then, on the common datum: 200 + 30 = 230 mm.',
        'So, ȳ = (1543500 + 5400 × 230)/16500 = (1543500 + 1242000)/16500 = 2785500/16500 = 168.818182 mm.',
        'Hence, A = 16500 mm², ȳ = 168.818182 mm — the triangle lifts the bare T\u2019s centroid by 29.764128 mm.',
      ], answer: 'A = 16500 mm², ȳ = 168.818182 mm' },
      { q: 'Ex12 — the lesson\u2019s shaft (120 N at 0, 80 N at 0.5 m, 60 N at 1.1 m, x̄ = 0.407692 m) is rebalanced by moving the 60 N pulley to x = 1.4 m. The new CG?', solution: [
        'Sol. One voter moves; the ledger recomputes.',
        'Now, the first moments: 120 × 0 + 80 × 0.5 + 60 × 1.4 = 0 + 40 + 84 = 124 N·m.',
        'Then, the total weight is unchanged: 260 N.',
        'So, x̄ = 124/260 = 0.476923 m.',
        'Hence, 0.476923 m — the CG walks 0.069231 m right, exactly 60/260 × 0.3: one voter\u2019s move shared across all 260 N.',
      ], answer: 'x̄ = 0.476923 m' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the drilled crown plate (A_net = 15498.229715 mm², ȳ_net = 163.208759 mm) is drilled AGAIN: a second d = 40 hole on the axis of symmetry at y = 180. Find the final A and ȳ, and state x̄ with the law that prices it.', solution: [
        'Sol. Two negative rows, one mirror, one division.',
        'Now, the second hole: A = 1256.637061 mm² at ȳ = 180, first moment 1256.637061 × 180 = 226194.671058 mm³.',
        'Then, the final area: 15498.229715 − 1256.637061 = 14241.592654 mm².',
        'So, ȳ = (2529446.831162 − 226194.671058)/14241.592654 = 2303252.160104/14241.592654 = 161.727148 mm.',
        'Hence, A = 14241.592654 mm², ȳ = 161.727148 mm — and x̄ = 0 by the mirror law: both holes sit ON the axis of symmetry, so they remove no off-centre area.',
      ], answer: 'A = 14241.592654 mm², ȳ = 161.727148 mm, x̄ = 0 by the mirror law' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonMech501: Lesson = {
  id: 'mech-centroids-by-composite-parts',
  number: '5.1',
  title: 'Centroids by Composite Parts',
  concepts: [
    'first moment of area',
    'centroid',
    'composite parts',
    'centre of gravity',
    'symmetry law',
    'negative areas (cutouts)',
    'tabular solution',
  ],
  objectives: [
    'Define the first moment of area Q_x (∫y dA, units mm³) and the centroid ȳ = Q_x/A, and price the triangle register: A = 5400 mm² with ȳ = h/3 = 30 mm for b = 120, h = 90',
    'Apply the symmetry (mirror) law — the T-section\u2019s x̄ = 0 stated free — and carry both standard registers: areas at 4r/3π (semicircle 5654.866776 mm² at ȳ = 25.464791 mm for r = 60; quarter-circle 33.953055 mm at r = 80) and arcs at 2r/π (63.661977 mm at r = 100)',
    'Run the tabular composite solution on one common datum: the T-section\u2019s A = 11100 mm², ȳ = 139.054054 mm (exact 5145/37), with the between-ness sanity check',
    'Price negative areas honestly: the crown plate at A = 16754.866776 mm², ȳ = 168.218190 mm drilled to A_net = 15498.229715 mm², ȳ_net = 163.208759 mm — minus on BOTH the area and the first moment',
    'Audit composites by two routes that must agree exactly: the 90 × 90 L-section with its 60 × 60 top-left cut landing on (x̄, ȳ) = (57, 33) mm by part-sum AND whole-minus-cut',
    'Extend the same table to weights: the CG register x̄ = Σwᵢxᵢ/Σwᵢ at 106/260 = 0.407692 m, with centroid versus centre of gravity distinguished for mixed materials',
  ],
  prerequisites: ['mech-distributed-loads-and-their-resultants', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...sec7Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
