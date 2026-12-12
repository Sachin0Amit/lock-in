import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* slate palette + font (SPEC_CORE palette const — the 11 slate hexes) */
/* ------------------------------------------------------------------ */
const mech2CC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech2CF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech2CTxt = (x: number, y: number, s: string, size = 13, color = mech2CC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech2CF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech2CLine = (x1: number, y1: number, x2: number, y2: number, color = mech2CC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech2CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

const mech2CCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

/* the family arrow per SPEC_CORE: line + head dot (flow and pointer arrows) */
const mech2CArrow = (x1: number, y1: number, x2: number, y2: number, color = mech2CC.ink, w = 2.5): string =>
  mech2CLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

/* triangle arrowhead for velocity vectors — honest noses on the big arrows */
const mech2CHead = (x: number, y: number, dx: number, dy: number, color: string, s = 9): string => {
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L, uy = dy / L, vx = -uy, vy = ux
  const p1x = x - ux * s + vx * s * 0.58, p1y = y - uy * s + vy * s * 0.58
  const p2x = x - ux * s - vx * s * 0.58, p2y = y - uy * s - vy * s * 0.58
  return `<polygon points="${x},${y} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const mech2CArc = (cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const sweep = a1 > a0 ? 1 : 0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

/* right-angle mark at corner (x, y), arms along unit directions (ax, ay) and (bx, by) */
const mech2CRight = (x: number, y: number, ax: number, ay: number, bx: number, by: number, s = 12, color = mech2CC.teal): string =>
  `<polyline points="${(x + ax * s).toFixed(1)},${(y + ay * s).toFixed(1)} ${(x + (ax + bx) * s).toFixed(1)},${(y + (ay + by) * s).toFixed(1)} ${(x + bx * s).toFixed(1)},${(y + by * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/* ------------------------------------------------------------------ */
/* Figure 1 — the subtraction triangle: v_B = (3, 4), v_A = (5, 0),    */
/* v_AB = (2, −4) completing v_A = v_B + v_AB nose-to-tail, at 40 px   */
/* per m/s: |v_AB| = √20 ≈ 4.47 m/s at 63.43° below the horizontal.    */
/* ------------------------------------------------------------------ */
const mech2CFigSub = (): string => {
  const W = 640, H = 440
  const p: string[] = []
  const O = [150, 330], k = 40
  const Bt = [O[0] + 3 * k, O[1] - 4 * k]   // tip of v_B  (270, 170)
  const At = [O[0] + 5 * k, O[1]]           // tip of v_A  (350, 330)
  const P = [O[0] + 8 * k, O[1] - 4 * k]    // parallelogram far corner (470, 170)
  const angAB = Math.atan2(At[1] - Bt[1], At[0] - Bt[0]) // 63.43° below horizontal (screen)
  p.push(mech2CTxt(320, 24, 'The subtraction triangle — v<tspan font-size="10" dy="3">A</tspan><tspan dy="-3"> = v</tspan><tspan font-size="10" dy="3">B</tspan><tspan dy="-3"> + v</tspan><tspan font-size="10" dy="3">AB</tspan>', 14, mech2CC.tealInk, 'middle', '700'))
  p.push(mech2CTxt(320, 44, 'A steams (5, 0) m/s, B steams (3, 4) m/s — what A sees of B is (2, −4): √20 ≈ 4.47 m/s at 63.43° south of east', 10.5, mech2CC.mid, 'middle', '400'))
  // faint axes through the common tail
  p.push(mech2CLine(150, 330, 610, 330, mech2CC.faint, 1.2, '2 6'))
  p.push(mech2CLine(150, 330, 150, 130, mech2CC.faint, 1.2, '2 6'))
  p.push(mech2CTxt(606, 334, 'east', 9.5, mech2CC.mid, 'start', '400'))
  p.push(mech2CTxt(150, 122, 'north', 9.5, mech2CC.mid, 'middle', '400'))
  // parallelogram ghost
  p.push(mech2CLine(Bt[0], Bt[1], P[0], P[1], mech2CC.sep, 1.6, '5 5'))
  p.push(mech2CLine(At[0], At[1], P[0], P[1], mech2CC.sep, 1.6, '5 5'))
  p.push(mech2CCircle(P[0], P[1], 3, mech2CC.sep))
  // the three vectors
  p.push(mech2CLine(O[0], O[1], Bt[0], Bt[1], mech2CC.teal, 3))
  p.push(mech2CHead(Bt[0], Bt[1], Bt[0] - O[0], Bt[1] - O[1], mech2CC.teal, 9))
  p.push(mech2CLine(O[0], O[1], At[0], At[1], mech2CC.green, 3))
  p.push(mech2CHead(At[0], At[1], At[0] - O[0], At[1] - O[1], mech2CC.green, 9))
  p.push(mech2CLine(Bt[0], Bt[1], At[0], At[1], mech2CC.amber, 3))
  p.push(mech2CHead(At[0], At[1], At[0] - Bt[0], At[1] - Bt[1], mech2CC.amber, 9))
  p.push(mech2CCircle(O[0], O[1], 3.5, mech2CC.ink))
  p.push(mech2CTxt(O[0] - 12, O[1] + 16, 'common tail', 9.5, mech2CC.mid, 'middle', '400'))
  // labels
  p.push(mech2CTxt(196, 240, 'v<tspan font-size="9.5" dy="3">B</tspan><tspan dy="-3"> = (3, 4)</tspan>', 12.5, mech2CC.teal, 'end', '700'))
  p.push(mech2CTxt(196, 257, '5 m/s, 53.13° N of E', 10, mech2CC.mid, 'end', '400'))
  p.push(mech2CTxt(250, 352, 'v<tspan font-size="9.5" dy="3">A</tspan><tspan dy="-3"> = (5, 0)</tspan>', 12.5, mech2CC.green, 'middle', '700'))
  p.push(mech2CTxt(250, 369, '5 m/s due east', 10, mech2CC.mid, 'middle', '400'))
  p.push(mech2CTxt(320, 240, 'v<tspan font-size="9.5" dy="3">AB</tspan><tspan dy="-3"> = (2, −4)</tspan>', 12.5, mech2CC.amber, 'start', '700'))
  p.push(mech2CTxt(320, 258, '√20 ≈ 4.47 m/s', 10.5, mech2CC.amber, 'start', '700'))
  // the 63.43° angle at the tail of v_AB, against the ghost's horizontal top side
  p.push(mech2CArc(Bt[0], Bt[1], 34, 0, angAB, mech2CC.orange, 2))
  p.push(mech2CTxt(313, 197, '63.43°', 11.5, mech2CC.orange, 'middle', '700'))
  p.push(mech2CTxt(320, 404, 'nose-to-tail: v<tspan font-size="9.5" dy="3">B</tspan><tspan dy="-3"> then v</tspan><tspan font-size="9.5" dy="3">AB</tspan><tspan dy="-3"> lands exactly on v</tspan><tspan font-size="9.5" dy="3">A</tspan><tspan dy="-3"> — the addition read backwards is the subtraction</tspan>', 11.5, mech2CC.ink, 'middle', '400'))
  p.push(mech2CTxt(320, 424, 'dashed ghost: the parallelogram the two velocities span — its diagonal from B’s nose to A’s nose is v_AB itself', 10, mech2CC.mid, 'middle', '400'))
  return mech2CSvg(W, H, 'The subtraction triangle: velocity of B is 3 east 4 north, velocity of A is 5 east, both from a common tail; the arrow from the tip of B to the tip of A is v AB equals 2 minus 4, magnitude root 20 about 4.47 metres per second at 63.43 degrees south of east, completing A equals B plus AB nose-to-tail, with the parallelogram ghost dashed', p)
}

/* ------------------------------------------------------------------ */
/* Figure 2 — the deck-walker composition: ship 4 m/s north, walker    */
/* 3 m/s east on deck, resultant 5 m/s at 53.13° N of E; the 3-4-5     */
/* triangle ringed with its right angle marked. 42 px per m/s.         */
/* ------------------------------------------------------------------ */
const mech2CFigDeck = (): string => {
  const W = 640, H = 440
  const p: string[] = []
  const O = [170, 350], k = 42
  const St = [O[0], O[1] - 4 * k]        // ship tip (170, 182)
  const Gt = [O[0] + 3 * k, St[1]]       // walker tip / resultant tip (296, 182)
  p.push(mech2CTxt(320, 24, 'The deck-walker composition — the 3-4-5 triangle', 14, mech2CC.tealInk, 'middle', '700'))
  p.push(mech2CTxt(320, 44, 'walker 3 m/s east on a deck steaming 4 m/s north: ground velocity 5 m/s at 53.13° north of east', 10.5, mech2CC.mid, 'middle', '400'))
  // ringed triangle halo
  p.push(`<polygon points="${O[0]},${O[1]} ${St[0]},${St[1]} ${Gt[0]},${Gt[1]}" fill="${mech2CC.green}" fill-opacity="0.08"/>`)
  // the three vectors
  p.push(mech2CLine(O[0], O[1], St[0], St[1], mech2CC.teal, 3))
  p.push(mech2CHead(St[0], St[1], St[0] - O[0], St[1] - O[1], mech2CC.teal, 9))
  p.push(mech2CLine(St[0], St[1], Gt[0], Gt[1], mech2CC.green, 3))
  p.push(mech2CHead(Gt[0], Gt[1], Gt[0] - St[0], Gt[1] - St[1], mech2CC.green, 9))
  p.push(mech2CLine(O[0], O[1], Gt[0], Gt[1], mech2CC.amber, 3))
  p.push(mech2CHead(Gt[0], Gt[1], Gt[0] - O[0], Gt[1] - O[1], mech2CC.amber, 9))
  p.push(mech2CCircle(O[0], O[1], 3.5, mech2CC.ink))
  // right angle at the ship's nose, inside the triangle
  p.push(mech2CRight(St[0], St[1], 1, 0, 0, 1, 12, mech2CC.tealInk))
  // north pointer (family arrow) + east reference + 53.13° arc at the tail
  p.push(mech2CArrow(96, 236, 96, 204, mech2CC.mid, 1.8))
  p.push(mech2CTxt(96, 194, 'north', 9.5, mech2CC.mid, 'middle', '400'))
  p.push(mech2CLine(O[0], O[1], 330, O[1], mech2CC.sep, 1.4, '5 5'))
  p.push(mech2CTxt(336, 354, 'east', 9.5, mech2CC.mid, 'start', '400'))
  p.push(mech2CArc(O[0], O[1], 42, -Math.atan2(4 * k, 3 * k), 0, mech2CC.orange, 2))
  p.push(mech2CTxt(224, 323, '53.13°', 11.5, mech2CC.orange, 'middle', '700'))
  // labels
  p.push(mech2CTxt(158, 262, 'ship: 4 m/s north', 12.5, mech2CC.teal, 'end', '700'))
  p.push(mech2CTxt(158, 280, '(the deck’s own frame)', 10, mech2CC.mid, 'end', '400'))
  p.push(mech2CTxt(233, 166, 'walker on deck: 3 m/s east', 12.5, mech2CC.green, 'middle', '700'))
  p.push(mech2CTxt(233, 150, '(velocity relative to the ship)', 10, mech2CC.mid, 'middle', '400'))
  p.push(mech2CTxt(250, 278, 'ground: 5 m/s', 12.5, mech2CC.amber, 'start', '700'))
  p.push(mech2CTxt(250, 296, '53.13° north of east', 10.5, mech2CC.amber, 'start', '600'))
  p.push(mech2CTxt(320, 412, 'the oldest right triangle in the book carries it: 3² + 4² = 5² — 9 + 16 = 25, so the ground speed is 5 m/s, never 7', 11.5, mech2CC.ink, 'middle', '400'))
  p.push(mech2CTxt(320, 428, 'v_walker,shore = v_walker,ship + v_ship,shore — add nose-to-tail; read v_XY as “X as seen by Y”', 10, mech2CC.mid, 'middle', '400'))
  return mech2CSvg(W, H, 'The deck-walker composition: a ship arrow 4 metres per second north and a walker arrow 3 metres per second east across the deck share a tail; the resultant ground velocity 5 metres per second at 53.13 degrees north of east closes the ringed 3-4-5 triangle, with its right angle marked', p)
}

/* ------------------------------------------------------------------ */
/* Figure 3 — closing speeds on parallel tracks, honest time-lapse at  */
/* 2 px per metre: same direction (gap 93 → 83 → 73 m at 5 m/s) and    */
/* head-on (gap 193 → 123 → 53 m at 35 m/s), snapshots t = 0, 2, 4 s.  */
/* ------------------------------------------------------------------ */
const mech2CFigClose = (): string => {
  const W = 660, H = 460
  const p: string[] = []
  const train = (x: number, yT: number, fill: string, name: string, dir: 1 | -1): void => {
    p.push(mech2CBox(x, yT - 24, 34, 24, fill, fill, 5))
    p.push(mech2CTxt(x + 17, yT - 8, name, 11, mech2CC.white, 'middle', '700'))
    p.push(mech2CHead(x + (dir === 1 ? 41 : -1), yT - 12, dir, 0, fill, 7))
  }
  const row = (yT: number, t: number, headOn: boolean): void => {
    p.push(mech2CLine(30, yT, 630, yT, mech2CC.faint, 1.4))
    const xA = 56 + 40 * t
    const xB = headOn ? 476 - 30 * t : 276 + 30 * t
    train(xA, yT, mech2CC.teal, 'A', 1)
    train(xB, yT, mech2CC.amber, 'B', headOn ? -1 : 1)
    p.push(mech2CLine(xA + 34, yT - 28, xA + 34, yT + 10, mech2CC.sep, 1.2, '3 4'))
    p.push(mech2CLine(xB, yT - 28, xB, yT + 10, mech2CC.sep, 1.2, '3 4'))
    const gapPx = xB - (xA + 34)
    p.push(mech2CTxt((xA + 34 + xB) / 2, yT - 14, `${(gapPx / 2).toFixed(0)} m`, 11, mech2CC.orange, 'middle', '700'))
    p.push(mech2CTxt(8, yT - 12, `t = ${t} s`, 10.5, mech2CC.mid, 'start', '400'))
  }
  p.push(mech2CTxt(330, 22, 'Closing speeds on parallel tracks', 14, mech2CC.tealInk, 'middle', '700'))
  p.push(mech2CTxt(330, 40, 'train A at 20 m/s, train B at 15 m/s — the same strip, two senses, drawn at 2 px per metre', 10.5, mech2CC.mid, 'middle', '400'))
  p.push(mech2CTxt(30, 68, 'same direction — the gap shrinks at 20 − 15 = 5 m/s', 12.5, mech2CC.ink, 'start', '700'))
  row(108, 0, false)
  row(156, 2, false)
  row(204, 4, false)
  p.push(mech2CTxt(30, 244, 'head-on — the gap closes at 20 + 15 = 35 m/s', 12.5, mech2CC.ink, 'start', '700'))
  row(284, 0, true)
  row(332, 2, true)
  row(380, 4, true)
  p.push(mech2CTxt(330, 424, 'boxes are the trains: A in teal at 20 m/s, B in amber at 15 m/s; the gap labels are true distances at 2 px per metre', 10, mech2CC.mid, 'middle', '400'))
  p.push(mech2CTxt(330, 442, 'the 1-D subtraction law with signs: closing speed = v_A − v_B — 5 m/s when the senses agree, 35 m/s when they oppose', 11, mech2CC.ink, 'middle', '400'))
  return mech2CSvg(W, H, 'Closing speeds as a time-lapse: top strip shows trains A and B running the same direction with their gap shrinking from 93 to 83 to 73 metres over t equals 0, 2 and 4 seconds at 5 metres per second; bottom strip shows the same trains head-on with the gap closing from 193 to 123 to 53 metres at 35 metres per second, drawn honestly at 2 pixels per metre', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure a — the L5 wind triangle: airspeed 200 m/s north +  */
/* wind 40 m/s east = ground 203.96 m/s at 11.31° east of north.       */
/* ------------------------------------------------------------------ */
const mech2CFigWind = (): string => {
  const W = 540, H = 390
  const p: string[] = []
  const O = [170, 330], k = 0.9
  const Wt = [O[0] + 40 * k, O[1]]        // wind tip (206, 330)
  const At = [O[0], O[1] - 200 * k]       // airspeed tip (170, 150)
  const Gt = [O[0] + 40 * k, O[1] - 200 * k] // ground tip (206, 150)
  p.push(mech2CTxt(270, 22, 'The wind triangle (exercise L5)', 14, mech2CC.tealInk, 'middle', '700'))
  p.push(mech2CTxt(270, 40, 'airspeed 200 m/s north + wind 40 m/s east = ground 203.96 m/s, drawn at 0.9 px per (m/s)', 10.5, mech2CC.mid, 'middle', '400'))
  p.push(mech2CLine(At[0], At[1], Gt[0], Gt[1], mech2CC.sep, 1.6, '5 5'))
  p.push(mech2CLine(O[0], O[1], At[0], At[1], mech2CC.teal, 3))
  p.push(mech2CHead(At[0], At[1], At[0] - O[0], At[1] - O[1], mech2CC.teal, 9))
  p.push(mech2CLine(O[0], O[1], Wt[0], Wt[1], mech2CC.green, 3))
  p.push(mech2CHead(Wt[0], Wt[1], Wt[0] - O[0], Wt[1] - O[1], mech2CC.green, 8))
  p.push(mech2CLine(O[0], O[1], Gt[0], Gt[1], mech2CC.amber, 3))
  p.push(mech2CHead(Gt[0], Gt[1], Gt[0] - O[0], Gt[1] - O[1], mech2CC.amber, 9))
  p.push(mech2CCircle(O[0], O[1], 3.5, mech2CC.ink))
  p.push(mech2CRight(At[0], At[1], 1, 0, 0, 1, 11, mech2CC.tealInk))
  const angRes = Math.atan2(Gt[1] - O[1], Gt[0] - O[0]) // −78.69° on screen: 11.31° east of north
  p.push(mech2CArc(O[0], O[1], 54, -Math.PI / 2, angRes, mech2CC.orange, 2))
  p.push(mech2CTxt(192, 266, '11.31°', 11.5, mech2CC.orange, 'start', '700'))
  p.push(mech2CTxt(164, 138, 'airspeed: 200 m/s north', 11.5, mech2CC.teal, 'middle', '700'))
  p.push(mech2CTxt(214, 348, 'wind: 40 m/s east', 11.5, mech2CC.green, 'start', '700'))
  p.push(mech2CTxt(222, 210, 'ground: 203.96 m/s', 12, mech2CC.amber, 'start', '700'))
  p.push(mech2CTxt(222, 228, '11.31° east of north', 10.5, mech2CC.amber, 'start', '600'))
  p.push(mech2CTxt(270, 368, 'the frame chain: v_plane,ground = v_plane,air + v_air,ground — the wind is just a moving frame', 11, mech2CC.ink, 'middle', '400'))
  return mech2CSvg(W, H, 'The wind triangle for exercise L5: an airspeed arrow 200 metres per second north and a wind arrow 40 metres per second east share a tail; the resultant ground velocity is 203.96 metres per second at 11.31 degrees east of north, with the right angle between airspeed and wind marked and the drift angle labelled', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure b — the L6 9-12-15 subtraction triangle:            */
/* v_A = (12, 0), v_B = (0, −9), v_AB = (12, 9) = 15 m/s at 36.87°.    */
/* ------------------------------------------------------------------ */
const mech2CFigShips = (): string => {
  const W = 580, H = 400
  const p: string[] = []
  const O = [150, 160], k = 14
  const At = [O[0] + 12 * k, O[1]]        // A tip (318, 160)
  const Bt = [O[0], O[1] + 9 * k]         // B tip (150, 286) — south is down
  const angAB = Math.atan2(At[1] - Bt[1], At[0] - Bt[0]) // −36.87° (screen, up-right)
  p.push(mech2CTxt(290, 22, 'The 9-12-15 subtraction triangle (exercise L6)', 14, mech2CC.tealInk, 'middle', '700'))
  p.push(mech2CTxt(290, 40, 'A steams 12 m/s east, B steams 9 m/s south — A as seen by B: 15 m/s at 36.87° north of east', 10.5, mech2CC.mid, 'middle', '400'))
  // parallelogram ghost (its bottom side doubles as the angle reference)
  p.push(mech2CLine(At[0], At[1], At[0], Bt[1], mech2CC.sep, 1.6, '5 5'))
  p.push(mech2CLine(Bt[0], Bt[1], At[0], Bt[1], mech2CC.sep, 1.6, '5 5'))
  p.push(mech2CLine(O[0], O[1], At[0], At[1], mech2CC.green, 3))
  p.push(mech2CHead(At[0], At[1], At[0] - O[0], At[1] - O[1], mech2CC.green, 9))
  p.push(mech2CLine(O[0], O[1], Bt[0], Bt[1], mech2CC.amber, 3))
  p.push(mech2CHead(Bt[0], Bt[1], Bt[0] - O[0], Bt[1] - O[1], mech2CC.amber, 9))
  p.push(mech2CLine(Bt[0], Bt[1], At[0], At[1], mech2CC.red, 3))
  p.push(mech2CHead(At[0], At[1], At[0] - Bt[0], At[1] - Bt[1], mech2CC.red, 9))
  p.push(mech2CCircle(O[0], O[1], 3.5, mech2CC.ink))
  p.push(mech2CRight(O[0], O[1], 1, 0, 0, 1, 12, mech2CC.tealInk))
  p.push(mech2CArc(Bt[0], Bt[1], 42, angAB, 0, mech2CC.orange, 2))
  p.push(mech2CTxt(207, 267, '36.87°', 11.5, mech2CC.orange, 'middle', '700'))
  p.push(mech2CTxt(234, 146, 'A: 12 m/s east', 12.5, mech2CC.green, 'middle', '700'))
  p.push(mech2CTxt(162, 226, 'B: 9 m/s south', 12.5, mech2CC.amber, 'start', '700'))
  p.push(mech2CTxt(252, 196, 'v<tspan font-size="9.5" dy="3">AB</tspan><tspan dy="-3"> = (12, 9)</tspan>', 12.5, mech2CC.red, 'start', '700'))
  p.push(mech2CTxt(258, 214, '15 m/s — A as seen by B', 10.5, mech2CC.red, 'start', '600'))
  p.push(mech2CTxt(290, 372, 'subtract the components: v_AB = v_A − v_B = (12 − 0, 0 − (−9)) = (12, 9) — |v_AB| = √(12² + 9²) = 15 m/s', 11, mech2CC.ink, 'middle', '400'))
  return mech2CSvg(W, H, 'The 9-12-15 subtraction triangle for exercise L6: ship A steams 12 metres per second east and ship B steams 9 metres per second south from a common tail; the arrow from the tip of B to the tip of A is v AB equals 12 comma 9, magnitude 15 metres per second at 36.87 degrees north of east, with the right angle and the angle arc marked', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonMech203: Lesson = {
  id: 'pmech-relative-velocity-craft',
  number: '2.3',
  title: 'Relative Velocity Craft',
  concepts: [
    'frame of reference',
    'relative velocity v_AB = v_A − v_B',
    'the subtraction triangle',
    'nose-to-tail composition of frames',
    'the 3-4-5 deck-walker triangle',
    'closing speeds in one dimension',
    'no relative acceleration in free fall',
    'the ground, air and water trio',
  ],
  objectives: [
    'Define frame of reference and relative velocity, and compute the deck-walker’s ground velocity honestly: 3 m/s east across a deck steaming 4 m/s north is 5 m/s at 53.13° north of east — never the 3 + 4 = 7 of scalar addition',
    'Wield the subtraction law v_AB = v_A − v_B component by component: for the witness pair A = (5, 0) and B = (3, 4) m/s, obtain v_AB = (2, −4) with magnitude √20 ≈ 4.47 m/s at 63.43° south of east, and read it nose-to-tail off the subtraction triangle',
    'Price one-dimensional closing speeds by signed subtraction — 20 m/s overtaking 15 m/s drains the gap at 5 m/s, head-on it closes at 35 m/s — and state why opposite senses turn subtraction into addition',
    'Differentiate relative position: r_AB = r_A − r_B gives v_AB, and one more derivative gives a_AB = a_A − a_B; conclude the honest limit that free bodies sharing g = 10 m/s² have zero relative acceleration, so a co-falling observer sees straight-line drift',
    'Carry the craft across the trio of frames — deck and shore, aircraft and wind (200 m/s north plus 40 m/s east gives 203.96 m/s at 11.31°), boat and river — and verify every subtraction with the mirror law v_BA = −v_AB',
  ],
  prerequisites: ['pmech-trajectory-equation'],
  sources: ['ncert-class11-motion-straight-line', 'openstax-up1-relative-motion', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
  blocks: [
    /* ---------------- 1. the frame question ---------------- */
    { kind: 'heading', text: 'The Frame Question' },
    { kind: 'para', text: 'Lesson 2.2 (pmech-trajectory-equation) bent the projectile’s parabola into an equation, and every number on that curve was earned in one fixed arena: the ground. The ground is the frame of reference we inherited from the whole of chapter 1 — lesson after lesson of vans, trams and sprinters gliding along rails that were simply declared to stand still. Nothing in those pages announced the declaration, because nothing in those pages needed it: when every observer shares the same still track, velocity wears the costume of an absolute fact, a number attached to a body the way mass is. This lesson breaks that costume deliberately. Velocity was never absolute. It is a relation between a body and a witness, and in the plane the relation finally becomes too rich to hide behind a single signed number.' },
    { kind: 'para', text: 'Watch the break happen before any formalism. A walker strolls due east across a ship’s deck at 3 m/s — that is a fact the walker’s own legs can vouch for, measured against the deck. The ship, meanwhile, steams due north at 4 m/s relative to the water and the shore. A spectator on the quay watches the same walker and reports something neither walker nor ship could say: the person is crossing the water at 5 m/s, on a bearing 53.13° north of east — three east and four north fused into one diagonal. Three honest people, one walker, and two different velocities for the same motion at the same instant. No instrument is faulty; no report is a lie. Velocity is frame-dependent, and the arithmetic that converts between the reports is the entire craft of this lesson.' },
    { kind: 'callout', tone: 'definition', title: 'Frame of reference', text: 'A frame of reference is a choice of witness: a body declared to be at rest, an origin and a set of axes rigidly attached to it, and clocks that all observers in the frame share. Every velocity is a velocity in some frame — the number changes when the frame changes, even though the motion itself does not. The velocity of X as measured in the frame of Y is called the relative velocity of X with respect to Y, written v_XY and read “X as seen by Y”. A frame in which an unpushed body coasts in a straight line at steady speed is called inertial; every frame used in this lesson is inertial unless the prose says otherwise.' },
    { kind: 'para', text: 'The conversion rule is one subtraction, and it pays to meet it in numbers before it is dressed in symbols. Take body A steaming due east at 5 m/s — velocity (5, 0) in ground axes with east as x and north as y. Take body B making 3 m/s east and 4 m/s north — velocity (3, 4). Stand on A and ask: how does B move? B’s eastward drift is only 3 − 5 = −2 m/s (B falls behind to the west by 2 metres every second), and B’s northward drift is 4 − 0 = 4 m/s. So A sees B at (−2, 4) m/s. Stand on B and ask the reverse question: A gains 5 − 3 = 2 m/s eastward and loses 4 m/s of northerly advantage, so B sees A at (2, −4) m/s. Same two motions, opposite witnesses, opposite answers — and the two answers differ by nothing more than a sign apiece. That sign symmetry is the first taste of a law we shall prove and then draw.' },
    { kind: 'callout', tone: 'historical', title: 'Galileo’s cabin', text: 'In 1632 Galileo argued that the Earth’s motion could never be felt below decks: in a cabin of a ship sailing smoothly, he wrote, butterflies fly no differently, drops fall from the ceiling straight to the floor, and a thrown ball returns to your hand whether the ship rests or runs — provided the run is steady. His point was Copernican astronomy’s shield: the Earth’s rush through space is invisible to its passengers because only relative motion is observable. Physics later distilled the argument into the principle of relativity — the laws of motion look the same in every inertial frame — and our subtraction law is its daily arithmetic. When this lesson subtracts one velocity from another, it is tidying up exactly the invisibility Galileo noticed in that cabin.' },
    { kind: 'list', items: [
      'the frame question — why a velocity means nothing until a witness is named, and why the plane makes the question unavoidable',
      'the subtraction law — v_AB = v_A − v_B, the velocity of A as seen by B, done component by component',
      'reading the triangle — the witness pair A = (5, 0), B = (3, 4), whose answer √20 ≈ 4.47 m/s at 63.43° is drawn honest and at scale',
      'the deck and the shore — the walker’s ladder: 3 m/s east on a deck steaming 4 m/s north composes to 5 m/s at 53.13° north of east',
      'the trio of frames — ground, air and water, the airspeed-versus-ground-speed register, and the chain rule that joins any number of frames',
      'acceleration’s honest limit — differentiate relative position and discover the one subtraction gravity quietly cancels',
    ] },
    { kind: 'para', text: 'One reading rule before the craft begins. Every figure in this lesson is drawn to a stated scale — pixels per metre-per-second — and every arrow is plotted from its honest components, so angles and magnitudes can be checked with a ruler and a protractor, not taken on trust. Every number quoted in the prose belongs to one small cast: a deck-walker with his 3 east and 4 north, two steamers at (5, 0) and (3, 4), two trains at 20 m/s and 15 m/s, an aircraft with a 200 m/s airspeed meeting a 40 m/s wind, two ships at 12 east and 9 south. Learn the cast and the craft, and the examination paper holds no surprises — it can only reshuffle the same witnesses.' },

    /* ---------------- 2. the subtraction law ---------------- */
    { kind: 'heading', text: 'The Subtraction Law' },
    { kind: 'para', text: 'The straight-line chapter of class 11 already carried a seed of this craft in its §2.5: two objects on one rail, and the observation that their separation changes at the difference of their velocities. On a line the whole of relative velocity collapsed into signed arithmetic — plus meant one sense, minus the other, and the subtraction never had to think about direction because there were only two directions available. This lesson generalises that seed, and the generalisation is worth stating before it is drawn: in the plane the subtraction survives unchanged as a law between vectors, and everything new lives in how the subtraction is executed and read.' },
    { kind: 'callout', tone: 'theorem', title: 'The subtraction law', text: 'The velocity of A as seen by B is v_AB = v_A − v_B — B’s velocity subtracted from A’s, component by component, both velocities measured in one common frame (usually the ground). Two consequences ride along: the mirror law, v_BA = −v_AB — what B sees of A is the exact reverse of what A sees of B, same size, opposite bearing — and the chain law for three frames, v_AC = v_AB + v_BC, which lets relative velocities be compounded like links. The law is vectorial: subtracting speeds instead of vectors is the cardinal sin of the whole subject.' },
    { kind: 'para', text: 'One dimension first, to see how much the old seed already knew. Two trains run on parallel straight tracks: A at 20 m/s, B at 15 m/s. If both run the same way, A overtakes B and the gap between them drains at 20 − 15 = 5 m/s — sit in B and A crawls past at 5 m/s, which is why the faster train’s driver experiences the pass as unhurried. If instead they run at each other on adjacent tracks, the gap between the noses closes at 20 + 15 = 35 m/s — a full truck-length of closing every three seconds of ordinary road time, which is why head-on meetings are over before the eye has framed them. Both numbers come from the same subtraction with signs attached: v_A − v_B = 20 − (+15) = 5 when the velocities point the same way, and 20 − (−15) = 35 when they oppose. The minus sign of the law does the flipping silently.' },
    { kind: 'table', caption: 'The one-dimensional closing-speed register — the subtraction law with signs, witnessed by the 20 m/s and 15 m/s trains', head: ['situation', 'the two velocities (east positive)', 'closing speed v_A − v_B', 'what the gap does'], rows: [
      ['overtaking, same sense', 'A: +20 m/s · B: +15 m/s', '20 − 15 = 5 m/s', 'drains 5 m in every second'],
      ['head-on, opposite senses', 'A: +20 m/s · B: −15 m/s', '20 − (−15) = 35 m/s', 'drains 35 m in every second'],
      ['matched pace', 'A: +20 m/s · B: +20 m/s', '20 − 20 = 0 m/s', 'holds still — the trains share one frame'],
    ] },
    { kind: 'para', text: 'The third row of the table deserves a second look, because it quietly defines what a frame is. Two trains at matched pace have zero relative velocity: from either cab, the other train hangs motionless on the window, and the two vehicles are, for every mechanical purpose, one joint frame. This is why a passenger can pour tea in a dining car at 100 km/h without a tremor — relative to the car, the tea is at rest — and why two aircraft refuelling mid-air must match pace to the metre before the hose will live: matched velocity is shared framehood. Closing speed zero is not a failure of the law but its most useful verdict, and the exercise sets will return to it.' },
    { kind: 'para', text: 'Now let the plane have its say. In one dimension the subtraction had one job — keep the signs straight — because every vector was a number. In the plane, A might steam east while B climbs north-east at some skew angle, and “20 minus 15” no longer means anything: you cannot subtract a bearing from a bearing, and adding speeds as if they were prices is exactly how the 3 + 4 = 7 trap is born. The law survives by descending one floor, from vectors to their components. Write each velocity as an ordered pair in one agreed set of axes, subtract the x-pairs, subtract the y-pairs, and rebuild the answer into a magnitude and an angle. Every trick in the rest of the lesson — the triangle, the parallelogram, the wind, the river — is that four-move recipe worn as a picture.' },
    { kind: 'para', text: 'And the chain law makes the arithmetic compositional, which is what earns the word craft. If you know the velocity of A as seen by B, and the velocity of B as seen by C, addition hands you the velocity of A as seen by C: v_AC = v_AB + v_BC, the subscripts chaining like fractions cancelling in the middle. This is the nose-to-tail idea of chapter 1’s vector addition applied to frames instead of forces, and it means a long hierarchy — walker on deck, ship on water, water on shore — never needs a giant subtraction at the end. Chain the links and the far ends are related automatically. The deck-walker section lives on this law; the aircraft and river seats live on it again.' },

    /* ---------------- 3. reading the triangle ---------------- */
    { kind: 'heading', text: 'Reading the Triangle' },
    { kind: 'para', text: 'Time to walk the lesson’s official witness pair slowly, because every move it makes is a move the examinations will ask for. A steams due east at 5 m/s: in ground axes, $v_A = (5, 0)$. B climbs north-east at 3 m/s east and 4 m/s north: $v_B = (3, 4)$. The question “what does A see of B?” is the subtraction law verbatim: $v_{AB} = v_A - v_B$. Execute it component by component — east: 5 − 3 = 2; north: 0 − 4 = −4 — so $v_{AB} = (2, -4)$ m/s. A sees B drift east at 2 m/s while losing 4 m/s of northerly advantage every second: B slides away eastward and falls behind to the south. The magnitude is Pythagoras on the components: $\\sqrt{2² + 4²} = \\sqrt{20} \\approx 4.47$ m/s. Notice what did not happen: nobody added 2 and 4 to get 6, and nobody subtracted speeds 5 − 3 = 2 and called it done — the components were subtracted first, then squared, then summed, then rooted, in exactly that order.' },
    { kind: 'para', text: 'The angle needs one honest word about quadrants, because this is where marks are dropped. The components of v_AB are (+2, −4): east positive, north negative, so the answer points south of east, into the fourth quadrant of a map page. The reference angle inside the quadrant is atan(4/2) = atan(2) = 63.43°, and the quadrant statement converts it into a bearing: 63.43° south of east. If you quote the reference angle without the quadrant words, you have described a different vector — (2, +4) would sit 63.43° north of east and would be B’s view of A’s mirror, not A’s view of B. Every angle answer in relative velocity is a pair: a number of degrees and the line it leans from. Figure 1 draws the whole construction at 40 px per m/s, honest enough to measure.' },
    { kind: 'figure', caption: 'Figure 1 — The subtraction triangle at honest scale (40 px per m/s): v_B = (3, 4) and v_A = (5, 0) share a tail; v_AB = (2, −4) completes v_A = v_B + v_AB nose-to-tail, magnitude √20 ≈ 4.47 m/s, leaning 63.43° below the horizontal — with the parallelogram the two velocities span ghosted in dashes.', svg: mech2CFigSub() },
    { kind: 'para', text: 'Read Figure 1 in its two official languages. The subtraction language: both velocities drawn from one common tail, and the answer is the arrow that joins the two noses — from the tip of v_B to the tip of v_A — because that arrow is precisely what must be added to v_B to land on v_A. The addition language, which is the same picture read backwards: v_A = v_B + v_AB, with v_AB laid nose-to-tail after v_B, the two of them chaining into v_A the way the walker’s east leg chains into the ship’s north leg. The dashed ghost in the figure is the parallelogram spanned by the two velocities from their common tail; its fourth corner closes the geometry, and its diagonal from B’s nose to A’s nose is v_AB itself — which is why the old parallelogram law of vector addition and this triangle law of subtraction are one craft wearing two coats.' },
    { kind: 'para', text: 'Now run the mirror and watch the law pay for itself. What does B see of A? Subtract the other way: v_BA = v_B − v_A = (3 − 5, 4 − 0) = (−2, 4) m/s — every component of v_AB negated, exactly as the mirror law promised. Its magnitude is the same √20 ≈ 4.47 m/s, and its bearing is atan2(−2, 4) = 116.57° from due east, that is, 63.43° north of west: the same line of relative motion walked in the opposite direction. Physically this is sanity itself — A slides past B at exactly the rate B slides past A, and the distance between them falls at the same rate whichever bridge you compute it from. The distance between the bodies is frame-free; only the description of the drift changes with the witness. Whenever your two answers disagree in size, one of the subtractions was flipped, and the mirror law is the cheapest error trap the topic owns.' },
    { kind: 'callout', tone: 'warn', title: 'Three traps the triangle kills', text: 'Trap one: subtracting speeds instead of vectors — 5 − 3 = 2 m/s is not the answer to “what does A see of B”; the directions carry half the information, and dropping them invents a smaller world. Trap two: flipping the order — v_AB and v_BA are opposites, so an answer with the right magnitude but a bearing 180° out belongs to the other witness. Trap three: quoting atan(4/2) = 63.43° without its quadrant — the components (+2, −4) say south of east, and the bare number 63.43° is a different vector. The component recipe — subtract, square, add, root, then name the quadrant — is the antidote to all three at once.' },
    { kind: 'para', text: 'The recipe deserves its final polish as a checklist, because under examination pressure it is executed, not admired. Write both velocities as component pairs in one declared set of axes — east–north is the habit of this book, with east as x and north as y. Subtract x from x and y from y, never mixing them. Rebuild the magnitude by Pythagoras and the reference angle by the arctangent of the component pair, choosing the quadrant from the signs of the components rather than from hope. Then translate: name the bearing from a stated reference line, and — the step examiners reward in words — say who sees whom doing what. An answer like “B drifts past A at 4.47 m/s, 63.43° south of east” is not decoration; it is the frame question answered, which is the question the topic exists to ask.' },

    /* ---------------- 4. the deck and the shore ---------------- */
    { kind: 'heading', text: 'The Deck and the Shore' },
    { kind: 'para', text: 'The walker on the ship deserves his own section, because his motion composes rather than compares — and composition needs one new word. When two velocities are added nose-to-tail, the sum is called the resultant: the single arrow that starts where the first arrow started and ends where the second ended, doing the work of both. The walker’s two frames chain like this: he moves relative to the ship at 3 m/s east, the ship moves relative to the shore at 4 m/s north, and the chain law from the subtraction section — v_AC = v_AB + v_BC — hands over the whole ladder in one line: the walker’s velocity relative to the shore is (3, 0) + (0, 4) = (3, 4) m/s. The legs are perpendicular, so the resultant is Pythagoras’ own triangle: 3² + 4² = 5², a ground speed of exactly 5 m/s, on a bearing atan(3/4) = 36.87° from north, which is 53.13° north of east. Figure 2 draws the ladder at 42 px per m/s with the right angle marked.' },
    { kind: 'figure', caption: 'Figure 2 — The deck-walker composition at honest scale (42 px per m/s): the ship’s 4 m/s north and the walker’s 3 m/s east across the deck chain nose-to-tail into the resultant ground velocity of 5 m/s at 53.13° north of east — the 3-4-5 triangle ringed, its right angle marked, the drift angle drawn at the common tail.', svg: mech2CFigDeck() },
    { kind: 'para', text: 'Figure 2 rewards a slow read, because it holds all three observers at once. From the shore frame — the picture as drawn — the walker traces the amber diagonal, 5 m/s at 53.13° north of east, crossing the water on the hypotenuse of the ringed triangle. From the deck frame, the same walker is doing something much duller: strolling due east at 3 m/s, one metre of deck every third of a second, the deck itself sliding north beneath him at 4. The right angle between the arrows is not decoration; it is the reason the arithmetic is the cleanest in the book. And the trap announces itself: 3 + 4 = 7 is what you get by treating perpendicular velocities as prices to be summed. The shore observer does not credit 7 m/s; the speedometer truth is 5, because direction costs. Any two of the triangle’s three sides let you rebuild the third — that is the whole game, and it is why the 3-4-5 triangle is the most examined right triangle in kinematics.' },
    { kind: 'para', text: 'The ladder generalises beyond two rungs without any new machinery. If the ship were itself sailing in a current, the chain would run walker-to-deck, deck-to-water, water-to-seabed, three additions nose-to-tail, and the subscripts would cancel down the middle exactly as promised: v_walker,seabed = v_walker,deck + v_deck,water + v_water,seabed. There is even a quiet honesty condition to notice: the chain law assumes the middle frame is rigid — one velocity for the whole deck — and inertial, not accelerating. A ferry that accelerates, brakes, or turns mid-stride is not one frame but a family of them, and the tidy addition holds rung by rung only while each rung’s frame is steady. Every register in this lesson obeys that condition; the accelerating-frame subtleties belong to later chapters and are flagged, not fudged, here.' },
    { kind: 'callout', tone: 'exam', title: 'How the paper asks it', text: 'Examiners grade the frame discipline as much as the arithmetic. Name the frames with commas — v_walker,ship is walker-as-seen-by-ship — because a reversed pair of subscripts flips the answer for free. Carry the reference direction with every angle: “53.13° north of east” earns the mark, bare “53.13°” does not. State the frame in the final sentence: “in the shore frame the walker moves at 5 m/s” closes the loop the question opened. And when the paper gives a resultant and one leg, it is inviting the subtraction read backwards — recover the missing leg by subtracting, exactly as L2 does with the same 3-4-5 triangle.' },
    { kind: 'para', text: 'That backward read is worth one worked breath, because it converts the composition into a second subtraction. Suppose the shore observer reports the walker at 5 m/s, 53.13° north of east — the components are (3, 4) — and the ship’s log reports 4 m/s due north, components (0, 4). What was the walker doing on his own deck? Subtract: (3, 4) − (0, 4) = (3, 0), a plain 3 m/s east across the planks. The unknown rung of the ladder falls to the same component subtraction that opened the lesson, which is the quiet moral of the whole section: addition and subtraction are one tool seen from the two ends of the chain, and the examination paper is entitled to hand you either end.' },

    /* ---------------- 5. the trio of frames ---------------- */
    { kind: 'heading', text: 'The Trio of Frames: Ground, Air, Water' },
    { kind: 'para', text: 'Retire the walker for a moment and promote his ladder to the three theatres where the craft earns its living. The deck-and-shore register you have just watched. The air register is the aircraft’s: the speed an aircraft reads on its own instruments is the airspeed — its velocity relative to the air mass it flies through — while what the radar on the ground sees is the ground speed, its velocity relative to the earth. The two differ by the wind, because the air mass is itself a moving frame: ground velocity = air velocity + wind velocity, chained exactly like walker-deck-shore. A jet with a 200 m/s airspeed pointed due north in a 40 m/s east wind is, in the ground frame, moving at √(200² + 40²) = √41600 ≈ 203.96 m/s on a track 11.31° east of north — the wind leaning the whole aircraft sideways, a drift the pilot must crab against to hold a map heading. The full wind triangle is worked as exercise L5 with its figure.' },
    { kind: 'para', text: 'The water register is the boat’s, and it is the next lesson’s home ground: a boat’s speed through the water and the river’s current compose into a track over the riverbed by the same chain, and the two classic questions — how to cross in the shortest time and how to cross by the shortest path — are two different choices of heading, both executed by this lesson’s subtraction. The rain register completes the trio from the receiving end: rain has a velocity in the ground frame, a walking man has one, and the rain’s velocity in the man’s frame — which sets the angle at which the drops strike him and the tilt he must give his umbrella — is again a subtraction, rain minus man. That umbrella problem is seat 2.4’s second register, and it will be worked there in its full glory; here it stands only as proof that the trio’s pattern — two frames, one subtraction, one honest angle — is the same pattern everywhere.' },
    { kind: 'table', caption: 'The trio of frames — one chain law, three costumes, each row a two-frame subtraction or addition the chapter rides', head: ['theatre', 'the two frames in play', 'the chain that answers', 'this chapter’s witness'], rows: [
      ['deck and shore', 'walker–ship, ship–shore', 'v_walker,shore = v_walker,ship + v_ship,shore', '3 m/s east + 4 m/s north = 5 m/s at 53.13° N of E'],
      ['aircraft and wind', 'plane–air, air–ground (the wind)', 'v_plane,ground = v_plane,air + v_air,ground', '200 m/s north + 40 m/s east = 203.96 m/s at 11.31°'],
      ['boat and river', 'boat–water, water–ground (the current)', 'v_boat,ground = v_boat,water + v_water,ground', 'the river seat (2.4) rides this chain next'],
    ] },
    { kind: 'para', text: 'Why the trio matters beyond the examination hall is worth one plain paragraph. Airspeed and ground speed are different numbers with different jobs: the airspeed sets what the wings feel — lift, stall, the honest limit of the aircraft — while the ground speed sets what the timetable feels, and the two can differ by the whole wind when a jet bucks a jet stream. Navigation is the chain law performed daily: pick the heading that makes the resultant track pass through the destination, which is a subtraction run backwards. River pilots read ferry crossings the same way, and every one of these daily computations is the four-move recipe — components, subtract, rebuild, name the bearing — dressed in a professional uniform. The craft is not a school artefact; it is how motion is booked in the world.' },
    { kind: 'para', text: 'One more habit completes the register: nested frames are frames still, and each is entitled to its own honest description. The walker crossing the deck at 3 m/s east is, from the crow’s nest above him, a walker crossing a deck; from the quay, a diagonal streak at 5 m/s; from another walker strolling beside him at the same pace, a stationary neighbour. All three descriptions are simultaneously true and simultaneously useful, and nothing in the physics prefers one to another for inertial frames — Galileo’s cabin again, now as bookkeeping. What the subtraction law contributes is the guarantee that the descriptions interconvert by arithmetic alone, with no new physics to buy at any rung of the ladder.' },

    /* ---------------- 6. acceleration's honest limit ---------------- */
    { kind: 'heading', text: 'Acceleration’s Honest Limit' },
    { kind: 'para', text: 'Position belongs to the same family as velocity, and it is worth formalising the family properly, because the formalisation buys a deep result almost for free. Define relative position exactly as relative velocity was defined: r_AB is the position of A as measured in B’s frame — the arrow from B to A, component by component, in one common axis set. Differentiate it with respect to time and the derivative of a difference is the difference of the derivatives, so $v_{AB} = v_A - v_B$ — the subtraction law, now earned rather than asserted. Differentiate once more and the same rule applies again: the honest second derivative is $a_{AB} = a_A - a_B$, the difference of the two accelerations, component by component. Relative acceleration is the subtraction law applied one floor lower, and everything the lesson has taught about subtracting components transfers without a single new trick.' },
    { kind: 'para', text: 'Now apply the new tool to the one force that acts on everything in this chapter’s worlds: gravity. Every freely falling body near the Earth falls with the same acceleration — g = 10 m/s² downward in this chapter’s convention, the real 9.8 m/s² having been named honestly at the chapter’s opening. So take any two free bodies, a thrown stone and a dropped one, a projectile and its observer: a_A = a_B = g downward, and the subtraction gives a_AB = g − g = 0. Zero relative acceleration. With no relative acceleration, the relative velocity cannot change, and a body seen to move at constant velocity in a straight line — by the definition this book has used since chapter 1 — is in uniform straight-line motion. The conclusion is startling enough to slow down for: a projectile watched by a co-falling observer flies a straight line. The parabola, the whole subject of lessons 2.1 and 2.2, is a property of the ground frame; drop the frame alongside the projectile and the curve un-bends into a line.' },
    { kind: 'para', text: 'Watch the un-bending happen in numbers, because it is cheap and beautiful. Launch a stone horizontally at u = 20 m/s from a cliff’s edge and let it fall. In the ground frame its horizontal velocity stays 20 m/s while its vertical velocity grows downward at 10 m/s per second — the perpendicular pair that bends the path into a parabola. Now observe from a frame that dropped from rest at the launch instant: that frame gains exactly the same downward 10t as the stone, so the stone’s velocity relative to it is (20, 0) m/s at every instant, first and last. The stone therefore crosses that frame in a straight horizontal line at a steady 20 m/s — the vertical component, the only thing a parabola is, has been cancelled by the falling of the witness. Equally: two stones released together at different horizontal speeds see their gap grow steadily in the co-falling frame — drifting apart in a straight line at their launch-speed difference, with no vertical drama at all.' },
    { kind: 'callout', tone: 'insight', title: 'The one subtraction gravity cancels', text: 'Every relative-velocity question in this chapter subtracts two velocities that gravity is busy bending — and gravity, by blessing both bodies with the same g, subtracts itself out. a_AB = a_A − a_B = 0 for any pair of free bodies is the honest limit of the differentiation law: co-falling witnesses see straight lines and steady rates. It is the seed of a deep idea — that a freely falling frame is locally indistinguishable from a gravity-free one — which later chapters will grow into the equivalence principle. Claimed here only for pairs of free bodies in a uniform field, it is already enough to explain why a dropped camera films a thrown ball flying flat and true.' },
    { kind: 'para', text: 'The limit is honest precisely because it is a limit, not a universal. When the two frames are driven — engines, brakes, rockets, a car standing on its brakes while the other coasts — the accelerations differ, a_AB is not zero, and the relative motion bends exactly as the subtraction says. Two walkers at steady 3 m/s and 4 m/s on parallel pavements share a_AB = 0 and see each other in uniform straight-line drift; put one on a bus that brakes and the passenger sees the pavement’s lamps lean forward as a_AB switches on. Nothing in the subtraction law privileges free fall as magic — it is simply the one case where the two accelerations cancel identically, because gravity hands the same acceleration to everything that is allowed to fall. Hold both halves of that sentence and the tool stays honest.' },

    /* ---------------- 7. the craft gathered ---------------- */
    { kind: 'heading', text: 'The Craft Gathered' },
    { kind: 'para', text: 'Five moves now compress into a habit. Name the frames — every velocity is a velocity of something as seen by something, and the comma notation keeps the order honest. Choose one axis set and convert: components east–north, signs declared. Subtract or chain: v_AB = v_A − v_B for comparisons, v_AC = v_AB + v_BC for ladders, executed component by component either way. Rebuild: Pythagoras for the magnitude, arctangent for the reference angle, quadrant named from the signs of the components. Then translate back into witnesses: who sees whom, at what speed, on what bearing, in which frame. The habit runs in four lines of working for any of the lesson’s witnesses, and its checks — the mirror law v_BA = −v_AB and the closing-speed table — catch nearly every error the topic can produce.' },
    { kind: 'para', text: 'The one-dimensional register even has a moving picture. Figure 3 lays the 20 m/s and 15 m/s trains on parallel tracks as an honest time-lapse, drawn at 2 px per metre, with snapshots at t = 0 s, 2 s and 4 s. In the same-direction strip the 93 m gap drains to 83 m and then to 73 m — ten metres in every two seconds, the 20 − 15 = 5 m/s subtraction made visible as a slower chase. In the head-on mirror strip the 193 m gap collapses to 123 m and then to 53 m — seventy metres in every two seconds, 20 + 15 = 35 m/s — while the boxes themselves glide toward each other exactly as their speeds dictate. Measure any snapshot with a ruler: the trains advance 40 m and 30 m in each two-second step, and the gap obeys its law in every frame of the strip. Closing speed is the one relative-velocity quantity you can watch with a stopwatch and a fence post — and it is the same signed subtraction the plane executes component by component.' },
    { kind: 'figure', caption: 'Figure 3 — Closing speeds as an honest time-lapse (2 px per metre, snapshots at t = 0 s, 2 s, 4 s): same direction, the 93 m gap drains at 20 − 15 = 5 m/s (93 → 83 → 73 m); head-on, the 193 m gap closes at 20 + 15 = 35 m/s (193 → 123 → 53 m) — one signed subtraction, two senses.', svg: mech2CFigClose() },
    { kind: 'list', items: [
      'subtraction law — v_AB = v_A − v_B, component by component: the witness pair (5, 0) and (3, 4) gives v_AB = (2, −4), √20 ≈ 4.47 m/s at 63.43° south of east',
      'mirror law — v_BA = −v_AB: the same √20 walked the other way, bearing 180° rotated, distance falling at the same rate from both bridges',
      'chain law — v_AC = v_AB + v_BC: 3 m/s east on a deck steaming 4 m/s north composes to 5 m/s at 53.13° north of east, the 3-4-5 triangle',
      'closing speeds — signed subtraction in one dimension: 20 − 15 = 5 m/s overtaking, 20 + 15 = 35 m/s head-on, 0 m/s at matched pace',
      'the trio of frames — airspeed versus ground speed: 200 m/s north in a 40 m/s east wind tracks at 203.96 m/s, 11.31° east of north',
      'the honest limit — a_AB = a_A − a_B = 0 for free bodies sharing g, so a co-falling observer sees the parabola un-bend into a straight line',
    ] },
    { kind: 'para', text: 'One last craft idea deserves its paragraph, because examinations are growing fond of it and the lesson now owns every tool it needs: closest approach. When the relative velocity of A with respect to B is constant in direction — which it is whenever a_AB = 0, our honest limit — A’s path across B’s frame is a straight line, and the gap |r_AB| shrinks while the approach component does work and grows again afterwards. The instant of minimum distance is the abeam moment: the instant when the line of sight stands perpendicular to the relative velocity, the bearing swinging from ahead to astern through exactly one right angle. Take the book’s two walkers: A at 3 m/s east on one pavement, B at 4 m/s east on a parallel pavement 30 m away. The relative velocity is v_AB = (3 − 4, 0) = (−1, 0) m/s: purely along the roads, a steady 1 m/s. The cross-road separation never changes at all, the along-road offset sweeps past zero at that steady 1 m/s, and so the distance never drops below 30 m — its minimum, struck exactly when B draws level, the abeam instant. The gap between the walkers is 30 m of pure sideways separation, minimum and permanent, while the line of sight rotates smoothly from ahead, through abeam, to astern.' },
    { kind: 'para', text: 'The next lesson picks the craft up mid-stride. River-Boat and Rain-Man Registers (2.4) is this lesson’s subtraction performed twice over with water and weather: the boat choosing between the fastest crossing and the straightest one, the man tilting his umbrella against rain that his own motion has tilted. Nothing new will be needed — components, the chain law, and the honest quadrant discipline of this page. That is the test of a tool worth carrying: the next world only reshuffles the witnesses. Subtract honestly, draw honestly, and the plane’s moving crowds give up their secrets one component at a time.' },
    { kind: 'formula', name: 'The subtraction law', latex: 'v_{AB} = v_A - v_B', note: 'the velocity of A as seen by B, both measured in one common frame — the witness pair gives v_AB = (2, −4) m/s, magnitude √20 ≈ 4.47 m/s at 63.43° south of east' },
    { kind: 'formula', name: 'The mirror and the chain', latex: 'v_{BA} = -v_{AB} \\qquad v_{AC} = v_{AB} + v_{BC}', note: 'what B sees of A is the reverse of what A sees of B; relative velocities compound along a ladder — walker-deck-shore: (3, 0) + (0, 4) = (3, 4) m/s' },
    { kind: 'formula', name: 'Differentiating relative position', latex: 'r_{AB} = r_A - r_B \\;\\Rightarrow\\; v_{AB} = v_A - v_B \\;\\Rightarrow\\; a_{AB} = a_A - a_B', note: 'the law inherits down the derivative ladder — and for two free bodies a_AB = 0, so a co-falling observer sees straight-line drift at constant relative velocity' },

    /* ---------------- quiz ---------------- */
    { kind: 'quiz', title: 'The five-question check on the craft', items: [
      {
        q: 'The velocity of A as seen by B — written v_AB — is computed from the two ground-frame velocities as',
        options: [
          'v_A − v_B — B’s velocity subtracted from A’s, component by component',
          'v_B − v_A — A’s velocity subtracted from B’s',
          'v_A + v_B — the two velocities added nose-to-tail',
          '|v_A| − |v_B| — the difference of the two speeds, with signs discarded',
        ],
        answer: 0,
        explain: 'The subscript reads “A as seen by B”, and the law subtracts B from A: v_AB = v_A − v_B, executed on components. Reversing the order computes the opposite witness — v_BA, the mirror image with the bearing flipped 180°. Adding the velocities answers frame composition, not frame comparison, and subtracting bare speeds discards the directions that make the quantity a vector at all.',
      },
      {
        q: 'A walker strolls 3 m/s east across the deck of a ship steaming 4 m/s north. The shore observer measures the walker’s ground speed as',
        options: [
          '5 m/s, on a bearing 53.13° north of east',
          '7 m/s — the two speeds added',
          '1 m/s — the two speeds subtracted',
          '4 m/s — the ship’s speed dominating the stroll',
        ],
        answer: 0,
        explain: 'Velocities add as vectors: 3 east and 4 north are perpendicular legs, so the ground speed is √(3² + 4²) = 5 m/s at atan(3/4) = 53.13° north of east. The 3 + 4 = 7 answer is the classic scalar-addition trap — perpendicular velocities are not prices and cannot be summed. Subtracting gives 1 only for opposite senses, and the ship’s 4 alone forgets that the walker carries 3 east of his own.',
      },
      {
        q: 'Two trains run on parallel tracks at 20 m/s and 15 m/s. Head-on — each moving toward the other — the gap between their noses closes at',
        options: [
          '5 m/s',
          '17.5 m/s, the average of the two speeds',
          '20 m/s, the faster train’s speed',
          '35 m/s',
        ],
        answer: 3,
        explain: 'Closing speed is the signed subtraction v_A − v_B: opposite senses enter with opposite signs, so 20 − (−15) = 35 m/s — the gap drains 35 metres in every second. The 5 m/s answer belongs to the overtaking case where the senses agree (20 − 15), and no averaging rule exists here: the gap shrinks at the full combined rate, never at a compromise.',
      },
      {
        q: 'A steams at (5, 0) m/s and B steams at (3, 4) m/s, in ground axes. The magnitude of v_AB = v_A − v_B is',
        options: [
          '2 m/s',
          '6 m/s',
          '√20 ≈ 4.47 m/s',
          '√6 ≈ 2.45 m/s',
        ],
        answer: 2,
        explain: 'Subtract the components first: v_AB = (5 − 3, 0 − 4) = (2, −4). Pythagoras then gives √(2² + 4²) = √20 ≈ 4.47 m/s. The 6 m/s option adds the components like scalars before squaring — the 3 + 4 = 7 trap in miniature — and √6 squares the sum instead of summing the squares; the honest order is subtract, square, add, root.',
      },
      {
        q: 'Two stones fall freely side by side, one released a moment after the other. What does one stone see of the other?',
        options: [
          'the other accelerating away at g = 10 m/s²',
          'the other drifting in a straight line at constant relative velocity — they share the same acceleration',
          'the other hanging at rest for the whole fall',
          'the other curving away along a parabola',
        ],
        answer: 1,
        explain: 'Both bodies fall with the same acceleration g downward, so a_AB = a_A − a_B = 0: no relative acceleration. With the relative velocity constant, each stone sees the other move uniformly in a straight line — the honest limit of the differentiated subtraction law. The parabola belongs to the ground frame, and the shared g is exactly what cancels it for a co-falling witness.',
      },
    ] },

    /* ---------------- exercises ---------------- */
    { kind: 'exercises', title: 'Exercises — the craft in the hands', sets: [
      { level: 'L1', questions: [
        {
          q: 'Car P runs east at 30 m/s and car Q runs east at 20 m/s on a parallel lane, Q ahead. Compute the closing speed of the gap between them and the time P needs to close a 90 m gap, naming the frame in which each speed was measured and what Q’s driver experiences.',
          solution: [
            'Declare the frame and the signs: both velocities are ground-frame, east positive — v_P = +30 m/s, v_Q = +20 m/s.',
            'Subtract with signs: v_PQ = v_P − v_Q = 30 − 20 = +10 m/s — the gap drains at 10 m/s.',
            'Time to close: the 90 m gap shrinks 10 m in every second, so t = 90/10 = 9 s.',
            'Frame honesty: the 10 m/s is P’s velocity as seen by Q — in Q’s frame, P approaches at 10 m/s while the lane slides backward at 20 m/s; the ground frame merely supplied the two witnesses to subtract.',
          ],
          answer: 'closing speed 30 − 20 = 10 m/s; the 90 m gap closes in 9 s (both speeds ground-frame, east positive)',
        },
        {
          q: 'The same two cars meet head-on: P east at 30 m/s, Q west at 20 m/s, with 150 m between their noses. Find the closing speed and the time to contact, and explain why the subtraction turned into an addition.',
          solution: [
            'Set east positive: v_P = +30 m/s and v_Q = −20 m/s — the westward run enters with a minus.',
            'Subtract: v_PQ = v_P − v_Q = 30 − (−20) = +50 m/s — the gap closes at 50 m/s.',
            'Contact time: 150/50 = 3.0 s from the stated instant.',
            'Why addition: subtracting Q’s velocity cancels its westward sense against P’s eastward sense — subtracting a negative is adding — so the 50 m/s is exactly the speed of Q’s approach in P’s frame, the head-on register 20 + 15 = 35 reborn with 30 and 20.',
          ],
          answer: 'closing speed 30 − (−20) = 50 m/s; contact after 150/50 = 3.0 s',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A deck-walker’s ground velocity is 5 m/s at 53.13° north of east while the ship steams 4 m/s due north. Find the walker’s velocity relative to the ship, the east and north ground components of his motion, and how far east and north of his start he is after 8 s.',
          solution: [
            'Rebuild the ground components from the pinned triangle: 5 m/s at 53.13° north of east is (3, 4) m/s — since 3² + 4² = 5² and atan(3/4) = 36.87° from north, i.e. 53.13° from east.',
            'Subtract the ship’s rung: v_walker,ship = v_walker,shore − v_ship,shore = (3, 4) − (0, 4) = (3, 0) m/s — a plain 3 m/s east across the deck, the composition read backwards.',
            'Ground displacement in 8 s: east 3 × 8 = 24 m, north 4 × 8 = 32 m — magnitude 5 × 8 = 40 m along the 53.13° bearing.',
            'Check the geometry: 24 and 32 are the perpendicular legs of a 3-4-5 triangle scaled by 8, and 24 + 32 = 56 m of leg-path exceeds the 40 m hypotenuse — direction costs, as always.',
          ],
          answer: 'v_walker,ship = (3, 0) m/s — 3 m/s east on deck; ground legs 24 m east and 32 m north in 8 s (40 m at 53.13° N of E)',
        },
        {
          q: 'On the same ship the walker instead walks 3 m/s due west across the deck. Find the ground velocity as components, magnitude and bearing, and state the speed a shore observer credits — then explain why it is still 5 m/s.',
          solution: [
            'Chain the frames: v_walker,shore = v_walker,ship + v_ship,shore = (−3, 0) + (0, 4) = (−3, 4) m/s.',
            'Magnitude: √((−3)² + 4²) = √25 = 5 m/s — the same 3-4-5 triangle with the east leg now pointing west.',
            'Bearing: the components (−3, +4) point 36.87° west of north — atan(3/4) measured away from north, quadrant named from the signs.',
            'Why still 5: the speed depends on the sizes of the two perpendicular legs, 3 and 4, not on which way the 3 points — reversing a leg keeps 3² + 4² = 5² and only swings the bearing, from 53.13° north of east to 36.87° west of north.',
          ],
          answer: 'ground velocity (−3, 4) m/s: 5 m/s at 36.87° west of north — same speed, swung bearing',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A moves at (0, 5) m/s and B moves at (4, 3) m/s, components in east–north axes. Compute v_AB = v_A − v_B, its magnitude, and its direction as an angle measured from due east, stating the quadrant honestly and checking the sense of the drift in words.',
          solution: [
            'Subtract component-wise: v_AB = (0 − 4, 5 − 3) = (−4, 2) m/s.',
            'Magnitude: √((−4)² + 2²) = √20 ≈ 4.47 m/s — the lesson’s own √20, reborn from mirrored components.',
            'Direction: the components (−4, +2) sit in the second quadrant; atan2(2, −4) = 180° − 26.57° = 153.43° from due east — that is, 26.57° north of west.',
            'Sense check: A (northbound at 5) watched by B (climbing north-east at (4, 3)) should drift backward and north in B’s frame — (−4, 2) says exactly that: west gain, north gain.',
          ],
          answer: 'v_AB = (−4, 2) m/s: magnitude √20 ≈ 4.47 m/s at 153.43° from east (26.57° north of west)',
        },
        {
          q: 'For the same pair, compute v_BA, verify the mirror law v_BA = −v_AB component by component, and give the bearing of v_BA from due east — confirming that both witnesses agree on how fast the separation changes.',
          solution: [
            'Subtract the other way: v_BA = v_B − v_A = (4 − 0, 3 − 5) = (4, −2) m/s.',
            'Mirror check: (4, −2) = −(−4, 2) — every component of v_AB negated, so v_BA = −v_AB exactly.',
            'Magnitude: √(16 + 4) = √20 ≈ 4.47 m/s, identical to |v_AB| — the two witnesses cannot disagree about the rate.',
            'Bearing: atan2(−2, 4) = −26.57°, i.e. 26.57° south of east — which is 153.43° − 180°, the same line of drift walked the opposite way.',
          ],
          answer: 'v_BA = (4, −2) m/s = −v_AB: magnitude √20 ≈ 4.47 m/s at −26.57° (26.57° south of east)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Rain falls vertically at 10 m/s while a car drives east at 10 m/s. Find the velocity of the rain as seen from the car — components, magnitude, angle from the vertical — and say which way the streaks slant across the side window.',
          solution: [
            'Take east and up positive: rain v_r = (0, −10) m/s, car v_c = (10, 0) m/s.',
            'Subtract the car’s frame: v_r,car = v_r − v_c = (0 − 10, −10 − 0) = (−10, −10) m/s.',
            'Magnitude: √(100 + 100) = √200 ≈ 14.14 m/s; angle from the vertical: atan(10/10) = 45°.',
            'The streaks carry a backward (west) leg equal to their downward leg: on the side window they slant at 45° toward the rear of the car — the car’s own eastward motion is borrowed by every drop, which is why stopped cars see vertical rain and driving cars see slanted rain.',
          ],
          answer: 'apparent rain velocity (−10, −10) m/s: √200 ≈ 14.14 m/s at 45° from the vertical, slanting toward the rear',
        },
        {
          q: 'Now the rain comes down at 10 m/s but tilted 30° from the vertical, so its velocity is 5 m/s east and 8.66 m/s down. A man jogs due east at 5 m/s. Show that the rain appears vertical to him, and give the apparent speed — the umbrella problem’s 1-D doorway.',
          solution: [
            'Rain velocity: v_r = (5, −8.66) m/s; man: v_m = (5, 0) m/s.',
            'Subtract: v_r,man = (5 − 5, −8.66 − 0) = (0, −8.66) m/s.',
            'The east components cancel exactly — the man runs with the rain’s horizontal drift, so no horizontal relative motion survives.',
            'Apparent velocity 8.66 m/s straight down: the umbrella stays vertical, and the apparent speed has dropped from 10 to 8.66 m/s because running with the drift removes the slant’s sideways sting — seat 2.4 generalises this to any walking speed.',
          ],
          answer: 'apparent rain velocity (0, −8.66) m/s — vertical at 8.66 m/s, since 5 − 5 = 0 cancels the tilt',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'An aircraft holds an airspeed of 200 m/s due north while a steady wind blows 40 m/s due east. Using the solution figure, find the ground velocity — components, magnitude, and drift angle east of north — and state what heading the pilot must hold to actually make good a due-north track.',
          solution: [
            'Chain the frames: v_ground = v_plane,air + v_air,ground = (0, 200) + (40, 0) = (40, 200) m/s in east–north components.',
            'Magnitude: √(40² + 200²) = √41600 ≈ 203.96 m/s — the wind adds a sideways leg to the airspeed, exactly as the solution figure draws at 0.9 px per (m/s).',
            'Drift angle: atan(40/200) = atan(0.2) = 11.31° east of north — the nose points north, the track over the ground leans east.',
            'To hold a due-north ground track the pilot must crab 11.31° west of north, so that the wind’s eastward lean is cancelled by the heading — the same backward subtraction the river boat performs next lesson.',
          ],
          answer: 'ground velocity (40, 200) m/s: √41600 ≈ 203.96 m/s at 11.31° east of north; crab 11.31° west of north for a due-north track',
          figures: [
            {
              caption: 'the L5 wind triangle: airspeed 200 m/s north plus wind 40 m/s east compose to ground velocity 203.96 m/s at 11.31° east of north — drawn at 0.9 px per (m/s) with the right angle and the drift angle marked',
              svg: mech2CFigWind(),
            },
          ],
        },
        {
          q: 'The same aircraft (airspeed 200 m/s north) meets a west wind so steady that its track drifts 30° east of north. Find the wind’s speed and the resulting ground speed, and state the rule that connects drift angle to the wind-to-airspeed ratio.',
          solution: [
            'Drift geometry: the wind is the side leg, the airspeed the adjacent leg, so tan(30°) = wind/airspeed — wind = 200 × tan(30°) = 200 × 0.5774 ≈ 115.47 m/s.',
            'Ground speed: the resultant of perpendicular legs 200 and 115.47 is 200/cos(30°) = √(200² + 115.47²) ≈ 230.94 m/s.',
            'Check by the triangle’s own rule: hypotenuse equals the adjacent leg over the cosine of its angle — 200/cos(30°) ≈ 230.94 m/s, matching Pythagoras on the legs 200 and 115.47 ✓.',
            'The rule: the drift angle is set by the ratio wind/airspeed through the tangent — doubling the wind does not double the angle, because tangent, not proportion, rules the triangle.',
          ],
          answer: 'wind ≈ 115.47 m/s; ground speed 200/cos30° ≈ 230.94 m/s at 30° east of north',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Ship A steams 12 m/s east; ship B steams 9 m/s south. Using the solution figure, compute v_AB = v_A − v_B, its magnitude, and its bearing from due east, and interpret what the bridge of B watches A do.',
          solution: [
            'Components in east–north axes: v_A = (12, 0) and v_B = (0, −9) m/s — B’s southward run enters with a minus on the north axis.',
            'Subtract: v_AB = (12 − 0, 0 − (−9)) = (12, 9) m/s — cancelling B’s southward motion hands A a northward leg, as the solution figure’s red arrow shows.',
            'Magnitude: √(12² + 9²) = √225 = 15 m/s; bearing: atan(9/12) = 36.87° north of east — the 9-12-15 triangle, drawn honest and at scale in the figure.',
            'From B’s bridge, A sweeps past at 15 m/s on a bearing 36.87° north of east: B’s own southing is precisely what tilts A’s approach above the horizontal.',
          ],
          answer: 'v_AB = (12, 9) m/s: 15 m/s at 36.87° north of east — the 9-12-15 subtraction triangle',
          figures: [
            {
              caption: 'the L6 subtraction triangle: A’s 12 m/s east and B’s 9 m/s south share a tail; the arrow from B’s nose to A’s nose is v_AB = (12, 9), magnitude 15 m/s at 36.87° north of east — the 9-12-15 triangle with its right angle and angle arc marked',
              svg: mech2CFigShips(),
            },
          ],
        },
        {
          q: 'For the same two ships, compute v_BA, verify it equals −v_AB component by component, and state its bearing from due east. Then explain why both bridges agree on the distance between the ships at every instant even though they report opposite velocities.',
          solution: [
            'Subtract the other way: v_BA = v_B − v_A = (0 − 12, −9 − 0) = (−12, −9) m/s.',
            'Mirror check: (−12, −9) = −(12, 9), so v_BA = −v_AB exactly — every component negated.',
            'Magnitude: √(144 + 81) = √225 = 15 m/s — the same 15, opposite bearing; atan2(−9, −12) gives 180° + 36.87° = 216.87° from due east, i.e. 36.87° south of west.',
            'The separation is frame-free: |r_AB| is one geometric fact about the two ships, while v_AB and v_BA are two descriptions of how that fact changes — equal in size, opposite in direction, so both bridges compute the same shrinking rate of the same distance.',
          ],
          answer: 'v_BA = (−12, −9) m/s = −v_AB: 15 m/s at 216.87° from east (36.87° south of west); the separation is frame-free',
        },
      ] },
    ] },
  ],
}
