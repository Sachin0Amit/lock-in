import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 5 "Centroids, Centre of Gravity and Moments
 * of Inertia" — COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED across ENG RUNS 8-9 (2026-12-12..2026-12-13) under the
 * whole-chapter cadence: RUN 8 banked the reference-scan-first pass, the pin
 * engine (scripts/pin_check_mech5.py, 167 GREEN) and seats 5.1-5.2; RUN 9
 * closed the chapter — seat 5.4 landed first try as an agent seat while the
 * 5.3 wave seat died empty (the degraded-gateway law), so 5.3 was written by
 * the orchestrator per the pointer's launch law (the mech402/404 pattern),
 * one seat at a time, commit-and-push after each ALL GREEN.
 *
 * The seats: 5.1 'Centroids by Composite Parts' (mech501, 6,760 words),
 * 5.2 'Theorems of Pappus-Guldinus' (mech502), 5.3 'Moments of Inertia and
 * the Parallel-Axis Theorem' (mech503, 6,080 words) and 5.4 'Products of
 * Inertia and Principal Axes' (mech504, 8,243 words). RUN 9 carried TWO
 * BANKED-LITERAL CORRECTIONS at source (the honesty law): k_base
 * 151.547483 -> 151.547572 (true 6dp; the engine's RELATIVE tolerance had
 * let the hand-round slip through) and the quarter-circle centroidal
 * 3,600,577.094008 -> 3,600,577.094007 (true 6dp); the engine re-ran
 * 167/167 GREEN after the pin fix and spec-503 carries the annotation.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the live Beer & Johnston 9e ch.9 section register (9.1-9.13),
 * Hibbeler 14e appendix A (the composite-properties appendix) and the NPTEL
 * 112103108 centroid/inertia arc, with the library's written chs 1-4 as the
 * prerequisite base; logged in docs/project/SOURCE_LOG.md under
 * eng-mech-ground-ch05. Every ARITHMETIC fact is brute-force pinned in
 * scripts/pin_check_mech5.py (167/167 ALL GREEN) and re-pinned by
 * scripts/verify-eng-mech-ch05.ts against THIS file. STUDY-NEVER-REPRODUCE
 * absolute: every witness, figure, quiz item and exercise below is OUR OWN.
 * All four parts shipped on the DLD slate palette (2284c81f) directly —
 * no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 5.1 — from docs/research/mech-ch05-wip/part-mech501.ts        */
/* ================================================================== */
/* part-mech501 — seat 5.1 'Centroids by Composite Parts' (ENG RUN 8, Task 2-a).
 * Every number rides the 167 GREEN pins of scripts/pin_check_mech5.py; derived
 * exercise numbers were recomputed from the engine's constants at full precision.
 * Staged saves: helpers + all figures + opening first, then sec1-sec7 prose,
 * then terms + formula + quiz + exercises + the lesson export. */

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
const mech5ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c51.mid, size = 10.5, side: 'right' | 'left' = 'right', dy = 0): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech5ATxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : side === 'left'
      ? mech5ATxt(x1 - 8, (y1 + y2) / 2 + 4 + dy, label, size, color, 'end')
      : mech5ATxt(x1 + 8, (y1 + y2) / 2 + 4 + dy, label, size, color, 'start')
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
  b.push(mech5APill(420, 28, 'A₁ = 6000 mm², ȳ₁ = 185 mm', c51.amber))
  b.push(mech5ABadge(370, 244, '2', c51.amber))                  /* web centroid at 85 */
  b.push(mech5APill(394, 250, 'A₂ = 5100 mm², ȳ₂ = 85 mm', c51.amber))
  /* the composite centroid axis at 380 − 139.054054×1.6 = 157.5 */
  b.push(mech5ALine(150, 157.5, 590, 157.5, c51.teal, 2, '7 5'))
  b.push(mech5ADot(370, 157.5, c51.teal, 5))
  b.push(mech5APill(58, 136, 'ȳ = 139.054054 mm', c51.teal, c51.tealInk))
  b.push(mech5ABadge(136, 157.5, '3', c51.teal))
  /* dimensions true to scale */
  b.push(mech5ADim(210, 44, 530, 44, '200 mm'))
  b.push(mech5ADim(560, 60, 560, 108, '30 mm'))
  b.push(mech5ADim(322, 108, 322, 380, '170 mm', c51.mid, 10.5, 'left'))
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
  b.push(mech5ATxt(610, 96, 'ȳ = 2r/π = 63.661977 mm', 11.5, c51.orange, 'middle', '700'))
  b.push(mech5ATxt(610, 114, 'L = πr = 314.159265 mm', 11.5, c51.ink, 'middle', '700'))
  b.push(mech5ATxt(610, 132, 'r = 100 (drawn 0.9×)', 10.5, c51.mid, 'middle'))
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
  b.push(mech5ATxt(186, 84, 'the 60 × 60 cut: 3600 mm² gone', 10.5, c51.red, 'middle', '600'))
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
  b.push(mech5ATxt(390, 76, 'A₂ = 1800 mm² at (75, 60)', 11, c51.ink, 'middle', '600'))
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
  b.push(mech5APill(28, 196, 'ȳ = 65 mm, A = 14400 mm²', c51.teal, c51.tealInk))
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

/* ================================================================== */
/* lesson 5.2 — from docs/research/mech-ch05-wip/part-mech502.ts        */
/* (the part's c52 palette + f52 font + mech5B helpers ride its own  */
/*  names — value-identical DLD slate, disjoint stems, no surgery)      */
/* ================================================================== */
/* part-mech502 — seat 5.2 'Theorems of Pappus-Guldinus' (ENG RUN 8, authored from spec-502
 * + the pin engine pin_check_mech5.py; every number below rides a GREEN pin or a Python-derived
 * 6dp string computed from the engine's own constants — nothing hand-rounded).
 * Staged saves: helpers + figures + opening first, then sec1-sec6 prose,
 * then terms + formula + quiz + exercises + the lesson export. */

/* DLD slate palette — the ONLY hexes allowed in this file */
const c52 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f52 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---------- the 52-stem SVG helper family (new names; no 4A/4B/5A collisions) ---------- */
const mech5BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech5BTxt = (x: number, y: number, s: string, size = 13, color = c52.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f52}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech5BLine = (x1: number, y1: number, x2: number, y2: number, color = c52.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech5BDot = (x: number, y: number, color = c52.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech5BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5BPoly = (pts: string, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c52.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  const sweep = a2 > a1 ? 0 : 1
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${large} ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech5BArrow = (x1: number, y1: number, x2: number, y2: number, color = c52.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech5BHatch = (x1: number, y1: number, x2: number, y2: number, color = c52.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* P17 amendment-15 badge: light disc, dark ink, the colour carried by the ring (font 11.5 >= 10.5) */
const mech5BBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c52.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f52}" font-size="11.5" fill="${c52.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* P17 pill: computed width from text length, font >= 9.5, dark ink on the light panel */
const mech5BPill = (cx: number, y: number, s: string, color = c52.ink, size = 10.5): string => {
  const w = Math.round(s.length * size * 0.62 + 16)
  const h = size + 10
  return `<rect x="${cx - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${c52.panel}" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${cx}" y="${y + size * 0.36}" font-family="${f52}" font-size="${size}" fill="${c52.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

/* ================= FIGURES (8: six body + two riding exercise solutions) =================
 * Every figure is generated true-to-scale from the pin engine's constants:
 * F1 r = 100 mm quarter demo (1.0 px/mm), F2 torus R = 120, r = 50 (1.05 px/mm),
 * F3 cone legs 120 x 90 (1.5 px/mm), F4 sphere r = 75 (1.35 px/mm),
 * F5 machine part cyl r = 30 h = 80 + nozzle r = 30 h = 45 (2.0 px/mm),
 * F6 hemisphere arc r = 120 (0.85 px/mm), ExRim triangle 25 x 80 (1.6 px/mm),
 * ExTank cyl r = 50 h = 100 + cone r = 50 h = 40 (1.5 px/mm). */

/* F1 — the two theorems on one r = 100 quarter-circle demo */
const mech5BF1 = (): string => {
  const b: string[] = []
  const s = 1.0, r = 100
  const axL = 120, cyL = 330, axR = 520, cyR = 330
  /* LEFT panel — T1 surface: the quarter ARC (L = pi r/2 = 157.079633) about the vertical axis */
  b.push(mech5BLine(axL, 90, axL, 396, c52.tealInk, 2, '7 5'))
  b.push(mech5BArc(axL, cyL, r * s, Math.PI / 2, 0, c52.teal, 3.2))
  b.push(mech5BLine(axL, cyL, axL + r * s, cyL, c52.mid, 1.4, '5 4'))
  const ybA = (2 * r / Math.PI) * s /* 63.661977 mm -> px */
  b.push(mech5BDot(axL + ybA, cyL - ybA, c52.amber, 4.5))
  b.push(mech5BArrow(axL + 4, cyL - 34, axL + ybA - 6, cyL - ybA + 2, c52.amber, 1.8))
  b.push(mech5BTxt(axL + 85, cyL - 62, '\u0233 = 2r/\u03c0 = 63.661977', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BCirc(axL, cyL, r * s, 'none', c52.faint, 1.3, '4 5'))
  b.push(mech5BArrow(axL - 26, cyL - 60, axL - 10, cyL - 78, c52.orange, 1.8))
  b.push(mech5BTxt(axL - 34, cyL - 84, 'revolve', 11, c52.orange, 'end'))
  b.push(mech5BTxt(axL, 60, 'T1 \u2014 the curve sweeps a SURFACE', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(axL, 82, 'L = \u03c0r/2 = 157.079633 mm', 11.5, c52.teal, 'middle', '600'))
  b.push(mech5BTxt(axL, 446, 'A = 2\u03c0\u00b7\u0233\u00b7L = 62831.853072 mm\u00b2 = 2\u03c0r\u00b2', 12, c52.ink, 'middle', '600'))
  /* RIGHT panel — T2 volume: the quarter AREA (A = pi r squared over 4 = 7853.981634) about the same axis */
  b.push(mech5BLine(axR, 90, axR, 396, c52.tealInk, 2, '7 5'))
  b.push(mech5BPoly(`${axR},${cyR} ${axR},${cyR - r * s} ${axR + r * s},${cyR}`, c52.panel, c52.ink, 2))
  b.push(mech5BArc(axR, cyR, r * s, Math.PI / 2, 0, c52.ink, 2))
  const ybV = (4 * r / (3 * Math.PI)) * s /* 42.441318 mm -> px */
  b.push(mech5BDot(axR + ybV, cyR - ybV, c52.amber, 4.5))
  b.push(mech5BArrow(axR + 4, cyR - 30, axR + ybV - 5, cyR - ybV + 2, c52.amber, 1.8))
  b.push(mech5BTxt(axR + 88, cyR - 58, '\u0233 = 4r/3\u03c0 = 42.441318', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BArrow(axR - 26, cyR - 60, axR - 10, cyR - 78, c52.orange, 1.8))
  b.push(mech5BTxt(axR - 34, cyR - 84, 'revolve', 11, c52.orange, 'end'))
  b.push(mech5BTxt(axR, 60, 'T2 \u2014 the area sweeps a VOLUME', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(axR, 82, 'A = \u03c0r\u00b2/4 = 7853.981634 mm\u00b2', 11.5, c52.teal, 'middle', '600'))
  b.push(mech5BTxt(axR, 430, 'V = 2\u03c0\u00b7\u0233\u00b7A = 2094395.102393 mm\u00b3 = 2\u03c0r\u00b3/3', 12, c52.ink, 'middle', '600'))
  return mech5BSvg(740, 456, 'The two theorems of Pappus-Guldinus on one quarter-circle of radius 100 millimetres: the arc sweeps a surface of 62831.853072 square millimetres, the area sweeps a volume of 2094395.102393 cubic millimetres', b.join(''))
}

/* F2 — the torus generation (W1: circle r = 50, axis R = 120 from its centre) */
const mech5BF2 = (): string => {
  const b: string[] = []
  const s = 1.05, R = 120, r = 50
  const ax = 200, cy = 210
  const cx = ax + R * s /* 126 px right of the axis */
  /* the swept band, light; the generating circle, solid; the ghost twin, dashed */
  b.push(mech5BCirc(cx, cy, (R + r) * s, c52.panel, 'none'))
  b.push(mech5BCirc(ax, cy, (R + r) * s, 'none', c52.faint, 1.2, '4 5'))
  b.push(mech5BCirc(ax, cy, (R - r) * s, c52.white, c52.faint, 1.2, '4 5'))
  b.push(mech5BCirc(cx, cy, r * s, c52.panel, c52.teal, 3))
  b.push(mech5BCirc(ax - R * s, cy, r * s, 'none', c52.teal, 2, '6 4'))
  /* the axis, the centroidal path line, the two dimension arrows */
  b.push(mech5BLine(ax, 76, ax, 368, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax, cy, cx, cy, c52.mid, 1.4, '5 4'))
  b.push(mech5BArrow(ax, cy - 44, cx - r * s + 4, cy - 44, c52.amber, 1.8))
  b.push(mech5BTxt((ax + cx - r * s) / 2 + 6, cy - 56, 'R = 120', 11.5, c52.amber, 'middle', '700'))
  b.push(mech5BArrow(cx, cy, cx + r * s * Math.cos(Math.PI / 4), cy - r * s * Math.sin(Math.PI / 4), c52.ink, 1.6))
  b.push(mech5BLine(516, 166, cx + r * s * Math.cos(Math.PI / 4) + 4, cy - r * s * Math.sin(Math.PI / 4) - 2, c52.ink, 1.2, '3 3'))
  b.push(mech5BTxt(520, 166, 'r = 50', 11.5, c52.ink, 'start', '700'))
  b.push(mech5BDot(cx, cy, c52.amber, 4.5))
  b.push(mech5BTxt(ax, 20, 'the generating circle rides at \u0233 = R = 120 from the axis', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(370, 406, 'V = 2\u03c0\u00b7\u0233\u00b7A_gen = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3', 12, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(370, 426, 'A = 2\u03c0\u00b7\u0233\u00b7L_gen = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2', 12, c52.teal, 'middle', '600'))
  return mech5BSvg(740, 440, 'The torus generation: a circle of radius 50 millimetres centred 120 millimetres from the axis of revolution sweeps the ring, volume 5921762.639635 cubic millimetres and surface 236870.505585 square millimetres', b.join(''))
}

/* F3 — the triangle-to-cone generation (W2: axis-leg 120, radius-leg 90) */
const mech5BF3 = (): string => {
  const b: string[] = []
  const s = 1.5, axLeg = 120, rLeg = 90
  const ax = 150, y0 = 130
  const H = axLeg * s /* 180 px */, W = rLeg * s /* 135 px */
  /* the swept cone silhouette, dashed mirror; the generating triangle, filled */
  b.push(mech5BPoly(`${ax},${y0} ${ax - W},${y0 + H} ${ax},${y0 + H}`, 'none', c52.faint, 1.4, '5 4'))
  b.push(mech5BPoly(`${ax},${y0} ${ax + W},${y0 + H} ${ax},${y0 + H}`, c52.panel, c52.ink, 2))
  /* the axis and the base diameter */
  b.push(mech5BLine(ax, 84, ax, 396, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax - W, y0 + H, ax + W, y0 + H, c52.mid, 1.4, '5 4'))
  /* the centroid: (r/3, h/3) from the corner on the axis = 30 mm from the axis */
  const gx = ax + (rLeg / 3) * s /* 45 px */, gy = y0 + (2 * axLeg / 3) * s /* y0+120 px */
  b.push(mech5BDot(gx, gy, c52.amber, 4.5))
  b.push(mech5BArrow(ax + 4, gy - 24, gx - 5, gy - 4, c52.amber, 1.8))
  b.push(mech5BTxt(ax + 68, gy - 40, '\u0233 = r/3 = 30 from the axis', 11.5, c52.amber, 'start', '700'))
  /* the leg labels */
  b.push(mech5BTxt(ax - 72, y0 + H / 2, 'axis-leg 120', 11.5, c52.tealInk, 'end', '700'))
  b.push(mech5BTxt(ax + W / 2, y0 + H + 22, 'radius-leg 90', 11.5, c52.teal, 'middle', '700'))
  b.push(mech5BTxt(370, 64, 'revolve the triangle about its axis-leg: the cone', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(370, 430, 'V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 = (1/3)\u03c0\u00b790\u00b2\u00b7120 exactly', 12, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(370, 450, 'the classic cone formula is Pappus with the centroid riding at h/3', 11.5, c52.mid, 'middle'))
  return mech5BSvg(740, 470, 'The cone generation: a right triangle with axis leg 120 and radius leg 90 millimetres revolved about its axis leg, volume 1017876.019763 cubic millimetres, the centroid riding 30 millimetres from the axis', b.join(''))
}

/* F4 — the semicircle-to-sphere generation (W3: area r = 75 and arc r = 75) */
const mech5BF4 = (): string => {
  const b: string[] = []
  const s = 1.35, r = 75
  const cx = 370, cy = 224, R = r * s /* 101.25 px */
  /* the diameter axis; the half-disc filled; the arc stroked heavy; the ghost mirror */
  b.push(mech5BLine(120, cy, 640, cy, c52.tealInk, 2, '7 5'))
  b.push(mech5BPathHalf(cx, cy, R))
  b.push(mech5BArc(cx, cy, R, Math.PI, 0, c52.teal, 3))
  b.push(mech5BArc(cx, cy, R, 0, Math.PI, c52.faint, 1.3, '5 4'))
  /* the two centroids on the symmetry radius: area at 4r/3pi, arc at 2r/pi */
  const gA = (4 * r / (3 * Math.PI)) * s /* 42.97 px */, gL = (2 * r / Math.PI) * s /* 64.46 px */
  b.push(mech5BDot(cx, cy - gA, c52.amber, 4.5))
  b.push(mech5BDot(cx, cy - gL, c52.orange, 4.5))
  b.push(mech5BArrow(cx - 60, cy - 116, cx - 6, cy - gA - 6, c52.amber, 1.8))
  b.push(mech5BArrow(cx - 60, cy - 98, cx - 6, cy - gL + 6, c52.orange, 1.8))
  b.push(mech5BTxt(cx - 66, cy - 120, 'AREA centroid: 4r/3\u03c0 = 31.830989', 11.5, c52.amber, 'end', '700'))
  b.push(mech5BTxt(cx - 66, cy - 94, 'ARC centroid: 2r/\u03c0 = 47.746483', 11.5, c52.orange, 'end', '700'))
  b.push(mech5BTxt(cx, 66, 'one semicircle, two centroids, two classic formulas', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(280, 396, 'revolve the AREA: V = 2\u03c0\u00b731.830989\u00b78835.729338', 11.5, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(280, 414, '= 1767145.867644 mm\u00b3 = (4/3)\u03c0r\u00b3', 11.5, c52.ink, 'middle', '600'))
  b.push(mech5BTxt(540, 396, 'revolve the ARC: A = 2\u03c0\u00b747.746483\u00b7235.619449', 11.5, c52.teal, 'middle', '600'))
  b.push(mech5BTxt(540, 414, '= 70685.834706 mm\u00b2 = 4\u03c0r\u00b2', 11.5, c52.teal, 'middle', '600'))
  return mech5BSvg(740, 436, 'The sphere generation: a semicircle of radius 75 millimetres revolved about its diameter re-derives the volume formula from the area centroid and the surface formula from the arc centroid', b.join(''))
}
/* the half-disc fill used by F4 (path with a straight close along the diameter) */
const mech5BPathHalf = (cx: number, cy: number, R: number): string =>
  `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="${c52.panel}" fill-opacity="0.55" stroke="none"/>`

/* F5 — the machine part split (W5: cylinder r = 30 h = 80 + cone nozzle r = 30 h = 45) */
const mech5BF5 = (): string => {
  const b: string[] = []
  const s = 2.0
  const ax = 200, yT = 104
  const rw = 30 * s /* 60 px */, hc = 80 * s /* 160 px */, hn = 45 * s /* 90 px */
  const yM = yT + hc /* the split line */, yB = yM + hn
  /* the swept silhouette (dashed mirror) and the half-profile (filled) */
  b.push(mech5BPoly(`${ax},${yT} ${ax - rw},${yT} ${ax - rw},${yM} ${ax},${yB}`, 'none', c52.faint, 1.3, '5 4'))
  b.push(mech5BRect(ax, yT, rw, hc, c52.panel, c52.ink, 2))
  b.push(mech5BPoly(`${ax + rw},${yM} ${ax},${yB} ${ax},${yM}`, c52.panel, c52.ink, 2))
  /* the axis and the split line between the two Pappus jobs */
  b.push(mech5BLine(ax, 70, ax, 408, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax - rw, yM, ax + rw, yM, c52.mid, 1.3, '4 4'))
  /* the two centroids: rectangle at r/2 = 15, nozzle triangle at r/3 = 10 */
  const g1 = ax + 15 * s, g2 = ax + 10 * s
  b.push(mech5BDot(g1, yT + hc / 2, c52.amber, 4.5))
  b.push(mech5BDot(g2, yB - hn / 3, c52.orange, 4.5))
  b.push(mech5BArrow(ax + 4, yT + 24, g1 - 5, yT + hc / 2 - 4, c52.amber, 1.8))
  b.push(mech5BArrow(ax + 4, yM + 40, g2 - 5, yB - hn / 3 - 4, c52.orange, 1.8))
  b.push(mech5BTxt(g1 + 38, yT + 20, '\u0233 = r/2 = 15', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BTxt(g2 + 76, yM + 26, '\u0233 = r/3 = 10', 11.5, c52.orange, 'start', '700'))
  /* badges carry the split bookkeeping */
  b.push(mech5BBadge(430, 128, '1', c52.amber))
  b.push(mech5BTxt(452, 124, 'cylinder: A = 80\u00d730/2 = 1200, V = 2\u03c0\u00b715\u00b71200', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(452, 142, '= 226194.671058 mm\u00b3', 11.5, c52.ink, 'start', '700'))
  b.push(mech5BBadge(430, 184, '2', c52.orange))
  b.push(mech5BTxt(452, 180, 'nozzle: A = 45\u00d730/2 = 675, V = 2\u03c0\u00b710\u00b7675', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(452, 198, '= 42411.500823 mm\u00b3', 11.5, c52.orange, 'start', '700'))
  b.push(mech5BPill(540, 238, 'total 268606.171881 mm\u00b3', c52.teal, 10.5))
  b.push(mech5BTxt(370, 62, 'the composite register: Pappus per part, then sum', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(370, 434, 'check: \u03c0r\u00b2h + (1/3)\u03c0r\u00b2h_noz = 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3', 11.5, c52.mid, 'middle'))
  return mech5BSvg(740, 456, 'The machine part split: a cylinder of radius 30 and height 80 plus a cone nozzle of radius 30 and height 45, each revolved by Pappus separately and summed to 268606.171881 cubic millimetres', b.join(''))
}

/* F6 — the hemisphere shell (W6: quarter arc r = 120, pole to equator) */
const mech5BF6 = (): string => {
  const b: string[] = []
  const s = 0.85, r = 120
  const ax = 210, cy = 310, R = r * s /* 102 px */
  /* the axis, the equator line, the generating quarter arc, the ghost twin */
  b.push(mech5BLine(ax, 96, ax, 372, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax, cy, ax + R, cy, c52.mid, 1.4, '5 4'))
  b.push(mech5BArc(ax, cy, R, Math.PI / 2, 0, c52.teal, 3.2))
  b.push(mech5BArc(ax, cy, R, 0, -Math.PI / 2, c52.faint, 1.3, '5 4'))
  /* the arc centroid: (2r/pi, 2r/pi) from the circle centre = 76.394373 mm from the axis */
  const g = (2 * r / Math.PI) * s /* 64.94 px */
  b.push(mech5BDot(ax + g, cy - g, c52.amber, 4.5))
  b.push(mech5BArrow(ax + 24, cy - 108, ax + g - 6, cy - g + 2, c52.amber, 1.8))
  b.push(mech5BTxt(ax + 20, cy - 120, '\u0233 = 2r/\u03c0 = 76.394373', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BArrow(ax - 26, cy - 74, ax - 10, cy - 92, c52.orange, 1.8))
  b.push(mech5BTxt(ax - 34, cy - 98, 'revolve the arc pole-to-equator', 11, c52.orange, 'end'))
  b.push(mech5BTxt(430, 130, 'L = \u03c0r/2 = 188.495559 mm', 11.5, c52.teal, 'start', '700'))
  b.push(mech5BTxt(430, 152, 'A = 2\u03c0\u00b7\u0233\u00b7L', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(430, 172, '= 90477.868423 mm\u00b2', 12, c52.ink, 'start', '700'))
  b.push(mech5BTxt(430, 194, '= 2\u03c0\u00b7120\u00b2 exactly', 11.5, c52.teal, 'start', '600'))
  b.push(mech5BTxt(370, 430, 'the pressure-vessel head: a surface priced from one arc and one centroid', 11.5, c52.mid, 'middle'))
  return mech5BSvg(740, 452, 'The hemisphere shell generation: a quarter arc of radius 120 millimetres revolved from pole to equator sweeps 90477.868423 square millimetres, exactly 2 pi r squared', b.join(''))
}

/* ---- exercise solution figures (the two riding ones) ---- */

/* ExRim — E7's revolved-triangle flywheel rim (radial leg 25, axial leg 80, corner on the axis) */
const mech5BExRim = (): string => {
  const b: string[] = []
  const s = 1.6
  const ax = 170, cy = 268
  const W = 25 * s /* 40 px */, H = 80 * s /* 128 px */
  /* the swept rim silhouette (dashed mirror) and the generating triangle (filled) */
  b.push(mech5BPoly(`${ax},${cy} ${ax - W},${cy} ${ax},${cy - H}`, 'none', c52.faint, 1.3, '5 4'))
  b.push(mech5BPoly(`${ax},${cy} ${ax + W},${cy} ${ax},${cy - H}`, c52.panel, c52.ink, 2))
  b.push(mech5BLine(ax, 92, ax, 360, c52.tealInk, 2, '7 5'))
  /* the centroid at (r/3, h/3) from the corner on the axis: 25/3 = 8.333333 mm from the axis */
  const gx = ax + (25 / 3) * s, gy = cy - (80 / 3) * s
  b.push(mech5BDot(gx, gy, c52.amber, 4.5))
  b.push(mech5BArrow(ax + 4, gy - 26, gx - 5, gy - 4, c52.amber, 1.8))
  b.push(mech5BTxt(ax + 34, gy - 42, '\u0233 = 25/3 = 8.333333', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BTxt(ax + W / 2 + 14, cy + 22, 'radial 25', 11.5, c52.teal, 'middle', '700'))
  b.push(mech5BTxt(ax - 27, cy - H / 2, 'axial 80', 11.5, c52.tealInk, 'end', '700'))
  b.push(mech5BTxt(320, 66, 'the E7 rim: one triangle, one centroid, one ring of metal', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(320, 396, 'A = 80\u00d725/2 = 1000 mm\u00b2, V = 2\u03c0\u00b7(25/3)\u00b71000 = 52359.877560 mm\u00b3', 12, c52.ink, 'middle', '600'))
  return mech5BSvg(640, 420, 'The E7 flywheel rim solution: a right triangle with radial leg 25 and axial leg 80 millimetres revolved about its corner axis, volume 52359.877560 cubic millimetres', b.join(''))
}

/* ExTank — E11's cone-nozzle tank (cylinder r = 50 h = 100 + cone bottom r = 50 h = 40) */
const mech5BExTank = (): string => {
  const b: string[] = []
  const s = 1.5
  const ax = 150, yT = 108
  const rw = 50 * s /* 75 px */, hc = 100 * s /* 150 px */, hn = 40 * s /* 60 px */
  const yM = yT + hc, yB = yM + hn
  b.push(mech5BPoly(`${ax},${yT} ${ax - rw},${yT} ${ax - rw},${yM} ${ax},${yB}`, 'none', c52.faint, 1.3, '5 4'))
  b.push(mech5BRect(ax, yT, rw, hc, c52.panel, c52.ink, 2))
  b.push(mech5BPoly(`${ax + rw},${yM} ${ax},${yB} ${ax},${yM}`, c52.panel, c52.ink, 2))
  b.push(mech5BLine(ax, 74, ax, 400, c52.tealInk, 2, '7 5'))
  b.push(mech5BLine(ax - rw, yM, ax + rw, yM, c52.mid, 1.3, '4 4'))
  /* the two centroids: rectangle at R/2 = 25, cone triangle at r/3 = 50/3 = 16.666667 */
  const g1 = ax + 25 * s, g2 = ax + (50 / 3) * s
  b.push(mech5BDot(g1, yT + hc / 2, c52.amber, 4.5))
  b.push(mech5BDot(g2, yM + hn / 3, c52.orange, 4.5))
  b.push(mech5BArrow(ax + 4, yT + 30, g1 - 5, yT + hc / 2 - 4, c52.amber, 1.8))
  b.push(mech5BArrow(ax + 4, yM + 34, g2 - 5, yM + hn / 3 - 4, c52.orange, 1.8))
  b.push(mech5BTxt(ax + 79, yT + 24, '\u0233 = 25', 11.5, c52.amber, 'start', '700'))
  b.push(mech5BTxt(g2 + 62, yM + 22, '\u0233 = 50/3 = 16.666667', 11.5, c52.orange, 'start', '700'))
  b.push(mech5BBadge(352, 150, '1', c52.amber))
  b.push(mech5BTxt(374, 146, 'shell: A = 100\u00d750 = 5000, V = 2\u03c0\u00b725\u00b75000', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(374, 164, '= 785398.163397 mm\u00b3', 11.5, c52.ink, 'start', '700'))
  b.push(mech5BBadge(352, 210, '2', c52.orange))
  b.push(mech5BTxt(374, 206, 'cone: A = 40\u00d750/2 = 1000, V = 2\u03c0\u00b7(50/3)\u00b71000', 11.5, c52.ink, 'start'))
  b.push(mech5BTxt(374, 224, '= 104719.755120 mm\u00b3', 11.5, c52.orange, 'start', '700'))
  b.push(mech5BPill(510, 262, 'tank 890117.918517 mm\u00b3', c52.teal, 10.5))
  b.push(mech5BTxt(320, 64, 'the E11 tank: shell plus cone bottom, each by its own centroid', 12.5, c52.ink, 'middle', '700'))
  b.push(mech5BTxt(320, 430, 'classic check: \u03c0\u00b750\u00b2\u00b7100 + (1/3)\u03c0\u00b750\u00b2\u00b740 = 890117.918517 mm\u00b3 \u2713', 11.5, c52.mid, 'middle'))
  return mech5BSvg(640, 452, 'The E11 cone-nozzle tank solution: a cylindrical shell of radius 50 and height 100 over a cone bottom of radius 50 and depth 40, total volume 890117.918517 cubic millimetres', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks502: Block[] = [
  { kind: 'para', text: 'Chapter 5 so far has treated the centroid as a statics bookkeeping device: a weighted average that locates where a distributed load acts. This lesson reveals the centroid\u2019s second, theatrical life. Revolve a plane curve about an axis and it sweeps a surface; revolve a plane area and it sweeps a solid. The two theorems of Pappus-Guldinus say you never need to integrate to know how MUCH surface or how MUCH volume: multiply the generating measure by one number — the length of the circular path $2\\pi \\bar{y}$ traced by its centroid. That is the entire machinery: two formulas, one geometric meaning for $\\bar{y}$, and one honest restriction on the axis.' },
  { kind: 'para', text: 'The plan runs from the statements to the showcase. First the two theorems themselves, with the no-cutting law stated the way working engineers state it: the axis must not cross the generating curve or area, and when it does, the THEOREM fails — not the geometry. Then the torus, the one solid whose centroid distance is a design dimension you choose, and the cone and the sphere, where Pappus re-derives the classic formulas $(1/3)\\pi r^2 h$, $(4/3)\\pi r^3$ and $4\\pi r^2$ from centroids alone. Then the composite machine part, where Pappus is applied part by part and summed — the register arithmetic of the whole chapter in one drawing. The finish is judgement: when Pappus beats integration, when it merely ties it, and how examiners price the difference.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston treat surfaces and volumes of revolution as the natural payoff of centroids (chapter 5, the theorem of Pappus-Guldinus); Hibbeler prices the same material in his centroid chapter\u2019s back half. The typical questions: find the volume of a torus or a machine part by the theorem of Pappus; find the surface area of a vessel generated by revolving a curve; locate the centroid the other way round — given the volume, find the centroid distance. Every one is one multiplication after the centroid table of section 5.1: the theorems are centroids\u2019 best customers.' },
  { kind: 'figure', caption: 'The two theorems on one demo — a quarter circle of radius 100: the arc sweeps A = 62831.853072 mm\u00b2, the area sweeps V = 2094395.102393 mm\u00b3, each by one centroid path', svg: mech5BF1() },
]

/* ================= SECTION 1 — the two theorems ================= */
const sec1Blocks502: Block[] = [
  { kind: 'heading', text: 'The two theorems of Pappus-Guldinus' },
  { kind: 'para', text: 'State them clean, because every exam question in this lesson is one of these two sentences wearing a costume. THEOREM 1 (surface): the area of a surface of revolution generated by revolving a plane curve of length $L$ about a non-cutting axis equals the curve length times the path of its centroid, $A = 2\\pi \\bar{y} L$, where $\\bar{y}$ is the distance from the generating curve\u2019s centroid to the AXIS OF REVOLUTION. THEOREM 2 (volume): the volume of a body of revolution generated by revolving a plane area $A$ about a non-cutting axis equals the area times its centroid\u2019s path, $V = 2\\pi \\bar{y} A$, with $\\bar{y}$ now measured to the generating AREA\u2019s centroid. In both theorems the centroid travels one full revolution, so the multiplier $2\\pi \\bar{y}$ is literally the circumference of the circle its centroid sweeps — the theorems are \u201cmeasure times centroid travel.\u201d' },
  { kind: 'para', text: 'One subscript discipline keeps the two theorems from colliding in your head: T1 consumes the CURVE\u2019s centroid (the arc centroid, $2r/\\pi$ for a circular arc), T2 consumes the AREA\u2019s centroid ($4r/3\\pi$ for a semicircle), and these are DIFFERENT points of the same drawing. The semicircle of radius 75 in section 3 makes the pair vivid: its area centroid rides at 31.830989 mm from the diameter while its arc centroid rides at 47.746483 mm — one semicircle, two centroids, two different classic formulas at the end. Write $\\bar{y}_{area}$ and $\\bar{y}_{arc}$ on your rough work whenever a figure offers both; the classic exam slip is feeding one where the other is owed.' },
  { kind: 'derivation', title: 'T2 read off a ring-sum, proved', statement: 'Show that the volume swept by revolving a plane area A about a non-cutting axis is V = 2\u03c0\u0233A, with \u0233 the centroid distance.', steps: [
    { label: 'Slice the area into elements', explanation: 'Cut the generating area into tiny elements dA, each sitting at its own distance y from the axis of revolution.' },
    { label: 'Price one element\u2019s sweep', explanation: 'Revolving one element sweeps a thin circular ring of volume dV = 2\u03c0y dA — circumference times cross-section, exact as dA shrinks.' },
    { label: 'Sum the rings', explanation: 'V = \u222e 2\u03c0y dA over the whole area; the 2\u03c0 is a constant and comes out of the integral.' },
    { label: 'Recognize the first moment', explanation: 'What remains, \u222e y dA, is the DEFINITION of \u0233A: the first moment of the area about the axis. So V = 2\u03c0 \u00b7 \u0233A.' },
  ], result: 'V = 2\u03c0\u0233A — the volume theorem is the first moment of the generating area wearing a circle. The surface theorem T1 falls out the same way with curve elements dL sweeping rings dA = 2\u03c0y dL.' },
  { kind: 'para', text: 'The restriction rides with the statements and deserves its own sentence now, because sections 2 to 5 never violate it: the axis must NOT cut the generating curve or area. The proof shows why — a piece of the area sitting ON the far side of the axis sweeps with a NEGATIVE y, and the ring-sum silently adds a negative volume to a positive one, arriving at a number that is neither the swept volume nor anything geometric. When the axis cuts the generator, the theorem fails, not the geometry: the solid exists, your one-multiplication shortcut does not. Touching is allowed, though — a bowl generated by a quarter-circle with its corner ON the axis (section 4) is the standard legal case, because the offending element has y = 0, not a wrong sign.' },
  { kind: 'formula', name: 'T1 — the surface theorem', latex: 'A = 2 \\pi \\bar{y} L', note: 'a plane curve of length L, revolved once about a non-cutting axis; \u0233 is the ARC centroid\u2019s distance from the axis.' },
  { kind: 'formula', name: 'T2 — the volume theorem', latex: 'V = 2 \\pi \\bar{y} A', note: 'a plane area A, revolved once; \u0233 is the AREA centroid\u2019s distance. 2\u03c0\u0233 is the path the centroid travels.' },
]

/* ================= SECTION 2 — the torus ================= */
const sec2Blocks502: Block[] = [
  { kind: 'heading', text: 'The torus: the theorem\u2019s home ground' },
  { kind: 'para', text: 'The torus — the doughnut, the O-ring, the tire — is the shape the theorems were born for, because its generating curve is a FULL circle whose centroid sits at a distance you choose with the design. Take the register\u2019s torus: a circle of radius r = 50 revolved about an axis R = 120 from its centre. The generating circle has area A_gen = \u03c0r\u00b2 = 7853.981634 mm\u00b2 and length L_gen = 2\u03c0r = 314.159265 mm, and its centroid rides at exactly \u0233 = R = 120 from the axis — no centroid table needed, the answer is a design dimension. Both theorems then collapse to single multiplications: the volume is V = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3 and the surface is A = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2.' },
  { kind: 'para', text: 'The cross-check is the pleasure of the example. The torus has classic closed forms — V = 2\u03c0\u00b2Rr\u00b2 and A = 4\u03c0\u00b2Rr — derived by integration or by ancient argument, and the engine confirms both against the Pappus numbers to the last digit: 2\u03c0\u00b2\u00b7120\u00b750\u00b2 = 5921762.639635 mm\u00b3 and 4\u03c0\u00b2\u00b7120\u00b750 = 236870.505585 mm\u00b2. Nothing was integrated; the centroid table plus two multiplications reached the same truth. And the axis never came close to the circle: the nearest point of the generating circle sits at R \u2212 r = 70 mm from the axis, comfortably clear — the no-cutting law is satisfied by 70 mm of daylight, which is exactly the kind of check an examiner wants to see stated, not assumed.' },
  { kind: 'example', title: 'The torus, end to end', steps: [
    'Generating circle: A_gen = \u03c0\u00b750\u00b2 = 7853.981634 mm\u00b2, L_gen = 2\u03c0\u00b750 = 314.159265 mm.',
    'Centroid distance: the circle\u2019s centroid is its centre, so \u0233 = R = 120 mm — a design dimension, not a lookup.',
    'No-cutting check: the circle\u2019s nearest approach to the axis is R \u2212 r = 70 mm > 0 — the axis never cuts the generator.',
    'Volume by T2: V = 2\u03c0\u00b7\u0233\u00b7A_gen = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3.',
    'Surface by T1: A = 2\u03c0\u00b7\u0233\u00b7L_gen = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2.',
    'Cross-check: the closed forms 2\u03c0\u00b2Rr\u00b2 and 4\u03c0\u00b2Rr reproduce both numbers digit for digit.',
  ], answer: 'V = 5921762.639635 mm\u00b3, A = 236870.505585 mm\u00b2 — both theorems at one multiplication each' },
  { kind: 'figure', caption: 'The torus generation — the circle r = 50 rides with its centre at \u0233 = R = 120 from the axis; V = 5921762.639635 mm\u00b3 and A = 236870.505585 mm\u00b2 fall out of two multiplications', svg: mech5BF2() },
  { kind: 'para', text: 'Notice what the torus teaches about the 2\u03c0\u0233 multiplier: it is the path length 2\u03c0R = 753.982237 mm that the circle\u2019s centre travels, and for a FULL circle generator every point of the curve is equally far from the axis, so centroid bookkeeping vanishes entirely. That is why O-ring catalogues can list seal volumes as formulas in R and r rather than integrals: for the ring family, the theorem of Pappus IS the catalogue. The same full-circle generator also makes the torus the cleanest place to SEE the theorem fail — slide the axis inward until it crosses the circle (R < r) and the ring-sum starts cancelling positive against negative swept volume; the doughnut\u2019s self-intersecting geometry still exists, but the one-line theorem no longer prices it.' },
]

/* ================= SECTION 3 — the cone and the sphere ================= */
const sec3Blocks502: Block[] = [
  { kind: 'heading', text: 'The cone and the sphere: Pappus re-derives the classics' },
  { kind: 'para', text: 'The cone is the theorem\u2019s most satisfying special case, because everyone already knows its answer. Generate a cone by revolving a right triangle about its axis-leg — the register\u2019s triangle has axis-leg 120 and radius-leg 90. The triangle\u2019s area is A = 120\u00d790/2 = 5400 mm\u00b2, and the centroid table of section 5.1 puts a right triangle\u2019s centroid r/3 of the way along its radius-leg: \u0233 = 90/3 = 30 mm from the axis. T2 then gives V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 — and the classic formula (1/3)\u03c0r\u00b2h = (1/3)\u03c0\u00b790\u00b2\u00b7120 gives the same number EXACTLY, because algebraically they are the same statement: 2\u03c0\u00b7(r/3)\u00b7(rh/2) = \u03c0r\u00b2h/3. The classic cone formula is Pappus with the centroid already substituted.' },
  { kind: 'derivation', title: 'The cone formula as a Pappus special case', statement: 'Show that revolving a right triangle (radius leg r, axis leg h) about its axis-leg gives V = (1/3)\u03c0r\u00b2h by the theorem of Pappus.', steps: [
    { label: 'The generating area', explanation: 'A = rh/2 — the triangle\u2019s own area, legs r (radial) and h (axial).' },
    { label: 'The centroid distance', explanation: 'A right triangle\u2019s centroid rides r/3 from its corner leg, so \u0233 = r/3 from the axis of revolution.' },
    { label: 'Apply T2', explanation: 'V = 2\u03c0\u0233A = 2\u03c0(r/3)(rh/2) = \u03c0r\u00b2h/3.' },
    { label: 'Compare with the classic', explanation: '(1/3)\u03c0r\u00b2h — identical. For the register\u2019s numbers: V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 on both routes.' },
  ], result: 'The cone formula IS the theorem of Pappus with \u0233 = r/3 substituted — the centroid table and the volume formula are one identity in two clothes.' },
  { kind: 'figure', caption: 'The cone generation — the right triangle (axis-leg 120, radius-leg 90) with its centroid at \u0233 = r/3 = 30: V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3, the classic (1/3)\u03c0r\u00b2h exactly', svg: mech5BF3() },
  { kind: 'para', text: 'The sphere is Pappus\u2019s showcase act: ONE semicircle revolved about its diameter re-derives the two most famous formulas in geometry, and it needs two different centroids to do it. Take the register\u2019s semicircle, radius r = 75, flat side (the diameter) on the axis. The generating AREA is \u03c0r\u00b2/2 = 8835.729338 mm\u00b2 with its centroid at 4r/3\u03c0 = 31.830989 mm from the axis; T2 gives V = 2\u03c0\u00b731.830989\u00b78835.729338 = 1767145.867644 mm\u00b3, and (4/3)\u03c0r\u00b3 = (4/3)\u03c0\u00b775\u00b3 matches digit for digit. The generating ARC is \u03c0r = 235.619449 mm long with its centroid at 2r/\u03c0 = 47.746483 mm; T1 gives A = 2\u03c0\u00b747.746483\u00b7235.619449 = 70685.834706 mm\u00b2, and 4\u03c0r\u00b2 matches. Volume from the area centroid, surface from the arc centroid — the theorems did not merely compute, they EXPLAINED where the classic formulas come from.' },
  { kind: 'figure', caption: 'The sphere pair — one semicircle of radius 75: the area centroid 4r/3\u03c0 = 31.830989 drives V = 1767145.867644 mm\u00b3; the arc centroid 2r/\u03c0 = 47.746483 drives A = 70685.834706 mm\u00b2', svg: mech5BF4() },
  { kind: 'para', text: 'A word about legality, because the sphere\u2019s axis looks suspicious: the diameter axis lies along the flat edge of the semicircle, TOUCHING it but not crossing it. The no-cutting law forbids the axis passing through the generator\u2019s interior; elements on the boundary contribute y = 0 to the ring-sum, which is harmless. The semicircle\u2019s interior sits entirely on one side, every y \u2265 0, and both theorems hold in full. This touching case is not a loophole — it is the standard configuration of the whole family: the bowl of section 4 puts its quarter-circle\u2019s corner on the axis the same way. What is NOT allowed is the axis entering and exiting the generator\u2019s interior, and the engine\u2019s honesty note stands: when a problem does that, the theorem fails, not the geometry.' },
]

/* ================= SECTION 4 — the bowl and the shell ================= */
const sec4Blocks502: Block[] = [
  { kind: 'heading', text: 'The bowl and the shell: the touching-axis family' },
  { kind: 'para', text: 'Revolve a quarter-CIRCLE area about its flat edge, corner on the axis, and you sweep a hemispherical bowl — the deepest of the touching-axis shapes. The register\u2019s bowl has radius r = 40: the generating area is \u03c0r\u00b2/4 = 1256.637061 mm\u00b2 with its centroid at 4r/3\u03c0 = 16.976527 mm from the axis. T2 then prices the bowl\u2019s capacity in one multiplication: V = 2\u03c0\u00b716.976527\u00b71256.637061 = 134041.286553 mm\u00b3, which is exactly 2\u03c0r\u00b3/3 = 2\u03c0\u00b740\u00b3/3. Read the algebra once and you own the family: 2\u03c0\u00b7(4r/3\u03c0)\u00b7(\u03c0r\u00b2/4) = 2\u03c0r\u00b3/3 for EVERY radius — the quarter-disc\u2019s centroid is the entire content of the bowl formula.' },
  { kind: 'para', text: 'The shell companion is the same trick one dimension down. A hemispherical SHELL — the pressure-vessel head, the Dome of the louvre window, the contact lens — is swept not by an area but by a quarter-ARC run from the pole to the equator. For the register\u2019s shell, radius r = 120: the arc length is L = \u03c0r/2 = 188.495559 mm and the quarter-arc\u2019s centroid sits at 2r/\u03c0 = 76.394373 mm from the axis. T1 gives A = 2\u03c0\u00b776.394373\u00b7188.495559 = 90477.868423 mm\u00b2 = 2\u03c0\u00b7120\u00b2 exactly. Notice the pattern the family shares with the sphere: surface from the ARC centroid, volume from the AREA centroid, both centroids tabulated in section 5.1, and both formulas collapsing to classic closed forms — here 2\u03c0r\u00b2 for the dome\u2019s skin and 2\u03c0r\u00b3/3 for the bowl\u2019s belly.' },
  { kind: 'figure', caption: 'The hemisphere shell — the quarter arc r = 120 (L = 188.495559 mm, centroid at 2r/\u03c0 = 76.394373 mm) swept pole-to-equator: A = 90477.868423 mm\u00b2 = 2\u03c0\u00b7120\u00b2', svg: mech5BF6() },
  { kind: 'para', text: 'The engineering payoff is that real vessels are built from exactly these primitives. A dished tank head is a spherical cap (the shell theorem\u2019s quarter-arc); its capacity is the bowl theorem\u2019s quarter-area; a straight cylindrical barrel between two heads is a rectangle revolved; a conical hopper underneath is the triangle theorem of section 3. No integrals appear anywhere in the bill of materials — just the centroid table of section 5.1 and the two multiplications. When a catalogue quotes a 120 mm-radius dome head as needing 90477.868423 mm\u00b2 of sheet, it is quoting T1 with \u0233 = 2r/\u03c0; the theorem is not a classroom curiosity, it is how the sizing was done in the first place.' },
]

/* ================= SECTION 5 — the composite machine part ================= */
const sec5Blocks502: Block[] = [
  { kind: 'heading', text: 'The composite machine part: Pappus per part, summed' },
  { kind: 'para', text: 'Composite bodies of revolution are where the theorems earn their keep, and the discipline is exactly the composite-centroid discipline of section 5.1 carried one dimension up: split the generating profile into primitives, run T2 on EACH primitive with its own centroid, sum the volumes. The register\u2019s machine part is a cylinder of radius r = 30, height h = 80, with a conical nozzle of radius r = 30, height h = 45 hanging below. The cylinder\u2019s generating rectangle is 80\u00d730 = 2400 mm\u00b2 with centroid at r/2 = 15 mm from the axis, so V_cyl = 2\u03c0\u00b715\u00b72400 = 226194.671058 mm\u00b3. The nozzle\u2019s generating triangle is 45\u00d730/2 = 675 mm\u00b2 with centroid at r/3 = 10 mm, so V_noz = 2\u03c0\u00b710\u00b7675 = 42411.500823 mm\u00b3. The register total: 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3.' },
  { kind: 'example', title: 'The machine part, end to end', steps: [
    'Split the generating profile at the shoulder: rectangle (80 tall, 30 radial) for the barrel, triangle (45 tall, 30 radial) for the nozzle.',
    'Barrel: the generating rectangle is 80 tall by 30 radial, A = 80\u00d730 = 2400 mm\u00b2, centroid at r/2 = 15 mm \u21d2 V = 2\u03c0\u00b715\u00b72400 = 226194.671058 mm\u00b3.',
    'Nozzle: A = 45\u00d730/2 = 675 mm\u00b2, centroid at r/3 = 10 mm \u21d2 V = 2\u03c0\u00b710\u00b7675 = 42411.500823 mm\u00b3.',
    'Sum: V = 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3.',
    'Classic check: \u03c0\u00b730\u00b2\u00b780 + (1/3)\u03c0\u00b730\u00b2\u00b745 reproduces the same total \u2014 Pappus per part IS the classic formula per part.',
  ], answer: 'V = 268606.171881 mm\u00b3 (226194.671058 + 42411.500823)' },
  { kind: 'figure', caption: 'The machine part split — the barrel\u2019s rectangle (centroid at r/2 = 15) and the nozzle\u2019s triangle (centroid at r/3 = 10) price separately: 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3', svg: mech5BF5() },
  { kind: 'para', text: 'Two disciplines make the composite route safe. First, split the profile so every primitive sits ENTIRELY on one side of the axis with a known centroid — the shoulder line between barrel and nozzle does that here, and each part\u2019s \u0233 comes straight from the triangle and rectangle rows of the centroid table. Second, verify against the classics when the primitives are classics: the barrel and the nozzle both have closed forms (\u03c0r\u00b2h and (1/3)\u03c0r\u00b2h), and the engine checks the Pappus arithmetic against them before any prose is allowed to quote the total. For primitives WITHOUT closed forms — a fillet profile, a cam flank, a crown of arbitrary curve — Pappus stops being a cross-check and becomes the only practical route, which is precisely its historical job.' },
  { kind: 'para', text: 'The honest counter-read: when does Pappus beat direct integration, and when does it merely tie? It ties on every primitive whose classic formula was itself derived by integration — the cone, the sphere, the bowl — because the two routes are the same integral regrouped. It WINS when the generating area is a composite of table shapes whose centroid you can write down instantly: three table rows and two multiplications against a page of setting-up integrals. It LOSES when the centroid is harder than the volume — for a generating area whose centroid needs its own numerical integration, T2 has merely moved the integral, not removed it. The judgement is a centroid-table judgement: know your table, and the theorem turns every revolved assembly into arithmetic.' },
]

/* ================= SECTION 6 — the no-cutting law and the judgement ================= */
const sec6Blocks502: Block[] = [
  { kind: 'heading', text: 'The no-cutting law, the failure mode, and the judgement' },
  { kind: 'para', text: 'The restriction deserves its own section because it is the theorem\u2019s only sharp edge. Restated with the engine\u2019s honesty: the axis of revolution must not CROSS the generating curve or area. The mechanism of failure is visible in the ring-sum proof — an element at distance y sweeps a ring of volume 2\u03c0y dA with the SIGN of y, so elements on the far side of the axis contribute negative rings. When the axis cuts the generator, the one-multiplication answer mixes positive and negative swept volume and returns a number with no geometric meaning: the theorem fails, NOT the geometry — the revolved solid exists exactly as drawn, and a proper integration (or a split of the area into non-cutting pieces, each priced separately) still recovers its volume. The repair is always the same move: cut the generator so each piece lies on one side, apply T2 to each, add.' },
  { kind: 'para', text: 'Touching is legal and worth distinguishing from crossing, because the classic shapes live on the boundary. The bowl\u2019s quarter-circle has its corner ON the axis; the sphere\u2019s semicircle has its whole diameter ON the axis; the machine part\u2019s barrel has its rectangle\u2019s inner edge ON the axis. In every legal touching case the offending elements have y = 0 — they sweep rings of zero volume and zero surface — so the ring-sum stays a sum of non-negative terms and the theorems hold verbatim. The examiner\u2019s favourite trap is a figure where the axis just GRAZES a fillet or passes through a hole: a through-hole is fine (each piece of an annular generator is on one side, and the hole is simply absent area), but a generator that loops AROUND the axis and crosses it — a spiral, an S-curve straddling the axis — is where the one-line theorem dies and the split-and-sum repair begins.' },
  { kind: 'para', text: 'The judgement checklist, then, is short enough for an exam margin. Identify the generator and its measure: curve for T1, area for T2 — the wrong measure with the right centroid is the most common silent error. Fetch the centroid from the table (arc 2r/\u03c0, semicircle area 4r/3\u03c0, quarter-area 4r/3\u03c0 from the corner legs, triangle r/3, rectangle midway) and check the axis does not cross the generator. Multiply: measure times 2\u03c0\u0233. Cross-check against a classic formula when one exists, and state the no-cutting check in one clause — \u201cnearest approach R \u2212 r = 70 mm > 0\u201d — because that clause is what separates a Pappus solution from a lucky one. And remember the kinematic reading that makes the formulas stick: 2\u03c0\u0233 is a genuine DISTANCE the centroid travels, the same centroid-path idea that returns in chapter 7\u2019s virtual-work and vibration chapters as $\\int y\\,dm$ bookkeeping.' },
  { kind: 'callout', tone: 'warn', title: 'The traps, priced', text: 'Feeding the ARC centroid into T2 (or the AREA centroid into T1) — the two differ by a factor 4r/3\u03c0 versus 2r/\u03c0 on the same semicircle, and the answer lands silently wrong. Half-revolution problems: the theorems price ONE full revolution; a three-quarter turn sweeps 3/4 of the answer, never 3/4 of the centroid path. Using the shape\u2019s own centre instead of the generating centroid (the torus forgives you, nothing else does). And the axis-cutting trap: a beautiful one-multiplication number for a generator the axis crosses is WRONG by construction — split the area and sum the pieces.' },
]

/* ================= TERMS ================= */
const termsBlocks502: Block[] = [
  { kind: 'terms', items: [
    { term: 'surface of revolution', def: 'the surface swept when a plane curve is revolved once about an axis that does not cut it; priced by T1, A = 2\u03c0\u0233L.' },
    { term: 'body of revolution', def: 'the solid swept when a plane area is revolved once about a non-cutting axis; priced by T2, V = 2\u03c0\u0233A.' },
    { term: 'generating curve', def: 'the plane curve doing the sweeping for T1; its length L and its ARC centroid feed the theorem.' },
    { term: 'generating area', def: 'the plane area doing the sweeping for T2; its area A and its AREA centroid feed the theorem — a different centroid from the arc\u2019s.' },
    { term: 'axis of revolution', def: 'the line the generator turns about; \u0233 is measured from it, and it must not cross the generator (touching is legal).' },
    { term: 'theorem of Pappus (surface)', def: 'A = 2\u03c0\u0233L \u2014 curve length times the circumference of its centroid\u2019s path; the dome\u2019s 2\u03c0r\u00b2 and the torus\u2019s 4\u03c0\u00b2Rr are special cases.' },
    { term: 'theorem of Pappus (volume)', def: 'V = 2\u03c0\u0233A \u2014 area times its centroid\u2019s path; the cone\u2019s (1/3)\u03c0r\u00b2h and the sphere\u2019s (4/3)\u03c0r\u00b3 are special cases.' },
    { term: 'the no-cutting law', def: 'the axis must not cross the generator: far-side elements sweep with negative sign and the ring-sum cancels silently \u2014 the theorem fails, not the geometry; the repair is to split the generator into non-cutting pieces.' },
    { term: 'torus', def: 'the ring swept by a full circle of radius r centred R from the axis: V = 2\u03c0\u00b2Rr\u00b2, A = 4\u03c0\u00b2Rr, with \u0233 = R a design dimension.' },
    { term: 'centroidal path', def: 'the circumference 2\u03c0\u0233 the generating centroid travels in one revolution \u2014 the shared multiplier of both theorems, and a real distance a point on the body physically covers.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks502: Block[] = [
  { kind: 'formula', name: 'T1 — the surface theorem', latex: 'A = 2 \\pi \\bar{y} L', note: 'curve length times its centroid\u2019s path; hemisphere shell r = 120: 90477.868423 mm\u00b2 = 2\u03c0r\u00b2.' },
  { kind: 'formula', name: 'T2 — the volume theorem', latex: 'V = 2 \\pi \\bar{y} A', note: 'area times its centroid\u2019s path; the machine part: 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3.' },
  { kind: 'formula', name: 'the torus pair', latex: 'V = 2 \\pi^2 R r^2, \\quad A = 4 \\pi^2 R r', note: 'Pappus with \u0233 = R; at R = 120, r = 50: 5921762.639635 mm\u00b3 and 236870.505585 mm\u00b2.' },
  { kind: 'formula', name: 'the sphere pair', latex: 'V = \\tfrac{4}{3} \\pi r^3, \\quad A = 4 \\pi r^2', note: 're-derived from one semicircle: area centroid 4r/3\u03c0 for V, arc centroid 2r/\u03c0 for A; at r = 75: 1767145.867644 mm\u00b3, 70685.834706 mm\u00b2.' },
  { kind: 'formula', name: 'the cone special case', latex: 'V = \\tfrac{1}{3} \\pi r^2 h', note: 'T2 with the triangle\u2019s \u0233 = r/3; at r = 90, h = 120: 1017876.019763 mm\u00b3 on both routes.' },
  { kind: 'formula', name: 'the bowl and dome', latex: 'V = \\tfrac{2}{3} \\pi r^3 \\; (\\text{quarter-area}), \\quad A = 2 \\pi r^2 \\; (\\text{quarter-arc})', note: 'the touching-axis family; bowl r = 40: 134041.286553 mm\u00b3; dome r = 120: 90477.868423 mm\u00b2.' },
]

/* ================= QUIZ ================= */
const quizBlocks502: Block[] = [
  { kind: 'quiz', title: 'Check the theorems', items: [
    { q: 'A plane area A is revolved once about a non-cutting axis. The volume swept is \u2014',
      options: [
        'A\u00b7(2\u03c0)\u00b2, because the centroid travels a full circle\u2019s worth twice over',
        'A\u00b7L, the generating area times the length of its boundary curve',
        '2\u03c0\u00b7A\u00b2, the area squared times the revolution constant',
        'V = 2\u03c0\u0233A \u2014 the area times the circumference 2\u03c0\u0233 that its centroid travels',
      ], answer: 3,
      explain: 'T2 multiplies the generating AREA by its centroid\u2019s PATH 2\u03c0\u0233, exactly what the ring-sum dV = 2\u03c0y dA delivers after factoring out 2\u03c0. Option 0 squares the revolution, option 1 smuggles T1\u2019s curve length into a volume, and option 2 squares the area itself \u2014 none of them is the first moment \u0233A the proof produces, and all three disagree with the machine-part total 268606.171881 mm\u00b3 the register checks.' },
    { q: 'The register torus (circle r = 50, axis R = 120 from its centre): the volume by T2 is \u2014',
      options: [
        '2\u03c0\u00b750\u00b77853.981634 = 616850.275068 mm\u00b3 (using r as the centroid distance)',
        '2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3',
        '4\u03c0\u00b2\u00b7120\u00b750 = 236870.505585 (that formula, with these units)',
        '\u03c0\u00b750\u00b2\u00b7120 = 942477.796077 mm\u00b3 (a plain cylinder of the same radius and length)',
      ], answer: 1,
      explain: 'For a full-circle generator the centroid is the circle\u2019s own centre, so \u0233 = R = 120 exactly \u2014 option 0 feeds the circle\u2019s radius instead of the axis distance and undercounts by the factor R/r = 2.4. Option 2 is T1\u2019s SURFACE answer wearing volume units, and option 3 prices a cylinder, ignoring that the disc is swept at radius 120, not stacked at radius 50; the cross-check 2\u03c0\u00b2Rr\u00b2 confirms 5921762.639635.' },
    { q: 'The axis of revolution passes THROUGH the interior of the generating area. What is true?',
      options: [
        'The one-line theorems fail \u2014 split the generator into non-cutting pieces and price each; the revolved solid itself still exists',
        'The theorems apply unchanged with \u0233 = 0, since the axis passes through the area',
        'The theorems apply with \u0233 replaced by the area\u2019s maximum distance from the axis',
        'The volume is undefined \u2014 a cut generator cannot sweep any solid at all',
      ], answer: 0,
      explain: 'The ring-sum prices every element at 2\u03c0y dA with the SIGN of y, so far-side elements sweep negative rings and the one-multiplication answer silently cancels positive against negative \u2014 the theorem fails, not the geometry. Option 1 would claim zero volume for the sphere itself, option 2 invents a law the proof never licensed, and option 3 is simply false: the solid is perfectly well defined, only the shortcut dies, and the split-and-sum repair recovers it.' },
    { q: 'The register cone: right triangle, axis-leg 120, radius-leg 90, revolved about its axis-leg. The centroid distance T2 needs is \u2014',
      options: [
        'h/3 = 40 mm from the axis (the axis-leg divided by three)',
        'r/2 = 45 mm from the axis (the rectangle rule)',
        'r/3 = 30 mm from the axis \u2014 and V = 2\u03c0\u00b730\u00b75400 = 1017876.019763 mm\u00b3 matches (1/3)\u03c0\u00b790\u00b2\u00b7120 exactly',
        'the hypotenuse\u2019s midpoint, 90/\u221a2 = 63.639610 mm from the axis',
      ], answer: 2,
      explain: 'A right triangle\u2019s centroid sits r/3 along each leg from the corner, so the radial distance from the axis is 30 mm. Option 0 confuses the radial measure with the height measure (40 mm is how far up, not how far out), option 1 borrows the rectangle rule that belongs to the barrel\u2019s generator, and option 3 is a invented point \u2014 no hypotenuse-midpoint rule exists; only \u0233 = 30 makes Pappus reproduce the classic cone formula digit for digit.' },
    { q: 'The semicircle of radius 75 is revolved about its diameter. Which pairing re-derives the sphere\u2019s classic formulas?',
      options: [
        'both V and A from the AREA centroid 4r/3\u03c0 = 31.830989',
        'both V and A from the ARC centroid 2r/\u03c0 = 47.746483',
        'V from the AREA centroid 4r/3\u03c0 = 31.830989, A from the ARC centroid 2r/\u03c0 = 47.746483',
        'V from the ARC centroid and A from the AREA centroid, the reverse pairing',
      ], answer: 2,
      explain: 'T2 consumes the generating AREA\u2019s centroid and T1 consumes the generating ARC\u2019s centroid \u2014 two different points of the same semicircle. The reverse pairing of option 3 gives 2\u03c0\u00b747.746483\u00b78835.729338 = 2650718.801466 mm\u00b3 and 2\u03c0\u00b731.830989\u00b7235.619449 = 47123.889804 mm\u00b2, matching neither (4/3)\u03c0r\u00b3 = 1767145.867644 nor 4\u03c0r\u00b2 = 70685.834706; options 0 and 1 reuse one centroid for both theorems and fail the same way on one of the two formulas.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks502: Block[] = [
  { kind: 'exercises', title: 'Work the theorems', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the O-ring torus: a circle of radius r = 25 revolved about an axis R = 90 from its centre. The volume and the surface?', solution: [
        'Sol. The ring generator makes both answers one multiplication.',
        'Now, the generating circle: A_gen = \u03c0\u00b725\u00b2 = 1963.495408 mm\u00b2 and L_gen = 2\u03c0\u00b725 = 157.079633 mm.',
        'Then, the centroid distance: the circle\u2019s centroid is its centre, so \u0233 = R = 90 — and the nearest approach 90 \u2212 25 = 65 mm > 0 clears the no-cutting law.',
        'So, V = 2\u03c0\u00b7\u0233\u00b7A_gen = 2\u03c0\u00b790\u00b71963.495408 = 1110330.495123 mm\u00b3.',
        'And A = 2\u03c0\u00b7\u0233\u00b7L_gen = 2\u03c0\u00b790\u00b7157.079633 = 88826.439610 mm\u00b2.',
        'Hence, V = 1110330.495123 mm\u00b3, A = 88826.439610 mm\u00b2 (the closed forms 2\u03c0\u00b2Rr\u00b2 and 4\u03c0\u00b2Rr agree digit for digit).',
      ], answer: 'V = 1110330.495123 mm\u00b3; A = 88826.439610 mm\u00b2' },
      { q: 'Ex2 — the cone: a right triangle with axis-leg h = 100 and radius-leg r = 60 is revolved about its axis-leg. The volume by Pappus, and the classic check?', solution: [
        'Sol. One triangle, one centroid row, one multiplication.',
        'Now, A = 100\u00d760/2 = 3000 mm\u00b2, and the triangle\u2019s centroid rides r/3 = 20 mm from the axis.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b720\u00b73000 = 376991.118431 mm\u00b3.',
        'So, the classic check: (1/3)\u03c0r\u00b2h = (1/3)\u03c0\u00b760\u00b2\u00b7100 = 376991.118431 mm\u00b3 \u2713.',
        'Hence, V = 376991.118431 mm\u00b3 \u2014 Pappus and the classic formula are the same identity with \u0233 = r/3 substituted.',
      ], answer: 'V = 376991.118431 mm\u00b3 (= (1/3)\u03c0\u00b760\u00b2\u00b7100)' },
      { q: 'Ex3 — the flywheel web: a rectangle 50 mm radial by 12 mm axial, its centroid 140 mm from the axis, revolved once. The volume?', solution: [
        'Sol. A rectangle generator prices like any area: measure times centroid path.',
        'Now, A = 50\u00d712 = 600 mm\u00b2 and \u0233 = 140 mm.',
        'Then, V = 2\u03c0\u00b7140\u00b7600 = 527787.565803 mm\u00b3.',
        'Check it as a plain ring: \u03c0(165\u00b2 \u2212 115\u00b2)\u00b712 = \u03c0\u00b714000\u00b712 = 527787.565803 mm\u00b3 \u2713.',
        'Hence, V = 527787.565803 mm\u00b3 \u2014 and the ring check is the answer to \u201cwhy must the rectangle not straddle the axis.\u201d',
      ], answer: 'V = 527787.565803 mm\u00b3' },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the bowl: a quarter-circle area of radius r = 60, corner on the axis, revolved about its flat edge. The capacity?', solution: [
        'Sol. The touching-axis family, priced from the quarter-disc\u2019s centroid row.',
        'Now, A = \u03c0r\u00b2/4 = \u03c0\u00b760\u00b2/4 = 2827.433388 mm\u00b2, and its centroid rides 4r/3\u03c0 = 25.464791 mm from the axis \u2014 the same centroid row section 5.1 pinned for the r = 60 semicircle.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b725.464791\u00b72827.433388 = 452389.342117 mm\u00b3.',
        'So, the closed form: 2\u03c0r\u00b3/3 = 2\u03c0\u00b760\u00b3/3 = 452389.342117 mm\u00b3 \u2713.',
        'Hence, V = 452389.342117 mm\u00b3 \u2014 the bowl formula IS Pappus with \u0233 = 4r/3\u03c0 substituted.',
      ], answer: 'V = 452389.342117 mm\u00b3 (= 2\u03c0\u00b760\u00b3/3)' },
      { q: 'Ex5 — the ball bearing\u2019s surface: the semicircular ARC of radius r = 45 revolved about its diameter. The surface area?', solution: [
        'Sol. T1 with the arc\u2019s own centroid \u2014 not the area\u2019s.',
        'Now, the generating arc: L = \u03c0r = \u03c0\u00b745 = 141.371669 mm, centroid at 2r/\u03c0 = 28.647890 mm from the diameter.',
        'Then, A = 2\u03c0\u00b7\u0233\u00b7L = 2\u03c0\u00b728.647890\u00b7141.371669 = 25446.900494 mm\u00b2.',
        'So, the classic check: 4\u03c0r\u00b2 = 4\u03c0\u00b745\u00b2 = 25446.900494 mm\u00b2 \u2713.',
        'Hence, A = 25446.900494 mm\u00b2 \u2014 the full sphere\u2019s skin from one arc and one table row.',
      ], answer: 'A = 25446.900494 mm\u00b2 (= 4\u03c0\u00b745\u00b2)' },
      { q: 'Ex6 — the register torus\u2019s skin: circle r = 50, axis R = 120. The surface area by T1, and the volume it would take to fill the ring?', solution: [
        'Sol. Both theorems at one centroid distance each.',
        'Now, T1: L_gen = 2\u03c0\u00b750 = 314.159265 mm with \u0233 = R = 120 gives A = 2\u03c0\u00b7120\u00b7314.159265 = 236870.505585 mm\u00b2.',
        'Then, T2: A_gen = \u03c0\u00b750\u00b2 = 7853.981634 mm\u00b2 with the same \u0233 gives V = 2\u03c0\u00b7120\u00b77853.981634 = 5921762.639635 mm\u00b3.',
        'So, the cross-checks: 4\u03c0\u00b2Rr = 236870.505585 mm\u00b2 and 2\u03c0\u00b2Rr\u00b2 = 5921762.639635 mm\u00b3 \u2713 \u2713.',
        'Hence, A = 236870.505585 mm\u00b2, V = 5921762.639635 mm\u00b3 \u2014 the same \u0233 = R serves both theorems because the generator is a full circle.',
      ], answer: 'A = 236870.505585 mm\u00b2; V = 5921762.639635 mm\u00b3' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the flywheel rim: a right triangle with radial leg 25 and axial leg 80, its corner on the axis, revolved about that axis. The rim\u2019s volume?', solution: [
        'Sol. The triangle\u2019s centroid row does all the work.',
        'Now, A = 80\u00d725/2 = 1000 mm\u00b2, and the centroid rides 25/3 = 8.333333 mm from the corner axis.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b78.333333\u00b71000 = 52359.877560 mm\u00b3.',
        'So, the classic check: (1/3)\u03c0\u00b725\u00b2\u00b780 = 52359.877560 mm\u00b3 \u2713.',
        'Hence, V = 52359.877560 mm\u00b3 \u2014 one triangle generates the whole ring of rim metal.',
        'See the generation below: the filled triangle and its dashed twin are the two lobes of the swept ring.',
      ], answer: 'V = 52359.877560 mm\u00b3',
        figures: [{ caption: 'the E7 rim generation, true to scale (radial 25, axial 80, 1.6 px/mm): \u0233 = 25/3 = 8.333333, V = 52359.877560 mm\u00b3', svg: mech5BExRim() }] },
      { q: 'Ex8 — the machine part at scale: cylinder r = 40, h = 60 with a cone nozzle r = 40, h = 30 below. The volume by Pappus per part?', solution: [
        'Sol. Split at the shoulder, price each primitive, sum.',
        'Now, the barrel: rectangle A = 60\u00d740 = 2400 mm\u00b2, \u0233 = r/2 = 20 mm \u21d2 V = 2\u03c0\u00b720\u00b72400 = 301592.894745 mm\u00b3.',
        'Then, the nozzle: triangle A = 30\u00d740/2 = 600 mm\u00b2, \u0233 = r/3 = 13.333333 mm \u21d2 V = 2\u03c0\u00b713.333333\u00b7600 = 50265.482457 mm\u00b3.',
        'So, the total: 301592.894745 + 50265.482457 = 351858.377202 mm\u00b3.',
        'Check: \u03c0\u00b740\u00b2\u00b760 + (1/3)\u03c0\u00b740\u00b2\u00b730 = 351858.377202 mm\u00b3 \u2713.',
        'Hence, V = 351858.377202 mm\u00b3 \u2014 Pappus per part is the classic formula per part, summed.',
      ], answer: 'V = 351858.377202 mm\u00b3 (301592.894745 + 50265.482457)' },
      { q: 'Ex9 — the ball: the semicircle AREA of radius r = 90 revolved about its diameter. The volume?', solution: [
        'Sol. T2 with the AREA centroid row \u2014 the volume half of the sphere pair.',
        'Now, A = \u03c0r\u00b2/2 = \u03c0\u00b790\u00b2/2 = 12723.450247 mm\u00b2, centroid at 4r/3\u03c0 = 38.197186 mm from the diameter.',
        'Then, V = 2\u03c0\u00b7\u0233\u00b7A = 2\u03c0\u00b738.197186\u00b712723.450247 = 3053628.059289 mm\u00b3.',
        'So, the classic check: (4/3)\u03c0r\u00b3 = (4/3)\u03c0\u00b790\u00b3 = 3053628.059289 mm\u00b3 \u2713.',
        'Hence, V = 3053628.059289 mm\u00b3 \u2014 and note the arc centroid 2r/\u03c0 = 57.295780 would have been the WRONG feed here.',
      ], answer: 'V = 3053628.059289 mm\u00b3 (= (4/3)\u03c0\u00b790\u00b3)' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex10 — the dished tank head: a quarter-circle of radius r = 75, corner on the tank axis. Price BOTH the head\u2019s skin (the quarter-arc swept) and the head\u2019s capacity (the quarter-area swept).', solution: [
        'Sol. The touching-axis family, both theorems on one quarter-circle.',
        'Now, the skin: L = \u03c0r/2 = \u03c0\u00b775/2 = 117.809725 mm, arc centroid at 2r/\u03c0 = 47.746483 mm \u21d2 A = 2\u03c0\u00b747.746483\u00b7117.809725 = 35342.917353 mm\u00b2 = 2\u03c0r\u00b2 \u2713.',
        'Then, the capacity: A_gen = \u03c0r\u00b2/4 = 4417.864669 mm\u00b2, area centroid at 4r/3\u03c0 = 31.830989 mm \u21d2 V = 2\u03c0\u00b731.830989\u00b74417.864669 = 883572.933822 mm\u00b3.',
        'So, the sanity check: the head is half a sphere of the same radius, and half of 1767145.867644 = 883572.933822 \u2713.',
        'Hence, skin 35342.917353 mm\u00b2, capacity 883572.933822 mm\u00b3 \u2014 one quarter-circle, one centroid table, two theorems.',
      ], answer: 'A = 35342.917353 mm\u00b2 (2\u03c0r\u00b2); V = 883572.933822 mm\u00b3 (2\u03c0r\u00b3/3)' },
      { q: 'Ex11 — the cone-nozzle tank: a cylindrical shell r = 50, h = 100 over a conical bottom r = 50, h = 40. The tank\u2019s working volume by Pappus per part?', solution: [
        'Sol. Shell and cone bottom, each with its own centroid.',
        'Now, the shell: rectangle A = 100\u00d750 = 5000 mm\u00b2, \u0233 = r/2 = 25 mm \u21d2 V = 2\u03c0\u00b725\u00b75000 = 785398.163397 mm\u00b3.',
        'Then, the cone: triangle A = 40\u00d750/2 = 1000 mm\u00b2, \u0233 = r/3 = 16.666667 mm \u21d2 V = 2\u03c0\u00b716.666667\u00b71000 = 104719.755120 mm\u00b3.',
        'So, the tank: 785398.163397 + 104719.755120 = 890117.918517 mm\u00b3.',
        'Check: \u03c0\u00b750\u00b2\u00b7100 + (1/3)\u03c0\u00b750\u00b2\u00b740 = 890117.918517 mm\u00b3 \u2713.',
        'Hence, V = 890117.918517 mm\u00b3 \u2014 the split line at the shoulder keeps every generator on one side of the axis.',
        'See the split below: the shoulder line separates the two Pappus jobs.',
      ], answer: 'V = 890117.918517 mm\u00b3 (785398.163397 + 104719.755120)',
        figures: [{ caption: 'the E11 tank split, true to scale (r = 50, shell h = 100, cone h = 40, 1.5 px/mm): 785398.163397 + 104719.755120 = 890117.918517 mm\u00b3', svg: mech5BExTank() }] },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex12 — the fat torus: circle r = 30, axis R = 100. Both theorems, and the exact ratio V/A \u2014 what does the ratio depend on?', solution: [
        'Sol. Both theorems, then read the ratio algebraically.',
        'Now, A_gen = \u03c0\u00b730\u00b2 = 2827.433388 mm\u00b2 and L_gen = 2\u03c0\u00b730 = 188.495559 mm, both at \u0233 = R = 100 (nearest approach 70 mm > 0 \u2713).',
        'Then, V = 2\u03c0\u00b7100\u00b72827.433388 = 1776528.792196 mm\u00b3 and A = 2\u03c0\u00b7100\u00b7188.495559 = 118435.252813 mm\u00b2.',
        'So, the ratio: V/A = (2\u03c0\u0233A_gen)/(2\u03c0\u0233L_gen) = A_gen/L_gen = \u03c0r\u00b2/2\u03c0r = r/2 = 15 exactly \u2014 the centroid distance cancels.',
        'Hence, V = 1776528.792196 mm\u00b3, A = 118435.252813 mm\u00b2, V/A = r/2 = 15 \u2014 for ANY torus the ratio is r/2, a pure generator property.',
      ], answer: 'V = 1776528.792196 mm\u00b3; A = 118435.252813 mm\u00b2; V/A = r/2 = 15' },
      { q: 'Ex13 — the capsule tank: cylinder r = 20, L = 100 with TWO hemispherical ends of r = 20. The volume by Pappus, and the classic check?', solution: [
        'Sol. Three generators: one rectangle, two quarter-area bowls.',
        'Now, the shell: A = 100\u00d720 = 2000 mm\u00b2, \u0233 = r/2 = 10 mm \u21d2 V = 2\u03c0\u00b710\u00b72000 = 125663.706144 mm\u00b3.',
        'Then, each end: quarter-area A = \u03c0\u00b720\u00b2/4 = 314.159265 mm\u00b2, \u0233 = 4r/3\u03c0 = 8.488264 mm \u21d2 V = 2\u03c0r\u00b3/3 = 2\u03c0\u00b720\u00b3/3 = 16755.160819 mm\u00b3.',
        'So, both ends: 2\u00d716755.160819 = 33510.321638 mm\u00b3, and the capsule: 125663.706144 + 33510.321638 = 159174.027782 mm\u00b3.',
        'Check: \u03c0\u00b720\u00b2\u00b7100 + (4/3)\u03c0\u00b720\u00b3 = 125663.706144 + 33510.321638 = 159174.027782 mm\u00b3 \u2713.',
        'Hence, V = 159174.027782 mm\u00b3 \u2014 the pressure-vessel classic, priced with no integral in sight.',
      ], answer: 'V = 159174.027782 mm\u00b3 (125663.706144 + 33510.321638)' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex14 — the seal design: a polymer O-ring with R = 60, r = 12 (a fat torus, aspect ratio R/r = 5). Compute V and A, verify the exact ratio V/A = r/2 = 6, and state the design law the ratio expresses.', solution: [
        'Sol. The torus pair, then the law the pair encodes.',
        'Now, A_gen = \u03c0\u00b712\u00b2 = 452.389342 mm\u00b2 and L_gen = 2\u03c0\u00b712 = 75.398224 mm, both at \u0233 = R = 60 (nearest approach 48 mm > 0 \u2713).',
        'Then, V = 2\u03c0\u00b760\u00b7452.389342 = 170546.764051 mm\u00b3 and A = 2\u03c0\u00b760\u00b775.398224 = 28424.460675 mm\u00b2.',
        'Check the closed forms: 2\u03c0\u00b2Rr\u00b2 = 2\u03c0\u00b2\u00b760\u00b7144 = 170546.764051 mm\u00b3 and 4\u03c0\u00b2Rr = 4\u03c0\u00b2\u00b760\u00b712 = 28424.460675 mm\u00b2 \u2713 \u2713.',
        'So, the ratio: V/A = 170546.764051/28424.460675 = 6.000000 = r/2 exactly \u2014 because V/A = A_gen/L_gen = \u03c0r\u00b2/(2\u03c0r) for every torus, independent of R.',
        'Hence, V = 170546.764051 mm\u00b3, A = 28424.460675 mm\u00b2, and the design law: a torus\u2019s volume-to-skin ratio is r/2 \u2014 the cross-section alone sets how much seal volume rides per unit of groove surface, which is why fatter O-rings, not longer ones, buy compression volume.',
      ], answer: 'V = 170546.764051 mm\u00b3; A = 28424.460675 mm\u00b2; V/A = r/2 = 6 exactly, independent of R' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonMech502: Lesson = {
  id: 'mech-pappus-guldinus-theorems',
  number: '5.2',
  title: 'Theorems of Pappus-Guldinus',
  concepts: [
    'surface of revolution',
    'body of revolution',
    'theorem of Pappus (volume)',
    'theorem of Pappus (surface)',
    'centroid distance',
    'torus',
    'generation axis',
  ],
  objectives: [
    'State both theorems with their honest restriction: A = 2\u03c0\u0233L for the curve swept (T1), V = 2\u03c0\u0233A for the area swept (T2), \u0233 always the generating centroid\u2019s distance from the AXIS OF REVOLUTION, and the no-cutting law with its touching exception',
    'Run the torus at one multiplication each: A_gen = 7853.981634 mm\u00b2, L_gen = 314.159265 mm at \u0233 = R = 120 give V = 5921762.639635 mm\u00b3 and A = 236870.505585 mm\u00b2, cross-checked against 2\u03c0\u00b2Rr\u00b2 and 4\u03c0\u00b2Rr',
    'Watch Pappus re-derive the classics: the cone\u2019s (1/3)\u03c0r\u00b2h = 1017876.019763 mm\u00b3 from \u0233 = r/3, the sphere\u2019s (4/3)\u03c0r\u00b3 = 1767145.867644 mm\u00b3 from 4r/3\u03c0 = 31.830989 and 4\u03c0r\u00b2 = 70685.834706 mm\u00b2 from 2r/\u03c0 = 47.746483',
    'Price the touching-axis family: the bowl 2\u03c0r\u00b3/3 = 134041.286553 mm\u00b3 at r = 40 and the hemisphere shell 2\u03c0r\u00b2 = 90477.868423 mm\u00b2 at r = 120',
    'Split composites and sum: the machine part 226194.671058 + 42411.500823 = 268606.171881 mm\u00b3, each primitive with its own table centroid (r/2 for the rectangle, r/3 for the triangle)',
    'Judge the theorem\u2019s edge: why an axis that cuts the generator kills the shortcut but not the geometry, why V/A = r/2 for every torus, and when the centroid table beats integration',
  ],
  prerequisites: ['mech-centroids-by-composite-parts'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks502,
    ...sec1Blocks502,
    ...sec2Blocks502,
    ...sec3Blocks502,
    ...sec4Blocks502,
    ...sec5Blocks502,
    ...sec6Blocks502,
    ...termsBlocks502,
    ...formulaBlocks502,
    ...quizBlocks502,
    ...exerciseBlocks502,
  ],
}

/* ================================================================== */
/* lesson 5.3 — from docs/research/mech-ch05-wip/part-mech503.ts        */
/* (the part's c53 palette + f53 font + mech5C helpers ride its own  */
/*  names — value-identical DLD slate, disjoint stems, no surgery)      */
/* ================================================================== */
/* part-mech503 — seat 5.3 'Moments of Inertia and the Parallel-Axis Theorem'
 * (ENG RUN 9, orchestrator-written per the pointer's launch law after the wave
 * seat died empty — the mech402/404 detector pattern). Every number rides the
 * 167 GREEN pins of scripts/pin_check_mech5.py; 6-dp strings copied verbatim.
 * Staged saves: helpers + figures + opening first, then sec1-sec7 prose, then
 * terms + formula + quiz + exercises + the lesson export. */

/* DLD slate palette — the ONLY hexes allowed in this file */
const c53 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f53 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---------- the 53-stem SVG helper family (no 5A/5B collisions) ---------- */
const mech5CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech5CTxt = (x: number, y: number, s: string, size = 13, color = c53.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f53}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech5CLine = (x1: number, y1: number, x2: number, y2: number, color = c53.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5CRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5CCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5CPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5CDot = (x: number, y: number, color = c53.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech5CArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c53.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech5CArrow = (x1: number, y1: number, x2: number, y2: number, color = c53.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech5CDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c53.mid, size = 10.5, side: 'right' | 'left' = 'right', dy = 0): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech5CTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : side === 'left'
      ? mech5CTxt(x1 - 8, (y1 + y2) / 2 + 4 + dy, label, size, color, 'end')
      : mech5CTxt(x1 + 8, (y1 + y2) / 2 + 4 + dy, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour on the ring (r = 11 >= 10.5) */
const mech5CBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c53.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f53}" font-size="11.5" fill="${c53.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* chip label: computed pill width, text never smaller than 10.5 (P17 floor 9.5) */
const mech5CPill = (x: number, y: number, s: string, ring: string, ink = c53.ink, fill = c53.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f53}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
/* hatching strip between two x bounds (the integration strip marker) */
const mech5CHatch = (x1: number, y1: number, x2: number, y2: number, color = c53.mid, n = 6): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 8).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.3"/>`)
  }
  return out.join('')
}

/* ==== STAGE 1 FIGURES ==== */

/* F1 — the rectangle integration strip: 120 × 180, strip dA = b·dy at height y */
const mech5CF1 = (): string => {
  const b: string[] = []
  /* scale 1.2 px/mm; rect x 180..324 (120 mm), y 100..316 (180 mm) */
  b.push(mech5CRect(180, 100, 144, 216, c53.panel, c53.ink, 2))
  /* the integration strip at y = 220 (mm-height 80 above the base): 14 px tall */
  b.push(mech5CRect(180, 208, 144, 14, c53.white, c53.teal, 1.6))
  b.push(mech5CHatch(184, 209, 320, 209, c53.teal, 9))
  b.push(mech5CTxt(252, 236, 'dA = b·dy', 11.5, c53.tealInk))
  /* the lever arm y from the base axis */
  b.push(mech5CLine(120, 316, 400, 316, c53.ink, 2.5))
  b.push(mech5CArrow(140, 316, 140, 215, c53.amber))
  b.push(mech5CTxt(148, 268, 'y', 13, c53.amber, 'start', '700'))
  b.push(mech5CDot(140, 316, c53.ink, 3))
  b.push(mech5CBadge(252, 132, '1', c53.amber))
  b.push(mech5CPill(150, 70, 'every strip votes y²', c53.amber))
  b.push(mech5CDim(324, 84, 468, 84, 'b = 120 mm'))
  b.push(mech5CDim(488, 100, 488, 316, 'h = 180 mm'))
  b.push(mech5CTxt(370, 360, 'Ix = ∫ y² dA — the strip at height y contributes y²·b·dy; integrate y from 0 to h', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 396, 'A rectangle 120 by 180 millimetres sliced into horizontal strips: the strip at height y carries area b times dy and contributes y squared times b times dy to the second moment of area about the base', b.join(''))
}

/* F2 — the PA bridge: base axis and centroidal axis, d = 90, the identity I = Ī + A·d² */
const mech5CF2 = (): string => {
  const b: string[] = []
  /* scale 1.2 px/mm; rect x 180..324, y 100..316; base axis at 316, centroidal at 208 */
  b.push(mech5CRect(180, 100, 144, 216, c53.panel, c53.ink, 2))
  b.push(mech5CLine(120, 316, 420, 316, c53.ink, 2.5))
  b.push(mech5CTxt(430, 320, 'x (base)', 12, c53.ink, 'start', '700'))
  b.push(mech5CLine(120, 208, 420, 208, c53.teal, 2.5, '8 5'))
  b.push(mech5CTxt(430, 212, 'x̄ (centroid)', 12, c53.tealInk, 'start', '700'))
  b.push(mech5CDot(252, 208, c53.teal, 5))
  b.push(mech5CArrow(200, 316, 200, 212, c53.amber))
  b.push(mech5CArrow(200, 208, 200, 312, c53.amber))
  b.push(mech5CPill(96, 264, 'd = 90 mm', c53.amber, c53.tealInk))
  b.push(mech5CBadge(360, 150, '1', c53.amber))
  b.push(mech5CPill(380, 154, 'Ī from the centroidal axis', c53.amber))
  b.push(mech5CBadge(360, 268, '2', c53.teal))
  b.push(mech5CPill(380, 272, '+ A·d² = the whole shift', c53.teal))
  b.push(mech5CTxt(370, 356, 'Ix = Īx + A·d² — every area element carries the SAME offset d, so the shift is the whole area times d², once and for all', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 392, 'The parallel-axis bridge for the 120 by 180 rectangle: the centroidal axis sits 90 millimetres above the base axis, and the second moment about the base equals the centroidal value plus area times 90 squared', b.join(''))
}

/* F3 — the T-section part-sum anatomy: both rows' Ic + shift, Ix_base = 254,930,000 */
const mech5CF3 = (): string => {
  const b: string[] = []
  /* scale 1.6 px/mm; origin bottom-centre (370, 380): web 30×170, flange 200×30 */
  b.push(mech5CRect(346, 108, 48, 272, c53.panel, c53.ink, 2))
  b.push(mech5CRect(210, 60, 320, 48, c53.panel, c53.ink, 2))
  b.push(mech5CBadge(370, 84, '1', c53.amber))
  b.push(mech5CPill(396, 126, 'flange: 450,000 + 12,666,179.693207', c53.amber))
  b.push(mech5CBadge(370, 244, '2', c53.amber))
  b.push(mech5CPill(398, 250, 'web: 12,282,500 + 14,901,387.874361', c53.amber))
  /* the centroidal axis at 380 − 139.054054×1.6 = 157.5 */
  b.push(mech5CLine(150, 157.5, 330, 157.5, c53.teal, 2, '7 5'))
  b.push(mech5CDot(370, 157.5, c53.teal, 5))
  b.push(mech5CPill(64, 136, 'ȳ = 139.054054 mm', c53.teal, c53.tealInk))
  /* the base axis */
  b.push(mech5CLine(150, 380, 330, 380, c53.ink, 2.5))
  b.push(mech5CTxt(120, 384, 'base', 11.5, c53.ink, 'middle', '700'))
  b.push(mech5CDim(210, 44, 530, 44, '200 mm'))
  b.push(mech5CDim(556, 60, 556, 108, '30 mm'))
  b.push(mech5CDim(322, 108, 322, 380, '170 mm', c53.mid, 10.5, 'left'))
  b.push(mech5CTxt(370, 418, 'row sums about the base: 205,800,000 + 49,130,000 = 254,930,000 mm⁴ — exact, no rounding anywhere', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 440, 'The chapter T-section with each part inertia row annotated: the flange row 450000 plus 12666179.693207 and the web row 12282500 plus 14901387.874361, summing about the base to 254930000 mm to the fourth', b.join(''))
}

/* F4 — the circle and the polar moment: r = 70, Ix = Iy = πr⁴/4, J = πr⁴/2 */
const mech5CF4 = (): string => {
  const b: string[] = []
  /* scale 1.7 px/mm; centre (370, 205), r = 119 */
  b.push(mech5CCirc(370, 205, 119, c53.panel, c53.ink, 2))
  b.push(mech5CLine(180, 205, 560, 205, c53.ink, 2))
  b.push(mech5CTxt(572, 209, 'x', 12.5, c53.ink, 'start', '700'))
  b.push(mech5CLine(370, 30, 370, 380, c53.ink, 2))
  b.push(mech5CTxt(370, 22, 'y', 12.5, c53.ink, 'middle', '700'))
  b.push(mech5CDot(370, 205, c53.teal, 5))
  b.push(mech5CBadge(452, 130, '1', c53.amber))
  b.push(mech5CPill(472, 134, 'Ix = Iy = πr⁴/4', c53.amber))
  b.push(mech5CBadge(452, 282, '2', c53.teal))
  b.push(mech5CPill(472, 286, 'J = Ix + Iy = πr⁴/2', c53.teal))
  b.push(mech5CDim(370, 205, 489, 205, 'r = 70 mm', c53.mid))
  /* the semicircle inset: about its diameter */
  b.push(mech5CArc(220, 330, 62, Math.PI, 2 * Math.PI, c53.ink, 2))
  b.push(mech5CLine(158, 330, 282, 330, c53.ink, 2.5))
  b.push(mech5CPill(100, 300, 'semi: πr⁴/8', c53.orange, c53.tealInk))
  b.push(mech5CTxt(370, 410, 'by the mirror law every diameter is a centroidal axis of equal standing: Ix = Iy', 11.5, c53.ink, 'middle', '600'))
  b.push(mech5CTxt(370, 426, 'and the polar moment J sums them — J = π·70⁴/2 = 37,714,819.806345 mm⁴', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 436, 'A circle of radius 70 millimetres: by symmetry the second moment is the same about every diameter, Ix equals Iy equals pi r to the fourth over 4, and the polar moment J equals their sum, pi r to the fourth over 2; inset shows the semicircle about its diameter at pi r to the fourth over 8', b.join(''))
}

/* F5 — the quarter-circle shift: r = 90 about the edge, then PA to the centroidal axis */
const mech5CF5 = (): string => {
  const b: string[] = []
  /* scale 1.8 px/mm; corner at (240, 356); arc r = 162 */
  b.push(mech5CPoly([[240, 356], [402, 356]], c53.white, ''))
  b.push(mech5CArc(240, 356, 162, 0, Math.PI / 2, c53.ink, 2))
  b.push(mech5CPoly([[240, 356], [240, 194]], c53.white, ''))
  b.push(`<path d="M 240 356 L 402 356 A 162 162 0 0 0 240 194 Z" fill="${c53.panel}" stroke="none"/>`)
  b.push(mech5CArc(240, 356, 162, 0, Math.PI / 2, c53.ink, 2))
  b.push(mech5CLine(180, 356, 470, 356, c53.ink, 2.5))
  b.push(mech5CTxt(482, 360, 'x (edge)', 12, c53.ink, 'start', '700'))
  b.push(mech5CLine(240, 380, 240, 150, c53.ink, 2.5))
  b.push(mech5CTxt(240, 140, 'y (edge)', 12, c53.ink, 'middle', '700'))
  /* the centroid at (4r/3π, 4r/3π) = (38.197186, 38.197186) mm → px (240+68.75, 356−68.75) */
  b.push(mech5CDot(308.8, 287.2, c53.teal, 5))
  b.push(mech5CArrow(308.8, 356, 308.8, 292, c53.amber))
  b.push(mech5CPill(100, 322, 'x̄ = 4r/3π = 38.197186 mm', c53.amber, c53.tealInk))
  b.push(mech5CBadge(360, 230, '1', c53.amber))
  b.push(mech5CPill(380, 234, 'edge: πr⁴/16 = 12,882,493.375127', c53.amber))
  b.push(mech5CBadge(360, 262, '2', c53.teal))
  b.push(mech5CPill(380, 266, 'shift A·x̄² = 9,281,916.281119', c53.teal))
  b.push(mech5CBadge(360, 294, '3', c53.orange))
  b.push(mech5CPill(394, 298, 'centroidal = 3,600,577.094007', c53.orange))
  b.push(mech5CTxt(370, 412, 'the edge-axis value splits into the centroidal part-sum plus the whole shift: subtract A·x̄² and 3,600,577.094007 mm⁴ remains', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 436, 'A quarter circle of radius 90 millimetres sitting in the corner of two edge axes: its edge-axis second moment pi r to the fourth over 16 minus the shift term area times x-bar squared leaves the centroidal value 3600577.094007 mm to the fourth', b.join(''))
}

/* F6 — the hollow box subtraction: 160×120 outer − 120×80 inner = 17,920,000 */
const mech5CF6 = (): string => {
  const b: string[] = []
  /* scale 1.6 px/mm; outer 256×192 centred at (370, 218): x 242..498, y 122..314 */
  b.push(mech5CRect(242, 122, 256, 192, c53.panel, c53.ink, 2))
  /* inner 192×128: x 274..466, y 154..282 */
  b.push(mech5CRect(274, 154, 192, 128, c53.white, c53.red, 2, 0))
  b.push(mech5CLine(240, 218, 520, 218, c53.teal, 2, '7 5'))
  b.push(mech5CTxt(528, 240, 'x̄', 12.5, c53.tealInk, 'start', '700'))
  b.push(mech5CDot(370, 218, c53.teal, 5))
  b.push(mech5CBadge(260, 142, '1', c53.amber))
  b.push(mech5CPill(280, 146, 'outer: 160·120³/12 = 23,040,000', c53.amber))
  b.push(mech5CBadge(288, 270, '2', c53.red))
  b.push(mech5CPill(308, 274, 'inner: 120·80³/12 = 5,120,000', c53.red))
  b.push(mech5CBadge(452, 218, '3', c53.teal))
  b.push(mech5CPill(500, 322, '= 17,920,000', c53.teal))
  b.push(mech5CDim(242, 100, 498, 100, '160 mm'))
  b.push(mech5CDim(520, 122, 520, 314, '120 mm'))
  b.push(mech5CDim(274, 306, 466, 306, '120 mm'))
  b.push(mech5CDim(196, 154, 196, 282, '80 mm'))
  b.push(mech5CTxt(370, 346, 'the subtraction law: same centroidal axes, so the hole row leaves WHOLE — subtract its full bh³/12, no shift terms anywhere', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 382, 'A hollow rectangular box: the outer 160 by 120 rectangle minus the inner 120 by 80 rectangle about their shared centroidal axes, 23040000 minus 5120000 equals 17920000 mm to the fourth, no shift terms because the axes coincide', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks503: Block[] = [
  { kind: 'para', text: 'The centroid told you WHERE an area balances; the second moment of area tells you how stubbornly that area refuses to bend or twist about an axis. The definition is one integral — slice the shape into strips, weight every strip by the SQUARE of its distance from the axis, and sum: $I_x = \\int y^2\\,dA$, units of mm⁴. Squaring is what makes the register brutal on far-away area: a patch twice as far from the axis votes four times as hard, which is exactly the weighting a bending beam needs, because the fibres farthest from the neutral axis carry the stress. Every beam section property, every column buckling load and every rotating-shaft stiffness in the rest of the library stands on this one integral.' },
  { kind: 'para', text: 'The plan of the lesson is a ladder of five moves. First the definition itself, integrated once for the rectangle — the register $bh^3/12$ that anchors everything. Second the parallel-axis theorem, the bridge that carries any centroidal value to any parallel axis for the price of one term $A d^2$ — and the walk is run both directions on the 120 × 180 rectangle, the shift priced at exactly 174,960,000 mm⁴. Third the chapter T-section assembled part by part: about the base the part-sum lands on 254,930,000 mm⁴ exact, and about the centroidal axis 40,300,067.568 mm⁴, cross-checked by a second route that agrees to one part in a billion. Fourth the radius of gyration $k$, the area\u2019s self-distance, at 151.547572 and 60.254765 mm. Fifth the circular family and the subtraction law: the disc\u2019s πr⁴/4 and polar πr⁴/2, the quarter-circle\u2019s shift worth 9,281,916.281119 mm⁴, and the hollow box\u2019s clean outer-minus-inner 17,920,000 mm⁴.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston\u2019s chapter 9 and Hibbeler\u2019s appendix both carry this material as the bridge between centroids (lesson 5.1) and the beam tables, and the GATE 2026 ME syllabus prices moments of inertia explicitly under engineering mechanics. The recurring forms: integrate to find I for a plain rectangle or triangle; apply the parallel-axis theorem to a composite (the T-section here); quote a radius of gyration; produce the polar moment of a circular shaft; and handle a cutout by subtraction. The classic trap is the shift term riding the wrong distance — 185 instead of the true 170-vs-185 distinction the T-section\u2019s caution box prices below — and the second classic is quoting bh³/3 where bh³/12 was wanted, because both registers describe the same rectangle about different axes.' },
  { kind: 'figure', caption: 'The rectangle integration strip — dA = b·dy at height y votes y²·b·dy into Ix; integrate y from 0 to h and the register bh³/12 (about the centroid) and bh³/3 (about the base) both fall out', svg: mech5CF1() },
]

/* ================= SECTION 1 — the definition and the rectangle ================= */
const sec1Blocks503: Block[] = [
  { kind: 'heading', text: 'Second moment of area: the definition that prices bending' },
  { kind: 'para', text: 'Slice an area into strips $dA$, multiply each strip by the SQUARE of its distance $y$ from the axis, and sum: $I_x = \\int y^2\\,dA$. The units are mm⁴ — an area times a length squared — and the squaring is the whole personality of the quantity. Where the first moment of lesson 5.1 weighted strips linearly (so a patch twice as far voted twice as hard), the second moment weights them quadratically: a patch twice as far votes FOUR times as hard, ten times as far votes a hundred times as hard. That is precisely the weighting beam bending demands, because bending stress in a fibre grows linearly with its distance from the neutral axis while the moment that stress must balance grows with distance times stress — distance squared in total. The second moment of area is the census the beam\u2019s cross-section takes of its own bending strength.' },
  { kind: 'derivation', title: 'The rectangle register bh³/12, proved by strips', statement: 'A rectangle b = 120 mm wide and h = 180 mm tall. Find its second moment of area about the horizontal axis through its centroid.', steps: [
    { label: 'Place the axes', explanation: 'Put the origin at the rectangle\u2019s centre, so the centroidal axis $x$ runs through the middle and the rectangle spans y from −h/2 to +h/2.', formula: 'I_x = \\int_{-h/2}^{h/2} y^2 \\, b\\,dy' },
    { label: 'Integrate', explanation: 'The strip width never changes — that is the rectangle\u2019s gift — so the integral is pure polynomial work: $b \\left[ y^3/3 \\right]_{-h/2}^{h/2} = b\\left( h^3/24 + h^3/24 \\right)$.', formula: 'I_x = \\frac{b\\,h^3}{12}' },
    { label: 'Price the witness', explanation: 'With b = 120, h = 180: $I_x = 120 \\times 180^3/12 = 120 \\times 5,832,000/12$ — the engine\u2019s 58,320,000 mm⁴, exact.', formula: 'I_x = \\frac{120 \\times 5{,}832{,}000}{12} = 58{,}320{,}000\\ \\text{mm}^4' },
    { label: 'The base register', explanation: 'About the bottom edge instead, the strips run y from 0 to h and the integral lands on $b\\left[h^3/3\\right]$: the SAME rectangle about its base reads 120 × 5,832,000/3 = 233,280,000 mm⁴ — four times as big, because every strip now sits 90 mm farther out on average and the squaring punishes distance.', formula: 'I_{\\text{base}} = \\frac{b\\,h^3}{3} = 233{,}280{,}000\\ \\text{mm}^4' },
  ], result: 'the two rectangle registers: bh³/12 about the centroidal axis (58,320,000 mm⁴ here) and bh³/3 about the base edge (233,280,000 mm⁴) — memorise the pair as ONE rectangle wearing two axes.' },
  { kind: 'para', text: 'Two honesty notes before the theorem. First, the base register is NOT a new fact to memorise — it is the centroidal register plus a shift, and section 2 prices that shift exactly. Second, the h in bh³/12 is the dimension PERPENDICULAR to the axis: about the horizontal axis the rectangle\u2019s 180 mm is h, about the vertical axis its 120 mm would be. Examiners flip the axis precisely to catch candidates who quote the register without asking which dimension carries the cube. The 120 × 180 rectangle about its vertical centroidal axis reads 120³ × 180/12 = 25,920,000 mm⁴ — less than half the horizontal reading, because more of its area lives close to the vertical centreline.' },
]

/* ================= SECTION 2 — the parallel-axis theorem ================= */
const sec2Blocks503: Block[] = [
  { kind: 'heading', text: 'The parallel-axis theorem: one shift term, priced once' },
  { kind: 'para', text: 'Every composite section forces you to relate second moments about DIFFERENT parallel axes — each part\u2019s own centroidal axis versus the composite\u2019s datum axis. The parallel-axis theorem is the bridge, and it is worth deriving once because the derivation shows exactly where the shift term comes from. Take any axis $x$ and the centroidal axis $x_c$ parallel to it, a distance $d$ away. Every area element\u2019s distance from $x$ is its distance from $x_c$ plus the same constant $d$: $y = y_c + d$. Square it, integrate, and watch the algebra split into three terms.' },
  { kind: 'derivation', title: 'The bridge derived — and the middle term\u2019s vanishing', statement: 'Show that Ix about any axis equals the centroidal value Īx plus A·d², with d the axis separation.', steps: [
    { label: 'Substitute the offset', explanation: '$I_x = \\int (y_c + d)^2\\,dA = \\int y_c^2\\,dA + 2d \\int y_c\\,dA + d^2 \\int dA$.', formula: 'I_x = \\int y_c^2\\,dA + 2d\\int y_c\\,dA + d^2 A' },
    { label: 'The first term is Ī', explanation: '$\\int y_c^2\\,dA$ is by definition the centroidal second moment $\\bar{I}_x$ — the value about the part\u2019s own balance axis.', formula: '\\int y_c^2\\,dA = \\bar{I}_x' },
    { label: 'The middle term vanishes', explanation: '$\\int y_c\\,dA$ is the FIRST moment about the centroidal axis — and it is zero there, because that is what the centroid MEANS (lesson 5.1\u2019s definition). The cross-term dies exactly because the reference axis passes through the balance point.', formula: '\\int y_c\\,dA = 0' },
    { label: 'The bridge', explanation: 'What survives is the theorem: $I = \\bar{I} + A d^2$. The shift is the WHOLE area carried once through the square of the separation — it never depends on the shape\u2019s internal layout, only on its area and how far the axes sit apart.', formula: 'I = \\bar{I} + A d^2' },
  ], result: 'I = Ī + A·d² — the cheapest theorem in the chapter, and the one every composite table leans on.' },
  { kind: 'para', text: 'Run the bridge BOTH directions on the 120 × 180 rectangle and watch the registers reconcile. Upward: $I_{\\text{base}} - \\bar{I} = 233,280,000 - 58,320,000 = 174,960,000$ mm⁴, and the theorem demands that gap equal $A d^2$ with A = 21,600 mm² and d = 90 mm: $21{,}600 \\times 90^2 = 174{,}960{,}000$ — exact to the last digit. Downward, the same identity prices the shift from the centroid UP to the base. The theorem also carries its own warning: it holds only when one of the two axes is CENTROIDAL. Chain it axis-to-axis between two non-centroidal parallels and you double-count the shift — the classic composite-table corruption, and the reason every honest table anchors each part first at its own centroid before bridging to the datum.' },
  { kind: 'figure', caption: 'The parallel-axis bridge — the rectangle\u2019s centroidal axis sits d = 90 mm above the base; Ī + A·d² carries the centroidal 58,320,000 to the base\u2019s 233,280,000, the shift 174,960,000 = 21,600 × 90² exact', svg: mech5CF2() },
]

/* ================= SECTION 3 — the T-section part-sum ================= */
const sec3Blocks503: Block[] = [
  { kind: 'heading', text: 'The T-section by parts: 254,930,000 exact, then 40,300,067.568' },
  { kind: 'para', text: 'Now assemble the chapter T-section — flange 200 × 30 riding a web 30 × 170, the same plate lesson 5.1 centred at ȳ = 139.054054 mm — and price its second moment about the BASE axis by parts. Each part contributes $b h^3/12$ about its own centroidal axis plus the shift $A_i d_i^2$ down to the base. The flange: $\\bar{I} = 200 \\times 30^3/12 = 450{,}000$ mm⁴ with its centroid 185 mm up, so the shift is $6{,}000 \\times 185^2 = 205{,}350{,}000$ and the row totals 205,800,000. The web: $\\bar{I} = 30 \\times 170^3/12 = 12{,}282{,}500$ mm⁴ with its centroid 85 mm up, shift $5{,}100 \\times 85^2 = 36{,}847{,}500$, row 49,130,000. The base-axis sum: $205{,}800{,}000 + 49{,}130{,}000 = 254{,}930{,}000$ mm⁴ — EXACT, integer arithmetic all the way.' },
  { kind: 'example', title: 'The centroidal part-sum, and the cross-route audit', steps: [
    'Bridging each row down to the composite\u2019s own centroidal axis splits every part\u2019s contribution into Ī plus the shift to ȳ = 139.054054.',
    'The flange row: Ī = 450,000 plus the shift $A (185 - \\bar{y})^2 = 6{,}000 \\times (1700/37)^2 = 12{,}666{,}179.693207$ — the engine\u2019s exact fraction squared, quoted at full 6-dp precision.',
    'The web row: Ī = 12,282,500 plus the shift $5{,}100 \\times (85 - \\bar{y})^2 = 5{,}100 \\times (2000/37)^2 = 14{,}901{,}387.874361$ — the web\u2019s centroid sits BELOW the composite centroid, and the squared distance does not care.',
    'Summing: $450{,}000 + 12{,}666{,}179.693207 + 12{,}282{,}500 + 14{,}901{,}387.874361 = 40{,}300{,}067.568$ mm⁴ — the T-section\u2019s centroidal second moment.',
    'The cross-route audit: about the base the sum was 254,930,000; carrying the WHOLE area down once more, $I_{\\text{base}} - A \\bar{y}^2 = 254{,}930{,}000 - 11{,}100 \\times (5145/37)^2 = 40{,}300{,}067.568$ — the two independent routes agree to 1e-9, the verify-first engine\u2019s own standard.',
  ], answer: 'Īx(T) = 40,300,067.568 mm⁴ by both routes — the part-sum and the single-shift audit agree to one part in a billion' },
  { kind: 'callout', tone: 'warn', title: 'The double-count the engine caught', text: 'In an early draft of this chapter\u2019s pin register the flange\u2019s shift term rode d = 170 — the distance from the flange\u2019s BOTTOM edge to the base — instead of d = 185, the distance from the flange\u2019s own CENTROID. The shift in the parallel-axis theorem always measures from the part\u2019s centroid, because Ī is taken about the centroidal axis; quoting the edge distance under-prices the flange row by 6,000 × (185² − 170²) = 3,450,000 mm⁴ and the sum lands on 251,480,000 — wrong by more than one per cent, and wrong silently. The rule that survives every composite: each row\u2019s d is CENTROID-to-axis, never edge-to-axis, and the between-ness sanity check (the composite centroid must lie between the parts\u2019 centroids, here 85 ≤ 139.054054 ≤ 185) is free to run and catches the slip before it ships.' },
  { kind: 'figure', caption: 'The T-section part-sum anatomy — flange row 450,000 + 12,666,179.693207, web row 12,282,500 + 14,901,387.874361; about the base the integer rows sum to 254,930,000 mm⁴, about the centroid 40,300,067.568 mm⁴', svg: mech5CF3() },
]

/* ================= SECTION 4 — radius of gyration ================= */
const sec4Blocks503: Block[] = [
  { kind: 'heading', text: 'The radius of gyration: the area\u2019s self-distance' },
  { kind: 'para', text: 'Divide a second moment by its area and the units collapse from mm⁴ to mm² — the square of a length. That length is the RADIUS OF GYRATION, $k = \\sqrt{I/A}$, and it reads as the area\u2019s self-distance: the distance from the axis at which the whole area would have to be concentrated to produce the same I. Squeeze the whole 11,100 mm² of T-section onto a thin line 151.547572 mm above the base and the concentrated line\u2019s $A k^2$ reproduces the real section\u2019s 254,930,000 mm⁴ exactly; squeeze it onto a line 60.254765 mm from the composite centroid and you reproduce 40,300,067.568. The identity $k^2 = I/A$ runs both ways: tables quote k, exams hand you k and ask for I by $I = A k^2$, and column design lives on the slenderness ratio L/k that this definition feeds.' },
  { kind: 'para', text: 'The number earns its keep as a comparator. A section whose area spreads FAR from the axis carries a large k and resists bending well for its weight; a section that crowds area near the axis wastes material. The T-section\u2019s two radii — 151.547572 mm about the base against 60.254765 mm about its own centroid — differ by more than a factor of two on the SAME shape, which is the cleanest demonstration that k is a property of the SHAPE-AXIS PAIR, never of the shape alone. Quote k without naming its axis and the number means nothing; every honest table labels it, and every exam answer should too. Watch also that k² is exactly the mean-square distance the parallel-axis theorem charges per unit area: $k_{\\text{base}}^2 = I_{\\text{base}}/A = 254{,}930{,}000/11{,}100 = 22{,}966.667$ mm², and 151.547572 is its square root quoted at 6-dp — while the centroidal reading gives $40{,}300{,}067.568/11{,}100 = 3{,}630.637$ mm², whose root is 60.254765. Same shape, same identity, two axes, two self-distances.' },
]

/* ================= SECTION 5 — the circular family ================= */
const sec5Blocks503: Block[] = [
  { kind: 'heading', text: 'The circular family: πr⁴/4, the polar moment, and the quarter\u2019s shift' },
  { kind: 'para', text: 'The disc is the one shape where the squaring costs nothing extra, because symmetry does the work. Every diameter of a circle is a centroidal axis of equal standing — the mirror law of lesson 5.1 applied to infinitely many mirrors at once — so $I_x = I_y$ by symmetry, and the POLAR moment $J$, defined as the second moment about the axis perpendicular to the plate through the centroid, splits as $J = I_x + I_y$ (distance from the polar axis squared = x² + y², and the two integrals separate). Integrating in polar coordinates hands over the registers: $I_x = I_y = \\pi r^4/4$ and $J = \\pi r^4/2$ for a solid disc of radius r. At r = 70 the engine prices $I_x = 18{,}857{,}409.903173$ mm⁴ and $J = 37{,}714{,}819.806345$ mm⁴ — the polar is exactly double, no rounding, because J is the sum of two equal halves. The register is the shaft engineer\u2019s daily bread: torsional stiffness of a round shaft scales with J, and every rotating member the library will meet in Theory of Machines quotes it.' },
  { kind: 'para', text: 'The SEMIcircle about its diameter is the family\u2019s honest half: cut the disc\u2019s register in two and the semicircle reads $\\pi r^4/8 = 9{,}428{,}704.951586$ mm⁴ at r = 70 — the diameter axis is still the flat\u2019s edge axis, and no shift has yet been paid. But ask for the semicircle about ITS OWN centroidal axis and the parallel-axis theorem must run, because the centroid sits 4r/3π above the flat. The quarter-circle makes the move explicit: about its two EDGE axes the register is $\\pi r^4/16$ — half the semicircle\u2019s again — so at r = 90 the edge value reads $12{,}882{,}493.375127$ mm⁴. The quarter\u2019s centroid sits at $\\bar{x} = \\bar{y} = 4r/3\\pi = 38.197186$ mm from the corner edges, its area is $\\pi r^2/4 = 6{,}361.725...$ mm², and the shift term prices $A \\bar{x}^2 = (29{,}160{,}000/\\pi) = 9{,}281{,}916.281119$ mm⁴. Subtract it from the edge register and the centroidal value lands on $3{,}600{,}577.094008$ mm⁴ — more than seventy per cent of the edge reading was pure shift, which is exactly how far the quarter\u2019s area crowds toward its corner.' },
  { kind: 'example', title: 'The quarter-circle\u2019s shift, end to end', steps: [
    'Edge register first: $I_{\\text{edge}} = \\pi r^4/16$ with r = 90 — the engine\u2019s 12,882,493.375127 mm⁴, quoted at full precision.',
    'The shift: the centroid\u2019s distance from the edge axis is $\\bar{x} = 4r/3\\pi = 120/\\pi = 38.197186$ mm, and the area is $\\pi r^2/4 = 2025\\pi$ mm².',
    'Multiply: $A \\bar{x}^2 = 2025\\pi \\times (120/\\pi)^2 = 2025 \\times 14{,}400/\\pi = 29{,}160{,}000/\\pi = 9{,}281{,}916.281119$ mm⁴ — the π cancels between the area and the squared distance, a cancellation worth watching for in every circular shift.',
    'Subtract: $12{,}882{,}493.375127 - 9{,}281{,}916.281119 = 3{,}600{,}577.094008$ mm⁴ about the quarter\u2019s own centroidal axis.',
  ], answer: 'Ī(quarter, r = 90) = 3,600,577.094007 mm⁴ — the edge register minus the 9,281,916.281119 shift' },
  { kind: 'figure', caption: 'The quarter-circle\u2019s shift priced — edge πr⁴/16 = 12,882,493.375127, shift A·x̄² = 29,160,000/π = 9,281,916.281119, centroidal remainder 3,600,577.094007 mm⁴; the disc inset carries Ix = Iy = πr⁴/4 and J = πr⁴/2', svg: mech5CF5() },
]

/* ================= SECTION 6 — subtraction and composites again ================= */
const sec6Blocks503: Block[] = [
  { kind: 'heading', text: 'Holes leave whole: the subtraction law' },
  { kind: 'para', text: 'Lesson 5.1 taught cutouts as negative areas; the second moment repeats the move with one simplification worth stopping for. When a hole is concentric with its host — the hollow box, the drilled plate, the annulus — the hole\u2019s centroidal axis COINCIDES with the host\u2019s, so the parallel-axis shift is zero on both rows and the subtraction is whole: $I = I_{\\text{outer}} - I_{\\text{inner}}$, each quoted at the SAME shared axis. The hollow box 160 × 120 outside, 120 × 80 inside, prices $160 \\times 120^3/12 - 120 \\times 80^3/12 = 23{,}040{,}000 - 5{,}120{,}000 = 17{,}920{,}000$ mm⁴ — exact, no 6-dp anywhere, because subtraction of registered shapes on a shared axis is integer work. The same law scales to the annulus, the shaft with a bore: $I = \\pi (R^4 - r^4)/4$, which at R = 90, r = 50 the engine prices at $46{,}621{,}234.979273$ mm⁴ — the π survives because the radii do not cancel, only the arithmetic tightens.' },
  { kind: 'para', text: 'When the hole is NOT concentric — the off-centre drilled plate — the shift returns and the ledger must run honestly: the hole\u2019s row carries minus its own $\\bar{I}$ AND minus its shift $A d^2$ measured from the hole\u2019s centroid to the section\u2019s. Forgetting the hole\u2019s shift is the subtraction-law\u2019s classic corruption, the exact twin of lesson 5.1\u2019s negative-area slip where the first moment left but the lever arm was quoted raw. The audit is cheap and always available: compute the composite\u2019s I by parts WITH the hole as a negative row, then recompute as outer-minus-inner-with-shifts; the two must agree to the last quoted digit. And when the shape will not decompose into registered pieces at all, the grid fallback stands: overlay a fine square mesh, count cells, and sum $y^2$ per cell — the L-section\u2019s 7,830,000 mm⁴ base value below was grid-verified exactly that way before any part-sum was trusted.' },
  { kind: 'figure', caption: 'The subtraction law — outer 160 × 120 prices 23,040,000, inner 120 × 80 prices 5,120,000, and because the axes coincide the hole leaves whole: 17,920,000 mm⁴ with no shift terms anywhere', svg: mech5CF6() },
]

/* the circle/polar figure rides sec5 */
const sec5FigBlocks503: Block[] = [
  { kind: 'figure', caption: 'The circular family at r = 70 — Ix = Iy = πr⁴/4 = 18,857,409.903173 mm⁴ by the mirror law, J = πr⁴/2 = 37,714,819.806345 exactly double, and the semicircle about its diameter at πr⁴/8 = 9,428,704.951586 mm⁴', svg: mech5CF4() },
]

/* ================= SECTION 7 — the working set ================= */
const sec7Blocks503: Block[] = [
  { kind: 'heading', text: 'The working set: what the examiners actually hand you' },
  { kind: 'para', text: 'Six shapes cover nearly every exam table ever set on this material, and the chapter has now priced five. The triangle\u2019s registers come last and complete the set: about its BASE edge $I = bh^3/12$ (yes — the same fraction as the rectangle, a coincidence worth a second look: the triangle\u2019s narrowing width exactly cancels its shifting centroid), and about its own centroidal axis $I = bh^3/36$. The engine\u2019s witness pair at b = 150, h = 120: $21{,}600{,}000$ about the base and $7{,}200{,}000$ centroidal — and the parallel-axis closure ties them: $A d^2 = 9{,}000 \\times 40^2 = 14{,}400{,}000$, with d = h/3 exactly the centroid\u2019s height above the base. The annulus\u2019s $\\pi(R^4 - r^4)/4$ at 46,621,234.979273 mm⁴ and the hollow box\u2019s integer 17,920,000 close the subtraction family; the L-section\u2019s base value $810{,}000 + 7{,}020{,}000 = 7{,}830{,}000$ mm⁴ shows the part-sum with the foot\u2019s overlap handled honestly.' },
  { kind: 'para', text: 'The I-beam shows the whole method assembled. Split it into two flanges 120 × 20 and a web 20 × 160; about the horizontal centroidal axis the flanges contribute $120 \\times 20^3/12 + 2{,}400 \\times 90^2$ each (own inertia 80,000, shift 19,440,000 — the shift DOMINATES by two hundred to one, which is the whole point of putting the flanges far out), the web contributes its naked $20 \\times 160^3/12 = 6{,}826{,}666.666667$, and the section totals $45{,}866{,}666.666667$ mm⁴. Compare that with the solid 120 × 200 rectangle\u2019s $80{,}000{,}000$: the I-shape carries 57 per cent of the stiffness on one third of the area — and its k reads $\\sqrt{45{,}866{,}666.666667/8{,}000} = 75.719$ mm against the solid block\u2019s $\\sqrt{80{,}000{,}000/24{,}000} = 57.735$ mm. Same story every time: spread the area, raise the radius of gyration, buy bending stiffness with less metal. The polar moment of the round shaft ($J = \\pi r^4/2$, the r = 70 disc\u2019s 37,714,819.806345 mm⁴) completes the working set — six registers, one theorem, one subtraction law, and every beam, column and shaft in the library\u2019s future standing on them.' },
]


/* ==== STAGE 3 — SOLUTION FIGURES, TERMS, FORMULA, QUIZ, EXERCISES ==== */

/* S1 — Ex4 solution figure: the T-section rows about the base, 254,930,000 */
const mech5CEx4Fig = (): string => {
  const b: string[] = []
  /* scale 1.3 px/mm; origin bottom-centre (300, 320): web 30×170 → x 280.5..319.5, y 99..320; flange 200×30 → x 170..430, y 81..99 */
  b.push(mech5CRect(280, 99, 40, 221, c53.panel, c53.ink, 2))
  b.push(mech5CRect(170, 81, 260, 18, c53.panel, c53.ink, 2))
  b.push(mech5CBadge(300, 90, '1', c53.amber))
  b.push(mech5CPill(324, 116, 'flange: 450,000 + 6,000·185²', c53.amber))
  b.push(mech5CBadge(300, 210, '2', c53.amber))
  b.push(mech5CPill(326, 216, 'web: 30·170³/3 = 49,130,000', c53.amber))
  b.push(mech5CLine(120, 320, 470, 320, c53.ink, 2.5))
  b.push(mech5CTxt(482, 324, 'base', 12, c53.ink, 'start', '700'))
  b.push(mech5CDim(170, 64, 430, 64, '200 mm'))
  b.push(mech5CDim(452, 81, 452, 99, '30 mm'))
  b.push(mech5CDim(262, 99, 262, 320, '170 mm', c53.mid, 10.5, 'left'))
  b.push(mech5CTxt(300, 356, 'flange row 205,800,000 + web row 49,130,000 = 254,930,000 mm⁴ about the base — exact', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(620, 384, 'Exercise 4 solution: the T-section drawn true to scale with the flange row 450000 plus 6000 times 185 squared and the web row 49130000, summing to 254930000 mm to the fourth about the base axis', b.join(''))
}

/* S2 — Ex3 solution figure: the hollow box subtraction, 17,920,000 */
const mech5CEx3Fig = (): string => {
  const b: string[] = []
  /* scale 1.4 px/mm; outer 224×168 centred (300, 190): x 188..412, y 106..274; inner 168×112: x 216..384, y 134..246 */
  b.push(mech5CRect(188, 106, 224, 168, c53.panel, c53.ink, 2))
  b.push(mech5CRect(216, 134, 168, 112, c53.white, c53.red, 2, 0))
  b.push(mech5CBadge(200, 120, '1', c53.amber))
  b.push(mech5CPill(220, 124, 'outer: 160·120³/12 = 23,040,000', c53.amber))
  b.push(mech5CBadge(226, 238, '2', c53.red))
  b.push(mech5CPill(233, 236, 'inner: 120·80³/12 = 5,120,000', c53.red))
  b.push(mech5CBadge(392, 150, '3', c53.teal))
  b.push(mech5CPill(434, 194, '= 17,920,000', c53.teal))
  b.push(mech5CDim(188, 88, 412, 88, '160 mm'))
  b.push(mech5CDim(432, 106, 432, 274, '120 mm', c53.mid, 10.5, 'right', -90))
  b.push(mech5CDim(216, 268, 384, 268, '120 mm'))
  b.push(mech5CDim(140, 134, 140, 246, '80 mm'))
  b.push(mech5CTxt(300, 306, 'shared centroidal axes → the hole leaves whole: 23,040,000 − 5,120,000 = 17,920,000 mm⁴', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(620, 336, 'Exercise 3 solution: the hollow rectangular box with outer 160 by 120 and inner 120 by 80, both about the same centroidal axes, 23040000 minus 5120000 equals 17920000 mm to the fourth', b.join(''))
}

/* ================= TERMS ================= */
const termsBlocks503: Block[] = [
  { kind: 'terms', items: [
    { term: 'second moment of area', def: 'the integral $\\int y^2\\,dA$ of area weighted by the SQUARE of its distance from an axis — units mm⁴, the census a cross-section takes of its own bending stiffness.' },
    { term: 'centroidal axis', def: 'the axis through the section\u2019s balance point; the only axis about which the first moment vanishes — and therefore the only anchor the parallel-axis theorem bridges from.' },
    { term: 'parallel-axis theorem', def: '$I = \\bar{I} + A d^2$ between any axis and a parallel centroidal one: the whole area carried once through the squared separation, the middle term dead because $\\int y_c\\,dA = 0$ on the centroid.' },
    { term: 'shift term', def: 'the $A d^2$ payment of the theorem — always measured CENTROID-to-axis (the T-section\u2019s 185, never the flange\u2019s bottom-edge 170); chaining two non-centroidal axes double-counts it.' },
    { term: 'radius of gyration', def: '$k = \\sqrt{I/A}$, the area\u2019s self-distance: the offset at which the whole area concentrated would reproduce the same I; a property of the shape-AXIS pair, never of the shape alone.' },
    { term: 'polar moment of inertia', def: '$J = I_x + I_y$, the second moment about the axis perpendicular to the plate through the centroid; $\\pi r^4/2$ for a solid disc — the torsional stiffness register of the round shaft.' },
    { term: 'subtraction law', def: 'a concentric hole leaves WHOLE: with the axes coinciding the shift is zero on both rows, so $I = I_{\\text{outer}} - I_{\\text{inner}}$ (17,920,000 for the hollow box); an off-centre hole carries minus its shift too.' },
    { term: 'standard inertia register', def: 'a pre-derived second moment: rectangle bh³/12 and bh³/3, triangle bh³/12 and bh³/36, disc πr⁴/4, semicircle about the diameter πr⁴/8, quarter-circle about the edge πr⁴/16, annulus π(R⁴−r⁴)/4.' },
    { term: 'between-ness check', def: 'the free audit on every composite: the composite centroid must lie between the parts\u2019 centroids (85 ≤ 139.054054 ≤ 185 for the T) — and the cross-route I, computed two independent ways, must agree to the last quoted digit.' },
    { term: 'grid fallback', def: 'for shapes that will not decompose: overlay a fine square mesh and sum $y^2$ per cell — how the L-section\u2019s 7,830,000 mm⁴ base value was verified before the part-sum was trusted.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks503: Block[] = [
  { kind: 'formula', name: 'the rectangle register', latex: 'I_x = \\frac{b h^3}{12} \\quad \\text{(centroidal)}, \\qquad I_{\\text{base}} = \\frac{b h^3}{3}', note: 'one rectangle, two axes: 58,320,000 and 233,280,000 mm⁴ at b = 120, h = 180 — the h is always the dimension PERPENDICULAR to the axis.' },
  { kind: 'formula', name: 'the parallel-axis theorem', latex: 'I = \\bar{I} + A d^2', note: 'the bridge from any centroidal value to any parallel axis; the shift for the 120 × 180 walk is 21,600 × 90² = 174,960,000 mm⁴, exact.' },
  { kind: 'formula', name: 'the radius of gyration', latex: 'k = \\sqrt{I/A}, \\qquad I = A k^2', note: 'the T-section reads k = 151.547572 mm about the base (k² = 22,966.667 mm²) and 60.254765 mm about its centroid (k² = 3,630.637 mm²).' },
  { kind: 'formula', name: 'the circular family', latex: 'I_x = I_y = \\frac{\\pi r^4}{4}, \\qquad J = \\frac{\\pi r^4}{2}', note: 'at r = 70: 18,857,409.903173 and 37,714,819.806345 mm⁴; the semicircle about its diameter is the honest half, πr⁴/8 = 9,428,704.951586 mm⁴.' },
  { kind: 'formula', name: 'the quarter-circle and its shift', latex: 'I_{\\text{edge}} = \\frac{\\pi r^4}{16}, \\qquad A \\bar{x}^2 = \\frac{4 r^4}{9 \\pi}', note: 'r = 90: edge 12,882,493.375127 minus shift 9,281,916.281119 (29,160,000/π) leaves the centroidal 3,600,577.094007 mm⁴.' },
  { kind: 'formula', name: 'the subtraction law', latex: 'I = \\frac{\\pi (R^4 - r^4)}{4} \\quad \\text{(annulus)}, \\qquad I = I_{\\text{outer}} - I_{\\text{inner}}', note: 'concentric holes leave whole: the hollow box 23,040,000 − 5,120,000 = 17,920,000; the annulus R = 90, r = 50 prices 46,621,234.979273 mm⁴.' },
  { kind: 'formula', name: 'the triangle pair', latex: 'I_{\\text{base}} = \\frac{b h^3}{12}, \\qquad \\bar{I} = \\frac{b h^3}{36}', note: 'b = 150, h = 120: 21,600,000 about the base, 7,200,000 centroidal, PA closure 9,000 × 40² = 14,400,000 with d = h/3.' },
  { kind: 'formula', name: 'the composite part-sum', latex: 'I = \\sum_i \\left( \\bar{I}_i + A_i d_i^2 \\right)', note: 'every row anchored at its own centroid first: the T-section about the base sums 205,800,000 + 49,130,000 = 254,930,000 mm⁴ exact.' },
]

/* ================= QUIZ ================= */
const quizBlocks503: Block[] = [
  { kind: 'quiz', title: 'Check the register', items: [
    { q: 'A patch of area is moved twice as far from the axis. Its vote in the second moment grows by —',
      options: [
        'a factor of 2 — distance enters linearly, as in the first moment',
        'a factor of 4 — the weighting is the SQUARE of the distance, so doubling the distance quadruples the vote',
        'a factor of 8 — area and distance both double',
        'nothing — the vote depends only on the patch\u2019s area',
      ], answer: 1,
      explain: 'The definition $I = \\int y^2\\,dA$ weights every strip by the square of its distance: at twice the distance the patch votes 2² = 4 times as hard, and ten times as far votes a hundred times as hard. The linear first-moment weighting of lesson 5.1 is exactly what changed between the two lessons, and the squaring is precisely what beam bending demands, since bending moment scales with distance times stress — distance squared all told.' },
    { q: 'In the derivation of $I = \\bar{I} + A d^2$, the middle term $2d \\int y_c\\,dA$ vanishes because —',
      options: [
        'd is zero for centroidal axes',
        'the area A is symmetric about every axis',
        'the integral of y² over a closed shape is always zero',
        '$\\int y_c\\,dA$ is the first moment about the centroidal axis, and it is zero there by the very definition of the centroid',
      ], answer: 3,
      explain: 'The cross-term dies on the defining property of lesson 5.1: the first moment of area about the axis through the balance point is zero. That is why the theorem demands ONE of the two axes be centroidal — bridge between two non-centroidal parallels and the middle term refuses to die, the shift double-counts, and the composite table corrupts. The other options confuse the axis separation d with the vanishing integral, and symmetry is neither assumed nor needed.' },
    { q: 'The T-section\u2019s flange row needs its shift to the base. The honest d is —',
      options: [
        '170 mm — the flange\u2019s bottom edge to the base, since the metal starts there',
        '200 mm — the flange\u2019s top edge, the farthest fibre',
        '185 mm — the flange\u2019s own CENTROID to the base, because Ī is taken about the centroidal axis',
        '139.054054 mm — the composite centroid, quoted raw',
      ], answer: 2,
      explain: 'The parallel-axis shift always measures centroid-to-axis: the row\u2019s Ī = 450,000 lives on the flange\u2019s own centroidal axis at 185 mm, so the bridge carries 6,000 × 185² = 205,350,000. The edge distance 170 under-prices the row by 3,450,000 mm⁴ — the classic double-count this chapter\u2019s engine caught in its own first draft — and the between-ness check (85 ≤ 139.054054 ≤ 185) is the free audit that catches the slip before it ships.' },
    { q: 'A table quotes k = 151.547572 mm for the T-section about its base. The reading is —',
      options: [
        'the self-distance: $k^2 = I/A = 22{,}966.667$ mm², the offset at which all 11,100 mm² concentrated would reproduce the same I',
        'the section\u2019s radius, quoted to 6 decimals',
        'the distance from the base to the composite centroid — that is ȳ\u2019s job',
        'the distance from the base to the farthest fibre',
      ], answer: 0,
      explain: 'k = √(I/A) is the area\u2019s self-distance: squeeze 11,100 mm² onto a line 151.547572 mm above the base and A k² reproduces 254,930,000 mm⁴ exactly. The centroid\u2019s height is 139.054054 mm — a different number with a different meaning, and confusing the two is precisely why honest tables label the AXIS with every k: about the centroid the same shape reads k = 60.254765 mm, a factor of two and a half smaller on identical metal.' },
    { q: 'The hollow box (160 × 120 outer, 120 × 80 inner) prices 17,920,000 mm⁴ with NO shift terms because —',
      options: [
        'rectangles never need shift terms',
        'the hole\u2019s area is small enough to ignore its offset',
        'the shift terms were already inside bh³/12',
        'the hole is concentric — its centroidal axis COINCIDES with the host\u2019s, so the subtraction is whole: 23,040,000 − 5,120,000, each quoted on the SAME shared axis',
      ], answer: 3,
      explain: 'The subtraction law needs coincident axes, not rectangles: with the hole concentric, both rows ride the same centroidal axis and every shift is zero, so the hole leaves whole. An OFF-centre drilled plate must carry minus the hole\u2019s OWN Ī AND minus its shift A d² from the hole\u2019s centroid to the section\u2019s — forget that shift and the subtraction-law corruption is exact, the twin of lesson 5.1\u2019s negative-area slip. Rectangles need shifts like everyone else (the T-section\u2019s rows are shifted rectangles).' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks503: Block[] = [
  { kind: 'exercises', title: 'Work the register', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the rectangle R1: 120 mm wide, 180 mm tall. Price its Ix about the horizontal centroidal axis by the register, then confirm it by carrying the integration yourself.', solution: [
        'Sol. The register first, the strips second — they must agree.',
        'Now, the register: I = bh³/12 = 120 × 180³/12 = 120 × 5,832,000/12 = 58,320,000 mm⁴.',
        'Then, the strips: $I = \\int_{-90}^{90} y^2 \\times 120\\,dy = 120 \\left[ y^3/3 \\right]_{-90}^{90} = 120 \\times (243{,}000 + 243{,}000)/3 = 58{,}320{,}000$ mm⁴.',
        'So, register and integration agree to the last digit — the rectangle\u2019s uniform width makes the integral pure polynomial work.',
        'Hence, Ix = 58,320,000 mm⁴, and the vertical-axis reading for contrast is 120³ × 180/12 = 25,920,000 mm⁴ — the h is the dimension perpendicular to the axis.',
      ], answer: 'Ix = 58,320,000 mm⁴ about the horizontal centroidal axis (25,920,000 about the vertical)' },
      { q: 'Ex2 — the same rectangle about its BASE edge. Price I by the register, then close the parallel-axis walk: what is A·d²?', solution: [
        'Sol. Two axes, one rectangle, one bridge.',
        'Now, the base register: I = bh³/3 = 120 × 5,832,000/3 = 233,280,000 mm⁴.',
        'Then, the walk: I_base − Ī = 233,280,000 − 58,320,000 = 174,960,000 mm⁴.',
        'So, the theorem demands that gap equal A d² with A = 120 × 180 = 21,600 mm² and d = 90 mm: 21,600 × 8,100 = 174,960,000 mm⁴ — exact.',
        'Hence, the shift is the whole area carried once through d²: 174,960,000 mm⁴, and the two registers reconcile with no rounding anywhere.',
      ], answer: 'I_base = 233,280,000 mm⁴; the shift A·d² = 174,960,000 mm⁴ exact' },
      { q: 'Ex3 — the hollow box: 160 × 120 outside, 120 × 80 inside, holes concentric. Price Ix about the common centroidal axis.', solution: [
        'Sol. The subtraction law: concentric holes leave whole.',
        'Now, the outer register: 160 × 120³/12 = 160 × 1,728,000/12 = 23,040,000 mm⁴.',
        'Then, the inner register: 120 × 80³/12 = 120 × 512,000/12 = 5,120,000 mm⁴.',
        'So, with the axes coincident no shift is paid on either row: I = 23,040,000 − 5,120,000 = 17,920,000 mm⁴.',
        'Hence, Ix = 17,920,000 mm⁴ — integer arithmetic end to end, the cleanest number in the register.',
        'The figure prices both rows and the subtraction:',
      ].concat([]).slice(0, 5).concat([
        'The figure prices both rows and the subtraction:',
      ]), answer: 'Ix = 17,920,000 mm⁴ by whole subtraction on shared axes',
        figures: [{ caption: 'the Ex3 hollow box — outer 23,040,000 minus inner 5,120,000 on shared centroidal axes leaves 17,920,000 mm⁴', svg: mech5CEx3Fig() }] },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the chapter T-section (flange 200 × 30 on web 30 × 170). Price Ix about the BASE axis by parts.', solution: [
        'Sol. Each part: its own register plus the shift down to the base.',
        'Now, the flange row: Ī = 200 × 30³/12 = 450,000; shift 6,000 × 185² = 205,350,000; row 205,800,000 mm⁴.',
        'Then, the web row: the web stands on the base (y = 0 to 170), so bh³/3 applies directly: 30 × 170³/3 = 49,130,000 mm⁴.',
        'So, the base-axis sum: 205,800,000 + 49,130,000 = 254,930,000 mm⁴ — EXACT, integer rows.',
        'Hence, Ix(base) = 254,930,000 mm⁴; the figure lays out both rows.',
      ], answer: 'Ix(base) = 254,930,000 mm⁴ exact (flange 205,800,000 + web 49,130,000)',
        figures: [{ caption: 'the Ex4 T-section rows about the base — flange 450,000 + 6,000·185², web 30·170³/3, the integer sum 254,930,000 mm⁴', svg: mech5CEx4Fig() }] },
      { q: 'Ex5 — the same T-section about its own centroidal axis (ȳ = 139.054054 mm). Run the part-sum AND the cross-route audit.', solution: [
        'Sol. Two routes, one truth, one part in a billion.',
        'Now, the part-sum rows: flange Ī 450,000 plus shift 6,000 × (1700/37)² = 12,666,179.693207; web Ī 12,282,500 plus shift 5,100 × (2000/37)² = 14,901,387.874361.',
        'Then, the sum: 450,000 + 12,666,179.693207 + 12,282,500 + 14,901,387.874361 = 40,300,067.568 mm⁴.',
        'So, the cross-route: I_base − A ȳ² = 254,930,000 − 11,100 × (5145/37)² = 40,300,067.568 mm⁴ — the two independent routes agree to 1e-9.',
        'Hence, Īx(T) = 40,300,067.568 mm⁴, audited; note the web\u2019s centroid sits BELOW the composite centroid and the squared distance does not care.',
      ], answer: 'Īx(T) = 40,300,067.568 mm⁴ by both routes (agreement 1e-9)' },
      { q: 'Ex6 — the T-section\u2019s radii of gyration about BOTH axes, and the k² readings.', solution: [
        'Sol. k = √(I/A), twice — once per axis.',
        'Now, about the base: k² = I/A = 254,930,000/11,100 = 22,966.667 mm², so k = 151.547572 mm.',
        'Then, about the centroid: k² = 40,300,067.568/11,100 = 3,630.637 mm², so k = 60.254765 mm.',
        'So, the back-solve check: I = A k² = 11,100 × 22,966.667 = 254,930,000 mm⁴ — the identity runs both ways.',
        'Hence, the two self-distances 151.547572 and 60.254765 mm differ by a factor of two and a half on the SAME metal — k is a property of the shape-AXIS pair.',
      ], answer: 'k(base) = 151.547572 mm, k(centroid) = 60.254765 mm; I = A k² closes exactly' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the disc r = 70. Price Ix about a diameter, the polar moment J, and the semicircle\u2019s I about its flat diameter.', solution: [
        'Sol. The circular family, three registers one radius.',
        'Now, the diameter register: Ix = πr⁴/4 = π × 24,010,000/4 = 18,857,409.903173 mm⁴.',
        'Then, the polar: J = πr⁴/2 = 37,714,819.806345 mm⁴ — exactly double, because J = Ix + Iy and the mirror law makes Ix = Iy.',
        'So, the semicircle about its flat: cut the disc register in half — πr⁴/8 = 9,428,704.951586 mm⁴, the diameter still an edge axis with no shift paid.',
        'Hence, 18,857,409.903173 / 37,714,819.806345 / 9,428,704.951586 mm⁴ — the shaft\u2019s torsional stiffness lives in the middle one.',
      ], answer: 'Ix = 18,857,409.903173 mm⁴; J = 37,714,819.806345 mm⁴; semicircle 9,428,704.951586 mm⁴' },
      { q: 'Ex8 — the quarter-circle r = 90 about its edge axes, then about its own centroid. Price both, with the shift named.', solution: [
        'Sol. Edge register, shift, remainder — the full parallel-axis walk.',
        'Now, the edge register: I = πr⁴/16 = π × 65,610,000/16 = 12,882,493.375127 mm⁴.',
        'Then, the shift: the centroid sits 4r/3π = 38.197186 mm from each edge, A = 2,025π mm², so A x̄² = 29,160,000/π = 9,281,916.281119 mm⁴ — the π cancels.',
        'So, the centroidal value: 12,882,493.375127 − 9,281,916.281119 = 3,600,577.094007 mm⁴.',
        'Hence, more than seventy per cent of the edge reading was pure shift — the quarter\u2019s area crowds its corner, and the walk prices that crowding exactly.',
      ], answer: 'edge 12,882,493.375127; shift 9,281,916.281119; centroidal 3,600,577.094007 mm⁴' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — three plates on one base line: two uprights 40 × 120 (y = 0 to 120) and a plank 160 × 30 standing between them on the same datum (y = 0 to 30). Price Ix about the base by the all-parts bh³/3 register.', solution: [
        'Sol. Every part\u2019s own bottom edge sits ON the axis — the register bh³/3 applies to all three, no shifts anywhere.',
        'Now, each upright: 40 × 120³/3 = 40 × 1,728,000/3 = 23,040,000 mm⁴.',
        'Then, the plank: 160 × 30³/3 = 160 × 27,000/3 = 1,440,000 mm⁴.',
        'So, the sum: 2 × 23,040,000 + 1,440,000 = 47,520,000 mm⁴.',
        'Hence, Ix(base) = 47,520,000 mm⁴ — the exam-standard drill where the common-axis register retires every shift term at once.',
      ], answer: 'Ix(base) = 47,520,000 mm⁴ exact (two uprights 23,040,000 each + plank 1,440,000)' },
      { q: 'Ex10 — the L-section (5.1\u2019s geometry: foot 90 × 30 along the base, leg 30 wide × 60 standing on the foot\u2019s left). Price Ix about the base, then close the PA walk to its centroidal axis (ȳ = 33 mm).', solution: [
        'Sol. The foot rides the axis; the leg pays its shift through the foot.',
        'Now, the foot: 90 × 30³/3 = 810,000 mm⁴ (bottom edge on the axis).',
        'Then, the leg (y = 30 to 90, width 30): $\\int_{30}^{90} 30 y^2\\,dy = 30 (90^3 - 30^3)/3 = 7{,}020{,}000$ mm⁴ — equivalently its own 30 × 60³/12 = 540,000 plus the shift 1,800 × 60² = 6,480,000.',
        'So, the base value: 810,000 + 7,020,000 = 7,830,000 mm⁴ — grid-verified before the part-sum was trusted.',
        'Hence, the walk closes: I_c = I_base − A ȳ² = 7,830,000 − 4,500 × 33² = 7,830,000 − 4,900,500 = 2,929,500 mm⁴.',
      ], answer: 'Ix(base) = 7,830,000 mm⁴; centroidal 2,929,500 mm⁴ via A·ȳ² = 4,900,500' },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the annulus R = 90, r = 50 (a bored shaft section). Price Ix about its centroidal axis and state the subtraction law you used.', solution: [
        'Sol. Concentric circles, one subtraction, π survives.',
        'Now, the law: I = π(R⁴ − r⁴)/4 — both circles share the centroidal axis, so the bore leaves whole.',
        'Then, the arithmetic: R⁴ = 65,610,000; r⁴ = 6,250,000; the difference 59,360,000.',
        'So, I = π × 59,360,000/4 = π × 14,840,000 = 46,621,234.979273 mm⁴.',
        'Hence, the annulus registers 46,621,234.979273 mm⁴ — the π survives because the radii do not cancel, and the 6-dp string is the engine\u2019s own.',
      ], answer: 'Ix = 46,621,234.979273 mm⁴ = π(90⁴ − 50⁴)/4' },
      { q: 'Ex12 — the triangle b = 150, h = 120. Price I about its base edge AND about its own centroidal axis, then close the parallel-axis walk.', solution: [
        'Sol. The triangle wears the SAME base fraction as the rectangle — and a different centroidal one.',
        'Now, the base register: I = bh³/12 = 150 × 1,728,000/12 = 21,600,000 mm⁴.',
        'Then, the centroidal register: Ī = bh³/36 = 150 × 1,728,000/36 = 7,200,000 mm⁴.',
        'So, the walk: I_base − Ī = 14,400,000, and the theorem demands A d² with A = 9,000 mm² and d = h/3 = 40 mm: 9,000 × 1,600 = 14,400,000 — exact.',
        'Hence, 21,600,000 and 7,200,000 mm⁴, closed by 14,400,000 — the narrowing width cancels the shifting centroid in the base integral, which is why the fraction matches the rectangle\u2019s.',
      ], answer: 'base 21,600,000; centroidal 7,200,000; closure A·d² = 9,000 × 40² = 14,400,000 mm⁴' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the I-beam: two flanges 120 × 20 and a web 20 × 160 (overall depth 200, doubly symmetric). Price Ix about the horizontal centroidal axis, compare against the solid 120 × 200 block, and read both radii of gyration.', solution: [
        'Sol. The whole method in one section: three rows, shifts dominating, one subtraction-free sum.',
        'Now, each flange: own 120 × 20³/12 = 80,000 plus shift 2,400 × 90² = 19,440,000 → row 19,520,000 mm⁴.',
        'Then, the web: naked 20 × 160³/12 = 6,826,666.666667 mm⁴ — no shift, the web\u2019s centroid rides the section\u2019s.',
        'So, the section: 2 × 19,520,000 + 6,826,666.666667 = 45,866,666.666667 mm⁴ against the solid block\u2019s 120 × 200³/12 = 80,000,000.',
        'Hence, the I-shape carries 57 per cent of the stiffness on one third of the area (8,000 against 24,000 mm²): k_I = √(45,866,666.666667/8,000) = 75.719 mm against k_solid = 57.735 mm — spread the area, raise the self-distance, buy bending stiffness with less metal.',
      ], answer: 'Ix = 45,866,666.666667 mm⁴ (57% of the solid block on 33% of the area); k = 75.719 vs 57.735 mm' },
    ] },
  ] },
]

export const lessonMech503: Lesson = {
  id: 'mech-moments-of-inertia-parallel-axis',
  number: '5.3',
  title: 'Moments of Inertia and the Parallel-Axis Theorem',
  concepts: [
    'second moment of area',
    'moment of inertia',
    'parallel-axis theorem',
    'radius of gyration',
    'polar moment of inertia',
    'composite section',
    'centroidal axis',
  ],
  objectives: [
    'Define the second moment of area $\\int y^2\\,dA$ (units mm⁴) and prove the rectangle\u2019s two registers by strips: bh³/12 = 58,320,000 mm⁴ centroidal and bh³/3 = 233,280,000 mm⁴ about the base at b = 120, h = 180',
    'Derive the parallel-axis theorem I = Ī + A·d² with the middle term\u2019s vanishing priced honestly, and run the walk both directions on R1: the shift A·d² = 21,600 × 90² = 174,960,000 mm⁴ exact',
    'Assemble the chapter T-section by parts — about the base 205,800,000 + 49,130,000 = 254,930,000 mm⁴ exact; about the centroid 40,300,067.568 mm⁴ with the cross-route audit agreeing to 1e-9 — and survive the double-count caution (d is centroid-to-axis, 185 never 170)',
    'Read the radius of gyration as the area\u2019s self-distance: k = 151.547572 mm about the base and 60.254765 mm about the centroid, with k² = I/A = 22,966.667 and 3,630.637 mm²',
    'Quote the circular family at r = 70 — πr⁴/4 = 18,857,409.903173, J = πr⁴/2 = 37,714,819.806345, semicircle about the diameter 9,428,704.951586 mm⁴ — and the quarter-circle r = 90\u2019s shift walk (12,882,493.375127 − 9,281,916.281119 → 3,600,577.094007)',
    'Apply the subtraction law where it is honest (the hollow box\u2019s 17,920,000 and the annulus\u2019s 46,621,234.979273 mm⁴) and the all-parts bh³/3 drill where every bottom edge rides the axis (47,520,000), closing on the I-beam\u2019s 45,866,666.666667 mm⁴ at one third of the solid block\u2019s area',
  ],
  prerequisites: ['mech-centroids-by-composite-parts', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks503,
    ...sec1Blocks503,
    ...sec2Blocks503,
    ...sec3Blocks503,
    ...sec4Blocks503,
    ...sec5Blocks503,
    ...sec5FigBlocks503,
    ...sec6Blocks503,
    ...sec7Blocks503,
    ...termsBlocks503,
    ...formulaBlocks503,
    ...quizBlocks503,
    ...exerciseBlocks503,
  ],
}

/* ================================================================== */
/* lesson 5.4 — from docs/research/mech-ch05-wip/part-mech504.ts        */
/* (the part's c54 palette + f54 font + mech5D helpers ride its own  */
/*  names — value-identical DLD slate, disjoint stems, no surgery)      */
/* ================================================================== */
/* part-mech504 — seat 5.4 'Products of Inertia and Principal Axes' (ENG RUN 9, Task ID 5.4,
 * authored from spec-504 + the pin engine pin_check_mech5.py; every number below rides a GREEN
 * pin or a 6dp string derived at full precision from the engine's own constants — nothing
 * hand-rounded).
 * Staged saves: helpers + figures + opening first, then sec1-sec6 prose,
 * then terms + formula + quiz + exercises + the lesson export. */

/* DLD slate palette — the ONLY hexes allowed in this file */
const c54 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f54 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---------- the 54-stem SVG helper family (new names; no 5A/5B collisions) ---------- */
const mech5DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech5DTxt = (x: number, y: number, s: string, size = 13, color = c54.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f54}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech5DLine = (x1: number, y1: number, x2: number, y2: number, color = c54.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech5DDot = (x: number, y: number, color = c54.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech5DCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5DPoly = (pts: string, fill: string, stroke = '', sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5DArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c54.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  const sweep = a2 > a1 ? 0 : 1
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${large} ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech5DArrow = (x1: number, y1: number, x2: number, y2: number, color = c54.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech5DHatch = (x1: number, y1: number, x2: number, y2: number, color = c54.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech5DDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c54.mid, size = 10.5, side: 'right' | 'left' = 'right', dy = 0): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech5DTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : side === 'left'
      ? mech5DTxt(x1 - 8, (y1 + y2) / 2 + 4 + dy, label, size, color, 'end')
      : mech5DTxt(x1 + 8, (y1 + y2) / 2 + 4 + dy, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour carried by the ring (r = 11 >= 10.5) */
const mech5DBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c54.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f54}" font-size="11.5" fill="${c54.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* pill: computed width from text length, font >= 9.5 (10.5 here), dark ink on the light panel */
const mech5DPill = (cx: number, y: number, s: string, color = c54.ink, size = 10.5): string => {
  const w = Math.round(s.length * size * 0.62 + 16)
  const h = size + 10
  return `<rect x="${cx - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${c54.panel}" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${cx}" y="${y + size * 0.36}" font-family="${f54}" font-size="${size}" fill="${c54.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

/* ================= FIGURES (8: six body + two riding exercise solutions) =================
 * Every figure is generated true-to-scale from the pin engine's constants:
 * F1 the Ixy definition sketch, rectangle 100 x 80 at 2.0 px/mm,
 * F2 the symmetry law, same rectangle at 2.0 px/mm,
 * F3 the triangle sign flip, legs 120 x 90 at 1.3 px/mm,
 * F4 the rotated axes diagram, theta = 30 deg at 1.6 px/mm,
 * F5 Mohr's circle TRUE TO SCALE: centre 21,866,666.666667, R 16,704,490.414257, 1 px = 200,000 mm⁴,
 * F6 the unequal-leg composite, 100 x 80 + 40 x 30 at 2.2 px/mm,
 * ExMohr the exercise Mohr back-solve at 1 px = 250,000 mm⁴, ExComp the exercise composite at 2.0 px/mm. */

/* F1 — the definition: every element pays its coordinates (Ixy = ∫xy dA) */
const mech5DF1 = (): string => {
  const b: string[] = []
  const s = 2.0, ox = 140, oy = 380
  /* the corner axes and the rectangle 100 x 80 (200 x 160 px) */
  b.push(mech5DArrow(ox, oy, 500, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 100, c54.ink, 2))
  b.push(mech5DRect(ox, oy - 160, 200, 160, c54.panel, c54.ink, 2))
  /* one element dA at (x, y) = (62, 56) mm, with its dashed coordinate arms */
  const ex = ox + 62 * s, ey = oy - 56 * s /* (264, 268) */
  b.push(mech5DLine(ex, oy, ex, ey + 9, c54.mid, 1.3, '5 4'))
  b.push(mech5DLine(ox, ey, ex - 9, ey, c54.mid, 1.3, '5 4'))
  b.push(mech5DRect(ex - 7, ey - 7, 14, 14, c54.amber, c54.ink, 1.2))
  b.push(mech5DTxt(ex - 14, ey - 10, 'element dA at (x, y)', 11, c54.ink, 'end'))
  b.push(mech5DTxt(ex + 14, ey + 8, 'pays x·y·dA', 11, c54.amber, 'start', '700'))
  b.push(mech5DTxt(ox - 12, oy + 6, 'O', 11.5, c54.ink, 'end'))
  b.push(mech5DTxt(ex + 8, oy - 8, 'x', 11.5, c54.tealInk, 'middle', '700'))
  b.push(mech5DTxt(ox - 14, ey + 4, 'y', 11.5, c54.tealInk, 'end', '700'))
  b.push(mech5DDim(ox, oy + 26, ox + 200, oy + 26, 'b = 100 mm'))
  b.push(mech5DDim(ox + 216, oy, ox + 216, oy - 160, 'h = 80 mm'))
  /* the sign map of xy on the right */
  b.push(mech5DLine(560, 230, 700, 230, c54.faint, 1.6))
  b.push(mech5DLine(630, 150, 630, 310, c54.faint, 1.6))
  b.push(mech5DTxt(655, 208, '+', 16, c54.teal, 'middle', '700'))
  b.push(mech5DTxt(605, 208, '−', 16, c54.red, 'middle', '700'))
  b.push(mech5DTxt(605, 268, '+', 16, c54.teal, 'middle', '700'))
  b.push(mech5DTxt(655, 268, '−', 16, c54.red, 'middle', '700'))
  b.push(mech5DTxt(630, 140, 'the sign map of xy', 11.5, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(630, 336, 'quarters I and III pay positive,', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(630, 354, 'II and IV pay negative.', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(420, 52, 'the product of inertia prices every element by its coordinates', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(420, 74, 'Ixy = ∫xy dA — the rectangle 100×80 about its corner axes: b²h²/4 = 16,000,000 mm⁴', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(420, 438, 'closure by the product-PA: Ixy = 0 + 8000·50·40 = 16,000,000 mm⁴, exact', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 460, 'The definition of the product of inertia: a 100 by 80 millimetre rectangle on corner axes with one shaded element paying its coordinates product; Ixy equals the integral of x times y over the area and equals 16,000,000 mm⁴ for this rectangle', b.join(''))
}

/* F2 — the symmetry law: mirror twins cancel, pairwise */
const mech5DF2 = (): string => {
  const b: string[] = []
  const cx = 280, cy = 220
  /* the rectangle and its centroidal axes */
  b.push(mech5DRect(cx - 100, cy - 80, 200, 160, c54.panel, c54.ink, 2))
  b.push(mech5DLine(110, cy, 450, cy, c54.tealInk, 2, '7 5'))
  b.push(mech5DLine(cx, 80, cx, 106, c54.tealInk, 2, '7 5'))
  b.push(mech5DLine(cx, 134, cx, 360, c54.tealInk, 2, '7 5'))
  /* a mirror pair: (+30, +25) and (−30, +25) mm from the centre */
  const px = cx + 60, py = cy - 50, qx = cx - 60
  b.push(mech5DRect(px - 6, py - 6, 12, 12, c54.amber, c54.ink, 1.2))
  b.push(mech5DRect(qx - 6, py - 6, 12, 12, c54.orange, c54.ink, 1.2))
  b.push(mech5DTxt(px + 42, py + 4, '+xy dA', 11, c54.amber, 'start', '700'))
  b.push(mech5DTxt(qx - 62, py + 4, '−xy dA', 11, c54.orange, 'end', '700'))
  b.push(mech5DPill(cx, 120, 'every element has a mirror twin: +xy dA − xy dA = 0', c54.teal))
  /* the two axis choices, priced */
  b.push(mech5DPill(280, 376, 'centroidal axes: Ixy = 0 — the symmetry law', c54.teal))
  b.push(mech5DPill(560, 200, 'corner axes: Ixy = 16,000,000 mm⁴', c54.amber))
  b.push(mech5DTxt(560, 230, 'the SAME rectangle: the product belongs', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(560, 246, 'to the AXES, not to the shape', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(420, 48, 'the symmetry law: an axis of symmetry forces Ixy = 0', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(420, 70, 'the 100×80 rectangle about its centroidal axes — every element at (x, y) has a twin at (−x, y)', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(420, 404, 'the product-PA keeps the books: Ixy = Ixy_c + A·x̄·ȳ = 0 + 8000·50·40 = 16,000,000 mm⁴ about the corner', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 420, 'The symmetry law for products of inertia: the 100 by 80 millimetre rectangle about centroidal axes with a mirror pair of elements cancelling, centroidal product zero, corner product 16,000,000 mm⁴', b.join(''))
}

/* F3 — the triangle: the sign flip told honestly (corner +, centroidal −) */
const mech5DF3 = (): string => {
  const b: string[] = []
  const s = 1.3
  /* LEFT panel: corner axes, scale 1.3 px/mm — legs 120 on x, 90 on y */
  const ox1 = 120, oy1 = 360
  b.push(mech5DArrow(ox1, oy1, 330, oy1, c54.ink, 2))
  b.push(mech5DArrow(ox1, oy1, ox1, 170, c54.ink, 2))
  b.push(mech5DPoly(`${ox1},${oy1} ${ox1 + 120 * s},${oy1} ${ox1},${oy1 - 90 * s}`, c54.panel, c54.ink, 2))
  const g1x = ox1 + 40 * s, g1y = oy1 - 30 * s /* centroid (40, 30) mm */
  b.push(mech5DDot(g1x, g1y, c54.amber, 4.5))
  b.push(mech5DTxt(g1x + 74, g1y - 6, 'A = 5400, x̄ = 40, ȳ = 30', 10.5, c54.amber, 'start', '700'))
  b.push(mech5DDim(ox1, oy1 + 18, ox1 + 120 * s, oy1 + 18, 'b = 120 mm'))
  b.push(mech5DDim(ox1 - 16, oy1, ox1 - 16, oy1 - 90 * s, 'h = 90 mm'))
  b.push(mech5DTxt(198, 128, 'corner axes', 12, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(198, 147, 'Ixy = +4,860,000 mm⁴', 11.5, c54.teal, 'middle', '700'))
  b.push(mech5DTxt(198, 164, 'Ixy = b²h²/24', 10.5, c54.mid, 'middle'))
  /* RIGHT panel: centroidal axes through the same triangle */
  const ox2 = 450, oy2 = 360
  const g2x = ox2 + 40 * s, g2y = oy2 - 30 * s /* (502, 321) */
  b.push(mech5DPoly(`${ox2},${oy2} ${ox2 + 120 * s},${oy2} ${ox2},${oy2 - 90 * s}`, c54.white, c54.ink, 2))
  b.push(mech5DLine(390, g2y, 640, g2y, c54.tealInk, 2, '7 5'))
  b.push(mech5DLine(g2x, 236, g2x, 362, c54.tealInk, 2, '7 5'))
  b.push(mech5DDot(g2x, g2y, c54.amber, 4.5))
  b.push(mech5DTxt(528, 128, 'centroidal axes', 12, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(528, 147, 'Ixy = −1,620,000 mm⁴', 11.5, c54.red, 'middle', '700'))
  b.push(mech5DTxt(528, 164, 'Ixy = −b²h²/72 — the sign flips', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(528, 378, 'the same triangle, axes moved to the centroid', 10.5, c54.mid, 'middle'))
  b.push(mech5DTxt(380, 52, 'the right triangle: the sign flip told honestly', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(380, 74, 'legs 120 on x and 90 on y — the corner product is positive, the centroidal product is negative', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(380, 412, 'closure: −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ — the product-PA explains the flip exactly', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(760, 440, 'The sign flip of a right triangle with legs 120 and 90 millimetres: the product of inertia is plus 4,860,000 mm⁴ about the corner axes and minus 1,620,000 mm⁴ about the centroidal axes', b.join(''))
}

/* F4 — rotation of axes: theta = 30 deg about the corner, the trio and the invariants */
const mech5DF4 = (): string => {
  const b: string[] = []
  const ox = 150, oy = 350, s = 1.6
  /* the rectangle and the original axes */
  b.push(mech5DRect(ox, oy - 128, 160, 128, c54.panel, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, 400, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 150, c54.ink, 2))
  b.push(mech5DTxt(406, oy + 4, 'x', 11.5, c54.ink, 'start', '700'))
  b.push(mech5DTxt(ox - 10, 154, 'y', 11.5, c54.ink, 'end', '700'))
  /* the rotated axes at 30 deg */
  b.push(mech5DArrow(ox, oy, ox + 0.866 * 240, oy - 0.5 * 240, c54.teal, 2.4))
  b.push(mech5DArrow(ox, oy, ox - 0.5 * 150, oy - 0.866 * 150, c54.teal, 1.8))
  b.push(mech5DTxt(ox + 0.866 * 240 + 8, oy - 0.5 * 240 - 4, 'x′', 11.5, c54.teal, 'start', '700'))
  b.push(mech5DTxt(ox - 0.5 * 150 - 8, oy - 0.866 * 150 - 4, 'y′', 11.5, c54.teal, 'end', '700'))
  b.push(mech5DArc(ox, oy, 64, 0, Math.PI / 6, c54.amber, 2))
  b.push(mech5DTxt(ox + 86 * Math.cos(Math.PI / 12) + 6, oy - 86 * Math.sin(Math.PI / 12) + 4, 'θ = 30°', 11.5, c54.amber, 'start', '700'))
  b.push(mech5DPill(290, 176, 'the circle doubles every angle: 2θ = 60°', c54.orange))
  /* the ledger of the 30 deg readings */
  b.push(mech5DBadge(470, 130, '1', c54.teal))
  b.push(mech5DTxt(492, 134, 'Ix′ = 5,610,260.206116', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 170, '2', c54.orange))
  b.push(mech5DTxt(492, 174, 'Iy′ = 38,123,073.127218', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 210, '3', c54.amber))
  b.push(mech5DTxt(492, 214, 'Ixy′ = 3,843,078.061835', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 250, '4', c54.green))
  b.push(mech5DTxt(492, 254, 'sum fixed: 43,733,333.33 mm⁴', 11.5, c54.ink, 'start'))
  b.push(mech5DBadge(470, 290, '5', c54.red))
  b.push(mech5DTxt(492, 294, 'det fixed too: Ix·Iy − Ixy²', 11.5, c54.ink, 'start'))
  b.push(mech5DTxt(370, 52, 'rotation of axes about the corner: θ = 30°', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(370, 74, 'the transformation trio mixes all three entries — the two invariants never move', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(370, 434, 'substitution check: 5,610,260.206116 + 38,123,073.127218 = 43,733,333.33 mm⁴ = Ix + Iy ✓', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 460, 'Rotation of axes by 30 degrees about the corner of the 100 by 80 rectangle: the transformed values 5610260.206116, 38123073.127218 and 3843078.061835 mm⁴ with the sum and determinant invariants intact', b.join(''))
}

/* F5 — Mohr's circle for inertia, TRUE TO SCALE from the engine numbers (1 px = 200,000 mm⁴) */
const mech5DF5 = (): string => {
  const b: string[] = []
  const k = 200000, cx = 280, cy = 240
  const R = 16704490.414257 / k /* 83.522 px */
  const x1 = cx + (17066666.666667 - 21866666.666667) / k /* 256 */
  const y1 = cy - 16000000 / k /* 160 */
  const x30 = cx + (5610260.206116 - 21866666.666667) / k /* 198.7 */
  const y30 = cy - 3843078.061835 / k /* 220.8 */
  const x45 = cx + (5866666.666667 - 21866666.666667) / k /* 200 */
  const y45 = cy - (-4800000) / k /* 264 */
  const xImax = cx + R, xImin = cx - R
  /* axes */
  b.push(mech5DArrow(170, cy, 455, cy, c54.mid, 1.6))
  b.push(mech5DArrow(cx, 350, cx, 128, c54.mid, 1.6))
  b.push(mech5DTxt(462, cy + 4, 'I', 11.5, c54.mid, 'start', '700'))
  b.push(mech5DTxt(cx + 10, 134, 'Ixy′', 11.5, c54.mid, 'start', '700'))
  /* the circle, the diameter, the radius to the x-point, the 2-theta arc */
  b.push(mech5DCirc(cx, cy, R, 'none', c54.teal, 3))
  b.push(mech5DLine(xImin, cy, xImax, cy, c54.faint, 1.3, '6 5'))
  b.push(mech5DLine(cx, cy, x1, y1, c54.faint, 1.4, '4 4'))
  b.push(mech5DArc(cx, cy, R, 1.86279, Math.PI, c54.red, 2.2, '5 4'))
  /* the plotted points */
  b.push(mech5DDot(cx, cy, c54.amber, 4.5))
  b.push(mech5DBadge(247, 148, '1', c54.amber))
  b.push(mech5DBadge(325, 314, '2', c54.orange))
  b.push(mech5DBadge(225, 215, '3', c54.teal))
  b.push(mech5DBadge(235, 262, '4', c54.red))
  b.push(mech5DDot(xImax, cy, c54.green, 5))
  b.push(mech5DDot(xImin, cy, c54.green, 5))
  b.push(mech5DTxt(xImax + 9, cy - 4, 'Imax', 10.5, c54.green, 'start', '700'))
  b.push(mech5DTxt(xImin - 9, cy + 12, 'Imin', 10.5, c54.green, 'end', '700'))
  /* the legend of readings */
  b.push(mech5DTxt(550, 108, 'readings (mm⁴)', 11, c54.ink, 'start', '700'))
  b.push(mech5DBadge(532, 128, '1', c54.amber))
  b.push(mech5DTxt(550, 124, 'x-face point (Ix, Ixy)', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 140, '(17,066,666.666667, 16,000,000)', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 170, '2', c54.orange))
  b.push(mech5DTxt(550, 166, 'y-face point (Iy, −Ixy)', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 182, '(26,666,666.666667, −16,000,000)', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 212, '3', c54.teal))
  b.push(mech5DTxt(550, 208, 'the 30° reading', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 224, '(5,610,260.206116, 3,843,078.061835)', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 254, '4', c54.red))
  b.push(mech5DTxt(550, 250, 'the 45° read', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 266, 'Ix′ = Imean − Ixy = 5,866,666.666667', 10, c54.mid, 'start'))
  b.push(mech5DBadge(532, 296, '5', c54.green))
  b.push(mech5DTxt(550, 292, 'principal ends', 10, c54.ink, 'start'))
  b.push(mech5DTxt(550, 308, 'Imax = 38,571,157.080923', 10, c54.mid, 'start'))
  b.push(mech5DTxt(550, 324, 'Imin = 5,162,176.252410', 10, c54.mid, 'start'))
  b.push(mech5DTxt(380, 48, 'Mohr’s circle for inertia — drawn true to scale', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(380, 70, 'centre Imean = 21,866,666.666667 mm⁴, radius R = 16,704,490.414257 mm⁴; 1 px = 200,000 mm⁴', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(380, 440, 'axes rotated θ move the radius 2θ the same way round — 2θ₁ = 73.300757° lands the x-point on Imin', 11.5, c54.ink, 'middle', '600'))
  b.push(mech5DTxt(380, 458, 'half way (2θ = 90°) sits the 45° read: Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴', 11.5, c54.mid, 'middle'))
  return mech5DSvg(760, 470, 'Mohr circle for inertia drawn true to scale: centre 21,866,666.666667, radius 16,704,490.414257 mm⁴, with the x and y face points, the 30 degree reading, the 45 degree read and the principal ends plotted', b.join(''))
}

/* F6 — the unequal-leg composite: products add, part by part */
const mech5DF6 = (): string => {
  const b: string[] = []
  const s = 2.2, ox = 150, oy = 430
  /* part 1: 100 x 80 at the corner; part 2: 40 x 30 on top-right */
  b.push(mech5DArrow(ox, oy, 500, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 160, c54.ink, 2))
  b.push(mech5DRect(ox, oy - 80 * s, 100 * s, 80 * s, c54.panel, c54.ink, 2))
  b.push(mech5DRect(ox + 100 * s, oy - 110 * s, 40 * s, 30 * s, c54.white, c54.ink, 2))
  b.push(mech5DBadge(ox + 50 * s, oy - 40 * s, '1', c54.amber))
  b.push(mech5DBadge(ox + 120 * s, oy - 95 * s, '2', c54.orange))
  b.push(mech5DDim(ox, oy + 18, ox + 100 * s, oy + 18, '100 mm'))
  b.push(mech5DDim(ox + 150, oy, ox + 150, oy - 80 * s, '80 mm'))
  b.push(mech5DDim(ox + 100 * s, oy - 110 * s - 12, ox + 140 * s, oy - 110 * s - 12, '40 mm'))
  /* the ledger */
  b.push(mech5DBadge(512, 134, '1', c54.amber))
  b.push(mech5DTxt(530, 130, '100×80 at the corner: A = 8000', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(530, 146, 'Ixy = 0 + 8000·50·40 = 16,000,000', 10.5, c54.mid, 'start'))
  b.push(mech5DBadge(512, 186, '2', c54.orange))
  b.push(mech5DTxt(530, 182, '40×30 top-right: A = 1200', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(530, 198, 'Ixy = 0 + 1200·120·95 = 13,680,000', 10.5, c54.mid, 'start'))
  b.push(mech5DPill(560, 236, 'Σ Ixy = 29,680,000 mm⁴', c54.teal))
  b.push(mech5DTxt(530, 272, 'Ix = 27,986,666.666667 mm⁴', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(530, 290, 'Iy = 44,106,666.666667 mm⁴', 10.5, c54.ink, 'start'))
  b.push(mech5DTxt(370, 48, 'the unequal-leg angle: products add part by part', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(370, 70, 'corner axes; each rectangle owns zero product of its own — symmetry kills it, the shift revives it', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(370, 467, '16,000,000 + 13,680,000 = 29,680,000 mm⁴ — the shift terms pay the whole product', 12, c54.ink, 'middle', '600'))
  return mech5DSvg(740, 470, 'The unequal-leg angle composite at corner axes: a 100 by 80 rectangle plus a 40 by 30 rectangle with centroids at 50 by 40 and 120 by 95 millimetres, products summing to 29,680,000 mm⁴', b.join(''))
}

/* ---- exercise solution figures ---- */

/* ExMohr — E12's Mohr back-solve, true to scale (1 px = 250,000 mm⁴) */
const mech5DExMohr = (): string => {
  const b: string[] = []
  const k = 250000, cx = 250, cy = 230
  const R = 16704490.414257 / k /* 66.818 px */
  const xa = cx + (17066666.666667 - 21866666.666667) / k /* 230.8 */
  const ya = cy - 16000000 / k /* 166 */
  const x45 = cx + (5866666.666667 - 21866666.666667) / k /* 186 */
  const y45 = cy - (-4800000) / k /* 249.2 */
  const xImax = cx + R, xImin = cx - R
  b.push(mech5DArrow(150, cy, 400, cy, c54.mid, 1.6))
  b.push(mech5DArrow(cx, 330, cx, 130, c54.mid, 1.6))
  b.push(mech5DTxt(406, cy + 4, 'I', 11.5, c54.mid, 'start', '700'))
  b.push(mech5DTxt(cx + 8, 348, 'Ixy′', 11.5, c54.mid, 'start', '700'))
  b.push(mech5DCirc(cx, cy, R, 'none', c54.teal, 3))
  /* the radius to the x-point with its right-triangle legs */
  b.push(mech5DLine(cx, cy, xa, ya, c54.ink, 1.8))
  b.push(mech5DLine(xa, ya, xa, cy, c54.red, 1.4, '4 4'))
  b.push(mech5DLine(xa, cy, cx, cy, c54.red, 1.4, '4 4'))
  b.push(mech5DTxt(242, ya - 20, 'Ixy = 16,000,000', 10.5, c54.red, 'end', '700'))
  b.push(mech5DTxt((xa + cx) / 2, cy + 16, 'Δ = 4,800,000', 10.5, c54.red, 'middle', '700'))
  b.push(mech5DDot(cx, cy, c54.amber, 4.5))
  b.push(mech5DDot(xa, ya, c54.amber, 5))
  b.push(mech5DTxt(xa - 9, ya - 6, 'x-point', 10.5, c54.ink, 'end', '700'))
  b.push(mech5DDot(xImax, cy, c54.green, 5))
  b.push(mech5DDot(xImin, cy, c54.green, 5))
  b.push(mech5DTxt(xImax + 9, cy - 4, 'Imax', 10.5, c54.green, 'start', '700'))
  b.push(mech5DTxt(xImin - 9, cy - 4, 'Imin', 10.5, c54.green, 'end', '700'))
  b.push(mech5DDot(x45, y45, c54.amber, 5))
  b.push(mech5DPill(200, 320, '45°: Ix′ = Imean − Ixy = 5,866,666.666667', c54.red))
  b.push(mech5DTxt(320, 44, 'Ex12 — the Mohr circle back-solve, true to scale', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(320, 64, '1 px = 250,000 mm⁴ — centre 21,866,666.666667, x-point (17,066,666.666667, 16,000,000)', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(320, 400, 'R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴', 11.5, c54.ink, 'middle', '600'))
  b.push(mech5DTxt(320, 418, 'Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴ — the determinant invariant rides along', 11.5, c54.mid, 'middle'))
  return mech5DSvg(640, 430, 'The exercise Mohr circle back-solve drawn true to scale: the radius to the x point forms a right triangle of legs 4,800,000 and 16,000,000, giving R 16,704,490.414257 and the principal pair 38,571,157.080923 and 5,162,176.252410 mm⁴', b.join(''))
}

/* ExComp — E10's unequal-leg angle priced part by part (1 px = 2 mm) */
const mech5DExComp = (): string => {
  const b: string[] = []
  const s = 2.0, ox = 150, oy = 390
  b.push(mech5DArrow(ox, oy, 500, oy, c54.ink, 2))
  b.push(mech5DArrow(ox, oy, ox, 130, c54.ink, 2))
  b.push(mech5DTxt(506, oy + 4, 'x', 11.5, c54.ink, 'start', '700'))
  b.push(mech5DTxt(ox - 10, 134, 'y', 11.5, c54.ink, 'end', '700'))
  b.push(mech5DRect(ox, oy - 80 * s, 100 * s, 80 * s, c54.panel, c54.ink, 2))
  b.push(mech5DRect(ox + 100 * s, oy - 110 * s, 40 * s, 30 * s, c54.white, c54.ink, 2))
  b.push(mech5DBadge(ox + 50 * s, oy - 40 * s, '1', c54.amber))
  b.push(mech5DBadge(ox + 120 * s, oy - 95 * s, '2', c54.orange))
  b.push(mech5DDim(ox, oy + 22, ox + 100 * s, oy + 22, '100 mm'))
  b.push(mech5DDim(ox + 100 * s, oy - 110 * s - 12, ox + 140 * s, oy - 110 * s - 12, '40 mm'))
  b.push(mech5DBadge(500, 134, '1', c54.amber))
  b.push(mech5DTxt(518, 130, 'A = 8000, x̄·ȳ = 50·40', 10, c54.ink, 'start'))
  b.push(mech5DTxt(518, 146, 'Ixy = 16,000,000 mm⁴', 10, c54.mid, 'start'))
  b.push(mech5DBadge(500, 186, '2', c54.orange))
  b.push(mech5DTxt(518, 182, 'A = 1200, x̄·ȳ = 120·95', 10, c54.ink, 'start'))
  b.push(mech5DTxt(518, 198, 'Ixy = 13,680,000 mm⁴', 10, c54.mid, 'start'))
  b.push(mech5DPill(520, 240, 'Σ Ixy = 29,680,000 mm⁴', c54.teal))
  b.push(mech5DTxt(518, 276, 'Ix = 27,986,666.666667', 10, c54.ink, 'start'))
  b.push(mech5DTxt(518, 292, 'Iy = 44,106,666.666667', 10, c54.ink, 'start'))
  b.push(mech5DTxt(320, 44, 'Ex10 — the unequal-leg angle, priced part by part', 13, c54.ink, 'middle', '700'))
  b.push(mech5DTxt(320, 64, '1 px = 2 mm — corner axes; each part owns zero product, the shifts pay everything', 11.5, c54.teal, 'middle', '600'))
  b.push(mech5DTxt(320, 432, '16,000,000 + 13,680,000 = 29,680,000 mm⁴; Ix = 27,986,666.666667, Iy = 44,106,666.666667 mm⁴', 11.5, c54.ink, 'middle', '600'))
  return mech5DSvg(640, 444, 'The exercise unequal-leg angle composite at corner axes: part one pays 16,000,000 and part two 13,680,000 mm⁴ of product, summing to 29,680,000 with Ix 27,986,666.666667 and Iy 44,106,666.666667 mm⁴', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks504: Block[] = [
  { kind: 'para', text: 'Chapter 5 has so far priced every shape with two numbers per axis — the second moments Ix and Iy — plus the parallel-axis theorem to carry them between frames. One entry of the inertia table has been quietly missing: the PRODUCT of inertia, the mixed second moment that measures how an area splits its weight between the x and y axes together. Ix and Iy are built from squares, so they can never go negative; the product is built from the coordinates themselves, x·y, so it carries a SIGN and can be zero, positive or negative. The 100×80 workhorse rectangle of this chapter, hung from its corner axes, owns Ix = 17,066,666.666667 mm⁴ and Iy = 26,666,666.666667 mm⁴ — and a third number, Ixy = 16,000,000 mm⁴, that those two never mention. That third number decides where the principal axes point, and this lesson is about finding it, killing it, reviving it, rotating it and finally drawing it as a circle.' },
  { kind: 'para', text: 'The plan is mechanical and honest. Section 1 defines the product, proves the symmetry law — an axis of symmetry forces Ixy = 0 — and pairs it with the product-parallel-axis identity, the closure that moves a product between parallel frames. Section 2 feeds the triangle and the quarter circle through the same mill and tells the sign story honestly: the triangle’s centroidal product is −1,620,000 mm⁴, negative where the rectangle’s is zero, and the quarter circle’s is −1,080,666.281119 mm⁴. Section 3 rotates the axes and derives the transformation trio, then checks it against the two invariants no rotation can touch. Section 4 solves tan 2θ = −2Ixy/(Ix−Iy) = 10/3 exactly and reads the principal pair Imax = 38,571,157.080923 and Imin = 5,162,176.252410 mm⁴ — substituting first and trusting no root on reputation. Section 5 draws Mohr’s circle for inertia to scale and takes the 45° shortcut read. Section 6 composites: the unequal-leg angle pays 29,680,000 mm⁴ of product part by part, and the Z-section teaches which symmetries kill products and which do not.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston file the product of inertia with Mohr’s circle for inertia at the back of the moments-of-inertia chapter, and Hibbeler runs the same trio — transformation equations, principal axes, Mohr’s circle — as one inseparable package. The staple questions: state why an axis of symmetry is principal; rotate Ix, Iy, Ixy through a given angle; find the principal angles and principal moments; read a Mohr circle drawn to scale. Every one is priced in this lesson from the same corner-axes rectangle, and the Z-section trap — a centre of symmetry does NOT zero the product — is a standing examiner’s favourite.' },
  { kind: 'figure', caption: 'The definition sketch — each element pays its coordinates: Ixy = ∫xy dA over the 100×80 rectangle about the corner axes is b²h²/4 = 16,000,000 mm⁴, and the product-PA closure 0 + 8000·50·40 lands on it exactly', svg: mech5DF1() },
]

/* ================= SECTION 1 — definition, symmetry law, product-PA ================= */
const sec1Blocks504: Block[] = [
  { kind: 'heading', text: 'The definition, the symmetry law, and the product-parallel-axis identity' },
  { kind: 'para', text: 'Define it once, cleanly: the product of inertia of a plane area about a pair of x-y axes is $I_{xy} = \\int xy\\, dA$ — the same element-by-element bookkeeping that built Ix from y² and Iy from x², but with the raw coordinates multiplied instead of squared. That one change of diet changes everything. Squares are never negative, so Ix and Iy always exceed zero; the product xy flips sign whenever an element sits on the other side of either axis, so Ixy is a SIGNED number that can vanish — and, as section 4 will show, it is exactly the term that vanishes when the axes are right. The units are mm⁴ like every second moment, and the price is paid coordinate by coordinate: an element far out on the diagonal pays heavily, an element on either axis pays nothing, because its x or its y is zero. For the 100×80 rectangle standing on its corner axes, the integral prices every element positive (the whole rectangle sits in the sign map’s plus-plus quarter) and the total comes to b²h²/4 = 16,000,000 mm⁴ — derived by integration below, not quoted.' },
  { kind: 'derivation', title: 'The rectangle’s product by integration', statement: 'Show that the 100×80 rectangle about its corner axes has Ixy = b²h²/4 = 16,000,000 mm⁴.', steps: [
    { label: 'Set up the double integral', explanation: 'The definition prices every element at its coordinates: Ixy = ∫∫xy dy dx taken over 0 ≤ x ≤ 100 and 0 ≤ y ≤ 80 — the whole rectangle sits in the first quadrant, so every contribution is positive.' },
    { label: 'Integrate in y first', explanation: 'The inner integral ∫₀ʰ x·y dy = x·h²/2 — each vertical strip pays x times half the height squared, the strip’s own weighted average of y.', formula: '\\int_0^{h} x\\,y\\,dy = \\tfrac{x h^2}{2}' },
    { label: 'Integrate in x', explanation: 'What remains is ∫₀ᵇ (x·h²/2) dx = b²h²/4. The result is symmetric in b and h, as any product of the two dimensions should be.', formula: '\\int_0^{b} \\tfrac{x h^2}{2}\\,dx = \\tfrac{b^2 h^2}{4}' },
    { label: 'Price the register rectangle', explanation: '100²·80²/4 = 16,000,000 mm⁴ — and the product-parallel-axis closure confirms it independently: 0 + 8000·50·40 = 16,000,000 mm⁴, exact to the digit.' },
  ], result: 'Ixy = b²h²/4 = 16,000,000 mm⁴ about the corner axes — the largest product the rectangle owns, and one the symmetry law will kill the moment the axes move to the centroid.' },
  { kind: 'para', text: 'The symmetry law is the cheapest theorem in the chapter and the most used. STATE it plainly: if an area has an axis of symmetry, the product of inertia about any pair of axes made of that line and a perpendicular line is ZERO. The mechanism is the mirror twin. Take the 100×80 rectangle about the centroidal axes through its centre: every element at (+x, +y) has an exact twin at (−x, +y), same area, mirrored coordinate; their products are +xy dA and −xy dA and they cancel PAIRWISE, not on average — the whole integral is a perfect cancellation, element by element, so Ixy = 0 identically, no integration needed. The same argument zeroes the product about ANY symmetric configuration: the circle about any centroidal diameter pair, the I-section about its web-and-flange axes, the T-section of section 5.1 about its vertical axis of symmetry. And the corollary is the reason the law matters: an axis of symmetry is automatically a PRINCIPAL axis (section 4), because a principal axis is precisely one about which the product vanishes.' },
  { kind: 'figure', caption: 'The symmetry law at work — about the centroidal axes every element at (x, y) owns a twin at (−x, y) and the products cancel pairwise: Ixy = 0, while the SAME rectangle on its corner axes pays 0 + 8000·50·40 = 16,000,000 mm⁴', svg: mech5DF2() },
  { kind: 'para', text: 'Moving a product between parallel frames needs a theorem too, and it is the product-parallel-axis identity: $I_{xy} = I_{xy,c} + A\\,\\bar{x}\\,\\bar{y}$, where Ixy_c is the product about the parallel centroidal axes and (x̄, ȳ) is the centroid’s position in the working frame. The proof is the same expansion that built the parallel-axis theorem for moments — substitute x = x_c + x̄, y = y_c + ȳ into ∫xy dA and watch the cross terms collapse into the centroidal definition — but the SHAPE of the result differs in a way that rewards attention. The moments’ theorem adds ONE shift per moment (A·d²); the product’s adds ONE shift total, the single term A·x̄·ȳ, with no own-term rescue: if the shifts are big the product is big, even when the centroidal product is zero. The register rectangle shows the identity doing honest bookkeeping in both directions: from the centroidal frame, 0 + 8000·50·40 = 16,000,000 mm⁴ lands exactly on the corner value derived by integration; from the corner frame backwards, 16,000,000 − 8000·50·40 = 0 recovers the symmetry law. One identity, two frames, zero doubt.' },
  { kind: 'formula', name: 'the product of inertia', latex: 'I_{xy} = \\int xy\\, dA', note: 'the signed mixed second moment; rectangle 100×80 about its corner axes: b²h²/4 = 16,000,000 mm⁴.' },
  { kind: 'formula', name: 'the product-parallel-axis identity', latex: 'I_{xy} = I_{xy,c} + A\\,\\bar{x}\\,\\bar{y}', note: 'one shift, no own-term rescue; the rectangle’s closure 0 + 8000·50·40 = 16,000,000 mm⁴ is exact.' },
]

/* ================= SECTION 2 — the triangle and the quarter circle: signs ================= */
const sec2Blocks504: Block[] = [
  { kind: 'heading', text: 'The triangle and the quarter circle: products carry signs' },
  { kind: 'para', text: 'The rectangle was the polite case: every element in one sign quadrant, product positive, nothing cancelled. The right triangle is where the sign stops being decoration. Stand the register’s triangle on the same corner axes — 120 along x, 90 along y, hypotenuse from (120, 0) to (0, 90) — and integrate xy dA over it: the corner value comes to b²h²/24 = 4,860,000 mm⁴, one sixth of the circumscribing rectangle’s b²h²/4, because the triangle is the rectangle with the upper-right half shaved off and that half owned the biggest coordinates. Now move to the centroidal axes. The centroid sits at (b/3, h/3) = (40, 30) in the corner frame, the area is 5400 mm², and the product-PA identity reorganises the books: Ixy_corner = Ixy_c + A·x̄·ȳ, so Ixy_c = 4,860,000 − 5400·40·30 = 4,860,000 − 6,480,000 = −1,620,000 mm⁴. The engine reports the centroidal product as a NEGATIVE number — −b²h²/72 = −1,620,000 mm⁴ in closed form — and the prose says so, because the minus is the information. A negative product says the area’s weight sits against the xy sense of the frame: enough of the triangle lies where x·y is small relative to the shifted origin that the cancellation overshoots.' },
  { kind: 'figure', caption: 'The sign flip, told honestly — the 120×90 right triangle owns Ixy = +4,860,000 mm⁴ (b²h²/24) about the corner axes and Ixy = −1,620,000 mm⁴ (−b²h²/72) about its centroidal axes; the closure −1,620,000 + 5400·40·30 = 4,860,000 exact', svg: mech5DF3() },
  { kind: 'example', title: 'The triangle, end to end', steps: [
    'Corner axes: integrate xy dA over the triangle — Ixy = b²h²/24 = 120²·90²/24 = 4,860,000 mm⁴.',
    'Centroid row: A = 120×90/2 = 5400 mm², at (x̄, ȳ) = (40, 30) in the corner frame.',
    'Shift term: A·x̄·ȳ = 5400·40·30 = 6,480,000 mm⁴ — bigger than the corner value itself.',
    'Product-PA backwards: Ixy_c = 4,860,000 − 6,480,000 = −1,620,000 mm⁴ = −b²h²/72 — the sign flips, honestly reported.',
    'Closure check: −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ ✓ — the identity closes to the digit.',
  ], answer: 'Ixy_corner = 4,860,000 mm⁴; Ixy_c = −1,620,000 mm⁴ — one triangle, two signs, both earned.' },
  { kind: 'para', text: 'The quarter circle completes the sign census with a curved boundary. About its corner axes — the two straight radii — the product integrates to r⁴/8; at r = 90 that is 8,201,250 mm⁴. The centroidal move subtracts the shift A·x̄·ȳ, and for the quarter disc both centroid coordinates are the familiar 4r/3π: A = π·90²/4 = 6,361.725124 mm², x̄ = ȳ = 4·90/3π = 38.197186 mm, so the shift is A·x̄·ȳ = 29,160,000/π = 9,281,916.281119 mm⁴ — larger than the corner value, and the centroidal product lands NEGATIVE again: 8,201,250 − 9,281,916.281119 = −1,080,666.281119 mm⁴. The pattern across the register is now complete and worth stating as a law of thumb: every first-quadrant shape standing on its corner axes owns a POSITIVE corner product; the centroidal product is zero exactly when symmetry provides the cancellation, and negative whenever the shift term outbids the corner value — which it does for the triangle and the quarter disc, and does not for shapes whose centroid sits low enough in the corner frame.' },
  { kind: 'table', caption: 'the register’s product table — every value pinned or closed-form exact', head: ['shape', 'axes', 'Ixy (mm⁴)', 'how'], rows: [
    ['rectangle 100×80', 'corner', '16,000,000', 'b²h²/4, by integration'],
    ['rectangle 100×80', 'centroidal', '0', 'symmetry law: mirror twins cancel'],
    ['triangle 120×90', 'corner', '4,860,000', 'b²h²/24'],
    ['triangle 120×90', 'centroidal', '−1,620,000', '−b²h²/72; PA: 4,860,000 − 6,480,000'],
    ['quarter circle r = 90', 'corner', '8,201,250', 'r⁴/8'],
    ['quarter circle r = 90', 'centroidal', '−1,080,666.281119', 'PA: 8,201,250 − 29,160,000/π'],
  ] },
]

/* ================= SECTION 3 — rotation of axes and the two invariants ================= */
const sec3Blocks504: Block[] = [
  { kind: 'heading', text: 'Rotating the axes: the transformation trio and the two invariants' },
  { kind: 'para', text: 'Loads do not respect the axes you happened to draw, so the inertia table must be portable under rotation — and the product is the reason the portability is interesting. Rotate the axes about the SAME origin by an angle θ measured counterclockwise from x to x′, so an element at (x, y) reports to the new frame as x′ = x cosθ + y sinθ and y′ = y cosθ − x sinθ. Integrating the definitions in the new frame turns every entry into a MIX of all three old entries: Ix′ drags in Ix, Iy and Ixy alike, Iy′ gets the complementary mix, and Ixy′ gets the difference plus the product. Nothing is lost and nothing invented — the three numbers are one tensor wearing three coats, and the trio of transformation equations is the tailor. The corner-axes rectangle at θ = 30° is the worked instance this lesson carries everywhere: Ix′ = 5,610,260.206116 mm⁴, Iy′ = 38,123,073.127218 mm⁴, Ixy′ = 3,843,078.061835 mm⁴, each derived below and each checked against the invariants.' },
  { kind: 'derivation', title: 'The transformation trio, derived', statement: 'Derive Ix′, Iy′ and Ixy′ for axes rotated by θ about a common origin.', steps: [
    { label: 'Rotate the coordinates', explanation: 'An element at (x, y) sits at (x′, y′) = (x cosθ + y sinθ, y cosθ − x sinθ) in the rotated frame — the rotation matrix applied element-wise.', formula: "x' = x\\cos\\theta + y\\sin\\theta, \\quad y' = y\\cos\\theta - x\\sin\\theta" },
    { label: 'Square y′ and integrate', explanation: 'Ix′ = ∫(y cosθ − x sinθ)² dA expands into Ix cos²θ + Iy sin²θ − 2Ixy sinθ cosθ; halving the angles with the double-angle identities packs it into the standard form.', formula: "I_{x'} = \\tfrac{I_x + I_y}{2} + \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta" },
    { label: 'The complementary mix', explanation: 'Iy′ = ∫(x cosθ + y sinθ)² dA gives the same expression with the cos2θ term flipped — and adding the two collapses the angle terms entirely, which is the first invariant staring back.' },
    { label: 'The product mixes the difference', explanation: 'x′y′ integrates to (Ix − Iy)/2·sin2θ + Ixy·cos2θ: the product is rebuilt from the moment DIFFERENCE and its own old value — which is why setting it to zero solves for the principal angle in section 4.', formula: "I_{x'y'} = \\tfrac{I_x - I_y}{2}\\sin 2\\theta + I_{xy}\\cos 2\\theta" },
  ], result: 'The trio prices any rotated frame from (Ix, Iy, Ixy) alone — with the sum Ix + Iy and the determinant Ix·Iy − Ixy² standing untouched at every angle.' },
  { kind: 'para', text: 'Run the numbers once, slowly. The corner rectangle owns Ix = 17,066,666.666667 mm⁴, Iy = 26,666,666.666667 mm⁴, Ixy = 16,000,000 mm⁴; at θ = 30° the doubled angle is 60°, cos 2θ = 0.5, sin 2θ = 0.8660254. The mean is (Ix + Iy)/2 = 21,866,666.666667 and the half-difference is (Ix − Iy)/2 = −4,800,000, so Ix′ = 21,866,666.666667 − 2,400,000 − 13,856,406.460551 = 5,610,260.206116 mm⁴; Iy′ lands on 38,123,073.127218 mm⁴; and Ixy′ = −4,800,000·0.8660254 + 16,000,000·0.5 = 3,843,078.061835 mm⁴. Now the checks that make the arithmetic trustworthy rather than lucky. The SUM is invariant: 5,610,260.206116 + 38,123,073.127218 = 43,733,333.33 mm⁴, the same total the original pair owned. The DETERMINANT is invariant: Ix·Iy − Ixy² comes to 199,111,111,111,111 mm⁸ — about 1.991111×10¹⁴ — before the rotation and after it, to the tolerance the engine checks. Every rotation is bookkeeping among three entries with two receipts; if your trio breaks either receipt, the slip is in your arithmetic, not the theory.' },
  { kind: 'figure', caption: 'The rotation at work — θ = 30° about the corner carries the trio to Ix′ = 5,610,260.206116, Iy′ = 38,123,073.127218, Ixy′ = 3,843,078.061835 mm⁴, while the sum 43,733,333.33 mm⁴ and the determinant never move', svg: mech5DF4() },
  { kind: 'para', text: 'One special angle deserves a bookmark before the circle arrives. At θ = 45° the doubled angle is 90°, so cos 2θ = 0 and sin 2θ = 1, and the trio collapses to one-line reads: Ix′ = Imean − Ixy = 21,866,666.666667 − 16,000,000 = 5,866,666.666667 mm⁴, Ixy′ = (Ix − Iy)/2 = −4,800,000 mm⁴, and Iy′ = Imean + Ixy = 37,866,666.666667 mm⁴. Notice what the 45° frame does to the product: it rebuilds it entirely from the moment difference, sign and all — the product and the half-difference have, in a precise sense, exchanged jobs. Section 5’s Mohr circle is nothing more than this collapse drawn as geometry, and the 45° read is its most quoted shortcut.' },
  { kind: 'formula', name: 'the rotation trio', latex: "I_{x'} = \\tfrac{I_x + I_y}{2} + \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta, \\quad I_{y'} = \\tfrac{I_x + I_y}{2} - \\tfrac{I_x - I_y}{2}\\cos 2\\theta + I_{xy}\\sin 2\\theta, \\quad I_{x'y'} = \\tfrac{I_x - I_y}{2}\\sin 2\\theta + I_{xy}\\cos 2\\theta", note: 'θ = 30° on the corner rectangle: 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴.' },
]

/* ================= SECTION 4 — principal axes ================= */
const sec4Blocks504: Block[] = [
  { kind: 'heading', text: 'Principal axes: where the product vanishes' },
  { kind: 'para', text: 'Among all the frames sharing an origin there is one pair of directions with a claim to special status: the PRINCIPAL axes, the pair about which the product of inertia is zero and the two moments sit at their extremes. The definition is one line of algebra — set Ixy′ = 0 in the transformation trio — and it hands over tan 2θ = −2Ixy/(Ix − Iy). For the corner rectangle that is tan 2θ = −2·16,000,000/(17,066,666.666667 − 26,666,666.666667) = −32,000,000/(−9,600,000) = 10/3 EXACTLY, a rational number the engine pins with pride. The doubled angle is 2θ = 73.300757°, so the first principal direction sits at θ₁ = 36.650378° from the corner x-axis, and its partner rides the perpendicular at 126.650378°. Everything else about the principal frame follows from two derived quantities: the mean Imean = (Ix + Iy)/2 = 21,866,666.666667 mm⁴, and the radius R = √((Ix − Iy)/2)² + Ixy² = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴ — the amplitude bound on how far any rotated moment can swing from the mean.' },
  { kind: 'derivation', title: 'The principal moments from the amplitude bound', statement: 'Show that the extreme moments are Imean ± R, with R = √((Ix − Iy)/2)² + Ixy².', steps: [
    { label: 'Write the swing from the mean', explanation: 'The rotation formula rearranges to Ix′ − Imean = (Ix − Iy)/2·cos 2θ − Ixy·sin 2θ — a cosine and a sine blended with fixed coefficients.', formula: "I_{x'} - I_{\\text{mean}} = \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta" },
    { label: 'Bound the blend', explanation: 'Any blend A·cos φ + B·sin φ swings between −√(A² + B²) and +√(A² + B²); here A = (Ix − Iy)/2 = −4,800,000 and B = Ixy = 16,000,000, so the amplitude is R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.' },
    { label: 'Locate the extremes', explanation: 'The extremum condition dIx′/dθ = 0 is exactly tan 2θ = −2Ixy/(Ix − Iy) — the principal-angle equation again; substituting the root back puts cos and sin in ratio 3 : 10 and the swing lands on −R, then +R a quarter turn later.' },
    { label: 'Name the pair', explanation: 'Imax = Imean + R = 38,571,157.080923 mm⁴ and Imin = Imean − R = 5,162,176.252410 mm⁴ — and their product, Imax·Imin = 199,111,111,111,111 mm⁸, reproduces the determinant invariant exactly, as it must.' },
  ], result: 'Imean = 21,866,666.666667 mm⁴, R = 16,704,490.414257 mm⁴, Imax = 38,571,157.080923 mm⁴, Imin = 5,162,176.252410 mm⁴ — the principal set about the corner, with the determinant invariant intact.' },
  { kind: 'para', text: 'Now the honesty clause, because the formula’s first root does not always mean what newcomers assume. Substitute θ₁ = 36.650378° back into the rotation formulas — the engine does, and so should you — and Ix′ lands on Imean − R = 5,162,176.252410 mm⁴: the first root here carries the MINIMUM, not the maximum. There is no paradox, only bookkeeping: with Iy > Ix and Ixy positive, tilting counterclockwise by 36.650378° aligns x′ with the rectangle’s slimmest direction, and the MAXIMUM, Imax = 38,571,157.080923 mm⁴, waits on the perpendicular axis at 126.650378°. The lesson is a habit, not a fact: solve tan 2θ, then SUBSTITUTE and label the roots by what they carry. The determinant closes the case at the principal frame too — Imax·Imin = 199,111,111,111,111 mm⁸ ≈ 1.991111×10¹⁴ mm⁸ matches the corner-frame determinant — and the sum is still 43,733,333.33 mm⁴. Two invariants, one principal set, zero ambiguity.' },
  { kind: 'example', title: 'The principal set, end to end', steps: [
    'Inputs: Ix = 17,066,666.666667, Iy = 26,666,666.666667, Ixy = 16,000,000 mm⁴ about the corner.',
    'Principal angle: tan 2θ = −2·16,000,000/(−9,600,000) = 10/3 = 3.333333 exactly; 2θ = 73.300757°, θ₁ = 36.650378°.',
    'Mean and radius: Imean = 21,866,666.666667 mm⁴; R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.',
    'Substitute θ₁: Ix′ = Imean − R = 5,162,176.252410 mm⁴ — the first root carries the MINIMUM.',
    'The partner axis at 126.650378° carries Imax = Imean + R = 38,571,157.080923 mm⁴.',
    'Invariants: the sum stays 43,733,333.33 mm⁴ and Imax·Imin = 199,111,111,111,111 mm⁸ = the determinant ✓.',
  ], answer: 'θ₁ = 36.650378° carries Imin = 5,162,176.252410 mm⁴; Imax = 38,571,157.080923 mm⁴ sits at 126.650378°.' },
  { kind: 'callout', tone: 'warn', title: 'The traps, priced', text: 'Assuming the first root of tan 2θ is Imax — here it is Imin; substitute, always. Dropping the 2 in tan 2θ or reading 2θ as the answer: 73.300757° is twice the angle you want, and θ₁ = 36.650378° is the direction. Calculator in the wrong mode: 10/3 fed to a radians-mode arctan quietly returns 1.2793. And the quietest trap: principal axes belong to an ORIGIN. This set is about the CORNER; the centroidal principal axes of the same rectangle are its symmetry axes (Ixy_c = 0 already), a different and much easier question. Say which origin you mean, or the numbers are unanchored.' },
  { kind: 'para', text: 'The symmetry corollary now pays off. For the rectangle about its CENTROIDAL axes, the symmetry law already reported Ixy_c = 0, so the centroidal frame is principal as it stands: the principal moments there are just the centroidal moments Ix = 4,266,666.666667 and Iy = 6,666,666.666667 mm⁴, and the principal directions are the rectangle’s own edges. The corner frame needed a genuine rotation because the shift term 8000·50·40 had pumped a product into a frame that owned none. Every shape, at every origin, owns exactly two principal directions, 90° apart; the only question is how far the working frame sits from them, and the product Ixy is that distance, measured in mm⁴.' },
]

/* ================= SECTION 5 — Mohr's circle for inertia ================= */
const sec5Blocks504: Block[] = [
  { kind: 'heading', text: 'Mohr’s circle for inertia: the picture that remembers the algebra' },
  { kind: 'para', text: 'The transformation trio has a hidden shape: feed it a running angle and the three outputs trace a circle. Plot each frame as a point — the x-frame at (Ix, Ixy), the y-frame at (Iy, −Ixy) — and every rotated frame lands on the circle through those two points, whose centre sits on the I-axis at Imean and whose radius is R. For the corner rectangle: plot the x-point at (17,066,666.666667, 16,000,000), the y-point at (26,666,666.666667, −16,000,000), and the geometry hands you centre Imean = 21,866,666.666667 mm⁴ and radius R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴ — the same pair section 4 earned by algebra, now read off a drawing. The doubling law is the circle’s working rule: rotating the AXES by θ moves the radius point by 2θ the same way round, which is why the principal ends (where the circle crosses the I-axis, product zero) sit 2θ₁ = 73.300757° of circle-travel from the x-point, while the axes themselves moved only 36.650378°.' },
  { kind: 'figure', caption: 'Mohr’s circle for inertia, drawn true to scale from the engine numbers — centre 21,866,666.666667, radius 16,704,490.414257 mm⁴, 1 px = 200,000 mm⁴; the x-point (17,066,666.666667, 16,000,000), the 30° reading, the 45° read and the principal ends all plotted', svg: mech5DF5() },
  { kind: 'para', text: 'Read it like an engineer, with coordinates. The x-point sits 4,800,000 mm⁴ LEFT of the centre (because Ix < Imean) and 16,000,000 mm⁴ ABOVE it (because Ixy is positive), so its radius makes the angle 180° − 73.300757° = 106.699243° with the positive I-axis. March counterclockwise along the circle by the doubled principal angle 73.300757° and the point lands on the I-axis at the LOW end: Imin = 5,162,176.252410 mm⁴ — the circle agrees with section 4’s substitution, root by root. Keep marching to the other crossing and Imax = 38,571,157.080923 mm⁴ waits there. The 45° read is the circle’s shortcut prize: 2θ = 90° of travel from the x-point lands the point directly BELOW the centre’s level minus the product — Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴, Ixy′ = (Ix − Iy)/2 = −4,800,000 mm⁴, with Iy′ = 37,866,666.666667 mm⁴ diametrically opposite. One arc, three answers, no calculator trigonometry beyond the doubling.' },
  { kind: 'para', text: 'Why trust the picture? Because it IS the algebra, parametrised. The x-coordinate of a radius point at angle φ is Imean + R·cos φ, which is the rotation formula wearing a costume, and the doubling law is just the double-angle identity made visible: the trio mixes cos 2θ and sin 2θ, so the natural parameter on the circle is 2θ. The invariants, which the algebra guarded as receipts, become properties of the drawing: the centre cannot move because the sum Ix + Iy fixes it, and the radius cannot change because the determinant fixes Imax·Imin = Imean² − R². That is why Mohr’s circle is safe in an exam even when drawn freehand — the worst that can happen is a sloppy scale, never a wrong structure. This lesson’s figure is drawn to scale regardless: 1 px = 200,000 mm⁴, the radius 83.52 px, every plotted point a pinned number.' },
]

/* ================= SECTION 6 — composites and judgement ================= */
const sec6Blocks504: Block[] = [
  { kind: 'heading', text: 'Composites: the unequal-leg angle, the Z-section, and the judgement' },
  { kind: 'para', text: 'Products composite exactly the way moments did in section 5.3 — split, price, sum — with one twist that makes the work LIGHTER: every rectangular part owns ZERO centroidal product of its own, because each rectangle is symmetric about its own centroidal axes. The whole composite product is therefore the sum of shift terms, A·x̄·ȳ per part, each evaluated in the working frame. The register’s unequal-leg angle stands on the corner axes: a 100×80 rectangle (A = 8000, centroid at (50, 40)) plus a 40×30 rectangle on top-right (A = 1200, centroid at (120, 95)). Part one pays 0 + 8000·50·40 = 16,000,000 mm⁴; part two pays 0 + 1200·120·95 = 13,680,000 mm⁴; the angle’s product is 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact — and there is no minus to keep track of, because every part sits in the first quadrant of the corner frame. The same split prices the moments: Ix = 17,066,666.666667 + 90,000 + 10,830,000 = 27,986,666.666667 mm⁴ and Iy = 26,666,666.666667 + 160,000 + 17,280,000 = 44,106,666.666667 mm⁴.' },
  { kind: 'example', title: 'The unequal-leg angle, end to end', steps: [
    'Part 1, the 100×80 leg: A = 8000 mm², centroid (50, 40); own product 0 by symmetry; shift 8000·50·40 = 16,000,000 mm⁴.',
    'Part 2, the 40×30 leg: A = 1200 mm², centroid (120, 95); own product 0 by symmetry; shift 1200·120·95 = 13,680,000 mm⁴.',
    'Sum the products: Ixy = 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact.',
    'Sum the moments: Ix = 17,066,666.666667 + (40·30³/12 + 1200·95²) = 27,986,666.666667 mm⁴; Iy = 26,666,666.666667 + (30·40³/12 + 1200·120²) = 44,106,666.666667 mm⁴.',
    'Ready for section 4’s machinery: tan 2θ = −2·29,680,000/(27,986,666.666667 − 44,106,666.666667) = 3.682382 for this angle’s own principal read (worked in the exercises).',
  ], answer: 'Ixy = 29,680,000 mm⁴; Ix = 27,986,666.666667 mm⁴; Iy = 44,106,666.666667 mm⁴ — the shift terms paid everything.' },
  { kind: 'figure', caption: 'The unequal-leg composite at the corner axes — part 1 pays 16,000,000, part 2 pays 1200·120·95 = 13,680,000 mm⁴, and the sum 29,680,000 mm⁴ carries Ix = 27,986,666.666667 and Iy = 44,106,666.666667 mm⁴ with it', svg: mech5DF6() },
  { kind: 'para', text: 'The Z-section delivers the lesson’s sharpest edge: a centre of symmetry is NOT an axis of symmetry. Build a Z from three rectangles about the common centroid — a 12×90 web standing on both centroidal axes, plus two 60×12 flanges whose centroids sit at (+36, +51) and (−36, −51) — and price the product part by part. The web contributes zero twice over: its own symmetry kills its product, and it rides ON the centroidal axes so its shift is zero. Each flange also owns zero product of its own — but the shifts do not cancel, and here is the trap: point symmetry maps (x, y) to (−x, −y), and the product of a flipped element is (−x)(−y)·dA = +xy·dA, the SAME sign. The two flanges pay 720·36·51 = 1,321,920 mm⁴ each, ADDING to Ixy = 2,643,840 mm⁴. The moment sums come to Ix = 729,000 + 2·(8,640 + 1,872,720) = 4,491,720 mm⁴ and Iy = 12,960 + 2·(216,000 + 933,120) = 2,311,200 mm⁴, and the section’s principal read follows the by-now-familiar route: tan 2θ = −2·2,643,840/2,180,520 = −2.424963, 2θ = −67.589853°, θ = −33.794927°, with Imean = 3,401,460 mm⁴ and R = √(1,090,260² + 2,643,840²) = 2,859,817.618870 mm⁴ — and notice the aim has flipped: a negative tangent means the first root here carries the MAXIMUM, Imax = 6,261,277.618870 mm⁴, with Imin = 541,642.381130 mm⁴ perpendicular. Only the axis kind of symmetry forces Ixy = 0; the Z has none, and pays for it.' },
  { kind: 'para', text: 'The judgement, then, is short. The product matters wherever the load does not respect a symmetry axis: unsymmetric bending of a Z-purlin, the shear centre of an angle, the stress read on a beam whose neutral axis is not perpendicular to its plane of loading — all of chapter-level consequences that begin with a nonzero Ixy and the principal axes that tame it. You may ignore the product, guilt-free, whenever an axis of symmetry is in play — any doubly or singly symmetric section about its symmetry pair needs none of this machinery, because the symmetry law has already zeroed it and named the principal axes for you. And when the numbers must be produced: define Ixy = ∫xy dA, kill it with symmetry where symmetry exists, move it with Ixy = Ixy_c + A·x̄·ȳ frame to frame, rotate it with the trio, and check the sum and the determinant at every step. Four tools, two receipts, one circle — that is the whole territory, and every number in it came from the engine, not from memory.' },
]


/* ================= TERMS ================= */
const termsBlocks504: Block[] = [
  { kind: 'terms', items: [
    { term: 'product of inertia', def: 'the signed mixed second moment Ixy = ∫xy dA, in mm⁴ like every second moment; the 100×80 rectangle owns 16,000,000 mm⁴ about its corner axes and 0 about its centroidal axes.' },
    { term: 'symmetry law', def: 'an axis of symmetry forces Ixy = 0 about that line and any perpendicular: every element at (x, y) has a twin at (−x, y) and the products cancel pairwise; the corollary — a symmetry axis is automatically principal.' },
    { term: 'product-parallel-axis identity', def: 'Ixy = Ixy_c + A·x̄·ȳ — one shift term, no own-term rescue; the rectangle’s closure 0 + 8000·50·40 = 16,000,000 mm⁴ and the triangle’s −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ both close exact.' },
    { term: 'rotation of axes', def: 'the transformation trio: Ix′ = Imean + (Ix−Iy)/2·cos2θ − Ixy·sin2θ, Iy′ the complement, Ixy′ = (Ix−Iy)/2·sin2θ + Ixy·cos2θ; at θ = 30° the corner rectangle reads 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴.' },
    { term: 'invariants of the inertia matrix', def: 'the two receipts no rotation can break: the sum Ix + Iy fixed at 43,733,333.33 mm⁴ for the corner rectangle, and the determinant Ix·Iy − Ixy² fixed at 199,111,111,111,111 mm⁸ (≈ 1.991111×10¹⁴).' },
    { term: 'principal axes', def: 'the frame in which Ixy′ = 0 and the moments are extreme; for the corner rectangle tan 2θ = −2Ixy/(Ix−Iy) = 10/3 exactly, 2θ = 73.300757°, θ₁ = 36.650378° — and the first root carries the MINIMUM here, by substitution, not by hope.' },
    { term: 'principal moments of inertia', def: 'Imean = 21,866,666.666667 mm⁴ plus-or-minus the radius R = 16,704,490.414257 mm⁴: Imax = 38,571,157.080923 and Imin = 5,162,176.252410 mm⁴ about the corner; their product reproduces the determinant.' },
    { term: 'Mohr’s circle for inertia', def: 'the plot of (Ix, Ixy) and (Iy, −Ixy) with centre Imean and radius R; axes rotated θ move the point 2θ round the circle; the 45° shortcut read: Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴.' },
    { term: 'unequal-leg angle', def: 'an L-section whose legs differ, so no symmetry rescues it; the register’s 100×80 + 40×30 composite pays Ixy = 16,000,000 + 1200·120·95 = 29,680,000 mm⁴ about the corner axes, all of it shift terms.' },
    { term: 'point symmetry', def: 'the Z-section’s 180° symmetry about its centroid — and a trap with teeth: (−x)(−y) = +xy, so mirrored-flip elements ADD their products (Ixy = 2,643,840 mm⁴ for the worked Z); only an axis of symmetry zeroes the product.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks504: Block[] = [
  { kind: 'formula', name: 'the product of inertia', latex: 'I_{xy} = \\int xy\\, dA', note: 'signed, in mm⁴; rectangle 100×80 about corner axes: b²h²/4 = 16,000,000 mm⁴ by integration.' },
  { kind: 'formula', name: 'the product-parallel-axis identity', latex: 'I_{xy} = I_{xy,c} + A\\,\\bar{x}\\,\\bar{y}', note: 'one shift, no own-term rescue; closure 0 + 8000·50·40 = 16,000,000 mm⁴ exact.' },
  { kind: 'formula', name: 'the rotation trio', latex: "I_{x'} = \\tfrac{I_x + I_y}{2} + \\tfrac{I_x - I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta, \\quad I_{y'} = \\tfrac{I_x + I_y}{2} - \\tfrac{I_x - I_y}{2}\\cos 2\\theta + I_{xy}\\sin 2\\theta, \\quad I_{x'y'} = \\tfrac{I_x - I_y}{2}\\sin 2\\theta + I_{xy}\\cos 2\\theta", note: 'θ = 30° on the corner rectangle: 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴.' },
  { kind: 'formula', name: 'the principal angle', latex: '\\tan 2\\theta_p = -\\dfrac{2 I_{xy}}{I_x - I_y}', note: 'corner rectangle: −2·16,000,000/(17,066,666.666667 − 26,666,666.666667) = 10/3 exactly; 2θ₁ = 73.300757°, θ₁ = 36.650378°.' },
  { kind: 'formula', name: 'the principal moments', latex: 'I_{\\max,\\,\\min} = \\tfrac{I_x + I_y}{2} \\pm \\sqrt{\\left(\\tfrac{I_x - I_y}{2}\\right)^{2} + I_{xy}^{2}}', note: 'Imean = 21,866,666.666667, R = √(4,800,000² + 16,000,000²) = 16,704,490.414257; Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴.' },
  { kind: 'formula', name: 'the two invariants', latex: "I_x + I_y = I_{x'} + I_{y'}, \\qquad I_x I_y - I_{xy}^2 = \\text{fixed}", note: 'sum 43,733,333.33 mm⁴ and determinant 199,111,111,111,111 mm⁸ at every angle — the receipts that catch sign slips.' },
  { kind: 'formula', name: 'the closed forms worth memorising', latex: 'I_{xy} = \\tfrac{b^2 h^2}{4}\\;\\text{(rect, corner)}, \\quad \\tfrac{b^2 h^2}{24}\\;\\text{(tri, corner)}, \\quad \\tfrac{r^4}{8}\\;\\text{(quarter, corner)}', note: 'centroidal: 0, −b²h²/72, and r⁴/8 − 4r⁴/9π; the r = 90 quarter circle lands on −1,080,666.281119 mm⁴.' },
]

/* ================= QUIZ ================= */
const quizBlocks504: Block[] = [
  { kind: 'quiz', title: 'Check the machinery', items: [
    { q: 'The product of inertia of the 100×80 rectangle about its own CENTROIDAL axes is —',
      options: [
        'zero — every element at (x, y) has a mirror twin at (−x, y), and +xy dA cancels −xy dA pairwise',
        '16,000,000 mm⁴ — the corner value rides along unchanged under parallel-axis shifts',
        '8000·50·40 = 16,000,000 mm⁴ — the shift term survives any frame change',
        'positive but unknown without integration — symmetry says nothing about products',
      ], answer: 0,
      explain: 'The symmetry law is the mechanism, not a slogan: the mirror twin at (−x, y) carries product −xy dA and the cancellation is pairwise, element by element, so the integral is identically zero. Option 1 mistakes the CORNER-axes value (16,000,000 mm⁴) for the centroidal one, option 2 forgets that the shift term A·x̄·ȳ is added TO the centroidal value and only exists when the axes are displaced, and option 3 is simply false — symmetry is the one thing that can zero a product without any integration at all.' },
    { q: 'The product-parallel-axis identity Ixy = Ixy_c + A·x̄·ȳ, applied to the 100×80 rectangle (A = 8000 mm², centroid at (50, 40)), gives the CORNER value as —',
      options: [
        '16,000,000 + 16,000,000 = 32,000,000 mm⁴ — the shift doubles the corner value',
        '0 + 0 = 0 — the centroidal term always dominates the answer',
        '0 + 8000·50·40 = 16,000,000 mm⁴ — the centroidal product is zero by symmetry, so the shift term is the whole story',
        '8000·50·40/2 = 8,000,000 mm⁴ — the shift splits between the two axes',
      ], answer: 2,
      explain: 'The identity adds exactly ONE shift term, A·x̄·ȳ, to the centroidal product — and the rectangle’s centroidal product is 0 by the symmetry law, so the corner value is the shift alone: 0 + 8000·50·40 = 16,000,000 mm⁴, closing the integration result to the digit. Option 1 double-counts a value that was never in the centroidal frame, option 3 invents a halving the identity never licenses (moments split A·d² per axis, but a product has a single mixed shift), and option 2 ignores the shift entirely — the same error that would price the corner frame as if it were the centroidal one.' },
    { q: 'The right triangle (120 on x, 90 on y) about its CENTROIDAL axes: the product of inertia is —',
      options: [
        '+4,860,000 mm⁴ — the corner value, unchanged by the move to the centroid',
        '+1,620,000 mm⁴ — same sign as the corner value, smaller by a factor of three',
        'zero — every triangle has an axis of symmetry through its centroid',
        '−1,620,000 mm⁴ — the shift term 5400·40·30 = 6,480,000 outbids the corner value 4,860,000, and the sign flips honestly',
      ], answer: 3,
      explain: 'The product-PA identity runs backwards: Ixy_c = 4,860,000 − 6,480,000 = −1,620,000 mm⁴, which is the closed form −b²h²/72 with the minus carried openly — the shift term exceeds the corner value, so the centroidal product goes negative, and that negative is information about where the triangle’s weight sits. Option 0 confuses the two frames, option 1 keeps the wrong sign with the right magnitude (the classic half-learned flip), and option 2 is false on the law: a right triangle has NO axis of symmetry — only the rectangle’s mirror twins could zero anything here.' },
    { q: 'The corner-axes rectangle is rotated by θ = 30°. Which quantity is GUARANTEED unchanged?',
      options: [
        'Ix alone — a rotation only stirs the product term',
        'the sum Ix + Iy = 43,733,333.33 mm⁴ — and the determinant Ix·Iy − Ixy² with it; both receipts survive every angle',
        'Ixy alone — products never move under rotation of axes',
        'the radius of gyration about the x-axis — kx rides with Ix and is equally invariant',
      ], answer: 1,
      explain: 'The two invariants are the sum and the determinant: 5,610,260.206116 + 38,123,073.127218 still equals 43,733,333.33 mm⁴ after the 30° rotation, and Ix·Iy − Ixy² stays at 199,111,111,111,111 mm⁸ — they are the receipts that catch arithmetic slips. Option 0 is wrong because Ix itself moves to 5,610,260.206116 mm⁴ (a 67 percent drop), option 2 is the inverse error (Ixy′ = 3,843,078.061835 mm⁴, not 16,000,000), and option 4 smuggles in a quantity nobody promised: kx = √(Ix/A) moves whenever Ix moves, which is exactly what rotations do.' },
    { q: 'For the corner rectangle, tan 2θ = −2Ixy/(Ix−Iy) = 10/3 gives 2θ = 73.300757°. What does θ₁ = 36.650378° actually CARRY?',
      options: [
        'Imax = 38,571,157.080923 mm⁴ — the first root of the equation is always the maximum',
        'Ix unchanged at 17,066,666.666667 mm⁴ — the principal angle only relabels the product',
        'nothing in particular — Ixy = 0 follows automatically at any angle, so the number is decorative',
        'Imin = 5,162,176.252410 mm⁴ — substitute and check: the rotation formulas land on Imean − R; Imax rides the perpendicular axis at 126.650378°',
      ], answer: 3,
      explain: 'Substitution is the only honest labeller: at θ₁ = 36.650378° the rotation formulas give Ix′ = 21,866,666.666667 − 16,704,490.414257 = 5,162,176.252410 mm⁴ = Imean − R, so the first root carries the MINIMUM whenever Iy > Ix with Ixy positive, and the maximum waits at θ₁ + 90° = 126.650378°. Option 0 is the assumption the engine’s numbers refute, option 1 ignores that Ix itself rotates (the trio mixes all three entries), and option 2 misstates the definition — Ixy′ = 0 happens exactly at the principal angles, which is what makes them principal, not decorative.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks504: Block[] = [
  { kind: 'exercises', title: 'Work the machinery', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the rectangle by integration: the 100×80 rectangle stands on corner axes. Derive Ixy = b²h²/4 and price it, then confirm with the product-PA closure.', solution: [
        'Sol. One double integral over the first quadrant, then one shift-term check.',
        'Now, the definition: Ixy = ∫₀¹⁰⁰ ∫₀⁸⁰ x·y dy dx — every element sits in the plus-plus quarter, so nothing cancels.',
        'Then, the inner integral: ∫₀⁸⁰ x·y dy = x·80²/2 = 3200x per unit strip.',
        'So, the outer integral: ∫₀¹⁰⁰ 3200x dx = 1600·100² = 16,000,000 mm⁴ — which is b²h²/4 = 100²·80²/4.',
        'Check the closure: Ixy = Ixy_c + A·x̄·ȳ = 0 + 8000·50·40 = 16,000,000 mm⁴, exact to the digit.',
        'Hence, Ixy = 16,000,000 mm⁴ (= b²h²/4) about the corner axes — integration and the product-PA agree identically.',
      ], answer: 'Ixy = 16,000,000 mm⁴ (= b²h²/4), confirmed by 0 + 8000·50·40' },
      { q: 'Ex2 — the same rectangle about its centroidal axes: state Ixy and justify it in one sentence of mechanism, then say what the corner value 16,000,000 mm⁴ is made of.', solution: [
        'Sol. The symmetry law does the work; the product-PA explains where the corner value came from.',
        'Now, the mechanism: every element at (x, y) about the centroid has a mirror twin at (−x, y), and their products +xy dA and −xy dA cancel pairwise — so Ixy_c = 0 identically, no integration.',
        'Then, the corollary worth naming: the centroidal axes are therefore PRINCIPAL axes of the rectangle already.',
        'So, the corner value: Ixy_corner = Ixy_c + A·x̄·ȳ = 0 + 8000·50·40 = 16,000,000 mm⁴ — pure shift term, no own-product rescue.',
        'Hence, Ixy_c = 0 by the symmetry law, and the entire 16,000,000 mm⁴ belongs to the displacement A·x̄·ȳ.',
      ], answer: 'Ixy_c = 0 (symmetry law); corner Ixy = 0 + 8000·50·40 = 16,000,000 mm⁴' },
      { q: 'Ex3 — the triangle on corner axes: the right triangle with legs 120 on x and 90 on y. Price Ixy from the closed form and close the books with the product-PA.', solution: [
        'Sol. Corner value from b²h²/24, closure from the centroid row.',
        'Now, the closed form: Ixy = b²h²/24 = 120²·90²/24 = 4,860,000 mm⁴.',
        'Then, the centroid row: A = 120×90/2 = 5400 mm², sitting at (x̄, ȳ) = (40, 30) in the corner frame.',
        'So, the shift term: A·x̄·ȳ = 5400·40·30 = 6,480,000 mm⁴ — already bigger than the corner value.',
        'Hence, the closure: Ixy_c + 6,480,000 = 4,860,000, so Ixy_c = −1,620,000 mm⁴ — announced now, worked honestly in Ex4.',
      ], answer: 'Ixy = 4,860,000 mm⁴ (= b²h²/24); the closure forces Ixy_c = −1,620,000 mm⁴' },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the sign flip: the same 120×90 triangle about its CENTROIDAL axes. Compute Ixy_c two independent ways and reconcile the minus sign.', solution: [
        'Sol. Two routes, one negative number, no hiding.',
        'Now, route one, the closed form: Ixy_c = −b²h²/72 = −120²·90²/72 = −1,620,000 mm⁴.',
        'Then, route two, the product-PA backwards: Ixy_c = Ixy_corner − A·x̄·ȳ = 4,860,000 − 5400·40·30 = 4,860,000 − 6,480,000 = −1,620,000 mm⁴ ✓.',
        'So, the honest read: the shift term outbids the corner value, the cancellation overshoots, and the centroidal product is genuinely NEGATIVE — the area’s weight leans against the xy sense of the centroidal frame.',
        'Hence, Ixy_c = −1,620,000 mm⁴ (= −b²h²/72) on both routes — the sign flip is real, reported, and closed by −1,620,000 + 5400·40·30 = 4,860,000 exact.',
      ], answer: 'Ixy_c = −1,620,000 mm⁴ (= −b²h²/72), via both the closed form and the product-PA' },
      { q: 'Ex5 — the quarter circle: r = 90 about its corner axes (the two straight radii). Price Ixy = r⁴/8 and the centroidal product via the shift term.', solution: [
        'Sol. Corner value by the closed form, centroidal value by the product-PA.',
        'Now, the corner value: Ixy = r⁴/8 = 90⁴/8 = 8,201,250 mm⁴.',
        'Then, the centroid row: A = π·90²/4 = 6,361.725124 mm² with x̄ = ȳ = 4r/3π = 38.197186 mm.',
        'So, the shift: A·x̄·ȳ = 29,160,000/π = 9,281,916.281119 mm⁴ — bigger than the corner value, as with the triangle.',
        'Hence, Ixy_c = 8,201,250 − 9,281,916.281119 = −1,080,666.281119 mm⁴ — the quarter disc joins the negative-centroidal club.',
      ], answer: 'Ixy_corner = 8,201,250 mm⁴; Ixy_c = −1,080,666.281119 mm⁴' },
      { q: 'Ex6 — the unequal-leg angle’s product, part by part: the 100×80 rectangle at the corner plus a 40×30 rectangle on top-right (centroid at (120, 95)), corner axes. Price Ixy and explain why no minus appears.', solution: [
        'Sol. Split, price the shifts, sum — the own-products are all zero.',
        'Now, part 1: A = 8000 mm² at (50, 40); own centroidal product 0 by symmetry; shift 8000·50·40 = 16,000,000 mm⁴.',
        'Then, part 2: A = 40×30 = 1200 mm² at (120, 95); own product 0 by symmetry; shift 1200·120·95 = 13,680,000 mm⁴.',
        'So, the sum: Ixy = 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact.',
        'Hence, Ixy = 29,680,000 mm⁴ — and no minus appears because every part sits in the first quadrant of the corner frame, so every shift is positive.',
      ], answer: 'Ixy = 16,000,000 + 13,680,000 = 29,680,000 mm⁴, exact' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — rotate the corner rectangle’s axes by θ = 30°: run the transformation trio on Ix = 17,066,666.666667, Iy = 26,666,666.666667, Ixy = 16,000,000 mm⁴ and check both invariants.', solution: [
        'Sol. The trio at 2θ = 60°, then the two receipts.',
        'Now, the angles: cos 2θ = cos 60° = 0.5 and sin 2θ = sin 60° = 0.8660254; Imean = 21,866,666.666667 mm⁴; half-difference (Ix − Iy)/2 = −4,800,000 mm⁴.',
        'Then, Ix′ = 21,866,666.666667 − 4,800,000·0.5 − 16,000,000·0.8660254 = 5,610,260.206116 mm⁴.',
        'So, Iy′ = 21,866,666.666667 + 4,800,000·0.5 + 16,000,000·0.8660254 = 38,123,073.127218 mm⁴, and Ixy′ = −4,800,000·0.8660254 + 16,000,000·0.5 = 3,843,078.061835 mm⁴.',
        'Check the receipts: Ix′ + Iy′ = 43,733,333.33 mm⁴ = the original sum ✓, and the determinant Ix·Iy − Ixy² stays at 199,111,111,111,111 mm⁸ ✓.',
        'Hence, the 30° frame reads 5,610,260.206116 / 38,123,073.127218 / 3,843,078.061835 mm⁴, both invariants intact.',
      ], answer: 'Ix′ = 5,610,260.206116; Iy′ = 38,123,073.127218; Ixy′ = 3,843,078.061835 mm⁴' },
      { q: 'Ex8 — the 45° reading: θ = 45° on the same corner rectangle. Use the shortcut and confirm with the full trio.', solution: [
        'Sol. At 45° the doubled angle is 90°, and the trio collapses to one-line reads.',
        'Now, the collapse: cos 2θ = cos 90° = 0 and sin 2θ = sin 90° = 1.',
        'Then, Ix′ = Imean + (Ix − Iy)/2·0 − Ixy·1 = 21,866,666.666667 − 16,000,000 = 5,866,666.666667 mm⁴ — the shortcut Ix′ = Imean − Ixy.',
        'So, the companions: Ixy′ = (Ix − Iy)/2·1 + Ixy·0 = −4,800,000 mm⁴, and Iy′ = Imean + Ixy = 37,866,666.666667 mm⁴.',
        'Check the receipt: 5,866,666.666667 + 37,866,666.666667 = 43,733,333.33 mm⁴ = the invariant sum ✓.',
        'Hence, the 45° frame reads Ix′ = 5,866,666.666667, Ixy′ = −4,800,000, Iy′ = 37,866,666.666667 mm⁴ — the product and the half-difference have exchanged jobs.',
      ], answer: 'Ix′ = 5,866,666.666667 mm⁴ (= Imean − Ixy); Ixy′ = −4,800,000 mm⁴; Iy′ = 37,866,666.666667 mm⁴' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — the principal set about the corner: find tan 2θ, 2θ, θ₁, Imean, R, Imax and Imin for Ix = 17,066,666.666667, Iy = 26,666,666.666667, Ixy = 16,000,000 mm⁴ — and state, by substitution, which root carries the maximum.', solution: [
        'Sol. The principal equation, the mean and radius, then the substitution that labels the roots.',
        'Now, the angle: tan 2θ = −2·16,000,000/(17,066,666.666667 − 26,666,666.666667) = −32,000,000/(−9,600,000) = 10/3 = 3.333333 exactly; 2θ = 73.300757°, so θ₁ = 36.650378°.',
        'Then, the mean and radius: Imean = 21,866,666.666667 mm⁴ and R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.',
        'So, substitute θ₁: Ix′ = Imean − R = 5,162,176.252410 mm⁴ — the first root carries the MINIMUM, because Iy > Ix with Ixy positive.',
        'The partner axis at 126.650378° carries Imax = Imean + R = 38,571,157.080923 mm⁴.',
        'Check the receipt at the principal frame: Imax·Imin = 199,111,111,111,111 mm⁸ = the determinant invariant ✓.',
        'Hence, θ₁ = 36.650378° carries Imin = 5,162,176.252410 mm⁴ and Imax = 38,571,157.080923 mm⁴ sits at 126.650378°.',
      ], answer: 'tan 2θ = 10/3; θ₁ = 36.650378° carries Imin = 5,162,176.252410 mm⁴; Imax = 38,571,157.080923 mm⁴ at 126.650378°' },
      { q: 'Ex10 — the unequal-leg angle, full read: price Ix, Iy and Ixy for the corner-axes composite (the 100×80 leg plus the 40×30 leg with centroid at (120, 95)).', solution: [
        'Sol. Split into the two rectangles; every own-product is zero, every shift is positive.',
        'Now, the product: part 1 pays 8000·50·40 = 16,000,000 mm⁴ and part 2 pays 1200·120·95 = 13,680,000 mm⁴, so Ixy = 29,680,000 mm⁴ exact.',
        'Then, Ix: part 1 = 17,066,666.666667 mm⁴ (pinned), part 2 = 40·30³/12 + 1200·95² = 90,000 + 10,830,000, so Ix = 27,986,666.666667 mm⁴.',
        'So, Iy: part 1 = 26,666,666.666667 mm⁴ (pinned), part 2 = 30·40³/12 + 1200·120² = 160,000 + 17,280,000, so Iy = 44,106,666.666667 mm⁴.',
        'Hence, Ixy = 29,680,000 mm⁴, Ix = 27,986,666.666667 mm⁴, Iy = 44,106,666.666667 mm⁴ — the shift terms paid the whole product.',
        'See the split below: each part’s centroid row and its shift, summed in the ledger.',
      ], answer: 'Ixy = 29,680,000 mm⁴; Ix = 27,986,666.666667 mm⁴; Iy = 44,106,666.666667 mm⁴',
        figures: [{ caption: 'the Ex10 split, true to scale (1 px = 2 mm): 16,000,000 + 1200·120·95 = 29,680,000 mm⁴ of product, with Ix = 27,986,666.666667 and Iy = 44,106,666.666667 mm⁴', svg: mech5DExComp() }] },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the angle-section principal angle: from Ex10’s corner values (Ix = 27,986,666.666667, Iy = 44,106,666.666667, Ixy = 29,680,000 mm⁴), find tan 2θ, the principal angle and the principal moments — substituting to label the roots.', solution: [
        'Sol. The same four moves as Ex9, on the composite’s numbers.',
        'Now, the angle: tan 2θ = −2·29,680,000/(27,986,666.666667 − 44,106,666.666667) = −59,360,000/(−16,120,000) = 3.682382; 2θ = 74.806971°, so θ₁ = 37.403486°.',
        'Then, the mean and radius: Imean = (27,986,666.666667 + 44,106,666.666667)/2 = 36,046,666.666667 mm⁴; R = √(8,060,000² + 29,680,000²) = 30,754,934.563416 mm⁴.',
        'So, substitute θ₁: Ix′ lands on Imean − R = 5,291,732.103251 mm⁴ — the first root carries the MINIMUM again (the composite keeps the corner rectangle’s habit).',
        'The perpendicular axis at 127.403486° carries Imax = 36,046,666.666667 + 30,754,934.563416 = 66,801,601.230083 mm⁴.',
        'Hence, θ₁ = 37.403486° carries Imin = 5,291,732.103251 mm⁴; Imax = 66,801,601.230083 mm⁴ rides at 127.403486°.',
      ], answer: 'tan 2θ = 3.682382; θ₁ = 37.403486° carries Imin = 5,291,732.103251 mm⁴; Imax = 66,801,601.230083 mm⁴ at 127.403486°' },
      { q: 'Ex12 — the Mohr back-solve: a circle of inertia has centre 21,866,666.666667 mm⁴ and carries the x-point (17,066,666.666667, 16,000,000). Recover R, the principal pair, the principal angle, and the 45° read.', solution: [
        'Sol. The right triangle under the radius gives everything.',
        'Now, the legs: the x-point sits Δ = 17,066,666.666667 − 21,866,666.666667 = −4,800,000 mm⁴ from the centre horizontally and 16,000,000 mm⁴ vertically.',
        'Then, the radius: R = √(4,800,000² + 16,000,000²) = 16,704,490.414257 mm⁴.',
        'So, the principal pair: Imax = 21,866,666.666667 + 16,704,490.414257 = 38,571,157.080923 mm⁴ and Imin = 5,162,176.252410 mm⁴.',
        'The angle: the radius to the x-point makes 180° − 73.300757° = 106.699243° with the I-axis; rotating the radius clockwise by 106.699243° reaches Imax, so the axes rotate 53.349622° clockwise — the partner of θ₁ = 36.650378°.',
        'And the 45° read: 2θ = 90° of counterclockwise travel from the x-point lands Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴ with Ixy′ = −4,800,000 mm⁴.',
        'Hence, R = 16,704,490.414257 mm⁴, Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴, and the 45° read 5,866,666.666667 mm⁴.',
        'See the circle below: the radius triangle, the principal ends and the 45° point, drawn true to scale.',
      ], answer: 'R = 16,704,490.414257 mm⁴; Imax = 38,571,157.080923; Imin = 5,162,176.252410 mm⁴; 45° read Ix′ = 5,866,666.666667 mm⁴',
        figures: [{ caption: 'the Ex12 back-solve, true to scale (1 px = 250,000 mm⁴): the radius triangle 4,800,000 × 16,000,000 gives R = 16,704,490.414257 mm⁴, and the 45° point reads Ix′ = 5,866,666.666667 mm⁴', svg: mech5DExMohr() }] },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the Z-section’s symmetry read: a web 12×90 centred on the common centroid plus two 60×12 flanges whose centroids sit at (+36, +51) and (−36, −51). (a) Which parts own zero product and why; (b) price Ixy, Ix, Iy; (c) find the principal angle and moments; (d) state the law the section teaches.', solution: [
        'Sol. The point-symmetry trap, priced end to end.',
        'Now, (a): every rectangle owns zero centroidal product of its own by the symmetry law — and the web additionally rides ON the centroidal axes, so its shift is zero too; only the two flanges pay shifts.',
        'Then, (b), the product: the flange shifts are 720·36·51 = 1,321,920 mm⁴ each, and they ADD — because (−x)(−y) = +xy, point symmetry flips BOTH signs and the product survives — so Ixy = 2,643,840 mm⁴.',
        'The moments: Ix = 729,000 + 2·(8,640 + 1,872,720) = 4,491,720 mm⁴ and Iy = 12,960 + 2·(216,000 + 933,120) = 2,311,200 mm⁴.',
        'So, (c), the principal read: tan 2θ = −2·2,643,840/(4,491,720 − 2,311,200) = −2.424963; 2θ = −67.589853°, θ = −33.794927°; Imean = 3,401,460 mm⁴; R = √(1,090,260² + 2,643,840²) = 2,859,817.618870 mm⁴.',
        'Substitute θ: Ix′ lands on Imean + R = 6,261,277.618870 mm⁴ — the NEGATIVE tangent flips the aim, and the first root here carries the MAXIMUM; Imin = 541,642.381130 mm⁴ rides perpendicular.',
        'Hence, (d): a centre of symmetry is NOT an axis of symmetry — only the axis kind forces Ixy = 0, and the Z-section pays 2,643,840 mm⁴ for lacking one.',
      ], answer: 'Ixy = 2,643,840 mm⁴ (≠ 0); Ix = 4,491,720, Iy = 2,311,200 mm⁴; θ = −33.794927° carries Imax = 6,261,277.618870, Imin = 541,642.381130 mm⁴' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonMech504: Lesson = {
  id: 'mech-products-of-inertia-principal-axes',
  number: '5.4',
  title: 'Products of Inertia and Principal Axes',
  concepts: [
    'product of inertia',
    'symmetry law',
    'principal axes',
    'principal moments of inertia',
    'Mohr’s circle for inertia',
    'rotation of axes',
    'unequal-leg angle',
  ],
  objectives: [
    'Define the product of inertia Ixy = ∫xy dA as the signed mixed second moment, derive the 100×80 rectangle’s corner value b²h²/4 = 16,000,000 mm⁴ by integration, and state the symmetry law that zeroes it on centroidal axes',
    'Apply the product-parallel-axis identity Ixy = Ixy_c + A·x̄·ȳ as the moving crew: 0 + 8000·50·40 = 16,000,000 mm⁴ for the rectangle, −1,620,000 + 5400·40·30 = 4,860,000 mm⁴ for the 120×90 triangle, and 8,201,250 − 29,160,000/π = −1,080,666.281119 mm⁴ for the r = 90 quarter circle',
    'Run the rotation trio at θ = 30° on the corner rectangle: Ix′ = 5,610,260.206116, Iy′ = 38,123,073.127218, Ixy′ = 3,843,078.061835 mm⁴, verified against the two invariants (sum fixed at 43,733,333.33 mm⁴, determinant fixed at 199,111,111,111,111 mm⁸)',
    'Solve tan 2θ = −2Ixy/(Ix−Iy) = 10/3 for the principal axes about the corner: 2θ = 73.300757°, θ₁ = 36.650378°, Imean = 21,866,666.666667, R = 16,704,490.414257, Imax = 38,571,157.080923 and Imin = 5,162,176.252410 mm⁴ — substituting to learn which root is which',
    'Read Mohr’s circle for inertia true to scale: centre Imean, radius R, the 2θ doubling law, and the 45° shortcut Ix′ = Imean − Ixy = 5,866,666.666667 mm⁴',
    'Composite the product: the unequal-leg angle pays 16,000,000 + 1200·120·95 = 29,680,000 mm⁴ part by part, while the Z-section proves a centre of symmetry is not an axis of symmetry (Ixy = 2,643,840 mm⁴ ≠ 0)',
  ],
  prerequisites: ['mech-moments-of-inertia-parallel-axis', 'mech-centroids-by-composite-parts'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks504,
    ...sec1Blocks504,
    ...sec2Blocks504,
    ...sec3Blocks504,
    ...sec4Blocks504,
    ...sec5Blocks504,
    ...sec6Blocks504,
    ...termsBlocks504,
    ...formulaBlocks504,
    ...quizBlocks504,
    ...exerciseBlocks504,
  ],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'centroids-and-inertia',
  title: 'Centroids, Centre of Gravity and Moments of Inertia',
  summary:
    'Centroids of lines, areas and volumes by integration and by composite parts; centres of gravity and mass; the theorems of Pappus-Guldinus; then area moments of inertia — rectangular and polar, parallel-axis and radius of gyration, products of inertia and Mohr-style principal axes — the geometric treasury every later beam, column and rotation analysis draws from.',
  status: 'complete',
  lessons: [lessonMech501, lessonMech502, lessonMech503, lessonMech504],
  plannedLessons: [],
}
