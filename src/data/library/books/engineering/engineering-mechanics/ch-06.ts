import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 6 "Virtual Work" — COMPLETE (3 of 3).
 *
 * OPENED AND CLOSED in ENG RUN 11 (2026-12-14, the 01:35 IST fire) under the
 * whole-chapter cadence: the ground was banked at RUN 10 (the pin engine
 * scripts/pin_check_mech6.py — extended 39/39 GREEN this run before any
 * prose — and docs/research/MECH_CH06_MASTER_PLAN.md with the three seat
 * specs); RUN 11 launched the 3-seat wave, seats 6.1 and 6.2 landed
 * first-try as agent seats while seat 6.3 died empty twice (the
 * response-empty class) and was written by the orchestrator per the
 * pointer's second-empty-death law (the mech402/503 precedent), staged
 * saves under the v9.1 law, with the quiz answers re-seated to the pinned
 * key at integration.
 *
 * The seats: 6.1 'The Principle Stated and First Applied' (mech601, 7,877
 * words), 6.2 'Machines and Linked Bodies by Virtual Work' (mech602, 7,305
 * words) and 6.3 'The Potential-Energy Reading' (mech603, 6,152 words).
 * RUN 11 also extended the banked engine honestly pre-prose: the inverted
 * crest (d²V(0) = −W·armW = −8000 N·mm), the neutral rail finite-difference
 * checks, the spring-board value register (spring term 352.77547, weight
 * term −707.400451, V at q_eq −354.624981), the friction angle 5.711°, the
 * screw's actual effort 1064.339557 N and the pulley delta ratio 0.25.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9, banked RUN 10): the Chula 42-111 ch.6 'Virtual Work' chapter PDF (the
 * Boresi/Schmidt-register worked examples: bell crank, rod against smooth
 * wall, scissor mechanism, pulley-crank, pliers), the IIT Guwahati ME101
 * unit arc, and the Hibbeler Statics ch.11 + Beer & Johnston ch.10
 * registers, logged in docs/project/SOURCE_LOG.md under
 * eng-mech-ch06-ground. Every ARITHMETIC fact is brute-force pinned in
 * scripts/pin_check_mech6.py (39/39 ALL GREEN) and re-pinned by
 * scripts/verify-eng-mech-ch06.ts against THIS file. STUDY-NEVER-REPRODUCE
 * absolute: every witness, figure, quiz item and exercise below is OUR OWN.
 * All three parts shipped on the DLD slate palette (2284c81f) directly —
 * no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 6.1 — from docs/research/mech-ch06-wip/part-mech601.ts        */
/* ================================================================== */
/* part-mech601 — seat 6.1 'The Principle Stated and First Applied' (ENG RUN 11).
 * STAGED SEATS stub (v9.1 lever 5): the palette + font + helper family mech6A
 * are PRE-BUILT and must ride these names byte-identically — fill each section
 * const with content via Edit, never rename the helpers, never touch the export
 * (fill its concepts/objectives at the last stage). Every number rides the
 * 40 GREEN pins of scripts/pin_check_mech6.py at 6-dp exactly.
 * Staged saves: opening first, then sec1..sec6 prose, then terms + formula +
 * quiz + exercises (solutions carry figures), then the filled export. */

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
  b.push(mech6ATxt(312, 254, 'B', 12, c61.ink, 'middle', '700'))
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
  b.push(mech6ATxt(400, 312, 'θ = 60°', 11.5, c61.teal, 'middle', '700'))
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
  b.push(mech6ATxt(312, 318, 'A', 11, c61.ink, 'middle', '700'))
  b.push(mech6ATxt(372, 318, 'E', 11, c61.ink, 'middle', '700'))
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
  b.push(mech6ATxt(430, 170, 'δθ (exaggerated)', 11, c61.teal, 'end'))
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
  b.push(mech6APill(384, 216, 'one parameter rules all δ', c61.teal, c61.tealInk))
  /* panel 4: δU = 0 and solve */
  b.push(mech6APill(578, 106, 'δU = ΣF·δr = 0', c61.teal, c61.tealInk))
  b.push(mech6APill(568, 142, 'one equation, one unknown', c61.teal, c61.tealInk))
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
  b.push(mech6ATxt(196, 306, 'θ = 45°', 11, c61.teal, 'middle', '700'))
  b.push(mech6APill(364, 140, 'l = 1.5 m', c61.teal, c61.tealInk))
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

/* ================================================================== */
/* lesson 6.2 — from docs/research/mech-ch06-wip/part-mech602.ts        */
/* (the part's c62 palette + f62 font + mech6B helpers ride its own  */
/*  names — value-identical DLD slate, disjoint stems, no surgery)      */
/* ================================================================== */
/* part-mech602 — seat 6.2 'Machines and Linked Bodies by Virtual Work' (ENG RUN 11).
 * STAGED SEATS stub (v9.1 lever 5): the palette + font + helper family mech6B
 * are PRE-BUILT and must ride these names byte-identically — fill each section
 * const with content via Edit, never rename the helpers, never touch the export
 * (fill its concepts/objectives at the last stage). Every number rides the
 * 40 GREEN pins of scripts/pin_check_mech6.py at 6-dp exactly.
 * Staged saves: opening first, then sec1..sec6 prose, then terms + formula +
 * quiz + exercises (solutions carry figures), then the filled export. */

const c62 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f62 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech6BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6BTxt = (x: number, y: number, s: string, size = 13, color = c62.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f62}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6BLine = (x1: number, y1: number, x2: number, y2: number, color = c62.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6BDot = (x: number, y: number, color = c62.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech6BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c62.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech6BArrow = (x1: number, y1: number, x2: number, y2: number, color = c62.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech6BHatch = (x1: number, y1: number, x2: number, y2: number, color = c62.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech6BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c62.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech6BTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech6BTxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour on the ring (r >= 10.5; pass r >= 16 for 4-5 char labels so the ring encloses the text) */
const mech6BBadge = (x: number, y: number, n: string, ring: string, r = 11): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c62.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f62}" font-size="11.5" fill="${c62.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* chip label: computed pill width, text never smaller than 10.5 (P17 floor 9.5) */
const mech6BPill = (x: number, y: number, s: string, ring: string, ink = c62.ink, fill = c62.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f62}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
/* pivot pin: small light disc with dark ring + a ground hatch option */
const mech6BPin = (x: number, y: number, r = 7, color = c62.ink): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c62.white}" stroke="${color}" stroke-width="2.2"/>` +
  `<circle cx="${x}" cy="${y}" r="2.4" fill="${color}"/>`

/* ==== SECTION CONSTS (fill by Edit; the export below already spreads them) ==== */

const openingBlocks602: Block[] = [
  { kind: 'para', text: 'The last lesson earned the tool: on a body in equilibrium with one degree of freedom, the virtual work of every active force sums to zero — δU = 0. This lesson spends it on the machines of the bench: pliers, pulley trains, screw jacks, and the linked-body frames behind them, where the working question is never the pin reactions but a single exchange rate — how much output force does a given hand force buy? Squeeze the register\u2019s pliers with P = 150 N on a 180 mm handle arm and the jaws deliver F = 450 N, three times the effort, without a single reaction being computed. Turn the register\u2019s screw jack with 63.662 N on a 150 mm handle and 10 kN of table climbs 6 mm per turn. Virtual work prices each of these exchanges in one line, because a machine in equilibrium under the ideal reading satisfies exactly the same law the single body did.' },
  { kind: 'para', text: 'The law behind every one of those numbers is the ideal-machine equation F·δ_f = W·δ_w: the effort times the motion where it acts balances the load times the motion where IT acts. Everything else is geometry — the ratio of the two motions fixes the ratio of the two forces, so a machine is a force transformer with motion as the currency it pays in. The pliers move their jaw a third of the handle-tip\u2019s sweep and multiply the force by three; the screw jack\u2019s handle sweeps 2πr = 942.478 mm per turn while the table rises 6 mm, a 157.08-to-1 motion ratio that becomes a 157.08-to-1 force ratio in reverse. What you gain in force you pay in motion, to the last digit, and section 1 makes that trade law-grade.' },
  { kind: 'para', text: 'The route is the bench order. Section 1 states the ideal-machine law and its honest bookkeeping. Section 2 works the two linkage machines — the pliers and the pulley-crank — by reading virtual-displacement ratios first and forces second. Section 3 prices the screw jack, the force transformer of the first rank, and closes its ledger with the work balance: the 500 N table raised 6 mm in one turn costs exactly 3 J, every millijoule accounted. Section 4 then admits the tax collector — friction — and shows the register jack\u2019s effort jump from the ideal 63.661977 N to the actual 1064.339557 N at e = 0.060. Sections 5 and 6 finish the toolkit: why internal forces in a linked-body chain cancel pairwise, and how couples and springs ride the same δU = 0 bookkeeping.' },
]

/* ---------- body figures F4, F1, F2, F3 (sec1-sec3); F5/F6 ride with sec4-sec5 ---------- */

/* F4 — the ideal-machine law: gain force, pay motion (pliers ratio 180/60, true 3:1) */
const mech6BF4 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(360, 40, 'the ideal machine law: gain force, pay motion', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BDim(90, 150, 360, 150, 'a = 180 mm', c62.mid))
  b.push(mech6BDim(360, 150, 450, 150, 'b = 60 mm', c62.mid))
  b.push(mech6BLine(90, 210, 450, 210, c62.ink, 5))
  b.push(mech6BPin(360, 210, 9))
  /* effort arrow 50 px for 150 N (1 px per 3 N); load arrow 150 px for 450 N */
  b.push(mech6BArrow(90, 218, 90, 268, c62.amber, 2.4))
  b.push(mech6BTxt(102, 252, 'P = 150 N', 12, c62.amber, 'start', '700'))
  b.push(mech6BArrow(450, 218, 450, 368, c62.teal, 3))
  b.push(mech6BTxt(462, 300, 'F = 450 N', 12.5, c62.teal, 'start', '700'))
  /* motion arcs at the same delta-theta: arc lengths 270·(15°) vs 90·(15°), true 3:1 */
  b.push(mech6BArc(360, 210, 270, Math.PI, Math.PI * 1.0833, c62.amber, 1.8, '5 4'))
  b.push(mech6BTxt(58, 300, 'δ_h = 180·δθ', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BArc(360, 210, 90, 0, -Math.PI / 12, c62.teal, 1.8, '5 4'))
  b.push(mech6BTxt(466, 246, 'δ_f = 60·δθ', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BPill(548, 130, 'gain 3× force', c62.teal))
  b.push(mech6BPill(548, 160, 'pay 3× motion', c62.amber))
  b.push(mech6BTxt(548, 200, 'the product F·δ is', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(548, 218, 'even on both sides —', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(548, 236, 'nothing comes free', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(360, 392, 'F·δ_f = W·δ_w → F/W = δ_w/δ_f: the pliers gain 3× force (150 N → 450 N) and pay 3× motion', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(720, 408, 'The ideal machine law as a force versus motion trade: a lever with a 180 millimetre handle arm and a 60 millimetre jaw arm gains three times the force from 150 to 450 newtons and pays three times the motion', b.join(''))
}

/* F1 — the pliers linkage (W5): arms 180/60 true to scale at 1.15 px/mm, F = 450 N jaw */
const mech6BF1 = (): string => {
  const b: string[] = []
  const px = 300, py = 240
  const ax = px + 207 * Math.cos(Math.PI * 5 / 6), ay = py - 207 * Math.sin(Math.PI * 5 / 6)
  const bx = px + 69 * Math.cos(-Math.PI / 6), by = py - 69 * Math.sin(-Math.PI / 6)
  b.push(mech6BTxt(370, 40, 'the pliers as a virtual-work machine: read the ratio, then the force', 12.5, c62.ink, 'middle', '700'))
  /* the second half, dashed: pliers are two mirrored levers on one pivot */
  b.push(mech6BLine(px, py, px + 207 * Math.cos(Math.PI * 5 / 6), py + 207 * Math.sin(Math.PI * 5 / 6), c62.faint, 3.5, '7 6'))
  b.push(mech6BLine(px, py, px + 69 * Math.cos(-Math.PI / 6), py + 69 * Math.sin(-Math.PI / 6), c62.faint, 3.5, '7 6'))
  /* the working half: handle arm a = 207 px (180 mm), jaw arm b = 69 px (60 mm) */
  b.push(mech6BLine(px, py, ax, ay, c62.ink, 6))
  b.push(mech6BLine(px, py, bx, by, c62.tealInk, 6))
  b.push(mech6BPin(px, py, 10))
  b.push(mech6BArc(px, py, 207, Math.PI * 5 / 6, Math.PI * 0.9, c62.amber, 1.8, '5 4'))
  b.push(mech6BTxt(58, 88, 'δ_h = 180·δθ', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BArc(px, py, 69, -Math.PI / 6, -Math.PI * 0.2333, c62.teal, 1.8, '5 4'))
  b.push(mech6BTxt(372, 304, 'δ_f = 60·δθ', 11.5, c62.teal, 'start', '700'))
  /* squeeze P at the handle tip (perpendicular), jaw force F at the jaw tip, arrows 1 px per 3 N */
  b.push(mech6BArrow(ax + 24, ay - 41.6, ax + 6, ay - 10.4, c62.amber, 2.6))
  b.push(mech6BPill(150, 80, 'P = 150 N', c62.amber))
  b.push(mech6BArrow(bx - 75, by + 130, bx - 10, by + 12, c62.teal, 3))
  b.push(mech6BTxt(268, 424, 'F = 450 N', 12.5, c62.teal, 'start', '700'))
  b.push(mech6BPill(34, 210, 'a = 180 mm', c62.ink))
  b.push(mech6BPill(398, 222, 'b = 60 mm', c62.teal))
  b.push(mech6BBadge(210, 190, '1', c62.amber))
  b.push(mech6BBadge(332, 256, '3', c62.teal))
  b.push(mech6BPill(520, 150, 'MA = a/b = 3', c62.teal))
  b.push(mech6BPill(520, 180, 'VR = δ_h/δ_f = 3', c62.amber))
  b.push(mech6BTxt(520, 220, 'the dashed twin is the', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(520, 238, 'second half — it mirrors', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(520, 256, 'every motion and force', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(370, 438, 'F·δ_f = P·δ_h → F = P·a/b = 150·180/60 = 450 N (MA = VR = 3 for the ideal machine)', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(740, 452, 'The pliers linkage with virtual rotation arcs: a 180 millimetre handle arm and a 60 millimetre jaw arm true to scale about one pivot, hand force 150 newtons, jaw force 450 newtons, mechanical advantage 3', b.join(''))
}

/* F2 — the pulley-crank (W6): crank 2 ft at 55 px/ft, rope deltas δ1 = 2, δ2 = 1, δ4 = 0.5 ft·δθ */
const mech6BF2 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(370, 30, 'the pulley-crank: read the deltas, then the force', 12.5, c62.ink, 'middle', '700'))
  /* LEFT: the 2 ft crank with the pin motion arc */
  b.push(mech6BDim(110, 268, 220, 268, '2 ft', c62.mid))
  b.push(mech6BLine(110, 300, 220, 300, c62.ink, 5))
  b.push(mech6BPin(110, 300, 8))
  b.push(mech6BDot(220, 300, c62.ink, 4))
  b.push(mech6BArc(110, 300, 110, 0, -Math.PI * 14 / 180, c62.amber, 1.8, '5 4'))
  b.push(mech6BTxt(240, 332, 'δ₁ = 2 ft·δθ', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BArrow(220, 308, 220, 356, c62.amber, 2.4))
  b.push(mech6BTxt(220, 376, 'P = 100 lb', 12, c62.amber, 'middle', '700'))
  /* rope 1 from the crank pin feeds the hoist (schematic) */
  b.push(mech6BLine(230, 294, 470, 206, c62.mid, 1.8, '6 4'))
  b.push(mech6BTxt(268, 300, 'rope 1 from the crank pin', 11, c62.mid, 'start'))
  /* RIGHT: ceiling, floating pulley, W, and the two rope deltas */
  b.push(mech6BLine(400, 58, 650, 58, c62.ink, 2))
  b.push(mech6BHatch(415, 58, 635, 70, c62.mid, 9))
  b.push(mech6BLine(470, 60, 484, 176, c62.ink, 1.8))
  b.push(mech6BLine(516, 176, 600, 60, c62.ink, 1.8))
  b.push(mech6BDot(601, 58, c62.ink, 3.5))
  b.push(mech6BCirc(500, 184, 24, c62.panel, c62.teal, 3))
  b.push(mech6BLine(500, 150, 500, 116, c62.amber, 1.8, '4 4'))
  b.push(mech6BArrow(500, 128, 500, 112, c62.amber, 1.6))
  b.push(mech6BTxt(514, 128, 'δ₂ (pulley rise)', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BLine(500, 208, 500, 244, c62.ink, 2))
  b.push(mech6BRect(458, 244, 84, 48, c62.panel, c62.ink, 2))
  b.push(mech6BTxt(500, 273, 'W = 400 lb', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BLine(560, 300, 560, 258, c62.teal, 1.8, '4 4'))
  b.push(mech6BArrow(560, 270, 560, 254, c62.teal, 1.6))
  b.push(mech6BTxt(572, 282, 'δ₄ = 0.5 ft·δθ = δ₂/2', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BTxt(330, 124, 'δ₄/δ₁ =', 11.5, c62.orange, 'middle', '700'))
  b.push(mech6BBadge(262, 196, '0.25', c62.orange, 16))
  b.push(mech6BTxt(370, 415, 'P·δ₁ = W·δ₄ → P = 400·0.5/2 = 100 lb', 12.5, c62.ink, 'middle', '700'))
  return mech6BSvg(740, 430, 'The pulley-crank schematic: a 2 foot crank whose pin sweeps delta 1 of 2 feet times delta theta, a floating pulley whose rope end sees delta 4 of 0.5 feet times delta theta, ratio 0.25, effort 100 pounds for a 400 pound load', b.join(''))
}

/* F3 — the screw jack cross-section (W7): pitch 6 mm, handle 150 mm, W = 10 kN (0.9 px/mm) */
const mech6BF3 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(350, 36, 'the screw jack: W·p/(2πr) — the force transformer of the first rank', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BLine(150, 402, 520, 402, c62.ink, 2.5))
  b.push(mech6BHatch(160, 402, 510, 414, c62.mid, 12))
  b.push(mech6BPoly([[250, 402], [450, 402], [428, 364], [272, 364]], c62.panel, c62.ink, 2))
  b.push(mech6BRect(300, 296, 100, 68, c62.panel, c62.ink, 2))
  b.push(mech6BRect(310, 282, 80, 14, c62.panel2, c62.teal, 1.8))
  b.push(mech6BRect(330, 172, 40, 110, c62.white, c62.ink, 2))
  for (let i = 0; i < 8; i++) b.push(mech6BLine(330, 184 + i * 12, 370, 184 + i * 12, c62.mid, 1.2))
  b.push(mech6BDim(382, 184, 382, 196, 'p = 6 mm', c62.amber))
  b.push(mech6BDim(376, 216, 436, 216, 'r = 150 mm', c62.mid))
  b.push(mech6BLine(245, 186, 455, 186, c62.ink, 4.5))
  b.push(mech6BDot(455, 186, c62.ink, 4))
  b.push(mech6BArrow(455, 194, 455, 250, c62.amber, 2.6))
  b.push(mech6BTxt(467, 226, 'P = 63.662 N ideal', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BRect(262, 118, 176, 54, c62.panel, c62.ink, 2))
  b.push(mech6BTxt(350, 150, 'W = 10 kN', 13, c62.ink, 'middle', '700'))
  b.push(mech6BLine(318, 170, 318, 130, c62.teal, 1.6, '4 4'))
  b.push(mech6BArrow(318, 142, 318, 126, c62.teal, 1.6))
  b.push(mech6BTxt(160, 112, 'one turn = 6 mm rise', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BTxt(560, 166, 'the ideal price —', 11, c62.mid, 'start'))
  b.push(mech6BTxt(560, 184, 'friction taxes it in §4', 11, c62.mid, 'start'))
  b.push(mech6BTxt(350, 428, 'handle work per turn = P·2πr = 63.661977 × 942.478 mm = 60000 mJ', 11.5, c62.ink, 'middle', '600'))
  b.push(mech6BTxt(350, 444, '= lift 10000 N × 6 mm ✓ (the 500 N table: 500 × 6 mm = 3000 mJ = 3 J)', 11.5, c62.mid, 'middle'))
  return mech6BSvg(700, 452, 'The screw jack cross section: a 10 kilonewton load on a screw of 6 millimetre pitch turned by a 150 millimetre handle with ideal effort 63.662 newtons, one turn raising the load 6 millimetres', b.join(''))
}

/* ================= SEC 1 ================= */

const sec1Blocks602: Block[] = [
  { kind: 'heading', text: 'Machines as force multipliers: the ideal-machine law' },
  { kind: 'para', text: 'Take any bench machine with one degree of freedom — squeeze the pliers through a small angle δθ, turn the jack handle through δθ, crank the pulley drum through δθ — and suppose it ideal: frictionless pins, light links, no spring stored anywhere. Give the effort point F a virtual motion δ_f in its own direction and the load point W the motion δ_w the mechanism forces on it, and the principle of virtual work reads the whole machine in one line: δU = F·δ_f − W·δ_w = 0, or $F\\,\\delta_f = W\\,\\delta_w$. No pin reactions appear, because the support motions are zero; no member weights appear, because the ideal reading ignores them. The law says the effort-work term and the load-work term are equal and opposite — the machine is a work-balance device before it is anything else.' },
  { kind: 'para', text: 'Rearrange it and the trade appears: F/W = δ_w/δ_f. The force ratio equals the INVERSE motion ratio, so mechanical advantage MA = W/F and velocity ratio VR = δ_f/δ_w coincide exactly for the ideal machine — the pliers\u2019 VR of 180/60 = 3 is simultaneously their MA of 3, and the jack\u2019s VR of 942.478/6 = 157.08 is the same 157.08 by which it multiplies handle force into table force. That is the deepest sentence in this lesson: a machine does not create work, it EXCHANGES force for motion at a geometric exchange rate. Figure F4 draws the pliers\u2019 trade true to scale — the effort arrow is 50 px for 150 N, the jaw arrow 150 px for 450 N, and the motion arcs at the same δθ shrink 3-to-1 going the other way.' },
  { kind: 'figure', caption: 'F4 — the ideal-machine law as a trade: the pliers gain 3× force (150 N → 450 N) and pay exactly 3× motion; the arrows and the motion arcs are both true to scale, in opposite directions', svg: mech6BF4() },
  { kind: 'para', text: 'The bookkeeping is honest to the millijoule, and the screw jack is the cleanest ledger in the chapter. One turn of the handle sweeps an arc of 2πr = 2π·150 = 942.478 mm at the effort point while the nut advances one pitch, 6 mm, at the load point. The ideal law then hands you the effort for free: P = W·p/(2πr) = 10000·6/942.478 = 63.661977 N, and the check is the work product 63.661977 × 942.478 = 60000 mJ against 10000 × 6 = 60000 mJ — term for term, nothing lost. For the smaller witness, the 500 N table raised one turn costs 500 × 6 mm = 3000 mJ = 3 J, and any handle geometry that delivers 3 J of work to it ideally has paid exactly 3 J of effort work.' },
  { kind: 'para', text: 'Why reach for this instead of the reaction-by-reaction method of chapter 5? Because the virtual read needs only GEOMETRY. To find the pliers\u2019 jaw force by free bodies you would cut the pivot, guess two pin-reaction components, and solve; by virtual work you divide two arm lengths. Every machine question of the form \u201cwhat effort holds this load\u201d is one motion-ratio reading away from its answer, and the ratio comes from kinematics alone — arms, rope wraps, thread pitch — before any force is named. The ideal tag carries a debt, though: real pins rub and real threads bite, and section 4 prices that tax at a factor of 16.7 on the register jack.' },
  { kind: 'formula', name: 'the ideal-machine law', latex: 'F\\,\\delta_f = W\\,\\delta_w', note: 'effort times its virtual motion balances load times its virtual motion; F/W = δ_w/δ_f — force ratio is the inverse motion ratio, so MA = VR ideally.' },
]

/* ================= SEC 2 ================= */

const sec2Blocks602: Block[] = [
  { kind: 'heading', text: 'Two linkage machines: the pliers and the pulley-crank' },
  { kind: 'para', text: 'The pliers are two levers mirror-paired on one pivot, and the whole solution is two ratio readings. Read the geometry first: squeeze through δθ and the handle tip sweeps δ_h = a·δθ with a = 180 mm while the jaw tip sweeps δ_f = b·δθ with b = 60 mm — same pivot, same δθ, arms 3-to-1. Now name the forces: hand P = 150 N at the handle tip, jaw force F at the jaw tip, and the ideal law F·δ_f = P·δ_h prices it instantly: F = P·δ_h/δ_f = P·a/b = 150·180/60 = 450 N. Figure F1 shows both arms true to scale with the virtual-rotation arcs — 43 px of arc at the handle against 14 px at the jaw for the same 12° of twist, the 3-to-1 motion price drawn honestly. The jaws grip three times as hard as the hand squeezes, and no pin reaction ever entered the ledger.' },
  { kind: 'figure', caption: 'F1 — the pliers linkage (arms 180/60 true to scale): the same δθ sweeps the handle tip 180·δθ and the jaw tip 60·δθ, so F = P·a/b = 150·180/60 = 450 N; the dashed twin is the pliers\u2019 mirrored second half', svg: mech6BF1() },
  { kind: 'example', title: 'The pliers, end to end', steps: [
    'Read the geometry first: one degree of freedom, a squeeze angle δθ; the handle tip sweeps δ_h = 180·δθ and the jaw tip sweeps δ_f = 60·δθ — the arms a = 180 mm and b = 60 mm fix both.',
    'Now, the ideal law: F·δ_f = P·δ_h with P = 150 N, so F = P·δ_h/δ_f = P·a/b = 150·180/60.',
    'Then, F = 450 N — the jaws deliver three times the hand force.',
    'So, the cross-check by work: 450·(60·δθ) = 150·(180·δθ) term for term — the ledger balances at every squeeze angle.',
    'Hence, F = 450 N with MA = a/b = 3, priced without computing a single pin reaction.',
  ], answer: 'F = 450 N (MA = a/b = 180/60 = 3)' },
  { kind: 'para', text: 'The pulley-crank is the same method wearing rope. The register machine: W = 400 lb raised by an effort P applied on a 2 ft crank, with the rope running through a floating pulley on its way to the load. Read the deltas: the crank pin sweeps δ₁ = 2 ft·δθ; the rope train halves the motion once to δ₂ = 1 ft·δθ at the floating pulley, and the floating pulley halves it again — δ₄ = δ₂/2 = 0.5 ft·δθ at the rope end that carries the load. The virtual-delta ratio is δ₄/δ₁ = 0.5/2 = 0.25, and the ideal law P·δ₁ = W·δ₄ hands over P = 400·0.5/2 = 100 lb. A 100 lb effort on the crank holds a 400 lb load: four-to-one force gain, four-to-one motion price, the same even ledger as the pliers.' },
  { kind: 'figure', caption: 'F2 — the pulley-crank by virtual deltas: the crank pin sweeps δ₁ = 2 ft·δθ, the floating pulley\u2019s rope end sees δ₄ = δ₂/2 = 0.5 ft·δθ, ratio 0.25 — so P·δ₁ = W·δ₄ gives P = 100 lb for W = 400 lb (schematic rope routing)', svg: mech6BF2() },
  { kind: 'example', title: 'The pulley-crank by virtual deltas', steps: [
    'Read the motions first: the crank pin sweeps δ₁ = 2 ft·δθ; the rope train halves the motion once to δ₂ = 1 ft·δθ at the floating pulley, and the floating pulley halves it again, δ₄ = δ₂/2 = 0.5 ft·δθ at the rope end carrying W.',
    'Now, the ratio: δ₄/δ₁ = 0.5/2 = 0.25 — the load-side motion is a quarter of the crank-pin motion.',
    'Then, the ideal law P·δ₁ = W·δ₄ gives P = W·δ₄/δ₁ = 400·0.5/2 = 100 lb.',
    'So, the cross-check by work: 100·2 = 200 ft·lb per radian of effort work against 400·0.5 = 200 ft·lb of load work — even, as always.',
    'Hence, P = 100 lb raises 400 lb: a 4-to-1 force gain bought with a 4-to-1 motion price.',
  ], answer: 'P = 100 lb (δ₄/δ₁ = 0.25)' },
  { kind: 'para', text: 'The shared moral of the two machines is the order of operations: motions FIRST, forces second. The delta ratios came from pure geometry — arm lengths and rope wraps — with the load not yet named, and that is why the method is called VIRTUAL work: the displacements are imaginary, chosen small and consistent with the constraints, and only their ratio survives into the answer. It also explains the method\u2019s reach: any one of the four quantities F, W, δ_f, δ_w falls out once the other three are known, so the same one-line law answers \u201cwhat effort holds it\u201d, \u201cwhat load can it lift\u201d, and \u201cwhat motion ratio does it need\u201d with equal ease. The bench translation: before you pull harder, count how much rope you must take in.' },
]

/* ================= SEC 3 ================= */

const sec3Blocks602: Block[] = [
  { kind: 'heading', text: 'The screw jack: W·p/(2πr) and the 3 J ledger' },
  { kind: 'para', text: 'A screw is an inclined plane wrapped around a cylinder, and the jack is the bench\u2019s mightiest force transformer per kilogram of hardware. The geometry is two motions per turn: the handle point sweeps a full circle of arc 2πr = 2π·150 = 942.478 mm, while the nut — and the table riding on it — advances exactly one pitch, p = 6 mm. The ideal law P·δ_f = W·δ_w with δ_f = 2πr and δ_w = p gives the register formula directly: P = W·p/(2πr) = 10000·6/(2π·150) = 63.661977 N, quoted at 3dp as 63.662 N. Sixty-three newtons of wrist — about the weight of a filled coffee mug — holding ten kilonewtons of table, a 157.08-to-1 exchange bought with nothing but thread geometry.' },
  { kind: 'figure', caption: 'F3 — the screw jack cross-section: pitch p = 6 mm, handle radius r = 150 mm (handle arc 942.478 mm per turn), W = 10 kN; the ideal effort P = W·p/(2πr) = 63.662 N raises the table 6 mm per turn', svg: mech6BF3() },
  { kind: 'para', text: 'The work balance is the screw\u2019s second act, and it is where the ledger discipline pays. The register\u2019s table witness: a uniform 500 N load raised by one turn of the jack — one pitch, 6 mm of rise. The lift work is W·h = 500 × 6 mm = 3000 mJ = 3 J, and ideally the handle pays exactly that: effort times arc for whatever handle carries the job. For the full 10 kN jack the ledger closes at scale: 63.661977 N × 942.478 mm = 60000 mJ against 10000 N × 6 mm = 60000 mJ, term for term. Nothing was lost because δU = 0 counts work pairs, not force pairs — the screw merely converts a big force through a small motion into a small force through a big motion, and the products match by construction.' },
  { kind: 'para', text: 'Why call the screw the transformer of the first rank? Because its motion ratio is a design FREQUENCY you dial directly: fine pitch buys enormous advantage (a 1 mm thread on the same handle would push the ratio to 942.5), coarse pitch buys speed. No linkage of practical size reaches 157-to-1 in one stage — the pliers managed 3, the pulley train 4 — and the screw does it inside a housing the size of a fist. The same geometry gives the screw its second superpower, self-locking: with a lead angle as shallow as the register\u2019s λ = 0.365°, the thread cannot back-drive under load, which is why a jack holds the car when your hand leaves the handle. The friction treatment of that claim is section 4\u2019s business.' },
  { kind: 'para', text: 'The honest read before the tax: the ideal 63.662 N is a LOWER bound — the price of the lift before friction takes its cut, and the cut here will be savage (sixteen times, as it turns out). It is also the number every efficiency claim is measured against, which is exactly why the ideal machine law matters: e is meaningless without the ideal to divide by. Virtual work prices the perfect machine; the mechanic\u2019s hand then pays the real one. Keep both numbers — 63.661977 N ideal and the 3 J table ledger — because section 4 reuses them as the baseline of the friction tax.' },
  { kind: 'example', title: 'The screw jack and the 3 J ledger', steps: [
    'Read the screw geometry: handle radius r = 150 mm, so one full turn sweeps 2πr = 942.477796 mm of handle arc while the nut advances one pitch, p = 6 mm.',
    'Now, the ideal effort: P·2πr = W·p gives P = W·p/(2πr) = 10000·6/(2π·150) = 63.661977 N (63.662 at 3dp).',
    'Then, the work balance for the 500 N table raised one turn: W·h = 500 × 6 mm = 3000 mJ = 3 J — and for the full jack, 63.661977 × 942.478 mm = 60000 mJ = 10000 × 6 mm.',
    'So, the ledger closes to the millijoule: the ideal screw wastes nothing because δU = 0 prices every motion pair, not every force pair.',
    'Hence, P = 63.662 N ideal, motion ratio 942.478/6 = 157.08, and the 500 N table\u2019s one-turn lift costs exactly 3 J.',
  ], answer: 'P = 63.661977 N (63.662); work balance 3000 mJ = 3 J for the 500 N table at 6 mm' },
]

/* ---------- body figures F6, F5 (sec4-sec5) ---------- */

/* F6 — the friction tax bar pair (W8): ideal 63.661977 N vs actual 1064.339557 N at 0.45 px/N */
const mech6BF6 = (): string => {
  const b: string[] = []
  const s = 0.45
  const wI = 63.661977 * s /* 28.6 px */, wA = 1064.339557 * s /* 479.0 px */
  b.push(mech6BTxt(350, 36, 'the friction tax, drawn true to scale (0.45 px per newton)', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BPill(430, 108, 'e = 0.060', c62.red))
  b.push(mech6BPill(430, 84, 'friction tax = 1/e = 16.7×', c62.red))
  b.push(mech6BTxt(180, 135, 'ideal (δU = 0)', 12, c62.ink, 'end', '700'))
  b.push(mech6BRect(190, 110, wI, 40, c62.teal, c62.tealInk, 1.5))
  b.push(mech6BTxt(190 + wI + 8, 135, '63.661977 N', 12, c62.teal, 'start', '700'))
  b.push(mech6BTxt(180, 205, 'actual (μ = 0.10)', 12, c62.ink, 'end', '700'))
  b.push(mech6BRect(190, 180, wA, 40, c62.red, c62.ink, 1.5))
  b.push(mech6BTxt(190 + wA - 8, 205, '1064.339557 N', 12, c62.white, 'end', '700'))
  b.push(mech6BLine(190, 240, 660, 240, c62.mid, 1.5))
  b.push(mech6BTxt(190, 258, '0', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 250 * s, 258, '250', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 500 * s, 258, '500', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 750 * s, 258, '750', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 1000 * s, 258, '1000 N', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(350, 300, 'virtual work prices the IDEAL effort at 63.661977 N; friction multiplies it by 1/e = 16.7 → 1064.339557 N', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(700, 316, 'The friction tax as two true-to-scale bars: the ideal jack effort of 63.661977 newtons against the actual effort of 1064.339557 newtons at mu 0.10, efficiency 0.060, a 16.7 times tax', b.join(''))
}

/* F5 — the linked-body chain: three two-force links, internal pin forces cancel pairwise */
const mech6BF5 = (): string => {
  const b: string[] = []
  const A: [number, number] = [100, 190], B: [number, number] = [250, 150], C: [number, number] = [420, 215], D: [number, number] = [580, 175]
  b.push(mech6BTxt(370, 32, 'a linked-body chain: internal forces cancel pairwise', 12.5, c62.ink, 'middle', '700'))
  /* the wall */
  b.push(mech6BLine(90, 90, 90, 280, c62.ink, 2.5))
  for (let y = 110; y <= 270; y += 40) b.push(mech6BLine(90, y, 78, y, c62.mid, 1.4))
  /* the three links */
  b.push(mech6BLine(A[0], A[1], B[0], B[1], c62.ink, 5))
  b.push(mech6BLine(B[0], B[1], C[0], C[1], c62.ink, 5))
  b.push(mech6BLine(C[0], C[1], D[0], D[1], c62.ink, 5))
  b.push(mech6BPin(A[0], A[1], 8))
  b.push(mech6BPin(B[0], B[1], 8))
  b.push(mech6BPin(C[0], C[1], 8))
  b.push(mech6BDot(D[0], D[1], c62.ink, 4.5))
  b.push(mech6BTxt(100, 212, 'A', 12, c62.ink, 'middle', '700'))
  b.push(mech6BTxt(250, 130, 'B', 12, c62.ink, 'middle', '700'))
  b.push(mech6BTxt(420, 244, 'C', 12, c62.ink, 'middle', '700'))
  b.push(mech6BTxt(600, 162, 'D', 12, c62.ink, 'middle', '700'))
  /* the external load: the only force whose virtual work survives */
  b.push(mech6BArrow(580, 184, 580, 246, c62.teal, 2.6))
  b.push(mech6BTxt(580, 266, 'load W', 12.5, c62.teal, 'middle', '700'))
  /* the action-reaction pairs at B and C: equal, opposite, SAME point */
  b.push(mech6BArrow(B[0], B[1], B[0] - 40, B[1] + 10.6, c62.amber, 2))
  b.push(mech6BArrow(B[0], B[1], B[0] + 40, B[1] - 10.6, c62.amber, 2))
  b.push(mech6BTxt(214, 142, 'R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BTxt(288, 132, '−R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BArrow(C[0], C[1], C[0] - 40, C[1] + 10.6, c62.amber, 2))
  b.push(mech6BArrow(C[0], C[1], C[0] + 40, C[1] - 10.6, c62.amber, 2))
  b.push(mech6BTxt(384, 240, 'R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BTxt(458, 230, '−R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BPill(470, 90, 'two-force members: force along each axis', c62.ink))
  b.push(mech6BPill(470, 118, 'pin forces never enter δU = 0', c62.amber))
  b.push(mech6BTxt(470, 148, 'equal magnitude · opposite direction', 11, c62.mid, 'start'))
  b.push(mech6BTxt(566, 166, 'same point · zero relative motion', 11, c62.mid, 'end'))
  b.push(mech6BTxt(370, 312, 'δU = Σ external work only: the pairs R, −R cancel at every pin — Newton\u2019s third law does the bookkeeping', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(740, 326, 'A linked body chain of three two-force links from a wall to a load: at each interior pin the action and reaction pair is equal and opposite at the same point, so only the external load survives the virtual work sum', b.join(''))
}

/* ================= SEC 4 ================= */

const sec4Blocks602: Block[] = [
  { kind: 'heading', text: 'Real machines: the friction tax and the efficiency ledger' },
  { kind: 'para', text: 'Friction enters the screw through the same incline that built it. The thread’s lead angle is the incline’s slope: λ = atan(p/(2πr)) = atan(6/942.478) = 0.365° at 3dp — a ramp barely off the horizontal, which is why the jack multiplies force so violently. Rubbing adds the friction angle φ = atan(μ), and with μ = 0.10 the register reads φ = 5.711°. Raising the load now needs effort proportional to tan(λ + φ) instead of tan λ, so the actual effort is the ideal effort divided by the efficiency e = tan λ/tan(λ + φ) = tan(0.365°)/tan(6.076°) = 0.060 at 3dp — 0.059814 at 6dp on the full-precision angles. Every one of those angles came from geometry and one coefficient; no new mechanism was introduced, only a tax rate.' },
  { kind: 'para', text: 'Now the number that stops the bench cold. The register jack’s actual effort is P_actual = P_ideal/e = 63.661977/0.059814 = 1064.339557 N at 6dp — a 16.7× friction tax on the ideal machine, drawn true to scale in figure F6. Read e = 0.060 honestly: of every joule the handle pays, roughly six percent lifts the load and ninety-four percent heats the threads. The 3 J table ledger of section 3 now costs the hand about 3/0.059814 ≈ 50.2 J of work — the load still rises exactly 6 mm per turn, because friction changes the PRICE of motion, never the motion itself. That is the sentence to carry: kinematics is friction-free; only the bill knows μ.' },
  { kind: 'figure', caption: 'F6 — the friction tax as a true-to-scale bar pair: ideal 63.661977 N against actual 1064.339557 N at μ = 0.10; e = tan λ/tan(λ + φ) = 0.060, so the tax is 1/e = 16.7×', svg: mech6BF6() },
  { kind: 'para', text: 'The honest read cuts both ways. Virtual work priced the IDEAL machine — 63.661977 N for 10 kN — and that ideal number is not a fantasy but the denominator of every efficiency claim: e is meaningless without it. Friction then taxes the price, not the geometry. And the same friction that taxes you pays you back in security: φ = 5.711° is more than fifteen times λ = 0.365°, so the thread cannot back-drive — release the handle and the jack holds its 10 kN without a ratchet. Shallow lead angles buy self-locking at the cost of efficiency; a fast, efficient screw (λ approaching or exceeding φ) must be treated as a brake-free machine that will run backward under load.' },
  { kind: 'para', text: 'The exam discipline is a three-step chant, and it reuses numbers you already own. Compute the IDEAL effort first by the pure virtual-work law (63.662 N here — kinematics only, no μ needed). Compute the efficiency from the two angles (e = tan λ/tan(λ + φ) = 0.060). Then divide: actual = ideal/e = 1064.339557 N, quoted to 6dp because the division is where irrational precision lives. Quote the ideal at 3dp (63.662), the efficiency at 3dp (0.060), and keep the actual at 6dp — mixing the roundings is the classic silent error, and the 16.7× factor between them is the examiner\u2019s favourite sanity check.' },
  { kind: 'example', title: 'The friction tax, end to end', steps: [
    'Read the angles: lead angle λ = atan(p/(2πr)) = atan(6/942.478) = 0.365°, and with μ = 0.10 the friction angle φ = atan(0.10) = 5.711°.',
    'Now, the efficiency: e = tan λ/tan(λ + φ) = tan(0.365°)/tan(6.076°) = 0.060 at 3dp (0.059814 at 6dp on the full-precision angles).',
    'Then, the actual effort: P_actual = P_ideal/e = 63.661977/0.059814 = 1064.339557 N — a 16.7× friction tax on the ideal machine.',
    'So, the honest read: the load still rises 6 mm per turn, but the handle pays 3 J/0.059814 ≈ 50.2 J for the 500 N table\u2019s lift — kinematics unchanged, price taxed.',
    'Hence, ideal 63.661977 N, actual 1064.339557 N, e = 0.060 — the ideal law with the friction wedge rotated in.',
  ], answer: 'P_actual = 1064.339557 N (e = 0.060; ideal 63.661977 N; tax 16.7×)' },
]

/* ================= SEC 5 ================= */

const sec5Blocks602: Block[] = [
  { kind: 'heading', text: 'Linked bodies: the pairwise cancellation' },
  { kind: 'para', text: 'A real machine is rarely one body — it is a CHAIN of bodies pinned, slung and threaded together, and the principle of virtual work handles the whole chain in one sweep. Apply δU = 0 to each member separately and add the equations: every internal pin force then appears exactly twice, once on each of the two members it connects, equal in magnitude and opposite in direction, acting at the SAME point in space with zero relative motion. Equal force, opposite force, same displacement — the two work terms cancel term for term, no matter how complicated the mechanism. Newton\u2019s third law does the bookkeeping, and the ledger that survives contains only external loads and support forces whose points of action actually move.' },
  { kind: 'para', text: 'Figure F5 shows the canonical reduction: a three-link chain from a wall to a load. Each link is a two-force member — pins at its ends only, no lateral load — so each carries its force along its own axis and has NO work term of its own beyond the pin motions. The interior pins B and C each host an action-reaction pair (R, −R in the figure), and the wall pin A cannot work because the wall does not move. The entire virtual-work statement collapses to the single external term W·δ_w — which is exactly the treatment the pliers got in section 2: their pivot reaction, the most complicated force in the drawing, earned zero lines in the ledger because it never moved.' },
  { kind: 'figure', caption: 'F5 — the pairwise cancellation: three two-force links carry the load; the R, −R pairs at pins B and C work against each other at the same moving point and cancel, leaving only W in the ledger', svg: mech6BF5() },
  { kind: 'para', text: 'The discipline that makes the cancellation automatic is consistency of the virtual displacements. The imagined δθ must bend the chain without tearing it: pins stay pinned, ropes stay taut, slots keep guiding — every constraint honoured, or a force that should cancel starts doing phantom work. Done right, the method is shorter than any free-body ladder: the chapter 5 treatment of a three-member frame would cut two pins and solve four unknowns, while the virtual read sums external work terms and stops. Done wrong — a δ that separates a pin — the sums answer a mechanism that does not exist, which is why every solution here states its one degree of freedom before naming a single force.' },
  { kind: 'para', text: 'When does the chain view earn its keep? Whenever member FORCES are not the question — effort versus load is. Member weights and springs riding inside the chain enter individually as work terms (section 6\u2019s couple and spring forms), and multi-force members join the sum like any other body; the cancellations still happen at every pin. The honest boundary: if the question IS the internal forces — which link, which stress — virtual work gives the machine\u2019s overall exchange, and the chapter 5 frame analysis takes over for the member-by-member detail. The two methods are complements, not rivals: one prices the machine, the other dissects it.' },
]

/* ================= SEC 6 ================= */

const sec6Blocks602: Block[] = [
  { kind: 'heading', text: 'Couples, springs, and the machine census' },
  { kind: 'para', text: 'Two more work terms finish the toolkit, and the first is the couple. A pure moment M does no work through a translation, but through a rotation it delivers δU = M·δθ — the rotational twin of F·δ_f, and the natural currency of cranks, wrenches and shafts. The 6.1 register\u2019s couple is the calibration witness: M = 45 N·m working through a virtual twist δθ = 0.02 rad deposits δU = 45 × 0.02 = 0.9 J, positive when the couple drives the rotation and negative when it resists. In machine terms a couple on the input shaft trades against the load exactly as a force did on the pliers handle — same law, rotational dress: M·δθ = W·δ_w.' },
  { kind: 'para', text: 'The second term is the spring, and its sign is where marks are won and lost. A spring stretched or compressed against its stiffness k resists with force k·x, so the work DONE BY the spring through an extension δx is δU = −k·x·δx — negative while you deform it, positive when it returns. Integrating collects the stored energy: U_spring = ½k·x², recoverable in full for an ideal spring. The bench witness: k = 2.5 N/mm compressed to x = 30 mm stores ½·2.5·30² = 1125 N·mm = 1.125 J and pushes back with k·x = 75 N at that seat — and in a δU = 0 machine equation the spring\u2019s term simply rides alongside the force and couple terms, its sign announcing whether it is banking energy or spending it.' },
  { kind: 'para', text: 'The machine census, then — when does virtual work beat reaction-by-reaction? It wins outright on one-degree-of-freedom machines where the question is effort versus load: the pliers, the pulley-crank and the screw jack each collapsed to one motion-ratio reading and one line of arithmetic, where the frame method would have chased pin forces through every member. It still wins when couples or springs join the machine — their δU = M·δθ and −k·x·δx terms slot into the same single equation. It ties on static frames with no motion story, and it hands over entirely when the question turns to internal member forces. The rule of thumb is a DOF count: one virtual displacement per degree of freedom, one δU = 0 equation per displacement — no more, no less.' },
  { kind: 'para', text: 'The chapter\u2019s whole argument fits on a bench tag. δU = 0 prices any ideal machine in one line, with the force ratio as the inverse motion ratio — the pliers\u2019 150 N becoming 450 N, the crank\u2019s 100 lb holding 400 lb, the jack\u2019s 63.662 N holding 10 kN. The deltas come first from pure geometry, forces second, and the ledger closes to the millijoule: the 500 N table\u2019s 6 mm lift is 3 J on both sides of the equation. Friction then taxes the price — e = 0.060 on the register thread, actual effort 1064.339557 N against the ideal 63.661977 N — while leaving the motion untouched. Linked chains cancel internally by Newton\u2019s third law, couples and springs speak the same work language, and the mechanic leaves the bench owing nothing: every joule named, every ratio paid.' },
]

const termsBlocks602: Block[] = [
  { kind: 'terms', items: [
    { term: 'ideal machine', def: 'the frictionless, light-member reading of a mechanism, where δU = 0 collapses to F·δ_f = W·δ_w; it prices the exchange every real machine is then taxed against (the register jack\u2019s 63.661977 N before friction\u2019s 16.7×).' },
    { term: 'mechanical advantage', def: 'MA = W/F, the load-to-effort force ratio; ideally it equals the velocity ratio exactly — 3 for the pliers, 157.08 for the register screw jack.' },
    { term: 'velocity ratio', def: 'VR = δ_f/δ_w, the effort-motion to load-motion ratio; pure geometry (arms 180/60, handle arc 942.478 mm per 6 mm of pitch), read before any force is named.' },
    { term: 'lead angle', def: 'λ = atan(p/(2πr)) — the screw incline\u2019s slope in degrees; the register thread reads λ = 0.365°, shallow enough that friction (φ = 5.711°) makes it self-locking.' },
    { term: 'friction angle', def: 'φ = atan(μ); with μ = 0.10 the register reads φ = 5.711°. Raising effort follows tan(λ + φ), lowering follows tan(λ − φ) — and self-locking is simply λ < φ.' },
    { term: 'screw efficiency', def: 'e = tan λ/tan(λ + φ); the register jack\u2019s e = 0.060 (0.059814 at 6dp) means about 6% of the handle work lifts the load, and actual effort = ideal/e = 1064.339557 N.' },
    { term: 'floating pulley', def: 'a pulley whose axle moves with the load; it halves the rope-end motion (δ₄ = δ₂/2) and is the source of the pulley-crank\u2019s virtual-delta ratio 0.25.' },
    { term: 'two-force member', def: 'a link loaded only at its two end pins carries force along the pin axis and no moment — the three links of the chain figure, and the reason each has no work story of its own beyond its pin motions.' },
    { term: 'internal force cancellation', def: 'at every interior pin the two connected members push each other with equal and opposite forces at the SAME point; the two virtual-work terms cancel pairwise and only external loads survive in δU = 0.' },
    { term: 'virtual displacement', def: 'an imaginary, small, constraint-consistent motion used to price real forces; only its RATIO to the load\u2019s motion enters the machine law — which is why geometry alone, load unnamed, fixes the answer.' },
  ] },
]

const formulaBlocks602: Block[] = [
  { kind: 'formula', name: 'the ideal-machine law', latex: 'F\\,\\delta_f = W\\,\\delta_w', note: 'effort times its motion balances load times its motion; F/W = δ_w/δ_f and MA = VR ideally — the pliers\u2019 3, the jack\u2019s 157.08.' },
  { kind: 'formula', name: 'the pliers (double lever)', latex: 'F = P\\,\\frac{a}{b}', note: 'handle arm a, jaw arm b, same pivot angle δθ; at P = 150, a = 180, b = 60: F = 450 N.' },
  { kind: 'formula', name: 'the screw jack', latex: 'P = \\frac{W\\,p}{2 \\pi r}', note: 'one turn: handle arc 2πr, rise p; at W = 10 kN, p = 6 mm, r = 150 mm: P = 63.661977 N (63.662 at 3dp).' },
  { kind: 'formula', name: 'screw efficiency and the friction tax', latex: 'e = \\frac{\\tan\\lambda}{\\tan(\\lambda + \\varphi)}, \\quad P_{actual} = \\frac{P_{ideal}}{e}', note: 'λ = 0.365°, φ = 5.711° at μ = 0.10 → e = 0.060; actual = 63.661977/0.059814 = 1064.339557 N, a 16.7× tax.' },
  { kind: 'formula', name: 'the couple form', latex: '\\delta U = M\\,\\delta\\theta', note: 'a pure moment works through pure rotation; 45 N·m through 0.02 rad deposits 0.9 J.' },
  { kind: 'formula', name: 'the spring term', latex: '\\delta U = -k\\,x\\,\\delta x, \\quad U = \\tfrac{1}{2} k x^2', note: 'negative while the spring is deformed, positive as it returns; k = 2.5 N/mm at x = 30 mm banks 1.125 J.' },
]

const quizBlocks602: Block[] = [
  { kind: 'quiz', title: 'Check the machines', items: [
    { q: 'A one-degree-of-freedom machine, read ideally by virtual work, satisfies —',
      options: [
        'F·W = δ_f·δ_w — the forces multiply the way the motions do',
        'F = W·δ_w·δ_f — the effort equals the load times the product of both motions',
        'F + W = δ_f + δ_w — forces and motions add to the same total',
        'F/W = δ_f/δ_w — the force ratio equals the motion ratio in the same direction',
        'F·δ_f = W·δ_w — effort times its motion balances load times its motion, so F/W = δ_w/δ_f',
      ], answer: 4,
      explain: 'δU = 0 with only effort and load moving forces the two work products to be equal and opposite, and the INVERSE motion ratio fixes the force ratio — option 0 multiplies forces together as if work were quadratic, option 1 has wrong units and no balance, option 2 adds quantities that must be multiplied, and option 3 is the classic direction slip: the machine that moves the effort 3× as much multiplies the force 3×, so F/W = δ_w/δ_f, not δ_f/δ_w.' },
    { q: 'The register pulley-crank: δ₁ = 2 ft·δθ at the crank pin, δ₄ = 0.5 ft·δθ at the rope end, W = 400 lb. The ideal effort is —',
      options: [
        '25 lb — the ratio squared, (0.25)² applied to 400',
        '100 lb — P = W·δ₄/δ₁ = 400·0.5/2',
        '400 lb — the rope cannot change the force the load demands',
        '1600 lb — P = W·δ₁/δ₄, the ratio turned upside down',
        '50 lb — the ratio applied twice, 400·0.25/2',
      ], answer: 1,
      explain: 'The ideal law P·δ₁ = W·δ_w reads directly: P = 400·(0.5/2) = 100 lb. Option 3 inverts the ratio and would price a machine that moves the effort a quarter as much as the load — exactly backwards. Option 0 squares a ratio that is used once, option 4 applies it one and a half times, and option 2 forgets that the effort point moves four times as far as the load, which is precisely what lets 100 lb hold 400 lb.' },
    { q: 'The register screw jack: W = 10 kN, pitch p = 6 mm, handle radius r = 150 mm. The IDEAL handle effort is —',
      options: [
        '600 N — W·p/(2π) with the handle radius dropped',
        '60000 N — the work product 60000 mJ per turn read as a force in newtons',
        '63.662 N is the ACTUAL effort once friction (μ = 0.10) is included',
        '63.662 N — P = W·p/(2πr) = 10000·6/(2π·150), the pure ideal price',
        '6.37 N — the pitch-to-arc ratio applied to the load as a tenth',
      ], answer: 3,
      explain: 'One turn sweeps 2πr = 942.478 mm of handle arc and raises the nut one pitch, 6 mm, so P = W·p/(2πr) = 63.661977 N — 63.662 at 3dp. Option 0 loses the r that carries the whole handle geometry, option 1 confuses the energy ledger (60000 mJ) with a force, option 2 mislabels the number: 63.662 N is the ideal price, and friction LIFTS it to 1064.339557 N, and option 4 slips a decimal in the same division it claims to run.' },
    { q: 'The register jack\u2019s efficiency is e = 0.060. The honest reading is —',
      options: [
        'the jack lifts only 6% of its rated load and drops the rest',
        'the ideal effort must be MULTIPLIED by 0.060 to get the actual effort',
        'about 6% of the handle work lifts the load; actual = ideal/e = 63.661977/0.059814 = 1064.339557 N, a 16.7× tax',
        'the screw holds 60% of the load per turn and loses the rest to backlash',
        'friction removes 6 mm from every turn of rise',
      ], answer: 2,
      explain: 'Efficiency divides the useful work by the paid work: e = 0.060 means the 60000 mJ of lift per turn is bought with about 1003 J at the handle, hence actual effort = ideal/e. Option 1 divides when it should divide the other way — multiplying by e would price the jack CHEAPER than ideal, impossible for friction. Options 0 and 3 invent load-loss rules no ledger supports, and option 5 corrupts the kinematics: friction changes the price, never the 6 mm rise the pitch delivers.' },
    { q: 'A three-link chain carries a load W. Why do the internal pin forces never appear in δU = 0?',
      options: [
        'each pair acts equal and opposite on the two connected members at the SAME point, so the two work terms cancel exactly',
        'they are always zero in a statically determinate chain',
        'the principle of virtual work forbids internal forces in any mechanism',
        'the supports absorb them before the equation is written',
        'they cancel only when the members happen to be collinear',
      ], answer: 0,
      explain: 'Newton\u2019s third law delivers the cancellation: the pair R, −R is equal, opposite, and acts at one shared point with zero relative motion, so R·δ − R·δ = 0 term for term. Option 1 is false — the pin forces are real and often large (they size the pins), they just do no net work. Option 2 misstates the principle, which sums ALL forces and lets the algebra cancel the pairs; option 3 confuses work bookkeeping with support reactions; and option 4 adds a collinearity condition the cancellation never needed — the geometry of the chain is irrelevant to a pair acting at the same point.' },
  ] },
]

/* ---------- solution figures S1, S2 (ride Ex5 and Ex11) ---------- */

/* S1 — the Ex5 pliers variant: arms a = 150, b = 50 true to scale (1 px/mm), F = 360 N */
const mech6BS1 = (): string => {
  const b: string[] = []
  const px = 280, py = 190
  const ax = px + 150 * Math.cos(Math.PI * 5 / 6), ay = py - 150 * Math.sin(Math.PI * 5 / 6)
  const bx = px + 50 * Math.cos(-Math.PI / 6), by = py - 50 * Math.sin(-Math.PI / 6)
  b.push(mech6BLine(px, py, px + 150 * Math.cos(Math.PI * 5 / 6), py + 150 * Math.sin(Math.PI * 5 / 6), c62.faint, 3, '7 6'))
  b.push(mech6BLine(px, py, ax, ay, c62.ink, 5))
  b.push(mech6BLine(px, py, bx, by, c62.tealInk, 5))
  b.push(mech6BPin(px, py, 9))
  b.push(mech6BDim(150, 60, 280, 60, 'a = 150 mm', c62.mid))
  b.push(mech6BDim(322, 248, 392, 248, 'b = 50 mm', c62.mid))
  b.push(mech6BArc(px, py, 150, Math.PI * 5 / 6, Math.PI * 0.9, c62.amber, 1.6, '5 4'))
  b.push(mech6BArc(px, py, 50, -Math.PI / 6, -Math.PI * 0.2333, c62.teal, 1.6, '5 4'))
  b.push(mech6BArrow(ax + 20, ay - 34.6, ax + 5, ay - 8.7, c62.amber, 2.2))
  b.push(mech6BPill(170, 72, 'P = 120 N', c62.amber))
  b.push(mech6BArrow(bx - 95, by + 82, bx - 10, by + 8.7, c62.teal, 2.6))
  b.push(mech6BTxt(130, 296, 'F = 360 N', 12, c62.teal, 'start', '700'))
  b.push(mech6BTxt(430, 130, 'δ_h/δ_f = 3', 11.5, c62.ink, 'start', '700'))
  b.push(mech6BTxt(430, 150, 'MA = 3', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BTxt(430, 170, 'F = 120·150/50', 11.5, c62.mid, 'start'))
  return mech6BSvg(560, 306, 'The Ex5 pliers geometry with arms 150 and 50 millimetres true to scale about one pivot: hand force 120 newtons produces jaw force 360 newtons', b.join(''))
}

/* S2 — the Ex11 jack variant: W = 12 kN, p = 8 mm, r = 160 mm at 0.6 px/mm */
const mech6BS2 = (): string => {
  const b: string[] = []
  b.push(mech6BLine(120, 300, 480, 300, c62.ink, 2.5))
  b.push(mech6BHatch(130, 300, 470, 312, c62.mid, 10))
  b.push(mech6BPoly([[220, 300], [400, 300], [385, 272], [235, 272]], c62.panel, c62.ink, 2))
  b.push(mech6BRect(270, 222, 80, 50, c62.panel, c62.ink, 2))
  b.push(mech6BRect(280, 210, 60, 12, c62.panel2, c62.teal, 1.6))
  b.push(mech6BRect(295, 120, 30, 90, c62.white, c62.ink, 2))
  for (let i = 0; i < 6; i++) b.push(mech6BLine(295, 132 + i * 14, 325, 132 + i * 14, c62.mid, 1.2))
  b.push(mech6BDim(335, 132, 335, 146, 'p = 8 mm', c62.amber))
  b.push(mech6BLine(215, 130, 405, 130, c62.ink, 4))
  b.push(mech6BDim(390, 126, 450, 126, 'r = 160 mm', c62.mid))
  b.push(mech6BArrow(405, 138, 405, 182, c62.amber, 2.4))
  b.push(mech6BTxt(415, 164, 'P_actual = 1296.524707 N', 11, c62.amber, 'start', '700'))
  b.push(mech6BRect(250, 66, 120, 42, c62.panel, c62.ink, 2))
  b.push(mech6BTxt(310, 92, 'W = 12 kN', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BPill(450, 80, 'ideal 95.492966 N', c62.teal))
  b.push(mech6BPill(450, 108, 'λ = 0.456°, φ = 5.711°', c62.amber))
  b.push(mech6BPill(450, 136, 'e = 0.074 → tax 13.58×', c62.red))
  b.push(mech6BTxt(310, 330, 'ideal 95.492966 × 13.58 = 1296.524707 N — the Ex11 ledger, true to scale', 11.5, c62.mid, 'middle'))
  return mech6BSvg(620, 342, 'The Ex11 screw jack cross section with a 12 kilonewton load, 8 millimetre pitch and 160 millimetre handle: ideal effort 95.492966 newtons taxed to 1296.524707 newtons', b.join(''))
}

const exerciseBlocks602: Block[] = [
  { kind: 'exercises', title: 'Work the machines', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the register pliers: P = 150 N squeezed on a handle arm a = 180 mm, jaw arm b = 60 mm. The jaw force?', solution: [
        'Sol. One pivot, two arms, one ratio read.',
        'Now, the virtual squeeze: δ_h = a·δθ = 180·δθ at the handle tip and δ_f = b·δθ = 60·δθ at the jaw — the motion ratio δ_h/δ_f = 180/60 = 3.',
        'Then, the ideal law F·δ_f = P·δ_h with P = 150 N gives F = P·δ_h/δ_f = 150·180/60 = 450 N.',
        'So, the work check: 450·60·δθ = 27000·δθ against 150·180·δθ = 27000·δθ — even at every squeeze angle.',
        'Hence, F = 450 N (MA = a/b = 3), with no pin reaction computed.',
      ], answer: 'F = 450 N (MA = 3)' },
      { q: 'Ex2 — the pulley-crank variant: W = 300 lb raised by an effort on the same 2 ft crank, the rope cascade unchanged (δ₁ = 2 ft·δθ, δ₄ = 0.5 ft·δθ). The effort P?', solution: [
        'Sol. The register topology, a lighter load.',
        'Now, the deltas are rope geometry: δ₁ = 2 ft·δθ at the crank pin, the train halves twice to δ₄ = 0.5 ft·δθ, ratio δ₄/δ₁ = 0.25.',
        'Then, P·δ₁ = W·δ₄ gives P = 300·0.5/2 = 75 lb.',
        'So, the work check: 75·2 = 150 ft·lb against 300·0.5 = 150 ft·lb per radian — even.',
        'Hence, P = 75 lb holds 300 lb: a 4-to-1 force gain paid with a 4-to-1 motion price.',
      ], answer: 'P = 75 lb (δ₄/δ₁ = 0.25)' },
      { q: 'Ex3 — the work balance: a uniform 500 N table raised by one turn of the register jack (pitch 6 mm). The lift work?', solution: [
        'Sol. The ledger needs only load and rise.',
        'Now, the lift: W·h = 500 N × 6 mm = 3000 N·mm = 3000 mJ.',
        'Then, unit discipline: 3000 mJ = 3 J — one turn of the 6 mm-pitch jack delivers exactly this rise.',
        'So, ideally the handle pays the same 3 J: effort × handle arc = 3 J for whatever geometry turns the screw.',
        'Hence, the work balance is 3 J for the 500 N table raised 6 mm.',
      ], answer: '3 J (3000 mJ)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the shop jack: W = 5000 N, pitch p = 5 mm, handle radius r = 125 mm. The ideal effort, and the work ledger per turn?', solution: [
        'Sol. Same formula, smaller jack.',
        'Now, the motions per turn: handle arc 2πr = 2π·125 = 785.398163 mm against rise p = 5 mm — motion ratio 157.08.',
        'Then, P = W·p/(2πr) = 5000·5/785.398163 = 31.830989 N.',
        'So, the ledger closes: 31.830989 × 785.398163 mm = 25000 mJ = 25 J against 5000 × 5 mm = 25000 mJ ✓.',
        'Hence, P = 31.830989 N ideal — half the register load, five-sixths of its pitch-and-handle pair, and the ratio survives at 157.08.',
      ], answer: 'P = 31.830989 N; work per turn 25 J' },
      { q: 'Ex5 — the electrician\u2019s pliers: P = 120 N on a = 150 mm, jaw arm b = 50 mm. The jaw force?', solution: [
        'Sol. The pliers law with new arms.',
        'Now, the ratio: δ_h/δ_f = a/b = 150/50 = 3, so MA = 3.',
        'Then, F = P·a/b = 120·150/50 = 360 N.',
        'So, the work check: 360·50·δθ = 18000·δθ against 120·150·δθ = 18000·δθ — even.',
        'Hence, F = 360 N; see the geometry below, arms true to scale.',
      ], answer: 'F = 360 N (MA = 3)',
        figures: [{ caption: 'the Ex5 pliers geometry, arms true to scale (a = 150, b = 50, 1 px per mm): the same δθ sweeps 150·δθ at the handle and 50·δθ at the jaw, F = 120·150/50 = 360 N', svg: mech6BS1() }] },
      { q: 'Ex6 — the couple term: a 30 N·m coupling works through a virtual twist δθ = 0.035 rad. The virtual work?', solution: [
        'Sol. The couple form of the work law.',
        'Now, δU = M·δθ = 30 × 0.035 = 1.05 J, positive — the couple drives the twist.',
        'Then, the machine reading: whatever load the shaft serves must return exactly 1.05 J through its own motion pair.',
        'So, at the same torque the debit scales with the twist: 0.07 rad would cost 2.10 J — the couple is priced per radian, like the force per millimetre.',
        'Hence, δU = 1.05 J for the 30 N·m couple through 0.035 rad.',
      ], answer: 'δU = 1.05 J' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the register screw jack, end to end: W = 10000 N, p = 6 mm, r = 150 mm. The ideal effort at 3dp and the one-turn ledger?', solution: [
        'Sol. The register jack, priced from geometry alone.',
        'Now, the handle arc per turn: 2πr = 2π·150 = 942.477796 mm; the rise: p = 6 mm; motion ratio 942.478/6 = 157.08.',
        'Then, the ideal effort: P = W·p/(2πr) = 10000·6/942.477796 = 63.661977 N (63.662 at 3dp).',
        'So, the ledger: 63.661977 × 942.477796 = 60000 mJ against 10000 × 6 mm = 60000 mJ — even to the millijoule.',
        'Hence, P = 63.662 N ideal holds 10 kN, and the 500 N table\u2019s one-turn share of that ledger is 3 J.',
      ], answer: 'P = 63.661977 N (63.662 at 3dp); ledger 60000 mJ per turn' },
      { q: 'Ex8 — the long-crank hoist: W = 600 lb on the same rope cascade but a 3 ft crank (δ₁ = 3 ft·δθ, δ₄ = 0.75 ft·δθ). The effort P?', solution: [
        'Sol. The register topology with a longer crank and a heavier load.',
        'Now, the deltas: the crank pin sweeps δ₁ = 3 ft·δθ; the halving cascade delivers δ₄ = 0.75 ft·δθ, so δ₄/δ₁ = 0.75/3 = 0.25 — the same ratio, because crank length scales BOTH deltas.',
        'Then, P·δ₁ = W·δ₄ gives P = 600·0.75/3 = 600·0.25 = 150 lb.',
        'So, the work check: 150·3 = 450 ft·lb against 600·0.75 = 450 ft·lb per radian — even.',
        'Hence, P = 150 lb raises 600 lb: the 0.25 ratio is rope geometry and survives crank changes intact.',
      ], answer: 'P = 150 lb (δ₄/δ₁ = 0.25)' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — the shop jack meets friction: W = 5000 N, p = 5 mm, r = 125 mm, μ = 0.10. The ideal effort, the efficiency, and the actual effort?', solution: [
        'Sol. The smaller jack rides the same thread slope.',
        'Now, the ideal effort: P = 5000·5/(2π·125) = 31.830989 N.',
        'Then, the angles: p/(2πr) = 5/785.398163 = 0.0063662 — the register ratio exactly (6/942.478), so λ = 0.365° and with μ = 0.10, φ = 5.711°.',
        'So, the efficiency: e = tan(0.365°)/tan(6.076°) = 0.060 (0.059814 at 6dp) — thread geometry, not load size.',
        'Then, the actual effort: P_actual = 31.830989/0.059814 = 532.169778 N — exactly half the register jack\u2019s 1064.339557 N, because the ideal halved while e stayed put.',
        'Hence, ideal 31.830989 N, e = 0.060, actual 532.169778 N — the 16.7× tax, honestly halved.',
      ], answer: 'P_actual = 532.169778 N (ideal 31.830989 N, e = 0.060)' },
      { q: 'Ex10 — the spring seat: k = 2.5 N/mm compressed to x = 30 mm. The stored energy, the hold force, and the sign of the spring\u2019s work while being compressed?', solution: [
        'Sol. The spring term, priced and banked.',
        'Now, the force at the seat: k·x = 2.5·30 = 75 N, and the incremental work the spring TAKES while compressed further is δU = −k·x·δx — negative by the spring, positive by the hand.',
        'Then, integrating from 0 to 30 mm: U_spring = ½k·x² = ½·2.5·30² = 1125 N·mm = 1.125 J.',
        'So, the ledger: the hand pays 1.125 J, the spring banks 1.125 J, and release returns every millijoule — the minus sign was the banking all along.',
        'Hence, U = 1.125 J stored, hold force 75 N at x = 30 mm.',
      ], answer: 'U = ½k·x² = 1.125 J stored (k·x = 75 N)' },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the coarser jack with friction: W = 12000 N, p = 8 mm, r = 160 mm, μ = 0.10. The ideal effort, the new angles, and the actual effort?', solution: [
        'Sol. A different thread slope: recompute the angles, not just the loads.',
        'Now, the ideal effort: P = W·p/(2πr) = 12000·8/(2π·160) = 95.492966 N.',
        'Then, the angles: λ = atan(8/1005.309649) = 0.456° (0.455936 at 6dp) — a coarser pitch on a shorter handle makes a STEEPER ramp than the register\u2019s 0.365°; φ stays 5.711° at μ = 0.10.',
        'So, the efficiency: e = tan(0.456°)/tan(6.167°) = 0.074 (0.073653 at 6dp) — the steeper thread is taxed more gently.',
        'Then, the actual effort: P_actual = 95.492966/0.073653 = 1296.524707 N — a 13.58× tax against the register\u2019s 16.7×.',
        'Hence, ideal 95.492966 N, e = 0.074, actual 1296.524707 N; see the cross-section below.',
      ], answer: 'P_actual = 1296.524707 N (ideal 95.492966 N, e = 0.074)',
        figures: [{ caption: 'the Ex11 jack, true to scale (handle 160 mm at 0.6 px per mm): ideal 95.492966 N taxed ×13.58 to 1296.524707 N at λ = 0.456°, e = 0.074', svg: mech6BS2() }] },
      { q: 'Ex12 — the scissor linkage by virtual ratios: the linkage ratio reads P/Q = (c/d)·(1 + b/a) with c = 50, d = 25, a = 60, b = 120. The effort P that holds Q = 150 N?', solution: [
        'Sol. Linked bodies, one equation, zero pin forces.',
        'Now, the kinematics: the scissor\u2019s two cascaded motion pairs give P/Q = (c/d)·(1 + b/a) — the virtual-delta ratio read straight off the geometry.',
        'Then, with c = 50, d = 25, a = 60, b = 120: P/Q = (50/25)·(1 + 120/60) = 2·3 = 6.',
        'So, holding Q = 150 N needs P = 6·150 = 900 N — and every internal pin force in the scissor cancelled pairwise before the equation was written.',
        'Hence, P = 900 N (ratio 6), the whole exchange priced from four arm lengths.',
      ], answer: 'P = 900 N (P/Q = 6)' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the register jack doubled: W = 20000 N on the SAME thread (p = 6 mm, r = 150 mm, μ = 0.10). The ideal effort, the actual effort, and the one-turn ledger — and what stays fixed?', solution: [
        'Sol. The register jack doubled, tax riding along.',
        'Now, the ideal effort: P = 20000·6/(2π·150) = 127.323954 N — exactly twice the register\u2019s 63.661977 N, because W doubled while p and r stayed put.',
        'Then, the angles: p/(2πr) = 6/942.477796 is unchanged, so λ = 0.365°, φ = 5.711°, e = tan(0.365°)/tan(6.076°) = 0.060 — the efficiency is thread geometry and never heard of the load.',
        'So, the actual effort: P_actual = 127.323954/0.059814 = 2128.679114 N — exactly twice 1064.339557 N; the tax scales with the ideal, honestly.',
        'And the ledger per turn: handle pays 127.323954 × 942.478 mm = 120000 mJ ideally against 20000 × 6 mm = 120000 mJ ✓; with friction the hand pays 120000/0.059814 ≈ 2006 J.',
        'Hence, ideal 127.323954 N, actual 2128.679114 N, e = 0.060, 120 J per turn — double on every force line, identical on every geometry line.',
      ], answer: 'P_actual = 2128.679114 N (ideal 127.323954 N, e = 0.060; 120 J per turn)' },
    ] },
  ] },
]


export const lessonMech602: Lesson = {
  id: 'mech-machines-linked-bodies-virtual-work',
  number: '6.2',
  title: 'Machines and Linked Bodies by Virtual Work',
  concepts: [
    'ideal machine law',
    'mechanical advantage',
    'pliers linkage',
    'pulley-crank',
    'screw jack',
    'screw efficiency',
    'linked-body chains',
    'couple and spring work',
  ],
  objectives: [
    'State the ideal-machine law F·δ_f = W·δ_w from δU = 0 and read every machine as an exchange: F/W = δ_w/δ_f, with MA = VR ideally (pliers 3, register jack 157.08)',
    'Work linkage machines by virtual ratios: the pliers F = P·a/b = 150·180/60 = 450 N, and the pulley-crank P = W·δ₄/δ₁ = 400·0.5/2 = 100 lb on the δ₁ = 2 ft·δθ, δ₄ = 0.5 ft·δθ, ratio-0.25 cascade',
    'Price the screw jack P = W·p/(2πr) = 10000·6/(2π·150) = 63.661977 N (63.662 at 3dp) and close the work balance: 500 N × 6 mm = 3000 mJ = 3 J, and 60000 mJ per turn for the full 10 kN jack',
    'Compute the friction tax: λ = 0.365°, φ = 5.711°, e = tan λ/tan(λ + φ) = 0.060, actual effort = ideal/e = 1064.339557 N (a 16.7× tax) — and why self-locking is the same φ > λ reading',
    'Use linked-body chains: internal pin forces cancel pairwise at the same point (Newton\u2019s third law), leaving only external work in δU = 0 — the three-link chain reduction and the scissor ratio P/Q = (c/d)(1 + b/a)',
    'Ride the couple and spring terms δU = M·δθ (45 N·m × 0.02 rad = 0.9 J) and δU = −k·x·δx with ½k·x² stored (2.5 N/mm at 30 mm banks 1.125 J), and judge when virtual work beats reaction-by-reaction',
  ],
  prerequisites: ['mech-frames-and-machines-multi-force-members', 'mech-wedges-and-the-screw-jack'],
  sources: ['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics'],
  blocks: [
    ...openingBlocks602,
    ...sec1Blocks602,
    ...sec2Blocks602,
    ...sec3Blocks602,
    ...sec4Blocks602,
    ...sec5Blocks602,
    ...sec6Blocks602,
    ...termsBlocks602,
    ...formulaBlocks602,
    ...quizBlocks602,
    ...exerciseBlocks602,
  ],
}

/* ================================================================== */
/* lesson 6.3 — from docs/research/mech-ch06-wip/part-mech603.ts        */
/* (the part's c63 palette + f63 font + mech6C helpers ride its own  */
/*  names — value-identical DLD slate, disjoint stems, no surgery)      */
/* ================================================================== */
/* part-mech603 — seat 6.3 'The Potential-Energy Reading' (ENG RUN 11).
 * STAGED SEATS stub (v9.1 lever 5): the palette + font + helper family mech6C
 * are PRE-BUILT and must ride these names byte-identically — fill each section
 * const with content via Edit, never rename the helpers, never touch the export
 * (fill its concepts/objectives at the last stage). Every number rides the
 * 40 GREEN pins of scripts/pin_check_mech6.py at 6-dp exactly.
 * Staged saves: opening first, then sec1..sec6 prose, then terms + formula +
 * quiz + exercises (solutions carry figures), then the filled export. */

const c63 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f63 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech6CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6CTxt = (x: number, y: number, s: string, size = 13, color = c63.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f63}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6CLine = (x1: number, y1: number, x2: number, y2: number, color = c63.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6CRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6CCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6CPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6CDot = (x: number, y: number, color = c63.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech6CArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c63.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech6CArrow = (x1: number, y1: number, x2: number, y2: number, color = c63.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech6CHatch = (x1: number, y1: number, x2: number, y2: number, color = c63.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech6CDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c63.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech6CTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech6CTxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour on the ring (r = 11 >= 10.5) */
const mech6CBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c63.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f63}" font-size="11.5" fill="${c63.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* chip label: computed pill width, text never smaller than 10.5 (P17 floor 9.5) */
const mech6CPill = (x: number, y: number, s: string, ring: string, ink = c63.ink, fill = c63.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f63}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
/* pivot pin: small light disc with dark ring + a ground hatch option */
const mech6CPin = (x: number, y: number, r = 7, color = c63.ink): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c63.white}" stroke="${color}" stroke-width="2.2"/>` +
  `<circle cx="${x}" cy="${y}" r="2.4" fill="${color}"/>`

/* ==== STAGE FIGURES (all geometry computed from the pin engine's register) ==== */

/* F4 (sec1) — conservative vs dissipative round-trip audit */
const mc4conservative = (): string => {
  const b: string[] = []
  /* panel A: weight lowered onto a spring — energy returned */
  b.push(mech6CTxt(160, 40, 'CONSERVATIVE — energy returns', 11.5, c63.teal, 'middle', '700'))
  b.push(mech6CLine(60, 250, 260, 250, c63.ink, 2))                     /* bench line */
  b.push(mech6CHatch(60, 250, 260, 262, c63.mid, 7))
  b.push(mech6CRect(145, 190, 30, 34, c63.panel, c63.ink, 2))           /* crate weight */
  b.push(mech6CTxt(160, 212, '60 N', 10.5, c63.ink, 'middle', '700'))
  /* spring below the crate path (shown compressed) */
  for (let i = 0; i < 5; i++) {
    const yy = 224 + i * 5.2
    b.push(mech6CLine(150, yy, 170, yy + 2.6, c63.teal, 1.6))
  }
  b.push(mech6CArrow(160, 150, 160, 186, c63.teal))
  b.push(mech6CTxt(160, 132, 'lower it: store charges', 10.5, c63.teal, 'middle', '600'))
  b.push(mech6CArrow(196, 186, 196, 150, c63.green))
  b.push(mech6CTxt(196, 118, 'release: store pays back', 10.5, c63.green, 'middle', '600'))
  b.push(mech6CTxt(160, 292, 'V = W·y and V = ½k·x² — a function of POSITION', 10.5, c63.ink, 'middle', '600'))
  /* panel B: block dragged along a rough floor — energy burned */
  b.push(mech6CTxt(560, 40, 'DISSIPATIVE — billing per path', 11.5, c63.red, 'middle', '700'))
  b.push(mech6CLine(430, 250, 690, 250, c63.ink, 2))
  b.push(mech6CHatch(430, 250, 690, 262, c63.mid, 9))
  b.push(mech6CRect(520, 216, 44, 34, c63.panel, c63.ink, 2))           /* dragged block */
  b.push(mech6CTxt(542, 238, 'block', 10.5, c63.ink, 'middle', '600'))
  b.push(mech6CArrow(600, 233, 660, 233, c63.amber))
  b.push(mech6CTxt(628, 222, 'P drags', 10.5, c63.amber, 'middle', '600'))
  /* friction squiggles behind the block */
  b.push(mech6CLine(468, 244, 478, 240, c63.red, 1.6))
  b.push(mech6CLine(482, 244, 492, 240, c63.red, 1.6))
  b.push(mech6CLine(496, 244, 506, 240, c63.red, 1.6))
  b.push(mech6CTxt(478, 206, 'friction burns it', 10.5, c63.red, 'middle', '600'))
  b.push(mech6CTxt(560, 292, 'drag out and back: the floor keeps the difference — no V exists', 10.5, c63.ink, 'middle', '600'))
  return mech6CSvg(740, 310, 'Conservative versus dissipative: a weight lowered onto a spring returns every joule on release while a block dragged along a rough floor loses the energy to friction, so only the left case has a potential function V', b.join(''))
}

/* F3 (sec3) — the spring-board geometry, ghost seat q = 0 and equilibrium seat */
const mc4board = (): string => {
  const b: string[] = []
  const c = 0.088541
  const px = (m: number) => 140 + m * Math.cos(c)
  const py = (m: number) => 330 - m * Math.sin(c)
  /* ground + pivot */
  b.push(mech6CLine(80, 336, 420, 336, c63.ink, 2))
  b.push(mech6CHatch(80, 336, 420, 348, c63.mid, 12))
  b.push(mech6CPin(140, 330, 8))
  b.push(mech6CTxt(126, 368, 'O', 11.5, c63.ink, 'middle', '700'))
  /* ghost bar (dashed) at q = 0 with the free spring */
  b.push(mech6CLine(140, 330, 380, 330, c63.faint, 2, '7 5'))
  b.push(mech6CDot(290, 330, c63.faint, 3.5))
  b.push(mech6CLine(290, 262, 290, 326, c63.faint, 1.4, '4 3'))
  b.push(mech6CTxt(196, 302, 'ghost: q = 0, spring free, V = 0', 10.5, c63.faint, 'middle', '600'))
  /* solid bar at q_eq */
  b.push(mech6CLine(140, 330, px(240), py(240), c63.ink, 3))
  /* spring from overhead bracket to the seat at arm 150 */
  const sx = px(150), sy = py(150)
  b.push(mech6CRect(sx - 24, 250, 48, 10, c63.panel, c63.ink, 1.6))
  for (let i = 0; i < 4; i++) {
    const t0 = 264 + i * 11
    b.push(mech6CLine(sx - 8, t0, sx + 8, t0 + 5.5, c63.teal, 1.8))
  }
  b.push(mech6CLine(sx, 264, sx, sy, c63.teal, 1.2))
  b.push(mech6CDot(sx, sy, c63.teal, 4))
  b.push(mech6CPill(sx + 14, 236, 'x = 150·q = 13.281 mm', c63.teal, c63.tealInk))
  /* weight at arm 200 */
  const wx = px(200), wy = py(200)
  b.push(mech6CDot(wx, wy, c63.amber, 5))
  b.push(mech6CArrow(wx, wy + 6, wx, wy + 52, c63.amber))
  b.push(mech6CTxt(wx + 9, 372, 'W = 40 N', 10.5, c63.amber, 'start', '700'))
  /* arms dimensioned */
  b.push(mech6CDim(140, 384, 290, 384, 'arm 150 mm'))
  b.push(mech6CDim(140, 404, 340, 404, 'arm 200 mm'))
  b.push(mech6CPill(px(240) + 6, py(240) + 2, 'q_eq = 0.088541 rad', c63.orange, c63.ink))
  return mech6CSvg(740, 430, 'The spring-board: a bar pivoted at O carries a spring of stiffness 4 newtons per millimetre on a 150 millimetre arm and a 40 newton weight on a 200 millimetre arm; the ghost dashed bar is the spring-free seat at q = 0 and the solid bar sits at the equilibrium tilt 0.088541 radians with the spring stretched 13.281 millimetres', b.join(''))
}

/* F1 (sec3) — V(q) true to scale from the engine register */
const mc4vcurve = (): string => {
  const b: string[] = []
  /* axes */
  b.push(mech6CLine(50, 400, 710, 400, c63.ink, 1.8))
  b.push(mech6CLine(60, 420, 60, 55, c63.ink, 1.8))
  b.push(mech6CTxt(400, 434, 'q (rad)', 11, c63.ink, 'middle', '600'))
  b.push(mech6CTxt(34, 60, 'V (N·mm)', 11, c63.ink, 'middle', '600'))
  /* V = 0 dashed axis */
  b.push(mech6CLine(60, 310.5, 700, 310.5, c63.mid, 1.2, '5 5'))
  b.push(mech6CTxt(700, 306, 'V = 0', 10.5, c63.mid, 'end', '600'))
  /* the curve (computed points, engine register) */
  b.push(`<polyline points="60.0,278.7 102.7,310.5 145.3,335.9 188.0,354.9 230.7,367.4 291.6,374.0 316.0,372.9 358.7,365.9 401.3,352.5 444.0,332.5 486.7,305.9 529.3,272.8 614.7,187.0 700.0,74.8" fill="none" stroke="${c63.teal}" stroke-width="2.6"/>`)
  /* q ticks */
  b.push(mech6CDim(102.7, 418, 316.0, 418, '0.1 rad'))
  b.push(mech6CDim(102.7, 442, 529.3, 442, '0.2 rad'))
  /* equilibrium dot + register pill */
  b.push(mech6CDot(291.6, 374.0, c63.amber, 6))
  b.push(mech6CPill(280, 388, 'q_eq = 0.088541, V = −354.624981', c63.amber))
  b.push(mech6CDot(102.7, 310.5, c63.ink, 4))
  b.push(mech6CTxt(112, 296, 'V(0) = 0 — the spring-free seat', 10.5, c63.ink, 'start', '600'))
  /* slope arrows: drift directions */
  b.push(mech6CArrow(180, 350, 150, 344, c63.green))
  b.push(mech6CArrow(620, 200, 650, 185, c63.red))
  b.push(mech6CTxt(214, 384, 'drift home', 10.5, c63.green, 'middle', '600'))
  b.push(mech6CTxt(500, 66, 'steep climb — spring dominates', 10.5, c63.red, 'start', '600'))
  return mech6CSvg(740, 450, 'The spring-board stored energy curve V of q equals 45000 q squared minus 8000 sin q in newton millimetres, true to scale: V of 0 is 0, the valley floor sits at q 0.088541 with V minus 354.624981, and the spring side climbs steeply beyond q 0.16', b.join(''))
}

/* F2 (sec4) — the three temperaments side by side */
const mc4triad = (): string => {
  const b: string[] = []
  /* panel A: valley V = 6(q-0.4) squared drawn x60 */
  b.push(mech6CTxt(130, 40, 'VALLEY — stable', 11.5, c63.teal, 'middle', '700'))
  b.push(`<polyline points="40,132.4 62.5,157.6 85,175.6 107.5,186.4 130,190 152.5,186.4 175,175.6 197.5,157.6 220,132.4" fill="none" stroke="${c63.teal}" stroke-width="2.4"/>`)
  b.push(mech6CLine(40, 220, 220, 220, c63.ink, 1.6))
  b.push(mech6CDot(130, 190, c63.ink, 5))
  b.push(mech6CPill(106, 240, 'd²V = +12', c63.teal, c63.tealInk))
  b.push(mech6CTxt(130, 268, 'd²V > 0 — nudges climb back', 10.5, c63.ink, 'middle', '600'))
  /* panel B: crest V = 8000 cos q drawn x0.1, q in [-0.3, 0.3] */
  b.push(mech6CTxt(350, 40, 'CREST — unstable', 11.5, c63.red, 'middle', '700'))
  b.push(`<polyline points="260,150 290,130.2 320,118.3 350,114.3 380,118.3 410,130.2 440,150" fill="none" stroke="${c63.red}" stroke-width="2.4"/>`)
  b.push(mech6CLine(260, 220, 440, 220, c63.ink, 1.6))
  b.push(mech6CDot(350, 114.3, c63.ink, 5))
  b.push(mech6CPill(314, 240, 'd²V = −8000', c63.red, c63.ink))
  b.push(mech6CTxt(350, 268, 'd²V < 0 — nudges fall away', 10.5, c63.ink, 'middle', '600'))
  /* panel C: rail V = 24 J flat */
  b.push(mech6CTxt(580, 40, 'RAIL — neutral', 11.5, c63.orange, 'middle', '700'))
  b.push(mech6CLine(480, 190, 680, 190, c63.orange, 2.4))
  b.push(mech6CLine(480, 220, 680, 220, c63.ink, 1.6))
  b.push(mech6CRect(530, 196, 22, 22, c63.panel, c63.orange, 2))
  b.push(mech6CRect(620, 196, 22, 22, c63.panel, c63.orange, 2))
  b.push(mech6CPill(552, 240, 'd²V = 0', c63.orange, c63.ink))
  b.push(mech6CTxt(580, 268, 'd²V = 0 — rest anywhere, 24 J flat', 10.5, c63.ink, 'middle', '600'))
  return mech6CSvg(740, 290, 'The three temperaments side by side: a quadratic valley with curvature plus 12 returning every nudge, a crest V = 8000 cos q with curvature minus 8000 shedding every nudge, and a level rail with V flat at 24 joules where every position is equilibrium', b.join(''))
}

/* F5 (sec5) — the quadratic well c = 12, q0 = 0.4, drawn x60 */
const mc4well = (): string => {
  const b: string[] = []
  b.push(`<polyline points="80,132.4 125,157.6 170,175.6 215,186.4 260,190 305,186.4 350,175.6 395,157.6 440,132.4" fill="none" stroke="${c63.teal}" stroke-width="2.6"/>`)
  b.push(mech6CLine(60, 260, 460, 260, c63.ink, 1.8))
  b.push(mech6CDot(260, 190, c63.amber, 6))
  b.push(mech6CTxt(260, 214, 'vertex: dV = 0', 10.5, c63.ink, 'middle', '700'))
  /* q0 dimension */
  b.push(mech6CDim(80, 236, 260, 236, 'q₀ = 0.4'))
  b.push(mech6CDim(260, 236, 440, 236, '0.4'))
  /* slope arrows toward the vertex */
  b.push(mech6CArrow(140, 158, 180, 180, c63.green))
  b.push(mech6CArrow(380, 158, 340, 180, c63.green))
  b.push(mech6CTxt(152, 126, 'downhill', 10.5, c63.green, 'middle', '600'))
  b.push(mech6CTxt(368, 126, 'downhill', 10.5, c63.green, 'middle', '600'))
  b.push(mech6CPill(496, 190, 'd²V = +12', c63.teal, c63.tealInk))
  b.push(mech6CTxt(508, 224, 'at EVERY angle —', 10.5, c63.ink, 'middle', '600'))
  b.push(mech6CTxt(508, 242, 'the same verdict', 10.5, c63.ink, 'middle', '600'))
  b.push(mech6CTxt(508, 260, 'up close or far out', 10.5, c63.ink, 'middle', '600'))
  b.push(mech6CTxt(260, 300, 'V = ½ · 12 · (q − 0.4)² N·mm, drawn ×60 — the prototype valley', 11, c63.ink, 'middle', '700'))
  return mech6CSvg(740, 320, 'The quadratic well V equals one half times 12 times q minus 0.4 squared: vertex flat at q 0.4, curvature plus 12 at every angle, slope arrows pointing home from both sides', b.join(''))
}

/* F6 (sec6) — the directional rule: drift is downhill in V */
const mc4direction = (): string => {
  const b: string[] = []
  /* a generic hill: up then down */
  b.push(`<path d="M 80 250 C 180 240, 220 100, 350 96 C 480 100, 520 240, 620 250" fill="none" stroke="${c63.teal}" stroke-width="2.6"/>`)
  b.push(mech6CLine(60, 262, 640, 262, c63.ink, 1.6))
  /* left slope: dV/dq > 0, drift back */
  b.push(mech6CDot(170, 196, c63.amber, 6))
  b.push(mech6CArrow(170, 196, 130, 216, c63.green))
  b.push(mech6CTxt(126, 284, 'dV/dq > 0: drifts back', 10.5, c63.green, 'middle', '600'))
  /* crest: rest */
  b.push(mech6CDot(350, 96, c63.amber, 6))
  b.push(mech6CTxt(350, 78, 'flat point: rests', 10.5, c63.ink, 'middle', '700'))
  b.push(mech6CTxt(350, 60, 'd²V says if it holds', 10.5, c63.mid, 'middle', '600'))
  /* right slope: dV/dq < 0, drift forward */
  b.push(mech6CDot(530, 196, c63.amber, 6))
  b.push(mech6CArrow(530, 196, 570, 216, c63.green))
  b.push(mech6CTxt(574, 284, 'dV/dq < 0: drifts forward', 10.5, c63.green, 'middle', '600'))
  b.push(mech6CTxt(350, 300, 'the ball rolls downhill in V — equilibrium is where downhill stops', 11, c63.ink, 'middle', '700'))
  return mech6CSvg(740, 310, 'The directional rule: on a rising slope the released system drifts back toward smaller q, on a falling slope it drifts forward, and at the flat point it rests with the second derivative deciding whether the rest holds', b.join(''))
}

/* S1 (solution figure, E9) — the balance bars at the equilibrium angle */
const S1balance = (): string => {
  const b: string[] = []
  b.push(mech6CTxt(60, 40, 'the stationarity balance at q_eq = 0.088541 rad', 11.5, c63.ink, 'start', '700'))
  /* bar 1: spring rate 90000·q */
  b.push(mech6CRect(70, 60, 597.7, 26, c63.teal, c63.ink, 1.6))
  b.push(mech6CTxt(78, 78, 'spring rate 90000·q = 7968.69 N·mm/rad', 10.5, c63.white, 'start', '700'))
  /* bar 2: weight rate 8000·cos q */
  b.push(mech6CRect(70, 96, 597.7, 26, c63.amber, c63.ink, 1.6))
  b.push(mech6CTxt(78, 114, 'weight rate 8000·cos q = 7968.66 N·mm/rad (at the 6-dp angle)', 10.5, c63.ink, 'start', '700'))
  b.push(mech6CTxt(60, 150, 'equal at the true root — the residual dV/dq there is 9.09 × 10⁻¹³', 10.5, c63.mid, 'start', '600'))
  b.push(mech6CPill(66, 196, 'd²V = +90707.400451', c63.teal, c63.tealInk))
  b.push(mech6CPill(258, 196, 'STABLE — a valley', c63.teal, c63.tealInk))
  return mech6CSvg(740, 230, 'The stationarity balance for the spring board at the equilibrium angle 0.088541 radians: the spring rate bar 7968.69 and the weight rate bar 7968.66 newton millimetres per radian are equal at the true root, and the curvature plus 90707.400451 gives the stable verdict', b.join(''))
}

/* S2 (solution figure, E4) — the well of E4 with its verdict */
const S2well = (): string => {
  const b: string[] = []
  b.push(`<polyline points="40,72.4 62,85.6 84,94.6 106,100.4 128,103 150,100.4 172,94.6 194,85.6 216,72.4" fill="none" stroke="${c63.teal}" stroke-width="2.4"/>`)
  b.push(mech6CLine(30, 128, 226, 128, c63.ink, 1.6))
  b.push(mech6CDot(128, 103, c63.amber, 5))
  b.push(mech6CTxt(128, 62, 'vertex flat: dV = 0', 10.5, c63.ink, 'middle', '700'))
  b.push(mech6CDim(40, 118, 128, 118, '0.4'))
  b.push(mech6CDim(128, 118, 216, 118, '0.4'))
  b.push(mech6CPill(248, 96, 'd²V = +12', c63.teal, c63.tealInk))
  b.push(mech6CPill(232, 130, 'STABLE', c63.teal, c63.tealInk))
  b.push(mech6CTxt(130, 158, 'V = ½ · 12 · (q − 0.4)² N·mm (drawn ×30)', 10.5, c63.ink, 'middle', '600'))
  return mech6CSvg(340, 180, 'Solution diagram for the quadratic well exercise: the parabola with vertex at q 0.4 where dV is zero and the curvature is plus 12 at every angle, the stable verdict', b.join(''))
}

/* ==== SECTION CONSTS (fill by Edit; the export below already spreads them) ==== */

const openingBlocks603: Block[] = [
  { kind: 'heading', text: 'The Potential-Energy Reading' },
  { kind: 'para', text: 'Two lessons of this chapter priced machines by their motion: a virtual move went through the linkage, every active force paid its $\\delta U$, and the balance handed over the effort. This lesson re-reads the same balance in a different currency. When every active force is CONSERVATIVE — a weight, a spring — its work on any move is just the drop in a stored quantity, the potential energy $V$. The work balance $\\delta U = 0$ becomes $\\delta V = 0$: an equilibrium position is a place where the stored energy is STATIONARY, a valley floor, a crest top or a level rail.' },
  { kind: 'para', text: 'The reading buys three things the reaction-ledger never sold at any price. First, the reactions still never enter — a roller, a pin or a smooth wall does no virtual work, so it does no shape to $V$ either. Second, the unknown is found directly as a POSITION: differentiate $V$, set the slope to zero, solve. Third — and this is the gift no other statics tool gives — the sign of the SECOND derivative tells you whether the position will hold: a valley ($d^2V > 0$) is stable, a crest ($d^2V < 0$) is unstable, a level rail ($d^2V = 0$) is neutral. A mechanism can be honest about its own temperament.' },
  { kind: 'para', text: 'The witness is our own spring-board: a bar pinned at O carrying a spring through a 150 mm arm and a 40 N weight on a 200 mm arm. Its stored energy $V(q)$ mixes a spring term and a weight term; the bisection lands the equilibrium at $q = 0.088541$ rad and the second derivative reads $+90707.400451$ — a valley, stable. The same bar flipped weight-up reads $-8000$ at the crest top; the same weight on a level rail reads a flat 24 J at every position. Three verdicts, one instrument.' },
]

const sec1Blocks603: Block[] = [
  { kind: 'heading', text: 'Conservative forces and the potential function' },
  { kind: 'para', text: 'A force is CONSERVATIVE when the work it does moving between two points depends only on the points, never on the path taken between them. Lift a 40 N weight 0.6 m by any route — straight up, an inclined ramp, a zigzag — and the force of gravity takes $40 \\times 0.6 = 24\\;\\text{J}$ out of the move every time. Stretch a spring from $x_1$ to $x_2$ along any excursion and the spring bank changes by the same $\\tfrac{1}{2}k(x_2^2 - x_1^2)$. That path-independence is the entire definition, and it licenses a bookkeeping shortcut: instead of accumulating work along each path, store a number at every POSITION and charge the move as the drop in that number.' },
  { kind: 'para', text: 'The stored number is the potential energy $V$. For a weight, height is the only thing gravity cares about, so $V = W \\cdot y$ with $y$ measured from any datum you like — and the datum choice shifts every $V$ by a constant, which the coming sections show is harmless. For a spring of stiffness $k$ with extension $x$ from its free length, the stored energy is $V = \\tfrac{1}{2}kx^2$: stretch it 13.281 mm at $k = 4\\;\\text{N/mm}$ and the bank holds $\\tfrac{1}{2} \\cdot 4 \\cdot 13.281^2 = 352.775$ N·mm. Friction is NOT conservative — it bills by the path, so it has no potential function and it must still be handled the 6.2 way, as a work term priced per move.' },
  { kind: 'para', text: 'The sign convention is the one worth pausing on, because every later equation rides it. When a conservative force does POSITIVE work on a move — the weight drops, the spring slackens — that work comes OUT of the store: $\\delta U = -\\delta V$. The weight falling $\\delta y$ downward does $+W\\,\\delta y$ of work while $V = Wy$ falls by $-W\\,\\delta y$; the spring extending $\\delta x$ beyond equilibrium does $-kx\\,\\delta x$ of work while $V = \\tfrac{1}{2}kx^2$ GAINS $+kx\\,\\delta x$. Store drops, force works; store rises, force fights. One minus sign carries the whole convention, and the chapter\u2019s figures draw it as arrows: downhill in $V$ is the direction the force pushes.' },
  { kind: 'para', text: 'Substitute the shortcut into the principle of virtual work and it sheds its disguise. $\\delta U = \\sum F\\,\\delta r = 0$ becomes $\\delta U = -\\delta V = 0$, or simply $\\delta V = 0$: among all constraint-compatible positions of a 1-DOF conservative system, the equilibrium positions are exactly the stationary points of $V$ as a function of the one coordinate. No reactions were named, no force components were resolved — the whole search collapsed into the calculus of one curve.' },
  { kind: 'figure', caption: 'Conservative versus dissipative, the round-trip audit. Left: a weight lowered onto a spring gives the energy straight back — the round trip returns every joule and $V$ is a function of position. Right: a block dragged along a rough floor burns the energy in friction — the round trip keeps nothing, the billing is per-path, and no $V$ exists. The potential reading covers exactly the left column.', svg: mc4conservative() },
]

const sec2Blocks603: Block[] = [
  { kind: 'heading', text: 'Equilibrium is stationarity' },
  { kind: 'para', text: 'Write the energy form out with the coordinate visible. For a 1-DOF system with coordinate $q$, the stored energy is a curve $V(q)$, and a constraint-compatible virtual move is a small step $\\delta q$ along it. The virtual work balance $\\delta V = 0$ reads $\\dfrac{dV}{dq}\\,\\delta q = 0$, and since the step itself is never zero — the move is imaginary but not null — the honest conclusion is $\\dfrac{dV}{dq} = 0$. Equilibrium is where the $V$-curve levels off. The principle of virtual work, in energy clothes, is the statement that a conservative system rests where its stored energy is flat.' },
  { kind: 'para', text: 'This is the same old principle in the same old clothes — not a new law. 6.1 asked the balance question through force times displacement; this lesson asks it through slope times step. The answers agree because they are one answer: at $q = 0.088541$ rad the spring-board\u2019s $V$-curve is flat AND the active-force pair is balanced, $90000\\,q = 8000\\cos q$. Whichever instrument you trust, the other corroborates it. The energy form is simply cheaper to run on position-finding problems, because differentiation of a stored function is mechanical work a ledger never has to do.' },
  { kind: 'para', text: 'Stationarity alone, though, answers only half the question. $\\dfrac{dV}{dq} = 0$ at a valley floor and at a crest top alike — both are flat, only one will hold a machine at rest. A marble balanced for one instant on a dome satisfies the same equation as the same marble in a bowl. The principle is honest about this: virtual work states the BALANCE, and balance is a momentary condition, not a destiny. What separates the bowl from the dome is the shape AROUND the flat point, and that is the second derivative\u2019s story — the next section\u2019s whole census.' },
  { kind: 'para', text: 'One more honest note before the census: the datum. $V = Wy$ needs a height datum and $V = \\tfrac{1}{2}kx^2$ counts from the spring\u2019s free length, so the absolute VALUE of $V$ is convention all the way down. The physics never notices, because the conditions that decide everything — $dV/dq = 0$ and the sign of $d^2V/dq^2$ — involve only CHANGES and SLOPES of $V$, and a constant added everywhere changes neither. Pick the datum that makes the algebra short; the verdicts are invariant.' },
  { kind: 'callout', tone: 'insight', title: 'The read: one curve, two questions', text: 'Everything this lesson does lives on a single picture — the store $V$ plotted against the one coordinate $q$. Where the picture is flat, the machine can rest; where the picture bends upward, the rest will hold; where it bends downward, the rest will fail; where it never bends, every seat is as good as every other. The force ledger of 6.1 and the energy curve of this lesson are the same physics drawn twice — pick the drawing that answers your question faster.' },
]

const sec3Blocks603: Block[] = [
  { kind: 'heading', text: 'The spring-board witness, built term by term' },
  { kind: 'para', text: 'The chapter\u2019s own instrument: a bar pinned at O, a spring of stiffness $k = 4\\;\\text{N/mm}$ acting on the bar through an arm of 150 mm, and a weight $W = 40\\;\\text{N}$ mounted on an arm of 200 mm. The coordinate $q$ is the bar\u2019s angle (rad) measured from the seat where the spring sits at its free length. Two terms and only two: the spring\u2019s store, which grows with the square of its extension, and the weight\u2019s store, which falls as the weight sinks. Extension and height both ride the same angle — that is what one degree of freedom means.' },
  { kind: 'para', text: 'The spring\u2019s extension for a tilt $q$ is $x = 150\\,q$ (mm) — the arm\u2019s seat climbs proportionally to the angle in this small-angle honest model, the same reading the reference register uses for its own spring-board. The spring\u2019s store is therefore $V_{\\text{spring}} = \\tfrac{1}{2} \\cdot 4 \\cdot (150q)^2 = 45000\\,q^2$ N·mm. The weight sits 200 mm out and DROPS as the bar tilts: its height falls by $200\\sin q$, so $V_{\\text{weight}} = -40 \\cdot 200 \\sin q = -8000\\sin q$ N·mm. The minus sign is the whole story of this witness: the spring store rises with $q$, the weight store falls with $q$, and equilibrium is the angle where their rates cancel.' },
  { kind: 'para', text: 'So the board\u2019s account reads $V(q) = 45000\\,q^2 - 8000\\sin q$, in N·mm, with $V(0) = 0$ at the spring-free seat. Differentiate: $\\dfrac{dV}{dq} = 90000\\,q - 8000\\cos q$. Setting it to zero gives $90000\\,q = 8000\\cos q$ — an equation with the unknown on both sides, one the ledger method never posed. Solve honestly by bisection: bracket the root, halve, keep the half that changes the sign. Two hundred halvings land the equilibrium at $q_{\\text{eq}} = 0.088541$ rad — about 5.07 degrees, a tilt small enough to trust the small-angle reading that built the model.' },
  { kind: 'para', text: 'Bisection deserves a sentence of respect, because it is the honest instrument here. The stationarity equation $90000\\,q = 8000\\cos q$ hides its unknown BOTH outside and inside a trig function — no algebraic rearrangement isolates $q$, and the ledger method never posed such an equation at all. Bisection asks only one question of $dV/dq$ at a time — which sign? — and each answer halves the bracket: after 200 halvings the starting bracket of 1.5 rad has shrunk by a factor $2^{200}$, so the 6-dp address is not a hope but a certainty. The residual check at the landing, $9.09 \\times 10^{-13}$, is the receipt proving the flatness.' },
  { kind: 'example', title: 'The spring-board\u2019s value register at the equilibrium angle',
    steps: [
      'Sol. The account: $V(q) = 45000\\,q^2 - 8000\\sin q$ N·mm, with $q$ in rad from the spring-free seat.',
      'Now, evaluate each term at the bisection\u2019s landing, $q = 0.088541$ rad.',
      'Then, the spring term: $45000 \\times 0.088541^2 = 352.77547$ N·mm — the store the tilt charges.',
      'Then, the weight term: $-8000 \\times \\sin(0.088541) = -707.400451$ N·mm — the store the drop releases.',
      'So, the board\u2019s total at equilibrium: $V(q_{\\text{eq}}) = 352.77547 - 707.400451 = -354.624981$ N·mm.',
      'Hence, the check: $\\dfrac{dV}{dq}(q_{\\text{eq}}) = 90000 \\times 0.088541 - 8000\\cos(0.088541)$, and the residual is $9.09 \\times 10^{-13}$ — flat to machine precision.',
      '∴ The register: spring 352.77547 up, weight 707.400451 down, board −354.624981 net — the valley floor\u2019s exact address.',
    ],
    answer: 'q_eq = 0.088541 rad; V = −354.624981 N·mm (spring +352.77547, weight −707.400451); dV/dq residual ≈ 0' },
  { kind: 'para', text: 'But flat is only the first verdict. Differentiate once more: $\\dfrac{d^2V}{dq^2} = 90000 + 8000\\sin q$, and at the equilibrium angle it reads $90000 + 8000\\sin(0.088541) = 90707.400451$ — POSITIVE, and positive by a mile. The spring\u2019s $90000\\,q^2$ bowl dominates everything the 40 N weight can do at these angles. The board is a valley: push it a little and the store rises on both sides, so the system slides back down. Stable, and not delicately so.' },
  { kind: 'figure', caption: 'The spring-board\u2019s two seats. Ghost (dashed): the spring-free seat at $q = 0$, spring unstretched, $V = 0$. Solid: the equilibrium seat at $q_{\\text{eq}} = 0.088541$ rad, spring stretched $x = 150\\,q = 13.281$ mm, the 40 N weight 200 mm out having dropped $200\\sin q$. The bar pivots at O; the spring\u2019s store and the weight\u2019s drop are charged on the same angle.', svg: mc4board() },
  { kind: 'figure', caption: 'The board\u2019s stored energy $V(q) = 45000q^2 - 8000\\sin q$ (N·mm), true to scale, plotted from the engine\u2019s register: $V(0) = 0$, the valley floor $V(q_{\\text{eq}}) = -354.624981$ N·mm at $q_{\\text{eq}} = 0.088541$ rad, and the steep spring-side climb beyond $q \\approx 0.16$ where $45000q^2$ takes over. The equilibrium dot sits at the curve\u2019s only flat point in this range.', svg: mc4vcurve() },
]

const sec4Blocks603: Block[] = [
  { kind: 'heading', text: 'Stability by the second derivative: valley, crest, rail' },
  { kind: 'para', text: 'The sign of $\\dfrac{d^2V}{dq^2}$ at a stationary point is the shape of the curve AROUND the flat spot, and the shape is the temperament. Positive means both neighbours sit HIGHER — a valley floor; nudge the system either way and the store climbs, so the system returns: STABLE. Negative means both neighbours sit LOWER — a crest top; nudge it either way and the store falls, so the system slides away: UNSTABLE. Zero means the neighbours sit at the same height — a level rail; nudged, it rests wherever it lands: NEUTRAL. Three verdicts, one number\u2019s sign.' },
  { kind: 'para', text: 'The crest witness is the same bar honestly flipped: weight mounted ABOVE the pivot, spring removed. Now $V(q) = 40 \\times 200\\cos q = 8000\\cos q$ — highest when upright, falling with every degree of tilt. Differentiate: $\\dfrac{dV}{dq} = -8000\\sin q$, zero at $q = 0$ — the upright seat is an equilibrium, the balance the 6.1 AFD would have confirmed. Differentiate again: $\\dfrac{d^2V}{dq^2}\\Big|_{0} = -40 \\times 200 = -8000$ N·mm, NEGATIVE. The dome\u2019s verdict: a pencil on its point balances for one instant, and the store pays it back with a fall in every direction.' },
  { kind: 'para', text: 'The rail witness is a collar free to slide on a horizontal rail at fixed height $h = 0.6$ m. Its height never changes — the rail constrains $y$ to a constant — so $V = W\\,h = 40 \\times 0.6 = 24$ J at EVERY position. The slope $dV/dq$ is zero not at a special point but EVERYWHERE, finite-difference checked at $q = 0.3$ and $q = 0.9$ alike; every position is stationary, so every position is equilibrium, and none holds the collar preferentially. Nudged, it stays where it stops. That is NEUTRAL — flatness not at a point but along the whole track.' },
  { kind: 'para', text: 'The triad buys real design judgement, not just vocabulary. A clamp that must HOLD loads like a valley: design the spring\u2019s $\\tfrac{1}{2}kx^2$ to dominate. A trip or a release that must FIRE wants a crest: store the energy on the dome\u2019s top and let the smallest nudge spend it. A sliding gate that must sit anywhere on its track wants the rail: equal heights, no preferred seat. Same equation $dV/dq = 0$ in all three — the second derivative alone sorts the temperaments.' },
  { kind: 'para', text: 'One honest caution closes the census: the second-derivative test speaks only AT the stationary point it is evaluated at. A curve can hold a valley at one angle and a crest at another — the spring-board itself would show a crest if the spring were soft enough for the weight\u2019s term to win at small $q$. Evaluate $d^2V/dq^2$ at EACH root the stationarity equation hands over, and give each root its own verdict. The census is per-seat, never per-machine.' },
  { kind: 'callout', tone: 'warn', title: 'The common slip: quoting a verdict without its seat', text: 'A curvature number means nothing until its angle is named. $+90707.400451$ is the board\u2019s verdict AT $q = 0.088541$ rad; the same board\u2019s $d^2V$ at $q = 0.5$ reads a different number with the same sign. Write the seat, then the verdict — \u201cstable at 0.088541 rad\u201d — and never let a bare $d^2V$ travel alone.' },
  { kind: 'figure', caption: 'The three temperaments side by side, each V-curve true to its own scale. Left: the quadratic valley ($d^2V = +12$ at the floor) — nudges climb back. Middle: the inverted crest $V = 8000\\cos q$ ($d^2V = -8000$ at the top) — nudges fall away. Right: the level rail $V = 24$ J flat ($dV/dq = 0$ everywhere) — rest anywhere. Same stationarity equation, three destinies.', svg: mc4triad() },
]

const sec5Blocks603: Block[] = [
  { kind: 'heading', text: 'The quadratic well, the prototype valley' },
  { kind: 'para', text: 'Strip the spring-board to its skeleton and what remains is the shape every small oscillation in physics and engineering lives in: $V = \\tfrac{1}{2}\\,c\\,(q - q_0)^2$. The store is a parabola with its vertex at $q_0$; the slope $\\dfrac{dV}{dq} = c\\,(q - q_0)$ vanishes exactly at the vertex; the second derivative is $c$ everywhere — positive, and the same at every angle. Take $c = 12$ and $q_0 = 0.4$: the vertex is flat ($dV(q_0) = 0$), the curvature reads $+12$, and the verdict is stable with nothing delicate about it. This curve is the harmonic oscillator\u2019s potential, met in advance.' },
  { kind: 'para', text: 'The well\u2019s geometry is worth reading rather than memorizing. The constant $c$ is the steepness of the bowl: double it and the same nudge charges twice the store, so the restoring pull — which is exactly the slope — doubles. The vertex $q_0$ is where the machine WANTS to sit: every other position has a slope pointing back toward it, the direction in which $V$ falls. That is the directional rule the next section draws as an arrow diagram: the force pushes downhill in $V$, and for the well downhill always means toward $q_0$.' },
  { kind: 'para', text: 'The register\u2019s spring-seat check rides the same shape. A weight $W = 24$ lb lowered slowly onto a spring of stiffness $k = 3$ lb/in compresses it until the store\u2019s slope balances the weight\u2019s drop-rate: $V(s) = \\tfrac{1}{2}k s^2 - \\tfrac{1}{2}W s$ (the weight\u2019s datum set so its center falls $s/2$ over the seat\u2019s motion), so $\\dfrac{dV}{ds} = k s - \\dfrac{W}{2} = 0$ and $s = \\dfrac{W}{2k} = \\dfrac{24}{6} = 4.0$ in. The reference\u2019s own worked figure quotes 2.83 in — its geometry drops the weight differently, and we do not quote its number. Our witness is our own arithmetic: $s = W/(2k) = 4$ in, stable by $d^2V = k > 0$.' },
  { kind: 'para', text: 'A last word on what the well does NOT claim: it is an honest LOCAL model. The spring-board\u2019s full curve is a quartic-plus-sine mixture, flat at exactly one angle in its working range; the well is what that curve looks like if you stand close enough to the floor. For nudge-sized moves the two agree to machine precision. For large excursions the board\u2019s $8000\\sin q$ weight term bends the bowl\u2019s far walls — the full curve is the truth, the well is its portrait at the seat. Both instruments appear in the exercises, each used where it is honest.' },
  { kind: 'figure', caption: 'The prototype valley $V = \\tfrac{1}{2} \\cdot 12\\,(q - 0.4)^2$, true to scale: vertex flat at $q_0 = 0.4$ ($dV = 0$), curvature $d^2V = 12$ at every angle, the slope arrows pointing home toward $q_0$ from both sides. Every small oscillation in a stable machine is this picture wearing that machine\u2019s numbers.', svg: mc4well() },
]

const sec6Blocks603: Block[] = [
  { kind: 'heading', text: 'What the energy reading buys' },
  { kind: 'para', text: 'The chapter\u2019s audit, collected in one place. The AFD route of 6.1 prices a move: name the active forces, relate the virtual displacements through the mechanism\u2019s geometry, settle $\\delta U = 0$. The energy route of this lesson stores the same information in a function: build $V(q)$ once — a weight\u2019s $Wy$, a spring\u2019s $\\tfrac{1}{2}kx^2$ — and every question about positions becomes a question about one curve\u2019s slope and curvature. The reactions never entered either route; that is the shared dividend and the reason both live in the same chapter.' },
  { kind: 'para', text: 'Position-finding is where the energy form pulls ahead. 6.1\u2019s rod-on-the-wall needed a geometry relation, a differentiation, and a trig identity to land $P = 57.735$ N; its equilibrium ANGLE would have needed the ledger again. The energy route answers angle questions natively: set $dV/dq = 0$, bisect, done — $q_{\\text{eq}} = 0.088541$ rad for the board, $s = 4.0$ in for the spring seat, each with its stable/unstable verdict attached for free. When the question is WHERE, differentiate the store; when the question is WHAT EFFORT, price the move. The two forms are one principle with two instruments.' },
  { kind: 'para', text: 'The directional reading is the quiet bonus. Wherever $\\dfrac{dV}{dq} > 0$, the store falls as $q$ decreases — the system drifts back toward smaller $q$; wherever $\\dfrac{dV}{dq} < 0$, it drifts forward; at the stationary points it rests. A single glance at the $V$-curve\u2019s tilt tells you which way a released machine will run, before any dynamics is done at all. That is also exactly the honesty the triad needs: valleys collect, crests shed, rails keep whatever seat they are given.' },
  { kind: 'para', text: 'The units deserve one honest pass, because the register mixes them deliberately. Spring boards live in N\u00b7mm — a stiffness of 4 N/mm on a 150 mm arm builds $45000\\,q^2$ in N\u00b7mm directly — while heights in metres build $Wy$ in joules. The bridge is the millimetre: $1000$ N\u00b7mm $= 1$ J, so the board\u2019s valley floor, $-354.624981$ N\u00b7mm, reads $-0.354625$ J in the bench-scale unit — a small store, as a 40 N weight 200 mm out should suggest. The verdicts never care (signs and slopes are unit-invariant), but the prose quotes the unit the arithmetic built, every time.' },
  { kind: 'para', text: 'And the doorway, named once as the book\u2019s habit: chapter 7 opens the kinematics of particles and rigid bodies, and analytical mechanics proper — generalised coordinates, Lagrange\u2019s equations — builds its whole house on the floor this lesson poured. The stationarity reading of equilibrium is the seed of the stationary-action principle; the spring-board\u2019s little valley is the potential well every oscillation text begins from. The statics half of the book ends here, with a curve, a slope and a verdict: flat where it rests, stable where it bends upward.' },
  { kind: 'figure', caption: 'The directional rule drawn as an instrument: on a slope with $dV/dq > 0$ the released system drifts back (the store falls toward smaller $q$); on $dV/dq < 0$ it drifts forward; at the flat points it rests — and the curvature at those points says whether the rest will hold. The ball rolls downhill in $V$; equilibrium is where downhill stops.', svg: mc4direction() },
]

const termsBlocks603: Block[] = [
  { kind: 'terms', items: [
    { term: 'conservative force', def: 'a force whose work between two positions is the same by any path between them — weights and ideal springs qualify, friction does not; only conservative forces enter the potential function V.' },
    { term: 'potential energy V(q)', def: 'the stored energy of the conservative active forces, written as a function of the single coordinate q — weight term V = W·y, spring term V = ½k·x²; the datum is a free choice, only changes of V matter.' },
    { term: 'stationarity', def: 'the energy reading of equilibrium: dV/dq = 0 at a stable or unstable seat alike — the calculus form of the principle of virtual work for conservative systems.' },
    { term: 'stable equilibrium (valley)', def: 'a stationary seat where d²V/dq² > 0: both neighbours sit higher, so any nudge charges the store and the system returns.' },
    { term: 'unstable equilibrium (crest)', def: 'a stationary seat where d²V/dq² < 0: both neighbours sit lower, so any nudge releases the store and the system runs away — the upright inverted bar with d²V = −8000 N·mm is the chapter\u2019s witness.' },
    { term: 'neutral equilibrium (rail)', def: 'flatness over a whole track: V constant (the collar\u2019s 24 J at every position), dV/dq = 0 everywhere, no preferred seat.' },
    { term: 'quadratic well', def: 'V = ½·c·(q − q₀)², the prototype valley — vertex flat at q₀, curvature c everywhere; the portrait every stable seat wears up close.' },
    { term: 'spring-board', def: 'the lesson\u2019s own witness: bar on pivot O, spring k = 4 N/mm on a 150 mm arm, weight 40 N on a 200 mm arm; equilibrium by bisection at q = 0.088541 rad, verdict stable.' },
    { term: 'bisection', def: 'the honest root-finder for dV/dq = 0: bracket the sign change, halve the bracket, keep the half that keeps the sign change; 200 halvings give the 6-dp address.' },
    { term: 'δU = −δV', def: 'the sign law binding work to store: what a conservative force pays out on a move comes out of the potential bank, one minus sign carrying the whole convention.' },
  ] }
]

const formulaBlocks603: Block[] = [
  { kind: 'formula', name: 'the weight register', latex: 'V = W\\,y', note: 'height above any datum; the 40 N collar on the 0.6 m rail holds 24 J at every position — datum shifts move V, never the verdicts.' },
  { kind: 'formula', name: 'the spring register', latex: 'V = \\tfrac{1}{2}k\\,x^2', note: 'extension from the free length; 13.281 mm at k = 4 N/mm stores 352.775 N·mm — the board\u2019s spring term at equilibrium.' },
  { kind: 'formula', name: 'the sign law', latex: '\\delta U = -\\delta V', note: 'store drops, force works; store rises, force fights — one minus sign carrying the whole convention.' },
  { kind: 'formula', name: 'the stationarity condition', latex: '\\dfrac{dV}{dq} = 0', note: 'equilibrium is where the store\u2019s curve is flat — the calculus form of δU = 0 for conservative 1-DOF systems.' },
  { kind: 'formula', name: 'the stability triad', latex: '\\dfrac{d^2V}{dq^2} > 0 \\text{ stable}, \\quad < 0 \\text{ unstable}, \\quad = 0 \\text{ neutral}', note: 'valley +90707.400451 for the board, crest −8000 for the inverted bar, rail 0 everywhere — one sign, three temperaments.' },
  { kind: 'formula', name: 'the quadratic well', latex: 'V = \\tfrac{1}{2}\\,c\\,(q - q_0)^2', note: 'vertex flat at q₀, curvature c at every angle (c = 12 at q₀ = 0.4 is the prototype); the harmonic oscillator\u2019s potential met in advance.' },
  { kind: 'formula', name: 'the spring-seat register', latex: 's = \\dfrac{W}{2k}', note: 'our own 24 lb on 3 lb/in lands s = 4.0 in — the seat where the store\u2019s slope meets the weight\u2019s drop-rate.' },
]

const quizBlocks603: Block[] = [
  { kind: 'quiz', title: 'Check the reading', items: [
    { q: 'The principle $\\delta U = 0$ for a conservative system reads, in energy clothes —',
      options: [
        '$dV/dq > 0$ at equilibrium — the store must rise',
        '$V = 0$ identically — no energy is stored anywhere',
        '$dV/dq = 0$ — the stored energy is stationary at equilibrium',
        '$\\delta V > 0$ for every virtual move — equilibrium is always a minimum of $V$',
        'the datum choice changes the verdict, so $V$ is unusable',
      ], answer: 2,
      explain: 'Stationarity is the energy form of $\\delta U = 0$: a constraint-compatible step $\\delta q$ through an equilibrium seat changes nothing, so $dV/dq\\,\\delta q = 0$ with $\\delta q \\neq 0$ forces $dV/dq = 0$. A rising store (option 0) describes only the stable seats; $V = 0$ (option 1) confuses the store with its datum; always-a-minimum (option 3) forgets that crests satisfy the same flatness equation; and the datum argument (option 4) fails because every verdict rides only CHANGES and SLOPES of $V$, which a constant shift cannot touch.' },
    { q: 'The spring-board\u2019s stationarity equation $90000\\,q = 8000\\cos q$ lands, by bisection, at —',
      options: [
        '$q_{\\text{eq}} = 0.088541$ rad — about 5.07 degrees',
        '$q = 0.800000$ rad — where the spring term alone is flat',
        '$q = \\pi/2 \\approx 1.570796$ rad — where the cosine term vanishes',
        '$q = 0.352775$ rad — the spring term\u2019s value at the equilibrium seat',
        'no real root — the equation is inconsistent',
      ], answer: 0,
      explain: 'Bisection on $dV/dq = 90000q - 8000\\cos q$ brackets the sign change and halves it 200 times: the root sits at 0.088541 rad, and the residual there is $9.09 \\times 10^{-13}$ — flat to machine precision. The spring store $45000q^2$ is never flat on its own except at $q = 0$ (option 1\u2019s 0.8 is invented); $\\pi/2$ (option 2) zeroes the cosine but leaves $90000q = 141372 \\neq 0$; 0.352775 (option 3) is a STORE value from the register dressed up as an angle; and the root demonstrably exists (option 4).' },
    { q: 'At the equilibrium angle the board\u2019s $d^2V/dq^2 = 90000 + 8000\\sin q$ reads $+90707.400451$ — the verdict:',
      options: [
        'unstable — the weight term is negative there',
        'neutral — the slope vanishes, so the shape is flat forever',
        'unmeaningful — stability needs the reactions solved first',
        'marginally stable — the number is too small to matter',
        'stable — a valley: nudges climb the store on both sides',
      ], answer: 4,
      explain: 'Positive curvature means both neighbours of the seat sit HIGHER: any nudge charges the store and the system slides back down. Positive curvature means both neighbours of the seat sit HIGHER: any nudge charges the store and the system slides back down. The weight term being negative at equilibrium (option 0) concerns the VALUE of $V$, not its curvature; option 1 confuses first-derivative flatness at one point with flatness everywhere; reactions are exactly what the energy route never needs (option 2); and $+90707.400451$ N·mm per rad\u00b2 is enormous on this scale — the spring\u2019s bowl dominates the 40 N weight entirely, far from marginal (option 3).' },
    { q: 'The inverted seat — same bar, weight above the pivot, spring removed — has $d^2V/dq^2$ at the upright of —',
      options: [
        '$+8000$ N·mm — a valley like the board\u2019s',
        '$-8000$ N·mm — a crest: the upright balances for an instant, then falls',
        '$+707.400451$ N·mm — the weight term at the board\u2019s angle',
        '$0$ N·mm — the rail verdict, rest anywhere',
        '$-354.624981$ N·mm — the board\u2019s valley depth, inherited',
      ], answer: 1,
      explain: 'Above the pivot the store is $V = 8000\\cos q$ — highest when upright. $dV/dq = -8000\\sin q$ vanishes at $q = 0$, but $d^2V/dq^2\\big|_0 = -40 \\times 200 = -8000$ N·mm, NEGATIVE: a crest, the pencil-on-its-point seat. $+8000$ (option 0) belongs to the weight HUNG below the pivot; the rail verdict (option 3) needs constant height, not a single zero slope; 707.400451 (option 2) is a weight term from the board\u2019s register; and $-354.624981$ (option 4) is the board\u2019s valley depth transplanted onto a machine that does not own it.' },
    { q: 'The collar sliding on a horizontal rail at fixed height $h = 0.6$ m is neutral because —',
      options: [
        'the rail\u2019s normal force does virtual work that cancels gravity',
        'friction grips the collar wherever it stops',
        '$d^2V/dq^2 = +24$ — a valley too shallow to steer',
        '$V = W \\cdot h = 24$ J is flat — $dV/dq = 0$ at every position, no seat preferred',
        'gravity switches off on horizontal tracks',
      ], answer: 3,
      explain: 'The rail constrains the height to a constant, so the store $V = 40 \\times 0.6 = 24$ J is the same number at EVERY position: the slope is zero everywhere (finite-difference checked at $q = 0.3$ and $q = 0.9$ alike) and no position beats another. The rail\u2019s force does no virtual work on a rail-compatible move (option 0 misreads that as cancelling work); friction is not in the ideal reading at all (option 1); $+24$ is the VALUE of $V$, not a curvature (option 2); and gravity never switches off — it merely does no work on horizontal moves (option 4).' },
  ] },
]

const exerciseBlocks603: Block[] = [
  { kind: 'exercises', title: 'Practice — the potential-energy reading', sets: [
    { level: 'L1', questions: [
      { q: 'A 60 N crate is lifted 2.5 m onto a bench. How much does the weight\u2019s potential store gain, and what does gravity pay back if the crate slides off?',
        solution: [
          'Sol. The weight register: $V = W\\,y$ with the datum at the floor.',
          'Now, the gain: $\\Delta V = W\\,h = 60 \\times 2.5 = 150$ J.',
          'Then, the payback: sliding off drops it 2.5 m, so gravity does $+150$ J of work and the store empties again.',
          '∴ The lift charges 150 J; the fall returns exactly 150 J — a conservative round trip.',
        ], answer: 'ΔV = 60 × 2.5 = 150 J; the fall pays back 150 J' },
      { q: 'A spring of stiffness $k = 2500$ N/m is stretched 0.08 m from its free length. What does the spring store, and what force does it fight back with?',
        solution: [
          'Sol. The spring register: $V = \\tfrac{1}{2}k x^2$ with $x$ from the free length.',
          'Now, the store: $V = \\tfrac{1}{2} \\times 2500 \\times 0.08^2 = \\tfrac{1}{2} \\times 2500 \\times 0.0064 = 8$ J.',
          'Then, the fight-back force is the slope: $dV/dx = k x = 2500 \\times 0.08 = 200$ N.',
          '∴ Stored 8 J; the spring pulls home with 200 N at that stretch.',
        ], answer: 'V = 8 J; restoring force kx = 200 N' },
      { q: 'A 40 N collar rests anywhere on a horizontal rail at height 0.6 m. Compute its potential store and give the stability verdict with the reason.',
        solution: [
          'Sol. The weight register on the rail: $V = W\\,h$, and $h$ never changes.',
          'Now, the store: $V = 40 \\times 0.6 = 24$ J at EVERY position.',
          'Then, the slope: $dV/dq = 0$ everywhere — no position is preferred, no nudge steers anywhere.',
          '∴ V = 24 J flat; NEUTRAL — flatness along the whole track, not at a point.',
        ], answer: 'V = 24 J at every position; neutral (dV/dq = 0 everywhere)' },
    ] },
    { level: 'L2', questions: [
      { q: 'The quadratic well $V = \\tfrac{1}{2} \\cdot 12\\,(q - 0.4)^2$ (N·mm) models a stable seat. Locate the equilibrium, evaluate $dV$ and $d^2V$ there, and give the verdict.',
        figures: [{ caption: 'The quadratic well of this exercise: vertex flat at q\u2080 = 0.4 where dV = 0, curvature d\u00b2V = +12 at every angle \u2014 the stable verdict.', svg: S2well() }],
        solution: [
          'Sol. Differentiate: $dV/dq = 12\\,(q - 0.4)$ — zero only at the vertex.',
          'Now, the equilibrium: $q = q_0 = 0.4$; there $dV(q_0) = 0$ exactly.',
          'Then, the curvature: $d^2V/dq^2 = 12$ at EVERY angle — positive.',
          'So, the verdict: stable — a valley, and the same verdict at every nearby seat.',
          '∴ Equilibrium at q = 0.4; dV = 0; d²V = +12; STABLE.',
        ], answer: 'q_eq = q₀ = 0.4; dV(q₀) = 0; d²V = 12 > 0 — stable' },
      { q: 'A spring of stiffness $k = 800$ N/m is compressed 0.15 m by a ram. What does the spring store, and with what force does it press back?',
        solution: [
          'Sol. The spring register: $V = \\tfrac{1}{2}k x^2$ — compression charges the same store as stretch.',
          'Now, the store: $V = \\tfrac{1}{2} \\times 800 \\times 0.15^2 = \\tfrac{1}{2} \\times 800 \\times 0.0225 = 9$ J.',
          'Then, the press-back: $dV/dx = k x = 800 \\times 0.15 = 120$ N.',
          '∴ Stored 9 J; the spring pushes back with 120 N — released, that store becomes 9 J of motion.',
        ], answer: 'V = 9 J; press-back kx = 120 N' },
      { q: 'A 40 N weight rides a 200 mm arm from a pivot. Evaluate the weight\u2019s potential term $-8000\\sin q$ (N·mm) at $q = 0.3$ rad, and say which way the released bar drifts.',
        solution: [
          'Sol. The term is the engine\u2019s register: $V_{\\text{weight}}(q) = -40 \\times 200 \\sin q = -8000\\sin q$ N·mm.',
          'Now, at $q = 0.3$: $V = -8000 \\times 0.295520 = -2364.161653$ N·mm — the drop\u2019s charge.',
          'Then, the drift: the store FALLS as $q$ grows here, so the released bar drifts toward LARGER $q$ — downhill in $V$.',
          '∴ −2364.161653 N·mm at 0.3 rad; the drift is toward larger q (the weight sinks).',
        ], answer: '−8000·sin(0.3) = −2364.161653 N·mm; drift toward larger q' },
    ] },
    { level: 'L3', questions: [
      { q: 'A 24 lb weight lowers slowly onto a spring of stiffness $k = 3$ lb/in (the weight\u2019s centre drops $s/2$ over the seat\u2019s motion). Find the compression seat $s$ where the store\u2019s slope balances the drop-rate, and the verdict.',
        solution: [
          'Sol. The account: $V(s) = \\tfrac{1}{2} k s^2 - \\tfrac{1}{2} W s$, the second term the weight\u2019s falling store.',
          'Now, differentiate: $dV/ds = k s - \\tfrac{W}{2} = 3s - 12$.',
          'Then, stationarity: $3s = 12$, so $s = W/(2k) = 24/6 = 4.0$ in.',
          'So, the curvature: $d^2V/ds^2 = k = 3 > 0$ — stable.',
          '∴ s = 4.0 in; stable (our own register — the reference\u2019s 2.83 in rides its own different geometry).',
        ], answer: 's = W/(2k) = 4.0 in; d²V = k > 0 stable' },
      { q: 'The inverted seat: $V(q) = 8000\\cos q$ N·mm (40 N on a 200 mm arm above the pivot). Verify the upright is an equilibrium, read $d^2V/dq^2$ there, and evaluate the slope at $q = 0.1$ rad to name the drift.',
        solution: [
          'Sol. First derivative: $dV/dq = -8000\\sin q$ — zero at $q = 0$: the upright is an equilibrium.',
          'Now, the curvature there: $d^2V/dq^2 = -8000\\cos q$, at $q = 0$ it reads $-8000$ N·mm.',
          'Then, the verdict: NEGATIVE — a crest; the upright balances for an instant and falls in any nudge.',
          'So, the slope at $q = 0.1$: $dV/dq = -8000 \\times 0.099833 = -798.667333$ N·mm/rad.',
          'Hence, the drift: the store falls as $q$ grows (slope negative), so a released bar runs toward larger $q$.',
          '∴ Equilibrium at q = 0 with d²V = −8000 N·mm — UNSTABLE; at 0.1 rad the drift is toward larger q.',
        ], answer: 'upright is equilibrium; d²V(0) = −8000 N·mm — unstable; dV/dq(0.1) = −798.667333 N·mm/rad, drift toward larger q' },
    ] },
    { level: 'L4', questions: [
      { q: 'The spring-board in full: bar on pivot O, spring $k = 4$ N/mm on a 150 mm arm, weight 40 N on a 200 mm arm, $V(q) = 45000q^2 - 8000\\sin q$ N·mm. Bisect the stationarity equation to 6 dp, evaluate the value register at the seat, and give the verdict.',
        figures: [{ caption: 'The stationarity balance at q_eq = 0.088541 rad: the spring-rate bar (7968.69) and the weight-rate bar (7968.66 at the 6-dp angle) are equal at the true root, and d\u00b2V = +90707.400451 gives the stable verdict.', svg: S1balance() }],
        solution: [
          'Sol. Differentiate: $dV/dq = 90000\\,q - 8000\\cos q$; stationarity demands $90000\\,q = 8000\\cos q$.',
          'Now, bisect: bracket, halve, keep the sign-changing half — 200 halvings land $q_{\\text{eq}} = 0.088541$ rad (≈ 5.07°).',
          'Then, the value register at the seat: spring term $45000 \\times 0.088541^2 = 352.77547$ N·mm; weight term $-8000\\sin(0.088541) = -707.400451$ N·mm; total $V = -354.624981$ N·mm.',
          'So, the check: the residual $dV/dq(q_{\\text{eq}}) \\approx 9.09 \\times 10^{-13}$ — flat to machine precision.',
          'Hence, the curvature: $d^2V/dq^2 = 90000 + 8000\\sin(0.088541) = 90707.400451$ — positive by a mile.',
          '∴ q_eq = 0.088541 rad; V = −354.624981 N·mm; d²V = +90707.400451 — STABLE, a valley.',
        ], answer: 'q_eq = 0.088541 rad (6 dp); V(q_eq) = −354.624981 N·mm; d²V = +90707.400451 — stable' },
      { q: 'A second board: spring $k = 5$ N/mm on a 120 mm arm, weight 50 N on a 180 mm arm. Form $dV/dq$, bisect for the equilibrium angle to 6 dp, and give the verdict with its number.',
        solution: [
          'Sol. The account: $V(q) = \\tfrac{1}{2} \\cdot 5 \\cdot (120q)^2 - 50 \\cdot 180 \\sin q = 36000\\,q^2 - 9000\\sin q$ N·mm.',
          'Now, differentiate: $dV/dq = 72000\\,q - 9000\\cos q$; stationarity: $72000\\,q = 9000\\cos q$.',
          'Then, bisect: the sign change brackets between 0.12 and 0.13 — 200 halvings land $q_{\\text{eq}} = 0.124040$ rad.',
          'So, the curvature: $d^2V/dq^2 = 72000 + 9000\\sin(0.124040) = 73113.496086$ — positive.',
          '∴ q_eq = 0.124040 rad; d²V = +73113.496086 — STABLE (a stiffer spring, a deeper valley than the 4 N/mm board).',
        ], answer: 'q_eq = 0.124040 rad (6 dp); d²V = +73113.496086 — stable' },
    ] },
    { level: 'L5', questions: [
      { q: 'A shifted well $V = \\tfrac{1}{2} \\cdot 20\\,(q - 0.6)^2 + 5$ (J) models a seat with an offset datum $D = 5$ J. Show that the offset moves neither the equilibrium nor the verdict.',
        solution: [
          'Sol. Differentiate: $dV/dq = 20\\,(q - 0.6)$ — the constant $D$ differentiates to zero.',
          'Now, stationarity: $q = 0.6$; there $dV = 0$ exactly, and $V = 5$ J at the seat.',
          'Then, the curvature: $d^2V/dq^2 = 20$ everywhere — positive, with or without $D$.',
          'So, the offset\u2019s audit: only CHANGES and SLOPES of $V$ decide verdicts; a constant shifts the curve vertically and touches neither.',
          '∴ Equilibrium at q = 0.6, d²V = +20, STABLE — identical with D = 0; the datum is physics-free.',
        ], answer: 'q_eq = 0.6; d²V = 20 > 0 stable — D = 5 J changes nothing' },
      { q: 'A third board: spring $k = 2$ N/mm on a 100 mm arm, weight 25 N on a 150 mm arm. Form $V(q)$, bisect the stationarity equation to 6 dp, and read the verdict — then say which board of this chapter is steeper at its seat, this one ($d^2V$ compared) or the 4 N/mm original.',
        solution: [
          'Sol. The account: $V(q) = \\tfrac{1}{2} \\cdot 2 \\cdot (100q)^2 - 25 \\cdot 150 \\sin q = 10000\\,q^2 - 3750\\sin q$ N·mm.',
          'Now, differentiate: $dV/dq = 20000\\,q - 3750\\cos q$; stationarity: $20000\\,q = 3750\\cos q$.',
          'Then, bisect: 200 halvings land $q_{\\text{eq}} = 0.184324$ rad — a deeper tilt than the original\u2019s 0.088541, as the softer spring allows.',
          'So, the curvature: $d^2V/dq^2 = 20000 + 3750\\sin(0.184324) = 20687.306959$ — positive, stable.',
          'Hence, the comparison: the original reads $d^2V = 90707.400451$ — four times steeper at its seat; the soft spring\u2019s bowl is wide.',
          '∴ q_eq = 0.184324 rad; d²V = +20687.306959 — STABLE; the 4 N/mm board is the steeper valley (90707.400451 vs 20687.306959).',
        ], answer: 'q_eq = 0.184324 rad; d²V = +20687.306959 — stable; original steeper (90707.400451 > 20687.306959)' },
    ] },
    { level: 'L6', questions: [
      { q: 'The mirror test: the same bar as the inverted seat, but with the 40 N weight HUNG below the pivot on the 200 mm arm (spring removed). Form $V(q)$, prove the hanging seat is an equilibrium, read $d^2V$ there, and write the one-sentence triad comparing the hanging, inverted and rail verdicts of this chapter.',
        solution: [
          'Sol. Below the pivot the weight\u2019s height RISES with tilt: $V(q) = -W \\cdot 200 \\cos q = -8000\\cos q$ N·mm — lowest hanging, climbing as the bar swings.',
          'Now, differentiate: $dV/dq = +8000\\sin q$ — zero at $q = 0$: the hanging seat is an equilibrium.',
          'Then, the curvature: $d^2V/dq^2 = +8000\\cos q$, at $q = 0$ it reads $+8000$ N·mm — positive.',
          'So, the verdict: STABLE — the pendulum\u2019s home; every swing charges the store and swings back.',
          'Hence, the triad, one sentence: the hanging weight bends its store upward ($+8000$, stable, it returns), the inverted weight bends it downward ($-8000$, unstable, it falls), and the rail does neither ($0$ everywhere, neutral, it stays where it stops).',
          '∴ V = −8000·cos q; equilibrium at q = 0; d²V = +8000 N·mm — STABLE; triad: +8000 valley / −8000 crest / 0 rail.',
        ], answer: 'V = −8000·cos q; d²V(0) = +8000 N·mm — stable; triad: hanging +8000 stable, inverted −8000 unstable, rail 0 neutral' },
    ] },
  ] },
]


export const lessonMech603: Lesson = {
  id: 'mech-potential-energy-reading',
  number: '6.3',
  title: 'The Potential-Energy Reading',
  concepts: [
    'conservative force',
    'potential energy',
    'equilibrium as stationarity',
    'second-derivative stability test',
    'spring-board witness',
    'quadratic well',
    'virtual work to energy gateway',
  ],
  objectives: [
    'State the conservative-path law and its two registers: weight V = W\u00b7y (the 40 N collar at 0.6 m holds 24 J flat) and spring V = \u00bdk\u00b7x\u00b2 (13.281 mm at k = 4 N/mm stores 352.775 N\u00b7mm), with \u03b4U = \u2212\u03b4V as the sign law',
    'Read equilibrium as stationarity: dV/dq = 0 is the calculus form of \u03b4U = 0 \u2014 the spring-board\u2019s 90000q = 8000\u00b7cos(q) balance',
    'Build the spring-board\u2019s V(q) = 45000q\u00b2 \u2212 8000\u00b7sin q term by term and bisect the equilibrium to q_eq = 0.088541 rad with the value register: spring +352.77547, weight \u2212707.400451, V = \u2212354.624981 N\u00b7mm',
    'Give the stability verdict by the second derivative: d\u00b2V = 90707.400451 > 0 stable (valley), the inverted seat\u2019s \u22128000 N\u00b7mm unstable (crest), the rail\u2019s flat 24 J neutral (dV/dq = 0 everywhere)',
    'Use the quadratic well V = \u00bd\u00b7c\u00b7(q \u2212 q\u2080)\u00b2 as the prototype valley (c = 12, q\u2080 = 0.4: dV(q\u2080) = 0, d\u00b2V = 12) and re-derive the spring seat s = W/(2k) = 4.0 in',
    'Weigh what the energy reading buys \u2014 no reaction-solving, direct position-finding, the drift direction from the slope\u2019s sign \u2014 and name its doorway into analytical mechanics',
  ],
  prerequisites: ['mech-centroids-by-composite-parts', 'mech-moments-couples-and-their-algebra'],
  sources: ['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics'],
  blocks: [
    ...openingBlocks603,
    ...sec1Blocks603,
    ...sec2Blocks603,
    ...sec3Blocks603,
    ...sec4Blocks603,
    ...sec5Blocks603,
    ...sec6Blocks603,
    ...termsBlocks603,
    ...formulaBlocks603,
    ...quizBlocks603,
    ...exerciseBlocks603,
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'virtual-work',
  title: 'Virtual Work',
  summary:
    'Statics without solving for reactions: the principle of virtual work stated honestly (a virtual displacement does no net work on an equilibrium system), applied to mechanisms, linked bodies and beams under moving loads, and the potential-energy stationarity reading — the elegant close of the statics half and the doorstep of analytical mechanics.',
  status: 'complete',
  lessons: [lessonMech601, lessonMech602, lessonMech603],
  plannedLessons: [],
}
