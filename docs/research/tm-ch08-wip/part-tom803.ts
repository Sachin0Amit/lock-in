// seat 8.3 (tom803), ENG RUN 51 — theory-of-machines ch.8 'Balancing of Rotating
// and Reciprocating Masses', lesson 'Partial Balancing and the Honest Residue'.
// Born ELI5 (amendment 17): tiny sentences, one idea each, home-first analogies
// BEFORE every technical name (a see-saw you cannot level, only choose which way
// it tips; one heavy bag vs two half-bags; a merry-go-round; jump-rope),
// name-and-gloss bolding at first use, warm coach voice — with the Cengage
// anchors kept: formal callouts open with the official sentence and gain an
// 'In five-year-old words' line inside the same box; exercise solutions keep
// the Sol./Now,/So,/Hence/∴ staircase, unnumbered. Authored by the orchestrator
// direct-write (the RUN 47/48/49/50 precedent) on the banked spec
// (spec-tom803.md) after the swarm wave died empty twice across the fast tier.
// Every number rides scripts/pin_check_tm8.py at 6 dp exactly, at engine truth,
// g = 9.81 m·s⁻² wherever weight appears.
// REGISTER E8 (carried from seat 8.2, N = 600 rpm): m = 5 kg reciprocating,
//   r = 0.10 m, ω = 62.831853 rad·s⁻¹, ω² = 3947.841760.
//   Primary ceiling F = m·r·ω² = 1973.920880 N (= 200π²); secondary ceiling
//   F/n = 493.480220 N (= 50π²) at n = 4.
// REGISTER B8 (partial balance): a rotating balance mass of fraction c opposite
//   the crank (m_B·r_B = c·m·r). Residual along the bore (1−c)·F·cos θ;
//   perpendicular into the frame c·F·sin θ. Resultant magnitude
//   F·√((1−c)²cos²θ + c²sin²θ); max over θ = F·max(c, 1−c).
//   c = ½ → bore 986.960440·cos θ, cross 986.960440·sin θ, resultant CONSTANT
//   F/2 = 986.960440 N at EVERY angle (the min-max optimum: ½ < ⅔ = ⅓ maxes
//   1315.947253 < ¾ max 1480.440660); m_B = 2.5 kg @ 0.10 m (m_B·r_B = 0.25
//   kg·m EXACT). c = ⅔ → bore peak 657.973627 N, cross peak 1315.947253 N.
//   Hammer-blow glance: the cross component c·F·sin θ peaks 986.960440 N at
//   c = ½ — the locomotive's rail-load variation.
// REGISTER V90 (the 90° V-twin glance): bores along x̂ and ŷ, ONE shared crank:
//   F_net = F·(cos θ, sin θ) — magnitude F = 1973.920880 N CONSTANT at every θ
//   (verified at 0/30/45/60/90/137°); ONE counter-mass m_B·r_B = m·r = 0.5
//   kg·m opposite the crank kills the primary ENTIRELY; residue = secondary
//   (F/4)·cos 2θ along the diagonal (x̂ − ŷ), peak (F/4)·√2 = 697.886420 N.
// REGISTER R5 (the radial-5 glance): 5 cylinders at 72° spacing, equal m, one
//   crank plane: resultant = (n/2)·F rotating (the complex-exponential term)
//   = 2.5·F rotating = 4934.802201 N
//   (verified EXACT at θ = 0/30/45°); balanceable by m_B·r_B = (n/2)·m·r =
//   1.25 kg·m opposite the crank. Bore pieces at θ = 0 along x̂: 1, 0.095492,
//   0.654508, 0.654508, 0.095492 — the sum 2.5 EXACT.
// REGISTER LANCHESTER (on the inline-4 I4 of seat 8.2): two counter-rotating
//   shafts at twice engine speed (12000 rpm = 1256.637061 rad·s⁻¹ at N = 6000),
//   each carrying m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m (0.264706 kg
//   @ 0.05 m); cancellation 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT — the
//   inline-4's secondary shaking force killed by machinery, not geometry.
// CHAPTER WITNESSES (the ledger close): 8.1's polygons closed EXACTLY —
//   1.04 EXACT @ 202.619865° and 0.538145 @ 311.987212° against 1.0 EXACT @
//   53.130102° and 0.807217 @ 131.987212°; 8.2 priced the piston (1973.920880 /
//   493.480220 N ceilings; the inline-4's lone 41800.677463 N).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every
// drawing are OURS; no book figure or example appears here.

import type { Block, Lesson } from '../../../types'

// ------------------------------------------------------------------
// helper family tomZ — palette c411, font f411 (seat 8.3 only)
// ------------------------------------------------------------------
const c411 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f411 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomZSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomZTxt = (x: number, y: number, s: string, size = 13, color = c411.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f411}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomZLine = (x1: number, y1: number, x2: number, y2: number, color = c411.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomZCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c411.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomZDot = (x: number, y: number, color = c411.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomZArrow = (x1: number, y1: number, x2: number, y2: number, color = c411.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomZLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomZHalo = (x: number, y: number, s: string, size = 13, color = c411.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f411}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomZPoly = (pts: [number, number][], color = c411.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomZRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c411.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomZPill = (cx: number, cy: number, s: string, size = 11.5, color = c411.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#f0f4ee" stroke="${c411.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f411}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomZBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#f0f4ee" stroke="${c411.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f411}" font-size="11" fill="${c411.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the fraction-c mechanism: the balance mass and the
// two residue arrows on one frame
// ------------------------------------------------------------------
const tomZF1 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'PARTIAL BALANCE — A DIAL CALLED c BETWEEN BORE THUMP AND CROSS PUSH', 11.5, c411.ink))
  const cx = 170, cy = 250, RD = 70, LD = 300
  const th = (40 * Math.PI) / 180
  const px = cx + RD * Math.cos(th), py = cy - RD * Math.sin(th)
  const rodDx = Math.sqrt(LD * LD - (cy - py) * (cy - py))
  const pinx = px + rodDx
  g.push(tomZHalo(80, 56, 'scale: 700 px per metre of engine', 9.5, c411.mid, 'start'))
  // bore axis
  g.push(tomZLine(80, cy, 720, cy, c411.sep, 1.4, '6 5'))
  g.push(tomZHalo(718, 262, 'bore axis (the line of stroke)', 9.5, c411.mid, 'end'))
  // crank circle + arm + crank pin
  g.push(tomZCirc(cx, cy, RD, 'none', c411.sep, 1.6, '5 5'))
  g.push(tomZDot(cx, cy, c411.ink, 5))
  g.push(tomZLine(cx, cy, px, py, c411.ink, 3.5))
  g.push(tomZDot(px, py, c411.teal, 5.5))
  g.push(tomZHalo(px + 14, py - 12, 'the crank at θ', 9.8, c411.ink, 'start'))
  // the balance mass OPPOSITE the crank (θ + 180°)
  const bx = cx - RD * Math.cos(th), by = cy + RD * Math.sin(th)
  g.push(tomZCirc(bx, by, 15, c411.amber, c411.ink, 2))
  g.push(tomZHalo(bx, by + 44, 'the balance mass c·m', 9.8, c411.amber))
  g.push(tomZHalo(bx, by + 58, 'opposite the crank', 9.5, c411.mid))
  // rod + piston
  g.push(tomZLine(px, py, pinx, cy, c411.tealInk, 4))
  g.push(tomZRect(pinx - 30, 224, 60, 52, c411.panel, c411.ink, 2, 4))
  g.push(tomZDot(pinx, cy, c411.ink, 4.5))
  g.push(tomZHalo(pinx, 212, 'piston — m along the bore', 9.8, c411.ink))
  // residue arrow 1: ALONG the bore (what survives of the primary)
  g.push(tomZArrow(pinx + 34, 160, pinx + 150, 160, c411.teal, 3.5))
  g.push(tomZHalo(pinx + 92, 148, '(1−c)·F·cos θ along the bore', 9.8, c411.tealInk))
  // residue arrow 2: ACROSS the bore (the new push the balance mass buys)
  g.push(tomZArrow(pinx + 34, 330, pinx + 34, 240, c411.amber, 3.5))
  g.push(tomZHalo(pinx + 46, 356, 'c·F·sin θ across the bore', 9.8, c411.amber, 'start'))
  g.push(tomZHalo(pinx + 46, 370, '(the hammer-blow direction)', 9.5, c411.mid, 'start'))
  // the dial badge
  g.push(tomZBadge(560, 96, 'c'))
  g.push(tomZHalo(578, 92, 'm_B·r_B = c·m·r', 9.8, c411.ink, 'start'))
  g.push(tomZHalo(578, 106, 'c = 0 → nothing balanced', 9.5, c411.mid, 'start'))
  g.push(tomZHalo(578, 120, 'c = 1 → the cross inherits all', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 414, 'balance the bore, buy the cross: c·m opposite the crank cancels c of the primary and adds c·F·sin θ across', 11))
  return tomZSvg(800, 440, 'Partial balancing mechanism: a crank at theta with a reciprocating piston on the bore axis and a rotating balance mass of fraction c times m opposite the crank; the surviving bore push (1 minus c) times F times cos theta points along the bore and the new cross push c times F times sin theta points across it.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the resultant-vs-θ chart: c = ½ constant against c = ⅔
// ------------------------------------------------------------------
const tomZF2 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'TWO PRICES OF THE SAME DIAL — c = ½ FLAT, c = ⅔ BREATHING', 11.5, c411.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 640
  const Y = (v: number): number => 320 - (v / 1400) * 250
  // gridlines
  for (const v of [0, 350, 700, 1050, 1400]) {
    g.push(tomZLine(90, Y(v), 740, Y(v), c411.sep, 1, '3 4'))
    g.push(tomZHalo(84, Y(v) + 4, `${v}`, 9.5, c411.mid, 'end'))
  }
  g.push(tomZHalo(84, 62, 'N', 9.5, c411.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomZLine(X(d), 332, X(d), 336, c411.sep, 1.3))
    g.push(tomZHalo(X(d), 350, `${d}°`, 9.5, c411.mid))
  }
  // the c = ½ constant resultant 986.960440 N
  g.push(tomZLine(X(0), Y(986.96044), X(360), Y(986.96044), c411.teal, 3.2))
  g.push(tomZHalo(430, 74, 'c = ½: CONSTANT 986.960440 N at every angle', 10, c411.tealInk))
  // the c = ⅔ breathing curve
  const F = 1973.92088
  const c23: [number, number][] = []
  for (let d = 0; d <= 360; d += 4) {
    const t = (d * Math.PI) / 180
    const r = F * Math.sqrt(((1 / 3) * Math.cos(t)) ** 2 + ((2 / 3) * Math.sin(t)) ** 2)
    c23.push([X(d), Y(r)])
  }
  g.push(tomZPoly(c23, c411.amber, 3))
  g.push(tomZHalo(600, 56, 'c = ⅔: 657.973627 → 1315.947253 N', 10, c411.amber))
  // markers
  g.push(tomZDot(X(0), Y(657.973627), c411.amber, 4.5))
  g.push(tomZDot(X(90), Y(1315.947253), c411.amber, 4.5))
  g.push(tomZHalo(X(90) + 8, Y(1315.947253) + 16, 'cross peak 1315.947253 N', 9.5, c411.amber, 'start'))
  g.push(tomZHalo(X(0) + 8, Y(657.973627) + 16, 'bore peak 657.973627 N', 9.5, c411.amber, 'start'))
  g.push(tomZPill(400, 396, 'at c = ½ the residue stops breathing — a smooth rotating push; at c = ⅔ it inhales and exhales twice a turn', 11))
  return tomZSvg(800, 430, 'Resultant residual force over one revolution for two balance fractions: at c equals one half the resultant is a constant 986.960440 newtons at every angle; at c equals two thirds it breathes between a bore peak of 657.973627 newtons at theta zero and a cross peak of 1315.947253 newtons at theta ninety degrees.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the min-max V: worst-case resultant vs c
// ------------------------------------------------------------------
const tomZF3 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE MIN-MAX LAW — WORST-CASE RESULTANT F·max(c, 1−c) BOTTOMS AT c = ½', 11.5, c411.ink))
  const X = (c: number): number => 110 + c * 580
  const Y = (v: number): number => 320 - (v / 2100) * 240
  // gridlines
  for (const v of [0, 700, 1400, 1973.92088]) {
    g.push(tomZLine(100, Y(v), 720, Y(v), c411.sep, 1, '3 4'))
    g.push(tomZHalo(94, Y(v) + 4, v === 1973.92088 ? '1973.92' : `${v}`, 9.5, c411.mid, 'end'))
  }
  g.push(tomZHalo(94, 62, 'N', 9.5, c411.mid, 'end'))
  for (const c of [0, 0.25, 0.5, 0.75, 1]) {
    g.push(tomZLine(X(c), 332, X(c), 336, c411.sep, 1.3))
    g.push(tomZHalo(X(c), 350, c === 0.5 ? '0.5' : `${c}`, 9.5, c411.mid))
  }
  g.push(tomZHalo(410, 372, 'the balance fraction c', 10, c411.mid))
  // the V: from F at c=0 down to F/2 at c=0.5, back up to F at c=1
  g.push(tomZPoly([[X(0), Y(1973.92088)], [X(0.5), Y(986.96044)], [X(1), Y(1973.92088)]], c411.teal, 3.2))
  // candidate points
  const cand: [number, number, string][] = [
    [1 / 3, 1315.947253, 'c = ⅓ → 1315.947253'],
    [0.5, 986.96044, 'c = ½ → 986.960440 (the floor)'],
    [2 / 3, 1315.947253, 'c = ⅔ → 1315.947253'],
    [0.75, 1480.44066, 'c = ¾ → 1480.440660'],
  ]
  for (const [c, v, s] of cand) {
    g.push(tomZDot(X(c), Y(v), c411.amber, 5))
    g.push(tomZHalo(X(c) + (c < 0.5 ? 10 : -10), Y(v) + (c < 0.5 ? -26 : -12), s, 9.5, c411.amber, c < 0.5 ? 'start' : 'end'))
  }
  g.push(tomZDot(X(0), Y(1973.92088), c411.red, 4.5))
  g.push(tomZDot(X(1), Y(1973.92088), c411.red, 4.5))
  g.push(tomZHalo(X(0) + 10, Y(1973.92088) - 12, 'c = 0: the full 1973.920880 N thump', 9.5, c411.red, 'start'))
  g.push(tomZPill(410, 404, 'fear the worst-case total push? balance HALF — the V bottoms at 986.960440 N, exactly F/2', 11))
  return tomZSvg(800, 440, 'The min-max law: the worst-case resultant over a revolution plotted against the balance fraction c from 0 to 1, a V shape from 1973.920880 newtons at c equals zero down to the minimum 986.960440 newtons at c equals one half and back up, with candidate points at one third, two thirds and three quarters.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the V-90 twin: two bores at 90°, one crank, the
// constant-magnitude rotating resultant
// ------------------------------------------------------------------
const tomZF4 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE 90° V-TWIN — TWO PISTONS, ONE CRANK, ONE SMOOTH ROTATING PUSH', 11.5, c411.ink))
  const cx = 210, cy = 250, RD = 60, L = 150
  // bore axes x̂ (right) and ŷ (up)
  g.push(tomZLine(cx - 60, cy, cx + 380, cy, c411.sep, 1.6, '6 5'))
  g.push(tomZLine(cx, cy + 90, cx, cy - 160, c411.sep, 1.6, '6 5'))
  g.push(tomZHalo(cx + 386, cy + 4, 'cylinder 1 bore (x̂)', 9.8, c411.mid, 'end'))
  g.push(tomZHalo(cx + 6, cy - 166, 'cylinder 2 bore (ŷ)', 9.8, c411.mid, 'start'))
  // crank at 30° + the shared crank pin
  const th = (30 * Math.PI) / 180
  const px = cx + RD * Math.cos(th), py = cy - RD * Math.sin(th)
  g.push(tomZCirc(cx, cy, RD, 'none', c411.sep, 1.5, '5 5'))
  g.push(tomZLine(cx, cy, px, py, c411.ink, 3.5))
  g.push(tomZDot(px, py, c411.teal, 5.5))
  g.push(tomZHalo(px + 12, py + 62, 'one shared crank', 9.8, c411.ink, 'start'))
  // piston 1 along x̂, piston 2 along ŷ
  g.push(tomZRect(px + 90, 232, 46, 36, c411.panel, c411.ink, 1.8, 3))
  g.push(tomZLine(px, py, px + 90, cy, c411.tealInk, 3))
  g.push(tomZRect(192, py - 130, 36, 46, c411.panel, c411.ink, 1.8, 3))
  g.push(tomZLine(px, py, cx, py - 84, c411.tealInk, 3))
  g.push(tomZHalo(px + 114, 226, 'piston 1', 9.5, c411.ink))
  g.push(tomZHalo(184, py - 118, 'piston 2', 9.5, c411.ink, 'end'))
  // the resultant F·(cos θ, sin θ): same length at four θ snapshots
  const snap = [30, 60, 90, 120]
  snap.forEach((deg, k) => {
    const t = (deg * Math.PI) / 180
    g.push(tomZArrow(cx, cy, cx + L * Math.cos(t), cy - L * Math.sin(t), c411.orange, k === 0 ? 3.6 : 2.4))
  })
  g.push(tomZHalo(cx + L * Math.cos((30 * Math.PI) / 180) + 8, cy - L * Math.sin((30 * Math.PI) / 180) - 6, 'F_net: 1973.920880 N, SAME length at 30°/60°/90°/120°', 9.8, '#6d28d9', 'start'))
  g.push(tomZHalo(cx + 130, cy + 60, 'a constant push that merely TURNS — verified at 0/30/45/60/90/137°', 9.5, c411.mid, 'start'))
  // the counter-mass opposite the crank
  const bx = cx - RD * Math.cos(th), by = cy + RD * Math.sin(th)
  g.push(tomZCirc(bx, by, 14, c411.amber, c411.ink, 2))
  g.push(tomZHalo(bx - 4, by + 34, 'ONE counter-mass, m_B·r_B = 0.5 kg·m', 9.8, c411.amber, 'start'))
  g.push(tomZPill(400, 414, 'a rotating push is the easiest to kill: one counter-mass ends the whole primary — the residue is the little diagonal secondary', 11))
  return tomZSvg(800, 440, 'The 90 degree V-twin: two cylinder bores at right angles sharing one crank; piston one pushes along the horizontal bore and piston two along the vertical bore; their vector sum is a constant-magnitude rotating push of 1973.920880 newtons drawn at four crank angles, killable by a single counter-mass opposite the crank.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the radial-5 star collapsing to one rotating push
// ------------------------------------------------------------------
const tomZF5 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE RADIAL-5 — FIVE BORES AT 72° COLLAPSE INTO ONE ROTATING PUSH', 11.5, c411.ink))
  const cx = 210, cy = 250, L = 110
  // the five bore directions (72° apart), force vectors at θ = 0:
  // each bore at φ_k carries F·cos(θ−φ_k) along its own direction; at θ=0
  // the pieces along x̂ are 1, 0.095492, 0.654508, 0.654508, 0.095492 (×F)
  const dirs = [0, 72, 144, 216, 288]
  const pieces = [1, 0.095492, 0.654508, 0.654508, 0.095492]
  dirs.forEach((deg, k) => {
    const t = (deg * Math.PI) / 180
    const ex = cx + L * Math.cos(t), ey = cy - L * Math.sin(t)
    g.push(tomZLine(cx, cy, ex, ey, c411.sep, 1.5, '5 4'))
    g.push(tomZDot(ex, ey, c411.teal, 4.5))
    const mag = pieces[k] * 130
    const fx = cx + mag * Math.cos(t), fy = cy - mag * Math.sin(t)
    g.push(tomZArrow(cx, cy, fx, fy, k === 0 ? c411.orange : c411.amber, 3))
    g.push(tomZHalo(fx + 14 * Math.cos(t), fy - 10, `${pieces[k]}`, 9.5, c411.ink, k === 0 ? 'middle' : 'start'))
  })
  g.push(tomZHalo(cx, cy + 22, 'the crank plane — one disc, five bores', 9.8, c411.ink))
  // the head-to-tail horizontal walk: 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT
  const x0 = 430, y0 = 210, S = 110
  let acc = 0
  const walk: [number, number][] = []
  for (const p of pieces) { acc += p; walk.push([x0 + acc * S, y0]) }
  g.push(tomZLine(x0, y0 + 46, x0 + 2.5 * S, y0 + 46, c411.sep, 1.2, '4 4'))
  for (let k = 0; k < pieces.length; k++) {
    const xa = x0 + pieces.slice(0, k).reduce((a, b) => a + b, 0) * S
    const xb = x0 + pieces.slice(0, k + 1).reduce((a, b) => a + b, 0) * S
    g.push(tomZArrow(xa, y0, xb, y0, k === 0 ? c411.orange : c411.amber, 3))
    g.push(tomZHalo((xa + xb) / 2, pieces[k] < 0.5 ? y0 + 16 : y0 - 10, `${pieces[k]}`, 9.5, c411.ink))
  }
  g.push(tomZDot(x0 + 2.5 * S, y0, c411.red, 5))
  g.push(tomZHalo(x0 + 2.5 * S, y0 + 62, 'the walk lands on 2.5 EXACT — 2.5·F = 4934.802201 N rotating', 9.8, c411.red, 'end'))
  g.push(tomZHalo(x0 + 4, y0 + 86, 'head-to-tail at θ = 0°', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 404, 'many pistons, one rotating residue: ONE counter-mass m_B·r_B = 1.25 kg·m opposite the crank — the radial aero-engine’s secret', 11))
  return tomZSvg(800, 440, 'The radial five-cylinder engine: five bores spaced 72 degrees in one crank plane; at theta zero the five primary pieces along the horizontal are 1, 0.095492, 0.654508, 0.654508 and 0.095492 times F, drawn head-to-tail summing to 2.5 exactly, a rotating push of 4934.802201 newtons.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the Lanchester pair: two counter-rotating shafts at 2ω
// ------------------------------------------------------------------
const tomZF6 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE LANCHESTER PAIR — TWO SHAFTS AT TWICE CRANK SPEED EAT THE SECONDARY', 11.5, c411.ink))
  const cx = 400, cy = 240, L = 120
  const t2 = (30 * Math.PI) / 180 // 2θ = 60°
  // shaft A at +2θ, shaft B at −2θ
  const ax = cx + L * Math.cos(t2), ay = cy - L * Math.sin(t2)
  const bx = cx + L * Math.cos(t2), by = cy + L * Math.sin(t2)
  g.push(tomZDot(cx, cy, c411.ink, 5))
  g.push(tomZArrow(cx, cy, ax, ay, c411.teal, 3.4))
  g.push(tomZArrow(cx, cy, bx, by, c411.orange, 3.4))
  g.push(tomZHalo(ax + 8, ay - 8, 'shaft A at +2θ', 9.8, c411.tealInk, 'start'))
  g.push(tomZHalo(bx + 8, by + 16, 'shaft B at −2θ', 9.8, '#b45309', 'start'))
  g.push(tomZHalo(cx, cy + 40, 'two shafts, counter-rotating at TWICE engine speed (12000 rpm at N = 6000)', 9.8, c411.ink))
  // decomposition of shaft A: bold x-piece, dashed y-piece
  const yx = cx + L * Math.cos(t2)
  g.push(tomZArrow(cx, cy, yx, cy, c411.teal, 4.2))
  g.push(tomZLine(ax, ay, yx, cy, c411.teal, 1.6, '4 4'))
  // decomposition of shaft B: bold x-piece (adds!), dashed y-piece (cancels)
  g.push(tomZArrow(cx, cy, yx, cy, c411.orange, 4.2))
  g.push(tomZLine(bx, by, yx, cy, c411.orange, 1.6, '4 4'))
  g.push(tomZHalo(yx + 12, cy + 22, 'the two cross-pieces (dashed) cancel each other', 9.5, c411.mid, 'start'))
  g.push(tomZHalo(yx - 14, cy - 58, 'the two bore-pieces ADD: 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT', 9.8, c411.ink, 'end'))
  // the engine's own secondary shake, opposed
  g.push(tomZArrow(cx - 170, cy, cx - 30, cy, c411.red, 4))
  g.push(tomZHalo(cx - 176, cy - 14, 'the inline-4’s secondary shake', 9.8, c411.red, 'start'))
  g.push(tomZHalo(cx - 176, cy + 20, '41800.677463 N at 2θ', 9.8, c411.red, 'start'))
  g.push(tomZBadge(150, 120, '2ω'))
  g.push(tomZHalo(168, 116, 'each shaft carries m_b·r_b = 0.013235 kg·m', 9.5, c411.ink, 'start'))
  g.push(tomZHalo(168, 130, '(0.264706 kg @ 0.05 m)', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 414, 'the same size as the enemy, always opposite, always at 2θ: the secondary is killed by MACHINERY, not geometry', 11))
  return tomZSvg(800, 440, 'The Lanchester balance pair: two shafts counter-rotating at twice engine speed carrying 0.013235 kilogram metres each; their cross components cancel and their bore components add to 41800.677463 newtons exactly, always opposite the inline-four engine’s secondary shaking force.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the c = ⅔ re-price against the c = ½ constant
// ------------------------------------------------------------------
const tomZS1 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'RE-PRICING THE DIAL — c = ⅓ vs c = ½ vs c = ⅔, PIECES AND RESULTANTS', 11.5, c411.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 620
  const Y = (v: number): number => 215 - (v / 1500) * 155
  for (const v of [0, 500, 1000, 1500]) {
    g.push(tomZLine(90, Y(v), 720, Y(v), c411.sep, 1, '3 4'))
    g.push(tomZHalo(84, Y(v) + 4, `${v}`, 9.5, c411.mid, 'end'))
  }
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomZLine(X(d), 365, X(d), 369, c411.sep, 1.3))
    g.push(tomZHalo(X(d), 382, `${d}°`, 9.5, c411.mid))
  }
  const F = 1973.92088
  // c = ⅔ bore piece (1−c)·F·cos θ = 657.973627·cos θ
  const bore: [number, number][] = []
  for (let d = 0; d <= 360; d += 4) bore.push([X(d), Y(657.973627 * Math.cos((d * Math.PI) / 180))])
  g.push(tomZPoly(bore, c411.teal, 2.4))
  g.push(tomZHalo(560, Y(657.973627) - 8, 'c = ⅔ bore: 657.973627·cos θ', 9.8, c411.tealInk))
  // c = ⅔ cross piece c·F·sin θ = 1315.947253·sin θ
  const cross: [number, number][] = []
  for (let d = 0; d <= 360; d += 4) cross.push([X(d), Y(1315.947253 * Math.sin((d * Math.PI) / 180))])
  g.push(tomZPoly(cross, c411.amber, 2.4, 'none', '6 4'))
  g.push(tomZHalo(560, Y(1315.947253) - 8, 'c = ⅔ cross: 1315.947253·sin θ (the max marker)', 9.8, c411.amber))
  // c = ½ constant circle 986.960440
  g.push(tomZLine(X(0), Y(986.96044), X(360), Y(986.96044), c411.orange, 3))
  g.push(tomZHalo(560, 129, 'c = ½: the constant 986.960440 N — the min-max floor', 9.8, '#6d28d9'))
  g.push(tomZDot(X(90), Y(1315.947253), c411.amber, 4.5))
  g.push(tomZHalo(X(90) + 8, Y(1315.947253) - 8, '1315.947253 N', 9.5, c411.amber, 'start'))
  g.push(tomZPill(400, 404, 'the ⅔ bargain: the bore thump falls to 657.973627 N but the cross push climbs to 1315.947253 N — worse in the worst case', 11))
  return tomZSvg(800, 420, 'Solution chart: for the balance fraction two thirds the bore residue 657.973627 times cos theta and the cross residue 1315.947253 times sin theta are drawn against the constant 986.960440 newton resultant of one half; the worst case 1315.947253 newtons is marked at ninety degrees.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the Lanchester cancellation ledger
// ------------------------------------------------------------------
const tomZS2 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE CANCELLATION LEDGER — ENGINE SHAKE vs THE PAIR’S SUM, NET 0 EXACT', 11.5, c411.ink))
  const y = 210
  // the engine's secondary shake (left arrow)
  g.push(tomZArrow(240, y, 480, y, c411.red, 5))
  g.push(tomZHalo(360, y - 16, 'the engine’s secondary: 41800.677463 N at 2θ', 10.5, c411.red))
  // the pair's sum (right arrow, equal and opposite)
  g.push(tomZArrow(560, y, 320, y, c411.teal, 5))
  g.push(tomZHalo(440, y + 26, 'the pair’s bore-sum: −41800.677463 N, always opposite', 10.5, c411.tealInk))
  // the two shaft arrows decomposed (small schematic)
  const cx = 400, cy = 110, L = 62
  const t2 = (30 * Math.PI) / 180
  g.push(tomZDot(cx, cy, c411.ink, 4))
  g.push(tomZArrow(cx, cy, cx + L * Math.cos(t2), cy - L * Math.sin(t2), c411.teal, 2.6))
  g.push(tomZArrow(cx, cy, cx + L * Math.cos(t2), cy + L * Math.sin(t2), c411.orange, 2.6))
  g.push(tomZLine(cx + L * Math.cos(t2), cy - L * Math.sin(t2), cx + L * Math.cos(t2), cy, c411.teal, 1.4, '3 3'))
  g.push(tomZLine(cx + L * Math.cos(t2), cy + L * Math.sin(t2), cx + L * Math.cos(t2), cy, c411.orange, 1.4, '3 3'))
  g.push(tomZHalo(cx + L * Math.cos(t2) + 12, cy + 4, 'cross-pieces: cancel — bore-pieces: add', 9.5, c411.ink, 'start'))
  g.push(tomZHalo(cx - 40, cy + 40, 'each shaft m_b·r_b = 0.013235 kg·m at 12000 rpm', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 300, 'net force on the frame: 41800.677463 − 41800.677463 = 0 EXACT — the hum-free four', 11))
  return tomZSvg(800, 340, 'The Lanchester cancellation ledger: the inline-four engine’s secondary shaking force of 41800.677463 newtons and the balance pair’s equal opposite sum drawn as opposing arrows; the two counter-rotating shafts above show cross components canceling and bore components adding; the net force is zero exactly.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom803: Lesson = {
  id: 'tom-partial-balancing-honest-residue',
  number: '8.3',
  title: 'Partial Balancing and the Honest Residue',
  concepts: ['the balance fraction c', 'the constant residue', 'the min-max choice', 'the hammer blow', 'the V-90 primary balance', 'the radial (n/2) law', 'the Lanchester shafts', 'the honest residue'],
  objectives: [
    'Set up the partial-balance model: a rotating balance mass of fraction c opposite the crank, with the bore residue (1−c)·F·cos θ and the cross push c·F·sin θ.',
    'Prove the c = ½ constant-residue result: the resultant is F/2 = 986.960440 N at every angle, and state the min-max law F·max(c, 1−c).',
    'Run the balance ledgers of the 90° V-twin and the radial-5: one rotating resultant each, killed by one counter-mass (0.5 kg·m and 1.25 kg·m).',
    'Size the Lanchester pair on the inline-4: two counter-rotating shafts at twice engine speed carrying 0.013235 kg·m each, cancelling 41800.677463 N EXACT.',
  ],
  prerequisites: ['tom-reciprocating-primary-secondary'],
  sources: ['eng-tm-ch08-reciprocating-ground', 'eng-tm-ch08-wiki-engine-balance', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Seat 8.2 left a bill on the table. The single cylinder still thumps its bed with 1973.920880 N of primary shake, and the inline-4 still hums its famous 41800.677463 N hum. Seat 8.1 taught us the craft for rotating iron: arrange masses, close the polygons, done. But a reciprocating mass is not rotating iron. You cannot cancel its push by clever geometry alone — the four polygons said so. Here is the grown-up news, and it is oddly hopeful: you cannot make the residue vanish, but you can CHOOSE where it lives. Engineers put a dial on the problem. The dial is called the **balance fraction** — written c, a number from 0 to 1. Think of a see-saw you cannot level. You cannot make the tilt go away. But you can choose WHICH way it leans, and how hard. That choice is this whole lesson.' },
    { kind: 'figure', caption: 'fig 8.3.1 — the partial-balance mechanism: a rotating balance mass of c·m opposite the crank cancels c of the primary along the bore, leaving (1−c)·F·cos θ along it and a NEW push c·F·sin θ across it.', svg: tomZF1() },
    { kind: 'heading', text: 'The fraction c' },
    { kind: 'para', text: 'Start with the trick itself. Bolt a rotating mass onto the crank, directly OPPOSITE the crank pin. Give it just enough heft: its mass-times-radius product is c·m·r, where m is the reciprocating mass, r is the crank radius, and c is the fraction we are choosing. At c = 1 the balance mass is a full m·r — the size of the whole reciprocating unbalance. At c = 0 there is no balance mass at all. Every choice in between is a partial answer. Now watch that rotating mass push. A rotating mass pushes outward once per turn, along the line from the shaft center through itself. Its push has a component ALONG the bore and a component ACROSS the bore. That split is the whole story.' },
    { kind: 'para', text: 'Count the two pieces at crank angle θ. The balance mass sits opposite the crank, so its along-the-bore piece points AGAINST the primary force, and its size is c·F·cos θ, where F = m·r·ω² = 1973.920880 N is the primary ceiling from seat 8.2. Along the bore, the ledger reads: primary F·cos θ minus balance c·F·cos θ — what survives is (1−c)·F·cos θ. The bigger you set c, the smaller the bore thump. But the same rotating push also has a piece ACROSS the bore: c·F·sin θ. The primary never had any cross-bore push at all — the bore guides the piston, so its force lived on one line. The balance mass just gave the engine a NEW push, sideways, where none existed before. One sentence keeps the trade: balance the bore, buy the cross.' },
    { kind: 'figure', caption: 'fig 8.3.2 — the resultant residue over one revolution at two dial settings: c = ½ gives a CONSTANT 986.960440 N at every angle; c = ⅔ breathes between the bore peak 657.973627 N at θ = 0° and the cross peak 1315.947253 N at θ = 90°.', svg: tomZF2() },
    { kind: 'para', text: 'Now the miracle setting, walked slowly. Put c = ½. The along-the-bore residue is (½)·F·cos θ = 986.960440·cos θ, because 1−c = c = ½. The across-the-bore push is c·F·sin θ = 986.960440·sin θ. Add them as vectors. The resultant is √((½·cos θ)² + (½·sin θ)²)·F = (½)·F — because cos²θ + sin²θ = 1 at EVERY angle. The thump stops being a thump. It becomes a smooth, constant push of F/2 = 986.960440 N that merely TURNS with the crank, once per revolution. Feel the difference in your hands. A push that grows and shrinks shakes a mounting bolt loose. A push that stays the same size and spins around is just — a merry-go-round. Steady, predictable, survivable.' },
    { kind: 'para', text: 'And here is the part worth saying twice, because it deserves it. A rotating push can be cancelled by ANOTHER rotating mass — that is the seat-8.1 craft, polygons and all. Look at where our constant push came from: it came FROM the balance mass itself. The residue IS the rotating push of the balance mass. We bolted on c·m of rotating iron to fight a reciprocating force, and the leftover is exactly the rotating iron’s own push, spinning neatly at F/2. The books call this the **rotating-residue equivalence** — at c = ½ the residual system of a partially balanced engine is a pure rotating unbalance. Nothing is hidden. Nothing is lost. The shake changed clothes, and the new clothes are the kind we know how to handle.' },
    { kind: 'callout', tone: 'definition', title: 'Partial balancing, formally and in five-year-old words', text: 'A fraction c of the reciprocating mass of a single-cylinder engine is balanced by a rotating mass c·m placed opposite the crank (m_B·r_B = c·m·r). The residual system is a rotating unbalance of magnitude F·√((1−c)²cos²θ + c²sin²θ), which peaks at F·max(c, 1−c) over the revolution. In five-year-old words: you cannot level the see-saw, but you can pick WHICH way it leans. Balance all the bore (c = 1) and the lean moves entirely across. Balance none (c = 0) and the lean stays entirely along. Pick c = ½ and the lean becomes a steady spin that never changes size — half is the lean that never changes.' },
    { kind: 'heading', text: 'The min-max choice' },
    { kind: 'para', text: 'If the constant push is not available to you — or you simply want the guarantee — ask the worst-case question: over a whole revolution, how BIG can the resultant get? The resultant is F·√((1−c)²cos²θ + c²sin²θ). Scan θ from 0 to 360° and the largest value is F·max(c, 1−c): at θ = 0° only the bore piece survives, giving (1−c)·F; at θ = 90° only the cross piece survives, giving c·F. The worst case is the bigger of the two. That is the **min-max choice** — minimize the maximum. Put the candidates on the dial. At c = ⅓ the worst case is (⅔)·F = 1315.947253 N. At c = ½ it is (½)·F = 986.960440 N. At c = ⅔ it is (⅔)·F = 1315.947253 N again. At c = ¾ it is (¾)·F = 1480.440660 N. And at c = 0 or c = 1 the worst case is the whole ceiling, 1973.920880 N.' },
    { kind: 'para', text: 'Plot those numbers and a V appears, bottoming exactly at c = ½. The design law falls out in one line: if the worst-case TOTAL push is what you fear, balance HALF. Not two-thirds — that trades a 657.973627 N bore for a 1315.947253 N cross and the worst case climbs by a third. Not three-quarters — the bore falls to 493.480220 N, a tempting number, but the cross climbs to 1480.440660 N and something in the frame now carries three-quarters of the original shake. The V does not care which side you feed it: max(c, 1−c) punishes every move away from ½, in either direction, at the same slope. Fig 8.3.3 draws the whole law, with the four candidate settings plotted on it. One picture, one rule: fear the worst case, pick the bottom of the V.' },
    { kind: 'figure', caption: 'fig 8.3.3 — the min-max law: worst-case resultant F·max(c, 1−c) against the dial c, a V from 1973.920880 N at c = 0 down to the floor 986.960440 N at c = ½ and back up, with the candidates 1315.947253 / 1315.947253 / 1480.440660 N plotted.', svg: tomZF3() },
    { kind: 'heading', text: 'The hammer blow' },
    { kind: 'para', text: 'Now the locomotive’s twist on the same dial. On a locomotive the bore lies horizontal, along the rails. The along-the-bore residue shakes the engine fore-and-aft — uncomfortable, but the rails barely feel it. The CROSS push c·F·sin θ, though, acts VERTICALLY. It slams the wheel set down into the rail and then lifts it, twice per revolution. The books give this vertical pound its own name: the **hammer blow**. At c = ½ the hammer blow peaks at 986.960440 N per wheel set. Rail engineers cared about this number more than about anything else in the balancing ledger, because a rail that gets hammered fatigues, and a bridge that gets hammered bounces. The famous locomotive balancing debates of the early twentieth century were, at heart, arguments about where to set one dial.' },
    { kind: 'para', text: 'So the engineer’s dial has a second reading. More c: the bore goes quieter AND the rails get hammered harder. Less c: the rails rest easy AND the fore-and-aft thump grows. There is no setting with no residue anywhere — the honest sentence of this whole seat: the residue never vanishes, it moves. A goods locomotive that pounds bridges all day might be dialed differently from a fast passenger engine that mostly shakes itself. The dial is a choice, the min-max law prices every choice, and the hammer-blow ledger tells you WHO pays. That is what honest design looks like: not a magic number, but a named trade.' },
    { kind: 'heading', text: 'The V-twin glance' },
    { kind: 'para', text: 'The single cylinder taught us the dial. Now two glances at cleverer layouts — engines that use GEOMETRY to shrink the residue before any balance mass is bolted on. First, the 90° **V-twin**: two cylinders whose bores sit at right angles, sharing ONE crank pin. Cylinder 1 pushes F·cos θ along the horizontal bore. Cylinder 2 pushes F·cos(θ−90°) = F·sin θ along the vertical bore. Add the two vectors: the sum is F·(cos θ, sin θ). Its size is F·√(cos²θ + sin²θ) = F — CONSTANT, at every single angle. Check it against the register: the engine verifies F = 1973.920880 N at θ = 0°, 30°, 45°, 60°, 90° and 137° alike. The two pistons’ pushes trade size back and forth, but their SUM never breathes. It just turns, once per revolution, like a clock hand that never changes length.' },
    { kind: 'para', text: 'And a constant push that turns is the EASIEST thing in this chapter to kill. That is the seat-8.1 craft again: a rotating unbalance yields to ONE counter-mass opposite it. Here the counter-mass needs m_B·r_B = m·r = 0.5 kg·m, placed opposite the crank — one mass, one kill, the primary gone ENTIRELY. No dial, no trade, no fraction. The geometry did the work that c was doing in the single. What survives? Only the secondary, small and fast: (F/n)·cos 2θ, size F/n = 493.480220 N, acting along the diagonal direction between the two bores (the x̂ − ŷ line). Its peak reaches (F/4)·√2 = 697.886420 N. That little diagonal ripple is the V-90’s famous smoothness, priced: the engine that purrs still hums a small fast song at twice crank speed. Fig 8.3.4 draws the rotating push and the one-mass kill.' },
    { kind: 'figure', caption: 'fig 8.3.4 — the 90° V-twin: bores along x̂ and ŷ sharing one crank; the resultant F·(cos θ, sin θ) drawn at 30°/60°/90°/120° with the SAME length 1973.920880 N; ONE counter-mass m_B·r_B = 0.5 kg·m opposite the crank kills the primary entirely; the residue is the diagonal secondary, peak 697.886420 N.', svg: tomZF4() },
    { kind: 'heading', text: 'The radial glance' },
    { kind: 'para', text: 'Push the same idea further and something beautiful collapses out. Take n cylinders all in ONE crank plane, their bores fanned evenly around the shaft — the radial engine. For the five-cylinder case the bores sit 72° apart. Give every cylinder the same reciprocating mass m and the same crank radius r, one shared crank. Each cylinder pushes along ITS OWN bore direction φ_k with strength F·cos(θ−φ_k). Five different lines, five different strengths. It looks like a mess. It is not. The vector sum of five evenly fanned unit vectors is ZERO, and what remains is a single rotating term: the resultant is a single rotating term of (n/2)·F — one fixed-length push turning with the crank — for n = 5, a pure rotating push of 2.5·F = 4934.802201 N. The engine verifies it: at θ = 0° the five bore pieces along x̂ are 1, 0.095492, 0.654508, 0.654508 and 0.095492 times F, and they add to 2.5 EXACT. The same EXACT closing holds at θ = 30° and 45°.' },
    { kind: 'para', text: 'Walk the head-to-tail sum yourself in fig 8.3.5: five segments of sizes 1, 0.095492, 0.654508, 0.654508, 0.095492 laid end to end along x̂ land exactly on 2.5. All that wobbling mess collapses into ONE rotating push — and one rotating push yields to one counter-mass: m_B·r_B = (n/2)·m·r = 1.25 kg·m opposite the crank. That is the **radial (n/2) law**, and it is the radial aero-engine’s secret: many pistons, one rotating residue, one counterweight. The primary force ledger closes with a single bolted mass. The price moves elsewhere — couples and the mechanics of hanging nine cylinders off one crank throw — but the FORCE ledger is this clean, and the radial engines that flew the early airmail routes purred for exactly this reason.' },
    { kind: 'figure', caption: 'fig 8.3.5 — the radial-5 star: five bores at 72° in one crank plane; at θ = 0° the five primary pieces 1, 0.095492, 0.654508, 0.654508, 0.095492 (×F) walk head-to-tail along x̂ to the single resultant 2.5·F = 4934.802201 N, rotating — killable by m_B·r_B = 1.25 kg·m.', svg: tomZF5() },
    { kind: 'heading', text: 'The Lanchester shafts' },
    { kind: 'para', text: 'Back to the inline-4’s stubborn bill. Seat 8.2 proved its 41800.677463 N secondary force cannot be cancelled by any clever arrangement of crank throws — the four-polygon recipe closed three ledgers EXACT and left the fourth open, structurally. Geometry has given what it had. So give the problem MACHINERY instead. Bolt two small shafts into the crankcase, spun by the crank itself, counter-rotating at TWICE engine speed. At N = 6000 rpm the crank turns ω = 628.318531 rad·s⁻¹, so each shaft turns 12000 rpm — 2ω = 1256.637061 rad·s⁻¹. Give each shaft an unbalance m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m — at r_b = 0.05 m that is 0.264706 kg per shaft, a pair of modest spinning rings. Why twice the speed? Because the secondary force runs on cos 2θ: to shadow it, your killer must turn twice as fast.' },
    { kind: 'para', text: 'Now watch the pair work. Each shaft’s push is m_b·r_b·(2ω)², rotating at 2θ and −2θ respectively. Decompose each push into a bore piece (along the cylinders) and a cross piece (sideways). The two cross pieces are equal, opposite, and dash each other out — nothing sideways survives. The two bore pieces point the SAME way, so they ADD: 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT. Read that number. It is EXACTLY the inline-4’s secondary shaking force — the same size, always opposite, always at 2θ, because it was DESIGNED from the same formula. The engine shakes; the pair answers; the frame feels 41800.677463 − 41800.677463 = 0 EXACT. The **Lanchester shafts**, named for Frederick Lanchester, kill the secondary by machinery, not geometry. Every hum-free inline-4 you have ever ridden carried this quiet pair (or its cousin) humming at 12000 rpm inside the crankcase. Fig 8.3.6 draws the kill, and fig 8.3.2’s constant circle is the single-cylinder cousin of the same trade.' },
    { kind: 'figure', caption: 'fig 8.3.6 — the Lanchester pair: two counter-rotating shafts at twice engine speed (12000 rpm), each carrying m_b·r_b = 0.013235 kg·m (0.264706 kg @ 0.05 m); cross-pieces cancel, bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT, always opposite the engine’s secondary shake.', svg: tomZF6() },
    { kind: 'callout', tone: 'insight', title: 'The honest residue', text: 'Every scheme in this chapter leaves something, and the craft is choosing WHICH something. The single at c = ½ trades the bore thump for a constant rotating push of 986.960440 N — smooth, killable, still there. The c = ⅔ bargain cuts the bore to 657.973627 N and buys a 1315.947253 N cross. The 90° V-twin leaves a diagonal secondary peaking at 697.886420 N. The radial-5 leaves nothing in the primary force ledger at all — 2.5·F = 4934.802201 N rotating, one counter-mass, done — but pays in couples and in the mechanics of one shared crank plane. The Lanchester pair kills the inline-4’s 41800.677463 N secondary exactly, at the price of two fast shafts, their friction, their weight and their maintenance. A design is honest when it NAMES its residue. A design that claims none is lying about something.' },
    { kind: 'heading', text: 'The chapter’s ledger closed' },
    { kind: 'para', text: 'Stand back and read the whole chapter as one walk. Seat 8.1 arranged rotating iron in two planes: the reference-plane craft turned four masses into two corrections, and the polygons closed EXACTLY — 1.04 EXACT @ 202.619865° and 0.538145 @ 311.987212° against the unbalances 1.0 EXACT @ 53.130102° and 0.807217 @ 131.987212°, both walks landing inside 1e−12. Seat 8.2 priced the piston: two ceilings along one line — 1973.920880 N at crank frequency, 493.480220 N at double frequency — and the inline-4 bought perfect primary balance (three polygons at 0 EXACT) for the price of one structural 41800.677463 N secondary through the center. Seat 8.3 chose the residue: the dial c, the constant 986.960440 N at c = ½, the min-max law F·max(c, 1−c), the hammer blow on the rails, and the two glances where geometry itself turns a mess into one rotating push — the V-90’s 1973.920880 N killed by 0.5 kg·m, the radial-5’s 4934.802201 N killed by 1.25 kg·m — and, when geometry ran out, the Lanchester pair’s exact 41800.677463 N kill by machinery.' },
    { kind: 'para', text: 'The balancing arc ends here, on a simple hierarchy. Forces before speeds: know what pushes, then what wobbles, then — only then — what spins. Chapter 9 takes the next step and spins a new top: the **gyroscopic couple**, the push a spinning wheel gives you when you TURN it. A flywheel resists tilting. A spinning aeroplane propeller swings the nose when the pilot banks. A motorcycle leans into a corner partly because its wheels are gyros. The spinning iron we spent eight chapters balancing now whispers back the moment we rotate its axis. Bring the rotating-mass craft of seat 8.1 — you will need every polygon.' },
    { kind: 'terms', items: [
      { term: 'the balance fraction c', def: 'the dial from 0 to 1: a rotating mass c·m opposite the crank (m_B·r_B = c·m·r) cancels c of the primary along the bore and adds c·F·sin θ across it. E8 at c = ½ needs m_B = 2.5 kg @ 0.10 m — m_B·r_B = 0.25 kg·m EXACT.' },
      { term: 'the constant residue', def: 'the c = ½ miracle: bore residue 986.960440·cos θ and cross push 986.960440·sin θ compose to a CONSTANT F/2 = 986.960440 N rotating at every angle — a thump turned into a merry-go-round, and the residue IS the balance mass’s own rotating push.' },
      { term: 'the min-max choice', def: 'the worst-case resultant over a revolution is F·max(c, 1−c): 1315.947253 N at c = ⅓ and ⅔, 986.960440 N at c = ½, 1480.440660 N at c = ¾. The V bottoms at ½ — fear the worst case, balance HALF.' },
      { term: 'the hammer blow', def: 'the cross push c·F·sin θ acting vertically on a locomotive, slamming the rails twice per revolution: peak 986.960440 N at c = ½, 657.973627 N at c = ⅓. Quieter rails mean a stronger bore thump, and the reverse — the residue never vanishes, it moves.' },
      { term: 'the rotating-residue equivalence', def: 'at c = ½ the residual system of the partially balanced single is a PURE rotating unbalance of F/2 = 986.960440 N — the seat-8.1 craft applies to it directly, because a rotating push yields to one opposite rotating mass.' },
      { term: 'the V-90 primary balance', def: 'two bores at 90° on ONE crank sum to F·(cos θ, sin θ): 1973.920880 N CONSTANT at 0/30/45/60/90/137°, killed by ONE counter-mass m_B·r_B = m·r = 0.5 kg·m. The residue is the diagonal secondary (F/4)·cos 2θ, peak (F/4)·√2 = 697.886420 N.' },
      { term: 'the radial (n/2) law', def: 'n equal cylinders at 72° (n = 5) in one crank plane sum to (n/2)·F = 2.5·F = 4934.802201 N rotating — the bore pieces 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT at θ = 0° — killed by m_B·r_B = (n/2)·m·r = 1.25 kg·m.' },
      { term: 'the Lanchester shafts', def: 'two counter-rotating shafts at TWICE engine speed (12000 rpm = 1256.637061 rad·s⁻¹ at N = 6000), each m_b·r_b = 0.013235 kg·m (0.264706 kg @ 0.05 m): cross-pieces cancel, bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT — the inline-4’s secondary killed by machinery, not geometry.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 8.3', items: [
      { q: 'A single-cylinder engine with F = m·r·ω² = 1973.920880 N is dialed to c = ½. What does the frame feel?', options: ['a constant rotating push of F/2 = 986.960440 N at every crank angle', 'a bore thump of 986.960440 N that alternates fore-and-aft with nothing across the bore', 'a cross push of 1973.920880 N and no bore push at all', 'perfect balance — zero residue at every angle', 'a push that swings between 493.480220 N and 1480.440660 N twice per turn'], answer: 0, explain: 'At c = ½ the bore residue 986.960440·cos θ and the cross push 986.960440·sin θ compose to √(cos²θ + sin²θ)·(986.960440) = F/2, CONSTANT, rotating once per turn. Option B forgets that the cross piece exists at ½; option C is the c = 1 case; option D denies the residue the whole seat is about; option E invents a breathing pattern that belongs to no setting — the whole point of ½ is that the resultant never breathes.' },
      { q: 'You fear the WORST-CASE total push on the frame over a revolution. Which dial setting minimizes it, and what is the law?', options: ['c = ⅔, because balancing two thirds kills the bore almost completely', 'c = 1, because a fully balanced bore cannot shake anything', 'the min-max law F·max(c, 1−c) bottoms at c = ½, giving 986.960440 N', 'c = 0, because the honest baseline is the smallest residue', 'any c — the worst case is always 1973.920880 N regardless of the dial'], answer: 2, explain: 'The worst case over a revolution is F·max(c, 1−c): the larger of the bore peak (1−c)·F at θ = 0° and the cross peak c·F at θ = 90°. That V bottoms where c = 1−c, at c = ½, giving (½)·F = 986.960440 N; the ⅓/⅔ candidates sit at 1315.947253 N and ¾ sits at 1480.440660 N. Option A and C’s 1315.947253 N is a third WORSE; option B is c = 1, the whole 1973.920880 N across the bore; option D keeps the full thump along the bore; option E ignores the dial the chapter exists to teach.' },
      { q: 'Bolt a balance mass of fraction c opposite the crank. Where does its push appear on the ledger?', options: ['a piece c·F·cos θ against the primary along the bore AND a new piece c·F·sin θ across the bore', 'entirely along the bore, cancelling exactly c of the primary with nothing left over', 'entirely across the bore, since it opposes the crank', 'it doubles the primary force at θ = 0° and cancels it at 90°', 'it cancels the secondary force directly, at twice crank frequency'], answer: 0, explain: 'A rotating mass pushes outward once per turn; opposite the crank its bore piece c·F·cos θ points against the primary, leaving (1−c)·F·cos θ along the bore, while its cross piece c·F·sin θ is a NEW sideways push the piston never had. Option B forgets the cross piece entirely; option C has the geometry backwards — opposite the crank means the bore piece fights the primary; option D inverts the cosine; option E confuses the primary craft with the secondary’s Lanchester kill, which needs shafts at twice crank speed.' },
      { q: 'The 90° V-twin shares ONE crank between two bores at right angles. What is its primary-force ledger?', options: ['the two primary pushes cancel to zero at every angle — nothing left to balance', 'the primary breathes between 0 and 1973.920880 N twice per turn, exactly like the single cylinder', 'the bores at 90° make the primary act at twice crank frequency', 'the V needs the full Lanchester pair to hold any primary balance at all', 'the sum F·(cos θ, sin θ) is a CONSTANT-magnitude ROTATING push of 1973.920880 N, killable by ONE counter-mass of m_B·r_B = 0.5 kg·m, leaving a diagonal secondary peak of 697.886420 N'], answer: 4, explain: 'Cylinder 1 pushes F·cos θ along x̂ and cylinder 2 pushes F·sin θ along ŷ; the sum has magnitude F√(cos²θ + sin²θ) = F = 1973.920880 N at EVERY angle (verified at 0/30/45/60/90/137°) and rotates like a clock hand — so one counter-mass m_B·r_B = m·r = 0.5 kg·m opposite the crank kills it entirely. Option A is the wish, not the ledger; option B is the single cylinder’s disease; option C confuses primary with secondary; option D imports machinery where geometry already won — the Lanchester pair is the inline-4’s cure, and the V’s true residue is the 697.886420 N diagonal secondary.' },
      { q: 'The Lanchester pair that cures the inline-4’s 41800.677463 N secondary shake is sized and timed how?', options: ['two counter-rotating shafts at crank speed, each carrying m_b·r_b = 0.013235 kg·m', 'two counter-rotating shafts at TWICE engine speed (12000 rpm at N = 6000), each carrying m_b·r_b = 0.013235 kg·m, whose bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT against the shake', 'one single counter-rotating shaft at twice engine speed carrying 0.026470 kg·m', 'two co-rotating shafts at twice engine speed, each 0.264706 kg @ 0.05 m, cancelling by pure symmetry', 'two counter-rotating shafts at half engine speed, each 0.013235 kg·m, tuned by resonance'], answer: 1, explain: 'The secondary runs on cos 2θ, so the killer must turn at 2Θ: two shafts COUNTER-rotating at 2ω = 1256.637061 rad·s⁻¹ (12000 rpm), each m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m. Their cross-pieces cancel; their bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT, always opposite the engine. Option A is too slow by half; option C loses the cross-piece cancellation; option D’s co-rotating pair leaves a rotating residue instead of a clean kill; option E invents a resonance the design never needs — the timing is exact, not tuned.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 8.3', sets: [
      { level: 'L1', questions: [
        { q: 'Engine E8 (F = 1973.920880 N) is dialed to c = ½. Write the two residue pieces as functions of θ and show the resultant is constant.',
          solution: [
            'Sol. The dial: m_B·r_B = c·m·r with c = ½. The bore residue is (1−c)·F·cos θ and the cross push is c·F·sin θ.',
            'Now, with 1−c = c = ½: bore 986.960440·cos θ and cross 986.960440·sin θ, both in newtons.',
            'So, the resultant is √((986.960440·cos θ)² + (986.960440·sin θ)²) = 986.960440·√(cos²θ + sin²θ).',
            'Hence, since cos²θ + sin²θ = 1 at every angle, the resultant is 986.960440 N — F/2 — CONSTANT, rotating once per revolution.',
            '∴ The c = ½ residue is a constant rotating push of 986.960440 N: the thump became a merry-go-round.',
          ], answer: 'bore 986.960440·cos θ N, cross 986.960440·sin θ N; resultant √((986.960440·cos θ)² + (986.960440·sin θ)²) = 986.960440 N = F/2, CONSTANT at every θ — a rotating push, not a thump.' },
        { q: 'Size the balance mass for E8 at c = ½, and state the mass-times-radius product exactly.',
          solution: [
            'Sol. The dial law: m_B·r_B = c·m·r, with E8’s m = 5 kg and r = 0.10 m.',
            'Now, m_B·r_B = 0.5 × 5 × 0.10 = 0.25 kg·m EXACT.',
            'So, one honest packaging: put it all at the crank radius, r_B = 0.10 m → m_B = 0.25/0.10 = 2.5 kg.',
            'Hence, the balance mass is 2.5 kg @ 0.10 m opposite the crank (any m_B·r_B = 0.25 kg·m pairing works — e.g. 5 kg @ 0.05 m).',
            '∴ m_B·r_B = 0.25 kg·m EXACT; 2.5 kg @ 0.10 m is the natural packaging.',
          ], answer: 'm_B·r_B = c·m·r = 0.5 × 5 × 0.10 = 0.25 kg·m EXACT; at r_B = 0.10 m that is m_B = 2.5 kg, placed opposite the crank.' },
        { q: 'Read the c = 0 setting honestly: what does the frame feel along and across the bore?',
          solution: [
            'Sol. c = 0 means no balance mass at all: m_B·r_B = 0.',
            'Now, along the bore the residue is (1−0)·F·cos θ = 1973.920880·cos θ N — the full primary, swinging +1973.920880 N at θ = 0° to −1973.920880 N at 180°.',
            'So, across the bore the residue is 0·F·sin θ = 0 N — nothing sideways, ever.',
            'Hence the honest baseline: the whole shake lives on one line, breathing once per turn between ±1973.920880 N.',
            '∴ At c = 0 the engine keeps the full 1973.920880 N bore thump and zero cross push — the starting point every c trades away from.',
          ], answer: 'along the bore (1−c)·F·cos θ = 1973.920880·cos θ N — the full primary; across the bore c·F·sin θ = 0. The c = 0 baseline: all thump, one line.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Re-price E8 at c = ⅔: find the bore residue peak, the cross push peak, and the resultant’s maximum over the revolution.',
          solution: [
            'Sol. At c = ⅔: bore residue (1−⅔)·F·cos θ = (⅓)×1973.920880·cos θ = 657.973627·cos θ N.',
            'Now, cross push c·F·sin θ = (⅔)×1973.920880·sin θ = 1315.947253·sin θ N.',
            'So, the resultant is F·√((⅓cos θ)² + (⅔sin θ)²), ranging from 657.973627 N at θ = 0°/180° to 1315.947253 N at θ = 90°/270°.',
            'Hence the worst case is the cross peak: F·max(⅔, ⅓) = 1315.947253 N — a third WORSE than the c = ½ floor of 986.960440 N.',
            '∴ c = ⅔ prices at 657.973627 N along and 1315.947253 N across; worst case 1315.947253 N.',
            ],
          answer: 'bore peak 657.973627 N (at θ = 0°), cross peak 1315.947253 N (at θ = 90°); resultant max F·max(⅔, ⅓) = 1315.947253 N — worse than the ½ floor.',
          figures: [{ caption: 'the ⅔ re-price drawn: the bore piece 657.973627·cos θ and the cross piece 1315.947253·sin θ against the c = ½ constant 986.960440 N — the max marker 1315.947253 N sits a full third above the floor', svg: tomZS1() }] },
        { q: 'Evaluate the min-max law F·max(c, 1−c) at c = ⅓, ½ and ¾, and explain why ½ wins.',
          solution: [
            'Sol. The law: worst case = F·max(c, 1−c) with F = 1973.920880 N.',
            'Now, c = ⅓: max(⅓, ⅔) = ⅔ → 1315.947253 N.',
            'So, c = ½: max(½, ½) = ½ → 986.960440 N. And c = ¾: max(¾, ¼) = ¾ → 1480.440660 N.',
            'Hence the V-shape bottoms exactly where c = 1−c, i.e. c = ½: every step away from ½ raises the LARGER of the two peaks, whichever side you leave from.',
            '∴ 1315.947253 / 986.960440 / 1480.440660 N at ⅓/½/¾ — ½ wins because it is the only setting where neither piece exceeds F/2.',
          ], answer: 'c = ⅓ → 1315.947253 N; c = ½ → 986.960440 N; c = ¾ → 1480.440660 N. The V bottoms at ½: only there are BOTH pieces capped at F/2.' },
        { q: 'A designer proposes c = ¾ for E8 to quieten the bore. Price the trade exactly.',
          solution: [
            'Sol. At c = ¾: bore residue (1−¾)·F·cos θ = (¼)×1973.920880·cos θ = 493.480220·cos θ N.',
            'Now, that bore number is tempting — 493.480220 N is exactly the secondary ceiling F/n, half the c = ½ bore residue.',
            'So, the cross push is (¾)×1973.920880·sin θ = 1480.440660·sin θ N — three-quarters of the original ceiling, slamming the frame twice per turn.',
            'Hence the worst case climbs to F·max(¾, ¼) = 1480.440660 N, half again above the 986.960440 N floor.',
            '∴ c = ¾ is a trade, not a win: bore 493.480220·cos θ, cross 1480.440660·sin θ, worst case 1480.440660 N.',
          ], answer: 'bore 493.480220·cos θ N (quiet!), cross 1480.440660·sin θ N (loud), worst case 1480.440660 N — a third again worse than the ½ floor. Read it as a trade, not a win.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A locomotive wheel set carries the E8 reciprocating system dialed at c = ½, bore horizontal along the rails. Compute the hammer-blow peak, and compare it with the c = ⅓ setting.',
          solution: [
            'Sol. The hammer blow is the vertical cross push c·F·sin θ; its peak is c·F.',
            'Now, at c = ½: peak = 0.5 × 1973.920880 = 986.960440 N, slamming down and lifting twice per revolution.',
            'So, at c = ⅓: peak = 0.333333·F = 657.973627 N — the rails are hit a third more gently.',
            'Hence the bore pays the difference: at c = ⅓ the fore-and-aft residue climbs to (⅔)·F = 1315.947253·cos θ N against (½)·F = 986.960440·cos θ N at ½.',
            '∴ Hammer-blow peaks 986.960440 N at c = ½ vs 657.973627 N at c = ⅓ — quieter rails, stronger bore thump; the residue moved.',
          ], answer: 'c = ½ hammers at 986.960440 N vertical peak; c = ⅓ hammers at 657.973627 N but raises the bore residue to 1315.947253·cos θ N. The residue never vanishes, it moves.' },
        { q: 'Show that the 90° V-twin’s primary resultant is constant, using the register’s six sample angles, and size the one counter-mass that kills it.',
          solution: [
            'Sol. Cylinder 1 pushes F·cos θ along x̂; cylinder 2 pushes F·cos(θ−90°) = F·sin θ along ŷ. Sum: F·(cos θ, sin θ).',
            'Now, magnitude = F·√(cos²θ + sin²θ) = F at EVERY θ — the identity does the work. Spot the register’s values: θ = 0° → (1973.920880, 0); 90° → (0, 1973.920880); 45° → (1395.772840, 1395.772840), each pair summing in square to F². The same identity holds at 30°, 60° and 137° — the engine verifies F at all six sample angles.',
            'So, a constant rotating push is the seat-8.1 craft’s easiest customer: ONE counter-mass opposite the crank.',
            'Hence m_B·r_B = m·r = 5 × 0.10 = 0.5 kg·m EXACT — the primary dies entirely.',
            '∴ The V-90’s primary is a 1973.920880 N rotating push at all six sample angles; m_B·r_B = 0.5 kg·m kills it.',
          ], answer: 'The sum F·(cos θ, sin θ) has constant magnitude 1973.920880 N at 0°/30°/45°/60°/90°/137°; one counter-mass m_B·r_B = 0.5 kg·m opposite the crank removes the primary entirely.' },
        { q: 'What survives in the V-90 after the one-mass kill, how big is it, and why does the engine still hum a little?',
          solution: [
            'Sol. The kill removed the primary only. The secondary of each cylinder runs on cos 2θ, ceiling F/n = 493.480220 N at n = 4.',
            'Now, the two bores are 90° apart, so the secondaries act along perpendicular lines: (F/4)·cos 2θ on x̂ and (F/4)·cos(2θ−180°) = −(F/4)·cos 2θ on ŷ — the difference acts along the DIAGONAL (x̂ − ŷ).',
            'So, the diagonal secondary is √2·(F/4)·cos 2θ: peak √2 × 493.480220 = 697.886420 N.',
            'Hence the hum: small (a third of the primary) but fast (twice crank frequency) — exactly the shake a mount hates most.',
            '∴ Residue: (F/4)·cos 2θ along the diagonal, peak 697.886420 N — the V-90’s famous smoothness, priced.',
          ], answer: 'The secondary survives along the bore-diagonal: √2·(F/4)·cos 2θ with peak (F/4)·√2 = 697.886420 N — small but twice as fast, the little song the V still sings.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the radial-5 collapse at θ = 0°: list the five bore pieces along x̂ and show they sum to 2.5 EXACT.',
          solution: [
            'Sol. Five bores at φ_k = 0°, 72°, 144°, 216°, 288°, each pushing F·cos(θ−φ_k) along its own direction. At θ = 0° cylinder k’s force is F·cos(φ_k)·(cos φ_k, sin φ_k), so its x̂-piece is F·cos² φ_k.',
            'Now, cos² 0° = 1 EXACT; cos² 72° = 0.095492 (for both 72° and 288°); cos² 144° = 0.654508 (for both 144° and 216°).',
            'So, the five pieces along x̂: 1, 0.095492, 0.654508, 0.654508, 0.095492.',
            'Hence the sum: 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT — the ŷ-pieces cancel pairwise by the 72° symmetry.',
            '∴ The radial-5’s primary collapses to (n/2)·F = 2.5·F = 4934.802201 N along x̂ at θ = 0° — one rotating push.',
          ], answer: 'pieces 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT (×F); the resultant 4934.802201 N rotates with the crank — the (n/2) law live.' },
        { q: 'Size the radial-5’s single counter-mass, and state what push it must oppose.',
          solution: [
            'Sol. The (n/2) law: the residual is (n/2)·F = 2.5·F rotating, 4934.802201 N.',
            'Now, a rotating push yields to one opposite rotating mass: m_B·r_B = (n/2)·m·r = 2.5 × 0.5 = 1.25 kg·m EXACT (taking E8’s m·r = 0.5 kg·m per cylinder).',
            'So, one honest packaging: 12.5 kg @ 0.10 m opposite the crank — or any 1.25 kg·m pairing.',
            'Hence the force ledger closes exactly, at every θ, with a single bolted mass: the radial aero-engine’s secret.',
            '∴ m_B·r_B = 1.25 kg·m EXACT (e.g. 12.5 kg @ 0.10 m), opposing the 4934.802201 N rotating resultant.',
          ], answer: 'One counter-mass m_B·r_B = (n/2)·m·r = 1.25 kg·m EXACT opposite the crank kills the 2.5·F = 4934.802201 N rotating resultant — many pistons, one counterweight.' },
        { q: 'Size the Lanchester pair on the inline-4’s numbers and verify the cancellation to the last digit.',
          solution: [
            'Sol. The enemy: the inline-4’s secondary shaking force 41800.677463 N through the center, running on cos 2θ.',
            'Now, timing: the killer must run at 2Θ → two shafts at twice engine speed. At N = 6000 rpm, 2ω = 1256.637061 rad·s⁻¹ (12000 rpm).',
            'So, sizing: each shaft m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m (0.264706 kg @ 0.05 m).',
            'Hence the cancellation: cross-pieces cancel pairwise; bore-pieces add to 2·m_b·r_b·(2ω)² = 2 × 0.013235 × 1256.637061² = 41800.677463 N EXACT — the same size as the enemy, always opposite, always at 2θ.',
            '∴ Net secondary on the frame: 41800.677463 − 41800.677463 = 0 EXACT — the hum-free four.',
            ],
          answer: 'two counter-rotating shafts at 12000 rpm (2ω = 1256.637061 rad·s⁻¹), each m_b·r_b = 0.013235 kg·m; bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT opposite the shake — net 0 EXACT.',
          figures: [{ caption: 'the cancellation ledger drawn: the engine’s 41800.677463 N at 2θ and the pair’s −41800.677463 N as equal, opposite arrows — cross-pieces dashed away, bore-pieces bolded, net 0 EXACT', svg: tomZS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The Lanchester shafts of L4 must be packaged at r_b = 0.06 m and r_b = 0.04 m in two different crankcases. Find each shaft’s mass and state the design law.',
          solution: [
            'Sol. The design is the PRODUCT: m_b·r_b = 0.013235 kg·m per shaft, fixed by the cancellation requirement.',
            'Now, at r_b = 0.06 m: m_b = 0.013235/0.06 = 0.220588 kg per shaft.',
            'So, at r_b = 0.04 m: m_b = 0.013235/0.04 = 0.330882 kg per shaft.',
            'Hence the law: the mr-product is the physics; the radius is the packaging. Bigger radius → lighter rings, but more room demanded; smaller radius → denser rings, easier to fit near the bearings.',
            '∴ 0.220588 kg @ 0.06 m and 0.330882 kg @ 0.04 m — same 0.013235 kg·m, same kill.',
          ], answer: 'r_b = 0.06 m → m_b = 0.220588 kg; r_b = 0.04 m → m_b = 0.330882 kg. The mr-product (0.013235 kg·m) is the design; the radius is only packaging.' },
        { q: 'Essay: choose the dial c for a hand-held grinder and for a marine single-cylinder pumping engine. Reason from the min-max law and the hammer-blow ledger — no new numbers.',
          solution: [
            'Sol. The dial trades bore thump (1−c)·F·cos θ against cross push c·F·sin θ, with the worst case F·max(c, 1−c) bottoming at c = ½.',
            'Now, the grinder: the operator’s WRIST grips the casing across the bore — the cross direction. A cross push in a hand-held tool is the one the arm feels directly, and the arm is a poor mount.',
            'So, the grinder fears the cross: dial c LOW (toward c = 0–⅓). The bore thump trades into the casing’s own fore-and-aft line, which the two-handed grip spans naturally.',
            'Hence the marine single: the hull carries the engine on bed plates; a fore-and-aft thump marches straight into the hull structure and the propeller shaft alignment. The cross direction, across a broad bed plate, is cheap to carry.',
            'So, the marine engine dials c HIGH (toward ½ and beyond if the bed can take it), buying bore quiet at the price of a cross push the mounts were built to hold.',
            'Hence the honest summary: same law, two answers — the dial is set by WHO holds which direction, not by the mathematics alone.',
            '∴ Grinder: low c (spare the wrist). Marine single: high c (spare the hull). The min-max floor prices the compromise; the mounting geometry picks the side.',
          ], answer: 'the grinder dials c low (the wrist holds the cross direction), the marine single dials c high (the bed plate carries the cross cheaply, the hull fears the bore march); F·max(c, 1−c) prices both, the geometry chooses.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the chapter as an examiner: state the three seats’ witnesses and hand the book to chapter 9.',
          solution: [
            'Sol. Seat 8.1’s witness: the two-plane craft — corrections 1.04 EXACT @ 202.619865° and 0.538145 @ 311.987212° against unbalances 1.0 EXACT @ 53.130102° and 0.807217 @ 131.987212°, both polygons closing EXACTLY (1e−12).',
            'Now, seat 8.2’s witness: the piston’s price — ceilings 1973.920880 N (primary) and 493.480220 N (secondary) along the bore, and the inline-4’s lone structural 41800.677463 N secondary with every other ledger 0 EXACT.',
            'So, seat 8.3’s witness: the chosen residue — the constant 986.960440 N at c = ½, the min-max law F·max(c, 1−c), the hammer blow, the V-90 killed by 0.5 kg·m, the radial-5 by 1.25 kg·m, the Lanchester pair’s exact 41800.677463 N kill.',
            'Hence the arc: forces before speeds. The balancing chapter ends with every residue named, priced, and placed on purpose.',
            '∴ The book hands to chapter 9 — the gyroscopic couple: the push a spinning wheel gives when you TURN it. Bring the rotating-mass craft of seat 8.1; the polygons return.',
          ], answer: '8.1: EXACT two-plane closures (1.04 @ 202.619865°, 0.538145 @ 311.987212°). 8.2: ceilings 1973.920880 / 493.480220 N, the inline-4’s 41800.677463 N. 8.3: the named residue (986.960440 N constant at ½; V-90 and radial kills; the Lanchester exact kill) — on to chapter 9, the gyroscopic couple.' },
      ] },
    ] },
  ],
}

export default lessonTom803
