/* part-mech603 — seat 6.3 'The Potential-Energy Reading' (ENG RUN 11).
 * STAGED SEATS stub (v9.1 lever 5): the palette + font + helper family mech6C
 * are PRE-BUILT and must ride these names byte-identically — fill each section
 * const with content via Edit, never rename the helpers, never touch the export
 * (fill its concepts/objectives at the last stage). Every number rides the
 * 40 GREEN pins of scripts/pin_check_mech6.py at 6-dp exactly.
 * Staged saves: opening first, then sec1..sec6 prose, then terms + formula +
 * quiz + exercises (solutions carry figures), then the filled export. */
import type { Lesson, Block } from '../../../src/data/library/types'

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
  b.push(mech6CTxt(wx + 18, wy + 20, 'W = 40 N', 10.5, c63.amber, 'start', '700'))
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
  b.push(mech6CPill(310, 380, 'q_eq = 0.088541, V = −354.624981', c63.amber))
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
  b.push(mech6CTxt(350, 292, 'the ball rolls downhill in V — equilibrium is where downhill stops', 11, c63.ink, 'middle', '700'))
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

const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The Potential-Energy Reading' },
  { kind: 'para', text: 'Two lessons of this chapter priced machines by their motion: a virtual move went through the linkage, every active force paid its $\\delta U$, and the balance handed over the effort. This lesson re-reads the same balance in a different currency. When every active force is CONSERVATIVE — a weight, a spring — its work on any move is just the drop in a stored quantity, the potential energy $V$. The work balance $\\delta U = 0$ becomes $\\delta V = 0$: an equilibrium position is a place where the stored energy is STATIONARY, a valley floor, a crest top or a level rail.' },
  { kind: 'para', text: 'The reading buys three things the reaction-ledger never sold at any price. First, the reactions still never enter — a roller, a pin or a smooth wall does no virtual work, so it does no shape to $V$ either. Second, the unknown is found directly as a POSITION: differentiate $V$, set the slope to zero, solve. Third — and this is the gift no other statics tool gives — the sign of the SECOND derivative tells you whether the position will hold: a valley ($d^2V > 0$) is stable, a crest ($d^2V < 0$) is unstable, a level rail ($d^2V = 0$) is neutral. A mechanism can be honest about its own temperament.' },
  { kind: 'para', text: 'The witness is our own spring-board: a bar pinned at O carrying a spring through a 150 mm arm and a 40 N weight on a 200 mm arm. Its stored energy $V(q)$ mixes a spring term and a weight term; the bisection lands the equilibrium at $q = 0.088541$ rad and the second derivative reads $+90707.400451$ — a valley, stable. The same bar flipped weight-up reads $-8000$ at the crest top; the same weight on a level rail reads a flat 24 J at every position. Three verdicts, one instrument.' },
]

const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'Conservative forces and the potential function' },
  { kind: 'para', text: 'A force is CONSERVATIVE when the work it does moving between two points depends only on the points, never on the path taken between them. Lift a 40 N weight 0.6 m by any route — straight up, an inclined ramp, a zigzag — and the force of gravity takes $40 \\times 0.6 = 24\\;\\text{J}$ out of the move every time. Stretch a spring from $x_1$ to $x_2$ along any excursion and the spring bank changes by the same $\\tfrac{1}{2}k(x_2^2 - x_1^2)$. That path-independence is the entire definition, and it licenses a bookkeeping shortcut: instead of accumulating work along each path, store a number at every POSITION and charge the move as the drop in that number.' },
  { kind: 'para', text: 'The stored number is the potential energy $V$. For a weight, height is the only thing gravity cares about, so $V = W \\cdot y$ with $y$ measured from any datum you like — and the datum choice shifts every $V$ by a constant, which the coming sections show is harmless. For a spring of stiffness $k$ with extension $x$ from its free length, the stored energy is $V = \\tfrac{1}{2}kx^2$: stretch it 13.281 mm at $k = 4\\;\\text{N/mm}$ and the bank holds $\\tfrac{1}{2} \\cdot 4 \\cdot 13.281^2 = 352.775$ N·mm. Friction is NOT conservative — it bills by the path, so it has no potential function and it must still be handled the 6.2 way, as a work term priced per move.' },
  { kind: 'para', text: 'The sign convention is the one worth pausing on, because every later equation rides it. When a conservative force does POSITIVE work on a move — the weight drops, the spring slackens — that work comes OUT of the store: $\\delta U = -\\delta V$. The weight falling $\\delta y$ downward does $+W\\,\\delta y$ of work while $V = Wy$ falls by $-W\\,\\delta y$; the spring extending $\\delta x$ beyond equilibrium does $-kx\\,\\delta x$ of work while $V = \\tfrac{1}{2}kx^2$ GAINS $+kx\\,\\delta x$. Store drops, force works; store rises, force fights. One minus sign carries the whole convention, and the chapter\u2019s figures draw it as arrows: downhill in $V$ is the direction the force pushes.' },
  { kind: 'para', text: 'Substitute the shortcut into the principle of virtual work and it sheds its disguise. $\\delta U = \\sum F\\,\\delta r = 0$ becomes $\\delta U = -\\delta V = 0$, or simply $\\delta V = 0$: among all constraint-compatible positions of a 1-DOF conservative system, the equilibrium positions are exactly the stationary points of $V$ as a function of the one coordinate. No reactions were named, no force components were resolved — the whole search collapsed into the calculus of one curve.' },
  { kind: 'figure', caption: 'Conservative versus dissipative, the round-trip audit. Left: a weight lowered onto a spring gives the energy straight back — the round trip returns every joule and $V$ is a function of position. Right: a block dragged along a rough floor burns the energy in friction — the round trip keeps nothing, the billing is per-path, and no $V$ exists. The potential reading covers exactly the left column.', svg: mc4conservative() },
]

const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'Equilibrium is stationarity' },
  { kind: 'para', text: 'Write the energy form out with the coordinate visible. For a 1-DOF system with coordinate $q$, the stored energy is a curve $V(q)$, and a constraint-compatible virtual move is a small step $\\delta q$ along it. The virtual work balance $\\delta V = 0$ reads $\\dfrac{dV}{dq}\\,\\delta q = 0$, and since the step itself is never zero — the move is imaginary but not null — the honest conclusion is $\\dfrac{dV}{dq} = 0$. Equilibrium is where the $V$-curve levels off. The principle of virtual work, in energy clothes, is the statement that a conservative system rests where its stored energy is flat.' },
  { kind: 'para', text: 'This is the same old principle in the same old clothes — not a new law. 6.1 asked the balance question through force times displacement; this lesson asks it through slope times step. The answers agree because they are one answer: at $q = 0.088541$ rad the spring-board\u2019s $V$-curve is flat AND the active-force pair is balanced, $90000\\,q = 8000\\cos q$. Whichever instrument you trust, the other corroborates it. The energy form is simply cheaper to run on position-finding problems, because differentiation of a stored function is mechanical work a ledger never has to do.' },
  { kind: 'para', text: 'Stationarity alone, though, answers only half the question. $\\dfrac{dV}{dq} = 0$ at a valley floor and at a crest top alike — both are flat, only one will hold a machine at rest. A marble balanced for one instant on a dome satisfies the same equation as the same marble in a bowl. The principle is honest about this: virtual work states the BALANCE, and balance is a momentary condition, not a destiny. What separates the bowl from the dome is the shape AROUND the flat point, and that is the second derivative\u2019s story — the next section\u2019s whole census.' },
  { kind: 'para', text: 'One more honest note before the census: the datum. $V = Wy$ needs a height datum and $V = \\tfrac{1}{2}kx^2$ counts from the spring\u2019s free length, so the absolute VALUE of $V$ is convention all the way down. The physics never notices, because the conditions that decide everything — $dV/dq = 0$ and the sign of $d^2V/dq^2$ — involve only CHANGES and SLOPES of $V$, and a constant added everywhere changes neither. Pick the datum that makes the algebra short; the verdicts are invariant.' },
  { kind: 'callout', tone: 'insight', title: 'The read: one curve, two questions', text: 'Everything this lesson does lives on a single picture — the store $V$ plotted against the one coordinate $q$. Where the picture is flat, the machine can rest; where the picture bends upward, the rest will hold; where it bends downward, the rest will fail; where it never bends, every seat is as good as every other. The force ledger of 6.1 and the energy curve of this lesson are the same physics drawn twice — pick the drawing that answers your question faster.' },
]

const sec3Blocks: Block[] = [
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

const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Stability by the second derivative: valley, crest, rail' },
  { kind: 'para', text: 'The sign of $\\dfrac{d^2V}{dq^2}$ at a stationary point is the shape of the curve AROUND the flat spot, and the shape is the temperament. Positive means both neighbours sit HIGHER — a valley floor; nudge the system either way and the store climbs, so the system returns: STABLE. Negative means both neighbours sit LOWER — a crest top; nudge it either way and the store falls, so the system slides away: UNSTABLE. Zero means the neighbours sit at the same height — a level rail; nudged, it rests wherever it lands: NEUTRAL. Three verdicts, one number\u2019s sign.' },
  { kind: 'para', text: 'The crest witness is the same bar honestly flipped: weight mounted ABOVE the pivot, spring removed. Now $V(q) = 40 \\times 200\\cos q = 8000\\cos q$ — highest when upright, falling with every degree of tilt. Differentiate: $\\dfrac{dV}{dq} = -8000\\sin q$, zero at $q = 0$ — the upright seat is an equilibrium, the balance the 6.1 AFD would have confirmed. Differentiate again: $\\dfrac{d^2V}{dq^2}\\Big|_{0} = -40 \\times 200 = -8000$ N·mm, NEGATIVE. The dome\u2019s verdict: a pencil on its point balances for one instant, and the store pays it back with a fall in every direction.' },
  { kind: 'para', text: 'The rail witness is a collar free to slide on a horizontal rail at fixed height $h = 0.6$ m. Its height never changes — the rail constrains $y$ to a constant — so $V = W\\,h = 40 \\times 0.6 = 24$ J at EVERY position. The slope $dV/dq$ is zero not at a special point but EVERYWHERE, finite-difference checked at $q = 0.3$ and $q = 0.9$ alike; every position is stationary, so every position is equilibrium, and none holds the collar preferentially. Nudged, it stays where it stops. That is NEUTRAL — flatness not at a point but along the whole track.' },
  { kind: 'para', text: 'The triad buys real design judgement, not just vocabulary. A clamp that must HOLD loads like a valley: design the spring\u2019s $\\tfrac{1}{2}kx^2$ to dominate. A trip or a release that must FIRE wants a crest: store the energy on the dome\u2019s top and let the smallest nudge spend it. A sliding gate that must sit anywhere on its track wants the rail: equal heights, no preferred seat. Same equation $dV/dq = 0$ in all three — the second derivative alone sorts the temperaments.' },
  { kind: 'para', text: 'One honest caution closes the census: the second-derivative test speaks only AT the stationary point it is evaluated at. A curve can hold a valley at one angle and a crest at another — the spring-board itself would show a crest if the spring were soft enough for the weight\u2019s term to win at small $q$. Evaluate $d^2V/dq^2$ at EACH root the stationarity equation hands over, and give each root its own verdict. The census is per-seat, never per-machine.' },
  { kind: 'callout', tone: 'warn', title: 'The common slip: quoting a verdict without its seat', text: 'A curvature number means nothing until its angle is named. $+90707.400451$ is the board\u2019s verdict AT $q = 0.088541$ rad; the same board\u2019s $d^2V$ at $q = 0.5$ reads a different number with the same sign. Write the seat, then the verdict — \u201cstable at 0.088541 rad\u201d — and never let a bare $d^2V$ travel alone.' },
  { kind: 'figure', caption: 'The three temperaments side by side, each V-curve true to its own scale. Left: the quadratic valley ($d^2V = +12$ at the floor) — nudges climb back. Middle: the inverted crest $V = 8000\\cos q$ ($d^2V = -8000$ at the top) — nudges fall away. Right: the level rail $V = 24$ J flat ($dV/dq = 0$ everywhere) — rest anywhere. Same stationarity equation, three destinies.', svg: mc4triad() },
]

const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'The quadratic well, the prototype valley' },
  { kind: 'para', text: 'Strip the spring-board to its skeleton and what remains is the shape every small oscillation in physics and engineering lives in: $V = \\tfrac{1}{2}\\,c\\,(q - q_0)^2$. The store is a parabola with its vertex at $q_0$; the slope $\\dfrac{dV}{dq} = c\\,(q - q_0)$ vanishes exactly at the vertex; the second derivative is $c$ everywhere — positive, and the same at every angle. Take $c = 12$ and $q_0 = 0.4$: the vertex is flat ($dV(q_0) = 0$), the curvature reads $+12$, and the verdict is stable with nothing delicate about it. This curve is the harmonic oscillator\u2019s potential, met in advance.' },
  { kind: 'para', text: 'The well\u2019s geometry is worth reading rather than memorizing. The constant $c$ is the steepness of the bowl: double it and the same nudge charges twice the store, so the restoring pull — which is exactly the slope — doubles. The vertex $q_0$ is where the machine WANTS to sit: every other position has a slope pointing back toward it, the direction in which $V$ falls. That is the directional rule the next section draws as an arrow diagram: the force pushes downhill in $V$, and for the well downhill always means toward $q_0$.' },
  { kind: 'para', text: 'The register\u2019s spring-seat check rides the same shape. A weight $W = 24$ lb lowered slowly onto a spring of stiffness $k = 3$ lb/in compresses it until the store\u2019s slope balances the weight\u2019s drop-rate: $V(s) = \\tfrac{1}{2}k s^2 - \\tfrac{1}{2}W s$ (the weight\u2019s datum set so its center falls $s/2$ over the seat\u2019s motion), so $\\dfrac{dV}{ds} = k s - \\dfrac{W}{2} = 0$ and $s = \\dfrac{W}{2k} = \\dfrac{24}{6} = 4.0$ in. The reference\u2019s own worked figure quotes 2.83 in — its geometry drops the weight differently, and we do not quote its number. Our witness is our own arithmetic: $s = W/(2k) = 4$ in, stable by $d^2V = k > 0$.' },
  { kind: 'para', text: 'A last word on what the well does NOT claim: it is an honest LOCAL model. The spring-board\u2019s full curve is a quartic-plus-sine mixture, flat at exactly one angle in its working range; the well is what that curve looks like if you stand close enough to the floor. For nudge-sized moves the two agree to machine precision. For large excursions the board\u2019s $8000\\sin q$ weight term bends the bowl\u2019s far walls — the full curve is the truth, the well is its portrait at the seat. Both instruments appear in the exercises, each used where it is honest.' },
  { kind: 'figure', caption: 'The prototype valley $V = \\tfrac{1}{2} \\cdot 12\\,(q - 0.4)^2$, true to scale: vertex flat at $q_0 = 0.4$ ($dV = 0$), curvature $d^2V = 12$ at every angle, the slope arrows pointing home toward $q_0$ from both sides. Every small oscillation in a stable machine is this picture wearing that machine\u2019s numbers.', svg: mc4well() },
]

const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'What the energy reading buys' },
  { kind: 'para', text: 'The chapter\u2019s audit, collected in one place. The AFD route of 6.1 prices a move: name the active forces, relate the virtual displacements through the mechanism\u2019s geometry, settle $\\delta U = 0$. The energy route of this lesson stores the same information in a function: build $V(q)$ once — a weight\u2019s $Wy$, a spring\u2019s $\\tfrac{1}{2}kx^2$ — and every question about positions becomes a question about one curve\u2019s slope and curvature. The reactions never entered either route; that is the shared dividend and the reason both live in the same chapter.' },
  { kind: 'para', text: 'Position-finding is where the energy form pulls ahead. 6.1\u2019s rod-on-the-wall needed a geometry relation, a differentiation, and a trig identity to land $P = 57.735$ N; its equilibrium ANGLE would have needed the ledger again. The energy route answers angle questions natively: set $dV/dq = 0$, bisect, done — $q_{\\text{eq}} = 0.088541$ rad for the board, $s = 4.0$ in for the spring seat, each with its stable/unstable verdict attached for free. When the question is WHERE, differentiate the store; when the question is WHAT EFFORT, price the move. The two forms are one principle with two instruments.' },
  { kind: 'para', text: 'The directional reading is the quiet bonus. Wherever $\\dfrac{dV}{dq} > 0$, the store falls as $q$ decreases — the system drifts back toward smaller $q$; wherever $\\dfrac{dV}{dq} < 0$, it drifts forward; at the stationary points it rests. A single glance at the $V$-curve\u2019s tilt tells you which way a released machine will run, before any dynamics is done at all. That is also exactly the honesty the triad needs: valleys collect, crests shed, rails keep whatever seat they are given.' },
  { kind: 'para', text: 'The units deserve one honest pass, because the register mixes them deliberately. Spring boards live in N\u00b7mm — a stiffness of 4 N/mm on a 150 mm arm builds $45000\\,q^2$ in N\u00b7mm directly — while heights in metres build $Wy$ in joules. The bridge is the millimetre: $1000$ N\u00b7mm $= 1$ J, so the board\u2019s valley floor, $-354.624981$ N\u00b7mm, reads $-0.354625$ J in the bench-scale unit — a small store, as a 40 N weight 200 mm out should suggest. The verdicts never care (signs and slopes are unit-invariant), but the prose quotes the unit the arithmetic built, every time.' },
  { kind: 'para', text: 'And the doorway, named once as the book\u2019s habit: chapter 7 opens the kinematics of particles and rigid bodies, and analytical mechanics proper — generalised coordinates, Lagrange\u2019s equations — builds its whole house on the floor this lesson poured. The stationarity reading of equilibrium is the seed of the stationary-action principle; the spring-board\u2019s little valley is the potential well every oscillation text begins from. The statics half of the book ends here, with a curve, a slope and a verdict: flat where it rests, stable where it bends upward.' },
  { kind: 'figure', caption: 'The directional rule drawn as an instrument: on a slope with $dV/dq > 0$ the released system drifts back (the store falls toward smaller $q$); on $dV/dq < 0$ it drifts forward; at the flat points it rests — and the curvature at those points says whether the rest will hold. The ball rolls downhill in $V$; equilibrium is where downhill stops.', svg: mc4direction() },
]

const termsBlocks: Block[] = [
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

const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the weight register', latex: 'V = W\\,y', note: 'height above any datum; the 40 N collar on the 0.6 m rail holds 24 J at every position — datum shifts move V, never the verdicts.' },
  { kind: 'formula', name: 'the spring register', latex: 'V = \\tfrac{1}{2}k\\,x^2', note: 'extension from the free length; 13.281 mm at k = 4 N/mm stores 352.775 N·mm — the board\u2019s spring term at equilibrium.' },
  { kind: 'formula', name: 'the sign law', latex: '\\delta U = -\\delta V', note: 'store drops, force works; store rises, force fights — one minus sign carrying the whole convention.' },
  { kind: 'formula', name: 'the stationarity condition', latex: '\\dfrac{dV}{dq} = 0', note: 'equilibrium is where the store\u2019s curve is flat — the calculus form of δU = 0 for conservative 1-DOF systems.' },
  { kind: 'formula', name: 'the stability triad', latex: '\\dfrac{d^2V}{dq^2} > 0 \\text{ stable}, \\quad < 0 \\text{ unstable}, \\quad = 0 \\text{ neutral}', note: 'valley +90707.400451 for the board, crest −8000 for the inverted bar, rail 0 everywhere — one sign, three temperaments.' },
  { kind: 'formula', name: 'the quadratic well', latex: 'V = \\tfrac{1}{2}\\,c\\,(q - q_0)^2', note: 'vertex flat at q₀, curvature c at every angle (c = 12 at q₀ = 0.4 is the prototype); the harmonic oscillator\u2019s potential met in advance.' },
  { kind: 'formula', name: 'the spring-seat register', latex: 's = \\dfrac{W}{2k}', note: 'our own 24 lb on 3 lb/in lands s = 4.0 in — the seat where the store\u2019s slope meets the weight\u2019s drop-rate.' },
]

const quizBlocks: Block[] = [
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

const exerciseBlocks: Block[] = [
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
