import type { Block, Lesson } from '../../../src/data/library/types'

// seat 1.3 (tom103), ENG RUN 36, theory-of-machines ch.1 'Mechanisms and
// Inversion' — 'The Slider-Crank and Its Inversions'. Every number rides
// pin_check_tm1.py 72/72 ALL GREEN at engine truth exactly (C3 slider-crank
// engine + C3b quick-return timing engine on OUR register: engine r 50 mm,
// l 200 mm, lambda 0.25; shaper AC 240, CB 90, AP 600), SOURCE_LOG
// eng-tm-ch01-ground, helper family tomC (c103, f103). STUDY-NEVER-REPRODUCE
// absolute: no book sentence, figure or example number appears here — the
// QRM register AC240/CB90/AP600 is OURS.

// ------------------------------------------------------------------
// helper family tomC — palette c103, font f103 (seat 1.3 only)
// ------------------------------------------------------------------
const c103 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomCTxt = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomCLine = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomCCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCDot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomCPoly = (pts: [number, number][], color = c103.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCArrow = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomCLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomCBadge = (cx: number, cy: number, label: string): string =>
  tomCCirc(cx, cy, 11, c103.panel, c103.ink, 1.5) + tomCTxt(cx, cy + 3.5, label, 10.5, c103.ink, 'middle', '700')
const tomCPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c103.panel}" stroke="${c103.ink}" stroke-width="1.5"/>` + tomCTxt(cx, y + size + 4, s, size, c103.ink, 'middle', '700')
}
const tomCHalo = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomCF1..tomCF6 (all numbers engine-pinned)
// ------------------------------------------------------------------
const tomCF1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE ENGINE READING OF THE CHAIN — CRANK AT 60° ON THE CARRIED REGISTER', 11.5, c103.ink))
  const O = { x: 150, y: 196 }
  const s = 1.12 // px per mm
  const r = 50 * s, l = 200 * s
  const th = (60 * Math.PI) / 180
  const lam = 0.25
  const phi = Math.asin(lam * Math.sin(th))
  const px = O.x + (r * Math.cos(th) + l * Math.cos(phi))
  const pin = { x: O.x + r * Math.cos(th), y: O.y - r * Math.sin(th) }
  // frame guides + line of stroke
  g.push(tomCLine(O.x - 40, O.y, px + 118, O.y, c103.mid, 1.4, '7 5'))
  g.push(tomCLine(O.x + l * 0.52, O.y - 26, px + 112, O.y - 26, c103.sep, 2.4))
  g.push(tomCLine(O.x + l * 0.52, O.y + 26, px + 112, O.y + 26, c103.sep, 2.4))
  for (let hx = O.x + l * 0.52 + 6; hx < px + 100; hx += 16) {
    g.push(tomCLine(hx, O.y - 26, hx - 7, O.y - 34, c103.sep, 1.2))
    g.push(tomCLine(hx, O.y + 34, hx - 7, O.y + 26, c103.sep, 1.2))
  }
  // crank circle + crank + rod
  g.push(tomCCirc(O.x, O.y, r, 'none', c103.sep, 1.3, '4 4'))
  g.push(tomCPoly([[O.x, O.y], [pin.x, pin.y], [px, O.y]], c103.ink, 3))
  g.push(tomCPoly([[pin.x, pin.y], [px, O.y]], c103.teal, 3))
  g.push(tomCDot(O.x, O.y, c103.ink, 4.5))
  g.push(tomCDot(pin.x, pin.y, c103.red, 4.5))
  g.push(tomCDot(px, O.y, c103.amber, 4.5))
  // cross-head block (the sliding pair rides the guides)
  g.push(tomCRect(px - 17, O.y - 24, 34, 48, c103.white, c103.ink, 2, 3))
  // theta arc at O
  g.push(tomCPoly([[O.x + 34, O.y], [O.x + 34 * Math.cos(th * 0.5), O.y - 34 * Math.sin(th * 0.5)]], c103.orange, 1.2, 'none', '3 3'))
  g.push(tomCHalo(O.x + 62, O.y - 20, 'θ = 60°', 11, c103.orange))
  // ground hatch at O
  g.push(tomCPoly([[O.x - 14, O.y + 14], [O.x + 14, O.y + 14]], c103.ink, 1.6))
  for (let i = -12; i <= 12; i += 6) g.push(tomCLine(O.x + i, O.y + 14, O.x + i - 6, O.y + 22, c103.ink, 1.2))
  // dead-centre stations + stroke arrow
  const idc = O.x + (r + l), odc = O.x + (l - r)
  g.push(tomCDot(idc, O.y, c103.sep, 3), tomCDot(odc, O.y, c103.sep, 3))
  g.push(tomCArrow(odc, O.y + 52, idc, O.y + 52, c103.green, 2))
  g.push(tomCArrow(idc, O.y + 52, odc, O.y + 52, c103.green, 2))
  g.push(tomCHalo((idc + odc) / 2, O.y + 46, 'stroke 2r = 100 mm EXACT', 10.5, c103.green))
  g.push(tomCTxt(idc, O.y + 66, 'IDC (θ = 0°)', 9.5, c103.mid))
  g.push(tomCTxt(odc, O.y + 66, 'ODC (θ = 180°)', 9.5, c103.mid))
  // x(60°) read
  g.push(tomCArrow(px, O.y - 58, idc, O.y - 58, c103.amber, 1.8))
  g.push(tomCHalo((px + idc) / 2, O.y - 63, 'x(60°) = 29.7437581 mm', 10.5, c103.amber))
  // link badges
  g.push(tomCBadge(O.x - 24, O.y + 40, '1'))
  g.push(tomCBadge((O.x + pin.x) / 2 - 14, (O.y + pin.y) / 2 + 16, '2'))
  g.push(tomCBadge((pin.x + px) / 2, (pin.y + O.y) / 2 - 14, '3'))
  g.push(tomCBadge(px + 30, O.y - 40, '4'))
  g.push(tomCHalo(O.x - 30, O.y + 58, 'frame', 9.5, c103.mid, 'middle', '700'))
  g.push(tomCHalo((O.x + pin.x) / 2 - 26, (O.y + pin.y) / 2 + 30, 'crank r = 50 mm', 9.5, c103.mid, 'middle', '700'))
  g.push(tomCHalo((pin.x + px) / 2 + 8, (pin.y + O.y) / 2 - 26, 'connecting rod l = 200 mm', 9.5, c103.teal, 'middle', '700'))
  g.push(tomCHalo(px + 30, O.y - 54, 'cross-head — the sliding pair', 9.5, c103.amber, 'middle', '700'))
  g.push(tomCPill(590, 62, 'λ = r/l = 0.25', 11))
  g.push(tomCTxt(590, 96, '3 turning pairs + 1 sliding pair', 10, c103.ink))
  g.push(tomCTxt(590, 112, 'all lower — Kutzbach: n = 1', 10, c103.ink))
  g.push(tomCTxt(350, 316, 'one chain, four roles: fix a different link and the same three-turning-one-sliding census becomes a different machine (§1.3\u2019s work ahead)', 10, c103.mid))
  return tomCSvg(700, 332, 'The engine slider-crank at crank angle 60 degrees: frame, crank of radius 50 millimetres, connecting rod of 200 millimetres, cross-head sliding pair, stroke 100 millimetres exact', g)
}
const tomCF2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE PISTON LAW EARNED — THE CRANK TERM PLUS THE ROD\u2019S OBLIQUITY PRICE', 11.5, c103.ink))
  // left: decomposition sketch
  const O = { x: 150, y: 208 }
  const s = 1.05
  const th = (70 * Math.PI) / 180
  const lam = 0.25
  const phi = Math.asin(lam * Math.sin(th))
  const pin = { x: O.x + 50 * s * Math.cos(th), y: O.y - 50 * s * Math.sin(th) }
  const px = O.x + (50 * s * Math.cos(th) + 200 * s * Math.cos(phi))
  g.push(tomCLine(O.x - 26, O.y, px + 46, O.y, c103.mid, 1.3, '6 4'))
  g.push(tomCPoly([[O.x, O.y], [pin.x, pin.y], [px, O.y]], c103.ink, 2.6))
  g.push(tomCDot(O.x, O.y, c103.ink, 4), tomCDot(pin.x, pin.y, c103.red, 4), tomCDot(px, O.y, c103.amber, 4))
  g.push(tomCHalo(pin.x - 34, pin.y - 6, 'rod at φ', 10, c103.teal))
  // the two geometric pieces
  g.push(tomCArrow(O.x + 50 * s * Math.cos(th), O.y + 30, O.x, O.y + 30, c103.orange, 2))
  g.push(tomCHalo(O.x + 25 * s * Math.cos(th), O.y + 26, 'r·cos θ', 10, c103.orange))
  g.push(tomCArrow(px, O.y + 56, O.x + 50 * s * Math.cos(th), O.y + 56, c103.teal, 2))
  g.push(tomCHalo((px + O.x + 50 * s * Math.cos(th)) / 2, O.y + 52, 'l·cos φ', 10, c103.teal))
  g.push(tomCArrow(px + 40, O.y + 82, O.x, O.y + 82, c103.ink, 2))
  g.push(tomCHalo((px + 40 + O.x) / 2, O.y + 78, 'r·cos θ + l·cos φ — the pin\u2019s reach', 10, c103.ink))
  // right: the law panel
  g.push(tomCRect(360, 44, 310, 120, c103.white, c103.sep, 1.4, 6))
  g.push(tomCTxt(515, 68, 'the exact displacement from IDC', 10.5, c103.mid))
  g.push(tomCTxt(515, 92, 'x(θ) = r(1 − cos θ)', 13.5, c103.orange, 'middle', '700'))
  g.push(tomCTxt(515, 116, '     + l·(1 − √(1 − λ²sin²θ))', 13.5, c103.teal, 'middle', '700'))
  g.push(tomCTxt(515, 142, 'λ = r/l — carried register: 50/200 = 0.25', 10.5, c103.ink))
  g.push(tomCPill(515, 186, 'crank term: what an infinite rod would deliver', 10.5))
  g.push(tomCPill(515, 218, 'rod term: the finite rod\u2019s obliquity price', 10.5))
  g.push(tomCPill(215, 186, 'rod angle: sin φ = λ·sin θ', 10.5))
  g.push(tomCPill(215, 218, 'steepest rod: asin(0.25) = 14.4775122°', 10.5))
  g.push(tomCTxt(350, 262, 'the square root IS cos φ: the rod shortens its projection exactly when the crank lifts the pin off the stroke line', 10.5, c103.mid))
  g.push(tomCTxt(350, 288, 'at the dead centres φ = 0 and the rod term dies — the law then reads the stroke identity 2r = 100 mm EXACT for free', 10.5, c103.mid))
  return tomCSvg(700, 306, 'The piston displacement law decomposed: the crank projection term and the connecting rod obliquity term with the square root projection', g)
}
const tomCF3 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE HALF-STROKE LEDGER TO SCALE — EXACT LAW AGAINST THE TWO-TERM APPROXIMATION', 11.5, c103.ink))
  const x0 = 92, x1 = 612, yb = 300, yt = 62
  const sc = (yb - yt) / 100
  const px = (deg: number) => x0 + ((x1 - x0) * deg) / 180
  const py = (v: number) => yb - v * sc
  const exact = (deg: number) => 50 * (1 - Math.cos((deg * Math.PI) / 180)) + 200 * (1 - Math.sqrt(1 - 0.0625 * Math.sin((deg * Math.PI) / 180) ** 2))
  const approx = (deg: number) => 50 * (1 - Math.cos((deg * Math.PI) / 180)) + (50 * 0.25 / 4) * (1 - Math.cos((2 * deg * Math.PI) / 180))
  const curve = (f: (d: number) => number): [number, number][] => {
    const pts: [number, number][] = []
    for (let d = 0; d <= 180; d += 2) pts.push([px(d), py(f(d))])
    return pts
  }
  g.push(tomCLine(x0, yb, x1 + 14, yb, c103.ink, 1.8))
  g.push(tomCLine(x0, yb, x0, yt - 10, c103.ink, 1.8))
  g.push(tomCPoly(curve(exact), c103.teal, 2.6))
  g.push(tomCPoly(curve(approx), c103.amber, 1.8, 'none', '6 5'))
  // axes ticks
  for (const d of [0, 30, 45, 60, 90, 120, 180]) {
    g.push(tomCLine(px(d), yb, px(d), yb + 5, c103.ink, 1.4))
    g.push(tomCTxt(px(d), yb + 18, String(d) + '°', 9.5, c103.mid))
  }
  // pinned stations on the exact curve
  const pinned: [number, string][] = [[30, '8.2673814'], [60, '29.7437581'], [120, '79.7437581'], [180, '100']]
  for (const [d, v] of pinned) {
    g.push(tomCDot(px(d), py(exact(d)), c103.teal, 3.5))
    g.push(tomCHalo(px(d), py(exact(d)) - 9, v + ' mm', 9, c103.teal))
  }
  g.push(tomCDot(px(45), py(exact(45)), c103.teal, 3.5))
  g.push(tomCHalo(px(45) - 4, py(exact(45)) + 18, '17.7944641', 9, c103.teal))
  // the 90-degree two-roads flag
  g.push(tomCLine(px(90), yb, px(90), py(56.3508327) - 26, c103.sep, 1.2, '3 3'))
  g.push(tomCDot(px(90), py(56.3508327), c103.teal, 4.5))
  g.push(tomCDot(px(90), py(56.25), c103.amber, 4))
  g.push(tomCHalo(px(90) + 96, py(56.3508327) - 24, 'exact 56.3508327 mm', 10, c103.teal))
  g.push(tomCHalo(px(90) + 96, py(56.3508327) - 8, 'approx 56.25 mm', 10, c103.amber))
  g.push(tomCPill(350, 42, 'Δ at 90° = 0.1008327 mm = 0.1008327% of stroke (0.18% of the read)', 10.5))
  g.push(tomCTxt(350, yb + 34, 'θ from the inner dead centre', 10, c103.mid))
  g.push(tomCTxt(24, 180, 'x mm', 10, c103.mid))
  g.push(tomCTxt(350, 336, 'the two curves hug each other everywhere — the honest price of the shortcut lives at the 90° flag, and the ledger quotes it aloud', 10, c103.mid))
  return tomCSvg(700, 352, 'Piston displacement curve from 0 to 180 degrees to scale: exact law at 56.3508327 millimetres at 90 degrees against the 56.25 approximation with the delta flagged', g)
}
const tomCF4 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'FOUR GROUNDS, ONE CHAIN — THE INVERSION CENSUS OF THE SINGLE SLIDER-CRANK', 11.5, c103.ink))
  const py0 = 46, ph = 132, pw = 150, gap = 12
  const cx0 = 20
  // panel frame helper drawn inline
  const panel = (i: number) => cx0 + i * (pw + gap)
  // P1 fix frame -> the engine
  let X = panel(0)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o1 = { x: X + 46, y: py0 + 78 }
  g.push(tomCCirc(o1.x, o1.y, 26, 'none', c103.sep, 1.2, '3 3'))
  g.push(tomCPoly([[o1.x, o1.y], [o1.x + 18, o1.y - 19], [o1.x + 78, o1.y]], c103.ink, 2.2))
  g.push(tomCRect(o1.x + 62, o1.y - 13, 14, 26, c103.panel, c103.ink, 1.6, 2))
  g.push(tomCLine(o1.x + 44, o1.y - 18, o1.x + 108, o1.y - 18, c103.sep, 1.6))
  g.push(tomCLine(o1.x + 44, o1.y + 18, o1.x + 108, o1.y + 18, c103.sep, 1.6))
  for (let i = 0; i < 4; i++) g.push(tomCLine(o1.x - 12 - i * 7, o1.y + 12, o1.x - 19 - i * 7, o1.y + 19, c103.ink, 1))
  g.push(tomCDot(o1.x, o1.y, c103.ink, 3.5))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 1 — frame → the engine', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'crank turns, cross-head slides in the frame', 8.5, c103.mid))
  // P2 fix crank -> Gnome rotary
  X = panel(1)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o2 = { x: X + pw / 2, y: py0 + 82 }
  g.push(tomCCirc(o2.x, o2.y, 34, 'none', c103.orange, 2.2))
  g.push(tomCCirc(o2.x, o2.y, 8, 'none', c103.ink, 1.6, '2 2'))
  g.push(tomCDot(o2.x, o2.y, c103.ink, 3.5))
  for (let i = 0; i < 7; i++) {
    const a = (i * 2 * Math.PI) / 7
    g.push(tomCRect(o2.x + 34 * Math.cos(a) - 7, o2.y + 34 * Math.sin(a) - 5, 14, 10, c103.white, c103.orange, 1.4, 2))
    g.push(tomCLine(o2.x, o2.y, o2.x + 34 * Math.cos(a), o2.y + 34 * Math.sin(a), c103.sep, 1))
  }
  for (let i = 0; i < 4; i++) g.push(tomCLine(o2.x - 12 - i * 7, o2.y + 12, o2.x - 19 - i * 7, o2.y + 19, c103.ink, 1))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 2 — crank → Gnome rotary', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'cylinders whirl about the fixed crank', 8.5, c103.mid))
  // P3 fix rod -> oscillating cylinder
  X = panel(2)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o3 = { x: X + 42, y: py0 + 88 }
  g.push(tomCPoly([[o3.x, o3.y], [o3.x + 84, o3.y]], c103.ink, 2.4))
  for (let i = 0; i < 4; i++) g.push(tomCLine(o3.x - 10 - i * 7, o3.y + 8, o3.x - 17 - i * 7, o3.y + 15, c103.ink, 1))
  g.push(tomCCirc(o3.x, o3.y, 24, 'none', c103.green, 2))
  g.push(tomCPoly([[o3.x, o3.y], [o3.x + 24, o3.y]], c103.green, 2))
  g.push(tomCPoly([[o3.x + 84, o3.y], [o3.x + 126, o3.y - 30]], c103.teal, 2.4))
  g.push(tomCRect(o3.x + 116, o3.y - 42, 30, 40, c103.white, c103.teal, 1.8, 3))
  g.push(tomCPoly([[o3.x + 84, o3.y], [o3.x + 126, o3.y - 34], [o3.x + 131, o3.y - 37]], c103.teal, 1.6))
  g.push(tomCDot(o3.x, o3.y, c103.ink, 3.5), tomCDot(o3.x + 84, o3.y, c103.ink, 3.5))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 3 — rod → oscillating cylinder', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'the cylinder itself swings on its trunnion', 8.5, c103.mid))
  // P4 fix slider -> pendulum pump
  X = panel(3)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o4 = { x: X + pw / 2 + 30, y: py0 + 92 }
  g.push(tomCRect(o4.x - 16, o4.y - 14, 32, 28, c103.panel, c103.ink, 1.8, 3))
  for (let i = 0; i < 4; i++) g.push(tomCLine(o4.x + 16 + i * 7, o4.y - 14, o4.x + 9 + i * 7, o4.y - 21, c103.ink, 1))
  g.push(tomCPoly([[o4.x, o4.y], [o4.x - 52, o4.y - 46]], c103.teal, 2.4))
  g.push(tomCCirc(o4.x - 52, o4.y - 46, 20, 'none', c103.amber, 1.8, '3 3'))
  g.push(tomCPoly([[o4.x, o4.y], [o4.x - 76, o4.y - 24]], c103.amber, 2.2))
  g.push(tomCDot(o4.x, o4.y, c103.ink, 3.5))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 4 — slider → pendulum pump', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'the rod swings; the frame link reciprocates', 8.5, c103.mid))
  // invariance verdict strip
  g.push(tomCRect(20, py0 + ph + 18, 668, 40, c103.panel, c103.ink, 1.4, 6))
  g.push(tomCTxt(350, py0 + ph + 44, 'DOF-INVARIANCE LAW: all four inversions keep n = 1 — fixing a link changes the mechanism, never the count', 11.5, c103.tealInk, 'middle', '700'))
  g.push(tomCTxt(350, py0 + ph + 78, '3(4 − 1) − 2·4 = 1 at every ground: the Kutzbach census counts links and pairs, and the inversion moves neither', 10, c103.mid))
  return tomCSvg(700, 246, 'Four inversion panels: fix frame gives the engine, fix crank the Gnome rotary, fix rod the oscillating cylinder, fix slider the pendulum pump, all with one degree of freedom', g)
}
const tomCF5 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE QUICK-RETURN GEOMETRY AT THE EXTREME STATIONS — OUR SHAPER REGISTER', 11.5, c103.ink))
  const A = { x: 88, y: 224 }
  const s = 0.85
  const C = { x: A.x + 240 * s, y: A.y }
  const rc = 90 * s
  const th = Math.asin(90 / 240)
  const tl = Math.sqrt(240 * 240 - 90 * 90) * s
  const B1 = { x: A.x + tl * Math.cos(th), y: A.y - tl * Math.sin(th) }
  const B2 = { x: A.x + tl * Math.cos(th), y: A.y + tl * Math.sin(th) }
  const L = 600 * s
  const P1 = { x: A.x + L * Math.cos(th), y: A.y - L * Math.sin(th) }
  const P2 = { x: A.x + L * Math.cos(th), y: A.y + L * Math.sin(th) }
  // stroke guides + stroke arrow
  g.push(tomCLine(P1.x + 14, P1.y - 6, P2.x + 14, P2.y + 6, c103.sep, 2.2))
  g.push(tomCArrow(P1.x + 40, P1.y + 4, P2.x + 40, P2.y - 4, c103.green, 2))
  g.push(tomCArrow(P2.x + 40, P2.y - 4, P1.x + 40, P1.y + 4, c103.green, 2))
  g.push(tomCHalo(P1.x + 40, (P1.y + P2.y) / 2 - 12, 'stroke = 2·AP·(CB/AC)', 10, c103.green))
  g.push(tomCHalo(P1.x + 40, (P1.y + P2.y) / 2 + 4, '= 450 mm EXACT', 10, c103.green))
  // crank circle + extremes
  g.push(tomCCirc(C.x, C.y, rc, 'none', c103.sep, 1.3, '4 4'))
  g.push(tomCLine(A.x, A.y, C.x, C.y, c103.mid, 1.6, '7 5'))
  g.push(tomCPoly([[A.x, A.y], [P1.x, P1.y]], c103.teal, 2.8))
  g.push(tomCPoly([[A.x, A.y], [P2.x, P2.y]], c103.teal, 2.8))
  g.push(tomCPoly([[C.x, C.y], [B1.x, B1.y]], c103.red, 2.6))
  g.push(tomCPoly([[C.x, C.y], [B2.x, B2.y]], c103.red, 2.6))
  g.push(tomCDot(A.x, A.y, c103.ink, 4.5), tomCDot(C.x, C.y, c103.ink, 4.5))
  g.push(tomCDot(B1.x, B1.y, c103.red, 4.5), tomCDot(B2.x, B2.y, c103.red, 4.5))
  g.push(tomCDot(P1.x, P1.y, c103.amber, 4.5), tomCDot(P2.x, P2.y, c103.amber, 4.5))
  // right-angle mark at B1
  const u = { x: (A.x - B1.x) / tl, y: (A.y - B1.y) / tl }
  const v = { x: (C.x - B1.x) / rc, y: (C.y - B1.y) / rc }
  const m = 9
  g.push(tomCPoly([[B1.x + u.x * m, B1.y + u.y * m], [B1.x + (u.x + v.x) * m, B1.y + (u.y + v.y) * m], [B1.x + v.x * m, B1.y + v.y * m]], c103.ink, 1.2))
  // theta arc at A
  g.push(tomCPoly([[A.x + 52, A.y], [A.x + 52 * Math.cos(th), A.y - 52 * Math.sin(th)]], c103.orange, 1.3, 'none', '3 3'))
  g.push(tomCHalo(A.x + 84, A.y - 26, '90° − α/2 = 22.0243128°', 10.5, c103.orange))
  // alpha arc at C (through the A-side)
  const a1 = Math.atan2(B1.y - C.y, B1.x - C.x)
  const a2 = Math.atan2(B2.y - C.y, B2.x - C.x)
  const arcPts: [number, number][] = []
  for (let i = 0; i <= 24; i++) {
    const a = a1 + ((a2 - a1) * i) / 24
    arcPts.push([C.x + 30 * Math.cos(a), C.y + 30 * Math.sin(a)])
  }
  g.push(tomCPoly(arcPts, c103.red, 1.4, 'none', '3 3'))
  g.push(tomCHalo(C.x - 52, C.y - 4, 'α = 135.9513743°', 10.5, c103.red))
  // labels
  g.push(tomCHalo(A.x - 4, A.y - 14, 'A — lever pivot (fixed)', 10, c103.ink, 'start'))
  g.push(tomCHalo(C.x + 2, C.y + 22, 'C — crank centre (fixed)', 10, c103.ink, 'start'))
  g.push(tomCHalo(B1.x - 6, B1.y - 12, 'B1', 10, c103.red, 'end'))
  g.push(tomCHalo(B2.x - 6, B2.y + 18, 'B2', 10, c103.red, 'end'))
  g.push(tomCHalo(P1.x + 4, P1.y - 10, 'P1', 10, c103.amber, 'middle'))
  g.push(tomCHalo(P2.x + 4, P2.y + 20, 'P2', 10, c103.amber, 'middle'))
  g.push(tomCHalo(A.x + 118, A.y + 14, 'AC = 240 mm', 10, c103.mid))
  g.push(tomCHalo((C.x + B1.x) / 2 + 26, (C.y + B1.y) / 2, 'CB = 90 mm', 10, c103.red))
  g.push(tomCHalo(A.x + 150, A.y - 74, 'AP = 600 mm', 10, c103.teal))
  g.push(tomCPill(350, 44, 'at both extremes the lever stands tangent to the crank circle: AB ⊥ CB', 11))
  g.push(tomCTxt(350, 408, 'the tangent triangle pins the timing: sin(90° − α/2) = CB/AC = 0.375 — the whole quick-return engine hangs on one right triangle', 10, c103.mid))
  return tomCSvg(700, 424, 'Quick return extreme position geometry: lever tangent to crank circle at both stations, return angle 135.9513743 degrees, stroke 450 millimetres exact', g)
}
const tomCF6 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE TIMING ENGINE STRIP — UNIFORM CRANK SPEED MAKES THE ANGLES THE TIMES', 11.5, c103.ink))
  const x0 = 84, x1 = 620, yb = 148
  const w = x1 - x0
  const alphaFrac = 135.9513743 / 360
  const wa = w * alphaFrac
  // return sector (alpha) then cutting sector
  g.push(tomCRect(x0, yb, wa, 44, c103.amber, c103.ink, 1.6, 4))
  g.push(tomCRect(x0 + wa, yb, w - wa, 44, c103.teal, c103.ink, 1.6, 4))
  g.push(tomCHalo(x0 + wa / 2, yb + 20, 'return', 12, c103.white, 'middle', '700'))
  g.push(tomCHalo(x0 + wa / 2, yb + 36, 'α = 135.9513743°', 9.5, c103.white))
  g.push(tomCHalo(x0 + wa + (w - wa) / 2, yb + 20, 'cutting stroke', 12, c103.white, 'middle', '700'))
  g.push(tomCHalo(x0 + wa + (w - wa) / 2, yb + 36, '360° − α — the long arc', 9.5, c103.white))
  // crank cycle arrows
  g.push(tomCArrow(x0 - 20, yb + 22, x0 - 4, yb + 22, c103.ink, 2))
  g.push(tomCTxt(x0 - 44, yb + 26, 'in', 9.5, c103.mid, 'end'))
  g.push(tomCArrow(x1 + 4, yb + 22, x1 + 20, yb + 22, c103.ink, 2))
  g.push(tomCTxt(x1 + 26, yb + 26, '360°', 9.5, c103.mid, 'start'))
  // timing derivation pills
  g.push(tomCPill(220, 62, 'sin(90° − α/2) = CB/AC = 0.375', 11))
  g.push(tomCPill(500, 62, '90° − α/2 = 22.0243128°', 11))
  g.push(tomCPill(350, 226, 'time ratio (360° − α)/α = 1.6480056', 12))
  g.push(tomCRect(120, 258, 470, 34, c103.panel, c103.ink, 1.3, 6))
  g.push(tomCTxt(350, 280, 'the shaper\u2019s ram: 1.6480056 cutting-hours per return-hour — the quirk is pure geometry', 11, c103.tealInk, 'middle', '700'))
  g.push(tomCTxt(350, 312, 'the crank never speeds up: the return wins its time by owning the shorter arc, not by spinning faster', 10.5, c103.mid))
  return tomCSvg(700, 330, 'The timing strip: return sector 135.9513743 degrees against cutting sector, time ratio 1.6480056 at uniform crank speed', g)
}

// solution figures (exercise decks)
const tomCS1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'SOL. FIGURE — THE TWO ROADS AT 90°: EXACT BAR AGAINST APPROXIMATION BAR, TO SCALE', 11, c103.ink))
  const yb = 252, sc = 2.35
  const hE = 56.3508327 * sc, hA = 56.25 * sc
  g.push(tomCLine(70, yb, 500, yb, c103.ink, 2))
  g.push(tomCRect(150, yb - hE, 92, hE, c103.teal, c103.ink, 1.6, 3))
  g.push(tomCRect(320, yb - hA, 92, hA, c103.amber, c103.ink, 1.6, 3))
  g.push(tomCHalo(196, yb - hE - 12, 'exact', 11, c103.teal, 'middle', '700'))
  g.push(tomCHalo(196, yb - hE - 28, '56.3508327 mm', 11, c103.teal, 'middle', '700'))
  g.push(tomCHalo(366, yb - hA - 12, 'approx', 11, c103.amber, 'middle', '700'))
  g.push(tomCHalo(366, yb - hA - 28, '56.25 mm', 11, c103.amber, 'middle', '700'))
  g.push(tomCTxt(196, yb + 16, 'exact law', 9.5, c103.mid), tomCTxt(366, yb + 16, 'two-term', 9.5, c103.mid))
  g.push(tomCTxt(196, yb + 30, 'one square root', 9, c103.mid), tomCTxt(366, yb + 30, 'binomial, 2 terms', 9, c103.mid))
  // magnified delta inset
  g.push(tomCRect(530, 108, 140, 92, c103.white, c103.sep, 1.4, 6))
  g.push(tomCTxt(600, 128, 'the gap, magnified', 9.5, c103.mid))
  g.push(tomCLine(548, 148, 652, 148, c103.teal, 2.4))
  g.push(tomCLine(548, 172, 652, 172, c103.amber, 2.4, '6 4'))
  g.push(tomCArrow(600, 150, 600, 170, c103.red, 1.8))
  g.push(tomCArrow(600, 170, 600, 150, c103.red, 1.8))
  g.push(tomCTxt(600, 192, 'Δ = 0.1008327 mm', 9.5, c103.red, 'middle', '700'))
  g.push(tomCPill(350, 44, 'delta = 0.1008327% of the 100 mm stroke (0.18% of the read)', 10.5))
  g.push(tomCTxt(285, 306, 'bars drawn to one scale — the two roads hug; the inset is the honesty', 9.5, c103.mid))
  return tomCSvg(700, 322, 'Solution deck: two bars at 90 degrees, exact 56.3508327 against approximation 56.25, with the delta of 0.1008327 millimetres magnified in an inset', g)
}
const tomCS2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'SOL. FIGURE — THE SHAPER\u2019S STROKE GEOMETRY: 2·AP·(CB/AC) = 450 mm EXACT', 11, c103.ink))
  const A = { x: 120, y: 158 }
  const s = 0.42
  const C = { x: A.x + 240 * s, y: A.y }
  const rc = 90 * s
  const th = Math.asin(90 / 240)
  const tl = Math.sqrt(240 * 240 - 90 * 90) * s
  const B1 = { x: A.x + tl * Math.cos(th), y: A.y - tl * Math.sin(th) }
  const B2 = { x: A.x + tl * Math.cos(th), y: A.y + tl * Math.sin(th) }
  const L = 600 * s
  const P1 = { x: A.x + L * Math.cos(th), y: A.y - L * Math.sin(th) }
  const P2 = { x: A.x + L * Math.cos(th), y: A.y + L * Math.sin(th) }
  g.push(tomCLine(A.x, A.y, C.x, C.y, c103.mid, 1.5, '6 4'))
  g.push(tomCCirc(C.x, C.y, rc, 'none', c103.sep, 1.2, '3 3'))
  g.push(tomCPoly([[A.x, A.y], [P1.x, P1.y]], c103.teal, 2.4))
  g.push(tomCPoly([[A.x, A.y], [P2.x, P2.y]], c103.teal, 2.4))
  g.push(tomCPoly([[C.x, C.y], [B1.x, B1.y]], c103.red, 2.2))
  g.push(tomCPoly([[C.x, C.y], [B2.x, B2.y]], c103.red, 2.2))
  g.push(tomCDot(A.x, A.y, c103.ink, 4), tomCDot(C.x, C.y, c103.ink, 4))
  g.push(tomCDot(B1.x, B1.y, c103.red, 3.5), tomCDot(B2.x, B2.y, c103.red, 3.5))
  g.push(tomCDot(P1.x, P1.y, c103.amber, 4), tomCDot(P2.x, P2.y, c103.amber, 4))
  g.push(tomCHalo(A.x - 8, A.y - 10, 'A', 10.5, c103.ink, 'end'))
  g.push(tomCHalo(C.x + 6, C.y + 18, 'C', 10.5, c103.ink, 'start'))
  g.push(tomCHalo(P1.x + 12, P1.y - 6, 'P1', 10, c103.amber, 'start'))
  g.push(tomCHalo(P2.x + 12, P2.y + 16, 'P2', 10, c103.amber, 'start'))
  g.push(tomCArrow(P1.x + 52, P1.y, P2.x + 52, P2.y, c103.green, 2))
  g.push(tomCArrow(P2.x + 52, P2.y, P1.x + 52, P1.y, c103.green, 2))
  g.push(tomCHalo(P1.x + 52, (P1.y + P2.y) / 2 - 10, 'stroke', 10, c103.green))
  g.push(tomCHalo(P1.x + 52, (P1.y + P2.y) / 2 + 6, '450 mm EXACT', 10, c103.green))
  g.push(tomCPill(560, 74, 'AC = 240 mm', 10), tomCPill(560, 106, 'CB = 90 mm', 10), tomCPill(560, 138, 'AP = 600 mm', 10))
  g.push(tomCPill(350, 44, 'stroke = 2 · AP · (CB/AC) = 2 × 600 × 0.375 = 450 mm EXACT', 10.5))
  g.push(tomCTxt(350, 292, 'the lever\u2019s two extreme stations throw the ram from P1 to P2 — the stroke is the register\u2019s geometry, computed in the Sol. steps', 9.5, c103.mid))
  return tomCSvg(700, 306, 'Solution deck: shaper stroke geometry with lever extremes P1 and P2, stroke 450 millimetres exact from the register AC 240, CB 90, AP 600', g)
}

// ------------------------------------------------------------------
// lesson export (1.3)
// ------------------------------------------------------------------
export const lessonTom103: Lesson = {
  id: 'tom-slider-crank-inversions',
  number: '1.3',
  title: 'The Slider-Crank and Its Inversions',
  concepts: ['single slider-crank chain', 'piston displacement law', 'rod obliquity', 'stroke identity', 'inversions of a chain', 'Gnome rotary engine', 'oscillating cylinder engine', 'quick-return mechanism', 'time ratio'],
  objectives: [
    'Earn the exact piston displacement law from the carried engine register and read the seven-station ledger at engine precision.',
    'Price the two-term approximation honestly against the exact law at the half-stroke station and state the delta as a fraction of stroke.',
    'Ground the single slider-crank chain four ways, name the machine each inversion becomes, and verify the DOF-invariance law.',
    'Run the quick-return timing engine on the shaper register: extreme-position geometry, return angle alpha, time ratio, and stroke.',
  ],
  prerequisites: ['tom-kinematic-pairs-and-chains'],
  sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'One Sliding Pair Joins the Family' },
    { kind: 'para', text: 'Lesson 1.1 handed you the vocabulary — link, kinematic pair, chain, mechanism, inversion — and lesson 1.2 rode the pure four-bar, four turning pairs turning about their pins. This lesson cashes the vocabulary in on the four-bar\u2019s sliding cousin: take one turning pair of the chain and REPLACE it with a sliding pair. The census is still four links and four lower pairs, but now three are turning pairs and ONE is a sliding pair — and that single exchange is the most consequential trade in machine design, because it is the trade that turns rotation into reciprocation. The chain carries a crank that can whirl all the way around, a link that connects the crank to a block, and the block sliding along straight guides. Ground the frame link and the chain becomes a MECHANISM with one degree of freedom: the Kutzbach count $n = 3(l-1) - 2j_1 - h$ with $l = 4$, $j_1 = 4$, $h = 0$ reads $3 \\times 3 - 8 = 1$ — one input motion (the crank) drives everything. This single slider-crank chain is the skeleton of every engine, every compressor, every shaper ram, every pump that ever turned a shaft into a stroke.' },
    { kind: 'callout', tone: 'definition', title: 'The single slider-crank chain', text: 'A four-link kinematic chain with three turning pairs and one sliding pair, all lower pairs. Links in the engine reading: the FRAME (carries the crank axis and the straight guides), the CRANK (the fully rotating link), the CONNECTING ROD (the coupling link), and the SLIDER — the cross-head or piston — which reciprocates along the line of stroke. Kutzbach on $(l=4,\\; j_1=4,\\; h=0)$ gives $n = 1$: one degree of freedom, one driver, the crank.' },
    { kind: 'para', text: 'The engine reading is the one every mechanical engineer carries in their bones, and this lesson\u2019s carried register makes it concrete: a crank of radius $r = 50$ mm turning about the fixed axis in the frame, a connecting rod of length $l = 200$ mm, and a cross-head sliding along the line of stroke through straight guides in the frame. The ratio of the two moving dimensions is the register\u2019s shape parameter, the obliquity ratio $\\lambda = r/l = 50/200 = 0.25$ — a rod five times the crank radius, a long-rod engine, the honest first case before any short-rod exotic. The crank axis sits ON the line of stroke (the centric, standard arrangement), the crank rotates at uniform speed, and the cross-head runs between two stations: the inner dead centre, where crank and rod lie stretched out along the stroke line with the piston nearest the crank axis, and the outer dead centre, where the crank has swung half a turn and the piston sits at the far end of its travel. Everything this lesson computes — the displacement ledger, the two-roads verdict, the quick-return timing — hangs off this register and only this register.' },
    { kind: 'para', text: 'Why this chain earns a full lesson of its own, in a chapter about mechanisms and inversion? Two reasons, and they organize everything below. First, the slider-crank is the kinematic money machine: it converts continuous rotation to reciprocation and back, which makes it the engine AND the pump AND the shaper — the three jobs that built the machine age. Second, it is the cleanest possible stage for the chapter\u2019s deepest idea, INVERSION: a four-link chain has four links, and any one of them can be the grounded one, so the same chain harbors four different machines. Fix the frame — the engine itself. Fix the crank — a rotary aero engine that whirled its cylinders through the sky. Fix the connecting rod — an engine whose CYLINDER does the swinging. Fix the slider — a pump whose arm pendulums. The census $n = 1$ survives every grounding, and the two sections below walk all four grounds, then turn to the chain\u2019s most commercially successful party trick: the quick-return timing that shapers exploit to cut on the slow arc and hurry home on the fast one.' },
    { kind: 'terms', items: [
      { term: 'crank', def: 'The link that rotates completely about its fixed axis; the input link of the engine reading. Carried register: $r = 50$ mm.' },
      { term: 'connecting rod', def: 'The coupling link between crank pin and cross-head pin; it translates and swings. Carried register: $l = 200$ mm, giving $\\lambda = 0.25$.' },
      { term: 'cross-head (slider)', def: 'The fourth link, constrained to reciprocate along the line of stroke in the frame\u2019s guides; the sliding pair lives between cross-head and frame.' },
      { term: 'line of stroke', def: 'The straight line along which the cross-head slides; in the standard centric engine it passes through the crank axis.' },
      { term: 'dead centres', def: 'The two stations where crank and rod lie collinear: the inner dead centre (piston nearest the crank axis) and the outer dead centre; the crank passes through both, the piston pauses at both.' },
      { term: 'obliquity ratio λ', def: 'The register\u2019s shape parameter $\\lambda = r/l$; carried value $50/200 = 0.25$. It prices every rod effect in the displacement ledger.' },
    ] },
    { kind: 'figure', caption: 'Figure F1 — The engine reading of the carried register at θ = 60°: frame, crank r = 50 mm, rod l = 200 mm, cross-head (the sliding pair), stroke 2r = 100 mm EXACT', svg: tomCF1() },
    { kind: 'para', text: 'Walk Figure F1 with the badges. Link 1, the frame, is the grounded hatched link: it carries the crank axis and, further out, the two guide lines that make the sliding pair. Link 2, the crank, is the short arm from the axis to the crank pin — drawn at 60° off the line of stroke. Link 3, the connecting rod, runs from the crank pin to the cross-head pin, visibly slanted — that slant is the OBLIQUITY this lesson\u2019s whole ledger is about. Link 4, the cross-head, is the rectangle riding the guides: the sliding pair is the contact between cross-head and frame guides, the one non-pinning pair in the census. The dimension arrow reads the piston\u2019s displacement from the inner dead centre at this station: $x(60°) = 29.7437581$ mm, engine truth. And the stroke arrow beneath spans the full travel, $2r = 100$ mm EXACT — a number the piston hits without the rod ever getting a vote, because at both dead centres the rod lies flat along the stroke line and contributes nothing but its length.' },
    { kind: 'heading', text: 'The Piston Law, Earned Geometrically' },
    { kind: 'derivation', title: 'The exact displacement law from the extreme-position triangle', statement: 'Displacement of the cross-head from the inner dead centre at crank angle $\\theta$: $x(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)$, with $\\lambda = r/l$. Carried register: $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$.', steps: [
      { label: 'Place the origin at the crank axis', formula: 's(\\theta) = r\\cos\\theta + l\\cos\\varphi', explanation: 'The cross-head pin\u2019s distance from the crank axis is the crank term\u2019s projection plus the rod\u2019s projection; at $\\theta = 0$ the pin rests at $r + l$, the inner dead centre station.' },
      { label: 'Carry the rod angle φ with the right triangle', formula: '\\sin\\varphi = \\lambda\\sin\\theta,\\qquad \\cos\\varphi = \\sqrt{1-\\lambda^2\\sin^2\\theta}', explanation: 'The rod\u2019s perpendicular drop onto the stroke line must equal the crank pin\u2019s rise $r\\sin\\theta$; dividing by $l$ gives $\\sin\\varphi = \\lambda\\sin\\theta$, and the projection follows from the Pythagorean identity.' },
      { label: 'Subtract the reach from the inner dead centre', formula: 'x(\\theta) = (r+l) - s(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)', explanation: 'Two separable pieces: the crank term $r(1-\\cos\\theta)$ is what an infinitely long rod would deliver, and the rod term is the obliquity price the finite rod pays whenever the crank lifts the pin off the line.' },
      { label: 'Check the dead centres', formula: 'x(0°) = 0,\\qquad x(180°) = 2r', explanation: 'At both extremes $\\sin\\theta = 0$ kills the square root ($\\varphi = 0$, rod flat), leaving the crank term alone: the stroke identity $x(180°) - x(0°) = 2r = 100$ mm holds EXACT on the carried register — the rod never touches the stroke length.' },
    ], result: '$x(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)$ — exact at every station; the carried register reads $x(90°) = 56.3508327$ mm at the half-stroke station.' },
    { kind: 'para', text: 'Read the law as a story of two projections, because that is what it is. The cross-head pin sits where the crank\u2019s horizontal reach $r\\cos\\theta$ meets the rod\u2019s horizontal reach $l\\cos\\varphi$ — one line, two links, both projecting onto the stroke line. The crank term $r(1-\\cos\\theta)$ measures how much of the piston\u2019s travel the crank alone accounts for; it is the pure cosine swing, smooth and symmetric, the displacement a piston would enjoy if its rod were infinitely long and never slanted at all. The rod term $l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ is the OBLIQUITY PRICE: the finite rod stands at angle $\\varphi$ to the stroke line, its projection falls short of its length by exactly $l(1-\\cos\\varphi)$, and the square root is $\\cos\\varphi$ wearing its Pythagorean clothes. The two terms never talk to each other — additivity is the law\u2019s small miracle, earned by measuring from the dead centre where both projections start honest.' },
    { kind: 'figure', caption: 'Figure F2 — The piston law earned: the crank term (what an infinite rod gives) plus the rod term (the obliquity price), with sin φ = λ sin θ and the steepest rod asin(0.25) = 14.4775122°', svg: tomCF2() },
    { kind: 'para', text: 'The rod angle deserves its own paragraph, because it is the physical actor behind the square root. The geometry hands the rod\u2019s inclination as $\\sin\\varphi = \\lambda\\sin\\theta$: zero at the dead centres where the rod lies flat, growing as the crank climbs, peaking when $\\theta = 90°$ and the crank pin stands at the top of its circle. On the carried register the peak reads $\\varphi_{max} = \\arcsin(0.25) = 14.4775122°$ — the rod never stands steeper than that, a fact worth keeping in the eye\u2019s backend when you look at an engine: long rods barely nod, short rods (large $\\lambda$) swing hard. Everything the rod does to the ledger flows through this angle: the obliquity price $l(1-\\cos\\varphi)$ grows with $\\varphi$, so the rod term is biggest near mid-stroke and dies at the ends. The parameter $\\lambda$ is the whole personality of the machine — the same formula serves every slider-crank ever built, and $\\lambda$ decides how much the rod gets to meddle.' },
    { kind: 'para', text: 'Now run the ledger across the half revolution, at the seven stations the engine pins. The table below quotes the exact law\u2019s verdicts at engine precision — $x(30°) = 8.2673814$ mm, $x(45°) = 17.7944641$ mm, $x(60°) = 29.7437581$ mm, $x(90°) = 56.3508327$ mm, $x(120°) = 79.7437581$ mm, with the dead centres $x(0°) = 0$ and $x(180°) = 100$ mm EXACT. Two shapes live in these numbers. The crank term\u2019s cosine opens the stroke gently and closes it gently — the ledger starts slow, rushes through mid-stroke, and slows again, which is why the piston dwells near its dead centres and why the $\\cos 2\\theta$ harmonic will soon surface in the approximation. And the twin stations $60°$ and $120°$ bracket the half-stroke station like bookends: the rod term, which depends only on $\\sin^2\\theta$, is IDENTICAL at the pair — the square of the sine cannot tell those two stations apart — so every asymmetry between them belongs to the crank term\u2019s cosine alone. The ledger\u2019s shape, in one sentence: a cosine swing with a rod-shaped bulge riding on top, biggest where the sine is biggest.' },
    { kind: 'table', caption: 'Table T1 — The carried engine\u2019s piston ledger: exact displacement from the inner dead centre at the seven pinned stations (r = 50 mm, l = 200 mm, λ = 0.25)', head: ['θ from IDC', 'x(θ) exact (mm)', 'the station'], rows: [
      ['0°', '0', 'inner dead centre — crank and rod lie collinear; the piston pauses'],
      ['30°', '8.2673814', 'early climb — the cosine opens the stroke gently'],
      ['45°', '17.7944641', 'the quarter-turnish station — obliquity waking up'],
      ['60°', '29.7437581', 'the F1 station — rod slanting, price being paid'],
      ['90°', '56.3508327', 'half-stroke station — the rod at its steepest, asin(0.25) = 14.4775122°'],
      ['120°', '79.7437581', 'the twin of 60° — the rod term repeats it, the cosine carries the difference'],
      ['180°', '100', 'outer dead centre — stroke identity 2r = 100 mm EXACT'],
    ] },
    { kind: 'para', text: 'One structural sentence about the ledger before the approximation arrives: the stroke identity is not an accident of the numbers, it is the law collapsing honestly. Put $\\theta = 180°$ into the formula: $\\cos 180° = -1$ drives the crank term to $2r$, and $\\sin 180° = 0$ kills the square root\u2019s argument, leaving $l(1-1) = 0$ for the rod term. The rod gets no vote at the dead centres because at both of them the rod lies ALONG the stroke line — a pure geometric fact, exact for every $\\lambda$ ever machined. That is why the ledger\u2019s endpoints are trustworthy anchors ($0$ and $100$ mm EXACT) while the middle stations carry the rod\u2019s negotiated price. The half-stroke station $x(90°) = 56.3508327$ mm is the deepest station the rod ever shapes, and it is exactly where the next section parks the two roads and reads the difference aloud.' },
    { kind: 'heading', text: 'Two Roads at the Half-Stroke Station' },
    { kind: 'para', text: 'The exact law carries a square root, and engineering history has always wanted it gone — analysis, harmonics, and hand computation all prefer polynomials. Expand the square root to two terms (a binomial expansion in the small quantity $\\lambda^2\\sin^2\\theta$) and the rod term sheds its radical: what survives is the famous two-term approximation $x \\approx r(1-\\cos\\theta) + \\tfrac{r\\lambda}{4}(1-\\cos 2\\theta)$. The structure is worth admiring before any number is quoted: the first term is the crank\u2019s cosine exactly as before; the second is a DOUBLE-ANGLE ripple at twice the crank frequency, scaled by $r\\lambda/4$ — the rod\u2019s meddling compressed into one harmonic. This is the formula that fills a thousand analytical pages, because polynomials integrate, differentiate, and Fourier-transform where square roots sulk.' },
    { kind: 'para', text: 'Now price it honestly, at the station where the rod meddles hardest. At $\\theta = 90°$ the exact law reads $x(90°) = 56.3508327$ mm — engine truth, the square root evaluated at full precision. The two-term approximation at the same station reads $56.25$ mm. The delta is $0.1008327$ mm — which is $0.1008327\\%$ of the 100 mm stroke, or $0.18\\%$ of the exact read. Let the smallness and the honesty both register: a tenth-of-a-percent error, engineered into the ledger by ONE deliberate truncation, and quoted here to the last engine digit rather than waved away. The two-roads discipline of this book does not ask which road is better; it asks what each road costs, and it writes the price down. The approximation\u2019s price at mid-stroke is a tenth of a millimetre; the exact law\u2019s price is one square root per station. Every engineer in this subject pays one of those two prices, every time — the craft is KNOWING which one you paid.' },
    { kind: 'callout', tone: 'insight', title: 'The two-roads ledger at 90°', text: 'Exact law: $x(90°) = 56.3508327$ mm. Two-term approximation: $56.25$ mm. Delta: $0.1008327$ mm $= 0.1008327\\%$ of the stroke $= 0.18\\%$ of the read. The approximation is not wrong — it is PRICED, and the ledger quotes its price at the station where the rod meddles hardest. Quote the road with the number, always.' },
    { kind: 'para', text: 'When is the two-term road safe, and when must the exact law be summoned? The honest answer rides on where the analysis looks. Near the dead centres the rod term is small and the approximation\u2019s harmonic reproduces the ledger\u2019s shape almost perfectly — velocity and acceleration work, valve-timing talk, and any argument about SHAPE rather than exact position live comfortably on the two-term road. Harmonic analysis loves it: the double-angle term is literally the first Fourier correction of the piston\u2019s motion, and for many arguments it is the only correction anyone names. But the moment a number must be certified — a clearance checked, a clearance volume claimed, a position quoted in a ledger — the exact law is the arbiter, because the approximation\u2019s delta, while tiny at mid-stroke, is a SYSTEMATIC shape error: it is the price of a truncated square root, not random noise. Figure F3 draws both roads to scale over the whole half revolution; watch the curves hug each other and then look hard at the 90° flag where the engine pinned the gap.' },
    { kind: 'figure', caption: 'Figure F3 — The half-stroke ledger to scale, 0–180°: exact law (teal) against the two-term approximation (amber, dashed), the 90° two-roads flag showing 56.3508327 vs 56.25 and the delta 0.1008327 mm', svg: tomCF3() },
    { kind: 'para', text: 'The delta itself is the teaching object here, so give it one more turn. $0.1008327$ mm on a $100$ mm stroke — a tenth of a percent — sounds like nothing until you ask what kind of NOTHING it is. It is not measurement noise; the exact law\u2019s arithmetic is exact. It is not random; the same truncation produces the same miss at the same station every time. It is a STRUCTURAL signature of the road chosen: the approximation under-reads the exact law here by a fixed geometric amount, because two terms of a binomial series cannot perfectly stand in for the radical they replaced. The 90° station is where the rod term peaks ($\\varphi = 14.4775122°$), so it is where the truncation\u2019s miss peaks too — the approximation\u2019s worst hour is the rod\u2019s best hour. That correlation — error peaks where the physics peaks — is the pattern every honest approximation carries, in this subject and far beyond it.' },
    { kind: 'heading', text: 'Four Grounds, One Chain: the Inversions' },
    { kind: 'para', text: 'Inversion is the chapter\u2019s deepest idea, and this chain is where it pays out most richly. The principle from lesson 1.1: a KINEMATIC CHAIN is an inventory of links and pairs with no link grounded; fix any ONE of its four links to the earth and the chain condenses into a MECHANISM — and which link you fix changes which motions the machine can do. For the pure four-bar of lesson 1.2 the four grounds gave the Grashof family; for the slider-crank the four grounds give four machines so different that textbooks file them in different chapters — yet every one keeps the same census: four links, three turning pairs, one sliding pair, and the Kutzbach count $n = 3(4-1) - 2 \\times 4 = 1$. Fix the frame and you have the engine. Fix the crank and you have a whirling cylinder block. Fix the connecting rod and the cylinder swings. Fix the slider and a beam pendulums. Four grounds, one chain, four machines — and not one of them needed a fifth link or a fifth pair.' },
    { kind: 'para', text: 'Fix link 1, the FRAME, and the chain is the engine reading this lesson opened with: crank whirling on its fixed axis, connecting rod coupling, cross-head sliding in the frame\u2019s guides, the displacement ledger above governing the motion. This is the first inversion, the standard reading, and the one the carried register lives on. Nothing new to compute — but something new to SEE: the frame\u2019s job is only to carry the crank axis and the straight guides, and any link that does that job can serve as the ground. Watch the other three grounds do exactly that, each promoting a formerly moving link to the earth and demoting the old earth to a moving part.' },
    { kind: 'para', text: 'Fix link 2, the CRANK, and the machinery turns inside out: the crankshaft stands still, and the former frame link — the crankcase with its bank of cylinders — becomes the rotating link, carrying the propeller with it, while the pistons reciprocate in cylinders that are themselves whirling and the connecting rods turn on the now-fixed crank pins. This is the Gnome rotary aero engine arrangement, and it flew: the rotary engines of the First World War era spun their whole cylinder blocks through the sky at engine speed. The inversion is kinematically perfect — one degree of freedom, the census untouched — and its death was practical, not kinematic: lubrication and fuel had to be managed on a whirling crankcase, the spinning mass gave the aircraft a gyroscopic temperament, and the arrangement set a power ceiling the growing aircraft could not live with. The lesson the inversion teaches survives every one of those obituaries: WHICH link is grounded is a design choice, and the choice reshapes the machine.' },
    { kind: 'callout', tone: 'historical', title: 'The Gnome rotary, honestly', text: 'The fix-the-crank inversion was a real engine, not a thought experiment: rotary aero engines of the First World War era whirled their cylinders about a stationary crankshaft, propeller bolted to the rotating crankcase. The kinematics — our chain, $n = 1$, one ground swapped — never failed; the fuel and oil economy, the gyroscopic handling, and the power ceiling did. Inversions are free in the census and costly in the practice — the examiner asks only for the free part.' },
    { kind: 'para', text: 'Fix link 3, the CONNECTING ROD, and the rod joins the earth: the crank now turns about a fixed axis carried on the grounded link, the piston rod pins straight to the crank pin — no separate rod, no crosshead — and the CYLINDER itself becomes the swinging member, oscillating about its fixed trunnion while the piston slides within it. This is the oscillating cylinder engine: the cylinder nods to follow the crank as it turns, and every cycle of the nod is the rod\u2019s old obliquity made physical. The sliding pair survives intact — piston in cylinder — but the two links it joins have swapped roles: the cylinder moved from the ground to the mechanism, and the rod moved from the mechanism to the ground. Figure F4\u2019s third panel draws the arrangement: grounded rod, turning crank, nodding cylinder.' },
    { kind: 'para', text: 'Fix link 4, the SLIDER, and the strangest ground of all takes over: the cross-head becomes a fixed straight guide, the connecting rod becomes a pendulum arm swinging about its pin at the fixed slider, and the former frame link reciprocates along that guide — piston and cylinder have swapped jobs — while the short crank link joins the reciprocating link to the swinging arm. This is the pendulum pump / bull engine arrangement: a beam that pendulums about a fixed pin, driving a reciprocating rod through a short link. The name says the physics: PENDULUM — the swinging arm obeys the same pause-at-the-extremes rhythm the piston did, roles reversed. Four grounds are now walked, and the verdict below is the one the examiner wants written under all of them.' },
    { kind: 'figure', caption: 'Figure F4 — The inversion census in four panels: fix frame (the engine), fix crank (Gnome rotary), fix rod (oscillating cylinder), fix slider (pendulum pump) — every ground keeps n = 1', svg: tomCF4() },
    { kind: 'callout', tone: 'theorem', title: 'The DOF-invariance law', text: 'Fixing a different link of the single slider-crank chain changes the MECHANISM, never the COUNT. Kutzbach\u2019s census $n = 3(l-1) - 2j_1 - h$ reads the chain\u2019s links and pairs, and a grounding moves neither: all four inversions hold $n = 3(4-1) - 2 \\times 4 = 1$ (engine pin). One input, whatever the ground: the crank, the cylinder block, the nodding cylinder, or the pendulum arm — each is the single driver its mechanism needs.' },
    { kind: 'terms', items: [
      { term: 'inversion', def: 'The act of grounding one link of a kinematic chain; different grounds condense the same chain into different mechanisms with identical pair censuses.' },
      { term: 'ground (frame link)', def: 'The link fixed to the reference frame; in the four inversions of this seat it is, in turn, the frame, the crank, the connecting rod, and the slider.' },
      { term: 'oscillating cylinder engine', def: 'The fix-the-rod inversion: cylinder oscillating about a fixed trunnion, piston rod pinned straight to the crank pin, no separate connecting rod.' },
      { term: 'pendulum pump (bull engine)', def: 'The fix-the-slider inversion: the connecting rod swings as a pendulum arm about the pin at the fixed slider while the former frame link reciprocates in the guide.' },
      { term: 'Gnome rotary engine', def: 'The fix-the-crank inversion made real: stationary crankshaft, whirling cylinder block, propeller on the rotating crankcase — kinematically clean, practically doomed.' },
      { term: 'DOF invariance', def: 'The law that every inversion of the same chain keeps the same Kutzbach count; here $n = 1$ at all four grounds (engine-pinned census).' },
    ] },
    { kind: 'heading', text: 'The Quick-Return Timing Engine' },
    { kind: 'para', text: 'Now the chain\u2019s most commercially successful trick. A metal-cutting shaper wants its ram to cut slowly — the tool\u2019s working stroke — and hurry home empty, because the return buys no metal. The single slider-crank chain delivers that asymmetry the moment you re-provision its roles: let a crank CB turn about a fixed centre C, let its pin B ride in the SLOT of a slotted lever AP pivoted about a second fixed centre A, and let the lever\u2019s far end drive the ram along the stroke line. The census is untouched — three turning pairs (the crank\u2019s axis on the frame, the pin joining crank to sliding block, and the lever\u2019s pivot on the frame) plus the sliding pair between block and slot — and the register is ours: $AC = 240$ mm between the fixed centres, $CB = 90$ mm of crank radius, $AP = 600$ mm of lever. Because the pin slides in the slot, the lever\u2019s swing is governed by DISTANCE from A to the pin — and that distance varies around the crank circle, least on the A-side, most on the far side. That innocent variation is the whole quick-return engine.' },
    { kind: 'figure', caption: 'Figure F5 — The quick-return geometry at the extreme stations on our register: the lever tangent to the crank circle at B1 and B2, sin(90° − α/2) = CB/AC = 0.375, α = 135.9513743°, stroke 2·AP·(CB/AC) = 450 mm EXACT', svg: tomCF5() },
    { kind: 'para', text: 'The timing hangs on ONE right triangle, drawn at the two extreme stations. When the lever stands at the end of its swing, the pin sits at the point where the lever is TANGENT to the crank circle — the pin\u2019s velocity, perpendicular to the crank radius, runs parallel to the lever there, so the lever\u2019s swing momentarily stops and reverses: that is what an extreme position IS for a slotted lever. The triangle A-B-C at that station is right-angled at B, with hypotenuse AC and opposite side CB, so $\\sin(\\angle BAC) = CB/AC$. The engine\u2019s own form of the statement, with $\\angle BAC = 90° - \\alpha/2$ and $\\alpha$ the crank angle swept during the return: $\\sin(90° - \\alpha/2) = CB/AC = 90/240 = 0.375$. Hence $90° - \\alpha/2 = 22.0243128°$, and the return angle reads $\\alpha = 135.9513743°$. One triangle, three pinned numbers — the tangency condition converts a drawing into a timing table.' },
    { kind: 'para', text: 'The crank spins at uniform speed, so the ANGLES ARE THE TIMES — that is the entire timing engine, and it deserves the sentence repeated: no gear changes, no speeder, no cam; the crank never speeds up, and the ram\u2019s asymmetry is pure geometry. The return stroke happens while the crank sweeps the A-side sector $\\alpha = 135.9513743°$ — the sector where the pin rides nearest the lever pivot and the lever swings fastest per degree of crank — and the cutting stroke takes the long way, $360° - \\alpha$. The time ratio is therefore $(360° - \\alpha)/\\alpha = 1.6480056$: the ram gets 1.6480056 cutting-hours per return-hour, forever, from a crank that never changes speed. Figure F6 lays the two sectors along the crank cycle bar and lets the widths — which ARE the durations — make the argument the eye can audit.' },
    { kind: 'figure', caption: 'Figure F6 — The timing engine strip: the return sector α = 135.9513743° against the cutting sector 360° − α, widths proportional to durations, time ratio (360° − α)/α = 1.6480056', svg: tomCF6() },
    { kind: 'para', text: 'The stroke closes the register. At the two extreme stations the lever\u2019s far end stands at its two extreme throws, and the ram\u2019s travel between them reads $2 \\cdot AP \\cdot (CB/AC)$ — twice the lever\u2019s throw, priced by the same tangent triangle that timed the machine: $2 \\times 600 \\times 0.375 = 450$ mm EXACT. Notice the division of labor: the RATIO $(360° - \\alpha)/\\alpha = 1.6480056$ depends only on the shape of the tangent triangle ($CB/AC$), while the STROKE scales with the lever\u2019s absolute length $AP$ — the designer tunes them independently, and both tune from the same drawing. And the family has a cousin worth naming: the Whitworth quick-return arrangement runs the same timing engine on a different ground — crank grounded, slotted bar swinging on its own fixed pivot — with the ram\u2019s stroke read as $2 \\cdot PD$ and the time ratio quoted in the $\\alpha/\\beta$ form. Same grammar, different register: the examiner may set either, and the craft of reading the ground first settles both.' },
    { kind: 'heading', text: 'The Examiner\u2019s Map' },
    { kind: 'para', text: 'The exam archetypes of this seat are four, and every one rides the carried register. FIRST, the displacement ledger: from $r$, $l$, $\\lambda$ alone, read $x(\\theta)$ at any station from the exact law and place it against the seven pinned stations — the ledger is the chain\u2019s fingerprint. SECOND, the two-roads verdict: quote $x(90°) = 56.3508327$ mm exact against $56.25$ mm approximated and name the price, $0.1008327$ mm $= 0.1008327\\%$ of stroke — the answer that states its road outscoring the one that does not. THIRD, the inversion naming: given a fixed link, name the machine (engine, Gnome rotary, oscillating cylinder, pendulum pump) and verify the count $n = 1$ — the DOF-invariance law turns a memory question into a ten-second Kutzbach check. FOURTH, the timing engine: from $AC$, $CB$, $AP$ to the tangency triangle, $\\sin(90° - \\alpha/2) = CB/AC$, $\\alpha = 135.9513743°$, ratio $(360° - \\alpha)/\\alpha = 1.6480056$, stroke $2 \\cdot AP \\cdot (CB/AC) = 450$ mm EXACT.' },
    { kind: 'callout', tone: 'exam', title: 'GATE 2026 ME — Section 2', text: 'Slider-crank inversions and quick-return mechanisms are named Section 2 territory (Mechanisms). The scoring discipline this seat trains: verify $n = 1$ by Kutzbach before any motion claim; derive the displacement from the exact law $x(\\theta) = r(1-\\cos\\theta) + l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ and state which road every quoted number rode; build the quick-return angle from the tangency triangle $\\sin(90° - \\alpha/2) = CB/AC$, never from memory; and read the time ratio as $(360° - \\alpha)/\\alpha$ with the stroke $2 \\cdot AP \\cdot (CB/AC)$ kept separate from it. Inversion questions reward the census; timing questions reward the triangle.' },
    { kind: 'para', text: 'What the seat added to the chapter\u2019s spine is worth stating in one breath. Lesson 1.1 built the vocabulary — links, pairs, chains, inversion — and this lesson cashed every token: the chain with one sliding pair, the mechanism born by grounding, the four machines hidden in four grounds, the census that no ground can change. Lesson 1.2\u2019s discipline — count first, then classify — echoed through the DOF-invariance law and then grew teeth in the timing engine: the same tangency-triangle honesty that 1.2 spent on transmission angles here spends itself on crank angles, and the two-roads habit this chapter has run since its first ledger now reads an approximation\u2019s price aloud at the exact station where it peaks. The chapter\u2019s final seat turns from geometry to time\u2019s other ledger — wear and reliability, the pairs this lesson slid and pinned failing on schedule — and the slider-crank\u2019s sliding pair will be there, wearing, as the engine\u2019s most honest tribometer.' },
    { kind: 'example', title: 'Worked example — E1: the two-roads ledger and the shaper timing, end to end', steps: [
      'The registers: engine $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$; shaper $AC = 240$ mm, $CB = 90$ mm, $AP = 600$ mm. Nothing else enters.',
      'Exact law at the half-stroke station: $x(90°) = r(1-\\cos 90°) + l(1-\\sqrt{1-\\lambda^2\\sin^2 90°}) = 50 + 200(1-\\sqrt{1-0.0625})$ — engine truth: $x(90°) = 56.3508327$ mm.',
      'The two-term road at the same station: $x \\approx r(1-\\cos 90°) + (r\\lambda/4)(1-\\cos 180°) = 50 + 6.25 = 56.25$ mm.',
      'The two-roads verdict: delta $= 56.3508327 - 56.25 = 0.1008327$ mm $= 0.1008327\\%$ of the $100$ mm stroke, $0.18\\%$ of the read — priced aloud, not rounded away.',
      'The rod at its steepest: $\\sin\\varphi = \\lambda\\sin 90° = 0.25$, so $\\varphi = \\arcsin(0.25) = 14.4775122°$ — the obliquity price\u2019s peak hour.',
      'The stroke identity: $x(180°) - x(0°) = 2r = 100$ mm EXACT — the rod never votes at the dead centres.',
      'The shaper\u2019s tangent triangle: $\\sin(90° - \\alpha/2) = CB/AC = 90/240 = 0.375$, so $90° - \\alpha/2 = 22.0243128°$ and the return angle $\\alpha = 135.9513743°$.',
      'The timing: time ratio $(360° - \\alpha)/\\alpha = 1.6480056$; the stroke $2 \\cdot AP \\cdot (CB/AC) = 2 \\times 600 \\times 0.375 = 450$ mm EXACT — ratio from the triangle\u2019s shape, stroke scaled by the lever\u2019s length.',
    ], answer: 'x(90°) = 56.3508327 mm exact vs 56.25 mm two-term (delta 0.1008327 mm = 0.1008327% of stroke); rod peak 14.4775122°; stroke identity 2r = 100 mm EXACT; shaper return angle α = 135.9513743°, time ratio 1.6480056, stroke 2·AP·(CB/AC) = 450 mm EXACT.' },
    { kind: 'para', text: 'Solve on the carried registers (engine $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$; shaper $AC = 240$ mm, $CB = 90$ mm, $AP = 600$ mm); every quoted number states its road — exact law, two-term approximation, or tangency triangle — and every delta is quoted to the last engine digit, never rounded away. The exercises below run the same discipline at six levels, and the quiz pins the four archetypes.' },
    { kind: 'exercises', title: 'Seat 1.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four links of the single slider-crank chain in the engine reading and state where the sliding pair lives.', solution: [
          'List the links in order: frame (1) — carries the crank axis and the straight guides; crank (2) — the fully rotating link; connecting rod (3) — the coupling link; cross-head (4) — the reciprocating block.',
          'Now, check the pairs around the loop: frame–crank turning, crank–rod turning, rod–cross-head turning, cross-head–frame sliding.',
          'So, the census stands: three turning pairs plus one sliding pair, all lower — the sliding pair is the cross-head riding the frame\u2019s guides.',
        ], answer: 'Frame, crank, connecting rod, cross-head; the sliding pair lives between cross-head and frame guides (3 turning + 1 sliding, all lower, $n = 1$).' },
        { q: 'State the exact piston displacement law from the inner dead centre and say what each of its two terms is.', solution: [
          'Write the law: $x(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)$, with $\\lambda = r/l$.',
          'The crank term $r(1-\\cos\\theta)$: the displacement an infinitely long rod would deliver — the pure cosine swing of the crank\u2019s projection.',
          'The rod term $l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$: the obliquity price — the finite rod stands at $\\varphi$ with $\\sin\\varphi = \\lambda\\sin\\theta$, and its projection falls short of its length by exactly $l(1-\\cos\\varphi)$.',
        ], answer: '$x(\\theta) = r(1-\\cos\\theta) + l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ — crank term (the infinite-rod displacement) plus rod term (the obliquity price).' },
        { q: 'Why does every inversion of the chain still have exactly one degree of freedom?', solution: [
          'Kutzbach counts the chain, not the ground: $n = 3(l-1) - 2j_1 - h$ with $l = 4$, $j_1 = 4$, $h = 0$.',
          'Evaluate: $n = 3 \\times 3 - 2 \\times 4 = 1$.',
          'Now, fix a different link: which link is the earth changes — the link count and the pair count do not.',
          'Hence, all four grounds (the engine, the Gnome rotary, the oscillating cylinder, the pendulum pump) hold $n = 1$ — the DOF-invariance law.',
        ], answer: 'The Kutzbach census $3(4-1) - 2 \\times 4 = 1$ reads links and pairs, and grounding changes neither — all four inversions keep $n = 1$.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The ledger quotes $x(60°) = 29.7437581$ mm on the carried register. Which term carries the station\u2019s rod price, and what stroke identity does the same register guarantee at the dead centres?', solution: [
          'Carried register first: $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$.',
          'At $\\theta = 60°$ the crank pin is off the stroke line, so the rod stands slanted — the rod term $l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ is the obliquity price riding on the crank term, and the ledger\u2019s read at this station is $29.7437581$ mm.',
          'At the dead centres, though, $\\sin\\theta = 0$ kills the rod term entirely and the law collapses to the crank term alone.',
          'So the identity: $x(180°) - x(0°) = 2r = 100$ mm EXACT — the rod never votes at the dead centres, on this or any register.',
        ], answer: 'The rod term carries the obliquity price at 60°; the stroke identity is $x(180°) - x(0°) = 2r = 100$ mm EXACT.' },
        { q: 'Price the half-stroke station both ways — exact law and two-term approximation — and state the delta as a fraction of stroke.', solution: [
          'Exact law first: $x(90°) = r(1-\\cos 90°) + l(1-\\sqrt{1-\\lambda^2\\sin^2 90°})$ — engine truth: $56.3508327$ mm.',
          'Now, the two-term road: $x \\approx r(1-\\cos 90°) + (r\\lambda/4)(1-\\cos 180°) = 50 + 6.25 = 56.25$ mm.',
          'Hence, the delta: $0.1008327$ mm on the $100$ mm stroke — $0.1008327\\%$ of stroke, $0.18\\%$ of the exact read.',
          'Check the road: the delta is the binomial truncation\u2019s structural miss at the station where the rod meddles hardest ($\\varphi = 14.4775122°$) — quote it, never round it away.',
        ], answer: 'Exact $56.3508327$ mm vs two-term $56.25$ mm; delta $0.1008327$ mm = $0.1008327\\%$ of stroke ($0.18\\%$ of the read).', figures: [{ caption: 'The two-roads deck at 90°: exact bar against two-term bar on one scale, the $0.1008327$ mm delta magnified in the inset.', svg: tomCS1() }] },
        { q: 'How steep does the connecting rod ever stand on the carried register, and at which station?', solution: [
          'The rod\u2019s inclination obeys $\\sin\\varphi = \\lambda\\sin\\theta$ — carry the register\u2019s $\\lambda = 0.25$.',
          'Take, then, the peak: $\\sin\\theta$ peaks at $\\theta = 90°$, so the rod\u2019s steepest hour is the half-stroke station.',
          'Evaluate: $\\varphi_{max} = \\arcsin(0.25) = 14.4775122°$.',
          'Interpret: the obliquity price peaks in the same hour — the approximation\u2019s worst hour is the rod\u2019s best hour.',
        ], answer: 'Never steeper than $\\arcsin(0.25) = 14.4775122°$, at $\\theta = 90°$.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Show that the stroke identity $x(180°) - x(0°) = 2r$ is exact for every obliquity ratio, and say why this matters for trusting the ledger.', solution: [
          'At $\\theta = 0°$: the crank term gives $r(1-\\cos 0°) = 0$; and $\\sin 0° = 0$ kills the square root\u2019s argument, leaving the rod term at $l(1-1) = 0$ — so $x(0°) = 0$ for every $\\lambda$.',
          'At $\\theta = 180°$: the crank term gives $r(1-\\cos 180°) = 2r$; again $\\sin 180° = 0$ and the rod term dies — $x(180°) = 2r$ for every $\\lambda$.',
          'Subtract: the stroke is $2r$ regardless of the rod\u2019s length — the identity is structural, not numerical.',
          'Hence the ledger\u2019s discipline: its endpoints are trustworthy anchors on any register ($100$ mm EXACT here), while only the middle stations carry the rod\u2019s negotiated price.',
        ], answer: 'Both dead centres flatten the rod ($\\varphi = 0$), so the law collapses to the crank term and the stroke reads $2r = 100$ mm EXACT for every $\\lambda$.' },
        { q: 'Build the shaper\u2019s return angle from the tangency triangle on our register (AC = 240 mm, CB = 90 mm) — every step a pinned read.', solution: [
          'At the lever\u2019s extreme station the lever stands tangent to the crank circle, so triangle A-B-C is right-angled at B, with hypotenuse AC and opposite side CB.',
          'Write the engine\u2019s form: $\\sin(90° - \\alpha/2) = CB/AC = 90/240 = 0.375$.',
          'Invert the sine: $90° - \\alpha/2 = 22.0243128°$.',
          'Now, double the complement: $\\alpha = 135.9513743°$ — the crank angle swept during the return stroke.',
        ], answer: '$\\sin(90° - \\alpha/2) = 0.375 \\Rightarrow 90° - \\alpha/2 = 22.0243128° \\Rightarrow \\alpha = 135.9513743°$.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the shaper ram\u2019s stroke on the full register (AC = 240 mm, CB = 90 mm, AP = 600 mm) and separate it from the time ratio.', solution: [
          'The stroke formula rides the same tangent triangle that timed the machine: stroke $= 2 \\cdot AP \\cdot (CB/AC)$.',
          'Substitute the register: $2 \\times 600 \\times 0.375 = 450$ mm EXACT.',
          'The time ratio, meanwhile, is a SHAPE number: $(360° - \\alpha)/\\alpha = 1.6480056$, dependent only on $CB/AC$ — it carries no millimetres.',
          'So, separate them: scale AP and the stroke scales with it while the ratio stands still — the designer tunes the two independently from one drawing.',
        ], answer: 'Stroke $= 2 \\cdot AP \\cdot (CB/AC) = 450$ mm EXACT; time ratio $(360° - \\alpha)/\\alpha = 1.6480056$ — shape and size, tuned independently.', figures: [{ caption: 'The stroke-geometry deck: the lever\u2019s two extreme stations throwing the ram $450$ mm EXACT from the register AC 240, CB 90, AP 600.', svg: tomCS2() }] },
        { q: 'For each of the four grounds of the single slider-crank chain, name the machine and verify the count in one Kutzbach line.', solution: [
          'Fix the frame: the reciprocating engine — crank turns, cross-head slides in the frame\u2019s guides. Kutzbach: $3(4-1) - 2 \\times 4 = 1$.',
          'Fix the crank: the Gnome rotary — cylinder block whirling about the stationary crankshaft. Same line: $n = 1$.',
          'Fix the connecting rod: the oscillating cylinder engine — cylinder nodding on its trunnion, piston rod pinned straight to the crank pin. Same line: $n = 1$.',
          'Fix the slider: the pendulum pump / bull engine — rod swinging as a pendulum arm, former frame link reciprocating in the fixed guide. Same line: $n = 1$.',
          'Hence the verdict: four grounds, four machines, one count — the DOF-invariance law, engine-pinned.',
        ], answer: 'Engine, Gnome rotary, oscillating cylinder, pendulum pump — every ground holds $n = 3(4-1) - 2 \\times 4 = 1$.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Contrast the slotted-lever quick return of this seat with its Whitworth cousin, keeping every quantity symbolic.', solution: [
          'Common grammar first: both run the timing engine on the single slider-crank census — a crank pin in a slot, angles are times, a tangency triangle sets the return angle.',
          'This seat\u2019s register: crank CB turning about fixed C, slotted lever AP oscillating about fixed A; return angle from $\\sin(90° - \\alpha/2) = CB/AC$; time ratio $(360° - \\alpha)/\\alpha$; stroke $2 \\cdot AP \\cdot (CB/AC)$.',
          'The Whitworth cousin: crank grounded, slotted bar swinging on its own fixed pivot; the ram\u2019s stroke reads $2 \\cdot PD$, and the time ratio is quoted in the $\\alpha/\\beta$ form of the same engine.',
          'The craft in both: read the ground first — which link is the earth decides which link swings, and the timing grammar re-provisions itself around that decision.',
        ], answer: 'Same timing grammar on a different ground: the slotted lever oscillating about A (stroke $2 \\cdot AP \\cdot (CB/AC)$, ratio $(360° - \\alpha)/\\alpha$) versus the Whitworth\u2019s grounded crank and swinging slotted bar (stroke $2 \\cdot PD$, ratio in the $\\alpha/\\beta$ form).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize: what does this seat add to the chapter\u2019s craft that the first two seats could not?', solution: [
          'Seat 1.1 gave the vocabulary and the census; seat 1.2 classified four-bars by Grashof and transmission angle; this seat turns the vocabulary into money: the chain that converts rotation to reciprocation.',
          'It earned an exact law from pure geometry, then priced its own shortcut — the two-roads verdict $56.3508327$ vs $56.25$, delta $0.1008327$ mm quoted as $0.1008327\\%$ of stroke: honesty as a number.',
          'It proved invariance by census — four grounds, four machines, one $n = 1$ — making inversion a design choice rather than a new mechanism each time.',
          'It built a timing engine from one right triangle — $\\sin(90° - \\alpha/2) = CB/AC = 0.375$, $\\alpha = 135.9513743°$, ratio $1.6480056$, stroke $450$ mm EXACT — geometry paying wages in shop time.',
          'Hence the synthesis: one chain, read through vocabulary, priced by two roads, grounded four ways, timed by one triangle — the chapter\u2019s craft in a single register.',
        ], answer: 'The seat converts 1.1\u2019s vocabulary into working machinery: an exact displacement law with a priced approximation, a DOF-invariance law proven by census, and a quick-return timing engine read from one tangency triangle — all on registers no book example shares.' },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'On the carried register (r = 50 mm, l = 200 mm, λ = 0.25), the piston\u2019s exact displacement from the inner dead centre at θ = 90° reads…', options: [
        '50 mm — the crank term alone, the rod forgotten',
        '56.25 mm — the two-term approximation quoted as exact',
        '56.3508327 mm — the exact law, rod obliquity included',
        '100 mm — the full stroke misplaced at the half-stroke station',
        '29.7437581 mm — the 60° value borrowed for 90°',
      ], answer: 2, explain: 'The exact law at θ = 90° evaluates the square root at full precision: $x(90°) = 56.3508327$ mm — option 2. Option 1 is the priced approximation, $0.1008327$ mm short — a road, never the ledger\u2019s arbiter. Option 0 forgets the rod\u2019s obliquity price entirely. Option 3 is the whole stroke, reached only at 180°. Option 4 is the 60° station\u2019s read, not the half-stroke\u2019s.' },
      { q: 'Fixing the CRANK of the single slider-crank chain gives…', options: [
        'the reciprocating engine itself',
        'the oscillating cylinder engine',
        'the pendulum pump / bull engine',
        'a structure — a fixed crank leaves no motion',
        'the Gnome rotary arrangement — the cylinder block whirling about the stationary crankshaft',
      ], answer: 4, explain: 'Grounding the crank promotes the former frame link — crankcase and cylinders — to the rotating link, pistons reciprocating in whirling cylinders: option 4, the fix-the-crank inversion that flew in rotary aero engines. Option 0 is the fix-the-frame inversion. Option 1 fixes the connecting rod. Option 2 fixes the slider. Option 3 confuses grounding one link with arresting the mechanism — the census still moves, $n = 1$, just around a different earth.' },
      { q: 'The stroke identity x(180°) − x(0°) = 2r is EXACT because…', options: [
        'the rod term happens to cancel at 180° by numerical luck on this register',
        'the two-term approximation becomes exact at the dead centres',
        'at both dead centres the rod lies along the line of stroke (φ = 0), so the obliquity term vanishes and the law collapses to the crank term',
        'the square root of the sine term equals unity there for every λ',
        'it holds only when λ = 0.25 or smaller',
      ], answer: 2, explain: 'At 0° and 180°, $\\sin\\theta = 0$ makes $\\cos\\varphi = 1$: the rod lies flat along the stroke line, contributes nothing but its length, and $x$ collapses to the crank term — option 2, exact for every $\\lambda$. Option 0 calls a structural fact luck. Option 1 borrows the approximation\u2019s credit — the exact law needs no harmonic. Option 3 garbles the algebra: the argument under the root dies via $\\sin\\theta$, not by being unity. Option 4 invents a $\\lambda$ condition no law states.' },
      { q: 'On the shaper register (AC = 240 mm, CB = 90 mm, AP = 600 mm), the return angle α reads…', options: [
        '90° — the crank\u2019s quarter turn, borrowed from the four-bar\u2019s transmission station',
        '135.9513743° — from sin(90° − α/2) = CB/AC = 0.375',
        '22.0243128° — the complement quoted as the whole angle',
        '360°/1.6480056 — the ratio inverted into an angle without the tangency triangle',
        '180° — the crank\u2019s half turn, assumed symmetric',
      ], answer: 1, explain: 'The tangency triangle at the lever\u2019s extremes gives $\\sin(90° - \\alpha/2) = CB/AC = 0.375$, so $90° - \\alpha/2 = 22.0243128°$ and $\\alpha = 135.9513743°$ — option 1. Option 2 is the complement $90° - \\alpha/2$, not $\\alpha$ itself. Option 3 back-solves the time ratio without the triangle\u2019s authority. Options 0 and 4 are symmetry guesses the mechanism never promised — the lever\u2019s asymmetry is the whole point of a quick return.' },
      { q: 'The time ratio (360° − α)/α = 1.6480056 on this register means…', options: [
        'the return stroke covers 1.6480056 times the cutting distance',
        'the crank spins 1.6480056 times faster during the return',
        'the ram\u2019s stroke is 1.6480056 × 450 mm',
        'at uniform crank speed the cutting stroke takes 1.6480056 times the return\u2019s time — the angles are the times',
        'the mechanism gains 1.6480056 degrees of freedom on the return',
      ], answer: 3, explain: 'Uniform crank speed converts crank angles directly into durations: cutting $(360° - \\alpha)$ against return $\\alpha$ gives the time ratio $1.6480056$ — option 3. Option 0 confuses time with distance — the stroke is $450$ mm EXACT, one number, one length. Option 1 contradicts the engine\u2019s whole honesty: the crank never changes speed; the arc does. Option 2 multiplies a time ratio into a length. Option 4 violates the DOF-invariance law — $n = 1$ all cycle long.' },
    ] },
  ],
}
