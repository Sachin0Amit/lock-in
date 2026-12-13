/* part-mech601 — seat 6.1 'The Principle Stated and First Applied' (ENG RUN 11).
 * STAGED SEATS stub (v9.1 lever 5): the palette + font + helper family mech6A
 * are PRE-BUILT and must ride these names byte-identically — fill each section
 * const with content via Edit, never rename the helpers, never touch the export
 * (fill its concepts/objectives at the last stage). Every number rides the
 * 40 GREEN pins of scripts/pin_check_mech6.py at 6-dp exactly.
 * Staged saves: opening first, then sec1..sec6 prose, then terms + formula +
 * quiz + exercises (solutions carry figures), then the filled export. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c61 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f61 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech6ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6ATxt = (x: number, y: number, s: string, size = 13, color = c61.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f61}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6ALine = (x1: number, y1: number, x2: number, y2: number, color = c61.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6ACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6APoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6ADot = (x: number, y: number, color = c61.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech6AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c61.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech6AArrow = (x1: number, y1: number, x2: number, y2: number, color = c61.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech6AHatch = (x1: number, y1: number, x2: number, y2: number, color = c61.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech6ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c61.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech6ATxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech6ATxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour on the ring (r = 11 >= 10.5) */
const mech6ABadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c61.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f61}" font-size="11.5" fill="${c61.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* chip label: computed pill width, text never smaller than 10.5 (P17 floor 9.5) */
const mech6APill = (x: number, y: number, s: string, ring: string, ink = c61.ink, fill = c61.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f61}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
/* pivot pin: small light disc with dark ring + a ground hatch option */
const mech6APin = (x: number, y: number, r = 7, color = c61.ink): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c61.white}" stroke="${color}" stroke-width="2.2"/>` +
  `<circle cx="${x}" cy="${y}" r="2.4" fill="${color}"/>`

/* ==== FIGURES (all geometry computed from the pinned register; c61 only) ==== */

/* F1 — the bell crank AFD (W1): arms 80/120 mm true to scale (1.3 px/mm), P 900 vs W 600 */
const mech6AF1 = (): string => {
  const b: string[] = []
  /* pivot B at (330,230); effort arm BA 80 mm → 104 px left; load arm BC 120 mm → 156 px up */
  b.push(mech6ARect(226, 222, 104, 16, c61.panel, c61.ink, 2))   /* effort arm a = 80 */
  b.push(mech6ARect(322, 74, 16, 156, c61.panel, c61.ink, 2))    /* load arm b = 120 */
  b.push(mech6APin(330, 230))
  b.push(mech6ADot(226, 230, c61.ink, 4.5))
  b.push(mech6ADot(330, 74, c61.ink, 4.5))
  b.push(mech6ATxt(214, 252, 'A', 12, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(312, 224, 'B', 12, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(312, 66, 'C', 12, c61.ink, 'middle', '700'))
  b.push(mech6AArrow(226, 150, 226, 216, c61.amber, 2.4))
  b.push(mech6APill(150, 142, 'P = 900 N', c61.amber))
  b.push(mech6AArrow(338, 74, 404, 74, c61.orange, 2.4))
  b.push(mech6APill(408, 78, 'W = 600 N', c61.orange))
  b.push(mech6AArc(330, 230, 40, 1.65, 1.92, c61.teal, 1.6, '4 3'))
  b.push(mech6ATxt(386, 182, 'δθ', 11.5, c61.teal, 'middle', '700'))
  b.push(mech6ADim(226, 262, 330, 262, 'a = 80 mm'))
  b.push(mech6ADim(360, 74, 360, 230, 'b = 120 mm'))
  b.push(mech6APill(28, 318, 'δU: P·a·δθ − W·b·δθ = 0', c61.teal, c61.tealInk))
  b.push(mech6APill(28, 350, 'P × 80 = 600 × 120 → P = 900 N', c61.teal, c61.tealInk))
  b.push(mech6ATxt(560, 262, 'the pivot reaction at B', 11.5, c61.mid, 'start'))
  b.push(mech6ATxt(560, 280, 'does NO virtual work —', 11.5, c61.mid, 'start'))
  b.push(mech6ATxt(560, 298, 'it never boards the equation', 11.5, c61.mid, 'start'))
  return mech6ASvg(740, 380, 'The bell crank active-force diagram: effort arm 80 millimetres carrying 900 newtons down at A, load arm 120 millimetres carrying the 600 newton load at C, an imagined twist delta-theta at the pivot, and the work equation P times 80 equals 600 times 120 giving P equals 900 newtons', b.join(''))
}

/* F2 — the rod against smooth wall and floor (W2): l = 2 m, θ = 60°, W = 200 N, true to scale (150 px/m) */
const mech6AF2 = (): string => {
  const b: string[] = []
  /* floor y = 340, wall x = 620; A = (470,340), B = (620,80.2), C midspan = (545,210.1) */
  b.push(mech6ALine(360, 340, 660, 340, c61.ink, 2.5))
  b.push(mech6AHatch(372, 342, 648, 354, c61.mid, 12))
  b.push(mech6ALine(620, 60, 620, 340, c61.ink, 2.5))
  for (let y = 72; y <= 328; y += 26) b.push(mech6ALine(620, y, 630, y + 8, c61.mid, 1.4))
  b.push(mech6ALine(470, 340, 620, 80.2, c61.ink, 4))
  b.push(mech6ADot(470, 340, c61.ink, 5))
  b.push(mech6ADot(620, 80.2, c61.ink, 5))
  b.push(mech6ADot(545, 210.1, c61.ink, 4.5))
  b.push(mech6ATxt(456, 362, 'A', 12, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(636, 68, 'B', 12, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(528, 202, 'C', 12, c61.ink, 'middle', '700'))
  b.push(mech6AArrow(545, 214, 545, 274, c61.orange, 2.4))
  b.push(mech6APill(300, 216, 'W = 200 N at midspan', c61.orange))
  b.push(mech6AArrow(428, 340, 462, 340, c61.amber, 2.4))
  b.push(mech6APill(298, 330, 'P = 57.735 N', c61.amber))
  b.push(mech6AArc(470, 340, 46, 0, 1.0472, c61.teal, 1.6))
  b.push(mech6ATxt(486, 342, 'θ = 60°', 11.5, c61.teal, 'middle', '700'))
  b.push(mech6ADim(470, 378, 620, 378, 'l·cos θ = 1 m'))
  b.push(mech6ADim(652, 210.1, 652, 340, '0.866 m'))
  b.push(mech6APill(28, 90, 'x_A = l·cos θ (gap to wall)', c61.teal, c61.tealInk))
  b.push(mech6APill(28, 122, 'y_C = (l/2)·sin θ', c61.teal, c61.tealInk))
  b.push(mech6APill(28, 154, 'δU = P·l·sin θ·δθ − W·(l/2)·cos θ·δθ = 0', c61.teal, c61.tealInk))
  b.push(mech6ATxt(370, 414, 'smooth wall, smooth floor: both reactions ride for free — only P and W fill the work equation', 11.5, c61.ink, 'middle', '600'))
  return mech6ASvg(740, 430, 'A two metre rod leaning at 60 degrees against a smooth wall on a smooth floor with 200 newtons at midspan and a 57.735 newton horizontal effort at A pushing toward the wall, with the gap x A equals l cos theta and the height y C equals half l sin theta annotated', b.join(''))
}

/* F3 — the scissor linkage (W3): legs 60/180, handle links 40/30, true to scale (0.8 px/mm) */
const mech6AF3 = (): string => {
  const b: string[] = []
  /* θ = 65° pose: A(320,330) roller, E(360.6,330) fixed, F(340.3,286.5) cross pin,
     B(401.1,155.9) and C(279.5,155.9) on the platform; handle G(340.3,317.2), H(347.0,312.9) */
  b.push(mech6ALine(296, 330, 420, 330, c61.ink, 2.5))
  b.push(mech6AHatch(306, 332, 410, 344, c61.mid, 9))
  b.push(mech6ALine(320, 330, 401.1, 155.9, c61.ink, 3))     /* leg 1: A→B, 240 mm */
  b.push(mech6ALine(360.6, 330, 279.5, 155.9, c61.ink, 3))   /* leg 2: E→C, 240 mm */
  b.push(mech6ALine(320, 330, 347.0, 312.9, c61.amber, 2.6)) /* handle link: A→H, 40 mm */
  b.push(mech6ALine(360.6, 330, 340.3, 317.2, c61.amber, 2.6)) /* link E→G, 30 mm */
  b.push(mech6ALine(270, 155.9, 412, 155.9, c61.ink, 3))     /* platform */
  b.push(mech6ADot(320, 330, c61.ink, 4.5))
  b.push(mech6ADot(360.6, 330, c61.ink, 4.5))
  b.push(mech6APin(340.3, 286.5, 6))
  b.push(mech6ADot(401.1, 155.9, c61.ink, 4))
  b.push(mech6ADot(279.5, 155.9, c61.ink, 4))
  b.push(mech6ADot(340.3, 317.2, c61.amber, 3.5))
  b.push(mech6ADot(347.0, 312.9, c61.amber, 3.5))
  b.push(mech6ATxt(300, 334, 'A', 11, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(384, 334, 'E', 11, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(330, 280, 'F', 11, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(412, 150, 'B', 11, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(270, 150, 'C', 11, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(354, 306, 'H', 11, c61.ink, 'middle', '700'))
  b.push(mech6AArrow(340.3, 98, 340.3, 148, c61.orange, 2.4))
  b.push(mech6APill(288, 92, 'Q = 90 N', c61.orange))
  b.push(mech6AArrow(330.5, 286.5, 345.5, 310.5, c61.amber, 2.2))
  b.push(mech6APill(120, 280, 'P = 480 N', c61.amber))
  b.push(mech6APill(180, 306, 'a = 60 mm', c61.teal, c61.tealInk))
  b.push(mech6APill(436, 218, 'b = 180 mm', c61.teal, c61.tealInk))
  b.push(mech6APill(120, 240, 'c = 40 mm', c61.amber))
  b.push(mech6APill(452, 300, 'd = 30 mm', c61.amber))
  b.push(mech6APill(452, 92, 'P/Q = (c/d)(1 + b/a)', c61.teal, c61.tealInk))
  b.push(mech6APill(452, 124, ' = (40/30)(1 + 180/60) = 16/3 = 5.333333', c61.teal, c61.tealInk))
  b.push(mech6APill(452, 156, 'Q = 90 N → P = 480 N', c61.teal, c61.tealInk))
  b.push(mech6ATxt(370, 396, 'front legs 240 mm split 60/180 at the cross pin, handle links 40/30 — one scale, 0.8 px/mm', 11.5, c61.ink, 'middle', '600'))
  return mech6ASvg(740, 414, 'The scissor linkage drawn true to scale at 0.8 pixels per millimetre: two 240 millimetre legs split 60 and 180 at the cross pin, a 40 millimetre handle link with its pin at 30, the 90 newton load Q on the platform and the 480 newton effort P, with the ratio formula P over Q equals c over d times one plus b over a equal to sixteen thirds', b.join(''))
}

/* F4 — the virtual-displacement idea: one 1-DOF tick, ghost position, δr field */
const mech6AF4 = (): string => {
  const b: string[] = []
  b.push(mech6ALine(290, 290, 450, 290, c61.ink, 2.5))
  b.push(mech6AHatch(300, 292, 440, 304, c61.mid, 9))
  b.push(mech6ALine(370, 290, 250, 170, c61.ink, 5))
  b.push(mech6ALine(370, 290, 267.9, 154.5, c61.mid, 3.5, '7 5'))
  b.push(mech6APin(370, 290))
  b.push(mech6AArc(370, 290, 55, 2.2166, 2.3562, c61.teal, 1.6))
  b.push(mech6ATxt(300, 262, 'δθ', 12, c61.teal, 'middle', '700'))
  b.push(mech6AArrow(250, 170, 267.9, 154.5, c61.amber, 2.2))
  b.push(mech6APill(168, 128, 'δr = r·δθ at the tip', c61.amber))
  b.push(mech6ADot(310, 230, c61.ink, 4))
  b.push(mech6AArrow(310, 230, 319, 222.3, c61.amber, 1.8))
  b.push(mech6ATxt(334, 272, 'half of δr at the midpoint', 10.5, c61.mid, 'start'))
  b.push(mech6AArrow(250, 106, 250, 160, c61.orange, 2.2))
  b.push(mech6ATxt(250, 94, 'F', 12.5, c61.orange, 'middle', '700'))
  b.push(mech6APill(436, 130, 'imagined — nothing actually moves', c61.teal, c61.tealInk))
  b.push(mech6APill(436, 165, 'infinitesimal — first-order small', c61.teal, c61.tealInk))
  b.push(mech6APill(436, 200, 'constraint-compatible — the joints allow it', c61.teal, c61.tealInk))
  b.push(mech6ATxt(370, 340, 'one number δθ moves every point of a 1-DOF mechanism — each point rides its own δr, shrinking linearly to the pivot', 11.5, c61.ink, 'middle', '600'))
  return mech6ASvg(740, 356, 'The virtual displacement idea on a pivoted bar: the solid position and a dashed ghost twisted by delta theta, the tip riding delta r equal r times delta theta, the midpoint riding half of it, with the three adjectives imagined, infinitesimal and constraint-compatible', b.join(''))
}

/* F5 — the couple form (W4): M = 45 N·m = 15 N on a 3 m arm, δθ = 0.02 rad → 0.9 J */
const mech6AF5 = (): string => {
  const b: string[] = []
  b.push(mech6ALine(302.5, 150, 437.5, 150, c61.ink, 5))
  b.push(mech6ALine(302.9, 142.9, 437.1, 157.1, c61.mid, 3, '7 5'))
  b.push(mech6ADot(370, 150, c61.ink, 4))
  b.push(mech6AArrow(302.5, 150, 302.5, 96, c61.orange, 2.4))
  b.push(mech6ATxt(288, 88, 'F = 15 N', 11.5, c61.orange, 'end', '700'))
  b.push(mech6AArrow(437.5, 150, 437.5, 204, c61.orange, 2.4))
  b.push(mech6ATxt(452, 218, 'F = 15 N', 11.5, c61.orange, 'start', '700'))
  b.push(mech6ADim(302.5, 240, 437.5, 240, 'd = 3 m'))
  b.push(mech6AArc(370, 150, 44, 0, 0.2094, c61.teal, 1.6))
  b.push(mech6ATxt(426, 106, 'δθ (exaggerated)', 11, c61.teal, 'start'))
  b.push(mech6APill(488, 106, 'M = F·d = 45 N·m', c61.teal, c61.tealInk))
  b.push(mech6APill(488, 148, 'δU = M·δθ = 45 × 0.02 = 0.9 J', c61.teal, c61.tealInk))
  b.push(mech6APill(488, 190, 'a couple\u2019s work is translation-free', c61.teal, c61.tealInk))
  b.push(mech6ATxt(370, 284, 'the pair of 15 N forces turns the body through δθ = 0.02 rad and pays out 0.9 J wherever the body drifts', 11.5, c61.ink, 'middle', '600'))
  return mech6ASvg(740, 300, 'The couple form of virtual work: two opposed 15 newton forces three metres apart making 45 newton metres, a dashed ghost bar twisted through delta theta, and the payout delta U equals M delta theta equals 45 times 0.02 equals 0.9 joules', b.join(''))
}

/* F6 — the 4-step AFD workflow */
const mech6AF6 = (): string => {
  const b: string[] = []
  const box = (x: number): void => { b.push(mech6ARect(x, 40, 166, 160, c61.panel, c61.sep, 1.2, 8)) }
  box(24); box(204); box(384); box(564)
  b.push(mech6ABadge(44, 62, '1', c61.teal))
  b.push(mech6ABadge(224, 62, '2', c61.teal))
  b.push(mech6ABadge(404, 62, '3', c61.teal))
  b.push(mech6ABadge(584, 62, '4', c61.teal))
  /* panel 1: the AFD icon — a body with ONLY active forces */
  b.push(mech6ACirc(107, 128, 18, c61.white, c61.ink, 2))
  b.push(mech6ALine(107, 128, 150, 100, c61.ink, 3))
  b.push(mech6AArrow(56, 168, 84, 168, c61.amber, 2))
  b.push(mech6ATxt(60, 186, 'P', 11.5, c61.amber, 'middle', '700'))
  b.push(mech6AArrow(150, 70, 150, 96, c61.orange, 2))
  b.push(mech6ATxt(162, 80, 'W', 11.5, c61.orange, 'start', '700'))
  b.push(mech6APill(30, 216, 'AFD — active forces only', c61.teal, c61.tealInk))
  /* panel 2: the imagined move */
  b.push(mech6ALine(287, 152, 245, 104, c61.ink, 3.5))
  b.push(mech6ALine(287, 152, 257, 94, c61.mid, 2.5, '6 4'))
  b.push(mech6APin(287, 152, 6))
  b.push(mech6AArrow(245, 104, 257, 94, c61.amber, 2))
  b.push(mech6APill(210, 216, 'imagine the compatible move', c61.teal, c61.tealInk))
  /* panel 3: relate the δs */
  b.push(mech6ALine(420, 124, 505, 124, c61.ink, 2.5))
  b.push(mech6ADot(420, 124, c61.ink, 4.5))
  b.push(mech6ADot(505, 124, c61.ink, 4.5))
  b.push(mech6AArrow(414, 98, 430, 98, c61.amber, 2))
  b.push(mech6AArrow(499, 98, 531, 98, c61.amber, 2))
  b.push(mech6ATxt(420, 146, 'δs₁', 11, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(505, 146, 'δs₂ = 2δs₁', 11, c61.ink, 'middle', '700'))
  b.push(mech6APill(384, 216, 'relate every δ to one parameter', c61.teal, c61.tealInk))
  /* panel 4: δU = 0 and solve */
  b.push(mech6APill(578, 106, 'δU = ΣF·δr = 0', c61.teal, c61.tealInk))
  b.push(mech6APill(578, 142, 'one equation, one unknown', c61.teal, c61.tealInk))
  b.push(mech6APill(578, 178, 'reactions never board', c61.teal, c61.tealInk))
  b.push(mech6APill(564, 216, 'solve for the effort', c61.teal, c61.tealInk))
  b.push(mech6ATxt(370, 246, 'the 1-DOF workflow: strip to active forces, virtual-move the mechanism, relate the δs, close on δU = 0', 11.5, c61.ink, 'middle', '600'))
  return mech6ASvg(740, 262, 'The four step active force workflow as four panels: draw the active force diagram, imagine the constraint compatible move, relate every virtual displacement to one parameter, then close delta U equals zero and solve for the effort', b.join(''))
}

/* solution figure — Ex4 bell crank variant: a = 60, b = 180, W = 400 → P = 1200 N (0.9 px/mm) */
const mech6AS1 = (): string => {
  const b: string[] = []
  b.push(mech6ARect(146, 204, 54, 12, c61.panel, c61.ink, 1.6))
  b.push(mech6ARect(194, 48, 12, 162, c61.panel, c61.ink, 1.6))
  b.push(mech6APin(200, 210, 6))
  b.push(mech6ADot(146, 210, c61.ink, 4))
  b.push(mech6ADot(200, 48, c61.ink, 4))
  b.push(mech6AArrow(146, 138, 146, 200, c61.amber, 2.2))
  b.push(mech6ATxt(146, 126, 'P = ?', 12, c61.amber, 'middle', '700'))
  b.push(mech6AArrow(206, 48, 258, 48, c61.orange, 2.2))
  b.push(mech6ATxt(234, 36, 'W = 400 N', 11.5, c61.orange, 'middle', '700'))
  b.push(mech6ADim(146, 238, 200, 238, 'a = 60 mm', c61.mid, 10.5))
  b.push(mech6ADim(228, 48, 228, 210, 'b = 180 mm', c61.mid, 10.5))
  b.push(mech6APill(244, 254, 'P = 180 × 400 / 60 = 1200 N', c61.teal, c61.tealInk))
  b.push(mech6ATxt(200, 288, 'δU = P·a·δθ − W·b·δθ = 0 — the pivot pin never enters', 10.5, c61.ink, 'middle', '600'))
  return mech6ASvg(440, 300, 'Solution figure for the bell crank variant: a 60 millimetre effort arm with unknown effort P downward, a 180 millimetre load arm with 400 newtons horizontal, closing P equals 1200 newtons', b.join(''))
}

/* solution figure — Ex5 rod variant: W = 300 N, θ = 45°, l = 1.5 m → P = 150 N (105 px/m) */
const mech6AS2 = (): string => {
  const b: string[] = []
  b.push(mech6ALine(220, 290, 350, 290, c61.ink, 2.2))
  b.push(mech6AHatch(230, 292, 344, 302, c61.mid, 8))
  b.push(mech6ALine(350, 100, 350, 290, c61.ink, 2.2))
  for (let y = 110; y <= 280; y += 24) b.push(mech6ALine(350, y, 358, y + 7, c61.mid, 1.3))
  b.push(mech6ALine(238.6, 290, 350, 178.6, c61.ink, 3.5))
  b.push(mech6ADot(238.6, 290, c61.ink, 4))
  b.push(mech6ADot(350, 178.6, c61.ink, 4))
  b.push(mech6ADot(294.3, 234.3, c61.ink, 3.5))
  b.push(mech6AArrow(294.3, 238, 294.3, 278, c61.orange, 2.2))
  b.push(mech6ATxt(288, 252, 'W = 300 N', 11, c61.orange, 'end', '700'))
  b.push(mech6AArrow(206, 290, 232, 290, c61.amber, 2.2))
  b.push(mech6APill(58, 282, 'P = 150 N', c61.amber))
  b.push(mech6AArc(238.6, 290, 40, 0, 0.7854, c61.teal, 1.6))
  b.push(mech6ATxt(214, 296, 'θ = 45°', 11, c61.teal, 'middle', '700'))
  b.push(mech6APill(376, 140, 'l = 1.5 m', c61.teal, c61.tealInk))
  b.push(mech6ATxt(220, 322, 'smooth wall and floor — P = (W/2)·cot θ = 150 × 1 = 150 N', 10.5, c61.ink, 'middle', '600'))
  return mech6ASvg(440, 336, 'Solution figure for the rod variant: a 1.5 metre rod at 45 degrees on a smooth floor against a smooth wall, 300 newtons at midspan, closing a 150 newton horizontal effort at A', b.join(''))
}

/* ==== SECTION CONSTS (fill by Edit; the export below already spreads them) ==== */

const openingBlocks: Block[] = [
  { kind: 'para', text: 'Start at the bench with the machine every chapter of this book has been quietly preparing you for: a bell crank carrying a 600 N load on a 120 mm arm, an 80 mm effort arm, and one pivot pin. The free-body route prices everything — two pin reactions, two equilibrium equations, a joint dissection if the crank is built from two members — and it works, but it bills you for forces you do not care about. The virtual-work route walks in the other door: let the crank twist through an imagined angle δθ, write down the work the two external forces do, set the sum to zero, and the effort falls out as P = bW/a = 120 × 600/80 = 900 N in two lines. The pivot\u2019s reactions never appear, because the pin lets the crank rotate but pays for no displacement — a force that does no work cannot trouble a work equation. That disappearing act is the whole chapter\u2019s trade, and this lesson teaches it.' },
  { kind: 'para', text: 'The chapter map is three lessons deep. Lesson 6.1 states the principle and runs it on three witnesses: the bell crank above (900 N), a two metre rod leaning against a smooth wall and smooth floor (57.735 N of horizontal effort at the foot), and a scissor linkage whose effort-to-load ratio 16/3 = 5.333333 is read with no free-body diagram at all. Lesson 6.2 scales the method up to real machines and linked bodies — pliers that triple a grip, pulley-crank trains, the screw jack with its 63.662 N handle effort — and prices friction into the bargain. Lesson 6.3 re-reads the same physics as potential energy, where equilibrium becomes a flat spot on an energy graph and stability becomes its curvature. Everything downstream stands on the four words this lesson welds together: virtual displacement, active force, constraint reaction.' },
  { kind: 'para', text: 'What you must carry out of this lesson is a method, not a formula. The method: strip the machine to its active forces (the ones that would push it if you let go), imagine one small move the constraints permit, express every active force\u2019s displacement in terms of that one move, and demand that the total virtual work vanish. It is one equation per degree of freedom, it cannot tell you internal forces, and it is honest about that — but for efforts, ratios and couple twists it is the fastest tool in the box. The two derivations of the rod\u2019s 57.735 N — one by trig expansion of the work terms, one by differentiating coordinates — agree to the last digit, and that agreement is the lesson\u2019s honesty anchor: two independent routes, one pinned number.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Virtual work is a priced line on every board: Beer & Johnston\u2019s chapter 10 and Hibbeler\u2019s chapter 11 open their work-energy arcs here, and the GATE ME syllabus carries virtual work under engineering mechanics by name. The recurring forms: find the effort P that holds a machine (the bell crank\u2019s 900 N), find the force at a specific configuration (the rod\u2019s 57.735 N at 60°), price the work of a couple through an angle (45 N·m through 0.02 rad = 0.9 J), and read a ratio machine with no reactions at all (the scissor\u2019s 16/3). Every one is the same four-step workflow wearing different hardware.' },
]

/* ================= SECTION 1 — the virtual displacement ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The virtual displacement: an imagined move the constraints permit' },
  { kind: 'para', text: 'A VIRTUAL DISPLACEMENT is a small imagined change of position that obeys every constraint the machine obeys — nothing actually moves, nothing needs a clock, and no force is asked to produce it. Write it δr for a point or δθ for a twist, and hold on to the three adjectives, because each one is doing legal work. Imagined: you dream the move; it costs nothing and commits you to nothing. Infinitesimal: it is first-order small, so terms like δθ² are discarded without apology — this is what makes the geometry linear and the algebra cheap. Constraint-compatible: the move respects the joints — a pinned point does not translate, an inextensible cable does not stretch, a collar slides along its rail and nowhere else. The bell crank of the opening twists through δθ about its pin; the foot of a leaning rod slides along the floor through δx; a collar rides its shaft. Each is a legal move, and that legality is precisely what will kill the reaction forces later.' },
  { kind: 'para', text: 'Why does statics need a work-form at all, when Newton\u2019s laws already run everything? Because machines are constraint-rich and information-poor. A free-body diagram of the bell crank asks you to price two pivot reactions before you can touch the effort you actually want — the equations are there, but most of their content is spent on forces you will throw away. Work is the one product that kills those spectators automatically: the pin allows rotation, so the reaction at the pin (which acts at a point that does not move) does zero work on any compatible twist. Multiply every equilibrium equation by a compatible displacement and the unknowns you never wanted drop out of the product — what remains is one equation per degree of freedom, written directly in the forces you care about. That is the entire economic argument for the method, and it is why every machine chapter since Bernoulli has kept it.' },
  { kind: 'derivation', title: 'The arc displacement δr = r·δθ, priced and trimmed', statement: 'A point rides a rigid arm of length r = 0.5 m pinned at O. Price the displacement the tip earns when the arm twists through δθ = 0.01 rad.', steps: [
    { label: 'Rotate the arm', explanation: 'A rigid twist about O carries every point of the arm on a circle centred at O, so the tip\u2019s seat is an arc of radius r subtending the small angle δθ.', formula: '\\delta r = r\\,\\delta\\theta' },
    { label: 'Check the chord against the arc', explanation: 'The straight-line separation of the tip\u2019s two seats is the chord $2r\\sin(\\delta\\theta/2)$, which expands as r·δθ with a cubic remainder — the arc and the chord agree to first order, which is all a virtual displacement ever claims.', formula: '2r\\sin\\!\\left(\\tfrac{\\delta\\theta}{2}\\right) = r\\,\\delta\\theta + O(\\delta\\theta^3)' },
    { label: 'Price the numbers', explanation: 'With r = 0.5 m and δθ = 0.01 rad the tip rides 0.005 m = 5 mm, and the discarded correction is of order (0.01)² — one part in ten thousand, invisible at bench precision.', formula: '\\delta r = 0.5 \\times 0.01 = 0.005\\ \\text{m} = 5\\ \\text{mm}' },
  ], result: 'δr = r·δθ to first order — 5 mm for the 0.5 m arm at δθ = 0.01 rad, with the δθ² remainder discarded by design.' },
  { kind: 'para', text: 'One imagined parameter moves the whole machine. A one-degree-of-freedom mechanism — and every witness in this lesson is one — has a single configuration number, and once you pick it (a twist δθ, a slide δx, an angle change), every point\u2019s δr is determined: the bell crank\u2019s tip rides r·δθ outward from the pivot, the rod\u2019s midspan rises (l/2)·cos θ·δθ as the foot slides, the scissor\u2019s platform climbs while its roller retreats. The displacement field of a rigid body is rigid too — it shrinks linearly to whatever point is pinned and vanishes entirely at the supports that permit no motion. Read the figure below the way you will read every mechanism in the chapter: one ghost position, one parameter, a fan of small displacements that all come from the same twist.' },
  { kind: 'figure', caption: 'The virtual-displacement idea — a pinned bar\u2019s solid seat and its dashed ghost at δθ, the tip riding δr = r·δθ and the midpoint half of it; the three adjectives (imagined, infinitesimal, constraint-compatible) are the method\u2019s whole legal code', svg: mech6AF4() },
  { kind: 'para', text: 'The read: virtual work is not real work, and the distinction earns its keep. Real work involves actual motion over time, with accelerations, friction heats and energy books that must balance; virtual work is a mathematical product evaluated on an imagined move, needing nothing but equilibrium and compatibility. Nothing moves, so no energy arrives or leaves — δU is a probe, not a transaction. And the probe is first-order by construction: when you later see the rod\u2019s work terms expanded in powers of δθ, the linear terms survive and everything beyond them is trimmed. That trimming is not sloppiness; it is the definition, and it is why the method\u2019s answers come out exact despite the smallness.' },
]

/* ================= SECTION 2 — active vs reaction forces ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'Active forces and constraint reactions: who works and who rides free' },
  { kind: 'para', text: 'Sort every force on the machine into two families and the method half-writes itself. An ACTIVE FORCE is one whose magnitude and direction are fixed by physics other than the constraint — gravity\u2019s pull on a known weight (600 N on the bell crank\u2019s load arm), an applied effort (the 900 N you are solving for, or the 57.735 N at the rod\u2019s foot), a spring\u2019s pull at a known extension, a couple\u2019s 45 N·m. A CONSTRAINT REACTION is the support\u2019s answer: the smooth floor\u2019s normal under the rod\u2019s foot, the wall\u2019s normal at its top, the bell crank pin\u2019s two components, a cable\u2019s tension doing whatever the load demands. Active forces are the cast; reactions are the stage crew — essential to the show, invisible in the review you are writing.' },
  { kind: 'para', text: 'The theorem that makes the whole chapter possible: on any constraint-compatible virtual displacement, the constraint reactions do ZERO total virtual work. Run the gallery. A smooth surface can only push normal to itself, and the compatible slide is tangential — force and displacement perpendicular, product zero (the rod\u2019s floor and wall both ride free). A roller or rolling wheel lets its attachment translate along the surface, and its reaction stays normal to that translation — again perpendicular, again zero. A pin attaches a point that cannot translate at all, so no matter what the reaction there is, its displacement is zero and its work is zero (the bell crank\u2019s pivot, both components, every configuration). An inextensible cable is the subtle one: its tension pulls two ends with equal and opposite forces along the same line, and compatibility forces the two attachment points to move equally along that line — the tensions cancel in the work sum to the last digit. Four constraint classes, four zero-work verdicts, one free ride.' },
  { kind: 'para', text: 'Two honesty riders before the gallery becomes a habit. First, friction is NOT in the free-ride club: a rough surface\u2019s friction force acts along the very slide the constraint permits, so it does real (usually negative) work — the moment a problem says \u2018smooth\u2019, the surface\u2019s reaction drops out of the work equation; the moment it says \u2018rough\u2019, you must price the friction term, and lesson 6.2 does exactly that for the screw jack. Second, the free ride is conditional on the support itself not moving: the pin\u2019s reaction does no work because the pin\u2019s point does not translate — mount the same crank on a moving carriage and the carriage\u2019s drive force enters the equation like any active force. The verdicts above are about ideal, stationary constraints, which is what every witness in this lesson wears.' },
  { kind: 'para', text: 'The sort pays off in a diagram: the ACTIVE-FORCE DIAGRAM (AFD) — the machine\u2019s skeleton wearing only the active forces. It is a free-body diagram on a diet: same geometry, same configuration, but every reaction deleted before the first equation is written, because the work test has already guaranteed they will contribute nothing. For the bell crank the AFD carries exactly two arrows — the effort P down at A, the 600 N load along its cord at C — where the FBD carried those two plus two unknown pin components. Two arrows, one unknown, one equation: that is the shrinkage the method buys, and section 4 turns it into a four-step routine you can run on any 1-DOF machine at bench speed.' },
]

/* ================= SECTION 3 — the principle + the couple form ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The principle of virtual work, stated and priced' },
  { kind: 'para', text: 'The statement is one line and it is the chapter\u2019s engine: a body — or a whole machine of connected bodies — is in equilibrium if and only if the total virtual work of ALL the active forces vanishes on every constraint-compatible virtual displacement. In symbols, $\\delta U = \\sum \\mathbf{F}\\cdot\\delta\\mathbf{r} = 0$, the sum running over active forces only, because the reactions have already been acquitted in section 2. Each term is a dot product: the work of a force is positive when the force and the displacement point along the same sense, negative when they oppose, and it scales with the cosine of the angle between them — a 900 N effort riding 5 mm of compatible motion along its own line pays 4.5 J of virtual work; the same effort dragged sideways across its line pays nothing.' },
  { kind: 'para', text: 'Where the line comes from, in three moves. If the body is in equilibrium, the resultant on each particle is zero, so dotting with any imagined displacement δr gives zero work term by term — the forward direction is one multiplication per force. The converse is the part that buys you answers: if the virtual work vanishes on EVERY compatible displacement, no active-force resultant can hide a component along any permitted motion, and equilibrium follows. For a rigid body the particle sum upgrades to forces plus couples, because the internal forces between the body\u2019s particles cancel pairwise — equal, opposite, and applied to points that compatibility keeps equally spaced along their line. Nothing in the argument used a clock, an acceleration, or an actual move: it is equilibrium, restated in the currency of work.' },
  { kind: 'para', text: 'Couples get their own form because their work has a property worth memorising. A couple of moment M does virtual work $\\delta U = M\\,\\delta\\theta$ when the body it rides twists through δθ — and M·δθ is the answer no matter where the body drifts while twisting, because a couple\u2019s two forces stay equal-and-opposite under any translation and their combined work feels only the rotation. Price the register\u2019s witness: a couple M = 45 N·m on a body twisting δθ = 0.02 rad pays $\\delta U = 45 \\times 0.02 = 0.9$ J — nine tenths of a joule of imagined work, charged identically whether the body\u2019s centre sits still or slides across the bench. That translation-freedom is why motors are rated in N·m and not in force-times-lever-at-a-point: the couple is the unit of twist-work, and δθ is its currency.' },
  { kind: 'para', text: 'Signs are the whole skill, so fix the convention now and never renegotiate it. Work is positive when force and displacement agree in sense, negative when they fight — the effort pushing the bell crank\u2019s short arm down through its compatible dip is positive, the load\u2019s cord pulling against the resulting rise at C is negative, and equilibrium demands the ledger close at zero. For moments: the couple\u2019s work is positive when the twist runs with the couple\u2019s sense, negative against it. The discipline that follows: pick the positive sense of the single parameter FIRST, express every displacement\u2019s sense against it, and let the algebra carry the signs — a work equation with guessed signs is the most reliable machine in this chapter for producing a wrong effort with beautiful confidence.' },
  { kind: 'figure', caption: 'The couple form — 15 N on a 3 m arm making M = 45 N·m, the ghost bar twisted by δθ = 0.02 rad (exaggerated for the eye), the payout δU = M·δθ = 0.9 J; the work is identical wherever the body drifts', svg: mech6AF5() },
]

/* ================= SECTION 4 — the AFD + the 1-DOF workflow ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'The active-force diagram and the four-step workflow' },
  { kind: 'para', text: 'Everything so far compresses into a routine you can run at bench speed, and it never varies. Step ONE: draw the active-force diagram — the machine\u2019s skeleton wearing only the forces that would act if the constraints vanished into their smoothest selves: weights, efforts, couples, springs. No pin components, no normals, no tensions-yet-unknown; the work test has already acquitted them all. Step TWO: pick the single parameter of the one-degree-of-freedom machine — a twist δθ for the crank, a slide δx for the rod\u2019s foot, a squeeze for the scissor — and imagine the compatible move it drives through the whole skeleton. Step THREE: relate every active force\u2019s displacement to that one parameter, with signs measured against the parameter\u2019s positive sense. Step FOUR: write δU = ΣF·δr = 0, cancel the δ, and solve — one equation, one unknown, no reactions anywhere in sight. The figure below is the routine as four panels; tape it above the bench.' },
  { kind: 'para', text: 'Step three is where the marks live, because it is the only place kinematics enters. The displacements come from rigid-body geometry, not from dynamics: the bell crank\u2019s short-arm tip rides a·δθ = 80·δθ mm when the crank twists by δθ in radians, its long-arm point rides b·δθ = 120·δθ mm; the leaning rod\u2019s foot closes a gap that shrinks at l·sin θ per radian while its midspan climbs (l/2)·cos θ per radian; the scissor\u2019s platform climbs 16/3 as fast as its handle squeezes. Each relation is one line of trigonometry off the configuration drawing, and each is exact — the first-order trimming of section 1 applies to the δ\u2019s themselves, not to these rates, which are honest derivatives of the geometry.' },
  { kind: 'para', text: 'Two disciplines keep the routine from lying. Sign discipline: fix the positive sense of the parameter first, then measure every displacement and every force sense against it — the bell crank\u2019s ledger reads +P·a·δθ for the effort (aiding the twist) and −W·b·δθ for the load (fighting it), and equilibrium is the demand that they cancel. Scope discipline: the routine returns efforts, ratios and couple twists — one number per degree of freedom — and it will NOT return member forces, bearing loads or stresses; those need the dissection tools of chapters 4 and 5, and lesson 6.2 shows the two methods working the same pliers side by side. A candidate who asks the work equation for internal forces has brought a spanner to a wiring job; the method\u2019s honesty is knowing what it will not tell you.' },
  { kind: 'para', text: 'The read: the workflow is the free-body method with the accounting moved upstream. Instead of writing ΣM = 0 about the pin and carrying the pin\u2019s reaction as a cancelled unknown, you never let the reaction into the room — the compatible displacement at its point of action is zero (the pin) or perpendicular to it (the roller, the smooth wall), so the product is zero before the algebra starts. That is why the bell crank\u2019s two-line answer and the scissor\u2019s reaction-free ratio are not tricks but theorems. It is also why the method loves questions shaped \u2018what effort holds this machine\u2019 and shrugs at \u2018what does the pin carry\u2019: the exam paper\u2019s virtual-work questions are the ones where the reaction is not the point.' },
  { kind: 'figure', caption: 'The four-step AFD workflow — strip to active forces, imagine the compatible move, relate every δ to the one parameter, close δU = ΣF·δr = 0 and solve; one equation per degree of freedom, reactions never board', svg: mech6AF6() },
]

/* ================= SECTION 5 — first applications: bell crank + rod ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'First applications: the bell crank and the rod on smooth wall and floor' },
  { kind: 'para', text: 'Run the workflow on the chapter\u2019s first witness, the bell crank of the opening figure. The hardware: an effort arm a = 80 mm from the pivot B to the pad at A, a load arm b = 120 mm from B to the eye at C, a 600 N load arriving at C along a horizontal cord, and the unknown vertical effort P pressed down at A. The crank is pinned at B and free to twist — one degree of freedom, parameter δθ. The active-force diagram carries two arrows and nothing else: P down at A, the 600 N load along the cord\u2019s line at C. The pin\u2019s two reaction components exist, are real, and are load-bearing — and they appear nowhere in what follows, because the pin\u2019s point does not translate.' },
  { kind: 'example', title: 'The bell crank, end to end', steps: [
    'AFD: effort P down at A, load W = 600 N along its cord at C; the pivot reaction is acquitted without being priced.',
    'Parameter: the twist δθ, positive so that A dips. The short-arm tip then rides δr_A = a·δθ = 80·δθ mm downward, along P\u2019s own line.',
    'Compatibility at C: the rigid crank swings the long arm through the same δθ, so the eye at C sweeps δr_C = b·δθ = 120·δθ mm, its component along the cord\u2019s horizontal line being exactly that — the cord\u2019s load W fights the motion.',
    'Work ledger: δU = P·(80·δθ) − 600·(120·δθ) = 0, the minus because the load\u2019s line opposes the eye\u2019s sweep.',
    'Cancel δθ and solve: 80·P = 600 × 120 = 72000, so P = 72000/80 = 900 N.',
    'Pivot audit: the pin\u2019s reaction acted at a point whose displacement is zero — its work term is identically zero, which is why no price for it was ever needed.',
  ], answer: 'P = bW/a = 120 × 600/80 = 900 N, with the pivot reaction absent from every line' },
  { kind: 'figure', caption: 'The bell crank AFD — arms 80 and 120 mm true to scale, the 900 N effort at A and the 600 N load at C, the twist δθ at the pivot, and the ledger P × 80 = 600 × 120 closing at 900 N', svg: mech6AF1() },
  { kind: 'para', text: 'The second witness needs more care because the geometry moves with the configuration: a uniform rod AB of length l = 2 m and weight W = 200 N at midspan C, leaning at θ = 60° with its upper end B against a smooth vertical wall and its foot A on a smooth horizontal floor, held by a horizontal effort P at A pointing toward the wall. Smooth means normal-only reactions: the floor pushes up at A, the wall pushes out at B, and both are perpendicular to the slides their contacts permit — the gallery of section 2, engaged. Pick the parameter as the tilt δθ (positive, rod steepening): the gap from A to the wall is x_A = l·cos θ, so it closes at the rate dx_A/dθ = −l·sin θ — the foot slides TOWARD the wall by l·sin θ·δθ — while the midspan climbs at dy_C/dθ = (l/2)·cos θ.' },
  { kind: 'para', text: 'Route one, the trig expansion, writes the work terms straight off that geometry. The effort P pushes along the foot\u2019s actual slide (toward the wall), so its work is P·l·sin θ·δθ, positive; the weight fights the midspan\u2019s rise, so its work is −W·(l/2)·cos θ·δθ, negative. Equilibrium: P·l·sin θ·δθ − W·(l/2)·cos θ·δθ = 0 on every δθ, so P = (W/2)·(cos θ/sin θ) = (W/2)·cot θ = 100 × 0.5773503 = 57.735026918962596 N — quote it as 57.735 N. The minus signs did the direction bookkeeping: P\u2019s positive work REQUIRED the effort aimed at the wall, and the equation hands that direction out for free.' },
  { kind: 'example', title: 'The rod, both routes at once', steps: [
    'Setup: l = 2 m, W = 200 N at C, θ = 60°, smooth wall and floor, P horizontal at A toward the wall; parameter δθ positive with the rod steepening.',
    'Route 1, trig expansion: the gap x_A = l·cos θ closes at l·sin θ·δθ, so P pays +P·l·sin θ·δθ; the midspan rises (l/2)·cos θ·δθ, so W pays −W·(l/2)·cos θ·δθ.',
    'Route 1 closes: P·l·sin θ = W·(l/2)·cos θ → P = (W/2)·cot θ = 100 × 0.5773503 = 57.735 N (the engine carries 57.735026918962596).',
    'Route 2, coordinate calculus: differentiate the coordinates — dy_C/dθ = (l/2)·cos θ and dx_A/dθ = −l·sin θ — and write δU = −P·dx_A − W·dy_C = 0, the effort\u2019s work taken against the closing gap.',
    'Route 2 closes: −P·(−l·sin θ) − W·(l/2)·cos θ = 0 → P·l·sin θ = W·(l/2)·cos θ → P = (W/2)·cot θ — the same equation, term for term.',
    'So, the two routes agree to the last digit: 57.735026918962596 N both ways — the honesty anchor holds, and the direction verdict (P toward the wall) rides the signs.',
  ], answer: 'P = (W/2)·cot θ = 57.735 N at θ = 60°, identical by trig expansion and coordinate calculus' },
  { kind: 'figure', caption: 'The rod on smooth wall and floor — l = 2 m at θ = 60° true to scale, W = 200 N at midspan, P = 57.735 N at the foot, with the gap l·cos θ = 1 m and the midspan height 0.866 m annotated; both reaction forces ride free', svg: mech6AF2() },
  { kind: 'para', text: 'The read: the two routes are the same geometry wearing two accountings, and their exact agreement is not luck — route two\u2019s derivatives ARE route one\u2019s trig rates, just bookkept against coordinates instead of drawn arrows. Keep both: route one is faster on a clean drawing, route two is safer when the configuration is tangled, because differentiating coordinates mechanically cannot drop a term. And read the answer\u2019s limits like a mechanic: cot θ → 0 as θ → 90°, a vertical rod needs no effort at all; cot θ → ∞ as θ → 0, a rod lying flat needs an infinite one — the formula\u2019s blow-up is the physics of a lever running out of height. The effort 57.735 N is barely 29 per cent of the 200 N weight: at 60° the rod is a good machine, and the exam\u2019s favourite variant is simply a new angle dropped into the same (W/2)·cot θ.' },
]

/* ================= SECTION 6 — the scissor linkage ================= */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'The scissor linkage: a ratio machine read by virtual work alone' },
  { kind: 'para', text: 'The third witness is the machine that makes the method\u2019s reputation, because on it the free-body route is genuinely miserable and virtual work is genuinely effortless. The scissor linkage: a platform carrying the load Q = 90 N, standing on two crossed legs of 240 mm each, each leg split by its cross pin into a lower segment a = 60 mm and an upper segment b = 180 mm; the effort P arrives through a handle link c = 40 mm whose own pin sits d = 30 mm along it from the roller. The roller at the base slides, the far base pin is fixed, the platform\u2019s guides keep it level — and none of those four reactions will be priced, because none of them will do any work. One degree of freedom: the squeeze.' },
  { kind: 'para', text: 'Read the machine as two stages in series, exactly as the register\u2019s formula does. Stage one is the leg\u2019s lever effect about the cross pin: the lower segment a = 60 mm and the full reach a + b = 240 mm make the platform\u2019s displacement (a + b)/a = 4 times the roller\u2019s — the lever law $1 + b/a$ with b = 180, a = 60. Stage two is the handle\u2019s link law: c/d = 40/30 = 4/3. Virtual work multiplies stages: P/Q = (c/d)·(1 + b/a) = (4/3) × 4 = 16/3 = 5.333333. The ratio has no angle in it — this machine amplifies the same factor at every opening, which is precisely why the register pins it as a constant. With Q = 90 N on the platform, the effort is P = (16/3) × 90 = 480 N. No free-body diagram was drawn; no reaction was cancelled; the ratio fell out of two multiplications.' },
  { kind: 'example', title: 'The scissor, end to end', steps: [
    'AFD: effort P at the handle end, load Q = 90 N on the platform — roller, base pin and platform guides all ride free on the compatible squeeze.',
    'Parameter: the handle squeeze δs_P, positive driving the lift.',
    'Relate the displacements: stage one multiplies by (a + b)/a = 240/60 = 4, stage two by c/d = 40/30 = 4/3; the platform\u2019s climb is δh = 4 × (4/3)·δs_P = 5.333333·δs_P.',
    'Work ledger: δU = P·δs_P − Q·δh = 0 → P = Q·(δh/δs_P) = 90 × 16/3 = 480 N.',
    'Inverse audit (the ideal-machine check): Q/P = 3/16 = 0.1875 = δs_P/δh — the effort point moves 187.5 mm for every metre the platform climbs.',
    'Work conservation priced: lifting Q by 160 mm costs a squeeze of 30 mm, and both sides read 480 × 30 = 14400 N·mm = 90 × 160 N·mm — the books close.',
  ], answer: 'P/Q = (c/d)(1 + b/a) = 16/3 = 5.333333; with Q = 90 N the effort is P = 480 N' },
  { kind: 'figure', caption: 'The scissor linkage — legs 240 mm split 60/180 at the cross pins, handle links 40/30, all true to scale at 0.8 px/mm; virtual work reads P/Q = (c/d)(1 + b/a) = 16/3 = 5.333333 with no reaction ever priced, so Q = 90 N lifts on P = 480 N', svg: mech6AF3() },
  { kind: 'para', text: 'The read: notice what the method bought. Zero reactions solved — the base pin\u2019s two components, the roller\u2019s normal, the platform guides\u2019 normals: four unknown forces that a free-body dissection of three members would have dragged through the algebra, and the work equation never asked for one of them. Zero member forces too, and honestly so: the scissor\u2019s leg and handle stresses are a chapter-4 job, and the work method does not pretend otherwise. What it returns is the machine\u2019s ratio, configuration-free, in two lines — and the direction of the answer\u2019s economics: P = 480 N EXCEEDS Q = 90 N, so this machine sells displacement, not force; the effort\u2019s small squeeze (187.5 mm per metre of lift, exactly 3/16) is the product the buyer pays for. Ideal machines conserve virtual work, always: multiply one side\u2019s force, divide its displacement by the same factor, and the books close — 480 × 30 = 90 × 160 N·mm, to the last digit.' },
]

/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'virtual displacement', def: 'a small imagined change of position δr (or twist δθ) that obeys every constraint the machine obeys — imagined, infinitesimal, constraint-compatible; the method\u2019s only currency.' },
    { term: 'virtual work', def: 'the product $\\delta U = \\mathbf{F}\\cdot\\delta\\mathbf{r}$ evaluated on an imagined move — a first-order probe of equilibrium, not a transfer of energy; nothing actually moves.' },
    { term: 'active force', def: 'a force fixed by physics other than the constraint — weights, efforts, couples, springs; the only family whose work terms enter the equation.' },
    { term: 'constraint reaction', def: 'a support\u2019s answer (pin components, smooth normals, cable tensions); it does zero virtual work on any constraint-compatible move and so never needs pricing.' },
    { term: 'principle of virtual work', def: 'equilibrium if and only if $\\delta U = \\sum \\mathbf{F}\\cdot\\delta\\mathbf{r} = 0$ on every compatible displacement — one equation per degree of freedom, active forces only.' },
    { term: 'couple work', def: 'a couple of moment M twisting through δθ pays $\\delta U = M\\,\\delta\\theta$, wherever the body drifts: 45 N·m through 0.02 rad = 0.9 J, translation-free.' },
    { term: 'active-force diagram', def: 'the machine\u2019s skeleton wearing only active forces — the free-body diagram with every reaction deleted before the first equation; the bell crank\u2019s carries two arrows where its FBD carried four.' },
    { term: 'degree of freedom', def: 'the number of independent configuration parameters; a 1-DOF machine needs one virtual move (δθ, δx, a squeeze) and yields one work equation — exactly one unknown solved.' },
    { term: 'displacement ratio (ideal machine)', def: 'an ideal machine\u2019s force ratio is the exact inverse of its displacement ratio: the scissor\u2019s P/Q = 16/3 = 5.333333 means the effort point moves 3/16 of the load\u2019s lift.' },
    { term: 'virtual versus real work', def: 'real work moves masses and balances energy books; virtual work is an equilibrium probe evaluated on an imagined move — the trimming of second-order terms is the definition, not sloppiness.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the principle of virtual work', latex: '\\delta U = \\sum \\mathbf{F}\\cdot\\delta\\mathbf{r} = 0', note: 'active forces only, on every constraint-compatible move; the bell crank closes P·80·δθ − 600·120·δθ = 0 at P = 900 N with the pivot never priced.' },
  { kind: 'formula', name: 'the couple form', latex: '\\delta U = M\\,\\delta\\theta', note: 'a couple\u2019s work is translation-free: M = 45 N·m through δθ = 0.02 rad pays 0.9 J whether the body drifts or not.' },
  { kind: 'formula', name: 'the bell crank effort', latex: 'P = \\frac{b\\,W}{a}', note: 'a = 80 mm, b = 120 mm, W = 600 N → P = 120 × 600/80 = 900 N; the AFD carries only P and W.' },
  { kind: 'formula', name: 'the rod on smooth wall and floor', latex: 'P = \\frac{W}{2}\\,\\cot\\theta', note: 'W = 200 N at midspan, θ = 60°, l = 2 m → P = (W/2)·cot θ = 57.735 N (engine string 57.735026918962596), derived both by trig expansion and by coordinate calculus.' },
  { kind: 'formula', name: 'the scissor ratio', latex: '\\frac{P}{Q} = \\frac{c}{d}\\left(1 + \\frac{b}{a}\\right)', note: 'a = 60, b = 180, c = 40, d = 30 mm → P/Q = (40/30)(1 + 180/60) = 16/3 = 5.333333; Q = 90 N lifts on P = 480 N, no reaction priced.' },
  { kind: 'formula', name: 'the arc displacement', latex: '\\delta r = r\\,\\delta\\theta', note: 'every point of a twisting rigid arm rides a circle about the pivot; 0.5 m at δθ = 0.01 rad earns 5 mm, with the δθ² remainder discarded by definition.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the ledger', items: [
    { q: 'A constraint reaction never enters the virtual-work equation because —',
      options: [
        'reactions are always zero — that is what a support does',
        'the constraint permits no displacement in the reaction\u2019s own direction, so the reaction\u2019s virtual work is zero on every compatible move',
        'reactions are internal forces that cancel in pairs inside each rigid body',
        'virtual work only counts forces that exceed the applied load',
      ], answer: 1,
      explain: 'Only the compatibility argument acquits reactions: a smooth surface pushes normal to a tangential slide, a roller\u2019s normal is perpendicular to its translation, a pin\u2019s point does not translate at all, and cable tensions cancel along the shared line. Reactions are real and rarely zero, they are external to the body rather than internal pairs, and no size threshold exists — a 57.735 N effort is counted alongside a 200 N weight without ceremony.' },
    { q: 'The bell crank carries W = 600 N on its b = 120 mm load arm, with the effort P on the a = 80 mm effort arm. The effort that holds it is —',
      options: [
        '300 N — half the load, since the crank looks symmetric',
        '400 N — the arms inverted, aW/b',
        '600 N — no lever advantage assumed',
        '800 N — a 90 mm effort arm misread from the drawing',
        '900 N — P = bW/a = 120 × 600/80',
      ], answer: 4,
      explain: 'The work ledger P·a·δθ = W·b·δθ gives P = bW/a = 120 × 600/80 = 900 N exactly. Inverting the arms produces 400 N, halving the load produces 300 N, assuming no advantage produces 600 N, and the misread 90 mm arm produces 800 N — every wrong option is a different way of skipping the ledger, and the pivot\u2019s reactions appear in none of the five answers because they never board the equation.' },
    { q: 'A couple of moment M = 45 N·m acts on a body that twists through δθ = 0.02 rad while its centre drifts across the bench. The couple\u2019s virtual work is —',
      options: [
        'zero — couples do no work on translating bodies',
        'M·δθ/2 — the drift halves the payout',
        'M·δθ = 0.9 J — the couple\u2019s work feels only the twist, wherever the body drifts',
        'F·d·δθ, and only while the couple\u2019s centre stays pinned',
      ], answer: 2,
      explain: 'The couple form δU = M·δθ is translation-free: the pair of forces stays equal and opposite under any drift, so only the rotation pays — 45 × 0.02 = 0.9 J. Zero is wrong because couples drive every motor and every twist; the half factor is imaginary; and F·d·δθ is the raw two-force special case, valid during translation too, not a pinned-centre requirement.' },
    { q: 'The uniform rod (l = 2 m, W = 200 N at midspan) leans at θ = 60° on a smooth wall and smooth floor. The horizontal effort at the foot A that holds it is —',
      options: [
        '57.735 N toward the wall — P = (W/2)·cot θ',
        '200 N — the effort must match the weight',
        '100 N — half the weight, with the geometry factor dropped',
        '115.470 N — the cot θ factor applied to the full weight',
      ], answer: 0,
      explain: 'The ledger P·l·sin θ·δθ = W·(l/2)·cos θ·δθ gives P = (W/2)·cot θ = 100 × 0.5773503 = 57.735 N, aimed at the wall. Matching the weight ignores the geometry entirely; 100 N drops the cot θ = 0.5774 factor; 115.470 N is W·cot θ with the midspan half forgotten — and all three wrong options misprice how cheap a 60° rod really is.' },
    { q: 'The scissor linkage (a = 60, b = 180, c = 40, d = 30 mm) lifts Q = 90 N on its platform. The effort P is —',
      options: [
        '90 N — the two stages cancel to a 1:1 machine',
        '270 N — the handle ratio inverted, (d/c)(1 + b/a) = 3',
        '160 N — the leg stage inverted, (c/d)(1 + a/b) = 16/9',
        '480 N — P/Q = (c/d)(1 + b/a) = 16/3 = 5.333333',
      ], answer: 3,
      explain: 'Virtual work multiplies the two stages in their registered order: (c/d)(1 + b/a) = (40/30)(1 + 180/60) = 16/3, so P = (16/3) × 90 = 480 N. Inverting the handle ratio gives 3 and P = 270 N; inverting the leg stage gives 16/9 and P = 160 N; and the stages cannot cancel — the machine amplifies effort by design and sells displacement instead, the effort point moving 3/16 of the platform\u2019s climb.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the ledger', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — a couple of moment M = 12 N·m acts on a body twisting through δθ = 0.05 rad. Price the virtual work, and state what the reverse twist would be charged.', solution: [
        'Sol. The couple form, priced cold.',
        'Now, δU = M·δθ = 12 × 0.05.',
        'Then, the product closes: 12 × 0.05 = 0.6 J.',
        'So, the payout is 0.6 J — translation-free, wherever the body drifts while twisting.',
        'Hence, the reverse twist would be charged −0.6 J: the sign rides the twist\u2019s sense against the couple\u2019s.',
      ], answer: 'δU = M·δθ = 12 × 0.05 = 0.6 J (reverse twist: −0.6 J)' },
      { q: 'Ex2 — along a collar\u2019s 0.04 m compatible slide, a 25 N effort aids the motion and a 40 N drag opposes it. Find the net virtual work of the pair, and the holding force that would close the ledger.', solution: [
        'Sol. Work signs first, arithmetic second.',
        'Now, the effort pays +25 × 0.04 = +1 J — force and displacement agree in sense.',
        'Then, the drag pays −40 × 0.04 = −1.6 J — it fights the slide along its own line.',
        'So, the pair\u2019s ledger reads 1 − 1.6 = −0.6 J: net negative work.',
        'Hence, those two alone cannot balance on that slide; a holding force F must supply +0.6 J, and F × 0.04 = 0.6 gives F = 15 N.',
      ], answer: 'δU = +1 − 1.6 = −0.6 J net; a 15 N holding force closes the ledger (+15 × 0.04 = +0.6 J)' },
      { q: 'Ex3 — a rigid arm pinned at O carries a mark at r = 0.5 m and another at r = 0.2 m. The arm twists through δθ = 0.01 rad. Price each mark\u2019s virtual displacement.', solution: [
        'Sol. One parameter, a fan of displacements.',
        'Now, the tip at r = 0.5 m rides δr = r·δθ = 0.5 × 0.01 = 0.005 m = 5 mm.',
        'Then, the inner mark at r = 0.2 m rides 0.2 × 0.01 = 0.002 m = 2 mm — the field shrinks linearly to the pivot.',
        'So, every point\u2019s displacement is its radius times the same δθ: 40 per cent of the radius, 40 per cent of the displacement.',
        'Hence, δr = r·δθ to first order, the δθ² remainder discarded by definition.',
      ], answer: 'tip 5 mm, the r = 0.2 m mark 2 mm (δr = r·δθ)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — a bell crank variant: effort arm a = 60 mm, load arm b = 180 mm, load W = 400 N on the long arm. Find the effort P that holds it, and note what never entered the equation.', solution: [
        'Sol. The AFD first: two arrows, no reactions.',
        'Now, the twist δθ moves the effort pad through a·δθ = 60·δθ mm and the load eye through b·δθ = 180·δθ mm.',
        'Then, the ledger: P·60·δθ − 400·180·δθ = 0, the minus because the load fights the sweep.',
        'So, P = 400 × 180/60 = 72000/60 = 1200 N.',
        'Hence, P = bW/a with this witness\u2019s numbers — and the pivot pin\u2019s reactions never entered a single line.',
      ], answer: 'P = bW/a = 180 × 400/60 = 1200 N; the pivot reaction never entered',
        figures: [{ caption: 'the Ex4 crank — arms 60 and 180 mm true to scale, W = 400 N on the long arm, the ledger closing at P = 1200 N', svg: mech6AS1() }] },
      { q: 'Ex5 — a rod variant: l = 1.5 m, W = 300 N at midspan, leaning at θ = 45° on a smooth wall and smooth floor. Find the horizontal effort at the foot, and say why the rod\u2019s length never matters.', solution: [
        'Sol. The register first: P = (W/2)·cot θ.',
        'Now, cot 45° = cos 45°/sin 45° = 1 exactly — the 45° rod is the register\u2019s own special case.',
        'Then, P = (300/2) × 1 = 150 N, aimed along the floor toward the wall.',
        'So, the length l = 1.5 m never enters the effort: it sets the geometry\u2019s size, not the force ratio, because both work terms scale with l and the l cancels.',
        'Hence, 150 N holds 300 N at 45° — the machine\u2019s advantage lives in the angle alone.',
      ], answer: 'P = (W/2)·cot 45° = 150 × 1 = 150 N, independent of l',
        figures: [{ caption: 'the Ex5 rod — 1.5 m at 45° true to scale, 300 N at midspan, the ledger closing at P = 150 N', svg: mech6AS2() }] },
      { q: 'Ex6 — a scissor variant: a = 60, b = 120, c = 40, d = 40 (mm), platform load Q = 120 N. Find the ratio P/Q and the effort P.', solution: [
        'Sol. Two stages, multiplied.',
        'Now, the leg stage: (a + b)/a = (60 + 120)/60 = 3.',
        'Then, the handle stage: c/d = 40/40 = 1 — a neutral link that multiplies nothing.',
        'So, P/Q = 1 × 3 = 3, and P = 3 × 120 = 360 N.',
        'Hence, 360 N against 120 N: the machine sells displacement, the effort point moving a third of the platform\u2019s climb (δs_P = δh/3).',
      ], answer: 'P/Q = 3; Q = 120 N → P = 360 N' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the anchor crank: a = 80 mm, b = 120 mm, W = 600 N. Re-derive the holding effort from the work ledger, exactly.', solution: [
        'Sol. The chapter\u2019s anchor crank, re-derived exactly.',
        'Now, the AFD: effort P down at A (a = 80 mm), load W = 600 N on the b = 120 mm arm; the pivot reaction is acquitted unpriced.',
        'Then, the twist δθ moves A through 80·δθ mm along P\u2019s line and the load eye through 120·δθ mm against the load\u2019s line.',
        'So, δU = P·80·δθ − 600·120·δθ = 0 → 80·P = 72000 → P = 900 N.',
        'Hence, P = bW/a = 120 × 600/80 = 900 N, to the digit the engine pins.',
      ], answer: 'P = bW/a = 120 × 600/80 = 900 N' },
      { q: 'Ex8 — the anchor couple: M = 45 N·m on a body twisting δθ = 0.02 rad. Price the payout, then state the twist that would make the same couple pay 1.35 J.', solution: [
        'Sol. The couple form, read both ways.',
        'Now, δU = M·δθ = 45 × 0.02 = 0.9 J.',
        'Then, the reverse read: the payout is linear in the twist, so 1.35 J needs δθ = 1.35/45 = 0.03 rad.',
        'So, double the twist doubles the work — and the drift of the body\u2019s centre never enters either number.',
        'Hence, 0.9 J at 0.02 rad and 0.03 rad for 1.35 J: one product, two directions.',
      ], answer: 'δU = 45 × 0.02 = 0.9 J; 1.35 J needs δθ = 0.03 rad' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — the anchor rod: l = 2 m, W = 200 N at midspan, θ = 60°, smooth wall and smooth floor. Derive the horizontal effort at the foot BOTH ways — trig expansion and coordinate calculus — and confirm the two routes agree.', solution: [
        'Sol. The honesty anchor: one rod, two routes.',
        'Now, the geometry: x_A = l·cos θ (the foot\u2019s gap to the wall) and y_C = (l/2)·sin θ (the midspan height); differentiate: dx_A/dθ = −l·sin θ and dy_C/dθ = (l/2)·cos θ.',
        'Then, route 1 (trig expansion): for δθ positive with the rod steepening, the foot slides toward the wall l·sin θ·δθ, so P pays +P·l·sin θ·δθ; C rises (l/2)·cos θ·δθ, so W pays −W·(l/2)·cos θ·δθ.',
        'So, P·l·sin θ = W·(l/2)·cos θ → P = (W/2)·cot θ = 100 × 0.5773503 = 57.735026918962596 N.',
        'Then, route 2 (coordinate calculus): δU = −P·dx_A − W·dy_C = 0 → −P·(−l·sin θ) − W·(l/2)·cos θ = 0 — the same equation, term for term.',
        'Hence, both routes land on 57.735 N (3 dp; engine string 57.735026918962596), the effort aimed at the wall — the last digit agrees because the routes are one geometry in two accountings.',
      ], answer: 'P = (W/2)·cot θ = 57.735 N (57.735026918962596 at full precision), by BOTH routes' },
      { q: 'Ex10 — the anchor scissor: a = 60, b = 180, c = 40, d = 30 (mm), platform load Q = 90 N. Re-derive the ratio P/Q and the effort, and run the inverse (ideal-machine) audit.', solution: [
        'Sol. The registered ratio, re-derived exactly.',
        'Now, the leg stage: (a + b)/a = (60 + 180)/60 = 1 + 3 = 4.',
        'Then, the handle stage: c/d = 40/30 = 4/3.',
        'So, P/Q = (4/3) × 4 = 16/3 = 5.333333, and P = (16/3) × 90 = 480 N.',
        'Hence, the inverse audit: Q/P = 3/16 = 0.1875 = δs_P/δh — the effort point moves 187.5 mm per metre of lift, and the ideal-machine books close.',
      ], answer: 'P/Q = 16/3 = 5.333333; Q = 90 N → P = 480 N (inverse audit Q/P = 0.1875)' },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — a shallow rod: l = 1.8 m, W = 240 N at midspan, leaning at θ = 30° on smooth wall and smooth floor. Find the horizontal effort at the foot to six decimals.', solution: [
        'Sol. Same register, shallower geometry.',
        'Now, P = (W/2)·cot θ = (240/2)·cot 30° = 120 × 1.7320508.',
        'Then, the product: 120√3 = 207.8460969 N — irrational, so the quote is 207.846097 N at six decimals.',
        'So, the shallow rod is an expensive machine: the effort is 87 per cent of the weight, against 29 per cent at the 60° rod\u2019s 57.735 N.',
        'Hence, P = 207.846097 N toward the wall — six decimals wherever the engine\u2019s trig goes irrational.',
      ], answer: 'P = (240/2)·cot 30° = 120√3 = 207.846097 N (toward the wall)' },
      { q: 'Ex12 — the crank designed backwards: effort arm a = 50 mm, effort P = 720 N, load W = 450 N. Find the load arm b the design needs, and audit the ledger.', solution: [
        'Sol. The formula run backwards: solve for the arm.',
        'Now, the ledger P·a·δθ = W·b·δθ isolates b: b = a·P/W.',
        'Then, b = 50 × 720/450 = 36000/450 = 80 mm.',
        'So, the design verdict: an 80 mm load arm lets the 720 N effort hold 450 N, and the load eye moves b/a = 1.6 times the pad\u2019s dip — the crank sells displacement, not force.',
        'Hence, b = 80 mm, audited: 720 × 50 = 450 × 80 = 36000 N·mm on both sides of the ledger.',
      ], answer: 'b = a·P/W = 50 × 720/450 = 80 mm (audit: 36000 N·mm both sides)' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — a fresh scissor from the same register: a = 50, b = 150, c = 45, d = 30 (mm), platform load Q = 75 N. Derive P/Q, the effort P, the displacement ratio, and close the work audit on a 120 mm lift.', solution: [
        'Sol. A new machine from the same register, end to end.',
        'Now, the leg stage: (a + b)/a = (50 + 150)/50 = 4.',
        'Then, the handle stage: c/d = 45/30 = 1.5.',
        'So, P/Q = 1.5 × 4 = 6 exactly, and P = 6 × 75 = 450 N.',
        'Then, the inverse: δs_P/δh = Q/P = 1/6 = 0.166667 — the effort point moves one sixth of the platform\u2019s climb.',
        'So, the work audit: lifting 75 N by 120 mm costs a 20 mm squeeze, and both sides read 450 × 20 = 9000 = 75 × 120 N·mm.',
        'Hence, P = 450 N at ratio 6, squeeze one sixth of the lift — the register\u2019s method run cold on fresh arms.',
      ], answer: 'P/Q = (45/30)(1 + 150/50) = 6; Q = 75 N → P = 450 N; δs_P = δh/6 (audit 9000 N·mm both sides)' },
    ] },
  ] },
]


export const lessonMech601: Lesson = {
  id: 'mech-virtual-work-principle',
  number: '6.1',
  title: 'The Principle Stated and First Applied',
  concepts: [
    'virtual displacement',
    'active force',
    'constraint reaction',
    'principle of virtual work',
    'couple work',
    'active-force diagram',
    'one-degree-of-freedom system',
  ],
  objectives: [
    'State the principle of virtual work δU = ΣF·δr = 0 for particles and rigid bodies, and the couple form δU = M·δθ — priced at 45 N·m through 0.02 rad = 0.9 J, translation-free',
    'Draw the active-force diagram and prove the free ride: smooth, rolling, pinned and cable reactions do zero virtual work on any constraint-compatible move, so the bell crank\u2019s pivot never enters the equation',
    'Run the four-step 1-DOF workflow (AFD → virtual move → relate the δs → δU = 0) on the bell crank: a = 80 mm, b = 120 mm, W = 600 N → P = bW/a = 900 N',
    'Derive the rod-on-smooth-wall effort both ways — trig expansion and coordinate calculus (y_C = (l/2)·sin θ, x_A = l·cos θ) — landing identically on P = (W/2)·cot θ = 57.735 N (57.735026918962596) for W = 200 N, θ = 60°, l = 2 m',
    'Read a ratio machine by virtual work alone: the scissor\u2019s P/Q = (c/d)(1 + b/a) = (40/30)(1 + 180/60) = 16/3 = 5.333333, so Q = 90 N lifts on P = 480 N with no reaction priced',
    'Judge work signs at a glance — positive when force and displacement agree, negative when they oppose, zero for acquitted reactions — and audit any ideal machine\u2019s books by the inverse displacement ratio',
  ],
  prerequisites: ['mech-frames-and-machines-multi-force-members', 'mech-moments-couples-and-their-algebra'],
  sources: ['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
