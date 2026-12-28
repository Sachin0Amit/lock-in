// seat 8.2 (tom802), ENG RUN 51 — theory-of-machines ch.8 'Balancing of Rotating
// and Reciprocating Masses', lesson 'Reciprocating Engines: Primary and Secondary'.
// Born ELI5 (amendment 17): tiny sentences, one idea each, home-first analogies
// BEFORE every technical name (a swing pushed twice per turn; a trampoline;
// a jack-in-the-box; the washing-machine drum thump), name-and-gloss bolding at
// first use, warm coach voice — with the Cengage anchors kept: formal callouts
// open with the official sentence and gain an 'In five-year-old words' line
// inside the same box; exercise solutions keep the Sol./Now,/So,/Hence/∴
// staircase, unnumbered. Authored by the seat-8.2 swarm author from the banked
// spec (spec-tom802.md). Every number rides scripts/pin_check_tm8.py at 6 dp
// exactly, at engine truth, g = 9.81 m·s⁻² wherever weight appears.
// REGISTER E8 (the one-cylinder engine, N = 600 rpm): m = 5 kg reciprocating,
//   r = 0.10 m, l = 0.40 m, n = l/r = 4 EXACT, ω = 62.831853 rad·s⁻¹,
//   ω² = 3947.841760, r·ω² = 394.784176 m·s⁻².
//   Primary ceiling F = m·r·ω² = 1973.920880 N (= 200π²); F_P(θ) = F·cos θ.
//   Secondary ceiling F/n = 493.480220 N (= 50π²); F_S(θ) = (F/4)·cos 2θ.
//   Samples: θ = 0° → F_P 1973.920880, F_S +493.480220, total 2467.401100 N;
//   θ = 60° → 986.960440 / −246.740110; θ = 90° → 0 / −493.480220;
//   θ = 45° → 1395.772840 / 0.
//   Piston acceleration a = r·ω²(cos θ + cos 2θ/n); a_max = 493.480220 m·s⁻²
//   at θ = 0, which is (F_P + F_S)/m EXACT.
//   Speed law: 3000 rpm (ω = 314.159265, ω² ×25 EXACT) → F_P max 49348.022005 N,
//   F_S max 12337.005501 N. Obliquity variants: n = 3 → F_S max 657.973627 N,
//   total at 0° 2631.894507 N; n = 6 → F_S max 328.986813 N, total 2302.907694 N.
// REGISTER I4 (the inline-4, N = 6000 rpm): 4 cylinders, spacing a = 0.12 m,
//   m = 2 kg per cylinder, r = 0.045 m (m·r = 0.09 EXACT), n = 3.4,
//   ω = 628.318531 rad·s⁻¹, ω² = 394784.176036. Crank throws 0°/180°/180°/0°
//   (firing order 1-3-4-2), arms 0/1a/2a/3a. Primary forces Σcos θ = 0 EXACT;
//   primary couples 0 EXACT; secondary forces Σcos 2θ = 4 EXACT — per-cylinder
//   primary peak 35530.575843 N, secondary per cylinder 10450.169366 N, total
//   secondary shaking 41800.677463 N through the center; secondary couples
//   about the center 0 EXACT.
// REGISTER I3 (the inline-3, exercise seat): throws 0°/120°/240°, equal masses,
//   arms 0/1a/2a: primary forces 0 EXACT; secondary forces 0 EXACT; primary
//   couple √3 = 1.732051 × m·r·ω²·a (7384.891510 N·m at the I4 numbers);
//   secondary couple about the center −1.5 × m·r·(ω²/n)·a units
//   (1881.030486 N·m physical).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every
// drawing are OURS; no book figure or example appears here.

import type { Block, Lesson } from '../../../types'

// ------------------------------------------------------------------
// helper family tomY — palette c410, font f410 (seat 8.2 only)
// ------------------------------------------------------------------
const c410 = { ink: '#1f2937', mid: '#6b7280', teal: '#0e7490', tealInk: '#155e75', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f410 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomYSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomYTxt = (x: number, y: number, s: string, size = 13, color = c410.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f410}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomYLine = (x1: number, y1: number, x2: number, y2: number, color = c410.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomYCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c410.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomYDot = (x: number, y: number, color = c410.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomYArrow = (x1: number, y1: number, x2: number, y2: number, color = c410.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomYLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomYHalo = (x: number, y: number, s: string, size = 13, color = c410.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f410}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomYPoly = (pts: [number, number][], color = c410.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomYRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c410.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomYPill = (cx: number, cy: number, s: string, size = 11.5, color = c410.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c410.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f410}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomYBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c410.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f410}" font-size="11" fill="${c410.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the slider-crank of engine E8
// ------------------------------------------------------------------
const tomYF1 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE SLIDER-CRANK OF ENGINE E8 — ONE TURN, ONE STOP-TURN-RETURN', 11.5, c410.ink))
  const cx = 150, cy = 250, RD = 80, LD = 320
  const th = (60 * Math.PI) / 180
  const px = cx + RD * Math.cos(th), py = cy - RD * Math.sin(th)
  const rodDx = Math.sqrt(LD * LD - (cy - py) * (cy - py))
  const pinx = px + rodDx
  // scale note
  g.push(tomYHalo(100, 60, 'scale: 800 px per metre of engine', 9.5, c410.mid, 'start'))
  // bore axis (under everything)
  g.push(tomYLine(100, cy, 700, cy, c410.sep, 1.4, '6 5'))
  g.push(tomYHalo(700, 340, 'bore axis (the line of stroke)', 9.5, c410.mid, 'end'))
  // crank circle + arm + pin
  g.push(tomYCirc(cx, cy, RD, 'none', c410.sep, 1.6, '5 5'))
  g.push(tomYDot(cx, cy, c410.ink, 5))
  g.push(tomYLine(cx, cy, px, py, c410.ink, 3.5))
  g.push(tomYDot(px, py, c410.teal, 5.5))
  g.push(tomYHalo(150, 356, 'crank circle — r = 0.10 m', 10, c410.ink))
  g.push(tomYHalo(206, 170, 'crank pin', 9.5, c410.teal, 'start'))
  // theta arc
  const arc: [number, number][] = []
  for (let a = 0; a <= 60; a += 7.5) {
    const t = (a * Math.PI) / 180
    arc.push([cx + 40 * Math.cos(t), cy - 40 * Math.sin(t)])
  }
  g.push(tomYPoly(arc, c410.mid, 1.4))
  g.push(tomYHalo(204, 234, 'θ', 11, c410.ink, 'start'))
  // rod + piston + cylinder
  g.push(tomYLine(px, py, pinx, cy, c410.tealInk, 4))
  g.push(tomYHalo(346, 198, 'rod — l = 0.40 m', 10, c410.tealInk))
  g.push(tomYRect(pinx - 35, 222, 70, 56, c410.panel, c410.ink, 2, 4))
  g.push(tomYDot(pinx, cy, c410.ink, 4.5))
  g.push(tomYHalo(pinx, 210, 'piston', 10, c410.ink))
  g.push(tomYLine(440, 222, 660, 222, c410.mid, 2.4))
  g.push(tomYLine(440, 278, 660, 278, c410.mid, 2.4))
  g.push(tomYRect(618, 216, 10, 68, c410.ink, '', 0, 2))
  g.push(tomYHalo(623, 206, 'head', 9.5, c410.ink))
  // TDC / BDC travel markers
  const tdc = cx + RD + LD, bdc = cx - RD + LD
  g.push(tomYPoly([[tdc, 292], [tdc - 6, 302], [tdc + 6, 302]], c410.teal, 1.6, c410.teal))
  g.push(tomYPoly([[bdc, 292], [bdc - 6, 302], [bdc + 6, 302]], c410.teal, 1.6, c410.teal))
  g.push(tomYHalo(tdc, 316, 'TDC (θ = 0°)', 9.5, c410.tealInk))
  g.push(tomYHalo(bdc, 316, 'BDC (θ = 180°)', 9.5, c410.tealInk))
  // the obliquity badge
  g.push(tomYBadge(560, 90, '4'))
  g.push(tomYHalo(578, 86, 'n = l/r = 4 EXACT', 9.8, c410.ink, 'start'))
  g.push(tomYHalo(578, 100, 'the obliquity ratio', 9.5, c410.mid, 'start'))
  g.push(tomYPill(400, 404, 'the rod is four times the crank: n = 4 EXACT — this one number sizes the second wobble', 11))
  return tomYSvg(800, 430, 'The slider-crank of engine E8: a crank of radius 0.10 metres drawn at 60 degrees, a rod 0.40 metres long, and a piston riding the bore axis between top dead center at theta 0 degrees and bottom dead center at theta 180 degrees; the obliquity ratio n equals l over r equals 4 EXACT.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the acceleration ledger over one revolution
// ------------------------------------------------------------------
const tomYF2 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE ACCELERATION LEDGER — ONE COSINE PLUS ONE TWICE-AS-FAST RIPPLE', 11.5, c410.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 660
  const Y = (v: number): number => 210 - v * 0.28
  // gridlines + y labels
  for (const v of [-400, -200, 0, 200, 400]) {
    g.push(tomYLine(90, Y(v), 750, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(84, Y(v) + 4, `${v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(84, 48, 'm·s⁻²', 9.5, c410.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomYLine(X(d), 350, X(d), 354, c410.sep, 1.3))
    g.push(tomYHalo(X(d), 368, `${d}°`, 9.5, c410.mid))
  }
  g.push(tomYHalo(420, 386, 'crank angle θ (one full revolution)', 10, c410.mid))
  // the three curves
  const prim: [number, number][] = []
  const sec: [number, number][] = []
  const sum: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) {
    const t = (d * Math.PI) / 180
    prim.push([X(d), Y(394.784176 * Math.cos(t))])
    sec.push([X(d), Y(98.696044 * Math.cos(2 * t))])
    sum.push([X(d), Y(394.784176 * (Math.cos(t) + Math.cos(2 * t) / 4))])
  }
  g.push(tomYPoly(prim, c410.teal, 2.4))
  g.push(tomYPoly(sec, c410.orange, 2.2))
  g.push(tomYPoly(sum, c410.red, 2.8))
  // TDC + BDC markers
  g.push(tomYDot(X(0), Y(493.480220), c410.red, 4.5))
  g.push(tomYHalo(98, 68, 'TDC — the sum peaks: 493.480220 m·s⁻²', 9.8, c410.red, 'start'))
  g.push(tomYDot(X(180), Y(-296.088132), c410.ink, 4))
  g.push(tomYHalo(X(180), 308, 'BDC', 9.5, c410.ink))
  // legend
  g.push(tomYLine(460, 60, 490, 60, c410.teal, 2.6))
  g.push(tomYHalo(496, 64, 'primary r·ω²·cos θ (394.784176)', 9.8, c410.tealInk, 'start'))
  g.push(tomYLine(460, 78, 490, 78, c410.orange, 2.4))
  g.push(tomYHalo(496, 82, 'secondary (r·ω²/n)·cos 2θ (98.696044)', 9.8, c410.orange, 'start'))
  g.push(tomYLine(460, 96, 490, 96, c410.red, 2.8))
  g.push(tomYHalo(496, 100, 'their sum — peak 493.480220 at TDC', 9.8, c410.red, 'start'))
  g.push(tomYPill(400, 410, 'the rod’s ripple is four times smaller but twice as fast — the sum peaks 493.480220 m·s⁻² at TDC', 11))
  return tomYSvg(800, 434, 'The acceleration ledger of engine E8 over one revolution: the primary cosine of amplitude 394.784176 metres per second squared, the secondary ripple of amplitude 98.696044 running twice as fast, and their sum peaking at 493.480220 metres per second squared at top dead center.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the primary force curve
// ------------------------------------------------------------------
const tomYF3 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE PRIMARY FORCE — ONCE PER TURN, ALL OF IT ALONG THE BORE', 11.5, c410.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 660
  const Y = (v: number): number => 210 - v * 0.066667
  for (const v of [-2000, -1000, 0, 1000, 2000]) {
    g.push(tomYLine(90, Y(v), 750, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(84, Y(v) + 4, `${v === 0 ? '0' : v < 0 ? '−' + Math.abs(v) : '+' + v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(84, 48, 'N', 9.5, c410.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomYLine(X(d), 350, X(d), 354, c410.sep, 1.3))
    g.push(tomYHalo(X(d), 368, `${d}°`, 9.5, c410.mid))
  }
  // peak guides
  g.push(tomYLine(90, Y(1973.920880), 750, Y(1973.920880), c410.sep, 1, '3 4'))
  g.push(tomYLine(90, Y(-1973.920880), 750, Y(-1973.920880), c410.sep, 1, '3 4'))
  const curve: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) curve.push([X(d), Y(1973.920880 * Math.cos((d * Math.PI) / 180))])
  g.push(tomYPoly(curve, c410.teal, 2.8))
  g.push(tomYDot(X(0), Y(1973.920880), c410.teal, 4.5))
  g.push(tomYHalo(100, 70, '+1973.920880 N at θ = 0°', 9.8, c410.tealInk, 'start'))
  g.push(tomYDot(X(180), Y(-1973.920880), c410.teal, 4.5))
  g.push(tomYHalo(X(180), 334, '−1973.920880 N at θ = 180°', 9.8, c410.tealInk))
  g.push(tomYDot(X(90), 210, c410.ink, 3.5))
  g.push(tomYHalo(X(90), 228, '0 N at 90°', 9.5, c410.mid))
  g.push(tomYDot(X(270), 210, c410.ink, 3.5))
  g.push(tomYHalo(X(270), 228, '0 N at 270°', 9.5, c410.mid))
  // the bore direction arrow
  g.push(tomYArrow(640, 92, 730, 92, c410.ink, 2.2))
  g.push(tomYHalo(685, 108, 'bore direction', 9.5, c410.mid))
  g.push(tomYPill(400, 402, 'one clean cosine: +peak at TDC, zero mid-turn, −peak at BDC — all of it along the bore', 11))
  return tomYSvg(800, 420, 'The primary force curve of engine E8: one clean cosine along the bore, peaking at plus 1973.920880 newtons at theta 0 degrees, minus 1973.920880 newtons at theta 180 degrees, and exactly zero at 90 and 270 degrees.', g)
}

// ------------------------------------------------------------------
// body figure F4 — primary and secondary on one axis
// ------------------------------------------------------------------
const tomYF4 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE TWO THUMPS ON ONE AXIS — WHERE THEY ADD AND WHERE THEY FIGHT', 11.5, c410.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 660
  const Y = (v: number): number => 220 - v * 0.0634615
  for (const v of [-2000, -1000, 0, 1000, 2000]) {
    g.push(tomYLine(90, Y(v), 750, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(84, Y(v) + 4, `${v === 0 ? '0' : v < 0 ? '−' + Math.abs(v) : '+' + v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(84, 48, 'N', 9.5, c410.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomYLine(X(d), 350, X(d), 354, c410.sep, 1.3))
    g.push(tomYHalo(X(d), 368, `${d}°`, 9.5, c410.mid))
  }
  g.push(tomYHalo(420, 386, 'crank angle θ', 10, c410.mid))
  const fp: [number, number][] = []
  const fs: [number, number][] = []
  const tot: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) {
    const t = (d * Math.PI) / 180
    fp.push([X(d), Y(1973.920880 * Math.cos(t))])
    fs.push([X(d), Y(493.480220 * Math.cos(2 * t))])
    tot.push([X(d), Y(1973.920880 * Math.cos(t) + 493.480220 * Math.cos(2 * t))])
  }
  g.push(tomYPoly(fp, c410.teal, 2.2, 'none', '6 4'))
  g.push(tomYPoly(fs, c410.amber, 2.2))
  g.push(tomYPoly(tot, c410.red, 2.8))
  g.push(tomYDot(X(0), Y(2467.401100), c410.red, 4.5))
  g.push(tomYHalo(98, 58, '2467.401100 N at θ = 0°', 9.8, c410.red, 'start'))
  g.push(tomYDot(X(90), Y(-493.480220), c410.red, 4.5))
  g.push(tomYHalo(X(90), 274, '−493.480220 N at θ = 90°', 9.8, c410.red))
  g.push(tomYHalo(X(45), 206, 'F_S = 0 at 45°', 9.5, c410.amber))
  // legend
  g.push(tomYLine(520, 62, 550, 62, c410.teal, 2.2, '6 4'))
  g.push(tomYHalo(556, 66, 'F_P — ceiling 1973.920880 N', 9.8, c410.tealInk, 'start'))
  g.push(tomYLine(520, 78, 550, 78, c410.amber, 2.2))
  g.push(tomYHalo(556, 82, 'F_S — ceiling 493.480220 N', 9.8, c410.amber, 'start'))
  g.push(tomYLine(520, 94, 550, 94, c410.red, 2.8))
  g.push(tomYHalo(556, 98, 'the total shaking force', 9.8, c410.red, 'start'))
  g.push(tomYPill(400, 428, 'at θ = 0° they gang up: 2467.401100 N; at θ = 60° the secondary alone: −246.740110 N; at θ = 90°: −493.480220 N', 11))
  return tomYSvg(800, 450, 'The primary and secondary forces of engine E8 on one axis with their total: the dashed primary cosine of ceiling 1973.920880 newtons, the amber twice-as-fast secondary of ceiling 493.480220 newtons, and the red sum reaching 2470 — exactly 2467.401100 newtons at theta 0 degrees and sagging to minus 493.480220 newtons at theta 90 degrees where the primary has vanished.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the inline-4 crank line
// ------------------------------------------------------------------
const tomYF5 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE INLINE-4 CRANK LINE — THROWS 0°/180°/180°/0°, ARMS 0/0.12/0.24/0.36 m', 11.5, c410.ink))
  const xs = [130, 280, 430, 580]
  const up = [true, false, false, true]
  // secondary bracket first (behind)
  g.push(tomYLine(110, 44, 714, 44, c410.amber, 1.6))
  g.push(tomYLine(110, 40, 110, 48, c410.amber, 1.6))
  g.push(tomYLine(714, 40, 714, 48, c410.amber, 1.6))
  g.push(tomYHalo(412, 34, '4 × 10450.169366 = 41800.677463 N through the center', 10, c410.amber))
  for (let i = 0; i < 4; i++) {
    const x = xs[i]
    g.push(tomYLine(x, 88, x, 205, c410.sep, 1.2, '4 4'))
    g.push(tomYLine(x - 34, 130, x - 34, 64, c410.amber, 2.6))
    g.push(tomYArrow(x - 34, 130, x - 34, 66, c410.amber, 2.6))
    g.push(tomYLine(x, up[i] ? 150 : 290, x, 130, c410.mid, 2))
    g.push(tomYRect(x - 20, 100, 40, 30, c410.panel, c410.ink, 1.8, 3))
    g.push(tomYBadge(x - 45, 115, `${i + 1}`))
    if (up[i]) {
      g.push(tomYArrow(x, 215, x, 152, c410.ink, 3))
      g.push(tomYArrow(x, 100, x, 74, c410.teal, 2.8))
    } else {
      g.push(tomYArrow(x, 215, x, 288, c410.ink, 3))
      g.push(tomYArrow(x, 130, x, 156, c410.teal, 2.8))
    }
  }
  g.push(tomYRect(100, 215, 600, 10, c410.panel, c410.mid, 1.4, 5))
  g.push(tomYHalo(158, 80, '+35530.575843 N', 9.5, c410.tealInk, 'start'))
  g.push(tomYHalo(308, 172, '−35530.575843 N', 9.5, c410.tealInk, 'start'))
  g.push(tomYHalo(458, 172, '−35530.575843 N', 9.5, c410.tealInk, 'start'))
  g.push(tomYHalo(608, 80, '+35530.575843 N', 9.5, c410.tealInk, 'start'))
  // arm labels
  for (const [x, lbl] of [[130, '0 m'], [280, '0.12 m'], [430, '0.24 m'], [580, '0.36 m']] as [number, string][]) {
    g.push(tomYLine(x, 298, x, 304, c410.sep, 1.3))
    g.push(tomYHalo(x, 318, lbl, 9.5, c410.mid))
  }
  // legends
  g.push(tomYLine(690, 168, 716, 168, c410.teal, 2.8))
  g.push(tomYHalo(722, 172, 'primary', 9.5, c410.tealInk, 'start'))
  g.push(tomYLine(690, 184, 716, 184, c410.amber, 2.8))
  g.push(tomYHalo(722, 188, 'secondary', 9.5, c410.amber, 'start'))
  g.push(tomYHalo(745, 120, 'throws up: cyl 1, 4', 9.5, c410.mid, 'end'))
  g.push(tomYHalo(745, 134, 'throws down: cyl 2, 3', 9.5, c410.mid, 'end'))
  g.push(tomYHalo(400, 338, 'primary: forces 0 EXACT · couples 0 EXACT — the two big pushes cancel cylinder-against-cylinder', 10, c410.tealInk))
  g.push(tomYHalo(400, 356, 'secondary: forces 4 EXACT = 41800.677463 N through the center · couples 0 EXACT — all four peak TOGETHER', 10, c410.amber))
  g.push(tomYPill(400, 410, 'three polygons sealed 0 EXACT, one open bill: 41800.677463 N — the inline-4 hum', 11))
  return tomYSvg(800, 434, 'The inline-4 crank line: four cylinders on arms 0, 0.12, 0.24 and 0.36 metres with crank throws 0, 180, 180 and 0 degrees; the primary forces of 35530.575843 newtons point up on cylinders 1 and 4 and down on cylinders 2 and 3 and cancel exactly, while the four secondary forces of 10450.169366 newtons each all point the same way and add to 41800.677463 newtons through the center.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the secondary build-up chart
// ------------------------------------------------------------------
const tomYF6 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE SECONDARY BUILD-UP — FOUR SMALL SHAKES ADD TO ONE BIG ONE', 11.5, c410.ink))
  const K = 0.007 // px per newton, ONE scale for both strips
  const segW = 10450.169366 * K
  const x0 = 120
  // secondary strip title + bracket
  g.push(tomYHalo(120, 52, 'the secondary ledger — all four arrows point the same way (toward the head):', 10, c410.ink, 'start'))
  const xT = x0 + 4 * segW
  g.push(tomYLine(x0, 66, xT, 66, c410.amber, 1.6))
  g.push(tomYLine(x0, 62, x0, 70, c410.amber, 1.6))
  g.push(tomYLine(xT, 62, xT, 70, c410.amber, 1.6))
  g.push(tomYHalo(xT + 8, 70, '41800.677463 N EXACT through the center', 10, c410.amber, 'start'))
  for (let i = 0; i < 4; i++) {
    g.push(tomYRect(x0 + i * segW, 90, segW, 50, i % 2 === 0 ? c410.amber : '#d97706', c410.white, 1.2))
    g.push(tomYHalo(x0 + i * segW + segW / 2, 158, `cyl ${i + 1}`, 9.5, c410.mid))
  }
  g.push(tomYHalo(x0 + 2 * segW, 178, '10450.169366 N each', 10, c410.amber))
  g.push(tomYLine(100, 196, 720, 196, c410.sep, 1, '4 4'))
  // primary strip
  g.push(tomYHalo(110, 226, 'the primary ledger — equal and opposite pairs:', 10, c410.ink, 'start'))
  const pw = 35530.575843 * K
  const cx2 = 260
  g.push(tomYRect(cx2 - pw, 250, pw, 50, c410.teal, c410.white, 1.2))
  g.push(tomYRect(cx2, 250, pw, 50, c410.teal, c410.white, 1.2))
  g.push(tomYLine(cx2, 244, cx2, 306, c410.ink, 2))
  g.push(tomYHalo(cx2, 320, '0', 9.5, c410.mid))
  g.push(tomYHalo(cx2 - pw / 2, 240, '−35530.575843 N (cyl 2, cyl 3)', 9.5, c410.tealInk))
  g.push(tomYHalo(cx2 + pw / 2, 240, '+35530.575843 N (cyl 1, cyl 4)', 9.5, c410.tealInk))
  g.push(tomYHalo(400, 344, 'the pair cancels: +35530.575843 − 35530.575843 − 35530.575843 + 35530.575843 = 0 EXACT (one scale for both strips)', 10, c410.ink))
  g.push(tomYPill(400, 408, 'four slices of 10450.169366 N stack to 41800.677463 N — while the 35530.575843 N primary peaks cancel in pairs', 11))
  return tomYSvg(800, 430, 'The secondary build-up chart at one scale: four equal slices of 10450.169366 newtons stack to 41800.677463 newtons EXACT through the center, while the primary peaks of 35530.575843 newtons per cylinder appear as two equal and opposite bars that cancel to 0 EXACT.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the two inline-4 walks
// ------------------------------------------------------------------
const tomYS1 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'S1 — THE INLINE-4 WALKS: THREE POLYGONS SEAL, ONE BILL STAYS OPEN', 11.5, c410.ink))
  // the shared zero line
  g.push(tomYLine(130, 330, 700, 330, c410.sep, 1.2, '4 4'))
  g.push(tomYHalo(122, 334, '0', 9.5, c410.mid, 'end'))
  // LEFT — the primary walk (±55 px steps)
  g.push(tomYHalo(210, 240, 'the primary walk (Σcos θ = 0 EXACT)', 10.5, c410.tealInk))
  g.push(tomYHalo(262, 258, 'each step ±35530.575843 N', 9.5, c410.mid))
  g.push(tomYArrow(150, 330, 150, 275, c410.teal, 3))
  g.push(tomYHalo(150, 262, '+35530.575843', 9.5, c410.tealInk))
  g.push(tomYLine(150, 275, 190, 275, c410.sep, 1, '2 3'))
  g.push(tomYArrow(190, 275, 190, 330, c410.teal, 3))
  g.push(tomYHalo(190, 348, '−35530.575843', 9.5, c410.tealInk))
  g.push(tomYLine(190, 330, 230, 330, c410.sep, 1, '2 3'))
  g.push(tomYArrow(230, 330, 230, 385, c410.teal, 3))
  g.push(tomYHalo(222, 362, '−35530.575843', 9.5, c410.tealInk, 'end'))
  g.push(tomYLine(230, 385, 270, 385, c410.sep, 1, '2 3'))
  g.push(tomYArrow(270, 385, 270, 330, c410.teal, 3))
  g.push(tomYHalo(270, 348, '+35530.575843', 9.5, c410.tealInk))
  g.push(tomYDot(270, 330, c410.ink, 4.5))
  g.push(tomYHalo(270, 314, 'closes: 0 EXACT', 10, c410.tealInk))
  // RIGHT — the secondary walk (+38 px steps, all up)
  g.push(tomYHalo(590, 132, 'the secondary walk (Σcos 2θ = 4 EXACT)', 10.5, c410.amber))
  g.push(tomYArrow(500, 330, 500, 292, c410.amber, 3))
  g.push(tomYHalo(506, 316, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYLine(500, 292, 560, 292, c410.sep, 1, '2 3'))
  g.push(tomYArrow(560, 292, 560, 254, c410.amber, 3))
  g.push(tomYHalo(566, 278, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYLine(560, 254, 620, 254, c410.sep, 1, '2 3'))
  g.push(tomYArrow(620, 254, 620, 216, c410.amber, 3))
  g.push(tomYHalo(626, 240, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYLine(620, 216, 680, 216, c410.sep, 1, '2 3'))
  g.push(tomYArrow(680, 216, 680, 178, c410.amber, 3))
  g.push(tomYHalo(686, 202, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYDot(680, 178, c410.amber, 4.5))
  g.push(tomYHalo(680, 162, 'the walk stops at 41800.677463 N', 10, c410.amber))
  g.push(tomYHalo(320, 378, 'same four cylinders · same throw angles · different frequency → different fate', 9.8, c410.mid, 'start'))
  g.push(tomYPill(400, 410, 'walked in cos θ the four forces return to 0 EXACT; walked in cos 2θ they end at 41800.677463 N', 11))
  return tomYSvg(800, 434, 'Solution figure: the two inline-4 walks. The primary walk, one step of plus or minus 35530.575843 newtons per cylinder, up, down, down, up, returns exactly to zero. The secondary walk, four steps of plus 10450.169366 newtons each, all upward, stops at 41800.677463 newtons — three polygons sealed, one open bill.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the speed-squared ladder
// ------------------------------------------------------------------
const tomYS2 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'S2 — THE SPEED-SQUARED LADDER: ×5 SPEED, ×25 EXACT FORCE', 11.5, c410.ink))
  const Y = (v: number): number => 360 - v * 0.0054
  for (const v of [0, 12500, 25000, 37500, 50000]) {
    g.push(tomYLine(140, Y(v), 700, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(134, Y(v) + 4, `${v === 0 ? '0' : v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(134, 74, 'N', 9.5, c410.mid, 'end'))
  // 600 rpm bars
  g.push(tomYRect(140, Y(1973.920880), 56, 360 - Y(1973.920880), c410.teal, c410.ink, 1))
  g.push(tomYHalo(168, 338, '1973.920880 N', 9.5, c410.tealInk))
  g.push(tomYRect(232, 357, 56, 3, c410.amber, c410.ink, 1))
  g.push(tomYHalo(260, 344, '493.480220 N', 9.5, c410.amber))
  // 3000 rpm bars
  g.push(tomYRect(452, Y(49348.022005), 56, 360 - Y(49348.022005), c410.teal, c410.ink, 1))
  g.push(tomYHalo(480, 84, '49348.022005 N', 9.5, c410.tealInk))
  g.push(tomYRect(552, Y(12337.005501), 56, 360 - Y(12337.005501), c410.amber, c410.ink, 1))
  g.push(tomYHalo(580, 282, '12337.005501 N', 9.5, c410.amber))
  g.push(tomYHalo(210, 380, '600 rpm', 10, c410.ink))
  g.push(tomYHalo(530, 380, '3000 rpm', 10, c410.ink))
  // the ×25 arrow
  g.push(tomYArrow(350, 240, 445, 150, c410.red, 2.4))
  g.push(tomYHalo(340, 132, '×25 EXACT', 10.5, c410.red))
  g.push(tomYHalo(340, 148, '×5 speed → ×25 force (the square law)', 9.5, c410.red))
  g.push(tomYHalo(230, 398, 'the 600 rpm bars are nearly invisible at this scale — that IS the story', 9.5, c410.mid))
  g.push(tomYPill(400, 418, '×2 speed is ×4 force; ×5 speed is ×25 EXACT force — every term carries ω²', 10.5))
  return tomYSvg(800, 440, 'Solution figure: the speed-squared ladder. At 600 rpm the force ceilings are 1973.920880 and 493.480220 newtons, barely visible at this scale; at 3000 rpm they are 49348.022005 and 12337.005501 newtons — five times the speed multiplies the force twenty-five times EXACT, because every term carries omega squared.', g)
}

export const lessonTom802: Lesson = {
  id: 'tom-reciprocating-primary-secondary',
  number: '8.2',
  title: 'Reciprocating Engines: Primary and Secondary',
  concepts: [
    'the reciprocating mass',
    'the obliquity ratio',
    'the primary force',
    'the secondary force',
    'the shaking force',
    'the inline-4 ledger',
    'the force and couple polygons',
    'the speed-squared law',
  ],
  objectives: [
    'read the slider-crank’s honest acceleration a = r·ω²(cos θ + cos 2θ/n) and split it into its primary and secondary pieces',
    'price the primary and secondary force ceilings of engine E8 (1973.920880 N and 493.480220 N) and sample both curves at any crank angle',
    'run the four-polygon ledger on the inline-4 (forces and couples at both frequencies) and state its 41800.677463 N secondary verdict',
    'apply the speed-squared law to re-price any engine at any speed and argue why the secondary rules at high rpm',
  ],
  prerequisites: ['tom-two-plane-correction'],
  sources: [
    'eng-tm-ch08-reciprocating-ground',
    'eng-tm-ch08-wiki-engine-balance',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Seat 8.1 balanced spinning iron. We drew two polygons. We closed them with correction masses. The shaft forgave us and ran quiet. Today the piston walks in and refuses the same favor. Here is the honest picture. A piston does not glide in a circle. It runs up a bore. It stops dead at the top. It turns around. It runs down. It stops dead again at the bottom. It turns around AGAIN. Two stop-and-turns every revolution. A swing wants one push per pass. This thing wants a push at the top and another at the bottom — two pushes per turn, at two different rhythms. A jack-in-the-box springs with the same stubborn energy. Every stop and every turn is an acceleration. Every acceleration is a force. So the piston pushes on the engine twice per turn — once at crank speed, and once at DOUBLE speed. Those two pushes have names. This seat names them, sizes them, and follows them into a four-cylinder engine.' },
    { kind: 'para', text: 'Our engine for the whole seat is one honest cylinder. Call it E8. It carries a **reciprocating mass** — the piston plus every part that stops and turns with it. In our register that is m = 5 kg. The crank radius is r = 0.10 m. The rod length is l = 0.40 m. The crank turns at N = 600 rpm, so ω = 62.831853 rad·s⁻¹ and ω² = 3947.841760. Every number in this seat rides scripts/pin_check_tm8.py, checked at engine truth, with g = 9.81 for anything that weighs. Keep two numbers warm. First, r·ω² = 394.784176 m·s⁻² — the acceleration the crank alone would hand the piston. Second, m·r·ω² = 1973.920880 N — the push the piston carries at full crank speed. Both will return with jobs to do. Seat 8.1 taught the craft of polygons. This seat asks where the polygons run out — and prices, honestly, what remains.' },
    { kind: 'figure', caption: 'fig 8.2.1 — the slider-crank of engine E8: crank circle r = 0.10 m, rod l = 0.40 m, piston riding the bore axis between TDC (θ = 0°) and BDC (θ = 180°); the obliquity ratio n = l/r = 4 EXACT.', svg: tomYF1() },
    { kind: 'heading', text: 'The piston’s motion' },
    { kind: 'para', text: 'Guess first, the way the old books did. If the rod were infinitely long, the piston would slide exactly with the crank’s shadow: one clean cosine, out and back, once per turn. Our rod is not infinitely long. It is l = 0.40 m long, and it leans. When the crank stands at 90°, the rod still points down the bore at a slant. The piston sits slightly BELOW the crank’s shadow — closer to the crank than the cosine promised. Fig 8.2.1 shows the linkage at just such a moment. That shortfall is tiny. But the crank visits it TWICE every turn — once at 90°, once at 270°. A motion that dips twice per turn is not a pure cosine. It is a cosine PLUS a faster, smaller ripple riding on it. Draw the honest motion and you can see the ripple with your own eyes.' },
    { kind: 'para', text: 'One number measures the lean: the **obliquity ratio** — how LONG the rod is compared with how BIG the crank is. It is n = l/r. Our rod is 0.40 m on a 0.10 m crank, so n = 4 EXACT. The honest acceleration along the bore is a = r·ω²(cos θ + cos 2θ/n). Read it as two terms. The first, r·ω²·cos θ, is the cosine the infinite rod would give: at our speed the base is r·ω² = 394.784176 m·s⁻². The second, (r·ω²/n)·cos 2θ, is the rod’s correction — four times smaller here, but running at DOUBLE frequency. At top dead center (θ = 0) both terms peak together. The piston’s acceleration there is a_max = 493.480220 m·s⁻² — exactly (F_P + F_S)/m, as we will check below. Think of the moment the piston lands on a **trampoline** at the top of its stroke: a surface that stops you and throws you back. Both pushes arrive at once at that instant.' },
    { kind: 'para', text: 'Those two terms deserve their names now, because everything after this rides them. The **primary force** piece is r·ω²·cos θ. It runs at crank speed — once per revolution. The **secondary force** piece is (r·ω²/n)·cos 2θ. It runs at double speed — twice per revolution — and it is 1/n times the size of the primary. With n = 4, the secondary is one QUARTER of the primary. Multiply either piece by the mass m = 5 kg and it becomes a force. The primary force will peak at 1973.920880 N. The secondary force will peak at 493.480220 N. Small numbers? At 600 rpm, already not small. At road speeds they become brutal — we will price that soon. First, watch the two pieces breathe on one chart, fig 8.2.2.' },
    { kind: 'figure', caption: 'fig 8.2.2 — the acceleration ledger of E8 over one turn: the primary cosine r·ω²·cos θ (amplitude 394.784176 m·s⁻²), the secondary ripple (r·ω²/n)·cos 2θ (amplitude 98.696044 m·s⁻²), and their sum peaking at 493.480220 m·s⁻² at TDC (θ = 0°), with BDC (θ = 180°) marked.', svg: tomYF2() },
    { kind: 'callout', tone: 'definition', title: 'The obliquity ratio, formally and in five-year-old words', text: 'The obliquity ratio n is the ratio of the connecting-rod length to the crank radius, n = l/r. Because the rod is finite, the piston displacement is not a pure cosine: it carries a second harmonic of relative amplitude 1/n, which is why the reciprocating acceleration is a = r·ω²(cos θ + cos 2θ/n). In five-year-old words: the rod is lazy. It pushes sideways a little instead of straight down the bore. That crooked push is where the second wobble comes from. A long lazy rod (big n) makes the wobble small. A short stubby rod (small n) makes it loud.' },
    { kind: 'heading', text: 'The primary force' },
    { kind: 'para', text: 'Now multiply by the mass — that is all a force ever asks. The primary acceleration r·ω²·cos θ belongs to m = 5 kg of reciprocating iron, so the primary force is F_P(θ) = m·r·ω²·cos θ. Its ceiling is the register’s proudest number so far: F = m·r·ω² = 1973.920880 N at θ = 0°, and the same size again (pointing the other way) at θ = 180°. At θ = 90° and 270° it is exactly zero. Check the samples. At θ = 60° the primary carries 986.960440 N — half the ceiling, because cos 60° = 0.5. At θ = 45° it carries 1395.772840 N. The whole curve is one clean cosine, and fig 8.2.3 draws it. It breathes once per revolution: +ceiling, zero, −ceiling, zero, back to +ceiling.' },
    { kind: 'para', text: 'Notice WHERE this force lives. It acts only along the line of stroke — the bore. The piston cannot push sideways; the bore guides it. So the shake is a push-pull along one line: forward toward the cylinder head, then backward toward the crank, trading direction every half turn. And the piston does not push the air. It pushes through the pin, along the crooked rod, into the bearings and the crankcase — the engine block FEELS it. Set the engine on a soft bed and the bed thumps once per revolution, like a washing-machine drum with one heavy towel inside. That thump is the **shaking force** arriving at the frame — the force the whole engine hands to whatever holds it. The primary part is the biggest single shake the one-cylinder engine owns.' },
    { kind: 'figure', caption: 'fig 8.2.3 — the primary force curve of E8: F_P(θ) = 1973.920880·cos θ N along the bore; peaks +1973.920880 N at θ = 0° and −1973.920880 N at θ = 180°; exact zeros at θ = 90° and 270°; the bore direction arrow shows the one line the push lives on.', svg: tomYF3() },
    { kind: 'heading', text: 'The secondary force' },
    { kind: 'para', text: 'The secondary force is the small fast twin. Multiply the secondary acceleration by the same mass: F_S(θ) = (F/n)·cos 2θ. With n = 4, its ceiling is one QUARTER of the primary’s: F/n = 493.480220 N. Its rhythm is the giveaway: cos 2θ completes TWO full cycles per revolution. The primary peaks at θ = 0° and 180° only. The secondary peaks at θ = 0°, 90°, 180° AND 270° — four peaks per turn, alternating sign. At θ = 90°, where the primary is zero, the secondary alone carries −493.480220 N. At θ = 45° and 135° it crosses zero. At θ = 60° it carries −246.740110 N. Twice the frequency, a quarter the size. Hold onto that pair of facts; the quiz will ask for both.' },
    { kind: 'para', text: 'The full sample ledger of engine E8, one line per angle. θ = 0°: F_P 1973.920880 N, F_S +493.480220 N, total 2467.401100 N. θ = 60°: F_P 986.960440 N, F_S −246.740110 N. θ = 90°: F_P 0 N, F_S −493.480220 N. θ = 45°: F_P 1395.772840 N, F_S 0 N. Read the signs honestly. At θ = 60° and 90° the secondary points BACKWARD — it fights the direction the piston was heading, mid-turn. And both forces ride the SAME line: the bore. No sideways component. No couple about the crank. Nothing sneaky. One axis, two frequencies — that is the complete one-cylinder story. Fig 8.2.4 stacks the two curves so you can watch them add.' },
    { kind: 'figure', caption: 'fig 8.2.4 — the two forces on one axis: F_P dashed (1973.920880 N ceiling) and F_S (493.480220 N ceiling, twice the frequency) adding to the total. The total peaks at 2467.401100 N (θ = 0°) and sags to −493.480220 N at θ = 90°, where the primary has vanished; the secondary’s zero crossing at θ = 45° is marked.', svg: tomYF4() },
    { kind: 'callout', tone: 'theorem', title: 'The shaking force ledger', text: 'The shaking force of a single reciprocating mass is F_shake(θ) = m·r·ω²(cos θ + cos 2θ/n), directed along the line of stroke. It carries two frequencies. The primary runs at crank frequency with amplitude m·r·ω². The secondary runs at twice crank frequency with amplitude m·r·ω²/n — sized 1 and 1/n. In five-year-old words: the engine thumps its bed once per turn, and then thumps again twice per turn. The second thump is small but fast — and small-but-fast is exactly the kind of shake a mount hates most.' },
    { kind: 'heading', text: 'The speed-squared law' },
    { kind: 'para', text: 'Every term in the ledger carries ω². Not ω. Not ω³. The square. So the law of speeds is brutal and simple: double the speed and the forces QUADRUPLE. Our register prices it. Spin E8 from 600 rpm to 3000 rpm — five times the speed. ω grows from 62.831853 rad·s⁻¹ to 314.159265 rad·s⁻¹. ω² grows ×25 EXACT. The primary ceiling becomes 49348.022005 N. The secondary ceiling becomes 12337.005501 N. Nearly fifty kilonewtons of primary thump, arriving once per turn, and over twelve kilonewtons of secondary thump arriving four times per turn. Both grew by the same ×25 EXACT factor, because both carry ω².' },
    { kind: 'para', text: 'So why do engineers say the SECONDARIES rule at speed? Because of what can be done about each. The primary is a once-per-turn force. A counterweight riding the crank can fight it: a spinning weight aims its own once-per-turn pull straight against it. The secondary is twice-per-turn, and no counterweight on the crank can chase a rhythm twice its own. Its relative size stays 1/n — one quarter here — but its ABSOLUTE numbers exploded ×25: from 493.480220 N to 12337.005501 N. The fraction stayed. The base grew. That is the whole tragedy of the secondary in one sentence. Balancing gear that lives on the crank is deaf to double speed — and double speed is where the pain lives.' },
    { kind: 'para', text: 'Feel it in the vehicle you already know. At idle, a single-cylinder engine rocks gently: the primary thump is soft, and the secondary is a shiver at the 493.480220 N scale. On the highway, the same engine at five times the speed hits its mounts with ×25 the force. The gentle rock becomes a drum roll. This is why small engines shake politely at idle and buzz your teeth loose at speed. It is also why engine mounts are tuned for the SECONDARY’s frequency, not the primary’s. The speed-squared law is not a curiosity. It is the reason engine bays look the way they do.' },
    { kind: 'heading', text: 'Four cylinders at once: the inline-4 ledger' },
    { kind: 'para', text: 'One cylinder thumps. Four cylinders can conspire to hush each other — or to gang up. Our four-cylinder register is called I4. Four identical cylinders stand in a row, spacing a = 0.12 m. Each carries m = 2 kg reciprocating at r = 0.045 m, so m·r = 0.09 EXACT per cylinder. The rod ratio is n = 3.4, and the crank spins at N = 6000 rpm: ω = 628.318531 rad·s⁻¹, ω² = 394784.176036. The crank throws stand at 0°, 180°, 180°, 0° — cylinders 1 and 4 throw up together, cylinders 2 and 3 throw down together. Firing order 1-3-4-2, one power stroke every 180° of the 720° cycle. The arms from cylinder 1 are 0, 1a, 2a, 3a: 0, 0.12, 0.24, 0.36 m. Now run all four ledgers at once — forces AND couples, primary AND secondary. Four polygons, exactly as promised.' },
    { kind: 'para', text: 'The primary ledgers first. The four primary forces are m·r·ω²·cos θ_i, with θ_i = 0°, 180°, 180°, 0°. The cosines are +1, −1, −1, +1. Sum: +1 − 1 − 1 + 1 = 0 EXACT. The primary force polygon closes. Now the primary couples, with arms 0, 0.12, 0.24, 0.36 m. Each cylinder contributes its arm times its cos θ. In units of m·r·ω²·a the sum reads 0·(+1) − 0.12 − 0.24 + 0.36·(+1) = 0 EXACT. The primary couple polygon closes too. Seat 8.1’s craft works perfectly here: the big primary pushes, each 35530.575843 N per cylinder, cancel cylinder-against-cylinder. The rocking moments cancel arm-against-arm. Both primary polygons shut. The engine’s once-per-turn personality is perfectly, exactly, beautifully quiet.' },
    { kind: 'para', text: 'The secondary ledgers tell the other half of the story. The secondary force of cylinder i is m·r·(ω²/n)·cos 2θ_i. The angles double: 2θ_i = 0°, 360°, 360°, 0°. Every cosine is +1. So Σcos 2θ = 1 + 1 + 1 + 1 = 4 EXACT. All four pistons peak their secondary force TOGETHER — up the bore, at the same instant, four times per revolution. Per cylinder the secondary peak is 10450.169366 N, and the four add straight through the engine’s center: 4 × 10450.169366 = 41800.677463 N of pure secondary shaking force. Fig 8.2.5 draws the crank line and its four stubborn arrows; fig 8.2.6 stacks the build-up on one scale. The secondary couples about the center: the arms −1.5a, −0.5a, +0.5a, +1.5a meet four EQUAL forces. Their sum (−1.5 − 0.5 + 0.5 + 1.5) = 0 EXACT. So here is the honest sentence of the inline-4. It buys perfect primary balance — forces AND couples, 0 EXACT — and pays with 41800.677463 N of secondary shake through the center. The world knows this bill by its sound: the famous inline-4 hum.' },
    { kind: 'figure', caption: 'fig 8.2.5 — the inline-4 crank line: throws 0°/180°/180°/0° on arms 0/0.12/0.24/0.36 m. Primary forces (+35530.575843 N on cylinders 1 and 4, −35530.575843 N on 2 and 3) cancel exactly. The four secondary arrows (10450.169366 N each) all point the same way, adding to 41800.677463 N through the center.', svg: tomYF5() },
    { kind: 'figure', caption: 'fig 8.2.6 — the secondary build-up, both strips at one scale: four slices of 10450.169366 N stack to the 41800.677463 N total, while the per-cylinder primary peak 35530.575843 N appears as equal-and-opposite bars summing to 0 EXACT.', svg: tomYF6() },
    { kind: 'callout', tone: 'insight', title: 'Why the polygons of seat 8.1 cannot save the piston', text: 'Seat 8.1’s polygons worked because a rotating mass pushes outward once per turn, in a direction the crank angle controls completely. The reciprocating mass is not a rotating mass. Its force changes with θ as cos θ AND cos 2θ — two rhythms at once. It always acts along the fixed bore, never tangentially. Arrange the crank throws however you like on a single crank circle. You are choosing signs and angles for cos θ_i. But the secondary ledger reads cos 2θ_i — and doubling the angles scrambles every arrangement that balanced the primary. No arrangement of throws on a single crank cancels a nonzero Σcos 2θ while keeping the firing even. The 41800.677463 N residue is honest and structural. It is not an arithmetic slip; it is the shape of the machine.' },
    { kind: 'heading', text: 'The inline-3 glance' },
    { kind: 'para', text: 'One glance sideways, because examiners love the three-cylinder cousin. The inline-3 register: three equal throws at 0°, 120°, 240°, arms 0, 1a, 2a, equal masses. The primary cosines are +1, −0.5, −0.5 — sum 0 EXACT. The doubled angles are 0°, 240°, 480°, and their cosines are +1, −0.5, −0.5 again — sum 0 EXACT. BOTH force polygons close, at both frequencies. But the primary COUPLE lives. Each force acts at its own arm. The arms 0, 1a, 2a against those cosines leave a couple of magnitude √3 = 1.732051 times m·r·ω²·a. Price it at the I4 numbers (m·r = 0.09, a = 0.12 m, ω² = 394784.176036): 7384.891510 N·m. That is a real rocking moment, end-to-end, once per turn. The secondary couple about the center carries −1.5 units of m·r·(ω²/n)·a: 1881.030486 N·m physical, smaller and faster.' },
    { kind: 'para', text: 'So the inline-3 trades differently from the inline-4. The inline-4 killed both primary polygons and both secondary couples, and paid with a pure secondary FORCE. The inline-3 kills both FORCE polygons — primary AND secondary, 0 EXACT. It pays with couples. The primary couple rocks the engine end-to-end: 7384.891510 N·m. The secondary couple wobbles at double speed: 1881.030486 N·m. Three cylinders cannot sit symmetrically about their own middle, so moments survive even when forces die. Every arrangement trades force balance against couple balance. The ledger never closes for free. That is the deep grammar of this chapter. Balance is bookkeeping, and every page has a residual somewhere. Your job as an engineer is to choose WHERE the residual lives: a straight push the mounts swallow, or a rock they must span.' },
    { kind: 'heading', text: 'The ledger handed on' },
    { kind: 'para', text: 'Pin the seat’s ledger before we hand it on. Engine E8: the primary ceiling 1973.920880 N. The secondary ceiling 493.480220 N — one quarter of it, at twice the frequency, peaking at θ = 0°, 90°, 180°, 270°. The acceleration ceiling 493.480220 m·s⁻² at TDC, both pieces peaking together. The speed-squared law: ×5 in speed is ×25 EXACT in force — 49348.022005 N and 12337.005501 N at 3000 rpm. The inline-4 recipe: run four ledgers (primary forces, primary couples, secondary forces, secondary couples); three close 0 EXACT and one closes on 41800.677463 N. The inline-3 glance: all forces die, and the primary couple survives at 7384.891510 N·m. And the discipline itself — two frequencies, times force AND couple — is the recipe you will carry into every multi-cylinder question you ever meet.' },
    { kind: 'para', text: 'One honest question remains, and it is the doorway to seat 8.3. The inline-4’s secondary force of 41800.677463 N will not cancel by clever throws — the polygons said so. But engineers are not helpless. They built a partial answer: counter-rotating balance shafts spinning at TWICE crank speed. Their masses are timed to meet the secondary force and eat part of it. How much should you cancel? All of it costs friction, weight and money — and the mounts only need the shake reduced, not murdered. So the real question is a fraction. If you cannot cheaply cancel ALL of the piston’s force, how much SHOULD you cancel — and where does the rest go? Seat 8.3 answers with the fraction c. Bring the two ceilings with you. You will need both.' },
    { kind: 'terms', items: [
      { term: 'the reciprocating mass', def: 'the piston plus every part that stops and turns with it (m = 5 kg in E8, 2 kg per cylinder in I4). Unlike a rotating mass it never travels a circle, so its force is not a rotating vector. It acts along the bore only, switching sign every half turn. That is why it needs two frequencies (cos θ and cos 2θ) to describe it.' },
      { term: 'the obliquity ratio', def: 'n = l/r, rod length over crank radius (E8: n = 4 EXACT; I4: n = 3.4). It sizes the second harmonic: the secondary carries relative amplitude 1/n — one quarter of the primary at n = 4. Longer rods shrink it: n = 3 gives a 657.973627 N ceiling, n = 6 gives 328.986813 N.' },
      { term: 'the primary force', def: 'F_P(θ) = m·r·ω²·cos θ along the bore, at crank frequency. E8 ceiling: 1973.920880 N (= 200π²) at θ = 0° and 180°, exact zeros at 90° and 270°. In the inline-4 each cylinder peaks at 35530.575843 N and the four cancel: Σcos θ = 0 EXACT, primary couples 0 EXACT.' },
      { term: 'the secondary force', def: 'F_S(θ) = (F/n)·cos 2θ along the bore, at TWICE crank frequency, 1/n of the primary’s size. E8 ceiling 493.480220 N (= 50π²), peaking at θ = 0°, 90°, 180°, 270°; −493.480220 N mid-turn at θ = 90°; zero crossings at 45°/135°. In the inline-4 all four cylinders peak together: 4 × 10450.169366 = 41800.677463 N.' },
      { term: 'the shaking force', def: 'the total force the reciprocating mass hands to the frame: F_shake(θ) = m·r·ω²(cos θ + cos 2θ/n) along the line of stroke. E8’s total at θ = 0° is 2467.401100 N; at 3000 rpm the ceilings explode ×25 EXACT to 49348.022005 N and 12337.005501 N.' },
      { term: 'the force polygon', def: 'the head-to-tail walk of forces at one frequency. The reciprocating engine needs TWO of them: a primary polygon in cos θ and a secondary polygon in cos 2θ. The inline-4’s primary polygon closes 0 EXACT; its secondary polygon closes on the nonzero resultant 41800.677463 N.' },
      { term: 'the couple polygon', def: 'the same walk in force × arm, checked at a reference plane. The inline-4’s primary couples (arms 0/0.12/0.24/0.36 m) close 0 EXACT, and its secondary couples about the center close 0 EXACT. The inline-3 instead keeps a primary couple of √3 = 1.732051 × m·r·ω²·a = 7384.891510 N·m, plus a secondary couple of 1881.030486 N·m.' },
      { term: 'the inline-4 result', def: 'throws 0°/180°/180°/0°, firing order 1-3-4-2. Primary forces 0 EXACT. Primary couples 0 EXACT. Secondary couples 0 EXACT about the center. And secondary forces Σcos 2θ = 4 EXACT: 41800.677463 N through the center. Perfect primary balance, paid in secondary shake — the famous inline-4 hum.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 8.2', items: [
      { q: 'The secondary force of engine E8 differs from its primary force in two ways. Which pair is right?', options: ['it acts sideways across the bore, at the same frequency as the crank', 'it is bigger than the primary, at half the crank frequency', 'it acts along the bore, at the same frequency, with half the size', 'it acts along the bore, at TWICE the crank frequency, with 1/n of the size — one quarter here', 'it acts along the bore at twice the frequency with DOUBLE the primary’s size'], answer: 3, explain: 'The secondary is (F/n)·cos 2θ: same line (the bore), double frequency, 1/n the size — with n = 4 that is 493.480220 N against 1973.920880 N, exactly one quarter. Option A invents a sideways component the bore forbids; option B inverts both size and frequency; option C halves the size and forgets the frequency doubling; option E doubles the size — backwards, since 1/n divides.' },
      { q: 'Where does the PRIMARY force of a single cylinder peak, and where is it zero?', options: ['it peaks at θ = 0° and 180° (top and bottom dead center) and is zero at 90° and 270°', 'it peaks at θ = 90° and 270°, zero at 0° and 180°', 'it peaks four times per turn, at θ = 0°, 90°, 180° and 270°', 'it peaks at θ = 45° and 135° only, and never passes through zero', 'it never peaks — it is constant along the bore'], answer: 0, explain: 'F_P = m·r·ω²·cos θ peaks wherever |cos θ| = 1: at θ = 0° (+1973.920880 N) and θ = 180° (−1973.920880 N), and dies wherever cos θ = 0: 90° and 270°. Option B confuses the primary with the secondary’s mid-turn behavior; option C describes the SECONDARY’s four peaks per turn; option D is wrong because at θ = 45° the primary carries 1395.772840 N and it crosses zero at 90°/270°; option E forgets the cosine entirely.' },
      { q: 'The inline-4 with throws 0°/180°/180°/0° has exactly ONE unbalance left. Which ledger is it?', options: ['the primary forces — Σcos θ does not close', 'the secondary couples about the center', 'the secondary FORCE — 4 × 10450.169366 = 41800.677463 N through the center, with forces and couples otherwise 0 EXACT', 'the primary couple — the arms 0/0.12/0.24/0.36 m leave a rocking moment', 'nothing at all — the inline-4 is perfectly balanced at every frequency'], answer: 2, explain: 'The doubled throw angles are 0°, 360°, 360°, 0°, every cosine is +1, so Σcos 2θ = 4 EXACT and the four secondary peaks add through the center to 41800.677463 N. Every other ledger closes: primary forces Σcos θ = 0 EXACT, primary couples 0 EXACT, secondary couples 0 EXACT about the center. Option A names the inline-4’s greatest success, not its failure; option B misses that the symmetric arms cancel the secondary moments; option D is the inline-3’s disease, not the inline-4’s; option E is the myth the 41800.677463 N bill debunks — the famous inline-4 hum is real.' },
      { q: 'E8 spins from 600 rpm to 3000 rpm. What happens to its two force ceilings?', options: ['they grow ×5, matching the speed', 'they stay fixed — forces do not care about speed', 'they grow ×25 EXACT — speed ×5 squares into force: 49348.022005 N primary, 12337.005501 N secondary', 'the primary grows ×25 but the secondary stays at 493.480220 N', 'they shrink — a faster engine balances itself'], answer: 2, explain: 'Every term carries ω². Five times the speed multiplies ω by 5 and ω² by 25 EXACT, so BOTH ceilings grow ×25 together: 1973.920880 → 49348.022005 N and 493.480220 → 12337.005501 N. Option A forgets the square; option B forgets physics; option C tells only half the story — the secondary grows ×25 too, keeping its 1/n share; option E has it exactly backwards, which is precisely why secondaries rule high-rpm design.' },
      { q: 'The inline-3 (throws 0°/120°/240°, equal masses, arms 0/1a/2a) leaves what unbalanced?', options: ['both force polygons — the primary and secondary forces survive', 'the COUPLES — the forces die 0 EXACT at both frequencies, but a primary couple of 1.732051·m·r·ω²·a (7384.891510 N·m at the I4 numbers) and a secondary couple of 1881.030486 N·m survive', 'only the secondary force — 41800.677463 N through the center', 'nothing — three throws at 120° balance everything, couples included', 'the primary force only — the secondary dies'], answer: 1, explain: 'The cosines at 0°/120°/240° are +1, −0.5, −0.5 (sum 0), and the doubled angles 0°/240°/480° give +1, −0.5, −0.5 again (sum 0 EXACT) — both FORCE polygons close. But arms 0/1a/2a cannot sit symmetrically about the middle, so the couples survive: primary √3 = 1.732051 × m·r·ω²·a = 7384.891510 N·m, secondary −1.5 units = 1881.030486 N·m. Option A contradicts the zero sums; option C is the inline-4’s bill, not the inline-3’s; option D is the force-polygon optimism the couple ledger corrects; option E gets the survivors exactly backwards.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 8.2', sets: [
      { level: 'L1', questions: [
        { q: 'Engine E8 runs at N = 600 rpm. Compute the primary force F_P and the secondary force F_S at θ = 0° (top dead center), and the total shaking force there.',
          solution: [
            'Sol. Both formulas need the speed constants: ω = 62.831853 rad·s⁻¹, so ω² = 3947.841760, and the base is m·r·ω² = 5 × 0.10 × 3947.841760 = 1973.920880 N.',
            'Now, at θ = 0° the primary is F_P = 1973.920880 × cos 0° = 1973.920880 N, pointing up the bore toward the head.',
            'So, the secondary is F_S = (1973.920880/4) × cos 0° = 493.480220 N, pointing the SAME way — at TDC the two thumps gang up.',
            'Hence the total shaking force at θ = 0° is 1973.920880 + 493.480220 = 2467.401100 N, all of it along the line of stroke.',
            '∴ F_P = 1973.920880 N, F_S = +493.480220 N, total 2467.401100 N at θ = 0°.',
          ], answer: 'F_P 1973.920880 N + F_S 493.480220 N = 2467.401100 N along the bore at TDC — the engine’s biggest single thump.' },
        { q: 'Price the two forces at the crossover angles: F_P at θ = 60° and F_S at θ = 45° — and say what the secondary’s zero crossings at 45°/135° tell you about its frequency.',
          solution: [
            'Sol. Each force is its ceiling times its cosine: F_P = 1973.920880·cos θ and F_S = 493.480220·cos 2θ.',
            'Now, at θ = 60°: cos 60° = 0.5, so F_P = 1973.920880 × 0.5 = 986.960440 N — half the primary ceiling.',
            'So, at θ = 45°: cos 2θ = cos 90° = 0, so F_S = 0 N exactly — a dead crossing while the primary still pushes 1395.772840 N.',
            'The secondary also crosses zero at θ = 135°, 225° and 315° — four zero crossings per turn, where the primary has only two.',
            'Hence the crossing census is the frequency fingerprint: twice as many crossings means twice the frequency.',
            '∴ F_P(60°) = 986.960440 N; F_S(45°) = 0 N — four zero crossings per turn betray the secondary’s double frequency.',
          ], answer: 'F_P = 986.960440 N at 60°; F_S = 0 N at 45° — the secondary crosses zero four times per turn, which is the fingerprint of its double frequency.' },
        { q: 'Show that the piston’s acceleration peaks at top dead center, and price it from a = r·ω²(cos θ + cos 2θ/n). Why do both pieces peak together there?',
          solution: [
            'Sol. The two pieces are r·ω²·cos θ (amplitude 394.784176 m·s⁻²) and (r·ω²/n)·cos 2θ (amplitude 98.696044 m·s⁻²).',
            'Now, at θ = 0°: cos 0° = 1 for BOTH pieces — they peak simultaneously, so a_max = 394.784176 × (1 + 1/4) = 493.480220 m·s⁻².',
            'So, the peak equals (F_P + F_S)/m EXACT: 2467.401100/5 = 493.480220 m·s⁻² — the force ledger and the acceleration ledger agree.',
            'At BDC (θ = 180°) the cosines disagree: cos 180° = −1 but cos 360° = +1, so the pieces partially cancel and the acceleration is smaller.',
            'Hence TDC is the trampoline moment: the piston lands, stops, and turns with both pushes arriving at once.',
            '∴ a_max = 493.480220 m·s⁻² at θ = 0° — both pieces peak together at TDC, and the value is (F_P + F_S)/m EXACT.',
          ], answer: 'a_max = 493.480220 m·s⁻² at TDC — both cosines peak together there (the value is (F_P + F_S)/m EXACT); at BDC the pieces partially cancel.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Shorten the rod: rebuild E8 with l = 0.30 m so n = 3. Compute the new secondary ceiling and the new total shaking force at θ = 0°.',
          solution: [
            'Sol. The primary never notices the rod: F = m·r·ω² = 1973.920880 N stands.',
            'Now, the secondary ceiling is F/n: with n = 3 it is 1973.920880/3 = 657.973627 N — bigger than the n = 4 value of 493.480220 N.',
            'So, at θ = 0° both forces peak together: the total is 1973.920880 + 657.973627 = 2631.894507 N.',
            'The stubbier rod crooks harder, so the second harmonic grew: the TDC thump is heavier at the same speed.',
            'Hence 1/n bites hardest when n is small — the short rod is the loud rod.',
            '∴ n = 3: F_S max 657.973627 N; total at 0° 2631.894507 N.',
          ], answer: 'F_S max = 657.973627 N (was 493.480220 N); total at θ = 0° = 2631.894507 N — the shorter rod grew the secondary.' },
        { q: 'Lengthen the rod: rebuild E8 with l = 0.60 m so n = 6. Compute the secondary ceiling and the total at θ = 0°, and confirm the primary is untouched.',
          solution: [
            'Sol. Same primary ledger as always: m·r·ω² = 1973.920880 N, independent of n.',
            'Now, the secondary ceiling is F/n = 1973.920880/6 = 328.986813 N — one sixth of the primary.',
            'So, the total at θ = 0° is 1973.920880 + 328.986813 = 2302.907694 N.',
            'The secondary’s relative share fell from 1/4 to 1/6: a longer, lazier rod crooks less, so the second harmonic shrinks.',
            'Hence the design dial works both ways: n = 3 gave 657.973627 N, n = 4 gives 493.480220 N, n = 6 gives 328.986813 N.',
            '∴ n = 6: F_S max 328.986813 N; total at 0° 2302.907694 N; the primary stays 1973.920880 N.',
          ], answer: 'F_S max = 328.986813 N, total at θ = 0° = 2302.907694 N, primary unchanged at 1973.920880 N — longer rod, quieter secondary.' },
        { q: 'State the design read: what does the obliquity ratio buy the designer, and what does it cost? Ground both sides in your n = 3, 4, 6 numbers.',
          solution: [
            'Sol. The dial is n = l/r, and the secondary ceiling moves as 1/n.',
            'Now, the gains: n = 3 → 657.973627 N; n = 4 → 493.480220 N; n = 6 → 328.986813 N. Longer rods shrink the secondary thump monotonically.',
            'The primary ledger never moves — 1973.920880 N at every n — so the rod length trades ONLY against the fast wobble.',
            'So, the cost: a long rod makes the engine TALLER — l = 0.60 m against 0.30 m doubles the rod’s reach below the crank. That grows block height, weight, and the side-loads at the cylinder wall.',
            'Hence packaging votes too: the designer picks the smallest n the secondary budget allows, not the largest n the imagination allows.',
            '∴ Longer rods shrink the secondary (1/n: 657.973627 → 493.480220 → 328.986813 N) at the price of a taller, heavier block — a trade, never a free lunch.',
          ], answer: 'The obliquity ratio trades secondary force against engine height: n = 3/4/6 give secondary ceilings 657.973627/493.480220/328.986813 N while the primary stays 1973.920880 N — longer is quieter but taller.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The speed law: E8 spins from 600 rpm to 3000 rpm. Price both force ceilings at 3000 rpm, show the growth factor, and state the law.',
          solution: [
            'Sol. Speed ×5 multiplies ω by 5: ω grows 62.831853 → 314.159265 rad·s⁻¹.',
            'Now, every force carries ω², and 5² = 25 — the growth is ×25 EXACT.',
            'So, the primary ceiling: 1973.920880 × 25 = 49348.022005 N; the secondary ceiling: 493.480220 × 25 = 12337.005501 N.',
            'Both grew by the same factor — the 1/n ratio between them survives the speed change untouched.',
            'Hence the law: force grows with the SQUARE of speed — ×2 speed is ×4 force, ×5 speed is ×25 force.',
            '∴ At 3000 rpm: F_P max 49348.022005 N, F_S max 12337.005501 N — ×25 EXACT on both.',
          ], answer: 'F_P max 49348.022005 N and F_S max 12337.005501 N at 3000 rpm — ×25 EXACT on both, because force rides ω².',
          figures: [{ caption: 'the speed-squared ladder: at 600 rpm the ceilings are 1973.920880 N and 493.480220 N, nearly invisible at this scale; at 3000 rpm they are 49348.022005 N and 12337.005501 N — ×5 speed, ×25 EXACT force', svg: tomYS2() }] },
        { q: 'Both ceilings grew ×25 EXACT. So why do engineers say the SECONDARY matters more at speed? Answer with the numbers, not slogans.',
          solution: [
            'Sol. Compare what changed with what did not: the ratio and the absolutes.',
            'Now, the relative share never moved: F_S/F_P = 1/n = 1/4 at 600 rpm AND at 3000 rpm — 12337.005501 is still one quarter of 49348.022005.',
            'So, the ABSOLUTE numbers exploded: the secondary grew from 493.480220 N to 12337.005501 N — over twelve kilonewtons arriving FOUR times per revolution.',
            'And nothing riding the crank can fight it: a counterweight spins once per turn, while the secondary thumps twice per turn — the cure is deaf to the disease.',
            'Hence the fraction stayed but the base grew ×25, and the un-fightable part grew with it: that is what the secondaries-rule-at-speed slogan means.',
            '∴ Same 1/n share, ×25 EXACT bigger base, no crank-borne cure — the secondary’s absolute growth is why it rules at speed.',
          ], answer: 'The secondary’s relative share stays 1/n (one quarter), but its absolute force explodes ×25 EXACT to 12337.005501 N — and no crank-speed counterweight can chase its twice-per-turn rhythm.' },
        { q: 'Price the shaking force of E8 at θ = 90° and 600 rpm, and interpret the sign honestly.',
          solution: [
            'Sol. At θ = 90° the primary is F_P = 1973.920880 × cos 90° = 0 N — the crank’s shadow vanishes.',
            'Now, the secondary at θ = 90°: cos 2θ = cos 180° = −1, so F_S = 493.480220 × (−1) = −493.480220 N.',
            'So, the total shaking force at mid-turn is −493.480220 N: the engine pushes BACKWARD, toward the crank, with no primary help at all.',
            'The minus sign is not bookkeeping noise — it is the secondary working alone, and it visits that size twice per revolution.',
            'Hence a single-cylinder engine rocks fore-and-aft even at the angles where the primary sleeps.',
            '∴ At θ = 90°: F_P = 0, F_S = −493.480220 N — the engine pushes backward mid-turn on the secondary’s own ticket.',
          ], answer: 'F_P = 0, F_S = −493.480220 N: at θ = 90° the engine pushes BACKWARD — the secondary alone, mid-turn, twice per revolution.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Run the inline-4’s four ledgers with numbers: throws 0°/180°/180°/0°, m = 2 kg, r = 0.045 m (m·r = 0.09), n = 3.4, N = 6000 rpm (ω² = 394784.176036), arms 0/0.12/0.24/0.36 m. Report all four polygons.',
          solution: [
            'Sol. Per cylinder: the primary peak is m·r·ω² = 0.09 × 394784.176036 = 35530.575843 N; the secondary peak is 0.09 × 394784.176036/3.4 = 10450.169366 N.',
            'Now, primary forces: cosines +1, −1, −1, +1 → Σcos θ = 0 EXACT.',
            'Primary couples about cylinder 1: arms 0/0.12/0.24/0.36 m against (+1, −1, −1, +1) → in units of m·r·ω²·a the sum is 0 − 0.12 − 0.24 + 0.36 = 0 EXACT.',
            'So, secondary forces: the doubled angles are 0°/360°/360°/0°, cosines +1, +1, +1, +1 → Σcos 2θ = 4 EXACT: 4 × 10450.169366 = 41800.677463 N through the center.',
            'Secondary couples about the center: arms −1.5a/−0.5a/+0.5a/+1.5a against four EQUAL forces → (−1.5 − 0.5 + 0.5 + 1.5) = 0 EXACT.',
            'Hence three polygons close 0 EXACT and one closes on the honest nonzero resultant: the secondary force.',
            '∴ Primary forces 0 EXACT; primary couples 0 EXACT; secondary forces 4 EXACT = 41800.677463 N; secondary couples 0 EXACT about the center.',
          ], answer: 'Primary forces 0 EXACT, primary couples 0 EXACT, secondary couples 0 EXACT — and the secondary force alone survives: 4 × 10450.169366 = 41800.677463 N through the center.',
          figures: [{ caption: 'the two inline-4 walks: the primary walk (+35530.575843, −35530.575843, −35530.575843, +35530.575843 N) returns to 0 EXACT, while the secondary walk (four steps of +10450.169366 N) ends at 41800.677463 N', svg: tomYS1() }] },
        { q: 'Verify the per-cylinder peaks and the exact addition: show m·r·ω² = 35530.575843 N, m·r·(ω²/n) = 10450.169366 N, and 4 × 10450.169366 = 41800.677463 N EXACT.',
          solution: [
            'Sol. First the base: m·r = 2 × 0.045 = 0.09 EXACT per cylinder, and ω² = 394784.176036 at 6000 rpm.',
            'Now, the primary peak: 0.09 × 394784.176036 = 35530.575843 N.',
            'The secondary peak: 0.09 × 394784.176036/3.4 = 10450.169366 N — one 3.4th of the primary.',
            'So, the four secondary peaks add through the center, all pointing up-bore together: 4 × 10450.169366 = 41800.677463 N EXACT.',
            'Hence the primary peaks would have added the same way if the throws had let them — but +35530.575843 − 35530.575843 − 35530.575843 + 35530.575843 = 0 EXACT.',
            '∴ 35530.575843 N primary per cylinder cancels in ± pairs; 10450.169366 N secondary per cylinder adds fourfold to 41800.677463 N EXACT.',
          ], answer: 'm·r·ω² = 35530.575843 N, m·r·(ω²/n) = 10450.169366 N, and the four secondaries sum to 41800.677463 N EXACT — the arithmetic the whole inline-4 verdict rides.' },
        { q: 'The firing-order sentence: with throws 0°/180°/180°/0°, explain why firing order 1-3-4-2 spaces the power strokes evenly every 180° of the 720° four-stroke cycle.',
          solution: [
            'Sol. Each cylinder fires once per 720° cycle, so four cylinders need one firing every 720°/4 = 180°.',
            'Now, the crank geometry decides who CAN fire when: cylinders 1 and 4 reach TDC together (throws both 0°), and cylinders 2 and 3 reach TDC together (throws both 180°). Those paired events come twice per revolution, at crank angles 0° and 180°.',
            'Over the 720° cycle those paired TDC events land at 0°, 180°, 360° and 540° — four evenly spaced slots.',
            'So, assign the cylinders to the slots in the order 1-3-4-2: cylinder 1 at 0°, cylinder 3 at 180°, cylinder 4 at 360°, cylinder 2 at 540°.',
            'Hence every slot gets exactly one power stroke, and no cylinder fires twice before all four have fired once.',
            '∴ Throws 0°/180°/180°/0° offer TDC events every 180°; firing order 1-3-4-2 fills them evenly — one power stroke every 180° of the 720° cycle.',
          ], answer: 'TDC events come every 180° (1&4 together, then 2&3 together, twice per revolution); order 1-3-4-2 assigns one firing to each of the four slots 0°/180°/360°/540° — even firing.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the inline-3 ledger: throws 0°/120°/240°, equal masses, arms 0/1a/2a. Show both force polygons close 0 EXACT, then price the primary couple and the secondary couple about the center at the I4 register numbers (m·r = 0.09, a = 0.12 m, ω² = 394784.176036, n = 3.4).',
          solution: [
            'Sol. Primary cosines at 0°/120°/240°: +1, −0.5, −0.5 — the primary force polygon closes 0 EXACT.',
            'Now, secondary cosines at the doubled angles 0°/240°/480°: +1, −0.5, −0.5 — the secondary force polygon ALSO closes 0 EXACT.',
            'But couples read force × arm: about the center the arms are −1a/0/+1a, and the balance that killed the forces leaves moments behind.',
            'So, the primary couple: magnitude √3 = 1.732051 × m·r·ω²·a = 1.732051 × 0.09 × 394784.176036 × 0.12 = 7384.891510 N·m — rocking end-to-end once per turn.',
            'The secondary couple about the center: −1.5 × m·r·(ω²/n)·a = 1.5 × 0.09 × (394784.176036/3.4) × 0.12 = 1881.030486 N·m — smaller, at double frequency.',
            'Hence the inline-3 trades forces for couples: everything straight dies, everything rocking lives.',
            '∴ Forces 0 EXACT (primary AND secondary); primary couple 7384.891510 N·m; secondary couple 1881.030486 N·m.',
          ], answer: 'Both force polygons close 0 EXACT, but the couples survive: primary 1.732051·m·r·ω²·a = 7384.891510 N·m and secondary 1881.030486 N·m — the inline-3 rocks instead of pushing.' },
        { q: 'The essay: seat 8.1’s polygons worked for rotating masses. State plainly why the reciprocating ledger needs FOUR polygons (two frequencies × force AND couple), and walk each polygon’s closing vector in the inline-4 case — which three closed, and on what did the fourth close?',
          solution: [
            'Sol. A rotating mass has ONE rhythm — its force turns with the crank — and one ledger pair (force, couple): two polygons sufficed in seat 8.1.',
            'Now, a reciprocating mass has TWO rhythms, cos θ at crank speed and cos 2θ at double speed. Each rhythm owns a force polygon AND a couple polygon: 2 × 2 = 4.',
            'The frequencies differ, so no single polygon can close them together: a walk in cos θ_i and a walk in cos 2θ_i land on different sums for the same throws.',
            'So, the inline-4’s four closings: the primary force polygon closed 0 EXACT (Σcos θ = +1 − 1 − 1 + 1 = 0).',
            'The primary couple polygon closed 0 EXACT (0 − 0.12 − 0.24 + 0.36 = 0), and the secondary couple polygon closed 0 EXACT about the center (−1.5 − 0.5 + 0.5 + 1.5 = 0).',
            'The fourth — the secondary FORCE polygon — closed on a nonzero resultant: Σcos 2θ = 4 EXACT, 4 × 10450.169366 = 41800.677463 N through the center.',
            'Hence the honest bookkeeping: three sealed polygons, one open bill. The bill is structural, not clerical, because doubling the angles scrambles every arrangement that sealed the primary.',
            '∴ Four polygons because two frequencies × force and couple; three closed 0 EXACT, the fourth closed on 41800.677463 N — the inline-4’s honest, structural residue.',
          ], answer: 'Two frequencies × (force, couple) = four polygons; the inline-4 closes three at 0 EXACT and the secondary force polygon on 41800.677463 N — a structural residue no throw arrangement can seal while the firing stays even.',
          figures: [{ caption: 'the essay’s walks, drawn: the primary walk closes at 0 EXACT while the secondary walk stops at 41800.677463 N — three polygons sealed, one open bill', svg: tomYS1() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the two ceilings of E8, the four-polygon recipe, the inline-4 verdict with its numbers, and hand the chapter to seat 8.3 with the fraction question.',
          solution: [
            'Sol. The two ceilings of engine E8 at 600 rpm: primary 1973.920880 N (= 200π²) and secondary 493.480220 N (= 50π²), both along the bore, at crank and double frequency.',
            'Now, the four-polygon recipe: at each frequency (cos θ and cos 2θ) check the FORCE polygon and the COUPLE polygon — two frequencies × two ledgers = four walks.',
            'The inline-4 verdict: throws 0°/180°/180°/0° close primary forces 0 EXACT, primary couples 0 EXACT and secondary couples 0 EXACT — and pay 4 × 10450.169366 = 41800.677463 N of secondary force through the center: perfect primary balance, the famous inline-4 hum.',
            'The inline-3 glance: forces all 0 EXACT, couples alive — 7384.891510 N·m primary and 1881.030486 N·m secondary. Every arrangement trades somewhere.',
            'So, the residue cannot be thrown away by geometry — it must be countered or endured, and countering it fully costs friction, weight and money.',
            'Hence the hand-off: seat 8.3 answers the fraction question — how much of the piston’s force SHOULD you cancel (the fraction c), and where does the rest go?',
            '∴ Ceilings 1973.920880 N and 493.480220 N; four polygons; the inline-4 pays 41800.677463 N; seat 8.3 opens the fraction-c question.',
          ], answer: 'The seat pinned ceilings 1973.920880 N and 493.480220 N, the four-polygon recipe (two frequencies × force and couple), the inline-4 verdict 0/0/0/41800.677463 N — and hands seat 8.3 the fraction-c question: how much shake should you cancel, and where does the rest go?' },
      ] },
    ] },
  ],
}

export default lessonTom802
